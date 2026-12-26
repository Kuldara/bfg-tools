'use strict';

/**
 * Ajaa kaksi laivastolistaa vastakkain ja raportoi tuloksen.
 *
 *   node tools/matsi.js <lista A> <lista B> [pelejä] [--skenaario=fleetengagement]
 *   node tools/matsi.js --kaikki [pelejä]        kaikki own listat opp tyranideja vastaan
 *   node tools/matsi.js --listat                 näyttää käytettävissä olevat listat
 *   ... --variantit=launch:double,synapse:one     tulkintavariantit (KORJAUSLISTA P6, rules.js VARIANT_OPTIONS)
 *   ... --laivueet=ei / --rerollit=ei             ilman rosterin laivuejakoa / re-rolleja (oletus: rosterin mukaan)
 *   ... --doktriini-a='{"range":"kite"}'          E4-doktriini listalle 1 (seuraa listaa puolenvaihdossa)
 *   ... --doktriini-b='{"craft":"mines"}'         E4-doktriini listalle 2 (rules.js DOCTRINE_OPTIONS)
 *   ... --tyranidit=hive                         E4b: jokainen tyranidilista pelaa presetillä 'hive'
 *                                                (handoff/speksit/E4_doktriinit.md luku 3); listan oma
 *                                                --doktriini-x-preset voittaa. Oletus 'auto' (autopilotti).
 *                                                E4c: the preset plays hiveStrike 'aggressive' by default; the
 *                                                E4b behaviour: --doktriini-a='{"hiveStrike":"timed"}' (list 1)
 *   ... --irtautuminen=auto                      molemmat puolet doctrine.disengage 'auto' (listan oma
 *                                                --doktriini-x-arvo voittaa). TUTKIMUSAJOJEN OLETUS (E4 4b,
 *                                                päätös 6.10.): FE päättyy irtautumiseen (RB s. 143) ja
 *                                                voittaja luetaan VP:stä — silloin VP on ensisijainen.
 *   ... --pystytys=spread                        E4d: molempien listojen doctrine.deploy (listan oma
 *                                                --doktriini-x-arvo voittaa). Oletus 'together' (pääjoukko
 *                                                yhteen, muihin divisiooniin yksi halvin täyte); 'spread' =
 *                                                E3-E4c:n jako divisioonien kesken. Muodostelma:
 *                                                --doktriini-a='{"feFormation":"sphere"}' (auto/sphere/wedge/cross)
 *   ... --siemen-alku=N                          ensimmäinen siemen (oletus 1); tuoreet siemenet vertailuun
 *
 * PUOLIVINOUMA KUMOUTUU ITSESTÄÄN: jokainen siemen ajetaan KAHDESTI, kerran
 * niin että lista 1 on puolella A ja kerran niin että se on puolella B.
 * Tulos on näiden keskiarvo, joten pystytyksen ja aloitusvuoron mahdollinen
 * epäsymmetria ei voi vääristää lukua yhteen suuntaan.
 *
 * NELJÄ VOITTOEHTOA raportoidaan rinnakkain, koska ne eivät mittaa samaa:
 *   VP          skenaarion oma laskenta (Fleet Engagementissa standardi-VP)
 *   rungot      tuhotut alukset kappaleina
 *   pisteet     tuhotut alukset pistearvonaan  <- ensisijainen
 *   pyyhkäisy   vastustaja kokonaan poissa pöydältä
 * Voittajan vaihtumisprosentti mittareiden välillä kerrotaan aina.
 *
 * APPROKSIMAATIOT kuuluvat tulokseen, eivät liitteeseen: jokainen ajon
 * aikana laueannut yksinkertaistus listataan lukumäärineen.
 */

const { loadEngine, playOut, wilson } = require('./lib');

loadEngine();
const { ROSTERS, PROFILES } = global.BFG;

const args = process.argv.slice(2);
const flags = {};
for (const a of args) {
  const m = a.match(/^--([\w-]+)(?:=(.*))?$/);
  if (m) flags[m[1]] = m[2] === undefined ? true : m[2];
}
const positional = args.filter(a => !a.startsWith('--'));

if (flags.listat || (!positional.length && !flags.kaikki)) {
  console.log('Käytettävissä olevat listat:\n');
  for (const [id, r] of Object.entries(ROSTERS)) {
    console.log('  ' + id.padEnd(20) + r.points + ' p · ' + r.ships.length + ' alusta · ' + r.name);
  }
  console.log('\nEsim: node tools/matsi.js own_spacemarines opp_tyranids 400');
  console.log('      node tools/matsi.js --kaikki 400');
  process.exit(0);
}

const SCENARIO = flags.skenaario || 'fleetengagement';
const SKILL = Number(flags.taito || 100);
/* Tulkintavariantit (KORJAUSLISTA P6): --variantit=launch:double,synapse:one
   Validoidaan heti, jotta kirjoitusvirhe ei näy vain kaatuneina peleinä. */
const VARIANTS = flags.variantit
  ? Object.fromEntries(String(flags.variantit).split(',').filter(Boolean).map(kv => kv.split(':')))
  : undefined;
const VARIANTS_USED = global.BFG.normalizeVariants(VARIANTS);
const SQUADS = flags.laivueet !== 'ei';
/* E4: doktriinit listoittain. JSON validoidaan heti samalla funktiolla kuin
   moottori (normalizeDoctrine). Lista 1 = --doktriini-a, lista 2 = --doktriini-b. */
function parseDoctrine(flag, label) {
  if (flags[flag] === undefined || flags[flag] === true) return undefined;
  let d;
  try { d = JSON.parse(String(flags[flag])); } catch (e) { throw new Error('--' + flag + ': ei JSONia: ' + flags[flag]); }
  global.BFG.normalizeDoctrine(d, label);
  return d;
}
const DOCTRINE_1 = parseDoctrine('doktriini-a', 'doktriini-a');
const DOCTRINE_2 = parseDoctrine('doktriini-b', 'doktriini-b');
/* E4b: --tyranidit=hive|auto asettaa presetin jokaiselle tyranidilistalle
   (tutkimusajojen vastustaja). Validoidaan kuten doktriini. */
const TYR_PRESET = (flags.tyranidit === undefined || flags.tyranidit === true) ? undefined : String(flags.tyranidit);
if (TYR_PRESET !== undefined) global.BFG.normalizeDoctrine({ preset: TYR_PRESET }, '--tyranidit');
/** Listan doktriini: eksplisiittinen --doktriini-x, ja tyranidilistalle
    --tyranidit-preset ellei listan oma doktriini jo kerro presetiä. */
function doctrineFor(roster, explicit) {
  if (TYR_PRESET === undefined || roster.faction !== 'tyranid') return explicit;
  if (explicit && explicit.preset !== undefined) return explicit;
  return Object.assign({ preset: TYR_PRESET }, explicit || {});
}
const REROLLS = flags.rerollit !== 'ei';
/* E4 4b (päätös 6.10.): --irtautuminen=auto|never molemmille listoille. */
const DISENGAGE = (flags.irtautuminen === undefined || flags.irtautuminen === true) ? undefined : String(flags.irtautuminen);
if (DISENGAGE !== undefined) global.BFG.normalizeDoctrine({ disengage: DISENGAGE }, '--irtautuminen');
const SEED_START = Math.max(1, Number.parseInt(flags['siemen-alku'] || '1', 10));
/* E4d: --pystytys=together|spread molemmille listoille (Fleet Engagement, RB s. 143). */
const DEPLOY = (flags.pystytys === undefined || flags.pystytys === true) ? undefined : String(flags.pystytys);
if (DEPLOY !== undefined) global.BFG.normalizeDoctrine({ deploy: DEPLOY }, '--pystytys');
/** Listan lopullinen doktriini: tyranidipreset, irtautuminen ja pystytys lisättyinä. */
function sideDoctrine(roster, explicit) {
  let d = doctrineFor(roster, explicit);
  if (DISENGAGE !== undefined && DISENGAGE !== 'never' && !(d && d.disengage !== undefined)) {
    d = Object.assign({}, d || {}, { disengage: DISENGAGE });
  }
  if (DEPLOY !== undefined && DEPLOY !== 'together' && !(d && d.deploy !== undefined)) {
    d = Object.assign({}, d || {}, { deploy: DEPLOY });
  }
  return d;
}

/** Tuhottujen alusten pistearvo puolittain. */
function destroyedPoints(g) {
  const out = { A: 0, B: 0 };
  for (const s of g.ships) {
    if (s.zeroVP) continue;
    if (s.hulk || (s.dead && !s.disengaged)) out[g.other(s.fleet)] += s.points || 0;
  }
  return out;
}
function destroyedHulls(g) {
  const out = { A: 0, B: 0 };
  for (const s of g.ships) {
    if (s.hulk || (s.dead && !s.disengaged)) out[g.other(s.fleet)] += 1;
  }
  return out;
}
const winnerOf = (a, b) => (a > b ? 'first' : b > a ? 'second' : 'draw');

function runPair(idA, idB, games) {
  const ra = ROSTERS[idA], rb = ROSTERS[idB];
  if (!ra) throw new Error('tuntematon lista: ' + idA);
  if (!rb) throw new Error('tuntematon lista: ' + idB);

  const tally = {
    games: 0,
    vp: { first: 0, second: 0, draw: 0 },
    hulls: { first: 0, second: 0, draw: 0 },
    points: { first: 0, second: 0, draw: 0 },
    wipe: { first: 0, second: 0, neither: 0 },
    turns: 0, turnLimit: 0,
    survivors: { first: 0, second: 0 },
    approx: {},
    shipDeaths: {},
    disagree: 0,
  };

  for (let seed = SEED_START; seed < SEED_START + games; seed++) {
    for (const swap of [false, true]) {
      const first = swap ? 'B' : 'A';
      const second = swap ? 'A' : 'B';
      const opts = {
        scenarioType: SCENARIO,
        factions: { [first]: ra.faction, [second]: rb.faction },
        fleets: { [first]: ra.ships, [second]: rb.ships },
        skills: { A: SKILL, B: SKILL },
        variants: VARIANTS,
      };
      /* E3: rosterin laivuejako ja re-rollit ovat oletus (R1, R2, R6);
         --laivueet=ei ja --rerollit=ei poistavat ne herkkyysajoa varten. */
      if (SQUADS) opts.squadrons = { [first]: ra.squads || [], [second]: rb.squads || [] };
      if (REROLLS) opts.rerolls = { [first]: ra.rerolls || 0, [second]: rb.rerolls || 0 };
      const d1 = sideDoctrine(ra, DOCTRINE_1), d2 = sideDoctrine(rb, DOCTRINE_2);
      if (d1 !== undefined || d2 !== undefined) {
        opts.doctrine = {};
        if (d1 !== undefined) opts.doctrine[first] = d1;
        if (d2 !== undefined) opts.doctrine[second] = d2;
      }
      let g;
      try { g = playOut(seed, opts); } catch (e) {
        tally.approx['crash'] = tally.approx['crash'] || { n: 0, why: 'peli kaatui: ' + e.message };
        tally.approx['crash'].n++;
        continue;
      }
      const r = g.result;
      tally.games++;
      tally.turns += r.turns;

      const pts = destroyedPoints(g);
      const hl = destroyedHulls(g);
      const wVp = winnerOf(r[first], r[second]);
      const wHull = winnerOf(hl[first], hl[second]);
      const wPts = winnerOf(pts[first], pts[second]);
      tally.vp[wVp]++; tally.hulls[wHull]++; tally.points[wPts]++;
      if (wVp !== wPts) tally.disagree++;

      const aliveFirst = g.aliveOf(first).length, aliveSecond = g.aliveOf(second).length;
      tally.survivors.first += aliveFirst;
      tally.survivors.second += aliveSecond;
      if (aliveSecond === 0 && aliveFirst > 0) tally.wipe.first++;
      else if (aliveFirst === 0 && aliveSecond > 0) tally.wipe.second++;
      else tally.wipe.neither++;

      for (const [k, v] of Object.entries(r.approximations || {})) {
        const a = tally.approx[k] || (tally.approx[k] = { n: 0, why: v.why });
        a.n += v.n;
      }
      if (r.approximations && r.approximations.turn_limit_hit) tally.turnLimit++;

      for (const s of g.ships) {
        const key = s.fleet === first ? '1·' + s.short : '2·' + s.short;
        const rec = tally.shipDeaths[key] || (tally.shipDeaths[key] = { n: 0, dead: 0 });
        rec.n++;
        if (s.hulk || (s.dead && !s.disengaged)) rec.dead++;
      }
    }
  }
  return { ra, rb, tally };
}

function report(idA, idB, res) {
  const { ra, rb, tally } = res;
  const N = tally.games;
  const line = (label, t) => {
    const w = wilson(t.first, N);
    return '  ' + label.padEnd(10) +
      String(t.first).padStart(5) + ' – ' + String(t.second).padEnd(5) +
      (t.draw !== undefined ? ' (tasan ' + t.draw + ')' : '') +
      '   ' + w.mid.toFixed(1) + ' %  [' + w.low.toFixed(1) + '–' + w.high.toFixed(1) + ']';
  };
  console.log('\n══════════════════════════════════════════════════════════════');
  console.log(ra.name + '   vs   ' + rb.name);
  console.log(ra.points + ' p / ' + ra.ships.length + ' alusta      ' + rb.points + ' p / ' + rb.ships.length + ' alusta');
  console.log(SCENARIO + ' · ' + N + ' peliä (' + (N / 2) + ' siementä molemmin päin) · taito ' + SKILL);
  console.log('variantit ' + Object.entries(VARIANTS_USED).map(([k, v]) => k + '=' + v).join(', ') +
    ' · laivueet ' + (SQUADS ? 'rosterin mukaan' : 'ei') + ' · re-rollit ' +
    (REROLLS ? (ra.rerolls || 0) + ' / ' + (rb.rerolls || 0) : 'ei'));
  const d1 = sideDoctrine(ra, DOCTRINE_1), d2 = sideDoctrine(rb, DOCTRINE_2);
  if (d1 !== undefined || d2 !== undefined) {
    console.log('doktriinit: 1 ' + JSON.stringify(d1 || {}) + ' · 2 ' + JSON.stringify(d2 || {}));
  }
  console.log('──────────────────────────────────────────────────────────────');
  console.log('  Voitto-% on ENSIMMÄISEN listan (' + ra.name + ') osuus, Wilsonin 95 % väli.');
  /* Irtautumisen kanssa tuhotut pisteet yliarvioivat irtautuvaa puolta
     (irtautunut alus ei ole tuhottu), joten VP on silloin ensisijainen. */
  const vpFirst = DISENGAGE === 'auto';
  console.log(line('pisteet', tally.points) + (vpFirst ? '' : '   <- ensisijainen'));
  console.log(line('VP', tally.vp) + (vpFirst ? '   <- ensisijainen (irtautuminen auto)' : ''));
  console.log(line('rungot', tally.hulls));
  console.log('  pyyhkäisy ' + String(tally.wipe.first).padStart(5) + ' – ' + String(tally.wipe.second).padEnd(5) +
    ' (kumpikaan ei ' + tally.wipe.neither + ')');
  console.log('  VP ja pistelasku eri mieltä ' + (100 * tally.disagree / N).toFixed(1) + ' %:ssa peleistä');
  console.log('  keskim. vuoroja ' + (tally.turns / N).toFixed(1) +
    ' · turvarajaan ' + (100 * tally.turnLimit / N).toFixed(0) + ' %');
  console.log('  eloonjääneitä keskim. ' + (tally.survivors.first / N).toFixed(1) +
    ' – ' + (tally.survivors.second / N).toFixed(1));

  const deaths = Object.entries(tally.shipDeaths)
    .map(([k, v]) => [k, 100 * v.dead / v.n])
    .sort((a, b) => b[1] - a[1]);
  console.log('\n  Tuhoutumis-% alustyypeittäin:');
  for (const [k, pct] of deaths) console.log('    ' + k.padEnd(42) + pct.toFixed(0) + ' %');

  const ap = Object.entries(tally.approx).sort((a, b) => b[1].n - a[1].n);
  console.log('\n  APPROKSIMAATIOT jotka laukesivat (' + ap.length + '):');
  if (!ap.length) console.log('    — ei yhtään');
  for (const [k, v] of ap) console.log('    ' + String(v.n).padStart(6) + '×  ' + k + ' — ' + v.why);
  return { idA, idB, N, tally };
}

const games = Math.max(1, Number.parseInt(positional[2] || flags._n || '200', 10));

if (flags.kaikki) {
  const n = Math.max(1, Number.parseInt(positional[0] || '200', 10));
  const foe = 'opp_tyranids';
  const mine = Object.keys(ROSTERS).filter(k => k !== foe);
  const rows = [];
  for (const id of mine) {
    const res = runPair(id, foe, n);
    report(id, foe, res);
    const w = wilson(res.tally.points.first, res.tally.games);
    rows.push([ROSTERS[id].name, w]);
  }
  console.log('\n\n████ YHTEENVETO — tuhotut pisteet, oma osuus opp tyranideja vastaan ████\n');
  rows.sort((a, b) => b[1].mid - a[1].mid);
  for (const [name, w] of rows) {
    const bar = '█'.repeat(Math.round(w.mid / 2));
    console.log('  ' + name.padEnd(32) + w.mid.toFixed(1).padStart(5) + ' %  [' +
      w.low.toFixed(1) + '–' + w.high.toFixed(1) + ']  ' + bar);
  }
} else {
  report(positional[0], positional[1], runPair(positional[0], positional[1], games));
}
