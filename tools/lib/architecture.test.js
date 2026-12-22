/* ARCHITECTURE.md names every module of the Registry and Play: it is the first
   page anyone new to the repository reads. node --test tools/lib/ */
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
