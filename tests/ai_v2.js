'use strict';

/* AI v2 (T-K-1/T-K-2, handoff/10_KAIKKI_VS_KAIKKI.md): preset 'v2' = faktion oletukset,
   eksplisiittinen arvo ohittaa, tyranidit -> hive, oletus ('auto') ennallaan. */
const assert = require('assert');
const { loadEngine, playOut, fingerprint } = require('../tools/lib');
loadEngine();
const B = global.BFG;
const E = global.BFGEngine;

function opts(a, b, doctrine) {
  return {
    scenarioType: 'fleetengagement',
    factions: { A: B.ROSTERS[a].faction, B: B.ROSTERS[b].faction },
    fleets: { A: B.ROSTERS[a].ships, B: B.ROSTERS[b].ships },
    doctrine,
  };
}
const fp = (a, b, d, seed) => fingerprint(playOut(seed, opts(a, b, d)));
let n = 0;
const ok = (name, f) => { f(); n++; console.log('PASS ' + name); };

ok('v2 = eksplisiittinen brace aggressive (Chaos vs Orkit, 3 siementä)', () => {
  for (const seed of [11, 12, 13]) {
    const a = fp('own_chaos', 'own_orks', { A: { preset: 'v2' }, B: { preset: 'v2' } }, seed);
    const b = fp('own_chaos', 'own_orks', { A: { brace: 'aggressive', range: 'hold30' }, B: { brace: 'aggressive' } }, seed);
    assert.strictEqual(a, b, 'seed ' + seed);
  }
});
ok('v2 Necroneilla lisäksi shootOrdnance never', () => {
  const g = new E.Game(5, { ...opts('own_necrons', 'own_orks', { A: { preset: 'v2' } }), headless: true });
  assert.strictEqual(g.doctrineOf('A').brace, 'aggressive');
  assert.strictEqual(g.doctrineOf('A').shootOrdnance, 'never');
  assert.strictEqual(g.doctrineOf('B').brace, 'auto');
});
ok('eksplisiittinen arvo ohittaa v2-oletuksen', () => {
  const g = new E.Game(5, { ...opts('own_chaos', 'own_orks', { A: { preset: 'v2', range: 'kite', brace: 'never' } }), headless: true });
  assert.strictEqual(g.doctrineOf('A').range, 'kite');
  assert.strictEqual(g.doctrineOf('A').brace, 'never');
});
ok('v2 tyranideilla = preset hive', () => {
  const g = new E.Game(5, { ...opts('own_chaos', 'opp_tyranids', { B: { preset: 'v2' } }), headless: true });
  assert.strictEqual(g.doctrineOf('B').preset, 'hive');
});
ok('oletus (ei doktriinia) ei muutu: v2 ei vuoda auto-puolelle', () => {
  const g = new E.Game(5, { ...opts('own_chaos', 'own_orks', { A: { preset: 'v2' } }), headless: true });
  assert.strictEqual(g.doctrineOf('B').preset, 'auto');
  assert.strictEqual(g.doctrineOf('B').range, 'auto');
});
ok('brace-kynnys- ja smart-arvot hyväksytään ja pelit päättyvät', () => {
  for (const v of ['thr05', 'thr2', 'thr3', 'smart', 'smart2', 'smart3']) {
    const g = playOut(21, opts('own_chaos', 'own_eldar', { A: { brace: v } }));
    assert.ok(g.result && Number.isFinite(g.result.A), v);
  }
});
ok('AI v3 -kytkimet (board crippled, ram capitals, risk, fireOrder) hyväksytään ja pelit päättyvät', () => {
  const variants = [{ board: 'crippled' }, { ram: 'capitals' }, { risk: 'cautious' }, { risk: 'bold' },
    { fireOrder: 'lancesFirst' }, { fireOrder: 'gunneryFirst' }];
  for (const d of variants) {
    for (const [a, b] of [['own_chaos', 'own_necrons'], ['own_spacemarines', 'own_orks'], ['own_eldar', 'opp_tyranids']]) {
      const g = playOut(31, opts(a, b, { A: d, B: d }));
      assert.ok(g.result && Number.isFinite(g.result.A), JSON.stringify(d) + ' ' + a);
    }
  }
});
ok('fireOrder: ammuntajärjestys muuttaa lokia ja peli toistuu deterministisesti', () => {
  const d = { A: { fireOrder: 'lancesFirst' }, B: { fireOrder: 'gunneryFirst' } };
  const a = fp('own_chaos', 'own_eldar', d, 9), b = fp('own_chaos', 'own_eldar', d, 9);
  assert.strictEqual(a, b);
  const base = fp('own_chaos', 'own_eldar', {}, 9);
  assert.notStrictEqual(a, base, 'fireOrder ei vaikuttanut mihinkään');
});
/* AI v3 (AI-turnaus, handoff/12): preset 'v3' = lopullinen mestari (V3_DEFAULTS). */
ok('v3 = eksplisiittinen mestarin doktriini (Chaos vs Orkit, 2 siementä)', () => {
  const V3 = B.V3_DEFAULTS;
  for (const seed of [11, 12]) {
    const a = fp('own_chaos', 'own_orks', { A: { preset: 'v3' }, B: { preset: 'v3' } }, seed);
    const b = fp('own_chaos', 'own_orks', { A: Object.assign({}, V3._all, V3.chaos), B: Object.assign({}, V3._all, V3.ork) }, seed);
    assert.strictEqual(a, b, 'seed ' + seed);
  }
});
ok('v3 tyranideilla = hive + turnauskytkimet ilman brace- ja boardCost-kenttiä', () => {
  const g = new E.Game(5, { ...opts('own_chaos', 'opp_tyranids', { B: { preset: 'v3' } }), headless: true });
  assert.strictEqual(g.doctrineOf('B').preset, 'hive');
  assert.strictEqual(g.doctrineOf('B').torpSafe, 'retarget');
  assert.strictEqual(g.doctrineOf('B').brace, 'auto');
  assert.strictEqual(g.doctrineOf('B').boardCost, 'auto');
});
ok('turnauksen kytkimet hyväksytään ja pelit päättyvät', () => {
  const variants = [{ lockBias: 'high' }, { lockBias: 'calc' }, { chain: 'fix' }, { boardCost: 'fire' }, { torpSafe: 'on' },
    { torpSafe: 'retarget' }, { fleetRetreat: 'score3', disengage: 'auto' }, { movePrime: 'focus' }, { cohesion: 'on' }, { anticipate: 'on' }];
  for (const d of variants) {
    for (const [a, b] of [['own_spacemarines', 'own_orks'], ['own_eldar', 'opp_tyranids']]) {
      const g = playOut(41, opts(a, b, { A: d, B: d }));
      assert.ok(g.result && Number.isFinite(g.result.A), JSON.stringify(d) + ' ' + a);
    }
  }
});
console.log('\n' + n + '/' + n + ' AI v2 tests passed.');
