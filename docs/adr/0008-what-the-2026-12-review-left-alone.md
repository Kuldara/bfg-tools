# ADR 0008: What the review of December 2026 rebuilt, and what it left alone

Status: accepted, 2026-12-31

## Context

The whole repository was read for one question: which refactors are worth their
risk? The apps are used at the table, so a rebuild that changes nothing a player
sees has to pay for itself in the next changes. This records the answers, so that
the same rebuilds are not weighed again from nothing.

## Decision

Rebuilt, because the next change would have cost more without it:

- **A module is one screen or one part.** Play's `render.js` and the Registry's
  `view.js` were split along the page; the code in them did not change.
- **Layers are a test, not a diagram.** `tools/lib/architecture.test.js` fails when
  Play's record of the game leans on the screen, and when ARCHITECTURE.md does not
  name a module.
- **What two tables must agree on is compared.** Boarding keeps its own critical
  tables with their whole texts; `apps/boarding/test_tables.js` holds them to the
  cards' for every vessel, and `apps/play/test_board_link.js` to Play's.
- **A page number is read by a check** (`extractor/check_cited_pages.py`), because
  a new edition of the book moves them all.

Left alone, because it is good enough:

- **Boarding's rule engine is not merged into `packages/rules`** (ADR 0004). The
  comparison above gives what a merger would, without touching either engine.
- **The Scenario Library, `packages/ui`, Play's `rules.js` and the extractor's
  `upgrades.py`** are long but read from top to bottom. Length alone is no reason.
- **No framework and no TypeScript** (ADR 0002 stands). The faults a player
  could meet were rules misread and page numbers out of date; types catch
  neither.
- **No linter as a dependency.** `tools/lib/source.test.js` finds what mattered here
  (an import or export nothing uses, a key written twice, a link that leads
  nowhere) with what is already installed.

## Consequences

- A rule fault is looked for by comparing two places that must agree, or the page
  with the book's own sentence, before anything is restructured.
- Reopen this when an app gets a second regular author, or when a module can no
  longer be changed without reading another one.
