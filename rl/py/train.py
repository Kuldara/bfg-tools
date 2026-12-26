"""BFG-RL koulutusajuri: behavior cloning opettajasta → PPO self-play → arviointi → tallennukset.

  python rl/py/train.py --run rl_data/runs/s1 --stage s1_duel --workers 12 \
      --bc-games 1000 --bc-epochs 8 --iters 200 --games 192 --eval-every 10 --eval-games 200

Ajo on jatkettava: --run-kansion model.pt ja state.json luetaan jos ne ovat olemassa (--resume on oletus).
Tulosteet:
  <run>/weights/cur.bfgw        viimeisin politiikka (JS lukee)
  <run>/weights/iter_NNNN.bfgw  tilannevedokset (liigaa varten, --snapshot-every)
  <run>/weights/best.bfgw       paras arviointi opettajaa vastaan
  <run>/log.jsonl, status.json  mittarit
"""
from __future__ import annotations

import argparse
import gc
import json
import os
import shutil
import sys
import time
from pathlib import Path

import numpy as np
import torch

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.common import LEGACY_DTYPES, NTYPES, JsonLog, device_of, fmt_ms, save_json, winrate  # noqa: E402
from bfg_rl.learn import bc_epoch, evaluate_bc, ppo_update  # noqa: E402
from bfg_rl.model import PolicyNet, count_params, parse_dims  # noqa: E402
from bfg_rl.muisti import CommitReserve, status_line  # noqa: E402
from bfg_rl.rewards import compute_gae, game_outcomes  # noqa: E402
from bfg_rl.traj import concat, read_bfgt  # noqa: E402
from bfg_rl.weights import export_weights  # noqa: E402
from bfg_rl.workers import WorkerPool, rollout_jobs, summarize  # noqa: E402

TEACHER = {"kind": "teacher", "record": False}
TEACHER_REC = {"kind": "teacher", "record": True}


def parse():
    p = argparse.ArgumentParser()
    p.add_argument("--run", required=True)
    p.add_argument("--stage", required=True, help="stages.json-avain tai JSON-maarittely")
    p.add_argument("--workers", type=int, default=12)
    p.add_argument("--device", default=None)
    p.add_argument("--seed", type=int, default=1)
    # BC
    p.add_argument("--bc-games", type=int, default=800)
    p.add_argument("--bc-epochs", type=int, default=8)
    p.add_argument("--bc-lr", type=float, default=1e-3)
    p.add_argument("--bc-from", default=None, help="valmiin BC-datan kansio (bfgt-tiedostot) uudelleenkayttoon")
    p.add_argument("--dims", default=None, help="vaihe 3: piilokerrosten koot uudelle verkolle, esim. 2x tai H=256,SHIP_H=96")
    p.add_argument("--distill-from", default=None,
                   help="vaihe 3: BC-data tuotetaan naiden painojen argmaxilla molemmin puolin (oppilas on uusi --dims-verkko); "
                        "nimio = toteutunut valinta ja --bc-soft-tilassa koko jakauma")
    p.add_argument("--bc-soft", action="store_true", help="tislaa tuottavan politiikan koko jakauma (pehmeat kohteet)")
    p.add_argument("--bc-mode", default="teacher", choices=["teacher", "distill"],
                   help="teacher = opettaja vs opettaja, nimio opettaja; distill = aloituspainot (--init-weights) argmax "
                        "molemmin puolin, nimio = toteutunut valinta: vanhat paatostyypit verkolta itseltaan, uudet "
                        "(joita painot eivat osaa) opettajalta")
    # PPO
    p.add_argument("--iters", type=int, default=100)
    p.add_argument("--games", type=int, default=192, help="pelia per iteraatio")
    p.add_argument("--games-per-job", type=int, default=8)
    p.add_argument("--lr", type=float, default=3e-4)
    p.add_argument("--epochs", type=int, default=4)
    p.add_argument("--batch", type=int, default=2048)
    p.add_argument("--clip", type=float, default=0.2)
    p.add_argument("--ent", type=float, default=0.01)
    p.add_argument("--vf", type=float, default=0.5)
    p.add_argument("--target-kl", type=float, default=0.03)
    p.add_argument("--bc-coef", type=float, default=0.0, help="opettajaregularisointi PPO:ssa (0 = pois)")
    p.add_argument("--gamma", type=float, default=1.0)
    p.add_argument("--lam", type=float, default=0.95)
    p.add_argument("--margin", type=float, default=0.5, help="VP-marginaalin paino terminaalipalkkiossa")
    p.add_argument("--shape", type=float, default=0.5, help="VP-eron muutoksen paino (muotoilu)")
    p.add_argument("--win-metric", default="winner", choices=["winner", "points"])
    p.add_argument("--reward-style", default="generalist", choices=["generalist", "aggressive", "defensive"],
                   help="agenttiliiga: palkkion painotus (rewards.py terminal_reward)")
    p.add_argument("--temperature", type=float, default=1.0)
    p.add_argument("--opponent", default="mix", choices=["self", "teacher", "mix"],
                   help="self = pelkka self-play, teacher = vain opettajaa vastaan, mix = 50/30/20 self/opettaja/vanha")
    p.add_argument("--snapshot-every", type=int, default=10)
    p.add_argument("--league-size", type=int, default=6)
    p.add_argument("--league-init", default=None,
                   help="pilkuin erotetut .bfgw-polut valmiiksi vedosliigaan (uusi ajo): vastustajat heti alusta, "
                        "jottei tuore ajo pelaa vain itseaan ja opettajaa vastaan")
    p.add_argument("--warmup-iters", type=int, default=0,
                   help="PPO:n oppimisnopeus nousee lineaarisesti nollasta --lr:aan naiden iteraatioiden aikana "
                        "(tuore Adam valmiille verkolle: ensimmaiset askeleet ovat taysikokoisia)")
    # arviointi
    p.add_argument("--eval-every", type=int, default=10)
    p.add_argument("--eval-games", type=int, default=200)
    p.add_argument("--eval-stage", default=None, help="eri vaihe arviointiin (oletus sama)")
    p.add_argument("--init-weights", default=None, help="aloita naista painoista (esim. edellisen vaiheen best.bfgw)")
    p.add_argument("--skip-bc", action="store_true")
    p.add_argument("--keep-traj", action="store_true", help="ala poista trajektoritiedostoja")
    p.add_argument("--max-hours", type=float, default=0, help="lopeta siististi kun aika tayttyy (0 = ei rajaa)")
    p.add_argument("--muistivaraus", type=float, default=3.0,
                   help="Gt varattua commitia koko ajon ajaksi (bfg_rl/muisti.py): vapautetaan juuri ennen trajektorien latausta ja "
                        "paivitysta ja varataan heti uudelleen, jotta muut ohjelmat eivat vie tilaa valista (0 = pois; kayttaja "
                        "21.10.2026: enintaan 10 Gt kokonaisuudessaan)")
    return p.parse_args()


def stage_arg(s: str):
    s = s.strip()
    if s.startswith("{"):
        return json.loads(s)
    return s


def run_eval(pool: WorkerPool, stage, games: int, seed: int, opp: dict, opp_name: str, kind: str = "argmax") -> dict:
    sides = {"A": {"kind": kind, "policy": "cur", "record": False}, "B": opp}
    jobs = rollout_jobs(games, 8, seed, stage, sides, None, "eval", temperature=1.0, swap_sides=True, rng_seed=seed)
    res = pool.run_jobs(jobs)
    s = summarize(res)
    w = winrate(s, "cur")
    w["opponent"] = opp_name
    w["kind"] = kind
    w["crashes"] = s["crashes"]
    w["decisions"] = s["decisions"]
    w["turns"] = round(s["turns"] / max(1, s["games"]), 2)
    w["agree"] = [round(s["agree"][k] / max(1, s["byType"][k]), 3) for k in range(len(s["byType"]))]
    w["byType"] = s["byType"]
    w["ms_per_game"] = round(s["ms"] * len(pool) / max(1, s["games"]), 1)
    return w


def load_trajs(files: list[str]):
    ts = []
    for f in files:
        try:
            ts.append(read_bfgt(f))
        except Exception as e:  # noqa: BLE001
            print(f"[traj] {f}: {e}", file=sys.stderr)
    return concat(ts)


def cleanup(files: list[str], keep: bool):
    if keep:
        return
    for f in files:
        try:
            os.remove(f)
        except OSError:
            pass


def main():
    a = parse()
    run = Path(a.run)
    (run / "weights").mkdir(parents=True, exist_ok=True)
    (run / "traj").mkdir(exist_ok=True)
    (run / "logs").mkdir(exist_ok=True)
    device = device_of(a.device)
    torch.manual_seed(a.seed)
    rng = np.random.default_rng(a.seed)
    log = JsonLog(run / "log.jsonl")
    stage = stage_arg(a.stage)
    eval_stage = stage_arg(a.eval_stage) if a.eval_stage else stage
    t_start = time.time()

    ck = torch.load(run / "model.pt", map_location=device) if (run / "model.pt").exists() else None
    from bfg_rl.weights import read_dims
    if ck is not None:
        dims = (ck.get("state") or {}).get("dims")
    elif a.init_weights:
        dims = read_dims(a.init_weights)
        if a.dims and parse_dims(a.dims) and any(dims.get(k) != v for k, v in parse_dims(a.dims).items()):
            raise SystemExit("--dims ei vastaa --init-weights-painoja (isompaan verkkoon: --distill-from)")
    else:
        dims = parse_dims(a.dims)
    net = PolicyNet(dims).to(device)
    opt = torch.optim.Adam(net.parameters(), lr=a.lr, eps=1e-5)
    state = {"iter": 0, "bc_done": False, "best": None, "evals": [], "snapshots": [], "dtypes": NTYPES, "dims": net.dims}
    if ck is not None:
        net.load_state_dict(ck["model"])
        try:
            opt.load_state_dict(ck["opt"])
        except Exception:  # noqa: BLE001
            pass
        # tallennettu optimoija tuo mukanaan vanhan oppimisnopeuden: --lr voittaa aina (oletus 3e-4 = entinen)
        for grp in opt.param_groups:
            grp["lr"] = a.lr
        state = ck.get("state", state)
        print(f"jatketaan iteraatiosta {state['iter']} ({run})")
    elif a.init_weights:
        from bfg_rl.weights import import_weights, read_meta
        import_weights(a.init_weights, net)
        net.to(device)
        # painot osaavat vain ne paatostyypit, joilla ne on koulutettu (vaiheen 1 painot: 7)
        state["dtypes"] = int(read_meta(a.init_weights).get("dtypes") or LEGACY_DTYPES)
        print(f"aloituspainot {a.init_weights}, paatostyyppeja {state['dtypes']} (BC ajetaan silti, ellei --skip-bc)")
    elif a.bc_mode == "distill" and not a.distill_from:
        raise SystemExit("--bc-mode distill tarvitsee --init-weights (tai --distill-from)")
    state.setdefault("dtypes", LEGACY_DTYPES)
    meta = lambda **kw: {"dtypes": state["dtypes"], **kw}  # noqa: E731
    state["dims"] = net.dims
    print(f"malli: {count_params(net)} parametria {net.dims}, laite {device}, vaihe {stage}")

    cur_path = run / "weights" / "cur.bfgw"
    export_weights(net, cur_path, meta(iter=state["iter"], stage=str(stage)))

    if a.league_init and state["iter"] == 0 and not state["snapshots"]:
        for k, pth in enumerate(x for x in a.league_init.split(",") if x.strip()):
            state["snapshots"].append({"name": f"init{k}", "path": pth.strip(), "iter": -1})
        print(f"liiga alustettu: {[s_['path'] for s_ in state['snapshots']]}")

    pool = WorkerPool(a.workers, log_dir=run / "logs")
    pool.load("cur", cur_path)
    for sp in state.get("snapshots", []):
        if Path(sp["path"]).exists():
            pool.load(sp["name"], sp["path"])
    varaus = CommitReserve(a.muistivaraus)
    varaus.acquire()
    print(status_line(varaus), flush=True)

    def save_ckpt():
        torch.save({"model": net.state_dict(), "opt": opt.state_dict(), "state": state}, run / "model.pt.tmp")
        os.replace(run / "model.pt.tmp", run / "model.pt")
        save_json(run / "state.json", state)

    def status(extra: dict):
        save_json(run / "status.json", {"iter": state["iter"], "best": state["best"], "elapsed_min": round((time.time() - t_start) / 60, 1),
                                        "last_eval": state["evals"][-1] if state["evals"] else None, **extra})

    def do_eval(tag: str):
        seed = 90_000_000 + len(state["evals"]) * 10_000
        ev = run_eval(pool, eval_stage, a.eval_games, seed, TEACHER, "teacher", "argmax")
        ev["iter"] = state["iter"]
        ev["tag"] = tag
        state["evals"].append(ev)
        log.write({"type": "eval", **ev})
        print(f"  ARVIOINTI {tag}: argmax vs opettaja {ev['mid']} % [{ev['low']}–{ev['high']}] ({ev['games']} pelia, "
              f"{ev['turns']} vuoroa, samaa mielta {ev['agree']}, {ev['ms_per_game']} ms/peli, kaatumisia {ev['crashes']})")
        print("  " + status_line(varaus), flush=True)
        if state["best"] is None or ev["mid"] > state["best"]["mid"]:
            state["best"] = {"iter": state["iter"], "mid": ev["mid"], "low": ev["low"], "high": ev["high"]}
            shutil.copy(cur_path, run / "weights" / "best.bfgw")
        return ev

    # ------------------------------------------------------------------ BC
    if not state["bc_done"] and not a.skip_bc and a.bc_games > 0:
        t0 = time.time()
        if a.bc_from and Path(a.bc_from).exists():
            files = sorted(str(p) for p in Path(a.bc_from).glob("*.bfgt"))
            print(f"BC-data kansiosta {a.bc_from}: {len(files)} tiedostoa")
        else:
            bc_dir = run / "traj" / "bc"
            bc_dir.mkdir(parents=True, exist_ok=True)
            if a.distill_from:
                # vaihe 3: tuottaja = valmis (pienempi) verkko, oppilas = tama verkko; tyypit joita tuottaja ei osaa: opettaja
                pool.load("gen", a.distill_from)
                pol = {"kind": "argmax", "policy": "gen", "record": True}
                sides, extra = {"A": pol, "B": dict(pol)}, {"recordForced": True, "recordProbs": bool(a.bc_soft)}
            elif a.bc_mode == "distill":
                # vanhat paatostyypit aloituspainojen argmaxilla, uudet opettajalla (rl_hooks trainedDtypes)
                pol = {"kind": "argmax", "policy": "cur", "record": True}
                sides, extra = {"A": pol, "B": dict(pol)}, {"recordForced": True, "recordProbs": bool(a.bc_soft)}
            else:
                sides, extra = {"A": TEACHER_REC, "B": TEACHER_REC}, None
            jobs = rollout_jobs(a.bc_games, a.games_per_job, 10_000_000, stage, sides, bc_dir, "bc", swap_sides=False, extra=extra)
            res = pool.run_jobs(jobs)
            s = summarize(res)
            files = s["files"]
            print(f"BC-data: {s['games']} opettajapelia, {s['decisions']} paatosta ({s['byType']}), {fmt_ms(s['ms'])}, kaatumisia {s['crashes']}")
            log.write({"type": "bc_data", "games": s["games"], "decisions": s["decisions"], "byType": s["byType"], "crashes": s["crashes"]})
        varaus.release()   # BC-data tarvitsee muistia: varauksen tila kayttoon (otetaan takaisin BC:n jalkeen)
        t = load_trajs(files)
        if a.bc_mode == "distill" or a.distill_from:
            t.teacher = t.action.copy()   # nimio = toteutunut valinta (verkko itse tai opettaja uusissa tyypeissa)
        compute_gae(t, gamma=1.0, lam=1.0, margin_coef=a.margin, shape_coef=a.shape, win_metric=a.win_metric, style=a.reward_style)
        # validointi: viimeiset 10 % peleista
        games = np.array(t.game)
        g_split = int(max(1, 0.9 * (games.max() + 1)))
        tr_idx = np.flatnonzero(games < g_split)
        va_idx = np.flatnonzero(games >= g_split)
        from bfg_rl.traj import Traj  # noqa: F401
        bc_opt = torch.optim.Adam(net.parameters(), lr=a.bc_lr)
        sched = torch.optim.lr_scheduler.CosineAnnealingLR(bc_opt, T_max=max(1, a.bc_epochs))
        sub = lambda idx: _subset(t, idx)
        t_tr, t_va = sub(tr_idx), sub(va_idx)
        for ep in range(a.bc_epochs):
            st = bc_epoch(net, bc_opt, t_tr, device, batch=1024, rng=rng, soft=a.bc_soft)
            sched.step()
            va = evaluate_bc(net, t_va, device)
            print(f"  BC epookki {ep + 1}/{a.bc_epochs}: ce {st['ce']:.3f} acc {st['acc']:.3f} {[round(x, 3) for x in st['acc_type']]} "
                  f"vloss {st['vloss']:.3f} | val acc {va['acc']:.3f} {[round(x, 3) for x in va['acc_type']]}")
            log.write({"type": "bc", "epoch": ep + 1, **{k: v for k, v in st.items() if k != 'n'}, "val": va})
        state["bc_done"] = True
        state["dtypes"] = NTYPES   # BC opetti kaikki paatostyypit
        export_weights(net, cur_path, meta(iter=0, bc=True))
        pool.load("cur", cur_path)
        print(f"BC valmis {fmt_ms((time.time() - t0) * 1000)}")
        do_eval("bc")
        save_ckpt()
        cleanup(files if not a.bc_from else [], a.keep_traj)
        t = t_tr = t_va = None
        gc.collect()
        varaus.acquire()

    # ------------------------------------------------------------------ PPO
    it_start = state["iter"]
    mem_fails = 0
    for it in range(state["iter"], a.iters):
        if a.warmup_iters:
            for grp in opt.param_groups:
                grp["lr"] = a.lr * min(1.0, (it - it_start + 1) / a.warmup_iters)
        if a.max_hours and (time.time() - t_start) / 3600 > a.max_hours:
            print("aikaraja tayttyi, lopetetaan siististi")
            break
        t0 = time.time()
        seed0 = 1_000_000 + it * 100_000
        it_dir = run / "traj" / f"it_{it:04d}"
        it_dir.mkdir(parents=True, exist_ok=True)
        # vastustajajako
        snaps = [s for s in state["snapshots"] if Path(s["path"]).exists()]
        if a.opponent == "self":
            mix = [("self", 1.0)]
        elif a.opponent == "teacher":
            mix = [("teacher", 1.0)]
        else:
            mix = [("self", 0.5), ("teacher", 0.3), ("old", 0.2)] if snaps else [("self", 0.6), ("teacher", 0.4)]
        jobs = []
        gleft = a.games
        seed = seed0
        counts = {}
        for name, frac in mix:
            g = int(round(a.games * frac))
            if name == mix[-1][0]:
                g = gleft
            g = max(0, min(g, gleft))
            gleft -= g
            if g <= 0:
                continue
            counts[name] = g
            if name == "self":
                sides = {"A": {"kind": "policy", "policy": "cur", "record": True}, "B": {"kind": "policy", "policy": "cur", "record": True}}
            elif name == "teacher":
                sides = {"A": {"kind": "policy", "policy": "cur", "record": True}, "B": TEACHER}
            else:
                sides = None
            if name == "old":
                # jaa vanhojen kesken tasan
                per = max(1, g // len(snaps))
                for k, sp in enumerate(snaps):
                    gg = per if k < len(snaps) - 1 else g - per * (len(snaps) - 1)
                    if gg <= 0:
                        continue
                    sides = {"A": {"kind": "policy", "policy": "cur", "record": True}, "B": {"kind": "policy", "policy": sp["name"], "record": False}}
                    jobs += rollout_jobs(gg, a.games_per_job, seed, stage, sides, it_dir, f"old{k}", temperature=a.temperature, rng_seed=seed)
                    seed += gg
            else:
                jobs += rollout_jobs(g, a.games_per_job, seed, stage, sides, it_dir, name, temperature=a.temperature, rng_seed=seed)
                seed += g
        res = pool.run_jobs(jobs)
        s = summarize(res)
        t_roll = time.time() - t0
        if not s["files"]:
            print(f"iteraatio {it}: ei dataa ({s['errors'][:2]})")
            break
        # 19.10.2026: E4 kaatui iteraatiossa 655, kun koneen muisti loppui hetkeksi (muu ohjelma). Muistivirhe ei
        # enaa kaada ajoa: iteraatio hylataan, odotetaan ja jatketaan (20 perakkaista = oikea vika, nostetaan).
        t = None
        varaus.release()   # varauksen tila trajektoreille ja paivitykselle; varataan uudelleen iteraation lopussa
        try:
            t = load_trajs(s["files"])
            compute_gae(t, gamma=a.gamma, lam=a.lam, margin_coef=a.margin, shape_coef=a.shape, win_metric=a.win_metric, style=a.reward_style)
            outc = game_outcomes(t, a.win_metric)
            t1 = time.time()
            st = ppo_update(net, opt, t, device, epochs=a.epochs, batch=a.batch, clip=a.clip, vf_coef=a.vf, ent_coef=a.ent,
                            target_kl=a.target_kl, bc_coef=a.bc_coef, rng=rng)
        except (MemoryError, torch.cuda.OutOfMemoryError) as e:
            mem_fails += 1
            print(f"iteraatio {it}: muisti loppui ({type(e).__name__}: {str(e)[:120]}); hylataan, odotetaan 90 s ({mem_fails}/20)", flush=True)
            cleanup(s["files"], a.keep_traj)
            t = None
            gc.collect()
            if device.type == "cuda":
                torch.cuda.empty_cache()
            varaus.acquire()
            if mem_fails >= 20:
                raise
            time.sleep(90)
            continue
        mem_fails = 0
        t_upd = time.time() - t1
        state["iter"] = it + 1
        export_weights(net, cur_path, meta(iter=state["iter"], stage=str(stage)))
        pool.load("cur", cur_path)
        cleanup(s["files"], a.keep_traj)
        try:
            it_dir.rmdir()
        except OSError:
            pass
        wr_t = None
        if "teacher" in outc:
            tg = outc["teacher"]["games"]
            cur_wins = tg - outc["teacher"]["wins"] - outc["teacher"]["draws"]
            wr_t = round(100 * (cur_wins + 0.5 * outc["teacher"]["draws"]) / max(1, tg), 1)
        rec = {"type": "iter", "iter": state["iter"], "games": s["games"], "crashes": s["crashes"], "decisions": t.n,
               "byType": s["byType"], "mix": counts, "wr_vs_teacher_sampled": wr_t, "ret_mean": float(t.ret.mean()),
               "adv_std": float(t.adv.std()), "turns": round(s["turns"] / max(1, s["games"]), 2),
               "roll_s": round(t_roll, 1), "upd_s": round(t_upd, 1), **{k: (round(v, 4) if isinstance(v, float) else v) for k, v in st.items()}}
        log.write(rec)
        print(f"it {state['iter']:4d} | {s['games']} pelia ({counts}) {t.n} paat. | vs opettaja (otanta) {wr_t} % | "
              f"pi {st['pi_loss']:.4f} v {st['v_loss']:.3f} ent {st['ent']:.3f} kl {st['kl']:.4f} ep {st['epochs']} agree {st['agree']:.3f} | "
              f"roll {t_roll:.1f}s upd {t_upd:.1f}s | kaat. {s['crashes']}")
        if a.snapshot_every and state["iter"] % a.snapshot_every == 0:
            name = f"it{state['iter']:04d}"
            path = run / "weights" / f"iter_{state['iter']:04d}.bfgw"
            shutil.copy(cur_path, path)
            state["snapshots"].append({"name": name, "path": str(path), "iter": state["iter"]})
            pool.load(name, path)
            while len(state["snapshots"]) > a.league_size:
                old = state["snapshots"].pop(0)
                try:
                    pool.unload(old["name"])
                except Exception:  # noqa: BLE001
                    pass
        if a.eval_every and state["iter"] % a.eval_every == 0:
            do_eval(f"it{state['iter']}")
        save_ckpt()
        status({"last_iter": rec})
        t = None   # vapauta trajektorit ennen seuraavan iteraation latausta (huippumuisti puolittuu)
        gc.collect()
        varaus.acquire()

    pool.close()
    print("valmis")


def _subset(t, idx):
    """Traj-osajoukko indekseista (pelinumerot sailyvat)."""
    from bfg_rl.traj import Traj
    idx = np.asarray(idx)
    ns = t.ship_off[idx + 1] - t.ship_off[idx]
    nc = t.cand_off[idx + 1] - t.cand_off[idx]
    ships = np.concatenate([t.ships[t.ship_off[i]:t.ship_off[i + 1]] for i in idx]) if len(idx) else t.ships[:0]
    cands = np.concatenate([t.cands[t.cand_off[i]:t.cand_off[i + 1]] for i in idx]) if len(idx) else t.cands[:0]
    cand_p = (np.concatenate([t.cand_p[t.cand_off[i]:t.cand_off[i + 1]] for i in idx]) if len(idx) else t.cand_p[:0]) \
        if t.cand_p is not None else None
    out = Traj(glob=t.glob[idx], ships=ships, ship_off=np.concatenate([[0], np.cumsum(ns)]).astype(np.int32), cands=cands,
               cand_off=np.concatenate([[0], np.cumsum(nc)]).astype(np.int32), action=t.action[idx], teacher=t.teacher[idx],
               side=t.side[idx], game=t.game[idx], dtype=t.dtype[idx], step=t.step[idx], logp=t.logp[idx], value=t.value[idx],
               vpdiff=t.vpdiff[idx], games=t.games, cand_p=cand_p)
    if t.ret is not None:
        out.ret = t.ret[idx]
        out.adv = t.adv[idx]
    return out


if __name__ == "__main__":
    main()
