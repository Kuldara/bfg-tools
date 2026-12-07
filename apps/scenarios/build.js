/* Builds the Scenario Library.

   dist/scenarios/index.html               the page (styles included, the script in app.js)
   dist/scenarios/app.js                   the app: src/*.js bundled, exports on window.SL
   dist/scenarios/scenarios/*.js           one file per publication; each adds its
                                           scenarios to the library when loaded
   dist/scenarios/battlezone-core.js       the terrain core, from packages/battlezone
   dist/scenarios/favicon.png, apple-touch-icon.png


   Every local script gets ?v=<content hash>, so a browser never keeps an old
   copy after a release and nobody bumps version query strings by hand. */
"use strict";
const path = require("path"), fs = require("fs");
const kit = require("../../tools/lib/kit.js");
const preview = require("../../tools/og/meta.js");
const battlezone = require("../../packages/battlezone/index.js");
const APP = require("./app.json");

const HERE = "apps/scenarios";
const OUT = "dist/scenarios/";
const BADGE_HOSTS = ["bfgtools.kuldare.com", "bfgtools.boarding.kuldare.com", "terrain-generator.kuldare.com",
  "bfgtools.meta.kuldare.com", "scenario-library.kuldare.com", "github.com"];
/* Links to where a scenario was published ("Open the original"); nothing is
   fetched from them. */
const ALLOWED = ["http://www.w3.org", "https://drive.google.com", "https://specialist-arms.com", "https://www.specialist-arms.com"];
/* its own script files and nothing else; the links to the originals are
   navigation, which a CSP does not restrict */
const CSP = `default-src 'none'; script-src 'self' 'unsafe-inline' ${kit.BEACON.script}; style-src 'unsafe-inline'; img-src 'self' data:; ` +
  `font-src 'self' data:; connect-src ${kit.BEACON.connect}; base-uri 'none'; form-action 'none'; frame-ancestors 'self'`;
/* The names the app (src/) reads from the page's other scripts rather than
   from its own modules (kit.bundle allows these and no others): the terrain
   core, and the data files, read with typeof where a page may lack one. Each
   must be declared at the top of the file named here, so a module's forgotten
   import cannot hide in this list. */
const PAGE_GLOBALS = {
  "battlezone-core.js": ["BZ"],
  "scenarios/fleet-rules.js": ["FLEET_LIST", "FLEET_RULES", "fleetRulesFor", "fleetRuleSide"],
  "scenarios/open-points.js": ["OPEN"],
  "scenarios/play-maps.js": ["PLAYMAP"],
  "scenarios/sizes.js": ["SIZE"],
  "scenarios/terrain-map.js": ["TERRAIN"],
  "scenarios/terrain-info.js": ["TERR_INFO"],
  "scenarios/wr-rating.js": ["WR_RATE"],
};

/* The first paint. The scenario files are 1.4 MB and the page used to stay
   empty until the last of them had run (3.8 s on a slow phone connection).
   The build draws the front page a first visitor on a phone gets (no saved
   state, the narrow layout) and puts it in the page, so it is on the screen
   with the styles; boot() draws the same thing over it when the scripts are
   in. The guard empties it for everybody else: a saved state, a link to a
   scenario or a wide screen would be drawn differently. NARROW_ONLY is
   layout.js's WIDE_Q and SHORT_Q. */
const NARROW_ONLY = ["(min-width: 960px), (orientation: landscape) and (min-width: 700px)", "(orientation: landscape) and (max-height: 520px)"];
function firstPaint() {
  const layoutSrc = kit.read(HERE + "/src/layout.js"), stateSrc = kit.read(HERE + "/src/state.js");
  if (!layoutSrc.includes('"(max-width: 560px)"')) throw new Error("firstPaint: layout.js no longer has NARROW as (max-width: 560px)");
  for (const q of NARROW_ONLY) if (!layoutSrc.includes('"' + q + '"')) throw new Error("firstPaint: layout.js no longer has the media query " + q);
  const key = /export const KEY = "([^"]+)"/.exec(stateSrc);
  if (!key) throw new Error("firstPaint: state.js no longer declares KEY");
  const sink = {};
  const L = require("./tests/_load.js").loadLibrary(kit.abs(HERE), { capture: sink, width: 360, media: q => q === "(max-width: 560px)" });
  L.render(false);
  if (!sink.app || !sink.nav || !/id='listzone'/.test(sink.app)) throw new Error("firstPaint: the front page did not draw");
  const guard = "<script>(function(){var s=null;try{s=localStorage.getItem(" + JSON.stringify(key[1]) + ")}catch(e){}" +
    "if(s!==null||!/^#?\\/?$/.test(location.hash)||" + NARROW_ONLY.map(q => "matchMedia(" + JSON.stringify(q) + ").matches").join("||") +
    ")document.getElementById(\"app\").innerHTML=\"\"})()</script>";
  return { app: sink.app, nav: sink.nav, guard, count: L.SC.length };
}

async function build() {
  const files = { "battlezone-core.js": battlezone.asNamespace() };
  for (const f of fs.readdirSync(kit.abs(HERE + "/scenarios")).filter(f => f.endsWith(".js")).sort())
    files["scenarios/" + f] = kit.read(HERE + "/scenarios/" + f);
  for (const [f, names] of Object.entries(PAGE_GLOBALS))
    for (const n of names)
      if (!new RegExp("^(?:(?:var|let|const|function|class)\\s+" + n + "\\b|\\s*window\\." + n + "\\s*=)", "m").test(files[f] || ""))
        throw new Error("PAGE_GLOBALS: " + f + " does not declare " + n);

  files["app.js"] = await kit.bundle({ entry: HERE + "/src/index.js", globalName: "SL", pageGlobals: Object.values(PAGE_GLOBALS).flat() });
  let page = kit.expandIncludes(kit.read(HERE + "/index.html"), HERE);
  page = kit.fill(page, "version", APP.version);
  page = page.replace("<!--BFGTOOLS--><!--/BFGTOOLS-->", "<!--BFGTOOLS-->" + kit.badge("scenarios") + "<!--/BFGTOOLS-->");
  const first = firstPaint();
  for (const [from, to] of [
    ['<main id="app"></main>', '<main id="app">' + first.app + "</main>\n" + first.guard],
    ['<span id="nav"></span>', '<span id="nav">' + first.nav + "</span>"],
    ['<span id="scn">204</span>', '<span id="scn">' + first.count + "</span>"],
  ]) {
    if (!page.includes(from)) throw new Error("index.html no longer has " + from);
    page = page.replace(from, () => to);
  }
  const linked = new Set();
  page = page.replace(/<script src="([^"?:]+\.js)">/g, (m, src) => {
    if (!(src in files)) throw new Error("index.html loads " + src + ", which the build does not make");
    linked.add(src);
    return `<script src="${src}?v=${kit.sha(files[src]).slice(0, 10)}">`;
  });
  const unlinked = Object.keys(files).filter(f => !linked.has(f));
  if (unlinked.length) throw new Error("not loaded by index.html: " + unlinked.join(", "));

  kit.guards.controlChars(page, "scenarios");
  kit.guards.cssVars(page, "scenarios");
  const b = kit.guards.badge(page, "scenarios", BADGE_HOSTS);
  kit.guards.externalUrls(page, "scenarios", ALLOWED, b);
  for (const [f, text] of Object.entries(files)) {
    kit.guards.controlChars(text, f);
    kit.guards.externalUrls(text, f, ALLOWED);
  }

  /* link preview tags (tools/og): after the guards, the page's own address is in them */
  const out = [kit.write(OUT + "index.html", preview.addTo(page, "scenarios")), preview.copyImage("scenarios", OUT),
    kit.write(OUT + "_headers", kit.siteHeaders(CSP))];
  for (const [f, text] of Object.entries(files)) out.push(kit.write(OUT + f, text));
  for (const f of ["favicon.png", "apple-touch-icon.png"]) out.push(kit.copy(HERE + "/" + f, OUT + f));
  return { out };
}

module.exports = { build };

if (require.main === module) build().then(r => console.log(r.out.length + " files in dist/scenarios"))
  .catch(e => { console.error(e.message); process.exit(1); });
