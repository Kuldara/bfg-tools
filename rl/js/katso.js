'use strict';

/**
 * katso.js — pistokoe: pelaa yhden pelin politiikalla ja tulostaa moottorin lokin.
 *
 *   node rl/js/katso.js <painot.bfgw> <vaihe> [siemen] [--puoli=A|B] [--vastus=teacher|random|<painot2.bfgw>]
 *                       [--otanta] [--vain=liike|kohde|brace] [--lyhyt]
 *
 * Oletus: politiikka (argmax) puolella A, opettaja puolella B, vaiheen pelinumero 0 (ei puolenvaihtoa).
 * --lyhyt tulostaa vain vuoro-otsikot, liikkeet ja tuloksen. Päätösriveihin merkitään
 * [RL] kun politiikka valitsi muun kuin opettajan ehdokkaan (liike: käsky/matka/suunta).
 */

const path = require('path');
const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const { sampleGame } = require('./stages');

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }
const pos = args.filter(a => !a.startsWith('--'));
const [wPath, stage, seedArg] = pos;
if (!wPath || !stage) { console.error('käyttö: katso.js painot.bfgw vaihe [siemen] [--puoli=A] [--i=0] [--vastus=teacher] [--otanta] [--lyhyt]'); process.exit(2); }

RL.loadEngine();
RL.policies.cur = Policy.load(wPath);
const side = flags.puoli === 'B' ? 'B' : 'A';
const other = side === 'A' ? 'B' : 'A';
let opp = { kind: 'teacher', record: false };
if (flags.vastus === 'random') opp = { kind: 'random', record: false };
else if (flags.vastus && flags.vastus !== 'teacher') { RL.policies.opp = Policy.load(flags.vastus); opp = { kind: 'argmax', policy: 'opp', record: false }; }
const seed = seedArg ? +seedArg : 1;
const gs = sampleGame(stage, flags.i ? +flags.i : 0, seed);   // --i = pelin järjestysnumero (puolenvaihto parittomilla, katselmus.js)
RL.configure({ sides: { [side]: { kind: flags.otanta ? 'policy' : 'argmax', policy: 'cur', record: false }, [other]: opp }, rngSeed: seed, record: false });

/* Merkitse politiikan poikkeamat opettajasta lokiin: kääritään koukut. */
const H = global.BFGAI.hooks;
const marks = [];
const wrap = (name, fn, fmt) => {
  H[name] = function (g, ...rest) {
    const r = fn.call(this, g, ...rest);
    const info = fmt(r, ...rest);
    if (info) marks.push({ at: g.logLines.length, text: info });
    return r;
  };
};
const mdesc = (pl) => (pl.m.order || '-') + ' ' + pl.m.dist + ' cm' + (pl.m.turns && pl.m.turns.length ? ' käännös ' + pl.m.turns.map(t => Math.round(t)).join('/') : '') +
  ' (pist. ' + pl.score.toFixed(1) + ')';
wrap('move', H.move, (r, ship, plans, info) => {
  if (!r || r.m === info.best.m) return null;
  const best = plans.find(pl => pl.m === info.best.m);
  return '[RL] ' + ship.short + ' liike: ' + mdesc(r) + ' — opettaja: ' + (best ? mdesc(best) : '?');
});
wrap('target', H.target, (r, ship, w, cands, teacher) => (r && r !== teacher) ? '[RL] ' + ship.short + ' ' + (w.fi || w.name) + ' → ' + r.short + ' (opettaja: ' + teacher.short + ')' : null);
/* null = koukku ei ohittanut (vastustajan puoli): ei poikkeama */
wrap('brace', H.brace, (r, target, attacker, teacher) => (r !== null && r !== undefined && r !== teacher) ? '[RL] ' + target.short + ' brace: ' + (r ? 'KYLLÄ' : 'ei') + ' (opettaja: ' + (teacher ? 'kyllä' : 'ei') + ')' : null);
/* v2-koukut: torpedot (null = pidätys), koneiden kohde, boardaus, rammaus */
if (H.torpedo) wrap('torpedo', H.torpedo, (r, ship, w, legal, teacher) => (r !== undefined && r !== teacher) ? '[RL] ' + ship.short + ' torpedot → ' + (r === null ? 'PIDÄTYS' : r.short) + ' (opettaja: ' + (teacher ? teacher.short : '-') + ')' : null);
if (H.craft) wrap('craft', H.craft, (r, ship, w, cands, teacher) => (r && r !== teacher) ? '[RL] ' + ship.short + ' koneet → ' + r.short + ' (opettaja: ' + (teacher ? teacher.short : '-') + ')' : null);
if (H.board) wrap('board', H.board, (r, ship, contact, worth) => (r !== null && r !== undefined && r !== worth) ? '[RL] ' + ship.short + ' boardaus ' + contact.target.short + ': ' + (r ? 'KYLLÄ' : 'ei') + ' (opettaja: ' + (worth ? 'kyllä' : 'ei') + ')' : null);
if (H.ram) wrap('ram', H.ram, (r, ship, e, take) => (r !== null && r !== undefined && r !== take) ? '[RL] ' + ship.short + ' rammaus ' + e.short + ': ' + (r ? 'KYLLÄ' : 'ei') + ' (opettaja: ' + (take ? 'kyllä' : 'ei') + ')' : null);
/* vaihe 2: irtautuminen, Reload Ordnance, Nova */
if (H.disengage) wrap('disengage', H.disengage, (r, alive, phase, want) => (r !== null && r !== undefined && r !== want) ? '[RL] ' + alive.map(m => m.short).join('+') + ' irtautuminen (' + (phase === 'test' ? 'testi' : 'liike') + '): ' + (r ? 'KYLLÄ' : 'ei') + ' (opettaja: ' + (want ? 'kyllä' : 'ei') + ')' : null);
if (H.order) wrap('order', H.order, (r, ship, info) => (r && (r === 'reload') !== (info.teacher === 'reload')) ? '[RL] ' + ship.short + ' Reload Ordnance: ' + (r === 'reload' ? 'KYLLÄ' : 'ei') + ' (opettaja: ' + (info.teacher === 'reload' ? 'kyllä' : 'ei') + ')' : null);
if (H.craftMix) wrap('craftMix', H.craftMix, (r, ship, alts) => {
  if (!r || r === alts[0]) return null;
  const d = p => (p.waves || [p]).map(w => (w.mission || 'strike') + ' ' + w.mix.join('+')).join(', ');
  return '[RL] ' + ship.short + ' koneet: ' + d(r) + ' (opettaja: ' + d(alts[0]) + ')';
});
if (H.nova) wrap('nova', H.nova, (r, ship, legal, teacher) => (r && r !== teacher) ? '[RL] ' + ship.short + ' Nova → ' + r.short + ' (opettaja: ' + teacher.short + ')' : null);

const g = RL.playGame(seed, gs.opts, gs.meta);
const short = !!flags.lyhyt;
let mi = 0;
console.log('Vaihe ' + stage + ', siemen ' + seed + ', politiikka puolella ' + side + ' (' + (gs.meta['list' + side]) + ') vs ' + (opp.kind) + ' (' + gs.meta['list' + other] + ')');
for (let i = 0; i < g.logLines.length; i++) {
  while (mi < marks.length && marks[mi].at <= i) { console.log('      ' + marks[mi].text); mi++; }
  const l = g.logLines[i];
  if (short && !(l.cls === 'turnhead' || l.cls === 'head' || /liikkuu|Liike|→|irtautu|tuhoutu|hylky|crippled|Brace|boarding|ramm/i.test(l.text))) continue;
  console.log((l.t != null ? String(l.t).padStart(2) + ' ' : '') + l.text);
}
while (mi < marks.length) { console.log('      ' + marks[mi].text); mi++; }
const r = g.result;
console.log('\nTULOS: ' + r.winner + ' (' + r.A + '–' + r.B + ' VP), ' + r.turns + ' vuoroa, elossa A ' + r.survivors.A + ' / B ' + r.survivors.B +
  ', politiikan poikkeamia opettajasta ' + marks.length + ' / päätöksiä ' + RL.stats.decisions.reduce((a, b) => a + b, 0));
