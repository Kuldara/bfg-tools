/* ==========================================================================
   engine.js — BFG: Remastered -sääntömoottori (vaihe 1, Cruiser Clash)

   Koko peli on generaattori: Game.play() tuottaa "beatteja", joiden välissä
   käyttöliittymä ehtii piirtää. Sama moottori ajetaan myös headless-tilassa
   (Monte Carlo) yksinkertaisesti tyhjentämällä generaattori silmukassa.
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const { Dice, PROFILES, SIDES, FACTIONS, factionRules, factionInfo, DEFAULT_FLEET,
        setSideView, sideView, craftActsAsFighter, BATTLE_SCENARIOS,
        FE_FORMATIONS, FE_FORMATION_FI, FE_TABLE, FE_MAPS, FE_DIR_DEG,
        CRAFT, ORDERS, CRITICALS, CRIT_TABLES, MECHANICUS_GIFTS,
        QUEST_SUBPLOTS, EXPERIMENT_IMPROVE, EXPERIMENT_SIDE,
        gunneryDice, boardingResult, norm, dist, bearing, arcOf, inArc,
        orientation, armourFacing, braceArmour, lowestArmour, baseColumn, ORDNANCE_COLUMN, segmentHitsCircle,
        normalizeVariants, normalizeDoctrine, isDefaultDoctrine, V2_DEFAULTS, V3_DEFAULTS, V4_EXTRA, V5_EXTRA, DEFAULT_DOCTRINE,
        TERRAIN_MODES, TERRAIN_PRESETS, generatePrimaryTerrain, setTable, TABLE, SIZES, D2R, R2D } = B;

let UID = 1;

/* ====================================================== TILANNEKUVA (skenaario)

   Tilannetyökalun (tilanne.html) tallennusmuoto. Avaimet ovat samat kuin
   moottorin kentät, jotta kierros tila → JSON → tila ei tarvitse
   käännöstaulukkoa. Kaksi poikkeusta, jotka ovat siellä siksi että tiedostoa
   on tarkoitus voida lukea ja muokata käsin:

     - `heading` on JSONissa asteina (0° = oikealle, 90° = alas), ei radiaaneina
     - alusten väliset viittaukset ovat indeksejä `ships`-taulukkoon, ei id:itä

   normalizeScenario() hyväksyy vajaan tilannekuvan ja täydentää puuttuvat
   kentät järkevillä oletuksilla, koska tiedosto kirjoitetaan usein käsin.
   Tuntemattomat alusavaimet pudotetaan pois hiljaisesti — ne olisi muuten
   kaadettava koko lataus.
   ========================================================================== */

const SCENARIO_PHASES = ['move', 'shoot', 'ordnance', 'end'];
const SCENARIO_PHASE_FI = {
  move: 'liikkumisvaihe', shoot: 'ampumavaihe',
  ordnance: 'ordnance-vaihe', end: 'loppuvaihe'
};

const CRIT_BY_KEY = {};
for (const roll of Object.keys(CRITICALS)) CRIT_BY_KEY[CRITICALS[roll].key] = CRITICALS[roll];
/* Faktioiden omat kriittisten taulukot (Necron, Fleets s. 401) — avaimet ovat
   erillisiä (nc_*), joten tilannekuva säilyttää ne kierroksen yli. */
for (const table of Object.values(CRIT_TABLES || {})) {
  for (const roll of Object.keys(table)) CRIT_BY_KEY[table[roll].key] = table[roll];
}

const GIFT_BY_KEY = {};
for (const roll of Object.keys(MECHANICUS_GIFTS)) {
  GIFT_BY_KEY[MECHANICUS_GIFTS[roll].key] = { roll: Number(roll), gift: MECHANICUS_GIFTS[roll] };
}

function normalizeScenario(raw) {
  raw = raw || {};
  const num = (v, def) => Number.isFinite(Number(v)) ? Number(v) : def;
  const side = (v, def) => (v === 'A' || v === 'B') ? v
    : (v === 'admech' ? 'A' : (v === 'ork' ? 'B' : def));   // vanhat tallennukset
  /* Number(null) === 0, joten pelkkä isFinite päästäisi puuttuvan viittauksen
     läpi indeksinä 0 ja kytkisi kaikki alukset ensimmäiseen. */
  const ref = (v) => (v == null || v === '' || !Number.isFinite(Number(v)))
    ? null : Math.trunc(Number(v));

  const t = raw.table || {};
  const table = {
    w: Math.max(30, Math.min(400, num(t.w, 90))),
    h: Math.max(30, Math.min(400, num(t.h, 60))),
    zone: Math.max(0, Math.min(60, num(t.zone, 15)))
  };

  const active = side(raw.active, 'A');
  const sc = {
    name: String(raw.name || 'Nimetön tilanne'),
    notes: String(raw.notes || ''),
    table,
    turn: Math.max(1, Math.round(num(raw.turn, 1))),
    active,
    first: side(raw.first, active),
    phase: SCENARIO_PHASES.indexOf(raw.phase) >= 0 ? raw.phase : 'move',
    terrain: [],
    blast: [],
    ships: [],
    ordnance: []
  };

  for (const r of (Array.isArray(raw.terrain) ? raw.terrain : [])) {
    if (!r || !r.type) continue;
    sc.terrain.push({
      id: String(r.id || ('t' + sc.terrain.length)),
      type: String(r.type),
      name: String(r.name || r.type),
      x: num(r.x, table.w / 2), y: num(r.y, table.h / 2),
      rx: Math.max(0.5, num(r.rx, 5)), ry: Math.max(0.5, num(r.ry, 5)),
      angle: num(r.angle, 0),
      gravity: r.gravity != null ? num(r.gravity, 0) : undefined
    });
  }

  for (const r of (Array.isArray(raw.blast) ? raw.blast : [])) {
    if (!r) continue;
    sc.blast.push({ x: num(r.x, 0), y: num(r.y, 0) });
  }

  for (const r of (Array.isArray(raw.ships) ? raw.ships : [])) {
    if (!r) continue;
    const key = String(r.key || '');
    const p = PROFILES[key];
    if (!p) continue;
    const hulk = !!r.hulk;
    const maxHits = p.hits;
    const crits = (Array.isArray(r.crits) ? r.crits : [])
      .map(c => String(c && c.key ? c.key : c))
      .filter(c => CRIT_BY_KEY[c]);
    let orders = ORDERS[r.orders] ? r.orders : null;
    if (hulk) orders = null;
    sc.ships.push({
      key,
      fleet: side(r.fleet, p.fleet),
      name: r.name ? String(r.name) : null,
      short: r.short ? String(r.short) : null,
      x: Math.max(0, Math.min(table.w, num(r.x, table.w / 2))),
      y: Math.max(0, Math.min(table.h, num(r.y, table.h / 2))),
      heading: norm(num(r.heading, 0) * D2R),
      hits: hulk ? 0 : Math.max(0, Math.min(maxHits, Math.round(num(r.hits, maxHits)))),
      ld: Math.max(1, Math.min(10, Math.round(num(r.ld, p.faction === 'admech' ? 8 : 7)))),
      orders,
      braceLock: !!r.braceLock,
      crits,
      gift: (r.gift && GIFT_BY_KEY[r.gift]) ? r.gift : null,
      torpLoaded: r.torpLoaded !== false,
      bayLoaded: r.bayLoaded !== false,
      hulk,
      dead: !!r.dead,
      blazing: !!r.blazing,
      disengaged: !!r.disengaged,
      damage: {
        A: Math.max(0, Math.round(num(r.damage && (r.damage.A !== undefined ? r.damage.A : r.damage.admech), 0))),
        B: Math.max(0, Math.round(num(r.damage && (r.damage.B !== undefined ? r.damage.B : r.damage.ork), 0)))
      },
      grappledWith: ref(r.grappledWith),
      grappleAttacker: !!r.grappleAttacker,
      // massive claws -ote (Fleets s. 420): pitäjän saaliin indeksi
      clawPrey: ref(r.clawPrey)
    });
  }

  // boarding-viittaukset voivat osoittaa pudotettuun alukseen
  sc.ships.forEach(s => {
    if (s.grappledWith != null && !sc.ships[s.grappledWith]) s.grappledWith = null;
    if (s.grappledWith === sc.ships.indexOf(s)) s.grappledWith = null;
    if (s.clawPrey != null && !sc.ships[s.clawPrey]) s.clawPrey = null;
    if (s.clawPrey === sc.ships.indexOf(s)) s.clawPrey = null;
  });

  for (const r of (Array.isArray(raw.ordnance) ? raw.ordnance : [])) {
    if (!r) continue;
    const ownerRef = ref(r.owner);
    const owner = (ownerRef != null && sc.ships[ownerRef]) ? ownerRef : null;
    const fleet = side(r.fleet, owner != null ? sc.ships[owner].fleet : 'A');
    if (r.kind === 'craft') {
      const craft = (Array.isArray(r.craft) ? r.craft : []).filter(c => CRAFT[c]);
      if (!craft.length) continue;
      sc.ordnance.push({
        kind: 'craft', fleet, owner, craft,
        x: num(r.x, 0), y: num(r.y, 0),
        speed: Math.max(1, num(r.speed, Math.min.apply(null, craft.map(c => CRAFT[c].speed)))),
        target: (ref(r.target) != null && sc.ships[ref(r.target)]) ? ref(r.target) : null,
        intercept: ref(r.intercept),
        mission: r.mission ? String(r.mission) : 'strike',
        // CAP (Rulebook s. 81-82): isäntäalus ja onko markeri jo sen pohjakontaktissa
        host: (ref(r.host) != null && sc.ships[ref(r.host)]) ? ref(r.host) : null,
        capAttached: !!r.capAttached
      });
    } else {
      sc.ordnance.push({
        kind: 'torp', fleet, owner,
        x: num(r.x, 0), y: num(r.y, 0),
        heading: norm(num(r.heading, 0) * D2R),
        speed: Math.max(1, num(r.speed, 30)),
        str: Math.max(1, Math.round(num(r.str, 4))),
        boarding: !!r.boarding,
        // Rulebook s. 78: saako boarding-torpedo kääntyä seuraavassa ordnance-vaiheessa
        turnable: r.turnable !== false
      });
    }
  }

  return sc;
}

/* ======================================================================= SHIP */
class Ship {
  constructor(game, key, fleet, index) {
    const p = PROFILES[key];
    this.g = game;
    this.id = 'S' + (UID++);
    this.profile = p;
    this.key = key;
    this.fleet = fleet;              // PUOLI: 'A' tai 'B'
    this.faction = p.faction;        // ROTU: 'admech' | 'ork' | 'tyranid' | ...
    this.rules = factionRules(p.faction);
    this.points = p.points || 0;     // standardi-VP laskee pistearvoista
    this.crippledWhenLeft = false;   // oliko crippled kun irtautui
    this.index = index;
    this.name = p.name + (p.variant ? ' (' + p.variant + ')' : '');
    this.short = p.short;

    this.hitsMax = p.hits;
    this.hits = p.hits;
    this.shieldsMax = p.shields;
    this.turretsMax = p.turrets;

    this.x = 0; this.y = 0; this.heading = 0;
    this.px = 0; this.py = 0; this.pheading = 0;   // näyttöarvot (tweenaus)

    this.ldBase = 7;
    this.orders = null;
    this.crits = [];              // [{key,...}]
    this.hulk = false;
    this.dead = false;            // poistettu pöydältä
    this.crippledFlagged = false;
    this.destroyedScored = false;
    this.gift = null;             // AdMech
    this.experiment = null;
    this.sacred = false;
    this.torpLoaded = true;
    this.bayLoaded = true;
    this.braceLock = false;       // braceattu -> ei käskyjä seuraavalla omalla vuorolla
    this.grappledWith = null;     // boarding-lukko
    this.grappleAttackerId = null;// alkuperäinen hyökkääjä jatkotaistelussa
    this.boardTarget = null;      // julistettu boarding tälle vuorolle
    this.clawPrey = null;         // massive claws -ote: saalis (Fleets s. 420)
    this.contactAttackSerial = null; // kontaktiaseet kerran vuorossa (s. 419-420)
    this.turretMode = null;       // 'torp' | 'craft' per ordnance phase
    this.teleportUsed = false;
    this.extendedPenalty = false; // Quest: Extended Duty
    this.damageTaken = 0;
    this.hulkDrift = 0;
    this.blazing = false;
    this.disengaged = false;
    this.zeroVP = !!p.zeroVP;
    this.damageCredited = { A: 0, B: 0 };
    this.braceReleaseAfterOwnTurn = 0;
    this.sepulchreLock = false;     // Fleets s. 400: ei erikoiskäskyjä (ei edes Bracea)
    this.sepulchreReleaseAfterOwnTurn = 0;
    this.fleetDefenceTarget = null;
    this.fleetDefenceCommitted = 0;
    this.variableBayCapacity = {};
    this.alternateProwMode = null;
    /* Rulebook s. 62: "A ship must move at least 5 cm to not be targeted as
       defences." Nollataan oman liikevaiheen alussa ja kerätään liikkeestä.
       null = ei tiedossa (pystytys, tuliduelli, tilannekuvan alku) ->
       lasketaan liikkuneeksi. */
    this.movedThisTurn = null;
    /* E5 (Fleets s. 343, 346): Impaler-moduulit ladattuina, pysyvästi
       menetetyt moduulit, Mimic Engines -piilo ensimmäisellä vuorolla ja
       slavetakingilla tältä alukselta kerätyt VP:t. */
    this.impalerLoaded = true;
    this.impalersLost = 0;
    this.mimicHidden = false;
    this.slaveVPTaken = 0;
  }

  /* ------- johdetut arvot ------- */
  /* Fleets s. 391: space hulk ei ole koskaan crippled ("must be gradually eroded"), profiili noCripple. */
  get crippled() { return !this.hulk && !this.profile.noCripple && this.hits <= this.hitsMax / 2; }
  get alive() { return !this.dead && !this.hulk; }

  hasGift(k) { return this.gift && this.gift.key === k; }

  /** Erikoispelastus osumaa kohti.
      Holofieldit (Fleets s. 302-304): 2+ pelastus KAIKKEA muuta vastaan
      paitsi gunnery-taulukon aseita, joita vastaan tulee sarakesiirto.
      Onnistunut pelastus jättää blast markerin.
      Reactive hull (Fleets s. 400): N+ pelastus jokaista osumaa vastaan;
      Brace parantaa sen 2+:aan mutta pudottaa panssarin 4+:aan. */
  /** Holofield (Eldar) tai toimiva shadowfield (Dark Eldar): +1 sarakesiirto
      gunnery-taulukossa ja 2+ pelastus kaikkea muuta vastaan (Fleets s. 302,
      342). Shadowfield lakkaa DE-kriittisellä 10 (s. 344). */
  fieldActive() {
    const d = this.profile.defence;
    if (!d) return false;
    if (d.kind === 'holofields') return true;
    return d.kind === 'shadowfield' && !this.hasCrit('de_shadowfield');
  }

  specialSave() {
    const d = this.profile.defence;
    if (!d) return null;
    /* Shadowfield (Fleets s. 342-343) on sanatarkasti holofieldin kopio:
       "+1 column shift" gunnery-taulukossa, muuta vastaan 2+ pelastus joka
       jättää blast markerin, rammausta ja boardingia vastaan kerran
       yrityksestä, ei blast markereita / räjähdyksiä / ilmiöitä / alueaseita
       vastaan, Nova Cannonin laukausta vastaan kerran, ja Brace päätetään
       ennen pelastusta. Siksi se palautetaan samalla kind-arvolla, jolloin
       kaikki holofieldin poikkeukset (noHolofield, particle whip, Nova)
       koskevat sitä sellaisenaan. DE-kriittinen 10 sammuttaa sen (s. 344). */
    if (d.kind === 'shadowfield') {
      if (this.hasCrit('de_shadowfield')) return null;
      return { kind: 'holofields', need: 2, name: 'shadowfield', blast: true, skipGunnery: true,
               coversHitAndRun: true, coversBoarding: true, perAttempt: true, shadowfield: true };
    }
    /* Holofields: 2+ KAIKKEA vastaan paitsi gunnery-taulukkoa, mukaan lukien
       hit-and-run, boarding ja rammaus (Fleets s. 303-304). */
    if (d.kind === 'holofields') {
      /* perAttempt: "Against ramming and boarding, they save once against
         the ramming or boarding attempt, NOT against any damage suffered if
         this save fails" (Fleets s. 303). */
      return { kind: 'holofields', need: 2, name: 'holofield', blast: true, skipGunnery: true,
               coversHitAndRun: true, coversBoarding: true, perAttempt: true };
    }
    /* Reactive hull: "It does not save against hit and run attacks unless the
       ship is actually braced", eikä se suojaa boarding-vaurioilta lainkaan
       (Fleets s. 402). Bracella pelastus on 2+ ja kattaa myös H&R:n.
       replacesBrace: "This save replaces the Brace for Impact save for all
       intents and purposes" (s. 402) — damage() ja hitAndRun() eivät heitä
       Bracen 4+:aa tämän päälle (A2-L6). */
    if (d.kind === 'save') {
      /* Kraken (Fleets s. 435, A1-L3): "count as always being on Brace for
         Impact special orders when they take damage, receiving a 4+ save
         against each hit sustained, including those sustained when rolling
         a 6 for moving through blast markers". Pelastus on Brace, joten
         todellinen Brace ei paranna sitä (Necronin 2+ on reactive hullin oma
         sääntö, s. 402) eikä se kasaudu Bracen kanssa. Brace ei suojaa
         boarding-vaurioilta (Rulebook s. 66), mutta suojaa hit-and-runin
         kriittiseltä (s. 66). */
      if (d.always) {
        return { kind: 'save', need: d.save, name: d.note || 'Kraken', blast: false, skipGunnery: false,
                 coversHitAndRun: true, coversBoarding: false, coversBlastDamage: true,
                 replacesBrace: true, alwaysBraced: true };
      }
      const braced = this.orders === 'brace';
      const need = braced ? 2 : d.save;
      return { kind: 'save', need, name: d.note || 'reactive hull', blast: false, skipGunnery: false,
               coversHitAndRun: braced, coversBoarding: false,
               coversBlastDamage: false, replacesBrace: true };
    }
    return null;
  }
  hasCrit(k) { return this.crits.some(c => c.key === k); }
  critCount(k) { return this.crits.filter(c => c.key === k).length; }

  /** puolituskerroin: crippled 50 % (tai 75 % Emergency Energy Reserves) */
  crippleFactor() { return this.hasGift('reserves') ? 0.75 : 0.5; }

  /** patterien/lanssien voimakkuus käskyjen ja vaurioiden jälkeen.
      skipOrders: escort-laivueen yhdistetty tuli puolitetaan käskyjen osalta
      vasta summana (Rulebook s. 99), joten jäsenen oma puolitus ohitetaan. */
  reduceWeapon(v, skipOrders) {
    let out = v;
    if (!skipOrders && this.orders && B.HALVES_WEAPONS[this.orders]) {
      const gyro = this.hasGift('gyro') && this.orders !== 'brace';
      out = Math.ceil(out * (gyro ? 0.75 : 0.5));
    }
    if (this.crippled) out = Math.ceil(out * this.crippleFactor());
    if (this.experiment && this.experiment.side.key === 'weak') out = Math.ceil(out * 0.5);
    /* Massive claws -ote (Fleets s. 420): "Both ships may shoot at half
       effectiveness" — koskee kumpaakin osapuolta. */
    if (this.g && this.g.clawGripCount && this.g.clawPartners(this).length) out = Math.ceil(out * 0.5);
    return Math.max(0, out);
  }

  /** ordnance (torpedon strength, laukaistavat laivueet): vain brace + crippled */
  reduceOrdnance(v) {
    let out = v;
    /* Fleets s. 424: crippled bio-ship "may no longer launch ordnance" —
       ei puolta vaan nolla. */
    if (this.crippled && this.rules.crippledCannotLaunch) return 0;
    if (this.orders === 'brace') out = Math.ceil(out * 0.5);
    // Emergency Energy Reserves applies to shields, turrets and weapons,
    // but not to the crippled reduction for ordnance.
    if (this.crippled) out = Math.ceil(out * 0.5);
    return Math.max(0, out);
  }

  turrets() {
    if (this.hulk) return 0;
    /* Sporet eivät putoa crippledissä (Fleets s. 424 "Spore cysts: Full strength"). */
    if (this.rules.spores) return this.sporeCysts();
    let t = this.turretsMax;
    if (this.experiment && this.experiment.side.key === 'turrets') t = Math.max(0, t - 2);
    if (this.crippled) t = Math.ceil(t * this.crippleFactor());
    return Math.max(0, t);
  }

  /** kilpien jäljellä oleva kapasiteetti juuri nyt */
  /** Sporet: sama arvo toimii kilpenä ja turrettina, eikä putoa crippledissä
      (Fleets s. 421-422, s. 424). Blast markerit vähentävät sitä kilpiroolissa
      aivan kuten tavallisia kilpiä. */
  sporeCysts() {
    if (!this.rules.spores) return 0;
    if (this.hulk || this.hasCrit('shields')) return 0;
    /* Tyranidien kriittiset (Fleets s. 423): 2 "Spore cysts injured" — ei
       käytössä ennen korjausta; 10 "Spore cysts ruptured" — pysyvästi. */
    if (this.crits.length && (this.hasCrit('ty_spores') || this.hasCrit('ty_ruptured'))) return 0;
    return Math.max(0, this.profile.spores || 0);
  }

  shields() {
    if (this.hulk || this.hasCrit('shields')) return 0;
    if (this.rules.spores) {
      return Math.max(0, this.sporeCysts() - this.g.blastContactRaw(this));
    }
    let s = this.shieldsMax;
    if (this.experiment && this.experiment.improve.key === 'shield') s += 1;
    if (this.crippled) s = Math.ceil(s * this.crippleFactor());
    // Repulsor Shielding does not prevent Blast Markers reducing shields.
    // Jokainen torjuttu osuma lisää Blast Markerin heti osumaryhmän jälkeen,
    // joten markerit yksin ilmaisevat jäljellä olevan kapasiteetin.
    return Math.max(0, s - this.g.blastContactRaw(this));
  }

  /** Suunta aurinkoreunaan pöydän laidalta. */
  sunBearing() {
    const e = this.g.sunEdge;
    if (e === 'left') return Math.atan2(0, -1);
    if (e === 'right') return Math.atan2(0, 1);
    if (e === 'top') return Math.atan2(-1, 0);
    return Math.atan2(1, 0);
  }

  speed() {
    const v = this.baseSpeed();
    /* Massive claws -ote (Fleets s. 420): "Neither vessel can move if they
       are of the same class or smaller, a larger class vessel may still move
       but only at half rate." Pienempi (tai samankokoinen) osapuoli ei liiku
       itse; suurempi liikkuu puolella nopeudella ja raahaa toisen mukanaan. */
    if (this.g && this.g.clawGripCount) {
      const grip = this.g.gripMobility(this);
      if (grip === 'stuck') return 0;
      if (grip === 'half') return v / 2;
    }
    return v;
  }

  baseSpeed() {
    /* Rok, hulkit, karavaanit, Warsphere (Fleets s. 390, 393, 492, 494): tasan 10 cm, ei hidastu crippledinä
       eikä vaurioista (profiili fixedMove, tools/fleet_lib.js SPECIAL_MOVERS). */
    if (this.profile.fixedMove) return this.profile.fixedMove;
    /* Solar sails, Fleets s. 302: kolme nopeutta sen mukaan missä kaaressa
       aurinkoreuna on. Etukaari = hitain, takakaari = keskimmäinen,
       sivukaaret = nopein. */
    if (this.profile.solarSails && this.profile.speeds) {
      const rel = Math.abs(norm(this.sunBearing() - this.heading)) * R2D;
      const idx = rel <= 45 ? 0 : (rel >= 135 ? 1 : 2);
      let v = this.profile.speeds[idx];
      if (this.crippled) v -= 5;
      if (this.critCount('thrusters') > 0) v -= 10;
      return Math.max(0, v);
    }
    let s = this.profile.speed;
    if (this.hasGift('engines')) s += 5;
    if (this.experiment && this.experiment.improve.key === 'range') { /* ei nopeuteen */ }
    if (this.experiment && this.experiment.side.key === 'slow') s -= 5;
    if (this.crippled) s -= 5;
    s -= 10 * (this.critCount('thrusters') > 0 ? 1 : 0);
    s -= 5 * (this.hasCrit('nc_slow') ? 1 : 0);          // Necron 7: Drive Damaged (Fleets s. 401)
    if (this.crits.length) s -= this.e5SpeedPenalty();   // DE 7 Engines Damaged, leech-torpedot (Fleets s. 344, 347)
    return Math.max(0, s);
  }

  ld() {
    let l = this.ldBase - 3 * this.critCount('bridge');
    return Math.max(1, l);
  }

  /** Kriittisten taulukko: faktion oma (Necron, Fleets s. 401) tai Rulebookin. */
  critTable() {
    return (this.rules.critTable && CRIT_TABLES[this.rules.critTable]) || CRITICALS;
  }

  /** Erikoiskäskyt estetty: Brace edellisellä vuorolla (Rulebook s. 47) tai
      Sepulchren murtama miehistö (Fleets s. 400: "may not use any special
      orders until after the end of their next turn. This includes Brace"). */
  ordersLocked() { return !!(this.braceLock || this.sepulchreLock); }

  /* Tyranid 8 Discharge Vents Wounded: "may not turn until the damage is
     repaired" (Fleets s. 423). */
  canTurn() {
    /* Rok, Stryxis, Warsphere eivät käänny (Fleets s. 393); hulk vain joka toisessa liikevaiheessa (s. 390). */
    if (this.profile.moveMode === 'rok') return false;
    if (this.profile.moveMode === 'hulk' && !this.hulkMayTurn()) return false;
    return !this.hasCrit('engine') && !this.hasCrit('nc_facing') && !this.hasCrit('ty_vents');
  }
  /** Fleets s. 390: "may turn up to 45° and only in every second Movement phase" (kaaviossa ensimmäinen liike
      ei käänny). Tulkinta TULKINNAT T-ORK-1: ei ensimmäisessä liikevaiheessa eikä kahdessa peräkkäisessä. */
  hulkMayTurn() {
    const serial = this.g && this.g.fleetTurnSerial ? this.g.fleetTurnSerial[this.fleet] : 0;
    return serial - (this.hulkTurnSerial || 0) >= 2;
  }
  /** Ork hulkin kriittisten pysyvät aseheikennykset (Fleets s. 391): hulkMods.w[aseen id] = vähennys. */
  hulkReduce(w, v) {
    const m = this.hulkMods && this.hulkMods.w[w.id];
    return m ? Math.max(0, v - m) : v;
  }
  turnDistance() {
    /* Fleets s. 342: "Dark Eldar cruisers have no minimum required movement,
       even before turning" (TULKINNAT T-E5-3: capital shipit). */
    if (this.rules.noMinMove && this.profile.type !== 'Escort') return 0;
    let d = this.profile.type === 'Escort' ? 0 :
      (this.profile.type === 'Battleship' ? 15 : 10);
    if (this.experiment && this.experiment.side.key === 'turndist') d += 5;
    return d;
  }
  maxTurnAngle() {
    let a = this.profile.turn;
    if (this.experiment && this.experiment.improve.key === 'turn') a += 45;
    if (this.crits.length && this.hasCrit('de_fins')) a = Math.min(a, 45);   // DE 6 (Fleets s. 344)
    return a;
  }

  /** E5: nopeusvähennys DE-kriittisistä (Fleets s. 344, 7 Engines Damaged
      −10 cm) ja leech-torpedoista (s. 347: "Only one -10 cm speed penalty
      applies regardless of the number attached"). */
  e5SpeedPenalty() {
    return (this.hasCrit('de_engines') ? 10 : 0) + (this.hasCrit('de_leech') ? 10 : 0);
  }

  /** E5: DE-kriittisten aseestot (Fleets s. 344): 2 kaikki aseet, 3 keula-
      aseet paitsi patterit, 5 patterit. */
  e5WeaponBlocked(w) {
    for (const c of this.crits) {
      const def = CRIT_BY_KEY[c.key];
      if (!def || !def.weaponBlock || typeof def.weaponBlock !== 'string') continue;
      if (def.weaponBlock === 'all') return true;
      if (def.weaponBlock === 'battery' && w.type === 'battery') return true;
      if (def.weaponBlock === 'prowMain' && w.loc === 'prow' && w.type !== 'battery') return true;
    }
    return false;
  }

  /** onko ase käytettävissä (kriittiset vauriot) */
  weaponOk(w) {
    if (this.hulk) return false;
    /* Kriittinen osuu aseeseen, jos sen avain tai taulukon loc on aseen
       sijainti (Rulebook: avain = loc; tyranidit ty_port → loc 'port' jne.,
       Fleets s. 423). */
    if (w.loc && this.crits.length &&
        this.crits.some(c => c.key === w.loc || (CRIT_BY_KEY[c.key] && CRIT_BY_KEY[c.key].loc === w.loc))) return false;
    if (this.crits.length && this.rules.critTable === 'darkeldar' && this.e5WeaponBlocked(w)) return false;
    /* Necron Power Flow Disrupted 4-5 (Fleets s. 401): lightning arc / particle
       whip vaikenevat kaikissa kaarissa. */
    if ((w.lightningArc || w.particleWhip) && this.crits.length) {
      for (const c of this.crits) {
        const def = CRIT_BY_KEY[c.key];
        if (!def || !def.weaponBlock) continue;
        if (w.lightningArc && def.weaponBlock.includes('lightningArc')) return false;
        if (w.particleWhip && def.weaponBlock.includes('particleWhip')) return false;
      }
    }
    return true;
  }

  /** Necron Power Flow Disrupted 2-3 (Fleets s. 401): lightning arc ja particle
      whip eivät ammu vasempaan (port) / oikeaan (starboard) kaareen. */
  weaponArcBlocked(w, hitArc) {
    if (!(w.lightningArc || w.particleWhip) || !this.crits.length) return false;
    for (const c of this.crits) {
      const def = CRIT_BY_KEY[c.key];
      if (def && def.arcBlock && def.arcBlock === hitArc) return true;
    }
    return false;
  }

  weaponRange(w) {
    let r = w.range || 0;
    if (this.experiment && this.experiment.improve.key === 'range' && w.type !== 'bay') r += 15;
    return r;
  }

  label() {
    return this.short + ' “' + this.name + '”';
  }
}

/* ======================================================================= GAME */
class Game {
  constructor(seed, opts) {
    opts = opts || {};
    this.seed = seed >>> 0;
    this.dice = new Dice(this.seed);
    this.headless = !!opts.headless;
    this.maxTurns = opts.maxTurns || 8;
    /* PUOLET. 'A' ja 'B' ovat pelaajat; faktio on erikseen. opts.factions
       kertoo kumpi rotu on kummalla puolella. Vanha kutsutapa, jossa
       avaimina olivat suoraan 'admech' ja 'ork', tunnistetaan ja käännetään,
       jotta vanhat skriptit ja tallennetut tilanteet eivät hajoa. */
    const wantFactions = opts.factions || {};
    this.factionOf = {
      A: wantFactions.A || 'admech',
      B: wantFactions.B || 'ork',
    };
    this.sideOfFaction = (f) => (this.factionOf.A === f ? 'A' : (this.factionOf.B === f ? 'B' : null));
    this.rulesOf = (side) => factionRules(this.factionOf[side]);
    this.info = (side) => factionInfo(this.factionOf[side]);
    /* Peilipelissä molemmilla puolilla on sama faktio; nimet erotetaan
       jälkiliitteellä, jottei lokia voi lukea väärin. */
    this.mirror = this.factionOf.A === this.factionOf.B;
    this.sideName = (side) => this.info(side).name + (this.mirror ? ' ' + side : '');
    this.sideShort = (side) => this.info(side).short + (this.mirror ? ' ' + side : '');
    setSideView(this.factionOf, this.mirror);

    /* KORJAUSLISTA P6: tulkintavariantit. Validoidaan ennen kuin mitään
       arvotaan, jotta kirjoitusvirhe kaatuu heti eikä aja väärää koetta. */
    this.variants = normalizeVariants(opts.variants);
    /* E4 doktriinit (handoff/speksit/E4_doktriinit.md luku 1): validoidaan
       heti kuten variantit. Tekoäly lukee ne vain doctrineOf()-kautta. */
    this.doctrine = this.normalizeDoctrineSpec(opts.doctrine);

    const requestedSkills = opts.skills || {};
    const skill = (value) => Math.max(0, Math.min(100,
      Number.isFinite(Number(value)) ? Math.round(Number(value)) : 100));
    /* Taitotaso puolittain. Vanha { admech, ork } hyväksytään yhä. */
    const skillFor = (side) => {
      const f = this.factionOf[side];
      const v = requestedSkills[side] !== undefined ? requestedSkills[side] : requestedSkills[f];
      return skill(v);
    };
    this.skills = { A: skillFor('A'), B: skillFor('B') };
    /* Skenaariotila (tilanne.html). Valmis pelitilanne annetaan ulkoa: alusten
       sijainnit, vauriot, kriittiset ja käskyt tulevat sellaisenaan eikä
       pystytystä arvota lainkaan. Normaali peli ei käytä tätä haaraa, joten
       Monte Carlon vertailuluvut eivät muutu. Ks. setupFromScenario(). */
    this.scenario = opts.scenario ? normalizeScenario(opts.scenario) : null;

    const requestedFleets = opts.fleets || {};
    /* Laivastolista puolittain. Tuntematon alusavain on VIRHE eikä hiljainen
       pudotus: aiemmin { tyranid: [...], ork: [...] } katosi äänettömästi ja
       peli ajautui 500 p vs 155 p ilman varoitusta. */
    const normalizeFleet = (side) => {
      const faction = this.factionOf[side];
      const raw = Array.isArray(requestedFleets[side]) ? requestedFleets[side]
        : (Array.isArray(requestedFleets[faction]) ? requestedFleets[faction] : null);
      if (!raw) {
        const def = DEFAULT_FLEET[faction];
        if (!def) throw new Error('Faktiolla ' + faction + ' ei ole oletuslaivastoa — anna opts.fleets.' + side);
        return def.ships.slice();
      }
      const bad = raw.filter(key => !PROFILES[key]);
      if (bad.length) throw new Error('Tuntemattomia alusavaimia puolella ' + side + ': ' + bad.join(', '));
      const wrong = raw.filter(key => PROFILES[key].faction !== faction);
      if (wrong.length) {
        throw new Error('Alukset ' + wrong.join(', ') + ' eivät kuulu faktioon ' + faction +
          ' (puoli ' + side + ')');
      }
      const legal = raw.filter(key => key !== 'transport').slice(0, 60);
      if (!legal.length) throw new Error('Puolen ' + side + ' laivastolista on tyhjä');
      return legal;
    };
    this.fleetLists = this.scenario
      ? { A: this.scenario.ships.filter(s => s.fleet === 'A').map(s => s.key),
          B: this.scenario.ships.filter(s => s.fleet === 'B').map(s => s.key) }
      : { A: normalizeFleet('A'), B: normalizeFleet('B') };
    this.fleetPoints = {
      A: this.fleetLists.A.reduce((sum, key) => sum + PROFILES[key].points, 0),
      B: this.fleetLists.B.reduce((sum, key) => sum + PROFILES[key].points, 0)
    };
    /* E3 LAIVUEET (Rulebook s. 95-99, Fleets s. 431; handoff/speksit/R1).
       opts.squadrons = { A: [[i, j, ...], ...], B: ... } — indeksit puolen
       laivastolistaan. Puuttuva puoli (tai false) = jokainen alus on oma
       laivueensa, jolloin käytös on täsmälleen sama kuin ennen laivueita.
       Tilannekuvassa (opts.scenario) laivueita ei ole. */
    this.squadSpec = this.scenario ? { A: [], B: [] }
      : this.normalizeSquadrons(opts.squadrons, requestedFleets);
    /* E3 RE-ROLLIT (Fleets s. 11, s. 430; Rulebook s. 40, 48; R2 luku 7).
       opts.rerolls = { A: n | { n, flagship }, B: ... }; oletus 0. */
    this.rerollSpec = this.normalizeRerolls(opts.rerolls);
    /* Tuliduelli: liike ja asemointi poistetaan kokonaan. Alukset asetetaan
       kiinteälle etäisyydelle valittuun asentoon ja ne ampuvat sääntöjen
       mukaan kunnes toinen puoli kaatuu. Tekoäly ei tee yhtään
       liikepäätöstä, joten tulos mittaa pelkkää asejärjestelmien vaihtoa.
       opts.duel = { range: cm, A: 'bow'|'beam'|'stern', B: sama } */
    this.duel = opts.duel ? {
      range: Math.max(2, Math.min(150, Number(opts.duel.range) || 20)),
      A: opts.duel.A || opts.duel.admech || 'beam',
      B: opts.duel.B || opts.duel.ork || 'bow'
    } : null;

    /* Skenaario. Cruiser Clash on oletus, jotta vanha lähtötaso säilyy.
       Fleet Engagement (Rulebook s. 142-143) tuo oman pöytäkoon, oman
       VP-mallin, muodostelmasijoittelun ja poistaa vuororajan. */
    this.battle = BATTLE_SCENARIOS[opts.scenarioType] || BATTLE_SCENARIOS.cruiserclash;
    if (!opts.maxTurns && this.battle.maxTurns) this.maxTurns = this.battle.maxTurns;

    /* Pöytäkoko. Maastogeneraattori voi antaa oman pöydän (esim. 180 × 120 cm
       6 × 4 jalan matolle); oletus tulee skenaariosta. */
    const wantTable = (this.scenario && this.scenario.table) || opts.table || this.battle.table;
    if (wantTable && wantTable.w && wantTable.h) {
      setTable(wantTable.w, wantTable.h, wantTable.zone);
    } else setTable(90, 60, 15);
    this.tableSize = { w: TABLE.w, h: TABLE.h, zone: TABLE.zone };

    /* Aurinkoreuna. Eldarin solar sails tarvitsee sen aina, myös avoimella
       pöydällä. Oma noppavirta kuten maastolla (ks. 02_ARKKITEHTUURI.md
       invariantti 2), jottei tämä kuluta taistelunoppia eikä siirrä
       lähtötasoa. */
    const sunDice = new Dice((this.seed ^ 0x5f356495) >>> 0);
    const sunRoll = sunDice.d6();
    this.sunEdge = sunRoll === 1 ? 'left' : sunRoll <= 3 ? 'top' : sunRoll <= 5 ? 'bottom' : 'right';

    this.terrainMode = this.duel ? 'open' : (TERRAIN_MODES[opts.terrain] ? opts.terrain : 'open');
    this.terrainGeneration = null;
    if (this.scenario) {
      // skenaarion maasto on jo sijoitettu — sitä ei arvota uudelleen
      this.terrain = this.scenario.terrain.map(t => Object.assign({}, t));
      this.terrainMode = 'custom';
    } else if (!this.duel && Array.isArray(opts.terrainCustom)) {
      // Maastogeneraattorista tuotu valmis kenttä
      this.terrain = opts.terrainCustom.map(t => Object.assign({}, t));
      this.terrainMode = 'custom';
      this.terrainGeneration = opts.terrainMeta || null;
    } else if (this.terrainMode === 'random') {
      const generated = generatePrimaryTerrain(this.seed);
      this.terrain = generated.terrain;
      this.terrainGeneration = generated.meta;
    } else {
      this.terrain = (TERRAIN_PRESETS[this.terrainMode] || []).map(t => ({ ...t }));
    }

    this.ships = [];
    this.blast = [];
    this.ord = [];
    this.fx = [];
    this.logLines = [];
    this.turn = 0;
    this.phaseName = 'Pystytys';
    this.activeFleet = null;
    /* Luotettavuuskirjanpito: jokainen approksimaatio ja puuttuva sääntö joka
       AJON AIKANA laukeaa kirjaa itsensä tähän, ja tulos kertoo ne.
       Approksimaatiot kuuluvat tulokseen, eivät .md-tiedostoon. */
    this.approximations = {};
    this.vp = { A: 0, B: 0 };
    this.damageDealt = { A: 0, B: 0 };
    this.crippledCount = { A: 0, B: 0 };
    this.killCount = { A: 0, B: 0 };
    this.over = false;
    this.result = null;
    this.orderFailed = { A: false, B: false };
    this.atBoundary = null;    // ks. boundary(): vain skenaariotilassa
    this.fleetTurnSerial = { A: 0, B: 0 };
    this.ordnancePhaseSerial = 0;   // kasvaa jokaisen ordnance-vaiheen alussa (torpedojen käännös)
    /* Resilient-koneiden pelastus on kerran per ordnance-vaihe, CAP:issa per
       liikevaihe (Rulebook s. 86) — kasvaa kummankin vaiheen alussa. */
    this.resPhase = 0;
    this.secondMove = false;        // Eldarin toinen liike ordnance-vaiheessa (Fleets s. 303)
    this.pendingCraftCap = { A: null, B: null };   // orkkien "use 'em or lose 'em" (Fleets s. 359)
    /* Massive claws -otteet (Fleets s. 420): pitäjällä on clawPrey. Laskuri
       on pelkkä pikatarkistus (0 = ei otteita), ks. refreshClawGrips(). */
    this.clawGripCount = 0;
    /* E4 doktriinilaskurit (luku 5): pelkkää kirjanpitoa, ei noppia eikä
       lokirivejä — kampanja_worker ja tests/doktriinit.js lukevat ne. */
    const newStats = () => ({ launch: {}, waves: 0, craftMoves: 0, craftParked: 0, minesPlaced: 0,
      mineStrikes: 0, ranIntoOrdnance: 0, ordnanceRunIns: 0, intercepts: 0, capIntercepts: 0,
      ordShots: 0, ordKills: 0, disengageTests: 0, disengaged: 0, fadeOut: 0, disengageFailed: 0,
      shipStrikes: 0, strikeWaves: 0, ramAttempts: 0, boardings: 0, braces: 0,
      launchFighters: 0, launchStrike: 0,
      /* E4b (luku 3.6): kantoalusten laukaisuvuorot (katto ei täynnä),
         torpedosalvot, iskuryhmään (kontaktiasealus) ammutut laukaukset ja
         niistä abeam, synapsikattavuus (yksiköt ja alukset oman liikevaiheen
         alussa) sekä ensimmäinen kontaktihyökkäys ja ensimmäinen ordnance-isku
         vihollisalukseen (vuoro, null = ei tapahtunut). */
      carrierTurns: 0, carrierLaunchTurns: 0, torpSalvos: 0, shotsAtStrike: 0, abeamShots: 0,
      synUnits: 0, synCtrlUnits: 0, synShips: 0, synCtrlShips: 0,
      firstContactTurn: null, firstOrdStrikeTurn: null,
      /* E4b luku 3.6 ehto 4: vihollisen ISKUordnance (muu kuin puhdas
         hävittäjä, tai torpedosalvo) jonka omat hävittäjät poistivat ennen
         iskua — torjunta (strikeKillsF) ja CAP (strikeKillsCap). Pelastuksella
         selvinnyt resilient-markeri ei ole poistunut. */
      strikeKillsF: 0, strikeKillsCap: 0,
      /* CAP:n todella poistamat vihollisen markerit (myös hävittäjät ja
         torpedosalvot); capIntercepts laskee vaihdot, joissa resilient voi
         selvitä. */
      capKills: 0,
      /* Korjauskierros: irtautumisessa epäonnistuneet capital-alukset jotka
         putosivat laivueesta (RB s. 57) ja tahattomat reunan ylitykset
         (alus ajautui pöydältä ilman irtautumispäätöstä, RB s. 56). */
      squadDrops: 0, edgeExits: 0, ordExposedMoves: 0, ordExposedRunIns: 0,
      /* K6: CAP-aallot jotka lähtivät vastustajan ordnance-vaiheessa (RB s. 82). */
      capReleasesOrdnance: 0,
      /* shootOrdnance-mittari: ordnance ammuttiin vaikka aluskohde oli tarjolla. */
      ordShotsChosen: 0 });
    this.dstats = { A: newStats(), B: newStats() };
    this.setup();
  }

  /* ------------------------------------------------------------ apurit */
  log(text, cls) {
    const e = { t: this.turn, p: this.phaseName, f: this.activeFleet, text, cls: cls || '' };
    this.logLines.push(e);
    if (this.logLines.length > 4000) this.logLines.splice(0, 1000);
    return e;
  }
  *say(text, cls) { this.log(text, cls); yield 1; }

  effect(o) { if (!this.headless) { o.life = 1; this.fx.push(o); if (this.fx.length > 200) this.fx.shift(); } }

  of(fleet) { return this.ships.filter(s => s.fleet === fleet); }
  aliveOf(fleet) { return this.ships.filter(s => s.fleet === fleet && s.alive); }
  enemiesOf(ship) {
    /* Mimic Engines (Fleets s. 343, E5): yli 30 cm:n päähän jäänyttä DE-alusta
       ei voi kohdistaa ensimmäisellä vuorolla ennen kuin se paljastuu. */
    if (this.mimicActive) return this.ships.filter(s => s.fleet !== ship.fleet && s.alive && !this.mimicHiddenFrom(s, ship.fleet));
    return this.ships.filter(s => s.fleet !== ship.fleet && s.alive);
  }
  other(side) { return side === 'A' ? 'B' : 'A'; }

  /** Kirjaa laukeavan approksimaation. `why` näkyy tuloksessa sellaisenaan. */
  approx(key, why) {
    const a = this.approximations[key] || (this.approximations[key] = { n: 0, why });
    a.n++;
  }
  /** opts.doctrine = { A: Doctrine, B: Doctrine } (E4 luku 1). Puuttuva puoli
      = oletusdoktriini. Avaimina vain 'A' ja 'B' — tuntematon avain tai arvo
      on virhe (rules.js normalizeDoctrine). */
  normalizeDoctrineSpec(raw) {
    if (raw == null) return { A: normalizeDoctrine(null), B: normalizeDoctrine(null) };
    if (typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('opts.doctrine pitää olla { A: {...}, B: {...} }, saatiin ' + JSON.stringify(raw));
    }
    for (const k of Object.keys(raw)) {
      if (k !== 'A' && k !== 'B') {
        throw new Error('Tuntematon puoli opts.doctrine.' + k + ' (sallitut: A, B)');
      }
    }
    const out = { A: normalizeDoctrine(raw.A, 'opts.doctrine.A'), B: normalizeDoctrine(raw.B, 'opts.doctrine.B') };
    /* Preset täyttää vain kentät, joita kutsuja ei antanut itse. Eksplisiittinen arvo voittaa,
       myös kun se on oletusarvo (pelaa.html 18.10.2026: ihmisen { preset: 'v3', disengage: 'never' }
       ylikirjoittui aiemmin v3:n 'auto'-arvolla, koska 'never' on oletus). Yksikään tallennettu
       koe ei yhdistä presetiä eksplisiittiseen oletusarvoon, joten tulokset eivät muutu. */
    const given = (side, k) => !!(raw[side] && typeof raw[side] === 'object' && Object.prototype.hasOwnProperty.call(raw[side], k));
    /* E4b: preset 'hive' on tyranidien pelitapa (luku 3) — roolit, synapsi ja
       vaisto. Muulla faktiolla se olisi hiljaa autopilotti, joten virhe. */
    /* AI v2 (T-K-2): preset 'v2' -> faktion oletukset kentille jotka ovat 'auto'; tyranidit -> 'hive'. */
    for (const side of ['A', 'B']) {
      if (out[side].preset !== 'v2') continue;
      if (factionRules(this.factionOf[side]).instinctive) { out[side].preset = 'hive'; continue; }
      const d = Object.assign({}, V2_DEFAULTS._all, V2_DEFAULTS[this.factionOf[side]] || {});
      for (const k of Object.keys(d)) if (out[side][k] === DEFAULT_DOCTRINE[k] && !given(side, k)) out[side][k] = d[k];
    }
    /* AI v3 (AI-turnaus, handoff/12): preset 'v3' -> lopullisen mestarin asetukset 'auto'-kentille; tyranidit -> 'hive'
       + turnauksen kytkimet (V3_DEFAULTS._hive). */
    /* Preset 'v4' (18.10.2026) = 'v3' + V4_EXTRA (edgeSafe); 'v5' (19.10.2026) = 'v3' + V5_EXTRA (edgeSafe 'strict'). */
    for (const side of ['A', 'B']) {
      if (out[side].preset !== 'v3' && out[side].preset !== 'v4' && out[side].preset !== 'v5') continue;
      const inst = factionRules(this.factionOf[side]).instinctive;
      const d = inst ? Object.assign({}, V3_DEFAULTS._hive)
        : Object.assign({}, V3_DEFAULTS._all, V3_DEFAULTS[this.factionOf[side]] || {});
      if (out[side].preset === 'v4') Object.assign(d, V4_EXTRA);
      if (out[side].preset === 'v5') Object.assign(d, V5_EXTRA);
      if (inst) out[side].preset = 'hive';
      for (const k of Object.keys(d)) if (out[side][k] === DEFAULT_DOCTRINE[k] && !given(side, k)) out[side][k] = d[k];
    }
    for (const side of ['A', 'B']) {
      if (out[side].preset === 'hive' && !factionRules(this.factionOf[side]).instinctive) {
        throw new Error('opts.doctrine.' + side + '.preset = "hive" vaatii tyranidit (Instinctive Behaviour, ' +
          'Fleets s. 416-417); puolen ' + side + ' faktio on ' + this.factionOf[side]);
      }
      /* E4c: hiveStrike only changes the 'hive' preset; elsewhere it would be
         silently ignored, so a non-default value without the preset is an error. */
      if (out[side].hiveStrike !== 'aggressive' && out[side].preset !== 'hive') {
        throw new Error('opts.doctrine.' + side + '.hiveStrike = ' + JSON.stringify(out[side].hiveStrike) +
          ' requires preset "hive" (E4c)');
      }
    }
    return out;
  }
  /** Doktriinin ainoa lukupiste (E4): tekoäly ei lue opts:ia suoraan. */
  doctrineOf(side) { return this.doctrine[side]; }
  /** Onko puolen doktriini oletus (= käytös kuin ennen doktriinikerrosta)? */
  doctrineIsDefault(side) { return isDefaultDoctrine(this.doctrine[side]); }
  skill(fleet) { return this.skills[fleet] == null ? 100 : this.skills[fleet]; }
  skillError(fleet) { return (100 - this.skill(fleet)) / 100; }

  /* ================================================== LAIVUEET (E3)
     Rulebook s. 95-99 ja Fleets s. 431. Jokaisella aluksella on `squad`;
     laivueeton alus on oman yhden aluksen laivueensa (`implicit`), jolloin
     kaikki laivuekoodi palautuu entiseen käytökseen. */

  /** opts.squadrons-validointi. Virheellinen syöte on VIRHE, ei hiljainen
      pudotus (kuten tuntematon alusavain normalizeFleetissä). */
  normalizeSquadrons(raw, requestedFleets) {
    const out = { A: [], B: [] };
    if (raw == null || raw === false) return out;
    if (typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('opts.squadrons pitää olla { A: [[...]], B: [[...]] }, saatiin ' + JSON.stringify(raw));
    }
    for (const key of Object.keys(raw)) {
      if (key !== 'A' && key !== 'B') throw new Error('opts.squadrons: tuntematon puoli ' + key + ' (sallitut A, B)');
    }
    for (const side of SIDES) {
      const groups = raw[side];
      if (groups == null || groups === false) continue;
      if (!Array.isArray(groups)) throw new Error('opts.squadrons.' + side + ' ei ole taulukko');
      const list = this.fleetLists[side];
      const req = requestedFleets && (requestedFleets[side] || requestedFleets[this.factionOf[side]]);
      if (Array.isArray(req) && (req.includes('transport') || req.length > 60)) {
        throw new Error('opts.squadrons.' + side + ': indeksit siirtyisivät (transport tai yli 60 alusta)');
      }
      const fr = factionRules(this.factionOf[side]);
      const seen = new Set();
      for (const grp of groups) {
        if (!Array.isArray(grp) || !grp.length) throw new Error('opts.squadrons.' + side + ': laivue ei ole epätyhjä taulukko');
        for (const i of grp) {
          if (!Number.isInteger(i) || i < 0 || i >= list.length) {
            throw new Error('opts.squadrons.' + side + ': indeksi ' + i + ' ulkopuolella (0..' + (list.length - 1) + ')');
          }
          if (seen.has(i)) throw new Error('opts.squadrons.' + side + ': indeksi ' + i + ' kahdessa laivueessa');
          seen.add(i);
        }
        if (grp.length < 2) continue;                       // yhden aluksen laivue = yksittäinen
        const escorts = grp.map(i => PROFILES[list[i]].type === 'Escort');
        /* Rulebook s. 95: "The ships in a squadron can be of different
           classes as long as they are all of the same type." */
        if (escorts.some(e => e !== escorts[0])) {
          throw new Error('opts.squadrons.' + side + ': laivueessa sekä escortteja että capital shipejä ' + JSON.stringify(grp));
        }
        if (escorts[0]) {
          if (grp.length > fr.maxEscortSquadron) {
            throw new Error('opts.squadrons.' + side + ': escort-laivueessa ' + grp.length + ' alusta, raja ' +
              fr.maxEscortSquadron + ' (Rulebook s. 95, Fleets s. 370, 431)');
          }
        } else {
          if (fr.noCapitalSquadrons) {
            throw new Error('opts.squadrons.' + side + ': faktion ' + this.factionOf[side] +
              ' capital shipit ovat yksilöitä (Fleets s. 431)');
          }
          if (grp.length > (fr.maxCapitalSquadron || 4)) {
            throw new Error('opts.squadrons.' + side + ': capital-laivueessa ' + grp.length + ' alusta (Fleets s. 13)');
          }
        }
        out[side].push(grp.slice());
      }
    }
    return out;
  }

  /** opts.rerolls = { A: n | { n, flagship }, B: ... }. flagship = indeksi
      puolen laivastolistaan; puuttuessa lippulaiva on ensimmäinen alus jolla
      on profile.commander, muuten uusinnat ovat laivastotasoisia (Hive Mind
      Influence, Necronien "Mind of the Machine"). */
  normalizeRerolls(raw) {
    const out = { A: { n: 0, flagship: undefined }, B: { n: 0, flagship: undefined } };
    if (raw == null || raw === false) return out;
    if (typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('opts.rerolls pitää olla { A: n, B: n }, saatiin ' + JSON.stringify(raw));
    }
    for (const key of Object.keys(raw)) {
      if (key !== 'A' && key !== 'B') throw new Error('opts.rerolls: tuntematon puoli ' + key + ' (sallitut A, B)');
      let v = raw[key];
      if (v == null || v === false) continue;
      if (typeof v === 'number') v = { n: v };
      if (typeof v !== 'object' || !Number.isInteger(v.n) || v.n < 0 || v.n > 10) {
        throw new Error('opts.rerolls.' + key + ': määrä pitää olla kokonaisluku 0..10, saatiin ' + JSON.stringify(raw[key]));
      }
      if (v.flagship != null && (!Number.isInteger(v.flagship) || v.flagship < 0 ||
          v.flagship >= this.fleetLists[key].length)) {
        throw new Error('opts.rerolls.' + key + '.flagship ulkopuolella: ' + v.flagship);
      }
      out[key] = { n: v.n, flagship: v.flagship };
    }
    return out;
  }

  /** Luo laivueet aluslistasta (setup). Escort-laivue heittää Leadershipin
      kerran ja jakaa sen (Rulebook s. 45): noppa heitetään edelleen jokaiselle
      alukselle (noppavirta ei riipu laivuejaosta), mutta laivueen jäsenet
      ottavat ensimmäisen jäsenen tuloksen. */
  buildSquads() {
    this.squads = [];
    let n = 0;
    for (const side of SIDES) {
      const sideShips = this.ships.filter(s => s.fleet === side).slice(0, this.fleetLists[side].length);
      const taken = new Set();
      for (const grp of (this.squadSpec ? this.squadSpec[side] : [])) {
        const members = grp.map(i => sideShips[i]).filter(Boolean);
        if (members.length < 2) continue;
        const sq = { id: 'Q' + (++n), side, implicit: false,
          kind: members[0].profile.type === 'Escort' ? 'escort' : 'capital',
          members, startCount: members.length,
          points: members.reduce((k, s) => k + (s.points || 0), 0),
          aafExtra: null, aafSerial: -1, crippledWhenLeft: null, vpApproxNoted: false };
        for (const s of members) { s.squad = sq; taken.add(s.id); }
        this.squads.push(sq);
      }
      for (const s of this.ships.filter(x => x.fleet === side)) {
        if (taken.has(s.id)) continue;
        const sq = { id: 'Q' + (++n), side, implicit: true,
          kind: s.profile.type === 'Escort' ? 'escort' : 'capital',
          members: [s], startCount: 1, points: s.points || 0,
          aafExtra: null, aafSerial: -1, crippledWhenLeft: null, vpApproxNoted: false };
        s.squad = sq;
        this.squads.push(sq);
      }
    }
  }

  /** Onko alus monialuksisen laivueen jäsen. */
  inSquad(ship) { return !!(ship.squad && ship.squad.members.length > 1); }

  /** Laivueen elossa olevien jäsenten yhtenäiset osat: ketju jonka lenkit
      ovat enintään 15 cm (Rulebook s. 96; mitataan keskipisteistä, R1 E6). */
  squadParts(squad) {
    const alive = squad.members.filter(s => s.alive);
    const parts = [];
    const used = new Set();
    for (const s of alive) {
      if (used.has(s.id)) continue;
      const part = [s]; used.add(s.id);
      for (let i = 0; i < part.length; i++) {
        for (const o of alive) {
          if (used.has(o.id)) continue;
          if (dist(part[i], o) <= 15 + 1e-9) { used.add(o.id); part.push(o); }
        }
      }
      part.sort((a, b) => squad.members.indexOf(a) - squad.members.indexOf(b));
      parts.push(part);
    }
    return parts;
  }

  /** Muodostelmassa oleva osa (Rulebook s. 96): suurin yhtenäinen osa;
      tasapelissä se jossa on listan ensimmäinen jäsen. Muut jäsenet ovat
      "out of formation" eivätkä kuulu laivueeseen ennen kuin palaavat. */
  formationOf(squad) {
    const parts = this.squadParts(squad);
    if (!parts.length) return [];
    let best = parts[0];
    for (const p of parts) if (p.length > best.length) best = p;
    return best;
  }

  /** Aluksen komentoyksikkö: muodostelmassa olevan laivueen jäsenet, tai
      pelkkä alus (yksittäinen tai muodostelman ulkopuolella). */
  unitOf(ship) {
    if (!this.inSquad(ship)) return [ship];
    const f = this.formationOf(ship.squad);
    return f.includes(ship) && f.length > 1 ? f : [ship];
  }

  /** Puolen komentoyksiköt aluslistan järjestyksessä. */
  unitsOf(fleet) {
    const seen = new Set();
    const units = [];
    for (const s of this.aliveOf(fleet)) {
      if (seen.has(s.id)) continue;
      const members = this.unitOf(s);
      for (const m of members) seen.add(m.id);
      units.push({ members, squad: members.length > 1 ? s.squad : null, failedBy: new Set(), controlled: false });
    }
    return units;
  }

  /** Command checkin Leadership laivueelle (Rulebook s. 95): escort-laivueella
      yksi arvo, capital-laivueella korkein elossa oleva. */
  unitLd(members) {
    if (members.length === 1) return members[0].ld();
    return Math.max(...members.map(s => s.ld()));
  }

  /** "Under fire" koskee koko laivuetta, vaikka vain osalla jäsenistä on
      blast marker kontaktissa (Rulebook s. 95). */
  unitBlastPenalty(members) {
    return members.some(s => this.blastLdPenalty(s) > 0) ? 1 : 0;
  }

  /* ================================================== RE-ROLLIT (E3)
     Fleets s. 11: "Each of these re-rolls can only be used once per game and
     allows you to re-roll a failed Command check or Leadership test for a
     ship or squadron in their fleet." Rulebook s. 40: toinen tulos jää
     voimaan; "No single Special Order or other leadership test can be
     re-rolled more than once, regardless of the source of the re-roll." */

  setupRerolls() {
    this.rerolls = {};
    for (const side of SIDES) {
      const spec = this.rerollSpec ? this.rerollSpec[side] : { n: 0 };
      const sideShips = this.ships.filter(s => s.fleet === side);
      let flagship = null;
      if (spec.flagship != null) flagship = sideShips[spec.flagship] || null;
      else flagship = sideShips.find(s => s.profile.commander) || null;
      this.rerolls[side] = { left: spec.n || 0, start: spec.n || 0, used: 0, flagship };
    }
  }

  /** Voiko puoli käyttää re-rollin nyt. Komentajan uusinnat menetetään, jos
      lippulaiva saa Bridge Smashed -kriittisen (Fleets s. 11, Rulebook s. 67)
      tai ei ole enää taistelussa (Rulebook s. 147, TULKINNAT). */
  rerollAvailable(side) {
    const rr = this.rerolls && this.rerolls[side];
    if (!rr || rr.left <= 0) return false;
    const f = rr.flagship;
    if (f && (!f.alive || f.hasCrit('bridge'))) return false;
    return true;
  }

  /** Yleinen Leadership-testi re-roll-mahdollisuudella. Palauttaa
      { roll, pass, rerolled, first }. Oletusheitto on 2D6 (this.d66());
      `roller` korvaa sen (esim. rammauksen 3D6). `noReroll` = testin ainoa
      uusinta on jo käytetty (escortin ilmainen asteroidiuusinta, s. 40). */
  *ldTest(ship, o) {
    const roll1 = o.roller || (() => this.d66());
    let roll = roll1();
    let pass = roll <= o.ld;
    const first = roll;
    let rerolled = false;
    if (!pass && !o.noReroll && this.rerollAvailable(ship.fleet) &&
        window.BFGAI && window.BFGAI.wantsReroll &&
        window.BFGAI.wantsReroll(this, ship, o.kind, { roll, ld: o.ld, unit: o.unit, info: o.info })) {
      const rr = this.rerolls[ship.fleet];
      rr.left--; rr.used++;
      roll = roll1();
      pass = roll <= o.ld;
      rerolled = true;
      yield* this.say('🎲 ' + (o.label || ship.short) + ': ' + first + ' > ' + o.ld + ' — ' +
        (ship.rules.instinctive ? 'Hive Mind Influence' : 'komentajan') + ' re-roll → ' + roll +
        (pass ? ' ✔' : ' ✘') + ' (jäljellä ' + rr.left + ', Fleets s. 11).', ship.fleet);
    }
    return { roll, pass, rerolled, first };
  }

  /** Cruiser Clash scores current enemy state: credited damage plus either
      crippled (+1) or destroyed (+3), never both. */
  recalculateVP() {
    if (this.battle.vp === 'standard') return this.recalculateStandardVP();
    return this.recalculateCruiserClashVP();
  }

  /** Cruiser Clashin oma laskenta: 1 p per vauriopiste, +1 crippled, +3 tuhottu.
      EI standardi-VP. Tämä on projektin alkuperäinen malli. */
  recalculateCruiserClashVP() {
    this.vp = { A: 0, B: 0 };
    this.damageDealt = { A: 0, B: 0 };
    this.crippledCount = { A: 0, B: 0 };
    this.killCount = { A: 0, B: 0 };
    for (const s of this.ships) {
      if (s.zeroVP) continue;
      const scorer = this.other(s.fleet);
      const damage = s.damageCredited[scorer] || 0;
      this.damageDealt[scorer] += damage;
      this.vp[scorer] += damage;
      if (s.hulk || (s.dead && !s.disengaged)) {
        this.killCount[scorer]++;
        this.vp[scorer] += 3;
      } else if (!s.disengaged && s.hits > 0 && s.crippled) {
        this.crippledCount[scorer]++;
        this.vp[scorer] += 1;
      }
    }
  }

  /** Standardi-VP, Rulebook v1.10 s. 122-123.
        tuhottu alus                  = pistearvo
        crippled capital              = 25 % (ylöspäin)
        irtautunut                    = 25 % jos oli crippled, muuten 10 %
        kentän pitäminen              = 50 % jokaisesta hylystä, omasta ja vieraasta

      ESCORT-LAIVUEET (E3, A2-L22): "Each destroyed escort earns its value in
      victory points provided the entire escort squadron is destroyed"
      (s. 123). Irtautunut escort-laivue on 10 % koko laivueen arvosta, 25 %
      jos se oli crippled eli menettänyt puolet aluksistaan pyöristäen ylös
      (s. 123; s. 57 sanoo alas — TULKINNAT T-E3-4). Osittain tuhottu
      laivue pöydällä ei anna mitään. Jos puolelle ei ole annettu laivuejakoa
      lainkaan, jokainen escort on oma laivueensa ja se kirjataan
      approksimaatioksi (escort_implicit_squadron). */
  recalculateStandardVP() {
    this.vp = { A: 0, B: 0 };
    this.damageDealt = { A: 0, B: 0 };
    this.crippledCount = { A: 0, B: 0 };
    this.killCount = { A: 0, B: 0 };
    const up = n => Math.ceil(n - 1e-9);
    const doneSquads = new Set();
    for (const s of this.ships) {
      if (s.zeroVP) continue;
      const scorer = this.other(s.fleet);
      this.damageDealt[scorer] += s.damageCredited[scorer] || 0;
      const pts = s.points || 0;
      if (s.profile.type === 'Escort' && this.inSquad(s)) {
        if (s.hulk || (s.dead && !s.disengaged)) this.killCount[scorer]++;
        const sq = s.squad;
        if (doneSquads.has(sq)) continue;
        doneSquads.add(sq);
        this.vp[scorer] += this.escortSquadVP(sq);
        continue;
      }
      if (s.profile.type === 'Escort' && (s.dead || s.hulk) && !s.disengaged &&
          this.squadSpec && !this.squadSpec[s.fleet].length && !s.squad.vpApproxNoted) {
        s.squad.vpApproxNoted = true;
        this.approx('escort_implicit_squadron',
          'puolelle ei annettu laivuejakoa (opts.squadrons), joten tuhottu escort lasketaan omaksi ' +
          'laivueekseen ja antaa pisteensä heti (Rulebook s. 123: vasta kun koko laivue on tuhottu)');
      }
      if (s.rules.necronVP) {
        /* Fleets s. 402: Necron-tappiot lasketaan omilla kertoimillaan —
           irtautunut vahingoittumaton capital 10 %, vahingoittunut capital tai
           raider 25 %, crippled capital 50 %, tuhottu ilman hylkyä 200 %,
           tuhottu hylyksi 300 %. Raiderin tuho ja crippled-raider normaalisti. */
        const capital = s.profile.type !== 'Escort';
        let f = null;
        if (s.disengaged) f = (capital && s.damageTaken === 0) ? 0.10 : 0.25;
        else if (capital && s.hulk && !s.dead) f = 3.0;
        else if (capital && (s.dead || s.hulk)) f = 2.0;
        else if (capital && s.hits > 0 && s.crippled) f = 0.5;
        if (f != null) {
          if (s.hulk || (s.dead && !s.disengaged)) this.killCount[scorer]++;
          else if (!s.disengaged) this.crippledCount[scorer]++;
          this.vp[scorer] += up(pts * f);
          continue;
        }
      }
      if (s.disengaged) {
        this.vp[scorer] += up(pts * (s.crippledWhenLeft ? 0.25 : 0.10));
      } else if (s.hulk || s.dead) {
        this.killCount[scorer]++;
        this.vp[scorer] += pts;
      } else if (s.hits > 0 && s.crippled && s.profile.type !== 'Escort') {
        /* Crippled escort ei anna mitään (s. 123: vain capital ship). */
        this.crippledCount[scorer]++;
        this.vp[scorer] += up(pts * 0.25);
      }
    }
    /* Dark Eldar slavetaking (Fleets s. 343, E5): +10 / +30 VP per isku. */
    if (this.slaveVP) for (const side of SIDES) this.vp[side] += this.slaveVP[side] || 0;
    /* Kentän pitäminen: kaikki vihollisalukset tuhottu tai irtautunut ja
       itsellä vähintään yksi toimiva alus pöydällä. */
    for (const side of SIDES) {
      const foe = this.other(side);
      if (this.aliveOf(side).length && !this.aliveOf(foe).length) {
        /* Rulebook s. 123: "half of the points value of each hulk on the table" —
           räjähtänyt (dead + hulk) tai pöydältä ajautunut hylky ei ole pöydällä
           (sääntöauditointi R-10, handoff/11). */
        for (const s of this.ships) if (s.hulk && !s.dead) this.vp[side] += up((s.points || 0) * 0.5);
        this.heldField = side;
      }
    }
  }

  /** Monialuksisen escort-laivueen VP (Rulebook s. 57, 123). Necronin
      raider-laivue irtautuneena 25 % (Fleets s. 402). */
  escortSquadVP(sq) {
    const up = n => Math.ceil(n - 1e-9);
    const P = sq.members.reduce((n, m) => n + (m.zeroVP ? 0 : (m.points || 0)), 0);
    if (sq.members.some(m => m.alive)) return 0;                 // osittainen kaato ei anna mitään
    if (!sq.members.some(m => m.disengaged)) return P;           // koko laivue tuhottu
    const crippled = sq.crippledWhenLeft != null ? sq.crippledWhenLeft
      : sq.members.filter(m => m.hulk || (m.dead && !m.disengaged)).length >= Math.ceil(sq.startCount / 2);
    const f = sq.members[0].rules.necronVP ? 0.25 : (crippled ? 0.25 : 0.10);
    return up(P * f);
  }

  /** Laivueen jäsen poistui pöydältä (Rulebook s. 57, 123): crippled-tila
      kirjataan laivueelle ensimmäisen lähtijän hetkellä. Pakotettua koko
      laivueen irtautumista (s. 57, 96) ei mallinneta. */
  noteSquadLeft(ship) {
    if (!this.inSquad(ship)) return;
    const sq = ship.squad;
    if (sq.crippledWhenLeft == null) {
      const lost = sq.members.filter(m => m.hulk || (m.dead && !m.disengaged)).length;
      sq.crippledWhenLeft = lost >= Math.ceil(sq.startCount / 2);
    }
    if (sq.kind === 'escort' && sq.members.some(m => m.alive) && this.doctrine[ship.fleet].disengage === 'auto') {
      /* Rulebook s. 57: "If any single ship in an escort squadron disengages,
         the whole escort squadron must then immediately and in subsequent
         turns attempt to disengage" (E4 disengage 'auto'). */
      sq.mustDisengage = true;
    } else if (sq.kind === 'escort' && sq.members.some(m => m.alive)) {
      this.approx('squad_forced_disengage_missing',
        'escort-laivueen jäsen irtautui; kirjan mukaan koko laivueen pitäisi heti yrittää irtautua ' +
        '(Rulebook s. 57, 96) — malli ei pakota muita');
    }
  }

  d6() { return this.dice.d6(); }
  d3() { return this.dice.d3(); }
  d66() { return this.dice.d66(); }

  /** Command checkin / Bracen −1 "under fire" (Rulebook s. 48). Necronit ovat
      immuuneja blast markerien Leadership-vaikutuksille (Fleets s. 402). */
  blastLdPenalty(ship) {
    if (ship.rules.blastImmune) return 0;
    /* Improved Logic Engines (Rulebook s. 158; Fleets s. 453 Kor'O'Mesmen
       lippulaiva): "does not suffer -1 Leadership for being in contact with
       Blast Markers". Korjauksen puolitus (blastContact) säilyy. */
    if (ship.profile && ship.profile.ignoreBlastLd) return 0;
    return this.blastContact(ship) > 0 ? 1 : 0;
  }

  /** Pysyvä Leadership-pudotus (Necron-kriittiset s. 401, Sepulchre s. 400).
      Kirjataan suoraan perusarvoon, jotta tilannekuva säilyttää sen. Alus
      jolla ei ole omaa Ld:tä (tyranidin drone, ldBase 0) ei muutu. */
  reduceLd(ship, n) {
    if (!(ship.ldBase > 0) || !(n > 0)) return;
    ship.ldBase = Math.max(1, ship.ldBase - n);
  }

  /** montako blast markeria koskettaa aluksen jalustaa */
  blastContact(ship) {
    if (ship.hasGift('repulsor') && !ship.hasCrit('shields')) return 0;
    return this.blastContactRaw(ship);
  }
  blastContactRaw(ship, markers) {
    let n = 0;
    for (const b of (markers || this.blast)) if (dist(b, ship) < SIZES.base + SIZES.blast) n++;
    // Kaasu-/pölypilvi vastaa yhtä Blast Markeria kaikissa suhteissa.
    for (const t of this.terrain) if (t.type === 'gas' && this.terrainContains(t, ship, SIZES.base)) n++;
    return n;
  }

  /** kulkeeko tuliyhteys blast markerin läpi */
  losBlocked(a, bpt, markers) {
    for (const bm of (markers || this.blast)) {
      if (dist(bm, a) < SIZES.base + SIZES.blast) continue;      // ampujan omat lasketaan erikseen
      if (dist(bm, bpt) < SIZES.base + SIZES.blast) continue;
      if (segmentHitsCircle(a.x, a.y, bpt.x, bpt.y, bm.x, bm.y, SIZES.blast)) return true;
    }
    // Pilven läpi ampuminen saa saman sarakesiirron kuin Blast Marker.
    for (const t of this.terrain) {
      if (t.type === 'gas' && this.terrainSegmentHits(t, a, bpt)) return true;
    }
    return false;
  }

  /** Piste ellipsissä. pad laajentaa sapluunaa esim. aluksen jalustan verran. */
  terrainContains(t, p, pad) {
    const a = -(t.angle || 0), dx = p.x - t.x, dy = p.y - t.y;
    const x = dx * Math.cos(a) - dy * Math.sin(a);
    const y = dx * Math.sin(a) + dy * Math.cos(a);
    const rx = Math.max(0.01, t.rx + (pad || 0));
    const ry = Math.max(0.01, t.ry + (pad || 0));
    return (x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1;
  }

  /** Jana–ellipsi-leikkaus muuntamalla ellipsi yksikköympyräksi. */
  terrainSegmentHits(t, a, b, pad) {
    const angle = -(t.angle || 0), ca = Math.cos(angle), sa = Math.sin(angle);
    const rx = Math.max(0.01, t.rx + (pad || 0));
    const ry = Math.max(0.01, t.ry + (pad || 0));
    const point = (p) => {
      const dx = p.x - t.x, dy = p.y - t.y;
      return { x: (dx * ca - dy * sa) / rx, y: (dx * sa + dy * ca) / ry };
    };
    const p1 = point(a), p2 = point(b);
    return segmentHitsCircle(p1.x, p1.y, p2.x, p2.y, 0, 0, 1) ||
      (p1.x * p1.x + p1.y * p1.y <= 1) || (p2.x * p2.x + p2.y * p2.y <= 1);
  }

  terrainAt(p, type, pad) {
    return this.terrain.find(t => (!type || t.type === type) && this.terrainContains(t, p, pad || 0));
  }

  sameAsteroid(a, b) {
    return this.terrain.find(t => t.type === 'asteroid' &&
      this.terrainContains(t, a, SIZES.base) && this.terrainContains(t, b, SIZES.base)) || null;
  }

  /** Asteroidit ja kuut ovat oikeita näköesteitä. Asteroidin sisältä saa
      ampua vain saman kentän sisälle; kuulla oleva varsi näkee sapluunan yli. */
  terrainBlocksLos(a, bpt) {
    for (const t of this.terrain) {
      if (t.type === 'asteroid') {
        const ain = this.terrainContains(t, a, SIZES.base);
        const bin = this.terrainContains(t, bpt, SIZES.base);
        if (ain && bin) continue;
        if (this.terrainSegmentHits(t, a, bpt)) return true;
      } else if (t.type === 'moon' || t.type === 'planet') {
        if (this.terrainContains(t, a) || this.terrainContains(t, bpt)) continue;
        if (this.terrainSegmentHits(t, a, bpt)) return true;
      } else if (t.type === 'rift') {
        // "A warp rift blocks line of fire" (Rulebook s. 111)
        if (this.terrainSegmentHits(t, a, bpt)) return true;
      }
    }
    return false;
  }

  /** Hulks and celestial phenomena are true line-of-sight obstructions. */
  hulkBlocksLos(a, bpt) {
    if (this.terrainBlocksLos(a, bpt)) return true;
    for (const h of this.ships) {
      if (!h.hulk || h.dead || h.id === a.id || h.id === bpt.id) continue;
      if (segmentHitsCircle(a.x, a.y, bpt.x, bpt.y, h.x, h.y, SIZES.base)) return true;
    }
    return false;
  }

  /** Planeetan tai kuun painovoimakentässä saa ilmaisen enintään 45° käännöksen
      kappaletta kohti liikkeen alussa ja lopussa. AI ottaa sen vain, jos se vie kohti
      jo valittua laillista tavoitekurssia. */
  gravityTurn(ship, desiredHeading) {
    const bodies = this.terrain.filter(t => (t.type === 'moon' || t.type === 'planet') &&
      this.terrainContains(t, ship, t.gravity || 0));
    if (!bodies.length) return 0;
    bodies.sort((a, b) => dist(a, ship) - dist(b, ship));
    const body = bodies[0];
    const toward = norm(bearing(ship, body) - ship.heading);
    const desired = norm(desiredHeading - ship.heading);
    if (Math.abs(toward) < 1e-6 || Math.abs(desired) < 1e-6 || Math.sign(toward) !== Math.sign(desired)) return 0;
    const turn = Math.sign(toward) * Math.min(45 * D2R, Math.abs(toward), Math.abs(desired));
    ship.heading = norm(ship.heading + turn);
    return turn;
  }

  /** Navigoinnin Leadership. Fleets s. 418: "All Tyranid ships ... make all
      Leadership checks to navigate celestial phenomena on a default
      leadership of 10" (A1-L13) — aiemmin Ld:ttömän dronen arvo oli 1. */
  navigationLd(ship) {
    return ship.rules.navigationLd || ship.ld();
  }

  /** Asteroidikentän navigointitesti ja mahdollinen D6-vaurio. */
  *navigateAsteroid(ship, field, allAheadFull) {
    const diceN = allAheadFull ? 3 : 2;
    const ld = this.navigationLd(ship);
    const escort = ship.profile.type === 'Escort';
    /* Rulebook s. 40: escortin ilmainen uusinta on testin ainoa uusinta —
       komentajan re-roll kelpaa vain capitalille (noReroll). */
    const t = yield* this.ldTest(ship, { ld, kind: 'terrain', noReroll: escort,
      roller: () => this.dice.nd6(diceN), label: ship.short + ' asteroidinavigointi' });
    let roll = t.roll;
    let passed = t.pass;
    let note = diceN + 'D6 = ' + (t.rerolled ? t.first + ', re-roll ' + roll : roll);
    if (!passed && escort) {
      const reroll = this.dice.nd6(diceN);
      passed = reroll <= ld;
      note += ', escort-uusinta ' + reroll;
    }
    if (passed) {
      yield* this.say(ship.short + ' navigoi kentän ' + field.name + ': ' + note + ' ≤ Ld ' + ld + ' ✔', ship.fleet);
      return;
    }
    yield* this.offerBrace(ship, { id: 'terrain-' + field.id, fleet: this.other(ship.fleet) });
    const hits = this.d6();
    yield* this.say(ship.short + ' epäonnistui asteroidinavigoinnissa: ' + note + ' > Ld ' + ld +
      ' — ' + hits + ' osumaa.', 'crit');
    yield* this.applyTerrainHits(ship, hits, 'asteroidit');
  }

  /** Warp rift: 3D6 Leadership-testi. Läpäisy siirtää aluksen 2D6 x 10 cm
      päähän mihin suuntaan tahansa, epäonnistuminen poistaa sen taistelusta
      kokonaan (Rulebook v1.10 s. 111-112). */
  *navigateRift(ship, rift) {
    const ld = this.navigationLd(ship);
    const roll = (yield* this.ldTest(ship, { ld, kind: 'terrain', roller: () => this.dice.nd6(3),
      label: ship.short + ' warp rift' })).roll;
    if (roll <= ld) {
      const d = this.dice.d66() * 10, dir = this.dice.range(0, Math.PI * 2);
      ship.x = Math.max(1, Math.min(TABLE.w - 1, ship.x + Math.cos(dir) * d));
      ship.y = Math.max(1, Math.min(TABLE.h - 1, ship.y + Math.sin(dir) * d));
      ship.px = ship.x; ship.py = ship.y;
      yield* this.say('⚡ ' + ship.short + ' navigoi warp riftin: 3D6 = ' + roll + ' ≤ Ld ' +
        ld + ' ✔ — siirtyi 2D6×10 = ' + d + ' cm.', ship.fleet);
    } else {
      ship.crippledWhenLeft = ship.crippled;
      ship.disengaged = true;
      ship.dead = true;
      this.noteSquadLeft(ship);
      this.recalculateVP();
      yield* this.say('☠ ' + ship.label() + ' katosi warp riftiin: 3D6 = ' + roll +
        ' > Ld ' + ld + ' — poistuu taistelusta.', 'kill');
    }
  }

  /** Asteroidiosumissa kilvet toimivat, mutta niiden kaatuminen ei luo Blast Markeria. */
  *applyTerrainHits(target, hits, source) {
    const absorbed = Math.min(hits, target.shields());
    let through = hits - absorbed;
    if (absorbed > 0) yield* this.say('  Kilvet torjuivat ' + absorbed + ' asteroidiosumaa (ei blast markereita).', 'dim');
    /* Reactive hull "used ANY time the ship faces taking damage" ja korvaa
       Bracen (Fleets s. 402); holofield ei suojaa taivaanilmiöiltä (s. 303). */
    if (through > 0) through = yield* this.specialSaveHits(target, through, null, false, { noHolofield: true });
    if (through > 0) yield* this.damage(target, through, null, source);
  }

  terrainDestroysHulkOnSegment(a, b) {
    return this.terrain.find(t => (t.type === 'asteroid' || t.type === 'moon' ||
      t.type === 'planet' || t.type === 'rift') &&
      this.terrainSegmentHits(t, a, b, SIZES.base));
  }

  addBlast(x, y) {
    x = Math.max(-4, Math.min(TABLE.w + 4, x));
    y = Math.max(-4, Math.min(TABLE.h + 4, y));
    this.blast.push({ x, y, id: 'B' + (UID++), born: this.turn });
  }

  /** sijoita n blast markeria kohteen jalustan viereen ampujan suuntaan */
  blastOnShields(target, from, n) {
    /* Rulebook s. 68: "a single round of shooting from a ship or squadron
       cannot place Blast Markers in base contact with more than one other
       vessel besides the vessel it is shooting at". Sijoitus on tässä
       puhtaasti geometrinen (markerit kohteen jalustan viereen ampujan
       suuntaan), eikä kierroksen yhteistä rajaa seurata. Laivuetulessa
       kirjataan approksimaatio, kun kohteella on jalustakontakti muuhun
       alukseen (R1 E14, KORJAUSLISTA P7). */
    if (n > 0 && this.gunneryBlastSnapshot && this.gunneryBlastSnapshot.squad &&
        this.ships.some(s => s !== target && !s.dead && !s.disengaged && dist(s, target) < SIZES.base * 2 + 0.5)) {
      this.approx('squad_blast_placement_simplified',
        'laivuetulen blast markerit sijoitetaan geometrisesti kohteen viereen; Rulebook s. 68:n raja ' +
        '(yksi ampumakierros enintään yhden muun aluksen jalustakontaktiin) ei ole mallissa');
    }
    const base = (from && from.x != null) ? bearing(target, from) : this.dice.range(0, Math.PI * 2);
    for (let i = 0; i < n; i++) {
      const spread = (i % 2 === 0 ? 1 : -1) * Math.ceil(i / 2) * 0.55;
      const a = base + spread;
      const r = SIZES.base + SIZES.blast - 0.15;
      this.addBlast(target.x + Math.cos(a) * r, target.y + Math.sin(a) * r);
    }
  }

  /* ---------------------------------------------------------- PYSTYTYS */
  setup() {
    if (this.scenario) { this.setupFromScenario(); return; }
    const d = this.dice;

    // laivat
    for (const side of SIDES) {
      for (const key of this.fleetLists[side]) this.ships.push(new Ship(this, key, side, this.ships.length));
    }
    this.buildSquads();

    // Quest for Knowledge -subplot (yksi koko laivastolle). Mimic Drive lisää
    // oikean transport-profiilin jo ennen Leadership-heittoja ja deploymentia.
    this.subplotSide = SIDES.find(x => this.rulesOf(x).subplot) || null;
    const q = d.d6();
    this.subplot = this.subplotSide ? QUEST_SUBPLOTS[q] : null;
    this.subplotRoll = q;
    if (this.subplot && this.subplot.key === 'mimic' && this.sideOfFaction('admech')) {
      const mimic = new Ship(this, 'transport', this.sideOfFaction('admech'), this.ships.length);
      mimic.mimic = true;
      this.ships.push(mimic);
      this.mimicShip = mimic;
      mimic.squad = { id: 'Q-mimic', side: mimic.fleet, implicit: true, kind: 'escort', members: [mimic],
        startCount: 1, points: mimic.points || 0, aafExtra: null, aafSerial: -1, crippledWhenLeft: null,
        vpApproxNoted: false };
      this.squads.push(mimic.squad);
    }

    // Leadership
    for (const s of this.ships) {
      const r = d.d6();
      if (s.key === 'transport') {
        s.ldRoll = r;
        const base = (r === 1) ? 6 : (r <= 3 ? 7 : (r <= 5 ? 8 : 9));
        s.ldBase = base - 1;                       // Transport: satunnainen Ld −1 = 5–8
      } else if (s.profile.ldFixed != null) {
        /* Fleets s. 416: tyranideilla Leadership ostetaan kiinteänä arvona
           eikä sitä arvota. Noppa heitetään silti, jotta noppavirta pysyy
           samana riippumatta laivaston koostumuksesta. */
        s.ldRoll = r;
        s.ldBase = s.profile.ldFixed;
      } else if (s.rules.ldOnlyOnFlagship) {
        s.ldRoll = r;
        s.ldBase = 0;                 // ei Leadershipiä lainkaan
      } else {
        // Leadership-taulukko tulee faktiosta, ei if/else-ketjusta.
        const fr = s.rules;
        s.ldRoll = r;
        s.ldBase = Math.min(fr.ldCap, fr.ldTable[r] + (fr.ldBonusFromProfile ? (s.profile.ldBonus || 0) : 0));
        s.ldFree = !!fr.freeChoiceOnSix && r === 6;
        /* Komentaja lisää heitettyyn Leadershipiin: Chaos Warmaster "+2, to a
           maximum of 9" (Fleets s. 234), Pirate Prince "+2 ... maximum of 10"
           (s. 316). Fleets s. 11: komentajan Ld korvaa aluksen omansa. */
        if (s.profile.ldAdd) s.ldBase = Math.min(s.profile.ldAddCap || fr.ldCap, s.ldBase + s.profile.ldAdd);
      }
    }
    /* Rulebook s. 45: "Escorts roll once per squadron, with the whole squadron
       sharing the leadership value rolled. Each capital ship rolls
       individually, even if it is in a squadron." */
    for (const sq of this.squads) {
      if (sq.implicit || sq.kind !== 'escort' || sq.members.length < 2) continue;
      const lead = sq.members[0];
      for (const m of sq.members) { m.ldBase = lead.ldBase; m.ldRoll = lead.ldRoll; m.ldFree = lead.ldFree; }
      /* Mob Rule (Da Ork Clanz, Fleets s. 370): "+1 bonus to their Leadership while they contain more than five
         models" — annetaan pystytyksessä; ei poistu laivueen kutistuessa (TULKINNAT T-ORK-8). */
      if (lead.profile.mobRule && sq.members.length > 5) for (const m of sq.members) m.ldBase = Math.min(10, m.ldBase + 1);
    }
    /* Tau Orcat: "fight as a squadron with the same Leadership as the parent"
       (Fleets s. 455, E5) — profiilin ldParentKey. Ei kuluta noppaa. */
    if (this.ships.some(s => s.profile.ldParentKey)) this.applyParentLd();
    this.setupRerolls();

    // Hammer ja Dethdeala saavat vaihtaa miehistönsä Kill Kroozerin tai
    // Terror Shipin kanssa. Koskee vain faktiota jolla on crewSwap.
    const swapSide = SIDES.find(x => this.rulesOf(x).crewSwap);
    const swapPool = swapSide ? this.aliveOf(swapSide) : [];
    const swapShips = swapPool.filter(s => s.key === 'hammer' || s.key === 'dethdeala')
      .sort((a, b) => b.profile.points - a.profile.points);
    const crewShips = swapPool.filter(s =>
      s.key === 'terror' || s.key === 'kroozerGunz' || s.key === 'kroozerTorp');
    for (const special of swapShips) {
      const best = crewShips.slice().sort((a, b) => b.ldBase - a.ldBase)[0];
      if (best && best.ldBase > special.ldBase) {
        [special.ldBase, best.ldBase] = [best.ldBase, special.ldBase];
        special.ldSwappedWith = best.id;
      }
    }

    // Mechanicus Gifts (pakollinen jokaiselle AdMech-capital shipille).
    // Vain faktio jolla on gifts saa ne — aiemmin tämä oli sidottu puoleen A
    // ja antoi lahjat kenelle tahansa joka sattui olemaan siinä slotissa.
    const giftSide = SIDES.find(x => this.rulesOf(x).gifts);
    for (const s of (giftSide ? this.aliveOf(giftSide) : []).filter(x => x.profile.type !== 'Escort')) {
      let roll = d.d6();
      if (s.ldFree) {
        // kuutonen Ld-heitossa: saa valita lahjan — AI valitsee hyödyllisen
        roll = (s.key === 'gothic') ? 6 : 2;
      }
      s.gift = MECHANICUS_GIFTS[roll];
      s.giftRoll = roll;
    }

    if (this.battle.setup === 'formations' && !this.duel) {
      // Fleet Engagement, Rulebook s. 142-143
      this.setupFleetEngagement();
      this.admechTop = this.of('A').length
        ? (this.of('A').reduce((sum, s) => sum + s.y, 0) / this.of('A').length) < TABLE.h / 2
        : true;
    } else {
      // Cruiser Clash: vastakkaiset pitkät sivut, Rulebook s. 128
      const aTop = d.d6() <= 3;
      this.admechTop = aTop;          // nimi säilyy: UI ja tilannetyökalu lukevat sitä
      if (this.duel) this.deployDuel();
      else {
        this.deploy('A', aTop);
        this.deploy('B', !aTop);
      }

      // Molemmat heittävät aloittajasta; tasat uusitaan. Korkeampi AI valitsee
      // ensimmäisen vuoron, mikä on yksi sääntöjen sallimista valinnoista.
      let adFirst, orkFirst;
      do { adFirst = d.d6(); orkFirst = d.d6(); } while (adFirst === orkFirst);
      this.firstTurnRolls = { A: adFirst, B: orkFirst };
      this.firstFleet = adFirst > orkFirst ? 'A' : 'B';
    }

    this.applySubplot();

    for (const s of this.ships) { s.px = s.x; s.py = s.y; s.pheading = s.heading; }
  }

  /** Tuliduellin asetelma: kiinteä etäisyys ja asento, ei liikettä.
      asento kertoo minkä kaaren alus näyttää viholliselle:
      bow = keula (closing, keulapanssari), beam = kylki (abeam, kylkipanssari),
      stern = perä (moving away, peräpanssari). */
  deployDuel() {
    const gap = this.duel.range;
    const cx = TABLE.w / 2, cy = TABLE.h / 2;
    const place = (fleet, sign) => {
      const list = this.aliveOf(fleet);
      const aspect = this.duel[fleet];
      const spread = Math.max(4, list.length * 2.4);
      list.forEach((s, i) => {
        const off = list.length === 1 ? 0 : (i / (list.length - 1) - 0.5) * spread;
        s.x = cx + sign * gap / 2;
        s.y = Math.max(4, Math.min(TABLE.h - 4, cy + off));
        // vihollinen on suunnassa -sign * x
        const toEnemy = sign > 0 ? Math.PI : 0;
        if (aspect === 'bow') s.heading = toEnemy;
        else if (aspect === 'stern') s.heading = norm(toEnemy + Math.PI);
        else s.heading = norm(toEnemy + Math.PI / 2);   // kylki
      });
    };
    place('A', -1);
    place('B', 1);
  }

  deploy(fleet, top) {
    const d = this.dice;
    if (this.of(fleet).some(s => this.inSquad(s))) return this.deploySquadsLine(fleet, top);
    const list = this.aliveOf(fleet);
    const n = list.length;
    const margin = 14;
    const span = TABLE.w - margin * 2;
    // Hajonta skaalautuu alusväliin. Kiinteä ±6 cm tarkoitti 24 aluksen
    // laivastolla, jonka väli on 6,3 cm, että jalustat menivät päällekkäin.
    // Harvalla laivastolla (span/n suuri) tämä palauttaa täsmälleen 6 eli
    // vanhan arvon, joten oletuslaivastojen lähtötaso ei liiku.
    const jitter = Math.max(0.5, Math.min(6, span / n / 2 - SIZES.base - 0.5));
    const order = d.shuffle(list.slice());
    order.forEach((s, i) => {
      let attempts = 0;
      do {
        s.x = margin + span * ((i + 0.5) / n) + d.range(-jitter, jitter);
        s.x = Math.max(6, Math.min(TABLE.w - 6, s.x));
        s.y = top ? d.range(4, TABLE.zone) : TABLE.h - d.range(4, TABLE.zone);
        attempts++;
      } while (attempts < 40 && this.terrainAt(s, null, SIZES.base + 0.5));
      // suunnattava kohti vastakkaista pitkää reunaa
      s.heading = (top ? 90 : -90) * D2R + d.range(-25, 25) * D2R;
    });
    this.separateDeployed(order, top);
  }

  /** Cruiser Clash -pystytys laivueittain (E3): yksiköt jonoon pitkälle
      sivulle, laivueen jäsenet ryhmänä samaan suuntaan. */
  deploySquadsLine(fleet, top) {
    const d = this.dice;
    const units = this.deployUnits(fleet).filter(u => u.some(s => s.alive));
    const order = d.shuffle(units.slice());
    const n = order.reduce((k, u) => k + u.length, 0);
    const margin = 14, span = TABLE.w - margin * 2;
    const all = [];
    let cum = 0;
    for (const u of order) {
      const t = (cum + u.length / 2) / n;
      const slot = span * u.length / n;
      cum += u.length;
      const g = this.squadGrid(u.length);
      const jitter = Math.max(0.5, Math.min(6, (slot - g.lenAlong) / 2 - SIZES.base - 0.5));
      const lo = 4 + g.lenAcross / 2, hi = Math.max(lo + 0.1, TABLE.zone - g.lenAcross / 2);
      let cx, cy, attempts = 0;
      do {
        cx = Math.max(6, Math.min(TABLE.w - 6, margin + span * t + d.range(-jitter, jitter)));
        cy = top ? d.range(lo, hi) : TABLE.h - d.range(lo, hi);
        attempts++;
      } while (attempts < 40 && this.terrainAt({ x: cx, y: cy }, null, SIZES.base + 0.5 + g.lenAlong / 2));
      const heading = (top ? 90 : -90) * D2R + d.range(-25, 25) * D2R;
      u.forEach((s, k) => {
        const off = g.offset(k);
        /* K1: ruudukko kierretään alareunan laivastolle 180° (myös pituussuunta),
           jotta jäsen k on kummallakin puolella samassa paikassa keulaan ja
           kylkeen nähden. */
        s.x = Math.max(SIZES.base + 0.5, Math.min(TABLE.w - SIZES.base - 0.5, cx + (top ? off.a : -off.a)));
        s.y = cy + (top ? off.c : -off.c);
        s.heading = heading;
        all.push(s);
      });
    }
    this.separateDeployed(all, top);
  }

  /* ============================================== FLEET ENGAGEMENT -PYSTYTYS
     Rulebook v1.10 s. 142-143. Kolme vaihetta: muodostelmavalinta,
     ristiintaulukko (tarvittaessa D6-heitto modifikaattoreineen) ja
     vuorotteleva sijoittelu divisiooniin lähestymiskulmineen. */

  /** Muodostelman valinta on PELAAJAN päätös, ei sääntö. Tämä on
      tekoälyn heuristiikka ja se on deterministinen: pitkän kantaman
      laivasto haluaa kylkitaistelun (risti), runsaslukuinen haluaa
      saartaa (pallo), muut menevät kiilana läpi. */
  chooseFormation(side) {
    /* E4d: doktriini voi pakottaa valinnan (herkkyysajot), ja tyranidien
       preset 'hive' pystytyksellä 'together' valitsee Wedgen: "keeps the
       fleet closely packed together" (RB s. 142). 'spread' ja muut puolet
       käyttävät alla olevaa heuristiikkaa bitilleen kuten ennen. */
    const doc = this.doctrine[side];
    if (doc.feFormation !== 'auto') return doc.feFormation;
    if (doc.deploy === 'together' && doc.preset === 'hive') return 'wedge';
    const list = this.of(side);
    if (!list.length) return 'wedge';
    let reach = 0, guns = 0, escorts = 0, capitals = 0;
    for (const s of list) {
      if (s.profile.type === 'Escort') escorts++; else capitals++;
      for (const w of s.profile.weapons) {
        if (w.type === 'battery' || w.type === 'lance' || w.type === 'bombardment') {
          reach += (w.range || 0) * (w.fp || w.str || 1);
          guns += (w.fp || w.str || 1);
        }
      }
    }
    const avgReach = guns ? reach / guns : 0;
    if (avgReach >= 45) return 'cross';
    if (escorts > capitals * 2) return 'sphere';
    return 'wedge';
  }

  setupFleetEngagement() {
    const d = this.dice;
    const formation = { A: this.chooseFormation('A'), B: this.chooseFormation('B') };
    this.feFormations = formation;

    const options = FE_TABLE[formation.A][formation.B];
    let mapKey, roleA, note;
    if (options.length === 1) {
      [mapKey, roleA] = options[0];
      note = 'taulukko antaa suoraan';
    } else {
      /* Jaettu tulos: molemmat heittävät D6:n. +1 jos oma nopein alus on
         nopeampi kuin yksikään vihollisalus, +1 parhaasta amiraalista,
         +1 useimmista escorteista. Tasat uusitaan. */
      const mod = (side) => {
        const mine = this.of(side), foe = this.of(this.other(side));
        if (!mine.length || !foe.length) return 0;
        let m = 0;
        const fastest = l => Math.max(...l.map(s => s.profile.speed));
        const bestLd = l => Math.max(...l.map(s => s.ldBase || 0));
        const escorts = l => l.filter(s => s.profile.type === 'Escort').length;
        if (fastest(mine) > fastest(foe)) m++;
        if (bestLd(mine) > bestLd(foe)) m++;
        if (escorts(mine) > escorts(foe)) m++;
        return m;
      };
      const ma = mod('A'), mb = mod('B');
      let ra, rb;
      do { ra = d.d6() + ma; rb = d.d6() + mb; } while (ra === rb);
      const winner = ra > rb ? 'A' : 'B';
      /* Voittaja valitsee kartan. Heuristiikka: ota se jossa oma
         sijoitusalue on suurin — tilaa on aina hyödyllistä. */
      let best = null;
      for (const [mk, rA] of options) {
        const role = winner === 'A' ? rA : (rA === 'white' ? 'grey' : 'white');
        const area = FE_MAPS[mk][role].reduce((sum, z) => sum + (z.x1 - z.x0) * (z.y1 - z.y0), 0);
        if (!best || area > best.area) best = { mk, rA, area };
      }
      mapKey = best.mk; roleA = best.rA;
      note = 'jaettu tulos, heitot ' + ra + ' (+' + ma + ') vs ' + rb + ' (+' + mb + '), ' +
        this.sideShort(winner) + ' valitsi';
    }

    this.feMap = mapKey;
    this.feRole = { A: roleA, B: roleA === 'white' ? 'grey' : 'white' };

    this.feNote = 'Muodostelmat: ' + this.sideShort('A') + ' ' + FE_FORMATION_FI[formation.A] +
      ' · ' + this.sideShort('B') + ' ' + FE_FORMATION_FI[formation.B] +
      ' → kartta ' + FE_MAPS[mapKey].fi + ' (' + note + ').';

    /* Sijoittelujärjestys: molemmat heittävät, matalampi sijoittaa ensin.
       Vuorottelua ei mallinneta alus kerrallaan, koska kummankin alueet
       ovat erilliset eikä sijoittelu voi häiritä toista — järjestys
       vaikuttaa vain noppavirtaan, ja se säilyy tässä. */
    let fa, fb;
    do { fa = d.d6(); fb = d.d6(); } while (fa === fb);
    const order = fa < fb ? ['A', 'B'] : ['B', 'A'];
    this.feDeployRolls = { A: fa, B: fb };
    for (const side of order) this.deployIntoZones(side, FE_MAPS[mapKey][this.feRole[side]]);

    /* Aloittajaheitto: korkeampi valitsee, otetaanko ensimmäinen vai toinen
       vuoro. Tekoäly ottaa aina ensimmäisen. */
    let adFirst, orkFirst;
    do { adFirst = d.d6(); orkFirst = d.d6(); } while (adFirst === orkFirst);
    this.firstTurnRolls = { A: adFirst, B: orkFirst };
    this.firstFleet = adFirst > orkFirst ? 'A' : 'B';
  }

  /** Sijoittaa puolen alukset divisiooihin. Kirja vaatii vähintään yhden
      aluksen JOKAISEEN divisioonaan ja suunnan nuolen mukaan. */
  deployIntoZones(side, zones) {
    /* E4d: oletus 'together' (deployTogether); 'spread' = alla oleva jako. */
    if (this.doctrine[side].deploy === 'together') return this.deployTogether(side, zones);
    const d = this.dice;
    if (this.of(side).some(s => this.inSquad(s))) return this.deploySquadsIntoZones(side, zones);
    const list = d.shuffle(this.of(side).slice());
    if (!list.length || !zones.length) return;
    /* Jokaiseen divisioonaan vähintään yksi: jaetaan kierroksittain. */
    const buckets = zones.map(() => []);
    list.forEach((s, i) => buckets[i % zones.length].push(s));
    zones.forEach((z, zi) => {
      const group = buckets[zi];
      if (!group.length) return;
      const w = z.x1 - z.x0, h = z.y1 - z.y0;
      const along = w >= h;                       // pitkä suunta
      const span = (along ? w : h) - 2 * (SIZES.base + 1);
      const jitter = Math.max(0.4, Math.min(5, span / group.length / 2 - SIZES.base - 0.4));
      group.forEach((s, i) => {
        const t = (i + 0.5) / group.length;
        let attempts = 0;
        do {
          if (along) {
            s.x = z.x0 + SIZES.base + 1 + span * t + d.range(-jitter, jitter);
            s.y = z.y0 + SIZES.base + 1 + d.range(0, Math.max(0.1, h - 2 * (SIZES.base + 1)));
          } else {
            s.y = z.y0 + SIZES.base + 1 + span * t + d.range(-jitter, jitter);
            s.x = z.x0 + SIZES.base + 1 + d.range(0, Math.max(0.1, w - 2 * (SIZES.base + 1)));
          }
          s.x = Math.max(z.x0 + SIZES.base, Math.min(z.x1 - SIZES.base, s.x));
          s.y = Math.max(z.y0 + SIZES.base, Math.min(z.y1 - SIZES.base, s.y));
          attempts++;
        } while (attempts < 40 && this.terrainAt(s, null, SIZES.base + 0.5));
        s.heading = FE_DIR_DEG[z.dir] * D2R;      // lähestymiskulma, s. 143
        s.feZone = zi;
      });
      this.separateInZone(group, z);
    });
  }

  /** Laivuejoukon sijoittelu (E3, R1 MINIMITOTEUTUS 2): yksiköt (laivueet ja
      yksittäiset alukset) sekoitetaan ja jaetaan divisiooniin, ja laivueen
      jäsenet asetetaan tiiviiksi ryhmäksi (4,5 cm välein), jolloin laivue on
      heti muodostelmassa (Rulebook s. 96: lenkit enintään 15 cm). Jokaiseen
      divisioonaan tulee vähintään yksi yksikkö, jos yksiköitä riittää
      (s. 143). Käytetään vain kun puolella on laivueita, joten laivueeton
      peli kulkee entistä polkua ja sen noppavirta pysyy samana. */
  deploySquadsIntoZones(side, zones) {
    const d = this.dice;
    const units = this.deployUnits(side);
    const order = d.shuffle(units.slice());
    if (!order.length || !zones.length) return;
    const buckets = zones.map(() => []);
    const counts = zones.map(() => 0);
    const put = (zi, u) => { buckets[zi].push(u); counts[zi] += u.length; };
    const fewest = (cands) => cands.reduce((b, zi) => (counts[zi] < counts[b] ? zi : b), cands[0]);
    let hiveAggDeploy = false;                     // E4c: hiveDeployPull below
    if (order.some(u => u[0].rules.instinctive) && order.some(u => u.some(s => s.profile.hive))) {
      /* Tyranidit: hive shipit eri divisiooniin, escort drone -laivueet
         hive-divisiooniin (R1 MINIMITOTEUTUS 2: drone-näytön edellytys,
         Fleets s. 432) ja muut yksiköt mieluiten synapsin ulottuville —
         kuitenkin niin, että jokaiseen divisioonaan tulee yksikkö (s. 143). */
      const hives = order.filter(u => u.some(s => s.profile.hive));
      const rest = order.filter(u => !hives.includes(u));
      hives.forEach((u, i) => put(i % zones.length, u));
      const hiveZones = zones.map((z, zi) => zi).filter(zi => buckets[zi].length);
      const droneOnly = (u) => u.every(s => s.profile.screensHive);
      /* E4b preset hive (luku 3.2 "pysy ≤ 45 cm kaikista omista laivueista"):
         hiveetön divisioona saa escort drone -laivueen, koska drone hakeutuu
         vaistolla lähimmän hive shipin luo (Fleets s. 437) — iskuryhmä
         sijoitetaan synapsin ulottuville. Valinta ei kuluta noppaa. */
      const hiveDoc = this.doctrine && this.doctrine[side] && this.doctrine[side].preset === 'hive';
      hiveAggDeploy = hiveDoc && this.doctrine[side].hiveStrike === 'aggressive';
      for (let zi = 0; zi < zones.length; zi++) {
        if (buckets[zi].length || !rest.length) continue;
        const pick = (hiveDoc && rest.filter(droneOnly).sort((a, b) => a.length - b.length)[0]) ||
          rest.filter(u => !droneOnly(u)).sort((a, b) => a.length - b.length)[0] || rest[0];
        rest.splice(rest.indexOf(pick), 1);
        put(zi, pick);
      }
      rest.sort((a, b) => (droneOnly(b) ? 1 : 0) - (droneOnly(a) ? 1 : 0));
      for (const u of rest) put(fewest(hiveZones), u);
    } else {
      order.forEach((u, i) => put(i < zones.length ? i : fewest(zones.map((z, zi) => zi)), u));
    }
    zones.forEach((z, zi) => {
      const group = buckets[zi];
      if (!group.length) return;
      const w = z.x1 - z.x0, h = z.y1 - z.y0;
      const along = w >= h;
      const span = (along ? w : h) - 2 * (SIZES.base + 1);
      const total = group.reduce((n, u) => n + u.length, 0);
      /* Kiitotie: divisioonan siihen päähän, josta lähestymissuunnassa on
         lyhyempi matka pöydän reunaan, sijoitetaan ketterimmät yksiköt.
         Hidas ja kömpelö alus (hive ship: 15 cm suoraan ennen käännöstä)
         ajautuisi muuten reunan yli toisella vuorollaan. Ei noppaa. */
      const dirRad = FE_DIR_DEG[z.dir] * D2R;
      /* K1: pistesymmetrisellä kartalla (B) harmaan laivueruudukko kierretään
         180°, jolloin jäsen k on kummallakin puolella samassa paikassa keulaan
         ja kylkeen nähden; aiemmin ruudukko kasvoi aina +x/+y-suuntaan, mikä
         jätti tyranidipeiliin valkoiselle n. 5 pp:n haitan. Kartoilla A, C ja D
         roolit eivät ole symmetrisiä, joten niiden pystytys pysyy ennallaan. */
      const rot = (FE_MAPS[this.feMap] && FE_MAPS[this.feMap].pointSymmetric && this.feRole && this.feRole[side] === 'grey') ? -1 : 1;
      const gridSigns = [rot, rot];
      const runway = (t) => {
        const a = (along ? z.x0 : z.y0) + SIZES.base + 1 + span * t;
        const p = along ? { x: a, y: (z.y0 + z.y1) / 2 } : { x: (z.x0 + z.x1) / 2, y: a };
        const cx = Math.cos(dirRad), cy = Math.sin(dirRad);
        let best = 999;
        if (cx > 1e-6) best = Math.min(best, (TABLE.w - p.x) / cx);
        else if (cx < -1e-6) best = Math.min(best, -p.x / cx);
        if (cy > 1e-6) best = Math.min(best, (TABLE.h - p.y) / cy);
        else if (cy < -1e-6) best = Math.min(best, -p.y / cy);
        return best;
      };
      const need = (u) => Math.max(...u.map(s => s.turnDistance() + s.speed()));
      if (Math.abs(runway(0.1) - runway(0.9)) > 1) {
        group.sort((a, b) => need(a) - need(b));
        if (runway(0.1) > runway(0.9)) group.reverse();
      }
      const all = [];
      let cum = 0;
      for (const u of group) {
        const t = (cum + u.length / 2) / total;
        const slot = span * u.length / total;
        cum += u.length;
        const g = this.squadGrid(u.length);
        const [sa, sc] = gridSigns;
        const jitter = Math.max(0.4, Math.min(5, (slot - g.lenAlong) / 2 - SIZES.base - 0.4));
        const across = (along ? h : w) - 2 * (SIZES.base + 1);
        const acrossRoom = Math.max(0.1, across - g.lenAcross);
        let ca, cc, attempts = 0;
        do {
          ca = (along ? z.x0 : z.y0) + SIZES.base + 1 + span * t + d.range(-jitter, jitter);
          cc = (along ? z.y0 : z.x0) + SIZES.base + 1 + g.lenAcross / 2 + d.range(0, acrossRoom);
          attempts++;
        } while (attempts < 40 && this.terrainAt(along ? { x: ca, y: cc } : { x: cc, y: ca }, null,
          SIZES.base + 0.5 + Math.max(g.lenAlong, g.lenAcross) / 2));
        u.forEach((s, k) => {
          const off = g.offset(k);
          s.x = along ? ca + sa * off.a : cc + sc * off.c;
          s.y = along ? cc + sc * off.c : ca + sa * off.a;
          s.x = Math.max(z.x0 + SIZES.base, Math.min(z.x1 - SIZES.base, s.x));
          s.y = Math.max(z.y0 + SIZES.base, Math.min(z.y1 - SIZES.base, s.y));
          s.heading = FE_DIR_DEG[z.dir] * D2R;      // lähestymiskulma, s. 143
          s.feZone = zi;
          all.push(s);
        });
      }
      this.separateInZone(all, z);
      if (hiveAggDeploy) this.hiveDeployPull(group, z, along);
    });
  }

  /** E4c preset 'hive' + hiveStrike 'aggressive' (TULKINNAT T-E4c-14): the
      units of a division that holds a hive ship are deployed within synapse
      range of it (Fleets p. 416, 45 cm) — a player sets the strike group and
      the drone screen up next to their hive ship. The normal placement above
      has already drawn its dice; each squadron that has a member further than
      HIVE_DEPLOY_R from the division's nearest hive ship is slid along the
      division's long axis towards it (formation kept) until every member is
      within that distance, and the bases are separated again. Any position
      inside the division is legal (Rulebook p. 143). No dice. */
  hiveDeployPull(group, z, along) {
    const R = 38;                                   // HIVE_DEPLOY_R: 45 cm synapse less a margin
    const hives = [];
    for (const u of group) for (const s of u) if (s.profile.hive) hives.push(s);
    if (!hives.length) return;
    const key = along ? 'x' : 'y';
    const lo = (along ? z.x0 : z.y0) + SIZES.base, hi = (along ? z.x1 : z.y1) - SIZES.base;
    let moved = false;
    for (const u of group) {
      if (u.some(s => s.profile.hive)) continue;
      let h = hives[0], best = 1e9;
      for (const hh of hives) {
        for (const s of u) { const d = Math.hypot(s.x - hh.x, s.y - hh.y); if (d < best) { best = d; h = hh; } }
      }
      const far = (shift) => {
        let m = 0;
        for (const s of u) {
          const p = { x: s.x, y: s.y };
          p[key] += shift;
          m = Math.max(m, Math.hypot(p.x - h.x, p.y - h.y));
        }
        return m;
      };
      if (far(0) <= R) continue;
      const c = u.reduce((a, s) => a + s[key], 0) / u.length;
      const dir = Math.sign(h[key] - c) || 1;
      let a = 0, b = Math.abs(h[key] - c);
      if (far(dir * b) <= R) {
        for (let i = 0; i < 30; i++) { const mid = (a + b) / 2; if (far(dir * mid) <= R) b = mid; else a = mid; }
      }
      for (const s of u) s[key] = Math.max(lo, Math.min(hi, s[key] + dir * b));
      moved = true;
    }
    if (moved) this.separateInZone(group.flat(), z);
  }

  /* ================================================ E4d PYSTYTYS YHDESSÄ
     doctrine.deploy 'together' (oletus; TULKINNAT T-E4d-1...6). Rulebook
     s. 143: "the fleet must deploy at least one ship or squadron in each
     division available" — kirja ei vaadi tasajakoa, ja s. 142 Wedge "keeps
     the fleet closely packed together". Pelaaja kokoaa pääjoukon yhteen ja
     täyttää muut divisioonat yksittäisillä halvoilla yksiköillä (käyttäjän
     pöytähavainto 8.10.2026: tyranidit hävisivät kohdatessaan vastustajan
     kokojoukon osissa). Ei noppaa: pystytysjärjestyksen heitto
     (setupFleetEngagement) on ainoa, eikä vastustajan sijoittelu vaikuta.
     1. Pääalue: yksi divisioona tai kaksi vierekkäistä samansuuntaista
        divisioonaa, joiden yhteisellä rajalla pääjoukko seisoo (kumpikin
        miehitetty). Järjestys: vähiten täytteitä (raja ennen yksittäistä),
        keskeisin (lähinnä omien divisioonien painopistettä; kartan A
        harmaalla alareuna), lähestymissuunta (piste + 30 cm nuolen suuntaan
        lähinnä vihollisen divisioonien painopistettä), indeksi.
     2. Täytteet: jokaiseen muuhun divisioonaan tasan yksi yksikkö, halvin
        ensin (yksinäinen escort / yhden aluksen laivue, sitten pisteet,
        alusmäärä, listajärjestys), divisioonan siihen kohtaan joka on
        lähinnä pääjoukkoa, keula nuolen suuntaan.
     3. Pääjoukko tiiviisti nuolen suuntaisessa koordinaatistossa: capital-
        yksiköt takana, escort-yksiköt (suoja, iskuryhmä) edessä, laivueet
        ruudukkona (squadGrid, jäsen 0 takana vasemmalla kuten K1), 3 cm
        yksiköiden reunojen välissä (ketju selvästi alle 15 cm). */
  /** E4d: pystytyssuunnitelma ilman sijoittelua (puhdas, ei noppaa): pääalue,
      täytteet ja pääjoukon yksiköt. Myös mittareille (tools/pystytys.js), jotka
      tarvitsevat samat täytteet spread-peliin. */
  togetherPlan(side, zones) {
    const units = this.deployUnits(side).filter(u => u.some(s => !s.dead));
    if (!units.length || !zones.length) return null;
    const LOOK = 30;                                 // lähestymissuunnan katse, cm
    const pts = (u) => u.reduce((n, s) => n + (s.points || 0), 0);
    const dirOf = (z) => FE_DIR_DEG[z.dir] * D2R;
    const ctr = (z) => ({ x: (z.x0 + z.x1) / 2, y: (z.y0 + z.y1) / 2 });
    const centroid = (zs) => {
      let a = 0, x = 0, y = 0;
      for (const z of zs) {
        const w = (z.x1 - z.x0) * (z.y1 - z.y0), c = ctr(z);
        a += w; x += c.x * w; y += c.y * w;
      }
      return { x: x / a, y: y / a };
    };
    const own = centroid(zones);
    const foeZones = (this.feMap && this.feRole && FE_MAPS[this.feMap]) ? FE_MAPS[this.feMap][this.feRole[this.other(side)]] : null;
    const foe = foeZones && foeZones.length ? centroid(foeZones) : { x: TABLE.w / 2, y: TABLE.h / 2 };
    const ahead = (p, z) => Math.hypot(p.x + Math.cos(dirOf(z)) * LOOK - foe.x, p.y + Math.sin(dirOf(z)) * LOOK - foe.y);
    const r1 = (x) => Math.round(x * 10) / 10;

    /* täytteiden järjestys: halvin ensin */
    const order = units.map((u, i) => ({ u, i, lone: (u.length === 1 && u[0].profile.type === 'Escort') ? 0 : 1, p: pts(u) }))
      .sort((a, b) => (a.lone - b.lone) || (a.p - b.p) || (a.u.length - b.u.length) || (a.i - b.i));

    /* 1. pääalueen ehdokkaat */
    const cands = [];
    zones.forEach((z, i) => cands.push({ main: [i], anchor: ctr(z), fill: zones.length - 1,
      central: r1(dist(ctr(z), own)), toward: r1(ahead(ctr(z), z)), k: cands.length }));
    for (let i = 0; i < zones.length; i++) {
      for (let j = i + 1; j < zones.length; j++) {
        if (zones[i].dir !== zones[j].dir) continue;
        const e = this.sharedEdge(zones[i], zones[j]);
        if (!e || e.len < 20) continue;
        cands.push({ main: [i, j], anchor: e.mid, normal: e.normal, fill: zones.length - 2,
          central: r1(dist(e.mid, own)), toward: r1(ahead(e.mid, zones[i])), k: cands.length });
      }
    }
    const feasible = (c) => {
      if (units.length < c.fill + 1) return false;
      if (c.main.length < 2) return true;
      /* rajalla seisovassa pääjoukossa on oltava alus kummallekin puolelle */
      return order.slice(c.fill).reduce((n, o) => n + o.u.length, 0) >= 2;
    };
    const rank = (a, b) => (a.fill - b.fill) || (a.central - b.central) || (a.toward - b.toward) || (a.k - b.k);
    let plan = cands.filter(feasible).sort(rank)[0];
    if (!plan) {
      /* Yksiköitä vähemmän kuin divisioonia eikä rajaa: niin moneen
         divisioonaan kuin yksiköt riittävät, pääjoukko keskeisimpään. */
      plan = cands.filter(c => c.main.length === 1).sort(rank)[0];
    }
    const nFill = Math.max(0, Math.min(plan.fill, units.length - 1));
    const fillers = order.slice(0, nFill).map(o => o.u);
    const fillSet = new Set(fillers);
    const main = units.filter(u => !fillSet.has(u));
    return { units, plan, fillers, main, own };
  }

  deployTogether(side, zones) {
    const P = this.togetherPlan(side, zones);
    if (!P) return;
    const { plan, fillers, main, own } = P;
    const B = SIZES.base;
    const GAP = 3;                                   // yksiköiden reunaväli, cm
    const dirOf = (z) => FE_DIR_DEG[z.dir] * D2R;

    /* 3. pääjoukko: rivit nuolen suuntaisessa koordinaatistossa (a = oikea kylki, b = keula) */
    const th = dirOf(zones[plan.main[0]]);
    const f = { x: Math.cos(th), y: Math.sin(th) }, l = { x: -Math.sin(th), y: Math.cos(th) };
    const mainZones = plan.main.map(i => zones[i]);
    let lo = 1e9, hi = -1e9;
    for (const z of mainZones) {
      for (const [x, y] of [[z.x0, z.y0], [z.x1, z.y0], [z.x0, z.y1], [z.x1, z.y1]]) {
        const p = x * l.x + y * l.y;
        lo = Math.min(lo, p); hi = Math.max(hi, p);
      }
    }
    const latRoom = hi - lo - 0.4;
    const rows = [];
    const addRows = (list) => {
      let row = null;
      for (const u of list) {
        const g = this.squadGrid(u.length);
        const w = g.lenAlong + 2 * B, dp = g.lenAcross + 2 * B;
        if (!row || row.w + GAP + w > latRoom) { row = { items: [], w: -GAP, d: 0 }; rows.push(row); }
        row.items.push({ u, g, w });
        row.w += GAP + w;
        row.d = Math.max(row.d, dp);
      }
    };
    addRows(main.filter(u => u.some(s => s.profile.type !== 'Escort')));     // capitalit takana
    addRows(main.filter(u => u.every(s => s.profile.type === 'Escort')));    // suoja ja iskuryhmä edessä
    let bb = 0;
    rows.forEach((r, k) => { if (k) bb += rows[k - 1].d / 2 + GAP + r.d / 2; r.b = bb; });
    const bMid = rows.length ? ((rows[0].b - rows[0].d / 2) + (rows[rows.length - 1].b + rows[rows.length - 1].d / 2)) / 2 : 0;
    const placed = [];
    for (const r of rows) {
      let a = -r.w / 2;
      for (const it of r.items) {
        const ac = a + it.w / 2;
        a += it.w + GAP;
        it.u.forEach((s, k) => {
          const off = it.g.offset(k);
          const qa = ac + off.a, qb = r.b - bMid + off.c;
          placed.push({ s, x: plan.anchor.x + qa * l.x + qb * f.x, y: plan.anchor.y + qa * l.y + qb * f.y });
        });
      }
    }
    /* Rajalla: raja kahden peräkkäisen aluksen väliin (mieluiten yksiköiden
       välistä, lähellä puoliväliä), alukset rajan omalle puolelleen. */
    if (plan.main.length === 2 && placed.length >= 2) {
      const n = plan.normal;
      const key = (s) => (this.inSquad(s) ? s.squad.id : s.id);
      const ps = placed.map((q, idx) => ({ q, idx, p: (q.x - plan.anchor.x) * n.x + (q.y - plan.anchor.y) * n.y }))
        .sort((x, y) => (x.p - y.p) || (x.idx - y.idx));
      let best = null;
      for (let k = 1; k < ps.length; k++) {
        const below = new Set(ps.slice(0, k).map(x => key(x.q.s)));
        const split = ps.slice(k).some(x => below.has(key(x.q.s)));
        const sc = (ps[k].p - ps[k - 1].p < 0.5 ? 1e6 : 0) + (split ? 1e3 : 0) + Math.abs(k - ps.length / 2);
        if (!best || sc < best.sc) best = { k, sc };
      }
      const cut = (ps[best.k - 1].p + ps[best.k].p) / 2;
      ps.forEach((x, r) => {
        x.q.x -= cut * n.x; x.q.y -= cut * n.y;
        x.q.zone = r < best.k ? plan.main[0] : plan.main[1];
      });
    }
    const mainShips = [];
    for (const q of placed) {
      q.s.x = q.x; q.s.y = q.y;
      q.s.heading = th;                              // lähestymiskulma, s. 143
      q.s.feZone = q.zone !== undefined ? q.zone : plan.main[0];
      q.s.feFiller = false;
      mainShips.push(q.s);
    }
    const along = plan.main.length === 2 ? { x: -plan.normal.y, y: plan.normal.x } : l;
    this.settleTogether(mainShips, zones, plan.main.length === 2 ? [along] : [l, f]);

    /* 2. täytteet: divisioonan pääjoukkoa lähin kohta */
    const M = mainShips.length
      ? { x: mainShips.reduce((n, s) => n + s.x, 0) / mainShips.length, y: mainShips.reduce((n, s) => n + s.y, 0) / mainShips.length }
      : own;
    const fillZones = zones.map((z, i) => i).filter(i => !plan.main.includes(i));
    const fillShips = [];
    fillers.forEach((u, m) => {
      const zi = fillZones[m];
      const z = zones[zi];
      const t = dirOf(z);
      const fz = { x: Math.cos(t), y: Math.sin(t) }, lz = { x: -Math.sin(t), y: Math.cos(t) };
      const g = this.squadGrid(u.length);
      const offs = u.map((s, k) => { const o = g.offset(k); return { x: o.a * lz.x + o.c * fz.x, y: o.a * lz.y + o.c * fz.y }; });
      const hx = Math.max(...offs.map(o => Math.abs(o.x))) + B, hy = Math.max(...offs.map(o => Math.abs(o.y))) + B;
      const cx = (z.x1 - z.x0 > 2 * hx) ? Math.max(z.x0 + hx, Math.min(z.x1 - hx, M.x)) : (z.x0 + z.x1) / 2;
      const cy = (z.y1 - z.y0 > 2 * hy) ? Math.max(z.y0 + hy, Math.min(z.y1 - hy, M.y)) : (z.y0 + z.y1) / 2;
      u.forEach((s, k) => {
        s.x = cx + offs[k].x; s.y = cy + offs[k].y;
        s.heading = t;
        s.feZone = zi;
        s.feFiller = true;
      });
      this.settleTogether(u, zones, [z.x1 - z.x0 >= z.y1 - z.y0 ? { x: 1, y: 0 } : { x: 0, y: 1 }]);
      fillShips.push(...u);
    });
    /* täyte voi olla divisioonan rajalla pääjoukon vieressä: erotetaan kaikki */
    this.separateInZones(mainShips.concat(fillShips), zones);
    this.feDeploy = this.feDeploy || {};
    this.feDeploy[side] = { mode: 'together', main: plan.main.slice(), fill: fillers.map(u => u.map(s => s.id)) };
  }

  /** E4d: jalustat oman divisioonansa (s.feZone) sisään ja erilleen; jos
      maastoa on, ryhmää siirretään deterministisesti annettuja akseleita
      pitkin (5, −5, 10, −10 … 40 cm), kunnes yksikään jalusta ei osu siihen. */
  settleTogether(list, zones, axes) {
    const B = SIZES.base;
    const settle = () => {
      for (const s of list) {
        const z = zones[s.feZone];
        s.x = Math.max(z.x0 + B, Math.min(z.x1 - B, s.x));
        s.y = Math.max(z.y0 + B, Math.min(z.y1 - B, s.y));
      }
      this.separateInZones(list, zones);
    };
    settle();
    if (!this.terrain.length) return;
    const bad = () => list.some(s => this.terrainAt(s, null, B + 0.5));
    if (!bad()) return;
    const base = list.map(s => ({ x: s.x, y: s.y }));
    for (const ax of axes) {
      for (const step of [5, -5, 10, -10, 15, -15, 20, -20, 30, -30, 40, -40]) {
        list.forEach((s, i) => { s.x = base[i].x + ax.x * step; s.y = base[i].y + ax.y * step; });
        settle();
        if (!bad()) return;
      }
    }
    list.forEach((s, i) => { s.x = base[i].x; s.y = base[i].y; });
    settle();
  }

  /** E4d: yhteinen reuna kahdelle divisioonalle (akselisuuntaiset
      suorakulmiot): pituus, keskipiste ja normaali a:sta b:hen, tai null. */
  sharedEdge(a, b) {
    const eps = 1e-6;
    const ov = (l1, h1, l2, h2) => Math.min(h1, h2) - Math.max(l1, l2);
    if (Math.abs(a.x1 - b.x0) < eps || Math.abs(b.x1 - a.x0) < eps) {
      const len = ov(a.y0, a.y1, b.y0, b.y1);
      if (len <= 0) return null;
      const right = Math.abs(a.x1 - b.x0) < eps;
      return { len, mid: { x: right ? a.x1 : a.x0, y: (Math.max(a.y0, b.y0) + Math.min(a.y1, b.y1)) / 2 }, normal: { x: right ? 1 : -1, y: 0 } };
    }
    if (Math.abs(a.y1 - b.y0) < eps || Math.abs(b.y1 - a.y0) < eps) {
      const len = ov(a.x0, a.x1, b.x0, b.x1);
      if (len <= 0) return null;
      const down = Math.abs(a.y1 - b.y0) < eps;
      return { len, mid: { x: (Math.max(a.x0, b.x0) + Math.min(a.x1, b.x1)) / 2, y: down ? a.y1 : a.y0 }, normal: { x: 0, y: down ? 1 : -1 } };
    }
    return null;
  }

  /** E4d: kuten separateInZone, mutta jokainen alus pysyy omassa
      divisioonassaan (s.feZone). Ei kuluta noppaa. */
  separateInZones(list, zones) {
    const minD = SIZES.base * 2 + 0.4;
    for (let iter = 0; iter < 120; iter++) {
      let moved = false;
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i], b = list[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let dd = Math.hypot(dx, dy);
          if (dd >= minD) continue;
          if (dd < 1e-6) { dx = 1; dy = 0; dd = 1; }
          const push = (minD - dd) / 2 + 0.01;
          a.x -= dx / dd * push; a.y -= dy / dd * push;
          b.x += dx / dd * push; b.y += dy / dd * push;
          moved = true;
        }
      }
      if (!moved) return;
      for (const s of list) {
        const z = zones[s.feZone];
        s.x = Math.max(z.x0 + SIZES.base, Math.min(z.x1 - SIZES.base, s.x));
        s.y = Math.max(z.y0 + SIZES.base, Math.min(z.y1 - SIZES.base, s.y));
      }
    }
  }

  /** Sijoitettavat yksiköt: laivueet kokonaisina, muut alukset yksin. */
  deployUnits(side) {
    const seen = new Set();
    const units = [];
    for (const s of this.of(side)) {
      if (seen.has(s.id)) continue;
      const m = this.inSquad(s) ? s.squad.members.filter(x => x.fleet === side) : [s];
      for (const x of m) seen.add(x.id);
      units.push(m);
    }
    return units;
  }

  /** Laivueen ryhmämuoto pystytyksessä: 1-3 riviä, 4,5 cm keskiväli. */
  squadGrid(n) {
    const rows = n <= 4 ? 1 : (n <= 8 ? 2 : 3);
    const cols = Math.ceil(n / rows);
    const gap = 4.5;
    return {
      lenAlong: (cols - 1) * gap, lenAcross: (rows - 1) * gap,
      offset: (k) => ({ a: ((k % cols) - (cols - 1) / 2) * gap, c: (Math.floor(k / cols) - (rows - 1) / 2) * gap })
    };
  }

  /** Erottaa jalustat divisioonan sisällä. Ei kuluta noppaa. */
  separateInZone(list, z) {
    const minD = SIZES.base * 2 + 0.4;
    for (let iter = 0; iter < 80; iter++) {
      let moved = false;
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i], b = list[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let dd = Math.hypot(dx, dy);
          if (dd >= minD) continue;
          if (dd < 1e-6) { dx = 1; dy = 0; dd = 1; }
          const push = (minD - dd) / 2 + 0.01;
          a.x -= dx / dd * push; a.y -= dy / dd * push;
          b.x += dx / dd * push; b.y += dy / dd * push;
          moved = true;
        }
      }
      if (!moved) return;
      for (const s of list) {
        s.x = Math.max(z.x0 + SIZES.base, Math.min(z.x1 - SIZES.base, s.x));
        s.y = Math.max(z.y0 + SIZES.base, Math.min(z.y1 - SIZES.base, s.y));
      }
    }
  }

  /** Erottaa päällekkäin osuneet jalustat. Puhdasta geometriaa: EI kuluta
      yhtään noppaa, ja jos mikään ei ole päällekkäin, ei muuta mitään. */
  separateDeployed(list, top) {
    const minD = SIZES.base * 2 + 0.4;
    const lo = SIZES.base + 0.5, hi = TABLE.w - SIZES.base - 0.5;
    for (let iter = 0; iter < 80; iter++) {
      let moved = false;
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i], b = list[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let dd = Math.hypot(dx, dy);
          if (dd >= minD) continue;
          if (dd < 1e-6) { dx = 1; dy = 0; dd = 1; }        // täsmälleen päällekkäin
          const push = (minD - dd) / 2 + 0.01;
          const ux = dx / dd, uy = dy / dd;
          a.x -= ux * push; a.y -= uy * push;
          b.x += ux * push; b.y += uy * push;
          moved = true;
        }
      }
      if (!moved) return;
      for (const s of list) {
        s.x = Math.max(lo, Math.min(hi, s.x));
        s.y = top ? Math.max(SIZES.base + 0.5, Math.min(TABLE.zone, s.y))
                  : Math.max(TABLE.h - TABLE.zone, Math.min(TABLE.h - SIZES.base - 0.5, s.y));
      }
    }
  }

  applySubplot() {
    const s = this.subplot;
    if (!s) return;
    const own = this.subplotSide, foe = own ? this.other(own) : null;
    if (!own) return;
    if (s.key === 'extended') {
      for (const sh of this.aliveOf(own).filter(x => x.profile.type !== 'Escort')) {
        const r = this.d6();
        if (r === 1) { const dmg = this.d3(); this.rawDamage(sh, dmg, null, 'Extended Duty'); }
        else if (r === 2) sh.extendedPenalty = true;
      }
    } else if (s.key === 'xenos') {
      for (const sh of this.aliveOf(own).filter(x => x.profile.type !== 'Escort')) {
        const r = this.d6();
        if (r <= 3) this.applyCritical(sh, null);
      }
    } else if (s.key === 'sacred') {
      const list = this.aliveOf(own);
      if (!list.length) return;
      list[0].sacred = true;
      this.sacredShip = list[0];
    } else if (s.key === 'prize') {
      const list = this.aliveOf(foe);
      if (!list.length) return;
      this.prizeShip = list[this.dice.int(0, list.length - 1)];
    } else if (s.key === 'experiment') {
      const list = this.aliveOf(own).filter(x => x.profile.type === 'Cruiser');
      // Escort-painotteisella laivastolla lista on tyhjä ja vanha koodi kaatui
      // TypeErroriin 1/6 siemenestä (= D6:n todennäköisyys osua tähän
      // subplotiin). Tyranid-listat ovat 90 % escortteja.
      if (!list.length) return;
      const sh = list[this.dice.int(0, list.length - 1)];
      sh.experiment = { improve: EXPERIMENT_IMPROVE[this.d6()], side: EXPERIMENT_SIDE[this.d6()] };
      if (sh.experiment.side.key === 'hits') { sh.hitsMax = Math.max(1, sh.hitsMax - 2); sh.hits = sh.hitsMax; }
      this.experimentShip = sh;
    }
  }

  /* ================================================== SKENAARIOPYSTYTYS */
  /** Rakentaa pelitilan valmiista tilannekuvasta. Mitään ei arvota: sijainnit,
      vauriot, kriittiset, käskyt ja Leadership tulevat annettuina. Siksi tämä
      haara ei kuluta yhtään noppaa, ja ensimmäinen heitto koko pelissä tehdään
      vasta siinä vaiheessa, josta tilannetta jatketaan. Kaksi ajoa samasta
      tilanteesta samalla siemenellä ovat siis identtiset. */
  setupFromScenario() {
    const sc = this.scenario;

    // Quest for Knowledge -subplot ei kuulu yksittäiseen pelitilanteeseen:
    // se on koko taistelun alussa arvottava asia. Paikkaolio pitää
    // käyttöliittymän ja lokin kutsut turvallisina.
    this.subplot = { key: 'none', name: 'none', fi: 'ei subplotia (tilannetyökalu)' };
    this.subplotRoll = 0;
    this.subplotSide = null;

    for (const spec of sc.ships) {
      const s = new Ship(this, spec.key, spec.fleet, this.ships.length);
      if (spec.name) s.name = spec.name;
      if (spec.short) s.short = spec.short;
      s.x = spec.x; s.y = spec.y; s.heading = spec.heading;
      s.ldBase = spec.ld;
      s.ldRoll = 0;
      if (spec.gift && GIFT_BY_KEY[spec.gift]) {
        s.gift = GIFT_BY_KEY[spec.gift].gift;
        s.giftRoll = GIFT_BY_KEY[spec.gift].roll;
      }
      s.hits = Math.max(0, Math.min(s.hitsMax, spec.hits));
      for (const k of spec.crits) {
        const def = CRIT_BY_KEY[k];
        if (!def) continue;
        s.crits.push({ key: def.key, name: def.name, fi: def.fi,
          repairable: !!def.repairable, sourceFleet: null });
      }
      s.orders = spec.orders;
      s.braceLock = !!spec.braceLock;
      if (s.braceLock) {
        s.orders = 'brace';
        // brace raukeaa aluksen oman seuraavan vuoron lopussa (ks. endPhase)
        s.braceReleaseAfterOwnTurn = 1;
      }
      s.torpLoaded = spec.torpLoaded;
      s.bayLoaded = spec.bayLoaded;
      s.blazing = !!spec.blazing;
      s.hulk = !!spec.hulk;
      if (s.hulk) s.hits = 0;
      s.dead = !!spec.dead;
      s.disengaged = !!spec.disengaged;
      s.damageCredited = { A: spec.damage.A, B: spec.damage.B };
      s.crippledFlagged = s.crippled;
      s.destroyedScored = s.hulk || s.dead;
      this.ships.push(s);
    }
    /* Tilannekuvassa ei ole laivueita (jokainen alus on oma yksikkönsä). */
    this.buildSquads();
    this.setupRerolls();

    // boarding-lukot indekseinä alusluetteloon
    sc.ships.forEach((spec, i) => {
      if (spec.grappledWith == null) return;
      const a = this.ships[i], b = this.ships[spec.grappledWith];
      if (!a || !b || a === b) return;
      if (!a.alive || !b.alive) return;   // vanhentunut osoitin hylkyyn
      a.grappledWith = b;
      b.grappledWith = a;
      const attacker = spec.grappleAttacker ? a : b;
      a.grappleAttackerId = attacker.id;
      b.grappleAttackerId = attacker.id;
    });
    // massive claws -otteet (Fleets s. 420)
    sc.ships.forEach((spec, i) => {
      if (spec.clawPrey == null) return;
      const a = this.ships[i], b = this.ships[spec.clawPrey];
      if (!a || !b || a === b || !a.alive || !b.alive) return;
      a.clawPrey = b;
    });
    this.refreshClawGrips();

    for (const b of sc.blast) this.blast.push({ x: b.x, y: b.y });

    for (const o of sc.ordnance) {
      const owner = this.ships[o.owner] || null;
      if (o.kind === 'torp') {
        this.ord.push({
          kind: 'torp', id: 'O' + (UID++), fleet: o.fleet, owner: owner ? owner.id : null,
          x: o.x, y: o.y, px: o.x, py: o.y,
          heading: o.heading, speed: o.speed, str: o.str, attacked: {}, launchIgnore: [],
          boarding: !!o.boarding,
          // ensimmäinen ordnance-vaihe on serial 1; kääntymätön = laukaistu juuri ennen sitä
          launchPhase: o.turnable === false ? this.ordnancePhaseSerial + 1 : 0
        });
      } else {
        const markers = o.craft.map(c => ({ craft: CRAFT[c] ? c : 'fighter' }));
        if (!markers.length) continue;
        const target = this.ships[o.target] || null;
        const host = o.host != null ? this.ships[o.host] : null;
        const isCap = o.mission === 'cap' && host && o.fleet === host.fleet;
        this.ord.push({
          kind: 'craft', id: 'O' + (UID++), fleet: o.fleet, owner: owner ? owner.id : null,
          x: o.x, y: o.y, px: o.x, py: o.y,
          markers, targetId: target ? target.id : null,
          interceptId: null,
          // CAP ilman isäntää ei ole CAP vaan tavallinen hävittäjäaalto
          mission: isCap ? 'cap' : (o.mission === 'cap' ? 'strike' : (o.mission || 'strike')),
          hostId: isCap ? host.id : null,
          capAttached: isCap ? !!o.capAttached : false,
          speed: o.speed || Math.min.apply(null, markers.map(m => CRAFT[m.craft].speed))
        });
      }
    }
    sc.ordnance.forEach((spec, i) => {
      if (spec.kind !== 'craft' || spec.intercept == null) return;
      const wave = this.ord[i], target = this.ord[spec.intercept];
      if (wave && target && wave !== target && wave.fleet !== target.fleet) wave.interceptId = target.id;
    });

    this.firstFleet = sc.first;
    this.firstTurnRolls = { A: 0, B: 0 };
    // pelkkä näyttötieto: kummalla puolella pöytää puoli A on
    const ad = this.of('A');
    this.admechTop = ad.length
      ? (ad.reduce((sum, s) => sum + s.y, 0) / ad.length) < TABLE.h / 2
      : true;

    this.recalculateVP();
    for (const s of this.ships) { s.px = s.x; s.py = s.y; s.pheading = s.heading; }
  }

  /** Skenaarion aloitusrivit. Vastaa intro():a, mutta kertoo mistä
      tilanteesta ja mistä vaiheesta jatketaan. */
  *scenarioIntro() {
    const sc = this.scenario;
    this.phaseName = 'Tilanne';
    yield* this.say('TILANNE: ' + sc.name + ' — ' + TABLE.w + ' × ' + TABLE.h + ' cm, vuoro ' +
      sc.turn + '/' + this.maxTurns + '.', 'head');
    yield* this.say('Jatketaan: ' + this.sideName(sc.active) + ' · ' + SCENARIO_PHASE_FI[sc.phase] +
      ' · vuoron aloittaja ' + this.sideShort(sc.first) + ' · siemen ' + this.seed + '.', 'head');
    if (sc.notes) yield* this.say('Muistiinpano: ' + sc.notes, 'dim');
    for (const s of this.ships) {
      if (s.dead) continue;
      const bits = [s.hits + '/' + s.hitsMax + ' hits', 'Ld ' + s.ldBase];
      if (s.crippled) bits.push('CRIPPLED');
      if (s.hulk) bits.push('hylky');
      if (s.orders) bits.push(ORDERS[s.orders].name);
      if (s.crits.length) bits.push(s.crits.map(c => c.name).join(', '));
      if (s.gift) bits.push('Gift: ' + s.gift.name);
      if (!s.torpLoaded) bits.push('torpedot ammuttu');
      if (!s.bayLoaded) bits.push('bayt tyhjät');
      yield* this.say(s.label() + ': ' + bits.join(' · '), s.fleet);
    }
    if (this.blast.length) yield* this.say('Pöydällä ' + this.blast.length + ' blast markeria.', 'dim');
    if (this.ord.length) yield* this.say('Pöydällä ' + this.ord.length + ' ordnance-markeria.', 'dim');
  }

  /** Nykyinen pelitila takaisin tilannekuvaksi. `meta` kertoo mihin kohtaan
      vuororakennetta tila kuuluu (tilannetyökalu tietää sen). */
  snapshot(meta) {
    meta = meta || {};
    const round = (v) => Math.round(v * 1000) / 1000;
    const aste = (rad) => round((((norm(rad) * R2D) % 360) + 360) % 360);
    const idx = new Map();
    this.ships.forEach((s, i) => idx.set(s.id, i));
    const ordIdx = new Map();
    this.ord.forEach((o, i) => ordIdx.set(o.id, i));
    return {
      version: 1,
      name: meta.name || (this.scenario ? this.scenario.name : 'Tilannekuva'),
      notes: meta.notes || '',
      table: { w: TABLE.w, h: TABLE.h, zone: TABLE.zone },
      turn: meta.turn != null ? meta.turn : this.turn,
      first: meta.first || this.firstFleet,
      active: meta.active || this.activeFleet || this.firstFleet,
      phase: meta.phase || 'move',
      maxTurns: this.maxTurns,
      skills: { A: this.skills.A, B: this.skills.B },
      terrain: this.terrain.map(t => Object.assign({}, t)),
      blast: this.blast.map(b => ({ x: round(b.x), y: round(b.y) })),
      ships: this.ships.map(s => ({
        key: s.key,
        fleet: s.fleet,
        name: s.name,
        short: s.short,
        x: round(s.x), y: round(s.y),
        heading: aste(s.heading),
        hits: s.hits,
        ld: s.ldBase,
        orders: s.orders || null,
        braceLock: !!s.braceLock,
        crits: s.crits.map(c => c.key),
        gift: s.gift ? s.gift.key : null,
        torpLoaded: !!s.torpLoaded,
        bayLoaded: !!s.bayLoaded,
        hulk: !!s.hulk,
        dead: !!s.dead,
        blazing: !!s.blazing,
        disengaged: !!s.disengaged,
        damage: { A: s.damageCredited.A || 0, B: s.damageCredited.B || 0 },
        grappledWith: (s.alive && s.grappledWith && s.grappledWith.alive && idx.has(s.grappledWith.id))
          ? idx.get(s.grappledWith.id) : null,
        grappleAttacker: !!(s.alive && s.grappledWith && s.grappledWith.alive && s.grappleAttackerId === s.id),
        clawPrey: (s.alive && s.clawPrey && s.clawPrey.alive && idx.has(s.clawPrey.id))
          ? idx.get(s.clawPrey.id) : null
      })),
      ordnance: this.ord.map(o => o.kind === 'torp' ? {
        kind: 'torp', fleet: o.fleet, owner: idx.has(o.owner) ? idx.get(o.owner) : null,
        x: round(o.x), y: round(o.y), heading: aste(o.heading),
        speed: o.speed, str: o.str,
        boarding: !!o.boarding,
        turnable: o.launchPhase == null || this.ordnancePhaseSerial >= o.launchPhase
      } : {
        kind: 'craft', fleet: o.fleet, owner: idx.has(o.owner) ? idx.get(o.owner) : null,
        x: round(o.x), y: round(o.y), speed: o.speed,
        craft: o.markers.map(m => m.craft),
        target: (o.targetId && idx.has(o.targetId)) ? idx.get(o.targetId) : null,
        intercept: (o.interceptId && ordIdx.has(o.interceptId)) ? ordIdx.get(o.interceptId) : null,
        mission: o.mission || 'strike',
        host: (o.hostId && idx.has(o.hostId)) ? idx.get(o.hostId) : null,
        capAttached: !!o.capAttached
      })
    };
  }

  /* =================================================================== PELI */
  *play() {
    if (this.scenario) yield* this.scenarioIntro();
    else yield* this.intro();
    /* Mimic Engines (Fleets s. 343, E5): yksi normaali liike heti pystytyksen
       jälkeen ennen ensimmäistä vuoroa — ei tyranideja eikä Necroneja vastaan. */
    if (!this.scenario && !this.duel && this.ships.some(s => s.profile.mimic)) yield* this.mimicDeployMoves();

    /* Skenaariossa peli alkaa keskenäisestä tilanteesta: annetusta vuorosta,
       annetun laivaston kohdalta ja annetusta vaiheesta. `resume` kuluu heti
       kun oikea kohta on löytynyt, minkä jälkeen kaikki etenee normaalisti. */
    let resume = this.scenario ? { fleet: this.scenario.active, phase: this.scenario.phase } : null;
    const startTurn = this.scenario ? this.scenario.turn : 1;

    for (this.turn = startTurn; this.turn <= this.maxTurns; this.turn++) {
      const order = this.firstFleet === 'A' ? ['A', 'B'] : ['B', 'A'];
      for (const fleet of order) {
        if (this.over) break;
        if (resume && fleet !== resume.fleet) continue;   // tämä puoli on jo pelannut vuoronsa
        const from = resume ? SCENARIO_PHASES.indexOf(resume.phase) : 0;
        resume = null;
        this.activeFleet = fleet;
        yield* this.say('━━ Vuoro ' + this.turn + ' · ' + this.sideName(fleet) + ' ━━', 'turnhead');
        if (from <= 0) {
          yield* this.boundary(fleet, 'move');
          /* Fleets s. 346: Impalerit palaavat polttoaineen loppuessa oman
             vuoron alussa (E5). */
          if (this.ord.length) yield* this.impalerFuel(fleet);
          if (this.duel) yield* this.duelOrders(fleet);
          else yield* this.movementPhase(fleet);
          if (this.over) break;
        }
        if (from <= 1) {
          yield* this.boundary(fleet, 'shoot');
          yield* this.shootingPhase(fleet);
          if (this.over) break;
        }
        if (from <= 2) {
          yield* this.boundary(fleet, 'ordnance');
          yield* this.ordnancePhase(fleet);
          if (this.over) break;
        }
        yield* this.boundary(fleet, 'end');
        yield* this.endPhase(fleet);
        this.checkVictory();
      }
      if (this.over) break;
    }
    yield* this.finish();
  }

  /** Vaiherajamerkki tilannetyökalulle (tilanne.html).
      Tässä kohdassa edellinen vaihe on ajettu loppuun eikä seuraavaa ole
      aloitettu, joten snapshot() tuottaa täsmälleen jatkokelpoisen tilanteen.
      Normaalissa pelissa (`this.scenario === null`) tämä ei tuota yhtään
      beatia, joten aikajanan askelnumerointi ei muutu. */
  *boundary(fleet, phase) {
    if (!this.scenario) return;
    this.atBoundary = { turn: this.turn, fleet, phase, serial: (this.boundarySerial = (this.boundarySerial || 0) + 1) };
    yield 1;
  }

  *intro() {
    this.phaseName = 'Pystytys';
    yield* this.say(this.battle.name.toUpperCase() + ' — ' + this.sideName('A') + ' ' + this.fleetPoints.A + ' p vs. ' +
      this.sideName('B') + ' ' + this.fleetPoints.B + ' p, ' + this.tableSize.w + ' × ' + this.tableSize.h + ' cm, ' +
      (this.battle.turnLimitIsSafetyOnly
        ? 'ei vuororajaa (turvaraja ' + this.maxTurns + ')'
        : this.maxTurns + ' vuoroa') + '.', 'head');
    if (this.feNote) yield* this.say(this.feNote, 'head');
    yield* this.say('Siemen ' + this.seed + '. Sääntöversio: Rulebook v1.10 / Fleets WiP v0.36.', 'dim');
    if (this.duel) {
      const fi = { bow: 'keula', beam: 'kylki', stern: 'perä' };
      yield* this.say('TULIDUELLI — ei liikettä. Etäisyys ' + this.duel.range + ' cm · ' + this.sideShort('A') + ' näyttää ' +
        fi[this.duel.A] + ', ' + this.sideShort('B') + ' ' + fi[this.duel.B] + '. Vain Lock On, Reload ja Brace käytössä.', 'head');
    }
    if (this.terrainGeneration && this.terrainGeneration.log) {
      // uusi Method 2 -generaattori (terrain.js): heittoloki sellaisenaan
      const tm = this.terrainGeneration;
      yield* this.say('Maasto: Method 2 / ' + tm.zoneFi + ' · pöytä ' + tm.table.w + ' × ' +
        tm.table.h + ' cm · ' + tm.sectors + ' sektoria, kynnys ' + tm.threshold + '+ · ' +
        tm.bodies + ' kappaletta' + (tm.randomPlacement ? ' · sijainnit arvottu' : ''), 'dim');
      for (const l of tm.log) {
        if (l.type === 'sector' || l.type === 'sun' || l.type === 'effect') yield* this.say('  ' + l.text, 'dim');
      }
    } else if (this.terrainGeneration && this.terrainGeneration.areas) {
      const tm = this.terrainGeneration;
      const areaText = tm.areas.map(a => 'alue ' + a.index + ': ' + a.presenceRoll +
        (a.presenceRoll < 4 ? ' (tyhjä)' : ' → Primary ' + a.generatorRolls.join('→') +
          ' (' + a.resultFi + ' ×' + a.count + ')')).join(' · ');
      yield* this.say('Maasto-RNG: Method 2 / Primary Biosphere · aurinkoreuna ' +
        tm.sunward.fi + ' (D6=' + tm.sunward.roll + ') · ' + areaText +
        (tm.skippedMoons ? ' · ' + tm.skippedMoons + ' kuuheittoa jäi pöydän ulkopuolelle' : ''), 'dim');
    }
    for (const s of this.ships) {
      let t = s.label() + ': Ld ' + s.ldBase + ' (heitto ' + s.ldRoll + ')';
      if (s.gift) t += ' · Gift ' + s.giftRoll + ': ' + s.gift.fi;
      yield* this.say(t, s.fleet);
    }
    if (this.subplot) {
      yield* this.say('Quest for Knowledge ' + this.subplotRoll + ': ' + this.subplot.fi, this.subplotSide);
    }
    if (this.experimentShip) {
      yield* this.say('Koealus ' + this.experimentShip.short + ': ' + this.experimentShip.experiment.improve.fi +
        ' — sivuvaikutus: ' + this.experimentShip.experiment.side.fi, this.subplotSide);
    }
    if (this.sacredShip) yield* this.say('Pyhä alus: ' + this.sacredShip.short, this.subplotSide);
    if (this.prizeShip) yield* this.say('Palkinto: ' + this.prizeShip.short, this.subplotSide);
    yield* this.say('Aloittajaheitot: ' + this.sideShort('A') + ' ' + this.firstTurnRolls.A + ', ' +
      this.sideShort('B') + ' ' + this.firstTurnRolls.B + ' — ' + this.sideName(this.firstFleet) +
      ' valitsee ensimmäisen vuoron.', 'head');
  }

  /* ------------------------------------------------------- LIIKKUMISVAIHE */
  /** Tuliduellin käskyvaihe. Liikekäskyillä (AAF, CNH, Burn Retros) ei ole
      duellissa merkitystä, joten tarjolla ovat vain gunnery-käskyt: Lock On ja
      Reload Ordnance. Brace toimii normaalisti reaktiona tulitukseen.
      Command check ja sen epäonnistumisen ketjuvaikutus ovat mukana, koska ne
      ovat aito osa Leadership-eroa laivastojen välillä. */
  *duelOrders(fleet) {
    this.phaseName = 'Käskyt';
    this.orderFailed[fleet] = false;
    for (const s of this.aliveOf(fleet)) {
      if (s.orders === 'brace' && !s.braceLock) s.orders = null;
      else if (s.orders !== 'brace') s.orders = null;
      s.boardTarget = null;
      s.ramTarget = null;
    }
    for (const s of this.aliveOf(fleet)) {
      if (s.braceLock) continue;
      const spent = (!s.torpLoaded || !s.bayLoaded);
      const hasOrd = s.profile.weapons.some(w => w.type === 'torpedo' || w.type === 'bay');
      yield* this.tryOrder(s, (spent && hasOrd) ? 'reload' : 'lock', {});
    }
  }

  *movementPhase(fleet) {
    this.phaseName = 'Liikkuminen';
    this.fleetTurnSerial[fleet]++;
    this.resPhase++;
    this.orderFailed[fleet] = false;
    for (const s of this.ships) {
      s.turretMode = null;
      s.fleetDefenceTarget = null;
      s.fleetDefenceCommitted = 0;
    }

    const ships = this.aliveOf(fleet);
    for (const s of ships) {
      s.movedThisTurn = 0;                               // Rulebook s. 62: alle 5 cm = Defences
      // edellisen vuoron brace raukeaa oman liikkumisvaiheen alussa
      if (s.orders === 'brace' && !s.braceLock) s.orders = null;
      else if (s.orders !== 'brace') s.orders = null;
      s.boardTarget = null;
      s.ramTarget = null;
    }

    // Rulebook s. 82: CAP:sta lähdetään oman liikevaiheen alussa
    yield* this.capRelease(fleet);
    yield* this.synapticControl(fleet);
    this.refreshClawGrips();

    /* Komentoyksiköt (E3): muodostelmassa oleva laivue liikkuu yhtenä
       yksikkönä — yksi käsky ja yksi Command check (Rulebook s. 46, 95) —
       mutta alukset liikkuvat yksi kerrallaan (s. 57, 96). Yksittäinen alus
       kulkee täsmälleen entistä polkua. */
    const unitOfShip = new Map();
    for (const u of this.unitsOf(fleet)) for (const m of u.members) unitOfShip.set(m.id, u);
    const ordered = window.BFGAI.moveOrder(this, ships);
    const movedUnits = new Set();
    for (const s of ordered) {
      const u = unitOfShip.get(s.id);
      if (!u || u.members.length <= 1) { yield* this.moveShip(s); continue; }
      if (movedUnits.has(u)) continue;
      movedUnits.add(u);
      yield* this.moveUnit(u, ordered);
      if (this.over) break;
    }
    /* E4 disengage 'auto' (A2-L14, Rulebook s. 56): irtautumistesti liikevaiheen
       lopussa. Oletusdoktriinilla ('never') ei tee mitään. */
    yield* this.disengagePhase(fleet);
    // hulkit ajelehtivat
    for (const s of this.ships) {
      if (s.hulk && !s.dead && s.fleet === fleet &&
          (s.hulkCreatedSerial == null || s.hulkCreatedSerial < this.fleetTurnSerial[fleet])) {
        yield* this.driftHulk(s);
      }
    }
  }

  /* ============================================ IRTAUTUMINEN (E4, A2-L14)
     Rulebook s. 56-57: "in order to disengage, a ship or escort squadron must
     pass a Leadership test at the end of its Movement Phase" (+1 per blast
     marker 5 cm:n sisällä, +3 taivaanilmiö 15 cm:n sisällä, −1 per vihollis-
     alus tai ordnance-markeri 15 cm:n sisällä; 11 ja 12 epäonnistuvat aina).
     Epäonnistunut ei saa ampua, laukaista eikä antaa käskyjä (paitsi Brace)
     tällä vuorolla. Fleets s. 402: Necron "fade out" automaattisesti
     liikevaiheen lopussa. Fleets s. 418: tyranidi tarvitsee ensin synaptic
     control -testin ja sitten Ld-testin hive shipin Leadershipillä. Fleet
     Engagement päättyy kun toinen laivasto on irtautunut tai tuhottu
     (Rulebook s. 143). Päätös on doktriinin (disengage 'auto').
     Rulebook s. 57: escort-laivue testaa yhtenä, mutta capital-laivueen
     alukset irtautuvat ERIKSEEN oman perus-Leadershipinsä varassa ("not the
     highest leadership in the squadron"), ja epäonnistunut putoaa laivueesta
     eikä saa liittyä takaisin. */
  *disengagePhase(fleet) {
    if (this.over) return;
    if (this.doctrine[fleet].disengage !== 'auto') {
      /* RB s. 57: Ld 1 tai alle → pakko yrittää irtautua tai ajaa lähimmälle
         reunalle. 'never'-doktriini (entinen käytös) ei pakota; kirjataan. */
      if (this.aliveOf(fleet).some(s => this.ldForcesDisengage(s))) {
        this.approx('disengage_ld1_forced_missing',
          'alus jonka Leadership on 1 tai alle (Bridge Smashed) ei yritä irtautua eikä aja reunalle, koska ' +
          'doktriini on disengage \'never\' (Rulebook s. 57 vaatisi)');
      }
      return;
    }
    for (const u of this.unitsOf(fleet)) {
      const members = u.members.filter(m => m.alive);
      if (!members.length) continue;
      const capitalSquad = members.length > 1 && members[0].profile.type !== 'Escort';
      const groups = capitalSquad ? members.map(m => [m]) : [members];
      for (const grp of groups) {
        if (!grp.every(m => m.alive)) continue;
        if (grp.some(m => m.grappledWith)) continue;            // boarding-taistelussa kiinni
        /* Fleets s. 420: kynsien otteessa ei saa yrittää irtautua. */
        if (this.clawGripCount && grp.some(m => this.clawPartners(m).length)) continue;
        if (!window.BFGAI.wantsDisengage(this, grp, 'test')) continue;
        yield* this.attemptDisengage(grp);
        if (this.over) return;
      }
    }
  }

  /** RB s. 57: "Any ship or squadron that, through a combination of effects,
      is reduced to Leadership 1 or less must attempt to disengage or move
      toward the closest table edge." Koskee aluksia joilla on oma Ld
      (ei tyranidien vaistolla toimivia bio-aluksia, Fleets s. 416);
      käytännössä kaksi Bridge Smashed -kriittistä (−3 Ld kukin). */
  ldForcesDisengage(ship) {
    if (!ship.alive || ship.rules.instinctive || ship.rules.ldOnlyOnFlagship) return false;
    return ship.ldBase - 3 * ship.critCount('bridge') <= 1;
  }

  /** RB s. 57: irtautumisessa epäonnistunut capital-alus putoaa laivueesta
      eikä voi liittyä takaisin — se saa oman yksittäisen yksikön. */
  dropFromSquad(ship) {
    const sq = ship.squad;
    if (!sq || sq.kind === 'escort' || sq.members.length < 2) return false;
    const i = sq.members.indexOf(ship);
    if (i < 0) return false;
    sq.members.splice(i, 1);
    const solo = { id: sq.id + '-' + ship.id, side: ship.fleet, implicit: true, kind: sq.kind,
      members: [ship], startCount: 1, points: ship.points || 0, aafExtra: null, aafSerial: -1,
      crippledWhenLeft: null, vpApproxNoted: false, droppedFrom: sq.id };
    ship.squad = solo;
    this.squads.push(solo);
    return true;
  }

  *attemptDisengage(members) {
    const lead = members[0];
    const fleet = lead.fleet;
    const st = this.dstats[fleet];
    const who = members.length > 1 ? 'Laivue ' + lead.short + ' ×' + members.length : lead.short;
    if (lead.rules.fadeOut) {
      st.fadeOut++;
      yield* this.leaveTable(members, 'fade out — irtautui automaattisesti liikevaiheen lopussa (Fleets s. 402)');
      return;
    }
    st.disengageTests++;
    let mod = 0;
    const mods = [];
    const blasts = this.blast.filter(b => members.some(m => dist(m, b) <= SIZES.base + SIZES.blast + 5)).length;
    if (blasts) { mod += blasts; mods.push('+' + blasts + ' blast markerit'); }
    if (this.terrain.some(t => members.some(m => this.terrainContains(t, m, 15)))) { mod += 3; mods.push('+3 taivaanilmiö'); }
    const foes = this.enemiesOf(lead).filter(e => members.some(m => dist(m, e) <= 15)).length +
      this.ord.filter(o => o.fleet !== fleet && members.some(m => dist(m, o) <= 15)).length;
    if (foes) { mod -= foes; mods.push('−' + foes + ' vihollista 15 cm:n sisällä'); }
    let ld;
    if (lead.rules.instinctive) {
      let hive = null, best = Infinity;
      for (const m of members) {
        const h = this.nearestSynapse(m);
        if (h && dist(h, m) < best) { best = dist(h, m); hive = h; }
      }
      if (!hive) {
        for (const m of members) m.disengageFailedSerial = this.fleetTurnSerial[fleet];
        st.disengageFailed++;
        yield* this.say(who + ' ei voi irtautua: ei hive shipiä synapsikantamalla (Fleets s. 418).', 'fail');
        return;
      }
      let sld = hive.ld();
      if (this.blastLdPenalty(hive) > 0) sld -= 1;
      if (this.enemyOnOrders(fleet)) sld += 1;
      sld = Math.min(10, sld);
      const t1 = yield* this.ldTest(hive, { ld: sld, kind: 'synapse', unit: members,
        label: hive.short + ' synapsi (irtautuminen) ' + who });
      if (!t1.pass) {
        for (const m of members) m.disengageFailedSerial = this.fleetTurnSerial[fleet];
        st.disengageFailed++;
        yield* this.say(who + ' — irtautuminen epäonnistui: synaptic control ' + t1.roll + ' > ' + sld +
          ' (Fleets s. 418); ei ammu, laukaise eikä anna käskyjä tällä vuorolla.', 'fail');
        return;
      }
      ld = hive.ld();
    } else {
      ld = members.length > 1 ? this.unitLd(members) : lead.ld();
    }
    const eff = Math.min(10, ld + mod);                    // s. 56: 11 ja 12 epäonnistuvat aina
    const t = yield* this.ldTest(lead, { ld: eff, kind: 'disengage', unit: members, label: who + ' irtautuminen' });
    const modTxt = mods.length ? ' (' + mods.join(', ') + ')' : '';
    if (t.pass) {
      yield* this.leaveTable(members, 'irtautui taistelusta: Ld-testi ' + t.roll + ' ≤ ' + eff + modTxt + ' (Rulebook s. 56)');
    } else {
      for (const m of members) m.disengageFailedSerial = this.fleetTurnSerial[fleet];
      st.disengageFailed++;
      /* RB s. 57: capital-laivueesta irtautumaan yrittänyt ja epäonnistunut
         putoaa laivueesta eikä liity takaisin. */
      const dropped = members.length === 1 && lead.profile.type !== 'Escort' && this.dropFromSquad(lead);
      if (dropped) st.squadDrops++;
      yield* this.say(who + ' — irtautuminen epäonnistui: Ld-testi ' + t.roll + ' > ' + eff + modTxt +
        '; ei ammu, laukaise eikä anna käskyjä tällä vuorolla (Rulebook s. 57)' +
        (dropped ? '; putoaa laivueesta eikä voi liittyä takaisin' : '') + '.', 'fail');
    }
  }

  /** Poistaa irtautuneet alukset pöydältä (Rulebook s. 57: "removed from the
      tabletop and may not return"). VP: 10 % / 25 % crippled (s. 123). */
  *leaveTable(members, text) {
    const fleet = members[0].fleet;
    const left = members.filter(m => m.alive);
    for (const m of left) {
      m.crippledWhenLeft = m.crippled;
      m.disengaged = true;
      m.dead = true;
      this.noteSquadLeft(m);
      this.dstats[fleet].disengaged++;
    }
    this.recalculateVP();
    for (const m of left) {
      yield* this.say('⇤ ' + m.label() + ' ' + text + ' — ' + Math.max(0, m.hits) + '/' + m.hitsMax +
        ' vauriopistettä jäljellä.', 'fail');
    }
    this.checkVictory();
  }

  /** Yksittäisen aluksen liike (sama polku kuin ennen laivueita). */
  *moveShip(s) {
    const fleet = s.fleet;
    if (!s.alive) return;
    if (s.grappledWith && !s.grappledWith.alive) {
      s.grappledWith = null;
      s.grappleAttackerId = null;
    }
    if (s.grappledWith) { yield* this.say(s.short + ' on kiinni boarding-taistelussa — ei liiku.', fleet); return; }

    /* Muodostelman ulkopuolella oleva laivueen jäsen hakeutuu takaisin
       (Rulebook s. 96: "must be moved back into formation as soon as
       possible") — tekoäly saa laivuetovereiden sijainnit. */
    /* Fleets s. 416-417: synapsin ulkopuolella oleva bio-alus ei tottele
       pelaajaa vaan Instinctive Behaviour -vuokaaviota. Ehdon 6 vapaa liike
       suunnitellaan ilman muita käskyjä (Reload Ordnance sallii saman liikkeen
       kuin käskytön alus, Rulebook s. 46) — muuten esim. Burn Retrosia varten
       laadittu käännös jäisi tekemättä ja alus ajaisi suoraan reunan yli. */
    const ib = (s.rules.instinctive && !s.underSynapse) ? this.instinctiveOrder(s) : null;
    const mates = this.inSquad(s) ? s.squad.members.filter(m => m !== s && m.alive) : [];
    /* Rulebook s. 96: muodostelmasta pudonnut "may not use special orders the
       squadron uses until it has done so" (TULKINNAT T-E3-3). Koskee vain
       alusta, jolla on eläviä laivuetovereita — laivueen ainoa eloonjäänyt on
       yksinäinen alus (unitOf) ja saa käskyt normaalisti. Tekoäly suunnittelee
       pudonneen liikkeen suoraan ilman käskyä, ettei käskyä varten laadittu
       reitti (esim. Burn Retrosin käännös) jää ajettavaksi ilman käskyä. */
    const outOfFormation = mates.length > 0 && !(s.rules.instinctive && ib);
    const ctx = mates.length ? { mates } : null;
    let plan;
    if (ib && ib.move === 'free') plan = window.BFGAI.planMove(this, s, Object.assign({}, ctx, { forceOrder: ib.order }));
    else if (outOfFormation) plan = window.BFGAI.planMove(this, s, Object.assign({}, ctx, { forceOrder: null }));
    else plan = ctx ? window.BFGAI.planMove(this, s, ctx) : window.BFGAI.planMove(this, s);
    s.ramTarget = plan.ram || null;
    s.ramDone = false;

    if (ib) {
      s.instinct = ib;
      this.applyInstinctiveMove(s, plan, ib);
      yield* this.say('🐛 ' + s.short + ' toimii vaistolla (ehto ' + ib.cond + '): ' +
        (ib.order ? ORDERS[ib.order].fi : 'ei erikoiskäskyä') + '.', s.fleet);
    } else {
      s.instinct = null;
    }

    /* Rulebook s. 96 (ks. yllä): pudonnut ei ota erikoiskäskyjä, mutta
       laivueen ainoa eloonjäänyt ottaa. Brace on reaktio eikä kulje tätä
       kautta, ja vaiston käsky on pakollinen (Fleets s. 417). */
    if (plan.order && outOfFormation) plan.order = null;
    if (plan.order) yield* this.tryOrder(s, plan.order, plan);
    /* Fleets s. 419-420: jo jalustakontaktissa olevaa vihollista saa iskeä
       kontaktiaseilla heti oman vuoron alussa, ja sen jälkeen liike
       tehdään normaalisti. Liikkeen aikana uusi kontakti laukaisee iskun
       executeMovessa (A1-L10). */
    if (this.canContactAttack(s)) yield* this.contactWeapons(s);
    if (!s.alive) return;
    const from = { x: s.x, y: s.y };
    yield* this.executeMove(s, plan);
    if (s.alive && this.canContactAttack(s)) yield* this.contactWeapons(s);
    if (s.alive && this.clawGripCount) yield* this.dragClawPartners(s, from);
    s.unitMovedSerial = this.fleetTurnSerial[fleet];
  }

  /** Laivueen liike (E3, R1 MINIMITOTEUTUS 5). Ensimmäinen liikkuva jäsen
      (tekoälyn liikejärjestyksessä) päättää laivueen käskyn ja tekee yhden
      Command checkin koko laivueelle; vaistolla toimiva tyranidilaivue saa
      vuokaavion tuloksen vertailualukselta (R1 E3) kaikille jäsenille.
      Muut jäsenet suunnittelevat oman liikkeensä samalla käskyllä ja
      muodostelmaa ylläpitäen (Rulebook s. 96: "Individual ships within a
      squadron can manoeuvre freely ... as long as they stay in formation"). */
  *moveUnit(u, ordered) {
    const members = ordered.filter(s => u.members.includes(s));
    /* Koko laivue voi kuolla saman liikevaiheen aikana ennen omaa vuoroaan
       (esim. toisen aluksen räjähdys); kuten moveShip, kuollutta ei liikuteta.
       Aiemmin instinctRef([]) kaatoi pelin (peilipeli siemen 13). */
    if (!members.some(s => s.alive)) return;
    const fleet = members[0].fleet;
    const instinctive = members[0].rules.instinctive && !members[0].underSynapse;
    let ib = null;
    if (instinctive) {
      ib = this.instinctiveOrder(this.instinctRef(members.filter(s => s.alive)));
      yield* this.say('🐛 Laivue ' + members[0].short + ' ×' + members.length + ' toimii vaistolla (ehto ' +
        ib.cond + '): ' + (ib.order ? ORDERS[ib.order].fi : 'ei erikoiskäskyä') + '.', fleet);
    }
    let decided = false;
    let unitOrder = null;
    for (const s of members) {
      if (!s.alive) continue;
      if (s.grappledWith && !s.grappledWith.alive) { s.grappledWith = null; s.grappleAttackerId = null; }
      if (s.grappledWith) { yield* this.say(s.short + ' on kiinni boarding-taistelussa — ei liiku.', fleet); continue; }
      const mates = u.members.filter(m => m !== s && m.alive);
      let plan;
      if (!decided) {
        plan = window.BFGAI.planMove(this, s, (instinctive && ib.move === 'free')
          ? { mates, unit: members, forceOrder: ib.order } : { mates, unit: members });
        if (instinctive) {
          s.instinct = ib;
          this.applyInstinctiveMove(s, plan, ib);
          if (ib.order) yield* this.tryOrder(s, ib.order, plan, members);
        } else {
          s.instinct = null;
          if (plan.order) {
            const want = plan.order;
            yield* this.tryOrder(s, want, plan, members);
            /* Epäonnistunut käsky: laivue liikkuu tavallisesti, joten
               johtaja suunnittelee liikkeensä uudelleen ilman käskyä —
               muuten käskyä varten laadittu reitti (esim. Burn Retrosin
               välitön käännös) hajottaisi muodostelman. */
            if (s.orders !== want) {
              plan = window.BFGAI.planMove(this, s, { mates, unit: members, forceOrder: null });
            }
          }
        }
        unitOrder = (s.orders && s.orders !== 'brace') ? s.orders : null;
        decided = true;
      } else {
        plan = window.BFGAI.planMove(this, s, { mates, unit: members, forceOrder: unitOrder });
        s.instinct = instinctive ? ib : null;
        if (instinctive) this.applyInstinctiveMove(s, plan, ib);
        plan.order = unitOrder;
      }
      s.ramTarget = plan.ram || null;
      s.ramDone = false;
      if (this.canContactAttack(s)) yield* this.contactWeapons(s);
      if (!s.alive) continue;
      const from = { x: s.x, y: s.y };
      yield* this.executeMove(s, plan);
      if (s.alive && this.canContactAttack(s)) yield* this.contactWeapons(s);
      if (s.alive && this.clawGripCount) yield* this.dragClawPartners(s, from);
      s.unitMovedSerial = this.fleetTurnSerial[fleet];
    }
  }

  /** Muuntaa vuokaavion liikkumisrajoitteen konkreettiseksi suunnitelmaksi. */
  applyInstinctiveMove(ship, plan, ib) {
    plan.order = ib.order;
    plan.ram = null;
    /* Vaistolla toimiva alus ei julista boardingia omasta valinnastaan:
       tekoälyn suunnitelman boarding-päätös koski sen omaa liikettä. Vain
       ehto 2 (pakko-boarding) ja ehdon 6 vapaa liike pitävät sen. */
    if (ib.move !== 'free') { plan.board = false; plan.boardPrefer = null; plan.boardCheck = false; }
    const toward = (t) => bearing(ship, t);
    const sp = ship.speed();
    switch (ib.move) {
      case 'turnAway': {
        const ahead = { x: ship.x + Math.cos(ship.heading) * sp, y: ship.y + Math.sin(ship.heading) * sp };
        plan.heading = norm(Math.atan2(ship.y - ahead.y, ship.x - ahead.x));
        plan.dist = sp;
        break;
      }
      case 'board':
        /* Fleets s. 417 ehto 2: "Must move into contact and initiate a
           boarding action if possible." Liike pysähtyy jalustakontaktiin
           (plan.board, executeMove) ja boarding julistetaan vasta kun kontakti
           on saavutettu; jos ei saavuteta, alus saa ampua ja laukaista
           normaalisti ("if possible", A1-L4). Aiemmin boardTarget asetettiin
           etukäteen, alus lensi kohteen ohi ja menetti silti ammuntansa. */
        plan.heading = toward(ib.target);
        plan.dist = sp;
        plan.board = true;
        plan.boardPrefer = ib.target;
        plan.boardCheck = false;              // pakko, ei tekoälyn valinta
        break;
      case 'free':
        /* Fleets s. 417 ehto 6 antaa vain Reload Ordnance -käskyn; liikkeelle
           vuokaavio ei aseta rajoitetta (A1-L15). Tekoälyn liike pysyy. */
        break;
      case 'closeIn': {
        const foes = this.aliveOf(this.other(ship.fleet));
        if (foes.length) {
          const t = foes.slice().sort((a, b) => dist(ship, a) - dist(ship, b))[0];
          plan.heading = toward(t);
        }
        plan.dist = sp;
        break;
      }
      case 'turnTo':
        plan.heading = toward(ib.target);
        plan.dist = sp;
        break;
      case 'hold':
        plan.heading = ship.heading;          // Lock On kieltää kääntymisen
        plan.dist = Math.min(plan.dist, sp);
        break;
      case 'toPlanet':
        if (ib.target) plan.heading = toward(ib.target);
        plan.dist = sp;
        break;
      case 'halfAhead':
      default:
        plan.heading = ship.heading;
        plan.dist = Math.ceil(sp / 2);
        break;
    }
  }

  /** Lähin hive ship (Ld-lähde) annetun aluksen synapsisäteellä.
      "Synapse severed" (Fleets s. 423) estää vain aluksen oman vaiston
      ohittamisen; hive ship on yhä Bracen Ld-lähde (s. 416, TULKINNAT). */
  nearestSynapse(ship) {
    const range = ship.rules.synapseRange || 45;
    let best = null;
    for (const s of this.aliveOf(ship.fleet)) {
      if (s.ldBase <= 0) continue;
      const d = dist(ship, s);
      if (d > range) continue;
      if (!best || d < best.d) best = { ship: s, d };
    }
    return best ? best.ship : null;
  }

  /** SYNAPTIC CONTROL (Fleets s. 416; KORJAUSLISTA P4; A1-L1, A2-L21).
      "each hive ship can make a Command check to change or ignore Instinctive
      Behaviour for themselves or another ship/squadron within 45 cm" — kohde
      on komentoyksikkö (muodostelmassa oleva laivue tai yksittäinen alus),
      ja YKSI onnistunut testi ohjaa koko laivueen. Testi on Command check:
      under fire −1 (testaavan hiven blast markerit) ja +1 jos vihollinen on
      erikoiskäskyillä (Rulebook s. 48), Ld-katto 10, ja re-roll kelpaa.
      Variantit (opts.variants.synapse):
        'chain' (oletus) — hive testaa kohde kerrallaan kunnes ensimmäinen
                epäonnistuu (Rulebook s. 48); toisen hiven epäonnistuminen ei
                estä toista, ja epäonnistunutta kohdetta saa yrittää toinen
                hive ("You may test for synaptic control over a ship which
                failed the test the same turn ... as long as there is another
                Hive ship within range").
        'one'   — yksi yritys per hive ("at least one attempt").
        'full'  — täysi kontrolli: vuokaaviota ei noudateta lainkaan.
      Kohteiden järjestyksen valitsee tekoäly (BFGAI.synapseTargets); ilman
      sitä lähimpänä vihollista olevat ensin, hivet viimeisenä. Fleets s. 423
      "Synapse Severed": aluksen omaa vaistoa ei voi ohittaa, mutta hive voi
      yhä ohjata muita (TULKINNAT T-E2-1). */
  *synapticControl(fleet) {
    const own = this.aliveOf(fleet);
    if (!own.some(s => s.rules.instinctive)) return;
    for (const s of own) s.underSynapse = false;
    const units = this.unitsOf(fleet).filter(u => u.members.some(m => m.rules.instinctive));
    const stats = this.synapseStats || (this.synapseStats = { phases: 0, units: 0, ships: 0, tests: 0, passed: 0 });
    stats.phases++;
    const variant = this.variants.synapse;

    if (variant === 'full') {
      for (const u of units) for (const m of u.members) m.underSynapse = true;
      this.noteSynapseCoverage(fleet, units);
      stats.units += units.length;
      stats.ships += units.reduce((n, u) => n + u.members.length, 0);
      yield* this.say('🧠 Täysi kontrolli (variantti synapse=full): vuokaaviota ei noudateta — ' +
        units.length + ' yksikköä pelaajan ohjauksessa.', fleet);
      return;
    }

    const hives = own.filter(s => s.rules.instinctive && s.ldBase > 0)
      .sort((a, b) => b.ld() - a.ld());
    if (!hives.length) { this.noteSynapseCoverage(fleet, units); return; }

    for (const u of units) {
      u.severed = u.members.some(m => m.hasCrit('synapse'));
      u.ref = this.instinctRef(u.members);
      u.ib = this.instinctiveOrder(u.ref);
    }
    const order = (window.BFGAI && window.BFGAI.synapseTargets)
      ? window.BFGAI.synapseTargets(this, fleet, units.filter(u => !u.severed))
      : this.defaultSynapseOrder(units.filter(u => !u.severed));
    const range = (hive) => hive.rules.synapseRange || 45;
    const label = (u) => u.members.length > 1
      ? 'laivueelle ' + u.members[0].short + ' ×' + u.members.length
      : 'alukselle ' + u.members[0].short;

    for (const hive of hives) {
      if (!hive.alive) continue;
      for (;;) {
        const u = order.find(x => !x.controlled && !x.failedBy.has(hive.id) &&
          x.members.some(m => dist(hive, m) <= range(hive)));
        if (!u) break;
        let ld = hive.ld();
        const mods = [];
        if (this.blastLdPenalty(hive) > 0) { ld -= 1; mods.push('−1 under fire'); }
        if (this.enemyOnOrders(fleet)) { ld += 1; mods.push('+1 enemy contacts'); }
        ld = Math.min(10, ld);
        stats.tests++;
        const t = yield* this.ldTest(hive, { ld, kind: 'synapse', unit: u.members,
          label: hive.short + ' synapsi ' + label(u) });
        const modTxt = mods.length ? ' (' + mods.join(', ') + ')' : '';
        if (t.pass) {
          u.controlled = true;
          stats.passed++;
          for (const m of u.members) m.underSynapse = true;
          yield* this.say('🧠 ' + hive.short + ' — synaptic control ' + label(u) +
            ': Command check ' + t.roll + ' ≤ Ld ' + ld + modTxt + ' ✔', fleet);
        } else {
          u.failedBy.add(hive.id);
          yield* this.say('🧠 ' + hive.short + ' — synaptic control epäonnistui ' + label(u) + ' (' + t.roll +
            ' > Ld ' + ld + modTxt + '); muut hive shipit voivat silti yrittää.', 'fail');
          break;                          // ketju katkeaa tämän hiven osalta (Rulebook s. 48)
        }
        if (variant === 'one') break;
      }
    }
    const ctrl = units.filter(u => u.controlled);
    stats.units += ctrl.length;
    stats.ships += ctrl.reduce((n, u) => n + u.members.length, 0);
    this.noteSynapseCoverage(fleet, units);
  }

  /** E4b laskuri (luku 3.6 ehto 6): synapsikattavuus oman liikevaiheen alussa
      — vaistolla toimivat yksiköt ja alukset, ja niistä kontrollissa olevat. */
  noteSynapseCoverage(fleet, units) {
    const st = this.dstats[fleet];
    for (const u of units) {
      const alive = u.members.filter(m => m.alive && m.rules.instinctive);
      if (!alive.length) continue;
      st.synUnits++;
      st.synShips += alive.length;
      if (alive.some(m => m.underSynapse)) { st.synCtrlUnits++; st.synCtrlShips += alive.filter(m => m.underSynapse).length; }
    }
  }

  /** Synapsikohteiden oletusjärjestys ilman tekoälyä: lähimpänä vihollista
      ensin, hive shipit viimeisenä. Ei kuluta noppaa. */
  defaultSynapseOrder(units) {
    const enemies = this.ships.filter(s => s.alive && units.length && s.fleet !== units[0].members[0].fleet);
    const near = (u) => enemies.length
      ? Math.min(...u.members.map(m => Math.min(...enemies.map(e => dist(m, e))))) : 999;
    const hive = (u) => u.members.some(m => m.ldBase > 0) ? 1 : 0;
    return units.slice().sort((a, b) => (hive(a) - hive(b)) || (near(a) - near(b)));
  }

  /** Laivueen vertailualus vuokaaviolle (R1 E3): jäsen joka on lähimpänä
      lähintä vihollista. */
  instinctRef(members) {
    if (members.length === 1) return members[0];
    const enemies = this.aliveOf(this.other(members[0].fleet));
    if (!enemies.length) return members[0];
    let best = members[0], bestD = Infinity;
    for (const m of members) {
      for (const e of enemies) {
        const d = dist(m, e);
        if (d < bestD) { bestD = d; best = m; }
      }
    }
    return best;
  }

  /** Instinctive Behaviour -vuokaavio, Fleets s. 417. Ehdot luetaan
      järjestyksessä ja ensimmäinen osuva ratkaisee. Palauttaa
      { cond, order, move } jossa move on liikkumisrajoite. */
  instinctiveOrder(ship) {
    const enemies = this.aliveOf(this.other(ship.fleet));
    const nearest = enemies.length
      ? enemies.slice().sort((a, b) => dist(ship, a) - dist(ship, b))[0] : null;
    const inFront = e => e && inArc('F', arcOf(ship, e));
    const inRear = e => e && arcOf(ship, e) === 'A';

    // 1) vaarallinen taivaanilmiö edessä
    /* Fleets s. 417 ehto 1: "Normal movement will take the ship(s) into a
       gas/dust cloud, asteroid field, planetary rings, minefield, warp rift
       or other dangerous celestial phenomena?" Koko normaalin liikkeen reitti
       tarkistetaan, ei vain loppupistettä (A1-L19). Planeetan renkaat ovat
       moottorissa kaasu- tai asteroidivyöhykkeitä (terrain.js); miinakenttiä
       ei ole. */
    const ahead = { x: ship.x + Math.cos(ship.heading) * ship.speed(),
                    y: ship.y + Math.sin(ship.heading) * ship.speed() };
    const danger = this.terrain.some(t => (t.type === 'asteroid' || t.type === 'gas' || t.type === 'rift') &&
      this.terrainSegmentHits(t, ship, ahead, SIZES.base));
    if (danger) return { cond: 1, order: 'br', move: 'turnAway' };

    // 2) lähin vihollinen etukaaressa alle 15 cm — pakko mennä kontaktiin
    //    (voi ohittaa jos alus on aseistettu bio-plasmalla)
    const hasBioPlasma = ship.profile.weapons.some(w => w.bioPlasma && ship.weaponOk(w));
    if (nearest && inFront(nearest) && dist(ship, nearest) < 15 && !hasBioPlasma) {
      return { cond: 2, order: null, move: 'board', target: nearest };
    }
    // 3) lähin vihollinen etukaaressa yli 90 cm
    if (nearest && inFront(nearest) && dist(ship, nearest) > 90) {
      return { cond: 3, order: 'aaf', move: 'closeIn' };
    }
    // 4) lähin vihollinen takakaaressa — vain escortit
    if (ship.profile.type === 'Escort' && nearest && inRear(nearest)) {
      return { cond: 4, order: 'cnh', move: 'turnTo', target: nearest };
    }
    // 5) vihollinen etukaaressa ja toimivan bio-aseen kantamalla
    /* Ehto 5 sanoo "Enemy is in front fire arc ..." — mikä tahansa
       vihollinen, ei vain lähin kuten ehdot 2-4 (A1-L18). */
    const inReach = (e) => {
      const d = dist(ship, e);
      return ship.profile.weapons.some(w => ship.weaponOk(w) &&
        (w.range || 0) >= d && inArc(w.arc || 'F', arcOf(ship, e)));
    };
    if (enemies.some(e => inFront(e) && inReach(e))) return { cond: 5, order: 'lock', move: 'hold' };
    // 6) ordnance kaipaa latausta — vain käsky, ei liikerajoitetta (A1-L15)
    if ((!ship.torpLoaded || !ship.bayLoaded) &&
        ship.profile.weapons.some(w => (w.type === 'torpedo' || w.type === 'bay') && ship.weaponOk(w))) {
      return { cond: 6, order: 'reload', move: 'free' };
    }
    // 7) ei mikään — planeettaa kohti, muuten puoli vauhtia suoraan
    /* Fleets s. 437: escort drone saa ehdossa 7 liikkua planeetan sijaan
       kohti lähintä hive shipiä. */
    if (ship.profile.instinctSeeksHive) {
      const hive = this.aliveOf(ship.fleet)
        .filter(x => x.profile.hive && x.id !== ship.id)
        .sort((a, b) => dist(ship, a) - dist(ship, b))[0];
      if (hive) return { cond: 7, order: null, move: 'toPlanet', target: hive };
    }
    const planet = this.terrain.find(t => t.type === 'planet');
    return { cond: 7, order: null, move: planet ? 'toPlanet' : 'halfAhead', target: planet || null };
  }

  /** Voiko alus iskeä kontaktiaseilla nyt (Fleets s. 419-420): kerran
      vuorossa ("may only attack one ship per turn"), ei crippledinä, eikä
      jo kynsillä kiinni pitävä alus (sen kynnet iskevät loppuvaiheessa). */
  canContactAttack(ship) {
    if (!ship.alive || ship.crippled || ship.clawPrey) return false;
    if (ship.contactAttackSerial === this.fleetTurnSerial[ship.fleet]) return false;
    return ship.profile.weapons.some(w => w.type === 'contact' && ship.weaponOk(w));
  }

  /** Kontaktiaseet: feeder tentacles ja massive claws (Fleets s. 419-420).
      "Once per turn, when the ship moves into contact with an enemy ship"
      — isku tehdään liikkeen AIKANA heti kun jalusta koskettaa vihollista
      (executeMove), ja alus saa sen jälkeen jatkaa liikettään ja ampua
      (A1-L10). Jo kontaktissa olevaa saa iskeä oman vuoron alussa ennen
      liikettä. Kerran vuorossa yhtä kohdetta vastaan; crippled bio-ship ei
      saa käyttää niitä. foe = kohde (liikkeen aikana kosketettu), muuten
      lähin jalustakontaktissa oleva. */
  *contactWeapons(ship, foe) {
    if (!this.canContactAttack(ship)) return;
    const weps = ship.profile.weapons.filter(w => w.type === 'contact' && ship.weaponOk(w));
    if (!foe) {
      foe = this.aliveOf(this.other(ship.fleet))
        .filter(e => dist(ship, e) < SIZES.base * 2 + 0.6)
        .sort((a, b) => dist(ship, a) - dist(ship, b))[0];
    }
    if (!foe || !foe.alive) return;
    ship.contactAttackSerial = this.fleetTurnSerial[ship.fleet];
    if (this.dstats[ship.fleet].firstContactTurn == null) this.dstats[ship.fleet].firstContactTurn = this.turn;

    /* Rulebook s. 47: Brace "can be undertaken ANY time a ship faces taking
       damage before the actual to-hit result is rolled" — myös kynsiä ja
       lonkeroita vastaan (A2-L17). Brace suojaa vauriopisteiltä ja H&R:n
       kriittiseltä (s. 47), joten se tarjotaan ennen ensimmäistä heittoa. */
    yield* this.offerBrace(foe, ship);

    for (const w of weps) {
      if (!foe.alive || !ship.alive) break;
      if (w.mode === 'claws') {
        /* s. 420: 2D6 per kynsipari, 4+ osuu ohittaen kilvet (muttei
           holofieldejä). Kaksi osumaa tarttuu kiinni: ote on oma tilansa
           (ei boarding-lukko), ks. setClawGrip. */
        const pairs = w.pairs || 1;
        let hits = 0;
        for (let i = 0; i < 2 * pairs; i++) if (this.d6() >= 4) hits++;
        yield* this.say('🦴 ' + ship.short + ' iskee massive claws -kynsillä alukseen ' + foe.short +
          ': ' + (2 * pairs) + 'D6 vs 4+ → ' + hits + ' osumaa (ohittaa kilvet).', ship.fleet);
        if (hits > 0) yield* this.applyMixedHits(foe, 0, hits, ship, 'massive claws', w);
        if (hits >= 2 && foe.alive && ship.alive && !ship.clawPrey) {
          this.setClawGrip(ship, foe);
          const mob = this.gripMobility(foe);
          yield* this.say('  Kynnet saivat otteen — ' + ship.short + ' ei päästä irti ennen kuin toinen tuhoutuu (' +
            (mob === 'half' ? foe.short + ' liikkuu puolella nopeudella ja raahaa sitä' :
              this.gripMobility(ship) === 'half' ? ship.short + ' liikkuu puolella nopeudella ja raahaa saalistaan' :
              'kumpikaan ei voi liikkua') + '; molemmat ampuvat puolella teholla).', 'crit');
        }
      } else {
        /* s. 419: D6 — 1-3 tekee sen verran hit-and-run-iskuja,
           4-6 tekee yhden vauriopisteen JA yhden hit-and-runin. */
        const r = this.d6();
        if (r <= 3) {
          yield* this.say('🪱 ' + ship.short + ' iskee feeder tentacles -lonkeroilla alukseen ' + foe.short +
            ': D6 = ' + r + ' → ' + r + ' hit-and-run-iskua.', ship.fleet);
          for (let i = 0; i < r && foe.alive; i++) yield* this.hitAndRun(foe, ship, 'feeder tentacles');
        } else {
          yield* this.say('🪱 ' + ship.short + ' iskee feeder tentacles -lonkeroilla alukseen ' + foe.short +
            ': D6 = ' + r + ' → 1 vauriopiste ja hit-and-run.', ship.fleet);
          /* Fleets s. 303 / s. 402: holofield ja reactive hull pelastavat myös
             tämän vauriopisteen (H&R-osa käsitellään hitAndRunissa). */
          const through = yield* this.specialSaveHits(foe, 1, ship, false);
          if (through > 0) yield* this.damage(foe, through, ship, 'feeder tentacles', undefined, w);
          if (foe.alive) yield* this.hitAndRun(foe, ship, 'feeder tentacles');
        }
      }
    }
  }

  /* ------------------------------------------- MASSIVE CLAWS -OTE (s. 420)
     "If two or more attacks hit, then the vessel has grabbed the target in
     its fearsome grip and will not let go until either it or its prey is
     destroyed. Neither vessel can move if they are of the same class or
     smaller, a larger class vessel may still move but only at half rate ...
     Defence > Battleship > Cruiser > Escort." Molemmat ampuvat puolella
     teholla (Ship.reduceWeapon), Nova Cannon ei ammu, boarding on
     vapaaehtoinen ja kynnet iskevät uudelleen jokaisessa loppuvaiheessa.
     Pitäjällä on clawPrey; saalis voi olla useamman pitäjän otteessa. */
  setClawGrip(holder, prey) {
    holder.clawPrey = prey;
    this.refreshClawGrips();
  }
  /** Vapauttaa otteet joiden osapuoli on tuhottu tai poissa pöydältä. */
  refreshClawGrips() {
    let n = 0;
    for (const s of this.ships) {
      if (!s.clawPrey) continue;
      if (!s.alive || !s.clawPrey.alive) { s.clawPrey = null; continue; }
      n++;
    }
    this.clawGripCount = n;
  }
  /** Aluksen otteen osapuolet: sen oma saalis ja sitä pitelevät alukset. */
  clawPartners(ship) {
    const out = [];
    if (!this.clawGripCount) return out;
    if (ship.clawPrey && ship.clawPrey.alive && ship.alive) out.push(ship.clawPrey);
    for (const s of this.ships) if (s.clawPrey === ship && s.alive && ship.alive) out.push(s);
    return out;
  }
  /** null = ei otetta; 'stuck' = ei liiku itse (samankokoinen tai pienempi
      kuin joku osapuoli); 'half' = liikkuu puolella nopeudella ja raahaa. */
  /** Voiko alus jäädä paikalleen (minimiliike 0) käskyllä order. Sama sääntö
      kuin executeMoveStepsin min-laskenta: Eldar (Fleets s. 302) ja
      DE-cruiserit (s. 342) ilman minimiliikettä, Burn Retros 0 (Rulebook
      s. 46), kynsien otteessa jumissa (Fleets s. 420); All Ahead Full on aina
      täysi matka, muut käskyt (myös Brace) vähintään puolet nopeudesta.
      Tekoäly käyttää tätä boarding-ennusteeseen (P1: sporepilven blast
      marker tulee vain liikkuvalle). Ei noppia, ei tilamuutoksia. */
  canStayPut(ship, order) {
    if (this.clawGripCount && this.gripMobility(ship) === 'stuck') return true;
    if (order === 'aaf') return false;
    if (order === 'br') return true;
    if (ship.profile.fixedMove) return false;              // "no more, no less" (Fleets s. 390, 393, 492)
    return !!ship.profile.freeTurn || (!!ship.rules.noMinMove && ship.profile.type !== 'Escort') ||
      Math.ceil(ship.speed() / 2) <= 0;
  }

  gripMobility(ship) {
    const partners = this.clawPartners(ship);
    if (!partners.length) return null;
    const rank = { Defence: 0, Battleship: 1, Cruiser: 2, Escort: 3 };
    const r = (x) => rank[x.profile.type] != null ? rank[x.profile.type] : 2;
    for (const p of partners) if (r(p) <= r(ship)) return 'stuck';
    return 'half';
  }
  /** Puolella nopeudella liikkunut suurempi alus raahaa otteen osapuolet
      mukanaan (siirto samalla vektorilla, suunta säilyy). */
  *dragClawPartners(ship, from) {
    if (this.gripMobility(ship) !== 'half') return;
    const dx = ship.x - from.x, dy = ship.y - from.y;
    if (Math.abs(dx) + Math.abs(dy) < 1e-6) return;
    for (const p of this.clawPartners(ship)) {
      p.x = Math.max(0.6, Math.min(TABLE.w - 0.6, p.x + dx));
      p.y = Math.max(0.6, Math.min(TABLE.h - 0.6, p.y + dy));
      /* Raahattu alus siirretään suoraan samalla vektorilla: sen siirto ei
         laukaise ordnance-, blast marker-, maasto- eikä alustörmäyskontakteja
         (A1-L10, KORJAUSLISTA P7). */
      this.approx('claws_drag_no_contacts',
        'kynsillä raahattu alus siirretään samalla vektorilla ilman ordnance-, blast marker-, maasto- ' +
        'ja aluskontakteja (Fleets s. 420)');
      yield* this.say(ship.short + ' raahaa kynsillä kiinni olevaa alusta ' + p.short + ' mukanaan.', 'dim');
    }
  }
  /** Loppuvaiheen kynsi-isku (s. 420): "In every End phase roll to attack
      again. Additionally, if any two attacks hit when a vessel is already
      grappled then it takes a third additional hit." Crippled pitäjä ei
      enää iske ("its Massive Claws may no longer attack"), mutta ote säilyy. */
  *clawEndPhaseAttacks() {
    this.refreshClawGrips();
    if (!this.clawGripCount) return;
    for (const holder of this.ships.filter(s => s.clawPrey)) {
      const prey = holder.clawPrey;
      if (!holder.alive || !prey || !prey.alive || holder.crippled) continue;
      const w = holder.profile.weapons.find(x => x.type === 'contact' && x.mode === 'claws' && holder.weaponOk(x));
      if (!w) continue;
      yield* this.offerBrace(prey, holder);
      const pairs = w.pairs || 1;
      let hits = 0;
      for (let i = 0; i < 2 * pairs; i++) if (this.d6() >= 4) hits++;
      const extra = hits >= 2 ? 1 : 0;
      yield* this.say('🦴 ' + holder.short + ' repii otteessaan olevaa alusta ' + prey.short + ': ' + (2 * pairs) +
        'D6 vs 4+ → ' + hits + ' osumaa' + (extra ? ' + 1 lisäosuma (kaksi osui)' : '') + ' (ohittaa kilvet).', holder.fleet);
      if (hits + extra > 0) yield* this.applyMixedHits(prey, 0, hits + extra, holder, 'massive claws', w);
      if (this.over) return;
    }
    this.refreshClawGrips();
  }

  /** Erikoiskäsky aluksella tai laivueella. members = komentoyksikön alukset
      (muodostelmassa oleva laivue); puuttuessa pelkkä alus. Rulebook s. 95:
      "only having to make a single Leadership test to place a whole squadron
      on special orders" — yksi testi, laivueen Ld (escort: yhteinen,
      capital: korkein elossa oleva), under fire jos YKSIKIN jäsen on blast
      markerissa, ja onnistuminen asettaa käskyn kaikille jäsenille. */
  *tryOrder(ship, key, plan, members) {
    const unit = members && members.length > 1 ? members : null;
    const all = unit || [ship];
    const who = unit ? ship.short + ' ×' + unit.length : ship.short;
    if (ship.ordersLocked()) { return; }                  // braceattu edellisellä vuorolla / Sepulchre
    if (key === 'cnh' && ship.profile.noCnh) return;
    /* Rok, hulkit, karavaanit: ei Burn Retrosia; hulk ja Nicassar eivät hyödy All Ahead Fullista (Fleets s. 390,
       393, 492). Hulkin AAF sallisi vain rammauksen 3D6:lla Ld 6:ta vastaan, joten sitä ei käytetä. */
    if (key === 'br' && ship.profile.noBr) return;
    if (key === 'aaf' && ship.profile.noAaf) return;
    /* Necron 8: Inertialess Drive Damaged — "May not use All Ahead Full
       special orders until repaired" (Fleets s. 401). */
    if (key === 'aaf' && ship.hasCrit('nc_drive')) return;
    /* E5: DE ei Burn Retrosia, leech-torpedon osuma estää AAF:n, DE 8
       Superstructure Damaged maksaa D6 = 1 -vaurion yrityksestä, ja DE:n
       Come to New Heading ilman Command checkiä (Fleets s. 342, 344, 347). */
    if (ship.rules.noBurnRetros || ship.crits.length) {
      const e5 = yield* this.e5OrderGate(ship, key, all, who);
      if (e5 === 'deny' || !ship.alive) return;
      if (e5 === 'pass') return;
    }
    const orkAAF = (ship.rules.freeAAF && key === 'aaf');

    if (this.orderFailed[ship.fleet] && !orkAAF) return;  // koko laivasto menetti tilaisuuden
    if (orkAAF && this.orderFailed[ship.fleet]) {
      yield* this.say(who + ' ei pääse All Ahead Fullille — komentoketju on jo sekaisin.', 'dim');
      return;
    }
    const setAll = () => {
      for (const m of all) {
        if (m.ordersLocked()) continue;
        m.orders = key;
        if (key === 'reload') { m.torpLoaded = true; m.bayLoaded = true; m.impalerLoaded = true; }   // + Impaler (Fleets s. 346)
      }
    };

    if (orkAAF) {
      setAll();
      yield* this.say(who + ' painaa punaista nappia — All Ahead Full (ei Command checkiä).', ship.fleet);
      return;
    }

    /* Fleets s. 416: vaistolla toimiva bio-alus saa erikoiskäskyn ILMAN
       Command checkiä. Synapsin läpäissyt saa valita käskyn vapaasti,
       myöskään ilman toista testiä. */
    if (ship.rules.instinctive && (ship.instinct || ship.underSynapse)) {
      setAll();
      yield* this.say(who + ' — ' + ORDERS[key].fi + ' (' +
        (ship.underSynapse ? 'synaptic control' : 'vaisto') + ', ei Command checkiä).', ship.fleet);
      return;
    }

    let ld = unit ? this.unitLd(unit) : ship.ld();
    let mods = [];
    if ((unit ? this.unitBlastPenalty(unit) : this.blastLdPenalty(ship)) > 0) { ld -= 1; mods.push('−1 under fire'); }
    if (this.enemyOnOrders(ship.fleet)) { ld += 1; mods.push('+1 enemy contacts'); }
    if (ship.extendedPenalty && (key === 'lock' || key === 'reload')) { ld -= 1; mods.push('−1 Extended Duty'); }
    // koeauluksen +1 Ld ystäville
    if (this.experimentShip && this.experimentShip.alive &&
        this.experimentShip.experiment.improve.key === 'ld' &&
        this.experimentShip.fleet === ship.fleet &&
        dist(this.experimentShip, ship) <= 15 && this.enemyOnOrders(ship.fleet)) { ld += 1; mods.push('+1 koealus'); }
    ld = Math.min(10, ld);

    const t = yield* this.ldTest(ship, { ld, kind: 'order', unit: all, info: { key },
      label: who + ' ' + ORDERS[key].fi });
    const roll = t.roll;
    const pass = t.pass && roll <= 10;
    if (pass) {
      setAll();
      yield* this.say(who + ' — ' + ORDERS[key].fi + ': Command check ' + roll + ' ≤ ' + ld +
        (mods.length ? ' (' + mods.join(', ') + ')' : '') + ' ✔', ship.fleet);
    } else {
      this.orderFailed[ship.fleet] = true;
      yield* this.say(who + ' — ' + ORDERS[key].fi + ': Command check ' + roll + ' > ' + ld +
        ' ✘ · laivaston muut käskyt peruuntuvat tältä vuorolta.', 'fail');
    }
  }

  enemyOnOrders(fleet) {
    return this.ships.some(s => s.fleet !== fleet && s.alive && s.orders);
  }

  ramLeadershipDice(rammer, target) {
    const rank = { Defence: 0, Battleship: 1, Cruiser: 2, Escort: 3 };
    const a = rank[rammer.profile.type] != null ? rank[rammer.profile.type] : 2;
    const b = rank[target.profile.type] != null ? rank[target.profile.type] : 2;
    return b > a ? 3 : (b === a ? 2 : 1);
  }

  /** Liikkeen suoritus + korjauskierroksen O5 laskuri: "altistunut" liike
      (vihollisen iskuaalto tai torpedosalvo ≤ 40 cm liikkeen alussa) ja
      ajoiko alus sen aikana ordnanceen. Pelkkä kirjanpito: ei noppia eikä
      lokirivejä. */
  *executeMove(ship, plan) {
    const st = this.dstats[ship.fleet];
    const exposed = this.ord.some(m => m.fleet !== ship.fleet && dist(m, ship) <= 40 &&
      (m.kind === 'torp' || (m.kind === 'craft' && (m.markers || []).some(k => !(CRAFT[k.craft] && CRAFT[k.craft].role === 'fighter')))));
    const before = st.ranIntoOrdnance;
    const r = yield* this.executeMoveSteps(ship, plan);
    if (exposed) {
      st.ordExposedMoves++;
      if (st.ranIntoOrdnance > before) st.ordExposedRunIns++;
    }
    return r;
  }

  *executeMoveSteps(ship, plan) {
    const o = ship.orders;
    let desiredHeading = plan.heading != null ? plan.heading : ship.heading;

    /* Eldar: "Before an Eldar ship moves, it may turn to face any direction.
       It always turns before it moves and then remains facing in that
       direction until the start of its next move." (Fleets s. 302)
       Nopeus lasketaan VASTA käännöksen jälkeen, koska se riippuu uudesta
       suunnasta suhteessa aurinkoreunaan. Eldarilla ei myöskään ole
       minimiliikettä. */
    /* A2-L10: Eldarin liike kulkee SAMAN askelluksen läpi kuin muidenkin
       (ordnance-kontaktit, blast markerit, maasto, jalustakontakti, reuna).
       Lock On: "Eldar ships cannot turn for BOTH their movement phases"
       (s. 302-303) — suunta säilyy, mutta liike tehdään (0..nopeus). */
    const eldar = !!ship.profile.freeTurn;
    /* Massive claws -ote (Fleets s. 420): samankokoinen tai pienempi osapuoli
       ei liiku eikä käänny; suurempi liikkuu puolella nopeudella. */
    const gripMob = this.clawGripCount ? this.gripMobility(ship) : null;
    if (eldar) {
      if (o !== 'lock' && gripMob !== 'stuck') {
        ship.heading = desiredHeading;
        ship.pheading = desiredHeading;
      }
      desiredHeading = ship.heading;
    }
    const gravityStart = (eldar || gripMob === 'stuck') ? 0 : this.gravityTurn(ship, desiredHeading);
    let speed = ship.speed();
    /* Fleets s. 342: DE-cruisereilla ei minimiliikettä (E5, T-E5-3). */
    let min = (eldar || (ship.rules.noMinMove && ship.profile.type !== 'Escort')) ? 0 : Math.ceil(speed / 2), max = speed;
    /* Fleets s. 390, 393, 492, 494: tasan 10 cm, "no more, no less". */
    if (ship.profile.fixedMove) { min = speed; max = speed; }
    let extra = 0;
    let inertialess = false;
    let slide = 0, slid = 0, slideCourse = false;          // Rokin AAF-liuku (Fleets s. 393)

    if (o === 'aaf') {
      if (ship.ramTarget) {
        const ramDice = this.ramLeadershipDice(ship, ship.ramTarget);
        /* Ld:ttömän tyranidin rammaus testataan kuten sen muut Ld-testit:
           lähimmän hive shipin Ld 45 cm:n sisältä, muuten 7 (A1-L14,
           TULKINNAT T-E1b-4); muilla aluksen oma Ld. Re-roll kelpaa
           (Fleets s. 11: "Leadership test"). */
        const ramLd = this.leadershipFor(ship) + (ship.profile.ramLdBonus || 0);   // Goffs, Prow Ram (Fleets s. 369, 370)
        this.dstats[ship.fleet].ramAttempts++;
        const ramT = yield* this.ldTest(ship, { ld: ramLd, kind: 'ram', roller: () => this.dice.nd6(ramDice),
          info: { target: ship.ramTarget }, label: ship.short + ' rammaus ' + ramDice + 'D6' });
        const ramRoll = ramT.roll;
        if (ramRoll <= ramLd) {
          ship.ramPrecheck = { roll: ramRoll, dice: ramDice };
        } else {
          yield* this.say(ship.short + ' yritti rammata alusta ' + ship.ramTarget.short +
            ' — ' + ramDice + 'D6 Ld-testi ' + ramRoll + ' > ' + ramLd + ', ohi meni.', 'fail');
          ship.ramTarget = null;
        }
      }
      if (ship.profile.aafSlide) {
        /* Rok, Stryxis, Warsphere (Fleets s. 393): "move an extra 2D6 cm in any direction at the end of their
           move" — suora 10 cm ensin, liuku alla (ei kulkusuuntaan lisättävä matka). */
        slide = this.dice.nd6(2);
      } else if (ship.rules.inertialessDrive) {
        /* Necron inertialess drive (Fleets s. 402): "instead of obeying the
           normal rules for this order the ship gains D6 × 10 cm additional
           movement and can make a turn for every 20 cm it travels. All other
           rules concerning All Ahead Full still apply." */
        inertialess = true;
        extra = this.d6() * 10;
      } else {
        /* Rulebook s. 46, 95: "make one roll for the whole squadron" — laivueen
           ensimmäinen AAF-alus heittää, muut käyttävät samaa lisämatkaa. */
        const sq = (this.inSquad(ship) && !plan.secondMove) ? ship.squad : null;
        const serial = this.fleetTurnSerial[ship.fleet];
        if (sq && sq.aafSerial === serial && sq.aafExtra != null) {
          extra = sq.aafExtra;
        } else {
          extra = this.dice.nd6(ship.profile.aafDice ||
            (ship.underSynapse && ship.rules.aafDiceUnderControl) || ship.rules.aafDice);
          if (sq) { sq.aafExtra = extra; sq.aafSerial = serial; }
        }
        if (ship.hasGift('engines')) extra += this.d6();
      }
      if (gripMob === 'half') extra = extra / 2;          // "only at half rate" (Fleets s. 420)
      max = speed + extra; min = max;                     // täysi matka pakollinen
    } else if (o === 'br') {
      min = 0; max = Math.floor(speed / 2);
    }
    if (gripMob === 'stuck') { min = 0; max = 0; }

    let turnsAllowed = ship.canTurn() ? 1 : 0;
    if (o === 'aaf') turnsAllowed = 0;
    if (o === 'lock') turnsAllowed = 0;
    if (o === 'cnh' && ship.canTurn()) turnsAllowed = 2;
    if (eldar) turnsAllowed = 0;                          // käännös tehtiin jo ennen liikettä
    if (gripMob === 'stuck') turnsAllowed = 0;
    /* Käännösten väli: normaalisti turnDistance (CNH:n toinen käännös);
       inertialess drivella yksi käännös jokaista 20 cm kohti. */
    let turnStep = ship.turnDistance();
    let needBefore = (o === 'br') ? 0 : ship.turnDistance();
    if (inertialess && ship.canTurn()) {
      turnStep = 20; needBefore = 20;
      turnsAllowed = Math.floor(max / 20);
    }

    let want = plan.dist != null ? plan.dist : max;
    let d = Math.max(min, Math.min(max, want));

    // haluttu kurssimuutos
    let delta = norm(desiredHeading - ship.heading);
    const maxT = ship.maxTurnAngle() * D2R;

    /* Pakkoliikkeen reunasuoja. Alus ei koskaan irtaudu taistelusta vahingossa:
       jos aiottu kurssi veisi pöydän reunan yli, haetaan sallitun liikkeen
       sisältä se kurssi joka pysyy pöydällä. Tämä on täysin laillista pelaamista
       (käännös enintään maxTurnAngle, Come to New Headingilla kaksi, ja matka
       minimin ja maksimin välillä) — se on vain jäänyt tekoälyltä tekemättä.
       Todellista irtautumista (plan.disengage) tämä ei estä.

       A2-L30: polku tarkistetaan KOKONAAN samalla mallilla jolla liike alla
       ajetaan — matka ennen ensimmäistä käännöstä, käännös, CNH:n toinen
       käännös vasta turnDistance-matkan jälkeen ja loppumatka. Aiemmin
       tarkistettiin vain ensimmäinen käännös, joten turvallinen CNH saattoi
       vaihtua yhden käännöksen kurssiksi joka vei reunan yli. Pöytä on
       suorakulmio, joten polun kulmapisteiden tarkistus riittää. */
    const clampTurn = (v) => Math.max(-maxT, Math.min(maxT, v));
    const pathOff = (deltaTotal, dist0) => {
      let x = ship.x, y = ship.y, h = ship.heading, rem = dist0, tr = 0, left = deltaTotal, used = 0;
      // sama raja kuin stepAdvancen irtautumistarkistuksessa (pieni pyöristysvara)
      const off = () => x < 0.05 || x > TABLE.w - 0.05 || y < 0.05 || y > TABLE.h - 0.05;
      const adv = (len) => { x += Math.cos(h) * len; y += Math.sin(h) * len; rem -= len; tr += len; return off(); };
      if (used < turnsAllowed && Math.abs(left) > 0.01 && needBefore > 0 && adv(Math.min(needBefore, rem))) return true;
      if (used < turnsAllowed && Math.abs(left) > 0.01 && tr >= needBefore - 1e-6) {
        const t = clampTurn(left); h = norm(h + t); left = norm(left - t); used++;
      }
      while (used < turnsAllowed && Math.abs(left) > 0.01 && rem >= turnStep) {
        if (adv(Math.min(turnStep, rem))) return true;
        const t = clampTurn(left); h = norm(h + t); left = norm(left - t); used++;
      }
      if (rem > 0 && adv(rem)) return true;
      return off();
    };
    if (!plan.disengage && pathOff(delta, d)) {
      const toCenter = norm(Math.atan2(TABLE.h / 2 - ship.y, TABLE.w / 2 - ship.x) - ship.heading);
      const reach = maxT * Math.max(1, turnsAllowed);
      const towardCenter = Math.max(-reach, Math.min(reach, toCenter));
      const dists = [d];
      for (let dd = d - 2.5; dd > min; dd -= 2.5) dists.push(dd);
      if (min < d) dists.push(min);
      let found = null;
      for (const dd of dists) {
        // ensin haluttu kurssi lyhyemmällä matkalla, sitten käännökset
        // keskustan suuntaan jyrkimmästä loivimpaan
        if (dd !== d && !pathOff(delta, dd)) { found = { delta, dd }; break; }
        if (turnsAllowed > 0) {
          for (let k = 1; k >= 0; k -= 0.125) {
            if (!pathOff(towardCenter * k, dd)) { found = { delta: towardCenter * k, dd }; break; }
          }
        }
        if (found) break;
      }
      /* Kun keula osoittaa lähes poispäin keskustasta (|toCenter| ≈ 180°),
         toCenterin etumerkki on käytännössä sattumanvarainen, ja laillinen
         käännös toiseen suuntaan jäisi kokeilematta. Vasta kun keskustan
         puoli ei löydä pakotietä, kokeillaan molempia suuntia ja valitaan
         se, joka poikkeaa vähiten halutusta kurssista (pisin matka ensin). */
      if (!found && turnsAllowed > 0) {
        for (const dd of dists) {
          for (let k = 1; k > 0; k -= 0.125) {
            for (const cand of [reach * k, -reach * k]) {
              if (pathOff(cand, dd)) continue;
              const dev = Math.abs(norm(cand - delta));
              if (!found || dev < found.dev - 1e-9) found = { delta: cand, dd, dev };
            }
          }
          if (found) break;
        }
      }
      if (found) { delta = found.delta; d = found.dd; }
      else if (turnsAllowed > 0) delta = clampTurn(toCenter);
    }

    let budget = d;
    let traveled = 0;
    let slowed = false;
    /* Rulebook s. 69: "If a ship moves through any Blast Markers, it reduces
       its speed that phase by 5cm" — vähennys koskee koko liikettä, ei vain
       kosketuksen jälkeistä osaa. Alus joka VOI hidastaa (ei All Ahead Full)
       tietää markerit etukäteen: polku tarkistetaan ennen liikettä ja
       budjetti pienenee heti. AAF-alus ei voi hidastaa ja pysähtyy
       kosketuspisteeseen, jos se on viimeisten 5 cm:n sisällä (s. 69) —
       se hoituu alla silmukassa kuten ennenkin. (Sääntöauditointi R-3,
       handoff/11.) */
    if (o !== 'aaf' && !ship.rules.blastImmune && !ship.profile.noSpeedLoss && !(ship.hasGift('repulsor') && !ship.hasCrit('shields'))) {
      const sporeFoesPre = this.enemiesOf(ship).filter(e => e.rules.spores && e.sporeCysts() > 0);
      const probe = { x: 0, y: 0 };
      const hitsBlast = () => this.blastContactRaw(probe) > 0 || sporeFoesPre.some(e => e.alive && dist(e, probe) < SIZES.base * 2);
      const pathBlast = (deltaTotal, dist0) => {
        let x = ship.x, y = ship.y, h = ship.heading, rem = dist0, tr = 0, left = deltaTotal, used = 0;
        const adv = (len) => { let gone = 0; while (gone < len - 1e-9) { const s = Math.min(0.5, len - gone); x += Math.cos(h) * s; y += Math.sin(h) * s; gone += s; probe.x = x; probe.y = y; if (hitsBlast()) return true; } rem -= len; tr += len; return false; };
        if (used < turnsAllowed && Math.abs(left) > 0.01 && needBefore > 0 && adv(Math.min(needBefore, rem))) return true;
        if (used < turnsAllowed && Math.abs(left) > 0.01 && tr >= needBefore - 1e-6) { const t = clampTurn(left); h = norm(h + t); left = norm(left - t); used++; }
        while (used < turnsAllowed && Math.abs(left) > 0.01 && rem >= turnStep) { if (adv(Math.min(turnStep, rem))) return true; const t = clampTurn(left); h = norm(h + t); left = norm(left - t); used++; }
        if (rem > 0 && adv(rem)) return true;
        return false;
      };
      if (d > 0 && pathBlast(delta, d)) { slowed = true; budget = Math.max(0, d - 5); }
    }
    let blastDamageRolled = false;
    let blastSeen = false;            // CAP-markerit heittävät blastia vastaan isännän mukana
    let turnsUsed = 0;
    let stop = false;
    let hitEdge = false;
    const asteroidTested = new Set();
    const ordContacted = new Set();   // tämän liikkeen aikana jo ratkaistut ordnance-kontaktit
    /* Fleets s. 422 "A ship flying through spores has to treat it like a blast
       marker" (A2-L15, A1-L20). Sporepilvi on bio-aluksen jalusta: vihollisen
       sporealuksen jalustan kosketus lasketaan blast markeriksi
       (TULKINNAT). Muiden alusten sijainnit eivät muutu tämän liikkeen
       aikana, joten ehdokkaat haetaan kerran. */
    const sporeFoes = this.enemiesOf(ship).filter(e => e.rules.spores && e.sporeCysts() > 0);
    let sporeSeen = false;
    /* Rulebook s. 69: D6 = 6 -vaurio koskee alusta "with a Shield strength of
       0"; ylikuormitetut mutta toimivat kilvet eivät. Sporet suojaavat "in the
       same manner as shields" (Fleets s. 422), joten sporealus heittää vain
       jos sen spore cystit eivät toimi; Kraken (ei sporeja) heittää ja saa
       4+ pelastuksen (s. 435) (A1-L9). */
    const shieldless = () => ship.rules.spores ? ship.sporeCysts() === 0
      : (ship.shieldsMax === 0 || ship.hasCrit('shields'));

    const stepAdvance = function* (amount) {
      // liikuta pienin askelin, tarkista maasto, blast markerit ja kontaktit
      const step = 0.5;
      let moved = 0;
      /* traveled < budget: blast markerien, sporejen ja asteroidien −5 cm
         (Rulebook s. 69) pienentää budjettia kesken askelluksen. Ilman tätä
         ehtoa suora liike (yksi stepAdvance-kutsu) ajoi koko alkuperäisen
         matkan, ja hidastus vaikutti vain käännöksen jälkeisiin osiin. */
      while (moved < amount - 1e-6 && !stop && traveled < budget - 1e-6) {
        const s = Math.min(step, amount - moved);
        ship.x += Math.cos(ship.heading) * s;
        ship.y += Math.sin(ship.heading) * s;
        moved += s; traveled += s;
        ship.movedThisTurn = (ship.movedThisTurn || 0) + s;

        for (const field of this.terrain.filter(t => (t.type === 'asteroid' || t.type === 'rift') &&
          this.terrainContains(t, ship, SIZES.base))) {
          if (asteroidTested.has(field.id)) continue;
          asteroidTested.add(field.id);
          if (field.type === 'rift') {
            yield* this.navigateRift(ship, field);
            stop = true; break;
          }
          if (!slowed) { slowed = true; budget = Math.max(traveled, budget - 5); }
          yield* this.navigateAsteroid(ship, field, o === 'aaf');
          if (!ship.alive) { stop = true; break; }
        }
        if (stop) break;

        const inBlast = this.blastContactRaw(ship) > 0;
        if (inBlast) blastSeen = true;
        const inSpores = sporeFoes.length > 0 && sporeFoes.some(e => e.alive && dist(e, ship) < SIZES.base * 2);
        if (inSpores) sporeSeen = true;
        const blastLike = inBlast || inSpores;
        const repulsorActive = ship.hasGift('repulsor') && !ship.hasCrit('shields');
        /* Necron: "immune to Damage, Leadership and Movement modifiers from
           solar flares, radiation, gas clouds and blast markers" (Fleets s. 402). */
        const blastImmune = !!ship.rules.blastImmune;
        if (!slowed && blastLike && !repulsorActive && !blastImmune && !ship.profile.noSpeedLoss) {
          slowed = true; budget = Math.max(traveled, budget - 5);
        }
        /* Yksi heitto liikettä kohti, kulki alus blast markerien tai sporejen
           läpi ("only makes this roll once per movement", Fleets s. 422). */
        if (!blastDamageRolled && blastLike && !blastImmune && shieldless()) {
          blastDamageRolled = true;
          yield* this.offerBrace(ship, { id: 'blast-' + ship.id, fleet: this.other(ship.fleet) });
          const blastRoll = this.d6();
          if (blastRoll === 6) {
            const via = inBlast ? 'blast markerien' : 'sporepilven';
            /* Kraken: 4+ pelastus myös tätä kuutosta vastaan (Fleets s. 435). */
            const bsv = ship.specialSave();
            const through = (bsv && bsv.coversBlastDamage)
              ? yield* this.specialSaveHits(ship, 1, null, false, { noHolofield: true }) : 1;
            if (through > 0) {
              yield* this.say(ship.short + ' kärsi vaurion liikkuessaan ' + via + ' läpi (D6=6).', 'crit');
              yield* this.damage(ship, 1, null, inBlast ? 'blast marker' : 'sporet');
              if (!ship.alive) { stop = true; break; }
            }
          }
        }
        // Pöydän reunan ylittävä alus disengageaa taistelusta (Rulebook s. 56).
        if (ship.x < 0 || ship.x > TABLE.w || ship.y < 0 || ship.y > TABLE.h) {
          /* Fleets s. 420: "If a ship is grabbed by Massive Claws it cannot
             attempt to disengage until free of them." Reunan ylitystä ei
             estetä otteessa olevalta (P7). */
          if (this.clawGripCount && this.clawPartners(ship).length) {
            this.approx('claws_grip_no_disengage_check',
              'kynsien otteessa oleva alus irtautui pöydän reunan yli, vaikka se ei saisi irtautua ennen ' +
              'vapautumista (Fleets s. 420)');
          }
          hitEdge = true;
          ship.crippledWhenLeft = ship.crippled;
          ship.disengaged = true;
          ship.dead = true;
          stop = true;
          this.noteSquadLeft(ship);
          this.recalculateVP();
          if (plan.disengage) this.dstats[ship.fleet].disengaged++;
          else this.dstats[ship.fleet].edgeExits++;
          yield* this.say('⇤ ' + ship.label() + (plan.disengage
            ? ' irtautui taistelusta pöydän reunan yli (Rulebook s. 56)'
            : ' ajautui pöydän reunan yli — irtautui taistelusta') + ' (' +
            Math.max(0, ship.hits) + '/' + ship.hitsMax + ' vauriopistettä jäljellä).', 'fail');
          break;
        }

        /* E4 luku 4.3 / A2-L20: KAIKKI kontaktiin tulevat vihollisen markerit
           ratkaistaan (Rulebook s. 75), kukin kerran liikettä kohti — aiemmin
           find() palautti vain ensimmäisen, ja pelkkä hävittäjäaalto saattoi
           peittää takanaan olevan rynnäkköaallon (R3 #22). */
        const ordHits = this.ord.filter(m => {
          if (ordContacted.has(m.id)) return false;
          const radius = SIZES.base + (m.kind === 'torp' ? SIZES.torp : SIZES.craft);
          if (dist(ship, m) >= radius) return false;
          if (m.kind === 'craft' && m.fleet === ship.fleet) return false;
          /* Rulebook s. 75: kontakti ratkaistaan liikevaiheessa "when a ship
             moves into ENEMY ordnance". Oma torpedosalvo hyökkää omaan
             alukseen vain kun SALVO liikkuu sen jalustaan ("friend or foe",
             s. 76) — ei kun oma alus ajaa sen päälle (TULKINNAT T-E1b-7).
             Tämä koskee erityisesti Eldarin toista liikettä, joka tehdään
             omien torpedojen liikkeen jälkeen (Fleets s. 303). Oma
             boarding-torpedo ei hyökkää omiin missään tilanteessa (s. 78). */
          if (m.kind === 'torp' && m.fleet === ship.fleet) return false;
          if (m.kind === 'torp' && m.attacked[ship.id] === this.turn) return false;
          return true;
        });
        for (const ordHit of ordHits) {
          if (this.ord.indexOf(ordHit) < 0) continue;
          ordContacted.add(ordHit.id);
          const striking = ordHit.kind === 'torp' ||
            (ordHit.markers || []).some(mm => CRAFT[mm.craft] && CRAFT[mm.craft].role !== 'fighter');
          if (striking) {
            /* E4 laskuri ja kirjanmerkkirivi: alus ajoi vihollisen ordnanceen
               (miina, luku 4.3-4.5). */
            this.dstats[ship.fleet].ranIntoOrdnance++;
            this.dstats[ordHit.fleet].ordnanceRunIns++;
            yield* this.say('⚠ ' + ship.label() + ' ajoi ordnanceen: ' + (ordHit.kind === 'torp'
              ? (ordHit.boarding ? 'boarding-torpedosalvo' : 'torpedosalvo') + ' Str ' + ordHit.str
              : ordHit.markers.length + ' laivueen aalto') + ' (Rulebook s. 75).', ship.fleet);
          }
          yield* this.ordnanceVsShip(ordHit, ship);
          if (!ship.alive) { stop = true; break; }
        }
        if (stop) break;
        // vihollisen jalustakontakti — alukset saavat muuten ohittaa toisensa
        // (BFG on 2D-esitys 3D-avaruudesta), mutta ram ja boarding pysäyttävät
        const hit = this.enemiesOf(ship).find(e => dist(e, ship) < SIZES.base * 2);
        if (hit) {
          /* Fleets s. 419-420: feeder tentacles ja massive claws iskevät
             "when the ship moves into contact", minkä jälkeen alus saa jatkaa
             liikettään — paitsi kun kynnet saavat otteen (A1-L10). */
          if (!plan.secondMove && this.canContactAttack(ship)) {
            yield* this.contactWeapons(ship, hit);
            if (!ship.alive) { stop = true; break; }
            if (ship.clawPrey) { ship.contactShip = hit; stop = true; }
          }
          if (stop) { /* ote pysäytti liikkeen */ }
          else if (ship.ramTarget && ship.ramTarget.id === hit.id && o === 'aaf' && !ship.ramDone) {
            ship.ramContact = hit; stop = true;
          } else if (plan.board) {
            ship.contactShip = hit; stop = true;
          }
        }
      }
      return moved;
    }.bind(this);

    // 1) kääntöä edeltävä matka
    if (turnsUsed < turnsAllowed && Math.abs(delta) > 0.01 && needBefore > 0) {
      yield* stepAdvance(Math.min(needBefore, budget));
    }
    // 2) käännös
    if (!stop && turnsUsed < turnsAllowed && Math.abs(delta) > 0.01 && traveled >= needBefore - 1e-6 &&
        (yield* this.hulkThrusterTurnOk(ship))) {
      const t = Math.max(-maxT, Math.min(maxT, delta));
      ship.heading = norm(ship.heading + t);
      delta = norm(delta - t); turnsUsed++;
      if (ship.profile.moveMode === 'hulk') ship.hulkTurnSerial = this.fleetTurnSerial[ship.fleet];
    }
    // 3) seuraavat käännökset (Come to New Headingin toinen; inertialess drive 20 cm välein)
    while (!stop && turnsUsed < turnsAllowed && Math.abs(delta) > 0.01) {
      const need2 = traveled + turnStep;
      if (budget < need2) break;
      yield* stepAdvance(Math.min(turnStep, budget - traveled));
      if (stop) break;
      const t = Math.max(-maxT, Math.min(maxT, delta));
      ship.heading = norm(ship.heading + t);
      delta = norm(delta - t); turnsUsed++;
    }
    // 4) loppumatka
    if (!stop && budget - traveled > 0) yield* stepAdvance(budget - traveled);
    /* 5) Rokin AAF-liuku (Fleets s. 393): suoran liikkeen jälkeen mihin suuntaan tahansa; jos se vie vähintään
       10 cm muuhun kuin kulkusuuntaan, siitä tulee uusi kulkusuunta. Suunta = tekoälyn plan.slide
       (oletus: haluttu suunta). Sama askellus kuin muulla liikkeellä (ordnance, blast, reuna, kontaktit). */
    if (slide > 0 && !stop && ship.alive && !ship.disengaged) {
      const dir = plan.slide != null ? plan.slide : desiredHeading;
      const course = ship.heading;
      ship.heading = dir;
      budget = traveled + slide;
      slid = yield* stepAdvance(slide);
      slideCourse = slid >= 10 - 1e-6 && Math.abs(norm(dir - course)) > 0.01;
      if (!slideCourse) ship.heading = course;
    }

    if (!ship.disengaged) {
      ship.x = Math.max(0.6, Math.min(TABLE.w - 0.6, ship.x));
      ship.y = Math.max(0.6, Math.min(TABLE.h - 0.6, ship.y));
    }

    let txt = ship.short + ' liikkui ' + traveled.toFixed(0) + ' cm';
    if (turnsUsed) txt += ', käännös ' + turnsUsed + '×';
    if (gravityStart) txt += ', painovoimakäännös ' + Math.round(Math.abs(gravityStart) * R2D) + '°';
    if (o) txt += ' [' + ORDERS[o].fi + (o === 'aaf' && !slide ? ' +' + extra + ' cm' + (inertialess ? ' inertialess drive' : '') : '') + ']';
    if (eldar) txt += ' · aurinkoreuna ' + this.sunEdge + ', nopeus ' + speed + ' cm' + (plan.secondMove ? ' (toinen liike)' : '');
    if (slide) txt += ' · liuku ' + slid.toFixed(0) + '/' + slide + ' cm' + (slideCourse ? ', uusi kulkusuunta' : '') + ' (Fleets s. 393)';
    if (slowed) txt += ' · maasto/blast markerit −5 cm';
    if (hitEdge) txt += ' · pöydän reunassa';
    if (ship.ramContact) txt += ' · pysähtyi kontaktiin';
    else if (ship.contactShip) txt += ' · jalustakontakti';
    yield* this.say(txt, ship.fleet);

    // ramming
    if (ship.ramContact) {
      const rammed = ship.ramContact;
      yield* this.resolveRam(ship, rammed);
      ship.ramContact = null;
      // A successful ram does not end All Ahead Full movement.
      if (ship.alive && budget - traveled > 0) {
        stop = false;
        yield* stepAdvance(budget - traveled);
        yield* this.say(ship.short + ' jatkoi rammauksen jälkeen täyden liikkeensä (' +
          traveled.toFixed(0) + ' cm).', ship.fleet);
      }
    }
    if (!ship.alive) return;
    const gravityEnd = gripMob === 'stuck' ? 0 : this.gravityTurn(ship, desiredHeading);
    if (gravityEnd) {
      yield* this.say(ship.short + ' käytti painovoimakentän ilmaiseen ' +
        Math.round(Math.abs(gravityEnd) * R2D) + '° loppukäännökseen.', ship.fleet);
    }
    /* Fleets s. 422: "If it ends its movement on a ship with spores, it
       places a blast marker in contact with it (this should be placed so
       that it does not contact the Tyranid ship)." Yksi markeri liikettä
       kohti, aluksen kauemmalle puolelle bio-aluksesta katsottuna. */
    if (sporeSeen && !ship.disengaged) {
      const on = sporeFoes.find(e => e.alive && dist(e, ship) < SIZES.base * 2);
      if (on) {
        const d0 = dist(on, ship);
        const a = d0 > 0.01 ? bearing(on, ship) : norm(ship.heading + Math.PI);
        const r = SIZES.base + SIZES.blast - 0.15;
        this.addBlast(ship.x + Math.cos(a) * r, ship.y + Math.sin(a) * r);
        yield* this.say(ship.short + ' pysähtyi aluksen ' + on.short + ' sporepilveen — blast marker sen kylkeen (Fleets s. 422).', 'dim');
      }
    }
    // boarding-julistus: alus on kontaktissa liikkeen päätteeksi
    if (plan.board && !ship.boardTarget) {
      const near = (e) => dist(e, ship) < SIZES.base * 2 + 0.5;
      /* Vaiston ehto 2 boardaa kohteensa jos se on kontaktissa, muuten
         ensimmäisen kontaktissa olevan (Fleets s. 417). */
      let t = (plan.boardPrefer && plan.boardPrefer.alive && near(plan.boardPrefer))
        ? plan.boardPrefer : this.enemiesOf(ship).find(near);
      /* P1 (tarkastus K3): tekoälyn oma boarding-päätös (board 'auto',
         plan.boardCheck) vahvistetaan julistushetkellä samalla kaavalla
         todellisesta tilasta — "declared in the Movement Phase when contact is
         made" (Rulebook s. 89). Liike on voinut muuttaa asetelmaa: Burn Retros
         epäonnistui, sporepilven blast marker kylkeen (Fleets s. 422) tai
         kontaktissa onkin eri alus. Vaiston pakko-boarding (Fleets s. 417
         ehto 2) ja 'always' eivät kulje tätä kautta. Ei noppia. */
      if (t && plan.boardCheck && window.BFGAI && window.BFGAI.confirmBoarding) {
        t = window.BFGAI.confirmBoarding(this, ship, plan, this.enemiesOf(ship).filter(near));
      }
      if (t) {
        ship.boardTarget = t;
        yield* this.say('⚓ ' + ship.short + ' julistaa BOARDING-hyökkäyksen alukseen ' + t.short +
          ' — ei ammu eikä laukaise ordnancea tällä vuorolla.', ship.fleet);
      }
    }
    ship.contactShip = null;
    yield* this.capFollow(ship, blastSeen);
  }

  /** CAP liikkuu isäntänsä mukana (Rulebook s. 81). Jos isäntä kohtasi blast
      markereita, jokainen CAP-markeri heittää erikseen ("roll once per
      squadron marker") ja kuutonen poistaa sen (s. 75). */
  *capFollow(ship, blastSeen) {
    const waves = this.capWavesOf(ship, true);
    if (!waves.length) return;
    if (blastSeen) {
      let lost = 0;
      for (const wave of waves) {
        const before = wave.markers.length;
        wave.markers = wave.markers.filter(() => this.d6() !== 6);
        lost += before - wave.markers.length;
        if (!wave.markers.length) this.remove(wave);
      }
      if (lost) yield* this.say('CAP-markerit ajautuivat blast markereihin aluksen ' + ship.short +
        ' mukana: ' + lost + ' laivuetta tuhoutui (D6 = 6).', 'dim');
    }
    /* s. 81: isännän mukana kuljettu matka tämän liikevaiheen aikana
       (capMovedTooFar, K6). Eldarin toinen liike lasketaan samaan. */
    for (const wave of waves) {
      wave.capFollowSerial = this.fleetTurnSerial[ship.fleet];
      wave.capFollowDist = ship.movedThisTurn || 0;
    }
    this.syncCap(ship);
  }

  /** Ork hulkin "Target thruster assemblies!" (Fleets s. 391): "must roll higher than the number of thruster
      damage criticals it has suffered on a D6 in order to turn". Muille aina true ilman noppaa. */
  *hulkThrusterTurnOk(ship) {
    const n = ship.hulkMods ? ship.hulkMods.thrust : 0;
    if (!n) return true;
    const r = this.d6();
    if (r > n) return true;
    yield* this.say(ship.short + ' ei saanut käännettyä: thrusterit D6 = ' + r + ' ≤ ' + n + ' (Fleets s. 391).', 'fail');
    return false;
  }

  /** Rok, Warsphere, Nicassar (Fleets s. 393, 494, 492): nollaan pudotessa "replaced by 4 Blast markers", ei
      katastrofiheittoa eikä hylkyä. */
  *breakUp(target, attacker) {
    if (target.dead) return;
    target.hits = 0;
    target.dead = true;
    target.hulk = false;
    target.blazing = false;
    target.orders = null;
    target.crippledFlagged = true;
    const r = SIZES.blast;
    for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
      this.addBlast(target.x + Math.cos(target.heading + a) * r, target.y + Math.sin(target.heading + a) * r);
    }
    this.recalculateVP();
    yield* this.say('☠ ' + target.label() + ' HAJOSI — tilalle 4 blast markeria (ei katastrofiheittoa).', 'kill');
  }

  /** Space hulkin katastrofi (Fleets s. 391): drifting/blazing ennallaan; plasma drive overload ei vahingoita
      lähialuksia vaan hulk hajoaa D3×5 cm leveäksi ja pitkäksi asteroidikentäksi; warp drive implosion
      heittää sen warpiin ja tilalle tulee warp rift (D3×5 × D3×10 cm, s. 45), jonka sisällä olevat
      alukset navigoivat heti. */
  *spaceHulkBreakup(target, roll) {
    target.dead = true;
    target.blazing = false;
    const id = 'hulk-' + target.id;
    if (roll <= 11) {
      const w = this.d3() * 5, l = this.d3() * 5;
      this.terrain.push({ id, type: 'asteroid', name: 'Hulkin jäänteet', x: target.x, y: target.y,
        rx: l / 2, ry: w / 2, angle: target.heading, generated: true });
      yield* this.say('☠☠ ' + target.label() + ' — 2D6 = ' + roll + ': PLASMA DRIVE OVERLOAD — hulk repeytyy ' +
        l + ' × ' + w + ' cm asteroidikentäksi, lähialukset eivät kärsi (Fleets s. 391).', 'kill');
      return;
    }
    const rift = { id, type: 'rift', name: 'Hulkin warp rift', x: target.x, y: target.y,
      rx: this.d3() * 10 / 2, ry: this.d3() * 5 / 2, angle: target.heading, generated: true };
    this.terrain.push(rift);
    yield* this.say('☠☠☠ ' + target.label() + ' — 2D6 = 12: WARP DRIVE IMPLOSION — hulk syöksyy warpiin, tilalle warp rift ' +
      (rift.rx * 2) + ' × ' + (rift.ry * 2) + ' cm (Fleets s. 391).', 'kill');
    for (const s of this.ships) {
      if (!s.alive || !this.terrainContains(rift, s, SIZES.base)) continue;
      yield* this.navigateRift(s, rift);
      if (this.over) return;
    }
  }

  /** Ork hulkin kriittiset (Fleets s. 391). Hyökkääjän puolen D6: 1-2 high energy (D6: lanssi −1 / kilpi −1 /
      turretti −1), 3-4 osuman kaaren asekeskittymä (D6: hangaari −1, ei keula/perä / torpedo −1, ei perä /
      patteri −2 FP), 5-6 thrusterit. Soveltumaton → seuraava rivi ("next higher level"). Ei korjata.
      Patteri-FP kohdistuu kaaren suurimpaan patteriin (TULKINNAT T-ORK-2). */
  orkHulkCritical(target, attacker) {
    const hm = target.hulkMods || (target.hulkMods = { w: {}, thrust: 0, n: 0 });
    const arc = attacker && attacker.x != null ? arcOf(target, attacker) : 'F';
    const ws = target.profile.weapons;
    const left = (w, v) => Math.max(0, v - (hm.w[w.id] || 0));
    const maxOf = (w, k) => (w[k + 'Dice'] ? w[k + 'Dice'].n * 6 + (w[k + 'Dice'].plus || 0) : (w[k] || 0));
    const lance = ws.find(w => w.type === 'lance' && left(w, w.str || 0) > 0);
    const bayLoc = arc === 'L' ? 'port' : (arc === 'R' ? 'starboard' : null);
    const bay = bayLoc ? ws.find(w => w.type === 'bay' && w.loc === bayLoc &&
      left(w, target.variableBayCapacity[w.id] != null ? target.variableBayCapacity[w.id] : maxOf(w, 'bays')) > 0) : null;
    const torp = arc !== 'A' ? ws.find(w => w.type === 'torpedo' && w.arc === arc && left(w, maxOf(w, 'str')) > 0) : null;
    const bats = ws.filter(w => w.type === 'battery' && w.arc === arc && left(w, maxOf(w, 'fp')) > 0)
      .sort((a, b) => maxOf(b, 'fp') - maxOf(a, 'fp'));
    const rows = [
      { ok: !!lance, key: 'lance', fi: 'dorsal lance −1', apply: () => { hm.w[lance.id] = (hm.w[lance.id] || 0) + 1; } },
      { ok: target.shieldsMax > 0, key: 'shield', fi: 'kilvet −1', apply: () => { target.shieldsMax--; } },
      { ok: target.turretsMax > 0, key: 'turret', fi: 'turretit −1', apply: () => { target.turretsMax--; } },
      { ok: !!bay, key: 'bay', fi: 'hangaari −1 (' + bayLoc + ')', apply: () => { hm.w[bay.id] = (hm.w[bay.id] || 0) + 1; } },
      { ok: !!torp, key: 'torp', fi: 'torpedot −1 (' + arc + ')', apply: () => { hm.w[torp.id] = (hm.w[torp.id] || 0) + 1; } },
      { ok: bats.length > 0, key: 'bat', fi: 'patteri −2 FP (' + arc + ')', apply: () => { hm.w[bats[0].id] = (hm.w[bats[0].id] || 0) + 2; } },
      { ok: true, key: 'thrust', fi: 'thrusterit (käännös vaatii D6 > ' + (hm.thrust + 1) + ')', apply: () => { hm.thrust++; } },
    ];
    const r1 = this.d6(), r2 = r1 <= 4 ? this.d6() : 0;
    let i = r1 <= 2 ? (r2 <= 2 ? 0 : r2 <= 4 ? 1 : 2) : (r1 <= 4 ? (r2 <= 2 ? 3 : r2 <= 4 ? 4 : 5) : 6);
    while (!rows[i].ok) i++;
    rows[i].apply();
    hm.n++;
    return { roll: r1 * 10 + r2, def: { key: 'hulk_' + rows[i].key, name: 'Space hulk', fi: rows[i].fi + ' (Fleets s. 391)' }, extra: 0 };
  }

  *driftHulk(s) {
    const d = this.dice.nd6(4);
    const from = { x: s.x, y: s.y };
    s.x += Math.cos(s.heading) * d;
    s.y += Math.sin(s.heading) * d;
    this.addBlast(s.x, s.y);
    if (s.x < 0 || s.x > TABLE.w || s.y < 0 || s.y > TABLE.h) {
      s.dead = true;
      yield* this.say('Hylky ' + s.short + ' ajelehti pois pöydältä.', 'dim');
      return;
    }
    const terrainHit = this.terrainDestroysHulkOnSegment(from, s);
    if (terrainHit) {
      s.dead = true;
      yield* this.say('Hylky ' + s.short + ' ajelehti kohteeseen ' + terrainHit.name + ' ja tuhoutui.', 'kill');
      return;
    }
    if (s.blazing) {
      yield* this.say((s.rules.catastrophicTable === 'tyranid' ? 'Kouristeleva raato ' : 'Palava hylky ') +
        s.short + ' ajelehti ' + d + ' cm — uusi katastrofiheitto.', 'dim');
      yield* this.catastrophic(s, null, true);
    } else {
      yield* this.say('Hylky ' + s.short + ' ajelehti ' + d + ' cm.', 'dim');
    }
  }

  /* ------------------------------------------------------------- RAMMAUS */
  *resolveRam(ship, target) {
    const ramDice = ship.ramPrecheck ? ship.ramPrecheck.dice : this.ramLeadershipDice(ship, target);
    const ramLd = this.leadershipFor(ship) + (ship.profile.ramLdBonus || 0);   // tyranidin drone: hiven Ld tai 7 (A1-L14); Goffs, Prow Ram
    const roll = ship.ramPrecheck ? ship.ramPrecheck.roll
      : (yield* this.ldTest(ship, { ld: ramLd, kind: 'ram', roller: () => this.dice.nd6(ramDice),
          info: { target }, label: ship.short + ' rammaus ' + ramDice + 'D6' })).roll;
    ship.ramPrecheck = null;
    if (roll > ramLd) {
      yield* this.say(ship.short + ' yritti rammata alusta ' + target.short + ' — ' + ramDice +
        'D6 Ld-testi ' + roll + ' > ' + ramLd + ', ohi meni.', 'fail');
      return;
    }
    yield* this.say('💥 ' + ship.short + ' RAMMAA aluksen ' + target.short + '! (' + ramDice +
      'D6 Ld ' + roll + ' ≤ ' + ramLd + ')', 'crit');
    this.effect({ type: 'ram', x: target.x, y: target.y });

    /* Fleets s. 304: "Eldar must determine if they wish to brace against
       damage they may face BEFORE rolling their holofield save" — Brace
       päätetään ennen pelastusheittoa (ja ennen rammausnoppia, RB s. 47). */
    yield* this.offerBrace(target, ship);

    /* Fleets s. 303: holofieldit "save once against the ramming or boarding
       attempt, NOT against any damage suffered if this save fails".
       Onnistunut pelastus kumoaa koko rammausyrityksen (ks. TULKINNAT.md):
       törmäystä ei synny, joten kumpikaan ei ota vauriota. */
    const holo = target.specialSave();
    if (holo && holo.perAttempt) {
      const save = this.d6();
      if (save >= holo.need) {
        if (holo.blast) this.blastOnShields(target, ship, 1);
        yield* this.say('  ✦ ' + target.short + ' — ' + holo.name + ' torjui rammausyrityksen (' +
          save + ' ≥ ' + holo.need + ').', 'dim');
        ship.ramDone = true;
        return;
      }
      yield* this.say('  ' + target.short + ' — ' + holo.name + ' ei torjunut rammausta (' + save + ').', 'dim');
    }

    // hyökkääjä: 1D6 per aloitusvaurio, osuma ≥ kohteen panssari, kilvet eivät auta
    const arm = armourFacing(target, ship);
    let hits = 0;
    const attackDice = ship.profile.ramDice || ship.hitsMax;
    for (let i = 0; i < attackDice; i++) if (this.d6() >= arm) hits++;
    /* Prow Ram (Fleets s. 370-371): "causes 1Hp before rolling to inflict damage". */
    if (ship.profile.prowRam) hits += 1;
    yield* this.say('  ' + attackDice + 'D6 vs panssari ' + arm + '+ → ' + hits + ' osumaa' +
      (ship.profile.prowRam ? ' (+1 Prow Ram)' : '') + ' (kilvet eivät suojaa).', 'hit');
    /* Fleets s. 402: reactive hull "used ANY time the ship faces taking
       damage" — pelastus jokaista rammausosumaa vastaan. Holofieldin
       pelastus on jo heitetty kerran yritystä kohti yllä. */
    if (hits > 0 && !(holo && holo.perAttempt)) hits = yield* this.specialSaveHits(target, hits, ship, false);
    yield* this.damage(target, hits, ship, 'ram');

    // Rammaaja voi braceata vastaiskua vastaan. Keula-keula-osumassa
    // puolustaja käyttää täyttä lähtö-Damagea, muuten puolta.
    if (ship.alive) yield* this.offerBrace(ship, target);
    const arm2 = braceArmour(ship, ship.profile.armour.front);   // Necron bracessa 4+ (Fleets s. 402)
    let hits2 = 0;
    const headOn = arcOf(target, ship) === 'F';
    const n2 = headOn ? target.hitsMax : Math.floor(target.hitsMax / 2);
    for (let i = 0; i < n2; i++) if (this.d6() >= arm2) hits2++;
    yield* this.say('  Vastaisku ' + n2 + 'D6' + (headOn ? ' (keula-keula)' : '') +
      ' vs ' + arm2 + '+ → ' + hits2 + ' osumaa rammaajaan.', 'hit');
    const rammerSave = ship.specialSave();
    if (hits2 > 0 && ship.alive && !(rammerSave && rammerSave.perAttempt)) {
      hits2 = yield* this.specialSaveHits(ship, hits2, target, false);
    }
    yield* this.damage(ship, hits2, target, 'ram');
    ship.ramDone = true;
  }

  /* --------------------------------------------------------- AMPUMAVAIHE */
  *shootingPhase(fleet) {
    this.phaseName = 'Ampuminen';
    for (const s of this.ships) s.braceBlocked = null;
    for (const s of this.aliveOf(fleet)) s.variableBayCapacity = {};
    // laivaston yhteinen painopistekohde: hajautettu tuli hukkuu kilpiin,
    // koska kilvet imevät osumia jokaisessa ampumavaiheessa erikseen
    this.focus = window.BFGAI.pickFocus(this, fleet);

    /* Rulebook s. 99: "squadrons combine their firing together" — laivue
       ampuu yhtenä (squadShoots); yksittäinen alus kuten ennen. */
    /* Rulebook s. 57: irtautumisessa epäonnistunut ei ammu eikä laukaise. */
    const failedDisengage = (s) => s.disengageFailedSerial === this.fleetTurnSerial[fleet];
    /* AI v3 fireOrder (T-K-5): kaksi läpikäyntiä — ensin lanssit (tai patterit), sitten loput. Nova ammutaan
       ensimmäisellä läpikäynnillä; kohteenvalinnan Ld-testi heitetään kerran alusta (ship._fireLd). */
    const fo = this.doctrine[fleet].fireOrder;
    const passes = fo === 'lancesFirst' ? ['lance', 'rest'] : fo === 'gunneryFirst' ? ['rest', 'lance'] : [null];
    for (let pi = 0; pi < passes.length; pi++) {
      this.fireFilter = passes[pi];
      this.firePassIndex = pi;
      const shotUnits = new Set();
      for (const s of this.aliveOf(fleet)) {
        if (s.boardTarget || s.grappledWith || failedDisengage(s)) continue;
        const unit = this.inSquad(s)
          ? this.unitOf(s).filter(m => m.alive && !m.boardTarget && !m.grappledWith && !failedDisengage(m)) : [s];
        if (unit.length > 1) {
          if (shotUnits.has(s.squad)) continue;
          shotUnits.add(s.squad);
          yield* this.squadShoots(unit);
        } else yield* this.shipShoots(s);
        if (this.over) { this.fireFilter = null; return; }
      }
    }
    this.fireFilter = null;
    // ordnance laukaistaan ampumavaiheen lopussa
    for (const s of this.aliveOf(fleet)) {
      const eligible = this.carrierEligible(s);
      if (eligible) this.dstats[fleet].carrierTurns++;
      if (s.boardTarget || s.grappledWith || failedDisengage(s)) continue;
      const before = eligible ? this.ord.length : 0;
      yield* this.launchOrdnance(s);
      if (eligible && this.ord.slice(before).some(o => o.kind === 'craft' && o.owner === s.id)) {
        this.dstats[fleet].carrierLaunchTurns++;
      }
    }
  }

  /** E4b laskuri (luku 3.6 ehto 1): onko kantoaluksella tässä laukaisuvaiheessa
      toimivia hangaareja ja tilaa markerikatossa? Ei kuluta noppaa: laivastot
      joiden hangaarivahvuus heitetään (orkkien baysDice) jätetään pois, koska
      kapasiteetin laskeminen heittäisi sen etuajassa. */
  carrierEligible(s) {
    if (!s.alive || !this.enemiesOf(s).length) return false;
    const bays = s.profile.weapons.filter(w => w.type === 'bay' && s.weaponOk(w));
    if (!bays.length || bays.some(w => w.baysDice)) return false;
    if (this.ships.some(x => x.fleet === s.fleet && x.profile.weapons.some(w => w.type === 'bay' && w.baysDice))) return false;
    if (s.reduceOrdnance(bays.reduce((n, w) => n + (w.bays || 0), 0)) <= 0) return false;
    const cap = this.launchCapacity(s.fleet);
    const inPlay = this.ord.filter(o => o.fleet === s.fleet && o.kind === 'craft')
      .reduce((n, o) => n + o.markers.length, 0);
    return inPlay < cap;
  }

  /** Fleets s. 400: monikaarinen lightning arc "can be split between its fire
      arcs in any way the player desires". Malli ampuu koko FP:n yhteen
      kohteeseen, mikä on laillista; pelaajan jako-optio puuttuu. Kirjataan
      approksimaatio, kun aseen toisessa kaaressa olisi ollut kohde (P7). */
  noteArcSplit(ship, w, target, cands) {
    if (!w.lightningArc || !w.arc || w.arc.length < 2 || !target) return;
    const a0 = arcOf(ship, target);
    if (cands.some(c => c !== target && arcOf(ship, c) !== a0)) {
      this.approx('lightning_arc_no_split',
        'lightning arcin FP:tä ei jaeta kaarien kesken (Fleets s. 400); koko FP ammutaan yhteen kohteeseen');
    }
  }

  *shipShoots(ship) {
    const enemies = this.enemiesOf(ship);
    if (!enemies.length) return;
    const asteroid = this.terrainAt(ship, 'asteroid', SIZES.base);

    if (ship.profile.alternateProw && ship.torpLoaded) {
      const bombardment = ship.profile.weapons.find(w => w.type === 'bombardment' && w.alternateProw);
      ship.alternateProwMode = window.BFGAI.alternateProwMode
        ? window.BFGAI.alternateProwMode(this, ship, bombardment, enemies)
        : 'torpedo';
    } else ship.alternateProwMode = null;

    // Kaikki saman aluksen aseet ovat samanaikaisia: myös Nova Cannonin tämän
    // tulituksen aikana luomat markerit jätetään sarakesiirroista pois.
    this.gunneryBlastSnapshot = { shipId: ship.id, markers: this.blast.slice() };

    // nova cannon ensin
    for (const w of ship.profile.weapons) {
      if (w.type !== 'nova' || !ship.weaponOk(w)) continue;
      if (this.fireFilter && this.firePassIndex > 0) continue;       // AI v3: nova vain ensimmäisellä läpikäynnillä
      if (asteroid) continue;
      if (ship.crippled) continue;
      if (ship.orders && B.NO_NOVA[ship.orders]) continue;
      /* Fleets s. 420: kynsien otteessa "nova cannon and similar special
         weapons cannot fire". */
      if (this.clawGripCount && this.clawPartners(ship).length) continue;
      yield* this.fireNova(ship, w);
      if (this.over) return;
    }

    let ldTestUsed = false, ldTestPassed = false;
    const ldKey = this.fleetTurnSerial[ship.fleet];
    if (this.fireFilter && ship._fireLd && ship._fireLd.k === ldKey) { ldTestUsed = ship._fireLd.used; ldTestPassed = ship._fireLd.passed; }
    for (const w of ship.profile.weapons) {
      if (w.type !== 'battery' && w.type !== 'lance' && w.type !== 'bombardment') continue;
      if (this.fireFilter === 'lance' && w.type !== 'lance') continue;       // AI v3 fireOrder
      if (this.fireFilter === 'rest' && w.type === 'lance') continue;
      if (!ship.weaponOk(w)) continue;
      if (asteroid && (ship.crippled || ship.orders === 'brace')) continue;
      if (w.alternateProw && (!ship.torpLoaded || ship.alternateProwMode !== 'bombardment')) continue;
      const rng = Math.min(ship.weaponRange(w), asteroid ? 10 : Infinity);

      /* Sääntöauditointi A-1 (handoff/11): saman aluksen aiempi ase on voinut
         tuhota kohteen — tuhoutunut tai hylkuuntunut alus ei ole enää ehdokas,
         vaan seuraava ase valitsee elävistä (Rulebook s. 60: aseet voivat
         ampua eri kohteita; lähin ei vaadi Ld-testiä). */
      const cands = enemies.filter(e => {
        if (!e.alive) return false;
        const dd = dist(ship, e);
        if (dd > rng) return false;
        if (this.hulkBlocksLos(ship, e)) return false;
        const hitArc = arcOf(ship, e);
        return inArc(w.arc, hitArc) && !ship.weaponArcBlocked(w, hitArc);
      });
      const odoc = this.doctrine[ship.fleet].shootOrdnance;
      if (!cands.length) {
        /* Fleets s. 418: "Ordnance markers are always ignored and may not be
           fired on at all" (KORJAUSLISTA P2, A2-L16, A1-L12). Vanguardin
           korostama ordnance olisi sallittu kohde, mutta tekoäly ei käytä sitä. */
        if (ship.rules.ignoresOrdnanceTargets) continue;
        if (odoc === 'never') continue;                  // E4 shootOrdnance 'never'
        const ordCands = this.ordnanceCandsFor(ship, w, rng);
        if (ordCands.length) {
          yield* this.fireAtOrdnance(ship, w, ordCands[0]);
          if (w.alternateProw) ship.torpLoaded = false;
        }
        continue;
      }
      /* E4 shootOrdnance (A2-L19, Rulebook s. 75): lähintä vihollisen
         ordnancea saa ampua aluskohteen sijaan ilman Ld-testiä. */
      if (yield* this.tryShootOrdnance(ship, w, rng, cands, odoc)) continue;

      // lähin laillinen kohde tälle aseelle
      const nearest = cands.slice().sort((a, b) => dist(ship, a) - dist(ship, b))[0];
      let target = window.BFGAI.pickTarget(this, ship, w, cands);
      /* Fleets s. 418: "Tyranid ships always target the nearest enemy ship
         unless a special Vanguard drone ship 'highlights' another enemy ...
         No leadership test is allowed." Vanguard korostaa kaiken 15 cm
         säteellään, ja korostetun saa ampua vapaasti. */
      if (ship.rules.mustTargetNearest) {
        if (target.id !== nearest.id && !this.isHighlighted(ship.fleet, target)) {
          target = nearest;
        }
        if (w.type === 'battery') yield* this.fireBattery(ship, w, target);
        else if (w.type === 'bombardment') yield* this.fireBombardment(ship, w, target);
        else yield* this.fireLance(ship, w, target);
        if (this.over) return;
        continue;
      }
      /* Rulebook s. 60, 97: lähin kohde on lähin vihollisALUS TAI LAIVUE, eikä
         laivueesta voi poimia yksittäistä alusta Ld-testillä — saman laivueen
         jäsen ei vaadi testiä (osumat jaetaan joka tapauksessa lähimmälle). */
      if (target.id !== nearest.id && !this.sameFormation(target, nearest)) {
        // muun kuin lähimmän ampuminen vaatii Ld-testin (2D6)
        if (!ldTestUsed) {
          ldTestUsed = true;
          /* Fleets s. 432, 437: −1 Ld, jos hive shipiä suojaa escort drone,
             joka on sen jalustakontaktissa ja sen ja ampujan välissä (A1-L17). */
          const screened = this.hiveScreened(ship, target);
          const ld = ship.ld() - (screened ? 1 : 0);
          const t = yield* this.ldTest(ship, { ld, kind: 'target', info: { target },
            label: ship.short + ' kohteenvalinta' });
          const r = t.roll;
          ldTestPassed = t.pass;
          if (this.fireFilter) ship._fireLd = { k: ldKey, used: true, passed: ldTestPassed };
          yield* this.say(ship.short + ' tähtää muuhun kuin lähimpään: Ld-testi ' + r + ' vs ' + ld +
            (screened ? ' (−1 escort drone -suoja)' : '') +
            (ldTestPassed ? ' ✔' : ' ✘'), ldTestPassed ? ship.fleet : 'fail');
        }
        if (!ldTestPassed) target = nearest;
      }
      this.noteArcSplit(ship, w, target, cands);
      if (w.type === 'battery') yield* this.fireBattery(ship, w, target);
      else if (w.type === 'bombardment') {
        yield* this.fireBombardment(ship, w, target);
        if (w.alternateProw) ship.torpLoaded = false;
      } else yield* this.fireLance(ship, w, target);
      if (this.over) return;
    }
    this.gunneryBlastSnapshot = null;
  }

  /** Fleets s. 432 ja s. 437: "Any ship attempting to fire upon a hive ship
      suffers -1 Ld when attempting to ignore closer targets if a squadron
      containing only Escort Drones is in base contact with the hive ship as
      well as in between the hive ship and the firing vessel." Välissä =
      dronen jalusta on tulilinjalla. Laivueita ei vielä ole, joten jokainen
      drone on oma pelkistä droneista koostuva laivueensa (E3 tarkentaa). */
  hiveScreened(firer, target) {
    if (!target || !target.profile.hive) return false;
    /* E3 (A1-L17): suojaavan laivueen pitää koostua VAIN escort droneista;
       yksittäinen drone on oma pelkistä droneista koostuva laivueensa. */
    const droneOnly = (d) => d.squad.members.every(m => m.profile.screensHive);
    return this.aliveOf(target.fleet).some(d => d.profile.screensHive && droneOnly(d) &&
      dist(d, target) < SIZES.base * 2 + 0.5 &&
      segmentHitsCircle(firer.x, firer.y, target.x, target.y, d.x, d.y, SIZES.base));
  }

  /** Ovatko alukset saman laivueen muodostelmassa (Rulebook s. 96). */
  sameFormation(a, b) {
    if (!a || !b || a === b || !this.inSquad(a) || a.squad !== b.squad) return a === b;
    const f = this.formationOf(a.squad);
    return f.includes(a) && f.includes(b);
  }

  /** Laivuetta ammuttaessa (Rulebook s. 96-98): kelvolliset jäsenet eli ne,
      jotka ovat jonkin ampujan kantamalla, kaaressa ja näkyvissä,
      lähimmästä alkaen. null = kohde ei ole muodostelmassa olevan
      monialuksisen laivueen jäsen (osumat menevät sille sellaisenaan). */
  squadTargets(firers, w, target) {
    if (!this.inSquad(target)) return null;
    const f = this.formationOf(target.squad);
    /* Jo tuhottu kohde (saman vaiheen aiempi tuli) ei pysäytä tulta: osumat
       menevät laivueen lähimmälle jäljellä olevalle jäsenelle. */
    if (target.alive ? (f.length < 2 || !f.includes(target)) : !f.length) return null;
    const reach = (fr, m) => {
      const d = dist(fr, m);
      if (d > fr.weaponRange(w)) return false;
      const hitArc = arcOf(fr, m);
      if (!inArc(w.arc, hitArc) || fr.weaponArcBlocked(w, hitArc)) return false;
      return !this.hulkBlocksLos(fr, m);
    };
    const near = (m) => Math.min(...firers.map(fr => dist(fr, m)));
    let out = f.filter(m => m.alive && (m === target || firers.some(fr => reach(fr, m))));
    if (!out.length) return null;
    out.sort((a, b) => near(a) - near(b));
    /* s. 96: ampuja valitsee kohdekategorian (closing / abeam / away) eikä voi
       osua mihinkään sitä vaikeampaan. Malli valitsee lähimmän jäsenen
       kategorian; gunnery-taulukon aseilla vaikeammat jäsenet karsitaan. */
    if (out.length > 1 && (w.type === 'battery' || w.type === 'bombardment')) {
      const fr = firers[0];
      const col0 = this.baseColumnFor(out[0], fr, w);
      const kept = out.filter(m => this.baseColumnFor(m, fr, w) <= col0);
      if (kept.length < out.length) {
        this.approx('squad_aspect_choice_heuristic',
          'laivuetta ammuttaessa kohdekategoriaksi valitaan lähimmän jäsenen aspekti; ' +
          'vaikeammin osuttavat jäsenet eivät saa osumia (Rulebook s. 96)');
      }
      out = kept;
    }
    return out;
  }

  /** Jakaa laivueeseen osuneet osumat (Rulebook s. 97-98): "allocated to the
      nearest eligible ship in the squadron until it is destroyed, then the
      next nearest eligible ship takes the remaining hits". Jokainen osuma
      sovelletaan erikseen, joten kilvet ja blast markerit toimivat aluksittain
      (s. 97 esimerkki). hitList = [{ dieRoll?, bypass? }]; dieRoll on
      patterin noppa, jolloin noppa menee lähimmälle jota se voi vahingoittaa
      (s. 98 sekapanssarit). */
  *allocateSquadHits(list, firer, hitList, apply) {
    const order = hitList.slice();
    let lost = 0;
    for (const h of order) {
      const m = list.find(x => x.alive && (h.dieRoll == null || h.dieRoll >= armourFacing(x, firer)));
      if (!m) { lost++; continue; }
      yield* apply(m, h);
      if (this.over) return;
    }
    if (lost > 0) yield* this.say('  ' + lost + ' osumaa ei voinut kohdistua kenellekään kelvolliselle laivueen alukselle ' +
      '(Rulebook s. 97).', 'dim');
  }

  /** Laivueen ampuminen (Rulebook s. 99): yksi Ld-testi muun kuin lähimmän
      ampumiseen, ensisijainen kohde koko laivueelle, ja patterien tulivoima
      lasketaan yhteen ennen gunnery-taulukkoa (sama kohde ja sarake = sama
      kaari/aspekti; R1 E7). Escort-laivueen yhteenlaskettu FP puolitetaan
      käskyjen takia kerran (pyöristys ylös); capitalit puolittuvat
      yksitellen. Lanssit, bombardment ja Nova ammutaan aluksittain mutta
      osumat jaetaan kohteen laivueessa. */
  *squadShoots(unit) {
    const lead = unit[0];
    const enemies = this.enemiesOf(lead);
    if (!enemies.length) return;
    // koko laivueen tuli on samanaikaista: blast markerit luetaan alusta
    this.gunneryBlastSnapshot = { shipId: null, squad: true, markers: this.blast.slice() };
    for (const ship of unit) {
      if (!ship.alive) continue;
      const asteroid = this.terrainAt(ship, 'asteroid', SIZES.base);
      if (ship.profile.alternateProw && ship.torpLoaded) {
        const bombardment = ship.profile.weapons.find(w => w.type === 'bombardment' && w.alternateProw);
        ship.alternateProwMode = window.BFGAI.alternateProwMode
          ? window.BFGAI.alternateProwMode(this, ship, bombardment, this.enemiesOf(ship)) : 'torpedo';
      } else ship.alternateProwMode = null;
      for (const w of ship.profile.weapons) {
        if (w.type !== 'nova' || !ship.weaponOk(w) || asteroid || ship.crippled) continue;
        if (ship.orders && B.NO_NOVA[ship.orders]) continue;
        if (this.clawGripCount && this.clawPartners(ship).length) continue;
        if (this.fireFilter && this.firePassIndex > 0) continue;       // AI v3: nova vain ensimmäisellä läpikäynnillä
        yield* this.fireNova(ship, w);
        if (this.over) { this.gunneryBlastSnapshot = null; return; }
      }
    }
    const escortSquad = lead.profile.type === 'Escort';
    const ld = this.unitLd(unit);
    let ldTestUsed = false, ldTestPassed = false;
    const ldKeyS = this.fleetTurnSerial[lead.fleet];
    if (this.fireFilter && lead._fireLd && lead._fireLd.k === ldKeyS) { ldTestUsed = lead._fireLd.used; ldTestPassed = lead._fireLd.passed; }
    let primary = null;
    const groups = new Map();
    for (const ship of unit) {
      if (!ship.alive) continue;
      const shipEnemies = this.enemiesOf(ship);
      const asteroid = this.terrainAt(ship, 'asteroid', SIZES.base);
      for (const w of ship.profile.weapons) {
        if (w.type !== 'battery' && w.type !== 'lance' && w.type !== 'bombardment') continue;
        if (this.fireFilter === 'lance' && w.type !== 'lance') continue;       // AI v3 fireOrder
        if (this.fireFilter === 'rest' && w.type === 'lance') continue;
        if (!ship.weaponOk(w)) continue;
        if (asteroid && (ship.crippled || ship.orders === 'brace')) continue;
        if (w.alternateProw && (!ship.torpLoaded || ship.alternateProwMode !== 'bombardment')) continue;
        const rng = Math.min(ship.weaponRange(w), asteroid ? 10 : Infinity);
        const cands = shipEnemies.filter(e => {
          if (dist(ship, e) > rng || this.hulkBlocksLos(ship, e)) return false;
          const hitArc = arcOf(ship, e);
          return inArc(w.arc, hitArc) && !ship.weaponArcBlocked(w, hitArc);
        });
        const odoc = this.doctrine[ship.fleet].shootOrdnance;
        if (!cands.length) {
          if (ship.rules.ignoresOrdnanceTargets) continue;
          if (odoc === 'never') continue;                // E4 shootOrdnance 'never'
          const ordCands = this.ordnanceCandsFor(ship, w, rng);
          if (ordCands.length) {
            yield* this.fireAtOrdnance(ship, w, ordCands[0]);
            if (w.alternateProw) ship.torpLoaded = false;
          }
          continue;
        }
        if (yield* this.tryShootOrdnance(ship, w, rng, cands, odoc)) continue;
        const nearest = cands.slice().sort((a, b) => dist(ship, a) - dist(ship, b))[0];
        let target;
        /* "Any ships in the squadron out of range or fire arc of the
           squadron's primary target may fire on another enemy" (s. 99). */
        if (primary && cands.some(c => this.sameFormation(c, primary) || c === primary)) {
          target = cands.find(c => c === primary) || cands.find(c => this.sameFormation(c, primary));
        } else {
          target = window.BFGAI.pickTarget(this, ship, w, cands);
          if (ship.rules.mustTargetNearest) {
            if (target.id !== nearest.id && !this.isHighlighted(ship.fleet, target)) target = nearest;
          } else if (target.id !== nearest.id && !this.sameFormation(target, nearest)) {
            if (!ldTestUsed) {
              ldTestUsed = true;
              const screened = this.hiveScreened(ship, target);
              const ldT = ld - (screened ? 1 : 0);
              const t = yield* this.ldTest(ship, { ld: ldT, kind: 'target', unit, info: { target },
                label: 'Laivue ' + lead.short + ' kohteenvalinta' });
              ldTestPassed = t.pass;
              if (this.fireFilter) lead._fireLd = { k: ldKeyS, used: true, passed: ldTestPassed };
              yield* this.say('Laivue ' + lead.short + ' ×' + unit.length + ' tähtää muuhun kuin lähimpään: Ld-testi ' +
                t.roll + ' vs ' + ldT + (screened ? ' (−1 escort drone -suoja)' : '') +
                (ldTestPassed ? ' ✔' : ' ✘'), ldTestPassed ? ship.fleet : 'fail');
            }
            if (!ldTestPassed) target = nearest;
          }
          if (!primary) primary = target;
        }
        if (w.type === 'battery') {
          this.noteArcSplit(ship, w, target, cands);
          // kohdistus laivueen lähimpään kelvolliseen jäseneen (s. 97)
          const sq = this.squadTargets([ship], w, target);
          const aim = sq ? sq[0] : target;
          let fp = w.fp;
          if (w.fpDice) fp = this.rollFp(ship, w);
          if (ship.hulkMods) fp = ship.hulkReduce(w, fp);
          let col = this.baseColumnFor(aim, ship, w);
          if (ship.hasGift('relays')) col = Math.max(0, col - 1);
          const shifts = this.columnShifts(ship, w, aim);
          for (const s of shifts) col += s[1];
          col = Math.max(0, Math.min(4, col));
          const arm = armourFacing(aim, ship);
          /* s. 99: FP lasketaan erikseen vain eri kaarista ampuville. Laivuetta
             ammuttaessa ryhmä on kohdelaivue, ei kunkin ampujan oma lähin
             jäsen — samalla sarakkeella ja panssarilla FP summautuu, ja
             osumat jaetaan lähimmästä alkaen (allocateSquadHits). */
          const key = (sq ? 'sq:' + aim.squad.id : aim.id) + '|' + col + '|' + arm + '|' + (w.heavy ? 1 : 0);
          const g = groups.get(key) || { aim, col, arm, heavy: !!w.heavy, entries: [], shifts };
          g.entries.push({ ship, w, fp });
          groups.set(key, g);
        } else if (w.type === 'bombardment') {
          yield* this.fireBombardment(ship, w, target);
          if (w.alternateProw) ship.torpLoaded = false;
        } else yield* this.fireLance(ship, w, target);
        if (this.over) { this.gunneryBlastSnapshot = null; return; }
      }
    }
    for (const g of groups.values()) {
      yield* this.fireBatteryGroup(unit, g, escortSquad);
      if (this.over) break;
    }
    this.gunneryBlastSnapshot = null;
  }

  /** Laivueen yhdistetty patterisalvo yhtä kohdetta ja saraketta vastaan
      (Rulebook s. 99; gunnery-taulukko yli 20 FP: 20 + loput, s. 62). */
  *fireBatteryGroup(unit, g, escortSquad) {
    const firers = [...new Set(g.entries.map(e => e.ship))];
    const lead = firers[0];
    if (!g.aim.alive) {
      /* Aiempi ryhmä tuhosi kohteen: tuli siirtyy saman laivueen lähimpään
         jäljellä olevaan (s. 97), sarake ja panssari luetaan siitä. Jos
         kohde ei ollut laivueessa (tai laivue on lopussa), tuli siirtyy
         johtajan lähimpään elävään kelvolliseen viholliseen (sääntöauditointi
         A-1, handoff/11) — lähin ei vaadi Ld-testiä (Rulebook s. 60). */
      const rest = this.squadTargets(firers, g.entries[0].w, g.aim);
      if (!rest) {
        const w0 = g.entries[0].w;
        const alt = this.enemiesOf(lead).filter(e => {
          if (dist(lead, e) > lead.weaponRange(w0) || this.hulkBlocksLos(lead, e)) return false;
          const hitArc = arcOf(lead, e);
          return inArc(w0.arc, hitArc) && !lead.weaponArcBlocked(w0, hitArc);
        }).sort((a, b) => dist(lead, a) - dist(lead, b));
        if (!alt.length) return;
        g.aim = alt[0];
      } else g.aim = rest[0];
      g.col = this.baseColumnFor(g.aim, lead, g.entries[0].w);
      if (lead.hasGift('relays')) g.col = Math.max(0, g.col - 1);
      g.shifts = this.columnShifts(lead, g.entries[0].w, g.aim);
      for (const s of g.shifts) g.col += s[1];
      g.col = Math.max(0, Math.min(4, g.col));
      g.arm = armourFacing(g.aim, lead);
    }
    this.noteShotAtStrike(g.aim, lead);
    yield* this.offerBrace(g.aim, lead);
    let fp = 0;
    const halve = escortSquad && lead.orders && B.HALVES_WEAPONS[lead.orders];
    for (const e of g.entries) fp += e.ship.reduceWeapon(e.fp, escortSquad);
    if (halve) fp = Math.ceil(fp / 2);
    if (fp <= 0) return;
    const dice = gunneryDice(fp, g.col);
    const rolls = this.dice.pool(dice);
    let final = rolls.slice();
    let rerollNote = '';
    if (lead.orders === 'lock') {
      let extra = 0;
      final = rolls.filter(r => r >= g.arm);
      for (const r of rolls) {
        if (r >= g.arm) continue;
        const nr = this.d6();
        final.push(nr);
        if (nr >= g.arm) extra++;
      }
      rerollNote = ' · Lock On uusinta +' + extra;
    }
    const hits = final.filter(r => r >= g.arm).length;
    for (const fr of firers) {
      this.effect({ type: 'beam', x1: fr.x, y1: fr.y, x2: g.aim.x, y2: g.aim.y, fleet: fr.fleet, kind: 'battery' });
    }
    const aspect = this.isDefencesTarget(g.aim) ? 'Defences-sarake' : (() => {
      const o = this.gunneryAspect(g.aim, lead, g.entries[0].w);
      return o === 'closing' ? 'lähestyy' : o === 'away' ? 'loittonee' : 'sivuttain';
    })();
    yield* this.say('Laivue ' + lead.short + ' ×' + unit.length + ' → ' + g.aim.short + ': yhdistetty patterituli FP ' +
      g.entries.map(e => e.ship.reduceWeapon(e.fp, escortSquad)).join('+') + (halve ? ' puolitettuna' : '') + ' = ' + fp +
      ' (Rulebook s. 99), kohde ' + aspect + (g.shifts.length ? ' [' + g.shifts.map(s => s[0]).join(', ') + ']' : '') +
      ' → ' + dice + 'D6 vs ' + g.arm + '+ → ' + hits + ' osumaa' + rerollNote, lead.fleet);
    const sq = this.squadTargets(firers, g.entries[0].w, g.aim);
    const w = g.entries[0].w;
    const per = g.heavy ? 2 : 1;
    if (sq) {
      const dieList = final.slice().sort((a, b) => a - b)
        .filter(r => r >= Math.min(...sq.map(m => armourFacing(m, lead))))
        .map(r => ({ dieRoll: r }));
      yield* this.allocateSquadHits(sq, lead, dieList, function* (m) {
        yield* this.applyHits(m, per, lead, true, (w.fi || w.name), undefined, w);
      }.bind(this));
    } else if (hits > 0) {
      yield* this.applyHits(g.aim, hits * per, lead, true, (w.fi || w.name), undefined, w);
    }
  }

  /** Aseen kantamalla ja kaaressa olevat vihollisen ordnance-markerit,
      lähin ensin (Rulebook s. 75). */
  /** E4b laskuri (luku 3.6 ehto 3): laukaus iskuryhmän alukseen (kontaktiase-
      alus) ja onko kohde abeam ampujaan nähden. Ei noppia eikä lokirivejä. */
  noteShotAtStrike(target, firer) {
    if (!target || !firer || firer.fleet === target.fleet || !target.profile) return;
    if (!target.profile.weapons.some(w => w.type === 'contact')) return;
    const st = this.dstats[target.fleet];
    st.shotsAtStrike++;
    if (orientation(target, firer) === 'abeam') st.abeamShots++;
  }

  ordnanceCandsFor(ship, w, rng) {
    const ordCands = this.ord.filter(o => o.fleet !== ship.fleet &&
      dist(ship, o) <= rng && inArc(w.arc, arcOf(ship, o)) && !ship.weaponArcBlocked(w, arcOf(ship, o)) &&
      !this.hulkBlocksLos(ship, o));
    ordCands.sort((a, b) => dist(ship, a) - dist(ship, b));
    return ordCands;
  }

  /** E4 shootOrdnance (A2-L19): ammutaanko lähintä vihollisen ordnancea
      aluskohteen sijaan. Lähin ordnance ei vaadi Ld-testiä (Rulebook s. 75).
      Tyranidit eivät koskaan (Fleets s. 418, P2). Palauttaa true jos ase
      ampui ordnancea. */
  *tryShootOrdnance(ship, w, rng, cands, mode) {
    if (ship.rules.ignoresOrdnanceTargets || mode === 'never') return false;
    const ordCands = this.ordnanceCandsFor(ship, w, rng);
    if (!ordCands.length) return false;
    const pick = window.BFGAI.ordnanceShot ? window.BFGAI.ordnanceShot(this, ship, w, cands, ordCands[0], mode) : null;
    if (!pick) return false;
    this.dstats[ship.fleet].ordShotsChosen++;          // ordnance valittu aluskohteen sijaan (A2-L19)
    yield* this.fireAtOrdnance(ship, w, pick);
    if (w.alternateProw) ship.torpLoaded = false;
    return true;
  }

  /** Onko kohde Vanguard dronen korostama? Fleets s. 418, s. 436. */
  isHighlighted(fleet, target) {
    const r = 15;
    return this.aliveOf(fleet).some(s => s.profile.highlights && dist(s, target) <= r);
  }

  *fireAtOrdnance(ship, w, target) {
    let dice = 0, rolls = [], hits = 0;
    if (w.type === 'battery' || w.type === 'bombardment') {
      let fp = w.fp;
      if (w.fpDice) fp = this.rollFp(ship, w);
      if (ship.hulkMods) fp = ship.hulkReduce(w, fp);
      fp = ship.reduceWeapon(fp);
      let col = ORDNANCE_COLUMN;                 // Rulebook s. 75: Ordnance-sarake, ei aspektia
      if (ship.hasGift('relays')) col = Math.max(0, col - 1);
      for (const shift of this.columnShifts(ship, w, target)) col += shift[1];
      col = Math.max(0, Math.min(4, col));
      dice = gunneryDice(fp, col);
      rolls = this.dice.pool(dice);
    } else {
      dice = ship.reduceWeapon(ship.hulkMods ? ship.hulkReduce(w, w.str) : w.str);
      rolls = this.dice.pool(dice);
    }
    const need = w.type === 'bombardment' ? 4 : 6;
    hits = rolls.filter(r => r >= need).length;
    if (ship.orders === 'lock') {
      for (let i = hits; i < rolls.length; i++) if (this.d6() >= need) hits++;
    }
    if (w.type === 'battery' && w.heavy) hits *= 2;
    if (w.type === 'lance' && ship.hasGift('relays')) hits *= 2;
    this.dstats[ship.fleet].ordShots++;
    if (hits) this.dstats[ship.fleet].ordKills++;
    if (!hits) {
      yield* this.say(ship.short + ' ampui ordnancea (' + dice + 'D6, ' + need + '+): ei osumia.', ship.fleet);
      return;
    }
    if (target.kind === 'craft' && target.mission === 'cap' && target.capAttached && target.markers.length > 1) {
      /* Rulebook s. 81: CAP-markerit "function as independent markers in all
         respects and are not a wave" — ase ampuu yhtä markeria, ja osuma
         poistaa vain sen. */
      target.markers.pop();
      yield* this.say(ship.short + ' ampui CAP-hävittäjää (' + dice + 'D6, ' + need + '+): osuma — yksi CAP-laivue ' +
        'tuhoutui (' + target.markers.length + ' jäljellä).', ship.fleet);
    } else if (target.kind === 'craft') {
      // Rulebook v1.10 s. 85: "if a wave of attack craft is hit by direct-fire
      // weapons (such as gunnery, lances or Nova Cannons) the whole wave is
      // destroyed." Yksikin osuma riittää — ei markeri per osuma.
      const lost = target.markers.length;
      this.remove(target);
      yield* this.say(ship.short + ' ampui attack craft -aaltoa (' + dice + 'D6, ' + need + '+): osuma — ' +
        'koko aalto (' + lost + ' laivuetta) tuhoutui.', ship.fleet);
    } else {
      this.remove(target);
      yield* this.say(ship.short + ' ampui torpedosalvoa (' + dice + 'D6, ' + need + '+): osuma — koko salvo räjähti.', ship.fleet);
    }
  }

  /** Kohteen perussarake gunnery-taulukossa ennen siirtoja (Rulebook s. 62).
      Defence-tyyppi ja alle 5 cm omalla vuorollaan liikkunut alus luetaan
      Defences-sarakkeesta 0; muuten kohteen aspekti ja koko (capital closing
      = 1, away = 2, abeam = 3; escort yhtä oikeammalle). */
  isDefencesTarget(target) {
    return target.profile.type === 'Defence' ||
      (target.movedThisTurn != null && target.movedThisTurn < 5);
  }
  /** Aseen näkemä kohteen aspekti. Eldar-patterit "count all targets as
      'closing' on the Gunnery table" (Fleets s. 304) ja Necronin lightning
      arc "all targets are treated as closing" (s. 400). Defences-sarake
      säilyy (Eldar: "defences are still targeted as such"; lightning arc:
      TULKINNAT T-E1b-3). */
  gunneryAspect(target, firer, w) {
    if (w && w.type === 'battery' &&
        (w.lightningArc || (firer && firer.rules && firer.rules.batteriesAlwaysClosing))) return 'closing';
    return orientation(target, firer);
  }
  baseColumnFor(target, firer, w) {
    return baseColumn(this.gunneryAspect(target, firer, w), target.profile.type === 'Escort',
      this.isDefencesTarget(target));
  }

  columnShifts(ship, w, target) {
    const shifts = [];
    /* Fleets s. 302: holofieldit siirtävät gunnery-taulukkoa yhden sarakkeen
       oikealle kaikkien muiden siirtojen lisäksi. Lightning arc ei kärsi
       siirtoa: "they don't suffer the normal column shift to the right when
       attacking vessels who have holofields" (s. 400). */
    /* Fleets s. 342: shadowfield "cause one column shift to the right, in
       addition to any other column shifts" — sama kuin holofield (E5). */
    if (target.profile && target.profile.defence && typeof target.fieldActive === 'function' &&
        target.fieldActive() && !(w && w.lightningArc)) {
      shifts.push([target.profile.defence.kind === 'shadowfield' ? '+1 shadowfield' : '+1 holofieldit', 1]);
    }
    const dd = dist(ship, target);
    const insideSameAsteroid = !!this.sameAsteroid(ship, target);
    if (!w.heavy) {
      if (dd <= 15 && !insideSameAsteroid) shifts.push(['−1 lähietäisyys', -1]);
      /* Fleets s. 451: tracking systems — Tau-alus "ignores the column shift
         when firing batteries at ranges above 30 cm" (E5). */
      if (dd > 30 && !(w.type === 'battery' && this.trackedBy(ship))) shifts.push(['+1 yli 30 cm', 1]);
    }
    const snap = this.gunneryBlastSnapshot;
    const markers = snap && (snap.squad || snap.shipId === ship.id) ? snap.markers : this.blast;
    const blocked = this.losBlocked(ship, target, markers) ||
      this.blastContactRaw(target, markers) > 0 || this.blastContactRaw(ship, markers) > 0;
    if (blocked) shifts.push(['+1 blast markerit', 1]);
    return shifts;
  }

  *fireBattery(ship, w, target) {
    /* Laivuetta ammuttaessa osumat menevät lähimmälle kelvolliselle jäsenelle
       (Rulebook s. 97); sarake ja panssari luetaan siitä (E3). */
    const sqList = this.squadTargets([ship], w, target);
    if (sqList) target = sqList[0];
    this.noteShotAtStrike(target, ship);
    // Brace is declared before rolling variable Ork gunz firepower.
    yield* this.offerBrace(target, ship);
    let fp = w.fp;
    let rolledNote = '';
    if (w.fpDice) {
      const r = this.rollFp(ship, w);
      fp = r; rolledNote = ' (gunz-heitto ' + r + ')';
    }
    if (ship.hulkMods) fp = ship.hulkReduce(w, fp);
    const fpEff = ship.reduceWeapon(fp);
    if (fpEff <= 0) return;

    const orient = this.gunneryAspect(target, ship, w);
    const alwaysClosing = orient === 'closing' && orientation(target, ship) !== 'closing';
    const defences = this.isDefencesTarget(target);
    let col = this.baseColumnFor(target, ship, w);
    const relayShift = ship.hasGift('relays');
    if (relayShift) col = Math.max(0, col - 1); // ennen kaikkia muita siirtoja
    const shifts = this.columnShifts(ship, w, target);
    for (const s of shifts) col += s[1];
    col = Math.max(0, Math.min(4, col));

    const dice = gunneryDice(fpEff, col);
    const arm = armourFacing(target, ship);
    const rolls = this.dice.pool(dice);
    let hits = rolls.filter(r => r >= arm).length;
    let rerollNote = '';
    const rerolled = [];
    if (ship.orders === 'lock') {
      let extra = 0;
      const misses = rolls.filter(r => r < arm).length;
      for (let i = 0; i < misses; i++) {
        const r = this.d6();
        rerolled.push(r);
        if (r >= arm) extra++;
      }
      hits += extra;
      rerollNote = ' · Lock On uusinta +' + extra;
    }
    const dmg = w.heavy ? hits * 2 : hits;

    this.effect({ type: 'beam', x1: ship.x, y1: ship.y, x2: target.x, y2: target.y, fleet: ship.fleet, kind: 'battery' });

    const orientFi = defences ? 'Defences-sarake' :
      alwaysClosing ? 'luetaan lähestyväksi (' + (w.lightningArc ? 'lightning arc' : 'Eldar-patteri') + ')' :
      orient === 'closing' ? 'lähestyy' : orient === 'away' ? 'loittonee' : 'sivuttain';
    yield* this.say(ship.short + ' → ' + target.short + ': ' + (w.fi || w.name) + ' FP ' + fpEff + rolledNote +
      ', kohde ' + orientFi + ' (' + dist(ship, target).toFixed(0) + ' cm)' +
      (relayShift || shifts.length ? ' [' +
        (relayShift ? ['−1 Augmented Weapon Relays'].concat(shifts.map(s => s[0])) : shifts.map(s => s[0])).join(', ') + ']' : '') +
      ' → ' + dice + 'D6 vs ' + arm + '+ → ' + hits + ' osumaa' + rerollNote +
      (w.heavy ? ' ×2 (heavy gunz) = ' + dmg : ''), ship.fleet);

    if (sqList) {
      /* s. 98: nopat yksi kerrallaan pienimmästä alkaen lähimmälle jota ne
         voivat vahingoittaa; Lock On -uusinnat korvaavat ohilaukaukset. */
      const final = (ship.orders === 'lock' ? rolls.filter(r => r >= arm).concat(rerolled) : rolls)
        .slice().sort((a, b) => a - b);
      const minArm = Math.min(...sqList.map(m => armourFacing(m, ship)));
      const per = w.heavy ? 2 : 1;
      yield* this.allocateSquadHits(sqList, ship, final.filter(r => r >= minArm).map(r => ({ dieRoll: r })),
        function* (m) { yield* this.applyHits(m, per, ship, true, (w.fi || w.name), undefined, w); }.bind(this));
      return;
    }
    if (dmg > 0) yield* this.applyHits(target, dmg, ship, true, (w.fi || w.name), undefined, w);
  }

  *fireBombardment(ship, w, target) {
    const sqList = this.squadTargets([ship], w, target);        // Rulebook s. 97 (E3)
    if (sqList) target = sqList[0];
    this.noteShotAtStrike(target, ship);
    yield* this.offerBrace(target, ship);
    const fpEff = ship.reduceWeapon(w.fp);
    if (fpEff <= 0) return;

    let col = this.baseColumnFor(target, ship);
    const shifts = this.columnShifts(ship, w, target);
    for (const s of shifts) col += s[1];
    col = Math.max(0, Math.min(4, col));

    const dice = gunneryDice(fpEff, col);
    const rolls = this.dice.pool(dice);
    let hits = rolls.filter(r => r >= 4).length;
    let extra = 0;
    if (ship.orders === 'lock') {
      for (const r of rolls) if (r < 4 && this.d6() >= 4) extra++;
      hits += extra;
    }

    this.effect({ type: 'beam', x1: ship.x, y1: ship.y, x2: target.x, y2: target.y,
      fleet: ship.fleet, kind: 'battery' });
    yield* this.say(ship.short + ' → ' + target.short + ': ' + (w.fi || w.name) + ' FP ' + fpEff +
      ' → ' + dice + 'D6, osuu aina 4+ → ' + hits + ' osumaa' +
      (extra ? ' · Lock On uusinta +' + extra : '') + ' · kriittiset 4+', ship.fleet);
    if (sqList && hits > 0) {
      yield* this.allocateSquadHits(sqList, ship, Array.from({ length: hits }, () => ({})),
        function* (m) { yield* this.applyHits(m, 1, ship, true, (w.fi || w.name), 4); }.bind(this));
      return;
    }
    if (hits > 0) yield* this.applyHits(target, hits, ship, true, (w.fi || w.name), 4);
  }

  *fireLance(ship, w, target) {
    const str = ship.reduceWeapon(ship.hulkMods ? ship.hulkReduce(w, w.str) : w.str);
    if (str <= 0) return;
    const sqList = this.squadTargets([ship], w, target);        // Rulebook s. 97 (E3)
    if (sqList) target = sqList[0];
    this.noteShotAtStrike(target, ship);
    yield* this.offerBrace(target, ship);

    const rolls = this.dice.pool(str);
    const lance6 = ship.experiment && ship.experiment.side.key === 'lance6' && w.loc === 'dorsal';
    const need = lance6 ? 6 : 4;
    let hits = rolls.filter(r => r >= need).length;
    let note = '';
    const rerolls = [];
    if (ship.orders === 'lock') {
      const misses = rolls.filter(r => r < need).length;
      let extra = 0;
      for (let i = 0; i < misses; i++) {
        const r = this.d6(); rerolls.push(r);
        if (r >= need) extra++;
      }
      hits += extra; note = ' · Lock On +' + extra;
    }
    /* Dark Eldar phantom lance (Fleets s. 345): "1-3 No hits, 4 1 hit,
       5-6 2 hits" (E5). */
    if (w.phantom) {
      const fin = rolls.filter(r => r >= need).concat(rerolls);
      const ph = fin.reduce((n, r) => n + (r >= 5 ? 2 : r >= need ? 1 : 0), 0);
      if (ph !== hits) note += ' · phantom lance: 5-6 = 2 osumaa';
      hits = ph;
    }
    if (ship.hasGift('relays')) {
      const sixes = rolls.concat(rerolls).filter(r => r === 6).length;
      if (sixes) { hits += sixes; note += ' · relays: ' + sixes + '× kuutonen tuplana'; }
    }
    /* Pulsar lance, Fleets s. 303: "if a pulsar lance shot hits, then you may
       roll to hit again and you may keep on rolling to hit until you miss or
       the lance has scored a total of 3 hits." */
    if (w.pulsar && hits > 0) {
      let chained = 0;
      for (let i = 0; i < hits; i++) {
        let got = 1;
        while (got < (w.pulsar || 3) && this.d6() >= need) { chained++; got++; }
      }
      if (chained) { hits += chained; note += ' · pulsar-ketju +' + chained; }
    }
    const allSixes = rolls.concat(rerolls).filter(r => r === 6).length;
    /* Fleets s. 419: "bio-plasma ignores shields, but cannot be shot down by
       turrets" ja osuu 4+ panssarista riippumatta. Lanssikäsittely antaa jo
       4+ ja panssarin ohituksen; tässä lisätään kilpien ohitus. */
    let pierces = ship.experiment && ship.experiment.improve.key === 'pierce' &&
      (w.loc === 'dorsal' || w.loc === 'prow')
      ? Math.min(hits, allSixes * (ship.hasGift('relays') ? 2 : 1)) : 0;
    if (w.bioPlasma) pierces = hits;
    /* Gauss particle whip (Fleets s. 400): "treated like a lance except any
       rolls to hit of 6 ignore shields, holofields or any other mechanism
       that performs a similar function (such as Tyranid spores)". Kuutoset
       ohittavat kilvet/sporet JA holofieldin pelastuksen (A2-L7). */
    const whip = !!w.particleWhip;
    if (whip) pierces = Math.min(hits, allSixes);
    if (pierces) note += ' · ' + pierces + ' osumaa ohittaa kilvet' + (whip ? ' ja holofieldit (kuutoset)' : '');
    this.effect({ type: 'beam', x1: ship.x, y1: ship.y, x2: target.x, y2: target.y, fleet: ship.fleet, kind: 'lance' });
    yield* this.say(ship.short + ' → ' + target.short + ': ' + (w.fi || w.name) + ' Str ' + str +
      ' → ' + str + 'D6 vs ' + need + '+ → ' + hits + ' osumaa' + note + ' (lanssit ohittavat panssarin)', ship.fleet);
    if (sqList && hits > 0) {
      /* Laivueessa osumat yksi kerrallaan lähimmälle; tavalliset ensin,
         kilvet ohittavat (kuutoset / bio-plasma) viimeisinä (s. 98). */
      const list = [];
      for (let i = 0; i < hits - pierces; i++) list.push({ bypass: false });
      for (let i = 0; i < pierces; i++) list.push({ bypass: true });
      yield* this.allocateSquadHits(sqList, ship, list, function* (m, h) {
        yield* this.applyMixedHits(m, h.bypass ? 0 : 1, h.bypass ? 1 : 0, ship, (w.fi || w.name), w,
          whip ? { bypassNoHolofield: true } : undefined);
      }.bind(this));
      return;
    }
    if (hits > 0) yield* this.applyMixedHits(target, hits - pierces, pierces, ship, (w.fi || w.name), w,
      whip ? { bypassNoHolofield: true } : undefined);
  }

  *fireNova(ship, w) {
    const enemies = this.enemiesOf(ship);
    const aim = window.BFGAI.novaAim(this, ship, enemies);
    if (!aim) return;
    if (aim.range < w.min || aim.range > ship.weaponRange(w) ||
        !inArc(w.arc, arcOf(ship, aim)) || this.hulkBlocksLos(ship, aim)) return;

    yield* this.say(ship.short + ' lataa NOVA CANNONIN — sapluuna ' + aim.range.toFixed(0) + ' cm päähän.', ship.fleet);

    // Kaikki alukset, joihin enimmäishajonta ja sapluuna voivat yltää, saavat
    // päättää braceamisesta ennen laukausta (myös mahdolliset ystävälliset alukset).
    const nd = aim.range < 45 ? 1 : aim.range <= 60 ? 2 : 3;
    const threatRadius = nd * 6 + SIZES.nova + SIZES.base;
    for (const s of this.ships.filter(x => x.alive && x.id !== ship.id)) {
      if (dist(s, aim) <= threatRadius) yield* this.offerBrace(s, ship);
    }

    const scatterDie = this.d6();
    let cx = aim.x, cy = aim.y, scNote = 'suora osuma sapluunan asettelussa';
    if (scatterDie !== 6) {
      const sd = this.dice.nd6(nd);
      const dir = this.dice.range(0, Math.PI * 2);
      cx += Math.cos(dir) * sd; cy += Math.sin(dir) * sd;
      scNote = 'hajonta ' + nd + 'D6 = ' + sd + ' cm';
    }
    this.effect({ type: 'nova', x: cx, y: cy });
    yield* this.say('  Scatter-noppa ' + scatterDie + ' — ' + scNote + '.', ship.fleet);

    let any = false;
    for (const t of this.ships.filter(s => !s.dead)) {
      const dd = Math.hypot(t.x - cx, t.y - cy);
      /* Fleets s. 303-304: holofield pelastaa KERRAN Nova Cannonin laukausta
         vastaan (sekä suora osuma että sapluunan alla oleva 1 osuma); onnistunut
         pelastus kumoaa laukauksen ja jättää blast markerin, epäonnistuneen
         jälkeen osumia ei enää pelasteta. */
      const holo = t.alive ? t.specialSave() : null;
      if (holo && holo.kind === 'holofields' && dd < SIZES.nova + SIZES.base) {
        any = true;
        const save = this.d6();
        if (save >= holo.need) {
          this.blastOnShields(t, ship, 1);
          yield* this.say('  ✦ ' + t.short + ' — holofield torjui Nova Cannonin laukauksen (' + save + ' ≥ ' + holo.need + ').', 'dim');
          continue;
        }
        const n = dd < SIZES.novaHole + SIZES.base ? this.d6() : 1;
        yield* this.say('  ' + t.short + ' — holofield ei torjunut (' + save + ') → ' + n + ' osumaa.', 'hit');
        yield* this.applyHits(t, n, ship, true, 'Nova Cannon', undefined, undefined, { noHolofield: true });
        continue;
      }
      if (dd < SIZES.novaHole + SIZES.base) {
        const n = this.d6();
        any = true;
        yield* this.say('  🎯 ' + t.short + ' KESKIREIÄSSÄ → ' + n + ' osumaa, panssari ei vaikuta.', 'crit');
        yield* this.applyHits(t, n, ship, true, 'Nova Cannon');
      } else if (dd < SIZES.nova + SIZES.base) {
        any = true;
        yield* this.say('  ' + t.short + ' sapluunan alla → 1 osuma.', 'hit');
        yield* this.applyHits(t, 1, ship, true, 'Nova Cannon');
      }
    }
    for (let i = this.ord.length - 1; i >= 0; i--) {
      const o = this.ord[i];
      const ordRadius = o.kind === 'torp' ? SIZES.torp : SIZES.craft;
      if (Math.hypot(o.x - cx, o.y - cy) < SIZES.nova + ordRadius) { this.ord.splice(i, 1); any = true; }
    }
    if (!any) {
      this.addBlast(cx, cy);
      yield* this.say('  Ohi — sapluuna korvataan blast markerilla.', 'dim');
    }
  }

  /* ------------------------------------------------------ BRACE FOR IMPACT */
  *offerBrace(target, attacker) {
    if (attacker && attacker.mimicHidden) this.mimicReveal(attacker);   // Fleets s. 343 (E5)
    if (!target.alive) return;
    if (target.orders === 'brace') return;
    if (target.braceBlocked === attacker.id) return;
    if (target.ordersLocked()) return;
    if (!window.BFGAI.wantsBrace(this, target, attacker)) return;
    /* DE 8 Superstructure Damaged (Fleets s. 344): D6 jokaisesta
       erikoiskäskyyrityksestä, myös Bracesta (E5). */
    if (target.crits.length && target.hasCrit('de_superstructure')) {
      yield* this.e5SuperstructureRoll(target);
      if (!target.alive) return;
    }

    /* Rulebook s. 95: "All ships in a squadron are affected by Brace For
       Impact!, not merely the ship actually taking fire" — yksi testi koko
       muodostelmassa olevalle laivueelle (laivueen Ld, under fire jos yksikin
       jäsen on blast markerissa). */
    const unit = this.unitOf(target);
    const multi = unit.length > 1;
    let ld = multi ? this.unitLd(unit) : target.ld();
    /* Fleets s. 416: tyranidialus braceaa lähimmän hive shipin Ld:llä
       45 cm:n säteellä; jos yhtään ei ole kantamalla, oletus on 7.
       Laivueella mitataan lähimmästä jäsenestä (R1 E5). */
    if (target.rules.instinctive) {
      let hive = null, best = Infinity;
      for (const m of unit) {
        const h = this.nearestSynapse(m);
        if (h && dist(h, m) < best) { best = dist(h, m); hive = h; }
      }
      ld = hive ? hive.ld() : (target.rules.braceDefaultLd || 7);
    }
    if ((multi ? this.unitBlastPenalty(unit) : this.blastLdPenalty(target)) > 0) ld -= 1;
    if (this.enemyOnOrders(target.fleet)) ld += 1;
    if (target.profile.braceLdBonus) ld += target.profile.braceLdBonus;   // Snakebites (Fleets s. 369)
    ld = Math.min(10, ld);
    const who = multi ? 'Laivue ' + target.short + ' ×' + unit.length : target.short;
    const t = yield* this.ldTest(target, { ld, kind: 'brace', unit, info: { attacker },
      label: who + ' Brace' });
    const roll = t.roll;
    if (t.pass && roll <= 10) {
      this.dstats[target.fleet].braces++;
      for (const m of unit) {
        if (!m.alive || m.ordersLocked() && m !== target) continue;
        m.orders = 'brace';
        m.braceLock = true;
        m.braceReleaseAfterOwnTurn = this.fleetTurnSerial[m.fleet] + 1;
      }
      const sv = target.specialSave();
      yield* this.say('⛨ ' + who + ' — Brace for Impact! (' + roll + ' ≤ ' + ld + ') ' +
        (sv && sv.replacesBrace
          ? sv.name + ' ' + sv.need + '+ (korvaa Bracen pelastuksen)' +
            (target.rules.braceArmour ? ', panssari ' + target.rules.braceArmour + '+' : '')
          : '4+ pelastus vaurioita vastaan') + '.', target.fleet);
    } else {
      for (const m of unit) m.braceBlocked = attacker.id;
      yield* this.say(who + ' yritti braceata mutta epäonnistui (' + roll + ' > ' + ld + ').', 'fail');
    }
  }

  /* --------------------------------------------------------------- VAURIOT */
  /** osumat kilpien läpi -> vauriot */
  /** Soveltaa erikoispelastuksen ja palauttaa läpi menneiden osumien määrän. */
  /** opts.noHolofield: holofield ei pelasta (Fleets s. 303: "nor any area
      effects", "celestial phenomena"; s. 400 star pulse; particle whipin
      kuutoset). Reactive hull pelastaa silti ("ANY time", s. 402). */
  *specialSaveHits(target, hits, attacker, isGunnery, opts) {
    const sv = target.specialSave();
    if (!sv || hits <= 0) return hits;
    if (isGunnery && sv.skipGunnery) return hits;
    if (opts && opts.noHolofield && sv.kind === 'holofields') return hits;
    let through = 0, saved = 0;
    for (let i = 0; i < hits; i++) {
      if (this.d6() >= sv.need) saved++; else through++;
    }
    if (saved > 0) {
      if (sv.blast) this.blastOnShields(target, attacker, saved);
      yield* this.say('  ✦ ' + target.short + ' — ' + sv.name + ' torjui ' + saved + '/' + hits +
        ' osumaa (' + sv.need + '+).', 'dim');
    }
    return through;
  }

  *applyHits(target, hits, attacker, shieldsApply, source, critThreshold, weapon, opts) {
    const gunnery = !!weapon && (weapon.type === 'battery' || weapon.type === 'bombardment');
    hits = yield* this.specialSaveHits(target, hits, attacker, gunnery, opts);
    if (hits <= 0) return;
    const absorbed = shieldsApply ? Math.min(hits, target.shields()) : 0;
    const through = hits - absorbed;
    if (absorbed > 0) {
      this.blastOnShields(target, attacker, absorbed);
      yield* this.say('  Kilvet imivät ' + absorbed + ' osumaa (' + absorbed + ' blast marker).', 'dim');
    }
    if (through > 0) yield* this.damage(target, through, attacker, source, critThreshold, weapon);
  }

  /** Samanaikainen osumaryhmä, jossa osa osumista ohittaa kilvet.
      opts.bypassNoHolofield: ohittavat osumat ohittavat myös holofieldin
      (particle whip, Fleets s. 400). */
  *applyMixedHits(target, normalHits, bypassHits, attacker, source, weapon, opts) {
    normalHits = yield* this.specialSaveHits(target, normalHits, attacker, false);
    bypassHits = yield* this.specialSaveHits(target, bypassHits, attacker, false,
      opts && opts.bypassNoHolofield ? { noHolofield: true } : undefined);
    if (normalHits + bypassHits <= 0) return;
    const absorbed = Math.min(normalHits, target.shields());
    const through = bypassHits + normalHits - absorbed;
    if (absorbed > 0) {
      this.blastOnShields(target, attacker, absorbed);
      yield* this.say('  Kilvet imivät ' + absorbed + ' osumaa (' + absorbed + ' blast marker).', 'dim');
    }
    if (through > 0) yield* this.damage(target, through, attacker, source, undefined, weapon);
  }

  /** varsinainen vaurio: brace-pelastus, kriittiset, VP */
  *damage(target, points, attacker, source, critThreshold, weapon) {
    if (points <= 0) return;
    if (target.hulk) {
      yield* this.say('  Hylkyyn osui — uusi Catastrophic Damage -heitto.', 'crit');
      yield* this.catastrophic(target, attacker, true);
      return;
    }
    let taken = 0, saved = 0, crits = 0;
    /* Fleets s. 402: reactive hull "replaces the Brace for Impact save for all
       intents and purposes" — bracessa oleva Necron on jo heittänyt 2+:n
       (specialSaveHits), joten Bracen 4+:aa ei heitetä päälle (A2-L6). */
    const sv = target.specialSave();
    const braceSave = target.orders === 'brace' && !(sv && sv.replacesBrace);
    for (let i = 0; i < points; i++) {
      if (braceSave) {
        const r = this.d6();
        if (r >= 4) { saved++; continue; }
      }
      taken++;
    }
    if (saved > 0) yield* this.say('  ⛨ Brace torjui ' + saved + ' vauriota.', 'dim');
    if (taken <= 0) return;

    const actual = Math.min(taken, Math.max(0, target.hits));

    // kriittiset: normaalisti 6; bombardment cannonilla 4+
    const critRolls = [];
    const criticalOn = critThreshold || 6;
    for (let i = 0; i < actual; i++) if (this.d6() >= criticalOn) critRolls.push(1);

    this.rawDamage(target, actual, attacker, source);
    yield* this.say('  ▸ ' + target.short + ' kärsi ' + actual + ' vauriota (' + Math.max(0, target.hits) + '/' + target.hitsMax + ' jäljellä).',
      target.fleet === 'A' ? 'hitAd' : 'hitOrk');

    // Escortilla ei ole Catastrophic Damage -heittoa: yhden Damage-pisteen
    // menettäminen tuhoaa sen ja jättää yhden Blast Marker -merkin.
    if (target.profile.type === 'Escort' && target.hits <= 0) {
      yield* this.destroyEscort(target, attacker, source);
      return;
    }

    for (let i = 0; i < critRolls.length; i++) {
      if (target.hulk || target.dead) break;
      const applied = yield* this.critical(target, attacker);
      /* Fleets s. 420: "Ships which suffer a critical hit from a pyro-acid
         weapon automatically receive an additional fire critical result."
         Vain jos kriittinen todella tapahtui: Exorcist "assumed the critical
         damage did not take place" (Fleets s. 59) — sääntöauditointi R-11. */
      if (applied && weapon && weapon.pyroAcid && !target.hulk && !target.dead) {
        yield* this.say('  🔥 Pyro-acid: lisäksi automaattinen Fire!-kriittinen.', 'crit');
        this.applyCritical(target, attacker, 7);
      }
    }

    if (target.hits <= 0 && !target.hulk && !target.dead) yield* this.catastrophic(target, attacker);
    else yield* this.checkCrippled(target, attacker);
  }

  rawDamage(target, n, attacker, source) {
    const actual = Math.min(Math.max(0, target.hits), Math.max(0, n));
    target.hits = Math.max(0, target.hits - actual);
    target.damageTaken += actual;
    if (attacker && attacker.fleet && attacker.fleet !== target.fleet) {
      target.damageCredited[attacker.fleet] += actual;
    }
    this.recalculateVP();
    return actual;
  }

  *checkCrippled(target, attacker) {
    if (!target.crippledFlagged && target.crippled && target.hits > 0) {
      target.crippledFlagged = true;
      this.recalculateVP();
      yield* this.say('⚠ ' + target.label() + ' on CRIPPLED — kilvet, turretit, aseet ja ordnance puolittuvat' +
        (target.profile.noSpeedLoss ? ' (nopeus ei laske, Fleets s. 393).' : ', nopeus −5 cm.'), 'crit');
    }
  }

  /** kriittinen osuma (2D6) */
  *critical(target, attacker, forcedRoll) {
    if (target.profile.type === 'Escort') {
      yield* this.destroyEscort(target, attacker, 'kriittinen osuma');
      return null;
    }
    const c = this.applyCritical(target, attacker, forcedRoll);
    if (!c) return null;
    yield* this.say('  ✸ KRIITTINEN ' + c.roll + ': ' + c.def.name + ' — ' + c.def.fi, 'crit');
    if (c.def.haemorrhage) yield* this.haemorrhage(target);
    if (c.extra > 0) {
      yield* this.say('    +' + c.extra + ' lisävauriota.', 'crit');
      if (target.hits <= 0 && !target.hulk) yield* this.catastrophic(target, attacker);
      else yield* this.checkCrippled(target, attacker);
    }
    return c;
  }

  *destroyEscort(target, attacker, source) {
    if (target.dead) return;
    if (target.hits > 0) this.rawDamage(target, target.hits, attacker, source);
    target.hits = 0;
    target.dead = true;
    target.hulk = false;
    target.orders = null;
    target.crippledFlagged = true;
    this.addBlast(target.x, target.y);
    this.recalculateVP();
    yield* this.say('☠ ' + target.label() + ' TUHOUTUI — escort poistetaan ja tilalle asetetaan blast marker.', 'kill');
  }

  /** palauttaa {roll,def,extra} — käytetään myös hit-and-run / subplot -kohdissa */
  applyCritical(target, attacker, forcedRoll) {
    /* Rok, Warsphere (Fleets s. 393, 494): "each critical hit inflicts +1 point of damage" — ei kriittistä. */
    if (target.profile.critMode === 'damage') {
      this.rawDamage(target, 1, attacker, 'kriittinen');
      return { roll: forcedRoll != null ? forcedRoll : 0, def: { key: 'rock_damage', name: 'Ei kriittisiä', fi: '+1 vaurio (Fleets s. 393)' }, extra: 1 };
    }
    if (target.profile.critMode === 'orkHulk') return this.orkHulkCritical(target, attacker);
    const TABLE_ = target.critTable();
    let roll = forcedRoll != null ? forcedRoll : this.d66();
    let def = TABLE_[roll];
    // jos kriittistä ei voi soveltaa, käytetään seuraavaa suurempaa
    let guard = 0;
    while (def && guard++ < 12) {
      /* Exorcist (Fleets s. 59): "completely ignores prow critical damage ...
         it is assumed the critical damage did not take place, and it does not
         move up to the next higher critical damage" (E5, IN Bastion). */
      if (def.key === 'prow' && target.profile.ignoresProwCrit) return null;
      if (def.loc) {
        const hasWeapon = target.profile.weapons.some(w => w.loc === def.loc);
        if (!hasWeapon) { roll++; def = TABLE_[Math.min(12, roll)]; continue; }
      }
      if (def.key === 'shields' && (target.shieldsMax === 0 || target.hasCrit('shields'))) { roll++; def = TABLE_[Math.min(12, roll)]; continue; }
      if (def.key === 'bridge' && target.hasCrit('bridge')) { roll++; def = TABLE_[Math.min(12, roll)]; continue; }
      /* Tyranid 2 ja 10 (Fleets s. 423, 425): sporevauriota ei voi soveltaa
         alukseen jolla ei ole spore cystejä tai jonka cystit ovat jo
         revenneet (Rulebook s. 67: korjaamaton ei kasaudu) — seuraava. */
      if (def.needs === 'spores' && (!(target.profile.spores > 0) || target.hasCrit('ty_ruptured'))) {
        roll++; def = TABLE_[Math.min(12, roll)]; continue;
      }
      /* Necron 9: "If the ship has no sepulchre, roll again" (Fleets s. 401) —
         uusi 2D6-heitto, ei seuraava rivi. */
      if (def.needs === 'sepulchre' && !target.profile.sepulchre) { roll = this.d66(); def = TABLE_[roll]; continue; }
      /* DE-taulukko (Fleets s. 344; Rulebook s. 67 "next highest"): rivi jota
         ei voi soveltaa (ei patteria / keula-asetta / toimivaa shadowfieldiä,
         tai pysyvä vaurio jo kärsitty) siirtyy seuraavaan (E5). */
      if (def.needs && this.e5CritInapplicable(target, def)) { roll++; def = TABLE_[Math.min(12, roll)]; continue; }
      if (def.once && target.hasCrit(def.key)) { roll++; def = TABLE_[Math.min(12, roll)]; continue; }
      break;
    }
    if (!def) return null;
    /* Necron: pysyvä Leadership-pudotus kriittisestä (s. 401); korjaus ei
       palauta sitä. */
    if (def.ldLoss) this.reduceLd(target, def.ldLoss);

    let extra = 0;
    if (def.dmg === 'D3') extra = this.d3();
    else if (def.dmg === 'D6') extra = this.d6();
    else extra = def.dmg || 0;

    // pysyviksi jäävät vain järjestelmävauriot; Hull Breach / Bulkhead Collapse
    // ovat kertaluontoisia lisävaurioita
    if (def.repairable || def.persistent || def.key === 'bridge' || def.key === 'shields') {
      target.crits.push({ key: def.key, name: def.name, fi: def.fi, repairable: !!def.repairable,
        sourceFleet: attacker && attacker.fleet ? attacker.fleet : null });
    }
    if (extra > 0) this.rawDamage(target, extra, attacker, 'kriittinen');
    return { roll, def, extra };
  }

  /* ------------------------------------------------- KATASTROFIVAURIO */
  *catastrophic(target, attacker, again) {
    if (!again && target.profile.catastrophicMode === 'blast4') { yield* this.breakUp(target, attacker); return; }
    if (!again) {
      target.hits = 0;
      target.hulk = true;
      target.hulkCreatedSerial = this.fleetTurnSerial[target.fleet];
      target.orders = null;
      target.crippledFlagged = true;
      this.recalculateVP();
    }
    if (target.rules.catastrophicTable === 'tyranid') { yield* this.tyranidCatastrophic(target, attacker); return; }
    const roll = this.d66();
    if (roll >= 9 && target.profile.catastrophicMode === 'spaceHulk') { yield* this.spaceHulkBreakup(target, roll); return; }
    if (roll <= 6) {
      target.blazing = false;
      this.addBlast(target.x, target.y);
      yield* this.say('☠ ' + target.label() + ' TUHOUTUI — 2D6 = ' + roll + ': Drifting Hulk, ajelehtiva hylky.', 'kill');
    } else if (roll <= 8) {
      target.blazing = true;
      this.addBlast(target.x, target.y);
      yield* this.say('☠ ' + target.label() + ' TUHOUTUI — 2D6 = ' + roll + ': Blazing Hulk, palava hylky.', 'kill');
    } else if (roll <= 11) {
      const n = Math.floor(target.hitsMax / 2);
      yield* this.say('☠☠ ' + target.label() + ' — 2D6 = ' + roll + ': PLASMA DRIVE OVERLOAD! ' + n + ' blast markeria, lanssiosumat Str ' + n + ' 3D6 cm säteellä.', 'kill');
      yield* this.explosion(target, n, n, attacker);
    } else {
      const n = target.hitsMax;
      yield* this.say('☠☠☠ ' + target.label() + ' — 2D6 = 12: WARP DRIVE IMPLOSION! ' + n + ' blast markeria, lanssiosumat Str ' + n + '.', 'kill');
      yield* this.explosion(target, n, n, attacker);
    }
  }

  /** Tyranidien katastrofitaulukko, Fleets s. 423 (A1-L16, A2-L12):
        2-7   Drifting carcass — ajelehtii 4D6 cm joka liikevaiheessa, blast
              marker jokaisen liikkeen jälkeen (driftHulk)
        8-9   Death throes — kuten yllä, ja uusi heitto tälle taululle
              jokaisen liikkeen jälkeen (driftHulk, blazing)
        10-11 Biological eruption — poistuu, puolet aloitusvaurioista blast
              markereina, pyro-acid-isku FP = aloitusvauriot 3D6 cm:iin
        12    Bio-plasma detonation — poistuu, aloitusvauriot blast markereina,
              bio-plasma Str = puolet aloitusvaurioista 3D6 cm:iin; kilvet ja
              holofieldit eivät suojaa */
  *tyranidCatastrophic(target, attacker) {
    const roll = this.d66();
    const row = B.TYRANID_CATASTROPHIC.find(r => roll <= r.max) || B.TYRANID_CATASTROPHIC[0];
    if (row.key === 'carcass' || row.key === 'throes') {
      target.blazing = row.key === 'throes';
      this.addBlast(target.x, target.y);
      yield* this.say('☠ ' + target.label() + ' TUHOUTUI — 2D6 = ' + roll + ': ' + row.name + ', ' + row.fi + '.', 'kill');
      return;
    }
    if (row.key === 'eruption') {
      const n = Math.floor(target.hitsMax / 2);
      yield* this.say('☠☠ ' + target.label() + ' — 2D6 = ' + roll + ': BIOLOGICAL ERUPTION! ' + n +
        ' blast markeria, pyro-acid FP ' + target.hitsMax + ' 3D6 cm säteelle.', 'kill');
      yield* this.explosion(target, n, 0, attacker, { pyroFp: target.hitsMax });
      return;
    }
    const n = target.hitsMax;
    const str = Math.floor(target.hitsMax / 2);
    yield* this.say('☠☠☠ ' + target.label() + ' — 2D6 = 12: BIO-PLASMA DETONATION! ' + n +
      ' blast markeria, bio-plasma Str ' + str + ' 3D6 cm säteelle (kilvet ja holofieldit eivät suojaa).', 'kill');
    yield* this.explosion(target, n, 0, attacker, { bioPlasma: str });
  }

  /** Räjähtävä alus (Rulebook s. 69-70; tyranidit Fleets s. 423).
      kind.pyroFp    = pyro-acid-patteri tällä FP:llä jokaiseen säteellä olevaan
      kind.bioPlasma = bio-plasma tällä Str:llä, ohittaa kilvet ja holofieldit
      muuten lanssiosumat lanceStr. */
  *explosion(target, blastN, lanceStr, attacker, kind) {
    /* Pyro-acid-iskun blast marker -siirrot luetaan räjähdystä edeltävästä
       tilanteesta: räjähdyksen omat markerit ovat sen lähtöpisteessä. */
    const before = this.blast.slice();
    for (let i = 0; i < blastN; i++) {
      const a = (i / blastN) * Math.PI * 2;
      const r = i === 0 ? 0 : SIZES.blast * 2;
      this.addBlast(target.x + Math.cos(a) * r, target.y + Math.sin(a) * r);
    }
    this.effect({ type: 'boom', x: target.x, y: target.y });
    const rad = this.dice.nd6(3);
    target.dead = true; target.hulk = true;
    this.recalculateVP();
    for (const s of this.ships) {
      if (s.id === target.id || !s.alive) continue;
      if (dist(s, target) > rad) continue;
      yield* this.offerBrace(s, target);
      if (kind && kind.pyroFp) {
        yield* this.eruptionGunnery(target, s, kind.pyroFp, attacker, before, rad);
        continue;
      }
      if (kind && kind.bioPlasma != null) {
        /* Bio-plasma: 4+ panssarista riippumatta, ohittaa kilvet/sporet
           (s. 419); "Shields and holofields are not effective against the
           detonation" (s. 423). Reactive hull pelastaa ("ANY time", s. 402). */
        let hits = 0;
        for (let i = 0; i < kind.bioPlasma; i++) if (this.d6() >= 4) hits++;
        yield* this.say('  Bio-plasmaräjähdys ' + rad + ' cm: ' + s.short + ' saa Str ' + kind.bioPlasma +
          ' → ' + hits + ' osumaa (ohittaa kilvet ja holofieldit).', 'crit');
        if (hits) yield* this.applyMixedHits(s, 0, hits, attacker, 'bio-plasmaräjähdys', null, { bypassNoHolofield: true });
        continue;
      }
      let hits = 0;
      for (let i = 0; i < lanceStr; i++) if (this.d6() >= 4) hits++;
      yield* this.say('  Räjähdys ' + rad + ' cm: ' + s.short + ' saa ' + lanceStr + 'D6 lanssiosumaa → ' + hits + '.', 'crit');
      /* Fleets s. 303: holofieldit eivät suojaa "any area effects such as Warp
         Drive implosions" eivätkä räjähtäviä aluksia (A2-L23). */
      if (hits) yield* this.applyHits(s, hits, attacker, true, 'räjähdys', undefined, undefined, { noHolofield: true });
    }
    // ordnance räjähdyksen sisällä
    this.ord = this.ord.filter(o => Math.hypot(o.x - target.x, o.y - target.y) > rad);
  }

  /** Biological eruption (Fleets s. 423): "Make a pyro-acid attack against
      every target within 3D6 cm, with a firepower equal to the ship's
      starting damage." Pyro-acid on tavallinen patteri (s. 420): gunnery-
      taulukko räjähtäneen aluksen paikalta, kohteen aspekti ja siirrot kuten
      ampuessa, kilvet ja sporet imevät, kriittinen tuo lisä-Fire!-tuloksen.
      Holofield on gunnery-tulta vastaan sarakesiirto, ei pelastus. */
  *eruptionGunnery(origin, s, fp, attacker, markers, rad) {
    const from = { id: origin.id, x: origin.x, y: origin.y, heading: origin.heading, rules: origin.rules };
    const w = { type: 'battery', fp, pyroAcid: true, name: 'pyro-acid-purkaus', fi: 'pyro-acid-purkaus' };
    let col = this.baseColumnFor(s, from, w);
    const saved = this.gunneryBlastSnapshot;
    this.gunneryBlastSnapshot = { shipId: from.id, markers };
    const shifts = this.columnShifts(from, w, s);
    this.gunneryBlastSnapshot = saved;
    for (const sh of shifts) col += sh[1];
    col = Math.max(0, Math.min(4, col));
    const dice = gunneryDice(fp, col);
    const arm = armourFacing(s, from);
    const hits = this.dice.pool(dice).filter(r => r >= arm).length;
    yield* this.say('  Pyro-acid-purkaus ' + rad + ' cm: ' + s.short + ' FP ' + fp +
      (shifts.length ? ' [' + shifts.map(x => x[0]).join(', ') + ']' : '') +
      ' → ' + dice + 'D6 vs ' + arm + '+ → ' + hits + ' osumaa.', 'crit');
    if (hits) yield* this.applyHits(s, hits, attacker, true, 'pyro-acid-purkaus', undefined, w);
  }

  /** Tyranid 12 Massive Haemorrhage (Fleets s. 423): "Make a bio-plasma
      attack with Strength 1 against any other target within 2D6 cm.
      Holofields do not protect against this damage." Jokainen muu alus
      (oma tai vieras) säteellä saa Str 1 bio-plasman (TULKINNAT). Vauriot
      hyvitetään vuotavan aluksen laivastolle. */
  *haemorrhage(ship) {
    const rad = this.dice.nd6(2);
    const hitList = this.ships.filter(s => s.alive && s.id !== ship.id && dist(s, ship) <= rad);
    yield* this.say('  🩸 ' + ship.short + ' suihkuttaa bio-plasmaa 2D6 = ' + rad + ' cm: ' +
      (hitList.length ? hitList.map(s => s.short).join(', ') : 'ei kohteita') + '.', 'crit');
    for (const s of hitList) {
      if (!s.alive) continue;
      yield* this.offerBrace(s, ship);
      const hit = this.d6() >= 4 ? 1 : 0;
      if (hit) yield* this.applyMixedHits(s, 0, 1, ship, 'bio-plasma (verenvuoto)', null, { bypassNoHolofield: true });
      else yield* this.say('  ' + s.short + ' väisti bio-plasman.', 'dim');
    }
  }

  /** Gunz-tulivoiman heitto (fpDice). Maniac Gunners / Bad Moonz (Fleets s. 366, 369, 371): "may re-roll the dice
      for the firepower of its gunz" — uusitaan, jos tulos jää alle odotusarvon (TULKINNAT T-ORK-8). */
  rollFp(ship, w) {
    const roll = () => this.dice.nd6(w.fpDice.n) + w.fpDice.plus;
    let fp = roll();
    if (ship.profile.maniacGunners && fp < w.fpDice.n * 3.5 + w.fpDice.plus && this.upgradeSystemFree(ship, 'maniac')) fp = roll();
    return fp;
  }

  /** Space hulk (Fleets s. 390): "Looted Torpedoes and Maniac Gunners upgrades can be used to affect only one weapon
      system or torpedo battery per turn. Which system is being affected must be nominated before the roll is made".
      Malli: vuoron ensimmäinen heitto on nimetty järjestelmä (käytetty, uusittiin tai ei). Muille aluksille aina true. */
  upgradeSystemFree(ship, kind) {
    if (!ship.profile.upgradeOneSystem) return true;
    const serial = this.fleetTurnSerial ? this.fleetTurnSerial[ship.fleet] : 0;
    ship.upgradeUsed = ship.upgradeUsed || {};
    if (ship.upgradeUsed[kind] === serial) return false;
    ship.upgradeUsed[kind] = serial;
    return true;
  }

  /* ----------------------------------------------------- ORDNANCE LAUKAISU */
  bayStrength(ship, w) {
    if (ship.hulkMods) return ship.hulkReduce(w, this.bayStrengthRaw(ship, w));
    return this.bayStrengthRaw(ship, w);
  }
  bayStrengthRaw(ship, w) {
    if (!w.baysDice) return w.bays || 0;
    if (ship.variableBayCapacity[w.id] == null) {
      let rolled = w.baysDice.plus || 0;
      for (let i = 0; i < (w.baysDice.n || 1); i++) {
        rolled += w.baysDice.d === 3 ? this.d3() : this.d6();
      }
      ship.variableBayCapacity[w.id] = rolled;
    }
    return ship.variableBayCapacity[w.id];
  }

  *launchOrdnance(ship) {
    const enemies = this.enemiesOf(ship);
    if (!enemies.length) return;
    /* Rulebook s. 99: jalustakontaktissa olevat laivueen alukset saisivat
       yhdistää salvonsa tai aaltonsa; malli laukaisee aina aluksittain. */
    if (this.inSquad(ship) && ship.profile.weapons.some(w => w.type === 'torpedo' || w.type === 'bay') &&
        ship.squad.members.some(m => m !== ship && m.alive && dist(m, ship) < SIZES.base * 2 + 0.1)) {
      this.approx('squad_combined_salvo_missing',
        'laivueen kontaktissa olevat alukset laukaisevat ordnancen erikseen; yhdistettyä salvoa/aaltoa ' +
        'ei mallinneta (Rulebook s. 99)');
    }

    for (const w of ship.profile.weapons) {
      if (!ship.weaponOk(w)) continue;

      if (w.type === 'torpedo' && ship.torpLoaded && !this.terrainAt(ship, 'asteroid', SIZES.base)) {
        if (w.alternateProw && ship.alternateProwMode === 'bombardment') continue;
        const plan = window.BFGAI.torpedoPlan(this, ship, w, enemies);
        if (!plan) continue;
        let str = w.str;
        let note = '';
        if (w.strDice) {
          str = this.dice.nd6(w.strDice.n) + w.strDice.plus;
          /* Looted Torpedoes (Fleets s. 366, 371): "may re-roll the dice for the Strength of torpedo salvoes" —
             uusitaan alle odotusarvon jäävä heitto (T-ORK-8). */
          if (ship.profile.lootedTorps && str < w.strDice.n * 3.5 + w.strDice.plus && this.upgradeSystemFree(ship, 'looted')) str = this.dice.nd6(w.strDice.n) + w.strDice.plus;
          note = ' (launcha-heitto ' + str + ')';
        }
        if (ship.hulkMods) str = ship.hulkReduce(w, str);
        str = ship.reduceOrdnance(str);
        if (str <= 0) continue;
        ship.torpLoaded = false;
        this.ord.push({
          kind: 'torp', id: 'O' + (UID++), fleet: ship.fleet, owner: ship.id,
          x: ship.x + Math.cos(plan.heading) * (SIZES.base + 0.5),
          y: ship.y + Math.sin(plan.heading) * (SIZES.base + 0.5),
          px: ship.x, py: ship.y,
          heading: plan.heading, speed: w.speed, str, attacked: {}, boarding: !!w.boarding,
          /* Rulebook s. 78: torpedo ei käänny samassa ordnance-vaiheessa
             jossa se laukaistiin; laukaisua seuraava vaihe on serial + 1. */
          launchPhase: this.ordnancePhaseSerial + 1,
          launchIgnore: this.ships.filter(s => s.id !== ship.id && s.fleet === ship.fleet &&
            !s.dead && dist(s, ship) < SIZES.base * 2 + 0.1).map(s => s.id)
        });
        this.dstats[ship.fleet].torpSalvos++;
        /* E5: Tau-ohjukset (gravitic launcher, Fleets s. 451) ja DE:n
           leech-torpedot (s. 347) — salvon lisäkentät, ks. e5TorpedoFields. */
        if (w.gravitic || w.leech) this.e5TorpedoFields(this.ord[this.ord.length - 1], w, plan);
        yield* this.say('🚀 ' + ship.short + ' laukaisee ' + (w.gravitic ? 'Tau-ohjussalvon' : w.leech ? 'leech-torpedosalvon' : 'torpedosalvon') +
          ' Str ' + str + note + ' (nopeus ' + (w.gravitic ? (w.minSpeed || 20) + '–' : '') + w.speed + ' cm).', ship.fleet);
      }

      // Launch bays are aggregated below so port and starboard capacity are
      // launched together and rounded only once after reductions.
    }

    const bayWeapons = ship.profile.weapons.filter(w => w.type === 'bay' && ship.weaponOk(w));
    if (ship.bayLoaded && bayWeapons.length && window.BFGAI.usesDoctrineCraft &&
        window.BFGAI.usesDoctrineCraft(this, ship)) {
      /* E4 craft/fighterShare (luku 2, 4.2): doktriinin monen aallon laukaisu. */
      const totalBays = bayWeapons.reduce((n, w) => n + this.bayStrength(ship, w), 0);
      yield* this.launchDoctrineCraft(ship, bayWeapons, totalBays, enemies);
    } else if (ship.bayLoaded && bayWeapons.length) {
      const totalBays = bayWeapons.reduce((n, w) => n + this.bayStrength(ship, w), 0);
      const plan = window.BFGAI.craftPlan(this, ship, { type: 'bay', bays: totalBays }, enemies);
      const bays = ship.reduceOrdnance(totalBays);
      if (plan && bays > 0) {
        const cap = this.launchCapacity(ship.fleet);
        /* Impalerit eivät kuulu hangaarikattoon (Fleets s. 346, E5). */
        const inPlay = this.ord.filter(o => o.fleet === ship.fleet && o.kind === 'craft' && o.mission !== 'impaler')
          .reduce((n, o) => n + o.markers.length, 0);
        /* KORJAUSLISTA P5: oletuksena laukaisu = hangaarit ja vain markerikatto
           on kaksinkertainen (Fleets s. 424). Variantti 'double' lukee
           Rulebook s. 73:n "may launch up to twice this number" myös
           laukaisumääräksi. */
        const launchFactor = this.variants.launch === 'double' ? (ship.rules.ordnanceMarkerFactor || 1) : 1;
        const n = Math.min(bays * launchFactor, Math.max(0, cap - inPlay));
        if (n > 0) {
          const markers = [];
          /* Excellent Pilots (Rulebook s. 159; Fleets s. 453): lippulaivan
             koneet merkitään (ace) — ks. aceSave ja pommittajien uusinta (E5). */
          const ace = !!ship.profile.excellentPilots;
          for (let i = 0; i < n; i++) markers.push(ace ? { craft: plan.mix[i % plan.mix.length], ace: true }
            : { craft: plan.mix[i % plan.mix.length] });
          ship.bayLoaded = false;
          const aim = plan.intercept || plan.target;
          const a = bearing(ship, aim);
          const wave = {
            kind: 'craft', id: 'O' + (UID++), fleet: ship.fleet, owner: ship.id,
            x: ship.x + Math.cos(a) * (SIZES.base + 0.5),
            y: ship.y + Math.sin(a) * (SIZES.base + 0.5),
            px: ship.x, py: ship.y,
            markers, targetId: plan.target.id,
            interceptId: plan.intercept ? plan.intercept.id : null,
            mission: plan.mission || 'strike',
            hostId: plan.host ? plan.host.id : null,
            capAttached: false,
            speed: Math.min.apply(null, markers.map(m => CRAFT[m.craft].speed))
          };
          /* Rulebook s. 81: hävittäjä menee CAP:iin vasta pohjakontaktissa
             isäntään. Oman kantajan viereen laukaistu on kontaktissa heti;
             muualle lähetetty lentää isännän luo ordnance-vaiheessa. */
          if (wave.mission === 'cap' && plan.host && this.capInContact(wave, plan.host)) {
            this.attachCap(wave, plan.host);
          }
          this.ord.push(wave);
          this.noteLaunch(wave);
          yield* this.say('✈ ' + ship.short + ' laukaisee ' + n + ' laivuetta: ' +
            markers.map(m => CRAFT[m.craft].fi).join(', ') +
            (bayWeapons.some(w => w.baysDice) ? ' (variable launch capacity ' + totalBays + ')' : '') +
            (plan.intercept ? ' — torjuntatehtävä kohti vihollisen ordnancea.' : '.'), ship.fleet);
        }
      }
    }
    /* Impaler assault module (Fleets s. 346, E5): oma laukaisunsa, ei
       hangaarikattoa. */
    if (ship.impalerLoaded && ship.profile.weapons.some(w => w.type === 'impaler')) {
      yield* this.launchImpalers(ship, enemies);
    }
  }

  /** E4 laskuri: laukaistut laivueet tehtävittäin (luku 5). */
  noteLaunch(wave) {
    const st = this.dstats[wave.fleet];
    st.waves++;
    for (const mm of wave.markers) {
      if (CRAFT[mm.craft] && CRAFT[mm.craft].role === 'fighter') st.launchFighters++; else st.launchStrike++;
    }
    st.launch[wave.mission || 'strike'] = (st.launch[wave.mission || 'strike'] || 0) + wave.markers.length;
  }

  /** E4: doktriinin laukaisu (luku 4.2). Rulebook s. 85: "When a ship launches
      its attack craft squadrons it can despatch them as individual squadrons
      or combine them into waves" — hangaarit saa jakaa useaan aaltoon, joista
      jokaisella on oma tehtävänsä. Määrä ja katto kuten launchOrdnancessa
      (Rulebook s. 73, Fleets s. 424, KORJAUSLISTA P5). */
  *launchDoctrineCraft(ship, bayWeapons, totalBays, enemies) {
    const bays = ship.reduceOrdnance(totalBays);
    if (bays <= 0) return;
    const cap = this.launchCapacity(ship.fleet);
    /* Impalerit eivät kuulu hangaarikattoon (Fleets s. 346) — sama rajaus
       kuin launchOrdnancen auto-polussa (E5, yhdistetty E4:ään). */
    const inPlay = this.ord.filter(o => o.fleet === ship.fleet && o.kind === 'craft' && o.mission !== 'impaler')
      .reduce((n, o) => n + o.markers.length, 0);
    const launchFactor = this.variants.launch === 'double' ? (ship.rules.ordnanceMarkerFactor || 1) : 1;
    const n = Math.min(bays * launchFactor, Math.max(0, cap - inPlay));
    if (n <= 0) return;
    /* Excellent Pilots (Rulebook s. 159; Fleets s. 453): lippulaivan koneet
       merkitään (ace) myös doktriinin aalloissa (E5, yhdistetty E4:ään). */
    const ace = !!ship.profile.excellentPilots;
    const plan = window.BFGAI.craftPlanDoctrine(this, ship, n, enemies);
    if (!plan || !plan.waves || !plan.waves.length) return;
    ship.bayLoaded = false;
    let used = 0;
    const MISSION_FI = { cap: 'CAP', intercept: 'torjuntatehtävä', mine: 'miinatehtävä',
      strike: 'isku', escort: 'saattotehtävä' };
    for (const spec of plan.waves) {
      const k = Math.min(spec.mix.length, n - used);
      if (k <= 0) break;
      used += k;
      const markers = spec.mix.slice(0, k).map(c => (ace ? { craft: c, ace: true } : { craft: c }));
      const aim = spec.intercept || spec.host || spec.target || enemies[0];
      const a = bearing(ship, aim);
      const wave = {
        kind: 'craft', id: 'O' + (UID++), fleet: ship.fleet, owner: ship.id,
        x: ship.x + Math.cos(a) * (SIZES.base + 0.5),
        y: ship.y + Math.sin(a) * (SIZES.base + 0.5),
        px: ship.x, py: ship.y,
        markers, targetId: spec.target ? spec.target.id : null,
        interceptId: spec.intercept ? spec.intercept.id : null,
        mission: spec.mission || 'strike',
        hostId: spec.host ? spec.host.id : null,
        capAttached: false,
        speed: Math.min.apply(null, markers.map(m => CRAFT[m.craft].speed)),
        doc: true, mineSlot: spec.slot || 0, mineSlots: spec.slots || 1
      };
      if (wave.mission === 'cap' && spec.host && this.capInContact(wave, spec.host)) this.attachCap(wave, spec.host);
      this.ord.push(wave);
      this.noteLaunch(wave);
      const what = wave.mission === 'cap' ? 'CAP aluksella ' + (spec.host ? spec.host.short : ship.short)
        : wave.mission === 'strike' ? 'isku alukseen ' + (spec.target ? spec.target.short : '?')
        : wave.mission === 'intercept' ? (spec.intercept ? 'torjuntatehtävä kohti vihollisen ordnancea' : 'torjuntatehtävä (odotusasema)')
        : MISSION_FI[wave.mission] || wave.mission;
      yield* this.say('✈ ' + ship.short + ' laukaisee ' + k + ' laivuetta: ' +
        markers.map(m => CRAFT[m.craft].fi).join(', ') + ' — ' + what + ' (doktriini).', ship.fleet);
    }
  }

  /** Fleets s. 359: koskee orkkilaivastoa jossa on muuttuvan launch bay
      -vahvuuden alus (baysDice). */
  usesCraftUseOrLose(fleet) {
    if (!this.rulesOf(fleet).craftUseOrLose) return false;
    return this.of(fleet).some(s => s.profile.weapons.some(w => w.type === 'bay' && w.baysDice));
  }

  /** "Any excess attack craft above this total are removed at the end of the
      turn as they run out of fuel" (Fleets s. 359). Kapasiteetti on heitetty
      saman vuoron ordnance-vaiheessa; poistetaan uusimmat aallot ensin. */
  *removeExcessCraft(fleet) {
    const cap = this.pendingCraftCap[fleet];
    this.pendingCraftCap[fleet] = null;
    if (cap == null) return;
    const waves = this.ord.filter(o => o.fleet === fleet && o.kind === 'craft');
    let excess = waves.reduce((n, o) => n + o.markers.length, 0) - cap;
    if (excess <= 0) return;
    let removed = 0;
    for (const wave of waves.reverse()) {
      const remove = Math.min(excess, wave.markers.length);
      wave.markers.splice(Math.max(0, wave.markers.length - remove), remove);
      excess -= remove; removed += remove;
      if (!wave.markers.length) this.remove(wave);
      if (excess <= 0) break;
    }
    yield* this.say('Variable launch capacity ' + cap + ': ' + removed +
      ' ylimääräistä attack craft -laivuetta poistettiin vuoron lopussa (Fleets s. 359).', 'dim');
  }

  launchCapacity(fleet) {
    let n = 0;
    for (const s of this.aliveOf(fleet)) {
      const bays = s.profile.weapons
        .filter(w => w.type === 'bay' && s.weaponOk(w))
        .reduce((sum, w) => sum + this.bayStrength(s, w), 0);
      /* Fleets s. 424: tyranidit saavat pöydälle KAKSINKERTAISEN määrän
         markereita laukaisukapasiteettiinsa nähden. Kapasiteetti lasketaan
         elävistä aluksista, joten hive shipin kuolema katkaisee virran. */
      n += s.reduceOrdnance(bays) * (s.rules.ordnanceMarkerFactor || 1);
    }
    return n;
  }

  /** Sepulchre ja star pulse generator, Fleets s. 400-402.
      Sepulchre: kaikki ordnance 20 cm:n sisällä tuhoutuu 4+ (paitsi
      ei-boarding-torpedot). Star pulse: yksi noppa jokaista vihollisalusta
      vastaan 20 cm:n sisällä ja 4+ jokaista ORDNANCE-MARKERIA vastaan.
      Kumpaakaan ei voi käyttää erikoiskäskyillä tai crippled-tilassa. */
  *necronAreaWeapons(fleet) {
    for (const s of this.aliveOf(fleet)) {
      if (s.orders || s.crippled) continue;

      if (s.profile.sepulchre && !s.hasCrit('nc_sepulchre')) {
        /* Psyykkinen isku (Fleets s. 400, A2-L25): "The Sepulchre is used to
           attack one enemy ship that is within 20cm range ... make a
           Leadership test for the enemy vessel being attacked ... If it is
           failed, then the ship's Leadership is permanently reduced by 1 ...
           Also the ship may not use any special orders until after the end
           of their next turn. This includes Brace for Impact." Kohde: se jonka
           epäonnistumisen odotusarvo (pistearvo × P(epäonnistuu)) on suurin. */
        const victim = this.sepulchreTarget(s);
        if (victim) {
          const ld = this.leadershipFor(victim);
          const roll = (yield* this.ldTest(victim, { ld, kind: 'sepulchre',
            label: victim.short + ' Sepulchre-testi' })).roll;
          if (roll <= ld) {
            yield* this.say('🌑 ' + s.short + ' avaa Sepulchren alukseen ' + victim.short + ': Ld-testi ' + roll +
              ' ≤ ' + ld + ' — kapteeni palauttaa järjestyksen.', 'dim');
          } else {
            this.reduceLd(victim, 1);
            victim.sepulchreLock = true;
            victim.sepulchreReleaseAfterOwnTurn = this.fleetTurnSerial[victim.fleet] + 1;
            yield* this.say('🌑 ' + s.short + ' avaa Sepulchren alukseen ' + victim.short + ': Ld-testi ' + roll +
              ' > ' + ld + ' — miehistö sekoaa: Ld −1 pysyvästi, ei erikoiskäskyjä (ei edes Bracea) ' +
              'seuraavan oman vuoron loppuun.', 'crit');
          }
        }
        let killed = 0;
        for (const m of this.ord.slice()) {
          if (m.fleet === fleet) continue;
          if (m.kind === 'torp' && !m.boarding) continue;
          if (dist(s, m) > s.profile.sepulchre) continue;
          if (this.d6() >= 4) { killed += (m.markers ? m.markers.length : 1); this.remove(m); }
        }
        if (killed) yield* this.say('🌑 ' + s.short + ' avaa Sepulchren: ' + killed +
          ' ordnance-markeria tuhoutui 20 cm:n sisällä.', fleet);
      }

      if (s.profile.starPulse) {
        const r = s.profile.starPulse;
        let hitShips = 0, killedOrd = 0;
        for (const e of this.aliveOf(this.other(fleet))) {
          if (dist(s, e) > r) continue;
          const arm = armourFacing(e, s);
          /* "an area effect that cannot be saved against by holofields or
             anything similar" (Fleets s. 400, A2-L23) */
          if (this.d6() >= arm) {
            hitShips++;
            yield* this.applyHits(e, 1, s, true, 'star pulse', undefined, undefined, { noHolofield: true });
          }
        }
        for (const m of this.ord.slice()) {
          if (m.fleet === fleet || dist(s, m) > r) continue;
          if (m.markers && m.markers.length) {
            const before = m.markers.length;
            m.markers = m.markers.filter(() => this.d6() < 4);
            killedOrd += before - m.markers.length;
            if (!m.markers.length) this.remove(m);
          } else if (this.d6() >= 4) { killedOrd++; this.remove(m); }
        }
        if (hitShips || killedOrd) {
          yield* this.say('⚡ ' + s.short + ' laukaisee star pulsen 20 cm: ' + hitShips +
            ' alusta osui, ' + killedOrd + ' ordnance-markeria tuhoutui.', fleet);
        }
      }
    }
  }

  /** Leadership tavalliseen Ld-testiin (ei Command check -muuttujia, Rulebook
      s. 49). Tyranidin dronella ei ole omaa Ld:tä (Fleets s. 416), joten se
      testaa kuten Bracessa: lähimmän hive shipin Ld 45 cm:n sisältä, muuten 7
      (TULKINNAT T-E1b-4). */
  leadershipFor(ship) {
    if (ship.ldBase > 0) return ship.ld();
    if (ship.rules.instinctive) {
      const hive = this.nearestSynapse(ship);
      return hive ? hive.ld() : (ship.rules.braceDefaultLd || 7);
    }
    return ship.ld();
  }

  /** Sepulchren kohde (Fleets s. 400): vihollisalus 20 cm:n sisällä, jonka
      epäonnistumisesta on eniten hyötyä — pistearvo × P(2D6 > Ld). Ei kuluta
      noppaa. */
  sepulchreTarget(s) {
    const pass = [0, 0, .028, .083, .167, .278, .417, .583, .722, .833, .917, .972, 1];
    let best = null, bestV = 0;
    for (const e of this.enemiesOf(s)) {
      if (dist(s, e) > s.profile.sepulchre) continue;
      const ld = Math.max(0, Math.min(12, this.leadershipFor(e)));
      const v = Math.max(1, e.points || 0) * (1 - pass[ld]) + (e.ordersLocked() ? 0 : 1);
      if (v > bestV + 1e-9 || (Math.abs(v - bestV) <= 1e-9 && best && dist(s, e) < dist(s, best))) {
        best = e; bestV = v;
      }
    }
    return best;
  }

  /** Necron Portal (Fleets s. 401, A2-L7): "Each portal confers an additional
      hit and run attack to the Necron vessel. These have a range of 10cm and,
      as normal, can only be made against ships whose shields are down."
      Teleportin Hull Point -raja ei päde, paitsi Raider (escort) ei boardaa
      yli 6 HP:n kohdetta. Erikoiskäskyt eivät estä, mutta crippled TAI Brace
      puolittaa (alaspäin) ja crippled + braced capital ship ei tee niitä
      lainkaan. Portaali ei ole patteri. Ratkaistaan loppuvaiheessa
      teleporttien rinnalla (Rulebook s. 92 "Necron Portals are not teleport
      attacks in the normal manner"). Kohde: lähin kelpaava aseen kaaressa. */
  *portalAttacks(fleet) {
    for (const s of this.aliveOf(fleet)) {
      const portals = s.profile.weapons.filter(w => w.type === 'portal' && s.weaponOk(w));
      if (!portals.length) continue;
      let n = portals.reduce((k, w) => k + (w.portals || 0), 0);
      const braced = s.orders === 'brace';
      if (s.crippled && braced && s.profile.type !== 'Escort') n = 0;
      else if (s.crippled || braced) n = Math.floor(n / 2);
      if (n <= 0) continue;
      const raider = s.profile.type === 'Escort';
      let made = 0;
      for (const w of portals) {
        let k = Math.min(n - made, w.portals || 0);
        while (k > 0 && s.alive) {
          const cands = this.enemiesOf(s).filter(e => dist(s, e) <= (w.range || 10) &&
            inArc(w.arc || 'ALL', arcOf(s, e)) && e.shields() <= 0 && (!raider || e.hits <= 6));
          if (!cands.length) break;
          const t = cands.sort((a, b) => dist(s, a) - dist(s, b))[0];
          k--; made++;
          yield* this.say('🌀 ' + s.short + ' avaa portaalin alukseen ' + t.short + ' (kilvet alhaalla, ' +
            dist(s, t).toFixed(0) + ' cm) — hit-and-run.', fleet);
          yield* this.offerBrace(t, s);
          yield* this.hitAndRun(t, s, 'portal');
          if (this.over) return;
        }
      }
    }
  }

  /* --------------------------------------------------------- ORDNANCE-VAIHE */
  *ordnancePhase(fleet) {
    yield* this.necronAreaWeapons(fleet);
    this.phaseName = 'Ordnance';
    this.ordnancePhaseSerial++;
    this.resPhase++;                    // resilient-pelastus kerran vaiheessa (Rulebook s. 86)
    for (const s of this.ships) {
      s.turretMode = null; s.fleetDefenceTarget = null; s.fleetDefenceCommitted = 0;
    }
    /* Rulebook s. 73: jos koneita on pelissä enemmän kuin hangaareja, uutta
       ei saa laukaista (launchOrdnance hoitaa sen), mutta lennossa olevia EI
       poisteta — kapasiteetin putoaminen (crippled, tuhottu, Brace) ei pyyhi
       parvea pöydältä. Pakkopoisto on vain orkkien muuttuvan launch bay
       -vahvuuden sääntö (Fleets s. 359): kapasiteetti heitetään oman vuoron
       ordnance-vaiheessa ja ylimäärä poistetaan vuoron lopussa
       ("use 'em or lose 'em"), ks. removeExcessCraft(). */
    this.pendingCraftCap[fleet] = null;
    if (this.usesCraftUseOrLose(fleet)) {
      const currentCraft = this.ord.filter(o => o.fleet === fleet && o.kind === 'craft')
        .reduce((n, o) => n + o.markers.length, 0);
      if (currentCraft > 0) this.pendingCraftCap[fleet] = this.launchCapacity(fleet);
    }

    for (const fl of [fleet, this.other(fleet)]) {
      if (!this.ord.length) break;
      /* Rulebook s. 82 (K6): CAP:sta saa lähteä myös "During the owning
         player's part of their opponent's Ordnance Phase" — vastustajan
         ordnance-vaiheessa omistajan osuuden alussa, ennen kuin sen ordnance
         liikkuu, jolloin vapautettu aalto liikkuu heti. */
      if (fl !== fleet) yield* this.capReleaseOrdnance(fl);
      const list = this.ord.filter(o => o.fleet === fl);
      for (const m of list) {
        if (this.ord.indexOf(m) < 0) continue;
        yield* this.moveOrdnance(m);
        if (this.over) return;
      }
    }
    yield* this.eldarSecondMove(fleet);
  }

  /** Fleets s. 302-303: "Eldar ships move in their movement phase and in the
      ordnance phase of their own turn ... The second move is made in the
      ordnance phase after any ordnance is moved, but apart from this all the
      rules described for Eldar movement will apply." (A2-L10) Sama
      executeMove kuin ensimmäisessä liikkeessä: ordnance-kontaktit, blast
      marker -testi ("after each of their two movements"), maasto ja reuna.
      Lock On: ei käännöstä kummassakaan liikkeessä, mutta liike tehdään.
      Toisessa liikkeessä ei julisteta boardingia eikä anneta käskyjä. */
  *eldarSecondMove(fleet) {
    for (const s of this.aliveOf(fleet)) {
      if (!s.alive || !s.profile.freeTurn || s.profile.noSecondMove || s.grappledWith) continue;
      this.secondMove = true;
      /* Rulebook s. 96: muodostelma pitää säilyttää myös toisessa liikkeessä —
         tekoäly saa laivuetoverit kuten ensimmäisessä liikkeessä (moveShip,
         moveUnit). Jo liikkuneiden paikka on tässä vaiheessa sama kuin
         toisen liikkeen alussa (unitMovedSerial). */
      const mates = this.inSquad(s) ? s.squad.members.filter(m => m !== s && m.alive) : [];
      let plan;
      try {
        plan = mates.length ? window.BFGAI.planMove(this, s, { mates }) : window.BFGAI.planMove(this, s);
      } finally { this.secondMove = false; }
      plan.order = null; plan.board = false; plan.ram = null; plan.secondMove = true;
      yield* this.executeMove(s, plan);
      if (this.over) return;
    }
  }

  remove(m) { const i = this.ord.indexOf(m); if (i >= 0) this.ord.splice(i, 1); }

  /** Combat Air Patrol (Rulebook s. 81-82): hävittäjä pohjakontaktissa
      omaan alukseen liikkuu sen mukana ja tuhoaa hyökkäävän ordnancen 1:1.
      Tämä on sääntökirjan varsinainen vastaus suureen attack craft -aaltoon;
      turretit ovat viivytys, eivät ratkaisu.
      attachedOnly: vain isännän pohjakontaktissa olevat (ne jotka voivat
      torjua nyt); ilman sitä myös isännän luo vielä lentävät. */
  capMarkersFor(ship, attachedOnly) {
    let n = 0;
    for (const o of this.capWavesOf(ship, attachedOnly)) n += o.markers.length;
    return n;
  }
  capWavesOf(ship, attachedOnly) {
    return this.ord.filter(o => o.kind === 'craft' && o.fleet === ship.fleet && o.mission === 'cap' &&
      o.hostId === ship.id && (!attachedOnly || o.capAttached));
  }
  capInContact(wave, host) {
    return dist(wave, host) <= SIZES.base + SIZES.craft + 1e-6;
  }
  /** Asettaa aallon CAP:iin isännän pohjakontaktiin (s. 81-82). */
  attachCap(wave, host) {
    wave.capAttached = true;
    wave.hostId = host.id;
    wave.interceptId = null;
    this.placeCap(wave, host);
  }
  placeCap(wave, host) {
    wave.px = wave.x; wave.py = wave.y;
    wave.x = host.x + Math.cos(host.heading + Math.PI) * (SIZES.base + SIZES.craft);
    wave.y = host.y + Math.sin(host.heading + Math.PI) * (SIZES.base + SIZES.craft);
  }
  /** CAP liikkuu isäntänsä mukana liikevaiheessa (s. 81), ei teleporttaa. */
  syncCap(host) {
    for (const o of this.capWavesOf(host, true)) this.placeCap(o, host);
  }
  /** CAP ilman isäntää: s. 81 "Any markers that survive subsequently act as
      separate ordnance markers". Jatkaa tavallisena hävittäjäaaltona. */
  freeCap(wave, intercept, target) {
    wave.mission = intercept ? 'intercept' : 'strike';
    wave.capAttached = false;
    wave.hostId = null;
    wave.interceptId = intercept ? intercept.id : null;
    let t = target || null;
    if (!t) {
      const enemies = this.ships.filter(s => s.fleet !== wave.fleet && s.alive);
      t = enemies.length ? enemies.sort((a, b) => dist(wave, a) - dist(wave, b))[0] : null;
    }
    wave.targetId = t ? t.id : null;
  }

  /** Rulebook s. 82: CAP:sta saa lähteä "At the beginning of the owning
      player's Movement Phase" (tämä) tai omalla osuudellaan vastustajan
      ordnance-vaiheessa (capReleaseOrdnance). Päätös on tekoälyn. */
  *capRelease(fleet) {
    for (const wave of this.ord.slice()) {
      if (wave.kind !== 'craft' || wave.fleet !== fleet || wave.mission !== 'cap' || !wave.capAttached) continue;
      const host = this.ships.find(s => s.id === wave.hostId);
      if (!host || !host.alive) continue;
      const dec = window.BFGAI.releaseCap ? window.BFGAI.releaseCap(this, wave, host) : null;
      if (!dec) continue;
      this.freeCap(wave, dec.intercept || null, dec.target || null);
      yield* this.say('🛡 ' + wave.markers.length + ' CAP-laivuetta irtautuu aluksesta ' + host.short +
        (dec.intercept ? ' torjumaan vihollisen ordnancea.' : '.'), fleet);
    }
  }

  /** Rulebook s. 82, toinen tilanne: "During the owning player's part of
      their opponent's Ordnance Phase". Rajoitus s. 81: jos CAP liikkui
      isäntänsä mukana pidemmälle kuin kone voi liikkua yhdessä ordnance-
      vaiheessa, se "cannot move in the opposing player's Ordnance Phase as
      well" — sellainen CAP ei voi lähteä nyt (lähtö ilman liikettä ei hyödytä).
      Päätös on tekoälyn (BFGAI.releaseCapOrdnance). Ei kuluta noppaa. */
  *capReleaseOrdnance(fleet) {
    if (!window.BFGAI.releaseCapOrdnance) return;
    for (const wave of this.ord.slice()) {
      if (wave.kind !== 'craft' || wave.fleet !== fleet || wave.mission !== 'cap' || !wave.capAttached) continue;
      const host = this.ships.find(s => s.id === wave.hostId);
      if (!host || !host.alive) continue;
      if (this.capMovedTooFar(wave, host)) continue;
      const dec = window.BFGAI.releaseCapOrdnance(this, wave, host);
      if (!dec) continue;
      this.freeCap(wave, dec.intercept || null, dec.target || null);
      this.dstats[fleet].capReleasesOrdnance++;
      yield* this.say('🛡 ' + wave.markers.length + ' CAP-laivuetta irtautuu aluksesta ' + host.short +
        ' vastustajan ordnance-vaiheessa' + (dec.intercept ? ' torjumaan vihollisen ordnancea' : '') +
        ' (Rulebook s. 82).', fleet);
    }
  }

  /** s. 81: liikkuiko CAP isäntänsä mukana viimeisimmässä isännän
      liikevaiheessa pidemmälle kuin koneen nopeus? */
  capMovedTooFar(wave, host) {
    return wave.capFollowSerial === this.fleetTurnSerial[host.fleet] &&
      (wave.capFollowDist || 0) > (wave.speed || 20) + 1e-9;
  }

  /** Kuluttaa CAP-markereita 1:1 hyökkäävää aaltoa vastaan. Rulebook s. 85:
      hävittäjien hyökätessä aaltoon "they must remove any fighter squadrons
      before moving onto the bigger ships" — saattohävittäjät kuluvat ensin. */
  *capIntercept(ship, attacker) {
    let removed = 0, saved = 0;
    /* Uhri: puhtaat hävittäjät, sitten hävittäjänä toimivat (s. 85, T-E1a-8),
       pelastuksella jo pysähtyneet viimeisinä; muista viimeinen kuten ennen. */
    const victimIdx = () => this.fighterFirstVictim(attacker, true);
    for (const o of this.capWavesOf(ship, true)) {
      if (!attacker.markers || !attacker.markers.length) break;
      for (let guard = 0; guard < 64 && attacker.markers.length; guard++) {
        // CAP-markeri: viimeinen joka voi vielä torjua (pelastuksella pysähtynyt ei)
        let ci = -1;
        for (let k = o.markers.length - 1; k >= 0; k--) if (this.canIntercept(o.markers[k])) { ci = k; break; }
        if (ci < 0) break;
        const capMk = o.markers[ci];
        const vi = victimIdx();
        const vic = attacker.markers[vi];
        const r = this.craftExchange(capMk, vic);
        if (r.vic) saved++;
        else {
          attacker.markers.splice(vi, 1);
          this.dstats[ship.fleet].capKills++;
          if (!(CRAFT[vic.craft] && CRAFT[vic.craft].role === 'fighter')) this.dstats[ship.fleet].strikeKillsCap++;
        }
        if (r.atk) saved++; else o.markers.splice(ci, 1);
        removed++;
      }
      if (!o.markers.length) this.remove(o);
    }
    if (removed) {
      this.dstats[ship.fleet].capIntercepts += removed;
      yield* this.say('🛡 Combat Air Patrol torjui ' + removed + ' laivuetta 1:1 aluksen ' +
        ship.short + ' edessä' + (saved ? ' (' + saved + ' resilient-pelastusta)' : '') + '.', ship.fleet);
      if (!attacker.markers.length) this.remove(attacker);
    }
    return removed;
  }

  /** Rulebook s. 82: CAP "will defend against torpedoes and enemy mines";
      hävittäjä torpedoa vastaan: "Remove both the defending and attacking
      markers" (s. 81) — yksi CAP-markeri kuluu ja koko salvo poistuu.
      Resilient CAP-markeri (Thunderhawk, Eldar-hävittäjä) voi selvitä 4+:lla
      (Rulebook s. 86). */
  *capInterceptTorpedo(ship, torp) {
    let wave = null, ci = -1;
    for (const o of this.capWavesOf(ship, true)) {
      for (let k = o.markers.length - 1; k >= 0; k--) if (this.canIntercept(o.markers[k])) { ci = k; break; }
      if (ci >= 0) { wave = o; break; }
    }
    if (!wave) return false;
    const capMk = wave.markers[ci];
    capMk.killPhase = this.resPhase;
    const lives = this.resilientSave(capMk, false) || this.aceSave(capMk);   // Excellent Pilots (RB s. 159, E5)
    if (!lives) wave.markers.splice(ci, 1);
    if (!wave.markers.length) this.remove(wave);
    this.remove(torp);
    this.dstats[ship.fleet].capIntercepts++;
    this.dstats[ship.fleet].capKills++;
    this.dstats[ship.fleet].strikeKillsCap++;
    yield* this.say('🛡 Combat Air Patrol tuhosi ' + (torp.boarding ? 'boarding-' : '') +
      'torpedosalvon (Str ' + torp.str + ') aluksen ' + ship.short + ' edessä — ' +
      (lives ? CRAFT[capMk.craft].fi + ' selvisi 4+ pelastuksella.' : 'yksi CAP-laivue kului.'), ship.fleet);
    return true;
  }

  /** Rulebook s. 78: boarding-torpedo "can make a single 45° turn at the
      start of every Ordnance Phase ... They cannot turn 45° in the same turn
      they are launched." Käännös kohti lähintä edessä olevaa vihollisalusta
      (hylyt ohitetaan, "They may elect to ignore hulks"). */
  boardingTorpedoTurn(m) {
    if (!m.boarding || m.launchPhase == null || this.ordnancePhaseSerial <= m.launchPhase) return null;
    const enemies = this.ships.filter(s => s.fleet !== m.fleet && s.alive);
    if (!enemies.length) return null;
    const rel = (e) => norm(bearing(m, e) - m.heading);
    const ahead = enemies.filter(e => Math.abs(rel(e)) <= Math.PI / 2);
    const pool = ahead.length ? ahead : enemies;
    const t = pool.sort((a, b) => dist(m, a) - dist(m, b))[0];
    const max = Math.PI / 4;
    const turn = Math.max(-max, Math.min(max, rel(t)));
    if (Math.abs(turn) < 0.5 * D2R) return null;
    return { turn, target: t };
  }

  /** Ordnance-markerin liike ordnance-vaiheessa. Kääre laskee E4-
      diagnostiikan (luku 5): hyökkäyskonemarkerien liikkeet ja paikallaan
      pysymiset (liike < 2 cm). Ei noppia eikä lokirivejä. */
  *moveOrdnance(m) {
    const craft = m.kind === 'craft' && Array.isArray(m.markers);
    const atk = craft ? m.markers.filter(mm => CRAFT[mm.craft] && CRAFT[mm.craft].role !== 'fighter').length : 0;
    const sx = m.x, sy = m.y;
    const r = yield* this.moveOrdnanceStep(m);
    if (craft && atk > 0 && r !== 'skip') {
      const st = this.dstats[m.fleet];
      st.craftMoves += atk;
      if (Math.hypot(m.x - sx, m.y - sy) < 2) st.craftParked += atk;
    }
    return r;
  }

  *moveOrdnanceStep(m) {
    /* CAP (Rulebook s. 81-82). Pohjakontaktissa oleva CAP liikkuu isäntänsä
       mukana liikevaiheessa eikä liiku ordnance-vaiheessa ("no double
       moves"). Isännän luo matkalla oleva CAP lentää kuten muutkin koneet,
       enintään nopeutensa, ja asettuu CAP:iin kun saavuttaa pohjakontaktin.
       Ilman isäntää markerit jatkavat itsenäisinä (s. 81). */
    let capHost = null;
    if (m.mission === 'cap') {
      const host = this.ships.find(s => s.id === m.hostId);
      if (!host || !host.alive) this.freeCap(m);
      else if (m.capAttached) return 'skip';
      else if (this.capInContact(m, host)) { this.attachCap(m, host); return 'skip'; }
      else capHost = host;
    }
    /* Rulebook s. 86: pelastuksella selvinnyt resilient-markeri "cannot move
       further for that Ordnance Phase" — esim. vastustajan liikkeessä tässä
       samassa vaiheessa pysähtynyt jää paikalleen, loput jatkavat. */
    if (m.kind === 'craft' && this.splitStopped(m)) return 'skip';

    m.px = m.x; m.py = m.y;
    let budget = m.speed;
    // blast markerit: yksi heitto per liike
    let blastRolled = false;
    const asteroidTested = new Set();

    /* Rulebook s. 78: boarding-torpedon yksi 45° käännös ordnance-vaiheen
       alussa, ei laukaisuvaiheessa. */
    if (m.kind === 'torp') {
      const tt = this.boardingTorpedoTurn(m);
      if (tt) {
        m.heading = norm(m.heading + tt.turn);
        yield* this.say('↪ Boarding-torpedot kääntyivät ' + Math.round(Math.abs(tt.turn) * R2D) + '° kohti alusta ' +
          tt.target.short + '.', 'dim');
      }
      /* Tau-ohjukset (Fleets s. 451, E5): rapautuminen, 45° ohjaus ja
         nopeus 20–40 cm joka ordnance-vaiheessa. */
      if (m.gravitic) {
        budget = yield* this.graviticGuide(m);
        if (this.ord.indexOf(m) < 0) return;
      }
    }

    let minePlace = false;
    if (m.kind === 'craft' && capHost) {
      m.heading = bearing(m, capHost);
    } else if (m.kind === 'craft' && m.doc) {
      /* E4 doktriiniaalto (luku 4.1, Rulebook s. 79): "attack craft can turn
         freely and move in any direction, up to the distance indicated by
         their speed" — tehtävä päättää suunnan ja matkan 0..nopeus. */
      const d = window.BFGAI.craftMove(this, m);
      if (d.mission) m.mission = d.mission;
      if (d.targetId !== undefined) m.targetId = d.targetId;
      if (d.interceptId !== undefined) m.interceptId = d.interceptId;
      m.heading = d.heading;
      budget = Math.max(0, Math.min(m.speed, d.dist));
      if (d.strike) {
        this.dstats[m.fleet].mineStrikes++;
        yield* this.say('💥 Miina-aalto (' + m.markers.length + ' laivuetta) iskee alukseen ' + d.strike.short +
          ' — vihollinen tuli koneiden liikkeen päähän.', m.fleet);
      }
      if (d.unplace) m.minePlaced = false;           // hyödytön miina hakee uuden aseman
      minePlace = !!d.place;
    } else if (m.kind === 'craft') {
      let t = m.interceptId ? this.ord.find(o => o.id === m.interceptId && o.fleet !== m.fleet) : null;
      if (!t && m.interceptId) m.interceptId = null;
      if (!t) {
        t = this.ships.find(s => s.id === m.targetId);
        if (!t || !t.alive) {
          const enemies = this.ships.filter(s => s.fleet !== m.fleet && s.alive);
          if (!enemies.length) { return 'skip'; }
          t = enemies.sort((a, b) => dist(m, a) - dist(m, b))[0];
          m.targetId = t.id;
        }
      }
      m.heading = bearing(m, t);
    }

    const step = 1;
    while (budget > 0) {
      const s = Math.min(step, budget);
      m.x += Math.cos(m.heading) * s;
      m.y += Math.sin(m.heading) * s;
      budget -= s;

      if (m.x < -3 || m.x > TABLE.w + 3 || m.y < -3 || m.y > TABLE.h + 3) {
        this.remove(m);
        yield* this.say('Ordnance-markeri poistui pöydältä.', 'dim');
        return;
      }

      const ordRadius = m.kind === 'torp' ? SIZES.torp : SIZES.craft;
      if (m.kind === 'torp') {
        const obstacle = this.terrain.find(t => (t.type === 'asteroid' || t.type === 'moon' ||
          t.type === 'planet' || t.type === 'rift') &&
          this.terrainContains(t, m, ordRadius));
        if (obstacle) {
          this.remove(m);
          yield* this.say('Torpedosalvo osui kohteeseen ' + obstacle.name + ' ja räjähti.', 'dim');
          return;
        }
      } else {
        for (const field of this.terrain.filter(t => t.type === 'asteroid' &&
          this.terrainContains(t, m, ordRadius))) {
          if (asteroidTested.has(field.id)) continue;
          asteroidTested.add(field.id);
          const before = m.markers.length;
          m.markers = m.markers.filter(() => this.d6() !== 6);
          const lost = before - m.markers.length;
          if (lost) yield* this.say('Attack craft -aalto lensi asteroidikentän läpi: ' + lost + ' laivuetta tuhoutui.', 'dim');
          if (!m.markers.length) { this.remove(m); return; }
        }
      }

      if (!blastRolled) {
        const near = this.blast.some(b => Math.hypot(b.x - m.x, b.y - m.y) < SIZES.blast + 1) ||
          this.terrain.some(t => t.type === 'gas' && this.terrainContains(t, m, ordRadius));
        if (near) {
          blastRolled = true;
          if (m.kind === 'torp') {
            const r = this.d6();
            if (r === 6) {
              this.remove(m);
              yield* this.say('Torpedosalvo ajautui blast markereihin ja tuhoutui (D6 = 6).', 'dim');
              return;
            }
          } else {
            // Rulebook v1.10 s. 85: "if the wave rolls a 6 while moving through
            // Blast Markers, the entire wave is removed." YKSI heitto koko
            // aallolle, ei heittoa per markeri.
            const r = this.d6();
            if (r === 6) {
              const lost = m.markers.length;
              this.remove(m);
              yield* this.say('Attack craft -aalto ajautui blast markereihin ja tuhoutui (D6 = 6, ' +
                lost + ' laivuetta).', 'dim');
              return;
            }
          }
        }
      }

      // toinen ordnance
      const other = this.ord.find(o => {
        if (o === m || Math.hypot(o.x - m.x, o.y - m.y) >= 1.8) return false;
        if (o.fleet !== m.fleet) return true;
        /* Omat hävittäjät tuhoavat omat torpedot (s. 81 "will destroy any
           torpedoes"), mutta EIVÄT omia boarding-torpedoja: "nor are they
           removed by friendly fighters in contact" (Rulebook s. 78, s. 81). */
        const hasFighter = x => x.kind === 'craft' && x.markers.some(mm => craftActsAsFighter(mm.craft));
        return (m.kind === 'torp' && !m.boarding && hasFighter(o)) ||
               (o.kind === 'torp' && !o.boarding && hasFighter(m));
      });
      if (other) {
        yield* this.ordnanceVsOrdnance(m, other);
        if (this.ord.indexOf(m) < 0) return;
        if (this.splitStopped(m)) return;          // resilient-pelastus pysäytti koko aallon
        continue;
      }

      // CAP:iin matkalla oleva hävittäjä asettuu isäntänsä pohjakontaktiin
      if (capHost && this.capInContact(m, capHost)) { this.attachCap(m, capHost); return; }

      // alus
      /* Rulebook s. 78: "Boarding torpedoes do not attack friendly ships
         (including hulks) they come in contact with" ja "They may elect to
         ignore hulks" — boarding-torpedo ohittaa omat alukset ja kaikki
         hylyt. Tavallinen torpedo osuu myös omiin (s. 76 "friend or foe"). */
      const shipHit = this.ships.find(s => !s.dead &&
        (m.kind === 'torp' || s.fleet !== m.fleet) &&
        !(m.kind === 'torp' && m.boarding && (s.fleet === m.fleet || s.hulk)) &&
        !(m.kind === 'torp' && m.launchIgnore && m.launchIgnore.includes(s.id)) &&
        !(s.mimicHidden && this.mimicHiddenFrom(s, m.fleet)) &&          // Fleets s. 343 (E5)
        dist(s, m) < SIZES.base + (m.kind === 'torp' ? SIZES.torp : SIZES.craft));
      if (shipHit) {
        if (m.kind === 'torp' && m.attacked[shipHit.id] === this.turn) continue;
        yield* this.ordnanceVsShip(m, shipHit);
        if (this.ord.indexOf(m) < 0) return;
        if (this.splitStopped(m)) return;          // CAP:ia vastaan pelastunut pysähtyy (s. 82, 86)
      }
    }
    if (m.kind === 'torp') delete m.launchIgnore;
    /* E4 miinatehtävä (luku 4.3): aalto saavutti asemansa ja jää odottamaan. */
    if (minePlace && !m.minePlaced && this.ord.indexOf(m) >= 0) {
      m.minePlaced = true;
      this.dstats[m.fleet].minesPlaced++;
      yield* this.say('⚓ Miina-aalto (' + m.markers.length + ' laivuetta) jäi asemiin vihollisen reitille.', m.fleet);
    }
  }

  /** Resilient-pelastus (Rulebook s. 86; Fleets s. 95, s. 304): "a 4+ save
      against other ordnance. They can only attempt this save once per
      Ordnance Phase, regardless of attacking or being attacked. If they roll
      a 4+ to remain in play, they have to stop movement where the ordnance
      interaction took place". Koneet jotka eivät toimi hävittäjinä (Manta)
      pelastavat vain hävittäjiä vastaan (s. 86). Palauttaa true jos markeri
      jää peliin; onnistuessa markeri pysähtyy (stopPhase). */
  resilientSave(mk, vsFighter) {
    const c = CRAFT[mk.craft];
    if (!c || !c.resilient) return false;
    if (!vsFighter && !craftActsAsFighter(mk.craft)) return false;
    if (mk.savePhase === this.resPhase) return false;     // toinen kohtaaminen: poistuu automaattisesti
    mk.savePhase = this.resPhase;
    if (this.d6() >= c.resilient) { mk.stopPhase = this.resPhase; return true; }
    return false;
  }

  /** Voiko markeri aloittaa torjunnan (hävittäjänä) tässä vaiheessa?
      Pelastuksella pysähtynyt ei hyökkää muihin markereihin (s. 82, 86), ja
      Thunderhawk "can only remove one enemy marker in any given ordnance
      phase" (Fleets s. 95). */
  canIntercept(mm) {
    if (!craftActsAsFighter(mm.craft)) return false;
    if (mm.stopPhase === this.resPhase) return false;
    if (CRAFT[mm.craft].oneKillPerPhase && mm.killPhase === this.resPhase) return false;
    return true;
  }

  /** Yksi 1:1-kohtaaminen: hävittäjänä toimiva atk poistaa uhrin vic ja
      molemmat poistuvat (Rulebook s. 81, 85) — paitsi resilient-markeri joka
      onnistuu pelastuksessaan. Jo pelastunut uhri poistuu automaattisesti
      "along with the marker that attacked it" (s. 87). */
  craftExchange(atk, vic) {
    atk.killPhase = this.resPhase;
    if (vic.stopPhase === this.resPhase) return { atk: false, vic: false };
    const vicLives = this.resilientSave(vic, true);
    const atkLives = this.resilientSave(atk, vic.craft ? craftActsAsFighter(vic.craft) : false) || this.aceSave(atk);
    return { atk: atkLives, vic: vicLives };
  }

  /** Pelastuksella pysähtyneet markerit irrotetaan aallosta paikalleen
      (Rulebook s. 87: "it may be split from the wave to allow the rest of the
      wave to continue its movement"). Palauttaa true jos koko aalto pysähtyi. */
  splitStopped(m) {
    if (m.kind !== 'craft' || !m.markers || !m.markers.length) return false;
    const phase = this.resPhase;
    let n = 0;
    for (const mm of m.markers) if (mm.stopPhase === phase) n++;
    if (!n) return false;
    if (n === m.markers.length) return true;
    const stopped = m.markers.filter(mm => mm.stopPhase === phase);
    m.markers = m.markers.filter(mm => mm.stopPhase !== phase);
    const part = Object.assign({}, m, { id: 'O' + (UID++), markers: stopped, px: m.x, py: m.y,
      speed: Math.min.apply(null, stopped.map(mm => CRAFT[mm.craft].speed)) });
    m.speed = Math.min.apply(null, m.markers.map(mm => CRAFT[mm.craft].speed));
    this.ord.push(part);
    return false;
  }

  /** Rulebook s. 85: hävittäjien hyökätessä aaltoon "they must remove any
      fighter squadrons before moving onto the bigger ships". Uhriksi ensin
      puhdas hävittäjä, sitten hävittäjänä toimiva (fighta-bomma, Thunderhawk),
      vasta sitten muut; pelastuksella tässä vaiheessa jo pysähtyneet
      viimeisinä (A2-L9). Yhteinen hävittäjä-vs-aalto- ja CAP-torjunnalle
      (T-E1a-8). `lastOther`: muista markereista viimeinen (CAP:n vanha
      järjestys), muuten ensimmäinen. */
  fighterFirstVictim(w, lastOther) {
    const phase = this.resPhase;
    const fresh = (mm) => mm.stopPhase !== phase;
    const pure = (mm) => CRAFT[mm.craft].role === 'fighter';
    const acts = (mm) => craftActsAsFighter(mm.craft);
    let i = w.markers.findIndex(mm => fresh(mm) && pure(mm));
    if (i < 0) i = w.markers.findIndex(mm => fresh(mm) && acts(mm));
    if (i < 0 && lastOther) { for (let k = w.markers.length - 1; k >= 0; k--) if (fresh(w.markers[k])) { i = k; break; } }
    if (i < 0 && !lastOther) i = w.markers.findIndex(fresh);
    if (i < 0) i = w.markers.findIndex(pure);
    if (i < 0) i = w.markers.findIndex(acts);
    return i >= 0 ? i : (lastOther ? w.markers.length - 1 : 0);
  }

  *ordnanceVsOrdnance(a, b) {
    if (this.mimicActive) for (const o of [a, b]) this.mimicReveal(this.ships.find(s => s.id === o.owner));   // FL s. 343 (E5)
    const phase = this.resPhase;
    const victimIndex = (w) => this.fighterFirstVictim(w, false);

    if (a.kind === 'torp' && b.kind === 'torp') {
      this.remove(a); this.remove(b);
      yield* this.say('Torpedosalvot törmäsivät — molemmat räjähtivät ennenaikaisesti.', 'dim');
      return;
    }
    // torpedo vs attack craft
    const torp = a.kind === 'torp' ? a : (b.kind === 'torp' ? b : null);
    if (torp) {
      const craft = torp === a ? b : a;
      const fi = craft.markers.findIndex(mm => this.canIntercept(mm));
      if (fi >= 0) {
        // torpedon tuhoaa hävittäjä, joten juuri hävittäjä kuluu (s. 81 "remove both")
        const f = craft.markers[fi];
        f.killPhase = phase;
        const lives = this.resilientSave(f, false) || this.aceSave(f);   // Excellent Pilots (RB s. 159, E5)
        if (!lives) craft.markers.splice(fi, 1);
        this.remove(torp);
        if (!craft.markers.length) this.remove(craft);
        this.dstats[craft.fleet].intercepts++;
        this.dstats[craft.fleet].strikeKillsF++;
        yield* this.say('Hävittäjät tuhosivat torpedosalvon (' +
          (lives ? CRAFT[f.craft].fi + ' selvisi 4+ pelastuksella ja pysähtyi' : 'yksi laivue kului') + ').', 'dim');
        if (craft.doc && craft.mission === 'intercept') yield* this.interceptNote(craft, 'torpedosalvon');
      }
      return;
    }
    // craft vs craft
    let killed = 0, saved = 0;
    const fight = (A, Bw) => {
      let k = 0;
      for (let guard = 0; guard < 64; guard++) {
        const ai = A.markers.findIndex(mm => this.canIntercept(mm));
        if (ai < 0 || !Bw.markers.length) break;
        const atk = A.markers[ai];
        const vi = victimIndex(Bw);
        const vic = Bw.markers[vi];
        const r = this.craftExchange(atk, vic);
        if (r.vic) saved++;
        else {
          Bw.markers.splice(vi, 1); killed++; k++;
          /* E4b laskuri (luku 3.6 ehto 4): iskukone poistui hävittäjiin */
          if (!(CRAFT[vic.craft] && CRAFT[vic.craft].role === 'fighter')) this.dstats[A.fleet].strikeKillsF++;
        }
        if (r.atk) saved++; else A.markers.splice(A.markers.indexOf(atk), 1);
      }
      return k;
    };
    const kA = fight(a, b);
    const kB = fight(b, a);
    /* E4 laskuri: hävittäjän torjumat vihollisen markerit (luku 5). */
    this.dstats[a.fleet].intercepts += kA;
    this.dstats[b.fleet].intercepts += kB;
    if (!a.markers.length) this.remove(a);
    if (!b.markers.length) this.remove(b);
    if (killed || saved) yield* this.say('Hävittäjätaistelu: ' + killed + ' laivuetta tuhoutui puolin ja toisin' +
      (saved ? ', ' + saved + ' resilient-pelastusta (pysähtyivät)' : '') + '.', 'dim');
    if (kA && a.doc && a.mission === 'intercept') yield* this.interceptNote(a, kA + ' vihollisen laivuetta');
    if (kB && b.doc && b.mission === 'intercept') yield* this.interceptNote(b, kB + ' vihollisen laivuetta');
  }

  /** E4: doktriinin torjunta-aallon kirjanmerkkirivi (luku 4.5). */
  *interceptNote(wave, what) {
    const owner = this.ships.find(s => s.id === wave.owner);
    yield* this.say('🛡 Torjunta-aalto (' + (owner ? owner.short : this.sideShort(wave.fleet)) + ') torjui ' + what + '.', wave.fleet);
  }

  *ordnanceVsShip(m, ship) {
    /* E4b laskuri: ensimmäinen ordnance-isku vihollisalukseen (luku 3.6 ehto 2). */
    if (ship.fleet !== m.fleet && this.dstats[m.fleet].firstOrdStrikeTurn == null && !ship.hulk &&
        (m.kind === 'torp' || (m.markers || []).some(mm => CRAFT[mm.craft] && CRAFT[mm.craft].role !== 'fighter'))) {
      this.dstats[m.fleet].firstOrdStrikeTurn = this.turn;
    }
    if (m.owner && this.mimicActive) this.mimicReveal(this.ships.find(s => s.id === m.owner));   // FL s. 343 (E5)
    /* Impaler (Fleets s. 346) ja leech-torpedo (s. 347): omat polkunsa (E5). */
    if (m.mission === 'impaler') { yield* this.impalerVsShip(m, ship); return; }
    /* --- torpedot --- */
    if (m.kind === 'torp') {
      /* Rulebook s. 78: boarding-torpedo ei hyökkää omiin aluksiin eikä
         hylkyihin (eikä siksi omat sporet/turretit ammu sitä, Fleets s. 422). */
      if (m.boarding && (ship.fleet === m.fleet || ship.hulk)) return;
      m.attacked[ship.id] = this.turn;
      /* Rulebook s. 82: CAP torjuu myös torpedot, paitsi oman laivaston
         laukaisemat ("Fighters ignore friendly ordnance", s. 81). */
      if (m.fleet !== ship.fleet && (yield* this.capInterceptTorpedo(ship, m))) return;
      yield* this.offerBrace(ship, { id: m.id, fleet: m.fleet });
      let str = m.str;
      let turretNote = '';
      /* Fleets s. 304: "all Eldar Ordnance can only be hit by defensive
         turrets on a roll of 6" — ordnancen OMISTAJAN ominaisuus. */
      const ordRules = this.rulesOf(m.fleet);
      const turretNeed = ordRules.ordnanceTurretNeed || 4;
      /* Fleets s. 422: "Tyranid spore clouds will NOT intercept Tyranid
         ordnance" — ei omien eikä vihollisen tyranidien (TULKINNAT T-E2-14). */
      if (ordRules.spores && ship.rules.spores) {
        turretNote = ' — sporet eivät torju tyranidien ordnancea (Fleets s. 422)';
      } else
      /* Fleets s. 422: "both torpedoes and attack craft can be targeted by
         the spores in the same turn" — sporeilla ei ole moodilukkoa. */
      if (ship.rules.turretsIgnoreModeLock || ship.turretMode === null || ship.turretMode === 'torp') {
        ship.turretMode = 'torp';
        const turretRoll = this.rollTurrets(ship, 'torp', turretNeed);
        const t = turretRoll.dice;
        const stopped = turretRoll.hits;
        m.str = Math.max(0, m.str - stopped);
        str = m.str;
        turretNote = ' — turretit (' + t + 'D6' + (turretNeed !== 4 ? ', ' + turretNeed + '+' : '') +
          (turretRoll.degraded ? ', ' + turretRoll.degraded + ' sporea 6+:lla blast markerien takia' : '') +
          ') pysäyttivät ' + stopped;
      } else turretNote = ' — turretit jo käytetty attack crafteihin';

      if (str <= 0) {
        this.remove(m);
        yield* this.say('Torpedosalvo alukseen ' + ship.short + turretNote + ': salvo tuhoutui kokonaan.', 'dim');
        return;
      }
      /* Leech-torpedo (Fleets s. 347): "do not roll against armour" (E5). */
      if (m.leech) {
        yield* this.leechHits(m, ship, this.ships.find(s => s.id === m.owner) || null, str, turretNote);
        return;
      }
      const arm = armourFacing(ship, m);
      let hits = 0, rerolled = 0;
      for (let i = 0; i < str; i++) {
        let r = this.d6();
        /* Fleets s. 304: "Any torpedo that comes in contact with a ship and
           misses the target on the first attempt must re-roll the hit roll" —
           jokainen ohi mennyt torpedo heittää kerran uudelleen (TULKINNAT). */
        if (r < arm && ordRules.torpedoRerollMisses) { r = this.d6(); rerolled++; }
        if (r >= arm) hits++;
      }
      const rerollNote = rerolled ? ' (Eldar: ' + rerolled + ' ohilaukausta uusittiin)' : '';
      const owner = this.ships.find(s => s.id === m.owner) || null;
      if (m.boarding) {
        /* Rulebook v1.10 s. 78 ja s. 92: boarding-torpedo ei tee vauriopistettä
           vaan hit-and-run -iskun jokaisesta osumasta. Jos laukaissut alus on
           jo tuhoutunut, laivaston säännöt (esim. Space Marines +1, Fleets
           s. 95) pätevät silti. */
        yield* this.say('🚀 Boarding-torpedot osuvat alukseen ' + ship.short + turretNote + ': ' +
          str + 'D6 vs ' + arm + '+ → ' + hits + ' hit-and-run-iskua (ei vauriopisteitä)' + rerollNote + '.', m.fleet);
        this.effect({ type: 'boom', x: ship.x, y: ship.y, small: true });
        for (let i = 0; i < hits && ship.alive; i++) {
          yield* this.hitAndRun(ship, owner, 'boarding-torpedo', { rules: ordRules });
        }
      } else {
        yield* this.say('🚀 Torpedot osuvat alukseen ' + ship.short + turretNote + ': ' + str + 'D6 vs ' + arm + '+ → ' +
          hits + ' osumaa (kilvet eivät suojaa)' + rerollNote + '.', m.fleet);
        this.effect({ type: 'boom', x: ship.x, y: ship.y, small: true });
        /* Fleets s. 303 (holofield: "work against ordnance hits") ja s. 402
           (reactive hull: "used ANY time the ship faces taking damage"):
           erikoispelastus jokaista osumaa vastaan. Salvon Strength putoaa
           silti osumien mukaan (s. 77). */
        let through = 0;
        if (hits > 0) through = yield* this.specialSaveHits(ship, hits, m, false);
        if (through > 0) yield* this.damage(ship, through, owner, 'torpedot');
      }
      m.str = Math.max(0, m.str - hits);
      if (m.str <= 0) this.remove(m);
      return;
    }

    /* --- attack craft --- */
    const roleOf = (mm) => CRAFT[mm.craft].role;
    /* CAP ehtii ensin: se poistaa hyökkääviä laivueita 1:1 ennen turretteja,
       myös pelkkiä hävittäjiä — "Fighters must always interact with ordnance
       they come in contact with" (Rulebook s. 81). */
    if (m.fleet !== ship.fleet) yield* this.capIntercept(ship, m);
    if (!m.markers || !m.markers.length) return;
    if (m.markers.every(mm => roleOf(mm) === 'fighter')) {
      // Puhtaat hävittäjät eivät hyökkää aluksia vastaan eivätkä aluksen
      // turretit ammu niitä: ne väistävät ja jäävät peliin.
      return;
    }
    /* Rulebook s. 83: suppressionin antavat vain kohteeseen asti päässeet
       hävittäjät — "Fighters that never made it because they were
       intercepted by defending fighters (even those on CAP) don't add to
       this suppression bonus". Siksi lasku CAP-torjunnan JÄLKEEN. */
    const fighterEscorts = m.markers.filter(mm => roleOf(mm) === 'fighter').length;
    const allFightas = m.markers.length > 0 && m.markers.every(mm => mm.craft === 'fightabomma');
    const declaredFightaSuppression = allFightas
      ? Math.min(Math.floor(m.markers.length / 2), ship.turrets()) : 0;
    for (let i = 0; i < declaredFightaSuppression; i++) m.markers[i].suppress = true;
    yield* this.offerBrace(ship, { id: m.id, fleet: m.fleet });

    let turretNote = '';
    const ordRules = this.rulesOf(m.fleet);
    const turretNeed = ordRules.ordnanceTurretNeed || 4;   // Eldar-ordnance 6+ (Fleets s. 304)
    if (ordRules.spores && ship.rules.spores) {
      // Fleets s. 422: sporet eivät torju tyranidien ordnancea (T-E2-14)
      turretNote = ' — sporet eivät torju tyranidien ordnancea (Fleets s. 422)';
    } else if (ship.rules.turretsIgnoreModeLock || ship.turretMode === null || ship.turretMode === 'craft') {
      ship.turretMode = 'craft';
      const turretRoll = this.rollTurrets(ship, 'craft', turretNeed);
      const t = turretRoll.dice;
      let killed = 0, turretHits = turretRoll.hits;
      for (let i = 0; i < turretHits; i++) {
        if (m.markers.length) {
          const idx = m.markers.findIndex(mm => roleOf(mm) === 'fighter');
          m.markers.splice(idx >= 0 ? idx : 0, 1);
          killed++;
        }
      }
      turretNote = ' — turretit (' + t + 'D6' + (turretNeed !== 4 ? ', ' + turretNeed + '+' : '') +
          (turretRoll.degraded ? ', ' + turretRoll.degraded + ' sporea 6+:lla blast markerien takia' : '') +
        ') pudottivat ' + killed + ' laivuetta';
    } else turretNote = ' — turretit jo käytetty torpedoihin';

    if (!m.markers.length) {
      this.remove(m);
      yield* this.say('Attack craft -aalto alukseen ' + ship.short + turretNote + ': koko aalto tuhoutui.', 'dim');
      return;
    }

    const turrets = ship.turrets();
    const assaultMarkers = m.markers.filter(mm => roleOf(mm) === 'assault');
    /* E4 laskuri: turrettien läpi alukseen iskeneet hyökkäyskoneet (luku 5). */
    if (m.fleet !== ship.fleet) {
      const strikers = m.markers.filter(mm => roleOf(mm) !== 'fighter').length;
      if (strikers) { this.dstats[m.fleet].shipStrikes += strikers; this.dstats[m.fleet].strikeWaves++; }
    }
    if (assaultMarkers.length) {
      yield* this.say('Rynnäkköveneet (' + assaultMarkers.length + ') alukseen ' + ship.short + turretNote + '.', m.fleet);
      const owner = this.ships.find(s => s.id === m.owner);
      for (let i = 0; i < assaultMarkers.length && ship.alive; i++) {
        /* Thunderhawk: "treated exactly like assault boats (with the +1 bonus
           to their hit and run attack for being Space Marines)" (Fleets s. 95). */
        yield* this.hitAndRun(ship, owner, 'rynnäkkövene', {
          rules: ordRules, craftBonus: CRAFT[assaultMarkers[i].craft].hitAndRunBonus || 0 });
      }
      m.markers = m.markers.filter(mm => roleOf(mm) !== 'assault');
      if (!ship.alive) { this.remove(m); return; }
    }

    // Fighta-bommas may forgo runs for additional suppression. Declared
    // suppressors still grant their bonus if turrets shoot them down.
    let fightaSupp = 0;
    if (declaredFightaSuppression > 0 && m.markers.length > 0) {
      // Julistettu laivue antaa suppression-bonuksen, vaikka turret ehtisi
      // ampua sen alas, mutta bonus ei saa ylittää eloonjääneiden määrää.
      fightaSupp = Math.min(declaredFightaSuppression, turrets, m.markers.length);
      m.markers = m.markers.filter(mm => !mm.suppress);
    }

    // Standard fighter suppression counts fighters that reached the target,
    // even when the target's turrets subsequently destroyed them.
    const bombers = m.markers.filter(mm => roleOf(mm) === 'bomber' || roleOf(mm) === 'both');
    if (!bombers.length) { this.remove(m); return; }
    let attacks = 0;
    let detail = [];
    for (const bmk of bombers) {
      const c = CRAFT[bmk.craft];
      let die = c.attackDie === 3 ? this.d3() : this.d6();
      let rr = '';
      /* Fleets s. 304: Phoenix/Eagle "re-roll the dice to determine the number
         of attacks they make (the second roll stands)". Uusinta on valinnainen:
         uusitaan kun tulos jää alle uuden nopan odotusarvon (päätös ei
         kuluta noppaa). */
      /* Excellent Pilots (Rulebook s. 159): "Any bombers launched by this ship
         may re-roll the dice when determining how many To Hit rolls they
         have" — sama valinnainen uusinta (E5). */
      if (c.attackReroll || bmk.ace) {
        const sides = c.attackDie === 3 ? 3 : 6;
        let ev = 0;
        for (let f = 1; f <= sides; f++) ev += Math.max(0, f - turrets);
        ev /= sides;
        if (Math.max(0, die - turrets) < ev) {
          const old = die;
          die = c.attackDie === 3 ? this.d3() : this.d6();
          rr = old + '→' + die + ' (uusinta)';
        }
      }
      let a = Math.max(0, die - turrets);
      if (c.role === 'both') a += 1;                    // fighta-bomma toimii myös hävittäjänä
      attacks += a;
      detail.push('D' + c.attackDie + '=' + (rr ? rr : die));
    }
    /* Fleets s. 304: "As Eldar vessels do not actually have turrets, enemy
       bombers do not get any bonus against turrets from escorting fighters"
       (A2-L26) — koskee myös fighta-bommien suppression-julistusta. */
    let supp = Math.min(fighterEscorts, bombers.length);
    if (ship.rules.noFighterSuppression) { supp = 0; fightaSupp = 0; }
    attacks += supp + fightaSupp;

    /* Rulebook s. 83: alinta panssaria vastaan; Necron bracessa 4+ (Fleets s. 402). */
    const arm = lowestArmour(ship);
    let hits = 0;
    for (let i = 0; i < attacks; i++) if (this.d6() >= arm) hits++;
    yield* this.say('✈ ' + bombers.length + ' pommituslaivuetta hyökkää alukseen ' + ship.short + turretNote +
      ' [' + detail.join(', ') + ' − ' + turrets + ' turret' +
      (supp ? ', +' + supp + ' fighter suppression' : '') +
      (fightaSupp ? ', +' + fightaSupp + ' fighta suppression' : '') + '] → ' +
      attacks + ' hyökkäystä vs ' + arm + '+ → ' + hits + ' osumaa.', m.fleet);
    this.effect({ type: 'boom', x: ship.x, y: ship.y, small: true });
    // Fleets s. 303 / s. 402: holofield ja reactive hull jokaista osumaa vastaan
    let through = 0;
    if (hits > 0) through = yield* this.specialSaveHits(ship, hits, m, false);
    if (through > 0) yield* this.damage(ship, through, this.ships.find(s => s.id === m.owner) || null, 'pommittajat');
    this.remove(m);
  }

  /** Turret pool, including massing restrictions and Fleet Defence Turrets. */
  turretPool(ship, mode) {
    if (ship.hasGift('fdturret') && !ship.fleetDefenceTarget) ship.fleetDefenceTarget = ship.id;
    const own = Math.max(0, ship.turrets() -
      (ship.fleetDefenceTarget && ship.fleetDefenceTarget !== ship.id ? ship.fleetDefenceCommitted : 0));
    let extra = 0, donors = 0, extraDegraded = 0, trackedExtra = 0;
    for (const s of this.aliveOf(ship.fleet)) {
      if (s.id === ship.id || s.turrets() <= 0) continue;
      /* Fleets s. 422: sporeilla ei ole turrettien moodilukkoa ("both
         torpedoes and attack craft can be targeted by the spores in the same
         turn") — koskee myös massattuja sporeja. */
      if (s.turretMode && s.turretMode !== mode && !s.rules.turretsIgnoreModeLock) continue;

      const inContact = !s.crippled && dist(s, ship) < SIZES.base * 2 + 0.5;
      const fleetDefence = s.hasGift('fdturret') && dist(s, ship) <= 15 &&
        (!s.fleetDefenceTarget || s.fleetDefenceTarget === ship.id);
      if (!inContact && !fleetDefence) continue;
      if (inContact && donors >= 3 && !fleetDefence) continue;

      const contribution = fleetDefence ? Math.min(2, s.turrets()) : 1;
      extra += contribution;
      /* Tau tracking systems (Fleets s. 451): lahjoittaja joka on itse
         tracking-kantamalla uusii ohilaukauksensa (E5). */
      if (s.faction === 'tau' && this.trackedBy(s)) trackedExtra += contribution;
      /* Lahjoittajan sporepilvi osuu 6+:lla vain jos kaikki sen pilvet ovat
         blast markerien heikentämiä (Fleets s. 422, TULKINNAT). */
      if (s.rules.spores && !fleetDefence && this.blastContactRaw(s) >= s.turrets()) extraDegraded++;
      if (inContact && !fleetDefence) donors++;
      s.turretMode = mode;
      if (fleetDefence) {
        s.fleetDefenceTarget = ship.id;
        s.fleetDefenceCommitted = contribution;
      }
    }
    const rerollExtra = this.aliveOf(ship.fleet)
      .filter(s => s.id !== ship.id && s.turretMode === mode &&
        s.experiment && s.experiment.improve.key === 'turret' &&
        ((s.hasGift('fdturret') && s.fleetDefenceTarget === ship.id) ||
         (!s.crippled && dist(s, ship) < SIZES.base * 2 + 0.5)))
      .reduce((n, s) => n + (s.hasGift('fdturret') && s.fleetDefenceTarget === ship.id
        ? Math.min(2, s.turrets()) : 1), 0);
    return { own, extra, rerollExtra: Math.min(extra, rerollExtra), dice: own + extra,
             extraDegraded: Math.min(extra, extraDegraded), trackedExtra: Math.min(extra, trackedExtra) };
  }

  /** need = turrettien osumaraja (Rulebook s. 80: 4+; Eldar-ordnancea
      vastaan 6+, Fleets s. 304).
      Sporet turretteina (Fleets s. 422, A1-L8): "Each Blast marker in contact
      with the ship will reduce one spore cloud to hitting on a 6+ instead of
      4+. If a spore is already rolling against ordnance that requires 6+ ...
      being in contact with blast markers has no additional effect."
      Palauttaa myös degraded = 6+:aan pudonneiden noppien määrän. */
  rollTurrets(ship, mode, need) {
    need = need || 4;
    const pool = this.turretPool(ship, mode);
    /* Tau tracking systems (Fleets s. 451): "may re-roll misses when using
       turrets" — toimii myös Bracessa (E5). */
    const rerollOwn = (ship.experiment && ship.experiment.improve.key === 'turret') ||
      (ship.faction === 'tau' && this.trackedBy(ship));
    const degradedOwn = (ship.rules.spores && need < 6) ? Math.min(pool.own, this.blastContactRaw(ship)) : 0;
    const degradedExtra = need < 6 ? (pool.extraDegraded || 0) : 0;
    let hits = 0;
    for (let i = 0; i < pool.own; i++) {
      const n = i < degradedOwn ? 6 : need;
      let r = this.d6();
      if (r < n && rerollOwn) r = this.d6();
      if (r >= n) hits++;
    }
    const rerollExtra = Math.max(pool.rerollExtra || 0, pool.trackedExtra || 0);
    for (let i = 0; i < pool.extra; i++) {
      const n = i < degradedExtra ? 6 : need;
      let r = this.d6();
      if (i < rerollExtra && r < n) r = this.d6();
      if (r >= n) hits++;
    }
    return { dice: pool.dice, hits, degraded: degradedOwn + degradedExtra };
  }

  /* ------------------------------------------------------------- LOPPUVAIHE */
  *endPhase(fleet) {
    this.phaseName = 'Loppuvaihe';

    // 0. massive claws -otteet iskevät uudelleen jokaisessa loppuvaiheessa (Fleets s. 420)
    yield* this.clawEndPhaseAttacks();
    if (this.over) return;

    // 1. boarding actions ja hit-and-run
    // Capture combats that were already grappled at the start of the phase so
    // a new draw is not resolved a second time immediately.
    const continuedCombats = [];
    const seenCombats = new Set();
    for (const s of this.ships) {
      if (!s.grappledWith || !s.alive || !s.grappledWith.alive) continue;
      const pair = [s.id, s.grappledWith.id].sort().join(':');
      if (seenCombats.has(pair)) continue;
      seenCombats.add(pair);
      const attacker = this.ships.find(x => x.id === s.grappleAttackerId && x.alive) || s;
      const defender = attacker.id === s.id ? s.grappledWith : s;
      continuedCombats.push({ attacker, defender });
    }
    /* Rulebook s. 91: escort-laivue boardaa yhtenä yksikkönä (yksi heitto
       yhteisarvolla); malli ratkaisee jokaisen jäsenen erikseen. */
    const squadBoards = new Set();
    for (const s of this.aliveOf(fleet)) {
      if (!this.inSquad(s) || !s.boardTarget) continue;
      const k = s.squad.id + '>' + s.boardTarget.id;
      if (squadBoards.has(k)) {
        this.approx('squad_boarding_individual',
          'saman laivueen alukset boardaavat samaa kohdetta erikseen; kirjan mukaan laivue boardaa yhtenä ' +
          'heittona yhteisarvolla (Rulebook s. 89-91)');
      }
      squadBoards.add(k);
    }
    for (const s of this.aliveOf(fleet)) {
      if (s.boardTarget && s.boardTarget.alive && dist(s, s.boardTarget) < SIZES.base * 2 + 0.5) {
        this.dstats[s.fleet].boardings++;
        yield* this.boardingAction(s, s.boardTarget);
      }
    }
    for (const combat of continuedCombats) {
      if (combat.attacker.grappledWith && combat.attacker.alive && combat.defender.alive) {
        yield* this.boardingAction(combat.attacker, combat.defender, true);
      }
    }
    // teleport-hyökkäykset
    for (const s of this.aliveOf(fleet)) {
      if (s.profile.type === 'Escort') continue;
      if (s.crippled) continue;
      if (s.rules.noTeleport || s.profile.noTeleport) continue;   // Tau (Fleets s. 450, E5)
      /* Rulebook s. 92: Lock On / Reload Ordnance; variantti 'free' sallii myös
         käskyttömän aluksen (TULKINNAT T-E1b-15). */
      if (!(s.orders === 'lock' || s.orders === 'reload' ||
            (!s.orders && this.variants.teleport === 'free'))) continue;
      if (s.teleportUsed) continue;
      const t = this.enemiesOf(s).find(e => dist(s, e) <= 10 && e.shields() <= 0 && e.hits <= s.hits);
      if (t) {
        s.teleportUsed = true;
        /* Chosen Terminators (Fleets s. 224, 234): battleship / grand cruiser
           "may roll two dice when conducting hit and run teleport attacks and
           select which one they wish to count" — rosterin teleportDice. */
        const tDice = s.profile.teleportDice || 1;
        yield* this.say('⚡ ' + s.short + ' teleporttaa iskuryhmän alukseen ' + t.short + ' (kilvet alhaalla, ' +
          dist(s, t).toFixed(0) + ' cm)' + (tDice > 1 ? ' — Chosen Terminators, ' + tDice + ' noppaa' : '') + '.', fleet);
        yield* this.offerBrace(t, s);
        yield* this.hitAndRun(t, s, 'teleport', tDice > 1 ? { dice: tDice } : undefined);
      }
    }
    yield* this.portalAttacks(fleet);

    // 2. Molemmat pelaajat tekevät damage controlin jokaisessa End Phasessa.
    for (const s of this.ships.filter(x => x.alive)) yield* this.repair(s);

    // 3. Jokainen korjaamatta jäänyt tuli aiheuttaa yhden normaalin Damage-
    // pisteen ja voi siksi myös aiheuttaa uuden kriittisen osuman.
    /* Tyranid 7 Heavy Wound (Fleets s. 423): "if the wound is not repaired
       it causes 1 point of extra damage and keeps bleeding" — kuten tulipalo. */
    for (const s of this.ships.filter(x => x.alive)) {
      const fires = s.crits.filter(c => c.key === 'fire' || c.key === 'ty_wound');
      if (fires.length > 0) {
        yield* this.say((fires[0].key === 'ty_wound' ? '🩸 ' + s.short + ': ' + fires.length + ' vuotavaa raskasta haavaa.'
          : '🔥 ' + s.short + ': ' + fires.length + ' sammuttamatonta tulipaloa.'), 'crit');
        for (let i = 0; i < fires.length && s.alive; i++) {
          const sourceFleet = fires[i].sourceFleet;
          const fireSource = sourceFleet ? { id: 'fire-' + s.id, fleet: sourceFleet } : null;
          if (i === 0) yield* this.offerBrace(s, fireSource || { id: 'fire-' + s.id, fleet: this.other(s.fleet) });
          // reactive hull "ANY time the ship faces taking damage" (Fleets s. 402); holofield ei
          const burn = yield* this.specialSaveHits(s, 1, fireSource, false, { noHolofield: true });
          if (burn > 0) yield* this.damage(s, burn, fireSource, 'tulipalo');
        }
      }
    }

    // 4. blast markerien poisto
    const n = this.d6();
    let removed = 0;
    const removable = this.blast.filter(b => !this.ships.some(s => !s.dead && dist(s, b) < SIZES.base + SIZES.blast));
    this.dice.shuffle(removable);
    for (let i = 0; i < Math.min(n, removable.length); i++) {
      const idx = this.blast.indexOf(removable[i]);
      if (idx >= 0) { this.blast.splice(idx, 1); removed++; }
    }
    yield* this.say('Loppuvaihe: poistetaan D6 = ' + n + ' blast markeria (' + removed + ' irrallista poistui, ' + this.blast.length + ' jäljellä).', 'dim');

    // Brace päättyy täsmälleen aluksen seuraavan oman vuoron lopussa.
    for (const s of this.ships) {
      if (s.fleet === fleet && s.braceLock &&
          this.fleetTurnSerial[fleet] >= s.braceReleaseAfterOwnTurn) {
        s.braceLock = false;
        s.orders = null;
        s.braceReleaseAfterOwnTurn = 0;
      }
      /* Sepulchre: "until after the end of their next turn" (Fleets s. 400). */
      if (s.fleet === fleet && s.sepulchreLock &&
          this.fleetTurnSerial[fleet] >= s.sepulchreReleaseAfterOwnTurn) {
        s.sepulchreLock = false;
        s.sepulchreReleaseAfterOwnTurn = 0;
      }
    }
    for (const s of this.ships) s.teleportUsed = false;
    yield* this.removeExcessCraft(fleet);
  }

  *repair(ship) {
    /* Rulebook s. 88: "Each roll of a 6 enables the ship to repair one
       critically damaged system or put out one fire" — valinta on pelaajan.
       Vauriota tuottavat (tulipalo, tyranidin raskas haava) korjataan ensin:
       tyranidien +1 H&R tuottaa tuloksen 7 (Fire!) kuudesosalla iskuista
       (Rulebook s. 91), ja ilman tätä vanhimmat asevauriot korjattiin ensin
       ja tulipalot paloivat vuorosta toiseen. Muuten saamisjärjestys. */
    const bleeds = (c) => c.key === 'fire' || c.key === 'ty_wound';
    const repairable = ship.crits.filter(c => c.repairable && bleeds(c))
      .concat(ship.crits.filter(c => c.repairable && !bleeds(c)));
    if (!repairable.length) return;
    let dice = Math.max(0, ship.hits);
    const bm = this.blastContact(ship);
    if (bm > 0) dice = Math.ceil(dice / 2);
    dice += ship.rules.repairBonusDice;                 // Mechanicus: +1D6
    /* Necron: "all Necron Critical repairs are made on 4 or more" (Fleets s. 402). */
    const need = ship.rules.repairOn || 6;
    let sixes = 0;
    for (let i = 0; i < dice; i++) if (this.d6() >= need) sixes++;
    /* Mad Meks (Fleets s. 366, 371): "may re-roll the dice when repairing critical damage". */
    if (!sixes && ship.profile.madMeks) for (let i = 0; i < dice; i++) if (this.d6() >= need) sixes++;
    if (!sixes) {
      yield* this.say(ship.short + ' korjaus: ' + dice + 'D6, ei ' + (need === 6 ? 'kuutosia' : need + '+ tuloksia') +
        ' — ' + repairable.length + ' vauriota jäljellä.', 'dim');
      return;
    }
    const fixed = [];
    for (let i = 0; i < sixes && repairable.length; i++) {
      const c = repairable.shift();
      const idx = ship.crits.indexOf(c);
      if (idx >= 0) ship.crits.splice(idx, 1);
      fixed.push(c.name);
    }
    yield* this.say('🔧 ' + ship.short + ' korjaus: ' + dice + 'D6 → ' + sixes +
      (need === 6 ? ' kuutosta' : ' × ' + need + '+') + ', korjattiin: ' + fixed.join(', ') + '.', ship.fleet);
  }

  /** Hit-and-run (Rulebook s. 91-92). opts:
        rules      hyökkääjän faktiosäännöt, kun hyökkäävää alusta ei ole (esim.
                   ordnance jonka laukaissut alus on jo tuhoutunut)
        craftBonus koneen oma bonus (Thunderhawk +1, Fleets s. 95) — ei kasaudu
                   faktion bonuksen kanssa, koska se on sama "for being Space
                   Marines" -bonus
        dice       teleportin noppamäärä, josta valitaan paras (Chosen
                   Terminators, Fleets s. 224) */
  *hitAndRun(target, attacker, source, opts) {
    opts = opts || {};
    const sv = target.specialSave();
    if (sv && sv.coversHitAndRun) {
      const save = this.d6();
      if (save >= sv.need) {
        if (sv.blast) this.blastOnShields(target, attacker, 1);
        yield* this.say('  ✦ ' + target.short + ' — ' + sv.name + ' torjui hit-and-run -iskun (' +
          save + ' ≥ ' + sv.need + ').', 'dim');
        return;
      }
    }
    /* Fleets s. 418: "Hit-&-Run attacks against Tyranid ships roll two D6 and
       take the lowest result." Useampi noppa (Chosen Terminators) heittää
       kumpikin parinsa erikseen ja valitsee paremman (Rulebook s. 92:
       "must roll 2D6 twice and take the lowest roll against Tyranids"). */
    const hr = target.rules.hitAndRunAgainst;
    const oneDie = () => {
      const r1 = this.d6();
      if (!hr) return { r: r1, txt: null };
      const r2 = this.d6();
      const pick = hr.keep === 'low' ? Math.min(r1, r2) : Math.max(r1, r2);
      return { r: pick, txt: r1 + '/' + r2 + ' → ' + pick };
    };
    const rollOnce = () => {
      const first = oneDie();
      if (!(opts.dice && opts.dice > 1)) {
        return { r: first.r, note: first.txt ? ' (' + factionInfo(target.faction).short + ': 2D6 ' + first.txt + ')' : '' };
      }
      const all = [first];
      for (let i = 1; i < opts.dice; i++) all.push(oneDie());
      const r = Math.max.apply(null, all.map(x => x.r));
      return { r, note: ' (' + opts.dice + ' noppaa ' + all.map(x => x.txt || x.r).join(', ') + ' → ' + r + ')' };
    };
    const once = rollOnce();
    let roll = once.r;
    let note = once.note;
    const escort = target.profile.type === 'Escort';
    /* Bonukset ja vähennykset nopan jälkeen (Rulebook s. 91-92, Fleets s. 94):
       +1-faktio heittää 2-7; Space Marine -kohdetta vastaan −1 → 3+ capital,
       5+ escort. */
    const aRules = (attacker && attacker.rules) || opts.rules || null;
    let bonus = (aRules && aRules.hitAndRunBonus) || 0;
    /* Tyranidien +1 (Fleets s. 418, KORJAUSLISTA P3): oletuksena kaikkiin
       H&R-iskuihin; variantti tyranidHnR = 'teleport' rajaa sen
       teleporttiin (A1-L5, A2-L27). */
    if (bonus && aRules.hitAndRunBonusVariant &&
        this.variants[aRules.hitAndRunBonusVariant] === 'teleport' && source !== 'teleport') bonus = 0;
    if (opts.craftBonus) bonus = Math.max(bonus, opts.craftBonus);
    const penalty = target.rules.hitAndRunPenaltyAgainst || 0;
    const need = escort ? 4 : 2;
    /* AdMech-alusta vastaan hyökkääjä saa uusia nopan, toinen heitto jää
       voimaan (Fleets s. 118 "may re-roll the dice if desired"). K8: uusitaan
       vain EPÄONNISTUNUT isku todellisella tarpeella (bonus, vähennys, escort
       4+), ei kiinteällä kynnyksellä 1-3 — esim. tyranidin +1:llä kolmonen
       onnistuu jo escortia vastaan. Uusinta kuuluu hyökkäävälle pelaajalle,
       myös kun laukaissut alus on jo tuhoutunut (opts.rules). */
    if (target.rules.hitAndRunRerollWhenTargeted && aRules && roll + bonus - penalty < need) {
      const again = rollOnce();
      note = ' (AdMech: uusinta ' + roll + '→' + again.r + ')' + again.note;
      roll = again.r;
    }
    if (bonus || penalty) {
      roll += bonus - penalty;
      if (penalty) note += ' (−' + penalty + ' ' + factionInfo(target.faction).short + ')';
    }
    const success = roll >= need;
    if (!success) {
      yield* this.say('  Hit-and-run (' + source + ') epäonnistui' + note + '.', 'dim');
      return;
    }
    /* Brace 4+ torjuu H&R:n kriittisen (Rulebook s. 47) — paitsi Necronilla,
       jonka reactive hull korvaa Bracen pelastuksen ja on jo heitetty yllä
       (Fleets s. 402, A2-L6). */
    if (target.orders === 'brace' && !(sv && sv.replacesBrace)) {
      const b = this.d6();
      if (b >= 4) { yield* this.say('  ⛨ Brace torjui hit-and-run -iskun.', 'dim'); return; }
    }
    /* Dark Eldar slavetaking (Fleets s. 343): kriittisen sijaan +10 VP (E5). */
    if (aRules && aRules.slavetaking && (yield* this.trySlavetake(target, attacker, aRules, 10, source))) return;
    if (escort) {
      yield* this.say('  Hit-and-run (' + source + ') osui escortiin: heitto ' + roll + note + ' → alus tuhoutuu.', 'crit');
      yield* this.destroyEscort(target, attacker, source);
      return;
    }
    yield* this.say('  Hit-and-run (' + source + ') osui: heitto ' + roll + note + ' → kriittisten taulukko.', 'crit');
    yield* this.critical(target, attacker, Math.min(12, Math.max(2, roll)));
  }

  /** Boarding-taistelun arvot ja modifierit ilman noppia (Rulebook s. 89-90,
      Fleets s. 342, 418). Yksi lähde sekä boardingActionille että tekoälyn
      boarding-päätökselle (KALIBROINTI_2a K3: tekoäly arvioi aiemmin omalla
      kaavallaan, jossa tyranidin ×2 ja 2D6-korkein puuttuivat). Ei kuluta
      noppaa eikä muuta tilaa. ctx.aOrders ylikirjoittaa hyökkääjän
      erikoiskäskyn (tekoäly suunnittelee Burn Retrosia kontaktissa pysymiseen
      ennen kuin käsky on annettu). Palauttaa { va, vb, A, Bm, whyA, whyB,
      placesBlast }. */
  boardingSetup(a, b, continued, ctx) {
    /* boarding value = jäljellä olevat vauriopisteet; puolustaja lisää turretit.
       Fleets s. 418: "Tyranids always count double their boarding value, plus
       they roll two D6 and use the highest result in boarding actions." */
    /* Aluskohtainen tuplaus: Mark of Khorne "doubles its value in boarding
       actions" (Fleets s. 234) ja Ork Warlordin alus "doubles its boarding
       value" (Fleets s. 365) — rosterin mods-kenttä profiilissa. Faktiotason
       kerroin (tyranidit) luetaan säännöistä. Kertoimet eivät kasaudu. */
    /* Tau Kor'vattra (Fleets s. 450): "have their boarding value halved" —
       alle 1:n profiilikerroin kerrotaan, ei maksimoida (E5). */
    const bvm = (s) => {
      const pm = s.profile.boardingValueMultiplier;
      if (pm != null && pm < 1) return (s.rules.boardingValueMultiplier || 1) * pm;
      return Math.max(s.rules.boardingValueMultiplier || 1, pm || 1);
    };
    /* Rulebook s. 89: arvo = jäljellä olevat vauriopisteet "modified by any
       special rules that apply to your ship or race" (tuplaus), "The ship
       being boarded THEN adds its number of remaining turrets" — turretteja
       (tyranidilla sporeja) ei kerrota (A1-L11). */
    let va = a.hits * bvm(a);
    let vb = b.hits * bvm(b) + b.turrets();
    const mod = (own, other, isAttacker) => {
      let m = 0, why = [];
      const ratio = other > 0 ? own / other : 99;
      if (ratio >= 4) { m += 4; why.push('+4 nelinkertainen'); }
      else if (ratio >= 3) { m += 3; why.push('+3 kolminkertainen'); }
      else if (ratio >= 2) { m += 2; why.push('+2 kaksinkertainen'); }
      else if (own > other) { m += 1; why.push('+1 suurempi'); }
      return { m, why };
    };
    const ma = mod(va, vb), mb = mod(vb, va);
    let A = ma.m, Bm = mb.m;
    const whyA = ma.why.slice(), whyB = mb.why.slice();

    /* Fleets s. 418: boardaava tyranidi asettaa blast markerin kohtaan, jossa
       alukset koskettavat ("place the blast marker at the point where the
       target and the Tyranid vessel make contact"). Markeri koskettaa
       kumpaakin: kohteen kilvet putoavat ja tyranidin omat sporet heikkenevät,
       ja tyranidi saa +1 kohteen blast markerista. Tyranidi ohittaa itse
       blast markerien vaikutukset. Puolustavalla tyranidilla ei ole omaa
       bonusta (A1-L11) — se saa +1 vain jos boardaajalla on blast marker
       kontaktissa (esim. sporepilveen pysähtyminen, s. 422). */
    const placesBlast = !!a.rules.boardingPlacesBlast && !continued;
    const aOrders = ctx && ctx.aOrders != null ? ctx.aOrders : !!a.orders;
    /* ctx.aBlast (tekoälyn ennuste, P1): hyökkääjä pysähtyy sporealuksen
       kylkeen ja saa blast markerin ennen julistusta (Fleets s. 422,
       executeMoveSteps). Totuusarvo kuten kirjan ehto: markerien määrä ei
       kasvata bonusta. */
    const aBlast = this.blastContactRaw(a) > 0 || !!(ctx && ctx.aBlast);
    if (placesBlast || this.blastContactRaw(b) > 0) { A += 1; whyA.push('+1 kohteella blast markereita'); }
    if (!a.rules.boardingIgnoresBlast && aBlast) { Bm += 1; whyB.push('+1 kohteella blast markereita'); }
    if (b.crippled) { A += 2; whyA.push('+2 kohde crippled'); }
    if (a.crippled) { Bm += 2; whyB.push('+2 kohde crippled'); }
    if (b.orders) { A += 1; whyA.push('+1 kohde erikoiskäskyillä'); }
    if (aOrders) { Bm += 1; whyB.push('+1 kohde erikoiskäskyillä'); }
    if (a.rules.boardingBonus) { A += a.rules.boardingBonus; whyA.push('+' + a.rules.boardingBonus + ' ' + factionInfo(a.faction).short); }
    if (b.rules.boardingBonus) { Bm += b.rules.boardingBonus; whyB.push('+' + b.rules.boardingBonus + ' ' + factionInfo(b.faction).short); }
    /* Aluskohtainen boarding-bonus: Mega-armoured Boarding Parties, Goffs (Fleets s. 366, 369, 371). */
    if (a.profile.boardingMod) { A += a.profile.boardingMod; whyA.push('+' + a.profile.boardingMod + ' ' + (a.profile.boardingModNote || 'päivitys')); }
    if (b.profile.boardingMod) { Bm += b.profile.boardingMod; whyB.push('+' + b.profile.boardingMod + ' ' + (b.profile.boardingModNote || 'päivitys')); }
    /* Dark Eldar (Fleets s. 342): "+1 modifier in the first round of any
       boarding action and a -1 modifier in any subsequent rounds" — sekä
       hyökätessä että puolustaessa (E5). */
    for (const [side, why] of [[a, whyA], [b, whyB]]) {
      const m = continued ? side.rules.boardingLaterRounds : side.rules.boardingFirstRound;
      if (!m) continue;
      if (side === a) A += m; else Bm += m;
      why.push((m > 0 ? '+' : '') + m + ' ' + factionInfo(side.faction).short + (continued ? ' jatkokierros' : ' 1. kierros'));
    }
    /* Endeavour/Endurance/Defiant (Fleets s. 72, 74, 76): "+1 to their dice
       roll when defending against a boarding action" (E5, IN Bastion). */
    if (b.profile.boardingDefenceBonus) {
      Bm += b.profile.boardingDefenceBonus;
      whyB.push('+' + b.profile.boardingDefenceBonus + ' puolustaa (keskikäytävä)');
    }
    return { va, vb, A, Bm, whyA, whyB, placesBlast };
  }

  /** Boarding-nopan jakauma (Rulebook s. 90 D6; Fleets s. 418 tyranidit 2D6
      korkein): taulukko P[1..6]. Ei kuluta noppaa. */
  boardingDieDist(side) {
    const spec = side.rules.boardingDice;
    const p = [0, 0, 0, 0, 0, 0, 0];
    if (!spec) { for (let v = 1; v <= 6; v++) p[v] = 1 / 6; return p; }
    for (let x = 1; x <= 6; x++) for (let y = 1; y <= 6; y++) {
      p[spec.keep === 'low' ? Math.min(x, y) : Math.max(x, y)] += 1 / 36;
    }
    return p;
  }

  /** Fleets s. 118: AdMech-alusta vastaan hyökkääjä "may re-roll the dice if
      desired during boarding actions ... but the second roll stands"
      (KALIBROINTI_2a K8). Uusitaan vain epäonnistunut heitto (hyökkääjä ei
      voita: ra <= rb) ja vain kun uusinnan odotusarvo on parempi kuin nykyinen
      noppa (D6: 1-3, tyranidin 2D6 korkein: 1-4). */
  boardingRerollWanted(a, da, ra, rb) {
    if (ra > rb) return false;
    const p = this.boardingDieDist(a);
    let ev = 0;
    for (let v = 1; v <= 6; v++) ev += v * p[v];
    return da < ev;
  }

  *boardingAction(a, b, continued) {
    const { va, vb, A, Bm, whyA, whyB, placesBlast } = this.boardingSetup(a, b, continued);

    // AdMech-alusta vastaan hyökkääjä SAA uusia boarding-nopan (toinen jää voimaan)
    // — uusinta vain epäonnistuneelle heitolle (K8)
    /* Holofields pelastavat kerran boarding-yritystä vastaan, eivät
       sen jälkeisiä vaurioita (Fleets s. 303). Vain PUOLUSTAJA heittää —
       hyökkäävän Eldarin oma holofield ei voi perua sen omaa boardausta
       (A2-L24) — ja vain uutta yritystä vastaan: tasapelistä jatkuva
       taistelu on saman yrityksen jatkoa (TULKINNAT T-E1b-6). */
    for (const [who, foe] of (continued ? [] : [[b, a]])) {
      const sv = who.specialSave();
      if (!sv || !sv.coversBoarding) continue;
      const save = this.d6();
      if (save >= sv.need) {
        if (sv.blast) this.blastOnShields(who, foe, 1);
        yield* this.say('  ✦ ' + who.short + ' — ' + sv.name + ' väisti boarding-yrityksen (' +
          save + ' ≥ ' + sv.need + ').', 'dim');
        a.boardTarget = null;
        return;
      }
    }
    if (placesBlast) {
      this.addBlast((a.x + b.x) / 2, (a.y + b.y) / 2);
      yield* this.say('  ' + a.short + ' asettaa blast markerin kosketuskohtaan (Fleets s. 418).', 'dim');
    }
    /* Fleets s. 418 "All Is Lost": tyranidien boardaama capital ship voi
       yrittää itsetuhoa loppuvaiheessa (Ld-testi; 1-3 plasma drive overload,
       4-6 warp drive implosion). Puolustajan valinta, jota tekoäly ei tee. */
    if (a.rules.boardingAllowsAllIsLost && b.profile.type !== 'Escort' && !b.rules.boardingAllowsAllIsLost) {
      this.approx('all_is_lost_unused',
        'tyranidien boardaama capital ship voisi yrittää itsetuhoa (Fleets s. 418 All Is Lost); tekoäly ei käytä sitä');
    }

    const boardDie = (side) => {
      const spec = side.rules.boardingDice;
      const r1 = this.d6();
      if (!spec) return r1;
      const r2 = this.d6();
      return spec.keep === 'low' ? Math.min(r1, r2) : Math.max(r1, r2);
    };
    let da = boardDie(a);
    const db = boardDie(b);
    /* Fleets s. 118 (K8): uusinta vain kun hyökkääjä ei voittaisi ja uusi
       heitto on odotusarvoltaan parempi; uusitaan koko boarding-noppa
       (tyranidilla 2D6 korkein), ja toinen tulos jää voimaan. */
    let rerollTxt = '';
    if (b.rules.boardingRerollWhenTargeted && this.boardingRerollWanted(a, da, da + A, db + Bm)) {
      const old = da;
      da = boardDie(a);
      rerollTxt = ' (AdMech: hyökkääjä uusi ' + old + '→' + da + ', Fleets s. 118)';
    }
    const ra = da + A, rb = db + Bm;

    yield* this.say((continued ? '⚔ Boarding jatkuu: ' : '⚔ BOARDING ACTION: ') + a.short + ' (arvo ' + va + ', ' + whyA.join(' ') + ') vs ' +
      b.short + ' (arvo ' + vb + ' sis. turretit, ' + whyB.join(' ') + ')', 'crit');
    yield* this.say('  Heitot: ' + a.short + ' ' + ra + ' — ' + b.short + ' ' + rb + rerollTxt, 'crit');

    if (ra === rb) {
      a.grappledWith = b; b.grappledWith = a;
      const originalAttacker = a.grappleAttackerId || b.grappleAttackerId || a.id;
      a.grappleAttackerId = originalAttacker;
      b.grappleAttackerId = originalAttacker;
      a.boardTarget = null;
      yield* this.say('  Tasapeli — alukset takertuvat toisiinsa ja taistelevat joka loppuvaiheessa kunnes toinen tuhoutuu.', 'crit');
      return;
    }
    const winner = ra > rb ? a : b;
    const loser = ra > rb ? b : a;
    const diff = Math.abs(ra - rb);
    const res = boardingResult(diff);
    yield* this.say('  ' + res.fi + ' (ero ' + diff + '): ' + loser.short + ' menettää ' + diff + ' vauriopistettä.', 'crit');

    this.rawDamage(loser, diff, winner, 'boarding');
    if (loser.hits <= 0) {
      if (loser.profile.type === 'Escort') {
        yield* this.destroyEscort(loser, winner, 'boarding');
      } else {
        // boarding-tappio -> automaattisesti ajelehtiva hylky
        loser.hits = 0; loser.hulk = true; loser.blazing = false;
        loser.hulkCreatedSerial = this.fleetTurnSerial[loser.fleet];
        this.recalculateVP();
        this.addBlast(loser.x, loser.y);
        yield* this.say('☠ ' + loser.label() + ' vallattiin — ajelehtiva hylky.', 'kill');
      }
    } else {
      yield* this.checkCrippled(loser, winner);
    }
    // Taulukon "Winners/Losers" tarkoittaa kriittisen AIHEUTTAMISTA:
    // voittajan onnistuminen osuu häviäjään ja päinvastoin.
    const winnerCauses = res.win === 0 || this.d6() >= res.win;
    if (loser.alive && winnerCauses) {
      yield* this.say('  Voittaja ' + winner.short + ' aiheutti kriittisen alukselle ' + loser.short + '.', 'crit');
      yield* this.critical(loser, winner);
    }
    if (winner.alive && res.lose <= 6 && this.d6() >= res.lose) {
      yield* this.say('  Häviäjä ' + loser.short + ' aiheutti kriittisen alukselle ' + winner.short + '.', 'crit');
      yield* this.critical(winner, loser);
    }

    if (continued && a.alive && b.alive) {
      // Tasapelistä alkanut grapple jatkuu kierrosten tuloksista riippumatta,
      // kunnes jompikumpi alus on vähennetty nollaan.
      a.grappledWith = b; b.grappledWith = a;
      const originalAttacker = a.grappleAttackerId || b.grappleAttackerId || a.id;
      a.grappleAttackerId = originalAttacker;
      b.grappleAttackerId = originalAttacker;
      yield* this.say('  Boarding-taistelu jatkuu seuraavassa loppuvaiheessa.', 'crit');
    } else {
      a.grappledWith = null; b.grappledWith = null;
      a.grappleAttackerId = null; b.grappleAttackerId = null;
    }
    a.boardTarget = null;
  }

  /* =============================================== E5: DARK ELDAR JA TAU
     Fleets WIP v0.36 s. 342-353 (Dark Eldar) ja s. 450-475 (Tau),
     handoff/speksit/R4_tau_darkeldar.md. Kutsupaikat muissa funktioissa ovat
     yksi- tai kaksirivisiä; sääntölogiikka on koottu tähän osioon. Mikään
     tämän osion funktio ei kuluta noppaa, ellei kyseinen sääntö ole pelissä
     (DE/Tau-alus tai -ordnance), joten muiden faktioiden pelit pysyvät
     bitilleen ennallaan. */

  /** Tau tracking systems (Fleets s. 451, 468): Tau-alus enintään 10 cm
      (Custodian 20 cm) päässä aluksesta jolla on tracking system — myös
      tracking-alus itse. Etäisyys mitataan jalustan tapista tappiin kuten
      kaikki etäisyydet (Rulebook s. 39, TULKINNAT T-E5-6). "fully
      functional under any special order", joten käskyt eivät vaikuta. */
  trackedBy(ship) {
    if (!ship || !ship.alive || ship.faction !== 'tau') return false;
    for (const t of this.ships) {
      if (t.fleet !== ship.fleet || !t.alive) continue;
      const r = t.profile.tracking;
      if (r && (t === ship || dist(t, ship) <= r + 1e-9)) return true;
    }
    return false;
  }

  /** tryOrderin E5-portti. Palauttaa 'deny' (käskyä ei anneta), 'pass'
      (käsky annettu ilman Command checkiä) tai null (normaali polku).
        Burn Retros: DE ei voi käyttää (Fleets s. 342)
        All Ahead Full: leech-osuma estää (s. 347)
        DE 8 Superstructure Damaged: D6 jokaisesta yrityksestä, 1 = vaurio (s. 344)
        Come to New Heading: DE läpäisee automaattisesti (s. 342), paitsi
          DE 4 Manoeuvring Systems Damaged -kriittisen aikana (s. 344). */
  *e5OrderGate(ship, key, all, who) {
    if (key === 'br' && ship.rules.noBurnRetros) return 'deny';
    if (key === 'aaf' && ship.hasCrit('de_leech')) return 'deny';
    if (this.orderFailed[ship.fleet]) return null;          // ei yritystä: tryOrder hylkää
    if (ship.hasCrit('de_superstructure')) {
      yield* this.e5SuperstructureRoll(ship);
      if (!ship.alive) return 'deny';
    }
    if (key === 'cnh' && ship.rules.autoCnh && !all.some(m => m.hasCrit('de_manoeuvre'))) {
      for (const m of all) if (!m.ordersLocked()) m.orders = 'cnh';
      yield* this.say(who + ' — ' + ORDERS.cnh.fi + ' (Dark Eldar: läpäisee automaattisesti, Fleets s. 342).', ship.fleet);
      return 'pass';
    }
    return null;
  }

  /** DE 8 Superstructure Damaged (Fleets s. 344): "Roll a dice every time
      the ship attempts to go on to special orders. On a score of a 1 the
      ship suffers 1 additional damage point." Vaurio hyvitetään sille joka
      kriittisen aiheutti (kuten tulipalo). */
  *e5SuperstructureRoll(ship) {
    const r = this.d6();
    if (r !== 1) return;
    const c = ship.crits.find(x => x.key === 'de_superstructure');
    const src = c && c.sourceFleet ? { id: 'superstructure-' + ship.id, fleet: c.sourceFleet } : null;
    yield* this.say('  ' + ship.short + ': Superstructure Damaged — erikoiskäskyn yritys maksoi vaurion (D6 = 1, Fleets s. 344).', 'crit');
    yield* this.damage(ship, 1, src, 'superstructure');
  }

  /** DE-kriittinen jota ei voi soveltaa (Rulebook s. 67: seuraava suurempi):
      3 vaatii muun keula-aseen kuin patterin, 5 patterin, 10 toimivan
      shadowfieldin (s. 344). */
  e5CritInapplicable(target, def) {
    const ws = target.profile.weapons || [];
    if (def.needs === 'battery') return !ws.some(w => w.type === 'battery');
    if (def.needs === 'prowMain') return !ws.some(w => w.loc === 'prow' && w.type !== 'battery');
    if (def.needs === 'shadowfield') {
      return !(target.profile.defence && target.profile.defence.kind === 'shadowfield') || target.hasCrit('de_shadowfield');
    }
    return false;
  }

  /** Tau Orcat (Fleets s. 455): "The Orcas from each parent ship fight as a
      squadron with the same Leadership as the parent." Rosterin ldParent ->
      profiilin ldParentKey (tools/import_builds.js). Wardenit ovat
      itsenäinen laivue omalla Ld:llä (s. 475), joten niillä ei ole avainta. */
  applyParentLd() {
    for (const s of this.ships) {
      const k = s.profile.ldParentKey;
      if (!k) continue;
      const parent = this.ships.find(p => p.fleet === s.fleet && p.key === k);
      if (!parent || !(parent.ldBase > 0)) continue;
      s.ldBase = parent.ldBase;
      s.ldRoll = parent.ldRoll;
      s.ldParentId = parent.id;
    }
  }

  /** Salvon lisäkentät laukaisussa: Tau-ohjukset (gravitic launcher, Fleets
      s. 451) ja leech-torpedot (s. 347). */
  e5TorpedoFields(m, w, plan) {
    if (w.gravitic) {
      m.gravitic = true;
      m.minSpeed = w.minSpeed || 20;
      m.speed = w.speed || 40;
      m.targetId = plan && plan.target ? plan.target.id : null;
    }
    if (w.leech) {
      m.leech = true;
      this.approx('leech_ammo_fixed',
        'leech-torpedot ovat rosterin mukaan putkissa koko pelin; kirjan erillistä leech-latausta ' +
        '(Reload Ordnance) ja ammuksen vaihtoa kesken pelin ei mallinneta (Fleets s. 347)');
    }
  }

  /** Tau-ohjukset (Fleets s. 451): "you must roll a dice for each point of
      torpedo strength in the salvo at the start of each ordnance phase,
      after the one they were launched. The salvo is reduced by 1 point for
      every 6 rolled." "Each ordnance phase the missiles may change course by
      45 degrees at the start of their movement" ja "may move at any speed
      between 20 cm and 40 cm". Ohjaus kohti laukaisun kohdetta (uusi kohde =
      lähin, jos se on tuhottu); nopeus juuri kohteen kontaktiin, 20-40 cm.
      Käännös sallitaan myös laukaisuvaiheessa (TULKINNAT T-E5-5).
      Palauttaa liikematkan; 0 jos salvo hajosi. */
  *graviticGuide(m) {
    const min = m.minSpeed || 20, max = m.speed || 40;
    if (m.launchPhase != null && this.ordnancePhaseSerial > m.launchPhase) {
      let sixes = 0;
      for (let i = 0; i < m.str; i++) if (this.d6() === 6) sixes++;
      if (sixes) {
        m.str = Math.max(0, m.str - sixes);
        yield* this.say('Tau-ohjukset: ' + sixes + ' kuutosta → salvo Str ' + m.str + ' (Fleets s. 451).', 'dim');
      }
      if (m.str <= 0) {
        this.remove(m);
        yield* this.say('Tau-ohjussalvo hajosi kokonaan.', 'dim');
        return 0;
      }
    }
    const foes = this.ships.filter(s => s.fleet !== m.fleet && s.alive && !(s.mimicHidden && this.mimicHiddenFrom(s, m.fleet)));
    if (!foes.length) return max;
    let t = foes.find(s => s.id === m.targetId) || null;
    if (!t) {
      t = foes.slice().sort((a, b) => dist(m, a) - dist(m, b))[0];
      m.targetId = t.id;
    }
    const rel = norm(bearing(m, t) - m.heading);
    const turn = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, rel));
    if (Math.abs(turn) >= 0.5 * D2R) m.heading = norm(m.heading + turn);
    const reach = dist(m, t) - (SIZES.base + SIZES.torp) + 1;
    return Math.max(min, Math.min(max, Math.ceil(reach)));
  }

  /** Leech-torpedot (Fleets s. 347): "cause no damage other than a single,
      automatic critical hit (do not roll against armour). Brace for Impact
      can be used against this normally. Escorts are not automatically
      destroyed by this critical hit." Vaikutus: −10 cm (ei kasaudu) ja ei
      All Ahead Fullia, kunnes KAIKKI leech-osumat on korjattu; escort korjaa
      6:lla kuten capital. Kriittinen on ordnance-osuma, joten shadowfield/
      holofield/reactive hull pelastaa sitä vastaan osumittain. */
  *leechHits(m, ship, owner, str, turretNote) {
    if (!ship.alive) { this.remove(m); return; }
    yield* this.say('🦠 Leech-torpedot osuvat alukseen ' + ship.short + turretNote + ': ' + str +
      ' automaattista kriittistä (ei panssariheittoa, Fleets s. 347).', m.fleet);
    const through = yield* this.specialSaveHits(ship, str, m, false);
    const sv = ship.specialSave();
    const braced = ship.orders === 'brace' && !(sv && sv.replacesBrace);
    let n = 0, saved = 0;
    for (let i = 0; i < through; i++) {
      if (braced && this.d6() >= 4) { saved++; continue; }
      n++;
    }
    if (saved) yield* this.say('  ⛨ Brace torjui ' + saved + ' leech-osumaa.', 'dim');
    for (let i = 0; i < n; i++) {
      ship.crits.push({ key: 'de_leech', name: 'Leech Torpedo', fi: 'leech: −10 cm, ei All Ahead Fullia',
        repairable: true, sourceFleet: m.fleet });
    }
    if (n) yield* this.say('  ' + ship.short + ': ' + n + ' leech-osumaa — nopeus −10 cm ja ei All Ahead Fullia kunnes kaikki on korjattu.', 'crit');
    m.str = 0;
    this.remove(m);
  }

  /** Excellent Pilots (Rulebook s. 159; Fleets s. 453): "If fighters from
      this ship intercept attack craft or torpedoes, roll a D6. On a score of
      4+ the fighters are not removed as normal but remain in play."
      Ei kuluta noppaa muilla kuin ace-merkityillä koneilla. */
  aceSave(mk) {
    if (!mk || !mk.ace) return false;
    return this.d6() >= 4;
  }

  /** Impalerien laukaisu (Fleets s. 346): "launched like an assault boat";
      "You may not launch additional Impalers if you already have a number of
      Impalers in play equal to the number of Impaler armed vessels in the
      fleet"; ei hangaarikattoa eikä ordnance-rajoituksia (ei puolitusta).
      Uusi laukaisu vaatii aina Reload Ordnancen (impalerLoaded). */
  *launchImpalers(ship, enemies) {
    const mods = ship.profile.weapons.filter(w => w.type === 'impaler' && ship.weaponOk(w));
    const left = mods.length - (ship.impalersLost || 0);
    if (left <= 0 || !enemies.length) return;
    const armed = this.aliveOf(ship.fleet).filter(s => {
      const k = s.profile.weapons.filter(w => w.type === 'impaler').length;
      return k > (s.impalersLost || 0);
    }).length;
    const inPlay = this.ord.filter(o => o.fleet === ship.fleet && o.mission === 'impaler')
      .reduce((n, o) => n + o.markers.length, 0);
    const k = Math.min(left, Math.max(0, armed - inPlay));
    if (k <= 0) return;
    const plan = (window.BFGAI.impalerPlan && window.BFGAI.impalerPlan(this, ship, enemies)) ||
      this.impalerTarget(ship, enemies);
    if (!plan || !plan.target) return;
    ship.impalerLoaded = false;
    const a = bearing(ship, plan.target);
    const markers = [];
    for (let i = 0; i < k; i++) markers.push({ craft: 'impaler' });
    this.ord.push({
      kind: 'craft', id: 'O' + (UID++), fleet: ship.fleet, owner: ship.id,
      x: ship.x + Math.cos(a) * (SIZES.base + 0.5), y: ship.y + Math.sin(a) * (SIZES.base + 0.5),
      px: ship.x, py: ship.y, markers, targetId: plan.target.id, interceptId: null,
      mission: 'impaler', hostId: null, capAttached: false, speed: CRAFT.impaler.speed
    });
    yield* this.say('⚔ ' + ship.short + ' laukaisee ' + k + ' Impaler-moduulia kohti alusta ' + plan.target.short +
      ' (30 cm, Fleets s. 346).', ship.fleet);
  }

  /** Impalerin kohde, kun tekoälyllä ei ole omaa impalerPlania (doktriinikerros
      voi korvata tämän). Ei kuluta noppaa. Ulottuvuus: kaksi ordnance-liikettä
      ennen kuin polttoaine loppuu (s. 346). Escort tuhoutuu ~90 %:lla
      (2D6 ≥ 4), capitaliin isku on 2D6-kriittinen (tyranideja vastaan
      kahdesta matalampi). Ei kohdetta -> moduuli säästetään. */
  impalerTarget(ship, enemies) {
    const reach = CRAFT.impaler.speed * 2 + SIZES.base;
    let best = null, bestS = -1e9;
    for (const e of enemies) {
      const d = dist(ship, e);
      if (d > reach) continue;
      let s = e.profile.type === 'Escort' ? 10 + Math.min(10, (e.points || 0) / 10) : 12 + (e.profile.hive ? 6 : 0);
      if (e.profile.type !== 'Escort' && e.crippled) s += 2;
      if (d <= CRAFT.impaler.speed + SIZES.base) s += 4;          // ehtii jo laukaisuvaiheessa
      s -= d / 15;
      if (s > bestS + 1e-9) { bestS = s; best = e; }
    }
    return best ? { target: best } : null;
  }

  /** Impaler aluksen kontaktissa (Fleets s. 346). CAP:n hävittäjä ei poista
      sitä automaattisesti (4+ pelastus kerran vaiheessa, CRAFT.impaler
      resilient) ja selvinnyt Impaler iskee normaalisti; turretit ampuvat
      kuten ordnanceen (DE-ordnance vain 6:lla, s. 345). */
  *impalerVsShip(m, ship) {
    if (ship.fleet === m.fleet || !ship.alive) return;
    const owner = this.ships.find(s => s.id === m.owner) || null;
    yield* this.capIntercept(ship, m);
    if (!m.markers || !m.markers.length) { this.remove(m); return; }
    const ordRules = this.rulesOf(m.fleet);
    const need = ordRules.ordnanceTurretNeed || 4;
    let note = '';
    if (ordRules.spores && ship.rules.spores) {
      note = ' — sporet eivät torju tyranidien ordnancea';
    } else if (ship.rules.turretsIgnoreModeLock || ship.turretMode === null || ship.turretMode === 'craft') {
      ship.turretMode = 'craft';
      const tr = this.rollTurrets(ship, 'craft', need);
      const killed = Math.min(tr.hits, m.markers.length);
      m.markers.splice(0, killed);
      note = ' — turretit (' + tr.dice + 'D6, ' + need + '+) pudottivat ' + killed;
    } else note = ' — turretit jo käytetty torpedoihin';
    if (!m.markers.length) {
      this.remove(m);
      yield* this.say('Impalerit alukseen ' + ship.short + note + ': kaikki pudotettiin (moduulit palaavat, vaativat Reload Ordnancen).', 'dim');
      return;
    }
    yield* this.say('⚔ ' + m.markers.length + ' Impaleria iskee alukseen ' + ship.short + note + '.', m.fleet);
    const n = m.markers.length;
    this.remove(m);
    for (let i = 0; i < n && ship.alive; i++) yield* this.impalerAttack(ship, owner, m.fleet, ordRules);
  }

  /** Impalerin erikoisisku (Fleets s. 346; Rulebook s. 92): "Roll a D6. On a
      score of a 1 the Impaler's boarders are defeated and the module may not
      be used for the remainder of the game. On a 2-6 the Impaler causes a
      critical hit, but ... you roll 2D6 and look up this added score instead.
      Against escorts, this added score needs to be an unmodified 4+ to
      destroy the escort. Against Tyranids, you must roll 2D6 twice and take
      the lowest roll." DE:n +1 H&R ei koske Impaleria (s. 343). "Added score"
      = kahden nopan summa (Rulebook s. 92 "rolls 2D6 and adds the result",
      TULKINNAT T-E5-1). Tyranidia vastaan myös alkuheitto on 2D6 matalin
      (Fleets s. 418 koskee kaikkia H&R-iskuja). Shadowfield/holofield ja
      Brace kuten hit-and-runissa. */
  *impalerAttack(target, owner, fleet, ordRules) {
    const atk = owner || { id: 'impaler-' + fleet, fleet };
    yield* this.offerBrace(target, atk);
    if (!target.alive) return;
    const sv = target.specialSave();
    if (sv && sv.coversHitAndRun) {
      const save = this.d6();
      if (save >= sv.need) {
        if (sv.blast) this.blastOnShields(target, atk, 1);
        yield* this.say('  ✦ ' + target.short + ' — ' + sv.name + ' torjui Impalerin (' + save + ' ≥ ' + sv.need + ').', 'dim');
        return;
      }
    }
    const hr = target.rules.hitAndRunAgainst;
    let r = this.d6(), txt = String(r);
    if (hr) {
      const r2 = this.d6();
      const pick = hr.keep === 'low' ? Math.min(r, r2) : Math.max(r, r2);
      txt = r + '/' + r2 + ' → ' + pick; r = pick;
    }
    const pen = target.rules.hitAndRunPenaltyAgainst || 0;
    if (r - pen <= 1) {
      if (owner) owner.impalersLost = (owner.impalersLost || 0) + 1;
      yield* this.say('  Impaler-iskijät lyötiin (D6 ' + txt + (pen ? ' −' + pen : '') +
        ') — moduuli menetetty loppupeliksi (Fleets s. 346).', 'dim');
      return;
    }
    if (target.orders === 'brace' && !(sv && sv.replacesBrace)) {
      if (this.d6() >= 4) { yield* this.say('  ⛨ Brace torjui Impalerin iskun.', 'dim'); return; }
    }
    if (ordRules && ordRules.slavetaking && (yield* this.trySlavetake(target, atk, ordRules, 30, 'Impaler'))) return;
    const two = () => this.d6() + this.d6();
    let score = two(), stxt = String(score);
    if (target.faction === 'tyranid') {
      const s2 = two();
      stxt = score + '/' + s2 + ' → ' + Math.min(score, s2);
      score = Math.min(score, s2);
    }
    if (target.profile.type === 'Escort') {
      if (score >= 4) {
        yield* this.say('  Impaler (D6 ' + txt + ') → 2D6 = ' + stxt + ' ≥ 4: escort tuhoutuu (Fleets s. 346).', 'crit');
        yield* this.destroyEscort(target, atk, 'Impaler');
      } else {
        yield* this.say('  Impaler (D6 ' + txt + ') → 2D6 = ' + stxt + ' < 4: escort selvisi.', 'dim');
      }
      return;
    }
    yield* this.say('  Impaler (D6 ' + txt + ') onnistui → kriittinen 2D6 = ' + stxt + ' (Fleets s. 346).', 'crit');
    yield* this.critical(target, atk, Math.min(12, Math.max(2, score)));
  }

  /** "At the beginning of each of the Dark Eldar player's turn he must remove
      any Impalers from the table" (Fleets s. 346). */
  *impalerFuel(fleet) {
    const gone = this.ord.filter(o => o.fleet === fleet && o.mission === 'impaler');
    if (!gone.length) return;
    let n = 0;
    for (const o of gone) { n += o.markers.length; this.remove(o); }
    yield* this.say('⛽ ' + n + ' Impaleria palasi emoaluksiinsa polttoaineen loputtua (Fleets s. 346).', 'dim');
  }

  /** Slavetaking (Fleets s. 343): "may be performed instead of any Hit & Run,
      including teleporter and Impaler attacks ... forgo rolling on the Hit &
      Run Critical Hit table in return for +10 Victory points. When using
      Impalers ... +30". "Brace saves may be taken against Slavetaking"
      (hoidettu kutsujassa ennen tätä). "cannot be conducted against Necron or
      Tyranid fleets." "Any escort-sized ship is in addition considered
      destroyed if 30 or more victory points are collected from it". VP on
      standardi-VP:tä; Cruiser Clash -laskennassa ei käytetä (approksimaatio).
      Palauttaa true jos slavetaking tehtiin kriittisen sijaan. */
  *trySlavetake(target, attacker, aRules, vp, source) {
    if ((aRules.slavetakingNotVs || []).includes(target.faction)) return false;
    if (this.battle.vp !== 'standard') {
      this.approx('slavetaking_cruiserclash',
        'Dark Eldarin slavetaking (+10/+30 VP, Fleets s. 343) on standardi-VP:tä; Cruiser Clash -laskennassa ' +
        'sitä ei käytetä vaan isku tehdään kriittisenä');
      return false;
    }
    const want = window.BFGAI.wantsSlavetake ? window.BFGAI.wantsSlavetake(this, target, attacker, vp)
      : this.slavetakeDefault(target, vp);
    if (!want) return false;
    const side = attacker && attacker.fleet ? attacker.fleet : this.other(target.fleet);
    this.slaveVP = this.slaveVP || { A: 0, B: 0 };
    this.slaveVP[side] += vp;
    target.slaveVPTaken = (target.slaveVPTaken || 0) + vp;
    this.recalculateVP();
    yield* this.say('  ⛓ Slavetaking (' + source + '): kriittisen sijaan +' + vp + ' VP (' +
      target.short + ' yhteensä ' + target.slaveVPTaken + ', Fleets s. 343).', side);
    if (target.profile.type === 'Escort' && target.slaveVPTaken >= 30 && target.alive) {
      yield* this.destroyEscort(target, attacker, 'slavetaking');
    }
    return true;
  }

  /** Slavetakingin oletuspäätös, kun tekoälyllä ei ole omaa (ei kuluta
      noppaa): Impaler (+30) aina escortia vastaan (tuhoaa sen ja antaa VP:t)
      ja capitalia vastaan ellei kriittinen voisi viedä viimeisiä vauriopisteitä;
      tavallisessa H&R:ssä (+10) kriittinen on taistelussa arvokkaampi. */
  slavetakeDefault(target, vp) {
    if (vp < 30) return false;
    if (target.profile.type === 'Escort') return true;
    return target.hits > 3;
  }

  /** Mimic Engines (Fleets s. 343): "may make one normal move immediately
      after deployment, but before either side has taken a turn", ja yli 30 cm
      vihollisesta jäänyttä alusta "may NOT be targeted by enemy ships at all
      during the first turn of the game, until it itself has attacked another
      vessel or launches any ordnance that attacks enemy ordnance or ships".
      "no effect against either of these fleets" (tyranidit, Necronit).
      P2 (tarkastus, DE-peili): kun molemmilla puolilla on mimic-aluksia,
      liikkeet ovat yhtäaikaisia — kirja ei anna järjestystä ("before either
      side has taken a turn"). Kaikki liikkeet suunnitellaan samasta
      pystytyksen tilasta ennen kuin yhtäkään suoritetaan, ja piilo
      arvioidaan vasta kun kaikki ovat liikkuneet ("at the start of the game
      (after making its extra move)"). Aiemmin puoli A liikkui ensin ja sen
      piilo arvioitiin B:n liikkumattomia paikkoja vastaan, kun B suunnitteli
      ja arvioi A:n uusia paikkoja vastaan: DE-peilissä puoli A 79 % (n = 200),
      ilman mimiciä 52 % (TULKINNAT T-P2). Myös saman puolen alukset
      suunnitellaan ennen liikettä (sama sääntö yksipuolisessa mimicissä);
      laivuetoverin oletetaan siirtyvän samalla vektorilla (planMove
      ctx.mates). */
  *mimicDeployMoves() {
    const movers = [];
    for (const side of SIDES) {
      const ships = this.aliveOf(side).filter(s => s.profile.mimic);
      if (!ships.length) continue;
      const foeFaction = this.factionOf[this.other(side)];
      if ((ships[0].rules.mimicNoEffectVs || []).includes(foeFaction)) {
        yield* this.say('Mimic Engines: ei vaikutusta ' + this.sideName(this.other(side)) +
          ' -laivastoa vastaan (Fleets s. 343).', 'dim');
        continue;
      }
      movers.push({ side, ships });
    }
    if (!movers.length) return;
    this.phaseName = 'Mimic Engines';
    const plans = new Map();
    for (const { ships } of movers) {
      for (const s of ships) {
        if (!s.alive) continue;
        const mates = this.inSquad(s) ? s.squad.members.filter(m => m !== s && m.alive) : [];
        const plan = window.BFGAI.planMove(this, s, mates.length ? { mates, forceOrder: null } : { forceOrder: null });
        plan.order = null; plan.board = false; plan.boardCheck = false; plan.ram = null;
        plans.set(s, plan);
      }
    }
    for (const { side, ships } of movers) {
      yield* this.say('Mimic Engines: ' + ships.length + ' alusta tekee normaalin liikkeen ennen ensimmäistä vuoroa (Fleets s. 343).', side);
      for (const s of ships) {
        if (!s.alive || !plans.has(s)) continue;
        yield* this.executeMove(s, plans.get(s));
        s.movedThisTurn = null;                 // pystytys: ei Defences-saraketta (Rulebook s. 62)
      }
    }
    for (const { side, ships } of movers) {
      let hidden = 0;
      const foes = this.aliveOf(this.other(side));
      for (const s of ships) {
        if (!s.alive || !foes.length) continue;
        if (Math.min(...foes.map(e => dist(s, e))) > 30) { s.mimicHidden = true; hidden++; }
      }
      if (hidden) {
        this.mimicActive = true;
        yield* this.say('Mimic Engines: ' + hidden + ' alusta yli 30 cm:n päässä — niitä ei voi kohdistaa ensimmäisellä ' +
          'vuorolla ennen kuin ne hyökkäävät (Fleets s. 343).', side);
      }
    }
    this.phaseName = 'Pystytys';
  }

  /** E5:n jätetyt osat (KORJAUSLISTA P7), kirjataan vain peleissä joissa ne
      voisivat vaikuttaa. */
  e5FinishApprox() {
    const multi = (s, t) => s.profile.weapons.filter(w => w.type === t).length >= 2;
    if (this.ships.some(s => s.faction === 'tau' && (multi(s, 'battery') || multi(s, 'lance')))) {
      this.approx('tau_weapon_configuration',
        'Tau-railgunit ja ionikanuunat ammutaan aseittain; huomautus eri kaarien aseiden yhdistämisestä ' +
        'samaan kohteeseen (Fleets s. 451) on tulkinnanvarainen eikä mallinnettu (R4 avoin 3)');
    }
    if (this.ships.some(s => s.faction === 'darkeldar' &&
        s.profile.weapons.some(w => w.type === 'bay' && (w.craft || []).includes('slavebringer')))) {
      this.approx('de_slavebringer_ai',
        'tekoäly (genericCraftPlan ja E4:n doctrineCraftPlan) laukaisee DE-hangaarista Raptoreita ja ' +
        'Razorwingejä; Slavebringer-rynnäkköveneet (Fleets s. 345) jäävät käyttämättä, koska kumpikin ' +
        'valitsee iskukoneeksi ensin pommittajan');
    }
    if (this.ships.some(s => s.faction === 'darkeldar') && this.terrain.some(t => t.type !== 'asteroid')) {
      this.approx('de_phenomena_ld_unused',
        'Dark Eldar saisi Ld-testillä ohittaa taivaanilmiöiden vaikutukset (Fleets s. 342; ei asteroideja); ' +
        'ei mallinnettu — alus kärsii ilmiöistä kuten muutkin');
    }
  }

  /** Onko Mimic-piilossa oleva alus s näkymätön puolelle `fleet`? */
  mimicHiddenFrom(s, fleet) {
    return !!(s.mimicHidden && !s.mimicRevealed && this.turn <= 1 && s.fleet !== fleet);
  }

  /** Piilo päättyy kun alus hyökkää tai sen ordnance hyökkää (s. 343). */
  mimicReveal(ship) {
    if (ship && ship.mimicHidden && !ship.mimicRevealed) ship.mimicRevealed = true;
  }

  /* ------------------------------------------------------------- LOPETUS */
  checkVictory() {
    const a = this.aliveOf('A').length, b = this.aliveOf('B').length;
    if (a === 0 || b === 0) this.over = true;
  }

  *finish() {
    this.over = true;
    this.phaseName = 'Lopputulos';
    if (this.battle.turnLimitIsSafetyOnly && this.turn >= this.maxTurns &&
        this.aliveOf('A').length && this.aliveOf('B').length) {
      this.approx('turn_limit_hit',
        'Fleet Engagementissa ei ole vuororajaa (Rulebook s. 143); peli katkaistiin turvarajaan ' +
        this.maxTurns + ' vuoroa eikä tulos ole ratkaisu');
    }
    /* E4: disengage 'auto' toteuttaa irtautumisen (fade out, tyranidien
       synapsitesti); approksimaatio jää vain 'never'-puolille. */
    const noDisengage = (s) => this.doctrine[s.fleet].disengage !== 'auto';
    if (this.ships.some(s => s.rules.fadeOut && noDisengage(s))) {
      this.approx('necron_fade_out_unused',
        'Necron voisi irtautua "fade out" -säännöllä minkä tahansa liikevaiheen lopussa (Fleets s. 402); ' +
        'tekoäly ei käytä sitä koskaan (irtautumisdoktriini puuttuu, ks. E4)');
    }
    if (this.ships.some(s => s.rules.instinctive && noDisengage(s))) {
      this.approx('tyranid_disengage_unused',
        'tyranidien vapaaehtoinen irtautuminen vaatii synapsitestin ja hiven Ld-testin (Fleets s. 418); ' +
        'tekoäly ei irtaudu vapaaehtoisesti (irtautumisdoktriini puuttuu, ks. E4), joten sääntöä ei käytetä');
    }
    /* Necronin jätetyt säännöt (E1b, KORJAUSLISTA P7): kirjataan vain peleissä
       joissa ne voisivat vaikuttaa. */
    const isShroud = (s) => s.faction === 'necron' && (/shroud/i.test(s.profile.name || '') ||
      /\bShroud\b/.test(s.profile.special || '') || !!(s.profile.source && s.profile.source.page === 407));
    if (this.ships.some(isShroud)) {
      this.approx('necron_shroud_rules_missing',
        'Shroudin erikoissäännöt puuttuvat (Fleets s. 407): uncrippled Shroud ei anna viholliselle Command ' +
        'check -bonusta erikoiskäskyistään eikä aktivoi miinoja, ja Necron-laivasto saa +1 Command checkiin ' +
        'kun vihollinen on erikoiskäskyillä');
    }
    const reactiveSides = new Set(this.ships.filter(s => s.rules.necronVP || s.rules.fadeOut).map(s => s.fleet));
    if (this.ships.some(s => !reactiveSides.has(s.fleet) && reactiveSides.size &&
        s.profile.weapons.some(w => /warp cannon/i.test(w.name || '')))) {
      this.approx('necron_warp_cannon_vs_reactive_hull',
        'warp cannon ohittaa reactive hull -pelastuksen ellei Necron ole braced (Fleets s. 402); ' +
        'mallissa pelastus heitetään normaalisti');
    }
    if (this.ships.some(s => s.faction === 'necron' && s.hulk && s.profile.type !== 'Escort')) {
      this.approx('necron_own_hulk_attack_unused',
        'Necron saisi ampua ja boardata omia ajelehtivia hylkyjään evätäkseen viholliselta VP:t ' +
        '(Fleets s. 402); tekoäly ei käytä sitä');
    }
    if (this.ships.some(s => s.faction === 'tau' || s.faction === 'darkeldar')) this.e5FinishApprox();
    this.recalculateVP();
    const a = this.vp.A, o = this.vp.B;
    this.result = {
      A: a, B: o,
      factions: { A: this.factionOf.A, B: this.factionOf.B },
      winner: a > o ? 'A' : (o > a ? 'B' : 'draw'),
      turns: Math.min(this.turn, this.maxTurns),
      survivors: { A: this.aliveOf('A').length, B: this.aliveOf('B').length },
      kills: { A: this.killCount.A, B: this.killCount.B },
      damage: { A: this.damageDealt.A, B: this.damageDealt.B },
      scenario: this.battle.key,
      vpModel: this.battle.vp,
      heldField: this.heldField || null,
      variants: Object.assign({}, this.variants),
      doctrine: { A: Object.assign({}, this.doctrine.A), B: Object.assign({}, this.doctrine.B) },
      approximations: this.approximations
    };
    yield* this.say('══════ TAISTELU PÄÄTTYI ══════', 'head');
    for (const side of SIDES) {
      yield* this.say(this.sideShort(side) + ': ' + this.damageDealt[side] + ' vauriopistettä + ' +
        this.crippledCount[side] + ' crippled + ' + this.killCount[side] + ' tuhottua = ' +
        this.vp[side] + ' VP', side);
    }
    yield* this.say(this.result.winner === 'draw' ? 'TASAPELI.' :
      'VOITTAJA: ' + this.sideName(this.result.winner) + ' (' + Math.max(a, o) + ' – ' + Math.min(a, o) + ')', 'head');
  }
}

/** headless-ajo tilastoja varten */
function simulate(seed, maxTurns, opts) {
  opts = opts || {};
  const g = new Game(seed, {
    ...opts,
    headless: true,
    maxTurns: maxTurns || opts.maxTurns || 8
  });
  const it = g.play();
  let guard = 0;
  while (!it.next().done) { if (++guard > 400000) break; }
  return g.result || { winner: 'draw', A: g.vp.A, B: g.vp.B, turns: g.turn,
    factions: { A: g.factionOf.A, B: g.factionOf.B }, variants: Object.assign({}, g.variants),
    doctrine: { A: Object.assign({}, g.doctrine.A), B: Object.assign({}, g.doctrine.B) },
    survivors: { A: g.aliveOf('A').length, B: g.aliveOf('B').length },
    kills: g.killCount, damage: g.damageDealt };
}

window.BFGEngine = { Game, Ship, simulate, normalizeScenario,
                     SCENARIO_PHASES, SCENARIO_PHASE_FI, CRIT_BY_KEY, GIFT_BY_KEY };
})();
