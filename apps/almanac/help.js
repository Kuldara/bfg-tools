/* Help on the Meta Almanac's page (packages/ui/help.js).

   The page itself is made in the almanac's private project and kept here as
   a finished file (see build.js). Its help is not in that file: build.js
   bundles this module and adds it, with the "?" and the styles, to the copy
   in dist/. So the help is in the repository, under the same check as the
   other pages' (tools/check_help.js), and a new release of the page needs
   nothing done to it. The steps name the page's tabs by nav.tabs
   [data-v=...]: a tab that is renamed or removed fails the check. */
import { createHelp } from "../../packages/ui/help.js";

const A = "almanac";
const tab = (v, label) => ({ sel: "nav.tabs [data-v=" + v + "]", label: label });

export const HELP_TOPICS = [
  { id: "read",
    title: "Read the almanac",
    lead: "Eight tabs, from the headline findings to the data behind them.",
    steps: [
      { at: A, text: "{0} has the headline findings, each with how sure the data is.", ctl: [tab("overview", "Overview")] },
      { at: A, text: "{0}: how popular each fleet is and how it places, with the interval around each figure.", ctl: [tab("fleets", "Fleets")] },
      { at: A, text: "{0}: each fleet's score against each other fleet.", ctl: [tab("matchups", "Matchups")] },
      { at: A, text: "{0} shows which ship classes a fleet's lists take. {1} sorts the lists by their mix of hulls.", ctl: [tab("ships", "Ships"), tab("builds", "Builds")] },
      { at: A, text: "{0} is the data itself, row by row.", ctl: [tab("browse", "Browse")] },
      { at: A, text: "{0} tells where the data comes from, and {1} what the numbers can and cannot say.", ctl: [tab("sources", "Sources"), tab("method", "Method")] },
    ] },
];

export const HELP = createHelp({
  app: A,
  topics: HELP_TOPICS,
  where: () => { const t = typeof document !== "undefined" && document.querySelector ? document.querySelector("nav.tabs [aria-selected=true]") : null; return (t && t.getAttribute("data-v")) || "page"; },
  home: () => null,
  bars: { top: ["nav.tabs"] },
});
