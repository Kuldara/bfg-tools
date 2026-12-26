'use strict';

/**
 * own ja opp oikeat 1200 pisteen listat.
 *
 * Lähde: fleet rosterit opp ja own/*.xlsx, luettu sellaisenaan.
 * Rivien pisteet ja kokonaissummat on tarkistettu rosteria vasten —
 * tools/import_builds.js kaatuu jos laskettu summa ei täsmää.
 *
 * `opts`  = Tyranid-optioiden otsikot sellaisina kuin ne ovat
 *           fleet builderin bfg_data.json:n ol-listassa. Ne ratkaisevat
 *           MITKÄ aserivit alukselle jäävät.
 * `keep`  = muiden faktioiden hulleille: säilytä vain nämä aserivit.
 * `drop`  = poista nämä aserivit.
 * `mods`  = pysyvät statsimuutokset (esim. +1 kilpi, AdMechin +1 turret).
 * `ld`    = kiinteä Leadership (tyranidien hive ship, fleet commander).
 * `extra` = muut pisteet jotka kuuluvat tälle rungolle (komentaja, re-rollit).
 *
 * LAIVUEET (E3, handoff/speksit/R1_laivueet.md ja R6_rosterit_v16.md luku 2):
 * `squads`   = rivin alukset jaettuina laivueisiin, esim. [7, 6] (summa = qty).
 * `squadIds` = valinnainen nimilista `squads`-taulukon rinnalle: rivit joilla
 *              on sama nimi yhdistetään YHDEKSI laivueeksi (Eldarin
 *              sekalaivueet Nightshade + Hellebore).
 * `squad`    = koko rivi kuuluu nimettyyn laivueeseen yhdessä muiden saman
 *              nimen rivien kanssa (capital-laivueet, esim. SM 'A').
 * Escort-rivi ilman näitä on yksi laivue, jos se mahtuu faktion rajaan
 * (tyranid 12, orkit 10, muut 6), muuten se jaetaan tasan. Capital-rivi
 * ilman kenttää = yksittäisiä aluksia.
 *
 * KOMENTAJAT JA RE-ROLLIT (E3, R2_rerollit_komentajat.md luku 4, R6 luku 4):
 * listan `rerolls` = Fleet Commander / Hive Mind Influence -uusintojen määrä
 *   (Fleets s. 11, s. 430). `cmd` rivillä = komentajan alus (lippulaiva):
 *   uusinnat menetetään, jos se saa Bridge Smashed -kriittisen tai poistuu
 *   pöydältä (Fleets s. 11, Rulebook s. 67, 147). Ilman cmd-riviä uusinnat
 *   ovat laivastotasoisia (tyranidien Hive Mind Influence, Necronien
 *   "Mind of the Machine").
 * `mods.ldAdd` / `mods.ldAddCap` = komentaja lisää heitettyyn Leadershipiin
 *   (Chaos Warmaster +2 max 9, Fleets s. 234; Pirate Prince +2 max 10, s. 316).
 *
 * E5 (Dark Eldar, Tau; handoff/speksit/R4_tau_darkeldar.md):
 * `choose`   = vaihtoehtoinen ase rungon altWeapons-listasta (DE Torture /
 *              Corsair, Fleets s. 352-353); korvaa saman ryhmän oletuksen.
 * `ldParent` = Orca-laivueen emoaluksen rivi-indeksi tässä listassa
 *              ("same Leadership as the parent", Fleets s. 455).
 * `leech`    = DE-torpedot leech-ladattuina (Fleets s. 347).
 * `swap`     = kirjan vaihto-optio: [{ match: /aseen nimi/, row: [nimi, kantama, vahvuus, kaari] }].
 *              Osuva ase korvataan SAMALLA paikalla rivillä, joka jäsennetään
 *              tools/weapon_parse.js:llä kuten fleet builderin sw-vaihto (kalibrointi-
 *              korjaukset kohta 7: rosteri- ja builder-polun profiilit identtiset).
 * `mods`: mimic, excellentPilots, ignoreBlastLd (moottori lukee, E5).
 */

const TY = {
  hiveCarrier: [
    'Prow — Boarding torpedoes',
    'Thorax — Launch bays',
    'Port/starboard set 1 — Launch bays',
    'Port/starboard set 2 — Launch bays',
    'Port/starboard set 3 — Launch bays',
  ],
};

module.exports = {

  /* ================================================== OPP — TYRANIDS 1200 */
  opp_tyranids: {
    name: 'Hive Fleet A (1200)', faction: 'tyranid', total: 1200,
    note: 'Kaksi hive ship -carrieria, 8 Vanguardia, 13 pyro-escorttia (11 + 1 + 1), 2 krakenia.',
    /* Hive Mind Influence: yksi re-roll (Fleets s. 430), laivastotasoinen. */
    rerolls: 1,
    /* opp rosterissa ei ole laivuesaraketta; pääsilmukan jako (09-tiedosto):
       8 Vanguardia yhtenä, 2 Krakenia yhtenä. E4d (8.10.2026): escort dronet
       11 + 1 + 1 (laivue 1-12, Fleets s. 431) — kaksi yhden dronen laivuetta
       täyttävät pystytyksessä divisioonat, joihin pääjoukkoa ei jaeta
       (käyttäjän pöytäkikka; RB s. 143 "at least one ship or squadron"). */
    units: [
      { qty: 1, hull: 'tyranid_hive_ship', base: 200, opts: TY.hiveCarrier, ld: 9,
        extra: 70, label: 'Hive Ship Ld9', note: 'Ld9 +40, Hive Mind Influence re-roll +30' },
      { qty: 1, hull: 'tyranid_hive_ship', base: 200, opts: TY.hiveCarrier, ld: 8,
        extra: 0, label: 'Hive Ship Ld8' },
      { qty: 8, hull: 'tyranid_vanguard_drone_ship', base: 20,
        opts: ['Weapon — Feeder tentacles'], label: 'Vanguard Drone', squads: [8] },
      { qty: 13, hull: 'tyranid_escort_drone', base: 10,
        opts: ['Weapon — Pyro-acid battery'], label: 'Escort Drone pyro', squads: [11, 1, 1] },
      { qty: 2, hull: 'tyranid_kraken', base: 25,
        opts: ['Weapon — Feeder tentacles'], label: 'Kraken tentacles', squads: [2] },
    ],
  },

  /* ================================================== OWN — TYRANIDS 1170 */
  own_tyranids: {
    name: 'Hive Fleet B (1170)', faction: 'tyranid', total: 1170,
    note: '6 pyro- (4 + 1 + 1) ja 6 bio-plasma-escorttia, 4 kynsikrakenia, 6 Vanguardia.',
    /* Hive Mind Influence x2 (Fleets s. 430), laivastotasoinen. */
    rerolls: 2,
    /* R6 luku 2: rosteri nimeää laivueet itse. E4d (8.10.2026): pyro-dronet
       4 + 1 + 1 — yhden dronen laivueet ovat pystytyksen täytteitä (kuten
       opp_tyranids), bio-plasma-dronet 6 yhtenä laivueena. */
    units: [
      { qty: 2, hull: 'tyranid_hive_ship', base: 200, opts: TY.hiveCarrier, ld: 8,
        extra: 60, label: 'Hive Ship', note: 'Hive Mind Influence re-roll +30 kummallekin (yhteensä 60)' },
      { qty: 6, hull: 'tyranid_escort_drone', base: 10,
        opts: ['Weapon — Pyro-acid battery'], label: 'Escort Drone pyro', squads: [4, 1, 1] },
      { qty: 6, hull: 'tyranid_escort_drone', base: 10,
        opts: ['Weapon — Bio-plasma discharge'], label: 'Escort Drone bio-plasma', squads: [6] },
      { qty: 4, hull: 'tyranid_kraken', base: 25,
        opts: ['Weapon — Massive claws'], label: 'Kraken claws', squads: [4] },
      { qty: 6, hull: 'tyranid_vanguard_drone_ship', base: 20,
        opts: ['Weapon — Feeder tentacles'], label: 'Vanguard Drone', squads: [6] },
    ],
  },

  /* ============================================ OWN — SPACE MARINES 1195 */
  own_spacemarines: {
    name: 'Space Marines Crusade', faction: 'spacemarines', total: 1195,
    note: 'Styx Venerable Battle Barge + 5 Strike Cruiseria, kaikki +1 kilpi.',
    /* Master of the Fleet: 2 fleet re-rollia (Fleets s. 97-100). Laivueet R6
       luku 2: A = 3 carrier-Strike Cruiseria, B = Styx + 2 torpedo-SC
       (1500-välilehden huomio, epävarma). */
    rerolls: 2,
    units: [
      { qty: 1, hull: 'chaos_styx_class_heavy_cruiser', points: 295, ld: 10, extra: 100,
        cmd: 'Master of the Fleet', squad: 'B',
        label: 'First Covenant (Venerable Battle Barge)',
        note: 'Venerable refit: hangaarit puolitettu Thunderhawkeiksi, keula Str 6 torpedoiksi. ' +
              'Master of the Fleet Ld10 +50 ja 2 fleet re-rollia +50.',
        keep: [/launch bays/i, /lance/i],
        add: [{ name: 'Prow torpedoes', type: 'torpedo', speed: 30, str: 6, arc: 'F', loc: 'prow' }],
        craft: ['thunderhawk'], bayTotal: 4 },
      { qty: 3, hull: 'spacemarines_strike_cruiser', points: 160, mods: { shields: 2 },
        label: 'Strike Cruiser · carrier', squad: 'A',
        keep: [/launch bays/i, /bombardment/i], craft: ['thunderhawk'] },
      { qty: 2, hull: 'spacemarines_strike_cruiser', points: 160, mods: { shields: 2 },
        label: 'Strike Cruiser · torpedo', squad: 'B',
        keep: [/bombardment/i],
        add: [{ name: 'Prow torpedoes', type: 'torpedo', speed: 30, str: 6, arc: 'F', loc: 'prow' }] },
    ],
  },

  /* ================================================ OWN — ADMECH 1180 */
  own_admech: {
    name: 'Adeptus Mechanicus', faction: 'admech', total: 1180,
    note: 'Explorator-laivasto: capitaleilla +1 turret hinnassa.',
    /* Archmagos Explorator: 1 re-roll (Fleets s. 124). Laivueet R6 luku 2:
       Dictator + 2 Defiantia "carrier squadron", Endeavourit 2, Hunterit 5,
       Gladiukset 3. */
    rerolls: 1,
    units: [
      { qty: 1, hull: 'imperial_dictator_class_cruiser', points: 255, mods: { turrets: 4 },
        ld: 8, extra: 100, label: 'Dictator', note: 'Archmagos Explorator Ld8 +50 ja 1 re-roll +50.',
        cmd: 'Archmagos Explorator', squad: 'carrier' },
      { qty: 2, hull: 'imperial_defiant_class_light_cruiser', points: 130, mods: { turrets: 3 },
        label: 'Defiant', squad: 'carrier' },
      { qty: 2, hull: 'imperial_endeavour_class_light_cruiser', points: 135, mods: { turrets: 3 },
        label: 'Endeavour', note: 'Plasma-boosted batteries +10: patterit 45 cm.',
        rangeBoost: { match: /battery/i, range: 45 }, squad: 'endeavour' },
      /* AdMech Explorator saa escortit sekä Imperial Navyn että Space Marinesin
         listoilta OMILLA hinnoillaan, "otherwise unmodified from their normal
         profiles", ja escort-laivue saa +1 turretin. Rungot ovat siis SM:n. */
      { qty: 5, hull: 'spacemarines_hunter_class_destroyer', points: 35, mods: { turrets: 2 }, label: 'Hunter', squads: [5] },
      { qty: 3, hull: 'spacemarines_gladius_class_frigate', points: 40, mods: { turrets: 3 }, label: 'Gladius', squads: [3] },
    ],
  },

  /* ============================================== OWN — CHAOS 1200 */
  own_chaos: {
    name: 'Chaos World Eaters', faction: 'chaos', total: 1200,
    note: 'Despoiler 8 hangaaria + Hecate 4, pitkän kantaman patterit.',
    /* Chaos Warmaster: "Chaos Warmasters get one re-roll" (Fleets s. 234). */
    rerolls: 1,
    units: [
      { qty: 1, hull: 'chaos_despoiler_class_battleship', points: 400, extra: 130,
        label: 'Despoiler', note: 'Warmaster +100, Mark of Khorne +20, Chosen Terminators +10.',
        cmd: 'Chaos Warmaster',
        /* Mark of Khorne: "doubles its value in boarding actions" (Fleets s. 234).
           Chosen Terminators: "roll two dice when conducting hit and run
           teleport attacks and select which one they wish to count" (s. 224);
           ostettu rosterissa Warmasterin battleshipille (TULKINNAT T-E1b-5).
           Warmaster "improves its rolled Leadership by +2, to a maximum of 9"
           (s. 234). */
        mods: { boardingValueMultiplier: 2, teleportDice: 2, ldAdd: 2, ldAddCap: 9 } },
      { qty: 1, hull: 'chaos_hecate_class_heavy_cruiser', points: 230, label: 'Hecate' },
      { qty: 1, hull: 'chaos_carnage_class_cruiser', points: 180, label: 'Carnage' },
      { qty: 1, hull: 'chaos_murder_class_cruiser', points: 170, label: 'Murder' },
      { qty: 2, hull: 'chaos_idolator_class_raider', points: 45, label: 'Idolator', squads: [2] },
    ],
  },

  /* ================================================ OWN — ORKS 1200 */
  own_orks: {
    name: 'Orks', faction: 'ork', total: 1200,
    /* Ork Warlord: 1 re-roll + 2 lisää (Fleets s. 365) = 3. Laivueet R6 luku 2:
       Onslaught 5, Ravager 2, Brute 4 + 3. */
    rerolls: 3,
    units: [
      { qty: 1, hull: 'ork_dethdeala_battleship', points: 275, extra: 125,
        /* Warlordin alus "doubles its boarding value" (Fleets s. 365). */
        mods: { shields: 3, turrets: 5, boardingValueMultiplier: 2 }, label: 'Dethdeala',
        cmd: 'Ork Warlord',
        note: 'Warlord +40, Extra Power Fields +25 (+1 kilpi), Dakka Dakka +20 (+2 turrettia), 2 re-rollia +40.' },
      { qty: 2, hull: 'ork_terror_ship', points: 185, label: 'Terror Ship',
        note: 'Torpedokeula (ilmainen vaihto): heavy gunz pois.',
        /* Fleets s. 380 "May replace its prow heavy gun battery with a torpedo launcha (Speed 30 cm,
           Strength D6+2)": kirjan vaihtorivi samalle paikalle (sama kuin builderin sw-optio). */
        swap: [{ match: /heavy gunz/i, row: ['Prow torpedo launcha', '30 cm', 'D6+2', 'Front'] }] },
      { qty: 5, hull: 'ork_onslaught_attack_ship', points: 35, label: 'Onslaught', squads: [5] },
      { qty: 2, hull: 'ork_ravager_attack_ship', points: 40, label: 'Ravager', squads: [2] },
      { qty: 7, hull: 'ork_brute_ram_ship', points: 25, label: 'Brute Ramship', squads: [4, 3] },
    ],
  },

  /* ========================================== OWN — ELDAR CORSAIRS 1200 */
  own_eldar: {
    name: 'Eldar Corsairs', faction: 'eldar', total: 1200,
    note: 'Holofieldit: 2+ pelastus kaikkea paitsi gunnery-taulukkoa vastaan.',
    /* Pirate Prince: 1 ostettu re-roll (Fleets s. 316). Laivueet R6 luku 2:
       kaksi sekalaivuetta (2 Nightshade + 2 Hellebore kummassakin), Aconitet 5. */
    rerolls: 1,
    units: [
      /* Pirate Prince "adds +2 to its Leadership, to a maximum of 10"
         (Fleets s. 316) — heitetty Ld + 2, ei kiinteä 10 (R2 5.2 #10). */
      { qty: 1, hull: 'eldar_void_stalker_class_battleship', points: 380, extra: 125,
        mods: { ldAdd: 2, ldAddCap: 10 }, cmd: 'Pirate Prince',
        label: 'Bright Star', note: 'Pirate Prince +100 (+2 Ld, max 10) ja 1 re-roll +25.' },
      { qty: 4, hull: 'eldar_nightshade_class_destroyer', points: 40, label: 'Nightshade',
        squads: [2, 2], squadIds: ['sekalaivue1', 'sekalaivue2'] },
      { qty: 4, hull: 'eldar_hellebore_class_frigate', points: 65, label: 'Hellebore',
        squads: [2, 2], squadIds: ['sekalaivue1', 'sekalaivue2'] },
      { qty: 5, hull: 'eldar_aconite_class_frigate', points: 55, label: 'Aconite', squads: [5] },
    ],
  },

  /* ============================================ OWN — IN BASTION 1200
     roster_v16 / R4 luku 7-8. Admiral Ld 9 (100 p, yksi re-roll hinnassa,
     Fleets s. 36-37) Exorcistilla. Exorcistin hangaarit Fury/Starhawk: Sharkit
     ovat kirjan +10 p optio (s. 59), jota rosteri ei osta. Ei capital-
     laivueita (rosteri ei nimeä niitä; sama kuin fleet builder -lista
     fb_own_bastion). Cobrat yhtenä 6 aluksen laivueena (rosteri). */
  own_bastion: {
    name: 'IN Bastion Fleet', faction: 'imperial', total: 1200,
    note: 'Admiral Ld9 Exorcistilla; 8 + 4 hangaaria, 6 Cobraa (Str 12 torpedot).',
    rerolls: 1,
    units: [
      { qty: 1, hull: 'imperial_exorcist_class_grand_cruiser', points: 230, ld: 9, extra: 100,
        cmd: 'Admiral', label: 'Exorcist · Admiral', craft: ['fury', 'starhawk'],
        note: 'Admiral (Ld 9) 100 p, sisältää yhden re-rollin (Fleets s. 36).' },
      { qty: 1, hull: 'imperial_exorcist_class_grand_cruiser', points: 230, label: 'Exorcist',
        craft: ['fury', 'starhawk'] },
      { qty: 2, hull: 'imperial_endeavour_class_light_cruiser', points: 110, label: 'Endeavour' },
      { qty: 2, hull: 'imperial_defiant_class_light_cruiser', points: 120, label: 'Defiant',
        craft: ['fury', 'starhawk'] },
      { qty: 6, hull: 'imperial_cobra_class_destroyer', points: 30, label: 'Cobra', squads: [6] },
    ],
  },

  /* ================================== OWN — DARK ELDAR PIRATES 1185
     roster_v16 / R4 luku 7. Dread Archon (+2 Ld max 10, 100 p) ja kaksi
     re-rollia (50 p) Torture-carrierilla (Fleets s. 351). Torture: patteri
     FP12 + valittu launch bays (+40) + Mimic (+20) = 270 p. Corsair: FP2 +
     valinta (FP3-patteri tai Impaler) + Mimic (+5) = 55 p. `choose` poimii
     vaihtoehdon generoidun profiilin altWeapons-listasta (E5). Mimic Engines
     ja slavetaking eivät vaikuta tyranideja vastaan (Fleets s. 343). */
  own_darkeldar: {
    name: 'Dark Eldar Pirates', faction: 'darkeldar', total: 1185,
    note: '15 p vapaana. Mimic Engines (85 p) ei vaikuta tyranideihin (Fleets s. 343).',
    rerolls: 2,
    units: [
      { qty: 1, hull: 'darkeldar_torture_class_cruiser', points: 270, extra: 150,
        cmd: 'Dread Archon', label: 'Torture · Dread Archon', choose: [/launch bays/i],
        craft: ['raptor', 'razorwing', 'slavebringer'], mods: { ldAdd: 2, ldAddCap: 10, mimic: true },
        note: '210 + hangaarit 40 + Mimic 20; Dread Archon 100 (+2 Ld, max 10) + 2 re-rollia 50 (Fleets s. 351).' },
      { qty: 1, hull: 'darkeldar_torture_class_cruiser', points: 270, label: 'Torture',
        choose: [/launch bays/i], craft: ['raptor', 'razorwing', 'slavebringer'], mods: { mimic: true },
        note: '210 + hangaarit 40 + Mimic 20.' },
      { qty: 5, hull: 'darkeldar_corsair_class_escort', points: 55, label: 'Corsair WB',
        mods: { mimic: true }, squads: [5],
        note: 'FP2 + valittu FP3-patteri (oletusvaihtoehto) = FP5/alus, kaikki kohteet closing (Fleets s. 345).' },
      { qty: 4, hull: 'darkeldar_corsair_class_escort', points: 55, label: 'Corsair Impaler',
        choose: [/impaler/i], mods: { mimic: true }, squads: [4],
        note: 'Perus-patteri FP2 + Impaler assault module (Fleets s. 346, 353).' },
    ],
  },

  /* ============================= OWN — TAU COMMERCE PROTECTION 1200
     roster_v16 / R4 luku 7. Kor'O'Mesme (Ld 9, 2 re-rollia hinnassa,
     Excellent Pilots, Fleets s. 453, 456) Custodianilla + Improved Logic
     Engines (+10). Custodianin gravitic launcher Str 8, tracking 20 cm,
     deflector ja ei Come to New Headingiä tulevat generoidusta profiilista
     (s. 468). Wardenit itsenäisenä laivueena omalla Ld:llä (s. 475); Orcat
     kummankin Explorerin omana laivueena emon Ld:llä (s. 455, ldParent). */
  own_tau: {
    name: 'Tau Commerce Protection', faction: 'tau', total: 1200,
    note: '22 hangaaria + Custodianin Str 8 -ohjukset; Kor\'O\'Mesme Custodianilla.',
    rerolls: 2,
    units: [
      { qty: 1, hull: 'tau_ores_elleath_custodian_class_battleship', points: 340, ld: 9, extra: 110,
        cmd: 'Kor\'O\'Mesme', label: 'Custodian · Kor\'O\'Mesme',
        mods: { ignoreBlastLd: true, excellentPilots: true },
        note: '330 + Improved Logic Engines 10; Kor\'O\'Mesme 110 (Ld 9, 2 re-rollia, Excellent Pilots; Fleets s. 453).' },
      { qty: 1, hull: 'tau_galleath_explorer_class_starship_vashya_mk_xxiii_configuration', points: 230,
        label: 'Explorer A', note: 'Vash\'ya Mk XXIII: 8 hangaaria; Kor\'vattra-boarding puolitettu (Fleets s. 450).' },
      { qty: 1, hull: 'tau_galleath_explorer_class_starship_vashya_mk_xxiii_configuration', points: 230,
        label: 'Explorer B' },
      { qty: 3, hull: 'tau_kirla_warden_class_gunship', points: 30, label: 'Warden', squads: [3],
        note: 'Kor\'or\'vesh: normaali boarding; itsenäinen laivue omalla Ld:llä (Fleets s. 475).' },
      { qty: 3, hull: 'tau_kassl_orca_gunship', points: 25, label: 'Orca (Explorer A)', ldParent: 1, squads: [3],
        note: 'Kor\'vattra: boarding puolitettu; laivue Explorer A:n Ld:llä (Fleets s. 455).' },
      { qty: 3, hull: 'tau_kassl_orca_gunship', points: 25, label: 'Orca (Explorer B)', ldParent: 2, squads: [3] },
      { qty: 1, hull: 'tau_sketherqan_messenger_class_starship', points: 50, label: 'Messenger',
        note: 'Tracking System 10 cm (Fleets s. 465).' },
    ],
  },

  /* ============================================== OWN — NECRONS 1200 */
  own_necrons: {
    name: 'Necrons Harvest Fleet', faction: 'necron', total: 1200,
    note: 'Reactive hull -pelastukset kilpien sijaan; Sepulchre antaa Ld10.',
    /* "Mind of the Machine": ei komentajaa, laivastolla yksi re-roll
       (Fleets s. 404) — ei lippulaivaehtoa. Jackalit yhtenä laivueena (R6). */
    rerolls: 1,
    units: [
      { qty: 1, hull: 'necron_cairn_class_tombship', points: 550, ld: 10,
        mods: { sepulchre: 20 },
        label: 'Cairn + Sepulchre',
        note: 'Sepulchre +50: automaattinen Ld10 ja 20 cm:n sisällä oleva ordnance tuhoutuu 4+.' },
      { qty: 2, hull: 'necron_scythe_class_harvest_ship', points: 275, label: 'Scythe' },
      { qty: 2, hull: 'necron_jackal_class_raider', points: 50, label: 'Jackal', squads: [2] },
    ],
  },
};
