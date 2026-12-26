"""PyTorch-malli, joka vastaa bitilleen rl/js/policy.js:n verkkoa.

Kerrosten nimet ja muodot ovat sopimus JS:n kanssa (LAYERS policy.js:ssa). Jos muutat
jotain tassa, muuta sama policy.js:aan ja nosta painotiedoston versiota.
"""
from __future__ import annotations

import torch
import torch.nn as nn
import torch.nn.functional as F

DIM = dict(SHIP_F=36, GLOB_F=120, CAND_F=48, SHIP_H=48, H=128, CAND_H=64, VAL_H=64)  # piirreversio 4: 28/104/40 -> 36/120/48
LEGACY_INPUTS = dict(SHIP_F=28, GLOB_F=104, CAND_F=40)  # painot ilman dims-kenttaa (piirreversiot 2-3)
INPUT_KEYS = ("SHIP_F", "GLOB_F", "CAND_F")
HIDDEN_KEYS = ("SHIP_H", "H", "CAND_H", "VAL_H")  # vaihe 3: piilokerrosten koot painotiedoston otsikosta


def make_dims(over: dict | None = None) -> dict:
    """Oletusmitat + annetut (otsikon dims tai {"H": 256, ...}). Syotemitat saavat olla piirteita pienemmat
    (etuliite: piirreversio 4 lisaa piirteita vain loppuun); verkko lukee datasta oman etuliitteensa."""
    d = dict(DIM)
    for k, v in (over or {}).items():
        if k in HIDDEN_KEYS:
            d[k] = int(v)
        elif k in INPUT_KEYS:
            if int(v) > DIM[k]:
                raise ValueError(f"syotemitta {k} = {v} > piirteet {DIM[k]}")
            d[k] = int(v)
    return d


def parse_dims(s: str | None) -> dict | None:
    """'H=256,SHIP_H=96' tai '2x' (kaikki piilokerrokset kaksinkertaisiksi) -> dict."""
    if not s:
        return None
    s = s.strip()
    if s.endswith("x"):
        f = float(s[:-1])
        return {k: int(round(DIM[k] * f)) for k in HIDDEN_KEYS}
    return {k.strip(): int(v) for k, v in (kv.split("=") for kv in s.split(","))}


def layers_for(d: dict) -> list:
    """[nimi, out, in, bias] samassa jarjestyksessa kuin policy.js layersFor"""
    return [
        ("ship_fc1", d["SHIP_H"], d["SHIP_F"], True),
        ("ship_fc2", d["SHIP_H"], d["SHIP_H"], True),
        ("glob_fc1", d["H"], d["GLOB_F"] + 2 * d["SHIP_H"], True),
        ("glob_fc2", d["H"], d["H"], True),
        ("val_fc1", d["VAL_H"], d["H"], True),
        ("val_fc2", 1, d["VAL_H"], True),
        ("cand_fc_c", d["CAND_H"], d["CAND_F"], False),
        ("cand_fc_h", d["CAND_H"], d["H"], True),
        ("cand_out", 1, d["CAND_H"], True),
    ]


LAYERS = layers_for(DIM)


class PolicyNet(nn.Module):
    def __init__(self, dims: dict | None = None):
        super().__init__()
        self.dims = make_dims(dims)
        for name, out, inn, bias in layers_for(self.dims):
            setattr(self, name, nn.Linear(inn, out, bias=bias))
        # pienet alkupainot ehdokaspaalle: alussa lahes tasajakauma, arvo ~0
        nn.init.orthogonal_(self.cand_out.weight, gain=0.01)
        nn.init.zeros_(self.cand_out.bias)
        nn.init.orthogonal_(self.val_fc2.weight, gain=0.1)
        nn.init.zeros_(self.val_fc2.bias)

    def encode(self, glob, ships, ship_mask):
        """glob [B,>=GLOB_F], ships [B,S,>=SHIP_F], ship_mask [B,S] bool -> h [B,H] (etuliite verkon mitoista)"""
        glob = glob[..., : self.dims["GLOB_F"]]
        ships = ships[..., : self.dims["SHIP_F"]]
        x = F.relu(self.ship_fc1(ships))
        x = F.relu(self.ship_fc2(x))
        m = ship_mask.unsqueeze(-1).to(x.dtype)
        cnt = m.sum(1)  # [B,1]
        mean = (x * m).sum(1) / cnt.clamp(min=1.0)
        mx = x.masked_fill(~ship_mask.unsqueeze(-1), float("-inf")).max(1).values
        mx = torch.where(cnt > 0, mx, torch.zeros_like(mx))
        gin = torch.cat([glob, mean, mx], dim=-1)
        h = F.relu(self.glob_fc1(gin))
        h = F.relu(self.glob_fc2(h))
        return h

    def forward(self, glob, ships, ship_mask, cands, cand_mask):
        """-> logits [B,C] (maskatut -1e9), value [B]"""
        h = self.encode(glob, ships, ship_mask)
        v = self.val_fc2(F.relu(self.val_fc1(h))).squeeze(-1)
        z = F.relu(self.cand_fc_c(cands[..., : self.dims["CAND_F"]]) + self.cand_fc_h(h).unsqueeze(1))
        logits = self.cand_out(z).squeeze(-1)
        logits = logits.masked_fill(~cand_mask, -1e9)
        return logits, v


def masked_log_softmax(logits, cand_mask):
    lp = F.log_softmax(logits, dim=-1)
    return lp.masked_fill(~cand_mask, 0.0)


def masked_entropy(logits, cand_mask):
    lp = F.log_softmax(logits, dim=-1)
    p = lp.exp()
    ent = -(p * lp).masked_fill(~cand_mask, 0.0).sum(-1)
    return ent


def count_params(net: nn.Module) -> int:
    return sum(p.numel() for p in net.parameters())
