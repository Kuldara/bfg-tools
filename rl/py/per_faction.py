"""Yleistyminen faktioittain: agentti pelaa rosteria X, opettaja pelaa kaikkia muita rostereita.

  python rl/py/per_faction.py --weights rl_data/runs/v2_s4_fe1200/weights/final_it900.bfgw --games 200 --workers 12

Jokaiselle rosterille X: --games pelia, joissa agentti ohjaa X:aa ja opettaja satunnaista muuta rosteria;
puolet (A/B) vaihtuvat pelin numeron mukaan. Vertailuna sama X opettajalla molemmin puolin? Ei — mittari on
"agentti X vs opettaja Y" verrattuna "opettaja X vs opettaja Y" (sama siemen- ja parijoukko), eli paljonko
agentti parantaa juuri tata rosteria. Tulostaa molemmat ja erotuksen Wilsonin valeilla.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.common import wilson  # noqa: E402
from bfg_rl.workers import SIM_ROOT, WorkerPool, rollout_jobs  # noqa: E402


def roster_ids() -> list[str]:
    out = subprocess.run(["node", "-e", "require('./tools/lib').loadEngine();console.log(JSON.stringify(Object.keys(global.BFG.ROSTERS)))"],
                         cwd=SIM_ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout.strip().splitlines()[-1])


def run_block(pool, stage, sides, games, seed):
    """Pelaa games pelia; palauttaa (X:n voitot tasapeli=0,5, pelit). X on aina listalla 'A' vaiheen pareissa
    (swap:false), ja ohjain seuraa puolta, joten X:n ohjain = sides.A."""
    jobs = rollout_jobs(games, 8, seed, stage, sides, None, "pf", swap_sides=False, rng_seed=seed)
    for jb in jobs:
        jb["returnGames"] = True
    wins = 0.0
    n = 0
    for r in pool.run_jobs(jobs):
        if not r or not r.get("ok"):
            continue
        for rec in r.get("gamesList") or []:
            n += 1
            pa, pb = rec["ptsA"], rec["ptsB"]
            w = "A" if pa > pb else ("B" if pb > pa else "draw")
            x_side = "A" if rec.get("listA") == stage["pairs"][0]["A"]["roster"] else "B"
            if w == "draw":
                wins += 0.5
            elif w == x_side:
                wins += 1
    return wins, n


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--weights", required=True)
    p.add_argument("--games", type=int, default=200)
    p.add_argument("--workers", type=int, default=12)
    p.add_argument("--seed", type=int, default=13_000_000)
    p.add_argument("--out", default=None)
    a = p.parse_args()
    ids = roster_ids()
    pool = WorkerPool(a.workers)
    pool.load("cur", a.weights)
    POL = {"kind": "argmax", "policy": "cur", "record": False}
    TEA = {"kind": "teacher", "record": False}
    rows = []
    print(f"{'rosteri':<20} {'agentti X vs opettaja':>24} {'opettaja X vs opettaja':>24} {'ero':>7}")
    for x in ids:
        others = [y for y in ids if y != x]
        base = {"scenarioType": "fleetengagement", "doctrine": "v3", "squadrons": True, "rerolls": True, "terrain": "open", "swap": False}
        # X listalla A, Y listalla B; pelin puolet A/B kiinteat -> ajetaan kaksi lohkoa: X puolella A ja X puolella B
        # (stages.js: swap:false pitaa X:n puolella A; toinen lohko kaantaa parin)
        stA = dict(base, name=f"pf_{x}_A", pairs=[{"A": {"roster": x}, "B": {"roster": y}} for y in others])
        stB = dict(base, name=f"pf_{x}_B", pairs=[{"A": {"roster": y}, "B": {"roster": x}} for y in others])
        half = a.games // 2
        # agentti ohjaa X:aa
        w1, n1 = run_block(pool, stA, {"A": POL, "B": TEA}, half, a.seed)
        # X puolella B: X:n ohjain on sides.B; run_block paattelee x_side listA:sta -> tassa listA = y, joten x_side = B
        w2, n2 = run_block_B(pool, stB, {"A": TEA, "B": POL}, half, a.seed + 50_000, x)
        wa = wilson(w1 + w2, n1 + n2)
        # opettaja ohjaa X:aa (sama siemenet ja parit)
        t1, m1 = run_block(pool, stA, {"A": TEA, "B": TEA}, half, a.seed)
        t2, m2 = run_block_B(pool, stB, {"A": TEA, "B": TEA}, half, a.seed + 50_000, x)
        wt = wilson(t1 + t2, m1 + m2)
        diff = round(wa["mid"] - wt["mid"], 1)
        rows.append({"roster": x, "agent": wa, "teacher": wt, "diff": diff})
        print(f"{x:<20} {wa['mid']:>6.1f} [{wa['low']:.1f}–{wa['high']:.1f}] {'':>3} {wt['mid']:>6.1f} [{wt['low']:.1f}–{wt['high']:.1f}] {'':>3} {diff:>+6.1f}", flush=True)
    pool.close()
    if a.out:
        Path(a.out).write_text(json.dumps({"weights": a.weights, "games": a.games, "rows": rows}, indent=1), encoding="utf-8")
        print("tallennettu", a.out)


def run_block_B(pool, stage, sides, games, seed, x):
    jobs = rollout_jobs(games, 8, seed, stage, sides, None, "pf", swap_sides=False, rng_seed=seed)
    for jb in jobs:
        jb["returnGames"] = True
    wins = 0.0
    n = 0
    for r in pool.run_jobs(jobs):
        if not r or not r.get("ok"):
            continue
        for rec in r.get("gamesList") or []:
            n += 1
            pa, pb = rec["ptsA"], rec["ptsB"]
            w = "A" if pa > pb else ("B" if pb > pa else "draw")
            x_side = "B" if rec.get("listB") == x else "A"
            if w == "draw":
                wins += 0.5
            elif w == x_side:
                wins += 1
    return wins, n


if __name__ == "__main__":
    main()
