'use strict';

/**
 * Tuo fleet builderin alusdatan simulaattorin alusprofiileiksi.
 *
 *   node tools/import_profiles.js [polku/bfg_data.json]
 *
 * Kirjoittaa js/profiles.generated.js (yksi <script src> lisää, ei
 * parsintaa selaimessa eikä build-vaihetta — invariantti 4 säilyy) ja
 * tools/import_report.json.
 *
 * KAKSI PERIAATETTA
 *
 * 1. Mikään ei putoa hiljaa. Jokainen aserivi jota ei voi kääntää saa
 *    merkinnän `unsupported`-listalle syyn kanssa, ja alus joka menettää
 *    aseensa merkitään puutteelliseksi. Raportti on osa tulosta, ei liite.
 *
 * 2. Käsin kirjoitettuja 17 profiilia EI korvata. Ne ovat admech-vs-ork
 *    -lähtötason perusta, ja jos ne vaihdettaisiin generoituihin, lähtötaso
 *    lakkaisi olemasta kelvollinen vertailukohta. Generoidut saavat oman
 *    avaimen (faktio_alus) ja raportti listaa erot niiden välillä.
 *
 * Aseluokittelu on sama kuratoitu taulu kuin fleet builderin domain.js:1533
 * (WEP), sivuviitteineen. Älä keksi tähän omaa — kaksi eri luokittelijaa
 * samasta datasta on kahden totuuden ongelma.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = process.argv[2] ||
  path.join(__dirname, '..', '..', 'bfg-tools', 'data', 'bfg_data.json');   /* BFG Tools -monorepo 26.10.2026 alkaen */

/* Luokittelija ja jäsentimet: tools/weapon_parse.js (yhteinen
   tools/fleet_lib.js:n kanssa, kalibrointikorjaukset kohta 7). */
const {
  FACTION_OF, classify, SUPPORTED, IGNORABLE, specialWeaponFields, CRAFT_OF, CRAFT_OF_FACTION, FACTION_CRAFT,
  parseCraft, ARC_OF, num, parseRange, parseStrength, parseDefence, parseArmour, locOf, solarSpeeds, slug,
  optLocOf, parseWeaponRow,
} = require('./weapon_parse');
const { specialTurnRules } = require('./fleet_lib');

/* ===================================================================== AJO */
const data = JSON.parse(fs.readFileSync(SRC, 'utf8'));

const profiles = {};
const report = { source: SRC, ships: data.src || null, generated: 0, skipped: [], unsupported: {}, byFaction: {}, notes: [] };

for (const [pg, sh] of Object.entries(data.ships)) {
  const faction = FACTION_OF[sh.fl];
  if (!faction) { report.skipped.push({ pg, name: sh.nm, why: 'tuntematon laivastolappu: ' + sh.fl }); continue; }

  const key = faction + '_' + slug(sh.nm);
  if (profiles[key]) { report.skipped.push({ pg, name: sh.nm, why: 'avain jo varattu: ' + key }); continue; }

  const armour = parseArmour(sh.ar);
  if (!armour) { report.skipped.push({ pg, name: sh.nm, why: 'panssaria ei voi lukea: ' + JSON.stringify(sh.ar) }); continue; }

  const gaps = [];
  const weapons = [];
  let wi = 0;

  /* Tyranidien prow/thorax-sijainnit optiotaulun otsikosta (weapon_parse.js
     optLocOf) ja aserivien jäsennys (parseWeaponRow) ovat yhteisiä
     tools/fleet_lib.js:n kanssa. */
  const optLoc = optLocOf(sh, faction);
  const nextId = () => 'w' + (wi++);
  (sh.aw || []).forEach((raw, i) => {
    for (const w of parseWeaponRow(raw, i, faction, optLoc, gaps, nextId)) weapons.push(w);
  });

  const def = parseDefence(sh.sh);
  const shields = def.shields;
  if (def.kind === 'holofields') gaps.push({ weapon: '—', type: 'holofields', why: 'holofieldit (+1 sarakesiirto ja 2+ pelastus) — ei vielä toteutettu' });
  /* shadowfield toteutettu: engine.js Ship.specialSave/fieldActive (Fleets s. 342-343, E5) */
  if (def.kind === 'save') gaps.push({ weapon: '—', type: 'reactivehull', why: 'reactive hull ' + def.save + '+ pelastus kilpien sijaan (Fleets s. 400) — ei vielä toteutettu' });
  if (def.kind === 'unknown') gaps.push({ weapon: '—', type: 'defence', why: 'tuntematon puolustusarvo: ' + def.raw });
  const turrets = num(sh.tu, 0);
  const spores = /spore/i.test(String(sh.tl || ''));
  /* sporet toteutettu: engine.js shields()/turrets() lukevat sporeCysts() */

  profiles[key] = {
    key, name: sh.nm, short: sh.nm.replace(/\s+CLASS\b.*/i, '').trim() || sh.nm,
    type: sh.ty || 'Cruiser',
    faction, points: sh.bp == null ? 0 : sh.bp,
    speed: num(sh.sp, 20), turn: num(sh.tn, 45),
    ...solarSpeeds(sh.sp),
    ...(/special/i.test(String(sh.tn || '')) ? specialTurnRules(sh.nm) : {}),   // fleet_lib: vain Eldar vapaasti (s. 302)
    shields, hits: num(sh.hp, 1), turrets,
    armour,
    source: { page: Number(pg), fleet: sh.fl, turretLabel: sh.tl || null },
    configurable: !!(sh.ol && sh.ol.length),
    weapons,
  };
  if (spores) profiles[key].spores = turrets;
  /* Puolustus asetetaan ENNEN faktiokohtaisia poikkeuksia: aiemmin se
     kirjoitettiin vasta niiden jälkeen ja pyyhki Krakenin 4+ pelastuksen
     pois (A1-L3). */
  profiles[key].defence = def;

  /* Aluskohtaiset erikoissäännöt, jotka kirja kertoo profiilin SPECIAL-
     tekstissä. Ne luetaan tässä nimen perusteella sivuviitteineen, koska
     vapaata tekstiä ei voi tulkita koneellisesti luotettavasti. */
  if (faction === 'necron') {
    /* Fleets s. 400-402. Nämä ovat Necronien vastaus ordnance-tulvaan ja
       ne luetaan nimen perusteella, koska kirjan SPECIAL-teksti on proosaa. */
    if (/star pulse/i.test(JSON.stringify(sh.aw))) profiles[key].starPulse = 20;
    /* Portaalit ovat nyt omia aserivejään (type 'portal', s. 401); vanha
       portalHitAndRun-lippu poistettu, koska se oli väärä (1 per alus). */
  }
  if (faction === 'tyranid') {
    if (/^KRAKEN/i.test(sh.nm)) {
      /* Fleets s. 435: "Kraken have no spore cysts but ... count as always
         being on Brace for Impact ... receiving a 4+ save against each hit
         sustained, including those sustained when rolling a 6 for moving
         through blast markers. This ability in no way affects the Kraken
         and they may use other special orders as normal."
         always: Brace ei paranna pelastusta (vrt. Necron), eikä se suojaa
         boarding-vaurioilta, koska Brace ei suojaa (Rulebook s. 66). */
      profiles[key].defence = { kind: 'save', shields: 0, save: 4, always: true, note: 'Kraken 4+ (Fleets s. 435)' };
      delete profiles[key].spores;
    }
    if (/^HIVE SHIP/i.test(sh.nm)) {
      profiles[key].noCnh = true;        // s. 432: ei Come to New Headingiä
      profiles[key].hive = true;
    }
    if (/^ESCORT DRONE/i.test(sh.nm)) {
      profiles[key].screensHive = true;  // s. 432/437: -1 Ld kohdejärjestyksen ohitukseen
      profiles[key].instinctSeeksHive = true;  // s. 437: ehto 7 -> kohti hive shipiä
    }
  }
  /* Vanguard drone korostaa kaiken 15 cm:n säteellä (Fleets s. 418, s. 436). */
  if (/vanguard/i.test(sh.nm) && faction === 'tyranid') profiles[key].highlights = 15;

  /* DARK ELDAR (E5): vaihtoehtoiset aseet. Torture "may be equipped with one
     of the following" (Fleets s. 352, maksullinen = valinnainen) ja Corsair
     "In addition, choose one of the following" (s. 353, 0 p = pakollinen).
     Aiemmin generoitu profiili sisälsi KAIKKI vaihtoehdot yhtä aikaa.
     Nyt: perusaseet + pakollisen ryhmän ensimmäinen vaihtoehto oletuksena;
     muut vaihtoehdot ovat altWeapons-listassa (opt = option otsikko, grp =
     ryhmä), josta tools/import_builds.js:n `choose` poimii rosterin valinnan
     ja poistaa saman ryhmän oletuksen. */
  if (faction === 'darkeldar' && sh.ol && sh.ol.length) {
    const groups = {};
    const titleOf = {};
    for (const o of sh.ol) {
      if (!o.grp || !o.aws || !o.aws.length) continue;
      (groups[o.grp] = groups[o.grp] || []).push(o);
      for (const i of o.aws) if (titleOf[i] == null) titleOf[i] = { opt: o.t, grp: o.grp };
    }
    const defaults = new Set();
    for (const opts of Object.values(groups)) {
      if (opts.every(o => !o.c) && opts.every(o => o.dep == null)) for (const i of opts[0].aws) defaults.add(i);
    }
    const p = profiles[key];
    const alt = [];
    const kept = [];
    for (const w of p.weapons) {
      const t = titleOf[w.aw];
      if (!t) { kept.push(w); continue; }
      const tagged = { ...w, opt: t.opt, grp: t.grp };
      if (defaults.has(w.aw)) kept.push({ ...tagged, optDefault: true });
      else alt.push(tagged);
    }
    if (alt.length) {
      p.weapons = kept.map((w, i) => ({ ...w, id: 'w' + i }));
      p.altWeapons = alt.map((w, i) => ({ ...w, id: 'alt' + i }));
    }
  }

  /* IN BASTION -rungot (E5, R4 luku 8). Fleets s. 72, 74, 76: Endeavour/
     Endurance/Defiant "get a +1 to their dice roll when defending against a
     boarding action". Fleets s. 59: Exorcist "completely ignores prow
     critical damage ... it does not move up to the next higher critical
     damage" (sama lause Vengeance-perheen grand cruisereilla, s. 58, 268-271).
     Luetaan SPECIAL-tekstistä; Bakka-variantit ja Rogue Traderin Endeavour
     käyttävät samaa lausetta. */
  {
    const sr = String(sh.sr || '');
    if (/\+1 to their dice roll when defending against a boarding action/i.test(sr)) profiles[key].boardingDefenceBonus = 1;
    if (/completely ignores prow critical damage/i.test(sr)) profiles[key].ignoresProwCrit = true;
  }

  /* TAU (E5). Fleets s. 450: "Kor'vattra vessels (and any defences) have
     their boarding value halved." Tracking systems (s. 451): Messenger ja
     orbitaalit 10 cm, Custodian 20 cm (s. 468). Custodian "cannot undergo
     Come To New Heading special orders" (s. 468). Deflector (s. 450, 460,
     468, 470): etupanssari 6 putoaa prow-kriittisestä — vain profiileissa
     joissa deflector on vakiona (front > side), ei Emissaryn +10 p optiossa. */
  if (faction === 'tau') {
    const p = profiles[key];
    const sr = String(sh.sr || '');
    if (/KOR.VATTRA/i.test(sh.fl) || (p.type === 'Defence' && sh.fl === 'TAU')) p.boardingValueMultiplier = 0.5;
    if (/tracking system/i.test(sr)) p.tracking = /tracking[^.]*range of 20\s*cm/i.test(sr) || /20\s*cm \(instead of 10/i.test(sr) ? 20 : 10;
    if (/cannot undergo Come To New Heading/i.test(sr)) p.noCnh = true;
    if (/deflector/i.test(sr) && p.armour && p.armour.front > p.armour.side) p.deflectorFront = true;
  }
  if (sh.sr) profiles[key].special = sh.sr;

  report.generated++;
  report.byFaction[faction] = (report.byFaction[faction] || 0) + 1;
  if (gaps.length) report.unsupported[key] = gaps;
}

/* --------------------------------- vertailu käsin kirjoitettuihin profiileihin */
try {
  const vm = require('vm');
  global.window = global;
  vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js', 'rules.js'), 'utf8'), { filename: 'rules.js' });
  const hand = global.BFG.PROFILES;
  const diffs = [];
  for (const [k, h] of Object.entries(hand)) {
    const alias = { admech: ['admech', 'imperial'], ork: ['ork'] }[h.faction] || [h.faction];
    const cand = Object.values(profiles).find(g =>
      alias.includes(g.faction) && slug(g.name).startsWith(slug(h.name)));
    if (!cand) { diffs.push({ key: k, why: 'ei vastinetta generoidussa datassa' }); continue; }
    const fields = ['speed', 'turn', 'shields', 'hits', 'turrets', 'points'];
    const off = fields.filter(f => h[f] !== undefined && cand[f] !== h[f])
      .map(f => f + ': käsin ' + h[f] + ' vs generoitu ' + cand[f]);
    for (const side of ['front', 'side', 'rear']) {
      if (h.armour && cand.armour && h.armour[side] !== cand.armour[side]) {
        off.push('armour.' + side + ': käsin ' + h.armour[side] + ' vs generoitu ' + cand.armour[side]);
      }
    }
    if (off.length) diffs.push({ key: k, vastine: cand.key, erot: off });
  }
  report.handWrittenDiffs = diffs;
} catch (err) {
  report.handWrittenDiffs = [{ why: 'vertailu ei onnistunut: ' + err.message }];
}

/* ------------------------------------------------------------ KIRJOITUS */
const header = `/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Lähde: fleet builderin bfg_data.json (${Object.keys(data.ships).length} alusta)
   Tuottaja: tools/import_profiles.js
   Aseluokittelu: sama kuratoitu taulu kuin fleet builder/domain.js:1533.

   Puutteet ja kääntymättömät aserivit: tools/import_report.json.
   Käsin kirjoitettuja js/rules.js:n profiileja EI korvata — ne ovat
   admech-vs-ork -lähtötason perusta ja niillä on omat avaimensa. */
`;
const body = 'window.BFG_GENERATED = ' + JSON.stringify({ profiles, meta: { generated: report.generated, byFaction: report.byFaction } }, null, 1) + ';\n';
fs.writeFileSync(path.join(ROOT, 'js', 'profiles.generated.js'), header + body, 'utf8');
fs.writeFileSync(path.join(ROOT, 'tools', 'import_report.json'), JSON.stringify(report, null, 1), 'utf8');

/* ------------------------------------------------------------- YHTEENVETO */
const hard = Object.entries(report.unsupported)
  .map(([k, g]) => [k, g.filter(x => !x.soft)]).filter(([, g]) => g.length);
console.log('Generoitu ' + report.generated + ' alusprofiilia ' +
  Object.keys(report.byFaction).length + ' faktioon.');
console.log(Object.entries(report.byFaction).sort((a, b) => b[1] - a[1])
  .map(([f, n]) => '  ' + String(n).padStart(3) + '  ' + f).join('\n'));
console.log('\nOhitettuja aluksia: ' + report.skipped.length);
for (const s of report.skipped.slice(0, 10)) console.log('  ' + s.name + ' — ' + s.why);
console.log('\nAluksia joilla on kääntymätön aserivi: ' + hard.length);
const reasons = {};
for (const [, gaps] of Object.entries(report.unsupported)) {
  for (const g of gaps) reasons[g.why.replace(/:.*$/, '')] = (reasons[g.why.replace(/:.*$/, '')] || 0) + 1;
}
for (const [why, n] of Object.entries(reasons).sort((a, b) => b[1] - a[1])) {
  console.log('  ' + String(n).padStart(3) + '  ' + why);
}
console.log('\nErot käsin kirjoitettuihin: ' + (report.handWrittenDiffs || []).length);
for (const d of (report.handWrittenDiffs || []).slice(0, 20)) {
  console.log('  ' + d.key + (d.erot ? ' -> ' + d.vastine + ': ' + d.erot.join('; ') : ' — ' + d.why));
}
