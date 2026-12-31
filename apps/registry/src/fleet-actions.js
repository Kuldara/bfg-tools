/* What the player does to the fleet: add a ship, copy, move or remove one,
   give it a role. */
import { LISTS, SHIPS } from "../../../packages/ui/catalog.js";
import { esc, title } from "../../../packages/ui/format.js";
import { resolveUnit } from "./cards.js";
import { mixHulls, mixRule, mixStop, mixUnits } from "./mixed.js";
import { L, applyRequired, isUpgradeEnt, rowUnits } from "./model.js";
import { ensureUids, save } from "./save.js";
import { appState } from "./state.js";
import { fleetResolved } from "./validation.js";
import { render } from "./view.js";
import { SKW_MAX, activeWarlordIdx, clanzIn, clanzSkwadronSec, freeSqTag, setClan, warlordSkwadrons } from "./warlords.js";

/* Move a unit to another slot. Returns false when nothing moved. */
export function moveUnit(from, to){
  const n = appState.S.units.length;
  if(!(from >= 0 && from < n && to >= 0 && to < n) || from === to) return false;
  const u = appState.S.units.splice(from, 1)[0];
  appState.S.units.splice(to, 0, u);
  appState.JUST = { unit: u };                  /* the moved row is washed where it lands */
  save();
  return true;
}

/* Units whose Remove was pressed and that go when their moment of red is
   over (GOING_MS). Kept by the unit itself, so a render in between marks the
   rebuilt row again and a second tap on it is not a second removal. */
export const GOING = new WeakSet(), GOING_MS = 200;

/* Mixed squadron (prototype): one ship of row (si, ei) into the squadron
   being filled - the row's card with the letter grows by one, or a card of
   one is added with the letter. A full squadron ends the filling. */
export function mixAddOne(M, si, ei){
  const same = mixUnits(M.tag).find(x => x.s === si && x.e === ei);
  if(same) same.n = (same.n || 1) + 1;
  else {
    const before = appState.S.units.slice();
    addUnitFrom(appState.S.li, si, ei, null);
    const u = appState.S.units.find(x => before.indexOf(x) < 0);
    if(!u) return;
    u.n = 1; u.sq = M.tag;
  }
  const r = mixRule(M.si);
  if(r && mixHulls(M.tag) >= r.max) mixStop();
  appState.JUST = { unit: same || appState.S.units[appState.S.units.length - 1] };
  render();
}
/* Add a ship. li2 is the list it is bought FROM: the fleet's own list for a
   normal purchase, another list for a borrowed ship (Fleets pg. 14). Every
   lookup below reads that list, and the unit then carries its own list and
   role, so nothing afterwards has to know which catalogue was open.

   The golden driver builds the same object by switching the selected list
   first (test_golden.js buildFleet). The app must not do that: render()
   sweeps applyRequired over the whole fleet, so a moment with the wrong
   list selected rewrites every ship's required upgrades (backlog J103). */
export function addUnitFrom(li2, si, ei, role){
  const L2 = LISTS[li2] || L();
  const u = newUnit(li2, si, ei, role);
  if(!u) return;
  const en = L2.secs[si].ents[ei];
  ensureUids(appState.S.units);
  u.uid = "u" + (++appState.UID_N);
  /* Da Ork Clanz (J226): a skwadron goes to the Warlord new skwadrons go
     to, right after his other ships, with his clan; a kroozer that would be
     one skwadron too many for him joins his lone kroozer. A new Warlord is
     the one from then on. */
  let at = appState.S.units.length;
  const CZ = L2 === L() ? L().clanz : null;
  if(CZ && new RegExp(CZ.warlord, "i").test(en.l)) appState.ACTIVE_WL = u.uid;
  else if(CZ && clanzSkwadronSec(si)){
    const RF0 = fleetResolved(), wa = activeWarlordIdx(RF0);
    if(wa >= 0){
      u.cmd = appState.S.units[wa].uid;
      at = wa + 1;
      appState.S.units.forEach((x, i) => { if(RF0.command && RF0.command[i] === wa) at = Math.max(at, i + 1); });
      const W = (RF0.warlords || []).filter(x => x.unit === wa)[0];
      /* only the clan chosen for him: a clan bought on one skwadron is that
         skwadron's own choice */
      if(appState.S.units[wa].clan) setClan(u, appState.S.units[wa].clan);
      /* J232: a Rok joins his Rok skwadron the same way (1-4, Fleets p. 374) */
      const kk = clanzIn(si, CZ.big) ? "kroozer" : clanzIn(si, CZ.rok) ? "rok" : "";
      if(W && !W.hulk && kk){
        const others = (W.total || 0) - Math.min(W.tiddla || 0, W.rr);
        const g = others + 1 > W.rr ? warlordSkwadrons(RF0, wa).filter(x => x.kind === kk && x.hulls + 1 <= SKW_MAX[kk])[0] : null;
        if(g){ const tag = appState.S.units[g.units[0]].sq || freeSqTag(); g.units.forEach(j => { appState.S.units[j].sq = tag; }); u.sq = tag; }
      }
    }
  }
  appState.S.units.splice(at, 0, u);
  appState.JUST = Object.assign(appState.JUST || {}, { unit: u });
  render();
}
/* addUnitFrom's new unit, not yet in the fleet (the ship info popup shows a
   catalogue row as this). */
export function newUnit(li2, si, ei, role){
  const L2 = LISTS[li2] || L();
  const sec = L2.secs[si], en = sec && sec.ents[ei];
  if(!en || isUpgradeEnt(en)) return null;
  const sh = en.r ? SHIPS[String(en.r)] : null;
  const u = { s:si, e:ei, ref:en.r || null, n:1, opts:[], name:"" };
  /* Stamped BEFORE applyRequired: selOf(u) resolves through u.lst, so the
     required upgrades come from the list the ship was actually bought on. */
  if(L2 !== L()){
    u.lst = L2.nm;
    u.role = role === "ally" ? "ally" : "reserve";
  }
  /* An open price ("varies") starts from the profile's own price: the book
     leaves the list row open, but the ship's page gives a number. The player
     can type over it - that is what an open price is for. */
  if(en.p == null && sh && sh.bp != null) u.custom = sh.bp;
  /* A unit bought N to a card starts at its section's squadron minimum: an
     escort by its book type, a one-hit planetary defence by the profile flag
     sq (same test as isEscort). The defence section's own rule says one to
     six (Rulebook p. 100), so a platform starts at one and not at the
     escorts' two. */
  if(sh && (sh.sq || /escort/i.test(sh.ty))){
    /* Look for the squadron rule that governs THIS section, wherever the
       sentence itself was printed. */
    const sq = L2.secs.reduce((f, s2) => f || (s2.rules||[]).find(r =>
      r.kind === "squadron" && (r.sec || []).indexOf(si) >= 0), null);
    u.n = sq ? sq.min : 2;
  }
  applyRequired(u);
  return u;
}
export function addUnit(si, ei){ addUnitFrom(appState.S.li, si, ei, null); }

/* The Ordo is chosen where the Inquisitor Lord is bought (user 7.12.2026:
   "the Ordo chosen right at the purchase, a dropdown beside it"). Fleets
   p. 150: "The listed cost is added to that of the Inquisitor Lord, and its
   benefits apply to the ship they are embarked upon" - the Ordo is the
   Lord's, yet its row stands sections away from his, under a heading of its
   own. The select on the Lord's row is those same rows: picking an Ordo
   adds its row right after the Lord (and the Lord, when he is not in the
   fleet yet), another Ordo takes its place ("one Ordo", the list's own
   rule), and "no Ordo" takes it away. Nothing new is saved: the fleet holds
   the Lord's row and the Ordo's row as before, and the Ordo sections stay
   in the catalogue with their rules and the Xenos refit. */
export const isOrdoLord = en => !!en && en.k === "cmd" && /^inquisitor lord\b/i.test(en.l);
export function ordoRows(Lx){
  const out = [];
  (Lx.secs || []).forEach((sec, si) => {
    if(!/^ORDO \w+ INQUISITORS$/i.test(sec.t)) return;
    sec.ents.forEach((en, ei) => {
      if(en.k === "cmd" && /^ordo \w+ inquisitor lord/i.test(en.l))
        out.push({ si: si, ei: ei, p: en.p, name: en.l.replace(/\s+inquisitor lord.*$/i, "") });
    });
  });
  return out;
}
export function ordoSelHTML(si, ei){
  const rows = ordoRows(L());
  if(!rows.length) return "";
  const cur = rows.find(r => rowUnits(null, r.si, r.ei).length);
  return `<label class="ordo">Ordo <select class="ordosel" data-s="${si}" data-e="${ei}" title="The Inquisitor Lord's Ordo: its cost is added to his, and its benefits apply to the ship he is on (Fleets p. 150). One Ordo">
    <option value=""${cur ? "" : " selected"}>no Ordo</option>${rows.map(r =>
      `<option value="${r.si}.${r.ei}"${r === cur ? " selected" : ""}>${esc(title(r.name))} +${r.p}</option>`).join("")}</select></label>`;
}
export function setOrdo(si, ei, val){
  const U = appState.S.units, rows = ordoRows(L());
  for(let i = U.length - 1; i >= 0; i--)
    if(!U[i].lst && rows.some(r => r.si === U[i].s && r.ei === U[i].e)) U.splice(i, 1);
  const m = /^(\d+)\.(\d+)$/.exec(val || "");
  if(m && rows.some(r => r.si === +m[1] && r.ei === +m[2])){
    ensureUids(U);
    const put = (s, e, at) => {
      const u = newUnit(appState.S.li, s, e, null);
      if(!u) return null;
      u.uid = "u" + (++appState.UID_N);
      U.splice(at, 0, u);
      return u;
    };
    let lord = U.find(u => !u.lst && u.s === si && u.e === ei) || put(si, ei, U.length);
    const o = lord ? put(+m[1], +m[2], U.indexOf(lord) + 1) : null;
    if(o) appState.JUST = Object.assign(appState.JUST || {}, { unit: o });
  }
  render();
}

/* A copy of unit i right after it (user 8.11.2026). It carries what was
   bought: the ship count, options, upgrades, clan, an open price, the card
   note and its points adjustment, and a borrowed ship's list and role. It
   does not carry what belongs to the one ship or squadron: the names (name,
   members), the squadron letter (sq: the copy is a squadron of its own, so a
   mixed squadron or an Ork kroozer skwadron does not grow behind the
   player's back), and aboard. A commander or Warlord is never copied (no +
   on those rows), nor is the commander riding the copied ship. An Ork ship
   keeps its Warlord (cmd): it stands among his ships, right after the
   original, and the checks say if he cannot take it. No undo: Remove takes
   the copy away. */
export function duplicateUnit(i){
  const src = appState.S.units[i];
  if(!src) return null;
  const R = resolveUnit(src);
  /* a row bought by the piece (ordnance markers, mines) has its own count */
  if(!R || R.kind === "commander" || (R.kind !== "ship" && R.countable)) return null;
  ensureUids(appState.S.units);
  const u = JSON.parse(JSON.stringify(src));
  delete u.sq; delete u.aboard;
  u.name = ""; if(u.members) u.members = "";
  u.uid = "u" + (++appState.UID_N);
  appState.S.units.splice(i + 1, 0, u);
  appState.JUST = Object.assign(appState.JUST || {}, { unit: u });
  render();
  return u;
}

/* Reserve or ally is the player's call, and the engine reports either way
   (Fleets pg. 14 for reserves, pg. 16 for allies). Switching it must not
   disturb anything the ship already carries. */
export function setRole(u, role){
  if(!u.lst) return;
  u.role = role === "ally" ? "ally" : "reserve";
  render();
}
