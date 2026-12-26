/* ==========================================================================
   raportti/tallennin.js — uusintatallennin (selain + Node)

   Ajaa yhden pelin SIEMENESTÄ ja tallentaa jokaisen beatin (= jokaisen
   Game.play()-generaattorin yieldin) jälkeisen tilan tiiviisti typed
   arrayhin. Sama siemen + samat opts tuottavat bitilleen saman taistelun
   (02_ARKKITEHTUURI.md, invariantti 1), joten raporttiin riittää
   { seed, opts } ja uusinta lasketaan lukijan selaimessa.

   EI muuta pelin kulkua: tallennin lukee vain tilaa. Ainoat koukut ovat
   instanssitason g.log ja g.effect, jotka kutsuvat alkuperäistä / keräävät
   efektit — kumpikaan ei heitä noppaa eikä muuta pelitilaa.

   Lataus: <script src="tallennin.js"> moottorin jälkeen, tai Nodessa
   vm.runInThisContext (tools/lib.js asettaa global.window = global).
   ========================================================================== */
'use strict';

(function (root) {

/* ------------------------------------------------------------ vakiot */

const PHASE_NAMES = ['Pystytys', 'Käskyt', 'Liikkuminen', 'Ampuminen', 'Ordnance',
  'Loppuvaihe', 'Lopputulos', 'Tilanne'];
const ORDER_CODES = { aaf: 1, cnh: 2, br: 3, lock: 4, reload: 5, brace: 6 };
const ORDER_KEYS = [null, 'aaf', 'cnh', 'br', 'lock', 'reload', 'brace'];
/* Alusliput (Uint8). */
const F = { ALIVE: 1, HULK: 2, DEAD: 4, DISENGAGED: 8, CRIPPLED: 16, BRACE: 32, GRAPPLED: 64, BLAZING: 128 };
/* Ordnance-tietue, Int16 × ORD_STRIDE:
   [paikallinen id, laji (0 torpedo, 1 attack craft), puoli (1 A / 2 B),
    x×10, y×10, suunta×10 (aste), määrä (torpedon Str / laivueita),
    tehtävä (0 isku, 1 CAP, 2 torjunta, 3 boarding-torpedo, 4 miina, 5 saatto),
    roolit (bitit: 1 hävittäjä, 2 pommittaja, 4 rynnäkkövene)] */
const ORD_STRIDE = 9;
const ORD_MISSION = { strike: 0, cap: 1, intercept: 2, mine: 4, escort: 5 };   // E4: miina, saatto
/* Efektitietue, Int16 × FX_STRIDE: [tyyppi, puoli, x1×10, y1×10, x2×10, y2×10] */
const FX_STRIDE = 6;
const FX_TYPES = { battery: 1, lance: 2, beam: 3, boom: 4, boomSmall: 5, ram: 6, nova: 7 };
const SIZE_OF_TYPE = { Escort: 0, Cruiser: 1, 'Grand Cruiser': 2, Battleship: 2, Defence: 2, Ground: 2 };

const q10 = (v) => {
  const n = Math.round(v * 10);
  return n > 32767 ? 32767 : (n < -32768 ? -32768 : n);
};
const qDeg = (rad) => {
  let d = Math.round(rad * 1800 / Math.PI) % 3600;
  if (d < 0) d += 3600;
  return d;
};
const sideCode = (s) => (s === 'A' ? 1 : (s === 'B' ? 2 : 0));
const now = () => (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();

/* Kasvava typed array: tallennuksen aikana koko ei ole tiedossa. */
class Grow {
  constructor(Type, cap) { this.Type = Type; this.a = new Type(cap || 1024); this.n = 0; }
  ensure(extra) {
    if (this.n + extra <= this.a.length) return;
    let cap = this.a.length * 2;
    while (cap < this.n + extra) cap *= 2;
    const b = new this.Type(cap); b.set(this.a.subarray(0, this.n)); this.a = b;
  }
  push(v) { if (this.n >= this.a.length) this.ensure(1); this.a[this.n++] = v; }
  done() { return this.a.slice(0, this.n); }
}

/* ------------------------------------------------------- kirjanmerkit
   Tunnistintaulukko. Jokainen rivi: { kind, re, label(m, ctx) } ja
   valinnaisesti when(m, ctx) (lisäehto) tai aggregate (summa saman
   vaiheen yli). ctx = { line, beat, rec, shipByLabel(label) }.
   Regexit vastaavat engine.js:n say()-kutsujen TODELLISIA muotoja;
   aluslyhenteissä voi olla välilyöntejä ja sulkeita, siksi (.+?). */
const DETECTORS = [
  { kind: 'aalto-tuhottu', fi: 'aalto tuhottu',
    re: /^(.+?) ampui attack craft -aaltoa \(.*koko aalto \((\d+) laivuetta\) tuhoutui/,
    label: (m) => m[1] + ' tuhosi ' + m[2] + ' laivueen aallon suoralla tulella' },
  { kind: 'cap', fi: 'CAP',
    re: /^🛡 Combat Air Patrol torjui (\d+) laivuetta 1:1 aluksen (.+?) edessä/,
    label: (m) => 'CAP torjui ' + m[1] + ' laivuetta (' + m[2] + ')' },
  /* Rulebook s. 82: CAP torjuu myös torpedot (E1a) — yksi CAP-markeri kuluu
     ja koko salvo poistuu. */
  { kind: 'cap', fi: 'CAP',
    re: /^🛡 Combat Air Patrol tuhosi (boarding-)?torpedosalvon \(Str (\d+)\) aluksen (.+?) edessä/,
    label: (m) => 'CAP tuhosi ' + (m[1] ? 'boarding-' : '') + 'torpedosalvon Str ' + m[2] + ' (' + m[3] + ')' },
  { kind: 'laukaisu', fi: 'laukaisu',
    re: /^✈ (.+?) laukaisee (\d+) laivuetta/,
    /* "≥ 6 laivuetta kerralla" = saman puolen samassa ordnance-vaiheessa
       laukaisemat laivueet yhteensä. Merkki osuu ensimmäiseen laukaisuun. */
    aggregate: { key: (ctx) => ctx.line.t + '|' + ctx.line.f + '|' + ctx.line.p, amount: (m) => +m[2], threshold: 6 },
    label: (m, ctx, sum) => ctx.sideShort + ' laukaisee ' + sum + ' laivuetta' },
  { kind: 'rynnakko', fi: 'rynnäkkö',
    re: /^Rynnäkköveneet \((\d+)\) alukseen (.+?)(?: — |\.$)/,
    label: (m) => m[1] + ' rynnäkkövenettä alukseen ' + m[2] },
  { kind: 'kontakti', fi: 'kontakti',
    re: /^(?:🦴|🪱) (.+?) iskee (massive claws|feeder tentacles) -\S+ alukseen (.+?): /,
    label: (m) => m[1] + ': ' + m[2] + ' → ' + m[3] },
  { kind: 'boarding', fi: 'boarding',
    re: /^⚔ BOARDING ACTION: (.+?) \(arvo .*\) vs (.+?) \(arvo /,
    label: (m) => 'Boarding: ' + m[1] + ' vs ' + m[2] },
  { kind: 'crippled', fi: 'crippled',
    re: /^⚠ (.+? “[^”]*”) on CRIPPLED/,
    ship: (m) => m[1],
    when: (m, ctx) => ctx.capital(m[1]),
    label: (m, ctx) => ctx.shortOf(m[1]) + ' crippled' },
  { kind: 'tuho', fi: 'tuho',
    re: /^☠+ (.+? “[^”]*”)(?: TUHOUTUI| — 2D6| vallattiin| katosi)/,
    ship: (m) => m[1],
    when: (m, ctx) => ctx.capital(m[1]),
    label: (m, ctx) => ctx.shortOf(m[1]) + ' tuhoutui' },
  { kind: 'synapsi-epaonnistui', fi: 'synapsi',
    re: /^🧠 (.+?) — synaptic control epäonnistui/,
    label: (m) => m[1] + ': synaptic control epäonnistui' },
  { kind: 'brace', fi: 'brace',
    re: /^⛨ (.+?) — Brace for Impact!/,
    label: (m) => m[1] + ' braceaa' },
  /* E4 (A2-L14): myös tahallinen irtautuminen — reunan yli, Ld-testillä
     (Rulebook s. 56) tai Necronin fade out (Fleets s. 402). */
  { kind: 'irtautui', fi: 'irtautui',
    re: /^⇤ (.+? “[^”]*”) (ajautui pöydän reunan yli — irtautui|irtautui taistelusta pöydän reunan yli|irtautui taistelusta: Ld-testi|fade out)/,
    ship: (m) => m[1],
    label: (m, ctx) => ctx.shortOf(m[1]) + (m[2].startsWith('ajautui') ? ' irtautui reunan yli'
      : m[2] === 'fade out' ? ' irtautui (fade out)' : m[2].includes('reunan') ? ' irtautui reunan yli (tahallinen)'
      : ' irtautui Ld-testillä') },
  /* E4 luku 4.5: miina = alus ajoi vihollisen ordnanceen (Rulebook s. 75),
     doktriinin miina-aalto jäi asemiin tai iski. */
  { kind: 'miina', fi: 'miina',
    re: /^⚠ (.+? “[^”]*”) ajoi ordnanceen: (.+?) \(Rulebook/,
    ship: (m) => m[1],
    label: (m, ctx) => ctx.shortOf(m[1]) + ' ajoi ordnanceen (' + m[2] + ')' },
  { kind: 'miina', fi: 'miina',
    re: /^⚓ Miina-aalto \((\d+) laivuetta\) jäi asemiin/,
    label: (m, ctx) => ctx.sideShort + ': miina-aalto (' + m[1] + ' laivuetta) jäi asemiin' },
  { kind: 'miina', fi: 'miina',
    re: /^💥 Miina-aalto \((\d+) laivuetta\) iskee alukseen (.+?) —/,
    label: (m) => 'miina-aalto (' + m[1] + ' laivuetta) iskee: ' + m[2] },
  /* E4 luku 4.5: hävittäjätorjunta (doktriinin torjunta-aalto tai hävittäjät
     tuhosivat torpedosalvon, Rulebook s. 81). */
  { kind: 'torjunta', fi: 'torjunta',
    re: /^🛡 Torjunta-aalto \((.+?)\) torjui (.+?)\.$/,
    label: (m) => m[1] + ': torjunta-aalto torjui ' + m[2] },
  { kind: 'torjunta', fi: 'torjunta',
    re: /^Hävittäjät tuhosivat torpedosalvon/,
    label: () => 'hävittäjät tuhosivat torpedosalvon' },
  { kind: 'nova', fi: 'Nova',
    re: /^(.+?) lataa NOVA CANNONIN/,
    label: (m) => m[1] + ' ampuu Nova Cannonilla' }
];
const KIND_FI = {};
for (const d of DETECTORS) KIND_FI[d.kind] = d.fi;
/* Lajien englanninkieliset nimet soittimelle (raportti on englanniksi).
   Tunnistimet ja KIND_FI pysyvät ennallaan; kirjanmerkin label on yhä
   suomeksi ja käännetään näytettäessä (raportti/kaannos.js merkki). */
const KIND_EN = {
  'aalto-tuhottu': 'wave shot down', cap: 'CAP', laukaisu: 'launch', rynnakko: 'assault boats',
  kontakti: 'contact', boarding: 'boarding', crippled: 'crippled', tuho: 'destroyed',
  'synapsi-epaonnistui': 'synapse failed', brace: 'brace', irtautui: 'disengaged', miina: 'mine',
  torjunta: 'interception', nova: 'Nova Cannon'
};

/* ------------------------------------------------------------ apurit */

function buildOpts(spec) {
  const opts = Object.assign({}, spec.opts || {});
  if (spec.rosters) {
    const R = (root.BFG && root.BFG.ROSTERS) || {};
    const factions = Object.assign({}, opts.factions || {});
    const fleets = Object.assign({}, opts.fleets || {});
    /* E3: rosterin laivuejako ja re-rollit ovat oletus; spec.opts.squadrons /
       spec.opts.rerolls ylikirjoittaa (false = ei laivueita / uusintoja). */
    const squadrons = opts.squadrons === undefined ? {} : opts.squadrons;
    const rerolls = opts.rerolls === undefined ? {} : opts.rerolls;
    for (const side of ['A', 'B']) {
      const id = spec.rosters[side];
      if (!id) continue;
      const r = R[id];
      if (!r) throw new Error('BFGTallennin: tuntematon lista ' + id);
      factions[side] = r.faction;
      fleets[side] = r.ships.slice();
      if (opts.squadrons === undefined && r.squads) squadrons[side] = r.squads;
      if (opts.rerolls === undefined && r.rerolls) rerolls[side] = r.rerolls;
    }
    opts.factions = factions;
    opts.fleets = fleets;
    if (squadrons && Object.keys(squadrons).length) opts.squadrons = squadrons;
    else if (squadrons === false) opts.squadrons = false;
    if (rerolls && Object.keys(rerolls).length) opts.rerolls = rerolls;
    else if (rerolls === false) opts.rerolls = false;
  }
  delete opts.headless;
  return opts;
}

function specKey(spec) {
  if (spec.id) return String(spec.id);
  return 'seed:' + spec.seed + '|' + JSON.stringify(spec.rosters || null) + '|' + JSON.stringify(spec.opts || {});
}

function destroyedPoints(g) {
  let a = 0, b = 0;
  for (const s of g.ships) {
    if (s.zeroVP) continue;
    if (s.hulk || (s.dead && !s.disengaged)) { if (s.fleet === 'A') b += s.points || 0; else a += s.points || 0; }
  }
  return [a, b];
}

/* ========================================================= Recording */

class Recording {
  constructor() {}

  /** Tilannevedos beatille i purettuna olioksi (testit, työkalut). Soitin lukee taulukoita suoraan. */
  frame(i) {
    i = Math.max(0, Math.min(this.beats - 1, i | 0));
    const n = this.nShips, S = this.S, o = i * n;
    const ships = [];
    for (let k = 0; k < n; k++) {
      const fl = S.flags[o + k];
      ships.push({
        x: S.x[o + k] / 10, y: S.y[o + k] / 10, heading: S.h[o + k] / 10,
        hits: S.hits[o + k], shields: S.shield[o + k], turrets: S.turret[o + k],
        order: ORDER_KEYS[S.order[o + k]] || null,
        alive: !!(fl & F.ALIVE), hulk: !!(fl & F.HULK), dead: !!(fl & F.DEAD),
        disengaged: !!(fl & F.DISENGAGED), crippled: !!(fl & F.CRIPPLED), brace: !!(fl & F.BRACE),
        grappled: !!(fl & F.GRAPPLED), blazing: !!(fl & F.BLAZING)
      });
    }
    const ord = [];
    for (let p = this.ordStart[i]; p < this.ordStart[i + 1]; p += ORD_STRIDE) {
      const d = this.ordData;
      ord.push({ id: d[p], kind: d[p + 1] ? 'craft' : 'torp', side: d[p + 2] === 1 ? 'A' : 'B',
        x: d[p + 3] / 10, y: d[p + 4] / 10, heading: d[p + 5] / 10, count: d[p + 6],
        mission: ['strike', 'cap', 'intercept', 'boarding', 'mine', 'escort'][d[p + 7]] || 'strike', roles: d[p + 8] });
    }
    const blast = [];
    for (let p = this.blastOff[i], e = p + 2 * this.blastLen[i]; p < e; p += 2) {
      blast.push({ x: this.blastData[p] / 10, y: this.blastData[p + 1] / 10 });
    }
    const fx = [];
    for (let p = this.fxStart[i]; p < this.fxStart[i + 1]; p += FX_STRIDE) {
      const d = this.fxData;
      fx.push({ type: d[p], side: d[p + 1], x1: d[p + 2] / 10, y1: d[p + 3] / 10, x2: d[p + 4] / 10, y2: d[p + 5] / 10 });
    }
    return {
      beat: i, turn: this.turn[i], phase: this.phaseNames[this.phase[i]] || '',
      active: [null, 'A', 'B'][this.active[i]],
      vp: { A: this.vpA[i], B: this.vpB[i] },
      destroyed: { A: this.ptsA[i], B: this.ptsB[i] },
      alive: { A: this.aliveA[i], B: this.aliveB[i] },
      ships, ord, blast, fx,
      line: { text: this.lineText[i], cls: this.lineCls[i] }
    };
  }

  /** Vuoron i ensimmäinen beat (turnhead-rivi). */
  turnStartBeats() { return this.turnStarts.slice(); }

  shipByLabel(label) {
    if (!this._labelMap) {
      this._labelMap = new Map();
      for (const s of this.ships) if (!this._labelMap.has(s.label)) this._labelMap.set(s.label, s);
    }
    return this._labelMap.get(label) || null;
  }

  /** Avainhetket lokista. Palauttaa [{ beat, turn, kind, kindFi, label, side }] beat-järjestyksessä. */
  bookmarks() {
    if (this._bookmarks) return this._bookmarks.map(b => Object.assign({}, b));
    const out = [];
    const agg = new Map();     // aggregate-tunnistimen tila: key -> { beat, sum, done }
    const rec = this;
    const sideShort = (s) => (s && this.sides[s]) ? this.sides[s].short : '?';
    for (let i = 0; i < this.beats; i++) {
      const text = this.lineText[i];
      if (!text) continue;
      const cls = this.lineCls[i];
      const line = { t: this.turn[i], f: [null, 'A', 'B'][this.active[i]], p: this.phaseNames[this.phase[i]], text, cls };
      const lineSide = (cls === 'A' || cls === 'B') ? cls : line.f;
      const ctx = {
        line, beat: i, rec,
        capital: (label) => { const s = rec.shipByLabel(label); return !!s && s.size > 0; },
        shortOf: (label) => { const s = rec.shipByLabel(label); return s ? s.short : label; },
        sideShort: sideShort(lineSide)
      };
      for (const d of DETECTORS) {
        const m = d.re.exec(text);
        if (!m) continue;
        if (d.when && !d.when(m, ctx)) continue;
        let side = lineSide;
        if (d.ship) { const s = rec.shipByLabel(d.ship(m)); if (s) side = s.side; }
        if (d.aggregate) {
          const key = d.kind + '|' + d.aggregate.key(ctx);
          let st = agg.get(key);
          if (!st) { st = { beat: i, sum: 0, entry: null }; agg.set(key, st); }
          st.sum += d.aggregate.amount(m);
          if (st.sum >= d.aggregate.threshold) {
            if (!st.entry) {
              st.entry = { beat: st.beat, turn: this.turn[st.beat], kind: d.kind, kindFi: d.fi, label: '', side: lineSide };
              out.push(st.entry);
            }
            st.entry.label = d.label(m, ctx, st.sum);
          }
          continue;
        }
        out.push({ beat: i, turn: this.turn[i], kind: d.kind, kindFi: d.fi, label: d.label(m, ctx), side });
      }
    }
    out.sort((a, b) => a.beat - b.beat);
    this._bookmarks = out;
    return out.map(b => Object.assign({}, b));
  }

  /** Lokista laskettu yhteenveto. */
  summary() {
    if (this._summary) return JSON.parse(JSON.stringify(this._summary));
    const zero = () => ({ A: 0, B: 0 });
    const s = {
      id: this.spec.id || null, title: this.spec.title || null, seed: this.spec.seed,
      sides: { A: this.sides.A.name, B: this.sides.B.name },
      winner: this.result ? this.result.winner : null,
      vp: this.result ? { A: this.result.A, B: this.result.B } : null,
      destroyedPoints: { A: this.ptsA[this.beats - 1], B: this.ptsB[this.beats - 1] },
      survivors: this.result ? this.result.survivors : null,
      turns: this.result ? this.result.turns : this.turn[this.beats - 1],
      turnLimitHit: !!(this.result && this.result.approximations && this.result.approximations.turn_limit_hit),
      beats: this.beats,
      launches: zero(), launchedSquadrons: zero(), torpedoSalvos: zero(),
      wavesShotDown: zero(), capIntercepts: zero(),
      // CAP:n tuhoamat torpedosalvot (Rulebook s. 82) ja CAP:sta irtautumiset (s. 82)
      capTorpedoIntercepts: zero(), capReleases: zero(),
      hitAndRun: { tried: zero(), hit: zero() },
      assaultBoatRuns: zero(), contactAttacks: zero(),
      boardings: 0, boardingRounds: 0, braces: zero(), braceFails: zero(),
      synapseFails: zero(), crippled: zero(), capitalsLost: zero(), disengaged: zero(),
      novaShots: zero(),
      bookmarks: {}
    };
    const sideOf = (i) => { const c = this.lineCls[i]; return (c === 'A' || c === 'B') ? c : [null, 'A', 'B'][this.active[i]]; };
    const actv = (i) => [null, 'A', 'B'][this.active[i]];
    for (let i = 0; i < this.beats; i++) {
      const t = this.lineText[i];
      if (!t) continue;
      let m;
      if ((m = /^✈ .+? laukaisee (\d+) laivuetta/.exec(t))) { const sd = sideOf(i); if (sd) { s.launches[sd]++; s.launchedSquadrons[sd] += +m[1]; } }
      else if (/^🚀 .+? laukaisee torpedosalvon/.test(t)) { const sd = sideOf(i); if (sd) s.torpedoSalvos[sd]++; }
      else if (/ampui attack craft -aaltoa .*koko aalto/.test(t)) { const sd = sideOf(i); if (sd) s.wavesShotDown[sd]++; }
      else if ((m = /^🛡 Combat Air Patrol torjui (\d+) laivuetta/.exec(t))) { const sd = sideOf(i); if (sd) s.capIntercepts[sd] += +m[1]; }
      else if (/^🛡 Combat Air Patrol tuhosi (?:boarding-)?torpedosalvon/.test(t)) { const sd = sideOf(i); if (sd) s.capTorpedoIntercepts[sd]++; }
      else if (/^🛡 \d+ CAP-laivuetta irtautuu/.test(t)) { const sd = sideOf(i); if (sd) s.capReleases[sd]++; }
      else if (/^ {2}Hit-and-run \(/.test(t)) {
        const sd = actv(i);      // iskijä on vuorossa oleva puoli (ordnance/liike/loppuvaihe)
        if (sd) { s.hitAndRun.tried[sd]++; if (/ osui/.test(t)) s.hitAndRun.hit[sd]++; }
      }
      else if (/^ {2}✦ .+ torjui hit-and-run/.test(t) || /^ {2}⛨ Brace torjui hit-and-run/.test(t)) {
        const sd = actv(i); if (sd) s.hitAndRun.tried[sd]++;
      }
      else if (/^Rynnäkköveneet \(/.test(t)) { const sd = actv(i); if (sd) s.assaultBoatRuns[sd]++; }
      else if (/^(?:🦴|🪱) .+? iskee /.test(t)) { const sd = sideOf(i); if (sd) s.contactAttacks[sd]++; }
      else if (/^⚔ BOARDING ACTION:/.test(t)) { s.boardings++; s.boardingRounds++; }
      else if (/^⚔ Boarding jatkuu:/.test(t)) s.boardingRounds++;
      else if (/^⛨ .+? — Brace for Impact!/.test(t)) { const sd = sideOf(i); if (sd) s.braces[sd]++; }
      else if (/yritti braceata mutta epäonnistui/.test(t)) { const sd = actv(i) ? (actv(i) === 'A' ? 'B' : 'A') : null; if (sd) s.braceFails[sd]++; }
      else if (/^🧠 .+? — synaptic control epäonnistui/.test(t)) { const sd = actv(i); if (sd) s.synapseFails[sd]++; }
      else if (/ lataa NOVA CANNONIN/.test(t)) { const sd = sideOf(i); if (sd) s.novaShots[sd]++; }
    }
    for (const b of this.bookmarks()) {
      s.bookmarks[b.kind] = (s.bookmarks[b.kind] || 0) + 1;
      if (b.kind === 'crippled' && b.side) s.crippled[b.side]++;
      if (b.kind === 'tuho' && b.side) s.capitalsLost[b.side]++;
      if (b.kind === 'irtautui' && b.side) s.disengaged[b.side]++;
    }
    this._summary = s;
    return JSON.parse(JSON.stringify(s));
  }

  /** Tallenteen typed array -datan koko tavuina (+ lokitekstien arvio 2 t/merkki). */
  memoryBytes() {
    let n = 0;
    const add = (a) => { if (a && a.byteLength) n += a.byteLength; };
    for (const k of Object.keys(this.S)) add(this.S[k]);
    for (const a of [this.turn, this.phase, this.active, this.vpA, this.vpB, this.ptsA, this.ptsB,
      this.aliveA, this.aliveB, this.ordStart, this.ordData, this.blastOff, this.blastLen, this.blastData,
      this.fxStart, this.fxData]) add(a);
    for (const t of this.lineText) n += 2 * (t ? t.length : 0) + 16;
    return n;
  }
}

/* ============================================================ Recorder */

class Recorder {
  constructor(spec) {
    const E = root.BFGEngine;
    if (!E || !E.Game) throw new Error('BFGTallennin: moottori (BFGEngine) ei ole ladattu');
    this.spec = { id: spec.id, title: spec.title, seed: spec.seed, rosters: spec.rosters || null, opts: spec.opts || {} };
    /* spec.neural = { A: true, B: true }: neuroverkko (window.BFGRL, js/rl_policy.generated.js) ohjaa puolia. Koukut
       kytketään vain tämän pelin viipaleiden ajaksi (step), joten muut tallenteet ja sivun pelit pysyvät ennallaan. */
    this.neural = spec.neural || null;
    if (this.neural) this.spec.neural = this.neural;
    this.opts = buildOpts(spec);
    const t0 = now();
    this.hooks(true);
    const g = new E.Game(spec.seed, Object.assign({}, this.opts, { headless: true }));
    this.hooks(false);
    this.g = g;
    const B = root.BFG;
    this.table = { w: g.tableSize.w, h: g.tableSize.h, zone: g.tableSize.zone };

    /* Koukut: lokirivi ja efektit beatille. Kumpikaan ei kuluta noppaa. */
    this.pendingLines = [];
    this.pendingFx = [];
    const origLog = g.log;
    const self = this;
    g.log = function (text, cls) { const e = origLog.call(g, text, cls); self.pendingLines.push(e); return e; };
    g.effect = function (o) { self.pendingFx.push(o); };

    const sv = (side) => {
      const v = (B && B.sideView) ? B.sideView(side) : {};
      return {
        faction: g.factionOf[side], name: g.sideName(side), short: g.sideShort(side),
        color: v.color || (side === 'A' ? '#5aa9e6' : '#e0605a'), color2: v.color2 || null,
        points: g.fleetPoints[side]
      };
    };
    this.sides = { A: sv('A'), B: sv('B') };

    this.ships = g.ships.map((s, i) => ({
      i, key: s.key, name: s.name, short: s.short, label: s.label(), side: s.fleet, faction: s.faction,
      type: s.profile.type, size: SIZE_OF_TYPE[s.profile.type] != null ? SIZE_OF_TYPE[s.profile.type] : 1,
      hitsMax: s.hitsMax, shieldsMax: s.shieldsMax || 0, turretsMax: s.turretsMax || 0,
      spores: !!(s.rules && s.rules.spores),
      points: s.points || 0, zeroVP: !!s.zeroVP,
      hive: !!s.profile.hive,
      carrier: (s.profile.weapons || []).some(w => w.type === 'bay')
    }));
    this.n = g.ships.length;
    this.terrain = (g.terrain || []).map(t => ({ type: t.type, name: t.name, x: t.x, y: t.y, rx: t.rx || t.r || 0, ry: t.ry || t.r || 0, angle: t.angle || 0 }));

    const n = this.n;
    const cap = 2048;
    this.S = {
      x: new Grow(Int16Array, cap * n), y: new Grow(Int16Array, cap * n), h: new Grow(Int16Array, cap * n),
      hits: new Grow(Uint8Array, cap * n), flags: new Grow(Uint8Array, cap * n), order: new Grow(Uint8Array, cap * n),
      shield: new Grow(Uint8Array, cap * n), turret: new Grow(Uint8Array, cap * n)
    };
    this.turn = new Grow(Uint8Array, cap); this.phase = new Grow(Uint8Array, cap); this.active = new Grow(Uint8Array, cap);
    this.vpA = new Grow(Int32Array, cap); this.vpB = new Grow(Int32Array, cap);
    this.ptsA = new Grow(Int32Array, cap); this.ptsB = new Grow(Int32Array, cap);
    this.aliveA = new Grow(Uint8Array, cap); this.aliveB = new Grow(Uint8Array, cap);
    this.ordStart = new Grow(Uint32Array, cap); this.ordStart.push(0);
    this.ordData = new Grow(Int16Array, cap * 4);
    this.blastOff = new Grow(Uint32Array, cap); this.blastLen = new Grow(Uint16Array, cap);
    this.blastData = new Grow(Int16Array, cap);
    this.fxStart = new Grow(Uint32Array, cap); this.fxStart.push(0);
    this.fxData = new Grow(Int16Array, cap);
    this.lineText = []; this.lineCls = []; this.turnStarts = [];
    this.phaseNames = PHASE_NAMES.slice();
    this.ordIds = new Map(); this.ordNext = 1;
    this.prevBlast = null;   // { off, len, xs: Int16 x,y pairs }
    this.anomalies = { multiLineBeats: 0, silentBeats: 0 };
    this.beats = 0;
    this.it = g.play();
    this.done = false;
    this.elapsed = now() - t0;
  }

  phaseCode(name) {
    let i = this.phaseNames.indexOf(name);
    if (i < 0) { this.phaseNames.push(name); i = this.phaseNames.length - 1; }
    return i;
  }

  capture() {
    const g = this.g, n = this.n, S = this.S;
    const beat = this.beats;

    // lokirivi (normaalissa pelissä täsmälleen yksi per beat)
    const lines = this.pendingLines; this.pendingLines = [];
    if (lines.length === 1) { this.lineText.push(lines[0].text); this.lineCls.push(lines[0].cls || ''); }
    else if (!lines.length) { this.anomalies.silentBeats++; this.lineText.push(''); this.lineCls.push('boundary'); }
    else {
      this.anomalies.multiLineBeats++;
      this.lineText.push(lines.map(l => l.text).join(' / '));
      this.lineCls.push(lines[lines.length - 1].cls || '');
    }
    if (lines.length && lines[lines.length - 1].cls === 'turnhead') this.turnStarts.push(beat);

    // alukset
    for (const k in S) S[k].ensure(n);
    let aliveA = 0, aliveB = 0;
    for (let k = 0; k < n; k++) {
      const s = g.ships[k];
      S.x.push(q10(s.x)); S.y.push(q10(s.y)); S.h.push(qDeg(s.heading || 0));
      S.hits.push(Math.max(0, Math.min(255, Math.round(s.hits))));
      let fl = 0;
      const alive = s.alive;
      if (alive) { fl |= F.ALIVE; if (s.fleet === 'A') aliveA++; else aliveB++; }
      if (s.hulk) fl |= F.HULK;
      if (s.dead) fl |= F.DEAD;
      if (s.disengaged) fl |= F.DISENGAGED;
      if (s.crippled) fl |= F.CRIPPLED;
      if (s.orders === 'brace') fl |= F.BRACE;
      if (s.grappledWith) fl |= F.GRAPPLED;
      if (s.blazing) fl |= F.BLAZING;
      S.flags.push(fl);
      S.order.push(ORDER_CODES[s.orders] || 0);
      S.shield.push(alive ? Math.max(0, Math.min(255, s.shields())) : 0);
      S.turret.push(alive ? Math.max(0, Math.min(255, s.turrets())) : 0);
    }

    // skalaarit
    this.turn.push(Math.max(0, Math.min(255, g.turn | 0)));
    this.phase.push(this.phaseCode(g.phaseName));
    this.active.push(sideCode(g.activeFleet));
    this.vpA.push(g.vp.A | 0); this.vpB.push(g.vp.B | 0);
    const pts = destroyedPoints(g);
    this.ptsA.push(pts[0]); this.ptsB.push(pts[1]);
    this.aliveA.push(aliveA); this.aliveB.push(aliveB);

    // ordnance
    const od = this.ordData;
    od.ensure(g.ord.length * ORD_STRIDE);
    for (const o of g.ord) {
      let id = this.ordIds.get(o);
      if (!id) { id = this.ordNext++; this.ordIds.set(o, id); }
      const craft = o.kind === 'craft';
      let roles = 0, count, mission;
      if (craft) {
        count = o.markers ? o.markers.length : 0;
        const CR = (root.BFG && root.BFG.CRAFT) || {};
        for (const mk of (o.markers || [])) {
          const c = CR[mk.craft] || {};
          if (c.role === 'fighter' || c.role === 'both' || c.fighter) roles |= 1;
          if (c.role === 'bomber' || c.role === 'both') roles |= 2;
          if (c.role === 'assault' || c.role === 'impaler') roles |= 4;   // Impaler = rynnäkkömoduuli (E5)
        }
        mission = ORD_MISSION[o.mission] || 0;
      } else {
        count = o.str || 0;
        mission = o.boarding ? 3 : 0;
      }
      od.a[od.n++] = id; od.a[od.n++] = craft ? 1 : 0; od.a[od.n++] = sideCode(o.fleet);
      od.a[od.n++] = q10(o.x); od.a[od.n++] = q10(o.y);
      od.a[od.n++] = craft ? 0 : qDeg(o.heading || 0);
      od.a[od.n++] = Math.min(32767, count | 0); od.a[od.n++] = mission; od.a[od.n++] = roles;
    }
    this.ordStart.push(od.n);

    // blast markerit — jos ennallaan, viitataan edelliseen pätkään
    const bl = g.blast;
    let same = this.prevBlast && this.prevBlast.len === bl.length;
    if (same) {
      const d = this.blastData.a, o0 = this.prevBlast.off;
      for (let k = 0; k < bl.length; k++) {
        if (d[o0 + 2 * k] !== q10(bl[k].x) || d[o0 + 2 * k + 1] !== q10(bl[k].y)) { same = false; break; }
      }
    }
    if (same) {
      this.blastOff.push(this.prevBlast.off); this.blastLen.push(bl.length);
    } else {
      const off = this.blastData.n;
      this.blastData.ensure(bl.length * 2);
      for (const b of bl) { this.blastData.a[this.blastData.n++] = q10(b.x); this.blastData.a[this.blastData.n++] = q10(b.y); }
      this.blastOff.push(off); this.blastLen.push(bl.length);
      this.prevBlast = { off, len: bl.length };
    }

    // efektit jotka syntyivät ennen tätä yieldiä
    const fx = this.pendingFx; this.pendingFx = [];
    const fd = this.fxData;
    fd.ensure(fx.length * FX_STRIDE);
    for (const e of fx) {
      let type, x1, y1, x2, y2;
      if (e.type === 'beam') {
        type = e.kind === 'battery' ? FX_TYPES.battery : (e.kind === 'lance' ? FX_TYPES.lance : FX_TYPES.beam);
        x1 = e.x1; y1 = e.y1; x2 = e.x2; y2 = e.y2;
      } else {
        type = e.type === 'boom' ? (e.small ? FX_TYPES.boomSmall : FX_TYPES.boom)
          : (e.type === 'ram' ? FX_TYPES.ram : (e.type === 'nova' ? FX_TYPES.nova : FX_TYPES.boom));
        x1 = x2 = e.x || 0; y1 = y2 = e.y || 0;
      }
      fd.a[fd.n++] = type; fd.a[fd.n++] = sideCode(e.fleet);
      fd.a[fd.n++] = q10(x1); fd.a[fd.n++] = q10(y1); fd.a[fd.n++] = q10(x2); fd.a[fd.n++] = q10(y2);
    }
    this.fxStart.push(fd.n);

    this.beats++;
  }

  /** Ajaa enintään budgetMs millisekuntia (Infinity = loppuun). Palauttaa true kun valmis. */
  hooks(on) {
    if (!this.neural) return;
    const RL = root.BFGRL;
    if (!RL) throw new Error('BFGTallennin: spec.neural vaatii neuroverkkopaketin (BFGRL)');
    RL.configure(on ? this.neural : null);
  }

  step(budgetMs) {
    if (this.done) return true;
    this.hooks(true);
    try { return this.stepInner(budgetMs); } finally { this.hooks(false); }
  }

  stepInner(budgetMs) {
    const t0 = now();
    const B = root.BFG;
    /* TABLE on jaettu muuttuva olio; jos sivulla on muita pelejä, palautetaan
       tämän pelin pöytä ennen jokaista viipaletta. */
    if (B && B.setTable && B.TABLE && (B.TABLE.w !== this.table.w || B.TABLE.h !== this.table.h)) {
      B.setTable(this.table.w, this.table.h, this.table.zone);
    }
    let guard = 0;
    for (;;) {
      const r = this.it.next();
      if (r.done) { this.done = true; break; }
      this.capture();
      if (++guard >= 64) { guard = 0; if (now() - t0 >= budgetMs) break; }
      if (this.beats > 400000) throw new Error('BFGTallennin: liikaa beatteja');
    }
    this.elapsed += now() - t0;
    return this.done;
  }

  progress() {
    const g = this.g;
    if (this.done) return { beats: this.beats, turn: g.turn, pct: 100 };
    const max = g.maxTurns || 8;
    const half = g.activeFleet && g.firstFleet && g.activeFleet !== g.firstFleet ? 0.5 : 0;
    const pct = Math.max(0, Math.min(99, Math.floor(100 * (Math.max(0, g.turn - 1) + half) / max)));
    return { beats: this.beats, turn: g.turn, pct };
  }

  finish() {
    const r = new Recording();
    const g = this.g;
    r.version = 1;
    r.spec = { id: this.spec.id, title: this.spec.title, seed: this.spec.seed, rosters: this.spec.rosters, opts: this.spec.opts };
    r.opts = this.opts;
    r.table = this.table;
    r.sides = this.sides;
    r.ships = this.ships;
    r.nShips = this.n;
    r.terrain = this.terrain;
    r.beats = this.beats;
    r.S = {};
    for (const k in this.S) r.S[k] = this.S[k].done();
    r.turn = this.turn.done(); r.phase = this.phase.done(); r.active = this.active.done();
    r.vpA = this.vpA.done(); r.vpB = this.vpB.done();
    r.ptsA = this.ptsA.done(); r.ptsB = this.ptsB.done();
    r.aliveA = this.aliveA.done(); r.aliveB = this.aliveB.done();
    r.ordStart = this.ordStart.done(); r.ordData = this.ordData.done();
    r.blastOff = this.blastOff.done(); r.blastLen = this.blastLen.done(); r.blastData = this.blastData.done();
    r.fxStart = this.fxStart.done(); r.fxData = this.fxData.done();
    r.lineText = this.lineText; r.lineCls = this.lineCls;
    r.turnStarts = this.turnStarts;
    r.phaseNames = this.phaseNames;
    r.result = g.result ? JSON.parse(JSON.stringify(g.result)) : null;
    r.anomalies = this.anomalies;
    r.recordMs = Math.round(this.elapsed);
    r.bytes = r.memoryBytes();
    this.g = null; this.it = null;
    return r;
  }
}

/* ======================================================== julkinen API */

const cache = new Map();
let queue = Promise.resolve();

/* Selain: anna UI:n hengittää viipaleiden välissä. MessageChannel ei
   kärsi setTimeoutin 4 ms:n sisäkkäisyysrajasta. */
let channel = null;
const waiting = [];
function yieldToUI() {
  /* Kanava luodaan vasta tarvittaessa: Nodessa avoin portti pitäisi
     prosessin hengissä (recordSync ei koskaan luo sitä). */
  if (!channel && typeof MessageChannel !== 'undefined' && typeof window !== 'undefined' && window.document) {
    channel = new MessageChannel();
    channel.port1.onmessage = () => { const f = waiting.shift(); if (f) f(); };
  }
  if (channel) return new Promise(res => { waiting.push(res); channel.port2.postMessage(0); });
  return new Promise(res => setTimeout(res, 0));
}

function recordSync(spec) {
  const rc = new Recorder(spec);
  rc.step(Infinity);
  return rc.finish();
}

/** Selain: aikaviipaloitu tallennus. Tallennukset jonotetaan yksi kerrallaan
    (moottorin TABLE ja SIDE_VIEW ovat globaaleja), ja valmis tallenne
    välimuistitetaan spec.id:llä. */
function record(spec, options) {
  options = options || {};
  const key = specKey(spec);
  const hit = cache.get(key);
  if (hit) {
    if (hit.done && options.onProgress) options.onProgress({ beats: hit.done.beats, pct: 100 });
    else if (options.onProgress) hit.listeners.push(options.onProgress);
    return hit.promise;
  }
  const entry = { promise: null, done: null, listeners: options.onProgress ? [options.onProgress] : [] };
  const slice = Math.max(4, options.sliceMs || 25);
  const run = async () => {
    const rc = new Recorder(spec);
    for (;;) {
      const fin = rc.step(slice);
      const p = rc.progress();
      for (const f of entry.listeners) { try { f(p); } catch (e) { /* kuuntelijan virhe ei kaada tallennusta */ } }
      if (fin) break;
      await yieldToUI();
    }
    const rec = rc.finish();
    entry.done = rec;
    return rec;
  };
  entry.promise = queue.then(run);
  queue = entry.promise.catch(() => {});
  entry.promise.catch(() => cache.delete(key));
  cache.set(key, entry);
  return entry.promise;
}

function cached(spec) { const e = cache.get(specKey(spec)); return e && e.done ? e.done : null; }

const api = {
  version: 1,
  record, recordSync, cached, specKey, buildOpts,
  Recorder, Recording,
  DETECTORS, KIND_FI, KIND_EN, PHASE_NAMES, ORDER_KEYS, FLAGS: F, ORD_STRIDE, FX_STRIDE, FX_TYPES,
  clearCache: () => cache.clear()
};
root.BFGTallennin = api;
if (typeof module === 'object' && module && module.exports) module.exports = api;

})(typeof window !== 'undefined' ? window : globalThis);
