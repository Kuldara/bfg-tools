/* The page in a browser: seeded random walks through Play.

   test_play.js reads the rules from the book and smoke_play.js draws every
   screen once; the other Chrome checks each follow one feature. This looks for
   what nobody thought to write down: each walk makes a random fleet from a
   random list (mixed escort squadrons, capital squadrons, commanders, options)
   and taps the page's own controls, weighted towards a game being played.
   Math.random and the clock are the walk's own, so a seed is the same walk
   every run.

   After every tap:
     - no script error, and no "undefined", "NaN" or "[object Object]" on the page
     - the saved record is the game on the page
     - hits within the ship's track, no counter below zero
     - UNDO (a part of the taps) gives back exactly the record before the tap
   and now and then:
     - the record resumed from its saved text is the same record
     - the opponent's phone (peer.js takeSnapshot) scores and draws the fleet as
       this page does

   node apps/play/test_walk.js [walks] [steps] [first seed]     (npm run build first) */
"use strict";
const fs = require("fs"), path = require("path");
const { launch } = require("../../tools/lib/chrome.js");
const PAGE = path.join(__dirname, "..", "..", "dist", "registry", "play", "Gothic Fleet Play.html");
const WALKS = +(process.argv[2] || 60), STEPS = +(process.argv[3] || 120), FIRST = +(process.argv[4] || 1);
/* the actions the default walks must still reach, so a change that hides them
   from the walk does not pass quietly */
const MUST_REACH = ["dmg", "crit", "kill", "hulk", "played", "newturn", "undo", "rollld", "start", "order", "brace",
  "blastflag", "repairroll", "vp", "vpk", "actions", "acdis", "acramtest", "sheet", "menu", "track", "rrbox"];

const WALK = (seed, steps) => `(() => {
  const P = GFP, A = P.appState, V = A.V, out = { errors: [], acts: {}, clicks: 0, list: "", undos: 0 };
  let w = (${seed} * 7919) >>> 0;
  const rnd = () => { w = (w + 0x6D2B79F5) | 0; let t = Math.imul(w ^ (w >>> 15), 1 | w);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  Math.random = rnd;
  /* the page ignores taps in the first moments of a new screen: every tap of
     the walk is a second after the one before */
  if(!window.__now){ window.__now = 1.8e12; Date.now = () => window.__now; window.confirm = () => true;
    window.addEventListener("error", e => window.__err.push(String(e.message))); }
  window.__err = [];
  localStorage.clear(); sessionStorage.clear();
  P.TRACK.forEach(t => { P.OPT[t[0]] = rnd() < 0.6; });
  A.G = null; A.U = []; A.UNDO = []; Object.assign(A.P, { G: null, U: [], L0: null, st: "off", room: "", rerr: "", fp: "", opt: null, name: "" });
  ["sheet", "pop", "menu", "endph", "vp", "vpQ", "vpPeek", "actions", "repNote", "side", "peerPanel", "sheetY", "flash"].forEach(k => { delete V[k]; });
  V.sheet = null; V.pop = null; V.screen = "load";

  /* ---- a random fleet, in the builder's save format --------------------- */
  const L = pick(P.LISTS), rows = [];
  L.secs.forEach((s, si) => s.ents.forEach((e, ei) => { if(e.k === "unit" || e.k === "cmd") rows.push({ s: si, e: ei, k: e.k, r: e.r, sn: s.t, el: e.l }); }));
  const units = [], ships = rows.filter(r => r.k === "unit"), cmds = rows.filter(r => r.k === "cmd");
  const add = r => { const u = { s: r.s, e: r.e, sn: r.sn, el: r.el, ref: r.r, n: 1 + Math.floor(rnd() * 6), opts: [], os: {}, name: "" };
    const sh = P.SHIPS[String(r.r)];
    (sh && sh.ol || []).forEach((o, k) => { if(rnd() < 0.3) u.os[k] = "take"; });
    /* a letter as the builder gives one: never to a planetary defence */
    if(r.k === "unit" && !/DEFENCE/i.test(r.sn) && rnd() < 0.5) u.sq = pick(["A", "B"]);
    units.push(u); };
  const nCmd = Math.floor(rnd() * 3); for(let k = 0; k < nCmd && cmds.length; k++) add(pick(cmds));
  const nShips = 3 + Math.floor(rnd() * 6); for(let k = 0; k < nShips; k++) add(pick(ships));
  const res = P.resolveFleet({ ln: L.nm, limit: 1500, units: units });
  out.list = L.nm;
  if(res.error) return JSON.stringify(Object.assign(out, { errors: ["fleet: " + res.error] }));
  const problem = (what, d) => { if(out.errors.length < 6) out.errors.push("click " + out.clicks + " " + last + ": " + what + (d ? "  -- " + d : "")); };
  let last = "(set-up)";
  const json = () => JSON.stringify(A.G);
  /* the first place two records differ, for the message */
  const diff = (a, b, p) => { if(a === b) return ""; if(a && b && typeof a === "object" && typeof b === "object"){
      for(const k of new Set(Object.keys(a).concat(Object.keys(b)))){ const d = diff(a[k], b[k], p + "." + k); if(d) return d; } return ""; }
    return p + ": " + JSON.stringify(a) + " / " + JSON.stringify(b); };

  const look = () => {
    const app = document.querySelector("#app"), t = app.innerText, m = t.match(/.{0,50}\\b(undefined|NaN)\\b.{0,30}|\\[object Object\\]/);
    if(m) problem("text on the page", m[0]);
    while(window.__err.length) problem("script error", window.__err.shift());
    if(!A.G) return;
    if(V.screen === "roster" || V.screen === "setup"){
      const saved = localStorage.getItem(A.G.started === false ? P.KEY_PLAY_NEXT : P.KEY_PLAY);
      if(saved !== json()) problem("the saved record is not the game on the page", diff(JSON.parse(saved || "null"), JSON.parse(json()), "G"));
    }
    A.U.forEach((x, i) => { const st = A.G.st[i], max = P.PLAY.maxHits(x.R, st);
      (st.quads || [st]).forEach(q => { if(q.hits < 0 || (max && q.hits > max)) problem("hits out of range", x.R.className + " " + q.hits + "/" + max); });
      ["blast", "rerolls"].forEach(k => { if(st[k] < 0) problem(k + " below zero", x.R.className); }); });
    if(A.G.fleet.rerolls < 0) problem("re-rolls below zero");
  };
  const roundTrip = () => {
    const before = json(), undo = A.UNDO;
    if(!P.resumeGame(JSON.parse(before))) return problem("the record does not resume");
    A.UNDO = undo;
    if(json() !== before) problem("the record changes when it is resumed", diff(JSON.parse(before), A.G, "G"));
  };
  const peer = () => {
    const keep = Object.assign({}, A.P), vp = P.vpTotal(), opt = {}; P.TRACK.forEach(t => { opt[t[0]] = !!P.OPT[t[0]]; });
    try{
      P.takeSnapshot(JSON.parse(JSON.stringify({ t: "g", n: "Foe", G: A.G, opt: opt, scr: V.screen })));
      if(A.P.rerr) problem("the opponent's phone cannot draw this fleet", A.P.rerr);
      else{
        const theirs = P.withPeer(P.vpTotal);
        if(theirs !== vp) problem("the opponent's phone counts other victory points", theirs + " / " + vp);
        const h = P.renderPeerSide();
        if(/could not be drawn here|\\bundefined\\b|\\bNaN\\b/.test(h)) problem("the opponent's side", (h.match(/could not be drawn here[^<]*|.{40}\\b(undefined|NaN)\\b.{20}/) || [""])[0]);
      }
    }catch(e){ problem("the opponent's side throws", e.message); }
    Object.assign(A.P, keep);
  };

  /* ---- the walk ---------------------------------------------------------- */
  P.beginSetup(res); P.render(); look();
  /* leaves the page or needs the network; board opens another app (check_board.js) */
  const SKIP = /^(receive|pickfile|board|peer.*|wake|endgame|playrow|fleets|setupback|help.*)$/;
  const WT = { start: 0.4, newturn: 2, undo: 0.3, track: 0.25, menu: 0.3, sheet: 0.5, view: 0.3, info: 0.3, vp: 0.6, kill: 2, dmg: 1, crit: 2, hulk: 4,
    rollld: 6, rollpre: 6, closepop: 0.5, page: 0.1, jump: 0.05, ld: 0.3, pop: 1, diseng: 0.3, actions: 1.2 };
  for(let k = 0; k < ${steps} && out.errors.length < 4; k++){
    const menus = [...document.querySelectorAll("#app .menu")], layer = menus.length ? menus[menus.length - 1] : document.querySelector("#app");
    const c = [...layer.querySelectorAll("[data-act], select[data-sel]")].filter(e => !e.disabled && e.getClientRects().length && !SKIP.test(e.getAttribute("data-act") || ""));
    if(!c.length){ problem("nothing to tap on " + V.screen); break; }
    /* (turning a tracking switch off clears what it tracked, by design: storage.js) */
    /* each kind of action gets its weight once, not once per ship */
    const kinds = {}; c.forEach(e => { const n = e.getAttribute("data-act") || "select"; (kinds[n] = kinds[n] || []).push(e); });
    const names = Object.keys(kinds), ws = names.map(n => WT[n] || 1); let x = rnd() * ws.reduce((a, b) => a + b, 0), j = 0;
    while(j < names.length - 1 && (x -= ws[j]) >= 0) j++;
    const name = names[j], el = pick(kinds[name]);
    const before = A.G ? json() : null;
    last = name + (el.getAttribute("data-i") != null ? " i=" + el.getAttribute("data-i") : "") + (el.getAttribute("data-arg") != null ? " arg=" + el.getAttribute("data-arg") : "") + " on " + V.screen;
    window.__now += 1000;
    if(name === "select"){ const o = [...el.options].filter(q => !q.disabled); if(o.length){ el.value = pick(o).value; el.dispatchEvent(new Event("change", { bubbles: true })); } }
    else el.click();
    out.clicks++; out.acts[name] = (out.acts[name] | 0) + 1;
    look();
    if(!A.G) break;
    const pushed = !!A.UNDO.length && A.UNDO[A.UNDO.length - 1] === before;
    if(name !== "undo" && before && !pushed && json() !== before && !/^(quad|track|start|acreroll|ordrr|acramroll|acramown)$/.test(name))
      problem("the record changed and UNDO has no step for it", diff(JSON.parse(before), JSON.parse(json()), "G"));
    if(pushed && name !== "track" && rnd() < 0.2){
      const y = json(); P.act("undo"); out.undos++; last += ", then UNDO"; look();
      if(json() !== before) problem("UNDO does not give back the record before the tap", diff(JSON.parse(before), JSON.parse(json()), "G"));
    }
    if(rnd() < 0.06){ last += ", then resumed"; roundTrip(); P.render(); look(); }
    if(rnd() < 0.06) peer();
  }
  return JSON.stringify(out);
})()`;

(async () => {
  if(!fs.existsSync(PAGE)) throw new Error(PAGE + " is missing: npm run build first");
  const url = "file:///" + PAGE.replace(/\\/g, "/").replace(/ /g, "%20");
  const cd = await launch({ prefix: "play-walk-", args: ["--window-size=390,844", "--hide-scrollbars", "--allow-file-access-from-files"], evaluateTimeout: 120000 });
  const problems = [], reached = {};
  let clicks = 0, undos = 0;
  try{
    await cd.send("Page.enable");
    for(let seed = FIRST; seed < FIRST + WALKS; seed++){
      const loaded = cd.once("Page.loadEventFired"); await cd.send("Page.navigate", { url }); await loaded;
      for(let i = 0; i < 100 && !(await cd.evaluate(`typeof GFP !== "undefined" && !!GFP.appState.V`)); i++) await new Promise(r => setTimeout(r, 50));
      let r; try{ r = JSON.parse(await cd.evaluate(WALK(seed, STEPS))); }catch(e){ problems.push("walk " + seed + ": " + e.message); continue; }
      clicks += r.clicks; undos += r.undos;
      Object.keys(r.acts).forEach(k => { reached[k] = (reached[k] | 0) + r.acts[k]; });
      r.errors.forEach(e => problems.push("walk " + seed + " (" + r.list + ") " + e));
    }
  }finally{ cd.close(); }
  const missed = MUST_REACH.filter(n => !reached[n]);
  if(missed.length && WALKS >= 40) problems.push("the walks no longer reach: " + missed.join(", "));
  console.log("walks " + WALKS + ", taps " + clicks + ", undone " + undos + ", kinds of tap " + Object.keys(reached).length + ", problems " + problems.length);
  for(const p of problems.slice(0, 40)) console.log("  " + p);
  if(process.env.WALK_ACTS) console.log(JSON.stringify(reached));
  console.log(problems.length ? "RESULT: FAILED" : "RESULT: 0 errors");
  process.exit(problems.length ? 1 : 0);
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
