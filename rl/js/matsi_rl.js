'use strict';

/**
 * matsi_rl.js — kaksi laivastolistaa vastakkain opetetulla agentilla (analyysiajo ilman Pythonia).
 *
 *   node rl/js/matsi_rl.js <lista A> <lista B> [pelejä] --painot=rl_data/runs/x/weights/best.bfgw
 *        [--ohjain-a=policy|teacher|random] [--ohjain-b=…]   oletus: policy molemmilla jos --painot, muuten teacher
 *        [--skenaario=fleetengagement|cruiserclash]           oletus fleetengagement
 *        [--doktriini=v3|v2|auto]                             oletus v3 (tutkimusajojen opettaja)
 *        [--laivueet=ei] [--rerollit=ei] [--siemen-alku=1] [--otanta] [--maasto=open|random]
 *   node rl/js/matsi_rl.js --listat
 *
 * Kuten tools/matsi.js: jokainen siemen pelataan KAHDESTI (lista A puolella A ja puolella B), ja
 * neljä voittoehtoa raportoidaan rinnakkain (VP, rungot, pisteet, pyyhkäisy). Politiikka on argmax
 * ellei --otanta. Ohjaimet seuraavat LISTAA (eivät puolta), joten "policy vs teacher" mittaa agentin
 * ja heuristiikan eroa samalla listalla.
 */

const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const lib = require(require('path').join(RL.ROOT, 'tools', 'lib.js'));

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }
const pos = args.filter(a => !a.startsWith('--'));

RL.loadEngine();
const { ROSTERS } = global.BFG;
if (flags.listat || pos.length < 2) {
  console.log('Käytettävissä olevat listat:\n');
  for (const [id, r] of Object.entries(ROSTERS)) console.log('  ' + id.padEnd(20) + r.points + ' p · ' + r.ships.length + ' alusta · ' + r.name);
  console.log('\nEsim: node rl/js/matsi_rl.js own_admech own_orks 200 --painot=rl_data/runs/s4/weights/best.bfgw');
  process.exit(0);
}
const [idA, idB] = pos;
const GAMES = Math.max(1, parseInt(pos[2] || '100', 10));
const ra = ROSTERS[idA], rb = ROSTERS[idB];
if (!ra) throw new Error('tuntematon lista: ' + idA);
if (!rb) throw new Error('tuntematon lista: ' + idB);

if (flags.painot) RL.policies.cur = Policy.load(String(flags.painot));
const defaultCtrl = flags.painot ? 'policy' : 'teacher';
const ctrlOf = (v) => {
  const k = v || defaultCtrl;
  if (k === 'policy') { if (!RL.policies.cur) throw new Error('--painot puuttuu'); return { kind: flags.otanta ? 'policy' : 'argmax', policy: 'cur', record: false }; }
  if (k === 'teacher' || k === 'random') return { kind: k, record: false };
  throw new Error('tuntematon ohjain ' + k);
};
const CTRL_A = ctrlOf(flags['ohjain-a']), CTRL_B = ctrlOf(flags['ohjain-b']);
const SCENARIO = flags.skenaario || 'fleetengagement';
const DOC = flags.doktriini === undefined ? 'v3' : String(flags.doktriini);
const SQUADS = flags.laivueet !== 'ei', REROLLS = flags.rerollit !== 'ei';
const SEED_START = Math.max(1, parseInt(flags['siemen-alku'] || '1', 10));

function destroyedHulls(g) {
  const out = { A: 0, B: 0 };
  for (const s of g.ships) if (s.hulk || (s.dead && !s.disengaged)) out[g.other(s.fleet)] += 1;
  return out;
}
const winnerOf = (a, b) => (a > b ? 'first' : b > a ? 'second' : 'draw');

const tally = { games: 0, crash: 0, vp: { first: 0, second: 0, draw: 0 }, hulls: { first: 0, second: 0, draw: 0 },
  points: { first: 0, second: 0, draw: 0 }, wipe: { first: 0, second: 0, neither: 0 }, turns: 0, turnLimit: 0,
  survivors: { first: 0, second: 0 }, disagree: 0, decisions: 0, ms: 0 };
const t0 = process.hrtime.bigint();
for (let seed = SEED_START; seed < SEED_START + GAMES; seed++) {
  for (const swap of [false, true]) {
    const first = swap ? 'B' : 'A', second = swap ? 'A' : 'B';
    const opts = {
      scenarioType: SCENARIO,
      factions: { [first]: ra.faction, [second]: rb.faction },
      fleets: { [first]: ra.ships, [second]: rb.ships },
      skills: { A: 100, B: 100 },
      terrain: flags.maasto || 'open',
    };
    if (SQUADS) opts.squadrons = { [first]: ra.squads || [], [second]: rb.squads || [] };
    if (REROLLS) opts.rerolls = { [first]: ra.rerolls || 0, [second]: rb.rerolls || 0 };
    if (DOC !== 'auto') opts.doctrine = { [first]: { preset: DOC }, [second]: { preset: DOC } };
    RL.configure({ sides: { [first]: CTRL_A, [second]: CTRL_B }, rngSeed: seed * 2 + (swap ? 1 : 0), record: false });
    let g;
    try { g = RL.playGame(seed, opts, {}); } catch (e) { tally.crash++; continue; }
    const r = g.result;
    tally.games++;
    tally.turns += r.turns;
    if (r.approximations && r.approximations.turn_limit_hit) tally.turnLimit++;
    const pts = RL.destroyedPoints(g), hl = destroyedHulls(g);
    const wVp = winnerOf(r[first], r[second]), wHull = winnerOf(hl[first], hl[second]), wPts = winnerOf(pts[first], pts[second]);
    tally.vp[wVp]++; tally.hulls[wHull]++; tally.points[wPts]++;
    if (wVp !== wPts) tally.disagree++;
    const aF = g.aliveOf(first).length, aS = g.aliveOf(second).length;
    tally.survivors.first += aF; tally.survivors.second += aS;
    if (aS === 0 && aF > 0) tally.wipe.first++; else if (aF === 0 && aS > 0) tally.wipe.second++; else tally.wipe.neither++;
    tally.decisions += RL.stats.decisions.reduce((a, b) => a + b, 0);
  }
}
tally.ms = Number(process.hrtime.bigint() - t0) / 1e6;
RL.configure(null);

const pct = (x) => (100 * x / Math.max(1, tally.games)).toFixed(1).padStart(5) + ' %';
const w = (k) => lib.wilson(tally[k].first + 0.5 * (tally[k].draw || 0), tally.games);
const kindName = (c) => c.kind === 'argmax' ? 'politiikka' : c.kind === 'policy' ? 'politiikka (otanta)' : c.kind === 'teacher' ? 'opettaja' : c.kind;
console.log(`\n${ra.name} (${idA}, ${ra.points} p, ${kindName(CTRL_A)}) vs ${rb.name} (${idB}, ${rb.points} p, ${kindName(CTRL_B)})`);
console.log(`${SCENARIO}, doktriini ${DOC}, laivueet ${SQUADS ? 'on' : 'ei'}, re-rollit ${REROLLS ? 'on' : 'ei'}, siemenet ${SEED_START}–${SEED_START + GAMES - 1} × 2 puolta = ${tally.games} peliä (${tally.crash} kaatui), ${(tally.ms / Math.max(1, tally.games)).toFixed(0)} ms/peli, ${(tally.decisions / Math.max(1, tally.games)).toFixed(0)} päätöstä/peli\n`);
console.log('Voittoehto      lista A    lista B    tasan     A:n osuus (Wilson 95 %)');
for (const [k, lab] of [['vp', 'VP'], ['hulls', 'rungot'], ['points', 'pisteet'], ['wipe', 'pyyhkäisy']]) {
  const t = tally[k];
  const d = k === 'wipe' ? t.neither : t.draw;
  const wi = k === 'wipe' ? lib.wilson(t.first, tally.games) : w(k);
  console.log(lab.padEnd(15) + pct(t.first) + '    ' + pct(t.second) + '    ' + pct(d) + '    ' + wi.mid + ' [' + wi.low + '–' + wi.high + ']');
}
console.log(`\nvuoroja ${(tally.turns / Math.max(1, tally.games)).toFixed(2)} · turvaraja ${tally.turnLimit} · elossa lopussa A ${(tally.survivors.first / Math.max(1, tally.games)).toFixed(2)} / B ${(tally.survivors.second / Math.max(1, tally.games)).toFixed(2)} · VP ja pisteet eri mieltä ${tally.disagree}`);
