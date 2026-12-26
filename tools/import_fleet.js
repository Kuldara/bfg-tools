'use strict';

/**
 * Laivastomäärittelyt (fleet builderin rivit) -> laillisuustarkistetut
 * simulaattoriprofiilit omaan builds-tiedostoon.
 *
 *   node tools/import_fleet.js <määrittelyt.js|.json> [--out <tiedosto.builds.js>]
 *                              [--only id1,id2] [--report <raportti.json>] [--compact] [--quiet]
 *
 * Oletus-out: määrittelytiedoston viereen <nimi>.builds.js. EI koske
 * js/builds.generated.js:ään. --compact pudottaa näyttötekstit (special, pitkät
 * optiotekstit), joita moottori ei lue: ~70 % pienempi tiedosto isoille hakuajoille.
 *
 * ===================================================================== KÄYTTÖ
 * Määrittelytiedosto on JSON tai JS-moduuli: taulukko tai { fleets: [...] }.
 * Yksi laivasto:
 *   { id: 'arch_ork_ram',                   [A-Za-z0-9_]; profiiliavaimet <id>_<n>, roster <id>
 *     name: 'Orkit · rammausparvi',         näyttönimi (valinnainen)
 *     list: 'Orks — Waaagh!',               builderin lista (nimi, yksiselitteinen osa, tai
 *                                           faktioavain: imperial|spacemarines|admech|chaos|ork|
 *                                           eldar|darkeldar|necron|tau|tyranid = own lista)
 *     limit: 1200,
 *     units: [                              builderin rivit, ks. tools/fleet_lib.js alkukommentti:
 *       { row: '^Ork Warlord', ups: ['Extra Power Fields', '^Two extra re-rolls'], flagship: 'deth' },
 *       { row: '^Dethdeala', tag: 'deth', ups: ['^Dakka Dakka: \\+2 turrets'] },
 *       { row: '^Brute', n: 4 }, { row: '^Brute', n: 3 },        kaksi laivuetta
 *       { schemaVersion: 2, entry: {...}, ... }                  kanoninen intent (gen_fleet.js)
 *     ] }
 * Tiivis rivi: row (regex rivin nimeen), sec (regex osioon), n (runkoja), hull (pohjarungon
 * sivu, esim. Venerable '272'), opts (regex option tekstiin tai optio-id), optQty, ups (regex
 * päivitysriviin tai upgradeId), tag, squad, flagship, label, mods, note.
 *
 * TUOMIO: fleet builderin resolveFleet + yksikköissuet + fleet_lib.manualChecks (kirjan
 * "must"-lauseet joita builder ei valvo, sivuviitteineen). Laiton lista = virhe joka kertoo
 * säännön, arvon ja sivun; mitään ei korjata hiljaa.
 *
 * TULOS (BFG_BUILDS-muoto, kuten tools/import_builds.js):
 *   <id>_<n>[_<g>]   alusprofiili per ratkaistu alusrivi (komentajan lippulaivarunko omana
 *                    ryhmänään _1, _2 … jos rivillä on useita runkoja)
 *   __fleet_<id>     { roster: true, faction, points, ships: [avaimet laajennettuna],
 *                      squads / squadrons: [[indeksit ships-listaan], …]   1 escort-rivi = 1 laivue,
 *                                         capitalit ilman laivuetta; squad-tag yhdistää rivejä,
 *                      rerolls: luku (laivaston käytössä), rerollsSelf, imperatives,
 *                      notes: approksimaatiot, list, limit, source }
 *   Komentajan pisteet ovat lippulaivan pisteissä (Fleets s. 11: "the cost of any embarked
 *   commanders … are included in the Victory Points"), joten ships-listan pistesumma =
 *   builderin resolveFleet-summa. Lippulaivaan kirjoitetaan ldFixed (SET-komentaja),
 *   ldAdd/ldAddCap (ADD-komentaja), cmd {title, rerolls, scope} (R2 7.1) sekä tunnetut
 *   proosavaikutukset (fleet_lib.HANDLED, sivuviitteineen).
 *
 * ========================================================= KAMPANJA-AJURIIN
 * Tiedosto toimii sekä ennen että jälkeen rules.js:n ladattuna (ks. fleet_lib.buildsFileText).
 * Tällä hetkellä (main f31ac79) moottori lataa vain js/builds.generated.js:n. Integraatio,
 * jonka pääsilmukka tekee yhdistämisen yhteydessä:
 *
 * 1. tools/lib.js, loadEngine(): lataa lisätiedostot builds.generated.js:n JÄLKEEN ja
 *    rules.js:ää ENNEN. Korvaa silmukka (rivit 24-27) tällä:
 *
 *      const extra = (process.env.BFG_EXTRA_BUILDS || '').split(path.delimiter).filter(Boolean)
 *        .map(f => path.resolve(ROOT, f));
 *      for (const file of ['profiles.generated.js', 'builds.generated.js', ...extra, 'rules.js', 'engine.js', 'ai.js']) {
 *        const p = path.isAbsolute(file) ? file : path.join(ROOT, 'js', file);
 *        if (!fs.existsSync(p)) { if (extra.includes(file)) throw new Error('BFG_EXTRA_BUILDS: ' + p + ' puuttuu'); continue; }
 *        vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: path.basename(p) });
 *      }
 *
 *    (path.delimiter = ';' Windowsissa, ':' muualla.) Ilman muuttujaa käytös on ennallaan.
 *
 * 2. tools/kampanja_worker.js: EI muutosta. worker_threads perii process.env:n luontihetkellä,
 *    ja jokainen työläinen kutsuu lib.loadEngine():a (rivi 52), joten sama muuttuja lataa
 *    tiedostot myös työläisissä. Roster löytyy kokeen "roster"-avaimella (BFG.ROSTERS[<id>]),
 *    ja resolveSide (kampanja.js 210-215) lukee siitä jo squadrons/rerolls/doctrine.
 *
 * 3. tools/kampanja.js, engineStamp() (rivit 193-202): lisää ladatut lisätiedostot
 *    sourceHash-tiivisteeseen, muuten vanha tulos käytetään uudelleen vaikka lista muuttui:
 *
 *      for (const f of (process.env.BFG_EXTRA_BUILDS || '').split(path.delimiter).filter(Boolean)) {
 *        const p = path.resolve(ROOT, f); h.update('extra:' + f + '\n'); h.update(fs.readFileSync(p));
 *      }
 *
 *    Vaihtoehto ympäristömuuttujalle: koetiedostoon "builds": ["tutkimus/listat/x.builds.js"],
 *    resolveExperiment asettaa process.env.BFG_EXTRA_BUILDS ennen lib.loadEngine()-kutsua
 *    (rivi 254) — kampanja.js luo työläiset vasta sen jälkeen, joten ne perivät arvon.
 *
 *    Ajo:  BFG_EXTRA_BUILDS=tutkimus/listat/own_lists.builds.js node tools/kampanja.js koe.json
 *    (PowerShell: $env:BFG_EXTRA_BUILDS='tutkimus/listat/own_lists.builds.js'; node tools/kampanja.js koe.json)
 *
 * 4. Selain (valinnainen): <script src="tutkimus/listat/x.builds.js"> builds.generated.js:n
 *    jälkeen index.html:ssä; tai mikä tahansa kohta rules.js:n jälkeen.
 *
 * Testi ilman integraatiota (tests/listat.js tekee näin): lib.loadEngine(); sitten
 *   vm.runInThisContext(fs.readFileSync('<x>.builds.js', 'utf8'))  -> rekisteröi suoraan.
 */

const fs = require('fs');
const path = require('path');
const FL = require('./fleet_lib');

/** Ratkaisee määrittelyt. Palauttaa { results, failures }; o.throwOnError (oletus true). */
function importFleets(defs, o) {
  o = Object.assign({ throwOnError: true }, o || {});
  const only = o.only && o.only.length ? new Set(o.only) : null;
  const results = [], failures = [];
  for (const def of defs) {
    if (only && !only.has(def.id)) continue;
    try {
      results.push(FL.buildFleet(def, { file: o.file || null, defsFile: o.defsFile || null, compact: !!o.compact }));
    } catch (e) {
      failures.push({ id: def && def.id, error: e.message });
      if (o.throwOnError) throw e;
    }
  }
  if (only) for (const id of only) if (!defs.some(d => d.id === id)) throw new Error('--only: tuntematon id ' + id);
  return { results, failures };
}

function defaultOut(defsFile) {
  return defsFile.replace(/\.(json|js)$/i, '') + '.builds.js';
}

/** Kirjoittaa builds-tiedoston. file-tunniste = polku suhteessa repoon (törmäysvahti). */
function writeBuilds(outFile, results, defsFile) {
  const rel = FL.relRoot(outFile);
  for (const r of results) {
    for (const p of Object.values(r.profiles)) p.build.file = rel;
  }
  const text = FL.buildsFileText(results, { file: rel, defs: defsFile ? FL.relRoot(defsFile) : null });
  fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
  fs.writeFileSync(outFile, text, 'utf8');
  return rel;
}

function printReport(results) {
  for (const r of results) {
    const R = r.report;
    console.log((R.ok ? 'LAILLINEN ' : 'LAITON    ') + R.id.padEnd(28) + ' ' + String(R.points).padStart(5) + ' / ' + R.limit +
      ' p  ' + String(R.ships).padStart(2) + ' alusta, ' + R.squadrons + ' laivuetta, re-rollit ' + R.rerolls +
      (R.rerollsSelf ? ' (+' + R.rerollsSelf + ' oma)' : '') + '   [' + R.list + ']');
    for (const a of R.approx) console.log('    ~ [' + a.kind + '] ' + a.unit + ': ' + a.text);
    for (const w of R.warnings) console.log('    i ' + w);
  }
}

function parseArgs(argv) {
  const out = { positional: [], flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const m = argv[i].match(/^--([\w-]+)(?:=(.*))?$/);
    if (!m) { out.positional.push(argv[i]); continue; }
    if (m[1] === 'quiet' || m[1] === 'compact') { out.flags[m[1]] = true; continue; }
    out.flags[m[1]] = m[2] !== undefined ? m[2] : argv[++i];
  }
  return out;
}

function main() {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  if (!positional.length) {
    console.error('käyttö: node tools/import_fleet.js <määrittelyt.js|.json> [--out x.builds.js] [--only id1,id2] [--report r.json] [--quiet]');
    process.exit(2);
  }
  const defsFile = path.resolve(positional[0]);
  const defs = FL.loadDefs(defsFile);
  const out = path.resolve(flags.out || defaultOut(defsFile));
  const only = flags.only ? String(flags.only).split(',').map(s => s.trim()).filter(Boolean) : null;
  const rel = FL.relRoot(out);
  const { results } = importFleets(defs, { only, file: rel, defsFile: FL.relRoot(defsFile), compact: !!flags.compact });
  writeBuilds(out, results, defsFile);
  if (!flags.quiet) printReport(results);
  if (flags.report) {
    fs.writeFileSync(path.resolve(flags.report), JSON.stringify(results.map(r => r.report), null, 1), 'utf8');
  }
  console.log('\n' + results.length + ' laivastoa -> ' + rel);
}

if (require.main === module) {
  try { main(); } catch (e) { console.error('VIRHE: ' + e.message); process.exit(1); }
}

module.exports = { importFleets, writeBuilds, defaultOut, printReport };
