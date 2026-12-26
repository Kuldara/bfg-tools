'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

global.window = global;

const root = path.resolve(__dirname, '..');
/* Generoidut profiilit tarvitaan muiden faktioiden sääntötesteihin (Eldar,
   Necron, tyranidit). Ne eivät korvaa käsin kirjoitettuja admech/ork-
   profiileja, joten oletuslaivastot ja vanhat testit pysyvät ennallaan. */
for (const file of ['profiles.generated.js', 'builds.generated.js', 'rules.js', 'engine.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(root, 'js', file), 'utf8'), { filename: file });
}

const { Game } = global.BFGEngine;

function drain(iterator) {
  let guard = 0;
  while (!iterator.next().done) {
    if (++guard > 100000) throw new Error('Generator did not terminate');
  }
}

function installAI(overrides = {}) {
  global.BFGAI = {
    moveOrder: (_g, ships) => ships,
    planMove: (_g, ship) => ({ order: null, heading: ship.heading, dist: ship.speed() }),
    pickFocus: () => null,
    pickTarget: (_g, _s, _w, candidates) => candidates[0],
    wantsBrace: () => false,
    novaAim: () => null,
    torpedoPlan: () => null,
    alternateProwMode: () => 'torpedo',
    craftPlan: () => null,
    ...overrides,
  };
}

function fresh(seed = 1) {
  installAI();
  return new Game(seed, { headless: true });
}

const tests = [];
function test(name, fn) { tests.push({ name, fn }); }

test('Lock On forbids turning', () => {
  const g = fresh(10);
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  ship.x = 45; ship.y = 30; ship.heading = 0; ship.orders = 'lock';
  drain(g.executeMove(ship, { heading: Math.PI / 4, dist: 20 }));
  assert.strictEqual(ship.heading, 0);
});

test('ramming leadership uses target size', () => {
  const g = fresh(101);
  const cruiser = g.aliveOf('B')[0];
  const escort = { profile: { type: 'Escort' } };
  const battleship = { profile: { type: 'Battleship' } };
  assert.strictEqual(g.ramLeadershipDice(cruiser, escort), 3);
  assert.strictEqual(g.ramLeadershipDice(cruiser, cruiser), 2);
  assert.strictEqual(g.ramLeadershipDice(cruiser, battleship), 1);
});

test('a four-bay carrier launches four squadrons', () => {
  const g = fresh(11);
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  const target = g.aliveOf('B')[0];
  installAI({ craftPlan: () => ({ mix: ['starhawk', 'starhawk'], target }) });
  drain(g.launchOrdnance(ship));
  const launched = g.ord.filter(o => o.owner === ship.id && o.kind === 'craft')
    .reduce((sum, o) => sum + o.markers.length, 0);
  assert.strictEqual(launched, 4);
});

test('a shield absorption is not counted twice via its Blast Marker', () => {
  const g = fresh(111);
  const target = g.aliveOf('A').find(s => s.key === 'dictator');
  const attacker = g.aliveOf('B')[0];
  drain(g.applyHits(target, 1, attacker, true, 'test'));
  assert.strictEqual(target.hits, target.hitsMax);
  assert.strictEqual(target.shields(), 1);
  drain(g.applyHits(target, 1, attacker, true, 'test'));
  assert.strictEqual(target.hits, target.hitsMax);
  assert.strictEqual(target.shields(), 0);

  const g2 = fresh(112);
  const target2 = g2.aliveOf('A').find(s => s.key === 'dictator');
  const attacker2 = g2.aliveOf('B')[0];
  g2.addBlast(target2.x, target2.y);
  drain(g2.applyHits(target2, 2, attacker2, true, 'test'));
  assert.strictEqual(target2.hits, target2.hitsMax - 1, 'one old Blast Marker leaves only one of two shields');
});

test('turret kills permanently reduce torpedo strength', () => {
  const g = fresh(12);
  const target = g.aliveOf('A').find(s => s.key === 'gothic');
  const owner = g.aliveOf('B')[0];
  target.turretsMax = 1;
  const salvo = { kind: 'torp', id: 'test-torp', fleet: 'B', owner: owner.id,
    x: target.x, y: target.y, heading: 0, speed: 30, str: 6, attacked: {} };
  g.ord = [salvo];
  g.d6 = () => 4; // turret succeeds; remaining torpedoes fail against Armour 5+
  drain(g.ordnanceVsShip(salvo, target));
  assert.strictEqual(salvo.str, 5);
});

/* Rulebook v1.10 s. 85: "if a wave of attack craft is hit by direct-fire
   weapons (such as gunnery, lances or Nova Cannons) the whole wave is
   destroyed."  Aiempi testi vaati päinvastaista ja lukitsi virheen
   paikalleen — se oli kirjoitettu vahvistamaan toteutus, ei sääntöä. */
test('yksi suoratuliosuma tuhoaa koko attack craft -aallon (s. 85)', () => {
  const g = fresh(119);
  const ship = g.aliveOf('A').find(s => s.key === 'gothic');
  const weapon = ship.profile.weapons.find(w => w.type === 'lance');
  const wave = { kind: 'craft', id: 'test-wave', fleet: 'B', owner: 'none',
    x: ship.x + 10, y: ship.y, markers: [
      { craft: 'fightabomma' }, { craft: 'fightabomma' }, { craft: 'fightabomma' },
    ] };
  g.ord = [wave];
  g.dice.pool = () => [6, 1, 1, 1];
  drain(g.fireAtOrdnance(ship, weapon, wave));
  assert.strictEqual(g.ord.includes(wave), false, 'aallon pitää kadota pöydältä');
});

test('suoratuli ilman osumaa jättää attack craft -aallon koskemattomaksi', () => {
  const g = fresh(1191);
  const ship = g.aliveOf('A').find(s => s.key === 'gothic');
  const weapon = ship.profile.weapons.find(w => w.type === 'lance');
  const wave = { kind: 'craft', id: 'miss-wave', fleet: 'B', owner: 'none',
    x: ship.x + 10, y: ship.y, markers: [{ craft: 'fightabomma' }, { craft: 'fightabomma' }] };
  g.ord = [wave];
  g.dice.pool = () => [1, 2, 3, 4];
  drain(g.fireAtOrdnance(ship, weapon, wave));
  assert.strictEqual(wave.markers.length, 2);
  assert.ok(g.ord.includes(wave));
});

test('pure fighters evade ships without drawing turret fire', () => {
  const g = fresh(1200);
  const ship = g.aliveOf('B')[0];
  const wave = { kind: 'craft', id: 'fighter-wave', fleet: 'A', owner: 'none',
    x: ship.x, y: ship.y, markers: [{ craft: 'fury' }, { craft: 'fury' }] };
  g.ord = [wave];
  g.d6 = () => 6;
  drain(g.ordnanceVsShip(wave, ship));
  assert.strictEqual(wave.markers.length, 2);
  assert.ok(g.ord.includes(wave));
  assert.strictEqual(ship.turretMode, null);
});

/* Rulebook v1.10 s. 85: "if the wave rolls a 6 while moving through Blast
   Markers, the entire wave is removed." YKSI heitto koko aallolle. Aiempi
   testi heitti nopan per laivue ja lukitsi virheen paikalleen. */
test('blast markerien kuutonen poistaa koko aallon yhdellä heitolla (s. 85)', () => {
  const g = fresh(1201);
  const target = g.aliveOf('B')[0];
  target.x = 20; target.y = 10;
  for (const ship of g.ships.filter(s => s.id !== target.id)) { ship.x = 70; ship.y = 50; }
  const wave = { kind: 'craft', id: 'blast-wave', fleet: 'A', owner: 'none',
    x: 10, y: 10, px: 10, py: 10, targetId: target.id, speed: 1,
    markers: [{ craft: 'fury' }, { craft: 'fury' }, { craft: 'starhawk' }] };
  g.ord = [wave];
  g.addBlast(11, 10);
  let rolled = 0;
  g.d6 = () => { rolled++; return 6; };
  drain(g.moveOrdnance(wave));
  assert.strictEqual(g.ord.includes(wave), false, 'aallon pitää kadota pöydältä');
  assert.strictEqual(rolled, 1, 'aallolle heitetään tasan yksi noppa, ei yhtä per laivue');
});

test('blast markerien muu kuin kuutonen ei vahingoita aaltoa (s. 85)', () => {
  const g = fresh(1202);
  const target = g.aliveOf('B')[0];
  target.x = 20; target.y = 10;
  for (const ship of g.ships.filter(s => s.id !== target.id)) { ship.x = 70; ship.y = 50; }
  const wave = { kind: 'craft', id: 'blast-wave-2', fleet: 'A', owner: 'none',
    x: 10, y: 10, px: 10, py: 10, targetId: target.id, speed: 1,
    markers: [{ craft: 'fury' }, { craft: 'fury' }, { craft: 'starhawk' }] };
  g.ord = [wave];
  g.addBlast(11, 10);
  g.d6 = () => 5;
  drain(g.moveOrdnance(wave));
  assert.strictEqual(wave.markers.length, 3);
  assert.ok(g.ord.includes(wave));
});

test('Augmented Weapon Relays shift before other gunnery modifiers', () => {
  const g = fresh(120);
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  const target = g.aliveOf('B')[0];
  const weapon = ship.profile.weapons.find(w => w.type === 'battery');
  ship.gift = global.BFG.MECHANICUS_GIFTS[6];
  ship.x = 20; ship.y = 30;
  target.x = 40; target.y = 30; target.heading = Math.PI;
  g.addBlast(target.x, target.y);
  let diceUsed = -1;
  g.dice.pool = n => { diceUsed = n; return Array(n).fill(1); };
  drain(g.fireBattery(ship, weapon, target));
  // Rulebook s. 62: capital closing = sarake 1, relays → 0, blast marker → 1 (FP 6 → 4D6)
  assert.strictEqual(diceUsed, 4, 'relays shift closing column left first, then Blast Marker shifts right');
});

test('experimental dorsal-lance sixes bypass shields', () => {
  const g = fresh(121);
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  const target = g.aliveOf('B')[0];
  const weapon = ship.profile.weapons.find(w => w.type === 'lance');
  ship.experiment = { improve: global.BFG.EXPERIMENT_IMPROVE[6], side: global.BFG.EXPERIMENT_SIDE[5] };
  g.dice.pool = () => [6];
  const before = target.hits;
  drain(g.fireLance(ship, weapon, target));
  assert.strictEqual(target.hits, before - 1);
  assert.strictEqual(g.blastContactRaw(target), 0);
});

test('crippled Fleet Defence Turrets can still protect another ship', () => {
  const g = fresh(122);
  const target = g.aliveOf('A').find(s => s.key === 'dictator');
  const donor = g.aliveOf('A').find(s => s.key === 'gothic');
  donor.gift = global.BFG.MECHANICUS_GIFTS[4];
  donor.hits = donor.hitsMax / 2;
  target.x = 30; target.y = 30; donor.x = 40; donor.y = 30;
  const pool = g.turretPool(target, 'torp');
  assert.strictEqual(pool.extra, 2);
});

test('Brace lasts through the end of the next own turn', () => {
  const g = fresh(13);
  const target = g.aliveOf('A')[0];
  const attacker = g.aliveOf('B')[0];
  installAI({ wantsBrace: () => true });
  g.d66 = () => 2;
  drain(g.offerBrace(target, attacker));
  assert.strictEqual(target.braceLock, true);
  drain(g.endPhase('B'));
  assert.strictEqual(target.braceLock, true);
  g.fleetTurnSerial.A++;
  drain(g.endPhase('A'));
  assert.strictEqual(target.braceLock, false);
});

test('both players repair in every End Phase', () => {
  const g = fresh(14);
  const enemy = g.aliveOf('B')[0];
  enemy.crits = [{ key: 'fire', name: 'Fire!', repairable: true }];
  g.d6 = () => 6;
  drain(g.endPhase('A'));
  assert.strictEqual(enemy.crits.length, 0);
});

test('a newly tied boarding action resolves only once in that End Phase', () => {
  const g = fresh(15);
  const a = g.aliveOf('A')[0];
  const b = g.aliveOf('B')[0];
  a.x = b.x = 40; a.y = b.y = 30;
  a.hits = 8; b.hits = 6; b.turretsMax = 1; a.boardTarget = b;
  g.d6 = () => 3;
  drain(g.endPhase('A'));
  const count = g.logLines.filter(x => x.text.includes('BOARDING ACTION') || x.text.includes('Boarding jatkuu')).length;
  assert.strictEqual(count, 1);

  g.logLines.length = 0;
  drain(g.endPhase('B'));
  const continued = g.logLines.find(x => x.text.includes('Boarding jatkuu'));
  assert.ok(continued && continued.text.includes(a.short + ' (arvo'),
    'the original attacker must remain the attacker in later End Phases');

  const rolls = [4, 3, 1, 1];
  g.d6 = () => rolls.shift() ?? 1;
  drain(g.endPhase('A'));
  assert.strictEqual(a.grappledWith, b, 'a non-tied later round must not release a surviving grapple');
});

test('boarding criticals are caused by, not suffered by, the table side', () => {
  const g = fresh(16);
  const winner = g.aliveOf('A')[0];
  const loser = g.aliveOf('B')[0];
  winner.hits = 8; loser.hits = 6; loser.turretsMax = 1;
  const rolls = [6, 4, 4, 1, 1, 1];
  g.d6 = () => rolls.shift() ?? 1;
  drain(g.boardingAction(winner, loser));
  assert.ok(loser.crits.length > 0, 'winner should cause the critical to the loser');
  assert.strictEqual(winner.crits.length, 0);
});

test('Overwhelmed boarding result causes an automatic critical', () => {
  const g = fresh(17);
  const winner = g.aliveOf('A')[0];
  const loser = g.aliveOf('B')[0];
  winner.hits = winner.hitsMax = 40;
  loser.hits = loser.hitsMax = 10; loser.turretsMax = 0;
  const rolls = [6, 1, 1, 1, 1];
  g.d6 = () => rolls.shift() ?? 1;
  drain(g.boardingAction(winner, loser));
  assert.ok(loser.crits.length > 0, 'Overwhelmed must inflict its automatic critical');
});

test('Cruiser Clash scores damage plus destroyed, never crippled plus destroyed', () => {
  const g = fresh(18);
  const attacker = g.aliveOf('A')[0];
  const target = g.aliveOf('B')[0];
  target.hitsMax = target.hits = 8;
  g.d6 = () => 1; g.d66 = () => 2;
  drain(g.damage(target, 4, attacker, 'test'));
  drain(g.damage(target, 4, attacker, 'test'));
  assert.strictEqual(g.vp.A, 11);
});

test('launched ordnance survives its carrier becoming a hulk', () => {
  const g = fresh(19);
  const owner = g.aliveOf('A')[0];
  g.ord = [{ kind: 'craft', id: 'test-craft', fleet: owner.fleet, owner: owner.id,
    markers: [{ craft: 'fury' }] }];
  g.d66 = () => 2;
  drain(g.catastrophic(owner, g.aliveOf('B')[0]));
  assert.strictEqual(g.ord.length, 1);
});

test('Mimic Drive adds the official zero-VP transport profile', () => {
  let g;
  for (let seed = 1; seed <= 200; seed++) {
    const candidate = fresh(seed);
    if (candidate.subplot.key === 'mimic') { g = candidate; break; }
  }
  assert.ok(g, 'a Mimic Drive seed should be found');
  const mimic = g.mimicShip;
  assert.ok(mimic);
  assert.deepStrictEqual(
    [mimic.profile.type, mimic.hitsMax, mimic.speed(), mimic.turnDistance(), mimic.shieldsMax, mimic.turretsMax, mimic.ldBase],
    ['Escort', 1, 15, 0, 1, 1, mimic.ldBase]
  );
  assert.ok(mimic.ldBase >= 5 && mimic.ldBase <= 8);
  mimic.damageCredited.B = 1; mimic.dead = true;
  g.recalculateVP();
  assert.strictEqual(g.vp.B, 0);
  // Rulebook s. 62: escort closing = sarake 2 (Defences 0, capital closing 1)
  assert.strictEqual(global.BFG.baseColumn('closing', true), 2);
});

test('Phase 1–3 profile pool contains the project ships at checked point costs', () => {
  const P = global.BFG.PROFILES;
  assert.deepStrictEqual(
    [P.gothicTorp.points, P.lunar.points, P.cobra.points, P.oberon.points, P.firestorm.points],
    [215, 215, 30, 370, 40]
  );
  assert.deepStrictEqual(
    [P.hammer.points, P.onslaught.points, P.ravager.points, P.brute.points, P.dethdeala.points],
    [245, 35, 40, 25, 295]
  );
  assert.strictEqual(P.brute.ramDice, 4);
  assert.strictEqual(P.dethdeala.aafDice, 4);
});

test('custom fleet lists create the requested ships and dynamic point totals', () => {
  installAI();
  const fleets = {
    A: ['oberon', 'lunar', 'firestorm', 'firestorm'],
    B: ['dethdeala', 'kroozerGunz', 'brute', 'brute']
  };
  const g = new Game(401, { headless: true, fleets });
  assert.deepStrictEqual(g.fleetLists, fleets);
  assert.deepStrictEqual(g.fleetPoints, { A: 665, B: 500 });
  assert.strictEqual(g.of('A').filter(s => !s.mimic).length, 4);
  assert.strictEqual(g.of('B').length, 4);
});

test('variable launch capacity is D3+1 and stays fixed during the fleet turn', () => {
  installAI();
  const g = new Game(402, { headless: true,
    fleets: { A: ['dictator'], B: ['hammer'] } });
  const hammer = g.aliveOf('B')[0];
  const bay = hammer.profile.weapons.find(w => w.type === 'bay');
  g.d3 = () => 3;
  assert.strictEqual(g.bayStrength(hammer, bay), 4);
  g.d3 = () => 1;
  assert.strictEqual(g.bayStrength(hammer, bay), 4);
});

test('bombardment cannon damage checks criticals on 4+', () => {
  installAI();
  const g = new Game(403, { headless: true,
    fleets: { A: ['dictator'], B: ['dethdeala'] } });
  const target = g.aliveOf('A')[0], attacker = g.aliveOf('B')[0];
  let criticals = 0;
  g.d6 = () => 4;
  g.critical = function* () { criticals++; };
  drain(g.damage(target, 1, attacker, 'bombardment', 4));
  assert.strictEqual(criticals, 1);
});

test('terrain presets are explicit, cloned and deterministic', () => {
  installAI();
  const a = new Game(500, { headless: true, terrain: 'phase1' });
  const b = new Game(500, { headless: true, terrain: 'phase1' });
  assert.deepStrictEqual(a.terrain, b.terrain);
  assert.deepStrictEqual(a.terrain.map(t => t.type), ['asteroid', 'asteroid', 'gas', 'moon']);
  a.terrain[0].x = 999;
  assert.notStrictEqual(b.terrain[0].x, 999, 'each game must own its terrain objects');
  assert.strictEqual(new Game(500, { headless: true, terrain: 'unknown' }).terrainMode, 'open');
});

test('Primary Biosphere RNG follows Method 2 tables, sizes and one-planet limit', () => {
  const generate = global.BFG.generatePrimaryTerrain;
  assert.deepStrictEqual(generate(600), generate(600), 'same seed must reproduce the entire battlefield');
  const seen = { asteroid: 0, gas: 0, planet: 0, medium: 0, emptyBoard: 0 };
  for (let seed = 1; seed <= 600; seed++) {
    const out = generate(seed);
    const m = out.meta;
    assert.strictEqual(m.method, 'Method 2');
    assert.strictEqual(m.generator, 'Primary Biosphere');
    assert.strictEqual(m.areas.length, 2, '90x60 table has one full and one residual Method 2 area');
    assert.ok(m.sunward.roll >= 1 && m.sunward.roll <= 6);
    assert.strictEqual(m.sunward.edge,
      m.sunward.roll === 1 ? 'left' : m.sunward.roll <= 3 ? 'top' : m.sunward.roll <= 5 ? 'bottom' : 'right');
    assert.ok(out.terrain.filter(t => t.type === 'planet').length <= 1);
    if (!out.terrain.length) seen.emptyBoard++;

    for (const area of m.areas) {
      if (area.presenceRoll < 4) {
        assert.strictEqual(area.result, 'empty');
        assert.strictEqual(area.count, 0);
      } else {
        assert.ok(area.generatorRolls.length >= 1);
        assert.ok(['asteroid', 'gas', 'planet'].includes(area.result));
        assert.strictEqual(area.count, area.requestedCount, 'every generated feature must fit without overlap');
      }
    }
    for (const t of out.terrain) {
      if (t.type === 'asteroid') {
        seen.asteroid++;
        assert.ok([5, 10, 15].includes(t.rx * 2));
        assert.ok([5, 10, 15].includes(t.ry * 2));
      } else if (t.type === 'gas') {
        seen.gas++;
        assert.ok([5, 10, 15, 20, 25, 30].includes(t.rx * 2));
        assert.ok([2, 4, 6, 8, 10, 12].includes(t.ry * 2));
      } else if (t.type === 'planet') {
        seen.planet++;
        assert.ok([10, 20].includes(t.rx * 2));
        if (t.sizeClass === 'medium') { seen.medium++; assert.strictEqual(t.gravity, 15); }
        else assert.strictEqual(t.gravity, 10);
      }
      if (t.type === 'asteroid' || t.type === 'gas') {
        const expected = (m.sunward.edge === 'left' || m.sunward.edge === 'right') ? Math.PI / 2 : 0;
        assert.strictEqual(t.angle, expected, 'bands must run parallel to the sunward edge');
      }
    }
  }
  assert.ok(seen.asteroid > 0 && seen.gas > 0 && seen.planet > 0 && seen.medium > 0 && seen.emptyBoard > 0,
    'the test seeds must cover every Primary Biosphere outcome');
});

test('gas cloud is exactly one virtual Blast Marker at contact', () => {
  installAI();
  const g = new Game(501, { headless: true, terrain: 'phase1' });
  const ship = g.aliveOf('A')[0];
  const gas = g.terrain.find(t => t.type === 'gas');
  ship.x = gas.x; ship.y = gas.y;
  assert.strictEqual(g.blastContactRaw(ship), 1);
  g.addBlast(ship.x, ship.y);
  assert.strictEqual(g.blastContactRaw(ship), 2);
});

test('asteroid field blocks outside fire but permits fire within the same field', () => {
  installAI();
  const g = new Game(502, { headless: true, terrain: 'training' });
  const field = g.terrain.find(t => t.type === 'asteroid');
  const a = g.aliveOf('A')[0], o = g.aliveOf('B')[0];
  a.x = field.x - field.rx - 5; a.y = field.y;
  o.x = field.x + field.rx + 5; o.y = field.y;
  assert.strictEqual(g.terrainBlocksLos(a, o), true);
  a.x = field.x - 2; o.x = field.x + 2;
  assert.strictEqual(g.sameAsteroid(a, o), field);
  assert.strictEqual(g.terrainBlocksLos(a, o), false);
});

test('failed asteroid navigation uses shields without creating Blast Markers', () => {
  installAI();
  const g = new Game(503, { headless: true, terrain: 'training' });
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  const field = g.terrain.find(t => t.type === 'asteroid');
  const beforeHits = ship.hits;
  g.dice.nd6 = () => 12;
  g.d6 = () => 3;
  drain(g.navigateAsteroid(ship, field, false));
  assert.strictEqual(ship.hits, beforeHits - 1, 'two shields absorb two of three impacts');
  assert.strictEqual(g.blast.length, 0, 'asteroid impacts never place Blast Markers');
});

test('moon gravity turn works under Lock On and always turns toward the moon', () => {
  installAI();
  const g = new Game(504, { headless: true, terrain: 'training' });
  const ship = g.aliveOf('A')[0], moon = g.terrain.find(t => t.type === 'moon');
  ship.x = moon.x - 8; ship.y = moon.y; ship.heading = Math.PI / 2; ship.orders = 'lock';
  const turned = g.gravityTurn(ship, 0);
  assert.ok(Math.abs(turned + Math.PI / 4) < 1e-9);
  assert.ok(Math.abs(ship.heading - Math.PI / 4) < 1e-9);
});

test('torpedoes detonate when they strike an asteroid field', () => {
  installAI();
  const g = new Game(505, { headless: true, terrain: 'training' });
  const field = g.terrain.find(t => t.type === 'asteroid');
  const torp = { kind: 'torp', id: 'terrain-torp', fleet: 'A', owner: 'none',
    x: field.x - field.rx - 4, y: field.y, heading: 0, speed: 12, str: 4, attacked: {} };
  g.ord = [torp];
  drain(g.moveOrdnance(torp));
  assert.strictEqual(g.ord.includes(torp), false);
});

test('generated planets block fire, destroy torpedoes and provide a gravity well', () => {
  installAI();
  const g = new Game(16, { headless: true, terrain: 'random' });
  const planet = g.terrain.find(t => t.type === 'planet');
  assert.ok(planet && planet.sizeClass === 'medium');
  assert.strictEqual(planet.gravity, 15);
  const a = { id: 'a', x: planet.x - planet.rx - 3, y: planet.y };
  const b = { id: 'b', x: planet.x + planet.rx + 3, y: planet.y };
  assert.strictEqual(g.terrainBlocksLos(a, b), true);
  assert.strictEqual(g.terrainContains(planet, { x: planet.x + planet.rx + 14, y: planet.y }, planet.gravity), true);

  for (const ship of g.ships) ship.dead = true;
  const torp = { kind: 'torp', id: 'planet-torp', fleet: 'A', owner: 'none',
    x: planet.x + planet.rx + 3, y: planet.y, heading: Math.PI, speed: 8, str: 4, attacked: {} };
  g.ord = [torp];
  drain(g.moveOrdnance(torp));
  assert.strictEqual(g.ord.includes(torp), false);
});

/* ============================================================ PAKETTI E1a
   Yleinen ammunta ja ordnance (handoff/speksit/KORJAUSLISTA.md, luku E1a). */

/** Peli valituilla laivastoilla ja faktioilla, tekoäly tynkänä. */
function custom(seed, A, B, factionA, factionB, extra) {
  installAI();
  return new Game(seed, Object.assign({ headless: true,
    factions: { A: factionA, B: factionB }, fleets: { A, B } }, extra || {}));
}
/** Pitää vain annetut alukset pelissä; muut merkitään kuolleiksi. */
function isolate(g, keep) {
  const ids = new Set(keep.map(s => s.id));
  for (const s of g.ships) if (!ids.has(s.id)) s.dead = true;
}
/** d6-jono testeihin; jonon loputtua 1. */
function rollQueue(g, rolls) {
  const q = rolls.slice();
  g.d6 = () => (q.length ? q.shift() : 1);
  return q;
}

/* --- A2-L1: gunnery-sarakkeet ------------------------------------------- */
test('E1a A2-L1: gunnery-sarakkeet Defences 0, capital 1/2/3, escort 2/3/4 (Rulebook s. 62)', () => {
  const bc = global.BFG.baseColumn;
  assert.deepStrictEqual(['closing', 'away', 'abeam'].map(o => bc(o, false)), [1, 2, 3]);
  assert.deepStrictEqual(['closing', 'away', 'abeam'].map(o => bc(o, true)), [2, 3, 4]);
  assert.strictEqual(bc('abeam', true, true), 0, 'Defences ei riipu aspektista');
  assert.strictEqual(global.BFG.ORDNANCE_COLUMN, 4);
  // s. 62 taulukon rivi FP 10: Defences | cap closing | cap away | cap abeam | escort abeam/ordnance
  assert.deepStrictEqual([0, 1, 2, 3, 4].map(c => global.BFG.gunneryDice(10, c)), [9, 7, 5, 4, 2]);
});

test('E1a A2-L1: kirjan esimerkki FP 10 closing capital 7D6, alle 15 cm 9D6, yli 30 cm 5D6 (Rulebook s. 61-62)', () => {
  const g = fresh(130);
  const ship = g.aliveOf('B')[0];
  const target = g.aliveOf('A').find(s => s.key === 'dictator');
  isolate(g, [ship, target]);
  const w = { type: 'battery', fp: 10, range: 60, arc: 'ALL', name: 'testipatteri' };
  const used = [];
  g.dice.pool = n => { used.push(n); return Array(n).fill(1); };
  for (const d of [20, 10, 40]) {
    ship.x = 10; ship.y = 30; ship.heading = 0;
    target.x = 10 + d; target.y = 30; target.heading = Math.PI;      // keula ampujaa kohti = closing
    drain(g.fireBattery(ship, w, target));
  }
  assert.deepStrictEqual(used, [7, 9, 5]);
});

test('E1a A2-L1: escort abeam on Ordnance-sarake, alle 5 cm liikkunut on Defences (Rulebook s. 62)', () => {
  const g = custom(1301, ['dictator'], ['brute'], 'admech', 'ork');
  const ship = g.aliveOf('A')[0], escort = g.aliveOf('B')[0];
  const w = { type: 'battery', fp: 10, range: 60, arc: 'ALL', name: 'testipatteri' };
  const used = [];
  g.dice.pool = n => { used.push(n); return Array(n).fill(1); };
  ship.x = 10; ship.y = 30; ship.heading = 0;
  escort.x = 30; escort.y = 30; escort.heading = Math.PI / 2;        // kylki ampujaan = abeam
  drain(g.fireBattery(ship, w, escort));                             // escort abeam = sarake 4 → 2D6
  escort.movedThisTurn = 4;
  drain(g.fireBattery(ship, w, escort));                             // alle 5 cm → Defences 0 → 9D6
  escort.movedThisTurn = 5;
  drain(g.fireBattery(ship, w, escort));                             // 5 cm riittää → 2D6
  assert.deepStrictEqual(used, [2, 9, 2]);
});

/* --- A2-L3 + A2-L18: boarding-torpedot ------------------------------------ */
test('E1a A2-L3: boarding-torpedo ohittaa omat alukset ja hylyt, tavallinen torpedo ei (Rulebook s. 76, 78)', () => {
  const g = fresh(131);
  const friend = g.aliveOf('B')[0];
  const [enemy, hulk] = g.aliveOf('A');
  isolate(g, [friend, enemy, hulk]);
  friend.x = 20; friend.y = 30; hulk.x = 30; hulk.y = 30; hulk.hulk = true;
  enemy.x = 40; enemy.y = 30; enemy.turretsMax = 0;
  const hnr = [];
  g.hitAndRun = function* (t) { hnr.push(t.id); };
  g.d6 = () => 6;
  const bt = { kind: 'torp', id: 'bt', fleet: 'B', owner: null, x: 12, y: 30, heading: 0,
    speed: 30, str: 2, attacked: {}, boarding: true, launchPhase: 99 };
  g.ord = [bt];
  drain(g.moveOrdnance(bt));
  assert.ok(!(friend.id in bt.attacked), 'oma alus ei saa joutua hyökkäyksen kohteeksi');
  assert.ok(!(hulk.id in bt.attacked), 'hylky ohitetaan');
  assert.deepStrictEqual(hnr, [enemy.id, enemy.id], 'jokainen osuma on H&R vihollista vastaan (s. 78, 92)');

  const g2 = fresh(1311);
  const f2 = g2.aliveOf('B')[0];
  isolate(g2, [f2]);
  f2.x = 20; f2.y = 30; f2.turretsMax = 0;
  g2.d6 = () => 1;
  const t2 = { kind: 'torp', id: 'tt', fleet: 'B', owner: null, x: 12, y: 30, heading: 0,
    speed: 30, str: 2, attacked: {} };
  g2.ord = [t2];
  drain(g2.moveOrdnance(t2));
  assert.ok(f2.id in t2.attacked, 'tavallinen torpedo hyökkää myös omaan (s. 76 "friend or foe")');
});

test('E1a A2-L3: oma hävittäjä ei poista omaa boarding-torpedoa, mutta poistaa tavallisen (Rulebook s. 78, 81)', () => {
  for (const boarding of [true, false]) {
    const g = fresh(132);
    isolate(g, []);
    const torp = { kind: 'torp', id: 'own-t', fleet: 'A', owner: null, x: 10, y: 10, heading: 0,
      speed: 4, str: 4, attacked: {}, boarding, launchPhase: 99 };
    const wave = { kind: 'craft', id: 'own-f', fleet: 'A', owner: null, x: 12, y: 10, px: 12, py: 10,
      markers: [{ craft: 'fury' }], mission: 'strike', speed: 1, targetId: null };
    g.ord = [torp, wave];
    drain(g.moveOrdnance(torp));
    assert.strictEqual(g.ord.includes(torp), boarding, boarding ? 'boarding-torpedo jää' : 'tavallinen torpedo tuhoutuu');
    assert.strictEqual(wave.markers.length, boarding ? 1 : 0);
  }
});

test('E1a A2-L18: boarding-torpedo kääntyy 45° ordnance-vaiheen alussa, ei laukaisuvaiheessa (Rulebook s. 78)', () => {
  const g = fresh(133);
  const enemy = g.aliveOf('B')[0];
  isolate(g, [enemy]);
  enemy.x = 20; enemy.y = 50;                                        // suunta ~76°
  const torp = () => ({ kind: 'torp', id: 'bt-turn', fleet: 'A', owner: null, x: 10, y: 10, heading: 0,
    speed: 1, str: 4, attacked: {}, boarding: true, launchPhase: 3 });
  const a = torp();
  g.ord = [a]; g.ordnancePhaseSerial = 3;
  drain(g.moveOrdnance(a));
  assert.strictEqual(a.heading, 0, 'laukaisuvaiheessa ei käännetä');
  const b = torp();
  g.ord = [b]; g.ordnancePhaseSerial = 4;
  drain(g.moveOrdnance(b));
  assert.ok(Math.abs(b.heading - Math.PI / 4) < 1e-9, 'käännös enintään 45°');
  const c = Object.assign(torp(), { boarding: false });
  g.ord = [c];
  drain(g.moveOrdnance(c));
  assert.strictEqual(c.heading, 0, 'tavallinen torpedo ei käänny (s. 76)');
});

/* --- A1-L6 / A2-L4: kapasiteetti ------------------------------------------ */
test('E1a A2-L4: kapasiteetin pudotessa lennossa olevat koneet jäävät, uutta ei laukaista (Rulebook s. 73)', () => {
  const g = fresh(134);
  const carrier = g.aliveOf('A').find(s => s.key === 'dictator');
  const enemy = g.aliveOf('B')[0];
  isolate(g, [carrier, enemy]);
  carrier.x = 10; carrier.y = 10; enemy.x = 80; enemy.y = 50;
  const wave = { kind: 'craft', id: 'swarm', fleet: 'A', owner: carrier.id, x: 40, y: 50, px: 40, py: 50,
    markers: [1, 2, 3, 4].map(() => ({ craft: 'fury' })), targetId: enemy.id, mission: 'strike', speed: 1 };
  g.ord = [wave];
  carrier.hits = 3;                                                  // crippled → kapasiteetti 4 → 2
  assert.strictEqual(g.launchCapacity('A'), 2);
  drain(g.ordnancePhase('A'));
  drain(g.endPhase('A'));
  assert.strictEqual(wave.markers.length, 4, 'pakkopoistoa ei ole (s. 73)');
  installAI({ craftPlan: () => ({ mix: ['starhawk'], target: enemy }) });
  carrier.bayLoaded = true;
  drain(g.launchOrdnance(carrier));
  assert.strictEqual(g.ord.length, 1, 'yli kapasiteetin ei laukaista');
  assert.strictEqual(carrier.bayLoaded, true);
});

test('E1a A1-L6: orkkien muuttuva kapasiteetti poistaa ylimäärän vasta vuoron lopussa (Fleets s. 359)', () => {
  const g = custom(135, ['dictator'], ['hammer'], 'admech', 'ork');
  const hammer = g.aliveOf('B')[0], enemy = g.aliveOf('A')[0];
  hammer.x = 10; hammer.y = 10; enemy.x = 85; enemy.y = 55;
  g.d3 = () => 1;
  const wave = { kind: 'craft', id: 'ork-swarm', fleet: 'B', owner: hammer.id, x: 40, y: 50, px: 40, py: 50,
    markers: [1, 2, 3, 4, 5, 6].map(() => ({ craft: 'fightabomma' })), targetId: enemy.id, mission: 'strike', speed: 1 };
  g.ord = [wave];
  drain(g.ordnancePhase('B'));
  const cap = g.launchCapacity('B');
  assert.ok(cap < 6);
  assert.strictEqual(wave.markers.length, 6, 'ordnance-vaiheessa ylimäärä vielä lentää');
  drain(g.endPhase('B'));
  assert.strictEqual(g.ord.filter(o => o.kind === 'craft').reduce((n, o) => n + o.markers.length, 0), cap,
    '"use \'em or lose \'em" vuoron lopussa');
});

/* --- A2-L5: holofield ja reactive hull muita vauriolähteitä vastaan -------- */
test('E1a A2-L5: holofield pelastaa torpedo-osumat (Fleets s. 303)', () => {
  const g = custom(136, ['eldar_eclipse_class_cruiser'], ['dictator'], 'eldar', 'admech');
  const eldar = g.aliveOf('A')[0];
  isolate(g, [eldar]);
  eldar.x = 30; eldar.y = 30;
  const torp = { kind: 'torp', id: 'holo-t', fleet: 'B', owner: null, x: 30, y: 30, heading: 0,
    speed: 30, str: 3, attacked: {} };
  g.ord = [torp];
  rollQueue(g, [6, 6, 6, /* holofield */ 2, 1, 2, /* krit */ 1]);
  drain(g.ordnanceVsShip(torp, eldar));
  assert.strictEqual(eldar.hits, eldar.hitsMax - 1, 'kaksi kolmesta osumasta torjuttiin 2+:lla');
  assert.strictEqual(g.blast.length, 2, 'jokainen torjunta jättää blast markerin');
});

test('E1a A2-L5: reactive hull pelastaa pommittajien osumat (Fleets s. 402)', () => {
  const g = custom(1361, ['necron_scythe_class_harvest_ship'], ['dictator'], 'necron', 'admech');
  const necron = g.aliveOf('A')[0];
  isolate(g, [necron]);
  necron.x = 30; necron.y = 30;
  const wave = { kind: 'craft', id: 'bombers', fleet: 'B', owner: null, x: 30, y: 30,
    markers: [{ craft: 'starhawk' }], mission: 'strike', speed: 20 };
  g.ord = [wave];
  // turretit 3 × huti, pommittaja D6 = 6 − 3 turrettia = 3 hyökkäystä, 3 osumaa 6+,
  // reactive 5+: 5, 1, 6 → yksi läpi, kriitti 1
  rollQueue(g, [1, 1, 1, 6, 6, 6, 6, 5, 1, 6, 1]);
  drain(g.ordnanceVsShip(wave, necron));
  assert.strictEqual(necron.hits, necron.hitsMax - 1);
});

test('E1a A2-L5: holofield torjuu rammausyrityksen yhdellä heitolla (Fleets s. 303)', () => {
  const g = custom(137, ['eldar_eclipse_class_cruiser'], ['dictator'], 'eldar', 'admech');
  const eldar = g.aliveOf('A')[0], rammer = g.aliveOf('B')[0];
  eldar.x = 30; eldar.y = 30; rammer.x = 27; rammer.y = 30; rammer.heading = 0;
  rammer.ramPrecheck = { roll: 2, dice: 2 };
  let rolls = 0;
  g.d6 = () => { rolls++; return 2; };
  drain(g.resolveRam(rammer, eldar));
  assert.strictEqual(rolls, 1, 'yksi pelastusheitto yritystä kohti, ei per osuma');
  assert.strictEqual(eldar.hits, eldar.hitsMax);
  assert.strictEqual(rammer.hits, rammer.hitsMax, 'torjuttu yritys ei aiheuta vastaiskua (TULKINNAT.md)');
});

test('E1a (tarkastus UUSI-3): Eldar päättää Bracen ENNEN holofield-pelastusta rammausta vastaan (Fleets s. 304)', () => {
  const g = custom(1372, ['eldar_eclipse_class_cruiser'], ['dictator'], 'eldar', 'admech');
  const eldar = g.aliveOf('A')[0], rammer = g.aliveOf('B')[0];
  eldar.x = 30; eldar.y = 30; rammer.x = 27; rammer.y = 30; rammer.heading = 0;
  rammer.ramPrecheck = { roll: 2, dice: 2 };
  const order = [];
  installAI({ wantsBrace: (_g, t) => { order.push('brace:' + t.short); return t === eldar; } });
  g.d66 = () => 2;
  g.d6 = () => { order.push('d6'); return 6; };
  drain(g.resolveRam(rammer, eldar));
  assert.strictEqual(order[0], 'brace:' + eldar.short, 'Brace-päätös tehdään ennen pelastusheittoa: ' + order.join(','));
  assert.strictEqual(eldar.orders, 'brace');
  assert.strictEqual(eldar.hits, eldar.hitsMax, 'pelastus torjui yrityksen');
});

test('E1a A2-L5: reactive hull pelastaa rammausosumat per osuma (Fleets s. 402)', () => {
  const g = custom(1371, ['necron_scythe_class_harvest_ship'], ['dictator'], 'necron', 'admech');
  const necron = g.aliveOf('A')[0], rammer = g.aliveOf('B')[0];
  necron.x = 30; necron.y = 30; necron.heading = 0; rammer.x = 27; rammer.y = 30; rammer.heading = 0;
  rammer.ramPrecheck = { roll: 2, dice: 2 };
  // 8 rammausnoppaa 6:lla → 8 osumaa; reactive 5+: neljä torjuu; kriitit ja vastaisku 1:llä
  rollQueue(g, [6, 6, 6, 6, 6, 6, 6, 6, 5, 5, 5, 5, 1, 1, 1, 1]);
  drain(g.resolveRam(rammer, necron));
  assert.strictEqual(necron.hits, necron.hitsMax - 4);
});

/* --- A2-L17: Brace kontaktiaseita vastaan --------------------------------- */
test('E1a A2-L17: Brace tarjotaan feeder tentaclesia vastaan, ja holofield pelastaa vauriopisteen (Rulebook s. 47, Fleets s. 303, 419)', () => {
  const g = custom(138, ['tyranid_vanguard_drone_ship'], ['eldar_eclipse_class_cruiser'], 'tyranid', 'eldar');
  const drone = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  drone.x = 30; drone.y = 30; foe.x = 33; foe.y = 30;
  installAI({ wantsBrace: () => true });
  g.d66 = () => 2;
  // tentacles D6 = 4 → vauriopiste + H&R; holofield 1 (ei torju), Brace 4 torjuu; H&R:n holofield 2 torjuu
  rollQueue(g, [4, 1, 4, 2]);
  drain(g.contactWeapons(drone));
  assert.strictEqual(foe.orders, 'brace', 'kohde sai braceata ennen kontaktiaseen heittoa');
  assert.strictEqual(foe.hits, foe.hitsMax);
});

/* --- A2-L13: Combat Air Patrol --------------------------------------------- */
function capWave(host, n, extra) {
  return Object.assign({ kind: 'craft', id: 'cap-' + host.id, fleet: host.fleet, owner: host.id,
    x: host.x, y: host.y, px: host.x, py: host.y, markers: Array.from({ length: n }, () => ({ craft: 'fury' })),
    mission: 'cap', hostId: host.id, capAttached: true, targetId: null, speed: 30 }, extra || {});
}

test('E1a A2-L13: CAP tuhoaa torpedosalvon yhden laivueen hinnalla (Rulebook s. 81-82)', () => {
  const g = fresh(139);
  const host = g.aliveOf('A').find(s => s.key === 'dictator');
  isolate(g, [host]);
  const cap = capWave(host, 2);
  const torp = { kind: 'torp', id: 'cap-t', fleet: 'B', owner: null, x: host.x, y: host.y, heading: 0,
    speed: 30, str: 6, attacked: {} };
  g.ord = [cap, torp];
  g.d6 = () => 6;
  drain(g.ordnanceVsShip(torp, host));
  assert.ok(!g.ord.includes(torp), 'salvo poistuu kokonaan');
  assert.strictEqual(cap.markers.length, 1, 'yksi CAP-markeri kuluu');
  assert.strictEqual(host.hits, host.hitsMax);
});

test('E1a A2-L13: CAP ei teleporttaa — se lentää isännän luo nopeutensa verran (Rulebook s. 81-82)', () => {
  const g = fresh(140);
  const host = g.aliveOf('A').find(s => s.key === 'gothic');
  isolate(g, [host]);
  host.x = 70; host.y = 30; host.heading = 0;
  const cap = capWave(host, 2, { x: 20, y: 30, px: 20, py: 30, capAttached: false });
  g.ord = [cap];
  drain(g.moveOrdnance(cap));
  assert.ok(Math.abs(cap.x - 50) < 1e-6, 'siirtyi tasan 30 cm');
  assert.strictEqual(cap.capAttached, false);
  drain(g.moveOrdnance(cap));
  assert.strictEqual(cap.capAttached, true, 'pohjakontaktissa CAP asettuu isäntään');
  const x0 = cap.x;
  drain(g.moveOrdnance(cap));
  assert.strictEqual(cap.x, x0, 'kiinnittynyt CAP ei liiku ordnance-vaiheessa');
  host.orders = null;
  drain(g.executeMove(host, { heading: 0, dist: 10 }));
  assert.ok(Math.abs(cap.x - (host.x - global.BFG.SIZES.base - global.BFG.SIZES.craft)) < 1e-6, 'CAP liikkuu isännän mukana');
});

test('E1a A2-L13: CAP poistaa saattohävittäjät ensin, eivätkä ne anna suppressionia (Rulebook s. 83, 85)', () => {
  const g = fresh(141);
  const host = g.aliveOf('A').find(s => s.key === 'dictator');
  isolate(g, [host]);
  const cap = capWave(host, 1);
  const wave = { kind: 'craft', id: 'strike', fleet: 'B', owner: null, x: host.x, y: host.y,
    markers: [{ craft: 'starhawk' }, { craft: 'fury' }, { craft: 'starhawk' }], mission: 'strike', speed: 20 };
  g.ord = [cap, wave];
  g.d6 = () => 1;
  drain(g.ordnanceVsShip(wave, host));
  assert.ok(g.logLines.some(l => l.text.includes('Combat Air Patrol torjui 1 laivuetta')));
  assert.ok(!g.logLines.some(l => l.text.includes('fighter suppression')),
    'CAP:n torjuma hävittäjä ei anna suppression-bonusta (s. 83)');
  const run = g.logLines.find(l => l.text.includes('pommituslaivuetta'));
  assert.ok(run && run.text.startsWith('✈ 2 pommituslaivuetta'), 'molemmat pommittajat jäivät, hävittäjä kului');
});

test('E1a (tarkastus UUSI-4): CAP poistaa hävittäjänä toimivan ennen pommittajaa, kuten hävittäjä-vs-aalto (Rulebook s. 85, T-E1a-8)', () => {
  for (const mix of [['fightabomma', 'starhawk'], ['starhawk', 'fightabomma'], ['starhawk', 'shark', 'fightabomma']]) {
    const g = fresh(1411);
    const host = g.aliveOf('A').find(s => s.key === 'dictator');
    isolate(g, [host]);
    const cap = capWave(host, 1);
    const wave = { kind: 'craft', id: 'strike', fleet: 'B', owner: null, x: host.x, y: host.y,
      markers: mix.map(c => ({ craft: c })), mission: 'strike', speed: 20 };
    g.ord = [cap, wave];
    drain(g.capIntercept(host, wave));
    assert.ok(!wave.markers.some(m => m.craft === 'fightabomma'), mix.join('+') + ': fighta-bomma kului ensin');
    assert.strictEqual(wave.markers.length, mix.length - 1);
  }
});

test('E1a A2-L13: CAP vapautuu oman liikevaiheen alussa ja isännän kuoltua jatkaa itsenäisenä (Rulebook s. 81-82)', () => {
  const g = fresh(142);
  const host = g.aliveOf('A').find(s => s.key === 'dictator');
  const enemy = g.aliveOf('B')[0];
  isolate(g, [host, enemy]);
  const cap = capWave(host, 2);
  const enemyTorp = { kind: 'torp', id: 'far-t', fleet: 'B', owner: null, x: 80, y: 50, heading: 0, speed: 30, str: 4, attacked: {} };
  g.ord = [cap, enemyTorp];
  drain(g.capRelease('A'));
  assert.strictEqual(cap.mission, 'cap', 'ilman tekoälyn päätöstä CAP pysyy');
  installAI({ releaseCap: () => ({ intercept: enemyTorp }) });
  drain(g.capRelease('A'));
  assert.strictEqual(cap.mission, 'intercept');
  assert.strictEqual(cap.capAttached, false);
  assert.strictEqual(cap.interceptId, enemyTorp.id);

  const g2 = fresh(1421);
  const host2 = g2.aliveOf('A').find(s => s.key === 'dictator');
  const cap2 = capWave(host2, 2);
  g2.ord = [cap2];
  host2.hulk = true;
  drain(g2.moveOrdnance(cap2));
  assert.ok(g2.ord.includes(cap2), 'isännän tuhoutuminen ei poista CAP-markereita');
  assert.notStrictEqual(cap2.mission, 'cap');
});

test('E1a A2-L13: suora osuma CAP:iin poistaa yhden markerin, ei koko ryhmää (Rulebook s. 81)', () => {
  const g = fresh(143);
  const host = g.aliveOf('A').find(s => s.key === 'dictator');
  const shooter = g.aliveOf('A').find(s => s.key === 'gothic');
  const cap = capWave(host, 3, { fleet: 'B', hostId: host.id });
  g.ord = [cap];
  g.dice.pool = () => [6];
  drain(g.fireAtOrdnance(shooter, shooter.profile.weapons.find(w => w.type === 'lance'), cap));
  assert.strictEqual(cap.markers.length, 2);
  assert.ok(g.ord.includes(cap));
});

test('E1a (tarkastus UUSI-1): tilannepöydän editori siirtää CAP:n isäntäviittauksen (Rulebook s. 81-82; 07_TILANNETYOKALU)', () => {
  if (!global.BFGTilanne) {
    vm.runInThisContext(fs.readFileSync(path.join(root, 'js', 'tilanne.js'), 'utf8'), { filename: 'tilanne.js' });
  }
  const T = global.BFGTilanne;
  const make = () => ({
    table: { w: 90, h: 60, zone: 15 }, turn: 2, active: 'A', phase: 'move',
    ships: [
      { key: 'dictator', fleet: 'A', name: 'Kantaja', x: 20, y: 20, heading: 0 },
      { key: 'gothic', fleet: 'A', name: 'Väli', x: 20, y: 40, heading: 0 },
      { key: 'brute', fleet: 'B', name: 'Vihollinen', x: 70, y: 30, heading: 180, grappledWith: 3, grappleAttacker: true },
      { key: 'gothic', fleet: 'A', name: 'Isäntä', x: 30, y: 30, heading: 0, grappledWith: 2 }
    ],
    ordnance: [
      { kind: 'craft', fleet: 'A', owner: 0, craft: ['fury', 'fury'], x: 30, y: 33,
        mission: 'cap', host: 3, capAttached: true }
    ]
  });
  const capHostName = (sc) => {
    installAI();
    const g = new Game(1, { headless: true, scenario: sc });
    const w = g.ord.find(o => o.kind === 'craft');
    const host = w && g.ships.find(s => s.id === w.hostId);
    return { mission: w.mission, host: host ? host.name : null, attached: w.capAttached };
  };
  assert.deepStrictEqual(capHostName(make()), { mission: 'cap', host: 'Isäntä', attached: true });

  // aluksen poisto listan keskeltä: isäntä siirtyy indeksistä 3 indeksiin 2
  const a = T.removeScenarioShip(make(), 1);
  assert.strictEqual(a.ordnance[0].host, 2);
  assert.strictEqual(a.ships[1].grappledWith, 2);
  assert.strictEqual(a.ships[2].grappledWith, 1);
  assert.deepStrictEqual(capHostName(a), { mission: 'cap', host: 'Isäntä', attached: true });

  // isännän poisto: viittaus nollautuu eikä osoita väärään alukseen
  const b = T.removeScenarioShip(make(), 3);
  assert.strictEqual(b.ordnance[0].host, null);
  assert.strictEqual(b.ordnance[0].capAttached, false);
  assert.strictEqual(b.ships[2].grappledWith, null);
  assert.strictEqual(b.ships[2].grappleAttacker, false);

  // tuntematon avain latauksessa (siivoaTilanne): sama siirto
  const c = make();
  c.ships.unshift({ key: 'ei_tallaista_alusta', fleet: 'A', x: 1, y: 1 });
  c.ordnance[0].owner = 1; c.ordnance[0].host = 4;
  c.ships[3].grappledWith = 4; c.ships[4].grappledWith = 3;
  assert.strictEqual(T.dropUnknownShips(c, s => !!global.BFG.PROFILES[s.key]), 1);
  assert.strictEqual(c.ordnance[0].host, 3);
  assert.strictEqual(c.ordnance[0].owner, 0);
  assert.deepStrictEqual(capHostName(c), { mission: 'cap', host: 'Isäntä', attached: true });
});

/* --- A2-L30: reunasuoja koko polulle -------------------------------------- */
test('E1a A2-L30: reunasuoja tarkistaa koko Come to New Heading -polun (Rulebook s. 46, 56)', () => {
  const g = custom(144, ['dictator'], ['brute'], 'admech', 'ork');
  const esc = g.aliveOf('B')[0];
  esc.maxTurnAngle = () => 45;                                       // escort drone -tyyppinen 45° kääntyjä
  esc.x = 6.13; esc.y = 21.97; esc.heading = -159 * Math.PI / 180; esc.orders = 'cnh';
  drain(g.executeMove(esc, { heading: -18.5 * Math.PI / 180, dist: 15 }));
  assert.strictEqual(esc.disengaged, false, 'turvallinen kahden käännöksen kurssi ei saa vaihtua reunan yli');
  assert.ok(Math.abs(esc.heading - (-69 * Math.PI / 180)) < 1e-6);
});

test('E1a A2-L30: reunasuoja lyhentää matkaa kun mikään käännös ei riitä (Rulebook s. 56)', () => {
  const g = fresh(145);
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  isolate(g, [ship]);
  ship.x = 78; ship.y = 30; ship.heading = 0; ship.orders = null;
  drain(g.executeMove(ship, { heading: Math.PI / 2, dist: 20 }));
  assert.strictEqual(ship.disengaged, false);
  assert.ok(ship.x < 90);
});

test('E1a A2-L30 (tarkastus UUSI-2): reunasuoja kokeilee myös keskustasta poispäin kääntyvän pakotien (Rulebook s. 46, 56)', () => {
  // Fleet Engagement 180 x 120: keula lähes vastakkainen keskustaan nähden, joten
  // toCenterin etumerkki on sattumanvarainen; laillinen käännös +90° pysyy pöydällä.
  const R = global.BFG.ROSTERS;
  const g = custom(1451, R.opp_tyranids.ships, R.own_chaos.ships, 'tyranid', 'chaos',
    { scenarioType: 'fleetengagement' });
  assert.strictEqual(global.BFG.TABLE.w, 180);
  const esc = g.ships.find(s => s.key === 'opp_tyranids_2');
  esc.x = 29.7; esc.y = 115.3; esc.heading = 130 * Math.PI / 180; esc.orders = null;
  drain(g.executeMove(esc, { heading: 130 * Math.PI / 180, dist: 13 }));
  assert.strictEqual(esc.disengaged, false, 'alus ei saa ajaa reunan yli, kun laillinen pakotie on olemassa');
  assert.ok(esc.x > 0 && esc.x < 180 && esc.y > 0 && esc.y < 120);
});

/* --- P6: tulkintavariantit ------------------------------------------------- */
test('E1a P6: opts.variants validoidaan tiukasti ja kirjataan tulokseen (KORJAUSLISTA P6)', () => {
  installAI();
  assert.throws(() => new Game(146, { headless: true, variants: { synaps: 'one' } }), /Tuntematon variantti/);
  assert.throws(() => new Game(146, { headless: true, variants: { launch: 'triple' } }), /Tuntematon arvo/);
  const g = new Game(146, { headless: true, variants: { synapse: 'one' } });
  assert.deepStrictEqual(g.variants, { synapse: 'one', tyranidHnR: 'all', launch: 'cap2x', teleport: 'orders' });
  drain(g.finish());
  assert.deepStrictEqual(g.result.variants, { synapse: 'one', tyranidHnR: 'all', launch: 'cap2x', teleport: 'orders' });
  assert.deepStrictEqual(global.BFG.DEFAULT_VARIANTS, { synapse: 'chain', tyranidHnR: 'all', launch: 'cap2x', teleport: 'orders' });
});

test('Tarkastus E1b UUSI-1, E2 UUSI-2, E3 UUSI-4: jätetyt säännöt kirjataan approksimaatioina (KORJAUSLISTA P7)', () => {
  const keys = (g) => { drain(g.finish()); return Object.keys(g.result.approximations || {}); };
  // FL s. 407 Shroud, s. 402 warp cannon vs reactive hull ja omat hylyt
  const n = custom(1481, ['necron_shroud_class_light_cruiser'], ['chaos_activated_blackstone_fortress'], 'necron', 'chaos');
  n.aliveOf('A')[0].hulk = true;
  const nk = keys(n);
  for (const k of ['necron_shroud_rules_missing', 'necron_warp_cannon_vs_reactive_hull', 'necron_own_hulk_attack_unused'])
    assert.ok(nk.includes(k), k);
  // FL s. 400 lightning arcin jako: kohde toisessa kaaressa
  const c = custom(1482, ['necron_cairn_class_tombship'], ['dictator', 'gothic'], 'necron', 'admech');
  const cairn = c.aliveOf('A')[0], [e1, e2] = c.aliveOf('B');
  place(cairn, 50, 30, 0); place(e1, 70, 30, 180); place(e2, 50, 50, 180);
  const arc = cairn.profile.weapons.find(w => w.lightningArc);
  c.noteArcSplit(cairn, arc, e1, [e1]);
  assert.ok(!c.approximations.lightning_arc_no_split, 'yksi kohde: ei jaettavaa');
  c.noteArcSplit(cairn, arc, e1, [e1, e2]);
  assert.ok(c.approximations.lightning_arc_no_split, 'toisessa kaaressa kohde');
  // FL s. 418 tyranidien irtautuminen, s. 420 kynsillä raahaus
  const t = custom(1483, ['tyranid_kraken'], ['dictator'], 'tyranid', 'admech');
  const kraken = t.aliveOf('A')[0], prey = t.aliveOf('B')[0];
  place(kraken, 40, 30, 0); place(prey, 43, 30, 0);
  t.setClawGrip(kraken, prey);
  const from = { x: prey.x, y: prey.y };
  prey.x += 5;
  drain(t.dragClawPartners(prey, from));
  assert.ok(Math.abs(kraken.x - 45) < 1e-9, 'Kraken raahattiin samalla vektorilla');
  const tk = keys(t);
  for (const k of ['tyranid_disengage_unused', 'claws_drag_no_contacts']) assert.ok(tk.includes(k), k);
  // RB s. 68: laivuetulen blast markerit, kohteella jalustakontakti toiseen alukseen
  const s = custom(1484, ['own_admech_4', 'own_admech_4'], ['dictator', 'gothic'], 'admech', 'admech',
    { squadrons: { A: [[0, 1]] } });
  const [d1, d2] = s.aliveOf('B');
  place(d1, 50, 30, 0); place(d2, 50, 30 + 2 * global.BFG.SIZES.base, 0);
  s.blastOnShields(d1, s.aliveOf('A')[0], 1);
  assert.ok(!s.approximations.squad_blast_placement_simplified, 'yksittäisen aluksen tuli ei kirjaa');
  s.gunneryBlastSnapshot = { shipId: null, squad: true, markers: [] };
  s.blastOnShields(d1, s.aliveOf('A')[0], 1);
  assert.ok(s.approximations.squad_blast_placement_simplified, 'laivuetuli + jalustakontakti kirjataan');
});

test('E1b (tarkastus UUSI-3): teleportti vaatii Lock On / Reloadin; variantti free sallii käskyttömän (Rulebook s. 92, T-E1b-15)', () => {
  for (const [teleport, orders, want] of [['orders', null, false], ['orders', 'lock', true], ['free', null, true], ['free', 'aaf', false]]) {
    const g = custom(1471, ['dictator'], ['brute'], 'admech', 'ork', { variants: { teleport } });
    const ship = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
    ship.x = 30; ship.y = 30; foe.x = 37; foe.y = 30;
    ship.orders = orders; foe.orders = null;
    foe.shields = () => 0;
    g.d66 = () => 12;
    drain(g.endPhase('A'));
    assert.strictEqual(g.logLines.some(l => l.text.includes('teleporttaa iskuryhmän')), want,
      teleport + '/' + (orders || 'ei käskyä'));
  }
});

test('E1a P5: variantti launch=double laukaisee kerralla 2 × hangaarit (Rulebook s. 73, Fleets s. 424)', () => {
  for (const [launch, want] of [['cap2x', 8], ['double', 16]]) {
    const g = custom(147, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech', { variants: { launch } });
    const hive = g.aliveOf('A')[0], enemy = g.aliveOf('B')[0];
    hive.x = 20; hive.y = 30; enemy.x = 60; enemy.y = 30;
    hive.torpLoaded = false;
    installAI({ craftPlan: () => ({ mix: ['fighter', 'assault'], target: enemy }) });
    drain(g.launchOrdnance(hive));
    const n = g.ord.filter(o => o.kind === 'craft').reduce((s, o) => s + o.markers.length, 0);
    assert.strictEqual(n, want, launch);
  }
});

/* ============================================================ PAKETTI E1b
   Muut faktiot: Necron, Eldar, Space Marines, Chaos (handoff/speksit/
   KORJAUSLISTA.md, luku E1b). FL = Fleets WIP v0.36, RB = Rulebook v1.10. */

/** d6-laskuri: palauttaa jonon arvot ja laskee kutsut. */
function countingDice(g, rolls) {
  const q = rolls.slice();
  const st = { n: 0 };
  g.d6 = () => { st.n++; return q.length ? q.shift() : 1; };
  return st;
}

/* --- A2-L6: reactive hull korvaa Bracen ----------------------------------- */
test('E1b A2-L6: bracessa reactive hull 2+ korvaa Bracen 4+:n ja panssari putoaa 4+:aan (FL s. 402)', () => {
  const g = custom(150, ['necron_scythe_class_harvest_ship'], ['dictator'], 'necron', 'admech');
  const nec = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  nec.x = 30; nec.y = 30; nec.heading = 0; foe.x = 50; foe.y = 30;
  assert.strictEqual(global.BFG.armourFacing(nec, foe), 6);
  nec.orders = 'brace';
  assert.strictEqual(global.BFG.armourFacing(nec, foe), 4, '"reduced to Armour 4+"');
  assert.strictEqual(global.BFG.lowestArmour(nec), 4);
  // 2 lanssiosumaa: reactive 2+ heitot 1, 1 → molemmat läpi; kriittiset 1, 1. EI Bracen heittoja.
  const st = countingDice(g, [1, 1, 1, 1]);
  drain(g.applyHits(nec, 2, foe, true, 'testi', undefined, { type: 'lance' }));
  assert.strictEqual(nec.hits, nec.hitsMax - 2);
  assert.strictEqual(st.n, 4, 'Bracen 4+ ei kasaudu reactive-pelastuksen päälle');
  // H&R bracessa: reactive 2+ (heitto 1 epäonnistuu), H&R-noppa 4 → kriittinen, ei Bracen heittoa
  const st2 = countingDice(g, [1, 4]);
  drain(g.hitAndRun(nec, foe, 'testi'));
  assert.strictEqual(st2.n, 2);
  assert.ok(nec.hasCrit('nc_arc'), 'H&R-noppa 4 = Necron-taulukon rivi 4 (FL s. 401)');
});

/* --- A2-L7: Necron-aseet ja -säännöt ------------------------------------- */
test('E1b A2-L7: Portal on lisä-H&R 10 cm:iin kilvettömään kohteeseen, ei patteri (FL s. 401)', () => {
  const g = custom(151, ['necron_scythe_class_harvest_ship', 'necron_jackal_class_raider'], ['dictator'], 'necron', 'admech');
  const [nec, jackal] = g.aliveOf('A'), foe = g.aliveOf('B')[0];
  const portal = nec.profile.weapons.find(w => w.name === 'Portal');
  assert.strictEqual(portal.type, 'portal');
  assert.strictEqual(portal.portals, 2);
  assert.ok(!nec.profile.weapons.some(w => w.type === 'battery' && /portal/i.test(w.name)));
  nec.x = 30; nec.y = 30; nec.heading = 0; foe.x = 38; foe.y = 30;
  jackal.x = 5; jackal.y = 5;
  const hr = [];
  g.hitAndRun = function* (t, a, src) { hr.push(a.short); };
  const run = () => { hr.length = 0; drain(g.portalAttacks('A')); return hr.length; };
  assert.strictEqual(run(), 0, 'kilvet ylhäällä → ei portaali-iskua');
  foe.shieldsMax = 0;
  assert.strictEqual(run(), 2, 'kaksi portaalia = kaksi H&R-iskua');
  nec.orders = 'brace';
  assert.strictEqual(run(), 1, 'Brace puolittaa (alaspäin)');
  nec.hits = 4;
  assert.strictEqual(run(), 0, 'crippled + braced capital ship ei tee portaali-iskuja');
  nec.orders = 'aaf';
  assert.strictEqual(run(), 1, 'crippled puolittaa; erikoiskäsky ei estä');
  foe.x = 45;
  assert.strictEqual(run(), 0, 'yli 10 cm');
  // Raider ei boardaa yli 6 Hull Pointin kohdetta
  nec.dead = true; jackal.x = 30; jackal.y = 30; foe.x = 36;
  assert.strictEqual(run(), 0, 'Jackal vs 8 HP');
  foe.hits = 6;
  assert.strictEqual(run(), 1, 'Jackal vs 6 HP');
});

test('E1b A2-L7: particle whipin kuutoset ohittavat kilvet ja holofieldit (FL s. 400)', () => {
  const g = custom(152, ['necron_cairn_class_tombship'], ['eldar_eclipse_class_cruiser'], 'necron', 'eldar');
  const nec = g.aliveOf('A')[0], eldar = g.aliveOf('B')[0];
  nec.x = 20; nec.y = 30; nec.heading = 0; eldar.x = 50; eldar.y = 30;
  const whip = nec.profile.weapons.find(w => w.particleWhip);
  g.dice.pool = () => [6, 6, 4, 1, 1, 1];
  // ainoa ei-kuutososuma: holofield 2+ heitto 6 torjuu; kuutoset ohittavat; kriittiset 1, 1
  countingDice(g, [6, 1, 1]);
  drain(g.fireLance(nec, whip, eldar));
  assert.strictEqual(eldar.hits, eldar.hitsMax - 2, 'kaksi kuutosta läpi, kolmas osuma torjuttiin');
  assert.strictEqual(g.blast.length, 1, 'vain torjuttu osuma jättää blast markerin');
});

test('E1b A2-L7/L11: lightning arc ja Eldar-patteri lukevat kohteen lähestyväksi, arc ilman holofield-siirtoa (FL s. 304, 400)', () => {
  const g = custom(153, ['necron_cairn_class_tombship'], ['eldar_eclipse_class_cruiser'], 'necron', 'eldar');
  const nec = g.aliveOf('A')[0], eldar = g.aliveOf('B')[0];
  nec.x = 20; nec.y = 30; nec.heading = 0;
  eldar.x = 40; eldar.y = 30; eldar.heading = Math.PI / 2;           // kylki ampujaan = abeam
  const arc = nec.profile.weapons.find(w => w.lightningArc);
  const used = [];
  g.dice.pool = n => { used.push(n); return Array(n).fill(1); };
  drain(g.fireBattery(nec, arc, eldar));                             // closing capital, ei holo-siirtoa → sarake 1
  drain(g.fireBattery(nec, { type: 'battery', fp: 20, range: 30, arc: 'LFR', name: 'tavallinen' }, eldar)); // abeam 3 + holo 1
  assert.deepStrictEqual(used, [global.BFG.gunneryDice(20, 1), global.BFG.gunneryDice(20, 4)]);
  // Eldar-patteri: kaikki kohteet closing, Defences säilyy (FL s. 304)
  const g2 = custom(1531, ['eldar_eclipse_class_cruiser'], ['dictator'], 'eldar', 'admech');
  const el = g2.aliveOf('A')[0], dic = g2.aliveOf('B')[0];
  el.x = 20; el.y = 30; el.heading = 0; dic.x = 40; dic.y = 30; dic.heading = Math.PI / 2;
  const used2 = [];
  g2.dice.pool = n => { used2.push(n); return Array(n).fill(1); };
  const w = { type: 'battery', fp: 10, range: 60, arc: 'ALL', name: 'eldar-testipatteri' };
  drain(g2.fireBattery(el, w, dic));
  dic.movedThisTurn = 0;
  drain(g2.fireBattery(el, w, dic));
  assert.deepStrictEqual(used2, [7, 9], 'abeam luetaan closingiksi (7D6), alle 5 cm Defences (9D6)');
});

test('E1b A2-L7: Necronin oma kriittisten taulukko, pysyvä Ld-pudotus ja 4+ korjaus (FL s. 401-402)', () => {
  const g = custom(154, ['necron_scythe_class_harvest_ship'], ['dictator'], 'necron', 'admech');
  const nec = g.aliveOf('A')[0];
  nec.ldBase = 9;
  const arc = nec.profile.weapons.find(w => w.lightningArc), whip = nec.profile.weapons.find(w => w.particleWhip);
  assert.strictEqual(g.applyCritical(nec, null, 6).def.key, 'nc_facing');
  assert.strictEqual(nec.ldBase, 8);
  assert.strictEqual(nec.canTurn(), false, '"May not change facing"');
  g.applyCritical(nec, null, 7);
  assert.strictEqual(nec.speed(), 25, '−5 cm');
  assert.strictEqual(nec.ldBase, 7);
  g.applyCritical(nec, null, 4);
  assert.strictEqual(nec.weaponOk(arc), false);
  assert.strictEqual(nec.weaponOk(whip), true, '4 = vain lightning arc');
  g.applyCritical(nec, null, 3);
  assert.strictEqual(nec.weaponArcBlocked(whip, 'R'), true, 'starboard-kaari');
  assert.strictEqual(nec.weaponArcBlocked(whip, 'L'), false);
  g.applyCritical(nec, null, 10);
  assert.strictEqual(nec.ldBase, 4, 'Command Core −3');
  assert.ok(!nec.hasCrit('nc_core'), 'ei korjattava järjestelmävaurio, vain Ld');
  const q = [9, 8];
  g.d66 = () => q.shift();
  assert.strictEqual(g.applyCritical(nec, null).def.key, 'nc_drive', '9 ilman Sepulchrea → uusi heitto');
  assert.strictEqual(nec.ldBase, 3);
  g.d3 = () => 2;
  const hits0 = nec.hits;
  g.applyCritical(nec, null, 11);
  assert.strictEqual(nec.hits, hits0 - 2, 'Power Surge +D3');
  assert.strictEqual(nec.ldBase, 1, 'Power Surge Ld −2 (alaraja 1)');
  // korjaus 4+ (s. 402): neljä kriittistä korjattavaa, kaikki nopat 4 → kaikki korjautuvat
  const before = nec.crits.filter(c => c.repairable).length;
  assert.ok(before >= 4);
  g.d6 = () => 4;
  drain(g.repair(nec));
  assert.strictEqual(nec.crits.filter(c => c.repairable).length, 0);
  assert.strictEqual(nec.ldBase, 1, 'korjaus ei palauta Ld:tä');
});

test('E1b A2-L7: Necron on immuuni blast markerien liike-, vaurio- ja Ld-vaikutuksille (FL s. 402)', () => {
  const g = custom(155, ['necron_scythe_class_harvest_ship'], ['dictator'], 'necron', 'admech');
  const nec = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  foe.x = 85; foe.y = 55;
  nec.x = 10; nec.y = 30; nec.heading = 0;
  g.addBlast(20, 30);
  const st = countingDice(g, []);
  drain(g.executeMove(nec, { heading: 0, dist: 30 }));
  assert.ok(Math.abs(nec.x - 40) < 1e-6, 'ei −5 cm hidastusta');
  assert.strictEqual(st.n, 0, 'ei vauriokoetta');
  assert.strictEqual(g.blastLdPenalty(nec), 0, 'ei −1 Command checkiin');
  const dic = g.aliveOf('B')[0];
  dic.x = 21; dic.y = 30;
  assert.strictEqual(g.blastLdPenalty(dic), 1, 'muilla −1 säilyy');
});

test('E1b A2-L7: inertialess drive — AAF +D6 × 10 cm ja käännös 20 cm:n välein (FL s. 402)', () => {
  const g = custom(156, ['necron_scythe_class_harvest_ship'], ['dictator'], 'necron', 'admech');
  const nec = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  foe.x = 85; foe.y = 5;
  nec.x = 10; nec.y = 10; nec.heading = 0; nec.orders = 'aaf';
  g.d6 = () => 4;                                                    // +40 cm → 70 cm, kolme käännöstä sallittu
  drain(g.executeMove(nec, { heading: Math.PI / 2, dist: 999 }));
  assert.ok(Math.abs(nec.heading - Math.PI / 2) < 1e-9, 'kaksi 45° käännöstä 20 ja 40 cm kohdalla');
  const s2 = Math.SQRT1_2 * 20;
  assert.ok(Math.abs(nec.x - (30 + s2)) < 1e-6 && Math.abs(nec.y - (10 + s2 + 30)) < 1e-6, 'koko 70 cm ajettu');
  nec.crits.push({ key: 'nc_drive', repairable: true });
  nec.orders = null;
  drain(g.tryOrder(nec, 'aaf', {}));
  assert.strictEqual(nec.orders, null, 'Inertialess Drive Damaged estää AAF:n (s. 401)');
});

test('E1b A2-L7: Necronin VP-kertoimet 10/25/50/200/300 % (FL s. 402)', () => {
  const g = custom(157, ['necron_scythe_class_harvest_ship', 'necron_jackal_class_raider'], ['dictator'], 'necron', 'admech');
  const [nec, jackal] = g.aliveOf('A');
  const vp = () => { g.recalculateStandardVP(); return g.vp.B; };
  assert.strictEqual(vp(), 0);
  nec.hits = 4;                                                      // crippled capital 50 %
  assert.strictEqual(vp(), Math.ceil(275 * 0.5));
  nec.hits = 0; nec.hulk = true;                                     // hylky 300 %
  assert.strictEqual(vp(), 275 * 3);
  nec.dead = true;                                                   // tuhottu ilman hylkyä 200 %
  assert.strictEqual(vp(), 275 * 2);
  nec.dead = false; nec.hulk = false; nec.hits = 8; nec.disengaged = true; nec.damageTaken = 0;
  assert.strictEqual(vp(), Math.ceil(275 * 0.10), 'vahingoittumaton irtautuja 10 %');
  nec.damageTaken = 1;
  assert.strictEqual(vp(), Math.ceil(275 * 0.25));
  nec.disengaged = false;
  jackal.disengaged = true;
  assert.strictEqual(vp(), Math.ceil(50 * 0.25), 'raider irtautuu 25 %');
});

test('E1b A2-L25: Sepulchre — epäonnistunut Ld-testi: Ld −1 ja ei erikoiskäskyjä, ei Bracea (FL s. 400)', () => {
  const g = custom(158, ['own_necrons_0'], ['dictator'], 'necron', 'admech');
  const cairn = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  assert.ok(cairn.profile.sepulchre);
  cairn.x = 30; cairn.y = 30; foe.x = 45; foe.y = 30; foe.ldBase = 8;
  g.ord = [];
  g.d66 = () => 12;
  drain(g.necronAreaWeapons('A'));
  assert.strictEqual(foe.ldBase, 7);
  assert.strictEqual(foe.sepulchreLock, true);
  g.d66 = () => 2;
  drain(g.tryOrder(foe, 'lock', {}));
  assert.strictEqual(foe.orders, null, 'ei erikoiskäskyjä');
  installAI({ wantsBrace: () => true });
  drain(g.offerBrace(foe, cairn));
  assert.notStrictEqual(foe.orders, 'brace', '"This includes Brace for Impact"');
  g.fleetTurnSerial.B += 1;                                          // kohteen seuraava oma vuoro
  drain(g.endPhase('B'));
  assert.strictEqual(foe.sepulchreLock, false, 'vapautuu seuraavan oman vuoron lopussa');
});

/* --- A2-L8: Space Marines ja Chaos ------------------------------------------ */
test('E1b A2-L8: H&R Space Marine -alusta vastaan −1, SM:n oma H&R +1 (FL s. 94; RB s. 92)', () => {
  const g = custom(160, ['spacemarines_strike_cruiser', 'spacemarines_strike_cruiser'], ['terror', 'brute'], 'spacemarines', 'ork');
  const [sm] = g.aliveOf('A'), [ork, brute] = g.aliveOf('B');
  const crits = [];
  g.critical = function* (t, a, roll) { crits.push(roll); };
  const hr = (target, attacker, rolls) => { crits.length = 0; rollQueue(g, rolls); drain(g.hitAndRun(target, attacker, 'testi')); return crits.slice(); };
  assert.deepStrictEqual(hr(sm, ork, [2]), [], 'capital: 2 − 1 = 1 epäonnistuu (3+ vaaditaan)');
  assert.deepStrictEqual(hr(sm, ork, [3]), [2], 'heitto 3 − 1 = kriittisen rivi 2');
  assert.deepStrictEqual(hr(ork, sm, [1]), [2], 'SM +1: heitto 1 → 2 onnistuu');
  const smEscortTarget = custom(1601, ['dictator'], ['spacemarines_hunter_class_destroyer'], 'admech', 'spacemarines');
  const esc = smEscortTarget.aliveOf('B')[0], adm = smEscortTarget.aliveOf('A')[0];
  let killed = 0;
  smEscortTarget.destroyEscort = function* () { killed++; };
  rollQueue(smEscortTarget, [4]);
  drain(smEscortTarget.hitAndRun(esc, adm, 'testi'));
  assert.strictEqual(killed, 0, 'escort: 4 − 1 = 3 ei riitä (5+ vaaditaan)');
  rollQueue(smEscortTarget, [5]);
  drain(smEscortTarget.hitAndRun(esc, adm, 'testi'));
  assert.strictEqual(killed, 1);
  // boarding: SM +2 (RB s. 90, FL s. 94)
  sm.x = 30; sm.y = 30; ork.x = 33; ork.y = 30;
  g.d6 = () => 3;
  drain(g.boardingAction(sm, ork));
  assert.ok(g.logLines.some(l => /BOARDING ACTION/.test(l.text) && /\+2 /.test(l.text.split(' vs ')[0])),
    'SM:n +2 näkyy hyökkääjän muuttujissa');
});

test('E1b A2-L8: Chaos +1 boardingiin, Mark of Khorne tuplaa boarding-arvon, Chosen Terminators 2 noppaa (RB s. 90; FL s. 224, 234)', () => {
  const g = custom(161, ['own_chaos_0'], ['dictator'], 'chaos', 'admech');
  const desp = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  assert.strictEqual(desp.profile.boardingValueMultiplier, 2);
  assert.strictEqual(desp.profile.teleportDice, 2);
  desp.x = 30; desp.y = 30; foe.x = 33; foe.y = 30;
  g.d6 = () => 3;
  drain(g.boardingAction(desp, foe));
  const line = g.logLines.find(l => /BOARDING ACTION/.test(l.text)).text;
  assert.ok(line.includes('arvo ' + desp.hitsMax * 2), 'Khorne: arvo × 2 — ' + line);
  assert.ok(/\+1 /.test(line.split(' vs ')[0]), 'Chaos +1');
  // Terminators: kahdesta nopasta paras
  const g2 = custom(1611, ['own_chaos_0'], ['terror'], 'chaos', 'ork');
  const d2 = g2.aliveOf('A')[0], foe2 = g2.aliveOf('B')[0];
  d2.x = 30; d2.y = 30; foe2.x = 36; foe2.y = 30;
  const crits = [];
  g2.critical = function* (t, a, roll) { crits.push(roll); };
  rollQueue(g2, [1, 5]);
  drain(g2.hitAndRun(foe2, d2, 'teleport', { dice: 2 }));
  assert.deepStrictEqual(crits, [5]);
  // moottori välittää teleportDicen loppuvaiheessa
  const seen = [];
  g2.hitAndRun = function* (t, a, src, opts) { seen.push(opts && opts.dice); };
  d2.orders = 'lock'; d2.teleportUsed = false; foe2.shieldsMax = 0;
  drain(g2.endPhase('A'));
  assert.deepStrictEqual(seen, [2]);
});

/* --- A2-L9: resilient-koneet ja Thunderhawk -------------------------------- */
test('E1b A2-L9: Thunderhawk selviää 4+:lla, pysähtyy ja poistuu automaattisesti toisesta kohtaamisesta (RB s. 86-87, FL s. 95)', () => {
  const g = fresh(162);
  isolate(g, []);
  g.resPhase = 7;
  const th = { kind: 'craft', id: 'th', fleet: 'A', owner: null, x: 10, y: 10, px: 10, py: 10,
    markers: [{ craft: 'thunderhawk' }, { craft: 'thunderhawk' }], mission: 'strike', speed: 20, targetId: null };
  const f1 = { kind: 'craft', id: 'f1', fleet: 'B', owner: null, x: 11, y: 10, px: 11, py: 10,
    markers: [{ craft: 'fury' }], mission: 'strike', speed: 30, targetId: null };
  g.ord = [th, f1];
  rollQueue(g, [4]);                                                 // TH:n pelastus
  drain(g.ordnanceVsOrdnance(th, f1));
  assert.ok(!g.ord.includes(f1), 'Thunderhawk poisti hävittäjän');
  assert.strictEqual(th.markers.length, 2, 'TH selvisi 4+:lla');
  assert.strictEqual(th.markers[0].stopPhase, 7, 'pelastuksella selvinnyt pysähtyy');
  assert.strictEqual(g.canIntercept(th.markers[0]), false, 'yksi poisto per vaihe');
  // pysähtynyt markeri irtoaa aallosta, loput jatkavat (s. 87)
  assert.strictEqual(g.splitStopped(th), false);
  assert.strictEqual(th.markers.length, 1);
  const stuck = g.ord.find(o => o !== th && o.fleet === 'A');
  assert.ok(stuck && stuck.markers[0].stopPhase === 7);
  // toinen hävittäjä samassa vaiheessa: pelastuksen käyttänyt TH poistuu automaattisesti
  const f2 = { kind: 'craft', id: 'f2', fleet: 'B', owner: null, x: 10, y: 10, px: 10, py: 10,
    markers: [{ craft: 'fury' }], mission: 'strike', speed: 30, targetId: null };
  g.ord.push(f2);
  const st = countingDice(g, []);
  drain(g.ordnanceVsOrdnance(f2, stuck));
  assert.ok(!g.ord.includes(stuck) && !g.ord.includes(f2), 'molemmat poistuivat');
  assert.strictEqual(st.n, 0, 'ei toista pelastusheittoa');
});

test('E1b A2-L9: resilient torpedoa ja CAP:ia vastaan; Eldar-hävittäjä CAP:issa (RB s. 82, 86; FL s. 304)', () => {
  const g = fresh(163);
  const host = g.aliveOf('A').find(s => s.key === 'dictator');
  isolate(g, [host]);
  const th = { kind: 'craft', id: 'th2', fleet: 'B', owner: null, x: 10, y: 10, px: 10, py: 10,
    markers: [{ craft: 'thunderhawk' }], mission: 'strike', speed: 20, targetId: null };
  const torp = { kind: 'torp', id: 't', fleet: 'A', owner: null, x: 11, y: 10, heading: 0, speed: 30, str: 4, attacked: {} };
  g.ord = [th, torp];
  rollQueue(g, [5]);
  drain(g.ordnanceVsOrdnance(th, torp));
  assert.ok(!g.ord.includes(torp));
  assert.strictEqual(th.markers.length, 1, 'TH selvisi torpedosta 4+:lla');
  // Eldar Darkstar CAP:issa torjuu pommittajan ja selviää 4+:lla
  const cap = capWave(host, 1, { markers: [{ craft: 'darkstar' }] });
  const wave = { kind: 'craft', id: 'bomb', fleet: 'B', owner: null, x: host.x, y: host.y,
    markers: [{ craft: 'starhawk' }], mission: 'strike', speed: 20 };
  g.ord = [cap, wave];
  rollQueue(g, [6]);
  drain(g.capIntercept(host, wave));
  assert.ok(!g.ord.includes(wave), 'pommittaja torjuttu');
  assert.strictEqual(cap.markers.length, 1, 'Darkstar jäi CAP:iin');
});

test('E1b A2-L9: Thunderhawkin H&R saa +1 myös kun laukaissut alus on tuhottu (FL s. 95)', () => {
  const g = custom(164, ['spacemarines_strike_cruiser'], ['terror'], 'spacemarines', 'ork');
  const ork = g.aliveOf('B')[0];
  isolate(g, [ork]);
  ork.turretsMax = 0;
  const wave = { kind: 'craft', id: 'th3', fleet: 'A', owner: 'ei-ole', x: ork.x, y: ork.y,
    markers: [{ craft: 'thunderhawk' }], mission: 'strike', speed: 20 };
  g.ord = [wave];
  const crits = [];
  g.critical = function* (t, a, roll) { crits.push(roll); };
  rollQueue(g, [1]);                                                 // H&R-noppa 1 + 1 = 2
  drain(g.ordnanceVsShip(wave, ork));
  assert.deepStrictEqual(crits, [2]);
});

/* --- A2-L10: Eldarin liike -------------------------------------------------- */
test('E1b A2-L10: Eldarin toinen liike tehdään ordnancen liikkeen jälkeen saman askelluksen kautta (FL s. 303)', () => {
  const g = custom(165, ['eldar_hellebore_class_frigate'], ['dictator'], 'eldar', 'admech');
  const el = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  el.x = 20; el.y = 30; el.heading = 0; foe.x = 85; foe.y = 55;
  const seq = [];
  const origMove = g.moveOrdnance, origExec = g.executeMove;
  g.moveOrdnance = function* (m) { seq.push('ordnance'); yield* origMove.call(this, m); };
  g.executeMove = function* (s, p) { seq.push('eldar'); yield* origExec.call(this, s, p); };
  g.ord = [{ kind: 'craft', id: 'b1', fleet: 'B', owner: null, x: 26, y: 30, px: 26, py: 30,
    markers: [{ craft: 'starhawk' }], mission: 'strike', speed: 1, targetId: el.id }];
  const hits = [];
  g.ordnanceVsShip = function* (m, s) { hits.push(s.id); g.remove(m); };
  installAI({ planMove: (_g, s) => ({ order: null, heading: 0, dist: 20 }) });
  drain(g.ordnancePhase('A'));
  assert.deepStrictEqual(seq, ['ordnance', 'eldar']);
  assert.deepStrictEqual(hits, [el.id], 'Eldar ajoi vihollisen pommittajan kontaktiin ja joutui hyökkäyksen kohteeksi');
});

test('E1b A2-L10: Lock On -Eldar ei käänny kummassakaan liikkeessä mutta liikkuu ilman minimimatkaa (FL s. 302-303)', () => {
  const g = custom(166, ['eldar_eclipse_class_cruiser'], ['dictator'], 'eldar', 'admech');
  const el = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  el.x = 20; el.y = 30; el.heading = 0; foe.x = 85; foe.y = 55;
  el.orders = 'lock';
  drain(g.executeMove(el, { heading: Math.PI / 2, dist: 3 }));
  assert.strictEqual(el.heading, 0);
  assert.ok(Math.abs(el.x - 23) < 1e-6, '3 cm riittää (ei puolinopeuden minimiä)');
  installAI({ planMove: (_g, s) => ({ order: null, heading: Math.PI, dist: 10 }) });
  drain(g.eldarSecondMove('A'));
  assert.strictEqual(el.heading, 0, 'toinen liike suoraan');
  assert.ok(Math.abs(el.x - 33) < 1e-6, 'toinen liike tehtiin');
  // blast marker -koe myös toisessa liikkeessä (s. 303), holofield ei suojaa (s. 303)
  el.orders = null; el.heading = 0;
  g.addBlast(36, 30);
  rollQueue(g, [6, 1]);
  installAI({ planMove: (_g, s) => ({ order: null, heading: 0, dist: 10 }) });
  drain(g.eldarSecondMove('A'));
  assert.strictEqual(el.hits, el.hitsMax - 1);
});

/* --- A2-L11 + A2-L26: Eldar-ordnance ----------------------------------------- */
test('E1b A2-L11: Eldar-ordnance osuu turretteihin vain 6+:lla ja torpedot uusivat ohilaukaukset (FL s. 304)', () => {
  const g = custom(167, ['dictator'], ['eldar_hellebore_class_frigate'], 'admech', 'eldar');
  const dic = g.aliveOf('A')[0];
  isolate(g, [dic]);
  dic.x = 30; dic.y = 30; dic.heading = 0;
  const torp = { kind: 'torp', id: 'et', fleet: 'B', owner: null, x: 30, y: 30, heading: Math.PI, speed: 30, str: 2, attacked: {} };
  g.ord = [torp];
  // 4 turrettia (5,5,5,5 ei riitä 6+:aan); torpedo 1 → uusinta 6 osuu, 1 → uusinta 1 ohi; holofield ei koske; krit 1
  rollQueue(g, [5, 5, 5, 5, 1, 6, 1, 1, 1]);
  drain(g.ordnanceVsShip(torp, dic));
  assert.strictEqual(dic.hits, dic.hitsMax - 1);
  assert.ok(g.logLines.some(l => l.text.includes('6+') && l.text.includes('pysäyttivät 0')));
  assert.ok(g.logLines.some(l => l.text.includes('2 ohilaukausta uusittiin')));
});

test('E1b A2-L11/L26: Eagle uusii hyökkäysnopan; Eldaria vastaan ei fighter suppressionia (FL s. 304)', () => {
  const g = custom(168, ['dictator'], ['eldar_eclipse_class_cruiser'], 'admech', 'eldar');
  const dic = g.aliveOf('A')[0];
  isolate(g, [dic]);
  dic.turretsMax = 0;
  const wave = { kind: 'craft', id: 'eagles', fleet: 'B', owner: null, x: dic.x, y: dic.y,
    markers: [{ craft: 'eagle' }], mission: 'strike', speed: 20 };
  g.ord = [wave];
  rollQueue(g, [2, 5, 6, 6, 6, 6, 6, 1, 1, 1, 1, 1]);            // 2 < 3,5 → uusitaan → 5 hyökkäystä
  drain(g.ordnanceVsShip(wave, dic));
  assert.ok(g.logLines.some(l => l.text.includes('D6=2→5 (uusinta)') && l.text.includes('5 hyökkäystä')));

  const g2 = custom(169, ['eldar_eclipse_class_cruiser'], ['dictator'], 'eldar', 'admech');
  const el = g2.aliveOf('A')[0];
  isolate(g2, [el]);
  const w2 = { kind: 'craft', id: 'sh', fleet: 'B', owner: null, x: el.x, y: el.y,
    markers: [{ craft: 'starhawk' }, { craft: 'fury' }], mission: 'strike', speed: 20 };
  g2.ord = [w2];
  rollQueue(g2, [3, 1, 1, 1, 1]);
  drain(g2.ordnanceVsShip(w2, el));
  const run = g2.logLines.find(l => l.text.includes('pommituslaivuetta'));
  assert.ok(run && run.text.includes('3 hyökkäystä') && !run.text.includes('suppression'), run && run.text);
});

/* --- A2-L23 + A2-L24: holofieldin rajat -------------------------------------- */
test('E1b A2-L23: holofield ei suojaa räjähdykseltä eikä star pulselta (FL s. 303, 400)', () => {
  const g = custom(170, ['eldar_eclipse_class_cruiser'], ['necron_scythe_class_harvest_ship'], 'eldar', 'necron');
  const el = g.aliveOf('A')[0], nec = g.aliveOf('B')[0];
  el.x = 30; el.y = 30; el.heading = 0; nec.x = 40; nec.y = 30;
  rollQueue(g, [5, 1]);                                              // star pulse 5 ≥ panssari 4; krit 1
  nec.orders = null;
  drain(g.necronAreaWeapons('B'));
  assert.strictEqual(el.hits, el.hitsMax - 1, 'star pulse: ei holofield-pelastusta');
  const boom = { id: 'boom', fleet: 'B', x: 35, y: 30, hitsMax: 4, short: 'räjähdys', label: () => 'räjähdys' };
  g.dice.nd6 = () => 10;
  rollQueue(g, [6, 6, 1, 1]);
  const before = el.hits;
  drain(g.explosion(boom, 0, 2, null));
  assert.strictEqual(el.hits, before - 2, 'räjähdys: ei holofield-pelastusta');
});

test('E1b A2-L24: hyökkäävän Eldarin oma holofield ei peru sen boardausta (FL s. 303)', () => {
  const g = custom(171, ['eldar_eclipse_class_cruiser'], ['dictator'], 'eldar', 'admech');
  const el = g.aliveOf('A')[0], dic = g.aliveOf('B')[0];
  el.x = 30; el.y = 30; dic.x = 33; dic.y = 30;
  g.d6 = () => 2;
  drain(g.boardingAction(el, dic));
  assert.ok(!g.logLines.some(l => l.text.includes('väisti boarding-yrityksen')));
  assert.ok(g.logLines.some(l => l.text.includes('BOARDING ACTION')));
});

/* ============================================================ PAKETTI E2
   Tyranidit (handoff/speksit/KORJAUSLISTA.md, luku E2). FL = Fleets WIP
   v0.36, RB = Rulebook v1.10. Oikea tekoäly ladataan erikseen niitä testejä
   varten, jotka koskevat sen päätöksiä; muut testit käyttävät tynkää. */
vm.runInThisContext(fs.readFileSync(path.join(root, 'js', 'ai.js'), 'utf8'), { filename: 'ai.js' });
const REAL_AI = global.BFGAI;
const E2 = { dist: global.BFG.dist, D2R: global.BFG.D2R };

test('E2 A1-L2/A2-L2: tyranidien hävittäjät 20 cm ja rynnäkköveneet 15 cm, sekalainen aalto hitaimman mukaan (FL s. 424, 432; RB s. 85)', () => {
  const C = global.BFG.CRAFT;
  assert.strictEqual(C.tyranidFighter.speed, 20);
  assert.strictEqual(C.tyranidAssault.speed, 15);
  assert.strictEqual(C.fighter.speed, 30, 'yleinen hävittäjä ennallaan');
  assert.strictEqual(C.assault.speed, 30, 'orkkien rynnäkkövene ennallaan (RB s. 85)');
  for (const k of ['opp_tyranids_0', 'own_tyranids_0', 'tyranid_hive_ship']) {
    for (const w of global.BFG.PROFILES[k].weapons.filter(x => x.type === 'bay')) {
      assert.deepStrictEqual(w.craft, ['tyranidFighter', 'tyranidAssault'], k);
    }
  }
  const g = custom(201, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  const hive = g.aliveOf('A')[0], enemy = g.aliveOf('B')[0];
  hive.x = 20; hive.y = 30; enemy.x = 60; enemy.y = 30; hive.torpLoaded = false;
  installAI({ craftPlan: () => ({ mix: ['tyranidFighter', 'tyranidAssault'], target: enemy }) });
  drain(g.launchOrdnance(hive));
  assert.strictEqual(g.ord.find(o => o.kind === 'craft').speed, 15, 'rynnäkköveneet hidastavat aallon');
  g.ord = []; hive.bayLoaded = true;
  installAI({ craftPlan: () => ({ mix: ['tyranidFighter'], target: enemy }) });
  drain(g.launchOrdnance(hive));
  assert.strictEqual(g.ord.find(o => o.kind === 'craft').speed, 20, 'pelkät hävittäjät');
});

test('E2 A1-L3: Krakenin 4+ pelastus aina, myös blast markerin kuutosta vastaan; Brace ei paranna eikä kata boardingia (FL s. 435; RB s. 66)', () => {
  for (const k of ['opp_tyranids_4', 'own_tyranids_3', 'tyranid_kraken']) {
    assert.strictEqual(global.BFG.PROFILES[k].defence.kind, 'save', k);
  }
  const g = custom(202, ['opp_tyranids_4'], ['dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const kr = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  const sv = kr.specialSave();
  assert.strictEqual(sv.need, 4);
  assert.strictEqual(sv.coversBoarding, false, 'Brace ei suojaa boarding-vaurioilta (RB s. 66)');
  assert.strictEqual(sv.coversHitAndRun, true, 'Brace suojaa H&R:n kriittiseltä (RB s. 66)');
  kr.orders = 'brace';
  assert.strictEqual(kr.specialSave().need, 4, 'Brace ei nosta 2+:aan (vrt. Necron)');
  kr.orders = null;
  rollQueue(g, [4]);
  drain(g.applyHits(kr, 1, foe, true, 'testi'));
  assert.strictEqual(kr.hits, 1, '4+ pelasti osuman');
  kr.x = 20; kr.y = 30; kr.heading = 0; foe.x = 80; foe.y = 50;
  g.blast = [{ x: 24, y: 30, id: 'b1' }];
  rollQueue(g, [6, 5]);                       // blast-heitto 6, pelastus 5
  drain(g.executeMove(kr, { heading: 0, dist: 13 }));
  assert.strictEqual(kr.hits, 1, 'blast markerin kuutonen pelastettiin');
  assert.ok(g.logLines.some(l => l.text.includes('torjui 1/1')));
  assert.strictEqual(REAL_AI.wantsBrace(g, kr, foe), false, 'Kraken ei braceta turhaan');
});

test('E2 A1-L4: vuokaavion ehto 2 pysähtyy kontaktiin ja boardaa; jos kontaktia ei saavuteta, alus saa ampua (FL s. 417)', () => {
  const g = custom(203, ['opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const dr = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  isolate(g, [dr, foe]);
  dr.x = 30; dr.y = 30; dr.heading = 0; foe.x = 40; foe.y = 30; foe.heading = Math.PI / 2;
  const ib = g.instinctiveOrder(dr);
  assert.strictEqual(ib.cond, 2);
  const plan = { order: null, heading: 0, dist: 15, board: false };
  g.applyInstinctiveMove(dr, plan, ib);
  assert.strictEqual(plan.board, true);
  assert.strictEqual(dr.boardTarget, null, 'boardingia ei julisteta ennen kontaktia');
  drain(g.executeMove(dr, plan));
  assert.ok(E2.dist(dr, foe) < 3.2, 'liike pysähtyi jalustakontaktiin');
  assert.strictEqual(dr.boardTarget, foe);

  const g2 = custom(204, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  g2.terrain = [];
  const hive = g2.aliveOf('A')[0], foe2 = g2.aliveOf('B')[0];
  isolate(g2, [hive, foe2]);
  hive.x = 30; hive.y = 30; hive.heading = 0;
  foe2.x = 30 + 14 * Math.cos(40 * E2.D2R); foe2.y = 30 + 14 * Math.sin(40 * E2.D2R);
  const ib2 = g2.instinctiveOrder(hive);
  assert.strictEqual(ib2.cond, 2);
  const plan2 = { order: null, heading: 0, dist: 15, board: false };
  g2.applyInstinctiveMove(hive, plan2, ib2);
  drain(g2.executeMove(hive, plan2));
  assert.ok(E2.dist(hive, foe2) > 4, 'hive ship ajaa 15 cm suoraan ennen käännöstä');
  assert.strictEqual(hive.boardTarget, null, '"if possible": ei boardingia, ammunta ja laukaisu sallittu');
});

test('E2 A1-L5/A2-L27: tyranidien +1 kaikkiin hit-and-run-iskuihin, variantti teleport rajaa sen (FL s. 418; RB s. 91; P3)', () => {
  const g = custom(205, ['opp_tyranids_0'], ['chaos_murder_class_cruiser'], 'tyranid', 'chaos');
  const hive = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  rollQueue(g, [1]);
  drain(g.hitAndRun(foe, hive, 'rynnäkkövene'));
  assert.ok(g.logLines.some(l => l.text.includes('Hit-and-run (rynnäkkövene) osui: heitto 2')), '1 + 1 = 2 onnistuu');
  rollQueue(g, [6]);
  drain(g.hitAndRun(foe, null, 'boarding-torpedo', { rules: hive.rules }));
  assert.ok(foe.hasCrit('fire'), '6 + 1 = 7 → Fire! (laukaissut alus tuhottu, laivaston säännöt)');

  const g2 = custom(205, ['opp_tyranids_0'], ['chaos_murder_class_cruiser'], 'tyranid', 'chaos',
    { variants: { tyranidHnR: 'teleport' } });
  const hive2 = g2.aliveOf('A')[0], foe2 = g2.aliveOf('B')[0];
  rollQueue(g2, [1]);
  drain(g2.hitAndRun(foe2, hive2, 'rynnäkkövene'));
  assert.ok(g2.logLines.some(l => l.text.includes('Hit-and-run (rynnäkkövene) epäonnistui')));
  rollQueue(g2, [1]);
  drain(g2.hitAndRun(foe2, hive2, 'teleport'));
  assert.ok(g2.logLines.some(l => l.text.includes('Hit-and-run (teleport) osui')));
});

test('E2 A1-L7/A2-L12/A2-L29: tyranidien kriittisten taulukko ja aseiden sijainnit (FL s. 423, 425, 431-432)', () => {
  const P = global.BFG.PROFILES.opp_tyranids_0;
  assert.deepStrictEqual(P.weapons.filter(w => w.type === 'bay').map(w => w.loc + ':' + w.bays).sort(),
    ['port:1', 'port:1', 'port:1', 'starboard:1', 'starboard:1', 'starboard:1', 'thorax:2']);
  assert.strictEqual(P.weapons.find(w => w.type === 'torpedo').loc, 'prow');
  const g = custom(206, ['opp_tyranids_0', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  const hive = g.aliveOf('A')[0];
  assert.strictEqual(hive.critTable(), global.BFG.TYRANID_CRITICALS);
  const ld = hive.ld(), sp = hive.speed();
  const ok = (loc) => hive.profile.weapons.filter(w => w.loc === loc).every(w => hive.weaponOk(w));
  assert.strictEqual(g.applyCritical(hive, null, 3).def.key, 'ty_starboard');
  assert.ok(!ok('starboard') && ok('port') && ok('thorax'), 'starboard-kriittinen vie vain oikeat hangaarit');
  assert.strictEqual(g.launchCapacity('A'), (2 + 3) * 2);
  assert.strictEqual(g.applyCritical(hive, null, 9).def.key, 'synapse');
  assert.strictEqual(hive.ld(), ld, 'synapse severed ei laske Ld:tä (vrt. Bridge Smashed)');
  const v = g.applyCritical(hive, null, 8);
  assert.strictEqual(v.def.key, 'ty_vents'); assert.strictEqual(v.extra, 1);
  assert.strictEqual(hive.canTurn(), false);
  assert.strictEqual(hive.speed(), sp, 'ei nopeuskriittistä (vrt. Thrusters −10 cm)');
  assert.strictEqual(g.applyCritical(hive, null, 2).def.key, 'ty_spores');
  assert.strictEqual(hive.sporeCysts(), 0);
  assert.strictEqual(hive.shields(), 0);
  assert.strictEqual(g.applyCritical(hive, null, 10).def.key, 'ty_ruptured');
  assert.ok(hive.hasCrit('ty_ruptured'), 'repeämä jää voimaan vaikka ei korjattavissa');
  rollQueue(g, [2]);
  assert.strictEqual(g.applyCritical(hive, null, 10).def.key, 'ty_severe', 'toinen repeämä → seuraava suurempi');
  assert.strictEqual(g.applyCritical(hive, null, 2).def.key, 'ty_starboard', 'revenneitä sporeja ei voi haavoittaa');
  // keula-aseeton alus: Prow → Thorax (FL s. 425 esimerkki)
  hive.profile = Object.assign({}, P, { weapons: P.weapons.filter(w => w.loc !== 'prow') });
  assert.strictEqual(g.applyCritical(hive, null, 5).def.key, 'ty_thorax');
  // raskas haava vuotaa loppuvaiheessa, kunnes korjataan
  const g2 = custom(207, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  const h2 = g2.aliveOf('A')[0];
  g2.applyCritical(h2, null, 7);
  assert.ok(h2.hasCrit('ty_wound'));
  rollQueue(g2, []);                          // ei kuutosia → ei korjausta
  const before = h2.hits;
  drain(g2.endPhase('B'));
  assert.strictEqual(h2.hits, before - 1);
});

test('E2 A1-L7: Massive Haemorrhage — Str 1 bio-plasma kaikkiin muihin 2D6 cm:n sisällä (FL s. 423)', () => {
  const g = custom(208, ['opp_tyranids_0', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  const [hive, dr] = g.aliveOf('A'); const dic = g.aliveOf('B')[0];
  hive.x = 50; hive.y = 30; dr.x = 55; dr.y = 30; dic.x = 45; dic.y = 30; dic.heading = 0;
  dic.hits = dic.hitsMax;
  g.dice.nd6 = () => 10;
  rollQueue(g, [1, 4, 1, 4, 1]);              // +D6 = 1; drone 4 osuu; dictator 4 osuu
  drain(g.critical(hive, null, 12));
  assert.ok(dr.dead, 'oma drone kärsi myös');
  assert.strictEqual(dic.hits, dic.hitsMax - 1);
  assert.strictEqual(dic.shields(), 2, 'bio-plasma ohitti kilvet');
});

test('E2 A1-L16: tyranidien katastrofitaulukko — raato, kuolinkouristus, purkaus, bio-plasmaräjähdys (FL s. 423)', () => {
  const mk = (seed) => {
    const g = custom(seed, ['opp_tyranids_0'], ['dictator', 'dictator'], 'tyranid', 'admech');
    g.terrain = []; g.blast = [];
    return g;
  };
  let g = mk(209), hive = g.aliveOf('A')[0];
  g.d66 = () => 5; drain(g.catastrophic(hive, null));
  assert.ok(hive.hulk && !hive.dead && !hive.blazing, '2-7 Drifting carcass');
  g = mk(210); hive = g.aliveOf('A')[0];
  g.d66 = () => 8; drain(g.catastrophic(hive, null));
  assert.ok(hive.hulk && !hive.dead && hive.blazing, '8-9 Death throes heittää uudelleen ajelehdittuaan');
  g = mk(211); hive = g.aliveOf('A')[0];
  let [d1, d2] = g.aliveOf('B');
  hive.x = 50; hive.y = 30; d1.x = 56; d1.y = 30; d1.heading = Math.PI; d2.x = 85; d2.y = 30;
  g.d66 = () => 10; g.dice.nd6 = () => 10;
  drain(g.catastrophic(hive, null));
  assert.ok(hive.dead, '10-11 poistetaan pöydältä');
  assert.strictEqual(g.blast.filter(b => E2.dist(b, hive) <= 2.9).length, 5, 'puolet aloitusvauriopisteistä');
  assert.ok(g.logLines.some(l => l.text.includes('Pyro-acid-purkaus') && l.text.includes('FP 10')));
  assert.strictEqual(d2.hits, d2.hitsMax, 'säteen ulkopuolella');
  g = mk(212); hive = g.aliveOf('A')[0];
  [d1] = g.aliveOf('B');
  hive.x = 50; hive.y = 30; d1.x = 56; d1.y = 30;
  g.d66 = () => 12; g.dice.nd6 = () => 10;
  rollQueue(g, [4, 4, 4, 1, 1, 1, 1, 1]);     // Str 5: kolme osumaa, ei kriittisiä
  drain(g.catastrophic(hive, null));
  assert.strictEqual(g.blast.length, 10, 'kaikki aloitusvauriopisteet');
  assert.strictEqual(d1.hits, d1.hitsMax - 3, 'kilvet eivät imeneet bio-plasmaa');
});

test('E2 A1-L8/A2-L15: blast marker pudottaa sporepilven turret-roolissa 6+:aan, Eldar-ordnancea vastaan ei lisävaikutusta (FL s. 422)', () => {
  const g = custom(213, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  const hive = g.aliveOf('A')[0];
  isolate(g, [hive, g.aliveOf('B')[0]]);
  hive.x = 50; hive.y = 30;
  g.blast = [{ x: 52.5, y: 30, id: 'b1' }, { x: 47.5, y: 30, id: 'b2' }];
  rollQueue(g, [5, 5, 4, 4]);
  let r = g.rollTurrets(hive, 'torp', 4);
  assert.deepStrictEqual([r.dice, r.degraded, r.hits], [4, 2, 2], 'kaksi 6+:lla (5, 5 ohi), kaksi 4+:lla');
  rollQueue(g, [5, 5, 6, 6]);
  r = g.rollTurrets(hive, 'craft', 6);
  assert.deepStrictEqual([r.degraded, r.hits], [0, 2], 'jo 6+:lla heittävä ei heikkene lisää');
  assert.strictEqual(hive.shields(), 2, 'kilpiroolissa 4 − 2 blast markeria');
});

test('E2 (tarkastus UUSI-1): tyranidien sporet eivät torju tyranidien ordnancea, muiden kyllä (FL s. 422, T-E2-14)', () => {
  const run = (enemyKey, enemyFaction) => {
    const g = custom(2131, ['opp_tyranids_0'], [enemyKey], 'tyranid', enemyFaction);
    const hive = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
    isolate(g, [hive, foe]);
    hive.x = 50; hive.y = 30; foe.x = 90; foe.y = 30; g.blast = [];
    const torp = { kind: 'torp', id: 'tt', fleet: 'B', owner: foe.id, x: 50, y: 30, heading: 0,
      speed: 15, str: 4, attacked: {} };
    g.ord = [torp];
    let rolls = 0;
    g.d6 = () => { rolls++; return 1; };
    drain(g.ordnanceVsShip(torp, hive));
    return { rolls, spores: hive.turrets(), log: g.logLines.map(l => l.text).join('\n') };
  };
  const mirror = run('own_tyranids_0', 'tyranid');
  assert.strictEqual(mirror.rolls, 4, 'vain neljä osumanoppaa, ei sporeheittoja');
  assert.ok(mirror.log.includes('sporet eivät torju tyranidien ordnancea'));
  const other = run('dictator', 'admech');
  assert.ok(other.spores > 0);
  assert.strictEqual(other.rolls, 4 + other.spores, 'muiden torpedoja vastaan sporet heittävät turretteina');
});

test('E2 A2-L15/A1-L20: sporepilven läpi lentävä kohtelee sitä blast markerina ja pysähtyessään saa markerin (FL s. 422)', () => {
  const g = custom(214, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const hive = g.aliveOf('A')[0], dic = g.aliveOf('B')[0];
  isolate(g, [hive, dic]);
  hive.x = 50; hive.y = 30; dic.x = 40; dic.y = 30; dic.heading = 0; dic.shieldsMax = 0;
  dic.hits = dic.hitsMax;
  g.blast = [];
  rollQueue(g, [6, 1]);
  drain(g.executeMove(dic, { heading: 0, dist: 20 }));
  assert.ok(Math.abs(dic.x - 55) < 0.6, 'nopeus −5 cm kuten blast markerissa');
  assert.ok(g.logLines.some(l => l.text.includes('sporepilven läpi')), 'kilvetön heittää vauriota');
  assert.strictEqual(dic.hits, dic.hitsMax - 1);
  assert.strictEqual(g.blast.length, 0, 'ei pysähtynyt sporepilveen');

  const g2 = custom(215, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  g2.terrain = [];
  const hive2 = g2.aliveOf('A')[0], dic2 = g2.aliveOf('B')[0];
  isolate(g2, [hive2, dic2]);
  hive2.x = 50; hive2.y = 30; dic2.x = 40; dic2.y = 30; dic2.heading = 0;
  g2.blast = [];
  drain(g2.executeMove(dic2, { heading: 0, dist: 20, board: true }));
  assert.strictEqual(dic2.boardTarget, hive2);
  assert.strictEqual(g2.blast.length, 1);
  const bm = g2.blast[0];
  assert.ok(E2.dist(bm, dic2) < 3.0 && E2.dist(bm, hive2) >= 3.0, 'markeri boardaajan kylkeen, ei tyranidiin');
});

test('E2 A1-L9: sporealus ei heitä blast marker -vauriota; Kraken heittää (RB s. 69; FL s. 422, 435)', () => {
  const g = custom(216, ['opp_tyranids_0', 'opp_tyranids_4'], ['dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const [hive, kr] = g.aliveOf('A'); const dic = g.aliveOf('B')[0];
  dic.x = 80; dic.y = 50;
  hive.x = 20; hive.y = 20; hive.heading = 0; kr.x = 20; kr.y = 40; kr.heading = 0;
  g.blast = [{ x: 24, y: 20, id: 'b1' }, { x: 24, y: 40, id: 'b2' }];
  let st = countingDice(g, []);
  drain(g.executeMove(hive, { heading: 0, dist: 15 }));
  assert.strictEqual(st.n, 0, 'sporet suojaavat kuten kilvet');
  st = countingDice(g, [1]);
  drain(g.executeMove(kr, { heading: 0, dist: 13 }));
  assert.strictEqual(st.n, 1, 'Kraken (ei sporeja) heittää');
});

test('E2 A1-L10: feeder tentacles iskee kesken liikkeen ja alus jatkaa; vain yksi isku vuorossa (FL s. 419)', () => {
  const g = custom(217, ['opp_tyranids_2'], ['dictator', 'dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const van = g.aliveOf('A')[0], [d1, d2] = g.aliveOf('B');
  van.x = 20; van.y = 30; van.heading = 0; d1.x = 30; d1.y = 30; d2.x = 40; d2.y = 30;
  g.blast = [];
  rollQueue(g, [1, 6]);                       // D6 = 1 → yksi H&R, heitto 6 + 1 = 7 → Fire!
  drain(g.executeMove(van, { heading: 0, dist: 25 }));
  assert.ok(Math.abs(van.x - 45) < 0.6, 'jatkoi koko liikkeensä kohteen läpi');
  assert.strictEqual(g.logLines.filter(l => l.text.includes('feeder tentacles -lonkeroilla')).length, 1);
  assert.ok(d1.hasCrit('fire') && !d2.crits.length, 'isku osui ensimmäiseen kosketettuun');
});

test('E2 A1-L10: massive claws -ote — suurempi liikkuu puolella nopeudella ja raahaa, puolitulitus, isku joka loppuvaiheessa, ei boarding-lukkoa (FL s. 420)', () => {
  const g = custom(218, ['own_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const kr = g.aliveOf('A')[0], dic = g.aliveOf('B')[0];
  isolate(g, [kr, dic]);
  kr.x = 20; kr.y = 30; kr.heading = 0; dic.x = 30; dic.y = 30; dic.heading = Math.PI / 2;
  dic.hits = dic.hitsMax; dic.crits = [];     // AdMechin subplot voi vahingoittaa pystytyksessä
  g.blast = [];
  rollQueue(g, [4, 5, 1, 1]);                 // kynnet 2 osumaa → ote; ei kriittisiä
  drain(g.executeMove(kr, { heading: 0, dist: 25 }));
  assert.strictEqual(kr.clawPrey, dic);
  assert.ok(kr.x < 28, 'ote pysäytti liikkeen');
  assert.strictEqual(kr.grappledWith, null, 'ei boarding-lukkoa (vanha approksimaatio)');
  assert.strictEqual(dic.hits, dic.hitsMax - 2);
  assert.strictEqual(g.gripMobility(kr), 'stuck');
  assert.strictEqual(g.gripMobility(dic), 'half');
  assert.strictEqual(dic.speed(), dic.baseSpeed() / 2);
  assert.strictEqual(kr.speed(), 0);
  assert.strictEqual(dic.reduceWeapon(6), 3, 'molemmat ampuvat puolella teholla');
  const kx = kr.x, ky = kr.y, from = { x: dic.x, y: dic.y };
  drain(g.executeMove(dic, { heading: dic.heading, dist: 10 }));
  drain(g.dragClawPartners(dic, from));
  assert.ok(Math.abs(dic.y - from.y - 10) < 0.6, 'cruiser 20 cm → 10 cm');
  assert.ok(Math.abs((kr.y - ky) - (dic.y - from.y)) < 1e-6 && Math.abs(kr.x - kx) < 1e-6, 'Kraken raahautuu mukana');
  rollQueue(g, [4, 4, 1, 1, 1]);
  const h = dic.hits;
  drain(g.clawEndPhaseAttacks());
  assert.strictEqual(dic.hits, h - 3, 'kaksi osumaa + kolmas lisäosuma');
  // samankokoiset: kumpikaan ei liiku
  const g2 = custom(219, ['own_tyranids_3'], ['spacemarines_hunter_class_destroyer'], 'tyranid', 'spacemarines');
  const kr2 = g2.aliveOf('A')[0], esc = g2.aliveOf('B')[0];
  g2.setClawGrip(kr2, esc);
  assert.deepStrictEqual([g2.gripMobility(kr2), g2.gripMobility(esc), esc.speed()], ['stuck', 'stuck', 0]);
});

test('E2 A1-L11: puolustava tyranidi ei saa +1:tä eikä sen sporeja tuplata; boardaava tyranidi asettaa blast markerin (RB s. 89-90; FL s. 418)', () => {
  const g = custom(220, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  const hive = g.aliveOf('A')[0], dic = g.aliveOf('B')[0];
  isolate(g, [hive, dic]);
  hive.x = 50; hive.y = 30; dic.x = 53; dic.y = 30; g.blast = [];
  rollQueue(g, [3, 3, 3, 1, 1]);
  drain(g.boardingAction(dic, hive));
  const line = g.logLines.find(l => l.text.includes('BOARDING ACTION')).text;
  assert.ok(line.endsWith('(arvo 24 sis. turretit, +3 kolminkertainen)'), line);   // 10 × 2 + 4
  const g2 = custom(221, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech');
  const hive2 = g2.aliveOf('A')[0], dic2 = g2.aliveOf('B')[0];
  isolate(g2, [hive2, dic2]);
  hive2.x = 50; hive2.y = 30; dic2.x = 53; dic2.y = 30; g2.blast = [];
  rollQueue(g2, [3, 3, 3, 1, 1]);
  drain(g2.boardingAction(hive2, dic2));
  assert.strictEqual(g2.blast.length, 1);
  assert.strictEqual(dic2.shields(), 1, 'markeri kosketuskohdassa vie kohteen kilven');
  assert.ok(g2.logLines.find(l => l.text.includes('BOARDING ACTION')).text.includes('+1 kohteella blast markereita'));
  assert.ok(g2.approximations.all_is_lost_unused, 'All Is Lost kirjataan approksimaatioksi (FL s. 418)');
});

test('E2 A2-L16/A1-L12: tyranidi ei ammu ordnancea (FL s. 418; KORJAUSLISTA P2)', () => {
  const g = custom(222, ['opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const dr = g.aliveOf('A')[0], dic = g.aliveOf('B')[0];
  isolate(g, [dr, dic]);
  dr.x = 10; dr.y = 30; dr.heading = 0; dic.x = 85; dic.y = 30;
  g.ord = [{ kind: 'craft', id: 'w1', fleet: 'B', owner: dic.id, x: 25, y: 30, px: 25, py: 30,
    markers: [{ craft: 'starhawk' }], targetId: dr.id, speed: 20 }];
  drain(g.shipShoots(dr));
  assert.strictEqual(g.ord.length, 1);
});

test('E2 A1-L13/L14: navigointi Ld 10; Ld:ttömän dronen rammaus hiven Ld:llä; synapsissa AAF +4D6 tekoälylle (FL s. 416, 418)', () => {
  const g = custom(223, ['opp_tyranids_0', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  const [hive, dr] = g.aliveOf('A'); const dic = g.aliveOf('B')[0];
  assert.strictEqual(dr.ld(), 1, 'dronella ei ole omaa Ld:tä');
  assert.strictEqual(g.navigationLd(dr), 10);
  g.dice.nd6 = () => 9;
  drain(g.navigateAsteroid(dr, { id: 'a1', name: 'testikenttä' }, false));
  assert.ok(g.logLines.some(l => l.text.includes('navigoi kentän testikenttä') && l.text.includes('Ld 10')));
  hive.x = 30; hive.y = 30; dr.x = 40; dr.y = 30; dic.x = 43; dic.y = 30; dic.heading = 0;
  dr.ramPrecheck = { roll: 8, dice: 2 };
  rollQueue(g, []);
  drain(g.resolveRam(dr, dic));
  assert.ok(g.logLines.some(l => l.text.includes('RAMMAA') && l.text.includes('≤ 9')), 'hiven Ld 9 (T-E1b-4)');
  const aafDist = () => REAL_AI._geometry.maneuvers(g, dr).find(m => m.order === 'aaf').dist;
  dr.underSynapse = false;
  assert.strictEqual(aafDist(), dr.speed() + 2 * 3.5);
  dr.underSynapse = true;
  assert.strictEqual(aafDist(), dr.speed() + 4 * 3.5);
});

test('E2 A1-L15/L18/L19: vuokaavion ehdot 1, 5 ja 6 (FL s. 417)', () => {
  const g = custom(224, ['opp_tyranids_3', 'opp_tyranids_0'], ['dictator', 'dictator'], 'tyranid', 'admech');
  g.terrain = [];
  const [dr, hive] = g.aliveOf('A'); const [d1, d2] = g.aliveOf('B');
  dr.x = 30; dr.y = 30; dr.heading = 0; hive.x = 30; hive.y = 80; hive.heading = 0;
  d1.x = 30; d1.y = 40; d2.x = 55; d2.y = 30;
  // ehto 5: lähin (d1) on sivulla, kauempi d2 edessä pyro-acidin kantamalla
  assert.strictEqual(g.instinctiveOrder(dr).cond, 5);
  // ehto 1: asteroidikenttä normaalin liikkeen reitillä (loppupiste sen takana)
  g.terrain = [{ id: 't1', type: 'asteroid', name: 'kenttä', x: 37, y: 30, rx: 2, ry: 2, angle: 0 }];
  assert.strictEqual(g.instinctiveOrder(dr).cond, 1);
  g.terrain = [];
  // ehto 6: vain Reload Ordnance, liike vapaa
  d1.x = 30; d1.y = 120; d2.x = 35; d2.y = 125;   // sivukaaressa: ehdot 2-5 eivät täyty
  hive.bayLoaded = false;
  const ib = g.instinctiveOrder(hive);
  assert.deepStrictEqual([ib.cond, ib.order, ib.move], [6, 'reload', 'free']);
  const plan = { order: null, heading: 1.0, dist: 9, board: false };
  g.applyInstinctiveMove(hive, plan, ib);
  assert.deepStrictEqual([plan.order, plan.heading, plan.dist], ['reload', 1.0, 9]);
});

test('E2 A1-L17: escort drone hive shipin ja ampujan välissä antaa −1 Ld kohteen ohitukseen (FL s. 432, 437)', () => {
  const g = custom(225, ['opp_tyranids_0', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  const [hive, dr] = g.aliveOf('A'); const dic = g.aliveOf('B')[0];
  hive.x = 50; hive.y = 30; dic.x = 20; dic.y = 30;
  dr.x = 47; dr.y = 30;
  assert.strictEqual(g.hiveScreened(dic, hive), true);
  dr.x = 50; dr.y = 33;
  assert.strictEqual(g.hiveScreened(dic, hive), false, 'kontaktissa mutta ei välissä');
  assert.strictEqual(g.hiveScreened(dic, dr), false, 'vain hive shipiä suojataan');
});

test('E2 A1-L7: Synapse Severed estää vain aluksen oman vaiston ohittamisen (FL s. 423)', () => {
  const g = custom(226, ['opp_tyranids_0', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  const [hive, dr] = g.aliveOf('A'); const dic = g.aliveOf('B')[0];
  hive.x = 30; hive.y = 30; dr.x = 40; dr.y = 30; dic.x = 85; dic.y = 30;
  g.applyCritical(hive, null, 9);
  g.d66 = () => 2;
  drain(g.synapticControl('A'));
  assert.strictEqual(hive.underSynapse, false);
  assert.strictEqual(dr.underSynapse, true, 'hive ohjaa yhä muita');
  assert.strictEqual(g.nearestSynapse(dr), hive, 'hive on yhä Bracen Ld-lähde');
});

/* ============================================================ PAKETTI E3
   Laivueet, synaptic control, re-rollit ja komentajat
   (handoff/speksit/KORJAUSLISTA.md luku E3, R1_laivueet.md, R2_rerollit_komentajat.md).
   RB = Rulebook v1.10, FL = Fleets WIP v0.36. */
const E3 = { dist: global.BFG.dist, D2R: global.BFG.D2R, gunneryDice: global.BFG.gunneryDice };
function d66Queue(g, rolls) {
  const q = rolls.slice();
  g.d66 = () => (q.length ? q.shift() : 12);
  return q;
}
function place(ship, x, y, headingDeg) {
  ship.x = x; ship.y = y; ship.px = x; ship.py = y;
  if (headingDeg != null) ship.heading = headingDeg * E3.D2R;
}

test('E3 R1: laivueet ovat opt-in ja syöte validoidaan (RB s. 95, FL s. 13, 370, 431)', () => {
  const g = custom(301, ['own_admech_3', 'own_admech_3'], ['dictator'], 'admech', 'admech');
  assert.ok(g.ships.every(s => s.squad && s.squad.implicit && s.squad.members.length === 1),
    'ilman opts.squadrons jokainen alus on oma laivueensa');
  const bad = (A, B, fA, fB, sq, re) => assert.throws(() => custom(302, A, B, fA, fB, { squadrons: sq }), re);
  bad(['dictator', 'own_admech_3'], ['terror'], 'admech', 'ork', { A: [[0, 1]] }, /sekä escortteja että capital/);
  bad(['opp_tyranids_0', 'opp_tyranids_1'], ['dictator'], 'tyranid', 'admech', { A: [[0, 1]] }, /yksilöitä/);
  bad(Array(13).fill('opp_tyranids_3'), ['dictator'], 'tyranid', 'admech',
    { A: [Array.from({ length: 13 }, (_, i) => i)] }, /raja 12/);
  bad(Array(7).fill('own_admech_3'), ['dictator'], 'admech', 'admech',
    { A: [[0, 1, 2, 3, 4, 5, 6]] }, /raja 6/);
  bad(['own_admech_3'], ['dictator'], 'admech', 'admech', { A: [[0, 3]] }, /ulkopuolella/);
  bad(['own_admech_3', 'own_admech_3'], ['dictator'], 'admech', 'admech', { A: [[0, 1], [1]] }, /kahdessa laivueessa/);
  bad(['own_admech_3'], ['dictator'], 'admech', 'admech', { C: [[0]] }, /tuntematon puoli/);
  const ok = custom(303, Array(10).fill('own_orks_4'), ['dictator'], 'ork', 'admech',
    { squadrons: { A: [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]] } });
  assert.strictEqual(ok.aliveOf('A')[0].squad.members.length, 10, 'orkkien escort-laivue saa olla 10 (FL s. 370)');
  /* E4d: escort dronet 11 + 1 + 1; yhden dronen laivue on moottorille yksittäinen alus */
  assert.deepStrictEqual(global.BFG.ROSTERS.opp_tyranids.squads.map(s => s.length), [8, 11, 2],
    'opp jako 8 Vanguard, 11 dronea (+ 2 yksinäistä), 2 Krakenia');
});

test('E3 R1: escort-laivue jakaa Ld:n, capital-laivue käyttää korkeinta elävää (RB s. 45, 95)', () => {
  const g = custom(304, ['own_admech_3', 'own_admech_3', 'own_admech_3', 'dictator', 'gothic'], ['terror'],
    'admech', 'ork', { squadrons: { A: [[0, 1, 2], [3, 4]] } });
  const [h1, h2, h3, dic, got] = g.aliveOf('A');
  assert.strictEqual(h2.ldBase, h1.ldBase); assert.strictEqual(h3.ldBase, h1.ldBase);
  dic.ldBase = 7; got.ldBase = 9;
  assert.strictEqual(g.unitLd(g.unitOf(dic)), 9, 'korkein Ld');
  got.hulk = true;
  assert.strictEqual(g.unitLd(g.unitOf(dic)), 7, 'vain elossa olevat (s. 95 "highest surviving")');
});

test('E3 R1: yksi Command check koko laivueelle ja käsky kaikille; under fire jos yksikin jäsen on blast markerissa (RB s. 46, 48, 95)', () => {
  const g = custom(305, ['own_admech_3', 'own_admech_3', 'own_admech_3'], ['terror'], 'admech', 'ork',
    { squadrons: { A: [[0, 1, 2]] } });
  const [a, b, c] = g.aliveOf('A');
  place(a, 30, 30, 0); place(b, 35, 30, 0); place(c, 40, 30, 0); place(g.aliveOf('B')[0], 80, 50, 180);
  for (const s of [a, b, c]) s.ldBase = 8;
  g.blast = [{ x: 40, y: 32.5 }];
  let calls = 0;
  g.d66 = () => { calls++; return 7; };
  drain(g.tryOrder(a, 'lock', {}, g.unitOf(a)));
  assert.strictEqual(calls, 1, 'yksi testi laivueelle');
  assert.deepStrictEqual([a, b, c].map(s => s.orders), ['lock', 'lock', 'lock']);
  assert.ok(g.logLines.some(l => l.text.includes('×3') && l.text.includes('−1 under fire') && l.text.includes('≤ 7')));
});

test('E3 R1: All Ahead Full — yksi heitto koko laivueelle (RB s. 46, 95)', () => {
  const g = custom(306, ['own_admech_3', 'own_admech_3'], ['terror'], 'admech', 'ork',
    { squadrons: { A: [[0, 1]] } });
  g.terrain = [];
  const [a, b] = g.aliveOf('A');
  place(a, 20, 30, 0); place(b, 20, 35, 0); place(g.aliveOf('B')[0], 85, 10, 180);
  a.orders = 'aaf'; b.orders = 'aaf';
  let n = 0;
  g.dice.nd6 = () => { n++; return 9; };
  drain(g.executeMove(a, { heading: 0, dist: 99 }));
  drain(g.executeMove(b, { heading: 0, dist: 99 }));
  assert.strictEqual(n, 1, 'lisämatka heitettiin kerran');
  assert.ok(Math.abs(a.x - b.x) < 0.01, 'molemmat liikkuivat saman matkan');
});

test('E3 R1: Brace koskee kaikkia laivueen jäseniä, yksi testi (RB s. 95, 47)', () => {
  const g = custom(307, ['own_admech_3', 'own_admech_3', 'own_admech_3'], ['terror'], 'admech', 'ork',
    { squadrons: { A: [[0, 1, 2]] } });
  installAI({ wantsBrace: () => true });
  const [a, b, c] = g.aliveOf('A'); const foe = g.aliveOf('B')[0];
  place(a, 30, 30, 0); place(b, 35, 30, 0); place(c, 40, 30, 0);
  for (const s of [a, b, c]) s.ldBase = 8;
  let calls = 0;
  g.d66 = () => { calls++; return 5; };
  drain(g.offerBrace(b, foe));
  assert.strictEqual(calls, 1);
  assert.deepStrictEqual([a, b, c].map(s => s.orders), ['brace', 'brace', 'brace']);
  assert.ok([a, b, c].every(s => s.braceLock));
});

test('E3 R1: muodostelma — yli 15 cm ketjusta pudonnut ei kuulu laivueeseen (RB s. 96)', () => {
  const g = custom(308, ['own_admech_3', 'own_admech_3', 'own_admech_3', 'own_admech_3'], ['terror'],
    'admech', 'ork', { squadrons: { A: [[0, 1, 2, 3]] } });
  const [a, b, c, d] = g.aliveOf('A');
  place(a, 10, 30); place(b, 24, 30); place(c, 38, 30); place(d, 70, 30);
  assert.deepStrictEqual(g.unitOf(b).map(s => s.id), [a, b, c].map(s => s.id), 'ketju 14 cm lenkein on ehjä');
  assert.deepStrictEqual(g.unitOf(d).map(s => s.id), [d.id], 'kaukainen jäsen on oma yksikkönsä');
  b.dead = true;
  assert.strictEqual(g.squadParts(a.squad).length, 3, 'keskimmäisen tuho katkaisee ketjun');
});

test('E3 (tarkastus UUSI-1): laivueen ainoa eloonjäänyt saa erikoiskäskyn, muodostelmasta pudonnut ei (RB s. 96)', () => {
  const run = (deadIdx) => {
    const g = custom(3081, ['own_admech_3', 'own_admech_3', 'own_admech_3'], ['terror'],
      'admech', 'ork', { squadrons: { A: [[0, 1, 2]] } });
    g.terrain = [];
    const [a, b, c] = g.aliveOf('A');
    place(a, 20, 30, 0); place(b, 25, 30, 0); place(c, 20, 55, 0); place(g.aliveOf('B')[0], 85, 30, 180);
    for (const i of deadIdx) [a, b, c][i].dead = true;
    let seen = null;
    installAI({ planMove: (_g, ship, ctx) => {
      seen = ctx || null;
      return ctx && Object.prototype.hasOwnProperty.call(ctx, 'forceOrder')
        ? { order: ctx.forceOrder, heading: 0, dist: ship.speed() }
        : { order: 'aaf', heading: 0, dist: 99 };
    } });
    g.d66 = () => 2;
    const mover = deadIdx.includes(0) ? (deadIdx.includes(2) ? b : c) : a;
    assert.deepStrictEqual(g.unitOf(mover).map(s => s.id), [mover.id], 'liikkuja on yksin komentoyksikkönä');
    drain(g.moveShip(mover));
    return { mover, seen };
  };
  // kaksi toveria kuollut: yksinäinen alus (unitOf) — käsky sallitaan
  const lone = run([0, 1]);
  assert.strictEqual(lone.mover.orders, 'aaf', 'ainoa eloonjäänyt ottaa All Ahead Fullin');
  // elävä toveri 25 cm päässä: muodostelmasta pudonnut — ei käskyä, suunnitelma ilman käskyä
  const out = run([0]);
  assert.strictEqual(out.mover.orders, null, 'pudonnut ei ota laivueen käskyjä (T-E3-3)');
  assert.ok(out.seen && out.seen.forceOrder === null && out.seen.mates.length === 1, 'tekoäly suunnittelee pudonneen liikkeen ilman käskyä');
});

test('E3 (tarkastus UUSI-2): Eldarin toinen liike tuntee laivuetoverit (RB s. 96; FL s. 302-303)', () => {
  const g = custom(3082, ['own_eldar_3', 'own_eldar_3', 'own_eldar_3'], ['terror'], 'eldar', 'ork',
    { squadrons: { A: [[0, 1]] } });
  g.terrain = [];
  const [a, b, lone] = g.aliveOf('A');
  place(a, 20, 30, 0); place(b, 25, 30, 0); place(lone, 20, 50, 0); place(g.aliveOf('B')[0], 85, 30, 180);
  const seen = new Map();
  installAI({ planMove: (_g, ship, ctx) => { seen.set(ship.id, ctx || null); return { order: null, heading: 0, dist: 5 }; } });
  drain(g.eldarSecondMove('A'));
  assert.deepStrictEqual(seen.get(a.id).mates.map(s => s.id), [b.id], 'laivuetoveri annetaan tekoälylle');
  assert.deepStrictEqual(seen.get(b.id).mates.map(s => s.id), [a.id]);
  assert.strictEqual(seen.get(lone.id), null, 'laivueeton alus kulkee entistä polkua');
});

test('E3 (tarkastus UUSI-3): laivue laivuetta vastaan — saman kaaren FP summautuu, vaikka ampujien lähin jäsen eroaa (RB s. 99)', () => {
  const g = custom(3083, ['own_admech_4', 'own_admech_4', 'own_admech_4', 'own_admech_4'],
    ['own_admech_4', 'own_admech_4', 'own_admech_4'], 'admech', 'admech',
    { squadrons: { A: [[0, 1, 2, 3]], B: [[0, 1, 2]] } });
  g.terrain = []; g.blast = [];
  const shooters = g.aliveOf('A'), targets = g.aliveOf('B');
  shooters.forEach((s, i) => place(s, 20, 20 + 5 * i, 0));
  targets.forEach((t, i) => place(t, 40, 21 + 6 * i, 90));          // rivissä, sivuttain ampujiin nähden
  for (const s of g.ships) { s.orders = null; s.movedThisTurn = 10; }
  const aims = shooters.map(s => g.squadTargets([s], s.profile.weapons[0], targets[0])[0].id);
  assert.ok(new Set(aims).size > 1, 'ampujien lähin kohdejäsen eroaa (testin lähtöoletus)');
  const w = shooters[0].profile.weapons[0];
  const col = g.baseColumnFor(targets[0], shooters[0], w);
  const pools = [];
  const pool0 = g.dice.pool.bind(g.dice);
  g.dice.pool = (n) => { pools.push(n); return pool0(n); };
  drain(g.squadShoots(g.unitOf(shooters[0])));
  assert.deepStrictEqual(pools, [global.BFG.gunneryDice(16, col)],
    'yksi yhdistetty salvo FP 4+4+4+4 = 16 sarakkeessa ' + col + ', ei ' + pools.join('+'));
});

test('E3 R1: osumat lähimmälle kaaressa olevalle jäsenelle, kilpi ensin, ylijäämä seuraavalle (RB s. 97 esimerkki)', () => {
  const g = custom(309, ['gothic'], ['own_admech_4', 'own_admech_4', 'own_admech_4', 'own_admech_4'],
    'admech', 'admech', { squadrons: { B: [[0, 1, 2, 3]] } });
  const got = g.aliveOf('A')[0];
  const [f0, f1, f2, f3] = g.aliveOf('B');
  place(got, 50, 30, 0);
  // vasen kaari = -y; f0 on lähin mutta takakaaressa (ei saa tulta)
  place(f0, 42, 31, 90); place(f1, 50, 20, 90); place(f2, 55, 17, 90); place(f3, 60, 14, 90);
  const lance = got.profile.weapons.find(w => w.type === 'lance' && w.arc === 'L');
  const list = g.squadTargets([got], lance, f2);
  assert.deepStrictEqual(list.map(s => s.id), [f1, f2, f3].map(s => s.id), 'lähin ensin, takakaaren alus ei kelpaa');
  got.gift = null;                                  // ei Augmented Weapon Relays -kuutostuplausta
  g.dice.pool = (n) => Array(n).fill(4).map((v, i) => (i < 3 ? 5 : 1));
  rollQueue(g, []);
  drain(g.fireLance(got, lance, f3));
  assert.strictEqual(f1.dead, true, '1. osuma kaatoi kilven, 2. tuhosi');
  assert.strictEqual(f2.dead, false); assert.strictEqual(f2.shields(), 0, '3. osuma seuraavan kilpeen');
  assert.strictEqual(f0.dead, false, 'kaaren ulkopuolinen lähempi alus ei voi saada osumaa');
});

test('E3 R1: 10 osumaa mutta vain 3 kantamalla — enintään 3 tuhoutuu (RB s. 97)', () => {
  const g = custom(310, ['dictator'], Array(5).fill('opp_tyranids_3'), 'admech', 'tyranid',
    { squadrons: { B: [[0, 1, 2, 3, 4]] } });
  const dic = g.aliveOf('A')[0]; const dr = g.aliveOf('B');
  place(dic, 40, 50, 0);
  [40, 44, 48, 52, 56].forEach((x, i) => place(dr[i], x, 50 - (i < 3 ? 40 : 46), 0));
  const bat = dic.profile.weapons.find(w => w.type === 'battery' && w.arc === 'L');
  const list = g.squadTargets([dic], bat, dr[0]);
  assert.strictEqual(list.length, 3, 'vain kantamalla (45 cm) olevat');
  const hits = Array.from({ length: 10 }, () => ({ dieRoll: 6 }));
  drain(g.allocateSquadHits(list, dic, hits, function* (m) { yield* g.applyHits(m, 1, dic, true, 'testi'); }));
  assert.strictEqual(dr.filter(s => s.dead).length, 3);
  assert.ok(g.logLines.some(l => l.text.includes('osumaa ei voinut kohdistua')), 'ylijäämä hukkuu');
});

test('E3 R1: sekapanssari — nopat pienimmästä alkaen lähimmälle jota ne voivat vahingoittaa (RB s. 98)', () => {
  const g = custom(311, ['dictator'], ['opp_tyranids_4', 'opp_tyranids_2'], 'admech', 'tyranid',
    { squadrons: { B: [[0, 1]] } });
  const dic = g.aliveOf('A')[0]; const [kr, va] = g.aliveOf('B');
  place(dic, 40, 50, 0); place(kr, 40, 30, 90); place(va, 50, 28, 90);
  const bat = dic.profile.weapons.find(w => w.type === 'battery' && w.arc === 'L');
  dic.gift = null;
  g.blast = [{ x: 50, y: 30.5 }];                   // Vanguardin ainoa sporepilvi on jo peitossa
  g.dice.pool = () => [4, 5, 6];
  rollQueue(g, [1, 1, 1, 1]);                      // Krakenin 4+ pelastus epäonnistuu
  drain(g.fireBattery(dic, bat, kr));
  assert.strictEqual(va.dead, true, '5 ei riitä Krakenille (6+), joten se menee Vanguardille');
  assert.strictEqual(kr.dead, true, '6 lähimmälle eli Krakenille');
});

test('E3 R1: laivueen yhdistetty patterituli — FP summataan ja escort-laivue puolitetaan kerran (RB s. 99, 62)', () => {
  const g = custom(312, ['own_admech_3', 'own_admech_3', 'own_admech_3'], ['terror'], 'admech', 'ork',
    { squadrons: { A: [[0, 1, 2]] } });
  const hs = g.aliveOf('A'); const foe = g.aliveOf('B')[0];
  place(hs[0], 30, 30, 0); place(hs[1], 30, 34, 0); place(hs[2], 30, 38, 0); place(foe, 50, 34, 90);
  for (const s of hs) s.orders = 'br';            // Burn Retros puolittaa aseet
  g.dice.pool = (n) => Array(n).fill(1);
  drain(g.squadShoots(hs));
  const line = g.logLines.find(l => l.text.includes('yhdistetty patterituli'));
  assert.ok(line && line.text.includes('FP 1+1+1 puolitettuna = 2'), 'ceil(3/2) = 2, ei 3 × ceil(1/2)');
  assert.strictEqual(E3.gunneryDice(2, 1) > 0, true);
});

test('E3 A2-L22: escort-VP vain kun koko laivue on tuhottu; irtautunut laivue 10 % / 25 % (RB s. 57, 123)', () => {
  const mk = () => custom(313, ['dictator'], ['own_admech_3', 'own_admech_3', 'own_admech_3'], 'admech', 'admech',
    { scenarioType: 'fleetengagement', squadrons: { B: [[0, 1, 2]] } });
  let g = mk();
  let [a, b, c] = g.aliveOf('B');
  const P = a.points + b.points + c.points;
  a.dead = true; b.dead = true; g.recalculateVP();
  assert.strictEqual(g.vp.A, 0, 'osittainen kaato ei anna mitään');
  c.dead = true; g.recalculateVP();
  assert.strictEqual(g.vp.A, P, 'koko laivue = laivueen arvo');
  g = mk(); [a, b, c] = g.aliveOf('B');
  a.dead = true; b.dead = true;
  c.disengaged = true; c.dead = true; g.noteSquadLeft(c); g.recalculateVP();
  assert.strictEqual(g.vp.A, Math.ceil(P * 0.25), 'crippled (2/3 menetetty) irtautui: 25 % koko arvosta');
  g = mk(); [a, b, c] = g.aliveOf('B');
  for (const s of [a, b, c]) { s.disengaged = true; s.dead = true; g.noteSquadLeft(s); }
  g.recalculateVP();
  assert.strictEqual(g.vp.A, Math.ceil(P * 0.10));
  const g2 = custom(314, ['dictator'], ['own_admech_3'], 'admech', 'admech', { scenarioType: 'fleetengagement' });
  g2.aliveOf('B')[0].dead = true; g2.recalculateVP(); g2.recalculateVP();
  assert.strictEqual(g2.approximations.escort_implicit_squadron.n, 1, 'laivueeton escort kirjataan kerran');
});

test('E3 A1-L1/P4: synapsi — yksi testi ohjaa koko laivueen, ketju jatkuu kunnes epäonnistuu, toinen hive saa yrittää uudelleen (FL s. 416, RB s. 48)', () => {
  const mk = (variants) => custom(315, ['opp_tyranids_0', 'opp_tyranids_1', 'opp_tyranids_2', 'opp_tyranids_2',
    'opp_tyranids_3', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech',
    { squadrons: { A: [[2, 3], [4, 5]] }, variants });
  let g = mk();
  let [h9, h8, v1, v2, d1, d2] = g.aliveOf('A');
  place(h9, 30, 30, 0); place(h8, 30, 50, 0); place(v1, 50, 30, 0); place(v2, 53, 30, 0);
  place(d1, 50, 50, 0); place(d2, 53, 50, 0); place(g.aliveOf('B')[0], 150, 100, 180);
  d66Queue(g, [2, 2, 2, 2]);
  drain(g.synapticControl('A'));
  assert.ok([h9, h8, v1, v2, d1, d2].every(s => s.underSynapse), 'Ld9-hiven ketju ohjasi kaikki');
  assert.strictEqual(g.synapseStats.tests, 4, 'laivue = yksi testi (4 yksikköä)');

  g = mk();
  [h9, h8, v1, v2, d1, d2] = g.aliveOf('A');
  place(h9, 30, 30, 0); place(h8, 30, 50, 0); place(v1, 50, 30, 0); place(v2, 53, 30, 0);
  place(d1, 50, 50, 0); place(d2, 53, 50, 0); place(g.aliveOf('B')[0], 150, 100, 180);
  // Ld9 onnistuu kerran ja epäonnistuu (ketju katkeaa); Ld8 yrittää samaa uudelleen ja onnistuu
  const order = g.defaultSynapseOrder(g.unitsOf('A'));
  d66Queue(g, [2, 12, 2, 2, 2]);
  drain(g.synapticControl('A'));
  const first = order[0], second = order[1];
  assert.ok(first.members.every(s => s.underSynapse));
  assert.ok(second.members.every(s => s.underSynapse), 'epäonnistunutta yritti toinen hive');
  assert.ok(g.logLines.some(l => l.text.includes('synaptic control epäonnistui')));

  g = mk({ synapse: 'one' });
  [h9, h8] = g.aliveOf('A');
  place(h9, 30, 30, 0); place(h8, 30, 50, 0);
  g.aliveOf('A').slice(2).forEach((s, i) => place(s, 50 + 3 * (i % 2), i < 2 ? 30 : 50, 0));
  place(g.aliveOf('B')[0], 150, 100, 180);
  d66Queue(g, [2, 2, 2, 2]);
  drain(g.synapticControl('A'));
  assert.strictEqual(g.synapseStats.tests, 2, 'variantti one: yksi yritys per hive');

  g = mk({ synapse: 'full' });
  drain(g.synapticControl('A'));
  assert.ok(g.aliveOf('A').every(s => s.underSynapse), 'variantti full: vuokaaviota ei noudateta');
  assert.strictEqual(g.result, null);
});

test('E3 A1-L1: synapsitesti on Command check — −1 under fire ja +1 enemy contacts (FL s. 416, RB s. 48)', () => {
  const g = custom(316, ['opp_tyranids_1', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  const [hive, dr] = g.aliveOf('A'); const foe = g.aliveOf('B')[0];
  place(hive, 30, 30, 0); place(dr, 45, 30, 0); place(foe, 150, 100, 180);
  g.blast = [{ x: 30, y: 32.5 }];
  foe.orders = 'lock';
  d66Queue(g, [8, 8]);
  drain(g.synapticControl('A'));
  const line = g.logLines.find(l => l.text.includes('🧠'));
  assert.ok(line.text.includes('Ld 8') && line.text.includes('−1 under fire') && line.text.includes('+1 enemy contacts'));
  foe.orders = null;
  d66Queue(g, [8]);
  drain(g.synapticControl('A'));
  assert.ok(g.logLines.some(l => l.text.includes('epäonnistui') && l.text.includes('Ld 7')), '8 > 7 ilman +1:tä');
});

test('E3 A1-L1: tekoäly ei käytä synapsia yksikköön, jonka vaisto vastaa suunnitelmaa (ehto 6) (FL s. 416-417)', () => {
  const g = custom(317, ['opp_tyranids_0', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech');
  global.BFGAI = REAL_AI;
  const [hive, dr] = g.aliveOf('A'); const foe = g.aliveOf('B')[0];
  place(hive, 30, 30, 0); place(dr, 40, 60, 0); place(foe, 30, 110, 0);
  hive.bayLoaded = false;
  const units = g.unitsOf('A');
  for (const u of units) { u.ref = u.members[0]; u.ib = g.instinctiveOrder(u.ref); }
  const hu = units.find(u => u.members[0] === hive);
  assert.strictEqual(hu.ib.cond, 6);
  const picked = REAL_AI.synapseTargets(g, 'A', units);
  assert.ok(!picked.includes(hu), 'hive jonka vaisto on vain Reload Ordnance ei ole kohde');
  installAI();
});

test('E3 A1-L17: drone screen vain laivueelta, jossa on pelkkiä escort droneja (FL s. 432, 437)', () => {
  const g = custom(318, ['opp_tyranids_0', 'opp_tyranids_3', 'opp_tyranids_2'], ['dictator'], 'tyranid', 'admech',
    { squadrons: { A: [[1, 2]] } });
  const [hive, dr, va] = g.aliveOf('A'); const dic = g.aliveOf('B')[0];
  place(hive, 50, 30); place(dic, 20, 30); place(dr, 47, 30); place(va, 45, 36);
  assert.strictEqual(g.hiveScreened(dic, hive), false, 'drone + Vanguard -laivue ei suojaa');
  const g2 = custom(318, ['opp_tyranids_0', 'opp_tyranids_3', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech',
    { squadrons: { A: [[1, 2]] } });
  const [hive2, d1, d2] = g2.aliveOf('A'); const dic2 = g2.aliveOf('B')[0];
  place(hive2, 50, 30); place(dic2, 20, 30); place(d1, 47, 30); place(d2, 45, 36);
  assert.strictEqual(g2.hiveScreened(dic2, hive2), true);
});

test('E3 R2: re-roll — epäonnistunut testi uusitaan kerran ja toinen tulos jää voimaan (RB s. 40, 48; FL s. 11)', () => {
  const g = custom(319, ['dictator', 'gothic'], ['terror'], 'admech', 'ork', { rerolls: { A: 2 } });
  installAI({ wantsReroll: () => true });
  const [dic, got] = g.aliveOf('A');
  dic.ldBase = 8; got.ldBase = 8;
  d66Queue(g, [11, 6]);
  drain(g.tryOrder(dic, 'lock', {}));
  assert.strictEqual(dic.orders, 'lock');
  assert.strictEqual(g.rerolls.A.left, 1);
  let calls = 0;
  g.d66 = () => { calls++; return 12; };
  drain(g.tryOrder(got, 'lock', {}));
  assert.strictEqual(calls, 2, 'vain yksi uusinta per testi vaikka uusintoja olisi jäljellä');
  assert.strictEqual(g.rerolls.A.left, 0);
  assert.strictEqual(got.orders, null);
  assert.strictEqual(g.orderFailed.A, true);
});

test('E3 R2: lippulaivan Bridge Smashed vie komentajan uusinnat; escortin ilmainen asteroidiuusinta on testin ainoa uusinta (FL s. 11; RB s. 40, 67, 110)', () => {
  const g = custom(320, ['dictator', 'own_admech_3'], ['terror'], 'admech', 'ork', { rerolls: { A: { n: 2, flagship: 0 } } });
  installAI({ wantsReroll: () => true });
  const [dic, hunter] = g.aliveOf('A');
  assert.strictEqual(g.rerollAvailable('A'), true);
  let rolls = 0;
  g.dice.nd6 = () => { rolls++; return 12; };
  drain(g.navigateAsteroid(hunter, { id: 'a1', name: 'kenttä' }, false));
  assert.strictEqual(rolls, 2, 'heitto + escortin ilmainen uusinta, ei komentajan uusintaa');
  assert.strictEqual(g.rerolls.A.left, 2);
  dic.crits.push({ key: 'bridge', name: 'Bridge Smashed', repairable: false });
  assert.strictEqual(g.rerollAvailable('A'), false);
  const g2 = custom(321, ['opp_tyranids_0'], ['dictator'], 'tyranid', 'admech', { rerolls: { A: 1 } });
  assert.strictEqual(g2.rerolls.A.flagship, null, 'Hive Mind Influence on laivastotasoinen (FL s. 430)');
  assert.throws(() => custom(322, ['dictator'], ['terror'], 'admech', 'ork', { rerolls: { A: -1 } }), /kokonaisluku/);
});

test('E3 R2: komentajan Ld — Chaos Warmaster +2 max 9, Pirate Prince +2 max 10 (FL s. 234, 316)', () => {
  const R = global.BFG.ROSTERS;
  for (let seed = 1; seed <= 12; seed++) {
    const g = custom(seed, R.own_chaos.ships, R.own_eldar.ships, 'chaos', 'eldar');
    const desp = g.aliveOf('A')[0], star = g.aliveOf('B')[0];
    const chaosRolled = [0, 6, 7, 7, 8, 8, 9][desp.ldRoll];
    const eldarRolled = [0, 7, 8, 8, 9, 9, 10][star.ldRoll];
    assert.strictEqual(desp.ldBase, Math.min(9, chaosRolled + 2));
    assert.strictEqual(star.ldBase, Math.min(10, eldarRolled + 2));
  }
  assert.strictEqual(R.own_chaos.rerolls, 1);
  assert.strictEqual(R.own_orks.rerolls, 3);
  assert.strictEqual(R.own_tyranids.rerolls, 2);
  assert.strictEqual(R.opp_tyranids.rerolls, 1);
});

test('E3 R1: Fleet Engagement -pystytys laivueittain — laivueet ovat heti muodostelmassa (RB s. 96, 143)', () => {
  const R = global.BFG.ROSTERS;
  for (let seed = 1; seed <= 6; seed++) {
    /* E4d: tasajako divisioonien kesken = deploy 'spread' (oletus 'together' testataan erikseen) */
    const g = custom(seed, R.opp_tyranids.ships, R.own_admech.ships, 'tyranid', 'admech',
      { scenarioType: 'fleetengagement', squadrons: { A: R.opp_tyranids.squads, B: R.own_admech.squads },
        doctrine: { A: { deploy: 'spread' }, B: { deploy: 'spread' } } });
    for (const sq of g.squads.filter(q => !q.implicit)) {
      assert.strictEqual(g.squadParts(sq).length, 1, 'siemen ' + seed + ': ' + sq.members[0].short + ' hajallaan');
    }
    const drones = g.squads.filter(q => !q.implicit && q.members.every(s => s.profile.screensHive));
    const hiveZones = new Set(g.aliveOf('A').filter(s => s.profile.hive).map(s => s.feZone));
    assert.ok(drones.every(q => hiveZones.has(q.members[0].feZone)), 'drone-laivueet hive-divisioonissa');
  }
});

/* ======================================================= E4 (vaihe 2b) */

test('E4 A2-L14: irtautumistesti liikevaiheen lopussa, modifierit +1 blast 5 cm / −1 vihollinen 15 cm (RB s. 56-57)', () => {
  const mk = (rolls) => {
    const g = custom(1601, ['gothic'], ['terror', 'onslaught'], 'admech', 'ork',
      { doctrine: { A: { disengage: 'auto' } } });
    installAI({ wantsDisengage: () => true });
    const s = g.aliveOf('A')[0], e = g.aliveOf('B')[0], far = g.aliveOf('B')[1];
    s.x = 60; s.y = 60; e.x = 70; e.y = 60; far.x = 150; far.y = 100;
    g.blast = [{ x: 64, y: 60, id: 'b1' }, { x: 60, y: 64, id: 'b2' }];
    g.terrain = [];
    const q = rolls.slice();
    g.d66 = () => q.shift();
    return { g, s };
  };
  // Ld + 2 (blast) − 1 (vihollinen) = Ld + 1; 11 ja 12 epäonnistuvat aina
  let t = mk([0]);
  const eff = Math.min(10, t.s.ld() + 1);
  t = mk([eff]);
  drain(t.g.disengagePhase('A'));
  assert.ok(t.s.disengaged && t.s.dead, 'läpäisty testi irtauttaa');
  assert.ok(t.g.logLines.some(l => /irtautui taistelusta: Ld-testi/.test(l.text) && /\+2 blast markerit/.test(l.text) &&
    /−1 vihollista 15 cm:n sisällä/.test(l.text)), 'modifierit lokissa');
  t = mk([eff + 1]);
  drain(t.g.disengagePhase('A'));
  assert.ok(!t.s.disengaged && t.s.alive, 'epäonnistunut jää pöydälle');
  assert.strictEqual(t.s.disengageFailedSerial, t.g.fleetTurnSerial.A, 'ei ammu eikä laukaise tällä vuorolla');
  /* oletusdoktriinilla (never) ei testiä */
  const g0 = custom(1601, ['gothic'], ['terror'], 'admech', 'ork');
  installAI({ wantsDisengage: () => true });
  drain(g0.disengagePhase('A'));
  assert.ok(!g0.aliveOf('A')[0].disengaged);
});

test('E4 A2-L14: irtautunut crippled capital antaa 25 % ja ehjä 10 % VP:stä (RB s. 123); FE päättyy kun laivasto on poissa (RB s. 143)', () => {
  const g = custom(1602, ['gothic', 'lunar'], ['terror'], 'admech', 'ork',
    { scenarioType: 'fleetengagement', doctrine: { A: { disengage: 'auto' } } });
  installAI({ wantsDisengage: () => true });
  const all = g.aliveOf('A');                       // mukana voi olla Quest-kuljetus (zeroVP)
  const [a, b] = all.filter(s => s.key === 'gothic' || s.key === 'lunar');
  a.hits = Math.floor(a.hitsMax / 2);
  assert.ok(a.crippled && !b.crippled);
  drain(g.leaveTable(all, 'irtautui taistelusta: testi'));
  g.recalculateVP();
  const up = (n) => Math.ceil(n - 1e-9);
  const others = all.filter(s => s !== a && s !== b && !s.zeroVP).reduce((n, s) => n + up((s.points || 0) * 0.10), 0);
  assert.strictEqual(g.vp.B, up(a.points * 0.25) + up(b.points * 0.10) + others);
  assert.ok(g.over, 'kaikki irtautuneet → peli päättyy');
});

test('E4 A2-L14: Necron fade out irtautuu automaattisesti ilman testiä (Fleets s. 402)', () => {
  const g = custom(1603, ['necron_scythe_class_harvest_ship'], ['dictator'], 'necron', 'admech',
    { doctrine: { A: { disengage: 'auto' } } });
  installAI({ wantsDisengage: () => true });
  let rolls = 0;
  g.d66 = () => { rolls++; return 12; };
  drain(g.disengagePhase('A'));
  assert.ok(g.of('A')[0].disengaged, 'fade out');
  assert.strictEqual(rolls, 0, 'ei Ld-testiä');
  assert.ok(!g.approximations.necron_fade_out_unused || g.doctrine.A.disengage !== 'auto');
});

test('E4 A2-L14: tyranidi irtautuu vain synapsitestin ja hiven Ld-testin jälkeen (Fleets s. 418)', () => {
  const R = global.BFG.ROSTERS;
  const mk = () => {
    const g = custom(1604, R.opp_tyranids.ships.slice(0, 3), ['gothic'], 'tyranid', 'admech',
      { doctrine: { A: { disengage: 'auto' } } });
    installAI({ wantsDisengage: (_g, members) => members.some(m => !m.profile.hive) });
    const [hive, , drone] = g.aliveOf('A');
    const foe = g.aliveOf('B')[0];
    isolate(g, [hive, drone, foe]);
    hive.x = 40; hive.y = 40; drone.x = 60; drone.y = 40; foe.x = 160; foe.y = 100;
    g.blast = []; g.terrain = [];
    return { g, hive, drone };
  };
  let t = mk();
  const q = [t.hive.ld(), t.hive.ld()];
  t.g.d66 = () => q.shift();
  drain(t.g.disengagePhase('A'));
  assert.ok(t.drone.disengaged, 'synapsi ja Ld läpi');
  t = mk();
  t.g.d66 = () => 12;
  drain(t.g.disengagePhase('A'));
  assert.ok(!t.drone.disengaged && /synaptic control/.test(t.g.logLines.map(l => l.text).join('\n')), 'synapsi epäonnistui');
  t = mk();
  t.drone.x = 150; t.drone.y = 20;            // hive yli 45 cm päässä
  t.g.d66 = () => 2;
  drain(t.g.disengagePhase('A'));
  assert.ok(!t.drone.disengaged, 'ei hiveä synapsikantamalla → ei irtautumista');
});

test('E4 korjaus O2: capital-laivueen alukset irtautuvat erikseen omalla perus-Ld:llä; epäonnistunut putoaa laivueesta (RB s. 57)', () => {
  const mk = (roll) => {
    const g = custom(1611, ['gothic', 'lunar'], ['terror'], 'admech', 'ork',
      { doctrine: { A: { disengage: 'auto' } }, squadrons: { A: [[0, 1]] } });
    const calls = [];
    installAI({ wantsDisengage: (_g, members) => { calls.push(members.length); return members.some(m => m.crippled); } });
    const [a, b] = g.aliveOf('A').filter(s => s.key === 'gothic' || s.key === 'lunar');
    const e = g.aliveOf('B')[0];
    isolate(g, [a, b, e]);
    a.x = 60; a.y = 60; b.x = 66; b.y = 60; e.x = 160; e.y = 100;
    a.ldBase = 5; b.ldBase = 9;                // laivueen korkein on 9, irtautuja käyttää omaansa
    a.hits = Math.floor(a.hitsMax / 2);
    g.blast = []; g.terrain = [];
    g.d66 = () => roll;
    return { g, a, b, calls };
  };
  let t = mk(5);
  assert.ok(t.g.inSquad(t.a) && t.a.squad === t.b.squad, 'lähtötilanne: sama capital-laivue');
  drain(t.g.disengagePhase('A'));
  assert.ok(t.calls.length === 2 && t.calls.every(n => n === 1), 'jokainen capital arvioidaan ja testataan erikseen');
  assert.ok(t.a.disengaged && !t.b.disengaged && t.b.alive, 'vain crippled irtautuu; ehjä toveri jää pöydälle');
  assert.ok(t.g.logLines.some(l => /Ld-testi 5 ≤ 5/.test(l.text)), 'oma Ld 5 (ei laivueen korkein 9)');
  t = mk(6);
  drain(t.g.disengagePhase('A'));
  assert.ok(!t.a.disengaged && t.a.alive, '6 > oma Ld 5 → epäonnistuu vaikka laivueen korkein olisi 9');
  assert.ok(!t.g.inSquad(t.a) && !t.b.squad.members.includes(t.a) && t.a.squad.droppedFrom === t.b.squad.id,
    'epäonnistunut putoaa laivueesta eikä liity takaisin');
  assert.strictEqual(t.g.dstats.A.squadDrops, 1);
  assert.ok(t.g.logLines.some(l => /putoaa laivueesta/.test(l.text)));
});

test('E4 korjaus O4: Leadership 1 tai alle pakottaa irtautumisyrityksen; never-doktriini kirjaa approksimaation (RB s. 57)', () => {
  const mk = (doc) => {
    const g = custom(1612, ['gothic'], ['terror'], 'admech', 'ork', { doctrine: { A: { disengage: doc } } });
    const s = g.aliveOf('A').find(x => x.key === 'gothic');
    s.ldBase = 7;
    s.crits.push({ key: 'bridge', name: 'Bridge Smashed', repairable: false });
    return { g, s };
  };
  let t = mk('never');
  assert.strictEqual(t.g.ldForcesDisengage(t.s), false, 'Ld 4 ei pakota');
  t.s.crits.push({ key: 'bridge', name: 'Bridge Smashed', repairable: false });
  assert.strictEqual(t.g.ldForcesDisengage(t.s), true, 'Ld 7 − 6 = 1 pakottaa');
  drain(t.g.disengagePhase('A'));
  assert.ok(t.g.approximations.disengage_ld1_forced_missing, 'never: pakko kirjataan approksimaationa');
  /* tyranidien bio-aluksilla ei ole omaa Ld:tä (Fleets s. 416) */
  const R = global.BFG.ROSTERS;
  const gt = custom(1613, R.opp_tyranids.ships.slice(0, 3), ['gothic'], 'tyranid', 'admech');
  assert.ok(gt.aliveOf('A').every(s => !gt.ldForcesDisengage(s)), 'tyranidit eivät kuulu Ld 1 -pakkoon');
});

test('E4 luku 4.3: alus joka ajaa kahden vihollisaallon läpi kohtaa molemmat (RB s. 75)', () => {
  const g = fresh(1605);
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  const owner = g.aliveOf('B')[0];
  isolate(g, [ship, owner]);
  owner.x = 170; owner.y = 110;
  ship.x = 40; ship.y = 60; ship.heading = 0;
  g.blast = []; g.terrain = [];
  const wave = (id) => ({ kind: 'craft', id, fleet: 'B', owner: owner.id, x: 50, y: 60, px: 50, py: 60,
    markers: [{ craft: 'assault' }], targetId: ship.id, mission: 'strike', speed: 30 });
  g.ord = [wave('W1'), wave('W2')];
  rollQueue(g, [1, 1, 1, 1, 1, 1, 1, 1]);
  drain(g.executeMove(ship, { heading: 0, dist: 20 }));
  assert.strictEqual(g.ord.length, 0, 'molemmat aallot hyökkäsivät ja poistuivat');
  assert.strictEqual(g.logLines.filter(l => /ajoi ordnanceen/.test(l.text)).length, 2);
  assert.strictEqual(g.dstats.A.ranIntoOrdnance, 2);
});

test('E4 luku 4.1: doktriiniaalto liikkuu 0..nopeus tehtävänsä mukaan (RB s. 79 "up to")', () => {
  const g = fresh(1606);
  const own = g.aliveOf('A').find(s => s.key === 'dictator');
  const foe = g.aliveOf('B')[0];
  isolate(g, [own, foe]);
  own.x = 30; own.y = 30; foe.x = 150; foe.y = 100;
  g.blast = []; g.terrain = [];
  const m = { kind: 'craft', id: 'D1', fleet: 'A', owner: own.id, x: 60, y: 40, px: 60, py: 40,
    markers: [{ craft: 'starhawk' }], targetId: foe.id, mission: 'mine', speed: 20, doc: true };
  g.ord = [m];
  installAI({ craftMove: () => ({ heading: 0, dist: 0, park: true }) });
  drain(g.moveOrdnance(m));
  assert.deepStrictEqual([m.x, m.y], [60, 40], 'pysyi paikallaan');
  installAI({ craftMove: () => ({ heading: 0, dist: 7 }) });
  drain(g.moveOrdnance(m));
  assert.ok(Math.abs(m.x - 67) < 1e-9, 'liikkui 7 cm');
  installAI({ craftMove: () => ({ heading: 0, dist: 99 }) });
  drain(g.moveOrdnance(m));
  assert.ok(Math.abs(m.x - 87) < 1e-9, 'enintään nopeus 20 cm');
  assert.strictEqual(g.dstats.A.craftMoves, 3);
  assert.strictEqual(g.dstats.A.craftParked, 1);
});

test('E4 luku 4.2: laukaisu useaan aaltoon, yhteensä enintään hangaarien verran (RB s. 85, s. 73)', () => {
  const g = fresh(1607);
  const ship = g.aliveOf('A').find(s => s.key === 'dictator');
  const target = g.aliveOf('B')[0];
  installAI({
    usesDoctrineCraft: () => true,
    craftPlanDoctrine: (_g, _s, n) => ({ waves: [
      { mix: ['fury', 'fury'], mission: 'intercept', target, intercept: null },
      { mix: ['starhawk', 'starhawk', 'starhawk'], mission: 'strike', target }] }),
  });
  drain(g.launchOrdnance(ship));
  const waves = g.ord.filter(o => o.owner === ship.id && o.kind === 'craft');
  assert.strictEqual(waves.length, 2, 'kaksi aaltoa');
  assert.deepStrictEqual(waves.map(w => w.markers.length), [2, 2], 'neljä hangaaria: 2 + 2');
  assert.deepStrictEqual(waves.map(w => w.mission), ['intercept', 'strike']);
  assert.ok(waves.every(w => w.doc));
  assert.strictEqual(ship.bayLoaded, false);
});

test('E4 A2-L19: lähin vihollisen ordnance ammutaan aluskohteen sijaan ilman Ld-testiä (RB s. 75); tyranidi ei koskaan (Fleets s. 418)', () => {
  const g = fresh(1608);
  const ship = g.aliveOf('A').find(s => s.key === 'gothic') || g.aliveOf('A')[0];
  const foe = g.aliveOf('B')[0];
  isolate(g, [ship, foe]);
  /* kohde ja aalto aluksen kyljessä (sivukaaren patterit ja lanssit) */
  ship.x = 40; ship.y = 60; ship.heading = 0; foe.x = 40; foe.y = 35; foe.heading = Math.PI / 2;
  g.blast = []; g.terrain = [];
  const wave = { kind: 'craft', id: 'W9', fleet: 'B', owner: foe.id, x: 40, y: 50, px: 40, py: 50,
    markers: [{ craft: 'assault' }, { craft: 'assault' }], targetId: ship.id, mission: 'strike', speed: 30 };
  g.ord = [wave];
  let asked = 0;
  installAI({ ordnanceShot: (_g, _s, _w, _c, marker) => { asked++; return marker; } });
  g.d66 = () => { throw new Error('Ld-testiä ei saa tehdä'); };
  drain(g.shootingPhase('A'));
  assert.ok(asked > 0, 'tekoälyltä kysyttiin');
  assert.ok(g.dstats.A.ordShots > 0, 'ase ampui ordnancea');
  /* shootOrdnance 'never': ei koskaan, ei edes ilman aluskohdetta */
  const g2 = custom(1608, ['gothic'], ['terror'], 'admech', 'ork', { doctrine: { A: { shootOrdnance: 'never' } } });
  const s2 = g2.aliveOf('A')[0], f2 = g2.aliveOf('B')[0];
  s2.x = 40; s2.y = 60; s2.heading = 0; f2.x = 170; f2.y = 110;
  g2.blast = []; g2.terrain = [];
  g2.ord = [Object.assign({}, wave, { owner: f2.id })];
  installAI({ ordnanceShot: (_g, _s, _w, _c, marker) => marker });
  drain(g2.shootingPhase('A'));
  assert.strictEqual(g2.dstats.A.ordShots, 0);
});

/* ============================================================ PAKETTI E5
   Dark Eldar ja Tau (handoff/speksit/R4_tau_darkeldar.md). FL = Fleets WIP
   v0.36, RB = Rulebook v1.10. Tynkä-AI (installAI) ellei toisin mainita. */
const E5 = { D2R: global.BFG.D2R, dist: global.BFG.dist, bearing: global.BFG.bearing };
function e5pair(seed, a, b, fa, fb, extra) {
  const g = custom(seed, [a], [b], fa, fb, extra);
  const A = g.aliveOf('A')[0], B = g.aliveOf('B')[0];
  isolate(g, [A, B]);
  return { g, A, B };
}

test('E5 D1: shadowfield — +1 sarake gunnery-tuleen, muuta vastaan 2+ joka jättää blast markerin (FL s. 342-343)', () => {
  const { g, A: de, B: dic } = e5pair(501, 'darkeldar_torture_class_cruiser', 'dictator', 'darkeldar', 'admech');
  place(de, 40, 30, 180); place(dic, 60, 30, 180);
  const w = dic.profile.weapons.find(x => x.type === 'battery');
  assert.ok(g.columnShifts(dic, w, de).some(s => s[0] === '+1 shadowfield'), 'sarakesiirto');
  rollQueue(g, [1, 2, 1]);                                   // pelastukset 1 (läpi), 2 (torjuu); kriitti 1
  drain(g.applyHits(de, 2, dic, true, 'testi', undefined, { type: 'lance' }));
  assert.strictEqual(de.hits, de.hitsMax - 1);
  assert.strictEqual(g.blast.length, 1, 'torjunta jättää blast markerin');
  const st = countingDice(g, [1]);
  drain(g.applyHits(de, 1, dic, true, 'testi', undefined, { type: 'battery' }));
  assert.strictEqual(st.n, 1, 'gunnery-taulukkoa vastaan ei pelastusta (vain kriittiheitto)');
  const sv = de.specialSave();
  assert.ok(sv.perAttempt && sv.coversHitAndRun && sv.coversBoarding && sv.name === 'shadowfield');
});

test('E5 D12: DE-kriittiset — 10 sammuttaa shadowfieldin pysyvästi, 2/3/5 aseet, 6 käännös 45°, 7 −10 cm, 9 Ld −1 kerran (FL s. 344)', () => {
  const { g, A: de, B: dic } = e5pair(502, 'own_darkeldar_0', 'dictator', 'darkeldar', 'admech');
  const w = dic.profile.weapons.find(x => x.type === 'battery');
  assert.strictEqual(g.applyCritical(de, dic, 10).def.key, 'de_shadowfield');
  assert.strictEqual(de.specialSave(), null);
  assert.ok(!g.columnShifts(dic, w, de).some(s => /shadowfield/.test(s[0])));
  assert.strictEqual(g.applyCritical(de, dic, 10).def.key, 'hull', 'jo kärsitty 10 -> seuraava (RB s. 67)');
  de.crits = []; de.hits = de.hitsMax;
  const bat = de.profile.weapons.find(x => x.type === 'battery'), bay = de.profile.weapons.find(x => x.type === 'bay');
  g.applyCritical(de, dic, 5);
  assert.ok(!de.weaponOk(bat) && de.weaponOk(bay), '5: patterit');
  de.crits = [];
  assert.strictEqual(g.applyCritical(de, dic, 3).def.key, 'de_manoeuvre', 'ei muuta keula-asetta kuin patteri -> 4');
  de.crits = [];
  g.applyCritical(de, dic, 2);
  assert.ok(!de.weaponOk(bat) && !de.weaponOk(bay), '2: kaikki aseet');
  de.crits = [];
  const sp = de.speed();
  g.applyCritical(de, dic, 6); g.applyCritical(de, dic, 7);
  assert.strictEqual(de.maxTurnAngle(), 45);
  assert.strictEqual(de.speed(), sp - 10);
  const ld = de.ldBase;
  g.applyCritical(de, dic, 9);
  assert.strictEqual(de.ldBase, ld - 1);
  assert.notStrictEqual(g.applyCritical(de, dic, 9).def.key, 'de_commanders', 'Commanders Slain ei kasaudu');
  assert.strictEqual(de.ldBase, ld - 1);
});

test('E5 D2/D3/D4: DE-patterit lukevat kohteen lähestyväksi, DE-ordnancea turretit 6:lla, Razorwing uusii, Raptor resilient (FL s. 345)', () => {
  const { g, A: de, B: dic } = e5pair(503, 'darkeldar_corsair_class_escort', 'dictator', 'darkeldar', 'admech');
  place(de, 30, 30, 0); place(dic, 30, 50, 0);                 // dic kyljittäin
  const w = de.profile.weapons[0];
  assert.strictEqual(global.BFG.orientation(dic, de), 'abeam');
  assert.strictEqual(g.gunneryAspect(dic, de, w), 'closing');
  dic.x = 30; dic.y = 30;
  const wave = { kind: 'craft', id: 'rw', fleet: 'A', owner: null, x: 30, y: 30, markers: [{ craft: 'razorwing' }],
    mission: 'strike', speed: 20 };
  g.ord = [wave];
  // turretit 4 × 5 (6+ tarvitaan) -> 0; Razorwing 2 < odotusarvo -> uusinta 6 -> 2 hyökkäystä; 5, 5 osuvat
  rollQueue(g, [5, 5, 5, 5, 2, 6, 5, 5, 1, 1]);
  drain(g.ordnanceVsShip(wave, dic));
  assert.ok(g.logLines.some(l => l.text.includes('6+') && l.text.includes('pudottivat 0')));
  assert.ok(g.logLines.some(l => l.text.includes('D6=2→6 (uusinta)')));
  assert.strictEqual(dic.hits, dic.hitsMax - 2);
  rollQueue(g, [4]);
  assert.strictEqual(g.resilientSave({ craft: 'raptor' }, true), true, 'Raptor 4+');
  assert.strictEqual(global.BFG.CRAFT.slavebringer.role, 'assault');
});

test('E5 D6: DE-liike — Come to New Heading ilman Command checkiä, ei Burn Retrosia, cruiserilla ei minimiliikettä (FL s. 342)', () => {
  const { g, A: de } = e5pair(504, 'darkeldar_torture_class_cruiser', 'dictator', 'darkeldar', 'admech');
  place(de, 40, 30, 0);
  g.d66 = () => { throw new Error('Command checkiä ei saa heittää'); };
  drain(g.tryOrder(de, 'cnh', {}));
  assert.strictEqual(de.orders, 'cnh');
  de.orders = null;
  drain(g.tryOrder(de, 'br', {}));
  assert.strictEqual(de.orders, null, 'ei Burn Retrosia');
  assert.strictEqual(de.turnDistance(), 0);
  drain(g.executeMove(de, { heading: 0, dist: 0 }));
  assert.ok(Math.abs(de.x - 40) < 1e-9, 'cruiser saa jäädä paikalleen');
  drain(g.executeMove(de, { heading: 90 * E5.D2R, dist: 5 }));
  assert.ok(Math.abs(de.heading - 90 * E5.D2R) < 1e-6 && de.y > 34, 'kääntyy heti ilman edeltävää matkaa');
  const { g: g2, A: cor } = e5pair(5041, 'darkeldar_corsair_class_escort', 'dictator', 'darkeldar', 'admech');
  place(cor, 40, 30, 0);
  drain(g2.executeMove(cor, { heading: 0, dist: 0 }));
  assert.ok(cor.x >= 40 + 20 - 1e-6, 'escortilla minimiliike säilyy (TULKINNAT T-E5-3)');
  const mv = REAL_AI._geometry.maneuvers(g, de);
  assert.ok(mv.some(m => m.dist === 0 && !m.order) && !mv.some(m => m.order === 'br'), 'tekoäly: nollamatka, ei br');
});

test('E5 D8/D9: DE boarding +1 ensimmäisellä ja −1 jatkokierroksilla, H&R +1 (FL s. 342-343)', () => {
  const { g, A: de, B: dic } = e5pair(505, 'darkeldar_torture_class_cruiser', 'dictator', 'darkeldar', 'admech');
  place(de, 30, 30, 0); place(dic, 33, 30, 0);
  g.d6 = () => 3;
  drain(g.boardingAction(de, dic));
  assert.ok(g.logLines.some(l => l.text.includes('BOARDING ACTION') && l.text.includes('+1 Dark Eldar 1. kierros')));
  drain(g.boardingAction(de, dic, true));
  assert.ok(g.logLines.some(l => l.text.includes('Boarding jatkuu') && l.text.includes('-1 Dark Eldar jatkokierros')));
  const { g: g2, A: de2, B: cobra } = e5pair(5051, 'darkeldar_torture_class_cruiser', 'imperial_cobra_class_destroyer', 'darkeldar', 'imperial');
  rollQueue(g2, [3]);                                          // 3 + 1 = 4 -> escort tuhoutuu
  drain(g2.hitAndRun(cobra, de2, 'teleport'));
  assert.ok(cobra.dead, 'H&R +1');
  assert.ok(g2.approximations.slavetaking_cruiserclash, 'slavetaking ei käytössä Cruiser Clash -VP:llä');
});

test('E5 D5: Impaler — laukaisu ilman hangaarikattoa, turretit 6:lla, D6 1 = moduuli menetetty, 2D6-kriittinen, escort 4+ (FL s. 346; RB s. 92)', () => {
  const { g, A: de, B: dic } = e5pair(506, 'own_darkeldar_3', 'dictator', 'darkeldar', 'admech');
  place(de, 30, 30, 0); place(dic, 70, 30, 180);
  drain(g.launchOrdnance(de));
  const wave = g.ord.find(o => o.mission === 'impaler');
  assert.ok(wave && wave.markers.length === 1 && wave.speed === 30 && !de.impalerLoaded);
  drain(g.launchOrdnance(de));
  assert.strictEqual(g.ord.filter(o => o.mission === 'impaler').length, 1, 'uusi laukaisu vaatii Reload Ordnancen');
  wave.x = dic.x; wave.y = dic.y;
  // turretit 4 × 5 -> 0 (6+); H&R-noppa 3 onnistuu; 2D6 = 4 + 5 = 9 -> Bridge Smashed
  rollQueue(g, [5, 5, 5, 5, 3, 4, 5]);
  drain(g.ordnanceVsShip(wave, dic));
  assert.ok(dic.hasCrit('bridge'), '2D6 = 9 kriittisten taulukolta');
  assert.ok(!g.ord.includes(wave));
  rollQueue(g, [1]);
  drain(g.impalerAttack(dic, de, 'A', g.rulesOf('A')));
  assert.strictEqual(de.impalersLost, 1, 'D6 = 1: moduuli menetetty');
  de.impalerLoaded = true;
  drain(g.launchOrdnance(de));
  assert.ok(!g.ord.some(o => o.mission === 'impaler'), 'menetetty moduuli ei laukaise');
  const { g: g2, A: de2, B: cobra } = e5pair(5061, 'own_darkeldar_3', 'imperial_cobra_class_destroyer', 'darkeldar', 'imperial');
  rollQueue(g2, [2, 1, 2]);                                    // onnistuu; 2D6 = 3 < 4 -> escort selviää
  drain(g2.impalerAttack(cobra, de2, 'A', g2.rulesOf('A')));
  assert.ok(!cobra.dead);
  rollQueue(g2, [2, 1, 3]);                                    // 2D6 = 4 -> tuhoutuu (muokkaamaton 4+)
  drain(g2.impalerAttack(cobra, de2, 'A', g2.rulesOf('A')));
  assert.ok(cobra.dead);
});

test('E5 D5: Impaler tyranideja vastaan 2D6 kahdesti matalampi, polttoaine loppuu oman vuoron alussa, hävittäjää vastaan 4+ (FL s. 346, 418)', () => {
  const { g, A: de, B: hive } = e5pair(507, 'own_darkeldar_3', 'opp_tyranids_0', 'darkeldar', 'tyranid');
  // alkuheitto 2D6 matalin: 5/2 -> 2 onnistuu; kriittinen 6+6 = 12 ja 1+2 = 3 -> 3
  rollQueue(g, [5, 2, 6, 6, 1, 2]);
  drain(g.impalerAttack(hive, de, 'A', g.rulesOf('A')));
  assert.ok(g.logLines.some(l => l.text.includes('12/3 → 3')), g.logLines.slice(-2).map(l => l.text).join(' | '));
  assert.ok(!g.approximations.slavetaking_cruiserclash, 'slavetaking ei tyranideja vastaan (FL s. 343)');
  g.ord = [{ kind: 'craft', id: 'imp', fleet: 'A', owner: de.id, x: 10, y: 10, markers: [{ craft: 'impaler' }], mission: 'impaler', speed: 30 }];
  drain(g.impalerFuel('B'));
  assert.strictEqual(g.ord.length, 1, 'vain omistajan vuoron alussa');
  drain(g.impalerFuel('A'));
  assert.strictEqual(g.ord.length, 0);
  rollQueue(g, [4]);
  assert.strictEqual(g.resilientSave({ craft: 'impaler' }, true), true, 'hävittäjää vastaan 4+');
  assert.strictEqual(g.resilientSave({ craft: 'impaler' }, false), false, 'muuta ordnancea vastaan ei pelastusta');
  g.d66 = () => 2;
  de.impalerLoaded = false;
  drain(g.tryOrder(de, 'reload', {}));
  assert.ok(de.impalerLoaded, 'Reload Ordnance lataa Impalerin');
});

test('E5 D14: leech-torpedo — automaattinen kriittinen ilman panssariheittoa, −10 cm kerran, ei AAF:ää, escort ei tuhoudu (FL s. 347)', () => {
  const { g, A: de, B: dic } = e5pair(508, 'darkeldar_torture_class_cruiser', 'dictator', 'darkeldar', 'admech');
  place(dic, 40, 30, 0);
  const sp = dic.speed();
  const torp = { kind: 'torp', id: 'lt', fleet: 'A', owner: de.id, x: 40, y: 30, heading: Math.PI, speed: 30, str: 3,
    attacked: {}, leech: true };
  g.ord = [torp];
  rollQueue(g, [5, 5, 5, 5]);                                  // turretit 6+:lla -> 0; ei muita heittoja
  drain(g.ordnanceVsShip(torp, dic));
  assert.strictEqual(dic.crits.filter(c => c.key === 'de_leech').length, 3);
  assert.strictEqual(dic.hits, dic.hitsMax, 'ei vauriota');
  assert.strictEqual(dic.speed(), sp - 10, '−10 cm ei kasaudu');
  g.d66 = () => 2;
  drain(g.tryOrder(dic, 'aaf', {}));
  assert.strictEqual(dic.orders, null, 'ei All Ahead Fullia');
  const { g: g2, A: de2, B: cobra } = e5pair(5081, 'darkeldar_torture_class_cruiser', 'imperial_cobra_class_destroyer', 'darkeldar', 'imperial');
  const t2 = { kind: 'torp', id: 'lt2', fleet: 'A', owner: de2.id, x: cobra.x, y: cobra.y, heading: 0, speed: 30, str: 1, attacked: {}, leech: true };
  g2.ord = [t2];
  rollQueue(g2, [5]);
  drain(g2.ordnanceVsShip(t2, cobra));
  assert.ok(cobra.alive && cobra.hasCrit('de_leech'), 'escort ei tuhoudu');
});

test('E5 D14: phantom lance — 4 = 1 osuma, 5-6 = 2 osumaa (FL s. 345)', () => {
  const { g, A: de, B: dic } = e5pair(509, 'darkeldar_torture_class_cruiser', 'dictator', 'darkeldar', 'admech');
  place(de, 30, 30, 0); place(dic, 50, 30, 0);
  const w = Object.assign({}, de.profile.altWeapons.find(x => x.phantom), { id: 'ph' });
  assert.ok(w && w.type === 'lance' && w.str === 2);
  g.dice.pool = () => [4, 6];
  rollQueue(g, [1, 1, 1]);
  drain(g.fireLance(de, w, dic));
  assert.ok(g.logLines.some(l => l.text.includes('→ 3 osumaa') && l.text.includes('phantom lance')));
});

test('E5 D11: slavetaking — Impaler +30 VP ja escort tuhoutuu, ei tyranideja vastaan, tavallinen H&R oletuksena kriittinen (FL s. 343)', () => {
  const { g, A: de, B: cobra } = e5pair(510, 'own_darkeldar_3', 'imperial_cobra_class_destroyer', 'darkeldar', 'imperial',
    { scenarioType: 'fleetengagement' });
  rollQueue(g, [3]);
  drain(g.impalerAttack(cobra, de, 'A', g.rulesOf('A')));
  assert.strictEqual(g.slaveVP.A, 30);
  assert.ok(cobra.dead, '30 VP escortista -> tuhottu');
  const vpWithSlaves = g.vp.A;
  g.slaveVP.A = 0; g.recalculateVP();
  assert.strictEqual(vpWithSlaves - g.vp.A, 30, 'VP:t laskettu standardi-VP:hen');
  const { g: g2, A: de2, B: dic } = e5pair(5101, 'darkeldar_torture_class_cruiser', 'dictator', 'darkeldar', 'admech',
    { scenarioType: 'fleetengagement' });
  rollQueue(g2, [3, 1]);
  drain(g2.hitAndRun(dic, de2, 'teleport'));
  assert.ok(!g2.slaveVP, 'tavallinen H&R: oletuksena kriittinen');
  assert.strictEqual(dic.crits.length, 1);
});

test('E5 D10: Mimic Engines — ei vaikutusta tyranideja vastaan; muuten liike ennen 1. vuoroa ja piilo kunnes alus hyökkää (FL s. 343)', () => {
  const R = global.BFG.ROSTERS;
  const g = custom(511, R.own_darkeldar.ships, R.opp_tyranids.ships, 'darkeldar', 'tyranid', { scenarioType: 'fleetengagement' });
  const before = g.aliveOf('A').map(s => s.x + ',' + s.y).join(';');
  drain(g.mimicDeployMoves());
  assert.strictEqual(g.aliveOf('A').map(s => s.x + ',' + s.y).join(';'), before);
  assert.ok(g.logLines.some(l => l.text.includes('Mimic Engines: ei vaikutusta')));
  assert.ok(!g.mimicActive);
  const g2 = custom(512, R.own_darkeldar.ships, R.own_bastion.ships, 'darkeldar', 'imperial', { scenarioType: 'fleetengagement' });
  const b2 = g2.aliveOf('A').map(s => s.x + ',' + s.y);
  drain(g2.mimicDeployMoves());
  assert.ok(g2.aliveOf('A').some((s, i) => s.x + ',' + s.y !== b2[i]), 'ylimääräinen liike');
  const hidden = g2.aliveOf('A').filter(s => s.mimicHidden);
  assert.ok(hidden.length > 0 && g2.mimicActive);
  g2.turn = 1;
  const imp = g2.aliveOf('B')[0];
  assert.ok(!g2.enemiesOf(imp).includes(hidden[0]), '1. vuorolla ei kohdistettavissa');
  drain(g2.offerBrace(imp, hidden[0]));
  assert.ok(g2.enemiesOf(imp).includes(hidden[0]), 'hyökkäys paljastaa');
  g2.turn = 2;
  assert.ok(hidden.every(s => g2.enemiesOf(imp).includes(s)), '2. vuorosta alkaen näkyvissä');
});

test('P2: Mimic Engines molemmilla puolilla — liikkeet suunnitellaan samasta pystytyksen tilasta ja piilo arvioidaan kaikkien liikkeiden jälkeen (FL s. 343 "before either side has taken a turn", "after making its extra move")', () => {
  const R = global.BFG.ROSTERS;
  const g = custom(514, R.own_darkeldar.ships, R.own_darkeldar.ships, 'darkeldar', 'darkeldar', { scenarioType: 'fleetengagement' });
  const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const start = new Map(g.ships.map(s => [s, s.x + ',' + s.y]));
  const planned = { A: 0, B: 0 };
  let stale = 0;
  /* Stub-tekoäly ajaa kohti lähintä vihollista: vanhassa peräkkäisessä
     järjestyksessä B suunnitteli A:n jo liikkuneita paikkoja vastaan ja A:n piilo
     arvioitiin B:n liikkumattomia paikkoja vastaan. */
  global.BFGAI.planMove = (gg, ship) => {
    planned[ship.fleet]++;
    const foes = gg.ships.filter(e => e.fleet !== ship.fleet && e.alive);
    if (foes.some(e => e.x + ',' + e.y !== start.get(e))) stale++;
    const t = foes.slice().sort((a, b) => d(ship, a) - d(ship, b))[0];
    return { order: null, heading: Math.atan2(t.y - ship.y, t.x - ship.x), dist: ship.speed() };
  };
  drain(g.mimicDeployMoves());
  assert.ok(planned.A > 0 && planned.B > 0, 'molemmat puolet tekivät mimic-liikkeen');
  assert.strictEqual(stale, 0, 'kukaan ei suunnitellut vihollisen jo liikkuneita paikkoja vastaan');
  let checked = 0;
  for (const s of g.ships.filter(x => x.profile.mimic && x.alive)) {
    const near = Math.min(...g.aliveOf(g.other(s.fleet)).map(e => d(s, e)));
    assert.strictEqual(!!s.mimicHidden, near > 30, s.label() + ': piilo vastaa lopullisia paikkoja (' + near.toFixed(1) + ' cm)');
    checked++;
  }
  assert.ok(checked >= 2 * 11 - 2, 'kaikki mimic-alukset tarkistettu');
  assert.ok(g.ships.some(s => !s.mimicHidden && s.profile.mimic), 'asetelma tuo osan aluksista 30 cm:n sisään');
});

test('E5 T2/T9: tracking systems — ei +1 saraketta yli 30 cm:n patterituleen ja turretit uusivat, Messenger 10 cm, Custodian 20 cm (FL s. 451, 468)', () => {
  const g = custom(513, ['tau_kassl_orca_gunship', 'tau_sketherqan_messenger_class_starship', 'tau_ores_elleath_custodian_class_battleship'],
    ['dictator'], 'tau', 'admech');
  const [orca, msg, cust] = g.aliveOf('A'), dic = g.aliveOf('B')[0];
  place(orca, 30, 30, 0); place(msg, 38, 30, 0); place(cust, 100, 50, 0); place(dic, 70, 30, 180);
  const w = orca.profile.weapons.find(x => x.type === 'battery');
  assert.ok(!g.columnShifts(orca, w, dic).some(s => s[0] === '+1 yli 30 cm'), '8 cm Messengeristä');
  place(msg, 42, 30, 0);
  assert.ok(g.columnShifts(orca, w, dic).some(s => s[0] === '+1 yli 30 cm'), '12 cm');
  place(cust, 30, 48, 0);
  assert.ok(g.trackedBy(orca), 'Custodian 18 cm < 20 cm');
  rollQueue(g, [1, 5]);
  assert.strictEqual(g.rollTurrets(orca, 'craft', 4).hits, 1, 'ohilaukaus uusitaan');
  place(cust, 100, 50, 0);
  rollQueue(g, [1, 5]);
  assert.strictEqual(g.rollTurrets(orca, 'craft', 4).hits, 0, 'ilman trackingia ei uusintaa');
  assert.ok(!g.trackedBy(dic), 'vain Tau');
});

test('E5 T3: gravitic launcher — Str 8, nopeus 20–40 cm, 45° ohjaus, kuutoset vähentävät laukaisun jälkeisistä vaiheista (FL s. 451, 468)', () => {
  const { g, A: cust, B: dic } = e5pair(514, 'own_tau_0', 'dictator', 'tau', 'admech');
  place(cust, 30, 30, 0); place(dic, 65, 30, 180);
  installAI({ torpedoPlan: (_g, s, _w, en) => ({ heading: s.heading, target: en[0] }) });
  drain(g.launchOrdnance(cust));
  const m = g.ord.find(o => o.kind === 'torp');
  assert.ok(m && m.gravitic && m.str === 8 && m.speed === 40 && m.minSpeed === 20 && m.targetId === dic.id);
  g.ordnancePhaseSerial = m.launchPhase;                        // laukaisuvaihe: ei rapautumista
  const st = countingDice(g, []);
  const b1 = drain(g.graviticGuide(m)) || null;
  assert.strictEqual(st.n, 0);
  place(dic, m.x, m.y + 30, 0);                                 // kohde 90° sivulla
  g.ordnancePhaseSerial = m.launchPhase + 1;
  rollQueue(g, [6, 6, 1, 1, 1, 1, 1, 1]);
  const it = g.graviticGuide(m); let r; while (!(r = it.next()).done);
  assert.strictEqual(m.str, 6, 'kaksi kuutosta');
  assert.ok(Math.abs(m.heading - 45 * E5.D2R) < 1e-6, 'enintään 45°');
  assert.ok(r.value >= 20 && r.value <= 40);
  place(dic, m.x + 100, m.y, 0); m.heading = 0;
  const it2 = g.graviticGuide(m); let r2; g.d6 = () => 1; while (!(r2 = it2.next()).done);
  assert.strictEqual(r2.value, 40);
  place(dic, m.x + 6, m.y, 0);
  const it3 = g.graviticGuide(m); let r3; while (!(r3 = it3.next()).done);
  assert.strictEqual(r3.value, 20, 'vähintään 20 cm');
  void b1;
});

test('E5 T1/T12: Manta resilient vain hävittäjiä vastaan, Barracuda ei; Excellent Pilots — hävittäjä jää 4+:lla, pommittaja uusii (FL s. 451, 453; RB s. 86, 159)', () => {
  const { g, A: cust, B: dic } = e5pair(515, 'own_tau_0', 'dictator', 'tau', 'admech');
  const st = countingDice(g, [4]);
  assert.strictEqual(g.resilientSave({ craft: 'manta' }, false), false);
  assert.strictEqual(st.n, 0, 'ei heittoa muuta ordnancea vastaan');
  assert.strictEqual(g.resilientSave({ craft: 'manta' }, true), true);
  assert.strictEqual(g.resilientSave({ craft: 'barracuda' }, true), false);
  rollQueue(g, [4]);
  assert.deepStrictEqual(g.craftExchange({ craft: 'barracuda', ace: true }, { craft: 'fury' }), { atk: true, vic: false });
  rollQueue(g, [3]);
  assert.deepStrictEqual(g.craftExchange({ craft: 'barracuda', ace: true }, { craft: 'fury' }), { atk: false, vic: false });
  installAI({ craftPlan: () => ({ mix: ['manta'], target: dic }) });
  place(cust, 30, 30, 0); place(dic, 60, 30, 0);
  drain(g.launchOrdnance(cust));
  const wave = g.ord.find(o => o.kind === 'craft');
  assert.ok(wave.markers.length && wave.markers.every(mk => mk.ace), 'Kor\'O\'Mesmen lippulaivan koneet');
  wave.markers = [wave.markers[0]];
  wave.x = dic.x; wave.y = dic.y;
  dic.turretsMax = 0;
  rollQueue(g, [1, 6, 6, 6, 6, 6, 6, 1, 1, 1, 1, 1, 1]);        // D6 1 < 3,5 -> uusinta 6
  drain(g.ordnanceVsShip(wave, dic));
  assert.ok(g.logLines.some(l => l.text.includes('D6=1→6 (uusinta)')));
});

test('E5 T4/T10/T11: Kor\'vattra boarding puolitettu, Tau ei teleporttaa, Improved Logic Engines ohittaa blast-Ld:n (FL s. 450, 453; RB s. 158)', () => {
  const { g, A: exp, B: dic } = e5pair(516, 'own_tau_1', 'dictator', 'tau', 'admech');
  place(exp, 30, 30, 0); place(dic, 33, 30, 0);
  g.d6 = () => 3;
  drain(g.boardingAction(dic, exp));
  assert.ok(g.logLines.some(l => l.text.includes('vs ' + exp.short + ' (arvo ' + (exp.hits * 0.5 + exp.turrets()) + ' sis. turretit')),
    g.logLines.filter(l => l.text.includes('BOARDING')).map(l => l.text).join(' | '));
  const g2 = custom(5161, ['own_tau_0'], ['dictator'], 'tau', 'admech');
  const cust = g2.aliveOf('A')[0], d2 = g2.aliveOf('B')[0];
  isolate(g2, [cust, d2]);
  place(cust, 30, 30, 0); place(d2, 36, 30, 0);
  d2.shieldsMax = 0; cust.orders = 'lock';
  drain(g2.endPhase('A'));
  assert.ok(!g2.logLines.some(l => l.text.includes('teleporttaa')), 'ei teleport-H&R:ää');
  g2.addBlast(cust.x, cust.y);
  assert.strictEqual(g2.blastLdPenalty(cust), 0, 'ILE');
  const ex2 = custom(5162, ['own_tau_1'], ['dictator'], 'tau', 'admech');
  const e2 = ex2.aliveOf('A')[0];
  ex2.addBlast(e2.x, e2.y);
  assert.strictEqual(ex2.blastLdPenalty(e2), 1);
});

test('E5 T6/T7/T8: Custodian — ei Come to New Headingiä, deflector putoaa prow-kriittisestä, hookit eivät ole aseita (FL s. 450, 468)', () => {
  const { g, A: cust, B: dic } = e5pair(517, 'own_tau_0', 'dictator', 'tau', 'admech');
  place(cust, 30, 30, 0); place(dic, 60, 30, 180);
  assert.strictEqual(global.BFG.armourFacing(cust, dic), 6);
  g.applyCritical(cust, dic, 5);
  assert.ok(cust.hasCrit('prow'));
  assert.strictEqual(global.BFG.armourFacing(cust, dic), 5, 'deflector pois');
  g.d66 = () => 2;
  drain(g.tryOrder(cust, 'cnh', {}));
  assert.strictEqual(cust.orders, null);
  const P = global.BFG.PROFILES;
  for (const k of Object.keys(P).filter(k => /^tau_/.test(k))) {
    assert.ok(!P[k].weapons.some(w => /hook/i.test(w.name)), k + ': gravitic hook ei ole pelissä (FL s. 450)');
  }
});

test('E5 T14: Orcat taistelevat emoaluksensa Ld:llä, Wardenit omalla (FL s. 455, 475)', () => {
  const R = global.BFG.ROSTERS;
  let differs = 0;
  for (let seed = 1; seed <= 8; seed++) {
    const g = custom(seed, R.own_tau.ships, R.opp_tyranids.ships, 'tau', 'tyranid',
      { scenarioType: 'fleetengagement', squadrons: { A: R.own_tau.squads, B: R.opp_tyranids.squads } });
    const A = g.of('A');
    const expA = A.find(s => s.key === 'own_tau_1'), expB = A.find(s => s.key === 'own_tau_2');
    for (const s of A.filter(x => x.key === 'own_tau_4')) assert.strictEqual(s.ldBase, expA.ldBase);
    for (const s of A.filter(x => x.key === 'own_tau_5')) assert.strictEqual(s.ldBase, expB.ldBase);
    const wardens = A.filter(x => x.key === 'own_tau_3');
    assert.ok(wardens.every(s => s.ldBase === wardens[0].ldBase));
    if (expA.ldBase !== expB.ldBase) differs++;
  }
  assert.ok(differs > 0, 'eri emoilla eri Ld');
});

test('E5 IN Bastion: Exorcist ohittaa prow-kriittisen nousematta seuraavaan, Endeavour/Defiant +1 puolustaessa boardingia (FL s. 59, 72, 76)', () => {
  const { g, A: exo, B: dic } = e5pair(518, 'own_bastion_1', 'dictator', 'imperial', 'admech');
  const hits = exo.hits;
  assert.strictEqual(g.applyCritical(exo, dic, 5), null, 'Prow Armament Damaged ei tapahdu');
  assert.strictEqual(exo.crits.length, 0);
  assert.strictEqual(exo.hits, hits);
  assert.strictEqual(g.applyCritical(exo, dic, 6).def.key, 'engine', 'muut normaalisti');
  const { g: g2, A: end, B: d2 } = e5pair(5181, 'own_bastion_2', 'dictator', 'imperial', 'admech');
  place(end, 30, 30, 0); place(d2, 33, 30, 0);
  g2.d6 = () => 3;
  drain(g2.boardingAction(d2, end));
  assert.ok(g2.logLines.some(l => l.text.includes('BOARDING ACTION') && l.text.includes('+1 puolustaa')));
  g2.logLines.length = 0;
  drain(g2.boardingAction(end, d2));
  assert.ok(!g2.logLines.some(l => l.text.includes('+1 puolustaa')), 'vain puolustaessa');
  assert.strictEqual(global.BFG.PROFILES.own_bastion_3.boardingDefenceBonus, 1, 'Defiant');
});

test('E5 P7: jätetyt osat kirjataan approksimaatioina — Tau-aseiden yhdistely, Slavebringer-tekoäly (FL s. 345, 451)', () => {
  const R = global.BFG.ROSTERS;
  const g = custom(519, R.own_tau.ships, R.own_darkeldar.ships, 'tau', 'darkeldar', { maxTurns: 1 });
  drain(g.finish());
  assert.ok(g.result.approximations.tau_weapon_configuration);
  assert.ok(g.result.approximations.de_slavebringer_ai);
  const g2 = custom(5191, ['dictator'], ['own_bastion_0'], 'admech', 'imperial', { maxTurns: 1 });
  drain(g2.finish());
  assert.ok(!g2.result.approximations.tau_weapon_configuration && !g2.result.approximations.de_slavebringer_ai);
});

test('E5 profiilit: DE vain valitut aseet, ei Tau/DE-puutteita, kolme rosteria (FL s. 351-353, 456-475; R4 luku 7)', () => {
  const P = global.BFG.PROFILES, R = global.BFG.ROSTERS;
  const tor = P.darkeldar_torture_class_cruiser, cor = P.darkeldar_corsair_class_escort;
  assert.deepStrictEqual(tor.weapons.map(w => w.type + (w.fp || '')), ['battery12'], 'Torture: vain perus-patteri oletuksena');
  assert.deepStrictEqual(tor.altWeapons.map(w => w.type).sort(), ['bay', 'impaler', 'lance', 'torpedo']);
  assert.deepStrictEqual(cor.weapons.map(w => w.type + w.fp), ['battery2', 'battery3'], 'Corsair: pakollinen valinta, oletus FP3');
  assert.deepStrictEqual(P.own_darkeldar_3.weapons.map(w => w.type + (w.fp || '')), ['battery2', 'impaler']);
  assert.deepStrictEqual(P.own_darkeldar_0.weapons.map(w => w.type).sort(), ['battery', 'bay']);
  assert.deepStrictEqual(P.own_darkeldar_0.weapons.find(w => w.type === 'bay').craft, ['raptor', 'razorwing', 'slavebringer']);
  const rep = JSON.parse(fs.readFileSync(path.join(root, 'tools', 'import_report.json'), 'utf8'));
  const gaps = Object.keys(rep.unsupported).filter(k => /^(tau|darkeldar)_/.test(k));
  assert.deepStrictEqual(gaps, [], 'Tau/DE-profiileilla ei kääntymättömiä aserivejä: ' + gaps.join(', '));
  assert.strictEqual(R.own_bastion.points, 1200);
  assert.strictEqual(R.own_darkeldar.points, 1185);
  assert.strictEqual(R.own_tau.points, 1200);
  assert.deepStrictEqual([R.own_bastion, R.own_darkeldar, R.own_tau].map(r => r.ships.length), [12, 11, 13]);
  assert.deepStrictEqual([R.own_bastion, R.own_darkeldar, R.own_tau].map(r => r.rerolls), [1, 2, 2]);
  for (const r of [R.own_bastion, R.own_darkeldar, R.own_tau]) {
    for (const k of new Set(r.ships)) assert.ok(P[k].weapons.length > 0, k + ' ilman aseita');
  }
});

/* ================================================ KALIBROINTIKORJAUKSET K1-K8
   tutkimus/kalibrointi/KALIBROINTI_2a.md luku 7. */

test('K2: 10 cm räjähdys tappaa koko drone-laivueen ennen sen liikettä -> liikevaihe ja peli jatkuvat', () => {
  const g = custom(7101, ['opp_tyranids_0', 'opp_tyranids_3', 'opp_tyranids_3'], ['dictator'], 'tyranid', 'admech',
    { squadrons: { A: [[1, 2]] } });
  const [hive, d1, d2] = g.aliveOf('A');
  const foe = g.aliveOf('B')[0];
  assert.ok(g.inSquad(d1) && d1.squad === d2.squad, 'dronet samassa laivueessa');
  hive.x = 60; hive.y = 60; hive.heading = 0;
  d1.x = 66; d1.y = 60; d1.heading = 0;
  d2.x = 60; d2.y = 66; d2.heading = 0;
  foe.x = 160; foe.y = 100;
  g.terrain = []; g.blast = []; g.ord = [];
  /* laivue toimii vaistolla (ei synapsia): kaatunut polku kulki instinctRef([]):n kautta */
  hive.ldBase = 0;
  /* hive liikkuu ensin ja räjähtää kesken liikkeensä (Fleets s. 423 tyyppinen
     räjähdys, säde 10 cm, lanssiosumat tappavat yhden HP:n dronet) */
  installAI({ moveOrder: (_g, ships) => [hive].concat(ships.filter(s => s !== hive)) });
  const orig = g.executeMove.bind(g);
  g.executeMove = function* (s, plan) {
    if (s === hive) {
      g.dice.nd6 = () => 10;
      g.d6 = () => 6;
      yield* g.explosion(hive, 1, 3, null);
      return;
    }
    yield* orig(s, plan);
  };
  drain(g.movementPhase('A'));
  assert.ok(!hive.alive && !d1.alive && !d2.alive, 'hive ja molemmat dronet tuhoutuivat räjähdyksessä');
  assert.ok(foe.alive, 'vihollinen 10 cm:n ulkopuolella säilyi');
  g.executeMove = orig;
  for (const ph of ['shootingPhase', 'ordnancePhase', 'endPhase']) drain(g[ph]('A'));
  drain(g.movementPhase('B'));
  /* yksikkölaskenta ei palauta kuollutta laivuetta (synapsi, käskyt, muodostelma) */
  assert.deepStrictEqual(g.unitsOf('A'), []);
  assert.deepStrictEqual(g.formationOf(d1.squad), []);
  assert.strictEqual(g.escortSquadVP(d1.squad), d1.points + d2.points, 'koko laivue tuhottu -> täydet VP:t');
});

test('K1: Fleet Engagement -kartat — B pistesymmetrinen divisioonittain, A/C/D peilisymmetriset, hivet samaan suhteelliseen paikkaan (RB s. 143)', () => {
  const M = global.BFG.FE_MAPS, W = 180, H = 120;
  const OPP = { right: 'left', left: 'right', up: 'down', down: 'up', upright: 'downleft', upleft: 'downright' };
  /* B: divisioona i kierrettynä 180° = harmaan divisioona i */
  M.B.white.forEach((z, i) => {
    const r = M.B.grey[i];
    assert.deepStrictEqual([r.x0, r.x1, r.y0, r.y1, r.dir], [W - z.x1, W - z.x0, H - z.y1, H - z.y0, OPP[z.dir]],
      'kartta B divisioona ' + i);
  });
  /* A, C, D: valkoinen keskellä, harmaiden divisioonien joukko on vasen-oikea-peilikuva */
  const MIRROR = { up: 'up', down: 'down', left: 'right', right: 'left', upright: 'upleft', upleft: 'upright' };
  const key = z => [z.x0, z.x1, z.y0, z.y1, z.dir].join(',');
  for (const mk of ['A', 'C', 'D']) {
    for (const role of ['white', 'grey']) {
      const set = new Set(M[mk][role].map(key));
      for (const z of M[mk][role]) {
        assert.ok(set.has(key({ x0: W - z.x1, x1: W - z.x0, y0: z.y0, y1: z.y1, dir: MIRROR[z.dir] })),
          'kartta ' + mk + ' ' + role + ': divisioonalla ' + key(z) + ' ei ole peilikuvaa');
      }
    }
  }
  /* Tyranidipeili kartalla B: kummankin puolen hive shipit takimmaisessa ja
     keskimmäisessä divisioonassa (etenemä lähestymissuunnassa < 112,5 cm). */
  const R = global.BFG.ROSTERS.opp_tyranids;
  for (let seed = 1; seed <= 6; seed++) {
    /* E4d: K1 koskee divisioonajakoa (deploy 'spread'); 'together' testataan erikseen */
    const g = custom(seed, R.ships, R.ships, 'tyranid', 'tyranid',
      { scenarioType: 'fleetengagement', squadrons: { A: R.squads, B: R.squads },
        doctrine: { A: { deploy: 'spread' }, B: { deploy: 'spread' } } });
    assert.strictEqual(g.feMap, 'B');
    for (const side of ['A', 'B']) {
      const white = g.feRole[side] === 'white';
      for (const h of g.aliveOf(side).filter(s => s.profile.hive)) {
        const progress = white ? h.x : W - h.x;
        assert.ok(h.feZone <= 1 && progress < 112.5, 'siemen ' + seed + ' puoli ' + side + ': hive divisioonassa ' +
          h.feZone + ', etenemä ' + progress.toFixed(1));
      }
      /* laivueen ruudukko lähestymissuunnan mukaan: jäsen 0 on kummallakin
         puolella laivueen takana (keulasuunnassa) ja vasemmalla kyljellä */
      for (const sq of g.squads.filter(q => !q.implicit && q.side === side && q.members.length >= 2)) {
        const m = sq.members;
        const cx = m.reduce((n, s) => n + s.x, 0) / m.length, cy = m.reduce((n, s) => n + s.y, 0) / m.length;
        const h = m[0].heading, dx = m[0].x - cx, dy = m[0].y - cy;
        const fwd = dx * Math.cos(h) + dy * Math.sin(h), stb = -dx * Math.sin(h) + dy * Math.cos(h);
        assert.ok(fwd < 0.5 && stb < 0.5, 'siemen ' + seed + ' puoli ' + side + ': laivueen ' + m[0].short +
          ' jäsen 0 keula ' + fwd.toFixed(1) + ' / oikea ' + stb.toFixed(1));
      }
    }
  }
});

test('K8: AdMech-kohteen H&R-uusinta vain epäonnistuneelle heitolle todellisella tarpeella (FL s. 118, RB s. 92)', () => {
  const logOf = (g, from) => g.logLines.slice(from).map(l => l.text).join('\n');
  /* tyranidi +1 escortia vastaan: kolmonen = 4 onnistuu -> ei uusintaa (vanha kynnys <= 3 uusi) */
  {
    const g = custom(7201, ['opp_tyranids_2'], ['cobra'], 'tyranid', 'admech');
    const van = g.aliveOf('A')[0], cob = g.aliveOf('B')[0];
    const n0 = g.logLines.length;
    rollQueue(g, [3, 1, 1, 1]);
    drain(g.hitAndRun(cob, van, 'teleport'));
    assert.ok(!cob.alive, 'escort tuhoutui heitolla 3 + 1');
    assert.ok(!/uusinta/.test(logOf(g, n0)), 'onnistunutta ei uusita');
  }
  /* ilman bonusta escortia vastaan: kolmonen epäonnistuu -> uusitaan, toinen jää voimaan */
  {
    const g = custom(7202, ['chaos_murder_class_cruiser'], ['cobra'], 'chaos', 'admech');
    const att = g.aliveOf('A')[0], cob = g.aliveOf('B')[0];
    const n0 = g.logLines.length;
    rollQueue(g, [3, 5, 1, 1]);
    drain(g.hitAndRun(cob, att, 'teleport'));
    assert.ok(/uusinta 3→5/.test(logOf(g, n0)) && !cob.alive, 'epäonnistunut 3 uusittiin viitoseksi');
  }
  /* capital-kohde: kakkonen onnistuu jo (2+) -> ei uusintaa; ykkönen uusitaan */
  {
    const g = custom(7203, ['chaos_murder_class_cruiser'], ['dictator'], 'chaos', 'admech');
    const att = g.aliveOf('A')[0], dic = g.aliveOf('B')[0];
    let n0 = g.logLines.length;
    rollQueue(g, [2, 6, 6, 6, 6]);
    drain(g.hitAndRun(dic, att, 'teleport'));
    assert.ok(!/uusinta/.test(logOf(g, n0)) && /osui: heitto 2/.test(logOf(g, n0)), 'capitalia vastaan 2 onnistuu ilman uusintaa');
    n0 = g.logLines.length;
    rollQueue(g, [1, 4, 6, 6, 6]);
    drain(g.hitAndRun(dic, att, 'teleport'));
    assert.ok(/uusinta 1→4/.test(logOf(g, n0)) && /osui: heitto 4/.test(logOf(g, n0)), 'ykkönen uusittiin');
  }
});

test('K8: AdMech-kohteen boarding-uusinta — vain häviävä heitto, tyranidi uusii koko 2D6-korkeimman (FL s. 118, 418)', () => {
  const run = (rolls) => {
    const g = custom(7204, ['opp_tyranids_2'], ['cobra'], 'tyranid', 'admech');
    const van = g.aliveOf('A')[0], cob = g.aliveOf('B')[0];
    van.x = 60; van.y = 60; cob.x = 64; cob.y = 60;
    g.blast = []; g.terrain = [];
    const n0 = g.logLines.length;
    const q = rollQueue(g, rolls.concat([1, 1, 1, 1, 1, 1]));
    drain(g.boardingAction(van, cob, false));
    return { text: g.logLines.slice(n0).map(l => l.text).join('\n'), left: q.length };
  };
  /* arvot 2 vs 2, tyranidi +1 blast markerista: 2D6 [1,2] -> 2+1 = 3 vs [5] -> häviää -> uusii 2D6 [6,1] -> 7 */
  const lose = run([1, 2, 5, 6, 1]);
  assert.ok(/uusi 2→6/.test(lose.text) && /Heitot: .+ 7 — .+ 5/.test(lose.text), lose.text);
  /* voittava kolmonen (3+1 vs 1) jää voimaan (vanha kynnys <= 3 uusi sen yhdellä D6:lla) */
  const win = run([3, 3, 1]);
  assert.ok(!/uusi/.test(win.text) && /Heitot: .+ 4 — .+ 1/.test(win.text), win.text);
  /* häviävä viitonen (2D6-korkeimman odotusarvo 4,47) ei kannata uusia */
  const high = run([5, 1, 6]);
  assert.ok(!/uusi/.test(high.text) && /Heitot: .+ 6 — .+ 6/.test(high.text), high.text);
});

test('K6: CAP lähtee omistajan osuudella vastustajan ordnance-vaiheessa, ei jos kulki isännän mukana yli koneen nopeuden (RB s. 81-82)', () => {
  const mk = (followDist) => {
    const g = custom(7301, ['dictator', 'gothic'], ['terror'], 'admech', 'ork');
    const [host, mate] = g.aliveOf('A');
    const foe = g.aliveOf('B')[0];
    host.x = 100; host.y = 75; host.heading = 0;
    mate.x = 130; mate.y = 60; mate.heading = Math.PI;
    foe.x = 20; foe.y = 110;
    g.terrain = []; g.blast = [];
    const cap = { kind: 'craft', id: 'k6cap', fleet: 'A', owner: host.id, x: host.x, y: host.y, px: host.x, py: host.y,
      markers: [{ craft: 'fury' }], targetId: null, interceptId: null, mission: 'cap', hostId: host.id,
      capAttached: true, speed: 30 };
    g.placeCap(cap, host);
    if (followDist != null) { cap.capFollowSerial = g.fleetTurnSerial.A; cap.capFollowDist = followDist; }
    const boats = { kind: 'craft', id: 'k6boats', fleet: 'B', owner: foe.id, x: 95, y: 60, px: 95, py: 60,
      markers: [{ craft: 'assault' }], targetId: mate.id, interceptId: null, mission: 'strike', hostId: null,
      capAttached: false, speed: 20 };
    g.ord = [cap, boats];
    let asked = 0;
    installAI({ releaseCapOrdnance: (gg, w) => { asked++; return { intercept: gg.ord.find(o => o.fleet !== w.fleet) }; } });
    const n0 = g.logLines.length;
    drain(g.ordnancePhase('B'));
    return { g, asked, text: g.logLines.slice(n0).map(l => l.text).join('\n') };
  };
  /* rynnäkköveneet liikkuvat ensin (B:n osuus) 20 cm kohti Gothicia, sitten A:n
     osuudella CAP lähtee ja Fury torjuu ne 1:1 */
  const ok = mk(null);
  assert.strictEqual(ok.asked, 1, 'tekoälyltä kysyttiin vastustajan ordnance-vaiheessa');
  assert.ok(/vastustajan ordnance-vaiheessa/.test(ok.text), ok.text);
  assert.ok(!ok.g.ord.some(o => o.id === 'k6boats'), 'rynnäkköveneet torjuttiin ennen iskua');
  assert.ok(!ok.g.ord.some(o => o.id === 'k6cap' && o.mission === 'cap'), 'aalto ei ole enää CAP');
  /* s. 81: isännän mukana 35 cm > Furyn 30 cm -> ei liiku vastustajan ordnance-vaiheessa eikä lähde */
  const stuck = mk(35);
  assert.strictEqual(stuck.asked, 0);
  assert.ok(stuck.g.ord.some(o => o.id === 'k6cap' && o.mission === 'cap' && o.capAttached), 'CAP pysyi isännällä');
  /* 25 cm <= 30 cm: saa lähteä */
  assert.strictEqual(mk(25).asked, 1);
});

/* ======================================================= E4d (vaihe 2d) */

/** E4d: pystytyksen tarkistus yhdelle puolelle (deploy 'together'). */
function checkTogether(g, side, where) {
  const B = global.BFG;
  const zones = B.FE_MAPS[g.feMap][g.feRole[side]];
  const ships = g.of(side);
  const units = g.deployUnits(side);
  const pts = (u) => u.reduce((n, s) => n + (s.points || 0), 0);
  const dep = g.feDeploy[side];
  assert.strictEqual(dep.mode, 'together', where);
  /* jokainen alus omassa divisioonassaan, keula nuolen suuntaan, ei päällekkäisiä jalustoja */
  for (const s of ships) {
    const z = zones[s.feZone];
    assert.ok(z && s.x >= z.x0 + B.SIZES.base - 1e-6 && s.x <= z.x1 - B.SIZES.base + 1e-6 &&
      s.y >= z.y0 + B.SIZES.base - 1e-6 && s.y <= z.y1 - B.SIZES.base + 1e-6, where + ': ' + s.short + ' divisioonan ulkopuolella');
    assert.ok(Math.abs(s.heading - B.FE_DIR_DEG[z.dir] * Math.PI / 180) < 1e-9, where + ': ' + s.short + ' keula ei nuolen suuntaan');
  }
  for (let i = 0; i < ships.length; i++) for (let j = i + 1; j < ships.length; j++) {
    assert.ok(Math.hypot(ships[i].x - ships[j].x, ships[i].y - ships[j].y) >= 2 * B.SIZES.base, where + ': jalustat päällekkäin');
  }
  for (const q of g.squads.filter(x => !x.implicit && x.side === side)) {
    assert.strictEqual(g.squadParts(q).length, 1, where + ': laivue ' + q.members[0].short + ' hajallaan');
  }
  /* "at least one ship or squadron in each division" (s. 143): aina kun yksiköt
     riittävät (pääjoukko rajalla kattaa kaksi divisioonaa) */
  const occupied = zones.map((z, i) => ships.some(s => s.feZone === i));
  const pairOk = zones.some((a, i) => zones.some((b, j) => j > i && a.dir === b.dir && g.sharedEdge(a, b) && g.sharedEdge(a, b).len >= 20));
  if (units.length >= zones.length || (pairOk && units.length >= zones.length - 1)) {
    assert.ok(occupied.every(Boolean), where + ': tyhjä divisioona ' + JSON.stringify(occupied));
  }
  /* tasan yksi täyte jokaisessa muussa divisioonassa, ja täytteet ovat halvimmat */
  const fill = units.filter(u => u[0].feFiller);
  const fillZones = zones.map((z, i) => i).filter(i => !dep.main.includes(i));
  if (units.length - 1 >= fillZones.length) {
    assert.deepStrictEqual(fillZones.map(i => fill.filter(u => u[0].feZone === i).length), fillZones.map(() => 1), where + ': täytteitä per divisioona');
  }
  const key = (u) => [(u.length === 1 && u[0].profile.type === 'Escort') ? 0 : 1, pts(u), u.length];
  const less = (a, b) => { const x = key(a), y = key(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i]; return false; };
  for (const f of fill) for (const m of units.filter(u => !u[0].feFiller)) assert.ok(!less(m, f), where + ': täyte ' + f[0].short + ' ei ole halvin (' + m[0].short + ')');
  /* pääjoukko: ketju, jonka lenkit (lähimmät alukset) ≤ 15 cm, pääalueen divisioonissa */
  const main = units.filter(u => !u[0].feFiller);
  const ud = (u, v) => Math.min(...u.flatMap(s => v.map(t => Math.hypot(s.x - t.x, s.y - t.y))));
  const comp = [main[0]];
  for (let i = 0; i < comp.length; i++) for (const v of main) if (!comp.includes(v) && ud(comp[i], v) <= 15) comp.push(v);
  assert.strictEqual(comp.length, main.length, where + ': pääjoukon ketju katkeaa (> 15 cm)');
  assert.ok(main.every(u => u.every(s => dep.main.includes(s.feZone))), where + ': pääjoukko pääalueen ulkopuolella');
  return { zones, main, fill, dep };
}

test('E4d: deploy together — pääjoukko yhdessä, jokaisessa muussa divisioonassa tasan yksi halvin täyte (RB s. 142-143)', () => {
  const R = global.BFG.ROSTERS;
  const ids = Object.keys(R).filter(k => !k.startsWith('__'));
  const opp = ['opp_tyranids', 'own_chaos', 'own_eldar', 'own_spacemarines'];
  let games = 0, pairs = 0, aGrey = 0;
  for (const a of ids) {
    for (const b of opp) {
      for (let seed = 1; seed <= 3; seed++) {
        const doc = {};
        for (const [side, id] of [['A', a], ['B', b]]) if (R[id].faction === 'tyranid' && seed !== 3) doc[side] = { preset: 'hive' };
        const g = custom(seed, R[a].ships, R[b].ships, R[a].faction, R[b].faction,
          { scenarioType: 'fleetengagement', squadrons: { A: R[a].squads, B: R[b].squads }, doctrine: doc });
        for (const side of ['A', 'B']) {
          const where = (side === 'A' ? a : b) + ' #' + seed + ' kartta ' + g.feMap + ' ' + g.feRole[side];
          const { dep } = checkTogether(g, side, where);
          if (dep.main.length === 2) pairs++;
          /* kartan A harmaa: pääjoukko alareunassa, sivukaistoilla täytteet */
          if (g.feMap === 'A' && g.feRole[side] === 'grey') { aGrey++; assert.deepStrictEqual(dep.main, [2], where + ': kartan A harmaa'); }
        }
        games++;
      }
    }
  }
  assert.ok(pairs > 10 && aGrey > 3, 'rajalla seisovia pääjoukkoja ' + pairs + ', kartan A harmaita ' + aGrey);
});

test('E4d: deploy together — tyranidien täytteet ovat yhden dronen laivueet, ei noppaa, kartta B pistesymmetrinen', () => {
  const R = global.BFG.ROSTERS;
  /* opp 11 + 1 + 1 ja own pyro 4 + 1 + 1 (Fleets s. 431): täytteet = yksinäiset dronet */
  for (const [id, opp] of [['opp_tyranids', 'own_chaos'], ['own_tyranids', 'own_eldar']]) {
    for (let seed = 1; seed <= 6; seed++) {
      const g = custom(seed, R[id].ships, R[opp].ships, 'tyranid', R[opp].faction,
        { scenarioType: 'fleetengagement', squadrons: { A: R[id].squads, B: R[opp].squads }, doctrine: { A: { preset: 'hive' } } });
      assert.strictEqual(g.feFormations.A, 'wedge', 'hive + together valitsee Wedgen (s. 142)');
      const { fill } = checkTogether(g, 'A', id + ' #' + seed);
      assert.ok(fill.every(u => u.length === 1 && u[0].profile.screensHive), id + ': täytteet ' + fill.map(u => u.length + 'x' + u[0].short).join(', '));
    }
  }
  /* ei noppaa: pystytys kuluttaa nolla heittoa (vain pystytysjärjestyksen heitto ennen sitä) */
  const proto = Game.prototype, orig = proto.deployTogether;
  let used = 0, calls = 0;
  proto.deployTogether = function (side, zones) { const r0 = this.dice.rolls; orig.call(this, side, zones); used += this.dice.rolls - r0; calls++; };
  try {
    for (let seed = 1; seed <= 4; seed++) {
      custom(seed, R.opp_tyranids.ships, R.own_orks.ships, 'tyranid', 'ork',
        { scenarioType: 'fleetengagement', squadrons: { A: R.opp_tyranids.squads, B: R.own_orks.squads } });
    }
  } finally { proto.deployTogether = orig; }
  assert.ok(calls === 8 && used === 0, 'deployTogether kulutti ' + used + ' heittoa ' + calls + ' kutsussa');
  /* opp peili kartalla B (molemmat Sphere): puolet pistesymmetriset (180° kierto) */
  for (let seed = 1; seed <= 3; seed++) {
    const K = R.opp_tyranids;
    const g = custom(seed, K.ships, K.ships, 'tyranid', 'tyranid',
      { scenarioType: 'fleetengagement', squadrons: { A: K.squads, B: K.squads } });
    assert.strictEqual(g.feMap, 'B');
    const a = g.of('A'), b = g.of('B');
    assert.deepStrictEqual(g.feDeploy.A.main, g.feDeploy.B.main, 'sama pääalue lähestymissuuntaan nähden');
    for (let i = 0; i < a.length; i++) {
      assert.ok(Math.abs(a[i].x - (180 - b[i].x)) < 1e-6 && Math.abs(a[i].y - (120 - b[i].y)) < 1e-6,
        'siemen ' + seed + ': ' + a[i].short + ' ei ole 180° kierto');
    }
  }
  /* feFormation pakottaa valinnan; spread pitää vanhan heuristiikan (opp = Sphere) */
  const K = R.opp_tyranids, C = R.own_chaos;
  const mk = (docA) => custom(5, K.ships, C.ships, 'tyranid', 'chaos',
    { scenarioType: 'fleetengagement', squadrons: { A: K.squads, B: C.squads }, doctrine: { A: docA } });
  assert.strictEqual(mk({ preset: 'hive', deploy: 'spread' }).feFormations.A, 'sphere');
  assert.strictEqual(mk({ preset: 'hive', feFormation: 'cross' }).feFormations.A, 'cross');
  assert.strictEqual(mk({}).feFormations.A, 'sphere', 'ilman presetiä heuristiikka');
  assert.throws(() => mk({ deploy: 'scatter' }), /Tuntematon arvo/);
});

/* --- 21.10.2026: Ork hulk ja Rok (Fleets s. 389-393), tools/fleet_lib.js SPECIAL_MOVERS ------------------ */
test('ORK-1: "Special"-kääntö vapaa vain Eldarilla; hulk ja Rok omilla liikesäännöillään (Fleets s. 302, 390, 393)', () => {
  const P = global.BFG.PROFILES;
  const h = P.ork_ork_hulk, r = P.ork_rok;
  assert.ok(!h.freeTurn && h.moveMode === 'hulk' && h.fixedMove === 10 && h.turn === 45 && h.noCripple && h.ldFixed === 6);
  assert.ok(!r.freeTurn && r.moveMode === 'rok' && r.fixedMove === 10 && r.turn === 0 && r.aafSlide);
  const eldar = Object.values(P).filter(p => p.solarSails);
  assert.ok(eldar.length > 0 && eldar.every(p => p.freeTurn), 'Eldar kääntyy yhä vapaasti');
  const FL = require('../tools/fleet_lib');
  assert.deepStrictEqual(FL.specialTurnRules('ECLIPSE CLASS CRUISER'), { freeTurn: true, turn: 180 });
});

test('ORK-2: Rok liikkuu tasan 10 cm suoraan eikä käänny; AAF-liuku 10 cm sivulle vaihtaa kulkusuunnan (Fleets s. 393)', () => {
  const g = custom(2101, ['ork_rok'], ['dictator'], 'ork', 'admech');
  const rok = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  isolate(g, [rok, foe]);
  place(foe, 85, 55, 0);
  place(rok, 40, 30, 0); rok.orders = null;
  assert.strictEqual(rok.canTurn(), false);
  assert.strictEqual(g.canStayPut(rok, null), false);
  drain(g.executeMove(rok, { heading: Math.PI / 4, dist: 4 }));
  assert.ok(Math.abs(rok.x - 50) < 1e-6 && Math.abs(rok.y - 30) < 1e-6 && rok.heading === 0, 'tasan 10 cm suoraan');
  rok.hits = 3;                                    // crippled ei hidasta (s. 393)
  assert.ok(rok.crippled && rok.speed() === 10);
  rok.orders = 'aaf';
  const nd6 = g.dice.nd6; g.dice.nd6 = () => 10;
  try { drain(g.executeMove(rok, { heading: 0, dist: 10, slide: Math.PI / 2 })); } finally { g.dice.nd6 = nd6; }
  assert.ok(Math.abs(rok.x - 60) < 1e-6 && Math.abs(rok.y - 40) < 1e-6, 'suora 10 + liuku 10 sivulle');
  assert.ok(Math.abs(rok.heading - Math.PI / 2) < 1e-9, '>= 10 cm sivulle → uusi kulkusuunta');
  rok.orders = 'aaf'; g.dice.nd6 = () => 6;
  try { drain(g.executeMove(rok, { heading: Math.PI / 2, dist: 10, slide: 0 })); } finally { g.dice.nd6 = nd6; }
  assert.ok(Math.abs(rok.heading - Math.PI / 2) < 1e-9, 'alle 10 cm liuku ei muuta kulkusuuntaa');
});

test('ORK-3: hulk liikkuu tasan 10 cm, kääntyy enintään 45° liikkeen lopussa eikä kahdessa peräkkäisessä vaiheessa (Fleets s. 390)', () => {
  const g = custom(2102, ['ork_ork_hulk'], ['dictator'], 'ork', 'admech');
  const hulk = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  isolate(g, [hulk, foe]);
  place(foe, 85, 55, 0);
  place(hulk, 40, 30, 0); hulk.orders = null;
  g.fleetTurnSerial.A = 1;
  assert.strictEqual(hulk.canTurn(), false, 'ensimmäinen liike ei käänny');
  g.fleetTurnSerial.A = 2;
  assert.strictEqual(hulk.canTurn(), true);
  drain(g.executeMove(hulk, { heading: Math.PI / 2, dist: 3 }));
  assert.ok(Math.abs(hulk.x - 50) < 1e-6 && Math.abs(hulk.y - 30) < 1e-6, 'koko 10 cm ennen käännöstä');
  assert.ok(Math.abs(hulk.heading - Math.PI / 4) < 1e-9, 'käännös 45° lopussa');
  g.fleetTurnSerial.A = 3;
  assert.strictEqual(hulk.canTurn(), false, 'ei kahdessa peräkkäisessä');
  g.fleetTurnSerial.A = 4;
  assert.strictEqual(hulk.canTurn(), true);
  hulk.hits = 5;
  assert.ok(!hulk.crippled && hulk.speed() === 10 && hulk.shields() === 3, 'hulk ei ole crippled (s. 391)');
  assert.strictEqual(hulk.ldBase, 6, 'Ld aina 6 (s. 390)');
});

test('ORK-4: Rokin kriittinen = +1 vaurio, nollassa 4 blast markeria ilman katastrofia (Fleets s. 393)', () => {
  const g = custom(2103, ['ork_rok'], ['dictator'], 'ork', 'admech');
  const rok = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  isolate(g, [rok, foe]);
  place(rok, 40, 30, 0); place(foe, 44, 30, 180);
  const c = g.applyCritical(rok, foe);
  assert.strictEqual(rok.hits, 7); assert.strictEqual(c.extra, 1); assert.strictEqual(rok.crits.length, 0);
  const blasts = g.blast.length, foeHits = foe.hits;
  rok.hits = 1;
  drain(g.damage(rok, 1, foe, 'test'));
  assert.ok(rok.dead && !rok.hulk, 'poistettu, ei hylkyä');
  assert.strictEqual(g.blast.length - blasts, 4);
  assert.strictEqual(foe.hits, foeHits, 'ei räjähdystä');
});

test('ORK-5: hulkin plasma drive overload ei vahingoita lähialuksia vaan jättää asteroidikentän (Fleets s. 391)', () => {
  const g = custom(2104, ['ork_ork_hulk'], ['dictator'], 'ork', 'admech');
  const hulk = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  isolate(g, [hulk, foe]);
  place(hulk, 40, 30, 0); place(foe, 45, 30, 180);
  const foeHits = foe.hits, terr = g.terrain.length;
  g.d66 = () => 10;
  hulk.hits = 1;
  drain(g.damage(hulk, 1, foe, 'test'));
  assert.ok(hulk.dead, 'hulk poistuu');
  assert.strictEqual(foe.hits, foeHits, 'ei lanssiosumia ympärille');
  assert.strictEqual(g.terrain.length, terr + 1);
  assert.strictEqual(g.terrain[g.terrain.length - 1].type, 'asteroid');
});

test('ORK-6: hulkin kriittiset omalta taulukolta, thrusterit estävät käännöksen (Fleets s. 391)', () => {
  const g = custom(2105, ['ork_ork_hulk'], ['dictator'], 'ork', 'admech');
  const hulk = g.aliveOf('A')[0], foe = g.aliveOf('B')[0];
  isolate(g, [hulk, foe]);
  place(hulk, 40, 30, 0); place(foe, 40, 50, 0);          // vihollinen oikealla (R)
  rollQueue(g, [1, 3]);
  let c = g.applyCritical(hulk, foe);
  assert.strictEqual(hulk.shieldsMax, 2); assert.strictEqual(c.extra, 0); assert.strictEqual(hulk.crits.length, 0);
  rollQueue(g, [3, 5]);                                   // patteri −2 FP osuman kaaressa (oikea)
  c = g.applyCritical(hulk, foe);
  const rb = hulk.profile.weapons.find(w => w.type === 'battery' && w.arc === 'R');
  assert.strictEqual(hulk.hulkReduce(rb, 10), 8);
  rollQueue(g, [5]);
  g.applyCritical(hulk, foe);
  assert.strictEqual(hulk.hulkMods.thrust, 1);
  rollQueue(g, [1]);
  const it = g.hulkThrusterTurnOk(hulk);
  let r; do { r = it.next(); } while (!r.done);
  assert.strictEqual(r.value, false, 'D6 = 1 ≤ 1 thrusterkriittinen: ei käännöstä');
});

test('ORK-7: Gubbins ja klaanit profiiliin (Fleets s. 366-371): Soopa Boostas, Mega-armoured, Goffs, Maniac Gunners, Mob Rule', () => {
  const FL = require('../tools/fleet_lib');
  const LN = 'Orks — Da Ork Clanz';
  const mk = (sec, label, ref, hulls, ups) => ({ schemaVersion: 2, entry: { list: LN, section: sec, label }, ref, hull: null, hulls,
    name: '', note: '', adjust: 0, custom: null, members: [], options: {},
    upgrades: Object.fromEntries((ups || []).map(u => [LN + '\u0001' + u, 'take'])) });
  const units = [mk('WARLORD', 'Ork Warlord', null, 1),
    mk('Tiddla skwadron', 'Brute ramship', '387', 6, ['GUBBINS\u0001Maniac Gunners', 'CLAN UPGRADES\u0001Clan: Goffs (Black)']),
    mk('Big ship skwadron', 'Terror ship', '380', 1, ['GUBBINS\u0001Soopa Boostas', 'GUBBINS\u0001Mega-Armoured Boarding Parties', 'CLAN UPGRADES\u0001Clan: Goffs (Black)']),
    mk('Roks', 'Rok', '392', 2, ['CLAN UPGRADES\u0001Clan: Snakebites (Brown)'])];
  const b = FL.buildFleet({ id: 'GT7', list: LN, limit: 1200, units }, { allowIllegal: true });
  const P = Object.values(b.profiles);
  const terror = P.find(p => /TERROR/.test(p.name)), brute = P.find(p => /BRUTE/.test(p.name)), rok = P.find(p => /ROK/.test(p.name));
  assert.strictEqual(terror.aafDice, 4, 'Soopa Boostas 4D6 AAF');
  assert.strictEqual(terror.speed, 25, 'Soopa Boostas +5 cm (builderin mod)');
  assert.strictEqual(terror.boardingMod, 2, 'Mega-armoured + Goffs');
  assert.strictEqual(terror.ramLdBonus, 1, 'Goffs +1 Ld rammaukseen');
  assert.ok(brute.maniacGunners && brute.mobRule && brute.boardingMod === 1);
  assert.strictEqual(rok.braceLdBonus, 1, 'Snakebites +1 Brace');
  const g = fresh(2107);
  const q = [2, 11];
  const nd6 = g.dice.nd6; g.dice.nd6 = () => q.shift();
  try {
    assert.strictEqual(g.rollFp({ profile: { maniacGunners: true } }, { fpDice: { n: 2, d: 6, plus: 0 } }), 11, 'alle odotusarvon → uusinta');
    q.push(2, 11);
    assert.strictEqual(g.rollFp({ profile: {} }, { fpDice: { n: 2, d: 6, plus: 0 } }), 2, 'ilman päivitystä ei uusintaa');
  } finally { g.dice.nd6 = nd6; }
});

test('ORK-8: hulkilla Maniac Gunners ja Looted Torpedoes vain yhteen järjestelmään vuorossa (Fleets s. 390)', () => {
  assert.ok(global.BFG.PROFILES.ork_ork_hulk.upgradeOneSystem);
  const g = fresh(2108);
  g.fleetTurnSerial.A = 3;
  const hulk = { fleet: 'A', profile: { maniacGunners: true, upgradeOneSystem: true } };
  const w = { fpDice: { n: 2, d: 6, plus: 6 } };
  const q = [2, 12, 2, 12];
  const nd6 = g.dice.nd6; g.dice.nd6 = () => q.shift();
  try {
    assert.strictEqual(g.rollFp(hulk, w), 18, 'vuoron ensimmäinen järjestelmä uusitaan');
    assert.strictEqual(g.rollFp(hulk, w), 8, 'toista järjestelmää samalla vuorolla ei');
    g.fleetTurnSerial.A = 4;
    q.length = 0; q.push(2, 12);
    assert.strictEqual(g.rollFp(hulk, w), 18, 'seuraavalla vuorolla taas');
  } finally { g.dice.nd6 = nd6; }
});

let passed = 0;
for (const { name, fn } of tests) {
  try {
    fn();
    passed++;
    console.log('PASS', name);
  } catch (error) {
    console.error('FAIL', name);
    throw error;
  }
}
console.log(`\n${passed}/${tests.length} rule regression tests passed.`);
