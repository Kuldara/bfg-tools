/* The links to the scenarios' originals (src/originals.js) in Node.
   Run:  node apps/scenarios/tests/sources.js            (no network; part of npm test)
         node apps/scenarios/tests/sources.js --online   (npm run check:links: asks every address)

     EDITION   a Rulebook or Fleets citation opens the edition the Sources page names, at the page
               cited: specialist-arms.com replaces its files when a new edition comes out
     ISSUE     every Warp Rift citation has a link
     ANSWER    (--online) every address answers 200; the site took the old Rulebook file away in
               November 2026 and every rulebook scenario's link was dead until 1.1.2027 */
"use strict";
const path = require("path");
const { loadLibrary } = require("./_load.js");
const L = loadLibrary(path.join(__dirname, ".."), { names: "origLinks" });
let fails = 0;
const fail = (k, m) => { fails++; if (fails <= 40) console.log("ERROR " + k + ": " + m); };
const links = L.SC.map(s => ({ s, ls: L.origLinks(s) }));
const urls = new Map();
let books = 0, issues = 0;
for (const { s, ls } of links) {
  const src = String(s.src || "");
  ls.forEach(x => urls.set(x.url.replace(/#.*/, ""), s.id));
  for (const [rx, file, name] of [[/^RB p\. (\d+)/, /Rulebook-v1-11\.pdf#page=(\d+)$/, "Rulebook v1.11"], [/^FL p\. (\d+)/, /Fleets_WIP\.pdf#page=(\d+)$/, "Fleets v0.40"]]) {
    for (const part of src.split(" · ")) {
      const m = rx.exec(part.trim());
      if (!m) continue;
      books++;
      const hit = ls.find(x => file.test(x.url) && x.p === +m[1]);
      if (!hit) fail("EDITION", s.id + ": " + part + " has no link to " + name);
      else if (+file.exec(hit.url)[1] !== +m[1] || hit.n !== name) fail("EDITION", s.id + ": " + part + " opens " + hit.n + ", " + hit.url);
    }
  }
  if (/^Warp Rift \d+/.test(src)) { issues++; if (!ls.some(x => /warprift\d\d\.pdf#page=\d+$/.test(x.url))) fail("ISSUE", s.id + ": " + src + " has no link"); }
}
if (!books || !issues) fail("EDITION", "no citations read: books " + books + ", Warp Rift " + issues);
console.log("book citations " + books + ", Warp Rift " + issues + ", addresses " + urls.size);

(async () => {
  if (process.argv.includes("--online")) {
    const todo = [...urls.keys(), "https://specialist-arms.com/bfg/warprift/"];
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let u; (u = todo.shift());) {
        let st; try { st = (await fetch(u, { method: "HEAD", signal: AbortSignal.timeout(30000) })).status; } catch (e) { st = e.message; }
        if (st !== 200) fail("ANSWER", st + " " + u + (urls.has(u) ? "  (" + urls.get(u) + ")" : ""));
      }
    }));
  }
  console.log(fails ? "RESULT: " + fails + " errors" : "RESULT: 0 errors");
  process.exit(fails ? 1 : 0);
})();
