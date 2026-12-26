# BFG-RL — itseoppiva tekoäly simulaattorin päälle

Tämä kansio on vahvistusoppimisympäristö (RL) BFG-simulaattorille. Idea on esisuunnitelman
mukainen: **raskas koulutus Pythonilla ja GPU:lla, kevyt valmis agentti puhtaalla
JavaScriptillä simulaattorin sisällä** — sama verkko pelaa sekä koulutuksen rulla-ajot että
lopulliset miljoonien pelien analyysiajot ilman GPU:ta tai hakupuuta.

Tila ja seuraavat askeleet: [`../handoff/13_RL_YMPARISTO.md`](../handoff/13_RL_YMPARISTO.md).

## Arkkitehtuuri yhdellä kuvalla

```
   Python-oppija (rl/py, PyTorch, GPU)                Node-työläiset × N (rl/js, puhdas JS)
   ┌──────────────────────────────┐   painot .bfgw   ┌──────────────────────────────────┐
   │ train.py                     │ ───────────────► │ worker.js                        │
   │  BC (opettajan jäljittely)   │                  │  stages.js: vaihe → Game-opts    │
   │  PPO (self-play + liiga)     │ ◄─────────────── │  rl_hooks.js: koukut + tallennin │
   │  arviointi vs opettaja       │  trajektorit     │  features.js: tila → luvut       │
   └──────────────────────────────┘    .bfgt         │  policy.js: MLP eteenpäin        │
                                                     │  js/engine.js + js/ai.js (koukut)│
                                                     └──────────────────────────────────┘
```

Moottoria ei ole kirjoitettu uudelleen. `js/ai.js` sai kolme **koukkua**
(`BFGAI.hooks.move / target / brace`): kun koukku on asetettu, se saa heuristiikan
laskeman **laillisten ehdokkaiden joukon** ja heuristiikan oman valinnan (opettajan
nimiö), ja palauttaa valitun ehdokkaan. Ilman koukkua kaikki on bitilleen ennallaan
(`tests/baseline.js` PASS). Koukut eivät kuluta moottorin noppia — politiikan otannalla
on oma mulberry32-virta.

### Päätökset, jotka verkko tekee

| Päätös | Ehdokkaat | Mistä | Opettajan nimiö |
| ------ | --------- | ----- | --------------- |
| liike (käännös × matka × erikoiskäsky) | `rankedPlans` 10–100 kpl | `planMove` kohta 3 | heuristiikan `best` |
| aseen kohde | kantaman ja kaaren alukset | `pickTarget` | heuristiikan valinta |
| Brace for Impact | ei / kyllä | `wantsBrace` | heuristiikan päätös |
| torpedot (v2) | kaaren lailliset kohteet + pidätys | `torpedoPlan` | heuristiikan kohde |
| hyökkäyskoneiden kohde (v2) | kohteet < 80 cm | `craftPlan`, `doctrineCraftPlan` | heuristiikan kohde |
| boardaus kontaktissa (v2) | ei / boardaa | `planMove` kohta 1 | heuristiikan `worth` |
| rammaus (v2) | ei / rammaa keulan kohde | `planMove` kohta 2 | heuristiikan `take` |
| irtautuminen (vaihe 2) | jää / irtautuu | `wantsDisengage`: vetäytymisliike (`planMove`) ja Ld-testi (`disengagePhase`) | heuristiikan päätös |
| Reload Ordnance (vaihe 2) | ilman / Reload | `planMove` kohta 4 (käskyn jälkikorjaus) | `fixOrder` |
| Nova Cannonin kohde (vaihe 2) | lailliset kohteet (≥ 2) | `novaAim` | heuristiikan kohde |
| hyökkäyskoneiden tehtävä ja kokoonpano (vaihe 2b) | kokonaiset laukaisusuunnitelmat: opettajan, isku, isku saattajineen, CAP, torjunta (doktriinipolulla tilat cap / intercept / strike / mines) | `craftPlan`, `craftPlanDoctrine` | opettajan suunnitelma (ehdokas 0) |

Vaiheen 2 tyypit (18.10.2026) kysytään vain, kun päätös on todellinen: irtautuminen kun doktriini on
`disengage 'auto'`, yritys ei ole sääntöjen pakottama (RB s. 57) ja yksikössä on crippled-alus,
escort-laivue on menettänyt jäsenen tai laivasto on menettänyt ≥ 25 % pisteistään (tai opettaja haluaa
irtautua); Reload kun ordnance on laukaistu, käsky on mahdollinen eikä liikkeellä ole muuta käskyä
kuin Lock On. Sama yksikkö kysytään saman vuoron samassa vaiheessa kerran. 1200 p FE -pelissä
(opettaja molemmin puolin, `node rl/js/paatoslaskuri.js 60 s4_fe1200_v4`): irtautuminen 87 / peli
(opettaja kyllä 19 %), Reload 11 / peli (kyllä 93 %), koneiden tehtävä 20 / peli (3,8 vaihtoehtoa), Nova harvoin.
Koneiden vaihtoehdot rakennetaan ilman koukkuja, ja iskun kohde on aina opettajan (koukun `craft`) kohde.
Kestävyystesti `node rl/tests/uudet_koukut.js` (satunnaispolitiikka kaikilla tyypeillä, vanhat painot eivät tee uusia päätöksiä).

**Painojen osaamat tyypit:** painotiedoston `meta.dtypes` (puuttuu = 7, vaiheen 1 verkot). Tyypit, joita
painot eivät osaa, päättää opettaja myös politiikan puolella (`rl_hooks.js trainedDtypes`, selaimessa
`BFGRL.knows`). Vanhat painot pelaavat siis kuten ennen. Tällaisia päätöksiä ei tallenneta PPO-dataan
(niillä ei ole politiikan logp:tä), paitsi BC-tislauksessa (`recordForced`).

**Uuden tyypin opetus valmiille verkolle (tislaus):** `train.py --init-weights <mestari> --bc-mode distill`
pelaa aloituspainoilla argmax molemmin puolin; vanhat tyypit valitsee verkko, uudet opettaja, ja nimiö on
toteutunut valinta. BC opettaa siis uudet tyypit opettajalta ja pitää vanhat ennallaan, minkä jälkeen PPO
jatkaa kaikilla yhdellätoista tyypillä (`meta.dtypes` = 11).

Heuristiikalle jäävät yhä: liikejärjestys, koneiden aaltojen jako doktriinitilan sisällä, Lock On -käskyn
pudotus, Ld-uusinnat ja hive-presetin ajoitus. Jokainen niistä laajenee samalla kaavalla.

### Pelitilan numeerinen esitys (`rl/js/features.js`, FEATURE_VERSION 4)

Piirreversio 4 (19.10.2026) lisäsi taulukoiden loppuun lataustilat, brace-lukon, laivuejäsenyyden, Ld:n, maaston ja
blast markerit (SHIP_F 36, GLOB_F 120, CAND_F 48). Uudet piirteet lisätään AINA loppuun: vanhemmat verkot lukevat
oman etuliitteensä (painotiedoston dims), joten ne pelaavat bitilleen kuten ennen ja kelpaavat tislauksen tuottajiksi.

- `glob[104]` — tilanne päättävän aluksen näkökulmasta: päätöstyyppi (0–2 kohdissa 0–2,
  3–6 kohdissa 96–99, 7–9 kohdissa 100–102), vuoro, vaihe, VP-ero, laivastojen kunto, ordnance, ego-aluksen tila,
  lähin vihollinen, faktiot, kaksi päätöskohtaista lisälukua (94–95).
- `ships[n×28]` — jokainen muu elossa oleva alus egon koordinaatistossa (DeepSets-pooli
  verkossa: keskiarvo ⊕ maksimi, joten alusten määrä on vapaa).
- `cands[n×40]` — jokainen ehdokas: liikkeelle käsky, matka, loppuasema, heuristiikan
  pisteet ja sen osat (`off/def/closest`); kohteelle etäisyys, kunto, odotetut osumat,
  panssari, arvo; bracelle odotettu vahinko ja seuraukset; ordnance-kohteelle turretit,
  lähestyminen, vuorot perille, omat alukset radalla; boardaukselle/rammaukselle
  odotusarvo, Ld-läpäisy ja molempien kunto.

Kaikki luvut ovat välillä [−1, 1]. Indeksikartat ovat tiedoston kommenteissa; ne ovat osa
painotiedoston sopimusta (`FEATURE_VERSION`).

### Verkko (`rl/js/policy.js` = `rl/py/bfg_rl/model.py`)

64 162 parametria: alus-MLP 28→48→48, pooli, globaali 192→128→128, arvopää 128→64→1,
ehdokaspää `logit_i = w·ReLU(Wc·c_i + Wh·h + b)`. Politiikka on softmax ehdokkaiden yli,
joten laittomia toimintoja ei ole. Eteenpäinlasku JS:ssä **0,2 ms / päätös** (mitattu),
pariteetti PyTorchiin 2·10⁻⁶ (`rl/py/verify_parity.py`).

Painotiedosto `.bfgw`: `'BFGW' | u32 | otsikko-JSON | float32`. Trajektoritiedosto
`.bfgt`: pakatut vaihtelevan pituiset päätökset offset-vektoreilla (ks. `rl_hooks.js`).

**Vaihe 3 (19.10.2026): verkon koko on painotiedostossa.** Piilokerrosten koot (`SHIP_H`, `H`, `CAND_H`, `VAL_H`)
luetaan otsikon `dims`-kentästä sekä JS:ssä (`Policy.fromBytes`, `layersFor`) että PyTorchissa (`PolicyNet(dims)`,
`import_weights`); syötemitat ovat piirteiden sopimus. Isompi verkko syntyy tislaamalla:

```bash
python -u rl/py/train.py --run rl_data/runs/<ajo> --stage s4_fe1200_v4 --dims 2x --distill-from <mestari.bfgw> --bc-soft --bc-games 1000 --bc-epochs 10
```

`--distill-from` pelaa mestarin argmaxilla molemmin puolin ja opettaa uuden verkon; `--bc-soft` tallentaa mestarin
koko todennäköisyysjakauman jokaiselle ehdokkaalle (`cand_p` BFGT:ssä) ja tislaa sen (ristientropia pehmeisiin
kohteisiin). Mitattu: 2x-verkko 225 090 parametria, pariteetti 1,3·10⁻⁵ (`verify_parity.py --dims 2x`), 0,83 ms
päätöstä kohti (1x: 0,30 ms), koko pelin kesto vuoroa kohti noin +25 %.

## Kansiot ja tiedostot

```
rl/
├── LUEMINUT.md            tämä
├── configs/stages.json    opetussuunnitelman vaiheet (s1_duel … s4_fe1200)
├── js/
│   ├── policy.js          verkko, painojen luku, softmax-otanta, oma RNG
│   ├── features.js        piirteet (glob / alukset / ehdokkaat)
│   ├── rl_hooks.js        koukut, tallennin (BFGT), playGame
│   ├── stages.js          vaihe → Game-opts (parit, rosterit, osajoukot, doktriini v3)
│   ├── worker.js          Node-työläinen (JSON-rivit stdin/stdout)
│   ├── forward_dump.js    pariteettitarkistuksen apuri
│   ├── katso.js           pistokoe: yksi peli politiikalla, poikkeamat opettajasta merkittynä
│   ├── matsi_rl.js        kaksi rosteria vastakkain agentilla (tools/matsi.js:n neljä voittoehtoa)
│   ├── browser_hooks.js   selaimen kevyt koukkukerros (argmax)
│   └── tee_selainpaketti.js  → js/rl_policy.generated.js (painot base64)
├── py/
│   ├── train.py           BC → PPO → arviointi → tallennukset (jatkettava)
│   ├── evaluate.py        politiikka vs opettaja/satunnainen/toinen politiikka
│   ├── league.py          round robin -liiga Wilsonin väleillä
│   ├── matrix.py          rosterien voittomatriisi agentilla (tasapainoanalyysin runko)
│   ├── report.py          ajon yhteenveto log.jsonl:sta
│   ├── per_faction.py     yleistyminen: agentti rosterilla X vs opettaja, verrattuna opettaja X vs opettaja
│   ├── bench.py           pelit/s agentilla ja opettajalla (miljoonan pelin aika-arvio)
│   ├── robust.py          tasapainojärjestyksen kestävyys usean matriisin (ohjaimen) yli
│   ├── export_onnx.py     ONNX-vienti + onnxruntime-tarkistus
│   ├── verify_parity.py   JS vs PyTorch -pariteetti
│   └── bfg_rl/            model, weights, traj, rewards (GAE), learn (BC+PPO), workers (pooli), common
└── tests/rl_smoke.js      savutesti: koukut pois = sama sormenjälki, piirteet, tiedostot, vaiheet
```

Python-ympäristö **ei ole repossa**: `rl_data\venv` (torch 2.11 + cu128, numpy, onnx,
onnxruntime). Ajot ja painot: `rl_data\runs\<ajo>\`. F: on Google Drive -synkattu ja
lähes täynnä, joten sinne ei kirjoiteta trajektoreita.

## Ajaminen

Kaikki komennot simulaattorikansiosta (`simulaattori/`).

```bash
node rl/tests/rl_smoke.js
```

```bash
python rl/py/verify_parity.py
```

Koulutus (vaihe 1, 1 vs 1 risteilijät; BC 3000 opettajapeliä → PPO 400 iteraatiota):

```bash
python -u rl/py/train.py --run rl_data/runs/s1_duel --stage s1_duel --workers 10 --bc-games 3000 --bc-epochs 12 --iters 400 --games 512 --eval-every 10 --eval-games 400
```

Arviointi (argmax, puolet vaihtuvat, 1000 peliä):

```bash
python rl/py/evaluate.py --weights rl_data/runs/s1_duel/weights/best.bfgw --stage s1_duel --games 1000
```

Liiga:

```bash
python rl/py/league.py --stage s1_duel --games 200 teacher random rl_data/runs/s1_duel/weights/best.bfgw
```

Voittomatriisi agentilla (analyysiajon runko; `--ctrl teacher` vertailuksi, `--metric winner` VP:n mukaan):

```bash
python rl/py/matrix.py --weights rl_data/runs/v2_s4_fe1200/weights/best.bfgw --games 100 --workers 12 --out rl_data/runs/matrix_v2.json
```

Ajon yhteenveto lokista (`--md` Markdown-taulukkona):

```bash
python rl/py/report.py rl_data/runs/v2_s1_duel rl_data/runs/v2_s2_default --md
```

Seuraava vaihe edellisen painoista (siirto-oppiminen BFG:n sisällä; BC ajetaan silti uuden vaiheen opettajadatalla):

```bash
python -u rl/py/train.py --run rl_data/runs/s2 --stage s2_default --init-weights rl_data/runs/s1_duel/weights/best.bfgw --bc-games 2000 --iters 300 --games 384
```

`--run`-kansion `status.json` ja `log.jsonl` kertovat tilanteen; `train.out` on konsoliloki
kun ajo on käynnistetty taustalle. Ajo jatkuu samasta kohdasta, kun se käynnistetään
uudelleen samaan `--run`-kansioon.

## Palkkio ja oppiminen

- Terminaali: voitto +1 / tappio −1 / tasapeli 0 skenaarion omalla VP-laskennalla
  (`result.winner`), plus `--margin` × VP-ero skaalattuna [−1, 1].
- Muotoilu: `--shape` × (VP-eron muutos päätösten välillä) — potentiaalipohjainen, joten se
  ei muuta optimia vaan tihentää signaalia.
- GAE (γ = 1, λ = 0,95) pelin sisällä puolittain. Molempien puolten päätökset ovat
  dataa, kun molemmat pelaavat samalla politiikalla (self-play).
- PPO: clip 0,2, entropiabonus 0,01, arvopää MSE, KL-katkaisu 0,03/epookki.
- Vastustajajako `--opponent mix`: 50 % nykyinen itse, 30 % opettaja, 20 % vanhat
  tilannevedokset (liiga, `--snapshot-every`). Tämä pitää politiikan pelaamassa myös
  opettajan tyyliä vastaan eikä vain omaa peiliään.

### Mitatut tulokset (17.–18.10.2026)

Argmax-politiikka vs opettaja (preset v3), **tuoreet siemenet**, puolet ja ohjaimet vaihtuvat,
tasapeli = 0,5. Seulan (240–400 peliä) parhaat luvut ovat 4–9 pp liian korkeita (voittajan
kirous), joten tähän on kirjattu vain erillisen 600–1000 pelin arvioinnin luvut.

| vaihe | laivastot | BC-politiikka | v1 (3 koukkua) | v2 (7 koukkua) |
| --- | --- | --- | --- | --- |
| s1_duel | 1 vs 1 risteilijä, Cruiser Clash | 44,9 % | 65,4 % [62,4–68,3] | (seula 67–72 %) |
| s2_default | 500 p AdMech vs Orkit | 51,2 % | 62,4 % [59,3–65,3] | (seula 60–65 %) |
| s3_subsets | kaikki 11 rosteria, 600 p osajoukot | 48,5 % | 61,5 % [58,5–64,5] | 63,8 % [60,7–66,7] |
| s4_fe1200 | kokonaiset 1200 p rosterit, Fleet Engagement, laivueet, re-rollit | 43–45 % | 300 it: 56,3 % [52,3–60,3] · 600 it: 61,4 % [57,5–65,2] | 300 it: 58,9 % · 900 it: 66,2 % · **1500 it: 71,9 % [69,0–74,6]** (1000 peliä) |
| s4 AdMech vs Orkit | 1200 p Fleet Engagement, ensimmäinen tutkimusmatchup | | | 900 it: 72,0 % [68,3–75,4] |

Vaiheen 1 politiikka (it1500): `rl/weights/v2_it1500.bfgw` (= `rl_data/runs/v2_s4_fe1200/weights/final.bfgw`).
**Nykyinen mestari (20.10.2026 klo 15.40): E4 it3109** `rl/weights/e4_it3109.bfgw` = `js/rl_policy.generated.js`:
kaksinkertainen verkko (225 090 parametria, SHIP_H 96, H 256, CAND_H 128, VAL_H 128), 11 päätöstyyppiä, pehmeästi tislattu
E3:sta ja koulutettu 2454 + 655 PPO-iteraatiota v5:ssä. Opettajaa vastaan v5:ssä 72,85 % [70,0–75,5] (1000 peliä), suora ottelu
E3:a vastaan 60,6 % [56,6–64,4] (600 peliä), vahingot 0,09 per peli, 10,9 peliä/s 12 työläisellä (E3 13,3).

Edellinen mestari: E3 it1953 `rl/weights/e3_it1953.bfgw` = `js/rl_policy.generated.js`:
11 päätöstyyppiä (vaihe 2), tislattu E1:stä ja koulutettu 14 h PPO:lla. Samoilla 1000 siemenellä opettajaa vastaan v4:ssä
71,25 % [68,4–74,0] ja v5:ssä 70,85 % [68,0–73,6]; suora ottelu E1:tä vastaan 58,3 % [54,4–62,2] (600 peliä).
Edellinen mestari E1 it2290 (7 tyyppiä): 69,75 % opettajaa (v4) vastaan, 55,25 % it1500:aa vastaan; sama jatko tuoreella
Adamilla ja tyhjällä liigalla heikensi verkkoa 64,3 %:iin.
Seulan paras (it520) oli tuoreilla siemenillä 63,5 %, viimeinen iteraatti 66,2 %: valitse lopullinen painotiedosto aina
erillisellä arvioinnilla, ei seulan luvulla.

Yleistyminen rosteria kohti (`per_faction.py`, 200 peliä/rosteri): agentti parantaa jokaista rosteria opettajaan verrattuna,
eniten Dark Eldaria (+29 pp), Eldaria (+23), Tauta (+20) ja AdMechia (+14), vähiten Orkkeja ja opp tyranideja (+6).
Nopeus (`bench.py`, 12 työläistä): politiikka molemmin puolin 11,8 peliä/s (1200 p FE, 362 päätöstä/peli, 0,55 ms/päätös
piirteineen), opettaja 27,9 peliä/s → miljoona peliä 24 h vs 10 h. Piirteiden laskenta on 2/3 lisäajasta.

Havaintoja: BC-jäljittely osuu opettajan liikkeisiin 95–100 %:sti mutta häviää opettajalle,
koska pienet virheet kasautuvat (1200 p pelissä 265 päätöstä); PPO nostaa sen opettajan
yläpuolelle kaikissa vaiheissa. Isoissa peleissä käyrä nousi vielä 300 → 600 iteraation
välillä, joten lisäkoulutus kannattaa. Pistokokeissa (`katso.js`) politiikka käyttää Lock Onia
siellä missä opettaja seisoo Burn Retrosilla, jakaa tulen eri kohteille ja bracea vähemmän.
Yksi tarkistettava asia on kirjattu handoff/13:een (reuna-ansan hyväksyminen pelin lopussa).
Tarkempi tila ja ajokohtaiset luvut: handoff/13.

### Muistivaraus (21.10.2026)

Koneen varattavan muistin katto (RAM + 4 Gt sivutus = 35,9 Gt) täyttyy työpöytäohjelmista, jolloin koulutuksen 100–150 Mt:n
varaukset epäonnistuvat. `train.py --muistivaraus 3` (oletus, Gt; `rl/py/bfg_rl/muisti.py`) varaa ajon ajaksi commit-puskurin,
joka ei kuluta fyysistä RAM:ia, vapauttaa sen juuri ennen muistia vaativaa vaihetta ja ottaa sen heti takaisin. Ajon jalanjälki
pysyy noin 7,5 Gt:ssa (käyttäjän raja 10 Gt). `--muistivaraus 0` poistaa varauksen.

### Yleistys: maasto, laajat listat, Elo ja katselmus (19.10.2026)

```bash
BFG_EXTRA_BUILDS=tutkimus/listat/satunnaiset_1200.builds.js python -u rl/py/train.py --run rl_data/runs/<ajo> --stage s5_yleinen_v5 --distill-from <mestari.bfgw> --bc-soft --dims <mestarin piilokoko>
```

`s5_yleinen_v5` arpoo jokaiselle pelille osavaiheen: omat rosterit avoimella pöydällä (`s4_fe1200_v5_koti`), omat rosterit
satunnaisella maastolla (`s4_fe1200_v5_maasto`) tai kaikki 91 rosteria (`s4_fe1200_v5_laaja`, vaatii BFG_EXTRA_BUILDS).
`rosters: 'home'` rajaa omiin rostereihin, vaikka laajat listat olisi ladattu.

**Orkkien parhaat buildit (22.10.2026).** Orkkitutkimuksen (`tutkimus/orkit`, viides ajo) 1200 p:n voittajat ovat omassa
tiedostossaan `rl/configs/orkit_paras.builds.js` (generaattori `node rl/tee_orkit_paras.js`): O1200_0128 = Warlord
[+2 re-rollia, Maniac Gunners] hulkilla + 6 Rokia, ja BASE_w_1200 = 2 Warlordia, hulk, 5 Rokia ja 3 Brutea. Vaihe
`s4_fe1200_v5_orkit` asettaa toiselle puolelle orkkibuildin (`rostersA`) ja toiselle oman rosterin (`rostersB: "home"`).
Puolet vaihtuvat joka toisessa pelissä, joten agentti pelaa sekä orkkeja että niitä vastaan. `s5_yleinen_v5b` = 30 % koti
+ 30 % maasto + 25 % laajat + 15 % orkit. Molemmat tiedostot ladataan yhdessä (Windowsissa erotin `;`):

```bash
BFG_EXTRA_BUILDS="tutkimus/listat/satunnaiset_1200.builds.js;rl/configs/orkit_paras.builds.js" python -u rl/py/evaluate.py --weights <painot.bfgw> --stage s4_fe1200_v5_orkit --games 400 --per-list "O1200_|BASE_w"
```

`--per-list REGEX` erittelee pelit sen mukaan, pelasiko agentti listalla vai sitä vastaan. Kun orkkitiedosto on ladattu,
`s4_fe1200_v5_laaja` ('all') sisältää myös nämä kaksi listaa (93 rosteria). 750/1500 p:n voittajat jätettiin pois, koska
ne päätyisivät 1200 p:n listojen joukkoon.

Saturoitumaton mittari mestareiden välille:

```bash
python rl/py/league.py --stage s4_fe1200_v5 --games 300 --workers 8 --out rl_data/liiga.json teacher rl/weights/v2_it1500.bfgw rl/weights/e1_it2290.bfgw rl/weights/e3_it1953.bfgw
```

```bash
python rl/py/elo.py rl_data/liiga.json
```

Järjestelmällinen katselmus (pelaako agentti järjenvastaisesti), poikkeavimmat pelit uusintaan `katso.js --i=<i> --puoli=<X>`:

```bash
node rl/js/katselmus.js 220 s4_fe1200_v5 --painot=rl/weights/e3_it1953.bfgw
```

### Tiukka reunasuoja ja preset v5 (19.10.2026)

Koulutettu verkko ajoi aluksia reunan tuntumaan, josta odottamattomat tapahtumat veivät ansaan: vahingot it1500 0,14 →
E3 0,30 per peli v4:ssä. Preset `v5` = v3 + `edgeSafe: 'strict'`: täysin turvalliset suunnitelmat porrastetaan
lisämarginaaleilla 12 / 20 / 30 cm (`EDGE_STRICT` ai.js:ssä), ja valinta näkee vain suurimman marginaalin tason (keskellä
pöytää kaikki läpäisevät). E3 0,30 → 0,10 ja heuristiikka 0,04 → 0,02 per peli; pelivoima ennallaan (v5 vs v4 51,2 %).
Käyttöliittymät käyttävät v5:tä 19.10. alkaen, ja koulutus jatkuu vaiheessa `s4_fe1200_v5`.

### Reunasuoja ja preset v4 (18.10.2026)

Preset `v4` = v3 + doktriinikytkin `edgeSafe: 'on'`: liikkeen valinta (heuristiikka, RL-koukku ja taitovirhe) näkee vain
suunnitelmat, joiden turvataso on korkein. Turvataso simuloi neljä pakollista minimiliikettä keskustaa kohti kääntyen
(`edgeEscapeStep` ai.js:ssä, marginaali 4 + 6 cm) ja ottaa huomioon käskyn epäonnistumisen, All Ahead Fullin arvotun
lisämatkan ja blast markerin hidastuksen. Vetäytyvä alus (pistetilanteeseen perustuva irtautuminen, RB s. 56) ei suodatu.
Vahingossa pöydältä ajautuneet 1200 p pelissä: heuristiikka 0,17 → 0,05, neuroverkko 0,84 → 0,14 per peli; pelivoima ennallaan
(v4 vs v3 50,5 %). Mittarit:

```bash
node rl/js/vahingot.js 240 s4_fe1200_v4 --ohjain=policy --painot=rl_data/runs/v2_s4_fe1200/weights/final.bfgw
```

```bash
python rl/py/doctrine_duel.py --a v4 --b v3 --games 800 --workers 6
```

Koulutus ja arviointi käyttävät yhä vaihetta `s4_fe1200` (v3), jotta aiemmat luvut ovat vertailukelpoisia; `s4_fe1200_v4` on v4-versio.

### Suppea Monte Carlo E4:llä (20.10.2026)

55 rosteriparia × 200 peliä, 1200 p FE, preset v5, voitto tuhottujen pisteiden mukaan, E4 molemmin puolin ja opettaja v5 samoilla
siemenillä (`rl_data/runs/mc_suppea_20261020/`). Voima opettaja → agentti: Necrons 91,5 → 91,0, Chaos 78,3 → 68,3, Tau 71,8 →
71,8, opp tyranids 63,1 → 52,5, SM 58,7 → 61,3, own tyranids 46,7 → 47,5, Orkit 46,5 → 21,6, Bastion 37,2 → 32,9, Dark Eldar
12,9 → 44,9, AdMech 23,6 → 25,9, Eldar 19,6 → 32,4. Spearman 0,83 (opettaja v5 vs E4) ja 0,96 (E4 vs it900): agenttien järjestys
on vakaa. Taitava pelaaja nostaa kite-laivastoja ja laskee lähitaistelulaivastoja; orkkien romahdus voi olla myös agentin
heikkous, joten luku raportoidaan yhden agentin tuloksena.

```bash
python rl/py/matrix.py --weights rl/weights/e4_it3109.bfgw --games 200 --workers 8 --doctrine v5 --out rl_data/runs/matrix_e4_v5.json
```

### Tasapainotutkimus agenteilla: mikä on kestävää

Neljä voittomatriisia samoilla siemenillä (55 paria × 100 peliä, 1200 p Fleet Engagement): opettaja v3, yleisagentti it1500 sekä
siitä hienosäädetyt aggressiivinen ja puolustava agentti (`--reward-style`). `robust.py` vertaa niitä.

- **Kestävät** (sija pysyy samassa kolmanneksessa kaikilla ohjaimilla): Necrons 1., Chaos 2.–3., Space Marines 4.–5.,
  own tyranidit 6., Bastion 8., Eldar 10., AdMech 9.–11.
- **Riippuvat pelaajasta:** Tau nousee 63 → 76–78 ja Dark Eldar 15 → 35–40, kun liike on opittu; opp tyranidit laskevat
  66 → 51–55 ja Orkit 47 → 28–36. Tyranidit vs Eldar vaihtaa voittajaa (opettajalla tyranidit 61–80 %, agenteilla 20–50 %).
- Agenttien keskinäinen liiga on 47–53 % (400 peliä/pari), eli 147 iteraation tyylihienosäätö ei vielä tuottanut aidosti
  erilaisia pelaajia. Aidosti riippumattomat agentit vaativat koko ketjun eri siemenellä tai pidemmän tyylikoulutuksen.

Tulkinta: opettaja-heuristiikka aliarvioi nopeat kite-laivastot ja yliarvioi lähitaistelulaivastot. Tämä on agenttien peliä,
ei ihmispelin ennuste; tiedostot `rl_data/runs/matrix_*.json`, `league_styles.*`, `robust_styles.txt`.

## Mitä esisuunnitelman vaatimuksista on toteutettu

| Vaatimus | Toteutus |
| -------- | -------- |
| pelitilan numeerinen esitys | `features.js` (glob + alusjoukko + ehdokkaat) |
| `legal_actions(state)` | heuristiikan ehdokasjoukot koukkujen kautta (liike/kohde/brace) |
| `step(action)` | moottori ajaa; koukku palauttaa valinnan (käänteinen ohjaus: moottori kysyy) |
| `clone(state)` | kokeiltu: `rl/js/clone_poc.js` — `Game.snapshot()` vuoron alussa → `new Game(siemen2, { scenario })`, 20 rulla-ajoa 22 ms/rulla (Cruiser Clash; FE:n laivueet vaativat laajennuksen) |
| satunnaisuuden hallinta | moottorin siemen + politiikan oma RNG-virta; samat siemenet toistuvat |
| pelituloksen laskenta | `gameRecord` (VP, tuhotut pisteet, vuorot) → `rewards.py` |

## Rajaukset ja ansat

- Koukut kattavat kolme päätöstä. Boarding/rammaus-valinnat (planMove kohdat 1–2) ja
  ordnance-suunnitelmat ovat yhä heuristiikan: kun vertaat "AI vs opettaja", vertaat
  liikettä, kohteenvalintaa ja bracea heuristiikan muun pelin päällä.
- `s3_subsets` arpoo rosterista osajoukon pisterajaan — ne eivät ole laillisia listoja
  (listasäännöt), vain opetussuunnitelman välivaihe. Tasapainoväitteisiin käytetään vain
  kokonaisia rostereita (`s4_*`).
- Cruiser Clashissa AdMech saa 0 p transportin (Quest for Knowledge) — se näkyy
  piirteissä aluksena.
- Trajektoritiedostot ovat isoja (~4,5 kt/päätös). 1200 p peli tuottaa ~500 päätöstä.
  `train.py` poistaa ne iteraation jälkeen (`--keep-traj` säilyttää).
- Työläiset pitävät 16 ytimestä `--workers` kpl; käyttäjän selatessa ≤ 8.
