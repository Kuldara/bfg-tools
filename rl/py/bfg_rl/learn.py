"""Oppimisaskeleet: behavior cloning ja PPO samalle verkolle.

Molemmat toimivat Traj-oliolla (traj.py), jonka ret/adv on taytetty (rewards.py).
"""
from __future__ import annotations

import numpy as np
import torch
import torch.nn.functional as F

from .common import NTYPES
from .model import PolicyNet, masked_entropy, masked_log_softmax
from .traj import Traj, pad_batch


def bc_epoch(net: PolicyNet, opt, t: Traj, device, batch: int = 1024, value_coef: float = 0.5,
             rng: np.random.Generator | None = None, soft: bool = False) -> dict:
    """Yksi BC-epookki: ristientropia opettajan nimioon + arvon regressio tuottoon.
    soft=True ja t.cand_p olemassa: ristientropia tuottavan politiikan koko jakaumaan (pehmea tislaus)."""
    soft = soft and t.cand_p is not None
    rng = rng or np.random.default_rng(0)
    net.train()
    perm = rng.permutation(t.n)
    # harvinaiset paatostyypit (boardaus, rammaus, torpedot) painotetaan ylos, jotta ne eivat huku liikkeen ja bracen alle
    cnt = np.bincount(t.dtype.astype(np.int64), minlength=NTYPES).astype(np.float64)
    present = cnt > 0
    wt = np.ones(NTYPES, np.float64)
    wt[present] = np.clip(np.sqrt(t.n / (present.sum() * cnt[present])), 0.5, 4.0)
    wt_t = torch.tensor(wt, dtype=torch.float32, device=device)
    tot = {"loss": 0.0, "ce": 0.0, "acc": 0.0, "vloss": 0.0, "n": 0}
    acc_t = [0] * NTYPES
    cnt_t = [0] * NTYPES
    for s in range(0, t.n, batch):
        idx = perm[s:s + batch]
        b = pad_batch(t, idx, device)
        logits, v = net(b["glob"], b["ships"], b["ship_mask"], b["cands"], b["cand_mask"])
        if soft:
            ce_each = -(b["cand_p"] * masked_log_softmax(logits, b["cand_mask"])).sum(-1)
        else:
            ce_each = F.cross_entropy(logits, b["teacher"], reduction="none")
        sw = wt_t[b["dtype"]]
        ce = (ce_each * sw).sum() / sw.sum()
        vloss = F.mse_loss(v, b["ret"])
        loss = ce + value_coef * vloss
        opt.zero_grad(set_to_none=True)
        loss.backward()
        torch.nn.utils.clip_grad_norm_(net.parameters(), 1.0)
        opt.step()
        n = len(idx)
        pred = logits.argmax(-1)
        hit = (pred == b["teacher"])
        tot["loss"] += float(loss.detach()) * n
        tot["ce"] += float(ce.detach()) * n
        tot["vloss"] += float(vloss.detach()) * n
        tot["acc"] += float(hit.float().sum())
        tot["n"] += n
        for k in range(NTYPES):
            m = b["dtype"] == k
            cnt_t[k] += int(m.sum())
            acc_t[k] += int((hit & m).sum())
    n = max(1, tot["n"])
    return {"loss": tot["loss"] / n, "ce": tot["ce"] / n, "vloss": tot["vloss"] / n, "acc": tot["acc"] / n,
            "acc_type": [acc_t[k] / max(1, cnt_t[k]) for k in range(NTYPES)], "n": tot["n"]}


def ppo_update(net: PolicyNet, opt, t: Traj, device, epochs: int = 4, batch: int = 2048, clip: float = 0.2,
               vf_coef: float = 0.5, ent_coef: float = 0.01, max_grad: float = 0.5, target_kl: float = 0.03,
               bc_coef: float = 0.0, rng: np.random.Generator | None = None) -> dict:
    """PPO-paivitys. bc_coef > 0 lisaa opettajan nimion ristientropian (pehmea opettajaregularisointi)."""
    rng = rng or np.random.default_rng(0)
    net.train()
    adv = t.adv.astype(np.float32)
    adv = (adv - adv.mean()) / (adv.std() + 1e-8)
    t_adv_backup = t.adv
    t.adv = adv
    stats = {"pi_loss": 0.0, "v_loss": 0.0, "ent": 0.0, "kl": 0.0, "clipfrac": 0.0, "bc": 0.0, "steps": 0, "epochs": 0,
             "agree": 0.0, "n": t.n}
    stop = False
    for ep in range(epochs):
        perm = rng.permutation(t.n)
        kls = []
        for s in range(0, t.n, batch):
            idx = perm[s:s + batch]
            b = pad_batch(t, idx, device)
            logits, v = net(b["glob"], b["ships"], b["ship_mask"], b["cands"], b["cand_mask"])
            lp_all = masked_log_softmax(logits, b["cand_mask"])
            lp = lp_all.gather(1, b["action"].unsqueeze(1)).squeeze(1)
            ratio = torch.exp(lp - b["logp"])
            a = b["adv"]
            pi_loss = -torch.min(ratio * a, torch.clamp(ratio, 1 - clip, 1 + clip) * a).mean()
            v_loss = F.mse_loss(v, b["ret"])
            ent = masked_entropy(logits, b["cand_mask"]).mean()
            loss = pi_loss + vf_coef * v_loss - ent_coef * ent
            if bc_coef > 0:
                bc = F.cross_entropy(logits, b["teacher"])
                loss = loss + bc_coef * bc
                stats["bc"] += float(bc.detach())
            opt.zero_grad(set_to_none=True)
            loss.backward()
            torch.nn.utils.clip_grad_norm_(net.parameters(), max_grad)
            opt.step()
            with torch.no_grad():
                kl = float((b["logp"] - lp).mean())
                clipfrac = float(((ratio - 1).abs() > clip).float().mean())
                agree = float((logits.argmax(-1) == b["teacher"]).float().mean())
            kls.append(kl)
            stats["pi_loss"] += float(pi_loss.detach())
            stats["v_loss"] += float(v_loss.detach())
            stats["ent"] += float(ent.detach())
            stats["kl"] += kl
            stats["clipfrac"] += clipfrac
            stats["agree"] += agree
            stats["steps"] += 1
        stats["epochs"] += 1
        if target_kl and np.mean(kls) > target_kl:
            stop = True
        if stop:
            break
    t.adv = t_adv_backup
    k = max(1, stats["steps"])
    for key in ("pi_loss", "v_loss", "ent", "kl", "clipfrac", "bc", "agree"):
        stats[key] /= k
    return stats


@torch.no_grad()
def evaluate_bc(net: PolicyNet, t: Traj, device, batch: int = 2048) -> dict:
    """Opettajan nimion osuvuus (argmax) ja nimion todennakoisyys datalla."""
    net.eval()
    acc = [0] * NTYPES
    cnt = [0] * NTYPES
    lp_sum = 0.0
    for s in range(0, t.n, batch):
        idx = np.arange(s, min(t.n, s + batch))
        b = pad_batch(t, idx, device)
        logits, _ = net(b["glob"], b["ships"], b["ship_mask"], b["cands"], b["cand_mask"])
        pred = logits.argmax(-1)
        lp = masked_log_softmax(logits, b["cand_mask"]).gather(1, b["teacher"].unsqueeze(1)).squeeze(1)
        lp_sum += float(lp.sum())
        for k in range(NTYPES):
            m = b["dtype"] == k
            cnt[k] += int(m.sum())
            acc[k] += int(((pred == b["teacher"]) & m).sum())
    return {"acc": sum(acc) / max(1, sum(cnt)), "acc_type": [acc[k] / max(1, cnt[k]) for k in range(NTYPES)],
            "teacher_logp": lp_sum / max(1, t.n), "n": t.n}
