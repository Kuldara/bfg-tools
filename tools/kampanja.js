'use strict';

/**
 * Monisäikeinen kampanja-ajuri: ajaa koetiedoston solut (lista vs lista x
 * doktriinivariantti) worker_threads-poolilla ja keraa DIAGNOSTIIKKAA, ei vain
 * voittoprosenttia.
 *
 *   node tools/kampanja.js <koe.json> [--workers N] [--seeds N] [--cells id1,id2]
 *                          [--force] [--out <tutkimus-juuri>] [--tyranidit hive|auto]
 *                          [--seed-start N] [--irtautuminen auto|never] [--pystytys together|spread]
 *
 *   --workers N   työläisten määrä (oletus min(12, cpu-ytimet - 2))
 *   --seeds N     ylikirjoittaa kaikkien solujen siemenmäärän
 *   --cells a,b   ajaa vain nämä solut (muut jäävät tulostiedostoon sellaisinaan)
 *   --force       ajaa solut uudelleen vaikka config-tiiviste ja moottori täsmäävät
 *   --out dir     tulosten juurikansio (oletus tutkimus/; sisältää tulokset/ ja raaka/)
 *   --tyranidit p E4b: tyranidipuolten preset kaikissa soluissa (ylikirjoittaa kokeen
 *                 tyranidPreset-avaimen; ks. alla). 'hive' on presetin valinta, ei
 *                 suositus: hive ei ole autoa vahvempi own listoja vastaan (E4b-korjaus).
 *   --seed-start N ensimmäinen siemen kaikissa soluissa (ylikirjoittaa seedStartin);
 *                 hyväksymisehdot mitataan tuoreilla siemenillä, ei viritysjoukolla.
 *   --irtautuminen d  molempien puolten doctrine.disengage kaikissa soluissa (ylikirjoittaa
 *                 kokeen "disengage"-avaimen). TUTKIMUSAJOJEN OLETUS on 'auto' (E4 luku 4b,
 *                 päätös 6.10.): Fleet Engagement päättyy kirjan mukaan irtautumiseen
 *                 (RB s. 143), ja voittaja luetaan VP:stä.
 *
 * TULOKSET
 *   tutkimus/tulokset/<name>.json         kooste (kirjoitetaan jokaisen solun jälkeen)
 *   tutkimus/raaka/<name>/<solu>.csv      yksi rivi per peli
 *
 * KOETIEDOSTON SKEEMA (JSON)
 *   {
 *     "name":     "perusmatriisi",              pakollinen, [A-Za-z0-9_.-]+ (tiedostonimi)
 *     "defaults": {                             kaikki valinnaisia; solu voi ylikirjoittaa
 *       "scenarioType": "fleetengagement",      Game-skenaario (oletus fleetengagement)
 *       "seeds":        300,                    siementä per solu; peliä on 2 x seeds
 *       "seedStart":    1,                      ensimmäinen siemen (oletus 1)
 *       "skills":       {"A":100,"B":100},      taito 0..100; A = solun a-puoli, B = b-puoli
 *       "maxTurns":     null,                   null = moottorin oletus
 *       "disengage":    "auto",                 E4 4b: molempien puolten doctrine.disengage, ellei
 *                                               puolen oma doctrine kerro sitä; 'never' = ei muutosta
 *                                               (moottorin oletus). Tutkimusajot: 'auto'. Myös solukohtainen.
 *       "tyranidPreset": "hive",                E4b: jokaisen tyranidipuolen doktriinin preset
 *                                               (handoff/speksit/E4_doktriinit.md luku 3), ellei
 *                                               puolen oma "doctrine" kerro presetiä; 'auto' = ei
 *                                               muutosta (autopilotti, oletus). Myös solukohtainen.
 *                                               E4c: the preset plays hiveStrike 'aggressive' by default;
 *                                               the E4b behaviour = side "doctrine": {"hiveStrike":"timed"}.
 *       "deploy":       "spread",               E4d: molempien puolten doctrine.deploy, ellei puolen oma
 *                                               doctrine kerro sitä; 'together' (moottorin oletus: pääjoukko
 *                                               yhteen, muihin divisiooniin yksi halvin täyte) = ei
 *                                               muutosta. 'spread' = E3-E4c:n jako. Myös solukohtainen.
 *       "opts":         { }                   lisäoptiot Game:lle (ei factions/fleets/skills/
 *     },                                         doctrine/squadrons/rerolls/scenarioType/maxTurns)
 *     "cells": [
 *       { "id": "chaos_vs_opp",               pakollinen, yksilöllinen, [A-Za-z0-9_.-]+
 *         "label": "Chaos vs opp tyranidit", vapaa teksti (ei vaikuta tiivisteeseen)
 *         "a": <puoli>,  "b": <puoli>,          a = tutkittava puoli (kaikki luvut a:n näkökulmasta)
 *         "seeds", "scenarioType", "skills", "maxTurns", "opts"   (valinnaisia ylikirjoituksia)
 *       } ]
 *   }
 *   <puoli> on joko
 *     { "roster": "own_chaos", ... }                         BFG.ROSTERS-avain
 *     { "faction": "imperial", "ships": ["profiiliavain", ...] }  oma lista
 *   ja lisäksi valinnaisesti (ylikirjoittavat rosterin vastaavat kentät):
 *     "squadrons": [[0,1],[2,3,4]]    laivueet: indeksejä ships-taulukkoon; rosterilla oletus on
 *                                     rosterin jako (__fleet_<id>.squads), false = ei laivueita
 *     "doctrine":  { ... }            E4-doktriini (rules.js DOCTRINE_OPTIONS), esim. {"range":"kite"}
 *     "rerolls":   n | {n, flagship}  Fleet Commander -uusinnat (oletus rosterin rerolls), false = ei
 *     "skill":     0..100             tämän puolen taito (voittaa skills-oletuksen)
 *   Moottorille välitetään opts.doctrine / opts.squadrons / opts.rerolls = { A: ..., B: ... }
 *   muodossa; kun puolet vaihdetaan (swap), a:n asetus siirtyy puolelle B. Moottori validoi
 *   squadrons- ja rerolls-arvot (E3) sekä doctrine-arvot (E4, normalizeDoctrine; myös tässä
 *   koetiedoston tulkinnassa). Preset 'hive' (E4b) vaatii tyranidit; tyranidPreset /
 *   --tyranidit lisää sen tyranidipuolen doktriiniin ennen config-tiivistettä.
 *
 * PUOLIVINOUMA: jokainen siemen ajetaan KAHDESTI (a puolella A ja a puolella B), kuten
 * tools/matsi.js. Tulos on näiden yhteenveto.
 *
 * DETERMINISMI: tehtävät ovat kiinteitä 10 siemenen lohkoja; lohkojen kertymät
 * yhdistetään lohkojärjestyksessä, joten tulos ei riipu työläisten määrästä
 * eikä siitä mikä työläinen sai minkä lohkon. Aikaleimat ja kellonajat ovat
 * VAIN metatiedoissa (started, finished, run) eivätkä kuulu `metrics`-kenttään.
 *
 * ===================================================================== MITTARIT
 * Kaikki luvut ovat solun a-puolen näkökulmasta. n = onnistuneesti ajetut pelit
 * (kaatuneet pelit eivät ole mukana; ne raportoidaan kohdassa crashes).
 *
 *  n                         ajetut pelit (2 x siemenet - kaatumiset)
 *  crashes                   { n, samples:[{seed,swap,message}] } (max 10 näytettä)
 *  results.points|vp|hulls   { win, loss, draw, winPct, lossPct, drawPct, scorePct,
 *                              wilsonWin:{low,high} }
 *      points = tuhotut pisteet (ENSISIJAINEN): kumpi tuhosi enemmän vastustajan pisteitä
 *      vp     = skenaarion VP (g.result; Fleet Engagementissa standardi-VP)
 *      hulls  = tuhotut rungot kappaleina
 *      winPct = 100 * win / n;  scorePct = 100 * (win + draw/2) / n;
 *      wilsonWin = Wilsonin 95 % väli voittoprosentille (tools/lib.js wilson, kuten matsi.js)
 *  vpPointsDisagreePct       % peleistä joissa VP-voittaja ja pistevoittaja eroavat
 *  wipes                     { aWipedB, bWipedA, neither } pyyhkäisyt (vastustajalla 0 elossa,
 *                              ja pyyhkijällä >= 1 elossa)
 *  turns.mean                keskimääräinen pelattu vuorojen määrä (min(g.turn, maxTurns))
 *  turnLimitHitPct           % peleistä jotka päättyivät turvarajaan (approximations.turn_limit_hit)
 *  destroyedPointsMean       { a, b } a:n / b:n tuhoamat vastustajan pisteet, keskiarvo per peli
 *  vpMean                    { a, b } keskim. VP
 *  hullsDestroyedMean        { a, b } a:n / b:n tuhoamat rungot, keskiarvo per peli
 *  survivorsMean             { a, b } elossa olevat alukset pelin lopussa
 *  approximations            { avain: { n, games, why } } moottorin approximaatioiden summat
 *                              (n = laukeamiset yhteensä, games = pelit joissa laukesi)
 *  shipDeaths                { "a:<profiiliavain>": { n, dead, pct, short, points, type } }
 *                              n = alusinstansseja, dead = tuhottuja (hulk tai poistettu eikä
 *                              irtautunut), pct = 100 * dead / n
 *  diagnostics               (alla)
 *
 * DIAGNOSTIIKKA (diagnostics) — keskiarvot per peli, ellei toisin mainita; a/b = rooli
 *  classes / lossCauses            käytetyt luokkalistat
 *  damage.dealtPerGame.{a,b}.<luokka>
 *        VASTUSTAJAN aluksiin aiheutetut vauriopisteet (todelliset, rawDamagen palauttamat)
 *        lähteen mukaan. Luokat:
 *          patteri       weapons battery / gunz -tuli (battery-aseet, myös pyro-acid)
 *          lanssi        lance-tyyppiset aseet (myös bio-plasma, pulsar, ion)
 *          bombardment   bombardment cannon
 *          nova          Nova Cannon
 *          torpedo       torpedot ('torpedot' ja niiden kriittiset)
 *          pommittaja    attack craft -pommittajat ('pommittajat')
 *          hr_kriittinen hit-and-run-iskujen aiheuttamat kriittiset/escort-tuhot
 *                        (myös rynnäkköveneet, boarding-torpedot, teleportti)
 *          boarding      boarding-toiminnot ja niiden kriittiset
 *          kontaktiase   feeder tentacles / massive claws (suorat osumat)
 *          rammaus       ramming (molempiin suuntiin, hyvitetään iskijälle)
 *          blast_maasto  blast markerit, plasma-/warp-räjähdykset, tulipalot, asteroidit
 *          alue_ase      Necron star pulse
 *          muu           muut (esim. Extended Duty)
 *        Kriittisen osuman lisävahinko ('kriittinen') luetaan sen toiminnon luokkaan joka
 *        sen aiheutti (patteri-osuman kriittinen -> patteri).
 *  damage.dealtTotalPerGame.{a,b}  yllä olevien summa
 *  damage.classSharePct.{a,b}.<luokka>  luokan osuus puolen kokonaisvahingosta
 *  damage.dealtToPerGame.{a,b}.{escort,capital}  mihin alustyyppiin vahinko osui
 *  damage.uncreditedPerGame.{a,b}.<luokka>
 *        EI-hyvitetty vahinko, avain = UHRIN rooli (maasto, oma räjähdys, tulipalo ilman
 *        lähdelaivastoa). Ei kerry kummallekaan VP:hen.
 *  damage.sourceTotals           { source-merkkijono: vauriopisteitä yhteensä kaikissa peleissä }
 *  ordnance.launchedPerGame.{a,b}  { squadrons, torpedoSalvos, launchEvents, byMission,
 *                                     byShip:{profiiliavain: laivueita} }  attack craft -laivueet
 *  ordnance.lostPerGame.{a,b}.{craft,torp}.<syy>  menetetyt laivueet / torpedosalvot OMALTA
 *        puolelta syyn mukaan:
 *          suoratuli            vihollisen patteri/lanssi/nova ampui aallon alas
 *          cap                  Combat Air Patrol 1:1 (molemmat osapuolet menettävät)
 *          ordnance_yhteenotto  hävittäjätaistelu ja torpedojen törmäys
 *          turretit             kohdealuksen turretit pudottivat laivueita / pysäyttivät salvon
 *          blast_maasto         blast markerit (myös CAP isännän mukana), asteroidit, pöydältä poistuminen
 *          kulutettu_hyokkays   hyökkäys suoritettu (laivueet palaavat / salvo kulutettu osumiin)
 *          alue_ase             Necron sepulchre / star pulse
 *          rajahdys             plasma-/warp-räjähdys pyyhki ordnancea
 *          kapasiteetti_muu     launch capacity -poisto ja muu jäännös
 *  hitAndRun.{a,b}   { attemptsPerGame, successPerGame, successPct, bySource:{...} }  a/b = iskijä;
 *                    onnistunut = isku meni läpi (kriittisten taulukko tai escort tuhoutui)
 *  boarding.{a,b}    { actionsPerGame, wonPerGame, lostPerGame, tiePerGame, evadedPerGame,
 *                      continuedPerGame }  a/b = aloittaja; won/lost aloittajan näkökulmasta,
 *                    tie = tasapeli (grapple), evaded = erikoispelastus väisti, continued =
 *                    jo takertuneen taistelun jatkokierrokset
 *  contactAttacksPerGame.{a,b}   kontaktiasehyökkäykset (tentacles/claws)
 *  ramming.{a,b}     { attemptsPerGame, successPerGame }
 *  commandChecks.{a,b}  { rolledPerGame, passedPerGame, passPct, freeOrdersPerGame, byOrder }
 *                    rolled = oikeasti heitetyt Command checkit (tryOrder), free = käskyt ilman
 *                    heittoa (vaisto, synapsin läpäissyt, Orkin AAF)
 *  synapse.{a,b}     { rollsPerGame, passesPerGame, passPct }  Tyranidien synaptic control -testit
 *  brace.{a,b}       { attemptsPerGame, okPerGame, okPct, orderPerGame, activationsPerGame }
 *                    attempts/ok = reaktiivinen Brace for Impact -heitto (offerBrace);
 *                    order = Brace erikoiskäskynä (command check läpi); activations = ok + order
 *  distance.perTurn  [{ turn, n, minPairCm, centroidCm }]  vuoron (molempien osapuolten) lopussa:
 *                    lähimmän vihollisaluspari ja painopisteiden (alusten x/y:n aritmeettinen
 *                    keskiarvo, elävät alukset) etäisyys, keskiarvo niiden pelien yli joissa
 *                    molemmilla puolilla oli aluksia (n = montako peliä)
 *  firstEvents.{a,b} { crippled:{games,sharePct,meanTurn}, destroyed:{...}, contact:{...} }  puolen
 *                    ENSIMMÄINEN capital (ei-escort) crippled-tilaan / tuhoutui; meanTurn vain peleistä
 *                    joissa tapahtui, sharePct = osuus kaikista peleistä; havainto vuoron lopussa.
 *                    contact = puolen iskuryhmän (kontaktiasealukset) ensimmäinen kontaktihyökkäys
 *  doctrine.{a,b}    E4-doktriinidiagnostiikka (handoff/speksit/E4_doktriinit.md luku 5), per peli:
 *                    launchedByMissionPerGame (laivueet tehtävittäin: strike/cap/intercept/mine/escort
 *                    sekä auto-tekoälyn generic-strike, low-turret-strike ym.), wavesPerGame,
 *                    fightersLaunchedPerGame / strikeCraftLaunchedPerGame, craftParkedPct (hyökkäyskone-
 *                    markerien liikkeistä < 2 cm), minesPlacedPerGame, mineStrikesPerGame,
 *                    enemyRanIntoOwnOrdnancePerGame (vihollisalus ajoi omaan ordnanceen = miinaosuma),
 *                    ranIntoEnemyOrdnancePerGame, fighterInterceptsPerGame (hävittäjän torjumat
 *                    markerit/salvot, ei CAP), capInterceptsPerGame, ordnanceShotsPerGame /
 *                    ordnanceKillsPerGame (suora tuli ordnancea vastaan), capReleasesInEnemyOrdnancePhasePerGame
 *                    (K6: CAP-aallot jotka lähtivät vastustajan ordnance-vaiheessa, RB s. 82), shipStrikesPerGame (turrettien
 *                    läpi alukseen iskeneet hyökkäyskoneet), ramAttemptsPerGame, boardingsPerGame,
 *                    bracesPerGame, disengageTestsPerGame, disengagedShipsPerGame, fadeOutsPerGame,
 *                    disengageFailedPerGame, strikeGroupFirstContact {games, sharePct, meanTurn},
 *                    strikeGroupAbeamPct (iskuryhmään ammutuista laukauksista kohde abeam ampujaan
 *                    nähden), strikeGroupShotsAtPerGame, synapseCoveragePct (synapsissa olevat /
 *                    elossa olevat vaistolla toimivat alukset, oman liikevaiheen alussa).
 *                    E4b (luku 3.6): carrierLaunchPct (laukaisuvuorot / kantoalusvuorot joilla
 *                    hangaareja ja tilaa markerikatossa), strikeSyncPct (% peleistä joissa iskuryhmän
 *                    ensikontakti on samalla tai seuraavalla vuorolla kuin ensimmäinen ordnance-isku
 *                    vihollisalukseen), firstOrdnanceStrikePct, synapseUnitCoveragePct /
 *                    synapseShipCoveragePct (Game.dstats), torpedoSalvosPerGame,
 *                    strikeOrdnanceKilledByFightersPerGame, capKillsPerGame,
 *                    enemyStrikeOrdnanceDeniedPct (vastapuolen iskukoneista + torpedosalvoista omiin
 *                    hävittäjiin/CAP:iin poistuneet), enemyOrdnanceDeniedPct (kaikki markerit)
 *  setup             K1 (KALIBROINTI_2a): { byMap: { <kartta|skenaario>: {...} }, all: {...} } jossa
 *                    n, sideA / white / first = { winPct, scorePct, drawPct, wilsonWin, pointsSharePct }
 *                    moottorin puolen A, valkoisen roolin ja aloittajan näkökulmasta (pisteet), sideA
 *                    myös vpScorePct, sekä aWhitePct / aFirstPct / whiteFirstPct. Peilipelissä a:n oma
 *                    osuus on rakenteellisesti 50 % (sama peli kahdesti), joten puoliharha luetaan täältä.
 *  consistency       { games, takenMismatch, creditMismatch }  sisäinen tarkistus: diagnostiikan
 *                    vauriosummat vs. alusten damageTaken / damageCredited (pitää olla 0)
 *  missingHooks      instrumentoinnista puuttuvat metodit (tyhjä = kaikki kunnossa)
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const cp = require('child_process');
const { Worker } = require('worker_threads');
const lib = require('./lib');
const W = require('./kampanja_worker');

const ROOT = lib.ROOT;
const BLOCK = 10;                                          // siementä per tehtävä
const FORBIDDEN_OPTS = ['factions', 'fleets', 'skills', 'doctrine', 'squadrons', 'rerolls',
  'scenarioType', 'maxTurns', 'headless', 'seed'];
const DEFAULT_WORKERS = Math.max(1, Math.min(12, os.cpus().length - 2));

/* ------------------------------------------------------------------ apurit */

function stable(v) {
  if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().filter(k => v[k] !== undefined)
      .map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  }
  return JSON.stringify(v === undefined ? null : v);
}
const sha1 = (s) => crypto.createHash('sha1').update(s).digest('hex');
const round = (x, d) => (x === null || x === undefined || !Number.isFinite(x)) ? null : +x.toFixed(d === undefined ? 4 : d);
const isInt = (x) => Number.isInteger(x);

function git(args) {
  try {
    return cp.execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch (e) { return null; }
}

/** Moottorin tunniste: git-commit, onko js/ likainen, ja ladattujen lähdetiedostojen sormenjälki.
    sourceHash estää vanhentuneen tuloksen uudelleenkäytön kun js/ on muokattu committaamatta. */
function engineStamp() {
  const commit = git(['rev-parse', '--short', 'HEAD']);
  const status = git(['status', '--porcelain', '--', 'js']);
  const h = crypto.createHash('sha1');
  for (const f of ['profiles.generated.js', 'builds.generated.js', 'rules.js', 'engine.js', 'ai.js']) {
    const p = path.join(ROOT, 'js', f);
    if (fs.existsSync(p)) { h.update(f + '\n'); h.update(fs.readFileSync(p)); }
  }
  for (const f of (process.env.BFG_EXTRA_BUILDS || '').split(path.delimiter).filter(Boolean)) {
    const p = path.resolve(ROOT, f);
    if (fs.existsSync(p)) { h.update('extra:' + f + '\n'); h.update(fs.readFileSync(p)); }
  }
  return { commit, dirty: status === null ? null : status.length > 0, sourceHash: h.digest('hex').slice(0, 12) };
}

/* -------------------------------------------------------- kokeen tulkinta */

function resolveSide(spec, where) {
  if (!spec || typeof spec !== 'object') throw new Error(where + ': puoli puuttuu');
  const { ROSTERS, PROFILES } = global.BFG;
  let out;
  if (spec.roster !== undefined) {
    const r = ROSTERS[spec.roster];
    if (!r) throw new Error(where + ': tuntematon roster "' + spec.roster + '" (tools/matsi.js --listat)');
    out = { roster: spec.roster, name: r.name, faction: r.faction, ships: r.ships.slice() };
    /* E3: rosterin laivuejako (__fleet_<id>.squads) ja re-rollit ovat oletus. */
    if (r.squads !== undefined && r.squads.length) out.squadrons = r.squads;
    if (r.rerolls !== undefined && r.rerolls) out.rerolls = r.rerolls;
    if (r.doctrine !== undefined) out.doctrine = r.doctrine;
  } else if (spec.faction && Array.isArray(spec.ships)) {
    out = { roster: null, name: spec.name || ('oma ' + spec.faction), faction: spec.faction, ships: spec.ships.slice() };
  } else {
    throw new Error(where + ': anna "roster" tai "faction" + "ships"');
  }
  for (const k of ['squadrons', 'rerolls', 'doctrine', 'skill']) if (spec[k] !== undefined) out[k] = spec[k];

  if (!out.ships.length) throw new Error(where + ': tyhjä laivastolista');
  const bad = out.ships.filter(k => !PROFILES[k]);
  if (bad.length) throw new Error(where + ': tuntemattomia alusavaimia: ' + [...new Set(bad)].join(', '));
  const wrong = out.ships.filter(k => PROFILES[k].faction !== out.faction);
  if (wrong.length) throw new Error(where + ': alukset ' + [...new Set(wrong)].join(', ') + ' eivät kuulu faktioon ' + out.faction);
  if (out.ships.length > 60) throw new Error(where + ': yli 60 alusta (moottori katkaisee 60:een)');
  if (out.squadrons === false) delete out.squadrons;          // false = ei laivueita (jokainen alus yksin)
  if (out.rerolls === false) delete out.rerolls;
  if (out.squadrons !== undefined) {
    if (out.ships.includes('transport')) throw new Error(where + ': squadrons + transport ei käy (moottori pudottaa transportit ja indeksit siirtyvät)');
    if (!Array.isArray(out.squadrons)) throw new Error(where + ': squadrons ei ole taulukko');
    const seen = new Set();
    for (const grp of out.squadrons) {
      if (!Array.isArray(grp) || !grp.length) throw new Error(where + ': squadrons-ryhmä ei ole epätyhjä taulukko');
      for (const i of grp) {
        if (!isInt(i) || i < 0 || i >= out.ships.length) throw new Error(where + ': squadrons-indeksi ' + i + ' ulkopuolella (0..' + (out.ships.length - 1) + ')');
        if (seen.has(i)) throw new Error(where + ': squadrons-indeksi ' + i + ' esiintyy kahdesti');
        seen.add(i);
      }
    }
  }
  if (out.skill !== undefined && !(Number(out.skill) >= 0 && Number(out.skill) <= 100)) throw new Error(where + ': skill ei ole 0..100');
  /* E4: doktriini validoidaan heti samalla funktiolla kuin moottori
     (rules.js normalizeDoctrine), jotta kirjoitusvirhe ei näy vasta
     kaatuneina peleinä. Välitetään moottorille sellaisenaan. */
  if (out.doctrine !== undefined) global.BFG.normalizeDoctrine(out.doctrine, where + '.doctrine');
  out.points = out.ships.reduce((n, k) => n + (PROFILES[k].points || 0), 0);
  return out;
}

/**
 * Muuntaa koetiedoston ajettaviksi soluiksi. Heittää selkeän virheen jos jokin on
 * pielessä (ei hiljaisia pudotuksia). o.seeds ylikirjoittaa siemenmäärän.
 */
function resolveExperiment(exp, o) {
  /* Kokeen "builds": [polku, ...] -> lisa-builds-tiedostot ennen moottorin latausta
     (tyolaiset perivat ympariston, ks. tools/import_fleet.js). */
  if (Array.isArray(exp.builds) && exp.builds.length) {
    const cur = (process.env.BFG_EXTRA_BUILDS || '').split(path.delimiter).filter(Boolean);
    for (const b of exp.builds) if (!cur.includes(b)) cur.push(b);
    process.env.BFG_EXTRA_BUILDS = cur.join(path.delimiter);
  }
  o = o || {};
  lib.loadEngine();
  if (!exp || typeof exp !== 'object') throw new Error('koetiedosto ei ole objekti');
  if (!/^[A-Za-z0-9_.-]+$/.test(String(exp.name || ''))) throw new Error('"name" puuttuu tai sisältää kiellettyjä merkkejä ([A-Za-z0-9_.-])');
  if (!Array.isArray(exp.cells) || !exp.cells.length) throw new Error('"cells" puuttuu tai on tyhjä');
  const defaults = exp.defaults || {};
  const scenarios = global.BFG.BATTLE_SCENARIOS || null;
  const cells = [];
  const seen = new Set();
  for (const c of exp.cells) {
    if (!/^[A-Za-z0-9_.-]+$/.test(String(c && c.id || ''))) throw new Error('solun "id" puuttuu tai sisältää kiellettyjä merkkejä: ' + (c && c.id));
    if (seen.has(c.id)) throw new Error('solun id esiintyy kahdesti: ' + c.id);
    seen.add(c.id);
    const where = 'solu ' + c.id;
    const pick = (k, d) => (c[k] !== undefined ? c[k] : (defaults[k] !== undefined ? defaults[k] : d));

    const scenarioType = pick('scenarioType', 'fleetengagement');
    if (scenarios && !scenarios[scenarioType]) throw new Error(where + ': tuntematon scenarioType "' + scenarioType + '"');
    const seeds = o.seeds ? Number(o.seeds) : Number(pick('seeds', 300));
    if (!isInt(seeds) || seeds < 1) throw new Error(where + ': seeds pitää olla kokonaisluku >= 1');
    const seedStart = (o.seedStart !== undefined && o.seedStart !== null) ? Number(o.seedStart) : Number(pick('seedStart', 1));
    if (!isInt(seedStart)) throw new Error(where + ': seedStart pitää olla kokonaisluku');
    const maxTurns = pick('maxTurns', null);
    if (maxTurns !== null && !(isInt(maxTurns) && maxTurns >= 1)) throw new Error(where + ': maxTurns pitää olla null tai kokonaisluku >= 1');

    const sk = Object.assign({}, defaults.skills || {}, c.skills || {});
    const skill = (...keys) => { for (const k of keys) if (sk[k] !== undefined) return Number(sk[k]); return 100; };
    const a = resolveSide(c.a, where + '.a');
    const b = resolveSide(c.b, where + '.b');
    /* E4b: tyranidipuolten preset (--tyranidit voittaa kokeen avaimen).
       'auto' ei muuta mitään, jotta autopilottisolujen tiivisteet säilyvät. */
    const tp = (o.tyranidPreset !== undefined && o.tyranidPreset !== null) ? o.tyranidPreset : pick('tyranidPreset', undefined);
    if (tp !== undefined) {
      global.BFG.normalizeDoctrine({ preset: tp }, where + '.tyranidPreset');
      if (tp !== 'auto') {
        for (const side of [a, b]) {
          if (side.faction !== 'tyranid' || (side.doctrine && side.doctrine.preset !== undefined)) continue;
          side.doctrine = Object.assign({ preset: tp }, side.doctrine || {});
        }
      }
    }
    /* Korjauskierros (E4 luku 4b, päätös 6.10.): molempien puolten
       irtautuminen (--irtautuminen voittaa kokeen avaimen). 'never' ei muuta
       mitään (moottorin oletus), jotta vanhojen solujen tiivisteet säilyvät;
       puolen oma doctrine.disengage voittaa. */
    const dg = (o.disengage !== undefined && o.disengage !== null) ? o.disengage : pick('disengage', undefined);
    if (dg !== undefined) {
      global.BFG.normalizeDoctrine({ disengage: dg }, where + '.disengage');
      if (dg !== 'never') {
        for (const side of [a, b]) {
          if (side.doctrine && side.doctrine.disengage !== undefined) continue;
          side.doctrine = Object.assign({}, side.doctrine || {}, { disengage: dg });
        }
      }
    }
    /* E4d: molempien puolten pystytys (--pystytys voittaa kokeen avaimen).
       'together' on moottorin oletus eikä muuta mitään; puolen oma
       doctrine.deploy voittaa. */
    const dp = (o.deploy !== undefined && o.deploy !== null) ? o.deploy : pick('deploy', undefined);
    if (dp !== undefined) {
      global.BFG.normalizeDoctrine({ deploy: dp }, where + '.deploy');
      if (dp !== 'together') {
        for (const side of [a, b]) {
          if (side.doctrine && side.doctrine.deploy !== undefined) continue;
          side.doctrine = Object.assign({}, side.doctrine || {}, { deploy: dp });
        }
      }
    }
    const skills = {
      a: a.skill !== undefined ? Number(a.skill) : skill('A', 'a'),
      b: b.skill !== undefined ? Number(b.skill) : skill('B', 'b'),
    };
    for (const k of ['a', 'b']) if (!(skills[k] >= 0 && skills[k] <= 100)) throw new Error(where + ': skills.' + k + ' ei ole 0..100');
    delete a.skill; delete b.skill;

    const opts = Object.assign({}, defaults.opts || {}, c.opts || {});
    for (const k of FORBIDDEN_OPTS) if (k in opts) throw new Error(where + ': opts.' + k + ' on varattu ajurille (käytä solun omaa kenttää)');

    const config = { id: c.id, scenarioType, seeds, seedStart, skills, maxTurns, opts, a, b };
    const hashed = sha1(stable(config));
    config.label = c.label || c.id;
    cells.push({ id: c.id, hash: hashed, config });
  }
  return { name: exp.name, defaults, cells };
}

/** Työläiselle välitettävä litteä solukuvaus. */
const workerCell = (rc) => Object.assign({}, rc.config, { id: rc.id });

/* ------------------------------------------------------------ mittarien laskenta */

function finalizeMetrics(acc, meta, crashes) {
  const n = acc.n || 0;
  const per = (x) => (n ? round((x || 0) / n) : null);
  const pct = (x) => (n ? round(100 * (x || 0) / n, 2) : null);
  const d = acc.diag || {};
  const roles = ['a', 'b'];

  const triple = (t) => {
    t = t || {};
    const win = t.win || 0, loss = t.loss || 0, draw = t.draw || 0;
    const w = lib.wilson(win, n);
    return { win, loss, draw, winPct: pct(win), lossPct: pct(loss), drawPct: pct(draw),
      scorePct: n ? round(100 * (win + draw / 2) / n, 2) : null, wilsonWin: { low: w.low, high: w.high } };
  };
  const perTree = (o) => {                                  // numeeriset lehdet -> keskiarvo per peli
    if (typeof o === 'number') return per(o);
    if (!o || typeof o !== 'object') return o;
    const r = {};
    for (const k of Object.keys(o).sort()) r[k] = perTree(o[k]);
    return r;
  };
  const both = (fn) => ({ a: fn('a'), b: fn('b') });
  const g = (o, ...p) => { for (const k of p) { if (!o || typeof o !== 'object') return undefined; o = o[k]; } return o; };
  const sum = (o) => Object.values(o || {}).reduce((x, y) => x + y, 0);

  const shipDeaths = {};
  for (const k of Object.keys(acc.shipDeaths || {}).sort()) {
    const r = acc.shipDeaths[k], m = (meta.shipMeta || {})[k] || {};
    shipDeaths[k] = { n: r.n, dead: r.dead, pct: r.n ? round(100 * r.dead / r.n, 1) : null,
      short: m.short, points: m.points, type: m.type };
  }
  const approximations = {};
  for (const k of Object.keys(acc.approx || {}).sort()) {
    approximations[k] = { n: acc.approx[k].n, games: acc.approx[k].games, why: (meta.approxWhy || {})[k] };
  }

  const dealtTotal = both(r => sum(g(d, 'dealt', r)));
  const classShare = both(r => {
    const o = {}; const tot = dealtTotal[r];
    for (const k of Object.keys(g(d, 'dealt', r) || {}).sort()) o[k] = tot ? round(100 * d.dealt[r][k] / tot, 2) : null;
    return o;
  });
  const srcTotals = {};
  for (const k of Object.keys(d.srcDamage || {}).sort((x, y) => d.srcDamage[y] - d.srcDamage[x])) srcTotals[k] = d.srcDamage[k];

  const launched = both(r => {
    const L = g(d, 'launch', r) || {};
    return { squadrons: per(L.craft), torpedoSalvos: per(L.torp), launchEvents: per(L.events),
      byMission: perTree(L.craftByMission || {}), byShip: perTree(L.craftByShip || {}) };
  });

  const hr = both(r => {
    const h = g(d, 'hr', r) || {};
    const bySource = {};
    for (const k of Object.keys(h.bySource || {}).sort()) {
      const s = h.bySource[k];
      bySource[k] = { attemptsPerGame: per(s.attempts), successPerGame: per(s.success),
        successPct: s.attempts ? round(100 * s.success / s.attempts, 1) : null };
    }
    return { attemptsPerGame: per(h.attempts), successPerGame: per(h.success),
      successPct: h.attempts ? round(100 * h.success / h.attempts, 1) : null, bySource };
  });
  const board = both(r => {
    const b = g(d, 'board', r) || {};
    return { actionsPerGame: per(b.actions), wonPerGame: per(b.won), lostPerGame: per(b.lost),
      tiePerGame: per(b.tie), evadedPerGame: per(b.evaded), continuedPerGame: per(b.continued) };
  });
  const ram = both(r => ({ attemptsPerGame: per(g(d, 'ram', r, 'attempts')), successPerGame: per(g(d, 'ram', r, 'success')) }));
  const cmd = both(r => {
    const c = g(d, 'cmd', r) || {};
    const byOrder = {};
    for (const k of Object.keys(c.byOrder || {}).sort()) {
      const o = c.byOrder[k];
      byOrder[k] = { attemptsPerGame: per(o.n), okPerGame: per(o.ok), okPct: o.n ? round(100 * o.ok / o.n, 1) : null };
    }
    return { rolledPerGame: per(c.rolled), passedPerGame: per(c.passed),
      passPct: c.rolled ? round(100 * c.passed / c.rolled, 1) : null, freeOrdersPerGame: per(c.free), byOrder };
  });
  const syn = both(r => {
    const s = g(d, 'synapse', r) || {};
    return { rollsPerGame: per(s.rolls), passesPerGame: per(s.passes),
      passPct: s.rolls ? round(100 * s.passes / s.rolls, 1) : null };
  });
  const brace = both(r => {
    const b = g(d, 'brace', r) || {};
    const ord = g(d, 'cmd', r, 'byOrder', 'brace', 'ok') || 0;
    return { attemptsPerGame: per(b.attempts), okPerGame: per(b.ok), okPct: b.attempts ? round(100 * b.ok / b.attempts, 1) : null,
      orderPerGame: per(ord), activationsPerGame: per((b.ok || 0) + ord) };
  });

  const dd = d.dist || { minSum: [], cenSum: [], n: [] };
  const T = Math.max(meta.maxTurns || 0, dd.n.length - 1);
  const perTurn = [];
  for (let t = 1; t <= T; t++) {
    const cnt = dd.n[t] || 0;
    perTurn.push({ turn: t, n: cnt, minPairCm: cnt ? round(dd.minSum[t] / cnt, 2) : null,
      centroidCm: cnt ? round(dd.cenSum[t] / cnt, 2) : null });
  }
  const firstEv = both(r => {
    const f = g(d, 'first', r) || {};
    const one = (cnt, s) => ({ games: cnt || 0, sharePct: pct(cnt), meanTurn: cnt ? round(s / cnt, 2) : null });
    return { crippled: one(f.crippledN, f.crippledSum), destroyed: one(f.destroyedN, f.destroyedSum),
      contact: one(f.contactN, f.contactSum) };
  });
  /* E4 luku 5: doktriinidiagnostiikka (Game.dstats + kampanja_worker). */
  const doctrineDiag = both(r => {
    const x = g(d, 'doctrine', r) || {};
    const syn = g(d, 'synapse', r) || {};
    const f = g(d, 'first', r) || {};
    const out = {
      launchedByMissionPerGame: perTree(x.launch || {}),
      wavesPerGame: per(x.waves),
      fightersLaunchedPerGame: per(x.launchFighters), strikeCraftLaunchedPerGame: per(x.launchStrike),
      craftParkedPct: x.craftMoves ? round(100 * (x.craftParked || 0) / x.craftMoves, 1) : null,
      minesPlacedPerGame: per(x.minesPlaced), mineStrikesPerGame: per(x.mineStrikes),
      enemyRanIntoOwnOrdnancePerGame: per(x.ordnanceRunIns), ranIntoEnemyOrdnancePerGame: per(x.ranIntoOrdnance),
      fighterInterceptsPerGame: per(x.intercepts), capInterceptsPerGame: per(x.capIntercepts),
      capReleasesInEnemyOrdnancePhasePerGame: per(x.capReleasesOrdnance),
      ordnanceShotsPerGame: per(x.ordShots), ordnanceKillsPerGame: per(x.ordKills),
      shipStrikesPerGame: per(x.shipStrikes), ramAttemptsPerGame: per(x.ramAttempts),
      boardingsPerGame: per(x.boardings), bracesPerGame: per(x.braces),
      disengageTestsPerGame: per(x.disengageTests), disengagedShipsPerGame: per(x.disengaged),
      fadeOutsPerGame: per(x.fadeOut), disengageFailedPerGame: per(x.disengageFailed),
      strikeGroupFirstContact: { games: f.contactN || 0, sharePct: pct(f.contactN), meanTurn: f.contactN ? round(f.contactSum / f.contactN, 2) : null },
      strikeGroupAbeamPct: x.shotsAtStrike ? round(100 * x.abeamShots / x.shotsAtStrike, 1) : null,
      strikeGroupShotsAtPerGame: per(x.shotsAtStrike),
      synapseCoveragePct: syn.instinctive ? round(100 * (syn.passes || 0) / syn.instinctive, 1) : null,
      /* E4b (luku 3.6): kantoalusten laukaisuosuus vuoroista joilla katto ei
         ollut täynnä, iskuryhmän ajoitus, synapsikattavuus yksiköinä ja
         vihollisen ordnancen torjunta (iskuordnance / kaikki markerit). */
      carrierLaunchPct: x.carrierTurns ? round(100 * (x.carrierLaunchTurns || 0) / x.carrierTurns, 1) : null,
      strikeSyncPct: pct(x.syncGames),
      firstOrdnanceStrikePct: pct(x.firstOrdStrikeGames),
      synapseUnitCoveragePct: x.synUnits ? round(100 * (x.synCtrlUnits || 0) / x.synUnits, 1) : null,
      synapseShipCoveragePct: x.synShips ? round(100 * (x.synCtrlShips || 0) / x.synShips, 1) : null,
      torpedoSalvosPerGame: per(x.torpSalvos),
      strikeOrdnanceKilledByFightersPerGame: per((x.strikeKillsF || 0) + (x.strikeKillsCap || 0)),
      capKillsPerGame: per(x.capKills),
    };
    /* vastapuolen ordnancesta torjuttu osuus (tarvitsee toisen roolin laukaisut) */
    const y = g(d, 'doctrine', r === 'a' ? 'b' : 'a') || {};
    const enemyStrike = (y.launchStrike || 0) + (y.torpSalvos || 0);
    const enemyAll = enemyStrike + (y.launchFighters || 0);
    out.enemyStrikeOrdnanceDeniedPct = enemyStrike ? round(100 * ((x.strikeKillsF || 0) + (x.strikeKillsCap || 0)) / enemyStrike, 1) : null;
    out.enemyOrdnanceDeniedPct = enemyAll ? round(100 * ((x.intercepts || 0) + (x.capKills || 0)) / enemyAll, 1) : null;
    return out;
  });

  return {
    n,
    crashes: { n: crashes.length, samples: crashes.slice(0, 10) },
    results: { points: triple(acc.points), vp: triple(acc.vp), hulls: triple(acc.hulls) },
    vpPointsDisagreePct: pct(acc.disagree),
    wipes: { aWipedB: g(acc, 'wipe', 'a') || 0, bWipedA: g(acc, 'wipe', 'b') || 0, neither: g(acc, 'wipe', 'neither') || 0 },
    turns: { mean: per(acc.turns) },
    turnLimitHitPct: pct(acc.turnLimit),
    destroyedPointsMean: both(r => per(g(acc, 'ptsDestroyed', r))),
    vpMean: both(r => per(g(acc, 'vpSum', r))),
    hullsDestroyedMean: both(r => per(g(acc, 'hullsDestroyed', r))),
    survivorsMean: both(r => per(g(acc, 'survivors', r))),
    approximations,
    shipDeaths,
    diagnostics: {
      classes: W.DMG_CLASSES, lossCauses: W.LOSS_CAUSES,
      damage: {
        dealtPerGame: perTree(d.dealt || {}),
        dealtTotalPerGame: both(r => per(dealtTotal[r])),
        classSharePct: classShare,
        dealtToPerGame: perTree(d.dealtTo || {}),
        uncreditedPerGame: perTree(d.uncred || {}),
        sourceTotals: srcTotals,
      },
      ordnance: { launchedPerGame: launched, lostPerGame: perTree(d.lost || {}) },
      hitAndRun: hr,
      boarding: board,
      contactAttacksPerGame: both(r => per(g(d, 'contact', r, 'attacks'))),
      ramming: ram,
      commandChecks: cmd,
      synapse: syn,
      brace,
      distance: { perTurn },
      firstEvents: firstEv,
      doctrine: doctrineDiag,
      setup: setupDiag(d.setup || {}),
      consistency: { games: g(d, 'consistency', 'games') || 0, takenMismatch: g(d, 'consistency', 'takenMismatch') || 0,
        creditMismatch: g(d, 'consistency', 'creditMismatch') || 0 },
      missingHooks: Object.keys(d.missingHooks || {}).sort(),
    },
  };
}

/** diagnostics.setup (K1): kartoittain puolen A, valkoisen ja aloittajan
    voitto-% (pisteet), pisteosuus tuhotuista pisteistä sekä a-puolen osuus
    valkoisena / aloittajana. Peilipelissä (sama lista molemmin puolin) a:n oma
    osuus on rakenteellisesti 50 %, joten puoliharha luetaan näistä. */
function setupDiag(byMap) {
  const r1 = (x) => round(x, 2);
  const one = (o) => {
    const n = o.n || 0;
    const wl = (t) => {
      t = t || {};
      const win = t.win || 0, draw = t.draw || 0;
      const w = lib.wilson(win, n);
      return { winPct: n ? r1(100 * win / n) : null, scorePct: n ? r1(100 * (win + draw / 2) / n) : null,
        drawPct: n ? r1(100 * draw / n) : null, wilsonWin: { low: w.low, high: w.high } };
    };
    const share = (x, y) => ((x || 0) + (y || 0) ? r1(100 * (x || 0) / ((x || 0) + (y || 0))) : null);
    return {
      n,
      sideA: Object.assign(wl(o.sideA), { pointsSharePct: share(o.sideAPts, o.sideBPts), vpScorePct: wl(o.sideAVp).scorePct }),
      white: o.white ? Object.assign(wl(o.white), { pointsSharePct: share(o.whitePts, o.greyPts) }) : null,
      first: o.first ? Object.assign(wl(o.first), { pointsSharePct: share(o.firstPts, o.secondPts) }) : null,
      aWhitePct: n ? r1(100 * (o.aWhite || 0) / n) : null,
      aFirstPct: n ? r1(100 * (o.aFirst || 0) / n) : null,
      whiteFirstPct: n ? r1(100 * (o.whiteFirst || 0) / n) : null,
    };
  };
  const out = {};
  const all = {};
  for (const k of Object.keys(byMap).sort()) { out[k] = one(byMap[k]); W.addInto(all, byMap[k]); }
  return { byMap: out, all: one(all) };
}

/* ------------------------------------------------------------------- ajo */

function atomicWrite(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + '.tmp' + process.pid;
  fs.writeFileSync(tmp, text, 'utf8');
  /* Google Drive -synkattu kansio lukitsee tiedoston hetkittain (EPERM rename):
     yritetaan uudelleen hetken paasta ennen kuin luovutetaan. */
  for (let yritys = 0; ; yritys++) {
    try { fs.renameSync(tmp, file); break; }
    catch (e) {
      if ((e.code !== 'EPERM' && e.code !== 'EBUSY' && e.code !== 'EACCES') || yritys >= 20) throw e;
      const odota = Date.now() + 250 * (yritys + 1);
      while (Date.now() < odota) { /* lyhyt odotus synkronisesti */ }
    }
  }
}

function csvOf(rows) {
  const lines = [W.CSV_HEADER.join(',')];
  for (const r of rows) lines.push(r.join(','));
  return lines.join('\n') + '\n';
}

/**
 * Ajaa kokeen. o: { workers, seeds, cells:[id], force, out, quiet, log }
 * Palauttaa tulosolion (sama mikä kirjoitetaan tulokset/<name>.json:iin).
 */
async function runCampaign(exp, o) {
  o = Object.assign({ workers: DEFAULT_WORKERS, seeds: null, cells: null, force: false,
    out: path.join(ROOT, 'tutkimus'), quiet: false }, o || {});
  const log = o.log || ((s) => { if (!o.quiet) process.stderr.write(s + '\n'); });

  const R = resolveExperiment(exp, { seeds: o.seeds, seedStart: o.seedStart, tyranidPreset: o.tyranidPreset, disengage: o.disengage, deploy: o.deploy });
  const stamp = engineStamp();
  const resultPath = path.join(o.out, 'tulokset', R.name + '.json');
  const rawDir = path.join(o.out, 'raaka', R.name);

  let selected = R.cells;
  if (o.cells && o.cells.length) {
    const unknown = o.cells.filter(id => !R.cells.some(c => c.id === id));
    if (unknown.length) throw new Error('tuntemattomia soluja: ' + unknown.join(', '));
    selected = R.cells.filter(c => o.cells.includes(c.id));
  }

  /* Jatkettavuus: aiempi tulostiedosto luetaan; täsmäävät solut ohitetaan. */
  let prior = null;
  if (fs.existsSync(resultPath)) {
    try { prior = JSON.parse(fs.readFileSync(resultPath, 'utf8')); }
    catch (e) { log('VAROITUS: ' + resultPath + ' on rikki (' + e.message + '), kirjoitetaan uusiksi'); }
  }
  const result = {
    name: R.name, engine: stamp,
    started: (prior && prior.name === R.name && prior.started) || new Date().toISOString(),
    finished: null,
    defaults: R.defaults,
    cells: {},
  };
  const valid = (id, hash) => {
    const p = prior && prior.cells && prior.cells[id];
    return p && p.hash === hash && p.engine && p.engine.commit === stamp.commit && p.engine.sourceHash === stamp.sourceHash;
  };
  const todo = [];
  for (const c of R.cells) {
    const p = prior && prior.cells && prior.cells[c.id];
    if (selected.includes(c) && !o.force && valid(c.id, c.hash)) { result.cells[c.id] = p; log('ohitetaan ' + c.id + ' (tulos on jo olemassa, config ja moottori täsmäävät)'); }
    else if (selected.includes(c)) todo.push(c);
    else if (p) result.cells[c.id] = p;                   // valitsematon solu jää ennalleen
  }
  const flush = () => {
    result.finished = R.cells.every(c => result.cells[c.id]) ? new Date().toISOString() : null;
    atomicWrite(resultPath, JSON.stringify(result, null, 1));
  };

  /* Tehtävät: (solu, siemenlohko). */
  const tasks = [];
  const state = new Map();
  for (const c of todo) {
    const cfg = c.config;
    const nb = Math.ceil(cfg.seeds / BLOCK);
    state.set(c.id, { c, blocks: new Array(nb).fill(null), left: nb, t0: Date.now(), ms: 0 });
    for (let b = 0; b < nb; b++) {
      const from = cfg.seedStart + b * BLOCK;
      const to = Math.min(cfg.seedStart + cfg.seeds - 1, from + BLOCK - 1);
      tasks.push({ cell: c.id, block: b, from, to });
    }
  }
  if (!tasks.length) { log('ei ajettavaa'); flush(); return result; }

  const nWorkers = Math.max(1, Math.min(o.workers, tasks.length));
  log('kampanja ' + R.name + ': ' + todo.length + ' solua, ' + tasks.length + ' tehtävää, ' +
    nWorkers + ' työläistä, moottori ' + stamp.commit + (stamp.dirty ? '+muutokset' : '') + ' [' + stamp.sourceHash + ']');

  let doneCells = 0;
  const startAll = Date.now();

  function finishCell(st) {
    const c = st.c;
    const acc = {}, meta = { approxWhy: {}, shipMeta: {}, maxTurns: 0 };
    const rows = [], crashes = [];
    for (const b of st.blocks) {                          // lohkojärjestys = deterministinen summaus
      W.addInto(acc, b.acc);
      Object.assign(meta.approxWhy, b.meta.approxWhy);
      for (const [k, v] of Object.entries(b.meta.shipMeta)) if (!meta.shipMeta[k]) meta.shipMeta[k] = v;
      if (b.meta.maxTurns > meta.maxTurns) meta.maxTurns = b.meta.maxTurns;
      for (const r of b.rows) rows.push(r);
      for (const x of b.crashes) crashes.push(x);
    }
    const metrics = finalizeMetrics(acc, meta, crashes);
    const ms = Date.now() - st.t0;
    atomicWrite(path.join(rawDir, c.id + '.csv'), csvOf(rows));
    result.cells[c.id] = {
      hash: c.hash, engine: stamp, config: c.config, metrics,
      run: { finished: new Date().toISOString(), workers: nWorkers, wallMs: ms,
        gamesPerSec: round((metrics.n + metrics.crashes.n) / (ms / 1000), 2) },
    };
    flush();
    doneCells++;
    const p = metrics.results.points;
    log('[' + doneCells + '/' + todo.length + '] ' + c.id + '  n=' + metrics.n +
      (metrics.crashes.n ? ' (kaatui ' + metrics.crashes.n + ')' : '') +
      '  a ' + p.winPct + ' % [' + p.wilsonWin.low + '–' + p.wilsonWin.high + ']  ' +
      (ms / 1000).toFixed(1) + ' s');
  }

  await new Promise((resolve, reject) => {
    const workers = [];
    let next = 0, remaining = tasks.length, failed = false;
    const wcells = todo.map(c => workerCell(c));
    const fail = (e) => { if (failed) return; failed = true; for (const w of workers) w.terminate(); reject(e); };
    const assign = (w) => {
      if (next < tasks.length) w.postMessage(Object.assign({ type: 'task' }, tasks[next++]));
    };
    for (let i = 0; i < nWorkers; i++) {
      const w = new Worker(path.join(__dirname, 'kampanja_worker.js'), { workerData: { cells: wcells } });
      workers.push(w);
      w.on('message', (m) => {
        if (failed) return;
        if (m.type === 'ready') { assign(w); return; }
        if (m.type !== 'done') return;
        if (m.error) { fail(new Error('työläinen kaatui solussa ' + m.cell + ': ' + m.error)); return; }
        const st = state.get(m.cell);
        st.blocks[m.block] = { acc: m.acc, meta: m.meta, rows: m.rows, crashes: m.crashes };
        st.left--; remaining--;
        if (st.left === 0) { try { finishCell(st); } catch (e) { fail(e); return; } }
        if (remaining === 0) { for (const x of workers) x.terminate(); resolve(); } else assign(w);
      });
      w.on('error', fail);
      w.on('exit', (code) => { if (code !== 0 && !failed && remaining > 0) fail(new Error('työläinen päättyi koodilla ' + code)); });
    }
  });

  const secs = (Date.now() - startAll) / 1000;
  log('valmis: ' + todo.length + ' solua, ' + secs.toFixed(1) + ' s → ' + resultPath);
  return result;
}

/* --------------------------------------------------------------------- CLI */

function parseArgs(argv) {
  const out = { positional: [], flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const m = a.match(/^--([\w-]+)(?:=(.*))?$/);
    if (!m) { out.positional.push(a); continue; }
    const key = m[1];
    if (key === 'force' || key === 'quiet') { out.flags[key] = true; continue; }
    out.flags[key] = m[2] !== undefined ? m[2] : argv[++i];
  }
  return out;
}

async function main() {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  if (!positional.length) {
    console.error('käyttö: node tools/kampanja.js <koe.json> [--workers N] [--seeds N] [--seed-start N] [--cells id1,id2] [--force] [--out dir] [--tyranidit hive|auto] [--irtautuminen auto|never] [--pystytys together|spread]');
    process.exit(2);
  }
  const file = path.resolve(positional[0]);
  const exp = JSON.parse(fs.readFileSync(file, 'utf8'));
  const num = (v, name) => { const n = Number(v); if (!isInt(n) || n < 1) throw new Error('--' + name + ' pitää olla kokonaisluku >= 1'); return n; };
  await runCampaign(exp, {
    workers: flags.workers !== undefined ? num(flags.workers, 'workers') : DEFAULT_WORKERS,
    seeds: flags.seeds !== undefined ? num(flags.seeds, 'seeds') : null,
    seedStart: flags['seed-start'] !== undefined ? num(flags['seed-start'], 'seed-start') : null,
    cells: flags.cells ? String(flags.cells).split(',').map(s => s.trim()).filter(Boolean) : null,
    force: !!flags.force,
    out: flags.out ? path.resolve(flags.out) : path.join(ROOT, 'tutkimus'),
    quiet: !!flags.quiet,
    tyranidPreset: flags.tyranidit !== undefined ? String(flags.tyranidit) : undefined,
    disengage: flags.irtautuminen !== undefined ? String(flags.irtautuminen) : undefined,
    deploy: flags.pystytys !== undefined ? String(flags.pystytys) : undefined,
  });
}

if (require.main === module) {
  main().catch((e) => { console.error('VIRHE: ' + (e && e.message || e)); process.exit(1); });
}

module.exports = { runCampaign, resolveExperiment, finalizeMetrics, engineStamp, DEFAULT_WORKERS, BLOCK };
