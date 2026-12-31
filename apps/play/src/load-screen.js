/* The first screen: the fleets that can be played, and the game to go on with. */
import { esc } from "../../../packages/ui/format.js";
import { PLAY_MARK, whenText } from "../../../packages/ui/play-game.js";
import { fleetFactsNow, fleetPoints, parseDoc, resolveFleet } from "./fleet-document.js";
import { builderTool, gameName, loadPlay, loadSetup } from "./game-state.js";
import { helpTool } from "./help.js";
import { MID } from "./helpers.js";
import { peerLoadCard } from "./peer.js";
import { builderFleets, saveOfWorking, savedFleets } from "./share.js";
import { appState } from "./state.js";
import { PLAY_VERSION, builderRaw } from "./storage.js";

/* The fleets the page can play, one row a fleet (8.12.2026; the owner: the
   fleet "has to be chosen in the fleet manager and again at Play's start").
   The builder's Saved fleets, and beside them only what the builder holds
   that no save stands for: a fleet being edited that is not saved, or has
   changed since. A saved fleet open in the builder unchanged is its save's
   row. key: "s:<save id>" or "b:<k>" (the builder's k-th fleet). First what
   just came by a link or a file, then the fleet open in the builder. */
export function playable(){
  const fresh = Array.isArray(appState.V.linkNew) ? appState.V.linkNew : [];
  const out = [];
  let openId = null;
  builderFleets().forEach((f, k) => {
    const sv = saveOfWorking(f);
    if(sv && sv.same){ if(f.open) openId = sv.save.id; return; }
    out.push({ key: "b:" + k, group: "b", f: f, name: sv ? sv.save.name : "", open: !!f.open, fresh: false,
               tag: (f.open ? "open in the builder" : "in the builder") + (sv ? ", changed since it was saved" : ", not saved"), res: resolveFleet(f) });
  });
  savedFleets().forEach(f => out.push({ key: "s:" + f.id, group: "s", f: f, name: f.name || "", open: f.id === openId, fresh: fresh.indexOf(f.id) >= 0,
                                        tag: f.id === openId ? "open in the builder" : "", res: resolveFleet(f) }));
  const rank = x => x.fresh ? 0 : x.open ? 1 : x.group === "b" ? 2 : 3;
  return out.map((x, k) => [x, k]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(a => a[0]);
}
/* The first screen (8.12.2026): what is in progress with its way back, then
   the fleets - a tap on one is its set-up. No select and no second Start;
   nothing here ends a game: a set-up replaces it only at its own Start. */
export function renderLoad(){
  const raw = builderRaw();
  const g = loadPlay(), su = loadSetup();
  const live = !!(g && !g.ended);
  let cards = "";
  if(g){
    const res = resolveFleet(g.doc);
    const when = g.ended ? "ended " + whenText(g.ended) : g.t0 ? "started " + whenText(g.t0) : "";
    cards += `<div class="card gamec${live ? "" : " past"}"><h2>${PLAY_MARK}${live ? "Game in progress" : "Last game"}</h2>
      <p><b>${esc(gameName(g))}</b> ${MID} turn ${g.fleet.turn}${when ? " " + MID + " " + when : ""}${res.error ? "" : " " + MID + " " + fleetPoints(res.units) + " pts"}</p>
      ${res.error ? `<p class="note bad">${esc(res.error)}</p>` : res.units.length !== g.st.length ? `<p class="note bad">The roster no longer resolves to the saved units (${res.units.length} of ${g.st.length}${res.lost.length ? ", " + res.lost.length + " could not be matched" : ""}). Start a new game.</p>` : `<button class="btn${live ? "" : " sec"}" data-act="resume">${live ? "Resume game" : "Open it again"}</button>`}
    </div>`;
  }
  const bad = raw ? parseDoc(raw).error : "";
  if(bad) cards += `<div class="card"><h2>Fleet in this browser</h2><p class="note bad">${esc(bad)}</p></div>`;
  const all = playable();
  const begun = x => !!su && !x.res.error && su.fp === x.res.fp && String(su.name || "") === x.name;
  const row = x => {
    const f = x.f, err = x.res.error;
    const tags = [x.fresh ? "new" : "", x.tag, begun(x) ? "set-up begun" : ""].filter(Boolean);
    const sub = err ? esc(err) : `${x.name ? esc(f.ln) + " " + MID + " " : ""}${fleetPoints(x.res.units)} pts ${MID} ${x.res.units.length} units${x.res.lost.length ? " " + MID + " " + x.res.lost.length + " could not be matched" : ""}`;
    return `<button class="frow${x.fresh ? " fresh" : ""}" data-act="playrow" data-arg="${esc(x.key)}"${err ? " disabled" : ""}><span class="fw"><b>${esc(x.name || f.ln || "")}</b><small>${sub}</small>${tags.length ? `<i>${esc(tags.join(" · "))}</i>` : ""}</span><em aria-hidden="true">&#8250;</em></button>`;
  };
  if(appState.V.loadErr) cards += `<p class="note bad">${esc(appState.V.loadErr)}</p>`;
  if(all.length){
    cards += `<div class="card pickc"><h2>${live ? "New game" : "Play a fleet"}</h2>
      <p class="foot">Tap a fleet for its set-up: Leadership and squadrons, then the cards.${live ? " The game in progress is kept until the new one starts." : ""}</p>
      <div class="frows">${all.filter(begun).concat(all.filter(x => !begun(x))).map(row).join("")}</div>
    </div>`;
  }else if(!g && !bad){
    cards += `<div class="card"><h2>No fleet on this device</h2><p>Three ways to bring one: open this page from the builder (its Play button) and its fleets are here by themselves; on the other device tap <b>Send</b> in the builder's Saved fleets and type its code under Receive below; or open a fleet file.</p></div>`;
  }
  cards += peerLoadCard();
  /* fleets from another device, apart from starting a game */
  cards += `<div class="card"><h2>Bring a fleet from another device</h2>
    <button class="btn sec" data-act="receive">Receive<small>type the code another device shows</small></button>
    <label class="btn sec">Open a fleet file<input type="file" id="fleetfile" accept=".json,application/json,text/plain" style="display:none"></label></div>`;
  return `<div role="banner" class="top"><h1 style="flex:1 1 auto">${PLAY_MARK}Gothic Fleet Play</h1><div class="tools">${builderTool()}${helpTool()}</div></div>
    <div role="main" class="main">${cards}
    <p class="foot" style="padding:0 6px">Record, do not adjudicate: the page keeps what happened to each ship and shows what the rulebook makes of it. It never changes the fleet you built. ${MID} ${PLAY_VERSION}</p></div>`;
}
export function factsCard(){
  const fs = fleetFactsNow();
  return fs.length ? `<div class="card"><h2>Fleet facts</h2>${fs.map(f =>
    `<div class="setrow"><div class="who"><b>${esc(f.t)}</b><small>${esc(f.s)}</small></div><span class="pill on"><b>${esc(f.v)}</b></span></div>`).join("")}</div>` : "";
}
