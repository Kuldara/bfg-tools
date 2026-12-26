/* ==========================================================================
   analysis.js — tekoälystä riippumattomat analyysit

   1. Tuliduellimatriisi  — ajaa moottorin duel-tilassa etäisyys × asento
                            -ruudukon. Liikettä eikä asemointia ei ole, joten
                            tulos mittaa pelkkää asejärjestelmien vaihtoa.
   2. Pisteteho           — suljetun muodon todennäköisyyslaskenta. Ei noppia,
                            ei pelejä, ei tekoälyä: odotettu vaurio vuorossa ja
                            odotettu kestävyys, molemmat sataa pistettä kohti.

   Molemmat käyttävät samoja sääntötaulukoita kuin moottori (rules.js).
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const { PROFILES, sideView, CRAFT, gunneryDice, baseColumn } = B;

/* --------------------------------------------------------------- APURIT */

/** noppalausekkeen odotusarvo: {n,d,plus} → n * (d+1)/2 + plus */
function diceMean(spec) {
  if (!spec) return 0;
  return (spec.n || 1) * (((spec.d || 6) + 1) / 2) + (spec.plus || 0);
}

/** aseen odotettu firepower / strength ilman käskyjä ja vaurioita */
function weaponPower(w) {
  if (w.fp != null) return w.fp;
  if (w.fpDice) return diceMean(w.fpDice);
  if (w.str != null) return w.str;
  if (w.strDice) return diceMean(w.strDice);
  return 0;
}

/** P(D6 ≥ n) */
function pHit(n) { return Math.max(0, Math.min(6, 7 - n)) / 6; }

/** asento → kohteen orientaatio ja panssarifasetti */
const ASPECT = {
  bow:   { orient: 'closing', armour: 'front', arcs: { F: true, LFR: true, L: false, R: false } },
  beam:  { orient: 'abeam',   armour: 'side',  arcs: { F: false, LFR: true, L: true, R: true } },
  stern: { orient: 'away',    armour: 'rear',  arcs: { F: false, LFR: false, L: false, R: false } }
};
const ASPECT_FI = { bow: 'keula', beam: 'kylki', stern: 'perä' };

/* ------------------------------------------------------ 1. PISTETEHO */

/**
 * Odotettu vaurio, jonka `attacker` tekee `defender`-profiiliin yhdessä
 * ampumavaiheessa, kun etäisyys on `range` ja puolustaja näyttää asennon
 * `aspect`. Hyökkääjän oma asento määrää mitkä kaaret kantavat.
 *
 * Mukana: gunnery table, sarakesiirrot, panssarifasetti, kilvet, turretit,
 * heavy gunzin tuplavaurio, lanssien panssarin ohitus, torpedot ja pommittajat.
 * Ei mukana: kriittiset osumat, erikoiskäskyt, blast markerit, maasto.
 */
function expectedDamage(attacker, defender, range, aspect, attackerAspect) {
  const A = PROFILES[attacker], D = PROFILES[defender];
  const asp = ASPECT[aspect] || ASPECT.beam;
  const own = ASPECT[attackerAspect || 'beam'] || ASPECT.beam;
  const armour = D.armour[asp.armour];
  const lowestArmour = Math.min(D.armour.front, D.armour.side, D.armour.rear);
  const isEscort = D.type === 'Escort';

  let shielded = 0;   // osumat jotka kilvet voivat imeä
  let bypass = 0;     // osumat jotka ohittavat kilvet (torpedot, pommittajat)
  const parts = [];

  for (const w of A.weapons) {
    const power = weaponPower(w);

    if (w.type === 'battery' || w.type === 'lance' || w.type === 'bombardment') {
      if (!own.arcs[w.arc]) continue;
      if (range > (w.range || 0)) continue;
      let hits;
      if (w.type === 'battery' || w.type === 'bombardment') {
        // Rulebook s. 62: capital closing = sarake 1, Defence-kohde = 0.
        // Eldar-patterit ja lightning arc: kohde aina lähestyvä (Fleets s. 304, s. 400).
        const closing = w.type === 'battery' &&
          (w.lightningArc || !!B.factionRules(A.faction).batteriesAlwaysClosing);
        let col = baseColumn(closing ? 'closing' : asp.orient, isEscort, D.type === 'Defence');
        if (!w.heavy) {                                  // heavy gunz: ei kantamasiirtoja
          if (range <= 15) col -= 1;
          if (range > 30) col += 1;
        }
        col = Math.max(0, Math.min(4, col));
        hits = gunneryDice(Math.round(power), col) * pHit(armour);
        if (w.heavy) hits *= 2;                          // jokainen osuma = 2 vauriota
      } else {
        hits = power * pHit(4);                          // lanssi: 4+, panssari ei vaikuta
      }
      shielded += hits;
      parts.push({ name: w.fi || w.name, dmg: hits, kind: w.type });
      continue;
    }

    if (w.type === 'torpedo') {
      if (!own.arcs.F) continue;                         // torpedot vain keulakaareen
      if (range > (w.speed || 30) * 2) continue;         // ehtii kahdessa ordnance-vaiheessa
      const turretsStop = D.turrets * pHit(4);
      const str = Math.max(0, power - turretsStop);
      const hits = str * pHit(armour);
      // torpedot ladataan uudelleen joka toinen vuoro
      bypass += hits / 2;
      parts.push({ name: w.fi || w.name, dmg: hits / 2, kind: 'torpedo' });
      continue;
    }

    if (w.type === 'bay') {
      const bays = w.bays != null ? w.bays : diceMean(w.baysDice);
      // oletus: pommittajat (tai fighta-bommat) koko kapasiteetilla
      const craftKey = (w.craft || []).find(c => CRAFT[c] && CRAFT[c].role !== 'fighter') || (w.craft || [])[0];
      const craft = CRAFT[craftKey];
      if (!craft) continue;
      const survivors = Math.max(0, bays - D.turrets * pHit(4));
      const die = craft.attackDie === 3 ? 2 : 3.5;       // D3 tai D6 keskiarvo
      let attacks = survivors * Math.max(0, die - D.turrets);
      if (craft.role === 'both') attacks += survivors;   // fighta-bomma: +1 per marker
      const hits = attacks * pHit(lowestArmour);
      bypass += hits / 2;                                // lataus joka toinen vuoro
      parts.push({ name: w.fi || w.name, dmg: hits / 2, kind: 'bay' });
      continue;
    }

    if (w.type === 'nova') {
      if (!own.arcs.F) continue;
      if (range < (w.min || 30) || range > (w.range || 150)) continue;
      // karkea: sapluuna osuu harvoin, keskimäärin ~0,5 osumaa laukauksessa
      shielded += 0.5;
      parts.push({ name: w.fi || w.name, dmg: 0.5, kind: 'nova' });
    }
  }

  /* HUOM: kilpiä EI vähennetä tässä. Kilvet imevät osumia kerran
     ampumavaihetta kohti koko vastustajan tulta vastaan, ei jokaista ampujaa
     vastaan erikseen. Vähennys tehdään laivastotasolla pointsEfficiency():ssa
     — juuri se tekee keskitetystä tulesta arvokasta ja rankaisee montaa
     pientä salvoa. */
  return {
    shielded,                                   // osumat joita kilvet voivat imeä
    bypass,                                     // torpedot ja pommittajat: ohittavat kilvet
    raw: shielded + bypass,
    parts: parts.sort((a, b) => b.dmg - a.dmg)
  };
}

/** Yhden ampumavaiheen tulos kohdetta vastaan, kun koko laivasto ampuu siihen. */
function fleetVolley(attackerKeys, defenderKey, range, defAspect, atkAspect) {
  const D = PROFILES[defenderKey];
  let shielded = 0, bypass = 0;
  const per = [];
  for (const k of attackerKeys) {
    const r = expectedDamage(k, defenderKey, range, defAspect, atkAspect);
    shielded += r.shielded; bypass += r.bypass;
    per.push({ key: k, shielded: r.shielded, bypass: r.bypass, parts: r.parts });
  }
  const absorbed = Math.min(shielded, D.shields);
  const through = shielded - absorbed + bypass;
  // jaetaan läpi menneet osumat ampujille niiden raakatuotoksen suhteessa
  const rawTotal = shielded + bypass;
  for (const p of per) {
    p.share = rawTotal > 0 ? (p.shielded + p.bypass) / rawTotal : 0;
    p.damage = through * p.share;
  }
  return { through, absorbed, rawTotal, per };
}

/** Kuinka monta ampumavaihetta alus kestää annettua vauriotahtia vastaan. */
function survivability(defender, damagePerTurn) {
  const D = PROFILES[defender];
  if (damagePerTurn <= 0) return Infinity;
  return D.hits / damagePerTurn;
}

/**
 * Koko laivastojen pisteteho annetulla etäisyydellä ja asennoilla.
 * Palauttaa aluskohtaiset rivit ja laivastokohtaiset summat.
 */
function pointsEfficiency(fleets, range, aspects) {
  const out = { A: [], B: [], totals: {} };
  const asp = aspects || { A: 'beam', B: 'bow' };

  for (const side of ['A', 'B']) {
    const foe = side === 'A' ? 'B' : 'A';
    const foeList = fleets[foe], ownList = fleets[side];

    /* Hyökkäys: koko laivasto ampuu yhteen kohteeseen kerrallaan (keskitetty
       tuli), kilvet vähennetään kerran, ja läpi menneet osumat jaetaan
       ampujille. Keskiarvoistetaan mahdollisten kohteiden yli. */
    const dealt = {}, partSum = {};
    for (const k of ownList) { dealt[k] = 0; partSum[k] = {}; }
    for (const fk of foeList) {
      const v = fleetVolley(ownList, fk, range, asp[foe], asp[side]);
      for (const p of v.per) {
        dealt[p.key] += p.damage / foeList.length;
        for (const w of p.parts) {
          partSum[p.key][w.name] = (partSum[p.key][w.name] || 0) + w.dmg / foeList.length;
        }
      }
    }

    /* Puolustus: koko vihollislaivasto ampuu tähän alukseen. */
    for (const key of ownList) {
      const P = PROFILES[key];
      const inc = fleetVolley(foeList, key, range, asp[side], asp[foe]);
      const dmg = dealt[key];
      out[side].push({
        key, name: P.name + (P.variant ? ' (' + P.variant + ')' : ''), type: P.type,
        points: P.points, hits: P.hits, shields: P.shields, turrets: P.turrets,
        armour: P.armour,
        damage: dmg,
        damagePer100: P.points ? dmg / P.points * 100 : 0,
        shieldAbsorb: inc.absorbed,
        incoming: inc.through,
        survivalTurns: inc.through > 0 ? P.hits / inc.through : Infinity,
        topWeapons: Object.entries(partSum[key]).sort((a, b) => b[1] - a[1]).slice(0, 3)
      });
    }
  }

  for (const side of ['A', 'B']) {
    const rows = out[side];
    out.totals[side] = {
      points: rows.reduce((s, r) => s + r.points, 0),
      damage: rows.reduce((s, r) => s + r.damage, 0),
      hits: rows.reduce((s, r) => s + r.hits, 0)
    };
    out.totals[side].damagePer100 = out.totals[side].points
      ? out.totals[side].damage / out.totals[side].points * 100 : 0;
  }
  return out;
}

/* --------------------------------------------------- 2. TULIDUELLIMATRIISI */

const DUEL_RANGES = [10, 15, 20, 30, 45, 60];
const DUEL_PAIRS = [
  { key: 'bow-bow',    A: 'bow',  B: 'bow',  fi: 'Molemmat keula vastakkain' },
  { key: 'beam-bow',   A: 'beam', B: 'bow',  fi: 'AdMech kylki · orkit keula' },
  { key: 'beam-beam',  A: 'beam', B: 'beam', fi: 'Molemmat kylki' },
  { key: 'beam-stern', A: 'beam', B: 'stern', fi: 'AdMech kylki · orkit perä' }
];

/** Ajaa yhden ruudun: N taistelua kiinteällä etäisyydellä ja asennolla. */
function duelCell(games, range, pair, opts) {
  opts = opts || {};
  const base = (opts.seedBase >>> 0) || 12345;
  let a = 0, o = 0, d = 0, vpA = 0, vpO = 0, turns = 0;
  for (let i = 0; i < games; i++) {
    const r = window.BFGEngine.simulate((base + i * 2654435761) >>> 0, opts.maxTurns || 8, {
      skills: opts.skills, fleets: opts.fleets,
      duel: { range, A: pair.A, B: pair.B }
    });
    if (r.winner === 'A') a++; else if (r.winner === 'B') o++; else d++;
    vpA += r.A; vpO += r.B; turns += r.turns;
  }
  return { a, o, d, games, orkWin: 100 * o / games, admechWin: 100 * a / games,
    vpA: vpA / games, vpO: vpO / games, turns: turns / games };
}

window.BFGAnalysis = {
  expectedDamage, pointsEfficiency, survivability, weaponPower, diceMean,
  duelCell, DUEL_RANGES, DUEL_PAIRS, ASPECT_FI
};
})();
