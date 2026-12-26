# Arkkitehtuuri

## Neljä invarianttia joita ei saa rikkoa

Nämä eivät ole tyyliasioita. Jos rikot jonkin näistä, jokin ohjelman osa
lakkaa toimimasta hiljaisesti.

### 1. Determinismi

Sama siemen + samat asetukset = **bittiläheisesti sama taistelu**.

- Kaikki satunnaisuus tulee `Dice`-oliosta (`rules.js`, mulberry32).
- **Älä koskaan kutsu `Math.random()`** moottorissa, tekoälyssä tai
  analyysissä. Se rikkoo kelauksen, testit ja Monte Carlon toistettavuuden.
- Aikajanan taaksepäin kelaus toimii ajamalla pelin **samasta siemenestä
  uudelleen** haluttuun tapahtumaan asti. Tilaa ei tallenneta. Jos peli ei
  ole deterministinen, kelaus näyttää eri taistelun.

Testattavissa: kelaa 300 askelta eteen, 250 taakse, 250 eteen — lopputilan
pitää olla identtinen.

### 2. Erilliset noppavirrat

Maastolla on **oma noppavirtansa** (`seed ^ 0xA341316C`). Syy: maaston
generointi ei saa kuluttaa taistelunoppia, muuten maastoasetuksen vaihto
muuttaisi myös Leadership-heitot ja koko taistelun kulun. Jos lisäät uuden
generatiivisen järjestelmän, anna sillekin oma virta.

### 3. Moottori on generaattori

`Game.play()` on JS-generaattori joka `yield`:ää jokaisen tapahtuman kohdalla.
Käyttöliittymä ajaa sitä askel kerrallaan; headless-ajo tyhjentää sen
silmukassa. Siksi **kaikki vaihefunktiot ovat generaattoreita** ja niitä
kutsutaan `yield*`-delegoinnilla.

Jos lisäät funktion joka tuottaa lokirivejä tai vaikuttaa pelitilaan
vaiheiden aikana, sen on oltava generaattori ja se on kutsuttava `yield*`:llä.
Tavallinen funktiokutsu ohittaa animaation ja rikkoo askellusnumeroinnin.

### 4. Ei riippuvuuksia, ei build-vaihetta

Pelkkiä `<script src>`-tageja. Ei ES-moduuleja, ei `fetch`-kutsuja, ei
npm-paketteja. Syy: `index.html` pitää voida avata suoraan tiedostona ilman
palvelinta. Testit ajetaan Nodessa `eval`:lla samoista tiedostoista, joten
selain- ja Node-koodi on väistämättä sama.

---

## Tietovirta

```
        rules.js          terrain.js
   (taulukot, profiilit)  (Method 2)
            │                  │
            ▼                  ▼
   ┌────────────────────────────────────┐
   │            engine.js               │
   │   Game(seed, opts) → play()        │◄──── ai.js  (päätökset)
   │   yield jokaisesta tapahtumasta    │
   └────────────────────────────────────┘
            │                     │
            ▼                     ▼
       render.js               ui.js
    (canvas-piirto)     (ohjaus, paneelit, MC)
            │                     │
            │                     ▼
            │               analysis.js
            │       (tuliduelli, pisteteho — ei AI:ta)
            │
            │   ─── tilannepöytä (tilanne.html) ───
            └────────────┐
                         ▼
                   tilanne-ui.js   editori, paneelit, tiedostot
                         │
                         ▼
                    tilanne.js     tuliratkaisut, jakaumat, selostus
```

Tilannepöytä syöttää moottorille valmiin pelitilanteen (`opts.scenario`) sen
sijaan että antaisi sen arpoa pystytyksen. Se käyttää samaa `render.js`:ää
piirtoon, joten editorin näkymä ei voi ajautua eri tilaan kuin sääntömoottori.
Ks. [`07_TILANNETYOKALU.md`](07_TILANNETYOKALU.md).

## Moduulit

### `rules.js`
Puhdasta dataa ja geometriaa. Gunnery table, kriittiset, katastrofit,
boarding-taulukko, Mechanicus Gifts, Quest for Knowledge, alusprofiilit,
maastoesiasetukset, `TABLE`-olio ja kaarigeometria.

`TABLE` on **muuttuva olio**, jota kaikki moduulit lukevat viitteenä.
`setTable(w, h, zone)` vaihtaa pöytäkoon ja se välittyy heti kaikkialle.
Älä destrukturoi `TABLE.w`:tä moduulin latausvaiheessa vakioon.

### `terrain.js`
Sääntökirjan Method 2 -generaattori ja kuusi battlezone-taulukkoa. Palauttaa
`{ terrain, meta }`, jossa `meta.log` on rivi riviltä jokainen noppa.
Riippumaton moottorista — sitä voi ajaa yksinään.

### `engine.js`
Sääntömoottori. `Ship`-luokka (johdetut arvot kuten `shields()`, `turrets()`,
`speed()` lasketaan aina nykytilasta, ei välimuistista) ja `Game`-luokka.

Vaihejärjestys `play()`:ssä on liikkuminen → ampuminen → ordnance → loppuvaihe,
kummallekin laivastolle erikseen. Tuliduellitilassa liikkumisvaihe korvataan
`duelOrders()`-vaiheella.

### `ai.js`
Ei skriptattu. Jokainen alus generoi kaikki lailliset manööverit
(käännösmäärä × matka × erikoiskäsky), simuloi minne kukin veisi, ja
pisteyttää lopputilanteen. Doktriinit syntyvät alusten kaarista ja kantamista,
ei kovakoodatuista säännöistä.

**Pisteytyksen termit ja niiden suuruusluokat ovat toisistaan riippuvia.**
Jos kasvatat yhtä, muut hukkuvat sen alle. Tämä on kaatanut kehityksen
kerran: reunasakko oli 2,8 pistettä/cm ja hakeutumispalkkio 0,22 pistettä/cm,
jolloin tekoäly päätyi seisomaan paikallaan. Ks. 04.

**E4-doktriinikerros (6.10.2026, `handoff/speksit/E4_doktriinit.md`).**
`opts.doctrine = { A: {...}, B: {...} }` validoidaan `rules.js`:n
`normalizeDoctrine`-funktiolla (tuntematon avain tai arvo = virhe) ja tallentuu
`result.doctrine`-kenttään. Tekoäly lukee sen vain `g.doctrineOf(side)`-kautta
(`ai.js` `docOf`). Oletusdoktriini (kaikki `'auto'`, `disengage: 'never'`,
`fighterShare: null`) on täsmälleen entinen koodipolku: jokainen uusi haara
avautuu vain kun kytkin poikkeaa oletuksesta, ja `tests/doktriinit.js`
tarkistaa sormenjäljet. Doktriiniaallot (`wave.doc`) liikkuvat
`BFGAI.craftMove`-päätöksellä 0..nopeus; auto-aallot lentävät yhä täyden
matkan. `g.dstats[side]` on pelkkä laskuri (ei noppia, ei lokirivejä), josta
`kampanja_worker` kokoaa `diagnostics.doctrine`n. **Tutkimusajot** (korjauskierros
6.10., TULKINNAT T-E4-9) ajetaan `disengage: 'auto'` molemmille ja voittaja luetaan
VP:stä — rajapinnan oletus `'never'` jättää kirjan pattitilanteet turvarajaan
(kokeen `"disengage"`, `--irtautuminen`). Capital-laivueen alukset irtautuvat
erikseen (`dropFromSquad`, RB s. 57). `tests/doktriinit.js` mittaa tuoreilla
siemenillä (1001-) ja merkitsee täyttymättömät speksiehdot tilaan AVOIN.

**E4b preset `hive` (tyranidit, luku 3).** `ai.js`:n lohko "E4b PRESET HIVE":
`hivePlan(g, fleet)` laskee laivaston yhteisen suunnitelman kerran oman
liikevaiheen alussa (avain `g.fleetTurnSerial`, välimuisti `g._hivePlan`):
vaarallisuus per vihollisalus, iskuyksiköiden kohde ja tila
(hold/approach/go), iskun vapautus (`release`), suojien isäntäemot ja
tight/loose. Sitä lukevat liikkeen pisteytys (`hiveMoveScore` korvaa
lähestymis- ja muodostelmatermit rooleille emo/suoja/isku), synapsin
tärkeysjärjestys (`AI.synapseTargets`), liikejärjestys (`AI.moveOrder`),
Brace (`wantsBrace`), kohteenvalinta (`pickTarget`), laukaisu
(`hiveCraftPlan`), aaltojen liike (`craftMove`) ja torpedot
(`torpedoPlan`). Suunnitelma ei kuluta noppaa eikä kirjoita lokia, joten
uudelleenajo samasta siemenestä laskee saman. Moottorissa presetti näkyy
vain pystytyksessä (hiveetön divisioona saa drone-laivueen) ja
laskureissa; ilman presetiä kaikki on bitilleen ennallaan. Tutkimusajot
valitsevat presetin eksplisiittisesti (`--tyranidit=hive`, kokeen
`tyranidPreset`); oletus on `'auto'`.

**E4c `hiveStrike` (7.10.2026, TULKINNAT T-E4c-*).** Within the preset,
`doctrine.hiveStrike` chooses how the melee drones and the escort-drone
screen play: `'aggressive'` (default; the user's table play: strike into
contact at once, screen forward between the hive ship and the enemy with
Lock On) or `'timed'` (the E4b behaviour above, bit-for-bit). The switch is
read only through `hiveAgg(g, fleet)` in `ai.js`; every aggressive branch is
behind it, so `'timed'` and all non-hive play are unchanged (verified with
fingerprints against main 6b974f7). Helpers for tests: `BFGAI._hive`.
In the engine `'aggressive'` also changes the deployment (`hiveDeployPull`:
a division's units within 38 cm of its hive ship, no dice; T-E4c-14). The
stored research results and report replays were run with the E4b preset and
pin `hiveStrike: 'timed'` in their configs (T-E4c-15, guarded by
`tests/kampanja.js` part 7).

**E4d pystytys (8.10.2026, TULKINNAT T-E4d-*, speksi luku 3.7).**
`doctrine.deploy`: `'together'` (oletus kaikille) kokoaa Fleet Engagementin
pääjoukon yhteen divisioonaan tai kahden samansuuntaisen divisioonan rajalle
ja panee jokaiseen muuhun divisioonaan tasan yhden halvimman täyteyksikön
(RB s. 143 vaatii vain "at least one ship or squadron in each division");
`'spread'` on E3-E4c:n jako bitilleen. `engine.js`: `togetherPlan` (puhdas
suunnitelma, myös mittareille) → `deployTogether` (sijoittelu, ei noppaa) →
`settleTogether` / `separateInZones` (jalustat omassa divisioonassaan).
`g.feDeploy[side]` kertoo pääalueen ja täytteet, `s.feFiller` merkitsee
täytteen. `doctrine.feFormation` pakottaa muodostelman; preset 'hive' +
'together' valitsee Wedgen. Cruiser Clash ei muutu. Tallennetut
tutkimustulokset kiinnittävät `deploy: 'spread'` (T-E4d-7); mittaus
`tools/pystytys.js`.

V26:ssa Orkeilla on tämän yleispisteytyksen päällä rajattu doktriinikerros:
heavy gunz -etäisyys ja ryppäänsisäiset F/L/R-kaaret, boardingin ja rammauksen
vaihtoehtoiskustannus sekä carrierin strike/intercept-valinta. Torjunta-aallolla
voi olla `interceptId`, joka osoittaa toiseen `game.ord[]`-markeriin; snapshot
tallentaa sen ordnance-taulukon indeksinä.

### `analysis.js`
Tekoälystä riippumattomat työkalut. `duelCell()` ajaa moottorin duel-tilassa,
`pointsEfficiency()` on suljetun muodon todennäköisyyslaskenta ilman noppia.

Huom: kilvet vähennetään **laivastotasolla kerran ampumavaihetta kohti**,
ei jokaista ampujaa vastaan erikseen. Tämä oli aluksi väärin ja antoi
täysin harhaanjohtavia lukuja.

### `render.js`
Canvas-piirto. Alusluokat (`CLASS`-taulukko) määrittävät koon, jalustan
muodon ja kirjaintunnisteen. Näyttöarvot (`px`, `py`, `pheading`) tweenataan
loogisia arvoja kohti, joten kelauksen jälkeen ne on nollattava
(`snapDisplay()` ui.js:ssä).

### `ui.js`
Ohjaus, aikajana, laivastorakentaja, maastopaneeli, Monte Carlo ja
analyysipaneeli. Kaikki asetukset tallennetaan `localStorage`iin.

Vapaa sijoittelu on käyttöliittymän aikajanainterventio, ei moottorin uusi
pelivaihe. `placementEdits` sisältää beat-numeron ja alusindeksien uudet
`x`/`y`/`heading`-arvot. `buildIndex()`, `build()` ja `step()` kutsuvat
`applyPlacementEditsAt()`-funktiota heti kyseisen yield-beatin jälkeen. Näin
kesken generaattorin tehty muutos osuu uudelleenajossa täsmälleen samaan
kohtaan — myös silloin, kun AI on jo laskenut seuraavan paikallisen suunnitelman
ennen yieldiä. Alus-ID:tä ei saa käyttää tallennusavaimena, koska `UID` muuttuu
jokaisessa uudessa Game-instanssissa; aluslistan indeksi on tässä vakaa.

Kun aikajanaa kelataan taakse ja tehdään uusi sijoittelu, myöhemmät
`placementEdits`-merkinnät poistetaan. Uusi taistelu tyhjentää koko listan.
Sijoittelun päättäminen ajaa indeksin uudelleen, koska muuttunut geometria voi
muuttaa lokirivien ja siten beatien kokonaismäärää.

### `tilanne.js` ja `tilanne-ui.js`
Tilannepöytä. `tilanne.js` on puhdasta laskentaa eikä koske DOMiin — se
lataantuu myös Nodessa, ja `handoff/tyokalut/tilanne.js` käyttää sitä.
`tilanne-ui.js` on pelkkä editori eikä sisällä sääntökoodia. **Älä laske
mitään `tilanne-ui.js`:ssä** — muuten luku on saatavilla vain selaimessa.

Kaksi asiaa jotka niissä on helppo rikkoa:

- **Analyysi ei saa kuluttaa noppaa.** Se ajetaan kymmeniä kertoja sekunnissa
  alusta raahatessa. Esim. `g.bayStrength()` heittää nopan jos aseella on
  `baysDice`, joten `ordnanceReady()` laskee odotusarvon itse.
- **Skenaariohaara on erillinen.** `setup()` haarautuu heti
  `setupFromScenario()`:iin, eikä normaali peli käy siellä lainkaan.

**Käytetyt localStorage-avaimet** — älä käytä samaa avainta kahteen asiaan:

| Avain | Sisältö |
| ----- | ------- |
| `bfgTerrain` | maastotilan nimi (`open`/`random`/…/`custom`) |
| `bfgTerrainData` | oman generoidun maaston JSON |
| `bfgSkillA` / `bfgSkillO` | taitotasot |
| `bfgFleetsV1` | laivastokokoonpano |
| `bfgLogH` / `bfgLogF` | lokipaneelin korkeus ja fonttikoko |
| `bfgTilanneV1` | tilannepöydän viimeksi muokattu tilanne |

---

## Pelitilan olennaiset kentät

```js
game.ships[]        // Ship-oliot, molemmat laivastot
game.blast[]        // blast markerit {x,y,id}
game.ord[]          // ordnance: torpedosalvot ja attack craft -aallot
game.terrain[]      // {id, type, name, x, y, rx, ry, angle, gravity}
game.turn           // 1..maxTurns
game.activeFleet    // 'admech' | 'ork'
game.vp             // {admech, ork} — laskettu recalculateVP():ssä
game.logLines[]     // {t, p, f, text, cls}
game.result         // asetetaan finish():ssä
```

`ship.dead` = poistettu pöydältä. `ship.hulk` = tuhottu mutta hylkynä
pöydällä. `ship.disengaged` = ajautui reunan yli. `ship.alive` on
`!dead && !hulk`.

## Voittopisteet

Cruiser Clashin oma laskenta, ei standardi-VP: 1 p per aiheutettu
vauriopiste, +1 p per crippled-tilaan saatu alus, +3 p per tuhottu.
`recalculateVP()` laskee ne uudelleen `damageCredited`-kirjanpidosta joka
kerta, joten ne pysyvät oikein myös kelattaessa.
