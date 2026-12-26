"""Yhteiset apurit: laite, loki, Wilsonin vali."""
from __future__ import annotations

import json
import math
import time
from pathlib import Path

import torch

# paatostyypit (rl/js/features.js DTYPES, FEATURE_VERSION 3): vaiheen 1 verkot osaavat 7 ensimmaista
NTYPES = 11
LEGACY_DTYPES = 7
TYPE_NAMES = ["liike", "kohde", "brace", "torp", "koneet", "board", "ram", "irtaut", "reload", "nova", "konetehtava"]


def device_of(name: str | None = None) -> torch.device:
    if name:
        return torch.device(name)
    return torch.device("cuda" if torch.cuda.is_available() else "cpu")


def wilson(successes: float, n: int, z: float = 1.959963985) -> dict:
    if not n:
        return {"mid": 0.0, "low": 0.0, "high": 0.0}
    p = successes / n
    d = 1 + z * z / n
    centre = p + z * z / (2 * n)
    spread = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return {"mid": round(100 * p, 2), "low": round(100 * (centre - spread) / d, 2), "high": round(100 * (centre + spread) / d, 2)}


def winrate(summary: dict, ctrl: str) -> dict:
    """Ohjaimen ctrl voitto-osuus tyolaisten yhteenvedosta (tasapeli = 0,5)."""
    games = summary.get("games", 0)
    wins = summary.get("wins", {}).get(ctrl, 0)
    draws = summary.get("draws", 0)
    w = wilson(wins + 0.5 * draws, games)
    w.update({"games": games, "wins": wins, "draws": draws})
    return w


class JsonLog:
    def __init__(self, path: Path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)

    def write(self, rec: dict):
        rec = dict(rec)
        rec.setdefault("time", time.strftime("%Y-%m-%d %H:%M:%S"))
        with open(self.path, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")


def save_json(path: Path, obj):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    tmp = Path(str(path) + ".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(path)


def fmt_ms(ms: float) -> str:
    if ms < 1000:
        return f"{ms:.0f} ms"
    s = ms / 1000
    if s < 60:
        return f"{s:.1f} s"
    return f"{s / 60:.1f} min"
