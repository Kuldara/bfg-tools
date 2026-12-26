'use strict';

/**
 * poistumiset.js — kuinka usein ja miksi alukset poistuvat pöydältä (käyttäjän havainto 18.10.2026:
 * "AI-pelaajat ajavat koko ajan aluksia ulos pelikentältä").
 *
 *   node rl/js/poistumiset.js [pelejä=60] [vaihe=s4_fe1200] [--painot=x.bfgw] [--ohjain=teacher|policy|vs] [--siemen=31000]
 *
 * Ohjain: teacher = heuristiikka molemmin puolin, policy = verkko (argmax) molemmin puolin,
 * vs = verkko puolella A ja heuristiikka puolella B (puolet vaihtuvat stages.js:n mukaan).
 *
 * Luokittelu (engine.js:n lokirivit ja dstats):
 *   vahinko   "ajautui pöydän reunan yli"                  liike vei reunan yli ilman irtautumispäätöstä
 *   reuna     "irtautui taistelusta pöydän reunan yli"      tekoäly päätti irtautua (plan.disengage) ja ajoi yli
 *   ld-testi  "irtautui taistelusta: Ld-testi"              RB s. 56 irtautumistesti onnistui
 * Jokaisesta kirjataan, oliko alus crippled vai ehjä lähtiessään, ja vuoro.
 */

const path = require('path');
const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const { sampleGame } = require('./stages');

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }
const pos = args.filter(a => !a.startsWith('--'));
const N = parseInt(pos[0] || '60', 10);
const stage = pos[1] || 's4_fe1200';
const mode = flags.ohjain || (flags.painot ? 'policy' : 'teacher');
const seed0 = parseInt(flags.siemen || '31000', 10);

RL.loadEngine();
if (flags.painot) RL.policies.cur = Policy.load(String(flags.painot));
const POL = { kind: 'argmax', policy: 'cur', record: false };
const TEA = { kind: 'teacher', record: false };
const sides = mode === 'policy' ? { A: POL, B: POL } : mode === 'vs' ? { A: POL, B: TEA } : { A: TEA, B: TEA };

const kinds = ['vahinko', 'reuna', 'ld-testi'];
const tally = {};
const ctrlName = (s) => (s.kind === 'teacher' ? 'opettaja' : 'verkko');
let games = 0, shipsTotal = 0, healthyLeaves = 0;
const perShip = {};
const examples = [];
for (let i = 0; i < N; i++) {
  const seed = seed0 + i;
  const gs = sampleGame(stage, i, seed);
  RL.configure({ sides, rngSeed: seed, record: false });
  let g;
  try { g = RL.playGame(seed, gs.opts, gs.meta); } catch (e) { continue; }
  games++;
  shipsTotal += g.ships.filter(s => s.points > 0).length;
  for (const l of g.logLines) {
    let k = null;
    if (/ajautui pöydän reunan yli/.test(l.text)) k = 'vahinko';
    else if (/irtautui taistelusta pöydän reunan yli/.test(l.text)) k = 'reuna';
    else if (/irtautui taistelusta: Ld-testi/.test(l.text)) k = 'ld-testi';
    if (!k) continue;
    const side = l.f === 'A' || l.f === 'B' ? l.f : null;
    const who = side ? ctrlName(sides[side]) : '?';
    const key = who + ' ' + k;
    const m = l.text.match(/\((\d+)\/(\d+) vauriopistettä/);
    const crip = m ? (+m[1] <= +m[2] / 2) : null;
    tally[key] = tally[key] || { n: 0, ehja: 0, crippled: 0, turns: 0 };
    tally[key].n++;
    tally[key].turns += l.t || 0;
    if (crip === true) tally[key].crippled++; else if (crip === false) { tally[key].ehja++; healthyLeaves++; }
    if (k === 'vahinko' && examples.length < 6) examples.push('siemen ' + seed + ' vuoro ' + l.t + ': ' + l.text.slice(0, 120));
  }
  /* Kaikki irtautuneet alukset pelin lopussa: ehjä vs crippled lähtöhetkellä, capital vs escort. */
  for (const s of g.ships) {
    if (!s.disengaged || !(s.points > 0)) continue;
    const who = ctrlName(sides[s.fleet]);
    const key = who + (s.profile.type === 'Escort' ? ' escort' : ' capital') + (s.crippledWhenLeft ? ' crippled' : ' ehjä');
    perShip[key] = (perShip[key] || 0) + 1;
  }
}
RL.configure(null);
console.log(stage + ', ' + games + ' peliä, ohjain ' + mode + (flags.painot ? ' (' + path.basename(String(flags.painot)) + ')' : '') + ', aluksia ' + shipsTotal);
console.log('luokka'.padEnd(24) + 'kpl'.padStart(6) + '  /peli  ehjänä  crippled  keskim. vuoro');
for (const [k, v] of Object.entries(tally).sort()) {
  console.log(k.padEnd(24) + String(v.n).padStart(6) + (v.n / games).toFixed(2).padStart(7) + String(v.ehja).padStart(8) + String(v.crippled).padStart(10) + (v.turns / v.n).toFixed(1).padStart(14));
}
console.log('ehjänä poistuneita yhteensä ' + healthyLeaves + ' (' + (healthyLeaves / games).toFixed(2) + '/peli)');
console.log('irtautuneet alukset lähtöhetken kunnon mukaan (kaikki tavat):');
for (const [k, v] of Object.entries(perShip).sort()) console.log('  ' + k.padEnd(28) + String(v).padStart(5) + (v / games).toFixed(2).padStart(7) + '/peli');
if (examples.length) { console.log('esimerkkejä vahingoista:'); for (const e of examples) console.log('  ' + e); }
