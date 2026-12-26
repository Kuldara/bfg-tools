"""BFGW-painotiedoston kirjoitus ja luku (sama muoto kuin rl/js/policy.js Policy.load).

'BFGW' | u32 otsikon pituus | otsikko-JSON | float32-data (W rivijarjestyksessa, sitten b)
"""
from __future__ import annotations

import json
import struct
from pathlib import Path

import numpy as np
import torch

from .model import PolicyNet, layers_for


def export_weights(net: PolicyNet, path: str | Path, meta: dict | None = None) -> Path:
    path = Path(path)
    sd = {k: v.detach().cpu().float().numpy() for k, v in net.state_dict().items()}
    layers = []
    blobs = []
    for name, out, inn, bias in layers_for(net.dims):
        w = sd[f"{name}.weight"]
        assert w.shape == (out, inn), (name, w.shape)
        blobs.append(np.ascontiguousarray(w, dtype=np.float32).tobytes())
        if bias:
            b = sd[f"{name}.bias"]
            assert b.shape == (out,), (name, b.shape)
            blobs.append(np.ascontiguousarray(b, dtype=np.float32).tobytes())
        layers.append({"name": name, "shape": [out, inn], "bias": bool(bias)})
    header = json.dumps({"version": 1, "dims": net.dims, "layers": layers, "meta": meta or {}}).encode("utf-8")
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    with open(tmp, "wb") as f:
        f.write(b"BFGW")
        f.write(struct.pack("<I", len(header)))
        f.write(header)
        for b in blobs:
            f.write(b)
    tmp.replace(path)
    return path


def read_header(path: str | Path) -> dict:
    data = Path(path).read_bytes()[:1 << 20]
    assert data[:4] == b"BFGW", path
    hl = struct.unpack("<I", data[4:8])[0]
    return json.loads(data[8:8 + hl].decode("utf-8"))


def read_meta(path: str | Path) -> dict:
    """Painotiedoston otsikon meta (esim. dtypes = montako paatostyyppia verkko osaa)."""
    return read_header(path).get("meta") or {}


def read_dims(path: str | Path) -> dict:
    """Painotiedoston verkon mitat (vaihe 3: piilokerrosten koot vaihtelevat)."""
    return read_header(path).get("dims") or {}


def import_weights(path: str | Path, net: PolicyNet | None = None) -> PolicyNet:
    data = Path(path).read_bytes()
    assert data[:4] == b"BFGW", path
    hl = struct.unpack("<I", data[4:8])[0]
    header = json.loads(data[8:8 + hl].decode("utf-8"))
    off = 8 + hl
    from .model import LEGACY_INPUTS
    hd = dict(LEGACY_INPUTS, **(header.get("dims") or {}))
    net = net if net is not None else PolicyNet(hd)
    want = {k: net.dims[k] for k in ("SHIP_H", "H", "CAND_H", "VAL_H")}
    got = {k: (header.get("dims") or {}).get(k, net.dims[k]) for k in want}
    if want != got:
        raise ValueError(f"painotiedoston mitat {got} eivat vastaa verkkoa {want}: {path}")
    sd = {}
    for L in header["layers"]:
        out, inn = L["shape"]
        w = np.frombuffer(data, dtype=np.float32, count=out * inn, offset=off).reshape(out, inn).copy()
        off += out * inn * 4
        sd[f"{L['name']}.weight"] = torch.from_numpy(w)
        if L["bias"]:
            b = np.frombuffer(data, dtype=np.float32, count=out, offset=off).copy()
            off += out * 4
            sd[f"{L['name']}.bias"] = torch.from_numpy(b)
    net.load_state_dict(sd)
    return net
