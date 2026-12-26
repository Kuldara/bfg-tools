'use strict';

/**
 * fleet_browser.js — selaimen laivastotyökalut pelaa.html:lle.
 *
 * Paketoidaan js/fleet_tools.generated.js:ään (tools/tee_laivastopaketti.js) yhdessä fleet
 * builderin domain.js:n ja bfg_data.json-katalogin, tools/weapon_parse.js:n, fleet_lib.js:n
 * ja gen_fleet.js:n kanssa. Selaimessa: window.BFGFleetTools.
 *
 *   T.autoFleet('ork', 750, 42, { archetype: 'mix' })   satunnainen LAILLINEN lista
 *     → { side, result, def, points, ms }  (side = pelaa.js:n puolen määrittely:
 *       { faction, ships, squads, rerolls, label, roster, gen })
 *   T.importRegistry(text | doc, { allowIllegal })        Gothic Fleet Registryn vientitiedosto
 *     → { side, result, lost, legal, explain }
 *   T.toRegistryDoc(result)                               takaisin registryn vientimuotoon
 *   T.restore(side.gen)                                   sama laivasto uudelleen (tallennuksesta)
 *
 * Laillisuuden ratkaisee AINA fleet builderin oma validaattori (fleet_lib.verdict →
 * DOMAIN.resolveFleet + yksikköissuet + manualChecks); tässä ei ole listasääntöjä.
 * Tuonti käyttää samaa nimi-ensin-indeksi-varalla-ratkaisijaa kuin builderin oma
 * importFleetText (app_template.html resolveSaved, portattu alle) ja DOMAIN.fromLegacyUnit-
 * adapteria; profiilit tulevat fleet_lib.buildFleet-polusta kuten tools/import_fleet.js:ssä.
 *
 * Rekisteröinti: tulos kirjoitetaan suoraan BFG.PROFILES / FLEET_CATALOG / ROSTERS-olioihin
 * (sama kuin import_fleet.js:n builds-tiedosto tekisi ladattaessa rules.js:n jälkeen).
 * Avaimet ovat <id>_<n>; id on vakaa (auto: faktio+raja+siemen, tuonti: dokumentin tiiviste),
 * joten tallennettu peli voidaan palauttaa restore(gen)-kutsulla ilman että avaimet muuttuvat.
 */

const FL = require('./fleet_lib');
const GEN = require('./gen_fleet');

const SEP = '\u0001';
const registered = new Map();          // id → { keys }

function G() { return (typeof window !== 'undefined' ? window : global).BFG; }
function builder() { return FL.builder(); }

/* ----------------------------------------------------------- rekisteri */
function register(result) {
  const B = G();
  if (registered.has(result.id)) unregister(result.id);
  const keys = [];
  for (const [k, p] of Object.entries(result.profiles)) {
    if (B.PROFILES[k]) throw new Error('Profile key already in use: ' + k);
    B.PROFILES[k] = p;
    keys.push(k);
    const cat = B.FLEET_CATALOG[p.faction] || (B.FLEET_CATALOG[p.faction] = []);
    if (!cat.includes(k)) cat.unshift(k);
  }
  B.ROSTERS[result.id] = result.roster;
  registered.set(result.id, { keys });
  return result.id;
}
function unregister(id) {
  const B = G();
  const r = registered.get(id);
  if (!r) return false;
  for (const k of r.keys) {
    delete B.PROFILES[k];
    for (const f of Object.keys(B.FLEET_CATALOG)) {
      const i = B.FLEET_CATALOG[f].indexOf(k);
      if (i >= 0) B.FLEET_CATALOG[f].splice(i, 1);
    }
  }
  delete B.ROSTERS[id];
  registered.delete(id);
  return true;
}

function sideOf(result, label, gen) {
  const r = result.roster;
  return { roster: result.id, faction: r.faction, ships: r.ships.slice(),
    squads: (r.squads || r.squadrons || []).map(q => q.slice()), rerolls: r.rerolls || 0,
    label: label || r.name, points: r.points, gen };
}

function factionName(f) {
  try { return G().factionInfo(f).name; } catch (e) { return f; }
}

/** Builderin listat faktiolle (fleet_lib.LIST_FACTION-nimistö). */
function listsOf(faction) {
  const { catalog } = builder();
  return catalog.lists.filter(L => { try { return FL.factionOfList(L) === faction; } catch (e) { return false; } }).map(L => L.nm);
}
function factions() {
  const { catalog } = builder();
  const out = new Set();
  for (const L of catalog.lists) { try { out.add(FL.factionOfList(L)); } catch (e) {} }
  return [...out];
}

/* ------------------------------------------------------------ auto fleet */
function autoFleet(faction, limit, seed, opts) {
  opts = opts || {};
  const archetype = opts.archetype || 'mix';
  const listName = opts.list || FL.OWN_LISTS[faction] || faction;
  const L = FL.list(listName);
  const id = 'auto_' + faction + '_' + limit + '_s' + seed + (archetype !== 'mix' ? '_' + archetype : '');
  const g = GEN.generate(L.nm, limit, seed, { archetype, id, minFill: opts.minFill });
  if (!g.ok) {
    throw new Error('No legal ' + L.nm + ' fleet found at ' + limit + ' pts (seed ' + seed + '): ' + g.log.slice(-2).join(' | '));
  }
  const result = FL.buildFleet(g.def, { compact: true });
  register(result);
  const gen = { kind: 'auto', faction, limit, seed, archetype, list: L.nm, catalogSha: builder().catalogSha };
  const label = factionName(result.roster.faction) + ' auto ' + result.points + ' pts · seed ' + seed + (archetype !== 'mix' ? ' · ' + archetype : '');
  return { side: sideOf(result, label, gen), result, def: g.def, points: result.points, ms: g.ms, attempts: g.attempts };
}

/* ------------------------------------------------------- registry-tuonti */
/** Portti builderin app_template.html:n resolveSaved-funktiosta: nimi ensin, indeksi
    varalla; puuttuvat rivit, optiot ja päivitykset kerrotaan lost-listassa. Palauttaa
    builderin sisäiset (legacy) yksiköt, jotka DOMAIN.fromLegacyUnit muuntaa intenteiksi. */
function resolveSaved(units, L0, lost) {
  const { DOMAIN, catalog } = builder();
  const LISTS = catalog.lists, SHIPS = catalog.ships;
  const LX = u => (u && u.lst) ? (LISTS.filter(x => x.nm === u.lst)[0] || null) : L0;
  const findSec = (u, Lx) => {
    if (u.sn) {
      const i = Lx.secs.findIndex(x => x.t === u.sn);
      if (i >= 0) return i;
    }
    return (Lx.secs[u.s] ? u.s : -1);
  };
  const kept = [];
  (units || []).forEach(u0 => {
    if (!u0 || typeof u0 !== 'object') { lost.push('a damaged row'); return; }
    const u = JSON.parse(JSON.stringify(u0));
    const Lx = LX(u);
    if (!Lx) { lost.push(u.el || ('a ship from ' + u.lst)); return; }
    let si = findSec(u, Lx);
    let ei = -1;
    if (si >= 0) {
      const ents = Lx.secs[si].ents;
      if (!u.el) ei = ents[u.e] ? u.e : -1;
      else if (ents[u.e] && ents[u.e].l === u.el) ei = u.e;
      else ei = ents.findIndex(e => e.l === u.el);
    }
    if (ei < 0 && u.el) {
      for (let i = 0; i < Lx.secs.length && ei < 0; i++) {
        const j = Lx.secs[i].ents.findIndex(e => e.l === u.el);
        if (j >= 0) { si = i; ei = j; }
      }
    }
    if (u.lst) u.role = u.role === 'ally' ? 'ally' : 'reserve';
    if (si < 0 || ei < 0) { lost.push(u.el || 'a row'); return; }
    u.s = si; u.e = ei;
    if (u.hn && !(SHIPS[String(u.ref)] && SHIPS[String(u.ref)].nm === u.hn)) {
      const k = Object.keys(SHIPS).find(p => SHIPS[p].nm === u.hn);
      if (k) u.ref = isNaN(+k) ? k : +k;
    }
    kept.push(u);
  });

  /* Aluksen optiot: id ensin, sitten 40 merkin tekstiavain, indeksi (os/oq) vain jos oi puuttuu. */
  kept.forEach(u => {
    if (!u.oi || typeof u.oi !== 'object') return;
    const Lx = LX(u) || L0;
    const sh = DOMAIN.shipFor(u.ref, Lx.secs[u.s] ? Lx.secs[u.s].ents[u.e] : null, catalog);
    if (!sh) return;
    const os = {}, oq = {};
    const place = id => DOMAIN.optionIndex(sh, id, u.on && u.on[id]);
    Object.keys(u.oi).forEach(id => {
      const i = place(id);
      if (i < 0) { lost.push((u.on && u.on[id]) || 'an option'); return; }
      os[i] = u.oi[id];
      if (u.oqi && u.oqi[id] > 1) oq[i] = u.oqi[id];
    });
    Object.keys(u.oqi || {}).forEach(id => {
      if (u.oi[id]) return;
      const i = place(id);
      if (i >= 0 && u.oqi[id] > 1) oq[i] = u.oqi[id];
    });
    u.os = os; u.oq = oq; u.opts = [];
  });

  /* Päivitykset: osion ja rivin nimi; täsmäävät ensin, loput vain jos yksi rivi sopii. */
  kept.forEach(u => {
    if (!u.upn) return;
    const ups = {}, usedKey = {}, filled = {};
    const targets = [];
    const Lx = LX(u) || L0;
    Lx.secs.forEach((sec, si) => sec.ents.forEach((en, ei) => {
      if (en.k !== 'up') return;
      if (en.at && !en.at.some(p => p[0] === u.s && p[1] === u.e)) return;
      targets.push({ si, ei, label: en.l, key: sec.t + SEP + en.l });
    }));
    if (u.lst && Lx !== L0) {
      L0.secs.forEach((sec, si) => sec.ents.forEach((en, ei) => {
        if (en.k !== 'up' || en.at || en.req) return;
        targets.push({ si: 1000 + si, ei, label: en.l, key: L0.nm + SEP + sec.t + SEP + en.l });
      }));
    }
    targets.forEach(t => {
      const v = u.upn[t.key];
      if (!v || usedKey[t.key]) return;
      ups[t.si + ':' + t.ei] = v;
      usedKey[t.key] = 1; filled[t.si + ':' + t.ei] = 1;
    });
    Object.keys(u.upn).forEach(k => {
      if (usedKey[k] || u.upn[k] === 'off') return;
      const nm = k.split(SEP)[1];
      const fit = targets.filter(t => t.label === nm && !filled[t.si + ':' + t.ei]);
      if (fit.length !== 1) return;
      ups[fit[0].si + ':' + fit[0].ei] = u.upn[k];
      usedKey[k] = 1; filled[fit[0].si + ':' + fit[0].ei] = 1;
    });
    Object.keys(u.upn).forEach(k => {
      if (!usedKey[k] && u.upn[k] !== 'off') lost.push(k.split(SEP)[1] || k);
    });
    u.ups = ups;
  });
  return kept;
}

/** djb2-tiiviste → vakaa id tuodulle dokumentille. */
function hashId(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0');
}

function importRegistry(input, opts) {
  opts = opts || {};
  let o = input;
  if (typeof input === 'string') {
    try { o = JSON.parse(input); } catch (e) { throw new Error('The text is not a fleet: it could not be read as JSON.'); }
  }
  if (!o || typeof o !== 'object' || !Array.isArray(o.units)) throw new Error('The file is not a fleet: it has no units in it.');
  const { DOMAIN, catalog } = builder();
  if (typeof o.schemaVersion === 'number' && o.schemaVersion > DOMAIN.SCHEMA_VERSION) {
    throw new Error('The file was written by a newer Gothic Fleet Registry (schema ' + o.schemaVersion + ', this build reads ' + DOMAIN.SCHEMA_VERSION + ').');
  }
  let L = o.ln ? catalog.lists.find(x => x.nm === o.ln) : null;
  if (!L && typeof o.li === 'number' && catalog.lists[o.li] && !o.ln) L = catalog.lists[o.li];
  if (!L) throw new Error('Unknown fleet list: ' + (o.ln || '(none)'));
  const lost = [];
  const units = resolveSaved(o.units, L, lost);
  if (!units.length) throw new Error('The fleet in the file is empty' + (lost.length ? ' (' + lost.length + ' rows could not be matched)' : '') + '.');
  const intents = units.map(u => DOMAIN.fromLegacyUnit(u, { list: (u.lst && catalog.lists.find(x => x.nm === u.lst)) || L, host: L }, catalog));
  const limit = typeof o.limit === 'number' && o.limit > 0 ? o.limit : 1200;
  const doc = { app: o.app || 'Gothic Fleet Registry fleet', page: o.page, schemaVersion: o.schemaVersion, ln: L.nm, limit, units: o.units };
  const id = opts.id || ('reg_' + hashId(JSON.stringify(doc)));
  const def = { id, name: L.nm + ' (registry import)', list: L.nm, limit, units: intents };
  const result = FL.buildFleet(def, { compact: true, allowIllegal: true });
  const legal = !!(result.verdict && result.verdict.ok);
  const explain = legal ? '' : FL.explain(L, result.verdict);
  if (!legal && !opts.allowIllegal) {
    const e = new Error('The fleet is not legal (' + result.points + ' / ' + limit + ' pts):\n' + explain);
    e.verdict = result.verdict; e.explain = explain; e.lost = lost;
    throw e;
  }
  register(result);
  const gen = { kind: 'registry', doc, catalogSha: builder().catalogSha };
  const label = L.nm + ' · ' + result.points + ' pts (registry' + (legal ? '' : ', NOT legal') + ')';
  return { side: sideOf(result, label, gen), result, lost, legal, explain, points: result.points };
}

/* ------------------------------------------------- rakentaja (luonnos) */
/*
 * Builder-tyylinen laivastovalinta pelaa.html:ssä (käyttäjä 18.10.2026): rivit builderin
 * listasta osioittain, + ja − samalla logiikalla kuin Gothic Fleet Registryn J202/J203
 * (DOMAIN.rowPurchase + rowStep: laivuerivillä + kasvattaa viimeistä korttia täyteen ja
 * avaa sitten uuden, − päinvastoin). Luonnos = { list, limit, units: [kanoninen intent] }.
 * Optiot ja päivitykset: builderin pakolliset/oletusrivit ja pakollisten aseryhmien halvin
 * vaihtoehto (sama kuin gen_fleet.js:n baseIntent + addOptions(minimal)) — muu muokkaus
 * Registryssä. Laillisuus = fleet_lib.verdict (builderin validaattori) + pisteraja.
 */
const REQUIRED_GROUP = /_(prow|thorax|keel|weapon|arm)$/;   // sama kuin gen_fleet.js

function listFor(name) { return FL.list(name); }

/** Rivit osioittain: komentajat (ensisijainen komentajaosio) ja alusrivit (osiot type/own). */
function builderRows(listName) {
  const { DOMAIN, catalog } = builder();
  const L = listFor(listName);
  const A = GEN.analyse(L);
  const sections = [];
  const bySec = new Map();
  const add = (kind, r) => {
    const key = r.si;
    if (!bySec.has(key)) { bySec.set(key, { si: r.si, title: L.secs[r.si].t, kind, rows: [] }); sections.push(bySec.get(key)); }
    const sh = r.en.r != null ? catalog.ships[String(r.en.r)] : null;
    const buy = kind === 'cmd' ? { kind: 'single' } : DOMAIN.rowPurchase(L, r.si, r.en, sh);
    bySec.get(key).rows.push({ si: r.si, ei: r.ei, en: r.en, sh, label: r.en.l, listPoints: r.en.p, type: sh ? sh.ty : 'Commander',
      page: r.en.r, buy, kind, basePoints: null });
  };
  for (const c of A.primaryCmds) add('cmd', c);
  for (const r of A.rows) add('ship', r);
  for (const s of sections) for (const r of s.rows) {
    try { r.basePoints = unitPoints(L, baseIntent(L, r, r.buy.kind === 'squadron' ? Math.max(1, r.buy.min || 1) : 1)); } catch (e) { r.basePoints = r.listPoints; }
  }
  return { list: L.nm, sections };
}

/** Rivin perusyksikkö n rungolla: ensimmäinen runkovaihtoehto, pakolliset ja oletuspäivitykset,
    pakollisten aseryhmien halvin vaihtoehto (gen_fleet baseIntent + addOptions(minimal)). */
function baseIntent(L, row, n) {
  const { DOMAIN, catalog } = builder();
  const ctx = { list: L, host: L };
  const sec = L.secs[row.si], en = sec.ents[row.ei];
  let it = {
    schemaVersion: 2, entry: { list: L.nm, section: sec.t, label: en.l },
    ref: en.r == null ? null : String(en.r), hull: en.hc ? String(en.r) : null,
    hulls: n || 1, name: '', note: '', adjust: 0,
    custom: en.p == null && !en.hc && en.k !== 'cmd' ? 0 : null, members: [], options: {}, upgrades: {},
  };
  if (en.hc && en.hulls && en.hulls.length) {
    it = Object.assign(it, DOMAIN.transition(it, { type: 'hull', ref: String(en.hulls[0]) }, { list: L }, catalog).intent);
  }
  const sel = DOMAIN.selectionOf(it, ctx, catalog);
  for (const k of DOMAIN.requiredUpgradeKeys(sel).concat(DOMAIN.defaultUpgradeKeys(sel))) {
    const q = k.split(':'); const s = L.secs[+q[0]];
    it.upgrades[DOMAIN.upgradeId(L.nm, s.t, s.ents[+q[1]].l)] = 'take';
  }
  /* pakolliset aseryhmät (esim. tyranidien keula/thorax): halvin laillinen vaihtoehto */
  const valid = x => DOMAIN.validateIntent(x, { list: L }, catalog).length === 0;
  const sel2 = DOMAIN.selectionOf(it, ctx, catalog);
  const groups = new Map();
  for (const op of DOMAIN.optionsOf(sel2)) {
    if (op.forbidden || op.state === 'take' || !op.group || !REQUIRED_GROUP.test(op.group)) continue;
    const oe = FL.optionEntry(sel2, op.id);
    if (!FL.optionHasEffect(oe)) continue;
    if (!groups.has(op.group)) groups.set(op.group, []);
    groups.get(op.group).push(op);
  }
  for (const [, ops] of groups) {
    for (const op of ops.slice().sort((a, b) => a.cost - b.cost)) {
      const tr = DOMAIN.transition(it, { type: 'option', id: op.id, state: 'take' }, { list: L }, catalog);
      if (valid(tr.intent)) { it = tr.intent; break; }
    }
  }
  return it;
}

function unitPoints(L, it) {
  const { DOMAIN, catalog } = builder();
  return DOMAIN.pointsOf(DOMAIN.selectionOf(it, { list: L, host: L }, catalog));
}

function rowKey(it) { return it.entry.section + SEP + it.entry.label; }
function rowUnitsOf(L, units, row) {
  const key = L.secs[row.si].t + SEP + row.en.l;
  return units.filter(it => rowKey(it) === key);
}

/** Yksi + tai − painallus riville: palauttaa { act, units } (uusi taulukko). */
function stepRow(listName, units, row, dir) {
  const { DOMAIN } = builder();
  const L = listFor(listName);
  const mine = rowUnitsOf(L, units, row).map(it => ({ n: it.hulls || 1, it }));
  const step = DOMAIN.rowStep(row.buy, mine, dir);
  if (!step) return { act: null, units };
  const out = units.slice();
  if (step.act === 'open') {
    const n = row.buy.kind === 'squadron' || row.buy.kind === 'group' ? Math.max(1, row.buy.min || 1) : 1;
    out.push(baseIntent(L, row, n));
  } else if (step.act === 'grow' || step.act === 'shrink') {
    const i = out.indexOf(step.unit.it);
    const it = FL.clone(out[i]);
    it.hulls = (it.hulls || 1) + (step.act === 'grow' ? 1 : -1);
    out[i] = it;
  } else if (step.act === 'remove') {
    out.splice(out.indexOf(step.unit.it), 1);
  }
  return { act: step.act, units: out };
}

/** Luonnoksen laillisuus ja pisteet: builderin validaattori + pisteraja. */
function draftVerdict(listName, limit, units) {
  const L = listFor(listName);
  const v = FL.verdict(L, limit, units);
  const over = v.points > limit;
  const lines = [];
  if (over) lines.push('  points ' + v.points + ' / ' + limit + ' — over the limit');
  if (!v.ok) lines.push(FL.explain(L, v));
  const perUnit = units.map((it, i) => { const U = v.F.units[i]; return U ? U.points : unitPoints(L, it); });
  return { ok: v.ok && !over, points: v.points, over, explain: lines.filter(Boolean).join('\n'), verdict: v, perUnit,
    issues: v.failed.length + v.unitIssues.length + v.manual.length + (over ? 1 : 0) };
}

/** Täyttö rajaan asti: gen_fleet pitää nykyiset rivit (keep) ja kasvattaa laillisesti.
    keep-tilassa generaattori ei arvo komentajaa, joten pakollinen komentaja (mandatory_at,
    esim. Ork Warlord ≥ 500 p) lisätään tässä ennen täyttöä, jos luonnoksessa ei ole omaa. */
function autoFill(listName, limit, units, seed, opts) {
  const L = listFor(listName);
  let keep = units.map(u => FL.clone(u));
  if (keep.length) {
    const A = GEN.analyse(L);
    const hasCmd = keep.some(u => u.ref == null);
    if (!hasCmd && A.mandatory && A.primaryCmds.length && limit >= (A.mandatory.r.points || 0)) {
      const c = A.primaryCmds[0];
      keep.unshift(baseIntent(L, { si: c.si, ei: c.ei }, 1));
    }
  } else keep = undefined;
  const g = GEN.generate(L.nm, limit, seed || 1, Object.assign({ keep, archetype: 'mix', id: 'fill', minFill: 0.85 }, opts || {}));
  if (!g.ok) return null;
  return g.def.units;
}

/** Tutkimusrosteri (BFG.ROSTERS) luonnoksen riveiksi: alukset sivun ja nimen mukaan builderin
    riveille, escort-laivueet korteiksi (hulls = laivueen koko). Optiot ja päivitykset jäävät
    oletuksiin (rosterin omat lisät katoavat) — nimi kertoo sen. */
function rosterToDraft(rosterId) {
  const B = G();
  const r = B.ROSTERS[rosterId];
  if (!r) throw new Error('Unknown roster: ' + rosterId);
  const listName = FL.OWN_LISTS[r.faction];
  if (!listName) throw new Error('No builder list for faction ' + r.faction);
  const L = listFor(listName);
  const rows = builderRows(L.nm).sections.flatMap(s => s.rows);
  const lost = [];
  const findRow = (p) => {
    const page = p.source && p.source.page;
    const cands = rows.filter(x => x.kind === 'ship' && String(x.page) === String(page));
    if (!cands.length) return null;
    const nm = String(p.name || '').toLowerCase();
    return cands.find(x => x.label.toLowerCase() === nm) || cands.find(x => nm && x.label.toLowerCase().startsWith(nm)) || cands[0];
  };
  const units = [];
  const used = new Set();
  const squads = r.squads || r.squadrons || [];
  for (const q of squads) {
    const keys = q.map(i => r.ships[i]);
    const p = B.PROFILES[keys[0]];
    const row = p ? findRow(p) : null;
    if (!row) { lost.push(p ? p.name : keys[0]); q.forEach(i => used.add(i)); continue; }
    if (row.buy.kind === 'squadron' || row.buy.kind === 'group') {
      units.push(baseIntent(L, row, q.length));
      q.forEach(i => used.add(i));
    }
  }
  r.ships.forEach((k, i) => {
    if (used.has(i)) return;
    const p = B.PROFILES[k];
    const row = p ? findRow(p) : null;
    if (!row) { lost.push(p ? p.name : k); return; }
    units.push(baseIntent(L, row, 1));
  });
  /* komentaja: rosterilla on lippulaiva ja re-rolleja → ensisijainen komentajarivi */
  const cmdRows = rows.filter(x => x.kind === 'cmd');
  if (cmdRows.length && (r.rerolls > 0 || r.flagship != null)) units.unshift(baseIntent(L, cmdRows[0], 1));
  return { list: L.nm, limit: Math.max(500, Math.ceil(r.points / 100) * 100), units, lost, name: r.name };
}

/* ------------------------------------------------------- optioeditori */
/*
 * Yksikön optiot, määrät, päivitykset ja runko builderin omilla funktioilla:
 * DOMAIN.optionsOf / upgradesOf (tila, hinta, ryhmä, esto) ja DOMAIN.transition
 * (ryhmän yksinoikeus, aseenvaihtojen ristiriidat, riippuvuudet, noup-säännöt —
 * builder kertoo muutokset notices-listassa). Laillisuus tulee yhä draftVerdictistä.
 *
 * sim = vaikuttaako valinta simulaattorissa:
 *   'rules'   builderin koneluettava vaikutus (mod/sw/swp/add …), re-roll, Ld-nosto tai
 *             fleet_lib.HANDLED-sääntö jonka moottori lukee kokonaan
 *   'partial' HANDLED-sääntö jonka osa puuttuu moottorista (fleet_lib kirjaa approksimaation)
 *   'price'   pelkkä proosa: hinta lasketaan, vaikutusta ei mallinneta
 */
function ctxOf(L) { return { list: L, host: L }; }

function optionSim(sel, op) {
  if (FL.optionHasEffect(FL.optionEntry(sel, op.id))) return 'rules';
  const h = FL.handledFor('ship', op.text || '');
  if (h) return h.partial ? 'partial' : 'rules';
  return 'price';
}
function upgradeEntry(L, x) {
  const Lx = x.list && x.list !== L.nm ? listFor(x.list) : L;
  const ue = FL.upIndex(Lx).get(x.id);
  return ue ? ue.en : null;
}
function upgradeSim(L, isCmd, x) {
  if (x.rerolls > 0 || /^Increase to Ld/i.test(x.label) || /Hive Mind Imperative/i.test(x.label)) return 'rules';
  if (FL.upgradeHasEffect(upgradeEntry(L, x))) return 'rules';
  const h = FL.handledFor(isCmd ? 'cmd' : 'ship', x.label);
  if (h) return h.partial ? 'partial' : 'rules';
  return 'price';
}

/** Yksikön muokattavat valinnat näkymää varten. */
function unitDetails(listName, it) {
  const { DOMAIN, catalog } = builder();
  const L = listFor(listName);
  const sel = DOMAIN.selectionOf(it, ctxOf(L), catalog);
  const isCmd = it.ref == null;
  const options = DOMAIN.optionsOf(sel).map(op => Object.assign({}, op, { sim: optionSim(sel, op) }));
  const upgrades = DOMAIN.upgradesOf(sel)
    .filter(x => x.state !== 'off' || x.group || (upgradeEntry(L, x) || {}).dflt)    // tarjolla olevat ja vaihdettavat
    .map(x => { const en = upgradeEntry(L, x); return Object.assign({}, x, { sim: upgradeSim(L, isCmd, x), dflt: !!(en && en.dflt) }); });
  const at = it.entry ? (() => {
    const si = L.secs.findIndex(s => s.t === it.entry.section);
    return si >= 0 ? { si, ei: L.secs[si].ents.findIndex(e => e.l === it.entry.label) } : null;
  })() : null;
  const en = at && at.ei >= 0 ? L.secs[at.si].ents[at.ei] : null;
  const hulls = en && en.hc ? DOMAIN.hullOptionsOf(en, catalog) : [];
  const taken = { options: options.filter(o => o.state === 'take').length,
    upgrades: upgrades.filter(x => x.state === 'take' && !x.required && !x.included).length };
  /* Aseet joita moottori ei tunne (esim. orbital mines): fleet_lib.shipProfile raportoi ne
     approksimaatioina. Näytetään editorissa, jottei 'rules'-merkintä lupaa liikoja. */
  let gaps = [];
  if (!isCmd) {
    try {
      const U = DOMAIN.resolveUnit(it, ctxOf(L), catalog);
      if (U && U.kind === 'ship') gaps = FL.shipProfile(U, FL.factionOfList(L)).gaps.map(g => ({ weapon: g.weapon, why: g.why, soft: !!g.soft }));
    } catch (e) { gaps = [{ weapon: '(profile)', why: e.message, soft: false }]; }
  }
  return { options, upgrades, hulls, hull: it.ref, points: unitPoints(L, it), taken, isCmd, gaps };
}

/** Yksi muutos builderin transitiolla. action = { type: 'option', id, state: 'take'|'opt' }
    | { type: 'quantity', id, qty } | { type: 'upgrade', id, state: 'take'|'opt'|'off' } | { type: 'hull', ref }.
    Päivityksen poisto: oletusrivi (dflt) → 'off', muut → 'opt' (sama kuin builderin valikko). */
function applyAction(listName, it, action) {
  const { DOMAIN, catalog } = builder();
  const L = listFor(listName);
  let act = action;
  if (action.type === 'upgrade' && action.state !== 'take') {
    const x = DOMAIN.upgradesOf(DOMAIN.selectionOf(it, ctxOf(L), catalog)).find(u => u.id === action.id);
    const en = x ? upgradeEntry(L, x) : null;
    act = Object.assign({}, action, { state: en && en.dflt ? 'off' : 'opt' });
  }
  const r = DOMAIN.transition(it, act, ctxOf(L), catalog);
  const issues = DOMAIN.validateIntent(r.intent, { list: L }, catalog);
  return { intent: r.intent, notices: r.notices, issues, points: unitPoints(L, r.intent) };
}

/** Luonnos moottoriin: buildFleet (laiton sallitaan, nimi kertoo) → rekisteröinti → puoli. */
function buildDraft(draft, opts) {
  opts = opts || {};
  const L = listFor(draft.list);
  const units = draft.units.map(u => FL.clone(u));
  if (!units.length) throw new Error('The fleet is empty');
  const id = opts.id || ('build_' + hashId(JSON.stringify({ l: L.nm, limit: draft.limit, units })));
  const def = { id, name: (draft.name || L.nm) + ' (built)', list: L.nm, limit: draft.limit, units };
  const result = FL.buildFleet(def, { compact: true, allowIllegal: true });
  const dv = draftVerdict(L.nm, draft.limit, units);
  register(result);
  const gen = { kind: 'build', list: L.nm, limit: draft.limit, units, name: draft.name || null, catalogSha: builder().catalogSha };
  const label = (draft.name || L.nm) + ' · ' + result.points + ' pts (built' + (dv.ok ? '' : ', NOT legal') + ')';
  return { side: sideOf(result, label, gen), result, legal: dv.ok, explain: dv.explain, points: result.points };
}

/* ------------------------------------------------------- registry-vienti */
/** Portti builderin unitDoc-funktiosta: kanoninen intent → vientidokumentin yksikkö. */
function unitDocOf(intent, L0) {
  const { DOMAIN, catalog } = builder();
  const u = DOMAIN.toLegacyUnit(intent, { list: L0, host: L0 }, catalog).unit;
  const Lu = (u.lst && catalog.lists.find(x => x.nm === u.lst)) || L0;
  const sc = Lu && u.s >= 0 ? Lu.secs[u.s] : null;
  const en = sc ? sc.ents[u.e] : null;
  const sh = u.ref ? DOMAIN.shipFor(u.ref, en, catalog) : null;
  const it = DOMAIN.fromLegacyUnit(u, { list: Lu, host: L0 }, catalog);
  const d = { s: u.s, e: u.e, ref: u.ref == null ? null : u.ref, n: u.n || 1, name: u.name || '' };
  if (sc) d.sn = sc.t;
  if (en) d.el = en.l;
  if (u.lst && Lu !== L0) { d.lst = Lu.nm; d.role = u.role === 'ally' ? 'ally' : 'reserve'; }
  if (u.hn) d.hn = u.hn;
  if (u.custom != null) d.custom = u.custom;
  if (u.adj) d.adj = u.adj;
  if (u.note) d.note = u.note;
  if (u.members) d.members = u.members;
  d.oi = {}; d.oqi = {}; d.on = {};
  Object.keys(it.options).forEach(id => {
    const o = it.options[id], i = sh ? DOMAIN.optionIndex(sh, id, null) : -1;
    d.oi[id] = o.state;
    if (o.qty > 1) d.oqi[id] = o.qty;
    if (i >= 0) d.on[id] = DOMAIN.textKey(sh.ol[i].t);
  });
  d.upn = {};
  Object.keys(it.upgrades).forEach(id => {
    const p = DOMAIN.splitUpgradeId(id);
    if (!p) return;
    d.upn[p.list === Lu.nm ? p.section + SEP + p.label : p.list + SEP + p.section + SEP + p.label] = it.upgrades[id];
  });
  return d;
}
/** Intentit → Gothic Fleet Registryn vientitiedosto. */
function docFromIntents(listName, limit, intents) {
  const { DOMAIN } = builder();
  const L = FL.list(listName);
  return { app: 'Gothic Fleet Registry fleet', page: '1.1', schemaVersion: DOMAIN.SCHEMA_VERSION, ln: L.nm, limit,
    units: intents.map(it => unitDocOf(it, L)) };
}
/** Builderin tulos (buildFleet) → Gothic Fleet Registryn vientitiedosto. */
function toRegistryDoc(result) { return docFromIntents(result.list, result.limit, result.intents); }

/* ------------------------------------------------------------- palautus */
/** Tallennetun pelin puoli uudelleen: side.gen → sama rekisteröinti samoilla avaimilla. */
function restore(gen) {
  if (!gen) return null;
  if (gen.kind === 'auto') return autoFleet(gen.faction, gen.limit, gen.seed, { archetype: gen.archetype, list: gen.list });
  if (gen.kind === 'registry') return importRegistry(gen.doc, { allowIllegal: true });
  if (gen.kind === 'build') return buildDraft({ list: gen.list, limit: gen.limit, units: gen.units, name: gen.name });
  throw new Error('Unknown fleet source: ' + gen.kind);
}

const T = { FL, GEN, autoFleet, importRegistry, toRegistryDoc, docFromIntents, restore, register, unregister, registered, listsOf, factions,
  resolveSaved, hashId, ARCHETYPES: Object.keys(GEN.ARCHETYPES), OWN_LISTS: FL.OWN_LISTS, meta: null,
  builderRows, baseIntent, unitPoints, rowUnitsOf, stepRow, draftVerdict, autoFill, rosterToDraft, buildDraft,
  unitDetails, applyAction };
if (typeof window !== 'undefined') window.BFGFleetTools = T;
module.exports = T;
