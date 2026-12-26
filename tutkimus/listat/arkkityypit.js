'use strict';

/**
 * Arkkityyppilaivastot tyranid-tutkimukseen (handoff/09_TYRANID_TUTKIMUS.md, vaihe 5C):
 * laillisia 1200 p listoja, jotka eroavat toisistaan hallitusti YHDEN ominaisuuden
 * suhteen ("tikkaat" C1–C8). Laillisuuden ratkaisee fleet builderin validaattori
 * (tools/fleet_lib.js verdict + manualChecks); tässä tiedostossa ei ole listasääntöjä.
 *
 *   node tools/import_fleet.js tutkimus/listat/arkkityypit.js        -> arkkityypit.builds.js
 *   node tutkimus/listat/arkkityypit.js                               -> sama + mitatut tunnusluvut:
 *        arkkityypit_tunnusluvut.json ja ARKKITYYPIT.md (taulukot generoidaan, ei käsin)
 *   node tests/arkkityypit.js [--pelit N]                             -> savutesti moottorilla
 *
 * Määrittelymuoto: tools/import_fleet.js alkukommentti (row/sec/n/opts/ups/flagship/squad).
 * Lisäkentät joita import ei lue: ladder (C1…C8), level (tason nimi), side (tämän tason
 * sivuvaikutukset tikkaan sisällä), also (muut tikkaat joissa SAMA lista on mukana; ei kopioita),
 * alsoNote / alsoLevel / alsoPos (teksti, tason nimi ja paikka toisessa tikkaassa; ilman alsoPos
 * lista on siellä vertailukohta), diffBase (mihin listaan mitattua muutosta verrataan; null = pohja).
 * JSONin fleets[id].tikkaat luettelee kaikki tikkaat joissa lista on (rooli taso / vertailu).
 *
 * Yhteiset valinnat (tikkaan sisällä SAMA komentaja ja sama re-roll-määrä):
 *   Imperial Navy (Bastion Fleets)   Admiral (Ld 9), 100 p, 1 re-roll (sisältyy)
 *   Chaos (Incursion)                Chaos Warmaster (Ld 9), 100 p, 1 re-roll; kallein alus (s. 232)
 *   Orks (Waaagh!)                   Ork Warlord + One extra re-roll, 60 p, 2 re-rollia
 *   Eldar Corsairs (Later Gothic War) Pirate Prince (+2 Ld) + One re-roll, 125 p, 1 re-roll
 *   Tau (Commerce Protection)        Kor'O (Ld 9), 80 p, 1 re-roll
 *   Space Marines (Crusade)          Master of the Fleet (Ld 10) + One re-roll, 75 p, 1 re-roll
 * Escortit: yksi escort-rivi = yksi laivue (2–6, Fleets s. 13); isot määrät jaetaan
 * tasaisesti useaan riviin (sq()). Pelkkää hintaa ilman mallinnettua vaikutusta
 * (proosaoptiot: Power Ram, Overlord/Mars targeting matrix, Shark-veneet) EI oteta.
 */

/* ------------------------------------------------------------ apurit */

/** n alusta tasaisesti laivueisiin (enintään max per laivue). */
function sq(row, n, extra, max) {
  max = max || 6;
  const k = Math.ceil(n / max);
  const base = Math.floor(n / k), plus = n - base * k;
  const out = [];
  for (let i = 0; i < k; i++) out.push(Object.assign({ row, n: base + (i < plus ? 1 : 0) }, extra || {}));
  return out;
}
const rep = (k, u) => Array.from({ length: k }, () => Object.assign({}, u));

/* Komentajapaketit */
const IN_CMD = { row: '^Admiral \\(Ld 9\\)' };
const CH_CMD = { row: '^Chaos Warmaster \\(Ld 9\\)' };
const ORK_CMD = { row: '^Ork Warlord', ups: ['^One extra re-roll'] };
const EL_CMD = { row: '^Pirate Prince', ups: ['^One re-roll'] };
const TAU_CMD = { row: '^Tau Kor.O \\(Ld 9\\)' };
const SM_CMD = { row: '^Master of the Fleet', ups: ['^One re-roll'] };

const IN = 'Imperial Navy — Bastion Fleets';
const CH = 'Chaos — Incursion';
const ORK = 'Orks — Waaagh!';
const EL = 'Eldar Corsairs — Later Gothic War';
const TAU = 'Tau — Commerce Protection';
const SM = 'Space Marines — Crusade';

/* Alukset (tiivis rivi) */
const LUNAR = { row: '^Lunar' };
const LUNAR_NOVA = { row: '^Lunar', opts: ['nova cannon'] };
const GOTHIC = { row: '^Gothic class' };
const TYRANT = { row: '^Tyrant' };
const TYRANT45 = { row: '^Tyrant', opts: ['replace its 30 cm range weapons batteries with 45'] };
const DICTATOR = { row: '^Dictator' };
const DAUNTLESS = { row: '^Dauntless' };
const DAUNTLESS_T = { row: '^Dauntless', opts: ['prow torpedoes'] };
const ENDEAVOUR6 = { row: '^Endeavour', opts: ['prow armour to 6\\+'] };
const ENDEAVOUR = { row: '^Endeavour' };
const AVENGER = { row: '^Avenger' };

const MURDER_L = { row: '^Murder', opts: ['Firepower 4 weapons batteries and Strength 2 lance'] };

/* ------------------------------------------------------------ tikkaat */

const LADDERS = {
  C1: {
    title: 'Kantama',
    q: 'Kannattaako pitkä kantama (kite) vai lähikantama? Aseistuksen painopiste 60 / 45 / 30 cm, hangaarit nollassa.',
    studied: 'patteri-FP ja lanssit kantamaluokittain (FP ≤30/45/60, lanssit suluissa).',
    missing: 'Ei mitään: 3 tasoa × 2 faktiota (IN, Chaos).',
    bias: 'IN:n 60 cm -taso on vain noin puoliksi 60 cm: IN:n ainoat 60 cm alukset ovat taistelulaivoja ja battlecruisereita, ja suhdesäännöt pakottavat 45 cm tukiristeilijät mukaan. IN 60 -tasolla on vähiten runkoja ja hittejä. Chaosin 30 cm -taso on samalla nopein (Slaughter 30 cm vs 25 cm) ja siinä on kuusi risteilijää: kantama ja nopeus kulkevat yhdessä, eikä niitä voi Chaosilla erottaa. Chaos 45 -tasolla on 20 cm Repulsive. Torpedomäärä vaihtelee tasoittain.',
  },
  C2: {
    title: 'Hangaarit',
    q: 'Onko max ordnance paras vastaisku? Launch bayt 0 / 4 / 8 / 12 / 16 / max; loput pisteet tykkialuksiin.',
    studied: 'hangaarit (launch bayt = laivueita per vuoro).',
    missing: 'SM 0 ja 4: Strike Cruiserin perusaseistussääntö (Fleets s. 105: perusaseistuksella vähintään yhtä monta kuin variantteja) pakottaa vähintään puolet SC:istä hangaareilla, joten 0–4 baytä vaatisi lähes pelkän escort-listan (= eri tikas); tilalle tasot 6 ja 8. SM 16: maksimi on 14 (8 SC ei mahdu komentajan kanssa; battle barge 3 baytä / 425 p ja Venerable Emperor 4 baytä / 400 p antavat vähemmän per piste). Tau: kaikki 0–20 + max 34.',
    bias: 'Hangaarien hinta maksetaan eri faktioissa eri aseilla: IN Lunar→Dictator vie 4 lanssia (patterit ja torpedot ennallaan), Chaos Inferno→Devastation vaihtaa 45 cm lanssit 60 cm lansseiksi ja 45/60 cm patterit (14 FP) 30 cm keulapatteriin (6 FP), Tau Merchant→Emissary nostaa nopeutta 15→20 cm ja railgun-FP:tä, SM vaihtaa hangaarin 30 cm pommitustykkiin (FP 5). Alemmilla tasoilla on enemmän escortteja (pistetäyttö). Maksimitasot (Chaos 22, Tau 34) ovat rakenteeltaan eri: Tau 34 = neljä 15 cm Exploreria. Emperor (8 baytä) jätettiin IN:n tasoilta pois, koska se tekisi ylimmistä tasoista 15 cm hitaita; viisi Dictatoria antaa saman 20 baytä 20 cm nopeudella. SM:n perheet A (Venerable Retribution + 5 SC) ja B (7 SC + 2 Gladiusta) ovat vertailukelpoisia vain perheen sisällä.',
  },
  C3: {
    title: 'Max HP + ramming',
    q: 'Kestääkö iso runkomassa ja etupanssari tyranidien ordnancen ja meleen; rammaus. Taulukoissa myös faktion "normaali" vertailulista.',
    studied: 'hitit yhteensä (hp) ja etupanssari (IN ja Orkit 6+ keula; Chaosilla ei 6+ keulaa).',
    missing: 'Ei mitään. Space Hulk on laillinen 1200 p:ssä sekä Chaosilla (Incursion, 650 p) että Orkeilla ("if the fleet is worth up to 1,500 points, it may include one Space hulk", s. 367); molemmat mukana. Lisätaso: Orkkien Rok-lista.',
    bias: 'Max-HP-listat eroavat muustakin kuin hiteistä: IN 10 Endeavouria = paljon 30 cm patteri-FP:tä eikä lansseja; IN "isot rungot" = 60 cm patterit ja paljon torpedoja. Hulkit tuovat hangaarit ja torpedot (Chaos hulk 8 baytä + 24 torpedoa; Orkkien hulkissa noppapohjaiset). Rokit ja hulkit liikkuvat 10 cm. Imperial Power Ram (+5 p, automaattinen osuma rammatessa, Fleets s. 32) ei ole mukana, koska moottori ei mallinna sitä. Rammauksen voima riippuu rammaajan rungon koosta, joten "isot rungot" ja "max HP (monta pientä)" ovat eri hypoteeseja.',
  },
  C4: {
    title: 'Lähitaistelija 30 cm',
    q: 'Maksimi tulivoima ≤ 30 cm kantamalla per piste (patterit + lanssit), nopeus plussaa.',
    studied: 'patteri-FP ≤ 30 cm; JSONissa lisäksi fpPer100 (patteri-FP + pommitus / 100 p) ja lancePer100.',
    missing: 'Ei mitään: IN, Orkit ja Chaos. Chaosin lista on C1:n `ark_chaos_kantama_30` (sama lista, ei kopiota).',
    bias: 'Orkkien heavy gunz ovat 15 cm (luokassa ≤ 30) ja noppa-arvot ovat odotusarvoja. IN-lähitaistelijalla ei ole yhtään lanssia: tyranid-escorttien abeam-vaikeus pattereille korostuu. Tikas on poikkileikkaus (yksi lista per faktio), ei portaikko; vertaa C1:n 30 cm -tasoihin.',
  },
  C5: {
    title: 'Escortit vs capitalit',
    q: '(a) niin escort-painotteinen kuin laillista (tykki- ja torpedovariantti), (b) noin puolet pisteistä escortteja, (c) vain capitaleja.',
    studied: 'escorttien osuus pisteistä (esc-%) ja capital/escort-runkomäärät.',
    missing: 'Ei mitään: 4 faktiota × (a tykki, a torpedo, b tykki, b torpedo, c).',
    bias: '(a)-listoissa komentaja istuu escortilla (laillista: "assigned to a ship", Fleets s. 11; Orkit "ship or squadron"). Escort-osuuden mukana muuttuu kerralla moni asia: hitit (escort 1 hp), turretit ja kilvet per hitti, nopeus, laivueiden määrä. Orkkien (c) sisältää Kroolboyn ja Hammerin dorsal launch bayt (~6) ja Hammerin torpedot. Eldarin (c) = 5 Shadowta, vain 30 hp.',
  },
  C6: {
    title: 'Nova Cannon',
    q: '0 / 1 / 2 / 3 / 4 Nova Cannonia, muu aseistus mahdollisimman sama.',
    studied: 'Nova Cannonien määrä.',
    missing: 'AdMech jätettiin pois (pyyntö "jos helppoa"); IN riittää kysymykseen. Taso 5 (kaikki viisi Lunaria) olisi laillinen, mutta sitä ei pyydetty.',
    bias: 'Lunarin Nova-vaihto korvaa keulan 6 torpedoa: Novat ja torpedot vaihtuvat yhdessä. Joka toinen taso vie yhden Swordin (−4 FP, −1 hp, −2 turrettia) pistetäytön takia.',
  },
  C7: {
    title: 'Torpedot',
    q: 'Torpedomaksimi (Cobrat + torpedokeulat) vs sama laivasto minimitorpedoin keulavaihdoilla.',
    studied: 'torpedovahvuus.',
    missing: 'Lunarien torpedoja ei poisteta min-tasolla: niiden ainoa vaihto on Nova Cannon, joka on C6:n muuttuja.',
    bias: 'max→keskitaso vaihtaa Dauntlessien torpedot takaisin lansseiksi (+12 lanssia); keskitaso→min vaihtaa Cobrat Swordeiksi (10 → 8 runkoa, enemmän FP:tä ja turretteja, hitaampia).',
  },
  C8: {
    title: 'Lanssit vs patterit',
    q: 'Sama faktio ja kantamaluokka; lanssipainotteinen vs patteripainotteinen (tyranid-escortit abeam: lanssi osuu aina 4+).',
    studied: 'lanssit vs patteri-FP samassa kantamaluokassa.',
    missing: 'Chaosilla ei keskitasoa: lanssi-Murder on rajattu neljään 1200 p:ssä (2 per 750 p tai osa, s. 279).',
    bias: 'IN-patteritaso (Tyrant) on osin 45 cm (4+4), lanssitasot kokonaan 30 cm. Chaosin lanssilistan Acheronit tuovat 45 cm patterit ja patterilistan Hadesit 60 cm lanssit: peilikuvamainen epäpuhtaus kummassakin. Kaikilla IN-tasoilla samat 4 Firestormia ja 30 torpedoa.',
  },
};

const FLEETS = [
  /* ================================================================ C1 KANTAMA */
  {
    id: 'ark_in_kantama_60', ladder: 'C1', level: '60', list: IN,
    name: 'IN · kantama 60 cm', units: [IN_CMD,
      { row: '^Retribution' }, { row: '^Overlord' }, TYRANT45, TYRANT45, ...sq('^Sword', 4)],
    side: 'Ainoat IN:n 60 cm alukset ovat taistelulaivoja ja battlecruisereita; suhdesäännöt (BB 1 per 3 risteilijää/BC, BC 1 per 2 risteilijää) vaativat kaksi tukiristeilijää, jotka ovat Tyrantteja 45 cm -päivityksellä. Painopiste on siksi noin puolet 60 cm ja puolet 45 cm. Swordit (30 cm) täyttävät pisteet.',
  },
  {
    id: 'ark_in_kantama_45', ladder: 'C1', level: '45', list: IN,
    name: 'IN · kantama 45 cm', units: [IN_CMD,
      { row: '^Armageddon' }, TYRANT45, TYRANT45, TYRANT45, TYRANT45, ...sq('^Sword', 2)],
    side: 'Ei 45 cm taistelulaivaa: battlecruiser (Armageddon) + neljä 45 cm Tyrantia. Armageddonin dorsal lance on 60 cm.',
  },
  {
    id: 'ark_in_kantama_30', ladder: 'C1', level: '30', list: IN,
    name: 'IN · kantama 30 cm', units: [IN_CMD,
      AVENGER, LUNAR, LUNAR, LUNAR, LUNAR, ...sq('^Sword', 5)],
    side: 'Avenger (grand cruiser, 30 cm FP 16+16) + neljä Lunaria; ei Dominatoreja (Nova Cannon) eikä Gothicien puhdasta lanssilinjaa.',
  },
  {
    id: 'ark_chaos_kantama_60', ladder: 'C1', level: '60', list: CH, also: ['C3'],
    alsoNote: { C3: 'Chaosin "normaali" vertailulista: Desolator + Acheron + 3 Carnagea + 2 Iconoclastia.' },
    name: 'Chaos · kantama 60 cm', units: [CH_CMD,
      { row: '^Desolator' }, { row: '^Acheron' }, { row: '^Carnage' }, { row: '^Carnage' }, { row: '^Carnage' }, ...sq('^Iconoclast', 2)],
    side: 'Carnagen kylkipatterit ovat puoliksi 45 cm (6+6) ja puoliksi 60 cm (4+4); Acheronin dorsal lance ja keulapatteri ovat 45 cm. Desolatorissa 9 torpedoa.',
  },
  {
    id: 'ark_chaos_kantama_45', ladder: 'C1', level: '45', list: CH,
    name: 'Chaos · kantama 45 cm', units: [CH_CMD,
      { row: '^Repulsive', opts: ['dorsal lances to 45'] }, { row: '^Hades' }, { row: '^Murder' }, { row: '^Murder' }, { row: '^Murder' }, ...sq('^Idolator', 3)],
    side: 'Murderin keulalanssi ja Hadesin lanssit ovat 60 cm (lanssit, ei pattereita). Repulsivessa 6 torpedoa ja dorsal lance nostettu 45 cm:iin (+10 p).',
  },
  {
    id: 'ark_chaos_kantama_30', ladder: 'C1', level: '30', list: CH, also: ['C4', 'C3'],
    alsoNote: {
      C4: 'Chaosin lähitaistelija ON sama lista kuin C1:n 30 cm -taso: Slaughter (30 cm FP 22 + lanssit 4 / 165 p, 30 cm nopeus) on Chaosin paras ≤ 30 cm tulivoima per piste; Murderin patterit ovat 45 cm.',
      C3: 'Chaosin eniten hittejä tavallisilla rungoilla (51 hp): 6 Slaughteria + 3 Iconoclastia.',
    },
    alsoPos: { C4: 0 }, alsoLevel: { C4: 'max FP ≤ 30 cm' },
    name: 'Chaos · kantama 30 cm', units: [CH_CMD,
      ...rep(6, { row: '^Slaughter' }), ...sq('^Iconoclast', 3)],
    side: 'Slaughter on Chaosin ainoa 30 cm risteilijä ja samalla nopein (30 cm vs 25 cm): nopeus muuttuu kantaman mukana. Ei torpedoja. Kuusi risteilijää viiden capitalin sijaan (+5 hp).',
  },

  /* ================================================================ C2 HANGAARIT */
  /* IN: viisi risteilijää, k Lunaria -> Dictatoreiksi (4 baytä, +40 p), Swordit täyttävät.
     Lunar ja Dictator: sama runko (8 hp, 20 cm, 6+ keula), molemmissa 6 torpedoa ja 30 cm FP 6+6;
     Lunarin 2+2 lanssia vaihtuvat 4 hangaariin ja yhteen turrettiin. */
  {
    id: 'ark_in_hangaari_0', ladder: 'C2', level: '0', list: IN, also: ['C6', 'C3'],
    alsoNote: {
      C6: 'Nova Cannon 0 -taso ON sama lista kuin C2:n hangaari 0 (5 Lunaria + 5 Swordia), ei kopiota.',
      C3: 'IN:n "normaali" vertailulista: 5 Lunaria + 5 Swordia.',
    },
    alsoPos: { C6: 0 }, alsoLevel: { C6: '0' },
    name: 'IN · hangaarit 0', units: [IN_CMD, ...rep(5, LUNAR), ...sq('^Sword', 5)],
    side: 'Pohja: 5 Lunaria + 5 Swordia.',
  },
  {
    id: 'ark_in_hangaari_4', ladder: 'C2', level: '4', list: IN,
    name: 'IN · hangaarit 4', units: [IN_CMD, DICTATOR, ...rep(4, LUNAR), ...sq('^Sword', 4)],
    side: '1 Lunar -> Dictator (−4 lanssia, +1 turret), −1 Sword.',
  },
  {
    id: 'ark_in_hangaari_8', ladder: 'C2', level: '8', list: IN,
    name: 'IN · hangaarit 8', units: [IN_CMD, DICTATOR, DICTATOR, ...rep(3, LUNAR), ...sq('^Sword', 3)],
    side: '2 Lunaria -> Dictatoreiksi, −2 Swordia.',
  },
  {
    id: 'ark_in_hangaari_12', ladder: 'C2', level: '12', list: IN,
    name: 'IN · hangaarit 12', units: [IN_CMD, ...rep(3, DICTATOR), LUNAR, LUNAR, ...sq('^Sword', 2)],
    side: '3 Lunaria -> Dictatoreiksi, −3 Swordia.',
  },
  {
    id: 'ark_in_hangaari_16', ladder: 'C2', level: '16', list: IN,
    name: 'IN · hangaarit 16', units: [IN_CMD, ...rep(4, DICTATOR), LUNAR],
    side: '4 Lunaria -> Dictatoreiksi, ei escortteja (1160 p).',
  },
  {
    id: 'ark_in_hangaari_20', ladder: 'C2', level: '20 (max)', list: IN,
    name: 'IN · hangaarit 20 (max)', units: [IN_CMD, ...rep(5, DICTATOR)],
    side: 'Maksimi 1200 p:ssä Admiralin kanssa (myös Emperor + 3 Dictatoria antaisi 20, mutta 15 cm). Ei escortteja, ei lansseja.',
  },
  /* Chaos: viisi risteilijää, k Infernoa -> Devastationeiksi (+10 p), Iconoclastit täyttävät.
     Inferno ja Devastation: 8 hp, 25 cm, 5+; Infernon 45 cm lanssit 2+2 ja 45/60 cm patterit (14 FP)
     vaihtuvat 60 cm lansseihin 2+2, 30 cm keulapatteriin (6) ja 4 hangaariin, +1 turret. */
  {
    id: 'ark_chaos_hangaari_0', ladder: 'C2', level: '0', list: CH,
    name: 'Chaos · hangaarit 0', units: [CH_CMD, ...rep(5, { row: '^Inferno' }), ...sq('^Iconoclast', 6)],
    side: 'Pohja: 5 Infernoa + 6 Iconoclastia.',
  },
  {
    id: 'ark_chaos_hangaari_4', ladder: 'C2', level: '4', list: CH,
    name: 'Chaos · hangaarit 4', units: [CH_CMD, { row: '^Devastation' }, ...rep(4, { row: '^Inferno' }), ...sq('^Iconoclast', 6)],
    side: '1 Inferno -> Devastation.',
  },
  {
    id: 'ark_chaos_hangaari_8', ladder: 'C2', level: '8', list: CH,
    name: 'Chaos · hangaarit 8', units: [CH_CMD, ...rep(2, { row: '^Devastation' }), ...rep(3, { row: '^Inferno' }), ...sq('^Iconoclast', 6)],
    side: '2 Infernoa -> Devastationeiksi.',
  },
  {
    id: 'ark_chaos_hangaari_12', ladder: 'C2', level: '12', list: CH,
    name: 'Chaos · hangaarit 12', units: [CH_CMD, ...rep(3, { row: '^Devastation' }), ...rep(2, { row: '^Inferno' }), ...sq('^Iconoclast', 5)],
    side: '3 Infernoa -> Devastationeiksi, −1 Iconoclast.',
  },
  {
    id: 'ark_chaos_hangaari_16', ladder: 'C2', level: '16', list: CH,
    name: 'Chaos · hangaarit 16', units: [CH_CMD, ...rep(4, { row: '^Devastation' }), { row: '^Inferno' }, ...sq('^Iconoclast', 5)],
    side: '4 Infernoa -> Devastationeiksi, −1 Iconoclast.',
  },
  {
    id: 'ark_chaos_hangaari_22', ladder: 'C2', level: '22 (max)', list: CH,
    name: 'Chaos · hangaarit 22 (max)', units: [CH_CMD, { row: '^Styx' }, ...rep(4, { row: '^Devastation' }), ...sq('^Iconoclast', 2)],
    side: 'Maksimi: Styx (heavy cruiser, 6 baytä, 60 cm keulapatteri 6 + lanssi 2) + 4 Devastationia; 5 Devastationia antaisi vain 20. Rakenne poikkeaa portaista 0–16 (heavy cruiser, 4 Iconoclastia vähemmän).',
  },
  /* Tau: kymmenen pientä capitalia, k Merchantia (Ke'lshan, 0 baytä, 15 cm) -> Emissaryiksi
     (Dal'yth, 2 baytä, 20 cm, railgun 8 vs 6, +15 p); Orcat täyttävät (vaativat Merchantin
     koukkuja). Kaikki valitut alukset ilman gravitic launcheria (moottori ei tue sitä). */
  {
    id: 'ark_tau_hangaari_0', ladder: 'C2', level: '0', list: TAU,
    name: 'Tau · hangaarit 0', units: [TAU_CMD, ...rep(10, { row: '^Merchant class starship — Ke' }), { row: '^Orca', n: 6 }],
    side: 'Pohja: 10 Merchant (Ke\'lshan) + 6 Orcaa.',
  },
  {
    id: 'ark_tau_hangaari_4', ladder: 'C2', level: '4', list: TAU,
    name: 'Tau · hangaarit 4', units: [TAU_CMD, ...rep(2, { row: '^Emissary class starship — Dal' }), ...rep(8, { row: '^Merchant class starship — Ke' }), { row: '^Orca', n: 5 }],
    side: '2 Merchantia -> Emissaryiksi (Dal\'yth), −1 Orca.',
  },
  {
    id: 'ark_tau_hangaari_8', ladder: 'C2', level: '8', list: TAU,
    name: 'Tau · hangaarit 8', units: [TAU_CMD, ...rep(4, { row: '^Emissary class starship — Dal' }), ...rep(6, { row: '^Merchant class starship — Ke' }), { row: '^Orca', n: 4 }],
    side: '4 Merchantia -> Emissaryiksi, −2 Orcaa.',
  },
  {
    id: 'ark_tau_hangaari_12', ladder: 'C2', level: '12', list: TAU,
    name: 'Tau · hangaarit 12', units: [TAU_CMD, ...rep(6, { row: '^Emissary class starship — Dal' }), ...rep(4, { row: '^Merchant class starship — Ke' }), { row: '^Orca', n: 2 }],
    side: '6 Merchantia -> Emissaryiksi, −4 Orcaa.',
  },
  {
    id: 'ark_tau_hangaari_16', ladder: 'C2', level: '16', list: TAU,
    name: 'Tau · hangaarit 16', units: [TAU_CMD, ...rep(8, { row: '^Emissary class starship — Dal' }), ...rep(2, { row: '^Merchant class starship — Ke' }), { row: '^Orca', n: 2 }],
    side: '8 Merchantia -> Emissaryiksi, −4 Orcaa.',
  },
  {
    id: 'ark_tau_hangaari_20', ladder: 'C2', level: '20', list: TAU,
    name: 'Tau · hangaarit 20', units: [TAU_CMD, ...rep(10, { row: '^Emissary class starship — Dal' })],
    side: 'Kaikki 10 Emissaryja; ei Merchanteja eikä Orcia (Orcat tarvitsisivat Merchantin/Explorerin koukkuja).',
  },
  {
    id: 'ark_tau_hangaari_34', ladder: 'C2', level: '34 (max)', list: TAU,
    name: 'Tau · hangaarit 34 (max)', units: [TAU_CMD, ...rep(4, { row: '^Explorer class starship — Vash' }), { row: '^Emissary class starship — Dal' }, { row: '^Orca', n: 2 }],
    side: 'Maksimi: 4 Exploreria (Vash\'ya, 8 baytä, 12 hp, 15 cm, 1 kilpi) + Emissary. Rakenne täysin eri kuin portailla 0–20: isot rungot, vähemmän railgun-tulivoimaa.',
  },
  /* SM: kaksi rakenneperhettä, joiden sisällä ainoa ero on Strike Cruiserin hangaari <-> keulan
     30 cm pommitustykki FP 5 -vaihto (s. 105; perusaseistusta vähintään yhtä monella kuin
     variantteja). A = Venerable battle barge (Retribution-runko) + 5 SC; B = 7 SC + 2 Gladiusta. */
  {
    id: 'ark_sm_hangaari_6', ladder: 'C2', level: '6', list: SM,
    name: 'SM · hangaarit 6 (A)', units: [SM_CMD, { row: '^Venerable', hull: '54' },
      ...rep(3, { row: '^Strike cruisers' }), ...rep(2, { row: '^Strike cruisers', opts: ['firepower-5, range 30 cm \\(front arc only\\) bombardment'] })],
    side: 'Perhe A: Venerable Retribution (60 cm patterit 12+12, lanssit 3, torpedot 9) + 3 perus-SC + 2 pommitus-SC.',
  },
  {
    id: 'ark_sm_hangaari_8', ladder: 'C2', level: '8', list: SM, diffBase: null,
    name: 'SM · hangaarit 8 (B)', units: [SM_CMD,
      ...rep(4, { row: '^Strike cruisers' }), ...rep(3, { row: '^Strike cruisers', opts: ['firepower-5, range 30 cm \\(front arc only\\) bombardment'] }), ...sq('^Gladius', 2)],
    side: 'Perhe B: 4 perus-SC + 3 pommitus-SC + 2 Gladiusta.',
  },
  {
    id: 'ark_sm_hangaari_10', ladder: 'C2', level: '10', list: SM, diffBase: 'ark_sm_hangaari_6',
    name: 'SM · hangaarit 10 (A)', units: [SM_CMD, { row: '^Venerable', hull: '54' }, ...rep(5, { row: '^Strike cruisers' })],
    side: 'Perhe A: kuten taso 6, mutta kaikki 5 SC perusaseistuksella (2 pommitustykkiä -> 4 baytä).',
  },
  {
    id: 'ark_sm_hangaari_14', ladder: 'C2', level: '14 (max)', list: SM, diffBase: 'ark_sm_hangaari_8',
    name: 'SM · hangaarit 14 (max, B)', units: [SM_CMD, ...rep(7, { row: '^Strike cruisers' }), ...sq('^Gladius', 2)],
    side: 'Perhe B: kaikki 7 SC perusaseistuksella. Maksimi: 8 SC ei mahdu komentajan kanssa, battle barge (3 baytä / 425 p) ja Venerable Emperor (4 baytä / 400 p) antavat vähemmän hangaareja per piste.',
  },

  /* ================================================================ C3 MAX HP + RAMMING */
  {
    id: 'ark_in_hp_isot', ladder: 'C3', level: 'isot rungot', list: IN,
    name: 'IN · HP isot rungot', units: [IN_CMD, { row: '^Retribution' }, ...rep(4, LUNAR)],
    side: 'Taistelulaiva + 4 risteilijää, kaikilla 6+ keula. Imperial Power Ram (+5 p, Fleets s. 32) jätetty pois: proosavaikutus, moottori ei mallinna.',
  },
  {
    id: 'ark_in_hp_max', ladder: 'C3', level: 'max HP', list: IN,
    name: 'IN · HP max (Endeavour 6+)', units: [IN_CMD, ...rep(10, ENDEAVOUR6)],
    side: '10 Endeavouria ilmaisella 6+ keulapanssarilla (kääntyvyys 90° -> 45°): eniten hittejä per piste (60 hp). Pienet rungot (6 hp, 1 kilpi) rammaavat 6 nopalla.',
  },
  {
    id: 'ark_chaos_hp_isot', ladder: 'C3', level: 'isot rungot', list: CH,
    name: 'Chaos · HP isot rungot', units: [CH_CMD, { row: '^Desolator' }, { row: '^Repulsive' }, ...rep(3, { row: '^Carnage' })],
    side: 'Isoimmat tavalliset rungot: Desolator (12 hp) + Repulsive (10 hp) + 3 Carnagea (suhdesääntöjen minimi). Chaosilla ei ole 6+ keulaa.',
  },
  {
    id: 'ark_chaos_hp_hulk', ladder: 'C3', level: 'Space Hulk', list: CH,
    name: 'Chaos · Space Hulk', units: [CH_CMD, { row: '^Chaos Space Hulk' }, { row: '^Slaughter' }, { row: '^Slaughter' }, ...sq('^Iconoclast', 4)],
    side: 'Chaos Space Hulk (40 hp, 10 cm, 4+ joka suuntaan, kaikki aseet) + 2 Slaughteria + 4 Iconoclastia. Hulkissa 8 hangaaria ja 24 torpedoa: lista ei ole puhdas HP-taso.',
  },
  {
    id: 'ark_ork_hp_kk', ladder: 'C3', level: 'Kill Kroozer + rammer', list: ORK,
    name: 'Orkit · HP Kill Kroozerit + Brutet', units: [ORK_CMD, ...rep(6, { row: '^Kill kroozer' }), ...sq('^Brute', 8)],
    side: 'Kroozerikatto (6) täynnä Kill Kroozereita (10 hp, 6+ keula, 155 p), loput Brute ramshipeihin.',
  },
  {
    id: 'ark_ork_hp_hulk', ladder: 'C3', level: 'Space Hulk', list: ORK,
    name: 'Orkit · Space Hulk', units: [Object.assign({}, ORK_CMD, { flagship: 'hulk' }), { row: '^Ork hulk', tag: 'hulk' },
      ...rep(3, { row: '^Kill kroozer' }), ...sq('^Brute', 3)],
    side: 'Ork hulk (40 hp, 10 cm; Warlord pakollinen hulkille, s. 367) + 3 Kill Kroozeria + 3 Brutea. Hulkissa noppapohjaiset hangaarit ja torpedot.',
  },
  {
    id: 'ark_ork_hp_rok', ladder: 'C3', level: 'Kill Kroozer + Rok', list: ORK,
    name: 'Orkit · HP Kill Kroozerit + Rokit', units: [ORK_CMD, ...rep(6, { row: '^Kill kroozer' }), { row: '^Rok', sec: 'ORK ROKS' }, { row: '^Rok', sec: 'ORK ROKS' }, ...sq('^Brute', 2)],
    side: 'Lisätaso: Rok (8 hp / 80 p, Defence, 10 cm) on halvin hitti Orkeilla. Rokit eivät pysy kroozereiden tahdissa.',
  },

  /* ================================================================ C4 LÄHITAISTELIJA 30 CM */
  {
    id: 'ark_in_lahi_30', ladder: 'C4', level: 'max FP ≤ 30 cm', list: IN,
    name: 'IN · lähitaistelija', units: [IN_CMD, AVENGER, AVENGER, ...rep(5, ENDEAVOUR), ...sq('^Sword', 4)],
    side: 'Eniten 30 cm patteri-FP:tä per piste: 2 Avengeria (FP 32 / 200 p) + 5 Endeavouria (FP 14 / 110 p) + Swordit. Ei lansseja; nopeus 20 cm (Swordit 25).',
  },
  {
    id: 'ark_ork_lahi_30', ladder: 'C4', level: 'max FP ≤ 30 cm', list: ORK,
    name: 'Orkit · lähitaistelija', units: [ORK_CMD, ...rep(6, { row: '^Kill kroozer' }), ...sq('^Savage', 7)],
    side: '6 Kill Kroozeria (heavy gunz 15 cm 4+4+6, gunz 30 cm D6+D6) + 7 Savage gunshipiä (heavy gunz 15 cm 4). Heavy gunzien kantama on 15 cm.',
  },

  /* ================================================================ C5 ESCORT VS CAPITAL */
  {
    id: 'ark_in_escort_a_tykki', ladder: 'C5', level: 'a tykki', list: IN,
    name: 'IN · escortit (Sword)', units: [IN_CMD, ...sq('^Sword', 31)],
    side: '100 % escortteja: Admiral on escortilla (Fleets s. 11: "assigned to a ship").',
  },
  {
    id: 'ark_in_escort_a_torp', ladder: 'C5', level: 'a torpedo', list: IN,
    name: 'IN · escortit (Cobra)', units: [IN_CMD, ...sq('^Cobra', 36)],
    side: '100 % escortteja (Cobra 30 cm, 4+ panssari, 1 turret).',
  },
  {
    id: 'ark_in_escort_b_tykki', ladder: 'C5', diffBase: 'ark_in_escort_a_tykki', level: 'b tykki', list: IN,
    name: 'IN · puolet escortteja (Sword)', units: [IN_CMD, ...rep(3, LUNAR), ...sq('^Sword', 15)],
    side: '3 Lunaria + 15 Swordia.',
  },
  {
    id: 'ark_in_escort_b_torp', ladder: 'C5', diffBase: 'ark_in_escort_a_torp', level: 'b torpedo', list: IN,
    name: 'IN · puolet escortteja (Cobra)', units: [IN_CMD, ...rep(3, LUNAR), ...sq('^Cobra', 18)],
    side: '3 Lunaria + 18 Cobraa.',
  },
  {
    id: 'ark_in_escort_c', ladder: 'C5', diffBase: 'ark_in_escort_b_tykki', level: 'c capitalit', list: IN,
    name: 'IN · vain capitaleja', units: [IN_CMD, ...rep(6, LUNAR)],
    side: '6 Lunaria.',
  },
  {
    id: 'ark_chaos_escort_a_tykki', ladder: 'C5', level: 'a tykki', list: CH,
    name: 'Chaos · escortit (Idolator)', units: [CH_CMD, ...sq('^Idolator', 24)],
    side: '100 % escortteja; Warmaster escortilla (kallein alus = mikä tahansa Idolator).',
  },
  {
    id: 'ark_chaos_escort_a_torp', ladder: 'C5', level: 'a torpedo', list: CH,
    name: 'Chaos · escortit (Infidel)', units: [CH_CMD, ...sq('^Infidel', 27)],
    side: '100 % escortteja (Infidel: 2 torpedoa + FP 2).',
  },
  {
    id: 'ark_chaos_escort_b_tykki', ladder: 'C5', diffBase: 'ark_chaos_escort_a_tykki', level: 'b tykki', list: CH,
    name: 'Chaos · puolet escortteja (Idolator)', units: [CH_CMD, ...rep(3, { row: '^Carnage' }), ...sq('^Idolator', 12)],
    side: '3 Carnagea + 12 Idolatoria.',
  },
  {
    id: 'ark_chaos_escort_b_torp', ladder: 'C5', diffBase: 'ark_chaos_escort_a_torp', level: 'b torpedo', list: CH,
    name: 'Chaos · puolet escortteja (Infidel)', units: [CH_CMD, ...rep(3, { row: '^Carnage' }), ...sq('^Infidel', 13)],
    side: '3 Carnagea + 13 Infidelia.',
  },
  {
    id: 'ark_chaos_escort_c', ladder: 'C5', diffBase: 'ark_chaos_escort_b_tykki', level: 'c capitalit', list: CH,
    name: 'Chaos · vain capitaleja', units: [CH_CMD, ...rep(6, { row: '^Carnage' })],
    side: '6 Carnagea.',
  },
  {
    id: 'ark_eldar_escort_a_tykki', ladder: 'C5', level: 'a tykki', list: EL,
    name: 'Eldar · escortit (Aconite)', units: [EL_CMD, ...sq('^Aconite', 19)],
    side: '100 % escortteja; Pirate Prince escortilla.',
  },
  {
    id: 'ark_eldar_escort_a_torp', ladder: 'C5', level: 'a torpedo', list: EL,
    name: 'Eldar · escortit (Nightshade)', units: [EL_CMD, ...sq('^Nightshade', 26)],
    side: '100 % escortteja (Nightshade: 2 torpedoa + FP 1).',
  },
  {
    id: 'ark_eldar_escort_b_tykki', ladder: 'C5', diffBase: 'ark_eldar_escort_a_tykki', level: 'b tykki', list: EL,
    name: 'Eldar · puolet escortteja (Aconite)', units: [EL_CMD, { row: '^Shadow' }, { row: '^Shadow' }, { row: '^Solaris' }, ...sq('^Aconite', 9)],
    side: '2 Shadowta + Solaris + 9 Aconitea.',
  },
  {
    id: 'ark_eldar_escort_b_torp', ladder: 'C5', diffBase: 'ark_eldar_escort_a_torp', level: 'b torpedo', list: EL,
    name: 'Eldar · puolet escortteja (Nightshade)', units: [EL_CMD, { row: '^Shadow' }, { row: '^Shadow' }, { row: '^Solaris' }, ...sq('^Nightshade', 13)],
    side: '2 Shadowta + Solaris + 13 Nightshadea.',
  },
  {
    id: 'ark_eldar_escort_c', ladder: 'C5', diffBase: 'ark_eldar_escort_b_tykki', level: 'c capitalit', list: EL,
    name: 'Eldar · vain capitaleja', units: [EL_CMD, ...rep(5, { row: '^Shadow' })],
    side: '5 Shadowta (ei Eclipsejä: hangaarit pidetään nollassa).',
  },
  {
    id: 'ark_ork_escort_a_tykki', ladder: 'C5', level: 'a tykki', list: ORK,
    name: 'Orkit · escortit (Onslaught)', units: [ORK_CMD, ...sq('^Onslaught', 32)],
    side: '100 % escortteja; Warlord escort-laivueessa (s. 366: "ship or squadron").',
  },
  {
    id: 'ark_ork_escort_a_torp', ladder: 'C5', level: 'a torpedo', list: ORK,
    name: 'Orkit · escortit (Ravager)', units: [ORK_CMD, ...sq('^Ravager', 28)],
    side: '100 % escortteja (Ravager: D6 torpedoa + gunz 2).',
  },
  {
    id: 'ark_ork_escort_b_tykki', ladder: 'C5', diffBase: 'ark_ork_escort_a_tykki', level: 'b tykki', list: ORK, also: ['C3'],
    alsoNote: { C3: 'Orkkien "normaali" vertailulista: 4 Kill Kroozeria + 14 Onslaughtia.' },
    name: 'Orkit · puolet escortteja (Onslaught)', units: [ORK_CMD, ...rep(4, { row: '^Kill kroozer' }), ...sq('^Onslaught', 14)],
    side: '4 Kill Kroozeria + 14 Onslaughtia.',
  },
  {
    id: 'ark_ork_escort_b_torp', ladder: 'C5', diffBase: 'ark_ork_escort_a_torp', level: 'b torpedo', list: ORK,
    name: 'Orkit · puolet escortteja (Ravager)', units: [ORK_CMD, ...rep(4, { row: '^Kill kroozer' }), ...sq('^Ravager', 13)],
    side: '4 Kill Kroozeria + 13 Ravageria.',
  },
  {
    id: 'ark_ork_escort_c', ladder: 'C5', diffBase: 'ark_ork_escort_b_tykki', level: 'c capitalit', list: ORK,
    name: 'Orkit · vain capitaleja', units: [ORK_CMD, ...rep(4, { row: '^Kill kroozer' }), { row: '^Kroolboy' }, { row: '^Hammer' }],
    side: '4 Kill Kroozeria + Kroolboy + Hammer. Ilman battleshipejä capital-lista ei yllä 1160 p:hen (kroozerikatto 6 × 155 p); jokaisessa Orkkien battleshipissä on dorsal launch bayt (D3+1), joten tällä tasolla on hangaareja.',
  },

  /* ================================================================ C6 NOVA CANNON */
  /* 5 Lunaria, k niistä keulan Nova Cannonilla (+20 p, korvaa 6 torpedoa); Swordit täyttävät.
     Taso 0 = ark_in_hangaari_0 (sama lista, also: C6). */
  ...[1, 2, 3, 4].map(k => ({
    id: 'ark_in_nova_' + k, ladder: 'C6', level: String(k), list: IN,
    name: 'IN · Nova Cannon ×' + k,
    units: [IN_CMD, ...rep(k, LUNAR_NOVA), ...rep(5 - k, LUNAR), ...sq('^Sword', [5, 5, 4, 4, 3][k])],
    side: k + ' Lunarin torpedokeula -> Nova Cannon (yhteensä −' + 6 * k + ' torpedoa), Swordeja ' + [5, 5, 4, 4, 3][k] + '.',
  })),

  /* ================================================================ C7 TORPEDOT */
  {
    id: 'ark_in_torpedo_max', ladder: 'C7', level: 'max', list: IN,
    name: 'IN · torpedot max', units: [IN_CMD, LUNAR, LUNAR, ...rep(4, DAUNTLESS_T), ...sq('^Cobra', 10)],
    side: '2 Lunaria + 4 Dauntlessia torpedokeulalla (Str 6) + 10 Cobraa.',
  },
  {
    id: 'ark_in_torpedo_mid', ladder: 'C7', level: 'keskitaso', list: IN,
    name: 'IN · torpedot keskitaso', units: [IN_CMD, LUNAR, LUNAR, ...rep(4, DAUNTLESS), ...sq('^Cobra', 10)],
    side: 'Dauntlessien keula takaisin lansseiksi (3 lanssia per alus, 30 cm, ilmainen vaihto): −24 torpedoa, +12 lanssia. Cobrat ennallaan.',
  },
  {
    id: 'ark_in_torpedo_min', ladder: 'C7', level: 'min', list: IN,
    name: 'IN · torpedot min', units: [IN_CMD, LUNAR, LUNAR, ...rep(4, DAUNTLESS), ...sq('^Sword', 8)],
    side: 'Lisäksi Cobrat -> Swordit (8 vs 10 runkoa; Sword: FP 4, 2 turrettia, 5+ panssari, 25 cm). Jäljellä vain Lunarien 12 torpedoa (Nova-vaihto on C6:ssa).',
  },

  /* ================================================================ C8 LANSSIT VS PATTERIT */
  {
    id: 'ark_in_lanssi_lanssi', ladder: 'C8', level: 'lanssit', list: IN,
    name: 'IN · lanssit (Gothic)', units: [IN_CMD, ...rep(5, GOTHIC), ...sq('^Firestorm', 4)],
    side: '5 Gothicia (30 cm lanssit 4+4, torpedot 6) + 4 Firestormia.',
  },
  {
    id: 'ark_in_lanssi_seka', ladder: 'C8', level: 'seka', list: IN,
    name: 'IN · seka (Lunar)', units: [IN_CMD, ...rep(5, LUNAR), ...sq('^Firestorm', 4)],
    side: '5 Lunaria (lanssit 2+2, FP 6+6) + 4 Firestormia.',
  },
  {
    id: 'ark_in_lanssi_patteri', ladder: 'C8', level: 'patterit', list: IN,
    name: 'IN · patterit (Tyrant)', units: [IN_CMD, ...rep(5, TYRANT), ...sq('^Firestorm', 4)],
    side: '5 Tyrantia (30 cm FP 6+6 ja 45 cm FP 4+4, torpedot 6) + 4 Firestormia. Tyrantin 4+4 on 45 cm: patteritaso ei ole puhdas 30 cm.',
  },
  {
    id: 'ark_chaos_lanssi_lanssi', ladder: 'C8', level: 'lanssit', list: CH,
    name: 'Chaos · lanssit (Murder-lanssi + Acheron)', units: [CH_CMD, ...rep(4, MURDER_L), { row: '^Acheron' }, { row: '^Acheron' }],
    side: '4 Murderia lanssivariantilla (enintään 2 per 750 p tai osa, s. 279 -> 4) + 2 Acheronia.',
  },
  {
    id: 'ark_chaos_lanssi_patteri', ladder: 'C8', level: 'patterit', list: CH,
    name: 'Chaos · patterit (Murder + Hades)', units: [CH_CMD, ...rep(4, { row: '^Murder' }), { row: '^Hades' }, { row: '^Hades' }],
    side: '4 perus-Murderia + 2 Hadesia (heavy cruiser -peili lanssilistalle). Hadesissa 60 cm lanssit 2+2 ja Murderissa keulalanssi 2.',
  },
];

/* ======================================================================
   Mitatut tunnusluvut ratkaistuista profiileista (ei käsin).
   ====================================================================== */

const EXP = (d) => (d ? (d.n || 1) * ((d.d || 6) + 1) / 2 + (d.plus || 0) : 0);
const rangeClass = (r) => (r <= 30 ? 'r30' : r <= 45 ? 'r45' : 'r60');

/**
 * Yhden laivaston tunnusluvut (r = FL.buildFleet-tulos). Kaikki luetaan simulaattorin
 * profiileista (r.profiles, r.roster), eli juuri siitä mitä moottori pelaa.
 *   patteri-FP, lanssit, torpedot: raakasumma kaikista aseriveistä (molemmat kyljet mukana,
 *     ei kaarianalyysiä); noppa-arvot (Orkit: D6+2 jne.) odotusarvoina, lippu *Dice
 *   kantamaluokka: ≤ 30 cm -> r30 (myös Orkkien 15 cm heavy gunz), 31–45 -> r45, > 45 -> r60
 *   nopeus: profiilin nimellisnopeus (Eldar: purjeiden keskiarvo = abeam-nopeus; ks. speedRange)
 *   commanderLd: lippulaivan kiinteä Ld tai "+2" (Pirate Prince); Orkeilla ei kiinteää Ld:tä
 */
function metrics(r) {
  const ships = r.roster.ships.map(k => r.profiles[k]);
  const m = {
    points: r.points, ships: ships.length, capital: 0, escort: 0, escortPoints: 0,
    squadrons: r.roster.squadrons.length,
    hits: 0, bays: 0, baysDice: false, lance: 0, lanceBy: { r30: 0, r45: 0, r60: 0 },
    battery: { r30: 0, r45: 0, r60: 0 }, batteryDice: false, bombardment: 0,
    torpedo: 0, torpedoDice: false, nova: 0, turrets: 0, shields: 0, holofields: 0,
    speedMin: Infinity, speedMax: -Infinity, speedRange: null,
    rerolls: r.roster.rerolls + (r.roster.rerollsSelf || 0),
    commander: null, commanderLd: null, flagship: null,
  };
  for (const p of ships) {
    if (p.type === 'Escort') { m.escort++; m.escortPoints += p.points; } else m.capital++;
    m.hits += p.hits;
    m.turrets += p.turrets || 0;
    m.shields += p.shields || 0;
    if (p.defence && p.defence.kind && p.defence.kind !== 'shields') m.holofields++;
    m.speedMin = Math.min(m.speedMin, p.speed);
    m.speedMax = Math.max(m.speedMax, p.speed);
    if (Array.isArray(p.speeds)) {
      const lo = Math.min(...p.speeds), hi = Math.max(...p.speeds);
      m.speedRange = m.speedRange ? [Math.min(m.speedRange[0], lo), Math.max(m.speedRange[1], hi)] : [lo, hi];
    }
    if (p.build && p.build.commander) {
      m.commander = p.build.commander;
      m.flagship = p.name;
      m.commanderLd = p.ldFixed != null ? String(p.ldFixed) : p.ldAdd != null ? '+' + p.ldAdd : '–';
    }
    for (const w of p.weapons || []) {
      if (w.type === 'bay') { m.bays += w.bays != null ? w.bays : EXP(w.baysDice); if (w.baysDice) m.baysDice = true; }
      else if (w.type === 'lance') { const v = w.str != null ? w.str : EXP(w.strDice); m.lance += v; m.lanceBy[rangeClass(w.range)] += v; }
      else if (w.type === 'battery') { const v = w.fp != null ? w.fp : EXP(w.fpDice); m.battery[rangeClass(w.range)] += v; if (w.fpDice) m.batteryDice = true; }
      else if (w.type === 'bombardment') m.bombardment += w.fp != null ? w.fp : EXP(w.fpDice);
      else if (w.type === 'torpedo') { m.torpedo += w.str != null ? w.str : EXP(w.strDice); if (w.strDice) m.torpedoDice = true; }
      else if (w.type === 'nova') m.nova++;
    }
  }
  m.batteryTotal = m.battery.r30 + m.battery.r45 + m.battery.r60;
  m.escortShare = Math.round(100 * m.escortPoints / r.points);
  m.fpPer100 = Math.round(1000 * (m.batteryTotal + m.bombardment) / r.points) / 10;
  m.lancePer100 = Math.round(1000 * m.lance / r.points) / 10;
  delete m.escortPoints;
  return m;
}

/* ------------------------------------------------------------ kokoonpano yhdellä rivillä */

const SHORT_OPT = [
  [/nova cannon/i, 'Nova'],
  [/45 cm range weapons batteries/i, '45 cm'],
  [/Strength 2 lance/i, 'lanssivariantti'],
  [/bombardment cannon battery/i, 'pommitustykki'],
  [/prow armour to 6/i, '6+ keula'],
  [/dorsal lances to 45/i, 'dorsal 45 cm'],
  [/prow torpedoes|torpedo tubes|torpedo launcha/i, 'torpedokeula'],
];
function shortOpt(t) {
  for (const [re, s] of SHORT_OPT) if (re.test(t)) return s;
  return String(t).slice(0, 24);
}
function shortClass(U) {
  const label = (U.entry && U.entry.label) || U.className || '?';
  if (/^Venerable/i.test(label)) return 'Venerable (' + String(U.className || '').split(/ class /i)[0].toLowerCase().replace(/^./, c => c.toUpperCase()) + ')';
  const base = label.split(/ class /i)[0].replace(/\*+$/, '').replace(/ cruisers$/i, ' cruiser');
  const conf = /— (\S+?)(?: Mk \S+)? configuration/i.exec(label);
  return conf ? base + ' ' + conf[1] : base;
}
function composition(r) {
  const parts = [];
  for (const U of r.verdict.F.units) {
    if (U.kind === 'commander') {
      const ups = (U.upgrades || []).filter(x => x.state === 'take').map(x => x.label);
      parts.push({ key: 'cmd' + parts.length, text: U.entry.label + (ups.length ? ' + ' + ups.join(' + ') : '') });
      continue;
    }
    const tags = (U.options || []).filter(o => o.state === 'take').map(o => shortOpt(o.text));
    const name = shortClass(U) + (tags.length ? ' [' + tags.join(', ') + ']' : '');
    const esc = !!U.squadron;
    const prev = parts.find(x => x.name === name && x.esc === esc);
    if (prev) { prev.hulls += U.hulls; prev.rows++; continue; }
    parts.push({ key: name, name, esc, hulls: U.hulls, rows: 1 });
  }
  return parts.map(x => x.text || (x.esc ? x.name + ' ×' + x.hulls + ' (' + x.rows + ' laivue' + (x.rows > 1 ? 'tta' : '') + ')'
    : (x.hulls > 1 ? x.hulls + '× ' : '') + x.name)).join(' · ');
}

/* ------------------------------------------------------------ erot tasojen välillä */

const DIFF_FIELDS = [
  ['points', 'p'], ['capital', 'capitalit'], ['escort', 'escortit'], ['hits', 'hp'], ['bays', 'hangaarit'],
  ['lance', 'lanssit'], ['battery.r30', 'FP≤30'], ['battery.r45', 'FP45'], ['battery.r60', 'FP60'],
  ['bombardment', 'pommitus'], ['torpedo', 'torpedot'], ['nova', 'Nova'], ['turrets', 'turretit'],
  ['shields', 'kilvet'], ['speedMin', 'hitain'], ['speedMax', 'nopein'],
];
const getf = (m, f) => f.split('.').reduce((o, k) => o[k], m);
const fmtn = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
function diffText(a, b) {
  const out = [];
  for (const [f, label] of DIFF_FIELDS) {
    const x = getf(a, f), y = getf(b, f);
    if (x !== y) out.push(label + ' ' + fmtn(x) + '→' + fmtn(y));
  }
  return out.join(', ') || 'ei mitattua eroa';
}

/* ------------------------------------------------------------ tuotos */

const FACTION_NAME = {
  imperial: 'Imperial Navy', chaos: 'Chaos', ork: 'Orkit', eldar: 'Eldar Corsairs', tau: 'Tau', spacemarines: 'Space Marines',
};

/** Rakentaa kaikki listat, tunnusluvut ja tekstit. Ei kirjoita mitään. */
function buildAll(o) {
  o = o || {};
  const path = require('path');
  const FL = require('../../tools/fleet_lib');
  const IF = require('../../tools/import_fleet');
  const buildsFile = path.join(__dirname, 'arkkityypit.builds.js');
  const rel = FL.relRoot(buildsFile);
  const defsRel = FL.relRoot(__filename);
  const { results } = IF.importFleets(FLEETS, { file: rel, defsFile: defsRel, only: o.only });
  for (const r of results) for (const p of Object.values(r.profiles)) p.build.file = rel;
  const buildsText = FL.buildsFileText(results, { file: rel, defs: defsRel });
  const B = FL.builder();
  const data = {
    meta: {
      tuottaja: 'node tutkimus/listat/arkkityypit.js',
      builds: rel,
      katalogi: B.catalog.src, bfg_data_sha1: B.catalogSha, domain_sha1: B.domainSha, profiles_sha1: FL.baseProfiles().sha,
      moottori: {
        laivueet: FL.engineReads('squadrons'), rerollit: FL.engineReads('commander'), ldAdd: FL.engineReads('ldAdd'),
        boardingMult: FL.engineReads('boardingValueMultiplier'),
        huom: 'Lukeeko tämän haaran js/engine.js + js/ai.js kentän (tools/fleet_lib.js engineReads). false = data kirjattu, ei vielä vaikutusta peliin.',
      },
      huom: 'Luvut luetaan simulaattorin profiileista. Patteri-FP/lanssit/torpedot ovat raakasummia kaikista aseriveistä (molemmat kyljet), noppa-aseet odotusarvoina. Kantamaluokat: r30 ≤ 30 cm, r45 31–45 cm, r60 > 45 cm.',
    },
    ladders: LADDERS,
    fleets: {},
  };
  for (const r of results) {
    const def = FLEETS.find(f => f.id === r.id);
    data.fleets[r.id] = {
      ladder: def.ladder, level: def.level, also: def.also || [],
      tikkaat: [{ tikas: def.ladder, taso: def.level, rooli: 'taso' }].concat((def.also || []).map(k => ({
        tikas: k, taso: (def.alsoLevel && def.alsoLevel[k]) || def.level,
        rooli: def.alsoPos && def.alsoPos[k] != null ? 'taso' : 'vertailu',
      }))),
      faction: r.faction,
      factionName: FACTION_NAME[r.faction] || r.faction, list: r.list, name: def.name, roster: r.id,
      composition: composition(r), side: def.side || null, alsoNote: def.alsoNote || null,
      alsoLevel: def.alsoLevel || null, alsoPos: def.alsoPos || null,
      diffBase: def.diffBase === undefined ? undefined : def.diffBase,
      metrics: metrics(r),
      approx: r.report.approx.map(a => '[' + a.kind + '] ' + a.unit + ': ' + a.text),
    };
  }
  return { results, buildsFile, buildsText, data };
}

function mdTable(rows, data) {
  const F = data.fleets;
  const anyBomb = rows.some(x => F[x.id].metrics.bombardment > 0);
  const head = ['id', 'taso', 'p', 'kokoonpano', 'cap/esc', 'hp', 'hang.', 'lanssit', 'FP ≤30/45/60']
    .concat(anyBomb ? ['pomm.'] : []).concat(['torp.', 'Nova', 'turr.', 'kilvet', 'nopeus', 'rr', 'Ld', 'esc-%']);
  const lines = ['| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|'];
  for (const x of rows) {
    const f = F[x.id], m = f.metrics;
    const dice = (v, d) => fmtn(v) + (d ? '~' : '');
    const sp = m.speedMin === m.speedMax ? String(m.speedMin) : m.speedMin + '–' + m.speedMax;
    const lvl = x.ref ? '(' + f.ladder + ') ' + ((f.alsoLevel && f.alsoLevel[x.key]) || f.level) : f.level;
    const cells = ['`' + x.id + '`', lvl, String(m.points), f.composition,
      m.capital + '/' + m.escort, String(m.hits), dice(m.bays, m.baysDice),
      m.lance ? fmtn(m.lance) + ' (' + [m.lanceBy.r30, m.lanceBy.r45, m.lanceBy.r60].map(fmtn).join('/') + ')' : '0',
      [m.battery.r30, m.battery.r45, m.battery.r60].map(fmtn).join('/') + (m.batteryDice ? '~' : '')]
      .concat(anyBomb ? [fmtn(m.bombardment)] : [])
      .concat([dice(m.torpedo, m.torpedoDice), String(m.nova), String(m.turrets),
        m.holofields ? 'holo ×' + m.holofields : String(m.shields),
        sp + (m.speedRange ? ' (' + m.speedRange[0] + '–' + m.speedRange[1] + ')' : ''),
        String(m.rerolls), m.commanderLd, String(m.escortShare)]);
    lines.push('| ' + cells.map(c => String(c).replace(/\|/g, '/')).join(' | ') + ' |');
  }
  return lines.join('\n');
}

function markdown(data, smoke) {
  const F = data.fleets;
  const ids = Object.keys(F);
  const L = [];
  L.push('# Arkkityyppilaivastot — tyranid-tutkimuksen tikkaat C1–C8');
  L.push('');
  L.push('**Generoitu tiedosto** (`node tutkimus/listat/arkkityypit.js`); älä muokkaa käsin. Määrittelyt, sivuvaikutustekstit ja');
  L.push('tikkaiden kuvaukset ovat tiedostossa `tutkimus/listat/arkkityypit.js`; kaikki luvut alla on **mitattu** simulaattorin');
  L.push('profiileista (`' + data.meta.builds + '`), jotka `tools/import_fleet.js` ratkaisee fleet builderin validaattorilla.');
  L.push('Koneluettava versio: `tutkimus/listat/arkkityypit_tunnusluvut.json`. Savutesti: `node tests/arkkityypit.js`.');
  L.push('');
  L.push('Katalogi: ' + data.meta.katalogi + ' (bfg_data.json sha1 ' + data.meta.bfg_data_sha1 + ', domain.js sha1 ' + data.meta.domain_sha1 + ').');
  L.push('');
  L.push('## Yhteiset valinnat');
  L.push('');
  L.push('| faktio | builderin lista | komentaja (sama koko faktion tikkaissa) | re-rollit |');
  L.push('|---|---|---|---|');
  const seenF = new Set();
  for (const id of ids) {
    const f = F[id];
    if (seenF.has(f.faction)) continue;
    seenF.add(f.faction);
    L.push('| ' + f.factionName + ' | ' + f.list + ' | ' + f.composition.split(' · ')[0] + ' | ' + f.metrics.rerolls + ' |');
  }
  L.push('');
  L.push('* Pisteet 1160–1200 kaikilla listoilla. Escortit laivueina 2–6 (Fleets s. 13); yksi rivi = yksi laivue.');
  L.push('* Proosaoptioita (hinta mutta ei mallinnettua vaikutusta: Imperial Power Ram, Overlord/Mars targeting matrix,');
  L.push('  Shark-veneet, Warlordin lisäpäivitykset) ei ole otettu, jotta pisteet eivät valu mallintamattomaan.');
  L.push('* Sarakkeet: **cap/esc** runkoja; **hp** hitit yhteensä; **hang.** launch bayt (laivueita/vuoro); **lanssit** lanssivahvuus');
  L.push('  yhteensä (suluissa ≤30/45/60 cm); **FP ≤30/45/60** patteri-FP kantamaluokittain; **pomm.** pommitustykit (SM, Ork Hammer); **torp.**');
  L.push('  torpedovahvuus; **turr.** turretit; **kilvet** kilvet (holo = Eldar holofields); **nopeus** hitain–nopein nimellisnopeus');
  L.push('  (Eldar: suluissa purjeiden vaihteluväli); **rr** laivaston re-rollit; **Ld** komentajan Ld (Orkit: –, Eldar: +2);');
  L.push('  **esc-%** escorttien osuus pisteistä. Kaikki summat ovat raakasummia aseriveistä (molemmat kyljet mukana).');
  L.push('  `~` = sisältää noppa-aseita, luku on odotusarvo.');
  L.push('');
  for (const [key, ld] of Object.entries(data.ladders)) {
    L.push('## ' + key + ' ' + ld.title);
    L.push('');
    L.push(ld.q);
    if (ld.studied) { L.push(''); L.push('Tutkittu suure: ' + ld.studied); }
    L.push('');
    const own = ids.filter(id => F[id].ladder === key);
    const refs = ids.filter(id => F[id].ladder !== key && F[id].also.includes(key));
    const factions = [...new Set(own.concat(refs).map(id => F[id].faction))];
    for (const fac of factions) {
      /* Toisen tikkaan lista: alsoPos = paikka tasojen joukossa (on osa portaikkoa),
         muuten vertailukohtana loppuun. */
      const rows = own.filter(id => F[id].faction === fac).map(id => ({ id, key }));
      for (const id of refs.filter(i => F[i].faction === fac)) {
        const pos = F[id].alsoPos && F[id].alsoPos[key];
        if (pos != null) rows.splice(pos, 0, { id, key, ref: true, seq: true });
        else rows.push({ id, key, ref: true });
      }
      L.push('### ' + (FACTION_NAME[fac] || fac));
      L.push('');
      L.push(mdTable(rows, data));
      L.push('');
      L.push('Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):');
      L.push('');
      let prev = null;
      for (const x of rows) {
        const f = F[x.id];
        const note = (x.ref && f.alsoNote && f.alsoNote[key]) || f.side || '';
        if (x.ref && !x.seq) {
          L.push('* `' + x.id + '` — vertailukohta tikkaasta ' + f.ladder + ': ' + note);
          continue;
        }
        const lvl = x.ref ? ((f.alsoLevel && f.alsoLevel[key]) || f.level) : f.level;
        /* diffBase: null = perheen/tikkaan pohja (ei vertailua), id = vertaa siihen, puuttuu = edellinen rivi */
        const base = !x.ref && f.diffBase !== undefined ? f.diffBase : (prev && prev.id);
        L.push('* `' + x.id + '` (' + lvl + '): ' + (base ? 'vs `' + base + '`: ' + diffText(F[base].metrics, f.metrics) + '. ' : '') + note);
        prev = x;
      }
      L.push('');
    }
    if (ld.missing) { L.push('**Tekemättä jääneet tasot:** ' + ld.missing); L.push(''); }
    if (ld.bias) { L.push('**Tunnetut vinoumat:** ' + ld.bias); L.push(''); }
  }
  L.push('## Muunnoksen approksimaatiot (koskevat näitä listoja)');
  L.push('');
  const groups = new Map();
  for (const id of ids) for (const a of F[id].approx) {
    const k = a.replace(/^(\[[^\]]+\]) [^:]+: /, '$1 ').replace(/\(\d+ laivaston/, '(N laivaston');
    if (!groups.has(k)) groups.set(k, []);
    if (!groups.get(k).includes(id)) groups.get(k).push(id);
  }
  if (!groups.size) L.push('Ei approksimaatioita.');
  for (const [k, list] of groups) {
    L.push('* ' + k + ' — ' + (list.length === ids.length ? 'kaikki ' + ids.length + ' listaa' : list.length + ' listaa: ' + list.map(x => '`' + x + '`').join(', ')));
  }
  L.push('');
  const E = data.meta.moottori;
  L.push('Moottorin tila tässä haarassa (`js/engine.js` + `js/ai.js`): laivueet ' + (E.laivueet ? 'luetaan' : '**eivät ole käytössä**') +
    ', komentajan re-rollit ' + (E.rerollit ? 'luetaan' : '**eivät ole käytössä**') + ', Pirate Princen Ld +2 (ldAdd) ' +
    (E.ldAdd ? 'luetaan' : '**ei käytössä**') + ', Warlordin boarding ×2 ' + (E.boardingMult ? 'luetaan' : '**ei käytössä**') + '.');
  if (!E.laivueet || !E.rerollit) {
    L.push('Listojen laivuejako ja re-rollit on kirjattu rostereihin (`squadrons`, `rerolls`, `profile.cmd`) ja tulevat voimaan,');
    L.push('kun vaiheen 2 moottori (laivueet + re-rollit, E3) yhdistetään; siihen asti ne eivät vaikuta tuloksiin.');
  }
  L.push('');
  L.push('Muuta: Tau Orcien ja');
  L.push('Explorerien gravitic hookit tarkistetaan builderissa mutta ovat moottorissa vaikutuksettomia (Fleets s. 450: "no effect in');
  L.push('game terms"). Tau-listoissa ei ole yhtään gravitic launcheria, koska moottori ei tue sitä (puuttuisi profiilista).');
  L.push('');
  if (smoke) {
    L.push('## Savutesti');
    L.push('');
    L.push('`node tests/arkkityypit.js --pelit ' + smoke.gamesPerList + ' --vastustaja ' + smoke.opponents.join(',') + ' --kirjaa`: ' +
      smoke.lists + ' listaa × ' + smoke.gamesPerList + ' peliä per vastustaja, ' + smoke.scenario + ' (siemenet 1–' + smoke.gamesPerList +
      ', joka toisessa puolet vaihdettu).');
    L.push('');
    L.push('| vastustaja | laivueita | pelejä | kaatumisia | keskeneräisiä | vuororaja täyttyi |');
    L.push('|---|---|---|---|---|---|');
    for (const [o, v] of Object.entries(smoke.perOpponent)) {
      L.push('| `' + o + '` | ' + v.squadrons + ' | ' + v.games + ' | ' + v.crashes + ' | ' + v.unfinished + ' | ' + v.turnLimit + ' |');
    }
    L.push('');
    L.push('`opp_tyranids` (js/builds.generated.js) on vanha rosteri ilman laivueita: sen escortit pelaavat yksittäin.');
    L.push('`fb_opp_tyranids` on sama 1200 p lista fleet builderin kautta laivueineen (tutkimus/listat/own_lists.builds.js).');
    const os = smoke.opponents;
    if (os.length > 1) {
      const sig = (r, o) => JSON.stringify(r[o] && [r[o].turns, r[o].vp]);
      const same = Object.values(smoke.perList).every(r => os.every(o => sig(r, o) === sig(r, os[0])));
      if (same) {
        L.push('Pelit olivat siemen siemeneltä identtiset kaikkia vastustajia vastaan: rosterien alukset ovat samat, ja tämän');
        L.push('haaran moottori ei vielä lue laivuejakoa (ks. yllä). Vertailu on valmiina vaiheen 2 moottorille.');
      } else {
        L.push('Pelit erosivat vastustajien välillä (laivuejako vaikuttaa).');
      }
    }
    L.push('Savutesti todistaa vain, että listat latautuvat ja pelaavat loppuun; tulokset eivät ole tutkimusdataa.');
    L.push('');
    const ea = Object.entries(smoke.engineApprox || {});
    if (ea.length) {
      L.push('Moottorin pelinaikaiset approksimaatiot (vuororajaa lukuun ottamatta; pelejä joissa laukesi):');
      L.push('');
      for (const [k, v] of ea) L.push('* `' + k + '` ' + v.games + ' peliä (' + v.lists.length + ' listaa' + (v.lists.length <= 6 ? ': ' + v.lists.join(', ') : '') + '; vastustaja ' + v.opponents.join('/') + ') — ' + v.why);
    } else {
      L.push('Moottorin pelinaikaisia approksimaatioita ei lauennut (vuororajaa lukuun ottamatta).');
    }
    L.push('');
    if (smoke.problems && smoke.problems.length) {
      L.push('Ongelmat:');
      L.push('');
      for (const p of smoke.problems) L.push('* ' + p);
      L.push('');
    }
  }
  return L.join('\n');
}

module.exports = FLEETS;
module.exports.FLEETS = FLEETS;
module.exports.LADDERS = LADDERS;
module.exports.metrics = metrics;
module.exports.composition = composition;
module.exports.buildAll = buildAll;
module.exports.markdown = markdown;

if (require.main === module) {
  const fs = require('fs');
  const path = require('path');
  const IF = require('../../tools/import_fleet');
  const { results, buildsFile, buildsText, data } = buildAll();
  fs.writeFileSync(buildsFile, buildsText, 'utf8');
  const jsonFile = path.join(__dirname, 'arkkityypit_tunnusluvut.json');
  fs.writeFileSync(jsonFile, JSON.stringify(data, null, 1) + '\n', 'utf8');
  const smokeFile = path.join(__dirname, 'arkkityypit_savutesti.json');
  const smoke = fs.existsSync(smokeFile) ? JSON.parse(fs.readFileSync(smokeFile, 'utf8')) : null;
  fs.writeFileSync(path.join(__dirname, 'ARKKITYYPIT.md'), markdown(data, smoke) + '\n', 'utf8');
  if (!process.argv.includes('--quiet')) IF.printReport(results);
  let bad = 0;
  for (const r of results) {
    if (r.points > 1200 || r.points < 1160) { bad++; console.log('PISTEET ' + r.id + ': ' + r.points + ' (tavoite 1160–1200)'); }
  }
  console.log('\n' + results.length + ' listaa -> tutkimus/listat/arkkityypit.builds.js, arkkityypit_tunnusluvut.json, ARKKITYYPIT.md' +
    (bad ? '; pistepoikkeamia ' + bad : ''));
  if (bad) process.exit(1);
}
