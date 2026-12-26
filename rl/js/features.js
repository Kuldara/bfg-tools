'use strict';

/**
 * features.js — pelitilan numeerinen esitys neuroverkolle (FEATURE_VERSION 3).
 *
 * Kymmenen päätöstyyppiä (DTYPE): 0 liike (planMove), 1 aseen kohde (pickTarget),
 * 2 Brace (wantsBrace), 3 torpedot (torpedoPlan: kohde tai pidätys), 4 hyökkäyskoneiden
 * kohde (craftPlan / doctrineCraftPlan), 5 boardaus kontaktissa (planMove 1), 6 rammaus
 * (planMove 2), 7 irtautuminen (wantsDisengage: vetäytymisliike tai Ld-testi),
 * 8 Reload Ordnance (planMoven käskyn jälkikorjaus), 9 Nova Cannonin kohde (novaAim),
 * 10 hyökkäyskoneiden tehtävä ja kokoonpano (craftPlan / craftPlanDoctrine, vaihe 2b).
 * Jokaiselle päätökselle rakennetaan
 *
 *   glob   Float32Array[GLOB_F]            tilanne päättävän aluksen (ego) näkökulmasta
 *   ships  Float32Array[nShips*SHIP_F]     muut elossa olevat alukset egon koordinaatistossa
 *   cands  Float32Array[nCands*CAND_F]     lailliset ehdokkaat (moottorin/heuristiikan joukko)
 *
 * Kaikki luvut on skaalattu suunnilleen välille [-1, 1]. Piirteet EIVÄT kuluta
 * noppaa eivätkä muuta pelitilaa; apurit tulevat ai.js:n BFGAI._rl-oliosta.
 *
 * Indeksikartat ovat alla kommentteina — ne ovat osa painotiedoston sopimusta:
 * jos lisäät piirteen, nosta FEATURE_VERSION ja kouluta uudelleen.
 * v1 → v2 (18.10.2026): GLOB_F 96 → 104 (päätöstyypit 3–6 kohdissa 96–99), uudet ehdokastyypit.
 * v3 → v4 (19.10.2026): vain LISÄYKSIÄ taulukoiden loppuun (SHIP_F 28 → 36, GLOB_F 104 → 120, CAND_F 40 → 48):
 * lataustilat, brace-lukko, laivuejäsenyys, Ld, maasto ja blast markerit. Vanhat verkot lukevat oman etuliitteensä
 * (policy.js: painojen syötemitat ≤ piirteiden mitat), joten ne pelaavat bitilleen kuten ennen.
 * v2 → v3 (18.10.2026, vaihe 2): päätöstyypit 7–10 globaalin varapaikoissa 100–103. Mitat ja tyyppien
 * 0–6 piirteet ennallaan, joten v2-painot toimivat sellaisinaan (uudet tyypit opettajalle, ks.
 * rl_hooks.js trainedDtypes).
 */

const { DIM } = require('./policy');

const FEATURE_VERSION = 4;
const MAX_SHIPS = 40;
const DTYPES = 11;
const LEGACY_DTYPES = 7;   // painot, joiden otsikossa ei ole meta.dtypes, osaavat tyypit 0–6

const FACTIONS = ['admech', 'ork', 'imperial', 'spacemarines', 'chaos', 'eldar', 'darkeldar', 'necron', 'tyranid', 'tau'];
const ORDER_IDX = { lock: 1, aaf: 2, cnh: 3, br: 4, reload: 5, brace: 6 };

function B() { return global.BFG; }
function R() { return global.BFGAI._rl; }

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const n1 = (v, s) => clamp(v / s, -1, 1);
const nz = (v, s) => clamp(v / s, 0, 1);

function shipClass(s) {
  const t = s.profile.type;
  if (t === 'Escort') return 0;
  if (t === 'Battleship' || t === 'Grand Cruiser' || s.hitsMax >= 10) return 2;
  return 1;
}
function hasWeapon(s, type) { return s.profile.weapons.some(w => w.type === type); }
function edgeDist(x, y) { const T = B().TABLE; return Math.min(x, T.w - x, y, T.h - y); }
/* v4: maasto ja blast markerit */
function inTerrain(g, p, type) { return g.terrain && g.terrain.length ? !!g.terrainAt(p, type, B().SIZES.base) : false; }
/** Lähin annetun tyyppisen maastokohteen reuna (ellipsin säteiden maksimilla arvioitu) ja sen keskipiste. */
function nearestTerrain(g, p, types) {
  let best = null, bd = 1e9;
  for (const t of g.terrain || []) {
    if (!types.includes(t.type)) continue;
    const d = Math.max(0, Math.hypot(t.x - p.x, t.y - p.y) - Math.max(t.rx || 0, t.ry || 0));
    if (d < bd) { bd = d; best = t; }
  }
  return best ? { t: best, d: bd } : null;
}
function squadOf(s) { return s.squad && s.squad.members ? s.squad : null; }
function squadAlive(s) { const q = squadOf(s); return q ? q.members.filter(m => m.alive && !m.disengaged).length : 1; }
function vpScale(g) {
  if (g.battle && g.battle.vp === 'standard') return Math.max(100, (g.fleetPoints.A + g.fleetPoints.B) / 2);
  let h = 0;
  for (const s of g.ships) h += s.hitsMax;
  return Math.max(8, h / 2);
}
/** Varmistus: ei-aarellinen piirre (puuttuva kentta, 0/0) nollataan, jotta verkko ei saa NaN:ia. */
function sanitize(a) { for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) a[i] = 0; return a; }

/** egon koordinaatisto: x = egon keula, y = oikea kylki */
function frame(E) { return { c: Math.cos(E.heading), s: Math.sin(E.heading), x: E.x, y: E.y }; }
function toFrame(F, x, y) {
  const dx = x - F.x, dy = y - F.y;
  return { x: dx * F.c + dy * F.s, y: -dx * F.s + dy * F.c };
}
/** cos/sin suunnasta egosta pisteeseen egon keulaan nähden */
function relBearing(E, x, y) {
  const rel = Math.atan2(y - E.y, x - E.x) - E.heading;
  return [Math.cos(rel), Math.sin(rel)];
}
/** lähestyykö kohde egoa (kohteen keula osoittaa egoa kohti): cos(kulma) */
function closingCos(c, E) {
  const rel = Math.atan2(E.y - c.y, E.x - c.x) - c.heading;
  return Math.cos(rel);
}

/* ------------------------------------------------------------ alukset */
/*  0 isEnemy  1 dx/60  2 dy/60  3 d/60  4 cos(dHeading)  5 sin(dHeading)
    6 ux  7 uy  8 hits/hitsMax  9 hitsMax/12  10 shields/4  11 turrets/4
   12 speed/30  13 crippled  14 ord lock  15 ord brace  16 ord liike (aaf/cnh/br)  17 ord reload
   18 points/300  19 escort  20 cruiser-luokka  21 battleship-luokka
   22 hasBays  23 hasTorps  24 hasLance  25 outgoing(ego→s)/20 (vain vihollinen)
   26 outgoing(s→ego)/20 (vain vihollinen)  27 blastContact/3
   v4: 28 torpedot ladattu  29 hangaarit ladattu  30 braceLock  31 samassa laivueessa kuin ego  32 laivueen elossa/4
   33 asteroidikentässä  34 kaasupilvessä  35 Ld/10 */
function shipFeats(g, E, F, s, out, o) {
  const enemy = s.fleet !== E.fleet;
  const p = toFrame(F, s.x, s.y);
  const d = Math.hypot(p.x, p.y);
  const dh = s.heading - E.heading;
  out[o + 0] = enemy ? 1 : 0;
  out[o + 1] = n1(p.x, 60); out[o + 2] = n1(p.y, 60); out[o + 3] = nz(d, 60);
  out[o + 4] = Math.cos(dh); out[o + 5] = Math.sin(dh);
  out[o + 6] = d > 1e-6 ? p.x / d : 0; out[o + 7] = d > 1e-6 ? p.y / d : 0;
  out[o + 8] = nz(s.hits, s.hitsMax); out[o + 9] = nz(s.hitsMax, 12);
  out[o + 10] = nz(s.shields(), 4); out[o + 11] = nz(s.turrets(), 4);
  out[o + 12] = nz(s.speed(), 30); out[o + 13] = s.crippled ? 1 : 0;
  out[o + 14] = s.orders === 'lock' ? 1 : 0; out[o + 15] = s.orders === 'brace' ? 1 : 0;
  out[o + 16] = (s.orders === 'aaf' || s.orders === 'cnh' || s.orders === 'br') ? 1 : 0;
  out[o + 17] = s.orders === 'reload' ? 1 : 0;
  out[o + 18] = nz(s.points, 300);
  const sc = shipClass(s);
  out[o + 19] = sc === 0 ? 1 : 0; out[o + 20] = sc === 1 ? 1 : 0; out[o + 21] = sc === 2 ? 1 : 0;
  out[o + 22] = hasWeapon(s, 'bay') ? 1 : 0; out[o + 23] = hasWeapon(s, 'torpedo') ? 1 : 0; out[o + 24] = hasWeapon(s, 'lance') ? 1 : 0;
  if (enemy) {
    out[o + 25] = nz(R().outgoing(E, s, null, g), 20);
    out[o + 26] = nz(R().outgoing(s, E, null, g), 20);
  } else { out[o + 25] = 0; out[o + 26] = 0; }
  out[o + 27] = nz(g.blastContact(s), 3);
  out[o + 28] = hasWeapon(s, 'torpedo') && s.torpLoaded ? 1 : 0;
  out[o + 29] = hasWeapon(s, 'bay') && s.bayLoaded ? 1 : 0;
  out[o + 30] = s.braceLock ? 1 : 0;
  const q = squadOf(s);
  out[o + 31] = q && q === squadOf(E) ? 1 : 0;
  out[o + 32] = nz(squadAlive(s), 4);
  out[o + 33] = inTerrain(g, s, 'asteroid') ? 1 : 0;
  out[o + 34] = inTerrain(g, s, 'gas') ? 1 : 0;
  out[o + 35] = nz(s.ld ? s.ld() : 0, 10);
}

/** Palauttaa { ships: Float32Array, n } — enintään MAX_SHIPS lähintä. */
function shipSet(g, E) {
  const F = frame(E);
  let list = g.ships.filter(s => s !== E && s.alive && !s.disengaged);
  if (list.length > MAX_SHIPS) {
    list = list.map(s => ({ s, d: Math.hypot(s.x - E.x, s.y - E.y) })).sort((a, b) => a.d - b.d).slice(0, MAX_SHIPS).map(x => x.s);
  }
  const out = new Float32Array(list.length * DIM.SHIP_F);
  for (let i = 0; i < list.length; i++) shipFeats(g, E, F, list[i], out, i * DIM.SHIP_F);
  return { ships: sanitize(out), n: list.length };
}

/* ------------------------------------------------------------ globaali */
/*  0-2 päätöstyyppi 0-2  3 turn/8  4 jäljellä/8  5 FE (ei vuororajaa)  6 liikevaihe  7 ampumavaihe  8 muu vaihe
    9 (vpMe−vpEn)/scale  10 vpMe/scale  11 vpEn/scale  12 omia elossa/10  13 vihollisia elossa/10
   14 oma kuntofraktio  15 vihollisen kuntofraktio  16 oma pistefraktio elossa  17 vihollisen pistefraktio
   18 orderFailed  19 enemyOnOrders  20 TABLE.w/100  21 TABLE.h/100
   22 omat iskuaallot/5  23 vihollisen iskuaallot/5  24 omat torpedot/5  25 vihollisen torpedot/5  26 aloitin
   -- ego --
   27 hits/hitsMax 28 hitsMax/12 29 shields/4 30 shieldsMax/4 31 turrets/4 32 speed/30 33 crippled
   34 ord none 35 lock 36 brace 37 aaf 38 cnh 39 br 40 reload
   41 braceLock 42 torpLoaded 43 bayLoaded 44 ld/10 45 points/300
   46 escort 47 cruiser 48 battleship 49 hasBays 50 hasTorps 51 hasLances 52 hasBatteries 53 hasNova
   54 canTurn 55 maxTurn/90 56 turnDistance/10 57 edge/30 58 x/w 59 y/h 60 cos h 61 sin h
   62 lähin vihollinen/60 63 cos suunta lähimpään 64 sin  65-68 vihollisia ≤15/30/45/60 (/5)
   69 blastContact/3 70 asteroidissa 71 kaasussa
   72-81 oma faktio one-hot  82 muu  83-92 vihollisfaktio one-hot  93 muu
   94 päätöskohtainen 1  95 päätöskohtainen 2
   96-99 päätöstyyppi 3-6 (torpedo, koneet, boardaus, rammaus)  100-103 päätöstyyppi 7-10 (irtautuminen,
   reload, nova, koneiden tehtävä)
   v4: 104 pöydällä maastoa  105 lähin asteroidikenttä/60  106 cos 107 sin suunta siihen  108 lähin kaasupilvi/60
   109 cos 110 sin  111 lähin planeetta tai kuu/60  112 lähin warp rift/60  113 blast markereita ≤ 15 cm/5
   114 cos 115 sin suunta lähimpään blast markeriin  116 egon laivueen elossa/4  117 ego on laivueen ensimmäinen
   118 hylkyjä pöydällä/5  119 vihollisista maastossa (asteroidi tai kaasu) osuus */
function globFeats(g, E, dtype, extra1, extra2) {
  const out = new Float32Array(DIM.GLOB_F);
  const me = E.fleet, en = g.other(me);
  const T = B().TABLE;
  if (dtype < 3) out[dtype] = 1; else out[96 + (dtype - 3)] = 1;
  out[3] = nz(g.turn, 8); out[4] = nz(g.maxTurns - g.turn, 8);
  out[5] = g.battle && g.battle.turnLimitIsSafetyOnly ? 1 : 0;
  const ph = g.phaseName;
  out[6] = ph === 'Liikkuminen' ? 1 : 0; out[7] = ph === 'Ampuminen' ? 1 : 0; out[8] = (out[6] || out[7]) ? 0 : 1;
  g.recalculateVP();
  const sc = vpScale(g);
  out[9] = n1(g.vp[me] - g.vp[en], sc); out[10] = nz(g.vp[me], sc); out[11] = nz(g.vp[en], sc);
  let nMe = 0, nEn = 0, hMe = 0, hMeMax = 0, hEn = 0, hEnMax = 0, pMe = 0, pMeAll = 0, pEn = 0, pEnAll = 0;
  for (const s of g.ships) {
    const mine = s.fleet === me;
    if (mine) { hMeMax += s.hitsMax; pMeAll += s.points; } else { hEnMax += s.hitsMax; pEnAll += s.points; }
    if (!s.alive || s.disengaged) continue;
    if (mine) { nMe++; hMe += s.hits; pMe += s.points; } else { nEn++; hEn += s.hits; pEn += s.points; }
  }
  out[12] = nz(nMe, 10); out[13] = nz(nEn, 10);
  out[14] = nz(hMe, hMeMax || 1); out[15] = nz(hEn, hEnMax || 1);
  out[16] = nz(pMe, pMeAll || 1); out[17] = nz(pEn, pEnAll || 1);
  out[18] = g.orderFailed && g.orderFailed[me] ? 1 : 0;
  out[19] = g.enemyOnOrders(me) ? 1 : 0;
  out[20] = nz(T.w, 100); out[21] = nz(T.h, 100);
  let swMe = 0, swEn = 0, tMe = 0, tEn = 0;
  for (const o of g.ord) {
    const mine = o.fleet === me;
    if (o.kind === 'torp') { if (mine) tMe++; else tEn++; }
    else if (R().isStrikeWave(o)) { if (mine) swMe++; else swEn++; }
  }
  out[22] = nz(swMe, 5); out[23] = nz(swEn, 5); out[24] = nz(tMe, 5); out[25] = nz(tEn, 5);
  out[26] = g.firstFleet === me ? 1 : 0;
  // ego
  out[27] = nz(E.hits, E.hitsMax); out[28] = nz(E.hitsMax, 12); out[29] = nz(E.shields(), 4); out[30] = nz(E.shieldsMax, 4);
  out[31] = nz(E.turrets(), 4); out[32] = nz(E.speed(), 30); out[33] = E.crippled ? 1 : 0;
  out[34 + (E.orders ? (ORDER_IDX[E.orders] || 0) : 0)] = 1;
  out[41] = E.braceLock ? 1 : 0; out[42] = E.torpLoaded ? 1 : 0; out[43] = E.bayLoaded ? 1 : 0;
  out[44] = nz(E.ld(), 10); out[45] = nz(E.points, 300);
  const cl = shipClass(E);
  out[46 + cl] = 1;
  out[49] = hasWeapon(E, 'bay') ? 1 : 0; out[50] = hasWeapon(E, 'torpedo') ? 1 : 0; out[51] = hasWeapon(E, 'lance') ? 1 : 0;
  out[52] = hasWeapon(E, 'battery') ? 1 : 0; out[53] = hasWeapon(E, 'nova') ? 1 : 0;
  out[54] = E.canTurn() ? 1 : 0; out[55] = nz(E.maxTurnAngle(), 90); out[56] = nz(E.turnDistance(), 10);
  out[57] = nz(edgeDist(E.x, E.y), 30); out[58] = nz(E.x, T.w); out[59] = nz(E.y, T.h);
  out[60] = Math.cos(E.heading); out[61] = Math.sin(E.heading);
  let near = null, nd = 1e9, c15 = 0, c30 = 0, c45 = 0, c60 = 0;
  for (const s of g.ships) {
    if (s.fleet === me || !s.alive || s.disengaged) continue;
    const d = Math.hypot(s.x - E.x, s.y - E.y);
    if (d < nd) { nd = d; near = s; }
    if (d <= 15) c15++; if (d <= 30) c30++; if (d <= 45) c45++; if (d <= 60) c60++;
  }
  if (near) {
    out[62] = nz(nd, 60);
    const [cb, sb] = relBearing(E, near.x, near.y);
    out[63] = cb; out[64] = sb;
  } else { out[62] = 1; out[63] = 0; out[64] = 0; }
  out[65] = nz(c15, 5); out[66] = nz(c30, 5); out[67] = nz(c45, 5); out[68] = nz(c60, 5);
  out[69] = nz(g.blastContact(E), 3);
  out[70] = g.terrainAt(E, 'asteroid', B().SIZES.base) ? 1 : 0;
  out[71] = g.terrainAt(E, 'gas', B().SIZES.base) ? 1 : 0;
  const fi = FACTIONS.indexOf(E.faction);
  out[72 + (fi >= 0 ? fi : 10)] = 1;
  const ef = FACTIONS.indexOf(g.factionOf[en]);
  out[83 + (ef >= 0 ? ef : 10)] = 1;
  out[94] = extra1 || 0; out[95] = extra2 || 0;
  // v4: maasto, blast markerit, laivue
  const terr = g.terrain || [];
  out[104] = terr.length ? 1 : 0;
  const putNear = (i, types) => {
    const n = nearestTerrain(g, E, types);
    if (!n) { out[i] = 1; return; }
    out[i] = nz(n.d, 60);
    if (i === 105 || i === 108) { const [cb, sb] = relBearing(E, n.t.x, n.t.y); out[i + 1] = cb; out[i + 2] = sb; }
  };
  putNear(105, ['asteroid']); putNear(108, ['gas']); putNear(111, ['planet', 'moon']); putNear(112, ['rift']);
  let nb = 0, bd = 1e9, bm = null;
  for (const b of g.blast || []) {
    const d = Math.hypot(b.x - E.x, b.y - E.y);
    if (d <= 15) nb++;
    if (d < bd) { bd = d; bm = b; }
  }
  out[113] = nz(nb, 5);
  if (bm) { const [cb, sb] = relBearing(E, bm.x, bm.y); out[114] = cb; out[115] = sb; }
  out[116] = nz(squadAlive(E), 4);
  const q = squadOf(E);
  out[117] = q && q.members.find(m => m.alive && !m.disengaged) === E ? 1 : 0;
  let hulks = 0, enIn = 0, enN = 0;
  for (const s of g.ships) {
    if (s.hulk && !s.dead) hulks++;
    if (s.fleet !== me && s.alive && !s.disengaged) { enN++; if (inTerrain(g, s, 'asteroid') || inTerrain(g, s, 'gas')) enIn++; }
  }
  out[118] = nz(hulks, 5); out[119] = enN ? enIn / enN : 0;
  return sanitize(out);
}

/* ------------------------------------------------------------ ehdokkaat */
/* LIIKE (rankedPlans-alkio { m, p, score, r }):
    0 ord none 1 lock 2 aaf 3 cnh 4 br 5 reload  6 dist/30  7 käännös yht./90  8 |käännös|/90  9 käännöksiä/2
   10 offTable  11 (score−best)/50  12 sija/n  13 score/100  14 off/20  15 def/20  16 closest/60
   17 loppu dx/30  18 loppu dy/30  19 cos(dHeading)  20 sin(dHeading)  21 loppureuna/30
   22 etäisyys pääkohteeseen lopussa/60  23 cos(suunta pääkohteeseen lopussa)  24 sin
   25 loppu jalustakontaktissa  26 wf  27 burn  28 aaf-liike  29 absoluuttinen suunta (Eldar)
   30 vihollisia ≤30 lopussa/5  31 ≤15/5  32 ≤45/5  33 vihollisen tuli vähenee (def<def_nyt)
   v4: 40 loppu asteroidikentässä  41 loppu kaasupilvessä  42 reitti asteroidikentän läpi  43 blast markereita ≤ 5 cm
   lopusta/3  44 lähin maastokohde lopusta/30  45 maasto peittää näkymän pääkohteeseen lopusta */
function moveCands(g, ship, plans, info) {
  const n = plans.length;
  const terr = g.terrain || [];
  const out = new Float32Array(n * DIM.CAND_F);
  const F = frame(ship);
  const enemies = info.enemies || g.enemiesOf(ship);
  const prime = info.prime;
  const best = info.bestScore;
  const order = plans.map((pl, i) => i).sort((a, b) => plans[b].score - plans[a].score);
  const rank = new Int32Array(n);
  for (let k = 0; k < n; k++) rank[order[k]] = k;
  const defNow = enemies.reduce((a, e) => a + R().outgoing(e, ship, null, g), 0);
  const base2 = B().SIZES.base * 2 + 0.6;
  for (let i = 0; i < n; i++) {
    const o = i * DIM.CAND_F;
    const { m, p, score, r } = plans[i];
    out[o + (m.order ? (ORDER_IDX[m.order] || 0) : 0)] = 1;
    out[o + 6] = nz(m.dist, 30);
    const turns = m.turns || [];
    const tot = turns.reduce((a, t) => a + t, 0);
    out[o + 7] = n1(tot, 90); out[o + 8] = nz(Math.abs(tot), 90); out[o + 9] = nz(turns.length, 2);
    out[o + 10] = p.offTable ? 1 : 0;
    out[o + 11] = clamp((score - best) / 50, -1, 0);
    out[o + 12] = n > 1 ? rank[i] / (n - 1) : 0;
    out[o + 13] = n1(score, 100);
    if (r) { out[o + 14] = nz(r.off || 0, 20); out[o + 15] = nz(r.def || 0, 20); out[o + 16] = nz(r.closest || 0, 60); }
    const q = toFrame(F, p.x, p.y);
    out[o + 17] = n1(q.x, 30); out[o + 18] = n1(q.y, 30);
    const dh = p.heading - ship.heading;
    out[o + 19] = Math.cos(dh); out[o + 20] = Math.sin(dh);
    out[o + 21] = nz(edgeDist(p.x, p.y), 30);
    if (prime) {
      const d = Math.hypot(prime.x - p.x, prime.y - p.y);
      out[o + 22] = nz(d, 60);
      const rel = Math.atan2(prime.y - p.y, prime.x - p.x) - p.heading;
      out[o + 23] = Math.cos(rel); out[o + 24] = Math.sin(rel);
    }
    let contact = 0, c15 = 0, c30 = 0, c45 = 0;
    for (const e of enemies) {
      const d = Math.hypot(e.x - p.x, e.y - p.y);
      if (d < base2) contact = 1;
      if (d <= 15) c15++; if (d <= 30) c30++; if (d <= 45) c45++;
    }
    out[o + 25] = contact;
    out[o + 26] = nz(m.wf || 1, 2); out[o + 27] = m.burn ? 1 : 0; out[o + 28] = m.aaf ? 1 : 0; out[o + 29] = m.absolute != null ? 1 : 0;
    out[o + 30] = nz(c30, 5); out[o + 31] = nz(c15, 5); out[o + 32] = nz(c45, 5);
    out[o + 33] = r && r.def < defNow ? 1 : 0;
    // v4: maasto ja blast markerit loppuasemassa
    if (terr.length) {
      out[o + 40] = inTerrain(g, p, 'asteroid') ? 1 : 0;
      out[o + 41] = inTerrain(g, p, 'gas') ? 1 : 0;
      out[o + 42] = terr.some(t => t.type === 'asteroid' && g.terrainSegmentHits(t, ship, p, B().SIZES.base)) ? 1 : 0;
      const nt = nearestTerrain(g, p, ['asteroid', 'gas', 'planet', 'moon', 'rift']);
      out[o + 44] = nt ? nz(nt.d, 30) : 1;
      out[o + 45] = prime && g.terrainBlocksLos && g.terrainBlocksLos(p, prime) ? 1 : 0;
    } else out[o + 44] = 1;
    let bn = 0;
    for (const b of g.blast || []) if (Math.hypot(b.x - p.x, b.y - p.y) <= 5) bn++;
    out[o + 43] = nz(bn, 3);
  }
  return sanitize(out);
}

/* KOHDE (ehdokasalus c, ase w):
    0 d/60  1 hits/hitsMax  2 hitsMax/12  3 shields/4  4 turrets/4  5 crippled  6 lähin  7 painopiste
    8 sama muodostelma kuin lähin  9 odotetut osumat/6  10 battery  11 lance  12 bombardment  13 heavy
   14 points/300  15 hangaarit/4  16 hasLance  17 hasTorps  18 escort  19 battleship
   20 cos suunta  21 sin suunta  22 panssari minua kohti/6  23 (targetScore−max)/10  24 blast/3
   25 braced  26 defences-sarake (liikkui <5)  27 holo/shadow  28 outgoing(c→ego)/20  29 arvo (weaponTargetValue)/200
   30 outgoing(ego→c)/20
   v4: 40 kohde asteroidikentässä  41 kohde kaasupilvessä  42 kohteen laivueen elossa/4 */
function targetCands(g, ship, w, cands) {
  const n = cands.length;
  const out = new Float32Array(n * DIM.CAND_F);
  const nearest = cands.slice().sort((a, b) => B().dist(ship, a) - B().dist(ship, b))[0];
  const ts = cands.map(c => R().targetScore(g, ship, c));
  const tmax = Math.max(...ts);
  for (let i = 0; i < n; i++) {
    const o = i * DIM.CAND_F, c = cands[i];
    const d = B().dist(ship, c);
    out[o + 0] = nz(d, 60); out[o + 1] = nz(c.hits, c.hitsMax); out[o + 2] = nz(c.hitsMax, 12);
    out[o + 3] = nz(c.shields(), 4); out[o + 4] = nz(c.turrets(), 4); out[o + 5] = c.crippled ? 1 : 0;
    out[o + 6] = c === nearest ? 1 : 0; out[o + 7] = g.focus && g.focus.id === c.id ? 1 : 0;
    out[o + 8] = (c === nearest || (g.sameFormation && g.sameFormation(c, nearest))) ? 1 : 0;
    out[o + 9] = nz(R().expectedHitsVs(g, ship, w, c), 6);
    out[o + 10] = w.type === 'battery' ? 1 : 0; out[o + 11] = w.type === 'lance' ? 1 : 0; out[o + 12] = w.type === 'bombardment' ? 1 : 0;
    out[o + 13] = w.heavy ? 1 : 0;
    out[o + 14] = nz(c.points, 300); out[o + 15] = nz(R().bayCount(c), 4);
    out[o + 16] = hasWeapon(c, 'lance') ? 1 : 0; out[o + 17] = hasWeapon(c, 'torpedo') ? 1 : 0;
    const cl = shipClass(c);
    out[o + 18] = cl === 0 ? 1 : 0; out[o + 19] = cl === 2 ? 1 : 0;
    const [cb, sb] = relBearing(ship, c.x, c.y);
    out[o + 20] = cb; out[o + 21] = sb;
    out[o + 22] = nz(R().armourToward(c, ship), 6);
    out[o + 23] = clamp((ts[i] - tmax) / 10, -1, 0);
    out[o + 24] = nz(g.blastContact(c), 3);
    out[o + 25] = c.orders === 'brace' ? 1 : 0;
    out[o + 26] = (c.movedThisTurn != null && c.movedThisTurn < 5) ? 1 : 0;
    out[o + 27] = c.fieldActive && c.fieldActive() ? 1 : 0;
    out[o + 28] = nz(R().outgoing(c, ship, null, g), 20);
    out[o + 29] = nz(R().weaponTargetValue(g, ship, w, c, out[o + 7] > 0, 0.6), 200);
    out[o + 30] = nz(R().outgoing(ship, c, null, g), 20);
    out[o + 40] = inTerrain(g, c, 'asteroid') ? 1 : 0;
    out[o + 41] = inTerrain(g, c, 'gas') ? 1 : 0;
    out[o + 42] = nz(squadAlive(c), 4);
  }
  return sanitize(out);
}

/* BRACE (2 ehdokasta: 0 = ei, 1 = kyllä). Molemmissa sama tila, 0. piirre erottaa.
    0 isBrace  1 odotettu vahinko/8  2 hits/hitsMax  3 shields/4  4 crippled  5 ammukset lopussa (reload tarvitaan)
    6 ei käskyä nyt  7 braceLock  8 hyökkääjä torpedo  9 hyökkääjä kone  10 hyökkääjä alus  11 hyökkääjän etäisyys/60
   12 turrets/4  13 isku cripplaisi  14 isku tappaisi  15 vain kontaktiaseita  16 odotettu vahinko − kilvet /8
   17 oma vuoro seuraavaksi (brace vie käskyt)  18 hyökkääjän payload/6 */
function braceCands(g, target, attacker) {
  const out = new Float32Array(2 * DIM.CAND_F);
  const exp = R().expectedIncomingDamage(g, target, attacker);
  const kind = attacker && attacker.kind;
  const isShip = !!(attacker && attacker.profile);
  const d = attacker && attacker.x != null ? Math.hypot(attacker.x - target.x, attacker.y - target.y) : 0;
  const spent = (!target.torpLoaded || !target.bayLoaded) && (hasWeapon(target, 'torpedo') || hasWeapon(target, 'bay'));
  const meleeOnly = target.profile.weapons.every(w => w.type === 'contact' || !target.weaponOk(w));
  const payload = attacker && (kind === 'torp' || kind === 'craft') ? R().wavePayload(attacker) : 0;
  for (let i = 0; i < 2; i++) {
    const o = i * DIM.CAND_F;
    out[o + 0] = i;
    out[o + 1] = nz(exp, 8); out[o + 2] = nz(target.hits, target.hitsMax); out[o + 3] = nz(target.shields(), 4);
    out[o + 4] = target.crippled ? 1 : 0; out[o + 5] = spent ? 1 : 0; out[o + 6] = target.orders ? 0 : 1;
    out[o + 7] = target.braceLock ? 1 : 0;
    out[o + 8] = kind === 'torp' ? 1 : 0; out[o + 9] = kind === 'craft' ? 1 : 0; out[o + 10] = isShip ? 1 : 0;
    out[o + 11] = nz(d, 60); out[o + 12] = nz(target.turrets(), 4);
    out[o + 13] = (!target.crippled && target.hits - exp <= target.hitsMax / 2) ? 1 : 0;
    out[o + 14] = target.hits - exp <= 0 ? 1 : 0;
    out[o + 15] = meleeOnly ? 1 : 0;
    out[o + 16] = n1(exp - target.shields(), 8);
    out[o + 17] = g.activeFleet !== target.fleet ? 1 : 0;
    out[o + 18] = nz(payload, 6);
  }
  return sanitize(out);
}

/* ORDNANCE-KOHDE (torpedot dtype 3 ja koneet dtype 4; torpedoissa viimeinen ehdokas = pidätys):
    0 isHold  1 d/80  2 cos suunta  3 sin suunta  4 |kulma|/45  5 hits/hitsMax  6 hitsMax/12  7 shields/4
    8 turrets/4  9 crippled  10 escort  11 battleship  12 speed/30  13 lähestyy (cos)  14 vuoroja perille/3
   15 points/300  16 blast/3  17 braced  18 holo/shadow  19 (docTargetScore−max)/10  20 outgoing(c→ego)/20
   21 painopiste  22 hangaarit/4  23 omia aluksia radalla (torpedo)  24 vihollisen koneaaltoja ≤20 cm kohteesta/3
   25 omia aluksia ≤10 cm kohteesta/3 (turrettien massaus)  26 lähin vihollinen  27 laillisia/5 (pidätys)
   28 opettajan arvo hitValue/200 */
function ordnanceCands(g, ship, cands, hold, speed, w) {
  const n = cands.length + (hold ? 1 : 0);
  const out = new Float32Array(n * DIM.CAND_F);
  const ds = cands.map(c => R().docTargetScore(g, ship, c));
  const dmax = ds.length ? Math.max(...ds) : 0;
  const own = g.aliveOf(ship.fleet).filter(s => s !== ship);
  const nearest = cands.slice().sort((a, b) => B().dist(ship, a) - B().dist(ship, b))[0];
  const SZ = B().SIZES;
  for (let i = 0; i < cands.length; i++) {
    const o = i * DIM.CAND_F, c = cands[i];
    const d = B().dist(ship, c);
    const [cb, sb] = relBearing(ship, c.x, c.y);
    out[o + 1] = nz(d, 80); out[o + 2] = cb; out[o + 3] = sb; out[o + 4] = nz(Math.abs(Math.atan2(sb, cb)) * 180 / Math.PI, 45);
    out[o + 5] = nz(c.hits, c.hitsMax); out[o + 6] = nz(c.hitsMax, 12); out[o + 7] = nz(c.shields(), 4); out[o + 8] = nz(c.turrets(), 4);
    out[o + 9] = c.crippled ? 1 : 0;
    const cl = shipClass(c);
    out[o + 10] = cl === 0 ? 1 : 0; out[o + 11] = cl === 2 ? 1 : 0;
    out[o + 12] = nz(c.speed(), 30); out[o + 13] = closingCos(c, ship);
    out[o + 14] = nz(d / Math.max(1, speed || 20), 3);
    out[o + 15] = nz(c.points, 300); out[o + 16] = nz(g.blastContact(c), 3); out[o + 17] = c.orders === 'brace' ? 1 : 0;
    out[o + 18] = c.fieldActive && c.fieldActive() ? 1 : 0;
    out[o + 19] = clamp((ds[i] - dmax) / 10, -1, 0);
    out[o + 20] = nz(R().outgoing(c, ship, null, g), 20);
    out[o + 21] = g.focus && g.focus.id === c.id ? 1 : 0;
    out[o + 22] = nz(R().bayCount(c), 4);
    if (hold) {
      // omia aluksia suoralla radalla kohteeseen (torpSafe-ajatus): etäisyys janaan < jalusta + torpedo + 1
      const ux = (c.x - ship.x) / Math.max(1e-6, d), uy = (c.y - ship.y) / Math.max(1e-6, d);
      let blocked = 0;
      for (const s of own) {
        const t = (s.x - ship.x) * ux + (s.y - ship.y) * uy;
        if (t < 0 || t > d) continue;
        if (Math.abs(-(s.x - ship.x) * uy + (s.y - ship.y) * ux) < SZ.base + SZ.torp + 1) blocked++;
      }
      out[o + 23] = nz(blocked, 2);
    }
    let ec = 0, mates = 0;
    for (const ordn of g.ord) if (ordn.fleet !== ship.fleet && ordn.kind === 'craft' && Math.hypot(ordn.x - c.x, ordn.y - c.y) <= 20) ec++;
    for (const s of g.ships) if (s !== c && s.fleet === c.fleet && s.alive && Math.hypot(s.x - c.x, s.y - c.y) <= 10) mates++;
    out[o + 24] = nz(ec, 3); out[o + 25] = nz(mates, 3);
    out[o + 26] = c === nearest ? 1 : 0;
    if (w) out[o + 28] = nz(R().hitValue(c, (w.str || 4) * 0.5, 0.8, 0, 0.6), 200);
  }
  if (hold) {
    const o = cands.length * DIM.CAND_F;
    out[o + 0] = 1;
    out[o + 27] = nz(cands.length, 5);
  }
  return sanitize(out);
}

/* BOARDAUS (2 ehdokasta: 0 = ei, 1 = boardaa; contact = { target, exp, choice }):
    0 isBoard  1 odotusarvo ev/10  2 omat hits/max  3 kohteen hits/max  4 kohteen turrets/4  5 omat turrets/4
    6 kohde crippled  7 kohteen kilvet/4  8 oma käsky annettu  9 kohde braced  10 ei odotusarvoa (null)
   11 orkin take  12 kohteen points/300  13 omat points/300  14 kohde escort  15 oma escort
   16 menetetty tuli (boardOpportunity)/100  17 opettajan worth  18 kohteen docTargetScore/20  19 kontakteja/3 */
function boardCands(g, ship, contact, worth, info) {
  const out = new Float32Array(2 * DIM.CAND_F);
  const t = contact.target;
  const ev = contact.exp ? contact.exp.ev : 0;
  let opp = 0;
  try { opp = R().boardOpportunity(g, ship, info.enemies || g.enemiesOf(ship)); } catch (e) { opp = 0; }
  const contacts = (info.enemies || g.enemiesOf(ship)).filter(e => B().dist(e, ship) < B().SIZES.base * 2 + 0.6).length;
  for (let i = 0; i < 2; i++) {
    const o = i * DIM.CAND_F;
    out[o + 0] = i;
    out[o + 1] = n1(ev, 10); out[o + 2] = nz(ship.hits, ship.hitsMax); out[o + 3] = nz(t.hits, t.hitsMax);
    out[o + 4] = nz(t.turrets(), 4); out[o + 5] = nz(ship.turrets(), 4); out[o + 6] = t.crippled ? 1 : 0;
    out[o + 7] = nz(t.shields(), 4); out[o + 8] = ship.orders ? 1 : 0; out[o + 9] = t.orders === 'brace' ? 1 : 0;
    out[o + 10] = contact.exp ? 0 : 1; out[o + 11] = contact.choice && contact.choice.take ? 1 : 0;
    out[o + 12] = nz(t.points, 300); out[o + 13] = nz(ship.points, 300);
    out[o + 14] = shipClass(t) === 0 ? 1 : 0; out[o + 15] = shipClass(ship) === 0 ? 1 : 0;
    out[o + 16] = nz(opp, 100); out[o + 17] = worth ? 1 : 0;
    out[o + 18] = n1(R().docTargetScore(g, ship, t), 20); out[o + 19] = nz(contacts, 3);
  }
  return sanitize(out);
}

/* RAMMAUS (2 ehdokasta: 0 = ei, 1 = rammaa kohde e):
    0 isRam  1 opettajan take  2 Ld-testin läpäisy  3 d/30  4 |kulma|/60  5 sivuttaispoikkeama/3
    6 omat hits/max  7 kohteen hits/max  8 omat hitsMax/12  9 kohteen hitsMax/12  10 kohteen kilvet/4  11 omat kilvet/4
   12 kohde escort  13 kohde crippled  14 oma crippled  15 orkin hyöty/10  16 kohteen points/300  17 omat points/300
   18 kohteen docTargetScore/20 */
function ramCands(g, ship, e, take, info) {
  const out = new Float32Array(2 * DIM.CAND_F);
  const ld = info.ramLd != null ? info.ramLd : ship.ld();
  let pass = 0.5;
  try { pass = R().nd6PassProbability(g.ramLeadershipDice ? g.ramLeadershipDice(ship, e) : 2, ld); } catch (err) { pass = R().ldPass(ld); }
  let util = 0;
  if (ship.faction === 'ork') { try { util = R().orkRamChoice(g, ship, e).utility || 0; } catch (err) { util = 0; } }
  for (let i = 0; i < 2; i++) {
    const o = i * DIM.CAND_F;
    out[o + 0] = i;
    out[o + 1] = take ? 1 : 0; out[o + 2] = nz(pass, 1); out[o + 3] = nz(info.d || B().dist(ship, e), 30);
    out[o + 4] = nz(Math.abs(info.rel || 0) * 180 / Math.PI, 60); out[o + 5] = nz(info.lateral || 0, 3);
    out[o + 6] = nz(ship.hits, ship.hitsMax); out[o + 7] = nz(e.hits, e.hitsMax);
    out[o + 8] = nz(ship.hitsMax, 12); out[o + 9] = nz(e.hitsMax, 12);
    out[o + 10] = nz(e.shields(), 4); out[o + 11] = nz(ship.shields(), 4);
    out[o + 12] = shipClass(e) === 0 ? 1 : 0; out[o + 13] = e.crippled ? 1 : 0; out[o + 14] = ship.crippled ? 1 : 0;
    out[o + 15] = n1(util, 10); out[o + 16] = nz(e.points, 300); out[o + 17] = nz(ship.points, 300);
    out[o + 18] = n1(R().docTargetScore(g, ship, e), 20);
  }
  return sanitize(out);
}

/* IRTAUTUMINEN (2 ehdokasta: 0 = jää, 1 = irtautuu; alive = yksikön elossa olevat jäsenet):
    0 isDisengage  1 opettajan päätös  2 vaihe Ld-testi (0 = vetäytymisliike)  3 testin läpäisy (tehollinen Ld)
    4 yksikön hits/hitsMax  5 jäsen crippled  6 elossa / laivueen koko  7 oman laivaston menetetty pisteosuus
    8 retreatByScore = true  9 retreatByScore = null  10 uhka seuraavalla vuorolla / jäljellä olevat hitit (/2)
   11 escort  12 yksikön points/300  13 lähin reuna/30  14 lähin vihollinen/60  15 vihollisia ≤ 15 cm/5
   16 vihollisen menetetty pisteosuus  17 paras oma tuli (outgoing)/20  18 turn/8  19 jäsen ≤ 1 hit */
function disengageCands(g, alive, phase, want) {
  const out = new Float32Array(2 * DIM.CAND_F);
  const fleet = alive[0].fleet, foe = g.other(fleet);
  const hp = alive.reduce((a, m) => a + Math.max(0, m.hits), 0);
  const hpMax = alive.reduce((a, m) => a + m.hitsMax, 0);
  const sq = alive[0].squad;
  const sqSize = sq && sq.members ? sq.members.length : alive.length;
  const rbs = R().retreatByScore(g, fleet);
  const threat = alive.reduce((a, m) => a + R().incomingThreatTotal(g, m), 0);
  let edge = 1e9, near = 1e9, c15 = 0, fire = 0;
  for (const m of alive) edge = Math.min(edge, edgeDist(m.x, m.y));
  for (const e of g.ships) {
    if (e.fleet === fleet || !e.alive || e.disengaged) continue;
    let dm = 1e9;
    for (const m of alive) { dm = Math.min(dm, Math.hypot(e.x - m.x, e.y - m.y)); fire = Math.max(fire, R().outgoing(m, e, null, g)); }
    near = Math.min(near, dm);
    if (dm <= 15) c15++;
  }
  const pass = phase === 'test' ? R().ldPass(R().disengageEffLd(g, alive)) : 0;
  for (let i = 0; i < 2; i++) {
    const o = i * DIM.CAND_F;
    out[o + 0] = i;
    out[o + 1] = want ? 1 : 0; out[o + 2] = phase === 'test' ? 1 : 0; out[o + 3] = nz(pass, 1);
    out[o + 4] = nz(hp, hpMax || 1); out[o + 5] = alive.some(m => m.crippled) ? 1 : 0;
    out[o + 6] = nz(alive.length, sqSize || 1); out[o + 7] = nz(R().fleetLossFraction(g, fleet), 1);
    out[o + 8] = rbs === true ? 1 : 0; out[o + 9] = rbs == null ? 1 : 0;
    out[o + 10] = nz(threat / Math.max(1, hp), 2);
    out[o + 11] = alive[0].profile.type === 'Escort' ? 1 : 0;
    out[o + 12] = nz(alive.reduce((a, m) => a + (m.points || 0), 0), 300);
    out[o + 13] = nz(edge, 30); out[o + 14] = nz(near, 60); out[o + 15] = nz(c15, 5);
    out[o + 16] = nz(R().fleetLossFraction(g, foe), 1); out[o + 17] = nz(fire, 20);
    out[o + 18] = nz(g.turn, 8); out[o + 19] = alive.some(m => m.hits <= 1) ? 1 : 0;
  }
  return sanitize(out);
}

/* RELOAD ORDNANCE (2 ehdokasta: 0 = ilman Reloadia (keep), 1 = Reload Ordnance; info planMovesta):
    0 isReload  1 opettajan päätös reload  2 keep = Lock On  3 tuli pääkohteeseen lopussa/20  4 torpedot laukaistu
    5 hangaarit tyhjät  6 impaler laukaistu  7 vihollisia ≤ 30 cm lopussa/5  8 ≤ 60 cm/5  9 omat iskuaallot/5
   10 hits/hitsMax  11 crippled  12 Ld-testin läpäisy  13 lähin vihollinen lopussa/60  14 pääkohde lopussa/60
   15 hangaarit/4  16 torpedojen voimakkuus/9  17 liikkeellä käsky (Lock On) valittu */
function orderCands(g, ship, info) {
  const out = new Float32Array(2 * DIM.CAND_F);
  const p = info.p || ship;
  const enemies = info.enemies || g.enemiesOf(ship);
  let c30 = 0, c60 = 0, near = 1e9;
  for (const e of enemies) {
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    near = Math.min(near, d);
    if (d <= 30) c30++; if (d <= 60) c60++;
  }
  let sw = 0;
  for (const o of g.ord) if (o.fleet === ship.fleet && R().isStrikeWave(o)) sw++;
  const torpStr = ship.profile.weapons.filter(w => w.type === 'torpedo').reduce((a, w) => a + (w.str || 0), 0);
  const primeD = info.prime ? Math.hypot(info.prime.x - p.x, info.prime.y - p.y) : 60;
  for (let i = 0; i < 2; i++) {
    const o = i * DIM.CAND_F;
    out[o + 0] = i;
    out[o + 1] = info.teacher === 'reload' ? 1 : 0; out[o + 2] = info.keep === 'lock' ? 1 : 0;
    out[o + 3] = nz(info.shootingValue || 0, 20);
    out[o + 4] = hasWeapon(ship, 'torpedo') && !ship.torpLoaded ? 1 : 0;
    out[o + 5] = hasWeapon(ship, 'bay') && !ship.bayLoaded ? 1 : 0;
    out[o + 6] = ship.impalerLoaded === false ? 1 : 0;
    out[o + 7] = nz(c30, 5); out[o + 8] = nz(c60, 5); out[o + 9] = nz(sw, 5);
    out[o + 10] = nz(ship.hits, ship.hitsMax); out[o + 11] = ship.crippled ? 1 : 0;
    out[o + 12] = nz(R().ldPass(ship.ld()), 1);
    out[o + 13] = nz(near, 60); out[o + 14] = nz(primeD, 60);
    out[o + 15] = nz(R().bayCount(ship), 4); out[o + 16] = nz(torpStr, 9);
    out[o + 17] = info.chosen === 'lock' ? 1 : 0;
  }
  return sanitize(out);
}

/* NOVA CANNON (ehdokas = laillinen vihollinen):
    0 d/150  1 hits/hitsMax  2 hitsMax/12  3 shields/4  4 crippled  5 escort  6 battleship  7 points/300
    8 muita vihollisia ≤ 6 cm/3  9 omia aluksia ≤ 6 cm/3 (sironta)  10 (opettajan pisteet − max)/10  11 cos suunta
   12 sin suunta  13 speed/30  14 lähestyy (cos)  15 docTargetScore/20  16 braced  17 holo/shadow  18 opettajan kohde */
function novaCands(g, ship, legal, teacher) {
  const n = legal.length;
  const out = new Float32Array(n * DIM.CAND_F);
  const enemies = g.enemiesOf(ship);
  const sc = legal.map(e => {
    let s = 40 - B().dist(ship, e) * 0.35;
    for (const o of enemies) if (o !== e && B().dist(o, e) < 6) s += 8;
    return s + (e.hitsMax - e.hits) * 0.5;
  });
  const smax = Math.max(...sc);
  for (let i = 0; i < n; i++) {
    const o = i * DIM.CAND_F, e = legal[i];
    const d = B().dist(ship, e);
    out[o + 0] = nz(d, 150); out[o + 1] = nz(e.hits, e.hitsMax); out[o + 2] = nz(e.hitsMax, 12);
    out[o + 3] = nz(e.shields(), 4); out[o + 4] = e.crippled ? 1 : 0;
    const cl = shipClass(e);
    out[o + 5] = cl === 0 ? 1 : 0; out[o + 6] = cl === 2 ? 1 : 0; out[o + 7] = nz(e.points, 300);
    let foes = 0, mates = 0;
    for (const s of g.ships) {
      if (s === e || !s.alive || s.disengaged || B().dist(s, e) >= 6) continue;
      if (s.fleet === e.fleet) foes++; else mates++;
    }
    out[o + 8] = nz(foes, 3); out[o + 9] = nz(mates, 3);
    out[o + 10] = clamp((sc[i] - smax) / 10, -1, 0);
    const [cb, sb] = relBearing(ship, e.x, e.y);
    out[o + 11] = cb; out[o + 12] = sb;
    out[o + 13] = nz(e.speed(), 30); out[o + 14] = closingCos(e, ship);
    out[o + 15] = n1(R().docTargetScore(g, ship, e), 20);
    out[o + 16] = e.orders === 'brace' ? 1 : 0;
    out[o + 17] = e.fieldActive && e.fieldActive() ? 1 : 0;
    out[o + 18] = e === teacher ? 1 : 0;
  }
  return sanitize(out);
}

/* KONEIDEN TEHTÄVÄ JA KOKOONPANO (ehdokas = laukaisusuunnitelma, 0 = opettajan; info = { n, doctrine }):
    0 opettajan suunnitelma  1 CAP  2 torjunta  3 isku  4 miinat  5 hävittäjäosuus  6 pommittajaosuus  7 rynnäkköveneosuus
    8 aaltoja/4  9 hävittäjiä iskuaallossa  10 iskun kohteen hits/max  11 kohteen turrets/4  12 kohteen kilvet/4
   13 kohteen etäisyys/80  14 kohteen points/300  15 kohde crippled  16 CAP-isäntä = laukaisija  17 CAP-isäntään kohdistuva uhka/6
   18 torjuttavan aallon markerit/4  19 vihollisen koneaaltoja ≤ 40 cm/3  20 ordnance-tulvan paine/6
   21 vihollisen ordnance-potentiaali/12  22 omia iskuaaltoja ilmassa/5  23 kohteen docTargetScore/20  24 laivueita/8
   25 doktriinipolku */
function craftMixCands(g, ship, alts, info) {
  const n = alts.length;
  const out = new Float32Array(n * DIM.CAND_F);
  const threats = R().ordnanceThreats(g, ship.fleet);
  const flood = R().ordnanceFlood(g, ship);
  const pot = R().enemyOrdnancePotential(g, ship.fleet);
  let ec = 0, sw = 0;
  for (const o of g.ord) {
    if (o.fleet !== ship.fleet && o.kind === 'craft' && Math.hypot(o.x - ship.x, o.y - ship.y) <= 40) ec++;
    if (o.fleet === ship.fleet && R().isStrikeWave(o)) sw++;
  }
  for (let i = 0; i < n; i++) {
    const o = i * DIM.CAND_F, p = alts[i];
    const ws = p.waves || [p];
    let nF = 0, nB = 0, nA = 0, tot = 0, esc = 0, T = null, host = null, icpt = null;
    const mis = { cap: 0, intercept: 0, strike: 0, mine: 0 };
    for (const w of ws) {
      const m = w.mission || 'strike';
      const k = m === 'cap' ? 'cap' : m === 'intercept' ? 'intercept' : m === 'mine' ? 'mine' : 'strike';
      mis[k] = 1;
      let f = 0;
      for (const c of w.mix) {
        const r = R().roleOfCraft(c);
        tot++;
        if (r === 'fighter') { nF++; f++; } else if (r === 'assault') nA++; else nB++;
      }
      if (k === 'strike' && f > 0 && f < w.mix.length) esc = 1;
      if ((k === 'strike' || k === 'mine') && w.target && !T) T = w.target;
      if (k === 'cap' && w.host && !host) host = w.host;
      if (k === 'intercept' && w.intercept && !icpt) icpt = w.intercept;
    }
    out[o + 0] = i === 0 ? 1 : 0;
    out[o + 1] = mis.cap; out[o + 2] = mis.intercept; out[o + 3] = mis.strike; out[o + 4] = mis.mine;
    out[o + 5] = nz(nF, tot || 1); out[o + 6] = nz(nB, tot || 1); out[o + 7] = nz(nA, tot || 1);
    out[o + 8] = nz(ws.length, 4); out[o + 9] = esc;
    if (T && T.profile) {
      out[o + 10] = nz(T.hits, T.hitsMax); out[o + 11] = nz(T.turrets(), 4); out[o + 12] = nz(T.shields(), 4);
      out[o + 13] = nz(B().dist(ship, T), 80); out[o + 14] = nz(T.points, 300); out[o + 15] = T.crippled ? 1 : 0;
      out[o + 23] = n1(R().docTargetScore(g, ship, T), 20);
    }
    if (host) {
      out[o + 16] = host === ship ? 1 : 0;
      out[o + 17] = nz(threats.filter(t => t.target && t.target.id === host.id).reduce((a, t) => a + t.value, 0), 6);
    }
    if (icpt) out[o + 18] = nz(icpt.kind === 'craft' ? icpt.markers.length : 1, 4);
    out[o + 19] = nz(ec, 3); out[o + 20] = nz(flood ? flood.pressure : 0, 6); out[o + 21] = nz(pot, 12);
    out[o + 22] = nz(sw, 5); out[o + 24] = nz(info.n || 1, 8); out[o + 25] = info.doctrine ? 1 : 0;
  }
  return sanitize(out);
}

module.exports = { FEATURE_VERSION, MAX_SHIPS, DTYPES, LEGACY_DTYPES, FACTIONS, DIM, shipSet, globFeats, moveCands, targetCands,
  braceCands, ordnanceCands, boardCands, ramCands, disengageCands, orderCands, novaCands, craftMixCands, vpScale };
