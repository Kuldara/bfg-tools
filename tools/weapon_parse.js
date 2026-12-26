'use strict';

/**
 * Aserivien ja alusstatsien luokittelija ja jäsentimet — YKSI lähde sekä
 * tools/import_profiles.js:lle (js/profiles.generated.js) että
 * tools/fleet_lib.js:lle (fleet builder -polun profiilit). Kaksi eri
 * luokittelijaa samasta datasta on kahden totuuden ongelma: builder-polku jäi
 * aiemmin jälkeen vaiheen 2a korjauksista (tyranidien koneet, Necron Portal,
 * lightning arc, tyranidien prow/thorax-sijainnit, P/S-hangaarien jako).
 *
 * Siirretty sellaisenaan tools/import_profiles.js:stä (kalibrointikorjaukset,
 * kohta 7); import_profiles.js:n tuloste ei muuttunut tavuakaan.
 *
 *   parseWeaponRow(raw, i, faction, optLoc, gaps, nextId)  yksi kirjan aserivi
 *     [nimi, kantama, vahvuus, kaari] -> simulaattorin aseet (0..n kpl)
 *   optLocOf(sh, faction)  tyranidien aseen sijainti optiotaulun otsikosta
 */

/* --------------------------------------------------------------- FAKTIOT */
const FACTION_OF = {
  'IMPERIAL NAVY': 'imperial',
  'SPACE MARINES': 'spacemarines',
  'ADEPTUS MECHANICUS': 'admech',
  'INQUISITION': 'inquisition',
  'ROGUE TRADERS': 'roguetraders',
  'CHAOS': 'chaos',
  'ELDAR': 'eldar',
  'DARK ELDAR': 'darkeldar',
  'ORKS': 'ork',
  'NECRON': 'necron',
  'TYRANID': 'tyranid',
  "TAU KOR’VATTRA": 'tau',
  "TAU KOR’OR’VESH": 'tau',
  'TAU': 'tau',
  'DEMIURG': 'demiurg',
  'NICASSAR': 'nicassar',
  'KROOT': 'kroot',
  'HIGH ORBIT DEFENCES': 'defences',
  'LOW ORBIT DEFENCES': 'defences',
  'ADDITIONAL VESSELS': 'additional',
};

/* ------------------------------------------------------------ ASELUOKAT
   Sama taulu ja sama järjestys kuin fleet builderin domain.js:1533.
   Järjestyksellä on väliä: /torpedo/ testataan ennen /boarding/, joten
   "Boarding torpedoes" on torpedo eikä kontaktiase. */
const WEP_CLASS = [
  [/lance|bio-plasma|particle whip|ion cannon/i, 'lance'],
  [/nova cannon/i, 'nova'],
  [/bombardment/i, 'bombardment'],
  [/torpedo/i, 'torpedo'],
  [/gravitic launcher/i, 'graviticlauncher'],
  [/orbital mine/i, 'mines'],
  [/launch bay|attack craft|bays/i, 'bay'],
  [/gravitic hook/i, 'hook'],
  /* Dark Eldarin Impaler assault module on prow-ordnancea eikä kontaktiase:
     "launched like an assault boat" ja oma H&R-isku (Fleets s. 346, E5).
     Fleet builderin luokittelija pitää sitä kontaktiaseena. */
  [/impaler/i, 'impaler'],
  [/ram|klaw|claw|tentacle/i, 'contact'],
  [/star pulse/i, 'starpulse'],
  /* Necron Portal EI ole patteri: "Each portal confers an additional hit and
     run attack to the Necron vessel" (Fleets s. 401). Fleet builderin
     luokittelija ei tunne sitä, joten se lisätään tähän (A2-L7). */
  [/^portal$/i, 'portal'],
];
function classify(name) {
  for (const [re, t] of WEP_CLASS) if (re.test(name)) return t;
  return 'battery';
}

/* Mitä moottori osaa tällä hetkellä ajaa. Muut kirjataan puutteiksi. */
const SUPPORTED = new Set(['lance', 'nova', 'bombardment', 'torpedo', 'bay', 'battery', 'contact', 'portal',
  'graviticlauncher', 'impaler']);
/* Gravitic hook: "gravitic hooks have no effect in game terms – ships do not
   start a game attached to their parent ship ... the number of gravitic hooks
   is unimportant when calculating victory points" (Fleets s. 450, 466).
   Orbital mines ('mines') eivät ole yhdenkään aluksen perusaseena; ne ovat
   kampanjarefit (Fleets s. 23, 452) ja jäävät puutteeksi jos ilmaantuvat. */
const IGNORABLE = new Set(['hook']);

/** E5: aserivit joilla on oma moottorimekanisminsa. Palauttaa simulaattorin
    aserivin tyyppikentät tai null. Yhteinen tools/fleet_lib.js:n kanssa
    (helpers()), jotta builder-polku ja generoidut profiilit eivät eriydy.
      graviticlauncher: Tau-ohjukset — torpedosalvo, nopeus vapaasti
        20-40 cm, 45° ohjaus ja rapautuminen (Fleets s. 451; engine.js
        graviticGuide)
      impaler: Impaler assault module (Fleets s. 346; engine.js launchImpalers) */
function specialWeaponFields(type, wname, rng, str) {
  if (type === 'graviticlauncher') {
    return { type: 'torpedo', gravitic: true, speed: rng.max || 40, minSpeed: rng.min || 20,
      ...(str.dice ? { strDice: str.dice } : { str: str.n }) };
  }
  /* "a specialised form of prow mounted attack craft" (s. 346): DE 3 Prow Armament Damaged osuu siihen */
  if (type === 'impaler') return { type: 'impaler', speed: 30, loc: 'prow' };
  return null;
}

/* --------------------------------------------------------------- KONEET
   Kirjan hangaaririvi kertoo konetyypit nimellä ja kantamalla, esim.
   "Furies: 30 cm / Starhawks: 20 cm". Nimi kartoitetaan js/rules.js:n
   CRAFT-avaimeksi; tunnistamaton nimi on puute eikä hiljainen pudotus. */
const CRAFT_OF = {
  furies: 'fury', fury: 'fury',
  starhawks: 'starhawk', starhawk: 'starhawk',
  sharks: 'shark', shark: 'shark',
  swiftdeaths: 'swiftdeath', swiftdeath: 'swiftdeath',
  doomfires: 'doomfire', doomfire: 'doomfire',
  dreadclaws: 'dreadclaw', dreadclaw: 'dreadclaw',
  'fighta-bommas': 'fightabomma', 'fighta-bomma': 'fightabomma',
  thunderhawk: 'thunderhawk', thunderhawks: 'thunderhawk',
  darkstar: 'darkstar', darkstars: 'darkstar',
  eagle: 'eagle', eagles: 'eagle',
  nightwing: 'nightwing', nightwings: 'nightwing',
  phoenix: 'phoenix', phoenixes: 'phoenix',
  vampire: 'vampire', vampires: 'vampire',
  barracudas: 'barracuda', barracuda: 'barracuda',
  mantas: 'manta', manta: 'manta',
  'assault boats': 'assault', 'assault boat': 'assault', 'attack craft': 'fighter',
  fighters: 'fighter', fighter: 'fighter',
  bombers: 'bomber', bomber: 'bomber',
};
/* Faktiokohtaiset ohitukset yleisille konenimille. Tyranidien hangaaririvi
   sanoo "Fighters: 20 cm / Assault Boats: 15 cm" (Fleets s. 424, 432), ja
   ilman ohitusta nimi kartoittui yleisiin 30 cm:n avaimiin (A1-L2, A2-L2). */
const CRAFT_OF_FACTION = {
  tyranid: {
    fighters: 'tyranidFighter', fighter: 'tyranidFighter',
    'assault boats': 'tyranidAssault', 'assault boat': 'tyranidAssault',
  },
  /* Dark Eldar (Fleets s. 345, 352): hangaaririvi sanoo "Fighters: 30 cm /
     Bombers: 20 cm / Assault Boats: 30 cm", mutta koneet ovat Raptor,
     Razorwing ja Slavebringer omine sääntöineen (E5). */
  darkeldar: {
    fighters: 'raptor', fighter: 'raptor',
    bombers: 'razorwing', bomber: 'razorwing',
    'assault boats': 'slavebringer', 'assault boat': 'slavebringer',
  },
};
/* Kun hangaaririvi ei nimeä konetyyppejä ("30 cm"), käytetään faktion
   omia koneita. Tyranideilla vain hävittäjät ja rynnäkköveneet (s. 424). */
const FACTION_CRAFT = {
  imperial: ['fury', 'starhawk'],
  admech: ['fury', 'starhawk'],
  inquisition: ['fury', 'starhawk'],
  roguetraders: ['fury', 'starhawk'],
  defences: ['fury', 'starhawk'],
  additional: ['fury', 'starhawk'],
  spacemarines: ['thunderhawk'],
  chaos: ['swiftdeath', 'doomfire', 'dreadclaw'],
  ork: ['fightabomma', 'assault'],
  eldar: ['darkstar', 'eagle'],
  darkeldar: ['raptor', 'razorwing', 'slavebringer'],   // Fleets s. 345 (E5)
  tau: ['barracuda', 'manta'],
  tyranid: ['tyranidFighter', 'tyranidAssault'],
};

/** "Furies: 30 cm / Starhawks: 20 cm" -> { craft:['fury','starhawk'], unknown:[] } */
function parseCraft(text, faction) {
  const out = { craft: [], unknown: [] };
  const s = String(text || '');
  const own = CRAFT_OF_FACTION[faction] || {};
  for (const m of s.matchAll(/([A-Za-z'’ -]+?)\s*:\s*\d+\s*cm/g)) {
    const raw = m[1].trim().replace(/^\(|\)$/g, '').toLowerCase();
    if (/torpedo/.test(raw)) continue;          // hangaarin torpedorivi, ei konetyyppi
    const key = own[raw] || CRAFT_OF[raw];
    if (key) { if (!out.craft.includes(key)) out.craft.push(key); }
    else out.unknown.push(m[1].trim());
  }
  return out;
}

/* ------------------------------------------------------------------ KAARET */
const ARC_OF = {
  'Front': 'F',
  'Left': 'L',
  'Right': 'R',
  'Rear': 'A',
  'Left/front/right': 'LFR',
  'Left/front': 'LF',
  'Front/right': 'FR',
  'Left/right': 'LR',
  'All round': 'ALL',
  'All around': 'ALL',
  'Quadrant': 'LFR',        // yhden neljänneksen aseet: kirja piirtää ne kaavioon
  '–': null,                // ordnance: kaarta ei ole
  '– / All round': 'ALL',
};

/* ------------------------------------------------------------ APUFUNKTIOT */
const num = (v, def) => {
  const m = String(v == null ? '' : v).match(/-?\d+/);
  return m ? Number(m[0]) : def;
};

/** "15 cm" -> 15, "30 – 150 cm" -> {min:30,max:150}, "Contact" -> 0 */
function parseRange(t) {
  const s = String(t || '').trim();
  if (/^contact$/i.test(s)) return { contact: true };
  if (s === '–' || s === '') return { none: true };
  const span = s.match(/(\d+)\s*[–\-]\s*(\d+)\s*cm/);
  if (span) return { min: Number(span[1]), max: Number(span[2]) };
  const one = s.match(/(\d+)\s*cm/);
  if (one) return { max: Number(one[1]) };
  /* "Fighters: 30 cm / Bombers: 20 cm" — hangaarin kantamat ovat konekohtaisia
     eivätkä aluksen; moottori lukee ne CRAFT-taulusta. */
  if (/:\s*\d+\s*cm/.test(s)) return { perCraft: s };
  return { raw: s };
}

/** "6" -> {n:6}; "D6+2" -> {dice:{n:1,d:6,plus:2}}; "2 squadrons" -> {squadrons:2} */
function parseStrength(t) {
  const s = String(t == null ? '' : t).trim();
  if (/^\d+$/.test(s)) return { n: Number(s) };
  const sq = s.match(/^(\d+)\s*\/\s*(\d+)\s*squadrons?$/i);
  if (sq) return { squadrons: Number(sq[1]) + Number(sq[2]), split: [Number(sq[1]), Number(sq[2])] };
  const sq2 = s.match(/^(\d+)\s*squadrons?$/i);
  if (sq2) return { squadrons: Number(sq2[1]) };
  const dice = s.match(/^(\d*)D(\d+)\s*(?:\+\s*(\d+))?$/i);
  if (dice) return { dice: { n: dice[1] ? Number(dice[1]) : 1, d: Number(dice[2]), plus: dice[3] ? Number(dice[3]) : 0 } };
  const cap = s.match(/^capacity\s*:\s*(\d+)/i);
  if (cap) return { capacity: Number(cap[1]) };
  return { special: s };
}

/* Kirjan SHIELDS-sarake tarkoittaa NELJÄÄ eri asiaa, ja ne on erotettava:
     numero        = kilvet
     "–"           = ei mitään
     "Holofields"  = Eldarin holofieldit (ei kilpiä lainkaan)
     "Shadowfield" = Dark Eldarin vastine
     "N+ save"     = Necronin reactive hull -pelastus (Fleets s. 400)
   Aiempi num()-luku antoi Necronin Cairnille 4 KILPEÄ, vaikka arvo on
   4+ pelastusheitto. Se on eri mekanismi ja eri suuruusluokka. */
function parseDefence(t) {
  const v = String(t == null ? '' : t).trim();
  if (!v || /^[–-]$/.test(v)) return { kind: 'none', shields: 0 };
  if (/holofield/i.test(v)) return { kind: 'holofields', shields: 0 };
  if (/shadowfield/i.test(v)) return { kind: 'shadowfield', shields: 0 };
  const sv = v.match(/^(\d)\s*\+\s*save/i);
  if (sv) return { kind: 'save', shields: 0, save: Number(sv[1]) };
  if (/^\d+$/.test(v)) return { kind: 'shields', shields: Number(v) };
  return { kind: 'unknown', shields: 0, raw: v };
}

/** "6+ front / 5+" -> {front:6, side:5, rear:5}; "5+" -> kaikki 5 */
function parseArmour(t) {
  const s = String(t || '').trim();
  const parts = s.split('/').map(x => x.trim()).filter(Boolean);
  const val = x => num(x, null);
  if (!parts.length) return null;
  if (parts.length === 1) { const v = val(parts[0]); return v == null ? null : { front: v, side: v, rear: v }; }
  let front = null, rest = null, rear = null;
  for (const p of parts) {
    const v = val(p);
    if (v == null) continue;
    if (/front|prow/i.test(p)) front = v;
    else if (/rear|stern/i.test(p)) rear = v;
    else rest = v;
  }
  if (front == null) front = rest;
  if (rest == null) rest = front;
  if (rear == null) rear = rest;
  return { front, side: rest, rear };
}

/** Sijainti aserivin nimestä: keula, thorax, vasen, oikea, selkä.
    "Port / Starboard ..." tarkistetaan ENSIN: se on kaksi asetta (vasen ja
    oikea, Fleets s. 431 "Each port/starboard weapon uses the profile given"),
    ja aiemmin /^port/ nappasi sen kokonaan vasemmaksi kyljeksi (A2-L29). */
function locOf(name) {
  const n = String(name || '');
  if (/port\s*\/\s*starboard/i.test(n)) return 'broadside';
  if (/^port\b|^left\b/i.test(n)) return 'port';
  if (/^starboard\b|^right\b/i.test(n)) return 'starboard';
  if (/\bprow\b|\bbow\b/i.test(n)) return 'prow';
  if (/\bdorsal\b/i.test(n)) return 'dorsal';
  if (/\bthorax\b/i.test(n)) return 'thorax';
  if (/\bkeel\b|\bventral\b/i.test(n)) return 'keel';
  return 'hull';
}

/* Eldarin nopeus on kirjassa kolme lukua, esim "10/20/25 cm": ensimmäinen
   kun aurinkoreuna on etukaaressa, toinen kun takakaaressa, kolmas kun
   sivukaaressa (Fleets s. 302). Muunnin otti aiemmin ensimmäisen eli
   HITAIMMAN, jolloin koko Eldar-laivasto ryömi 10 cm vuorossa. */
function solarSpeeds(t) {
  const m = String(t || '').match(/^(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+)/);
  if (!m) return {};
  const speeds = [Number(m[1]), Number(m[2]), Number(m[3])];
  return { speeds, solarSails: true, speed: speeds[1] };
}

const slug = s => String(s || '').toLowerCase()
  .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');


/** Tyranidien aserivin nimi ei kerro sijaintia: "Pyro-acid battery" on
    sekä keula- että thorax-ase. Sijainti luetaan optiotaulun otsikosta
    ("Prow — …", "Thorax — …"), koska tyranidien kriittisten taulukko osuu
    erikseen prow-, thorax-, port- ja starboard-aseisiin (Fleets s. 423;
    A1-L7, A2-L12). Palauttaa { aw-indeksi: 'prow' | 'thorax' }. */
function optLocOf(sh, faction) {
  const optLoc = {};
  if (faction === 'tyranid') {
    for (const o of (sh.ol || [])) {
      const m = /^(prow|thorax)\b/i.exec(String(o.t || ''));
      if (m) for (const i of (o.aws || [])) optLoc[i] = m[1].toLowerCase();
    }
  }
  return optLoc;
}

/** Yksi kirjan aserivi raw = [nimi, kantama, vahvuus, kaari] (aw-indeksi i)
    -> taulukko simulaattorin aseita. Puutteet kirjataan gaps-listaan (syy +
    soft). nextId() antaa aseen id:n samassa järjestyksessä kuin
    import_profiles.js:n alkuperäinen silmukka (myös puretun kontaktiaseen ja
    P/S-hangaarin "ohitetut" id:t), jotta generoitu tiedosto pysyy samana. */
function parseWeaponRow(raw, i, faction, optLoc, gaps, nextId) {
  const out = [];
  const [wname, wrange, wstr, warc] = raw;
  const type = classify(wname);
  const rng = parseRange(wrange);
  const str = parseStrength(wstr);
  const arc = ARC_OF[warc] !== undefined ? ARC_OF[warc] : null;

  if (IGNORABLE.has(type)) return out;
  if (!SUPPORTED.has(type)) {
    gaps.push({ weapon: wname, type, why: 'moottori ei tunne asetyyppiä ' + type });
    return out;
  }
  /* E5: Tau-ohjukset ja Impaler (vahvuus "Special" on Impalerilla sääntö,
     ei puute). */
  const special = specialWeaponFields(type, wname, rng, str);
  if (special) {
    const sw = { id: nextId(), name: wname, fi: wname, loc: optLoc[i] || locOf(wname), ...special };
    sw.arc = arc || 'F';
    sw.aw = i;
    out.push(sw);
    return out;
  }
  /* Kontaktiaseiden vahvuus on kirjassa "Special" — se ei ole puute vaan
     oma mekanisminsa (Fleets s. 419-420). */
  if (str.special && type !== 'contact') {
    gaps.push({ weapon: wname, type, why: 'vahvuus on vapaata tekstiä: ' + str.special });
    return out;
  }

  const w = { id: nextId(), name: wname, fi: wname, type, loc: optLoc[i] || locOf(wname) };
  if (arc) w.arc = arc;
  w.aw = i;

  if (type === 'contact') {
    /* "Feeder tentacles & massive claws" on kirjassa yksi rivi mutta kaksi
       eri asetta, joten se puretaan kahdeksi. */
    const hasT = /tentacle/i.test(wname), hasC = /claw|klaw/i.test(wname);
    if (hasT) out.push({ ...w, id: nextId(), mode: 'tentacles', arc: 'F' });
    if (hasC) out.push({ ...w, id: nextId(), mode: 'claws', pairs: 1, arc: 'F' });
    if (!hasT && !hasC) {
      gaps.push({ weapon: wname, type, why: 'tunnistamaton kontaktiase' });
    }
    return out;
  }

  if (type === 'bay') {
    /* Hangaarin vahvuus on joskus paljas numero ("2") eikä "2 squadrons". */
    if (str.squadrons == null && str.n != null) str.squadrons = str.n;
    if (str.squadrons == null && !str.dice) { gaps.push({ weapon: wname, type, why: 'laivuemäärää ei voi lukea' }); return out; }
    if (str.dice) w.baysDice = str.dice; else w.bays = str.squadrons;
    const craftText = rng.perCraft || wrange;
    const pc = parseCraft(craftText, faction);
    w.craft = pc.craft;
    if (pc.unknown.length) {
      gaps.push({ weapon: wname, type, why: 'tunnistamaton konetyyppi: ' + pc.unknown.join(', ') });
    }
    if (!w.craft.length) {
      w.craft = (FACTION_CRAFT[faction] || []).slice();
      if (!w.craft.length) {
        gaps.push({ weapon: wname, type, why: 'hangaarin konetyyppiä ei voi lukea: ' + craftText });
        return out;
      }
      gaps.push({ weapon: wname, type, soft: true,
        why: 'kirja ei nimeä konetyyppiä ("' + craftText + '"), käytetään faktion omia: ' + w.craft.join(', ') });
    }
    /* "Port / Starboard Launch bays ... 1 / 1 squadron" on kaksi asetta:
       vasen ja oikea hangaari (Fleets s. 431-432). Kumpikin saa oman
       sijaintinsa, jotta port- ja starboard-kriittiset osuvat vain omaan
       kylkeensä (A2-L29). Molemmilla on sama aw-indeksi, joten
       import_builds.js valitsee parin yhdellä optiolla. */
    if (w.loc === 'broadside' && str.split && !w.baysDice) {
      const [pn, sn] = str.split;
      out.push({ ...w, id: nextId(), name: 'Port launch bays', fi: 'vasen hangaari', loc: 'port', bays: pn });
      out.push({ ...w, id: nextId(), name: 'Starboard launch bays', fi: 'oikea hangaari', loc: 'starboard', bays: sn });
      return out;
    }
  } else if (type === 'torpedo') {
    w.speed = rng.max || 30;
    if (str.dice) w.strDice = str.dice; else w.str = str.n;
    /* boarding-torpedo: osuma tekee hit-and-runin (Rulebook s. 92; engine.js ordnanceVsShip) */
    if (/boarding/i.test(wname)) w.boarding = true;
  } else if (type === 'nova') {
    w.min = rng.min || 30; w.range = rng.max || 150;
  } else if (type === 'lance') {
    w.range = rng.max || 30;
    if (str.dice) w.strDice = str.dice; else w.str = str.n;
    if (/bio-plasma/i.test(wname)) { w.bioPlasma = true; /* toteutettu: engine.js fireLance asettaa kaikki osumat kilpien ohi */ }
    if (/pulsar/i.test(wname)) w.pulsar = 3;   // Fleets s. 303: ketju, enintään 3 osumaa
    if (/particle whip/i.test(wname)) { w.particleWhip = true; /* toteutettu: engine.js fireLance — kuutoset ohittavat kilvet, sporet ja holofieldit (Fleets s. 400) */ }
    if (/phantom lance/i.test(wname)) w.phantom = true;   // Fleets s. 345: 4 = 1 osuma, 5-6 = 2 osumaa (engine.js fireLance, E5)
  } else if (type === 'portal') {
    /* Fleets s. 401: portaalien määrä = lisä-H&R-iskujen määrä 10 cm:iin
       kilvettömään kohteeseen; engine.js portalAttacks (loppuvaihe). */
    w.range = rng.max || 10;
    w.portals = str.n || 1;
  } else {                                // battery, bombardment
    w.range = rng.max || 30;
    if (str.dice) w.fpDice = str.dice; else w.fp = str.n;
    if (/pyro-acid/i.test(wname)) { w.pyroAcid = true; /* toteutettu: engine.js damage() lisää Fire!-kriittisen */ }
    /* Fleets s. 400: lightning arc on patteri, mutta "all targets are treated
       as closing" eikä holofieldin sarakesiirtoa (engine.js gunneryAspect). */
    if (/lightning arc/i.test(wname)) w.lightningArc = true;
  }
  out.push(w);
  return out;
}

module.exports = {
  FACTION_OF, WEP_CLASS, classify, SUPPORTED, IGNORABLE, specialWeaponFields,
  CRAFT_OF, CRAFT_OF_FACTION, FACTION_CRAFT, parseCraft, ARC_OF,
  num, parseRange, parseStrength, parseDefence, parseArmour, locOf, solarSpeeds, slug,
  optLocOf, parseWeaponRow,
};
