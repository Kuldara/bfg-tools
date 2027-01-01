# Changelog: Boarding Actions

Releases are tags `boarding-v<yyyy.mm.dd>`.

## Unreleased

### Added
- **Help on the page** (8.12.2026): the `?` in the top bar opens help over the page. Two topics, *Resolve a boarding action* and *Change the action*, five and six steps that name their control by the control's own words; *Show me* steps aside to a strip and rings the real control, and the tap is the player's. The **Rules reference** the `?` used to open is the third row of the same list, one tap further than it was. Help never opens by itself. `tools/check_help.js` walks both topics in Chrome and fails when a control a step names is gone or says something else.

### Fixed
- A damaged address from Play left the page empty; it now opens as it does without one (1.1.2027).
- **The Stryxis Caravan Vessel takes its criticals as the book says** (31.12.2026, Fleets p. 207): each critical hit is 1 extra damage with no table, and at 0 Damage it breaks up into four Blast Markers. It rolled on the Defences table and for catastrophic damage. Two new tests hold every vessel's critical and catastrophic tables to its card and to Play.
- The app's dice read Math.random at each roll, not once at load, so the Berzerker Tide test (check_tide.js) gets the dice it sets; it was rolling real ones and failed about one run in six. No change for a player.

### Changed
- **Berzerker Tide is chosen before the boarding dice** (1.1.2027, FAQ 2026, *Khorne Berserker tide*; RULINGS.md 7): its extra critical damage rolls count whoever wins, and in a draw. It was offered after the result, and not in a draw.
- **UX review (7.12.2026)**: the title and the role label are headings; the dim grey reads 4.5:1; chip and tab captions are 11 px; on a phone the title gives its place to Reset all and the top bar's buttons are 40 px.
- The crippled +2 counts once in a multi-ship boarding, however many enemy ships are crippled (15.11.2026, RULINGS.md 1): RB p.90 "Race and other modifiers are only counted once". It was +2 for each crippled ship, after the REF sheet's example 3.
- Berzerker Tide is for the boarding side only (4.11.2026, RULINGS.md 7: "conducting a boarding action", FL p.250; RB p.89); a defending Mark of Khorne ship was offered it too.
- Berzerker Tide against several enemy ships: the boarder picks the ship for each extra roll (4.11.2026, RULINGS.md 7); the app took them in turn.
- Berzerker Tide's extra rolls are automatic critical damage rolls (4.11.2026, RULINGS.md 7), under a head of their own; they were rolled at the side's own critical threshold.
- Berzerker Tide (4.11.2026, RULINGS.md 7): each Mark of Khorne ship of the boarding has its own D3 and its own "no special orders next turn", and the D3 is the player's own (1, 2, 3), with the app's Roll beside it when the app rolls. It was one D3 for the whole side, always rolled by the app.

### Added
- Boarding value by hand: the boarding value's sheet has its own "Anything else" beside the roll's, for campaign rewards and house rules.
- Opens inside Gothic Fleet Play (`boarding.html#play=...`), with the battle from the fleet and the result sent back.

### Fixed
- Mega-armoured boarding parties are not offered to escorts (Fleets p. 372).

### Added
- Link preview (29.10.2026): a link to the app in Discord and elsewhere shows its own image (the app itself, the numbers from the data) and text. `npm test` fails when the image is out of date (`npm run og`).

### Changed
- Fleets WiP v0.40 and Rulebook v1.11 (29.10.2026): the ships and citations follow v0.40 (pages; the Grey Knights and Mechanicus lists).

### Changed (for developers)
- The interface is ES modules in `src/` (`index.js` and ten modules by task:
  the sides, the action bar, the sheets, rolling, the result sheet ...) that
  import the engine and its JSON data; the page calls `BoardingApp.boot()`.
  `build.js` replaces `build.py` and keeps its icon checks.
- `test_page.js` walks the built page in headless Chrome (in `npm test`); the
  page had no test of its own before.
- `build_ships.py` reads the ship data from `data/bfg_data.json` in the repository
  instead of an absolute path on one machine.
- The share package's readme is in English (`README.md`, rulings in `RULINGS.md`).

## 2026-10-21

FAQ 2026 applied (criticals from boarding: ruling 15); 22 rulings documented;
235 hulls, crewed by the fleet that fields them.
