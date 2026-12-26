"""Politiikan arviointi riippumattomia vastustajia vastaan.

  python rl/py/evaluate.py --weights rl_data/runs/s1/weights/best.bfgw --stage s1_duel --games 400 \
      [--opponent teacher|random|<toinen.bfgw>] [--kind argmax|policy] [--workers 12] [--seed 5000000]

Tulostaa voitto-osuuden Wilsonin 95 %:n valilla (tasapeli = 0,5), vuorot, paatosten yksimielisyyden opettajan
kanssa ja ajan per peli. Puolet ja ohjaimet vaihdetaan, joten pystytysharha kumoutuu.

19.10.2026: lisaksi voitto tuhottujen pisteiden mukaan (tutkimuksen mittari, saturoituu hitaammin kuin VP-voitto)
ja keskimaarainen tuhottujen pisteiden ero laivaston pisteista, seka sekavaiheissa (mix) erittely osavaiheittain.
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.common import wilson, winrate  # noqa: E402
from bfg_rl.workers import WorkerPool, rollout_jobs, summarize  # noqa: E402


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--weights", required=True)
    p.add_argument("--stage", required=True)
    p.add_argument("--games", type=int, default=400)
    p.add_argument("--opponent", default="teacher")
    p.add_argument("--kind", default="argmax", choices=["argmax", "policy"])
    p.add_argument("--temperature", type=float, default=1.0)
    p.add_argument("--workers", type=int, default=12)
    p.add_argument("--seed", type=int, default=5_000_000)
    p.add_argument("--per-list", default=None,
                   help="regex rosterin nimelle: erittely 'agentti listalla' / 'agentti listaa vastaan' (esim. O1200_|BASE_w)")
    a = p.parse_args()

    pool = WorkerPool(a.workers)
    pool.load("cur", a.weights)
    if a.opponent in ("teacher", "random"):
        opp = {"kind": a.opponent, "record": False}
        opp_name = a.opponent
    else:
        pool.load("opp", a.opponent)
        opp = {"kind": "argmax", "policy": "opp", "record": False}
        opp_name = "opp"
    sides = {"A": {"kind": a.kind, "policy": "cur", "record": False, "temperature": a.temperature}, "B": opp}
    jobs = rollout_jobs(a.games, 8, a.seed, a.stage, sides, None, "eval", temperature=a.temperature, swap_sides=True, rng_seed=a.seed)
    for jb in jobs:
        jb["returnGames"] = True
    res = pool.run_jobs(jobs)
    pool.close()
    s = summarize(res)
    w = winrate(s, "cur")
    print(f"{a.weights} ({a.kind}) vs {opp_name} @ {a.stage}: {w['mid']} % [{w['low']}–{w['high']}] "
          f"({w['wins']} voittoa, {w['draws']} tasapelia / {w['games']}), kaatumisia {s['crashes']}")
    print(f"  vuoroja {s['turns'] / max(1, s['games']):.2f}, paatoksia {s['decisions']} ({s['byType']}), "
          f"samaa mielta opettajan kanssa {[round(s['agree'][k] / max(1, s['byType'][k]), 3) for k in range(len(s['byType']))]} (liike/kohde/brace/torp/koneet/board/ram), "
          f"verkko {s['msPolicy'] / max(1, s['forwards']):.3f} ms/paatos, {s['ms'] * a.workers / max(1, s['games']):.0f} ms/peli/tyolainen")
    # tuhotut pisteet (ptsX = puolen X tuhoamat vihollisen pisteet) ja osavaiheet
    recs = [g for r in res if r and r.get("ok") for g in (r.get("gamesList") or [])]
    by = {}
    for g in recs:
        me = "A" if g.get("ctrlA") == "cur" else "B"
        op = "B" if me == "A" else "A"
        d = (g.get("pts" + me, 0) - g.get("pts" + op, 0)) / max(1, (g.get("fleetPtsA", 0) + g.get("fleetPtsB", 0)) / 2)
        win = 1.0 if g.get("pts" + me, 0) > g.get("pts" + op, 0) else (0.5 if g.get("pts" + me, 0) == g.get("pts" + op, 0) else 0.0)
        vp = 1.0 if g.get("winner") == me else (0.5 if g.get("winner") == "draw" else 0.0)
        keys = ["KAIKKI", g.get("stage", "?").split("/")[-1]]
        if a.per_list:
            mine, theirs = str(g.get("list" + me, "")), str(g.get("list" + op, ""))
            if re.search(a.per_list, mine) and not re.search(a.per_list, theirs):
                keys += ["agentti listalla " + a.per_list, "agentti listalla " + mine.split("@")[0]]
            elif re.search(a.per_list, theirs) and not re.search(a.per_list, mine):
                keys += ["agentti listaa vastaan " + a.per_list, "vastaan " + theirs.split("@")[0]]
        for key in keys:
            b = by.setdefault(key, {"n": 0, "pw": 0.0, "vp": 0.0, "d": 0.0})
            b["n"] += 1; b["pw"] += win; b["vp"] += vp; b["d"] += d
    for key, b in sorted(by.items(), key=lambda kv: (kv[0] != "KAIKKI", kv[0])):
        if key != "KAIKKI" and len(by) <= 2:
            continue
        wp = wilson(b["pw"], b["n"])
        wv = wilson(b["vp"], b["n"])
        print(f"  {key}: {b['n']} pelia, VP-voitto {wv['mid']} % [{wv['low']}–{wv['high']}], tuhottujen pisteiden voitto "
              f"{wp['mid']} % [{wp['low']}–{wp['high']}], keskim. pisteero {100 * b['d'] / b['n']:+.1f} % laivastosta")
    if s["errors"]:
        print("  virheita:", s["errors"][:3])


if __name__ == "__main__":
    main()
