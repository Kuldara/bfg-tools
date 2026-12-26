'use strict';

/**
 * Arkkityyppilaivastojen (tutkimus/listat/arkkityypit.js) testi ja savuajo.
 *
 *   node tests/arkkityypit.js [--pelit N] [--vastustaja opp_tyranids[,fb_opp_tyranids]] [--kirjaa]
 *
 *   --pelit       pelejä per lista ja vastustaja (oletus 2; siemenet 1..N, joka toinen puolet vaihdettuna)
 *   --vastustaja  rosteri(t) joita vastaan pelataan, pilkulla erotettuna (oletus opp_tyranids,
 *                 js/builds.generated.js, ilman laivueita). fb_opp_tyranids = sama lista builderin
 *                 kautta laivueineen (8 Vanguard, 11 + 1 + 1 dronea, 2 Krakenia); ladataan
 *                 tutkimus/listat/own_lists.builds.js:stä automaattisesti.
 *   --kirjaa      kirjoittaa tuloksen tutkimus/listat/arkkityypit_savutesti.json:iin; aja sen jälkeen
 *                 node tutkimus/listat/arkkityypit.js, niin ARKKITYYPIT.md saa savutestiosion
 *
 * Tarkistaa:
 *   1. jokainen lista on laillinen fleet builderin validaattorin mukaan (tools/fleet_lib.js
 *      buildFleet heittää laittomasta), 1160 <= pisteet <= 1200, id muotoa ark_<faktio>_<tikas>_<taso>
 *   2. tikkaan sisällä (tikas + faktio) sama komentaja ja sama re-roll-määrä
 *   3. arkkityypit.builds.js ja arkkityypit_tunnusluvut.json ovat ajan tasalla määrittelyjen kanssa
 *   4. muunnoksen aseaukot: yhdeltäkään profiililta ei puutu asetta (approksimaatio [ase]),
 *      jokaisella aluksella on vähintään yksi ase; muut approksimaatiot raportoidaan
 *   5. moottori: N peliä per lista vastustajaa vastaan Fleet Engagementissa (kampanja-ajurin polku:
 *      resolveExperiment + playGame, laivueet ja re-rollit mukana) kaatumatta ja päättyen;
 *      moottorin pelinaikaiset approksimaatiot (g.result.approximations) kootaan
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const lib = require('../tools/lib');
const A = require('../tutkimus/listat/arkkityypit');

const argv = process.argv.slice(2);
const arg = (name, d) => { const i = argv.indexOf('--' + name); return i >= 0 ? argv[i + 1] : d; };
const GAMES = Number(arg('pelit', 2));
const OPP = arg('vastustaja', 'opp_tyranids');
const WRITE = argv.includes('--kirjaa');

let fails = 0, checks = 0;
function ok(cond, msg, detail) {
  checks++;
  if (cond) { console.log('  ok    ' + msg); return; }
  fails++;
  console.log('  VIRHE ' + msg + (detail ? '\n        ' + String(detail).split('\n').join('\n        ') : ''));
}
const t0 = Date.now();
const DIR = path.join(lib.ROOT, 'tutkimus', 'listat');

/* ------------------------------------------------------------ 1. laillisuus */
console.log('1. laillisuus ja pisteet (' + A.FLEETS.length + ' listaa)');
let built;
try { built = A.buildAll(); } catch (e) { ok(false, 'kaikki listat rakentuvat ja ovat laillisia', e.message); process.exit(1); }
const { results, buildsText, data } = built;
{
  const bad = [];
  for (const r of results) {
    if (!r.verdict.ok) bad.push(r.id + ' laiton');
    if (r.points > 1200 || r.points < 1160) bad.push(r.id + ' ' + r.points + ' p');
    if (!/^ark_(in|chaos|ork|eldar|tau|sm)_[a-z]+_[A-Za-z0-9_]+$/.test(r.id)) bad.push(r.id + ' id-muoto');
  }
  ok(results.length === A.FLEETS.length && !bad.length,
    results.length + ' listaa laillisia (resolveFleet + yksikköissuet + manualChecks), 1160–1200 p', bad.join('\n'));
  const ids = A.FLEETS.map(f => f.id);
  ok(new Set(ids).size === ids.length, 'id:t uniikkeja');
  const ladders = new Set(Object.keys(A.LADDERS));
  ok(A.FLEETS.every(f => ladders.has(f.ladder) && (f.also || []).every(x => ladders.has(x))), 'jokainen lista kuuluu tunnettuun tikkaaseen (C1–C8)');
}

/* ------------------------------------------------------------ 2. sama komentaja tikkaan sisällä */
console.log('\n2. komentaja ja re-rollit tikkaan sisällä');
{
  const groups = {};
  for (const [id, f] of Object.entries(data.fleets)) {
    const k = f.ladder + ' ' + f.faction;
    (groups[k] = groups[k] || []).push({ id, cmd: f.composition.split(' · ')[0], rr: f.metrics.rerolls, ld: f.metrics.commanderLd });
  }
  for (const [k, arr] of Object.entries(groups)) {
    const sig = new Set(arr.map(x => x.cmd + ' | rr ' + x.rr + ' | Ld ' + x.ld));
    ok(sig.size === 1, k + ': ' + [...sig][0] + ' (' + arr.length + ' listaa)', [...sig].join('\n'));
  }
}

/* ------------------------------------------------------------ 3. tiedostot ajan tasalla */
console.log('\n3. generoidut tiedostot ajan tasalla');
{
  const bf = path.join(DIR, 'arkkityypit.builds.js');
  const jf = path.join(DIR, 'arkkityypit_tunnusluvut.json');
  ok(fs.existsSync(bf) && fs.readFileSync(bf, 'utf8') === buildsText,
    'arkkityypit.builds.js = määrittelyistä generoitu (node tutkimus/listat/arkkityypit.js)');
  ok(fs.existsSync(jf) && fs.readFileSync(jf, 'utf8') === JSON.stringify(data, null, 1) + '\n',
    'arkkityypit_tunnusluvut.json = mitatut tunnusluvut');
}

/* ------------------------------------------------------------ 4. aseaukot ja approksimaatiot */
console.log('\n4. muunnoksen aseaukot');
const conversion = {};
{
  const gaps = [], noWeapons = [];
  for (const r of results) {
    for (const a of r.report.approx) {
      if (a.kind === 'ase' || a.kind === 'ase-pehmeä') gaps.push(r.id + ': ' + a.unit + ': ' + a.text);
      const k = '[' + a.kind + '] ' + a.text.replace(/\(\d+ laivaston\)/, '(N laivaston)');
      (conversion[k] = conversion[k] || new Set()).add(r.id);
    }
    for (const k of new Set(r.roster.ships)) if (!(r.profiles[k].weapons || []).length) noWeapons.push(r.id + ': ' + r.profiles[k].name);
  }
  ok(!gaps.length, 'ei tunnistamattomia tai pudotettuja aseita (gravitic launcherit ym. vältetty)', gaps.join('\n'));
  ok(!noWeapons.length, 'jokaisella aluksella vähintään yksi ase', noWeapons.join('\n'));
  for (const [k, ids] of Object.entries(conversion)) console.log('        ' + k + '  (' + ids.size + ' listaa)');
}

/* ------------------------------------------------------------ 5. moottori */
const OPPS = String(OPP).split(',').map(s => s.trim()).filter(Boolean);
console.log('\n5. moottori: ' + GAMES + ' peliä per lista vastaan ' + OPPS.join(' ja ') + ' (Fleet Engagement)');
const smoke = {
  opponents: OPPS, scenario: 'fleetengagement', gamesPerList: GAMES, lists: results.length,
  games: 0, crashes: 0, unfinished: 0, turnLimit: 0, perOpponent: {}, engineApprox: {}, problems: [], perList: {},
};
{
  lib.loadEngine();
  /* fb_*-vastustajat (laivueelliset builder-rosterit) ovat own_lists.builds.js:ssä */
  if (OPPS.some(o => /^fb_/.test(o))) {
    vm.runInThisContext(fs.readFileSync(path.join(DIR, 'own_lists.builds.js'), 'utf8'), { filename: 'own_lists.builds.js' });
  }
  vm.runInThisContext(buildsText, { filename: 'arkkityypit.builds.js' });
  const K = require('../tools/kampanja');
  const W = require('../tools/kampanja_worker');
  for (const o of OPPS) if (!global.BFG.ROSTERS[o]) { ok(false, 'vastustaja ' + o + ' löytyy'); process.exit(1); }
  let firstErr = null;
  for (const opp of OPPS) {
    const po = smoke.perOpponent[opp] = { games: 0, crashes: 0, unfinished: 0, turnLimit: 0,
      squadrons: (global.BFG.ROSTERS[opp].squadrons || []).length };
    for (const r of results) {
      const cells = [];
      for (let i = 0; i < GAMES; i++) cells.push({ id: 'g' + i, a: { roster: r.id }, b: { roster: opp }, seeds: 1, seedStart: 1 + i });
      const row = smoke.perList[r.id] || (smoke.perList[r.id] = {});
      const cellRow = row[opp] = { played: 0, crashed: 0, unfinished: 0, turns: [], vp: [] };
      let R;
      try { R = K.resolveExperiment({ name: 'ark_' + r.id, cells }); }
      catch (e) {
        cellRow.crashed = GAMES; smoke.crashes += GAMES; po.crashes += GAMES; smoke.games += GAMES; po.games += GAMES;
        smoke.problems.push(r.id + ' vs ' + opp + ': resolveExperiment kaatui: ' + e.message);
        continue;
      }
      R.cells.forEach((c, i) => {
        const cell = Object.assign({}, c.config, { id: c.id });
        smoke.games++; po.games++;
        try {
          const out = W.playGame(cell, cell.seedStart, i % 2 === 1);
          const res = out.g.result;
          if (!res) { cellRow.unfinished++; smoke.unfinished++; po.unfinished++; return; }
          cellRow.played++;
          const aSide = i % 2 === 1 ? 'B' : 'A';
          cellRow.turns.push(res.turns);
          cellRow.vp.push([res[aSide], res[aSide === 'A' ? 'B' : 'A']]);
          for (const [k, v] of Object.entries(res.approximations || {})) {
            if (k === 'turn_limit_hit') { smoke.turnLimit++; po.turnLimit++; continue; }
            const e = smoke.engineApprox[k] || (smoke.engineApprox[k] = { games: 0, lists: [], opponents: [], why: v.why });
            e.games++;
            if (!e.lists.includes(r.id)) e.lists.push(r.id);
            if (!e.opponents.includes(opp)) e.opponents.push(opp);
          }
        } catch (e) {
          cellRow.crashed++; smoke.crashes++; po.crashes++;
          smoke.problems.push(r.id + ' vs ' + opp + ' peli ' + i + ' kaatui: ' + e.message);
          if (!firstErr) firstErr = e;
        }
      });
    }
    ok(po.crashes === 0 && po.unfinished === 0 && po.games === results.length * GAMES,
      opp + ' (' + po.squadrons + ' laivuetta): ' + po.games + ' peliä, kaatumisia ' + po.crashes + ', keskeneräisiä ' + po.unfinished +
      ' (vuororaja täyttyi ' + po.turnLimit + ' pelissä)', firstErr && (firstErr.stack || firstErr.message));
  }
  for (const [k, v] of Object.entries(smoke.engineApprox)) {
    console.log('        moottori ' + k + ': ' + v.games + ' peliä, ' + v.lists.length + ' listaa, vastustaja ' + v.opponents.join('/') + ' — ' + v.why);
  }
}

if (WRITE) {
  const f = path.join(DIR, 'arkkityypit_savutesti.json');
  const out = Object.assign({}, smoke);
  out.engineApprox = Object.fromEntries(Object.entries(smoke.engineApprox).sort());
  fs.writeFileSync(f, JSON.stringify(out, null, 1) + '\n', 'utf8');
  console.log('\nkirjoitettu ' + path.relative(lib.ROOT, f).split(path.sep).join('/'));
}

console.log('\n' + (checks - fails) + '/' + checks + ' tarkistusta läpi (' + ((Date.now() - t0) / 1000).toFixed(1) + ' s)');
if (fails) process.exit(1);
