/* Play's help (packages/ui/help.js): the topics it shares with the builder,
   and the card explained part by part.

   In a game the card is the page, and it is the densest screen of the five
   tools. "What is on a card" makes every tap a question: the tapped part is
   ringed and the strip says what it is and what a tap on it would do. The
   game does not get the tap, so nothing can be marked by mistake.

   CARD_PARTS is the table: a selector, a name and one or two sentences, the
   most specific part first (a tap is given to the first part it or an
   ancestor matches). The words say what the page shows and does. They give
   no rule the page does not already give, and a page number only where the
   page prints the same one (tools/check_help.js checks both, and that no
   part of a card is left without an entry). */
import { appState } from "./state.js";
import { HELP_ICON, createHelp } from "../../../packages/ui/help.js";
import { HELP_PLACES, HELP_TOPICS } from "../../../packages/ui/help-topics.js";

const tip = el => el.getAttribute("title") || "";

export const CARD_PARTS = [
  /* ------------------------------------------------ the bar at the top --- */
  { id: "help", sel: "[data-help-open]", title: "Help", text: "This help. Done, or Close, and the page takes your taps again." },
  { id: "enemy-orders", sel: ".top [data-act=enemy]", title: "Enemy +1", text: "Light it while enemy ships are on special orders. The Leadership on every card then shows the +1 (p. 48)." },
  { id: "fleet-rerolls", sel: ".top [data-arg=rr]", title: "Fleet re-rolls", text: "The fleet commander's re-rolls that are left. A tap opens the count, to take one off or put one back." },
  { id: "attack-craft", sel: ".top [data-arg=ac]", title: "Attack craft", text: "The attack craft markers you have on the table, against the launch bays your fleet has left (p. 73). A tap opens the count." },
  { id: "builder", sel: ".top a.tool", title: "Builder", text: "Back to the fleet builder. The game stays on this device and opens again where it was." },
  { id: "compact", sel: ".top [data-act=view]", title: "Compact", text: "The same cards as short rows: the whole fleet's hits and criticals on one screen. Tap again for the full cards." },
  { id: "undo", sel: ".top [data-act=undo]", title: "Undo", text: "Takes back the last tap. Tap again for the one before it." },
  { id: "menu", sel: ".top [data-act=menu]", title: "Menu", text: "Victory points, rules text on the cards, what the page keeps track of, the set-up, a new game, and this help." },
  { id: "turn", sel: ".top h1", title: "Turn", text: "The turn of the game and the name of the fleet." },
  { id: "sides", sel: ".sides, .edge", title: "My fleet and the opponent's", text: "With a shared room code the opponent's cards are here to look at. Their cards take no taps." },
  /* --------------------------------------------- the bar at the bottom --- */
  { id: "fires", sel: ".firewarn", title: "Fires burning", text: "The ships with a fire aboard. In the End Phase tap each ship for the hit its fire costs (p. 67)." },
  { id: "jump", sel: ".jump", title: "Go to a ship", text: "One chip a ship, in the fleet's order. A tap brings that ship's card to the top of the screen." },
  { id: "end-phase", sel: ".endbtn", title: "End phase", text: "The End Phase in one place: damage control for the ships with criticals, and the fires. Grey while no ship has a critical." },
  { id: "new-turn", sel: ".turnbtn", title: "Turn button", text: "Starts the next turn. Every ship goes back to TO PLAY and the turn's number goes up." },
  { id: "score", sel: ".vpbtn", title: "Victory points", text: "What your fleet has given the enemy so far, and how many ships are still to play. A tap opens the score." },
  { id: "pager", sel: ".pager", title: "Pages", text: "On a wide screen the fleet is a grid: the arrows move a screenful at a time." },

  /* ----------------------------------------------------------- a card --- */
  { id: "table-open", sel: ".row .pop", title: "An open table", text: "A table opened from the card. Close help to use it." },
  { id: "squadron-tag", sel: ".row .tag.sq, .row .tag.grp", title: "Squadron", text: "The squadron's letter. The ships under one letter share one Leadership, one order and one TO PLAY marker." },
  { id: "commander-tag", sel: ".row .cmdl .tag", title: "Aboard", text: "CMD is a commander aboard this ship, RR the ship's own re-rolls." },
  { id: "type", sel: ".row .r1 > .tag", title: "Ship type", text: "BB battleship, GC grand cruiser, CR cruiser, ESC escorts, DEF a defence. The colour is the fleet's." },
  { id: "ships-left", sel: ".row .r1 > .cnt", title: "Ships left", text: "How many ships of this escort squadron are still in play." },
  { id: "name", sel: ".row .name", title: "Name and class", text: "The ship's name, its class and its points. A tap opens the full card: every weapon with its range and arc, the criticals table and the special rules." },
  { id: "blast", sel: ".row .blastb", title: "Blast marker", text: "Light it while a blast marker touches the ship's base. The Leadership on the card then shows the -1 (p. 48)." },
  { id: "own-ld", sel: ".row .ldt.own", title: "Own Leadership", text: "This ship's own Leadership. Its squadron tests on the value in the squadron's row above (p. 95)." },
  { id: "ld", sel: ".row .ldt", title: "Leadership", text: "The Leadership the ship tests on right now, with what changes it in small print. A tap opens it, to set or correct the value." },
  { id: "played", sel: ".row .played", title: "To play, moved, shot", text: "Your own marker of how far the ship is in this turn. Each tap goes one on: TO PLAY, MOVED, SHOT. A new turn puts it back." },
  { id: "actions", sel: ".row .actb", title: "Actions", text: "What a ship does now and then, each with its roll: board, ram, disengage." },
  { id: "quadrants", sel: ".row .quads", title: "Quadrants", text: "A star fort has four quadrants, each with its own hits. The lit one is whose weapons the card shows, and where the next hit or critical goes." },
  { id: "arc-heads", sel: ".row .amap .ah", title: "Port, prow, starboard", text: "The weapons as the ship is seen from above. A weapon stands under the side it fires to. One that is as wide as two or three columns fires to all of them." },
  { id: "weapon", sel: ".row .wx", title: "Weapon", text: "The coloured badge is the kind of weapon, the big number its firepower or strength as it is now, the framed number its range in cm. A struck number is the full value it is halved from.", detail: tip },
  { id: "ordnance-line", sel: ".row .aline", title: "Rear and ordnance", text: "Weapons that fire only to the rear, and ordnance that has no side.", detail: el => { const w = el.querySelector(".wx"); return w ? tip(w) : ""; } },
  { id: "arcs", sel: ".row .amap, .row .noarm", title: "Weapons by side", text: "Three columns, port, prow and starboard. Everything in a column fires to that side, so one column answers what can fire at a target there." },
  { id: "move", sel: ".row .spec .mv", title: "Speed and turns", text: "How far the ship moves in cm and how sharply it turns. A value that damage has changed is in the warning colour." },
  { id: "defence", sel: ".row .spec .df", title: "Shields, armour, turrets", text: "SH shields, ARM the armour the enemy rolls against, T turrets. For escorts also the hits each ship takes." },
  { id: "spec", sel: ".row .spec", title: "The ship's numbers", text: "Movement on the left, defences on the right, as they are now." },
  { id: "upgrades", sel: ".row .upl", title: "Bought and rolled", text: "What was bought for this ship in the builder, and what was rolled for it at the set-up." },
  { id: "commander", sel: ".row .cmdl", title: "Commander and re-rolls", text: "Who is aboard, with his Leadership, and whose re-rolls the boxes under this line are." },
  { id: "reroll-option", sel: ".row .rrx.open", title: "Open option", text: "A re-roll the fleet list offers and the fleet's points do not include. Tap it only if you paid for it." },
  { id: "reroll", sel: ".row .rrx", title: "Re-roll", text: "One box a re-roll. Tap it when the re-roll is used, and again to give it back." },
  { id: "rerolls", sel: ".row .rrb", title: "Re-rolls", text: "One box a re-roll, and how many are left." },
  { id: "rule-steps", sel: ".row .steps", title: "How it works", text: "This card is a rule of its own: its steps in the book's order." },
  { id: "hits-left", sel: ".row .hp .ro", title: "Hits left", text: "The hits the ship has left, of its full number. For escorts: the ships left, of the ships the squadron started with." },
  { id: "escort-box", sel: ".row .hits.mem b", title: "A ship of the squadron", text: "One box a ship. Tap it when that ship is destroyed, and again to bring it back." },
  { id: "crippled-box", sel: ".row .hits b.cr", title: "Hits, crippled from here", text: "A box of the hits track. Tap box 3 when the ship has taken three hits. The boxes in this colour are the hits at which the ship is crippled: the card then shows its crippled values." },
  { id: "hit-box", sel: ".row .hits b", title: "Hits track", text: "One box a hit. Tap the box of the hits taken so far: box 2 for two hits. A tap on the same box again takes that hit off." },
  { id: "hits", sel: ".row .hp", title: "Damage", text: "The hits left as a number, and the track to tap a hit on." },
  { id: "crippled", sel: ".row .chip.crip", title: "Crippled", text: "The ship is crippled. The weapons, speed, shields and turrets on the card are already its crippled ones." },
  { id: "fire", sel: ".row .chip.fire", title: "Fire", text: "A fire burning aboard. In the End Phase a tap adds the hit an unrepaired fire costs (p. 67)." },
  { id: "critical", sel: ".row .chip.crit", title: "Critical damage", text: "A critical hit in force. What it takes away is already off the card's values. Crit opens the table, to add one or take one off." },
  { id: "order-chip", sel: ".row .chip.ord, .row .chip.br", title: "Special order", text: "The order the ship is on this turn." },
  { id: "torpedoes", sel: ".row [data-act=torps]", title: "Torpedoes", text: "Loaded or fired. Tap when the ship fires its torpedoes, and again when it has reloaded." },
  { id: "bays", sel: ".row [data-act=craft]", title: "Attack craft", text: "Ready or launched. Tap when the bays launch, and again when they are reloaded." },
  { id: "repair", sel: ".row .repb, .row .reppick, .row .repnote", title: "Repair", text: "Damage control in the End Phase: the dice, and then a tap on what they repaired." },
  { id: "chip", sel: ".row .chip", title: "Status", text: "Something in force on this ship right now." },
  { id: "vp-step", sel: ".row .vpl button", title: "Victory points, one case", text: "What the enemy gets for this ship in that case. A tap shows the fleet's total if it came to that. It marks nothing." },
  { id: "vp", sel: ".row .vpl", title: "Victory points", text: "What the enemy gets for this ship as it stands, and what it would get if the ship were crippled, disengaged or destroyed." },
  { id: "catastrophic", sel: ".row [data-arg=hulk]", title: "Catastrophic", text: "For a ship at 0 hits. Opens the catastrophic damage table: roll, and tap what became of the ship." },
  { id: "hit", sel: ".row .hit", title: "Hit", text: "Adds one hit: the same as a tap on the next box of the hits track." },
  { id: "crit", sel: ".row .crit", title: "Crit", text: "Opens this ship's critical hits table. Tap a result there to put it on the ship, and the card's values follow." },
  { id: "brace", sel: ".row .brace", title: "Brace", text: "Brace for Impact, on or off. While it is on, the card shows the weapons halved (p. 47)." },
  { id: "order", sel: ".row .order", title: "Order", text: "The special orders this ship may take. Roll the command check with your own dice or let the page roll, then tap the order." },
  { id: "disengaged", sel: ".row .disband", title: "Disengaged", text: "The ship has left the table, and what the enemy gets for it." },
  { id: "wreck", sel: ".row .hulkl", title: "Out of action", text: "The ship is at 0 hits. Catastrophic opens the table for what becomes of it." },
  { id: "combined-fire", sel: ".row .wt", title: "Combined fire", text: "The squadron's ships firing together: what adds up, by side and range." },
  { id: "squadron-row", sel: ".row.grp-hd", title: "Squadron", text: "A squadron's own row. The ships under it share its Leadership, its order and its TO PLAY marker." },
  { id: "card", sel: "section.row", title: "Ship card", text: "One card a ship or an escort squadron. From the top: name and Leadership, the weapons by side, speed and defences, hits, victory points, and the buttons for a hit and a critical." },
];

export const HELP = createHelp({
  app: "play",
  places: HELP_PLACES,
  topics: HELP_TOPICS,
  where: () => (appState.P && appState.P.G && appState.G === appState.P.G ? "peer" : appState.V.sheet != null ? "sheet" : appState.V.screen),
  /* a live game: the card; before it, the way into one */
  home: s => (s === "roster" ? "explain" : s === "load" || s === "setup" ? "play-game" : null),
  explain: {
    title: "What is on a card",
    lead: "Tap any part of a card and read what it is",
    later: "In a game: Menu, then What is on a card",
    intro: "Tap any part of a ship's card, or a button in the bars above and below. This strip tells what it is. Nothing you tap now changes the game.",
    other: "That is not a part of a card. Tap a part of a ship's card, or a button in the bars above and below.",
    when: ["roster"],
    parts: CARD_PARTS,
    /* the entries of last resort: a control that reads as one of these has
       no entry of its own (the check fails on it) */
    fallback: ["card", "squadron-row"],
  },
  bars: { top: [".top"], bottom: [".bottom"] },
  /* help over the page: the page's own panels step aside for it (render is
     given at boot, so this module needs nothing of render.js) */
  onMode: m => { if(m && HELP.page) HELP.page(m); },
});

/* the "?" of a top bar, and the menu's row in a game (the game's bar has no
   room for a fifth tool at 360 px: its title is 116 px of 119) */
export const helpTool = () => `<button type="button" class="tool helpt" data-help-open="" title="Help: how to use this page" aria-pressed="${HELP.mode() ? "true" : "false"}">${HELP_ICON}<span>Help</span></button>`;
export const helpMenuRow = () => `<button type="button" class="btn sec helprow" data-help-open="list">Help<small>how to do things on this page, step by step</small></button><button type="button" class="btn sec helprow" data-help-open="explain">What is on a card<small>tap any part of a card and read what it is</small></button>`;
