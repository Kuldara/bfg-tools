'use strict';

/**
 * Vertaa nykyistä moottoria jäädytettyyn lähtötasoon.
 *
 *   node tests/baseline.js [nimi]
 *
 * Kaatuu jos yhdenkin siemenen lokirivien sha1 on muuttunut.
 *
 * Tämä on refaktoroinnin turvaverkko: uudelleennimeäminen ja rakenteen
 * siistiminen EIVÄT saa muuttaa yhtään bittiä. Sääntökorjaus taas SAA ja
 * sen PITÄÄ muuttaa lähtötasoa — silloin jäädytetään uusi tiedosto ja
 * kirjataan muutos talteen commit-viestiin.
 */

const fs = require('fs');
const path = require('path');
const { ROOT, playOut, fingerprint } = require('../tools/lib');

/* v12 jäädytetty 16.10.2026 sääntöauditoinnin korjausten jälkeen (handoff/11: R-3 blast −5 koko
   liikkeestä, A-1 kuollut kohde ei ole enää ehdokas). v11 = ennen niitä. */
const name = (process.argv[2] || 'admech_vs_ork_v13').replace(/[^\w.-]/g, '_');   // v13: R-10 kentän hallinnan VP vain pöydällä olevista hylyistä
const file = path.join(ROOT, 'tests', 'baseline', name + '.json');

if (!fs.existsSync(file)) {
  console.error('Vertailutiedostoa ei ole: ' + path.relative(ROOT, file));
  console.error('Luo se ensin: node tools/baseline_freeze.js 200 ' + name);
  process.exit(2);
}

const frozen = JSON.parse(fs.readFileSync(file, 'utf8'));
const diffs = [];

for (const want of frozen.games) {
  const g = playOut(want.seed, { skills: { A: 100, B: 100 } });
  const got = { fp: fingerprint(g), rolls: g.dice.rolls, lines: g.logLines.length, result: g.result };
  if (got.fp !== want.fp) {
    diffs.push({
      seed: want.seed,
      odotettu: { fp: want.fp, rolls: want.rolls, lines: want.lines, winner: want.result.winner },
      saatu: { fp: got.fp, rolls: got.rolls, lines: got.lines, winner: got.result.winner },
    });
  }
}

if (!diffs.length) {
  console.log('PASS ' + frozen.seeds + ' siementä bitilleen sama kuin ' + name);
  process.exit(0);
}

console.error('FAIL ' + diffs.length + '/' + frozen.seeds + ' siementä eroaa lähtötasosta ' + name);
for (const d of diffs.slice(0, 5)) console.error('  ' + JSON.stringify(d));
if (diffs.length > 5) console.error('  ... ja ' + (diffs.length - 5) + ' muuta');
console.error('');
console.error('Jos tämä oli SÄÄNTÖKORJAUS, se on odotettua: jäädytä uusi taso');
console.error('  node tools/baseline_freeze.js 200 ' + name.replace(/_v(\d+)$/, (m, n) => '_v' + (+n + 1)));
console.error('ja kirjaa siirtymä commit-viestiin. Jos tämä oli refaktorointi, se on bugi.');
process.exit(1);
