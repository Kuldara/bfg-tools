/* The whole test suite, one verdict.

   npm test                 everything that needs only the repository (CI runs this)
   npm run test:quick       the same without the slow runs (random fleets, layout,
                            the browser-driven checks)
   npm run check:books      the checks that compare the data and the quoted text
                            with the rulebooks; needs books/ (extractor/books.py)

   node tools/test.js --only registry,play    only the steps of these groups
   node tools/test.js --jobs 1                one step at a time (default: half the
                                              processors, 2 to 6; all of them in CI)
   node tools/test.js --list                  list the steps

   The steps that write into the repository run first, one by one: the build
   (dist/) and the ones that make a data file again. Every other step only reads,
   so they run several at a time and are printed as they finish. A new step that
   writes a file another step reads needs the writes flag.

   Verdict:
     PASS        every step passed and every Definition of Done measure is zero
     WORK LEFT   nothing is broken, but a known gap is open (a golden case marked
                 "gap", an unclassified list rule)
     FAIL        something is broken
   A known gap is planned work; a failure is not, and is never hidden as a gap. */
"use strict";
const { spawn } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");
const REPO = path.resolve(__dirname, "..");
const argv = process.argv.slice(2);
const QUICK = argv.includes("--quick"), BOOKS = argv.includes("--books");
const ONLY = (() => { const i = argv.indexOf("--only"); return i >= 0 ? argv[i + 1].split(",") : null; })();
const JOBS = (() => {
  const i = argv.indexOf("--jobs");
  if (i >= 0) return Math.max(1, parseInt(argv[i + 1], 10) || 1);
  return Math.max(2, Math.min(6, Math.floor(os.cpus().length / (process.env.CI ? 1 : 2))));
})();
const PY = process.platform === "win32" ? "python" : "python3";

/* group, name, command (run in the repository root), flags:
   setup: always run, whatever --only and --books choose;
   writes: the step writes into the repository, so nothing runs beside it;
   reproducible: it writes this file again, and the file must not change;
   long: over a minute, so it starts first and does not end the run alone;
   slow: skipped by --quick;  books: needs the rulebooks (run by --books only);
   json: the step prints a JSON report the verdict reads */
const STEPS = [
  ["build",     "build all apps",          ["node", "tools/build.js"], { setup: true }],
  ["data",      "data is reproducible",    [PY, "extractor/build_data.py"], { reproducible: "data/bfg_data.json" }],
  ["data",      "matches data/schema.json", ["node", "--test", "tools/lib/*.test.js"]],
  ["data",      "section guard",           [PY, "extractor/build_data.py", "--prove-guard"], { writes: true }],
  ["data",      "list rules vs reference", [PY, "extractor/check_reference.py"]],
  ["data",      "golden arithmetic",       [PY, "extractor/check_golden_math.py"]],
  ["data",      "pricing coverage",        [PY, "extractor/coverage.py"]],
  ["data",      "option effects",          [PY, "extractor/audit_effects.py", "--json"], { json: "effects" }],
  ["data",      "list upgrade effects",    [PY, "extractor/audit_upgrades.py", "--json"], { json: "upgrades" }],
  ["relay",     "rooms and codes",         ["node", "--test", "services/relay/worker.test.js"]],
  ["build",     "link previews current",   ["node", "tools/og.js", "--check"]],
  ["data",      "no control characters",   [PY, "tools/check_control.py"]],
  ["rules",     "domain.js is current",    ["node", "packages/rules/build.js", "--check"]],
  ["rules",     "domain",                  ["node", "packages/rules/test_domain.js"]],
  ["rules",     "symmetry",                ["node", "packages/rules/check_symmetry.js"]],
  ["registry",  "golden cases",            ["node", "apps/registry/test_golden.js", "--json"], { json: "golden" }],
  ["registry",  "validator",               ["node", "apps/registry/test_validator.js"]],
  ["registry",  "list upgrades",           ["node", "apps/registry/test_upgrades.js"]],
  ["registry",  "save and load",           ["node", "apps/registry/test_save.js"]],
  ["registry",  "save fuzzing",            ["node", "apps/registry/fuzz_save.js", "1000"]],
  ["registry",  "structure",               ["node", "apps/registry/qa_structure.js"]],
  ["registry",  "printed cards",           ["node", "apps/registry/print_check.js"]],
  ["registry",  "random fleets",           ["node", "apps/registry/stress.js"], { slow: true, long: true }],
  ["registry",  "print layout (Chrome)",   ["node", "apps/registry/layout_check.js", "--json"], { slow: true, long: true, json: "layout" }],
  ["registry",  "editable sheet (Chrome)", ["node", "apps/registry/check_editable.js"], { slow: true }],
  ["registry",  "fleet links (Chrome)",    ["node", "apps/registry/check_links.js"], { slow: true }],
  ["registry",  "to Play and back (Chrome)", ["node", "apps/registry/check_play_entry.js"], { slow: true }],
  ["registry",  "ship info (Chrome)",      ["node", "apps/registry/check_info.js"], { slow: true }],
  ["registry",  "Blood Axe escorts (Chrome)", ["node", "apps/registry/check_bloodaxe.js"], { slow: true }],
  ["registry",  "Top bar menus (Chrome)", ["node", "apps/registry/check_menus.js"], { slow: true }],
  ["registry",  "without a network (Chrome)", ["node", "apps/registry/check_offline.js"], { slow: true }],
  ["registry",  "Ork Clanz UI (Chrome)",   ["node", "apps/registry/metrics/clanz.js", "--mode=browse"], { slow: true }],
  ["play",      "rules and smoke",         ["node", "apps/play/test_play.js"]],
  ["play",      "the way in from the builder", ["node", "apps/play/check_entry.js"]],
  ["play",      "fleets into boarding",    ["node", "apps/play/test_board_link.js"]],
  ["play",      "card order and names (Chrome)", ["node", "apps/play/check_order.js"], { slow: true }],
  ["play",      "Board button (Chrome)",   ["node", "apps/play/check_board.js"], { slow: true }],
  ["play",      "Repair button (Chrome)",  ["node", "apps/play/check_repair.js"], { slow: true }],
  ["play",      "ship Actions (Chrome)",   ["node", "apps/play/check_actions.js"], { slow: true }],
  ["play",      "Young Gunz, Mob Rule (Chrome)", ["node", "apps/play/check_mob.js"], { slow: true }],
  ["play",      "every class's card at phone width (Chrome)", ["node", "apps/play/check_cards.js"], { slow: true }],
  ["play",      "page walks (Chrome)", ["node", "apps/play/test_walk.js"], { slow: true }],
  ["boarding",  "ships.json is current",   [PY, "apps/boarding/build_ships.py"], { reproducible: "apps/boarding/src/ships.json" }],
  ["boarding",  "engine",                  ["node", "apps/boarding/test_engine.js"]],
  ["boarding",  "tables as on the cards",  ["node", "apps/boarding/test_tables.js"]],
  ["boarding",  "fuzz",                    ["node", "apps/boarding/test_fuzz.js"]],
  ["boarding",  "page walks (Chrome)",     ["node", "apps/boarding/test_page.js"], { slow: true }],
  ["boarding",  "Berzerker Tide (Chrome)", ["node", "apps/boarding/check_tide.js"], { slow: true }],
  ["scenarios", "bookkeeping",             ["node", "apps/scenarios/tests/bookkeeping.js"]],
  ["scenarios", "sizes",                   ["node", "apps/scenarios/tests/sizes.js"]],
  ["scenarios", "terrain",                 ["node", "apps/scenarios/tests/terrain.js"]],
  ["scenarios", "map measurements",        ["node", "apps/scenarios/tests/measurements.js"]],
  ["scenarios", "front page",              ["node", "apps/scenarios/tests/front.js"]],
  ["scenarios", "links to the originals",  ["node", "apps/scenarios/tests/sources.js"]],
  ["scenarios", "in-page tests (Chrome)",  ["node", "apps/scenarios/tests/in_page.js"], { slow: true }],
  ["build",     "sites under their headers (Chrome)", ["node", "tools/check_headers.js"], { slow: true }],
  ["build",     "text contrast, size, layout shift (Chrome)", ["node", "tools/check_ux.js"], { slow: true, long: true }],
  ["build",     "in-page help, Registry and Play (Chrome)", ["node", "tools/check_help.js", "--part", "play"], { slow: true, long: true }],
  ["build",     "in-page help, the other pages (Chrome)", ["node", "tools/check_help.js", "--part", "pages"], { slow: true, long: true }],
  ["books",     "profiles re-extracted",   [PY, "extractor/extract.py"], { books: true, reproducible: "extractor/profiles_raw.json" }],
  ["books",     "lists re-extracted",      [PY, "extractor/lists.py"], { books: true, reproducible: "extractor/lists_raw.json" }],
  ["books",     "profiles vs Fleets PDF",  [PY, "extractor/check_profiles.py"], { books: true }],
  ["books",     "data vs Fleets PDF",      [PY, "extractor/audit.py"], { books: true }],
  ["books",     "quoted sentences",        [PY, "extractor/check_quotes.py"], { books: true }],
  ["books",     "page references",         [PY, "extractor/check_pages.py"], { books: true }],
  ["books",     "card texts' pages",       [PY, "extractor/check_card_pages.py"], { books: true }],
  ["books",     "cited pages",             [PY, "extractor/check_cited_pages.py"], { books: true }],
  ["books",     "scenario page refs",      [PY, "apps/scenarios/tests/page_audit.py"], { books: true }],
];

if (argv.includes("--list")) {
  for (const [g, n, c, f = {}] of STEPS) console.log(`${g.padEnd(10)} ${n.padEnd(26)} ${c.join(" ")}${f.slow ? "  [slow]" : ""}${f.books ? "  [books]" : ""}`);
  process.exit(0);
}

const ENV = Object.assign({}, process.env, { PYTHONIOENCODING: "utf-8" });
const json = {};
const broken = [];
const read = p => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null);

/* One command to its end: { status, out, error }. A step that hangs (a browser
   page that stopped answering under a heavy machine load did once) fails after
   its limit instead of stopping the run; its own headless Chrome goes with it
   (checked on Windows). */
function run(cmd, limit) {
  return new Promise(done => {
    const parts = [], t0 = Date.now();
    const p = spawn(cmd[0], cmd.slice(1), { cwd: REPO, env: ENV, timeout: limit, stdio: ["ignore", "pipe", "pipe"] });
    p.stdout.on("data", d => parts.push([0, d]));
    p.stderr.on("data", d => parts.push([1, d]));
    p.on("error", e => done({ status: null, out: "", error: e.message }));
    p.on("close", status => {
      const text = k => Buffer.concat(parts.filter(x => x[0] === k).map(x => x[1])).toString("utf8");
      const late = status === null && Date.now() - t0 >= limit;
      done({ status, out: text(0) + text(1), error: late ? "did not finish in " + limit / 60000 + " min" : status === null ? "was killed" : null });
    });
  });
}

/* Runs a step, prints its line and keeps its verdict; true when it passed. */
async function step([group, name, cmd, flags = {}]) {
  const before = flags.reproducible ? read(path.join(REPO, flags.reproducible)) : null;
  const t0 = Date.now();
  const r = await run(cmd, (flags.slow ? 30 : 15) * 60000);
  const out = r.out;
  let ok = r.status === 0;
  let note = r.error || out.trim().split("\n").filter(l => l.trim()).pop() || "";
  if (flags.json) {
    try { json[flags.json] = JSON.parse(out.slice(out.indexOf("{"))); } catch (e) { json[flags.json] = null; }
    /* these report known gaps as data; their verdict is read from the report */
    if (flags.json === "golden" || flags.json === "effects") ok = r.status === 0 || json[flags.json] != null;
    if (json[flags.json]) note = "";
    else if (ok) { ok = false; note = "its JSON report could not be read"; }
  }
  if (flags.reproducible && before !== null && read(path.join(REPO, flags.reproducible)) !== before) {
    ok = false; note = flags.reproducible + " changed when rebuilt: it was not up to date";
  }
  console.log(`  ${group.padEnd(10)} ${name.padEnd(26)} ${(ok ? "ok" : "FAILED").padEnd(7)} ${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s  ${note.slice(0, 50)}`);
  if (!ok) broken.push([group + " / " + name, note.slice(0, 100)]);
  /* a failed step shows the end of what it printed: in CI there is no other way to see it */
  if (!ok) out.trim().split("\n").slice(-30).forEach(l => console.log("      | " + l.slice(0, 200)));
  return ok;
}

async function main() {
  const T0 = Date.now();
  console.log("BFG Tools test suite" + (QUICK ? " (quick)" : "") + (BOOKS ? " (books)" : "") + ", " + JOBS + " at a time");
  console.log("=".repeat(70));
  const chosen = STEPS.filter(([group, , , f = {}]) => f.setup || (BOOKS === !!f.books && (!ONLY || ONLY.includes(group))));
  const skipped = chosen.filter(([, , , f = {}]) => QUICK && f.slow);
  for (const [group, name] of skipped) console.log(`  ${group.padEnd(10)} ${name.padEnd(26)} skipped (--quick)`);
  const todo = chosen.filter(s => !skipped.includes(s));
  const writes = ([, , , f = {}]) => !!(f.setup || f.writes || f.reproducible);
  let built = true;
  for (const s of todo.filter(writes)) {
    const ok = await step(s);
    if (!ok && s[0] === "build") { built = false; break; }   /* nothing after a failed build says anything */
  }
  if (built) {
    const queue = todo.filter(s => !writes(s)).sort((a, b) => !!(b[3] || {}).long - !!(a[3] || {}).long);
    await Promise.all(Array.from({ length: JOBS }, async () => { while (queue.length) await step(queue.shift()); }));
  }
  console.log(`  ${((Date.now() - T0) / 1000).toFixed(0)} s in all`);

  /* ---- Definition of Done (apps/registry/docs/definition-of-done.md) ----- */
  const m = {};
  if (!BOOKS) {
    /* a measure is here when its step ran: a full run takes them all (a step
       without a readable report has failed), --quick and --only take some */
    const { golden: g, effects: e, upgrades: u, layout: lay } = json;
    if (g) {
      m.golden_failures = g.fail || 0;
      m.golden_gaps = g.gap_open || 0;
      m.fleet_golden_failures = g.fleet_fail || 0;
      m.fleet_golden_gaps = g.fleet_gap_open || 0;
      m.surface_disagreements = g.surface_disagreements || 0;
      if (g.fail) broken.push(["golden", "cases failing: " + (g.cases || []).filter(c => c.status !== "gap" && (c.points || c.profile || c.surfaces)).map(c => c.id).join(", ").slice(0, 80)]);
      if (g.fleet_fail) broken.push(["golden (fleets)", "fleet cases failing"]);
    }
    if (e) {
      m.effect_queue_open = e.queue_open || 0;
      m.invalid_acks = e.invalid_acks || 0;
      if (m.invalid_acks) broken.push(["option effects", m.invalid_acks + " invalid rows in reference/options.json"]);
    }
    if (u) m.upgrade_effect_open = u.open || 0;
    /* list rules the reference has not classified */
    let open = 0, generalOpen = 0;
    for (const f of fs.readdirSync(path.join(REPO, "reference")).filter(f => /^\d\d_.*\.json$/.test(f))) {
      const ref = JSON.parse(fs.readFileSync(path.join(REPO, "reference", f), "utf8"));
      for (const r of ref.rules || []) if (r.status === "gap" || r.status === "not_shown") ref.scope === "general" ? generalOpen++ : open++;
    }
    m.unclassified_rules = open;
    m.general_rules_open = generalOpen;
    if (lay) {
      m.print_overflows = lay.print_overflows;
      m.unreadable_print_cases = lay.unreadable_print_cases;
    }
    console.log("=".repeat(70));
    console.log("Definition of Done" + (QUICK || ONLY ? " (the measures of the steps that ran)" : ""));
    for (const [k, v] of Object.entries(m)) console.log(`  ${k.padEnd(26)} ${v}${v === 0 ? "" : "  <-"}`);
    if (lay) console.log(`  print: smallest text ${lay.min_pt} pt, floor ${lay.floor_pt} pt (${lay.cards} cards)`);
  }
  const workLeft = Object.values(m).some(v => v !== 0);
  console.log("=".repeat(70));
  if (broken.length) {
    console.log("VERDICT: FAIL");
    for (const [n, why] of broken) console.log(`  ${n}: ${why}`);
    process.exit(1);
  }
  console.log(workLeft ? "VERDICT: WORK LEFT (see the measures marked <-)" : "VERDICT: PASS");
  process.exit(0);
}
main();
