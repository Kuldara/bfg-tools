'use strict';

/**
 * tee_laivastopaketti.js — kokoaa selaimeen ladattavan js/fleet_tools.generated.js:n.
 *
 *   node tools/tee_laivastopaketti.js [--ulos=js/fleet_tools.generated.js]
 *
 * Paketti sisältää fleet builderin domain.js:n ja bfg_data.json-katalogin (vain luku,
 * BFG_BUILDER-kansiosta), tools/weapon_parse.js:n, fleet_lib.js:n, gen_fleet.js:n ja
 * fleet_browser.js:n pienen require-shimin sisällä (sama tapa kuin rl/js/tee_selainpaketti.js).
 * Node-riippuvuudet (fs, path, vm, crypto) korvataan tyngillä; fleet_lib saa builderin,
 * perusprofiilit (window.BFG_GENERATED) ja esilasketun engineReads-taulukon
 * setEnvironment-kutsulla. Ladataan <script src>-tagilla rules.js:n jälkeen, joten
 * pelaa.html toimii yhä suoraan tiedostona ilman palvelinta tai fetchiä
 * (02_ARKKITEHTUURI invariantti 4). Generoitu tiedosto on repossa kuten profiles.generated.js.
 *
 * Aja uudelleen kun fleet builderin data tai domain.js muuttuu (sha1:t otsikossa).
 */

const fs = require('fs');
const path = require('path');
const FL = require('./fleet_lib');

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }

const ROOT = path.resolve(__dirname, '..');
const outPath = path.resolve(ROOT, flags.ulos || 'js/fleet_tools.generated.js');
const B = FL.builder();
const prof = FL.baseProfiles();

/* engineReads esilaskettuna: kentät joita HANDLED-säännöt kirjoittavat */
const READS = {};
for (const f of new Set(FL.HANDLED.flatMap(h => h.fields))) READS[f] = FL.engineReads(f);

const src = (f) => fs.readFileSync(f, 'utf8');
const mod = (key, code) => `  ${JSON.stringify(key)}: function (module, exports, require, __dirname) {\n${code}\n  },\n`;
const date = new Date().toISOString().slice(0, 10);

const out = `/* GENEROITU: node tools/tee_laivastopaketti.js — älä muokkaa käsin.
   Laivastotyökalut selaimeen (pelaa.html): fleet builderin domain.js (sha1 ${B.domainSha}) ja
   bfg_data.json (sha1 ${B.catalogSha}), tools/weapon_parse.js, fleet_lib.js, gen_fleet.js,
   fleet_browser.js. Perusprofiilit: profiles.generated.js sha1 ${prof.sha}. Koottu ${date}.
   Katalogi: ${B.catalog.src || '?'}
   Käyttö: window.BFGFleetTools.autoFleet('ork', 750, 42) / importRegistry(text) / toRegistryDoc(result). */
(function () {
'use strict';
const __defs = {
${mod('./domain', src(B.domainPath))}${mod('./weapon_parse', src(path.join(__dirname, 'weapon_parse.js')))}${mod('./fleet_lib', src(path.join(__dirname, 'fleet_lib.js')))}${mod('./gen_fleet', src(path.join(__dirname, 'gen_fleet.js')))}${mod('./fleet_browser', src(path.join(__dirname, 'fleet_browser.js')))}};
const __shims = {
  fs: { existsSync: () => false, readFileSync: () => { throw new Error('no file system in the browser'); },
        writeFileSync: () => { throw new Error('no file system in the browser'); }, mkdirSync: () => {} },
  path: { resolve: (...a) => a.filter(Boolean).join('/'), join: (...a) => a.filter(Boolean).join('/'),
          relative: (a, b) => String(b), isAbsolute: () => true, sep: '/', delimiter: ';',
          basename: (p, ext) => { let b = String(p).split(/[\\\\/]/).pop(); if (ext && b.endsWith(ext)) b = b.slice(0, -ext.length); return b; },
          dirname: (p) => String(p).split(/[\\\\/]/).slice(0, -1).join('/') },
  vm: { runInNewContext: () => { throw new Error('vm is not available in the browser'); } },
  crypto: { createHash: () => { const h = { update() { return h; }, digest() { return '0000000000000000000000000000000000000000'; } }; return h; } },
};
const __cache = {};
function require(name) {
  if (__shims[name]) return __shims[name];
  const key = name.replace(/\\.js$/, '');
  if (__cache[key]) return __cache[key].exports;
  const def = __defs[key];
  if (!def) throw new Error('fleet_tools: unknown module ' + name);
  const module = { exports: {} };
  __cache[key] = module;
  def(module, module.exports, require, '');
  return module.exports;
}
const CATALOG = ${JSON.stringify(B.catalog)};
const READS = ${JSON.stringify(READS)};
const FL = require('./fleet_lib');
FL.setEnvironment({
  builder: { DOMAIN: require('./domain'), catalog: CATALOG, dir: '(browser bundle)',
    catalogSha: ${JSON.stringify(B.catalogSha)}, domainSha: ${JSON.stringify(B.domainSha)} },
  baseProfiles: FL.profilesIndex(JSON.parse(JSON.stringify(window.BFG_GENERATED.profiles)), ${JSON.stringify(prof.sha)}),
  engineReads: (f) => !!READS[f],
});
const T = require('./fleet_browser');
T.meta = { catalog: ${JSON.stringify(B.catalog.src || '')}, catalogSha: ${JSON.stringify(B.catalogSha)}, domainSha: ${JSON.stringify(B.domainSha)},
  profilesSha: ${JSON.stringify(prof.sha)}, built: ${JSON.stringify(date)} };
window.BFGFleetTools = T;
})();
`;
fs.writeFileSync(outPath, out, 'utf8');
console.log('kirjoitettu ' + path.relative(ROOT, outPath) + ' (' + (out.length / 1024).toFixed(0) + ' kt), katalogi sha1 ' + B.catalogSha + ', domain sha1 ' + B.domainSha);
