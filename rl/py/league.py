"""Liiga: joukko politiikkoja (+ opettaja, + satunnainen) pelaa toisiaan vastaan, tulos Wilsonin valeilla.

  python rl/py/league.py --stage s1_duel --games 200 --workers 12 \
      teacher random rl_data/runs/s1/weights/best.bfgw rl_data/runs/s1/weights/iter_0100.bfgw

Jokainen pari pelaa --games pelia (puolet ja ohjaimet vaihtuvat). Tulostaa voittomatriisin (rivi vs sarake, %)
ja keskiarvon. Politiikat pelaavat argmaxilla. Tulos tallennetaan myos JSON:ina (--out).
"""
from __future__ import annotations

import argparse
import itertools
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.common import wilson  # noqa: E402
from bfg_rl.workers import WorkerPool, rollout_jobs, summarize  # noqa: E402


def main():
    p = argparse.ArgumentParser()
    p.add_argument("players", nargs="+", help="'teacher', 'random' tai .bfgw-polku")
    p.add_argument("--stage", required=True)
    p.add_argument("--games", type=int, default=200)
    p.add_argument("--workers", type=int, default=12)
    p.add_argument("--seed", type=int, default=7_000_000)
    p.add_argument("--out", default=None)
    a = p.parse_args()

    pool = WorkerPool(a.workers)
    names = []
    specs = {}
    for i, pl in enumerate(a.players):
        if pl in ("teacher", "random"):
            name = pl
            specs[name] = {"kind": pl, "record": False}
        else:
            name = Path(pl).parent.parent.name + "/" + Path(pl).stem if Path(pl).parent.name == "weights" else Path(pl).stem
            pool.load(f"p{i}", pl)
            specs[name] = {"kind": "argmax", "policy": f"p{i}", "record": False}
        names.append(name)
    n = len(names)
    M = [[None] * n for _ in range(n)]
    seed = a.seed
    for i, j in itertools.combinations(range(n), 2):
        sides = {"A": dict(specs[names[i]], tag="i"), "B": dict(specs[names[j]], tag="j")}
        # ohjaimen tunniste tilastoon: policy-nimi tai kind; samat kindit (esim. teacher vs teacher) eivat erotu -> ohita
        if specs[names[i]].get("kind") == specs[names[j]].get("kind") and specs[names[i]].get("policy") == specs[names[j]].get("policy"):
            M[i][j] = M[j][i] = {"mid": 50.0, "low": 50.0, "high": 50.0, "games": 0}
            continue
        jobs = rollout_jobs(a.games, 8, seed, a.stage, sides, None, "lg", swap_sides=True, rng_seed=seed)
        seed += a.games
        s = summarize(pool.run_jobs(jobs))
        ki = specs[names[i]].get("policy") or specs[names[i]]["kind"]
        wi = s["wins"].get(ki, 0)
        w = wilson(wi + 0.5 * s["draws"], s["games"])
        w["games"] = s["games"]
        M[i][j] = w
        M[j][i] = {"mid": round(100 - w["mid"], 2), "low": round(100 - w["high"], 2), "high": round(100 - w["low"], 2), "games": s["games"]}
        print(f"{names[i]} vs {names[j]}: {w['mid']} % [{w['low']}–{w['high']}] ({s['games']} pelia, kaat. {s['crashes']})")
    pool.close()
    width = max(len(x) for x in names) + 2
    print("\n" + " " * width + "".join(f"{x[:12]:>14}" for x in names) + "   keskiarvo")
    avg = {}
    for i in range(n):
        row = []
        vals = []
        for j in range(n):
            if i == j:
                row.append(f"{'—':>14}")
            else:
                row.append(f"{M[i][j]['mid']:>13.1f}%")
                vals.append(M[i][j]["mid"])
        avg[names[i]] = sum(vals) / max(1, len(vals))
        print(f"{names[i]:<{width}}" + "".join(row) + f"   {avg[names[i]]:.1f}")
    if a.out:
        Path(a.out).write_text(json.dumps({"stage": a.stage, "games": a.games, "names": names, "matrix": M, "avg": avg}, indent=1), encoding="utf-8")
        print("tallennettu", a.out)


if __name__ == "__main__":
    main()
