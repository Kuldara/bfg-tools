"""Elo-luvut liigan voittomatriisista (Bradley-Terry), luottamusvälit bootstrapilla.

  python rl/py/league.py --stage s4_fe1200_v5 --games 300 --workers 8 --out liiga.json \\
      teacher rl/weights/v2_it1500.bfgw rl/weights/e1_it2290.bfgw rl/weights/e3_it1953.bfgw
  python rl/py/elo.py liiga.json [--ankkuri teacher] [--bootstrap 400]

Miksi: voitto-osuus opettajaa vastaan saturoituu (70 %:n tienoilla eri mestarit näyttävät samalta), mutta suorat
ottelut mestareiden kesken erottavat ne. Elo kokoaa kaikki parit yhdeksi asteikoksi: 400 pisteen ero = 10:1
voittokerroin. Ankkuri (oletus opettaja, muuten ensimmäinen) saa luvun 1000. Tasapelit lasketaan puoliksi.
"""
from __future__ import annotations

import argparse
import json
import math
from pathlib import Path

import numpy as np


def fit_bt(W: np.ndarray, iters: int = 2000) -> np.ndarray:
    """W[i, j] = i:n voitot j:tä vastaan (tasapelit puolikkaina). Palauttaa vahvuudet p (MM-algoritmi, summa 1)."""
    n = W.shape[0]
    N = W + W.T
    p = np.ones(n) / n
    wins = W.sum(1)
    for _ in range(iters):
        denom = np.array([sum(N[i, j] / (p[i] + p[j]) for j in range(n) if j != i and N[i, j] > 0) for i in range(n)])
        new = np.where(denom > 0, (wins + 1e-3) / np.maximum(denom, 1e-12), p)
        new /= new.sum()
        if np.abs(new - p).max() < 1e-12:
            p = new
            break
        p = new
    return p


def elo_of(p: np.ndarray, anchor: int) -> np.ndarray:
    return 1000 + 400 * np.log10(p / p[anchor])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("liiga", help="league.py --out JSON")
    ap.add_argument("--ankkuri", default="teacher")
    ap.add_argument("--bootstrap", type=int, default=400)
    ap.add_argument("--seed", type=int, default=1)
    a = ap.parse_args()
    d = json.loads(Path(a.liiga).read_text(encoding="utf-8"))
    names, M = d["names"], d["matrix"]
    n = len(names)
    W = np.zeros((n, n))
    G = np.zeros((n, n), dtype=int)
    for i in range(n):
        for j in range(n):
            if i == j or not M[i][j] or not M[i][j].get("games"):
                continue
            G[i, j] = M[i][j]["games"]
            W[i, j] = M[i][j]["mid"] / 100.0 * G[i, j]
    anchor = names.index(a.ankkuri) if a.ankkuri in names else 0
    e = elo_of(fit_bt(W), anchor)
    rng = np.random.default_rng(a.seed)
    boots = []
    for _ in range(a.bootstrap):
        Wb = np.zeros_like(W)
        for i in range(n):
            for j in range(i + 1, n):
                if G[i, j] <= 0:
                    continue
                w = rng.binomial(G[i, j], W[i, j] / G[i, j])
                Wb[i, j], Wb[j, i] = w, G[i, j] - w
        boots.append(elo_of(fit_bt(Wb, 500), anchor))
    B = np.array(boots)
    lo, hi = np.percentile(B, 2.5, axis=0), np.percentile(B, 97.5, axis=0)
    order = np.argsort(-e)
    print(f"Elo ({d.get('stage', '?')}, {int(G.sum() // 2)} peliä, ankkuri {names[anchor]} = 1000, 95 % bootstrap):")
    for k in order:
        print(f"  {names[k]:<34} {e[k]:7.0f}  [{lo[k]:5.0f} – {hi[k]:5.0f}]")
    out = Path(a.liiga).with_suffix(".elo.json")
    out.write_text(json.dumps({"stage": d.get("stage"), "anchor": names[anchor],
                               "elo": {names[k]: {"elo": round(float(e[k]), 1), "low": round(float(lo[k]), 1),
                                                  "high": round(float(hi[k]), 1)} for k in range(n)}}, indent=1),
                   encoding="utf-8")
    print("tallennettu", out)


if __name__ == "__main__":
    main()
