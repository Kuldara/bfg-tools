/* The set-up before a game: Leadership, the tables the book rolls before a
   battle, the order of the squadrons, and Start. */
import { esc, title } from "../../../packages/ui/format.js";
import { IN_REFITS, inRefitKind, pregameEffects, pregameRolls, pregameText } from "../../../packages/ui/pregame-tables.js";
import PLAY from "../rules.js";
import { bbPartners, builderTool, carriersOf, cmdsAboard, cmdShips, fleetRR, gameName, groupUnits, grpHTML, grpLabel, isApplied, isBbSwapper, isClanzWarlord, isEscGrp, isFreeCard, ldPlanOf, ldRollers, loadPlay, paidModels, preCounts, preRollsOf, skwHead, skwName, skwUnits, sqnShip, swapPlay, swapRecs, tiddlaHeads, toolBtn, wlPartners, wlShip, ygChoice, ygEligible, ygFree } from "./game-state.js";
import { baseName, classTag, unitName } from "./derived.js";
import { fleetPoints } from "./fleet-document.js";
import { helpTool } from "./help.js";
import { MID, TIMES } from "./helpers.js";
import { factsCard } from "./load-screen.js";
import { edgeHandle, peerSetupCard, sidesStrip } from "./peer.js";
import { rrWords } from "./rerolls.js";
import { sqColor } from "./roster.js";
import { appState } from "./state.js";

/* ---- Rolling before the game (user 31.10.2026, RULINGS.md T44) -------- */
export const bookPg = (book, page) => (book === "Fleets" ? "Fleets p. " : "p. ") + page;
/* the range a plan gives: its table's lowest and highest, the modifiers,
   at most 10 (p. 48) */
function ldRange(p){
  const vals = [1, 2, 3, 4, 5, 6].map(d => PLAY.ldFromDie(p, d).value);
  return Math.min.apply(null, vals) + "-" + Math.max.apply(null, vals);
}
/* The fleet's own Leadership rules, shut until opened: which table each
   ship rolls on with what it adds, who does not roll, and the other dice
   of the set-up with their tables in full. */
export function ldGuide(){
  const groups = {}, order = [], fixed = [], manual = [];
  appState.U.forEach((x, i) => {
    if(x.R.kind !== "ship") return;
    const p = ldPlanOf(i);
    if(!p) return;
    if(!p.roll){ (p.manual ? manual : fixed).push({ i, p }); return; }
    const key = p.table.name + "|" + p.mods.concat(p.after || []).map(m => m.t + m.v).join(",");
    if(!groups[key]){ groups[key] = { p, ships: [] }; order.push(key); }
    groups[key].ships.push(i);
  });
  const names = is => { const c = {}; is.forEach(i => { const n = title(appState.U[i].R.className); c[n] = (c[n] || 0) + 1; }); return Object.keys(c).map(n => esc(n) + (c[n] > 1 ? " " + TIMES + c[n] : "")).join(", "); };
  const rows = order.map(k => { const g = groups[k], p = g.p;
    return `<li><b>${esc(p.table.name)} table</b> (${bookPg(p.table.book, p.table.page)}): D6 ${esc(p.table.rows)}${p.mods.map(m => `; ${m.v > 0 ? "+" : ""}${m.v} ${esc(m.t)} (Fleets p. ${m.page})`).join("")}${(p.after || []).map(m => `; ${m.v} ${esc(m.t)}, after everything else (Fleets p. ${m.page})`).join("")} ${MID} <b>Ld ${ldRange(p)}</b><br><small>${names(g.ships)}</small></li>`; });
  fixed.forEach(f => rows.push(`<li><b>${esc(unitName(f.i))}</b>: ${f.p.vanguard ? "Ld = its vessels left, at most 10" : "Ld " + f.p.value}, not rolled ${MID} ${esc(f.p.note)} (${bookPg(f.p.book, f.p.page)})</li>`));
  if(manual.length) rows.push(`<li><b>${names(manual.map(f => f.i))}</b>: ${esc(manual[0].p.note)}. Tap the value yourself.</li>`);
  const R0 = appState.U.map(x => x.R);
  const txt = R0.map(R => (R.rules || []).map(r => String(r.t || "")).join(" ")).join(" ");
  const extra = [
    "Roll Ld rolls a D6 for every ship still without a value, on its own table with what the book adds; Roll upgrades does the same for the dice below. Nothing is rolled twice: change a value as you would set it by hand, with an Ld tile or the upgrade's list.",
    "One roll per capital ship and one per escort squadron (p. 45); a capital squadron tests on its highest Ld (p. 95). Nothing goes above 10 (p. 48).",
    appState.U.some(x => x.R.kind === "commander" && x.R.leadership && x.R.leadership.value != null) ? "A commander's Leadership goes on his ship after the roll - the fleet commander's on his flagship, every other commander's on the ship he is aboard: a fixed value replaces the roll, a bonus is added (at most what his line says, else 10). The row marks the change: the roll striped, the value it plays at ringed, and a line says why." : "",
    R0.some(R => R.gifts) ? "Adeptus Mechanicus: a ship that rolls a natural 6 for its Leadership may choose its Mechanicus Gift instead of rolling it, unless it carries an Archmagos (Fleets p. 118)." : "",
    /swap Leadership ratings with a Kill Kroozer or Terror Ship/i.test(txt) ? "Ork battleships: when the Leadership is generated, a battleship may swap its value with a Kill Kroozer or Terror Ship of the fleet (Fleets pp. 376-381) - Zukov's Klaw is a Terror Ship (p. 383). Choose it with Swap Ld on the battleship's row: the two values change places at once, and a tap on either ends it." : "",
    appState.L0 && appState.L0.clanz ? "Da Ork Clanz: a Warlord may swap his ship's Leadership with any one ship or escort squadron under his command (Fleets p. 374) - Swap Ld on his row. A battleship's swap comes first, then the Warlords', then Young Gunz and Mob Rule (Rulebook p. 123, T63)." : "",
    tiddlaHeads().length ? "Young Gunz (Fleets p. 372): an Ork escort skwadron on Ld 5 or 6 - after the Orks' -1 and any swap, before Mob Rule - gets one escort for free: any Ork escort class of the list costing no more than the cheapest escort paid for in it, its options for each vessel counted (Klaws, p. 390), ten at most. Apply takes the cheapest class paid for, or the one you chose before; the mark's list changes it or says No free escort. The free escort is 0 pts and concedes no VP (T63)." : "",
    tiddlaHeads().length ? "Mob Rule (Fleets p. 372): +1 Ld while a skwadron has more than five ships, the free one and any commandeered ones counted. After Apply the page adds it to every Leadership the skwadron uses, and takes it off when five are left; a swap does not move it (T63). A Blood Axe tiddla rolls its one Ld on the Ork table (Rulebook p. 45, Fleets p. 360)." : "",
    R0.some(R => pregameRolls(R).some(r => r.key === "xeno")) ? "Xenotech Long Range Sensors: +1 to base Leadership, max 10 (Fleets pp. 151, 185) - the page adds it, a named modifier." : ""
  ].filter(Boolean);
  /* the other dice: each table once, with the ships that roll on it */
  const tabs = {}, tOrder = [];
  appState.U.forEach((x, i) => pregameRolls(x.R).forEach(r => { if(!tabs[r.key]){ tabs[r.key] = { r, who: [] }; tOrder.push(r.key); } tabs[r.key].who.push(i); }));
  const tabHTML = tOrder.map(k => { const t = tabs[k], r = t.r;
    const body = r.two ? r.tables.map(T => `<div class="pg-t"><h6>${esc(T.roll)} ${esc(T.name)} <span>Rulebook p. ${T.page}</span></h6><ol>${T.rows.map(x => `<li><i>${esc(x[0])}</i> &ndash; ${x[1]}</li>`).join("")}</ol></div>`).join("")
      : r.rows ? `<ol>${r.rows.map(x => `<li><i>${esc(x[0])}</i> &ndash; ${x[1]}</li>`).join("")}</ol>` : "";
    return `<div class="pg-tab"><h5>${esc(r.title)} <span>Fleets p. ${r.page}</span></h5><p>${esc(r.note)}</p>${body}<small>${t.who.map(i => esc(unitName(i))).join(", ")}</small></div>`; }).join("");
  return `<details class="ldguide"${appState.V.ldGuide ? " open" : ""}><summary>Leadership rules of this fleet${tOrder.length ? " and the other pre-game dice" : ""}</summary>
    <ul>${rows.join("")}</ul>${extra.map(t => `<p>${esc(t)}</p>`).join("")}${tabHTML ? `<h4>Rolled before the game</h4>${tabHTML}` : ""}</details>`;
}
/* the roll buttons, an option beside the taps: only while something is
   still without a value. No re-roll (user 31.10.2026): once rolled, a change
   is made as a manual input - an Ld tile or the upgrade's select. */
function rollBar(){
  const rollers = ldRollers(), open = rollers.filter(i => appState.G.st[i].ld == null).length;
  const pc = preCounts();
  /* Da Ork Clanz with a tiddla (the owner's design 4.11.2026, T63): Roll Ld
     stays in place, grey, once every ship has its Ld, so the Apply button
     under it never moves under the finger; other fleets as before (T44) */
  const yg = tiddlaHeads().length > 0;
  const ldBtn = open ? `<button class="btn sec" data-act="rollld">Roll Ld<small>${open === rollers.length ? open + " to roll" : open + " still to roll"}</small></button>`
    : yg ? `<button class="btn sec" data-act="rollld" disabled>Roll Ld<small>every ship has its Ld</small></button>` : "";
  const preBtn = pc.open ? `<button class="btn sec" data-act="rollpre">Roll upgrades<small>${pc.open} to roll</small></button>` : "";
  return ldBtn || preBtn || yg ? `<div class="rollbar${yg ? " yg" : ""}">${ldBtn}${yg ? ygButton() : ""}${preBtn}</div>` : "";
}
/* the ships still without an Ld, one per skwadron (one roll, Rulebook p. 45) */
function ldMissing(){
  const seen = {};
  return appState.U.filter((x, i) => {
    if(x.R.kind !== "ship" || appState.G.st[i].ld != null) return false;
    const k = skwHead(i);
    if(seen[k]) return false;
    seen[k] = 1; return true;
  }).length;
}
/* Apply Young Gunz & Mob Rule (T63): grey until every Ld is in; Applied
   with what it did; Apply again after a change; after Start Mob Rule only */
function ygButton(){
  const G = appState.G, heads = tiddlaHeads(), pend = heads.filter(h => !isApplied(h)), miss = ldMissing();
  let lab = "Apply Young Gunz &amp; Mob Rule", sm, on = true, done = false;
  if(miss){ on = false; sm = "when every ship has its Ld " + MID + " " + miss + " missing"; }
  else if(G.started){
    if(pend.length){ lab = "Apply Mob Rule"; sm = "Young Gunz was before the game (Fleets p. 372)"; }
    else { on = false; done = true; lab = "Applied \u2713"; sm = "before the game"; }
  }
  else if(!G.ygApplied) sm = heads.length + " skwadron" + (heads.length === 1 ? "" : "s") + " " + MID + " Fleets p. 372";
  else if(pend.length){ lab = "Apply again"; sm = pend.length + " changed since " + MID + " Fleets p. 372"; }
  else { on = false; done = true; lab = "Applied \u2713"; sm = ygSummary(); }
  return `<button class="btn ygbtn${done ? " done" : ""}" data-act="ygapply"${on ? "" : " disabled"}>${lab}<small>${esc(sm)}</small></button>`;
}
/* what Apply did, for the grey button: "+1 Brute, Mob Rule on 2" */
function ygSummary(){
  const heads = tiddlaHeads(), out = [];
  heads.forEach(h => { const f = ygFree(h); if(f) out.push("+1 " + f.label.split(" ")[0]); });
  const mob = heads.filter(h => PLAY.mobRule(skwUnits(h))).length;
  if(mob) out.push("Mob Rule on " + mob);
  return out.join(" " + MID + " ") || "nothing to add";
}
/* the row's dice: the Leadership's die and sum; one select per pre-game
   roll, to pick by hand or change what was rolled. The chosen result's short
   text sits under the select, and the whole table is the tooltip of the
   select and of each option (user 2.11.2026). */
const plain = t => String(t == null ? "" : t).replace(/<[^>]+>/g, "").replace(/&ndash;/g, "-").replace(/&amp;/g, "&");
function rowDice(i){
  const st = appState.G.st[i], p = ldPlanOf(i);
  /* a value a tap ended a swap with stays (T63): said so, not the old die */
  const ld = st.ldKept && st.ldRoll != null ? ` ${MID} <span class="dice">Ld ${st.ldRoll} kept from an ended swap (Fleets p. ${st.ldKept === true ? 374 : st.ldKept})</span>`
    : st.ldWhy && st.ld != null ? ` ${MID} <span class="dice">${st.ldDie == null ? "" : "rolled "}${esc(st.ldWhy)}</span>` : "";
  const man = p && p.manual ? ` ${MID} ${esc(p.note)}` : "";
  const pre = preRollsOf(i).map(r => {
    const v = (st.pre || {})[r.key];
    const cur = v ? (r.two ? v.k + "-" + v.d : String(v.d)) : "";
    const opts = r.two
      ? IN_REFITS.map((T, t) => `<optgroup label="${esc(T.roll + " " + T.name)}">${T.rows.map((x, d) => { const val = (2 * t + 1) + "-" + (d + 1); const sel = v && inRefitKind(v.k) === T && v.d === d + 1; return `<option value="${val}"${sel ? " selected" : ""} title="${esc(plain(x[1]))}">${esc(T.name.replace(/ refit$/, ""))} ${d + 1}: ${esc(x[0])}</option>`; }).join("")}</optgroup>`).join("")
      : [1, 2, 3, 4, 5, 6].map(d => `<option value="${d}"${cur === String(d) ? " selected" : ""}${r.rows ? ` title="${esc(plain(r.rows[d - 1][1]))}"` : ""}>${d}${r.rows ? " " + esc(r.rows[d - 1][0]) : ""}</option>`).join("");
    /* the table in full as the tooltip, and the chosen row's text under the select */
    const table = r.two ? IN_REFITS.map(T => T.roll + " " + T.name + ":\n" + T.rows.map((x, d) => "  " + (d + 1) + " " + plain(x[0]) + " - " + plain(x[1])).join("\n")).join("\n")
      : r.rows ? r.rows.map((x, d) => (d + 1) + " " + plain(x[0]) + " - " + plain(x[1])).join("\n") : "";
    const row = v ? (r.two ? inRefitKind(v.k).rows[v.d - 1] : r.rows ? r.rows[v.d - 1] : null) : null;
    const desc = row && row[1] ? `<em class="predesc">${row[1]}${appliedText(i, r)}</em>` : "";
    const choose = r.key === "gift" && st.giftChoice ? ` <em class="dice">natural 6 on Ld: may choose (Fleets p. 118)</em>` : "";
    const how = v ? (v.how === "roll" ? "rolled" : "chosen") : (r.pick ? "pick" : "to roll");
    return `<label class="pre${v ? "" : " open"}"><span>${esc(r.title)} <i>${how}</i></span><select data-sel="pre" data-i="${i}" data-key="${r.key}" aria-label="${esc(r.title)}"${table ? ` title="${esc(table)}"` : ""}><option value="">${r.pick ? "choose" : "roll or choose"}</option>${opts}</select>${choose}${desc}</label>`;
  }).join("");
  return { line: ld + man, pre: pre ? `<div class="pres">${pre}</div>` : "" };
}
/* What a rolled result changed on the card, in the numbers the card now
   shows (st.fx, game-state.js syncPre): "on the card: 15 hits, 20 cm". A
   result that changes no number says nothing here. */
function appliedText(i, r){
  const f = pregameEffects([r], appState.G.st[i].pre);
  /* what a commander rolled is on the ship he is aboard (Fleets p. 151) */
  const s = appState.U[i].R.kind === "commander" ? wlShip(i) : i;
  if(!Object.keys(f).length || s == null) return "";
  const v = PLAY.view(appState.U[s].R, appState.G.st[s], appState.G.fleet), out = [];
  if(f.hitsPct) out.push(v.max + " hits");
  if(f.speed) out.push(v.speed.base != null ? v.speed.base + " cm" : (f.speed > 0 ? "+" : "") + f.speed + " cm");
  if(f.shields) out.push(v.shields.base != null ? v.shields.base + " shield" + (v.shields.base === 1 ? "" : "s") : "+" + f.shields + " shield");
  if(f.turrets) out.push(v.turrets.base != null ? v.turrets.base + " turret" + (v.turrets.base === 1 ? "" : "s") : "+" + f.turrets + " turret");
  if(f.ld) out.push("Ld +" + f.ld);
  if(f.repair) out.push("+" + f.repair + " repair die");
  return ` <b>on ${s === i ? "the card" : "his ship's card"}: ${esc(out.join(", "))}</b>`;
}
/* on the card: what was rolled before the game for the ship and by the
   commanders aboard it, with its page */
export function preLine(i){
  const rs = [i].concat(cmdsAboard(i)).flatMap(j => preRollsOf(j).map(r => ({ r, v: (appState.G.st[j].pre || {})[r.key] }))).filter(x => x.v);
  if(!rs.length) return "";
  return `<p class="preline">${rs.map(({ r, v }) => { const row = r.two ? inRefitKind(v.k).rows[v.d - 1] : r.rows ? r.rows[v.d - 1] : null;
    return `<b>${esc(r.title)}:</b> ${esc(pregameText(r, v))}${row ? " &ndash; " + row[1] : ""} (${r.two ? "Rulebook pp. 158-159" : (r.key === "crew" ? "Rulebook" : "Fleets") + " p. " + r.page})`; }).join("<br>")}</p>`;
}
/* ---- Young Gunz, Mob Rule and the swaps on the set-up rows (T63) ----- */
/* The value a row plays at - the base, and Mob Rule's +1 on an applied
   skwadron of more than five (Fleets p. 372) - and its first value (the roll
   or the tap before any swap). When they differ the first one is striped,
   the lit one ringed, and a line says why. */
/* A commander's line on his ship and Long Range Sensors' +1 (Fleets
   p. 185) change the value after the roll too: the same marks (user
   8.11.2026: "a colour mark after the roll and an explanation, as Clanz
   does with Mob Rule"). */
function setLdInfo(i){
  const st = appState.G.st[i];
  if(st.ld == null) return { lit: st.ldRoll, first: st.ldRoll, moved: false };
  const sens = (st.fx && st.fx.ld) | 0;
  if(st.ldFrom === "commander"){
    const lit = Math.min(10, st.ld + sens);
    return { lit: lit, first: st.ldRoll != null ? st.ldRoll : lit, moved: st.ldRoll != null && lit !== st.ldRoll };
  }
  if(st.ldFrom != null) return { lit: st.ldRoll != null ? st.ldRoll : st.ld, first: st.ldRoll, moved: false };
  const h = skwHead(i), mob = PLAY.mobRule(skwUnits(h));
  const lit = Math.min(10, st.ld + (mob ? 1 : 0) + sens), first = st.ldRoll != null ? st.ldRoll : st.ld;
  return { lit: lit, first: first, moved: lit !== first };
}
/* The values a ship's own plan can give (user 8.11.2026: "grey the Ld
   numbers that are impossible for the faction"): its table with what the
   book adds, or the value the book sets. Greyed, still a tap - a rule the
   page does not know may give another. On a commander's ship the tiles are
   the roll's, so its table too (the value he gives is ringed, never grey). */
function ldPossible(i){
  const st = appState.G.st[i], p = ldPlanOf(i);
  if(!p) return null;
  if(p.roll) return [1, 2, 3, 4, 5, 6].map(d => PLAY.ldFromDie(p, d).value);
  if(p.vanguard) return [Math.min(10, (st.members || []).length)];
  return p.value != null ? [p.value] : null;
}
function ldTiles(i){
  const n = setLdInfo(i), ok = ldPossible(i);
  return PLAY.LD_VALUES.map(v => {
    const on = v === n.lit, was = n.moved && v === n.first, imp = !on && !was && !!ok && ok.indexOf(v) < 0;
    return `<button class="${on ? "on" + (n.moved ? " chg" : "") : was ? "was" : imp ? "imp" : ""}" data-act="ld" data-i="${i}" data-arg="${v}"${was ? ` aria-label="${v}, before the change"` : imp ? ` aria-label="${v}, not on this ship's table"` : ""}>${v}</button>`;
  }).join("");
}
/* "Ld 8 -> 6: swapped with Terror Ship (Fleets p. 374), 6 -> 7: Mob Rule
   +1, 7 ships with the free Savage (Fleets p. 372)" - on a skwadron's first
   card or a ship's own row */
function whyLine(i){
  const st = appState.G.st[i], h = skwHead(i);
  if(st.ld == null) return "";
  const sens = (st.fx && st.fx.ld) | 0;
  /* a commander's line on his ship: "Ld 7 -> 8: Chaos Lord aboard, his Ld 8
     stands in for the roll" */
  if(st.ldFrom === "commander"){
    const j = cmdShips()[i], C = j != null ? appState.U[j].R : null, ld = C && C.leadership, out = [];
    const pg = C && C.source && C.source.page ? " (Fleets p. " + C.source.page + ")" : "";
    const late = ((ldPlanOf(i) || {}).after || []).map(m => ", then " + m.v + " " + m.t + " (Fleets p. " + m.page + ")").join("");
    /* "Chaos Lord (Ld +1)": the line says the +1 itself */
    const who = j != null ? esc(unitName(j).replace(/\s*\(Ld[^)]*\)/i, "")) : "";
    if(ld && st.ldRoll != null && st.ld !== st.ldRoll)
      out.push("Ld " + st.ldRoll + " → " + st.ld + ": " + who + " aboard, " + (ld.kind === "fixed" ? "his Ld " + ld.value + " stands in for the roll" : "+" + ld.value + (ld.max ? ", at most " + ld.max : "")) + pg + late);
    /* a fixed line and nothing rolled: his value is the ship's, no roll */
    else if(ld && ld.kind === "fixed" && st.ldRoll == null)
      out.push("Ld " + st.ld + ": " + who + " aboard, his " + (late ? "Ld " + ld.value : "Leadership") + " stands in for the roll" + pg + late);
    if(sens) out.push((out.length ? "" : "Ld ") + st.ld + " → " + Math.min(10, st.ld + sens) + ": Long Range Sensors +" + sens + " (Fleets p. " + (st.fx.ldPage || 185) + ")");
    return out.length ? `<p class="chgwhy">${out.join(" " + MID + " ")}</p>` : "";
  }
  if(h !== i || st.ldFrom != null) return "";
  const parts = [], steps = swapPlay().steps[h] || [];
  steps.forEach(s => parts.push((parts.length ? "" : "Ld ") + s.from + " \u2192 " + s.to + ": swapped with " + esc(skwName(+s.with)) + " (Fleets p. " + s.page + ")"));
  const us = skwUnits(h);
  if(PLAY.mobRule(us)){
    const f = ygFree(h);
    parts.push((parts.length ? "" : "Ld ") + st.ld + " \u2192 " + Math.min(10, st.ld + 1) + ": Mob Rule +1, " + PLAY.skwadronModels(us) + " ships" + (f ? " with the free " + esc(f.label.split(" ")[0]) : "") + " (Fleets p. 372)");
  }
  if(sens){ const b = Math.min(10, st.ld + (PLAY.mobRule(us) ? 1 : 0)); parts.push((parts.length ? "" : "Ld ") + b + " \u2192 " + Math.min(10, b + sens) + ": Long Range Sensors +" + sens + " (Fleets p. " + (st.fx.ldPage || 185) + ")"); }
  return parts.length ? `<p class="chgwhy">${parts.join(" " + MID + " ")}</p>` : "";
}
/* the mark's list: the classes the free escort may be, at their list prices,
   and No free escort (Young Gunz is optional, T63) */
function ygSelect(h){
  const ch = ygChoice(h), cur = appState.G.st[h].yg;
  const opts = (ch ? ch.allowed : []).map(c => `<option value="${esc(c.label)}"${cur === c.label ? " selected" : ""}>${esc(c.label)} ${MID} ${c.price} pts</option>`).join("");
  return `<select class="mini" data-sel="yg" data-i="${h}" aria-label="The free escort (Young Gunz, Fleets p. 372)">${opts}<option value="none"${cur === "none" ? " selected" : ""}>No free escort</option></select>`;
}
/* the marks of a row: "+1 Brute Ram Ship" on the card the free escort joins
   (or its own), "+1 Ld, Mob Rule" on the skwadron's first card */
function ygMarks(i){
  const G = appState.G, h = skwHead(i), st = G.st[h];
  if(tiddlaHeads().indexOf(h) < 0) return "";
  const out = [], f = ygFree(h), us = skwUnits(h);
  if(f && f.card === i){
    const name = esc(title(appState.U[f.card].R.className));
    out.push(G.started
      ? `<div class="marks"><span class="mark">+1 ${name}</span><span class="marksub">taken at set-up: a ${esc(f.label.split(" ")[0])}, free (Fleets p. 372)</span></div>`
      : `<div class="marks"><span class="mark">+1 ${name}</span>${ygSelect(h)}</div><p class="marksub">free, 0 pts, no VP ${MID} Young Gunz: Ld ${st.ld} (Fleets p. 372)</p>`);
  }
  if(i === h && st.yg === "none" && isApplied(h))
    out.push(G.started ? `<div class="marks"><span class="mark off">Young Gunz: none taken at set-up</span></div>`
      : ygEligible(h) ? `<div class="marks"><span class="mark off">Young Gunz: none taken</span>${ygSelect(h)}</div>` : "");
  if(i === h && PLAY.mobRule(us)) out.push(`<div class="marks"><span class="mark mob">+1 Ld ${MID} Mob Rule</span></div>`);
  return out.join("");
}
/* a value changed after Apply, before the game: Apply again (T63) */
const ygStale = i => { const G = appState.G, h = skwHead(i); return i === h && !!G.ygApplied && !G.started && G.st[h].ld != null && tiddlaHeads().indexOf(h) >= 0 && !isApplied(h); };
/* Swap Ld on a battleship's row (Fleets pp. 376-381) or a Clanz Warlord's
   (p. 374): the options name what the swap does ("Squadron B x6: Ld 8 -> 6,
   Young Gunz"); choosing exchanges the two values at once */
function swapBlock(j){
  const G = appState.G, bb = isBbSwapper(j), wl = !bb && isClanzWarlord(j);
  if(!bb && !wl) return "";
  const ship = bb ? j : wlShip(j);
  if(ship == null || !G.st[ship]) return "";
  const a = skwHead(ship), recs = swapRecs(), mine = recs.filter(r => r.j === j)[0];
  /* a kroozer another battleship has taken is not offered to a battleship
     again; a Warlord who commands it may still take it, the swaps chain
     (p. 374, T63 decision 5) */
  const taken = {}; recs.forEach(r => { if(bb && r.j !== j && isBbSwapper(r.j)) taken[r.b] = 1; });
  const partners = bb ? bbPartners(j).filter(p => !taken[p] || (mine && mine.b === p)) : wlPartners(j);
  if(!partners.length || G.st[a].ld == null || partners.some(p => G.st[p].ld == null)) return "";
  /* the values before this swap: a battleship's on the first values (its
     swap comes first), a Warlord's after the others (T63) */
  const others = recs.filter(r => r.j !== j && (!bb || isBbSwapper(r.j)));
  const play = swapPlay(others).vals;
  const before = h => h in play ? play[h] : (G.st[h].ldFrom == null && G.st[h].ldRoll != null ? G.st[h].ldRoll : G.st[h].ld);
  const heads = tiddlaHeads();
  /* what a swap with p does to Young Gunz ("Ld of 5 or 6", p. 372): on p,
     and on the Warlord's own skwadron when he is aboard a tiddla ("even if
     it is an escort", p. 374) - the own one only when it changes */
  const ygEff = (h, from, to, quiet) => {
    if(heads.indexOf(h) < 0) return "";
    const was = PLAY.youngGunz(from, paidModels(h)), now = PLAY.youngGunz(to, paidModels(h));
    return now && !was ? "Young Gunz" : was && !now ? "loses Young Gunz" : now && !quiet ? "still Young Gunz" : "";
  };
  const effOf = p => ({ p: ygEff(p, before(p), before(a)), a: p === a ? "" : ygEff(a, before(a), before(p), true) });
  const label = p => {
    const vp = before(p), va = before(a), e = effOf(p);
    const esq = PLAY.isEscort(appState.U[p].R);
    return esc(skwName(p)) + (esq ? " " + TIMES + paidModels(p) : "") + ": Ld " + vp + " \u2192 " + va + (e.p ? ", " + e.p : "") + (e.a ? ", " + esc(skwName(a)) + " " + e.a : "");
  };
  const cur = mine ? mine.b : null;
  /* the effect again under the select: a narrow one cuts its option's end */
  const curEff = cur == null ? "" : (e => (e.p ? " " + MID + " " + esc(skwName(cur)) + ": " + e.p : "") + (e.a ? " " + MID + " " + esc(skwName(a)) + ": " + e.a : ""))(effOf(cur));
  const rule = bb ? PLAY.bbSwapRule(appState.U[j].R) : null, page = bb ? (rule.page || 376) : 374;
  const desc = cur != null
    ? `<b>${esc(skwName(a))} plays Ld ${G.st[a].ld}, ${esc(skwName(cur))} Ld ${G.st[cur].ld}</b>${curEff} ${MID} a tap on either value ends the swap (Fleets p. ${page})`
    : bb ? `When the Leadership is generated it may swap with a ${esc(rule.kinds.join(" or "))} of the fleet; Zukov's Klaw is a Terror Ship (Fleets pp. ${page}, 383)`
    : `His ship (${esc(skwName(a))}, Ld ${before(a)}) may trade values with one ship or escort squadron of his command, before Young Gunz (Fleets p. 374)`;
  return `<div class="full pres swap"><label class="pre"><span>Swap Ld <i>${cur != null ? "swapped" : "optional"}</i></span><select data-sel="swap" data-i="${j}" aria-label="Swap Leadership"${G.started ? " disabled" : ""}><option value="">no swap</option>${partners.map(p => `<option value="${p}"${cur === p ? " selected" : ""}>${label(p)}</option>`).join("")}</select><em class="predesc">${desc}</em></label></div>`;
}
/* the set-up's order: every row of the fleet, a free escort's own card
   (appended at the end, T63) right under its skwadron's cards */
function setupOrder(){
  const out = [];
  appState.U.forEach((x, i) => { if(!isFreeCard(i)) out.push(i); });
  appState.U.forEach((x, i) => {
    if(!isFreeCard(i)) return;
    const g = appState.G.grp[i], at = out.reduce((a, k, n) => appState.G.grp[k] === g ? n : a, -1);
    out.splice(at + 1, 0, i);
  });
  return out;
}
export function renderSetup(){
  const rows = setupOrder().map(i => {
    const x = appState.U[i], R = x.R, st = appState.G.st[i];
    if(R.kind === "commander"){
      /* who he may board: a capital ship, a star fort (Fleets p. 503,
         p. 111) or a Haven (p. 334) - never a platform, a station or a
         defence vessel (PLAY.mayCarryCommander); an Ork Warlord the ships
         the builder gives him, an escort squadron too (J233, carriersOf) */
      const caps = carriersOf(i), fc = i === appState.G.cmd, cur = fc ? appState.G.flag : (appState.G.on || {})[i];
      const ld = R.leadership;
      /* the fleet commander's Leadership goes on the flagship, every other
         commander's on his own ship (user 8.11.2026; T40 had it the
         player's to put in) */
      const ldTxt = !ld || ld.value == null ? ""
        : (ld.kind === "fixed" ? "Ld " + ld.value : "+" + ld.value + " Ld") + (fc ? " for the flagship" : " for his ship") + (ld.kind === "fixed" ? "" : " (max " + (ld.max || 10) + ")");
      /* every commander boards (J233): one ship is said, more are a choice */
      const pick = !caps.length ? "" : caps.length === 1
        ? `<span class="pill on">aboard ${esc(unitName(caps[0]))}</span>`
        : `<select data-sel="${fc ? "flag" : "on"}" data-i="${i}" aria-label="Aboard"${appState.G.started && st && st.swap != null ? " disabled" : ""}>${caps.map(j => `<option value="${j}" ${cur === j ? "selected" : ""}>aboard ${esc(unitName(j))}</option>`).join("")}</select>`;
      return `<div class="setrow"><div class="who"><b>${esc(unitName(i))}</b><small>${R.points ? R.points + " pts" + (ldTxt ? " " + MID + " " : "") : ""}${ldTxt}${rrWords(R)}</small>${rowDice(i).pre}</div>
        ${pick}${swapBlock(i)}</div>`;
    }
    if(R.kind !== "ship") return "";
    const esq = PLAY.isEscort(R);
    /* a free escort's own card (Young Gunz, T63): the skwadron's one Ld, no tiles */
    if(isFreeCard(i)){
      const g = appState.G.grp[i], h = skwHead(i);
      return `<div class="setrow free" data-u="${i}"><div class="who"><input class="nm" type="text" data-nm="${i}" value="${esc(unitName(i))}" placeholder="${esc(baseName(i))}" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Name of this ship in the game"><small>${classTag(R)} ${TIMES}1 ${MID} free, 0 pts ${MID} one Ld for squadron ${esc(grpLabel(g))} (${cardsWord(g)})</small></div>
        <div class="ctl"><span class="pill on"><b>Ld ${setLdInfo(h).lit}</b></span></div><div class="full">${ygMarks(i)}</div></div>`;
    }
    /* Ld 5 to Ld 10: the rulebook's table gives 6-9 (p. 45), the fleets'
       own tables 5 (Orks, Fleets p. 360) to 10 (Space Marines, p. 94), and
       a fleet may hold ships of another table (PLAY.LD_VALUES). The lit
       tile is the value it plays at, a value it changed from striped (T63). */
    const tiles = ldTiles(i);
    /* no roll: the commander's own line on the flagship, or a Leadership
       the book fixes - the pill carries the value, the line the reason and
       its page */
    const fx = PLAY.fixedLd(R);
    const fixed = (st.ldFrom === "commander" && st.ldRoll == null) || !!fx;
    /* The page derives nothing of the ship's own into the value (user
       decision 13.10.2026, RULINGS.md T40: no Leadership automation here, a
       plain choice by the player) - the Emperor's +1 (Fleets p. 53) is the
       player's to add before tapping. */
    const bk = (st.ldFrom === "book" || st.ldFrom === "vanguard") ? ldPlanOf(i) : null;
    /* a commander's change is the marked line under the row (whyLine) */
    /* what the book adds to this ship's roll (the Emperor's +1, Fleets
       p. 53; Orks -1, p. 360): Roll Ld adds it, and a player with their own
       dice forgot it (report 7.12.2026). The tapped value stays the value
       (T40), so the row says what it must already hold and the range that
       gives. A tiddla's line is Apply's to say (T63). */
    const own = !fixed && !bk && !isEscGrp(appState.G.grp[i]) ? ldPlanOf(i) : null;
    const adds = own && own.roll ? own.mods.concat(own.after || []) : [];
    const inc = adds.length ? ` <b class="ldinc">${adds.map(m => (m.v > 0 ? "+" : "") + m.v + " Ld " + esc(m.t) + " (Fleets p. " + m.page + ")").join(", ")}: tap the total, ${ldRange(own)}</b>` : "";
    const why = st.ldFrom === "commander" ? ""
      : fx ? " " + MID + " " + esc(fx.note || "fixed") + (fx.page ? " (Fleets p. " + fx.page + ")" : "")
      /* a value the book sets without a roll, put in at the start (user 8.11.2026) */
      : bk ? " " + MID + " " + esc(bk.note) + " (" + bookPg(bk.book, bk.page) + ")" : inc;
    const sqn = sqnShip(R);
    /* J235 (user 25.10.2026: "the squadron choice in a different colour and
       shape from the Ld choice ... it is hard to find which Ld is missing"):
       the squadron switch is a pill of its own under the name,
       away from the Ld tiles; a ship still without its Ld is marked */
    const need = st.ld == null;
    /* two ships of one class are told apart by what was paid and bought for them
       (user 2.11.2026) */
    const taken = PLAY.takenFeatures(R);
    const sqBtn = sqn ? `<button class="sqb${appState.G.grp[i] ? " on" : ""}" data-act="grp" data-i="${i}"${appState.G.grp[i] ? ` style="--sqc:${sqColor(appState.G.grp[i])}"` : ""} title="Squadron: each tap gives the next squadron's letter, then a new squadron, then none (p. 95, 99)">${appState.G.grp[i] ? "SQN " + grpHTML(appState.G.grp[i]) : "+ SQN"}</button>` : "";
    /* the escorts of the card, a free one joining it as "x5 -> 6" (T63) */
    const nFree = (st.members || []).filter(m => m.free).length;
    const below = fixed ? (st.ldFrom === "commander" ? whyLine(i) : "") : ygMarks(i) + whyLine(i) + (ygStale(i) ? `<p class="needs chg">Ld changed after Apply: press Apply again - Young Gunz and Mob Rule are worked out from the new value (Fleets p. 372)</p>` : "");
    return `<div class="setrow${need ? " need" : ""}${ygStale(i) ? " ask" : ""}" data-u="${i}"><div class="who"><input class="nm" type="text" data-nm="${i}" value="${esc(unitName(i))}" placeholder="${esc(baseName(i))}" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Name of this ship in the game"><small>${classTag(R)}${esq ? ` <b class="cnt">${TIMES}${R.hulls}${nFree ? " \u2192 " + (R.hulls + nFree) : ""}</b>` : ""}${R.points ? " " + MID + " " + R.points + " pts" : ""}${esq ? (fx ? "" : isEscGrp(appState.G.grp[i]) ? " " + MID + " one Ld for squadron " + grpHTML(appState.G.grp[i]) + " (" + cardsWord(appState.G.grp[i]) + ")" : " " + MID + " one Ld for the squadron") : ""}${why}${rowDice(i).line}${need ? ` ${MID} <span class="needs">pick its Ld</span>` : ""}</small>${taken.length ? `<p class="upl">${taken.map(esc).join(" " + MID + " ")}</p>` : ""}${sqBtn}${rowDice(i).pre}</div>
      <div class="ctl">${fixed ? `<span class="pill on${st.ldFrom === "commander" ? " chg" : ""}"><b>Ld ${st.ld}</b></span>` : `<div class="seg ld">${tiles}</div>`}</div>${swapBlock(i)}${below ? `<div class="full">${below}</div>` : ""}</div>`;
  }).join("");
  /* a grey Start says why, and each name takes you to its row */
  const missing = appState.U.map((x, i) => x.R.kind === "ship" && appState.G.st[i].ld == null ? i : -1).filter(i => i >= 0);
  const ready = !missing.length;
  /* a game under way, come back from the menu: back to it, and no Exit
     that would forget its record (user 31.10.2026). A record from before
     G.started is under way once its roster has been seen (resume sets it). */
  const started = !!appState.G.started;
  const anyFixed = appState.U.some(x => PLAY.fixedLd(x.R) && PLAY.fixedLd(x.R).value === 7);
  const frr = fleetRR();
  const frrRow = frr ? `<div class="setrow"><div class="who"><b>Fleet re-rolls</b><small>${esc(frr.text)} ${MID} the fleet's own, no commander (Fleets p. ${frr.page})</small></div><span class="pill on">RR <b>${appState.G.fleet.rerolls | 0}</b></span></div>` : "";
  /* the swaps are chosen on their rows now (T63); the skwadrons Apply has not
     reached are named under Start, which they never block */
  const clanz = !!appState.L0.clanz, bbs = appState.U.some((x, j) => isBbSwapper(j));
  const pend = ready ? tiddlaHeads().filter(h => !isApplied(h)) : [];
  const ygWhy = pend.length ? `<p class="why q">${started ? "Mob Rule" : "Young Gunz &amp; Mob Rule"} not applied${appState.G.ygApplied && !started ? " to the new values" : ""}: ${pend.map(h => `<button data-act="seek" data-i="${h}">${esc(skwName(h))}</button>`).join(", ")} (Fleets p. 372)</p>` : "";
  /* a set-up beside a game in progress says what its Start ends (8.12.2026):
     the one place a game is replaced, and no question is asked there */
  const inProgress = started ? null : loadPlay();
  const endsNote = inProgress && !inProgress.ended ? `<p class="note">Start ends the game in progress: <b>${esc(gameName(inProgress))}, turn ${inProgress.fleet.turn}</b>. Until then it is kept.</p>` : "";
  return `<div role="banner" class="top"><h1>Set up<small>${esc(gameName())} ${MID} ${fleetPoints(appState.U)} pts</small></h1>
      <div class="tools">${builderTool()}${toolBtn("undo", "undo", "Undo", { off: !appState.UNDO.length, tip: "Undo the last tap" })}${started ? toolBtn("start", "undo", "Game", { off: !ready, tip: "Back to the game" }) : toolBtn("fleets", "list", "Fleets", { tip: "The other fleets: this set-up is kept" })}${helpTool()}</div></div>
    ${sidesStrip()}
    <div role="main" class="main"><div class="card"><h2>Leadership</h2>
      ${ldGuide()}${rollBar()}
      <p>Tap the value each ship fights on, or let Roll Ld roll the ships still without one. SQN groups capital ships into a squadron: one Ld, one order, combined fire (p. 95, 99). Tap a ship's name to give it another one for this game.${clanz ? " Da Ork Clanz: a Warlord may swap Leadership with any one ship or escort squadron under his command (Fleets p. 374) - choose it on the Warlord's row before Apply. What changes gets a mark, and a changed Ld keeps its old value striped." : ""}${bbs ? " An Ork battleship may swap its Ld with a Kill Kroozer or Terror Ship (Fleets pp. 376-381): Swap Ld on its row." : ""}${anyFixed ? " Planetary defences do not roll: their checks are made on Ld 7 (Rulebook p. 100)." : ""}</p>
      ${frrRow}${rows}
      ${endsNote}<button class="btn" data-act="start" ${ready ? "" : "disabled"}>${started ? "Back to the game" : "Start the game"}</button>
      ${ready ? "" : `<p class="why">To start, pick the Ld of ${missing.length === 1 ? "one more ship" : missing.length + " more ships"}: ${missing.map(i => `<button data-act="seek" data-i="${i}">${esc(unitName(i))}</button>`).join(", ")}</p>`}${ygWhy}</div>${factsCard()}${peerSetupCard()}</div>${edgeHandle()}`;
}
/* "2 cards" or "2 cards + 1 free" (Young Gunz, T63) */
function cardsWord(g){
  const ms = groupUnits(g), free = ms.filter(isFreeCard).length, paid = ms.length - free;
  return paid + (paid === 1 ? " card" : " cards") + (free ? " + " + free + " free" : "");
}
