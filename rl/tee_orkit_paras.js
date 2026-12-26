'use strict';
/**
 * tee_orkit_paras.js — poimii orkkitutkimuksen (tutkimus/orkit, "Vahvin ork build kaikille", 21.10.2026)
 * parhaat 1200 p:n rosterit omaan builds-tiedostoon RL-koulutusta varten: rl/configs/orkit_paras.builds.js.
 *
 *   node rl/tee_orkit_paras.js
 *
 * Mukana vain 1200 p:n voittajat (koulutus on 1200 p Fleet Engagement): O1200_0128 (Warlord [+2 rr, Maniac Gunners]
 * hulkilla + 6 Rokia, 78 %) ja BASE_w_1200 (SM-varma: 2 Warlordia, hulk, 5 Rokia, 3 Brute, 73 %). 750/1500 p:n
 * voittajia ei oteta, koska vaihe s4_fe1200_v5_laaja ('all') ottaisi ne mukaan 1200 p:n listojen joukkoon.
 * Profiilit kopioidaan sellaisinaan (Warlordin päivitykset, Gubbinsit ja klaanit ovat profiilissa).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const OUT = 'rl/configs/orkit_paras.builds.js';
const PICK = [
  { file: 'tutkimus/orkit/g1200/candidates.builds.js', id: 'O1200_0128', note: 'paras 1200 p (78 %)' },
  { file: 'tutkimus/orkit/g1200/candidates.builds.js', id: 'BASE_w_1200', note: 'SM-varma 1200 p (73 %)' },
];

const cache = {};
function buildsOf(rel) {
  if (!cache[rel]) {
    const sb = {};
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), { globalThis: sb, window: sb });
    cache[rel] = sb.BFG_BUILDS;
  }
  return cache[rel];
}

const B = {};
const lines = [];
for (const p of PICK) {
  const src = buildsOf(p.file);
  const r = src['__fleet_' + p.id];
  if (!r) throw new Error('rosteria ' + p.id + ' ei ole tiedostossa ' + p.file);
  for (const k of new Set(r.ships)) {
    if (!src[k]) throw new Error('profiilia ' + k + ' ei ole tiedostossa ' + p.file);
    B[k] = src[k];
  }
  const ro = JSON.parse(JSON.stringify(r));
  delete ro.source.file;   // asetetaan latauksessa tähän tiedostoon
  ro.source.from = p.file;
  ro.note = p.note;
  B['__fleet_' + p.id] = ro;
  lines.push(`${p.id} (${r.points} p, ${p.note}): ${r.ships.map(k => src[k].name).join(', ')}`);
}

const tail = fs.readFileSync(path.join(ROOT, PICK[0].file), 'utf8');
const t0 = tail.indexOf('  var dst = root.BFG_BUILDS');
if (t0 < 0) throw new Error('lähdetiedoston lataajaosaa ei löytynyt');

const text = `/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Tuottaja: rl/tee_orkit_paras.js (lähde: tutkimus/orkit, viides ajo 21.10.2026)
   Laivastoja ${PICK.length}:
   ${lines.join('\n   ')}
   Lataus: BFG_EXTRA_BUILDS (erotin path.delimiter, Windowsissa ;), ks. rl/LUEMINUT.md. */
(function (root) {
  'use strict';
  var FILE = ${JSON.stringify(OUT)};
  var B = ${JSON.stringify(B, null, 1)};
${tail.slice(t0)}`;

/* tarkistus ennen kirjoitusta: tiedosto latautuu ja rosterit löytyvät */
const chk = {};
vm.runInNewContext(text, { globalThis: chk, window: chk });
for (const p of PICK) if (!chk.BFG_BUILDS['__fleet_' + p.id]) throw new Error('tarkistus: ' + p.id + ' puuttuu');

const dst = path.join(ROOT, OUT);
fs.writeFileSync(dst + '.tmp', text, 'utf8');
fs.renameSync(dst + '.tmp', dst);
console.log('kirjoitettu ' + OUT + '\n  ' + lines.join('\n  '));
