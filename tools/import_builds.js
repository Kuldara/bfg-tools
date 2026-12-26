'use strict';

/**
 * Ratkaisee tools/rosters.js:n listat konkreettisiksi alusprofiileiksi.
 *
 * E5-kentät (tools/rosters.js): `choose` = vaihtoehtoinen ase rungon
 * altWeapons-listasta (Dark Eldar), `ldParent` = Orca-laivueen emoaluksen
 * rivi-indeksi (Tau, Fleets s. 455), `leech` = DE-torpedot leech-ladattuina.
 *
 *   node tools/import_builds.js
 *
 * Kirjoittaa js/builds.generated.js.
 *
 * MIKSI TÄMÄ ON PAKKO OLLA: tyranidirungoilla ei ole peruspisteitä eikä
 * yhtäkään asetta ilman optioita (bfg_data.json: bp null, kaikki aserivit
 * ol-listan takana). Simulaattoria ei siis voi ruokkia alusnimillä vaan
 * ratkaistuilla buildeilla. Sama koskee kaikkia konfiguroitavia runkoja.
 *
 * Pistesumma tarkistetaan rosteria vasten ja ero on VIRHE, ei varoitus.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const ROSTERS = require('./rosters');
const WP = require('./weapon_parse');
const SRC = (process.env.BFG_BUILDER || path.join(__dirname, '..', '..', 'bfg-tools')) + '/data/bfg_data.json';   /* BFG Tools -monorepo 26.10.2026 alkaen */

global.window = global;
for (const f of ['profiles.generated.js', 'rules.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), { filename: f });
}
const PROFILES = global.BFG.PROFILES;
const raw = JSON.parse(fs.readFileSync(SRC, 'utf8'));

/** Hullin lähdedata bfg_data.json:sta profiilin sivunumeron perusteella. */
function sourceOf(profile) {
  return raw.ships[String(profile.source.page)];
}

const out = {};
const report = { fleets: {}, problems: [] };

/* Laivuejaon oletusrajat (Rulebook s. 95: escort-laivue enintään 6, ellei
   listassa toisin; Fleets s. 370 orkit 10; Fleets s. 431 tyranidit 12). */
function escortSquadLimit(faction) {
  const r = global.BFG.factionRules(faction);
  return r.maxEscortSquadron || 6;
}

for (const [id, fleet] of Object.entries(ROSTERS)) {
  const keys = [];
  let sum = 0;
  const notes = [];
  /* Laivueet: nimetyt (squad / squadIds) kootaan nimen mukaan, nimettömät
     ovat omia laivueitaan. Indeksit viittaavat laajennettuun aluslistaan. */
  const named = new Map();
  const squads = [];
  const addNamed = (name, idx) => {
    if (!named.has(name)) { named.set(name, []); squads.push(named.get(name)); }
    named.get(name).push(...idx);
  };
  let flagship = null;

  fleet.units.forEach((u, ui) => {
    const hull = PROFILES[u.hull];
    if (!hull) { report.problems.push(id + ': tuntematon runko ' + u.hull); return; }
    const src = sourceOf(hull);

    /* --- pisteet --- */
    let optCost = 0;
    /* Monikertaisuus on merkitsevä: hive shipin kolme P/S-settiä osoittavat
       KAIKKI samaan aseriviin (aws [11]), joten pelkkä joukko söisi kaksi
       niistä ja hive ship saisi 4 laivuetta 8:n sijaan. */
    const chosen = new Map();
    if (u.opts) {
      const ol = src.ol || [];
      for (const title of u.opts) {
        const o = ol.find(x => x.t === title);
        if (!o) { report.problems.push(id + ': optiota ei löydy — ' + title + ' (' + u.hull + ')'); continue; }
        optCost += o.c || 0;
        for (const i of (o.aws || [])) chosen.set(i, (chosen.get(i) || 0) + 1);
      }
    }
    const perShip = u.points != null ? u.points : (u.base || hull.points || 0) + optCost;
    sum += perShip * u.qty + (u.extra || 0);

    /* --- aseet --- */
    let weapons;
    if (u.opts) {
      weapons = [];
      for (const w of hull.weapons) {
        const times = chosen.get(w.aw) || 0;
        for (let t = 0; t < times; t++) weapons.push({ ...w });
      }
    } else {
      weapons = hull.weapons.slice();
      if (u.keep) weapons = weapons.filter(w => u.keep.some(re => re.test(w.name)));
      if (u.drop) weapons = weapons.filter(w => !u.drop.some(re => re.test(w.name)));
    }
    /* `swap` (kalibrointikorjaukset kohta 7): kirjan vaihto-optio korvaa osuvan
       aseen samalla paikalla. Rivi jäsennetään samalla jäsentimellä kuin
       generoidut profiilit ja fleet builder -polku (tools/weapon_parse.js), joten
       tulos on sama kuin builderin sw-vaihdossa (esim. Ork Terror Ship, Fleets s. 380). */
    for (const sw of (u.swap || [])) {
      const at = weapons.findIndex(w => sw.match.test(w.name));
      if (at < 0) { report.problems.push(id + ': swap ' + sw.match + ' ei osu rungon ' + u.hull + ' aseisiin'); continue; }
      let k = 0;
      const gaps = [];
      const repl = WP.parseWeaponRow(sw.row, weapons[at].aw, hull.faction, {}, gaps, () => 'w' + (k++));
      if (!repl.length) report.problems.push(id + ': swap-rivi ' + JSON.stringify(sw.row) + ' ei jäsenny (' + gaps.map(x => x.why).join('; ') + ')');
      weapons.splice(at, 1, ...repl);
    }
    /* E5 `choose`: vaihtoehtoinen ase profiilin altWeapons-listasta (Dark
       Eldar, Fleets s. 352-353; tools/import_profiles.js). Valinta korvaa
       saman ryhmän oletusvaihtoehdon (Corsair: FP3-patteri -> Impaler). */
    for (const re of (u.choose || [])) {
      const pick = (hull.altWeapons || []).filter(w => re.test(w.name) || re.test(w.opt || ''));
      if (!pick.length) { report.problems.push(id + ': choose ' + re + ' ei löydy rungon ' + u.hull + ' vaihtoehdoista'); continue; }
      const grps = new Set(pick.map(w => w.grp));
      weapons = weapons.filter(w => !(w.optDefault && grps.has(w.grp)));
      for (const w of pick) weapons.push({ ...w });
    }
    weapons = weapons.map((w, i) => ({ ...w, id: 'w' + i }));
    for (const extra of (u.add || [])) weapons.push({ ...extra, id: 'w' + weapons.length, fi: extra.name });
    if (u.craft) {
      for (const w of weapons) if (w.type === 'bay') w.craft = u.craft.slice();
    }
    /* E5 `leech`: DE:n torpedoputket ladattu leech-torpedoilla (Fleets s. 347
       "a ship may start the scenario with them in the tubes"). */
    if (u.leech) for (const w of weapons) if (w.type === 'torpedo') w.leech = true;
    if (u.bayTotal != null) {
      const bays = weapons.filter(w => w.type === 'bay');
      if (bays.length) {
        const each = Math.max(1, Math.round(u.bayTotal / bays.length));
        for (const w of bays) { w.bays = each; delete w.baysDice; }
      }
    }
    if (u.rangeBoost) {
      for (const w of weapons) if (u.rangeBoost.match.test(w.name)) w.range = u.rangeBoost.range;
    }
    if (!weapons.length) report.problems.push(id + ': ' + (u.label || u.hull) + ' jäi ilman aseita');

    /* --- profiili --- */
    const key = id + '_' + ui;
    const p = {
      ...hull,
      key,
      name: (u.label || hull.name),
      short: (u.label || hull.short),
      faction: fleet.faction,
      points: perShip + (u.extra || 0) / Math.max(1, u.qty),
      weapons,
      build: { fleet: id, unit: ui, label: u.label || hull.name, note: u.note || null },
    };
    if (u.ld != null) p.ldFixed = u.ld;
    if (u.mods) Object.assign(p, u.mods);
    delete p.altWeapons;                 // valinnat on jo tehty (choose)
    /* E5 `ldParent`: Tau Orcat taistelevat "with the same Leadership as the
       parent" (Fleets s. 455) — rivin indeksi samassa listassa. */
    if (u.ldParent != null) {
      const pu = fleet.units[u.ldParent];
      if (!pu || pu.qty !== 1) report.problems.push(id + ': ldParent ' + u.ldParent + ' ei osoita qty 1 -riviin');
      else p.ldParentKey = id + '_' + u.ldParent;
    }
    if (u.mods && u.mods.shields != null) p.shieldsMax = u.mods.shields;
    if (u.mods && u.mods.turrets != null) p.turretsMax = u.mods.turrets;
    /* Komentajan alus (Fleets s. 11): re-rollit sidotaan siihen. */
    if (u.cmd) {
      if (u.qty !== 1) report.problems.push(id + ': cmd-rivillä pitää olla qty 1 (' + (u.label || u.hull) + ')');
      p.commander = u.cmd;
    }
    /* Pisteet ovat kokonaisluku; komentajan pisteet menevät lippulaivalle. */
    p.points = Math.round(p.points);
    out[key] = p;
    const first = keys.length;
    for (let i = 0; i < u.qty; i++) keys.push(key);
    const idx = Array.from({ length: u.qty }, (_, i) => first + i);
    if (u.cmd) flagship = first;

    /* --- laivueet --- */
    const escort = hull.type === 'Escort';
    if (u.squad != null) {
      addNamed(String(u.squad), idx);
    } else if (Array.isArray(u.squads)) {
      const total = u.squads.reduce((n, k) => n + k, 0);
      if (total !== u.qty) report.problems.push(id + ': squads ' + JSON.stringify(u.squads) + ' summa ≠ qty ' + u.qty);
      if (u.squadIds && u.squadIds.length !== u.squads.length) {
        report.problems.push(id + ': squadIds ja squads eripituisia (' + (u.label || u.hull) + ')');
      }
      let at = 0;
      u.squads.forEach((n, si) => {
        const part = idx.slice(at, at + n);
        at += n;
        if (u.squadIds) addNamed(String(u.squadIds[si]), part);
        else squads.push(part);
      });
    } else if (escort) {
      /* Oletus: yksi laivue per rivi rajan sisällä, muuten tasajako. */
      const lim = escortSquadLimit(fleet.faction);
      const parts = Math.ceil(u.qty / lim);
      let at = 0;
      for (let k = 0; k < parts; k++) {
        const n = Math.floor(u.qty / parts) + (k < u.qty % parts ? 1 : 0);
        squads.push(idx.slice(at, at + n));
        at += n;
      }
    }
    if (u.note) notes.push((u.label || hull.name) + ': ' + u.note);
  });

  report.fleets[id] = {
    name: fleet.name, faction: fleet.faction, ships: keys.length,
    points: sum, expected: fleet.total, ok: sum === fleet.total, notes,
  };
  if (sum !== fleet.total) {
    report.problems.push(id + ': pistesumma ' + sum + ' ≠ rosterin ' + fleet.total);
  }
  /* Yhden aluksen "laivueet" pudotetaan: moottori luo yksittäiset itse. */
  const squadList = squads.filter(s => s.length > 1);
  for (const sq of squadList) {
    const types = new Set(sq.map(i => out[keys[i]].type === 'Escort'));
    if (types.size > 1) report.problems.push(id + ': laivueessa sekä escortteja että capitaleja: ' + JSON.stringify(sq));
  }
  out['__fleet_' + id] = { roster: true, key: '__fleet_' + id, name: fleet.name,
    faction: fleet.faction, points: sum, ships: keys, note: fleet.note || null, notes,
    /* E3: laivuejako indeksitaulukkoina ja komentajan re-rollit (R1, R2, R6). */
    squads: squadList,
    rerolls: fleet.rerolls || 0,
    flagship };
}

const header = `/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Tutkimuksen oikeat 1200 p listat ratkaistuina alusprofiileiksi.
   Lähde: tools/rosters.js + fleet builderin bfg_data.json optiotaulu.
   Tuottaja: tools/import_builds.js */
`;
fs.writeFileSync(path.join(ROOT, 'js', 'builds.generated.js'),
  header + 'window.BFG_BUILDS = ' + JSON.stringify(out, null, 1) + ';\n', 'utf8');
fs.writeFileSync(path.join(ROOT, 'tools', 'builds_report.json'),
  JSON.stringify(report, null, 1), 'utf8');

for (const [id, f] of Object.entries(report.fleets)) {
  console.log((f.ok ? 'OK   ' : 'EI   ') + f.name.padEnd(32) +
    String(f.points).padStart(5) + ' p / ' + String(f.ships).padStart(2) + ' alusta' +
    (f.ok ? '' : '   ODOTETTU ' + f.expected));
}
if (report.problems.length) {
  console.error('\nONGELMIA:');
  for (const p of report.problems) console.error('  ' + p);
  process.exit(1);
}
console.log('\nKaikkien listojen pistesummat täsmäävät rosteriin.');
