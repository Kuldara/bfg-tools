# Gothic Fleet Play

The fleet built in the Registry, on a phone, during the game: hits taken,
criticals, special orders and braces, ordnance and the fleet's
re-rolls, with everything the rulebook derives from them (crippled, halved
shields, the Leadership actually rolled against) computed, never typed in.
Live at [bfgtools.kuldare.com/play/](https://bfgtools.kuldare.com/play/Gothic%20Fleet%20Play.html)
(version in `app.json`).

**Record, do not adjudicate:** nothing here decides whether a shot hits;
it rolls only when asked: the Leadership and the upgrades rolled before the game
(RULINGS.md T44), a ship's Repair (T45) and its Actions (T46). Every result stays the player's to change. Every rule it applies carries its page in Rulebook v1.11 (the same pages as v1.10). Where the books
are unclear or silent the page makes a choice, and the choices are listed in
[RULINGS.md](RULINGS.md) (the code cites them as T1-T49 and T63; T50-T62 are the
Registry's).

## How it gets a fleet

- On the same site as the Registry it reads the fleets the builder is editing
  (`gothic-fleet-registry-v1`), and never writes them.
- The saved fleets are one list with the builder's, its named library
  (`gothic-fleet-registry-saves-v1`, `apps/registry/docs/save-format.md`). A fleet
  from another device (**Receive**, a link, a fleet file) is added there. Play
  writes only new saves; renaming and deleting are the builder's. Its own list of
  1.-3.11.2026 (`gothic-fleet-play-linked`) is moved in once.
- The game state is kept in `gothic-fleet-play-v1`, bound to a fingerprint of the
  roster, so a changed fleet does not inherit another fleet's damage.

## The way in

The Registry's Play controls say which fleet, and the page does that. It reads
the request from its address and then drops it, so a reload does not ask again
(`src/boot.js`, `takePlayFromAddress`):

| Address | From | Opens |
|---|---|---|
| `#new` | **Play this fleet** | the set-up of the fleet open in the builder, in this tab |
| `#new=s:<id>` | a saved fleet's **Play** | the set-up of that saved fleet (its id in the library) |
| `#resume` | the game row's **Resume** | the game in progress |
| `#pick` | **Play** with no fleet open | the first screen: the fleets |
| none | the home-screen icon, a reload | where the page was: the game in progress, or the set-up this tab had open |

Two records, so that a new set-up never costs a game (`packages/ui/play-game.js`
has the keys and the read-only summary the Registry shows):

- `gothic-fleet-play-v1`: the game, once started. *End this game* marks it
  `ended` and keeps it as the last game; nothing is erased by a tap.
- `gothic-fleet-play-next`: a set-up that has not started. Start makes it the
  game, and only then is the game in progress replaced. The same fleet's set-up
  continues as it was left. A record from before 8.12.2026 that kept its set-up
  in the game's key is read as a set-up and moves at its next save.

Nothing on the way asks a confirmation (`check_entry.js`, and
`apps/registry/check_play_entry.js` in a real browser).

## The opponent's fleet (optional)

Two players link their pages, before the game or during it, and each sees
the other's ships and what has happened to them, live. The step is on the
set-up screen (and in Menu > **Opponent's fleet** during the game): one
player taps **Create a room** and gets a four-letter code, the other types
it and taps **Join**, or scans the room's QR code. The roster then has two
sides, *My fleet* and the opponent's: swipe sideways, tap a tab, or tap the
tab at the screen's edge. Their side is read-only.

The pages talk through the relay in `services/relay` (docs/adr/0007): a
Cloudflare Worker at `play-relay.kuldare.com` that passes the messages of
a room between its pages and stores nothing. The page remembers its room
(`gothic-fleet-play-room`), so a reload or a phone that slept goes back in
by itself. The first version (31.10.2026) linked the phones directly over
WebRTC with two QR codes; it did not connect once on real phones (routers
without hairpinning, mobile NATs without TURN, an iPhone freezing the tab
that waited for the reply).

What travels is the game record (`G`, which carries the fleet document) and
the tracking switches, whenever they change. The last copy is kept in
`gothic-fleet-play-peer` and shown, marked not live, when the other player
is not in the room. Code: `src/peer.js`. For local testing `npm run
relay:dev` runs the relay on port 8787, and a page on localhost uses it.

On the site it is installable (a manifest and a service worker that fetches the
page from the network first and falls back to the saved copy offline).

## Boarding from a ship's card

Board on a card opens Boarding Actions in a new tab or over the page, the player's
choice on the sheet, kept on the device (`boarding.html`, the same app, built by
`apps/boarding/build.js`), with the ship on it. An installed app defaults to the
page: its tab may open in the browser, which cannot send the result back. `src/board.js` sends
what the fleet decides, through `apps/boarding/src/play-link.js`: the crew's fleet,
clan, crew, marks, commanders aboard, remaining hits, turrets, orders and Blast
Markers. Boarding sends back what happened to each ship; hits, criticals, a
squadron's losses and a drifting hulk go on the card. Two choices stay the
player's and are asked on the page: when to spend a Clanz Warlord's once-a-game
+2 (Fleets p. 374), and which Ordo an Inquisitor Lord of no named Ordo is.

The enemy ship's result is not written to the other phone: the link only reads
their fleet, and each player keeps their own record (see above). What they must
mark stays on a line on top of the roster until tapped away. Campaign rewards are
not in the fleet: they go in Boarding's "Anything else" (roll or boarding value).

## Code

```
index.html        the page; @@include lines for the theme and styles/play.css
styles/play.css
src/              ES modules: storage, helpers, fleet-document, game-state, actions,
                  derived (what the book derives), render, share, peer (the
                  opponent's fleet), events, boot
rules.js          the rules layer: pure functions over the game state, every rule
                  with its page; UMD, tested by test_play.js
build.js          -> dist/registry/play/ (with the manifest, service worker, icons)
```

It imports the rules engine (`packages/rules`) and the Registry's shared code
(`packages/ui`: the ship data, card formatting, saved fleets, the share link, the
QR code), so a card on the phone shows exactly what the printed card shows.

## Tests

```bash
node apps/play/test_play.js -v       # rules.js against the book, then the smoke test
node apps/play/test_play.js --rules  # the rules layer only
node apps/play/smoke_play.js -v      # the built page in Node's vm: every screen and card renders clean
node apps/play/test_walk.js 300      # random fleets and taps in Chrome (walks, steps, first seed)
```

The input meter (`metrics/measure.js`, tape from `metrics/make_tape.js`) replays a recorded game on the real page in Chrome
at phone size and counts taps and swipes per game turn. It was used to cut the
inputs per turn by a quarter to a third in October 2026; its notes and the design
decisions behind the page are in Finnish in `docs/history/registry/play/`.
