'use strict';

/**
 * Satunnainen LAILLINEN laivastolista annetulle fleet builderin listalle ja
 * pisterajalle. Tuottaa saman määrittelymuodon jota tools/import_fleet.js syö
 * (kanoniset intentit), joten generoitu lista kulkee saman laillisuusportin ja
 * profiilimuunnoksen läpi kuin käsin kirjoitettu.
 *
 *   node tools/gen_fleet.js --list <lista|faktio> [--limit 1200] [--seed 1] [--n 1]
 *                           [--archetype carrier|lance|torpedo|brawler30|escort|maxhp|capital]
 *                           [--out määrittelyt.json] [--builds] [--compact] [--quiet]
 *   node tools/gen_fleet.js --all [--archetype a,b,…] [--n 2] [--seed 1] [--out …] [--builds]
 *
 *   Esimerkki (tämä tuotti tutkimus/listat/satunnaiset_1200.*):
 *     node tools/gen_fleet.js --all --n 1 --seed 1 --archetype mix,carrier,lance,torpedo,brawler30,escort,maxhp,capital
 *                             --out tutkimus/listat/satunnaiset_1200.json --builds --compact
 *
 *   --list       builderin listan nimi tai sen yksiselitteinen osa, tai faktioavain
 *                (imperial|spacemarines|admech|chaos|ork|eldar|darkeldar|necron|tau|tyranid =
 *                own rosterin lista, fleet_lib.OWN_LISTS)
 *   --all        kaikki kymmenen own faktiota
 *   --archetype  painotus (pilkulla useita: jokaiselle oma lista); oletus "mix" = ei painotusta
 *   --n          listoja per (lista, arkkityyppi); siemenet seed, seed+1, …
 *   --min-fill   täyttöraja (oletus 0.9): alle raja × pisteraja jäänyt laillinen lista pidetään
 *                varalla ja yritetään uudelleen; paras palautetaan
 *   --out        kirjoittaa { fleets: [...] } JSON:n (import_fleet.js:n syöte)
 *   --builds     ajaa myös import_fleet:n ja kirjoittaa <out>.builds.js (--compact: ilman näyttötekstejä)
 *
 * Mitattu (5.10.2026): 10 faktiota × 8 arkkityyppiä × 5 siementä = 400 listaa: 400/400 laillista
 * (uudelleen tarkistettu verdictillä), kaikki >= 1080 p, faktiokeskiarvot 1153–1195 p, 70 s
 * yhteensä (~0,17 s/lista; Tyranid 1–4 s, koska resolveFleet on 50 ms/kutsu). 160 listan otos
 * pelattu moottorilla kaatumatta. Arkkityyppien vaikutus (160 listaa, keskiarvo per lista):
 * carrier 9,3 laivuetta hangaareja (mix 3,0), lance 16 lanssivahvuutta (mix 8), torpedo 21
 * torpedovahvuutta (mix 12), brawler30 86 % tykistöstä <= 30 cm (mix 75 %), escort 93 %
 * escortteja (mix 82 %), capital 53 %, maxhp 38 hittiä (mix 34).
 *
 * Moduulina:  const G = require('./gen_fleet');
 *             const r = G.generate('Tyranids — Hive Fleet', 1200, 42, { archetype: 'carrier' });
 *             // r = { ok, def: {id, list, limit, units:[intent…], …}, points, attempts, ms, log }
 *             // optiot: archetype, minFill (0.9), force [{re, count:[min,max]}], keep [intentit], maxAttempts (8), maxMisses (10), id
 *
 * ALGORITMI (R7 3.1–3.4; prototyyppi tutkimus/kokeilut/06_generaattori.js):
 * rakentava kasvu, jota fleet builderin validaattori portittaa. Jokainen lisäys
 * ajetaan resolveFleet:n läpi; hyväksytään jos pisteet <= raja, ei uusia
 * yksikköissueita, ei uusia "kovia" rikkeitä (sääntö jonka kind ei ole alaraja),
 * ei uusia fleet_lib.manualChecks-rikkeitä eikä uusia muuntamattomia aserivejä.
 * Alarajat (min_ratio, mandatory_at, requires, squadron, allowed_at, tiers)
 * täydentyvät kasvaessa; lopuksi korjaus listan säännön metadatan osioista ja
 * täyttö. Lopputuomio on fleet_lib.verdict — generaattori ei sisällä listasääntöjä.
 *
 * MITÄ GENERAATTORI EI VALITSE (tutkimus hakee buildeja joita moottori pelaa):
 *   * proosaoptiot ja -päivitykset joilla ei ole koneluettavaa vaikutusta eikä
 *     moottorin lukemaa käsinkirjoitettua vaikutusta (fleet_lib.HANDLED); poikkeus:
 *     builderin pakolliset/oletusrivit (esim. Warmasterin Mark of Khorne)
 *   * rivit/optiot jotka tuottavat aseen jota moottori ei tunne (orbital mines ym.),
 *     ellei sama ase ole jo aluksen perusprofiilissa (esim. Tau gravitic launcher)
 *   * reservit, liittolaiset ja listan sivukomentajat (Veteran Captain, Chaos Lord,
 *     Inquisitor): vain listan pääkomentajaosio
 *
 * DETERMINISMI: oma mulberry32 (sama kaava kuin js/rules.js makeRng), EI Math.randomia,
 * ei kelloa; oma virta eikä BFG.Dice (invariantti 2). Sama siemen + sama bfg_data.json
 * = sama lista (katalogin sha1 tallennetaan tulokseen; builderin päivitys muuttaa listoja).
 */

const fs = require('fs');
const path = require('path');
const FL = require('./fleet_lib');

const VERSION = 1;

/* Kello: Nodessa process.hrtime, selaimessa performance.now (selainpaketti). */
const nowMs = () => (typeof process !== 'undefined' && process.hrtime && process.hrtime.bigint)
  ? Number(process.hrtime.bigint()) / 1e6 : (typeof performance !== 'undefined' ? performance.now() : Date.now());

/* mulberry32 — identtinen js/rules.js makeRng:n kanssa */
function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function rng(seed) {
  const r = makeRng(seed);
  const G = {
    r,
    int: (a, b) => a + Math.floor(r() * (b - a + 1)),
    pick: arr => arr[Math.floor(r() * arr.length)],
    chance: p => r() < p,
    weighted: (arr, wf) => {
      const ws = arr.map(x => Math.max(0, wf(x)));
      const tot = ws.reduce((a, b) => a + b, 0);
      if (!(tot > 0)) return arr[Math.floor(r() * arr.length)];
      let u = r() * tot;
      for (let i = 0; i < arr.length; i++) { u -= ws[i]; if (u < 0) return arr[i]; }
      return arr[arr.length - 1];
    },
  };
  return G;
}

/* ================================================================ ARKKITYYPIT
   row(f): painon lisäys rivin aluspohjan ominaisuuksista (per 100 p, f.k = hinta/100);
   opt / optAvoid: option tai päivityksen tekstiin osuva suosittu / vältetty regex;
   capShare: osuus kasvuaskeleista joissa haetaan capitalia (muuten escortia). */
const ARCHETYPES = {
  mix: {},
  carrier: { row: f => 2.5 * f.bays / f.k, opt: /launch bay|\bbays\b|attack craft|squadrons? of/i, capShare: [0.55, 0.85] },
  lance: { row: f => 2.5 * f.lance / f.k, opt: /lance|bio-plasma/i, optAvoid: /launch bay/i },
  torpedo: { row: f => 0.8 * f.torp / f.k, opt: /torpedo/i, optAvoid: /launch bay/i },
  brawler30: { row: f => (1.5 * f.short - 1.5 * f.long) / f.k + 2 * f.contact, opt: /tentacle|claw|pyro|bio-plasma|boarding|power ram|\b30 ?cm/i, optAvoid: /launch bay|nova|60 ?cm|45 ?cm/i },
  escort: { row: f => (f.escort ? 3 : -0.8), capShare: [0.03, 0.15] },
  maxhp: { row: f => 4 * f.hits / f.k, opt: /shield|\bhits?\b|carapace|armou?r|turret|spore/i, capShare: [0.6, 0.9] },
  capital: { row: f => (f.escort ? -0.8 : 1.5), capShare: [0.8, 0.97] },
};

/** Rivikohtaiset hakuvihjeet (eivät ole sääntöjä: portti päättää laillisuuden). */
const LIST_HINTS = {
  /* R7 3.3: ilman hive shipiä pakottamista vain 4/6 laillista; 1–2 hive shipiä -> 7/8. */
  'Tyranids — Hive Fleet': { force: [{ re: '^Hive ship', count: [1, 2] }, { re: '^Escort drone', count: [1, 1] }] },
};

const LOWER = new Set(['min_ratio', 'mandatory_at', 'requires', 'squadron', 'allowed_at', 'tiers']);
const BASIC_FIELDS = new Set(['shields', 'turrets', 'hits', 'speed', 'ldFixed']);
const REQUIRED_GROUP = /_(prow|thorax|keel|weapon|arm)$/;

/* ------------------------------------------------------------ listan analyysi */
const _an = new WeakMap();
function analyse(L) {
  if (_an.has(L)) return _an.get(L);
  const { catalog } = FL.builder();
  const H = FL.helpers();
  const rows = [], cmds = [];
  L.secs.forEach((sec, si) => sec.ents.forEach((en, ei) => {
    if (en.k === 'unit' && (sec.ct === 'type' || sec.ct === 'own') && en.r != null && catalog.ships[String(en.r)]) rows.push({ si, ei, en, sec });
    if (en.k === 'cmd') cmds.push({ si, ei, en, sec });
  }));
  const rules = [];
  L.secs.forEach((sec, si) => (sec.rules || []).forEach(r => {
    let lab = r.label || sec.t; if (r.interp) lab += ' (open interpretation ' + r.interp.id + ')';
    rules.push({ lab, r, si });
  }));
  const mandatory = rules.find(x => x.r.kind === 'mandatory_at' && L.secs[x.si].ents.some(e => e.k === 'cmd')) || null;
  const firstCmdSi = cmds.length ? cmds[0].si : -1;
  const primaryCmds = cmds.filter(c => c.si === (mandatory ? mandatory.si : firstCmdSi));
  /* aluspohjan ominaisuudet arkkityyppipainoille (potentiaali: kaikki aserivit) */
  for (const row of rows) {
    const sh = catalog.ships[String(row.en.r)];
    const f = { bays: 0, lance: 0, battery: 0, torp: 0, contact: 0, short: 0, long: 0, hits: H.num(sh.hp, 1),
      escort: /escort/i.test(sh.ty || ''), price: row.en.p != null ? row.en.p : (sh.bp || 50) };
    for (const a of sh.aw || []) {
      const type = H.classify(a[0]), rg = H.parseRange(a[1]), st = H.parseStrength(a[2]);
      const n = st.n != null ? st.n : st.squadrons != null ? st.squadrons : st.dice ? st.dice.n * (st.dice.d + 1) / 2 + st.dice.plus : 0;
      if (type === 'bay') f.bays += n;
      else if (type === 'lance') f.lance += n;
      else if (type === 'torpedo') f.torp += n;
      else if (type === 'contact') f.contact += 1;
      else if (type === 'battery' || type === 'bombardment') f.battery += n;
      if ((type === 'battery' || type === 'lance') && rg.max) { if (rg.max <= 30) f.short += n; if (rg.max >= 45) f.long += n; }
    }
    f.k = Math.max(0.2, f.price / 100);
    row.f = f;
  }
  const A = { rows, cmds, primaryCmds, rules, mandatory, kinds: new Map() };
  _an.set(L, A);
  return A;
}

/* ============================================================ GENEROINTI */

function generate(listName, limit, seed, o) {
  o = o || {};
  const t0 = nowMs();
  const { DOMAIN, catalog, catalogSha } = FL.builder();
  const L = FL.list(listName);
  const A = analyse(L);
  const arch = ARCHETYPES[o.archetype || 'mix'];
  if (!arch) throw new Error('tuntematon arkkityyppi: ' + o.archetype + ' (' + Object.keys(ARCHETYPES).join(', ') + ')');
  const G = rng(seed);
  const capR = arch.capShare || [0.35, 0.8];
  const style = {
    capShare: +(capR[0] + (capR[1] - capR[0]) * G.r()).toFixed(4),
    optP: +(0.25 + 0.6 * G.r()).toFixed(4),
    upP: +(0.2 + 0.6 * G.r()).toFixed(4),
  };
  const ctx = { list: L, host: L };
  const upIdx = FL.upIndex(L);
  const log = [];
  let attempts = 0, repairs = 0;

  const isEscort = row => row.f.escort;
  const rowWeight = row => (arch.row ? Math.min(12, Math.max(0.1, 1 + arch.row(row.f))) : 1);
  const priceOf = it => DOMAIN.pointsOf(DOMAIN.selectionOf(it, ctx, catalog));
  const textScore = t => (arch.opt && arch.opt.test(t) ? 1 : 0) - (arch.optAvoid && arch.optAvoid.test(t) ? 1 : 0);
  const liveHandled = (on, label) => {
    const h = FL.handledFor(on, label);
    return !!h && h.fields.every(f => BASIC_FIELDS.has(f) || f === 'sepulchre' || FL.engineReads(f));
  };

  const baseIntent = (row, n) => {
    const it = {
      schemaVersion: 2, entry: { list: L.nm, section: row.sec.t, label: row.en.l },
      ref: row.en.r == null ? null : String(row.en.r), hull: row.en.hc ? String(row.en.r) : null,
      hulls: n || 1, name: '', note: '', adjust: 0,
      custom: row.en.p == null && !row.en.hc && row.en.k !== 'cmd' ? 0 : null, members: [], options: {}, upgrades: {},
    };
    if (row.en.hc) {
      const pg = G.pick(row.en.hulls);
      Object.assign(it, DOMAIN.transition(it, { type: 'hull', ref: String(pg) }, { list: L }, catalog).intent);
    }
    const sel = DOMAIN.selectionOf(it, ctx, catalog);
    for (const k of DOMAIN.requiredUpgradeKeys(sel).concat(DOMAIN.defaultUpgradeKeys(sel))) {
      const q = k.split(':'); const s = L.secs[+q[0]];
      it.upgrades[DOMAIN.upgradeId(L.nm, s.t, s.ents[+q[1]].l)] = 'take';
    }
    return it;
  };
  const valid = it => DOMAIN.validateIntent(it, { list: L }, catalog).length === 0;
  const tryOption = (cur, op) => {
    const tr = DOMAIN.transition(cur, { type: 'option', id: op.id, state: 'take' }, { list: L }, catalog);
    return valid(tr.intent) ? tr.intent : null;
  };
  /* optiot: ryhmästä enintään gmax (painotettu), ryhmättömät itsenäisesti; proosa pois.
     minimal = vain pakolliselta näyttävät aseryhmät (REQUIRED_GROUP), halvin vaihtoehto. */
  const addOptions = (it, minimal) => {
    const sel = DOMAIN.selectionOf(it, ctx, catalog);
    const offered = DOMAIN.optionsOf(sel).filter(op => {
      if (op.forbidden || op.state === 'take') return false;
      const oe = FL.optionEntry(sel, op.id);
      return FL.optionHasEffect(oe) || liveHandled('ship', op.text || '');
    });
    let cur = it;
    const groups = new Map(), singles = [];
    for (const op of offered) {
      if (op.group) { if (!groups.has(op.group)) groups.set(op.group, []); groups.get(op.group).push(op); }
      else singles.push(op);
    }
    if (minimal) {
      for (const [g, ops] of groups) {
        if (!REQUIRED_GROUP.test(g)) continue;
        for (const op of ops.slice().sort((a, b) => a.cost - b.cost)) { const nx = tryOption(cur, op); if (nx) { cur = nx; break; } }
      }
      return cur;
    }
    for (const [g, ops] of groups) {
      const fav = ops.some(op => textScore(op.text || '') > 0);
      const p = REQUIRED_GROUP.test(g) ? 1 : (fav ? Math.max(style.optP, 0.9) : style.optP);
      if (!G.chance(p)) continue;
      const max = Math.max(1, ops[0].groupMax || 1);
      const left = ops.slice();
      for (let k = 0; k < max && left.length; k++) {
        const op = G.weighted(left, x => 1 + 4 * Math.max(0, textScore(x.text || '')) - 0.9 * Math.max(0, -textScore(x.text || '')));
        left.splice(left.indexOf(op), 1);
        const nx = tryOption(cur, op);
        if (nx) cur = nx;
        if (k + 1 < max && !G.chance(style.optP)) break;
      }
    }
    for (const op of singles) {
      const sc = textScore(op.text || '');
      const p = Math.min(0.95, style.optP * (sc > 0 ? 2.5 : 1) * (sc < 0 ? 0.2 : 1));
      if (!G.chance(p)) continue;
      const nx = tryOption(cur, op);
      if (nx) cur = nx;
    }
    return cur;
  };
  /* päivitykset: tarjotut (kohdennetut ja kohdentamattomat), ryhmästä enintään yksi */
  const addUpgrades = (it, isCmd, isEscortUnit) => {
    const ups = DOMAIN.upgradesOf(DOMAIN.selectionOf(it, ctx, catalog));
    const taken = {};
    for (const x of ups) if (x.state === 'take' && x.group) taken[x.group] = 1;
    for (const x of ups) {
      if (x.state === 'take' || x.required) continue;
      const ue = upIdx.get(x.id); const en = ue ? ue.en : null;
      if (!en) continue;
      const allowed = x.rerolls > 0 || /^Increase to Ld/i.test(x.label) || /Hive Mind Imperative/i.test(x.label) ||
        FL.upgradeHasEffect(en) || liveHandled(isCmd ? 'cmd' : 'ship', x.label);
      if (!allowed) continue;
      /* laivastotason re-roll/Imperative (esim. Hive Mind Influence) vain capitalille:
         escort-laivueen mukana se katoaisi ensimmäisen rungon mukana */
      if (isEscortUnit && x.owner !== 'own' && (x.rerolls > 0 || /Imperative/i.test(x.label))) continue;
      if (x.group && taken[x.group]) continue;
      const sc = textScore(x.label + ' ' + (x.description || ''));
      if (!G.chance(Math.min(0.95, style.upP * (sc > 0 ? 2 : 1) * (sc < 0 ? 0.3 : 1)))) continue;
      const trial = FL.clone(it); trial.upgrades[x.id] = 'take';
      if (valid(trial)) { it.upgrades[x.id] = 'take'; if (x.group) taken[x.group] = 1; }
    }
    return it;
  };
  const sqCache = new Map();
  const squadronOf = row => {
    const k = row.si + ':' + row.ei;
    if (!sqCache.has(k)) {
      const U = DOMAIN.resolveUnit(baseIntent(row, 1), ctx, catalog);
      sqCache.set(k, U && U.squadron ? { min: U.squadron.min, max: U.squadron.max } : null);
    }
    return sqCache.get(k);
  };
  /* Ehdokas + varaehdokkaat: [täysi, ilman valinnaisia päivityksiä, minimiaseistus]. */
  const makeUnit = (row, remaining) => {
    let n = 1;
    const min1 = addOptions(baseIntent(row, 1), true);
    const unit1 = priceOf(min1);
    if (!(unit1 > 0) || unit1 > remaining) return null;
    if (isEscort(row)) {
      const sq = squadronOf(row) || { min: 2, max: 6 };
      const hi = Math.min(sq.max, Math.floor(remaining / unit1));
      if (hi < sq.min) return null;
      n = G.int(sq.min, hi);
    }
    const opts = addOptions(baseIntent(row, n), false);
    const full = addUpgrades(FL.clone(opts), false, isEscort(row));
    const minimal = addOptions(baseIntent(row, n), true);
    const out = [];
    for (const it of [full, opts, minimal]) {
      if (priceOf(it) > remaining) continue;
      if (!out.some(x => JSON.stringify(x) === JSON.stringify(it))) out.push(it);
    }
    return out.length ? out : null;
  };
  /* Ensimmäinen portin läpäisevä varaehdokas. */
  const acceptAny = (units, cands, vPrev, row) => {
    for (const it of cands || []) { const v2 = accepts(units, it, vPrev, row); if (v2) return { it, v: v2 }; }
    return null;
  };

  /* aseiden muunnosvahti: uusi muuntumaton aserivi (esim. orbital mines) hylkää ehdokkaan */
  const baseGaps = new Map();
  const hardGaps = U => {
    try { return FL.shipProfile(U, FL.factionOfList(L)).gaps.filter(g => !g.soft).map(g => g.weapon + '|' + g.why); }
    catch (e) { return ['profiili: ' + e.message]; }
  };
  const newGaps = (U, row) => {
    if (!U || U.kind !== 'ship') return [];
    const k = U.ref;
    if (!baseGaps.has(k)) {
      const B = row ? DOMAIN.resolveUnit(baseIntent(row, 1), ctx, catalog) : null;
      baseGaps.set(k, new Set(B && B.kind === 'ship' ? hardGaps(B) : []));
    }
    const base = baseGaps.get(k);
    return hardGaps(U).filter(g => !base.has(g));
  };

  const kindsOf = lab => {
    if (!A.kinds.has(lab)) A.kinds.set(lab, A.rules.filter(x => lab.indexOf(x.lab) === 0).map(x => x.r.kind));
    return A.kinds.get(lab);
  };
  const hardFails = v => v.failed.filter(c => { const k = kindsOf(c.t); return !k.length || !k.every(x => LOWER.has(x)); }).map(c => c.t);
  const softFails = v => v.failed.filter(c => { const k = kindsOf(c.t); return k.length && k.every(x => LOWER.has(x)); });
  const accepts = (units, cand, vPrev, row) => {
    const v = FL.verdict(L, limit, units.concat([cand]));
    if (v.points > limit || v.unitIssues.length) return null;
    const prev = new Set(hardFails(vPrev));
    if (hardFails(v).some(t => !prev.has(t))) return null;
    const prevM = new Set(vPrev.manual.map(m => m.t));
    if (v.manual.some(m => !prevM.has(m.t))) return null;
    if (newGaps(v.F.units[v.F.units.length - 1], row).length) return null;
    return v;
  };
  const rowOfIntent = it => A.rows.find(r => L.secs[r.si].t === it.entry.section && r.en.l === it.entry.label) || null;

  const hints = Object.assign({}, LIST_HINTS[L.nm] || {});
  const force = (o.force || []).concat(hints.force || []);
  const minFill = o.minFill != null ? o.minFill : 0.9;
  let best = null;

  for (; attempts < (o.maxAttempts || 8); attempts++) {
    /* o.keep (K3-mutaatio): vanhempilistan yksikot sellaisenaan lahtoon; komentajan arvonta
       ohitetaan (keep sisaltaa oman komentajansa tai ei ollenkaan). Oletus [] = ennallaan. */
    const units = (o.keep || []).map(u => FL.clone(u));
    let v = FL.verdict(L, limit, units);
    /* 1. komentaja pääkomentajaosiosta: pakollinen kun raja >= mandatory_at, muuten 40 % */
    const needCmd = !!A.mandatory && limit >= (A.mandatory.r.points || 0);
    if (!o.keep && A.primaryCmds.length && (needCmd || G.chance(0.4))) {
      const c = G.pick(A.primaryCmds);
      const it = addUpgrades(baseIntent(c, 1), true);
      const v2 = accepts(units, it, v, null);
      if (v2) { units.push(it); v = v2; }
    }
    /* 1b. pakotetut rivit (listavihjeet + o.force) */
    for (const fo of force) {
      const re = new RegExp(fo.re, 'i');
      const row = A.rows.find(r => re.test(r.en.l));
      if (!row) continue;
      const cnt = Array.isArray(fo.count) ? G.int(fo.count[0], fo.count[1]) : (fo.count || 1);
      for (let k = 0; k < cnt; k++) {
        const cands = makeUnit(row, limit - v.points);
        if (!cands) break;
        const a = acceptAny(units, cands, v, row);
        if (a) { units.push(a.it); v = a.v; }
      }
    }
    /* 2. kasvu portin läpi */
    let misses = 0;
    while (misses < (o.maxMisses || 10)) {
      const remaining = limit - v.points;
      const wantCap = G.chance(style.capShare);
      const guess = r => (r.en.p == null ? 10 : r.en.p);
      let pool = A.rows.filter(r => isEscort(r) !== wantCap && guess(r) <= remaining);
      if (!pool.length) pool = A.rows.filter(r => guess(r) <= remaining);
      if (!pool.length) break;
      const row = G.weighted(pool, rowWeight);
      const cands = makeUnit(row, remaining);
      if (!cands) { misses++; continue; }
      const a = acceptAny(units, cands, v, row);
      if (a) { units.push(a.it); v = a.v; misses = 0; } else misses++;
    }
    /* 3. alarajat: lisää rivi osioista joihin rikkoutuneen säännön metadata viittaa */
    let rep = 0;
    while ((softFails(v).length || v.manual.length) && rep < 16) {
      rep++; repairs++;
      const picks = [];
      softFails(v).forEach(c => A.rules.filter(x => c.t.indexOf(x.lab) === 0).forEach(x => {
        [].concat((x.r.sec || []).map(q => ({ sec: q })), (x.r.allow_sec || []).map(q => ({ sec: q })),
          x.r.then_pick || [], x.r.allow_pick || [], x.r.pick || []).forEach(q => picks.push(q));
      }));
      const cand = A.rows.concat(A.primaryCmds).filter(r => picks.some(q => q.sec === r.si && (!q.re || new RegExp(q.re, 'i').test(r.en.l))));
      let ok = false;
      if (cand.length) {
        const row = G.weighted(cand, r => (r.en.k === 'cmd' ? 1 : rowWeight(r)));
        const cands = row.en.k === 'cmd' ? [baseIntent(row, 1)] : makeUnit(row, Math.max(limit - v.points, 0));
        const a = acceptAny(units, cands, v, row.en.k === 'cmd' ? null : row);
        if (a) { units.push(a.it); v = a.v; ok = true; }
      }
      /* Tilaa viimeisellä keinolla: poista viimeisin yksikkö joka ei itse kuulu rikkoutuneen
         säännön osioihin eikä ole komentaja (esim. capital joka vei escort-minimin budjetin). */
      if (!ok && units.length > 1 && rep > 4) {
        const helps = it => cand.some(r => L.secs[r.si].t === it.entry.section && r.en.l === it.entry.label);
        let i = units.length - 1;
        while (i > 0 && (helps(units[i]) || units[i].ref == null)) i--;
        units.splice(i > 0 ? i : units.length - 1, 1);
        v = FL.verdict(L, limit, units);
      }
    }
    /* 4. täyttö: kalleimmat mahtuvat rivit ensin, kerran läpi */
    if (v.ok) {
      const guess = r => (r.en.p == null ? 10 : r.en.p);
      const rest = A.rows.filter(r => guess(r) <= limit - v.points).sort((a, b) => guess(b) - guess(a) || a.si - b.si || a.ei - b.ei).slice(0, 12);
      for (const row of rest) {
        const rem = limit - v.points; if (guess(row) > rem) continue;
        const cands = makeUnit(row, rem); if (!cands) continue;
        for (const it of cands) {
          const v2 = accepts(units, it, v, row);
          if (v2 && v2.ok) { units.push(it); v = v2; break; }
        }
      }
    }
    v = FL.verdict(L, limit, units);
    if (v.ok && units.some(u => u.ref != null)) {
      /* Täyttöraja: alle minFill × raja jäänyt laillinen lista pidetään varalla ja yritetään
         uudelleen (vajaat listat eivät ole vertailukelpoisia build-haussa). */
      if (!best || v.points > best.v.points) best = { units, v, attempts: attempts + 1 };
      if (v.points >= minFill * limit) break;
      log.push('yritys ' + (attempts + 1) + ': laillinen mutta vajaa ' + v.points + ' p');
      continue;
    }
    log.push('yritys ' + (attempts + 1) + ': ' + (v.failed[0] ? v.failed[0].t + ' [' + v.failed[0].v + ']'
      : v.unitIssues[0] ? v.unitIssues[0].code : v.manual[0] ? v.manual[0].t : 'ei aluksia'));
  }
  if (best) {
    const id = o.id || ('gen_' + FL.factionOfList(L) + '_' + (o.archetype || 'mix') + '_s' + seed);
    const def = {
      id, name: L.nm + ' · ' + (o.archetype || 'mix') + ' · s' + seed, list: L.nm, limit, seed,
      archetype: o.archetype || 'mix',
      gen: { version: VERSION, catalogSha, attempts: best.attempts, repairs, style },
      units: best.units,
    };
    return { ok: true, def, points: best.v.points, attempts: best.attempts, repairs, style, verdict: best.v,
      ms: nowMs() - t0, log };
  }
  return { ok: false, attempts, repairs, log, ms: nowMs() - t0 };
}

/* ------------------------------------------------------------------- CLI */

function parseArgs(argv) {
  const out = { flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const m = argv[i].match(/^--([\w-]+)(?:=(.*))?$/);
    if (!m) throw new Error('tuntematon argumentti: ' + argv[i]);
    if (['all', 'builds', 'quiet', 'compact'].includes(m[1])) { out.flags[m[1]] = true; continue; }
    out.flags[m[1]] = m[2] !== undefined ? m[2] : argv[++i];
  }
  return out;
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2));
  if (!flags.list && !flags.all) {
    console.error('käyttö: node tools/gen_fleet.js --list <lista|faktio> | --all  [--limit 1200] [--seed 1] [--n 1] [--archetype a,b] [--out x.json] [--builds]');
    process.exit(2);
  }
  const limit = Number(flags.limit || 1200);
  const seed0 = Number(flags.seed || 1);
  const n = Number(flags.n || 1);
  const archs = String(flags.archetype || 'mix').split(',').map(s => s.trim()).filter(Boolean);
  for (const a of archs) if (!ARCHETYPES[a]) throw new Error('tuntematon arkkityyppi ' + a + ' (' + Object.keys(ARCHETYPES).join(', ') + ')');
  const lists = flags.all ? Object.values(FL.OWN_LISTS) : [FL.list(flags.list).nm];
  const fleets = [];
  let fail = 0;
  for (const ln of lists) for (const a of archs) for (let k = 0; k < n; k++) {
    const seed = seed0 + k;
    const g = generate(ln, limit, seed, { archetype: a, minFill: flags['min-fill'] != null ? Number(flags['min-fill']) : undefined });
    if (!g.ok) { fail++; console.log('EI ONNISTUNUT  ' + ln + ' ' + a + ' s' + seed + ': ' + g.log.slice(-2).join(' | ')); continue; }
    fleets.push(g.def);
    if (!flags.quiet) {
      console.log(String(g.points).padStart(5) + ' p  ' + g.def.id.padEnd(34) + ' ' + String(Math.round(g.ms)).padStart(6) + ' ms  ' +
        g.def.units.map(u => u.entry.label.replace(/\s*\(.*$/, '').slice(0, 18) + (u.hulls > 1 ? '×' + u.hulls : '')).join(', '));
    }
  }
  if (flags.out) {
    const out = path.resolve(flags.out);
    const { catalogSha, catalog } = FL.builder();
    const doc = { generator: 'tools/gen_fleet.js', version: VERSION, catalog: catalog.src, catalogSha,
      args: { lists, archetypes: archs, n, seed: seed0, limit }, fleets };
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(doc, null, 1) + '\n', 'utf8');
    console.log('\n' + fleets.length + ' listaa -> ' + FL.relRoot(out));
    if (flags.builds) {
      const IF = require('./import_fleet');
      const bout = IF.defaultOut(out);
      const { results } = IF.importFleets(fleets, { file: FL.relRoot(bout), defsFile: FL.relRoot(out), compact: !!flags.compact });
      IF.writeBuilds(bout, results, out);
      console.log(results.length + ' laivastoa -> ' + FL.relRoot(bout));
    }
  }
  if (fail) process.exitCode = 1;
}

if (require.main === module) {
  try { main(); } catch (e) { console.error('VIRHE: ' + e.message); process.exit(1); }
}

module.exports = { generate, analyse, makeRng, ARCHETYPES, LIST_HINTS, VERSION };
