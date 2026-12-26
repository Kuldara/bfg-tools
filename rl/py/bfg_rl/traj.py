"""BFGT-trajektoritiedostojen luku ja erien kokoaminen.

Tiedosto: 'BFGT' | u32 otsikon pituus | otsikko-JSON | taulukot (ks. rl/js/rl_hooks.js Recorder.write).
Paatokset ovat vaihtelevan pituisia (alusten ja ehdokkaiden maara), joten ne on pakattu
tasaisiksi taulukoiksi offset-vektoreilla. Erat pehmustetaan eran suurimpaan pituuteen.
"""
from __future__ import annotations

import json
import struct
from dataclasses import dataclass, field
from pathlib import Path
from typing import Iterable

import numpy as np
import torch

from .model import DIM

DT = {"f32": np.float32, "i32": np.int32, "i8": np.int8}


@dataclass
class Traj:
    glob: np.ndarray          # [n, GLOB_F]
    ships: np.ndarray         # [sumS, SHIP_F]
    ship_off: np.ndarray      # [n+1]
    cands: np.ndarray         # [sumC, CAND_F]
    cand_off: np.ndarray      # [n+1]
    action: np.ndarray        # [n]
    teacher: np.ndarray       # [n]
    side: np.ndarray          # [n] 0=A 1=B
    game: np.ndarray          # [n]
    dtype: np.ndarray         # [n] 0 liike 1 kohde 2 brace
    step: np.ndarray          # [n]
    logp: np.ndarray          # [n]
    value: np.ndarray         # [n]
    vpdiff: np.ndarray        # [n] (vpMe - vpEn)/scale paatoshetkella
    games: list = field(default_factory=list)
    cand_p: np.ndarray | None = None  # [sumC] tuottavan politiikan todennakoisyydet (pehmea tislaus, vaihe 3)
    # johdetut (rewards.py tayttaa)
    ret: np.ndarray | None = None
    adv: np.ndarray | None = None

    @property
    def n(self) -> int:
        return int(self.glob.shape[0])

    def n_ships(self) -> np.ndarray:
        return self.ship_off[1:] - self.ship_off[:-1]

    def n_cands(self) -> np.ndarray:
        return self.cand_off[1:] - self.cand_off[:-1]


def read_bfgt(path: str | Path) -> Traj:
    data = Path(path).read_bytes()
    assert data[:4] == b"BFGT", path
    hl = struct.unpack("<I", data[4:8])[0]
    header = json.loads(data[8:8 + hl].decode("utf-8"))
    base = 8 + hl
    arrs = {}
    for a in header["arrays"]:
        cnt = int(np.prod(a["shape"])) if len(a["shape"]) else 0
        v = np.frombuffer(data, dtype=DT[a["dtype"]], count=cnt, offset=base + a["offset"])
        arrs[a["name"]] = v.reshape(a["shape"]).copy()
    return Traj(
        glob=arrs["glob"], ships=arrs["ships"], ship_off=arrs["ship_off"], cands=arrs["cands"], cand_off=arrs["cand_off"],
        action=arrs["action"], teacher=arrs["teacher"], side=arrs["side"], game=arrs["game"], dtype=arrs["dtype"],
        step=arrs["step"], logp=arrs["logp"], value=arrs["value"], vpdiff=arrs["vpdiff"], games=header["games"],
        cand_p=arrs.get("cand_p"),
    )


def concat(trajs: Iterable[Traj]) -> Traj:
    trajs = [t for t in trajs if t is not None and t.n > 0]
    if not trajs:
        raise ValueError("ei trajektoreita")
    if len(trajs) == 1:
        return trajs[0]
    glob = np.concatenate([t.glob for t in trajs])
    ships = np.concatenate([t.ships for t in trajs])
    cands = np.concatenate([t.cands for t in trajs])
    ship_off = [np.zeros(1, np.int32)]
    cand_off = [np.zeros(1, np.int32)]
    game = []
    games = []
    so = co = 0
    g0 = 0
    for t in trajs:
        ship_off.append(t.ship_off[1:] + so)
        cand_off.append(t.cand_off[1:] + co)
        so += int(t.ship_off[-1])
        co += int(t.cand_off[-1])
        game.append(t.game + g0)
        g0 += len(t.games)
        games.extend(t.games)
    cat = lambda k: np.concatenate([getattr(t, k) for t in trajs])
    out = Traj(
        glob=glob, ships=ships, ship_off=np.concatenate(ship_off).astype(np.int32), cands=cands,
        cand_off=np.concatenate(cand_off).astype(np.int32), action=cat("action"), teacher=cat("teacher"), side=cat("side"),
        game=np.concatenate(game), dtype=cat("dtype"), step=cat("step"), logp=cat("logp"), value=cat("value"), vpdiff=cat("vpdiff"),
        games=games,
    )
    if all(t.cand_p is not None for t in trajs):
        out.cand_p = cat("cand_p")
    if all(t.ret is not None for t in trajs):
        out.ret = cat("ret")
        out.adv = cat("adv")
    return out


def _pad_cand_p(t: Traj, idx: np.ndarray, C: int) -> np.ndarray:
    out = np.zeros((len(idx), C), np.float32)
    for b, i in enumerate(idx):
        a, e = t.cand_off[i], t.cand_off[i + 1]
        out[b, : e - a] = t.cand_p[a:e]
    return out


def pad_batch(t: Traj, idx: np.ndarray, device) -> dict:
    """Kokoaa pehmustetun eran indekseista idx. Palauttaa tensorit laitteella."""
    idx = np.asarray(idx)
    B = len(idx)
    ns = t.ship_off[idx + 1] - t.ship_off[idx]
    nc = t.cand_off[idx + 1] - t.cand_off[idx]
    S = int(ns.max()) if B else 0
    C = int(nc.max()) if B else 0
    ships = np.zeros((B, max(S, 1), DIM["SHIP_F"]), np.float32)
    cands = np.zeros((B, max(C, 1), DIM["CAND_F"]), np.float32)
    smask = np.zeros((B, max(S, 1)), bool)
    cmask = np.zeros((B, max(C, 1)), bool)
    for b, i in enumerate(idx):
        a, e = t.ship_off[i], t.ship_off[i + 1]
        if e > a:
            ships[b, : e - a] = t.ships[a:e]
            smask[b, : e - a] = True
        a, e = t.cand_off[i], t.cand_off[i + 1]
        cands[b, : e - a] = t.cands[a:e]
        cmask[b, : e - a] = True
    out = {
        "glob": torch.from_numpy(t.glob[idx]).to(device),
        "ships": torch.from_numpy(ships).to(device),
        "ship_mask": torch.from_numpy(smask).to(device),
        "cands": torch.from_numpy(cands).to(device),
        "cand_mask": torch.from_numpy(cmask).to(device),
        "action": torch.from_numpy(t.action[idx].astype(np.int64)).to(device),
        "teacher": torch.from_numpy(t.teacher[idx].astype(np.int64)).to(device),
        "logp": torch.from_numpy(t.logp[idx]).to(device),
        "value": torch.from_numpy(t.value[idx]).to(device),
        "dtype": torch.from_numpy(t.dtype[idx].astype(np.int64)).to(device),
        **({"cand_p": torch.from_numpy(_pad_cand_p(t, idx, cands.shape[1])).to(device)} if t.cand_p is not None else {}),
    }
    if t.ret is not None:
        out["ret"] = torch.from_numpy(t.ret[idx]).to(device)
        out["adv"] = torch.from_numpy(t.adv[idx]).to(device)
    return out
