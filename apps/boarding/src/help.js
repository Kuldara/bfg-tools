/* Help on the page (packages/ui/help.js): the "?" of the top bar opens the
   topics, and "Show me" rings a step's control on the board.

   Every control a step quotes is { sel, label }; tools/check_help.js walks
   the topics in Chrome and fails when a control is gone or says something
   else. Rename a control and its step in the same commit.

   The rules reference used to be the "?" itself. The bar has no room for a
   second button on a phone (less still inside Gothic Fleet Play, which adds
   its own Back), so the reference is a row of the help list. */
import { createHelp } from "../../../packages/ui/help.js";
import { showRef } from "./reference.js";

const B = "boarding";

export const HELP_TOPICS = [
  { id: "resolve",
    title: "Resolve a boarding action",
    lead: "Both ships, what is true of them now, and one tap.",
    steps: [
      /* picking the fleet opens its ships at once; with the fleet set, the
         same step rings the empty ship */
      { at: B, text: "Under Boarder tap {0}. Pick the fleet, and then the ship that boards.",
        ctl: [{ sel: "#sideAtt .fleetBtn:not(.set), #sideAtt .shipName.empty", label: ["Choose fleet", "+ Choose a ship"], starts: true }] },
      { at: B, text: "Do the same under Defender.",
        ctl: [{ sel: "#sideDef .fleetBtn:not(.set), #sideDef .shipName.empty", label: ["Choose fleet", "+ Choose a ship"], starts: true }] },
      { at: B, text: "Set what is true now: the hits each ship has left, {0} and {1}.",
        ctl: [{ sel: "#sideAtt .tg[data-t=blast]", label: "In Blast Markers" }, { sel: "#sideAtt .tg[data-t=orders]", label: "On special orders" }] },
      { at: B, text: "Tap {0}. With your own dice, tap the numbers you rolled first.",
        ctl: [{ sel: "#act .bigBtn[data-a=roll]", label: "Resolve" }], until: "body:not(:has(#resultSheet:not([hidden])))" },
      { at: B, text: "The result is worked out to the end. {1} takes the damage off both ships, {2} leaves them as they were.",
        ctl: [{ sel: "#resultSheet .actRow", label: null }, { sel: "#resultSheet [data-r=apply]", label: "Apply damage" }, { sel: "#resultSheet [data-r=close]", label: "Close" }] },
    ] },
  { id: "change",
    title: "Change the action",
    lead: "Crews and marks, more ships, the other way round, a clean start.",
    steps: [
      { at: B, text: "{0} under a ship opens what changes its boarding: marks, crews and characters.",
        ctl: [{ sel: "#sideAtt .up.add", label: "+ marks", starts: true }] },
      { at: B, text: "The {0} after the two switches adds another ship to the same side.",
        ctl: [{ sel: "#sideAtt .tg.add", label: "+" }] },
      { at: B, text: "The two numbers under a side are its boarding value and its roll modifiers. Tap one to see how it is counted.",
        ctl: [{ sel: "#sideAtt .valBtn", label: null }] },
      { at: B, text: "The arrows at the top swap boarder and defender.",
        ctl: [{ sel: "#swapBtn", label: null }] },
      { at: B, text: "{0} empties both sides.",
        ctl: [{ sel: "#resetAllBtn", label: "↺ ALL" }] },
      { at: B, text: "The button at the top right says who rolls the dice: the app, or you. Tap it to change.",
        ctl: [{ sel: "#modeBtn", label: null }] },
    ] },
];

const up = id => { const e = typeof document !== "undefined" && document.getElementById ? document.getElementById(id) : null; return !!e && !e.hidden; };

export const HELP = createHelp({
  app: B,
  topics: HELP_TOPICS,
  where: () => (up("diceSheet") ? "start" : up("resultSheet") ? "result" : up("sheet") ? "sheet" : "board"),
  home: () => null,
  more: [{ title: "Rules reference", lead: "The boarding rules the page applies: the order, the results, the critical hits.", run: () => showRef() }],
  bars: { top: ["#top"], bottom: ["#act"] },
});
