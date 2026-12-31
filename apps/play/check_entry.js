/* Gothic Fleet Play - the way in (8.12.2026): the BUILT page in a Node vm,
   opened at the addresses the Registry's buttons use.

   The owner's report (8.12.2026): "it is confusing that you click and a game
   is in progress, and it goes to the one in progress", and the fleet had to
   be chosen in the builder and again on Play's first screen. What is claimed
   here:

   - Play on a fleet (#new, #new=s:<id>) always opens THAT fleet's set-up;
   - a game in progress is untouched until the new one starts, and has its
     own way back (Resume, or the page opened with no fleet named);
   - the first screen is a list of fleets, one row a fleet, a tap a set-up;
   - nothing on the way asks "are you sure", and nothing is erased by a tap.

     node apps/play/check_entry.js      (npm run build first) */
"use strict";
const fs = require("fs");
const smoke = require("./smoke_play.js");
const { boot, saved, strip, BUILT } = smoke;

let pass = 0, fail = 0;
function check(name, ok, detail){
  if(ok){ pass++; if(process.argv.includes("-v")) console.log("  ok   " + name); return; }
  fail++; console.log("  FAIL " + name + (detail !== undefined ? "  -- " + (typeof detail === "string" ? detail : JSON.stringify(detail)) : ""));
}
if(!fs.existsSync(BUILT)){ console.log("FAIL the built page is missing (npm run build): " + BUILT); process.exit(1); }
const html = fs.readFileSync(BUILT, "utf8");

const KEY_PLAY = "gothic-fleet-play-v1", KEY_NEXT = "gothic-fleet-play-next", KEY_BUILDER = "gothic-fleet-registry-v1", KEY_LIB = "gothic-fleet-registry-saves-v1";
const DATA = boot(html).DATA;
const IN = DATA.lists.find(x => /^Imperial Navy . Gothic Sector$/.test(x.nm));
const CH = DATA.lists.find(x => /^Chaos . Black Crusade$/.test(x.nm));
const docA = () => ({ schemaVersion: 4, ln: IN.nm, limit: 1500, units: [saved(IN, /^Admiral$/, /^Fleet-Admiral \(Ld 8\)$/), saved(IN, /^Cruisers$/, /^Lunar class cruiser$/), saved(IN, /^Cruisers$/, /^Lunar class cruiser$/)] });
const docB = () => ({ schemaVersion: 4, ln: CH.nm, limit: 1500, units: [saved(CH, /^Chaos Warmaster$/, /^Chaos Warmaster/), saved(CH, /^Cruisers$/, /^Murder/), saved(CH, /^Cruisers$/, /^Murder/)] });
const save = (id, name, d) => ({ id: id, name: name, ln: d.ln, limit: d.limit, units: d.units, pts: 0, saved: "2026-12-08" });
/* the builder as the player left it: Club night open (saved, unchanged) and
   a Chaos fleet in the library */
const device = () => ({
  [KEY_BUILDER]: JSON.stringify(docA()),
  [KEY_LIB]: JSON.stringify({ v: 1, saves: [save("sA", "Club night", docA()), save("sB", "Black fleet", docB())], open: { [IN.nm]: "sA" } }),
});
let confirms = 0;
/* the page opened at an address; hash "" is the page opened by itself */
function page(store, hash, session){
  const pg = boot(html, store, { hash: hash || "", session: session || {} });
  pg.ctx.confirm = () => { confirms++; return false; };
  const raw = pg.P;
  pg.P = src => { try{ return raw(src); }catch(e){ check("the page does not throw at: " + String(src).replace(/\s+/g, " ").slice(0, 70), false, String(e && e.stack || e).split("\n").slice(0, 3).join(" | ")); return ""; } };
  /* a tap, as the page's own click listener takes it */
  pg.tap = (act, arg) => { pg.ctx.__tap = { act: act, arg: arg == null ? null : String(arg) };
    pg.P(`V.guardUntil = 0; (() => { const t = __tap; const el = { disabled: false, getAttribute: k => k === "data-act" ? t.act : k === "data-arg" ? t.arg : null, hasAttribute: k => k === "data-arg" && t.arg != null,
      getBoundingClientRect: () => ({ top: 0, height: 0 }), classList: { contains: () => false } }; el.closest = q => q === "[data-act]" ? el : null; __fire("click", { target: el, preventDefault(){} }); })()`); };
  return pg;
}
const rec = (store, key) => { try{ return JSON.parse(store[key] || "null"); }catch(e){ return null; } };
/* every ship its Leadership, then Start */
const START = `rollAllLd(false); U.forEach((x, i) => { if(x.R.kind === "ship" && G.st[i].ld == null) setLd(i, 7); }); act("start", null);`;

/* ------------------------------------------------ a device with no game --- */
{
  const store = device(), pg = page(store, "#new"), P = pg.P;
  check("#new opens the set-up of the fleet open in the builder", P(`V.screen`) === "setup" && P(`G.ln`) === IN.nm && P(`G.started`) === false, [P(`V.screen`), P(`G && G.ln`)]);
  check("... under the name it is saved by", P(`G.name`) === "Club night" && /Club night/.test(strip(P(`renderSetup()`))), P(`G.name`));
  check("... the address loses the request, so a reload does not ask again", pg.ctx.location.hash === "", pg.ctx.location.hash);
  check("... the set-up is kept as a set-up, not as a game", !!rec(store, KEY_NEXT) && !rec(store, KEY_PLAY), Object.keys(store));
  check("... its top bar has the way to the builder and to the fleets, and no Exit that forgets", /data-act="fleets"/.test(P(`renderSetup()`)) && !/data-act="newgame"/.test(P(`renderSetup()`)) && !/>Exit</.test(P(`renderSetup()`)));
  P(START);
  const g = rec(store, KEY_PLAY);
  check("Start makes the set-up the game", P(`V.screen`) === "roster" && !!g && g.started === true && typeof g.t0 === "number" && g.name === "Club night" && !rec(store, KEY_NEXT), [P(`V.screen`), g && g.started, Object.keys(store)]);
  check("... the game goes by the fleet's name on the roster and in the menu", /Club night/.test(strip(P(`renderRoster()`))) && /Club night/.test(strip(P(`renderMenu()`))), strip(P(`renderMenu()`)).slice(0, 120));
  check("... Start cannot be undone into a second record", P(`UNDO.length`) === 0);
}

/* ------------------------------------- a Chaos game is in progress ------- */
function withGame(){
  const store = device();
  const pg = page(store, "#new=s:sB");
  pg.P(START); pg.P(`act("newturn", null); act("newturn", null);`);
  return store;
}
{
  const store = withGame(), game0 = store[KEY_PLAY];
  check("#new=s:<id> opens a saved fleet's set-up by its id", (rec(store, KEY_PLAY) || {}).ln === CH.nm && rec(store, KEY_PLAY).name === "Black fleet" && rec(store, KEY_PLAY).src === "saved", (rec(store, KEY_PLAY) || {}).name);

  /* the reported fault: Play on the Imperial fleet landed in the Chaos game */
  const pg = page(store, "#new"), P = pg.P;
  check("with a game in progress, Play on another fleet opens THAT fleet's set-up", P(`V.screen`) === "setup" && P(`G.ln`) === IN.nm, [P(`V.screen`), P(`G && G.ln`)]);
  check("... and the game in progress is untouched", store[KEY_PLAY] === game0);
  const su = strip(P(`renderSetup()`));
  check("... the set-up says what Start ends, by name and turn", /Start ends the game in progress: Black fleet, turn \d+/.test(su), su.slice(0, 260));
  P(`act("ld", 2, 9)`);

  /* the page opened by itself: the game, not somebody's set-up */
  const alone = page(store, "");
  check("the page opened with no fleet named resumes the game in progress", alone.P(`V.screen`) === "roster" && alone.P(`G.ln`) === CH.nm, [alone.P(`V.screen`), alone.P(`G && G.ln`)]);
  /* ... but a reload of the tab that is at the set-up stays there */
  const session = {}; const tab = page(store, "#new", session);
  const again = page(store, "", session);
  check("a reload of the tab at a set-up opens the set-up again", tab.P(`V.screen`) === "setup" && again.P(`V.screen`) === "setup" && again.P(`G.ln`) === IN.nm, [again.P(`V.screen`), again.P(`G && G.ln`)]);
  const res = page(store, "#resume", session);
  check("#resume opens the game in progress, though the tab was at a set-up", res.P(`V.screen`) === "roster" && res.P(`G.ln`) === CH.nm && res.ctx.location.hash === "", [res.P(`V.screen`), res.P(`G && G.ln`)]);
  check("... and a reload after it stays in the game", page(store, "", session).P(`V.screen`) === "roster");
  check("Play on the same fleet again continues its set-up: the Leadership picked is still there", again.P(`G.st[2].ld`) === 9, again.P(`G.st[2].ld`));

  /* the builder's fleet has changed: a new set-up, not the old one */
  const d2 = docA(); d2.units.pop(); store[KEY_BUILDER] = JSON.stringify(d2);
  const changed = page(store, "#new");
  check("... a fleet changed in the builder gets a new set-up", changed.P(`G.st.length`) === 2, changed.P(`G.st.length`));
  store[KEY_BUILDER] = JSON.stringify(docA());

  /* Start: only now does the old game go */
  const fin = page(store, "#new");
  fin.P(START);
  check("Start replaces the game in progress, and only Start", (rec(store, KEY_PLAY) || {}).ln === IN.nm && rec(store, KEY_PLAY).started === true && !rec(store, KEY_NEXT), [(rec(store, KEY_PLAY) || {}).ln, Object.keys(store)]);
}

/* ---------------------------------------------- the first screen --------- */
{
  const store = withGame(), game0 = store[KEY_PLAY];
  const pg = page(store, "#pick"), P = pg.P;
  const load = P(`renderLoad()`), text = strip(load);
  check("#pick opens the fleets, whatever is in progress", P(`V.screen`) === "load", P(`V.screen`));
  check("the first screen names the game in progress and offers Resume", /Game in progress/.test(text) && /Black fleet/.test(text) && /turn 3/.test(text) && /data-act="resume"/.test(load), text.slice(0, 200));
  check("... it is a list to tap: no select, no second Start button", !/<select/.test(load) && !/data-act="startpick"/.test(load) && (load.match(/data-act="playrow"/g) || []).length === 2, (load.match(/data-act="playrow"[^>]*>/g) || []).join(" "));
  check("... a fleet that is saved and open in the builder is one row, not two", (text.match(/Club night/g) || []).length === 1 && /open in the builder/.test(text), text.slice(0, 400));
  check("... the page is not called a prototype", !/prototype/i.test(text), text.slice(0, 80));
  check("... sending is the builder's: the first screen takes fleets in, it does not send", !/data-act="send"/.test(load) && /data-act="receive"/.test(load) && /id="fleetfile"/.test(load));
  const keyA = (load.match(/data-act="playrow" data-arg="([^"]+)"[^>]*>(?:(?!<\/button>)[\s\S])*Club night/) || [])[1];
  pg.tap("playrow", keyA);
  check("a tap on a row is that fleet's set-up", P(`V.screen`) === "setup" && P(`G.ln`) === IN.nm && P(`G.name`) === "Club night", [keyA, P(`V.screen`), P(`G && G.ln`)]);
  check("... the game in progress still untouched", store[KEY_PLAY] === game0);
  pg.tap("fleets");
  check("Fleets in the set-up goes back to the list; the set-up is kept", P(`V.screen`) === "load" && !!rec(store, KEY_NEXT) && store[KEY_PLAY] === game0, P(`V.screen`));
  check("... its row says the set-up has begun, and is the first row", /data-act="playrow"(?:(?!data-act="playrow")[\s\S])*?set-up begun/.test(P(`renderLoad()`)) && P(`renderLoad()`).indexOf("set-up begun") < P(`renderLoad()`).lastIndexOf('data-act="playrow"'), strip(P(`renderLoad()`)).slice(0, 400));
  pg.tap("resume");
  check("Resume opens the game in progress as it was", P(`V.screen`) === "roster" && P(`G.ln`) === CH.nm && P(`G.fleet.turn`) === 3, [P(`V.screen`), P(`G && G.ln`)]);

  /* the menu: a new game keeps this one; End puts it away without erasing */
  const menu = P(`renderMenu()`);
  check("the menu's New game goes to the fleets and keeps the game", /data-act="fleets"/.test(menu) && /New game/.test(strip(menu)) && !/forget this record/.test(strip(menu)), strip(menu).slice(-260));
  pg.tap("endgame");
  const ended = rec(store, KEY_PLAY);
  check("End this game puts the game away: no longer in progress, not erased", P(`V.screen`) === "load" && !!ended && typeof ended.ended === "number" && ended.st.length === rec({ x: game0 }, "x").st.length, [P(`V.screen`), ended && ended.ended]);
  const after = strip(P(`renderLoad()`));
  check("... the first screen keeps it as the last game, with a way back", /Last game/.test(after) && !/Game in progress/.test(after) && /data-act="resume"/.test(P(`renderLoad()`)), after.slice(0, 200));
  check("... the page opened by itself shows the fleets: not the ended game, not a set-up left behind", page(store, "").P(`V.screen`) === "load");
  pg.tap("resume");
  check("... and the last game opens again, in progress", P(`V.screen`) === "roster" && rec(store, KEY_PLAY).ended === undefined, [P(`V.screen`), rec(store, KEY_PLAY).ended]);
}

/* ----------------------------------------------------- edges ------------- */
{
  /* the builder's fleet changed after the game began: the game still opens */
  const store = withGame(); store[KEY_BUILDER] = JSON.stringify(docA());
  const st2 = rec(store, KEY_PLAY); st2.src = "builder"; store[KEY_PLAY] = JSON.stringify(st2);
  check("a game whose fleet is no longer in the builder still opens by itself", page(store, "").P(`V.screen`) === "roster");
  /* nothing open in the builder */
  const empty = device(); const d0 = docA(); d0.units = []; empty[KEY_BUILDER] = JSON.stringify(d0);
  const pe = page(empty, "#new");
  check("#new with nothing open in the builder shows the fleets", pe.P(`V.screen`) === "load" && /data-act="playrow"/.test(pe.P(`renderLoad()`)), pe.P(`V.screen`));
  /* a save that is gone */
  check("#resume with no game in progress shows the fleets", page(device(), "#resume").P(`V.screen`) === "load");
  const gone = page(device(), "#new=s:nope");
  check("#new for a save that is not there shows the fleets and says so", gone.P(`V.screen`) === "load" && /no longer/.test(strip(gone.P(`renderLoad()`))), strip(gone.P(`renderLoad()`)).slice(-200));
  /* this tab's own builder fleet (J241) is the one Play takes */
  const tabStore = device(), tabDoc = docB();
  const pt = page(tabStore, "#new", { [KEY_BUILDER]: JSON.stringify(tabDoc) });
  check("#new takes the fleet of the tab it was tapped in", pt.P(`G.ln`) === CH.nm, pt.P(`G && G.ln`));
  /* a record from before 8.12.2026: a set-up in the game's key */
  const old = device(); const po = page(old, "#new"); const su = old[KEY_NEXT]; delete old[KEY_NEXT]; old[KEY_PLAY] = su;
  const pr = page(old, "");
  check("an old record still at its set-up is no game in progress: it waits on its row", pr.P(`V.screen`) === "load" && !/Game in progress/.test(strip(pr.P(`renderLoad()`))) && /set-up begun/.test(strip(pr.P(`renderLoad()`))), pr.P(`V.screen`));
  pr.tap("playrow", "s:sA");
  check("... the row opens it as it was left", pr.P(`V.screen`) === "setup" && pr.P(`G.started`) === false, pr.P(`V.screen`));
  pr.P(`act("ld", 2, 9)`);
  check("... and its next save moves it to the set-up's own key", !!rec(old, KEY_NEXT) && !rec(old, KEY_PLAY), Object.keys(old));
  void po;
}
check("no tap on the way asked for a confirmation", confirms === 0, confirms);

console.log((fail ? "FAIL " : "ok ") + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
