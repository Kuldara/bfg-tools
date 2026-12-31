/* The screen: which of Play's screens is drawn, the place it is scrolled to, and
   the screen lock. The screens themselves: load-screen.js, setup-screen.js,
   roster.js; what opens over them: sheet.js. */
import { boardNoteLine, renderBoardSheet } from "./board.js";
import { KEY_WAKE } from "./game-state.js";
import { $ } from "./helpers.js";
import { renderLoad } from "./load-screen.js";
import { paginate } from "./paging.js";
import { peerAfterRender, peerSide, renderPeerPanel, renderPeerSide } from "./peer.js";
import { renderRoster } from "./roster.js";
import { renderSetup } from "./setup-screen.js";
import { renderEndPhase } from "./share.js";
import { renderMenu, renderSheet } from "./sheet.js";
import { renderActions } from "./ship-actions.js";
import { appState } from "./state.js";
import { lsGet } from "./storage.js";
import { renderVpSheet } from "./vp.js";

/* Scroll the open popover's anchor (the button line above it) to just
   under the sticky bar - in the page or inside the sheet. */
export function showPop(){
  /* No scrolling for a popover opened from a button: it opens right under
     the button that was tapped (user 30.9.2026: the screen must not move).
     Only a table that opened by itself with its top off the screen - the
     Catastrophic table after a hit on the sheet - is brought into view. */
  const pop = document.querySelector(".pop");
  if(!pop) return;
  const r = pop.getBoundingClientRect(), bar = document.querySelector(appState.V.sheet != null ? ".sh-hd" : ".top");
  const barH = bar ? bar.getBoundingClientRect().height : 0;
  if(r.top >= barH && r.top < window.innerHeight - 60) return;
  const anchor = pop.previousElementSibling || pop;
  anchor.style.scrollMarginTop = (barH + 8) + "px";
  anchor.scrollIntoView({ block: "start" });
}
/* The selector that finds a control again after a render. */
appState.TAP = null;
export function tapSel(el){
  const a = ["data-act", "data-i", "data-arg"].filter(k => el.hasAttribute(k))
    .map(k => "[" + k + '="' + String(el.getAttribute(k)).replace(/"/g, '\\"') + '"]').join("");
  return (el.closest(".pop") ? ".pop " : el.closest(".sheet") ? ".sheet " : "") + a;
}
export function render(){
  const tap = appState.TAP; appState.TAP = null;
  const top = document.scrollingElement ? document.scrollingElement.scrollTop : 0;
  const sh0 = document.querySelector(".sheet"), shTop = sh0 ? sh0.scrollTop : 0;
  /* a panel's own scroll (the menu, the End Phase) survives its re-render */
  const bx0 = document.querySelector(".menu .box"), bxTop = bx0 ? bx0.scrollTop : 0;
  let html = "";
  const peer = peerSide();
  if(peer) html = renderPeerSide();
  else if(appState.V.screen === "load") html = renderLoad();
  else if(appState.V.screen === "setup") html = renderSetup();
  else html = renderRoster();
  if(!peer && appState.V.sheet != null && appState.G) html += renderSheet(appState.V.sheet);
  if(!peer && appState.G && appState.V.screen === "roster") html = boardNoteLine() + html;
  if(!peer && appState.V.board && appState.G) html += renderBoardSheet();
  if(!peer && appState.V.actions && appState.G) html += renderActions();
  if(appState.V.peerPanel) html += renderPeerPanel();
  else if(!peer && appState.V.menu && appState.G) html += renderMenu();
  else if(!peer && appState.V.endph && appState.G && appState.V.screen === "roster") html += renderEndPhase();
  else if(appState.V.vp && appState.G && (peer || appState.V.screen === "roster")) html += renderVpSheet();
  $("#app").innerHTML = html;
  /* which screen is up, for the stylesheet: the BFG Tools badge stands over
     the first screen only (styles, .fam) */
  if(document.body) document.body.dataset.screen = peer ? "peer" : appState.V.screen;
  /* A new screen starts at its top, not at the old one's scroll (user
     19.10.2026: the set-up opened half-way down, its first ship off the
     screen), and taps are not taken for a moment (the click handler). */
  const changed = appState.V.lastScreen !== appState.V.screen;
  if(changed){
    if(document.scrollingElement) document.scrollingElement.scrollTop = 0;
    if(appState.V.lastScreen != null) appState.V.guardUntil = Date.now() + 400;
    appState.V.lastScreen = appState.V.screen;
  }
  else if(appState.V.sheet == null && document.scrollingElement) document.scrollingElement.scrollTop = top;
  else { const sh1 = document.querySelector(".sheet"); if(sh1) sh1.scrollTop = shTop; }
  const bx1 = document.querySelector(".menu .box"); if(bx1 && bx0) bx1.scrollTop = bxTop;
  if(tap && !changed){
    let el = null;
    try{ el = document.querySelector(tap.sel); }catch(e){}
    if(el){
      const nr = el.getBoundingClientRect(), d = nr.top + nr.height / 2 - tap.top;
      if(Math.abs(d) >= 1){
        const sh2 = appState.V.sheet != null ? document.querySelector(".sheet") : null;
        if(sh2) sh2.scrollTop += d; else window.scrollBy(0, d);
      }
    }
  }
  if(appState.V.screen === "roster" || peer) paginate();
  wake();
  peerAfterRender();
}

/* ------------------------------------------------- screen wake lock --- */
/* A phone locks its screen after half a minute; at the table every look
   would then start with an unlock. While a game is open the page asks the
   browser to keep the screen on (Screen Wake Lock); the browser lets it go
   when the tab is hidden, and it is asked for again when the tab is back.
   Menu > Keep the screen on turns it off for this device. */
export let WAKE = null, WAKING = false;
export const wakeOff = () => lsGet(KEY_WAKE) === "0";
export const wakeCan = () => typeof navigator !== "undefined" && !!navigator.wakeLock;
export function wakeWanted(){ return !!appState.G && appState.V.screen === "roster" && !wakeOff() && document.visibilityState !== "hidden"; }
export function wake(){
  if(!wakeCan()) return;
  if(wakeWanted()){
    if(WAKE || WAKING) return;
    WAKING = true;
    navigator.wakeLock.request("screen").then(l => {
      WAKING = false; WAKE = l;
      l.addEventListener("release", () => { if(WAKE === l) WAKE = null; });
      if(!wakeWanted()){ WAKE = null; l.release().catch(() => {}); }
    }).catch(() => { WAKING = false; });
  }else if(WAKE){ const l = WAKE; WAKE = null; l.release().catch(() => {}); }
}
document.addEventListener("visibilitychange", wake);
