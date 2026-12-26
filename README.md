# BFG battle simulator (shared snapshot)

A snapshot of the private battle simulator that `packages/rules/README.md` and
ADR-0003 on `main` mention. It is shared for reading and borrowing. It is not
part of BFG Tools, it is not merged to `main`, and there is no promise of
updates or support.

The code comments and the documents are in Finnish. The play page is in
English; the engine's battle log is in Finnish (the replay fingerprints depend
on that text) and `raportti/kaannos.js` translates its lines for display.

## Start here

Open a page straight from disk. There is no build and nothing to install.

| Page | What it is |
|---|---|
| `pelaa.html` | **play a game**: you against the scripted AI or the neural network, hot seat, or AI against AI |
| `index.html` | watch and scrub a seeded battle, Monte Carlo, terrain, fleets |
| `tilanne.html` | set up a position on the table and analyse it |

## Where things are

| Path | What it is |
|---|---|
| `js/engine.js` | the rules engine: `Game(seed, opts).play()` is a generator that yields at every event |
| `js/ai.js` | the scripted AI ("teacher"), its doctrines, and the hooks a player or a network answers |
| `js/rules.js`, `js/terrain.js` | dice, tables, profiles, geometry, terrain generator |
| `js/pelaa.js` | the controller of the play page, no DOM: replay from the seed plus a decision log |
| `raportti/tallennin.js`, `raportti/soitin.js` | the recorder and the player of replay tapes |
| `rl/` | the neural network: features and inference in JavaScript, training in PyTorch (`rl/LUEMINUT.md`) |
| `rl/weights/e4_it3109.bfgw` | the final network, the same one `pelaa.html` uses |
| `tutkimus/listat/` | fleet lists the games are played with: archetypes, own lists, random legal lists |
| `tutkimus/neuro/` | results of the network's study runs, as JSON |
| `handoff/02_ARKKITEHTUURI.md` | architecture and the four invariants; read this first |
| `handoff/04_LOYDOKSET.md` | balance findings and AI ideas that were tried and rejected |
| `handoff/14_PELAA.md` | how the play page and its decision log work |

The network answers 11 kinds of decision (movement, targets, brace, ordnance,
boarding and so on) by choosing among the legal candidates the scripted AI
produces. It beat the scripted AI in 72.9 % of 1000 fresh 1200-point games.

## Tests

The rules test and the fleet tools read `domain.js` and `bfg_data.json` from a
checkout of `main`: put one next to this folder as `bfg-tools`, or point
`BFG_BUILDER` at it. The pages and the other tests below need only this folder.

```bash
node tests/rules-regression.js    # needs the checkout of main
node tests/baseline.js            # 200 seeds, bit for bit
node tests/pelaa.js
node rl/tests/rl_smoke.js
```

These pass in this snapshot. Some of the other files in `tests/` are older or
expect the v0.36 data (`tests/listat.js`), and are not kept green. Training
needs Python with `torch` and `numpy`.

## Know before you borrow

- The profiles and rules follow Rulebook v1.10 and Fleets v0.36. The tools on
  `main` have moved to v1.11 and v0.40.
- `Math.random()` is never used in a game: the same seed and options give the
  same battle, and replays, undo and tests all rest on that.
- Documents and comments refer to some files that are not in this snapshot
  (older notes, raw run data, the rulebooks).
