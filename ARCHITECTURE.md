# Architecture

Five static web tools for Battlefleet Gothic: Remastered, plus Play, the phone
companion of the Registry. Each is one HTML file that works offline. The only
server code is a small relay (`services/relay`) that passes messages between two
devices and stores nothing. This page is the map: what is where and how it fits
together. The rules of work are in [AGENTS.md](AGENTS.md), and the decisions
behind this layout are in [docs/adr/](docs/adr/).

## The picture

```
 rulebook PDFs (books/, not in the repo)
        │  extractor/extract.py, lists.py           Python, needs the books
        ▼
 extractor/profiles_raw.json, lists_raw.json
        │  extractor/build_data.py + reference/*.json (read from the book by hand)
        ▼
 data/bfg_data.json  ── the public data interface (data/README.md, schema.json)
        │
        ├──────────────┬─────────────────────────┬──────────────────────┐
        ▼              ▼                         ▼                      ▼
 packages/rules   packages/ui              apps/boarding/          other readers
 (domain.js:      (catalog, format,        build_ships.py →        (Ship Profiles,
  fleets, units,   saved fleets, share      src/ships.json          a private simulator)
  legality,        link, QR, theme,
  points)          fonts, badge)
        │              │
        ▼              ▼
 apps/registry ── apps/play          apps/terrain ◄── packages/battlezone ──► apps/scenarios
        │              │                   │                                       │
        └──────┬───────┘                   │          apps/almanac (site only)     │
               ▼                           ▼                    │                   ▼
          tools/build.js  ─────────────────────────────────────────────────────────┘
               ▼
 dist/registry/ (+ play/)  dist/boarding/  dist/terrain/  dist/scenarios/  dist/almanac/  dist/index.html
 dist/share/*.zip                                       │
               ▼                                        ▼
   Cloudflare Workers (*.kuldare.com)        GitHub Pages mirror (kuldara.github.io/bfg-tools)
```

## Folders

| Folder | What | Language |
|---|---|---|
| `apps/registry` | Gothic Fleet Registry: fleet builder, legality checks, printable ship cards | ES modules, CSS |
| `apps/play` | Gothic Fleet Play: the fleet on a phone during a game (hits, criticals, orders) | ES modules, CSS |
| `apps/boarding` | Boarding Actions: resolves a boarding action step by step | ES modules + UMD engine |
| `apps/terrain` | Battlezone Generator: rolls the celestial phenomena and draws the table | ES modules, CSS |
| `apps/scenarios` | Scenario Library: every scenario, set up and tracked at the table | ES modules + plain data scripts, one per publication |
| `apps/almanac` | Meta Almanac: the published site only (its sources are private) | built elsewhere |
| `apps/home` | the mirror's front page | HTML |
| `packages/rules` | the rules engine: pure functions that resolve a fleet and its units, price them and check legality | ES modules in `src/`, built into `domain.js` (UMD) for the apps, Node and the simulator |
| `packages/ui` | code and assets the apps share | ES modules, CSS |
| `packages/battlezone` | the terrain core shared by the generator and the library | ES module (the library gets it as a namespace) |
| `services/relay` | the Cloudflare Worker behind Play's opponent link and Send: rooms with a four-letter code ([ADR 0007](docs/adr/0007-play-relay.md)); published on its own, `npm run publish:relay`; `worker.test.js` holds what the pages count on | ES module |
| `data` | the ship data and its contract | JSON |
| `reference` | what was read from the books by hand: list rules, golden test cases, commanders, option effects | JSON |
| `extractor` | Python that turns the books into data, and the checks that compare data with books | Python |
| `tools` | build, serve, test, publish, backup | Node |
| `docs` | `adr/` decisions, `history/` older working notes (Finnish) | Markdown |

## Building

`npm run build` runs `tools/build.js`, which calls each app's `build.js`:

1. Expand `@@include` lines in the app's `index.html` (CSS files, the terrain core).
2. Bundle `src/index.js` with esbuild (`format: iife`, ASCII output). The bundle's
   exports are on one global (`GFR` for the Registry, `GFP` for Play) so page
   tools and tests can reach them. Every name the bundle takes from the global
   scope must be the browser's (`tools/lib/free-names.js`), or one the page's
   other scripts declare: a forgotten import stops the build.
3. Fill the page's markers: `<!--@data-->` (the JSON), `<!--@script-->`,
   `<!--@fonts-->`, `<!--@description-->`, the BFG Tools badge.
4. Run the guards (`tools/lib/kit.js`): no control characters, every CSS
   variable defined, no external address except the allowed ones, the badge's
   links; the Registry and Play are also pure ASCII.
5. Write `dist/<app>/` and, for the Registry and Boarding, a one-file package in
   `dist/share/`.

The Scenario Library's app is bundled from `apps/scenarios/src/` into `app.js`
(`window.SL`); its scenario files stay plain scripts that the build copies.
Every script gets a content hash (`?v=…`) so a browser never runs an old copy.

## The Registry, inside

`apps/registry/src/`. `tools/lib/architecture.test.js` fails when a module of the
Registry or Play is missing from these tables.

| Module | Does |
|---|---|
| `boot.js` | version, `$` |
| `state.js` | `appState`: the open fleet (`S`) and the page state several modules set |
| `index.js` | the bundle's entry: every module, and what the tests reach |
| `format.js` | crit icons, weapon classes, damage-model lines for the card |
| `save.js` | the saved document ([save-format.md](apps/registry/docs/save-format.md)), load, the per-list stash |
| `model.js` | the open list and its rows, options, upgrades, points, switching lists |
| `validation.js` | fleet resolution for the legality panel |
| `warlords.js` | Da Ork Clanz: Warlords, skwadrons, clans |
| `commandeered.js`, `refit-tables.js` | Blood Axe: commandeered escorts into a tiddla, the refit table a Warlord's ship rolls on |
| `mixed.js`, `mixed-card.js`, `merge.js` | mixed escort squadrons: filling one, its printed card, putting two units into one squadron |
| `aboard-ship.js` | what a commander brings to the ship he is aboard, shown on the ship |
| `view.js` | `render()`, which draws the whole page, and the top bar |
| `catalogue.js`, `fleet-pane.js`, `checks-panel.js` | its parts: the open list, the fleet, the legality panel |
| `fleet-actions.js` | what the player does to the fleet: add, copy, move, a role |
| `drag-scroll.js` | the page scrolls while a unit is dragged near its edge |
| `card-model.js`, `cards.js` | the resolved unit (`resolveUnit`) and the printed ship card |
| `star-fort-cards.js`, `rule-card.js` | star forts (two cards) and rule-only units (mines) |
| `print.js`, `download-editable.js` | print setup, the sheet, the roster, the editable HTML |
| `info.js` | the "i" of a class: its card in a popup |
| `fleet-files.js`, `saved-fleets.js`, `saved-list.js` | fleet files, the named library and its list (search, sort, groups) |
| `link-dialog.js` | a fleet from a link: open it in this tab or save it |
| `phone.js`, `panels.js` | opening the Send sheet (`packages/ui/send.js`), placing drop-down panels |
| `play-entry.js` | the way into Play: the Play button and the row of the game in progress |
| `help.js` | the builder's in-page help |
| `wire.js` | the list menu |
| `main.js` | wiring the page's controls, then the first render |

The rules themselves are not here: `packages/rules` (`src/`, built into `domain.js`) resolves an
*intent* (which ship, which options) against the catalog into a resolved unit and
a resolved fleet, with every issue listed. The page renders what it returns.

## Play, inside

Play is built into the Registry's site (`dist/registry/play/`) and shares its
browser storage: it reads the builder's working save and its named library, and
adds the fleets it receives to that library. It carries a copy of Boarding
Actions for its Board button (`play/boarding.html`), so releasing Boarding
releases the Registry's site too (`tools/publish.js`). Each page has its own
service worker with its own caches (`gfr-`, `gfp-`) on the one origin.

`apps/play/rules.js` is what the rulebook derives during a game (crippled,
halved, the Leadership rolled against), without a page. `apps/play/src/`:

| Module | Does |
|---|---|
| `index.js`, `state.js`, `helpers.js` | the bundle's entry, `appState`, small shared functions |
| `boot.js` | the first draw: what the address asks for, or where the page was |
| `storage.js` | the storage keys, tracking options |
| `fleet-document.js` | the fleet documents: reading them, resolving one into units |
| `game-state.js` | the game record: new, saved, resumed, squadrons |
| `derived.js` | what follows from the record: names, Leadership, re-rolls |
| `setup.js` | what the page reads from the rules engine |
| `render.js` | which screen is drawn, where it is scrolled to, the screen lock |
| `load-screen.js`, `setup-screen.js`, `roster.js` | the three screens: the fleets, the set-up before a game, the fleet in play |
| `ship-row.js`, `rerolls.js` | one unit's card on the roster; the commanders' re-rolls and their boxes |
| `sheet.js` | what opens over the roster: the small pops, a unit's whole sheet, the menu |
| `paging.js`, `icons.js` | the roster a screenful at a time; the icons drawn in several places |
| `actions.js`, `events.js` | what a tap does; listening for taps |
| `ship-actions.js`, `repair.js` | a ship's Actions and Repair |
| `vp.js` | victory points and the what-ifs |
| `reorder.js` | the player's own order of the cards |
| `share.js` | fleets by link, code or file into the builder's library |
| `peer.js` | the opponent's fleet over the relay |
| `board.js` | the Board button: Boarding Actions with the ship on it. It imports `apps/boarding/src/play-link.js`, the one import between apps (its header says why) |
| `help.js` | Play's in-page help and the parts of a card |

## Testing

`npm test` (`tools/test.js`) runs every step that needs only the repository and
gives one verdict:

| Group | Steps |
|---|---|
| data | rebuilds `data/bfg_data.json` and requires it unchanged; schema; reference checks; option effects |
| rules | `domain.js` is what `src/` makes, `test_domain.js` (5 700 assertions), symmetry |
| registry | golden cases read from the book (414 units, 238 fleets) on every surface: price, profile, card, fleet view, save round trip; validator, upgrades, saving, save fuzzing, card structure, printed cards, random fleets, print layout in Chrome, the editable sheet in Chrome, a UI walk-through in Chrome |
| play | rules and a smoke test of the built page, the way in from the builder, fleets into Boarding, and in Chrome the card order, Board, Repair, Actions, Mob Rule and every class's card at phone width |
| boarding | engine, fuzzing, seeded random walks through the page in Chrome |
| scenarios | bookkeeping, sizes, terrain (with the generator's fingerprints), map measurements, the front page, and the in-page tests (every view, every map's labels, content) in Chrome |

`npm run check:books` runs the steps that read the PDFs. CI runs `npm test` on
every push.

Verdicts: **PASS**, **WORK LEFT** (a planned gap is open: nothing is broken),
**FAIL**.

## Releasing

The owner publishes from their machine: `npm run publish -- <app>` builds this
commit (it must be on origin/main), deploys `dist/<app>` to its Cloudflare Worker
(static assets only) and checks the live pages against the build. Boarding takes
the Registry's site with it: Play has a copy inside. The Release workflow, started by hand from main
(`gh workflow run release.yml --ref main`), tests and refreshes the GitHub Pages
mirror. A tag `<app>-v<version>` would do both in CI once the repository has the
Cloudflare secrets and the github-pages environment allows tags
([ADR 0006](docs/adr/0006-a-release-is-a-tag.md)). Versions and Worker names
are in each `apps/<app>/app.json`.
