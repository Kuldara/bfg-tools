/* The screen: the top bar, and render(), which draws the whole page. Its parts:
   catalogue.js (left), fleet-pane.js (right), checks-panel.js; the changes the
   player makes to the fleet: fleet-actions.js. */
import DOMAIN from "../../../packages/rules/domain.js";
import { DATA, LISTS } from "../../../packages/ui/catalog.js";
import { esc, title } from "../../../packages/ui/format.js";
import { $, APP_VERSION } from "./boot.js";
import { renderCatalogue } from "./catalogue.js";
import { renderChecks } from "./checks-panel.js";
import { renderFleet } from "./fleet-pane.js";
import { L, SRC, applyRequired, midY, total, totalMax } from "./model.js";
import { placeSaves } from "./panels.js";
import { renderPlayEntry } from "./play-entry.js";
import { renderPrintSetup } from "./print.js";
import { STASH_PTS, save, stashUnits } from "./save.js";
import { renderSaves } from "./saved-fleets.js";
import { appState } from "./state.js";

export function renderTop(){
  $("#srcline").textContent = DATA.src + " \u00b7 Gothic Fleet Registry v" + APP_VERSION;
  const ln = $("#loadnote");
  if(ln){ const msg = appState.LOAD_NOTE || appState.FILE_NOTE; ln.textContent = msg; ln.hidden = !msg; }
  const sel = $("#listsel");
  /* A list that already holds a fleet says so with its points, so the menu
     shows where the player's work is without opening each list. */
  sel.innerHTML = LISTS.map((l,i) => {
    const pts = i === appState.S.li ? (appState.S.units.length ? total() : 0) : (stashUnits(l.nm).length ? STASH_PTS[l.nm] || 0 : 0);
    return `<option value="${i}"${i===appState.S.li?" selected":""}>${esc(l.nm)}${
      pts ? esc(" \u00b7 " + pts + " pts") : ""}</option>`;
  }).join("");
  $("#limit").value = appState.S.limit;
  /* the Save button and Saved fleets (named library, J208) */
  renderSaves();
  /* the Play button and the game in progress (play-entry.js) */
  renderPlayEntry();
  renderPrintSetup();
  placeSaves();
  const tot = total(), over = tot > (appState.S.limit|0);
  const t = $("#tally");
  t.className = "tally" + (over ? " over" : "");
  const mx = totalMax();
  /* By how much the total just moved, above the number where nothing has to
     make room for it. Only within one fleet: opening another list is not a
     change of points. A later render inside the same two seconds (the limit
     box, a second pane) writes the mark again at the age it has by then. */
  const nmT = L().nm, nowT = Date.now();
  const moved = !!appState.LAST_TOT && appState.LAST_TOT.nm === nmT && appState.LAST_TOT.tot !== tot;
  if(moved) appState.DELTA = { nm: nmT, d: tot - appState.LAST_TOT.tot, at: nowT };
  appState.LAST_TOT = { nm: nmT, tot: tot };
  const age = appState.DELTA && appState.DELTA.nm === nmT ? nowT - appState.DELTA.at : -1;
  t.innerHTML = `<b${moved ? ' class="bump"' : ""}>${tot}</b><i>/ ${appState.S.limit|0} pts</i>${
    mx > tot ? `<i class="maxp">max ${mx} if every open option is taken</i>` : ""}${
    age >= 0 && age < 1900 ? `<span class="dl" style="animation-delay:-${age}ms">${
      appState.DELTA.d > 0 ? "+" : "&minus;"}${Math.abs(appState.DELTA.d)}</span>` : ""}`;
  /* The heading follows the catalogue, not the fleet: reading "Available to
     this list" over another list's ships would be a plain untruth. */
  const SL0 = SRC(), ch = $("#cathead");
  /* Route mode: nothing is borrowed from that list - the ships come from
     this fleet's own section - so the heading must not say "Borrowed". */
  const r0 = SL0 === L() ? null : DOMAIN.lendRouteFor(L(), SL0, DATA);
  if(ch) ch.textContent = SL0 === L() ? "Available to this list"
    : r0 ? "Hulls of " + SL0.nm + " \u2014 added via " + title(r0.title)
    : "Borrowed from " + SL0.nm;
  $("#listmeta").textContent = "Fleets WiP pg. " + SL0.pg;
}

export function render(){
  appState.S.units.forEach(applyRequired);      /* bring old saves along */
  renderTop(); renderCatalogue(); renderFleet(); renderChecks(); save();
  /* The tapped control, or what now stands in its place, stays under the
     finger: whatever the render moved above it - the top bar grows when the
     first ship brings a "max" figure - is taken back out of the scroll. */
  if(appState.JUST && appState.JUST.keep) appState.JUST.keep.some(k => {
    const el = document.querySelectorAll(k.sel)[0];
    const dy = el ? Math.round(midY(el) - k.mid) : 0;
    if(dy) window.scrollBy(0, dy);
    return !!el;
  });
  appState.JUST = null;                         /* answered; the next render is someone else's */
}
