'use strict';

/**
 * worker.js — Node-työläinen Python-oppijalle. JSON-rivit stdin → stdout.
 *
 *   node rl/js/worker.js
 *
 * Komennot (yksi JSON per rivi):
 *   { "cmd": "ping" }
 *   { "cmd": "load", "name": "cur", "path": "…/weights.bfgw" }        politiikka nimellä
 *   { "cmd": "unload", "name": "old3" }
 *   { "cmd": "rollout", "games": 16, "seedStart": 1000, "stage": "s1_duel" | {…},
 *     "sides": { "A": { "kind": "policy", "policy": "cur", "record": true },
 *                "B": { "kind": "teacher", "record": false } },
 *     "swapSides": true,            ohjaimet vaihtavat puolta joka toisessa peliparissa
 *     "temperature": 1.0, "rngSeed": 1, "out": "…/traj.bfgt" | null,
 *     "recordForced": false,        true = tallenna myös opettajalle pakotetut päätökset (BC-tislaus)
 *     "recordProbs": false }        true = tallenna tuottavan politiikan todennäköisyydet ehdokkaille (pehmeä tislaus)
 *   { "cmd": "exit" }
 *
 * Vastaus: { ok: true, … } tai { ok: false, error }. Lokit stderr:iin.
 * Peli i käyttää siementä seedStart + i. Kaatunut peli kirjataan (crashes) ja ohitetaan.
 */

const readline = require('readline');
const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const { sampleGame } = require('./stages');

RL.loadEngine();

function swapSpec(sides) { return { A: sides.B, B: sides.A }; }

function rollout(c) {
  const games = c.games | 0;
  const seedStart = c.seedStart | 0;
  const sides = c.sides || { A: { kind: 'teacher', record: true }, B: { kind: 'teacher', record: true } };
  RL.recorder.reset();
  RL.configure({ sides, temperature: c.temperature || 1, rngSeed: (c.rngSeed || 1) ^ seedStart, record: !!c.out,
    recordForced: !!c.recordForced, recordProbs: !!c.recordProbs });
  const t0 = process.hrtime.bigint();
  const stats = { games: 0, crashes: 0, decisions: 0, wins: {}, draws: 0, turns: 0, errors: [] };
  const kindOf = (s) => (s.kind === 'policy' || s.kind === 'argmax' || s.kind === 'epsilon') ? (s.policy || 'cur') : s.kind;
  for (let i = 0; i < games; i++) {
    const seed = seedStart + i;
    const swapCtrl = c.swapSides !== false && ((i >> 1) % 2 === 1);
    const useSides = swapCtrl ? swapSpec(sides) : sides;
    RL.cfg.sides = useSides;
    let gs;
    try {
      gs = sampleGame(c.stage, i, seed);
    } catch (e) { stats.errors.push('stage: ' + e.message); break; }
    const meta = Object.assign({}, gs.meta, { ctrlA: kindOf(useSides.A), ctrlB: kindOf(useSides.B) });
    try {
      const g = RL.playGame(seed, gs.opts, meta);
      const r = g.result;
      stats.games++;
      stats.turns += r.turns;
      if (r.winner === 'draw') stats.draws++;
      else { const k = meta['ctrl' + r.winner]; stats.wins[k] = (stats.wins[k] || 0) + 1; }
    } catch (e) {
      stats.crashes++;
      if (stats.errors.length < 5) stats.errors.push('seed ' + seed + ': ' + (e && e.message || e));
    }
  }
  stats.decisions = RL.recorder.n;
  stats.ms = Number(process.hrtime.bigint() - t0) / 1e6;
  stats.byType = RL.stats.decisions.slice();
  stats.agree = RL.stats.agree.slice();
  stats.msPolicy = +RL.stats.msPolicy.toFixed(1);
  stats.forwards = RL.stats.forwards;
  if (c.out && RL.recorder.n > 0) stats.file = Object.assign({ path: c.out }, RL.recorder.write(c.out));
  /* returnGames: pelitietueet vastaukseen (analyysiajot ilman trajektoritiedostoa) */
  if (c.returnGames) stats.gamesList = RL.recorder.games.slice();
  RL.recorder.reset();
  RL.configure(null);
  return stats;
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
const send = (o) => process.stdout.write(JSON.stringify(o) + '\n');

rl.on('line', (line) => {
  line = line.trim();
  if (!line) return;
  let c;
  try { c = JSON.parse(line); } catch (e) { send({ ok: false, error: 'bad json' }); return; }
  try {
    switch (c.cmd) {
      case 'ping': send({ ok: true, pid: process.pid, id: c.id }); break;
      case 'load': RL.policies[c.name || 'cur'] = Policy.load(c.path); send({ ok: true, id: c.id, name: c.name || 'cur' }); break;
      case 'unload': delete RL.policies[c.name]; send({ ok: true, id: c.id }); break;
      case 'rollout': { const s = rollout(c); s.ok = true; s.id = c.id; send(s); break; }
      case 'exit': send({ ok: true, id: c.id }); process.exit(0); break;
      default: send({ ok: false, id: c.id, error: 'tuntematon komento ' + c.cmd });
    }
  } catch (e) {
    send({ ok: false, id: c.id, error: String(e && e.stack || e) });
  }
});
rl.on('close', () => process.exit(0));
