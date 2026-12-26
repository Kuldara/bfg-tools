"""Python-puolen savutesti: tiedostomuodot, erien pehmustus, palkkiot, BC- ja PPO-askel.

  python rl/tests/test_py.py

Ajaa yhdella tyolaisella 6 opettajapelia (s2_default), lukee BFGT:n, tarkistaa muodot ja
GAE:n teleskooppiominaisuuden (gamma = 1: muotoilupalkkioiden summa = loppu-VP-ero - alku-VP-ero),
ja tekee yhden BC- ja PPO-askeleen pienella verkolla CPU:lla.
"""
from __future__ import annotations

import sys
import tempfile
from pathlib import Path

import numpy as np
import torch

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "py"))
from bfg_rl.learn import bc_epoch, evaluate_bc, ppo_update  # noqa: E402
from bfg_rl.model import DIM, PolicyNet  # noqa: E402
from bfg_rl.rewards import compute_gae, final_vpdiff, game_outcomes, terminal_reward  # noqa: E402
from bfg_rl.traj import concat, pad_batch, read_bfgt  # noqa: E402
from bfg_rl.weights import export_weights, import_weights  # noqa: E402
from bfg_rl.workers import WorkerPool  # noqa: E402

fails = 0


def ok(c, msg):
    global fails
    print(("  ok   " if c else "  FAIL ") + msg)
    if not c:
        fails += 1


def main():
    tmp = Path(tempfile.mkdtemp(prefix="bfg_rl_py_"))
    pool = WorkerPool(1)
    files = []
    for k in range(2):
        out = tmp / f"t{k}.bfgt"
        r = pool.run_jobs([{"cmd": "rollout", "games": 3, "seedStart": 777 + 10 * k, "stage": "s2_default",
                            "sides": {"A": {"kind": "teacher", "record": True}, "B": {"kind": "teacher", "record": True}},
                            "out": str(out), "swapSides": False, "returnGames": True}])[0]
        ok(r.get("ok") and r["games"] == 3 and r["decisions"] > 50, f"tyolainen: {r.get('games')} pelia, {r.get('decisions')} paatosta")
        ok(len(r.get("gamesList") or []) == 3 and "ptsA" in r["gamesList"][0], "returnGames antaa pelitietueet")
        files.append(out)
    pool.close()

    print("1. tiedostomuoto")
    ts = [read_bfgt(f) for f in files]
    t = concat(ts)
    ok(t.n == ts[0].n + ts[1].n and len(t.games) == 6, f"concat: n={t.n}, pelit={len(t.games)}")
    ok(t.glob.shape == (t.n, DIM["GLOB_F"]) and t.cands.shape[1] == DIM["CAND_F"] and t.ships.shape[1] == DIM["SHIP_F"], "muodot")
    ok(int(t.ship_off[-1]) == t.ships.shape[0] and int(t.cand_off[-1]) == t.cands.shape[0], "offsetit tasmaavat")
    ok(bool(np.all(t.action == t.teacher)) and bool(np.all(t.action < t.n_cands())), "opettajan nimiot ehdokasjoukossa")
    ok(bool(np.isfinite(t.glob).all() and np.isfinite(t.cands).all() and np.isfinite(t.ships).all()), "piirteet aarellisia")
    ok(int(t.game.max()) == 5 and set(np.unique(t.dtype)).issubset(set(range(11))), f"pelinumerot ja paatostyypit {sorted(set(np.unique(t.dtype)))}")

    print("2. palkkiot")
    compute_gae(t, gamma=1.0, lam=1.0, margin_coef=0.5, shape_coef=0.5)
    ok(t.ret is not None and np.isfinite(t.ret).all(), "tuotot aarellisia")
    # teleskooppi: ensimmaisen paatoksen tuotto (lam=1, v=0) = terminaali + shape*(loppu - alku)
    bad = 0
    for g in range(len(t.games)):
        for side in (0, 1):
            ids = np.flatnonzero((t.game == g) & (t.side == side))
            if not len(ids):
                continue
            first = ids[np.argmin(t.step[ids])]
            exp = terminal_reward(t.games[g], side, 0.5) + 0.5 * (final_vpdiff(t.games[g], side) - float(t.vpdiff[first]))
            if abs(float(t.ret[first]) - exp) > 1e-4:
                bad += 1
    ok(bad == 0, f"GAE teleskooppi (gamma=lam=1): {bad} poikkeamaa")
    oc = game_outcomes(t)
    ok(sum(v["games"] for v in oc.values()) == 12, f"pelitulokset ohjaimittain {oc}")

    print("3. erat ja oppimisaskeleet (CPU)")
    net = PolicyNet()
    b = pad_batch(t, np.arange(min(64, t.n)), "cpu")
    logits, v = net(b["glob"], b["ships"], b["ship_mask"], b["cands"], b["cand_mask"])
    ok(logits.shape[0] == v.shape[0] == min(64, t.n) and torch.isfinite(v).all(), f"eteenpainlasku {tuple(logits.shape)}")
    masked = logits[~b["cand_mask"]]
    ok(bool((masked < -1e8).all()) if masked.numel() else True, "pehmustetut ehdokkaat maskattu")
    opt = torch.optim.Adam(net.parameters(), lr=1e-3)
    st0 = evaluate_bc(net, t, "cpu")
    for _ in range(3):
        st = bc_epoch(net, opt, t, "cpu", batch=256)
    st1 = evaluate_bc(net, t, "cpu")
    ok(st1["acc"] > st0["acc"] and np.isfinite(st["loss"]), f"BC oppii: osuvuus {st0['acc']:.2f} -> {st1['acc']:.2f}")
    t.logp[:] = 0.0  # opettajadata: kaytetaan "vanhana" logp:na vain askeleen testaamiseen
    ps = ppo_update(net, opt, t, "cpu", epochs=1, batch=256, target_kl=None)
    ok(np.isfinite(ps["pi_loss"]) and np.isfinite(ps["v_loss"]) and ps["steps"] > 0, f"PPO-askel: pi {ps['pi_loss']:.4f} v {ps['v_loss']:.3f} ent {ps['ent']:.3f}")

    print("4. painot")
    w = export_weights(net, tmp / "w.bfgw")
    net2 = import_weights(w)
    same = all(torch.equal(a, b2) for a, b2 in zip(net.state_dict().values(), net2.state_dict().values()))
    ok(same, "vienti/tuonti identtinen")
    print("\nPASS test_py" if not fails else f"\n{fails} FAIL")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
