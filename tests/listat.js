'use strict';

/**
 * Listatyökalujen testi: tools/fleet_lib.js, tools/import_fleet.js, tools/gen_fleet.js
 * ja tutkimus/listat/own_lists.js.
 *
 *   node tests/listat.js [--n N] [--pelit P]
 *
 *   --n      satunnaislistoja per own faktio (oletus 2; arkkityypit kiertävät)
 *   --pelit  moottoripelejä per faktio (oletus 2; lopputarkistus ajettiin --pelit 5)
 *
 * Tarkistaa:
 *   1. determinismi: sama siemen -> identtinen määrittely; mulberry32 = js/rules.js makeRng
 *   2. laillisuus: N satunnaista listaa per faktio (10) läpäisee fleet builderin validaattorin
 *      uudelleen ajettuna (resolveFleet + yksikköissuet + manualChecks), pisteet <= raja
 *   3. muunnos: jokainen lista kulkee import_fleet:n läpi; profiilien pistesumma = builder,
 *      laivueet ovat escortteja ja indeksit kelvollisia, 1 escort-rivi = 1 laivue
 *   4. pariteetti: own listat = odotetut pisteet, ja jokainen ero nykyiseen
 *      js/builds.generated.js:ään on selitetty (own_lists.KNOWN); profiilien lisäksi
 *      laivuejako, re-rollit ja lippulaiva (P4)
 *   5. laiton lista -> virhe joka nimeää säännön (ja sivun kun se on tiedossa)
 *   6. builds-tiedosto: lataus ennen rules.js:ää ja sen jälkeen antaa saman sisällön;
 *      avaintörmäys toisen tiedoston kanssa on virhe
 *   7. moottori: worktreen moottori + builds-tiedostot; P peliä per faktio kampanja-
 *      ajurin polulla (resolveExperiment + playGame, laivueet ja re-rollit mukana)
 *      kaatumatta, ja sama siemen = sama pelisormenjälki
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const lib = require('../tools/lib');
const FL = require('../tools/fleet_lib');
const IF = require('../tools/import_fleet');
const GEN = require('../tools/gen_fleet');
const JL = require('../tutkimus/listat/own_lists');

const argv = process.argv.slice(2);
const argN = (name, d) => { const i = argv.indexOf('--' + name); return i >= 0 ? Number(argv[i + 1]) : d; };
const N = argN('n', 2);
const GAMES = argN('pelit', 2);

let fails = 0, checks = 0;
function ok(cond, msg, detail) {
  checks++;
  if (cond) { console.log('  ok    ' + msg); return; }
  fails++;
  console.log('  VIRHE ' + msg + (detail ? '\n        ' + String(detail).split('\n').join('\n        ') : ''));
}
const t0 = Date.now();
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bfg-listat-'));

/* ------------------------------------------------------------ 1. determinismi */
console.log('1. determinismi');
{
  const sb = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(lib.ROOT, 'js', 'rules.js'), 'utf8').split('class Dice')[0] + '\nwindow.makeRng = makeRng;', sb);
  const a = sb.window.makeRng(12345), b = GEN.makeRng(12345);
  let same = true;
  for (let i = 0; i < 1000; i++) if (a() !== b()) { same = false; break; }
  ok(same, 'gen_fleet.makeRng tuottaa saman virran kuin js/rules.js makeRng (1000 lukua)');
  for (const [ln, arch, seed] of [['Tyranids — Hive Fleet', 'carrier', 5], ['Space Marines — Crusade', 'torpedo', 9], ['Orks — Waaagh!', 'mix', 3]]) {
    const g1 = GEN.generate(ln, 1200, seed, { archetype: arch });
    const g2 = GEN.generate(ln, 1200, seed, { archetype: arch });
    ok(g1.ok && g2.ok && JSON.stringify(g1.def) === JSON.stringify(g2.def),
      ln + ' ' + arch + ' s' + seed + ': sama siemen -> sama lista (' + (g1.points) + ' p)');
  }
  const sigs = new Set();
  for (let s = 1; s <= 4; s++) sigs.add(JSON.stringify(GEN.generate('Imperial Navy — Bastion Fleets', 1200, s).def.units));
  ok(sigs.size >= 3, 'eri siemenet tuottavat eri listoja (Bastion, 4 siementä -> ' + sigs.size + ' eri)');
}

/* ---------------------------------------------- 2.–3. laillisuus ja muunnos */
console.log('\n2.–3. satunnaislistat: laillisuus ja muunnos (' + N + ' per faktio)');
const ARCHS = Object.keys(GEN.ARCHETYPES);
const generated = [];
Object.entries(FL.OWN_LISTS).forEach(([faction, ln], fi) => {
  let legal = 0, conv = 0, under = 0, total = 0;
  const problems = [];
  for (let k = 0; k < N; k++) {
    const arch = ARCHS[(fi + k) % ARCHS.length];
    const seed = 100 + 7 * fi + k;
    const g = GEN.generate(ln, 1200, seed, { archetype: arch });
    total++;
    if (!g.ok) { problems.push('s' + seed + ' ' + arch + ': ei listaa (' + g.log.slice(-1)[0] + ')'); continue; }
    /* riippumaton uudelleentarkistus kanonisista intenteistä */
    const L = FL.list(g.def.list);
    const v = FL.verdict(L, g.def.limit, FL.clone(g.def.units));
    if (v.ok) legal++; else problems.push('s' + seed + ' ' + arch + ' LAITON:\n' + FL.explain(L, v));
    if (v.points <= 1200) under++; else problems.push('s' + seed + ': ' + v.points + ' > 1200');
    try {
      const r = FL.buildFleet(g.def, {});
      const ships = r.roster.ships;
      const sum = ships.reduce((n, k) => n + r.profiles[k].points, 0);
      const seen = new Set();
      let sqOk = true;
      for (const sq of r.roster.squads) for (const i of sq) {
        if (!(i >= 0 && i < ships.length) || seen.has(i) || r.profiles[ships[i]].type !== 'Escort') sqOk = false;
        seen.add(i);
      }
      const escortUnits = r.verdict.F.units.filter(U => U && U.kind === 'ship' && U.squadron).length;
      if (sum === v.points && sqOk && r.roster.squads.length === escortUnits && r.faction === faction) { conv++; generated.push(r); }
      else problems.push('s' + seed + ': muunnos ' + sum + ' p vs ' + v.points + ', laivueet ' + (sqOk ? 'ok' : 'VIRHE') + ' ' + r.roster.squads.length + '/' + escortUnits + ', faktio ' + r.faction);
    } catch (e) { problems.push('s' + seed + ' muunnos kaatui: ' + e.message); }
  }
  ok(legal === total && under === total && conv === total,
    faction.padEnd(13) + ' ' + legal + '/' + total + ' laillista, ' + conv + '/' + total + ' muunnettu  [' + ln + ']',
    problems.join('\n'));
});

/* ----------------------------------------------------------- 4. pariteetti */
console.log('\n4. own listat ja pariteetti');
const jl = IF.importFleets(JL.FLEETS, { file: 'tutkimus/listat/own_lists.builds.js' }).results;
for (const r of jl) {
  const def = JL.FLEETS.find(f => f.id === r.id);
  ok(r.points === def.expect && r.verdict.ok, r.id + ' laillinen, ' + r.points + ' p (odotettu ' + def.expect + ')');
}
const rep = JL.parity(jl);
const un = rep.flatMap(f => f.unexplained.map(u => f.fleet + ': ' + u));
ok(un.length === 0, 'kaikki erot js/builds.generated.js:ään on selitetty (' +
  rep.reduce((n, f) => n + f.rows.filter(x => x.diffs.length).length, 0) + ' eroriviä, ' + JL.KNOWN.length + ' tunnettua selitystä)', un.join('\n'));
const usedKnown = new Set(rep.flatMap(f => f.rows.flatMap(x => x.diffs.map(d => d.known)).concat(f.fleetDiffs.map(d => d.known))).filter(Boolean));
ok(JL.KNOWN.every(k => usedKnown.has(k)), 'jokainen KNOWN-selitys vastaa todellista eroa (ei vanhentuneita)',
  JL.KNOWN.filter(k => !usedKnown.has(k)).map(k => k.fleet + ' ' + k.field + ' s.' + k.page).join('\n'));
{
  /* E4d (8.10.2026): escort dronet 11 + 1 + 1 — yhden dronen laivue on laillinen
     (laivue 1-12, Fleets s. 431) ja pystytyksen täyte (RB s. 143). */
  const bt = jl.find(r => r.id === 'fb_opp_tyranids');
  ok(JSON.stringify(bt.roster.squads.map(s => s.length)) === '[8,11,1,1,2]', 'opp laivueet 8 Vanguard, 11 + 1 + 1 dronea, 2 Krakenia');
  const jt = jl.find(r => r.id === 'fb_own_tyranids');
  ok(JSON.stringify(jt.roster.squads.map(s => s.length)) === '[4,1,1,6,4,6]', 'own laivueet pyro 4 + 1 + 1, bio-plasma 6, Krakenit 4, Vanguardit 6',
    JSON.stringify(jt.roster.squads.map(s => s.length)));
  const el = jl.find(r => r.id === 'fb_own_eldar');
  ok(JSON.stringify(el.roster.squads.map(s => s.length)) === '[4,4,5]', 'Eldar-sekalaivueet 2 Nightshade + 2 Hellebore (x2) ja 5 Aconitea');
  const ch = jl.find(r => r.id === 'fb_own_chaos');
  const desp = ch.profiles[ch.roster.ships[0]];
  ok(desp.points === 520 && desp.ldAdd === 2 && desp.ldAddCap === 10 && desp.cmd.rerolls === 1 && desp.boardingValueMultiplier === 2 && !!desp.commander,
    'Chaos Warmaster Despoilerilla: 400 + 100 + 20 p, Ld +2 max 10, 1 re-roll, Mark of Khorne boarding x2');
  const nec = jl.find(r => r.id === 'fb_own_necrons');
  const cairn = nec.profiles[nec.roster.ships[0]];
  ok(cairn.ldFixed === 10 && cairn.sepulchre === 20 && nec.roster.rerolls === 1, 'Necron: Sepulchre -> Ld 10 + 20 cm, laivaston 1 re-roll (s. 404)');
  const ork = jl.find(r => r.id === 'fb_own_orks');
  const deth = ork.profiles[ork.roster.ships[0]];
  ok(deth.shields === 3 && deth.turrets === 5 && deth.points === 400 && ork.roster.rerolls === 3,
    'Ork Warlord Dethdealalla: Extra Power Fields kilvet 3, Dakka Dakka turretit 5, 400 p, 3 re-rollia');
  /* P4 (tarkastus): capital-laivueet squad-tageilla kuten rosterissa, ja pariteetti
     vertaa laivastotason moottorikentät (laivuejako, re-rollit, lippulaiva). */
  const sqOf = (id) => JSON.stringify(jl.find(r => r.id === id).roster.squads);
  ok(sqOf('fb_own_spacemarines') === '[[0,4,5],[1,2,3]]' && sqOf('fb_own_admech') === '[[0,1,2],[3,4],[5,6,7,8,9],[10,11,12]]',
    'SM- ja AdMech-capital-laivueet kuten rosterissa (R6 2)', sqOf('fb_own_spacemarines') + ' ' + sqOf('fb_own_admech'));
  const mut = jl.map(r => Object.assign({}, r, { roster: Object.assign({}, r.roster) }));
  mut.find(r => r.id === 'fb_own_spacemarines').roster.squads = [];
  mut.find(r => r.id === 'fb_own_tau').roster.rerolls = 3;
  const cmdKey = mut.find(r => r.id === 'fb_own_orks').roster.ships[0];
  const orkM = mut.find(r => r.id === 'fb_own_orks');
  orkM.profiles = Object.assign({}, orkM.profiles, { [cmdKey]: Object.assign({}, orkM.profiles[cmdKey], { commander: undefined }) });
  const flagged = JL.parity(mut).flatMap(f => f.unexplained.map(u => f.fleet + ': ' + u));
  ok(['fb_own_spacemarines: squads', 'fb_own_tau: rerolls', 'fb_own_orks: flagship'].every(p => flagged.some(u => u.startsWith(p))),
    'pariteetti näkee laivuejaon, re-rollien ja lippulaivan erot (P4)', flagged.join('\n'));
}

/* ------------------------------------------------------- 5. laittomat listat */
console.log('\n5. laittomat listat');
const expectErr = (def, re, msg) => {
  let err = null;
  try { FL.buildFleet(def, {}); } catch (e) { err = e; }
  ok(!!err && re.test(err.message), msg, err ? err.message : 'ei virhettä');
};
expectErr({ id: 'x_chaos', list: 'Chaos — Khorne', units: [
  { row: '^Chaos Warmaster', ups: ['The Mark of Khorne'] }, { row: '^Despoiler', ups: ['^Chosen Terminators \\(battleship'] },
  { row: '^Hecate' }, { row: '^Carnage' }, { row: '^Murder' }, { row: '^Idolator', n: 2 }] },
  /upgrade\.ineligible[\s\S]*Chosen Terminators/, 'own Chaos + Chosen Terminators ilman CSM-miehistöä -> upgrade.ineligible');
expectErr({ id: 'x_tyr', list: 'Tyranids — Hive Fleet', units: [
  { row: '^Hive ship', opts: ['^Prow — Pyro'] }, { row: '^Escort drone', n: 13, opts: ['Weapon — Pyro'] }] },
  /EI OLE LAILLINEN/, 'Tyranid-laivue 13 dronea (laivue 1–12, s. 431) -> virhe');
expectErr({ id: 'x_sm', list: 'Space Marines — Crusade', limit: 500, units: [
  { row: '^Strike cruisers', opts: ['torpedo tubes'] }, { row: '^Strike cruisers', opts: ['torpedo tubes'] }, { row: '^Strike cruisers' }] },
  /Fleets s\. 105/, 'SM: 2 torpedo-Strike Cruiseria + 1 perus -> manualChecks s. 105');
expectErr({ id: 'x_tyr2', list: 'Tyranids — Hive Fleet', limit: 500, units: [
  { row: '^Hive ship', opts: ['^Prow — Pyro'] }, { row: '^Escort drone', n: 6 }] },
  /ei asetta[\s\S]*s\. 430/, 'aseeton escort drone -> manualChecks s. 430–431');
expectErr({ id: 'x_over', list: 'Necrons — Harvest Fleet', limit: 1000, units: [{ row: '^Cairn' }, { row: '^Scythe' }, { row: '^Scythe' }] },
  /Points limit/, 'pisteraja ylittyy -> builderin Points limit -tarkistus');

/* --------------------------------------------------------- 6. builds-tiedosto */
console.log('\n6. builds-tiedoston lataus');
const genFile = path.join(TMP, 'gen.builds.js');
IF.writeBuilds(genFile, generated, null);
const jlFile = path.join(TMP, 'own_lists.builds.js');
IF.writeBuilds(jlFile, jl, null);
{
  const ctxOf = () => { const c = {}; c.window = c; c.console = console; return vm.createContext(c); };
  const run = (c, f) => vm.runInContext(fs.readFileSync(f, 'utf8'), c, { filename: path.basename(f) });
  const J = (f) => path.join(lib.ROOT, 'js', f);
  const pre = ctxOf();
  run(pre, J('profiles.generated.js')); run(pre, J('builds.generated.js')); run(pre, jlFile); run(pre, J('rules.js'));
  const post = ctxOf();
  run(post, J('profiles.generated.js')); run(post, J('builds.generated.js')); run(post, J('rules.js')); run(post, jlFile);
  const snap = c => JSON.stringify({ r: Object.keys(c.BFG.ROSTERS).sort().map(k => [k, c.BFG.ROSTERS[k].ships]),
    p: Object.keys(c.BFG.PROFILES).filter(k => /^fb_/.test(k)).sort().map(k => [k, c.BFG.PROFILES[k].points, c.BFG.PROFILES[k].weapons.length]) });
  ok(snap(pre) === snap(post) && pre.BFG.ROSTERS.fb_own_chaos, 'lataus ennen ja jälkeen rules.js:n -> samat ROSTERS ja PROFILES');
  ok(pre.BFG.ROSTERS.own_chaos && pre.BFG.ROSTERS.fb_own_chaos, 'vanhat rosterit säilyvät lisätiedoston rinnalla');
  run(post, jlFile);
  ok(true, 'saman tiedoston uudelleenlataus ei heitä');
  const other = path.join(TMP, 'toinen.builds.js');
  fs.writeFileSync(other, fs.readFileSync(jlFile, 'utf8').replace(/var FILE = [^;]+;/, 'var FILE = "toinen.builds.js";'), 'utf8');
  let threw = null;
  try { run(post, other); } catch (e) { threw = e; }
  ok(threw && /on jo ladattu toisesta tiedostosta/.test(threw.message), 'avaintörmäys toisen tiedoston kanssa heittää', threw && threw.message);
}

/* --------------------------------------------------------------- 7. moottori */
console.log('\n7. moottori: ' + GAMES + ' peliä per faktio kampanja-ajurin polulla');
{
  lib.loadEngine();
  vm.runInThisContext(fs.readFileSync(jlFile, 'utf8'), { filename: 'own_lists.builds.js' });
  vm.runInThisContext(fs.readFileSync(genFile, 'utf8'), { filename: 'gen.builds.js' });
  const K = require('../tools/kampanja');
  const W = require('../tools/kampanja_worker');
  const byFaction = {};
  for (const r of jl) (byFaction[r.faction] = byFaction[r.faction] || []).push(r.id);
  for (const r of generated) (byFaction[r.faction] = byFaction[r.faction] || []).push(r.id);
  const opponents = ['fb_opp_tyranids', 'fb_own_chaos'];
  for (const faction of Object.keys(FL.OWN_LISTS)) {
    const ids = byFaction[faction] || [];
    let played = 0, crashed = 0, unfinished = 0, firstErr = null, games = 0;
    const cells = [];
    for (let i = 0; i < GAMES; i++) {
      const a = ids[i % ids.length];
      const b = opponents[(i + (faction === 'tyranid' ? 1 : 0)) % opponents.length];
      cells.push({ id: 'c' + i, a: { roster: a }, b: { roster: b }, seeds: 1, seedStart: 1 + i });
    }
    let R;
    try { R = K.resolveExperiment({ name: 'listat_' + faction, cells }); }
    catch (e) { ok(false, faction + ': resolveExperiment', e.message); continue; }
    for (const c of R.cells) {
      const cell = Object.assign({}, c.config, { id: c.id });
      games++;
      try {
        const out = W.playGame(cell, cell.seedStart, games % 2 === 0);
        if (!out.g.result) unfinished++; else played++;
      } catch (e) { crashed++; if (!firstErr) firstErr = e; }
    }
    ok(crashed === 0 && unfinished === 0 && played === GAMES,
      faction.padEnd(13) + ' ' + played + '/' + GAMES + ' peliä (' + [...new Set(cells.map(c => c.a.roster))].join(', ') + ')',
      firstErr && (firstErr.stack || firstErr.message));
  }
  const cell = Object.assign({}, K.resolveExperiment({ name: 'det', cells: [{ id: 'd', a: { roster: 'fb_own_orks' }, b: { roster: 'fb_opp_tyranids' }, seeds: 1 }] }).cells[0].config, { id: 'd' });
  const f1 = lib.fingerprint(W.playGame(cell, 7, false).g), f2 = lib.fingerprint(W.playGame(cell, 7, false).g);
  ok(f1 === f2, 'sama siemen -> sama pelisormenjälki (fb_own_orks vs fb_opp_tyranids)');
  const side = K.resolveExperiment({ name: 'sq', cells: [{ id: 's', a: { roster: 'fb_own_eldar' }, b: { roster: 'fb_own_tau' }, seeds: 1 }] }).cells[0].config;
  ok(Array.isArray(side.a.squadrons) && side.a.squadrons.length === 3 && side.a.rerolls === 1 && side.b.rerolls === 2,
    'kampanja.resolveSide lukee rosterin squadrons ja rerolls (Eldar 3 laivuetta / 1 re-roll, Tau 2 re-rollia)');
}

fs.rmSync(TMP, { recursive: true, force: true });
console.log('\n' + (checks - fails) + '/' + checks + ' tarkistusta läpi (' + ((Date.now() - t0) / 1000).toFixed(1) + ' s)');
if (fails) process.exit(1);
