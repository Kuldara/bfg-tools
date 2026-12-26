'use strict';

/**
 * Jäädyttää nykyisen moottorin käytöksen vertailutiedostoksi.
 *
 *   node tools/baseline_freeze.js [siemeniä] [nimi]
 *
 * Kirjoittaa tests/baseline/<nimi>.json, jota tests/baseline.js vertaa.
 *
 * MIKSI: ainoa automaattinen determinismisuoja on tähän asti ollut
 * smoke.js:n sama-prosessi-toisto, joka ei huomaa lähtötason hiljaista
 * ajautumista. Mitattu: yksi ylimääräinen d6 setup():in alussa siirsi
 * AdMechin voitto-%:n 66,0 -> 68,7 ilman yhtään kaatuvaa testiä.
 *
 * Vertailu on lokirivien sha1, ei pelkkä loppupistemäärä — kaksi eri
 * taistelua voivat päätyä samaan pistemäärään.
 */

const fs = require('fs');
const path = require('path');
const { ROOT, playOut, fingerprint } = require('./lib');

const seeds = Math.max(1, Number.parseInt(process.argv[2] || '200', 10));
const name = (process.argv[3] || 'admech_vs_ork_v11').replace(/[^\w.-]/g, '_');

const dir = path.join(ROOT, 'tests', 'baseline');
fs.mkdirSync(dir, { recursive: true });

const games = [];
for (let seed = 1; seed <= seeds; seed++) {
  const g = playOut(seed, { skills: { A: 100, B: 100 } });
  games.push({
    seed,
    fp: fingerprint(g),
    rolls: g.dice.rolls,
    lines: g.logLines.length,
    result: g.result,
  });
}

const wins = games.reduce((acc, x) => {
  acc[x.result.winner] = (acc[x.result.winner] || 0) + 1;
  return acc;
}, {});

const payload = {
  name,
  created: process.argv[4] || null,
  engine: 'puoli A = admech, puoli B = ork, oletuslaivastot, 90x60, maxTurns 8, taito 100/100',
  seeds,
  summary: {
    wins,
    winPercent: Object.fromEntries(Object.entries(wins).map(([k, v]) => [k, +(100 * v / seeds).toFixed(2)])),
    averageTurns: +(games.reduce((s, x) => s + x.result.turns, 0) / seeds).toFixed(3),
    totalRolls: games.reduce((s, x) => s + x.rolls, 0),
  },
  games,
};

const file = path.join(dir, name + '.json');
fs.writeFileSync(file, JSON.stringify(payload, null, 1), 'utf8');

console.log('Kirjoitettu ' + path.relative(ROOT, file));
console.log(JSON.stringify(payload.summary, null, 2));
