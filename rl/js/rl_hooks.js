'use strict';

/**
 * rl_hooks.js — kytkee politiikan (tai tallentimen) ai.js:n RL-koukkuihin.
 *
 *   const RL = require('./rl_hooks');
 *   RL.loadEngine();                       // tools/lib.loadEngine + koukut paikalleen
 *   RL.configure({ sides: { A: { kind: 'policy', policy: 'cur', record: true },
 *                           B: { kind: 'teacher', record: false } },
 *                  temperature: 1, rngSeed: 7, record: true });
 *   RL.policies.cur = Policy.load('…/weights.bfgw');
 *   const g = RL.playGame(seed, opts, meta);  // yksi peli, päätökset talteen
 *   RL.recorder.write(path);                  // trajektoritiedosto (BFGT) Pythonille
 *
 * Puolen ohjain (kind):
 *   'teacher'  heuristiikka (ai.js) päättää; record:true tallentaa opettajan nimiön (BC-data)
 *   'policy'   verkko päättää softmax-otannalla (temperature)
 *   'argmax'   verkko päättää deterministisesti (arviointi)
 *   'random'   tasajakauma laillisista (nollataso)
 *   'epsilon'  politiikka todennäköisyydellä 1−eps, muuten opettaja (eps: 0..1)
 *
 * Päätöstyypit (features.js DTYPES): 0 liike, 1 aseen kohde, 2 brace, 3 torpedot, 4 koneiden
 * kohde, 5 boardaus, 6 rammaus, 7 irtautuminen, 8 Reload Ordnance, 9 Nova Cannonin kohde,
 * 10 hyökkäyskoneiden tehtävä ja kokoonpano.
 * Koukut eivät kuluta moottorin noppia: otanta käyttää omaa mulberry32-virtaa. Kun
 * RL.configure(null), moottori on bitilleen entinen.
 *
 * Painojen osaamat tyypit: painotiedoston meta.dtypes (puuttuu = 7, vaiheen 1 verkot). Tyypit
 * ≥ meta.dtypes päättää opettaja, myös politiikan puolella (ei nimiötä politiikalta, logp 0).
 * Puolen spec.teacherDtypes = [7, 8] pakottaa lisäksi luetellut tyypit opettajalle.
 */

const path = require('path');
const fs = require('fs');
const { Policy, DIM, makeRng, sample, argmax } = require('./policy');
const FEAT = require('./features');

const ROOT = path.resolve(__dirname, '..', '..');
const NT = FEAT.DTYPES;

/* ---------------------------------------------------------------- puskurit */
class F32Buf {
  constructor(cap) { this.a = new Float32Array(cap || 1 << 16); this.n = 0; }
  _ensure(k) {
    if (this.n + k <= this.a.length) return;
    let cap = this.a.length * 2;
    while (cap < this.n + k) cap *= 2;
    const b = new Float32Array(cap); b.set(this.a.subarray(0, this.n)); this.a = b;
  }
  push(src, len) { const k = len == null ? src.length : len; this._ensure(k); this.a.set(k === src.length ? src : src.subarray(0, k), this.n); this.n += k; }
  pushVal(v) { this._ensure(1); this.a[this.n++] = v; }
  view() { return this.a.subarray(0, this.n); }
  truncate(n) { this.n = n; }
}
class I32Buf {
  constructor(cap) { this.a = new Int32Array(cap || 1 << 14); this.n = 0; }
  pushVal(v) {
    if (this.n >= this.a.length) { const b = new Int32Array(this.a.length * 2); b.set(this.a); this.a = b; }
    this.a[this.n++] = v;
  }
  view() { return this.a.subarray(0, this.n); }
  truncate(n) { this.n = n; }
  last() { return this.a[this.n - 1]; }
}

/* ---------------------------------------------------------------- tallennin */
class Recorder {
  constructor() { this.reset(); }
  reset() {
    this.glob = new F32Buf(); this.ships = new F32Buf(); this.cands = new F32Buf();
    this.shipOff = new I32Buf(); this.candOff = new I32Buf();
    this.shipOff.pushVal(0); this.candOff.pushVal(0);
    this.action = new I32Buf(); this.teacher = new I32Buf(); this.side = new I32Buf();
    this.game = new I32Buf(); this.dtype = new I32Buf(); this.step = new I32Buf();
    this.logp = new F32Buf(1 << 14); this.value = new F32Buf(1 << 14); this.vpdiff = new F32Buf(1 << 14);
    /* vaihe 3: tuottavan ohjaimen todennäköisyys jokaiselle ehdokkaalle (pehmeä tislaus), vain kun withProbs */
    this.candP = new F32Buf(1 << 14);
    this.withProbs = !!(this && this.withProbs);
    this.games = [];
    this.n = 0;
  }
  mark() { return { n: this.n, games: this.games.length }; }
  rollback(m) {
    this.n = m.n; this.games.length = m.games;
    this.glob.truncate(m.n * DIM.GLOB_F);
    this.shipOff.truncate(m.n + 1); this.candOff.truncate(m.n + 1);
    this.ships.truncate(this.shipOff.last() * DIM.SHIP_F); this.cands.truncate(this.candOff.last() * DIM.CAND_F);
    if (this.withProbs) this.candP.truncate(this.candOff.last());
    for (const k of ['action', 'teacher', 'side', 'game', 'dtype', 'step', 'logp', 'value', 'vpdiff']) this[k].truncate(m.n);
  }
  add(dtype, side, glob, ships, nShips, cands, nCands, idx, teacherIdx, logp, value, vpdiff, gameIdx, step, probs) {
    if (this.withProbs) {
      if (probs) for (let i = 0; i < nCands; i++) this.candP.pushVal(probs[i]);
      else for (let i = 0; i < nCands; i++) this.candP.pushVal(i === idx ? 1 : 0);   // opettajan valinta = yksi ehdokas
    }
    this.glob.push(glob, DIM.GLOB_F);
    this.ships.push(ships, nShips * DIM.SHIP_F); this.shipOff.pushVal(this.shipOff.last() + nShips);
    this.cands.push(cands, nCands * DIM.CAND_F); this.candOff.pushVal(this.candOff.last() + nCands);
    this.action.pushVal(idx); this.teacher.pushVal(teacherIdx); this.side.pushVal(side === 'A' ? 0 : 1);
    this.game.pushVal(gameIdx); this.dtype.pushVal(dtype); this.step.pushVal(step);
    this.logp.pushVal(logp); this.value.pushVal(value); this.vpdiff.pushVal(vpdiff);
    this.n++;
  }
  /** BFGT-tiedosto: 'BFGT' | u32 otsikon pituus | otsikko-JSON | taulukot peräkkäin */
  write(file) {
    const arrays = [
      ['glob', 'f32', [this.n, DIM.GLOB_F], this.glob.view()],
      ['ships', 'f32', [this.shipOff.last(), DIM.SHIP_F], this.ships.view()],
      ['ship_off', 'i32', [this.n + 1], this.shipOff.view()],
      ['cands', 'f32', [this.candOff.last(), DIM.CAND_F], this.cands.view()],
      ['cand_off', 'i32', [this.n + 1], this.candOff.view()],
      ['action', 'i32', [this.n], this.action.view()],
      ['teacher', 'i32', [this.n], this.teacher.view()],
      ['side', 'i32', [this.n], this.side.view()],
      ['game', 'i32', [this.n], this.game.view()],
      ['dtype', 'i32', [this.n], this.dtype.view()],
      ['step', 'i32', [this.n], this.step.view()],
      ['logp', 'f32', [this.n], this.logp.view()],
      ['value', 'f32', [this.n], this.value.view()],
      ['vpdiff', 'f32', [this.n], this.vpdiff.view()],
    ];
    if (this.withProbs) arrays.push(['cand_p', 'f32', [this.candOff.last()], this.candP.view()]);
    let off = 0;
    const specs = arrays.map(([name, dtype, shape, v]) => { const s = { name, dtype, shape, offset: off }; off += v.byteLength; return s; });
    const header = Buffer.from(JSON.stringify({
      magic: 'BFGT', version: 2, featureVersion: FEAT.FEATURE_VERSION, dims: DIM, n: this.n, games: this.games, arrays: specs,
    }), 'utf8');
    const head = Buffer.alloc(8); head.write('BFGT', 0, 'latin1'); head.writeUInt32LE(header.length, 4);
    const parts = [head, header];
    for (const a of arrays) parts.push(Buffer.from(a[3].buffer, a[3].byteOffset, a[3].byteLength));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.concat(parts));
    return { n: this.n, games: this.games.length, bytes: 8 + header.length + off };
  }
}

/* ---------------------------------------------------------------- RL-tila */
const zeroStats = () => ({ decisions: new Array(NT).fill(0), agree: new Array(NT).fill(0), recorded: 0, msPolicy: 0, forwards: 0 });

const RL = {
  cfg: null,
  policies: {},
  rng: makeRng(1),
  recorder: new Recorder(),
  gameIdx: -1,
  step: 0,
  stats: zeroStats(),
  _engine: null,

  loadEngine() {
    if (this._engine) return this._engine;
    const lib = require(path.join(ROOT, 'tools', 'lib.js'));
    this._engine = lib.loadEngine();
    installHooks();
    return this._engine;
  },

  /** cfg = null poistaa koukut käytöstä (moottori bitilleen entinen). */
  configure(cfg) {
    this.cfg = cfg || null;
    if (cfg) {
      this.rng = makeRng((cfg.rngSeed || 1) >>> 0);
      this.stats = zeroStats();
      if (this.recorder.n === 0) this.recorder.withProbs = !!cfg.recordProbs;
    }
    global.BFGAI.hooks = cfg ? HOOKS : null;
  },

  resetStats() { this.stats = zeroStats(); },

  /** Yksi peli koukkujen kanssa. meta kirjataan pelin tietueeseen. Heittää jos moottori kaatuu
      (silloin pelin päätökset perutaan tallentimesta). */
  playGame(seed, opts, meta) {
    const { Game } = this.loadEngine();
    const m = this.recorder.mark();
    this.gameIdx = this.recorder.games.length;
    this.step = 0;
    const t0 = process.hrtime.bigint();
    try {
      const g = new Game(seed, Object.assign({}, opts, { headless: true }));
      const it = g.play();
      let guard = 0;
      while (!it.next().done) { if (++guard > 400000) throw new Error('askelraja 400000 ylittyi'); }
      if (!g.result) throw new Error('peli ei päättynyt');
      const rec = gameRecord(g, seed, meta);
      rec.decisions = this.recorder.n - m.n;
      rec.ms = Number(process.hrtime.bigint() - t0) / 1e6;
      this.recorder.games.push(rec);
      return g;
    } catch (e) {
      this.recorder.rollback(m);
      throw e;
    }
  },
};

/** Tuhottujen alusten pistearvo puolittain (sama kuin tools/matsi.js destroyedPoints). */
function destroyedPoints(g) {
  const pts = { A: 0, B: 0 };
  for (const s of g.ships) {
    if (s.hulk || (s.dead && !s.disengaged)) pts[g.other(s.fleet)] += s.points || 0;
  }
  return pts;
}

function gameRecord(g, seed, meta) {
  const r = g.result;
  const pts = destroyedPoints(g);
  return Object.assign({
    seed, winner: r.winner, vpA: r.A, vpB: r.B, scale: FEAT.vpScale(g),
    ptsA: pts.A, ptsB: pts.B, fleetPtsA: g.fleetPoints.A, fleetPtsB: g.fleetPoints.B,
    turns: r.turns, survivorsA: r.survivors.A, survivorsB: r.survivors.B,
    factionA: g.factionOf.A, factionB: g.factionOf.B, scenario: r.scenario,
    turnLimit: !!(r.approximations && r.approximations.turn_limit_hit),
  }, meta || {});
}

/* ---------------------------------------------------------------- päätös */
function sideSpec(side) {
  const s = RL.cfg && RL.cfg.sides && RL.cfg.sides[side];
  return s || { kind: 'teacher', record: false };
}

/** Koukku ohitetaan kokonaan (null) kun puolen ohjain on opettaja ilman tallennusta. */
function passive(side) { const s = sideSpec(side); return s.kind === 'teacher' && !s.record; }

/** Montako päätöstyyppiä painot osaavat (meta.dtypes; vaiheen 1 painot = 7). */
function trainedDtypes(pol) {
  const m = pol && pol.meta && pol.meta.meta;
  return m && m.dtypes ? m.dtypes : FEAT.LEGACY_DTYPES;
}

/** Tekeekö opettaja tämän puolen päätöstyypin, vaikka ohjain on politiikka (painot eivät osaa
    tyyppiä tai spec.teacherDtypes)? Silloin uudet koukut palauttavat null (heuristiikan polku
    bitilleen), paitsi BC-tislauksessa (cfg.recordForced), jossa opettajan valinta tallennetaan. */
function teacherForced(side, dtype) {
  const spec = sideSpec(side);
  if (spec.kind !== 'policy' && spec.kind !== 'argmax') return false;
  return !!((spec.teacherDtypes && spec.teacherDtypes.includes(dtype)) || dtype >= trainedDtypes(RL.policies[spec.policy || 'cur']));
}
const skipNew = (side, dtype) => passive(side) || (teacherForced(side, dtype) && !RL.cfg.recordForced);

/** Palauttaa valitun ehdokkaan indeksin. */
function decide(g, E, dtype, glob, shipsObj, cands, nCands, teacherIdx) {
  const side = E.fleet;
  const spec = sideSpec(side);
  let idx = teacherIdx, logp = 0, value = 0, probs = null;
  let kind = spec.kind;
  if (kind === 'epsilon') kind = RL.rng() < (spec.eps == null ? 0.5 : spec.eps) ? 'teacher' : 'policy';
  let forced = false;   // politiikan puolen päätös, jonka opettaja tekee (tyyppi ei ole painojen osaama)
  if ((kind === 'policy' || kind === 'argmax') &&
      ((spec.teacherDtypes && spec.teacherDtypes.includes(dtype)) || dtype >= trainedDtypes(RL.policies[spec.policy || 'cur']))) {
    kind = 'teacher'; forced = true;
  }
  if (kind === 'policy' || kind === 'argmax') {
    const pol = RL.policies[spec.policy || 'cur'];
    if (!pol) throw new Error('politiikkaa ei ole ladattu: ' + (spec.policy || 'cur'));
    const t0 = process.hrtime.bigint();
    const f = pol.forward(glob, shipsObj.ships, shipsObj.n, cands, nCands);
    const s = kind === 'argmax' ? argmax(f.logits)
      : sample(f.logits, RL.rng, spec.temperature != null ? spec.temperature : (RL.cfg.temperature || 1));
    RL.stats.msPolicy += Number(process.hrtime.bigint() - t0) / 1e6;
    RL.stats.forwards++;
    idx = s.idx; logp = s.logp; value = f.value; probs = s.p;
  } else if (kind === 'random') {
    idx = Math.min(nCands - 1, Math.floor(RL.rng() * nCands));
    logp = -Math.log(nCands);
  } else if (kind === 'teacher') {
    idx = teacherIdx;
    logp = 0;
  } else throw new Error('tuntematon ohjain: ' + spec.kind);
  RL.stats.decisions[dtype]++;
  if (idx === teacherIdx) RL.stats.agree[dtype]++;
  /* Pakotettu opettajan päätös ei ole politiikan otos (PPO:n logp puuttuu): tallennetaan vain
     kun cfg.recordForced (BC-tislausdata, nimiö = toteutunut valinta). */
  if (spec.record && RL.cfg.record !== false && (!forced || RL.cfg.recordForced)) {
    RL.recorder.add(dtype, side, glob, shipsObj.ships, shipsObj.n, cands, nCands, idx, teacherIdx, logp, value, glob[9], RL.gameIdx, RL.step, probs);
    RL.stats.recorded++;
  }
  RL.step++;
  return idx;
}

/* ---------------------------------------------------------------- koukut */
const HOOKS = {
  /** planMove: plans = rankedPlans [{ m, p, score, r }], info.best = heuristiikan valinta */
  move(g, ship, plans, info) {
    if (passive(ship.fleet)) return null;
    let teacherIdx = plans.findIndex(pl => pl.m === info.best.m);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 0, info.retreat ? 1 : 0, info.forced ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cands = FEAT.moveCands(g, ship, plans, info);
    const idx = decide(g, ship, 0, glob, shipsObj, cands, plans.length, teacherIdx);
    return plans[idx];
  },

  /** pickTarget: cands = aseen lailliset kohteet, teacher = heuristiikan valinta */
  target(g, ship, w, cands, teacher) {
    if (passive(ship.fleet)) return null;
    let teacherIdx = cands.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 1, global.BFGAI._rl.ldPass(ship.ld()), w.type === 'lance' ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.targetCands(g, ship, w, cands);
    const idx = decide(g, ship, 1, glob, shipsObj, cf, cands.length, teacherIdx);
    return cands[idx];
  },

  /** wantsBrace: teacher = heuristiikan päätös (boolean) */
  brace(g, target, attacker, teacher) {
    if (passive(target.fleet)) return null;
    const teacherIdx = teacher ? 1 : 0;
    const exp = global.BFGAI._rl.expectedIncomingDamage(g, target, attacker);
    const ordn = attacker && (attacker.kind === 'torp' || attacker.kind === 'craft') ? 1 : 0;
    const glob = FEAT.globFeats(g, target, 2, Math.min(1, exp / 8), ordn);
    const shipsObj = FEAT.shipSet(g, target);
    const cf = FEAT.braceCands(g, target, attacker);
    const idx = decide(g, target, 2, glob, shipsObj, cf, 2, teacherIdx);
    return idx === 1;
  },

  /** torpedoPlan: legal = lailliset kohteet, teacher = heuristiikan kohde. Paluu: alus, null = pidätä, undefined = ei ohitusta. */
  torpedo(g, ship, w, legal, teacher) {
    if (passive(ship.fleet) || !legal.length) return undefined;
    let teacherIdx = legal.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 3, Math.min(1, (w.str || 0) / 9), w.boarding ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.ordnanceCands(g, ship, legal, true, w.speed || 30, w);
    const idx = decide(g, ship, 3, glob, shipsObj, cf, legal.length + 1, teacherIdx);
    return idx === legal.length ? null : legal[idx];
  },

  /** craftPlan / doctrineCraftPlan: cands = kohde-ehdokkaat (< 80 cm), teacher = heuristiikan kohde */
  craft(g, ship, w, cands, teacher) {
    if (passive(ship.fleet) || cands.length < 2) return null;
    let teacherIdx = cands.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const enemyCraft = g.ord.some(o => o.fleet !== ship.fleet && o.kind === 'craft') ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 4, Math.min(1, ((w && w.bays) || 1) / 6), enemyCraft);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.ordnanceCands(g, ship, cands, false, 20, null);
    const idx = decide(g, ship, 4, glob, shipsObj, cf, cands.length, teacherIdx);
    return cands[idx];
  },

  /** planMove 1: contact = { target, exp, choice }, worth = heuristiikan päätös */
  board(g, ship, contact, worth, info) {
    if (passive(ship.fleet)) return null;
    const teacherIdx = worth ? 1 : 0;
    const ev = contact.exp ? contact.exp.ev : 0;
    const glob = FEAT.globFeats(g, ship, 5, Math.max(-1, Math.min(1, ev / 10)), contact.target.hits / contact.target.hitsMax);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.boardCands(g, ship, contact, worth, info || {});
    return decide(g, ship, 5, glob, shipsObj, cf, 2, teacherIdx) === 1;
  },

  /** planMove 2: e = rammattava kohde keulassa, take = heuristiikan päätös */
  ram(g, ship, e, take, info) {
    if (passive(ship.fleet)) return null;
    const teacherIdx = take ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 6, global.BFGAI._rl.ldPass(info && info.ramLd != null ? info.ramLd : ship.ld()), e.hits / e.hitsMax);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.ramCands(g, ship, e, take, info || {});
    return decide(g, ship, 6, glob, shipsObj, cf, 2, teacherIdx) === 1;
  },

  /** wantsDisengage: alive = yksikön jäsenet, phase 'move' | 'test', want = opettajan päätös.
      Sama yksikkö kysytään saman vuoron samassa vaiheessa vain kerran (laivueen jäsenet
      kutsuvat planMovea kukin erikseen): päätös muistetaan pelikohtaisesti. */
  disengage(g, alive, phase, want) {
    if (skipNew(alive[0].fleet, 7)) return null;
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

  /** planMove 4: info = { teacher, keep, chosen, p, prime, enemies, shootingValue }. Paluu 'reload' | 'keep'. */
  order(g, ship, info) {
    if (skipNew(ship.fleet, 8)) return null;
    const teacherIdx = info.teacher === 'reload' ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 8, Math.min(1, (info.shootingValue || 0) / 20), info.chosen === 'lock' ? 1 : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.orderCands(g, ship, info);
    return decide(g, ship, 8, glob, shipsObj, cf, 2, teacherIdx) === 1 ? 'reload' : 'keep';
  },

  /** novaAim: legal = lailliset kohteet (≥ 2), teacher = heuristiikan kohde. */
  nova(g, ship, legal, teacher, w) {
    if (skipNew(ship.fleet, 9)) return null;
    let teacherIdx = legal.indexOf(teacher);
    if (teacherIdx < 0) teacherIdx = 0;
    const glob = FEAT.globFeats(g, ship, 9, Math.min(1, legal.length / 5), w && w.str ? Math.min(1, w.str / 10) : 0);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.novaCands(g, ship, legal, teacher);
    return legal[decide(g, ship, 9, glob, shipsObj, cf, legal.length, teacherIdx)];
  },

  /** craftPlan / craftPlanDoctrine: alts = laukaisusuunnitelmat, alts[0] = opettajan. info = { n, doctrine }. */
  craftMix(g, ship, alts, info) {
    if (skipNew(ship.fleet, 10)) return null;
    const enemyCraft = g.ord.some(o => o.fleet !== ship.fleet && o.kind === 'craft') ? 1 : 0;
    const glob = FEAT.globFeats(g, ship, 10, Math.min(1, (info.n || 1) / 8), enemyCraft);
    const shipsObj = FEAT.shipSet(g, ship);
    const cf = FEAT.craftMixCands(g, ship, alts, info);
    return alts[decide(g, ship, 10, glob, shipsObj, cf, alts.length, 0)];
  },
};

/** disengage-päätösten muisti pelikohtaisesti (WeakMap: peli vapautuu normaalisti). */
const DIS_MEMO = new WeakMap();

function installHooks() {
  if (!global.BFGAI) throw new Error('BFGAI puuttuu — lataa moottori ensin');
  if (!('hooks' in global.BFGAI)) throw new Error('ai.js ei tue RL-koukkuja (hooks-kenttä puuttuu)');
}

module.exports = Object.assign(RL, { Recorder, Policy, HOOKS, destroyedPoints, gameRecord, trainedDtypes, ROOT, NT });
