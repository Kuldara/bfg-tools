'use strict';

/**
 * tee_selainpaketti.js — kokoaa selaimeen ladattavan js/rl_policy.generated.js:n.
 *
 *   node rl/js/tee_selainpaketti.js <painot.bfgw> [--nimi="s1_duel best it150"] [--ulos=js/rl_policy.generated.js]
 *
 * Paketti sisältää policy.js:n, features.js:n ja browser_hooks.js:n pienen require-shimin
 * sisällä sekä painot base64-merkkijonona. Se ladataan <script src>-tagilla ai.js:n jälkeen,
 * joten simulaattori toimii yhä suoraan tiedostona ilman palvelinta tai fetchiä
 * (02_ARKKITEHTUURI invariantti 4). Generoitu tiedosto on repossa kuten profiles.generated.js.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }
const pos = args.filter(a => !a.startsWith('--'));
const wPath = pos[0];
if (!wPath) { console.error('käyttö: tee_selainpaketti.js painot.bfgw [--nimi=…] [--ulos=…]'); process.exit(2); }

const ROOT = path.resolve(__dirname, '..', '..');
const outPath = path.resolve(ROOT, flags.ulos || 'js/rl_policy.generated.js');
const bytes = fs.readFileSync(wPath);
const sha = crypto.createHash('sha1').update(bytes).digest('hex').slice(0, 12);
const hl = bytes.readUInt32LE(4);
const header = JSON.parse(bytes.toString('utf8', 8, 8 + hl));
const name = flags.nimi || path.basename(path.dirname(path.dirname(wPath))) + '/' + path.basename(wPath, '.bfgw');

const src = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const mod = (key, code) => `  ${JSON.stringify(key)}: function (module, exports, require) {\n${code}\n  },\n`;

const out = `/* GENEROITU: node rl/js/tee_selainpaketti.js — älä muokkaa käsin.
   Neuroverkkopolitiikka selaimeen: painot ${name} (sha1 ${sha}, ${bytes.length} tavua, ${new Date().toISOString().slice(0, 10)}).
   Lähteet: rl/js/policy.js, rl/js/features.js, rl/js/browser_hooks.js. Käyttö: window.BFGRL.configure({ A: true, B: false }). */
(function () {
'use strict';
const global = window;
const __defs = {
${mod('./policy', src('policy.js'))}${mod('./features', src('features.js'))}${mod('./browser_hooks', src('browser_hooks.js'))}};
const __cache = {};
function require(name) {
  if (name === 'fs' || name === 'path' || name === 'crypto') return {};
  const key = name.replace(/\\.js$/, '');
  if (__cache[key]) return __cache[key].exports;
  const def = __defs[key];
  if (!def) throw new Error('selainpaketti: tuntematon moduuli ' + name);
  const module = { exports: {} };
  __cache[key] = module;
  def(module, module.exports, require);
  return module.exports;
}
const P = require('./policy');
const RLB = require('./browser_hooks');
window.BFGPolicy = P;
RLB.setPolicy(P.Policy.fromBase64(${JSON.stringify(bytes.toString('base64'))}, ${JSON.stringify(name)}),
  { name: ${JSON.stringify(name)}, sha1: ${JSON.stringify(sha)}, meta: ${JSON.stringify(header.meta || {})}, featureVersion: require('./features').FEATURE_VERSION });
})();
`;
fs.writeFileSync(outPath, out, 'utf8');
console.log('kirjoitettu ' + path.relative(ROOT, outPath) + ' (' + (out.length / 1024).toFixed(0) + ' kt), painot ' + name + ' sha1 ' + sha);
