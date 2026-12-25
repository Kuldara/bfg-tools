/* The calendar of packages/ui/holiday.js: known dates, and no two holidays on
   one day (the page shows the first it finds). */
"use strict";
const test = require("node:test"), assert = require("node:assert");
/* packages/ui is a folder of ES modules and holiday.js a page's plain script,
   so it is run here as the text it is */
const mod = {};
new Function("module", require("./kit.js").read("packages/ui/holiday.js"))(mod);
const { HOLIDAYS, on } = mod.exports;
const id = s => { const h = on(...s.split("-").map(Number)); return h && h.id; };

test("known dates, with the day before and the day after", () => {
  /* Easter Sundays 2027-03-28, 2028-04-16, 2030-04-21; Midsummer Eves
     2026-06-19, 2027-06-25; Thanksgivings 2026-11-26, 2028-11-23, 2029-11-22 */
  for (const [name, first, last, before, after] of [
    ["christmas", "2026-12-18", "2026-12-30", "2026-12-17", null],
    ["new-year", "2026-12-31", "2027-1-1", null, "2027-1-2"],
    ["st-patrick", "2027-3-17", "2027-3-17", "2027-3-16", "2027-3-18"],
    ["easter", "2027-3-26", "2027-3-29", "2027-3-25", "2027-3-30"],
    ["easter", "2028-4-14", "2028-4-17", "2028-4-13", "2028-4-18"],
    ["easter", "2030-4-19", "2030-4-22", "2030-4-18", "2030-4-23"],
    ["vappu", "2027-4-30", "2027-5-1", "2027-4-29", "2027-5-2"],
    ["midsummer", "2026-6-19", "2026-6-20", "2026-6-18", "2026-6-21"],
    ["midsummer", "2027-6-25", "2027-6-26", "2027-6-24", "2027-6-27"],
    ["july-4", "2027-7-4", "2027-7-4", "2027-7-3", "2027-7-5"],
    ["halloween", "2027-10-29", "2027-10-31", "2027-10-28", "2027-11-1"],
    ["bonfire", "2027-11-5", "2027-11-5", "2027-11-4", "2027-11-6"],
    ["thanksgiving", "2026-11-26", "2026-11-26", "2026-11-25", "2026-11-27"],
    ["thanksgiving", "2028-11-23", "2028-11-23", "2028-11-22", "2028-11-24"],
    ["thanksgiving", "2029-11-22", "2029-11-22", "2029-11-21", "2029-11-23"],
    ["finland", "2026-12-6", "2026-12-6", "2026-12-5", "2026-12-7"],
  ]) {
    assert.equal(id(first), name, first);
    assert.equal(id(last), name, last);
    if (before) assert.equal(id(before), null, before);
    if (after) assert.equal(id(after), null, after);
  }
});

test("no two holidays share a day, 2026-2100", () => {
  for (let y = 2026; y <= 2100; y++) {
    const r = HOLIDAYS.map(h => [h.id, ...h.days(y)]).sort((a, b) => a[1] - b[1]);
    for (let i = 1; i < r.length; i++) assert.ok(r[i][1] > r[i - 1][2], y + ": " + r[i - 1][0] + " and " + r[i][0]);
  }
});
