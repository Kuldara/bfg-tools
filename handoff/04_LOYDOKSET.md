# Löydökset

**Lue tämä ennen kuin "korjaat" tekoälyä tai tasapainoa.** Suurin osa
ilmeisistä korjauksista on jo kokeiltu ja mitattu. Useimmat tekivät
tuloksesta huonomman.

---

## 1. Tasapaino v26: AdMech noin 64–66 %, Orkit 32–35 %

600 peliä, vaiheen 1 listat, avoin pöytä, taito 100/100, Ork-doktriini v26.
`handoff/tyokalut/vertailu.js` antaa 66,2 % / 32,2 %;
`tests/monte-carlo.js` antaa eri siemenjoukolla 64,0 % / 34,7 %.
Ennen v26:ta vastaavat virallisen mittarin luvut olivat 70,8 % / 25,7 %.

| | AdMech | Orkit |
| --- | ---: | ---: |
| Voitot | **66,2 %** | 32,2 % |
| Voittopisteet | 19,61 | 12,60 |
| Aluksia lopussa | 1,05 / 2 | 1,63 / 3 |
| Poistui pöydältä | 0,13 | 0,41 |

**Orkeilla on lopussa keskimäärin enemmän aluksia jäljellä.** Ne eivät häviä
kulutussotaa vaan pistelaskennan: Cruiser Clashissa jokainen aiheutettu
vauriopiste on 1 VP, joten laivasto joka selviää mutta ei satuta häviää silti.

Maasto siirtää tulosta pari prosenttiyksikköä orkkien suuntaan (77 % avoin →
75 % phase1). Ero on pieni koska asteroidikentän navigointi on
Leadership-testi ja **orkeilla on pelin huonoin Leadership** — ne
epäonnistuvat siinä 53 %:ssa yrityksistä, AdMech 27 %:ssa.

---

## 2. Tärkein löydös: ongelma on kaarikuri, ei tulivoima

Tuliduelli (ei liikettä, kiinteä etäisyys ja asento) — **orkkien voitto-%**:

| | Molemmat keula | AdMech kylki · ork keula | Molemmat kylki | ork perä |
| ---: | ---: | ---: | ---: | ---: |
| **10 cm** | **93 %** | 52 % | 37 % | 0 % |
| **15 cm** | 50 % | 12 % | 2 % | 0 % |
| **20 cm** | 38 % | 1 % | 1 % | 0 % |
| **30 cm** | 7 % | 12 % | 0 % | 0 % |
| **45 cm** | 6 % | 0 % | 0 % | 0 % |

Orkkien aseet **eivät ole huonot** — ne murskaavat AdMechin 10 cm keula
vastakkain. Syy on kaarissa: nokka kohti AdMechin 45 cm kylkipatterit eivät
kanna, kun orkkien koko keula-aseistus ampuu.

Mitattu oikeista peleistä:

| | |
| --- | ---: |
| Orkit pääsevät 15 cm:iin | **100 %** peleistä, vuorolla 1,4, 88 % hiteistä tallella |
| Orkit ovat alle 15 cm etäisyydellä | **50 %** ampumavaiheistaan |
| Lähin AdMech orkin **keulakaaressa** | **28 %** |
| Lähin AdMech orkin sivukaaressa | 44 % |
| Lähin AdMech orkin perässä | 27 % |

**Orkit ovat oikealla etäisyydellä noin puolet ajasta.** V26 paransi
keulakuria 23 → 28 prosenttiin ja pisteyttää lisäksi eri kohteet vasemmalle
ja oikealle heavy gunz -kaarelle. 20 cm liike ja 45° käännös tekevät täydestä
ryppäänsisäisestä F/L/R-asemasta silti aidosti harvinaisen.

---

## 3. Korjatut bugit ja niiden vaikutus

| Bugi | Vaikutus |
| ---- | -------- |
| Alukset ajoivat pöydältä pois (orkit 1,26 alusta/peli = 42 % laivastosta) | 88 % → 75,5 % |
| Tekoäly jäi seisomaan paikalleen (66 % loppupelin liikkeistä oli "Burn Retros, 0 cm") | 75,5 % → 70,8 % |
| Sacred Vessel toteutettu haavoittumattomuutena | ~3 pp |
| `analysis.js` vähensi kilvet per ampuja | pisteteho täysin harhaanjohtava |
| Maastodata ja maastotila samassa localStorage-avaimessa | oma maasto ei säilynyt |

**Pöydältä poistumiset ovat paras yksittäinen terveysmittari.** Lähtötaso
oli orkeilla 1,26 alusta pelissä; v26:ssa 0,41. Se on **yhä liian korkea** —
osaava pelaaja ei menetä alusta reunan yli käytännössä koskaan. Poistumiset
ne nousivat ensin 0,36:sta 0,68:aan kun pysäköintibugi korjattiin. V26:n
ryppäänsisäinen tulilinja ja poistumistien pisteytys laskivat luvun 0,41:een.
Jos luku nousee yli 1,0:n, navigointi on rikki.

---

## 4. Hypoteesit jotka testattiin ja HYLÄTTIIN

Nämä kuulostavat järkeviltä. Ne on kaikki mitattu. Ne tekivät tuloksesta
huonomman tai eivät vaikuttaneet mitään.

| Hypoteesi | Mitattu tulos |
| --------- | ------------- |
| "Orkkien pitäisi jahdata pakenevia aluksia aggressiivisemmin" | **5 mallia, ~20 parametriyhdistelmää — kaikki 82–87 %** (lähtötaso 77 %). Suoraviivainen takaa-ajo 45 cm pattereita vastaan on häviävä avaus. |
| "Orkkien pitäisi hakeutua boardingiin tarkoituksella" | Sokea boarding-paino hylättiin. V26 käyttää sitä vain crippled-kohteeseen tai kun boarding-arvo voittaa menetetyn tulituksen ja launchin. |
| "4 hangaaria yhtenä aaltona on liikaa, jaa kahteen" | jakaminen tekee AdMechista **vahvemman** (87 %) |
| "Asteroidien väistön pitäisi olla Ld-tietoinen" | huononsi orkkien tilannetta |
| "Yhden siirron ansantarkistus reunalla" | ei vaikutusta poistumisiin |
| "Epäonnistuneen käskyn varasuunnitelman pisteytys" | ei vaikutusta |
| "Escortit auttavat orkkeja" (yhteisön neuvo) | mittaus antoi päinvastaisen tuloksen — **mutta se johtuu siitä, ettei squadron-sääntöjä ole toteutettu.** Älä luota tähän mittaukseen. |
| "Tekoälyn maastosokeus on tasapaino-ongelma" | LOS-tietoisuuden lisääminen nosti AdMechin 83 % → 89 %: pitkän kantaman laivasto hyötyy näköesteistä enemmän |

---

## 5. Taitotason vaikutus

Sama siemenjoukko, 300 peliä kutakin:

| AdMech-taito | Ork-taito | AdMech voittaa | Orkit |
| ---: | ---: | ---: | ---: |
| 100 | 100 | 65,7 % | 29,7 % |
| **20** | **100** | **50,3 %** | **47,0 %** |
| 100 | 20 | 82,0 % | 16,0 % |
| 20 | 20 | 72,3 % | 22,0 % |

**Kokematon AdMech-pelaaja kokenutta orkkipelaajaa vastaan on lähes tasan.**
AdMechin etu ei ole automaattinen — se vaatii osaavaa etäisyydenhallintaa.

---

## 6. Listamuunnelmia (300 peliä kutakin, phase1-maasto)

| Muutos | Pisteet | AdMech voittaa |
| ------ | ------: | -------------: |
| vaihe 1 sellaisenaan | 500 vs 495 | 76 % |
| AdMech: Dictator → Tyrant (hangaarit pois) | 455 vs 495 | 67 % |
| Orkeille 4. Kill Kroozer | 500 vs 650 | 65 % |
| **Molemmat yhdessä** | 455 vs 650 | **51 %** |
| Orkeille Hammer Battlekroozer | 500 vs 740 | 50 % |
| Orkeille 3 Ravageria (escortit) | 500 vs 615 | 80 % ⚠ |
| Orkeille 4 Brutea | 500 vs 595 | 84 % ⚠ |

⚠ Escort-rivit ovat epäluotettavia (kohta 4).

**Suurin yksittäinen vipu on Dictatorin hangaarit** — niiden poistaminen on
9 prosenttiyksikköä ja 45 pistettä halvempi.

---

## 7. Vauriolähteet v26 (avoin pöytä, 600 peliä, vauriota per peli)

| Lähde | → orkeille | → AdMechille |
| ----- | ---: | ---: |
| Pommittajat | **4,91** | 0,88 |
| Lanssit (yhteensä) | 6,60 | – |
| Patterit / gunz / heavy gunz | 1,41 | 6,52 |
| Kriittiset | 1,35 | 0,91 |
| Boarding | 0,37 | 1,81 |
| Ramming | <0,05 | 0,08 |
| **Yhteensä** | **17,18** | **11,34** |

Torjunta-A/B samalla v26-liike-AI:lla (2 000 peliä) laski Orkkien kärsimän
pommittajavaurion 5,42 → 4,93 ja nosti Orkkien voitot 30,5 → 33,25 %.

Phase1-maastolla orkit ottavat lisäksi **2,83 vauriota asteroideista**,
AdMech 0,84.

---

## 8. Kokonaisarvio

Karkeasti **60 % peli, 40 % simulaatio**. Vaiheen 1 pari on aidosti
epäsymmetrinen: toisen puolen optimipeli on helppo (pidä 25–45 cm, kylki
kohti), toisen vaikea (pidä nokka kohti liikkuvaa vihollista joka voi
kääntyä pois).

Simulaation osuus erosta tulee etenkin puuttuvista **escort-squadron-
säännöistä**. V26 paransi Orkkien kaarikuria ja ordnance-torjuntaa, mutta
täydellisen ryppäänsisäisen keula + molemmat sivut -tuliaseman löytäminen on
edelleen vaikea 20 cm / 45° -risteilijälle.

**Cruiser Clash on orkeille pahin skenaario koko kirjassa**, koska mikään ei
pakota AdMechia pysymään paikallaan. Blockade Run, Convoy tai Planetary
Assault poistaisivat sen edun. Niitä ei ole toteutettu — ks. 05.
