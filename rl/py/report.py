"""Koulutusajon yhteenveto log.jsonl:sta: BC-osuvuus, arviointikayra, paras, viimeisin iteraatio.

  python rl/py/report.py rl_data/runs/s1_duel [rl_data/runs/s2_default ...] [--md]

--md tulostaa Markdown-taulukon (handoff/13:een liitettavaksi).
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

TYPES = ["liike", "kohde", "brace", "torp", "koneet", "board", "ram", "irtaut", "reload", "nova", "konetehtava"]


def load(run: Path):
    recs = []
    p = run / "log.jsonl"
    if not p.exists():
        return recs
    for line in p.read_text(encoding="utf-8").splitlines():
        try:
            recs.append(json.loads(line))
        except json.JSONDecodeError:
            pass
    return recs


def summarize(run: Path) -> dict:
    recs = load(run)
    bc = [r for r in recs if r.get("type") == "bc"]
    ev = [r for r in recs if r.get("type") == "eval"]
    it = [r for r in recs if r.get("type") == "iter"]
    out = {"run": run.name, "bc_epochs": len(bc), "iters": it[-1]["iter"] if it else 0, "evals": len(ev)}
    if bc:
        va = bc[-1].get("val", {})
        out["bc_val_acc"] = round(va.get("acc", 0), 3)
        out["bc_val_type"] = [round(x, 2) for x in va.get("acc_type", [])]
    if ev:
        first = next((e for e in ev if e.get("tag") == "bc"), None)
        best = max(ev, key=lambda e: e["mid"])
        out["eval_bc"] = first and f"{first['mid']} [{first['low']}–{first['high']}]"
        out["eval_best"] = f"{best['mid']} [{best['low']}–{best['high']}] @it{best['iter']}"
        out["eval_last"] = f"{ev[-1]['mid']} [{ev[-1]['low']}–{ev[-1]['high']}] @it{ev[-1]['iter']}"
        out["eval_curve"] = [(e["iter"], e["mid"]) for e in ev]
        out["agree_last"] = ev[-1].get("agree")
        out["turns_last"] = ev[-1].get("turns")
        out["ms_per_game"] = ev[-1].get("ms_per_game")
    if it:
        out["games_total"] = sum(r.get("games", 0) for r in it)
        out["decisions_total"] = sum(r.get("decisions", 0) for r in it)
        out["crashes"] = sum(r.get("crashes", 0) for r in it)
        out["roll_s"] = round(sum(r.get("roll_s", 0) for r in it) / len(it), 1)
        out["upd_s"] = round(sum(r.get("upd_s", 0) for r in it) / len(it), 1)
        out["ent_last"] = it[-1].get("ent")
        out["kl_mean"] = round(sum(r.get("kl", 0) for r in it) / len(it), 5)
    st = run / "status.json"
    if st.exists():
        try:
            out["elapsed_min"] = json.loads(st.read_text(encoding="utf-8")).get("elapsed_min")
        except Exception:  # noqa: BLE001
            pass
    return out


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    md = "--md" in sys.argv
    rows = [summarize(Path(a)) for a in args]
    if md:
        print("| ajo | BC val | BC-politiikka | paras (argmax vs opettaja) | viimeisin | iteraatiot | pelit | min |")
        print("| --- | --- | --- | --- | --- | --- | --- | --- |")
        for r in rows:
            print(f"| {r['run']} | {r.get('bc_val_acc', '-')} | {r.get('eval_bc', '-')} | {r.get('eval_best', '-')} | {r.get('eval_last', '-')} | "
                  f"{r.get('iters', 0)} | {r.get('games_total', 0)} | {r.get('elapsed_min', '-')} |")
        return
    for r in rows:
        print(f"== {r['run']} ==")
        for k, v in r.items():
            if k in ("run", "eval_curve"):
                continue
            print(f"  {k:<16} {v}")
        if r.get("eval_curve"):
            print("  kayra:", " ".join(f"{i}:{m}" for i, m in r["eval_curve"]))


if __name__ == "__main__":
    main()
