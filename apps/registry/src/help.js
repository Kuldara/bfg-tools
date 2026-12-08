/* The builder's help (packages/ui/help.js): the "?" of the top bar opens
   the topics, and "Show me" rings a step's control on the page.

   The topics are shared with Play (packages/ui/help-topics.js): a task
   that starts here and ends there is one list of steps, and the strip the
   player left on follows them across (HELP.resume on both pages). */
import { appState } from "./state.js";
import { createHelp } from "../../../packages/ui/help.js";
import { HELP_PLACES, HELP_TOPICS } from "../../../packages/ui/help-topics.js";

export const HELP = createHelp({
  app: "registry",
  places: HELP_PLACES,
  topics: HELP_TOPICS,
  where: () => (appState.S && appState.S.units && appState.S.units.length ? "fleet" : "empty"),
  home: () => null,
  /* the bar (wide), or the points strip with the buttons under it (narrow),
     and the swipe pill at the lower edge */
  bars: { top: [".topbar", ".tb-strip", ".tb-acts"], bottom: ["#swipenav"] },
});
/* a strip left on in this tab is there again (Builder, in Play's bar) */
HELP.resume();
