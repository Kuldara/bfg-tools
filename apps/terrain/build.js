/* Builds the Battlezone Generator.

   dist/terrain/index.html     the page: styles and fonts included, the script bundled
                               from src/ (and packages/battlezone/core.js) into it
   dist/terrain/favicon.png, apple-touch-icon.png */
"use strict";
const kit = require("../../tools/lib/kit.js");
const preview = require("../../tools/og/meta.js");

const HERE = "apps/terrain";
const OUT = "dist/terrain/";
const ALLOWED = ["http://www.w3.org"];

async function build() {
  const script = await kit.bundle({ entry: HERE + "/src/index.js", globalName: "BZG" });
  let page = kit.expandIncludes(kit.read(HERE + "/index.html"), HERE);
  page = kit.fill(page, "fonts", kit.fonts(["ibm-plex-mono", "ibm-plex-sans", "saira-condensed"]));
  page = kit.fill(page, "script", script);
  page = kit.placeBadge(page, "terrain");
  kit.guards.page(page, "terrain", ALLOWED);
  /* link preview tags (tools/og): after the guards, the page's own address is in them */
  const out = [kit.write(OUT + "index.html", preview.addTo(page, "terrain")), preview.copyImage("terrain", OUT),
    kit.write(OUT + "_headers", kit.siteHeaders(kit.csp()))];
  for (const f of ["favicon.png", "apple-touch-icon.png"]) out.push(kit.copy(HERE + "/" + f, OUT + f));
  return { out };
}

module.exports = { build };
