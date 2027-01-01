/* ============================================================ STORAGE ===== */
/* The builder's key is read and never written (apps/play/README.md). */
import { KEY_PLAY, KEY_PLAY_NEXT } from "../../../packages/ui/play-game.js";
/* The game, and a set-up not started yet (packages/ui/play-game.js: the
   Registry reads both for its Play controls). */
export { KEY_PLAY, KEY_PLAY_NEXT };
/* This tab is at a set-up that has not started: a reload opens it again
   rather than the game in progress. Per tab (sessionStorage). */
export const KEY_TAB_SETUP = "gothic-fleet-play-tab-setup";
export function tabSetup(on){
  try{
    if(typeof sessionStorage === "undefined") return false;
    if(on === undefined) return sessionStorage.getItem(KEY_TAB_SETUP) === "1";
    if(on) sessionStorage.setItem(KEY_TAB_SETUP, "1"); else sessionStorage.removeItem(KEY_TAB_SETUP);
  }catch(e){}
  return !!on;
}
export const KEY_BUILDER = "gothic-fleet-registry-v1";
export const KEY_INFO = "gothic-fleet-play-info";
/* Tracking options: what the page records of the things tokens do on the
   table. Per device, never in the game record. Default: nothing - the
   spec + HP + crits row is the product; these are opt-in. */
export const KEY_TRACK = "gothic-fleet-play-track";
export const TRACK = [
  ["autorepair", "Auto repair",            "Repair on the card too: it repairs at once when there is nothing to choose, and the End Phase has Repair all (p. 88)"],
  ["blast",    "Blast Markers",              "an on/off button on each card: a marker in contact, -1 Ld (p. 48) and half the damage-control dice (p. 88)"],
  ["orders",   "Special orders and Brace",   "order per ship, fleet lock after a failed check, brace timing (p. 46-48)"],
  ["ordnance", "Ordnance loaded",            "torpedoes and attack craft ready / launched (p. 73-74)"],
  ["fleet",    "Fleet counters",             "the RR counter in the top bar (the re-roll boxes on the commander's card are always there), attack craft in play vs bays, enemy contacts +1, radiation (p. 48, 73, 115)"],
];
export function loadOpts(){
  const o = {};
  let saved = null; try{ saved = JSON.parse(lsGet(KEY_TRACK) || "null"); }catch(e){}
  TRACK.forEach(t => { o[t[0]] = !!(saved && saved[t[0]]); });
  return o;
}
export let OPT = loadOpts();
export function saveOpts(){ lsSet(KEY_TRACK, JSON.stringify(OPT)); }
/* State the page does not track is cleared, so a switch turned off (or a
   record from a device with other settings) cannot feed the numbers. A failed
   disengage's no-fire and the turn's teleport attack are not among it: a
   ship's Actions set them with every switch off, and a reload in the middle
   of the turn must not give the guns back (1.1.2027). */
export function normaliseUntracked(g){
  (g.st || []).forEach(st => {
    if(!OPT.orders){ st.order = null; st.braceTurn = 0; st.braceCarry = null; st.braceLock = false; st.boarding = false; }
    if(!OPT.blast) st.blast = 0;
    else if(st.blast > 1) st.blast = 1;   /* a game saved when the page counted them */
  });
  if(g.fleet){ if(!OPT.orders) g.fleet.orderLock = false; if(!OPT.fleet){ g.fleet.enemyOrders = false; g.fleet.radiation = 0; } }
}
/* Set by the build (tools/build.js); "dev" when the modules run unbundled in tests. */
export const PLAY_VERSION = typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "dev";
export function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
/* The builder's fleet as THIS tab has it (J241): the builder keeps a copy per
   tab in sessionStorage, so Play opened from a tab plays that tab's fleet
   (a fleet opened from a link in it, say), not whichever tab saved last. A
   tab that never had the builder open reads the shared copy. */
export function builderRaw(){
  try{ const t = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(KEY_BUILDER) : null; if(t) return t; }catch(e){}
  return lsGet(KEY_BUILDER);
}
export function lsSet(k, v){ try{ localStorage.setItem(k, v); return true; }catch(e){ return false; } }
export function lsDel(k){ try{ localStorage.removeItem(k); }catch(e){} }
