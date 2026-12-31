/* What a linter would say, without one: the repository's one npm dependency
   is esbuild (docs/adr/0002), and esbuild knows enough.

     - a key twice in an object literal, a comparison that is always false:
       esbuild's own warnings, over every script (kit.bundle stops on them too)
     - an import nothing uses: esbuild's TypeScript loader drops those, by its
       own scope analysis, so what it drops is the list
     - an export whose name stands nowhere else in the repository, its own
       module included
     - a relative link in the documents that leads to no file */
"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path"), cp = require("child_process");
const esbuild = require("esbuild");
const { REPO, read } = require("./kit.js");

const tracked = cp.execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { cwd: REPO, encoding: "utf8" })
  .split("\n").filter(f => f && fs.existsSync(path.join(REPO, f)));
const GENERATED = new Set(["packages/rules/domain.js"]);
const scripts = tracked.filter(f => f.endsWith(".js") && !f.startsWith("docs/") && !GENERATED.has(f));

/* The names each import line brings in: esbuild prints them in one form,
   { a, b as c } or a default or * as ns. */
function imported(code) {
  const out = new Set();
  for (const m of code.matchAll(/^import\s+([^"';]+?)\s+from\s+"([^"]+)"/gm))
    for (const part of m[1].replace(/[{}]/g, ",").split(",").map(s => s.trim()).filter(Boolean))
      out.add(part.split(/\s+as\s+/).pop() + " from " + m[2]);
  return out;
}
function unusedImports(text) {
  const made = loader => esbuild.transformSync(text, { loader, format: "esm", logLevel: "silent" }).code;
  const used = imported(made("ts"));
  return [...imported(made("js"))].filter(n => !used.has(n));
}
const warningsOf = (text, f) => esbuild.transformSync(text, { loader: "js", logLevel: "silent" }).warnings
  .map(w => f + ":" + (w.location ? w.location.line : "?") + " " + w.text);

test("the check itself: an unused import, a shadowed one, a key twice", () => {
  assert.deepEqual(unusedImports('import { a, b as c } from "./x.js";\nexport const f = a => a;\nc();'), ["a from ./x.js"]);
  assert.deepEqual(unusedImports('import { a } from "./x.js";\nexport const f = `${a}`;'), []);
  assert.equal(warningsOf("export const o = { a: 1, a: 2 };", "x").length, 1);
});

test("esbuild has nothing to warn of", () => {
  assert.deepEqual(scripts.flatMap(f => warningsOf(read(f), f)), []);
});

test("no module imports a name it does not use", () => {
  assert.deepEqual(scripts.filter(f => /^import\s/m.test(read(f))).flatMap(f => unusedImports(read(f)).map(n => f + ": " + n)), []);
});

test("no module exports a name nothing uses", () => {
  const text = tracked.filter(f => /\.(js|html|py|json|md)$/.test(f) && !f.startsWith("data/") && !GENERATED.has(f)).map(read).join("\n");
  const count = new Map();
  for (const w of text.match(/[A-Za-z_$][\w$]*/g)) count.set(w, (count.get(w) || 0) + 1);
  const dead = [];
  for (const f of scripts)
    for (const m of read(f).matchAll(/^export\s+(?:async\s+)?(?:const|let|function\*?|class)\s+([\w$]+)/gm))
      if (count.get(m[1]) === 1) dead.push(f + ": " + m[1]);
  assert.deepEqual(dead, []);
});

test("every relative link in the documents leads to a file", () => {
  const bad = [];
  for (const f of tracked.filter(f => f.endsWith(".md") && !f.startsWith("docs/history/")))
    for (const m of read(f).matchAll(/\]\(([^)\s#]+)(?:#[^)\s]*)?\)/g)) {
      if (/^[a-z]+:/i.test(m[1])) continue;
      if (!fs.existsSync(path.join(REPO, path.dirname(f), decodeURIComponent(m[1])))) bad.push(f + ": " + m[1]);
    }
  assert.deepEqual(bad, []);
});
