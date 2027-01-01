/* One unit's card on the roster: a ship, a squadron of escorts, a hulk, a
   star fort, a thing the rules only describe (mines). */
import { esc, factionCols, title } from "../../../packages/ui/format.js";
import PLAY from "../rules.js";
import { cataLabel } from "./actions.js";
import { arcMap, classTag, critChips, ldTile, memberWord, ordChip, ordnancePills, ownLdTile, specStrip, unitName, upgradeLine } from "./derived.js";
import { cmdsAboard, grpHTML, wlTag } from "./game-state.js";
import { MID, TIMES, deepen } from "./helpers.js";
import { ICON } from "./icons.js";
import { BURST, repairBtn, repairLines } from "./repair.js";
import { cmdLine, rrBoxesHTML, shipRRLine } from "./rerolls.js";
import { escColor, memberBox, sqColor, ygLine } from "./roster.js";
import { renderPop } from "./sheet.js";
import { appState } from "./state.js";
import { OPT } from "./storage.js";
import { disBand, vpLadder } from "./vp.js";

/* Da Ork Clanz, Fleets p. 372: "Ork escort skwadrons gain a +1 bonus to
   their Leadership while they contain more than five models". Applied at the
   set-up it is in the numbers ("+1 mob" on the tile, T63); a skwadron Apply
   never reached - a game saved before - keeps this reminder. Only an Ork
   tiddla (PLAY.isTiddla): six defence platforms are no skwadron.
   units: [{ R, st }] of the skwadron. */
export function mobChip(units){
  if(!appState.L0 || !appState.L0.clanz) return "";
  const us = (units || []).filter(u => u && u.R && u.st);
  if(!us.some(u => PLAY.isTiddla(u.R))) return "";
  const n = PLAY.skwadronModels(us);
  if(n <= 5) return "";
  /* applied: the +1 is in the numbers, the chip counts the ships it rests on */
  if(us.some(u => u.st.mob)) return `<span class="chip ord" title="Mob Rule (Fleets p. 372): +1 Leadership while more than five models are left - in the Ld tile and every test">mob rule +1 ${MID} ${n} ships</span>`;
  return `<span class="chip" title="Ork escort skwadrons gain +1 Leadership while they contain more than five models (Fleets p. 372). Not applied to this skwadron: Menu &gt; Set-up, Apply Mob Rule - or add it to the Ld you play with.">mob rule: +1 Ld (${n} ships)</span>`;
}
export function hulkChip(st){
  const kind = st.hulk || (st.destroyed ? "gone" : "");
  const name = st.hulkName || (st.hulk ? PLAY.HULKS[st.hulk] : "DESTROYED");
  return `<span class="chip hulk ${kind}">${ICON[kind] || ""}${esc(name)}</span>`;
}
export function hulkLine(R, st){
  const c = PLAY.catastrophic(R);
  if(!st.hulkName){
    return `<div class="hulkl"><b>OUT OF ACTION</b> ${c.dice ? "roll " + c.dice + " on the " + esc(c.title) + " table (" + (c.fleets ? "Fleets " : "") + "p. " + c.page + ") - tap CATASTROPHIC" : esc(c.rows[0].text)}</div>`;
  }
  /* a hulk's line carries what the table needs: armour, no shields, and
     the roll every attacker forces (p. 71); the full list is under
     CATASTROPHIC */
  const kind = st.hulk || "gone";
  return `<div class="hulkl ${kind}">${ICON[kind] || ""}<span><b>${esc(st.hulkName).toUpperCase()}</b>${st.hulk ? `<small>${esc(c.hulk.brief)}</small>` : ""}</span></div>`;
}
export function playedBtn(i){
  const p = appState.G.st[i].played | 0;
  return `<button class="played p${p}" data-act="played" data-i="${i}">${["TO PLAY", "MOVED", "SHOT"][p]}</button>`;
}
/* A star fort's quadrant selector (Fleets p. 501): four buttons, each with
   its own hits left; the selected one is the track, the shields, the
   turrets and the quadrant weapons the card shows, and where the next hit
   or critical goes. The names are the printed card's (RULINGS.md T29). */
export function quadSelector(i, v){
  return `<div class="quads" role="group" aria-label="Quadrant">${v.quads.map(q =>
    `<button class="${q.i === v.quad ? "on" : ""}${q.gone ? " gone" : q.crippled ? " cr" : ""}" data-act="quad" data-i="${i}" data-arg="${q.i}" aria-pressed="${q.i === v.quad}" aria-label="${q.name} quadrant: ${q.gone ? "at 0, an asteroid field" : q.remaining + " of " + q.max + " hits left" + (q.crippled ? ", crippled" : "")}"><b>${q.name}</b><small>${q.gone ? "at 0" : q.remaining + "/" + q.max + (q.crippled ? " crip." : "")}</small></button>`).join("")}</div>`;
}
/* A rule card's steps (R.ruleCard, from the builder): heading and sentence. */
export function ruleSteps(R){
  return `<ul class="steps">${R.ruleCard.steps.map(s => `<li><b>${esc(s.h)}</b>${esc(s.t)}</li>`).join("")}</ul>`;
}
/* What a rule card tracks: orbital mines one box each - ticked when that
   mine has left play, however it went (it then counts for victory points,
   Fleets p. 512); a minefield only its size, rolled at set-up (p. 513). */
export function ruleTrack(i){
  const R = appState.U[i].R, st = appState.G.st[i], rc = R.ruleCard;
  const label = `<p class="noarm">${esc(rc.track.label || "")}</p>`;
  if(!PLAY.tickUnit(R)) return label;
  return `${label}<div class="r3"><div class="hits mem">${st.members.map((m, k) => `<b class="${m.dead ? "on" : ""}" data-act="kill" data-i="${i}" data-arg="${k}" role="button" aria-label="${esc(rc.each)} ${k + 1}">${k + 1}</b>`).join("")}</div>
    <span class="stat">${PLAY.alive(st)} of ${st.members.length} in play</span><span class="stat" title="${esc(PLAY.concededPage(R))}">VP <b>${PLAY.conceded(R, st, 0)}</b></span></div>`;
}
export const ruleCount = R => (R.hulls | 0) + " " + R.ruleCard.each + ((R.hulls | 0) === 1 ? "" : "s");
/* A rule card without a profile (orbital mines Fleets p. 512, minefields
   p. 513): a row of its own - how many were bought, their points, what
   the thing is in one line and what it tracks. The steps are on its card
   (the name opens it), and on the row when INFO is on. */
export function renderRuleRow(i){
  const R = appState.U[i].R, rc = R.ruleCard;
  const [kd, km] = factionCols(appState.G.ln, "");
  return `<section class="row" data-u="${i}" style="--kd:${kd};--km:${deepen(km)}">
    <div class="r1"><span class="tag">DEF${TIMES}${PLAY.tickUnit(R) ? PLAY.alive(appState.G.st[i]) : (R.hulls | 0)}</span>
      <button class="name" data-act="sheet" data-i="${i}"><b>${esc(unitName(i))}</b><small>${esc(ruleCount(R))} ${MID} ${R.points | 0} pts ${MID} Fleets p. ${rc.page}</small></button></div>
    <p class="lead">${esc(rc.lead || "")}</p>
    ${ruleTrack(i)}
    ${appState.V.info && !appState.V.compact ? ruleSteps(R) : ""}
  </section>`;
}
export function renderRow(i, inGroup){
  const R = appState.U[i].R, st = appState.G.st[i];
  if(R.kind === "commander"){
    /* aboard a ship the commander rides on that card (J233: every one) */
    if((appState.G.flag != null && i === appState.G.cmd) || (appState.G.on && appState.G.on[i] != null)) return "";
    return `<section class="row" style="--kd:${factionCols(appState.G.ln, "")[0]};--km:${deepen(factionCols(appState.G.ln, "")[1])};padding:6px 8px 6px 10px">
      <div class="r1"><span class="tag">CMD</span><div class="name" style="min-height:32px"><b>${esc(unitName(i))}</b><small style="white-space:normal">${esc(R.rerolls && R.rerolls.text || "")}</small></div></div>${rrBoxesHTML(i)}</section>`;
  }
  if(R.kind !== "ship" && R.ruleCard) return renderRuleRow(i);
  if(R.kind !== "ship") return `<section class="row" style="--kd:var(--line);--km:#4A5B4E;padding:6px 8px 6px 10px"><div class="r1"><span class="tag">+</span><div class="name" style="min-height:32px"><b>${esc(unitName(i))}</b><small>fleet entry, ${R.points | 0} pts</small></div></div></section>`;
  const v = PLAY.view(R, st, appState.G.fleet);
  const [kd, km] = factionCols(R.entry ? R.entry.list : appState.G.ln, R.source.faction || "");
  const esq = v.escort;
  const sqc = inGroup ? sqColor(appState.G.grp[i]) : esq ? escColor(i) : null;
  const dis = st.disengaged && !v.destroyed;
  const cls = ["row", esq ? "esc" : "cap", v.crippled ? "crippled" : "", v.destroyed ? "dead" : "", dis ? "dis" : "", v.destroyed && !esq && !st.hulk && st.hulkName ? "gone" : "", "pl" + st.played, inGroup ? "ingrp" : "", sqc ? "sqd" : ""].join(" ");
  const nMem = esq ? (st.members || []).length : 0;
  const sub = [R.name ? title(R.className) : "", R.stats.type, esq ? nMem + " " + memberWord(R, nMem) : (R.points | 0) + " pts"].filter(Boolean).join(" " + MID + " ");
  /* a star fort's chips are the selected quadrant's, and say which */
  const qn = v.fort ? PLAY.QUADS[v.quad] + " " : "";
  const chips = (OPT.orders && !inGroup ? ordChip(st) : "") + (v.crippled ? `<span class="chip crip">${qn}CRIPPLED</span>` : "") +
    (esq && !inGroup ? mobChip([{ R: R, st: st }]) : "") +
    (v.quadGone && !v.destroyed ? `<span class="chip crip">${qn}AT 0 ${MID} ASTEROID FIELD</span>` : "") +
    (v.destroyed && esq ? hulkChip(st) : "") +
    critChips(R, st, i) + (st.disengaged ? `<span class="chip">disengaged</span>` : "") +
    (OPT.orders ? (st.braceLock ? `<span class="chip lock">brace locked</span>` : "") + (st.boarding ? `<span class="chip lock">boarding</span>` : "") : "") +
    (st.noOrdersTurn ? `<span class="chip lock">no fire/orders</span>` : "");
  /* The card at a glance (user 6.11.2026, prototype B): the arcs first -
     the armament as the ship seen from above, right under the name - then
     the spec line, the commander and re-roll lines, the damage, the chips,
     the VP ladder and the buttons; the compact view is the same card
     smaller, the arcs first too. The damage: the hits left big, the track
     beside it to tap a hit on; an escort squadron's ships alive and one box
     per ship, filled when it is gone (p. 66: one hit or any critical
     destroys an escort). A wreck has no track (p. 71). */
  const compact = appState.V.compact;
  const hp = v.destroyed && !esq ? "" : esq
    ? `<div class="hp esc"><span class="ro"><b>${v.alive}</b><small>of ${nMem}</small></span><div class="hits mem">${st.members.map((m, k) => memberBox(i, R, m, k, k + 1)).join("")}</div></div>`
    : `<div class="hp${compact ? " c" : ""}"><span class="ro${v.crippled ? " cr" : ""}"><b>${Math.max(0, v.max - v.hits)}</b><small>/${v.max}${compact ? "" : " left"}</small></span>${hitsTrack(i, v, false)}</div>`;
  const r3 = chips + (OPT.ordnance && !esq ? ordnancePills(i, v) : "") + repairBtn(i);
  const orderBtns = !OPT.orders || inGroup ? "" : `<button class="brace ${v.braced ? "on" : ""}" data-act="brace" data-i="${i}" ${PLAY.canOrder(st, appState.G.fleet, "BFI", R) ? "" : "disabled"}>Brace</button>
      <button class="order ${st.order && st.order !== "BFI" ? "on" : ""}" data-act="pop" data-i="${i}" data-arg="order">${st.order && st.order !== "BFI" ? esc(PLAY.ORDER_BY[st.order].name) : "Order"}</button>`;
  /* a star fort's HIT and CRIT go to the selected quadrant; one at 0
     takes no further damage (Fleets p. 501) */
  const critLine = st.repPick ? st.repPick + " to repair" : (v.quadGone ? qn + "at 0" : (v.crits.length ? v.crits.length + " active" : "2D6") + (qn && v.crits.length ? " " + qn.trim() : ""));
  /* on or off (T48): a Blast Marker in contact */
  const blastBtn = OPT.blast && !v.destroyed && !st.disengaged ? `<button class="blastb${st.blast ? " on" : ""}" data-act="blastflag" data-i="${i}" aria-pressed="${!!st.blast}" aria-label="Blast Marker in contact" title="Blast Marker in contact: -1 Ld (p. 48), half the damage-control dice (p. 88)">${BURST}</button>` : "";
  /* The compact row (user 19.10.2026): what a hit or a critical needs and
     nothing else - the name, Ld, CRIT, the arc map, the spec line the enemy
     asks about (armour, shields), the track and the chips. The track takes
     a hit in one tap, so HIT +1 is not repeated. Brace and orders stay when
     they are tracked: they are the enemy turn's own taps. */
  /* the top corner (user 1.11.2026): boarding, ramming, disengaging and the rest */
  const actBtn = !v.destroyed && !st.disengaged ? `<button class="actb" data-act="actions" data-i="${i}" aria-label="Actions: board, ram, disengage"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg><small>Actions</small></button>` : "";
  const r4 = v.destroyed ? (esq ? "" : `<div class="r4"><button data-act="pop" data-i="${i}" data-arg="hulk">Catastrophic<small>${cataLabel(R, st)}</small></button></div>`)
    : esq || compact ? (orderBtns ? `<div class="r4">${orderBtns}</div>` : "") : `<div class="r4">
      <button class="hit" data-act="hit" data-i="${i}" ${v.quadGone ? "disabled" : ""}>Hit<small>${v.quadGone ? qn + "at 0" : "+1" + (qn ? " " + qn.trim() : "")}</small></button>
      ${orderBtns}
      <button class="crit" data-act="pop" data-i="${i}" data-arg="crit" ${v.quadGone ? "disabled" : ""}>Crit<small>${critLine}</small></button>
    </div>`;
  const r1tail = compact
    ? (v.destroyed ? "" : (inGroup ? (esq ? "" : ownLdTile(i, true)) : ldTile(i, "", true)) + (esq ? "" : `<button class="crit cmini" data-act="pop" data-i="${i}" data-arg="crit" ${v.quadGone ? "disabled" : ""}>Crit<small>${critLine}</small></button>`) + (inGroup ? "" : playedBtn(i)))
    : (v.destroyed ? "" : inGroup ? (esq ? "" : ownLdTile(i)) : ldTile(i) + playedBtn(i));
  return `<section class="${cls}" data-u="${i}" style="--kd:${kd};--km:${deepen(km)}${sqc ? ";--sq:" + sqc : ""}">
    <div class="r1"><span class="tag">${classTag(R)}</span>${esq ? `<span class="cnt" title="${v.alive} ${v.alive === 1 ? "ship" : "ships"} left">${TIMES}${v.alive}</span>` : ""}${inGroup ? `<span class="tag sq" title="Squadron ${grpHTML(appState.G.grp[i])}">SQN ${grpHTML(appState.G.grp[i])}</span>` : ""}${wlTag(i)}
      <button class="name" data-act="sheet" data-i="${i}"><b>${esc(unitName(i))}</b><small>${esc(sub)}</small></button>
      ${blastBtn}${r1tail}${actBtn}</div>
    ${dis && !(esq && inGroup) ? disBand(i) : ""}
    ${v.fort && !v.destroyed ? quadSelector(i, v) : ""}
    ${v.destroyed && !esq ? hulkLine(R, st) : arcMap(R, st, esq, compact)}
    ${v.destroyed && !esq ? "" : specStrip(v, R, esq, compact)}
    ${upgradeLine(i)}${esq ? ygLine(i) : ""}
    ${cmdsAboard(i).map(cmdLine).join("")}${shipRRLine(i)}
    ${R.ruleCard && !v.destroyed && !compact ? ruleSteps(R) : ""}
    ${hp}
    ${r3 ? `<div class="r3">${r3}</div>` : ""}
    ${esq && inGroup ? "" : vpLadder(i)}
    ${r4}
    ${repairLines(i)}
    ${appState.V.pop && appState.V.pop.i === i && appState.V.sheet == null && !(inGroup && /^(ld|order)$/.test(appState.V.pop.kind)) ? renderPop(i) : ""}
  </section>`;
}

export function hitsTrack(i, v, big){
  const max = v.max, at = v.crippledAt;
  let s = `<div class="hits ${max > 16 ? "many" : ""}">`;
  for(let n = 1; n <= max; n++){
    const cr = v.crippledAt && n >= at && v.max > 1;
    s += `<b class="${n <= v.hits ? "on" : ""} ${cr ? "cr" : ""} ${n === at ? "first" : ""}" data-act="dmg" data-i="${i}" data-arg="${n}" role="button" aria-label="hits ${n}">${n}</b>`;
  }
  return s + "</div>";
}
