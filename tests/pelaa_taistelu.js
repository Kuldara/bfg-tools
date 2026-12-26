'use strict';

/**
 * pelaa_taistelu.js — taistelutapahtumien tallentimen (js/pelaa-taistelu.js) testit.
 *
 *   node tests/pelaa_taistelu.js
 *
 * 1. Tallennin ei muuta peliä: sormenjälki bitilleen sama kuin ilman sitä (siemenet 1–12).
 * 2. Jokainen ammuttu tapahtuma päättyy (ei pending-tilaa kokonaisessa pelissä) ja
 *    tapahtumien vauriot selittävät valtaosan alusten menetetyistä HP:istä.
 * 3. Pelaajan valitsemat kohteet merkitään by: 'you' ja automaation by: 'auto'.
 * 4. Lokin päätöskuvaukset (d) kulkevat tallennukseen eivätkä riko toistoa.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const lib = require('../tools/lib');

lib.loadEngine();
const ref = {};
const SEEDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
for (const seed of SEEDS) ref[seed] = lib.fingerprint(lib.playOut(seed, { skills: { A: 100, B: 100 } }));
for (const f of ['rl_policy.generated.js', 'pelaa.js', 'pelaa-taistelu.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(lib.ROOT, 'js', f), 'utf8'), { filename: f });
}
const T = global.BFGTaistelu, P = global.BFGPelaa;

let n = 0;
const ok = (name, f) => { const t0 = Date.now(); f(); n++; console.log('PASS ' + name + ' (' + (Date.now() - t0) + ' ms)'); };

ok('tallennin ei muuta peliä (12 siementä, Cruiser Clash)', () => {
  for (const seed of SEEDS) {
    const g = lib.playOut(seed, { skills: { A: 100, B: 100 } });
    assert.strictEqual(lib.fingerprint(g), ref[seed], 'siemen ' + seed);
  }
});

ok('tapahtumat päättyvät ja selittävät vauriot', () => {
  let dmgEv = 0, dmgShips = 0, evs = 0;
  for (const seed of SEEDS) {
    const g = lib.playOut(seed, { skills: { A: 100, B: 100 } });
    assert.ok(Array.isArray(g._ev) && g._ev.length > 0, 'ei tapahtumia siemenellä ' + seed);
    assert.ok(g._ev.every(e => !e.pending), 'kesken jäänyt tapahtuma siemenellä ' + seed);
    for (const e of g._ev) { assert.ok(typeof T.resultText(g, e) === 'string'); dmgEv += e.dmg; evs++; }
    dmgShips += g.ships.reduce((k, s) => k + (s.hitsMax - Math.max(0, s.hits)), 0);
  }
  /* Loput vauriot tulevat tapahtumien ulkopuolelta (katastrofiräjähdykset, tulipalot loppuvaiheessa) */
  assert.ok(dmgEv <= dmgShips && dmgEv >= 0.8 * dmgShips, 'vauriot ' + dmgEv + ' / ' + dmgShips);
  console.log('     ' + evs + ' tapahtumaa, vauriot tapahtumista ' + dmgEv + ' / alusten HP-menetys ' + dmgShips);
});

ok('pelaajan kohteet: by you / auto, kuvaukset lokissa', () => {
  const setup = { seed: 12, scenarioType: 'fleetengagement', terrain: 'open',
    sides: { A: P.sideFromRoster('own_admech'), B: P.sideFromRoster('own_orks') }, controllers: { A: 'human', B: 'bot' } };
  /* automaatio: joka toinen kohdepäätös automaattisesti → molemmat merkinnät */
  let flip = false;
  const peli = new P.Peli(setup, [], { headless: true, autoDecider: (req) => {
    if (req.type !== 'target') return null;
    flip = !flip;
    return flip ? { value: req.teacherIdx, rule: 'test', desc: 'auto target' } : null;
  } });
  for (let k = 0; k < 80; k++) {
    const st = peli.runAll();
    if (st !== 'input') break;
    peli.choose(P.suggestion(peli.pending), { desc: 'oma ' + k });
  }
  peli.runAll();
  const g = peli.game;
  const mine = g._ev.filter(e => e.side === 'A');
  assert.ok(mine.some(e => e.by === 'you'), 'ei by:you');
  assert.ok(mine.some(e => e.by === 'auto'), 'ei by:auto');
  assert.ok(g._ev.filter(e => e.side === 'B').every(e => e.by == null), 'botin laukauksella by');
  assert.ok(peli.log.every(e => typeof e.d === 'string' && e.d.length), 'kuvaus puuttuu');
  /* tallennus + lataus toistaa saman pelin */
  const fp = lib.fingerprint(g);
  peli.uninstall();
  const again = P.Peli.fromJSON(JSON.parse(JSON.stringify(peli.toJSON())), { headless: true });
  again.runAll();
  assert.strictEqual(lib.fingerprint(again.game), fp, 'lataus eri peli');
  again.uninstall();
  console.log('     ' + mine.length + ' oman puolen tapahtumaa: ' + mine.filter(e => e.by === 'you').length + ' you, ' +
    mine.filter(e => e.by === 'auto').length + ' auto');
});

console.log('\n' + n + '/3 pelaa_taistelu tests passed.');
