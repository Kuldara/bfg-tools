'use strict';

/**
 * own kymmenen 1200 p listaa (roster_v16, 3.10.2026) ja opp tyranidit
 * fleet builderin riveinä (tools/fleet_lib.js tiivis muoto) + pariteettivertailu
 * nykyiseen js/builds.generated.js:ään (tools/rosters.js -> tools/import_builds.js).
 *
 *   node tools/import_fleet.js tutkimus/listat/own_lists.js   -> own_lists.builds.js
 *   node tutkimus/listat/own_lists.js [--json]                 -> sama + pariteettiraportti
 *
 * Sisältö: handoff/speksit/R6_rosterit_v16.md (rivit, laivuejako, komentajat) ja
 * R7_listageneraattori.md luku 4 (rakentajan rivit). Ei mitään hiljaa ratkaistua:
 *   * Chaos: Chosen Terminators (+10) PUUTTUU. Builder vaatii Chaos Space Marine
 *     -miehistön (Fleets s. 244 "battleships and grand cruisers with Chaos Space Marine
 *     Warmasters, Lords or crews"); rosterin rivi antaa upgrade.ineligible, jolloin lista
 *     on laiton. Lista on siksi 1190 p (rosteri 1200). Avoin tulkinta R7 6.2 / R2 6.5.
 *   * opp 13 pyro-droonia = kolme laivuetta 11 + 1 + 1 ja own 6 pyro-droonia 4 + 1 + 1
 *     (laivue 1–12, Fleets s. 431; E4d 8.10.: yhden dronen laivueet ovat pystytyksen täytteitä).
 *   * Necron Sepulchre on aluksen oma optio (+50); listarivinä se antaisi upgrade.covered.
 *   * AdMech-escorttien +1 turret EI ole mukana (rosteri: ilmainen; kirja s. 121: +5 p/kpl,
 *     builderin rivi "+1 turret (escort squadron)"). Lista on 1180 p kuten rosteri.
 *   * SM: Venerable battle barge = Styx (s. 272) + Venerable refit (keulatorpedot, s. 102).
 *   * Eldar: kaksi sekalaivuetta (2 Nightshade + 2 Hellebore, squad-tag mix1/mix2), alukset
 *     samassa järjestyksessä kuin rosterissa.
 *   * Tau: Orcat kahtena rivinä, kumpikin emo-Explorerinsa Ld:llä (sim-kenttä ldParent = emon
 *     tag, Fleets s. 455), kuten rosterissa.
 *   * Capital-laivueet (SM Styx + torpedo-Strike Cruiserit ja 3 carrier-Strike Cruiseria,
 *     AdMech Dictator + Defiantit ja 2 Endeavouria) squad-tageilla kuten rosterissa (R6 2,
 *     [E]-päättelyjä). Moottori tuntee capital-laivueet (buildSquads, E3/E4), joten builder-
 *     ja rosteripolku antavat saman laivuejaon (P4, tarkastus: pariteetti vertaa myös sitä).
 */

const FLEETS = [
  {
    id: 'fb_own_eldar', parity: 'own_eldar', name: 'Eldar Corsairs (builder)',
    list: 'Eldar Corsairs — Later Gothic War', limit: 1200, expect: 1200,
    units: [
      { row: '^Pirate Prince', ups: ['^One re-roll'], flagship: 'bright' },
      { row: '^Void Stalker', tag: 'bright', label: 'Bright Star' },
      /* alusjärjestys kuten rosterissa (Nightshadet ensin), laivueet squad-tageilla */
      { row: '^Nightshade', n: 2, squad: 'mix1' }, { row: '^Nightshade', n: 2, squad: 'mix2' },
      { row: '^Hellebore', n: 2, squad: 'mix1' }, { row: '^Hellebore', n: 2, squad: 'mix2' },
      { row: '^Aconite', n: 5 },
    ],
  },
  {
    id: 'fb_own_tyranids', parity: 'own_tyranids', name: 'Hive Fleet B (builder)',
    list: 'Tyranids — Hive Fleet', limit: 1200, expect: 1170,
    units: [
      { row: '^Hive ship', label: 'Hive Ship A', ups: ['Hive Mind Influence'],
        opts: ['^Prow — Boarding', '^Thorax — Launch bays', '^Port/starboard set 1 — Launch bays', '^Port/starboard set 2 — Launch bays', '^Port/starboard set 3 — Launch bays'] },
      { row: '^Hive ship', label: 'Hive Ship B', ups: ['Hive Mind Influence'],
        opts: ['^Prow — Boarding', '^Thorax — Launch bays', '^Port/starboard set 1 — Launch bays', '^Port/starboard set 2 — Launch bays', '^Port/starboard set 3 — Launch bays'] },
      { row: '^Escort drone', n: 4, opts: ['Weapon — Pyro'], label: 'Escort Drone pyro' },
      { row: '^Escort drone', n: 1, opts: ['Weapon — Pyro'], label: 'Escort Drone pyro' },
      { row: '^Escort drone', n: 1, opts: ['Weapon — Pyro'], label: 'Escort Drone pyro' },
      { row: '^Escort drone', n: 6, opts: ['Weapon — Bio-plasma'], label: 'Escort Drone bio-plasma' },
      { row: '^Kraken', n: 4, opts: ['Weapon — Massive claws'], label: 'Kraken claws' },
      { row: '^Vanguard', n: 6, opts: ['Weapon — Feeder'], label: 'Vanguard Drone' },
    ],
  },
  {
    id: 'fb_opp_tyranids', parity: 'opp_tyranids', name: 'Hive Fleet A (builder)',
    list: 'Tyranids — Hive Fleet', limit: 1200, expect: 1200,
    units: [
      { row: '^Hive ship', label: 'Hive Ship Ld9', ups: ['Increase to Ld 9', 'Hive Mind Influence'],
        opts: ['^Prow — Boarding', '^Thorax — Launch bays', '^Port/starboard set 1 — Launch bays', '^Port/starboard set 2 — Launch bays', '^Port/starboard set 3 — Launch bays'] },
      { row: '^Hive ship', label: 'Hive Ship Ld8',
        opts: ['^Prow — Boarding', '^Thorax — Launch bays', '^Port/starboard set 1 — Launch bays', '^Port/starboard set 2 — Launch bays', '^Port/starboard set 3 — Launch bays'] },
      { row: '^Vanguard', n: 8, opts: ['Weapon — Feeder'], label: 'Vanguard Drone' },
      { row: '^Escort drone', n: 11, opts: ['Weapon — Pyro'], label: 'Escort Drone pyro' },
      { row: '^Escort drone', n: 1, opts: ['Weapon — Pyro'], label: 'Escort Drone pyro' },
      { row: '^Escort drone', n: 1, opts: ['Weapon — Pyro'], label: 'Escort Drone pyro' },
      { row: '^Kraken', n: 2, opts: ['Weapon — Feeder'], label: 'Kraken tentacles' },
    ],
  },
  {
    id: 'fb_own_orks', parity: 'own_orks', name: 'Orks (builder)',
    list: 'Orks — Waaagh!', limit: 1200, expect: 1200,
    units: [
      { row: '^Ork Warlord', ups: ['^Extra Power Fields$', '^Two extra re-rolls'], flagship: 'deth' },
      { row: '^Dethdeala', tag: 'deth', ups: ['^Dakka Dakka: \\+2 turrets'], label: 'Dethdeala' },
      { row: '^Terror ship', opts: ['replace its prow heavy gun battery with a torpedo'], label: 'Terror Ship' },
      { row: '^Terror ship', opts: ['replace its prow heavy gun battery with a torpedo'], label: 'Terror Ship' },
      { row: '^Onslaught', n: 5, label: 'Onslaught' },
      { row: '^Ravager', n: 2, label: 'Ravager' },
      { row: '^Brute', n: 4, label: 'Brute Ramship' }, { row: '^Brute', n: 3, label: 'Brute Ramship' },
    ],
  },
  {
    id: 'fb_own_admech', parity: 'own_admech', name: 'Adeptus Mechanicus (builder)',
    list: 'Adeptus Mechanicus — Explorator', limit: 1200, expect: 1180,
    units: [
      { row: '^Archmagos Explorator', ups: ['^One re-roll'], flagship: 'dictator' },
      /* capital-laivueet kuten rosterissa (R6 2: Dictator + 2 Defiantia, 2 Endeavouria) */
      { row: '^Dictator', tag: 'dictator', label: 'Dictator', squad: 'carrier' },
      { row: '^Defiant', label: 'Defiant', squad: 'carrier' }, { row: '^Defiant', label: 'Defiant', squad: 'carrier' },
      { row: '^Endeavour', ups: ['^Plasma-boosted'], label: 'Endeavour', squad: 'gun' },
      { row: '^Endeavour', ups: ['^Plasma-boosted'], label: 'Endeavour', squad: 'gun' },
      { row: '^Hunter', n: 5, label: 'Hunter' },
      { row: '^Gladius', n: 3, label: 'Gladius' },
    ],
  },
  {
    id: 'fb_own_chaos', parity: 'own_chaos', name: 'Chaos World Eaters (builder)',
    list: 'Chaos — Khorne', limit: 1200, expect: 1190,
    note: 'Chosen Terminators (+10) pois: builder vaatii CSM-miehistön (Fleets s. 244), R7 6.2.',
    units: [
      { row: '^Chaos Warmaster', ups: ['The Mark of Khorne'], flagship: 'despoiler' },
      { row: '^Despoiler', tag: 'despoiler', label: 'Despoiler' },
      { row: '^Hecate', label: 'Hecate' }, { row: '^Carnage', label: 'Carnage' }, { row: '^Murder', label: 'Murder' },
      { row: '^Idolator', n: 2, label: 'Idolator' },
    ],
  },
  {
    id: 'fb_own_spacemarines', parity: 'own_spacemarines', name: 'Space Marines Crusade (builder)',
    list: 'Space Marines — Crusade', limit: 1200, expect: 1195,
    units: [
      { row: '^Master of the Fleet', ups: ['^Two re-rolls'], flagship: 'covenant' },
      /* capital-laivueet kuten rosterissa (R6 2: Squadron B = Styx + 2 torpedo-Strike Cruiseria,
         Squadron A = 3 carrier-Strike Cruiseria) */
      { row: '^Venerable', hull: '272', opts: ['^Venerable refit'], tag: 'covenant', label: 'First Covenant (Venerable Battle Barge)', squad: 'smB' },
      { row: '^Strike cruisers', opts: ['additional shield'], label: 'Strike Cruiser · carrier', squad: 'smA' },
      { row: '^Strike cruisers', opts: ['additional shield'], label: 'Strike Cruiser · carrier', squad: 'smA' },
      { row: '^Strike cruisers', opts: ['additional shield'], label: 'Strike Cruiser · carrier', squad: 'smA' },
      { row: '^Strike cruisers', opts: ['additional shield', 'torpedo tubes'], label: 'Strike Cruiser · torpedo', squad: 'smB' },
      { row: '^Strike cruisers', opts: ['additional shield', 'torpedo tubes'], label: 'Strike Cruiser · torpedo', squad: 'smB' },
    ],
  },
  {
    id: 'fb_own_necrons', parity: 'own_necrons', name: 'Necrons Harvest Fleet (builder)',
    list: 'Necrons — Harvest Fleet', limit: 1200, expect: 1200,
    units: [
      { row: '^Cairn', opts: ['Sepulchre'], label: 'Cairn + Sepulchre' },
      { row: '^Scythe', label: 'Scythe' }, { row: '^Scythe', label: 'Scythe' },
      { row: '^Jackal', n: 2, label: 'Jackal' },
    ],
  },
  {
    id: 'fb_own_bastion', parity: 'own_bastion', name: 'IN Bastion Fleet (builder)',
    list: 'Imperial Navy — Bastion Fleets', limit: 1200, expect: 1200,
    units: [
      { row: '^Admiral \\(Ld 9\\)', flagship: 'exo1' },
      { row: '^Exorcist', tag: 'exo1', label: 'Exorcist' }, { row: '^Exorcist', label: 'Exorcist' },
      { row: '^Endeavour', label: 'Endeavour' }, { row: '^Endeavour', label: 'Endeavour' },
      { row: '^Defiant', label: 'Defiant' }, { row: '^Defiant', label: 'Defiant' },
      { row: '^Cobra', n: 6, label: 'Cobra' },
    ],
  },
  {
    id: 'fb_own_darkeldar', parity: 'own_darkeldar', name: 'Dark Eldar Pirates (builder)',
    list: 'Dark Eldar — Pirates', limit: 1200, expect: 1185,
    units: [
      { row: '^Dread Archon', ups: ['^Two re-rolls'], flagship: 'torture1' },
      { row: '^Torture', opts: ['launch bays', 'Mimic'], tag: 'torture1', label: 'Torture carrier' },
      { row: '^Torture', opts: ['launch bays', 'Mimic'], label: 'Torture carrier' },
      { row: '^Corsair', n: 5, opts: ['weapons battery', 'Mimic'], label: 'Corsair WB' },
      { row: '^Corsair', n: 4, opts: ['Impaler', 'Mimic'], label: 'Corsair Impaler' },
    ],
  },
  {
    id: 'fb_own_tau', parity: 'own_tau', name: 'Tau Commerce Protection (builder)',
    list: 'Tau — Commerce Protection', limit: 1200, expect: 1200,
    units: [
      { row: '^Kor.O.Mesme', flagship: 'custodian' },
      { row: '^Custodian', ups: ['^Improved Logic Engines'], tag: 'custodian', label: 'Custodian' },
      { row: '^Explorer class starship — Vash', label: 'Explorer A', tag: 'explorerA' },
      { row: '^Explorer class starship — Vash', label: 'Explorer B', tag: 'explorerB' },
      { row: '^Warden', n: 3, label: 'Warden' },
      /* Orcat kummankin Explorerin omana laivueena emon Ld:llä (Fleets s. 455; rosteri ldParent) */
      { row: '^Orca', n: 3, label: 'Orca (Explorer A)', ldParent: 'explorerA' },
      { row: '^Orca', n: 3, label: 'Orca (Explorer B)', ldParent: 'explorerB' },
      { row: '^Messenger', label: 'Messenger' },
    ],
  },
];

/* ===================================================== PARITEETTI
   Tunnetut erot nykyiseen js/builds.generated.js:ään. Jokainen on selitetty;
   tests/listat.js kaatuu jos löytyy ero jota tässä ei ole. kenttä = vertailtu
   ominaisuus (profiilin ylimmän tason kenttä), page = aluksen profiilisivu.

   Kalibrointikorjaukset kohta 7 (6.10.2026): vertailu on TIUKKA — koko profiili
   kenttä kentältä ja aseet järjestyksessä kaikkine kenttineen (tyranidien
   koneet, prow/thorax-sijainnit, P/S-hangaarien jako, Necron Portal -> portals,
   lightning arc, Tau-ohjukset, Impaler, faktioliput hive/noCnh/starPulse/
   screensHive/highlights/solarSpeeds/defence ...). Muunnin (tools/fleet_lib.js)
   ja rosteripolku (tools/import_builds.js) jäsentävät aserivit samalla
   funktiolla (tools/weapon_parse.js). Vertailusta jätetään pois vain esitys ja
   kentät joita moottori ei lue (normProfile, perustelut alla). Jäljelle jäävät
   erot ovat tools/rosters.js:n kirjanvastaisuudet (kind 'kirja') ja Chosen
   Terminators -tulkinta (kind 'tulkinta').
     * P4 (tarkastus): profiilien lisäksi verrataan laivastotason kentät, jotka
       moottori lukee: laivuejako (squads; alle 2 aluksen ryhmä on moottorille
       yksinäinen alus, buildSquads, joten se jätetään vertailusta), re-rollien
       määrä (rerolls) ja tehollinen lippulaiva (roster.flagship tai ensimmäinen
       profile.commander, setupRerolls). SM- ja AdMech-capital-laivueet ovat nyt
       builder-listoilla squad-tageilla kuten rosterissa. */
const KNOWN = [
  { fleet: 'fb_own_spacemarines', page: 105, field: 'weapons', kind: 'kirja',
    why: 'Strike Cruiserin kylkipatterit (30 cm FP 4 + 4) puuttuvat simulaattorin rosterista: rosters.js keep [/launch bays/, /bombardment/] pudottaa ne. Fleets s. 105: profiilissa on molemmat. (R7 2.4)' },
  { fleet: 'fb_own_admech', page: 67, field: 'weapons', kind: 'kirja',
    why: 'Dictatorin dorsal lance (60 cm, str 1) puuttuu simulaattorin rosterista. Fleets s. 118: "Every Mechanicus cruiser (not light cruiser) is equipped with a single 60 cm range dorsal lance battery" (hinnassa). (R7 2.4)' },
  { fleet: 'fb_own_admech', page: 109, field: 'turrets', kind: 'kirja',
    why: 'Hunterin +1 turret on simulaattorissa ilmainen. Fleets s. 121: Mechanicus-escortit eivät saa sitä hinnassa, +5 p/kpl. own 1180 p ei sisällä sitä. (R7 2.4, 6.3)' },
  { fleet: 'fb_own_admech', page: 108, field: 'turrets', kind: 'kirja',
    why: 'Gladiuksen +1 turret on simulaattorissa ilmainen (sama kuin Hunter, Fleets s. 121).' },
  { fleet: 'fb_own_chaos', page: 266, field: 'ldAddCap', kind: 'kirja',
    why: 'Chaos Warmasterin Ld +2: rosters.js käyttää Incursion-listan kattoa 9 (Fleets s. 234), mutta own lista on Khorne-lista, jossa "to a maximum of 10" (s. 244); builder 10. Aiempi vertailu ei nähnyt kenttää.' },
  { fleet: 'fb_own_chaos', page: 266, field: 'points', kind: 'tulkinta',
    why: 'Despoiler: Chosen Terminators (+10) puuttuu, koska builder hylkää sen ilman CSM-miehistöä (Fleets s. 244; R7 6.2). Lista 1190 p vs rosteri 1200.' },
  { fleet: 'fb_own_chaos', page: 266, field: 'teleportDice', kind: 'tulkinta',
    why: 'Sama Chosen Terminators -tulkinta: rosterin teleportDice 2 (Fleets s. 224) puuttuu builder-listalta.' },
  { fleet: 'fb_own_chaos', page: null, field: 'fleetPoints', kind: 'tulkinta',
    why: 'Sama Chosen Terminators -tulkinta: 1190 vs 1200.' },
  { fleet: 'fb_own_bastion', page: 59, field: 'weapons', kind: 'kirja',
    why: 'Exorcistin Shark-rynnäkköveneet ovat +10 p optio (Fleets s. 59 "May be equipped with Shark assault boats for an additional +10 points"), jota rosteri ei osta; builder-polku ottaa hangaaririvin konelistan sellaisenaan. tools/rosters.js: craft [fury, starhawk] (R4 luku 8, E5).' },
];

/* ---------------------------------------------------------------- vertailu */

function simBuilds() {
  const fs = require('fs'), path = require('path'), vm = require('vm');
  const sb = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', '..', 'js', 'builds.generated.js'), 'utf8'), sb);
  return JSON.parse(JSON.stringify(sb.window.BFG_BUILDS));
}

/** Aseiden koostettu allekirjoitus (tyyppi, kantama, kaari, erikoisliput -> vahvuuksien summa).
    Vain raportin luettavuuteen; vertailu on normProfile-tasolla. */
function weaponSig(p) {
  const agg = {};
  for (const w of p.weapons || []) {
    const k = [w.type, w.range || w.speed || (w.craft && w.craft.join('+')) || '', w.arc || '', w.mode || '',
      w.boarding ? 'bd' : '', w.pyroAcid ? 'pa' : '', w.bioPlasma ? 'bp' : '', w.pulsar ? 'pu' : ''].join(',');
    const v = w.fp != null ? w.fp : w.str != null ? w.str : w.bays != null ? w.bays
      : w.fpDice ? 'D' + JSON.stringify(w.fpDice) : w.strDice ? 'D' + JSON.stringify(w.strDice)
      : w.baysDice ? 'D' + JSON.stringify(w.baysDice) : 1;
    agg[k] = typeof v === 'number' && typeof agg[k] !== 'string' ? (agg[k] || 0) + v : v;
  }
  return Object.keys(agg).sort().map(k => k + '=' + agg[k]).join(' | ');
}

/* Vertailusta pois jätettävät kentät (kalibrointikorjaukset kohta 7):
     key, name, short, build        avain, näyttönimi ja alkuperätieto (ei pelimekaniikkaa)
     special, configurable          kirjan SPECIAL-proosa ja optiotaulun olemassaolo
     cmd                            builderin re-roll-kirjanpito; moottori lukee roster.rerolls
                                    ja profile.commanderin (verrataan totuusarvona)
     points                         verrataan erikseen (kenttä 'points')
     shieldsMax, turretsMax         import_builds.js:n mods-jäänne; moottori lukee shields/turrets
     defence.shields                moottori lukee p.shields (Ship.shieldsMax), ei defence.shields
     aseen id, aw, fi               järjestysnumero, kirjan aserivin indeksi, näyttönimi
     aseen opt, grp, optDefault     DE-vaihtoehtojen valintametatieto import_builds.js:lle
   ldParentKey verrataan emoaluksen paikkana laivastolistassa (avaimet ovat listakohtaisia). */
const IGNORE = new Set(['key', 'name', 'short', 'build', 'special', 'configurable', 'cmd', 'points',
  'shieldsMax', 'turretsMax', 'commander', 'ldParentKey']);
const W_IGNORE = new Set(['id', 'aw', 'fi', 'opt', 'grp', 'optDefault']);

function normProfile(p, ships) {
  const o = {};
  for (const k of Object.keys(p).sort()) {
    if (IGNORE.has(k) || p[k] === undefined) continue;
    if (k === 'weapons') {
      o.weapons = p.weapons.map(w => {
        const x = {};
        for (const kk of Object.keys(w).sort()) if (!W_IGNORE.has(kk) && w[kk] !== undefined) x[kk] = w[kk];
        return x;
      });
    } else if (k === 'defence' && p.defence) {
      o.defence = {};
      for (const kk of Object.keys(p.defence).sort()) if (kk !== 'shields') o.defence[kk] = p.defence[kk];
    } else o[k] = p[k];
  }
  o.commander = !!p.commander;
  o.ldParent = p.ldParentKey ? ships.indexOf(p.ldParentKey) : null;
  return o;
}

/** Profiilien erot ylimmän tason kentittäin (points mukaan). */
function shipDiffs(a, b, shipsA, shipsB) {
  const d = [];
  const na = normProfile(a, shipsA), nb = normProfile(b, shipsB);
  for (const f of [...new Set([...Object.keys(na), ...Object.keys(nb)])].sort()) {
    const x = JSON.stringify(na[f] === undefined ? null : na[f]), y = JSON.stringify(nb[f] === undefined ? null : nb[f]);
    if (x === y) continue;
    d.push(f === 'weapons' ? { field: f, ours: weaponSig(a) + (x.length < 400 ? '  ' + x : ''), sim: weaponSig(b) + (y.length < 400 ? '  ' + y : '') }
      : { field: f, ours: na[f], sim: nb[f] });
  }
  if ((a.points == null ? null : a.points) !== (b.points == null ? null : b.points)) d.push({ field: 'points', ours: a.points, sim: b.points });
  return d;
}

/**
 * Vertailee import-tulokset (FL.buildFleet) simulaattorin nykyisiin rostereihin.
 * Palauttaa [{ fleet, sim, rows:[{page, ours, sim, diffs, known}], fleetDiffs, unexplained }]
 */
function parity(results, sim) {
  sim = sim || simBuilds();
  const out = [];
  for (const r of results) {
    const def = FLEETS.find(f => f.id === r.id);
    if (!def || !def.parity) { out.push({ fleet: r.id, sim: null, rows: [], fleetDiffs: [], unexplained: [], uusi: true }); continue; }
    const S = sim['__fleet_' + def.parity];
    if (!S) throw new Error('simulaattorissa ei rosteria ' + def.parity);
    const known = (field, page) => KNOWN.find(k => k.fleet === r.id && k.field === field && (k.page == null || k.page === page)) || null;
    /* yksi rivi per meidän uniikki profiili; vastine = saman sivun simulaattoriprofiili jolla vähiten eroja */
    const ours = [...new Set(r.roster.ships)];
    const simKeys = [...new Set(S.ships)];
    const used = new Map();
    const rows = [];
    for (const k of ours) {
      const a = r.profiles[k];
      const cand = simKeys.filter(s => sim[s].source && sim[s].source.page === a.source.page);
      let best = null, bestD = null;
      const toks = p => new Set(weaponSig(p).split(' | '));
      const ta = toks(a);
      for (const c of cand) {
        const d = shipDiffs(a, sim[c], r.roster.ships, S.ships);
        const tb = toks(sim[c]);
        const wdiff = [...ta].filter(x => !tb.has(x)).length + [...tb].filter(x => !ta.has(x)).length;
        const score = d.length + wdiff + (used.get(c) || 0) * 0.5;
        if (!best || score < bestD.score) { best = c; bestD = { d, score }; }
      }
      if (best) used.set(best, (used.get(best) || 0) + 1);
      const diffs = best ? bestD.d : [{ field: 'vastine', ours: a.source.page, sim: null }];
      rows.push({ key: k, page: a.source.page, name: a.name, sim: best,
        diffs: diffs.map(d => Object.assign(d, { known: known(d.field, a.source.page) })) });
    }
    const fleetDiffs = [];
    if (r.points !== S.points) fleetDiffs.push({ field: 'fleetPoints', ours: r.points, sim: S.points, known: known('fleetPoints', null) });
    if (r.roster.ships.length !== S.ships.length) fleetDiffs.push({ field: 'shipCount', ours: r.roster.ships.length, sim: S.ships.length, known: known('shipCount', null) });
    const pagesOf = (keys, P) => keys.map(k => P[k].source.page).sort((x, y) => x - y).join(',');
    if (pagesOf(r.roster.ships, r.profiles) !== pagesOf(S.ships, sim)) fleetDiffs.push({ field: 'hullPages', ours: pagesOf(r.roster.ships, r.profiles), sim: pagesOf(S.ships, sim), known: known('hullPages', null) });
    /* järjestys vaikuttaa moottoriin (pystytys, noppavirta): sivut laivastolistan järjestyksessä */
    const seqOf = (keys, P) => keys.map(k => P[k].source.page).join(',');
    if (pagesOf(r.roster.ships, r.profiles) === pagesOf(S.ships, sim) && seqOf(r.roster.ships, r.profiles) !== seqOf(S.ships, sim)) {
      fleetDiffs.push({ field: 'shipOrder', ours: seqOf(r.roster.ships, r.profiles), sim: seqOf(S.ships, sim), known: known('shipOrder', null) });
    }
    /* P4: laivastotason moottorikentät (ks. KNOWN-kommentti). */
    const squadsOf = (R) => JSON.stringify((R.squads || []).filter(g => g.length >= 2));
    if (squadsOf(r.roster) !== squadsOf(S)) fleetDiffs.push({ field: 'squads', ours: squadsOf(r.roster), sim: squadsOf(S), known: known('squads', null) });
    if ((r.roster.rerolls || 0) !== (S.rerolls || 0)) fleetDiffs.push({ field: 'rerolls', ours: r.roster.rerolls || 0, sim: S.rerolls || 0, known: known('rerolls', null) });
    /* Ajurit (kampanja, matsi) eivät välitä roster.flagshipia, joten moottori ottaa
       lippulaivaksi ensimmäisen profile.commander-aluksen; roster.flagship (jos annettu)
       pitää olla sama alus. */
    const flagOf = (R, P) => {
      const i = R.ships.findIndex(k => P[k] && P[k].commander);
      const eff = i >= 0 ? i : null;
      return (R.flagship != null && R.flagship !== eff) ? 'ristiriita ' + R.flagship + '/' + eff : eff;
    };
    if (flagOf(r.roster, r.profiles) !== flagOf(S, sim)) fleetDiffs.push({ field: 'flagship', ours: flagOf(r.roster, r.profiles), sim: flagOf(S, sim), known: known('flagship', null) });
    const unexplained = rows.flatMap(x => x.diffs.filter(d => !d.known).map(d => x.name + ' s.' + x.page + ' ' + d.field + ': ' + JSON.stringify(d.ours) + ' vs sim ' + JSON.stringify(d.sim)))
      .concat(fleetDiffs.filter(d => !d.known).map(d => d.field + ': ' + JSON.stringify(d.ours) + ' vs sim ' + JSON.stringify(d.sim)));
    out.push({ fleet: r.id, sim: def.parity, rows, fleetDiffs, unexplained });
  }
  return out;
}

function printParity(rep) {
  for (const f of rep) {
    if (f.uusi) { console.log('\n=== ' + f.fleet + ': uusi lista, ei vastinetta simulaattorin rosterissa'); continue; }
    console.log('\n=== ' + f.fleet + ' vs ' + f.sim);
    for (const x of f.rows) {
      if (!x.diffs.length) { console.log('  OK   ' + x.name + ' (s. ' + x.page + ')'); continue; }
      console.log('  ERO  ' + x.name + ' (s. ' + x.page + ') vs ' + x.sim);
      for (const d of x.diffs) {
        console.log('       ' + d.field + ': ' + JSON.stringify(d.ours) + '  vs sim  ' + JSON.stringify(d.sim));
        console.log('         -> ' + (d.known ? '[' + d.known.kind + '] ' + d.known.why : 'SELITTÄMÄTÖN'));
      }
    }
    for (const d of f.fleetDiffs) {
      console.log('  LAIVASTO ' + d.field + ': ' + JSON.stringify(d.ours) + ' vs sim ' + JSON.stringify(d.sim) +
        ' -> ' + (d.known ? '[' + d.known.kind + '] ' + d.known.why : 'SELITTÄMÄTÖN'));
    }
  }
}

module.exports = FLEETS;
module.exports.FLEETS = FLEETS;
module.exports.KNOWN = KNOWN;
module.exports.parity = parity;
module.exports.printParity = printParity;
module.exports.weaponSig = weaponSig;

if (require.main === module) {
  const path = require('path');
  const FL = require('../../tools/fleet_lib');
  const IF = require('../../tools/import_fleet');
  const out = path.join(__dirname, 'own_lists.builds.js');
  const { results } = IF.importFleets(FLEETS, { file: FL.relRoot(out), defsFile: FL.relRoot(__filename) });
  IF.writeBuilds(out, results, __filename);
  IF.printReport(results);
  let bad = 0;
  for (const r of results) {
    const def = FLEETS.find(f => f.id === r.id);
    if (def.expect != null && def.expect !== r.points) { bad++; console.log('PISTEET ' + r.id + ': ' + r.points + ' odotettu ' + def.expect); }
  }
  const rep = parity(results);
  if (process.argv.includes('--json')) console.log(JSON.stringify(rep, null, 1));
  else printParity(rep);
  const un = rep.flatMap(f => f.unexplained.map(u => f.fleet + ': ' + u));
  console.log('\n' + results.length + ' listaa -> ' + FL.relRoot(out) + '; selittämättömiä eroja ' + un.length + (bad ? ', pistepoikkeamia ' + bad : ''));
  un.forEach(u => console.log('  ! ' + u));
  if (un.length || bad) process.exit(1);
}
