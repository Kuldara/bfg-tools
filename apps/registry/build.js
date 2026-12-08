/* Builds the Gothic Fleet Registry.

   dist/registry/index.html        the site (Cloudflare Worker and GitHub Pages)
   dist/registry/bfg_data.json     the ship data on its own (data/README.md)
   dist/registry/og.png, _headers  link preview image, HTTP headers
   dist/registry/send/index.html   sending fleets by a code (packages/ui/send.js)
   dist/share/Gothic Fleet Registry.zip
                                   the one-file version to hand around: the same
                                   page without the site's link-preview tags and
                                   without the Play button (Play is a page of its own)

   Everything the page needs is inside it: styles, script, fonts and data. */
"use strict";
const path = require("path");
const kit = require("../../tools/lib/kit.js");
const { counts } = require("./counts.js");
const preview = require("../../tools/og/meta.js");
const { facts } = require("../../tools/og/facts.js");
const APP = require("./app.json");

const HERE = "apps/registry";
const BASE = APP.url;

/* The tab icon as SVG inside the page, so the tab fetches nothing: a dark tile,
   a light card, an orange header bar (at 16 px a hull silhouette read as a flag). */
const ICON = "data:image/svg+xml," +
  "%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3E" +
  "%3Crect%20width='64'%20height='64'%20rx='9'%20fill='%23211F20'/%3E" +
  "%3Crect%20x='9'%20y='11'%20width='46'%20height='42'%20rx='3'%20fill='%23F6F2E9'/%3E" +
  "%3Crect%20x='9'%20y='11'%20width='46'%20height='10'%20fill='%23D1792A'/%3E" +
  "%3Crect%20x='15'%20y='28'%20width='34'%20height='5'%20fill='%23211F20'/%3E" +
  "%3Crect%20x='15'%20y='39'%20width='22'%20height='5'%20fill='%23211F20'/%3E" +
  "%3C/svg%3E";

/* Hosts the badge may link to: the five tools and the source code. */
const BADGE_HOSTS = ["bfgtools.kuldare.com", "bfgtools.boarding.kuldare.com", "terrain-generator.kuldare.com",
  "bfgtools.meta.kuldare.com", "scenario-library.kuldare.com", "github.com"];
/* Outside the badge: the SVG namespace, and the published Play page, which is
   where "To phone" sends a phone when the builder runs from a disk. */
const ALLOWED = ["http://www.w3.org", "https://bfgtools.kuldare.com"];

/* The site's Content-Security-Policy. The app needs nothing from anywhere:
   connect-src 'none' means it cannot send a fleet anywhere even by mistake.
   Send frames the send page (frame-src), and that page alone may reach the relay.
   Play has its own policy (service worker, manifest, its own fetches, and the
   room relay of its Opponent's fleet, services/relay); the
   policies are written per path because Cloudflare merges same-named headers
   of several rules, and two CSPs mean the stricter wins. */
/* Visitor counts (prototype, 5.11.2026): the zone injects Cloudflare's
   cookieless Web Analytics beacon into every page a browser gets, but this
   policy blocked it, so the Registry had no counts. It now allows the beacon
   (kit.BEACON) and nothing else: the page's own code still connects nowhere
   (the build's external-address guard), only the beacon reports page loads to
   /cdn-cgi/rum. Revert this commit to go back to connect-src 'none'. */
const CSP_APP = "default-src 'none'; script-src 'unsafe-inline' " + kit.BEACON.script + "; style-src 'unsafe-inline'; img-src 'self' data:; " +
  "font-src data:; connect-src " + kit.BEACON.connect + "; frame-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";

/* The builder without a network (UX review 7.12.2026): a games room or a
   club's cellar often has none, and the page is one file. The site's copy
   registers a service worker that keeps the last page it fetched. It works
   as Play's does: the network first, so a fix shows at once, and the saved
   copy only when the network fails. It answers for the page alone - Play
   (its own worker), the send page and the relay under /send/ and the data
   file are not its business and pass it by untouched. The one-file package
   has no worker: a file on a disk needs none.
   To retire it later, publish a sw.js that unregisters itself; deleting the
   file is not enough for a browser that already has it. */
const SW_REG = '<script>if("serviceWorker" in navigator && location.protocol === "https:")' +
  'navigator.serviceWorker.register("sw.js").catch(function(){});</script>\n';
const serviceWorker = cache => `/* Gothic Fleet Registry: the builder without a network (apps/registry/build.js).
   The page is fetched from the network first - a fix shows at once - and the
   saved copy is used only when there is no network. Nothing but the page
   itself goes through here. */
const CACHE = "${cache}";
const ROOT = new URL("./", self.location).pathname;
const mine = url => url.origin === self.location.origin && (url.pathname === ROOT || url.pathname === ROOT + "index.html");
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add("./")).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf("gfr-") === 0 && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET" || !mine(new URL(req.url))) return;
  e.respondWith(fetch(req).then(r => {
    if(r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put("./", copy)); }
    return r;
  }).catch(() => caches.match("./")));
});
`;
const CSP_SEND = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; " +
  "connect-src wss://play-relay.kuldare.com; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";
const CSP_PLAY = "default-src 'none'; script-src 'self' 'unsafe-inline' " + kit.BEACON.script + "; style-src 'unsafe-inline'; img-src 'self' data:; " +
  "font-src data:; connect-src " + kit.BEACON.connect + " wss://play-relay.kuldare.com; frame-src 'self'; worker-src 'self'; manifest-src 'self'; base-uri 'none'; " +
  "form-action 'none'; frame-ancestors 'self'";
const HEADERS = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: geolocation=(), camera=(), microphone=(), payment=()

/
  Content-Security-Policy: ${CSP_APP}
  Cache-Control: public, max-age=0, must-revalidate

/index.html
  Content-Security-Policy: ${CSP_APP}
  Cache-Control: public, max-age=0, must-revalidate

/bfg_data.json
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=0, must-revalidate

/sw.js
  Cache-Control: public, max-age=0, must-revalidate

/og.png
  Cache-Control: public, max-age=604800

/send/*
  Content-Security-Policy: ${CSP_SEND}
  Cache-Control: public, max-age=0, must-revalidate

/play/*
  Content-Security-Policy: ${CSP_PLAY}
  Cache-Control: public, max-age=0, must-revalidate
`;

/* The Play controls (the button and the game row, between <!--play-->
   marks in index.html): the site has Play next to the builder; the one-file
   package does not, and they would lead to a missing file. Without #play the
   page draws no Play on the saved fleets' rows either (src/play-entry.js
   hasPlay). */
const PLAY_PARTS = /<!--play-->\n[\s\S]*?<!--\/play-->\n/g;
const PLAY_MARKS = /<!--\/?play-->\n/g;

async function build() {
  const data = kit.read("data/bfg_data.json");
  if (/<\/script/i.test(data)) throw new Error("the data contains </script");
  const n = counts(JSON.parse(data));
  const description = facts("registry").description;

  const script = await kit.bundle({
    entry: HERE + "/src/index.js", globalName: "GFR",
    define: { __APP_VERSION__: JSON.stringify(APP.version) },
  });

  let page = kit.expandIncludes(kit.read(HERE + "/index.html"), HERE);
  page = kit.fill(page, "description", description);
  page = kit.fill(page, "icon", ICON);
  page = kit.fill(page, "fonts", "<style>\n" + kit.read("packages/ui/fonts.css") + "</style>");
  page = page.replace("<!--BFGTOOLS--><!--/BFGTOOLS-->", "<!--BFGTOOLS-->" + kit.badge("registry") + "<!--/BFGTOOLS-->");
  page = kit.fill(page, "data", data);
  page = kit.fill(page, "script", "\n" + script);

  /* link preview tags (tools/og): the site only */
  const siteMeta = preview.tags("registry").trimEnd();
  if ((page.match(PLAY_PARTS) || []).length !== 2) throw new Error("the Play button and the game row were not found between their <!--play--> marks");
  const site = kit.fill(page, "site-meta", siteMeta).replace(PLAY_MARKS, "");
  const single = kit.fill(page, "site-meta", "").replace("\n\n<!--", "\n<!--");
  const shared = single.replace(PLAY_PARTS, "");
  if (/id="play(bar)?"/.test(shared)) throw new Error("the one-file package still links to Play");
  if (!site.includes('id="play"') || !site.includes('id="playbar"')) throw new Error("the site's page lost its Play controls");

  for (const [name, html] of [["index.html", site], ["Gothic Fleet Registry.html", shared]]) {
    kit.guards.ascii(html, name);
    kit.guards.controlChars(html, name);
    kit.guards.cssVars(html, name);
    const b = kit.guards.badge(html, name, BADGE_HOSTS);
    kit.guards.externalUrls(html, name, ALLOWED, b);
  }

  const sendScript = await kit.bundle({ entry: HERE + "/send/main.js", globalName: "GFS" });
  const sendPage = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Send fleets</title><style>html,body{margin:0}@media (prefers-color-scheme:dark){html{background:#1b1d20}}</style></head>
<body><div id="send"></div><script>${sendScript}</script></body></html>
`;
  kit.guards.ascii(sendPage, "send/index.html");
  kit.guards.controlChars(sendPage, "send/index.html");
  kit.guards.externalUrls(sendPage, "send/index.html", ["http://www.w3.org", "https://bfgtools.kuldare.com", "wss://play-relay.kuldare.com"]);

  /* the worker's registration goes on the site's copy only, after the guards:
     the one-file package and the page they checked stay as they are */
  /* the page's own closing tag is the last one: the scripts carry another in
     a string, for the sheet they print */
  const bodyEnd = site.lastIndexOf("</body>");
  if (bodyEnd < 0 || site.slice(bodyEnd).replace(/\s/g, "") !== "</body></html>") throw new Error("index.html: the page should end with </body></html>");
  const siteWithWorker = site.slice(0, bodyEnd) + SW_REG + site.slice(bodyEnd);

  const out = [];
  out.push(kit.write("dist/registry/send/index.html", sendPage));
  out.push(kit.write("dist/registry/index.html", siteWithWorker));
  out.push(kit.write("dist/registry/sw.js", serviceWorker("gfr-" + kit.sha(siteWithWorker).slice(0, 12))));
  out.push(kit.write("dist/registry/bfg_data.json", data));
  out.push(preview.copyImage("registry", "dist/registry"));
  out.push(kit.write("dist/registry/_headers", HEADERS));
  out.push(kit.write("dist/share/Gothic Fleet Registry.zip", kit.zip([["Gothic Fleet Registry.html", shared]])));
  return { out, counts: n };
}

module.exports = { build, CSP_APP, CSP_PLAY };

if (require.main === module) build().then(r => {
  for (const f of r.out) console.log(path.relative(kit.REPO, f).padEnd(44), kit.kB(require("fs").statSync(f).size));
}).catch(e => { console.error(e.message); process.exit(1); });
