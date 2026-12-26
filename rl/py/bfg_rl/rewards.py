"""Palkkiot, tuotot ja GAE-edut trajektorille.

Pelin lopputulos (games[k]) muunnetaan paatosten palkkioiksi puolittain:
  terminaali  = win * (+1) / loss * (-1) / draw 0  + margin_coef * clip((vpMe - vpEn)/scale, -1, 1)
  muotoilu    = shape_coef * (vpdiff[t+1] - vpdiff[t])   (potentiaalipohjainen; gamma=1 -> teleskooppi)
Viimeisen paatoksen "seuraava" vpdiff on pelin loppuarvo (vpMe - vpEn)/scale.

Tuotto ja GAE lasketaan jokaisen pelin jokaiselle puolelle erikseen step-jarjestyksessa.
"""
from __future__ import annotations

import numpy as np

from .traj import Traj


STYLES = ("generalist", "aggressive", "defensive")


def terminal_reward(rec: dict, side: int, margin_coef: float, win_metric: str = "winner", style: str = "generalist") -> float:
    """style (agenttiliiga): 'generalist' = voitto + VP-marginaali; 'aggressive' lisaa tuhottujen vihollispisteiden
    osuuden (paino 1,0) ja rankaisee omia menetyksia vain 0,2:lla; 'defensive' painvastoin. Osuudet ovat
    tuhotut pisteet / vastapuolen laivaston pisteet, joten ne ovat samalla asteikolla kuin voitto (0..1)."""
    me = "A" if side == 0 else "B"
    en = "B" if side == 0 else "A"
    if win_metric == "points":
        a, b = rec["ptsA"], rec["ptsB"]
        w = "A" if a > b else ("B" if b > a else "draw")
    else:
        w = rec["winner"]
    r = 1.0 if w == me else (-1.0 if w == en else 0.0)
    scale = max(1e-6, float(rec.get("scale", 1.0)))
    diff = (rec["vp" + me] - rec["vp" + en]) / scale
    r += margin_coef * float(np.clip(diff, -1, 1))
    if style and style != "generalist":
        enemy_destroyed = float(rec["pts" + me]) / max(1.0, float(rec.get("fleetPts" + en, 1.0)))
        own_lost = float(rec["pts" + en]) / max(1.0, float(rec.get("fleetPts" + me, 1.0)))
        if style == "aggressive":
            r += 1.0 * enemy_destroyed - 0.2 * own_lost
        elif style == "defensive":
            r += 0.2 * enemy_destroyed - 1.0 * own_lost
        else:
            raise ValueError("tuntematon palkkiotyyli " + str(style))
    return r


def final_vpdiff(rec: dict, side: int) -> float:
    me = "A" if side == 0 else "B"
    en = "B" if side == 0 else "A"
    scale = max(1e-6, float(rec.get("scale", 1.0)))
    return float(np.clip((rec["vp" + me] - rec["vp" + en]) / scale, -1, 1))


def compute_gae(t: Traj, gamma: float = 1.0, lam: float = 0.95, margin_coef: float = 0.5,
                shape_coef: float = 0.5, win_metric: str = "winner", style: str = "generalist") -> Traj:
    n = t.n
    ret = np.zeros(n, np.float32)
    adv = np.zeros(n, np.float32)
    # ryhmittele (peli, puoli)
    key = t.game.astype(np.int64) * 2 + t.side.astype(np.int64)
    order = np.lexsort((t.step, key))
    key_s = key[order]
    bounds = np.flatnonzero(np.diff(key_s)) + 1
    starts = np.concatenate([[0], bounds])
    ends = np.concatenate([bounds, [n]])
    for s, e in zip(starts, ends):
        ids = order[s:e]
        g = int(t.game[ids[0]])
        side = int(t.side[ids[0]])
        rec = t.games[g]
        vp = t.vpdiff[ids].astype(np.float64)
        vp_next = np.concatenate([vp[1:], [final_vpdiff(rec, side)]])
        r = shape_coef * (vp_next - vp)
        r[-1] += terminal_reward(rec, side, margin_coef, win_metric, style)
        v = t.value[ids].astype(np.float64)
        v_next = np.concatenate([v[1:], [0.0]])
        delta = r + gamma * v_next - v
        a = np.zeros(len(ids))
        last = 0.0
        for k in range(len(ids) - 1, -1, -1):
            last = delta[k] + gamma * lam * last
            a[k] = last
        adv[ids] = a
        ret[ids] = a + v
    t.adv = adv
    t.ret = ret
    return t


def game_outcomes(t: Traj, win_metric: str = "winner") -> dict:
    """Yhteenveto peleista ohjaimen mukaan: { ctrl: { games, wins, draws } }."""
    out: dict = {}
    for rec in t.games:
        for side in ("A", "B"):
            c = rec.get("ctrl" + side, "?")
            d = out.setdefault(c, {"games": 0, "wins": 0, "draws": 0})
            d["games"] += 1
            if win_metric == "points":
                a, b = rec["ptsA"], rec["ptsB"]
                w = "A" if a > b else ("B" if b > a else "draw")
            else:
                w = rec["winner"]
            if w == "draw":
                d["draws"] += 1
            elif w == side:
                d["wins"] += 1
    return out
