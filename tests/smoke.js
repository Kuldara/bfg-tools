'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

global.window = global;
const root = path.resolve(__dirname, '..');
for (const file of ['rules.js', 'engine.js', 'ai.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(root, 'js', file), 'utf8'), { filename: file });
}

const totals = { A: 0, B: 0, draw: 0, vpA: 0, vpB: 0 };
for (let seed = 1; seed <= 100; seed++) {
  const result = global.BFGEngine.simulate(seed, 8);
  assert.ok(result, `seed ${seed} returned no result`);
  assert.ok(Number.isFinite(result.A) && Number.isFinite(result.B), `seed ${seed} returned invalid VP`);
  assert.ok(result.turns <= 8, `seed ${seed} exceeded the turn limit`);
  totals[result.winner]++;
  totals.vpA += result.A;
  totals.vpB += result.B;
}

totals.vpA = +(totals.vpA / 100).toFixed(2);
totals.vpB = +(totals.vpB / 100).toFixed(2);
console.log('100/100 full simulations passed.', totals);

const clamped = new global.BFGEngine.Game(1,
  { headless: true, skills: { A: -20, B: 140 } });
assert.deepStrictEqual(clamped.skills, { A: 0, B: 100 });

const implicit = global.BFGEngine.simulate(31415, 8);
const explicit = global.BFGEngine.simulate(31415, 8,
  { skills: { A: 100, B: 100 } });
assert.deepStrictEqual(implicit, explicit, 'explicit 100/100 must preserve the default AI');

let changed = 0;
const combinations = [
  { A: 20, B: 100 },
  { A: 100, B: 20 },
  { A: 20, B: 20 },
];
for (const skill of combinations) {
  for (let testSeed = 1; testSeed <= 25; testSeed++) {
    const skilled = global.BFGEngine.simulate(testSeed, 8, { skills: skill });
    const again = global.BFGEngine.simulate(testSeed, 8, { skills: skill });
    assert.deepStrictEqual(skilled, again, 'same seed and skills must be deterministic');
    assert.ok(['A', 'B', 'draw'].includes(skilled.winner));
    const baseline = global.BFGEngine.simulate(testSeed, 8);
    if (JSON.stringify(skilled) !== JSON.stringify(baseline)) changed++;
  }
}
assert.ok(changed > 0, 'lower skills should change at least some simulated outcomes');
console.log('75/75 skill-level simulations passed; deterministic outcomes changed in', changed, 'cases.');

let expanded = 0;
for (const preset of ['phase2', 'phase3']) {
  for (let testSeed = 1; testSeed <= 10; testSeed++) {
    const result = global.BFGEngine.simulate(testSeed, 8,
      { fleets: global.BFG.FLEET_PRESETS[preset] });
    assert.ok(result && ['A', 'B', 'draw'].includes(result.winner));
    assert.ok(Number.isFinite(result.A) && Number.isFinite(result.B));
    assert.ok(result.turns <= 8);
    expanded++;
  }
}
console.log(expanded + '/' + expanded + ' Phase 2–3 fleet simulations passed.');

let terrainRuns = 0;
for (const terrain of ['training', 'phase1']) {
  for (let testSeed = 1; testSeed <= 20; testSeed++) {
    const opts = { terrain };
    const result = global.BFGEngine.simulate(testSeed, 8, opts);
    const again = global.BFGEngine.simulate(testSeed, 8, opts);
    assert.deepStrictEqual(result, again, 'terrain simulations must remain deterministic');
    assert.ok(result && ['A', 'B', 'draw'].includes(result.winner));
    assert.ok(Number.isFinite(result.A) && Number.isFinite(result.B));
    terrainRuns++;
  }
}
console.log(terrainRuns + '/' + terrainRuns + ' terrain simulations passed deterministically.');

let randomTerrainRuns = 0;
for (let testSeed = 1; testSeed <= 50; testSeed++) {
  const opts = { terrain: 'random' };
  const result = global.BFGEngine.simulate(testSeed, 8, opts);
  const again = global.BFGEngine.simulate(testSeed, 8, opts);
  assert.deepStrictEqual(result, again, 'Primary Biosphere RNG games must remain deterministic');
  assert.ok(result && ['A', 'B', 'draw'].includes(result.winner));
  assert.ok(Number.isFinite(result.A) && Number.isFinite(result.B));
  randomTerrainRuns++;
}
console.log(randomTerrainRuns + '/' + randomTerrainRuns + ' Primary Biosphere RNG simulations passed.');

let combinedRuns = 0;
for (const preset of ['phase2', 'phase3']) {
  for (let testSeed = 1; testSeed <= 5; testSeed++) {
    const result = global.BFGEngine.simulate(testSeed, 8,
      { fleets: global.BFG.FLEET_PRESETS[preset], terrain: 'phase1' });
    assert.ok(result && ['A', 'B', 'draw'].includes(result.winner));
    assert.ok(Number.isFinite(result.A) && Number.isFinite(result.B));
    combinedRuns++;
  }
}
console.log(combinedRuns + '/' + combinedRuns + ' expanded-fleet terrain simulations passed.');
