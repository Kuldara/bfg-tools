'use strict';

/**
 * katselmus.js — järjestelmällinen katselmus: pelaako agentti järjenvastaisesti? (19.10.2026)
 *
 *   node rl/js/katselmus.js [pelejä=220] [vaihe=s4_fe1200_v5] --painot=x.bfgw [--siemen=8300000] [--top=8] [--json=out.json]
 *
 * Agentti (argmax) pelaa opettajaa vastaan, puolet vaihtuvat joka toisessa pelissä. Jokaiselle puolelle lasketaan
 * samat käytösmittarit (taistelutapahtumista js/pelaa-taistelu.js ja moottorin dstats-laskureista), ja ne verrataan
 * rosteri kerrallaan: agentin rosteri X vs opettajan rosteri X samoissa peleissä. Mittarit (per peli):
 *
 *   omiin       suorat vauriot omiin aluksiin omista hyökkäyksistä (torpedot, nova, rammaus; ei boardauksen omia tappioita)
 *   räjähd      vauriot omiin aluksiin oman hyökkäyksen tuhoaman aluksen räjähdyksestä (lähitaistelun riski)
 *   joutilas    osuus aluksista, jotka elivät ≥ 3 vuoroa eivätkä hyökänneet kertaakaan (tuli, ordnance, rammaus, boardaus)
 *   vahinko     tahattomat reunan ylitykset (dstats.edgeExits)
 *   ehjänä_pois ehjänä (ei crippled) irtautuneet alukset
 *   irtaut      irtautuneet alukset yhteensä
 *   ramm / board / brace / torpsalvot   yritykset
 *   laukaisu    kantoalusten laukaisuvuorot / kantoalusvuorot
 *   kontakti    ensimmäisen lähitaistelu- tai kontaktihyökkäyksen vuoro (puuttuu = tyhjä)
 *   annettu / saatu   tehdyt ja saadut vauriot (hitit)
 *
 * Lopuksi listataan pelit, joissa agentin mittari poikkeaa eniten (siemen ja rosterit), jotta ne voi katsoa
 * rl/js/katso.js:llä. Hookit eivät kuluta moottorin noppia, joten siemen toistaa pelin.
 */

const path = require('path');
const fs = require('fs');
const RL = require('./rl_hooks');
const { Policy } = require('./policy');
const { sampleGame } = require('./stages');

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); if (m) flags[m[1]] = m[2] === undefined ? true : m[2]; }
const pos = args.filter(a => !a.startsWith('--'));
const games = Number(pos[0] || 220);
const stage = pos[1] || 's4_fe1200_v5';
const seed0 = Number(flags.siemen || 8_300_000);
const TOP = Number(flags.top || 8);
if (!flags.painot) { console.error('anna --painot=x.bfgw'); process.exit(2); }

RL.loadEngine();
const PT = require(path.join(RL.ROOT, 'js', 'pelaa-taistelu.js'));   // asentuu Game.prototypeen (ei noppia)
/* Lisäkääreet joutilaisuusmittariin: todellinen ordnancen laukaisu (uusi marker, jonka omistaja on alus) ja
   kontaktiaseiden hyökkäys (tyranidien kynnet, lonkerot, pyro: lokiin syntyi rivejä) ovat hyökkäyksiä, vaikka
   pelaa.html ei kirjaa niitä tapahtumina. Kääreet eivät kuluta noppaa. */
{
  const P = global.BFGEngine.Game.prototype;
  const mark = (g, ship) => { (g._attacked || (g._attacked = new Set())).add(g.ships.indexOf(ship)); };
  const origL = P.launchOrdnance;
  P.launchOrdnance = function* (ship, ...rest) {
    const before = new Set(this.ord);
    const r = yield* origL.call(this, ship, ...rest);
    if (this.ord.some(o => !before.has(o) && o.owner === ship.id)) mark(this, ship);
    return r;
  };
  /* Räjähdykset (Plasma Drive Overload, warp drive, Fleets-erikoiset): vauriot omiin aluksiin oman hyökkäyksen
     tuhoaman aluksen räjähdyksestä kirjataan erikseen (räjähd), jotta "omiin" on suora oma tuli. */
  const origE = P.explosion;
  P.explosion = function* (...a) {
    const ev = this._ev || [];
    const outer = ev.length && ev[ev.length - 1].pending ? ev[ev.length - 1].side : null;
    const before = this.ships.map(s => s.hits);
    const r = yield* origE.apply(this, a);
    this._expl = this._expl || { A: 0, B: 0 };
    this.ships.forEach((s, i) => { const d = before[i] - s.hits; if (d > 0 && outer && s.fleet === outer) this._expl[outer] += d; });
    return r;
  };
  const origC = P.contactWeapons;
  P.contactWeapons = function* (ship, ...rest) {
    const n0 = this.logLines.length;
    const r = yield* origC.call(this, ship, ...rest);
    if (this.logLines.length > n0) mark(this, ship);
    return r;
  };
}
RL.policies.cur = Policy.load(String(flags.painot));

const METRICS = ['omiin', 'räjähd', 'joutilas', 'vahinko', 'ehjänä_pois', 'irtaut', 'ramm', 'board', 'brace', 'torpsalvot', 'laukaisu',
  'kontakti', 'annettu', 'saatu'];

/* suorien omiin osuneiden vaurioiden erittely hyökkäystavan mukaan (sisältää räjähdysosuuden; ks. räjähd) */
const OWN_BY = { agent: {}, teacher: {} };
const sideCtl = (g, side) => (g._agentSide === side ? 'agent' : 'teacher');
function sideStats(g, side) {
  const st = g.dstats[side];
  const ev = g._ev || [];
  const attackers = new Set();
  let own = 0, dealt = 0, taken = 0;
  for (const e of ev) {
    for (const i of e.shooters || []) if (i >= 0) attackers.add(i);
    if (e.kind === 'ordnance' && e.shooter >= 0) attackers.add(e.shooter);
  }
  for (const i of g._attacked || []) attackers.add(i);
  for (const e of ev) {
    for (const p of e.per || []) {
      const tgt = g.ships[p.i];
      if (!tgt) continue;
      if (e.side === side && tgt.fleet === side) {
        if (e.kind !== 'board') own += p.d;   // boardauksen omat tappiot kuuluvat sääntöihin (RB s. 89), eivät ole omaa tulta
        const k = e.kind + (e.wtype ? ':' + e.wtype : '');
        OWN_BY[sideCtl(g, side)][k] = (OWN_BY[sideCtl(g, side)][k] || 0) + p.d;
      }
      if (e.side === side && tgt.fleet !== side) dealt += p.d;
      if (e.side !== side && tgt.fleet === side) taken += p.d;
    }
  }
  let idle = 0, eligible = 0, healthyOut = 0, out = 0;
  const turns = g.result ? g.result.turns : g.turn;
  g.ships.forEach((s, i) => {
    if (s.fleet !== side) return;
    if (s.disengaged) { out++; if (!s.crippled) healthyOut++; }
    const lived = s._diedTurn != null ? s._diedTurn : turns;
    if (lived >= 3) { eligible++; if (!attackers.has(i)) idle++; }
  });
  return {
    omiin: Math.max(0, own - ((g._expl && g._expl[side]) || 0)), 'räjähd': (g._expl && g._expl[side]) || 0, joutilas: eligible ? idle / eligible : 0, vahinko: st.edgeExits || 0, 'ehjänä_pois': healthyOut, irtaut: out,
    ramm: st.ramAttempts || 0, board: st.boardings || 0, brace: st.braces || 0, torpsalvot: st.torpSalvos || 0,
    laukaisu: st.carrierTurns ? st.carrierLaunchTurns / st.carrierTurns : null,
    kontakti: st.firstContactTurn, annettu: dealt, saatu: taken,
  };
}

/* aluksen kuolinvuoro joutilaisuuden nimittäjään: kirjataan kun alus kuolee (lukee vain tilaa) */
const proto = global.BFGEngine.Game.prototype;

const per = {};   // rosteri -> { agent: {m: [..]}, teacher: {...} }
const gameRows = [];
let played = 0, crashes = 0;
for (let i = 0; i < games; i++) {
  const seed = seed0 + i;
  const agentSide = (i >> 1) % 2 === 0 ? 'A' : 'B';
  const sides = agentSide === 'A' ? { A: { kind: 'argmax', policy: 'cur' }, B: { kind: 'teacher' } }
    : { A: { kind: 'teacher' }, B: { kind: 'argmax', policy: 'cur' } };
  RL.configure({ sides, rngSeed: seed, record: false });
  const gs = sampleGame(stage, i, seed);
  let g;
  try {
    g = new global.BFGEngine.Game(seed, Object.assign({}, gs.opts, { headless: true }));
    g._agentSide = agentSide;
    const it = g.play();
    let guard = 0, lastAlive = new Map();
    while (!it.next().done) {
      if (++guard > 400000) throw new Error('askelraja');
      if ((guard & 255) === 0) for (const s of g.ships) if (!s.alive && s._diedTurn == null) s._diedTurn = g.turn;
    }
    for (const s of g.ships) if (!s.alive && s._diedTurn == null) s._diedTurn = g.turn;
    played++;
  } catch (e) { crashes++; continue; }
  const listOf = (side) => (side === 'A' ? gs.meta.listA : gs.meta.listB);   // meta.listA = puolen A lista (swap huomioitu)
  const teacherSide = agentSide === 'A' ? 'B' : 'A';
  const row = { seed, i, agentSide, agentList: listOf(agentSide), teacherList: listOf(teacherSide), winner: g.result.winner,
    agent: sideStats(g, agentSide), teacher: sideStats(g, teacherSide) };
  gameRows.push(row);
  for (const [who, side] of [['agent', agentSide], ['teacher', teacherSide]]) {
    const list = listOf(side);
    const b = per[list] || (per[list] = { agent: {}, teacher: {} });
    const s = who === 'agent' ? row.agent : row.teacher;
    for (const m of METRICS) { if (s[m] == null) continue; (b[who][m] || (b[who][m] = [])).push(s[m]); }
  }
}
RL.configure(null);

const mean = a => (a && a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const f = (v, m) => v == null ? '   –  ' : (m === 'joutilas' || m === 'laukaisu' ? (100 * v).toFixed(0).padStart(5) + '%' : v.toFixed(2).padStart(6));

console.log(`katselmus ${stage}: ${played} peliä (kaatui ${crashes}), agentti ${path.basename(String(flags.painot))} vs opettaja\n`);
const show = ['omiin', 'räjähd', 'joutilas', 'vahinko', 'ehjänä_pois', 'irtaut', 'ramm', 'board', 'brace', 'torpsalvot', 'laukaisu', 'kontakti'];
console.log('rosteri'.padEnd(26) + show.map(m => m.slice(0, 7).padStart(15)).join(''));
console.log(''.padEnd(26) + show.map(() => '  agent/opett.').join(''));
const total = { agent: {}, teacher: {} };
for (const list of Object.keys(per).sort()) {
  const b = per[list];
  let line = list.slice(0, 25).padEnd(26);
  for (const m of show) {
    line += (f(mean(b.agent[m]), m) + '/' + f(mean(b.teacher[m]), m).trim()).padStart(15);
    for (const who of ['agent', 'teacher']) (total[who][m] || (total[who][m] = [])).push(...(b[who][m] || []));
  }
  console.log(line);
}
let tl = 'KAIKKI'.padEnd(26);
for (const m of show) tl += (f(mean(total.agent[m]), m) + '/' + f(mean(total.teacher[m]), m).trim()).padStart(15);
console.log(tl);
const dealtA = mean(gameRows.map(r => r.agent.annettu)), dealtT = mean(gameRows.map(r => r.teacher.annettu));
console.log(`\nvauriot per peli: agentti antaa ${dealtA.toFixed(1)}, opettaja antaa ${dealtT.toFixed(1)}; agentti voitti ` +
  `${gameRows.filter(r => r.winner === r.agentSide).length} / ${gameRows.length}`);

/* poikkeavimmat pelit uusintaa varten */
const worst = (key, label) => {
  const rows = gameRows.slice().sort((a, b) => (b.agent[key] || 0) - (a.agent[key] || 0)).filter(r => (r.agent[key] || 0) > 0).slice(0, TOP);
  if (!rows.length) return;
  console.log(`\n${label}:`);
  for (const r of rows) console.log(`  siemen ${r.seed} (i ${r.i}, agentti puolella ${r.agentSide}: ${r.agentList} vs ${r.teacherList}) ` +
    `${key} ${typeof r.agent[key] === 'number' && r.agent[key] < 1 && key === 'joutilas' ? (100 * r.agent[key]).toFixed(0) + ' %' : r.agent[key]}` +
    ` (opettaja ${key === 'joutilas' ? (100 * r.teacher[key]).toFixed(0) + ' %' : r.teacher[key]})`);
};
console.log('\nvauriot omiin hyökkäystavan mukaan (sis. räjähdykset), summa kaikista peleistä:');
for (const who of ['agent', 'teacher']) {
  console.log('  ' + (who === 'agent' ? 'agentti ' : 'opettaja') + ' ' + Object.entries(OWN_BY[who]).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
}
worst('omiin', 'Eniten vaurioita omiin');
worst('joutilas', 'Eniten joutilaita aluksia');
worst('ehjänä_pois', 'Eniten ehjänä irtautuneita');
worst('vahinko', 'Tahattomat reunan ylitykset');
console.log(`\nuusinta: node rl/js/katso.js ${String(flags.painot)} ${stage} <siemen> --i=<i> --puoli=<agentin puoli> --lyhyt`);
if (flags.json) fs.writeFileSync(String(flags.json), JSON.stringify({ stage, games: gameRows, per }, null, 1));
