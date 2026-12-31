/* The legality panel: what the rules say of the fleet, line by line. */
import { esc } from "../../../packages/ui/format.js";
import { $ } from "./boot.js";
import { secGroup } from "./catalogue.js";
import { FOLDS, FOLD_KEY, L } from "./model.js";
import { appState } from "./state.js";
import { fleetResolved } from "./validation.js";
import { factRowsHTML, orkPlain } from "./warlords.js";

export function renderChecks(){
  const RF = fleetResolved(), cs = RF.checks, bad = cs.filter(c => !c.ok).length;
  $("#facts").innerHTML = factRowsHTML(RF.facts || []);
  /* "All clear" reads as "this list is legal", which is more than the
     machine can promise: every list also carries rules only the player can
     check. Say what was actually checked. */
  /* Only the book's rules the builder does not check are the player's to
     read (J212); the count used to take every section sentence. */
  const manual = L().secs.reduce((a, s2) => a + secGroup(s2, "open").length, 0);
  $("#chkmeta").innerHTML = bad
    ? bad + " problem" + (bad > 1 ? "s" : "")
    : "machine checks clear" + (manual ? " &middot; " + manual + " not checked" : "");
  /* One row per squadron rule, not one per squadron (J228, user 21.10.2026:
     "does it make sense that every one has its own row"). domain.js still checks every
     squadron on its own; the row names each with its size, a wrong one in
     red, and the book's sentence is printed once. */
  const rows = [];
  cs.forEach(c => {
    const g = /^Squadrons of \d/.test(String(c.s || "")) ? c.s : null;
    const r = g ? rows.find(x => x.g === g) : null;
    if(r) r.cs.push(c); else rows.push({ g: g, cs: [c] });
  });
  rows.forEach(r => {
    const c = r.cs[0];
    r.k = r.cs.length > 1 ? "squadrons|" + r.g : c.t + "|" + c.s;
    r.side = r.cs.some(x => !x.ok) ? "bad" : r.cs.every(x => x.warn) ? "warn" : "ok";
  });
  /* "7 ships" -> "x7"; a lettered squadron's "6 ships: 3 Cobra + ..." -> "x6 \u00b7 3 Cobra + ..." */
  const sqSize = v => String(v).replace(/^(\d+) (ships?|escorts?|defences?)\b(:\s*)?\s*/, (m, n, w, c) => "\u00d7" + n + (c ? " \u00b7 " : " "));
  /* J232: a Da Ork Clanz row in plain English beside the Ork words */
  const pl = L().clanz ? orkPlain : (x => x);
  const rowHTML = (r, ix) => {
    const c = r.cs[0], cls = r.side === "bad" ? "bad" : r.side === "warn" ? "warn" : "";
    if(r.cs.length < 2) return `<div class="chk ${cls}" data-r="${ix}">
      <span class="dot"></span>
      <span><b>${esc(pl(c.t))}</b><span class="src">${esc(c.s)}</span></span>
      <span class="val">${esc(pl(c.v))}</span></div>`;
    const m = /^Squadrons of (\d+\u2013\d+)\./.exec(r.g);
    return `<div class="chk ${cls}" data-r="${ix}">
      <span class="dot"></span>
      <span><b>Escort squadrons${m ? " of " + m[1] : ""}</b><span class="sqs">${r.cs.map(x =>
        `<span class="sq${x.ok ? "" : " bad"}">${esc(x.t)} <i>${esc(sqSize(x.v).trim())}</i></span>`).join("")}</span><span class="src">${esc(r.g)}</span></span>
      <span class="val">${r.side === "bad" ? r.cs.filter(x => !x.ok).length + " of " + r.cs.length + " wrong" : r.cs.length + " squadrons"}</span></div>`;
  };
  /* J234 (Discord 25.10.2026, a user said far too much time went on
     min-maxing those categories): a problem stays in sight above Your fleet; the checks
     that pass, the fleet facts and the note wait behind one line that only
     the player opens and closes (remembered with the other folds). */
  $("#checks").innerHTML = rows.map((r, ix) => r.side === "bad" ? rowHTML(r, ix) : "").join("");
  $("#checksok").innerHTML = rows.map((r, ix) => r.side !== "bad" ? rowHTML(r, ix) : "").join("");
  const passN = rows.filter(r => r.side !== "bad").length, factN = (RF.facts || []).length;
  /* the stored state every time (setting it to what it is fires nothing);
     the player's toggle stores it */
  const fd = $("#chkfold"), want = FOLDS["~legality"] === 1;
  if(!!fd.open !== want) fd.open = want;
  fd.ontoggle = () => {
    if((FOLDS["~legality"] === 1) === !!fd.open) return;
    if(fd.open) FOLDS["~legality"] = 1; else delete FOLDS["~legality"];
    try{ localStorage.setItem(FOLD_KEY, JSON.stringify(FOLDS)); }catch(e){}
  };
  fd.hidden = !(passN || factN || manual);
  $("#chkfoldsum").innerHTML = (bad ? "Other checks: " : "") + passN + " pass" +
    (factN ? " &middot; fleet facts" : "") + (manual ? " &middot; " + manual + " rule" + (manual > 1 ? "s" : "") + " not checked" : "");
  /* A check that changed sides since the last render - went red, or came
     clear - is washed, so the eye lands on what the last tap did to the
     list. A count that only moved (1 / 12 to 2 / 12) is not a change of
     sides and stays quiet. */
  const seen = appState.LAST_CHK && appState.LAST_CHK.nm === L().nm ? appState.LAST_CHK.map : null, map = {};
  let cleared = false;
  rows.forEach((r, ix) => {
    if(seen && seen[r.k] && seen[r.k] !== r.side){
      const el = document.querySelector('#checks [data-r="' + ix + '"], #checksok [data-r="' + ix + '"]');
      if(el && el.classList) el.classList.add("chg");
      /* came clear behind the fold: the fold's line says so */
      if(r.side !== "bad") cleared = true;
    }
    map[r.k] = r.side;
  });
  const sum = $("#chkfoldsum");
  sum.className = "";
  if(cleared && !fd.open){ void sum.offsetWidth; sum.className = "chg"; }
  appState.LAST_CHK = { nm: L().nm, map: map };
  const n = manual;
  const e = L().secs.reduce((a,s) => a + s.rules.length, 0);
  $("#manualnote").innerHTML = `<b>What this checks.</b> ${e} restriction${e===1?"":"s"}
    in this list are machine-readable and enforced above &mdash; each one shows the sentence it
    came from. ${n ? `${n} more rule${n===1?"":"s"} of the book ${n===1?"is":"are"} not checked by the builder:
    listed under <b>Fleet rules</b> and in ${n===1?"its":"their"} section, marked <b>Not checked by the builder</b>,
    with the page.` : "Every rule of this list that limits what the fleet may take is checked."}
    In-play rules and campaign and scenario rules are under <b>Fleet rules</b> on their own.`;
}
