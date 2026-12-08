/* The help topics of the Registry and Play (packages/ui/help.js shows them).

   A topic is a task, not an area of the screen, and its steps may run across
   both pages: the same list is in both bundles, and each page shows the
   topics that have a step on it. Every control a step quotes is here as
   { sel, label }: tools/check_help.js opens the built pages in Chrome, walks
   each topic by its own controls, and fails when a control is missing or its
   label is not the quoted one. A step whose control is renamed fails that
   check, so it is changed here in the same commit.

   Words: short sentences, the control's own label, what happens after the
   tap. No rules: the pages cite the books themselves. Six steps at most: a
   topic's panel fits a phone screen without scrolling (the check looks). */

/* the names a step in another place goes by */
export const HELP_PLACES = { registry: "in the builder", play: "on the play page" };

const R = "registry", P = "play";
/* Play: a step of a game under way */
const G = { at: P, when: ["roster"], later: "once the game has started" };
const MENU = { sel: ".top .tool[data-act=menu]", label: "Menu" };
/* over when the menu itself is open (the End Phase and the score are panels of the same class) */
const MENU_SHUT = "#app:not(:has(.menu[data-act=menu]))";

/* ------------------------------------------------------- the Registry --- */
export const TOPIC_BUILD = {
  id: "build-fleet",
  title: "Build a fleet",
  lead: "Pick a list, add its ships, take their options.",
  steps: [
    { at: R, text: "Pick your list under {1}. Only that list's ships are offered, at its prices.",
      ctl: [{ sel: "#listsel", label: null }, { sel: "label[for=listsel]", label: "Fleet list" }] },
    { at: R, text: "Set the size of the game under {1}.",
      ctl: [{ sel: "#limit", label: null }, { sel: "label[for=limit]", label: "Points limit" }] },
    { at: R, text: "Tap {0} on a ship's row to add one. {1} takes one off.",
      ctl: [{ sel: "#catalogue .pick .add", label: "+" }, { sel: "#catalogue .pick .sub", label: "−" }] },
    { at: R, text: "The {0} beside a class shows its printed card.",
      ctl: [{ sel: "#catalogue .ibtn", label: "i" }] },
    { at: R, text: "Your ships are under Your fleet. On an option or upgrade, {0} counts it in the points, {1} prints it as an empty box and {2} leaves it off the card.",
      ctl: [{ sel: "#fleet .tri [data-v=take]", label: "Take" }, { sel: "#fleet .tri [data-v=opt]", label: "Option" }, { sel: "#fleet .tri [data-v=off]", label: "Hide" }] },
    { at: R, text: "The points are counted at the top, against the limit.",
      ctl: [{ sel: "#tally", label: null }] },
  ],
};

export const TOPIC_LEGAL = {
  id: "legality",
  title: "Check the fleet is legal",
  lead: "What the builder checks, and what it leaves to you.",
  steps: [
    { at: R, text: "The count beside Legality is the number of rules the fleet breaks.",
      ctl: [{ sel: "#chkmeta", label: null }] },
    { at: R, text: "A red row is one broken rule: the book's sentence, and what your fleet has instead.",
      ctl: [{ sel: "#checks .chk.bad", label: null }] },
    { at: R, text: "The line under them opens the rules the fleet passes, and the fleet's facts.",
      ctl: [{ sel: "#chkfoldsum", label: null }] },
    { at: R, text: "No red means that no rule the builder checks is broken. It cannot check everything: {0} in the catalogue has the list's own rules, which are yours to read.",
      ctl: [{ sel: "#catalogue .sec > summary", label: "Fleet rules" }] },
  ],
};

export const TOPIC_SAVE = {
  id: "save",
  title: "Save and open fleets",
  lead: "Fleets are kept in this browser. Nothing leaves it unless you send it.",
  steps: [
    { at: R, text: "Tap {0}.",
      ctl: [{ sel: "#savenow > summary", label: "Save" }], until: "#savenow:not([open])" },
    { at: R, text: "Give the fleet a name and tap {0}. It goes into Saved fleets.",
      ctl: [{ sel: "#savebody [data-saveopen='']", label: "Save" }] },
    { at: R, text: "{0} lists the fleets you saved, and the one being edited on each list.",
      ctl: [{ sel: "#saves > summary", label: "Saved fleets" }], until: "#saves:not([open])" },
    { at: R, text: "On a fleet's row, {0} brings it back as it was saved.",
      ctl: [{ sel: "#savesbody [data-libopen]", label: ["Open", "Reopen"] }] },
  ],
};

export const TOPIC_PRINT = {
  id: "print",
  title: "Print the cards",
  lead: "One card for each ship or squadron, at the size you choose.",
  steps: [
    { at: R, text: "The button beside {1} is the sheet: the paper and the card's size. Tap it.",
      ctl: [{ sel: "#printset > summary", label: null }, { sel: "#printcards", label: "Print cards" }], until: "#printset:not([open])" },
    { at: R, text: "Pick the paper in your printer.",
      ctl: [{ sel: "#ppaper", label: null }] },
    { at: R, text: "{0} or {1} makes the card the largest that fits. 100 % is the card as designed.",
      ctl: [{ sel: "#printbody [data-fit='2']", label: "2 per sheet" }, { sel: "#printbody [data-fit='1']", label: "1 per sheet" }] },
    { at: R, text: "{0} is the fleet as a list on paper. {1} is the same sheet as a file you can edit.",
      ctl: [{ sel: "#printroster", label: "Print roster" }, { sel: "#editcards", label: "Download for editing" }] },
    { at: R, text: "Tap {0} and print at actual size, without \"fit to page\": the size is already in the sheet.",
      ctl: [{ sel: "#printcards", label: "Print cards" }] },
  ],
};

export const TOPIC_SEND = {
  id: "send",
  title: "Send a fleet to another device",
  lead: "To your phone or to a friend, with a code of four letters.",
  steps: [
    { at: R, text: "Save the fleet first. Then tap {0}.",
      ctl: [{ sel: "#saves > summary", label: "Saved fleets" }], until: "#saves:not([open])" },
    { at: R, text: "Tap the fleet's row: its buttons come out.",
      ctl: [{ sel: "#savesbody .sf-row", label: null }], until: "#savesbody .sf-list:not(:has(.sf-row.sel))" },
    { at: R, text: "Tap {0}. The page shows four letters.",
      ctl: [{ sel: "#savesbody .sf-row.sel [data-send]", label: "Send" }] },
    { at: R, text: "On the other device open this page, tap Saved fleets and {0}, and type the letters.",
      ctl: [{ sel: "#savesbody [data-receive]", label: "Receive" }] },
    { at: R, text: "Without a network, {0} gives the open fleet as text or a file, and {1} reads a file in.",
      ctl: [{ sel: "#savesbody [data-xfer]", label: "Text and file" }, { sel: "#savesbody [data-import]", label: "Import file" }] },
  ],
};

/* ------------------------------------------------- from one to the other --- */
export const TOPIC_PLAY_GAME = {
  id: "play-game",
  title: "Play a game",
  lead: "From the fleet you built to its cards on the table.",
  steps: [
    /* the builder's Play button says what it does (apps/registry/src/
       play-entry.js): with a game in progress it reads otherwise */
    { at: R, when: ["fleet"], later: "once the fleet has a ship",
      text: "Tap {0}. The play page opens at this fleet's set-up, saved or not. The fleet itself is not changed.",
      ctl: [{ sel: "#play", label: "Play this fleet" }],
      or: [
        { at: R, when: ["fleet-game"],
          text: "Tap {0}. The play page opens at this fleet's set-up. The game in progress is kept until you start the new one.",
          ctl: [{ sel: "#play", label: "New game with this fleet" }] },
        /* the same step for a player who starts on the play page */
        { at: P, when: ["load"],
          text: "Tap the fleet you want to play. Its set-up opens. A game in progress is kept until the new one starts.",
          ctl: [{ sel: ".pickc .frow:not([disabled])", label: null }] },
      ] },
    { at: P, when: ["setup"], later: "at the set-up",
      text: "Give each ship its Leadership: tap a value on its row, or tap {0} and the page rolls for the rest.",
      ctl: [{ sel: ".rollbar [data-act=rollld]:not([disabled])", label: "Roll Ld" }],
      until: ".setrow.need" },
    { at: P, when: ["setup"], later: "at the set-up",
      text: "Tap {0}. It is grey until every ship has a Leadership. The line under it names the ships without one.",
      ctl: [{ sel: ".main [data-act=start]", label: "Start the game" }] },
    Object.assign({}, G, {
      text: "Each ship is a card. When it is hit, tap {0}, or the box of the hits it has taken. {1} opens its critical hits table.",
      ctl: [{ sel: ".row .r4 .hit", label: "Hit" }, { sel: ".row .r4 .crit", label: "Crit" }] }),
    Object.assign({}, G, {
      text: "To read what each part of a card is, tap {0} ...",
      ctl: [MENU], until: MENU_SHUT }),
    Object.assign({}, G, {
      text: "... and then {0}. Now a tap on any part of a card tells what it is, and changes nothing.",
      ctl: [{ sel: ".menu [data-help-open=explain]", label: "What is on a card" }] }),
  ],
};

/* ----------------------------------------------------------- Play --- */
export const TOPIC_TURN = {
  id: "end-turn",
  title: "End the turn",
  lead: "Critical hits, repairs in the End Phase, and the next turn.",
  steps: [
    Object.assign({}, G, {
      text: "When a ship takes a critical hit, tap {0} on its card and then the result you rolled.",
      ctl: [{ sel: ".row .r4 .crit", label: "Crit" }] }),
    Object.assign({}, G, {
      text: "At the end of the turn tap {0}. It is grey while no ship has anything to repair.",
      ctl: [{ sel: ".bottom .endbtn", label: "End phase" }], until: "#app:not(:has(.endp))" }),
    Object.assign({}, G, {
      text: "Roll the dice a row shows and tap what was repaired. Or let the page roll: {1}.",
      ctl: [{ sel: ".endp .repopt.rec", label: null }, { sel: ".endp .repopt.rec b", label: "Full repair", starts: true }] }),
    Object.assign({}, G, {
      text: "{0} closes the End Phase.",
      ctl: [{ sel: ".endp .btn.sec[data-act=endph]", label: "Done" }] }),
    Object.assign({}, G, {
      text: "The button beside it, {0}, moves the game to the next turn.",
      ctl: [{ sel: ".bottom .turnbtn", label: ["New turn", "End turn", "Start turn"], starts: true }] }),
    Object.assign({}, G, {
      text: "{0} takes back the last tap.",
      ctl: [{ sel: ".top .tool[data-act=undo]", label: "Undo" }] }),
  ],
};

export const TOPIC_TRACK = {
  id: "track",
  title: "Track more on the cards",
  lead: "Orders, Blast Markers, ordnance and counters: each is yours to switch on.",
  steps: [
    Object.assign({}, G, { text: "Tap {0}.", ctl: [MENU], until: MENU_SHUT }),
    Object.assign({}, G, {
      text: "{0} switches every tracker on or off at once.",
      ctl: [{ sel: ".menu [data-act=track][data-arg=all]", label: "Track the table's tokens" }] }),
    Object.assign({}, G, {
      text: "{0} lists them one by one, each with what it adds to the cards.",
      ctl: [{ sel: ".menu details[data-keep=track] > summary", label: "Choose what to track" }] }),
    Object.assign({}, G, {
      text: "{0} writes each special rule out on the cards.",
      ctl: [{ sel: ".menu [data-act=info]", label: "Rules text on the cards" }] }),
  ],
};

export const TOPIC_OPPONENT = {
  id: "opponent",
  title: "See the opponent's fleet",
  lead: "Both players' ships and their damage on both phones, live.",
  steps: [
    Object.assign({}, G, { text: "Tap {0}.", ctl: [MENU], until: MENU_SHUT }),
    Object.assign({}, G, {
      text: "Tap {0}.",
      ctl: [{ sel: ".menu .btn[data-act=peerpanel]", label: "Opponent's fleet" }] }),
    Object.assign({}, G, {
      text: "{0} gives four letters. Read them to the other player.",
      ctl: [{ sel: ".menu [data-act=peercreate]", label: "Create a room" }] }),
    Object.assign({}, G, {
      text: "The other player opens the same panel, types the letters and taps {0}. Nothing changes in either game.",
      ctl: [{ sel: ".menu [data-act=peerjoin]", label: "Join" }] }),
  ],
};

export const TOPIC_SCORE = {
  id: "score",
  title: "Count victory points",
  lead: "What the enemy has scored from your fleet, and what-ifs.",
  steps: [
    Object.assign({}, G, {
      text: "The button at the lower right shows what the enemy has scored from your fleet. Tap it.",
      ctl: [{ sel: ".bottom .vpbtn", label: null }], until: "#app:not(:has(.vpbox))" }),
    Object.assign({}, G, {
      text: "Tick a what-if to see what it would cost you. Nothing here changes the game.",
      ctl: [{ sel: ".vpbox .vpq", label: null }] }),
    Object.assign({}, G, {
      text: "Close the panel. When the game is over, tap {0} ...",
      ctl: [MENU], until: MENU_SHUT }),
    Object.assign({}, G, {
      text: "... and then {0}. It stays as the last game: nothing is erased.",
      ctl: [{ sel: ".menu [data-act=endgame]", label: "End this game" }] }),
  ],
};

export const HELP_TOPICS = [TOPIC_BUILD, TOPIC_LEGAL, TOPIC_SAVE, TOPIC_PRINT, TOPIC_SEND, TOPIC_PLAY_GAME, TOPIC_TURN, TOPIC_TRACK, TOPIC_OPPONENT, TOPIC_SCORE];
