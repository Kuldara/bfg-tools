'use strict';
/* Pelikokemuksen mittari: kuinka monta päätöstä ihminen joutuu tekemään vuorossa, kun hän
   hyväksyy aina AI:n ehdotuksen. Esiasetukset Normal ja Fast kuten pelaa-ui.js:n AUTO_PRESETS.
   Lisäksi "triviaalit" päätökset, jotka sovellus voisi päätellä, ja toiston viive per päätös.
   node tools/pelaa_mittari.js
   Alkuperäinen: pääistunnon mittaa_syotteet.js (18.10.2026), kopioitu repoon ennen/jälkeen-mittauksia varten. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const SIM = path.resolve(__dirname, '..');
const lib = require(path.join(SIM, 'tools/lib'));
lib.loadEngine();
for (const f of ['rl_policy.generated.js', 'pelaa.js']) vm.runInThisContext(fs.readFileSync(path.join(SIM, 'js', f), 'utf8'), { filename: f });
const P = global.BFGPelaa;
const B = global.BFG;

const PRESETS = { normal: { braceLow: true, forced: true }, fast: { braceLow: true, forced: true, target: true, torpedo: true, craft: true } };
function autoRule(auto, req) {
  if (auto[req.type]) return true;
  if (req.type === 'brace' && auto.braceLow && req.expected < 1) return true;
  if (req.type === 'move' && auto.forced && req.forced) return true;
  return false;
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** Voisiko sovellus päätellä tämän? Palauttaa syyn tai null. */
function trivial(req, g) {
  if (req.type === 'target') {
    const c = req.cands;
    if (c.length === 1) return 'yksi kohde';
    const t = c[req.teacherIdx];
    const near = c.slice().sort((a, b) => dist(req.ship, a) - dist(req.ship, b))[0];
    if (g.sameFormation && c.every(x => x === near || g.sameFormation(x, near))) return 'kaikki samaa laivuetta';
    if (req.ship.rules && req.ship.rules.mustTargetNearest) return 'pakko ampua lähintä';
  }
  if (req.type === 'move') {
    const pl = req.plans;
    const t = pl[req.teacherIdx];
    const sorted = pl.slice().sort((a, b) => b.score - a.score);
    const second = sorted[1];
    if (second && t === sorted[0] && (t.score - second.score) > 60) return 'ylivoimainen ehdotus (>60 p)';
  }
  if (req.type === 'brace' && req.expected >= 4) return 'iso vahinko (>=4)';
  return null;
}

function measure(name, setup) {
  const peli = new P.Peli(setup, [], { headless: true });
  const reqs = [];
  const times = [];
  let guard = 0;
  for (;;) {
    const t0 = process.hrtime.bigint();
    const st = peli.runAll();
    times.push(Number(process.hrtime.bigint() - t0) / 1e6);
    if (st === 'done') break;
    if (st === 'error') throw peli.error;
    const req = peli.pending;
    reqs.push({ type: req.type, turn: peli.game.turn, n: req.n || (req.cands ? req.cands.length : 2), forced: !!req.forced,
      expected: req.expected, triv: trivial(req, peli.game), normal: autoRule(PRESETS.normal, req), fast: autoRule(PRESETS.fast, req) });
    peli.choose(P.suggestion(req));
    if (++guard > 3000) throw new Error('liikaa päätöksiä');
  }
  const g = peli.game;
  peli.uninstall();
  const turns = g.result.turns;
  const by = (f) => { const o = {}; for (const r of reqs.filter(f)) o[r.type] = (o[r.type] || 0) + 1; return o; };
  const human = (k) => reqs.filter(r => !r[k]);
  const trivN = human('normal').filter(r => r.triv);
  const trivBy = {}; for (const r of trivN) trivBy[r.triv] = (trivBy[r.triv] || 0) + 1;
  times.sort((a, b) => a - b);
  const q = (p) => times[Math.min(times.length - 1, Math.floor(p * times.length))].toFixed(0);
  console.log('\n== ' + name + ' == tulos ' + g.result.winner + ' ' + g.result.A + '–' + g.result.B + ', ' + turns + ' vuoroa');
  console.log('  päätöksiä yhteensä ' + reqs.length + ' ' + JSON.stringify(by(() => true)));
  console.log('  Normal: ihmiselle ' + human('normal').length + ' (' + (human('normal').length / turns).toFixed(1) + '/vuoro) ' + JSON.stringify(by(r => !r.normal)));
  console.log('  Fast:   ihmiselle ' + human('fast').length + ' (' + (human('fast').length / turns).toFixed(1) + '/vuoro) ' + JSON.stringify(by(r => !r.fast)));
  console.log('  Normalissa vielä pääteltävissä: ' + trivN.length + ' ' + JSON.stringify(trivBy));
  const moves = human('normal').filter(r => r.type === 'move');
  if (moves.length) console.log('  liike-ehdokkaita keskim. ' + (moves.reduce((a, r) => a + r.n, 0) / moves.length).toFixed(0) + ', max ' + Math.max(...moves.map(r => r.n)));
  console.log('  toiston viive per päätös: mediaani ' + q(0.5) + ' ms, p90 ' + q(0.9) + ' ms, max ' + q(0.999) + ' ms');
}

/* ------------------------------------------------------------------------------------------------
   Kierros 3 (18.10.2026): sama mittaus pelaa.html:n uudella mallilla — automaatiot tehdään koukussa
   (Peli.autoDecider, ei NeedInputia eikä toistoa) ja Normal sisältää "same target for all weapons".
   Mitataan ihmisen kysymykset per vuoro ja toiston viive per OMA päätös (UI piilottaa senkin
   esilaskennalla, kun pelaaja valitsee ehdotuksen; selainmittaus handoff/14).
   ------------------------------------------------------------------------------------------------ */
const UI_PRESETS = {
  normal: { braceLow: true, forced: true, sameTarget: true },
  fast: { braceLow: true, forced: true, sameTarget: true, target: true, torpedo: true, craft: true },
};
function uiDecider(auto) {
  return (req, g, pl) => {
    const sug = () => P.suggestion(req);
    if (req.type === 'target' && auto.sameTarget && pl.lastTarget && pl.lastTarget.key === pl.phaseKey() && pl.lastTarget.ship === req.shipIndex) {
      const i = req.cands.findIndex(c => g.ships.indexOf(c) === pl.lastTarget.target);
      if (i >= 0) return { value: i, rule: 'same target' };
    }
    if (auto[req.type]) return { value: sug(), rule: 'type' };
    if (req.type === 'brace' && auto.braceLow && req.expected < 1) return { value: sug(), rule: 'brace < 1' };
    if (req.type === 'move' && auto.forced && req.forced) return { value: sug(), rule: 'follower' };
    return null;
  };
}
function measureInline(name, setup, preset) {
  const peli = new P.Peli(setup, [], { headless: true, autoDecider: uiDecider(UI_PRESETS[preset]) });
  const times = [], types = {};
  let prompts = 0, guard = 0;
  for (;;) {
    const t0 = process.hrtime.bigint();
    const st = peli.runAll();
    times.push(Number(process.hrtime.bigint() - t0) / 1e6);
    if (st === 'done') break;
    if (st === 'error') throw peli.error;
    prompts++; types[peli.pending.type] = (types[peli.pending.type] || 0) + 1;
    peli.choose(P.suggestion(peli.pending));
    if (++guard > 3000) throw new Error('liikaa päätöksiä');
  }
  const g = peli.game; peli.uninstall();
  const autos = peli.log.filter(e => e.a).length;
  times.sort((a, b) => a - b);
  const q = (p) => times[Math.min(times.length - 1, Math.floor(p * times.length))].toFixed(0);
  console.log('  [uusi malli, ' + preset + '] ' + name + ': ihmiselle ' + prompts + ' (' + (prompts / g.result.turns).toFixed(1) + '/vuoro) ' +
    JSON.stringify(types) + ', automaattisia ' + autos + ', toistoja ' + peli.stats.replays +
    ' · viive per oma päätös mediaani ' + q(0.5) + ' ms, p90 ' + q(0.9) + ' ms (esilaskenta piilottaa, kun valinta = ehdotus)');
}

const R = B.ROSTERS;
const side = (id) => P.sideFromRoster(id);
if (process.argv.includes('--uusi')) {
  const SETUPS = [
    ['CC AdMech vs Orkit s11', { seed: 11, scenarioType: 'cruiserclash', terrain: 'open', sides: { A: P.sideDefault('admech'), B: P.sideDefault('ork') }, controllers: { A: 'human', B: 'bot' } }],
    ['FE AdMech vs Orkit s12', { seed: 12, scenarioType: 'fleetengagement', terrain: 'open', sides: { A: side('own_admech'), B: side('own_orks') }, controllers: { A: 'human', B: 'bot' } }],
    ['FE Eldar vs Chaos-nn s13', { seed: 13, scenarioType: 'fleetengagement', terrain: 'open', sides: { A: side('own_eldar'), B: side('own_chaos') }, controllers: { A: 'human', B: 'nn' } }],
    ['FE Tyranidit vs SM s14', { seed: 14, scenarioType: 'fleetengagement', terrain: 'open', sides: { A: side('opp_tyranids'), B: side('own_spacemarines') }, controllers: { A: 'human', B: 'bot' } }],
  ];
  for (const [nm, st] of SETUPS) { measureInline(nm, st, 'normal'); measureInline(nm, st, 'fast'); }
  process.exit(0);
}
measure('CC oletuslaivastot AdMech (ihminen) vs Orkit (botti), siemen 11', {
  seed: 11, scenarioType: 'cruiserclash', terrain: 'open', sides: { A: P.sideDefault('admech'), B: P.sideDefault('ork') }, controllers: { A: 'human', B: 'bot' } });
measure('FE 1200 AdMech (ihminen) vs Orkit (botti), siemen 12', {
  seed: 12, scenarioType: 'fleetengagement', terrain: 'open', sides: { A: side('own_admech'), B: side('own_orks') }, controllers: { A: 'human', B: 'bot' } });
measure('FE 1200 Eldar (ihminen) vs Chaos (neuroverkko), siemen 13', {
  seed: 13, scenarioType: 'fleetengagement', terrain: 'open', sides: { A: side('own_eldar'), B: side('own_chaos') }, controllers: { A: 'human', B: 'nn' } });
measure('FE 1200 Tyranidit (ihminen) vs SM (botti), siemen 14', {
  seed: 14, scenarioType: 'fleetengagement', terrain: 'open', sides: { A: side('opp_tyranids'), B: side('own_spacemarines') }, controllers: { A: 'human', B: 'bot' } });
