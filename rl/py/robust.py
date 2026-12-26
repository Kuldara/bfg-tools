"""Tasapainojohtopaatosten kestavyys agenttityylin yli: vertaa matrix.py:n tuloksia eri ohjaimilla.

  python rl/py/robust.py rl_data/runs/matrix_teacher100.json rl_data/runs/matrix_v2_final.json \
      rl_data/runs/matrix_aggressive.json rl_data/runs/matrix_defensive.json [--md]

Jokainen JSON on yksi matriisi (sama rosterijoukko). Tulostaa rosteria kohti voiman (keskim. voitto-osuus
muita vastaan) jokaisella ohjaimella, sijan, vaihteluvalin ja sen, pysyyko sija samassa kolmanneksessa
(kestava johtopaatos). Lopuksi Spearmanin korrelaatiot ohjainparien valilla ja parit (X vs Y), joiden
voittaja vaihtuu ohjaimen mukaan (\u2265 60 % yhdella ja \u2264 40 % toisella).

Tulkinta: jos rosterin sija pysyy samana kaikilla agenttityyleilla, johtopaatos ei ole yhden botin artefakti.
Jos se vaihtelee, tulos riippuu siita, miten laivastoa pelataan (taito/tyyli), ja se pitaa raportoida niin.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path


def spearman(a: list[float], b: list[float]) -> float:
    def ranks(v):
        o = sorted(range(len(v)), key=lambda i: -v[i])
        r = [0] * len(v)
        for k, i in enumerate(o):
            r[i] = k + 1
        return r
    ra, rb = ranks(a), ranks(b)
    n = len(a)
    d2 = sum((x - y) ** 2 for x, y in zip(ra, rb))
    return 1 - 6 * d2 / (n * (n * n - 1)) if n > 1 else 1.0


def label(path: Path, data: dict) -> str:
    if data.get("ctrl") == "teacher":
        # 20.10.2026: doktriini ja pelimaara nimeen, jotta kaksi opettajamatriisia eivat korvaa toisiaan
        return f"opettaja {data.get('doctrine', '?')}/{data.get('games', '?')}"
    w = data.get("weights") or ""
    for key in ("aggressive", "defensive"):
        if key in w:
            return key
    return Path(w).parent.parent.name.replace("v2_s4_", "") + "/" + Path(w).stem if w else path.stem


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    md = "--md" in sys.argv
    mats = []
    for a in args:
        d = json.loads(Path(a).read_text(encoding="utf-8"))
        nm = label(Path(a), d)
        while nm in [m[0] for m in mats]:
            nm += "'"
        mats.append((nm, d))
    ids = mats[0][1]["rosters"]
    for name, d in mats:
        assert d["rosters"] == ids, f"{name}: eri rosterijoukko"
    names = [m[0] for m in mats]
    S = {name: [d["strength"][r] for r in ids] for name, d in mats}

    def rank_of(vals):
        o = sorted(range(len(vals)), key=lambda i: -vals[i])
        r = [0] * len(vals)
        for k, i in enumerate(o):
            r[i] = k + 1
        return r
    R = {name: rank_of(S[name]) for name in names}
    n = len(ids)
    third = lambda r: 0 if r <= n / 3 else (1 if r <= 2 * n / 3 else 2)
    short = lambda r: r.replace("own_", "").replace("opp_", "opp ")

    if md:
        print("| rosteri | " + " | ".join(names) + " | vaihteluvali | kestava |")
        print("| --- | " + " | ".join("---" for _ in names) + " | --- | --- |")
    else:
        print(f"{'rosteri':<16}" + "".join(f"{nm[:16]:>18}" for nm in names) + f"{'vaihtelu':>10}  kestava")
    order = sorted(range(n), key=lambda i: -sum(S[nm][i] for nm in names))
    for i in order:
        vals = [S[nm][i] for nm in names]
        rks = [R[nm][i] for nm in names]
        spread = max(vals) - min(vals)
        robust = "kylla" if len({third(r) for r in rks}) == 1 else "ei"
        if md:
            print(f"| {short(ids[i])} | " + " | ".join(f"{v:.1f} (#{r})" for v, r in zip(vals, rks)) + f" | {spread:.1f} | {robust} |")
        else:
            print(f"{short(ids[i]):<16}" + "".join(f"{v:>11.1f} (#{r:>2})" for v, r in zip(vals, rks)) + f"{spread:>10.1f}  {robust}")
    print("\nSpearman ohjainparien valilla:")
    for a in range(len(names)):
        for b in range(a + 1, len(names)):
            print(f"  {names[a]} vs {names[b]}: {spearman(S[names[a]], S[names[b]]):.3f}")
    print("\nParit, joiden voittaja vaihtuu ohjaimen mukaan (>= 60 % yhdella, <= 40 % toisella):")
    flips = 0
    for i in range(n):
        for j in range(i + 1, n):
            v = [d["matrix"][i][j]["mid"] for _, d in mats]
            if max(v) >= 60 and min(v) <= 40:
                flips += 1
                print(f"  {short(ids[i])} vs {short(ids[j])}: " + ", ".join(f"{nm} {x:.0f} %" for nm, x in zip(names, v)))
    if not flips:
        print("  ei yhtaan")


if __name__ == "__main__":
    main()
