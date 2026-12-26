'use strict';

/**
 * Uusinnan kirjanmerkit ja yhteenveto komentoriviltä.
 *
 *   node tools/uusinta.js <spec.json>
 *   node tools/uusinta.js <rosterA> <rosterB> <seed> [--skenaario=fleetengagement]
 *       -> JSON { spec, bookmarks, summary, beats, recordMs, bytes }
 *
 *   node tools/uusinta.js --etsi kind=cap --a own_chaos --b opp_tyranids --seeds 1-40
 *       [--skenaario=fleetengagement] [--min=1]
 *       -> JSON-lista siemenistä joissa haluttu kirjanmerkkilaji esiintyy
 *          (raporttiin poimitaan havainnollisia matseja)
 *
 * spec.json = { id, title, seed, opts, rosters? } kuten raportti/tallennin.js
 * odottaa. Oletusskenaario rosterimuodossa on Fleet Engagement.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, loadEngine } = require('./lib');

loadEngine();
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'raportti', 'tallennin.js'), 'utf8'), { filename: 'tallennin.js' });
const T = global.BFGTallennin;

/* Lippujen jäsennys: sekä --avain=arvo että --avain arvo, ja --etsi kind=cap. */
function parseArgs(argv) {
  const flags = {}, pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const m = a.match(/^--([\w-]+)(?:=(.*))?$/);
    if (!m) { pos.push(a); continue; }
    if (m[2] !== undefined) { flags[m[1]] = m[2]; continue; }
    const nxt = argv[i + 1];
    if (nxt !== undefined && !nxt.startsWith('--')) { flags[m[1]] = nxt; i++; }
    else flags[m[1]] = true;
  }
  return { flags, pos };
}

function parseSeeds(s) {
  const out = [];
  for (const part of String(s || '1-20').split(',')) {
    const m = part.trim().match(/^(\d+)(?:-(\d+))?$/);
    if (!m) throw new Error('virheellinen --seeds: ' + s);
    const a = +m[1], b = m[2] ? +m[2] : a;
    for (let x = a; x <= b; x++) out.push(x);
  }
  return out;
}

function rosterSpec(a, b, seed, scenario) {
  return {
    id: a + '-vs-' + b + '-' + seed,
    title: a + ' vs ' + b + ' · siemen ' + seed,
    seed: Number(seed),
    rosters: { A: a, B: b },
    opts: { scenarioType: scenario || 'fleetengagement' }
  };
}

function runOne(spec) {
  const rec = T.recordSync(spec);
  return {
    spec: rec.spec,
    beats: rec.beats,
    recordMs: rec.recordMs,
    bytes: rec.bytes,
    summary: rec.summary(),
    bookmarks: rec.bookmarks()
  };
}

function usage() {
  console.error('Käyttö:\n' +
    '  node tools/uusinta.js <spec.json>\n' +
    '  node tools/uusinta.js <rosterA> <rosterB> <seed> [--skenaario=fleetengagement]\n' +
    '  node tools/uusinta.js --etsi kind=cap --a own_chaos --b opp_tyranids --seeds 1-40 [--min=1]\n' +
    'Kirjanmerkkilajit: ' + Array.from(new Set(T.DETECTORS.map(d => d.kind))).join(', '));
  process.exit(2);
}

function main() {
  const { flags, pos } = parseArgs(process.argv.slice(2));
  if (flags.etsi !== undefined) {
    // --etsi kind=cap  tai  --etsi=kind=cap  tai  --etsi cap
    let want = flags.etsi === true ? (flags.kind || '') : String(flags.etsi);
    want = want.replace(/^kind=/, '');
    if (!want) usage();
    if (!T.DETECTORS.some(d => d.kind === want)) throw new Error('tuntematon kirjanmerkkilaji: ' + want);
    const a = flags.a || pos[0], b = flags.b || pos[1];
    if (!a || !b) usage();
    const min = Math.max(1, Number(flags.min || 1));
    const hits = [];
    let n = 0;
    for (const seed of parseSeeds(flags.seeds)) {
      const rec = T.recordSync(rosterSpec(a, b, seed, flags.skenaario));
      n++;
      const bm = rec.bookmarks().filter(x => x.kind === want);
      if (bm.length < min) continue;
      const s = rec.summary();
      hits.push({
        seed, count: bm.length, firstBeat: bm[0].beat, firstTurn: bm[0].turn,
        winner: s.winner, destroyedPoints: s.destroyedPoints, turns: s.turns, beats: rec.beats,
        labels: bm.slice(0, 8).map(x => 'V' + x.turn + ' @' + x.beat + ' ' + x.label)
      });
    }
    hits.sort((x, y) => y.count - x.count || x.seed - y.seed);
    process.stdout.write(JSON.stringify({ kind: want, a, b, scenario: flags.skenaario || 'fleetengagement',
      searched: n, found: hits.length, hits }, null, 2) + '\n');
    return;
  }

  let spec;
  if (pos.length === 1) {
    spec = JSON.parse(fs.readFileSync(path.resolve(pos[0]), 'utf8'));
  } else if (pos.length >= 3) {
    spec = rosterSpec(pos[0], pos[1], pos[2], flags.skenaario);
  } else usage();
  process.stdout.write(JSON.stringify(runOne(spec), null, 2) + '\n');
}

try { main(); } catch (e) { console.error('VIRHE: ' + (e && e.message || e)); process.exit(1); }
