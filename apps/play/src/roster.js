/* The fleet in play: its cards in order, and a squadron's head and table. */
import { arcGlyph, esc, factionCols, shortRange } from "../../../packages/ui/format.js";
import PLAY from "../rules.js";
import { SQN_LETTERS, builderTool, cmdCrown, cmdsAboard, coCmd, fleetRR, gameName, groupUnits, grpHTML, grpLabel, isEscGrp, isFreeCard, toolBtn } from "./game-state.js";
import { ldTile, memberWord, ordChip, renderFleetPop, unitName } from "./derived.js";
import { helpTool } from "./help.js";
import { MID, TIMES, deepen } from "./helpers.js";
import { edgeHandle, sidesStrip } from "./peer.js";
import { rosterOrder } from "./reorder.js";
import { CROWN, rrBoxesHTML } from "./rerolls.js";
import { wepClass } from "./setup.js";
import { endPending, fireReminder, jumpStrip } from "./share.js";
import { renderPop } from "./sheet.js";
import { mobChip, renderRow } from "./ship-row.js";
import { appState } from "./state.js";
import { OPT } from "./storage.js";
import { disBand, vpButton, vpLadder } from "./vp.js";

/* The roster's cards in their order, squadrons under their heads: the
   player's own and, read-only, the opponent's (peer.js swaps the game in). */
export function rosterRows(){
  const done = {}, out = [];
  rosterOrder().forEach(i => {
    const x = appState.U[i];
    if(done[i]) return;
    const g = appState.G.grp[i];
    /* a capital squadron, or a mixed escort squadron (builderGroups "e:") */
    if(g && x.R.kind === "ship"){
      const ms = groupUnits(g);
      out.push(renderGroupHead(g, ms));
      ms.forEach(j => { done[j] = 1; out.push(renderRow(j, true)); });
    }else{ done[i] = 1; out.push(renderRow(i, false)); }
  });
  /* A fleet without a commander has no flagship card to carry its re-rolls:
     they get a line of their own at the head of the roster. */
  const frr = fleetRR();
  if(frr) out.unshift(`<section class="row" style="--kd:${factionCols(appState.G.ln, "")[0]};--km:${deepen(factionCols(appState.G.ln, "")[1])};padding:6px 8px 6px 10px">
      <div class="r1"><span class="tag">RR</span><div class="name" style="min-height:32px"><b>Fleet re-rolls</b><small style="white-space:normal">${esc(frr.text)} ${MID} Fleets p. ${frr.page}</small></div></div>${rrBoxesHTML(-1)}</section>`);
  return out;
}
export function renderRoster(){
  const fl = appState.G.fleet;
  const toPlay = appState.U.filter((x, i) => x.R.kind === "ship" && !PLAY.destroyed(x.R, appState.G.st[i]) && appState.G.st[i].played < 2).length;
  const out = rosterRows();
  /* launch bays for the attack craft limit (p. 73): every survivor of a
     one-hit squadron, all four quadrants of a star fort and a Ramilies
     doubled (Fleets p. 502) - PLAY.launchBays */
  let baysText = false;
  const bays = !OPT.fleet ? 0 : appState.U.reduce((a, x, i) => {
    if(x.R.kind !== "ship") return a;
    const b = PLAY.launchBays(x.R, appState.G.st[i]);
    if(b.text) baysText = true;
    return a + b.n;
  }, 0);
  /* One line at the top (user 19.10.2026: the bar took two): the turn,
     the view, UNDO and the menu - INFO and the way to the builder are in
     the menu, they are not needed in the middle of a game. */
  const pend = endPending();
  return `<div role="banner" class="top one">
      <h1>Turn ${fl.turn}${OPT.orders && !fl.mine ? " " + MID + " enemy" : ""}${OPT.orders && fl.orderLock ? `<span class="lock">ORDERS LOCKED</span>` : `<small>${esc(gameName())}</small>`}</h1>
      ${OPT.fleet ? `<button class="pill ${fl.enemyOrders ? "on" : ""}" data-act="enemy" title="Enemy ships on special orders: +1 Ld (p. 48)">ENEMY+1</button>` : ""}
      ${OPT.fleet && (appState.G.cmd != null || fleetRR()) && !appState.U.some((x, j) => coCmd(j)) ? `<button class="pill ${fl.rerollsLost ? "bad" : fl.rerolls ? "on" : ""}" data-act="pop" data-i="-1" data-arg="rr">RR <b>${fl.rerolls | 0}</b></button>` : ""}
      ${OPT.fleet && (bays || baysText) ? `<button class="pill ${appState.G.ac > bays && !baysText ? "bad" : ""}" data-act="pop" data-i="-1" data-arg="ac">AC <b>${appState.G.ac | 0}</b>/${bays}${baysText ? "+?" : ""}</button>` : ""}
      <div class="tools">
        ${builderTool()}${toolBtn("view", "view", "Compact", { on: appState.V.compact, tip: "Compact rows: hits and criticals of the whole fleet on one screen; the weapons are on the cards" })}
        ${toolBtn("undo", "undo", "Undo", { off: !appState.UNDO.length, tip: "Undo the last tap" })}
        ${toolBtn("menu", "menu", "Menu", { tip: "Victory points, rules text, tracking, fleets, new game, help" })}${helpTool()}
      </div>
    </div>
    ${sidesStrip()}
    ${appState.V.saveErr ? `<p class="note bad" style="margin:8px">This browser would not store the game record; it lives only in this tab.</p>` : ""}
    ${appState.V.pop && appState.V.pop.i === -1 ? renderFleetPop() : ""}
    <div role="main" class="main${appState.V.compact ? " compact" : ""}">${out.join("")}</div>${edgeHandle()}
    <div class="bottom">
      ${fireReminder()}
      ${appState.V.compact ? "" : jumpStrip()}
      <div class="brow">
        <button class="endbtn" data-act="endph" ${pend.n ? "" : "disabled"}>End phase<small>${pend.n ? pend.crits + (pend.crits === 1 ? " crit" : " crits") + (pend.fires ? " " + MID + " " + pend.fires + " fire" + (pend.fires > 1 ? "s" : "") : "") : "no crits"}</small></button>
        ${OPT.orders ? `<button class="turnbtn ${fl.mine ? "" : "enemy"}" data-act="${fl.mine ? "endturn" : "newturn"}">${fl.mine ? "End turn " + fl.turn : "Start turn " + (fl.turn + 1)}</button>`
                     : `<button class="turnbtn" data-act="newturn">New turn ${fl.turn + 1}</button>`}
        <div class="pager hide"><button class="ico" data-act="page" data-arg="-1" aria-label="Previous page">&lsaquo;</button><b>1 / 1</b><button class="ico" data-act="page" data-arg="1" aria-label="Next page">&rsaquo;</button></div>
        ${vpButton(OPT.orders && !fl.mine ? "brace, hits, crits" : toPlay + " to play")}
      </div>
    </div>`;
}
/* the quiet line of a card with a free escort (Young Gunz, Fleets p. 372) */
export function ygLine(i){
  if(isFreeCard(i)) return `<p class="upl">Young Gun: free, 0 pts (Fleets p. 372)</p>`;
  return (appState.G.st[i].members || []).some(m => m.free) ? `<p class="upl">+1 free escort: Young Gunz (Fleets p. 372)</p>` : "";
}
/* a member's box: struck when it is gone; the free one dashed (T63) */
export function memberBox(i, R, m, k, label){
  /* the ship that carries the commander (Fleets p. 374: "annotate which one it is") */
  const crown = k === cmdCrown(i);
  const tip = m.free ? "Young Gun: free, 0 pts (Fleets p. 372)" : crown ? cmdsAboard(i).map(unitName).join(", ") + " aboard this ship (Fleets p. 374)" : "";
  return `<b class="${[m.dead ? "on" : "", m.free ? "free" : "", crown ? "crown" : ""].filter(Boolean).join(" ")}" data-act="kill" data-i="${i}" data-arg="${k}" role="button" aria-label="${memberWord(R, 1)} ${k + 1}${m.free ? ", free" : ""}${crown ? ", the commander's ship" : ""}"${tip ? ` title="${esc(tip)}"` : ""}>${label}${crown ? CROWN : ""}</b>`;
}
/* A squadron's own colour ties its header and its members together. It is its
   letter's (T42): A to F take the six colours and
   G starts them again, for a capital squadron and a mixed escort squadron
   alike - the builder never gives the two kinds one letter. An escort card
   that is a squadron by itself takes them from the fourth on, in the
   fleet's order (escColor). */
export const SQ_COLS = ["var(--sq1)", "var(--sq2)", "var(--sq3)", "var(--sq4)", "var(--sq5)", "var(--sq6)"];
export function sqColor(letter){
  const t = grpLabel(letter);
  return SQ_COLS[(t.length === 1 ? Math.max(0, SQN_LETTERS.indexOf(t)) : 0) % SQ_COLS.length];
}
export function escColor(i){
  const k = appState.U.slice(0, i).filter(x => x.R.kind === "ship" && PLAY.isEscort(x.R)).length;
  return SQ_COLS[(3 + k) % SQ_COLS.length];
}
export function renderGroupHead(letter, ms){
  const units = ms.map(j => ({ R: appState.U[j].R, st: appState.G.st[j] }));
  const names = ms.map(j => unitName(j));
  const st0 = appState.G.st[ms[0]];
  const [kd, km] = factionCols(appState.G.ln, "");
  const from = PLAY.squadronLd(units, appState.G.fleet);
  /* who is still on the table: a member out of action is struck through
     with the reason, a crippled one marked (its values are halved already) */
  const status = PLAY.squadronStatus(units);
  const escG = isEscGrp(letter), lab = grpHTML(letter);
  /* a mixed escort squadron: each card's ships alive, and the total */
  const alive = escG ? ms.map(j => PLAY.alive(appState.G.st[j])) : [];
  /* every member, a free one of Young Gunz too (T63) */
  const total = escG ? ms.reduce((a, j) => a + (appState.G.st[j].members || []).length, 0) : 0;
  const members = ms.map((j, k) => {
    const o = status.out.find(x => x.idx === k);
    if(o) return `<s>${esc(names[k])}</s> <i>${o.why}</i>`;
    return esc(names[k]) + (escG ? " " + TIMES + alive[k] : "") + (status.crippled.indexOf(k) >= 0 ? ` <i class="cr">crippled</i>` : "");
  }).join(", ");
  const mob = escG ? mobChip(units) : "";
  /* an escort squadron off the table, not destroyed: card B (user 4.11.2026) */
  const gone = j => PLAY.destroyed(appState.U[j].R, appState.G.st[j]);
  const gDis = escG && ms.every(j => appState.G.st[j].disengaged || gone(j)) && !ms.every(gone);
  return `<section class="row grp-hd${escG ? " esc" : ""}${gDis ? " dis" : ""}" data-g="${esc(letter)}" style="--kd:${kd};--km:${deepen(km)};--sq:${sqColor(letter)}">
    <div class="r1"><span class="tag grp">SQN ${lab}</span>
      <div class="name"><b>${escG ? "Escort squadron " + lab + " " + TIMES + alive.reduce((a, n) => a + n, 0) + " of " + total : "Squadron " + lab}</b><small>${members}${from.idx != null ? " " + MID + " Ld of " + esc(names[from.idx]) + " (p. 95)" : ""}</small></div>
      ${ldTile(ms[0])}
      <button class="played p${st0.played}" data-act="played" data-i="${ms[0]}">${["TO PLAY", "MOVED", "SHOT"][st0.played]}</button></div>
    ${mob ? `<div class="r3">${mob}</div>` : ""}
    ${gDis ? disBand(ms[0]) : escG ? vpLadder(ms[0]) : ""}
    ${appState.V.compact || escG ? "" : squadronTable(units, names)}
    ${OPT.orders && ordChip(st0) ? `<div class="r2">${ordChip(st0)}</div>` : ""}
    ${OPT.orders ? `<div class="r4">
      <button class="brace ${PLAY.braced(st0) ? "on" : ""}" data-act="brace" data-i="${ms[0]}" ${PLAY.canOrder(st0, appState.G.fleet, "BFI") ? "" : "disabled"}>Brace<small>all ${ms.length}</small></button>
      <button class="order ${st0.order && st0.order !== "BFI" ? "on" : ""}" data-act="pop" data-i="${ms[0]}" data-arg="order">${st0.order && st0.order !== "BFI" ? esc(PLAY.ORDER_BY[st0.order].name) : "Order"}<small>squadron</small></button>
    </div>` : ""}
    ${appState.V.pop && ms.indexOf(appState.V.pop.i) >= 0 && /^(ld|order)$/.test(appState.V.pop.kind) && appState.V.sheet == null ? renderPop(appState.V.pop.i) : ""}
  </section>`;
}

/* The squadron's combined fire as the same table the ships use: only the
   systems that add up (weapons batteries' Firepower, lances' Strength,
   p. 99), by arc and range; each ship's value is already its own current
   one (crippled ships halve individually, p. 99). Dice strengths (Ork
   gunz) cannot be added and stay on the ships' own rows. */
export function squadronTable(units, names){
  /* the sum follows the ships: a destroyed, hulked or disengaged member
     is out of it, a silenced weapon (critical) is struck under its row */
  const status = PLAY.squadronStatus(units);
  const who = k => (names && names[k]) || ("ship " + (k + 1));
  const firing = status.out.length ? " " + MID + " " + status.firing.length + " of " + units.length + " firing" : "";
  if(!status.firing.length) return `<p class="foot">No ship left firing: ${status.out.map(o => esc(who(o.idx)) + " " + o.why).join(", ")}.</p>`;
  const all = PLAY.squadronFire(units);
  const SUMS = /^(battery|lance|torpedoes|launch bays|heavy gunz|bombardment cannon)$/;
  const rows = all.filter(r => SUMS.test(r.kind) && (r.total > 0 || (r.silent || []).some(s => typeof s.now === "number")));
  /* a dice strength (Ork gunz) is rolled ship by ship and stays on the
     ships' cards (T13): the table says so rather than dropping it */
  const diceRows = all.filter(r => SUMS.test(r.kind) && !(r.total > 0) && (r.dice || []).length);
  const diceFoot = diceRows.length ? `<p class="foot">Rolled ship by ship, not summed: ${diceRows.map(r => esc(r.kind) + " " + r.dice.map(d => esc(d)).join(", ")).join("; ")} (Fleets p. 362).</p>` : "";
  if(!rows.length) return `<p class="foot">No combined fire: nothing with a number to add (p. 99).${firing}</p>${diceFoot}`;
  const trs = rows.map(r => {
    const name = r.kind === "battery" ? "Weapons batteries" : r.kind === "lance" ? "Lances" : r.kind === "torpedoes" ? "Torpedoes, one salvo" : r.kind === "launch bays" ? "Launch bays, one wave" :
                 r.kind === "heavy gunz" ? "Heavy gunz, 2 hits each (Fleets p. 362)" : "Bombardment cannons";
    const [letter, badge] = wepClass(r.kind === "lance" ? "lance battery" : r.kind === "torpedoes" ? "torpedoes" : r.kind === "launch bays" ? "launch bays" : "weapons battery");
    const nums = r.parts.filter(p => PLAY.num(p.now) != null);
    const half = nums.reduce((a, p) => a + PLAY.half(PLAY.num(p.now)), 0);
    const dice = (r.dice || []).length;
    /* several ranges in one row: what the sum is at each distance */
    const bands = (r.bands || []).length > 1 ? r.bands.map((b, k) => b.total + (k === 0 ? " within " : " to ") + b.range).join(" " + MID + " ") : "";
    /* what a critical took out of this row, struck through, and why */
    const struck = (r.silent || []).filter(s => typeof s.now === "number");
    const lost = struck.length ? (nums.length || bands ? " + " : "") + struck.map(s => `<s>${s.now}</s>`).join(" + ") : "";
    const why = struck.length ? " " + MID + " " + struck.map(s => esc(who(s.ship)) + ": " + esc(String(s.name).toLowerCase()) + " " + esc(s.why)).join("; ") : "";
    return `<tr>
      <td class="bd"><span class="bg" style="--bd:${deepen(badge)}">${letter}</span></td>
      <td class="st">${r.total}</td>
      <td class="hf">${half}</td>
      <td class="rg">${esc(shortRange(r.range))}</td>
      <td class="ar">${arcGlyph(r.arc)}</td>
      <td class="nm">${name}<small>${bands ? bands + " cm" : nums.map(p => PLAY.num(p.now)).join(" + ")}${lost}${dice ? " + dice on " + dice + (dice > 1 ? " rows" : " row") : ""}${r.contact ? " " + MID + " base contact (p. 99)" : ""}${why}</small></td></tr>`;
  }).join("");
  return `<table class="wt glance"><thead><tr><th></th><th class="st">Str</th><th class="hf">&frac12;</th><th class="rg">cm</th><th></th><th>Combined fire${firing}</th></tr></thead><tbody>${trs}</tbody></table>${diceFoot}`;
}
