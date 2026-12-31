/* Help on the page (packages/ui/help.js): the "?" of the top bar opens the
   topics, and "Show me" rings a step's control.

   Every control a step quotes is { sel, label }; tools/check_help.js walks
   the topics in Chrome and fails when a control is gone or says something
   else. Rename a control and its step in the same commit.

   The page's state is its route: "list" on the front page, the tab's name
   in a scenario ("setup", "subplots", "play", "result"). */
import { createHelp } from "../../../packages/ui/help.js";
import { route } from "./views.js";

const S = "scenarios";
const LIST = { at: S, when: ["list"], later: "on the front page" };
const IN = { at: S, when: ["setup", "subplots", "play", "result"], later: "in a scenario" };
const step = (base, text, ctl, more) => Object.assign({}, base, { text: text, ctl: ctl }, more || {});

export const HELP_TOPICS = [
  { id: "find",
    title: "Find a scenario",
    lead: "By its source, by a word, or by what fits your table.",
    steps: [
      step(LIST, "The row of buttons picks the source. {0} is the rulebook's own ten.", [{ sel: ".catseg [data-v=core]", label: "Core 10" }]),
      step(LIST, "Type a name, a fleet or an author into the search box.", [{ sel: ".searchrow [data-a=lq]", label: null }]),
      step(LIST, "{0} narrows the list: by rules, players, size, and what fits your table.", [{ sel: ".searchrow [data-a=lfo]", label: "Filters" }]),
      step(LIST, "{0}: every scenario's map is drawn on the table you give here.", [{ sel: ".tbldet > summary", label: "Your table", starts: true }]),
      step(LIST, "On a card, the dot marks a scenario as in progress or played, and the star bookmarks it.", [{ sel: ".scard .recc", label: null }]),
      step(LIST, "Tap a card to open its scenario.", [{ sel: ".scard a.cardlink", label: null }]),
    ] },
  { id: "play",
    title: "Play a scenario",
    lead: "The set-up, the turns and the result, each on its own tab.",
    steps: [
      step(IN, "{0} has what to bring and the set-up, step by step. Tap a step when it is done.", [{ sel: ".tabs-in a[href$='/setup']", label: "Set-up" }]),
      step(IN, "{0} is for the game itself: the turn you are on, and what to remember in it.", [{ sel: ".tabs-in a[href$='/play']", label: "Play" }]),
      step(IN, "{0} tells when the game ends and who has won.", [{ sel: ".tabs-in a[href$='/result']", label: "Result" }]),
      step(IN, "{0} empties this scenario's ticks and counters for a new game.", [{ sel: "#top [data-a=reset]", label: "Clear progress" }]),
      step(IN, "{0} goes back to the list. Your progress stays in this browser.", [{ sel: "#top a.back", label: "‹ Scenarios" }]),
    ] },
];

export const HELP = createHelp({
  app: S,
  topics: HELP_TOPICS,
  where: () => (route && route.view === "sc" ? route.tab : (route && route.view) || "list"),
  home: () => null,
  bars: { top: ["#top"] },
});
