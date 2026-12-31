/* ARCHITECTURE.md names every module of the Registry and Play: it is the first
   page anyone new to the repository reads. And the imports go the way it says:
   apps use packages, never each other; Play's record of the game knows nothing
   of the screen that draws it. node --test tools/lib/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs"), path = require("path");
const REPO = path.resolve(__dirname, "..", "..");
const text = fs.readFileSync(path.join(REPO, "ARCHITECTURE.md"), "utf8");

for (const [app, from, to] of [["registry", "## The Registry, inside", "## Play, inside"], ["play", "## Play, inside", "## Testing"]])
  test("the module table of " + app + " is complete", () => {
    const part = text.slice(text.indexOf(from), text.indexOf(to));
    const files = fs.readdirSync(path.join(REPO, "apps", app, "src")).filter(f => f.endsWith(".js"));
    assert.deepStrictEqual(files.filter(f => !part.includes("`" + f + "`")), []);
    const named = [...part.matchAll(/^\| (.*?) \|/gm)].flatMap(m => [...m[1].matchAll(/`([\w-]+\.js)`/g)].map(x => x[1]));
    assert.deepStrictEqual(named.filter(f => !files.includes(f)), []);
  });

/* [importing file, imported file] of every module under apps/<app>/src and packages/ */
const listJs = d => fs.readdirSync(path.join(REPO, d), { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? listJs(d + "/" + e.name) : e.name.endsWith(".js") ? [d + "/" + e.name] : []);
const edges = listJs("packages").concat(fs.readdirSync(path.join(REPO, "apps")).filter(a => fs.existsSync(path.join(REPO, "apps", a, "src"))).flatMap(a => listJs("apps/" + a + "/src")))
  .flatMap(f => [...fs.readFileSync(path.join(REPO, f), "utf8").matchAll(/^(?:import|export)\b[^"';]*?from\s+"(\.[^"]+)"|\brequire\("(\.[^"]+)"\)/gm)]
    .map(m => [f, path.posix.join(path.posix.dirname(f), m[1] || m[2])]));

test("apps import packages and themselves, packages only packages", () => {
  const ALLOWED = [
    "apps/play/src/board.js -> apps/boarding/src/play-link.js",   /* the format of what Play hands to Boarding: its header says why */
    "packages/rules/build.js -> tools/lib/kit.js",
  ];
  assert.ok(edges.length > 300, "the imports were read");
  const home = f => f.split("/").slice(0, f.startsWith("apps/") ? 2 : 1).join("/");
  assert.deepStrictEqual(edges.filter(([a, b]) => home(a) !== home(b) && !b.startsWith("packages/")).map(e => e.join(" -> ")).filter(e => !ALLOWED.includes(e)), []);
});

test("Play's record of the game does not depend on the screen", () => {
  const RECORD = ["state", "storage", "helpers", "setup", "fleet-document", "game-state", "derived"].map(m => "apps/play/src/" + m + ".js");
  assert.deepStrictEqual(edges.filter(([a, b]) => RECORD.includes(a) && b.startsWith("apps/play/src/") && !RECORD.includes(b)).map(e => e.join(" -> ")), []);
});
