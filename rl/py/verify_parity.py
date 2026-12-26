"""Pariteettitarkistus: JS-verkko (policy.js) vs PyTorch-malli (model.py) samoilla painoilla ja piirteilla.

  python rl/py/verify_parity.py [traj.bfgt]

Ilman argumenttia ajaa tyolaisella 4 opettajapelia (s1_duel + s3_subsets) ja kayttaa niiden piirteita.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import torch

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bfg_rl.model import PolicyNet  # noqa: E402
from bfg_rl.traj import pad_batch, read_bfgt  # noqa: E402
from bfg_rl.weights import export_weights, import_weights  # noqa: E402
from bfg_rl.workers import SIM_ROOT, WorkerPool  # noqa: E402


def main():
    tmp = Path(tempfile.mkdtemp(prefix="bfg_parity_"))
    torch.manual_seed(1)
    dims = None
    if "--dims" in sys.argv:
        from bfg_rl.model import parse_dims
        k = sys.argv.index("--dims")
        dims = parse_dims(sys.argv[k + 1])
        del sys.argv[k:k + 2]
    net = PolicyNet(dims)
    print(f"verkko {net.dims}")
    # satunnaiset, ei-pienet painot jotta erot nakyvat
    with torch.no_grad():
        for p in net.parameters():
            p.uniform_(-0.3, 0.3)
    wpath = export_weights(net, tmp / "w.bfgw")
    net2 = import_weights(wpath)
    for (k, a), (k2, b) in zip(net.state_dict().items(), net2.state_dict().items()):
        assert k == k2 and torch.equal(a, b), k
    print("painot: vienti/tuonti identtinen")

    if len(sys.argv) > 1:
        tpath = Path(sys.argv[1])
    else:
        pool = WorkerPool(1)
        tpath = tmp / "t.bfgt"
        r = pool.run_jobs([{
            "cmd": "rollout", "games": 4, "seedStart": 500, "stage": "s3_subsets",
            "sides": {"A": {"kind": "teacher", "record": True}, "B": {"kind": "teacher", "record": True}},
            "out": str(tpath),
        }])[0]
        pool.close()
        assert r.get("ok"), r
        print(f"opettajapelit: {r['games']} pelia, {r['decisions']} paatosta")
    t = read_bfgt(tpath)
    n = min(t.n, 2000)
    dump = tmp / "js.json"
    subprocess.run(["node", str(SIM_ROOT / "rl/js/forward_dump.js"), str(wpath), str(tpath), str(dump), str(n)], check=True, cwd=SIM_ROOT)
    js = json.loads(dump.read_text())

    net.eval()
    with torch.no_grad():
        b = pad_batch(t, np.arange(n), "cpu")
        logits, v = net(b["glob"], b["ships"], b["ship_mask"], b["cands"], b["cand_mask"])
    maxd = 0.0
    maxv = 0.0
    for i in range(n):
        nc = int(b["cand_mask"][i].sum())
        lj = np.array(js[i]["logits"], np.float64)
        lt = logits[i, :nc].numpy().astype(np.float64)
        assert len(lj) == nc, (i, len(lj), nc)
        maxd = max(maxd, float(np.abs(lj - lt).max()))
        maxv = max(maxv, abs(js[i]["value"] - float(v[i])))
    print(f"paatoksia {n}: max |logit ero| = {maxd:.2e}, max |arvo ero| = {maxv:.2e}")
    ok = maxd < 1e-3 and maxv < 1e-3
    print("PASS pariteetti" if ok else "FAIL pariteetti")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
