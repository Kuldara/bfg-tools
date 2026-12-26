# Arkkityyppilaivastot — tyranid-tutkimuksen tikkaat C1–C8

**Generoitu tiedosto** (`node tutkimus/listat/arkkityypit.js`); älä muokkaa käsin. Määrittelyt, sivuvaikutustekstit ja
tikkaiden kuvaukset ovat tiedostossa `tutkimus/listat/arkkityypit.js`; kaikki luvut alla on **mitattu** simulaattorin
profiileista (`tutkimus/listat/arkkityypit.builds.js`), jotka `tools/import_fleet.js` ratkaisee fleet builderin validaattorilla.
Koneluettava versio: `tutkimus/listat/arkkityypit_tunnusluvut.json`. Savutesti: `node tests/arkkityypit.js`.

Katalogi: Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024) (bfg_data.json sha1 410306843f92, domain.js sha1 14ae0ebf00bc).

## Yhteiset valinnat

| faktio | builderin lista | komentaja (sama koko faktion tikkaissa) | re-rollit |
|---|---|---|---|
| Imperial Navy | Imperial Navy — Bastion Fleets | Admiral (Ld 9) | 1 |
| Chaos | Chaos — Incursion | Chaos Warmaster (Ld 9) | 1 |
| Tau | Tau — Commerce Protection | Tau Kor’O (Ld 9) | 1 |
| Space Marines | Space Marines — Crusade | Master of the Fleet (Ld 10) + One re-roll | 1 |
| Orkit | Orks — Waaagh! | Ork Warlord + One extra re-roll | 2 |
| Eldar Corsairs | Eldar Corsairs — Later Gothic War | Pirate Prince (+2 Ld) + One re-roll | 1 |

* Pisteet 1160–1200 kaikilla listoilla. Escortit laivueina 2–6 (Fleets s. 13); yksi rivi = yksi laivue.
* Proosaoptioita (hinta mutta ei mallinnettua vaikutusta: Imperial Power Ram, Overlord/Mars targeting matrix,
  Shark-veneet, Warlordin lisäpäivitykset) ei ole otettu, jotta pisteet eivät valu mallintamattomaan.
* Sarakkeet: **cap/esc** runkoja; **hp** hitit yhteensä; **hang.** launch bayt (laivueita/vuoro); **lanssit** lanssivahvuus
  yhteensä (suluissa ≤30/45/60 cm); **FP ≤30/45/60** patteri-FP kantamaluokittain; **pomm.** pommitustykit (SM, Ork Hammer); **torp.**
  torpedovahvuus; **turr.** turretit; **kilvet** kilvet (holo = Eldar holofields); **nopeus** hitain–nopein nimellisnopeus
  (Eldar: suluissa purjeiden vaihteluväli); **rr** laivaston re-rollit; **Ld** komentajan Ld (Orkit: –, Eldar: +2);
  **esc-%** escorttien osuus pisteistä. Kaikki summat ovat raakasummia aseriveistä (molemmat kyljet mukana).
  `~` = sisältää noppa-aseita, luku on odotusarvo.

## C1 Kantama

Kannattaako pitkä kantama (kite) vai lähikantama? Aseistuksen painopiste 60 / 45 / 30 cm, hangaarit nollassa.

Tutkittu suure: patteri-FP ja lanssit kantamaluokittain (FP ≤30/45/60, lanssit suluissa).

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_kantama_60` | 60 | 1195 | Admiral (Ld 9) · Retribution · Overlord · 2× Tyrant [45 cm] · Sword ×4 (1 laivue) | 4/4 | 40 | 0 | 5 (0/0/5) | 16/40/40 | 27 | 0 | 18 | 14 | 20–25 | 1 | 9 | 12 |
| `ark_in_kantama_45` | 45 | 1185 | Admiral (Ld 9) · Armageddon · 4× Tyrant [45 cm] · Sword ×2 (1 laivue) | 5/2 | 42 | 0 | 6 (0/4/2) | 8/92/0 | 30 | 0 | 14 | 12 | 20–25 | 1 | 9 | 6 |
| `ark_in_kantama_30` | 30 | 1195 | Admiral (Ld 9) · Avenger · 4× Lunar · Sword ×5 (1 laivue) | 5/5 | 47 | 0 | 16 (16/0/0) | 100/0/0 | 24 | 0 | 21 | 16 | 20–25 | 1 | 9 | 15 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_kantama_60` (60): Ainoat IN:n 60 cm alukset ovat taistelulaivoja ja battlecruisereita; suhdesäännöt (BB 1 per 3 risteilijää/BC, BC 1 per 2 risteilijää) vaativat kaksi tukiristeilijää, jotka ovat Tyrantteja 45 cm -päivityksellä. Painopiste on siksi noin puolet 60 cm ja puolet 45 cm. Swordit (30 cm) täyttävät pisteet.
* `ark_in_kantama_45` (45): vs `ark_in_kantama_60`: p 1195→1185, capitalit 4→5, escortit 4→2, hp 40→42, lanssit 5→6, FP≤30 16→8, FP45 40→92, FP60 40→0, torpedot 27→30, turretit 18→14, kilvet 14→12. Ei 45 cm taistelulaivaa: battlecruiser (Armageddon) + neljä 45 cm Tyrantia. Armageddonin dorsal lance on 60 cm.
* `ark_in_kantama_30` (30): vs `ark_in_kantama_45`: p 1185→1195, escortit 2→5, hp 42→47, lanssit 6→16, FP≤30 8→100, FP45 92→0, torpedot 30→24, turretit 14→21, kilvet 12→16. Avenger (grand cruiser, 30 cm FP 16+16) + neljä Lunaria; ei Dominatoreja (Nova Cannon) eikä Gothicien puhdasta lanssilinjaa.

### Chaos

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_chaos_kantama_60` | 60 | 1190 | Chaos Warmaster (Ld 9) · Desolator · Acheron · 3× Carnage · Iconoclast ×2 (1 laivue) | 5/2 | 46 | 0 | 14 (0/2/12) | 6/42/48 | 9 | 0 | 15 | 14 | 25–30 | 1 | 9 | 5 |
| `ark_chaos_kantama_45` | 45 | 1185 | Chaos Warmaster (Ld 9) · Repulsive [dorsal 45 cm] · Hades · 3× Murder · Idolator ×3 (1 laivue) | 5/3 | 45 | 0 | 16 (3/3/10) | 0/114/0 | 6 | 0 | 17 | 13 | 20–30 | 1 | 9 | 11 |
| `ark_chaos_kantama_30` | 30 | 1180 | Chaos Warmaster (Ld 9) · 6× Slaughter · Iconoclast ×3 (1 laivue) | 6/3 | 51 | 0 | 24 (24/0/0) | 141/0/0 | 0 | 0 | 15 | 15 | 30 | 1 | 9 | 8 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_chaos_kantama_60` (60): Carnagen kylkipatterit ovat puoliksi 45 cm (6+6) ja puoliksi 60 cm (4+4); Acheronin dorsal lance ja keulapatteri ovat 45 cm. Desolatorissa 9 torpedoa.
* `ark_chaos_kantama_45` (45): vs `ark_chaos_kantama_60`: p 1190→1185, escortit 2→3, hp 46→45, lanssit 14→16, FP≤30 6→0, FP45 42→114, FP60 48→0, torpedot 9→6, turretit 15→17, kilvet 14→13, hitain 25→20. Murderin keulalanssi ja Hadesin lanssit ovat 60 cm (lanssit, ei pattereita). Repulsivessa 6 torpedoa ja dorsal lance nostettu 45 cm:iin (+10 p).
* `ark_chaos_kantama_30` (30): vs `ark_chaos_kantama_45`: p 1185→1180, capitalit 5→6, hp 45→51, lanssit 16→24, FP≤30 0→141, FP45 114→0, torpedot 6→0, turretit 17→15, kilvet 13→15, hitain 20→30. Slaughter on Chaosin ainoa 30 cm risteilijä ja samalla nopein (30 cm vs 25 cm): nopeus muuttuu kantaman mukana. Ei torpedoja. Kuusi risteilijää viiden capitalin sijaan (+5 hp).

**Tekemättä jääneet tasot:** Ei mitään: 3 tasoa × 2 faktiota (IN, Chaos).

**Tunnetut vinoumat:** IN:n 60 cm -taso on vain noin puoliksi 60 cm: IN:n ainoat 60 cm alukset ovat taistelulaivoja ja battlecruisereita, ja suhdesäännöt pakottavat 45 cm tukiristeilijät mukaan. IN 60 -tasolla on vähiten runkoja ja hittejä. Chaosin 30 cm -taso on samalla nopein (Slaughter 30 cm vs 25 cm) ja siinä on kuusi risteilijää: kantama ja nopeus kulkevat yhdessä, eikä niitä voi Chaosilla erottaa. Chaos 45 -tasolla on 20 cm Repulsive. Torpedomäärä vaihtelee tasoittain.

## C2 Hangaarit

Onko max ordnance paras vastaisku? Launch bayt 0 / 4 / 8 / 12 / 16 / max; loput pisteet tykkialuksiin.

Tutkittu suure: hangaarit (launch bayt = laivueita per vuoro).

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_hangaari_0` | 0 | 1175 | Admiral (Ld 9) · 5× Lunar · Sword ×5 (1 laivue) | 5/5 | 45 | 0 | 20 (20/0/0) | 80/0/0 | 30 | 0 | 20 | 15 | 20–25 | 1 | 9 | 15 |
| `ark_in_hangaari_4` | 4 | 1180 | Admiral (Ld 9) · Dictator · 4× Lunar · Sword ×4 (1 laivue) | 5/4 | 44 | 4 | 16 (16/0/0) | 76/0/0 | 30 | 0 | 19 | 14 | 20–25 | 1 | 9 | 12 |
| `ark_in_hangaari_8` | 8 | 1185 | Admiral (Ld 9) · 2× Dictator · 3× Lunar · Sword ×3 (1 laivue) | 5/3 | 43 | 8 | 12 (12/0/0) | 72/0/0 | 30 | 0 | 18 | 13 | 20–25 | 1 | 9 | 9 |
| `ark_in_hangaari_12` | 12 | 1190 | Admiral (Ld 9) · 3× Dictator · 2× Lunar · Sword ×2 (1 laivue) | 5/2 | 42 | 12 | 8 (8/0/0) | 68/0/0 | 30 | 0 | 17 | 12 | 20–25 | 1 | 9 | 6 |
| `ark_in_hangaari_16` | 16 | 1160 | Admiral (Ld 9) · 4× Dictator · Lunar | 5/0 | 40 | 16 | 4 (4/0/0) | 60/0/0 | 30 | 0 | 14 | 10 | 20 | 1 | 9 | 0 |
| `ark_in_hangaari_20` | 20 (max) | 1200 | Admiral (Ld 9) · 5× Dictator | 5/0 | 40 | 20 | 0 | 60/0/0 | 30 | 0 | 15 | 10 | 20 | 1 | 9 | 0 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_hangaari_0` (0): Pohja: 5 Lunaria + 5 Swordia.
* `ark_in_hangaari_4` (4): vs `ark_in_hangaari_0`: p 1175→1180, escortit 5→4, hp 45→44, hangaarit 0→4, lanssit 20→16, FP≤30 80→76, turretit 20→19, kilvet 15→14. 1 Lunar -> Dictator (−4 lanssia, +1 turret), −1 Sword.
* `ark_in_hangaari_8` (8): vs `ark_in_hangaari_4`: p 1180→1185, escortit 4→3, hp 44→43, hangaarit 4→8, lanssit 16→12, FP≤30 76→72, turretit 19→18, kilvet 14→13. 2 Lunaria -> Dictatoreiksi, −2 Swordia.
* `ark_in_hangaari_12` (12): vs `ark_in_hangaari_8`: p 1185→1190, escortit 3→2, hp 43→42, hangaarit 8→12, lanssit 12→8, FP≤30 72→68, turretit 18→17, kilvet 13→12. 3 Lunaria -> Dictatoreiksi, −3 Swordia.
* `ark_in_hangaari_16` (16): vs `ark_in_hangaari_12`: p 1190→1160, escortit 2→0, hp 42→40, hangaarit 12→16, lanssit 8→4, FP≤30 68→60, turretit 17→14, kilvet 12→10, nopein 25→20. 4 Lunaria -> Dictatoreiksi, ei escortteja (1160 p).
* `ark_in_hangaari_20` (20 (max)): vs `ark_in_hangaari_16`: p 1160→1200, hangaarit 16→20, lanssit 4→0, turretit 14→15. Maksimi 1200 p:ssä Admiralin kanssa (myös Emperor + 3 Dictatoria antaisi 20, mutta 15 cm). Ei escortteja, ei lansseja.

### Chaos

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_chaos_hangaari_0` | 0 | 1180 | Chaos Warmaster (Ld 9) · 5× Inferno · Iconoclast ×6 (1 laivue) | 5/6 | 46 | 0 | 20 (0/20/0) | 18/40/30 | 0 | 0 | 16 | 16 | 25–30 | 1 | 9 | 15 |
| `ark_chaos_hangaari_4` | 4 | 1190 | Chaos Warmaster (Ld 9) · Devastation · 4× Inferno · Iconoclast ×6 (1 laivue) | 5/6 | 46 | 4 | 20 (0/16/4) | 24/32/24 | 0 | 0 | 17 | 16 | 25–30 | 1 | 9 | 15 |
| `ark_chaos_hangaari_8` | 8 | 1200 | Chaos Warmaster (Ld 9) · 2× Devastation · 3× Inferno · Iconoclast ×6 (1 laivue) | 5/6 | 46 | 8 | 20 (0/12/8) | 30/24/18 | 0 | 0 | 18 | 16 | 25–30 | 1 | 9 | 15 |
| `ark_chaos_hangaari_12` | 12 | 1180 | Chaos Warmaster (Ld 9) · 3× Devastation · 2× Inferno · Iconoclast ×5 (1 laivue) | 5/5 | 45 | 12 | 20 (0/8/12) | 33/16/12 | 0 | 0 | 18 | 15 | 25–30 | 1 | 9 | 13 |
| `ark_chaos_hangaari_16` | 16 | 1190 | Chaos Warmaster (Ld 9) · 4× Devastation · Inferno · Iconoclast ×5 (1 laivue) | 5/5 | 45 | 16 | 20 (0/4/16) | 39/8/6 | 0 | 0 | 19 | 15 | 25–30 | 1 | 9 | 13 |
| `ark_chaos_hangaari_22` | 22 (max) | 1180 | Chaos Warmaster (Ld 9) · Styx · 4× Devastation · Iconoclast ×2 (1 laivue) | 5/2 | 42 | 22 | 18 (0/0/18) | 30/0/6 | 0 | 0 | 17 | 12 | 25–30 | 1 | 9 | 5 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_chaos_hangaari_0` (0): Pohja: 5 Infernoa + 6 Iconoclastia.
* `ark_chaos_hangaari_4` (4): vs `ark_chaos_hangaari_0`: p 1180→1190, hangaarit 0→4, FP≤30 18→24, FP45 40→32, FP60 30→24, turretit 16→17. 1 Inferno -> Devastation.
* `ark_chaos_hangaari_8` (8): vs `ark_chaos_hangaari_4`: p 1190→1200, hangaarit 4→8, FP≤30 24→30, FP45 32→24, FP60 24→18, turretit 17→18. 2 Infernoa -> Devastationeiksi.
* `ark_chaos_hangaari_12` (12): vs `ark_chaos_hangaari_8`: p 1200→1180, escortit 6→5, hp 46→45, hangaarit 8→12, FP≤30 30→33, FP45 24→16, FP60 18→12, kilvet 16→15. 3 Infernoa -> Devastationeiksi, −1 Iconoclast.
* `ark_chaos_hangaari_16` (16): vs `ark_chaos_hangaari_12`: p 1180→1190, hangaarit 12→16, FP≤30 33→39, FP45 16→8, FP60 12→6, turretit 18→19. 4 Infernoa -> Devastationeiksi, −1 Iconoclast.
* `ark_chaos_hangaari_22` (22 (max)): vs `ark_chaos_hangaari_16`: p 1190→1180, escortit 5→2, hp 45→42, hangaarit 16→22, lanssit 20→18, FP≤30 39→30, FP45 8→0, turretit 19→17, kilvet 15→12. Maksimi: Styx (heavy cruiser, 6 baytä, 60 cm keulapatteri 6 + lanssi 2) + 4 Devastationia; 5 Devastationia antaisi vain 20. Rakenne poikkeaa portaista 0–16 (heavy cruiser, 4 Iconoclastia vähemmän).

### Tau

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_tau_hangaari_0` | 0 | 1180 | Tau Kor’O (Ld 9) · 10× Merchant Ke’lshan · Orca ×6 (1 laivue) | 10/6 | 46 | 0 | 6 (6/0/0) | 12/60/0 | 0 | 0 | 26 | 16 | 15–20 | 1 | 9 | 13 |
| `ark_tau_hangaari_4` | 4 | 1185 | Tau Kor’O (Ld 9) · 2× Emissary Dal’yth · 8× Merchant Ke’lshan · Orca ×5 (1 laivue) | 10/5 | 45 | 4 | 5 (5/0/0) | 10/64/0 | 0 | 0 | 25 | 15 | 15–20 | 1 | 9 | 11 |
| `ark_tau_hangaari_8` | 8 | 1190 | Tau Kor’O (Ld 9) · 4× Emissary Dal’yth · 6× Merchant Ke’lshan · Orca ×4 (1 laivue) | 10/4 | 44 | 8 | 4 (4/0/0) | 8/68/0 | 0 | 0 | 24 | 14 | 15–20 | 1 | 9 | 8 |
| `ark_tau_hangaari_12` | 12 | 1170 | Tau Kor’O (Ld 9) · 6× Emissary Dal’yth · 4× Merchant Ke’lshan · Orca ×2 (1 laivue) | 10/2 | 42 | 12 | 2 (2/0/0) | 4/72/0 | 0 | 0 | 22 | 12 | 15–20 | 1 | 9 | 4 |
| `ark_tau_hangaari_16` | 16 | 1200 | Tau Kor’O (Ld 9) · 8× Emissary Dal’yth · 2× Merchant Ke’lshan · Orca ×2 (1 laivue) | 10/2 | 42 | 16 | 2 (2/0/0) | 4/76/0 | 0 | 0 | 22 | 12 | 15–20 | 1 | 9 | 4 |
| `ark_tau_hangaari_20` | 20 | 1180 | Tau Kor’O (Ld 9) · 10× Emissary Dal’yth | 10/0 | 40 | 20 | 0 | 0/80/0 | 0 | 0 | 20 | 10 | 20 | 1 | 9 | 0 |
| `ark_tau_hangaari_34` | 34 (max) | 1160 | Tau Kor’O (Ld 9) · 4× Explorer Vash’ya · Emissary Dal’yth · Orca ×2 (1 laivue) | 5/2 | 54 | 34 | 2 (2/0/0) | 4/32/0 | 0 | 0 | 24 | 7 | 15–20 | 1 | 9 | 4 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_tau_hangaari_0` (0): Pohja: 10 Merchant (Ke'lshan) + 6 Orcaa.
* `ark_tau_hangaari_4` (4): vs `ark_tau_hangaari_0`: p 1180→1185, escortit 6→5, hp 46→45, hangaarit 0→4, lanssit 6→5, FP≤30 12→10, FP45 60→64, turretit 26→25, kilvet 16→15. 2 Merchantia -> Emissaryiksi (Dal'yth), −1 Orca.
* `ark_tau_hangaari_8` (8): vs `ark_tau_hangaari_4`: p 1185→1190, escortit 5→4, hp 45→44, hangaarit 4→8, lanssit 5→4, FP≤30 10→8, FP45 64→68, turretit 25→24, kilvet 15→14. 4 Merchantia -> Emissaryiksi, −2 Orcaa.
* `ark_tau_hangaari_12` (12): vs `ark_tau_hangaari_8`: p 1190→1170, escortit 4→2, hp 44→42, hangaarit 8→12, lanssit 4→2, FP≤30 8→4, FP45 68→72, turretit 24→22, kilvet 14→12. 6 Merchantia -> Emissaryiksi, −4 Orcaa.
* `ark_tau_hangaari_16` (16): vs `ark_tau_hangaari_12`: p 1170→1200, hangaarit 12→16, FP45 72→76. 8 Merchantia -> Emissaryiksi, −4 Orcaa.
* `ark_tau_hangaari_20` (20): vs `ark_tau_hangaari_16`: p 1200→1180, escortit 2→0, hp 42→40, hangaarit 16→20, lanssit 2→0, FP≤30 4→0, FP45 76→80, turretit 22→20, kilvet 12→10, hitain 15→20. Kaikki 10 Emissaryja; ei Merchanteja eikä Orcia (Orcat tarvitsisivat Merchantin/Explorerin koukkuja).
* `ark_tau_hangaari_34` (34 (max)): vs `ark_tau_hangaari_20`: p 1180→1160, capitalit 10→5, escortit 0→2, hp 40→54, hangaarit 20→34, lanssit 0→2, FP≤30 0→4, FP45 80→32, turretit 20→24, kilvet 10→7, hitain 20→15. Maksimi: 4 Exploreria (Vash'ya, 8 baytä, 12 hp, 15 cm, 1 kilpi) + Emissary. Rakenne täysin eri kuin portailla 0–20: isot rungot, vähemmän railgun-tulivoimaa.

### Space Marines

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | pomm. | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_sm_hangaari_6` | 6 | 1180 | Master of the Fleet (Ld 10) + One re-roll · Venerable (Retribution) · 3× Strike cruiser · 2× Strike cruiser [pommitustykki] | 6/0 | 42 | 6 | 3 (0/0/3) | 40/0/24 | 25 | 9 | 0 | 14 | 9 | 20–25 | 1 | 10 | 0 |
| `ark_sm_hangaari_8` | 8 | 1180 | Master of the Fleet (Ld 10) + One re-roll · 4× Strike cruiser · 3× Strike cruiser [pommitustykki] · Gladius ×2 (1 laivue) | 7/2 | 44 | 8 | 0 | 64/0/0 | 36 | 0 | 0 | 18 | 9 | 25–30 | 1 | 10 | 8 |
| `ark_sm_hangaari_10` | 10 | 1180 | Master of the Fleet (Ld 10) + One re-roll · Venerable (Retribution) · 5× Strike cruiser | 6/0 | 42 | 10 | 3 (0/0/3) | 40/0/24 | 15 | 9 | 0 | 14 | 9 | 20–25 | 1 | 10 | 0 |
| `ark_sm_hangaari_14` | 14 (max) | 1180 | Master of the Fleet (Ld 10) + One re-roll · 7× Strike cruiser · Gladius ×2 (1 laivue) | 7/2 | 44 | 14 | 0 | 64/0/0 | 21 | 0 | 0 | 18 | 9 | 25–30 | 1 | 10 | 8 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_sm_hangaari_6` (6): Perhe A: Venerable Retribution (60 cm patterit 12+12, lanssit 3, torpedot 9) + 3 perus-SC + 2 pommitus-SC.
* `ark_sm_hangaari_8` (8): Perhe B: 4 perus-SC + 3 pommitus-SC + 2 Gladiusta.
* `ark_sm_hangaari_10` (10): vs `ark_sm_hangaari_6`: hangaarit 6→10, pommitus 25→15. Perhe A: kuten taso 6, mutta kaikki 5 SC perusaseistuksella (2 pommitustykkiä -> 4 baytä).
* `ark_sm_hangaari_14` (14 (max)): vs `ark_sm_hangaari_8`: hangaarit 8→14, pommitus 36→21. Perhe B: kaikki 7 SC perusaseistuksella. Maksimi: 8 SC ei mahdu komentajan kanssa, battle barge (3 baytä / 425 p) ja Venerable Emperor (4 baytä / 400 p) antavat vähemmän hangaareja per piste.

**Tekemättä jääneet tasot:** SM 0 ja 4: Strike Cruiserin perusaseistussääntö (Fleets s. 105: perusaseistuksella vähintään yhtä monta kuin variantteja) pakottaa vähintään puolet SC:istä hangaareilla, joten 0–4 baytä vaatisi lähes pelkän escort-listan (= eri tikas); tilalle tasot 6 ja 8. SM 16: maksimi on 14 (8 SC ei mahdu komentajan kanssa; battle barge 3 baytä / 425 p ja Venerable Emperor 4 baytä / 400 p antavat vähemmän per piste). Tau: kaikki 0–20 + max 34.

**Tunnetut vinoumat:** Hangaarien hinta maksetaan eri faktioissa eri aseilla: IN Lunar→Dictator vie 4 lanssia (patterit ja torpedot ennallaan), Chaos Inferno→Devastation vaihtaa 45 cm lanssit 60 cm lansseiksi ja 45/60 cm patterit (14 FP) 30 cm keulapatteriin (6 FP), Tau Merchant→Emissary nostaa nopeutta 15→20 cm ja railgun-FP:tä, SM vaihtaa hangaarin 30 cm pommitustykkiin (FP 5). Alemmilla tasoilla on enemmän escortteja (pistetäyttö). Maksimitasot (Chaos 22, Tau 34) ovat rakenteeltaan eri: Tau 34 = neljä 15 cm Exploreria. Emperor (8 baytä) jätettiin IN:n tasoilta pois, koska se tekisi ylimmistä tasoista 15 cm hitaita; viisi Dictatoria antaa saman 20 baytä 20 cm nopeudella. SM:n perheet A (Venerable Retribution + 5 SC) ja B (7 SC + 2 Gladiusta) ovat vertailukelpoisia vain perheen sisällä.

## C3 Max HP + ramming

Kestääkö iso runkomassa ja etupanssari tyranidien ordnancen ja meleen; rammaus. Taulukoissa myös faktion "normaali" vertailulista.

Tutkittu suure: hitit yhteensä (hp) ja etupanssari (IN ja Orkit 6+ keula; Chaosilla ei 6+ keulaa).

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_hp_isot` | isot rungot | 1165 | Admiral (Ld 9) · Retribution · 4× Lunar | 5/0 | 44 | 0 | 19 (16/0/3) | 48/0/24 | 33 | 0 | 12 | 12 | 20 | 1 | 9 | 0 |
| `ark_in_hp_max` | max HP | 1200 | Admiral (Ld 9) · 10× Endeavour [6+ keula] | 10/0 | 60 | 0 | 0 | 140/0/0 | 20 | 0 | 20 | 10 | 20 | 1 | 9 | 0 |
| `ark_in_hangaari_0` | (C2) 0 | 1175 | Admiral (Ld 9) · 5× Lunar · Sword ×5 (1 laivue) | 5/5 | 45 | 0 | 20 (20/0/0) | 80/0/0 | 30 | 0 | 20 | 15 | 20–25 | 1 | 9 | 15 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_hp_isot` (isot rungot): Taistelulaiva + 4 risteilijää, kaikilla 6+ keula. Imperial Power Ram (+5 p, Fleets s. 32) jätetty pois: proosavaikutus, moottori ei mallinna.
* `ark_in_hp_max` (max HP): vs `ark_in_hp_isot`: p 1165→1200, capitalit 5→10, hp 44→60, lanssit 19→0, FP≤30 48→140, FP60 24→0, torpedot 33→20, turretit 12→20, kilvet 12→10. 10 Endeavouria ilmaisella 6+ keulapanssarilla (kääntyvyys 90° -> 45°): eniten hittejä per piste (60 hp). Pienet rungot (6 hp, 1 kilpi) rammaavat 6 nopalla.
* `ark_in_hangaari_0` — vertailukohta tikkaasta C2: IN:n "normaali" vertailulista: 5 Lunaria + 5 Swordia.

### Chaos

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_chaos_hp_isot` | isot rungot | 1170 | Chaos Warmaster (Ld 9) · Desolator · Repulsive · 3× Carnage | 5/0 | 46 | 0 | 11 (3/0/8) | 0/64/48 | 15 | 0 | 13 | 12 | 20–25 | 1 | 9 | 0 |
| `ark_chaos_hp_hulk` | Space Hulk | 1200 | Chaos Warmaster (Ld 9) · Chaos Space Hulk · 2× Slaughter · Iconoclast ×4 (1 laivue) | 3/4 | 60 | 8 | 16 (12/0/4) | 56/48/0 | 24 | 0 | 14 | 11 | 10–30 | 1 | 9 | 10 |
| `ark_chaos_kantama_60` | (C1) 60 | 1190 | Chaos Warmaster (Ld 9) · Desolator · Acheron · 3× Carnage · Iconoclast ×2 (1 laivue) | 5/2 | 46 | 0 | 14 (0/2/12) | 6/42/48 | 9 | 0 | 15 | 14 | 25–30 | 1 | 9 | 5 |
| `ark_chaos_kantama_30` | (C1) 30 | 1180 | Chaos Warmaster (Ld 9) · 6× Slaughter · Iconoclast ×3 (1 laivue) | 6/3 | 51 | 0 | 24 (24/0/0) | 141/0/0 | 0 | 0 | 15 | 15 | 30 | 1 | 9 | 8 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_chaos_hp_isot` (isot rungot): Isoimmat tavalliset rungot: Desolator (12 hp) + Repulsive (10 hp) + 3 Carnagea (suhdesääntöjen minimi). Chaosilla ei ole 6+ keulaa.
* `ark_chaos_hp_hulk` (Space Hulk): vs `ark_chaos_hp_isot`: p 1170→1200, capitalit 5→3, escortit 0→4, hp 46→60, hangaarit 0→8, lanssit 11→16, FP≤30 0→56, FP45 64→48, FP60 48→0, torpedot 15→24, turretit 13→14, kilvet 12→11, hitain 20→10, nopein 25→30. Chaos Space Hulk (40 hp, 10 cm, 4+ joka suuntaan, kaikki aseet) + 2 Slaughteria + 4 Iconoclastia. Hulkissa 8 hangaaria ja 24 torpedoa: lista ei ole puhdas HP-taso.
* `ark_chaos_kantama_60` — vertailukohta tikkaasta C1: Chaosin "normaali" vertailulista: Desolator + Acheron + 3 Carnagea + 2 Iconoclastia.
* `ark_chaos_kantama_30` — vertailukohta tikkaasta C1: Chaosin eniten hittejä tavallisilla rungoilla (51 hp): 6 Slaughteria + 3 Iconoclastia.

### Orkit

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_ork_hp_kk` | Kill Kroozer + rammer | 1190 | Ork Warlord + One extra re-roll · 6× Kill kroozer · Brute ramship ×8 (2 laivuetta) | 6/8 | 68 | 0 | 0 | 142/33/0~ | 0 | 0 | 14 | 14 | 20–25 | 2 | – | 17 |
| `ark_ork_hp_hulk` | Space Hulk | 1200 | Ork Warlord + One extra re-roll · Ork hulk · 3× Kill kroozer · Brute ramship ×3 (1 laivue) | 4/3 | 73 | 11~ | 4 (0/0/4) | 77/60.5/0~ | 21~ | 0 | 12 | 9 | 10–25 | 2 | – | 6 |
| `ark_ork_hp_rok` | Kill Kroozer + Rok | 1200 | Ork Warlord + One extra re-roll · 6× Kill kroozer · 2× Rok · Brute ramship ×2 (1 laivue) | 8/2 | 78 | 0 | 0 | 138/52/0~ | 7~ | 0 | 10 | 10 | 10–25 | 2 | – | 4 |
| `ark_ork_escort_b_tykki` | (C5) b tykki | 1170 | Ork Warlord + One extra re-roll · 4× Kill kroozer · Onslaught attack ship ×14 (3 laivuetta) | 4/14 | 54 | 0 | 0 | 133/22/0~ | 0 | 0 | 18 | 18 | 20 | 2 | – | 42 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_ork_hp_kk` (Kill Kroozer + rammer): Kroozerikatto (6) täynnä Kill Kroozereita (10 hp, 6+ keula, 155 p), loput Brute ramshipeihin.
* `ark_ork_hp_hulk` (Space Hulk): vs `ark_ork_hp_kk`: p 1190→1200, capitalit 6→4, escortit 8→3, hp 68→73, hangaarit 0→11, lanssit 0→4, FP≤30 142→77, FP45 33→60.5, torpedot 0→21, turretit 14→12, kilvet 14→9, hitain 20→10. Ork hulk (40 hp, 10 cm; Warlord pakollinen hulkille, s. 367) + 3 Kill Kroozeria + 3 Brutea. Hulkissa noppapohjaiset hangaarit ja torpedot.
* `ark_ork_hp_rok` (Kill Kroozer + Rok): vs `ark_ork_hp_hulk`: capitalit 4→8, escortit 3→2, hp 73→78, hangaarit 11→0, lanssit 4→0, FP≤30 77→138, FP45 60.5→52, torpedot 21→7, turretit 12→10, kilvet 9→10. Lisätaso: Rok (8 hp / 80 p, Defence, 10 cm) on halvin hitti Orkeilla. Rokit eivät pysy kroozereiden tahdissa.
* `ark_ork_escort_b_tykki` — vertailukohta tikkaasta C5: Orkkien "normaali" vertailulista: 4 Kill Kroozeria + 14 Onslaughtia.

**Tekemättä jääneet tasot:** Ei mitään. Space Hulk on laillinen 1200 p:ssä sekä Chaosilla (Incursion, 650 p) että Orkeilla ("if the fleet is worth up to 1,500 points, it may include one Space hulk", s. 367); molemmat mukana. Lisätaso: Orkkien Rok-lista.

**Tunnetut vinoumat:** Max-HP-listat eroavat muustakin kuin hiteistä: IN 10 Endeavouria = paljon 30 cm patteri-FP:tä eikä lansseja; IN "isot rungot" = 60 cm patterit ja paljon torpedoja. Hulkit tuovat hangaarit ja torpedot (Chaos hulk 8 baytä + 24 torpedoa; Orkkien hulkissa noppapohjaiset). Rokit ja hulkit liikkuvat 10 cm. Imperial Power Ram (+5 p, automaattinen osuma rammatessa, Fleets s. 32) ei ole mukana, koska moottori ei mallinna sitä. Rammauksen voima riippuu rammaajan rungon koosta, joten "isot rungot" ja "max HP (monta pientä)" ovat eri hypoteeseja.

## C4 Lähitaistelija 30 cm

Maksimi tulivoima ≤ 30 cm kantamalla per piste (patterit + lanssit), nopeus plussaa.

Tutkittu suure: patteri-FP ≤ 30 cm; JSONissa lisäksi fpPer100 (patteri-FP + pommitus / 100 p) ja lancePer100.

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_lahi_30` | max FP ≤ 30 cm | 1190 | Admiral (Ld 9) · 2× Avenger · 5× Endeavour · Sword ×4 (1 laivue) | 7/4 | 54 | 0 | 0 | 150/0/0 | 10 | 0 | 24 | 15 | 20–25 | 1 | 9 | 12 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_lahi_30` (max FP ≤ 30 cm): Eniten 30 cm patteri-FP:tä per piste: 2 Avengeria (FP 32 / 200 p) + 5 Endeavouria (FP 14 / 110 p) + Swordit. Ei lansseja; nopeus 20 cm (Swordit 25).

### Orkit

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_ork_lahi_30` | max FP ≤ 30 cm | 1200 | Ork Warlord + One extra re-roll · 6× Kill kroozer · Savage gunship ×7 (2 laivuetta) | 6/7 | 67 | 0 | 0 | 154/33/0~ | 0 | 0 | 13 | 13 | 20–25 | 2 | – | 18 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_ork_lahi_30` (max FP ≤ 30 cm): 6 Kill Kroozeria (heavy gunz 15 cm 4+4+6, gunz 30 cm D6+D6) + 7 Savage gunshipiä (heavy gunz 15 cm 4). Heavy gunzien kantama on 15 cm.

### Chaos

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_chaos_kantama_30` | (C1) max FP ≤ 30 cm | 1180 | Chaos Warmaster (Ld 9) · 6× Slaughter · Iconoclast ×3 (1 laivue) | 6/3 | 51 | 0 | 24 (24/0/0) | 141/0/0 | 0 | 0 | 15 | 15 | 30 | 1 | 9 | 8 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_chaos_kantama_30` (max FP ≤ 30 cm): Chaosin lähitaistelija ON sama lista kuin C1:n 30 cm -taso: Slaughter (30 cm FP 22 + lanssit 4 / 165 p, 30 cm nopeus) on Chaosin paras ≤ 30 cm tulivoima per piste; Murderin patterit ovat 45 cm.

**Tekemättä jääneet tasot:** Ei mitään: IN, Orkit ja Chaos. Chaosin lista on C1:n `ark_chaos_kantama_30` (sama lista, ei kopiota).

**Tunnetut vinoumat:** Orkkien heavy gunz ovat 15 cm (luokassa ≤ 30) ja noppa-arvot ovat odotusarvoja. IN-lähitaistelijalla ei ole yhtään lanssia: tyranid-escorttien abeam-vaikeus pattereille korostuu. Tikas on poikkileikkaus (yksi lista per faktio), ei portaikko; vertaa C1:n 30 cm -tasoihin.

## C5 Escortit vs capitalit

(a) niin escort-painotteinen kuin laillista (tykki- ja torpedovariantti), (b) noin puolet pisteistä escortteja, (c) vain capitaleja.

Tutkittu suure: escorttien osuus pisteistä (esc-%) ja capital/escort-runkomäärät.

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_escort_a_tykki` | a tykki | 1185 | Admiral (Ld 9) · Sword ×31 (6 laivuetta) | 0/31 | 31 | 0 | 0 | 124/0/0 | 0 | 0 | 62 | 31 | 25 | 1 | 9 | 100 |
| `ark_in_escort_a_torp` | a torpedo | 1180 | Admiral (Ld 9) · Cobra ×36 (6 laivuetta) | 0/36 | 36 | 0 | 0 | 36/0/0 | 72 | 0 | 36 | 36 | 30 | 1 | 9 | 100 |
| `ark_in_escort_b_tykki` | b tykki | 1165 | Admiral (Ld 9) · 3× Lunar · Sword ×15 (3 laivuetta) | 3/15 | 39 | 0 | 12 (12/0/0) | 96/0/0 | 18 | 0 | 36 | 21 | 20–25 | 1 | 9 | 45 |
| `ark_in_escort_b_torp` | b torpedo | 1180 | Admiral (Ld 9) · 3× Lunar · Cobra ×18 (3 laivuetta) | 3/18 | 42 | 0 | 12 (12/0/0) | 54/0/0 | 54 | 0 | 24 | 24 | 20–30 | 1 | 9 | 46 |
| `ark_in_escort_c` | c capitalit | 1180 | Admiral (Ld 9) · 6× Lunar | 6/0 | 48 | 0 | 24 (24/0/0) | 72/0/0 | 36 | 0 | 12 | 12 | 20 | 1 | 9 | 0 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_escort_a_tykki` (a tykki): 100 % escortteja: Admiral on escortilla (Fleets s. 11: "assigned to a ship").
* `ark_in_escort_a_torp` (a torpedo): vs `ark_in_escort_a_tykki`: p 1185→1180, escortit 31→36, hp 31→36, FP≤30 124→36, torpedot 0→72, turretit 62→36, kilvet 31→36, hitain 25→30, nopein 25→30. 100 % escortteja (Cobra 30 cm, 4+ panssari, 1 turret).
* `ark_in_escort_b_tykki` (b tykki): vs `ark_in_escort_a_tykki`: p 1185→1165, capitalit 0→3, escortit 31→15, hp 31→39, lanssit 0→12, FP≤30 124→96, torpedot 0→18, turretit 62→36, kilvet 31→21, hitain 25→20. 3 Lunaria + 15 Swordia.
* `ark_in_escort_b_torp` (b torpedo): vs `ark_in_escort_a_torp`: capitalit 0→3, escortit 36→18, hp 36→42, lanssit 0→12, FP≤30 36→54, torpedot 72→54, turretit 36→24, kilvet 36→24, hitain 30→20. 3 Lunaria + 18 Cobraa.
* `ark_in_escort_c` (c capitalit): vs `ark_in_escort_b_tykki`: p 1165→1180, capitalit 3→6, escortit 15→0, hp 39→48, lanssit 12→24, FP≤30 96→72, torpedot 18→36, turretit 36→12, kilvet 21→12, nopein 25→20. 6 Lunaria.

### Chaos

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_chaos_escort_a_tykki` | a tykki | 1180 | Chaos Warmaster (Ld 9) · Idolator ×24 (4 laivuetta) | 0/24 | 24 | 0 | 24 (24/0/0) | 0/48/0 | 0 | 0 | 48 | 24 | 30 | 1 | 9 | 100 |
| `ark_chaos_escort_a_torp` | a torpedo | 1180 | Chaos Warmaster (Ld 9) · Infidel ×27 (5 laivuetta) | 0/27 | 27 | 0 | 0 | 54/0/0 | 54 | 0 | 27 | 27 | 30 | 1 | 9 | 100 |
| `ark_chaos_escort_b_tykki` | b tykki | 1180 | Chaos Warmaster (Ld 9) · 3× Carnage · Idolator ×12 (2 laivuetta) | 3/12 | 36 | 0 | 12 (12/0/0) | 0/60/42 | 0 | 0 | 30 | 18 | 25–30 | 1 | 9 | 46 |
| `ark_chaos_escort_b_torp` | b torpedo | 1160 | Chaos Warmaster (Ld 9) · 3× Carnage · Infidel ×13 (3 laivuetta) | 3/13 | 37 | 0 | 0 | 26/36/42 | 26 | 0 | 19 | 19 | 25–30 | 1 | 9 | 45 |
| `ark_chaos_escort_c` | c capitalit | 1180 | Chaos Warmaster (Ld 9) · 6× Carnage | 6/0 | 48 | 0 | 0 | 0/72/84 | 0 | 0 | 12 | 12 | 25 | 1 | 9 | 0 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_chaos_escort_a_tykki` (a tykki): 100 % escortteja; Warmaster escortilla (kallein alus = mikä tahansa Idolator).
* `ark_chaos_escort_a_torp` (a torpedo): vs `ark_chaos_escort_a_tykki`: escortit 24→27, hp 24→27, lanssit 24→0, FP≤30 0→54, FP45 48→0, torpedot 0→54, turretit 48→27, kilvet 24→27. 100 % escortteja (Infidel: 2 torpedoa + FP 2).
* `ark_chaos_escort_b_tykki` (b tykki): vs `ark_chaos_escort_a_tykki`: capitalit 0→3, escortit 24→12, hp 24→36, lanssit 24→12, FP45 48→60, FP60 0→42, turretit 48→30, kilvet 24→18, hitain 30→25. 3 Carnagea + 12 Idolatoria.
* `ark_chaos_escort_b_torp` (b torpedo): vs `ark_chaos_escort_a_torp`: p 1180→1160, capitalit 0→3, escortit 27→13, hp 27→37, FP≤30 54→26, FP45 0→36, FP60 0→42, torpedot 54→26, turretit 27→19, kilvet 27→19, hitain 30→25. 3 Carnagea + 13 Infidelia.
* `ark_chaos_escort_c` (c capitalit): vs `ark_chaos_escort_b_tykki`: capitalit 3→6, escortit 12→0, hp 36→48, lanssit 12→0, FP45 60→72, FP60 42→84, turretit 30→12, kilvet 18→12, nopein 30→25. 6 Carnagea.

### Eldar Corsairs

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_eldar_escort_a_tykki` | a tykki | 1170 | Pirate Prince (+2 Ld) + One re-roll · Aconite ×19 (4 laivuetta) | 0/19 | 19 | 0 | 0 | 95/0/0 | 0 | 0 | 0 | holo ×19 | 20 (10–30) | 1 | +2 | 100 |
| `ark_eldar_escort_a_torp` | a torpedo | 1165 | Pirate Prince (+2 Ld) + One re-roll · Nightshade ×26 (5 laivuetta) | 0/26 | 26 | 0 | 0 | 26/0/0 | 52 | 0 | 0 | holo ×26 | 20 (15–30) | 1 | +2 | 100 |
| `ark_eldar_escort_b_tykki` | b tykki | 1170 | Pirate Prince (+2 Ld) + One re-roll · 2× Shadow · Solaris · Aconite ×9 (2 laivuetta) | 3/9 | 25 | 0 | 0 | 77/0/0 | 8 | 0 | 0 | holo ×12 | 20 (10–30) | 1 | +2 | 42 |
| `ark_eldar_escort_b_torp` | b torpedo | 1195 | Pirate Prince (+2 Ld) + One re-roll · 2× Shadow · Solaris · Nightshade ×13 (3 laivuetta) | 3/13 | 29 | 0 | 0 | 45/0/0 | 34 | 0 | 0 | holo ×16 | 20 (10–30) | 1 | +2 | 44 |
| `ark_eldar_escort_c` | c capitalit | 1175 | Pirate Prince (+2 Ld) + One re-roll · 5× Shadow | 5/0 | 30 | 0 | 0 | 60/0/0 | 20 | 0 | 0 | holo ×5 | 20 (10–25) | 1 | +2 | 0 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_eldar_escort_a_tykki` (a tykki): 100 % escortteja; Pirate Prince escortilla.
* `ark_eldar_escort_a_torp` (a torpedo): vs `ark_eldar_escort_a_tykki`: p 1170→1165, escortit 19→26, hp 19→26, FP≤30 95→26, torpedot 0→52. 100 % escortteja (Nightshade: 2 torpedoa + FP 1).
* `ark_eldar_escort_b_tykki` (b tykki): vs `ark_eldar_escort_a_tykki`: capitalit 0→3, escortit 19→9, hp 19→25, FP≤30 95→77, torpedot 0→8. 2 Shadowta + Solaris + 9 Aconitea.
* `ark_eldar_escort_b_torp` (b torpedo): vs `ark_eldar_escort_a_torp`: p 1165→1195, capitalit 0→3, escortit 26→13, hp 26→29, FP≤30 26→45, torpedot 52→34. 2 Shadowta + Solaris + 13 Nightshadea.
* `ark_eldar_escort_c` (c capitalit): vs `ark_eldar_escort_b_tykki`: p 1170→1175, capitalit 3→5, escortit 9→0, hp 25→30, FP≤30 77→60, torpedot 8→20. 5 Shadowta (ei Eclipsejä: hangaarit pidetään nollassa).

### Orkit

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | pomm. | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_ork_escort_a_tykki` | a tykki | 1180 | Ork Warlord + One extra re-roll · Onslaught attack ship ×32 (6 laivuetta) | 0/32 | 32 | 0 | 0 | 112/0/0~ | 0 | 0 | 0 | 32 | 32 | 20 | 2 | – | 100 |
| `ark_ork_escort_a_torp` | a torpedo | 1180 | Ork Warlord + One extra re-roll · Ravager attack ship ×28 (5 laivuetta) | 0/28 | 28 | 0 | 0 | 56/0/0 | 0 | 98~ | 0 | 56 | 28 | 20 | 2 | – | 100 |
| `ark_ork_escort_b_tykki` | b tykki | 1170 | Ork Warlord + One extra re-roll · 4× Kill kroozer · Onslaught attack ship ×14 (3 laivuetta) | 4/14 | 54 | 0 | 0 | 133/22/0~ | 0 | 0 | 0 | 18 | 18 | 20 | 2 | – | 42 |
| `ark_ork_escort_b_torp` | b torpedo | 1200 | Ork Warlord + One extra re-roll · 4× Kill kroozer · Ravager attack ship ×13 (3 laivuetta) | 4/13 | 53 | 0 | 0 | 110/22/0~ | 0 | 45.5~ | 0 | 30 | 17 | 20 | 2 | – | 43 |
| `ark_ork_escort_c` | c capitalit | 1195 | Ork Warlord + One extra re-roll · 4× Kill kroozer · Kroolboy · Hammer | 6/0 | 62 | 6~ | 0 | 136/41/0~ | 6 | 5.5~ | 0 | 9 | 8 | 20 | 2 | – | 0 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_ork_escort_a_tykki` (a tykki): 100 % escortteja; Warlord escort-laivueessa (s. 366: "ship or squadron").
* `ark_ork_escort_a_torp` (a torpedo): vs `ark_ork_escort_a_tykki`: escortit 32→28, hp 32→28, FP≤30 112→56, torpedot 0→98, turretit 32→56, kilvet 32→28. 100 % escortteja (Ravager: D6 torpedoa + gunz 2).
* `ark_ork_escort_b_tykki` (b tykki): vs `ark_ork_escort_a_tykki`: p 1180→1170, capitalit 0→4, escortit 32→14, hp 32→54, FP≤30 112→133, FP45 0→22, turretit 32→18, kilvet 32→18. 4 Kill Kroozeria + 14 Onslaughtia.
* `ark_ork_escort_b_torp` (b torpedo): vs `ark_ork_escort_a_torp`: p 1180→1200, capitalit 0→4, escortit 28→13, hp 28→53, FP≤30 56→110, FP45 0→22, torpedot 98→45.5, turretit 56→30, kilvet 28→17. 4 Kill Kroozeria + 13 Ravageria.
* `ark_ork_escort_c` (c capitalit): vs `ark_ork_escort_b_tykki`: p 1170→1195, capitalit 4→6, escortit 14→0, hp 54→62, hangaarit 0→6, FP≤30 133→136, FP45 22→41, pommitus 0→6, torpedot 0→5.5, turretit 18→9, kilvet 18→8. 4 Kill Kroozeria + Kroolboy + Hammer. Ilman battleshipejä capital-lista ei yllä 1160 p:hen (kroozerikatto 6 × 155 p); jokaisessa Orkkien battleshipissä on dorsal launch bayt (D3+1), joten tällä tasolla on hangaareja.

**Tekemättä jääneet tasot:** Ei mitään: 4 faktiota × (a tykki, a torpedo, b tykki, b torpedo, c).

**Tunnetut vinoumat:** (a)-listoissa komentaja istuu escortilla (laillista: "assigned to a ship", Fleets s. 11; Orkit "ship or squadron"). Escort-osuuden mukana muuttuu kerralla moni asia: hitit (escort 1 hp), turretit ja kilvet per hitti, nopeus, laivueiden määrä. Orkkien (c) sisältää Kroolboyn ja Hammerin dorsal launch bayt (~6) ja Hammerin torpedot. Eldarin (c) = 5 Shadowta, vain 30 hp.

## C6 Nova Cannon

0 / 1 / 2 / 3 / 4 Nova Cannonia, muu aseistus mahdollisimman sama.

Tutkittu suure: Nova Cannonien määrä.

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_hangaari_0` | (C2) 0 | 1175 | Admiral (Ld 9) · 5× Lunar · Sword ×5 (1 laivue) | 5/5 | 45 | 0 | 20 (20/0/0) | 80/0/0 | 30 | 0 | 20 | 15 | 20–25 | 1 | 9 | 15 |
| `ark_in_nova_1` | 1 | 1195 | Admiral (Ld 9) · Lunar [Nova] · 4× Lunar · Sword ×5 (1 laivue) | 5/5 | 45 | 0 | 20 (20/0/0) | 80/0/0 | 24 | 1 | 20 | 15 | 20–25 | 1 | 9 | 15 |
| `ark_in_nova_2` | 2 | 1180 | Admiral (Ld 9) · 2× Lunar [Nova] · 3× Lunar · Sword ×4 (1 laivue) | 5/4 | 44 | 0 | 20 (20/0/0) | 76/0/0 | 18 | 2 | 18 | 14 | 20–25 | 1 | 9 | 12 |
| `ark_in_nova_3` | 3 | 1200 | Admiral (Ld 9) · 3× Lunar [Nova] · 2× Lunar · Sword ×4 (1 laivue) | 5/4 | 44 | 0 | 20 (20/0/0) | 76/0/0 | 12 | 3 | 18 | 14 | 20–25 | 1 | 9 | 12 |
| `ark_in_nova_4` | 4 | 1185 | Admiral (Ld 9) · 4× Lunar [Nova] · Lunar · Sword ×3 (1 laivue) | 5/3 | 43 | 0 | 20 (20/0/0) | 72/0/0 | 6 | 4 | 16 | 13 | 20–25 | 1 | 9 | 9 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_hangaari_0` (0): Nova Cannon 0 -taso ON sama lista kuin C2:n hangaari 0 (5 Lunaria + 5 Swordia), ei kopiota.
* `ark_in_nova_1` (1): vs `ark_in_hangaari_0`: p 1175→1195, torpedot 30→24, Nova 0→1. 1 Lunarin torpedokeula -> Nova Cannon (yhteensä −6 torpedoa), Swordeja 5.
* `ark_in_nova_2` (2): vs `ark_in_nova_1`: p 1195→1180, escortit 5→4, hp 45→44, FP≤30 80→76, torpedot 24→18, Nova 1→2, turretit 20→18, kilvet 15→14. 2 Lunarin torpedokeula -> Nova Cannon (yhteensä −12 torpedoa), Swordeja 4.
* `ark_in_nova_3` (3): vs `ark_in_nova_2`: p 1180→1200, torpedot 18→12, Nova 2→3. 3 Lunarin torpedokeula -> Nova Cannon (yhteensä −18 torpedoa), Swordeja 4.
* `ark_in_nova_4` (4): vs `ark_in_nova_3`: p 1200→1185, escortit 4→3, hp 44→43, FP≤30 76→72, torpedot 12→6, Nova 3→4, turretit 18→16, kilvet 14→13. 4 Lunarin torpedokeula -> Nova Cannon (yhteensä −24 torpedoa), Swordeja 3.

**Tekemättä jääneet tasot:** AdMech jätettiin pois (pyyntö "jos helppoa"); IN riittää kysymykseen. Taso 5 (kaikki viisi Lunaria) olisi laillinen, mutta sitä ei pyydetty.

**Tunnetut vinoumat:** Lunarin Nova-vaihto korvaa keulan 6 torpedoa: Novat ja torpedot vaihtuvat yhdessä. Joka toinen taso vie yhden Swordin (−4 FP, −1 hp, −2 turrettia) pistetäytön takia.

## C7 Torpedot

Torpedomaksimi (Cobrat + torpedokeulat) vs sama laivasto minimitorpedoin keulavaihdoilla.

Tutkittu suure: torpedovahvuus.

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_torpedo_max` | max | 1200 | Admiral (Ld 9) · 2× Lunar · 4× Dauntless [torpedokeula] · Cobra ×10 (2 laivuetta) | 6/10 | 50 | 0 | 8 (8/0/0) | 66/0/0 | 56 | 0 | 18 | 18 | 20–30 | 1 | 9 | 25 |
| `ark_in_torpedo_mid` | keskitaso | 1200 | Admiral (Ld 9) · 2× Lunar · 4× Dauntless · Cobra ×10 (2 laivuetta) | 6/10 | 50 | 0 | 20 (20/0/0) | 66/0/0 | 32 | 0 | 18 | 18 | 20–30 | 1 | 9 | 25 |
| `ark_in_torpedo_min` | min | 1180 | Admiral (Ld 9) · 2× Lunar · 4× Dauntless · Sword ×8 (2 laivuetta) | 6/8 | 48 | 0 | 20 (20/0/0) | 88/0/0 | 12 | 0 | 24 | 16 | 20–25 | 1 | 9 | 24 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_torpedo_max` (max): 2 Lunaria + 4 Dauntlessia torpedokeulalla (Str 6) + 10 Cobraa.
* `ark_in_torpedo_mid` (keskitaso): vs `ark_in_torpedo_max`: lanssit 8→20, torpedot 56→32. Dauntlessien keula takaisin lansseiksi (3 lanssia per alus, 30 cm, ilmainen vaihto): −24 torpedoa, +12 lanssia. Cobrat ennallaan.
* `ark_in_torpedo_min` (min): vs `ark_in_torpedo_mid`: p 1200→1180, escortit 10→8, hp 50→48, FP≤30 66→88, torpedot 32→12, turretit 18→24, kilvet 18→16, nopein 30→25. Lisäksi Cobrat -> Swordit (8 vs 10 runkoa; Sword: FP 4, 2 turrettia, 5+ panssari, 25 cm). Jäljellä vain Lunarien 12 torpedoa (Nova-vaihto on C6:ssa).

**Tekemättä jääneet tasot:** Lunarien torpedoja ei poisteta min-tasolla: niiden ainoa vaihto on Nova Cannon, joka on C6:n muuttuja.

**Tunnetut vinoumat:** max→keskitaso vaihtaa Dauntlessien torpedot takaisin lansseiksi (+12 lanssia); keskitaso→min vaihtaa Cobrat Swordeiksi (10 → 8 runkoa, enemmän FP:tä ja turretteja, hitaampia).

## C8 Lanssit vs patterit

Sama faktio ja kantamaluokka; lanssipainotteinen vs patteripainotteinen (tyranid-escortit abeam: lanssi osuu aina 4+).

Tutkittu suure: lanssit vs patteri-FP samassa kantamaluokassa.

### Imperial Navy

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_in_lanssi_lanssi` | lanssit | 1160 | Admiral (Ld 9) · 5× Gothic · Firestorm ×4 (1 laivue) | 5/4 | 44 | 0 | 44 (44/0/0) | 8/0/0 | 30 | 0 | 18 | 14 | 20–25 | 1 | 9 | 14 |
| `ark_in_lanssi_seka` | seka | 1160 | Admiral (Ld 9) · 5× Lunar · Firestorm ×4 (1 laivue) | 5/4 | 44 | 0 | 24 (24/0/0) | 68/0/0 | 30 | 0 | 18 | 14 | 20–25 | 1 | 9 | 14 |
| `ark_in_lanssi_patteri` | patterit | 1185 | Admiral (Ld 9) · 5× Tyrant · Firestorm ×4 (1 laivue) | 5/4 | 44 | 0 | 4 (4/0/0) | 68/40/0 | 30 | 0 | 18 | 14 | 20–25 | 1 | 9 | 14 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_in_lanssi_lanssi` (lanssit): 5 Gothicia (30 cm lanssit 4+4, torpedot 6) + 4 Firestormia.
* `ark_in_lanssi_seka` (seka): vs `ark_in_lanssi_lanssi`: lanssit 44→24, FP≤30 8→68. 5 Lunaria (lanssit 2+2, FP 6+6) + 4 Firestormia.
* `ark_in_lanssi_patteri` (patterit): vs `ark_in_lanssi_seka`: p 1160→1185, lanssit 24→4, FP45 0→40. 5 Tyrantia (30 cm FP 6+6 ja 45 cm FP 4+4, torpedot 6) + 4 Firestormia. Tyrantin 4+4 on 45 cm: patteritaso ei ole puhdas 30 cm.

### Chaos

| id | taso | p | kokoonpano | cap/esc | hp | hang. | lanssit | FP ≤30/45/60 | torp. | Nova | turr. | kilvet | nopeus | rr | Ld | esc-% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `ark_chaos_lanssi_lanssi` | lanssit | 1160 | Chaos Warmaster (Ld 9) · 4× Murder [lanssivariantti] · 2× Acheron | 6/0 | 48 | 0 | 36 (0/20/16) | 0/44/0 | 0 | 0 | 14 | 12 | 25 | 1 | 9 | 0 |
| `ark_chaos_lanssi_patteri` | patterit | 1180 | Chaos Warmaster (Ld 9) · 4× Murder · 2× Hades | 6/0 | 48 | 0 | 16 (0/0/16) | 0/120/0 | 0 | 0 | 12 | 12 | 25 | 1 | 9 | 0 |

Sivuvaikutukset (mitattu muutos edelliseen tasoon + selitys):

* `ark_chaos_lanssi_lanssi` (lanssit): 4 Murderia lanssivariantilla (enintään 2 per 750 p tai osa, s. 279 -> 4) + 2 Acheronia.
* `ark_chaos_lanssi_patteri` (patterit): vs `ark_chaos_lanssi_lanssi`: p 1160→1180, lanssit 36→16, FP45 44→120, turretit 14→12. 4 perus-Murderia + 2 Hadesia (heavy cruiser -peili lanssilistalle). Hadesissa 60 cm lanssit 2+2 ja Murderissa keulalanssi 2.

**Tekemättä jääneet tasot:** Chaosilla ei keskitasoa: lanssi-Murder on rajattu neljään 1200 p:ssä (2 per 750 p tai osa, s. 279).

**Tunnetut vinoumat:** IN-patteritaso (Tyrant) on osin 45 cm (4+4), lanssitasot kokonaan 30 cm. Chaosin lanssilistan Acheronit tuovat 45 cm patterit ja patterilistan Hadesit 60 cm lanssit: peilikuvamainen epäpuhtaus kummassakin. Kaikilla IN-tasoilla samat 4 Firestormia ja 30 torpedoa.

## Muunnoksen approksimaatiot (koskevat näitä listoja)

Ei approksimaatioita.

Moottorin tila tässä haarassa (`js/engine.js` + `js/ai.js`): laivueet luetaan, komentajan re-rollit luetaan, Pirate Princen Ld +2 (ldAdd) luetaan, Warlordin boarding ×2 luetaan.

Muuta: Tau Orcien ja
Explorerien gravitic hookit tarkistetaan builderissa mutta ovat moottorissa vaikutuksettomia (Fleets s. 450: "no effect in
game terms"). Tau-listoissa ei ole yhtään gravitic launcheria, koska moottori ei tue sitä (puuttuisi profiilista).

## Savutesti

`node tests/arkkityypit.js --pelit 2 --vastustaja opp_tyranids,fb_opp_tyranids --kirjaa`: 70 listaa × 2 peliä per vastustaja, fleetengagement (siemenet 1–2, joka toisessa puolet vaihdettu).

| vastustaja | laivueita | pelejä | kaatumisia | keskeneräisiä | vuororaja täyttyi |
|---|---|---|---|---|---|
| `opp_tyranids` | 0 | 140 | 0 | 0 | 84 |
| `fb_opp_tyranids` | 4 | 140 | 0 | 0 | 84 |

`opp_tyranids` (js/builds.generated.js) on vanha rosteri ilman laivueita: sen escortit pelaavat yksittäin.
`fb_opp_tyranids` on sama 1200 p lista fleet builderin kautta laivueineen (tutkimus/listat/own_lists.builds.js).
Pelit olivat siemen siemeneltä identtiset kaikkia vastustajia vastaan: rosterien alukset ovat samat, ja tämän
haaran moottori ei vielä lue laivuejakoa (ks. yllä). Vertailu on valmiina vaiheen 2 moottorille.
Savutesti todistaa vain, että listat latautuvat ja pelaavat loppuun; tulokset eivät ole tutkimusdataa.

Moottorin pelinaikaisia approksimaatioita ei lauennut (vuororajaa lukuun ottamatta).

