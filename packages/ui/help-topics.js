/* The help topics of the Registry and Play (packages/ui/help.js shows them).

   A topic is a task, not an area of the screen, and its steps run across
   both pages: the same list is in both bundles, and each page marks the
   steps that are done on it. Every control a step quotes is here as
   { sel, label }: tools/check_help.js opens the built pages in Chrome, walks
   the topic by tapping each step's own control, and fails when a control is
   missing or its label is not the quoted one. A step whose control is
   renamed fails that check, so it is changed here in the same commit.

   Words: short sentences, the control's own label, what happens after the
   tap. No rules: the pages cite the books themselves. */

/* the names a step in another place goes by */
export const HELP_PLACES = { registry: "in the builder", play: "on the play page" };

export const TOPIC_PLAY_GAME = {
  id: "play-game",
  title: "Play a game",
  lead: "From the fleet you built to its cards on the table.",
  steps: [
    /* the builder's Play button says what it does (apps/registry/src/
       play-entry.js): with a game in progress it reads otherwise */
    { at: "registry", when: ["fleet"], later: "once the fleet has a ship",
      text: "Tap {0}. The play page opens at this fleet's set-up, saved or not. The fleet itself is not changed.",
      ctl: [{ sel: "#play", label: "Play this fleet" }],
      or: [
        { at: "registry", when: ["fleet-game"],
          text: "Tap {0}. The play page opens at this fleet's set-up. The game in progress is kept until you start the new one.",
          ctl: [{ sel: "#play", label: "New game with this fleet" }] },
        /* the same step for a player who starts on the play page */
        { at: "play", when: ["load"],
          text: "Tap the fleet you want to play. Its set-up opens. A game in progress is kept until the new one starts.",
          ctl: [{ sel: ".pickc .frow:not([disabled])", label: null }] },
      ] },
    { at: "play", when: ["setup"], later: "at the set-up",
      text: "Give each ship its Leadership: tap a value on its row, or tap {0} and the page rolls for the rest.",
      ctl: [{ sel: ".rollbar [data-act=rollld]:not([disabled])", label: "Roll Ld" }],
      until: ".setrow.need" },
    { at: "play", when: ["setup"], later: "at the set-up",
      text: "Tap {0}. It is grey until every ship has a Leadership. The line under it names the ships without one.",
      ctl: [{ sel: ".main [data-act=start]", label: "Start the game" }] },
    { at: "play", when: ["roster"], later: "once the game has started",
      text: "Each ship is a card. When it is hit, tap {0}, or the box of the hits it has taken. {1} opens its critical hits table.",
      ctl: [{ sel: ".row .r4 .hit", label: "Hit" }, { sel: ".row .r4 .crit", label: "Crit" }] },
    { at: "play", when: ["roster"], later: "once the game has started",
      text: "To read what each part of a card is, tap {0} ...",
      ctl: [{ sel: ".top .tool[data-act=menu]", label: "Menu" }],
      until: "#app:not(:has(.menu))" },
    { at: "play", when: ["roster"], later: "once the game has started",
      text: "... and then {0}. Now a tap on any part of a card tells what it is, and changes nothing.",
      ctl: [{ sel: ".menu [data-help-open=explain]", label: "What is on a card" }] },
  ],
};

export const HELP_TOPICS = [TOPIC_PLAY_GAME];
