/* What opens over the roster: the small pops (Leadership, a critical, blast
   markers ...), a unit's whole sheet, the menu. */
import { esc, factionCols, shortArmour, starHTML, title } from "../../../packages/ui/format.js";
import { whenText } from "../../../packages/ui/play-game.js";
import PLAY from "../rules.js";
import { cataLabel, critLabel } from "./actions.js";
import { cmdsAboard, gameName, groupUnits, grpHTML, isEscGrp, ldPlanOf, skwHead, skwLd, skwUnits } from "./game-state.js";
import { baseName, crippledNow, critChips, ldTile, memberWord, ordnancePills, unitName, upgradeLine, weaponsTable } from "./derived.js";
import { helpMenuRow } from "./help.js";
import { MID, TIMES, deepen } from "./helpers.js";
import { CLOSE_X } from "./icons.js";
import { peerMenuWord } from "./peer.js";
import { wakeCan, wakeOff } from "./render.js";
import { repairBtn, repairLines, repairPanel } from "./repair.js";
import { cmdLine, shipRRLine } from "./rerolls.js";
import { memberBox, ygLine } from "./roster.js";
import { bookPg, preLine } from "./setup-screen.js";
import { freeRR, orderLd } from "./ship-actions.js";
import { hitsTrack, hulkLine, quadSelector, ruleCount, ruleSteps, ruleTrack } from "./ship-row.js";
import { appState } from "./state.js";
import { OPT, PLAY_VERSION, TRACK } from "./storage.js";
import { cmdPts, vpOf, vpOfGroup, vpTotal } from "./vp.js";

/* ... and its card: the same, with every step. */
export function renderRuleSheet(i){
  const R = appState.U[i].R, rc = R.ruleCard;
  const [kd, km] = factionCols(appState.G.ln, "");
  return `<div class="sheet" style="--kd:${kd};--km:${deepen(km)}">
    <div class="sh-hd"><div class="t"><h2>${esc(unitName(i))}</h2><p>${esc(ruleCount(R))} | pg. ${rc.page} | ${R.points | 0} pts</p></div><button class="x" data-act="closesheet" aria-label="Close">${CLOSE_X}</button></div>
    <div class="sh-body"><p class="lead">${esc(rc.lead || "")}</p>
      <div class="sec">${ruleTrack(i)}</div>
      <div class="sec"><h3>${esc(rc.title)}<em>Fleets p. ${rc.page}</em></h3>${ruleSteps(R)}</div>
      <button class="btn sec" data-act="closesheet">Back to the fleet</button>
    </div></div>`;
}

export function renderPop(i){
  const R = appState.U[i].R, st = appState.G.st[i], fl = appState.G.fleet, kind = appState.V.pop.kind;
  const v = PLAY.view(R, st, fl);
  /* the unit's own rule line for a slot ("orders", "blast"), as the builder
     wrote it with its page: the page shows it, it does not retell it */
  const slotRule = slot => { const r = (R.rules || []).find(x => x.slot === slot); return r ? String(r.t).replace(/^\*\s*/, "") : ""; };
  if(kind === "ld"){
    /* an escort squadron's one Leadership, Mob Rule and all (T63) */
    const l = isEscGrp(appState.G.grp[i]) ? skwLd(skwHead(i)) : PLAY.leadership(R, st, fl);
    const others = appState.G.grp[i] ? groupUnits(appState.G.grp[i]).filter(j => j !== i) : [];
    const modsP = l.now != null && l.mods.length ? `<p>Plays at <b>Ld ${l.now}</b>: ${l.mods.map(m => (m.v > 0 ? "+" : "") + m.v + " " + esc(m.t) + (m.t === "mob rule" ? ", " + PLAY.skwadronModels(skwUnits(skwHead(i))) + " ships" : "") + " (" + (m.page === 372 || m.page === 185 ? "Fleets " : "") + "p. " + m.page + ")").join(", ")}.</p>` : "";
    const litLd = st.ldFrom === "commander" ? st.ldRoll : st.ld;
    /* a Leadership the book fixes (planetary defences Ld 7, Rulebook
       p. 100; the Fortress-Monastery Ld 10, Fleets p. 111) is not rolled:
       no dice tiles, the reason instead */
    const fx = PLAY.fixedLd(R);
    const others2 = others.length ? `<p>Squadron: the highest surviving Leadership counts (p. 95). ${others.map(j => esc(unitName(j)) + " Ld " + (appState.G.st[j].ld == null ? "?" : appState.G.st[j].ld)).join(", ")} ${MID} ${others.map(j => `<button class="chip" data-act="pop" data-i="${j}" data-arg="ld">set ${esc(unitName(j)).slice(0, 12)}</button>`).join(" ")}</p>` : "";
    if(fx) return `<div class="pop"><h4>Leadership ${appState.G.grp[i] ? MID + " " + esc(unitName(i)) + " " : ""}${MID} Ld ${fx.value}, not rolled${fx.page ? " " + MID + " Fleets p. " + fx.page : ""}</h4>
      ${others2}
      <p>${esc(slotRule("orders") || ("Ld " + fx.value + ": " + (fx.note || "fixed") + "."))}</p>
      ${st.ldFrom === "commander" ? `<p>The commander aboard: his own Leadership is used instead (Fleets p. 111).</p>` : ""}
      <button class="close" data-act="closepop">close</button></div>`;
    return `<div class="pop"><h4>Leadership ${appState.G.grp[i] ? MID + " " + esc(unitName(i)) + " " : ""}${MID} rolled ${l.base == null ? "?" : l.base}${st.ldPerm ? " " + MID + " bridge smashed " + st.ldPerm : ""}</h4>
      ${others2}
      <p>${l.base == null ? "Roll a D6 (p. 45): 1 = 6, 2-3 = 7, 4-5 = 8, 6 = 9 - or on the fleet's own table: Ld 5 (Orks, Fleets p. 360) to Ld 10 (Space Marines, Fleets p. 94)." : "Command checks: 2D6 equal to or under Ld; -1 under fire, +1 enemy contacts, never above 10 (p. 48) - count those from the table."}</p>
      ${modsP}
      ${(() => { const p = ldPlanOf(i); return p && p.roll && st.ld == null ? `<p><button class="chip" data-act="rollone" data-i="${i}">Roll D6</button> on the ${esc(p.table.name)} table (${bookPg(p.table.book, p.table.page)})${p.mods.map(m => `, ${m.v > 0 ? "+" : ""}${m.v} ${esc(m.t)}`).join("")}${st.ldWhy ? ` ${MID} rolled ${esc(st.ldWhy)}` : ""}</p>` : ""; })()}
      <div class="tiles c6">${PLAY.LD_VALUES.map(n => `<button class="${litLd === n ? "on" : ""}" data-act="ld" data-i="${i}" data-arg="${n}"><b>${n}</b></button>`).join("")}</div>
      ${st.ldFrom === "commander" ? `<p>The commander's Leadership line applies to this flagship: a fixed value stands in for the roll, a bonus is added to it.</p>` : ""}
      <button class="close" data-act="closepop">close</button></div>`;
  }
  if(kind === "order"){
    const P = appState.V.pop, ld = orderLd(i), res = P.res;
    /* only the orders this unit may take at all (R.orders): a planetary
       defence Reload Ordnance and Brace (Rulebook p. 100), a star fort and
       a Haven Lock On as well (Fleets p. 503, 111, 334) - its own rule
       line says which and where */
    const tiles = PLAY.ordersFor(R).filter(o => o.id !== "BFI").map(o =>
      `<button class="${st.order === o.id ? "on" : ""}" data-act="order" data-i="${i}" data-arg="${o.id}" ${PLAY.canOrder(st, fl, o.id, R) || st.order === o.id ? "" : "disabled"}>${esc(o.name)}${appState.V.info ? `<small>${esc(o.line)}</small>` : ""}</button>`).join("");
    const only = R.orders ? slotRule("orders") : "";
    /* The check itself (p. 48), rolled if asked (T49): what the page tracks is in
       the Ld already; Under Fire and Enemy Contacts are chips here when it does
       not. A failure locks the fleet as Check failed does; UNDO takes it back.
       Boarding and disengaging are not orders: they live in Actions and on the
       card's Status (user 2.11.2026). */
    const locked = fl.orderLock || st.braceTurn;
    const rr = res && !res.ok && freeRR(i);
    const mods = (OPT.blast ? "" : `<button class="bchip${P.uf ? " on" : ""}" data-act="ordmod" data-i="${i}" data-arg="uf">Under fire: &minus;1</button>`)
      + (OPT.fleet ? "" : `<button class="bchip${P.ec ? " on" : ""}" data-act="ordmod" data-i="${i}" data-arg="ec">Enemy contacts: +1</button>`);
    const check = ld == null || locked ? "" : `<p class="aclab">Or let the page roll</p>${mods ? `<div class="bchips">${mods}</div>` : ""}
      ${res ? `<p class="acres ${res.ok ? "ok" : "bad"}"><b>${res.dice.join(" ")} = ${res.dice[0] + res.dice[1]}</b> against Ld ${res.ld}: <b>${res.ok ? "passed." : "failed."}</b> ${res.ok ? "Tap the order." : "No more orders this turn except Brace (p. 48)."}</p>${rr ? `<button class="btn sec" data-act="ordrr" data-i="${i}">Re-roll<small>uses one re-roll</small></button>` : ""}`
          : `<div class="r4"><button class="rollb" data-act="ordroll" data-i="${i}">Roll 2D6<small>${ld} or under</small></button></div>`}`;
    return `<div class="pop"><h4>Special orders ${MID} check vs Ld ${ld == null ? "?" : ld}</h4>
      <p>${fl.orderLock ? "A check failed this turn: no more orders except Brace (p. 48)." : st.braceTurn ? "Braced: no other orders this turn (p. 47)." : "Roll the check with your own dice: passed, tap the order; failed, Check failed. One per ship or squadron per turn (p. 46, 95)."}</p>
      ${only ? `<p>${esc(only)}</p>` : ""}
      <div class="tiles">${tiles}
        <button class="bad" data-act="orderfail" data-i="${i}" ${fl.orderLock ? "disabled" : ""}>Check failed<small>locks the fleet</small></button>
        <button class="warn" data-act="bracefail" data-i="${i}" ${st.braceLock ? "disabled" : ""}>Brace failed<small>p. 47</small></button>
        ${st.braceLock ? `<button class="ok" data-act="bracelock" data-i="${i}">Attacker done<small>brace again</small></button>` : ""}
        ${st.order || st.braceTurn ? `<button data-act="clearorder" data-i="${i}">Clear order</button>` : ""}
      </div>
      ${check}
      <button class="close" data-act="closepop">close</button></div>`;
  }
  if(kind === "crit"){
    const cm = R.damage.critical;
    const fl = appState.V.flash && appState.V.flash.i === i && Date.now() - appState.V.flash.t < 1500 ? appState.V.flash : null;
    /* a star fort: the selected quadrant's criticals (Fleets p. 501) */
    const tk = PLAY.track(R, st);
    const cnt = key => (tk.crits && tk.crits[String(key)]) | 0;
    const badge = key => cnt(key) ? `<i class="n">${cnt(key) > 1 ? TIMES + cnt(key) : "on"}</i>` : "";
    const tcls = key => [cnt(key) ? "has" : "", fl && String(fl.key) === String(key) ? "just" : ""].join(" ").trim();
    /* each result: the minus right beside the plus; the minus is disabled
       when there is nothing of it on the ship */
    const minus = key => `<button class="minus" data-act="critminus" data-i="${i}" data-arg="${esc(String(key))}"${cnt(key) ? "" : " disabled"} aria-label="${esc("Take one " + critLabel(R, key) + " off")}">\u2212</button>`;
    const pair = (key, cls, plusAttrs, inner) => `<div class="cp ${cls}">${minus(key)}<button class="plus ${tcls(key)}" ${plusAttrs} aria-label="${esc("Add " + critLabel(R, key))}">${badge(key)}${inner}</button></div>`;
    const tiles = cm.rows.map(r => pair(r[0], cnt(r[0]) ? "has" : "", `data-act="crit" data-i="${i}" data-arg="${esc(String(r[0]))}"`,
      `<b>${esc(String(r[0]))}</b>${esc(r[1])}${r[2] ? `<small>${esc(r[2])}</small>` : ""}`)).join("");
    const wide = (cm.wide || []).map(w => {
      const m = String(w).match(/^(\d+)\s+(.*?)\s*\+D(\d)$/);
      const k0 = String(w).split(" ")[0];
      if(!m) return pair(k0, cnt(k0) ? "has" : "", `data-act="crit" data-i="${i}" data-arg="${esc(k0)}"`, esc(w));
      const open = appState.V.pop.x === m[1];
      return pair(m[1], "warn" + (open ? " on" : "") + (cnt(m[1]) ? " has" : ""), `data-act="critpick" data-i="${i}" data-arg="${open ? "" : m[1]}"`,
        `<b>${m[1]}</b>${esc(m[2])}<small>+D${m[3]}: pick the roll</small>`);
    }).join("");
    /* the D3/D6 for 11 or 12, in place - nothing above it moves */
    let xrow = "";
    if(appState.V.pop.x){
      const n = appState.V.pop.x === "12" ? 6 : 3;
      const bs = []; for(let k = 1; k <= n; k++) bs.push(`<button data-act="critx" data-i="${i}" data-arg="${esc(appState.V.pop.x)}:${k}">+${k}</button>`);
      xrow = `<div class="xrow"><span>${esc(critLabel(R, appState.V.pop.x))}: roll the D${n} and tap the result - the hits go on at once (p. 67)</span>${bs.join("")}<button class="cx" data-act="critpick" data-i="${i}" data-arg="">cancel</button></div>`;
    }
    /* The order is for the finger: the status line (always there, so it
       never pushes anything), then the tiles - each with its own minus, so
       the table itself says what is on the ship (user 30.9.2026: the
       summary list and its REPAIR buttons went). */
    return `<div class="pop"><h4>${esc(cm.title)}${v.fort ? " " + MID + " " + PLAY.QUADS[v.quad] + " quadrant" : ""} ${MID} ${R.damage.triggerHint}</h4>
      <p class="last ${fl ? "fresh" : ""}">${fl ? esc(fl.msg) : (appState.V.flash && appState.V.flash.i === i ? esc(appState.V.flash.msg) : "Tap a result to add it; the table stays open until you close it.")}</p>
      <div class="tiles">${tiles}${wide}</div>
      ${xrow}
      ${repairPanel(i)}
      <p>Damage control: <b>${v.repairDice}D6</b> (half with blast markers in contact), each 6 repairs one system or puts out one fire (p. 88).${R.damage.repair ? " " + esc(R.damage.repair) : ""}</p>
      ${appState.V.info && cm.foot ? `<p class="foot">${esc(cm.foot)}</p>` : ""}
      <button class="close" data-act="closepop">close</button></div>`;
  }
  if(kind === "hulk"){
    const c = PLAY.catastrophic(R);
    const tiles = c.rows.map((r, k) => `<button class="${r.kind === "gone" ? "bad" : (st.hulk === r.kind && st.hulkName === r.name ? "on" : "")}" data-act="hulk" data-i="${i}" data-arg="${k}"><b>${esc(r.roll)}</b>${esc(r.name)}<small>${r.extra ? esc(r.extra) + " " + MID + " " : ""}${esc(r.text)}</small></button>`).join("");
    return `<div class="pop cata"><h4>${esc(c.title)}${c.dice ? " " + MID + " roll " + c.dice : ""} ${MID} ${c.fleets ? "Fleets" : "Rulebook"} p. ${c.page}</h4>
      <p>${esc(unitName(i))} ${v.fort ? "has all four quadrants at 0 hits (" + v.max + " each to start)" : "is at 0 hits (" + v.max + " to start)"}. ${esc(c.note)}</p>
      <div class="tiles c2">${tiles}
        ${c.boarded ? `<button data-act="hulk" data-i="${i}" data-arg="boarded">Boarded to 0<small>no roll: a drifting hulk (p. 90)</small></button>` : ""}
      </div>
      ${c.dice && !st.hulkName ? `<p class="aclab">Or let the page roll</p><div class="r4"><button class="rollb" data-act="hulkroll" data-i="${i}">Roll ${esc(c.dice)}<small>the page marks the result</small></button></div>` : ""}
      ${appState.V.pop.res ? `<p class="acres">Rolled <b>${appState.V.pop.res}</b>: ${esc(st.hulkName || "")}</p>` : ""}
      <p class="hr"><b>While it is a hulk</b></p><ul class="hulkrules">${c.hulk.list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      ${c.explode ? `<p class="hr">${esc(c.explode)}</p>` : ""}
      <button class="close" data-act="closepop">close</button></div>`;
  }
  return "";
}

/* The card: the same blocks as the printed one, current values first. */
export function renderSheet(i){
  const R = appState.U[i].R, st = appState.G.st[i], fl = appState.G.fleet;
  if(R.kind !== "ship") return R.ruleCard ? renderRuleSheet(i) : "";
  const v = PLAY.view(R, st, fl);
  /* a card of an escort squadron shows the squadron's one Leadership, its
     Mob Rule counted over all its cards (Rulebook p. 45, Fleets p. 372) */
  if(isEscGrp(appState.G.grp[i])) v.ld = skwLd(skwHead(i));
  const [kd, km] = factionCols(R.entry ? R.entry.list : appState.G.ln, R.source.faction || "");
  const esq = v.escort;
  const sub = [title(R.className), R.source.faction ? title(R.source.faction) : "", R.stats.type, "pg. " + R.source.page, (R.points | 0) + " pts", cmdsAboard(i).length ? cmdsAboard(i).map(unitName).join(", ") + " aboard" : ""].filter(Boolean).join(" | ");
  /* a star fort: the band, the track and the criticals are the selected
     quadrant's (Fleets p. 501) */
  const qn = v.fort ? PLAY.QUADS[v.quad] + " quadrant" : "";
  const band = v.destroyed ? `<div class="band dead">${esq ? (memberWord(R, 2) === "ships" ? "SQUADRON DESTROYED" : "ALL DESTROYED") : hulkLine(R, st)}</div>` :
    v.quadGone ? `<div class="band dead">${esc(qn.toUpperCase())} AT 0 ${MID} it takes no further damage; that quarter of the base is an asteroid field from now on (Fleets p. 501)</div>` :
    (v.crippled ? `<div class="band crip">${qn ? esc(qn.toUpperCase()) + " " : ""}CRIPPLED ${MID} ${esc(crippledNow(R, st))} (${v.fort ? "Fleets p. 501" : "p. 65"})</div>` : "");
  const stat = (label, now, base, extra, tap) => `<div class="${tap ? "tapp" : ""}">${tap ? `<button data-act="pop" data-i="${i}" data-arg="${tap}">` : ""}<span>${label}</span><b${String(now).replace(/<[^>]+>/g, "").length > 6 ? ' class="txt"' : ""}>${now}${base != null && String(base) !== String(now) ? `<s>${esc(String(base))}</s>` : ""}${extra ? `<i>${esc(extra)}</i>` : ""}</b>${tap ? "</button>" : ""}</div>`;
  const stats = `<div class="stats">
    ${stat("SPEED", v.speed.now != null ? v.speed.now + " cm" : esc(v.speed.text), v.speed.now != null ? v.speed.base + " cm" : null, v.speed.mods.map(m => m.t).join(", "))}
    ${stat("TURNS", esc(v.turns.text), null, v.turns.none ? "NONE (crit 6)" : "")}
    ${stat("SHIELDS", v.shields.now == null ? esc(v.shields.text) : v.shields.now, v.shields.now == null ? null : v.shields.base, esq ? "per ship" : "")}
    ${stat("ARMOUR", esc(shortArmour(R.stats.armour)), null, "")}
    ${stat(esc(R.stats.turretLabel || "TURRETS"), v.turrets.now == null ? esc(v.turrets.text) : v.turrets.now, v.turrets.now == null ? null : v.turrets.text, "")}
    ${stat("LEADERSHIP", v.ld.now == null ? "?" : v.ld.now, v.ld.base, v.ld.mods.map(m => (m.v > 0 ? "+" : "") + m.v + " " + m.t).join(", "), "ld")}
  </div>`;
  const cm = R.damage.critical;
  const crits = esq ? "" : `<div class="sec"><h3>Criticals<em>${qn ? qn + " " + MID + " " : ""}${v.crits.length ? v.crits.length + " active" : "none"} ${MID} damage control ${v.repairDice}D6 (p. 88)</em></h3>
    ${v.crits.length ? `<div class="r3">${critChips(R, st, i)}${repairBtn(i)}</div>${repairLines(i)}` : ""}
    <div class="r4"><button class="crit" data-act="pop" data-i="${i}" data-arg="crit">Criticals<small>${R.damage.triggerHint}</small></button></div>
    ${appState.V.pop && appState.V.pop.i === i && /^crit/.test(appState.V.pop.kind) ? renderPop(i) : ""}
  </div>`;
  const damage = esq ? `<div class="sec"><h3>Squadron<em>${v.alive} of ${st.members.length} ${MID} ${R.squadron ? "squadron " + R.squadron.min + "-" + R.squadron.max : ""}</em></h3>
      <div class="hits mem">${st.members.map((m, k) => memberBox(i, R, m, k, esc(R.members[k] || String(k + 1)))).join("")}</div>${ygLine(i)}
      ${OPT.orders ? `<div class="r4"><button class="brace ${v.braced ? "on" : ""}" data-act="brace" data-i="${i}" ${PLAY.canOrder(st, fl, "BFI", R) ? "" : "disabled"}>Brace</button>
        <button class="order ${st.order && st.order !== "BFI" ? "on" : ""}" data-act="pop" data-i="${i}" data-arg="order">${st.order && st.order !== "BFI" ? esc(PLAY.ORDER_BY[st.order].name) : "Order"}</button></div>
      ${appState.V.pop && appState.V.pop.i === i && appState.V.pop.kind === "order" ? renderPop(i) : ""}` : ""}
      <p class="foot">${esc(R.damage.note)} ${MID} VP conceded ${isEscGrp(appState.G.grp[i]) ? "by squadron " + grpHTML(appState.G.grp[i]) + " " + vpOfGroup(i) + " (all its cards, p. 123)" : PLAY.conceded(R, st, cmdPts(i)) + " (" + PLAY.concededPage(R) + ")"}</p></div>`
    : `<div class="sec"><h3>Damage<em>${qn ? qn + " " + MID + " " : ""}${v.hits} of ${v.max} ${MID} crippled from box ${v.crippledAt}</em></h3>
      ${v.destroyed ? "" : hitsTrack(i, v, true)}
      <p class="crline">${esc(R.damage.note)}</p>
      <div class="r4">${v.destroyed ? "" : `<button class="hit" data-act="hit" data-i="${i}" ${v.quadGone ? "disabled" : ""}>Hit<small>${v.quadGone ? "at 0" : "+1"}</small></button>`}
        ${v.destroyed ? `<button data-act="pop" data-i="${i}" data-arg="hulk">Catastrophic<small>${cataLabel(R, st)}</small></button>`
          : OPT.orders ? `<button class="brace ${v.braced ? "on" : ""}" data-act="brace" data-i="${i}" ${PLAY.canOrder(st, fl, "BFI", R) ? "" : "disabled"}>Brace</button>
        <button class="order ${st.order && st.order !== "BFI" ? "on" : ""}" data-act="pop" data-i="${i}" data-arg="order">${st.order && st.order !== "BFI" ? esc(PLAY.ORDER_BY[st.order].name) : "Order"}</button>` : ""}</div>
      ${appState.V.pop && appState.V.pop.i === i && /^(hulk|order)$/.test(appState.V.pop.kind) ? renderPop(i) : ""}
      <p class="foot">${v.boarding.fort ? "Only a space hulk may board it: it defends with " + v.boarding.defend + ", all four quadrants' hits left and this quadrant's turrets (Fleets p. 502)"
        : "Boarding value " + v.boarding.attack + ", defending " + v.boarding.defend + " (p. 89)"} ${MID} VP conceded ${PLAY.conceded(R, st, cmdPts(i))}${cmdPts(i) ? " incl. the commander" : ""} (${PLAY.concededPage(R)})</p></div>`;
  /* a unit that cannot move cannot leave the table either (p. 56: the
     test is made "at the end of its Movement Phase"; p. 101: defences
     "always remain in place"): no disengage switches for it */
  /* Disengaging is in Actions (the test, p. 56-57); here only the way back for
     a ship marked disengaged by mistake (user 2.11.2026). */
  const flagBtns = [
      OPT.ordnance && !esq ? ordnancePills(i, v) : "",
      OPT.orders ? `<button class="${st.boarding ? "on" : ""}" data-act="boarding" data-i="${i}">boarding declared</button>` : "",
      OPT.orders && st.braceLock ? `<button class="on bad" data-act="bracelock" data-i="${i}">brace locked: attacker done</button>` : "",
      st.disengaged ? `<button class="on" data-act="diseng" data-i="${i}">disengaged (VP, p. 57) ${MID} tap to take back</button>` : ""
    ].join("");
  const flags = flagBtns ? `<div class="sec"><h3>Status</h3><div class="flags">${flagBtns}</div></div>` : "";
  const rules = PLAY.rulesInForce(R);
  if(R.damage.trigger) rules.push({ t: R.damage.trigger, ast: false, refs: [] });
  if(R.damage.repair) rules.push({ t: R.damage.repair, ast: false, refs: [] });
  /* the orders this unit may take at all (R.orders; its own rule line
     above says which and where) */
  const info = !appState.V.info ? "" : `<div class="sec"><h3>Special rules</h3><ul class="rules">${rules.map(r => `<li>${starHTML(r.refs)}${esc(r.t.replace(/^\*\s*/, ""))}</li>`).join("")}</ul></div>
    ${!esq ? `<div class="sec"><h3>${esc(cm.title)}<em>${R.damage.triggerHint}</em></h3><table class="crtab">${cm.rows.map(r => `<tr><td>${esc(String(r[0]))}</td><td>${esc(r[1])}</td><td>${esc(r[2] || "")}</td></tr>`).join("")}${(cm.wide || []).map(w => `<tr><td colspan="3">${esc(w)}</td></tr>`).join("")}</table><p class="foot">${esc(cm.foot || "")}</p></div>` : ""}
    <div class="sec"><h3>Special orders<em>${R.orders ? "the only ones this unit may take " + MID + " " : ""}p. 46-48, tracked with dice on the table</em></h3><table class="ordtab">${PLAY.ordersFor(R).map(o => `<tr><td>${esc(o.name)}</td><td>${esc(o.line)} (p. ${o.page})</td></tr>`).join("")}</table>
      <p class="foot">Command check: 2D6 equal to or under Ld. -1 under fire (blast markers), +1 enemy contacts (enemy on orders). 11 or 12 always fails. One failure ends the fleet's orders this turn, Brace excepted (p. 48).</p></div>`;
  /* a ship that is a rule (the fire ship, Fleets p. 516): its steps are
     its armament, always on the card */
  const ruleSec = R.ruleCard ? `<div class="sec"><h3>${esc(R.ruleCard.title)}<em>Fleets p. ${R.ruleCard.page}</em></h3><p class="lead">${esc(R.ruleCard.lead || "")}</p>${ruleSteps(R)}</div>` : "";
  return `<div class="sheet" style="--kd:${kd};--km:${deepen(km)}">
    <div class="sh-hd"><div class="t"><input class="shnm" type="text" data-nm="${i}" value="${esc(unitName(i))}" placeholder="${esc(baseName(i))}" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Name of this ship in the game"><p>${esc(sub)}</p></div>${ldTile(i)}<button class="x" data-act="closesheet" aria-label="Close">${CLOSE_X}</button></div>
    <div class="sh-body">${band}${upgradeLine(i)}${cmdsAboard(i).map(cmdLine).join("")}${shipRRLine(i)}${v.fort && !v.destroyed ? quadSelector(i, v) : ""}${stats}${preLine(i)}
      ${appState.V.pop && appState.V.pop.i === i && /^ld$/.test(appState.V.pop.kind) ? renderPop(i) : ""}
      <div class="sec"><h3>Armament<em>in force now ${MID} as printed beside it</em></h3>${weaponsTable(R, st, esq)}</div>
      ${ruleSec}${damage}${crits}${flags}${info}
      <button class="btn sec" data-act="closesheet">Back to the fleet</button>
    </div></div>`;
}

/* The menu (J235, user 25.10.2026: "rethink the play menu so it is simpler.
   bloat!" and the game report gone: "no reporting at all"). One screen: the
   victory points in one line with the ships
   behind it, the two switches, tracking as one switch with its parts behind
   a tap, the fleet list and a new game. The way to the builder is in the
   top bar, always. A fold keeps its state over the taps (V.menuOpen). */
export function renderMenu(){
  /* every row that can concede points: ships, and orbital mines bought one
     by one (Fleets p. 512) */
  const rows = appState.U.map((x, i) => x.R.kind === "ship" || PLAY.tickUnit(x.R) ? `<tr><td>${esc(unitName(i))}${cmdPts(i) ? " + " + esc(cmdsAboard(i).map(unitName).join(", ")) : ""}${appState.G.st[i].disengaged ? " (disengaged)" : ""}${isEscGrp(appState.G.grp[i]) ? " (squadron " + grpHTML(appState.G.grp[i]) + ")" : ""}</td><td>${vpOf(i)}</td></tr>` : "").join("");
  const vp = vpTotal(), mo = appState.V.menuOpen || {};
  const nec = appState.U.some(u => u.R && u.R.source && /NECRON/i.test(String(u.R.source.faction || ""))) ? "; Necrons Fleets p. 404" : "";
  const all = TRACK.every(t => OPT[t[0]]), some = TRACK.some(t => OPT[t[0]]);
  return `<div class="menu" data-act="menu"><div class="box">
    <div class="mhd"><h2>Menu</h2><button class="x" data-act="menu" aria-label="Close the menu">${CLOSE_X}</button></div>
    <p class="foot">${esc(gameName())} ${MID} ${appState.G.limit} pts ${MID} turn ${appState.G.fleet.turn}${appState.G.t0 ? " " + MID + " started " + whenText(appState.G.t0) : ""}</p>
    ${helpMenuRow()}
    <details data-keep="vp"${mo.vp ? " open" : ""}><summary>Victory points conceded<b>${vp}</b></summary><table>${rows}</table><p class="foot" style="margin:0 12px 8px">Each ship with any commander aboard (p. 123${nec}).</p></details>
    ${OPT.fleet ? `<div class="steprow" style="margin:8px 0"><button data-act="rad" data-i="-1" data-arg="-1">&minus;</button><div class="val">${appState.G.fleet.radiation | 0}<small>radiation burst: -Ld this turn (p. 115)</small></div><button data-act="rad" data-i="-1" data-arg="1">+</button></div>` : ""}
    <div class="togs">
      <button class="${appState.V.info ? "on" : ""}" data-act="info">Rules text on the cards<i>${appState.V.info ? "on" : "off"}</i></button>
      <button class="${wakeOff() || !wakeCan() ? "" : "on"}" data-act="wake" ${wakeCan() ? "" : "disabled"}>Keep the screen on<i>${!wakeCan() ? "n/a" : wakeOff() ? "off" : "on"}</i></button>
      <button class="${all ? "on" : ""}" data-act="track" data-arg="all">Track the table's tokens<i>${all ? "on" : some ? "some" : "off"}</i></button>
    </div>
    <details data-keep="track"${mo.track ? " open" : ""}><summary>Choose what to track</summary><div class="togs">
      ${TRACK.map(t => `<button class="${OPT[t[0]] ? "on" : ""}" data-act="track" data-arg="${t[0]}">${esc(t[1])}<i>${OPT[t[0]] ? "on" : "off"}</i><small>${esc(t[2])}</small></button>`).join("")}
    </div></details>
    <button class="btn sec" data-act="setupback">Set-up<small>Leadership, squadrons, the opponent's room ${MID} the game stays</small></button>
    <button class="btn sec" data-act="peerpanel">Opponent's fleet<small>${esc(peerMenuWord())}</small></button>
    <button class="btn sec" data-act="fleets">New game<small>pick a fleet ${MID} this game is kept until the new one starts</small></button>
    <button class="btn sec" data-act="endgame">End this game<small>off the table ${MID} it stays as the last game, nothing is erased</small></button>
    <p class="foot">Saved in this browser only ${MID} ${PLAY_VERSION}</p>
  </div></div>`;
}
/* a fold in the menu keeps its state when the menu is drawn again */
document.addEventListener("toggle", ev => {
  const d = ev.target, k = d && d.getAttribute && d.getAttribute("data-keep");
  if(!k) return;
  appState.V.menuOpen = appState.V.menuOpen || {};
  appState.V.menuOpen[k] = !!d.open;
}, true);
