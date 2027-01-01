# Changelog: Battlezone Generator

Releases are tags `terrain-v<yyyy.mm.dd>`.

## Unreleased

### Added
- **Help on the page** (8.12.2026): a `?` beside the title opens *Roll a table*, six steps from the battlezone to the seed, each naming its control by the control's own words. *Show me* steps aside to a strip and rings the real control; the tap is the player's. The `?` beside a piece of the table is as before: that piece's rules. `tools/check_help.js` walks the topic in Chrome and fails when a control a step names is gone or says something else.
- Link preview (29.10.2026): a link to the app in Discord and elsewhere shows its own image (the app itself, the numbers from the data) and text. `npm test` fails when the image is out of date (`npm run og`).

### Fixed
- Necron ships' reactive hulls are immune to gas clouds, solar flares and radiation bursts (Fleets p. 404); the rules texts of the three say so, here and in the Scenario Library (1.1.2027).
- Low orbit is on Rulebook p. 116, not 115 (31.12.2026).

### Changed
- **The fonts are in the page** (31.12.2026), as in the other tools: a visitor's browser no longer asks Google Fonts for them (which showed Google the visitor's address), and the page looks the same without a network. Same fonts, same layout.
- **UX review (7.12.2026)**: every text reads 4.5:1 in both themes (half of the light theme's text did not): the third ink is darker, the sun colour has an ink of its own for text, and a piece's id is in ink with its kind's colour as a bar beside it. The ? buttons have a 44 px hit area and the fields are 16 px for a finger. The page has a main landmark.
- Rulebook v1.11 (29.10.2026): the same pages as v1.10; the Fleets citations are v0.40 pages.

### Changed (for developers)
- The page's script is ES modules in `src/` (chart, rules, events, controls),
  bundled with the core into the page by the build (`window.BZG`); the styles
  are `styles/terrain.css`. Every table, chart and panel renders as before
  (340 digests through the controls, before and after).
- The rolling core is `packages/battlezone/core.js`, included into the page at
  build time and shared with the Scenario Library (it used to be copied between
  marker comments). The generator's own maps are unchanged (7 560 fingerprints).

## 2026-10-21

The core was extended with the options the Scenario Library's maps need; without
them not one extra die is rolled.

## 2026-09-25

First release: Rulebook v1.10 pp. 104-116, seeded rolls, the table drawn, the
rules of every piece.
