/* The in-page help against the pages it describes (packages/ui/help.js).

   A guide rots the day a button is renamed. So every step of every help
   topic names its control by a selector and quotes its label, and this check
   opens the built pages in headless Chrome as a phone shows them (390 x 800,
   a touch pointer) and does what the help says, the way a player would:

     - follows "Play a game" from the builder to the first card in Play by
       tapping the control the ring is on, at every step, and nothing else
     - walks every other topic of every page the same way (WALKS below): the
       Registry, Play, Boarding Actions, Battlezone Generator, Scenario Library,
       Meta Almanac
     - fails when a step's control is not on the page, when the control says
       something else than the help quotes, when the ring is not on it, or
       when a tap at the ring would land on something else
     - fails when help opens by itself, moves the screen when the player did
       not ask, or does not fit a phone screen
     - in "What is on a card": every part of a card that can be tapped or has
       words of its own has an entry, a tap there names the right part, and
       no tap changes the game
     - a page number in a help text is one the page itself prints

   A step that is done in more than one place or state (step 1: the
   builder's Play button, the same button with a game in progress, Play's own
   list of fleets) is stood at in each of them.

   node tools/check_help.js [--verbose] [--part play|pages]   (npm run build first)
   play: the Registry and Play, one game from start to end; pages: the others.
   They share nothing, so tools/test.js runs them side by side. */
"use strict";
const fs = require("fs"), path = require("path");
const { launch } = require("./lib/chrome.js");
const { serve } = require("./serve.js");

const VERBOSE = process.argv.includes("--verbose");
const PART = process.argv.includes("--part") ? process.argv[process.argv.indexOf("--part") + 1] : "all";
if (!["all", "play", "pages"].includes(PART)) { console.error("--part is play or pages"); process.exit(2); }
const inPart = app => PART === "all" || (app === "registry" || app === "play") === (PART === "play");
const sleep = ms => new Promise(r => setTimeout(r, ms));
const W = 390, H = 800;
const REGISTRY = "/registry/", PLAY = "/registry/play/Gothic%20Fleet%20Play.html";
const BOARDING = "/boarding/", TERRAIN = "/terrain/", SCENARIOS = "/scenarios/", ALMANAC = "/almanac/";

let pass = 0, fail = 0;
const check = (name, ok, got) => {
  if (!ok || VERBOSE) console.log("  " + (ok ? "PASS" : "FAIL") + "  " + name + (ok || got === undefined ? "" : "  ->  " + (typeof got === "string" ? got : JSON.stringify(got))));
  ok ? pass++ : fail++;
  return ok;
};

/* How each step of a topic is left: "tap" when the player's own tap on the
   ringed control finishes it and the strip moves on, "next" when the control
   stays (a card's Hit button) and the player taps Next. */
const LEAVE = { "play-game": ["tap", "tap", "tap", "next", "tap", "tap"] };

/* Every topic but "Play a game" (which has its own walk below), walked on
   its page as a phone shows it. q: what the player taps to get to help.
   leave: how each step is left -
     "tap"    the player's tap on the ringed control finishes the step and the
              strip moves on by itself
     "press"  the control is tapped and stays, so the player taps Next
     "look"   the control is found and ringed but not tapped here (a native
              picker, the print dialog, the network), then Next
   pre / post: the part of a step that is the player's own and is not the
   ringed tap (picking a fleet in the sheet the tap opened), done by script.
   reset: storage cleared before the page is loaded for the walk.
   own: steps whose tap makes the page itself move its content. */
const IN_PLAY = [".top .tool[data-act=menu]", ".menu [data-help-open=list]"];
const PLAY_RESET = `localStorage.removeItem("gothic-fleet-play-track"); 1`;
const PLAY_BEFORE = `(async () => { if (GFP.appState.V.compact) { __t.click(".top [data-act=view]"); await new Promise(r => setTimeout(r, 200)); } return GFP.appState.V.screen; })()`;
/* a critical hit on a card, its table closed again: End phase has something to repair */
const A_CRIT = `(async () => { const s = ms => new Promise(r => setTimeout(r, ms));
  let p = document.querySelector("section.row .pop");
  if (!p) { __t.click(".row .r4 .crit"); await s(250); p = document.querySelector("section.row .pop"); }
  const plus = p && p.querySelector(".plus"); if (plus) { plus.click(); await s(250); }
  p = document.querySelector("section.row .pop");
  if (p) { p.closest("section.row").querySelector(".r4 .crit").click(); await s(250); }
  return !document.querySelector(".bottom .endbtn").disabled; })()`;
const WALKS = [
  { app: "registry", url: REGISTRY, q: ["#helpbtn"], topic: "build-fleet", leave: ["look", "look", "press", "look", "look", "look"] },
  { app: "registry", url: REGISTRY, q: ["#helpbtn"], topic: "legality", leave: ["look", "look", "press", "look"] },
  { app: "registry", url: REGISTRY, q: ["#helpbtn"], topic: "save", leave: ["tap", "press", "tap", "look"] },
  { app: "registry", url: REGISTRY, q: ["#helpbtn"], topic: "print", leave: ["tap", "look", "press", "look", "look"] },
  { app: "registry", url: REGISTRY, q: ["#helpbtn"], topic: "send", leave: ["tap", "tap", "look", "look", "look"] },
  { app: "play", url: PLAY + "#resume", q: IN_PLAY, topic: "end-turn", reset: PLAY_RESET, before: PLAY_BEFORE, pre: { 1: A_CRIT }, leave: ["press", "tap", "look", "tap", "look", "look"],
    /* closing the End Phase is Play's own redraw, and it moves the cards a little (18 px, with or without help) */
    own: [3] },
  { app: "play", url: PLAY + "#resume", q: IN_PLAY, topic: "track", leave: ["tap", "look", "press", "look"] },
  { app: "play", url: PLAY + "#resume", q: IN_PLAY, topic: "opponent", leave: ["tap", "tap", "look", "look"] },
  { app: "play", url: PLAY + "#resume", q: IN_PLAY, topic: "score", pre: { 2: `__t.click(".vpbox .x")` }, leave: ["tap", "look", "tap", "look"] },
  /* The dice are fixed, every one a 4, so that a side wins. With real dice
     about one roll in eleven is a Grapple, whose sheet offers Undo and Next End
     Phase: the last step's Apply damage and Close were then not found, and the
     check failed on a page nobody had changed (CI, 31.12.2026). */
  { app: "boarding", url: BOARDING, q: ["#helpbtn"], topic: "resolve", reset: `localStorage.removeItem("bfg-boarding-v1"); 1`, before: `(() => { Math.random = () => 0.5; return __t.click("#diceSheet [data-dice=digital]"); })()`,
    post: { 0: `(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); __t.click('#sheetBody [data-pick="0"]'); await s(350); if (!document.querySelector("#sheet:not([hidden])")) { __t.click("#sideAtt .shipName.empty"); await s(350); } return __t.click("#sheetBody .chip"); })()`,
      1: `(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); __t.click('#sheetBody [data-pick="5"]'); await s(350); if (!document.querySelector("#sheet:not([hidden])")) { __t.click("#sideDef .shipName.empty"); await s(350); } return __t.click("#sheetBody .chip"); })()` },
    leave: ["tap", "tap", "press", "tap", "look"] },
  { app: "boarding", url: BOARDING, q: ["#helpbtn"], topic: "change", leave: ["look", "look", "look", "look", "look", "look"] },
  /* Roll the table takes a seed at random, and a table may have no piece with
     a "?" of its own: after the press the walk types in the seed the page
     starts with, whose table has them */
  { app: "terrain", url: TERRAIN, q: ["#helpbtn"], topic: "roll", leave: ["look", "look", "press", "look", "look", "look"],
    post: { 2: `(() => { const s = document.getElementById("seed"); s.value = "27104"; s.dispatchEvent(new Event("change", { bubbles: true })); return document.querySelectorAll("#manifest .qm").length; })()` } },
  { app: "scenarios", url: SCENARIOS, q: ["#helpbtn"], topic: "find", leave: ["press", "look", "press", "press", "look", "tap"] },
  { app: "scenarios", url: SCENARIOS + "#/s/cruiser-clash/setup", q: ["#helpbtn"], topic: "play", leave: ["press", "press", "press", "look", "look"] },
  { app: "almanac", url: ALMANAC, q: ["#helpbtn"], topic: "read", leave: ["press", "press", "press", "press", "press", "press"] },
];
/* what the "?" of each page lists, in order */
const LISTS = [
  { app: "registry", url: REGISTRY, q: ["#helpbtn"], topics: ["build-fleet", "legality", "save", "print", "send", "play-game"], rows: 6 },
  { app: "play", url: PLAY + "#resume", q: IN_PLAY, topics: ["play-game", "end-turn", "track", "opponent", "score"], rows: 6 },
  { app: "boarding", url: BOARDING, q: ["#helpbtn"], topics: ["resolve", "change"], rows: 3 },
  { app: "terrain", url: TERRAIN, q: ["#helpbtn"], topics: ["roll"], rows: 0 },
  { app: "scenarios", url: SCENARIOS, q: ["#helpbtn"], topics: ["find", "play"], rows: 2 },
  { app: "almanac", url: ALMANAC, q: ["#helpbtn"], topics: ["read"], rows: 0 },
];

/* Parts of a card the test fleet cannot show, each with why. A part that is
   listed here and does turn up fails the check: the list is stale. */
const NOT_SHOWN = {
  "help": "the game's bar has room for its ? from 600 px up; a phone opens help from the Menu (checked in the walk)",
  "sides": "needs an opponent's fleet over a shared room code",
  "pager": "the grid of a wide screen; this check is a phone",
  "ordnance-line": "no Imperial Navy ship of the test fleet has a weapon that fires only to the rear",
  "upgrades": "the test fleet buys no refit and rolls none",
};

/* In the page, before its own scripts. */
function pageKit() {
  const vis = el => !!el && el.isConnected && (!el.checkVisibility || el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0;
  const first = sel => [...document.querySelectorAll(sel)].find(vis) || null;
  const rect = el => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
  const say = el => { if (!el) return ""; let s = el.tagName.toLowerCase(); if (el.id) s += "#" + el.id; const c = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).join("."); return c ? s + "." + c : s; };
  const page = () => window.GFP || window.GFR || window.BoardingApp || window.BZG || window.SL || window.ALMHELP;
  window.__t = {
    help: () => page().HELP,
    ready: () => document.readyState === "complete" && !!page() && !!page().HELP,
    app: () => page().HELP.config.app,
    first, vis,
    /* the page's own control, pressed by script (a part of a step that is not the ringed tap) */
    click(sel) { const el = [...document.querySelectorAll(sel)].find(e => vis(e) && !e.disabled); if (el) el.click(); return !!el; },
    /* every text the help of this page can show */
    texts() {
      const c = page().HELP.config, ex = c.explain;
      return { app: c.app, parts: ex ? ex.parts.map(p => p.title + ". " + p.text) : [], fixed: ex ? [ex.intro, ex.other, ex.lead, ex.later] : [],
        steps: c.topics.flatMap(t => [t.title, t.lead].concat(t.steps.flatMap(s => [s.text].concat([].concat(s.or || []).map(o => o.text))))).concat((c.more || []).flatMap(m => [m.title, m.lead])) };
    },
    /* where a tap on the selector's first drawn match goes, and what is there */
    point(sel, center) {
      const el = first(sel);
      if (!el) return null;
      if (center) el.scrollIntoView({ block: "center" });
      const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      const top = x >= 0 && y >= 0 && x < innerWidth && y < innerHeight ? document.elementFromPoint(x, y) : null;
      return { x, y, onScreen: !!top, hit: !!top && (el === top || el.contains(top) || (el.disabled && top.contains(el))), inHelp: !!top && !!top.closest("#bfghelp"), top: say(top), rect: rect(el) };
    },
    ring() { const r = document.querySelector("#bfghelp .bfgh-ring"); return r && !r.hidden ? rect(r) : null; },
    strip() { const s = document.querySelector("#bfghelp .bfgh-strip"); return s && !s.hidden ? Object.assign(rect(s), { text: s.querySelector(".bfgh-st").textContent.replace(/\s+/g, " ").trim(), find: vis(s.querySelector("[data-h=find]")) }) : null; },
    panel() {
      const p = document.querySelector("#bfghelp .bfgh-panel");
      if (!p || p.hidden) return null;
      const b = p.querySelector(".bfgh-bd");
      return Object.assign(rect(p), { title: p.querySelector("h2").textContent.trim(), over: b.scrollHeight - b.clientHeight, show: [...p.querySelectorAll("[data-h=show]")].map(x => +x.getAttribute("data-step")),
        topics: [...p.querySelectorAll("[data-h=topic]")].map(x => x.getAttribute("data-id")), rows: p.querySelectorAll(".bfgh-topic").length, steps: p.querySelectorAll(".bfgh-steps li:not(.bfgh-div)").length,
        here: [...p.querySelectorAll(".bfgh-steps li.here")].length, text: b.textContent.replace(/\s+/g, " ").trim() });
    },
    up: () => !!document.querySelector("#bfghelp .bfgh-panel:not([hidden]), #bfghelp .bfgh-strip:not([hidden]), #bfghelp .bfgh-ring:not([hidden])"),
    /* everything a tap could have changed */
    snap() {
      const V = window.GFP ? window.GFP.appState.V : null;
      return JSON.stringify([Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]), location.href,
        V ? [V.screen, V.sheet, V.menu, V.pop] : null, document.querySelectorAll(".pop, .sheet, .menu, details[open]").length]);
    },
  };
}

(async () => {
  const dist = path.resolve(__dirname, "..", "dist");
  if (!fs.existsSync(path.join(dist, "registry", "index.html"))) { console.error("dist/registry/index.html is missing: run npm run build"); process.exit(1); }
  const server = await serve(0, true);
  const base = "http://127.0.0.1:" + server.address().port;
  const c = await launch({ prefix: "bfgtools-help-", args: ["--hide-scrollbars"] });
  const E = expr => c.evaluate(expr);
  const J = async expr => JSON.parse(await c.evaluate(`Promise.resolve(${expr}).then(v => JSON.stringify(v))`) || "null");
  /* the page is there and answers (a tap may have gone to another page) */
  const ready = async () => {
    for (let k = 0; k < 80; k++) {
      try { if (await E("!!window.__t && __t.ready()")) return true; } catch (e) { /* between two pages */ }
      await sleep(150);
    }
    throw new Error("the page did not come up");
  };
  const tapAt = async p => {
    await c.send("Input.dispatchMouseEvent", { type: "mousePressed", x: p.x, y: p.y, button: "left", clickCount: 1 });
    await c.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: p.x, y: p.y, button: "left", clickCount: 1 });
    await sleep(450);
    await ready();
    await sleep(150);
  };
  /* a tap as a finger makes it: at the middle of the control, on whatever is
     on top there. center: the player scrolled it to the middle first. */
  const tap = async (sel, name, center) => {
    const p = await J(`__t.point(${JSON.stringify(sel)}, ${!!center})`);
    if (!check(name + ": " + sel + " is on the page and a tap reaches it", !!p && p.hit, p)) return false;
    await tapAt(p);
    return true;
  };
  const look = () => J("__t.help().look()");
  const inside = (ring, r) => !!ring && ring.l <= r.l + 1 && ring.t <= r.t + 1 && ring.r >= r.r - 1 && ring.b >= r.b - 1 && ring.r - ring.l <= r.r - r.l + 14 && ring.b - ring.t <= r.b - r.t + 14;
  const apart = (a, b) => a.r <= b.l || a.l >= b.r || a.b <= b.t || a.t >= b.b;

  /* every step's every control, over all the page states the walk passes */
  const ctls = new Map();
  const texts = {};
  const audit = async at => {
    const a = await J("__t.help().audit()");
    for (const s of a.steps) {
      const title = `"${s.title}" step ${s.k + 1}${s.v ? " (" + s.place + ")" : ""}`;
      for (const m of s.text.match(/\{\d\}/g) || []) { const k = +m[1]; if (!(s.ctl[k] && s.ctl[k].label)) check(`${title}: the text's ${m} has a control with a label`, false, s.text); }
      if (!s.untilOk) check(`${title}: its "until" is a selector`, false, s.until);
      s.ctl.forEach((x, ci) => {
        const key = [s.topic, s.k, s.v, ci].join("/");
        const e = ctls.get(key) || { title, sel: x.sel, label: x.label, at: s.at, found: [], wrong: [], selOk: x.selOk };
        if (x.found) { e.found.push(at); if (!x.says && !e.wrong.some(w => w.got === x.got)) e.wrong.push({ at, got: x.got }); }
        ctls.set(key, e);
      });
    }
    if (VERBOSE) console.log(`    audit at ${at}: ${a.app}/${a.where}, ${a.steps.filter(s => s.here).length} steps for this state`);
    return a;
  };

  try {
    await c.send("Page.enable");
    await c.send("Network.enable");
    await c.send("Network.setBlockedURLs", { urls: ["*cloudflareinsights.com*"] });
    await c.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 2, mobile: true });
    await c.send("Emulation.setTouchEmulationEnabled", { enabled: true });
    await c.send("Page.addScriptToEvaluateOnNewDocument", { source: `(${pageKit})()` });

    /* the "?" (or the way to it), and the topic's row when it opens the list */
    const openTopic = async (q, id, name) => {
      for (const sel of q) await tap(sel, "the way to help " + name);
      let pn = await J("__t.panel()");
      if (pn && pn.title === "Help") { await tap(`#bfghelp [data-h=topic][data-id="${id}"]`, `the row of "${id}" ${name}`); pn = await J("__t.panel()"); }
      return pn;
    };
    /* The strip stands at a step: its control is on the page and says what
       the help quotes, the ring is on it, the strip is clear of it and a tap
       at the ring reaches it. Returns where to tap, or null. */
    const stand = async (st, name) => {
      const c0 = st.ctl[0];
      check(`${name}: its control ${c0.sel} is on the page`, c0.found, c0);
      for (const x of st.ctl) if (x.label != null && x.found) check(`${name}: ${x.sel} says what the help quotes (${JSON.stringify(x.label)})`, x.says, { help: x.label, page: x.got });
      let pt = await J(`__t.point(${JSON.stringify(c0.sel)})`), strip = await J("__t.strip()");
      if (!pt) return null;
      if (!pt.hit || (!!strip && !apart(strip, pt.rect))) {
        /* off the screen, under a bar or under the strip: the strip offers Find it */
        check(`${name}: the control is out of reach, so the strip offers Find it`, !!strip && strip.find, { strip, pt });
        await tap("#bfghelp [data-h=find]", "Find it");
        pt = await J(`__t.point(${JSON.stringify(c0.sel)})`); strip = await J("__t.strip()");
      } else check(`${name}: no Find it while the control is in reach`, !!strip && !strip.find, strip);
      const ring = await J("__t.ring()");
      check(`${name}: the ring is on the control`, inside(ring, pt.rect), { ring, control: pt.rect });
      check(`${name}: the strip stands clear of the control`, !!strip && apart(strip, pt.rect), { strip, control: pt.rect });
      if (!check(`${name}: a tap at the ring reaches the control`, pt.hit, pt)) return null;

      return pt;
    };

    /* Play a game from the builder to the first card, and what is on a card.
       The walks of the Registry and Play go on from the fleet and the game it leaves. */
    if (inPart("registry")) {
      /* ------------------------------------------------------- the builder --- */
      console.log("the builder");
      await c.send("Page.navigate", { url: base + REGISTRY });
      await ready(); await sleep(600);
      check("help does not open by itself", !(await E("__t.up()")) && (await look()).mode === null, await look());
      await audit("the builder, no fleet");
      let p = await openTopic(["#helpbtn"], "play-game", "in the builder");
      check("? opens the list, and the row of Play a game opens the topic", !!p && p.title === "Play a game", p);
      check("with no fleet the first step is not offered as Show me, and says when", !!p && p.show.length === 0 && /Once the fleet has a ship/.test(p.text), p && { show: p.show, text: p.text.slice(0, 160) });
      check("the panel fits the phone screen (nothing to scroll)", !!p && p.over <= 1 && p.t >= 0 && p.b <= H + 1, p && { over: p.over, top: p.t, bottom: p.b });
      await tap("#bfghelp .bfgh-panel .bfgh-x", "the panel's close");
      check("the close button closes it", !(await E("__t.up()")));

      /* a fleet with a ship of every kind a card differs by (set up, not walked) */
      await E(`(() => { const G = GFR, S = G.appState.S; S.units = [];
        for (const [s, e] of [[1, 0], [1, 3], [2, 0], [4, 0], [4, 4], [4, 4], [4, 5], [5, 1], [5, 2], [14, 14], [14, 3], [14, 5]]) G.addUnit(s, e);
        G.render(); return 1; })()`);
      await sleep(500);
      await audit("the builder, a fleet");
      p = await openTopic(["#helpbtn"], "play-game", "in the builder");
      check("with a fleet the first step is here, with Show me", !!p && p.show[0] === 0 && p.here >= 1, p && { show: p.show, here: p.here });
      check("the panel fits the phone screen with a fleet open", !!p && p.over <= 1 && p.b <= H + 1, p && { over: p.over, bottom: p.b });
      await tap('#bfghelp [data-h=show][data-step="0"]', "Show me");

      /* --------------------------------------------- following the ring --- */
      console.log("following Play a game");
      const seen = [], ways = [];
      let interlude = false, second = false, squadron = false, endMode = null;
      for (let guard = 0; guard < 14; guard++) {
        const L = await look();
        endMode = L.mode;
        if (L.mode !== "follow") break;
        const app = await E("__t.app()");
        /* at the set-up: the two Lunars made a squadron (set up, not walked) */
        if (app === "play" && L.where === "setup" && !squadron) {
          squadron = true;
          for (const n of [0, 1]) await E(`(() => { const r = [...document.querySelectorAll(".setrow")].filter(r => /Lunar/.test((r.querySelector("input.nm") || {}).placeholder || ""))[${n}]; const b = r && r.querySelector(".sqb"); if (b) b.click(); return !!b; })()`);
          await sleep(200);
        }
        const a = await audit(`${app}/${L.where}, step ${L.step + 1}`);
        const st = a.steps.find(s => s.topic === L.topic && s.k === L.step && s.here);
        const name = `step ${L.step + 1} (${app}/${L.where})`;
        if (!check(`${name}: the strip stands at a step for this page`, !!st, L)) break;
        if (seen[seen.length - 1] !== L.step) seen.push(L.step);

        /* Play, the first time: the strip came along from the builder. A new
           tab has none; ? closes the strip and ? again opens the topic here. */
        if (app === "play" && !interlude) {
          interlude = true;
          check("the strip came along to the play page and moved nothing", !!(await J("__t.strip()")) && (await E("scrollY")) === 0, await J("__t.strip()"));
          second = true;
          await tap(".top [data-help-open]", "the ? of the play page");
          check("? while help is up closes it", !(await E("__t.up()")) && (await E("sessionStorage.getItem('bfg-help-follow')")) === null);
          await tap(".top [data-help-open]", "the ? of the play page");
          p = await J("__t.panel()");
          check("? opens Play a game before a game", !!p && p.title === "Play a game" && p.show.includes(L.step), p && { title: p.title, show: p.show });
          check("the panel fits the phone screen on the play page", !!p && p.over <= 1 && p.b <= H + 1, p && { over: p.over, bottom: p.b });
          await tap(`#bfghelp [data-h=show][data-step="${L.step}"]`, "Show me");
          check("Show me brings the strip back at the same step", (await look()).step === L.step && (await look()).mode === "follow", await look());
        }

        const pt = await stand(st, name);
        if (!pt) break;

        const y0 = await E("scrollY"), url0 = await E("location.pathname");
        await tapAt(pt);
        const L2 = await look(), samePage = (await E("location.pathname")) === url0;
        if (samePage && L2.mode === "follow" && L2.step === L.step) {
          ways[L.step] = "next";
          await tap("#bfghelp [data-h=next]", "Next");
          check(`${name}: Next goes one step on`, (await look()).step === L.step + 1, await look());
        } else {
          ways[L.step] = "tap";
          /* (a new screen of the page starts at its top: that is the page's) */
          if (samePage && L2.mode === "follow" && L2.where === L.where) check(`${name}: the strip moved on and the screen did not`, (await E("scrollY")) === y0, { before: y0, after: await E("scrollY") });
        }
      }
      const want = LEAVE["play-game"];
      check("the walk passed every step of Play a game, in order", JSON.stringify(seen) === JSON.stringify(want.map((w, k) => k)), seen);
      check("each step was left the way its text says", JSON.stringify(ways) === JSON.stringify(want), { got: ways, want });
      check("the play page was reached", second);
      check("the last step's tap opens What is on a card", endMode === "explain", endMode);
      const inGame = check("the play page is in a game", (await E("__t.app()")) === "play" && (await look()).where === "roster", await look());
      if (!(inGame && endMode === "explain")) {
        /* the card is checked all the same, from a game set up by script */
        console.log("  (the walk did not end on a card: the checks below start from a game set up by script)");
        await E("__t.help().close(); 1");
        await c.send("Page.navigate", { url: base + PLAY });
        await sleep(700); await ready(); await sleep(400);
        await E(`(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), V = GFP.appState.V;
          const click = async sel => { const b = [...document.querySelectorAll(sel)].find(e => e.checkVisibility() && !e.disabled); if (b) { b.click(); await sleep(200); } };
          GFP.HELP.close();
          if (V.screen === "load") await click(".pickc .frow:not([disabled])");
          if (V.screen === "setup") { await click("[data-act=rollld]"); await click(".main [data-act=start]"); }
          GFP.HELP.open("explain"); await sleep(200); return V.screen; })()`);
      }

      /* ----------------------------------------------- what is on a card --- */
      console.log("What is on a card");
      check("the menu stepped aside for help", !(await E("!!__t.first('.menu')")));
      let strip = await J("__t.strip()");
      check("the strip says what to do", !!strip && /Tap any part/.test(strip.text), strip);
      /* a tap on each of these, scrolled to the middle of the screen as a
         player would have it: the part it must name */
      const readTaps = async list => {
        const before = await E("__t.snap()");
        for (const [sel, id] of list) {
          const fixed = /^\.(top|bottom) /.test(sel);
          const pt = await J(`__t.point(${JSON.stringify(sel)}, ${!fixed})`);
          if (!check(`a tap reaches ${sel}`, !!pt && pt.hit, pt)) continue;
          await tapAt(pt);
          const L = await look(), ring = await J("__t.ring()"), now = await J(`__t.point(${JSON.stringify(sel)})`), s = await J("__t.strip()");
          check(`a tap on ${sel} is read as "${id}"`, L.mode === "explain" && L.part === id, L);
          check(`${sel}: the ring is on the tapped part`, !!ring && !!now && ring.l <= now.rect.l + 1 && ring.t <= now.rect.t + 1 && ring.r >= now.rect.r - 1 && ring.b >= now.rect.b - 1, { ring, part: now && now.rect });
          check(`${sel}: the strip stands clear of the tapped part, and the part did not move`, !!s && !!now && apart(s, now.rect) && Math.abs(now.y - pt.y) < 1, { strip: s, part: now && now.rect, was: pt.y });
          check(`${sel}: the tap changed nothing`, (await E("__t.snap()")) === before);
        }
      };
      await readTaps([[".row .r4 .hit", "hit"], [".row .r4 .crit", "crit"], [".row .name", "name"], [".row .ldt", "ld"], [".row .hp .hits b", "hit-box"],
        [".row .spec .mv", "move"], [".row .wx", "weapon"], [".top [data-act=undo]", "undo"], [".top [data-act=menu]", "menu"], [".top a.tool", "builder"], [".bottom .turnbtn", "new-turn"],
        /* grey in a new game: a button that takes no tap is still explained */
        [".bottom .endbtn[disabled]", "end-phase"]]);
      /* a place on the screen that is no part of anything, when there is one */
      const gap = await J(`(() => { for (let y = 80; y < innerHeight - 200; y += 6) for (const x of [2, innerWidth - 3, innerWidth / 2]) { const t = document.elementFromPoint(x, y); if (t && !t.closest("section.row, .top, .bottom, #bfghelp")) return { x, y }; } return null; })()`);
      if (gap) await tapAt(gap);
      const gapL = await look();
      if (gap && gapL.part === "") { strip = await J("__t.strip()"); check("a tap beside the cards says so", !!strip && /not a part of a card/.test(strip.text), strip); }
      else if (VERBOSE) console.log("    (no gap between the cards to tap at this size)");

      /* every part of the cards, over a few states of the game */
      const partsSeen = {}, lost = new Set(), plain = new Set();
      let partIds = [];
      const sweep = async at => {
        const a = await J(`__t.help().auditParts([".top", ".main", ".bottom"])`);
        partIds = a.parts;
        for (const k of a.live) partsSeen[k] = (partsSeen[k] || 0) + 1;
        a.none.forEach(x => lost.add(x + "  (" + at + ")")); a.plain.forEach(x => plain.add(x + "  (" + at + ")"));
        if (VERBOSE) console.log(`    parts at ${at}: ${a.live.length} of ${a.parts.length} entries on the page`);
      };
      await sweep("a new game");
      await tap("#bfghelp .bfgh-strip .pri", "Done");
      check("Done closes help", !(await E("__t.up()")) && (await look()).mode === null);
      const hp = () => E(`JSON.stringify(GFP.appState.G.st.map(s => s.hits))`);
      const hp0 = await hp();
      await tap(".row .r4 .hit", "Hit, with help closed", true);
      check("with help closed the page takes taps again", (await hp()) !== hp0, { before: hp0, after: await hp() });

      /* The game moved on, with everything the page can track switched on
         (per device, off by default): damage, criticals, a fire, a wreck,
         orders, a table left open. Set up by script, not walked. */
      await E(`localStorage.setItem("gothic-fleet-play-track", JSON.stringify({ autorepair: true, blast: true, orders: true, ordnance: true, fleet: true })); location.reload(); 1`);
      await sleep(900); await ready(); await sleep(500);
      const built = await J(`(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms));
        const row = re => [...document.querySelectorAll("section.row")].find(r => r.querySelector(".name") && re.test(r.querySelector(".name").textContent));
        const did = [];
        const click = async (re, sel, text) => { const r = row(re); const b = r && [...r.querySelectorAll(sel)].find(e => e.checkVisibility() && !e.disabled && (!text || text.test(e.textContent))); if (b) { b.click(); await sleep(90); } did.push((b ? "" : "NO ") + re.source + " " + sel + (text ? " " + text.source : "")); return !!b; };
        for (let k = 0; k < 4; k++) await click(/Dictator/, ".r4 .hit");
        await click(/Dictator/, ".r4 .crit"); await click(/Dictator/, ".pop .plus", /fire/i);
        if (row(/Dictator/).querySelector(".pop")) await click(/Dictator/, ".r4 .crit");
        await click(/Dictator/, ".r4 .crit"); await click(/Dictator/, ".pop .plus", /Engine|Thrusters|armament/i);
        if (row(/Dictator/).querySelector(".pop")) await click(/Dictator/, ".r4 .crit");
        for (let k = 0; k < 6; k++) await click(/Dauntless/, ".r4 .hit");
        { const t = document.querySelector(".bottom .turnbtn"); if (t) { t.click(); await sleep(120); } did.push((t ? "" : "NO ") + "new turn"); }
        { const r = row(/Cobra/), b = r && r.querySelector("[data-i]"); if (b) { GFP.act("diseng", +b.getAttribute("data-i")); await sleep(120); } did.push((b ? "" : "NO ") + "Cobra disengaged"); }
        await click(/Emperor/, ".brace"); await click(/Emperor/, ".played"); await click(/Emperor/, ".blastb");
        await click(/Emperor/, "[data-act=craft]"); await click(/Dictator/, "[data-act=craft]");
        await click(/Emperor|Dictator|Lunar/, ".rrx");
        const e = document.querySelector(".top [data-act=enemy]"); if (e) e.click(); await sleep(90);
        await click(/Sword/, ".hits.mem b");
        await click(/Emperor/, ".r4 .crit");
        return did; })()`);
      if (VERBOSE) built.forEach(x => console.log("    set up: " + x));
      await sleep(300);
      await audit("a game under way, everything tracked");
      await E("__t.help().open('explain'); 1"); await sleep(300);
      check("help comes up over a game under way", (await look()).mode === "explain", await look());
      await sweep("a game under way");
      await readTaps([[".row .brace:not([disabled])", "brace"], [".row .order", "order"], [".row .played", "played"], [".row .blastb", "blast"], [".row .rrx", "reroll"],
        [".row .chip.crip", "crippled"], [".top [data-act=enemy]", "enemy-orders"], [".bottom .endbtn", "end-phase"]]);
      await E("__t.help().close(); 1");
      await E(`(() => { const p = document.querySelector("section.row .pop"); if (p) { const b = p.closest("section.row").querySelector(".r4 .crit"); if (b) b.click(); } return 1; })()`);
      await sleep(200);
      await tap(".top [data-act=view]", "Compact");
      await E("__t.help().open('explain'); 1"); await sleep(300);
      await sweep("compact rows");
      await E("__t.help().close(); 1");

      check("every part of the cards that can be tapped or read has an entry", lost.size === 0, [...lost].slice(0, 12));
      check("no control is explained only as \"a ship card\"", plain.size === 0, [...plain].slice(0, 12));
      const unseen = partIds.filter(id => !partsSeen[id] && !NOT_SHOWN[id]);
      check("every entry of the table matched something on the cards (a selector that matches nothing is a renamed class)", unseen.length === 0, unseen);
      const stale = Object.keys(NOT_SHOWN).filter(id => partsSeen[id]);
      check("the NOT_SHOWN list is current", stale.length === 0 && Object.keys(NOT_SHOWN).every(id => partIds.includes(id)), stale);

      /* ----------------------------- the other places of the first step --- */
      console.log("the first step in its other places");
      const elsewhere = async (url, app, where, name) => {
        await c.send("Page.navigate", { url: base + url });
        await sleep(700); await ready(); await sleep(500);
        const L0 = await look();
        if (!check(`${name}: the page is ${app}/${where}`, (await E("__t.app()")) === app && L0.where === where && L0.mode === null, L0)) return;
        await openTopic([app === "play" ? ".top [data-help-open]" : "#helpbtn"], "play-game", name);
        await tap('#bfghelp [data-h=show][data-step="0"]', "Show me, " + name);
        const a = await audit(name), st = a.steps.find(x => x.topic === "play-game" && x.k === 0 && x.here);
        if (check(`${name}: the first step has words for this place`, !!st && (await look()).mode === "follow", await look())) await stand(st, "step 1 (" + name + ")");
        await E("__t.help().close(); 1");
      };
      await elsewhere(REGISTRY, "registry", "fleet-game", "in the builder with a game in progress");
      await elsewhere(PLAY + "#pick", "play", "load", "on Play's list of fleets");
    }

    /* --------------------------------------------- every page's list --- */
    const load = async (url, reset) => {
      /* by way of an empty page: the same address with another # would not load anew */
      await c.send("Page.navigate", { url: "about:blank" });
      await sleep(150);
      await c.send("Page.navigate", { url: base + url });
      await sleep(700); await ready(); await sleep(300);
      if (reset) { await E(reset); await c.send("Page.reload"); await sleep(700); await ready(); await sleep(300); }
    };
    const fits = pn => !!pn && pn.over <= 1 && pn.t >= 0 && pn.b <= H + 1;
    console.log("what the ? lists on each page");
    for (const P of LISTS.filter(P => inPart(P.app))) {
      await load(P.url, WALKS.find(w => w.app === P.app).reset);
      const first = WALKS.find(w => w.app === P.app);
      if (first.before) { await J(first.before); await sleep(300); }
      check(`${P.app}: help does not open by itself`, !(await E("__t.up()")) && (await look()).mode === null, await look());
      texts[P.app] = await J("__t.texts()");
      for (const sel of P.q) await tap(sel, "the way to help on the " + P.app + " page");
      let pn = await J("__t.panel()");
      if (P.rows) {
        check(`${P.app}: the ? opens the list of topics`, !!pn && pn.title === "Help" && JSON.stringify(pn.topics) === JSON.stringify(P.topics) && pn.rows === P.rows, pn && { title: pn.title, topics: pn.topics, rows: pn.rows });
        check(`${P.app}: the list fits the phone screen`, fits(pn), pn && { over: pn.over, top: pn.t, bottom: pn.b });
      } else check(`${P.app}: the ? opens the page's one topic`, !!pn && pn.title !== "Help" && pn.steps > 0, pn && { title: pn.title, steps: pn.steps });
      await tap("#bfghelp .bfgh-panel .bfgh-x", "the panel's close");
      check(`${P.app}: the close button closes help`, !(await E("__t.up()")));
      /* a topic the page lists is one this check walks (Play a game: above) */
      for (const id of P.topics) if (id !== "play-game") check(`${P.app}: the topic ${id} has a walk in WALKS`, WALKS.some(w => w.app === P.app && w.topic === id));
    }
    /* Boarding Actions: the rules reference is a row of its list */
    if (inPart("boarding")) {
      await load(BOARDING);
      await tap("#helpbtn", "the ? of Boarding Actions");
      await tap("#bfghelp [data-h=more]", "the Rules reference row");
      check("boarding: the Rules reference row closes help and opens the reference", !(await E("__t.up()")) && (await E(`(() => { const s = document.getElementById("sheet"); return !!s && !s.hidden && document.getElementById("sheetTitle").textContent; })()`)) === "Reference");
      await E(`__t.click("#sheetClose")`);
    }

    /* ------------------------------------------------ every other topic --- */
    for (const W of WALKS.filter(W => inPart(W.app))) {
      console.log(`${W.app}: ${W.topic}`);
      await load(W.url, W.reset);
      if (W.before) { await J(W.before); await sleep(300); }
      const pn = await openTopic(W.q, W.topic, "on the " + W.app + " page");
      const a0 = await audit(`${W.app}, ${W.topic}, the panel`);
      const mine = a0.steps.filter(s => s.topic === W.topic && s.v === 0), n = mine.length, from = W.from || 0;
      if (!check(`${W.topic}: the panel shows the topic's ${n} steps`, !!pn && n > 0 && pn.title === mine[0].title && pn.steps === n && W.leave.length === n, pn && { title: pn.title, steps: pn.steps, leave: W.leave.length })) continue;
      check(`${W.topic}: the panel fits the phone screen (nothing to scroll)`, fits(pn), { over: pn.over, top: pn.t, bottom: pn.b });
      if (!check(`${W.topic}: step ${from + 1} is offered as Show me`, pn.show.includes(from), pn.show)) { await E("__t.help().close(); 1"); continue; }
      await tap(`#bfghelp [data-h=show][data-step="${from}"]`, "Show me");
      const stood = [];
      for (let k = from; k < n; k++) {
        const name = `${W.topic} step ${k + 1}`;
        if (W.pre && W.pre[k]) { await J(W.pre[k]); await sleep(400); }
        const L = await look();
        if (!check(`${name}: the strip stands at it`, L.mode === "follow" && L.topic === W.topic && L.step === k, L)) break;
        const a = await audit(`${W.app}/${L.where}, ${name}`), st = a.steps.find(s => s.topic === W.topic && s.k === k && s.here);
        if (!check(`${name}: it has words for this state of the page (${L.where})`, !!st, L)) break;
        const pt = await stand(st, name);
        if (!pt) break;
        stood.push(k);
        const how = W.leave[k], y0 = await E("scrollY");
        if (how !== "look") await tapAt(pt);
        if (W.post && W.post[k]) { await J(W.post[k]); await sleep(500); }
        if (k === n - 1) break;
        const L2 = await look();
        if (how === "tap") {
          check(`${name}: the player's own tap moves the strip on`, L2.mode === "follow" && L2.step === k + 1, L2);
          if (L2.where === L.where && !(W.post && W.post[k]) && !(W.own || []).includes(k)) check(`${name}: the strip moved on and the screen did not`, (await E("scrollY")) === y0, { before: y0, after: await E("scrollY") });
        } else {
          check(`${name}: the strip stays while its control does`, L2.mode === "follow" && L2.step === k, L2);
          await tap("#bfghelp [data-h=next]", "Next");
        }
      }
      check(`${W.topic}: every step was stood at, in order`, stood.length === n - from, stood);
      await E("__t.help().close(); 1");
      check(`${W.topic}: help closes and leaves nothing on the page`, !(await E("__t.up()")));
    }

    /* a tab of its own has no strip from another tab (last: a second tab in
       front stops the first one's frames) */
    if (inPart("play")) {
      const other = await c.newPage(base + PLAY);
      await sleep(1800);
      check("a new tab of the play page shows no help", (await other.evaluate(`!!window.GFP && GFP.HELP.mode() === null && !document.querySelector("#bfghelp .bfgh-panel:not([hidden]), #bfghelp .bfgh-strip:not([hidden])")`)) === true);
      other.close();
    }

    /* ---------------------------------------------- the steps' controls --- */
    console.log("the controls the steps quote");
    for (const e of ctls.values()) {
      check(`${e.title}: ${e.sel} is a selector`, e.selOk);
      check(`${e.title}: its control ${e.sel} was on the ${e.at} page`, e.found.length > 0, "not found in any state the walk passed");
      check(`${e.title}: the control says ${JSON.stringify(e.label)}`, e.wrong.length === 0, e.wrong.map(w => `the page says "${w.got}" (${w.at})`).join("; "));
    }

    /* a page number in a help text is one the page prints itself */
    console.log("page numbers");
    const BUILT = { registry: ["registry/index.html"], play: ["registry/play/Gothic Fleet Play.html"], boarding: ["boarding/index.html"], terrain: ["terrain/index.html"], scenarios: ["scenarios/index.html", "scenarios/app.js"], almanac: ["almanac/index.html"] };
    const count = (s, re) => (s.match(re) || []).length;
    let cited = 0;
    for (const app of Object.keys(BUILT).filter(inPart)) {
      const cfg = texts[app];
      if (!check(`${app}: its help texts were read`, !!cfg && cfg.steps.length > 0)) continue;
      const all = cfg.parts.concat(cfg.steps, cfg.fixed).join("\n");
      const html = BUILT[app].map(f => fs.readFileSync(path.join(dist, f), "utf8")).join("\n");
      const pages = [...new Set(all.match(/\bpp?\. \d+/g) || [])];
      for (const pg of pages) {
        const re = new RegExp(pg.replace(".", "\\.") + "(?!\\d)", "g");
        check(`${app}: "${pg}" in a help text is printed by the page itself`, count(html, re) > count(all, re), { page: count(html, re), help: count(all, re) });
      }
      if (app === "play") cited = pages.length;
    }
    if (inPart("play")) check("Play's card help cites pages, and only as the page does", cited > 0, cited);
  } finally { c.close(); server.close(); }
  console.log(`${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
