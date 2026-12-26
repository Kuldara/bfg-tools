'use strict';

/**
 * Listatyökalujen yhteinen ydin: tools/import_fleet.js, tools/gen_fleet.js,
 * tests/listat.js ja tutkimus/listat/own_lists.js käyttävät tätä.
 *
 * PERIAATE: laillisuuden ratkaisee AINA fleet builderin oma validaattori
 * (domain.js resolveFleet + yksikköissuet). Tässä tiedostossa ei ole yhtään
 * listasääntöä; ainoa poikkeus on manualChecks(), joka kattaa kirjan "must"-
 * lauseet joita builder EI valvo (R7 5.4) — jokaisella on sivuviite.
 *
 * Fleet builder luetaan vain lukien sen omasta kansiosta (ympäristömuuttuja
 * BFG_BUILDER ylikirjoittaa polun). Aseluokittelu, stat-jäsennys ja aserivien
 * jäsennys tulevat tools/weapon_parse.js:stä, jota myös tools/import_profiles.js
 * käyttää, jotta luokittelijoita on yksi eikä kaksi (R7 2.2; kalibrointikorjaukset
 * kohta 7: builder-polun profiilit = rosteripolun profiilit, tests/listat.js).
 *
 * Yksikkömäärittely (fleet-määrittelyn units[]-alkio) on joko
 *   (a) KANONINEN intent sellaisenaan kuin builder sen tallentaa:
 *       { schemaVersion: 2, entry: {list, section, label}, ref, hull, hulls,
 *         options: {id: {state:'take', qty}}, upgrades: {upgradeId: 'take'}, ... ,
 *         sim: { tag, squad, flagship, label, mods, ldParent } }      (sim = valinnainen)
 *   (b) TIIVIS rivi (käsin kirjoitettaville arkkityypeille):
 *       { row: '^Hive ship', sec?: 'regex', n: 2, hull?: '272',
 *         opts: ['regex tai optio-id', ...], optQty: [['regex', 2]],
 *         ups:  ['regex tai upgradeId', ...],
 *         tag, squad, flagship, label, mods, ldParent }
 *   Tiivis rivi käännetään kanoniseksi compileUnit():lla; regex-osuman pitää
 *   olla yksiselitteinen tai syntyy virhe.
 *
 *   sim-kentät: tag = nimi johon komentaja voi viitata; squad = sama merkkijono
 *   useammalla escort-rivillä yhdistää ne yhdeksi laivueeksi (Eldar-sekalaivue),
 *   capital-riveillä capital-laivueeksi (Rulebook s. 95, 98; SM/AdMech-rosterit);
 *   flagship (vain komentajarivillä) = sen aluksen tag jolle komentaja kuuluu;
 *   label = simulaattorin näyttönimi; mods = käsin kirjoitettu profiilimuutos
 *   (kirjataan approksimaatioksi); ldParent = emoaluksen tag, jonka Leadershipillä
 *   rivin alukset taistelevat (Tau Orcat, Fleets s. 455 -> profile.ldParentKey).
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
/* Selainpaketissa (tools/tee_laivastopaketti.js) process ei ole määritelty.
   26.10.2026 alkaen rakentajan sääntökoodi ja data ovat BFG Tools -monorepossa
   (oletus ../bfg-tools: packages/rules/domain.js ja data/bfg_data.json); vanha
   fleet builder -kansio on arkistoitu. BFG_BUILDER voi osoittaa repon juureen
   tai kansioon, jossa domain.js ja bfg_data.json ovat rinnakkain. */
const BUILDER_DIR = (typeof process !== 'undefined' && process.env && process.env.BFG_BUILDER) ||
  path.resolve(__dirname, '..', '..', 'bfg-tools');
function builderFiles(dir) {
  const repo = { domain: path.join(dir, 'packages', 'rules', 'domain.js'), data: path.join(dir, 'data', 'bfg_data.json') };
  if (fs.existsSync(repo.domain)) return repo;
  return { domain: path.join(dir, 'domain.js'), data: path.join(dir, 'bfg_data.json') };
}

const sha = (buf) => crypto.createHash('sha1').update(buf).digest('hex');
const clone = (o) => JSON.parse(JSON.stringify(o));
const rx = (s) => (s instanceof RegExp ? s : new RegExp(String(s), 'i'));

/* ================================================================ LATAUS */

let _B = null;
/** Fleet builderin domain + katalogi (vain luku). */
function builder() {
  if (_B) return _B;
  const { domain: domainPath, data: dataPath } = builderFiles(BUILDER_DIR);
  if (!fs.existsSync(domainPath) || !fs.existsSync(dataPath)) {
    throw new Error('rakentajan domain.js:ää ja bfg_data.json:ia ei löydy kansiosta ' + BUILDER_DIR + ' (aseta BFG_BUILDER)');
  }
  const DOMAIN = require(domainPath);
  const raw = fs.readFileSync(dataPath);
  const catalog = JSON.parse(raw.toString('utf8'));
  _B = {
    DOMAIN, catalog, dir: BUILDER_DIR, domainPath, dataPath,
    catalogSha: sha(raw).slice(0, 12),
    domainSha: sha(fs.readFileSync(domainPath)).slice(0, 12),
  };
  return _B;
}

let _H = null;
/** Luokittelija ja jäsentimet: tools/weapon_parse.js, sama moduuli jota
    tools/import_profiles.js käyttää (kalibrointikorjaukset kohta 7: yksi
    luokittelija, ei kahta). */
function helpers() {
  if (_H) return _H;
  _H = require('./weapon_parse');
  return _H;
}

let _P = null;
/** Perusprofiilien hakemisto: { profiles, byPage, sha }. Sama rakenne Nodessa
    (profiles.generated.js hiekkalaatikosta) ja selaimessa (window.BFG_GENERATED). */
function profilesIndex(profiles, shaText) {
  const byPage = {};
  for (const [k, p] of Object.entries(profiles)) {
    const pg = p.source && p.source.page;
    if (pg != null) (byPage[pg] = byPage[pg] || []).push(k);
  }
  return { profiles, byPage, sha: shaText };
}
/** js/profiles.generated.js omassa hiekkalaatikossaan (ei globaaleja). */
function baseProfiles() {
  if (_P) return _P;
  const file = path.join(ROOT, 'js', 'profiles.generated.js');
  const src = fs.readFileSync(file, 'utf8');
  const sb = { window: {} };
  vm.runInNewContext(src, sb, { filename: 'profiles.generated.js' });
  const profiles = JSON.parse(JSON.stringify(sb.window.BFG_GENERATED.profiles));
  _P = profilesIndex(profiles, sha(src).slice(0, 12));
  return _P;
}

/**
 * Selainpaketti (tools/tee_laivastopaketti.js → js/fleet_tools.generated.js): selaimessa
 * ei ole tiedostojärjestelmää, joten builder (domain.js + bfg_data.json), perusprofiilit ja
 * engineReads annetaan ulkoa. Nodessa tätä ei tarvita; ilman kutsua käytös on ennallaan.
 *   env = { builder: { DOMAIN, catalog, catalogSha, domainSha, dir },
 *           baseProfiles: profilesIndex(profiles, sha), engineReads: field => boolean }
 */
let _engineReads = null;
function setEnvironment(env) {
  if (env.builder) _B = env.builder;
  if (env.baseProfiles) _P = env.baseProfiles;
  if (env.engineReads) _engineReads = env.engineReads;
}

let _E = null;
/** Lukeeko moottori kentän? Tarkistus tekstistä (engine.js + ai.js), jotta raportti
    kertoo rehellisesti mitkä kirjoitetut kentät ovat vielä kuollutta dataa. */
function engineReads(field) {
  if (_engineReads) return _engineReads(field);
  if (!_E) {
    _E = ['engine.js', 'ai.js'].map(f => {
      const p = path.join(ROOT, 'js', f);
      return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
    }).join('\n');
  }
  return new RegExp('\\.' + field + '\\b').test(_E);
}

/* Perusprofiili: ensin sama avainkaava kuin import_profiles.js (faktio + slug(nimi));
   sivu ei aina kelpaa, koska osa katalogin sivuavaimista on muotoa "472b" ja
   import_profiles tallentaa Number(pg) = NaN. */
function baseFor(ref, className) {
  const P = baseProfiles();
  const H = helpers();
  const sh = builder().catalog.ships[String(ref)];
  if (sh) {
    const k = H.FACTION_OF[sh.fl] + '_' + H.slug(sh.nm);
    if (P.profiles[k] && P.profiles[k].name === sh.nm) return { key: k, p: P.profiles[k] };
  }
  const ks = P.byPage[Number(ref)] || [];
  const k = ks.find(x => P.profiles[x].name === className) || ks[0];
  return k ? { key: k, p: P.profiles[k] } : null;
}

/* ================================================================ LISTAT */

/** Builderin lista -> simulaattorin faktio (sama nimistö kuin import_profiles.js). */
const LIST_FACTION = [
  [/^Imperial Navy/i, 'imperial'],
  [/^Space Marines|^Grey Knights/i, 'spacemarines'],
  [/^Adeptus Mechanicus/i, 'admech'],
  [/Inquisition/i, 'inquisition'],
  [/^Rogue Traders/i, 'roguetraders'],
  [/^Chaos/i, 'chaos'],
  [/^Dark Eldar/i, 'darkeldar'],
  [/^Eldar/i, 'eldar'],
  [/^Orks/i, 'ork'],
  [/^Necrons/i, 'necron'],
  [/^Tyranids/i, 'tyranid'],
  [/^Tau/i, 'tau'],
  [/^Demiurg/i, 'demiurg'],
];
function factionOfList(L) {
  for (const [re, f] of LIST_FACTION) if (re.test(L.nm)) return f;
  throw new Error('listan faktio tuntematon: ' + L.nm);
}

/** own kymmenen faktiota -> builderin lista jota hänen rosterinsa käyttää (R7 4). */
const OWN_LISTS = {
  imperial: 'Imperial Navy — Bastion Fleets',
  spacemarines: 'Space Marines — Crusade',
  admech: 'Adeptus Mechanicus — Explorator',
  chaos: 'Chaos — Khorne',
  ork: 'Orks — Waaagh!',
  eldar: 'Eldar Corsairs — Later Gothic War',
  darkeldar: 'Dark Eldar — Pirates',
  necron: 'Necrons — Harvest Fleet',
  tau: 'Tau — Commerce Protection',
  tyranid: 'Tyranids — Hive Fleet',
};

function list(name) {
  const { catalog } = builder();
  const exact = catalog.lists.find(L => L.nm === name);
  if (exact) return exact;
  if (OWN_LISTS[name]) return list(OWN_LISTS[name]);
  const low = String(name).toLowerCase();
  const hit = catalog.lists.filter(L => L.nm.toLowerCase().includes(low));
  if (hit.length !== 1) {
    throw new Error('laivastolista ei yksiselitteinen: "' + name + '" (' + hit.length + ' osumaa' +
      (hit.length ? ': ' + hit.map(L => L.nm).join(', ') : '') + ')');
  }
  return hit[0];
}

/** Listan päivitysrivit upgradeId:n mukaan. */
const _upIdx = new WeakMap();
function upIndex(L) {
  if (_upIdx.has(L)) return _upIdx.get(L);
  const { DOMAIN } = builder();
  const m = new Map();
  L.secs.forEach((sec, si) => sec.ents.forEach((en, ei) => {
    if (en.k === 'up') m.set(DOMAIN.upgradeId(L.nm, sec.t, en.l), { si, ei, en, sec });
  }));
  _upIdx.set(L, m);
  return m;
}

/* ===================================================== VAIKUTUSLUOKITUS */

/* Optio tai päivitysrivi jolla on koneluettava vaikutus (builder muuttaa
   ratkaistua profiilia). Ilman näitä kenttiä vaikutus on vain proosaa: hinta
   lasketaan, mutta resolveUnit ei muuta statseja eikä aseita (R7 2.3 kohta 3). */
const OPTION_EFFECT_KEYS = ['aws', 'sw', 'swp', 'mod', 'set', 'del', 'add', 'qty'];
const UPGRADE_EFFECT_KEYS = ['mod', 'swp', 'add', 'set', 'sw'];

/**
 * Proosaostot joiden vaikutus kirjoitetaan profiiliin tässä käsin. Jokainen rivi
 * on luettu kirjasta (sivu kentässä page). engine: true = nykyinen moottori lukee
 * kentän; muut ovat R2 7.1:n mukaisia kenttiä joita moottori ei vielä lue
 * (raportoidaan approksimaatioina).
 *   on: 'ship' = aluksen oma optio/päivitys, 'cmd' = komentajan päivitys (vaikuttaa lippulaivaan),
 *       'cmdrow' = komentajarivi itse
 */
const HANDLED = [
  { on: 'ship', re: /Sepulchre/i, page: 'Fleets s. 400, 404',
    note: 'Sepulchre: automaattinen Ld 10 ja 20 cm ordnance-tuho 4+',
    partial: 'Sepulchren Ld-testihyökkäys (kohteen Ld −1 ja käskylukko, s. 400) puuttuu moottorista (R2 5.2 #9)',
    fields: ['ldFixed', 'sepulchre'], apply: p => { p.ldFixed = 10; p.sepulchre = 20; } },
  { on: 'cmdrow', re: /^Archmagos/i, page: 'Fleets s. 124', note: 'Archmagos',
    partial: 'Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit',
    fields: [], apply: () => {} },
  { on: 'cmdrow', re: /Mesme/i, page: 'Fleets s. 453; Rulebook s. 159', note: "Kor'O'Mesme: lippulaivan koneilla Excellent Pilots",
    fields: ['excellentPilots'], apply: p => { p.excellentPilots = true; } },
  { on: 'any', re: /Improved Logic Engines/i, page: 'Fleets s. 453; Rulebook s. 158',
    note: 'Improved Logic Engines: ei −1 Ld:tä blast markereista', fields: ['ignoreBlastLd'], apply: p => { p.ignoreBlastLd = true; } },
  { on: 'ship', re: /Mimic engines/i, page: 'Fleets s. 343',
    note: 'Mimic Engines: liike pystytyksen jälkeen ja 1. vuoron piilo (ei tyranideja/Necroneja vastaan)', fields: ['mimic'], apply: p => { p.mimic = true; } },
  { on: 'cmd', re: /^Extra Power Fields$/i, page: 'Fleets s. 366',
    note: 'Warlordin aluksen kilvet +1', fields: ['shields'],
    apply: p => { p.shields += 1; if (p.defence && p.defence.kind === 'shields') p.defence.shields = p.shields; } },
  { on: 'cmdrow', re: /^Ork Warlord/i, page: 'Fleets s. 366',
    note: 'Warlordin alus tuplaa boarding-arvonsa', fields: ['boardingValueMultiplier'], apply: p => { p.boardingValueMultiplier = 2; } },
  { on: 'any', re: /Mark of Khorne/i, page: 'Fleets s. 244',
    note: 'Mark of Khorne: boarding-arvo kaksinkertainen', fields: ['boardingValueMultiplier'], apply: p => { p.boardingValueMultiplier = 2; } },
  { on: 'any', re: /Chosen Terminators/i, page: 'Fleets s. 224, 244',
    note: 'Chosen Terminators: teleportti-H&R kahdella nopalla, parempi', fields: ['teleportDice'], apply: p => { p.teleportDice = 2; } },
  /* Orkkien Gubbins, Warlordin päivitykset ja klaanit (21.10.2026, TULKINNAT T-ORK-8). Kustannus tulee builderista;
     tässä vain moottorin lukema vaikutus. Space Hulkin tuplahintaiset rivit osuvat samoihin regexeihin. */
  { on: 'any', re: /^Maniac Gunners/i, page: 'Fleets s. 366, 371', note: 'Maniac Gunners: gunz-tulivoiman uusinta',
    fields: ['maniacGunners'], apply: p => { p.maniacGunners = true; } },
  { on: 'any', re: /^Looted Torpedoes/i, page: 'Fleets s. 366, 371', note: 'Looted Torpedoes: torpedovahvuuden uusinta',
    fields: ['lootedTorps'], apply: p => { p.lootedTorps = true; } },
  { on: 'any', re: /^Mega-?armou?red Boarding Parties/i, page: 'Fleets s. 366, 371', note: 'Mega-armoured Boarding Parties: +1 boarding',
    partial: 'hit-and-run-bonus ei mallinnettu (orkit eivät teleporttaa ilman Tellyportaa)',
    fields: ['boardingMod'], apply: p => { p.boardingMod = (p.boardingMod || 0) + 1; p.boardingModNote = 'Mega-armoured'; } },
  { on: 'any', re: /^Mad Meks/i, page: 'Fleets s. 366, 371', note: 'Mad Meks: korjausnoppien uusinta',
    fields: ['madMeks'], apply: p => { p.madMeks = true; } },
  { on: 'any', re: /^Prow Ram/i, page: 'Fleets s. 370-371', note: 'Prow Ram: +1 Ld rammaukseen ja 1 osuma ennen noppia',
    fields: ['ramLdBonus', 'prowRam'], apply: p => { p.ramLdBonus = (p.ramLdBonus || 0) + 1; p.prowRam = true; } },
  { on: 'any', re: /^Soopa Boostas/i, page: 'Fleets s. 370', note: 'Soopa Boostas: All Ahead Full 4D6 (+5 cm builderin mod)',
    withMod: true, fields: ['aafDice'], apply: p => { p.aafDice = 4; } },
  { on: 'any', re: /^Looted Lances/i, page: 'Fleets s. 371', note: 'Looted Lances: heavy gunz → Str 2 lanssi (30 cm, escort 15 cm)',
    fields: ['weapons'], apply: p => {
      p.weapons = p.weapons.map(w => (w.type === 'battery' && /heavy gunz/i.test(w.name || '')
        ? Object.assign({}, w, { type: 'lance', str: 2, range: p.type === 'Escort' ? 15 : 30, fp: undefined, fpDice: undefined, name: (w.name || '') + ' (Looted Lances)' })
        : w));
    } },
  { on: 'any', re: /^Clan: Goffs/i, page: 'Fleets s. 369', note: 'Goffs: +1 boarding ja +1 Ld rammaukseen',
    fields: ['boardingMod', 'ramLdBonus'], apply: p => { p.boardingMod = (p.boardingMod || 0) + 1; p.boardingModNote = 'Goffs'; p.ramLdBonus = (p.ramLdBonus || 0) + 1; } },
  { on: 'any', re: /^Clan: Bad Moonz/i, page: 'Fleets s. 369', note: 'Bad Moonz: Maniac Gunners koko skwadronille',
    fields: ['maniacGunners'], apply: p => { p.maniacGunners = true; } },
  { on: 'any', re: /^Clan: Snakebites/i, page: 'Fleets s. 369', note: 'Snakebites: +1 Brace for Impact -testiin',
    fields: ['braceLdBonus'], apply: p => { p.braceLdBonus = (p.braceLdBonus || 0) + 1; } },
  { on: 'any', re: /Chaos Space Marine crew/i, page: 'Fleets s. 224–225, 244',
    note: 'Chaos Space Marine -miehistö (+1 Ld max 10, +2 boarding, vihollisen H&R −1)', fields: ['csmcCrew'], apply: p => { p.csmcCrew = true; } },
];
function handledFor(on, label) {
  return HANDLED.find(h => (h.on === on || h.on === 'any') && h.re.test(label)) || null;
}

/** Aluksen option metatieto (sel.sh.ol, myös johdetut kuten Venerable-refit). */
function optionEntry(sel, id) {
  return ((sel.sh && sel.sh.ol) || []).find(o => o.id === id) || null;
}
function optionHasEffect(o) { return !!o && OPTION_EFFECT_KEYS.some(k => o[k] != null); }
function upgradeHasEffect(en) { return !!en && UPGRADE_EFFECT_KEYS.some(k => en[k] != null); }

/* ======================================================== KÄÄNTÄMINEN */

const SIM_KEYS = ['tag', 'squad', 'flagship', 'label', 'mods', 'note', 'ldParent'];

function isCanonical(u) { return !!(u && typeof u === 'object' && u.schemaVersion != null && u.entry); }

/** units[]-alkio -> { intent (kanoninen), meta (sim-kentät) } */
function compileUnit(L, u, where) {
  const { DOMAIN, catalog } = builder();
  where = where || '';
  if (isCanonical(u)) {
    const intent = clone(u);
    const meta = Object.assign({}, intent.sim || {});
    delete intent.sim;
    if (intent.entry.list !== L.nm && !intent.role) {
      throw new Error(where + ': intentin lista "' + intent.entry.list + '" ei ole laivaston lista "' + L.nm + '" eikä intentillä ole roolia (reserve/ally)');
    }
    return { intent, meta };
  }
  if (!u || typeof u !== 'object' || !u.row) throw new Error(where + ': yksikkö ei ole kanoninen intent eikä tiivis rivi ({row: ...})');
  const meta = {};
  for (const k of SIM_KEYS) if (u[k] !== undefined) meta[k] = u[k];
  const SL = u.list ? list(u.list) : L;          // reservi/liittolainen toiselta listalta
  const r = rx(u.row), sr = u.sec ? rx(u.sec) : null;
  const hits = [];
  SL.secs.forEach((sec, si) => {
    if (sr && !sr.test(sec.t)) return;
    sec.ents.forEach((en, ei) => { if (en.k !== 'up' && r.test(en.l)) hits.push({ si, ei, en, sec }); });
  });
  if (!hits.length) throw new Error(where + ': riviä ei löydy listalta ' + SL.nm + ': ' + u.row);
  let hit = hits[0];
  if (hits.length > 1) {
    const exact = hits.filter(h => h.en.l.toLowerCase() === String(u.row).replace(/^\^|\$$/g, '').toLowerCase());
    if (exact.length === 1) hit = exact[0];
    else if (!hits.every(h => h.en.l === hits[0].en.l && h.en.r === hits[0].en.r)) {
      throw new Error(where + ': rivi "' + u.row + '" osuu useaan riviin: ' +
        hits.map(h => h.sec.t + ' / ' + h.en.l).join('; ') + ' (tarkenna row tai anna sec)');
    }
  }
  const en = hit.en;
  const intent = {
    schemaVersion: 2,
    entry: { list: SL.nm, section: hit.sec.t, label: en.l },
    ref: en.r == null ? null : String(en.r),
    hull: en.hc ? String(en.r) : null,
    hulls: u.n || 1, name: u.name || '', note: '', adjust: 0,
    custom: en.p == null && !en.hc && en.k !== 'cmd' ? 0 : null,
    members: [], options: {}, upgrades: {},
  };
  if (u.role) intent.role = u.role;
  const ctx = { list: SL, host: L };
  if (u.hull) {
    const tr = DOMAIN.transition(intent, { type: 'hull', ref: String(u.hull) }, { list: SL }, catalog);
    Object.assign(intent, tr.intent);
  }
  let sel = DOMAIN.selectionOf(intent, ctx, catalog);
  /* pakolliset ja oletuspäivitykset kuten sovelluksen addUnit (esim. Mechanicus
     turret refit, Warmasterin Mark of Khorne) */
  for (const k of DOMAIN.requiredUpgradeKeys(sel).concat(DOMAIN.defaultUpgradeKeys(sel))) {
    const q = k.split(':'); const sec = SL.secs[+q[0]];
    intent.upgrades[DOMAIN.upgradeId(SL.nm, sec.t, sec.ents[+q[1]].l)] = 'take';
  }
  sel = DOMAIN.selectionOf(intent, ctx, catalog);
  const offered = DOMAIN.optionsOf(sel);
  const findOpt = (t) => {
    const byId = offered.filter(o => o.id === t);
    if (byId.length) return byId[0];
    const re = rx(t);
    const m = offered.filter(o => re.test(o.text || ''));
    if (m.length !== 1) {
      throw new Error(where + ': optio "' + t + '" ' + (m.length ? 'ei yksiselitteinen (' + m.length + ' osumaa)' : 'ei löydy') +
        ' riviltä ' + en.l + '; tarjolla: ' + offered.map(o => '[' + o.id + '] ' + String(o.text).slice(0, 60)).join(' | '));
    }
    return m[0];
  };
  for (const t of u.opts || []) intent.options[findOpt(t).id] = { state: 'take', qty: 1 };
  for (const [t, q] of u.optQty || []) intent.options[findOpt(t).id] = { state: 'take', qty: q };
  for (const t of u.ups || []) intent.upgrades[findUpgrade(SL, t, hit.si, hit.ei, where)] = 'take';
  return { intent, meta };
}

/** Päivitysrivi: ensin tähän riviin kohdennettu (at), sitten kohdentamaton. */
function findUpgrade(L, t, si0, ei0, where) {
  const idx = upIndex(L);
  if (typeof t === 'string' && idx.has(t)) return t;
  const re = rx(t);
  const targeted = [], free = [];
  for (const [id, x] of idx) {
    if (!re.test(x.en.l)) continue;
    if (x.en.at && x.en.at.length) { if (x.en.at.some(a => a[0] === si0 && a[1] === ei0)) targeted.push(id); }
    else free.push(id);
  }
  const pick = targeted.length ? targeted : free;
  if (pick.length !== 1) {
    throw new Error(where + ': päivitys "' + t + '" ' + (pick.length ? 'ei yksiselitteinen: ' + pick.map(x => x.split('\u0001').slice(1).join(' / ')).join('; ') : 'ei löydy listalta ' + L.nm));
  }
  return pick[0];
}

/* ============================================================ TUOMIO */

/**
 * Laillisuustuomio: kaikki builderin fleet-tarkistukset läpi, ei yksikköissueita
 * jotka pudottavat rivin pisteistä (upgrade.* / option.*) tai ovat virheitä, eikä
 * yhtään manualChecks()-rikettä. warn-rivit (esim. "Planet Killer [none]") ovat
 * tilatietoa eivätkä hylkää (R7 5.4).
 */
function verdict(L, limit, intents) {
  const { DOMAIN, catalog } = builder();
  const F = DOMAIN.resolveFleet({ list: L.nm, limit, units: intents }, catalog);
  const failed = F.checks.filter(c => !c.ok);
  const unitIssues = [], unitWarnings = [];
  F.units.forEach((U, i) => (U && U.issues || []).forEach(x => {
    const rec = { i, code: x.code, severity: x.severity, msg: x.message, page: x.sourcePage || null };
    if (x.severity === 'error' || /^upgrade\.|^option\./.test(x.code)) unitIssues.push(rec);
    else unitWarnings.push(rec);
  }));
  const manual = manualChecks(L, F);
  return {
    F, failed, unitIssues, unitWarnings, manual, points: F.totals.points,
    ok: failed.length === 0 && unitIssues.length === 0 && manual.length === 0,
  };
}

/**
 * Kirjan "must"-lauseet joita builderin validaattori ei valvo (R7 5.4). Vain ne,
 * joihin satunnaisgeneraattori voi oikeasti törmätä. Palauttaa rikkeet.
 */
function manualChecks(L, F) {
  const out = [];
  /* Fleets s. 105 (Strike Cruiser, SPECIAL): "At a minimum, as many strike cruisers
     in the fleet must be armed with their basic weapons as listed above as all other
     variants (with replaced launch bays and/or prow bombardment cannon) combined." */
  let basic = 0, variant = 0;
  for (const U of F.units) {
    if (!U || U.kind !== 'ship' || String(U.ref) !== '105') continue;
    const isVariant = (U.options || []).some(o => o.state === 'take' &&
      /replace its (launch bays|prow bombardment cannon)/i.test(o.text || ''));
    if (isVariant) variant += U.hulls; else basic += U.hulls;
  }
  if (variant > basic) {
    out.push({ t: 'Strike cruisers: perusaseistus vs variantit', v: basic + ' / ' + variant, page: 'Fleets s. 105',
      s: 'At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined.' });
  }
  /* Fleets s. 430–431: "A hive ship must be armed with weapons chosen from the following
     list", sama lause cruiserille, Vanguardille, escort dronelle ja Krakenille ("must be
     armed with one weapon"). Builder hyväksyy aseettoman bio-aluksen. Luenta: vähintään
     yksi listan ase (sallivin; prow + thorax -pakkoa ei tulkita). Drone-fireship
     ("Instead of taking one of the above", s. 437) kelpaa aseeksi. */
  for (const U of F.units) {
    if (!U || U.kind !== 'ship' || !/^TYRANID/i.test(String(U.source && U.source.faction || ''))) continue;
    if (!/^(HIVE SHIP|CRUISER|KRAKEN|VANGUARD|ESCORT DRONE)/i.test(U.className)) continue;
    const armed = (U.options || []).some(o => o.state === 'take' &&
      /^(Prow|Thorax|Port\/starboard set \d|Weapon) — |fireship/i.test(o.text || ''));
    if (!armed) {
      out.push({ t: U.className + ': ei asetta', v: '0 / 1 min', page: 'Fleets s. 430–431',
        s: 'A Tyranid ' + U.className.toLowerCase() + ' must be armed with weapons chosen from the list.' });
    }
  }
  return out;
}

/** Ihmisluettava selitys laittomuudesta (mikä sääntö, mikä sivu jos tiedossa). */
function explain(L, v) {
  const lines = [];
  for (const c of v.failed) {
    lines.push('  sääntö "' + c.t + '" [' + c.v + '] (' + L.nm + ', lista s. ' + L.pg + ')' + (c.s ? ': ' + c.s : ''));
  }
  for (const x of v.unitIssues) {
    const U = v.F.units[x.i];
    lines.push('  yksikkö #' + x.i + ' ' + (U ? (U.className || U.entry && U.entry.label) : '?') + ': ' + x.code +
      (x.page ? ' (s. ' + x.page + ')' : '') + ' — ' + x.msg);
  }
  for (const m of v.manual) lines.push('  sääntö "' + m.t + '" [' + m.v + '] (' + m.page + '): ' + m.s);
  return lines.join('\n');
}

/* ================================================= PROFIILIMUUNNOS */

/** Builderin ratkaiseman rivin vahvuus on SUMMA, kun count > 1 (DOMAIN_CONTRACT):
    esim. hive shipin kolme P/S-hangaarisettiä = "3 / 3 squadrons". Rosteripolku
    (tools/import_builds.js) monistaa yhden kappaleen aseen count kertaa, joten
    tässä palautetaan yhden kappaleen rivi. null = summaa ei voi jakaa tasan
    (esim. noppavahvuus); silloin ase pidetään yhtenä summattuna aseena. */
function perInstanceRow(a, count) {
  if (!(count > 1)) return a;
  const s = String(a[2] == null ? '' : a[2]).trim();
  const div = (n) => (Number(n) % count === 0 ? Number(n) / count : null);
  let m, out = null;
  if ((m = /^(\d+)$/.exec(s))) {
    const v = div(m[1]);
    if (v != null) out = String(v);
  } else if ((m = /^(\d+)\s*\/\s*(\d+)(\s*squadrons?)$/i.exec(s))) {
    const x = div(m[1]), y = div(m[2]);
    if (x != null && y != null) out = x + ' / ' + y + m[3];
  } else if ((m = /^(\d+)(\s*squadrons?)$/i.exec(s))) {
    const v = div(m[1]);
    if (v != null) out = v + m[2];
  }
  return out == null ? null : [a[0], a[1], out, a[3]];
}

/** Builderin aserivi w = { a: [nimi, kantama, vahvuus, kaari], i: aw-indeksi, count }
    -> simulaattorin aseet. Jäsennys on SAMA funktio kuin tools/import_profiles.js:ssä
    (weapon_parse.parseWeaponRow: tyranidien koneet ja prow/thorax-sijainti, P/S-
    hangaarien jako, kontaktiaseiden purku, Necron Portal -> portals, lightning arc,
    particle whip, Tau-ohjukset, Impaler, boarding-torpedot ...), ja count > 1
    monistetaan samassa järjestyksessä kuin tools/import_builds.js (jokainen jäsennetty
    ase count kertaa peräkkäin). Kalibrointikorjaukset kohta 7: aiempi oma jäsennin
    jäi jälkeen import_profiles.js:n vaiheen 2a korjauksista. */
function weaponsFromRow(w, faction, optLoc, gaps) {
  const H = helpers();
  const a = w.a.slice();
  /* Option vaihtorivit voivat kirjoittaa kaaren välilyönnein ("Left / Front / Right",
     Fleets s. 105 ja 150); perusrivien muoto on "Left/front/right". */
  if (H.ARC_OF[a[3]] === undefined) {
    const s = String(a[3] || '').trim().replace(/\s*\/\s*/g, '/');
    const n = s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    if (H.ARC_OF[n] !== undefined) a[3] = n;
  }
  const count = Math.max(1, Number(w.count) || 1);
  let one = perInstanceRow(a, count), times = count;
  if (!one) {
    one = a; times = 1;
    gaps.push({ weapon: a[0], type: H.classify(a[0]), soft: true,
      why: count + ' kpl yhtenä aseena: summattua vahvuutta ' + a[2] + ' ei voi jakaa tasan' });
  }
  let k = 0;
  const parsed = H.parseWeaponRow(one, w.i, faction, optLoc, gaps, () => 'w' + (k++));
  const out = [];
  for (const x of parsed) for (let t = 0; t < times; t++) out.push(clone(x));
  return out;
}

/** Yhteensopivuus: yksittäinen aserivi ilman optiotaulua (count 1). */
function weaponFromRow(raw, faction, gaps) {
  return weaponsFromRow({ a: raw, i: 0, count: 1 }, faction, {}, gaps).map(x => { delete x.id; delete x.aw; return x; });
}

/**
 * ResolvedUnit (kind 'ship') -> yhden rungon profiili (ilman pisteitä ja avainta).
 * Perusprofiili (faktioliput hive/noCnh/starPulse/screensHive/highlights/defence/
 * boardingDefenceBonus/Tau-kentät …) tulee js/profiles.generated.js:stä sivun mukaan;
 * statsit ja aseet tulevat resolveUnitista ja jäsennetään weapon_parse.js:llä.
 */
/* "Special"-kääntökyky (21.10.2026). Vain Eldar kääntyy vapaasti ja liikkuu toisen kerran (Fleets s. 302);
   aiemmin kaikki "Special"-alukset saivat Eldarin liikkeen (freeTurn), myös Defence-tyypin liikkuvat:
     'rok'  = tasan 10 cm suoraan, ei käänny, All Ahead Full = +2D6 cm mihin suuntaan tahansa (vähintään
              10 cm sivulle → uusi kulkusuunta); ei hidastu crippledinä eikä blast markereista
              (Rok s. 393, Stryxis s. 196, Kroot Warsphere s. 494)
     'hulk' = tasan 10 cm suoraan, 45° käännös liikkeen lopussa vain joka toisessa liikevaiheessa, ei CTNH/BR,
              AAF ei anna lisämatkaa (Ork hulk s. 390, Chaos Space Hulk s. 286)
     'omni' = liikkuu mihin suuntaan tahansa kääntymättä (Eldarin tapaan) mutta ilman toista liikettä
              (Activated Blackstone Fortress s. 284 "up to 10 cm", Nicassar Caravan s. 492 "no more, no less")
   Vaurio: critMode 'damage' = kriittinen on +1 vaurio, catastrophicMode 'blast4' = hajoaa 4 blast markeriksi
   (Rok s. 393, Warsphere s. 494, Nicassar s. 492); Ork hulk: oma kriittitaulukko ja katastrofi (s. 391), ei
   crippled-tilaa, Ld aina 6, Warlord ei tuplaa boarding-arvoa (s. 390). Chaos Space Hulkin ja Stryxiksen
   vaurio- ja Ld-säännöt ovat vielä yleiset (vain liike korjattu). */
const SPECIAL_MOVERS = [
  { re: /^ORK HULK$/i, p: { moveMode: 'hulk', turn: 45, fixedMove: 10, noCnh: true, noBr: true, noAaf: true, noSpeedLoss: true,
    noCripple: true, ldFixed: 6, critMode: 'orkHulk', catastrophicMode: 'spaceHulk', noWarlordBoardingDouble: true,
    upgradeOneSystem: true } },
  { re: /^CHAOS SPACE HULK$/i, p: { moveMode: 'hulk', turn: 45, fixedMove: 10, noCnh: true, noBr: true, noAaf: true, noSpeedLoss: true } },
  { re: /^ROK$/i, p: { moveMode: 'rok', turn: 0, fixedMove: 10, noCnh: true, noBr: true, aafSlide: true, noSpeedLoss: true,
    critMode: 'damage', catastrophicMode: 'blast4' } },
  { re: /^(KROOT )?WARSPHERE$/i, p: { moveMode: 'rok', turn: 0, fixedMove: 10, noCnh: true, noBr: true, aafSlide: true, noSpeedLoss: true,
    critMode: 'damage', catastrophicMode: 'blast4' } },
  { re: /^STRYXIS CARAVAN VESSEL$/i, p: { moveMode: 'rok', turn: 0, fixedMove: 10, noCnh: true, noBr: true, aafSlide: true, noSpeedLoss: true } },
  { re: /^ACTIVATED BLACKSTONE FORTRESS$/i, p: { moveMode: 'omni', freeTurn: true, turn: 180, noSecondMove: true, noCnh: true, noBr: true, noAaf: true } },
  { re: /^CARAVAN$/i, p: { moveMode: 'omni', freeTurn: true, turn: 180, noSecondMove: true, fixedMove: 10, noCnh: true, noBr: true, noAaf: true,
    noSpeedLoss: true, catastrophicMode: 'blast4' } },
];
function specialTurnRules(className) {
  const r = SPECIAL_MOVERS.find(x => x.re.test(String(className || '').trim()));
  return r ? clone(r.p) : { freeTurn: true, turn: 180 };
}

function shipProfile(U, fleetFaction) {
  const H = helpers();
  const base = baseFor(U.ref, U.className);
  if (!base) throw new Error('simulaattorilla ei ole perusprofiilia sivulle ' + U.ref + ' (' + U.className + ') — aja node tools/import_profiles.js');
  const p = clone(base.p);
  delete p.altWeapons;            // builder ratkaisee DE:n vaihtoehtoiset aseet itse (E5)
  const shipFaction = p.faction;
  const gaps = [];
  p.faction = fleetFaction;
  p.hits = Number(U.stats.hits);
  if (!(p.hits > 0)) throw new Error(U.className + ': hits ei luku (' + U.stats.hits + ')');
  const sp = H.solarSpeeds(U.stats.speed);
  if (sp.speeds) { p.speeds = sp.speeds; p.solarSails = true; p.speed = sp.speed; }
  else p.speed = H.num(U.stats.speed, base.p.speed);
  if (/special/i.test(String(U.stats.turns || ''))) { delete p.freeTurn; Object.assign(p, specialTurnRules(U.className)); }
  else p.turn = H.num(U.stats.turns, base.p.turn);
  const def = H.parseDefence(U.stats.shields);
  p.shields = def.shields;
  /* Perusprofiilin puolustusolio säilytetään (siinä voi olla käsin kuratoituja
     kenttiä, esim. Kraken 4+ s. 435); vain kilpimäärä päivitetään. */
  if (!base.p.defence || base.p.defence.kind === def.kind) p.defence = Object.assign({}, base.p.defence || {}, def);
  else if (def.kind === 'shields') p.defence = def;
  p.turrets = H.num(U.stats.turrets, 0);
  /* Sporet vain jos perusprofiililla on ne (Kraken: "no spore cysts", s. 435). */
  if (base.p.spores != null) p.spores = p.turrets;
  const arm = H.parseArmour(U.stats.armour);
  if (arm) p.armour = arm;
  /* Tyranidien prow/thorax-sijainnit luetaan rungon optiotaulusta kuten
     import_profiles.js:ssä (aw-indeksit ovat samat, Fleets s. 423). */
  const sh = builder().catalog.ships[String(U.ref)];
  const optLoc = sh ? H.optLocOf(sh, shipFaction) : {};
  const weapons = [];
  for (const w of U.weapons || []) {
    if (w.state !== 'active') continue;
    /* count > 1: a[2] on SUMMA (DOMAIN_CONTRACT); weaponsFromRow jakaa ja monistaa. */
    for (const x of weaponsFromRow(w, shipFaction, optLoc, gaps)) {
      x.id = 'w' + weapons.length;
      x.aw = w.i;
      weapons.push(x);
    }
  }
  p.weapons = weapons;
  return { p, gaps, baseKey: base.key };
}

/* ================================================== KOMENTAJASIJOITUS */

/**
 * Komentajan oletuslippulaiva kirjan sijoitussäännön mukaan (R7 3.5). Kirjan oletus
 * (Fleets s. 11) on vapaa valinta ennen peliä; listakohtaiset rajoitukset:
 *   SM Master of the Fleet: battle barge jos on (s. 98), venerable sallittu
 *   AdMech: capital (s. 124); Veneratus -> Ark Mechanicus jos on
 *   Chaos Warmaster: kallein alus (s. 232–248)
 *   Tau Kor'O'Mesme: Custodian (s. 453)
 * Muuten kallein capital jolla ei vielä ole komentajaa (vapaa valinta = tämä työkalun
 * oletus, ei kirjan sääntö); explisiittinen flagship-tag voittaa aina.
 */
function defaultFlagship(L, cmdU, ships, taken) {
  const label = (cmdU.entry && cmdU.entry.label) || cmdU.className || '';
  const perHull = s => s.U.points / Math.max(1, s.U.hulls);
  const byCost = arr => arr.slice().sort((a, b) => perHull(b) - perHull(a) || a.ui - b.ui);
  const free = ships.filter(s => !taken.has(s.ui));
  const pool = free.length ? free : ships;
  const caps = pool.filter(s => !s.escort);
  const pick = (arr) => (arr.length ? byCost(arr)[0] : null);
  let s = null;
  if (/Master of the Fleet/i.test(label)) {
    s = pick(caps.filter(x => /battle barge/i.test(x.U.entry.section) && !/venerable/i.test(x.U.entry.label))) ||
        pick(caps.filter(x => /battle barge|fortress/i.test(x.U.entry.section + ' ' + x.U.entry.label)));
  } else if (/Veneratus/i.test(label)) {
    s = pick(caps.filter(x => /ARK MECHANICUS/i.test(x.U.className)));
  } else if (/Mesme/i.test(label)) {
    s = pick(caps.filter(x => /CUSTODIAN/i.test(x.U.className)));
  } else if (/^Chaos/i.test(L.nm) && /Warmaster/i.test(label)) {
    s = pick(pool);                              // "the most expensive ship"
  }
  return s || pick(caps) || pick(pool);
}

/* ================================================== LAIVASTOMUUNNOS */

function distribute(total, n) {
  const base = Math.floor(total / n), extra = total - base * n;
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
}

/**
 * Laivastomäärittely -> { id, profiles, roster, verdict, report }.
 * Laiton lista heittää virheen (ellei o.allowIllegal).
 *   def = { id, name?, list, limit?, units: [...], note? }
 */
function buildFleet(def, o) {
  o = o || {};
  const { DOMAIN, catalog, catalogSha } = builder();
  if (!def || typeof def !== 'object') throw new Error('laivastomäärittely ei ole olio');
  const id = String(def.id || '');
  if (!/^[A-Za-z0-9_]+$/.test(id)) throw new Error('laivaston id puuttuu tai sisältää kiellettyjä merkkejä ([A-Za-z0-9_]): ' + id);
  const where = 'laivasto ' + id;
  const L = list(def.list);
  const limit = Number(def.limit || 1200);
  const faction = def.faction || factionOfList(L);
  if (!Array.isArray(def.units) || !def.units.length) throw new Error(where + ': units puuttuu tai on tyhjä');

  const compiled = def.units.map((u, i) => compileUnit(L, u, where + ' yksikkö #' + i));
  const intents = compiled.map(c => c.intent);
  const v = verdict(L, limit, intents);
  if (!v.ok && !o.allowIllegal) {
    const e = new Error(where + ' (' + L.nm + ', ' + v.points + ' / ' + limit + ' p) EI OLE LAILLINEN:\n' + explain(L, v));
    e.verdict = v;
    throw e;
  }
  const F = v.F;
  const unitSum = F.units.reduce((n, U) => n + (U ? U.points : 0), 0);
  if (unitSum !== F.totals.points) throw new Error(where + ': yksiköiden pisteet ' + unitSum + ' ≠ resolveFleet ' + F.totals.points);

  const approx = [];           // { kind, unit, text }
  const notes = [];
  const addApprox = (kind, unit, text) => approx.push({ kind, unit, text });

  /* ---- alukset ---- */
  const ships = [];            // { ui, ix (intent-indeksi), U, meta, escort, hulls:[{pts, extra}], prof, gaps }
  const others = [];           // komentajat ja hullittomat rivit
  F.units.forEach((U, ix) => {
    const meta = compiled[ix].meta;
    if (!U) throw new Error(where + ' yksikkö #' + ix + ': resolveUnit palautti tyhjää');
    if (U.kind === 'ship') ships.push({ ui: ships.length, ix, U, meta, escort: !!U.squadron });
    else others.push({ ix, U, meta });
  });
  if (!ships.length) throw new Error(where + ': laivastossa ei ole yhtään alusta');

  const tagOf = new Map();
  for (const s of ships) if (s.meta.tag) {
    if (tagOf.has(s.meta.tag)) throw new Error(where + ': tag "' + s.meta.tag + '" esiintyy kahdesti');
    tagOf.set(s.meta.tag, s);
  }

  for (const s of ships) {
    const U = s.U;
    const conv = shipProfile(U, faction);
    s.prof = conv.p; s.gaps = conv.gaps;
    s.extra = {};               // lippulaiva- ja yksikkökentät, vain ensimmäiselle rungolle
    s.pts = distribute(U.points, Math.max(1, U.hulls));
    const SL = intents[s.ix].entry.list === L.nm ? L : list(intents[s.ix].entry.list);   // reservi/liittolainen
    const sel = DOMAIN.selectionOf(intents[s.ix], { list: SL, host: L }, catalog);
    const tag = U.className + (U.hulls > 1 ? ' ×' + U.hulls : '');
    for (const g of conv.gaps) {
      addApprox(g.soft ? 'ase-pehmeä' : 'ase', tag, g.weapon + ': ' + g.why);
    }
    /* Tyranid-Ld (Fleets s. 416, 430): ostettu kiinteä arvo rivin nimessä / päivityksessä */
    const ldRow = /\(Ld (\d+)\)/i.exec(U.entry.label || '');
    if (ldRow) s.prof.ldFixed = Number(ldRow[1]);
    /* optiot */
    for (const op of U.options || []) {
      if (op.state !== 'take') continue;
      const oe = optionEntry(sel, op.id);
      if (optionHasEffect(oe)) continue;
      const h = handledFor('ship', op.text || '');
      if (h) { h.apply(s.prof); noteHandled(h, tag, op.text, addApprox); continue; }
      addApprox('proosa', tag, 'optio "' + String(op.text).slice(0, 80) + '" (+' + op.cost + ' p): hinta mukana, vaikutusta ei mallinneta');
    }
    /* päivitykset */
    for (const up of U.upgrades || []) {
      if (up.state !== 'take') continue;
      const ue = upIndex(SL).get(up.id) || upIndex(L).get(up.id);
      const en = ue ? ue.en : null;
      /* Rivin re-rollit ja Imperativet ostetaan kerran per YKSIKKÖ (ei per runko):
         ne kirjataan ensimmäiselle rungolle. */
      if (up.rerolls > 0) {
        if (up.fleetWide) continue;            // fleetRerolls() laskee nämä
        s.extra.unitCmd = s.extra.unitCmd || { title: up.label, rerolls: 0, scope: 'fleet' };
        s.extra.unitCmd.rerolls += up.rerolls;
        continue;
      }
      const ld = /^Increase to Ld (\d+)/i.exec(up.label);
      if (ld) { s.prof.ldFixed = Number(ld[1]); continue; }
      if (/Hive Mind Imperative/i.test(up.label)) {
        s.extra.unitCmd = s.extra.unitCmd || { title: up.label, rerolls: 0, scope: 'fleet' };
        s.extra.unitCmd.imperatives = (s.extra.unitCmd.imperatives || 0) + 1;
        continue;
      }
      /* withMod: builderin mod (esim. +5 cm) ja lisäksi käsin kirjoitettu osa (Soopa Boostasin 4D6 AAF). */
      if (upgradeHasEffect(en)) {
        const hm = handledFor('ship', up.label);
        if (hm && hm.withMod) { hm.apply(s.prof); noteHandled(hm, tag, up.label, addApprox); }
        continue;
      }
      const h = handledFor('ship', up.label);
      if (h) { h.apply(s.prof); noteHandled(h, tag, up.label, addApprox); continue; }
      addApprox('proosa', tag, 'päivitys "' + up.label + '" (+' + up.cost + ' p): hinta mukana, vaikutusta ei mallinneta');
    }
  }

  /* ---- komentajat ja hullittomat rivit ---- */
  const taken = new Set();
  let flagshipUi = null;
  for (const c of others) {
    const U = c.U;
    if (U.kind !== 'commander') {
      /* Rivi jolla ei ole runkoa eikä komentajaa (esim. laivastotason osto):
         pisteet lippulaivalle (Fleets s. 11: parannukset kuuluvat VP:hen). */
      const tgt = flagshipUi != null ? ships[flagshipUi] : defaultFlagship(L, U, ships, new Set());
      tgt.pts[0] += U.points;
      addApprox('proosa', U.entry.label, 'laivastotason rivi (+' + U.points + ' p) kirjattu aluksen ' + tgt.U.className + ' pisteisiin; vaikutusta ei mallinneta');
      continue;
    }
    let s;
    if (c.meta.flagship) {
      s = tagOf.get(c.meta.flagship);
      if (!s) throw new Error(where + ': komentajan ' + U.entry.label + ' flagship "' + c.meta.flagship + '" ei ole minkään aluksen tag');
    } else {
      s = defaultFlagship(L, U, ships, taken);
    }
    taken.add(s.ui);
    if (flagshipUi == null) flagshipUi = s.ui;
    s.pts[0] += U.points;                        // Fleets s. 11: komentaja kuuluu aluksen VP-arvoon
    const ex = s.extra;
    ex.commander = (ex.commander ? ex.commander + ' + ' : '') + U.entry.label;
    const lead = U.leadership;
    if (lead && lead.kind === 'fixed') ex.ldFixed = lead.value;
    else if (lead && lead.kind === 'modifier') { ex.ldAdd = lead.value; ex.ldAddCap = lead.max == null ? 10 : lead.max; }
    const rr = U.rerolls ? U.rerolls.total : 0;
    const selfOnly = /Chaos Lord|Veteran Captain/i.test(U.entry.label) ||
      (U.upgrades || []).some(x => x.state === 'take' && x.rerolls > 0 && /own (ship|vessel)/i.test(x.label));
    if (rr > 0) ex.cmd = { title: U.entry.label, rerolls: rr, scope: selfOnly ? 'self' : 'fleet' };
    const tag = s.U.className + ' (komentaja ' + U.entry.label + ')';
    const hr = handledFor('cmdrow', U.entry.label);
    if (hr) { hr.apply(ex.__prof = ex.__prof || {}); noteHandled(hr, tag, U.entry.label, addApprox); }
    for (const up of U.upgrades || []) {
      if (up.state !== 'take' || up.rerolls > 0) continue;
      const ue = upIndex(L).get(up.id);
      const en = ue ? ue.en : null;
      const h = handledFor('cmd', up.label);
      if (h) { (ex.__apply = ex.__apply || []).push(h); noteHandled(h, tag, up.label, addApprox); continue; }
      if (en && en.mod) { (ex.__mods = ex.__mods || []).push(en.mod); continue; }
      addApprox('proosa', tag, 'komentajan päivitys "' + up.label + '" (+' + up.cost + ' p): hinta mukana, vaikutusta ei mallinneta');
    }
    if (ex.ldAdd != null && !engineReads('ldAdd')) {
      addApprox('moottori', tag, 'Ld +' + ex.ldAdd + ' (max ' + ex.ldAddCap + ') kirjattu kenttiin ldAdd/ldAddCap; moottori ei vielä lue niitä, joten alus heittää Ld:n normaalisti');
    }
  }

  /* ---- laivaston re-rollit ilman komentajaa (Necron s. 404, Demiurg s. 486) ---- */
  const frr = DOMAIN.fleetRerolls(L, F.units);
  if (frr && frr.total > 0) {
    const s = flagshipUi != null ? ships[flagshipUi] : defaultFlagship(L, { entry: { label: '' } }, ships, new Set());
    s.extra.fleetRerolls = { title: 'Fleet re-rolls (' + L.nm + ', s. ' + frr.page + ')', rerolls: frr.total, scope: 'fleet', fleetWide: true };
  }

  /* ---- profiilit ---- */
  const profiles = {};
  const shipKeys = [];
  const unitIdx = [];          // ships[ui] -> indeksit laajennetussa listassa
  let rerolls = 0, rerollsSelf = 0, imperatives = 0;
  const fileTag = o.file || null;
  for (const s of ships) {
    const U = s.U;
    /* runkoryhmät: lippulaivarunko (0) erikseen, jos sillä on omia kenttiä tai pisteet poikkeavat */
    const groups = [];
    s.pts.forEach((pts, h) => {
      const special = h === 0 && Object.keys(s.extra).length > 0;
      const g = groups.find(x => x.pts === pts && x.special === special);
      if (g) g.hulls.push(h); else groups.push({ pts, special, hulls: [h] });
    });
    const idxs = [];
    groups.forEach((g, gi) => {
      const key = id + '_' + s.ui + (gi ? '_' + gi : '');
      const p = clone(s.prof);
      p.key = key;
      if (s.meta.label) { p.name = s.meta.label; p.short = s.meta.label; }
      /* Mob Rule (Da Ork Clanz, Fleets s. 370): escort-skwadronit, joissa yli viisi alusta, +1 Ld. */
      if (L.clanz && p.type === 'Escort') p.mobRule = true;
      p.points = g.pts;
      if (g.special) {
        const ex = s.extra;
        if (ex.ldFixed != null) p.ldFixed = ex.ldFixed;
        if (ex.ldAdd != null) { p.ldAdd = ex.ldAdd; p.ldAddCap = ex.ldAddCap; delete p.ldFixed; }
        if (ex.__prof) Object.assign(p, ex.__prof);
        for (const h of ex.__apply || []) h.apply(p);
        for (const m of ex.__mods || []) applyMod(p, m);
        /* Fleets s. 390: "Having an Ork Warlord aboard a space hulk does not double its boarding value." */
        if (p.noWarlordBoardingDouble && p.boardingValueMultiplier > 1) delete p.boardingValueMultiplier;
      }
      const cmds = [];
      if (g.special && s.extra.unitCmd) cmds.push(s.extra.unitCmd);
      if (g.special && s.extra.cmd) cmds.push(s.extra.cmd);
      if (g.special && s.extra.fleetRerolls) cmds.push(s.extra.fleetRerolls);
      if (cmds.length) {
        p.cmd = cmds.length === 1 ? clone(cmds[0]) : {
          title: cmds.map(c => c.title).join(' + '),
          rerolls: cmds.reduce((n, c) => n + c.rerolls, 0),
          scope: cmds.some(c => c.scope === 'fleet') ? 'fleet' : 'self',
          imperatives: cmds.reduce((n, c) => n + (c.imperatives || 0), 0) || undefined,
          fleetWide: cmds.some(c => c.fleetWide) || undefined,
          parts: clone(cmds),
        };
        if (p.cmd.imperatives === undefined) delete p.cmd.imperatives;
        if (p.cmd.fleetWide === undefined) delete p.cmd.fleetWide;
      }
      if (s.meta.mods) {
        Object.assign(p, clone(s.meta.mods));
        addApprox('käsin', U.className, 'käsin annettu profiilimuutos ' + JSON.stringify(s.meta.mods));
      }
      p.build = {
        fleet: id, unit: s.ui, intent: s.ix, file: fileTag,
        label: s.meta.label || U.entry.label, list: L.nm, section: U.entry.section, row: U.entry.label,
        hulls: g.hulls.length, note: s.meta.note || null,
        options: (U.options || []).filter(x => x.state === 'take').map(x => String(x.text).slice(0, 120)),
        upgrades: (U.upgrades || []).filter(x => x.state === 'take').map(x => x.label),
      };
      if (g.special && s.extra.commander) {
        p.build.commander = s.extra.commander;
        /* Moottori sitoo komentajan re-rollit lippulaivaan profile.commander-
           kentästä (engine.js setupRerolls; Fleets s. 11: uusinnat menetetään kun
           lippulaiva saa Bridge Smashed -kriittisen tai poistuu). Rosteripolku
           (import_builds.js cmd) kirjoittaa saman kentän. */
        p.commander = s.extra.commander;
      }
      if (o.compact) {               // vain näyttöteksti; moottori ei lue näitä
        delete p.special;
        p.build.options = p.build.options.map(t => t.slice(0, 40));
      }
      profiles[key] = p;
      for (let k = 0; k < g.hulls.length; k++) { idxs.push(shipKeys.length); shipKeys.push(key); }
      if (p.cmd) {
        const n = p.cmd.rerolls * g.hulls.length;
        if (p.cmd.scope === 'self') rerollsSelf += n; else rerolls += n;
        imperatives += (p.cmd.imperatives || 0) * g.hulls.length;
      }
    });
    unitIdx[s.ui] = idxs;
  }
  /* sim.ldParent (Tau Orcat, Fleets s. 455: "fight as a squadron with the same
     Leadership as the parent"): emoaluksen tag -> profile.ldParentKey, kuten
     rosteripolun ldParent (tools/import_builds.js, engine.js applyParentLd). */
  for (const s of ships) {
    if (!s.meta.ldParent) continue;
    const par = tagOf.get(s.meta.ldParent);
    if (!par) throw new Error(where + ': ldParent "' + s.meta.ldParent + '" ei ole minkään aluksen tag');
    if (par.U.hulls !== 1) throw new Error(where + ': ldParent "' + s.meta.ldParent + '" osoittaa useamman rungon riviin');
    const pk = shipKeys[unitIdx[par.ui][0]];
    for (const k of new Set(unitIdx[s.ui].map(i => shipKeys[i]))) profiles[k].ldParentKey = pk;
  }
  /* Moottori käyttää laivaston re-rollit (roster.rerolls -> opts.rerolls, E3) ja sitoo ne
     lippulaivaan profile.commanderilla. Oman aluksen re-rollit (Chaos Lord, Fleets s. 234)
     eivät ole moottorin uusintamallissa. */
  if (rerollsSelf > 0) {
    addApprox('moottori', 'laivasto', rerollsSelf + ' oman aluksen re-rollia kirjattu kenttään roster.rerollsSelf; ' +
      'moottorin uusinnat ovat laivastotasoisia (roster.rerolls), joten näitä ei käytetä');
  }

  /* ---- laivueet: 1 ratkaistu escort-yksikkö = 1 laivue; sama squad-merkkijono yhdistää ---- */
  const squads = [], capitalSquadrons = [];
  const bySquad = new Map();
  for (const s of ships) {
    const key = s.meta.squad;
    if (!s.escort) {
      if (key) {
        if (!bySquad.has('cap:' + key)) { bySquad.set('cap:' + key, []); capitalSquadrons.push(bySquad.get('cap:' + key)); }
        bySquad.get('cap:' + key).push(...unitIdx[s.ui]);
      }
      continue;
    }
    if (key) {
      if (!bySquad.has(key)) { const arr = []; arr.max = s.U.squadron.max; bySquad.set(key, arr); squads.push(arr); }
      const arr = bySquad.get(key);
      arr.push(...unitIdx[s.ui]);
      arr.max = Math.min(arr.max, s.U.squadron.max);
    } else {
      squads.push(unitIdx[s.ui].slice());
    }
  }
  for (const sq of squads) {
    if (sq.max != null && sq.length > sq.max) {
      throw new Error(where + ': yhdistetyssä laivueessa ' + sq.length + ' alusta, laivuesääntö sallii enintään ' + sq.max);
    }
  }
  /* P4 (tarkastus): capital-laivueet kuuluvat samaan squads-kenttään kuin
     escort-laivueet — moottori tuntee ne (buildSquads kind 'capital', E3/E4:
     yhteinen käsky, irtautuminen erikseen RB s. 57), ja rosteripolku
     (tools/import_builds.js) antaa ne samassa kentässä. Järjestys = laivueen
     ensimmäisen aluksen indeksi, kuten rosteripolussa (rivijärjestys);
     escort-laivueiden keskinäinen järjestys ei muutu. */
  const squadsOut = capitalSquadrons.concat(squads).map(a => Array.from(a))
    .sort((a, b) => Math.min(...a) - Math.min(...b));

  const points = shipKeys.reduce((n, k) => n + profiles[k].points, 0);
  if (points !== F.totals.points) throw new Error(where + ': profiilien pisteet ' + points + ' ≠ resolveFleet ' + F.totals.points);
  if (shipKeys.length > 60) throw new Error(where + ': yli 60 alusta (moottori katkaisee 60:een)');

  const roster = {
    roster: true, key: '__fleet_' + id, name: def.name || id, faction, points,
    ships: shipKeys, squads: squadsOut, squadrons: squadsOut,
    rerolls, note: def.note || null,
    notes: notes.concat(approx.map(a => '[' + a.kind + '] ' + a.unit + ': ' + a.text)),
    list: L.nm, limit,
    source: { catalog: catalog.src, catalogSha, defs: o.defsFile || null },
  };
  if (rerollsSelf) roster.rerollsSelf = rerollsSelf;
  if (imperatives) roster.imperatives = imperatives;
  if (def.doctrine !== undefined) roster.doctrine = def.doctrine;

  return {
    id, list: L.nm, limit, faction, points, profiles, roster, verdict: v, intents,
    report: {
      id, name: roster.name, list: L.nm, points, limit, ok: v.ok, ships: shipKeys.length,
      squadrons: squadsOut.length, rerolls, rerollsSelf, imperatives,
      approx, notes,
      warnings: v.unitWarnings.map(x => '#' + x.i + ' ' + x.code + ': ' + x.msg)
        .concat(v.F.checks.filter(c => c.warn).map(c => c.t + ' [' + c.v + ']')),
    },
  };
}

function noteHandled(h, unit, label, addApprox) {
  const dead = h.fields.filter(f => !['shields', 'turrets', 'hits', 'speed', 'ldFixed'].includes(f) && !engineReads(f));
  if (dead.length) addApprox('moottori', unit, '"' + String(label).slice(0, 60) + '" (' + h.page + '): ' + h.note + ' — kenttä ' + dead.join(', ') + ' kirjoitettu, moottori ei vielä lue');
  if (h.partial) addApprox('moottori', unit, h.partial);
}

/** Builderin mod-kenttä (sh/tu/hp/sp) lippulaivaan. */
function applyMod(p, m) {
  if (m.sh) { p.shields += m.sh; if (p.defence && p.defence.kind === 'shields') p.defence.shields = p.shields; }
  if (m.tu) { p.turrets += m.tu; if (p.spores != null) p.spores = p.turrets; }
  if (m.hp) p.hits += m.hp;
  if (m.sp) p.speed += m.sp;
}

/* ===================================================== TIEDOSTOT */

/** Laivastomäärittelyt tiedostosta: JSON tai JS-moduuli (taulukko tai {fleets: [...]}). */
function loadDefs(file) {
  const abs = path.resolve(file);
  let data;
  if (/\.json$/i.test(abs)) data = JSON.parse(fs.readFileSync(abs, 'utf8'));
  else { delete require.cache[require.resolve(abs)]; data = require(abs); }
  const fleets = Array.isArray(data) ? data : (data && (data.fleets || data.FLEETS));
  if (!Array.isArray(fleets)) throw new Error(file + ': odotettiin taulukkoa tai { fleets: [...] }');
  return fleets;
}

const relRoot = (p) => path.relative(ROOT, path.resolve(p)).split(path.sep).join('/');

/**
 * Builds-tiedoston teksti. Tiedosto toimii kahdessa järjestyksessä:
 *   1. ladattuna ENNEN rules.js:ää (lib.js loadEngine / <script> builds.generated.js:n
 *      jälkeen): yhdistetään window.BFG_BUILDS:iin, ja rules.js rekisteröi kuten muutkin;
 *   2. ladattuna rules.js:n JÄLKEEN: rekisteröidään suoraan BFG.PROFILES/ROSTERS/
 *      FLEET_CATALOG-olioihin (samat oliot joita engine.js lukee).
 * Avaintörmäys toisen tiedoston kanssa on virhe, ei hiljainen ylikirjoitus.
 */
function buildsFileText(results, meta) {
  const out = {};
  for (const r of results) {
    for (const [k, p] of Object.entries(r.profiles)) {
      if (out[k]) throw new Error('profiiliavain kahdesti: ' + k);
      out[k] = p;
    }
    if (out['__fleet_' + r.id]) throw new Error('laivaston id kahdesti: ' + r.id);
    out['__fleet_' + r.id] = r.roster;
  }
  const { catalog, catalogSha, domainSha } = builder();
  const head = [
    '/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.',
    '   Tuottaja: tools/import_fleet.js' + (meta && meta.defs ? ' (määrittelyt: ' + meta.defs + ')' : ''),
    '   Fleet builder: ' + catalog.src,
    '   bfg_data.json sha1 ' + catalogSha + ', domain.js sha1 ' + domainSha + ', profiles.generated.js sha1 ' + baseProfiles().sha,
    '   Laivastoja ' + results.length + ': ' + results.map(r => r.id + ' (' + r.points + ' p)').join(', '),
    '   Lataus: ks. tools/import_fleet.js alkukommentti (BFG_EXTRA_BUILDS / <script>). */',
    '',
  ].join('\n');
  const file = meta && meta.file ? meta.file : null;
  return head +
    '(function (root) {\n' +
    '  \'use strict\';\n' +
    '  var FILE = ' + JSON.stringify(file) + ';\n' +
    '  var B = ' + JSON.stringify(out, null, 1) + ';\n' +
    '  var dst = root.BFG_BUILDS || (root.BFG_BUILDS = {});\n' +
    '  var G = root.BFG && root.BFG.PROFILES && root.BFG.ROSTERS ? root.BFG : null;\n' +
    '  Object.keys(B).forEach(function (k) {\n' +
    '    var p = B[k], prev = dst[k] || (G && (p.roster ? G.ROSTERS[k.replace(/^__fleet_/, \'\')] : G.PROFILES[k]));\n' +
    '    if (prev && !(prev.build && prev.build.file === FILE) && !(prev.source && prev.source.file === FILE)) {\n' +
    '      throw new Error(\'builds-avain \' + k + \' on jo ladattu toisesta tiedostosta (\' + FILE + \')\');\n' +
    '    }\n' +
    '    if (p.roster) p.source.file = FILE;\n' +
    '    dst[k] = p;\n' +
    '    if (!G) return;\n' +
    '    if (p.roster) { G.ROSTERS[k.replace(/^__fleet_/, \'\')] = p; return; }\n' +
    '    G.PROFILES[k] = p;\n' +
    '    if (G.FLEET_CATALOG) {\n' +
    '      var cat = G.FLEET_CATALOG[p.faction] || (G.FLEET_CATALOG[p.faction] = []);\n' +
    '      if (cat.indexOf(k) < 0) cat.unshift(k);\n' +
    '    }\n' +
    '  });\n' +
    '})(typeof window !== \'undefined\' ? window : globalThis);\n';
}

module.exports = {
  ROOT, BUILDER_DIR, builder, helpers, baseProfiles, baseFor, engineReads, setEnvironment, profilesIndex,
  LIST_FACTION, OWN_LISTS, factionOfList, list, upIndex,
  OPTION_EFFECT_KEYS, UPGRADE_EFFECT_KEYS, HANDLED, handledFor, optionEntry, optionHasEffect, upgradeHasEffect,
  isCanonical, compileUnit, findUpgrade, verdict, manualChecks, explain,
  perInstanceRow, weaponsFromRow, weaponFromRow, shipProfile, specialTurnRules, defaultFlagship, buildFleet, loadDefs, buildsFileText, relRoot, clone, sha,
};
