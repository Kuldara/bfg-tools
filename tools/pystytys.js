'use strict';

/**
 * E4d-mittaus: Fleet Engagementin pystytys 'spread' vs 'together' (handoff/speksit/
 * E4_doktriinit.md luku 3.7, TULKINNAT T-E4d-*). Ajaa tyranidilistan presetillä
 * 'hive' vastustajia vastaan neljällä pystytysasetelmalla ja kahdella pakotetulla
 * muodostelmalla, sekä peilin, ja mittaa:
 *   (a) pääjoukon hajaantuminen: pystytyksessä ja vuoron 1 lopussa yksiköiden suurin
 *       keskinäinen etäisyys (painopisteet) ja osuus peleistä, joissa jokin ei-täyte-
 *       yksikkö on > 30 cm pääjoukosta (pääjoukko = suurin pisteiltään yhtenäinen ryhmä,
 *       jonka lenkit eli lähimmät alukset ovat ≤ 30 cm);
 *   (b) piecemeal: ensimmäisen kontaktin hetkellä (ensimmäinen liikevaiheen loppu, jolloin
 *       jokin ei-täyte-tyranidiyksikkö on ≤ 30 cm vihollisaluksesta) kontaktissa/kantamalla
 *       (≤ 30 cm) olevien ei-täyte-yksiköiden osuus, kappaleina ja pisteinä;
 *       (b50) montako liikevaihetta (molempien puolten liikkeet) ensikontaktin jälkeen
 *       kuluu, kunnes ≥ 50 % ei-täyte-pisteistä on ≤ 30 cm vihollisesta;
 *   (c) VP-voitto-% (voitto + puolet tasapeleistä, irtautuminen auto, RB s. 143);
 *   (d) vastapuolen hajaantuminen kuten (a);
 *   (e) peili: sama lista molemmin puolin, puolen A ja valkoisen VP-osuus.
 * Täytteet: 'together'-pelissä moottorin merkitsemät (s.feFiller), 'spread'-pelissä samat
 * yksiköt joita 'together' käyttäisi samalla kartalla (g.togetherPlan, ei noppaa).
 *
 *   node tools/pystytys.js [--siemenet 100] [--siemen-alku 11001] [--peili 400]
 *                          [--peili-alku 12001] [--tyranidit opp_tyranids]
 *                          [--vastustajat own_chaos,own_spacemarines,...] [--workers N]
 *                          [--vain spread,together,...] [--json tiedosto]
 *
 * Pelkkä havainnointi: ei noppia, ei lokirivejä (sormenjälki sama kuin ilman mittausta).
 */

const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const os = require('os');
const fs = require('fs');
const vm = require('vm');
const lib = require('./lib');

const UID_RESET = new vm.Script('UID = 1;');
const R30 = 30;

/* ------------------------------------------------------------- yksi peli */

const unitKey = (g, s) => (g.inSquad(s) ? s.squad.id : s.id);
function unitsAlive(g, side, fillIds) {
  const m = new Map();
  for (const s of g.aliveOf(side)) {
    const k = unitKey(g, s);
    if (!m.has(k)) m.set(k, { k, ships: [], filler: false });
    const u = m.get(k);
    u.ships.push(s);
    if (fillIds.has(s.id)) u.filler = true;
  }
  return [...m.values()];
}
const pts = (u) => u.ships.reduce((n, s) => n + (s.points || 0), 0);
const near = (u, v) => {
  let d = 1e9;
  for (const a of u.ships) for (const b of v.ships) d = Math.min(d, Math.hypot(a.x - b.x, a.y - b.y));
  return d;
};
const cen = (u) => ({ x: u.ships.reduce((n, s) => n + s.x, 0) / u.ships.length, y: u.ships.reduce((n, s) => n + s.y, 0) / u.ships.length });

/** (a)/(d): pääjoukon hajaantuminen. */
function dispersion(g, side, fillIds) {
  const us = unitsAlive(g, side, fillIds).filter(u => !u.filler);
  if (!us.length) return null;
  let maxD = 0;
  for (let i = 0; i < us.length; i++) for (let j = i + 1; j < us.length; j++) {
    const a = cen(us[i]), b = cen(us[j]);
    maxD = Math.max(maxD, Math.hypot(a.x - b.x, a.y - b.y));
  }
  /* yhtenäiset ryhmät, lenkki ≤ 30 cm; pääjoukko = pisteiltään suurin */
  const seen = new Set(), groups = [];
  for (const u of us) {
    if (seen.has(u.k)) continue;
    const g0 = [u]; seen.add(u.k);
    for (let i = 0; i < g0.length; i++) for (const v of us) if (!seen.has(v.k) && near(g0[i], v) <= R30) { seen.add(v.k); g0.push(v); }
    groups.push(g0);
  }
  groups.sort((x, y) => y.reduce((n, u) => n + pts(u), 0) - x.reduce((n, u) => n + pts(u), 0));
  const outside = groups.slice(1).reduce((n, gr) => n + gr.length, 0);
  const outsidePts = groups.slice(1).reduce((n, gr) => n + gr.reduce((m, u) => m + pts(u), 0), 0);
  const total = us.reduce((n, u) => n + pts(u), 0);
  return { maxD, detached: outside > 0, outside, outsidePct: total ? 100 * outsidePts / total : 0, groups: groups.length };
}

/** (b): kontaktissa/kantamalla (≤ 30 cm vihollisaluksesta) olevien ei-täyte-yksiköiden osuus. */
function engaged(g, side, fillIds) {
  const us = unitsAlive(g, side, fillIds).filter(u => !u.filler);
  const foes = g.aliveOf(g.other(side));
  if (!us.length || !foes.length) return null;
  let n = 0, p = 0, tot = 0;
  for (const u of us) {
    const e = u.ships.some(s => foes.some(f => Math.hypot(f.x - s.x, f.y - s.y) <= R30));
    tot += pts(u);
    if (e) { n++; p += pts(u); }
  }
  return { any: n > 0, units: 100 * n / us.length, pts: tot ? 100 * p / tot : 0, n, of: us.length };
}

function rosterOpts(R, ids, sides, docs) {
  const o = { scenarioType: 'fleetengagement', factions: {}, fleets: {}, squadrons: {}, rerolls: {}, doctrine: {}, skills: { A: 100, B: 100 } };
  for (let i = 0; i < 2; i++) {
    const r = R[ids[i]], s = sides[i];
    o.factions[s] = r.faction; o.fleets[s] = r.ships; o.squadrons[s] = r.squads || []; o.rerolls[s] = r.rerolls || 0;
    o.doctrine[s] = docs[i];
  }
  return o;
}

function playMeasured(cell, seed, swap) {
  const E = lib.loadEngine();
  const R = global.BFG.ROSTERS;
  const tS = swap ? 'B' : 'A', oS = swap ? 'A' : 'B';
  try { UID_RESET.runInThisContext(); } catch (e) { /* ei laskuria */ }
  const g = new E.Game(seed, Object.assign(rosterOpts(R, [cell.t, cell.o], [tS, oS], [cell.docT, cell.docO]), { headless: true }));
  const zonesOf = (side) => global.BFG.FE_MAPS[g.feMap][g.feRole[side]];
  /* täytteet: moottorin merkintä (together) tai sama suunnitelma ilman sijoittelua (spread) */
  const fills = {};
  for (const side of [tS, oS]) {
    const ids = new Set(g.of(side).filter(s => s.feFiller).map(s => s.id));
    if (!ids.size && g.doctrineOf(side).deploy === 'spread') {
      const P = g.togetherPlan(side, zonesOf(side));
      for (const u of (P ? P.fillers : [])) for (const s of u) ids.add(s.id);
    }
    fills[side] = ids;
  }
  const M = {
    map: g.feMap, role: g.feRole[tS], form: g.feFormations[tS], formO: g.feFormations[oS],
    d0: dispersion(g, tS, fills[tS]), d0o: dispersion(g, oS, fills[oS]), d1: null, d1o: null, pm: null, pmEnd: null,
  };
  /* (b) ja (b50): liikevaiheet lasketaan molempien puolten liikkeistä; pm50 = montako
     liikevaihetta ensikontaktin jälkeen ≥ 50 % ei-täyte-pisteistä on ≤ 30 cm vihollisesta */
  let phase = 0;
  M.pm50 = null;
  g.__pm = (gg) => {
    phase++;
    if (M.pm && M.pm50 != null) return;
    const e = engaged(gg, tS, fills[tS]);
    if (!M.pm) {
      if (!(e && e.any)) return;
      M.pm = Object.assign({ turn: gg.turn, phase, phaseOf: gg.activeFleet === tS ? 'oma' : 'vihollisen' }, e);
    }
    if (e && e.pts >= 50) M.pm50 = phase - M.pm.phase;
  };
  const it = g.play();
  let last = g.turn, guard = 0;
  for (;;) {
    const r = it.next();
    if (r.done || ++guard > 400000) break;
    if (g.turn !== last) {
      if (last === 1) { M.d1 = dispersion(g, tS, fills[tS]); M.d1o = dispersion(g, oS, fills[oS]); }
      /* (b) myos ensikontaktin vuoron lopussa (molemmat ovat liikkuneet) */
      if (M.pm && !M.pmEnd && M.pm.turn === last) M.pmEnd = engaged(g, tS, fills[tS]);
      last = g.turn;
    }
  }
  if (!M.d1) { M.d1 = dispersion(g, tS, fills[tS]); M.d1o = dispersion(g, oS, fills[oS]); }
  const res = g.result;
  const p = { A: 0, B: 0 };
  for (const s of g.ships) {
    if (s.zeroVP) continue;
    if (s.hulk || (s.dead && !s.disengaged)) p[g.other(s.fleet)] += s.points || 0;
  }
  return Object.assign(M, { vpT: res[tS], vpO: res[oS], ptsT: p[tS], ptsO: p[oS], tSide: tS, turns: res.turns, fp: lib.fingerprint(g) });
}

if (!isMainThread) {
  const E = lib.loadEngine();
  const mp = E.Game.prototype.movementPhase;
  E.Game.prototype.movementPhase = function* (fleet) {
    const r = yield* mp.call(this, fleet);
    if (this.__pm) this.__pm(this);
    return r;
  };
  const cells = new Map(workerData.cells.map(c => [c.id, c]));
  parentPort.on('message', (msg) => {
    const out = [];
    for (const t of msg.tasks) {
      try { out.push({ cell: t.cell, seed: t.seed, swap: t.swap, r: playMeasured(cells.get(t.cell), t.seed, t.swap) }); }
      catch (e) { out.push({ cell: t.cell, seed: t.seed, swap: t.swap, error: String(e && e.stack || e).slice(0, 400) }); }
    }
    parentPort.postMessage({ type: 'done', out });
  });
  parentPort.postMessage({ type: 'ready' });
  return;
}

/* ------------------------------------------------------------- pääsäie */

const argv = process.argv.slice(2);
const flag = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const SEEDS = Math.max(1, Number(flag('siemenet', '100')));
const SEED_START = Number(flag('siemen-alku', '11001'));
const MIRROR = Math.max(0, Number(flag('peili', '400')));
const MIRROR_START = Number(flag('peili-alku', '12001'));
/* peilin lisädoktriini molemmille, esim. --peili-doktriini '{"deploy":"spread","feFormation":"wedge"}' */
const MIRROR_DOC = flag('peili-doktriini', null) ? JSON.parse(flag('peili-doktriini', '{}')) : {};
const TYR = flag('tyranidit', 'opp_tyranids');
const OPPS = flag('vastustajat', 'own_chaos,own_spacemarines,own_necrons,own_eldar').split(',').filter(Boolean);
const ONLY = flag('vain', null) ? flag('vain', '').split(',') : null;
const WORKERS = Math.max(1, Number(flag('workers', String(Math.max(1, Math.min(14, os.cpus().length - 2))))));
const JSON_OUT = flag('json', null);

const DIS = { disengage: 'auto' };
const HIVE = { preset: 'hive', disengage: 'auto' };
const SETUPS = [
  ['spread', 'spread molemmat (ennen)', Object.assign({}, HIVE, { deploy: 'spread' }), Object.assign({}, DIS, { deploy: 'spread' })],
  ['together', 'together molemmat (jälkeen)', HIVE, DIS],
  ['tyr_only', 'together vain tyranidit', HIVE, Object.assign({}, DIS, { deploy: 'spread' })],
  ['sphere', 'together, tyranidit Sphere', Object.assign({}, HIVE, { feFormation: 'sphere' }), DIS],
  ['cross', 'together, tyranidit Cross', Object.assign({}, HIVE, { feFormation: 'cross' }), DIS],
].filter(s => !ONLY || ONLY.includes(s[0]));

function cellsList() {
  const cells = [];
  for (const [k, text, docT, docO] of SETUPS) {
    for (const o of OPPS) cells.push({ id: k + '|' + o, setup: k, text, t: TYR, o, docT, docO, seeds: SEEDS, start: SEED_START, swaps: [false, true] });
  }
  if (MIRROR && (!ONLY || ONLY.includes('peili'))) {
    cells.push({ id: 'peili|' + TYR, setup: 'peili', text: 'peili ' + (Object.keys(MIRROR_DOC).length ? JSON.stringify(MIRROR_DOC) : 'together'), t: TYR, o: TYR,
      docT: Object.assign({}, HIVE, MIRROR_DOC), docO: Object.assign({}, HIVE, MIRROR_DOC),
      seeds: MIRROR, start: MIRROR_START, swaps: [false] });
  }
  return cells;
}

async function runCells(cells) {
  const tasks = [];
  for (const c of cells) for (let s = c.start; s < c.start + c.seeds; s++) for (const swap of c.swaps) tasks.push({ cell: c.id, seed: s, swap });
  const CHUNK = 4, chunks = [];
  for (let i = 0; i < tasks.length; i += CHUNK) chunks.push(tasks.slice(i, i + CHUNK));
  const results = {}; for (const c of cells) results[c.id] = [];
  const errors = [];
  await new Promise((resolve, reject) => {
    let next = 0, done = 0;
    const n = Math.min(WORKERS, chunks.length);
    if (!n) return resolve();
    const ws = [];
    for (let i = 0; i < n; i++) {
      const w = new Worker(__filename, { workerData: { cells } });
      ws.push(w);
      w.on('message', (msg) => {
        if (msg.type === 'done') {
          for (const o of msg.out) { if (o.error) errors.push(o); else results[o.cell].push(Object.assign({ seed: o.seed, swap: o.swap }, o.r)); }
          if (++done === chunks.length) { ws.forEach(x => x.terminate()); resolve(); return; }
        }
        if (next < chunks.length) w.postMessage({ type: 'task', tasks: chunks[next++] });
      });
      w.on('error', reject);
    }
  });
  for (const k of Object.keys(results)) results[k].sort((p, q) => (p.seed - q.seed) || (p.swap - q.swap));
  return { results, errors };
}

const mean = (xs) => { const a = xs.filter(x => x != null && Number.isFinite(x)); return a.length ? a.reduce((p, q) => p + q, 0) / a.length : null; };
const pct = (rs, f) => rs.length ? 100 * rs.filter(f).length / rs.length : null;
const f1 = (x) => (x == null ? '—' : (Math.round(x * 10) / 10).toFixed(1));

function summarize(c, rs) {
  const n = rs.length;
  const win = rs.filter(r => r.vpT > r.vpO).length, draw = rs.filter(r => r.vpT === r.vpO).length;
  const w = lib.wilson(win + draw / 2, n);
  const maps = {};
  for (const r of rs) { const k = r.map + '/' + r.role; maps[k] = (maps[k] || 0) + 1; }
  const forms = {};
  for (const r of rs) { const k = r.form + ' vs ' + r.formO; forms[k] = (forms[k] || 0) + 1; }
  const pm = rs.filter(r => r.pm);
  return {
    id: c.id, setup: c.setup, text: c.text, opp: c.o, n,
    vpScore: n ? 100 * (win + draw / 2) / n : null, vpLow: w.low, vpHigh: w.high,
    ptsScore: n ? 100 * (rs.filter(r => r.ptsT > r.ptsO).length + rs.filter(r => r.ptsT === r.ptsO).length / 2) / n : null,
    a0max: mean(rs.map(r => r.d0 && r.d0.maxD)), a0det: pct(rs, r => r.d0 && r.d0.detached),
    a1max: mean(rs.map(r => r.d1 && r.d1.maxD)), a1det: pct(rs, r => r.d1 && r.d1.detached), a1out: mean(rs.map(r => r.d1 && r.d1.outsidePct)),
    pmTurn: mean(pm.map(r => r.pm.turn)), pmUnits: mean(pm.map(r => r.pm.units)), pmPts: mean(pm.map(r => r.pm.pts)), pmN: pm.length,
    pmEndUnits: mean(rs.filter(r => r.pmEnd).map(r => r.pmEnd.units)), pmEndPts: mean(rs.filter(r => r.pmEnd).map(r => r.pmEnd.pts)),
    pm50Lag: mean(pm.filter(r => r.pm50 != null).map(r => r.pm50)), pm50Never: pct(pm, r => r.pm50 == null),
    d0max: mean(rs.map(r => r.d0o && r.d0o.maxD)), d0det: pct(rs, r => r.d0o && r.d0o.detached),
    d1max: mean(rs.map(r => r.d1o && r.d1o.maxD)), d1det: pct(rs, r => r.d1o && r.d1o.detached),
    turns: mean(rs.map(r => r.turns)), maps, forms,
  };
}

async function main() {
  const t0 = Date.now();
  lib.loadEngine();
  const cells = cellsList();
  const games = cells.reduce((n, c) => n + c.seeds * c.swaps.length, 0);
  console.log('E4d pystytysmittaus: ' + TYR + ' (hive, irtautuminen auto) vs ' + OPPS.join(', ') + ' · ' + SEEDS +
    ' siementä × 2 (' + SEED_START + '-) · peili ' + MIRROR + ' (' + MIRROR_START + '-) · ' + games + ' peliä, ' + WORKERS + ' työläistä\n');
  const { results, errors } = await runCells(cells);
  if (errors.length) console.log('KAATUI ' + errors.length + ' peliä, esim. ' + errors[0].cell + ' #' + errors[0].seed + ': ' + errors[0].error);
  const sums = cells.filter(c => c.setup !== 'peili').map(c => summarize(c, results[c.id]));
  const head = 'asetelma                      vastustaja            VP-%  [95 %]        pist-%  (a)max0 (a)max1 (a)>30cm1  (b)vuoro (b)yks-% (b)pist-% (b50)lv  (d)max1 (d)>30cm1  kartat';
  console.log(head);
  for (const s of sums) {
    console.log(s.text.padEnd(29) + ' ' + s.opp.padEnd(20) + f1(s.vpScore).padStart(6) + ('  [' + f1(s.vpLow) + '-' + f1(s.vpHigh) + ']').padEnd(14) +
      f1(s.ptsScore).padStart(6) + f1(s.a0max).padStart(8) + f1(s.a1max).padStart(8) + f1(s.a1det).padStart(10) +
      f1(s.pmTurn).padStart(10) + f1(s.pmUnits).padStart(9) + f1(s.pmPts).padStart(10) + f1(s.pm50Lag).padStart(9) + f1(s.d1max).padStart(9) + f1(s.d1det).padStart(10) +
      '  ' + Object.entries(s.maps).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
  }
  /* yhteenveto asetelmittain (neljän vastustajan keskiarvo) */
  console.log('\nKeskiarvo vastustajien yli:');
  const bySetup = {};
  for (const s of sums) (bySetup[s.setup] = bySetup[s.setup] || []).push(s);
  for (const [k, ss] of Object.entries(bySetup)) {
    console.log('  ' + ss[0].text.padEnd(29) + ' VP ' + f1(mean(ss.map(s => s.vpScore))) + ' % · (a) vuoro 1 >30 cm ' + f1(mean(ss.map(s => s.a1det))) +
      ' % · max ' + f1(mean(ss.map(s => s.a1max))) + ' cm · (b) ' + f1(mean(ss.map(s => s.pmUnits))) + ' % yksiköistä / ' + f1(mean(ss.map(s => s.pmPts))) +
      ' % pisteistä (vuoron lopussa ' + f1(mean(ss.map(s => s.pmEndUnits))) + ' / ' + f1(mean(ss.map(s => s.pmEndPts))) + ' %) · (b50) ' +
      f1(mean(ss.map(s => s.pm50Lag))) + ' liikevaihetta · (d) >30 cm ' + f1(mean(ss.map(s => s.d1det))) + ' %');
  }
  let mirror = null;
  const mc = cells.find(c => c.setup === 'peili');
  if (mc) {
    const rs = results[mc.id];
    const n = rs.length;
    const aWin = rs.filter(r => r.vpT > r.vpO).length, draw = rs.filter(r => r.vpT === r.vpO).length;
    const white = rs.map(r => ({ w: r.role === 'white' ? r.vpT - r.vpO : r.vpO - r.vpT }));
    const wWin = white.filter(x => x.w > 0).length;
    const wA = lib.wilson(aWin + draw / 2, n), wW = lib.wilson(wWin + draw / 2, n);
    mirror = { n, sideA: 100 * (aWin + draw / 2) / n, sideALow: wA.low, sideAHigh: wA.high, white: 100 * (wWin + draw / 2) / n, whiteLow: wW.low, whiteHigh: wW.high,
      maps: rs.reduce((m, r) => { m[r.map] = (m[r.map] || 0) + 1; return m; }, {}), d1det: pct(rs, r => r.d1 && r.d1.detached) };
    console.log('\n(e) Peili ' + TYR + ' vs ' + TYR + ' (' + mc.text + ', hive): puoli A ' + f1(mirror.sideA) + ' % [' + f1(wA.low) + '-' + f1(wA.high) + '] · valkoinen ' +
      f1(mirror.white) + ' % [' + f1(wW.low) + '-' + f1(wW.high) + '] · ' + n + ' peliä · kartat ' + JSON.stringify(mirror.maps));
  }
  if (JSON_OUT) fs.writeFileSync(JSON_OUT, JSON.stringify({ tyr: TYR, opps: OPPS, seeds: SEEDS, seedStart: SEED_START, sums, mirror, errors: errors.length }, null, 1));
  console.log('\n(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
  process.exit(errors.length ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(2); });
