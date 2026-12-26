'use strict';

/**
 * browser_hooks.js — selaimen kevyt RL-kerros (ei tallenninta, ei otantaa: argmax).
 *
 * Paketoidaan js/rl_policy.generated.js:ään (rl/js/tee_selainpaketti.js) yhdessä policy.js:n,
 * features.js:n ja painojen kanssa. Selaimessa:
 *
 *   window.BFGRL.configure({ A: true, B: false })   // politiikka puolelle A, heuristiikka B:lle
 *   window.BFGRL.configure(null)                    // koukut pois → moottori bitilleen entinen
 *
 * Argmax on deterministinen, joten aikajanan kelaus (sama siemen uudelleen) toistaa saman pelin.
 * Koukut eivät kuluta moottorin noppia (02_ARKKITEHTUURI invariantti 1). Päätöstyypit kuten
 * rl_hooks.js:ssä (0 liike, 1 kohde, 2 brace, 3 torpedot, 4 koneet, 5 boardaus, 6 rammaus,
 * 7 irtautuminen, 8 Reload Ordnance, 9 Nova, 10 koneiden tehtävä). Tyypit, joita painot eivät osaa (meta.dtypes,
 * vaiheen 1 painot = 7), jäävät heuristiikalle (koukku palauttaa null).
 */

const { argmax } = require('./policy');
const FEAT = require('./features');

const zero = () => ({ decisions: new Array(FEAT.DTYPES).fill(0), agree: new Array(FEAT.DTYPES).fill(0), ms: 0 });

const RLB = {
  policy: null,
  meta: null,
  sides: { A: false, B: false },
  stats: zero(),

  setPolicy(p, meta) { this.policy = p; this.meta = meta || null; },

  configure(sides) {
    this.sides = { A: !!(sides && sides.A), B: !!(sides && sides.B) };
    const on = !!(this.policy && (this.sides.A || this.sides.B));
    if (window.BFGAI) window.BFGAI.hooks = on ? HOOKS : null;
    return on;
  },

  active(side) { return !!(this.policy && this.sides[side]); },
  /** Osaavatko ladatut painot päätöstyypin (meta.dtypes; puuttuu = 7). */
  knows(dtype) {
    const m = this.policy && this.policy.meta && this.policy.meta.meta;
    return dtype < (m && m.dtypes ? m.dtypes : FEAT.LEGACY_DTYPES);
  },
  resetStats() { this.stats = zero(); },
};

function decide(g, E, dtype, glob, shipsObj, cands, nCands, teacherIdx) {
  const t0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : 0;
  const f = RLB.policy.forward(glob, shipsObj.ships, shipsObj.n, cands, nCands);
  const s = argmax(f.logits);
  if (t0) RLB.stats.ms += performance.now() - t0;
  RLB.stats.decisions[dtype]++;
  if (s.idx === teacherIdx) RLB.stats.agree[dtype]++;
  return s.idx;
}

const HOOKS = {
  move(g, ship, plans, info) {
    if (!RLB.active(ship.fleet)) return null;
    let teacherIdx = plans.findIndex(pl => pl.m === info.best.m);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 0, info.retreat ? 1 : 0, info.forced ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cands = FEAT.moveCands(g, ship, plans, info);
    return plans[decide(g, ship, 0, glob, shipsObj, cands, plans.length, teacherIdx)];
  },
  target(g, ship, w, cands, teacher) {
    if (!RLB.active(ship.fleet)) return null;
    let teacherIdx = cands.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 1, window.BFGAI._rl.ldPass(ship.ld()), w.type === 'lance' ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.targetCands(g, ship, w, cands);
    return cands[decide(g, ship, 1, glob, shipsObj, cf, cands.length, teacherIdx)];
  },
  brace(g, target, attacker, teacher) {
    if (!RLB.active(target.fleet)) return null;
    const teacherIdx = teacher ? 1 : 0;
    const exp = window.BFGAI._rl.expectedIncomingDamage(g, target, attacker);
    const ordn = attacker && (attacker.kind === 'torp' || attacker.kind === 'craft') ? 1 : 0;
    const glob = FEAT.globFeats(g, target, 2, Math.min(1, exp / 8), ordn);
    const shipsObj = FEAT.shipSet(g, target);
    const cf = FEAT.braceCands(g, target, attacker);
    return decide(g, target, 2, glob, shipsObj, cf, 2, teacherIdx) === 1;
  },
  torpedo(g, ship, w, legal, teacher) {
    if (!RLB.active(ship.fleet) || !legal.length) return undefined;
    let teacherIdx = legal.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 3, Math.min(1, (w.str || 0) / 9), w.boarding ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.ordnanceCands(g, ship, legal, true, w.speed || 30, w);
    const idx = decide(g, ship, 3, glob, shipsObj, cf, legal.length + 1, teacherIdx);
    return idx === legal.length ? null : legal[idx];
  },
  craft(g, ship, w, cands, teacher) {
    if (!RLB.active(ship.fleet) || cands.length < 2) return null;
    let teacherIdx = cands.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const enemyCraft = g.ord.some(o => o.fleet !== ship.fleet && o.kind === 'craft') ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 4, Math.min(1, ((w && w.bays) || 1) / 6), enemyCraft);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.ordnanceCands(g, ship, cands, false, 20, null);
    return cands[decide(g, ship, 4, glob, shipsObj, cf, cands.length, teacherIdx)];
  },
  board(g, ship, contact, worth, info) {
    if (!RLB.active(ship.fleet)) return null;
    const teacherIdx = worth ? 1 : 0;
    const ev = contact.exp ? contact.exp.ev : 0;
    const glob = FEAT.globFeats(g, ship, 5, Math.max(-1, Math.min(1, ev / 10)), contact.target.hits / contact.target.hitsMax);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.boardCands(g, ship, contact, worth, info || {});
    return decide(g, ship, 5, glob, shipsObj, cf, 2, teacherIdx) === 1;
  },
  ram(g, ship, e, take, info) {
    if (!RLB.active(ship.fleet)) return null;
    const teacherIdx = take ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 6, window.BFGAI._rl.ldPass(info && info.ramLd != null ? info.ramLd : ship.ld()), e.hits / e.hitsMax);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.ramCands(g, ship, e, take, info || {});
    return decide(g, ship, 6, glob, shipsObj, cf, 2, teacherIdx) === 1;
  },
  disengage(g, alive, phase, want) {
    if (!RLB.active(alive[0].fleet) || !RLB.knows(7)) return null;
    const key = g.turn + ':' + phase + ':' + alive.map(m => m.id).join(',');
    let memo = DIS_MEMO.get(g);
    if (!memo) { memo = new Map(); DIS_MEMO.set(g, memo); }
    if (memo.has(key)) return memo.get(key);
    const E = alive[0];
    const glob = FEAT.globFeats(g, E, 7, phase === 'test' ? 1 : 0, want ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, E);
    const cf = FEAT.disengageCands(g, alive, phase, want);
    const r = decide(g, E, 7, glob, shipsObj, cf, 2, want ? 1 : 0) === 1;
    memo.set(key, r);
    return r;
  },
  order(g, ship, info) {
    if (!RLB.active(ship.fleet) || !RLB.knows(8)) return null;
    const teacherIdx = info.teacher === 'reload' ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 8, Math.min(1, (info.shootingValue || 0) / 20), info.chosen === 'lock' ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.orderCands(g, ship, info);
    return decide(g, ship, 8, glob, shipsObj, cf, 2, teacherIdx) === 1 ? 'reload' : 'keep';
  },
  nova(g, ship, legal, teacher, w) {
    if (!RLB.active(ship.fleet) || !RLB.knows(9)) return null;
    let teacherIdx = legal.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 9, Math.min(1, legal.length / 5), w && w.str ? Math.min(1, w.str / 10) : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.novaCands(g, ship, legal, teacher);
    return legal[decide(g, ship, 9, glob, shipsObj, cf, legal.length, teacherIdx)];
  },
  craftMix(g, ship, alts, info) {
    if (!RLB.active(ship.fleet) || !RLB.knows(10)) return null;
    const enemyCraft = g.ord.some(o => o.fleet !== ship.fleet && o.kind === 'craft') ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 10, Math.min(1, (info.n || 1) / 8), enemyCraft);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.craftMixCands(g, ship, alts, info);
    return alts[decide(g, ship, 10, glob, shipsObj, cf, alts.length, 0)];
  },
};

const DIS_MEMO = new WeakMap();

RLB.HOOKS = HOOKS;
if (typeof window !== 'undefined') window.BFGRL = RLB;
module.exports = RLB;
