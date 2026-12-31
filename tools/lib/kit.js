/* Build helpers shared by the apps' build.js files: reading and writing,
   @@include expansion, bundling with esbuild, the BFG Tools badge, a
   deterministic one-file ZIP, and the guards every published page passes. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto");
const freeNames = require("./free-names.js");

const REPO = path.resolve(__dirname, "..", "..");
const DIST = path.join(REPO, "dist");
const abs = p => (path.isAbsolute(p) ? p : path.join(REPO, p));

const read = p => fs.readFileSync(abs(p), "utf8");
const readBytes = p => fs.readFileSync(abs(p));
function write(p, content) {
  const f = abs(p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
  return f;
}
const copy = (from, to) => write(to, readBytes(from));

/* Every line "@@include <path>" becomes that file (relative to baseDir), as is. */
function expandIncludes(text, baseDir) {
  return text.split("\n").map(ln => {
    const m = /^@@include (\S+)$/.exec(ln);
    if (!m) return ln;
    const part = read(path.join(baseDir, m[1]));
    if (!part.endsWith("\n")) throw new Error(m[1] + " must end with a newline");
    return part.slice(0, -1);
  }).join("\n");
}

/* Replaces the marker <!--@name--> exactly `count` times. The value goes in
   as is (no $-patterns), which matters for code and data. */
function fill(text, name, value, count = 1) {
  const mark = "<!--@" + name + "-->";
  const n = text.split(mark).length - 1;
  if (n !== count) throw new Error(`marker ${mark}: found ${n}, expected ${count}`);
  return text.split(mark).join(value);
}

/* One self-contained script from an ES module entry. charset ascii keeps the
   page pure ASCII whatever the source contains; the global name exposes the
   module's exports to the page tools (card printing, layout checks).

   Every name the script takes from the global scope must be the browser's
   (tools/lib/free-names.js), or one that pageGlobals lists: a name the page's
   other scripts declare. Anything else is a ReferenceError in a browser - a
   forgotten import, which esbuild bundles without a word - and the build
   stops on it. */
async function bundle({ entry, globalName, define = {}, pageGlobals = [] }) {
  const esbuild = require("esbuild");
  const options = {
    entryPoints: [abs(entry)], bundle: true, write: false, format: "iife", globalName,
    charset: "ascii", legalComments: "none", platform: "browser",
    define, logLevel: "silent",
  };
  const r = await esbuild.build(options);
  /* a key twice in one object, a comparison that is always false: never meant */
  if (r.warnings.length) throw new Error(entry + ":\n" + r.warnings.map(w => `  ${w.location ? w.location.file + ":" + w.location.line : ""} ${w.text}`).join("\n"));
  /* esbuild prints an escaped control character ("\u0001", the separator of
     saved-fleet keys) as the raw byte. Raw control characters can only stand
     inside string, template or regex literals, where the escape means the
     same, so they go back to escapes; the page guards reject raw ones. */
  const js = r.outputFiles[0].text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g,
    c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
  if (/<\/script/i.test(js)) throw new Error(entry + ": the bundle contains </script");
  const unknown = (await freeNames.ofBundle(options, js)).filter(f => !freeNames.allowed(f.name) && !pageGlobals.includes(f.name));
  if (unknown.length) throw new Error(freeNames.report(entry, unknown));
  return js;
}

/* The named fonts of packages/ui/fonts/ as one <style> for a page's head. */
const fonts = names => "<style>\n" + names.map(n => read("packages/ui/fonts/" + n + ".css")).join("") + "</style>";

/* The badge into its place on a page: between its two marks in index.html. */
function placeBadge(page, here) {
  const [OPEN, CLOSE] = ["<!--BFGTOOLS-->", "<!--/BFGTOOLS-->"];
  if (page.split(OPEN + CLOSE).length !== 2) throw new Error(here + ": the place of the BFG Tools badge must appear once");
  return page.split(OPEN + CLOSE).join(OPEN + badge(here) + CLOSE);
}
/* Where the badge leads: every published tool (apps/<app>/app.json) and the source. */
const badgeHosts = () => new Set(["github.com"].concat(fs.readdirSync(abs("apps")).map(a => path.join("apps", a, "app.json"))
  .filter(f => fs.existsSync(abs(f))).map(f => new URL(JSON.parse(read(f)).url).hostname)));

function badge(here) {
  const html = read("packages/ui/tools-badge.html").replace(/\r\n/g, "\n").replace(/\n+$/, "");
  if (html.split("__HERE__").length !== 2) throw new Error("tools-badge.html: __HERE__ must appear once");
  return "\n" + html.replace("__HERE__", here) + "\n" + holiday() + "\n";
}

/* The holiday touch (packages/ui/holiday.js): its styles and its script. It
   comes with the badge; a page whose badge is not made here adds it itself,
   after the badge. */
function holiday() {
  const part = f => read("packages/ui/" + f).replace(/\r\n/g, "\n").replace(/\n+$/, "");
  return "<style>\n" + part("holiday.css") + "\n</style>\n<script>\n" + part("holiday.js") + "\n</script>";
}

/* ---------------------------------------------------------------- guards */
const guards = {
  /* Pure ASCII: the file stays readable even when served without a charset. */
  ascii(page, name) {
    const bad = [...new Set([...page].filter(c => c.charCodeAt(0) > 127))];
    if (bad.length) throw new Error(`${name}: non-ASCII characters ${bad.slice(0, 8).map(c => "U+" + c.charCodeAt(0).toString(16)).join(" ")}`);
  },
  /* A control character does not show when the code is read; it just breaks
     things (a NUL once reached a release this way). */
  controlChars(page, name) {
    const bad = [...new Set([...page].filter(c => { const k = c.charCodeAt(0); return (k < 32 && k !== 9 && k !== 10 && k !== 13) || k === 127; }))];
    if (bad.length) throw new Error(`${name}: control characters ${bad.map(c => "0x" + c.charCodeAt(0).toString(16)).join(" ")}`);
  },
  /* An undefined CSS variable is not an error to a browser: the property just
     drops, and in one theme the text became white on white. */
  cssVars(page, name) {
    /* var(--x, fallback) has a value either way; a variable the script sets
       with style.setProperty("--x", ...) is defined at run time */
    const used = new Set([...page.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)\s*\)/g)].map(m => m[1]));
    const defined = new Set([...page.matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)].map(m => m[1])
      .concat([...page.matchAll(/setProperty\(\s*["'](--[A-Za-z0-9_-]+)["']/g)].map(m => m[1])));
    const bad = [...used].filter(v => !defined.has(v)).sort();
    if (bad.length) throw new Error(`${name}: CSS variables used but never defined: ${bad.join(", ")}`);
  },
  /* The badge links to the sister tools: only these hosts, only as links that
     open in a new tab (an unsaved fleet must not be navigated away from). */
  badge(page, name) {
    const blocks = page.match(/<!--BFGTOOLS-->[\s\S]*?<!--\/BFGTOOLS-->/g) || [];
    if (blocks.length !== 1) throw new Error(`${name}: the BFG Tools badge must appear exactly once`);
    const b = blocks[0];
    const links = b.match(/<a [^>]*>/g) || [];
    const found = new Set([...b.matchAll(/https?:\/\/([a-zA-Z0-9.\-]+)/g)].map(m => m[1]));
    const want = badgeHosts();
    const diff = [...found].filter(h => !want.has(h)).concat([...want].filter(h => !found.has(h)));
    if (diff.length) throw new Error(`${name}: badge hosts differ: ${diff.join(", ")}`);
    if (links.length !== want.size || !links.every(a => a.includes('target="_blank"') && a.includes('rel="noopener"')))
      throw new Error(`${name}: every badge link must open in a new tab`);
    if ((b.match(/https?:\/\//g) || []).length !== links.length) throw new Error(`${name}: an address in the badge outside a link`);
    return b;
  },
  /* Nothing is fetched from anywhere: only the listed origins may appear
     outside the badge (the SVG namespace, the page's own address). */
  externalUrls(page, name, allowed, badgeBlock = "") {
    const rest = badgeBlock ? page.split(badgeBlock).join("") : page;
    const found = [...new Set([...rest.matchAll(/https?:\/\/[a-zA-Z0-9.\-]+/g)].map(m => m[0]))];
    const bad = found.filter(u => !allowed.includes(u)).sort();
    if (bad.length) throw new Error(`${name}: external addresses in the page: ${bad.join(", ")}`);
  },
  /* What every published page passes. allowed: the origins it may name outside
     the badge; ascii: nothing but ASCII either. */
  page(page, name, allowed, { ascii = false } = {}) {
    if (ascii) guards.ascii(page, name);
    guards.controlChars(page, name);
    guards.cssVars(page, name);
    guards.externalUrls(page, name, allowed, guards.badge(page, name));
  },
};

/* ------------------------------------------------------------------- zip */
/* A ZIP of deflated files with a fixed timestamp, so the same build gives a
   byte-identical package. entries: [[name, string or Buffer], ...] */
function zip(entries) {
  const DOS_TIME = 0, DOS_DATE = (0 << 9) | (1 << 5) | 1;   /* 1980-01-01 00:00 */
  const locals = [], centrals = [];
  let offset = 0;
  for (const [name, content] of entries) {
    const data = Buffer.isBuffer(content) ? content : Buffer.from(content, "utf8");
    const comp = zlib.deflateRawSync(data, { level: 9 });
    const crc = zlib.crc32(data) >>> 0;
    const nameBuf = Buffer.from(name, "utf8");
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0, 6);
    local.writeUInt16LE(8, 8); local.writeUInt16LE(DOS_TIME, 10); local.writeUInt16LE(DOS_DATE, 12);
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE((3 << 8) | 20, 4); central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8); central.writeUInt16LE(8, 10); central.writeUInt16LE(DOS_TIME, 12);
    central.writeUInt16LE(DOS_DATE, 14); central.writeUInt32LE(crc, 16); central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(data.length, 24); central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30); central.writeUInt16LE(0, 32); central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36); central.writeUInt32LE((0o100644 << 16) >>> 0, 38); central.writeUInt32LE(offset, 42);
    locals.push(local, nameBuf, comp);
    centrals.push(central, nameBuf);
    offset += local.length + nameBuf.length + comp.length;
  }
  const cd = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(0, 4); end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16); end.writeUInt16LE(0, 20);
  return Buffer.concat([...locals, cd, end]);
}

/* ------------------------------------------------------------- _headers */
/* A site's HTTP headers (Cloudflare Workers static assets read _headers):
   the same safety headers on every file, the page's Content-Security-Policy,
   a charset on the HTML (a page served without one once showed mojibake),
   HTML always revalidated so a release shows at once, and the link preview
   image cached for a week (its address carries a content hash). */
function siteHeaders(csp, extra = "") {
  const page = `  Content-Type: text/html; charset=utf-8
  Cache-Control: public, max-age=0, must-revalidate
`;
  return `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: geolocation=(), camera=(), microphone=(), payment=()
  Content-Security-Policy: ${csp}

/
${page}
/index.html
${page}
/og.png
  Cache-Control: public, max-age=604800
` + extra;
}

/* Cloudflare Web Analytics: the zone injects its cookieless beacon into the
   pages a browser gets (a request without a browser's Accept and user agent,
   curl's, gets the page without it), and the visitor counts come from it.
   The CSPs of Boarding, Scenario Library, the Battlezone Generator, and since
   5.11.2026 the Registry and Play allow it, and since 7.12.2026 the Meta
   Almanac's (made in its private project). The beacon reports to the site's own
   /cdn-cgi/rum, hence 'self'. */
const BEACON = { script: "https://static.cloudflareinsights.com", connect: "'self' https://cloudflareinsights.com" };

/* A page's Content-Security-Policy. Everything a page needs is inside it, so
   the policy allows its own inline code and styles, data: images and fonts,
   the site's own images and the beacon - and nothing else. more adds sources
   to a directive, or a directive: { "script-src": "'self'" }. */
function csp(more = {}) {
  const p = { "default-src": "'none'", "script-src": "'unsafe-inline' " + BEACON.script, "style-src": "'unsafe-inline'",
    "img-src": "'self' data:", "font-src": "data:", "connect-src": BEACON.connect,
    "base-uri": "'none'", "form-action": "'none'", "frame-ancestors": "'self'" };
  for (const [k, v] of Object.entries(more)) p[k] = p[k] ? p[k] + " " + v : v;
  return Object.entries(p).map(([k, v]) => k + " " + v).join("; ");
}

/* A site's page asks for its service worker (sw.js beside it); a file opened
   from a disk has none. */
const REGISTER_WORKER = '<script>if("serviceWorker" in navigator && location.protocol === "https:")' +
  'navigator.serviceWorker.register("sw.js").catch(function(){});</script>\n';

const sha = s => crypto.createHash("sha256").update(s).digest("hex");
const kB = n => (n / 1024).toFixed(0).padStart(6) + " kB";

module.exports = { REPO, DIST, abs, read, readBytes, write, copy, expandIncludes, fill, bundle, fonts, placeBadge, holiday, guards, zip, sha, kB, siteHeaders, csp, BEACON, REGISTER_WORKER };
