import { appState } from "./state.js";
import { tabSetup } from "./storage.js";
import { resolveFleet } from "./fleet-document.js";
import { beginSetup, loadPlay, loadSetup, resumeGame } from "./game-state.js";
import { render } from "./render.js";
import { builderFleets, saveOfWorking, savedById, takeFleetText } from "./share.js";
import { peerBoot, takePeerFromAddress } from "./peer.js";
import { unpackFleet } from "../../../packages/ui/share-link.js";
import { HELP } from "./help.js";

/* Opened from a link with a fleet in it (the "to phone" QR code of an older
   build; links now open the builder, J236): the fleet goes on the page's own
   list and the list is shown, the new one on top; the address loses the
   fleet so a reload does not add it again. Read when the page opens and
   whenever the address gets a new link (J240: a second link opened in the
   same tab or app window does not reload the page). Returns whether there
   was one. */
export function takeLinkFromAddress(){
  const loc = typeof location !== "undefined" ? location : null;
  const frag = loc && /^#fleetj?=/.test(loc.hash || "") ? loc.hash.slice(1) : "";
  if(!frag) return false;
  try{ history.replaceState(null, "", loc.pathname + loc.search); }catch(e){}
  appState.V.screen = "load";
  unpackFleet(frag).then(text => { takeFleetText(text, "link"); },
                         e => { appState.V.loadErr = "The fleet in the link could not be read: " + (e && e.message || e) + "."; render(); });
  return true;
}

/* What the builder's Play buttons ask for (8.12.2026; the owner: "it is
   confusing that you click and a game is in progress, and it goes to the one
   in progress"). The button says which fleet, and the page does that:

     #new            the set-up of the fleet open in the builder, in this tab
     #new=s:<id>     the set-up of a saved fleet (its id in the library)
     #pick           the fleets, whatever is in progress
     #resume         the game in progress, whatever this tab was at

   The page opened with none of these (the home-screen icon, a reload) is
   where it was: the game in progress, or the set-up this tab had open. The
   address loses the request, so a reload does not ask again. Returns whether
   there was one. */
export function takePlayFromAddress(){
  const loc = typeof location !== "undefined" ? location : null;
  const m = loc ? /^#(new|pick|resume)(?:=s:(.+))?$/.exec(loc.hash || "") : null;
  if(!m) return false;
  try{ history.replaceState(null, "", loc.pathname + loc.search); }catch(e){}
  const toFleets = why => { appState.V.screen = "load"; appState.V.loadErr = why || ""; tabSetup(false); };
  if(m[1] === "pick"){ toFleets(); return true; }
  if(m[1] === "resume"){
    const g = loadPlay();
    if(g && !g.ended && resumeGame(g)){ appState.G.started = true; appState.UNDO = []; appState.V.screen = "roster"; appState.V.loadErr = ""; tabSetup(false); }
    else toFleets();
    return true;
  }
  let f = null, meta = null;
  if(m[2]){
    let id = m[2]; try{ id = decodeURIComponent(id); }catch(e){}
    f = savedById(id);
    if(!f){ toFleets("That saved fleet is no longer on this device."); return true; }
    meta = { src: "saved", name: f.name || "" };
  }else{
    f = builderFleets().filter(x => x.open)[0];
    if(!f){ toFleets(); return true; }
    const sv = saveOfWorking(f);
    meta = { src: "builder", name: sv ? sv.save.name : "" };
  }
  const res = resolveFleet(f);
  if(res.error){ toFleets(res.error); return true; }
  beginSetup(res, meta);
  return true;
}

/* ================================================================ BOOT ===== */
(function boot(){
  if(!takePlayFromAddress()){
    const g = loadPlay(), live = !!(g && !g.ended);
    /* a tab that was at a set-up is at it again after a reload (T63 decision
       9: Young Gunz and the swaps are locked only by Start). A set-up left
       behind in another visit is not where the page opens: it waits on its
       fleet's row, first on the list. */
    const su = tabSetup() ? loadSetup() : null;
    if(su && resumeGame(su)) appState.V.screen = "setup";
    /* the game in progress, whatever the builder has open now: a record that
       opens on the roster is a game under way (one saved before T63 has no
       started field and is one). A game that was put away waits on the
       first screen. */
    else if(live && resumeGame(g)){ appState.G.started = true; appState.V.screen = "roster"; tabSetup(false); }
    else tabSetup(false);
  }
  takeLinkFromAddress();
  peerBoot();
  if(typeof window !== "undefined" && window.addEventListener)
    window.addEventListener("hashchange", () => { if(takePlayFromAddress() || takeLinkFromAddress() || takePeerFromAddress()) render(); });
  /* help over the page: the menu steps aside for it */
  HELP.page = () => { if(appState.V.menu){ appState.V.menu = false; render(); } };
  render();
  /* "Show me" left on in this tab (the builder's Play this fleet came here) */
  HELP.resume();
})();
