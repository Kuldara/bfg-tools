/* ==========================================================================
   ai.js — molempien laivastojen tekoäly

   Liikkuminen ei ole skriptattu: joka vuoro alus generoi kaikki lailliset
   manööverit (käännösmäärä, matka, erikoiskäsky), simuloi minne kukin veisi,
   ja pisteyttää lopputilanteen sillä paljonko se saa aseita kohteeseen ja
   paljonko vihollinen saa aseita siihen. Doktriinit syntyvät siis suoraan
   alusten kaarista ja kantamista:

     AdMech  — 45 cm patterit ja lanssit sivukaarissa  → hakeutuu kylkiasentoon
               ja pysyy ork-heavy gunzien (15 cm) ulottumattomissa
     Orkit   — heavy gunz 15 cm:ssä → ajaa AdMech-ryppään läpi niin että
               keula ja molemmat sivut saavat kohteita; rammaa/boardaa vain
               odotusarvoltaan hyvissä tilanteissa; carrierin Fighta-Bommat
               torjuvat vaarallista ordnancea tai iskevät vähäturrettisiin
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const { CRAFT, dist, bearing, norm, arcOf, inArc, orientation, TABLE, SIZES, D2R, R2D } = B;

const CENTER = { x: TABLE.w / 2, y: TABLE.h / 2 };
const EDGE = 4;

/* Taito ei muuta sääntöjä tai noppien jakaumia. Alle 100:n arvolla tekoäly
   tekee toisinaan laillisen mutta taktisesti heikomman valinnan. Arvo 100 on
   tämän heuristiikan normaali taso — ei minimaxia eikä täydellistä pelaamista. */
function skillError(g, fleet) {
  return typeof g.skillError === 'function' ? g.skillError(fleet) : 0;
}

function makesMistake(g, fleet, weight) {
  const error = skillError(g, fleet);
  return error > 0 && g.dice.chance(Math.min(1, error * weight));
}

/* ------------------------------------------------------- arvioinnin apurit */

/** karkea "kuinka paljon tulta saan kohteeseen tästä asemasta"
    g on valinnainen: sen kanssa huomioidaan myös maaston katkaisema tuliyhteys,
    ilman sitä palautetaan pelkkä kaari/kantama-arvio. */
/* Gunnery-taulukon sarake riippuu siitä MITEN KOHDE ON KÄÄNTYNYT ampujaan
   nähden (Rulebook s. 62): Defences = sarake 0, capital closing = 1,
   moving away = 2, abeam = 3; escortilla kaikki siirtyvät yhden oikealle
   (escort abeam = 4 = sama kuin ordnance). Abeam on siis VAIKEIN osua —
   kyljittäin kääntyminen on aito puolustus. Holofieldit lisäävät vielä
   yhden sarakesiirron, ja alle 5 cm liikkunut alus luetaan Defences-
   sarakkeesta. Kertoimet ovat taulukon noppamäärien suhteita (sarakkeen
   summa FP 1-20 yli), normalisoituna capital closing -sarakkeeseen, joten
   escort on aina sarakkeen verran vaikeampi kuin capital ship. */
const COLUMN_FACTOR = (function () {
  const sums = [0, 0, 0, 0, 0];
  for (const row of B.GUNNERY) for (let c = 0; c < 5; c++) sums[c] += row[c];
  return sums.map(s => s / sums[1]);
})();
/* alwaysClosing: Eldar-patterit ja Necronin lightning arc lukevat kaikki
   kohteet lähestyviksi (Fleets s. 304, s. 400); noHoloShift: lightning arc
   ei kärsi holofieldin sarakesiirtoa (s. 400). Sama sääntö kuin
   engine.js:n gunneryAspect/columnShifts. */
function presentationFactor(target, from, alwaysClosing, noHoloShift) {
  if (!target || target.heading == null) return 1;
  const o = alwaysClosing ? 'closing' : orientation(target, from);
  const p = target.profile || {};
  const defences = p.type === 'Defence' || target.defences === true ||
    (target.movedThisTurn != null && target.movedThisTurn < 5);
  let col = B.baseColumn(o, p.type === 'Escort', defences);
  if (p.defence && (p.defence.kind === 'holofields' || p.defence.kind === 'shadowfield') && !noHoloShift) col += 1;   // shadowfield: Fleets s. 342 (E5)
  return COLUMN_FACTOR[Math.max(0, Math.min(4, col))];
}

/* geometry 'armour' (AI-turnaus): suorat aseet odotettuina osumina × HIT_SCALE, jotta suuruusluokka
   pysyy samana kuin tulivoimapainotuksessa (FP 6 → ~1,3 osumaa sivuun; lanssi Str 2 → 1 osuma). */
const HIT_SCALE = 3.5;
function outgoing(ship, target, at, g, armour) {
  const pos = at || ship;
  if (g && typeof g.terrainBlocksLos === 'function' &&
      g.terrainBlocksLos({ x: pos.x, y: pos.y, id: ship.id }, target)) {
    // Asteroidikentän sisällä saa yhä ampua saman kentän sisään 10 cm asti.
    const same = g.sameAsteroid({ x: pos.x, y: pos.y }, target);
    if (!same) return 0;
  }
  let v = 0;
  for (const w of ship.profile.weapons) {
    if (!ship.weaponOk(w)) continue;
    if (w.type === 'bay') continue;
    const d = Math.hypot(target.x - pos.x, target.y - pos.y);
    const hitArc = arcOf(pos, target);

    if (w.type === 'nova') {
      if (hitArc === 'F' && d >= 30 && d <= 150) v += d < 60 ? 7 : 4.5;
      continue;
    }
    if (w.type === 'torpedo') {
      if (hitArc === 'F' && d < w.speed * 2) v += 4;
      continue;
    }
    /* Necron Portal: hit-and-run per portaali 10 cm:iin kilvettömään kohteeseen
       (Fleets s. 401) — ei patteri. Karkea arvo: ~1,5 per isku. */
    if (w.type === 'portal') {
      if (d <= (w.range || 10) && inArc(w.arc || 'ALL', hitArc) &&
          (typeof target.shields !== 'function' || target.shields() <= 0)) v += (w.portals || 0) * 1.5;
      continue;
    }
    const r = ship.weaponRange(w);
    if (d > r) continue;
    if (!inArc(w.arc, hitArc)) continue;
    if (armour && (w.type === 'battery' || w.type === 'lance' || w.type === 'bombardment')) {
      v += expectedHitsVs(g, ship, w, target, pos) * HIT_SCALE;
      continue;
    }
    let fp = w.fp != null ? w.fp : (w.fpDice ? w.fpDice.plus + 3.5 * w.fpDice.n : (w.str || 0));
    if (w.type === 'lance') fp *= 1.7;
    if (w.heavy) fp *= 1.9;                       // tuplavaurio, ei kantamasiirtoja
    if (!w.heavy && d < 15) fp *= 1.25;           // sarakesiirto vasemmalle
    if (!w.heavy && d > 30) fp *= 0.75;
    /* Lanssit eivät käytä gunnery-taulukkoa, joten orientaatio ei vaikuta
       niihin — vain pattereihin ja bombardment cannoneihin. */
    if (w.type === 'battery' || w.type === 'bombardment') {
      const closing = w.type === 'battery' && (w.lightningArc || !!(ship.rules && ship.rules.batteriesAlwaysClosing));
      fp *= presentationFactor(target, pos, closing, !!w.lightningArc);
    }
    v += fp;
  }
  return v;
}

/* lockBias 'calc' (AI-turnaus kierros 7): Lock On uusii suorien aseiden ohilaukaukset (RB s. 46), joten
   osumaodotus kasvaa kertoimella (1 - (1 - p)^2) / p = 2 - p, missä p = yhden nopan osumatodennäköisyys
   (patteri: panssari, lanssi ja bombardment 4+). Torpedot, nova ja portaalit eivät hyödy. */
function outgoingLock(ship, target, at, g) {
  const base = outgoing(ship, target, at, g);
  if (base <= 0) return 0;
  const pos = at || ship;
  let direct = 0, gain = 0;
  for (const w of ship.profile.weapons) {
    if (w.type !== 'battery' && w.type !== 'lance' && w.type !== 'bombardment') continue;
    const h = expectedHitsVs(g, ship, w, target, pos);
    if (h <= 0) continue;
    const p = w.type === 'battery' ? Math.max(1, 7 - armourToward(target, pos)) / 6 : 0.5;
    direct += h; gain += h * (1 - p);
  }
  if (direct <= 0) return base;
  /* suorien aseiden osuus outgoing-arvosta: sama skaala kuin geometry 'armour' */
  const dirV = Math.min(base, direct * HIT_SCALE);
  return base + dirV * (gain / direct);
}

function targetScore(g, ship, e) {
  let s = -dist(ship, e) * 0.3;
  s += (e.hitsMax - e.hits) * 1.2;
  if (e.crippled) s += 4;
  if (e.shields() <= 0) s += 2;
  if (g.prizeShip && g.prizeShip.id === e.id && ship.fleet === g.subplotSide) s += 6;
  if (e.profile.weapons.some(w => w.type === 'bay')) s += 2;
  return s;
}

/* ===================================================== E4 DOKTRIINIKERROS
   handoff/speksit/E4_doktriinit.md. Doktriini luetaan VAIN g.doctrineOf()-
   kautta. Jokainen kytkin on 'auto'-arvolla täsmälleen entinen koodipolku:
   uudet haarat avautuvat vain kun kytkin poikkeaa oletuksesta. Mikään
   doktriiniapuri ei kuluta noppaa. */
const DEFAULT_DOCTRINE = B.DEFAULT_DOCTRINE;
function docOf(g, fleet) {
  return (g && g.doctrine && typeof g.doctrineOf === 'function') ? g.doctrineOf(fleet) : DEFAULT_DOCTRINE;
}

/** Synapsialus tai komentaja (target 'hive'). */
function isCommandShip(g, e) {
  if (e.profile.hive || (e.rules && e.rules.instinctive && e.ldBase > 0)) return true;
  const rr = g.rerolls && g.rerolls[e.fleet];
  if (rr && rr.flagship && rr.flagship.id === e.id) return true;
  return !!e.profile.commander;
}
/** Melee-/kontaktialus tai korostaja (target 'vanguard'). */
function isVanguardLike(e) {
  return !!e.profile.highlights || e.profile.weapons.some(w => w.type === 'contact');
}
function hasContactWeapons(e) {
  return e.profile.weapons.some(w => w.type === 'contact' && e.weaponOk(w));
}
function bayCount(e) {
  let n = 0;
  for (const w of e.profile.weapons) {
    if (w.type !== 'bay' || !e.weaponOk(w)) continue;
    n += w.bays != null ? w.bays : (w.baysDice ? w.baysDice.n * 3.5 + (w.baysDice.plus || 0) : 0);
  }
  return n;
}

/** Kohdeprioriteetin painotus (target). Painotus, ei pakko: lisätään
    tavalliseen kohdepisteeseen. */
function doctrineTargetBonus(g, ship, e, mode) {
  switch (mode) {
    case 'nearest': return -dist(ship, e) * 2;
    case 'hive': return isCommandShip(g, e) ? 30 : 0;
    case 'vanguard': return isVanguardLike(e) ? 26 : 0;
    case 'escorts': return e.profile.type === 'Escort' ? 26 : 0;
    case 'capital': return e.profile.type !== 'Escort' ? 26 : 0;
    case 'carrier': return Math.min(32, bayCount(e) * 4);
    case 'weakest': {
      /* vähiten jäljellä olevia hittejä per piste = halvin VP per osuma */
      const ratio = Math.max(0, e.hits) / Math.max(1, e.points || 1);
      return Math.max(0, Math.min(30, (0.06 - ratio) * 600));
    }
    default: return 0;
  }
}
function docTargetScore(g, ship, e) {
  const d = docOf(g, ship.fleet);
  return targetScore(g, ship, e) + (d.target === 'auto' ? 0 : doctrineTargetBonus(g, ship, e, d.target));
}

/** Pisin "kunnollinen" suora ase (patteri, lanssi, bombardment). */
function directReach(ship) {
  let r = 0;
  for (const w of ship.profile.weapons) {
    if (!ship.weaponOk(w)) continue;
    if (w.type !== 'battery' && w.type !== 'lance' && w.type !== 'bombardment') continue;
    r = Math.max(r, ship.weaponRange ? ship.weaponRange(w) : (w.range || 0));
  }
  return r;
}
/** Vihollisen kontaktiaseiden ulottuvuus seuraavalla liikkeellä
    (nopeus + odotettu All Ahead Full + jalustat). */
function contactThreatRadius(e) {
  const aaf = (e.profile.aafDice || (e.underSynapse && e.rules.aafDiceUnderControl) || e.rules.aafDice || 2) * 3.5;
  return e.speed() + aaf + SIZES.base * 2;
}

/** Pakollinen minimiliike ja käännösmatka (Rulebook s. 43-46): alus ei voi
    pysähtyä, vaan sen on ajettava joka vuoro vähintään puolet nopeudestaan, ja
    risteilijä kääntyy vasta käännösmatkan jälkeen. Simuloi ahneesti seuraavat
    vuorot ilman käskyjä (aja käännösmatka suoraan, käänny enintään
    maxTurnAngle kohti pöydän keskustaa, aja loput minimiliikkeestä) ja
    palauttaa ensimmäisen vuoron jolla alus ajautuu reunan yli (0 = pakotie on).
    Ei kuluta noppaa. */
function escapeTrapStep(ship, at, steps) {
  const sp = ship.speed();
  if (sp <= 0) return 0;
  const minNext = Math.max(1, Math.ceil(sp / 2));
  const td = ship.turnDistance();
  const turn = ship.canTurn() ? ship.maxTurnAngle() * D2R : 0;
  const M = SIZES.base;
  let x = at.x, y = at.y, h = at.heading;
  const out = () => x < M || x > TABLE.w - M || y < M || y > TABLE.h - M;
  for (let k = 1; k <= steps; k++) {
    if (turn > 0 && td <= sp) {
      x += Math.cos(h) * td; y += Math.sin(h) * td;
      if (out()) return k;
      const toC = Math.atan2(TABLE.h / 2 - y, TABLE.w / 2 - x);
      h = norm(h + Math.max(-turn, Math.min(turn, norm(toC - h))));
      const rest = Math.max(0, minNext - td);
      x += Math.cos(h) * rest; y += Math.sin(h) * rest;
    } else {
      x += Math.cos(h) * minNext; y += Math.sin(h) * minNext;
    }
    if (out()) return k;
  }
  return 0;
}

/** edgeSafe (preset v4): sama pakkoliikkeiden simulointi kuin escapeTrapStep, mutta reunamarginaalina EDGE
    (4 cm) — sama raja jolla project() merkitsee suunnitelman pöydältä putoavaksi. escapeTrapStepin 1,6 cm:n
    marginaalilla pakotie saattoi päättyä 2–4 cm:n päähän reunasta, jolloin seuraavalla vuorolla juuri se liike
    oli jo merkitty offTable-suunnitelmaksi ja jäljelle jäi vain ansoja (jäljitys 18.10.2026: Explorer B ja
    Exorcist, neuroverkko). escapeTrapStep pysyy ennallaan, koska range-doktriini (v3) käyttää sitä. */
/* edgeSafe: lisäpuskuri pakkoliikkeiden simulointiin (cm) mallintamattomia häiriöitä vastaan (painovoimakaivot,
   laivuemuodostelma, vaistoliikkeet). Mitattu 18.10. (240 peliä, 1200 p FE): neuroverkon vahingot 0 cm 0,24 /
   4 cm 0,17 / 8 cm 0,14 per peli; heuristiikka 0,05–0,07 kaikilla (kohinaa). */
const EDGE_BUFFER = 6;
/* edgeSafe 'strict' (19.10.2026): täysin turvalliset suunnitelmat porrastetaan näillä lisämarginaaleilla (cm reunasta
   EDGE:n lisäksi); valinta näkee vain suurimman läpäistyn marginaalin suunnitelmat. Keskellä pöytää kaikki läpäisevät. */
const EDGE_STRICT = [12, 20, 30];
function edgeEscapeStep(ship, at, steps, margin) {
  const sp = ship.speed();
  if (sp <= 0) return 0;
  const minNext = Math.max(1, Math.ceil(sp / 2));
  const td = ship.turnDistance();
  const turn = ship.canTurn() ? ship.maxTurnAngle() * D2R : 0;
  const M = margin != null ? margin : EDGE;
  let x = at.x, y = at.y, h = at.heading;
  const out = () => x < M || x > TABLE.w - M || y < M || y > TABLE.h - M;
  for (let k = 1; k <= steps; k++) {
    if (turn > 0 && td <= sp) {
      x += Math.cos(h) * td; y += Math.sin(h) * td;
      if (out()) return k;
      const toC = Math.atan2(TABLE.h / 2 - y, TABLE.w / 2 - x);
      h = norm(h + Math.max(-turn, Math.min(turn, norm(toC - h))));
      const rest = Math.max(0, minNext - td);
      x += Math.cos(h) * rest; y += Math.sin(h) * rest;
    } else {
      x += Math.cos(h) * minNext; y += Math.sin(h) * minNext;
    }
    if (out()) return k;
  }
  return 0;
}

/** range-kytkimen etäisyystermi (luku 2). Korvaa auto-polun lähestymis-
    termin (standoffBand / orkkien heavy gunz -etäisyys). */
function rangeDoctrineScore(g, ship, at, enemies, mode) {
  let sc = 0;
  let closest = 1e9;
  for (const e of enemies) closest = Math.min(closest, Math.hypot(e.x - at.x, e.y - at.y));
  if (mode === 'close') {
    sc -= Math.max(0, closest - 12) * 4;
    if (closest < 15) sc += 10;
    return sc;
  }
  if (mode === 'hold30' || mode === 'hold45') {
    const lo = mode === 'hold30' ? 20 : 30, hi = mode === 'hold30' ? 30 : 45;
    if (closest < lo) sc -= (lo - closest) * 3;
    else if (closest > hi) sc -= (closest - hi) * 2.5;
    return sc;
  }
  /* kite: lähimpään melee-/lyhyen kantaman alukseen oman pisimmän aseen
     kantaman yläpäässä; vetäydy kun se lähestyy; älä mene kontaktiaseiden
     ulottuville; käytä koko pöytää (kiitorata, ei nurkkaan). */
  const reach = directReach(ship) || 60;
  const hi = reach, lo = Math.max(15, reach - 15);
  let dRef = 1e9, danger = 0, ax = 0, ay = 0, nA = 0;
  const unitDanger = new Map();
  for (const e of enemies) {
    const d = Math.max(0.1, Math.hypot(e.x - at.x, e.y - at.y));
    const melee = hasContactWeapons(e);
    const er = directReach(e);
    const short = melee || er <= 30;
    if (short) dRef = Math.min(dRef, d);
    /* Vihollisen ulottuvuus sen seuraavalla vuorolla: kontaktiaseilla liike
       + All Ahead Full, lyhyen kantaman aseilla kantama + liike. */
    const r = melee ? contactThreatRadius(e) : (short && er > 0 ? er + e.speed() : 0);
    if (r && d < r) {
      const k = e.squad ? e.squad.id : e.id;
      unitDanger.set(k, Math.max(unitDanger.get(k) || 0, r - d));
    }
    if (d < hi + 30) { ax += (at.x - e.x) / d; ay += (at.y - e.y) / d; nA++; }
  }
  for (const v of unitDanger.values()) danger += v;
  if (dRef >= 1e9) dRef = closest;
  /* Korjauskierros O3: uhka lasketaan komentoyksiköittäin (laivue kerran,
     lähin jäsen) ja summa rajataan 70 cm:iin. Aiemmin jokainen 8 Vanguardin
     laivueen alus laskettiin erikseen, ja summa (satoja pisteitä) ajoi
     laivaston nurkkaan ja reunan yli — reuna- ja kiitoratatermit hukkuivat. */
  sc -= Math.min(danger, 70) * 2.5;
  if (dRef < lo) sc -= (lo - dRef) * 3.5;
  else if (dRef > hi) sc -= (dRef - hi) * 1.2;
  /* Kääntyminen vie aikaa (45° ja 10 cm suoraan), joten keula käännetään
     poispäin lähestyvästä uhasta jo ennen kuin se on kantamalla. */
  if (nA) sc += Math.cos(norm(at.heading - Math.atan2(ay, ax))) * 8;
  /* Alus ei voi pysähtyä (minimiliike puolet nopeudesta) ja hit-and-run-
     kriittinen voi viedä kääntymisen kokonaan (mitattu: suurin osa kiten
     reunaylityksistä oli suoraan reunaa kohti ajautuvia aluksia), joten
     kitaava alus pitää keulan pitkällä kiitoradalla (≥ 80 cm), pysyy
     ≥ 25 cm reunasta ja välttää aseman josta ahne kääntyminen ei enää
     ehdi pois reunalta (escapeTrapStep, neljä vuoroa eteenpäin). */
  sc -= Math.max(0, 80 - runwayAhead(at)) * 2;
  const edgeK = Math.min(at.x, TABLE.w - at.x, at.y, TABLE.h - at.y);
  if (edgeK < 25) sc -= (25 - edgeK) * 2;
  const trap = escapeTrapStep(ship, at, 4);
  if (trap) sc -= 300 / trap;
  const ex = Math.min(at.x, TABLE.w - at.x), ey = Math.min(at.y, TABLE.h - at.y);
  if (ex < 30 && ey < 30) sc -= (30 - ex) * (30 - ey) * 0.05;
  return sc;
}

/** formation-kytkin (luku 2): tight = jalustakontakti / ≤ 5 cm oman
    capitalin kanssa (turrettimassaus, Rulebook s. 80); loose = ≥ 10 cm väli
    (blast markerit eivät vuoda naapurin kilpiin). */
function formationDoctrineScore(g, ship, at, mode) {
  let sc = 0;
  const own = g.aliveOf(ship.fleet).filter(f => f.id !== ship.id);
  if (mode === 'tight') {
    const anchors = own.filter(f => f.profile.type !== 'Escort');
    const pool = anchors.length ? anchors : own;
    if (!pool.length) return 0;
    let d0 = 1e9;
    for (const f of pool) d0 = Math.min(d0, Math.hypot(f.x - at.x, f.y - at.y));
    sc -= Math.max(0, Math.min(d0, 45) - 5) * 1.6;
    if (d0 < SIZES.base * 2 + 0.6) sc += 6;
  } else if (mode === 'loose') {
    for (const f of own) {
      const d0 = Math.hypot(f.x - at.x, f.y - at.y);
      if (d0 < 10) sc -= (10 - d0) * 3;
    }
  }
  return sc;
}

/** Puolen jäljellä oleva taisteluvoima: elävien alusten pisteet, crippled puolella. */
function fleetStrength(g, fleet) {
  let n = 0;
  for (const s of g.aliveOf(fleet)) n += (s.points || 0) * (s.crippled ? 0.5 : 1);
  return n;
}
/** 4b: hakeeko puoli taistelua (Fleet Engagement)? Kyllä, jos se on VP:ssä
    jäljessä tai tasoissa, tai jos se on vähintään kaksi kertaa vahvempi kuin
    vastustajan jäljellä oleva laivasto (viimeistely). Cruiser Clashissa
    vuororaja ja kello hoitavat tämän, joten siellä ei muuteta mitään. */
function seeksBattle(g, fleet) {
  if (!(g.battle && g.battle.turnLimitIsSafetyOnly) || !g.vp) return false;
  const foe = g.other(fleet);
  if ((g.vp[fleet] || 0) <= (g.vp[foe] || 0)) return true;
  return fleetStrength(g, fleet) >= 2 * fleetStrength(g, foe);
}
/** Tehokas taisteluetäisyys: oma pisin ase ilman yli 30 cm:n siirtoa. */
function engageRange(ship) {
  const r = directReach(ship) || ownReach(ship).reach || 30;
  return Math.max(15, Math.min(30, r - 4));
}

/** Laivaston menetetyt pisteet (tuhotut + irtautuneet) osuutena. */
function fleetLossFraction(g, fleet) {
  const total = g.fleetPoints ? g.fleetPoints[fleet] : 0;
  if (!total) return 0;
  let lost = 0;
  for (const s of g.of(fleet)) if (s.dead || s.hulk) lost += s.points || 0;
  return lost / total;
}

/** Bracen 'aggressive'-kynnys: karkea odotettu vahinko hyökkääjältä. */
function expectedIncomingDamage(g, target, attacker) {
  if (!attacker) return 0;
  const id = String(attacker.id || '');
  if (id.startsWith('blast-')) return 1 / 6;
  if (id.startsWith('fire-')) return 1;
  if (attacker.kind === 'torp') return (attacker.str || 0) * 0.5;
  if (attacker.kind === 'craft') {
    return (attacker.markers || []).filter(mm => CRAFT[mm.craft] && CRAFT[mm.craft].role !== 'fighter').length * 0.7;
  }
  if (attacker.profile && attacker.profile.weapons) {
    let v = Math.max(0, outgoing(attacker, target, null, g) * 0.35 - (target.shields ? target.shields() : 0));
    if (hasContactWeapons(attacker) && dist(attacker, target) < SIZES.base * 2 + 2) v += 1.5;
    return v;
  }
  return 1;
}

/* ===================================================== AI-TURNAUS (handoff/12)
   Haastajien apurit. Eivät kuluta noppaa; käytössä vain kun kytkin poikkeaa 'auto'sta. */

/** Odotetut osumat aseesta kohteeseen (Rulebook s. 60-62: kaari, kantama, gunnery-sarake
    aspektista, ±1 sarake ≤ 15 / > 30 cm, holofield/shadowfield +1; osuma ≥ panssari;
    lanssi 4+; bombardment 4+; heavy kaksinkertainen). Ei kilpiä eikä pelastuksia. */
function expectedHitsVs(g, ship, w, e, at) {
  const pos = at || ship;
  if (!ship.weaponOk(w)) return 0;
  if (w.type !== 'battery' && w.type !== 'lance' && w.type !== 'bombardment') return 0;
  const d = Math.hypot(e.x - pos.x, e.y - pos.y);
  if (d > ship.weaponRange(w)) return 0;
  if (!inArc(w.arc, arcOf(pos, e))) return 0;
  if (w.type === 'lance') return Math.max(0, ship.reduceWeapon(w.str || 0)) * 0.5;
  let fp = w.fp != null ? w.fp : (w.fpDice ? w.fpDice.plus + 3.5 * w.fpDice.n : 0);
  fp = ship.reduceWeapon(Math.round(fp));
  const closing = w.type === 'battery' && (w.lightningArc || !!(ship.rules && ship.rules.batteriesAlwaysClosing));
  const o = closing ? 'closing' : orientation(e, pos);
  const p = e.profile || {};
  const defences = p.type === 'Defence' || (e.movedThisTurn != null && e.movedThisTurn < 5);
  let col = B.baseColumn(o, p.type === 'Escort', defences);
  if (!w.heavy) { if (d <= 15) col -= 1; if (d > 30) col += 1; }
  if (p.defence && !w.lightningArc && (p.defence.kind === 'holofields' ||
      (p.defence.kind === 'shadowfield' && !(e.hasCrit && e.hasCrit('de_shadowfield'))))) col += 1;
  col = Math.max(0, Math.min(4, col));
  const dice = B.gunneryDice(Math.max(0, fp), col);
  const arm = w.type === 'bombardment' ? 4 : armourToward(e, pos);
  return dice * Math.max(0, 7 - arm) / 6 * (w.heavy ? 2 : 1);
}

/** Odotettu voittopistearvo h osumasta kohteeseen (Rulebook s. 123): escort = arvonsa kun
    tuhoutuu, capital = 25 % crippled-rajalla ja loput 75 % tuhossa. shieldF = kuinka suuri osa
    kilvistä imee (painopisteeseen keskitetty tuli riisuu kilvet). lanceShare = lanssiosumien
    osuus (holofield/shadowfield pelastaa lanssit, Fleets s. 303, 342). Lisäksi pieni arvo
    vaarallisen aluksen tulivoiman vähentämisestä. */
function hitValue(e, h, shieldF, lanceShare, threatW) {
  if (h <= 0) return 0;
  let dmg = Math.max(0, h - (e.shields ? e.shields() : 0) * shieldF);
  if (e.orders === 'brace') dmg *= 0.5;                         // 4+ pelastus (RB s. 66)
  const sv = e.specialSave && e.specialSave();
  if (sv && sv.need && lanceShare > 0) dmg *= 1 - lanceShare * (7 - sv.need) / 6;
  const pts = e.points || 0;
  const left = Math.max(0.5, e.hits);
  if (e.profile.type === 'Escort') return pts * Math.min(1, dmg / left);
  let v = 0;
  if (!e.crippled) v += 0.25 * pts * Math.min(1, dmg / Math.max(0.5, left - Math.floor(e.hitsMax / 2)));
  v += 0.75 * pts * Math.pow(Math.min(1, dmg / left), 2);
  const gp = gunPower(e);
  v += (threatW == null ? 0.6 : threatW) * (gp.bat + 1.7 * gp.lance) * Math.min(1, dmg / left);
  return v;
}

/** Aseen arvo kohteessa (targeting 'value'). focus = laivaston painopiste: kilvet riisutaan. */
function weaponTargetValue(g, ship, w, e, focus, threatW) {
  const h = expectedHitsVs(g, ship, w, e);
  return hitValue(e, h, focus ? 0.3 : 0.8, w.type === 'lance' ? 1 : 0, threatW);
}

/** boardCost 'fire' (AI-turnaus kierros 8): boardauksen hinta voittopisteinä = suorien aseiden paras kohdearvo
    nykyisestä asemasta + menetetyn laukaisun karkea arvo (0,35 osumaa per laivue, 0,2 per torpedo, lähimmän
    vihollisen pisteet per vauriopiste, puolikas arvo). Ei kuluta noppaa. */
function boardOpportunity(g, ship, enemies) {
  let v = 0;
  for (const w of ship.profile.weapons) {
    if (w.type !== 'battery' && w.type !== 'lance' && w.type !== 'bombardment') continue;
    let best = 0;
    for (const e of enemies) best = Math.max(best, weaponTargetValue(g, ship, w, e, false));
    v += best;
  }
  let oh = 0;
  for (const w of ship.profile.weapons) {
    if (!ship.weaponOk(w)) continue;
    if (w.type === 'bay' && ship.bayLoaded) oh += expectedDiceValue(w, 'bays', 'baysDice') * 0.35;
    if (w.type === 'torpedo' && ship.torpLoaded) oh += expectedDiceValue(w, 'str', 'strDice') * 0.2;
  }
  if (oh > 0 && enemies.length) {
    let near = enemies[0];
    for (const e of enemies) if (dist(ship, e) < dist(ship, near)) near = e;
    v += oh * (near.points || 0) / Math.max(1, near.hitsMax) * 0.5;
  }
  return v;
}

/** 2D6 ≤ ld (Ld-testi muun kuin lähimmän ampumiseen, Rulebook s. 60). */
function ldPass(ld) {
  return ({ 2: .028, 3: .083, 4: .167, 5: .278, 6: .417, 7: .583, 8: .722, 9: .833, 10: .917 })[Math.max(2, Math.min(10, ld))] || .5;
}

/** Irtautumistestin tehollinen Leadership: sama muuttujalaskenta kuin engine.js
    attemptDisengage (RB s. 56). Ei kuluta noppaa. */
function disengageEffLd(g, alive) {
  const fleet = alive[0].fleet;
  let mod = 0;
  mod += g.blast.filter(b => alive.some(m => dist(m, b) <= SIZES.base + SIZES.blast + 5)).length;
  if ((g.terrain || []).some(t => alive.some(m => g.terrainContains(t, m, 15)))) mod += 3;
  mod -= g.enemiesOf(alive[0]).filter(e => alive.some(m => dist(m, e) <= 15)).length;
  mod -= g.ord.filter(o => o.fleet !== fleet && alive.some(m => dist(m, o) <= 15)).length;
  const ld = alive.length > 1 && g.unitLd ? g.unitLd(alive) : alive[0].ld();
  return Math.min(10, ld + mod);
}

/** RL-koukku disengage: onko irtautuminen realistinen vaihtoehto (kysytäänkö politiikalta)?
    Jäsen crippled, escort-laivue on menettänyt jäsenen tai laivasto on menettänyt ≥ 25 %
    pisteistään. Ehjää alusta voittavassa laivastossa ei kysytä. */
function disengageRelevant(g, alive) {
  if (alive.some(m => m.crippled)) return true;
  const sq = alive[0].squad;
  if (alive[0].profile.type === 'Escort' && sq && sq.members && sq.members.some(m => m.hulk || m.dead)) return true;
  return fleetLossFraction(g, alive[0].fleet) >= 0.25;
}

/** fleetRetreat 'score': kannattaako koko laivaston vetäytyä nyt? Palauttaa true (vetäydy),
    false (taistele) tai null (ei arviota, vanha sääntö). Vetäytyminen antaa vastustajalle
    10 % ehjistä ja (jo laskettuna) 25 % crippled-aluksista sekä kentän hallinnan: 50 %
    jokaisesta pöydällä olevasta hylystä (RB s. 123). */
function retreatByScore(g, fleet) {
  if (!g.vp || (g.battle && g.battle.vp && g.battle.vp !== 'standard')) return null;
  const foe = g.other(fleet);
  const own = g.aliveOf(fleet);
  if (!own.length) return null;
  let cost = 0;
  const exact = docOf(g, fleet).fleetRetreat === 'score3';
  const up = n => Math.ceil(n - 1e-9);
  const doneSq = new Set();
  for (const s of own) {
    if (s.rules && s.rules.necronVP) return null;                  // Fleets s. 402: omat kertoimet
    const pts = s.points || 0;
    if (exact && s.profile.type === 'Escort' && s.squad && s.squad.members.length > 1) {
      /* engine.escortSquadVP: koko laivueen pisteet (zeroVP pois), crippled jos puolet menetetty lähtöhetkellä */
      const sq = s.squad;
      if (doneSq.has(sq)) continue;
      doneSq.add(sq);
      const P = sq.members.reduce((n, m) => n + (m.zeroVP ? 0 : (m.points || 0)), 0);
      const crip = sq.crippledWhenLeft != null ? sq.crippledWhenLeft
        : sq.members.filter(m => m.hulk || (m.dead && !m.disengaged)).length >= Math.ceil((sq.startCount || sq.members.length) / 2);
      cost += up(P * (crip ? 0.25 : 0.10));
      continue;
    }
    if (exact && s.zeroVP) continue;
    if (s.profile.type === 'Escort') cost += pts * (s.squad && s.squad.crippledWhenLeft ? 0.25 : 0.10);
    else if (!s.crippled) cost += Math.ceil(pts * 0.10 - 1e-9);
  }
  for (const s of g.ships) if (s.hulk && !s.dead) cost += Math.ceil((s.points || 0) * 0.5 - 1e-9);
  const margin = (g.vp[fleet] || 0) - ((g.vp[foe] || 0) + cost);
  const loss = fleetLossFraction(g, fleet);
  const agg = docOf(g, fleet).fleetRetreat === 'score2';   // score3 käyttää scoren kynnyksiä
  if (margin > 0) return loss > (agg ? 0.25 : 0.4);
  return loss > (agg ? 0.9 : 0.85);
}

/* AI v2 (T-K-1): brace-päätös. Kynnysvariantit ja älykäs politiikka. */
const BRACE_THRESHOLD = { thr05: 0.5, thr2: 2, thr3: 3 };
const SMART_K = { smart: 1, smart2: 0.5, smart3: 2 };

/** Odotettu vaurio kohteelle koko vihollisen vuoron aikana (kaikki ulottuvilla olevat uhat). */
function incomingThreatTotal(g, target) {
  let t = 0;
  for (const e of g.enemiesOf(target)) {
    if (!e.alive) continue;
    t += expectedIncomingDamage(g, target, e);
  }
  for (const o of g.ord) {
    if (o.fleet === target.fleet) continue;
    if (dist(o, target) < 40) t += expectedIncomingDamage(g, target, o);
  }
  return t;
}

/** Brace jos estetty vahinko (puolet uhasta, 4+ pelastus) ylittää menetetyn oman tulen arvon,
    tai jos uhka cripplaisi / tappaisi aluksen. Laivueessa brace koskee koko laivuetta. */
function smartBrace(g, target, attacker, K) {
  const sv = target.specialSave && target.specialSave();
  if (sv && sv.alwaysBraced) return false;
  const unit = g.unitOf ? g.unitOf(target) : [target];
  let threat = 0, cost = 0, left = 0;
  for (const m of unit) {
    if (!m.alive) continue;
    threat += m === target ? Math.max(incomingThreatTotal(g, m), expectedIncomingDamage(g, m, attacker)) : incomingThreatTotal(g, m);
    let own = 0;
    for (const e of g.enemiesOf(m)) { if (e.alive) own = Math.max(own, outgoing(m, e, null, g) * 0.35); }
    cost += own * 0.5 + (bayCount(m) > 0 && !m.crippled ? 0.7 * Math.min(bayCount(m), 2) * 0.5 : 0);
    left += Math.max(0, m.hits);
  }
  const prevented = 0.5 * threat;
  if (threat >= 0.5 * left && threat >= 1) return true;      // cripplaisi tai tappaisi
  return threat >= 1 && prevented >= K * cost;
}

function expectedDiceValue(spec, fixedKey, diceKey) {
  if (spec[fixedKey] != null) return spec[fixedKey];
  const d = spec[diceKey];
  return d ? d.n * (d.d + 1) / 2 + d.plus : 0;
}

function weaponArcAt(at, target) {
  return arcOf(at, target);
}

function weaponCovers(w, hitArc) {
  return inArc(w.arc, hitArc);
}

/** Heavy gunz -tuliaseman laatu. Palauttaa myös käytössä olevat fyysiset
    F/L/R-kaaret, jotta orkki osaa ajaa AdMech-ryppään keskelle eikä vain
    lähimmän aluksen perään. */
function heavyGunzPosition(g, ship, at, enemies) {
  let value = 0;
  const targets = new Set(), arcs = new Set();
  for (const e of enemies) {
    const d = Math.hypot(e.x - at.x, e.y - at.y);
    if (d > 15) continue;
    if (g && g.terrainBlocksLos({ x: at.x, y: at.y, id: ship.id }, e) &&
        !g.sameAsteroid({ x: at.x, y: at.y }, e)) continue;
    const hitArc = weaponArcAt(at, e);
    for (const w of ship.profile.weapons) {
      if (!w.heavy || !ship.weaponOk(w) || d > ship.weaponRange(w) || !weaponCovers(w, hitArc)) continue;
      const fp = expectedDiceValue(w, 'fp', 'fpDice');
      value += fp;
      targets.add(e.id);
      arcs.add(w.arc === 'F' ? 'F' : w.arc);
    }
  }
  return { value, targets: targets.size, arcs: arcs.size };
}

function hasHeavyGunz(ship) {
  return ship.profile.weapons.some(w => w.heavy && ship.weaponOk(w));
}

function ordnanceOpportunity(ship) {
  let value = 0;
  for (const w of ship.profile.weapons) {
    if (!ship.weaponOk(w)) continue;
    if (w.type === 'bay' && ship.bayLoaded) value += expectedDiceValue(w, 'bays', 'baysDice') * 2.4;
    if (w.type === 'torpedo' && ship.torpLoaded) value += expectedDiceValue(w, 'str', 'strDice') * 0.75;
  }
  return value;
}

function boardingModifier(own, other) {
  if (other <= 0) return 4;
  const ratio = own / other;
  if (ratio >= 4) return 4;
  if (ratio >= 3) return 3;
  if (ratio >= 2) return 2;
  return own > other ? 1 : 0;
}

/** Boarding-yrityksen odotusarvo pisteinä (KALIBROINTI_2a K3). Sama kaava
    kuin moottorin boardingAction: g.boardingSetup antaa arvot ja modifierit
    (tyranidin ×2, Mark of Khorne, Kor'vattran puolitus, turretit, blast
    markerit, crippled, erikoiskäskyt, faktiobonukset, DE:n ensimmäinen
    kierros, keskikäytävä), g.boardingDieDist nopat (tyranidi 2D6 korkein) ja
    g.boardingRerollWanted AdMech-kohteen uusinnan (Fleets s. 118). Tulos:
    voittaja vahingoittaa häviäjää erotuksen verran, kriittiset taulukon
    5+/5+ … Auto/None mukaan (Rulebook s. 90; escortille kriittinen = tuho,
    s. 91), puolustajan holofield/shadowfield voi väistää koko yrityksen
    (Fleets s. 303). Vahinko arvotetaan aluksen pisteinä per vauriopiste.
    Tasapeli (takertuminen) = 0. Hyökkääjä on oletuksena erikoiskäskyllä
    (Burn Retros kontaktissa pysymiseen), joten puolustaja saa +1. aBlast:
    hyökkääjä saa blast markerin kylkeensä ennen julistusta (sporepilvi,
    Fleets s. 422; ks. boardingPlanState). Ei kuluta noppaa. Palauttaa
    { ev, pWin, pLose } tai null jos moottori ei tarjoa laskentaa. */
function boardingExpectation(g, ship, target, aOrders, aBlast) {
  if (!g.boardingSetup || !g.boardingDieDist) return null;
  const S = g.boardingSetup(ship, target, false, { aOrders: aOrders !== false, aBlast: !!aBlast });
  const pa = g.boardingDieDist(ship), pb = g.boardingDieDist(target);
  const reroll = !!target.rules.boardingRerollWhenTargeted && !!g.boardingRerollWanted;
  const diffs = new Map();
  const add = (d, p) => diffs.set(d, (diffs.get(d) || 0) + p);
  for (let da = 1; da <= 6; da++) {
    if (!pa[da]) continue;
    for (let db = 1; db <= 6; db++) {
      if (!pb[db]) continue;
      const p = pa[da] * pb[db];
      const ra = da + S.A, rb = db + S.Bm;
      if (reroll && g.boardingRerollWanted(ship, da, ra, rb)) {
        for (let d2 = 1; d2 <= 6; d2++) if (pa[d2]) add(d2 + S.A - rb, p * pa[d2]);
      } else add(ra - rb, p);
    }
  }
  const perHp = (s) => (s.points || 0) / Math.max(1, s.hitsMax);
  const critCost = (s, hpLeft) => (s.profile.type === 'Escort' ? hpLeft : Math.min(1, hpLeft)) * perHp(s);
  let ev = 0, pWin = 0, pLose = 0;
  for (const [d, p] of diffs) {
    if (d === 0) continue;
    const res = B.boardingResult(Math.abs(d));
    const winner = d > 0 ? ship : target, loser = d > 0 ? target : ship;
    const hp = Math.max(0, loser.hits);
    const dmg = Math.min(Math.abs(d), hp);
    const pCritLoser = dmg >= hp ? 0 : (res.win === 0 ? 1 : (7 - res.win) / 6);
    const pCritWinner = res.lose <= 6 ? (7 - res.lose) / 6 : 0;
    const loserCost = dmg * perHp(loser) + pCritLoser * critCost(loser, hp - dmg);
    const winnerCost = pCritWinner * critCost(winner, Math.max(0, winner.hits));
    ev += p * (d > 0 ? 1 : -1) * (loserCost - winnerCost);
    if (d > 0) pWin += p; else pLose += p;
  }
  const sv = target.specialSave && target.specialSave();
  if (sv && sv.coversBoarding) {
    const go = (sv.need - 1) / 6;                    // väistö sv.need+ (holofield 2+)
    ev *= go; pWin *= go; pLose *= go;
  }
  return { ev, pWin, pLose };
}

/** P1 (tarkastus K3): moottorin tila boardingin ratkaisussa, kun alus jää
    kontaktiin tällä liikkeellä (plan.dist 0).
    (1) Hyökkääjän erikoiskäsky (Rulebook s. 90 "Enemy ship is on special
    orders", puolustajalle +1). Itse päättävä alus ottaa Burn Retrosin, ellei
    se ole estetty (lukittu Brace, laivaston epäonnistunut Command check,
    DE:n noBurnRetros); silloin voimassa on aluksen nykyinen käsky. Pakotetulla
    käskyllä (laivueen seuraaja, vaisto) voimassa on annettu käsky TAI jo
    voimassa oleva käsky: laivueen seuraajan forceOrder on null, kun laivueen
    käsky on Brace (moveUnit), mutta Brace on erikoiskäsky (Rulebook s. 47) ja
    moottori antaa siitä puolustajalle +1. Lukittu alus pitää Bracensa
    (tryOrder ohittaa sen).
    (2) Sporepilvi (Fleets s. 422): alus joka ei voi jäädä paikalleen
    (g.canStayPut: minimiliike > 0) liikkuu kontaktissa ja pysähtyy
    sporealuksen kylkeen, jolloin moottori asettaa sen kylkeen blast markerin
    (executeMoveSteps) ja puolustaja saa +1.
    Epäonnistunut Command check (Burn Retros) ei ole ennustettavissa: silloin
    sporekohde antaa saman +1:n blast markerista käskyn sijaan, ja muu kohde
    jää ilman sitä (ennuste varovainen). Ei noppia. */
function boardingPlanState(g, ship, forced, forceOrder) {
  const locked = !!(ship.ordersLocked && ship.ordersLocked());
  const brDenied = locked || !!(g.orderFailed && g.orderFailed[ship.fleet]) || !!ship.rules.noBurnRetros;
  const order = locked ? (ship.orders || null)
    : forced ? (forceOrder || ship.orders || null)
    : (brDenied ? (ship.orders || null) : 'br');
  const staysPut = g.canStayPut ? g.canStayPut(ship, order) : order === 'br';
  const aBlast = !staysPut && g.enemiesOf(ship).some(e => e.alive && e.rules.spores &&
    e.sporeCysts && e.sporeCysts() > 0 && dist(e, ship) < SIZES.base * 2 + 0.6);
  return { aOrders: !!order, aBlast };
}

/** Boarding on sitova valinta: boardTarget estää sekä ampumisen että launchin.
    Siksi verrataan arvioitua boarding-vauriota menetettyyn tuli- ja ordnance-
    tilaisuuteen eikä käytetä pelkkää "orkit ovat hyviä boardingissa" -ehtoa. */
function orkBoardingChoice(g, ship, target) {
  const mine = ship.hits;
  const his = target.hits + target.turrets();
  let edge = boardingModifier(mine, his) - boardingModifier(his, mine) + 1; // Orkit +1
  if (target.crippled) edge += 2;
  if (target.orders) edge += 1;
  if (g.blastContactRaw && g.blastContactRaw(target) > 0) edge += 1;
  if (ship.crippled) edge -= 2;

  const expectedDamage = Math.max(0.35, 1.15 + edge * 0.8);
  let utility = expectedDamage * 3;
  if (target.shields() > 0) utility += 1.5; // boarding ohittaa kilvet
  if (target.crippled) utility += 4;
  if (target.hits <= expectedDamage + 1) utility += 9;
  if (target.profile.weapons.some(w => w.type === 'bay')) utility += 1.5;

  const guns = outgoing(ship, target, null, g) * 0.38;
  const ordnance = ordnanceOpportunity(ship);
  const grappleRisk = Math.max(0, his - mine) * 0.7 + (ship.crippled ? 4 : 0);
  const opportunity = guns + ordnance + grappleRisk;
  const crippledPriority = target.crippled && !ship.crippled && mine >= his * 0.7;
  return { take: crippledPriority || utility >= opportunity + 2.5, utility, opportunity };
}

function nd6PassProbability(n, limit) {
  let ok = 0, all = Math.pow(6, n);
  const walk = (left, sum) => {
    if (!left) { if (sum <= limit) ok++; return; }
    for (let d = 1; d <= 6; d++) walk(left - 1, sum + d);
  };
  walk(n, 0);
  return ok / all;
}

function armourToward(target, attacker) {
  const arc = arcOf(target, attacker);
  return arc === 'F' ? target.profile.armour.front :
    arc === 'A' ? target.profile.armour.rear : target.profile.armour.side;
}

/** Rammaus puolittaa AAF:n vuoksi gunzit ja altistaa vastaiskulle. Tavallinen
    kroozer rammaa vain selvänä viimeistelynä; Brute Ram Ship saa käyttää sille
    maksettua erikoisroolia myös pienemmällä marginaalilla. */
function orkRamChoice(g, ship, target) {
  const dice = g.ramLeadershipDice ? g.ramLeadershipDice(ship, target) : 2;
  const pass = nd6PassProbability(dice, ship.ld());
  const attackDice = ship.profile.ramDice || ship.hitsMax;
  const arm = armourToward(target, ship);
  const expectedHits = pass * attackDice * Math.max(0, 7 - arm) / 6;
  const headOn = arcOf(target, ship) === 'F';
  const counterDice = headOn ? target.hitsMax : Math.floor(target.hitsMax / 2);
  const counterHits = pass * counterDice * Math.max(0, 7 - ship.profile.armour.front) / 6;
  const lostGunnery = outgoing(ship, target, null, g) * 0.22;
  const finisher = target.crippled || target.hits <= expectedHits + 1;
  const brute = !!ship.profile.ramDice;
  const readyCarrier = ship.bayLoaded && ship.profile.weapons.some(w => w.type === 'bay' && ship.weaponOk(w));

  let utility = expectedHits * 3.2 - counterHits * 2.2 - lostGunnery;
  if (finisher) utility += 7;
  if (target.profile.weapons.some(w => w.type === 'bay' || w.type === 'nova')) utility += 1.5;
  if (brute) utility += 3.5;
  if (readyCarrier && !finisher) utility -= 4;
  const take = pass >= (brute ? 0.45 : 0.55) && utility >= (brute ? 1 : 4.5) &&
    (brute || finisher || target.hits <= 3);
  return { take, utility, expectedHits, counterHits, pass };
}

function orkCraftStrikeScore(g, ship, target) {
  const d = dist(ship, target);
  let score = 16 - d * 0.08;
  score += Math.max(-8, (4 - target.turrets()) * 3.4);
  score += (target.hitsMax - target.hits) * 1.1;
  if (target.crippled) score += 5;
  if (target.shields() <= 0) score += 2;
  if (target.profile.weapons.some(w => w.type === 'bay' || w.type === 'nova')) score += 2;
  return score;
}

/** Arvioi mille omalle alukselle suora torpedolinja on vaarallisin. */
function torpedoThreatTarget(g, marker) {
  let best = null;
  for (const s of g.aliveOf(g.other(marker.fleet))) {
    const dx = s.x - marker.x, dy = s.y - marker.y;
    const along = dx * Math.cos(marker.heading) + dy * Math.sin(marker.heading);
    const lateral = Math.abs(-dx * Math.sin(marker.heading) + dy * Math.cos(marker.heading));
    if (along <= 0 || lateral > SIZES.base + 7) continue;
    const eta = along / Math.max(1, marker.speed || 30);
    if (eta > 2.5) continue;
    const severity = Math.max(1, marker.str - s.turrets() * 0.5) * (3.1 - eta);
    if (!best || severity > best.score) best = { ship: s, score: severity, eta };
  }
  return best;
}

/** Orkkikantoalus käyttää Fighta-Bommat torjuntaan, jos pöydällä on jo omaa
    laivastoa uhkaava AdMech-pommi- tai torpedoaalto ja siihen ehditään.
    Muulloin se iskee vähäturrettisimpaan kannattavaan laivakohteeseen. */
function incomingOrdnanceThreat(g, carrier) {
  let best = null;
  for (const marker of g.ord.filter(o => o.fleet !== carrier.fleet)) {
    let target = null, score = 0, eta = 99;
    if (marker.kind === 'craft') {
      target = g.ships.find(s => s.id === marker.targetId && s.fleet === carrier.fleet && s.alive) ||
        g.aliveOf(carrier.fleet).slice().sort((a, b) => dist(marker, a) - dist(marker, b))[0];
      if (!target) continue;
      eta = dist(marker, target) / Math.max(1, marker.speed || 20);
      const payload = marker.markers.reduce((n, mm) => {
        const role = CRAFT[mm.craft] && CRAFT[mm.craft].role;
        return n + (role === 'bomber' ? 3.6 : role === 'assault' ? 2.7 : role === 'both' ? 3 : 0.5);
      }, 0);
      score = Math.max(0, payload - target.turrets() * 0.7) * Math.max(0.65, 3 - eta);
    } else if (marker.kind === 'torp') {
      const threat = torpedoThreatTarget(g, marker);
      if (!threat) continue;
      target = threat.ship; score = threat.score; eta = threat.eta;
    }
    const interceptDistance = dist(carrier, marker);
    if (interceptDistance > 75 || eta > 2.5) continue;
    score -= interceptDistance * 0.045;
    if (target.hits <= target.hitsMax / 2) score += 2;
    if (!best || score > best.score) best = { marker, target, score, eta };
  }
  return best;
}

/** Kuinka pitkälle alus voi ajaa nykyistä kurssiaan ennen pöydän reunaa. */
/** Doktriiniton varakaista attack craftille.
    Faktiolla ei (vielä) ole omaa laukaisulogiikkaa, joten kone valitaan
    ALUKSEN OMAN hangaarin listalta eikä kovakoodatusta nimestä. Ilman tätä
    jokainen uusi faktio putosi ork-haaraan ja laukaisi Fighta-Bommia
    riippumatta siitä mitä sen hangaarissa oikeasti on. */
/** Onko oma laivasto ordnance-tulvan alla? Palauttaa uhatuimman aluksen ja
    sitä vastaan tulevien laivueiden määrän. */
function ordnanceFlood(g, ship) {
  const incoming = g.ord.filter(o => o.fleet !== ship.fleet && o.kind === 'craft');
  if (!incoming.length) return null;
  let best = null;
  for (const own of g.aliveOf(ship.fleet)) {
    let n = 0;
    for (const o of incoming) {
      const eta = dist(o, own) / Math.max(1, o.speed || 20);
      if (eta <= 2.2) n += o.markers.length;
    }
    const defence = own.turrets() + g.capMarkersFor(own);
    const pressure = n - defence;
    if (n > 0 && (!best || pressure > best.pressure)) best = { ship: own, markers: n, pressure };
  }
  return best && best.pressure > 0 ? best : null;
}

/** RL-KOUKKU: hyökkäyskoneiden kohde ehdokkaista (sama ehdokasjoukko kuin heuristiikalla);
    opettajan nimiö = tgt. Tehtävä (isku/CAP/torjunta) ja konevalikoima jäävät heuristiikalle. */
function hookCraftTarget(g, ship, w, cands, tgt) {
  if (!AI.hooks || !AI.hooks.craft || !cands || cands.length < 2) return tgt;
  const r = AI.hooks.craft(g, ship, w, cands, tgt);
  return (r && cands.includes(r)) ? r : tgt;
}

/* RL-KOUKKU craftMix (vaihe 2b, 18.10.2026): laukaisun tehtävä ja kokoonpano. Ehdokkaat ovat
   kokonaisia laukaisusuunnitelmia samassa muodossa kuin opettajan suunnitelma (yleinen polku
   { mix, target, mission, host?, intercept? }, doktriinipolku { waves }); opettajan suunnitelma on
   ehdokas 0. Vaihtoehdot rakennetaan ilman koukkuja (eivät kirjaa päätöksiä eivätkä kuluta noppaa),
   ja iskun kohde on opettajan (koukun 'craft' valitsema) kohde. Kysytään, kun vaihtoehtoja on ≥ 2. */
function withoutHooks(fn) {
  const h = AI.hooks;
  AI.hooks = null;
  try { return fn(); } finally { AI.hooks = h; }
}
function craftPlanKey(p) {
  const ws = p.waves || [p];
  return ws.map(w => (w.mission || 'strike') + ':' + w.mix.slice().sort().join('+') + ':' + (w.target ? w.target.id : '') + ':' +
    (w.host ? w.host.id : '') + ':' + (w.intercept ? w.intercept.id : '')).join('|');
}
function craftPlanSet(teacher) {
  const out = [teacher];
  const keys = [craftPlanKey(teacher)];
  return {
    out,
    add(p) {
      if (!p || (p.waves && !p.waves.length)) return;
      const k = craftPlanKey(p);
      if (!keys.includes(k)) { keys.push(k); out.push(p); }
    },
  };
}
/** Yleisen polun vaihtoehdot: isku (pommittajat / rynnäkköveneet), isku saattajineen, CAP
    uhatuimmalle omalle (tai itselle) ja torjunta lähintä uhkaavaa ordnancea vastaan. */
function genericCraftAlternatives(g, ship, w, enemies, teacher) {
  const pool = [];
  for (const bw of ship.profile.weapons) {
    if (bw.type !== 'bay' || !ship.weaponOk(bw)) continue;
    for (const c of (bw.craft || [])) if (!pool.includes(c)) pool.push(c);
  }
  const S = craftPlanSet(teacher);
  if (!pool.length) return S.out;
  const strike = pool.find(k => roleOfCraft(k) === 'bomber') || pool.find(k => roleOfCraft(k) === 'assault') ||
    pool.find(k => roleOfCraft(k) === 'both');
  const assault = pool.find(k => roleOfCraft(k) === 'assault');
  const fighter = pool.find(k => roleOfCraft(k) === 'fighter') || pool.find(k => roleOfCraft(k) === 'both');
  const cands = enemies.filter(e => dist(ship, e) < 80);
  const T = (teacher.mission !== 'cap' && teacher.mission !== 'intercept') ? teacher.target
    : (cands.slice().sort((a, b) => docTargetScore(g, ship, b) - docTargetScore(g, ship, a))[0] || null);
  if (T && strike) S.add({ mix: [strike, strike], target: T, mission: 'generic-strike' });
  if (T && assault && assault !== strike) S.add({ mix: [assault, assault], target: T, mission: 'generic-strike' });
  if (T && strike && fighter && strike !== fighter) S.add({ mix: [fighter, strike], target: T, mission: 'generic-strike' });
  if (fighter) {
    const flood = ordnanceFlood(g, ship);
    const host = flood ? flood.ship : ship;
    S.add({ mix: [fighter, fighter], target: host, host, mission: 'cap' });
    const th = incomingOrdnanceThreat(g, ship);
    if (th) S.add({ mix: [fighter, fighter], target: th.target, intercept: th.marker, mission: 'intercept' });
  }
  return S.out;
}
/** Doktriinipolun vaihtoehdot: sama laukaisu doktriinin tiloilla cap / intercept / strike
    (+ mines, jos laivaston doktriini on mines). Iskujen kohde = opettajan iskun kohde. */
function doctrineCraftAlternatives(g, ship, n, enemies, d, teacher) {
  const S = craftPlanSet(teacher);
  const tw = teacher.waves.find(w => (w.mission === 'strike' || w.mission === 'mine') && w.target);
  const T = tw ? tw.target : null;
  const modes = ['cap', 'intercept', 'strike'];
  if (d.craft === 'mines') modes.push('mines');
  for (const m of modes) {
    const p = doctrineCraftPlan(g, ship, n, enemies, Object.assign({}, d, { craft: m, fighterShare: null }));
    if (p && T) for (const wv of p.waves) if ((wv.mission === 'strike' || wv.mission === 'mine') && wv.target) wv.target = T;
    S.add(p);
  }
  return S.out;
}
function hookCraftMix(g, ship, teacher, alts, info) {
  if (!alts || alts.length < 2) return teacher;
  const r = AI.hooks.craftMix(g, ship, alts, info);
  return (r && alts.includes(r)) ? r : teacher;
}

function genericCraftPlan(g, ship, w, cands, poorChoice) {
  /* HUOM: ordnancePhase kutsuu craftPlania SYNTEETTISELLÄ ase-oliolla
     { type:'bay', bays: n } jolla ei ole craft-listaa. Siksi konevalikoima
     on luettava aluksen omista hangaareista. Tämä oli syy siihen, ettei
     yksikään ei-admech/ork-faktio laukaissut koskaan mitään. */
  let pool = (w && Array.isArray(w.craft) && w.craft.length) ? w.craft.slice() : [];
  if (!pool.length) {
    pool = [];
    for (const bw of ship.profile.weapons) {
      if (bw.type !== 'bay' || !ship.weaponOk(bw)) continue;
      for (const c of (bw.craft || [])) if (!pool.includes(c)) pool.push(c);
    }
  }
  if (!pool.length || !cands.length) return null;
  let target = cands.slice().sort((a, b) => docTargetScore(g, ship, b) - docTargetScore(g, ship, a))[0];
  if (poorChoice) target = g.dice.pick(cands);
  target = hookCraftTarget(g, ship, w, cands, target);
  const roleOf = k => (CRAFT[k] && CRAFT[k].role) || 'fighter';
  const enemyCraft = g.ord.some(o => o.fleet !== ship.fleet && o.kind === 'craft');
  const strike = pool.find(k => ['bomber', 'assault', 'both'].includes(roleOf(k)));
  const fighter = pool.find(k => ['fighter', 'both'].includes(roleOf(k)));
  /* Combat Air Patrol. Rulebook s. 81-82 tekee tästä sääntökirjan varsinaisen
     vastauksen suureen aaltoon: CAP tuhoaa hyökkääviä laivueita 1:1, kun
     turretit pudottavat vain murto-osan. Lähetetään suojaan jos oma
     puolustus ei riitä ja hangaarissa on hävittäjiä. */
  const bays = (w && w.bays) || 1;
  const flood = ordnanceFlood(g, ship);
  /* CAP vain kun hyökkäys ei kannata: tulvan pitää ylittää sekä oma
     puolustus että se mitä sama kapasiteetti tuottaisi iskuna. Muuten
     kantoalus tekee sitä mihin se on rakennettu. */
  if (flood && fighter && !poorChoice && flood.pressure >= Math.max(3, bays)) {
    return { mix: [fighter, fighter], target: flood.ship, host: flood.ship, mission: 'cap' };
  }
  /* Iskuaalto: rynnäkköveneet ovat hit-and-run -konetta ja pommittajat
     vauriokonetta. Hävittäjä mukaan vain jos vihollisella on omaa ordnancea
     torjuttavana — muuten jokainen hävittäjäpaikka on hukattu isku. */
  const a = (enemyCraft && fighter) ? fighter : (strike || pool[0]);
  const b = strike || fighter || pool[0];
  return { mix: [a, b], target, mission: 'generic-strike' };
}

/** Oman aluksen pisin toimiva kantama (ordnance lasketaan rajattomaksi). */
function ownReach(ship) {
  let r = 0, hasOrdnance = false;
  for (const w of ship.profile.weapons) {
    if (!ship.weaponOk(w)) continue;
    if (w.type === 'bay') { hasOrdnance = true; continue; }
    if (w.type === 'torpedo') { r = Math.max(r, (w.speed || 30) * 2); continue; }
    if (w.type === 'contact') continue;
    r = Math.max(r, ship.weaponRange ? ship.weaponRange(w) : (w.range || 0));
  }
  return { reach: r, hasOrdnance };
}

/** Vihollisen pisin toimiva kantama + sen nopein liike. */
function threatReach(enemies) {
  let r = 0, sp = 0;
  for (const e of enemies) {
    sp = Math.max(sp, e.speed());
    for (const w of e.profile.weapons) {
      if (!e.weaponOk(w)) continue;
      if (w.type === 'bay') continue;                 // ordnance hoidetaan erikseen
      if (w.type === 'torpedo') { r = Math.max(r, w.speed || 30); continue; }
      if (w.type === 'contact') continue;
      r = Math.max(r, e.weaponRange ? e.weaponRange(w) : (w.range || 0));
    }
  }
  return { reach: r, speed: sp };
}

/** Tavoite-etäisyys. null = ei kitingiä, lähesty normaalisti. */
function standoffBand(g, ship, enemies) {
  const mine = ownReach(ship);
  if (!mine.reach) return null;                        // pelkkä ordnance tai kontakti
  const foe = threatReach(enemies);
  const safe = foe.reach + foe.speed * 0.35;           // heidän ulottuvuutensa + osa liikettä
  if (safe >= mine.reach - 4) return null;             // ei tilaa kitata
  return Math.max(10, Math.min(mine.reach - 4, safe + 5));
}

function runwayAhead(at) {
  const cx = Math.cos(at.heading), cy = Math.sin(at.heading);
  let best = 200;
  if (cx > 1e-6) best = Math.min(best, (TABLE.w - at.x) / cx);
  else if (cx < -1e-6) best = Math.min(best, (0 - at.x) / cx);
  if (cy > 1e-6) best = Math.min(best, (TABLE.h - at.y) / cy);
  else if (cy < -1e-6) best = Math.min(best, (0 - at.y) / cy);
  return Math.max(0, best);
}

/** simuloi manööverin lopputilanne samalla logiikalla kuin moottori.
    burn: Burn Retros kääntyy heti ilman edeltävää matkaa (Rulebook s. 46;
    moottorissa needBefore = 0). Ilman tätä projektio ei koskaan nähnyt
    paikallaan kääntymistä, joka on reunalla ainoa pakotie (A2-L30). */
/** Rokin All Ahead Full -liuku manööverissä (Fleets s. 393): { dir, len } tai null. */
function slideOf(m) { return m && m.slide != null ? { dir: m.slide, len: m.slideLen || 7 } : null; }

function project(ship, turnsDeg, distance, absolute, burn, slide) {
  /* Vapaa käännös: suunta asetetaan suoraan eikä kaarretta ajeta. */
  if (absolute != null) {
    const x2 = ship.x + Math.cos(absolute) * distance;
    const y2 = ship.y + Math.sin(absolute) * distance;
    return { x: x2, y: y2, heading: absolute,
             offTable: x2 < EDGE || x2 > TABLE.w - EDGE || y2 < EDGE || y2 > TABLE.h - EDGE };
  }
  let x = ship.x, y = ship.y, h = ship.heading;
  let remaining = distance;
  const need = burn ? 0 : ship.turnDistance();
  let offTable = false;
  const check = () => {
    if (x < EDGE || x > TABLE.w - EDGE || y < EDGE || y > TABLE.h - EDGE) offTable = true;
  };
  for (const t of turnsDeg) {
    const seg = Math.min(need, remaining);
    x += Math.cos(h) * seg; y += Math.sin(h) * seg; remaining -= seg;
    check();
    if (seg < need - 0.01) break;
    h = norm(h + t * D2R);
  }
  x += Math.cos(h) * remaining; y += Math.sin(h) * remaining;
  check();
  /* Rok (Fleets s. 393): liuku suoran liikkeen jälkeen; vähintään 10 cm muuhun suuntaan → uusi kulkusuunta. */
  if (slide && slide.len > 0) {
    x += Math.cos(slide.dir) * slide.len; y += Math.sin(slide.dir) * slide.len;
    check();
    if (slide.len >= 10 && Math.abs(norm(slide.dir - h)) > 0.01) h = slide.dir;
  }
  return { x, y, heading: h, offTable };
}

/** kaikki lailliset manööverit tälle alukselle */
function maneuvers(g, ship) {
  /* ELDAR. Vapaa käännös mihin tahansa suuntaan, ja nopeus riippuu
     VALITUSTA suunnasta suhteessa aurinkoreunaan (Fleets s. 302).
     Yleinen manöövereiden generointi laskee matkan nykyisestä suunnasta,
     joten se ei voi koskaan löytää sitä että kyljittäin aurinkoon
     kääntyminen kolminkertaistaa nopeuden — ja ilman tätä koko Eldar-
     laivasto liikkuu hitaimmalla nopeudellaan. */
  if (ship.profile.freeTurn && ship.profile.speeds) {
    const out = [];
    const sun = ship.sunBearing();
    /* Lock On: "Eldar ships cannot turn for BOTH their movement phases"
       (Fleets s. 302-303). Lukittu alus (toinen liike) liikkuu vain nykyiseen
       suuntaansa; Lock On -vaihtoehto on tarjolla vain nykyiselle suunnalle.
       Toisessa liikkeessä (g.secondMove) käskyjä ei anneta. */
    const locked = ship.orders === 'lock';
    const ordersAllowed = !(g && g.secondMove) && !locked;
    if (!locked) {
      for (let k = 0; k < 24; k++) {
        const h = norm(-Math.PI + k * (Math.PI * 2 / 24));
        const rel = Math.abs(norm(sun - h)) * (180 / Math.PI);
        const idx = rel <= 45 ? 0 : (rel >= 135 ? 1 : 2);
        const sp = Math.max(0, ship.profile.speeds[idx] - (ship.crippled ? 5 : 0));
        const delta = norm(h - ship.heading);
        for (const frac of [1, 0.6, 0.25, 0]) {
          out.push({ turns: delta === 0 ? [] : [delta * (180 / Math.PI)], dist: Math.round(sp * frac),
                     order: null, wf: 1.0, absolute: h });
        }
      }
    }
    const spNow = ship.speed();
    for (const frac of [1, 0.6, 0.25, 0]) {
      if (locked) out.push({ turns: [], dist: Math.round(spNow * frac), order: null, wf: 1.0, absolute: ship.heading });
      else if (ordersAllowed) out.push({ turns: [], dist: Math.round(spNow * frac), order: 'lock', wf: (g && docOf(g, ship.fleet).lockBias === 'high') ? 2.0 : 1.6, absolute: ship.heading });
    }
    return out;
  }

  const speed = ship.speed();
  const lockWf = (g && docOf(g, ship.fleet).lockBias === 'high') ? 2.0 : 1.6;   // AI-turnaus kierros 7
  /* E5: DE-cruisereilla ei minimiliikettä (Fleets s. 342). */
  const half = (ship.rules && ship.rules.noMinMove && ship.profile.type !== 'Escort') ? 0 : Math.ceil(speed / 2);
  const canTurn = ship.canTurn();
  const maxT = ship.maxTurnAngle();
  const out = [];
  /* Rok, hulkit, karavaanit, Warsphere: tasan 10 cm (Fleets s. 390, 393). */
  const dists = ship.profile.fixedMove ? [speed] : speed <= 0 ? [0] : (half === 0 ? [0, Math.round(speed / 3), Math.round(speed * 2 / 3), speed]
    : [half, Math.round((half + speed) / 2), speed]);

  const angles = canTurn ? [0, maxT, -maxT, maxT / 2, -maxT / 2] : [0];

  // Ei käskyä saa tehdä yhden käännöksen. Lock On estää kaikki käännökset.
  // Lock On uusii ohilaukaukset: käytännössä ~1,6× osumat
  for (const d of dists) {
    for (const a of angles) {
      out.push({ turns: a === 0 ? [] : [a], dist: d, order: null, wf: 1.0 });
      if (a === 0) out.push({ turns: [], dist: d, order: 'lock', wf: lockWf });
    }
  }
  // Come to New Heading — kaksi käännöstä, aseet puolella
  if (canTurn && speed >= 20 && !ship.profile.noCnh) {
    for (const a of [maxT, -maxT]) {
      out.push({ turns: [a, a], dist: speed, order: 'cnh', wf: 0.5 });
      out.push({ turns: [a, -a], dist: speed, order: 'cnh', wf: 0.5 });
    }
  }
  // All Ahead Full — ei käännöksiä, pitkä matka, aseet puolella.
  // Necron inertialess drive: +D6 × 10 cm (Fleets s. 402); ei lainkaan, jos
  // Inertialess Drive Damaged -kriittinen (s. 401).
  /* Kynsien otteessa liikkumaton alus (speed 0, Fleets s. 420) ei hyödy
     AAF:stä: moottori pitää sen paikallaan. */
  const gripStuck = !!(g && g.clawGripCount && g.gripMobility(ship) === 'stuck');
  if (!ship.hasCrit('nc_drive') && !ship.hasCrit('de_leech') && !gripStuck && !ship.profile.noAaf) {   // leech: ei AAF:ää (Fleets s. 347)
    if (ship.profile.aafSlide) {
      /* Rok (Fleets s. 393): suora 10 cm + 2D6 cm (odotus 7) mihin suuntaan tahansa — kahdeksan suuntaa. */
      for (const rel of [0, 45, -45, 90, -90, 135, -135, 180]) {
        out.push({ turns: [], dist: speed, order: 'aaf', wf: 0.5, aaf: true, slide: norm(ship.heading + rel * D2R), slideLen: 7 });
      }
    } else {
      /* Tyranidit: synapsin alla +4D6, vaistolla +2D6 (Fleets s. 416, A1-L14). */
      const extra = ship.rules.inertialessDrive ? 35 : (ship.profile.aafDice ||
        (ship.underSynapse && ship.rules.aafDiceUnderControl) || ship.rules.aafDice) * 3.5;
      out.push({ turns: [], dist: speed + extra, order: 'aaf', wf: 0.5, aaf: true });
    }
  }
  // Burn Retros — hidas, saa kääntyä heti, aseet puolella (ei Dark Eldarilla, Fleets s. 342)
  if (canTurn && !(ship.rules && ship.rules.noBurnRetros) && !ship.profile.noBr) {
    for (const a of [0, maxT, -maxT]) {
      out.push({ turns: a === 0 ? [] : [a], dist: 0, order: 'br', wf: 0.5, burn: true });
      out.push({ turns: a === 0 ? [] : [a], dist: Math.floor(speed / 2), order: 'br', wf: 0.5, burn: true });
    }
  }
  return out;
}

/** Kuinka paljon vuokaavion tulos poikkeaa tekoälyn omasta suunnitelmasta
    (synapsikohteen arvo). Vertaa liikkeiden loppupisteitä suoraviivaisesti,
    lisää käskyeron ja pakkoboardingin. Vaiston ehto 6 (vain Reload Ordnance,
    liike vapaa) ei poikkea. */
function synapseDeviation(g, u) {
  const ref = u.ref, ib = u.ib;
  u.harm = 0;
  if (!ref || !ib) return 0;
  const ctx = { probe: true };
  if (u.members.length > 1) { ctx.unit = u.members; ctx.mates = u.members.filter(m => m !== ref); }
  const ai = AI.planMove(g, ref, ctx);
  u.aiOrder = ai.order || null;              // E4c: synapse priority of the screen (Lock On)
  if (ib.move === 'free') {
    /* Ehto 6: vain Reload Ordnance ja vapaa liike ilman muita käskyjä. Ohjaus
       kannattaa vain jos jokin muu käsky (esim. Burn Retrosin välitön
       käännös reunalla) on selvästi parempi. */
    const plain = AI.planMove(g, ref, Object.assign({}, ctx, { forceOrder: null }));
    u.harm = Math.max(0, (ai._bestScore || 0) - (plain._bestScore || 0));
    if (!ai.order || ai.order === 'reload' || u.harm < 15) return 0;
    const ex = Math.cos(ai.heading) * (ai.dist || 0) - Math.cos(plain.heading) * (plain.dist || 0);
    const ey = Math.sin(ai.heading) * (ai.dist || 0) - Math.sin(plain.heading) * (plain.dist || 0);
    return 4 + Math.hypot(ex, ey);
  }
  const inst = { order: null, heading: ai.heading, dist: ai.dist, board: ai.board, boardPrefer: null, ram: null };
  g.applyInstinctiveMove(ref, inst, ib);
  const end = (p) => {
    let d = p.dist == null ? ref.speed() : p.dist;
    d = Math.min(d, ref.speed() + (p.order === 'aaf' ? 7 : 0));
    if (p.order === 'br') d = Math.min(d, ref.speed() / 2);
    return { x: ref.x + Math.cos(p.heading) * d, y: ref.y + Math.sin(p.heading) * d };
  };
  const a = end(ai), b = end(inst);
  let dev = Math.hypot(a.x - b.x, a.y - b.y);
  if ((ai.order || null) !== (inst.order || null)) dev += 4;
  if (ib.move === 'board' && !ai.board) dev += 8;
  /* Haitta tekoälyn omalla pisteytyksellä: vaiston liike manööverinä
     (käännös rajattuna, matka, käsky). Suuri haitta = reuna-ansa tai pöydältä
     ajautuminen, joka ohittaa etäisyysjärjestyksen. */
  if (ai._evaluate) {
    const maxT = ref.maxTurnAngle();
    let delta = norm(inst.heading - ref.heading) * R2D;
    const turns = [];
    const nTurns = inst.order === 'cnh' ? 2 : (inst.order === 'aaf' || inst.order === 'lock' ? 0 : 1);
    for (let k = 0; k < nTurns && Math.abs(delta) > 0.5; k++) {
      const t = Math.max(-maxT, Math.min(maxT, delta));
      turns.push(t); delta -= t;
    }
    let d = inst.dist == null ? ref.speed() : inst.dist;
    if (inst.order === 'aaf') d = ref.speed() + ((ref.underSynapse && ref.rules.aafDiceUnderControl) || ref.rules.aafDice || 2) * 3.5;
    const wf = inst.order === 'lock' ? 1.6 : (inst.order && inst.order !== 'reload' ? 0.5 : 1.0);
    const r = ai._evaluate({ turns, dist: d, order: inst.order, wf, burn: inst.order === 'br' });
    u.harm = Math.max(0, ai._bestScore - r.sc);
  }
  return dev;
}

/* ------------------------------------------- E4 ordnance-doktriinit (luku 4) */

const roleOfCraft = (k) => (CRAFT[k] && CRAFT[k].role) || 'fighter';

/** Markerin uhka aluksille: pommittaja vahingoittaa, rynnäkkövene tekee
    hit-and-runin, hävittäjä ei tee aluksille mitään. */
function craftPayload(k) {
  const r = roleOfCraft(k);
  /* Impaler (Fleets s. 346, E5): rynnäkkömoduuli, arvotetaan kuten rynnäkkövene. */
  return r === 'bomber' ? 1.8 : (r === 'assault' || r === 'impaler') ? 1.0 : r === 'both' ? 1.2 : 0.15;
}
function wavePayload(o) {
  if (o.kind === 'torp') return (o.str || 0) * (o.boarding ? 0.6 : 0.5);
  return (o.markers || []).reduce((n, mm) => n + craftPayload(mm.craft), 0);
}
function isStrikeWave(o) {
  return o.kind === 'torp' || (o.markers || []).some(mm => roleOfCraft(mm.craft) !== 'fighter');
}

/** Vihollisen ordnance joka uhkaa omaa laivastoa, lähin (ETA) ensin.
    { marker, target, eta, value, n } — n = markerien määrä (torpedosalvo 1). */
function ordnanceThreats(g, fleet) {
  const own = g.aliveOf(fleet);
  const out = [];
  if (!own.length) return out;
  for (const o of g.ord) {
    if (o.fleet === fleet) continue;
    let target = null, eta = 99;
    if (o.kind === 'craft') {
      target = own.find(s => s.id === o.targetId) ||
        own.slice().sort((a, b) => dist(o, a) - dist(o, b))[0];
      eta = dist(o, target) / Math.max(1, o.speed || 20);
    } else if (o.kind === 'torp') {
      const th = torpedoThreatTarget(g, o);
      if (!th) continue;
      target = th.ship; eta = th.eta;
    } else continue;
    out.push({ marker: o, target, eta, value: wavePayload(o), n: o.kind === 'craft' ? o.markers.length : 1 });
  }
  out.sort((a, b) => (a.eta - b.eta) || (b.value - a.value));
  return out;
}

/** Vihollisen kyky tuottaa ordnancea (hangaarit + torpedoputket). */
function enemyOrdnancePotential(g, fleet) {
  let n = 0;
  for (const e of g.ships) {
    if (e.fleet === fleet || !e.alive) continue;
    for (const w of e.profile.weapons) {
      if (!e.weaponOk(w)) continue;
      if (w.type === 'bay') n += w.bays != null ? w.bays : 2;
      else if (w.type === 'torpedo') n += 1;
    }
  }
  return n + g.ord.filter(o => o.fleet !== fleet).length;
}

/** Miinan asemapaikka (luku 4.3): piste vihollisen lähimmän uhkaavan aluksen
    ja suojattavan aluksen välisellä janalla, (vihollisen liike + 5 cm)
    vihollisesta poispäin. slot/slots levittää saman laukaisun aallot
    poikittain 8 cm välein, jottei yksi suora osuma vie kaikkia. */
function mineHoldPoint(g, fleet, slot, slots, protectId) {
  const own = g.aliveOf(fleet);
  const foes = g.aliveOf(g.other(fleet));
  if (!own.length || !foes.length) return null;
  /* Suojattava alus: laukaissut alus (emo) jos se on elossa, muuten lähimpänä
     vihollista oleva oma alus. Uhkaava alus: suojattavaa lähin vihollinen. */
  let p = protectId ? own.find(s => s.id === protectId) : null;
  let e = null, d = Infinity;
  if (p) {
    for (const f of foes) { const dd = dist(f, p); if (dd < d) { d = dd; e = f; } }
  } else {
    for (const f of foes) for (const q of own) { const dd = dist(f, q); if (dd < d) { d = dd; e = f; p = q; } }
  }
  const ux = (p.x - e.x) / Math.max(0.01, d), uy = (p.y - e.y) / Math.max(0.01, d);
  const along = Math.max(0, Math.min(e.speed() + 5, d - SIZES.base * 2 - 2));
  const off = ((slot || 0) - ((slots || 1) - 1) / 2) * 8;
  const ox = -uy * off, oy = ux * off;                  // poikittainen porrastus
  const clampX = (v) => Math.max(2, Math.min(TABLE.w - 2, v)), clampY = (v) => Math.max(2, Math.min(TABLE.h - 2, v));
  return { x: clampX(e.x + ux * along + ox), y: clampY(e.y + uy * along + oy), enemy: e, protect: p,
    from: { x: e.x + ox, y: e.y + oy }, to: { x: p.x + ox, y: p.y + oy } };
}

/** Pisteen etäisyys janasta a–b. */
function segmentDistance(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const L = dx * dx + dy * dy;
  const t = L > 1e-9 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L)) : 0;
  return Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t));
}

/** E4b preset hive: varantohävittäjän odotuspaikka (luku 3.5). Omat
    alukset järjestetään etäisyyden mukaan lähimpään vihollisen
    kantoalukseen (ilman kantoaluksia lähimpään viholliseen); slot valitsee
    aluksen, ja hävittäjä odottaa sen jalustan vieressä kantoaluksen
    suunnassa — vihollisen iskuaalto joka lentää alukseen sieltä päin
    koskettaa hävittäjää ensin (Rulebook s. 81). Ei noppia. */
function hiveScreenPoint(g, fleet, slot) {
  const own = g.aliveOf(fleet).filter(s => !s.hulk);
  const foes = g.aliveOf(g.other(fleet));
  if (!own.length || !foes.length) return null;
  const carriers = foes.filter(e => e.profile.weapons.some(w => w.type === 'bay' && e.weaponOk(w)));
  const src = carriers.length ? carriers : foes;
  const ranked = own.map(s => {
    let d = 1e9, c = null;
    for (const e of src) { const dd = dist(s, e); if (dd < d) { d = dd; c = e; } }
    return { s, d, c };
  }).sort((a, b) => (a.d - b.d) || (a.s.id < b.s.id ? -1 : a.s.id > b.s.id ? 1 : 0));
  const r = ranked[(slot || 0) % ranked.length];
  const a = Math.atan2(r.c.y - r.s.y, r.c.x - r.s.x);
  const off = SIZES.base + SIZES.craft + 0.8;
  const clampX = (v) => Math.max(2, Math.min(TABLE.w - 2, v)), clampY = (v) => Math.max(2, Math.min(TABLE.h - 2, v));
  return { x: clampX(r.s.x + Math.cos(a) * off), y: clampY(r.s.y + Math.sin(a) * off) };
}

/** Torjuntahävittäjien odotuspaikka: 8 cm suojattavan aluksen edessä
    vihollisen painopisteen suuntaan. */
function screenPoint(g, fleet) {
  const own = g.aliveOf(fleet), foes = g.aliveOf(g.other(fleet));
  if (!own.length || !foes.length) return null;
  const cx = foes.reduce((n, e) => n + e.x, 0) / foes.length;
  const cy = foes.reduce((n, e) => n + e.y, 0) / foes.length;
  const caps = own.filter(s => s.profile.type !== 'Escort');
  const pool = caps.length ? caps : own;
  const p = pool.slice().sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy))[0];
  const a = Math.atan2(cy - p.y, cx - p.x);
  return { x: p.x + Math.cos(a) * 8, y: p.y + Math.sin(a) * 8 };
}

/** Doktriinin laukaisusuunnitelma (craft != 'auto' tai fighterShare
    asetettu). n = laukaistavien laivueiden määrä. Palauttaa { waves: [...] }
    jossa jokainen aalto on { mix, mission, target, intercept, host, slot,
    slots } (Rulebook s. 85: laukaisussa saa muodostaa useita aaltoja). */
function doctrineCraftPlan(g, ship, n, enemies, doc) {
  const pool = [];
  for (const bw of ship.profile.weapons) {
    if (bw.type !== 'bay' || !ship.weaponOk(bw)) continue;
    for (const c of (bw.craft || [])) if (!pool.includes(c)) pool.push(c);
  }
  if (!pool.length || n <= 0 || !enemies.length) return null;
  const fighterKey = pool.find(k => roleOfCraft(k) === 'fighter') ||
    pool.find(k => B.craftActsAsFighter(k)) || null;
  const strikeKey = pool.find(k => roleOfCraft(k) === 'bomber') ||
    pool.find(k => roleOfCraft(k) === 'assault') || pool.find(k => roleOfCraft(k) === 'both') || null;
  const mode = doc.craft;
  const cands = enemies.filter(e => dist(ship, e) < 80);
  const targetPool = cands.length ? cands : enemies;
  let target = targetPool.slice().sort((a, b) => docTargetScore(g, ship, b) - docTargetScore(g, ship, a))[0];
  target = hookCraftTarget(g, ship, null, targetPool, target);
  const fSpeed = fighterKey ? (CRAFT[fighterKey].speed || 20) : 20;
  const threats = ordnanceThreats(g, ship.fleet).filter(t => dist(ship, t.marker) <= fSpeed * 3 + 10);
  const potential = enemyOrdnancePotential(g, ship.fleet);

  let nF;
  if (doc.fighterShare != null) nF = Math.round(doc.fighterShare * n);
  else if (mode === 'cap') nF = potential > 0 ? n : 0;          // pommittajia vain kun CAP-tarve on täynnä
  else if (mode === 'intercept') {
    const need = threats.reduce((k, t) => k + Math.min(t.n, 4), 0);
    nF = need > 0 ? Math.min(n, need) : (potential > 0 ? Math.ceil(n / 2) : 0);
  } else if (mode === 'strike') {
    const tur = target.turrets ? target.turrets() : 0;
    nF = tur >= 3 ? Math.min(Math.floor(n / 3), tur) : 0;       // saattajat vain jos turretteja/sporeja ≥ 3
  } else if (mode === 'mines') nF = 0;
  else nF = threats.length ? Math.ceil(n / 2) : 0;              // craft 'auto' + fighterShare/target
  if (!fighterKey) nF = 0;
  if (!strikeKey) nF = n;
  nF = Math.max(0, Math.min(n, nF));
  const nS = n - nF;
  const waves = [];
  const fill = (k, c) => Array.from({ length: c }, () => k);

  /* Hävittäjät */
  if (nF > 0) {
    if (mode === 'cap') {
      const reach = fSpeed * 2 + SIZES.base * 2;
      const hosts = g.aliveOf(ship.fleet).filter(s => dist(s, ship) <= reach)
        .map(s => {
          const thr = ordnanceThreats(g, ship.fleet).filter(t => t.target && t.target.id === s.id)
            .reduce((k, t) => k + t.value, 0);
          return { s, score: (s.points || 0) / 100 + thr * 2 + (s.id === ship.id ? 0.5 : 0) };
        })
        .sort((a, b) => b.score - a.score);
      let left = nF;
      for (const h of hosts) {
        if (left <= 0) break;
        const k = Math.min(2, left);
        waves.push({ mix: fill(fighterKey, k), mission: 'cap', target: h.s, host: h.s });
        left -= k;
      }
      if (left > 0 && hosts.length) waves[0].mix = waves[0].mix.concat(fill(fighterKey, left));
      else if (left > 0) waves.push({ mix: fill(fighterKey, left), mission: 'cap', target: ship, host: ship });
    } else if (mode === 'strike') {
      /* saattajat samaan aaltoon iskukoneiden kanssa (fighter suppression, s. 83) */
    } else {
      let left = nF;
      for (const t of threats) {
        if (left <= 0) break;
        const k = Math.min(left, t.marker.kind === 'torp' ? 1 : Math.min(t.n, 4));
        waves.push({ mix: fill(fighterKey, k), mission: 'intercept', target: t.target || target, intercept: t.marker });
        left -= k;
      }
      if (left > 0) waves.push({ mix: fill(fighterKey, left), mission: 'intercept', target, intercept: null });
    }
  }
  /* Iskukoneet */
  if (nS > 0 || (mode === 'strike' && nF > 0)) {
    if (mode === 'mines') {
      const slots = Math.max(1, Math.ceil(nS / 3));
      let left = nS;
      for (let i = 0; i < slots; i++) {
        const k = Math.ceil(left / (slots - i));
        waves.push({ mix: fill(strikeKey, k), mission: 'mine', target, slot: i, slots });
        left -= k;
      }
    } else {
      const mix = fill(strikeKey, nS);
      if (mode === 'strike' && nF > 0) for (let i = 0; i < nF; i++) mix.splice(i * 2, 0, fighterKey);
      waves.push({ mix, mission: 'strike', target });
    }
  }
  return waves.length ? { waves } : null;
}

/* ===================================================== E4b PRESET HIVE
   handoff/speksit/E4_doktriinit.md luku 3: tyranidit niin kuin listojen omistajat
   niitä pelaavat (handoff/09_TYRANID_TUTKIMUS.md, käyttäjän kuvaus 1-5 ja
   pöytähuomiot). Preset ei ohita sääntöjä: se kertoo mitä Hive Mind HALUAA
   (liike, käskyt, kohteet, laukaisut) ja antaa synapsille kohteiden
   tärkeysjärjestyksen. Synaptic control ja Instinctive Behaviour (Fleets
   s. 416-417) ratkaisevat saako se sen: vaistolla toimivan yksikön liikkeen
   määrää vuokaavio (engine.js applyInstinctiveMove). Kaikki apurit ovat
   deterministisiä eivätkä kuluta noppaa. Kentän 'auto' arvo tarkoittaa
   presetin logiikkaa; eksplisiittinen kytkin (range, craft, fighterShare,
   target, brace, formation) ohittaa presetin siltä osin. */

function isHive(g, fleet) { return docOf(g, fleet).preset === 'hive'; }

/** Rooli (luku 3.1) johdetaan profiilista, ei nimistä: emo = hive ship
    (synapsi + hangaarit), isku = kontaktiasealus (Vanguard, Kraken), suoja =
    ampuva saattaja (escort drone). Muut (esim. tyranid-risteilijä) = 'line',
    jolle preset ei muuta liikettä. */
function hiveRole(s) {
  if (s.profile.hive) return 'emo';
  if (s.profile.weapons.some(w => w.type === 'contact')) return 'strike';
  if (s.profile.type === 'Escort') return 'screen';
  return 'line';
}
const hiveUnitKey = (s) => (s.squad ? s.squad.id : s.id);
/* Presetin painot ja raja-arvot (E4b; mitattu tests/doktriinit.js:n
   hive-ehdoilla, ks. TULKINNAT T-E4b-*). */
const HIVE_EMO_BAND = 24;            // emon tavoite-etäisyys lähimpään viholliseen (cm)
const HIVE_ABEAM_GO = 20;            // iskuryhmän abeam-paino kontaktiliikkeessä
const HIVE_ABEAM_CHASE = 26;         // ... hyökkäysvuorolla ilman kontaktia
const HIVE_ABEAM_WAIT = 22;          // ... odottaessa / lähestyessä
const HIVE_DH_SLACK = 3;             // odotusetäisyyden kuollut alue (cm)
const HIVE_COVER_W = 14;             // suojattomuuden paino (koko vihollislaivaston tykit)
const HIVE_GO_FEASIBLE = false;      // true = hyökkäys vain täsmällisellä kontaktiennusteella (mitattu huonommaksi)
const HIVE_AP_LEAD = 0.4;            // lähestymisetäisyyden ennakko (osuus kohteen nopeudesta)
const HIVE_GO_PRED = true;           // hyökkäysvuoron etäisyys kohteen ennustetusta paikasta
const HIVE_CAP_ESCORTS = true;       // CAP myös vihollisen kantoalusten todennäköisille kohteille
const HIVE_RESERVE_MAX = 0.2;        // hävittäjävarannon katto (osuus laukaisusta; 0,5 mitattu liian kalliiksi, T-E4b-4)
const HIVE_SCREEN_SPLIT = true;      // varantohävittäjät yksittäin uhattujen alusten eteen
const HIVE_CAP_REACH = 2;            // CAP-isäntä enintään näin monen hävittäjälennon päässä
const HIVE_TIMING = true;           // iskujen vapautus iskuryhmän mukaan (luku 3.4-3.5)
const HIVE_SYN_W_GO = 1.5, HIVE_SYN_W_WAIT = 3;   // synapsikantaman ylityksen sakko / cm (hyökkäys / odotus)

/* E4c (doctrine.hiveStrike, default 'aggressive'; TULKINNAT T-E4c-*). User
   feedback 7.10.2026 after watching the replays: the melee drones did not
   close fast enough (Vanguards waited 1-2 turns for the timing and lost),
   and the escort drones want to advance, Lock On whenever they can and stay
   between the enemy and the hive ships. Melee drones (Vanguard, Kraken) and
   the pyro escort drones therefore play by different logic:
     strike: contact this turn if any enemy is reachable (most dangerous
             reachable target), otherwise full speed straight at the target
             within synapse range; abeam only as a tie-breaker that never
             lengthens next turn's contact; synapse priority first; no
             half-loss retreat; the charge may run through attack craft.
     screen: a band between the host hive ship and its nearest enemy (at
             least 10/14 cm in front of the host, never behind it, no closer
             than 15 cm to the enemy, within 40 cm of the host), line abreast,
             enemy kept in the forward arc, Lock On whenever it can shoot;
             instinct condition 5 (Lock On) is kept without a synapse test.
     host:   the hive ship keeps its screen in front (hiveEmoScreenScore,
             T-E4c-14); the engine deploys the division within 38 cm of it.
   'timed' keeps the E4b code paths untouched (bit-for-bit). */
const hiveAgg = (g, fleet) => docOf(g, fleet).hiveStrike !== 'timed';
const HIVE_AGG_REACH = 10;           // contact reachable this turn: d - 2 bases <= speed + this (AAF 4D6 >= 10 ~90 %)
const HIVE_AGG_CLOSE = 3;            // closing weight / cm until next turn's contact is a normal move
const HIVE_AGG_ABEAM = 5;            // abeam tie-breaker inside next turn's normal-move contact reach
const HIVE_AGG_FACE = 10;            // face the target when next turn's contact needs a straight move (AAF)
const HIVE_AGG_SYN_W = 2;            // synapse overrun penalty / cm beyond 41 cm when the move makes no contact
const HIVE_AGG_RUNWAY = 15;          // runway penalty only below this for 90 deg escorts (screen drones 25)
const HIVE_SCR_R_TIGHT = 10, HIVE_SCR_R_LOOSE = 14;   // screen band: minimum depth in front of the host (cm)
const HIVE_SCR_ENEMY_GAP = 15;       // screen band: no closer than this to the host's nearest enemy
const HIVE_SCR_SLOT_W = 1.5;         // lateral slot error weight / cm (line abreast)
const HIVE_SCR_LOCK = 16;            // Lock On bonus when an enemy is in range and in the forward arc after the move
const HIVE_SCR_LEASH = 40;           // synapse leash to the host (45 cm, Fleets p. 416, 5 cm margin)
const HIVE_EMO_SCR_W = 2;            // host: shortfall of its screen's reach in front of it / cm (T-E4c-14)
const HIVE_EMO_SCR_FAR = 45;         // host: screens further than this are catching up and do not hold it back

/** Odottavan iskualuksen suojattomuus 0..1 (luku 3.4): vihollisen
    tykkialusten tulivoimalla painotettu osuus, jolle asema `at` olisi
    lähempänä kuin yksikään oma ei-iskualus (+1 cm) — eli iskuryhmä olisi
    ampujan lähin kohde. Vain alukset jotka ulottuvat ensi vuorolla
    (kantama + liike). Ei noppia. */
function hiveCoverPenalty(ship, at, enemies, own) {
  const cover = own.filter(s => s.id !== ship.id && hiveRole(s) !== 'strike');
  let pen = 0, tot = 0;
  for (const e of enemies) {
    const gp = gunPower(e);
    const w = gp.bat * 0.45 + gp.lance * 0.8;
    if (w <= 0) continue;
    tot += w;
    const dS = Math.hypot(e.x - at.x, e.y - at.y);
    if (dS > directReach(e) + e.speed()) continue;
    let dC = 1e9;
    for (const s of cover) dC = Math.min(dC, dist(s, e));
    if (dS < dC + 1) pen += w * Math.min(1, (dC + 1 - dS) / 6);
  }
  return tot > 0 ? pen / tot : 0;
}

/** Patterien (gunnery-taulukko) ja lanssien tulivoima erikseen: vain
    patterit välittävät kohteen asennosta (Rulebook s. 62). */
function gunPower(e) {
  let bat = 0, lance = 0;
  for (const w of e.profile.weapons) {
    if (!e.weaponOk(w)) continue;
    const fp = w.fp != null ? w.fp : (w.fpDice ? w.fpDice.plus + 3.5 * w.fpDice.n : 0);
    if (w.type === 'battery' || w.type === 'bombardment') bat += fp;
    else if (w.type === 'lance') lance += w.str || 0;
  }
  return { bat, lance };
}
/** Vihollisen hangaarit joiden koneista hävittäjä poistaa kannattavasti
    (ei-resilient iskukone; ks. hiveCraftPlan killable). */
function enemyKillableBayCount(g, fleet) {
  let n = 0;
  for (const e of g.ships) {
    if (e.fleet === fleet || !e.alive) continue;
    for (const w of e.profile.weapons) {
      if (w.type !== 'bay' || !e.weaponOk(w)) continue;
      const ok = (w.craft || []).some(k => { const c = CRAFT[k]; return c && c.role !== 'fighter' && !c.resilient && !c.fighter; });
      if (ok) n += w.bays != null ? w.bays : (w.baysDice ? w.baysDice.n * 3.5 + (w.baysDice.plus || 0) : 2);
    }
  }
  return n;
}
function enemyBayCount(g, fleet) {
  let n = 0;
  for (const e of g.ships) {
    if (e.fleet === fleet || !e.alive) continue;
    for (const w of e.profile.weapons) {
      if (w.type === 'bay' && e.weaponOk(w)) n += w.bays != null ? w.bays : (w.baysDice ? w.baysDice.n * 3.5 + (w.baysDice.plus || 0) : 2);
    }
  }
  return n;
}

/** Vihollisaluksen vaarallisuus tyranideille seuraavien kahden vuoron aikana
    (luku 3.4): karkeat odotetut osumat per vuoro. Hangaarit ja pitkän
    kantaman tulivoima painottuvat, crippled vähemmän, ja kahden vuoron
    ulottuvuuden ulkopuolella oleva vähemmän. */
function hiveDanger(e, own) {
  let v = 0;
  for (const w of e.profile.weapons) {
    if (!e.weaponOk(w)) continue;
    const r = (w.type === 'battery' || w.type === 'lance' || w.type === 'bombardment')
      ? (e.weaponRange ? e.weaponRange(w) : (w.range || 0)) : 0;
    const longF = r >= 45 ? 1 : (r >= 30 ? 0.75 : 0.5);
    const fp = w.fp != null ? w.fp : (w.fpDice ? w.fpDice.plus + 3.5 * w.fpDice.n : 0);
    if (w.type === 'battery') v += fp * 0.45 * longF;
    else if (w.type === 'bombardment') v += fp * 0.5 * longF;
    else if (w.type === 'lance') v += (w.str || 0) * 0.8 * longF;
    else if (w.type === 'torpedo') v += (w.str || 0) * 0.3;
    else if (w.type === 'bay') v += (w.bays != null ? w.bays : (w.baysDice ? 3.5 * w.baysDice.n + (w.baysDice.plus || 0) : 2)) * 0.8;
    else if (w.type === 'nova') v += 3;
    else if (w.type === 'portal') v += (w.portals || 1) * 0.8;
  }
  if (e.crippled) v *= 0.55;
  let dmin = 1e9;
  for (const s of own) dmin = Math.min(dmin, dist(s, e));
  const reach = directReach(e) + 2 * e.speed();
  if (dmin > reach) v *= Math.max(0.35, 1 - (dmin - reach) / 60);
  return v;
}

/** Laivaston yhteinen suunnitelma (luku 3): lasketaan kerran oman
    liikevaiheen alussa ja tallennetaan liikevaiheen sarjanumerolla, joten
    se on sama koko liikevaiheen, ammunnan ja molempien ordnance-vaiheiden
    ajan. Ei noppia; uudelleenajo samasta siemenestä laskee saman. */
function hivePlan(g, fleet) {
  const key = g.fleetTurnSerial ? g.fleetTurnSerial[fleet] : 0;
  const store = g._hivePlan || (g._hivePlan = {});
  const prev = store[fleet];
  if (prev && prev.key === key) return prev;
  const P = computeHivePlan(g, fleet, prev || null);
  P.key = key;
  store[fleet] = P;
  return P;
}

function computeHivePlan(g, fleet, prev) {
  const own = g.aliveOf(fleet), foes = g.aliveOf(g.other(fleet));
  const doc = docOf(g, fleet);
  const P = {
    danger: new Map(), target: null, strike: new Map(), screenHost: new Map(), tight: new Map(),
    mines: false, ordSoon: false, ordNow: false, ordStarted: !!(prev && prev.ordStarted),
    release: true, anyGo: false, anyApproach: false,
    engaged: new Set(prev ? prev.engaged : []),
  };
  if (!foes.length || !own.length) return P;
  const agg = hiveAgg(g, fleet);
  for (const e of foes) P.danger.set(e.id, hiveDanger(e, own));
  const dz = (e) => P.danger.get(e.id) || 0;
  /* target-kytkin pakottaa kohdeluokan (luku 3.4: "target-kytkin voi pakottaa toisin") */
  const tBonus = (from, e) => (doc.target !== 'auto' ? doctrineTargetBonus(g, from, e, doc.target) : 0);
  const emos = own.filter(s => hiveRole(s) === 'emo');
  const base = emos.length ? emos : own;

  /* Laivaston pääkohde (ordnance): vaarallisin, emoja lähempi painottuu. */
  let bs = -1e9;
  for (const e of foes) {
    let d = 1e9;
    for (const s of base) d = Math.min(d, dist(s, e));
    const sc = dz(e) / (1 + d / 90) + tBonus(base[0], e);
    if (sc > bs) { bs = sc; P.target = e; }
  }
  const oldT = prev && prev.target;
  if (oldT && oldT.alive && oldT.fleet !== fleet) {
    let d = 1e9;
    for (const s of base) d = Math.min(d, dist(s, oldT));
    if (dz(oldT) / (1 + d / 90) + tBonus(base[0], oldT) >= 0.8 * bs) P.target = oldT;
  }

  /* Ordnance alkaa osua: oma iskuaalto tai torpedosalvo yhden liikkeen
     päässä vihollisaluksesta iskee tämän vuoron ordnance-vaiheessa (ordNow);
     kahden liikkeen päässä viimeistään seuraavalla (ordSoon). Ensimmäinen
     isku on jo tapahtunut, jos pelin tapahtumakirjanpito sen kertoo
     (pelaaja tietää onko hänen ordnancensa osunut). */
  for (const o of g.ord) {
    if (o.fleet !== fleet || !isStrikeWave(o)) continue;
    const r1 = (o.speed || 15) + SIZES.base + (o.kind === 'torp' ? SIZES.torp : SIZES.craft) + 0.5;
    for (const e of foes) {
      const d = dist(o, e);
      if (d <= r1) P.ordNow = true;
      if (d <= 2 * r1) P.ordSoon = true;
    }
  }
  /* Ladattu boarding-torpedosalvo osuu laukaisuvuorollaan, jos kohde on
     keulakaaressa salvon yhden liikkeen päässä (Rulebook s. 76). */
  for (const h of emos) {
    if (!h.torpLoaded) continue;
    for (const w of h.profile.weapons) {
      if (w.type !== 'torpedo' || !h.weaponOk(w)) continue;
      const r1 = (w.speed || 15) + SIZES.base * 2 + SIZES.torp;
      if (foes.some(e => dist(h, e) <= r1 && Math.abs(norm(bearing(h, e) - h.heading)) * R2D <= 42)) P.ordNow = true;
    }
  }
  const st0 = g.dstats && g.dstats[fleet];
  if (st0 && st0.firstOrdStrikeTurn != null) P.ordStarted = true;
  const screens = own.filter(s => hiveRole(s) === 'screen');
  const screenFiring = screens.some(s => foes.some(e => outgoing(s, e) > 0));
  const nearEmo = emos.some(h => foes.some(e => dist(h, e) <= 2 * e.speed() + 10));
  /* Miinat (luku 3.5): vihollinen lähestyy emoa — se on yhden liikkeen
     (+ 10 cm) päässä ja keula emoa kohti. Pelkkä läheisyys ei riitä:
     paikallaan odottava aalto on vihollisen hävittäjien ja suoran tulen
     (Rulebook s. 75) maali, joten rynnäkköveneet iskevät muuten. */
  P.mines = emos.some(h => foes.some(e => dist(h, e) <= e.speed() + 10 &&
    Math.cos(norm(bearing(e, h) - e.heading)) > 0.7));

  /* Iskuryhmät (luku 3.4): kohde = vaarallisin ulottuvilla oleva. Ajoitus:
     'hold' = kahden liikkeen päässä kohteesta pääjoukon rinnalla/edessä;
     'approach' = ordnance osuu seuraavalla vuorolla tai suojan patterit ovat
     kantamalla → yhden liikkeen päähän ilman kontaktia; 'go' = kontakti
     ylettyy ja pääjoukon ordnance osuu tällä vuorolla tai on jo osunut.
     Ei yksinäistä ennakkoryntäystä. */
  const units = g.unitsOf(fleet);
  const SU = [];
  for (const u of units) {
    const ms = u.members.filter(m => m.alive);
    if (!ms.length || hiveRole(ms[0]) !== 'strike') continue;
    const k = hiveUnitKey(ms[0]);
    if (SU.some(x => x.k === k)) continue;
    const sp = Math.min(...ms.map(m => m.speed()));
    const dU = (e) => { let d = 1e9; for (const m of ms) d = Math.min(d, dist(m, e)); return d; };
    /* Ulottuvuus: yhden liikkeen + All Ahead Fullin (4D6 ≈ 14) päässä oleva
       kohde on täysiarvoinen, kahden liikkeen päässä 0,75 ja kauempana
       hiipuva — vaarallisin alus jota ei tavoiteta ei ole kohde. */
    const reachW = (d) => (d <= sp + 14 + SIZES.base * 2 ? 1 : d <= 2 * sp + 10 ? 0.75
      : Math.max(0.3, 0.75 - (d - 2 * sp - 10) / 80));
    const score = (e) => dz(e) * reachW(dU(e)) + tBonus(ms[0], e);
    /* E4c aggressive: if contact is reachable this turn (base move, or All
       Ahead Full under synapse), the target is the most dangerous REACHABLE
       enemy; otherwise the nearest/most dangerous as above. */
    const reach = agg ? foes.filter(e => dU(e) - SIZES.base * 2 <= sp + HIVE_AGG_REACH) : [];
    const rScore = (e) => dz(e) + tBonus(ms[0], e);
    let t = null, ts = -1e9;
    if (reach.length) { for (const e of reach) { const sc = rScore(e); if (sc > ts) { ts = sc; t = e; } } }
    else for (const e of foes) { const sc = score(e); if (sc > ts) { ts = sc; t = e; } }
    const old = prev && prev.strike.get(k);
    if (reach.length) {
      if (old && old.target && reach.includes(old.target) && rScore(old.target) >= 0.85 * ts) t = old.target;
    } else if (old && old.target && old.target.alive && score(old.target) >= 0.85 * ts) t = old.target;
    SU.push({ k, ms, sp, dU, score, t, old, reach });
  }
  /* Korjauskierros E4B-7 (luku 3.4 "koko laivue samaan kohteeseen tai
     kahteen vierekkäiseen"): iskuryhmän yhteinen kohde = suurin yhteenlaskettu
     arvo kaikille iskuyksiköille (pysyvyys 0,85 kuten yksiköllä). Yksikön
     oma kohde kelpaa vain jos se on ≤ 20 cm yhteisestä; kontaktissa tai jo
     hyökkäävä yksikkö pitää kohteensa. */
  if (SU.length >= 2) {
    const tot = (e) => SU.reduce((n, x) => n + x.score(e), 0);
    let G = null, gs = -1e9;
    for (const e of foes) { const v = tot(e); if (v > gs) { gs = v; G = e; } }
    const oldG = prev && prev.groupTarget;
    if (oldG && oldG.alive && oldG.fleet !== fleet && tot(oldG) >= 0.85 * gs) G = oldG;
    P.groupTarget = G;
    for (const x of SU) {
      const keep = x.old && x.old.target === x.t && (P.engaged.has(x.k) || x.dU(x.t) - SIZES.base * 2 <= 6);
      /* E4c: a unit with contact in reach strikes now — the group target only
         if it is one of the reachable ones. */
      if (x.reach.length) { if (!keep && G && x.reach.includes(G)) x.t = G; continue; }
      if (!keep && G && dist(x.t, G) > 20) x.t = G;
    }
  }
  for (const x of SU) {
    const { k, ms, sp, dU, t } = x;
    const d = dU(t) - SIZES.base * 2;
    const inContact = d <= 6;
    /* Hyökkäys vain kun kontakti todella ylettyy tällä liikkeellä (luku 3.4:
       "yhdellä liikkeellä kontaktiin SAMALLA vuorolla"), muuten ajoitus
       vapauttaisi ordnancen liian aikaisin. */
    const canNow = HIVE_GO_FEASIBLE ? hiveContactFeasible(g, ms, t) : d <= sp + 10;
    /* E4c aggressive: no waiting for the main body's ordnance — go as soon
       as contact is reachable, otherwise advance (approach). */
    const go = agg ? (inContact || canNow)
      : (P.engaged.has(k) || inContact || (canNow && (P.ordNow || P.ordStarted || g.turn >= 6)));
    if (go) P.engaged.add(k);
    const approach = !go && (agg || P.ordSoon || screenFiring || nearEmo);
    P.strike.set(k, { target: t, go, approach, sp });
  }
  /* Ajoitus (luku 3.4-3.5, "ajoitettuna iskuryhmän kanssa"): Hive Mind
     vapauttaa rynnäkköveneiden iskut ja boarding-torpedot vasta kun
     iskuryhmä hyökkää (tai isku on jo alkanut, emo on uhattuna, iskuryhmää
     ei ole tai kuudes vuoro on käsillä). Sitä ennen aallot odottavat iskun
     ulottuvilla — vihollinen joka ajaa niihin saa iskun silti (Rulebook s. 75). */
  let anyGo = false, anyApproach = false;
  for (const S of P.strike.values()) { if (S.go) anyGo = true; else if (S.approach) anyApproach = true; }
  P.anyGo = anyGo; P.anyApproach = anyApproach;
  const emoThreat = emos.some(h => foes.some(e => dist(h, e) <= 20));
  P.release = !HIVE_TIMING || P.ordStarted || anyGo || g.turn >= 6 || !P.strike.size || emoThreat;

  /* Suojat emoille (luku 3.3): pysyvä pari, muuten lähin emo, tasaisesti. */
  const scr = units.filter(u => u.members.some(m => m.alive) && hiveRole(u.members[0]) === 'screen');
  if (emos.length) {
    const load = new Map(emos.map(h => [h.id, 0]));
    const capN = Math.ceil(scr.length / emos.length);
    for (const u of scr) {
      const k = hiveUnitKey(u.members[0]);
      const h = prev && prev.screenHost.get(k);
      if (h && h.alive && !P.screenHost.has(k) && load.get(h.id) < capN) { P.screenHost.set(k, h); load.set(h.id, load.get(h.id) + 1); }
    }
    const pairs = [];
    for (const u of scr) {
      const k = hiveUnitKey(u.members[0]);
      if (P.screenHost.has(k)) continue;
      for (const h of emos) {
        let d = 1e9;
        for (const m of u.members) if (m.alive) d = Math.min(d, dist(m, h));
        pairs.push({ k, h, d });
      }
    }
    pairs.sort((a, b) => a.d - b.d);
    for (const p of pairs) {
      if (P.screenHost.has(p.k) || load.get(p.h.id) >= capN) continue;
      P.screenHost.set(p.k, p.h); load.set(p.h.id, load.get(p.h.id) + 1);
    }
  }
  /* tight vs loose emoa kohden (luku 3.3): vihollisen hangaarit, torpedot ja
     lähestyvät iskuaallot vs patterit/lanssit kantamalla. */
  for (const h of emos) {
    let ordT = 0, gunT = 0;
    for (const e of foes) {
      for (const w of e.profile.weapons) {
        if (!e.weaponOk(w)) continue;
        if (w.type === 'bay') ordT += w.bays != null ? w.bays : 2;
        else if (w.type === 'torpedo') ordT += (w.str || 0) * 0.5;
      }
      if (dist(e, h) <= directReach(e) + e.speed()) { const gp = gunPower(e); gunT += gp.bat * 0.5 + gp.lance * 0.8; }
    }
    for (const o of g.ord) if (o.fleet !== fleet && isStrikeWave(o) && dist(o, h) <= 45) ordT += wavePayload(o) * 1.5;
    P.tight.set(h.id, doc.formation === 'tight' ? true : doc.formation === 'loose' ? false : ordT >= gunT);
  }
  return P;
}

/** Voiko iskuyksikkö (jäsenet ms) saada kontaktin kohteeseen T tällä
    liikkeellä: jollakin jäsenellä on kontaktiliike (tavallinen tai Come to
    New Heading, blast-hidastus huomioiden) tai All Ahead Full suoraan
    eteenpäin ylettyy (4D6 ≥ 8 lähes varmasti, Rulebook s. 46). Brace estää
    käskyt (s. 47). Ei noppia. */
function hiveContactFeasible(g, ms, T) {
  for (const m of ms) {
    if (!m.alive || m.crippled || !hasContactWeapons(m)) continue;
    const locked = m.ordersLocked();
    const cms = hiveContactManeuvers(g, m, T).filter(x => !locked || !x.order);
    if (cms.length) return true;
    if (locked) continue;
    const d = dist(m, T);
    const rel = norm(bearing(m, T) - m.heading);
    const lateral = Math.abs(Math.sin(rel)) * d, along = Math.cos(rel) * d;
    if (along > 0 && lateral < SIZES.base * 2 - 0.3 && along - 1.9 <= m.speed() + 8) return true;
  }
  return false;
}

/** Asema `at` (iskuryhmän alus) vihollisen patterien suhteen (luku 3.4
    "liikkeen loppu abeam"): 1 = kaikki seuraavalla vuorolla ulottuvat
    patterit näkevät sen kyljittäin (escort abeam = sarake 4), 0 = keula
    kohti, 0,5 kun mikään patteri ei ulotu (asento ei silloin merkitse).
    Painona patterien tulivoima. Ampuja liikkuu ennen ampumista,
    joten suunta lasketaan sen ennustetusta paikasta (puoli nopeutta
    nykyiseen suuntaan), ja arvo on jatkuva: 60-125° on täysi abeam, ja
    45°/135° rajoilla on varaa (vihollisen liike kääntää rajatapauksen
    closingiksi). away (sarake 3) on
    parempi kuin closing (sarake 2), Rulebook s. 62. */
function hiveAbeamScore(at, enemies) {
  let s = 0, wsum = 0;
  for (const e of enemies) {
    /* Käyttäjän kuvaus: "kääntyvät liikkeen lopuksi abeam" vihollisen
       tulivoimaan nähden. Patterit painavat (sarake), lanssit mukana
       kevyemmin — niiden osumaan asento ei vaikuta, mutta asento kohti
       niitä ei maksa mitään kun patterit on huomioitu. */
    const gp = gunPower(e);
    const bat = gp.bat + gp.lance * 0.5;
    if (bat <= 0) continue;
    const d = Math.hypot(e.x - at.x, e.y - at.y);
    if (d > directReach(e) + e.speed()) continue;      // ei ulotu ensi vuorolla: asento ei merkitse
    const w = bat;
    const half = e.speed() / 2;
    const ex = e.x + Math.cos(e.heading) * half, ey = e.y + Math.sin(e.heading) * half;
    const rel = Math.abs(norm(Math.atan2(ey - at.y, ex - at.x) - at.heading)) * R2D;
    const v = rel < 90 ? Math.max(0, Math.min(1, (rel - 35) / 25))
      : 0.45 + 0.55 * Math.max(0, Math.min(1, (145 - rel) / 20));
    s += w * v;
    wsum += w;
  }
  return wsum > 0 ? s / wsum : 0.5;
}

/** Ensimmäisen blast markerin kohta reitillä (cm alusta) tai null. Blast
    marker tai kaasupilvi hidastaa liikettä 5 cm kerran liikettä kohti
    (Rulebook s. 69, engine.js executeMove) — kontaktin ennuste ilman tätä
    jätti iskuryhmän ~5 cm kohteen viereen. Ei noppia. */
function hiveBlastAlong(g, pts) {
  const r = SIZES.base + SIZES.blast;
  let first = null, along = 0;
  for (let i = 1; i < pts.length; i++) {
    const s0 = pts[i - 1], s1 = pts[i];
    const L = Math.hypot(s1.x - s0.x, s1.y - s0.y);
    for (const b of (g.blast || [])) {
      const perp = segmentDistance(b, s0, s1);
      if (perp >= r) continue;
      const t = L > 1e-9 ? Math.max(0, ((b.x - s0.x) * (s1.x - s0.x) + (b.y - s0.y) * (s1.y - s0.y)) / L) : 0;
      const at = along + Math.max(0, t - Math.sqrt(Math.max(0, r * r - perp * perp)));
      if (first == null || at < first) first = at;
    }
    along += L;
  }
  return first;
}

/** Iskuryhmän kontaktiliikkeet (luku 3.4): suora reitti joka ohittaa kohteen
    keskipisteen 2,6 cm:n päästä (jalustat koskettavat, Fleets s. 419-420) ja
    päättyy lähimpään kohtaan, jolloin kohde jää kylkeen (abeam). Escortin
    käännökset tehdään liikkeen alussa (turnDistance 0), joten reitti on jana.
    Come to New Heading (kaksi käännöstä) synapsin alla. Jos reitillä on
    blast marker, matkaan lisätään hidastuksen 5 cm (Rulebook s. 69) —
    kontakti tapahtuu liikkeen aikana ja alus jatkaa sen ohi (A1-L10). */
function hiveContactManeuvers(g, ship, T) {
  const out = [];
  const sp = ship.speed();
  if (sp <= 0 || !ship.canTurn() || ship.turnDistance() > 0) return out;
  const half = Math.ceil(sp / 2);
  const maxT = ship.maxTurnAngle();
  const d0 = dist(ship, T);
  const R = SIZES.base * 2 - 0.6;
  if (d0 <= R + 0.2) return out;
  const b = bearing(ship, T);
  const along = Math.sqrt(d0 * d0 - R * R);
  /* kontakti alkaa kun keskipisteet ovat 2 × jalusta toisistaan */
  const touch = along - Math.sqrt(Math.max(0, (SIZES.base * 2) ** 2 - R * R));
  const cnhOk = !ship.profile.noCnh && sp >= 20;
  for (const side of [-1, 1]) {
    const h = norm(b + side * Math.asin(R / d0));
    const end = { x: ship.x + Math.cos(h) * along, y: ship.y + Math.sin(h) * along };
    const bl = hiveBlastAlong(g, [{ x: ship.x, y: ship.y }, end]);
    const slow = (bl != null && bl < touch) ? 5 : 0;
    if (touch + 0.4 > sp - slow) continue;              // ei ylety ilman All Ahead Fullia
    const d1 = Math.max(half, Math.min(sp, along + slow + (slow ? 0.5 : 0)));
    const delta = norm(h - ship.heading) * R2D;
    if (Math.abs(delta) <= maxT + 1e-6) {
      out.push({ turns: Math.abs(delta) > 0.05 ? [delta] : [], dist: d1, order: null, wf: 1.0 });
    }
    if (cnhOk && Math.abs(delta) <= 2 * maxT + 1e-6 && Math.abs(delta) > 0.05) {
      out.push({ turns: [delta / 2, delta / 2], dist: d1, order: 'cnh', wf: 0.5 });
    }
  }
  return out;
}

/** Ensimmäinen vihollisalus jonka jalustaan liikkeen reitti koskee
    (kontaktiaseet iskevät kerran vuorossa, Fleets s. 419-420). Reitti:
    kääntöä edeltävä suora (turnDistance) ja sen jälkeen suora loppupisteeseen.
    Blast markerin hidastus (5 cm, Rulebook s. 69) lyhentää reittiä. */
function hivePathContact(g, ship, m, p, enemies) {
  const need = (m.burn || m.order === 'aaf') ? 0 : ship.turnDistance();
  const a = { x: ship.x, y: ship.y };
  const pts = [a];
  if (need > 0 && m.turns && m.turns.length && m.dist > need) {
    pts.push({ x: ship.x + Math.cos(ship.heading) * need, y: ship.y + Math.sin(ship.heading) * need });
  }
  pts.push({ x: p.x, y: p.y });
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  const C = SIZES.base * 2 - 0.25;
  let best = null, bestAlong = 1e9;
  for (const e of enemies) {
    if (e.hulk) continue;
    let along = 0;
    for (let i = 1; i < pts.length; i++) {
      const s0 = pts[i - 1], s1 = pts[i];
      const perp = segmentDistance(e, s0, s1);
      if (perp < C) {
        const L = Math.hypot(s1.x - s0.x, s1.y - s0.y);
        const t = L > 1e-9 ? Math.max(0, ((e.x - s0.x) * (s1.x - s0.x) + (e.y - s0.y) * (s1.y - s0.y)) / L) : 0;
        const tc = along + Math.max(0, t - Math.sqrt(Math.max(0, C * C - perp * perp)));
        if (tc < bestAlong) { bestAlong = tc; best = e; }
        break;
      }
      along += Math.hypot(s1.x - s0.x, s1.y - s0.y);
    }
  }
  if (best) {
    const bl = hiveBlastAlong(g, pts);
    if (bl != null && bl < bestAlong && bestAlong > total - 5) return null;   // hidastus pysäyttää ennen kontaktia
  }
  return best;
}

/** Emon tai suojan isäntäemon asema: jos emo ei ole vielä liikkunut tässä
    liikevaiheessa, ennustetaan puolen nopeuden liike suoraan. */
function hiveHostPos(g, h) {
  const serial = g.fleetTurnSerial ? g.fleetTurnSerial[h.fleet] : null;
  if (serial == null || h.unitMovedSerial === serial || g.activeFleet !== h.fleet) return { x: h.x, y: h.y };
  const d = Math.ceil(h.speed() / 2);
  return { x: h.x + Math.cos(h.heading) * d, y: h.y + Math.sin(h.heading) * d };
}

/** E4c aggressive strike (Vanguard, Kraken): contact this move if the route
    touches an enemy (the plan target worth most), otherwise close at full
    speed on the target by the shortest route — distance to its current and
    predicted position (half its speed ahead). The end-of-move abeam turn is
    only a tie-breaker, and only when next turn's contact is a normal move
    within the turn arc (escorts turn at the start of the move, Rulebook
    p. 44), so it never lengthens next turn's contact; otherwise the bow
    points at the target (All Ahead Full is straight ahead, Rulebook p. 46,
    and instinct moves straight ahead, Fleets p. 417). The Kraken base
    contact rule (T-E4b-9) is the same as in 'timed'. No dice. */
function hiveStrikeAggScore(g, ship, at, enemies, own, emos, S, T, contact) {
  let sc = 0;
  const ordNear = ship.turrets() > 0 && g.ord.some(o => o.fleet !== ship.fleet && isStrikeWave(o) &&
    Math.hypot(o.x - at.x, o.y - at.y) < 35);
  const kraken = ship.turrets() <= 0;
  for (const f of own) {
    if (f.id === ship.id || Math.hypot(f.x - at.x, f.y - at.y) >= SIZES.base * 2 + 0.4) continue;
    const mate = !!(ship.squad && f.squad === ship.squad);
    if (!mate && (kraken || (f.turrets() <= 0 && hiveRole(f) === 'strike'))) sc -= 80;
    else if (!ordNear) sc -= 8;
  }
  /* T-E4c-14: a blast marker on the route slows the move by 5 cm (Rulebook
     p. 69), and the projection does not know it. With the strike group
     deployed together (hiveDeployPull) most of the Kraken's base contacts
     with non-mates came from that shorter move, so the Kraken also keeps
     clear of non-mates at the slowed end point. Escorts turn at the start of
     the move, so the route is the segment from the start. */
  const dMove = Math.hypot(at.x - ship.x, at.y - ship.y);
  if (kraken && dMove > 5 && (g.blast || []).some(b => segmentDistance(b, ship, at) < SIZES.base + SIZES.blast)) {
    const slow = { x: at.x - (at.x - ship.x) / dMove * 5, y: at.y - (at.y - ship.y) / dMove * 5 };
    for (const f of own) {
      if (f.id === ship.id || (ship.squad && f.squad === ship.squad)) continue;
      if (Math.hypot(f.x - slow.x, f.y - slow.y) < SIZES.base * 2 + 0.4) { sc -= 80; break; }
    }
  }
  /* Synapse range (45 cm, Fleets p. 416): out of it the unit acts on
     instinct next turn (half speed straight ahead, no All Ahead Full), so a
     move that does not make contact keeps the hive ships within reach. */
  if (!contact && emos.length) {
    let dh = 1e9;
    for (const h of emos) dh = Math.min(dh, Math.hypot(h.x - at.x, h.y - at.y));
    if (dh > 41) sc -= (dh - 41) * HIVE_AGG_SYN_W;
  }
  const sp = S ? S.sp : ship.speed();
  const Tn = { x: T.x + Math.cos(T.heading) * T.speed() * 0.5, y: T.y + Math.sin(T.heading) * T.speed() * 0.5 };
  const dT = Math.hypot(T.x - at.x, T.y - at.y), dTn = Math.hypot(Tn.x - at.x, Tn.y - at.y);
  if (contact) sc += contact.id === T.id ? 60 : 38;
  /* Closing: full weight until next turn's contact is a normal move (centre
     distance <= speed - 5 + two bases from the predicted position), a weak
     pull inside it — there the remaining distance no longer decides the
     contact, so the abeam tie-breaker may choose the end of the move. */
  const dC = 0.5 * (dT + dTn);
  const reachD = sp - 5 + SIZES.base * 2;
  if (contact) sc -= dC;
  else sc -= HIVE_AGG_CLOSE * Math.max(0, dTn - reachD) + 0.8 * dC;
  const relN = Math.abs(norm(Math.atan2(Tn.y - at.y, Tn.x - at.x) - at.heading)) * R2D;
  if (dTn <= reachD && relN <= ship.maxTurnAngle() - 5) sc += hiveAbeamScore(at, enemies) * HIVE_AGG_ABEAM;
  else sc += Math.cos(relN * D2R) * HIVE_AGG_FACE;
  return sc;
}

/** E4c aggressive strike: straight full-speed lines at the target's current
    and predicted position (turn clamped to the turn arc; Come to New Heading
    when the target is behind and the ship may use it). Escorts only (turns at
    the start of the move). The generic manoeuvre grid has only 0/45/90 deg
    turns, so without these the "shortest route" is not offered. No dice. */
function hiveCloseManeuvers(g, ship, T) {
  const out = [];
  const sp = ship.speed();
  if (sp <= 0 || !ship.canTurn() || ship.turnDistance() > 0) return out;
  const maxT = ship.maxTurnAngle();
  const cnhOk = !ship.profile.noCnh && sp >= 20;
  const Tn = { x: T.x + Math.cos(T.heading) * T.speed() * 0.5, y: T.y + Math.sin(T.heading) * T.speed() * 0.5 };
  for (const p of [T, Tn]) {
    const delta = norm(bearing(ship, p) - ship.heading) * R2D;
    if (Math.abs(delta) <= maxT + 1e-6) {
      out.push({ turns: Math.abs(delta) > 0.05 ? [delta] : [], dist: sp, order: null, wf: 1.0 });
    } else {
      out.push({ turns: [Math.sign(delta) * maxT], dist: sp, order: null, wf: 1.0 });
      if (cnhOk) {
        const c = Math.max(-2 * maxT, Math.min(2 * maxT, delta));
        out.push({ turns: [c / 2, c / 2], dist: sp, order: 'cnh', wf: 0.5 });
      }
    }
  }
  return out;
}

/** Can a ship at `at` shoot an enemy with a direct weapon (range and arc)? */
function hiveCanShootFrom(ship, at, enemies) {
  for (const w of ship.profile.weapons) {
    if ((w.type !== 'battery' && w.type !== 'lance') || !ship.weaponOk(w)) continue;
    const r = ship.weaponRange ? ship.weaponRange(w) : (w.range || 0);
    for (const e of enemies) {
      if (Math.hypot(e.x - at.x, e.y - at.y) <= r && inArc(w.arc || 'F', arcOf(at, e))) return true;
    }
  }
  return false;
}

/** E4c aggressive screen (escort drones): the squadron stands line abreast
    in a band between the host hive ship and the host's nearest enemy — at
    least 10 cm (tight) / 14 cm (loose) in front of the host, never behind
    it, no closer than 15 cm to that enemy, within 40 cm of the host
    (synapse 45 cm, Fleets p. 416). The nearest enemy is kept in the forward
    arc, and Lock On is preferred whenever an enemy is in range and arc
    after the move (instinct condition 5 gives the same Lock On without a
    synapse test, Fleets p. 417). Tight/loose by the threat as in 'timed'
    (luku 3.3). No dice. */
function hiveScreenAggScore(g, ship, at, enemies, P, host, hp, thr, dt, m) {
  let sc = 0;
  const ux = (thr.x - hp.x) / Math.max(0.01, dt), uy = (thr.y - hp.y) / Math.max(0.01, dt);
  const mates = ship.squad ? ship.squad.members.filter(s => s.alive) : [ship];
  const idx = Math.max(0, mates.indexOf(ship));
  const tight = P.tight.get(host.id);
  /* Depth: a band between the host and its nearest enemy — at least the
     tight/loose station radius in front of the host (never behind it) and
     no closer than HIVE_SCR_ENEMY_GAP to the enemy. Inside the band depth is
     free, so a Lock On move straight at the enemy (no turn allowed, Rulebook
     p. 47) costs nothing; the squadron spreads line abreast across the
     host-enemy line (tight 3.4 cm, loose 5.2 cm gaps as in 'timed'). */
  const R0 = tight ? HIVE_SCR_R_TIGHT : HIVE_SCR_R_LOOSE;
  const hi = Math.max(4, dt - HIVE_SCR_ENEMY_GAP);
  const lo = Math.max(3, Math.min(R0, hi - 4));
  const gap = tight ? 3.4 : 5.2;
  const row = 7, k = idx % row, nRow = Math.min(row, mates.length - (idx - k));
  const latSlot = (k - (nRow - 1) / 2) * gap;
  const rx = at.x - hp.x, ry = at.y - hp.y;
  const proj = rx * ux + ry * uy, lat = -rx * uy + ry * ux;
  if (proj < lo) sc -= (lo - proj) * 2.5;
  if (proj > hi) sc -= (proj - hi) * 2.5;
  if (proj < 3) sc -= (3 - proj) * 6;                       // never behind the host
  sc -= Math.abs(lat - latSlot) * HIVE_SCR_SLOT_W;
  const dH = Math.hypot(rx, ry);
  if (dH > HIVE_SCR_LEASH) sc -= (dH - HIVE_SCR_LEASH) * 4;
  let ne = null, dn = 1e9;
  for (const e of enemies) { const d = Math.hypot(e.x - at.x, e.y - at.y); if (d < dn) { dn = d; ne = e; } }
  if (ne) sc += Math.cos(norm(Math.atan2(ne.y - at.y, ne.x - at.x) - at.heading)) * 4;
  if (m && m.order === 'lock' && hiveCanShootFrom(ship, at, enemies)) sc += HIVE_SCR_LOCK;
  return sc;
}

/** E4c aggressive host (a hive ship with a drone screen, TULKINNAT
    T-E4c-14): the screen moves after its host (moveOrder) and no faster
    (15 cm), so a host that runs ahead of its screen, or turns its flank to
    the enemy, leaves the screen behind it for good (T-E4c-11). The host
    therefore keeps its screen in front: for every screen squadron assigned
    to it, the squadron's centre plus most of the screen's move must reach
    the band in front of the host's end position on the line to the host's
    nearest enemy (the same band depth as hiveScreenAggScore). The shortfall
    costs HIVE_EMO_SCR_W / cm, so the host slows down (half speed is its
    minimum move, Rulebook p. 44) or turns so that the screen stands between
    it and the enemy. A screen further than HIVE_EMO_SCR_FAR away is still
    catching up and does not hold the host back. No dice. */
function hiveEmoScreenScore(g, ship, at, enemies, P) {
  let thr = null, dt = 1e9;
  for (const e of enemies) { const d = Math.hypot(e.x - at.x, e.y - at.y); if (d < dt) { dt = d; thr = e; } }
  if (!thr) return 0;
  const ux = (thr.x - at.x) / Math.max(0.01, dt), uy = (thr.y - at.y) / Math.max(0.01, dt);
  const R0 = P.tight.get(ship.id) ? HIVE_SCR_R_TIGHT : HIVE_SCR_R_LOOSE;
  const need = Math.max(3, Math.min(R0, dt - HIVE_SCR_ENEMY_GAP - 4));
  const serial = g.fleetTurnSerial ? g.fleetTurnSerial[ship.fleet] : null;
  let sc = 0;
  for (const u of g.unitsOf(ship.fleet)) {
    const ms = u.members.filter(x => x.alive);
    if (!ms.length || hiveRole(ms[0]) !== 'screen' || P.screenHost.get(hiveUnitKey(ms[0])) !== ship) continue;
    let cx = 0, cy = 0;
    for (const m of ms) { cx += m.x; cy += m.y; }
    cx /= ms.length; cy /= ms.length;
    if (Math.hypot(cx - at.x, cy - at.y) > HIVE_EMO_SCR_FAR) continue;
    const reach = ms[0].unitMovedSerial === serial ? 0 : ms[0].speed() * 0.8;
    const short = need - ((cx - at.x) * ux + (cy - at.y) * uy + reach);
    if (short > 0) sc -= short * HIVE_EMO_SCR_W;
  }
  return sc;
}

/** Roolin liiketermi (korvaa auto-polun lähestymis- ja muodostelmatermit).
    contact = vihollinen jonka jalustaan reitti koskee (vain iskuryhmä). */
function hiveMoveScore(g, ship, at, enemies, role, P, contact, m) {
  let sc = 0;
  const own = g.aliveOf(ship.fleet);
  const emos = own.filter(s => s.profile.hive);
  let closest = 1e9;
  for (const e of enemies) closest = Math.min(closest, Math.hypot(e.x - at.x, e.y - at.y));

  if (role === 'emo') {
    /* luku 3.2: etene hitaasti pääjoukon mukana, keula vihollisen
       painopisteeseen; älä päädy tilanteeseen jossa vaiston ehto 2 laukeaa
       (vihollinen < 15 cm edessä) ja pidä omat laivueet synapsikantamalla. */
    sc -= Math.abs(closest - HIVE_EMO_BAND) * 1.0;
    if (closest < 20) sc -= (20 - closest) * 3;
    let cx = 0, cy = 0, ws = 0;
    for (const e of enemies) {
      const w = (P.danger.get(e.id) || 1) / (1 + Math.hypot(e.x - at.x, e.y - at.y) / 60);
      cx += e.x * w; cy += e.y * w; ws += w;
    }
    if (ws > 0) sc += Math.cos(norm(at.heading - Math.atan2(cy / ws - at.y, cx / ws - at.x))) * 5;
    if (enemies.some(e => Math.hypot(e.x - at.x, e.y - at.y) < 15 && inArc('F', arcOf(at, e)))) sc -= 12;
    const hubs = emos.filter(h => h.id !== ship.id).map(h => ({ x: h.x, y: h.y })).concat([at]);
    for (const u of g.unitsOf(ship.fleet)) {
      const ms = u.members.filter(x => x.alive && !x.profile.hive);
      if (!ms.length) continue;
      let dmin = 1e9;
      for (const m of ms) for (const h of hubs) dmin = Math.min(dmin, Math.hypot(m.x - h.x, m.y - h.y));
      if (dmin > 40) sc -= (dmin - 40) * (hiveRole(ms[0]) === 'strike' ? 0.6 : 0.4);
    }
    for (const h of emos) {
      if (h.id === ship.id) continue;
      const dd = Math.hypot(h.x - at.x, h.y - at.y);
      if (dd > 40) sc -= (dd - 40) * 0.5;
    }
    if (hiveAgg(g, ship.fleet)) sc += hiveEmoScreenScore(g, ship, at, enemies, P);
    return sc;
  }

  if (role === 'screen') {
    /* luku 3.3: laivue emon ja vihollisen välissä; tight = keskimmäinen
       jalustakontaktissa emon edessä (drone screen, Fleets s. 432, 437),
       loose = ≥ 6,5 cm välit (blast markerit eivät vuoda). Ei jahtaa. */
    let host = P.screenHost.get(hiveUnitKey(ship));
    if (!host || !host.alive) {
      host = null;
      let dh = 1e9;
      for (const h of emos) { const d = dist(h, ship); if (d < dh) { dh = d; host = h; } }
    }
    if (!host) return -closest * 1.5;
    const hp = hiveHostPos(g, host);
    let thr = null, dt = 1e9;
    for (const e of enemies) { const d = Math.hypot(e.x - hp.x, e.y - hp.y); if (d < dt) { dt = d; thr = e; } }
    if (!thr) return 0;
    if (hiveAgg(g, ship.fleet)) return hiveScreenAggScore(g, ship, at, enemies, P, host, hp, thr, dt, m);
    const ux = (thr.x - hp.x) / Math.max(0.01, dt), uy = (thr.y - hp.y) / Math.max(0.01, dt);
    const mates = ship.squad ? ship.squad.members.filter(s => s.alive) : [ship];
    const idx = Math.max(0, mates.indexOf(ship));
    const tight = P.tight.get(host.id);
    /* Korjauskierros E4B-3: asemat kaarilla emon edessä (±75°) niin, että
       koko laivue mahtuu 10 cm:n sisään. tight: sisin kaari jalusta-
       kontaktissa (keskipisteet 3,3 cm, Fleets s. 432 drone screen), välit
       3,4 cm; loose: kaaret 5,5 / 10 cm ja välit 5,2 cm — blast marker
       (1,4 cm) ei kosketa naapurin jalustaa (1,6 cm), joten se ei vuoda. */
    const R0 = tight ? 3.3 : 5.5, dR = tight ? 3.3 : 4.5, gap = tight ? 3.4 : 5.2;
    let ring = 0, left = idx, r = R0, nRing = 1;
    for (;;) {
      r = R0 + ring * dR;
      nRing = Math.max(1, Math.floor(2 * 1.31 * r / gap) + 1);
      if (left < nRing) break;
      left -= nRing; ring++;
    }
    const inRing = Math.min(nRing, mates.length - (idx - left));
    const ang = (left - (inRing - 1) / 2) * gap / r;
    const fwd = Math.cos(ang) * r, lat = Math.sin(ang) * r;
    const sx = hp.x + ux * fwd - uy * lat, sy = hp.y + uy * fwd + ux * lat;
    sc -= Math.hypot(at.x - sx, at.y - sy) * 5;
    sc += Math.cos(norm(at.heading - Math.atan2(thr.y - at.y, thr.x - at.x))) * 3;
    return sc;
  }

  if (role === 'strike') {
    const S = P.strike.get(hiveUnitKey(ship));
    let T = S && S.target && S.target.alive ? S.target : null;
    if (!T) for (const e of enemies) if (!T || dist(e, at) < dist(T, at)) T = e;
    if (!T) return 0;
    if (hiveAgg(g, ship.fleet)) return hiveStrikeAggScore(g, ship, at, enemies, own, emos, S, T, contact);
    const going = !!(S && S.go);
    /* luku 3.4: liikkeen loppu abeam vihollisen patterien suhteen. Odottava
       ja lähestyvä ryhmä painottaa asentoa enemmän: sen liike ei ratkaise
       kontaktia, joten sivuttaisliike on halpa. */
    sc += hiveAbeamScore(at, enemies) * (going ? (contact ? HIVE_ABEAM_GO : HIVE_ABEAM_CHASE) : HIVE_ABEAM_WAIT);
    /* Kraken ei koskaan jalustakontaktiin omien kanssa (ei sporeja jaettavaksi);
       Vanguard vain jos vihollisen iskuaalto on lähellä (sporejen massaus). */
    const ordNear = ship.turrets() > 0 && g.ord.some(o => o.fleet !== ship.fleet && isStrikeWave(o) &&
      Math.hypot(o.x - at.x, o.y - at.y) < 35);
    /* Korjauskierros E4B-4: Krakenille kova raja (ei koskaan muun kuin
       laivuetoverin jalustaan), eikä muukaan iskualus aja Krakenin kylkeen. */
    const kraken = ship.turrets() <= 0;
    for (const f of own) {
      if (f.id === ship.id || Math.hypot(f.x - at.x, f.y - at.y) >= SIZES.base * 2 + 0.4) continue;
      const mate = !!(ship.squad && f.squad === ship.squad);
      if (!mate && (kraken || (f.turrets() <= 0 && hiveRole(f) === 'strike'))) sc -= 80;
      else if (!ordNear) sc -= 8;
    }
    let dh = 1e9;
    for (const h of emos) dh = Math.min(dh, Math.hypot(h.x - at.x, h.y - at.y));
    /* Synapsikantama 45 cm (Fleets s. 416): testi tehdään seuraavan
       liikevaiheen alussa nykyisistä paikoista — kantaman ulkopuolella
       iskuryhmä toimii vaistolla (puoli vauhtia suoraan) eikä saa AAF:ia
       eikä Come to New Headingia. */
    if (emos.length && dh > 41) sc -= (dh - 41) * (going ? HIVE_SYN_W_GO : HIVE_SYN_W_WAIT);
    const dT = Math.hypot(T.x - at.x, T.y - at.y);
    const sp = S ? S.sp : ship.speed();
    /* kohteen ennustettu paikka sen seuraavan liikkeen jälkeen (puoli
       nopeutta nykyiseen suuntaan) — ensi vuoron kontaktin etäisyys */
    const Tn = { x: T.x + Math.cos(T.heading) * T.speed() * 0.5, y: T.y + Math.sin(T.heading) * T.speed() * 0.5 };
    const dTn = Math.hypot(Tn.x - at.x, Tn.y - at.y);
    if (going) {
      /* Kontakti ei onnistu tällä vuorolla: ensi vuoron kontaktietäisyydelle
         (Come to New Heading kääntää 180°, joten asento ei estä sitä) ja
         liikkeen loppu abeam (luku 3.4). */
      if (contact) sc += contact.id === T.id ? 60 : 38;
      else sc -= Math.max(0, (HIVE_GO_PRED ? dTn : dT) - (sp - 4)) * 1.6;
    } else {
      /* approach: yhden liikkeen päähän kohteesta (kontakti seuraavalla
         vuorolla); hold: kahden liikkeen päähän pääjoukon rinnalle tai
         eteen. Kontaktia ennen pääjoukon iskua vältetään. Muutaman
         senttimetrin poikkeama ei maksa mitään (asento ja suoja ratkaisevat). */
      let mainD = 1e9;
      for (const s of own) if (hiveRole(s) !== 'strike') mainD = Math.min(mainD, dist(s, T));
      /* lähestyessä kohde ehtii liikkua ennen hyökkäystä: varaa puolet sen
         nopeudesta (ennuste), jotta kontakti ylettyy ensi vuorolla */
      const Dh = (S && S.approach) ? Math.max(12, sp - 2 - T.speed() * HIVE_AP_LEAD)
        : Math.max(sp + 12, Math.min(2 * sp - 4, mainD + 3));
      /* liian kaukana: pääjoukko etenee 15 cm/vuoro, joten iskuryhmä ehtii
         (vino, abeam-asentoinen eteneminen kelpaa); liian lähellä: kallis */
      const err = Math.max(0, Math.abs(dT - Dh) - HIVE_DH_SLACK);
      sc -= err * (dT > Dh ? 0.8 : 1.4);
      if (contact) sc -= 20;
      /* Suojassa (luku 3.4 "pääjoukon rinnalla/edessä suojassa"): odottava
         iskuryhmä ei ole vihollisen tykkien lähin tyranidialus — muun kuin
         lähimmän kohteen ampuminen vaatii Ld-testin (Rulebook s. 60). */
      sc -= hiveCoverPenalty(ship, at, enemies, own) * HIVE_COVER_W;
    }
    return sc;
  }
  return null;
}

/** Tarvitseeko iskuryhmä seuraavalla vuorolla All Ahead Fullin tai Come to
    New Headingin päästäkseen kontaktiin (luku 3.4: Brace estää muut käskyt,
    Rulebook s. 47)? */
function hiveStrikeNeedsOrders(g, ship) {
  const P = hivePlan(g, ship.fleet);
  const S = P.strike.get(hiveUnitKey(ship));
  /* Korjauskierros E4B-5: poikkeus koskee vain hyökkäävää yksikköä (go)
     joka on synapsikantamalla (45 cm, Fleets s. 416) — vaistolla toimiva ei
     saa AAF:ia eikä Come to New Headingia muutenkaan, eikä odottava tai
     lähestyvä ryhmä tarvitse niitä. */
  if (!S || (!S.go && !hiveAgg(g, ship.fleet))) return false;   // E4c aggressive: also while advancing
  if (!g.aliveOf(ship.fleet).some(h => h.profile.hive && dist(h, ship) <= 45)) return false;
  const foes = g.aliveOf(g.other(ship.fleet));
  let T = S && S.target && S.target.alive ? S.target : null;
  if (!T) for (const e of foes) if (!T || dist(e, ship) < dist(T, ship)) T = e;
  if (!T) return false;
  const members = g.unitOf ? g.unitOf(ship) : [ship];
  let d = 1e9;
  for (const m of members) if (m.alive) d = Math.min(d, dist(m, T));
  d -= SIZES.base * 2;
  const sp = ship.speed();
  if (d <= 0.5) return false;                         // kontaktissa: iskee vuoron alussa
  /* Kohde liikkuu ennen seuraavaa liikettämme vain jos Brace tarjotaan
     omalla vuorollamme (esim. vihollisen ordnance omassa ordnance-
     vaiheessamme); vihollisen ampumavaiheessa tarjottu Brace edeltää
     suoraan omaa liikettämme (korjauskierros E4B-5: aiempi oletus "kohde
     liikkuu aina puoli nopeutta poispäin" ennusti AAF-tarpeen väärin).
     Blast markerit hidastavat 5 cm (Rulebook s. 69). */
  const slow = (g.blast || []).some(b => dist(b, T) < SIZES.base * 2 + SIZES.blast + 0.5) ? 5 : 0;
  const dEff = d + (g.activeFleet === ship.fleet ? T.speed() * 0.5 : 0) + slow;
  if (dEff > sp && d <= sp + 18) return true;         // All Ahead Full (4D6) tarvitaan
  const rel = Math.abs(norm(bearing(ship, T) - ship.heading)) * R2D;
  return dEff <= sp && rel > ship.maxTurnAngle() + 10; // kohde takana: Come to New Heading
}

/** Emon laukaisusuunnitelma (luku 3.5): hävittäjät nollaavat vihollisen
    ordnancen (torjunta jokaista uhkaavaa aaltoa/salvoa vastaan, CAP emolle
    jos vihollisella on ≥ 4 hangaaria), loput rynnäkköveneinä vaarallisimpaan
    alukseen iskuryhmän kanssa — tai miinoiksi kun vihollinen on ≤ 2 liikkeen
    päässä emoista. fighterShare (jos annettu) pakottaa hävittäjäosuuden. */
function hiveCraftPlan(g, ship, n, enemies, doc) {
  const pool = [];
  for (const bw of ship.profile.weapons) {
    if (bw.type !== 'bay' || !ship.weaponOk(bw)) continue;
    for (const c of (bw.craft || [])) if (!pool.includes(c)) pool.push(c);
  }
  if (!pool.length || n <= 0 || !enemies.length) return null;
  const P = hivePlan(g, ship.fleet);
  const fighterKey = pool.find(k => roleOfCraft(k) === 'fighter') ||
    pool.find(k => B.craftActsAsFighter(k)) || null;
  const strikeKey = pool.find(k => roleOfCraft(k) === 'assault') ||
    pool.find(k => roleOfCraft(k) === 'bomber') || pool.find(k => roleOfCraft(k) === 'both') || null;
  const fSpeed = fighterKey ? (CRAFT[fighterKey].speed || 20) : 20;
  const enemyBays = enemyBayCount(g, ship.fleet);
  const potential = enemyOrdnancePotential(g, ship.fleet);
  /* jo matkalla olevat omat torjujat uhkaa kohden */
  const assigned = new Map();
  for (const o of g.ord) {
    if (o.fleet !== ship.fleet || o.kind !== 'craft' || !o.interceptId) continue;
    assigned.set(o.interceptId, (assigned.get(o.interceptId) || 0) +
      o.markers.filter(mm => B.craftActsAsFighter(mm.craft)).length);
  }
  const protectedRole = (s) => s && (s.profile.hive || hiveRole(s) === 'screen');
  /* Torjunnan tarve: vain markerit jotka hävittäjä poistaa kannattavasti —
     torpedosalvo (yksi hävittäjä vie koko salvon, Rulebook s. 81) ja
     ei-resilient iskukone. Puhdas hävittäjä ei uhkaa aluksia (vaihto 1:1 ei
     tee vahinkoa), ja resilient / hävittäjänä toimiva iskukone (Thunderhawk)
     selviää 4+:lla ja ampuu hävittäjän alas (s. 86) — niitä vastaan emon CAP
     riittää ja hangaarit tekevät rynnäkköveneinä enemmän (T-E4b-4). */
  const killable = (o) => o.kind === 'torp' ? 1 : (o.markers || []).filter(mm => {
    const c = CRAFT[mm.craft];
    return c && c.role !== 'fighter' && !c.resilient && !c.fighter;
  }).length;
  const threats = ordnanceThreats(g, ship.fleet)
    .filter(t => dist(ship, t.marker) <= fSpeed * 3 + 10)
    .map(t => ({ t, need: Math.max(0, killable(t.marker) - (assigned.get(t.marker.id) || 0)),
      pri: (isStrikeWave(t.marker) ? 2 : 0) + (protectedRole(t.target) ? 1 : 0) }))
    .filter(x => x.need > 0)
    .sort((a, b) => (b.pri - a.pri) || (a.t.eta - b.t.eta));
  const capNeed = (fighterKey && enemyBays >= 4) ? Math.max(0, 2 - g.capMarkersFor(ship)) : 0;
  /* Varanto ja CAP muille kuin emolle vain sellaisia koneita vastaan, jotka
     hävittäjä poistaa kannattavasti (killable). */
  const killBays = enemyKillableBayCount(g, ship.fleet);
  /* Todennäköiset kohteet: vihollisen kantoaluksen lähin oma (muu kuin emo)
     alus saa yhden CAP-hävittäjän (Rulebook s. 81-82), jos se on tämän
     laukaisun lennon päässä eikä sillä vielä ole CAP:ia. Iskukoneet iskevät
     useimmiten laukaisuvuorollaan, jolloin vain CAP ehtii väliin. */
  const capHosts = [];
  if (HIVE_CAP_ESCORTS && fighterKey && killBays >= 4 && doc.fighterShare == null) {
    const own = g.aliveOf(ship.fleet);
    for (const c of g.aliveOf(g.other(ship.fleet))) {
      if (!c.profile.weapons.some(w => w.type === 'bay' && c.weaponOk(w))) continue;
      let best = null, bd = 1e9;
      for (const s2 of own) { if (s2.profile.hive || s2.hulk) continue; const d = dist(s2, c); if (d < bd) { bd = d; best = s2; } }
      if (!best || bd > 70 || capHosts.includes(best) || g.capMarkersFor(best) > 0) continue;
      if (dist(ship, best) > HIVE_CAP_REACH * fSpeed + SIZES.base * 2) continue;
      capHosts.push(best);
    }
  }
  let nF;
  if (doc.fighterShare != null) nF = Math.round(doc.fighterShare * n);
  else {
    const need = threats.reduce((k, x) => k + x.need, 0);
    const reserve = killBays > 0 ? Math.round(n * Math.min(HIVE_RESERVE_MAX, killBays / (killBays + 8))) : 0;
    nF = capNeed + capHosts.length + Math.max(need, reserve);
  }
  if (!fighterKey) nF = 0;
  if (!strikeKey) nF = n;
  nF = Math.max(0, Math.min(n, nF));
  const fill = (k, c) => Array.from({ length: c }, () => k);
  const waves = [];
  let left = nF;
  if (capNeed > 0 && doc.fighterShare == null && left > 0) {
    const k = Math.min(capNeed, left);
    waves.push({ mix: fill(fighterKey, k), mission: 'cap', target: ship, host: ship });
    left -= k;
  }
  for (const h of capHosts) {
    if (left <= 0) break;
    waves.push({ mix: [fighterKey], mission: 'cap', target: h, host: h });
    left -= 1;
  }
  for (const x of threats) {
    if (left <= 0) break;
    const k = Math.min(left, x.need);
    waves.push({ mix: fill(fighterKey, k), mission: 'intercept', target: x.t.target || P.target || enemies[0], intercept: x.t.marker });
    left -= k;
  }
  /* Varanto: yksittäisinä hävittäjinä vihollisen kantoaluksia lähimpien
     omien alusten eteen (hiveScreenPoint) — iskukoneet iskevät useimmiten
     laukaisuvuorollaan, ja vain reitillä oleva hävittäjä ehtii väliin
     (Rulebook s. 81). Ilman hive-varantoa yksi aalto kuten ennen. */
  if (left > 0 && HIVE_SCREEN_SPLIT) {
    for (let i = 0; i < left; i++) {
      waves.push({ mix: [fighterKey], mission: 'intercept', target: P.target || enemies[0], intercept: null, slot: i, slots: left });
    }
    left = 0;
  }
  if (left > 0) waves.push({ mix: fill(fighterKey, left), mission: 'intercept', target: P.target || enemies[0], intercept: null });
  let nS = n - nF;
  if (nS > 0 && P.mines) {
    /* Miinat: puolet rynnäkköveneistä emon eteen lähestyvän vihollisen reitille. */
    const nM = Math.ceil(nS / 2);
    const slots = Math.max(1, Math.ceil(nM / 3));
    let rest = nM;
    for (let i = 0; i < slots; i++) {
      const k = Math.ceil(rest / (slots - i));
      waves.push({ mix: fill(strikeKey, k), mission: 'mine', target: P.target || enemies[0], slot: i, slots });
      rest -= k;
    }
    nS -= nM;
  }
  if (nS > 0) {
    /* Kohde: iskuryhmän kohde jos ryhmä on hyökkäämässä (ajoitus), muuten
       vaarallisin lyhyen lennon päässä (rynnäkkövene 15 cm per vaihe). */
    let target = null, best = -1e9;
    for (const s of g.aliveOf(ship.fleet)) {
      if (hiveRole(s) !== 'strike') continue;
      const S = P.strike.get(hiveUnitKey(s));
      if (S && (S.go || S.approach) && S.target && S.target.alive) {
        const sc = (P.danger.get(S.target.id) || 0) / (1 + dist(ship, S.target) / 40);
        if (sc > best) { best = sc; target = S.target; }
      }
    }
    for (const e of enemies) {
      const sc = (P.danger.get(e.id) || 0) / (1 + dist(ship, e) / 40);
      if (sc > best * 1.3) { best = sc; target = e; }
    }
    waves.push({ mix: fill(strikeKey, nS), mission: 'strike', target: target || P.target || enemies[0] });
  }
  return waves.length ? { waves } : null;
}

const AI = {

  /** ehjin ja iskukykyisin liikkuu ensin — Command check -ketju katkeaa herkästi */
  moveOrder(g, ships) {
    let ranked = ships.slice().sort((a, b) =>
      (b.hits / b.hitsMax + (b.crippled ? 0 : 1)) - (a.hits / a.hitsMax + (a.crippled ? 0 : 1)));
    /* E4b preset hive: emot liikkuvat ensin, sitten suoja (asettuu emon
       eteen) ja viimeisenä iskuryhmä. Tyranidien käskyt eivät vaadi Command
       checkiä (synapsi/vaisto), joten järjestys vaikuttaa vain geometriaan. */
    if (ranked.length && isHive(g, ranked[0].fleet)) {
      const pr = { emo: 0, screen: 1, strike: 2, line: 3 };
      /* Iskulaivueessa kohdettaan lähimpänä oleva liikkuu ensin: laivueen
         ensimmäinen alus päättää laivueen käskyn (engine.js moveUnit), joten
         kontaktiin ylettyvän on päätettävä (pelaajan vapaa valinta). */
      const P = hivePlan(g, ranked[0].fleet);
      const tgtD = (s) => {
        if (hiveRole(s) !== 'strike') return 0;
        const S = P.strike.get(hiveUnitKey(s));
        return S && S.target && S.target.alive ? dist(s, S.target) : 0;
      };
      ranked = ranked.map((s, i) => ({ s, i, d: tgtD(s) }))
        .sort((a, b) => (pr[hiveRole(a.s)] - pr[hiveRole(b.s)]) || (a.d - b.d) || (a.i - b.i)).map(x => x.s);
    }
    /* AI-turnaus kierros 3, orderFirst 'value': epäonnistunut Command check peruu laivaston loput käskyt
       (RB s. 47-48), joten käskyä haluavat alukset liikkuvat käskyn arvon mukaisessa järjestyksessä
       (arvio planMove-luotaimella: paras suunnitelma − paras käskytön). Ei kuluta noppaa. */
    if (ranked.length && docOf(g, ranked[0].fleet).orderFirst === 'value' && !isHive(g, ranked[0].fleet)) {
      const val = new Map();
      for (const s of ranked) {
        let v = 0;
        const p = AI.planMove(g, s, { probe: true });
        if (p && p.order && p._plainScore != null) v = Math.max(0, p._bestScore - p._plainScore);
        val.set(s.id, v);
      }
      ranked = ranked.map((s, i) => ({ s, i })).sort((a, b) => (val.get(b.s.id) - val.get(a.s.id)) || (a.i - b.i)).map(x => x.s);
    }
    const error = ranked.length ? skillError(g, ranked[0].fleet) : 0;
    if (error <= 0) return ranked;
    return ranked.map((ship, index) => ({
      ship,
      score: -index + g.dice.range(-error * ranked.length, error * ranked.length)
    })).sort((a, b) => b.score - a.score).map(x => x.ship);
  },

  /** ctx (valinnainen, E3):
        mates       laivuetoverit: liike pidetään muodostelmassa (Rulebook s. 96,
                    lenkit enintään 15 cm). Vielä liikkumattoman toverin oletetaan
                    siirtyvän samalla vektorilla kuin tämä alus.
        forceOrder  laivueen jo päätetty käsky (tai null): seuraaja valitsee vain
                    tämän käskyn liikkeistä eikä tee omaa käskypäätöstä.
        probe       ei noppia eikä virheitä (synapsikohteiden arvio). */
  planMove(g, ship, ctx) {
    ctx = ctx || null;
    const probe = !!(ctx && ctx.probe);
    const forced = !!(ctx && Object.prototype.hasOwnProperty.call(ctx, 'forceOrder'));
    const mistake = (w) => !probe && makesMistake(g, ship.fleet, w);
    const enemies = g.enemiesOf(ship);
    const plan = { order: null, heading: ship.heading, dist: null, board: false, ram: null };
    if (!enemies.length) {
      plan.heading = bearing(ship, CENTER);
      return plan;
    }

    const doc = docOf(g, ship.fleet);
    /* E4 disengage 'auto': irtautuva yksikkö ajaa poispäin vihollisesta kohti
       lähintä reunaa; reunan yli ajo on irtautuminen (Rulebook s. 56). */
    /* RB s. 57: escort-laivue irtautuu yhtenä, capital-laivueen alukset
       erikseen — capital-alus arvioi vain oman tilansa. */
    const retreatUnit = (ctx && ctx.unit && ctx.unit.length > 1 && ship.profile.type === 'Escort') ? ctx.unit : [ship];
    const retreat = doc.disengage === 'auto' && !probe && AI.wantsDisengage(g, retreatUnit);
    /* E4b preset hive (luku 3): roolin liike korvaa auto-polun lähestymis- ja
       muodostelmatermit; eksplisiittinen range-kytkin ohittaa sen. */
    const hiveR = isHive(g, ship.fleet) ? hiveRole(ship) : null;
    const hiveMove = !!hiveR && hiveR !== 'line' && doc.range === 'auto' && !retreat;
    const HP = hiveMove ? hivePlan(g, ship.fleet) : null;
    let prime = enemies.slice().sort((a, b) => docTargetScore(g, ship, b) - docTargetScore(g, ship, a))[0];
    /* AI-turnaus kierros 5, movePrime 'focus': pääkohde = laivaston tulen arvokkain kohde (hitValue). */
    if (doc.movePrime === 'focus' && !isHive(g, ship.fleet)) {
      let bv = 0, bf = null;
      const own = g.aliveOf(ship.fleet);
      for (const e of enemies) {
        let h = 0, hl = 0;
        for (const s of own) for (const w of s.profile.weapons) { const x = expectedHitsVs(g, s, w, e); h += x; if (w.type === 'lance') hl += x; }
        if (h <= 0) continue;
        const v = hitValue(e, h, 0.3, hl / h);
        if (v > bv) { bv = v; bf = e; }
      }
      if (bf) prime = bf;
    }
    if (mistake(0.45)) prime = g.dice.pick(enemies);

    /* -------- 1. boarding: vain jos se voittaa menetetyn tulituksen -------- */
    /* K3 (KALIBROINTI_2a): jokaisen kontaktin boarding-odotusarvo samalla
       kaavalla kuin moottorin boardingAction. P1: hyökkääjän käsky ja
       sporepilven blast marker ennustetaan boardingPlanStatella (laivueen
       Bracessa oleva seuraaja on erikoiskäskyllä, liikkuva alus saa markerin
       sporealuksen kylkeen). */
    const bst = boardingPlanState(g, ship, forced, ctx && ctx.forceOrder);
    const contacts = enemies.filter(e => dist(e, ship) < SIZES.base * 2 + 0.6)
      .map(e => ({ target: e, choice: ship.faction === 'ork' ? orkBoardingChoice(g, ship, e) : null,
        exp: (doc.board === 'auto' || doc.board === 'crippled') ? boardingExpectation(g, ship, e, bst.aOrders, bst.aBlast) : null }))
      .sort((a, b) => ship.faction === 'ork'
        ? ((b.choice && b.choice.utility - b.choice.opportunity) || -99) -
          ((a.choice && a.choice.utility - a.choice.opportunity) || -99)
        : ((b.exp ? b.exp.ev : -99) - (a.exp ? a.exp.ev : -99)));
    /* E4 board: 'never' ei boardaa koskaan omasta valinnastaan, 'always'
       boardaa aina kontaktissa (kohde target-kytkimen mukaan). */
    if (doc.board === 'always' && contacts.length > 1) {
      contacts.sort((a, b) => docTargetScore(g, ship, b.target) - docTargetScore(g, ship, a.target));
    }
    /* E4b: emo ei boardaa omasta valinnastaan — boardaava alus ei laukaise
       (luku 3.2: laukaise joka vuoro). */
    const boardAuto = doc.board === 'auto' || doc.board === 'crippled';
    const emoNoBoard = hiveMove && hiveR === 'emo' && boardAuto;
    /* E4b T-E4b-9 (kova raja): Kraken ei jää jalustakontaktiin muun kuin
       laivuetoverin kanssa — boardaava alus pysyy paikallaan (dist 0), joten
       se ei boardaa omasta valinnastaan, jos paikalla on jo muu oma alus
       kiinni (liikkeen pisteytys antaa saman kiellon −80:llä). */
    const krakenNoBoard = hiveMove && hiveR === 'strike' && boardAuto && ship.turrets() <= 0 &&
      g.aliveOf(ship.fleet).some(f => f !== ship && !(ship.squad && f.squad === ship.squad) &&
        dist(f, ship) < SIZES.base * 2 + 0.4);
    const contact = (contacts.length && doc.board !== 'never' && !retreat && !emoNoBoard && !krakenNoBoard)
      ? contacts[0] : null;
    if (contact) {
      /* K3: negatiivinen odotusarvo kieltää boardauksen kaikilta faktioilta
         (board 'auto'); orkit punnitsevat lisäksi menetettyä tulitusta
         (orkBoardingChoice). 'always' pakottaa yhä. Aiempi ehto
         "omat HP >= kohteen HP + turretit − 1" ei tuntenut tyranidin ×2:ta
         eikä 2D6-korkeinta, ja 1 HP:n escortit boardasivat Vanguardeja. */
      const positive = !contact.exp || contact.exp.ev > 0;
      /* AI v3 board 'crippled': vain jo vaurioitunutta (crippled), blast markerin alla olevaa tai kilvetöntä kohdetta. */
      const weak = doc.board !== 'crippled' || contact.target.crippled || g.blastContact(contact.target) > 0 ||
        contact.target.shields() <= 0;
      /* AI-turnaus kierros 8, boardCost 'fire': odotusarvon on ylitettävä menetetty tuli ja laukaisu. */
      const costOk = !(doc.boardCost === 'fire' && boardAuto && ship.faction !== 'ork' && contact.exp) ||
        contact.exp.ev > boardOpportunity(g, ship, enemies);
      const worth = doc.board === 'always' ? true
        : (positive && weak && costOk && (ship.faction === 'ork' ? contact.choice.take : true));
      /* RL-KOUKKU: boardaus kontaktissa on pelaajan valinta (Rulebook s. 89). Opettajan nimiö = worth;
         koukku saa kontaktin (target, exp, choice) ja palauttaa true/false. Ei kuluta noppaa. */
      let doBoard = worth && !mistake(0.55);
      if (!probe && AI.hooks && AI.hooks.board) {
        const r = AI.hooks.board(g, ship, contact, worth, { enemies, doc, forced });
        if (r === true || r === false) doBoard = r;
      }
      if (doBoard) {
        plan.board = true;
        plan.boardPrefer = contact.target;
        /* P1: 'auto'-päätös vahvistetaan julistushetkellä (AI.confirmBoarding). */
        plan.boardCheck = boardAuto;
        plan.intent = 'board-favourable';
        plan.order = forced ? ctx.forceOrder : 'br';   // pysytään paikallaan kontaktissa
        plan.dist = 0;
        plan.heading = ship.heading;
        return plan;
      }
    }

    /* -------- 2. ramming: orkkien erikoisuus --------
       All Ahead Full ei salli käännöstä, joten rammaus onnistuu vain jos
       kohde on käytännössä suoraan keulassa: lasketaan poikkeama kurssilta. */
    /* E4 ram: 'never' ei rammaa koskaan; 'always' rammaa kaikilla faktioilla
       aina kun kohde on keulassa ulottuvilla ja Ld-testin läpäisyn
       todennäköisyys on vähintään 30 % ("Ld riittää yrittämään"). */
    if (!ship.crippled && !g.orderFailed[ship.fleet] && !ship.ordersLocked() &&
        (!forced || ctx.forceOrder === 'aaf') && doc.ram !== 'never' && !retreat) {
      const always = doc.ram === 'always' || doc.ram === 'capitals';
      const ramCands = always
        ? enemies.filter(e => doc.ram !== 'capitals' || (e.profile.type !== 'Escort' && e.hitsMax >= 4))
            .sort((a, b) => docTargetScore(g, ship, b) - docTargetScore(g, ship, a))
        : ship.faction === 'ork' ? enemies.slice().sort((a, b) => {
          const ar = orkRamChoice(g, ship, a), br = orkRamChoice(g, ship, b);
          return br.utility - ar.utility;
        }) : [];
      const ramLd = g.leadershipFor ? g.leadershipFor(ship) : ship.ld();
      for (const e of ramCands) {
        const rel = norm(bearing(ship, e) - ship.heading);
        const d = dist(ship, e);
        const lateral = Math.abs(Math.sin(rel)) * d;
        const reach = ship.speed() + 4;                  // 2D6 ≥ 2, käytännössä varma
        const take = always
          ? nd6PassProbability(g.ramLeadershipDice ? g.ramLeadershipDice(ship, e) : 2, ramLd) >= 0.3
          : orkRamChoice(g, ship, e).take;
        const feasible = d <= reach && d > SIZES.base * 2 && Math.abs(rel) * R2D < 60 && lateral < SIZES.base * 2;
        let doRam = feasible && take && !mistake(0.45);
        /* RL-KOUKKU: rammaus on pelaajan valinta (Rulebook s. 85); opettajan nimiö = take. Ei kuluta noppaa. */
        if (feasible && !probe && AI.hooks && AI.hooks.ram) {
          const r = AI.hooks.ram(g, ship, e, take, { enemies, doc, ramLd, d, rel, lateral });
          if (r === true || r === false) doRam = r;
        }
        if (doRam) {
          plan.ram = e;
          plan.intent = always ? 'ram-doctrine' : 'ram-positive-ev';
          plan.order = 'aaf';
          plan.heading = ship.heading;
          plan.dist = 999;
          return plan;
        }
      }
    }

    /* -------- 3. pisteytä kaikki manööverit --------
       Command check voi epäonnistua, ja epäonnistuminen katkaisee KOKO
       laivaston käskyt tältä vuorolta. Siksi jokainen käsky arvotetaan
       odotusarvona: P × (käsky onnistuu) + (1−P) × (tavallinen liike)
       − (1−P) × muiden alusten menettämien käskyjen arvo.               */
    const passProb = (ld) => ({ 2: .028, 3: .083, 4: .167, 5: .278, 6: .417,
                                7: .583, 8: .722, 9: .833, 10: .917 })[Math.max(2, Math.min(10, ld))] || .5;
    /* Laivueen Command check (Rulebook s. 95): laivueen Ld ja under fire jos
       yksikin jäsen on blast markerissa. */
    const unit = ctx && ctx.unit && ctx.unit.length > 1 ? ctx.unit : null;
    let ld = unit && g.unitLd ? g.unitLd(unit) : ship.ld();
    const underFire = unit && g.unitBlastPenalty ? g.unitBlastPenalty(unit)
      : (g.blastLdPenalty ? g.blastLdPenalty(ship) : (g.blastContact(ship) > 0 ? 1 : 0));
    if (underFire > 0) ld -= 1;
    if (g.enemyOnOrders(ship.fleet)) ld += 1;
    /* Fleets s. 416: synaptic controlin alla oleva bio-alus saa käskyn ilman
       toista Command checkiä (A1-L14) — Ld:ttömän dronen "Ld 1" ei saa
       painaa käskyjen arvoa nollaan. */
    /* E4b: synapsikohteiden arviossa (probe) preset olettaa ohjauksen —
       ohjattu bio-alus saa käskyn ilman testiä, joten käskyn arvo on täysi. */
    const P = (ship.rules.instinctive && (ship.underSynapse || (hiveMove && probe))) ? 1 : passProb(Math.min(10, ld));
    /* Ketjun hinta lasketaan komentoyksiköistä (R1 F10): laivue on yksi
       käsky. Ilman laivueita yksiköt = alukset, joten luku on sama kuin ennen. */
    const chainFix = docOf(g, ship.fleet).chain === 'fix';   // AI-turnaus kierros 8
    const stillToMove = m => m.alive && !m.disengaged && !(m.movedThisTurn > 0) && !m.braceLock && !(m.ordersLocked && m.ordersLocked());
    const pending = g.unitsOf
      ? g.unitsOf(ship.fleet).filter(u => !u.members.includes(ship) && !u.members.some(m => m.orders) && (!chainFix || u.members.some(stillToMove))).length
      : g.aliveOf(ship.fleet).filter(s => s.id !== ship.id && !s.orders && (!chainFix || stillToMove(s))).length;
    const chainCost = 2.6 * pending;

    let opts = maneuvers(g, ship);
    /* E4b preset hive: emo ei koskaan All Ahead Fullia (luku 3.2), ja kun
       ordnance kaipaa latausta, Reload Ordnance on aina etusijalla — se
       sallii tavallisen liikkeen, joten muut käskyliikkeet jätetään pois.
       Iskuryhmä saa hyökkäysvuorollaan kontaktiliikkeet kohteeseensa. */
    const emoReload = hiveMove && hiveR === 'emo' && (!ship.torpLoaded || !ship.bayLoaded) &&
      ship.profile.weapons.some(w => (w.type === 'torpedo' || w.type === 'bay') && ship.weaponOk(w)) &&
      !g.orderFailed[ship.fleet] && !ship.ordersLocked();
    if (hiveMove && hiveR === 'emo') opts = opts.filter(m => m.order !== 'aaf' && (!emoReload || !m.order));
    /* hulkOrder (rules.js): space hulkin käskylinja; 'auto' ei muuta mitään. */
    const hulkLine = ship.profile.moveMode === 'hulk' && doc.hulkOrder && doc.hulkOrder !== 'auto' ? doc.hulkOrder : null;
    const hulkReload = hulkLine === 'reload' && (!ship.torpLoaded || !ship.bayLoaded) &&
      ship.profile.weapons.some(w => (w.type === 'torpedo' || w.type === 'bay') && ship.weaponOk(w)) &&
      !g.orderFailed[ship.fleet] && !ship.ordersLocked();
    if (hulkReload) opts = opts.filter(m => !m.order);
    if (hiveMove && hiveR === 'strike') {
      const S = HP.strike.get(hiveUnitKey(ship));
      if (S && S.go && S.target && S.target.alive) opts = opts.concat(hiveContactManeuvers(g, ship, S.target));
      /* E4c aggressive: contact lines to every enemy within a normal move and
         straight full-speed lines at the target (shortest route). */
      if (hiveAgg(g, ship.fleet)) {
        const T = S && S.target && S.target.alive ? S.target : null;
        for (const e of enemies) {
          if (e !== T && dist(ship, e) - SIZES.base * 2 <= ship.speed() + 2) opts = opts.concat(hiveContactManeuvers(g, ship, e));
        }
        if (T) opts = opts.concat(hiveCloseManeuvers(g, ship, T));
      }
    }
    /* Kontaktiaseen isku liikkeen aikana on mahdollinen vain jos alus ei iske
       jo vuoron alussa (jalustakontaktissa, engine.js moveShip) ja on vielä
       iskukykyinen (Fleets s. 419-420: kerran vuorossa, ei crippledinä). */
    const hiveCanStrike = hiveMove && hiveR === 'strike' && !ship.crippled && !ship.clawPrey &&
      ship.contactAttackSerial !== (g.fleetTurnSerial ? g.fleetTurnSerial[ship.fleet] : null) &&
      hasContactWeapons(ship) && !enemies.some(e => dist(e, ship) < SIZES.base * 2 + 0.6);
    if (forced) {
      const want = ctx.forceOrder || null;
      const same = opts.filter(m => (m.order || null) === want);
      opts = same.length ? same : opts.filter(m => !m.order);
    }
    /* Muodostelma (Rulebook s. 96): jokaisen laivueen aluksen pitää olla
       enintään 15 cm päässä toisesta (ketju). Jo liikkuneen toverin paikka on
       lopullinen; liikkumattoman oletetaan tekevän saman manööverin omasta
       asemastaan (sama käsky koskee koko laivuetta, s. 95). Arvioidaan koko
       laivueen ketju — esim. All Ahead Full ilman käännöksiä hajottaa eri
       suuntiin osoittavat alukset. Raja 13 cm jättää 2 cm varaa. */
    const mates = ctx && ctx.mates && ctx.mates.length ? ctx.mates : null;
    const movedSerial = g.fleetTurnSerial ? g.fleetTurnSerial[ship.fleet] : null;
    const mateAt = (f, m) => {
      if (f.unitMovedSerial === movedSerial) return f;
      const sp = f.speed();
      let d = m.dist;
      if (m.order === 'aaf') d = sp + Math.max(0, m.dist - ship.speed());
      else if (m.order === 'br' || m.burn) d = Math.min(d, Math.floor(sp / 2));
      else d = Math.max(Math.ceil(sp / 2), Math.min(sp, d));
      return project(f, m.turns, d, m.absolute, m.burn, slideOf(m));
    };
    /* Ensi vuoron ennuste: jokainen ajaa vähimmäismatkansa (puolet nopeudesta)
       suoraan nykyiseen suuntaansa. Eri suuntiin osoittavat alukset
       erkanevat, vaikka ovat nyt lähellä — siksi suunnat pidetään linjassa. */
    const ahead = (q, f) => {
      const d = Math.ceil(f.speed() / 2);
      return { x: q.x + Math.cos(q.heading) * d, y: q.y + Math.sin(q.heading) * d };
    };
    /* Ketjun pisin välttämätön lenkki (pienimmän virittävän puun suurin
       särmä): muodostelma on ehjä kun se on enintään 15 cm (s. 96). */
    const bottleneck = (pts) => {
      const n = pts.length;
      if (n < 2) return 0;
      const best = new Array(n).fill(Infinity), used = new Array(n).fill(false);
      best[0] = 0;
      let worst = 0;
      for (let k = 0; k < n; k++) {
        let i = -1;
        for (let j = 0; j < n; j++) if (!used[j] && (i < 0 || best[j] < best[i])) i = j;
        used[i] = true;
        worst = Math.max(worst, best[i]);
        for (let j = 0; j < n; j++) {
          if (used[j]) continue;
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < best[j]) best[j] = d;
        }
      }
      return worst;
    };
    /* E4c aggressive strike: escort-sized melee drones turn up to 90 deg at
       the start of their move (Rulebook p. 44), so a mate that has not moved
       yet follows the leader (towards its end point, up to its speed)
       instead of copying the leader's manoeuvre from its own heading — the
       copy made every charge of a spread squadron look like a formation
       break. Headings are free next turn, so no future-heading term. */
    const followMates = hiveMove && hiveR === 'strike' && ship.turnDistance() === 0 && hiveAgg(g, ship.fleet);
    const mateFollow = (f, at) => {
      if (f.unitMovedSerial === movedSerial) return f;
      const d = Math.hypot(at.x - f.x, at.y - f.y);
      const step = Math.min(f.speed(), Math.max(0, d - 3.5));
      return d > 1e-6 ? { x: f.x + (at.x - f.x) / d * step, y: f.y + (at.y - f.y) / d * step } : { x: f.x, y: f.y };
    };
    const formationPenalty = (m, at) => {
      const pts = mates.map(f => (followMates ? mateFollow(f, at) : mateAt(f, m)));
      const own = pts.reduce((b, o) => Math.min(b, Math.hypot(o.x - at.x, o.y - at.y)), 1e9);
      const worst = Math.max(own, bottleneck(pts.concat([at])));
      const fut = pts.map((q, i) => ahead(q, mates[i])).concat([ahead(at, ship)]);
      const futWorst = followMates ? 0 : bottleneck(fut);
      /* Muodostelman rikkominen on sallittua mutta epätoivottavaa: sakko on
         muita liiketermejä suurempi mutta pienempi kuin pöydältä putoaminen
         tai reuna-ansa. */
      return (worst > 13 ? (worst - 13) * 25 + (worst > 15 ? 60 : 0) : 0) +
        (futWorst > 14 ? (futWorst - 14) * 15 : 0);
    };
    /* E4 disengage 'auto' (Rulebook s. 56): irtautuva yksikkö hakeutuu
       reunalle ja pois vihollisen 15 cm:n säteeltä (−1 Ld per alus/markeri).
       Reunan yli ajo on irtautuminen, joten se on tässä paras tulos. */
    /* 4b: haetaanko taistelua (Fleet Engagement, auto-range). Ei kuluta noppaa. */
    const fightMode = doc.range === 'auto' && seeksBattle(g, ship.fleet);
    /* A2-L20: ordnance-väistön paino (luku 4.4). */
    /* E4c aggressive strike: a 1-hit melee drone that runs into an attack
       craft wave loses itself but the wave attacks once and is removed
       (Rulebook p. 75, 79) — the charge goes through ordnance at a quarter
       of the usual avoidance weight. */
    const ordAvoid = (doc.range === 'close' || doc.ram === 'always' || doc.ram === 'capitals') ? (doc.ordAvoid === 'keep' ? 0.5 : 0) : (doc.range === 'kite' ? 4
      : (hiveMove && hiveR === 'strike' && hiveAgg(g, ship.fleet) ? 0.25 : 1));
    /* AI-turnaus kierros 2: geometry 'armour' = odotetut osumat panssarin suunnan mukaan;
       rejoin 'on' = kohteeton alus (ei vihollista kantama + nopeus + 10 cm sisällä) palaa taisteluun. */
    /* kierros 5: cohesion (omien keskipiste ilman tätä alusta) ja anticipate (vihollisen ennakoitu asema) */
    const ownOthers = doc.cohesion === 'on' && !hiveMove && !retreat ? g.aliveOf(ship.fleet).filter(f => f.id !== ship.id && !f.disengaged) : [];
    const centroid = ownOthers.length ? { x: ownOthers.reduce((n, f) => n + f.x, 0) / ownOthers.length, y: ownOthers.reduce((n, f) => n + f.y, 0) / ownOthers.length } : null;
    const anticipate = doc.anticipate === 'on' && !hiveMove;
    const geomArmour = doc.geometry === 'armour' || doc.geometry === 'armourOff';
    const geomDef = doc.geometry === 'armour';
    const lockCalc = doc.lockBias === 'calc';
    const torpSafe = (doc.torpSafe === 'on' || doc.torpSafe === 'retarget') && !hiveMove;
    const idleStart = doc.rejoin === 'on' && !hiveMove && !retreat &&
      enemies.every(e => dist(ship, e) > directReach(ship) + ship.speed() + 10);
    /* E4c aggressive: escorts turn at the start of the move (90 deg melee
       drones, 45 deg escort drones), so the 46 cm runway that keeps cruisers
       out of edge traps only stops their charge; the trap checks below stay. */
    const runwayNeed = (hiveMove && hiveR !== 'emo' && ship.turnDistance() === 0 && hiveAgg(g, ship.fleet))
      ? (ship.maxTurnAngle() >= 90 ? HIVE_AGG_RUNWAY : 25) : 46;
    const retreatEvaluate = (m, p) => {
      if (p.offTable) return { sc: 500 + m.dist * 0.01, p, off: 0, def: 0, closest: 0 };
      let sc = 0;
      const at = { x: p.x, y: p.y, heading: p.heading, profile: ship.profile, movedThisTurn: m.dist };
      const edge = Math.min(at.x, TABLE.w - at.x, at.y, TABLE.h - at.y);
      sc -= edge * 3;
      for (const e of enemies) {
        const d = Math.hypot(e.x - at.x, e.y - at.y);
        if (d <= 15) sc -= 8;
        sc -= outgoing(e, at, e, g) * 0.55;
      }
      if (mates && ship.profile.type === 'Escort') sc -= formationPenalty(m, p) * 0.5;
      /* RL: samat piirteet kuin evaluate-funktiossa (off = 0: irtautuva ei ammu suunnitelmassa). */
      let closestR = 1e9, defR = 0;
      for (const e of enemies) { closestR = Math.min(closestR, Math.hypot(e.x - at.x, e.y - at.y)); defR += outgoing(e, at, e, g); }
      return { sc, p, off: 0, def: defR, closest: closestR };
    };
    const evaluate = (m) => {
      const p = project(ship, m.turns, m.dist, m.absolute, m.burn, slideOf(m));
      if (retreat) return retreatEvaluate(m, p);
      let sc = 0;
      if (p.offTable) sc -= 400;
      if (mates) sc -= formationPenalty(m, p);
      /* movedThisTurn: alle 5 cm liikkuva alus ammutaan Defences-sarakkeesta
         (Rulebook s. 62), joten paikallaan pysymisellä on hintansa. */
      /* Eldarin toisessa liikkeessä vuoron liike on ensimmäinen + toinen
         (Rulebook s. 62, TULKINNAT T-E1a-3). */
      const movedBefore = (g.secondMove && ship.movedThisTurn) ? ship.movedThisTurn : 0;
      const at = { x: p.x, y: p.y, heading: p.heading, profile: ship.profile, movedThisTurn: movedBefore + m.dist };
      let off = 0, def = 0, closest = 1e9;
      for (const e of enemies) {
        const w = (e.id === prime.id) ? 1.0 : 0.7;
        // Tuliyhteys on molemminpuolinen: maasto joka estää minua ampumasta
        // suojaa myös minua. Ilman tätä tekoäly ei koskaan käytä maastoa.
        off += (lockCalc && m.order === 'lock' ? outgoingLock(ship, e, at, g) / m.wf : outgoing(ship, e, at, g, geomArmour)) * w;
        if (anticipate) {
          const dd = Math.hypot(at.x - e.x, at.y - e.y);
          const step = Math.min(e.speed() * 0.5, Math.max(0, dd - 10));
          const ep = dd > 1e-6 ? { x: e.x + (at.x - e.x) / dd * step, y: e.y + (at.y - e.y) / dd * step, heading: e.heading } : e;
          def += outgoing(e, at, ep, g, geomDef);
        } else def += outgoing(e, at, e, g, geomDef);      // paljonko vihollinen saa meihin
        closest = Math.min(closest, Math.hypot(e.x - at.x, e.y - at.y));
      }
      sc += off * m.wf;
      if (idleStart) sc -= closest * 3;
      if (centroid) sc -= Math.max(0, Math.hypot(at.x - centroid.x, at.y - centroid.y) - 25) * 1.2;
      sc -= def * (doc.risk === 'cautious' ? 1.1 : doc.risk === 'bold' ? 0.25 : 0.55);
      // Hakeudu taisteluun. Cruiser Clashissa pisteet tulevat aiheutetusta
      // vauriosta, joten kaukana pysyttely ei ole neutraali vaihtoehto vaan
      // häviö hitaasti. Painon on oltava samaa suuruusluokkaa kuin reuna- ja
      // maastosakkojen, muuten ne syövät hakeutumisen kokonaan.
      if (hiveMove) {
        /* E4b preset hive: roolin liiketermi (luku 3.2-3.4). */
        const hit = hiveCanStrike ? hivePathContact(g, ship, m, p, enemies) : null;
        sc += hiveMoveScore(g, ship, at, enemies, hiveR, HP, hit, m);
      } else if (doc.range !== 'auto') {
        /* E4 range-kytkin korvaa lähestymistermin kaikilla faktioilla;
           orkin heavy gunz -tulivoima pysyy hyökkäysarvona. */
        sc += rangeDoctrineScore(g, ship, at, enemies, doc.range);
        if (ship.faction === 'ork' && hasHeavyGunz(ship)) sc += heavyGunzPosition(g, ship, at, enemies).value * 1.15;
      } else if (ship.faction === 'ork' && hasHeavyGunz(ship)) {
        const cx = enemies.reduce((n, e) => n + e.x, 0) / enemies.length;
        const cy = enemies.reduce((n, e) => n + e.y, 0) / enemies.length;
        const clusterDist = Math.hypot(cx - at.x, cy - at.y);
        const primeDist = Math.hypot(prime.x - at.x, prime.y - at.y);
        const heavy = heavyGunzPosition(g, ship, at, enemies);

        // Tavoite on 10–15 cm, ei jalustakontakti. Ryppään sisällä eri
        // viholliset voivat osua samanaikaisesti keula- ja sivuheavyihin.
        sc -= Math.max(0, primeDist - 15) * 2.9;
        sc -= Math.max(0, clusterDist - 13) * 1.8;
        if (primeDist >= 8 && primeDist <= 15) sc += 16;
        if (primeDist < 7) sc -= (7 - primeDist) * 5.5;
        sc += heavy.value * 1.15;
        sc += Math.max(0, heavy.targets - 1) * 24;
        sc += Math.max(0, heavy.arcs - 1) * 18;

        // Vielä kantaman ulkopuolella keula pidetään kohti ryppään keskustaa,
        // jotta seuraava pakollinen liike ei käännä heavy gunzeja pois.
        const clusterRel = Math.abs(norm(Math.atan2(cy - at.y, cx - at.x) - at.heading));
        sc += Math.max(0, Math.cos(clusterRel)) * (clusterDist > 15 ? 12 : 5);
      } else {
        /* STANDOFF-DOKTRIINI. Aiemmin tämä oli yksi rivi — `sc -= closest * 2.5`
           — eli JOKAINEN ei-orkkialus sai pisteitä pelkästä lähestymisestä
           riippumatta siitä kantaako sen ase sinne. Sitä vastaan ei ollut
           olemassa kiting-peliä lainkaan, ja se yksin riitti vahvistamaan
           lähitaistelulaivaston ylivoiman.

           Nyt tavoite on kaista: oma pisin toimiva kantama miinus marginaali,
           mutta aina vihollisen ulottuvuuden ulkopuolella jos se on mahdollista.
           Painot pidetään reunasakon (4/cm) alapuolella, jotta ne eivät syö
           muuta pisteytystä — ks. handoff/04_LÖYDÖKSET.md. */
        let band = standoffBand(g, ship, enemies);
        /* 4b TAISTELUHALU (E4 luku 4b). Fleet Engagementissa ei ole
           vuororajaa (Rulebook s. 143), joten kaukana odottaminen ei koskaan
           ratkaise peliä. Pisteissä jäljessä tai tasoissa oleva puoli hakee
           taistelua tehokkaalle etäisyydelle (≤ 30 cm, ei kantamasiirtoa),
           samoin selvästi vahvempi puoli joka viimeistelee. Kaista jää
           käyttöön vain kun puoli johtaa eikä ole vielä murskaavasti
           vahvempi. */
        if (band != null && fightMode) band = Math.min(band, engageRange(ship));
        if (band == null) {
          sc -= closest * 2.5;
        } else {
          sc -= Math.abs(closest - band) * 1.8;
          /* Kello: jos peli loppumassa, on pakko mennä sisään. A2-L28: Fleet
             Engagementissa ei ole vuororajaa (Rulebook s. 143) — turvaraja ei
             ole pelin pituus, joten kelloa ei käytetä siellä. */
          if (!(g.battle && g.battle.turnLimitIsSafetyOnly) && g.maxTurns - g.turn <= 1) sc -= closest * 1.2;
        }
      }
      /* BASE CONTACT OMIEN KANSSA. Kaksi vastakkaista vaikutusta:
         + turrettien massaus (Rulebook s. 80) auttaa ordnancea vastaan
         − kilpiin osuneiden blast markerien vuoto vie myös naapurin kilvet,
           koska shields() vähentää kontaktissa olevat markerit
         Alus jolla ei ole kumpaakaan — esim. Kraken, jolla ei ole
         turretteja eikä kilpiä — ei hyödy kontaktista koskaan
         puolustuksellisesti. */
      if (doc.formation !== 'auto') {
        sc += formationDoctrineScore(g, ship, at, doc.formation);
      } else if (hiveMove) {
        /* E4b: roolin muodostelma on hiveMoveScoressa (suojan tight/loose,
           Krakenin kontaktikielto). */
      } else if (ship.turrets() > 0 || ship.shields() > 0) {
        const mates = g.aliveOf(ship.fleet).filter(f => f.id !== ship.id &&
          Math.hypot(f.x - at.x, f.y - at.y) < SIZES.base * 2 + 0.6);
        if (mates.length) {
          const ordThreat = g.ord.filter(o => o.fleet !== ship.fleet && o.kind === 'craft' &&
            Math.hypot(o.x - at.x, o.y - at.y) < 45)
            .reduce((n2, o) => n2 + o.markers.length, 0);
          const massBonus = ship.turrets() > 0 ? Math.min(3, mates.length) * ordThreat * 0.8 : 0;
          const blastRisk = ship.shields() > 0 ? mates.length * 3.5 : 0;
          sc += massBonus - blastRisk;
        }
      }

      /* A2-L20 ORDNANCE-VÄISTÖ. Liike vihollisen hyökkäyskone- tai
         torpedomarkerin läpi laukaisee hyökkäyksen heti (Rulebook s. 75), ja
         liikkeen päättyminen hyökkäysaallon liikkeen päähän tuo iskun saman
         vuoron ordnance-vaiheessa (koneet liikkuvat molempien vaiheissa,
         s. 74). Sakko suhteutetaan aallon kuormaan ja omiin turretteihin;
         range 'kite' väistää kaksinkertaisella painolla, 'close' ja
         ram 'always' hyväksyvät riskin (luku 4.4). */
      if (ordAvoid > 0) {
        const tur = ship.turrets();
        for (const o of g.ord) {
          if (o.fleet === ship.fleet) continue;
          if (o.kind === 'craft') {
            if (!isStrikeWave(o)) continue;
            const pay = wavePayload(o) - tur * 0.5;
            if (pay <= 0) continue;
            const reachO = (o.speed || 20) + SIZES.base + SIZES.craft;
            if (segmentDistance(o, ship, p) < SIZES.base + SIZES.craft) sc -= pay * 4 * ordAvoid;
            else {
              const dEnd = Math.hypot(o.x - p.x, o.y - p.y);
              if (dEnd < reachO) sc -= pay * 1.2 * ordAvoid * (1 - 0.5 * dEnd / reachO);
            }
          } else if (o.kind === 'torp') {
            if (segmentDistance(o, ship, p) < SIZES.base + SIZES.torp) {
              sc -= Math.max(0, wavePayload(o) - tur * 0.5) * 4 * ordAvoid;
            }
          }
        }
      }

      /* AI-turnaus kierros 9, torpSafe: loppupiste torpedosalvon kahden seuraavan liikkeen pyyhkäisyssä. */
      if (torpSafe) {
        const tur = ship.turrets();
        for (const o of g.ord) {
          if (o.kind !== 'torp' || (o.boarding && o.fleet === ship.fleet)) continue;
          const w8 = o.fleet === ship.fleet ? 1 : ordAvoid;
          if (w8 <= 0) continue;
          const pay = Math.max(0, wavePayload(o) - tur * 0.5);
          if (pay <= 0) continue;
          const sp = o.speed || 20;
          const end = { x: o.x + Math.cos(o.heading) * sp * 2, y: o.y + Math.sin(o.heading) * sp * 2 };
          if (segmentDistance(p, o, end) < SIZES.base + SIZES.torp + 0.5) sc -= pay * 4 * w8;
        }
      }
      const edge = Math.min(at.x, TABLE.w - at.x, at.y, TABLE.h - at.y);
      if (edge < 13) sc -= (13 - edge) * 4;

      /* Umpikujatarkistus. Risteilijän on ensi vuorolla liikuttava vähintään
         puolet nopeudestaan ja se saa kääntyä vasta ajettuaan 10 cm suoraan.
         Asema jossa tuo pakollinen suoraan-ajo vie reunan yli on ansa: siitä
         ei ole ulospääsyä ja alus irtautuu taistelusta vahingossa. Tämä oli
         orkkien yleisin tappion syy — ne menettivät näin enemmän aluksia kuin
         viholliselle. Burn Retros saa kääntyä heti, joten se on pakotie. */
      const minNext = Math.max(1, Math.ceil(ship.speed() / 2));
      const straight = Math.min(ship.turnDistance(), minNext);
      const nx = at.x + Math.cos(at.heading) * straight;
      const ny = at.y + Math.sin(at.heading) * straight;
      if (nx < 1 || nx > TABLE.w - 1 || ny < 1 || ny > TABLE.h - 1) {
        // pakollinen suoraan-ajo veisi ulos → ansa
        sc -= 300;
      } else {
        // sama tarkistus kaksi pakollista siirtoa eteenpäin: alus kääntyy
        // heti kun sääntö sallii, mutta ansa voi silti odottaa seuraavassa
        const turn2 = ship.maxTurnAngle() * D2R;
        const toC2 = Math.atan2(TABLE.h / 2 - ny, TABLE.w / 2 - nx);
        const h2 = norm(at.heading + Math.max(-turn2, Math.min(turn2, norm(toC2 - at.heading))));
        const step2 = Math.max(0, minNext - straight) + straight;
        const mx = nx + Math.cos(h2) * step2;
        const my = ny + Math.sin(h2) * step2;
        if (mx < 1 || mx > TABLE.w - 1 || my < 1 || my > TABLE.h - 1) sc -= 120;
      }
      /* Kiitorata. Risteilijä kääntyy 45° kerrallaan ja vasta 10 cm suoraan
         ajettuaan, joten kurssin kääntäminen ympäri vie noin neljä vuoroa ja
         ~40 cm tilaa. Jos edessä on reuna lähempänä kuin tuo, alus ei enää
         mahdu kääntymään takaisin taisteluun — se joko jumittuu reunaan tai
         ajautuu ulos. Ihmispelaaja varaa tämän tilan vaistomaisesti. */
      sc -= Math.max(0, runwayNeed - runwayAhead(at)) * 2.8;
      // Tekoäly huomioi maaston jo reittiä valitessaan. Asteroidin läpi
      // voi yhä mennä, mutta turhaa navigointiriskiä vältetään.
      for (const t of (g.terrain || [])) {
        if (t.type === 'asteroid' && g.terrainSegmentHits(t, ship, at, SIZES.base)) sc -= 18;
        else if (t.type === 'gas' && g.terrainSegmentHits(t, ship, at, SIZES.base)) sc -= 5;
      }
      return { sc, p, off, def, closest };
    };

    // ensin paras käskytön liike — se on myös epäonnistuneen käskyn varasuunnitelma
    const rankedPlans = [];
    let plainBest = null, plainScore = -1e18;
    for (const m of opts) {
      if (m.order) continue;
      const r = evaluate(m);
      rankedPlans.push({ m, p: r.p, score: r.sc, r });
      if (r.sc > plainScore) { plainScore = r.sc; plainBest = { m, p: r.p }; }
    }

    /* Paikallaan pysyminen (Burn Retros, matka 0) on laillinen mutta se on
       oikea valinta vain jos aluksella on jotain ammuttavaa. Ilman tätä
       rajausta pisteytys ajautuu tilanteeseen, jossa alus jää seisomaan
       kesken taistelun: reuna- ja maastosakot vähenevät jokaisesta ajetusta
       senttimetristä, joten "älä liiku" saa systemaattisen etulyöntiaseman.
       Cruiser Clashissa pisteet tulevat aiheutetusta vauriosta — tyhjä
       paikallaanolo häviää aina. */
    const canShootHere = enemies.some(e => outgoing(ship, e, null, g) > 0);
    if (!canShootHere) {
      for (let i = opts.length - 1; i >= 0; i--) {
        if (opts[i].order === 'br' && opts[i].dist === 0) opts.splice(i, 1);
      }
    }

    let best = plainBest, bestScore = plainScore;
    for (const m of opts) {
      if (!m.order) continue;
      const free = (ship.rules.freeAAF && m.order === 'aaf');
      if (!forced && g.orderFailed[ship.fleet] && !free) continue;
      if (!forced && ship.ordersLocked()) continue;          // Brace / Sepulchre (Fleets s. 400)
      const r = evaluate(m);
      let sc;
      if (free || forced) sc = r.sc;                         // laivueen käsky on jo päätetty
      else if (m.order === 'lock') {
        // epäonnistuessa liike tapahtuu silti, vain uusintaheitot jäävät saamatta
        const plainSame = evaluate({ turns: m.turns, dist: m.dist, order: null, wf: 1.0 });
        sc = P * r.sc + (1 - P) * plainSame.sc - (1 - P) * chainCost;
      } else {
        sc = P * r.sc + (1 - P) * plainScore - (1 - P) * chainCost;
      }
      rankedPlans.push({ m, p: r.p, score: sc, r });
      if (sc > bestScore) { bestScore = sc; best = { m, p: r.p }; }
    }

    if (!best) { plan.dist = Math.ceil(ship.speed() / 2); return plan; }

    /* edgeSafe 'on' (preset v4, 18.10.2026): ei vahingossa pöydältä. Jokaiselle suunnitelmalle lasketaan
       turvataso: reunan yli = −1; muuten edgeEscapeStep neljälle seuraavalle pakolliselle minimiliikkeelle
       keskustaan kääntyen (0 = pysyy pöydällä koko ajan → taso 5, muuten k = liike jolla putoaisi).
       Valinta, RL-koukku ja taitovirheen poiminta näkevät vain korkeimman turvatason suunnitelmat, joten
       alus ei aja ansaan niin kauan kuin turvallisempi vaihtoehto on olemassa (kahden liikkeen ennuste ei
       riittänyt: ansa syntyi kun yksikään suunnitelma ei ollut täysin turvallinen ja suodatin luovutti).
       Irtautuva alus (retreat) ei suodatu (RB s. 56: tahallinen irtautuminen reunan kautta on laillinen).
       Ei kuluta noppaa. */
    let choicePlans = rankedPlans;
    if ((doc.edgeSafe === 'on' || doc.edgeSafe === 'strict') && !retreat) {
      const H = 4;
      const strict = doc.edgeSafe === 'strict';
      const level = (pp) => {
        if (pp.offTable) return -1;
        const k = edgeEscapeStep(ship, pp, H, EDGE + EDGE_BUFFER);
        if (k !== 0) return k;
        let v = H + 1;
        if (strict) for (const extra of EDGE_STRICT) { if (edgeEscapeStep(ship, pp, H, EDGE + extra) !== 0) break; v++; }
        return v;
      };
      /* Käskyä vaativa liike (Burn Retros, Come to New Heading, All Ahead Full) voi epäonnistua Command
         checkissä tai laivaston käskyt voivat peruuntua ennen tätä alusta (RB s. 47-48); silloin alus tekee
         tavallisen liikkeen: matka puolesta nopeudesta täyteen, käännös vasta turnDistancen jälkeen, CNH:sta
         vain ensimmäinen käännös, AAF:sta suora. Turvataso on huonompi kahdesta (jäljitys 18.10.: Hive Ship
         suunnitteli joka vuoro Burn Retros + käännös, käsky ei mennyt läpi, ja pakollinen 8 cm suoraan vei
         sen viidessä vuorossa reunan yli). Lock On ja Reload eivät muuta liikettä. */
      const sp0 = ship.speed();
      const half0 = (ship.rules && ship.rules.noMinMove && ship.profile.type !== 'Escort') ? 0 : Math.ceil(sp0 / 2);
      const needsCheck = (m) => !!m.order && m.order !== 'lock' && m.order !== 'reload' && !forced && P < 1 &&
        !(ship.rules.freeAAF && m.order === 'aaf');
      const fallbackEnd = (m) => {
        const d = Math.max(half0, Math.min(sp0, m.dist));
        const turns = m.order === 'cnh' ? (m.turns || []).slice(0, 1) : (m.order === 'aaf' ? [] : (m.turns || []));
        return project(ship, turns, d, m.absolute, false);
      };
      /* All Ahead Full: lisämatka arvotaan (Rulebook s. 46; Necronin inertialess drive D6 × 10 cm, Fleets
         s. 402), mutta maneuvers() arvioi odotusarvolla. Turvataso on huonoin lisämatkan minimin, välipisteiden
         ja maksimin kesken (jäljitys 18.10.: Scythe suunnitteli 30 + 35 cm, noppa antoi 60 cm, ja alus päätyi
         keula omaa reunaa kohti 18 cm:n päähän, josta 45° käännöksillä ei ollut pakotietä). */
      const aafRange = () => {
        if (ship.rules.inertialessDrive) return [10, 60];
        const n = ship.profile.aafDice || (ship.underSynapse && ship.rules.aafDiceUnderControl) || ship.rules.aafDice || 0;
        const gift = ship.hasGift && ship.hasGift('engines') ? 6 : 0;
        return [n, n * 6 + gift];
      };
      const aafLevel = (m) => {
        /* Rokin liuku 2..12 cm valittuun suuntaan suoran 10 cm:n jälkeen (Fleets s. 393). */
        if (m.slide != null) {
          let v = H + 1;
          for (const len of [2, 7, 12]) {
            v = Math.min(v, level(project(ship, [], sp0, null, false, { dir: m.slide, len })));
            if (v < 0) break;
          }
          return v;
        }
        const [lo, hi] = aafRange();
        let v = H + 1;
        for (let k = 0; k <= 4; k++) {
          const ds = sp0 + lo + (hi - lo) * k / 4;
          v = Math.min(v, level(project(ship, [], ds, m.absolute, false)));
          if (v < 0) break;
        }
        return v;
      };
      /* Blast markerit ja vihollisen sporepilvet vähentävät koko liikettä 5 cm (Rulebook s. 69, Fleets s. 422;
         moottori engine.js pathBlast), jolloin turnDistancea vaativa käännös voi jäädä tekemättä (jäljitys
         18.10.: Hive Ship suunnitteli 15 cm + käännös, blast marker lyhensi liikkeen 10 cm:iin, keula jäi
         kulmaa kohti). Reitti arvioidaan janana alku → loppu; AAF ei hidasta. */
      const slowable = !ship.rules.blastImmune && !ship.profile.noSpeedLoss && !(ship.hasGift && ship.hasGift('repulsor') && !ship.hasCrit('shields'));
      const sporeFoes = slowable ? enemies.filter(e => e.rules && e.rules.spores && e.sporeCysts && e.sporeCysts() > 0) : [];
      const slowedPath = (pp) => {
        if (!slowable) return false;
        if (hiveBlastAlong(g, [{ x: ship.x, y: ship.y }, pp]) != null) return true;
        return sporeFoes.some(e => segmentDistance(e, ship, pp) < SIZES.base * 2);
      };
      const planLevel = (pl) => {
        let v = level(pl.p);
        if (pl.m.order === 'aaf' && v >= 0) v = Math.min(v, aafLevel(pl.m));
        else if (v >= 0 && pl.m.dist > 0 && slowedPath(pl.p)) {
          v = Math.min(v, level(project(ship, pl.m.turns, Math.max(0, pl.m.dist - 5), pl.m.absolute, pl.m.burn)));
        }
        return needsCheck(pl.m) ? Math.min(v, level(fallbackEnd(pl.m))) : v;
      };
      let top = -2;
      const lv = rankedPlans.map(pl => { const v = planLevel(pl); if (v > top) top = v; return v; });
      const ok = rankedPlans.filter((pl, i) => lv[i] === top);
      if (ok.length && ok.length < rankedPlans.length) {
        choicePlans = ok;
        if (!ok.some(pl => pl.m === best.m)) {
          let bi = ok[0];
          for (const pl of ok) if (pl.score > bi.score) bi = pl;
          best = { m: bi.m, p: bi.p };
          bestScore = bi.score;
        }
      }
    }

    /* -------- 4. (määrittely) Reload Ordnance jos ammukset lopussa eikä tuliasemaa --------
       Käskyn jälkikorjaus liikkeen jälkeiselle asemalle p: Reload kun ordnance on
       laukaistu eikä tuliasemaa ole, Lock On pois kun ei ole mitään ammuttavaa.
       Sama logiikka kuin ennen, mutta funktiona, jotta koukku (pelaa.html) voi
       esikatsella opettajan lopullisen käskyn (info.fixOrder) ja pelaajan oma
       valinta voi ohittaa korjauksen (pick.final). Kutsutaan koukuttomalla polulla
       täsmälleen kerran samassa kohdassa kuin ennen (sama noppien kulutus). Taidolla
       100 mistake() ei kuluta noppaa, joten esikatselu on vaaraton. */
    const spent = (!ship.torpLoaded || !ship.bayLoaded || ship.impalerLoaded === false);
    const hasOrd = ship.profile.weapons.some(w => w.type === 'torpedo' || w.type === 'bay' || w.type === 'impaler');
    const canOrder = !g.orderFailed[ship.fleet] && !ship.ordersLocked();
    const fixOrder = (order, p) => {
      const shootingValue = outgoing(ship, prime, p);
      if (emoReload || hulkReload) {
        order = 'reload';                                 // E4b luku 3.2: laukaise joka vuoro (myös hulkOrder 'reload')
      } else if (hulkLine !== 'lock' && spent && hasOrd && canOrder && (!order || order === 'lock') &&
          shootingValue < 13 && !mistake(0.65)) {
        order = 'reload';                                 // kantoalus ilman ammuksia on puoliksi hyödytön
      }
      /* E4c aggressive screen: Lock On stays whenever any enemy is in range and
         arc after the move (the hive's guns fire at the nearest, Fleets p. 418,
         not at the planner's prime target). */
      const lockShoots = (hiveMove && hiveR === 'screen' && hiveAgg(g, ship.fleet))
        ? hiveCanShootFrom(ship, p, enemies) : shootingValue > 0;
      if (order === 'lock' && !lockShoots && !mistake(0.45)) order = null;
      return order;
    };

    /* RL-KOUKKU (rl/js/rl_hooks.js): ulkoinen päätöksentekijä (opetettu politiikka tai
       tallennin) valitsee pisteytetyistä laillisista suunnitelmista. rankedPlans on
       koko ehdokasjoukko: { m, p, score, r } (r = { sc, p, off, def, closest }). Oletus
       `best` on heuristiikan valinta (opettajan nimiö). Ilman koukkua polku on
       bitilleen entinen; koukku ei saa kuluttaa g.dice-noppia.
       PELAAJAKOUKKU (js/pelaa.js): koukku voi palauttaa myös { m, p, score, final: true },
       jolloin kohdan 4 jälkikorjaus (Reload / Lock On pois) ohitetaan ja pelaajan
       valitsema käsky pysyy — m voi olla synteettinen (esim. plainBest + order 'reload').
       info.fixOrder(order, p) kertoo mihin käskyyn kohta 4 päätyisi. info.spent / hasOrd /
       canOrder kertovat voiko Reload Ordnancea tarjota. */
    let finalPick = false;
    if (!probe && AI.hooks && AI.hooks.move && choicePlans.length > 1) {
      const pick = AI.hooks.move(g, ship, choicePlans, { best, bestScore, plainScore, ctx, retreat, prime, enemies, forced,
        fixOrder, spent, hasOrd, canOrder });
      if (pick) { best = { m: pick.m, p: pick.p }; bestScore = pick.score; finalPick = !!pick.final; }
    }

    // Aloittelija ei liiku sääntöjenvastaisesti: se valitsee vain joskus
    // pisteytyksen häntäpäästä huonomman, mutta edelleen laillisen suunnitelman.
    const error = skillError(g, ship.fleet);
    if (!probe && error > 0 && choicePlans.length > 1 && g.dice.chance(error * 0.72)) {
      choicePlans.sort((a, b) => b.score - a.score);
      const last = Math.min(choicePlans.length - 1,
        Math.max(1, Math.ceil(error * (choicePlans.length - 1))));
      const weaker = choicePlans.slice(1, last + 1);
      const picked = g.dice.pick(weaker);
      best = { m: picked.m, p: picked.p };
    }

    plan.order = best.m.order;
    plan.dist = best.m.dist;
    plan.heading = best.p.heading;
    if (best.m.slide != null) plan.slide = best.m.slide;          // Rokin AAF-liuku (engine.js executeMoveSteps)
    if (retreat) {
      plan.intent = 'disengage';
      if (best.p.offTable) plan.disengage = true;       // reunan yli = irtautuminen (s. 56)
    }
    if (probe) { plan._evaluate = evaluate; plan._bestScore = bestScore; plan._chainCost = chainCost; plan._plainScore = plainScore; }
    if (forced) { plan.order = ctx.forceOrder || null; return plan; }

    /* -------- 4. (sovellus) Reload Ordnance jos ammukset lopussa eikä tuliasemaa --------
       Pelaajan lopullinen valinta (finalPick) pysyy sellaisenaan. */
    if (!finalPick) {
      const chosen = plan.order;
      plan.order = fixOrder(chosen, best.p);
      /* RL-KOUKKU order (vaihe 2, 18.10.2026): Reload Ordnance on päätös silloin, kun se on
         laillinen (ordnance laukaistu, käsky mahdollinen, ei toista liikettä, liikkeellä ei
         omaa käskyä tai se on Lock On). Opettaja = fixOrder:n tulos (kutsuttu yllä täsmälleen
         kerran kuten ennen). 'keep' = ilman Reloadia (Lock On pudotetaan kuten opettajalla,
         jos ammuttavaa ei ole), 'reload' = Reload Ordnance. Muu paluu = opettajan käsky. */
      if (!probe && AI.hooks && AI.hooks.order && spent && hasOrd && canOrder && !emoReload && !g.secondMove &&
          (!chosen || chosen === 'lock')) {
        const shootingValue = outgoing(ship, prime, best.p);
        const keep = plan.order !== 'reload' ? plan.order : (chosen === 'lock' && shootingValue <= 0 ? null : chosen);
        const r = AI.hooks.order(g, ship, { teacher: plan.order, keep, chosen, p: best.p, prime, enemies, shootingValue });
        if (r === 'reload') plan.order = 'reload';
        else if (r === 'keep') plan.order = keep;
      }
    }

    return plan;
  },

  /** P1 (tarkastus K3): tekoälyn oman boarding-päätöksen (board 'auto')
      vahvistus julistushetkellä — "declared in the Movement Phase when
      contact is made" (Rulebook s. 89). Odotusarvo lasketaan liikkeen
      jälkeisestä todellisesta tilasta: aluksen voimassa oleva käsky (myös
      Brace tai epäonnistunut Burn Retros) ja sen kyljen blast markerit, myös
      juuri asetettu sporepilven markeri (Fleets s. 422). Suunniteltu kohde
      kelpaa, jos odotusarvo on yhä > 0; muuten kontaktissa oleva muu
      vihollinen, jonka odotusarvo on suurin ja > 0 (orkeilla lisäksi
      orkBoardingChoice); muuten alus ei boardaa ja ampuu normaalisti. Korvaa
      moottorin aiemman varapolun "ensimmäinen kontaktissa oleva", joka
      boardasi arvioimattoman kohteen. Ei kuluta noppaa. */
  confirmBoarding(g, ship, plan, near) {
    const evOf = (t) => {
      const e = boardingExpectation(g, ship, t, !!ship.orders, false);
      return e ? e.ev : 1;
    };
    const pref = plan.boardPrefer;
    if (pref && near.includes(pref) && evOf(pref) > 0) return pref;
    let best = null, bestEv = 0;
    for (const t of near) {
      if (t === pref) continue;
      const ev = evOf(t);
      if (ev <= bestEv) continue;
      if (ship.faction === 'ork' && !orkBoardingChoice(g, ship, t).take) continue;
      best = t; bestEv = ev;
    }
    return best;
  },

  /** Synaptic control -kohteiden järjestys (E3, KORJAUSLISTA P4, A1-L1,
      A2-L21). Ensin yksiköt joiden tekoälysuunnitelma poikkeaa vuokaavion
      tuloksesta, lähimpänä vihollista olevat ensin; hive ship (oma tai
      toinen) vain jos sen vaisto on haitallinen eli poikkeaa samoin.
      Yksikkö jonka vaisto vastaa suunnitelmaa jätetään testaamatta, koska
      epäonnistuminen katkaisisi hiven ketjun turhaan. Ei kuluta noppaa. */
  synapseTargets(g, fleet, units) {
    const enemies = g.aliveOf(g.other(fleet));
    const out = [];
    for (const u of units) {
      u.nearEnemy = enemies.length
        ? Math.min(...u.members.map(m => Math.min(...enemies.map(e => dist(m, e))))) : 999;
      u.dev = synapseDeviation(g, u);
      if (u.dev >= 3) out.push(u);
    }
    /* E4b preset hive (luku 3): Hive Mindin tärkeysjärjestys. 1) emo jonka
       vaisto estäisi Reload Ordnancen (laukaisu joka vuoro), 2) hätätapaus,
       3) hyökkäysvuorollaan oleva iskuryhmä (AAF 4D6 / Come to New Heading
       vain synapsissa), 4) asemaa pitävä iskuryhmä, 5) suoja, 6) muut.
       Yksikkö jonka vaisto vastaa suunnitelmaa jätetään yhä testaamatta. */
    if (isHive(g, fleet)) {
      const P = hivePlan(g, fleet);
      const pri = (u) => {
        const m = u.members.find(x => x.alive) || u.members[0];
        const r = hiveRole(m);
        if (r === 'emo') {
          const spent = u.members.some(x => (!x.bayLoaded || !x.torpLoaded) &&
            x.profile.weapons.some(w => (w.type === 'bay' || w.type === 'torpedo') && x.weaponOk(w)));
          if (spent && u.ib && u.ib.order !== 'reload' && !m.ordersLocked()) return 6;
          return u.dev >= 3 ? 2 : 0;
        }
        /* E4c aggressive: the strike group's contact / All Ahead Full comes
           first; a screen whose instinct already gives Lock On (condition 5:
           enemy in the forward arc within weapon range, Fleets p. 417) keeps
           it without a test, and a screen that wants Lock On to shoot comes
           before the other screens. */
        const agg = hiveAgg(g, fleet);
        if (agg && r === 'screen' && u.ib && u.ib.cond === 5) return 0;
        if (u.dev < 3) return 0;
        if (agg && r === 'strike') { const S = P.strike.get(hiveUnitKey(m)); if (S && S.go) return 7; }
        if (u.harm >= 100) return 5;
        if (r === 'strike') { const S = P.strike.get(hiveUnitKey(m)); return (S && S.go) || agg ? 4 : 3; }
        if (r === 'screen') return (agg && u.aiOrder === 'lock' && !(u.ib && u.ib.order === 'lock')) ? 3.5 : 2.5;
        return 1;
      };
      const all = units.map(u => ({ u, p: pri(u) })).filter(x => x.p > 0);
      all.sort((a, b) => (b.p - a.p) || (a.u.nearEnemy - b.u.nearEnemy));
      return all.map(x => x.u);
    }
    /* Hätätapaukset ensin: vaisto veisi pöydän reunan ansaan tai yli
       (tekoälyn pisteytyksessä −120…−400). Muuten lähimpänä vihollista. */
    const urgent = (u) => (u.harm >= 100 ? 1 : 0);
    out.sort((a, b) => (urgent(b) - urgent(a)) || (a.nearEnemy - b.nearEnemy));
    return out;
  },

  /** Käytetäänkö Fleet Commander / Hive Mind Influence -re-roll (E3, R2 7.4).
      Uusinnat ovat kertakäyttöisiä koko pelissä (Fleets s. 11), joten ne
      säästetään tilanteisiin joissa epäonnistuminen maksaa paljon. Ei
      kuluta noppaa. */
  wantsReroll(g, ship, kind, o) {
    const rr = g.rerolls && g.rerolls[ship.fleet];
    if (!rr || rr.left <= 0) return false;
    const members = o && o.unit && o.unit.length ? o.unit : [ship];
    const enemies = g.enemiesOf(ship);
    const near = enemies.length
      ? Math.min(...members.map(m => Math.min(...enemies.map(e => dist(m, e))))) : 999;
    const value = members.reduce((n, m) => n + (m.points || 0), 0);
    if (kind === 'synapse') {
      // koko laivueen tai hiven ohjaus juuri ennen kontaktia
      return near <= 45 || (rr.left > 1 && near <= 60);
    }
    if (kind === 'order') {
      // epäonnistuminen sulkee laivaston muut käskyt (Rulebook s. 48)
      const pending = g.unitsOf
        ? g.unitsOf(ship.fleet).filter(u => !u.members.includes(ship) && !u.members.some(m => m.orders)).length : 0;
      return near <= 60 && pending >= 2 && (value >= 150 || rr.left > 1);
    }
    if (kind === 'brace') {
      // vain arvokas ja jo pahasti vaurioitunut yksikkö (alus tai laivue)
      const hp = members.reduce((n, m) => n + Math.max(0, m.hits), 0);
      const startHp = members[0].squad && members[0].squad.members.length > 1
        ? members[0].squad.members.reduce((n, m) => n + m.hitsMax, 0)
        : members.reduce((n, m) => n + m.hitsMax, 0);
      return value >= 150 && hp / Math.max(1, startHp) <= 0.5;
    }
    if (kind === 'terrain') return true;               // warp rift / asteroidit: koko alus vaakalaudalla
    if (kind === 'sepulchre') return value >= 200;     // pysyvä Ld −1 ja ei käskyjä (Fleets s. 400)
    const t = o && o.info && o.info.target;
    return rr.left > 1 && !!t && t.profile.type !== 'Escort';
  },

  /** laivaston painopistekohde: se vihollisalus johon koko laivasto saa eniten
      tulta tässä ampumavaiheessa. Kilvet imevät osumia joka vaiheessa erikseen,
      joten hajautettu tuli hukkuu kilpiin — erityisesti orkeilla, joiden
      yksittäiset salvot ovat pieniä. */
  pickFocus(g, fleet) {
    const enemies = g.ships.filter(s => s.fleet !== fleet && s.alive);
    const own = g.aliveOf(fleet);
    const doc = docOf(g, fleet);
    /* targeting 'value' (AI-turnaus): painopiste = vihollinen, josta koko laivaston tuli tuottaa
       eniten odotettuja voittopisteitä, kun keskitetty tuli riisuu kilvet. Tyranidit ampuvat
       lähintä (Fleets s. 418), joten hive-preset jää entiselleen. */
    if ((doc.targeting === 'value' || doc.targeting === 'value2') && !isHive(g, fleet)) {
      let bestV = null, bv = 0;
      for (const e of enemies) {
        let h = 0, hl = 0;
        for (const s of own) {
          if (s.boardTarget || s.grappledWith) continue;
          for (const w of s.profile.weapons) { const x = expectedHitsVs(g, s, w, e); h += x; if (w.type === 'lance') hl += x; }
        }
        if (h <= 0) continue;
        const v = hitValue(e, h, 0.3, hl / h, doc.targeting === 'value2' ? 1.8 : 0.6);
        if (v > bv) { bv = v; bestV = e; }
      }
      return bestV;
    }
    let best = null, bestScore = 0;
    for (const e of enemies) {
      let v = 0;
      for (const s of own) if (!s.boardTarget && !s.grappledWith) v += outgoing(s, e);
      if (v <= 0) continue;
      v += (e.hitsMax - e.hits) * 1.5;
      if (e.crippled) v += 4;
      if (e.shields() <= 0) v += 3;
      /* E4 target: painopiste painottuu doktriinin kohdeluokkaan. */
      if (doc.target !== 'auto' && own.length) v += doctrineTargetBonus(g, own[0], e, doc.target);
      if (v > bestScore) { bestScore = v; best = e; }
    }
    if (best && makesMistake(g, fleet, 0.7)) return g.dice.pick(enemies);
    return best;
  },

  /** RL-koukku: heuristiikan valinta on opettajan nimiö; koukku voi valita toisen
      ehdokkaan samasta laillisesta joukosta (moottori tekee Ld-testin kuten ennen). */
  pickTarget(g, ship, weapon, cands) {
    const t = AI.pickTargetHeuristic(g, ship, weapon, cands);
    if (cands.length > 1 && AI.hooks && AI.hooks.target) {
      const r = AI.hooks.target(g, ship, weapon, cands, t);
      if (r && cands.includes(r)) return r;
    }
    return t;
  },

  pickTargetHeuristic(g, ship, weapon, cands) {
    if (cands.length > 1 && makesMistake(g, ship.fleet, 0.72)) return g.dice.pick(cands);
    const nearest = cands.slice().sort((a, b) => dist(ship, a) - dist(ship, b))[0];
    /* E4b preset hive (luku 3.4): Vanguardin korostama (≤ 15 cm, Fleets
       s. 418) vaarallisempi alus kelpaa kohteeksi vaikka se ei ole lähin —
       suojan patterit keskitetään iskuryhmän kohteeseen. Muuten lähin. */
    if (isHive(g, ship.fleet) && docOf(g, ship.fleet).target === 'auto') {
      const P = hivePlan(g, ship.fleet);
      const dz = (c) => P.danger.get(c.id) || 0;
      let best = nearest, bs = dz(nearest);
      for (const c of cands) {
        if (c === nearest || !(g.isHighlighted && g.isHighlighted(ship.fleet, c))) continue;
        if (dz(c) > bs * 1.15 + 0.5) { best = c; bs = dz(c); }
      }
      return best;
    }
    /* targeting 'value' (AI-turnaus): aseen kohde odotettujen voittopisteiden mukaan. Muun kuin
       lähimmän ampuminen vaatii Ld-testin (Rulebook s. 60) ja epäonnistuessa tuli menee
       lähimpään, joten vaihtoehdon arvo on P × arvo + (1 − P) × lähimmän arvo. Kohdeluokka-
       kytkin (target) ohittaa tämän. */
    const tgDoc = docOf(g, ship.fleet).targeting;
    if ((tgDoc === 'value' || tgDoc === 'value2') && docOf(g, ship.fleet).target === 'auto') {
      const isF = (c) => !!(g.focus && g.focus.id === c.id);
      const val = (c) => weaponTargetValue(g, ship, weapon, c, isF(c), tgDoc === 'value2' ? 1.8 : 0.6);
      const p = ldPass(ship.ld());
      const vn = val(nearest);
      let best = nearest, bv = vn;
      for (const c of cands) {
        if (c === nearest) continue;
        const v = (g.sameFormation && g.sameFormation(c, nearest)) ? val(c) : p * val(c) + (1 - p) * vn;
        if (v > bv * 1.05 + 0.5) { best = c; bv = v; }
      }
      return best;
    }
    /* E4 target: kohdeluokka painottaa valintaa; muun kuin lähimmän
       ampumisen Ld-testi tehdään moottorissa sääntöjen mukaan (s. 60). */
    if (docOf(g, ship.fleet).target !== 'auto') {
      const focusBonus = (c) => (g.focus && g.focus.id === c.id ? 3 : 0);
      let best = nearest, bestScore = docTargetScore(g, ship, nearest) + focusBonus(nearest);
      for (const c of cands) {
        const sc = docTargetScore(g, ship, c) + focusBonus(c);
        if (sc > bestScore + 3.5) { best = c; bestScore = sc; }
      }
      return best;
    }
    // painopistekohde ensin, jos ase ylettää siihen — mutta muun kuin lähimmän
    // ampuminen vaatii Ld-testin, joten matalan Ld:n alus ei hajota tulta turhaan
    const focus = g.focus && cands.find(c => c.id === g.focus.id);
    if (focus && (focus.id === nearest.id ||
        (ship.ld() >= 7 && targetScore(g, ship, focus) > targetScore(g, ship, nearest) - 4))) return focus;
    let best = nearest, bestScore = targetScore(g, ship, nearest);
    for (const c of cands) {
      const s = targetScore(g, ship, c);
      if (s > bestScore + 3.5) { best = c; bestScore = s; }
    }
    return best;
  },

  /** RL-koukku: Brace on reaktiopäätös; koukkua kysytään vain kun Brace on aito
      valinta (ei hylky, ei aina-braced-pelastusta, doktriini ei kiellä). */
  wantsBrace(g, target, attacker) {
    const t = AI.wantsBraceHeuristic(g, target, attacker);
    if (AI.hooks && AI.hooks.brace && !target.hulk && docOf(g, target.fleet).brace !== 'never') {
      const sv = target.specialSave && target.specialSave();
      if (!(sv && sv.alwaysBraced)) {
        const r = AI.hooks.brace(g, target, attacker, t);
        if (r === true || r === false) return r;
      }
    }
    return t;
  },

  wantsBraceHeuristic(g, target, attacker) {
    if (target.hulk) return false;
    /* E4 brace: 'never' ei koskaan; 'aggressive' aina kun tarjotaan ja
       odotettu vahinko on vähintään 1. Ei kuluta noppaa. */
    const bdoc = docOf(g, target.fleet).brace;
    if (bdoc === 'never') return false;
    /* AI v2 (T-K-1): kynnysvariantit ja koko vuoron uhkaan perustuva 'smart'. */
    if (BRACE_THRESHOLD[bdoc] !== undefined) {
      const svT = target.specialSave && target.specialSave();
      if (svT && svT.alwaysBraced) return false;
      return expectedIncomingDamage(g, target, attacker) >= BRACE_THRESHOLD[bdoc];
    }
    if (bdoc === 'smart' || bdoc === 'smart2' || bdoc === 'smart3') {
      return smartBrace(g, target, attacker, SMART_K[bdoc]);
    }
    if (bdoc === 'aggressive') {
      const sv0 = target.specialSave && target.specialSave();
      if (sv0 && sv0.alwaysBraced) return false;
      return expectedIncomingDamage(g, target, attacker) >= 1;
    }
    /* E4b preset hive (luku 3.4): iskuryhmä braceaa vapaasti — kontaktiaseet
       eivät puolitu (Fleets s. 419-420) — paitsi jos se tarvitsee seuraavalla
       vuorolla All Ahead Fullin tai Come to New Headingin päästäkseen
       kontaktiin (Brace estää muut käskyt, Rulebook s. 47). Emo braceaa vain
       crippledinä tai kun isku uhkaa cripplata sen: Brace vie seuraavan
       vuoron Reload Ordnancen ja puolittaa laukaisun (luku 3.2). Ei noppia. */
    if (bdoc === 'auto' && isHive(g, target.fleet)) {
      const r = hiveRole(target);
      const sv1 = target.specialSave && target.specialSave();
      if (r === 'strike') {
        if (sv1 && sv1.alwaysBraced) return false;
        if (target.braceLock) return false;
        return !hiveStrikeNeedsOrders(g, target);
      }
      if (r === 'emo') {
        if (target.crippled) return true;
        const margin = target.hits - Math.ceil(target.hitsMax / 2);
        return expectedIncomingDamage(g, target, attacker) >= Math.max(1, margin * 0.6);
      }
    }
    const frac = target.hits / target.hitsMax;
    let brace;

    /* Kontaktiaseet ovat "unaffected by special orders of any kind"
       (Fleets s. 419-420) eikä Brace hidasta liikettä. Melee-alukselle
       Brace on siis lähes ilmainen: ainoa hinta on braceLock eli ei
       käskyjä seuraavalla omalla vuorolla. Se maksaa vain jos alus
       tarvitsisi silloin AAF:n tai Come to New Headingin — vaistolla
       toimiva tyranidi ei tarvitse kumpaakaan erikseen. */
    /* Kraken laskee AINA olevansa Bracessa (Fleets s. 435): todellinen Brace
       ei lisää mitään, mutta puolittaisi aseet ja lukitsisi käskyt. */
    const sv = target.specialSave && target.specialSave();
    if (sv && sv.alwaysBraced) return false;

    const meleeOnly = target.profile.weapons.every(w =>
      w.type === 'contact' || !target.weaponOk(w));
    if (meleeOnly && !target.braceLock) return true;

    /* Necron: "It does not save against hit and run attacks unless the ship
       is actually braced" (Fleets s. 400). Brace nostaa pelastuksen 2+:aan
       JA avaa sen hit-and-runille — ordnance-tulvaa vastaan se on siksi
       paljon arvokkaampi kuin tavalliselle alukselle. Hinta on panssarin
       putoaminen 4+:aan, joka maksaa vain tykkitulta vastaan. */
    if (sv && !sv.coversHitAndRun && !target.braceLock) {
      const incoming = g.ord.filter(o => o.fleet !== target.fleet && o.kind === 'craft' &&
        dist(o, target) < 40).reduce((n2, o) => n2 + o.markers.length, 0);
      if (incoming >= Math.max(2, target.turrets())) return true;
    }

    if (frac > 0.65 && target.shields() > 0) brace = false;
    else if (frac <= 0.3) brace = true;
    else if (target.crippled) brace = g.dice.chance(0.8);
    else if (target.shields() <= 0 && frac < 0.6) brace = g.dice.chance(0.6);
    else brace = g.dice.chance(0.15);
    return makesMistake(g, target.fleet, 0.55) ? !brace : brace;
  },

  novaAim(g, ship, enemies) {
    const nova = ship.profile.weapons.find(w => w.type === 'nova');
    const minRange = nova ? nova.min : 30;
    const maxRange = nova ? ship.weaponRange(nova) : 150;
    let best = null, bestScore = -1e9;
    const legal = [];
    for (const e of enemies) {
      const d = dist(ship, e);
      if (d < minRange || d > maxRange) continue;
      if (!inArc('F', arcOf(ship, e))) continue;
      if (g.hulkBlocksLos(ship, e)) continue;
      legal.push(e);
      let s = 40 - d * 0.35;
      for (const o of enemies) if (o !== e && dist(o, e) < 6) s += 8;
      s += (e.hitsMax - e.hits) * 0.5;
      if (s > bestScore) { bestScore = s; best = e; }
    }
    if (!best) return null;
    let badAim = legal.length > 0 && makesMistake(g, ship.fleet, 0.65);
    if (badAim) best = g.dice.pick(legal);
    /* RL-KOUKKU nova (vaihe 2, 18.10.2026): kohde laillisista (etukaari, min–max-kantama,
       ei hylkyä välissä), kun vaihtoehtoja on vähintään kaksi. Opettaja = best yllä.
       Valittuun tähdätään kuten hyvällä tähtäyksellä (ennakko 0,45 × nopeus). */
    if (AI.hooks && AI.hooks.nova && legal.length > 1) {
      const r = AI.hooks.nova(g, ship, legal, best, nova);
      if (r && legal.includes(r)) { best = r; badAim = false; }
    }
    const lead = badAim ? 0 : best.speed() * 0.45;
    let x = best.x + Math.cos(best.heading) * lead;
    let y = best.y + Math.sin(best.heading) * lead;
    let range = Math.hypot(x - ship.x, y - ship.y);
    const aim = { x, y, heading: 0 };
    if (range < minRange || range > maxRange || !inArc('F', arcOf(ship, aim))) {
      x = best.x; y = best.y; range = dist(ship, best);
    }
    return { x, y, range };
  },

  torpedoPlan(g, ship, w, enemies) {
    let best = null, bestRel = 999;
    const legal = [];
    const tdoc = docOf(g, ship.fleet).target;
    let bestDoc = -1e9;
    for (const e of enemies) {
      const d = dist(ship, e);
      if (d > w.speed * 2.2 || d < 3) continue;
      const rel = Math.abs(norm(bearing(ship, e) - ship.heading)) * R2D;
      if (rel > 42) continue;
      legal.push(e);
      if (tdoc !== 'auto') {
        /* E4 target: kaaren sisältä doktriinin paras kohde (kulmaero rikkoo tasapelin) */
        const sc = docTargetScore(g, ship, e) - rel * 0.05;
        if (sc > bestDoc) { bestDoc = sc; best = e; bestRel = rel; }
        continue;
      }
      if (rel < bestRel) { bestRel = rel; best = e; }
    }
    if (!best) return null;
    /* E4b preset hive (luku 3.2/3.5): boarding-torpedot ajoitetaan iskuryhmän
       kanssa. Ennen kuin isku vapautetaan, salvo laukaistaan vain jos
       iskuryhmä on lähestymässä (hyökkää ensi vuorolla) ja salvo ei ehdi
       kohteeseen jo tässä ordnance-vaiheessa. Ei noppia. */
    if (isHive(g, ship.fleet)) {
      const HP = hivePlan(g, ship.fleet);
      if (!HP.release && (!HP.anyApproach || dist(ship, best) <= w.speed + SIZES.base + SIZES.torp + 1)) return null;
    }
    /* RL-KOUKKU: kohde laillisista (keulakaari 42°, 2,2 × nopeus) tai pidätys (null = lataus säästyy).
       undefined = ei ohitusta. torpSafe-tarkistus tehdään valitulle kohteelle kuten ennen. */
    if (AI.hooks && AI.hooks.torpedo) {
      const r = AI.hooks.torpedo(g, ship, w, legal, best);
      if (r === null) return null;
      if (r && legal.includes(r)) best = r;
    }
    const poorLead = legal.length > 0 && makesMistake(g, ship.fleet, 0.62);
    if (poorLead) best = g.dice.pick(legal);
    const aimAt = (tg) => {
      const turns = Math.max(1, Math.round(dist(ship, tg) / w.speed));
      const lead = poorLead ? 0 : Math.min(tg.speed() * turns * 0.5, 18);
      const ax = tg.x + Math.cos(tg.heading) * lead;
      const ay = tg.y + Math.sin(tg.heading) * lead;
      const hh = Math.atan2(ay - ship.y, ax - ship.x);
      return norm(ship.heading + Math.max(-44 * D2R, Math.min(44 * D2R, norm(hh - ship.heading))));
    };
    let h = aimAt(best);
    /* AI-turnaus kierros 9, torpSafe 'on': omat alukset pysyvät paikallaan salvon kahden seuraavan liikkeen ajan
       (oma ordnance-vaihe, vihollisen vuoro), joten radan tarkistus laukaisuhetkellä on tarkka. */
    const tsafe = docOf(g, ship.fleet).torpSafe;
    if ((tsafe === 'on' || tsafe === 'retarget') && !w.boarding) {
      const own = g.aliveOf(ship.fleet).filter(s => s.id !== ship.id && !s.disengaged);
      const L = (w.speed || 20) * 2 + 2, R = SIZES.base + SIZES.torp + 1.0;
      const blocked = hh => {
        const ux = Math.cos(hh), uy = Math.sin(hh);
        const sx = ship.x + ux * (SIZES.base + 0.5), sy = ship.y + uy * (SIZES.base + 0.5);
        return own.some(s => { const t = (s.x - sx) * ux + (s.y - sy) * uy; if (t < -R || t > L) return false;
          return Math.abs(-(s.x - sx) * uy + (s.y - sy) * ux) < R; });
      };
      if (blocked(h)) {
        let ok = null;
        for (const off of [6, -6, 12, -12, 18, -18]) {
          const hh = norm(h + off * D2R);
          if (Math.abs(norm(hh - ship.heading)) > 44 * D2R) continue;
          if (!blocked(hh)) { ok = hh; break; }
        }
        /* torpSafe 'retarget' (kierros 10): muut lailliset kohteet kaaren sisältä, lähin kulmaltaan ensin */
        if (ok == null && tsafe === 'retarget') {
          const alt = legal.filter(e => e !== best).sort((a, b) => Math.abs(norm(bearing(ship, a) - ship.heading)) - Math.abs(norm(bearing(ship, b) - ship.heading)));
          for (const e of alt) { const hh = aimAt(e); if (!blocked(hh)) { ok = hh; best = e; break; } }
        }
        if (ok == null) return null;                 // ei laukaista omien läpi; lataus säilyy
        h = ok;
      }
    }
    return { heading: h, target: best };
  },

  /** Hammerin sama ladattu keulaputkisto ampuu vuorossa joko torpedot tai
      bombardment cannonin. Suora 4+ tuli valitaan, jos laillinen kohde on
      jo 30 cm sisällä; muuten säästetään lataus torpedosalvoon. */
  alternateProwMode(g, ship, bombardment, enemies) {
    if (!bombardment) return 'torpedo';
    const direct = enemies.filter(e => dist(ship, e) <= ship.weaponRange(bombardment) &&
      inArc(bombardment.arc, arcOf(ship, e)) && !g.hulkBlocksLos(ship, e));
    if (!direct.length) return 'torpedo';
    if (makesMistake(g, ship.fleet, 0.5)) return 'torpedo';
    return 'bombardment';
  },

  craftPlan(g, ship, w, enemies) {
    const plan = AI._craftPlanTeacher(g, ship, w, enemies);
    if (!plan || !AI.hooks || !AI.hooks.craftMix) return plan;
    const alts = withoutHooks(() => genericCraftAlternatives(g, ship, w, enemies, plan));
    return hookCraftMix(g, ship, plan, alts, { n: (w && w.bays) || 1, doctrine: false });
  },

  /** Opettajan laukaisusuunnitelma yleiselle polulle (entinen craftPlan). */
  _craftPlanTeacher(g, ship, w, enemies) {
    const cands = enemies.filter(e => dist(ship, e) < 80);
    if (!cands.length) return null;
    const poorChoice = makesMistake(g, ship.fleet, 0.68);

    if (ship.faction === 'admech') {
      /* K7 (KALIBROINTI_2a): sama Combat Air Patrol -päätös kuin muilla
         faktioilla (genericCraftPlan: ordnance-tulva ylittää oman puolustuksen
         ja hangaarikapasiteetin, Rulebook s. 81-82). Doktriinin craft/
         fighterShare-kytkimet ohjaavat AdMechinkin laukaisun doktriinipolulle
         (usesDoctrineCraft), joten tämä on 'auto'-haara. */
      if (!poorChoice) {
        const flood = ordnanceFlood(g, ship);
        if (flood && flood.pressure >= Math.max(3, (w && w.bays) || 1)) {
          return { mix: ['fury', 'fury'], target: flood.ship, host: flood.ship, mission: 'cap' };
        }
      }
      let target = cands.slice().sort((a, b) => docTargetScore(g, ship, b) - docTargetScore(g, ship, a))[0];
      if (poorChoice) target = g.dice.pick(cands);
      target = hookCraftTarget(g, ship, w, cands, target);
      // orkeilla vain 1 turret -> Starhawkit purevat; hävittäjä mukaan jos ilmassa on ork-koneita
      const enemyCraft = g.ord.some(o => o.fleet !== ship.fleet && o.kind === 'craft');
      if (poorChoice) return { mix: ['fury', 'fury'], target };
      return { mix: enemyCraft ? ['fury', 'starhawk'] : ['starhawk', 'starhawk'], target };
    }

    if (ship.faction !== 'ork') return genericCraftPlan(g, ship, w, cands, poorChoice);

    const tdoc = docOf(g, ship.fleet).target;
    const orkScore = (e) => orkCraftStrikeScore(g, ship, e) + (tdoc === 'auto' ? 0 : doctrineTargetBonus(g, ship, e, tdoc));
    let target = cands.slice().sort((a, b) => orkScore(b) - orkScore(a))[0];
    if (poorChoice) target = g.dice.pick(cands);
    target = hookCraftTarget(g, ship, w, cands, target);
    const strikeScore = orkCraftStrikeScore(g, ship, target);
    const threat = poorChoice ? null : incomingOrdnanceThreat(g, ship);

    if (threat && threat.score >= Math.max(5, strikeScore * 0.55)) {
      return {
        mix: ['fightabomma', 'fightabomma'],
        target: threat.target,
        intercept: threat.marker,
        mission: 'intercept'
      };
    }

    if (poorChoice) return { mix: ['assault', 'assault'], target, mission: 'poor-strike' };
    if (target.turrets() <= 2 && target.crippled && target.shields() <= 0) {
      return { mix: ['assault', 'assault'], target, mission: 'crippled-hit-and-run' };
    }
    return { mix: ['fightabomma', 'fightabomma'], target, mission: 'low-turret-strike' };
  },

  /** CAP:n vapautus oman liikevaiheen alussa (Rulebook s. 82; vastustajan
      ordnance-vaiheen vapautus: releaseCapOrdnance, K6).
      CAP pidetään niin kauan kuin isäntää uhkaa vihollisen ordnance (sen
      kahden liikkeen ulottuvilla). Muuten se vapautetaan torjumaan lähintä
      vihollisen ordnancea, jonka se ehtii saavuttaa; jos sellaista ei ole,
      CAP jää paikalleen, koska vapaa hävittäjä ei tee aluksille mitään. */
  releaseCap(g, wave, host) {
    /* E4 craft 'cap': CAP pidetään isännällä (luku 2). */
    if (docOf(g, wave.fleet).craft === 'cap') return null;
    const enemyOrd = g.ord.filter(o => o.fleet !== wave.fleet);
    if (!enemyOrd.length) return null;
    const threatened = enemyOrd.some(o => dist(o, host) <= 2 * (o.speed || 20) + SIZES.base * 2);
    if (threatened) return null;
    const reach = 2 * (wave.speed || 20);
    const target = enemyOrd.filter(o => dist(wave, o) <= reach)
      .sort((a, b) => dist(wave, a) - dist(wave, b))[0];
    return target ? { intercept: target } : null;
  },

  /** K6, Rulebook s. 82: CAP:sta saa lähteä myös omistajan osuudella
      vastustajan ordnance-vaiheessa. Vapautetaan, kun vihollisen aalto tai
      torpedosalvo on CAP-koneiden liikkeen päässä NYT ja uhkaa isäntää tai
      toista omaa alusta (sen oma liike ylettyy alukseen seuraavassa
      ordnance-vaiheessa) — hävittäjä poistaa sen kontaktissa 1:1 (s. 81)
      ennen kuin se ehtii iskeä. CAP jää isännälle, jos isäntää uhkaa
      muukin vihollisen ordnance, jota tämä CAP ei tavoita (suoja ennen
      kaikkea). Doktriini craft 'cap' pitää CAP:n aina. Ei kuluta noppaa. */
  releaseCapOrdnance(g, wave, host) {
    if (docOf(g, wave.fleet).craft === 'cap') return null;
    const enemyOrd = g.ord.filter(o => o.fleet !== wave.fleet && (o.kind === 'torp' || o.kind === 'craft'));
    if (!enemyOrd.length) return null;
    const own = g.aliveOf(wave.fleet);
    const reach = (wave.speed || 20) + SIZES.craft * 2;
    const threatens = (o, s) => dist(o, s) <= (o.speed || 20) + SIZES.base + SIZES.craft;
    /* torjuttava = iskukone tai torpedo (puhdas hävittäjäaalto ei vahingoita aluksia) */
    const harmful = (o) => o.kind === 'torp' ||
      (o.markers || []).some(mm => CRAFT[mm.craft] && CRAFT[mm.craft].role !== 'fighter');
    const cands = enemyOrd.filter(o => harmful(o) && dist(wave, o) <= reach && own.some(s => threatens(o, s)));
    if (!cands.length) return null;
    if (enemyOrd.some(o => harmful(o) && !cands.includes(o) && threatens(o, host))) return null;
    const weight = (o) => (o.kind === 'torp' ? (o.str || 1) : o.markers.length);
    const target = cands.sort((a, b) => (weight(b) - weight(a)) || (dist(wave, a) - dist(wave, b)))[0];
    return { intercept: target };
  },

  /* ===================================================== E4 doktriinit */

  /** Käytetäänkö doktriinin laukaisusuunnitelmaa (luku 2 craft/fighterShare)? */
  usesDoctrineCraft(g, ship) {
    const d = docOf(g, ship.fleet);
    return d.craft !== 'auto' || d.fighterShare != null || d.preset === 'hive';
  },
  /** Doktriinin laukaisusuunnitelma n laivueelle (ks. doctrineCraftPlan;
      preset hive ilman craft-kytkintä: hiveCraftPlan, luku 3.5). */
  craftPlanDoctrine(g, ship, n, enemies) {
    const d = docOf(g, ship.fleet);
    const plan = (d.preset === 'hive' && d.craft === 'auto') ? hiveCraftPlan(g, ship, n, enemies, d)
      : doctrineCraftPlan(g, ship, n, enemies, d);
    if (!plan || !plan.waves || !AI.hooks || !AI.hooks.craftMix) return plan;
    const alts = withoutHooks(() => doctrineCraftAlternatives(g, ship, n, enemies, d, plan));
    return hookCraftMix(g, ship, plan, alts, { n, doctrine: true });
  },

  /** Doktriiniaallon liike ordnance-vaiheessa (luku 4.1): koneet liikkuvat
      0..nopeus (Rulebook s. 79 "up to") tehtävänsä mukaan. Palauttaa
      { heading, dist, mission?, targetId?, interceptId?, park?, strike? }.
      Ei kuluta noppaa. */
  craftMove(g, m) {
    const sp = m.speed || 20;
    let foes = g.aliveOf(g.other(m.fleet));
    /* Mimic Engines (Fleets s. 343, E5): piilossa olevaan alukseen ordnance ei
       osu, joten miina- tai iskuaalto ei valitse sitä kohteekseen. */
    if (g.mimicActive) foes = foes.filter(e => !g.mimicHiddenFrom(e, m.fleet));
    const toward = (p, d) => ({ heading: bearing(m, p), dist: Math.max(0, Math.min(sp, d)) });
    const docT = (e) => docTargetScore(g, { x: m.x, y: m.y, fleet: m.fleet }, e);
    if (m.mission === 'intercept' || m.mission === 'escort') {
      let t = m.interceptId ? g.ord.find(o => o.id === m.interceptId && o.fleet !== m.fleet) : null;
      if (!t && m.mission === 'escort') {
        const host = m.escortId ? g.ord.find(o => o.id === m.escortId && o.fleet === m.fleet) : null;
        if (host) return Object.assign(toward(host, dist(m, host)), {});
      }
      if (!t) {
        /* uusi kohde: lähin vihollisen ordnance kahden liikkeen päässä */
        const near = g.ord.filter(o => o.fleet !== m.fleet && dist(m, o) <= sp * 2 + 2)
          .sort((a, b) => dist(m, a) - dist(m, b))[0];
        if (near) t = near;
      }
      if (t) return Object.assign(toward(t, dist(m, t) + 1), { interceptId: t.id, mission: 'intercept' });
      const hd = docOf(g, m.fleet);
      const sc = (hd.preset === 'hive' && hd.craft === 'auto' && HIVE_SCREEN_SPLIT)
        ? hiveScreenPoint(g, m.fleet, m.mineSlot || 0) : screenPoint(g, m.fleet);
      if (!sc) return { heading: m.heading || 0, dist: 0, interceptId: null };
      return Object.assign(toward(sc, dist(m, sc)), { interceptId: null, park: dist(m, sc) <= sp });
    }
    if (m.mission === 'mine') {
      /* Isku kun vihollisalus on aallon liikkeen päässä (luku 4.3). */
      const reach = sp + SIZES.base + SIZES.craft;
      const inReach = foes.filter(e => dist(m, e) <= reach);
      if (inReach.length) {
        const t = inReach.sort((a, b) => (docT(b) - docT(a)) || (dist(m, a) - dist(m, b)))[0];
        return Object.assign(toward(t, sp), { mission: 'strike', targetId: t.id, strike: t });
      }
      const h = mineHoldPoint(g, m.fleet, m.mineSlot, m.mineSlots, m.owner);
      if (!h) return { heading: m.heading || 0, dist: 0 };
      /* Asemiin jäänyt aalto pysyy paikallaan kunnes vihollinen tulee sen
         liikkeen päähän (luku 4.3). Uusi asema haetaan vain jos miina on
         käynyt hyödyttömäksi: ei vihollista 60 cm:n eikä omaa alusta
         40 cm:n säteellä. */
      if (m.minePlaced) {
        const useful = foes.some(e => dist(m, e) <= 60) || g.aliveOf(m.fleet).some(s => dist(m, s) <= 40);
        if (useful) return { heading: m.heading || 0, dist: 0, park: true };
      }
      /* Aalto joka on jo vihollisen reitillä (≤ 6 cm omasta janastaan
         vihollinen → suojattava alus) ja vähintään 10 cm suojattavan edessä on
         asemissa: se jää odottamaan eikä jahtaa vihollisen liikkeen mukana
         siirtyvää laskennallista pistettä (TULKINNAT T-E4-3). */
      if (segmentDistance(m, h.from, h.to) <= 6 &&
          dist(m, h.protect) >= Math.min(10, dist(h, h.protect))) {
        return { heading: m.heading || 0, dist: 0, park: true, place: true };
      }
      const d = dist(m, h);
      return Object.assign(toward(h, d), { park: d <= sp, place: d <= sp, unplace: !!m.minePlaced });
    }
    /* strike (oletus): kohti kohdealusta täysi liike */
    let t = g.ships.find(s => s.id === m.targetId && s.alive && s.fleet !== m.fleet);
    if (!t) {
      if (!foes.length) return { heading: m.heading || 0, dist: 0 };
      t = foes.slice().sort((a, b) => (docT(b) - docT(a)) || (dist(m, a) - dist(m, b)))[0];
    }
    /* E4b preset hive (luku 3.5 "ajoitettuna iskuryhmän kanssa"): ennen kuin
       Hive Mind vapauttaa iskun, aalto pysähtyy iskun ulottuville (seuraavalla
       vuorolla kohteeseen) eikä koske vihollisalukseen. */
    const hdoc = docOf(g, m.fleet);
    const hiveWave = hdoc.preset === 'hive' && hdoc.craft === 'auto';
    const HPw = hiveWave ? hivePlan(g, m.fleet) : null;
    const strikeReach = sp + SIZES.base + SIZES.craft;
    if (HPw && HPw.release && dist(m, t) > strikeReach) {
      /* Isku vapautettu: jos kohde ei ole ulottuvilla, aalto iskee
         vaarallisimpaan ulottuvilla olevaan alukseen (ajoitus ratkaisee). */
      let bestE = null, bs = -1;
      for (const e of foes) {
        if (dist(m, e) > strikeReach - 0.3) continue;
        const v = HPw.danger.get(e.id) || 0;
        if (v > bs) { bs = v; bestE = e; }
      }
      if (bestE) t = bestE;
    }
    if (HPw && !HPw.release) {
      /* Odotusetäisyys: iskun ulottuvilla ensi vuorolla (2 cm varaa), mutta
         ei kosketusta nyt. */
      const keep = SIZES.base + SIZES.craft + 1;
      const stage = Math.max(keep + 0.5, strikeReach - 2);
      let go = Math.max(0, Math.min(sp, dist(m, t) - stage));
      /* reitti ei saa sivuta muuta vihollisalusta (kontakti = isku, s. 75) */
      const h = bearing(m, t);
      for (const e of foes) {
        for (let s = 0; s <= go; s += 1) {
          if (Math.hypot(m.x + Math.cos(h) * s - e.x, m.y + Math.sin(h) * s - e.y) < keep) { go = Math.max(0, s - 1); break; }
        }
      }
      return { heading: h, dist: go, targetId: t.id, park: go < 2 };
    }
    return Object.assign(toward(t, sp), { targetId: t.id });
  },

  /** shootOrdnance (luku 2, A2-L19, Rulebook s. 75): ammutaanko tällä aseella
      lähintä vihollisen ordnancea aluskohteen sijaan. Lähin markeri ei vaadi
      Ld-testiä. Palauttaa markerin tai null. Ei kuluta noppaa. */
  ordnanceShot(g, ship, w, cands, marker, mode) {
    if (!marker || mode === 'never') return null;
    const own = g.aliveOf(ship.fleet);
    if (!own.length) return null;
    let eta = 99;
    for (const s of own) eta = Math.min(eta, dist(marker, s) / Math.max(1, marker.speed || 20));
    if (!isStrikeWave(marker)) return null;                   // pelkät hävittäjät eivät uhkaa aluksia
    if (mode === 'prefer') return eta <= 2 ? marker : null;
    /* auto: aallon odotettu vahinko vs aluskohteen odotettu vahinko */
    const need = w.type === 'bombardment' ? 4 : 6;
    let dice;
    let fp = w.fp != null ? w.fp : (w.fpDice ? w.fpDice.plus + 3.5 * w.fpDice.n : (w.str || 0));
    fp = Math.max(0, Math.round(fp));                         // gunnery-taulukko on kokonaisluvuille
    if (w.type === 'battery' || w.type === 'bombardment') {
      fp = Math.max(0, Math.round(ship.reduceWeapon ? ship.reduceWeapon(fp) : fp));
      let col = B.ORDNANCE_COLUMN;
      if (g.columnShifts) for (const sh of g.columnShifts(ship, w, marker)) col += sh[1];
      col = Math.max(0, Math.min(4, col));
      dice = B.gunneryDice(fp, col);
    } else dice = ship.reduceWeapon ? ship.reduceWeapon(w.str || 0) : (w.str || 0);
    const pKill = 1 - Math.pow((need - 1) / 6, dice);
    const urgency = eta <= 1 ? 1 : eta <= 2 ? 0.7 : 0.3;
    const evWave = pKill * wavePayload(marker) * urgency;
    const nearest = cands.slice().sort((a, b) => dist(ship, a) - dist(ship, b))[0];
    let evShip = 0;
    if (nearest) {
      const arm = armourToward(nearest, ship);
      if (w.type === 'lance') evShip = (ship.reduceWeapon ? ship.reduceWeapon(w.str || 0) : (w.str || 0)) * 0.5;
      else {
        let col = g.baseColumnFor ? g.baseColumnFor(nearest, ship, w) : 1;
        if (g.columnShifts) for (const sh of g.columnShifts(ship, w, nearest)) col += sh[1];
        col = Math.max(0, Math.min(4, col));
        evShip = B.gunneryDice(fp, col) * (w.type === 'bombardment' ? 0.5 : Math.max(0, 7 - arm) / 6);
      }
      if (nearest.shields && nearest.shields() > 0) evShip = Math.max(0, evShip - Math.min(evShip, nearest.shields()) * 0.6);
    }
    return evWave > evShip ? marker : null;
  },

  /** disengage 'auto' (A2-L14, luku 2): crippled capital, crippled
      escort-laivue tai laivasto joka on menettänyt yli 60 % pisteistään
      yrittää irtautua. Myös laivue jonka jäsen jo irtautui (Rulebook s. 57).
      Ei kuluta noppaa. */
  wantsDisengage(g, members, phase) {
    const want = AI._wantsDisengageTeacher(g, members, phase);
    /* RL-KOUKKU disengage (vaihe 2, 18.10.2026): irtautuminen on päätös, kun doktriini on 'auto',
       yritys ei ole sääntöjen pakottama (RB s. 57: Ld 1 tai laivuetoveri jo lähti) ja tilanne
       on realistinen (opettaja haluaa, jäsen crippled, escort-laivue menettänyt jäsenen tai
       laivasto ≥ 25 % pisteistään). phase 'test' = Ld-testi liikevaiheen lopussa, muuten
       planMoven vetäytymisliike. Ilman koukkua polku on bitilleen entinen. */
    if (!AI.hooks || !AI.hooks.disengage) return want;
    const alive = members.filter(m => m.alive);
    if (!alive.length) return want;
    const fleet = alive[0].fleet;
    if (docOf(g, fleet).disengage !== 'auto') return want;
    if ((g.ldForcesDisengage && alive.some(m => g.ldForcesDisengage(m))) || alive.some(m => m.squad && m.squad.mustDisengage)) return want;
    if (!want && !disengageRelevant(g, alive)) return want;
    const r = AI.hooks.disengage(g, alive, phase === 'test' ? 'test' : 'move', want);
    return r == null ? want : !!r;
  },

  /** Opettajan irtautumispäätös (entinen wantsDisengage). */
  _wantsDisengageTeacher(g, members, phase) {
    const want = AI._disengageWanted(g, members);
    if (!want || phase !== 'test') return want;
    const alive = members.filter(m => m.alive);
    const fleet = alive[0].fleet;
    if (docOf(g, fleet).disengageOdds !== 'check') return want;
    /* Pakko (RB s. 57: Ld 1 tai laivuetoveri jo lähti) testataan aina. Tyranidien synapsiketju ohitetaan. */
    if ((g.ldForcesDisengage && alive.some(m => g.ldForcesDisengage(m))) || alive.some(m => m.squad && m.squad.mustDisengage)) return want;
    if (alive[0].rules && alive[0].rules.instinctive) return want;
    if (alive[0].rules && alive[0].rules.fadeOut) return want;
    const eff = disengageEffLd(g, alive);
    return ldPass(eff) >= 0.3 && eff >= 2;
  },

  /** Haluaako yksikkö irtautua (päätös, ei testin kannattavuutta). */
  _disengageWanted(g, members) {
    const alive = members.filter(m => m.alive);
    if (!alive.length) return false;
    const fleet = alive[0].fleet;
    if (docOf(g, fleet).disengage !== 'auto') return false;
    /* RB s. 57: Leadership 1 tai alle → pakko yrittää irtautua. */
    if (g.ldForcesDisengage && alive.some(m => g.ldForcesDisengage(m))) return true;
    if (alive.some(m => m.squad && m.squad.mustDisengage)) return true;
    const dd = docOf(g, fleet);
    if (dd.fleetRetreat === 'score' || dd.fleetRetreat === 'score2' || dd.fleetRetreat === 'score3') {
      const r = retreatByScore(g, fleet);
      if (r === true) return true;
      if (r === null && fleetLossFraction(g, fleet) > 0.6) return true;
    } else if (fleetLossFraction(g, fleet) > 0.6) return true;
    const sq = alive[0].squad;
    /* E4c aggressive hive: the melee drones keep attacking after losses
       ("stay in contact", user 7.10.2026); only the fleet-level retreat,
       a forced test (Ld) or a squadron member that already left applies. */
    if (isHive(g, fleet) && hiveAgg(g, fleet) && hiveRole(alive[0]) === 'strike') return false;
    if (alive[0].profile.type === 'Escort' && sq && sq.members && sq.members.length > 1) {
      const lost = sq.members.filter(m => m.hulk || m.dead).length;
      const half = lost > 0 && lost >= Math.floor(sq.members.length / 2);
      if (half && dd.escortStay === 'smart') {
        /* Puolet menettänyt laivue antaa irtautuessaan 25 % (RB s. 123); pysyminen riskeeraa loput.
           Pysy, jos odotettu vaurio vihollisen seuraavalta vuorolta on alle puolet jäljellä olevista hiteistä. */
        const hp = alive.reduce((n, m) => n + Math.max(0, m.hits), 0);
        const threat = alive.reduce((n, m) => n + incomingThreatTotal(g, m), 0) / Math.max(1, alive.length);
        return threat >= 0.5 * hp;
      }
      return half;
    }
    /* Capital-alukset (myös laivueessa) irtautuvat erikseen (RB s. 57):
       vain crippled-alus itse haluaa pois, ehjät toverit jatkavat. */
    if (dd.stayCrippled === 'smart') {
      /* Crippled ja irtautunut antavat saman 25 % (RB s. 123): pois lähteminen säästää vain
         loput 75 %, jos alus muuten tuhoutuisi. Jää, jos odotettu vaurio vihollisen seuraavalta
         vuorolta on alle puolet jäljellä olevista hiteistä ja aluksella on ammuttavaa. */
      const enemies = g.enemiesOf(alive[0]);
      return alive.some(m => {
        if (m.profile.type === 'Escort' || !m.crippled) return false;
        if (m.hits <= 1) return true;
        const shoots = enemies.some(e => outgoing(m, e, null, g) > 0 || dist(m, e) <= m.speed() + engageRange(m));
        return !shoots || incomingThreatTotal(g, m) >= 0.5 * m.hits;
      });
    }
    return alive.some(m => m.profile.type !== 'Escort' && m.crippled);
  },

  // Kohdennettujen AI-regressioiden rajapinta. Ei käytetä moottorin pelikulussa.
  /* RL (rl/): koukut asetetaan ulkoa (rl_hooks.js). null = ei koukkuja = entinen polku. */
  hooks: null,
  /* RL: piirteiden laskennan apurit (eivät kuluta noppaa, eivät muuta tilaa). */
  _rl: Object.freeze({ outgoing, expectedHitsVs, expectedIncomingDamage, targetScore, docOf, hitValue,
    weaponTargetValue, isHive, hiveRole, wavePayload, isStrikeWave, armourToward, ldPass, hasContactWeapons, bayCount,
    docTargetScore, boardOpportunity, orkRamChoice, orkBoardingChoice, nd6PassProbability, ordnanceFlood, incomingOrdnanceThreat,
    fleetLossFraction, retreatByScore, incomingThreatTotal, disengageEffLd, ordnanceFlood, ordnanceThreats, enemyOrdnancePotential,
    roleOfCraft }),
  _doctrine: Object.freeze({
    heavyGunzPosition,
    orkBoardingChoice,
    orkRamChoice,
    incomingOrdnanceThreat,
    orkCraftStrikeScore,
    boardingExpectation,
    boardingPlanState
  }),
  _geometry: Object.freeze({ project, presentationFactor, COLUMN_FACTOR, maneuvers, escapeTrapStep, edgeEscapeStep, rangeDoctrineScore }),
  /* E4c: preset hive helpers for tests and diagnostics (no dice, no state). */
  _hive: Object.freeze({ hivePlan, hiveRole, hiveContactManeuvers, hiveCloseManeuvers, hivePathContact, hiveMoveScore, hiveCanShootFrom })
};

window.BFGAI = AI;
})();
