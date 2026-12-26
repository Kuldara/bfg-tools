"""Nopeusmittaus: kuinka monta kokonaista pelia tyolaiset pelaavat sekunnissa agentilla / opettajalla.

  python rl/py/bench.py --weights rl_data/runs/v2_s4_fe1200/weights/final.bfgw --stage s4_fe1200 --games 600 --workers 12

Pelaa --games pelia (a) politiikka molemmin puolin, (b) opettaja molemmin puolin, ja raportoi seinakelloajan,
pelit/s, paatokset/peli ja verkon osuuden. Ajoa ei kannata tehda kun kone on muuten kuormitettu.
"""
from __future__ import annotations

import argparse
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.workers import WorkerPool, rollout_jobs, summarize  # noqa: E402


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--weights", required=True)
    p.add_argument("--stage", default="s4_fe1200")
    p.add_argument("--games", type=int, default=600)
    p.add_argument("--workers", type=int, default=12)
    p.add_argument("--seed", type=int, default=14_000_000)
    a = p.parse_args()
    pool = WorkerPool(a.workers)
    pool.load("cur", a.weights)
    for label, side in (("politiikka (argmax) molemmin puolin", {"kind": "argmax", "policy": "cur", "record": False}),
                        ("opettaja molemmin puolin", {"kind": "teacher", "record": False})):
        jobs = rollout_jobs(a.games, 8, a.seed, a.stage, {"A": dict(side), "B": dict(side)}, None, "bench", swap_sides=False, rng_seed=a.seed)
        t0 = time.perf_counter()
        s = summarize(pool.run_jobs(jobs))
        dt = time.perf_counter() - t0
        dec = sum(s["byType"])
        print(f"{label}: {s['games']} pelia {dt:.1f} s = {s['games'] / dt:.1f} pelia/s ({a.workers} tyolaista), "
              f"{dec / max(1, s['games']):.0f} paatosta/peli, verkko {s['msPolicy'] / max(1, s['forwards']):.3f} ms/paatos, "
              f"{s['turns'] / max(1, s['games']):.1f} vuoroa/peli, kaatumisia {s['crashes']}")
        print(f"  -> miljoona pelia {1e6 / (s['games'] / dt) / 3600:.1f} h talla koneella")
    pool.close()


if __name__ == "__main__":
    main()
