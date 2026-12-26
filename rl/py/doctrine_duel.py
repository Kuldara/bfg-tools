"""Kaksi doktriinia (presettiä) vastakkain samalla ohjaimella: kumpi voittaa useammin?

  python rl/py/doctrine_duel.py --a v4 --b v3 --games 600 --workers 6 [--weights x.bfgw] [--seed 15000000]

Satunnaiset rosteriparit (kaikki 11 rosteria, peilit mukana), 1200 p Fleet Engagement, laivueet ja re-rollit.
Lista A pelaa doktriinilla --a ja lista B doktriinilla --b; puolet vaihtuvat joka toisessa pelissä (stages.js),
joten pystytysharha kumoutuu. Ohjain on opettaja (heuristiikka) molemmin puolin, tai --weights-politiikka
molemmin puolin. Voitto tuhottujen pisteiden mukaan (tasapeli = 0,5), Wilsonin 95 %:n väli.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.common import wilson  # noqa: E402
from bfg_rl.workers import WorkerPool, rollout_jobs  # noqa: E402


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--a", required=True)
    p.add_argument("--b", required=True)
    p.add_argument("--games", type=int, default=600)
    p.add_argument("--workers", type=int, default=6)
    p.add_argument("--weights", default=None)
    p.add_argument("--seed", type=int, default=15_000_000)
    a = p.parse_args()
    pool = WorkerPool(a.workers)
    if a.weights:
        pool.load("cur", a.weights)
        side = {"kind": "argmax", "policy": "cur", "record": False}
    else:
        side = {"kind": "teacher", "record": False}
    stage = {"name": f"duel_{a.a}_vs_{a.b}", "scenarioType": "fleetengagement", "terrain": "open", "rosters": "all",
             "squadrons": True, "rerolls": True, "doctrineA": a.a, "doctrineB": a.b}
    jobs = rollout_jobs(a.games, 8, a.seed, stage, {"A": dict(side), "B": dict(side)}, None, "dd", swap_sides=False, rng_seed=a.seed)
    for jb in jobs:
        jb["returnGames"] = True
    wins = 0.0
    n = 0
    crashes = 0
    for r in pool.run_jobs(jobs):
        if not r or not r.get("ok"):
            continue
        crashes += r.get("crashes", 0)
        for rec in r.get("gamesList") or []:
            n += 1
            a_side = "B" if rec.get("swapped") else "A"   # stages.js: lista A (doktriini --a) on puolella B kun swapped
            pa, pb = rec["ptsA"], rec["ptsB"]
            w = "A" if pa > pb else ("B" if pb > pa else "draw")
            if w == "draw":
                wins += 0.5
            elif w == a_side:
                wins += 1
    pool.close()
    wl = wilson(wins, n)
    who = "politiikka" if a.weights else "opettaja"
    print(f"{a.a} vs {a.b} ({who} molemmin puolin, {n} pelia, kaat. {crashes}): {a.a} voittaa {wl['mid']} % [{wl['low']}–{wl['high']}]")


if __name__ == "__main__":
    main()
