'use strict';

/**
 * Yhteinen lataaja komentorivityökaluille.
 *
 * Selain lataa js/*.js <script src>-tageina, joten Nodessa tiedostot
 * ajetaan samassa kontekstissa vm.runInThisContext():lla. Tämä on sama
 * tapa jota tests/monte-carlo.js on käyttänyt alusta asti — älä vaihda
 * sitä require():ksi, koska silloin selain- ja Node-koodi eriytyvät.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');

let loaded = false;

function loadEngine() {
  if (loaded) return global.BFGEngine;
  global.window = global;
  /* BFG_EXTRA_BUILDS: lisa-builds-tiedostot (esim. tutkimus/listat/arkkityypit.builds.js),
     polut ROOTiin nahden, erotin path.delimiter. Ladataan builds.generated.js:n jalkeen
     ja rules.js:aa ennen, kuten tools/import_fleet.js:n ohje sanoo. */
  const extra = (process.env.BFG_EXTRA_BUILDS || '').split(path.delimiter).filter(Boolean)
    .map(f => path.resolve(ROOT, f));
  for (const file of ['profiles.generated.js', 'builds.generated.js', ...extra, 'rules.js', 'engine.js', 'ai.js']) {
    const p = path.isAbsolute(file) ? file : path.join(ROOT, 'js', file);
    if (!fs.existsSync(p)) {
      if (extra.includes(file)) throw new Error('BFG_EXTRA_BUILDS: ' + p + ' puuttuu');
      continue;
    }
    vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: path.basename(p) });
  }
  loaded = true;
  return global.BFGEngine;
}

/**
 * Ajaa yhden pelin loppuun ja palauttaa Game-olion.
 * simulate() palauttaa vain result-olion; tähän tarvitaan koko tila.
 */
function playOut(seed, opts) {
  const { Game } = loadEngine();
  const g = new Game(seed, { ...opts, headless: true });
  const it = g.play();
  let guard = 0;
  while (!it.next().done) { if (++guard > 400000) break; }
  return g;
}

/** Determinismin sormenjälki: lokirivit ratkaisevat, eivät pelkät loppupisteet. */
function fingerprint(g) {
  const h = crypto.createHash('sha1');
  for (const line of g.logLines) h.update(line.t + '|' + line.p + '|' + line.f + '|' + line.text + '\n');
  return h.digest('hex').slice(0, 16);
}

/** Wilsonin 95 %:n luottamusväli osuudelle. Normaaliapproksimaatio ei kelpaa reunoilla. */
function wilson(successes, n, z) {
  if (!n) return { low: 0, high: 0, mid: 0 };
  z = z || 1.959963985;
  const p = successes / n;
  const d = 1 + z * z / n;
  const centre = p + z * z / (2 * n);
  const spread = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
  return {
    mid: +(100 * p).toFixed(2),
    low: +(100 * (centre - spread) / d).toFixed(2),
    high: +(100 * (centre + spread) / d).toFixed(2),
  };
}

module.exports = { ROOT, loadEngine, playOut, fingerprint, wilson };
