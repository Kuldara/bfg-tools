'use strict';

/**
 * vahingot.js — diagnoosi: miksi alus ajautui pöydän reunan yli ilman irtautumispäätöstä.
 *
 *   node rl/js/vahingot.js [pelejä=120] [vaihe=s4_fe1200] [--painot=x.bfgw] [--ohjain=teacher|policy] [--siemen=31000]
 *
 * Jokaisen aluksen viimeisin planMove-suunnitelma tallennetaan; kun lokiin tulee "ajautui pöydän reunan yli",
 * tulostetaan aluksen käsky, suunniteltu matka, nopeus, kääntökyky, reunaetäisyys ennen liikettä ja se,
 * kuinka moni ehdokkaista (rankedPlans) olisi pysynyt pöydällä. Luokat:
 *   aaf      All Ahead Full: pakollinen täysi matka + arvottu lisämatka, ei käännöksiä
 *   ansa     ei yhtään pöydällä pysyvää laillista suunnitelmaa (alus oli jo ansassa)
 *   valinta  pöydällä pysyvä vaihtoehto oli olemassa, mutta valittiin muu
 */

const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const { sampleGame } = require('./stages');

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }
const pos = args.filter(a => !a.startsWith('--'));
const N = parseInt(pos[0] || '120', 10);
const stage = pos[1] || 's4_fe1200';
const mode = flags.ohjain || (flags.painot ? 'policy' : 'teacher');
const seed0 = parseInt(flags.siemen || '31000', 10);

RL.loadEngine();
if (flags.painot) RL.policies.cur = Policy.load(String(flags.painot));
const side = mode === 'policy' ? { kind: 'argmax', policy: 'cur', record: false } : { kind: 'teacher', record: true };
const AI = global.BFGAI;
const TABLE = global.BFG.TABLE;

/* Viimeisin suunnitelma per alus: kääritään planMove ja (verkolle) liikekoukku, joka näkee ehdokkaat. */
const pm = AI.planMove;
AI.planMove = function (g, ship, ctx) {
  const plan = pm.call(this, g, ship, ctx);
  if (!(ctx && ctx.probe)) {
    const edge = Math.min(ship.x, TABLE.w - ship.x, ship.y, TABLE.h - ship.y);
    ship._lastPlan = { order: plan.order, dist: plan.dist, intent: plan.intent || null, disengage: !!plan.disengage,
      speed: ship.speed(), canTurn: ship.canTurn(), edge: +edge.toFixed(1), turn: g.turn, cands: ship._lastCands || null };
  }
  ship._lastCands = null;
  return plan;
};

/* tahallinen = suunnitelman intent oli 'disengage' (pistetilanteeseen perustuva vetäytyminen), vaikka moottori
   kirjasi sen "ajautui"-riviksi, koska viimeisen liikkeen loppupiste ei ennusteessa ylittänyt reunaa. */
const tally = { aaf: 0, ansa: 0, valinta: 0, muu: 0, tahallinen: 0 };
const rows = [];
let games = 0;
for (let i = 0; i < N; i++) {
  const seed = seed0 + i;
  const gs = sampleGame(stage, i, seed);
  RL.configure({ sides: { A: side, B: side }, rngSeed: seed, record: false });
  /* ehdokkaat näkyviin: kääritään liikekoukku (opettaja: record-tila kutsuu koukkua) */
  const hm = AI.hooks.move;
  AI.hooks.move = function (g, ship, plans, info) {
    ship._lastCands = { n: plans.length, onTable: plans.filter(pl => !pl.p.offTable).length };
    return hm.call(this, g, ship, plans, info);
  };
  let g;
  try { g = RL.playGame(seed, gs.opts, gs.meta); } catch (e) { continue; }
  games++;
  const used = new Set();
  for (const l of g.logLines) {
    if (!/ajautui pöydän reunan yli/.test(l.text)) continue;
    const ship = g.ships.find(s => !used.has(s) && s.disengaged && l.text.includes(s.label()));
    if (!ship) { tally.muu++; continue; }
    used.add(ship);
    const p = ship._lastPlan || {};
    let k = 'muu';
    if (p.intent === 'disengage') k = 'tahallinen';
    else if (p.order === 'aaf') k = 'aaf';
    else if (p.cands && p.cands.onTable === 0) k = 'ansa';
    else if (p.cands) k = 'valinta';
    tally[k]++;
    if (rows.length < 25) rows.push(`siemen ${seed} vuoro ${l.t} ${ship.short.padEnd(14)} ${k.padEnd(8)} käsky ${String(p.order || '-').padEnd(6)} ` +
      `matka ${String(p.dist).padEnd(5)} nopeus ${p.speed} kääntyy ${p.canTurn ? 'k' : 'EI'} reuna ${p.edge} cm ` +
      `ehdokkaita ${p.cands ? p.cands.onTable + '/' + p.cands.n + ' pöydällä' : '?'}${p.intent ? ' intent ' + p.intent : ''}`);
  }
}
RL.configure(null);
const tot = Object.values(tally).reduce((a, b) => a + b, 0) - tally.tahallinen;
console.log(stage + ', ' + games + ' peliä, ohjain ' + mode + ': vahinkoja ' + tot + ' (' + (tot / games).toFixed(2) + '/peli, tahalliset pois) — ' +
  Object.entries(tally).map(([k, v]) => k + ' ' + v).join(', '));
for (const r of rows) console.log('  ' + r);
