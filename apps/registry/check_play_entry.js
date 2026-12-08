/* From the builder to Play and back, in a real browser at a phone's size.

     node apps/registry/check_play_entry.js     (part of npm test; needs dist/)

   The owner, 8.12.2026: the way between Play and the Registry was the
   largest inconsistency left from Play's prototype days - "it is confusing
   that you click and a game is in progress, and it goes to the one in
   progress", and the fleet was chosen in the builder and again in Play. And:
   Play's things in the Registry should have a colour and a mark of their own.

   This drives the built site as a player would, over http, one tab:
     - Play this fleet opens THAT fleet's set-up, with a game in progress too;
     - the game in progress is a row of its own in the builder, with Resume;
     - a saved fleet's row has its own Play;
     - Play's controls wear Play's colour and mark, not the builder's green;
     - with no fleet open the button leads to the fleets, never to a game.
   apps/play/check_entry.js checks Play's side of the same in Node. */
"use strict";
const fs = require("fs"), path = require("path");
const { launch } = require("../../tools/lib/chrome.js");
const { serve } = require("../../tools/serve.js");

const DIST = path.resolve(__dirname, "..", "..", "dist");
if (!fs.existsSync(path.join(DIST, "registry", "index.html"))) { console.error("dist/registry/index.html is missing: run npm run build"); process.exit(1); }

let pass = 0, fail = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log("  " + (ok ? "PASS" : "FAIL") + "  " + name + "  ->  " + JSON.stringify(got) + (ok ? "" : "   expected " + JSON.stringify(want)));
  ok ? pass++ : fail++;
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(tab, expr, ms) {
  const end = Date.now() + (ms || 8000);
  for (;;) {
    if (await tab.evaluate("(() => { try { return !!(" + expr + "); } catch (e) { return false; } })()")) return true;
    if (Date.now() > end) return false;
    await sleep(100);
  }
}
const BUILDER = "window.GFR && GFR.appState && GFR.appState.S && document.documentElement.classList.contains('gfr-ready')";
const PLAY = "window.GFP && GFP.appState && GFP.appState.V && document.querySelector('#app') && document.querySelector('#app').innerHTML.length > 0";
async function open(tab, url, ready) {
  const loaded = tab.once("Page.loadEventFired");
  await tab.send("Page.navigate", { url });
  await loaded;
  await until(tab, ready);
}
/* a tap on a link or a button that leaves the page */
async function follow(tab, clickExpr, ready) {
  const loaded = tab.once("Page.loadEventFired");
  await tab.evaluate(clickExpr);
  await loaded;
  await until(tab, ready);
}

/* two saved fleets, the Imperial one open */
const MAKE = `(() => {
  localStorage.clear(); sessionStorage.clear();
  const mk = (name, listRe, rows) => {
    const li = GFR.LISTS.findIndex(x => listRe.test(x.nm));
    GFR.switchList(li); GFR.appState.S.units = [];
    const L = GFR.LISTS[li];
    rows.forEach(([secRe, entRe]) => {
      const si = L.secs.findIndex(s => secRe.test(s.t)), ei = si < 0 ? -1 : L.secs[si].ents.findIndex(e => entRe.test(e.l));
      if (ei < 0) throw new Error("no row " + entRe + " on " + L.nm);
      GFR.addUnit(si, ei);
    });
    GFR.saveOpenAs(name, true);
  };
  mk("Black fleet", /^Chaos . Black Crusade$/, [[/^Cruisers$/, /^Murder/], [/^Cruisers$/, /^Murder/]]);
  mk("Club night", /Gothic Sector/, [[/^Cruisers$/, /^Lunar/], [/^Cruisers$/, /^Lunar/]]);
  GFR.render();
  return GFR.libRead().saves.map(s => s.name + "=" + s.id).join("|");
})()`;
/* the builder's Play controls as the player sees them */
const CONTROLS = `(() => {
  const a = document.getElementById("play"), bar = document.getElementById("playbar");
  const css = el => getComputedStyle(el);
  const root = css(document.documentElement);
  const rgb = v => { const d = document.createElement("i"); d.style.color = v; document.body.appendChild(d); const c = css(d).color; d.remove(); return c; };
  const seen = el => !!el && !el.hidden && el.getClientRects().length > 0;
  return {
    label: a.textContent.trim(), hash: (a.getAttribute("href").split("#")[1] || ""), mark: !!a.querySelector("svg.pmark"),
    playColour: css(a).backgroundColor === rgb(root.getPropertyValue("--play")), notAccent: css(a).backgroundColor !== rgb(root.getPropertyValue("--accent")),
    tall: Math.round(a.getBoundingClientRect().height) === Math.round(document.getElementById("printcards").getBoundingClientRect().height),
    bar: seen(bar) ? bar.textContent.replace(/\\s+/g, " ").trim() : null, barMark: seen(bar) && !!bar.querySelector("svg.pmark"),
    barHash: seen(bar) ? (bar.getAttribute("href").split("#")[1] || "") : null,
    wide: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  };
})()`;
const GAME = `(() => { const A = GFP.appState; return { screen: A.V.screen, list: A.G ? A.G.ln.replace(/ . .*$/, "") : null, name: A.G ? A.G.name || "" : null, started: A.G ? A.G.started : null, hash: location.hash }; })()`;
const STORED = `(() => { try { const g = JSON.parse(localStorage.getItem("gothic-fleet-play-v1") || "null"); return g ? (g.name || g.ln) + ":" + (g.started !== false) : null; } catch (e) { return "?"; } })()`;
const START = `(() => { GFP.rollAllLd(false); GFP.appState.U.forEach((x, i) => { if (x.R.kind === "ship" && GFP.appState.G.st[i].ld == null) GFP.setLd(i, 7); }); GFP.act("start", null); return GFP.appState.V.screen; })()`;

(async () => {
  const server = await serve(0, true);
  const URL0 = "http://127.0.0.1:" + server.address().port + "/registry/";
  const tab = await launch({ prefix: "gfr-play-", args: ["--window-size=390,844"] });
  try {
    await tab.send("Page.enable");
    await tab.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await open(tab, URL0, BUILDER);
    const saves = await tab.evaluate(MAKE);
    const idOf = name => (saves.split("|").find(x => x.indexOf(name + "=") === 0) || "").split("=")[1];

    console.log("\nNo game: Play this fleet");
    let c = await tab.evaluate(CONTROLS);
    check("the button names the fleet's game and asks for this fleet's set-up", [c.label, c.hash], ["Play this fleet", "new"]);
    check("it wears Play's colour and mark, not the builder's green, at its neighbour's height", [c.mark, c.playColour, c.notAccent, c.tall], [true, true, true, true]);
    check("with no game there is no game row", c.bar, null);
    await follow(tab, `document.getElementById("play").click()`, PLAY);
    let g = await tab.evaluate(GAME);
    check("one tap: the set-up of the fleet that was open, under its saved name", [g.screen, g.list, g.name, g.started, g.hash], ["setup", "Imperial Navy", "Club night", false, ""]);
    check("Start", await tab.evaluate(START), "roster");

    console.log("\nA game in progress: the builder shows it, and Play on another fleet is that fleet");
    await open(tab, URL0, BUILDER);
    c = await tab.evaluate(CONTROLS);
    check("the game in progress is a row of its own with Resume", [/Game in progress/.test(c.bar || ""), /Club night/.test(c.bar || ""), /turn 1/.test(c.bar || ""), /Resume/.test(c.bar || ""), c.barMark, c.barHash],
          [true, true, true, true, true, "resume"]);
    check("the fleet's button says it starts a new game", [c.label, c.hash], ["New game with this fleet", "new"]);
    check("the top of the page still fits a phone", c.wide, false);
    await tab.evaluate(`GFR.libOpen(${JSON.stringify(idOf("Black fleet"))}); GFR.render();`);
    await follow(tab, `document.getElementById("play").click()`, PLAY);
    g = await tab.evaluate(GAME);
    check("Play on the Chaos fleet opens the Chaos fleet's set-up, not the game in progress", [g.screen, g.list, g.name, g.started], ["setup", "Chaos", "Black fleet", false]);
    check("... the game in progress is still the Imperial one", await tab.evaluate(STORED), "Club night:true");
    check("... and the set-up says what Start ends", await tab.evaluate(`/Start ends the game in progress:\\s*Club night, turn 1/.test(document.querySelector("#app").textContent.replace(/\\s+/g, " "))`), true);

    console.log("\nResume, and a saved fleet's own Play");
    await open(tab, URL0, BUILDER);
    await follow(tab, `document.getElementById("playbar").click()`, PLAY);
    g = await tab.evaluate(GAME);
    check("Resume opens the game in progress, though this tab was last at a set-up", [g.screen, g.list, g.name, g.hash], ["roster", "Imperial Navy", "Club night", ""]);
    await open(tab, URL0, BUILDER);
    await tab.evaluate(`document.querySelector("#saves > summary").click()`);
    await until(tab, `document.querySelector('#savesbody [data-libplay]')`);
    const rows = await tab.evaluate(`[...document.querySelectorAll("#savesbody .sf-row")].map(r => r.querySelector(".sf-nm b").textContent + ":" + (r.querySelector("[data-libplay]") ? "play" : "-") + ":" + !!r.querySelector("[data-libplay] svg.pmark")).sort().join("|")`);
    check("every saved fleet's row has a Play of its own, with the mark", rows, "Black fleet:play:true|Club night:play:true");
    await follow(tab, `document.querySelector('#savesbody [data-libplay="${idOf("Black fleet")}"]').click()`, PLAY);
    g = await tab.evaluate(GAME);
    check("a row's Play is that saved fleet's set-up, whatever is open", [g.screen, g.list, g.name], ["setup", "Chaos", "Black fleet"]);

    console.log("\nNo fleet open");
    await open(tab, URL0, BUILDER);
    await tab.evaluate(`GFR.appState.S.units = []; GFR.render();`);
    c = await tab.evaluate(CONTROLS);
    check("the button leads to the fleets, not into the game", [c.label, c.hash], ["Play", "pick"]);
    await follow(tab, `document.getElementById("play").click()`, PLAY);
    g = await tab.evaluate(GAME);
    check("... Play shows its fleets, the game in progress on top", [g.screen, await tab.evaluate(`/Game in progress/.test(document.querySelector("#app").textContent)`)], ["load", true]);

    const errs = await tab.evaluate("window.__errs || []");
    check("no script errors on the way", errs, []);
  } catch (e) {
    console.log("  FAIL  " + String(e && e.stack || e).split("\n").slice(0, 3).join(" | ")); fail++;
  } finally {
    await tab.close();
    server.close();
  }
  console.log("\n" + (fail ? fail + " checks failed" : "all " + pass + " checks passed"));
  process.exit(fail ? 1 : 0);
})();
