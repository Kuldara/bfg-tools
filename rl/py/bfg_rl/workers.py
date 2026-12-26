"""Node-tyolaispooli: kaynnistaa N kpl rl/js/worker.js -prosesseja ja jakaa komennot niille.

Jokaisella tyolaisella on oma lukijasaie. Komento lahetetaan JSON-rivina stdin:iin ja vastaus
luetaan stdout:sta (yksi JSON-rivi per komento). stderr ohjataan lokiin.

Vikasietoisuus (18.10.2026: 1200 p -jatkoajo jai jumiin, kun kolmen tyon vastausrivi ei koskaan saapunut
vaikka tyolaiset olivat joutilaina ja kaksi tulostiedostoa oli kirjoitettu):
  * jokaisella kutsulla on juokseva id, ja vastaus tasmataan siihen; myohastynyt vastaus hylataan
  * run_jobs kayttaa tyokohtaista aikarajaa (oletus 900 s); aikarajan tai kuolleen tyolaisen jalkeen
    tyolainen kaynnistetaan uudelleen, ladatut politiikat ladataan uudelleen ja tyo yritetaan kerran uudestaan
"""
from __future__ import annotations

import itertools
import json
import os
import queue
import subprocess
import sys
import threading
import time
from pathlib import Path

SIM_ROOT = Path(__file__).resolve().parents[3]
from .common import NTYPES, TYPE_NAMES  # noqa: E402,F401  paatostyypit (rl/js/features.js DTYPES)
WORKER_JS = SIM_ROOT / "rl" / "js" / "worker.js"
_ids = itertools.count(1)


class Worker:
    def __init__(self, idx: int, node: str = "node", log_dir: Path | None = None):
        self.idx = idx
        self.node = node
        self.log_dir = log_dir
        self.lock = threading.Lock()
        self.busy = False
        self._spawn()

    def _spawn(self):
        self.log = open(self.log_dir / f"worker_{self.idx}.log", "a", encoding="utf-8") if self.log_dir else subprocess.DEVNULL
        self.p = subprocess.Popen(
            [self.node, "--max-old-space-size=2048", str(WORKER_JS)], cwd=str(SIM_ROOT), stdin=subprocess.PIPE,
            stdout=subprocess.PIPE, stderr=self.log, text=True, encoding="utf-8", bufsize=1,
        )
        self.q: queue.Queue = queue.Queue()
        self.t = threading.Thread(target=self._reader, args=(self.p, self.q), daemon=True)
        self.t.start()

    @staticmethod
    def _reader(p, q):
        try:
            for line in p.stdout:
                line = line.strip()
                if not line:
                    continue
                try:
                    q.put(json.loads(line))
                except json.JSONDecodeError:
                    q.put({"ok": False, "error": "bad line: " + line[:200]})
        except Exception as e:  # noqa: BLE001 (lukuvirhe: tyolainen katsotaan kuolleeksi)
            q.put({"ok": False, "error": "reader: " + repr(e), "exited": True})
            return
        q.put({"ok": False, "error": "worker exited", "exited": True})

    def call(self, cmd: dict, timeout: float | None = None) -> dict:
        cid = next(_ids)
        cmd = dict(cmd, id=cid)
        deadline = None if timeout is None else time.monotonic() + timeout
        with self.lock:
            self.p.stdin.write(json.dumps(cmd) + "\n")
            self.p.stdin.flush()
            while True:
                left = None if deadline is None else max(0.0, deadline - time.monotonic())
                try:
                    r = self.q.get(timeout=left)
                except queue.Empty:
                    raise TimeoutError(f"worker {self.idx} timeout on {cmd.get('cmd')} (id {cid})")
                if r.get("exited"):
                    raise RuntimeError(f"worker {self.idx} kuoli: {r.get('error')}")
                if r.get("id") == cid:
                    return r
                # myohastynyt vastaus aiempaan (aikakatkaistuun) kutsuun: hylataan
                print(f"[workers] tyolainen {self.idx}: hylattiin vanha vastaus id {r.get('id')} (odotettiin {cid})", file=sys.stderr)

    def restart(self, policies: dict[str, str]):
        """Tapetaan ja kaynnistetaan uudelleen; ladataan politiikat uudelleen."""
        try:
            self.p.kill()
        except Exception:  # noqa: BLE001
            pass
        try:
            self.p.wait(timeout=10)
        except Exception:  # noqa: BLE001
            pass
        if self.log is not subprocess.DEVNULL:
            try:
                self.log.close()
            except Exception:  # noqa: BLE001
                pass
        self._spawn()
        r = self.call({"cmd": "ping"}, timeout=120)
        if not r.get("ok"):
            raise RuntimeError(f"worker {self.idx} ei vastaa uudelleenkaynnistyksen jalkeen: {r}")
        for name, path in policies.items():
            r = self.call({"cmd": "load", "name": name, "path": str(path)}, timeout=120)
            if not r.get("ok"):
                raise RuntimeError(f"worker {self.idx}: politiikan {name} lataus epaonnistui: {r.get('error')}")

    def close(self):
        try:
            self.p.stdin.write(json.dumps({"cmd": "exit"}) + "\n")
            self.p.stdin.flush()
        except Exception:
            pass
        try:
            self.p.wait(timeout=5)
        except Exception:
            self.p.kill()
        if self.log is not subprocess.DEVNULL:
            self.log.close()


class WorkerPool:
    def __init__(self, n: int, node: str = "node", log_dir: Path | None = None):
        if log_dir:
            Path(log_dir).mkdir(parents=True, exist_ok=True)
        self.workers = [Worker(i, node, Path(log_dir) if log_dir else None) for i in range(n)]
        self.policies: dict[str, str] = {}
        self.restarts = 0
        for w in self.workers:
            r = w.call({"cmd": "ping"}, timeout=120)
            if not r.get("ok"):
                raise RuntimeError(f"worker {w.idx} ei vastaa: {r}")

    def __len__(self):
        return len(self.workers)

    def broadcast(self, cmd: dict, timeout: float = 120) -> list[dict]:
        out = []
        for w in self.workers:
            r = w.call(cmd, timeout=timeout)
            if not r.get("ok"):
                raise RuntimeError(f"worker {w.idx}: {r.get('error')}")
            out.append(r)
        return out

    def load(self, name: str, path: str | Path):
        self.policies[name] = str(path)
        return self.broadcast({"cmd": "load", "name": name, "path": str(path)})

    def unload(self, name: str):
        self.policies.pop(name, None)
        return self.broadcast({"cmd": "unload", "name": name})

    def run_jobs(self, jobs: list[dict], timeout: float = 900, retries: int = 1) -> list[dict]:
        """Jakaa tyot vapaille tyolaisille; palauttaa vastaukset tyojarjestyksessa.
        timeout = yhden tyon aikaraja sekunteina; aikarajan tai kuolleen tyolaisen jalkeen tyolainen
        kaynnistetaan uudelleen ja tyo yritetaan uudestaan enintaan `retries` kertaa."""
        results: list[dict | None] = [None] * len(jobs)
        jq: queue.Queue = queue.Queue()
        for i, j in enumerate(jobs):
            jq.put((i, j, 0))
        errors = []
        lock = threading.Lock()

        def run(w: Worker):
            while True:
                try:
                    i, j, tries = jq.get_nowait()
                except queue.Empty:
                    return
                try:
                    r = w.call(j, timeout=timeout)
                except Exception as e:  # noqa: BLE001
                    r = {"ok": False, "error": str(e), "_broken": True}
                if r.get("_broken"):
                    print(f"[workers] {r['error']} -> kaynnistetaan tyolainen {w.idx} uudelleen", file=sys.stderr, flush=True)
                    try:
                        w.restart(self.policies)
                        with lock:
                            self.restarts += 1
                    except Exception as e2:  # noqa: BLE001
                        print(f"[workers] uudelleenkaynnistys epaonnistui: {e2}", file=sys.stderr, flush=True)
                        with lock:
                            errors.append((i, str(e2)))
                            results[i] = {"ok": False, "error": str(e2)}
                        return
                    if tries < retries:
                        jq.put((i, j, tries + 1))
                        continue
                if not r.get("ok"):
                    with lock:
                        errors.append((i, r.get("error")))
                results[i] = r

        threads = [threading.Thread(target=run, args=(w,), daemon=True) for w in self.workers]
        for t in threads:
            t.start()
        for t in threads:
            t.join()
        # jos kaikki tyolaiset kuolivat kesken, jaljelle jaaneet tyot merkitaan epaonnistuneiksi
        while True:
            try:
                i, j, _ = jq.get_nowait()
            except queue.Empty:
                break
            results[i] = {"ok": False, "error": "ei kasitelty"}
            errors.append((i, "ei kasitelty"))
        if errors:
            print(f"[workers] {len(errors)} tyota epaonnistui, esim. {errors[0]}", file=sys.stderr, flush=True)
        return [r if r is not None else {"ok": False, "error": "ei tulosta"} for r in results]

    def close(self):
        for w in self.workers:
            w.close()


def rollout_jobs(n_games: int, games_per_job: int, seed_start: int, stage, sides: dict, out_dir: Path | None,
                 tag: str, temperature: float = 1.0, swap_sides: bool = True, rng_seed: int = 1,
                 extra: dict | None = None) -> list[dict]:
    jobs = []
    k = 0
    seed = seed_start
    while k < n_games:
        g = min(games_per_job, n_games - k)
        job = {
            "cmd": "rollout", "games": g, "seedStart": seed, "stage": stage, "sides": sides,
            "swapSides": swap_sides, "temperature": temperature, "rngSeed": rng_seed + len(jobs),
            "out": str(out_dir / f"{tag}_{len(jobs):04d}.bfgt") if out_dir else None,
        }
        if extra:
            job.update(extra)
        jobs.append(job)
        k += g
        seed += g
    return jobs


def summarize(results: list[dict]) -> dict:
    s = {"games": 0, "crashes": 0, "decisions": 0, "wins": {}, "draws": 0, "turns": 0, "ms": 0.0, "msPolicy": 0.0,
         "forwards": 0, "byType": [0] * NTYPES, "agree": [0] * NTYPES, "files": [], "errors": []}
    for r in results:
        if not r or not r.get("ok"):
            s["errors"].append(r.get("error") if r else "none")
            continue
        for k in ("games", "crashes", "decisions", "draws", "turns", "forwards"):
            s[k] += r.get(k, 0)
        s["ms"] = max(s["ms"], r.get("ms", 0))
        s["msPolicy"] += r.get("msPolicy", 0)
        for k, v in (r.get("wins") or {}).items():
            s["wins"][k] = s["wins"].get(k, 0) + v
        bt = r.get("byType") or []
        ag = r.get("agree") or []
        for i in range(min(NTYPES, len(bt))):
            s["byType"][i] += bt[i]
            s["agree"][i] += ag[i] if i < len(ag) else 0
        if r.get("file"):
            f = r["file"]
            s["files"].append(f["path"] if isinstance(f, dict) else f)
        s["errors"].extend(r.get("errors") or [])
    return s
