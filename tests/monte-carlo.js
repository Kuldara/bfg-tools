'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

global.window = global;
const root = path.resolve(__dirname, '..');
for (const file of ['rules.js', 'engine.js', 'ai.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(root, 'js', file), 'utf8'), { filename: file });
}

const count = Math.max(1, Number.parseInt(process.argv[2] || '600', 10));
const clampSkill = value => Math.max(0, Math.min(100, Number.parseInt(value, 10)));
const skills = {
  A: Number.isFinite(Number.parseInt(process.argv[3], 10)) ? clampSkill(process.argv[3]) : 100,
  B: Number.isFinite(Number.parseInt(process.argv[4], 10)) ? clampSkill(process.argv[4]) : 100,
};
const total = {
  games: count, wins: { A: 0, B: 0, draw: 0 },
  vp: { A: 0, B: 0 }, survivors: { A: 0, B: 0 },
  wiped: { A: 0, B: 0 }, turns: 0,
};

for (let seed = 1; seed <= count; seed++) {
  const result = global.BFGEngine.simulate(seed, 8, { skills });
  total.wins[result.winner]++;
  total.vp.A += result.A;
  total.vp.B += result.B;
  total.survivors.A += result.survivors.A;
  total.survivors.B += result.survivors.B;
  if (result.survivors.B === 0) total.wiped.A++;
  if (result.survivors.A === 0) total.wiped.B++;
  total.turns += result.turns;
}

const pct = n => +(100 * n / count).toFixed(1);
const avg = n => +(n / count).toFixed(2);
console.log(JSON.stringify({
  games: count,
  skills,
  winPercent: {
    A: pct(total.wins.A), B: pct(total.wins.B), draw: pct(total.wins.draw),
  },
  averageVP: { A: avg(total.vp.A), B: avg(total.vp.B) },
  averageSurvivors: { A: avg(total.survivors.A), B: avg(total.survivors.B) },
  opponentWipedPercent: { A: pct(total.wiped.A), B: pct(total.wiped.B) },
  averageTurns: avg(total.turns),
}, null, 2));
