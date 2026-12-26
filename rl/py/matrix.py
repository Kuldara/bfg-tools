"""Voittomatriisi: rosterit vastakkain opetetulla agentilla (tai opettajalla) — tasapainoanalyysin perustyokalu.

  python rl/py/matrix.py --weights rl_data/runs/v2_s4_fe1200/weights/best.bfgw --games 100 --workers 12 \
      [--rosters own_admech,own_orks,...]   oletus: kaikki rosterit (ROSTERS)
      [--ctrl policy|teacher|random]            molempien puolten ohjain (oletus policy jos --weights, muuten teacher)
      [--scenario fleetengagement] [--terrain open|random] [--doctrine v3] [--no-squadrons] [--no-rerolls] [--mirror]
      [--metric points|winner]                  voitto tuhottujen pisteiden (oletus, kuten tutkimus) tai skenaarion VP:n mukaan
      [--out rl_data/runs/matrix.json] [--seed 11000000]

Jokainen pari pelaa --games pelia; puolet vaihtuvat joka toisessa pelissa (stages.js). Tulos on rivin
rosterin voitto-osuus saraketta vastaan (tasapeli = 0,5) Wilsonin 95 %:n valilla, seka keskiarvo (= "voima").
Pelimaarat ovat pienia verrattuna tutkimussivun matriiseihin: tama tyokalu on agentin KAYTTOON tarkoitettu
runko, ja luvut ovat vain niin hyvia kuin agentti (miljoona pelia huonolla botilla mittaa botin, ei pelia).
"""
from __future__ import annotations

import argparse
import itertools
import json
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.common import wilson  # noqa: E402
from bfg_rl.workers import SIM_ROOT, WorkerPool, rollout_jobs, summarize  # noqa: E402


def roster_ids() -> list[str]:
    out = subprocess.run(["node", "-e", "require('./tools/lib').loadEngine();console.log(JSON.stringify(Object.keys(global.BFG.ROSTERS)))"],
                         cwd=SIM_ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout.strip().splitlines()[-1])


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--weights", default=None)
    p.add_argument("--rosters", default=None)
    p.add_argument("--ctrl", default=None, choices=[None, "policy", "teacher", "random"])
    p.add_argument("--games", type=int, default=100)
    p.add_argument("--workers", type=int, default=12)
    p.add_argument("--scenario", default="fleetengagement")
    p.add_argument("--terrain", default="open", help="open | random (satunnainen maasto joka peliin, stages.js)")
    p.add_argument("--doctrine", default="v3")
    p.add_argument("--no-squadrons", action="store_true")
    p.add_argument("--no-rerolls", action="store_true")
    p.add_argument("--mirror", action="store_true", help="pelaa myos peilit (lavistaja)")
    p.add_argument("--vs", default=None, help="pilkuin erotetut rosterit: vain parit, joissa toinen puoli on naista (esim. finalistit vs kentta)")
    p.add_argument("--metric", default="points", choices=["points", "winner"])
    p.add_argument("--out", default=None)
    p.add_argument("--seed", type=int, default=11_000_000)
    a = p.parse_args()

    ids = a.rosters.split(",") if a.rosters else roster_ids()
    ctrl = a.ctrl or ("policy" if a.weights else "teacher")
    pool = WorkerPool(a.workers)
    if ctrl == "policy":
        if not a.weights:
            sys.exit("--weights puuttuu")
        pool.load("cur", a.weights)
        side = {"kind": "argmax", "policy": "cur", "record": False}
    else:
        side = {"kind": ctrl, "record": False}
    sides = {"A": dict(side), "B": dict(side)}
    base = {"scenarioType": a.scenario, "doctrine": a.doctrine, "squadrons": not a.no_squadrons, "rerolls": not a.no_rerolls, "terrain": a.terrain}

    n = len(ids)
    M = [[None] * n for _ in range(n)]
    pairs = list(itertools.combinations(range(n), 2)) + ([(i, i) for i in range(n)] if a.mirror else [])
    if a.vs:
        vs = set(a.vs.split(','))
        pairs = [(i, j) for (i, j) in pairs if (ids[i] in vs) != (ids[j] in vs)]   # finalisti vs kentta, ei keskenaan
    t0 = time.time()
    seed = a.seed
    for k, (i, j) in enumerate(pairs):
        stage = dict(base, name=f"{ids[i]}_vs_{ids[j]}", pairs=[{"A": {"roster": ids[i]}, "B": {"roster": ids[j]}}])
        # pelitietueet tulevat vastauksessa (returnGames): rivin rosterin voitto luetaan listA-kentasta,
        # koska puolet vaihtuvat joka toisessa pelissa (stages.js) ja ohjain on sama molemmilla
        jobs = rollout_jobs(a.games, 8, seed, stage, sides, None, "mx", swap_sides=False, rng_seed=seed)
        for jb in jobs:
            jb["returnGames"] = True
        seed += a.games
        res = pool.run_jobs(jobs)
        wins = 0.0
        games = 0
        crashes = 0
        for r in res:
            if not r or not r.get("ok"):
                continue
            crashes += r.get("crashes", 0)
            for rec in r.get("gamesList") or []:
                games += 1
                a_is_i = rec.get("listA") == ids[i]   # peilissa (i == j) A lasketaan aina riviksi -> ~50 %
                if a.metric == "points":
                    pa, pb = rec["ptsA"], rec["ptsB"]
                    w = "A" if pa > pb else ("B" if pb > pa else "draw")
                else:
                    w = rec["winner"]
                if w == "draw":
                    wins += 0.5
                elif (w == "A") == a_is_i:
                    wins += 1
        wl = wilson(wins, games) if games else {"mid": 50.0, "low": 0.0, "high": 100.0}
        wl["games"] = games
        wl["crashes"] = crashes
        M[i][j] = wl
        if i != j:
            M[j][i] = {"mid": round(100 - wl["mid"], 2), "low": round(100 - wl["high"], 2), "high": round(100 - wl["low"], 2), "games": games, "crashes": crashes}
        el = time.time() - t0
        print(f"[{k + 1}/{len(pairs)}] {ids[i]} vs {ids[j]}: {wl['mid']} % [{wl['low']}–{wl['high']}] ({games} pelia, kaat. {crashes}) · {el / 60:.1f} min", flush=True)
    pool.close()

    width = max(len(x) for x in ids) + 2
    short = [x.replace("own_", "").replace("opp_", "k_")[:9] for x in ids]
    print("\n" + " " * width + "".join(f"{x:>10}" for x in short) + "   voima")
    strength = {}
    for i in range(n):
        vals = [M[i][j]["mid"] for j in range(n) if j != i and M[i][j]]
        strength[ids[i]] = round(sum(vals) / max(1, len(vals)), 1)
        row = "".join(f"{'—':>10}" if not M[i][j] else f"{M[i][j]['mid']:>9.1f}%" for j in range(n))   # --vs jättää soluja tyhjiksi
        print(f"{ids[i]:<{width}}{row}   {strength[ids[i]]}")
    order = sorted(strength.items(), key=lambda kv: -kv[1])
    print("\nJarjestys (keskimaarainen voitto-osuus muita vastaan):")
    for r, (k, v) in enumerate(order, 1):
        print(f"  {r:2d}. {k:<20} {v:5.1f} %")
    if a.out:
        Path(a.out).write_text(json.dumps({"rosters": ids, "ctrl": ctrl, "weights": a.weights, "games": a.games, "metric": a.metric,
                                           "scenario": a.scenario, "doctrine": a.doctrine, "matrix": M, "strength": strength},
                                          indent=1), encoding="utf-8")
        print("tallennettu", a.out)


if __name__ == "__main__":
    main()
