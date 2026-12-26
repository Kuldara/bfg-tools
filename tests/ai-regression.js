'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

global.window = global;
const root = path.resolve(__dirname, '..');
/* Generoidut profiilit K3-testiä varten (tyranidit, Eldar, AdMech-rosterit); ne
   eivät korvaa käsin kirjoitettuja admech/ork-profiileja. */
for (const file of ['profiles.generated.js', 'builds.generated.js', 'rules.js', 'engine.js', 'ai.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(root, 'js', file), 'utf8'), { filename: file });
}

const Game = global.BFGEngine.Game;
const AI = global.BFGAI;

function game(seed = 8100) {
  const g = new Game(seed, { headless: true, terrain: 'open' });
  g.terrain = [];
  return g;
}

function only(g, keep) {
  const ids = new Set(keep.map(s => s.id));
  for (const s of g.ships) if (!ids.has(s.id)) s.dead = true;
}

function ship(g, key) {
  return g.ships.find(s => s.key === key && s.alive);
}

// Kill Kroozerin hyvä ryppäänsisäinen paikka käyttää keulaa ja kumpaakin
// fyysistä sivukaarta kolmeen eri 15 cm:n sisällä olevaan kohteeseen.
{
  const g = game(8101), ork = ship(g, 'kroozerGunz');
  const targets = g.aliveOf('A');
  const extra = new global.BFGEngine.Ship(g, 'gothic', 'A', 8);
  g.ships.push(extra);
  ork.x = 45; ork.y = 30; ork.heading = 0;
  targets[0].x = 57; targets[0].y = 30;
  targets[1].x = 45; targets[1].y = 42;
  extra.x = 45; extra.y = 18;
  const q = AI._doctrine.heavyGunzPosition(g, ork, ork, [targets[0], targets[1], extra]);
  assert.strictEqual(q.targets, 3);
  assert.strictEqual(q.arcs, 3);
  assert.ok(q.value >= 14, 'front + port + starboard heavy gunz must all contribute');
}

// Täysi Terror Ship ei uhraa neljää launch bayta ja heavy gunzeja tasaväkiseen
// boardingiin vain siksi, että jalustat koskettavat.
{
  const g = game(8102), terror = ship(g, 'terror'), target = ship(g, 'dictator');
  only(g, [terror, target]);
  terror.x = 40; terror.y = 30; terror.heading = 0; terror.ldBase = 8;
  target.x = 43; target.y = 30; target.heading = Math.PI;
  const choice = AI._doctrine.orkBoardingChoice(g, terror, target);
  assert.strictEqual(choice.take, false);
  const plan = AI.planMove(g, terror);
  assert.strictEqual(plan.board, false);
  target.hits = 4; // crippled AdMech: +2 boarding ja järkevä viimeistely
  assert.strictEqual(AI._doctrine.orkBoardingChoice(g, terror, target).take, true);
  assert.strictEqual(AI.planMove(g, terror).board, true);
}

// Lähes tuhottu ja crippled vastustaja on järkevä boarding-viimeistely
// gunz-kroozerille, jolla ei ole menetettävää carrier-launchia.
{
  const g = game(8103), kroozer = ship(g, 'kroozerGunz'), target = ship(g, 'dictator');
  only(g, [kroozer, target]);
  kroozer.x = 40; kroozer.y = 30; kroozer.heading = 0; kroozer.ldBase = 8;
  target.x = 43; target.y = 30; target.heading = Math.PI;
  target.hits = 1; target.turretsMax = 0;
  const choice = AI._doctrine.orkBoardingChoice(g, kroozer, target);
  assert.strictEqual(choice.take, true);
  const plan = AI.planMove(g, kroozer);
  assert.strictEqual(plan.board, true);
}

// Tavallinen kroozer ei rammaa tervettä risteilijää; varma viimeistely on eri asia.
{
  const g = game(8104), kroozer = ship(g, 'kroozerGunz'), target = ship(g, 'dictator');
  only(g, [kroozer, target]);
  kroozer.x = 20; kroozer.y = 30; kroozer.heading = 0; kroozer.ldBase = 9;
  target.x = 42; target.y = 30; target.heading = Math.PI;
  assert.strictEqual(AI._doctrine.orkRamChoice(g, kroozer, target).take, false);
  assert.strictEqual(AI.planMove(g, kroozer).ram, null);
  target.hits = 1;
  assert.strictEqual(AI._doctrine.orkRamChoice(g, kroozer, target).take, true);
  assert.strictEqual(AI.planMove(g, kroozer).ram.id, target.id);
}

// Hyökkäysaalto valitsee pienemmän turret-arvon eikä vain lähintä kohdetta.
{
  const g = game(8105), carrier = ship(g, 'terror');
  const dictator = ship(g, 'dictator'), gothic = ship(g, 'gothic');
  only(g, [carrier, dictator, gothic]);
  carrier.x = 20; carrier.y = 30;
  dictator.x = 55; dictator.y = 24; dictator.turretsMax = 1;
  gothic.x = 48; gothic.y = 36; gothic.turretsMax = 6;
  g.ord = [];
  const plan = AI.craftPlan(g, carrier, { type: 'bay', bays: 4 }, [dictator, gothic]);
  assert.strictEqual(plan.mission, 'low-turret-strike');
  assert.strictEqual(plan.target.id, dictator.id);
}

// Välitön neljän Starhawkin uhka voittaa tavallisen hyökkäyksen ja saa
// Fighta-Bommat homing-torjuntaan.
{
  const g = game(8106), carrier = ship(g, 'terror'), target = ship(g, 'kroozerGunz');
  const dictator = ship(g, 'dictator');
  only(g, [carrier, target, dictator]);
  carrier.x = 25; carrier.y = 30;
  target.x = 48; target.y = 30; target.turretsMax = 1;
  dictator.x = 65; dictator.y = 30;
  const threat = {
    kind: 'craft', id: 'ad-wave', fleet: 'A', owner: dictator.id,
    x: 35, y: 30, speed: 20, targetId: target.id,
    markers: Array.from({ length: 4 }, () => ({ craft: 'starhawk' }))
  };
  g.ord = [threat];
  const plan = AI.craftPlan(g, carrier, { type: 'bay', bays: 4 }, [dictator]);
  assert.strictEqual(plan.mission, 'intercept');
  assert.strictEqual(plan.intercept.id, threat.id);
  assert.ok(plan.mix.every(x => x === 'fightabomma'));
}

// Tilannekuva säilyttää torjunta-aallon ordnance→ordnance-viittauksen.
{
  const g = game(8107), carrier = ship(g, 'terror'), target = ship(g, 'kroozerGunz');
  const enemy = {
    kind: 'torp', id: 'enemy-torp', fleet: 'A', owner: null,
    x: 40, y: 30, px: 40, py: 30, heading: 0, speed: 30, str: 6,
    attacked: {}, launchIgnore: []
  };
  const defence = {
    kind: 'craft', id: 'ork-defence', fleet: 'B', owner: carrier.id,
    x: 30, y: 30, px: 30, py: 30, speed: 25, targetId: target.id,
    interceptId: enemy.id, mission: 'intercept', markers: [{ craft: 'fightabomma' }]
  };
  g.ord = [enemy, defence];
  const resumed = new Game(8108, { headless: true, scenario: g.snapshot(), maxTurns: 8 });
  const e2 = resumed.ord.find(o => o.kind === 'torp');
  const d2 = resumed.ord.find(o => o.kind === 'craft');
  assert.strictEqual(d2.mission, 'intercept');
  assert.strictEqual(d2.interceptId, e2.id);
}

// E1a A2-L1: tekoälyn tulikerroin käyttää kirjan sarakkeita (Rulebook s. 62):
// capital closing = 1,0; escort abeam on sama sarake kuin ordnance; paikallaan
// pysyvä (alle 5 cm) alus on Defences-sarakkeessa ja helpompi osua.
{
  const G = AI._geometry;
  const g = game(8109), gothic = ship(g, 'gothic'), from = { x: 10, y: 30, heading: 0 };
  gothic.x = 30; gothic.y = 30; gothic.heading = Math.PI;              // closing
  assert.strictEqual(G.presentationFactor(gothic, from), 1);
  gothic.heading = Math.PI / 2;                                         // abeam
  assert.ok(Math.abs(G.presentationFactor(gothic, from) - G.COLUMN_FACTOR[3]) < 1e-12);
  const escort = { x: 30, y: 30, heading: Math.PI / 2, profile: { type: 'Escort' } };
  assert.ok(Math.abs(G.presentationFactor(escort, from) - G.COLUMN_FACTOR[4]) < 1e-12);
  assert.ok(G.presentationFactor({ ...escort, movedThisTurn: 2 }, from) > 1, 'Defences-sarake');
}

// E1a A2-L30: Burn Retros kääntyy heti (Rulebook s. 46) — projektion pitää
// nähdä paikallaan kääntyminen, muuten reunalla ei ole pakotietä.
{
  const G = AI._geometry;
  const g = game(8110), gothic = ship(g, 'gothic');
  gothic.x = 3; gothic.y = 30; gothic.heading = Math.PI;
  const turned = G.project(gothic, [45], 0, null, true);
  assert.ok(Math.abs(global.BFG.norm(turned.heading - (gothic.heading + Math.PI / 4))) < 1e-9,
    'BR kääntää ilman edeltävää matkaa');
  const plain = G.project(gothic, [45], 0, null, false);
  assert.strictEqual(plain.heading, gothic.heading, 'tavallinen liike ei käänny ennen 10 cm:ä');
}

// E1b A2-L10: Lock On -Eldar ei käänny kummassakaan liikkeessä (Fleets s. 302-303),
// eikä toisessa liikkeessä anneta käskyjä. Lock On -vaihtoehto vain nykyiseen suuntaan.
{
  const G = AI._geometry;
  const g = game(8111);
  // fleet: maneuvers() lukee doktriinin (lockBias, AI-turnaus kierros 7), ja oikealla aluksella on aina puoli
  const eldar = { fleet: 'A', profile: { freeTurn: true, speeds: [10, 20, 30] }, heading: 0.3, orders: null,
    crippled: false, sunBearing: () => 0, speed: () => 20 };
  const locks = G.maneuvers(g, eldar).filter(m => m.order === 'lock');
  assert.ok(locks.length > 0 && locks.every(m => m.absolute === eldar.heading));
  eldar.orders = 'lock';
  assert.ok(G.maneuvers(g, eldar).every(m => m.absolute === eldar.heading && !m.order), 'lukittu ei käänny');
  eldar.orders = null; g.secondMove = true;
  assert.ok(G.maneuvers(g, eldar).every(m => !m.order), 'toisessa liikkeessä ei käskyjä');
}

// E1b A2-L7/L11: lightning arc ja Eldar-patterit lukevat kohteen lähestyväksi,
// lightning arc ilman holofieldin sarakesiirtoa (Fleets s. 304, s. 400).
{
  const G = AI._geometry;
  const from = { x: 10, y: 30, heading: 0 };
  const holo = { x: 30, y: 30, heading: Math.PI / 2, profile: { type: 'Cruiser', defence: { kind: 'holofields' } } };
  assert.ok(Math.abs(G.presentationFactor(holo, from) - G.COLUMN_FACTOR[4]) < 1e-12, 'abeam + holofield');
  assert.ok(Math.abs(G.presentationFactor(holo, from, true, true) - G.COLUMN_FACTOR[1]) < 1e-12, 'lightning arc');
  assert.ok(Math.abs(G.presentationFactor(holo, from, true, false) - G.COLUMN_FACTOR[2]) < 1e-12, 'Eldar-patteri');
}

// K3 (KALIBROINTI_2a): boarding-päätös samalla kaavalla kuin moottorin
// boardingAction (Rulebook s. 89-91, Fleets s. 118, 418). Tyranidin ×2 ja 2D6
// korkein tekevät 1 HP:n escortin boardauksesta Vanguardiin tappiollisen; vanha
// ehto (omat HP >= kohteen HP + turretit − 1) boardasi. Negatiivinen odotusarvo
// kieltää boardauksen ('auto'), 'always' pakottaa yhä.
{
  const mk = (A, fa, B, fb, doctrine) => {
    const g = new Game(8112, { headless: true, terrain: 'open', factions: { A: fa, B: fb }, fleets: { A: [A], B: [B] },
      doctrine: doctrine ? { A: doctrine } : undefined });
    g.terrain = []; g.blast = []; g.ord = [];
    const s = g.aliveOf('A')[0], t = g.aliveOf('B')[0];
    s.x = 60; s.y = 60; s.heading = 0; t.x = 63; t.y = 60; t.heading = Math.PI;
    return { g, s, t };
  };
  for (const [A, fa] of [['own_eldar_3', 'eldar'], ['own_admech_3', 'admech'], ['own_admech_2', 'admech']]) {
    const { g, s, t } = mk(A, fa, 'opp_tyranids_2', 'tyranid');
    const e = AI._doctrine.boardingExpectation(g, s, t, true);
    assert.ok(e.ev < 0, s.short + ' -> Vanguard: odotusarvo ' + e.ev.toFixed(1) + ' < 0');
    assert.strictEqual(AI.planMove(g, s).board, false, s.short + ' ei boardaa Vanguardia');
  }
  {
    const { g, s, t } = mk('own_eldar_3', 'eldar', 'opp_tyranids_2', 'tyranid');
    const e = AI._doctrine.boardingExpectation(g, s, t, true);
    assert.ok(e.pLose > 0.9, 'Aconite häviää ' + (100 * e.pLose).toFixed(0) + ' %');
    const forced = mk('own_eldar_3', 'eldar', 'opp_tyranids_2', 'tyranid', { board: 'always' });
    assert.strictEqual(AI.planMove(forced.g, forced.s).board, true, 'always pakottaa yhä');
  }
  {
    const { g, s, t } = mk('own_chaos_0', 'chaos', 'own_admech_3', 'admech');
    const e = AI._doctrine.boardingExpectation(g, s, t, true);
    assert.ok(e.ev > 0 && e.pWin > 0.9, 'Despoiler -> Hunter kannattaa (' + e.ev.toFixed(1) + ')');
    const plan = AI.planMove(g, s);
    assert.ok(plan.board && plan.boardPrefer === t, 'boardaa ja nimeää arvioidun kohteen');
  }
}

// P1 (tarkastus K3): boarding-ennuste moottorin tilasta. (a) Laivueen seuraajan
// forceOrder on null, kun laivueen käsky on Brace, mutta Brace on erikoiskäsky
// (Rulebook s. 47, 90): puolustaja saa +1. (b) Alus joka ei voi jäädä paikalleen
// (Brace -> minimiliike puolet nopeudesta) pysähtyy sporealuksen kylkeen ja saa
// blast markerin (Fleets s. 422): puolustajalle +1. (c) Julistus vahvistetaan
// kontaktihetkellä todellisesta tilasta, eikä varapolku boardaa arvioimatonta
// kohdetta (Rulebook s. 89 "declared in the Movement Phase when contact is made").
{
  const mk = (ships) => {
    const g = new Game(8115, { headless: true, terrain: 'open', factions: { A: 'spacemarines', B: 'tyranid' },
      fleets: { A: ships, B: ['opp_tyranids_2'] } });
    g.terrain = []; g.blast = []; g.ord = [];
    const own = g.aliveOf('A'), t = g.aliveOf('B')[0];
    own[0].x = 60; own[0].y = 60; own[0].heading = 0;
    if (own[1]) { own[1].x = 60; own[1].y = 66; own[1].heading = 0; }
    t.x = 63; t.y = 60; t.heading = Math.PI;
    return { g, s: own[0], m: own[1], t };
  };
  const brace = (s) => { s.orders = 'brace'; s.braceLock = true; };
  const DE = AI._doctrine;
  // (a) Venerable Battle Barge laivueen seuraajana Bracessa vs Vanguard
  {
    const { g, s, m, t } = mk(['own_spacemarines_0', 'own_spacemarines_1']);
    brace(s);
    const ctx = { mates: [m], unit: [s, m], forceOrder: null };
    const st = DE.boardingPlanState(g, s, true, null);
    assert.ok(st.aOrders && st.aBlast, 'Bracessa oleva seuraaja: käsky ja sporemarkeri ennustetaan');
    assert.ok(DE.boardingExpectation(g, s, t, false, false).ev > 0, 'vanha kaava (ei käskyä) näki voiton');
    assert.ok(DE.boardingExpectation(g, s, t, st.aOrders, st.aBlast).ev <= 0, 'todellinen odotusarvo <= 0');
    assert.strictEqual(AI.planMove(g, s, ctx).board, false, 'Bracessa oleva seuraaja ei boardaa Vanguardia');
  }
  // (b) Strike Cruiser vs Vanguard: EV 8,8 käskyllä TAI markerilla, -2,8 molemmilla
  {
    const { g, s, t } = mk(['own_spacemarines_1']);
    const st0 = DE.boardingPlanState(g, s, false, undefined);
    assert.ok(st0.aOrders && !st0.aBlast, 'Burn Retros: käsky, pysyy paikallaan (ei markeria)');
    assert.ok(AI.planMove(g, s).board, 'Burn Retrosilla kannattaa');
    const f = DE.boardingPlanState(g, s, true, null);
    assert.ok(!f.aOrders && f.aBlast, 'käskytön seuraaja liikkuu ja saa sporemarkerin');
    assert.ok(DE.boardingExpectation(g, s, t, f.aOrders, f.aBlast).ev > 0, 'yksi +1 puolustajalle: yhä kannattaa');
    brace(s);
    const st = DE.boardingPlanState(g, s, false, undefined);
    assert.ok(st.aOrders && st.aBlast, 'lukittu Brace: käsky + sporemarker');
    assert.ok(DE.boardingExpectation(g, s, t, true, false).ev > 0, 'ilman sporemarkeria ennuste olisi positiivinen');
    assert.ok(DE.boardingExpectation(g, s, t, true, true).ev <= 0, 'sporemarkerin kanssa ei');
    assert.strictEqual(AI.planMove(g, s).board, false, 'Bracessa oleva Strike Cruiser ei boardaa Vanguardia');
  }
  // (c) julistuksen vahvistus: Bracessa oleva alus liikkuu kontaktiin, sporemarker
  // kylkeen, odotusarvo <= 0 -> ei julistusta; ilman vahvistusta (vanha polku) julisti.
  for (const check of [true, false]) {
    const { g, s, t } = mk(['own_spacemarines_1']);
    brace(s);
    const plan = { order: null, heading: 0, dist: 0, board: true, boardPrefer: t, boardCheck: check, ram: null };
    const it = g.executeMove(s, plan);
    while (!it.next().done) { /* tyhjennä */ }
    assert.ok(g.blast.length >= 1, 'sporepilven blast marker kylkeen (Fleets s. 422)');
    assert.strictEqual(s.boardTarget || null, check ? null : t, check ? 'vahvistus perui' : 'vanha polku julisti');
  }
  {
    const { g, s, t } = mk(['own_spacemarines_1']);
    const other = { short: 'x' };
    assert.strictEqual(AI.confirmBoarding(g, s, { boardPrefer: other }, [t]), t, 'varakohde kelpaa kun EV > 0');
    brace(s);
    g.addBlast(s.x - 2.8, s.y);
    assert.strictEqual(AI.confirmBoarding(g, s, { boardPrefer: other }, [t]), null, 'arvioimaton varakohde EV <= 0 hylätään');
  }
}

// K7: AdMech käyttää samaa CAP-päätöstä kuin muut (ordnanceFlood, Rulebook s. 81-82):
// ilman tulvaa iskuaalto, tulvan alla CAP uhatulle alukselle.
{
  const g = game(8113), dic = ship(g, 'dictator');
  const enemies = g.aliveOf('B');
  only(g, [dic].concat(enemies));
  dic.x = 60; dic.y = 60; dic.turretsMax = 1;
  for (const [i, e] of enemies.entries()) { e.x = 90 + 4 * i; e.y = 70; }
  g.ord = [];
  const calm = AI.craftPlan(g, dic, { type: 'bay', bays: 4 }, enemies);
  assert.ok(calm && calm.mission !== 'cap', 'ei tulvaa -> isku');
  g.ord.push({ kind: 'craft', id: 'k7', fleet: 'B', owner: enemies[0].id, x: 75, y: 60, markers:
    [1, 2, 3, 4, 5, 6, 7, 8].map(() => ({ craft: 'assault' })), targetId: dic.id, mission: 'strike', speed: 30 });
  const flood = AI.craftPlan(g, dic, { type: 'bay', bays: 4 }, enemies);
  assert.strictEqual(flood.mission, 'cap');
  assert.strictEqual(flood.host, dic);
  assert.deepStrictEqual(flood.mix, ['fury', 'fury']);
}

// K6: CAP:n vapautus vastustajan ordnance-vaiheessa (Rulebook s. 82) — vain kun
// tavoitettava vihollisen isku uhkaa omaa alusta ja isäntä jää suojaan.
{
  const g = game(8114), host = ship(g, 'dictator');
  const own = g.aliveOf('A'), mate = own.find(s => s !== host);
  host.x = 100; host.y = 75; host.heading = 0; mate.x = 130; mate.y = 60;
  for (const [i, e] of g.aliveOf('B').entries()) { e.x = 20 + 4 * i; e.y = 110; }
  const cap = { kind: 'craft', id: 'k6c', fleet: 'A', owner: host.id, x: 97.4, y: 75, markers: [{ craft: 'fury' }],
    mission: 'cap', hostId: host.id, capAttached: true, speed: 30 };
  const boats = { kind: 'craft', id: 'k6b', fleet: 'B', owner: 'x', x: 115, y: 60, markers: [{ craft: 'assault' }],
    targetId: mate.id, mission: 'strike', speed: 30 };
  g.ord = [cap, boats];
  assert.strictEqual(AI.releaseCapOrdnance(g, cap, host).intercept, boats, 'tavoitettava isku uhkaa omaa');
  boats.markers = [{ craft: 'fury' }];
  assert.strictEqual(AI.releaseCapOrdnance(g, cap, host), null, 'puhdas hävittäjäaalto ei ole uhka');
  boats.markers = [{ craft: 'assault' }];
  const far = { kind: 'torp', id: 'k6t', fleet: 'B', owner: 'x', x: 131, y: 80, str: 6, speed: 30 };
  g.ord.push(far);
  assert.strictEqual(AI.releaseCapOrdnance(g, cap, host), null, 'isäntää uhkaa muukin, jota CAP ei tavoita');
  g.ord.pop();
  boats.x = 40; boats.y = 20;
  assert.strictEqual(AI.releaseCapOrdnance(g, cap, host), null, 'ei uhkaa kenellekään');
}

console.log('15/15 AI regressions passed.');
