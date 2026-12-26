/* ==========================================================================
   Battlefleet Gothic: Remastered — vaiheen 1 taistelusimulaattori
   rules.js — noppa, sääntötaulukot, laivaprofiilit, geometria

   Lähteet:
     Rulebook v1.10 (7.5.2024)      — ydinsäännöt, gunnery table, kriittiset,
                                      katastrofivauriot, ordnance, boarding
     Fleets WiP v0.36 (28.8.2025)   — AdMech s. 118-121, Orkit s. 358-360,
                                      alusprofiilit s. 60-80 ja 356-384
   ========================================================================== */
'use strict';

/* ---------------------------------------------------------------- SATUNNAIS */
/* mulberry32 — deterministinen, sama siemen = sama taistelu */
function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Dice {
  constructor(seed) { this.r = makeRng(seed); this.rolls = 0; }
  d6() { this.rolls++; return 1 + Math.floor(this.r() * 6); }
  d3() { this.rolls++; return 1 + Math.floor(this.r() * 3); }
  d66() { return this.d6() + this.d6(); }
  nd6(n) { let s = 0; for (let i = 0; i < n; i++) s += this.d6(); return s; }
  /** palauttaa taulukon nopista */
  pool(n) { const a = []; for (let i = 0; i < n; i++) a.push(this.d6()); return a; }
  pick(arr) { return arr[Math.floor(this.r() * arr.length)]; }
  chance(p) { return this.r() < p; }
  range(a, b) { return a + this.r() * (b - a); }
  int(a, b) { return a + Math.floor(this.r() * (b - a + 1)); }
  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(this.r() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}

/* ------------------------------------------------------------ GUNNERY TABLE */
/* Rulebook v1.10 s. 62 (tarkistettu PDF-sivun kuvasta; tekstidumppi hukkaa
   otsikkorivin tyhjät solut, siksi vanha kartoitus oli sarakkeen vasemmalla).
   Sarakkeet:
     0 = Defences                    (myös alus joka liikkui alle 5 cm)
     1 = capital ship closing
     2 = capital ship moving away    = escort closing
     3 = capital ship abeam          = escort moving away
     4 = escort abeam                = ordnance
   Kirjan esimerkki s. 61-62: FP 10 closing capital = 7D6, alle 15 cm siirto
   vasemmalle = 9D6 (Defences-sarake), yli 30 cm siirto oikealle = 5D6.
   "No target aspect or modifier can adjust shooting beyond the far left or
   right columns" -> sarake rajataan välille 0..4.
   Rivi = firepower 1..20. Yli 20: katso 20 + loput erikseen ja laske yhteen. */
const GUNNERY = [
  [1, 1, 1, 0, 0],   //  1
  [2, 1, 1, 1, 0],   //  2
  [3, 2, 2, 1, 1],   //  3
  [4, 3, 2, 1, 1],   //  4
  [5, 4, 3, 2, 1],   //  5
  [5, 4, 3, 2, 1],   //  6
  [6, 5, 4, 2, 1],   //  7
  [7, 6, 4, 3, 2],   //  8
  [8, 6, 5, 3, 2],   //  9
  [9, 7, 5, 4, 2],   // 10
  [10, 8, 6, 4, 2],  // 11
  [11, 8, 6, 4, 2],  // 12
  [12, 9, 7, 5, 3],  // 13
  [13, 10, 7, 5, 3], // 14
  [14, 11, 8, 5, 3], // 15
  [14, 11, 8, 6, 3], // 16
  [15, 12, 9, 6, 3], // 17
  [16, 13, 9, 6, 4], // 18
  [17, 13, 10, 7, 4],// 19
  [18, 14, 10, 7, 4] // 20
];

function gunneryDice(firepower, col) {
  if (firepower <= 0) return 0;
  let dice = 0, fp = firepower;
  while (fp > 20) { dice += GUNNERY[19][col]; fp -= 20; }
  dice += GUNNERY[fp - 1][col];
  return dice;
}

/* ---------------------------------------------------------- KRIITTISET OSUMAT */
/* Rulebook v1.10 s. 67. avain = 2D6 */
const CRITICALS = {
  2:  { key: 'dorsal',    dmg: 0,        name: 'Dorsal Armament Damaged',  fi: 'selkäase vaurioitui',       repairable: true,  loc: 'dorsal' },
  3:  { key: 'starboard', dmg: 0,        name: 'Starboard Armament Damaged', fi: 'oikean kyljen aseet hiljenivät', repairable: true, loc: 'starboard' },
  4:  { key: 'port',      dmg: 0,        name: 'Port Armament Damaged',    fi: 'vasemman kyljen aseet hiljenivät', repairable: true, loc: 'port' },
  5:  { key: 'prow',      dmg: 0,        name: 'Prow Armament Damaged',    fi: 'keula-aseet tuhoutuivat',   repairable: true,  loc: 'prow' },
  6:  { key: 'engine',    dmg: 1,        name: 'Engine Room Damaged',      fi: 'konehuone vaurioitui — ei käännöksiä', repairable: true },
  7:  { key: 'fire',      dmg: 0,        name: 'Fire!',                    fi: 'TULIPALO',                  repairable: true },
  8:  { key: 'thrusters', dmg: 1,        name: 'Thrusters Damaged',        fi: 'ohjaussuuttimet rikki — nopeus −10 cm', repairable: true },
  9:  { key: 'bridge',    dmg: 0,        name: 'Bridge Smashed',           fi: 'komentosilta murskattu — Ld −3', repairable: false },
  10: { key: 'shields',   dmg: 0,        name: 'Shields Collapse',         fi: 'KILVET ROMAHTIVAT',         repairable: false },
  11: { key: 'hull',      dmg: 'D3',     name: 'Hull Breach',              fi: 'runkovuoto (+D3 vauriota)', repairable: false, instant: true },
  12: { key: 'bulkhead',  dmg: 'D6',     name: 'Bulkhead Collapse',        fi: 'laipiot romahtivat (+D6 vauriota)', repairable: false, instant: true }
};

/* Necronien oma kriittisten taulukko, Fleets WIP v0.36 s. 401 ("Necrons use
   a special critical hits table"). Lisävauriota vain tuloksilla 11 (+D3) ja
   12 (+D6). ldLoss = pysyvä Leadership-pudotus. Korjattavat järjestelmä-
   vauriot korjataan 4+:lla (s. 402, rules.repairOn).
     arcBlock   = lightning arc / particle whip eivät ammu tähän kaareen
     weaponBlock = mitkä asetyypit vaikenevat kokonaan
     needs: 'sepulchre' = "If the ship has no sepulchre, roll again". */
const NECRON_CRITICALS = {
  2:  { key: 'nc_port',      dmg: 0,    name: 'Power Flow Disrupted (port)',      fi: 'lightning arc ja whip eivät ammu vasempaan kaareen', repairable: true, arcBlock: 'L' },
  3:  { key: 'nc_starboard', dmg: 0,    name: 'Power Flow Disrupted (starboard)', fi: 'lightning arc ja whip eivät ammu oikeaan kaareen', repairable: true, arcBlock: 'R' },
  4:  { key: 'nc_arc',       dmg: 0,    name: 'Power Flow Disrupted (arc)',       fi: 'lightning arc ei ammu', repairable: true, weaponBlock: ['lightningArc'] },
  5:  { key: 'nc_arcwhip',   dmg: 0,    name: 'Power Flow Disrupted (all)',       fi: 'lightning arc ja particle whip eivät ammu', repairable: true, weaponBlock: ['lightningArc', 'particleWhip'] },
  6:  { key: 'nc_facing',    dmg: 0,    name: 'Drive Damaged (facing)',           fi: 'ei voi kääntyä, Ld −1 pysyvästi', repairable: true, ldLoss: 1 },
  7:  { key: 'nc_slow',      dmg: 0,    name: 'Drive Damaged (speed)',            fi: 'nopeus −5 cm, Ld −1 pysyvästi', repairable: true, ldLoss: 1 },
  8:  { key: 'nc_drive',     dmg: 0,    name: 'Inertialess Drive Damaged',        fi: 'ei All Ahead Fullia, Ld −1 pysyvästi', repairable: true, ldLoss: 1 },
  9:  { key: 'nc_sepulchre', dmg: 0,    name: 'Sepulchre Damaged',                fi: 'Sepulchre ei toimi, Ld −2 pysyvästi', repairable: true, ldLoss: 2, needs: 'sepulchre' },
  10: { key: 'nc_core',      dmg: 0,    name: 'Command Core Damaged',             fi: 'Ld −3 pysyvästi', repairable: false, ldLoss: 3 },
  11: { key: 'nc_surge',     dmg: 'D3', name: 'Power Surge',                      fi: '+D3 vauriota, Ld −2 pysyvästi', repairable: false, ldLoss: 2, instant: true },
  12: { key: 'nc_rupture',   dmg: 'D6', name: 'Ruptured Power Core',              fi: '+D6 vauriota, Ld −2 pysyvästi', repairable: false, ldLoss: 2, instant: true }
};
/* Tyranidien kriittisten taulukko, Fleets WIP v0.36 s. 423 ("Tyranids do not
   use the normal critical hit and catastrophic damage tables", s. 425).
   Avaimet ovat omia (ty_*), jotta CRIT_BY_KEY ei sekoita niitä Rulebookin
   samannimisiin; `loc` kertoo mihin aseisiin kriittinen osuu (Ship.weaponOk).
   Jos tulosta ei voi soveltaa, käytetään seuraavaa suurempaa (s. 425).
     needs: 'spores'  = sovelletaan vain alukseen, jolla on spore cystit eivätkä
                        ne ole jo revenneet (Rulebook s. 67: korjaamaton
                        kriittinen ei kasaudu, vaan tulee seuraava suurempi)
     persistent       = ei korjattavissa mutta jää voimaan (sporet repesivät)
     bleed            = korjaamaton haava aiheuttaa loppuvaiheessa 1 vaurion (7)
     haemorrhage      = Str 1 bio-plasmaisku muihin 2D6 cm:n sisällä (12)
   Lisävauriot: 6 ja 8 +1, 11 +D3, 12 +D6. */
const TYRANID_CRITICALS = {
  2:  { key: 'ty_spores',    dmg: 0,    name: 'Spore Cysts Injured',        fi: 'spore cystit haavoittuivat — ei sporeja ennen korjausta', repairable: true, needs: 'spores' },
  3:  { key: 'ty_starboard', dmg: 0,    name: 'Starboard Armament Wounded', fi: 'oikean kyljen aseet haavoittuivat', repairable: true, loc: 'starboard' },
  4:  { key: 'ty_port',      dmg: 0,    name: 'Port Armament Wounded',      fi: 'vasemman kyljen aseet haavoittuivat', repairable: true, loc: 'port' },
  5:  { key: 'ty_prow',      dmg: 0,    name: 'Prow Armament Wounded',      fi: 'keula-aseet haavoittuivat', repairable: true, loc: 'prow' },
  6:  { key: 'ty_thorax',    dmg: 1,    name: 'Thorax Armament Wounded',    fi: 'thorax-aseet haavoittuivat', repairable: true, loc: 'thorax' },
  7:  { key: 'ty_wound',     dmg: 0,    name: 'Heavy Wound',                fi: 'RASKAS HAAVA — vuotaa 1 vaurion joka loppuvaiheessa kunnes korjataan', repairable: true, bleed: true },
  8:  { key: 'ty_vents',     dmg: 1,    name: 'Discharge Vents Wounded',    fi: 'purkausventtiilit haavoittuivat — ei käännöksiä', repairable: true },
  9:  { key: 'synapse',      dmg: 0,    name: 'Synapse Severed',            fi: 'synapsi katkesi — vaistoa ei voi ohittaa ennen korjausta', repairable: true },
  10: { key: 'ty_ruptured',  dmg: 0,    name: 'Spore Cysts Ruptured',       fi: 'spore cystit repesivät pysyvästi', repairable: false, persistent: true, needs: 'spores' },
  11: { key: 'ty_severe',    dmg: 'D3', name: 'Severe Wound',               fi: 'syvä haava (+D3 vauriota)', repairable: false, instant: true },
  12: { key: 'ty_haemorrhage', dmg: 'D6', name: 'Massive Haemorrhage',      fi: 'valtava verenvuoto (+D6 vauriota, Str 1 bio-plasma 2D6 cm)', repairable: false, instant: true, haemorrhage: true }
};

/* Tyranidien katastrofitaulukko, Fleets s. 423. Rajat ovat 2D6-tuloksen
   ylärajoja järjestyksessä; blast = jätettävät blast markerit
   ('half' = puolet aloitusvauriopisteistä, 'full' = kaikki). */
const TYRANID_CATASTROPHIC = [
  { max: 7,  key: 'carcass',  name: 'Drifting Carcass',      fi: 'ajelehtiva raato', blast: 1 },
  { max: 9,  key: 'throes',   name: 'Death Throes',          fi: 'kuolinkouristukset — ajelehtii ja heittää taulukkoa uudelleen liikkeen jälkeen', blast: 1, again: true },
  { max: 11, key: 'eruption', name: 'Biological Eruption',   fi: 'BIOLOGINEN PURKAUS — pyro-acid-isku 3D6 cm:n säteelle, FP = aloitusvauriot', blast: 'half' },
  { max: 12, key: 'detonation', name: 'Bio-plasma Detonation', fi: 'BIO-PLASMARÄJÄHDYS — bio-plasma 3D6 cm:n säteelle, Str = puolet aloitusvaurioista', blast: 'full' }
];

/* Dark Eldarin kriittisten taulukko, Fleets WIP v0.36 s. 344 ("roll 2D6 on
   the Dark Eldar Critical Hits table, rather than the normal Critical Hits
   table"). Omat avaimet de_*; Ship.weaponOk/baseSpeed/maxTurnAngle/
   specialSave ja Game.tryOrder lukevat ne.
     weaponBlock: 'all'      = mikään ase ei ammu (2)
     weaponBlock: 'prowMain' = keula-aseet paitsi patterit (3)
     weaponBlock: 'battery'  = patterit (5)
     cnhCheck                = Come to New Heading vaatii taas Command checkin (4)
     maxTurn                 = käännös enintään 45° (6)
     slow                    = nopeus −10 cm (7)
     orderDamage             = jokaisella erikoiskäskyyrityksellä D6, 1 = 1 vaurio (8)
     ldLoss                  = pysyvä Ld-pudotus (9)
     noShadowfield           = shadowfield lakkaa toimimasta pysyvästi (10) */
const DARKELDAR_CRITICALS = {
  2:  { key: 'de_weapons',  dmg: 0,    name: 'Weapons Systems Damaged',     fi: 'mikään ase ei ammu ennen korjausta', repairable: true, weaponBlock: 'all' },
  3:  { key: 'de_prow',     dmg: 0,    name: 'Prow Armament Damaged',       fi: 'keula-aseet (ei patterit) vaikenivat', repairable: true, weaponBlock: 'prowMain', needs: 'prowMain' },
  4:  { key: 'de_manoeuvre',dmg: 0,    name: 'Manoeuvring Systems Damaged', fi: 'Come to New Heading vaatii Command checkin', repairable: true, cnhCheck: true },
  5:  { key: 'de_batteries',dmg: 0,    name: 'Weapons Batteries Damaged',   fi: 'patterit vaikenivat', repairable: true, weaponBlock: 'battery', needs: 'battery' },
  6:  { key: 'de_fins',     dmg: 0,    name: 'Turning Fins Dented',         fi: 'käännös enintään 45°', repairable: true, maxTurn: 45 },
  7:  { key: 'de_engines',  dmg: 0,    name: 'Engines Damaged',             fi: 'nopeus −10 cm', repairable: true, slow: 10 },
  8:  { key: 'de_superstructure', dmg: 1, name: 'Superstructure Damaged',   fi: 'erikoiskäskyä yritettäessä D6 = 1 → 1 vaurio', repairable: true, orderDamage: true },
  9:  { key: 'de_commanders', dmg: 0,  name: 'Commanders Slain',            fi: 'Ld −1 pysyvästi', repairable: false, persistent: true, ldLoss: 1, once: true },
  10: { key: 'de_shadowfield', dmg: 0, name: 'Shadowfield Generator Destroyed', fi: 'shadowfield lakkasi toimimasta', repairable: false, persistent: true, noShadowfield: true, needs: 'shadowfield', once: true },
  11: { key: 'hull',        dmg: 'D3', name: 'Hull Breach',                 fi: 'runkovuoto (+D3 vauriota)', repairable: false, instant: true },
  12: { key: 'bulkhead',    dmg: 'D6', name: 'Bulkhead Collapse',           fi: 'laipiot romahtivat (+D6 vauriota)', repairable: false, instant: true }
};

/* Faktiokohtaiset kriittisten taulukot (FACTION_RULES.<f>.critTable). Muut
   käyttävät Rulebookin CRITICALS-taulua. */
const CRIT_TABLES = { necron: NECRON_CRITICALS, tyranid: TYRANID_CRITICALS, darkeldar: DARKELDAR_CRITICALS };

/* --------------------------------------------------------- BOARDING-TAULUKKO */
/* Rulebook v1.10 s. 90 */
const BOARDING_RESULTS = [
  { diff: 1, name: 'Stalemate',    fi: 'Pattitilanne', win: 5, lose: 5 },
  { diff: 2, name: 'Heavy Fighting', fi: 'Rankka taistelu', win: 4, lose: 5 },
  { diff: 3, name: 'Driven Back',  fi: 'Torjuttu',     win: 3, lose: 6 },
  { diff: 4, name: 'Stormed',      fi: 'Ryntäys',      win: 2, lose: 6 },
  { diff: 5, name: 'Overwhelmed',  fi: 'Murskavoitto', win: 0, lose: 99 } // 0 = automaattinen
];
function boardingResult(diff) {
  if (diff >= 5) return BOARDING_RESULTS[4];
  return BOARDING_RESULTS[diff - 1];
}

/* ------------------------------------------------------- MECHANICUS GIFTS */
/* Fleets WiP v0.36 s. 119 — pakollinen 1D6 jokaiselle AdMech-capital shipille */
const MECHANICUS_GIFTS = {
  1: { key: 'reserves', name: 'Emergency Energy Reserves',
       fi: 'Hätävirtavarasto — crippled vähentää kilpiä, turretteja ja aseita vain 25 % (ordnance puolittuu normaalisti)' },
  2: { key: 'engines',  name: 'Advanced Engines',
       fi: 'Kehittyneet moottorit — +5 cm nopeus, +1D6 All Ahead Fullilla' },
  3: { key: 'repulsor', name: 'Repulsor Shielding',
       fi: 'Repulsorikilpi — blast markerit eivät haittaa Ld:tä, liikettä eikä korjausta' },
  4: { key: 'fdturret', name: 'Fleet Defence Turrets',
       fi: 'Laivastopuolustustornit — +2 turret jollekin alukselle 15 cm säteellä' },
  5: { key: 'gyro',     name: 'Gyro-stabilized Targeting Matrix',
       fi: 'Gyrotähtäin — aseet 75 % (ei 50 %) AAF/CNH/Burn Retros -käskyillä' },
  6: { key: 'relays',   name: 'Augmented Weapon Relays',
       fi: 'Tehostetut aserelet — patterit siirtyvät sarakkeen vasemmalle, lanssin 6 = 2 osumaa' }
};

/* ----------------------------------------------------- QUEST FOR KNOWLEDGE */
/* Fleets WiP v0.36 s. 120 — yksi heitto koko laivastolle */
const QUEST_SUBPLOTS = {
  1: { key: 'extended', name: 'Extended Duty',
       fi: 'Pitkä partio: jokainen AdMech-alus heittää D6 — 1 = D3 vauriota, 2 = −1 Ld Lock On/Reload -käskyihin' },
  2: { key: 'xenos',    name: 'Xenos Logic',
       fi: 'Xenos-logiikka: jokainen AdMech-alus heittää D6 — 1–3 = heitto kriittisten taulukolle' },
  3: { key: 'mimic',    name: 'Mimic Drive',
       fi: 'Mimic-ajolaite: laivastoon lisätään risteilijäksi naamioitu transport, joka on 0 VP:n arvoinen' },
  4: { key: 'sacred',   name: 'Sacred Vessel',
       fi: 'Pyhä alus: yksi AdMech-alus on suojeltava — sitä ei saa päästää crippled-tilaan (kampanjatavoite, ei pelivaikutusta)' },
  5: { key: 'prize',    name: 'The Prize',
       fi: 'Palkinto: nimetty vihollisalus on tuhottava tai lamautettava' },
  6: { key: 'experiment', name: 'Experimental Ship',
       fi: 'Koealus: yhdellä risteilijällä satunnainen parannus + sivuvaikutus' }
};
const EXPERIMENT_IMPROVE = {
  1: { key: 'range',   fi: 'kaikkien aseiden kantama +15 cm' },
  2: { key: 'shield',  fi: '+1 kilpi' },
  3: { key: 'turret',  fi: 'turretit heittävät ohilaukaukset uudelleen' },
  4: { key: 'turn',    fi: 'saa kääntyä +45° enemmän' },
  5: { key: 'ld',      fi: 'ystävälliset alukset 15 cm säteellä +1 Ld' },
  6: { key: 'pierce',  fi: 'dorsal-lanssi ohittaa kilvet kuutosella' }
};
const EXPERIMENT_SIDE = {
  1: { key: 'weak',    fi: 'patterit ja lanssit −50 %' },
  2: { key: 'hits',    fi: '−2 hit pointia' },
  3: { key: 'turrets', fi: '−2 turrettia' },
  4: { key: 'turndist',fi: 'täytyy liikkua 5 cm enemmän ennen käännöstä' },
  5: { key: 'slow',    fi: '−5 cm nopeus' },
  6: { key: 'lance6',  fi: 'dorsal-lanssi osuu vain kuutosella' }
};

/* --------------------------------------------------------------- ALUSKALUSTO */
/* loc: crit-taulukon sijainti (dorsal / port / starboard / prow) */

/* Attack craft. `role` kertoo mitä kone tekee ALUKSELLE; `fighter: true`
   kertoo että se toimii lisäksi hävittäjänä muuta ordnancea vastaan.
   Nämä eivät ole sama asia: Thunderhawk on rynnäkkövene alusta vastaan
   mutta hävittäjä ordnancea vastaan (Fleets s. 95), kun Fighta-Bomma on
   pommittaja ja hävittäjä (role 'both').
   `resilient: 4` = 4+ pelastus muuta ordnancea vastaan (Rulebook s. 86). */
const CRAFT = {
  /* Imperiumi ja AdMech */
  fury:      { key: 'fury',      name: 'Fury',          fi: 'Fury-hävittäjä',      role: 'fighter', speed: 30 },
  starhawk:  { key: 'starhawk',  name: 'Starhawk',      fi: 'Starhawk-pommittaja', role: 'bomber',  speed: 20, attackDie: 6 },
  shark:     { key: 'shark',     name: 'Shark',         fi: 'Shark-rynnäkkövene',  role: 'assault', speed: 30 },
  /* Chaos */
  swiftdeath:{ key: 'swiftdeath',name: 'Swiftdeath',    fi: 'Swiftdeath-hävittäjä',role: 'fighter', speed: 30 },
  doomfire:  { key: 'doomfire',  name: 'Doomfire',      fi: 'Doomfire-pommittaja', role: 'bomber',  speed: 20, attackDie: 6 },
  dreadclaw: { key: 'dreadclaw', name: 'Dreadclaw',     fi: 'Dreadclaw',           role: 'assault', speed: 30 },
  /* Orkit */
  fightabomma:{key: 'fightabomma',name:'Fighta-Bomma',  fi: 'Fighta-Bomma',        role: 'both',    speed: 25, attackDie: 3 },
  /* Space Marines — rynnäkkövene alusta vastaan, hävittäjä ordnancea vastaan,
     4+ pelastus ja +1 hit-and-runiin (Fleets s. 95). "Thunderhawks can only
     remove one enemy marker in any given ordnance phase" -> oneKillPerPhase.
     hitAndRunBonus on SM:n oma +1 ("for being Space Marines"), ei kasaudu
     faktion bonuksen kanssa. */
  thunderhawk:{key: 'thunderhawk',name:'Thunderhawk',   fi: 'Thunderhawk',         role: 'assault', speed: 20, fighter: true, resilient: 4, hitAndRunBonus: 1, oneKillPerPhase: true },
  /* Eldar (Fleets s. 304): "Eldar Nightwing and Darkstar fighters are
     resilient" — VAIN hävittäjät. Phoenix/Eagle-pommittajat eivät ole
     resilient, vaan ne saavat uusia hyökkäysnopan ("the second roll stands").
     Vampire on rynnäkkövene eikä resilient. */
  darkstar:  { key: 'darkstar',  name: 'Darkstar',      fi: 'Darkstar-hävittäjä',  role: 'fighter', speed: 30, resilient: 4 },
  eagle:     { key: 'eagle',     name: 'Eagle',         fi: 'Eagle-pommittaja',    role: 'bomber',  speed: 20, attackDie: 6, attackReroll: true },
  nightwing: { key: 'nightwing', name: 'Nightwing',     fi: 'Nightwing-hävittäjä', role: 'fighter', speed: 30, resilient: 4 },
  phoenix:   { key: 'phoenix',   name: 'Phoenix',       fi: 'Phoenix-pommittaja',  role: 'bomber',  speed: 20, attackDie: 6, attackReroll: true },
  vampire:   { key: 'vampire',   name: 'Vampire',       fi: 'Vampire-rynnäkkövene',role: 'assault', speed: 25 },
  /* Tau (Fleets s. 451): Barracuda 25 cm, Manta 20 cm. Vain Manta on
     resilient ("4+ save against enemy fighters once per Ordnance Phase");
     koska Manta ei ole hävittäjä, resilientSave() pelastaa sen vain
     hävittäjiä vastaan (Rulebook s. 86). Barracudalla ei ole pelastusta. */
  barracuda: { key: 'barracuda', name: 'Barracuda',     fi: 'Barracuda-hävittäjä', role: 'fighter', speed: 25 },
  manta:     { key: 'manta',     name: 'Manta',         fi: 'Manta-pommittaja',    role: 'bomber',  speed: 20, attackDie: 6, resilient: 4 },
  /* Dark Eldar (Fleets s. 345): "Raptor fighters are resilient", Razorwing-
     pommittajat "re-roll the dice to determine the number of attacks they
     make (the second roll stands)", Slavebringer on rynnäkkövene (+1 H&R
     faktiosäännöstä, s. 343). Nopeudet 30 / 20 / 30 cm. */
  raptor:    { key: 'raptor',    name: 'Raptor',        fi: 'Raptor-hävittäjä',    role: 'fighter', speed: 30, resilient: 4 },
  razorwing: { key: 'razorwing', name: 'Razorwing',     fi: 'Razorwing-pommittaja',role: 'bomber',  speed: 20, attackDie: 6, attackReroll: true },
  slavebringer:{key: 'slavebringer',name:'Slavebringer',fi: 'Slavebringer-rynnäkkövene', role: 'assault', speed: 30 },
  /* Impaler assault module (Fleets s. 346): laukaistaan kuin rynnäkkövene ja
     liikkuu 30 cm, mutta tekee oman erikoisiskunsa (engine.js impalerAttack).
     "Fighters which attack the Impaler do not automatically remove it ...
     remains in play on a 4+ ... once per ordnance phase" = resilient vain
     hävittäjiä vastaan (rooli ei ole hävittäjä). Ei kuulu hangaarikattoon. */
  impaler:   { key: 'impaler',   name: 'Impaler',       fi: 'Impaler-rynnäkkömoduuli', role: 'impaler', speed: 30, resilient: 4 },
  /* Tyranidit (Fleets s. 424 ja s. 432): "Fighters 20 cm / Assaults Boats
     15 cm". Omat avaimet, koska yleiset 'fighter' ja 'assault' ovat 30 cm
     (Rulebook s. 85, orkit käyttävät 'assault'-avainta). Sekalainen aalto
     liikkuu hitaimman mukaan (Rulebook s. 85), eli rynnäkköveneiden kanssa
     15 cm (A1-L2, A2-L2). */
  tyranidFighter: { key: 'tyranidFighter', name: 'Tyranid Fighter', fi: 'tyranidihävittäjä', role: 'fighter', speed: 20 },
  tyranidAssault: { key: 'tyranidAssault', name: 'Tyranid Assault Boat', fi: 'tyranidirynnäkkövene', role: 'assault', speed: 15 },
  /* Yleiset — kirja käyttää näitä nimiä kun laji ei ole nimetty */
  assault:   { key: 'assault',   name: 'Assault Boat',  fi: 'rynnäkkövene',        role: 'assault', speed: 30 },
  fighter:   { key: 'fighter',   name: 'Fighter',       fi: 'hävittäjä',           role: 'fighter', speed: 30 },
  bomber:    { key: 'bomber',    name: 'Bomber',        fi: 'pommittaja',          role: 'bomber',  speed: 20, attackDie: 6 },
};

/** Toimiiko kone hävittäjänä muuta ordnancea vastaan? */
function craftActsAsFighter(key) {
  const c = CRAFT[key];
  if (!c) return false;
  return c.role === 'fighter' || c.role === 'both' || !!c.fighter;
}

const PROFILES = {

  /* ---------------- ADEPTUS MECHANICUS ---------------- */
  transport: {
    key: 'transport', name: 'Mimic Cruiser', short: 'Mimic', type: 'Escort',
    faction: 'admech', points: 0, zeroVP: true, aafDice: 3,
    speed: 15, turn: 45, shields: 1, hits: 1, turrets: 1,
    armour: { front: 5, side: 5, rear: 5 },
    note: 'Mimic Drive: transportin ominaisuudet, mutta risteilijäksi naamioitu; arvo 0 VP',
    weapons: [
      { id: 'dwb', name: 'Dorsal weapons battery', fi: 'selkäpatteri', type: 'battery', range: 15, fp: 2, arc: 'LFR', loc: 'dorsal' }
    ]
  },

  dictator: {
    key: 'dictator', name: 'Dictator', short: 'Dictator', type: 'Cruiser',
    faction: 'admech', phase: 1, points: 265,
    speed: 20, turn: 45, shields: 2, hits: 8, turrets: 4,      // 3 + 1 (AdMech)
    armour: { front: 6, side: 5, rear: 5 },
    note: 'plasma-boosted batteries (45 cm), +1 turret ja dorsal lance sisältyvät hintaan',
    weapons: [
      { id: 'pwb', name: 'Port weapons battery',      fi: 'vasen patteri',    type: 'battery', range: 45, fp: 6, arc: 'L', loc: 'port' },
      { id: 'swb', name: 'Starboard weapons battery', fi: 'oikea patteri',    type: 'battery', range: 45, fp: 6, arc: 'R', loc: 'starboard' },
      { id: 'dl',  name: 'Dorsal lance battery',      fi: 'selkälanssi',      type: 'lance',   range: 60, str: 1, arc: 'LFR', loc: 'dorsal' },
      { id: 'tp',  name: 'Prow torpedoes',            fi: 'keulatorpedot',    type: 'torpedo', speed: 30, str: 6, arc: 'F', loc: 'prow' },
      { id: 'bp',  name: 'Port launch bays',          fi: 'vasen hangaari',   type: 'bay', bays: 2, loc: 'port',      craft: ['fury', 'starhawk'] },
      { id: 'bs',  name: 'Starboard launch bays',     fi: 'oikea hangaari',   type: 'bay', bays: 2, loc: 'starboard', craft: ['fury', 'starhawk'] }
    ]
  },

  gothic: {
    key: 'gothic', name: 'Gothic', short: 'Gothic N', variant: 'nova-keula', type: 'Cruiser',
    faction: 'admech', phase: 1, points: 235,
    speed: 20, turn: 45, shields: 2, hits: 8, turrets: 3,      // 2 + 1 (AdMech)
    armour: { front: 6, side: 5, rear: 5 },
    note: 'nova cannon korvaa keulatorpedot (+20 p), +1 turret ja dorsal lance hinnassa',
    weapons: [
      { id: 'pl', name: 'Port lance battery',      fi: 'vasen lanssi',  type: 'lance', range: 30, str: 4, arc: 'L', loc: 'port' },
      { id: 'sl', name: 'Starboard lance battery', fi: 'oikea lanssi',  type: 'lance', range: 30, str: 4, arc: 'R', loc: 'starboard' },
      { id: 'dl', name: 'Dorsal lance battery',    fi: 'selkälanssi',   type: 'lance', range: 60, str: 1, arc: 'LFR', loc: 'dorsal' },
      { id: 'nc', name: 'Prow Nova Cannon',        fi: 'Nova Cannon',   type: 'nova',  min: 30, range: 150, arc: 'F', loc: 'prow' }
    ]
  },

  /* Vaihtoehto nova-Gothicille — valittavissa laivastorakentajasta. */
  tyrant: {
    key: 'tyrant', name: 'Tyrant', short: 'Tyrant', type: 'Cruiser',
    faction: 'admech', phase: 1, points: 220,
    speed: 20, turn: 45, shields: 2, hits: 8, turrets: 3,
    armour: { front: 6, side: 5, rear: 5 },
    note: 'patterit lanssien tilalle — ei vaiheen 1 listalla',
    weapons: [
      { id: 'pw1', name: 'Port weapons battery',      fi: 'vasen patteri 45', type: 'battery', range: 45, fp: 4, arc: 'L', loc: 'port' },
      { id: 'sw1', name: 'Starboard weapons battery', fi: 'oikea patteri 45', type: 'battery', range: 45, fp: 4, arc: 'R', loc: 'starboard' },
      { id: 'pw2', name: 'Port weapons battery',      fi: 'vasen patteri 30', type: 'battery', range: 30, fp: 6, arc: 'L', loc: 'port' },
      { id: 'sw2', name: 'Starboard weapons battery', fi: 'oikea patteri 30', type: 'battery', range: 30, fp: 6, arc: 'R', loc: 'starboard' },
      { id: 'dl',  name: 'Dorsal lance battery',      fi: 'selkälanssi',      type: 'lance',   range: 60, str: 1, arc: 'LFR', loc: 'dorsal' },
      { id: 'tp',  name: 'Prow torpedoes',            fi: 'keulatorpedot',    type: 'torpedo', speed: 30, str: 6, arc: 'F', loc: 'prow' }
    ]
  },

  gothicTorp: {
    key: 'gothicTorp', name: 'Gothic', short: 'Gothic T', variant: 'torpedokeula', type: 'Cruiser',
    faction: 'admech', phase: 2, points: 215,
    speed: 20, turn: 45, shields: 2, hits: 8, turrets: 3,
    armour: { front: 6, side: 5, rear: 5 },
    note: 'vaiheen 2 torpedo-Gothic; +1 turret ja dorsal lance hinnassa',
    weapons: [
      { id: 'pl', name: 'Port lance battery',      fi: 'vasen lanssi',  type: 'lance', range: 30, str: 4, arc: 'L', loc: 'port' },
      { id: 'sl', name: 'Starboard lance battery', fi: 'oikea lanssi',  type: 'lance', range: 30, str: 4, arc: 'R', loc: 'starboard' },
      { id: 'dl', name: 'Dorsal lance battery',    fi: 'selkälanssi',   type: 'lance', range: 60, str: 1, arc: 'LFR', loc: 'dorsal' },
      { id: 'tp', name: 'Prow torpedoes',           fi: 'keulatorpedot', type: 'torpedo', speed: 30, str: 6, arc: 'F', loc: 'prow' }
    ]
  },

  lunar: {
    key: 'lunar', name: 'Lunar', short: 'Lunar', type: 'Cruiser',
    faction: 'admech', phase: 2, points: 215,
    speed: 20, turn: 45, shields: 2, hits: 8, turrets: 3,
    armour: { front: 6, side: 5, rear: 5 },
    note: 'patteri- ja lanssisivut, torpedot; +1 turret ja dorsal lance hinnassa',
    weapons: [
      { id: 'pl',  name: 'Port lance battery',       fi: 'vasen lanssi',   type: 'lance', range: 30, str: 2, arc: 'L', loc: 'port' },
      { id: 'sl',  name: 'Starboard lance battery',  fi: 'oikea lanssi',   type: 'lance', range: 30, str: 2, arc: 'R', loc: 'starboard' },
      { id: 'pwb', name: 'Port weapons battery',     fi: 'vasen patteri',  type: 'battery', range: 30, fp: 6, arc: 'L', loc: 'port' },
      { id: 'swb', name: 'Starboard weapons battery',fi: 'oikea patteri',  type: 'battery', range: 30, fp: 6, arc: 'R', loc: 'starboard' },
      { id: 'dl',  name: 'Dorsal lance battery',     fi: 'selkälanssi',    type: 'lance', range: 60, str: 1, arc: 'LFR', loc: 'dorsal' },
      { id: 'tp',  name: 'Prow torpedoes',           fi: 'keulatorpedot',  type: 'torpedo', speed: 30, str: 6, arc: 'F', loc: 'prow' }
    ]
  },

  cobra: {
    key: 'cobra', name: 'Cobra', short: 'Cobra', type: 'Escort',
    faction: 'admech', phase: 2, points: 30,
    speed: 30, turn: 90, shields: 1, hits: 1, turrets: 1,
    armour: { front: 4, side: 4, rear: 4 },
    note: 'AdMech-escort: ei ilmaista turrettia, dorsal lancea eikä Giftiä',
    weapons: [
      { id: 'tp', name: 'Prow torpedoes', fi: 'keulatorpedot', type: 'torpedo', speed: 30, str: 2, arc: 'F', loc: 'prow' },
      { id: 'wb', name: 'Weapons battery', fi: 'patteri', type: 'battery', range: 30, fp: 1, arc: 'LFR', loc: 'dorsal' }
    ]
  },

  oberon: {
    key: 'oberon', name: 'Oberon', short: 'Oberon', type: 'Battleship',
    faction: 'admech', phase: 3, points: 370, noCnh: true, ldBonus: 1,
    speed: 15, turn: 45, shields: 4, hits: 12, turrets: 6,
    armour: { front: 5, side: 5, rear: 5 },
    note: 'sensorikeula +1 Ld, ei Come to New Headingia; +1 AdMech-turretti hinnassa',
    weapons: [
      { id: 'bp',  name: 'Port launch bays',           fi: 'vasen hangaari',   type: 'bay', bays: 2, loc: 'port', craft: ['fury', 'starhawk'] },
      { id: 'bs',  name: 'Starboard launch bays',      fi: 'oikea hangaari',   type: 'bay', bays: 2, loc: 'starboard', craft: ['fury', 'starhawk'] },
      { id: 'pwb', name: 'Port weapons battery',       fi: 'vasen patteri',    type: 'battery', range: 60, fp: 6, arc: 'L', loc: 'port' },
      { id: 'swb', name: 'Starboard weapons battery',  fi: 'oikea patteri',    type: 'battery', range: 60, fp: 6, arc: 'R', loc: 'starboard' },
      { id: 'pl',  name: 'Port lance battery',         fi: 'vasen lanssi',     type: 'lance', range: 60, str: 2, arc: 'L', loc: 'port' },
      { id: 'sl',  name: 'Starboard lance battery',    fi: 'oikea lanssi',     type: 'lance', range: 60, str: 2, arc: 'R', loc: 'starboard' },
      { id: 'pwb2',name: 'Prow weapons battery',       fi: 'keulapatteri',     type: 'battery', range: 45, fp: 5, arc: 'LFR', loc: 'prow' },
      { id: 'dwb', name: 'Dorsal weapons battery',     fi: 'selkäpatteri',     type: 'battery', range: 45, fp: 5, arc: 'LFR', loc: 'dorsal' }
    ]
  },

  firestorm: {
    key: 'firestorm', name: 'Firestorm', short: 'Firestorm', type: 'Escort',
    faction: 'admech', phase: 3, points: 40,
    speed: 25, turn: 90, shields: 1, hits: 1, turrets: 2,
    armour: { front: 5, side: 5, rear: 5 },
    note: 'AdMech-escort: ei ilmaista turrettia eikä Giftiä',
    weapons: [
      { id: 'pl', name: 'Prow lance', fi: 'keulalanssi', type: 'lance', range: 30, str: 1, arc: 'F', loc: 'prow' },
      { id: 'wb', name: 'Weapons battery', fi: 'patteri', type: 'battery', range: 30, fp: 2, arc: 'LFR', loc: 'dorsal' }
    ]
  },

  /* -------------------------- ORKIT -------------------------- */
  terror: {
    key: 'terror', name: 'Terror Ship', short: 'Terror', type: 'Cruiser',
    faction: 'ork', phase: 1, points: 185,
    speed: 20, turn: 45, shields: 1, hits: 10, turrets: 1,
    armour: { front: 6, side: 5, rear: 4 },
    note: 'launch bayt: fighta-bommat / rynnäkköveneet',
    weapons: [
      { id: 'pg', name: 'Port gunz',           fi: 'vasen gunz',    type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 0 }, arc: 'L', loc: 'port' },
      { id: 'sg', name: 'Starboard gunz',      fi: 'oikea gunz',    type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 0 }, arc: 'R', loc: 'starboard' },
      { id: 'ph', name: 'Prow heavy gunz',     fi: 'keulan heavy gunz', type: 'battery', range: 15, fp: 6, arc: 'F', loc: 'prow', heavy: true },
      { id: 'pr', name: 'Prow gunz',           fi: 'keulagunz',     type: 'battery', range: 45, fpDice: { n: 1, d: 6, plus: 2 }, arc: 'F', loc: 'prow' },
      { id: 'bp', name: 'Port launch bays',    fi: 'vasen hangaari', type: 'bay', bays: 2, loc: 'port',      craft: ['fightabomma', 'assault'] },
      { id: 'bs', name: 'Starboard launch bays', fi: 'oikea hangaari', type: 'bay', bays: 2, loc: 'starboard', craft: ['fightabomma', 'assault'] }
    ]
  },

  kroozerGunz: {
    key: 'kroozerGunz', name: 'Kill Kroozer', short: 'Kroozer G', variant: 'gunz-keula', type: 'Cruiser',
    faction: 'ork', phase: 1, points: 155,
    speed: 20, turn: 45, shields: 1, hits: 10, turrets: 1,
    armour: { front: 6, side: 5, rear: 4 },
    note: 'keulassa heavy gunz',
    weapons: [
      { id: 'phl', name: 'Port heavy gunz',      fi: 'vasen heavy gunz', type: 'battery', range: 15, fp: 4, arc: 'L', loc: 'port', heavy: true },
      { id: 'shl', name: 'Starboard heavy gunz', fi: 'oikea heavy gunz', type: 'battery', range: 15, fp: 4, arc: 'R', loc: 'starboard', heavy: true },
      { id: 'pg',  name: 'Port gunz',            fi: 'vasen gunz',   type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 0 }, arc: 'L', loc: 'port' },
      { id: 'sg',  name: 'Starboard gunz',       fi: 'oikea gunz',   type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 0 }, arc: 'R', loc: 'starboard' },
      { id: 'ph',  name: 'Prow heavy gunz',      fi: 'keulan heavy gunz', type: 'battery', range: 15, fp: 6, arc: 'F', loc: 'prow', heavy: true },
      { id: 'pr',  name: 'Prow gunz',            fi: 'keulagunz',    type: 'battery', range: 45, fpDice: { n: 1, d: 6, plus: 2 }, arc: 'F', loc: 'prow' }
    ]
  },

  kroozerTorp: {
    key: 'kroozerTorp', name: 'Kill Kroozer', short: 'Kroozer T', variant: 'torpedo-keula', type: 'Cruiser',
    faction: 'ork', phase: 1, points: 155,
    speed: 20, turn: 45, shields: 1, hits: 10, turrets: 1,
    armour: { front: 6, side: 5, rear: 4 },
    note: 'torpedo launcha korvaa keulan heavy gunzin',
    weapons: [
      { id: 'phl', name: 'Port heavy gunz',      fi: 'vasen heavy gunz', type: 'battery', range: 15, fp: 4, arc: 'L', loc: 'port', heavy: true },
      { id: 'shl', name: 'Starboard heavy gunz', fi: 'oikea heavy gunz', type: 'battery', range: 15, fp: 4, arc: 'R', loc: 'starboard', heavy: true },
      { id: 'pg',  name: 'Port gunz',            fi: 'vasen gunz',   type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 0 }, arc: 'L', loc: 'port' },
      { id: 'sg',  name: 'Starboard gunz',       fi: 'oikea gunz',   type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 0 }, arc: 'R', loc: 'starboard' },
      { id: 'tl',  name: 'Prow torpedo launcha', fi: 'torpedo launcha', type: 'torpedo', speed: 30, strDice: { n: 1, d: 6, plus: 2 }, arc: 'F', loc: 'prow' },
      { id: 'pr',  name: 'Prow gunz',            fi: 'keulagunz',    type: 'battery', range: 45, fpDice: { n: 1, d: 6, plus: 2 }, arc: 'F', loc: 'prow' }
    ]
  },

  hammer: {
    key: 'hammer', name: 'Hammer Battlekroozer', short: 'Hammer', type: 'Cruiser',
    faction: 'ork', phase: 2, points: 245, noCnh: true, alternateProw: true,
    speed: 20, turn: 45, shields: 2, hits: 10, turrets: 2,
    armour: { front: 6, side: 5, rear: 5 },
    note: 'ladattu keulaputkisto ampuu joko bombardment cannonin tai torpedot',
    weapons: [
      { id: 'pr', name: 'Prow gunz battery', fi: 'keulagunz', type: 'battery', range: 45, fpDice: { n: 1, d: 6, plus: 6 }, arc: 'F', loc: 'prow' },
      { id: 'bc', name: 'Prow bombardment cannon', fi: 'keulan bombardment cannon', type: 'bombardment', range: 30, fp: 6, arc: 'F', loc: 'prow', alternateProw: true },
      { id: 'tp', name: 'Prow torpedoes', fi: 'keulatorpedot', type: 'torpedo', speed: 30, strDice: { n: 1, d: 6, plus: 2 }, arc: 'F', loc: 'prow', alternateProw: true },
      { id: 'db', name: 'Dorsal launch bays', fi: 'selkähangaarit', type: 'bay', baysDice: { n: 1, d: 3, plus: 1 }, loc: 'dorsal', craft: ['fightabomma', 'assault'] },
      { id: 'ph', name: 'Port heavy gunz', fi: 'vasen heavy gunz', type: 'battery', range: 15, fp: 6, arc: 'L', loc: 'port', heavy: true },
      { id: 'sh', name: 'Starboard heavy gunz', fi: 'oikea heavy gunz', type: 'battery', range: 15, fp: 6, arc: 'R', loc: 'starboard', heavy: true },
      { id: 'pg', name: 'Port gunz battery', fi: 'vasen gunz', type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 2 }, arc: 'L', loc: 'port' },
      { id: 'sg', name: 'Starboard gunz battery', fi: 'oikea gunz', type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 2 }, arc: 'R', loc: 'starboard' }
    ]
  },

  onslaught: {
    key: 'onslaught', name: 'Onslaught', short: 'Onslaught', type: 'Escort',
    faction: 'ork', phase: 2, points: 35,
    speed: 20, turn: 45, shields: 1, hits: 1, turrets: 1,
    armour: { front: 6, side: 4, rear: 4 },
    weapons: [
      { id: 'g', name: 'Gunz battery', fi: 'gunz', type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 0 }, arc: 'F', loc: 'prow' }
    ]
  },

  ravager: {
    key: 'ravager', name: 'Ravager', short: 'Ravager', type: 'Escort',
    faction: 'ork', phase: 2, points: 40,
    speed: 20, turn: 45, shields: 1, hits: 1, turrets: 2,
    armour: { front: 6, side: 4, rear: 4 },
    weapons: [
      { id: 'g', name: 'Gunz battery', fi: 'gunz', type: 'battery', range: 30, fp: 2, arc: 'F', loc: 'prow' },
      { id: 'tp', name: 'Torpedoes', fi: 'torpedot', type: 'torpedo', speed: 30, strDice: { n: 1, d: 6, plus: 0 }, arc: 'F', loc: 'prow' }
    ]
  },

  brute: {
    key: 'brute', name: 'Brute Ram Ship', short: 'Brute', type: 'Escort',
    faction: 'ork', phase: 2, points: 25, ramDice: 4,
    speed: 25, turn: 90, shields: 1, hits: 1, turrets: 1,
    armour: { front: 6, side: 4, rear: 4 },
    note: 'rammatessa neljä vaurionoppaa',
    weapons: [
      { id: 'g', name: 'Gunz battery', fi: 'gunz', type: 'battery', range: 30, fp: 2, arc: 'LFR', loc: 'prow' }
    ]
  },

  dethdeala: {
    key: 'dethdeala', name: 'Dethdeala', short: 'Dethdeala', type: 'Battleship',
    faction: 'ork', phase: 3, points: 295, noCnh: true, aafDice: 4,
    speed: 20, turn: 45, shields: 2, hits: 12, turrets: 5,
    armour: { front: 6, side: 5, rear: 5 },
    note: '275 p + Dakka Dakka (+2 turrettia, 20 p); Soopa Enginez 4D6 AAF',
    weapons: [
      { id: 'pr', name: 'Prow gunz battery', fi: 'keulagunz', type: 'battery', range: 45, fpDice: { n: 1, d: 6, plus: 6 }, arc: 'F', loc: 'prow' },
      { id: 'bc', name: 'Prow bombardment cannon', fi: 'keulan bombardment cannon', type: 'bombardment', range: 30, fp: 6, arc: 'F', loc: 'prow' },
      { id: 'db', name: 'Dorsal launch bays', fi: 'selkähangaarit', type: 'bay', baysDice: { n: 1, d: 3, plus: 1 }, loc: 'dorsal', craft: ['fightabomma', 'assault'] },
      { id: 'ph', name: 'Port heavy gunz', fi: 'vasen heavy gunz', type: 'battery', range: 15, fp: 6, arc: 'L', loc: 'port', heavy: true },
      { id: 'sh', name: 'Starboard heavy gunz', fi: 'oikea heavy gunz', type: 'battery', range: 15, fp: 6, arc: 'R', loc: 'starboard', heavy: true },
      { id: 'pg', name: 'Port gunz battery', fi: 'vasen gunz', type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 4 }, arc: 'L', loc: 'port' },
      { id: 'sg', name: 'Starboard gunz battery', fi: 'oikea gunz', type: 'battery', range: 30, fpDice: { n: 1, d: 6, plus: 4 }, arc: 'R', loc: 'starboard' }
    ]
  }
};

/* ===================================================== PUOLI JA FAKTIO
   Nämä ovat kaksi ERI asiaa, ja niiden sekoittaminen yhdeksi merkkijonoksi
   oli syy siihen ettei simulaattoriin voinut lisätä muita faktioita.

   PUOLI (side)   = 'A' tai 'B'. Kumpi pelaaja. BFG on kaksinpeli, joten
                    puolia on aina tasan kaksi. Kaikki kirjanpito — VP,
                    vauriot, taitotaso, vuorojärjestys — avaimitetaan tällä.
                    Moottorissa kenttä on `ship.fleet`, koska pelaajan
                    laivasto on nimenomaan puoli eikä rotu.
   FAKTIO (faction) = 'admech', 'ork', 'tyranid', … Rotu ja sen säännöt.
                    Kenttä on `ship.faction`, ja se tulee alusprofiilista.

   Peilipeli (tyranidit tyranideja vastaan) on mahdoton jos nämä ovat sama
   asia — ja se on juuri se ajo jolla harnessin vinouma mitataan. */

const SIDES = ['A', 'B'];

const FACTIONS = {
  admech: {
    key: 'admech', name: 'Adeptus Mechanicus', short: 'AdMech',
    color: '#c9a227', color2: '#8c2b2b', accent: '#39d3c8',
  },
  ork: {
    key: 'ork', name: 'Orks', short: 'Orkit',
    color: '#7ba838', color2: '#e07b1f', accent: '#e8c93a',
  },
  imperial: {
    key: 'imperial', name: 'Imperial Navy', short: 'Imperiumi',
    color: '#d4b45a', color2: '#2f4f8f', accent: '#8fb6ff',
  },
  spacemarines: {
    key: 'spacemarines', name: 'Space Marines', short: 'Space Marines',
    color: '#4b86c4', color2: '#12365e', accent: '#c8dcf5',
  },
  inquisition: {
    key: 'inquisition', name: 'The Emperor’s Inquisition', short: 'Inkvisitio',
    color: '#a99cc0', color2: '#463a5c', accent: '#e0d6f2',
  },
  roguetraders: {
    key: 'roguetraders', name: 'Rogue Traders', short: 'Rogue Traders',
    color: '#c08a45', color2: '#5e3a18', accent: '#f0cf9a',
  },
  chaos: {
    key: 'chaos', name: 'Chaos', short: 'Chaos',
    color: '#b8473a', color2: '#5e1a14', accent: '#ff9a7a',
  },
  eldar: {
    key: 'eldar', name: 'Eldar', short: 'Eldar',
    color: '#63c8cf', color2: '#1f5f66', accent: '#b9f2f6',
  },
  darkeldar: {
    key: 'darkeldar', name: 'Dark Eldar', short: 'Dark Eldar',
    color: '#9a63c0', color2: '#3d2159', accent: '#d6b4f0',
  },
  necron: {
    key: 'necron', name: 'Necrons', short: 'Necronit',
    color: '#5ad48c', color2: '#1c5236', accent: '#b6f5cf',
  },
  tyranid: {
    key: 'tyranid', name: 'Tyranids', short: 'Tyranidit',
    color: '#c04f86', color2: '#5c1d3b', accent: '#f4a8cb',
  },
  tau: {
    key: 'tau', name: 'Tau', short: 'Tau',
    color: '#d9803a', color2: '#7a3c12', accent: '#ffc89a',
  },
  demiurg: {
    key: 'demiurg', name: 'Demiurg', short: 'Demiurg',
    color: '#96a0ab', color2: '#49525c', accent: '#d6dde3',
  },
  nicassar: {
    key: 'nicassar', name: 'Nicassar', short: 'Nicassar',
    color: '#7f93c4', color2: '#3a476b', accent: '#c4d2f0',
  },
  kroot: {
    key: 'kroot', name: 'Kroot', short: 'Kroot',
    color: '#9fb04f', color2: '#4d5a1e', accent: '#d9e6a8',
  },
  defences: {
    key: 'defences', name: 'Orbital Defences', short: 'Puolustukset',
    color: '#8a94a3', color2: '#414a57', accent: '#cdd5df',
  },
  additional: {
    key: 'additional', name: 'Additional Vessels', short: 'Lisäalukset',
    color: '#8899aa', color2: '#445566', accent: '#ccd6e0',
  },
};

/* Oletuslaivastot kun mitään ei anneta (vaiheen 1 asetelma, README 1.1). */
const DEFAULT_FLEET = {
  admech: { ships: ['dictator', 'gothic'], points: 500 },
  ork: { ships: ['terror', 'kroozerGunz', 'kroozerTorp'], points: 495 },
};

/* ------------------------------------------------- FAKTIOKOHTAISET SÄÄNNÖT
   Jokainen aiemmin moottoriin kovakoodattu `if (ship.fleet === 'ork')`
   lukee nyt tästä taulusta. Uusi faktio on rivi tässä, ei haara siellä. */
const FACTION_RULES = {
  admech: {
    /* Leadership D6 -> arvo. Indeksi 1..6. AdMech: 1 = 7, 2-3 = 8, 4-6 = 9. */
    ldTable: [0, 7, 8, 8, 9, 9, 9],
    ldBonusFromProfile: true,      // profile.ldBonus lisätään
    ldCap: 10,
    freeChoiceOnSix: true,         // kuutonen Ld-heitossa: saa valita Giftin
    gifts: true,                   // Mechanicus Gifts jokaiselle capitalille
    subplot: true,                 // Quest for Knowledge
    crewSwap: false,
    repairBonusDice: 1,            // Mechanicus: +1D6 korjaukseen
    hitAndRunRerollWhenTargeted: true,   // s. 118: hyökkääjä uusii epäonnistuneen H&R:n (K8)
    boardingRerollWhenTargeted: true,    // s. 118: hyökkääjä uusii häviävän boarding-nopan (K8)
    boardingBonus: 0,
    aafDice: 4,
    freeAAF: false,
  },
  ork: {
    /* Orkit: perustaulu 1 = 6, 2-3 = 7, 4-5 = 8, 6 = 9, sitten -1 => 5-8. */
    ldTable: [0, 5, 6, 6, 7, 7, 8],
    ldBonusFromProfile: false,
    ldCap: 10,
    freeChoiceOnSix: false,
    gifts: false,
    subplot: false,
    crewSwap: true,                // Hammer/Dethdeala vaihtaa miehistön
    repairBonusDice: 0,
    hitAndRunRerollWhenTargeted: false,
    boardingRerollWhenTargeted: false,
    boardingBonus: 1,              // Orkit +1 boardingiin
    aafDice: 2,                    // All Ahead Full 2D6 (muilla 4D6)
    freeAAF: true,                 // AAF ilman command checkiä
    /* Fleets s. 359 "Launch capacity": muuttuvan launch bay -vahvuuden
       orkkilaivasto heittää kapasiteettinsa oman vuoron ordnance-vaiheessa,
       ja ylimääräiset koneet poistetaan vuoron lopussa ("use 'em or lose
       'em"). Muilla ylimäärä jää peliin (Rulebook s. 73). */
    craftUseOrLose: true,
    /* Fleets s. 370: "the maximum number of escorts in an Ork squadron can be
       up to ten". */
    maxEscortSquadron: 10,
  },
};

/* Oletus on sääntökirjan OMA taulukko, ei paikanpitäjä:
   Rulebook v1.10 s. 45 "STARTING LEADERSHIP VALUES"
     1 Untried (Ld 6) · 2-3 Experienced (Ld 7) · 4-5 Veteran (Ld 8) · 6 Crack (Ld 9)
   Imperial Navy, Chaos, Tau, Rogue Traders, Necronit ja muut joilla ei ole
   omaa poikkeusta käyttävät tätä sellaisenaan. */
const DEFAULT_FACTION_RULES = {
  ldTable: [0, 6, 7, 7, 8, 8, 9],
  ldBonusFromProfile: true,
  ldCap: 10,
  freeChoiceOnSix: false,
  gifts: false,
  subplot: false,
  crewSwap: false,
  repairBonusDice: 0,
  hitAndRunRerollWhenTargeted: false,
  boardingRerollWhenTargeted: false,
  boardingBonus: 0,
  aafDice: 4,
  freeAAF: false,
  /* Laivuekoot (E3): Rulebook s. 95 "Unless described otherwise in its fleet
     list, an escort squadron can contain up to six ships"; Fleets s. 13
     cruiserit 2-4 per laivue. */
  maxEscortSquadron: 6,
  maxCapitalSquadron: 4,
};

/* Faktiot joilla on oma Leadership-poikkeus. Kaikki muu tulee oletuksesta,
   joten nämä rivit ovat tarkoituksella vain poikkeus + sivuviite. */
/* ------------------------------------------------ TYRANIDIT
   Fleets WIP v0.36 s. 416-424. Tyranidit eivät ole "vielä yksi laivasto"
   vaan oma sääntökerros, ja jokainen rivi alla on sivuviite kirjaan. */
FACTION_RULES.tyranid = {
  /* s. 416: "Only hive ships have a leadership value, which is purchased at
     a fixed value from the Hive Fleet list." Muilla ei ole Ld:tä lainkaan. */
  ldTable: [0, 0, 0, 0, 0, 0, 0],
  ldOnlyOnFlagship: true,
  /* s. 431: "Tyranid Escorts come as squadrons of 1 to 12 vessels, while all
     other types are individuals and may not deploy in squadrons." */
  maxEscortSquadron: 12,
  noCapitalSquadrons: true,
  ldBonusFromProfile: false,
  ldCap: 10,
  freeChoiceOnSix: false,
  gifts: false, subplot: false, crewSwap: false,
  repairBonusDice: 0,
  aafDice: 2,                       // s. 416: vaistolla +2D6, synapsin alla +4D6
  aafDiceUnderControl: 4,
  freeAAF: false,

  /* s. 421-422: sporet korvaavat sekä kilvet että turretit, eivätkä putoa
     crippled-tilassa. Ne torjuvat torpedot JA attack craftin samassa
     vaiheessa, toisin kuin turretit. */
  spores: true,
  cripplingKeepsDefence: true,
  turretsIgnoreModeLock: true,

  /* s. 424: crippled bio-ship ei laukaise MITÄÄN — ei puolta, vaan nollaa.
     Markerikatto on kaksinkertainen laukaisukapasiteettiin nähden. */
  crippledCannotLaunch: true,
  ordnanceMarkerFactor: 2,

  /* s. 418: boarding kaksinkertaisella arvolla ja 2D6 korkein. BOARDATESSAAN
     tyranidi asettaa blast markerin kosketuskohtaan ja saa siitä +1
     (boardingPlacesBlast); puolustaessaan sillä ei ole erikoisbonusta
     (A1-L11). Se ohittaa kaikki blast markerien vaikutukset boardatessaan. */
  boardingValueMultiplier: 2,
  boardingDice: { n: 2, keep: 'high' },
  boardingPlacesBlast: true,
  boardingIgnoresBlast: true,
  /* s. 418 "All Is Lost": tyranidien boardaama capital voi yrittää
     itsetuhoa (ei mallinnettu, engine kirjaa approksimaation). */
  boardingAllowsAllIsLost: true,

  /* s. 418: hit-and-run tyranidia VASTAAN heittää 2D6 ja ottaa matalimman. */
  hitAndRunAgainst: { n: 2, keep: 'low' },
  /* s. 418: "The Tyranid player adds +1 to the result when making Hit-&-Run
     raids." KORJAUSLISTA P3: oletus kaikki tyranidien H&R-iskut (teleportti,
     rynnäkköveneet, boarding-torpedot, feeder tentacles); variantti
     opts.variants.tyranidHnR = 'teleport' rajaa bonuksen teleporttiin. */
  hitAndRunBonus: 1,
  hitAndRunBonusVariant: 'tyranidHnR',

  /* s. 423, 425: oma kriittisten ja katastrofien taulukko. */
  critTable: 'tyranid',
  catastrophicTable: 'tyranid',

  /* s. 418: aina lähin kohde, ei Ld-testiä muun valitsemiseksi.
     Vanguard drone korostaa kaiken 15 cm säteellä. */
  mustTargetNearest: true,
  highlightRadius: 15,
  /* s. 418: "Ordnance markers are always ignored and may not be fired on at
     all" (KORJAUSLISTA P2). */
  ignoresOrdnanceTargets: true,

  /* s. 416-417: Instinctive Behaviour ja synaptic control. */
  instinctive: true,
  synapseRange: 45,
  braceDefaultLd: 7,
  navigationLd: 10,               // s. 418
};

/* ------------------------------------------------ SPACE MARINES
   Fleets s. 94: "Space Marine ships add +2 to their D6 roll when they fight
   in a boarding action and +1 when they make any hit and run attack. Enemy
   hit-and-run attacks against a Space Marine ship deduct 1 from their dice
   rolls, i.e. to succeed, a 3+ is required against capital ships, and a 5+
   against escorts." Rulebook s. 90: "Space Marines +2". */
FACTION_RULES.spacemarines = {
  boardingBonus: 2,
  hitAndRunBonus: 1,
  hitAndRunPenaltyAgainst: 1,
};

/* ------------------------------------------------ CHAOS
   Rulebook s. 90 boarding-modifierit: "Orks or Chaos +1". Chaos Space
   Marine -miehistön +2 / H&R-muutokset (Fleets s. 224) koskevat vain
   ostettua CSM-miehistöä; rostereissa sitä ei ole. */
FACTION_RULES.chaos = {
  boardingBonus: 1,
};

/* ------------------------------------------------ ELDAR (Fleets s. 302-304)
   batteriesAlwaysClosing: "Eldar weapons batteries count all targets as
     'closing' on the Gunnery table ... (defences are still targeted as such)"
   ordnanceTurretNeed: "all Eldar Ordnance can only be hit by defensive
     turrets on a roll of 6" — ordnancen OMISTAJAN ominaisuus
   torpedoRerollMisses: "Any torpedo that comes in contact with a ship and
     misses the target on the first attempt must re-roll the hit roll"
   noFighterSuppression: "As Eldar vessels do not actually have turrets,
     enemy bombers do not get any bonus against turrets from escorting
     fighters" — KOHTEEN ominaisuus */
FACTION_RULES.eldar = {
  batteriesAlwaysClosing: true,
  ordnanceTurretNeed: 6,
  torpedoRerollMisses: true,
  noFighterSuppression: true,
};

/* ------------------------------------------------ NECRONIT (Fleets s. 400-404)
   braceArmour: "A Necron ship on Brace for Impact orders is reduced to
     Armour 4+" (s. 402); reactive hull korvaa Brace-pelastuksen (Ship.specialSave)
   blastImmune: "immune to Damage, Leadership and Movement modifiers from
     solar flares, radiation, gas clouds and blast markers" (s. 402)
   repairOn: "all Necron Critical repairs are made on 4 or more" (s. 402)
   critTable: oma kriittisten taulukko (s. 401)
   inertialessDrive: AAF = +D6 × 10 cm ja käännös 20 cm:n välein (s. 402)
   fadeOut / necronVP: irtautuminen liikevaiheen lopussa ja VP-kertoimet (s. 402) */
FACTION_RULES.necron = {
  braceArmour: 4,
  blastImmune: true,
  repairOn: 4,
  critTable: 'necron',
  inertialessDrive: true,
  fadeOut: true,
  necronVP: true,
};

/* ------------------------------------------------ DARK ELDAR (Fleets s. 342-347)
   "Unless specifically stated otherwise, the Dark Eldar do NOT use any of the
   special rules for Eldar Corsairs" (s. 342) — alla vain ne jotka kirja
   toistaa DE:lle.
   autoCnh: Come to New Heading ilman Command checkiä (s. 342)
   noMinMove: "Dark Eldar cruisers have no minimum required movement, even
     before turning" (s. 342) — koskee capital shipejä (TULKINNAT T-E5-3)
   noBurnRetros: "unable to use the Burn Retros special order" (s. 342)
   boardingFirstRound / boardingLaterRounds: +1 ensimmäisellä, −1 jatkokierroksilla (s. 342)
   hitAndRunBonus: +1 kaikkiin H&R-iskuihin paitsi Impaler (s. 343)
   batteriesAlwaysClosing: "count all targets as 'closing'" (s. 345)
   ordnanceTurretNeed: "All Dark Eldar Ordnance can only be hit by turrets on a 6" (s. 345)
   noFighterSuppression: "enemy bombers do not get any bonus against turrets
     from escorting fighters" (s. 345)
   torpedoRerollMisses: Eldar-torpedot (s. 347 "use the rules for Eldar torpedoes")
   critTable: oma kriittisten taulukko (s. 344)
   slavetaking: H&R:n kriittisen sijaan +10 VP (Impaler +30), ei Necronia eikä
     tyranideja vastaan (s. 343)
   mimicNoEffectVs: Mimic Engines ei toimi näitä vastaan (s. 343) */
FACTION_RULES.darkeldar = {
  autoCnh: true,
  noMinMove: true,
  noBurnRetros: true,
  boardingFirstRound: 1,
  boardingLaterRounds: -1,
  hitAndRunBonus: 1,
  batteriesAlwaysClosing: true,
  ordnanceTurretNeed: 6,
  noFighterSuppression: true,
  torpedoRerollMisses: true,
  critTable: 'darkeldar',
  slavetaking: true,
  slavetakingNotVs: ['tyranid', 'necron'],
  mimicNoEffectVs: ['tyranid', 'necron'],
};

/* ------------------------------------------------ TAU (Fleets s. 450-455)
   "Unless noted otherwise, Tau vessels follow all the normal rules" (s. 450).
   noTeleport: "Tau ships may not conduct teleport hit and run attacks" (s. 450).
   Aluskohtaiset (tracking, deflector, Kor'vattra-boarding) ovat profiilissa. */
FACTION_RULES.tau = {
  noTeleport: true,
};

const FACTION_LD = {
  /* Fleets: SPACE MARINE LEADERSHIP — 1-2 Ld 8, 3-4 Ld 9, 5-6 Ld 10 */
  spacemarines: { ldTable: [0, 8, 8, 9, 9, 10, 10], ldNote: 'Space Marine Leadership, Fleets' },
  /* Fleets s. 302: "All Eldar ships add +1 to the Leadership score" -> 7-10 */
  eldar: { ldTable: [0, 7, 8, 8, 9, 9, 10], ldNote: 'Eldar +1, Fleets s. 302' },
  /* Fleets: Dark Eldar sama +1 -> 7-10 */
  darkeldar: { ldTable: [0, 7, 8, 8, 9, 9, 10], ldNote: 'Dark Eldar +1' },
};
for (const [f, extra] of Object.entries(FACTION_LD)) {
  FACTION_RULES[f] = { ...(FACTION_RULES[f] || {}), ...extra };
}

function factionRules(faction) {
  const own = FACTION_RULES[faction];
  return own ? { ...DEFAULT_FACTION_RULES, ...own } : DEFAULT_FACTION_RULES;
}

/* ------------------------------------------------ TULKINTAVARIANTIT
   KORJAUSLISTA P6: jokainen tulkintakytkin luetaan yhdestä paikasta,
   opts.variants. Oletus on pääsilmukan päätös; vaihtoehdot ajetaan
   herkkyytenä ja raportoidaan. Game tallentaa käytetyt arvot kenttään
   result.variants. Tuntematon avain tai arvo on VIRHE eikä hiljainen
   oletus, kuten tuntematon alusavain normalizeFleetissä. */
const VARIANT_OPTIONS = {
  /* Fleets s. 416 + Rulebook s. 48 (P4): 'chain' = jokainen hive tekee
     Command check -ketjun kunnes ensimmäinen epäonnistuu; 'one' = yksi
     yritys per hive; 'full' = täysi kontrolli, vuokaaviota ei noudateta
     lainkaan (herkkyysajo: pöydässä vuokaaviota ei ehkä pelata).
     engine.js synapticControl (E3). */
  synapse: ['chain', 'one', 'full'],
  /* Fleets s. 418 (P3): tyranidien +1 kaikkiin H&R-hyökkäyksiin ('all')
     vai vain teleporttiin ('teleport'). engine.js hitAndRun (E2). */
  tyranidHnR: ['all', 'teleport'],
  /* Rulebook s. 73, Fleets s. 424 (P5): 'cap2x' = laukaisu = hangaarit,
     markerikatto 2 × hangaarit; 'double' = saa laukaista kerralla
     2 × hangaarit (katto sama). Koskee faktioita joilla ordnanceMarkerFactor. */
  launch: ['cap2x', 'double'],
  /* Rulebook s. 92: "Teleport attacks can be conducted by capital ships that
     are on Lock On or Reload Ordnance special orders. All other special
     orders preclude the use of teleport attacks." 'orders' = vain Lock On /
     Reload Ordnance -käskyllä (kirjaimellinen ensimmäinen virke, entinen
     käytös); 'free' = myös käskytön alus (toinen virke kieltää vain muut
     erikoiskäskyt). TULKINNAT T-E1b-15. engine.js endPhase. */
  teleport: ['orders', 'free'],
};
const DEFAULT_VARIANTS = Object.freeze({ synapse: 'chain', tyranidHnR: 'all', launch: 'cap2x', teleport: 'orders' });

function normalizeVariants(raw) {
  const out = Object.assign({}, DEFAULT_VARIANTS);
  if (raw == null) return out;
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('opts.variants pitää olla olio, saatiin ' + JSON.stringify(raw));
  }
  for (const key of Object.keys(raw)) {
    const allowed = VARIANT_OPTIONS[key];
    if (!allowed) {
      throw new Error('Tuntematon variantti opts.variants.' + key +
        ' (sallitut avaimet: ' + Object.keys(VARIANT_OPTIONS).join(', ') + ')');
    }
    if (!allowed.includes(raw[key])) {
      throw new Error('Tuntematon arvo opts.variants.' + key + ' = ' + JSON.stringify(raw[key]) +
        ' (sallitut: ' + allowed.join(', ') + ')');
    }
    out[key] = raw[key];
  }
  return out;
}

/* E4 DOKTRIINIKERROS (handoff/speksit/E4_doktriinit.md luku 1-2).
   opts.doctrine = { A: Doctrine, B: Doctrine }. Doktriini kertoo mitä
   pelaaja HALUAA (etäisyys, hangaarien käyttö, kohteet, ...); säännöt
   ratkaisevat saako hän sen. Puuttuva kenttä = oletus. Oletusdoktriini
   (kaikki 'auto', disengage 'never', fighterShare null) on täsmälleen sama
   käytös kuin ilman doktriinia. E4d: oletuspystytys on 'together'; E3-E4c:n
   divisioonajako on 'spread' (Cruiser Clash ei muutu). Tuntematon avain tai arvo on VIRHE, kuten
   variants ja normalizeFleet. Tekoäly lukee doktriinin vain g.doctrineOf()-
   kautta. */
const DOCTRINE_OPTIONS = {
  /* 'v2' (K-vaihe, TULKINNAT T-K-2): AI v2 -oletukset faktiolle (V2_DEFAULTS); tyranideilla = 'hive'.
     Eksplisiittinen doktriiniarvo ohittaa v2-oletuksen. */
  /* 'v3' (AI-turnaus, handoff/12): lopullisen mestarin asetukset (V3_DEFAULTS); tyranideilla 'hive' + kytkimet. */
  /* 'v4' (18.10.2026, handoff/13): v3 + V4_EXTRA (edgeSafe 'on'): ei vahingossa pöydältä.
     'v5' (19.10.2026): v3 + V5_EXTRA (edgeSafe 'strict'): reunasta pysytään kauempana, kun voidaan. */
  preset: ['auto', 'hive', 'v2', 'v3', 'v4', 'v5'],
  range: ['auto', 'kite', 'close', 'hold30', 'hold45'],
  craft: ['auto', 'cap', 'intercept', 'strike', 'mines'],
  fighterShare: 'share',                          // null | luku 0..1
  target: ['auto', 'nearest', 'hive', 'vanguard', 'escorts', 'capital', 'carrier', 'weakest'],
  shootOrdnance: ['auto', 'never', 'prefer'],
  /* AI v3 (T-K-5): ram 'capitals' = rammaa vain capital-aluksia; board 'crippled' = boardaa vain
     crippled / blast markerissa / kilvettömään kohteeseen (positiivinen odotusarvo vaaditaan silti). */
  ram: ['auto', 'never', 'always', 'capitals'],
  board: ['auto', 'never', 'always', 'crippled'],
  /* AI v3: risk = vihollisen tulen paino liikkeen pisteytyksessä (cautious 2x, bold 0,45x);
     fireOrder = lanssit ennen patteria tai päinvastoin koko laivaston ampumavaiheessa. */
  risk: ['auto', 'cautious', 'bold'],
  fireOrder: ['auto', 'lancesFirst', 'gunneryFirst'],
  /* AI v2 (K-vaihe, TULKINNAT T-K-1): thr05/thr2/thr3 = 'aggressive' eri kynnyksellä (odotettu
     vaurio hyökkääjältä >= 0,5 / 2 / 3); smart = päätös koko vuoron uhasta vs oman tulen menetys
     (smart2 braceaa enemmän, smart3 vähemmän). 'auto', 'aggressive', 'never' ennallaan. */
  brace: ['auto', 'aggressive', 'never', 'thr05', 'thr2', 'thr3', 'smart', 'smart2', 'smart3'],
  formation: ['auto', 'tight', 'loose'],
  disengage: ['never', 'auto'],
  /* E4c (preset 'hive' only): how the melee drones (Vanguard, Kraken) and the
     escort-drone screen play. 'aggressive' (default) = the user's table play
     7.10.2026: the strike group closes into contact at once and the screen
     advances in front of the hive ships with Lock On. 'timed' = the E4b
     behaviour (strike timed with the main body's ordnance, screen hugging
     the hive ship), kept bit-for-bit for comparison and old replays.
     Any value other than the default requires preset 'hive' (engine.js). */
  hiveStrike: ['aggressive', 'timed'],
  /* E4d (8.10.2026, TULKINNAT T-E4d-*): Fleet Engagement -pystytys (RB s. 143
     "the fleet must deploy at least one ship or squadron in each division
     available" — ei tasajakoa). 'together' (oletus) = pääjoukko yhteen
     divisioonaan tai kahden vierekkäisen divisioonan rajalle, muihin
     divisiooniin tasan yksi halvin täyteyksikkö (engine.js deployTogether).
     'spread' = E3-E4c:n jako divisioonien kesken bitilleen (herkkyysajot ja
     tallennetut tutkimustulokset). Cruiser Clashissa ei divisioonia: ei vaikutusta. */
  deploy: ['together', 'spread'],
  /* E4d: Fleet Engagementin muodostelma (RB s. 142). 'auto' = tekoälyn
     heuristiikka (engine.js chooseFormation; preset 'hive' + deploy
     'together' = Wedge), muut pakottavat valinnan (herkkyysajot). */
  feFormation: ['auto', 'sphere', 'wedge', 'cross'],
  /* AI-turnaus (handoff/12_TEKOALYTURNAUS.md). Jokainen kytkin on 'auto'-arvolla entinen
     koodipolku bitilleen; haastaja testataan mestaria vastaan ennen kuin se otetaan käyttöön.
     fleetRetreat 'score': koko laivaston vetäytyminen pistetilanteen mukaan (johdossa 40 %:n
       tappioilla, tappiolla vasta 85 %:n tappioilla) kiinteän 60 %:n sijaan (RB s. 123 VP).
     stayCrippled 'smart': crippled capital-alus jää taisteluun, jos odotettu tuleva vaurio on
       pieni suhteessa jäljellä oleviin vauriopisteisiin ja sillä on ammuttavaa.
     targeting 'value': kohde ja painopiste odotettujen voittopisteiden mukaan (crippled- ja
       tuhoraja, kilvet, panssari, gunnery-sarake) eikä etäisyys- ja vauriopainotuksella. */
  /* score3 (kierros 11): lähtöhinta moottorin VP-kaavalla — escort-laivue antaa irtautuessaan 10 % / 25 % KOKO
     laivueen pisteistä (myös tuhottujen; 25 % jos puolet menetetty), kun osittain tuhottu pöydälle jäävä laivue antaa
     0 (RB s. 123). Pistokoe: DE vetäytyi johdossa 120–17 ja hävisi 120–163. */
  fleetRetreat: ['auto', 'score', 'score2', 'score3'],
  stayCrippled: ['auto', 'smart'],
  targeting: ['auto', 'value', 'value2'],
  /* Kierros 2 (diagnostiikka + taktiikkakanava):
     ordAvoid 'keep': range close / ram -doktriini väistää vihollisen ordnancea puolella painolla
       (oletuksena paino 0: alus ajoi suoraan torpedosalvoihin, RB s. 75).
     geometry 'armour': liikkeen pisteytys odotettuina osumina kohteen panssarin suunnan mukaan
       (RB s. 60-62: keula/kylki/perä, gunnery-sarake) sekä omalle että vihollisen tulelle.
     rejoin 'on': alus jolla ei ole vihollista kantama + nopeus -etäisyydellä hakeutuu takaisin
       taisteluun (diagnoosi: 14 % alusvuoroista ilman kohdetta). */
  ordAvoid: ['auto', 'keep'],
  geometry: ['auto', 'armour', 'armourOff'],
  rejoin: ['auto', 'on'],
  /* escortStay 'smart': saattajalaivue, josta puolet on menetetty, irtautuu vain jos odotettu
     vaurio seuraavalta vihollisvuorolta on yli puolet sen jäljellä olevista hiteistä (pistokoe:
     Dark Eldarin 19 Corsairia pakenivat Eldaria vastaan kolmessa vuorossa, 0–223 VP). */
  escortStay: ['auto', 'smart'],
  /* Kierros 3: orderFirst 'value' = alukset yrittävät erikoiskäskyjä arvojärjestyksessä (epäonnistunut Command
     check peruu laivaston loput käskyt, RB s. 47-48: arvokkain käsky ensin). fleetRetreat 'score2' = johdossa
     vetäytyminen jo 25 %:n tappioilla, tappiolla vasta 90 %:n. targeting 'value2' = kolminkertainen paino
     vaarallisen aluksen tulivoiman vähentämiselle. geometry 'armourOff' = panssarin suunta vain omassa tulessa. */
  orderFirst: ['auto', 'value'],
  /* Kierros 4: disengageOdds 'check' = irtautumistestiä (RB s. 56) ei yritetä, jos läpäisyn todennäköisyys
     muuttujien jälkeen on alle 30 % (−1 per vihollinen ja ordnance 15 cm:n sisällä): epäonnistunut ei ammu,
     laukaise eikä anna käskyjä (s. 57). Pakkoirtautuminen (Ld 1, laivuetoveri lähti) ennallaan. Alus liikkuu
     silti irtautumisasemaan ja testaa myöhemmin. Pistokoe: orkkien laivue testasi tavoitteella 0. */
  disengageOdds: ['auto', 'check'],
  /* Kierros 5 (rakenteelliset): movePrime 'focus' = liikkeen pääkohde on se vihollinen, johon koko laivaston tuli
     tuottaa eniten odotettuja voittopisteitä (sama arvio kuin targeting 'value'); cohesion 'on' = sakko yli 25 cm:n
     etäisyydestä omien keskipisteeseen (keskitetty tuli); anticipate 'on' = vihollisen vastatuli arvioidaan sen
     seuraavan liikkeen jälkeisestä asemasta (puolet nopeudesta meitä kohti). */
  movePrime: ['auto', 'focus'],
  cohesion: ['auto', 'on'],
  anticipate: ['auto', 'on'],
  /* Kierros 7: lockBias 'high' = Lock On -vaihtoehdon tulikerroin 1,6 → 2,0 (diagnoosi: vain 9 % kantamalla olevista
     ampumavuoroista Lock Onilla; RB s. 46: ohilaukausten uusinta). */
  lockBias: ['auto', 'high', 'calc'],
  /* Kierros 8: chain 'fix' = epäonnistuneen Command checkin ketjuhinta (RB s. 46: muut alukset eivät saa käskyjä)
     lasketaan vain yksiköistä, jotka eivät ole vielä liikkuneet eivätkä ole Brace-lukossa. Vanha laskenta otti mukaan
     myös jo ilman käskyä liikkuneet alukset, mikä teki myöhään liikkuvan aluksen käskyt keinotekoisen kalliiksi. */
  chain: ['auto', 'fix'],
  /* Kierros 8: boardCost 'fire' = boarding julistetaan vain, kun sen odotusarvo (voittopisteinä) ylittää menetetyn
     tulen ja laukaisun arvon (boardaava alus ei ammu eikä laukaise, RB s. 90). Pistokoe: Eldar boardasi Eldaria,
     vaikka holofield väistää yrityksen 2+ (Fleets s. 303). Orkeilla on oma vertailunsa (orkBoardingChoice). */
  boardCost: ['auto', 'fire'],
  /* Kierros 9: torpSafe 'on' = tavallinen torpedosalvo osuu myös omiin (RB s. 76) ja liikkuu molempien ordnance-
     vaiheissa (s. 74). Laukaisu: suunta käännetään (enintään 18°) pois omien alusten kohdalta salvon kahden seuraavan
     liikkeen matkalla, tai salvo jätetään laukaisematta. Liike: loppupiste salvon kahden seuraavan liikkeen
     pyyhkäisyssä on vaara (omat salvot täydellä painolla, vihollisen ordAvoid-painolla). Diagnoosi: 19 % salvojen
     osumista omiin (orkit 66-76 %). */
  torpSafe: ['auto', 'on', 'retarget'],
  /* edgeSafe 'on' (18.10.2026, käyttäjä: "AI ajaa koko ajan aluksia ulos pelikentältä"; vahingot 0,23/peli
     heuristiikalla, 0,98/peli neuroverkolla, 23/27 ansoja joista ei ollut laillista pakotietä): liikkeen
     valinnasta poistetaan suunnitelmat, jotka vievät reunan yli tai ansaan (escapeTrapStep: kahden seuraavan
     pakollisen minimiliikkeen aikana keskustaan kääntyminen ei riitä pysymään pöydällä), jos edes yksi
     turvallinen vaihtoehto on olemassa. Koskee myös RL-koukkua. Irtautuva alus (retreat) ei suodatu: tahallinen
     irtautuminen reunan kautta on laillinen (RB s. 56).
     edgeSafe 'strict' (19.10.2026): kuten 'on', mutta täysin turvalliset suunnitelmat porrastetaan vielä
     suuremmilla marginaaleilla (EDGE_STRICT ai.js:ssä), ja valinta näkee vain suurimman marginaalin tason.
     Syy: koulutettu neuroverkko ajoi reunan tuntumaan, josta odottamattomat tapahtumat (moottorikriittinen,
     laivuemuodostelma, vaistoliike) veivät ansaan; vahingot it1500 0,14 → E3 0,30 per peli (handoff/13). */
  edgeSafe: ['auto', 'on', 'strict'],
  /* hulkOrder (21.10.2026, tutkimus/orkit): space hulkin (profiili moveMode 'hulk') käskylinja. 'reload' = Reload
     Ordnance aina kun torpedot tai hangaarit on laukaistu (kuten hive-emo), 'lock' = ei koskaan Reloadia (Lock On kun
     on ammuttavaa). 'auto' = tavallinen heuristiikka (Reload vain heikossa ampuma-asemassa). Muihin aluksiin ei vaikuta. */
  hulkOrder: ['auto', 'reload', 'lock'],
};
const DEFAULT_DOCTRINE = Object.freeze({
  preset: 'auto', range: 'auto', craft: 'auto', fighterShare: null, target: 'auto',
  shootOrdnance: 'auto', ram: 'auto', board: 'auto', brace: 'auto', formation: 'auto',
  disengage: 'never', hiveStrike: 'aggressive', deploy: 'together', feFormation: 'auto',
  risk: 'auto', fireOrder: 'auto', fleetRetreat: 'auto', stayCrippled: 'auto', targeting: 'auto',
  ordAvoid: 'auto', geometry: 'auto', rejoin: 'auto', escortStay: 'auto', orderFirst: 'auto', disengageOdds: 'auto', movePrime: 'auto', cohesion: 'auto', anticipate: 'auto', lockBias: 'auto', chain: 'auto', boardCost: 'auto', torpSafe: 'auto',
  edgeSafe: 'auto', hulkOrder: 'auto',
});
/* Sallitut mutta vielä toteuttamattomat arvot (heittävät virheen, jottei koe
   aja hiljaa autopilottia). Tyhjä: preset 'hive' (luku 3) toteutettiin
   paketissa E4b. Preset ei muuta muiden kenttien arvoja: kentän 'auto'
   tarkoittaa presetin omaa roolikohtaista logiikkaa (ai.js, E4b), ja
   eksplisiittinen arvo (esim. craft 'mines') ohittaa presetin siltä osin. */
const DOCTRINE_PENDING = {};

/* AI v2 -oletukset (T-K-2). Tutkimus: handoff/10_KAIKKI_VS_KAIKKI.md, K2/K2b/K2c.
   _all = kaikille; faktiokohtainen rivi lisätään _all:n päälle. Vain kentät joiden arvo on 'auto'
   (= ei määritelty) korvataan; tyranidit saavat preset 'hive'. */
const V2_DEFAULTS = {
  _all: { brace: 'aggressive' },
  /* K2c (15.10., 40 siementä × 9 vastustajaa, brace aggressive päällä): vain vaikutukset >= +3,5 pp. */
  spacemarines: { range: 'close' },     // +7,5
  admech: { range: 'close' },           // +4,7
  imperial: { range: 'close' },         // +3,5
  chaos: { range: 'hold30' },           // +7,6
  tau: { range: 'hold30' },             // +6,2
  necron: { shootOrdnance: 'never' },   // K2: +5,8
};

/* AI v3 = AI-turnauksen lopullinen mestari C6 (handoff/12, tutkimus/turnaus/turnaus.json). _all = turnauksen
   kytkimet kaikille + disengage 'auto' (tutkimuksen pelit, RB s. 56); faktiorivi = faktion asetukset (F_combo-haku +
   faktioviritys); _hive = tyranidien hive-preset + kytkimet ilman HIVE_SKIP-kenttiä. Vain 'auto'-kentät korvataan. */
/* Preset 'v4' = 'v3' + nämä (kaikille faktioille, myös tyranidien hive-presetille). Vain 'auto'-kentät korvataan. */
const V4_EXTRA = Object.freeze({ edgeSafe: 'on' });
/* Preset 'v5' = 'v3' + nämä (19.10.2026): tiukka reunasuoja. */
const V5_EXTRA = Object.freeze({ edgeSafe: 'strict' });

const V3_DEFAULTS = {
  _all: {'fleetRetreat': 'score3', 'targeting': 'value', 'brace': 'smart', 'disengageOdds': 'check', 'ordAvoid': 'keep', 'rejoin': 'on', 'escortStay': 'smart', 'boardCost': 'fire', 'torpSafe': 'retarget', 'disengage': 'auto'},
  spacemarines: {'craft': 'cap', 'risk': 'bold', 'shootOrdnance': 'never', 'range': 'close'},
  admech: {'shootOrdnance': 'never'},
  chaos: {'range': 'hold30', 'craft': 'cap', 'shootOrdnance': 'never', 'formation': 'loose'},
  ork: {'board': 'always', 'range': 'close', 'risk': 'bold', 'shootOrdnance': 'never'},
  eldar: {'range': 'close', 'craft': 'mines'},
  imperial: {'formation': 'loose'},
  darkeldar: {'range': 'kite', 'formation': 'tight'},
  tau: {'formation': 'tight', 'range': 'close', 'craft': 'strike', 'fireOrder': 'gunneryFirst'},
  necron: {'shootOrdnance': 'never'},
  _hive: {'fleetRetreat': 'score3', 'targeting': 'value', 'disengageOdds': 'check', 'ordAvoid': 'keep', 'rejoin': 'on', 'escortStay': 'smart', 'torpSafe': 'retarget', 'disengage': 'auto'},
};

function normalizeDoctrine(raw, where) {
  const label = where || 'opts.doctrine';
  const out = Object.assign({}, DEFAULT_DOCTRINE);
  if (raw == null) return out;
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error(label + ' pitää olla olio, saatiin ' + JSON.stringify(raw));
  }
  for (const key of Object.keys(raw)) {
    const allowed = DOCTRINE_OPTIONS[key];
    if (!allowed) {
      throw new Error('Tuntematon doktriinikenttä ' + label + '.' + key +
        ' (sallitut: ' + Object.keys(DOCTRINE_OPTIONS).join(', ') + ')');
    }
    const v = raw[key];
    if (allowed === 'share') {
      if (v !== null && !(typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1)) {
        throw new Error('Tuntematon arvo ' + label + '.' + key + ' = ' + JSON.stringify(v) +
          ' (sallitut: null tai luku 0..1)');
      }
    } else if (!allowed.includes(v)) {
      throw new Error('Tuntematon arvo ' + label + '.' + key + ' = ' + JSON.stringify(v) +
        ' (sallitut: ' + allowed.join(', ') + ')');
    }
    const pending = DOCTRINE_PENDING[key] && DOCTRINE_PENDING[key][v];
    if (pending) {
      throw new Error(label + '.' + key + ' = ' + JSON.stringify(v) + ' ei ole vielä toteutettu (' + pending + ')');
    }
    out[key] = v;
  }
  return out;
}

/** Onko doktriini oletus (= sama käytös kuin ilman doktriinia)? */
function isDefaultDoctrine(d) {
  for (const k of Object.keys(DEFAULT_DOCTRINE)) if (d[k] !== DEFAULT_DOCTRINE[k]) return false;
  return true;
}

function factionInfo(faction) {
  return FACTIONS[faction] ||
    { key: faction, name: faction, short: faction, color: '#8899aa', color2: '#556677', accent: '#aabbcc' };
}

/* Puolten näyttötiedot ajonaikana. Moottori asettaa nämä kun peli luodaan,
   ja piirto sekä käyttöliittymä lukevat ne täältä. Näin 12 faktiota ei
   vaadi 12 CSS-lohkoa eikä yhtään kovakoodattua väriä. */
const SIDE_VIEW = { A: null, B: null };

function setSideView(factionOf, mirror) {
  for (const side of SIDES) {
    const info = factionInfo(factionOf[side]);
    SIDE_VIEW[side] = {
      ...info,
      name: info.name + (mirror ? ' ' + side : ''),
      short: info.short + (mirror ? ' ' + side : ''),
    };
  }
  if (typeof document !== 'undefined' && document.documentElement) {
    const st = document.documentElement.style;
    st.setProperty('--sA', SIDE_VIEW.A.color);
    st.setProperty('--sA2', SIDE_VIEW.A.color2);
    st.setProperty('--sB', SIDE_VIEW.B.color);
    st.setProperty('--sB2', SIDE_VIEW.B.color2);
  }
}

function sideView(side) {
  return SIDE_VIEW[side] || factionInfo(side === 'B' ? 'ork' : 'admech');
}

setSideView({ A: 'admech', B: 'ork' }, false);

/* Projektin vaiheissa 1–3 käytettävissä olevat fyysiset alusprofiilit.
   Presetit ovat kumulatiivisia mallipoolipresettejä, eivät automaattinen
   turnauslaillisuuden tarkistus (komentajat ja squadronit valitaan erikseen). */
const FLEET_CATALOG = {
  admech: ['dictator', 'gothic', 'tyrant', 'gothicTorp', 'lunar', 'cobra', 'oberon', 'firestorm'],
  ork: ['terror', 'kroozerGunz', 'kroozerTorp', 'hammer', 'onslaught', 'ravager', 'brute', 'dethdeala']
};

const FLEET_PRESETS = {
  phase1: {
    admech: ['dictator', 'gothic'],
    ork: ['terror', 'kroozerGunz', 'kroozerTorp']
  },
  phase2: {
    admech: ['dictator', 'gothic', 'gothicTorp', 'lunar', 'cobra', 'cobra', 'cobra'],
    ork: ['terror', 'kroozerGunz', 'kroozerTorp', 'hammer',
      'onslaught', 'onslaught', 'onslaught', 'ravager', 'ravager', 'ravager', 'brute', 'brute']
  },
  phase3: {
    admech: ['dictator', 'gothic', 'gothicTorp', 'lunar', 'cobra', 'cobra', 'cobra',
      'oberon', 'firestorm', 'firestorm'],
    ork: ['terror', 'kroozerGunz', 'kroozerTorp', 'hammer',
      'onslaught', 'onslaught', 'onslaught', 'ravager', 'ravager', 'ravager',
      'brute', 'brute', 'dethdeala', 'kroozerGunz', 'brute', 'brute']
  }
};

/* ------------------------------------------------------------ ERIKOISKÄSKYT */
const ORDERS = {
  aaf:    { key: 'aaf',    name: 'All Ahead Full',     fi: 'Täyttä vauhtia',   sym: '»»' },
  cnh:    { key: 'cnh',    name: 'Come to New Heading',fi: 'Uusi suunta',      sym: '↰' },
  br:     { key: 'br',     name: 'Burn Retros',        fi: 'Jarrutus',         sym: '‹‹' },
  lock:   { key: 'lock',   name: 'Lock On',            fi: 'Lukitus',          sym: '◎' },
  reload: { key: 'reload', name: 'Reload Ordnance',    fi: 'Lataus',           sym: '⟳' },
  brace:  { key: 'brace',  name: 'Brace for Impact',   fi: 'Iskuvalmius',      sym: '⛨' }
};
/* käskyt jotka puolittavat aseet */
const HALVES_WEAPONS = { aaf: 1, cnh: 1, br: 1, brace: 1 };
/* käskyt jotka estävät nova cannonin */
const NO_NOVA = { aaf: 1, cnh: 1, br: 1, brace: 1 };

/* ---------------------------------------------------------------- GEOMETRIA */
const TAU = Math.PI * 2;
const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

function norm(a) { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; }
function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function bearing(from, to) { return Math.atan2(to.y - from.y, to.x - from.x); }

/** kumpaan kaareen kohde osuu ampujan näkökulmasta: F / L / R / A(=rear) */
function arcOf(from, to) {
  const rel = norm(bearing(from, to) - from.heading);
  const d = rel * R2D;
  if (Math.abs(d) <= 45) return 'F';
  if (d > 45 && d <= 135) return 'R';
  if (d < -45 && d >= -135) return 'L';
  return 'A';
}

/** onko kohde aseen ampumakaaressa */
function inArc(weaponArc, hitArc) {
  if (hitArc === 'A') return weaponArc === 'A' || weaponArc === 'ALL';
  if (weaponArc === 'ALL') return true;
  return weaponArc.indexOf(hitArc) >= 0;
}

/** kohteen orientaatio ampujaan nähden: closing / away / abeam */
function orientation(target, firer) {
  const a = arcOf(target, firer);
  if (a === 'F') return 'closing';
  if (a === 'A') return 'away';
  return 'abeam';
}

/** panssariarvo jolla osuma ratkaistaan */
function armourFacing(target, firer) {
  const a = arcOf(target, firer);
  if (a === 'F') {
    /* Tau deflector (Fleets s. 450, 468): etupanssari 6 "disabled whenever
       the vessel suffers a prow critical hit (repairable normally)" —
       ilman deflectoria keula on kylkipanssarin arvoinen. */
    const p = target.profile;
    if (p.deflectorFront && typeof target.hasCrit === 'function' && target.hasCrit('prow')) {
      return braceArmour(target, Math.min(p.armour.front, p.armour.side));
    }
    return braceArmour(target, target.profile.armour.front);
  }
  if (a === 'A') return braceArmour(target, target.profile.armour.rear);
  return braceArmour(target, target.profile.armour.side);
}

/** Bracen panssaripudotus (Necron, Fleets s. 402: "A Necron ship on Brace
    for Impact orders is reduced to Armour 4+"). Muilla arvo sellaisenaan. */
function braceArmour(target, value) {
  const cap = target && target.orders === 'brace' && target.rules && target.rules.braceArmour;
  return cap ? Math.min(value, cap) : value;
}

/** Alin panssari (pommittajat osuvat alinta panssaria vastaan, Rulebook s. 83). */
function lowestArmour(target) {
  const a = target.profile.armour;
  return braceArmour(target, Math.min(a.front, a.side, a.rear));
}

/** Gunnery-taulukon perussarake ennen siirtoja (Rulebook s. 62).
    defences = kohde on puolustuslaite tai alus joka liikkui alle 5 cm:
    "Defences ... and ordnance targets are not affected by orientation.
    A ship must move at least 5 cm to not be targeted as defences." */
function baseColumn(orient, escort, defences) {
  if (defences) return 0;
  if (escort) return orient === 'closing' ? 2 : orient === 'away' ? 3 : 4;
  return orient === 'closing' ? 1 : orient === 'away' ? 2 : 3;
}
const ORDNANCE_COLUMN = 4;

/** jana–ympyrä leikkaus (näkölinja blast markerin läpi) */
function segmentHitsCircle(x1, y1, x2, y2, cx, cy, r) {
  const dx = x2 - x1, dy = y2 - y1;
  const fx = x1 - cx, fy = y1 - cy;
  const a = dx * dx + dy * dy;
  if (a < 1e-9) return Math.hypot(fx, fy) <= r;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  let disc = b * b - 4 * a * c;
  if (disc < 0) return false;
  disc = Math.sqrt(disc);
  const t1 = (-b - disc) / (2 * a), t2 = (-b + disc) / (2 * a);
  return (t1 >= 0 && t1 <= 1) || (t2 >= 0 && t2 <= 1);
}

/* ------------------------------------------------------------- MAASTO */
/* Deterministiset kentät. Muodot ovat senttimetreinä; rx/ry ovat ellipsin
   säteitä ja gravity kuun painovoimakentän etäisyys sapluunan reunasta.
   Avoin pöytä pysyy oletuksena, jotta aiemmat testisiemenet eivät muutu. */
const TERRAIN_MODES = {
  open:     { key: 'open',     fi: 'Avoin pöytä' },
  random:   { key: 'random',   fi: 'RNG: Primary Biosphere' },
  training: { key: 'training', fi: 'Harjoitus: asteroidit + kuu' },
  phase1:   { key: 'phase1',   fi: 'Phase 1: täysi maasto' },
  custom:   { key: 'custom',   fi: 'Oma maastogeneraattori' }
};

const TERRAIN_PRESETS = {
  open: [],
  random: [],
  training: [
    { id: 'asteroid-a', type: 'asteroid', name: 'Asteroidikenttä', x: 43, y: 30, rx: 8, ry: 4, angle: -0.12 },
    { id: 'moon-a', type: 'moon', name: 'Kuu', x: 68, y: 31, rx: 2.5, ry: 2.5, angle: 0, gravity: 10 }
  ],
  phase1: [
    { id: 'asteroid-a', type: 'asteroid', name: 'Asteroidikenttä A', x: 24, y: 29, rx: 8, ry: 3.5, angle: 0.16 },
    { id: 'asteroid-b', type: 'asteroid', name: 'Asteroidikenttä B', x: 66, y: 29, rx: 8, ry: 3.5, angle: -0.16 },
    { id: 'gas-a', type: 'gas', name: 'Kaasu-/pölypilvi', x: 45, y: 20.5, rx: 7.5, ry: 3, angle: 0 },
    { id: 'moon-a', type: 'moon', name: 'Kuu', x: 45, y: 39, rx: 2.5, ry: 2.5, angle: 0, gravity: 10 }
  ]
};

/* pöytä ja mitat (cm) — Cruiser Clash, Rulebook s. 128 */
/* Pöytäkoko on muuttuva: kaikki moduulit lukevat samaa oliota, joten
   arvojen vaihto vaikuttaa heti kaikkialle. Oletus on Cruiser Clash. */
const TABLE = { w: 90, h: 60, zone: 15 };
function setTable(w, h, zone) {
  TABLE.w = Math.max(40, Math.min(400, w || TABLE.w));
  TABLE.h = Math.max(40, Math.min(400, h || TABLE.h));
  TABLE.zone = Math.max(5, Math.min(Math.floor(TABLE.h / 2) - 2, zone || TABLE.zone));
  return TABLE;
}
const SIZES = { base: 1.6, blast: 1.4, torp: 1.25, craft: 1.0, nova: 2.5, novaHole: 0.6 };

/** Rulebook v1.10 s. 105, 107 ja 109–113:
    Method 2 + Primary Biosphere. Terrainilla on oma RNG-virta, jotta sen
    sijoitteluyritykset eivät muuta alusten Leadership- tai taisteluheittoja. */
function generatePrimaryTerrain(seed, opts) {
  /* edgeMargin: kuinka lähelle pöydän reunaa kappaleen reuna saa tulla.
     Oletus 0 on sama kuin ennen (kappale saa koskettaa reunaa), joten vanhat
     siemenet tuottavat edelleen saman maaston. */
  const edgeMargin = Math.max(0, Math.min(60,
    (opts && opts.edgeMargin != null) ? (Number(opts.edgeMargin) || 0) : 0));
  const dice = new Dice(((seed >>> 0) ^ 0xA341316C) >>> 0);
  const terrain = [];
  const areas = [];
  let serial = 1, planetPresent = false, skippedMoons = 0;

  // Rulebookin kuva: 1 vasen, 2–3 ylä, 4–5 ala, 6 oikea.
  const sunRoll = dice.d6();
  const sunEdge = sunRoll === 1 ? 'left' : sunRoll <= 3 ? 'top' : sunRoll <= 5 ? 'bottom' : 'right';
  const sunFi = { left: 'vasen', right: 'oikea', top: 'ylä', bottom: 'ala' }[sunEdge];
  const bandAngle = (sunEdge === 'left' || sunEdge === 'right') ? Math.PI / 2 : 0;

  const halfBounds = (t) => {
    const vertical = Math.abs(Math.sin(t.angle || 0)) > 0.7;
    return { x: vertical ? t.ry : t.rx, y: vertical ? t.rx : t.ry };
  };
  const overlaps = (candidate, x, y) => {
    const a = halfBounds(candidate);
    return terrain.some(t => {
      const b = halfBounds(t);
      return Math.abs(x - t.x) < a.x + b.x + 1 && Math.abs(y - t.y) < a.y + b.y + 1;
    });
  };
  const place = (t, area) => {
    const h = halfBounds(t);
    const minX = area.x0 + h.x, maxX = area.x1 - h.x;
    const minY = area.y0 + h.y, maxY = area.y1 - h.y;
    if (minX > maxX || minY > maxY) return false;
    for (let attempt = 0; attempt < 500; attempt++) {
      const x = minX === maxX ? minX : dice.range(minX, maxX);
      const y = minY === maxY ? minY : dice.range(minY, maxY);
      if (!overlaps(t, x, y)) { t.x = x; t.y = y; terrain.push(t); return true; }
    }
    // Deterministinen varmistus tiiviille D3-tulokselle.
    for (let y = minY; y <= maxY + 1e-6; y += 0.5) {
      for (let x = minX; x <= maxX + 1e-6; x += 0.5) {
        if (!overlaps(t, x, y)) { t.x = x; t.y = y; terrain.push(t); return true; }
      }
    }
    return false;
  };

  const makeBand = (type, area, index) => {
    let widthRoll, lengthRoll;
    if (type === 'asteroid') {
      widthRoll = dice.d3(); lengthRoll = dice.d3(); // kumpikin D3×5 cm
    } else {
      widthRoll = dice.d6(); lengthRoll = dice.d6(); // D6×2 cm ja D6×5 cm
    }
    const width = type === 'asteroid' ? widthRoll * 5 : widthRoll * 2;
    const length = lengthRoll * 5;
    const t = {
      id: 'rng-' + type + '-' + serial++, type,
      name: type === 'asteroid' ? 'Asteroidikenttä ' + index : 'Kaasu-/pölypilvi ' + index,
      x: 0, y: 0, rx: length / 2, ry: width / 2, angle: bandAngle,
      generated: true, sizeRolls: { width: widthRoll, length: lengthRoll }
    };
    return place(t, area);
  };

  const makePlanet = (area, generatorRoll) => {
    const sizeRoll = dice.d6();
    const medium = sizeRoll === 6;
    const diameter = medium ? 20 : 10; // tyypillinen sapluuna sääntökirjan kokovälin sisältä
    const planet = {
      id: 'rng-planet-' + serial++, type: 'planet',
      name: medium ? 'Keskikokoinen planeetta' : 'Pieni planeetta',
      x: 0, y: 0, rx: diameter / 2, ry: diameter / 2, angle: 0,
      gravity: medium ? 15 : 10, generated: true,
      sizeClass: medium ? 'medium' : 'small', sizeRoll, generatorRoll
    };
    if (!place(planet, area)) return false;
    planetPresent = true;

    // Vain medium-planeetat saavat tässä generaattorissa kuita: D3−1.
    if (medium) {
      const moonRoll = dice.d3();
      planet.moonRoll = moonRoll;
      for (let i = 0; i < Math.max(0, moonRoll - 1); i++) {
        const distanceRoll = dice.nd6(2), moonDistance = distanceRoll * 10;
        const direction = dice.range(0, Math.PI * 2);
        const moon = {
          id: 'rng-moon-' + serial++, type: 'moon', name: 'Kuu ' + (i + 1),
          x: planet.x + Math.cos(direction) * moonDistance,
          y: planet.y + Math.sin(direction) * moonDistance,
          rx: 2.5, ry: 2.5, angle: 0, gravity: 10, generated: true,
          parentId: planet.id, distanceRoll, direction
        };
        // Puolikokoisella Cruiser Clash -pöydällä 2D6×10 cm voi viedä
        // kuun kokonaan pöydän ulkopuolelle; silloin sillä ei ole pelivaikutusta.
        if (moon.x - moon.rx >= 0 && moon.x + moon.rx <= TABLE.w &&
            moon.y - moon.ry >= 0 && moon.y + moon.ry <= TABLE.h &&
            !overlaps(moon, moon.x, moon.y)) terrain.push(moon);
        else skippedMoons++;
      }
    }
    return true;
  };

  // 90×60 cm pöydälle tulee yksi täysi 60×60 cm alue ja 30×60 cm
  // reunajäännös; kummallekin tehdään Method 2:n alueheitto.
  const boardAreas = [
    { x0: edgeMargin, x1: Math.min(60, TABLE.w), y0: edgeMargin, y1: TABLE.h - edgeMargin },
    { x0: 60, x1: TABLE.w - edgeMargin, y0: edgeMargin, y1: TABLE.h - edgeMargin }
  ].filter(a => a.x1 > a.x0);

  for (let areaIndex = 0; areaIndex < boardAreas.length; areaIndex++) {
    const area = boardAreas[areaIndex];
    const presenceRoll = dice.d6();
    const record = { index: areaIndex + 1, presenceRoll, generatorRolls: [], result: 'empty', count: 0 };
    areas.push(record);
    if (presenceRoll < 4) continue;

    let generatorRoll;
    do {
      generatorRoll = dice.d6();
      record.generatorRolls.push(generatorRoll);
    } while (planetPresent && generatorRoll >= 5); // enintään yksi planeetta

    let type, count = 1;
    if (generatorRoll <= 2) {
      type = 'asteroid';
      count = generatorRoll === 2 ? dice.d3() : 1;
    } else if (generatorRoll <= 4) {
      type = 'gas';
      count = generatorRoll === 4 ? dice.d3() : 1;
    } else type = 'planet';

    record.result = type;
    record.resultFi = { asteroid: 'asteroidikenttä', gas: 'kaasu-/pölypilvi', planet: 'planeetta' }[type];
    record.requestedCount = type === 'planet' ? 1 : count;
    if (type === 'planet') {
      record.count = makePlanet(area, generatorRoll) ? 1 : 0;
    } else {
      for (let i = 0; i < count; i++) if (makeBand(type, area, i + 1)) record.count++;
    }
  }

  return {
    terrain,
    meta: {
      method: 'Method 2', generator: 'Primary Biosphere',
      sunward: { roll: sunRoll, edge: sunEdge, fi: sunFi },
      areas, skippedMoons, rngRolls: dice.rolls
    }
  };
}

/* ==================================================== SKENAARIOT
   Cruiser Clash on projektin alkuperäinen asetelma ja pysyy oletuksena,
   jotta admech-vs-ork -lähtötaso säilyy vertailukelpoisena.
   Fleet Engagement (Rulebook v1.10 s. 142–143) on isojen laivastojen
   skenaario ja se eroaa kolmella ratkaisevalla tavalla:
     1. EI VUORORAJAA — "the game lasts until one fleet disengages or
        is destroyed".
     2. STANDARDI VP — ei vauriopisteitä vaan tuhotut ja crippled-alukset
        pistearvonsa mukaan (s. 122–123).
     3. Muodostelmavalinta ja vuorottelu­sijoittelu. */
const BATTLE_SCENARIOS = {
  cruiserclash: {
    key: 'cruiserclash', name: 'Cruiser Clash', fi: 'Cruiser Clash',
    table: { w: 90, h: 60, zone: 15 },
    maxTurns: 8, vp: 'cruiserclash', setup: 'lanes',
  },
  fleetengagement: {
    key: 'fleetengagement', name: 'Fleet Engagement', fi: 'Fleet Engagement',
    page: 142,
    table: { w: 180, h: 120, zone: 30 },
    /* Kirjassa ei ole vuororajaa. Tämä on VAIN turvaraja ikuista silmukkaa
       vastaan; jos se osuu, se kirjataan approksimaatioksi eikä tulosta
       esitetä ratkaisuna. */
    maxTurns: 20, turnLimitIsSafetyOnly: true,
    vp: 'standard', setup: 'formations',
  },
};

/* Muodostelmat ja niiden ristiintaulukko, Rulebook s. 142.
   Taulussa rivi = OMA valinta, sarake = VASTUSTAJAN valinta. Arvo on lista
   vaihtoehdoista muodossa [kartta, oma rooli]; jos vaihtoehtoja on kaksi,
   molemmat heittävät D6:n ja voittaja valitsee kumpi karttaa käytetään. */
const FE_FORMATIONS = ['sphere', 'wedge', 'cross'];
const FE_FORMATION_FI = { sphere: 'Pallo', wedge: 'Kiila', cross: 'Risti' };
const FE_TABLE = {
  sphere: {
    sphere: [['B', 'white']],
    wedge: [['A', 'grey'], ['C', 'grey']],
    cross: [['A', 'grey'], ['D', 'grey']],
  },
  wedge: {
    sphere: [['A', 'white'], ['C', 'white']],
    wedge: [['D', 'grey'], ['D', 'white']],
    cross: [['B', 'white']],
  },
  cross: {
    sphere: [['A', 'white'], ['D', 'white']],
    wedge: [['B', 'white']],
    cross: [['B', 'white']],
  },
};

/* Sijoittelukartat, Rulebook s. 143. Mitat on luettu kirjan kaavioista ja
   ne summautuvat tasan 180 × 120 cm:iin:
     A  30 + 30 + 60 + 30 + 30 = 180   ja   30 + 60 + 30 = 120
     B  koko leveys, keskijako 45 cm
     C  30 + 30 + 60 + 30 + 30 = 180,  valkoinen 45 cm syvä
     D  45 + 90 + 45 = 180,            valkoinen 30 cm syvä
   `dir` on lähestymiskulma kirjan nuolista. Kirja vaatii vähintään yhden
   aluksen tai laivueen JOKAISEEN divisioonaan. */
const FE_MAPS = {
  A: {
    fi: 'A — pallo saartaa kiilan',
    white: [{ x0: 60, x1: 120, y0: 0, y1: 30, dir: 'down' }],
    grey: [
      { x0: 0, x1: 30, y0: 0, y1: 120, dir: 'upright' },
      { x0: 150, x1: 180, y0: 0, y1: 120, dir: 'upleft' },
      { x0: 30, x1: 150, y0: 90, y1: 120, dir: 'up' },
    ],
  },
  /* Kartta B on pistesymmetrinen (180° kierto pöydän keskipisteen ympäri):
     valkoinen lähestyy oikealle ja harmaa vasemmalle, joten divisioonalistat
     luetaan KUMMALLEKIN takimmaisesta etummaiseen. Indeksi i on silloin
     molemmille sama paikka lähestymissuuntaan nähden, ja sijoittelu joka
     käyttää indeksiä (deploySquadsIntoZones: hive shipit divisiooniin 0 ja
     1) kohtelee molempia puolia samoin. Aiemmin harmaan lista oli samassa
     x-järjestyksessä kuin valkoisen, jolloin valkoisen hivet olivat takana ja
     harmaan edessä (KALIBROINTI_2a K1: tyranidipeilissä 26 % / 64 %). */
  B: {
    fi: 'B — risti, laivastot rinnakkain',
    pointSymmetric: true,           // harmaa = valkoinen kierrettynä 180° (laivueruudukko, engine.js)
    white: [
      { x0: 0, x1: 67.5, y0: 0, y1: 30, dir: 'right' },
      { x0: 67.5, x1: 112.5, y0: 0, y1: 30, dir: 'right' },
      { x0: 112.5, x1: 180, y0: 0, y1: 30, dir: 'right' },
    ],
    grey: [
      { x0: 112.5, x1: 180, y0: 90, y1: 120, dir: 'left' },
      { x0: 67.5, x1: 112.5, y0: 90, y1: 120, dir: 'left' },
      { x0: 0, x1: 67.5, y0: 90, y1: 120, dir: 'left' },
    ],
  },
  C: {
    fi: 'C — pallo molemmilla reunoilla',
    white: [{ x0: 60, x1: 120, y0: 0, y1: 45, dir: 'down' }],
    grey: [
      { x0: 0, x1: 30, y0: 0, y1: 120, dir: 'up' },
      { x0: 150, x1: 180, y0: 0, y1: 120, dir: 'up' },
    ],
  },
  D: {
    fi: 'D — kiila kiilaa vastaan',
    white: [{ x0: 45, x1: 135, y0: 0, y1: 30, dir: 'down' }],
    grey: [
      { x0: 0, x1: 60, y0: 90, y1: 120, dir: 'up' },
      { x0: 60, x1: 120, y0: 90, y1: 120, dir: 'up' },
      { x0: 120, x1: 180, y0: 90, y1: 120, dir: 'up' },
    ],
  },
};

/* Lähestymiskulmat asteina. Kanvaalla y kasvaa alaspäin, joten 90° = alas. */
const FE_DIR_DEG = { down: 90, up: -90, right: 0, left: 180, upright: -45, upleft: -135 };

/* ------------------------------------ GENEROIDUT ALUSPROFIILIT
   js/profiles.generated.js (tools/import_profiles.js, lähde fleet builderin
   bfg_data.json) ladataan ENNEN tätä tiedostoa ja se asettaa vain yhden
   globaalin. Käsin kirjoitettuja profiileja EI korvata: ne ovat
   admech-vs-ork -lähtötason perusta ja niillä on omat avaimensa.
   Generoidut avaimet ovat muotoa faktio_alusnimi. */
const GENERATED_KEYS = [];
if (typeof window !== 'undefined' && window.BFG_GENERATED && window.BFG_GENERATED.profiles) {
  for (const [key, p] of Object.entries(window.BFG_GENERATED.profiles)) {
    if (PROFILES[key]) continue;                 // käsin kirjoitettu voittaa
    PROFILES[key] = p;
    GENERATED_KEYS.push(key);
    if (!FLEET_CATALOG[p.faction]) FLEET_CATALOG[p.faction] = [];
    FLEET_CATALOG[p.faction].push(key);
  }
}

/* Ratkaistut buildit (tools/import_builds.js): tutkimuksen oikeat
   listat. Näillä on omat avaimensa eivätkä ne korvaa mitään. */
const ROSTERS = {};
if (typeof window !== 'undefined' && window.BFG_BUILDS) {
  for (const [key, p] of Object.entries(window.BFG_BUILDS)) {
    if (p.roster) { ROSTERS[key.replace(/^__fleet_/, '')] = p; continue; }
    PROFILES[key] = p;
    /* Ratkaistut buildit näkyviin laivastorakentajaan, jotta samat listat
       voi ajaa selaimessa eikä vain komentoriviltä. */
    if (!FLEET_CATALOG[p.faction]) FLEET_CATALOG[p.faction] = [];
    FLEET_CATALOG[p.faction].unshift(key);
  }
}

/** Faktiot joilla on vähintään yksi alusprofiili. */
function availableFactions() {
  const seen = new Set();
  for (const p of Object.values(PROFILES)) seen.add(p.faction);
  return [...seen].sort((a, b) => factionInfo(a).name.localeCompare(factionInfo(b).name, 'fi'));
}

window.BFG = {
  Dice, makeRng, GUNNERY, gunneryDice, CRITICALS, NECRON_CRITICALS, TYRANID_CRITICALS,
  TYRANID_CATASTROPHIC, CRIT_TABLES,
  BOARDING_RESULTS, boardingResult,
  MECHANICUS_GIFTS, QUEST_SUBPLOTS, EXPERIMENT_IMPROVE, EXPERIMENT_SIDE,
  PROFILES, SIDES, FACTIONS, FACTION_RULES, DEFAULT_FACTION_RULES, DEFAULT_FLEET,
  factionRules, factionInfo, setSideView, sideView, craftActsAsFighter,
  VARIANT_OPTIONS, DEFAULT_VARIANTS, normalizeVariants,
  DOCTRINE_OPTIONS, DEFAULT_DOCTRINE, DOCTRINE_PENDING, V2_DEFAULTS, V3_DEFAULTS, V4_EXTRA, V5_EXTRA, normalizeDoctrine, isDefaultDoctrine,
  availableFactions, GENERATED_KEYS, ROSTERS,
  BATTLE_SCENARIOS, FE_FORMATIONS, FE_FORMATION_FI, FE_TABLE, FE_MAPS, FE_DIR_DEG,
  FLEET_CATALOG, FLEET_PRESETS, CRAFT, ORDERS, HALVES_WEAPONS, NO_NOVA,
  TERRAIN_MODES, TERRAIN_PRESETS, generatePrimaryTerrain, setTable,
  norm, dist, bearing, arcOf, inArc, orientation, armourFacing, braceArmour, lowestArmour,
  baseColumn, ORDNANCE_COLUMN,
  segmentHitsCircle, TABLE, SIZES, TAU, D2R, R2D
};
