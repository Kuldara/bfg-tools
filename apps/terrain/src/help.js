/* Help on the page (packages/ui/help.js): the "?" beside the title opens the
   topic, and "Show me" rings a step's control.

   Every control a step quotes is { sel, label }; tools/check_help.js walks
   the topic in Chrome and fails when a control is gone or says something
   else. Rename a control and its step in the same commit.

   The small "?" beside a rolled piece is the page's own and stays what it
   was: the rules of that piece in play. This one explains the page. */
import { createHelp } from "../../../packages/ui/help.js";

const T = "terrain";
/* a field is ringed, and quoted by the label over it */
const field = (id, label) => [{ sel: "#" + id, label: null }, { sel: "label[for=" + id + "]", label: label }];

export const HELP_TOPICS = [
  { id: "roll",
    title: "Roll a table",
    lead: "The celestial phenomena for one battle, rolled and plotted.",
    steps: [
      { at: T, text: "Leave {1} at Roll a D6, or pick the zone your scenario names.", ctl: field("zone", "Battlezone") },
      { at: T, text: "Pick your table's size under {1}.", ctl: field("preset", "Table") },
      { at: T, text: "Tap {0}. Every die is shown, also the ones that came to nothing.",
        ctl: [{ sel: "#roll", label: "Roll the table" }] },
      { at: T, text: "The map is the table with every piece where it goes.",
        ctl: [{ sel: "#chart", label: null }] },
      { at: T, text: "Each piece is listed with its size and its place. Its {0} tells what the piece does in play.",
        ctl: [{ sel: "#manifest .qm", label: "?" }] },
      { at: T, text: "The number under {1} is this table: typed in on another device, it gives the same one.", ctl: field("seed", "Seed") },
    ] },
];

export const HELP = createHelp({
  app: T,
  topics: HELP_TOPICS,
  where: () => "page",
  home: () => null,
});
