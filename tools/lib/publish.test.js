/* What npm run publish sends out. node --test tools/lib/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { sitesFor } = require("../publish.js");

test("Boarding is also inside Play, so releasing it releases the Registry's site", () => {
  assert.deepStrictEqual(sitesFor(["boarding"]), ["boarding", "registry"]);
});
test("Play is released with the Registry's site, once", () => {
  assert.deepStrictEqual(sitesFor(["play", "registry"]), ["registry"]);
});
test("another app is released alone, options are not apps", () => {
  assert.deepStrictEqual(sitesFor(["terrain", "--dry-run"]), ["terrain"]);
});
test("--all is every site", () => {
  assert.deepStrictEqual(sitesFor(["--all"]).sort(), ["almanac", "boarding", "registry", "scenarios", "terrain"]);
});
