'use strict';

/**
 * Epätavallisten laivastojen kestotesti.
 *
 *   node tests/stress-fleets.js [siemeniä per kokoonpano]
 *
 * MIKSI: smoke.js, rules-regression.js ja ai-regression.js ajavat kaikki
 * pieniä kiinteitä laivastoja joissa on AINA cruisereita mukana. Siksi
 * applySubplot()-kaatuminen (escort-only laivasto, 1/6 peleistä) oli
 * koodissa huomaamatta. Faktiotyö tuo mukanaan täsmälleen epätavallisia
 * kokoonpanoja: pelkkiä escortteja, pelkkiä battleshipejä, isoja
 * alusmääriä ja isoja pöytiä.
 *
 * Testi tarkistaa kolme asiaa:
 *   1. yksikään kokoonpano ei kaadu
 *   2. jalustat eivät ole päällekkäin pystytyksen jälkeen
 *   3. peli päättyy (ei ikuista silmukkaa)
 */

const assert = require('assert');
const { loadEngine, playOut } = require('../tools/lib');

loadEngine();
const { SIZES } = global.BFG;

const seeds = Math.max(1, Number.parseInt(process.argv[2] || '200', 10));

const rep = (key, n) => Array.from({ length: n }, () => key);

const CASES = [
  {
    name: 'escort-only molemmilla, 90x60',
    opts: { fleets: { A: rep('cobra', 12), B: rep('brute', 14) } },
  },
  {
    name: 'escort-only AdMech vs normaali ork (laukaisee applySubplot-haaran)',
    opts: { fleets: { A: [...rep('cobra', 8), ...rep('firestorm', 4)], B: ['terror', 'kroozerGunz'] } },
  },
  {
    name: 'pelkkia battleshipeja',
    opts: { fleets: { A: rep('oberon', 3), B: rep('dethdeala', 4) } },
  },
  {
    name: '24 v 24 alusta 180x120 poydalla',
    opts: {
      table: { w: 180, h: 120, zone: 30 },
      fleets: {
        A: [...rep('cobra', 18), ...rep('lunar', 6)],
        B: [...rep('brute', 16), ...rep('onslaught', 8)],
      },
    },
  },
  {
    name: '25 v 25 alusta 90x60 poydalla (pahin ahtaus)',
    opts: {
      fleets: { A: rep('cobra', 25), B: rep('brute', 25) },
    },
  },
  {
    name: 'yksi alus vastaan monta',
    opts: { fleets: { A: ['oberon'], B: rep('brute', 20) } },
  },
];

let failures = 0;

for (const c of CASES) {
  let crashed = 0, overlaps = 0, worst = Infinity, unfinished = 0;
  let firstError = null;
  for (let seed = 1; seed <= seeds; seed++) {
    try {
      const g = playOut(seed, { ...c.opts, skills: { A: 100, B: 100 } });
      // pystytyksen jälkeistä geometriaa ei voi enää lukea pelin lopusta,
      // joten ahtaus mitataan erikseen tuoreesta pystytyksestä alempana
      if (!g.result) unfinished++;
    } catch (err) {
      crashed++;
      if (!firstError) firstError = err;
    }
  }

  // Pystytysgeometria: rakenna peli mutta älä pelaa sitä.
  const { Game } = global.BFGEngine;
  for (let seed = 1; seed <= Math.min(seeds, 60); seed++) {
    let g;
    try { g = new Game(seed, { ...c.opts, headless: true }); } catch (e) { continue; }
    for (const fleet of ['A', 'B']) {
      const list = g.aliveOf(fleet);
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const d = Math.hypot(list[i].x - list[j].x, list[i].y - list[j].y);
          if (d < worst) worst = d;
          if (d < SIZES.base * 2) overlaps++;
        }
      }
    }
  }

  const ok = crashed === 0 && overlaps === 0 && unfinished === 0;
  if (!ok) failures++;
  console.log((ok ? 'PASS ' : 'FAIL ') + c.name +
    '  [kaatui ' + crashed + '/' + seeds +
    ', paallekkain ' + overlaps +
    ', pienin jalustavali ' + (Number.isFinite(worst) ? worst.toFixed(2) : '-') + ' cm' +
    ', kesken ' + unfinished + ']');
  if (firstError) console.log('       ' + firstError.message);
}

if (failures) {
  console.error('\n' + failures + '/' + CASES.length + ' kokoonpanoa epaonnistui.');
  process.exit(1);
}
console.log('\n' + CASES.length + '/' + CASES.length + ' epatavallista kokoonpanoa lapaisi.');
