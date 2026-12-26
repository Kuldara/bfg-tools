'use strict';

/**
 * Ablaatio: kytkee tyranidimekanismit pois yksi kerrallaan ja mittaa
 * kuinka paljon kukin niistä tuottaa arkkityypin edusta.
 *
 *   node tools/ablaatio.js [vastustaja] [pelejä]
 *   node tools/ablaatio.js --kaikki [pelejä]     keskiarvo kaikkia vastaan
 *
 * Tämä on se ajo joka vastaa kysymykseen "MIKÄ tekee siitä liian vahvan",
 * eikä vain "onko se liian vahva". Jokainen ajo on identtinen paitsi
 * yhden mekanismin osalta, ja siemenet ovat samat.
 *
 * Luku on tyranidien voitto-% (tuhotut pisteet). Mitä enemmän se laskee
 * mekanismin poistamisesta, sitä enemmän se mekanismi tuotti.
 */

const { loadEngine, playOut, wilson } = require('./lib');

loadEngine();
const { ROSTERS, PROFILES, FACTION_RULES } = global.BFG;

const args = process.argv.slice(2);
const flags = {};
for (const a of args) { const m = a.match(/^--([\w-]+)$/); if (m) flags[m[1]] = true; }
const pos = args.filter(a => !a.startsWith('--'));

const TY = 'opp_tyranids';
const FOES = flags.kaikki
  ? Object.keys(ROSTERS).filter(k => k !== TY)
  : [pos[0] || 'own_spacemarines'];
const GAMES = Math.max(1, Number.parseInt(pos[flags.kaikki ? 0 : 1] || '150', 10));

/* --- alkuperäinen tila talteen --- */
const baseRules = { ...FACTION_RULES.tyranid };
const tyKeys = [...new Set(ROSTERS[TY].ships)];
const baseWeapons = {};
for (const k of tyKeys) baseWeapons[k] = PROFILES[k].weapons;

const ABLATIONS = [
  { key: 'taysi', label: 'kaikki mekanismit päällä', apply: () => {} },
  { key: 'ordnance_cap', label: 'markerikatto 2× → 1× (Fleets s. 424)',
    apply: () => { FACTION_RULES.tyranid.ordnanceMarkerFactor = 1; } },
  { key: 'ei_laukaisua', label: 'hangaarit pois — ei attack craftia lainkaan',
    apply: () => { for (const k of tyKeys) PROFILES[k].weapons = baseWeapons[k].filter(w => w.type !== 'bay'); } },
  { key: 'sporet', label: 'sporet → tavalliset kilvet ja turretit (s. 421-422)',
    apply: () => { FACTION_RULES.tyranid.spores = false; FACTION_RULES.tyranid.turretsIgnoreModeLock = false;
                   FACTION_RULES.tyranid.cripplingKeepsDefence = false; } },
  { key: 'boarding', label: 'boarding normaalisti (ei ×2 eikä 2D6 korkein, s. 418)',
    apply: () => { FACTION_RULES.tyranid.boardingValueMultiplier = 1;
                   FACTION_RULES.tyranid.boardingDice = null;
                   FACTION_RULES.tyranid.boardingPlacesBlast = false; } },
  { key: 'hr_epasymmetria', label: 'hit-and-run normaalisti (ei 2D6 matalin, s. 418)',
    apply: () => { FACTION_RULES.tyranid.hitAndRunAgainst = null; } },
  { key: 'kontaktiaseet', label: 'feeder tentacles ja massive claws pois (s. 419-420)',
    apply: () => { for (const k of tyKeys) PROFILES[k].weapons = baseWeapons[k].filter(w => w.type !== 'contact'); } },
  { key: 'boarding_torpedot', label: 'boarding-torpedot pois',
    apply: () => { for (const k of tyKeys) PROFILES[k].weapons = baseWeapons[k].filter(w => !w.boarding); } },
  { key: 'crippled_laukaisee', label: 'crippled hive ship saa laukaista puolella (s. 424 pois)',
    apply: () => { FACTION_RULES.tyranid.crippledCannotLaunch = false; } },
  { key: 'ei_vaistoa', label: 'ei Instinctive Behaviouria — täysi pelaajan ohjaus',
    apply: () => { FACTION_RULES.tyranid.instinctive = false; } },
];

function restore() {
  for (const k of Object.keys(FACTION_RULES.tyranid)) delete FACTION_RULES.tyranid[k];
  Object.assign(FACTION_RULES.tyranid, baseRules);
  for (const k of tyKeys) PROFILES[k].weapons = baseWeapons[k];
}

function destroyedPoints(g) {
  const out = { A: 0, B: 0 };
  for (const s of g.ships) {
    if (s.zeroVP) continue;
    if (s.hulk || (s.dead && !s.disengaged)) out[g.other(s.fleet)] += s.points || 0;
  }
  return out;
}

function measure(foeId) {
  const ty = ROSTERS[TY], foe = ROSTERS[foeId];
  let win = 0, n = 0;
  for (let seed = 1; seed <= GAMES; seed++) {
    for (const swap of [false, true]) {
      const tSide = swap ? 'B' : 'A', fSide = swap ? 'A' : 'B';
      let g;
      try {
        g = playOut(seed, {
          scenarioType: 'fleetengagement',
          factions: { [tSide]: ty.faction, [fSide]: foe.faction },
          fleets: { [tSide]: ty.ships, [fSide]: foe.ships },
          skills: { A: 100, B: 100 },
        });
      } catch (e) { continue; }
      const p = destroyedPoints(g);
      n++;
      if (p[tSide] > p[fSide]) win++;
    }
  }
  return { win, n };
}

console.log('ABLAATIO — opp tyranidit, tuhotut pisteet, ' + GAMES + ' siementä molemmin päin');
console.log('Vastustajat: ' + FOES.join(', ') + '\n');

const rows = [];
for (const ab of ABLATIONS) {
  restore();
  ab.apply();
  let win = 0, n = 0;
  for (const foe of FOES) { const r = measure(foe); win += r.win; n += r.n; }
  const w = wilson(win, n);
  rows.push({ ab, w });
  console.log('  ' + ab.label.padEnd(56) + w.mid.toFixed(1).padStart(5) + ' %  [' +
    w.low.toFixed(1) + '–' + w.high.toFixed(1) + ']');
}
restore();

const full = rows[0].w.mid;
console.log('\n  VAIKUTUS (kuinka monta prosenttiyksikköä mekanismi tuottaa):\n');
rows.slice(1)
  .map(r => ({ label: r.ab.label, delta: full - r.w.mid }))
  .sort((a, b) => b.delta - a.delta)
  .forEach(r => {
    const bar = '█'.repeat(Math.max(0, Math.round(Math.abs(r.delta) / 1.5)));
    console.log('  ' + (r.delta >= 0 ? '+' : '−') + Math.abs(r.delta).toFixed(1).padStart(5) + ' pp  ' +
      r.label.padEnd(56) + bar);
  });
console.log('\n  Summa: ' + rows.slice(1).reduce((s, r) => s + (full - r.w.mid), 0).toFixed(1) +
  ' pp. Jos summa eroaa selvästi kokonaisvaikutuksesta, mekanismit eivät ole erotettavissa.');
