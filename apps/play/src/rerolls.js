/* The commanders' re-rolls: whose they are, and their boxes. */
import { esc } from "../../../packages/ui/format.js";
import PLAY from "../rules.js";
import { unitName } from "./derived.js";
import { cmdGone, fleetRR, isWarlord, wl2Box, wlExtra } from "./game-state.js";
import { MID } from "./helpers.js";
import { appState } from "./state.js";
import { OPT } from "./storage.js";


/* the commander's ship's mark */
export const CROWN = '<svg class="crn" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 4l4.5 8L21 8l-2 11H5z"/></svg>';

/* A commander's line on the card of his ship (J233: every commander's). */
export function cmdLine(j){
  const C = appState.U[j].R, ld = C.leadership;
  /* every commander's line is in his ship's value now (user 8.11.2026) */
  const ldTxt = !ld || ld.value == null ? "" : (ld.kind === "fixed" ? "Ld " + ld.value : "+" + ld.value + " Ld");
  /* aboard an escort: the crowned box is his ship; gone, he is (T64) */
  const gone = cmdGone(j) ? `<small class="cmdgone">† his ship is destroyed: his re-rolls${isWarlord(j) ? " and +2 boarding" : ""} are lost</small>` : "";
  return `<div class="cmdl${gone ? " gone" : ""}"><span class="tag">CMD</span><b>${esc(unitName(j))}</b>${gone || `<small>${ldTxt}${rrWords(C)}</small>${wlExtra(j)}`}</div>${rrBoxesHTML(j)}`;
}
/* A ship's own re-rolls on its card: the sentence and the boxes. */
export function shipRRLine(i){
  const rr = appState.U[i].R.rerolls;
  if(!rr) return "";
  /* A star fort with the fleet commander aboard: its re-rolls are his and
     the whole fleet's (J168 b) - the boxes stay here, the words say so. */
  if(PLAY.rerollsJoinFleet(appState.U[i].R, i === appState.G.flag && appState.G.cmd != null))
    return `<div class="cmdl"><span class="tag">RR</span><b>Fleet re-rolls from the fort</b><small>${esc(rr.head || rr.text || "")} \u00b7 commander aboard: any ship may use them (Fleets p. ${rr.joins.page})</small></div>${rrBoxesHTML(i)}`;
  return `<div class="cmdl"><span class="tag">RR</span><b>Ship's own re-rolls</b><small>${esc(rr.head || rr.text || "")}</small></div>${rrBoxesHTML(i)}`;
}
/* Whose re-rolls a box belongs to: the fleet's pool - its commander's, or
   the fleet's own without one (i = -1) - or a further commander's own. */
export function rrPool(i){ return i === -1 || i === appState.G.cmd ? appState.G.fleet : appState.G.st[i]; }
export const RR_WORD = { included: "included", bought: "bought", optional: "option", added: "added" };
export const RR_TIP = { included: "included in the points cost", bought: "bought with the fleet",
                 optional: "an open option of the list, taken into use at the table",
                 added: "added on the counter" };
/* Open options of the list still on offer to this pool: not in the fleet's
   points, and none once the bridge is smashed. */
export function rrOpen(i){
  const pool = rrPool(i), src = i >= 0 ? appState.U[i] && appState.U[i].R.rerolls : fleetRR();
  if(!pool || !src || pool.rerollsLost) return 0;
  return Math.max(0, (src.optional | 0) - PLAY.rerollBoxes(pool).filter(b => b.kind === "optional").length);
}
/* The boxes of one pool (user 5.10.2026): a tap uses that re-roll, a second
   tap gives it back. Dashed ones are the list's open options, not in the
   fleet's points: tapped, one becomes a box of its own. */
export function rrBoxesHTML(i){
  const pool = rrPool(i), src = i >= 0 ? appState.U[i].R.rerolls : fleetRR();
  if(!pool || !src) return "";
  const boxes = PLAY.rerollBoxes(pool);
  const open = rrOpen(i);
  if(!boxes.length && !open) return "";
  const left = boxes.filter(b => !b.used).length;
  /* Abaddon's one comes back every turn (Fleets p. 241). Without the
     orders track the page has no enemy turn to start, so it says who
     brings the box back then. */
  const perTurn = !pool.rerollsPerTurn ? "" : OPT.orders ? " " + MID + " back every turn (Fleets p. 241)"
    : " " + MID + " 1 per turn (Fleets p. 241): back at NEW TURN - tap it back yourself for the enemy's turn";
  const note = pool.cmdGone ? "lost: his ship destroyed" : pool.rerollsLost ? (i >= 0 && i !== appState.G.cmd ? "lost: his ship's bridge smashed (p. 67)" : "lost: flagship bridge smashed (p. 67)")
    : (left + " of " + boxes.length + " left") + perTurn + (open ? " " + MID + " + open option: tap if bought" : "");
  return `<div class="rrb">${boxes.map((b, k) =>
      `<button class="rrx ${b.kind}${b.used ? " used" : ""}" data-act="rrbox" data-i="${i}" data-arg="${k}" aria-pressed="${b.used}"${b.lost ? " disabled" : ""} aria-label="${esc("Re-roll " + (k + 1) + " of " + boxes.length + ", " + (RR_TIP[b.kind] || "") + ": " + (b.lost ? "lost" : b.used ? "used" : "free"))}" title="${esc(RR_TIP[b.kind] || "")}"><b>RR</b><small>${RR_WORD[b.kind] || ""}</small></button>`).join("")}${
    Array.from({ length: open }, () =>
      `<button class="rrx open" data-act="rropt" data-i="${i}" aria-label="Open option of the fleet list, not in the fleet's points: tap if this re-roll was bought" title="An open option of the fleet list, not in the fleet's points: tap if you bought it"><b>+</b><small>option</small></button>`).join("")}${wl2Box(i)}<span class="rrn">${note}</span></div>`;
}
/* A commander's re-rolls in the builder's own words (DOMAIN.rerollText):
   what the price includes, what was bought, and the book's limit on them. */
export function rrWords(R){ return R.rerolls && R.rerolls.text ? " " + MID + " " + esc(R.rerolls.text) : ""; }
