/* The Berzerker Tide in a real browser: two Mark of Khorne Hades board one Lunar.

     node apps/boarding/check_tide.js        (part of npm test; needs dist/)

   User 4.11.2026: "let me roll the Berzerker Tide myself" and "per ship".
   FL p.250: "Any ships with the Mark of Khorne conducting a boarding action may
   roll D3 extra critical damage rolls". FAQ 2026, *Khorne Berserker tide*: the
   D3 comes when the boarding starts, so before the boarding dice, and counts
   whoever wins (RULINGS.md 7). In both dice modes each Hades has its own row
   with 1, 2, 3; the app's Roll is there only when the app rolls; a 2 for Hades 1
   is two automatic critical damage rolls and its own lost orders. */
"use strict";
const path = require("path");
const { launch } = require("../../tools/lib/chrome.js");
const PAGE = "file:///" + path.resolve(__dirname, "..", "..", "dist", "boarding", "index.html").replace(/\\/g, "/");
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hades = { n: "HADES CLASS HEAVY CRUISER", fid: "CHAOS", dp: 8, opts: ["khorne", "berzerkerfleet"] };
const lunar = { n: "LUNAR CLASS CRUISER", fid: "IMPERIAL NAVY", dp: 8, opts: [] };
const copy = o => JSON.parse(JSON.stringify(o));
/* f: the fleet's place in the app's list, 5 Chaos and 0 the Imperial Navy */
const side = ships => ({ f: ships[0].fid === "CHAOS" ? 5 : 0, ships: ships.map(copy), blast: 0, orders: 0, other: 0, otherValue: 0 });
const state = (dice, att, def, round) => ({ v: 1, dice, round: round || 1, att: side(att), def: side(def) });
let pass = 0, fail = 0;
const check = (n, ok, got) => { console.log((ok ? "PASS " : "FAIL ") + n + (ok ? "" : "  -> " + JSON.stringify(got))); ok ? pass++ : fail++; };

(async () => {
  const cd = await launch({ prefix: "ba-tide-", args: ["--window-size=1100,1400", "--hide-scrollbars"] });
  await cd.send("Page.enable");
  const js = async code => JSON.parse(await cd.evaluate(`JSON.stringify((() => { ${code} })())`) || "null");
  const go = async () => { const l = cd.once("Page.loadEventFired"); await cd.send("Page.navigate", { url: PAGE }); await l; await sleep(400); };
  const open = async st => {
    await cd.evaluate(`localStorage.setItem("bfg-boarding-v1", ${JSON.stringify(JSON.stringify(st))}); 1`);
    await go();
    await js(`window.__errs = []; addEventListener("error", e => __errs.push(String(e.message))); return 1;`);
  };
  const click = async sel => { await js(`document.querySelector(${JSON.stringify(sel)}).click(); return 1;`); await sleep(150); };
  await go();   /* the page's own localStorage */
  /* the boarding dice: att and def are the numbers wanted. By hand they are
     tapped on the board, before the sheet opens; the app's are set for its roll */
  const start = async (st, att, def) => {
    if (st.dice === "digital") { await click('[data-a="roll"]'); return; }
    await js(`for (let n = 0; n < 20; n++) { const want = { att: "${att}", def: "${def}" };
      const b = [...document.querySelectorAll('[data-die="att"],[data-die="def"]')].filter(x => x.dataset.v === want[x.dataset.die] &&
        !document.querySelector('[data-die="' + x.dataset.die + '"][data-idx="' + x.dataset.idx + '"].sel'))[0];
      if (!b) break; b.click(); } return 1;`);
    await sleep(200);
  };
  const roll = async (att, def) => {
    await js(`const q = [${(att - 0.5) / 6}, ${(def - 0.5) / 6}]; let k = 0; window.__rnd = window.__rnd || Math.random; Math.random = () => k < 2 ? q[k++] : window.__rnd(); return 1;`);
    await click('[data-r="tidego"]');
  };
  const tides = () => js(`return [...document.querySelectorAll('[data-r="tide"]')].map(b => b.dataset.c + "=" + b.dataset.v + (b.classList.contains("sel") ? "*" : ""));`);
  const auto = () => js(`const st = [...document.querySelectorAll(".step")].find(s => /Berzerker Tide<\\/b>: automatic critical damage rolls/.test(s.innerHTML));
    return st ? { hits: (st.innerText.match(/CRITICAL HIT/g) || []).length, rolled: /rolled/.test(st.innerText), rows: [...st.querySelectorAll(".q")].map(q => q.innerText).filter(t => /→/.test(t)) } : null;`);
  const sheet = () => js(`const b = document.getElementById("resultBox"); return { open: !document.getElementById("resultSheet").hidden, text: b.innerText, score: !!b.querySelector(".scoreRow"), errs: window.__errs };`);

  for (const dice of ["digital", "physical"]) {
    const st = state(dice, [hades, hades], [lunar]);
    await open(st); await start(st, 6, 1);
    const t0 = await tides(), s0 = await sheet();
    check(dice + ": before the result, a Tide row for each Hades with its own 1 2 3", s0.open && !s0.score && ["att:0", "att:1"].every(k => [1, 2, 3].every(n => t0.includes(k + "=" + n))), [t0, s0]);
    check(dice + ": the app's Roll only when the app rolls", t0.includes("att:0=0") === (dice === "digital"), t0);
    await click('[data-r="tide"][data-c="att:0"][data-v="3"]');
    await click('[data-r="tide"][data-c="att:0"][data-v="2"]');
    const t1 = await tides();
    check(dice + ": the player's own D3 can be changed: 3, then 2", t1.includes("att:0=2*") && !t1.includes("att:0=3*"), t1);
    await click('[data-r="tide"][data-c="att:1"][data-v="1"]');
    await click('[data-r="tide"][data-c="att:1"][data-v="1"]');
    const t2 = await tides();
    check(dice + ": ... and taken back with a second tap", !t2.some(x => /^att:1=\d\*/.test(x)), t2);
    await roll(6, 1);
    const a = await auto(), s = await sheet();
    check(dice + ": two extra critical hits with no roll to cause them, under their own head", !!a && a.hits === 2 && !a.rolled, a);
    check(dice + ": Hades 1 takes no special orders, Hades 2 is not named, and the D3 is not asked again",
      /Hades 1, D3: 2 automatic critical damage rolls\. It takes no special orders/i.test(s.text) && !/Hades 2, D3/i.test(s.text) && !(await tides()).length, s.text);
    check(dice + ": no page error", !s.errs.length, s.errs);
  }
  /* the app's D3 */
  { const st = state("digital", [hades], [lunar]);
    await open(st); await start(st);
    await click('[data-r="tide"][data-c="att:0"][data-v="0"]');
    const s = await sheet(), t = await tides(), n = +(/D3: ([123])/.exec(s.text) || [])[1];
    check("digital: Roll: the app rolls the D3 and it stands", n >= 1 && n <= 3 && !t.length, [s.text, t]);
    await roll(6, 1);
    const a = await auto();
    /* a table result can add a roll, so at least n */
    check("digital: ... and that many extra critical hits follow", !!a && a.hits === n, [n, a]); }
  /* whoever wins: the Tide side loses; a draw */
  for (const [what, def] of [["the boarder loses", lunarWins()], ["a draw", lunarDraws()]]) {
    for (const dice of ["digital", "physical"]) {
      const st = state(dice, [hades], [lunar]); st.def.other = def.other;
      await open(st); await start(st, 1, def.die);
      await click('[data-r="tide"][data-c="att:0"][data-v="2"]');
      await roll(1, def.die);
      const a = await auto(), s = await sheet();
      check(dice + ", " + what + ": the two extra critical hits still count", !!a && a.hits === 2 && /Grapple/i.test(s.text) === (what === "a draw") && !s.errs.length, [a, s]);
      if (what !== "a draw" || dice !== "digital") continue;
      /* the app has rolled the tables; a follow-up roll can be left, never here by hand */
      await click('[data-r="apply"]');
      const r = await js(`const s = JSON.parse(localStorage.getItem("bfg-boarding-v1")); return { round: s.round, title: document.getElementById("title").textContent, open: !document.getElementById("resultSheet").hidden, both: s.att.ships[0].dp > 0 && s.def.ships[0].dp > 0, errs: window.__errs };`);
      if (!r.open) check("digital, a draw: applied, and the grapple goes on to round 2 while both live", (r.both ? r.round === 2 && /round 2/.test(r.title) : r.round === 1) && !r.errs.length, r);
    }
  }
  /* a later round of a grapple: the boarding has started already */
  { const st = state("digital", [hades], [lunar], 2);
    await open(st); await start(st);
    const s = await sheet();
    check("round 2 of a grapple: the Tide is not offered", s.open && s.score && !(await tides()).length && !s.errs.length, s); }
  /* no Tide taken: the boarding goes on as it is */
  { const st = state("digital", [hades], [lunar]);
    await open(st); await start(st); await roll(6, 1);
    const s = await sheet();
    check("no Tide taken: the result without extra rolls", s.score && !(await auto()) && !/no special orders/.test(s.text) && !s.errs.length, s); }
  /* several enemy ships (RULINGS.md 7 and 16): the boarder picks the ship for each extra roll */
  for (const dice of ["digital", "physical"]) {
    const st = state(dice, [hades], [lunar, lunar]);
    await open(st); await start(st, 6, 1);
    await click('[data-r="tide"][data-c="att:0"][data-v="2"]');
    await roll(6, 1);
    const p = await js(`return { btns: [...document.querySelectorAll('[data-r="tidetgt"]')].map(b => b.dataset.c + ">" + b.dataset.v + ":" + b.innerText.trim()), apply: document.querySelector('[data-r="apply"]').disabled };`);
    check(dice + ": two Lunars: each of the two extra rolls asks for its ship, Lunar 1 or Lunar 2, and Apply waits",
      p.btns.length === 4 && p.btns.filter(x => /:.* 2$/.test(x)).length === 2 && p.apply, p);
    /* both rolls on the second Lunar */
    for (const cid of [...new Set(p.btns.map(x => x.split(">")[0]))]) {
      await click(`[data-r="tidetgt"][data-c="${cid}"][data-v="1"]`);
      if (dice === "physical") await js(`const b = document.querySelector('[data-r="crittbl"][data-c="${cid}"]'); if (b) b.click(); return 1;`);
    }
    const a = await auto(), s = await sheet();
    check(dice + ": ... both picked for the second Lunar, the choice gone once its table is rolled",
      !!a && a.rows.length === 2 && !(await js(`return document.querySelectorAll('[data-r="tidetgt"]').length;`)) && !s.errs.length, [a, s.errs]);
  }
  /* the boarding side only (RULINGS.md 7): a Lunar boards a Mark of Khorne Hades */
  { const st = state("digital", [lunar], [hades]);
    await open(st); await start(st);
    const s = await sheet();
    check("a defending Hades is not offered the Berzerker Tide", s.score && !(await tides()).length && !s.errs.length, s); }
  console.log(pass + " passed, " + fail + " failed");
  cd.close(); process.exit(fail ? 1 : 0);
})();
/* The defender's extra modifier that turns the boarder's 1 into a loss or a draw.
   Hades on a 1: +1 Chaos and +2 or more for the doubled boarding value. */
function lunarWins() { return { other: 9, die: 6 }; }
function lunarDraws() { return { other: 0, die: 3 }; }
