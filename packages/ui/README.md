# packages/ui

Code and assets more than one app uses. Import it; never copy it.

| File | What | Used by |
|---|---|---|
| `catalog.js` | `DATA`, `SHIPS`, `LISTS` from the page's `<script id="bfgdata">` | Registry, Play |
| `format.js` | faction colours, the card's short forms (armour, range, shields), the arc glyph, HTML escaping, point labels, the list line | Registry, Play |
| `saved-fleet.js` | `resolveSaved`: a saved fleet document back to units (names first, indexes as fallback) | Registry, Play |
| `share-link.js` | a fleet as a link (`#fleet=`, deflated base64url) and back | Registry, Play |
| `qr.js` | a QR code encoder (no dependency) and the full-screen QR layer | Registry, Play |
| `play-game.js` | Play's game record as other pages may see it: its two keys, a read-only summary (`gameSummary`), and Play's mark (`PLAY_MARK`). Play owns and writes the record; the Registry reads the summary for its Play controls | Registry, Play |
| `theme.css` | colour tokens for light, system dark and forced dark; `--play` and its kin are Play's own colour | Registry, Play |
| `fonts.css` | Archivo Narrow and IBM Plex as data URIs, so pages fetch nothing (`make_fonts.py` makes it) | Registry, Play |
| `help.js`, `help.css` | in-page help: the panel of topics and steps, "Show me" (a strip and a ring on the real control) and the explain mode (a tap is read, not carried out); see below | Registry, Play (prototype) |
| `help-topics.js` | the help topics the pages share, as data: a step names its control by selector and quotes its label | Registry, Play |
| `tools-badge.html` | the BFG Tools menu that links the tools to each other; the build fills in `__HERE__` | every app |

## In-page help (`help.js`)

A prototype in the Registry and Play (8.12.2026). One `?` opens help over the
page the player is on. It has three shapes, each smaller than the one before:

- **panel**: the topics, by task ("Play a game"), and a topic's steps;
- **follow** ("Show me"): a strip at the screen's edge and a ring on the
  step's real control. The player does the tap. The strip moves on when their
  own tap finished the step, and follows them to the next page of the site
  (`sessionStorage`, this tab only);
- **explain**: every tap on the page is read instead of carried out, and the
  strip says what the tapped part is (Play's "What is on a card").

What it never does: open or close by itself, move the screen without the
player's tap, advance on a timer, click anything for the player, ask a
question.

A page takes it into use with `createHelp({ app, places, topics, where, home,
explain, bars, onMode })` (the header of `help.js` documents each), includes
`help.css`, and puts `data-help-open` on its button (`data-help-open="explain"`
opens the explain mode). A step is data:

```js
{ at: "play", when: ["setup"], later: "at the set-up",
  text: "Tap {0}. It is grey until every ship has a Leadership.",
  ctl: [{ sel: ".main [data-act=start]", label: "Start the game" }],
  until: ".setrow.need",          // optional: the step is over when nothing matches
  or: { at: "registry", ... } }   // optional: the same step where it is done on another page
```

`ctl[0]` is what Show me rings, `{n}` in the text is `ctl[n]`'s label, and
`label` is the control's own words as the page shows them (`labelOf`).

**Guides must not rot.** `node tools/check_help.js` (part of `npm test`) opens
the built pages in Chrome as a phone, follows every step by tapping the ringed
control, and fails when a control is gone, says something else than the help
quotes, or cannot be reached by a tap; in Play it also fails when a part of a
card that can be tapped or read has no entry in `CARD_PARTS`
(`apps/play/src/help.js`). Rename a control and the check names the step to
change. Help explains the page, not the rules: a page number only where the
page prints the same one (checked).
