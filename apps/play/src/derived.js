import { appState } from "./state.js";
import { wepClass } from "./setup.js";
import { OPT } from "./storage.js";
import { MID, TIMES, deepen } from "./helpers.js";
import { groupUnits } from "./actions.js";
import { fleetRR } from "./render.js";
import { preRollsOf } from "./game-state.js";
import { pregameText } from "../../../packages/ui/pregame-tables.js";
import { arcGlyph, esc, shortArmour, shortRange, title } from "../../../packages/ui/format.js";
import PLAY from "../rules.js";

/* ============================================================ DERIVED ===== */
export function baseName(i){
  const R = appState.U[i].R;
  if(R.name) return R.name;
  const auto = PLAY.autoNames(appState.U.map(x => x.R))[i];
  if(auto) return auto;
  const t = title(R.className || (R.entry && R.entry.label) || "");
  /* unnamed commanders of one kind are numbered as in the builder:
     Ork Warlord 1, 2 and 3 (J233) */
  if(R.kind === "commander"){
    const same = appState.U.map((x, k) => x.R.kind === "commander" && !x.R.name &&
      String(x.R.entry && x.R.entry.label) === String(R.entry && R.entry.label) ? k : -1).filter(k => k >= 0);
    if(same.length > 1) return t + " " + (same.indexOf(i) + 1);
  }
  return t;
}
/* a name the player gave the ship at the set-up (user 19.10.2026: "you can
   also still write new names for the ships") is this game's: G.nm, by row */
/* What was bought for the ship and rolled for it before the game, on one quiet
   line under its name (user 1.11.2026: a little clearer, only a little). */
export function upgradeLine(i){
  const st = appState.G.st[i];
  const rolled = preRollsOf(i).filter(r => (st.pre || {})[r.key]).map(r => pregameText(r, st.pre[r.key]));
  const all = PLAY.takenFeatures(appState.U[i].R).concat(rolled);
  return all.length ? `<p class="upl">${all.map(esc).join(" " + MID + " ")}</p>` : "";
}
export function unitName(i){ const n = appState.G && appState.G.nm && appState.G.nm[i]; return n || baseName(i); }
export function classTag(R){
  const t = String(R.stats ? R.stats.type : "");
  if(/grand/i.test(t)) return "GC";
  if(/battleship/i.test(t)) return "BB";
  if(/cruiser/i.test(t)) return "CR";
  if(/escort/i.test(t)) return "ESC";
  if(/defence/i.test(t)) return "DEF";
  if(/ground/i.test(t)) return "GND";
  return t.slice(0, 3).toUpperCase() || "?";
}
/* What the members of a member-model unit are called: ships for escorts,
   units for platforms, silos and air bases ("grouped in up to six units",
   Rulebook p. 100). */
export function memberWord(R, n){ return /escort/i.test(String(R.stats.type || "")) ? (n === 1 ? "ship" : "ships") : (n === 1 ? "unit" : "units"); }
export function crippledNow(R, st){
  const v = PLAY.view(R, st, appState.G.fleet);
  const note = String(R.damage.note || "").replace(/^crippled:\s*/i, "").replace(/\s*no nova cannon\.?$/i, "");
  const now = [];
  /* a unit that does not move has no speed to lose (Rulebook p. 100-101) */
  if(v.still){ /* nothing */ }
  else if(v.speed.now != null) now.push("speed " + v.speed.now + " cm");
  else if(v.speed.mods.length) now.push("speed " + v.speed.text + " " + v.speed.mods.map(m => m.v).join(""));
  if(v.shields.now != null) now.push("shields " + v.shields.now);
  if(v.turrets.now != null) now.push("turrets " + v.turrets.now);
  /* a star fort: the crippled quadrant's own weapons and bays, never the
     Basilica's (Fleets p. 501) */
  if(v.fort) return "now " + now.join(", ") + " " + MID + " its own weapons and launch bays halved, the Basilica's not";
  const nova = (R.weapons || []).some(w => w.state !== "offered" && /nova cannon/i.test(w.a[0]));
  return (now.length ? "now " + now.join(", ") + " " + MID + " " : "") + note + (nova ? " No nova cannon." : "");
}
export const ARM_CLS = { WB: "w-wb", LAN: "w-lan", NOVA: "w-nov", BOMB: "w-nov", TORP: "w-tor", BAYS: "w-bay", HOOK: "w-hook", MINES: "w-min", PULSE: "w-pul", RAM: "w-ram" };
/* The row's armament line: current strengths by weapon group, in the
   card's colours, a silenced row struck through. */




export function ldTile(i, extraCls, short){
  const grp = appState.G.grp[i];
  const ms = grp ? groupUnits(grp) : [i];
  const l = grp ? PLAY.squadronLd(ms.map(j => ({ R: appState.U[j].R, st: appState.G.st[j] })), appState.G.fleet) : PLAY.leadership(appState.U[i].R, appState.G.st[i], appState.G.fleet);
  /* a squadron's tile edits the ship whose Leadership it shows (p. 95) */
  const who = grp && l.idx != null ? ms[l.idx] : i;
  const st = appState.G.st[who];
  const mods = l.mods.map(m => (m.v > 0 ? "+" : "") + m.v + " " + m.t.split(" ")[0]).join(" ");
  /* short (the compact row): the big number is the value; the line under
     it keeps only what qualifies it - "Ld 10 cmdr" cut to "Ld 10 cm..."
     read as centimetres (19.10.2026) */
  const qual = st.ldFrom === "commander" ? "cmdr" : st.ldFrom === "fixed" ? "fixed" : "";
  const sub = l.now == null ? "set Ld" : (mods || (short && qual ? qual : "Ld " + l.base + (qual ? " " + qual : "")));
  return `<button class="ldt ${l.now == null ? "na" : ""} ${extraCls || ""}" data-act="pop" data-i="${who}" data-arg="ld" aria-label="Leadership">
    <b>${l.now == null ? "?" : l.now}</b><small>${sub}</small></button>`;
}


/* A capital ship in a squadron: its own Leadership beside the squadron's
   (the owner, 6.11.2026: "show the ship's own Ld too, marked as its own -
   sometimes it matters"). The squadron tests on the header's value (p. 95);
   this one is to read, the set-up and the header's tile set it. */
export function ownLdTile(i, short){
  const l = PLAY.leadership(appState.U[i].R, appState.G.st[i], appState.G.fleet);
  const mods = l.mods.map(m => (m.v > 0 ? "+" : "") + m.v + " " + m.t.split(" ")[0]).join(" ");
  return `<span class="ldt own" title="This ship's own Leadership${mods ? " (" + esc(mods) + ")" : ""}. The squadron tests on the Ld in its header (p. 95)." aria-label="Own Leadership ${l.now == null ? "not set" : l.now}"><b>${l.now == null ? "?" : l.now}</b><small>own${short || !mods ? "" : " " + esc(mods)}</small></span>`;
}
export function ordChip(st){
  if(st.order === "BFI" || st.braceTurn) return `<span class="chip br">BRACED</span>`;
  if(st.order) return `<span class="chip ord">${esc(PLAY.ORDER_BY[st.order].name)}</span>`;
  return "";
}
export function ordnancePills(i, v){
  const st = appState.G.st[i];
  const has = { torp: v.arms.some(a => a.torp), bays: v.arms.some(a => a.bays) };
  let s = "";
  if(has.torp) s += `<button class="stat pill2 ${st.torps ? "on" : "spent"}" data-act="torps" data-i="${i}">TORP <b>${st.torps ? "loaded" : "fired"}</b></button>`;
  if(has.bays) s += `<button class="stat pill2 ${st.craft ? "on" : "spent"}" data-act="craft" data-i="${i}">AC <b>${st.craft ? "ready" : "launched"}</b></button>`;
  return s;
}
export function renderFleetPop(){
  const fl = appState.G.fleet;
  const frr = fleetRR(), C = appState.G.cmd != null ? appState.U[appState.G.cmd].R : null;
  /* whose they are and what the price included, then the rule */
  const rrHead = frr ? "Fleet re-rolls" : fl.rerollsPerTurn ? "Fleet Commander re-rolls " + MID + " per turn" : "Fleet Commander re-rolls";
  const rrOwn = frr ? "The fleet's own: " + esc(frr.text) + " (Fleets p. " + frr.page + ")."
    : C && C.rerolls && C.rerolls.text ? esc(unitName(appState.G.cmd)) + ": " + esc(C.rerolls.text) + "." : "";
  const rrRule = frr ? esc(frr.how || "") + " One re-roll per check at most (p. 48)."
    : fl.rerollsPerTurn ? "One re-roll per check at most (p. 48). It is one per turn (Fleets p. 241), and the enemy's turn is a turn too: " +
        (OPT.orders ? "the box comes back at the start of yours and of the enemy's." : "the box comes back at NEW TURN - tap it back yourself when the enemy's turn starts.") +
        " Lost for the battle if the flagship's bridge is smashed (p. 67)."
    : "One re-roll per check at most; lost for the battle if the flagship's bridge is smashed (p. 48, 67).";
  if(appState.V.pop.kind === "rr") return `<div class="pop"><h4>${rrHead}</h4><p>${rrOwn ? `<b>${rrOwn}</b> ` : ""}${rrRule}</p>
    <div class="steprow"><button data-act="rr" data-i="-1" data-arg="-1" ${fl.rerollsLost ? "disabled" : ""}>&minus;</button><div class="val">${fl.rerolls | 0}<small>${fl.rerollsLost ? "lost: flagship bridge smashed (p. 67)" : "left"}</small></div><button data-act="rr" data-i="-1" data-arg="1" ${fl.rerollsLost ? "disabled" : ""}>+</button></div>
    <button class="close" data-act="closepop">close</button></div>`;
  if(appState.V.pop.kind === "ac") return `<div class="pop"><h4>Attack craft in play</h4><p>No more attack craft markers in play than surviving launch bays, fleet-wide; crippled carriers count half (p. 73).</p>
    <div class="steprow"><button data-act="ac" data-i="-1" data-arg="-1">&minus;</button><div class="val">${appState.G.ac | 0}<small>markers on the table</small></div><button data-act="ac" data-i="-1" data-arg="1">+</button></div>
    <button class="close" data-act="closepop">close</button></div>`;
  return "";
}
export function critChips(R, st, i){
  const rows = (R.damage && R.damage.critical && R.damage.critical.rows) || [];
  return PLAY.activeCrits(st, R).map(c => {
    const row = rows.find(r => String(r[0]) === c.key);
    const nm = row ? row[1] : (c.def ? c.def.name : c.key);
    const fire = PLAY.standardCrits(R) && c.key === "7";
    /* An unrepaired fire costs a hit each in the End Phase (p. 67): the
       chip is the button that adds them. */
    if(fire && !PLAY.destroyed(R, st)) return `<button class="chip crit fire" data-act="fire" data-i="${i}" title="End Phase: one hit per unrepaired fire (p. 67)">${esc(String(nm).split(/\s+\+/)[0])}${c.count > 1 ? " " + TIMES + c.count : ""} ${MID} +${c.count} hit${c.count > 1 ? "s" : ""}</button>`;
    return `<span class="chip crit">${esc(String(nm).split(/\s+\+/)[0])}${c.count > 1 ? " " + TIMES + c.count : ""}</span>`;
  }).join("");
}

/* The spec line (user 6.11.2026, prototype B; before it, one line of
   label-and-number pairs, user 2.11.2026): the move on the left - the speed
   and the turn - and what the enemy asks about on the right - shields,
   armour, turrets, and an escort's hits each; the number big, the label
   small, a value damage changed in the crippled colour. A unit that does
   not move (Rulebook p. 100) has one word in place of the move. */
export function specStrip(v, R, esq, compact){
  const B = (txt, mod) => `<b${mod ? ' class="mod"' : ""}>${esc(String(txt))}</b>`;
  const m = v.speed.now == null ? String(v.speed.text).match(/^(.*?)\s*cm$/i) : null;
  const sp = v.speed.now != null ? String(v.speed.now) : (m ? m[1] : String(v.speed.text)) + (v.speed.mods.length ? " " + v.speed.mods.map(x => x.v).join("") : "");
  const cm = v.speed.now != null || !!m;
  const mv = v.still ? `<span class="g"><b class="w">STATIONARY</b></span>`
    : `<span class="g mv">${B(sp, v.speed.mods.length > 0)}${cm ? "<small>cm</small>" : ""}${B(v.turns.none ? "no turns" : v.turns.text, v.turns.none)}</span>`;
  const T = /spore/i.test(R.stats.turretLabel || "") ? "SPR" : "T";
  const df = `<span class="g df"><small>SH</small>${B(v.shields.now == null ? v.shields.text : v.shields.now, v.shields.now != null && v.shields.now !== v.shields.base)}<small>ARM</small>${B(shortArmour(R.stats.armour))}<small>${T}</small>${B(v.turrets.now == null ? v.turrets.text : v.turrets.now, v.turrets.now != null && v.turrets.now !== v.turrets.base)}${esq ? `<small>HITS</small>${B(v.max)}<small>each</small>` : ""}</span>`;
  return `<div class="spec${compact ? " c" : ""}">${mv}${df}</div>`;
}
/* The armament as a table: badge, name, range, strength, the halved value
   (crippled p. 65, braced p. 47, All Ahead Full etc. p. 46 - whichever the
   table says applies), arc. A location knocked out by a critical (p. 67)
   is struck through. Escort squadrons show the per-ship value, the
   squadron total (p. 99) and half of the total. */
/* The range column: the builder's shortRange collapses "Furies: 30 cm /
   Starhawks: 20 cm" to "30/20"; a single craft label ("Thunderhawk: 20 cm")
   keeps only its number too - the craft is in the rules text. */
export function rangeText(t){
  const r = shortRange(t);
  const m = String(r).match(/(\d+)\s*cm/);
  return /:/.test(r) && m ? m[1] : r;
}
/* The printed card's own rows (v1.2): the same filter and order as the
   rules layer's armament and escortFire, so row k of the table is row k
   here - and with it the card's range band (domain.js rangeCell, J183) and
   port / starboard pair (domain.js pairRows, J188). The page computes
   neither itself: it reads what the card prints. */
export function cardRows(R){ return (R.weapons || []).filter(w => w.state !== "offered"); }
/* Which rows are a pair right now: the card's pair, held only while both
   sides are the same in play - neither silenced, the same value now. A
   critical on one side (p. 67) parts it, so the struck-through row shows
   which side. 1 = upper row, 2 = lower, 0 = no pair. */
export function livePairs(R, rows, esq){
  if(esq) return rows.map(() => 0);
  const ws = cardRows(R);
  const same = (p, q) => !p.silent && !q.silent && String(p.now) === String(q.now) && String(p.strength) === String(q.strength) && String(p.range) === String(q.range);
  return rows.map((a, k) => {
    const w = ws[k];
    if(!w || !w.pair) return 0;
    const m = w.pair === 1 ? k + 1 : k - 1, wm = ws[m];
    if(!wm || wm.pair !== 3 - w.pair || !rows[m]) return 0;
    return same(a, rows[m]) ? w.pair : 0;
  });
}
/* The range as the card prints it (J183): one value in a frame of its
   band's colour - 15, 30, 45, 60 cm and beyond - the unit in the heading;
   a cell that is not one range (a launch bay's craft speeds, "Contact")
   stays text. */
export function rangeHTML(R, a, k, cls){
  const rc = cardRows(R)[k] && cardRows(R)[k].range;
  if(rc) return `<span class="${cls}${rc.label.length > 3 ? " l" : ""}" style="--rb:${rc.color}">${esc(rc.label)}</span>`;
  return esc(String(rangeText(a.range)).replace(/\s*cm\b/g, ""));
}
/* ---- the card at a glance (user 6.11.2026, prototype B): the arc map ---- */
/* Which sectors an arc covers: L, F, R and B (rear); all for all round /
   all around; quad for a star fort's quadrant weapons (Fleets p. 501: the
   firer picks the arc); none for a row without an arc (launch bays, a
   gravitic hook). */
export function arcSectors(arc){
  const a = String(arc || "").toLowerCase();
  if(/all\s*(round|around)/.test(a)) return { L: 1, F: 1, R: 1, B: 1, all: 1 };
  if(/quadrant/.test(a)) return { quad: 1 };
  const s = {};
  if(/left/.test(a)) s.L = 1;
  if(/front/.test(a)) s.F = 1;
  if(/right/.test(a)) s.R = 1;
  if(/rear|aft/.test(a)) s.B = 1;
  if(!s.L && !s.F && !s.R && !s.B) s.none = 1;
  return s;
}
const DICE = /^\d*D\d+(\s*[+-]\s*\d+)?$/i;
/* a text strength, short: "Capacity: 1 Orca/Warden" is "1 Orca/Warden",
   "Special (max. 8)" is "Special <=8"; "2 squadrons" is a number already */
const shortStrength = t => String(t == null ? "" : t).replace(/^Capacity:\s*/i, "").replace(/\s*squadrons?\b/i, "").replace(/\s*\(max\.\s*(\d+)\)/i, " ≤$1");
/* The card's rows (view.arms, or escortFire for an escort squadron) as the
   map's items: the value in force now and the printed one when it is
   halved (crippled p. 65, braced p. 47, an order p. 46 - whichever the
   rules layer applied), a dice or text strength as text, the range in its
   band's frame (rangeHTML), the sectors of the arc. A text strength the
   rules layer halved ("Special (x0.5)") is said with a half sign and the
   crippled colour instead. */
export function arcItems(R, st, esq, v){
  v = v || PLAY.view(R, st, appState.G.fleet);
  const rows = esq ? PLAY.escortFire(R, st) : v.arms;
  const cr = v.crippled || (OPT.orders && !esq && (v.braced || (v.order && v.order.arm < 1)));
  return rows.map((a, k) => {
    const [letter, badge] = wepClass(a.name);
    const n = PLAY.num(a.strength);
    let full = n, now = n, half = false, txt = null;
    if(esq){ full = n == null ? null : n * a.ships; now = a.now; half = n != null && !!a.halved; }
    else if(n != null){ const nn = PLAY.num(a.now); if(cr && !a.whole && nn != null && nn !== n){ now = nn; half = true; } }
    if(n == null){
      let t = String(!esq && cr && !a.whole && a.now !== a.strength ? a.now : a.strength);
      const m = t.match(/\s*\(x\s*[\d.]+\)\s*$/i);
      if(m){ t = t.slice(0, m.index); half = true; }
      if(esq && a.halved) half = true;
      txt = shortStrength(t);
    }
    return { k: k, letter: letter, badge: badge, name: a.name, txt: txt, full: full, now: now, half: half,
             ships: esq ? a.ships : 0, each: esq ? a.each : null, nocombine: !!(esq && a.nocombine),
             silent: !esq && a.silent ? a.silent : "", bays: !!a.bays, torp: !!a.torp, zone: a.zone || "",
             sect: arcSectors(a.arc), arc: a.arc, range: rangeHTML(R, a, k, "rp"), rtxt: a.range };
  });
}
/* a span's name without the class the badge gives: "dorsal lance" */
const spanName = n => { const s = String(n).toLowerCase(); const t = s.replace(/\s*battery$/, ""); return t.split(" ").length > 1 ? t : s; };
const sideWord = n => /^port\b/i.test(n) ? "port" : /^(starboard|stbd)\b/i.test(n) ? "stbd" : /^dorsal\b/i.test(n) ? "dorsal" : /^prow\b/i.test(n) ? "prow" : /^keel\b/i.test(n) ? "keel" : /^stern\b/i.test(n) ? "stern" : "";
/* one weapon of the map: the badge, the value in force (the printed one
   struck beside it when halved), the range in its band's frame, a label
   small; the name, the arc and the reason it is silent are the tooltip */
function arcCell(w, style, cls, label){
  const val = w.txt != null
    ? (w.half ? `<span class="hm">½</span>` : "") + `<b class="${DICE.test(w.txt) ? "d" : "t"}">${esc(w.txt)}</b>` + (w.ships > 1 ? `<small>${TIMES}${w.ships}</small>` : "")
    : (w.half ? `<s>${w.full}</s>` : "") + `<b>${w.now}</b>` + (w.ships > 1 && w.each != null ? `<small>${w.ships}${TIMES}${w.each}${w.nocombine ? " separate" : ""}</small>` : "");
  const tip = w.name + (w.arc && w.arc !== "–" ? " · " + w.arc : "") + (w.each != null && w.ships > 1 ? " · " + w.each + " each" + (w.nocombine ? ", not combined" : "") : "") + (w.silent ? " · " + w.silent : "");
  const c = ["wx", w.half ? "half" : "", w.silent ? "off" : "", cls || ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  return `<span class="${c}" title="${esc(tip)}"${style ? ` style="${style}"` : ""}><i class="bg" style="--bd:${deepen(w.badge)}">${w.letter}</i>${val}${w.range}${label ? `<em>${esc(label)}</em>` : ""}</span>`;
}
/* The armament as the ship seen from above (user 6.11.2026, prototype B,
   chosen over a table with the arc first and over one row per sector):
   three columns, PORT | PROW | STBD, and a weapon is a cell over the
   sectors its arc covers - a port battery the left column, a prow lance
   the middle, a dorsal lance L/F/R the whole width - so "what fires at a
   target on my left" is one column, with no arc glyph to read. Single-
   sector cells first (a port / starboard pair shares a row), wider spans
   under them; all round and a star fort's quadrant weapons span all three
   and say so. The rear arc (a hulk's aft battery) and the rows without an
   arc (launch bays, gravitic hooks) have lines of their own under the map.
   The compact view is the same map smaller, the headings glyphs alone. */
export function arcMap(R, st, esq, compact){
  const v = PLAY.view(R, st, appState.G.fleet);
  const list = arcItems(R, st, esq, v);
  if(!list.length) return `<p class="noarm">No armament</p>`;
  const cells = [], ord = [], rear = [];
  const quadWord = v.fort ? PLAY.QUADS[v.quad] + " quadrant" : "quadrant";
  list.forEach(w => {
    const s = w.sect;
    if(w.bays || s.none) ord.push(w);
    else if(s.quad) cells.push({ w: w, a: 1, b: 4, note: quadWord });
    else if(s.all) cells.push({ w: w, a: 1, b: 4, note: "all round" });
    else if(s.B && !s.L && !s.F && !s.R) rear.push(w);
    /* one weapon that fires to either side (a Scythe's lightning arc): a
       dashed cell in each column, the same weapon */
    else if(s.L && s.R && !s.F){ cells.push({ w: w, a: 1, b: 2, note: "either side", twin: 1 }); cells.push({ w: w, a: 3, b: 4, note: "either side", twin: 1 }); }
    else cells.push({ w: w, a: s.L ? 1 : s.F ? 2 : 3, b: s.R ? 4 : s.F ? 3 : 2, note: "" });
  });
  cells.sort((p, q) => (p.b - p.a) - (q.b - q.a) || p.a - q.a || p.w.k - q.w.k);
  const head = compact ? `<span class="ah">◀</span><span class="ah">▲</span><span class="ah">▶</span>`
    : `<span class="ah">◀ PORT</span><span class="ah">▲ PROW</span><span class="ah">STBD ▶</span>`;
  const body = cells.map(c => {
    const span = c.b - c.a;
    const bas = c.w.zone === "basilica" ? "basilica" : "";
    const label = span > 1 ? (compact ? (c.note || "") : [bas, c.note || spanName(c.w.name)].filter(Boolean).join(" · ")) : (c.note && !compact ? c.note : "");
    return arcCell(c.w, `grid-column:${c.a} / ${c.b}`, (span > 1 ? "span" : "") + (c.twin ? " twin" : ""), label);
  }).join("");
  const hook = w => /\bgravitic hook\b/i.test(w.name);
  const bays = ord.filter(w => w.bays), hooks = ord.filter(w => !w.bays && hook(w)), other = ord.filter(w => !w.bays && !hook(w));
  const bc = bayCell(bays, compact);
  const line = (glyph, word, items) => `<div class="aline"><span class="al">${glyph}${compact ? "" : ` <b>${word}</b>`}</span><span class="ai">${items}</span></div>`;
  return (cells.length || bc ? `<div class="amap${cells.length ? "" : " solo"}">${cells.length ? head : ""}${body}${bc}</div>` : "") +
    (rear.length ? line("▼", "REAR", rear.map(w => arcCell(w, "", "", "")).join("")) : "") +
    hookNote(hooks, compact) +
    (other.length ? line("✈", "ORD", other.map(w => arcCell(w, "", "", w.zone === "basilica" ? "basilica" : sideWord(w.name))).join("")) : "");
}
/* The launch bays as one cell of the map, the whole width (user 8.11.2026,
   prototype F of the second round, after A: "how much capacity, what to
   roll"): the bay's own badge, the bays in force added up - the numbers
   summed, a dice strength after them ("4 + D3+1"), a text one as it is -
   and the craft with their speeds once (every class's bays launch the same
   craft; the compact view the speeds alone, 25/30). Where a bay sits
   matters only to a critical: a bay a critical silenced is struck after the
   sum with its side ("-2 port", p. 67); a crippled ship's are halved, in the
   crippled colour ("2 + ½(D3+1)", p. 65). Each bay, its value and why it
   is silent are the tooltip. */
const crafts = r => String(r || "").split("/").map(x => x.replace(/[()]/g, "").trim()).map(x => { const m = x.match(/^(.*?):\s*(\d+)\s*cm/); return m ? [m[1].trim(), m[2]] : null; }).filter(Boolean);
function bayCell(list, compact){
  if(!list.length) return "";
  const live = list.filter(w => !w.silent), lost = list.filter(w => w.silent);
  /* each bay's own values: a number; "1 / 1" (a port / starboard pair on
     one row, a Hive Ship) is two numbers, halved one by one when the rules
     layer halved the text (p. 65); a dice strength; any other text */
  const half = live.some(w => w.half);
  const nums = [], dice = [], texts = [];
  live.forEach(w => {
    if(w.txt == null){ nums.push(w.now | 0); return; }
    if(/^\d+(\s*\/\s*\d+)+$/.test(w.txt)){ w.txt.split("/").forEach(x => { const v = parseInt(x, 10); nums.push(w.half ? PLAY.half(v) : v); }); return; }
    if(DICE.test(w.txt)){ dice.push(w.half ? "½(" + w.txt + ")" : w.txt); return; }
    texts.push(w.txt);
  });
  const n = nums.reduce((a, v) => a + v, 0);
  /* the sum first, strong - the numbers added up, the dice after them -
     then what it is made of, dimmer, when it is more than one value (user
     8.11.2026: "the sum leftmost in a strong font, then what it consists
     of, dimmer") */
  const join = list => list.map((t, k) => (k ? `<i>+</i>` : "") + `<span${/[a-z]{3}/i.test(t) ? ' class="tx"' : ""}>${esc(t)}</span>`).join("");
  const sum = join((n || !(dice.length + texts.length) ? [String(n)] : []).concat(dice, texts));
  const pieces = nums.map(String).concat(dice, texts);
  const made = nums.length > 1 ? `<span class="bof">${esc(pieces.join(" + "))}</span>` : "";
  const was = lost.map(w => "−" + (w.txt != null ? w.txt : w.full) + (sideWord(w.name) ? " " + sideWord(w.name) : "")).join(" ");
  const seen = {}, cs = [];
  list.forEach(w => crafts(w.rtxt).forEach(c => { if(!seen[c.join()]){ seen[c.join()] = 1; cs.push(c); } }));
  const speeds = cs.map(c => c[1]).filter((x, k, a) => a.indexOf(x) === k);
  const craft = !cs.length ? "" : compact ? speeds.join("/") : cs.map(c => `${esc(c[0])} <b>${c[1]}</b>`).join(" · ") + " cm";
  const tip = list.map(w => w.name + ": " + (w.txt != null ? w.txt : w.now) + (w.zone === "basilica" ? " (basilica)" : "") + (w.silent ? " · " + w.silent : "")).join("; ");
  const [letter, badge] = wepClass("launch bays");
  return `<span class="wx span bays" style="grid-column:1 / 4" title="${esc(tip)}"><i class="bg" style="--bd:${deepen(badge)}">${letter}</i><b class="bt${half ? " half" : ""}">${sum}</b>${made}${was ? `<s class="bl">${esc(was)}</s>` : ""}${craft ? `<span class="bc">${craft}</span>` : ""}</span>`;
}
/* Gravitic hooks (Tau): what they carry, added up, under the map in the
   normal view - where a hook sits and its state do not matter in play, and
   the compact view leaves them out (user 8.11.2026). "1 Orca/Warden" three
   times is "3 Orcas/Wardens"; the badge stays. */
function hookNote(list, compact){
  if(compact || !list.length) return "";
  const sums = {}, order = [];
  list.forEach(w => {
    const m = String(w.txt || "").match(/^(\d+)\s+(.+)$/);
    const key = m ? m[2].replace(/s\b/g, "") : String(w.txt);
    if(!(key in sums)){ sums[key] = { n: 0, num: !!m }; order.push(key); }
    if(m) sums[key].n += +m[1];
  });
  const txt = order.map(k => { const x = sums[k]; return !x.num ? k : x.n + " " + (x.n > 1 ? k.split("/").map(p => p + "s").join("/") : k); }).join(" + ");
  const [letter, badge] = wepClass(list[0].name);
  return `<p class="hookl" title="${esc(list.map(w => w.name + ": " + w.txt).join("; "))}"><i class="bg" style="--bd:${deepen(badge)}">${letter}</i>${esc(txt)}<small>gravitic hook${list.length > 1 ? "s" : ""}</small></p>`;
}
/* The armament as a table with the numbers first (user 2.11.2026: "what is
   big and easy to see" - the names were large and said nothing the badge
   does not): the badge, the strength in force now, big (halved when crippled
   p. 65, braced p. 47, All Ahead Full etc. p. 46 - whichever the table says
   applies - with the printed value small and struck beside it), the range in
   its band's frame, the arc, and the name last, small. The columns keep
   their places when a ship is crippled (user 2.11.2026): the printed value
   stays first, small and struck, and the half beside it is the big one. A port / starboard
   pair is one row, "port and starboard, each", while both sides are the same
   in play (livePairs); a location knocked out by a critical (p. 67) parts
   the pair and is struck through with the reason. An escort squadron shows
   the total (p. 99) with the per-ship value. The merged pair row was turned
   down on 12.10.2026 when the names led the row; with the numbers leading
   it reads as one weapon. */
export function weaponsTable(R, st, esq){
  const v = PLAY.view(R, st, appState.G.fleet);
  const rows = esq ? PLAY.escortFire(R, st) : v.arms;
  /* a fire ship has no armament at all (Fleets p. 516): say so rather
     than show an empty table */
  if(!rows.length) return `<p class="noarm">No armament</p>`;
  /* "now" when something halves the armament: crippled always; an order
     or brace only when the page tracks them */
  const cr = v.crippled || (OPT.orders && !esq && (v.braced || (v.order && v.order.arm < 1)));
  const pairs = livePairs(R, rows, esq);
  let zone = null;
  const trs = rows.map((a, k) => {
    const [letter, badge] = wepClass(a.name);
    const n = PLAY.num(a.strength);
    const alive = esq ? a.ships : 1;
    const full = n == null ? null : n * alive;
    /* the halved value: the rules layer's own when the ship is crippled (a
       Necron Portal rounds down, Fleets p. 403), else the generic ceil */
    let half = full == null ? "" : PLAY.half(full);
    /* a star fort's Basilica row is whole while the quadrant is crippled
       (Fleets p. 501): its strength stays the value in force */
    const keep = !esq && a.whole && !(OPT.orders && (v.braced || (v.order && v.order.arm < 1)));
    if(!esq && cr && !keep && n != null && PLAY.num(a.now) != null) half = PLAY.num(a.now);
    /* a halved text strength ("Capacity: 1 Orca/Warden (x0.5)"): a half
       sign in the column, not the text twice - two long texts in one row
       ran a Tau card off a 360 px screen (6.11.2026) */
    if(!esq && cr && !keep && n == null && a.now !== a.strength) half = "½";
    const silent = !esq && !!a.silent;
    const txt = n == null;
    const pr = pairs[k];
    /* one heading per group: the selected quadrant's rows, the Basilica's */
    let head = "";
    if(!esq && a.zone && a.zone !== zone){
      zone = a.zone;
      head = `<tr class="zn"><td colspan="6">${a.zone === "basilica" ? "Basilica " + MID + " the whole fort's" : esc(PLAY.QUADS[v.quad]) + " quadrant"}</td></tr>`;
    }
    const cls = `${silent ? "silent" : ""}${half === "" ? " nohalf" : ""}${keep ? " keep" : ""}`.trim();
    /* the lower row of a pair is in the upper one */
    if(pr === 2) return "";
    const two = pr === 1 ? rows[k + 1] : null;
    const nmA = two ? esc(String(a.name).replace(/^(Port|Starboard|Stbd)\s+/i, "")) + " " + MID + " port and starboard, each" : esc(a.name);
    return `${head}<tr class="${cls}">
      <td class="bd"><span class="bg" style="--bd:${deepen(badge)}">${letter}</span></td>
      <td class="st${txt ? " txt" : ""}${cr && !keep && !silent && half !== "" ? " was" : ""}">${txt ? esc(a.strength) : (esq ? full : n)}${esq && alive !== 1 ? `<small>${TIMES}${alive}${a.nocombine ? " separate" : n != null ? " = " + full : ""}</small>` : ""}</td>
      <td class="hf${txt ? " txt" : ""}${cr && !keep && !silent && half !== "" ? " now" : ""}">${silent ? "" : half}</td>
      <td class="rg">${rangeHTML(R, a, k, "rp")}</td>
      <td class="ar">${two ? arcGlyph("left right").replace(/class="pick"/g, 'class="on"') : arcGlyph(a.arc)}</td>
      <td class="nm">${nmA}${silent ? `<small>${esc(a.silent)}</small>` : ""}</td></tr>`;
  }).join("");
  return `<table class="wt glance${cr ? " crippled" : ""}"><thead><tr><th></th><th class="st">Str</th><th class="hf">&frac12;${cr ? "<small>now</small>" : ""}</th><th class="rg">cm</th><th></th><th>Armament</th></tr></thead><tbody>${trs}</tbody></table>`;
}

