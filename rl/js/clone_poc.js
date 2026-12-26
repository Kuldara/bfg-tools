'use strict';

/**
 * clone_poc.js — clone(state)-kokeilu MCTS:ää varten: tilannekuva kesken pelin ja rulla-ajot siitä.
 *
 *   node rl/js/clone_poc.js [siemen=5] [vaihe=s2_default] [vuoro=3] [rullia=20] [--painot=x.bfgw]
 *
 * Moottorissa ei ole clone()-metodia, mutta tilannepöydän mekanismi antaa saman: Game.snapshot()
 * vuoron alussa → new Game(uusiSiemen, { scenario }) jatkaa täsmälleen siitä tilasta eri nopilla.
 * Tämä skripti pelaa opettajapelin vuoron N alkuun, ottaa tilannekuvan, ajaa siitä K rulla-ajoa
 * eri siemenillä (politiikalla tai opettajalla) ja raportoi tulosjakauman sekä ajan per rulla.
 * Rajoitus (02_ARKKITEHTUURI): tilannekuvassa ei ole laivueita (squadrons) eikä re-rolleja,
 * joten se toimii Cruiser Clash -listoilla; Fleet Engagementin laivueet vaativat laajennuksen.
 */

const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const { sampleGame } = require('./stages');

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }
const pos = args.filter(a => !a.startsWith('--'));
const seed = +(pos[0] || 5), stage = pos[1] || 's2_default', atTurn = +(pos[2] || 3), K = +(pos[3] || 20);

const { Game } = RL.loadEngine();
if (flags.painot) RL.policies.cur = Policy.load(String(flags.painot));
const ctrl = flags.painot ? { kind: 'argmax', policy: 'cur', record: false } : { kind: 'teacher', record: false };
RL.configure({ sides: { A: ctrl, B: ctrl }, rngSeed: seed, record: false });

const gs = sampleGame(stage, 0, seed);
const g = new Game(seed, Object.assign({}, gs.opts, { headless: true }));
const it = g.play();
let snap = null;
while (true) {
  const r = it.next();
  if (r.done) break;
  const last = g.logLines[g.logLines.length - 1];
  if (!snap && last && last.cls === 'turnhead' && g.turn === atTurn) {
    snap = g.snapshot({ name: 'clone_poc', phase: 'move', active: g.activeFleet, turn: g.turn, first: g.firstFleet });
  }
}
if (!snap) { console.error('peli päättyi ennen vuoroa ' + atTurn + ' (' + g.result.turns + ' vuoroa)'); process.exit(1); }
console.log('Alkuperäinen peli: siemen ' + seed + ', ' + stage + ', tulos ' + g.result.winner + ' ' + g.result.A + '–' + g.result.B + ' (' + g.result.turns + ' vuoroa)');
console.log('Tilannekuva vuoron ' + atTurn + ' alussa: ' + snap.ships.filter(s => !s.dead).length + ' alusta, ' + snap.ordnance.length + ' ordnance-markeria, ' + snap.blast.length + ' blast markeria, aktiivinen ' + snap.active);

const dist = { A: 0, B: 0, draw: 0 };
let vpA = 0, vpB = 0, turns = 0;
const t0 = process.hrtime.bigint();
for (let k = 0; k < K; k++) {
  const g2 = new Game(1000 + k, { scenario: snap, factions: gs.opts.factions, doctrine: gs.opts.doctrine, skills: { A: 100, B: 100 }, headless: true });
  const it2 = g2.play();
  let guard = 0;
  while (!it2.next().done) { if (++guard > 400000) break; }
  const r = g2.result;
  dist[r.winner]++;
  vpA += r.A; vpB += r.B; turns += r.turns;
}
const ms = Number(process.hrtime.bigint() - t0) / 1e6;
console.log(K + ' rulla-ajoa tilannekuvasta (' + (flags.painot ? 'politiikka' : 'opettaja') + '): A ' + dist.A + ' · B ' + dist.B + ' · tasan ' + dist.draw +
  ' · VP keskim. ' + (vpA / K).toFixed(1) + '–' + (vpB / K).toFixed(1) + ' · vuoroja ' + (turns / K).toFixed(1) + ' · ' + (ms / K).toFixed(1) + ' ms/rulla');
console.log('→ clone(state) = snapshot + scenario-käynnistys toimii; MCTS tarvitsee tämän lisäksi päätöksen pakottamisen juuressa (koukku joka palauttaa annetun ehdokkaan).');
