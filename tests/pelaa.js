'use strict';

/**
 * pelaa.js — pelattavan käyttöliittymän ohjaimen testit (js/pelaa.js).
 *
 *   node tests/pelaa.js
 *
 * 1. Opettajan ehdotus joka päätöksessä = bitilleen sama peli kuin puhdas heuristiikka
 *    (Cruiser Clash ja Fleet Engagement, ihminen puolella A ja B).
 * 2. Ihminen vs neuroverkko opettajan ehdotuksilla = sama kuin heuristiikka vs neuroverkko.
 * 3. Satunnaiset lailliset valinnat: pelit päättyvät ilman virhettä, Reload-ehdokas tarjotaan ja toimii.
 * 4. Undo + toisto antaa saman tilan; tallennus/lataus (JSON) antaa saman tilan.
 * 5. Toiston tunnistetarkistus huomaa väärän lokin.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const lib = require('../tools/lib');

lib.loadEngine();
for (const f of ['rl_policy.generated.js', 'pelaa.js']) {
  const p = path.join(lib.ROOT, 'js', f);
  vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: f });
}
const P = global.BFGPelaa;
const B = global.BFG;
const RL = global.BFGRL;

let n = 0;
const ok = (name, f) => { const t0 = Date.now(); f(); n++; console.log('PASS ' + name + ' (' + (Date.now() - t0) + ' ms)'); };

/* ------------------------------------------------------------- apurit */
function setupCC(seed, cA, cB) {
  return { seed, scenarioType: 'cruiserclash', terrain: 'open',
    sides: { A: P.sideDefault('admech'), B: P.sideDefault('ork') }, controllers: { A: cA, B: cB } };
}
function setupFE(seed, cA, cB, rA, rB) {
  return { seed, scenarioType: 'fleetengagement', terrain: 'open',
    sides: { A: P.sideFromRoster(rA || 'own_necrons'), B: P.sideFromRoster(rB || 'own_chaos') }, controllers: { A: cA, B: cB } };
}

/** Pelaa ihmispäätökset chooser-funktiolla loppuun. */
function playHuman(setup, chooser, log) {
  const peli = new P.Peli(setup, log || [], { headless: true });
  let guard = 0;
  for (;;) {
    const st = peli.runAll();
    if (st === 'done') break;
    if (st === 'error') throw peli.error;
    peli.choose(chooser(peli.pending, peli));
    if (++guard > 5000) throw new Error('liikaa päätöksiä');
  }
  peli.uninstall();
  return peli;
}

/** Puhdas peli samoilla optioilla ilman ihmistä: koukut null tai BFGRL.HOOKS valituille puolille. */
function pureFingerprint(setup, nnSides) {
  const opts = P.engineOptions(setup);
  if (nnSides) { RL.configure(nnSides); global.BFGAI.hooks = RL.HOOKS; } else { RL.configure(null); global.BFGAI.hooks = null; }
  const g = lib.playOut(setup.seed, opts);
  RL.configure(null); global.BFGAI.hooks = null;
  return { fp: lib.fingerprint(g), result: g.result };
}

const teacher = (req) => P.suggestion(req);
const stateHash = (peli) => {
  const h = crypto.createHash('sha1');
  for (const l of peli.game.logLines) h.update(l.text + '\n');
  const r = peli.pending;
  return h.digest('hex').slice(0, 12) + '|' + (r ? r.type + '/' + r.shipIndex + '/' + r.n : peli.state);
};
function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* --------------------------------------------------------------- testit */
ok('Cruiser Clash: ihminen A opettajan ehdotuksilla = puhdas heuristiikka (siemenet 1-3)', () => {
  for (const seed of [1, 2, 3]) {
    const setup = setupCC(seed, 'human', 'bot');
    const peli = playHuman(setup, teacher);
    const pure = pureFingerprint(setup);
    assert.strictEqual(lib.fingerprint(peli.game), pure.fp, 'siemen ' + seed);
    assert.ok(peli.log.length > 10, 'päätöksiä ' + peli.log.length);
    const types = new Set(peli.log.map(e => e.t));
    assert.ok(types.has('move') && types.has('target'), 'liike- ja kohdepäätöksiä: ' + [...types].join(','));
  }
});

ok('Cruiser Clash: ihminen B opettajan ehdotuksilla = puhdas heuristiikka (siemenet 4-5)', () => {
  for (const seed of [4, 5]) {
    const setup = setupCC(seed, 'bot', 'human');
    const peli = playHuman(setup, teacher);
    assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup).fp, 'siemen ' + seed);
  }
});

ok('Hot seat: molemmat ihmisiä opettajan ehdotuksilla = puhdas heuristiikka (siemen 6)', () => {
  const setup = setupCC(6, 'human', 'human');
  const peli = playHuman(setup, teacher);
  assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup).fp);
  assert.ok(peli.log.length > 20);
});

ok('Fleet Engagement (rosterit, laivueet, re-rollit): ihminen A opettajan ehdotuksilla = puhdas heuristiikka', () => {
  const setup = setupFE(3, 'human', 'bot');
  const peli = playHuman(setup, teacher);
  assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup).fp);
  const types = new Set(peli.log.map(e => e.t));
  console.log('     päätöksiä ' + peli.log.length + ' (' + [...types].join(', ') + '), toistoja ' + peli.stats.replays +
    ', ' + peli.stats.ms.toFixed(0) + ' ms rakennusaikaa');
});

ok('Ihminen A vs neuroverkko B opettajan ehdotuksilla = heuristiikka vs neuroverkko (siemenet 7-8)', () => {
  for (const seed of [7, 8]) {
    const setup = setupCC(seed, 'human', 'nn');
    const peli = playHuman(setup, teacher);
    assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup, { A: false, B: true }).fp, 'siemen ' + seed);
  }
});

ok('Neuroverkko A vs ihminen B (FE) opettajan ehdotuksilla = neuroverkko vs heuristiikka', () => {
  const setup = setupFE(9, 'nn', 'human', 'own_spacemarines', 'own_necrons');
  const peli = playHuman(setup, teacher);
  assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup, { A: true, B: false }).fp);
});

ok('Botti vs neuroverkko katsottavana: ei päätöksiä, peli päättyy', () => {
  const setup = setupCC(10, 'bot', 'nn');
  const peli = new P.Peli(setup, [], { headless: true });
  assert.strictEqual(peli.runAll(), 'done');
  assert.strictEqual(peli.log.length, 0);
  assert.ok(peli.game.result && Number.isFinite(peli.game.result.A));
  assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup, { A: false, B: true }).fp);
  peli.uninstall();
});

ok('Satunnaiset lailliset valinnat: pelit päättyvät (CC siemenet 11-13, FE siemen 5)', () => {
  let reloadOffered = 0, reloadTaken = 0, holds = 0, offTable = 0;
  const rng = mulberry(99);
  const chooser = (req) => {
    if (req.type === 'move') {
      if (req.reload) { reloadOffered++; if (rng() < 0.5) { reloadTaken++; return 'reload'; } }
      const c = P.randomChoice(req, rng);
      if (c !== 'reload' && req.plans[c].p.offTable) offTable++;
      return c === 'reload' ? req.teacherIdx : c;
    }
    const c = P.randomChoice(req, rng);
    if (c === 'hold') holds++;
    return c;
  };
  for (const seed of [11, 12, 13]) {
    const peli = playHuman(setupCC(seed, 'human', 'bot'), chooser);
    assert.ok(peli.game.result, 'siemen ' + seed + ' päättyi');
  }
  const peliFE = playHuman(setupFE(5, 'bot', 'human', 'own_orks', 'own_admech'), chooser);
  assert.ok(peliFE.game.result);
  console.log('     Reload tarjottu ' + reloadOffered + ' kertaa, valittu ' + reloadTaken + ' · torpedot pidätetty ' + holds +
    ' · pöydältä poistuvia liikkeitä ' + offTable);
  assert.ok(reloadOffered > 0, 'Reload-ehdokas tarjottiin ainakin kerran');
  assert.ok(reloadTaken > 0, 'Reload valittiin ainakin kerran');
});

ok('Reload-valinta pysyy: lokissa Lataus-käskyn Command check valitulle alukselle', () => {
  const setup = setupCC(2, 'human', 'bot');
  let found = false;
  const peli = new P.Peli(setup, [], { headless: true });
  let guard = 0;
  for (;;) {
    const st = peli.runAll();
    if (st !== 'input') break;
    const req = peli.pending;
    if (req.type === 'move' && req.reload && !found) {
      const short = req.ship.short;
      const before = peli.game.logLines.length;
      peli.choose('reload');
      peli.runAll();
      const lines = peli.game.logLines.slice(before).map(l => l.text);
      const hit = lines.find(t => t.includes(short) && t.includes(B.ORDERS.reload.fi));
      assert.ok(hit, 'Lataus-rivi alukselle ' + short + ' puuttuu: ' + lines.slice(0, 6).join(' | '));
      found = true;
      continue;
    }
    peli.choose(teacher(req));
    if (++guard > 3000) break;
  }
  assert.ok(found, 'Reload-ehdokasta ei tarjottu siemenellä 2');
  peli.uninstall();
});

ok('Undo + toisto antaa saman tilan', () => {
  const setup = setupCC(2, 'human', 'bot');
  const peli = new P.Peli(setup, [], { headless: true });
  for (let i = 0; i < 12; i++) { assert.strictEqual(peli.runAll(), 'input'); peli.choose(teacher(peli.pending)); }
  assert.strictEqual(peli.runAll(), 'input');
  const snap = stateHash(peli);
  const logLen = peli.log.length;
  const rng = mulberry(5);
  for (let i = 0; i < 3; i++) { peli.choose(P.randomChoice(peli.pending, rng)); assert.ok(peli.runAll() !== 'error'); }
  assert.ok(peli.undo(3));
  assert.strictEqual(peli.runAll(), 'input');
  assert.strictEqual(peli.log.length, logLen);
  assert.strictEqual(stateHash(peli), snap);
  // yksittäinen undo lopusta asti
  const peli2 = playHuman(setupCC(3, 'human', 'bot'), teacher);
  const total = peli2.log.length;
  assert.ok(peli2.undo());
  assert.strictEqual(peli2.runAll(), 'input');
  assert.strictEqual(peli2.log.length, total - 1);
  peli.uninstall(); peli2.uninstall();
});

ok('Tallennus ja lataus (JSON) antaa saman tilan', () => {
  const setup = setupFE(4, 'human', 'bot', 'own_tau', 'own_orks');
  const peli = new P.Peli(setup, [], { headless: true });
  const rng = mulberry(7);
  for (let i = 0; i < 15; i++) { assert.strictEqual(peli.runAll(), 'input'); peli.choose(P.randomChoice(peli.pending, rng)); }
  assert.strictEqual(peli.runAll(), 'input');
  const json = JSON.parse(JSON.stringify(peli.toJSON()));
  const peli2 = P.Peli.fromJSON(json, { headless: true });
  assert.strictEqual(peli2.runAll(), 'input');
  assert.strictEqual(stateHash(peli2), stateHash(peli));
  assert.strictEqual(peli2.seed, peli.seed);
  assert.deepStrictEqual(peli2.log, peli.log);
  peli.uninstall(); peli2.uninstall();
});

ok('Toiston tunnistetarkistus huomaa väärän lokin', () => {
  const setup = setupCC(1, 'human', 'bot');
  const good = playHuman(setup, teacher).log;
  const bad = good.slice(0, 5).map(e => Object.assign({}, e));
  bad[3] = Object.assign({}, bad[3], { n: bad[3].n + 7 });
  const peli = new P.Peli(setup, bad, { headless: true });
  assert.strictEqual(peli.runAll(), 'error');
  assert.ok(peli.error instanceof P.ReplayMismatch, String(peli.error));
  peli.restart();
  assert.strictEqual(peli.runAll(), 'input');
  assert.strictEqual(peli.log.length, 0);
  // laiton valinta hylätään heti
  assert.throws(() => peli.choose(999), /Illegal choice/);
  peli.uninstall();
});

ok('Ihmisen doktriini: disengage pysyy never-arvossa (preset v3 ei ylikirjoita), botilla auto', () => {
  const setup = setupFE(13, 'human', 'bot', 'own_eldar', 'own_chaos');
  const peli = new P.Peli(setup, [], { headless: true });
  peli.reset();
  assert.strictEqual(peli.game.doctrine.A.disengage, 'never');
  assert.strictEqual(peli.game.doctrine.B.disengage, 'auto');
  assert.strictEqual(peli.game.doctrine.A.targeting, 'value', 'muut v3-kentät pysyvät');
  peli.uninstall();
});

ok('Tyranidit: kohdekysymys vain laillisista (lähin + Vanguardin korostamat), yksi → ei kysytä', () => {
  const setup = Object.assign(setupFE(14, 'human', 'bot', 'opp_tyranids', 'own_spacemarines'), { maxTurns: 5 });
  let asked = 0, illegal = 0;
  const peli = playHuman(setup, (req, p) => {
    if (req.type === 'target') {
      asked++;
      const g = p.game;
      const near = req.cands.slice().sort((a, b) => B.dist(req.ship, a) - B.dist(req.ship, b))[0];
      if (req.cands.length < 2) illegal++;
      for (const c of req.cands) if (c !== near && !g.isHighlighted(req.ship.fleet, c)) illegal++;
    }
    return P.suggestion(req);
  });
  assert.strictEqual(illegal, 0, 'laittomia tai yksiehdokkaisia kysymyksiä');
  assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup).fp, 'opettajan polku bitilleen');
  console.log('     tyranidien kohdekysymyksiä 5 vuorossa: ' + asked);
});

ok('Automaattiset päätökset koukussa: sama peli, toisto vain omiin päätöksiin, undo palaa omaan päätökseen', () => {
  const setup = Object.assign(setupFE(12, 'human', 'bot', 'own_admech', 'own_orks'), { maxTurns: 5 });
  const autoDecider = (req) => ((req.type === 'brace' && req.expected < 1) || (req.type === 'move' && req.forced))
    ? { value: P.suggestion(req), rule: 'normal' } : null;
  const peli = new P.Peli(setup, [], { headless: true, autoDecider });
  let prompts = 0, snap = null, snapLen = -1;
  for (;;) {
    const st = peli.runAll();
    if (st !== 'input') break;
    prompts++;
    if (prompts === 12) { snap = stateHash(peli); snapLen = peli.log.length; }
    peli.choose(P.suggestion(peli.pending));
    if (prompts === 12) {
      /* yksi oma päätös + sitä seuraavat automaattiset → undoHuman palaa tähän kysymykseen */
      assert.strictEqual(peli.runAll(), 'input');
      assert.ok(peli.log.length > snapLen + 1 || peli.log.length === snapLen + 1);
      assert.ok(peli.undoHuman());
      assert.strictEqual(peli.runAll(), 'input');
      assert.strictEqual(peli.log.length, snapLen);
      assert.strictEqual(stateHash(peli), snap);
      peli.choose(P.suggestion(peli.pending));
    }
  }
  assert.strictEqual(lib.fingerprint(peli.game), pureFingerprint(setup).fp, 'sama peli kuin heuristiikka');
  const autos = peli.log.filter(e => e.a).length;
  assert.ok(autos >= 10, 'automaattisia ' + autos);
  assert.strictEqual(prompts + autos + 1, peli.log.length + 1, 'jokainen merkintä on joko kysymys tai automaattinen');
  /* tallennus ja lataus säilyttävät a-merkinnät ja toistavat ilman autoDecideria */
  const again = P.Peli.fromJSON(JSON.parse(JSON.stringify(peli.toJSON())), { headless: true });
  assert.strictEqual(again.runAll(), 'done');
  assert.strictEqual(lib.fingerprint(again.game), lib.fingerprint(peli.game));
  console.log('     kysymyksiä ' + prompts + ', automaattisia ' + autos + ', toistoja ' + peli.stats.replays);
  peli.uninstall(); again.uninstall();
});

ok('withChoice jättää alkuperäisen Pelin ennalleen (undo-historia)', () => {
  const peli = new P.Peli(setupCC(2, 'human', 'bot'), [], { headless: true });
  assert.strictEqual(peli.runAll(), 'input');
  const h = stateHash(peli), len = peli.log.length;
  const next = peli.withChoice(P.suggestion(peli.pending));
  assert.strictEqual(next.runAll(), 'input');
  assert.strictEqual(peli.log.length, len);
  assert.strictEqual(stateHash(peli), h);
  assert.strictEqual(next.log.length, len + 1);
  next.uninstall();
});

ok('describePlan: käsky, matka ja käännös luettavasti (englanniksi)', () => {
  const d = P.describePlan({ order: 'lock', dist: 20, turns: [] }, { offTable: false });
  assert.strictEqual(d.orderName, B.ORDERS.lock.name);
  assert.ok(d.text.includes('20 cm') && d.text.includes('straight'));
  const d2 = P.describePlan({ order: null, dist: 15, turns: [45] }, { offTable: true });
  assert.ok(d2.text.includes('↷45°') && d2.text.includes('LEAVES THE TABLE'));
});

ok('Koukut eivät jää päälle: uninstall palauttaa heuristiikan bitilleen', () => {
  const setup = setupCC(1, 'human', 'nn');
  const peli = playHuman(setup, teacher);
  peli.uninstall();
  assert.strictEqual(global.BFGAI.hooks, null);
  const g = lib.playOut(1, { skills: { A: 100, B: 100 } });
  const frozen = JSON.parse(fs.readFileSync(path.join(lib.ROOT, 'tests', 'baseline', 'admech_vs_ork_v13.json'), 'utf8'));
  const want = frozen.games.find(x => x.seed === 1);
  if (want) assert.strictEqual(lib.fingerprint(g), want.fp);
});

console.log('\n' + n + '/' + n + ' pelaa tests passed.');
