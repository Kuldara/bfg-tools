'use strict';

/**
 * Jokainen faktio pitää pystyä asettamaan pöydälle.
 *
 *   node tests/factions.js [siemeniä per pari]
 *
 * Ajaa jokaisen faktion sekä puolella A että puolella B, ja lisäksi
 * jokaisen faktion itseään vastaan (peilipeli). Peili on tässä oma
 * testinsä: se on mahdoton jos puoli ja rotu ovat sama asia, ja se on
 * myös se ajo jolla harnessin vinouma myöhemmin mitataan.
 *
 * Testi EI väitä että säännöt olisivat oikein — vain että moottori ei
 * kaadu eikä pudota mitään hiljaa. Sääntöuskollisuus on eri asia ja se
 * mitataan golden-testeillä faktio kerrallaan.
 */

const { loadEngine, playOut } = require('../tools/lib');

loadEngine();
const { PROFILES, availableFactions, factionInfo } = global.BFG;

const seeds = Math.max(1, Number.parseInt(process.argv[2] || '5', 10));
const TABLE = { w: 180, h: 120, zone: 30 };

/** Noin 1200 pisteen lista faktiolle: isoimmat rungot ensin, sitten escortit. */
function fleetFor(faction, budget) {
  const pool = Object.values(PROFILES)
    .filter(p => p.faction === faction && p.points > 0 && p.weapons.length)
    .sort((a, b) => b.points - a.points);
  if (!pool.length) return null;
  const out = [];
  let left = budget;
  for (const p of pool) {
    while (p.points <= left && out.length < 40) { out.push(p.key); left -= p.points; }
  }
  if (!out.length) { out.push(pool[pool.length - 1].key); }
  return out;
}

const factions = availableFactions().filter(f => fleetFor(f, 1200));
const skipped = availableFactions().filter(f => !fleetFor(f, 1200));

let fails = 0, runs = 0;
const rows = [];

for (const faction of factions) {
  const mine = fleetFor(faction, 1200);
  const foe = fleetFor(faction === 'imperial' ? 'chaos' : 'imperial', 1200);
  const cases = [
    { label: 'A', factions: { A: faction, B: faction === 'imperial' ? 'chaos' : 'imperial' }, fleets: { A: mine, B: foe } },
    { label: 'B', factions: { A: faction === 'imperial' ? 'chaos' : 'imperial', B: faction }, fleets: { A: foe, B: mine } },
    { label: 'peili', factions: { A: faction, B: faction }, fleets: { A: mine, B: mine.slice() } },
  ];
  let bad = 0, err = null;
  for (const c of cases) {
    for (let seed = 1; seed <= seeds; seed++) {
      runs++;
      try {
        const g = playOut(seed, { ...c, table: TABLE, skills: { A: 100, B: 100 } });
        if (!g.result) { bad++; if (!err) err = c.label + ': peli ei päättynyt'; }
      } catch (e) { bad++; if (!err) err = c.label + ': ' + e.message; }
    }
  }
  if (bad) fails++;
  rows.push((bad ? 'FAIL ' : 'PASS ') + factionInfo(faction).name.padEnd(26) +
    ' ' + mine.length + ' alusta' + (err ? '  — ' + err : ''));
}

console.log(rows.join('\n'));
if (skipped.length) {
  console.log('\nOhitettu (ei aseistettuja aluksia pistearvolla): ' + skipped.join(', '));
}
console.log('\n' + (factions.length - fails) + '/' + factions.length +
  ' faktiota pelattavissa molemmilla puolilla ja peilinä (' + runs + ' ajoa).');
if (fails) process.exit(1);
