/* A ship id keeps its ship.

   The ids are Fleets Book v0.36 page numbers, frozen when the book moved to
   v0.40 (extractor/ship_ids.json). Saved fleets, links and other projects
   refer to ships by them, and an id that starts to mean another ship fails
   nowhere else: every fleet that has it opens with the wrong ship.

   ship-names.json is the list as it was known to be right. A new ship is
   added to it by hand; a changed or missing line is a broken save.
   node --test tools/lib/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs"), path = require("path");

const REPO = path.resolve(__dirname, "..", "..");
const ships = JSON.parse(fs.readFileSync(path.join(REPO, "data", "bfg_data.json"), "utf8")).ships;
const known = JSON.parse(fs.readFileSync(path.join(__dirname, "ship-names.json"), "utf8"));

test("every known ship id still means the same ship", () => {
  const wrong = Object.keys(known).filter(id => !ships[id] || ships[id].nm !== known[id])
    .map(id => id + ": " + known[id] + " -> " + (ships[id] ? ships[id].nm : "gone"));
  assert.deepStrictEqual(wrong, []);
});

test("every ship is in ship-names.json (add a new ship's line there)", () => {
  assert.deepStrictEqual(Object.keys(ships).filter(id => !(id in known)), []);
});
