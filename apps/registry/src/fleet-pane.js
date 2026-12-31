/* The fleet on the right: a row for each unit, its options and upgrades when
   it is open, the squadrons and the points. */
import DOMAIN from "../../../packages/rules/domain.js";
import { LISTS } from "../../../packages/ui/catalog.js";
import { arcGlyph, arcParts, esc, optCostLabel, shortOptText, title, upCostText } from "../../../packages/ui/format.js";
import { cmdOnShipHTML, cmdPointerHTML, cmdStripes } from "./aboard-ship.js";
import { $ } from "./boot.js";
import { optCount } from "./card-model.js";
import { resolveUnit } from "./cards.js";
import { issuesHTML, unitRowHTML } from "./catalogue.js";
import { renderChecks } from "./checks-panel.js";
import { baSec } from "./commandeered.js";
import { DRAGS, dragScrollStop } from "./drag-scroll.js";
import { GOING, GOING_MS, addUnitFrom, duplicateUnit, moveUnit, setRole } from "./fleet-actions.js";
import { ldLabel, rangeLabel } from "./format.js";
import { infoBtnHTML } from "./info.js";
import { dropMergeTarget, mergeChoice, mergeInto } from "./merge.js";
import { mixGroupHTML, mixGroups, mixSec, mixStop, sqErrorsHTML } from "./mixed.js";
import { ARM_CLS, FLEET_FOLD_KEY, L, LAST_PTS, UOPEN, applyTransition, midY, rowSelOf, setHull, setOptState, setUpState, shipOf, unitArmLineHTML, unitPts } from "./model.js";
import { refitInfoHTML } from "./refit-tables.js";
import { save } from "./save.js";
import { appState } from "./state.js";
import { aboardHTML, fleetResolved } from "./validation.js";
import { render, renderTop } from "./view.js";
import { clanzAfterMove, clanzDimUps, clanzHiddenUps, clanzIn, clanzMoveBlock, clanzPin, fleetControlsHTML, freeSqTag, fxTagsHTML, isCommandeered, isOrkHulkUnit, optFxHTML, orkTiddlaHint, sendSkwadron, setClan, setWarlordRerolls, skwKind, upFx, upKind, warlordColor, warlordIdx } from "./warlords.js";


export function unitHTML(R, ui, st){
  const ship = R.kind === "ship";
  /* Bought N at a time on one card: the resolved unit says so (R.squadron),
     not the book type - a weapons platform is type Defence and still comes
     one to six to a card. cardOnly: the card holds that many, but the book
     gives the unit no squadron rule (ground units, Fleets p. 517), so the
     word "squadron" is not used for it anywhere. */
  const sq = ship ? R.squadron : null;
  const esc_ = !!sq, grouped = esc_ && !sq.cardOnly;
  /* A row without a hull that is bought by the piece (orbital mines,
     minefields): a count, with no ceiling of the builder's own - the list's
     own limit on the row is the legality panel's to report. */
  const counted = !ship && !!R.countable;
  const fixedDef = !!R.defence && !!R.defence.stationary;
  /* Everything shown here is the resolved unit, never sh.* - a value an
     option can change must come from the same place the card reads. */
  const stats = ship ? `<div class="stats">
      <span><b>Hits</b> ${R.stats.hits||"\u2013"}</span><span><b>Speed</b> ${esc(R.stats.speed)}</span>
      <span><b>Turns</b> ${esc(R.stats.turns)}</span><span><b>Shields</b> ${esc(R.stats.shields)}</span>
      <span><b>Armour</b> ${esc(R.stats.armour)}</span><span><b>${
        esc(title(R.stats.turretLabel))}</b> ${esc(R.stats.turrets)}</span>
      <span><b>pg.</b> ${R.source.page}</span></div>` : "";
  /* noopt: the list forbids this hull's variants (RT Exploration p.190) -
     nothing to offer, so the block is not drawn at all. */
  /* forbidden: the list forbids that one option (Mechanicus Sharks, p. 125). */
  /* fixed: always taken by the row itself (the fire ship drone), no choice */
  const opts = R.options.some(o => !o.forbidden && !o.fixed) && !(R.entry && R.entry.noopt)
    ? R.options.filter(o => !o.forbidden && !o.fixed).map(o => {
    const st2 = o.state;
    const blocked = !o.dependencyMet;
    /* an escort squadron pays it for every ship: the multiplier and the
       result, as a list upgrade per ship shows them */
    const c = o.cost && o.perShip > 1 ? optCostLabel(o.cost) + " / ship = " + optCostLabel(o.cost * o.perShip) : optCostLabel(o.cost);
    const b = (v, lab, cls) => `<button type="button" class="${cls||""}"
        data-u="${ui}" data-o="${o.index}" data-v="${v}" aria-pressed="${st2===v}"
        ${v === "take" && blocked ? "disabled" : ""}
        title="${v==="take" ? "Counted in the points and printed ticked"
              : v==="opt" ? "Printed on the card as an empty box, not counted"
              : "Left off the card entirely"}">${lab}</button>`;
    /* The book lets some options be bought more than once - the
       Warsphere's hull grows in steps of 2 HP, up to three times. */
    const qty = o.max > 1 && st2 === "take"
      ? `<span class="oq"><button type="button" data-u="${ui}" data-oq="${o.index}"
           data-d="-1">\u2212</button><span>\u00d7${o.qty}</span>
         <button type="button" data-u="${ui}" data-oq="${o.index}"
           data-d="1">+</button><em>max ${o.max}</em></span>` : "";
    return `<div class="opt${blocked ? " dis" : ""}">
      <span class="tri">${b("take","Take")}${b("opt","Option")}${b("off","Hide","off")}</span>
      <span class="otx" title="${esc(o.text)}">${esc(shortOptText(o.text))}${qty}</span><span class="c">${
        c}${o.max > 1 && st2 === "take" && o.qty > 1
            ? " \u00d7" + o.qty : ""}</span>${optFxHTML(o.text, R.entry && R.entry.list)}</div>`;
  }).join("") : "";
  const upRow = up => {
    const [si, ei] = up.key.split(":");
    const st2 = up.state;
    const c = upCostText(up);
    const b = (v, lab, cls) => `<button type="button" class="${cls||""}"
      data-u="${ui}" data-us="${si}" data-ue="${ei}" data-v="${v}"
      aria-pressed="${st2===v}"
      title="${v==="take" ? "Counted in the points and printed ticked"
            : v==="opt" ? "Printed on the card as an empty box, not counted"
            : "Left off the card entirely"}">${lab}</button>`;
    /* J229: game effects as tags in place of the source note; the book's
       text and the note go to the tooltip */
    const fx = upFx(up, R.entry && R.entry.label, st.ab && st.ab.hulk);
    /* the Blood Axe refit: its tables in a box under it, shut until opened (29.10.2026) */
    const rk = isRefitUp(up) ? st.uid + "|" + up.key : "";
    /* the kind the book names (Gubbin, More Gubbins, clan, bio-enhancement ...) */
    const kind = upKind(up);
    /* greyed: a Gubbin his re-rolls no longer cover (clanzDimUps) */
    const dim = ((st.ab && st.ab.dim) || []).indexOf(up.key) >= 0;
    return `<div class="opt${up.required ? " req" : ""}${dim ? " dis" : ""}"${dim ? ` title="All his re-rolls are spent on Gubbins: another needs another re-roll (Fleets p. 374)"` : ""}>
      <span class="tri">${dim ? b("take","Take").replace("<button", "<button disabled") : b("take","Take")}${b("opt","Option")}${b("off","Hide","off")}</span>
      <span${fx ? ` title="${esc([up.description, up.note].filter(Boolean).join(" "))}"` : ""}>${kind ? `<span class="ukind">${esc(kind)}</span>` : ""}${esc(title(up.label))}${up.included ? " \u2014 included, no cost"
        : up.required ? " \u2014 automatic, required by the fleet list" : ""}
        ${!fx && up.note ? `<span class="src">${esc(up.note)}</span>` : ""}</span>
      <span class="c">${c}</span>${fx ? `
      <span class="upfx"${fx.color ? ` style="--wl:${fx.color}"` : ""}>${fxTagsHTML(fx.tags, [up.description, up.note].filter(Boolean).join(" "))}</span>` : ""}${
      rk ? refitInfoHTML(rk, upInfo().has(rk)) : ""}</div>`;
  };
  /* Rows the fleet pane leaves out (Clanz, J226: clanzHiddenUps) */
  const hideKeys = (st.ab && st.ab.hide) || [];
  const hidden = up => hideKeys.indexOf(up.key) >= 0;
  const own = R.upgrades.filter(x => (x.owner === "own" || isRefitUp(x)) && !hidden(x)),
        other = R.upgrades.filter(x => x.owner === "other" && !isRefitUp(x) && !hidden(x));
  /* Rows the book allows only by the opponent's consent (agreement rules
     with up_sec: the Tyranid bio-enhancements, "These refits can only be
     used in one-off games if both players agree", Fleets p. 426) get the
     warning once, above the first of them in each block, not on every row
     (user 8.11.2026). */
  const agreeL = R.entry && R.entry.list ? LISTS.find(l => l.nm === R.entry.list) : null;
  const agree = {};
  (agreeL ? agreeL.secs : []).forEach(s => (s.rules || []).forEach(r => {
    if(r.kind === "agreement" && r.up_sec != null) agree[r.up_sec] = r; }));
  const rowsHTML = rows => { const seen = {}; return rows.map(up => {
    const r = agree[up.key.split(":")[0]];
    if(!r || seen[r.up_sec]) return upRow(up);
    seen[r.up_sec] = 1;
    return `<div class="upagree" title="${esc(r.src || "")}">${esc(r.label)}: only if your opponent agrees${
      r.pg ? " (Fleets p. " + r.pg + ")" : ""}</div>` + upRow(up);
  }).join(""); };
  const upOwn = rowsHTML(own);
  /* The whole fleet pane is re-rendered on every click, so a plain
     <details> snapped shut after each choice and the list could not be
     worked through. The open state lives on the unit instead. */
  const upOther = other.length
    ? `<details class="upmore" data-u="${ui}"${st.upsOpen ? " open" : ""}>
       <summary>Other fleet-list upgrades<span class="n">${other.length}</span></summary>
       ${rowsHTML(other)}</details>`
    : "";
  const upBlock = (upOwn || upOther)
    ? `<div class="ups"><h5>Fleet-list upgrades</h5>${upOwn}${upOther}</div>` : "";
  const cust = R.entry && R.entry.openPrice ? `<input type="text" inputmode="numeric" class="cpts"
    data-u="${ui}" value="${R.custom||0}" style="width:70px" title="Points (varies \u2014 enter it)">` : "";
  /* Hull choice (Fleets p.102): the row names no ship, the player picks
     one. Price follows the hull: listed cost +35 for the Space Marine
     crew, or the Seditio Opprimere at its own price. */
  /* J69: the stepper stops at the list's squadron maximum and shows the range. */
  const sqMin = R.squadron ? R.squadron.min : 2, sqMax = R.squadron ? R.squadron.max : 6;
  const hullSel = R.hull ? `<select class="hullsel" data-u="${ui}" title="Hull (Fleets p. 102): listed cost +35 for the Space Marine crew">${
    R.hull.options.map(h =>
      `<option value="${h.ref}"${R.hull.chosen === h.ref ? " selected" : ""}>${
        esc(title(h.name))} \u2014 ${h.points} pts</option>`).join("")}</select>` : "";
  /* A borrowed ship (Fleets pg. 14) says so where the player reads the
     price, because the price, the options and the upgrades all come from
     the other list. The role is a choice, so it is a control and not a
     label. */
  const role = st.lst ? `<span class="rolebadge">
      <b>${esc(st.role === "ally" ? "ally" : "reserve")}</b>
      <span>${esc(R.entry && R.entry.list ? R.entry.list : st.lst)}</span>
      <button type="button" class="rolebtn" data-u="${ui}" data-role="reserve"
        aria-pressed="${st.role !== "ally"}" title="Counted against the reserve budget (Fleets pg. 14)">R</button><button
        type="button" class="rolebtn" data-u="${ui}" data-role="ally"
        aria-pressed="${st.role === "ally"}" title="Counted against the allied budget (Fleets pg. 16)">A</button>
    </span>` : "";
  /* J234: in Compact the name opens and closes the unit, and so does the
     arrow beside it, which says which way it is (user 27.10.2026: the name
     alone did not look like it would; an arrow, not + / -, which reads as
     "add" everywhere else) */
  const fold = (st.ab && st.ab.fold) || "";
  const foldTip = fold === "open" ? "Close this unit to one line" : "Open this unit";
  /* a squadron's count and the price of one (user 27.10.2026: "40 x 3",
     smaller), and what the squadron bought on top, so the total adds up */
  const unitPrice = R.entry && R.entry.price > 0 ? R.entry.price : 0, extraPts = R.points - unitPrice * R.hulls;
  const each = unitPrice && R.hulls > 1 ? `<span class="each" title="${R.hulls} ships at ${unitPrice} pts each${
    extraPts ? ", " + (extraPts > 0 ? "+" : "") + extraPts + " pts of options and upgrades" : ""}">${R.hulls} × ${unitPrice}${
    extraPts ? (extraPts > 0 ? " + " : " − ") + Math.abs(extraPts) : ""}</span>` : "";
  /* A row that is the hull with an option already taken names the unit:
     "Fire Ship (Escort Drone)", not the hull's "Escort Drone" (user
     8.11.2026: it should read as a fire ship at once, folded or open). */
  const rowL = R.entry && R.entry.list ? LISTS.find(l => l.nm === R.entry.list) : null;
  const rowSec = rowL ? rowL.secs.find(x => x.t === R.entry.section) : null;
  const rowEn = rowSec ? rowSec.ents.find(e => e.l === R.entry.label && e.k !== "up") : null;
  const clsName = rowEn && rowEn.opton ? rowEn.l : R.className;
  /* Folded, a squadron or a counted row keeps its - n + in the header, so
     the count changes without opening the unit (user 8.11.2026). */
  const cntTip = `${R.hulls} ${R.hulls === 1 ? "ship" : "ships"} in this ${grouped ? "squadron" : "card"}`;
  const cntMax = counted ? 0 : sqMax;
  const cntMark = fold === "shut" && (esc_ || counted)
    ? `<span class="cnt stepper hstep" title="${cntTip}"><button type="button" data-u="${ui}" data-d="-1"${
        R.hulls <= 1 ? " disabled" : ""} aria-label="One less">−</button><span>×${R.hulls}</span><button type="button" data-u="${ui}" data-d="1"${
        cntMax ? ` data-max="${cntMax}"` : ""}${cntMax && R.hulls >= cntMax ? " disabled" : ""} aria-label="One more">+</button></span>`
    : esc_ ? `<span class="cnt" title="${cntTip}">×${R.hulls}</span>` : "";
  /* Folded, the one-line summary sits in the header: below it on a narrow
     pane, between the name and the points where there is room (user
     8.11.2026: lower rows when both panes are side by side). */
  const fsum = fold === "shut" ? `<div class="fsum">${unitSummaryHTML(R, st)}</div>` : "";
  const head = `<div class="uhead">
      <button type="button" class="grip" data-grip="${ui}" draggable="true" aria-label="Move this unit"
        title="Drag to reorder, or move it a step with the arrow keys">${GRIP}</button>${st.ab && st.ab.send || ""}
      ${fold ? `<button type="button" class="ufold" data-unfold="${ui}" aria-expanded="${fold === "open"}" aria-label="${foldTip}" title="${foldTip}">${fold === "open" ? "▾" : "▸"}</button><button type="button" class="cls" data-unfold="${ui}" aria-expanded="${fold === "open"}" title="${foldTip}">${esc(title(clsName))}</button>`
             : `<span class="cls">${esc(title(clsName))}</span>`}${
        /* the number of ships, a squadron's second thing to read after its
           class (user 6.11.2026): its own mark, open or folded */
        cntMark}${ship ? infoBtnHTML("u:" + ui, "Everything about this ship") : ""}${role}
      ${R.entry && R.entry.badRef ? '<span class="ty" style="color:var(--bad)">source page ref wrong</span>' : ""}
      <span class="ty">${st.ab && st.ab.tag ? esc(st.ab.tag) + " " : ""}${esc(ship && st.ab && st.ab.tag ? String(R.stats.type).toLowerCase() : ship ? R.stats.type
        : R.kind === "commander" ? "commander"
        : R.defence ? (R.defence.ground ? "low orbit defence" : "high orbit defence")
        : "fleet option")}${grouped && !(st.ab && st.ab.tag) ? " squadron" : ""}</span>${fsum}
      <span class="pts">${R.points} pts${each}${
        R.maxPoints > R.points ? `<span class="maxp">max ${R.maxPoints}</span>` : ""}</span>
      <span class="uacts">${R.kind !== "commander" && !counted ? `<button type="button" class="dup" data-dup="${ui}" aria-label="Add a copy of this unit" title="Add a copy after it: the same options, upgrades and ship count, without the names">+</button>` : ""}<button class="del" data-del="${ui}" title="Remove this unit">Remove</button></span>
    </div>`;
  if(fold === "shut") return `<div class="unit folded${st.lst ? " borrowed" : ""}" data-ui="${ui}">${head}${issuesHTML(R)}</div>`;
  return `<div class="unit${st.lst ? " borrowed" : ""}" data-ui="${ui}">
    ${head}
    <div class="uctl">
      ${ship ? `<input type="text" class="nmin" data-u="${ui}" placeholder="${
        grouped ? "Squadron name" : esc_ || fixedDef ? "Name (optional)" : "Ship name (optional)"}" value="${esc(st.name||"")}">` : ""}
      ${esc_ ? `<div class="stepper"><button data-u="${ui}" data-d="-1">\u2212</button>
         <span>${R.hulls}</span><button data-u="${ui}" data-d="1" data-max="${sqMax}"${
           R.hulls >= sqMax ? " disabled" : ""}>+</button></div>
         ${grouped ? `<span class="sqr" title="Squadron size in this list">squadron ${sqMin}\u2013${sqMax}</span>`
                   : `<span class="sqr" title="One card holds this many">up to ${sqMax} per card</span>`}` : ""}
      ${counted ? `<div class="stepper"><button data-u="${ui}" data-d="-1">\u2212</button>
         <span>${R.hulls}</span><button data-u="${ui}" data-d="1">+</button></div>${
           R.entry && R.entry.price != null ? `<span class="sqr" title="Bought by the piece">${R.entry.price} pts each</span>` : ""}` : ""}
      ${hullSel}${cust}
    </div>
    ${esc_ ? `<div class="uctl"><input type="text" class="memin" data-u="${ui}"
      style="flex:1 1 300px;min-width:180px"
      placeholder="${grouped ? (fixedDef ? "Names" : "Ship names") + ", comma separated - printed in the squadron boxes"
                             : "Names, comma separated - printed in the boxes"}"
      value="${esc(st.members||"")}"></div>` : ""}
    <div class="uctl">
      <input type="text" class="notein" data-u="${ui}" style="flex:1 1 240px;min-width:150px"
        placeholder="Refit, gift, gubbins or other fleet-rule upgrade \u2014 prints on the card"
        value="${esc(st.note||"")}">
      <label style="display:flex;align-items:center;gap:5px;font:400 11px/1 var(--mono);color:var(--ink-3)">
        \u00b1 pts <input type="text" inputmode="numeric" class="adjin" data-u="${ui}"
          style="width:62px" value="${st.adj|0}"></label>
    </div>
    ${stats}${ship ? weaponChipsHTML(R) : R.kind === "commander" ? commanderChipsHTML(R) : ""}${
      st.ab && st.ab.a ? aboardHTML(ui, st.ab.a, st.ab.RF) : ""}${st.ab && st.ab.extra || ""}${issuesHTML(R)}${opts}${upBlock}</div>`;
}
/* J234: a folded unit's one line - its name and count, re-rolls, the
   upgrades taken, how many options and the card note; a problem stays below
   it (issuesHTML). */
export function unitSummaryHTML(R, st){
  const bits = [];
  if(st.name) bits.push(`<b>${esc(st.name)}</b>`);
  if(R.kind === "commander" && R.rerolls && R.rerolls.total) bits.push(R.rerolls.total + " re-roll" + (R.rerolls.total > 1 ? "s" : ""));
  (R.upgrades || []).filter(up => up.state === "take" && !up.included).forEach(up => bits.push(esc(up.label)));
  const on = (R.options || []).filter(o => o.state === "take" && !o.forbidden && !o.fixed).length;
  if(on) bits.push(on + " option" + (on > 1 ? "s" : ""));
  if(st.note) bits.push(esc(st.note));
  /* A ship's numbers and weapons as the catalogue's row shows them, but the
     resolved unit's: what the options taken make of it (user 8.11.2026). */
  const S2 = R.kind === "ship" && R.stats ? R.stats : null;
  const stat = S2 ? `<div class="ustat"><small>${esc([
      (S2.hits || "–") + " hits", S2.speed, S2.shields + " sh", S2.armour,
      S2.turrets + " " + (/spore/i.test(S2.turretLabel || "") ? "spores" : "tur")].join(" · "))}</small>${unitArmLineHTML(R)}</div>` : "";
  return stat + (bits.length ? `<div class="usum">${bits.join(" &middot; ")}</div>` : "");
}
/* A ship's own re-rolls, for the few that have any (the Scion of Prospero's
   two, Fleets p. 260; a Mark of Tzeentch; a fortress-monastery's). */
export function shipRerollChip(R){
  const rr = R.rerolls;
  if(!rr || !(rr.included || rr.total)) return "";
  return `<span class="wchip rr${rr.included ? " inc" : ""}" title="${esc(rr.included ? "Included in the ship's points cost" : "Bought for this ship")}">${esc(rr.text)}</span>`;
}
/* The chosen commander's line (user 5.10.2026): Leadership, and the
   re-rolls in words - what the price includes, what was bought on top. */
export function commanderChipsHTML(R){
  const ld = ldLabel(R.leadership), rr = R.rerolls || {};
  const chips = [];
  if(ld) chips.push(`<span class="wchip"><b>LD</b>${esc(ld.replace(/^Ld /, ""))}</span>`);
  if(rr.text) chips.push(`<span class="wchip rr${rr.included ? " inc" : ""}" title="${
    esc(rr.included ? "Included in the points cost" : "The points cost includes no re-roll")}">${esc(rr.text)}</span>`);
  return chips.length ? `<div class="arms wchips">${chips.join("")}</div>` : "";
}
/* The chosen ship's weapons one by one (user 29.9.2026): class and
   strength in the card's colours, range and fire arc. These are the
   RESOLVED unit's rows, so an option taken adds or swaps a chip. */
export function weaponChipsHTML(R){
  const rows = (R.weapons || []).filter(w => w.state !== "offered").map(w => w.a);
  if(!rows.length) return "";
  /* One box per class, strength and range (DOMAIN.weaponBoxes): every row's
     arc is in it, launch bays are added up, and the full rows are in the
     tooltip. Rows with no arc to draw are counted instead. */
  return `<div class="arms wchips">${DOMAIN.weaponBoxes(rows).map(b => {
    const rl = rangeLabel([b.rng]);
    const arcs = b.arcs.filter(a => arcParts(a));
    const times = !b.summed && b.n > 1 && arcs.length < b.n ? "\u00d7" + b.n : "";
    const tip = b.names.map((nm, i) => [nm, b.arcs[i]].filter(x => x && x !== "\u2013" && x !== "-").join(" \u00b7 ")).join("\n") +
      (b.summed ? "\n" + b.n + " rows added up" : "");
    return `<span class="wchip" title="${esc(tip)}"><b class="${ARM_CLS[b.k] || ""}">${esc(b.k)}</b>${
      esc(b.v == null ? "Spec." : b.v)}${times}${rl ? `<i>${esc(rl)}</i>` : ""}${arcs.map(arcGlyph).join("")}</span>`;
  }).join("")}${shipRerollChip(R)}</div>`;
}
export const GRIP = '<svg viewBox="0 0 10 16" aria-hidden="true"><circle cx="3" cy="3" r="1.5"/><circle cx="7" cy="3" r="1.5"/><circle cx="3" cy="8" r="1.5"/><circle cx="7" cy="8" r="1.5"/><circle cx="3" cy="13" r="1.5"/><circle cx="7" cy="13" r="1.5"/></svg>';
export function renderFleet(){
  const box = $("#fleet");
  const swn = $("#swn");
  if(swn) swn.textContent = appState.S.units.length;
  const fb = $("#fleetfold");
  /* the tests' stub elements have no setAttribute */
  if(fb.setAttribute) fb.setAttribute("aria-pressed", appState.FLEET_FOLD ? "true" : "false");
  fb.className = "fold" + (appState.FLEET_FOLD ? " on" : "");
  fb.hidden = !appState.S.units.length;
  fb.onclick = () => {
    appState.FLEET_FOLD = !appState.FLEET_FOLD;
    try{ localStorage.setItem(FLEET_FOLD_KEY, appState.FLEET_FOLD ? "1" : "0"); }catch(e){}
    render();
  };
  /* Open all / Close all beside Compact (user 27.10.2026): every unit at
     once, the way the arrow opens one; shown only in Compact */
  const fa = $("#fleetall");
  if(fa){
    const allOpen = appState.S.units.length > 0 && appState.S.units.every(u => UOPEN.has(u));
    fa.hidden = !appState.FLEET_FOLD || !appState.S.units.length;
    fa.textContent = allOpen ? "Close all" : "Open all";
    fa.title = allOpen ? "Every unit to one line" : "Open every unit";
    fa.onclick = () => {
      appState.S.units.forEach(u => { if(allOpen) UOPEN.delete(u); else UOPEN.add(u); });
      render();
    };
  }
  if(!appState.S.units.length){
    box.innerHTML = `<p class="empty">Nothing added yet. Pick ships from the list on the left \u2014
      only entries this fleet list allows are shown.</p>`;
    $("#fleetmeta").textContent = "";
    return;
  }
  const frr = L().frr ? DOMAIN.fleetRerolls(L(), appState.S.units.map(u => resolveUnit(u))) : null;
  $("#fleetmeta").textContent = appState.S.units.length + " units \u00b7 " +
    fleetResolved().totals.hulls + " hulls" +
    (frr ? " \u00b7 fleet: " + frr.text : "") +
    (appState.NOTICE && appState.S.units.indexOf(appState.NOTICE.u) >= 0
      ? " \u00b7 Adjusted: " + appState.NOTICE.items.map(n => n.message).join("; ") : "");
  appState.NOTICE = null;
  const RF = fleetResolved(), abOf = {}, extra = fleetControlsHTML(RF);
  /* Clanz (J226): every row in its Warlord's colour, the Warlord's own row
     heading his group */
  const wsC = L().clanz ? warlordIdx(RF) : [];
  const wlOf = i => wsC.indexOf(i) >= 0 ? i : (RF.command && RF.command[i] >= 0 ? RF.command[i] : -1);
  (RF.aboard || []).forEach(a => { abOf[a.unit] = a; });
  const hideOf = clanzHiddenUps(RF), dimOf = clanzDimUps(RF);
  /* J232: Send to beside the grip; a Warlord aboard an Ork hulk shows his
     upgrades as they work there (Fleets p. 392) */
  const sendOf = extra.send || [];
  const onHulk = ui => { const a = abOf[ui]; return !!(a && a.ship != null && isOrkHulkUnit(RF.units[a.ship])); };
  /* a Clanz tiddla card: Mob Rule and Young Gunz, as information (p. 372) */
  const tidHint = u => L().clanz && skwKind(u) === "tiddla" ? `<div class="uctl">${orkTiddlaHint(u.n || 1)}</div>` : "";
  /* the commander seen from his ship, and the ship from his row (user
     31.10.2026, aboard-ship.js) */
  const cmdOf = ui => { const R = RF.units[ui]; return !R ? "" : R.kind === "ship" ? cmdOnShipHTML(RF, ui) : R.kind === "commander" ? cmdPointerHTML(RF, ui) : ""; };
  const rowOf = (u, ui, more) => unitRowHTML(u, ui,
    { a: abOf[ui] || null, RF: RF, extra: cmdOf(ui) + (extra[ui] || "") + (memberOf[ui] ? "" : tidHint(u)) + (more || ""), hide: hideOf[ui] || [], dim: dimOf[ui] || [], send: sendOf[ui] || "", hulk: onHulk(ui),
      /* a Blood Axe's commandeered escort in its mixed tiddla says so (p. 371) */
      tag: memberOf[ui] && isCommandeered(u) ? "commandeered" : "",
      /* J234: "" without Compact, else this unit "shut" or "open" */
      fold: appState.FLEET_FOLD ? (UOPEN.has(u) ? "open" : "shut") : "" });
  /* Mixed squadron (prototype): two or more cards with one letter are one
     group header, drawn where the first card is, with its cards always right
     under it (user 31.10.2026: one fold less; each card keeps its own fold
     in Compact). The squadron being filled is a row even while empty. */
  const groups = mixGroups(), memberOf = {};
  groups.forEach(g => g.idx.forEach(j => { memberOf[j] = g; }));
  const kid = (html, last) => html.replace(/^<div class="unit/, `<div class="unit mixkid${last ? " mixlast" : ""}`);
  box.innerHTML = appState.S.units.map((u, ui) => {
    const g = memberOf[ui];
    /* a card alone with its letter is a squadron too: its red rows on it */
    if(!g) return rowOf(u, ui, u.sq && !u.lst && mixSec(u.s) ? sqErrorsHTML(u.sq) : "");
    if(ui !== g.first) return "";
    return mixGroupHTML(g) + g.idx.map((j, k) => kid(rowOf(appState.S.units[j], j), k === g.idx.length - 1)).join("");
  }).join("") + groups.filter(g => !g.idx.length).map(g => mixGroupHTML(g)).join("");
  box.querySelectorAll("[data-unfold]").forEach(b => b.onclick = () => {
    const u = appState.S.units[+b.dataset.unfold];
    if(!u) return;
    if(UOPEN.has(u)) UOPEN.delete(u); else UOPEN.add(u);
    render();
  });
  box.querySelectorAll("[data-mixdone]").forEach(b => b.onclick = () => { mixStop(); render(); });
  box.querySelectorAll("[data-mixmore]").forEach(b => b.onclick = () => {
    const g = groups.filter(x => x.tag === b.dataset.mixmore)[0];
    if(!g) return;
    appState.MIX = { tag: g.tag, si: g.si, list: L().nm };
    render();
  });
  box.querySelectorAll("[data-mixrm]").forEach(b => b.onclick = () => {
    const g = groups.filter(x => x.tag === b.dataset.mixrm)[0];
    if(!g) return;
    g.idx.slice().sort((a, c) => c - a).forEach(j => appState.S.units.splice(j, 1));
    if(appState.MIX && appState.MIX.tag === g.tag) mixStop();
    render();
  });
  { const stripe = cmdStripes(RF, !!L().clanz);
    box.querySelectorAll(".unit[data-ui]").forEach(row => {
      const c = stripe[+row.dataset.ui];
      if(c == null) return;
      row.classList.add("cmdc");
      row.style.setProperty("--wl", c);
    }); }
  if(wsC.length) box.querySelectorAll(".unit").forEach(row => {
    const i = row.dataset.ui != null ? +row.dataset.ui : +row.dataset.mixui, w = i >= 0 ? wlOf(i) : -1;
    if(w < 0) return;
    row.classList.add("wlc");
    if(w === i) row.classList.add("wlhead");
    row.style.setProperty("--wl", warlordColor(appState.S.units[w], wsC.indexOf(w)));
  });
  /* Squadron and Warlord (J216): a tag and a uid on the unit; the empty
     choice drops it. */
  box.querySelectorAll(".sqin").forEach(sel => sel.onchange = () => {
    const u = appState.S.units[+sel.dataset.u];
    if(!u) return;
    if(sel.value) u.sq = sel.value; else delete u.sq;
    render();
  });
  /* Squadron merge (31.10.2026): the open unit's Squadron menu */
  box.querySelectorAll(".mergein").forEach(sel => sel.onchange = () => {
    const u = appState.S.units[+sel.dataset.u];
    if(!u || !sel.value) return;
    mergeChoice(u, sel.value);
    render();
  });
  box.querySelectorAll(".wlin").forEach(sel => sel.onchange = () => {
    const u = appState.S.units[+sel.dataset.u];
    if(!u) return;
    if(sel.value) sendSkwadron(u, sel.value);
    render();
  });
  /* J232: the Warlord block's skwadron menu - split, or join another of his
     of the same kind */
  box.querySelectorAll(".wlsq").forEach(sel => sel.onchange = () => {
    const us = sel.dataset.wlsq.split(",").map(i => appState.S.units[+i]).filter(Boolean), v = sel.value;
    if(!us.length || !v) return;
    if(v === "split") us.forEach(u => { delete u.sq; });
    else if(/^join:/.test(v)){
      const t2 = appState.S.units[+v.slice(5)];
      if(!t2) return;
      const tag = t2.sq || freeSqTag();
      t2.sq = tag; us.forEach(u => { u.sq = tag; });
    }
    /* UX-01: a new tiddla of these escorts at its minimum, his and with his
       clan, as + from the catalogue gives it */
    else if(/^again:/.test(v)){
      const src = appState.S.units[+v.slice(6)], RF = fleetResolved();
      const wi = src && RF.command ? RF.command[appState.S.units.indexOf(src)] : -1;
      if(wi < 0) return;
      appState.ACTIVE_WL = appState.S.units[wi].uid;
      addUnitFrom(appState.S.li, src.s, src.e, null);
      return;
    }
    appState.JUST = { unit: us[0] };
    render();
  });
  /* The Warlord block (J226): one tap each - the Warlord new skwadrons go
     to, his re-rolls, his clan on every skwadron, a kroozer pair. */
  box.querySelectorAll("[data-wlactive]").forEach(b => b.onclick = () => {
    const w = appState.S.units[+b.dataset.wlactive]; if(!w) return;
    appState.ACTIVE_WL = w.uid; render(); });
  box.querySelectorAll("[data-wlrr]").forEach(b => b.onclick = () => {
    const w = appState.S.units[+b.dataset.wlrr]; if(!w) return;
    setWarlordRerolls(w, +b.dataset.n); render(); });
  box.querySelectorAll("[data-wlclan]").forEach(b => b.onclick = () => {
    const wi = +b.dataset.wlclan, R0 = fleetResolved(), w = appState.S.units[wi];
    const W = (R0.warlords || []).filter(x => x.unit === wi)[0]; if(!W || !w) return;
    if(b.dataset.c) w.clan = b.dataset.c; else delete w.clan;
    /* a commandeered escort's tiddla pays the clan once (Fleets p. 371) */
    W.units.forEach(i => { if(!isCommandeered(appState.S.units[i])) setClan(appState.S.units[i], b.dataset.c); });
    render(); });
  /* Aboard (J215): the player's pick is the ship's uid; Automatic drops it. */
  box.querySelectorAll(".abin").forEach(sel => sel.onchange = () => {
    const u = appState.S.units[+sel.dataset.u];
    if(!u) return;
    if(sel.value) u.aboard = sel.value; else delete u.aboard;
    render();
  });
  /* What changed since the last render says so itself: the row just added
     or moved is washed, and a price that moved (an option, an upgrade, the
     squadron's size) answers on its own number. */
  box.querySelectorAll(".unit").forEach(row => {
    const u = appState.S.units[+row.dataset.ui], el = row.querySelector(".pts");
    if(!u || !el) return;
    const now = parseInt(el.textContent, 10), was = LAST_PTS.get(u);
    if(was != null && was !== now) el.classList.add("bump");
    LAST_PTS.set(u, now);
    if(appState.JUST && appState.JUST.unit === u) row.classList.add(appState.JUST.merged ? "merged" : "new");
    if(GOING.has(u)) row.classList.add("going");
  });
  /* a merge pulls its squadron's group row together (merge.js) */
  if(appState.JUST && appState.JUST.merged)
    box.querySelectorAll(".unit.mixg").forEach(r => { if(r.dataset.mixtag === appState.JUST.merged) r.classList.add("merged"); });

  /* Remove answers first and acts after: the button and its row turn red
     for a moment, then the unit goes, and the next unit's Remove is brought
     under the same finger. The unit is looked up again when the moment is
     over - itself, not its index - because another tap may have rebuilt the
     pane in between. The last unit of the list leaves nothing under the
     finger: there the next tap must not find a Remove it did not aim at. */
  box.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
    const u = appState.S.units[+b.dataset.del];
    if(!u || GOING.has(u)) return;
    GOING.add(u); b.closest(".unit").classList.add("going");
    setTimeout(() => {
      GOING.delete(u);
      const i = appState.S.units.indexOf(u);
      if(i < 0) return;
      const at = `#fleet .unit[data-ui="${i}"] [data-del]`, now = document.querySelectorAll(at)[0];
      appState.S.units.splice(i, 1);
      appState.JUST = { pop: rowSelOf(u), keep: now && i < appState.S.units.length ? [{ sel: at, mid: midY(now) }] : null };
      render();
    }, GOING_MS); });
  /* + on a unit (user 8.11.2026): a copy right after it, at once */
  box.querySelectorAll("[data-dup]").forEach(b => b.onclick = () => {
    const i = +b.dataset.dup;
    if(!appState.S.units[i]) return;
    const at = `#fleet .unit[data-ui="${i}"] [data-dup]`;
    appState.JUST = { keep: [{ sel: at, mid: midY(b) }] };
    duplicateUnit(i);
  });
  /* Reorder: drag a row's grip onto another row (its top or bottom edge),
     or press an arrow key on the grip. Merge (31.10.2026): drop it on the
     middle of a row of its kind - a unit or a squadron - and the two are one
     squadron. The two look apart all the way: a reorder draws a line
     between the rows, a merge rings the row it would join and says
     "Merge" on it (red-edged when the book forbids the mix, which is still
     done), and after the drop a reorder washes the moved row while a merge
     pulls the squadron together. */
  let dragFrom = null;
  const clearMarks = () => box.querySelectorAll(".unit").forEach(u => {
    u.classList.remove("dragging", "over-before", "over-after", "over-merge", "over-merge-bad");
    delete u.dataset.mergeLabel; });
  box.querySelectorAll(".grip").forEach(g => {
    g.ondragstart = e => {
      dragFrom = +g.dataset.grip;
      try{ e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(dragFrom)); }catch(x){}
      g.closest(".unit").classList.add("dragging");
      DRAGS.on = true;
    };
    g.ondragend = () => { dragFrom = null; clearMarks(); dragScrollStop(); };
    g.onkeydown = e => {
      if(e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      e.preventDefault();
      const from = +g.dataset.grip, dir = e.key === "ArrowUp" ? -1 : 1, mu = appState.S.units[from];
      /* J232: a Warlord's arrow moves his whole group; a row that crosses
         a Warlord becomes his */
      if(L().clanz) clanzPin();
      if(L().clanz && clanzMoveBlock(mu, dir)){ /* nothing else moves */ }
      else {
        if(!moveUnit(from, from + dir)) return;
        if(L().clanz) clanzAfterMove(mu);
      }
      render();
      const ng = $("#fleet").querySelector(`.grip[data-grip="${appState.S.units.indexOf(mu)}"]`);
      if(ng) ng.focus();
    };
  });
  const RFm = fleetResolved();
  box.querySelectorAll(".unit").forEach(row => {
    const half = e => { const r = row.getBoundingClientRect(); return e.clientY < r.top + r.height / 2; };
    /* the middle of the row merges: a quarter of the row at each edge, at
       most 22 px, stays a reorder (a one-line row is half merge) */
    const zone = e => {
      const r = row.getBoundingClientRect(), edge = Math.min(22, r.height / 4), y = e.clientY - r.top;
      return y < edge ? "before" : y > r.height - edge ? "after" : "mid"; };
    const mergeAt = e => dragFrom != null && zone(e) === "mid" ? dropMergeTarget(dragFrom, row, RFm) : null;
    row.ondragover = e => {
      if(dragFrom == null) return;
      e.preventDefault();
      const m = mergeAt(e);
      try{ e.dataTransfer.dropEffect = m ? "link" : "move"; }catch(x){}
      if(m){
        row.classList.remove("over-before", "over-after");
        row.classList.add("over-merge"); row.classList.toggle("over-merge-bad", !!m.warn);
        row.dataset.mergeLabel = m.warn ? "Merge – " + m.warn : m.tag ? "Merge into squadron " + m.tag : "Merge into one squadron";
        return;
      }
      row.classList.remove("over-merge", "over-merge-bad"); delete row.dataset.mergeLabel;
      if(row.dataset.ui == null){ row.classList.remove("over-before", "over-after"); return; }
      const before = half(e);
      row.classList.toggle("over-before", before); row.classList.toggle("over-after", !before);
    };
    row.ondragleave = () => { row.classList.remove("over-before", "over-after", "over-merge", "over-merge-bad"); delete row.dataset.mergeLabel; };
    row.ondrop = e => {
      if(dragFrom == null) return;
      e.preventDefault();
      const idx = +row.dataset.ui, from = dragFrom, m = mergeAt(e);
      dragFrom = null;
      dragScrollStop();
      if(m){
        const mu = appState.S.units[from];
        if(mergeInto(mu, m.tag || m.unit)){ render(); return; }
      }
      if(!(idx >= 0)){ clearMarks(); return; }
      let to = half(e) ? idx : idx + 1;
      if(to > from) to--;                 /* the row leaves its old slot first */
      const mu = appState.S.units[from];
      /* J232: under another Warlord it is his (clanzAfterMove) */
      if(L().clanz) clanzPin();
      if(moveUnit(from, to)){ if(L().clanz) clanzAfterMove(mu); render(); } else clearMarks();
    };
  });
  box.querySelectorAll(".rolebtn").forEach(b => b.onclick = () =>
    setRole(appState.S.units[+b.dataset.u], b.dataset.role));
  box.querySelectorAll(".stepper button").forEach(b => b.onclick = () => {
    const u = appState.S.units[+b.dataset.u];
    u.n = Math.min(+b.dataset.max || Infinity, Math.max(1, (u.n||1) + (+b.dataset.d))); render(); });
  box.querySelectorAll(".hullsel").forEach(sel => sel.onchange = () => {
    const u = appState.S.units[+sel.dataset.u];
    if(!u) return;
    setHull(u, sel.value);
    render();
  });
  box.querySelectorAll(".nmin").forEach(i => i.oninput = () => {
    appState.S.units[+i.dataset.u].name = i.value; save(); });
  box.querySelectorAll(".notein").forEach(i => i.oninput = () => {
    appState.S.units[+i.dataset.u].note = i.value; save(); });
  /* A price being typed is not a price that jumped: the number the next
     render compares against follows the typing. */
  box.querySelectorAll(".cpts").forEach(i => i.oninput = () => {
    const u = appState.S.units[+i.dataset.u];
    u.custom = parseInt(i.value, 10) || 0; LAST_PTS.set(u, unitPts(u));
    renderTop(); renderChecks(); save(); });
  box.querySelectorAll(".adjin").forEach(i => i.oninput = () => {
    const u = appState.S.units[+i.dataset.u];
    u.adj = parseInt(i.value, 10) || 0; LAST_PTS.set(u, unitPts(u));
    i.closest(".unit").querySelector(".pts").textContent = unitPts(u) + " pts";
    renderTop(); renderChecks(); save(); });
  box.querySelectorAll("[data-oq]").forEach(b => b.onclick = () => {
    const u = appState.S.units[+b.dataset.u], i = +b.dataset.oq, sh2 = shipOf(u);
    if(!sh2 || !sh2.ol[i]) return;
    applyTransition(u, { type: "quantity", id: sh2.ol[i].id, qty: optCount(u, i) + (+b.dataset.d) });
    render(); });
  box.querySelectorAll(".tri button").forEach(b => b.onclick = () => {
    const u = appState.S.units[+b.dataset.u];
    if(b.dataset.us != null && b.dataset.us !== "")
      setUpState(u, +b.dataset.us, +b.dataset.ue, b.dataset.v);
    else
      setOptState(u, +b.dataset.o, b.dataset.v);
    render(); });
  box.querySelectorAll(".memin").forEach(i => i.oninput = () => {
    appState.S.units[+i.dataset.u].members = i.value; save(); });
  /* Remember the open state; do not re-render here, or the click that
     opened the panel would immediately rebuild it. */
  box.querySelectorAll(".upmore").forEach(d => d.addEventListener("toggle", () => {
    const u = appState.S.units[+d.dataset.u];
    if(u){ u.upsOpen = d.open ? 1 : 0; save(); }
  }));
  /* the refit tables' box: open or shut as the player left it, this session */
  box.querySelectorAll("details.upinfo").forEach(d => d.addEventListener("toggle", () => {
    if(d.open) upInfo().add(d.dataset.upinfo); else upInfo().delete(d.dataset.upinfo);
  }));
}
/* Da Ork Clanz: the Blood Axe commandeered escorts are drawn right after the
   tiddla section they join (user 29.10.2026: "I did not figure out how to add
   the IN and Chaos ships" - the book's list prints them last, below Rogue
   Traders). parts: the sections' markup, by section index. */
export function clanzOrder(parts, SL, foreign){
  if(foreign || !SL.clanz || SL !== L()) return parts;
  const b = baSec(), t = SL.secs.findIndex((s, i) => clanzIn(i, SL.clanz.tiddla));
  if(b < 0 || t < 0 || b === t + 1) return parts;
  const out = parts.slice(), moved = out.splice(b, 1)[0];
  out.splice(b > t ? t + 1 : t, 0, moved);
  return out;
}
/* the refit boxes left open, this session (made on first use: the fleet pane
   can be drawn before this module has run to its end) */
const upInfo = () => appState.UPINFO || (appState.UPINFO = new Set());
/* Da Ork Clanz: the Blood Axe Warlord's ship's Imperial Navy refit row (p. 371) */
function isRefitUp(up){
  const C = L().clanz;
  return !!(C && C.refit_re && new RegExp(C.refit_re, "i").test(String(up.label || "")));
}
