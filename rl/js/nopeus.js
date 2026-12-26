'use strict';

/**
 * nopeus.js — pelin kesto ohjaimittain yhdessä prosessissa (ms/peli), samat siemenet.
 *
 *   node rl/js/nopeus.js [pelejä] [vaihe] [painot.bfgw]
 *
 * Ohjaimet: opettaja molemmin puolin; politiikka (painot, osatut tyypit meta.dtypes) vs opettaja;
 * sama politiikka kaikilla tyypeillä (meta.dtypes = 1000) vs opettaja.
 */

const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const { sampleGame } = require('./stages');

const n = Number(process.argv[2] || 12);
const stage = process.argv[3] || 's4_fe1200_v4';
const wpath = process.argv[4];
RL.loadEngine();
const base = wpath ? Policy.load(wpath) : Policy.random(5);
const all = wpath ? Policy.load(wpath) : Policy.random(5);
all.meta = Object.assign({}, all.meta, { meta: Object.assign({}, (all.meta && all.meta.meta) || {}, { dtypes: 1000 }) });
if (!wpath) base.meta = { version: 1 };
RL.policies.base = base;
RL.policies.all = all;

function run(label, sides) {
  RL.configure({ sides, rngSeed: 9, record: false });
  const t0 = process.hrtime.bigint();
  let turns = 0;
  for (let i = 0; i < n; i++) {
    const seed = 8_100_000 + i;
    const gs = sampleGame(stage, i, seed);
    turns += RL.playGame(seed, gs.opts, gs.meta).result.turns;
  }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  const fw = RL.stats.forwards;
  console.log(`${label.padEnd(34)} ${(ms / n).toFixed(0).padStart(6)} ms/peli  ${(turns / n).toFixed(1)} vuoroa  ` +
    `${(fw / n).toFixed(0)} päätöstä/peli  politiikka ${(RL.stats.msPolicy / n).toFixed(0)} ms/peli  [${RL.stats.decisions.join('/')}]`);
}
run('opettaja vs opettaja', { A: { kind: 'teacher' }, B: { kind: 'teacher' } });
run('politiikka (osatut tyypit) vs opettaja', { A: { kind: 'argmax', policy: 'base' }, B: { kind: 'teacher' } });
run('politiikka (kaikki tyypit) vs opettaja', { A: { kind: 'argmax', policy: 'all' }, B: { kind: 'teacher' } });
