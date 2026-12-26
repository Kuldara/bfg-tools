"""Vie politiikan ONNX-muotoon ja tarkistaa onnxruntimella, etta tulos vastaa PyTorchia.

  python rl/py/export_onnx.py --weights rl_data/runs/s1/weights/best.bfgw --out rl_data/runs/s1/policy.onnx

ONNX-malli ottaa pehmustetut tensorit (glob [B,104], ships [B,S,28], ship_mask [B,S], cands [B,C,40], cand_mask [B,C])
ja palauttaa (logits [B,C], value [B]). Dynaamiset akselit B, S, C. Nopean CPU-ajon vaihtoehto JS-verkolle,
jos analyysiajot tehdaan Pythonista; itse simulaattori kayttaa rl/js/policy.js:aa suoraan.
"""
from __future__ import annotations

import argparse
import sys
import time
from pathlib import Path

import numpy as np
import torch

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.model import PolicyNet  # noqa: E402
from bfg_rl.weights import import_weights  # noqa: E402


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--weights", required=True)
    p.add_argument("--out", required=True)
    p.add_argument("--opset", type=int, default=17)
    a = p.parse_args()
    net = import_weights(a.weights).eval()
    B, S, C = 2, 5, 7
    ex = (torch.randn(B, 104), torch.randn(B, S, 28), torch.ones(B, S, dtype=torch.bool), torch.randn(B, C, 40), torch.ones(B, C, dtype=torch.bool))
    ex[2][1, 3:] = False
    ex[4][0, 5:] = False
    torch.onnx.export(
        net, ex, a.out, opset_version=a.opset, input_names=["glob", "ships", "ship_mask", "cands", "cand_mask"],
        output_names=["logits", "value"],
        dynamic_axes={"glob": {0: "B"}, "ships": {0: "B", 1: "S"}, "ship_mask": {0: "B", 1: "S"}, "cands": {0: "B", 1: "C"},
                      "cand_mask": {0: "B", 1: "C"}, "logits": {0: "B", 1: "C"}, "value": {0: "B"}},
        dynamo=False,
    )
    import onnxruntime as ort
    sess = ort.InferenceSession(a.out, providers=["CPUExecutionProvider"])
    feed = {n: t.numpy() for n, t in zip(["glob", "ships", "ship_mask", "cands", "cand_mask"], ex)}
    lo, va = sess.run(None, feed)
    with torch.no_grad():
        lt, vt = net(*ex)
    m = ex[4].numpy()
    d = np.abs(lo - lt.numpy())[m].max()
    dv = np.abs(va - vt.numpy()).max()
    print(f"ONNX {a.out}: max |logit ero| {d:.2e}, |arvo ero| {dv:.2e}")
    # nopeus: 1 paatos kerrallaan, 10 alusta, 30 ehdokasta
    feed1 = {"glob": np.random.randn(1, 104).astype(np.float32), "ships": np.random.randn(1, 10, 28).astype(np.float32),
             "ship_mask": np.ones((1, 10), bool), "cands": np.random.randn(1, 30, 40).astype(np.float32), "cand_mask": np.ones((1, 30), bool)}
    for _ in range(20):
        sess.run(None, feed1)
    t0 = time.perf_counter()
    n = 2000
    for _ in range(n):
        sess.run(None, feed1)
    print(f"onnxruntime CPU: {(time.perf_counter() - t0) / n * 1e6:.0f} us/paatos (1 x 10 alusta x 30 ehdokasta)")
    sys.exit(0 if d < 1e-4 and dv < 1e-4 else 1)


if __name__ == "__main__":
    main()
