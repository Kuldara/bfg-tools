/* The pages against the floor the UX review of 7.12.2026 set.

   Opens every built page in headless Chrome as a phone shows it (360 x 800,
   a touch pointer), in the light and the dark colour scheme, and fails when

     - a text reads less than 4.5:1 against what is behind it (3:1 for large
       text; WCAG 2.2 SC 1.4.3). Disabled controls are exempt, as there.
     - a text is smaller than the page's floor (FLOOR below)
     - the page jumps while it loads: cumulative layout shift over 0.1
       (Core Web Vitals; measured on a slowed connection, where a page that
       paints a shell before its script shows it)

   Why a test: the review found a grey at 3.0:1 used for a tenth of the
   Registry's text, light themes that nobody had measured (headless Chrome
   reports a dark scheme on the owner's machine, so every earlier check ran
   dark), and three pages that jumped at load. Each was one line of CSS to
   fix and invisible to every other check.

   What it cannot see: text over a picture or a gradient (counted and
   reported, not judged) and the text inside SVG drawings (cards, maps,
   charts: their colours are set by fill, and they have their own checks).

   node tools/check_ux.js [--only registry,play] [--verbose]     (npm run build first) */
"use strict";
const { launch } = require("./lib/chrome.js");
const { serve } = require("./serve.js");

const argv = process.argv.slice(2);
const ONLY = argv.includes("--only") ? argv[argv.indexOf("--only") + 1].split(",") : null;
const VERBOSE = argv.includes("--verbose");
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* The smallest text a page may show, in CSS px. 11 is the floor for capitals
   and labels in the Registry and Play (their body text is 12 and up). */
const FLOOR = 11;
const CLS_MAX = 0.1;

/* helpers the walks share, as page script. A walk returns what it could not
   find: a renamed button would otherwise leave the walk on the screen before,
   which passes in its place. */
const CLICK = `const missed = []; const sleep = ms => new Promise(r => setTimeout(r, ms));
  const click = async (sel, re) => { const b = [...document.querySelectorAll(sel)].find(e => e.checkVisibility() && (!re || re.test(e.textContent))); if (b) { b.click(); await sleep(350); } else missed.push(sel + (re ? " " + re : "")); return !!b; };`;
const walk = body => `(async () => { ${CLICK} ${body}; return missed; })()`;

/* page: the path under dist/. states: what to look at, in order; each is a
   name and the script that brings the page there from the state before it.
   small: selectors whose text may go under FLOOR, each with its reason. */
const PAGES = [
  { id: "registry", path: "/registry/", states: [
    ["empty", ""],
    ["a fleet", walk(`for (const i of [0, 12, 13, 14, 30]) { const b = [...document.querySelectorAll("button.add")][i]; if (b) { b.click(); await sleep(120); } else missed.push("button.add " + i); }`)],
    /* the in-page help (packages/ui/help.js): its strip with the ring, then
       its panel. The panel last: it ends the strip, which would otherwise
       follow to the play page below. (The wait: the points delta of the fleet
       just built fades out for 1.9 s, and is not measured half gone.) */
    ["help, the list", walk(`await sleep(2200); await click("#helpbtn")`)],
    ["help, Show me", walk(`await click('#bfghelp [data-h=topic][data-id="play-game"]'); await click("#bfghelp [data-h=show]")`)],
    ["help, the steps", walk(`await click("#bfghelp [data-h=panel]")`)],
  ] },
  /* Play reads the fleet the Registry state above left in this browser */
  { id: "play", path: "/registry/play/Gothic%20Fleet%20Play.html", after: "registry", states: [
    ["start", ""],
    ["set-up", walk(`await click("button.frow")`)],
    ["help, the steps", walk(`await click(".top [data-help-open]")`)],
    ["game", walk(`await click("#bfghelp .bfgh-x"); await click("button", /^\\s*Roll Ld/); await click("button", /^\\s*Start the game/)`)],
    /* Brace is on the cards when special orders are tracked (off at first) */
    ["hits and brace", walk(`GFP.OPT.orders = true; GFP.render(); await click("button.hit"); await click("button.hit"); await click("button.brace")`)],
    ["help, a part of a card", walk(`GFP.HELP.open("explain"); await sleep(200); await click(".row .name")`)],
    ["a critical", walk(`await click("#bfghelp .bfgh-x"); await click("button", /^\\s*Crit/)`)],
    ["a ship's sheet", walk(`await click(".row .name")`)],
    /* the first screen with a game in progress: Play's own colour on its card */
    ["the fleets, a game in progress", walk(`await click("button", /^\\s*Back to the fleet/); await click("button.tool", /Menu/); await click("button", /^\\s*New game/)`)],
  ] },
  /* back in the builder with that game in progress: the game row, the Play
     button and a saved fleet's own Play, in Play's colour (8.12.2026) */
  { id: "registry-game", path: "/registry/", after: "play", states: [
    ["a game in progress", ""],
    ["saved fleets", walk(`GFR.saveOpenAs("Club night", true); GFR.render(); await click("#saves > summary"); await click(".sf-row")`)],
  ] },
  { id: "boarding", path: "/boarding/", states: [
    ["start", ""],
    ["the app rolls", walk(`await click("button", /The app rolls/)`)],
    /* the picker fits a faction's every class on one screen: its captions
       shrink in steps with the count (styles/app.css, c3-c6 and dense) */
    ["ship picker", walk(`await click("button.shipName.empty"); await click("button.chip", /^\\s*Imperial Navy/)`), { small: [".grid .chip", ".valBtn"] }],
    /* the in-page help in this app's own colours (styles/help.css) */
    ["help, the list", walk(`await click("#sheetClose"); await click("#helpbtn")`)],
    ["help, Show me", walk(`await click('#bfghelp [data-h=topic][data-id="resolve"]'); await click("#bfghelp [data-h=show]")`)],
  ] },
  { id: "terrain", path: "/terrain/", states: [
    ["start", ""],
    ["a rolled table", walk(`await click("button.primary", /Roll the table/)`)],
    ["help, the steps", walk(`await click("#helpbtn")`)],
    ["help, Show me", walk(`await click("#bfghelp [data-h=show]")`)],
  ] },
  { id: "scenarios", path: "/scenarios/", states: [
    ["front page", ""],
    ["a scenario", `(async () => { location.hash = "#/s/" + SL.SC[0].id; await new Promise(r => setTimeout(r, 400)); return true; })()`],
    ["play", walk(`await click("nav.tabs a", /^\\s*Play/)`)],
    ["help, the list", walk(`await click("#helpbtn")`)],
    ["help, Show me", walk(`await click('#bfghelp [data-h=topic][data-id="play"]'); await click("#bfghelp [data-h=show]")`)],
  ] },
  { id: "almanac", path: "/almanac/", states: [
    ["overview", ""],
    ["fleets", walk(`await click("nav.tabs button", /^Fleets/)`)],
    /* the help the build adds to the page (apps/almanac/help.js, help.css) */
    ["help, the steps", walk(`await click("#helpbtn")`)],
    ["help, Show me", walk(`await click("#bfghelp [data-h=show]")`)],
  ] },
];

/* Runs in the page: every visible text node, its size and its contrast. */
function audit(floor, smallOk) {
  const cs = el => getComputedStyle(el);
  const visible = el => {
    if (!el.isConnected) return false;
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const where = el => {
    const one = e => { let s = e.tagName.toLowerCase(); if (e.id) s += "#" + e.id; const c = (e.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).join("."); return c ? s + "." + c : s; };
    return (el.parentElement ? one(el.parentElement) + " > " : "") + one(el);
  };
  /* any CSS colour (oklch, color-mix) through one canvas pixel */
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const seen = new Map();
  const rgba = str => {
    let v = seen.get(str);
    if (v) return v;
    ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = "rgba(0,0,0,0)"; ctx.fillStyle = str; ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data, a = d[3] / 255;
    v = a === 0 ? [0, 0, 0, 0] : [d[0], d[1], d[2], a];
    seen.set(str, v);
    return v;
  };
  const over = (top, under) => { const a = top[3]; return [top[0] * a + under[0] * (1 - a), top[1] * a + under[1] * (1 - a), top[2] * a + under[2] * (1 - a), 1]; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hex = c => "#" + [0, 1, 2].map(i => Math.round(c[i]).toString(16).padStart(2, "0")).join("");
  const canvas = (() => { const s = cs(document.documentElement).colorScheme || ""; return /dark/.test(s) && (!/light/.test(s) || matchMedia("(prefers-color-scheme: dark)").matches) ? [18, 18, 18, 1] : [255, 255, 255, 1]; })();
  /* what is behind an element: its ancestors' backgrounds down to the first
     opaque one; a picture or a gradient on the way cannot be judged */
  const behind = el => {
    const layers = [];
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const s = cs(e);
      if (s.backgroundImage && s.backgroundImage !== "none") return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) { layers.push(c); if (c[3] >= 0.999) break; }
    }
    let v = canvas;
    for (let i = layers.length - 1; i >= 0; i--) v = over(layers[i], v);
    return v;
  };
  const opacity = el => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= parseFloat(cs(e).opacity); return o; };

  const out = { chars: 0, unjudged: 0, smallest: null, low: [], small: [] };
  const low = new Map(), small = new Map(), memo = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n.nodeValue.replace(/\s+/g, " ").trim();
    if (!t) continue;
    const el = n.parentElement;
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(el.tagName)) continue;
    if (el.namespaceURI !== "http://www.w3.org/1999/xhtml") continue;      /* SVG text: see the header */
    if (!visible(el)) continue;
    const s = cs(el), px = parseFloat(s.fontSize), m = t.length;
    out.chars += m;
    if (out.smallest === null || px < out.smallest) out.smallest = px;
    if (px < floor - 0.01 && !smallOk.some(q => el.closest(q))) {
      const k = where(el) + "/" + px, e = small.get(k) || { px, at: where(el), text: t.slice(0, 40), chars: 0 };
      e.chars += m; small.set(k, e);
    }
    if (el.closest("[disabled],[aria-disabled='true']")) continue;
    let k = memo.get(el);
    if (k === undefined) {
      const bg = behind(el);
      if (!bg) k = null;
      else {
        const c = rgba(s.color), fg = over([c[0], c[1], c[2], c[3] * opacity(el)], bg);
        const large = px >= 24 || (px >= 18.66 && parseInt(s.fontWeight, 10) >= 700);
        k = { r: ratio(fg, bg), need: large ? 3 : 4.5, fg: hex(fg), bg: hex(bg) };
      }
      memo.set(el, k);
    }
    if (!k) { out.unjudged += m; continue; }
    if (k.r < k.need - 0.005) {
      const key = k.fg + k.bg + Math.round(px), e = low.get(key) || { ratio: +k.r.toFixed(2), need: k.need, fg: k.fg, bg: k.bg, px, at: where(el), text: t.slice(0, 40), chars: 0 };
      e.chars += m; low.set(key, e);
    }
  }
  out.low = [...low.values()].sort((a, b) => b.chars - a.chars).slice(0, 8);
  out.small = [...small.values()].sort((a, b) => b.chars - a.chars).slice(0, 8);
  return out;
}

/* before the page's own scripts: add up the layout shifts no input caused */
const SHIFTS = `window.__cls = 0; try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); } catch (e) {}`;

(async () => {
  const server = await serve(0, true);
  const base = "http://127.0.0.1:" + server.address().port;
  const failures = [];
  let checked = 0;
  const pages = PAGES.filter(p => !ONLY || ONLY.includes(p.id) || (ONLY.includes("play") && p.id === "registry") || (ONLY.includes("registry-game") && /^(registry|play)$/.test(p.id)));
  try {
    for (const scheme of ["light", "dark"]) {
      /* one browser per scheme: Play needs the fleet the Registry walk saved */
      const c = await launch({ prefix: "bfgtools-ux-", args: ["--hide-scrollbars"] });
      try {
        await c.send("Page.enable");
        await c.send("Network.enable");
        await c.send("Network.setBlockedURLs", { urls: ["*cloudflareinsights.com*"] });
        await c.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 800, deviceScaleFactor: 2, mobile: true });
        await c.send("Emulation.setTouchEmulationEnabled", { enabled: true });
        await c.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: scheme }] });
        await c.send("Page.addScriptToEvaluateOnNewDocument", { source: SHIFTS });
        for (const p of pages) {
          /* a slowed connection for the load, so a shell painted before the script shows as a shift */
          await c.send("Network.emulateNetworkConditions", { offline: false, latency: 40, downloadThroughput: 10e6 / 8, uploadThroughput: 3e6 / 8 });
          const loaded = c.once("Page.loadEventFired");
          await c.send("Page.navigate", { url: base + p.path });
          await Promise.race([loaded, sleep(60000)]);
          await sleep(1200);
          await c.send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
          const cls = await c.evaluate("window.__cls");
          checked++;
          if (cls > CLS_MAX) failures.push(`${p.id} (${scheme}): the page jumps while it loads, layout shift ${cls.toFixed(3)} > ${CLS_MAX}`);
          if (VERBOSE) console.log(`${p.id} ${scheme}: layout shift ${cls.toFixed(3)}`);
          for (const [name, script, opts = {}] of p.states) {
            const missed = script ? await c.evaluate(script) : null;
            if (script) await sleep(400);
            if (Array.isArray(missed)) for (const m of missed) failures.push(`${p.id}, ${name} (${scheme}): the walk found no ${m}, so this state was not reached`);
            const a = await c.evaluate(`(${audit})(${FLOOR}, ${JSON.stringify(opts.small || [])})`);
            checked++;
            const at = `${p.id}, ${name} (${scheme})`;
            if (VERBOSE) console.log(`${at}: ${a.chars} characters, smallest ${a.smallest} px, ${a.unjudged} over a picture`);
            if (!a.chars) failures.push(`${at}: no text found - the walk did not reach this state`);
            for (const e of a.low) failures.push(`${at}: ${e.ratio}:1 (needs ${e.need}) ${e.fg} on ${e.bg}, ${e.px} px, ${e.chars} characters, ${e.at} "${e.text}"`);
            for (const e of a.small) failures.push(`${at}: ${e.px} px text (floor ${FLOOR}), ${e.chars} characters, ${e.at} "${e.text}"`);
          }
        }
      } finally { c.close(); }
    }
  } finally { server.close(); }
  failures.forEach(f => console.log("FAIL " + f));
  console.log(`${checked - Math.min(checked, failures.length)} passed, ${failures.length} failed`);
  process.exit(failures.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
