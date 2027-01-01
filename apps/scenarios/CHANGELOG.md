# Changelog: Scenario Library

Releases are tags `scenarios-v<version>`; the version is in `app.json`.

## Unreleased

### Added
- **Scavengers Assemble** from Warp Rift 50 (1.1.2027): ten loot tokens around a fresh wreck, each worth D6 × 10 victory points at the end. 224 scenarios.
- **Help on the page** (8.12.2026): a `?` in the top bar opens help over the page. Two topics, *Find a scenario* (the sets, search, Filters, Your table, the cards) and *Play a scenario* (Set-up, Play, Result, Clear progress, back to the list), six and five steps that name their control by the control's own words. *Show me* steps aside to a strip and rings the real control; the tap is the player's. `tools/check_help.js` walks both in Chrome and fails when a control a step names is gone or says something else.
- Four scenarios from BBGM, a fan house-rules compilation by Bear, BinExis, DarthGoogle and Mazilka (May 2026): Points of Interest, Chance Encounter, Star Fort Assault, Patrol War, Raiders, Defensive Ring and Planetary Assault. 223 scenarios.
- A "BBGM (fan)" version switch on Escalating Engagement, Blockade Run, The Bait, Retrieval and Exterminatus. The card's header shows the fan source while that version is on.
- Link preview (29.10.2026): a link to the app in Discord and elsewhere shows its own image (the app itself, the numbers from the data) and text. `npm test` fails when the image is out of date (`npm run og`).

### Changed
- **UX review (7.12.2026): the front page is on the screen at first paint.** The build draws the front page a first visitor on a phone gets and puts it in the page, so it shows with the styles and not after 1.4 MB of scenario files (largest paint on a slow phone profile 3.6 s -> 0.7 s, layout shift 0.18 -> 0). The page draws the same over it when its script has loaded; a saved state, a deep link or a wide screen starts empty as before.
- The same review: *Set-up steps* button from a scenario's glance down to its steps on a phone; the record dot and the star have 44 px hit areas; fields are 16 px for a finger; the phone's top bar no longer breaks the back link onto two lines; the light theme's blue, green and amber read 4.5:1.
- Fleets WiP v0.40 and Rulebook v1.11 (29.10.2026): "FL p." citations are v0.40 pages.

### Removed (for developers)
- The discovery lab (`lab/`, prototypes B-G, built only with `BFG_LAB=1`) and its
  test left the repository on 26.10.2026; the owner keeps a copy outside it.

### Added
- Every card on the front page carries a thumbnail of its deployment map,
  drawn on your table without labels, so the shape of the fight shows before
  the name does.
- A Names view beside Cards in the count row: a dense list of names with the
  whole picture of one beside it (the map, the pitch, the at-a-glance table, the
  mark and star, and the way in), or under the name on a narrow screen. The view
  and the chosen name are remembered.

### Fixed
- **"Open the original" opens the book again** (1.1.2027). specialist-arms.com now hosts Rulebook v1.11 and Fleets v0.40: the links to v1.10 answered "not found", and those to Fleets opened v0.40 at v0.36's pages. They lead to the hosted editions, at the page cited. Warp Rift 48-50 are hosted too, and their scenarios have a link. `npm test` checks the editions and pages; `npm run check:links` asks every address and is for before a release.
- A damaged link to a record of marks left the page empty; it now says the link held no marks (1.1.2027).
- **Book pages** (31.12.2026): some thirty "FL p." citations still had the pages of Fleets v0.36, or a page beside the right one (the Convoy threat tables are on pp. 208-209, the Chaos Space Hulk on 288-290). `extractor/check_cited_pages.py` now reads them all against the book.
- Book of the Void, *Solar Collectors*: the references now point to the
  right Rulebook pages, Flare region p. 107 (was 106) and Miserable defeat
  p. 124 (was 122).

### Changed (for developers)
- `src/data.js` imports `MAPS` from `maps.js` (4.11.2026) instead of reading
  the copy that `src/index.js` puts on the page for the scenario files. The
  build stops on a name `src/` takes from the global scope that is neither the
  browser's nor in `PAGE_GLOBALS` (build.js: the core's `BZ` and the names the
  data files declare, each checked against its file).
- The page's one script is ES modules in `src/` (one concern each: views,
  maps, battlezone, bookkeeping ...), bundled into `app.js` with the exports on
  `window.SL`; the styles are `styles/scenarios.css`. The QR code comes from
  `packages/ui/qr.js` instead of a copy. The scenario files are unchanged: the
  page names they call bare are listed once in `src/index.js`. Every scenario's
  four tabs render byte for byte as before.
- The in-page tests (`tests/browser.js`, `content.js`, `maps.js`) run in a
  headless Chrome from `npm test` (`tests/in_page.js`), not by hand.
- `tests/page_audit.py` exits 1 when a reference is unchecked or has no page;
  before, it always passed, and three unchecked references went unnoticed.
- The version lives in `app.json`; the build gives every script a content hash
  instead of the hand-bumped `?v=0.17.1`.
- `battlezone-core.js` is made by the build from `packages/battlezone/core.js`.
- Tests renamed to English under `tests/`.
- The search draws the list once per frame however fast you type, now that
  the cards carry maps.
- `tests/front.js` checks the map thumbnails, the names view and every
  scenario's preview.

## 0.17.1 — 2026-10-25

216 scenarios with Book of the Void; your own marks (unplayed / in progress /
played) and bookmarks, moved between devices by QR code.

## Earlier

0.1 (20 Oct 2026) to 0.17: the Rulebook's ten, campaigns, every Warp Rift
scenario, the classic GW and Fanatic publications, fan supplements, rolled
terrain on every map, measured maps, size classes, fleet-specific scenario rules.
Details per release, in Finnish: `docs/history/scenarios/LUEMINUT.md`.
