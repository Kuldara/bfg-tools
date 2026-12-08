import { $ } from "./boot.js";
import { appState } from "./state.js";
import { esc } from "../../../packages/ui/format.js";
import { KEY_PLAY, PLAY_MARK, gameLine, gameLive, gameSummary } from "../../../packages/ui/play-game.js";

/* --------------------------------------------- the way into Play ---- */
/* (the owner, 8.12.2026: the way between Play and the Registry was "the
   largest inconsistency and a leftover of Play's prototype days - it is
   confusing that you click and a game is in progress, and it goes to the one
   in progress"; and "Play's things should have a colour and a mark of their
   own, so that they stand apart in the Fleet Registry".)

   Every control says what it does, and Play does that (apps/play/src/boot.js
   reads the request from the address):

     Play this fleet          #new          the open fleet's set-up
     a saved fleet's Play     #new=s:<id>   that saved fleet's set-up
     the game row's Resume    #resume       the game in progress
     Play, no fleet open      #pick         Play's list of fleets

   A game in progress is replaced only by the Start of a new set-up, in Play,
   so none of these asks a question. The game's record is Play's: this page
   reads its summary and never writes it. The one-file builder has no Play
   beside it and none of these controls (build.js takes them out). */
const PLAY_PAGE = "play/Gothic%20Fleet%20Play.html";
export const hasPlay = () => !!$("#play");
export const playHref = ask => PLAY_PAGE + (ask ? "#" + ask : "");

/* What the controls say: the game's summary (play-game.js gameSummary, or
   null) and whether a fleet is open -> the button and the game row. */
export function playEntry(summary, hasFleet, now){
  const live = gameLive(summary);
  return {
    href: playHref(hasFleet ? "new" : "pick"),
    label: !hasFleet ? "Play" : live ? "New game with this fleet" : "Play this fleet",
    title: !hasFleet ? "Play a game: pick one of your fleets on the play page"
      : "Play a game with this fleet, saved or not: its set-up opens (Leadership and squadrons), then its cards for the table - hits, criticals, orders, current weapon values" +
        (live ? ". The game in progress (" + summary.name + ") is kept until you start the new one" : ""),
    bar: live ? { href: playHref("resume"), name: summary.name, line: gameLine(summary, now) } : null,
  };
}
function readGame(){
  let raw = null;
  try{ raw = localStorage.getItem(KEY_PLAY); }catch(e){}
  return gameSummary(raw);
}
/* Drawn with every render, and when the game changes behind the page (Play
   in another tab, or this tab coming back from it). Nothing is written when
   nothing changed, so a tap elsewhere does not rebuild these. */
let LAST = "";
export function renderPlayEntry(){
  const a = $("#play"), bar = $("#playbar");
  if(!a) return;
  const e = playEntry(readGame(), appState.S.units.length > 0);
  const key = JSON.stringify(e);
  if(key === LAST) return;
  LAST = key;
  a.href = e.href;
  a.title = e.title;
  a.innerHTML = PLAY_MARK + "<span>" + esc(e.label) + "</span>";
  if(!bar) return;
  bar.hidden = !e.bar;
  if(e.bar){
    bar.href = e.bar.href;
    bar.title = "Resume the game in progress: " + e.bar.name;
    bar.innerHTML = PLAY_MARK + `<span class="pb-t"><b>Game in progress</b><i>${esc(e.bar.name)} &middot; ${esc(e.bar.line)}</i></span><span class="pb-go">Resume</span>`;
  }
}
/* A saved fleet's own Play (saved-list.js draws the button). */
export function playSaved(id){
  location.href = playHref("new=s:" + encodeURIComponent(id));
}
if(typeof window !== "undefined" && window.addEventListener){
  window.addEventListener("storage", ev => { if(ev.key === KEY_PLAY || ev.key === null) renderPlayEntry(); });
  /* back from Play in the same tab: the page may come out of the browser's
     own cache as it was left */
  window.addEventListener("pageshow", renderPlayEntry);
  if(typeof document !== "undefined" && document.addEventListener)
    document.addEventListener("visibilitychange", () => { if(!document.hidden) renderPlayEntry(); });
}
