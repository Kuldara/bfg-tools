'use strict';

/**
 * Kampanja-ajurin työläinen (worker_threads) ja diagnostiikkainstrumentointi.
 *
 * Tämä tiedosto tekee kaksi asiaa:
 *   1. playGame(cell, seed, swap)  ajaa YHDEN pelin ja instrumentoi sen
 *      Game-INSTANSSIN (ei prototyyppiä, ei engine.js:n muokkausta), joten
 *      pelin kulku on bitilleen sama kuin tools/lib.js:n playOut():lla.
 *   2. runBlock(cell, from, to)    ajaa siemenlohkon (molemmin päin) ja
 *      palauttaa yhteenlaskettavan kertymän + raakarivit.
 * Työläisenä (worker_threads) se kuuntelee {type:'task'}-viestejä.
 * Pääsäikeessä sen voi require()-ata (testit): silloin se ei tee mitään
 * ennen kuin funktioita kutsutaan.
 *
 * INSTRUMENTOINNIN PERIAATE
 *   - Synkroniset metodit (rawDamage, log, d66, rollTurrets) korvataan
 *     instanssissa kääreellä joka välittää kutsun sellaisenaan.
 *   - Generaattorimetodit (fireBattery, hitAndRun, ...) korvataan
 *     function*-kääreellä joka tekee `return yield* alkuperäinen(...)`, joten
 *     yield-järjestys ja nopat eivät muutu (invariantti 3 ja 1).
 *   - Konteksti (mikä toiminto on käynnissä) pidetään pinossa: rawDamage()
 *     saa vain source-merkkijonon, ja aseiden source on pelkkä aseen nimi
 *     (esim. "Port weapons battery"), joten vaurion luokka päätellään
 *     sisimmästä käynnissä olevasta toiminnosta (fireBattery -> patteri).
 *   - Jos jotain käärittävää metodia ei enää ole (moottori muuttuu toisen
 *     agentin työssä), se jää käärimättä ja nimi kirjataan
 *     diagnostics.missingHooks-kenttään; peli ei kaadu.
 */

const { isMainThread, parentPort, workerData } = require('worker_threads');
const vm = require('vm');
const lib = require('./lib');

/* ------------------------------------------------------------------ vakiot */

/** Vauriolähteiden luokat (ks. classify()). */
const DMG_CLASSES = ['patteri', 'lanssi', 'bombardment', 'nova', 'torpedo', 'pommittaja',
  'hr_kriittinen', 'boarding', 'kontaktiase', 'rammaus', 'blast_maasto', 'alue_ase', 'muu'];

/** Ordnance-tappioiden syyt. */
const LOSS_CAUSES = ['suoratuli', 'cap', 'ordnance_yhteenotto', 'turretit', 'blast_maasto',
  'kulutettu_hyokkays', 'alue_ase', 'rajahdys', 'kapasiteetti_muu'];

/** Moottorin moduuliskoopin Ship/ordnance-ID-laskuri. Nollataan joka pelin alussa,
    jotta pelin sisältö ei riipu siitä montako peliä tämä työläinen ajoi ennen sitä. */
const UID_RESET = new vm.Script('UID = 1;');

let WEAPON_TYPE = null;   // aseen nimi -> tyyppi (varakeino luokitteluun)

function engine() {
  const E = lib.loadEngine();
  if (!WEAPON_TYPE) {
    WEAPON_TYPE = Object.create(null);
    for (const p of Object.values(global.BFG.PROFILES)) {
      for (const w of p.weapons || []) {
        for (const nm of [w.fi, w.name]) if (nm && !WEAPON_TYPE[nm]) WEAPON_TYPE[nm] = w.type;
      }
    }
  }
  return E;
}

const WEAPON_CLASS = { battery: 'patteri', lance: 'lanssi', bombardment: 'bombardment', nova: 'nova',
  torpedo: 'torpedo', contact: 'kontaktiase', bay: 'pommittaja' };

/* ---------------------------------------------------------- pienet apurit */

const inc = (o, k, n) => { o[k] = (o[k] || 0) + (n === undefined ? 1 : n); };

/** Yhteenlaskettavien puiden summaus: numerot summataan, taulukot alkioittain,
    oliot rekursiivisesti, merkkijonot jäävät ensimmäiseen arvoon. */
function addInto(dst, src) {
  for (const k of Object.keys(src)) {
    const v = src[k];
    if (typeof v === 'number') dst[k] = (dst[k] || 0) + v;
    else if (Array.isArray(v)) {
      const d = Array.isArray(dst[k]) ? dst[k] : (dst[k] = []);
      for (let i = 0; i < v.length; i++) if (v[i] !== undefined && v[i] !== null) d[i] = (d[i] || 0) + v[i];
    } else if (v && typeof v === 'object') {
      addInto(dst[k] && typeof dst[k] === 'object' ? dst[k] : (dst[k] = {}), v);
    } else if (typeof v === 'string') { if (dst[k] === undefined) dst[k] = v; }
  }
  return dst;
}

const destroyedPoints = (g) => {
  const out = { A: 0, B: 0 };
  for (const s of g.ships) {
    if (s.zeroVP) continue;
    if (s.hulk || (s.dead && !s.disengaged)) out[g.other(s.fleet)] += s.points || 0;
  }
  return out;
};
const destroyedHulls = (g) => {
  const out = { A: 0, B: 0 };
  for (const s of g.ships) if (s.hulk || (s.dead && !s.disengaged)) out[g.other(s.fleet)] += 1;
  return out;
};
const winnerOf = (a, b) => (a > b ? 'win' : b > a ? 'loss' : 'draw');
const isCapital = (s) => s.profile.type !== 'Escort';
const isKilled = (s) => s.hulk || (s.dead && !s.disengaged);

/* ============================================================ INSTRUMENTOINTI */

/**
 * Asentaa kääreet Game-instanssiin ja palauttaa { D, finish }.
 * D on puolittain (a/b = kampanjan roolit) jaettu kertymäpuu; finish() täydentää
 * pelin lopussa laskettavat osat ja palauttaa D:n.
 */
function instrument(g, aSide) {
  const role = (fleet) => (fleet === aSide ? 'a' : 'b');
  const side2 = (o) => ({ a: o(), b: o() });

  const D = {
    dealt: side2(() => ({})),                      // aiheutettu vahinko (vihollisalukseen) lähteen mukaan
    dealtTo: side2(() => ({ escort: 0, capital: 0 })),
    uncred: side2(() => ({})),                     // ei-hyvitetty vahinko, avain = UHRIN rooli
    srcDamage: {},                                 // raaka source-merkkijono -> vauriopisteet
    launch: side2(() => ({ events: 0, craft: 0, torp: 0, craftByMission: {}, craftByShip: {} })),
    lost: side2(() => ({ craft: {}, torp: {} })),
    hr: side2(() => ({ attempts: 0, success: 0, bySource: {} })),
    board: side2(() => ({ actions: 0, won: 0, lost: 0, tie: 0, evaded: 0, continued: 0 })),
    contact: side2(() => ({ attacks: 0 })),
    ram: side2(() => ({ attempts: 0, success: 0 })),
    cmd: side2(() => ({ rolled: 0, passed: 0, free: 0, byOrder: {} })),
    synapse: side2(() => ({ rolls: 0, passes: 0 })),
    brace: side2(() => ({ attempts: 0, ok: 0 })),
    dist: { minSum: [], cenSum: [], n: [] },
    /* E4 luku 5: doktriinilaskurit (g.dstats) + iskuryhmän asento ammuttaessa */
    doctrine: side2(() => ({ shotsAtStrike: 0, abeamShots: 0, launch: {} })),
    missingHooks: {},
  };
  const firstContact = { a: null, b: null };
  const first = { a: { crippled: null, destroyed: null }, b: { crippled: null, destroyed: null } };

  const ctx = [];                                  // käynnissä olevat toimintokontekstit
  const spies = [];                                // lokirivien kuuntelijat
  let d66Count = 0;
  let curOrd = null;                               // ordnanceVsShip:n käsittelemä marker
  let lastTurret = null;                           // viimeisin rollTurrets-tulos
  const boardStack = [];

  /* ---- vaurion luokittelu ---- */
  function classify(source) {
    switch (source) {
      case 'ram': return 'rammaus';
      case 'boarding': return 'boarding';
      case 'torpedot': return 'torpedo';
      case 'pommittajat': return 'pommittaja';
      case 'tulipalo': case 'räjähdys': case 'blast marker': return 'blast_maasto';
      case 'massive claws': case 'feeder tentacles': return 'kontaktiase';
      case 'Nova Cannon': return 'nova';
      case 'star pulse': return 'alue_ase';
      case 'Extended Duty': return 'muu';
      default: break;
    }
    if (ctx.length) return ctx[ctx.length - 1];
    const t = WEAPON_TYPE[source];
    if (t && WEAPON_CLASS[t]) return WEAPON_CLASS[t];
    return 'muu';
  }

  /* ---- synkroniset kääreet ---- */
  const origRaw = g.rawDamage;
  g.rawDamage = function (target, n, attacker, source) {
    const actual = origRaw.call(this, target, n, attacker, source);
    if (actual > 0) {
      const cls = classify(source);
      inc(D.srcDamage, String(source), actual);
      if (attacker && attacker.fleet && attacker.fleet !== target.fleet) {
        const ar = role(attacker.fleet);
        inc(D.dealt[ar], cls, actual);
        inc(D.dealtTo[ar], isCapital(target) ? 'capital' : 'escort', actual);
      } else {
        inc(D.uncred[role(target.fleet)], cls, actual);
      }
    }
    if (source === 'boarding' && boardStack.length && attacker && attacker.fleet) {
      boardStack[boardStack.length - 1].winner = attacker.fleet;
    }
    return actual;
  };

  const origLog = g.log;
  g.log = function (text, cls) {
    for (let i = 0; i < spies.length; i++) {
      const sp = spies[i];
      sp.n++;
      if (sp.first === null) sp.first = cls || '';
      if (cls === 'crit') sp.crit++;
      if (cls === sp.fleet) sp.fleetLines++;
    }
    return origLog.call(this, text, cls);
  };

  const origD66 = g.d66;
  g.d66 = function () { d66Count++; return origD66.call(this); };

  const origTurrets = g.rollTurrets;
  g.rollTurrets = function (ship, mode, ...rest) {
    const markers = curOrd && curOrd.markers ? curOrd.markers.length : null;
    const str = curOrd && curOrd.str !== undefined ? curOrd.str : null;
    const r = origTurrets.call(this, ship, mode, ...rest);   // rest = osumaraja (Eldar 6+)
    lastTurret = { mode, hits: r.hits, markers, str };
    return r;
  };

  /* ---- generaattorikääre ---- */
  function hook(name, spec) {
    const orig = g[name];
    const isGen = typeof orig === 'function' && orig.constructor && orig.constructor.name === 'GeneratorFunction';
    if (!isGen) { D.missingHooks[name] = 1; return; }
    g[name] = function* (...args) {
      const st = spec.pre ? spec.pre.apply(this, args) : undefined;
      const c = typeof spec.ctx === 'function' ? spec.ctx.apply(this, args) : spec.ctx;
      if (c) ctx.push(c);
      try {
        return yield* orig.apply(this, args);
      } finally {
        if (c) ctx.pop();
        if (spec.post) spec.post.call(this, st, ...args);
      }
    };
  }
  const spy = (fleet) => { const s = { n: 0, first: null, crit: 0, fleetLines: 0, fleet }; spies.push(s); return s; };
  const unspy = (s) => { const i = spies.lastIndexOf(s); if (i >= 0) spies.splice(i, 1); };

  /* ---- vaurion kontekstit ---- */
  hook('fireBattery', { ctx: 'patteri' });
  hook('fireBombardment', { ctx: 'bombardment' });
  hook('fireLance', { ctx: 'lanssi' });
  hook('fireNova', { ctx: 'nova' });
  hook('explosion', { ctx: 'blast_maasto' });
  hook('applyTerrainHits', { ctx: 'blast_maasto' });
  hook('necronAreaWeapons', { ctx: 'alue_ase' });

  /* ---- hit-and-run: yritykset ja onnistumiset ---- */
  hook('hitAndRun', {
    ctx: 'hr_kriittinen',
    pre(target, attacker) {
      const f = attacker && attacker.fleet ? attacker.fleet : g.other(target.fleet);
      return { f, sp: spy(f) };
    },
    post(st, target, attacker, source) {
      unspy(st.sp);
      const h = D.hr[role(st.f)];
      h.attempts++;
      const ok = st.sp.crit > 0;                   // onnistunut isku kirjaa aina 'crit'-rivin
      if (ok) h.success++;
      const b = h.bySource[source] || (h.bySource[source] = { attempts: 0, success: 0 });
      b.attempts++; if (ok) b.success++;
    },
  });

  /* ---- boarding ---- */
  hook('boardingAction', {
    ctx: 'boarding',
    pre(a, b, continued) { const rec = { winner: null }; boardStack.push(rec); return rec; },
    post(rec, a, b, continued) {
      boardStack.pop();
      const r = D.board[role(a.fleet)];
      r.actions++;
      if (continued) r.continued++;
      if (rec.winner) { if (rec.winner === a.fleet) r.won++; else r.lost++; }
      else if (a.grappledWith === b) r.tie++;
      else r.evaded++;
    },
  });

  /* ---- kontaktiaseet ---- */
  hook('contactWeapons', {
    ctx: 'kontaktiase',
    pre(ship) { return spy(ship.fleet); },
    post(sp, ship) { unspy(sp); D.contact[role(ship.fleet)].attacks += sp.fleetLines; },
  });

  /* ---- rammaus ---- */
  hook('resolveRam', {
    ctx: 'rammaus',
    pre(ship) { return { f: ship.fleet, sp: spy(ship.fleet) }; },
    post(st) {
      unspy(st.sp);
      const r = D.ram[role(st.f)];
      r.attempts++;
      if (st.sp.first === 'crit') r.success++;
    },
  });

  /* ---- komentotestit ---- */
  hook('tryOrder', {
    pre(ship, key) { return { c0: d66Count, f: ship.fleet }; },
    post(st, ship, key) {
      const r = D.cmd[role(st.f)];
      const rolled = d66Count > st.c0;
      const got = ship.orders === key;
      if (rolled) {
        r.rolled++;
        const o = r.byOrder[key] || (r.byOrder[key] = { n: 0, ok: 0 });
        o.n++;
        if (got) { r.passed++; o.ok++; }
      } else if (got) {
        r.free++;
      }
    },
  });
  hook('offerBrace', {
    pre(target) { return { c0: d66Count, was: target.orders === 'brace' }; },
    post(st, target) {
      if (d66Count > st.c0) {
        const r = D.brace[role(target.fleet)];
        r.attempts++;
        if (target.orders === 'brace' && !st.was) r.ok++;
      }
    },
  });
  hook('synapticControl', {
    pre(fleet) { return { c0: d66Count }; },
    post(st, fleet) {
      const r = D.synapse[role(fleet)];
      r.rolls += d66Count - st.c0;
      r.passes += g.aliveOf(fleet).filter(s => s.underSynapse).length;
      /* E4: synapsikattavuus = kontrolloidut / elossa olevat vaistolla toimivat */
      r.instinctive = (r.instinctive || 0) + g.aliveOf(fleet).filter(s => s.rules.instinctive).length;
    },
  });

  /* ---- E4 (luku 5): iskuryhmän ensikontakti ja asento ammuttaessa ---- */
  hook('contactWeapons', {
    pre(ship) { return spy(ship.fleet); },
    post(sp, ship) {
      unspy(sp);
      const r = role(ship.fleet);
      if (sp.fleetLines > 0 && firstContact[r] === null) firstContact[r] = g.turn;
    },
  });
  /* Iskuryhmään ammutut laukaukset ja abeam-osuus: moottorin laskuri
     (Game.dstats shotsAtStrike/abeamShots, E4b: patterit, lanssit,
     bombardment ja laivuetuli) — aiempi koukku laski samat toiseen kertaan. */

  /* ---- ordnance: laukaisut ---- */
  hook('launchOrdnance', {
    pre() { return new Set(g.ord.map(o => o.id)); },
    post(before, ship) {
      for (const o of g.ord) {
        if (before.has(o.id)) continue;
        const L = D.launch[role(o.fleet)];
        L.events++;
        if (o.kind === 'craft') {
          const n = o.markers.length;
          L.craft += n;
          inc(L.craftByMission, o.mission || 'strike', n);
          inc(L.craftByShip, ship.key, n);
        } else L.torp++;
      }
    },
  });

  /* ---- ordnance: tappiot syyn mukaan ---- */
  const inv = () => {
    const o = { A: { craft: 0, torp: 0 }, B: { craft: 0, torp: 0 } };
    for (const m of g.ord) {
      if (m.kind === 'craft') o[m.fleet].craft += m.markers.length; else o[m.fleet].torp++;
    }
    return o;
  };
  const attr = { A: { craft: 0, torp: 0 }, B: { craft: 0, torp: 0 } };
  const snapAttr = () => ({ A: { ...attr.A }, B: { ...attr.B } });
  /** Tappio = alkuvarasto − loppuvarasto − sisäkäärein jo kirjatut. Palauttaa jäännökset. */
  function residual(i0, a0) {
    const i1 = inv();
    const out = [];
    for (const f of ['A', 'B']) for (const k of ['craft', 'torp']) {
      const res = (i0[f][k] - i1[f][k]) - (attr[f][k] - a0[f][k]);
      if (res > 0) out.push([f, k, res]);
    }
    return out;
  }
  function record(f, k, cause, n) {
    inc(D.lost[role(f)][k], cause, n);
    attr[f][k] += n;
  }
  function lossHook(name, causeFn, ctxCls) {
    hook(name, {
      ctx: ctxCls,
      pre() { return { i0: inv(), a0: snapAttr() }; },
      post(st, ...args) {
        for (const [f, k, n] of residual(st.i0, st.a0)) {
          let cause = causeFn(f, k, n, args);
          if (typeof cause === 'string') record(f, k, cause, n);
          else for (const [c, m] of cause) if (m > 0) record(f, k, c, m);
        }
      },
    });
  }
  lossHook('fireAtOrdnance', () => 'suoratuli');
  lossHook('capIntercept', () => 'cap');
  lossHook('capInterceptTorpedo', () => 'cap');          // CAP torjuu torpedot (Rulebook s. 82)
  lossHook('capFollow', () => 'blast_maasto');           // CAP-markerit isännän mukana blastissa
  lossHook('removeExcessCraft', () => 'kapasiteetti_muu'); // orkkien use 'em or lose 'em vuoron lopussa
  lossHook('ordnanceVsOrdnance', () => 'ordnance_yhteenotto');
  lossHook('moveOrdnance', () => 'blast_maasto');
  lossHook('ordnancePhase', () => 'kapasiteetti_muu');
  /* räjähdys: erillinen hook, koska 'explosion' on jo kontekstikäärin; ordnance-
     tappion kirjaus tehdään tässä sisimpänä (explosion-kääre on jo asennettu). */
  hook('explosion', {
    pre() { return { i0: inv(), a0: snapAttr() }; },
    post(st) { for (const [f, k, n] of residual(st.i0, st.a0)) record(f, k, 'rajahdys', n); },
  });
  hook('necronAreaWeapons', {
    pre() { return { i0: inv(), a0: snapAttr() }; },
    post(st) { for (const [f, k, n] of residual(st.i0, st.a0)) record(f, k, 'alue_ase', n); },
  });
  /* ordnanceVsShip: turretit erotetaan "kulutettu hyökkäys" -osuudesta. */
  hook('ordnanceVsShip', {
    ctx: (m) => (m.kind === 'torp' ? 'torpedo' : 'pommittaja'),
    pre(m) { curOrd = m; lastTurret = null; return { i0: inv(), a0: snapAttr(), m }; },
    post(st) {
      curOrd = null;
      for (const [f, k, n] of residual(st.i0, st.a0)) {
        let turret = 0;
        if (lastTurret) {
          if (k === 'craft' && lastTurret.mode === 'craft' && lastTurret.markers !== null) {
            turret = Math.min(n, lastTurret.hits, lastTurret.markers);
          } else if (k === 'torp' && lastTurret.mode === 'torp' && lastTurret.str !== null &&
                     lastTurret.hits >= lastTurret.str) {
            turret = n;
          }
        }
        if (turret > 0) record(f, k, 'turretit', turret);
        if (n - turret > 0) record(f, k, 'kulutettu_hyokkays', n - turret);
      }
    },
  });

  /* ---- vuoron lopun etäisyydet ja ensimmäiset crippled/tuhoutui ---- */
  function scanFirsts() {
    for (const s of g.ships) {
      if (!isCapital(s)) continue;
      const r = role(s.fleet);
      const f = first[r];
      if (f.crippled === null && (s.hulk || s.dead || s.crippled)) f.crippled = g.turn;
      if (f.destroyed === null && isKilled(s)) f.destroyed = g.turn;
    }
  }
  function sampleDistance() {
    const A = g.aliveOf('A'), B = g.aliveOf('B');
    if (!A.length || !B.length) return;
    let min = Infinity, ax = 0, ay = 0, bx = 0, by = 0;
    for (const x of A) {
      ax += x.x; ay += x.y;
      for (const y of B) { const d = Math.hypot(x.x - y.x, x.y - y.y); if (d < min) min = d; }
    }
    for (const y of B) { bx += y.x; by += y.y; }
    const cen = Math.hypot(ax / A.length - bx / B.length, ay / A.length - by / B.length);
    const t = g.turn;
    D.dist.minSum[t] = (D.dist.minSum[t] || 0) + min;
    D.dist.cenSum[t] = (D.dist.cenSum[t] || 0) + cen;
    D.dist.n[t] = (D.dist.n[t] || 0) + 1;
  }
  hook('endPhase', {
    ctx: 'blast_maasto',                           // tulipalot; boarding/H&R työntävät oman kontekstinsa päälle
    post(st, fleet) {
      scanFirsts();
      const last = g.firstFleet === 'A' ? 'B' : 'A';
      if (fleet === last) sampleDistance();
    },
  });
  hook('finish', { pre() { scanFirsts(); } });

  /* Pystytyksessä (konstruktorissa) ennen instrumentointia tapahtunut vaurio. */
  const preTaken = g.ships.reduce((n, s) => n + s.damageTaken, 0);
  const preCredA = g.ships.reduce((n, s) => n + (s.damageCredited[aSide] || 0), 0);

  function finish() {
    const taken = g.ships.reduce((n, s) => n + s.damageTaken, 0) - preTaken;
    const credA = g.ships.reduce((n, s) => n + (s.damageCredited[aSide] || 0), 0) - preCredA;
    const bSide = g.other(aSide);
    const credB = g.ships.reduce((n, s) => n + (s.damageCredited[bSide] || 0), 0);
    const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    const dealtA = sum(D.dealt.a), dealtB = sum(D.dealt.b);
    const unc = sum(D.uncred.a) + sum(D.uncred.b);
    D.consistency = {
      games: 1,
      takenMismatch: taken === dealtA + dealtB + unc ? 0 : 1,
      creditMismatch: (credA === dealtA && credB === dealtB) ? 0 : 1,
    };
    D.totals = { dealtA, dealtB, uncredA: sum(D.uncred.a), uncredB: sum(D.uncred.b), taken };
    /* E4: moottorin doktriinilaskurit (Game.dstats) roolin mukaan */
    if (g.dstats) {
      for (const side of ['A', 'B']) {
        const r = D.doctrine[role(side)];
        const st = g.dstats[side];
        for (const [k, v] of Object.entries(st)) {
          if (k === 'firstContactTurn' || k === 'firstOrdStrikeTurn') continue;   // vuoroja, ei summattavia
          if (typeof v === 'number') r[k] = (r[k] || 0) + v;
          else if (k === 'launch') for (const [mk, mv] of Object.entries(v)) r.launch[mk] = (r.launch[mk] || 0) + mv;
        }
        /* E4b luku 3.6 ehto 2: iskuryhmän ensikontakti samalla tai seuraavalla
           vuorolla kuin ensimmäinen ordnance-isku vihollisalukseen. */
        const c = st.firstContactTurn, o = st.firstOrdStrikeTurn;
        r.syncGames = (r.syncGames || 0) + (c != null && o != null && c - o >= 0 && c - o <= 1 ? 1 : 0);
        r.firstOrdStrikeGames = (r.firstOrdStrikeGames || 0) + (o != null ? 1 : 0);
      }
    }
    return D;
  }
  return { D, first, firstContact, finish };
}

/* ================================================================ YKSI PELI */

function buildOpts(cell, aSide, bSide) {
  const opts = Object.assign({}, cell.opts || {}, {
    scenarioType: cell.scenarioType,
    factions: { [aSide]: cell.a.faction, [bSide]: cell.b.faction },
    fleets: { [aSide]: cell.a.ships, [bSide]: cell.b.ships },
    skills: { [aSide]: cell.skills.a, [bSide]: cell.skills.b },
  });
  if (cell.maxTurns !== null && cell.maxTurns !== undefined) opts.maxTurns = cell.maxTurns;
  /* Puolikohtaiset lisäasetukset välitetään moottorille muodossa { A: ..., B: ... }
     ja ne seuraavat roolia: kun puolet vaihdetaan, a:n asetus siirtyy puolelle B. */
  for (const key of ['doctrine', 'squadrons', 'rerolls']) {
    const va = cell.a[key], vb = cell.b[key];
    if (va === undefined && vb === undefined) continue;
    opts[key] = {};
    if (va !== undefined) opts[key][aSide] = va;
    if (vb !== undefined) opts[key][bSide] = vb;
  }
  return opts;
}

/** K1 (KALIBROINTI_2a luku 7): pystytyksen ja aloittajan harha. Avain = Fleet
    Engagementin kartta (A-D) tai skenaario. Luvut eivät ole a/b-roolin vaan
    moottorin puolen A, valkoisen roolin ja aloittajan näkökulmasta, jotta myös
    peilipelistä (sama lista molemmin puolin, jossa a:n osuus on rakenteellisesti
    50 %) näkee puoliharhan. Tuhotut pisteet = destroyedPoints, voitto = pisteet. */
function setupDiag(g, aSide, pts, r) {
  const key = g.feMap || (g.battle && g.battle.key) || 'muu';
  const wl = (x, y) => ({ [winnerOf(x, y)]: 1 });
  const white = g.feRole ? (g.feRole.A === 'white' ? 'A' : 'B') : null;
  const first = g.firstFleet || null;
  const o = {
    n: 1,
    sideA: wl(pts.A, pts.B), sideAPts: pts.A, sideBPts: pts.B,
    sideAVp: wl(r.A, r.B),
    aWhite: white === aSide ? 1 : 0, aFirst: first === aSide ? 1 : 0,
  };
  if (white) {
    const grey = g.other(white);
    o.white = wl(pts[white], pts[grey]); o.whitePts = pts[white]; o.greyPts = pts[grey];
  }
  if (first) {
    const second = g.other(first);
    o.first = wl(pts[first], pts[second]); o.firstPts = pts[first]; o.secondPts = pts[second];
    o.whiteFirst = white && white === first ? 1 : 0;
  }
  return { [key]: o };
}

/**
 * Ajaa yhden pelin. Palauttaa { acc, row } tai heittää (kutsuja kirjaa kaatumisen).
 *   acc  yhteenlaskettava kertymä tästä pelistä
 *   row  CSV-rivin kentät (taulukko)
 *   meta ei-additiiviset tiedot (alusten nimet, approksimaatioiden selitteet)
 */
function playGame(cell, seed, swap) {
  const E = engine();
  const aSide = swap ? 'B' : 'A';
  const bSide = swap ? 'A' : 'B';
  const opts = buildOpts(cell, aSide, bSide);
  try { UID_RESET.runInThisContext(); } catch (e) { /* laskuria ei ole: ei haittaa */ }

  const g = new E.Game(seed, { ...opts, headless: true });
  const inst = instrument(g, aSide);
  const it = g.play();
  let guard = 0;
  while (!it.next().done) { if (++guard > 400000) break; }
  const r = g.result;
  if (!r) throw new Error('peli ei päättynyt (askelraja 400000 ylittyi)');
  const D = inst.finish();

  const pts = destroyedPoints(g), hl = destroyedHulls(g);
  const ptsA = pts[aSide], ptsB = pts[bSide];
  const hlA = hl[aSide], hlB = hl[bSide];
  const vpA = r[aSide], vpB = r[bSide];
  const wPts = winnerOf(ptsA, ptsB), wVp = winnerOf(vpA, vpB), wHull = winnerOf(hlA, hlB);
  const aliveA = g.aliveOf(aSide).length, aliveB = g.aliveOf(bSide).length;
  const wipe = (aliveB === 0 && aliveA > 0) ? 'a' : (aliveA === 0 && aliveB > 0) ? 'b' : 'neither';
  const turnLimit = r.approximations && r.approximations.turn_limit_hit ? 1 : 0;

  const acc = {
    n: 1,
    points: { [wPts]: 1 }, vp: { [wVp]: 1 }, hulls: { [wHull]: 1 },
    wipe: { [wipe]: 1 },
    disagree: wVp !== wPts ? 1 : 0,
    turns: r.turns, turnLimit,
    ptsDestroyed: { a: ptsA, b: ptsB },
    vpSum: { a: vpA, b: vpB },
    hullsDestroyed: { a: hlA, b: hlB },
    survivors: { a: aliveA, b: aliveB },
    approx: {}, shipDeaths: {},
    diag: {
      dealt: D.dealt, dealtTo: D.dealtTo, uncred: D.uncred, srcDamage: D.srcDamage,
      launch: D.launch, lost: D.lost, hr: D.hr, board: D.board, contact: D.contact, ram: D.ram,
      cmd: D.cmd, synapse: D.synapse, brace: D.brace, dist: D.dist, doctrine: D.doctrine,
      consistency: D.consistency, missingHooks: D.missingHooks,
      totals: D.totals,
      first: {},
      setup: setupDiag(g, aSide, pts, r),
    },
  };
  for (const rl of ['a', 'b']) {
    const f = inst.first[rl];
    const t = acc.diag.first[rl] = { crippledN: 0, crippledSum: 0, destroyedN: 0, destroyedSum: 0, contactN: 0, contactSum: 0 };
    if (f.crippled !== null) { t.crippledN = 1; t.crippledSum = f.crippled; }
    if (f.destroyed !== null) { t.destroyedN = 1; t.destroyedSum = f.destroyed; }
    if (inst.firstContact[rl] !== null) { t.contactN = 1; t.contactSum = inst.firstContact[rl]; }
  }
  const meta = { approxWhy: {}, shipMeta: {}, maxTurns: g.maxTurns };
  for (const [k, v] of Object.entries(r.approximations || {})) {
    acc.approx[k] = { n: v.n, games: 1 };
    meta.approxWhy[k] = v.why;
  }
  for (const s of g.ships) {
    const key = (s.fleet === aSide ? 'a:' : 'b:') + s.key;
    const rec = acc.shipDeaths[key] || (acc.shipDeaths[key] = { n: 0, dead: 0 });
    rec.n++;
    if (isKilled(s)) rec.dead++;
    if (!meta.shipMeta[key]) meta.shipMeta[key] = { short: s.short, points: s.points || 0, type: s.profile.type };
  }

  const row = [seed, swap ? 1 : 0, aSide, wPts, wVp, wHull, vpA, vpB, ptsA, ptsB, hlA, hlB, aliveA, aliveB,
    r.turns, turnLimit, wipe, D.totals.dealtA, D.totals.dealtB,
    inst.first.a.crippled === null ? '' : inst.first.a.crippled,
    inst.first.b.crippled === null ? '' : inst.first.b.crippled,
    inst.first.a.destroyed === null ? '' : inst.first.a.destroyed,
    inst.first.b.destroyed === null ? '' : inst.first.b.destroyed,
    lib.fingerprint(g)];
  return { acc, row, meta, g };
}

const CSV_HEADER = ['seed', 'swap', 'a_side', 'win_pts', 'win_vp', 'win_hulls', 'vp_a', 'vp_b', 'pts_a', 'pts_b',
  'hulls_a', 'hulls_b', 'alive_a', 'alive_b', 'turns', 'turn_limit', 'wipe', 'dmg_a', 'dmg_b',
  'crip1_a', 'crip1_b', 'dead1_a', 'dead1_b', 'fp'];

/** Ajaa siemenet [from, to] molemmin päin. Lohkon sisäinen järjestys on kiinteä
    (siemen nouseva, swap=false ennen swap=true), joten summausjärjestys ei
    riipu työläisten määrästä. */
function runBlock(cell, from, to) {
  const acc = {};
  const meta = { approxWhy: {}, shipMeta: {}, maxTurns: 0 };
  const rows = [];
  const crashes = [];
  for (let seed = from; seed <= to; seed++) {
    for (const swap of [false, true]) {
      try {
        const out = playGame(cell, seed, swap);
        addInto(acc, out.acc);
        Object.assign(meta.approxWhy, out.meta.approxWhy);
        for (const [k, v] of Object.entries(out.meta.shipMeta)) if (!meta.shipMeta[k]) meta.shipMeta[k] = v;
        if (out.meta.maxTurns > meta.maxTurns) meta.maxTurns = out.meta.maxTurns;
        rows.push(out.row);
      } catch (e) {
        crashes.push({ seed, swap: swap ? 1 : 0, message: String(e && e.message || e).slice(0, 300) });
        rows.push([seed, swap ? 1 : 0, 'CRASH']);
      }
    }
  }
  return { acc, meta, rows, crashes };
}

/* ================================================================ TYÖLÄINEN */

if (!isMainThread && parentPort) {
  const cells = new Map(((workerData && workerData.cells) || []).map(c => [c.id, c]));
  engine();                                         // moottori ladataan kerran per työläinen
  parentPort.on('message', (msg) => {
    if (msg.type !== 'task') return;
    const cell = cells.get(msg.cell);
    const t0 = Date.now();
    let out;
    try { out = runBlock(cell, msg.from, msg.to); }
    catch (e) { out = { error: String(e && e.stack || e) }; }
    parentPort.postMessage({ type: 'done', cell: msg.cell, block: msg.block, ms: Date.now() - t0, ...out });
  });
  parentPort.postMessage({ type: 'ready' });
}

module.exports = { playGame, runBlock, instrument, addInto, buildOpts, CSV_HEADER, DMG_CLASSES, LOSS_CAUSES, destroyedPoints };
