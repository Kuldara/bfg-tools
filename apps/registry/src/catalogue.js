/* The open list on the left: its sections and rows, the Warlords, the list's
   own rules, and the section index beside it. */
import DOMAIN from "../../../packages/rules/domain.js";
import { LISTS, SHIPS } from "../../../packages/ui/catalog.js";
import { esc, title } from "../../../packages/ui/format.js";
import { $ } from "./boot.js";
import { resolveUnit } from "./cards.js";
import { baAddOne, baHintHTML, baInTarget, baRowTag, baSec, baState, baSubOne, baTopHTML, isBaSec } from "./commandeered.js";
import { addUnitFrom, isOrdoLord, mixAddOne, ordoSelHTML, setOrdo } from "./fleet-actions.js";
import { clanzOrder, unitHTML } from "./fleet-pane.js";
import { infoBtnHTML, rowHasInfo } from "./info.js";
import { mixActive, mixMember, mixRowHTML, mixSec, mixStart, mixStop, mixUnits } from "./mixed.js";
import { FOLDS, FOLD_KEY, L, LEND_TAG, SRC, armLineHTML, foldKey, isUpgradeEnt, lendCount, lendOf, midY, routeNeedsMet, routeOf, routeTag, rowCards, rowLendOf, rowStepFor, rowUnits } from "./model.js";
import { appState } from "./state.js";
import { fleetResolved } from "./validation.js";
import { render, renderTop } from "./view.js";
import { activeWarlordIdx, clanzIn, clanzSkwadronSec, orkSecGloss, warlordColor, warlordIdx, warlordNeeds } from "./warlords.js";

/* The book sets its sub-headings in caps above the paragraph; lifted out
   of the PDF they end up glued to the first sentence. Splitting is display
   only - every word stays, in order, so a wrong split can look odd but
   cannot lose a rule. */
export const SUBHEAD = /^((?:[A-Z][A-Z0-9&,\u2019'-]*(?:\s+|$)){2,})(?=[A-Z][a-z])/;

export function ruleLine(t){
  const m = SUBHEAD.exec(t);
  if(!m) return `<p>${esc(t)}</p>`;
  const w = m[1].trim().split(/\s+/);
  let rest = t.slice(m[1].length).trim();
  /* "WARP TRANSLATION A Daemonship..." - the lone A starts the sentence. */
  while(w.length > 1 && w[w.length - 1].length <= 1) rest = w.pop() + " " + rest;
  if(!w.length || rest.length < 15) return `<p>${esc(t)}</p>`;
  return `<b class="sub">${esc(w.join(" "))}</b><p>${esc(rest)}</p>`;
}

/* ---- Section sentences by group (J212, docs/check-yourself) ------------
   Every section sentence used to land under "Check yourself" unless it was
   word for word the source of one of the section's own rules: 2 497 lines,
   of which a reading of each against the book found 15 for the player to
   check. build_data.py now gives each sentence a group (sec.cls) from that
   hand classification (reference/check_yourself.json): checked, open (a
   rule of the book the builder does not check), info, models, play,
   campaign, row (describes a row) or drop (narrative). The cards do not
   read the groups; they pick their sentences as before. */
export const secGroup = (sec, g) =>
  (sec.text || []).filter((t, i) => ((sec.cls || [])[i] || "open") === g);
/* The same with the page the classification read the sentence on. */
export const secGroupPg = (sec, g) => (sec.text || [])
  .map((t, i) => ({ t: t, pg: (sec.cpg || [])[i], g: (sec.cls || [])[i] || "open" }))
  .filter(x => x.g === g);
/* What the builder checks for a section: its rules' sentences, once each,
   and the sentences found enforced some other way. */
export function secChecked(sec){
  const srcs = (sec.rules || []).map(r => r.src).filter((t, i, a) => t && a.indexOf(t) === i);
  return srcs.concat(secGroup(sec, "checked").filter(t => srcs.indexOf(t) < 0));
}
/* A row's own description sentences (label), or with label null the
   section's descriptions that name none of its rows. */
export function secRowText(sec, label){
  const own = sec.own || [], labels = (sec.ents || []).map(e => e.l);
  return (sec.text || []).filter((t, i) => (sec.cls || [])[i] === "row" &&
    (label == null ? !(own[i] && labels.indexOf(own[i]) >= 0) : own[i] === label));
}
/* A line with the page it is printed on, where the classification knows it. */
export const pgLine = (t, pg) => ruleLine(t).replace(/<\/p>$/,
  pg ? ` <span class="pg" title="Fleets page ${pg}">p.&nbsp;${pg}</span></p>` : "</p>");
/* The book's rules the builder does not check: the one list the player
   has to read for legality, each with its page. */
export function openGroupHTML(items){
  return items.length ? `<div class="rules open"><b class="hd">Not checked by the builder</b>${
    items.map(x => pgLine(x.t, x.pg)).join("")}</div>` : "";
}
/* Fleet rules: the list's rule-only sections and every in-play, campaign,
   models and fleet-fact sentence of the others, in one folded block at the
   top of the catalogue (user 20.10.2026: "the fleet rules could be a group
   of their own, separating what the builder checks and what it does not"). Each group
   keeps the book's section titles as subheadings. */
/* Every group starts folded (J237, user 25.10.2026: "the rule drop-downs
   with no units to choose always start minimised, everywhere"); the
   player's own opening is remembered (FOLDS). */
export const FR_GROUPS = [
  ["open", "Not checked by the builder", "0"],
  ["checked", "Checked by the builder", "0"],
  ["info", "Fleet facts", "0"],
  ["play", "In play", "0"],
  ["row", "Options and upgrades", "0"],
  ["models", "Models and painting", "0"],
  ["campaign", "Campaign and scenario", "0"],
  ["notes", "Builder's notes", "0"],
];
export function fleetRulesHTML(SL, foreign){
  const by = {};
  FR_GROUPS.forEach(g => { by[g[0]] = []; });
  SL.secs.forEach(sec => {
    if(foreign && sec.ct === "defence") return;
    const add = (g, items) => { if(items.length) by[g].push({ sub: title(sec.t), items: items }); };
    if(!sec.ents.length){
      add("open", secGroupPg(sec, "open"));
      add("checked", secChecked(sec).map(t => ({ t: t })));
      add("row", secGroup(sec, "row").map(t => ({ t: t })));
      add("notes", (sec.notes || []).map(t => ({ t: t })));
    }
    ["info", "play", "models", "campaign"].forEach(g => add(g, secGroupPg(sec, g)));
  });
  const n = g => by[g].reduce((a, s) => a + s.items.length, 0);
  if(!FR_GROUPS.some(g => n(g[0]))) return "";
  const fk = SL.nm + "|#fleetrules";
  const open = FOLDS[fk] != null ? !!FOLDS[fk] : false;
  const body = FR_GROUPS.map(g => {
    const k = n(g[0]);
    if(!k) return "";
    const gk = SL.nm + "|#fr-" + g[0];
    const o = FOLDS[gk] != null ? !!FOLDS[gk] : g[2] === "1";
    return `<details class="frg fr-${g[0]}" data-fold="${esc(gk)}" data-def="${g[2]}"${o ? " open" : ""}><summary>${
      esc(g[1])}<i>${k}</i></summary><div class="rules ${g[0]}">${
      by[g[0]].map(s => `<b class="sub">${esc(s.sub)}</b>` + s.items.map(x => pgLine(x.t, x.pg)).join("")).join("")
      }</div></details>`;
  }).join("");
  const chips = [["open", "not checked"], ["checked", "checked"], ["play", "in play"], ["campaign", "campaign"]]
    .filter(c => n(c[0])).map(c => `<span class="frchip fr-${c[0]}">${n(c[0])} ${c[1]}</span>`).join("");
  return `<details class="sec fleetrules ref" data-fold="${esc(fk)}" data-def="0"${open ? " open" : ""}>
    <summary>Fleet rules${foreign ? " &middot; " + esc(SL.nm) : ""}${chips}</summary>
    <div class="secbody">${body}</div></details>`;
}

/* The picker that puts another fleet list in the catalogue. The book lets a
   fleet take ships from another list as reserves or allies (Fleets pg. 14);
   which lists are allowed depends on race, on named grants and bans, and on
   what the fleet already contains, so the picker offers every list and lets
   the legality panel answer. A quiet wrong answer from a clever filter would
   be worse than a red row that quotes the book. */
export function sourceBarHTML(){
  const own = appState.SRC_LI == null || appState.SRC_LI === appState.S.li;
  const src = SRC();
  /* Four headings, allowed first, and a colour on each. "Allowed with
     limits" is deliberately narrow: almost every list has SOME row it will
     not lend - 2693 of the 3041 refusals across all pairs are rows in a
     donor's own access section, refused from every fleet alike - so a
     heading for that would be on nearly always and say nothing. This one is
     for a limit aimed at THIS fleet: a ban on some of the donor's rows
     (Armageddon's starred vessels, pg. 41), a grant that excludes rows
     (Dominion takes Rogue Traders but not the Xenos ones, pg. 101), or a
     condition the fleet has not met yet (pg. 149, pg. 314). That is 35 pairs
     out of 1024. The rest of the refusals are shown on the rows themselves,
     once the list is open. */
  const vs = LISTS.map(l => {
    const v = lendOf(l);
    if(v.kind !== "none") return v;
    const r = routeOf(l);
    return r ? { kind: "limited", verdict: v.verdict, only: null, route: r } : v;
  });
  const GROUPS = [["own", "This fleet"], ["open", "Allowed"],
                  ["limited", "Allowed with limits"], ["none", "Not allowed"]];
  const LEND_CLS = { own: "", open: "lend-ok", limited: "lend-lim", none: "lend-no" };
  const tail = i => {
    const v = vs[i];
    if(v.route) return " (via " + title(v.route.title) +
      (routeNeedsMet(v.route.needs) ? "" : ", needs " + v.route.needs.what) + ")";
    if(v.kind !== "limited" || !v.only) return "";
    return v.only.cause === "needs"
      ? " (needs " + v.only.what + ")" : " (not every ship)";
  };
  const opts = GROUPS.map(g => {
    const rows = LISTS.map((l, i) => i).filter(i => vs[i].kind === g[0]);
    if(!rows.length) return "";
    return `<optgroup label="${esc(g[1])}">` + rows.map(i =>
      `<option value="${i}" class="${LEND_CLS[g[0]]}"${
        (own ? i === appState.S.li : i === appState.SRC_LI) ? " selected" : ""}>${
        esc(LISTS[i].nm)}${i === appState.S.li ? " (this fleet)" : ""}${
        esc(tail(i))}</option>`).join("") + "</optgroup>";
  }).join("");
  const vSel = own ? null : vs[appState.SRC_LI];
  const barCls = !vSel ? "" : " " + (LEND_CLS[vSel.kind] || "");
  /* First the door, then the list. The two doors offer different lists and
     often share nothing, so choosing the list first meant picking from a
     mixed set and only afterwards finding out which half you were in. The
     counts are on the buttons because "which of these has ships in it" is
     the question you have before you open either. */
  const nRes = lendCount("reserve"), nAlly = lendCount("ally");
  /* A span, not a <label for>: a label pointed at a button forwards the
     click to it, so clicking the words "Borrow as" would have silently
     switched the door and replaced the whole list under the player. */
  const role = `<span class="srclab">Borrow as</span>
    <div class="srcrole" id="srcrole" role="group" aria-label="Borrow as">
      <button type="button" data-role="reserve" aria-pressed="${appState.SRC_ROLE !== "ally"}"
        title="Same race, and lists this one names. Counted against the 1:3 reserve budget by ship type (Fleets pg. 14-15)">reserve <i>${nRes}</i></button><button
        type="button" data-role="ally" aria-pressed="${appState.SRC_ROLE === "ally"}"
        title="Another race, allowed by the allies matrix. Counted against the 1:3 allied budget (Fleets pg. 16-17)">ally <i>${nAlly}</i></button></div>`;
  /* A list that swaps ships with nobody leaves the player with every other
     list refused and no reason on screen until something is added. The
     sentence is already on the list, so say it here. */
  const banned = own && L().res_ban
    ? `<p class="srcnote lend-no"><b>${esc(L().nm)}</b> takes no reserves and no
       allies. ${esc(L().res_ban)}</p>` : "";
  const other = appState.SRC_ROLE === "ally" ? "reserve" : "ally";
  const otherOK = !vSel || own || vSel.kind !== "none" ? false
    : DOMAIN.lendVerdict(L(), src, other).kind !== "no";
  /* A refused list is not always a dead end. The book's other route is the
     host list naming the vessels on its own pages - every Chaos list prints
     RENEGADE IMPERIAL VESSELS (pg. 232), Bastion Fleets prints Chaos hulls
     under its reserve fleet (pg. 39), and an Imperial or Space Marine list
     offers the Grey Knights Strike Cruiser under The Inquisition. Saying only
     "Not allowed" would be read as "those ships are out of reach", which is a
     different claim and a false one. */
  const route = vSel && vSel.route ? vSel.route : null;
  const why = !vSel ? "" : otherOK
    ? "Not as " + esc(appState.SRC_ROLE) + " - this list lends to you as " + esc(other) +
      ". Switch above, or add one anyway and the legality panel will name the rule."
    /* Two kinds, and they must not be described alike: renegades "do not
       count as reserves" (pg. 232), while Bastion's Chaos hulls are taken
       with "your reserve choices" (pg. 39). */
    : route && route.ct === "reserve"
    ? "Not borrowed from that list - but this fleet's own list takes " + route.n +
      " of these hulls as reserves under <b>" + esc(title(route.title)) + "</b>, " +
      "counted against its reserve allowance" + (routeNeedsMet(route.needs) ? ""
        : ", once " + esc(route.needs.what) + " leads this fleet") +
      ". The ones that qualify are marked below, and adding one adds it from that section."
    : route
    ? "Not as a reserve or an ally - but this fleet's own list takes " + route.n +
      " of these hulls under <b>" + esc(title(route.title)) + "</b>, with that " +
      "section's own limits and rules. The ones that qualify are marked below, " +
      "and adding one adds it from that section."
    : vSel.kind === "none"
    ? "This fleet may not take them. You can still add one, and the legality panel will name the rule and the page it is printed on."
    : vSel.kind === "limited" && vSel.only && vSel.only.cause === "needs"
      ? "Until " + esc(vSel.only.what) + " leads this fleet, every ship below is marked - you can still add one and see the rule."
      : vSel.kind === "limited"
        ? "Not every ship here may be taken by this fleet. The ones that may not are marked below."
        : "Adding one keeps it on its own list for price, options and upgrades, and the legality panel counts it into this fleet.";
  const note = own ? banned : `<p class="srcnote${barCls}">These are <b>${esc(src.nm)}</b> ships.
      ${why}</p>`;
  return `<div class="srcbar${own ? "" : " foreign" + barCls}">
    <div class="srcgrp">${role}</div>
    <div class="srcgrp wide"><label class="srclab" for="srcsel">Ships from</label><select
      id="srcsel">${opts}</select></div></div>${note}`;
}

/* The Warlord the catalogue adds to, as its chip says it (J226). */
export let WL_TO = "", WL_TO_COLOR = "";
/* "Buying for": the bar over the catalogue of a Da Ork Clanz fleet (J226,
   user 20.10.2026: "buying should be: buy for clan X, Y, Z"). One
   button per Warlord in his colour, + Warlord, and what the chosen one still
   needs, in words - the player need not know the skwadron rules by heart.
   It sticks under the top of the screen while the catalogue scrolls. */
export function renderWarlordBar(RF){
  const bar = $("#wlbar");
  if(!bar) return;
  if(!L().clanz){ bar.hidden = true; bar.innerHTML = ""; return; }
  const ws = warlordIdx(RF), wa = activeWarlordIdx(RF);
  const wlRow = (() => { const C = L().clanz; for(let si = 0; si < L().secs.length; si++){
    const ei = (L().secs[si].ents || []).findIndex(e => e.k === "cmd" && new RegExp(C.warlord, "i").test(e.l));
    if(ei >= 0) return [si, ei]; } return null; })();
  const cnt = RF.checks.filter(c => c.t === "WARLORD")[0];
  const W = (RF.warlords || []).filter(x => x.unit === wa)[0], need = warlordNeeds(W, RF);
  bar.hidden = false;
  /* it sticks under the screen's own sticky top: the whole top bar on a wide
     screen, the points strip on a phone */
  const strip = $(".tb-strip"), tb = $(".topbar");
  const stuck = window.matchMedia && window.matchMedia("(max-width:1020px)").matches
    ? (strip ? strip.offsetHeight : 0) : (tb ? tb.offsetHeight : 0);
  bar.style.top = stuck + "px";
  bar.innerHTML = `<div class="wlrow"><span class="abl">Buying for</span><span class="seg wrap">${ws.map((wi, k) => {
      const w = appState.S.units[wi], on = wi === wa;
      return `<button type="button" class="segb wlpick${on ? " on" : ""}" data-wlpick="${wi}" aria-pressed="${on}"
        style="--wl:${warlordColor(w, k)}"><i class="wldot"></i>Warlord ${k + 1}${w.clan ? " \u00b7 " + esc(w.clan) : ""}</button>`; }).join("")}${
      wlRow ? `<button type="button" class="segb" data-wladd="${wlRow[0]}:${wlRow[1]}" title="One Warlord for every 500 points, or part, of the fleet (Fleets p. 374)">+ Warlord</button>` : ""}</span>${
      cnt ? `<span class="wlhint${cnt.ok ? "" : " bad"}">Warlords ${esc(String(cnt.v).replace(/\s*exactly$/, ""))}</span>` : ""}</div>${
    wa >= 0 ? `<div class="wlrow"><span class="abl">${need.ok ? "Done" : "Needs"}</span><span class="wlneed ${need.ok ? "ok" : "bad"}">${esc(need.text)}</span></div>`
            : `<div class="wlrow"><span class="wlneed bad">Start with a Warlord: every skwadron belongs to one (Fleets p. 374).</span></div>`}`;
  bar.querySelectorAll("[data-wlpick]").forEach(b => b.onclick = () => {
    const w = appState.S.units[+b.dataset.wlpick]; if(!w) return; appState.ACTIVE_WL = w.uid; render(); });
  bar.querySelectorAll("[data-wladd]").forEach(b => b.onclick = () => {
    const [si, ei] = b.dataset.wladd.split(":").map(Number); addUnitFrom(appState.S.li, si, ei, null); });
}
export function renderCatalogue(){
  WL_TO = ""; WL_TO_COLOR = "";
  { const RF = fleetResolved();
    renderWarlordBar(RF);
    if(L().clanz){ const ws = warlordIdx(RF), wa = activeWarlordIdx(RF);
      if(wa >= 0){ WL_TO = "Warlord " + (ws.indexOf(wa) + 1); WL_TO_COLOR = warlordColor(appState.S.units[wa], ws.indexOf(wa)); } } }
  const wrap = $("#catalogue");
  const SL = SRC(), foreign = SL !== L();
  /* Route mode: the list is shown for its hulls, but a ship is added from
     this fleet's own section (DOMAIN.lendRouteFor maps each qualifying row to
     that section's row by hull reference, never by name - the Chaos
     renegade section prints both an Endeavour and a Bakka Endeavour, at
     different prices). */
  const srcRoute = foreign ? routeOf(SL) : null;
  wrap.innerHTML = sourceBarHTML() + fleetRulesHTML(SL, foreign) + clanzOrder(SL.secs.map((sec, si) => {
    if(!sec.ents.length && !sec.rules.length && !sec.text.length) return "";
    /* A section with nothing to buy is rules only, and every one of its
       sentences now has a place in the Fleet rules block above (J212). */
    if(!sec.ents.length) return "";
    /* Another list's planetary defences are not on offer: a reserve or an
       ally is a ship of that fleet list (Fleets pp. 14, 16), and the engine
       lends no defence row. Shown here, the section would be fifteen rows
       that can only ever be marked "not allowed". */
    if(foreign && sec.ct === "defence") return "";
    const hdr = (sec.rules||[]).find(r => r.kind === "section_count" && r.hdr);
    /* One heading over the group, not the same words over every line. */
    const grp = (cls, head, items) => items.length
      ? `<div class="rules ${cls}"><b class="hd">${head}</b>${
          items.map(ruleLine).join("")}</div>`
      : "";
    /* What the builder checks for this section: the rules' own sentences
       (two rules can rest on one sentence - the Inquisitor Lord's 750 points
       and his place as commander - so print it once) and the sentences the
       hand classification found enforced some other way (J212: a row's
       condition, a group, another section's rule). Folded: it is the answer
       to "what does the builder do here", not something to read while
       shopping. */
    const autoT = secChecked(sec);
    const auto = autoT.length ? `<details class="rules auto"><summary><b class="hd">Checked by the builder <i>${
        autoT.length}</i></b></summary>${autoT.map(ruleLine).join("")}</details>` : "";
    /* The book's rules this section has and the builder does not check:
       the only list the player has to read for legality (J212). */
    const man = openGroupHTML(secGroupPg(sec, "open"));
    /* A sentence that describes one row is printed with that row; one that
       names no row stays with the section, quietly. */
    const rowInfo = grp("note book", "About these rows", secRowText(sec, null));
    /* The builder's own notes are not the book's sentences and must not
       read as rules: a separate, quieter group with its own heading. */
    const note = grp("note", "Builder's notes", sec.notes || []);
    /* Mixed squadron (prototype): while one is filling, this section's + is marked */
    const mixFill = !foreign && mixActive(si);
    /* Blood Axe commandeered escorts (commandeered.js): where this section's + goes */
    const baOn = !foreign && isBaSec(si) ? baState() : null, baT = baOn && baOn.target;
    const rows = sec.ents.map((en, ei) => {
      const sh = en.r ? SHIPS[String(en.r)] : null;
      const up = isUpgradeEnt(en);
      const targets = up && en.at
        ? en.at.map(p => { const s2 = SL.secs[p[0]], e2 = s2 && s2.ents[p[1]];
                           return e2 ? title(e2.l) : ""; })
               .filter((v,i,a) => v && a.indexOf(v)===i)
        : null;
      const routeAt = srcRoute && !up && en.k === "unit" ? srcRoute.map[si + ":" + ei] : null;
      /* A note is a qualifier, not a warning, and its heading must not
         talk about how the builder derived the row. The yellow box is
         kept only for a page reference the builder could not resolve. */
      const warn = (!en.nt ? ""
        : en.badref
          ? `<div class="warn"><b>Check the page reference</b>${esc(en.nt)}</div>`
          : `<div class="qual">${esc(en.nt)}</div>`) +
        /* The book's own sentences about this row (J212): what the option
           does or costs, printed where the row is, not in a rules list. */
        secRowText(sec, en.l).map(t => `<div class="qual book">${esc(t)}</div>`).join("");
      /* An upgrade is not a unit of its own, so it cannot be added as a row:
         it is ticked on the ship or commander it belongs to. */
      /* Fleets pg. 14: a fleet taking reserves "may not take any special
         characters from the reserve fleet list to use with the primary
         fleet". A commander on another list's page is exactly that, so it
         is shown with its price but cannot be added. */
      const noChar = foreign && en.k === "cmd";
      /* What a commander's price includes, in words (user 5.10.2026): the
         included re-rolls as a tag beside the name, their limit - or the
         fact that none is included although the list sells them - on the
         line under it. */
      const rrO = DOMAIN.commanderRerollOffer(SL, si, ei);
      /* The row's own verdict. A list can be allowed and still not lend this
         particular ship - its access sections are not its ships to lend
         (pg. 15), a hull that is not a battleship, cruiser or escort cannot
         be taken this way at all (pg. 14), and a named ban or a grant's
         exclusion can cut out rows by name. The button stays live either
         way: the mark says what the book says, it does not lock anything. */
      const rv0 = !foreign || up || noChar ? null
        : srcRoute
          ? (routeAt ? { ok: true, why: "", cause: "" }
                     : { ok: false, cause: "route",
                         why: "Not offered under " + title(srcRoute.title) + " on this fleet's own list." })
          : rowLendOf(SL, si, en);
      /* Added from this fleet's own section instead: a route list's row, or a
         row the donor may not lend as a reserve of a reserve (pg. 15) that
         this list prints in a reserve section of its own (pg. 152). */
      const resRow = rv0 && !rv0.ok && rv0.cause === "reserve" ? DOMAIN.hostReserveRow(L(), en) : null;
      const hostAt = routeAt || resRow;
      const hostEn = hostAt ? L().secs[hostAt.si].ents[hostAt.ei] : null;
      const via = !hostEn ? null : routeAt ? srcRoute : resRow;
      const rv = !via ? rv0
        : routeNeedsMet(via.needs) ? { ok: true, why: "", cause: "" }
        : { ok: false, cause: "needs", what: via.needs.what,
            why: "Needs " + via.needs.what + " - added from " + title(via.title) + " on this fleet's own list." };
      /* The row's own list decides what the ship is: a borrowed hull keeps its
         own list (pg. 14), a route row is added from this fleet's section. A
         required list upgrade is on the ship before the player chooses anything
         - the Explorator's +1 turret (Fleets p. 120) - so the line counts it in
         rather than printing the bare profile. */
      const rowList = hostEn ? L() : SL;
      const reqMod = sh ? (DOMAIN.requiredHullChanges(rowList, sh).mod || {}) : {};
      const st = (k, v) => reqMod[k] ? (+v + reqMod[k]) : v;
      const sub = sh
        ? `${sh.ty} \u00b7 ${st("hp", sh.hp)||"\u2013"} hits \u00b7 ${sh.sp} \u00b7 ${
            st("sh", sh.sh)} sh \u00b7 ${sh.ar} \u00b7 ${st("tu", sh.tu)} tur`
        /* Fleets p.150: an Ordo row is not a second commander. "The listed cost
           is added to that of the Inquisitor Lord, and its benefits apply to
           the ship they are embarked upon." (a user's question 17.11.2026) */
        : en.k === "cmd" && /^ordo \w+ inquisitor lord/i.test(en.l) && !/^grey knights$/i.test(SL.nm)
          ? "added to the Inquisitor Lord: his Ordo, on the same ship"
        : en.k === "cmd"
          ? "commander \u2014 assign to a ship when you deploy" +
            (!rrO ? "" : rrO.included ? (rrO.scope ? " \u00b7 re-roll: " + rrO.scope : "")
                       : rrO.text ? " \u00b7 " + rrO.text : "")
        : up
          ? (targets ? "tick it on: " + targets.slice(0,3).join(", ") +
              (targets.length > 3 ? " ..." : "")
            : "tick it on any ship in the fleet")
          /* A defence the book gives no profile (orbital mine p. 512,
             minefield p. 513): say what it is and what the player gets,
             not the builder's word for a row without a hull. */
          : sec.ct === "defence" ? "defence \u00b7 no ship profile \u00b7 prints a rules card"
          /* bought by the piece for its price only (Tyranid ordnance markers, p. 431) */
          : en.cnt ? "counted in the points, no card is printed"
          : "fleet option";
      /* The price is the host section's own: an Explorator Tyrant is 220 as a
         Mechanicus ship (pg. 125) but a renegade cruiser is "up to 185
         points" (pg. 232), and the renegade row carries that price. */
      const priced = hostEn || en;
      /* a row that is the hull with an option (opton, the fire ship drone)
         costs the option too: 10 + 5 pts (Fleets p. 431) */
      const onRx = priced.opton && sh ? new RegExp(priced.opton, "i") : null;
      const onPts = onRx ? (sh.ol || []).reduce((a, o) => a + (onRx.test(String(o.t || "")) && o.c > 0 ? o.c : 0), 0) : 0;
      const cost = priced.p == null ? "?" : (priced.a || up ? "+" : "") + (priced.p + onPts);
      const rowNo = !!rv && !rv.ok;
      const rvTag = !rowNo ? "" : (rv.cause === "needs"
        ? "needs " + rv.what : rv.cause === "route" ? "not offered"
        : (LEND_TAG[rv.cause] || "not allowed"));
      const viaTitle = hostEn ? title(via.title) : "";
      /* How many of this row the fleet already holds: the count on the
         button's corner. A row added from this fleet's own section counts
         there. */
      const rowUs = up || noChar ? []
        : hostEn ? rowUnits(null, hostAt.si, hostAt.ei) : rowUnits(foreign ? SL.nm : null, si, ei);
      /* What one + buys. An escort row sells a squadron: a CARD for two to
         six ships, and the price beside it is each ship's. Since 28.10.2026
         a press is one squadron card again (user: + grew the row's bottom
         card, "it should always add a new squadron card; now it is
         confusing"): + opens a new card at the squadron's minimum, - takes
         the row's last card, and the newest card's own - n + stands on the
         row (user 28.10.2026: "so it can be grown there without going to Your
         fleet") as well as on the card in Your fleet - which is what four
         presses for four frigates (four squadrons of two, 13.10.2026) lacked.
         A row sold on one card (orbital mines, a ground unit) is still one a
         press (18.10.2026; DOMAIN.rowStep). The row says it before the
         press: a tag by the name, "each" under the price, the buttons'
         titles; the count on the + is ships. */
      const buy = up || noChar ? null : DOMAIN.rowPurchase(rowList, hostEn ? hostAt.si : si, hostEn || en, sh);
      const many = !!buy && buy.kind !== "single";
      const nCards = rowUs.length;
      const nIn = many ? rowUs.reduce((a, u) => a + (u.n || 1), 0) : nCards;
      const perCard = !many ? "" : buy.kind === "count" ? (buy.max == null ? "any number" : "up to " + buy.max)
        : buy.min === buy.max ? String(buy.max) : buy.kind === "group" ? "up to " + buy.max : buy.min + "&ndash;" + buy.max;
      /* a count row with no card at all (the Tyranid ordnance markers, p.431) */
      const noCard = many && !sh && !!(hostEn || en).cnt && !(hostEn || en).rc;
      const cardWord = !many ? "" : noCard ? "points only" : buy.kind === "squadron" ? "squadron card" : "one card";
      const cardName = !many ? "" : buy.kind === "squadron" ? "squadron card" : "card";
      const minOn = !many ? 1 : Math.max(1, buy.min || 1);
      const buyTip = !many ? "" : noCard
        ? "Bought by the piece for its points; no card is printed. Each + is one more, each − one less"
        : buy.kind === "squadron"
        ? "A squadron card, " + perCard + " ships. Each + is a new squadron card of " + minOn +
          "; the newest card's own \u2212 and + under the name set its size. Each \u2212 beside the + takes this row's last card away"
        : "Sold by the card, " + perCard + " on a card. Each + is one more on this row's last " +
          cardName + (buy.max == null ? "" : ", and a full card is followed by a new one") +
          "; each \u2212 is one less, and at " + minOn + " the card goes";
      /* The newest card of a squadron row, with its own - n + under the
         name: the card + just made, so it grows here (28.10.2026). The cards
         the row's buttons work on (rowCards): not a mixed squadron's, in
         Clanz the active Warlord's. Not while a mixed squadron is filling,
         when this section's + puts ships into that. */
      const newest = !buy || buy.kind !== "squadron" || mixFill || baT ? null
        : rowCards(hostEn ? L() : SL, hostEn || !foreign ? null : SL.nm, hostEn ? hostAt.si : si, hostEn ? hostAt.ei : ei, 1, mixMember).slice(-1)[0];
      const newestAt = newest ? appState.S.units.indexOf(newest) : -1;
      const rowCard = newestAt < 0 ? "" : (() => {
        const n = newest.n || 1, max = buy.max == null ? Infinity : buy.max;
        const which = [newest.sq ? "squadron " + newest.sq : "", newest.name || ""].filter(Boolean).join(" \u00b7 ");
        return `<div class="rowcard"><span>${nCards > 1 ? "Newest card" : "Its card"}${which ? " <i>" + esc(which) + "</i>" : ""}</span>
          <span class="stepper"><button type="button" data-rcu="${newestAt}" data-d="-1"${n <= 1 ? " disabled" : ""} title="One ship less on this card">&minus;</button><span>${n}</span><button
            type="button" data-rcu="${newestAt}" data-d="1" data-max="${max === Infinity ? "" : max}"${n >= max ? " disabled" : ""} title="One ship more on this card">+</button></span>
          <small>squadron ${buy.min}&ndash;${buy.max}</small></div>`;
      })();
      /* the ship's info popup shows the unit + would add (info.js) */
      const infoKey = up || !rowHasInfo(hostEn || en) ? null : hostEn ? "c:" + appState.S.li + "." + hostAt.si + "." + hostAt.ei
        : "c:" + (appState.SRC_LI == null ? appState.S.li : appState.SRC_LI) + "." + si + "." + ei;
      return `<div class="pick${up ? " upg" : ""}${rowNo ? " lend-no" : ""}"><div class="nm">${esc(title(en.l))}${
        infoKey ? infoBtnHTML(infoKey, "Everything about this ship") : ""}${
        up ? `<span class="tag">${en.incl ? "included" : en.req ? "required" : "upgrade"}</span>` : ""}${
        rrO && rrO.included ? `<span class="tag rr" title="${esc("Included in the points cost" + (rrO.scope ? " - " + rrO.scope : ""))}">${esc(rrO.head)}</span>` : ""}${
        noChar ? `<span class="tag">own fleet only</span>` : ""}${
        many ? (baOn ? baRowTag() : `<span class="tag sq" title="${buyTip}">${cardWord} &middot; ${perCard}</span>`) : ""}${
        rowNo ? `<span class="tag no" title="${esc(rv.why)}">${esc(rvTag)}</span>` : ""}${
        hostEn ? `<span class="tag via" title="${esc("Added from " + viaTitle + " on this fleet's own list")}">${
          esc(routeTag(via.title))}</span>` : ""}
        <small>${esc(noChar
          ? "Fleets pg. 14: you may not take special characters from a reserve fleet list"
          : sub)}</small>${noChar ? "" : armLineHTML(sh, hostEn || en, rowList)}${rowCard}${
          !foreign && !hostEn && isOrdoLord(en) ? ordoSelHTML(si, ei) : ""}</div>
        <div class="p">${cost}${many ? "<small>each</small>" : ""}</div>
        ${up || noChar ? "" : `<span class="acts">${
          /* The count on the + has its way back beside it: one of this row
             out of the fleet again. Only where there is one to take. */
          (baT ? baInTarget(si, ei) : nIn) ? `<button class="sub" data-s="${si}" data-e="${ei}"${
            hostEn ? ` data-hs="${hostAt.si}" data-he="${hostAt.ei}"` : ""} title="${
            baT ? "One ship of this class out of " + (baT.tag ? "tiddla " + esc(baT.tag) : "his tiddla")
            : buy.kind === "squadron" ? "Take this row's last squadron card away"
            : many ? "One less on this row's last " + cardName + "; at " + minOn + " the card goes" : "Remove one from your fleet"}">&minus;</button>` : ""
        }<button class="add${rowNo ? " no" : ""}${mixFill ? " into" : ""}" data-s="${si}" data-e="${ei}"${
          hostEn ? ` data-hs="${hostAt.si}" data-he="${hostAt.ei}"` : ""}${nIn ? ` data-n="${nIn}"` : ""} title="${
          rowNo ? esc(rv.why) : hostEn ? esc("Add from " + viaTitle)
          : (foreign ? "Add as " + esc(appState.SRC_ROLE) : "Add")}${
          baT ? " one ship into " + (baT.tag ? "tiddla " + esc(baT.tag) : "his tiddla") + " (Blood Axes, Fleets p. 371)"
          : buy && buy.kind === "squadron" ? " a new squadron card of " + minOn + " (" + perCard + " on a card)"
          : many ? " one more to this row's last " + cardName + " (" + perCard + " on a card)" : ""}${
          nIn ? " &middot; " + nIn + " in your fleet" + (many ? " on " + nCards + " card" + (nCards > 1 ? "s" : "") : "") : ""}">+</button></span>`}
        ${warn}</div>`;
    }).join("");
    /* A section with nothing to pick is reference text. It used to look
       exactly like a section full of ships, so the eye kept stopping at
       it while shopping for hulls. */
    const pick = sec.ents.length;
    /* A fleet without a commander: its own re-roll is said on the section
       that sells the extra ones (Necrons p. 406, Demiurg p. 486). */
    const frr = SL.frr && SL.frr.sec === sec.t ? DOMAIN.fleetRerolls(SL, []) : null;
    const fk = foldKey(SL, sec), open = FOLDS[fk] != null ? !!FOLDS[fk] : !!pick;
    /* Clanz (J226): which Warlord a + here adds to */
    const wlTo = WL_TO && SL === L() && clanzSkwadronSec(L().secs.indexOf(sec)) ? WL_TO : "";
    /* Mixed squadron (prototype): the section's top row, and the chip while one is filling */
    const mixTop = !foreign && mixSec(si) ? mixRowHTML(si) : "";
    const mixOn = !foreign ? mixActive(si) : null;
    const baTop = baOn ? baTopHTML() : "";
    const baHint = !foreign && L().clanz && clanzIn(si, L().clanz.tiddla) ? baHintHTML() : "";
    return `<details class="sec${pick ? "" : " ref"}" data-fold="${esc(fk)}" data-sec="${si}"${open ? " open" : ""}>
      <summary>${esc(title(sec.t))}${orkSecGloss(SL, sec) ? `<span class="gloss">${esc(orkSecGloss(SL, sec))}</span>` : ""}${hdr ? `<span class="limitchip">max ${hdr.max}</span>` : ""}${
        wlTo ? `<span class="limitchip wlto" style="--wl:${WL_TO_COLOR}" title="The catalogue's + adds a skwadron to this Warlord; pick another one in Buying for">for ${esc(wlTo)}</span>` : ""}${
        mixOn ? `<span class="limitchip mixinto" title="The + of this section adds one ship to the mixed squadron">into squadron ${esc(mixOn.tag)}</span>` : ""}${
        frr ? `<span class="limitchip" title="${esc(frr.source + " (Fleets p. " + frr.page + ")")}">${esc("fleet: " + frr.text)}</span>` : ""}
      ${pick ? `<span class="n">${
          sec.ents.filter(e => !isUpgradeEnt(e)).length || ""}</span>`
        : `<span class="refchip">rules only</span>`}</summary>
      <div class="secbody">${man}${auto}${rowInfo}${note}${mixTop}${baHint}${baTop}${rows}</div></details>`;
  }), SL, foreign).join("");
  /* The source list is read at click time, not baked into the button: the
     catalogue is rebuilt on every render, and one place deciding it is one
     place to get it wrong. */
  wrap.querySelectorAll(".add").forEach(b => b.onclick = () => {
    /* The button is rebuilt by the render this causes, so the answer is left
       for that render to put on the button standing in the same place. */
    const sel = `.add[data-s="${b.dataset.s}"][data-e="${b.dataset.e}"]`;
    appState.JUST = { did: sel, keep: [{ sel: "#catalogue " + sel, mid: midY(b) }] };
    /* Mixed squadron (prototype): while one is filling, + in its section
       puts one ship of this row into it; + anywhere else ends the filling */
    const baRow = b.dataset.hs == null && !foreign && isBaSec(+b.dataset.s);
    if(appState.MIX){
      let M = b.dataset.hs == null && !foreign ? mixActive(+b.dataset.s) : null;
      /* a Blood Axe tiddla being filled takes the commandeered escorts too (p. 371) */
      if(!M && baRow){ const t = baState().target; if(t && t.filling) M = appState.MIX; }
      if(!M){ mixStop(); }
      else { mixAddOne(M, +b.dataset.s, +b.dataset.e); appState.JUST = null; return; }
    }
    /* a commandeered escort: one ship into the Blood Axe tiddla the section names */
    if(baRow && baAddOne(+b.dataset.s, +b.dataset.e, addUnitFrom)){ render(); return; }
    /* A squadron card's row opens a new card a press (user 28.10.2026);
       a row sold on one card puts one more on its last card while it has
       room (18.10.2026), and a full card, or no card yet, opens a new one at
       its minimum through addUnitFrom. */
    const grow = rowStepFor(b, 1, mixMember);
    if(grow && grow.act === "grow"){
      grow.unit.n = (grow.unit.n || 1) + 1;
      appState.JUST.unit = grow.unit;
      render();
    }
    /* A route row is this fleet's own ship: added from its own section, with
       no borrowed list and no role, exactly as if picked from its own page. */
    else if(b.dataset.hs != null) addUnitFrom(appState.S.li, +b.dataset.hs, +b.dataset.he, null);
    else addUnitFrom(appState.SRC_LI == null ? appState.S.li : appState.SRC_LI, +b.dataset.s, +b.dataset.e, appState.SRC_ROLE);
    appState.JUST = null;
  });
  /* Minus takes out the unit of this row that was added last - the same
     units the count on the + counts. When that was the only one the minus
     itself goes, and the + beside it is what must not move. */
  /* the newest card's own - n + on its row: as the card's in Your fleet */
  wrap.querySelectorAll("[data-rcu]").forEach(b => b.onclick = () => {
    const u = appState.S.units[+b.dataset.rcu];
    if(!u) return;
    u.n = Math.min(+b.dataset.max || Infinity, Math.max(1, (u.n || 1) + (+b.dataset.d)));
    appState.JUST = { unit: u, keep: [{ sel: `#catalogue [data-rcu="${b.dataset.rcu}"][data-d="${b.dataset.d}"]`, mid: midY(b) }] };
    render();
  });
  wrap.querySelectorAll("[data-mixstart]").forEach(b => b.onclick = () => { mixStart(+b.dataset.mixstart); render(); });
  wrap.querySelectorAll("[data-mixdone]").forEach(b => b.onclick = () => { mixStop(); render(); });
  /* picking another tiddla ends the filling of a mixed one: the pick is where the + goes */
  wrap.querySelectorAll("[data-bato]").forEach(b => b.onclick = () => {
    appState.BA_TO = b.dataset.bato;
    if(appState.MIX && appState.MIX.tag !== b.dataset.bato) mixStop();
    render();
  });
  wrap.querySelectorAll("[data-bajump]").forEach(b => b.onclick = () => {
    const d = wrap.querySelector(`details.sec[data-sec="${baSec()}"]`);
    if(d) secInto(d);
  });
  wrap.querySelectorAll(".sub").forEach(b => b.onclick = () => {
    if(appState.MIX && b.dataset.hs == null && !foreign && mixActive(+b.dataset.s)){
      const M = appState.MIX, u = mixUnits(M.tag).find(x => x.s === +b.dataset.s && x.e === +b.dataset.e);
      if(!u) return;
      if((u.n || 1) > 1) u.n--; else appState.S.units.splice(appState.S.units.indexOf(u), 1);
      render(); return;
    }
    if(b.dataset.hs == null && !foreign && isBaSec(+b.dataset.s) && baState().target){
      if(baSubOne(+b.dataset.s, +b.dataset.e)) render();
      return;
    }
    const step = rowStepFor(b, -1, mixMember);
    if(!step) return;
    const at = `[data-s="${b.dataset.s}"][data-e="${b.dataset.e}"]`, plus = b.parentNode.querySelector(".add");
    /* A row sold on one card: one less on its last card while it stays
       above its minimum (user 18.10.2026); at the minimum, and on a
       squadron card's row always (28.10.2026), the card itself goes. */
    if(step.act === "shrink"){
      step.unit.n = (step.unit.n || 1) - 1;
      appState.JUST = { did: ".sub" + at, unit: step.unit,
               keep: [{ sel: "#catalogue .sub" + at, mid: midY(b) }, { sel: "#catalogue .add" + at, mid: midY(plus) }] };
      render();
      return;
    }
    const i = appState.S.units.indexOf(step.unit);
    if(i < 0) return;
    appState.S.units.splice(i, 1);
    appState.JUST = { did: ".sub" + at, pop: ".add" + at,
             keep: [{ sel: "#catalogue .sub" + at, mid: midY(b) }, { sel: "#catalogue .add" + at, mid: midY(plus) }] };
    render();
  });
  if(appState.JUST) [["did", appState.JUST.did], ["pop", appState.JUST.pop]].forEach(m => {
    const el = m[1] ? wrap.querySelectorAll(m[1])[0] : null;
    if(el) el.classList.add(m[0]);
  });
  /* Remember what the player folded; no re-render here (see .upmore). A
     section written open fires the event too, so only a change is stored. */
  wrap.querySelectorAll("details[data-fold]").forEach(d => d.addEventListener("toggle", () => {
    /* data-def: the group's own default (Fleet rules groups, J212); a
       section is open by default unless it is reference text. */
    const k = d.dataset.fold, def = d.dataset.def != null ? d.dataset.def === "1" : !d.classList.contains("ref");
    const want = d.open === def ? null : (d.open ? 1 : 0);
    if((FOLDS[k] == null ? null : FOLDS[k]) === want) return;
    if(want == null) delete FOLDS[k]; else FOLDS[k] = want;
    try{ localStorage.setItem(FOLD_KEY, JSON.stringify(FOLDS)); }catch(e){}
  }));
  wrap.querySelectorAll(".ordosel").forEach(sel => sel.onchange = () => setOrdo(+sel.dataset.s, +sel.dataset.e, sel.value));
  const ss = $("#srcsel");
  if(ss) ss.onchange = () => {
    const i = +ss.value;
    appState.SRC_LI = i === appState.S.li ? null : i;
    /* renderTop too: the heading over this pane names the list being
       shown, and it would otherwise still say "this list". */
    renderTop(); renderCatalogue();
  };
  wrap.querySelectorAll(".srcrole button").forEach(b => b.onclick = () => {
    appState.SRC_ROLE = b.dataset.role; renderCatalogue(); });
  renderSecNav();
}

/* The catalogue's sections as one row over it (the UX review 7.12.2026: the
   first cruiser's + was 1 386 px under the top of the page on a phone, the
   whole catalogue nine screens long). A tap opens the section and brings its
   heading under the row. It is the player's own move: nothing here scrolls
   by itself. The row sticks under whatever already sticks - the top bar or
   the points strip, and the Warlord bar of a Clanz fleet - and the sections
   stop under it too (secInto: the scroll margin is put on the section at
   the jump). */
/* A render calls this every time, so it must cost next to nothing: the
   buttons are rebuilt only when the list of sections changes, and the row's
   place is measured only when one of the bars above it changes size (a
   measurement in the middle of a render makes the browser lay the page out
   twice). */
let SECNAV_SIG = null, SECNAV_RO = null;
const SECNAV_SEEN = typeof WeakSet === "function" ? new WeakSet() : null;
function placeSecNav(){
  const nav = $("#secnav");
  if(!nav || nav.hidden) return;
  const strip = $(".tb-strip"), tb = $(".topbar"), wl = $("#wlbar");
  const narrow = window.matchMedia && window.matchMedia("(max-width:1020px)").matches;
  const top = (narrow ? (strip ? strip.offsetHeight : 0) : (tb ? tb.offsetHeight : 0))
    + (wl && !wl.hidden ? wl.offsetHeight + 6 : 0);
  const at = top + "px";
  if(nav.style.top !== at) nav.style.top = at;
}
/* Open a section and bring its heading under the sticky rows. The margin is
   set on the section here, at the jump: as a custom property on the root it
   restyled the whole page whenever a bar changed height, a quarter of a
   second of a slow phone's load. */
function secInto(d){
  const nav = $("#secnav");
  d.style.scrollMarginTop = (nav && !nav.hidden ? (parseFloat(nav.style.top) || 0) + nav.offsetHeight + 8 : 0) + "px";
  d.open = true;
  d.scrollIntoView({ block: "start" });
}
export function renderSecNav(){
  const nav = $("#secnav"), wrap = $("#catalogue");
  if(!nav || !wrap) return;
  const secs = [...wrap.querySelectorAll("details.sec[data-sec]:not(.ref)")].map(d =>
    [d.dataset.sec, [...d.querySelector("summary").childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join(" ").trim()]);
  const sig = JSON.stringify(secs);
  if(sig !== SECNAV_SIG){
    SECNAV_SIG = sig;
    nav.hidden = secs.length < 2;
    nav.innerHTML = nav.hidden ? "" : secs.map(([id, name]) => `<button type="button" data-secjump="${esc(id)}">${esc(name)}</button>`).join("");
    nav.querySelectorAll("[data-secjump]").forEach(b => b.onclick = () => {
      const d = $("#catalogue").querySelector(`details.sec[data-sec="${b.dataset.secjump}"]`);
      if(d) secInto(d);
    });
  }
  if(!window.ResizeObserver || !SECNAV_SEEN){ placeSecNav(); return; }
  if(!SECNAV_RO) SECNAV_RO = new window.ResizeObserver(placeSecNav);
  [".tb-strip", ".topbar", "#wlbar", "#secnav"].forEach(q => {
    const e = $(q);
    if(e && !SECNAV_SEEN.has(e)){ SECNAV_SEEN.add(e); SECNAV_RO.observe(e); }
  });
}

/* One unit of the fleet view. A ship goes through the resolver and the pure
   projection; a commander or fleet option keeps the legacy path until P1-8e. */
export function unitRowHTML(u, ui, ab){
  const R = resolveUnit(u);
  if(!R) return "";
  /* Raw field values are viewer state, not domain: the inputs must show
     exactly what was typed, so they come from the unit, not from R. */
  return unitHTML(R, ui, { name: u.name, members: u.members, note: u.note,
                           adj: u.adj, upsOpen: u.upsOpen, uid: u.uid,
                           /* Only the unit knows its role: the resolver
                              reports the donor list but not what the player
                              called the ship. */
                           lst: u.lst, role: u.role, ab: ab || null });
}

/* Structured problems of the resolved unit, as the builder shows them: an
   error means the choices contradict the book (both counted until fixed), a
   warning means a choice that is not counted. */
export function issuesHTML(R){
  if(!R.issues || !R.issues.length) return "";
  return `<div class="issues">${R.issues.map(x =>
    `<p class="${x.severity}">${x.severity === "error" ? "\u26a0 " : ""}${esc(x.message)}</p>`).join("")}</div>`;
}
