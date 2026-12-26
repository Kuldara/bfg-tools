'use strict';

/**
 * laivastotyokalut.js — selaimen laivastotyökalujen testit (js/fleet_tools.generated.js).
 *
 *   node tests/laivastotyokalut.js
 *
 * Paketti ladataan samaan kontekstiin kuin selaimessa (window = global, BFG_GENERATED
 * profiles.generated.js:stä) ja sitä ajetaan kuten pelaa.html ajaa:
 * 1. autoFleet tuottaa laillisen listan, rekisteröi profiilit ja peli pelataan loppuun.
 * 2. Sama (faktio, raja, siemen) → sama lista (determinismi, vakaat avaimet).
 * 3. toRegistryDoc → importRegistry kiertää saman laivaston (pisteet ja alukset samat).
 * 4. Laiton tuonti hylätään ilman allowIllegal-lippua ja hyväksytään sen kanssa varoituksin.
 * 5. restore(gen) palauttaa tallennetun pelin laivaston samoilla avaimilla.
 * 6. Paketin tulos = Node-polun tulos (fleet_lib suoraan) samalle siemenelle.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const lib = require('../tools/lib');

lib.loadEngine();
const bundle = path.join(lib.ROOT, 'js', 'fleet_tools.generated.js');
if (!fs.existsSync(bundle)) { console.error('Paketti puuttuu: node tools/tee_laivastopaketti.js'); process.exit(2); }
vm.runInThisContext(fs.readFileSync(bundle, 'utf8'), { filename: 'fleet_tools.generated.js' });
for (const f of ['rl_policy.generated.js', 'pelaa.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(lib.ROOT, 'js', f), 'utf8'), { filename: f });
}
const T = global.BFGFleetTools;
const P = global.BFGPelaa;
const B = global.BFG;

let n = 0;
const ok = (name, f) => { const t0 = Date.now(); f(); n++; console.log('PASS ' + name + ' (' + (Date.now() - t0) + ' ms)'); };

ok('paketti latautuu ja tuntee builderin katalogin', () => {
  assert.ok(T && T.meta && T.meta.catalogSha, 'meta');
  assert.ok(T.FL.builder().catalog.lists.length > 10, 'listoja');
  assert.ok(T.listsOf('ork').length >= 1, 'orkkilistat: ' + T.listsOf('ork').join(', '));
  assert.ok(T.factions().includes('tyranid'));
});

let auto1;
ok('autoFleet: laillinen orkkilista 750 p, profiilit rekisteröity, peli päättyy', () => {
  auto1 = T.autoFleet('ork', 750, 7, {});
  const s = auto1.side;
  assert.strictEqual(s.faction, 'ork');
  assert.ok(s.points > 600 && s.points <= 750, 'pisteet ' + s.points);
  assert.ok(s.ships.every(k => B.PROFILES[k] && B.PROFILES[k].faction === 'ork'), 'profiilit rekisteröity');
  assert.ok(B.ROSTERS[s.roster], 'rosteri rekisteröity');
  assert.ok(auto1.result.verdict.ok, 'laillinen');
  const setup = { seed: 11, scenarioType: 'fleetengagement', terrain: 'open',
    sides: { A: s, B: P.sideDefault('admech') }, controllers: { A: 'bot', B: 'bot' } };
  const peli = new P.Peli(setup, [], { headless: true });
  assert.strictEqual(peli.runAll(), 'done');
  assert.ok(peli.game.result && Number.isFinite(peli.game.result.A));
  peli.uninstall();
  console.log('     ' + s.label + ' · ' + s.ships.length + ' alusta · ' + s.squads.length + ' laivuetta · ' + Math.round(auto1.ms) + ' ms');
});

ok('autoFleet on deterministinen: sama siemen → samat alukset ja avaimet', () => {
  const a = T.autoFleet('ork', 750, 7, {});
  assert.deepStrictEqual(a.side.ships, auto1.side.ships);
  assert.strictEqual(a.side.roster, auto1.side.roster);
  const b = T.autoFleet('ork', 750, 8, {});
  assert.ok(b.side.roster !== auto1.side.roster);
});

ok('kaikki own faktiot 500 ja 1200 p (arkkityyppi mix, siemen 1)', () => {
  for (const f of Object.keys(T.OWN_LISTS)) {
    for (const limit of [500, 1200]) {
      const r = T.autoFleet(f, limit, 1, {});
      assert.ok(r.points <= limit && r.points >= limit * 0.6, f + ' ' + limit + ': ' + r.points);
    }
  }
});

ok('toRegistryDoc → importRegistry kiertää saman laivaston', () => {
  const doc = T.toRegistryDoc(auto1.result);
  assert.strictEqual(doc.app, 'Gothic Fleet Registry fleet');
  assert.ok(doc.units.length === auto1.result.intents.length);
  const imp = T.importRegistry(JSON.stringify(doc), {});
  assert.ok(imp.legal, 'laillinen: ' + imp.explain);
  assert.strictEqual(imp.points, auto1.points);
  assert.strictEqual(imp.lost.length, 0, 'kadonneita: ' + imp.lost.join(', '));
  const names = s => s.ships.map(k => B.PROFILES[k].name).sort().join('|');
  assert.strictEqual(names(imp.side), names(auto1.side));
  assert.deepStrictEqual(imp.side.squads.map(q => q.length).sort(), auto1.side.squads.map(q => q.length).sort());
  assert.strictEqual(imp.side.rerolls, auto1.side.rerolls);
  // toinen tuonti samasta dokumentista = sama id (vakaa avain tallennuksille)
  const imp2 = T.importRegistry(doc, {});
  assert.strictEqual(imp2.side.roster, imp.side.roster);
});

ok('laiton tuonti: hylätään ilman lippua, hyväksytään varoituksin lipun kanssa', () => {
  const doc = T.toRegistryDoc(auto1.result);
  const bad = JSON.parse(JSON.stringify(doc));
  bad.limit = 300;                               // yli pisterajan
  assert.throws(() => T.importRegistry(bad, {}), /not legal/);
  const imp = T.importRegistry(bad, { allowIllegal: true });
  assert.strictEqual(imp.legal, false);
  assert.ok(imp.explain.length > 0);
  assert.ok(/NOT legal/.test(imp.side.label));
  assert.throws(() => T.importRegistry('{"foo":1}', {}), /no units/);
  assert.throws(() => T.importRegistry('ei json', {}), /JSON/);
});

ok('restore(gen) palauttaa saman laivaston samoilla avaimilla (tallennettu peli)', () => {
  const setup = { seed: 5, scenarioType: 'fleetengagement', terrain: 'open',
    sides: { A: auto1.side, B: T.autoFleet('tau', 1000, 3, {}).side }, controllers: { A: 'human', B: 'bot' } };
  const peli = new P.Peli(setup, [], { headless: true });
  for (let i = 0; i < 6; i++) { assert.strictEqual(peli.runAll(), 'input'); peli.choose(P.suggestion(peli.pending)); }
  const json = JSON.parse(JSON.stringify(peli.toJSON()));
  // "uusi selainistunto": poista rekisteröinnit ja palauta gen-kuvauksista
  T.unregister(auto1.side.roster); T.unregister(setup.sides.B.roster);
  assert.ok(!B.ROSTERS[auto1.side.roster]);
  for (const side of ['A', 'B']) {
    const r = T.restore(json.setup.sides[side].gen);
    assert.deepStrictEqual(r.side.ships, json.setup.sides[side].ships, side);
  }
  assert.strictEqual(peli.runAll(), 'input');
  const peli2 = P.Peli.fromJSON(json, { headless: true });
  assert.strictEqual(peli2.runAll(), 'input');
  assert.strictEqual(peli2.game.logLines.length, peli.game.logLines.length);
  assert.ok(peli2.game.logLines.length > 20);
  peli.uninstall(); peli2.uninstall();
});

ok('paketin tulos = Node-polun tulos (fleet_lib + gen_fleet suoraan)', () => {
  const G = require('../tools/gen_fleet');
  const FLn = require('../tools/fleet_lib');
  const g = G.generate(FLn.OWN_LISTS.ork, 750, 7, { archetype: 'mix', id: 'auto_ork_750_s7' });
  assert.ok(g.ok);
  const res = FLn.buildFleet(g.def, { compact: true });
  assert.deepStrictEqual(res.roster.ships, auto1.result.roster.ships);
  assert.strictEqual(res.points, auto1.points);
});

/* ------------------------------------------------------------ rakentaja */
ok('rakentaja: rivit osioittain, + ja − kuten builderin rowStep (laivuekortti kasvaa täyteen, sitten uusi)', () => {
  const R = T.builderRows('ork');
  assert.ok(R.sections.some(s => s.kind === 'cmd') && R.sections.some(s => /ESCORT/.test(s.title)), 'osiot');
  const esc = R.sections.find(s => /ESCORT/.test(s.title)).rows[0];
  const kr = R.sections.find(s => s.title === 'KROOZERS').rows[0];
  assert.strictEqual(esc.buy.kind, 'squadron'); assert.strictEqual(kr.buy.kind, 'single');
  const { DOMAIN } = T.FL.builder();
  let units = [];
  const acts = [];
  const press = (row, dir) => {
    /* builderin domain vastaa samaan kysymykseen samoista korteista */
    const mine = T.rowUnitsOf(T.FL.list('ork'), units, row).map(it => ({ n: it.hulls }));
    const want = DOMAIN.rowStep(row.buy, mine, dir);
    const r = T.stepRow('ork', units, row, dir);
    assert.strictEqual(r.act, want ? want.act : null);
    units = r.units; acts.push(r.act);
  };
  for (let i = 0; i < 5; i++) press(esc, 1);          // open(2), grow ×4 → 6 = max
  press(esc, 1);                                        // täysi → uusi kortti minimissä
  assert.deepStrictEqual(units.map(u => u.hulls), [6, 2]);
  press(esc, 1);                                        // kasvattaa uutta korttia
  assert.deepStrictEqual(units.map(u => u.hulls), [6, 3]);
  press(kr, 1); press(kr, 1);
  assert.strictEqual(units.filter(u => u.entry.label === kr.label).length, 2);
  press(esc, -1);                                        // kutistaa viimeistä korttia
  press(esc, -1);                                        // minimissä → poisto
  assert.deepStrictEqual(units.filter(u => u.entry.label === esc.label).map(u => u.hulls), [6]);
  press(kr, -1);
  assert.strictEqual(units.filter(u => u.entry.label === kr.label).length, 1);
  assert.deepStrictEqual(acts, ['open', 'grow', 'grow', 'grow', 'grow', 'open', 'grow', 'open', 'open', 'shrink', 'remove', 'remove']);
  const dv = T.draftVerdict('ork', 1200, units);
  assert.strictEqual(dv.points, T.FL.verdict(T.FL.list('ork'), 1200, units).points);
  assert.ok(dv.perUnit.length === units.length && dv.perUnit.every(p => p > 0));
});

ok('rakentaja: laiton lista näkyy (selitys), pisteraja ylittyy', () => {
  const R = T.builderRows('ork');
  const bb = R.sections.find(s => /BATTLESHIPS/.test(s.title)).rows[0];
  const units = T.stepRow('ork', [], bb, 1).units;
  const dv = T.draftVerdict('ork', 500, units);
  assert.strictEqual(dv.ok, false);
  assert.ok(/kroozers/i.test(dv.explain), dv.explain);
  const dv2 = T.draftVerdict('ork', 100, units);
  assert.ok(dv2.over && /over the limit/.test(dv2.explain));
});

ok('rakentaja: auto-fill täyttää rajaan ja pitää nykyiset rivit', () => {
  const R = T.builderRows('ork');
  const kr = R.sections.find(s => s.title === 'KROOZERS').rows[1];
  let units = T.stepRow('ork', [], kr, 1).units; units = T.stepRow('ork', units, kr, 1).units;
  const filled = T.autoFill('ork', 750, units, 3);
  assert.ok(filled, 'täyttö onnistui');
  assert.ok(filled.length > units.length);
  /* pakollinen komentaja (Warlord ≥ 500 p) lisätään alkuun; omat rivit säilyvät järjestyksessä */
  assert.strictEqual(filled[0].ref, null, 'komentaja ensin');
  assert.deepStrictEqual(filled.filter(u => u.ref != null).slice(0, 2).map(u => u.entry.label), units.map(u => u.entry.label));
  const dv = T.draftVerdict('ork', 750, filled);
  assert.ok(dv.ok, dv.explain);
  assert.ok(dv.points >= 600 && dv.points <= 750, 'pisteet ' + dv.points);
});

ok('rakentaja: rosteri pohjaksi, luonnos moottoriin ja restore(gen)', () => {
  const d = T.rosterToDraft('own_orks');
  assert.strictEqual(d.lost.length, 0, 'kadonneet ' + d.lost.join(', '));
  assert.ok(d.units.length >= 6);
  const b = T.buildDraft(d);
  assert.ok(b.legal, b.explain);
  assert.ok(b.side.ships.length >= 10 && b.side.squads.length >= 3);
  const setup = { seed: 21, scenarioType: 'fleetengagement', terrain: 'open',
    sides: { A: b.side, B: P.sideDefault('admech') }, controllers: { A: 'bot', B: 'bot' } };
  const peli = new P.Peli(setup, [], { headless: true });
  assert.strictEqual(peli.runAll(), 'done');
  peli.uninstall();
  const gen = JSON.parse(JSON.stringify(b.side.gen));
  T.unregister(b.side.roster);
  const r = T.restore(gen);
  assert.deepStrictEqual(r.side.ships, b.side.ships);
  assert.strictEqual(r.side.roster, b.side.roster);
  /* vienti registryyn ja takaisin */
  const doc = T.docFromIntents(d.list, d.limit, d.units);
  const imp = T.importRegistry(doc, {});
  assert.strictEqual(imp.points, b.points);
});

/* --------------------------------------------------------- optioeditori */
ok('optioeditori: komentajan re-rollit builderin ryhmäsäännöllä, re-rollit päätyvät moottoriin', () => {
  const L = T.FL.list('ork');
  const cmdRow = T.builderRows(L.nm).sections.find(s => s.kind === 'cmd').rows[0];
  const it = T.baseIntent(L, cmdRow, 1);
  const d = T.unitDetails(L.nm, it);
  const two = d.upgrades.find(x => /Two extra re-rolls/.test(x.label));
  const one = d.upgrades.find(x => /One extra re-roll/.test(x.label));
  assert.ok(two && one && two.sim === 'rules');
  const r1 = T.applyAction(L.nm, it, { type: 'upgrade', id: two.id, state: 'take' });
  assert.strictEqual(r1.points, d.points + two.cost);
  const r2 = T.applyAction(L.nm, r1.intent, { type: 'upgrade', id: one.id, state: 'take' });
  assert.ok(r2.notices.some(x => x.code === 'upgrade.exclusive'), 'ryhmäilmoitus');
  assert.strictEqual(r2.points, d.points + one.cost);
  const r3 = T.applyAction(L.nm, r2.intent, { type: 'upgrade', id: one.id, state: 'opt' });
  assert.strictEqual(r3.points, d.points);
  /* rakennettu laivasto: Warlord + kaksi re-rollia lippulaivalle */
  const R = T.builderRows(L.nm);
  const kr = R.sections.find(s => s.title === 'KROOZERS').rows[0];
  let units = [r1.intent];
  units = T.stepRow(L.nm, units, kr, 1).units;
  const b = T.buildDraft({ list: L.nm, limit: 500, units });
  assert.ok(b.side.rerolls >= 2, 'rerolls ' + b.side.rerolls);
  T.unregister(b.side.roster);
});

ok('optioeditori: aseryhmän vaihto (hive ship keula), pisteet = builderin domain, simulaatiomerkinnät', () => {
  const { DOMAIN, catalog } = T.FL.builder();
  const L = T.FL.list('tyranid');
  const hs = T.builderRows(L.nm).sections.flatMap(s => s.rows).find(r => /^Hive ship/.test(r.label));
  const it = T.baseIntent(L, hs, 1);
  const d = T.unitDetails(L.nm, it);
  const prow = d.options.filter(o => o.group === 'hive_prow');
  const was = prow.find(o => o.state === 'take'), next = prow.find(o => o.state !== 'take');
  const r = T.applyAction(L.nm, it, { type: 'option', id: next.id, state: 'take' });
  assert.ok(r.notices.some(x => x.code === 'option.exclusive' && x.path.indexOf(was.id) >= 0));
  assert.strictEqual(r.points, DOMAIN.pointsOf(DOMAIN.selectionOf(r.intent, { list: L, host: L }, catalog)));
  assert.strictEqual(r.points, d.points - was.cost + next.cost);
  const d2 = T.unitDetails(L.nm, r.intent);
  assert.strictEqual(d2.options.find(o => o.id === next.id).state, 'take');
  assert.strictEqual(d2.options.find(o => o.id === was.id).state, 'opt');
  /* merkinnät: koneluettava vaikutus 'rules', proosa 'price' */
  assert.ok(d.options.every(o => o.sim === 'rules'));
  assert.ok(d.upgrades.some(x => x.sim === 'price'), 'proosapäivityksiä');
  /* muuntamaton ase näkyy: AdMechin Orbital mines -päivitys Dictatorille */
  const A = T.FL.list('admech');
  const dict = T.builderRows(A.nm).sections.flatMap(s => s.rows).find(x => /^Dictator/.test(x.label));
  const di = T.baseIntent(A, dict, 1);
  const mines = T.unitDetails(A.nm, di).upgrades.find(x => /Orbital mines/.test(x.label));
  assert.ok(mines, 'orbital mines tarjolla');
  const rm = T.applyAction(A.nm, di, { type: 'upgrade', id: mines.id, state: 'take' });
  const gaps = T.unitDetails(A.nm, rm.intent).gaps.filter(g => !g.soft);
  assert.ok(gaps.length > 0, 'orbital mines raportoidaan simuloimattomaksi');
});

console.log('\n' + n + '/' + n + ' laivastotyokalut tests passed.');
