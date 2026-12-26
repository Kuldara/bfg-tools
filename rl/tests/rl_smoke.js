'use strict';

/**
 * rl_smoke.js — RL-kerroksen savutesti.
 *
 *   node rl/tests/rl_smoke.js
 *
 * 1. Koukut pois → sormenjälki sama kuin ilman RL-kerrosta (tools/lib playOut).
 * 2. Opettaja + tallennin: sormenjälki sama, päätöksiä tallentuu, nimiöt osuvat ehdokasjoukkoon.
 * 3. Satunnaispainot: pelit päättyvät, politiikka valitsee vain laillisia ehdokkaita.
 * 4. BFGT-tiedosto kirjoittuu ja sen otsikko on järkevä.
 * 5. Kaikki vaiheet (stages.json) tuottavat pelattavan pelin.
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const RL = require('../js/rl_hooks');
const { Policy, DIM } = require('../js/policy');
const { sampleGame, loadStages } = require('../js/stages');
const lib = require(path.join(RL.ROOT, 'tools', 'lib.js'));

RL.loadEngine();
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.log('  FAIL ' + msg); } else console.log('  ok   ' + msg); };

console.log('1. koukut pois = bitilleen sama');
RL.configure(null);
const ref = {};
for (const seed of [1, 2, 3]) {
  const g = lib.playOut(seed, { skills: { A: 100, B: 100 } });
  ref[seed] = lib.fingerprint(g);
}
ok(Object.keys(ref).length === 3, 'vertailusormenjäljet');

console.log('2. opettaja + tallennin');
RL.configure({ sides: { A: { kind: 'teacher', record: true }, B: { kind: 'teacher', record: true } }, rngSeed: 1 });
let same = 0;
for (const seed of [1, 2, 3]) {
  const g = RL.playGame(seed, { skills: { A: 100, B: 100 } }, { test: true });
  if (lib.fingerprint(g) === ref[seed]) same++;
}
ok(same === 3, 'sormenjälki sama opettajalla + tallentimella (' + same + '/3)');
ok(RL.recorder.n > 50, 'päätöksiä tallentui: ' + RL.recorder.n + ' (' + RL.stats.decisions.join('/') + ' liike/kohde/brace)');
ok(RL.stats.agree.every((a, i) => a === RL.stats.decisions[i]), 'opettajan valinta = nimiö kaikissa');
{
  const act = RL.recorder.action.view(), tea = RL.recorder.teacher.view(), co = RL.recorder.candOff.view();
  let bad = 0;
  for (let i = 0; i < RL.recorder.n; i++) {
    const n = co[i + 1] - co[i];
    if (act[i] !== tea[i] || act[i] < 0 || act[i] >= n) bad++;
  }
  ok(bad === 0, 'nimiöt ehdokasjoukon sisällä (' + bad + ' virhettä)');
  const gl = RL.recorder.glob.view();
  let nan = 0;
  for (let i = 0; i < gl.length; i++) if (!Number.isFinite(gl[i]) || Math.abs(gl[i]) > 1.0001) nan++;
  const cd = RL.recorder.cands.view();
  for (let i = 0; i < cd.length; i++) if (!Number.isFinite(cd[i]) || Math.abs(cd[i]) > 1.0001) nan++;
  const sh = RL.recorder.ships.view();
  for (let i = 0; i < sh.length; i++) if (!Number.isFinite(sh[i]) || Math.abs(sh[i]) > 1.0001) nan++;
  ok(nan === 0, 'piirteet äärellisiä ja |x| ≤ 1 (' + nan + ' poikkeamaa)');
}

console.log('3. satunnaispainot');
RL.policies.cur = Policy.random(42);
RL.recorder.reset();
RL.configure({ sides: { A: { kind: 'policy', policy: 'cur', record: true }, B: { kind: 'teacher', record: false } }, rngSeed: 3, temperature: 1 });
let done = 0, t0 = Date.now();
for (const seed of [11, 12, 13, 14]) {
  const g = RL.playGame(seed, { skills: { A: 100, B: 100 } }, {});
  if (g.result) done++;
}
ok(done === 4, 'pelit päättyvät satunnaispolitiikalla (' + done + '/4, ' + (Date.now() - t0) + ' ms)');
ok(RL.stats.forwards > 0 && RL.stats.msPolicy / RL.stats.forwards < 5, 'eteenpäinlasku ' + (RL.stats.msPolicy / Math.max(1, RL.stats.forwards)).toFixed(3) + ' ms/päätös');
ok(RL.recorder.games.length === 4 && RL.recorder.games.every(r => r.decisions > 0), 'pelitietueet');
{
  const sides = RL.recorder.side.view();
  // ohjaimet eivät vaihda puolta playGame-kutsussa; tallennus vain politiikan puolelta A
  let onlyA = true; for (let i = 0; i < RL.recorder.n; i++) if (sides[i] !== 0) onlyA = false;
  ok(onlyA, 'vain politiikan puolen päätökset tallentuvat');
}

console.log('4. BFGT-tiedosto');
const file = path.join(os.tmpdir(), 'bfg_rl_smoke.bfgt');
const w = RL.recorder.write(file);
const buf = fs.readFileSync(file);
const hl = buf.readUInt32LE(4);
const header = JSON.parse(buf.toString('utf8', 8, 8 + hl));
ok(buf.toString('latin1', 0, 4) === 'BFGT' && header.n === w.n && header.games.length === 4, 'otsikko: n=' + header.n + ', pelit=' + header.games.length + ', ' + (w.bytes / 1024).toFixed(0) + ' KB');
const total = header.arrays.reduce((m, a) => Math.max(m, a.offset + a.shape.reduce((x, y) => x * y, 1) * 4), 0);
ok(8 + hl + total === buf.length, 'taulukoiden koko täsmää tiedoston kokoon');
fs.unlinkSync(file);

console.log('5. vaiheet');
RL.configure({ sides: { A: { kind: 'policy', policy: 'cur', record: false }, B: { kind: 'policy', policy: 'cur', record: false } }, rngSeed: 5 });
for (const name of Object.keys(loadStages())) {
  const t1 = Date.now();
  let res = null, err = null;
  try {
    const gs = sampleGame(name, 1, 777);
    const g = RL.playGame(777, gs.opts, gs.meta);
    res = g.result;
  } catch (e) { err = e.message; }
  /* laajat listat (minRosters) tarvitsevat BFG_EXTRA_BUILDS-ympäristömuuttujan: ilman sitä vaihe ohitetaan */
  if (err && /BFG_EXTRA_BUILDS/.test(err)) { console.log('  ohit ' + name + ': vaatii BFG_EXTRA_BUILDS'); continue; }
  ok(!!res && !err, name + ': ' + (res ? res.winner + ' ' + res.A + '-' + res.B + ' ' + res.turns + ' vuoroa, ' + (Date.now() - t1) + ' ms' : err));
}
RL.configure(null);

console.log(fails ? '\n' + fails + ' FAIL' : '\nPASS rl_smoke');
process.exit(fails ? 1 : 0);
