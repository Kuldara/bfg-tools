'use strict';

/**
 * paatoslaskuri.js — montako päätöstä kutakin tyyppiä peliä kohti syntyy ja mikä on opettajan
 * kyllä-osuus binääripäätöksissä (irtautuminen, Reload). Opettaja pelaa molemmin puolin ja
 * tallentaa; pelit samalla siemenvirralla kuin stages.js.
 *
 *   node rl/js/paatoslaskuri.js 60 s4_fe1200_v4
 */

const RL = require('./rl_hooks');
const FEAT = require('./features');
const { sampleGame } = require('./stages');

const games = Number(process.argv[2] || 40);
const stage = process.argv[3] || 's4_fe1200_v4';
const NAMES = ['liike', 'kohde', 'brace', 'torp', 'koneet', 'board', 'ram', 'irtaut', 'reload', 'nova', 'konetht'];

RL.loadEngine();
RL.configure({ sides: { A: { kind: 'teacher', record: true }, B: { kind: 'teacher', record: true } }, rngSeed: 5 });
let played = 0;
for (let i = 0; i < games; i++) {
  const seed = 4_200_000 + i;
  const gs = sampleGame(stage, i, seed);
  try { RL.playGame(seed, gs.opts, gs.meta); played++; } catch (e) { console.log('kaatui', seed, e.message); }
}
const dt = RL.recorder.dtype.view(), tea = RL.recorder.teacher.view(), co = RL.recorder.candOff.view();
const yes = new Array(FEAT.DTYPES).fill(0), nc = new Array(FEAT.DTYPES).fill(0);
for (let i = 0; i < RL.recorder.n; i++) { if (tea[i] === 1) yes[dt[i]]++; nc[dt[i]] += co[i + 1] - co[i]; }
console.log(`${stage}: ${played} peliä, ${RL.recorder.n} päätöstä`);
for (let k = 0; k < FEAT.DTYPES; k++) {
  const n = RL.stats.decisions[k];
  console.log(`  ${String(k).padStart(2)} ${NAMES[k].padEnd(7)} ${String(n).padStart(6)}  ${(n / Math.max(1, played)).toFixed(2).padStart(7)}/peli` +
    `  ehdokkaita ${(nc[k] / Math.max(1, n)).toFixed(1).padStart(5)}` + (k >= 7 && k <= 8 ? `  opettaja kyllä ${(100 * yes[k] / Math.max(1, n)).toFixed(1)} %` : ''));
}
