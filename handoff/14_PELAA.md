# 14 — Pelattava käyttöliittymä (`pelaa.html`)

Käyttäjän tilaus 18.10.2026: pelata simulaattoria itse bottia (heuristiikka v3) tai
neuroverkkoa (handoff/13) vastaan, myös hot seat ihminen vs ihminen ja botti vs
neuroverkko katsottavana. Kevyt, HTML-pohjainen, "käytettävyys edellä", laajennettava.
**Käyttöliittymän kieli on englanti** (käyttäjän päätös 18.10.); koodin kommentit ja
tämä dokumentti ovat suomeksi kuten muu projekti. Moottorin lokirivit ovat suomeksi,
koska baseline-sormenjäljet (`tests/baseline.js`) nojaavat niihin.

Avaa `pelaa.html` suoraan tiedostona tai palvelimelta (`.claude/launch.json`:
`simulaattori` portissa 8771). Toimii ilman buildia ja ilman fetchiä
(02_ARKKITEHTUURI invariantti 4).

## Tiedostot

| Tiedosto | Sisältö |
| --- | --- |
| `pelaa.html` | sivu: asetusnäkymä, pelinäkymä (canvas, loki, tila, päätöspaneeli, laivastokortit), loppunäkymä |
| `js/pelaa.js` | **ohjain, ei DOM-koodia**, toimii Nodessa: `BFGPelaa.Peli` (toisto siemenestä + päätösloki), koukkudispatcher, synteettinen Reload-ehdokas, undo, JSON-tallennus, `describePlan` |
| `js/pelaa-ui.js` | DOM-kerros: näkymät, päätöspaneelit, kankaan haamut ja kohderenkaat, loki, näppäimet, automaatiot, localStorage |
| `css/pelaa.css` | oma tyylitiedosto (sama väripaletti kuin `style.css`, ei riippuvuutta siihen) |
| `tests/pelaa.js` | 14 Node-testiä (alla) |
| `js/ai.js` | pelaajakoukun laajennus `planMove`-kohdassa 4 (alla) |
| `handoff/kuvat/pelaa_wip_*.jpg` | kuvakaappaukset kehityksen ajalta |

## Mekanismi: toisto siemenestä + päätösloki

Moottorin päätökset tulevat synkronisesti `window.BFGAI.hooks`-koukuista, joiden on
palautettava arvo heti — `Game.play()` on generaattori, jota ei voi pysäyttää koukun
sisältä. Ihmisen päätös toteutetaan samalla periaatteella kuin `ui.js`:n
aikajanakelaus ja `placementEdits`: **peli ajetaan aina alusta samasta siemenestä.**

1. Ihmispuolen koukku lukee k:nnen päätöksen lokista (`peli.log[k]`).
2. Jos sitä ei ole, koukku kokoaa pyynnön (`{ type, side, ship, shipIndex, n, cands/plans,
   teacherIdx|teacher, … }`) ja heittää `NeedInput`-poikkeuksen. Generaattori kuolee,
   mutta `Game`-olio jää täsmälleen päätöshetken tilaan → UI piirtää sen ja näyttää
   päätöspaneelin.
3. Valinta lisätään lokiin (`{ t, s, n, c, b }`: tyyppi, aluksen indeksi `g.ships`-taulukossa,
   ehdokkaiden määrä, valinta, beat) ja peli ajetaan siemenestä uudelleen lokia toistaen.
   Determinismin ansiosta tila on identtinen; toiston hinta on pieni (Cruiser Clash ~12 ms,
   1200 p Fleet Engagement 0,2–0,5 s per päätös).
4. Toistossa tarkistetaan tunniste (tyyppi + aluksen indeksi + ehdokkaiden määrä); jos se
   ei täsmää (esim. moottori on muuttunut), `ReplayMismatch` → virhepaneeli ja
   "aloita alusta". Aluksen `id` (UID) ei kelpaa avaimeksi, koska se kasvaa jokaisessa
   `Game`-instanssissa.
5. **Undo** = lokin katkaisu + toisto. **Tallennus** = JSON `{ version, kind, seed, setup, log }`
   (localStorage `bfgPelaaV1` automaattisesti jokaisen päätöksen jälkeen + tiedosto).
6. Animaatio päätösten välissä: `peli.animateFrom` = edellisen päätöksen beat; UI ajaa
   siihen nopeasti (`runUntil`) ja askeltaa loput `step()`-kutsuilla nopeussäätimen tahtiin,
   jolloin `render.js` tweenaa liikkeet. "Skip"/Enter ajaa heti seuraavaan päätökseen.

Koukut eivät kuluta `g.dice`-noppia. Puolen ohjain valitaan dispatcherissa
(`peli.hooks`): ihminen → loki/NeedInput, neuroverkko → `BFGRL.HOOKS.<nimi>`, botti → null.
`BFGRL.configure({A,B})` kutsutaan ensin (se asettaa `window.BFGAI.hooks`), ja oma dispatcher
asetetaan sen jälkeen (`Peli.install()`); `Peli.uninstall()` palauttaa hookit nulliksi.

Doktriini: botti ja neuroverkko `{ preset: 'v5' }` (19.10.2026: v3 + tiukka reunasuoja `edgeSafe: 'strict'`, ei
vahingossa pöydältä ja reunasta pysytään kauempana, handoff/13; 18.10. v4), ihminen `{ preset: 'v3', disengage: 'never' }`, jottei v3:n automaattinen irtautuminen
vie laivastoa reunalle pelaajan päättämättä eikä reunasuoja suodata pelaajan laillisia liikkeitä. Opettajan
ehdotus on siis v3-botin ehdotus. Taito aina 100.

### ai.js-muutos (pääistunto yhdistää mainiin)

`planMove`-kohta 4 (Reload Ordnance jos ammukset lopussa; Lock On pois jos ei
ammuttavaa) on nyt funktio `fixOrder(order, p)`, joka kutsutaan koukuttomalla polulla
täsmälleen kerran samassa kohdassa kuin ennen (sama noppien kulutus; baseline PASS,
rules-regression 160/160, ai_v2 11/11, rl_smoke PASS). Koukku saa `info.fixOrder`,
`info.spent`, `info.hasOrd`, `info.canOrder`, ja voi palauttaa `{ m, p, score, final: true }`,
jolloin kohta 4 ohitetaan ja pelaajan käsky pysyy. Opettajan ehdotuksen valinta palauttaa
`plans[teacherIdx]` ilman `final`-lippua → täsmälleen heuristiikan polku (testattu
sormenjäljellä). Synteettinen Reload-ehdokas = paras käskytön liike + `order: 'reload'`,
tarjolla kun ordnance on laukaistu, alus voi ottaa käskyn eikä ole laivueen seuraaja.
Neuroverkon ehdokasjoukkoa ei muuteta (se on koulutettu heuristiikan `rankedPlans`-joukolla).

## Päätöstyypit ja paneelit

| Päätös | Koukku | Paneeli |
| --- | --- | --- |
| liike | `move(g, ship, plans, info)` | haamut kankaalla (loppuasema + suunta, väri = käsky), lista pisteittäin, käskysuodattimet, ★ ehdotus (+ "executes with …" jos AI:n jälkikorjaus muuttaisi käskyn), Reload-rivi; samaan pisteeseen päättyvät ehdokkaat avaavat valikon |
| aseen kohde | `target(g, ship, w, cands, teacher)` | numeroidut renkaat kankaalla, etäisyys, panssari, odotetut osumat (`BFGAI._rl.expectedHitsVs`), lähin / Ld-testi |
| brace | `brace(g, target, attacker, teacher)` | hyökkääjä, odotettu vahinko (`expectedIncomingDamage`), kyllä/ei |
| torpedot | `torpedo(g, ship, w, legal, teacher)` | kohteet + "Hold fire", keulakaari kankaalla |
| koneet | `craft(g, ship, w, cands, teacher)` | kohteet (tehtävä ja konevalikoima jäävät AI:lle) |
| boardaus | `board(g, ship, contact, worth, info)` | kohde, odotusarvo `contact.exp.ev`, kyllä/ei |
| rammaus | `ram(g, ship, e, take, info)` | kohde, Ld-testin todennäköisyys, kyllä/ei |

Näppäimet: Enter = AI:n ehdotus (tai Skip animaation aikana), Z/Esc = undo, välilyönti = tauko,
nuoli oikealle = yksi askel tauon aikana.

## Käytettävyys ("all user input is error")

Periaatteet (käyttäjä 18.10.): syötteet per oma vuoro minimiin; oletus = ehdotus Enterillä;
toimintorivi (AI suggestion, Undo) aina samassa paikassa (otsikko → alusrivi →
toimintorivi → sisältö), jotta putkeen naputtaminen onnistuu; ei vahvistuskysymyksiä,
ei toasteja; loki ei hyppää pois luetusta kohdasta (vieritys loppuun vain jos lukija oli
jo lopussa, uudet rivit korostetaan); kankaalla valinta saa heti renkaan (0,25 s).

**Automaatiot** (`Let the AI decide`, localStorage `bfgPelaaAutoV1`): brace kun odotettu
vahinko < 1, kaikki bracet, laivueen seuraajat (käsky on jo päätetty), kohteet, torpedot,
koneet, boardaus, rammaus. Automaattiset päätökset kirjautuvat lokiin kuten omat (undo
toimii) ja paneelin tilarivi kertoo mitä AI päätti viimeisimmän oman valinnan jälkeen.
Koukut kysyvät vain kun vaihtoehtoja on ≥ 2 (liike, kohde, koneet) — yhden ehdokkaan
tilanteet eivät tuota kysymystä.

**Syötteet per peli, opettajan ehdotuksilla (mitattu `tests/pelaa.js`-apurilla):**

| peli | päätöksiä | liike | kohde | brace (oma / vast. vuoro) | torpedot | koneet | boardaus |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Cruiser Clash siemen 2, 3 vuoroa | 20 | 4 | 8 | 1 / 6 (kaikki 6 odotettu < 1) | 0 | 1 | 0 |
| FE AdMech 1180 p vs Orkit 1200 p siemen 3, 15 vuoroa | 203 | 112 (69 seuraajia) | 29 | 2 / 34 (20 odotettu < 1) | 18 | 7 | 1 |

**Syötteet per oma vuoro esiasetuksittain (sama mittaus, kierros 2 18.10.):**

| peli | Full control | Normal (brace < 1 + seuraajat) | Fast (+ kohteet, torpedot, koneet) |
| --- | --- | --- | --- |
| Cruiser Clash siemen 2 (2 omaa vuoroa) | 10,0 | 7,0 | 2,5 |
| FE AdMech vs Orkit siemen 3 (14 omaa vuoroa) | 14,5 | 8,1 | 4,3 |

Jokainen päätös on yksi napautus: Enter (ehdotus), numeronäppäin 1–5 (liikkeen viisi erilaista
vaihtoehtoa) tai 1–9 (kohde), haamu tai rivi; päällekkäisten haamujen valikko lisää yhden.
Fast-tilassa jäljelle jäävät liikkeet (muut kuin seuraajat), brace ≥ 1 ja boardaus/rammaus.

## Laivastovalinta (pääistunnon lisävaatimus 18.10.)

Valinta asetusnäkymässä: faktion oletuslaivasto (AdMech 500 / Orkit 495), `BFG.ROSTERS`
(11 tutkimusrosteria laivueineen ja re-rolleineen), **Auto fleet** tai **Import**.
pelaa.html:ssä ei ole omaa rakentajaa (c): laivasto rakennetaan Gothic Fleet Registryssä
(linkki asetusnäkymässä, `../../fleet builder/Gothic Fleet Registry.html`) ja tuodaan
tiedostona tai leikepöydältä.

**Valittu toteutus: vaihtoehto (ii), builderin validaattori ajetaan selaimessa.**
`tools/tee_laivastopaketti.js` paketoi `js/fleet_tools.generated.js`:ään (1,4 Mt) fleet
builderin `domain.js`:n ja `bfg_data.json`-katalogin (vain luku, `BFG_BUILDER`-kansiosta),
`tools/weapon_parse.js`:n, `fleet_lib.js`:n, `gen_fleet.js`:n ja uuden
`tools/fleet_browser.js`:n pienen require-shimin sisällä (sama tapa kuin
`rl/js/tee_selainpaketti.js`). Perustelu: sama paketti antaa auto fleetille minkä tahansa
siemenen ja registry-tuonnille builderin oman laillisuustarkistuksen; esigeneroitu kirjasto
(vaihtoehto i) olisi vanhentunut builderin datan muuttuessa. Node-riippuvuudet korvataan
tyngillä; `fleet_lib.setEnvironment` saa builderin, perusprofiilit (`window.BFG_GENERATED`)
ja esilasketun `engineReads`-taulukon; `gen_fleet` käyttää `nowMs()`-kelloa. Node-polku on
ennallaan (sama tulos paketilla ja suoraan, testattu). **Aja paketoija uudelleen kun
builderin data tai domain.js muuttuu** (sha1:t paketin otsikossa ja `BFGFleetTools.meta`).

- **a) Auto fleet** (`BFGFleetTools.autoFleet(faktio, raja, siemen, { archetype })`):
  `gen_fleet.generate` own listalle (`fleet_lib.OWN_LISTS`) → `fleet_lib.buildFleet`
  → profiilit ja rosteri rekisteröidään suoraan `BFG.PROFILES` / `FLEET_CATALOG` /
  `ROSTERS`-olioihin avaimilla `auto_<faktio>_<raja>_s<siemen>_<n>`. Pisterajat 500 / 750 /
  1000 / 1200 / 1500, siemen arvotaan ja näkyy nimessä. Kesto 0,1–4 s (tyranidit hitaimmat).
- **b) Registry-tuonti** (`importRegistry(teksti|doc, { allowIllegal })`): builderin
  vientitiedosto (`{ app: 'Gothic Fleet Registry fleet', schemaVersion, ln, limit, units }`,
  builderin docs/SAVE_SCHEMA.md) → `resolveSaved`-portti (nimi ensin, indeksi varalla, kuten
  builderin oma `importFleetText`) → `DOMAIN.fromLegacyUnit` → kanoniset intentit →
  `buildFleet(def, { allowIllegal: true })` → `verdict.ok` kertoo laillisuuden ja
  `fleet_lib.explain` syyn. Laiton lista tuodaan vain "allow an illegal list" -valinnalla ja
  merkitään nimeen. Kadonneet rivit/optiot/päivitykset listataan dialogissa (pysyvä
  tilarivi, ei toastia). Id = dokumentin tiiviste, joten sama tuonti antaa samat avaimet.
  `toRegistryDoc(result)` vie takaisin builderin muotoon (testien kierrostesti).
- **Tallennus**: puolen määrittelyssä kulkee `gen` (`{ kind: 'auto', faktio, raja, siemen,
  arkkityyppi, lista }` tai `{ kind: 'registry', doc }`), ja `ensureSides` rekisteröi
  laivaston uudelleen `restore(gen)`-kutsulla ennen pelin luontia, kun tallennettu peli tai
  edellisen istunnon luonnos avataan toisessa selainistunnossa. Katalogin sha1 tallennetaan;
  jos builderin data muuttuu, auto fleet voi arpoa eri listan (avaimet pysyvät).

- **Build fleet** (kierros 2, käyttäjän pyyntö "fleet builder -tyylisesti"): paneeli
  kummallekin puolelle. Vasemmalla builderin listan rivit osioittain (komentajaosio,
  Battleships / Cruisers / Escorts …), rivillä nimi, tyyppi, sivu, pisteet ja **+ / −
  laskurilla** — sama logiikka kuin Registryn J202/J203: `DOMAIN.rowPurchase` +
  `DOMAIN.rowStep` (laivuerivillä + kasvattaa viimeistä korttia täyteen ja avaa sitten
  uuden minimissä, − päinvastoin). Oikealla pistepalkki, **laillisuusrivi joka elää koko
  ajan** (`fleet_browser.draftVerdict` = `fleet_lib.verdict` + pisteraja + `explain`),
  Your fleet -kortit (± laivueille, ✕), Auto-fill remaining (`gen_fleet` `keep`-optiolla;
  pakollinen komentaja lisätään ennen täyttöä), Clear, Load roster as base
  (`rosterToDraft`: alukset sivun ja nimen mukaan riveiksi, laivueet korteiksi), presetit
  (localStorage `bfgPelaaPresetsV1`), Open in Registry (vientitiedosto latauksena ja
  leikepöydälle + linkki), Import rakentajaan, Use / Use & Start. Uusi alus alkaa
  builderin pakollisilla/oletusriveillä ja pakollisten aseryhmien halvimmalla
  vaihtoehdolla (`baseIntent`, sama kuin gen_fleet). Valmis luonnos rekisteröidään
  samalla polulla kuin auto fleet (`buildDraft` → `buildFleet` → PROFILES/ROSTERS) ja
  `gen { kind: 'build', list, limit, units }` tallentuu peliin.
- **Optioeditori** (kierros 3): kortin ⚙ avaa kortin alle aluksen optiot (ryhmittäin,
  määrät), päivitykset (aluksen omat ja laivastotason rivit, joita alus saa ottaa) ja
  rungon valinnan. Tila ja hinta tulevat `DOMAIN.optionsOf` / `upgradesOf`-funktioista ja
  muutos `DOMAIN.transition`-funktiosta (`fleet_browser.unitDetails` / `applyAction`),
  joten ryhmän yksinoikeus, aseenvaihtojen ristiriidat, riippuvuudet ja noup-säännöt
  toimivat kuten Registryssä; builderin ilmoitukset ("… reopened: only 1 of this group")
  näkyvät editorin pysyvällä rivillä, jolla on varattu paikka (napautettu valintaruutu ei
  siirry). Jokaisella rivillä on simulaatiomerkintä: ei merkintää = moottori mallintaa
  (koneluettava vaikutus, re-roll, Ld-nosto tai `fleet_lib.HANDLED`), "partly simulated" =
  HANDLED-sääntö jonka osa puuttuu, "points only" = proosa, hinta lasketaan mutta vaikutusta
  ei. Lisäksi editori listaa yksikön aseet, joita moottori ei tunne
  (`fleet_lib.shipProfile`-aukot, esim. orbital mines), ja kortin yhteenveto kertoo
  "⚠ not all simulated".

Testit: `node tests/laivastotyokalut.js` (14: paketti latautuu, auto fleet laillinen ja peli
päättyy, determinismi, kaikki 10 faktiota 500 ja 1200 p, vienti→tuonti-kierros, laiton
tuonti, restore tallennetusta pelistä, paketti = Node-polku; rakentaja: + ja − = builderin
rowStep, laiton lista ja pisteraja näkyvät, auto-fill täyttää rajaan ja pitää rivit, rosteri
→ luonnos → moottori → restore → registry-kierros; optioeditori: komentajan re-roll-ryhmä
ja re-rollit moottoriin, hive shipin keulavaihto = builderin pisteet, merkinnät ja
simuloimaton orbital mines).

## Pelikokemuksen kokeilut (kierros 2, 18.10.)

1. **Quick play** asetusnäkymän yläreunassa: "500 pts vs bot" (kaksi satunnaista laillista
   500 p auto fleetiä, Cruiser Clash), "1200 pts vs neural net" ja "Watch bot vs neural net"
   (kaksi satunnaista tutkimusrosteria, Fleet Engagement); siemen arvotaan. Yksi napautus.
2. **Liike**: ehdotuksen alla viisi erilaista vaihtoehtoa (eri käsky tai loppuasema/suunta)
   numeroituina 1–5 listassa ja kankaalla; näppäimet 1–5 valitsevat. Hover haamun tai rivin
   päällä piirtää reitin (suoraan käännösmatkan verran, käännös, loppu suoraan — sama kaava
   kuin `ai.js project`). "Why?" avaa paikallaan heuristiikan komponentit riveihin: fire out
   (`r.off`), fire in (`r.def`), lähin vihollinen (`r.closest`), asemapisteet vs Command
   check -odotusarvo, aseiden kerroin, pöydältä poistuminen. Ei modaalia.
3. **Kohde / torpedot / koneet**: numeronäppäimet 1–9 valitsevat ehdokkaan, H = pidä lataus.
4. **Vastustajan vuoro**: paneelin tilarivi "Since your last decision: you dealt 4 (Kill
   Kroozer −2, Terror Ship crippled) · you took 3 (Dictator −3) · +2 ordnance markers"
   (tilannekuva aluksittain indeksillä oman päätöksen hetkellä, ero seuraavassa
   päätöksessä) ja muuttuneet alukset renkaalla kankaalla. "Opponent"-valitsin: animate /
   animate 2.5× / instant.
5. **Automaatiot esiasetuksina**: Full control / Normal (brace < 1 + seuraajat) / Fast
   (+ kohteet, torpedot, koneet); valintaruudut jäävät Custom-tilaksi; muistetaan
   (localStorage `bfgPelaaAutoV1`).
6. **Game over**: "Review the game" (sama peli alusta animoituna, päätökset lokista — ei
   kysymyksiä) ja "Rematch, sides swapped" (laivastot vaihtavat puolta, ohjaimet pysyvät,
   uusi siemen).
7. **Tabletti 1024 px**: kaksi saraketta pysyy (sivupaneeli 330–400 px), rakentajan
   ruudukko 1fr + 390 px; alle 860 px yksi sarake. Tarkistettu Browser-paneelissa 1024 × 768.

## Testit

```bash
node tests/pelaa.js
```

1. Opettajan ehdotus joka päätöksessä = bitilleen sama sormenjälki kuin puhdas heuristiikka
   (Cruiser Clash ihminen A / B / hot seat, Fleet Engagement rostereilla).
2. Ihminen vs neuroverkko = heuristiikka vs neuroverkko (molemmin päin).
3. Botti vs neuroverkko katsottavana päättyy ilman päätöksiä.
4. Satunnaiset lailliset valinnat päättyvät ilman virhettä; Reload tarjotaan ja valinta
   näkyy lokissa Command checkinä.
5. Undo + toisto antaa saman tilan; tallennus/lataus (JSON) antaa saman tilan.
6. Väärä loki → `ReplayMismatch`; laiton valinta hylätään heti.
7. `uninstall()` palauttaa heuristiikan bitilleen (baseline siemen 1).

Selaintesti: `pelaa.html` Browser-paneelissa (worktreessä oma `.claude/launch.json`,
python http.server portissa 8773), pelattu ihminen vs botti ja vs neuroverkko, undo,
jatka tallennuksesta, päällekkäisten haamujen valikko; konsoli tyhjä.

## Kierros 3 (18.10.): pelitestin löydökset, nopeus ja syötteet

**Bugi 1 — ihmisen `disengage: 'never'` ylikirjoittui.** `engine.js normalizeDoctrineSpec`
täytti preset v2/v3:n kaikkiin kenttiin, joiden arvo oli oletusarvo, ja `'never'` on oletus →
ihmisen alukset irtautuivat automaattisesti (Ld-testi) ja Eldar-pelit ihminen+ehdotukset olivat
bitilleen samat kuin bottipelit. Korjaus: preset täyttää vain kentät, joita kutsuja ei antanut
(`hasOwnProperty`). Yksikään tallennettu koe ei yhdistä presetiä eksplisiittiseen oletusarvoon
(skannattu `tutkimus/**/*.json`), joten tulokset eivät muutu: baseline PASS, rules-regression
160/160, ai_v2 11/11, rl_smoke PASS, tutkimussivu 6 ok; `tests/doktriinit.js` (2 AVOIN-ehtoa) ja
`tests/kampanja.js` (4/54 sormenjälkieroa) ovat täsmälleen samat kuin muuttumattomassa mainissa
991bf817, eli ne ovat ennestään olemassa eivätkä johdu korjauksesta.

**Bugi 2 — tyranidien kohdekysymys.** Moottori ampuu lähintä, ellei Vanguard korosta kohdetta
(`mustTargetNearest`), joten muu valinta ohitettiin hiljaa. Nyt kysytään vain laillisesta joukosta
(lähin + korostetut) ja yhden kohteen tapauksessa ei lainkaan (heuristiikan polku bitilleen).

**Automaatiot koukussa.** Ennen jokainen automaattinen päätös (seuraajan liike, brace < 1) ajoi
pelin uudelleen siemenestä, ja Undo osui automaattiseen päätökseen, joka toistui heti (Undo ei
tehnyt mitään). Nyt `Peli.autoDecider` vastaa koukussa ilman NeedInputia: valinta kirjataan
lokiin merkinnällä `a: 1` ja toistuu lokista. Undo palaa viimeiseen omaan päätökseen
(`humanUndoLength` / `undoHuman`). FE AdMech vs Orkit: toistoja 300 → 157 per peli (vain omat
päätökset).

**Nopeus.** Kun päätös näytetään, AI:n ehdotuksen jatko lasketaan taustalla setTimeout-paloissa
(≤ 10 ms, UI ei jäädy; animaatiotilassa päätöskohtaan asti, instant-tilassa seuraavaan
kysymykseen). Jos pelaaja valitsee ehdotuksen, valmis Peli otetaan käyttöön. Undo-historia pitää
4 viimeistä omaa kysymystä Peli-olioina (`withChoice` ei muuta alkuperäistä). Selainmittaus FE
1200 AdMech vs Orkit siemen 12, vuorot 7–8, 12 päätöstä:

| | mediaani | p90 | max |
| --- | --- | --- | --- |
| valinta = ehdotus, ilman esilaskentaa | 275 ms | 287 ms | 296 ms |
| valinta = ehdotus, esilaskenta valmis | 22 ms | 33 ms | 35 ms |
| Undo (historiasta) | 22 ms | 34 ms | 36 ms |

22 ms on paneelien ja lokin uudelleenpiirto. Muu kuin ehdotettu valinta maksaa yhä yhden toiston
(FE myöhäisvuoroissa 200–600 ms).

**Delegointi.** "⏭ AI: phase" (näppäin A) kiinteän rivin keskimmäisessä paikassa: oman puolen
loput päätökset tästä vaiheesta (liike tai ampuminen) AI:n ehdotuksella, yhtenä perittävänä
päätöksenä. Automaatio "same target" (Normal ja Fast): aluksen ensimmäinen kohdevalinta
vaiheessa koskee sen muita aseita, jos kohde on niille laillinen (`Peli.lastTarget`, päivittyy
myös toistossa).

**Kangas.** `PelaaRenderer` (render.js-aliluokka, vain pelaa.html): rulla = zoom kursorin kohtaan,
raahaus = pan, ⤢ Fit, 🎯 Follow (FE: kohdistus päättävään alukseen, z 1,7; pois päältä heti kun
pelaaja zoomaa tai raahaa — ei hyppimistä vastoin käyttäjää). Laivueen nimi ja käsky kerran
("Gladius ×3"), yksittäiset nimet valitulle ja hiiren alla olevalle. Liike klikkaamalla tyhjää
kohtaa: lähin laillinen loppuasema esikatseluun, vahvistus samalla klikkauksella tai Enterillä,
Esc peruu. Eldarille aurinkoreuna ja merkintä, joka pysyy kankaan reunassa zoomattunakin.
Listan korostus kankaan hoverista ei enää vieritä listaa.

**Paneelit.** Laivue yhtenä korttina (HP-pallura per alus): Eldar vs Chaos 20 alusta → 9 korttia.
"The AI decided for you" tiivistettynä ("4 followers moved (Gladius ×3, Hunter) · 2 braces (no) ·
3 targets (2 same target)"), yksityiskohdat title-tekstissä. Kiinteä toimintorivi on kolmen
sarakkeen ruudukko (Suggestion · AI: phase · Undo), joka ei rivity 1024 px:n leveydellä.
Quick play muistaa pelaajan faktion (oletus AdMech), vastustaja arvotaan muista faktioista.

**Mittaus** (`node tools/pelaa_mittari.js` = pääistunnon mittari, `--uusi` = uusi malli). Ihmisen
päätökset per vuoro, AI:n ehdotus joka päätöksessä. Pelit eivät ole bitilleen samoja ennen/jälkeen
(bugi 1 muuttaa ihmisen irtautumisen ja same target kohteet), joten luvut kuvaavat samaa asetelmaa:

| peli | Normal ennen (pääistunto) | Normal nyt | Fast nyt | huom. |
| --- | --- | --- | --- | --- |
| CC AdMech vs Orkit s11 | 5,7 | 5,1 | 3,0 | kohdekysymyksiä 14 → 10 (same target) |
| FE 1200 AdMech vs Orkit s12 | 5,9 (lyhyempi peli: ihminen irtautui) | 7,8 | 4,3 | 20 vuoroa nyt; kohteet 41 → 32 |
| FE 1200 Eldar vs Chaos-nn s13 | 20,7 | 17,0 | 13,2 | 58 liikettä / 6 vuoroa (kaksi liikevaihetta) |
| FE 1200 Tyranidit vs SM s14 | 7,1 | 7,0 | 5,9 | kohdekysymykset vain laillisista (7 → 6) |

Toiston viive per oma päätös (Node, ilman esilaskentaa): FE mediaani 220–420 ms, p90 600–830 ms;
selaimessa esilaskenta piilottaa sen, kun valinta on ehdotus (yllä). Eniten jäljellä: liikkeet
(Eldarilla ~10 / vuoro) — "⏭ AI: phase" ja liike klikkaamalla ovat niille tarkoitetut oikopolut.

## Kierros 4 (18.10.): ampumisen selkeys, laukaukset, Back, vaihe kerrallaan, viivoitin

Käyttäjän palaute pelaamisesta: (1) mistä näkee, miten ampumisen päättää itse, (2) mikä ampui mitä ja mitä sai
aikaan, etenkin omat valinnat, (3) "Back"-nappi väärän käskyn jälkeen, (4) eteneminen vaihe vaiheelta, (5) cm-etäisyyksien
visualisointi ja viivoitin.

- **Kohdetila** (`Targets:` yläpalkissa ja kohdepaneelissa): *each weapon* (kysytään joka aseelle), *per ship* (kerran per alus
  ja ampumavaihe, muut aseet seuraavat jos kohde on niille laillinen) tai *AI*. Korvaa aiemmat valintaruudut "same target" ja
  "targets"; esiasetukset ennallaan (Full = each, Normal = per ship, Fast = AI). Kohdepaneelissa lisäksi aluksen aseet tässä
  vaiheessa: ✓ ampuneet tuloksineen, ▶ nyt valittava, · seuraavat.
- **Laukaukset** (`js/pelaa-taistelu.js`, uusi): käärii `Game.prototype`:n tulifunktiot (fireBattery/Lance/Bombardment/Nova,
  fireBatteryGroup, fireAtOrdnance, ordnanceVsShip, resolveRam, boardingAction) ohuella generaattorikääreellä, joka kirjaa
  `g._ev`-tapahtuman: ampuja, ase, kohde, osumat ("→ N osumaa"), kilpiin menneet, brace-pelastukset, vauriot per alus,
  kriittiset, crippled, tuhottu ja `by` ('you' / 'auto' / null). Kääre ei kuluta noppia eikä muuta tilaa: sormenjälki
  bitilleen sama (testi). Ladataan vain `pelaa.html`:ssä. `by` tulee ohjaimesta: `pelaa.js` kohdekoukku asettaa
  `g._shotBy = { s, by }` (lokista toistettu oma = 'you', automaatio = 'auto'). UI: **Shots**-paneeli (vuoron tapahtumat
  vaiheittain, ★ you / ⚙ auto / rule / AI aim / ordn. / bot / NN, yhteenveto per vaihe) ja kankaalla nuolet ampujasta kohteeseen
  tuloksella (−vauriot, ✶ kriittinen, ✖ tuho, miss, shields); klikkaus korostaa. Kankaalla näytetään kaksi viimeisintä
  vaihetta, joissa ammuttiin.
- **Back**: "Undo" → **◀ Back** (Z, Backspace, Esc) ja paneelin alaosaan **Your decisions** -lista (8 uusinta omaa päätöstä
  kuvauksineen, ◀ palaa siihen: `rewindTo(len)` = lokin katkaisu + toisto). Kuvaus tallentuu lokimerkintään kenttään `d`
  (`Peli.entryFor(value, { desc })`, automaatioissa `autoDecider`-paluun `desc`); toisto lukee vain t/s/n/c, joten vanhat
  tallennukset toimivat.
- **⏸ phase by phase** (yläpalkki, muistetaan): pysähtyy jokaisen vaiheen lopussa, jossa tapahtui muuta kuin vuoro-otsikko tai
  himmeät rutiinirivit; paneeli *PHASE COMPLETE* (siirrot, vaiheen laukaukset ja yhteenveto), ▶ Continue (Enter / välilyönti),
  ⏩ To my turn (ilman taukoja), ◀ Back. Vain uusi osa pysäyttää: toisto tunnettuun kohtaan (undo, lataus) ajetaan suoraan.
  **Ansa (korjattu):** toisto pysähtyy beatiin, jossa päätös kysyttiin, eli ENNEN askelta, jonka aikana vaihe vaihtui (ampumavaihe
  alkaa ja heti kysytään kohde) → valinnan jälkeen vahdin avaimeksi asetetaan päätöksen hetken vaihe (`watchKeyAfterChoice`),
  muuten liikevaihe "päättyy" uudelleen heti valinnan jälkeen. Esilaskenta pysähtyy päätösbeatiin myös instant-tilassa,
  kun vaihe kerrallaan on päällä.
- **cm-visualisointi**: **📏 Ruler** (R; Esc pois): raahaa kankaalla, alku ja loppu tarttuvat aluksen keskipisteeseen, 5 cm
  välikkeet, matka 0,1 cm tarkkuudella; alus → alus listaa aseet (✓ kantamalla ja kaaressa / ✗ out of arc / out of range,
  torpedoille ordnance-vaiheiden määrä). **grid**: 5/10 cm ruudukko, numerot reunoilla (pysyvät näkyvissä zoomattuna).
  Kohdepäätöksessä katkoviivat ampujasta ehdokkaisiin cm-luvuin ja tämän aseen kaari + kantama; liikehaamun tekstissä
  etäisyys lähimpään viholliseen.
- Testit: `node tests/pelaa_taistelu.js` 3/3 (sormenjälki 12 siemenellä, tapahtumat selittävät 96 % vaurioista — loput
  katastrofiräjähdyksistä ja tulipaloista, `by` you/auto, kuvaukset + tallennus/lataus), `tests/pelaa.js` 18/18,
  `tests/laivastotyokalut.js` 14/14, baseline PASS, rules-regression 160/160. Selaimessa kokeiltu (1024 px): kohdetila, Shots,
  vaihe kerrallaan, Back ja historia, viivoitin, ruudukko; konsoli tyhjä. Kuvat `handoff/kuvat/pelaa_12–14_*.jpg`.

## Laajennuskohdat

- **Liikejärjestys** (mikä alus liikkuu ensin): `BFGAI.moveOrder` päättää; paneeli kertoo
  tämän. Laajennus: uusi koukku `moveOrder(g, ships)` → pelaaja valitsee aluksen listasta.
- **Ordnance-tehtävä** (isku / CAP / torjunta) ja konevalikoima: heuristiikka
  (`craftPlan`); vain kohde on pelaajan. Laajennus: koukku joka saa tehtävävaihtoehdot.
- **Ld-uusinnat** (re-rollit): moottori/heuristiikka.
- **Irtautuminen**: ihmiselle `disengage: 'never'`; laajennus: oma "Disengage"-päätös
  liikevaiheen alussa.
- **Hive-preset** (tyranidit v3): suodattaa ehdokkaita (emo ei AAF:ää jne.) myös ihmiseltä.
- Tilannepöydän (`tilanne.html`) skenaariosta pelaaminen: `opts.scenario` kulkee
  `engineOptions`-funktion kautta lisäämällä sen setupiin.
- `window.BFGPelaaUI` (peli, renderer, choose, undo, skipAnimation, startGame, showSetup)
  on pieni rajapinta selaintesteille ja laajennuksille.

## Tila

- [x] 18.10. ohjain + testit (a279e792), WIP-UI (b08f71e5), englanti + käytettävyysperiaatteet.
- [x] laivastovalinnan laajennus a–c (auto fleet, registry-tuonti, paketti; bc3c0c5d), yhdistetty mainiin 5931bbaf.
- [x] kierros 2: Build fleet -paneeli (ac643898), quick play, liikkeen top-5 + reitti + Why?,
  numeronäppäimet, vastustajan vuoron yhteenveto, esiasetukset, Review / Rematch.
- [x] Viimeistelyt: oletusesiasetus Normal, rakentajan rivikorostus, laivastot loppunäkymään (e625bf25).
- [x] Kierros 3: optioeditori rakentajaan (optiot, määrät, päivitykset, runko; Registryn transitio).
- [x] Kierros 3 (pelitesti): bugit 1–2, automaatiot koukussa + Undo omaan päätökseen, esilaskenta,
  AI: phase, same target, zoom/pan/Follow, klikkausliike, aurinkoreuna, laivuekortit, tiivis rivi,
  quick play -faktio; mittari `tools/pelaa_mittari.js`.
- [x] Kierros 4: Targets-tila, Shots (js/pelaa-taistelu.js), Back + Your decisions, ⏸ phase by phase, Ruler + grid, cm-viivat.
- [x] Reload + oma liike (18.10. ilta): liikepaneelin ⟳ Reload + my move (L) → seuraava käskytön liike tehdään Reload-käskyllä; lokissa valinta `'reload:i'` (validChoice + move-koukku, pelaa.js). Valmis rivi (paras käskytön + Reload) säilyy.
