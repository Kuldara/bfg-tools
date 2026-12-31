/* node test_tables.js
 *
 * The critical hits table of every vessel, here and on its card. Boarding keeps
 * the tables with their whole texts (engine.js) and the cards a short form of
 * them (packages/rules, criticalModel); both are read from the book by hand.
 * They must agree on what decides a boarding action: which table a vessel rolls
 * on, which results it has and how much extra damage each one does.
 *
 * Found by the first run (31.12.2026): the Stryxis Caravan Vessel rolled on the
 * Defences table here, although it takes 1 extra damage and rolls on none
 * (Fleets p. 207).
 */
const B = require("./src/engine.js");
const { criticalModel } = require("../../packages/rules/domain.js");
const cards = Object.values(require("../../data/bfg_data.json").ships);
const { ships, fleets } = require("./src/ships.json");

let pass = 0;
const fails = [];
const same = (got, want, what) => {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g === w) pass++;
  else fails.push("  " + what + "\n      here     " + g + "\n      the card " + w);
};

/* {roll: extra damage} of a card's table. "REACTORS +1" and "11 Hull Breach +D3"
   do the damage at once; "FIRE! +1/turn" and "TURN >45: 1 = +1" may do it later. */
function ofCard(m) {
  const out = {};
  const put = (rolls, name) => {
    const [lo, hi] = rolls.split("-").map(Number);
    const extra = /\+(D3|D6|1)(?!\/turn)/.exec(name);
    for (let r = lo; r <= (hi || lo); r++) out[r] = extra ? extra[1] : "0";
  };
  m.rows.forEach(r => put(r[0], r[1]));
  m.wide.forEach(line => { const w = /^(1[12]) (.*)$/.exec(line); if (w) put(w[1], w[2]); });
  return out;
}
/* The same as Boarding plays it for the vessel, its own exceptions with it (a
   Demiurg's Bridge Smashed is a point of damage, Fleets pp. 488-490). */
function ofBoarding(id, vessel, side) {
  const out = {}, dice = B.CRIT_TABLES[id].dice;
  for (let r = dice; r <= 6 * dice; r++) out[r] = String(B.criticalResult(vessel, side, r).extra);
  return out;
}

ships.forEach(s => {
  const card = cards.find(c => c.pg === s.pg && c.hp === s.hp);
  if (!card) { fails.push("  " + s.full + " (p. " + s.pg + ") is on no card"); return; }
  const what = s.full + " (Fleets p. " + s.pg + ")";
  const vessel = { hp: s.hp, dp: s.hp, type: s.t, opts: (s.fl || []).concat(s.on || []) }, side = { race: fleets[s.f].race, ships: [vessel] };
  const id = B.critTableId(vessel, side);
  /* a one-hit vessel is destroyed by a critical hit, Rulebook pp. 66, 92 */
  if (s.hp <= 1) { same(id, "escort", what); return; }
  const m = criticalModel(card);
  const none = m.rows.length === 1 && /^NO CRITICAL$/.test(m.rows[0][1]);
  if (none || id === "plus1") { same(id, none ? "plus1" : m.title, what + ": no table, 1 extra damage"); return; }
  same(ofBoarding(id, vessel, side), ofCard(m), what + ": " + id + " / " + m.title);
});

if (fails.length) console.log(fails.join("\n"));
console.log((fails.length ? "FAIL " : "ok ") + pass + " vessels agree with their cards, " + fails.length + " do not");
process.exit(fails.length || !pass ? 1 : 0);
