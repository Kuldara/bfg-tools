/* ==========================================================================
   raportti/kaannos.js — engine log lines, bookmark labels, phase and side
   names from Finnish to English for display (Node + browser)

   The engine (js/engine.js) writes its battle log in Finnish, and that text
   is NOT changed: the replay checksum (yhteiset.tarkiste), the bookmark
   detectors (tallennin.js DETECTORS) and the tests all read the Finnish
   lines. This module translates a line only when it is shown: the replay
   player's log panel, bookmark chips and the report's match links.

     rivi(text)     one engine log line -> English (same line, numbers,
                    ship names and emoji kept; never splits or merges lines)
     merkki(label[, line])  bookmark label from tallennin.js -> English (with
                    the bookmark's log line: a capture is not 'destroyed')
     lista(name)    research list / roster name ("IN · kantama 60 cm") -> English
     vaihe(name)    phase name (rec.phaseNames) -> English
     puoli(name)    side short/long name ("Tyranidit", "Orkit A") -> English
     laji(kind)     bookmark kind -> English name (tallennin KIND_EN)
     suomea(text)   null, or the Finnish marker found in text (tests)

   Deterministic: an ordered list of regular expressions, applied in turn to
   the whole line. Specific templates come first (they capture the variable
   parts: ship names, numbers, terrain names), generic phrase and word rules
   last. Templates are taken from every say(...) call in js/engine.js (ai.js
   writes no log lines) and the text fragments those calls concatenate
   (rules.js fi names of weapons, craft, criticals, orders, gifts ...).
   The test tests/raportti_kaannos.js measures coverage on the report's
   matches.
   ========================================================================== */
'use strict';

(function (root) {

/* ----------------------------------------------------- dictionaries */

/* rules.js / engine.js fi strings that appear as whole fragments. Looked up
   by context (after "CRITICAL n: Name — ", "Gift n: ", weapon before " FP "
   ...), never replaced blindly inside other words. */
const SANASTO = {
  /* critical hits (rules.js CRITS, NECRON_CRITS, TYRANID_CRITS, DE_CRITS) */
  'selkäase vaurioitui': 'dorsal armament damaged',
  'oikean kyljen aseet hiljenivät': 'starboard weapons silenced',
  'vasemman kyljen aseet hiljenivät': 'port weapons silenced',
  'keula-aseet tuhoutuivat': 'prow weapons knocked out',
  'konehuone vaurioitui — ei käännöksiä': 'engine room damaged — no turns',
  'TULIPALO': 'FIRE',
  'ohjaussuuttimet rikki — nopeus −10 cm': 'thrusters broken — speed −10 cm',
  'komentosilta murskattu — Ld −3': 'bridge smashed — Ld −3',
  'KILVET ROMAHTIVAT': 'SHIELDS COLLAPSE',
  'runkovuoto (+D3 vauriota)': 'hull breach (+D3 damage)',
  'laipiot romahtivat (+D6 vauriota)': 'bulkheads collapse (+D6 damage)',
  'lightning arc ja whip eivät ammu vasempaan kaareen': 'lightning arc and whip cannot fire into the port arc',
  'lightning arc ja whip eivät ammu oikeaan kaareen': 'lightning arc and whip cannot fire into the starboard arc',
  'lightning arc ei ammu': 'lightning arc cannot fire',
  'lightning arc ja particle whip eivät ammu': 'lightning arc and particle whip cannot fire',
  'ei voi kääntyä, Ld −1 pysyvästi': 'cannot turn, Ld −1 permanently',
  'nopeus −5 cm, Ld −1 pysyvästi': 'speed −5 cm, Ld −1 permanently',
  'ei All Ahead Fullia, Ld −1 pysyvästi': 'no All Ahead Full, Ld −1 permanently',
  'Sepulchre ei toimi, Ld −2 pysyvästi': 'Sepulchre out of action, Ld −2 permanently',
  'Ld −3 pysyvästi': 'Ld −3 permanently',
  '+D3 vauriota, Ld −2 pysyvästi': '+D3 damage, Ld −2 permanently',
  '+D6 vauriota, Ld −2 pysyvästi': '+D6 damage, Ld −2 permanently',
  'spore cystit haavoittuivat — ei sporeja ennen korjausta': 'spore cysts injured — no spores until repaired',
  'oikean kyljen aseet haavoittuivat': 'starboard weapons wounded',
  'vasemman kyljen aseet haavoittuivat': 'port weapons wounded',
  'keula-aseet haavoittuivat': 'prow weapons wounded',
  'thorax-aseet haavoittuivat': 'thorax weapons wounded',
  'RASKAS HAAVA — vuotaa 1 vaurion joka loppuvaiheessa kunnes korjataan': 'HEAVY WOUND — bleeds 1 damage every end phase until repaired',
  'purkausventtiilit haavoittuivat — ei käännöksiä': 'discharge vents wounded — no turns',
  'synapsi katkesi — vaistoa ei voi ohittaa ennen korjausta': 'synapse severed — instinct cannot be overridden until repaired',
  'spore cystit repesivät pysyvästi': 'spore cysts ruptured permanently',
  'syvä haava (+D3 vauriota)': 'severe wound (+D3 damage)',
  'valtava verenvuoto (+D6 vauriota, Str 1 bio-plasma 2D6 cm)': 'massive haemorrhage (+D6 damage, Str 1 bio-plasma 2D6 cm)',
  'mikään ase ei ammu ennen korjausta': 'no weapon fires until repaired',
  'keula-aseet (ei patterit) vaikenivat': 'prow weapons (not batteries) silenced',
  'Come to New Heading vaatii Command checkin': 'Come to New Heading needs a Command check',
  'patterit vaikenivat': 'batteries silenced',
  'käännös enintään 45°': 'turns limited to 45°',
  'nopeus −10 cm': 'speed −10 cm',
  'erikoiskäskyä yritettäessä D6 = 1 → 1 vaurio': 'attempting a special order: D6 = 1 → 1 damage',
  'Ld −1 pysyvästi': 'Ld −1 permanently',
  'shadowfield lakkasi toimimasta': 'shadowfield stopped working',
  'leech: −10 cm, ei All Ahead Fullia': 'leech: −10 cm, no All Ahead Full',
  /* catastrophic damage (tyranid table) */
  'ajelehtiva raato': 'a drifting carcass',
  'kuolinkouristukset — ajelehtii ja heittää taulukkoa uudelleen liikkeen jälkeen': 'death throes — drifts and rolls on the table again after moving',
  'BIOLOGINEN PURKAUS — pyro-acid-isku 3D6 cm:n säteelle, FP = aloitusvauriot': 'BIOLOGICAL ERUPTION — pyro-acid strike within 3D6 cm, FP = starting hits',
  'BIO-PLASMARÄJÄHDYS — bio-plasma 3D6 cm:n säteelle, Str = puolet aloitusvaurioista': 'BIO-PLASMA DETONATION — bio-plasma within 3D6 cm, Str = half the starting hits',
  /* Mechanicus gifts */
  'Hätävirtavarasto — crippled vähentää kilpiä, turretteja ja aseita vain 25 % (ordnance puolittuu normaalisti)': 'Emergency power reserve — crippled reduces shields, turrets and weapons by only 25 % (ordnance is halved as normal)',
  'Kehittyneet moottorit — +5 cm nopeus, +1D6 All Ahead Fullilla': 'Advanced engines — +5 cm speed, +1D6 on All Ahead Full',
  'Repulsorikilpi — blast markerit eivät haittaa Ld:tä, liikettä eikä korjausta': 'Repulsor shield — blast markers do not affect Ld, movement or repairs',
  'Laivastopuolustustornit — +2 turret jollekin alukselle 15 cm säteellä': 'Fleet defence turrets — +2 turrets for one ship within 15 cm',
  'Gyrotähtäin — aseet 75 % (ei 50 %) AAF/CNH/Burn Retros -käskyillä': 'Gyro-stabilised targeting — weapons at 75 % (not 50 %) on AAF/CNH/Burn Retros orders',
  'Tehostetut aserelet — patterit siirtyvät sarakkeen vasemmalle, lanssin 6 = 2 osumaa': 'Augmented weapon relays — batteries shift one column left, a lance 6 = 2 hits',
  /* Quest for Knowledge subplots */
  'Pitkä partio: jokainen AdMech-alus heittää D6 — 1 = D3 vauriota, 2 = −1 Ld Lock On/Reload -käskyihin': 'Extended duty: every AdMech ship rolls a D6 — 1 = D3 damage, 2 = −1 Ld for Lock On/Reload orders',
  'Xenos-logiikka: jokainen AdMech-alus heittää D6 — 1–3 = heitto kriittisten taulukolle': 'Xenos logic: every AdMech ship rolls a D6 — 1–3 = a roll on the critical table',
  'Mimic-ajolaite: laivastoon lisätään risteilijäksi naamioitu transport, joka on 0 VP:n arvoinen': 'Mimic drive: a transport disguised as a cruiser joins the fleet, worth 0 VP',
  'Pyhä alus: yksi AdMech-alus on suojeltava — sitä ei saa päästää crippled-tilaan (kampanjatavoite, ei pelivaikutusta)': 'Sacred ship: one AdMech ship must be protected — it must not become crippled (campaign objective, no in-game effect)',
  'Palkinto: nimetty vihollisalus on tuhottava tai lamautettava': 'Prize: a named enemy ship must be destroyed or crippled',
  'Koealus: yhdellä risteilijällä satunnainen parannus + sivuvaikutus': 'Experimental ship: one cruiser gets a random improvement + a side effect',
  'ei subplotia (tilannetyökalu)': 'no subplot (scenario tool)',
  /* experimental ship */
  'kaikkien aseiden kantama +15 cm': 'all weapons +15 cm range',
  '+1 kilpi': '+1 shield',
  'turretit heittävät ohilaukaukset uudelleen': 'turrets re-roll misses',
  'saa kääntyä +45° enemmän': 'may turn 45° further',
  'ystävälliset alukset 15 cm säteellä +1 Ld': 'friendly ships within 15 cm +1 Ld',
  'dorsal-lanssi ohittaa kilvet kuutosella': 'dorsal lance ignores shields on a six',
  'patterit ja lanssit −50 %': 'batteries and lances −50 %',
  '−2 hit pointia': '−2 hit points',
  '−2 turrettia': '−2 turrets',
  'täytyy liikkua 5 cm enemmän ennen käännöstä': 'must move 5 cm more before turning',
  '−5 cm nopeus': '−5 cm speed',
  'dorsal-lanssi osuu vain kuutosella': 'dorsal lance hits only on a six',
  /* hand-written weapon profiles in rules.js (generated profiles are English) */
  'selkäpatteri': 'Dorsal weapons battery',
  'vasen patteri': 'Port weapons battery',
  'oikea patteri': 'Starboard weapons battery',
  'vasen patteri 45': 'Port weapons battery (45 cm)',
  'oikea patteri 45': 'Starboard weapons battery (45 cm)',
  'vasen patteri 30': 'Port weapons battery (30 cm)',
  'oikea patteri 30': 'Starboard weapons battery (30 cm)',
  'patteri': 'Weapons battery',
  'keulapatteri': 'Prow weapons battery',
  'selkälanssi': 'Dorsal lance battery',
  'vasen lanssi': 'Port lance battery',
  'oikea lanssi': 'Starboard lance battery',
  'keulalanssi': 'Prow lance',
  'keulatorpedot': 'Prow torpedoes',
  'torpedot': 'Torpedoes',
  'vasen hangaari': 'Port launch bays',
  'oikea hangaari': 'Starboard launch bays',
  'selkähangaarit': 'Dorsal launch bays',
  'vasen gunz': 'Port gunz',
  'oikea gunz': 'Starboard gunz',
  'keulagunz': 'Prow gunz',
  'gunz': 'Gunz battery',
  'vasen heavy gunz': 'Port heavy gunz',
  'oikea heavy gunz': 'Starboard heavy gunz',
  'keulan heavy gunz': 'Prow heavy gunz',
  'keulan bombardment cannon': 'Prow bombardment cannon',
  'torpedo launcha': 'Prow torpedo launcha',
  'pyro-acid-purkaus': 'pyro-acid eruption',
  /* attack craft */
  'tyranidihävittäjä': 'tyranid fighter',
  'tyranidirynnäkkövene': 'tyranid assault boat',
  'rynnäkkövene': 'assault boat',
  'hävittäjä': 'fighter',
  'pommittaja': 'bomber',
  'Impaler-rynnäkkömoduuli': 'Impaler assault module'
};

const RYHMA = { 'hävittäjä': 'fighter', 'pommittaja': 'bomber', 'rynnäkkövene': 'assault boat', 'rynnäkkömoduuli': 'assault module' };

const PUOLET = {
  'Tyranidit': 'Tyranids', 'Orkit': 'Orks', 'Necronit': 'Necrons', 'Imperiumi': 'Imperium',
  'Inkvisitio': 'Inquisition', 'Puolustukset': 'Defences', 'Lisäalukset': 'Additional vessels'
};

const VAIHEET = {
  'Pystytys': 'Setup', 'Käskyt': 'Orders', 'Liikkuminen': 'Movement', 'Ampuminen': 'Shooting',
  'Ordnance': 'Ordnance', 'Loppuvaihe': 'End phase', 'Lopputulos': 'Result', 'Tilanne': 'Situation',
  'Mimic Engines': 'Mimic Engines'
};

const KASKYT = {
  'Täyttä vauhtia': 'All Ahead Full', 'Uusi suunta': 'Come to New Heading', 'Jarrutus': 'Burn Retros',
  'Lukitus': 'Lock On', 'Lataus': 'Reload Ordnance', 'Iskuvalmius': 'Brace for Impact'
};

const BOARDING = {
  'Pattitilanne': 'Stalemate', 'Rankka taistelu': 'Heavy Fighting', 'Torjuttu': 'Driven Back',
  'Ryntäys': 'Stormed', 'Murskavoitto': 'Overwhelmed'
};

const REUNA = { vasen: 'left', oikea: 'right', 'ylä': 'top', ala: 'bottom' };
const KUVE = { keula: 'its bow', kylki: 'its beam', 'perä': 'its stern' };

/* --------------------------------------------------------- the rules */

const SAANNOT = [];
/** r(regex, replacement): replacement is a string ($1 ...) or a function. */
function r(re, rep) { SAANNOT.push([re, rep]); }

/* Fragment translation for captured groups: dictionary first, otherwise
   the generic rules (so a fragment is never left worse than the line). */
function sana(s) {
  if (s == null) return s;
  if (Object.prototype.hasOwnProperty.call(SANASTO, s)) return SANASTO[s];
  return kaanna(s, YLEISET_ALKU);
}
const ase = (s) => (Object.prototype.hasOwnProperty.call(SANASTO, s) ? SANASTO[s] : s);
const puoli = (s) => String(s).replace(/^(Tyranidit|Orkit|Necronit|Imperiumi|Inkvisitio|Puolustukset|Lisäalukset)(?= [AB]$|$)/, (m) => PUOLET[m]);
const monikko = (n, yks, mon) => n + ' ' + (+n === 1 ? yks : mon);

/* List names of the research rosters and archetype lists (tools/rosters.js,
   tutkimus/listat/*.builds.js: "IN · kantama 60 cm", "Orkit · vain
   capitaleja") and cell labels built from them -> English. Only the words
   these names use; ship class names and numbers are kept. */
const LISTA = [
  [/^Orkit(?= ·)/, 'Orks'],
  [/\bkantama (\d+) cm/g, 'range $1 cm'],
  [/\bhangaarit (\d+)/g, 'launch bays $1'],
  [/\bHP isot rungot/g, 'HP big hulls'],
  [/\bKill Kroozerit/g, 'Kill Kroozers'],
  [/\+ Brutet\b/g, '+ Brutes'],
  [/\+ Rokit\b/g, '+ Roks'],
  [/\blähitaistelija/g, 'brawler'],
  [/\bpuolet escortteja/g, 'half escorts'],
  [/\bescortit\b/g, 'escorts'],
  [/\bvain capitaleja/g, 'capital ships only'],
  [/\btorpedot (max|keskitaso|min)\b/g, (m, k) => 'torpedoes ' + (k === 'keskitaso' ? 'medium' : k)],
  [/Murder-lanssi/g, 'Murder lance'],
  [/\blanssit\b/g, 'lances'],
  [/\bseka\b/g, 'mixed'],
  [/\bpatterit\b/g, 'batteries'],
];
function lista(name) {
  if (typeof name !== 'string') return name;
  let s = name;
  for (const [re, rep] of LISTA) s = s.replace(re, rep);
  return puoli(s);
}

/* ===== A. tests with a re-roll (ldTest label + commander/Hive Mind re-roll) */
r(/ — komentajan re-roll → /, ' — commander re-roll → ');
r(/\(jäljellä (\d+), Fleets s\. 11\)\./, '($1 left, Fleets p. 11).');
r(/ asteroidinavigointi: /, ' asteroid navigation: ');
r(/ synapsi \(irtautuminen\) /, ' synapse (disengage) ');
r(/ synapsi laivueelle /, ' synapse for squadron ');
r(/ synapsi alukselle /, ' synapse for ship ');
r(/ irtautuminen: (\d+) > /, ' disengage: $1 > ');
r(/ rammaus (\d+)D6: /, ' ram $1D6: ');
r(/ kohteenvalinta: /, ' target selection: ');
r(/ Sepulchre-testi: /, ' Sepulchre test: ');

/* ===== B. terrain navigation */
r(/^(.+?) navigoi kentän (.+?): /, '$1 navigates $2: ');
r(/, escort-uusinta (\d+)/, ', escort re-roll $1');
r(/^(.+?) epäonnistui asteroidinavigoinnissa: (.+) — (\d+) osumaa\.$/, (m, a, b, c) => a + ' failed asteroid navigation: ' + b + ' — ' + monikko(c, 'hit', 'hits') + '.');
r(/ navigoi warp riftin: /, ' navigates the warp rift: ');
r(/ ✔ — siirtyi 2D6×10 = (\d+) cm\./, ' ✔ — moved 2D6×10 = $1 cm.');
r(/ katosi warp riftiin: /, ' vanished into the warp rift: ');
r(/ — poistuu taistelusta\./, ' — removed from the battle.');
r(/^ {2}Kilvet torjuivat (\d+) asteroidiosumaa \(ei blast markereita\)\./, '  Shields stopped $1 asteroid hits (no blast markers).');

/* ===== C. scenario intro (situation table) */
r(/^TILANNE: (.+) — (.+?) cm, vuoro (\d+)\/(\d+)\.$/, 'SITUATION: $1 — $2 cm, turn $3/$4.');
r(/^Jatketaan: /, 'Continuing: ');
r(/ · vuoron aloittaja /, ' · first player ');
r(/ · siemen (\d+)\.$/, ' · seed $1.');
r(/\b(liikkumisvaihe|ampumavaihe|ordnance-vaihe|loppuvaihe)\b/, (m) => ({ liikkumisvaihe: 'movement phase', ampumavaihe: 'shooting phase', 'ordnance-vaihe': 'ordnance phase', loppuvaihe: 'end phase' }[m]));
r(/^Muistiinpano: /, 'Note: ');
r(/ · torpedot ammuttu/, ' · torpedoes fired');
r(/ · bayt tyhjät/, ' · bays empty');
r(/( · )hylky(?= · |$)/, '$1hulk');
r(/^Pöydällä (\d+) blast markeria\.$/, (m, n) => monikko(n, 'blast marker', 'blast markers') + ' on the table.');
r(/^Pöydällä (\d+) ordnance-markeria\.$/, (m, n) => monikko(n, 'ordnance marker', 'ordnance markers') + ' on the table.');

/* ===== D. battle intro */
r(/^━━ Vuoro (\d+) · /, '━━ Turn $1 · ');
r(/ (\d+) p vs\. (.+?) (\d+) p, /, ' $1 pts vs. $2 $3 pts, ');
r(/, ei vuororajaa \(turvaraja (\d+)\)\.$/, ', no turn limit (safety limit $1).');
r(/, (\d+) vuoroa\.$/, ', $1 turns.');
r(/^Muodostelmat: /, 'Formations: ');
r(/ (Pallo|Kiila|Risti)(?= · | → )/g, (m, f) => ' ' + { Pallo: 'Sphere', Kiila: 'Wedge', Risti: 'Cross' }[f]);
r(/ → kartta ([A-D]) — (pallo saartaa kiilan|risti, laivastot rinnakkain|pallo molemmilla reunoilla|kiila kiilaa vastaan) /, (m, k, d) => ' → map ' + k + ' — ' + {
  'pallo saartaa kiilan': 'sphere envelops the wedge', 'risti, laivastot rinnakkain': 'cross, fleets side by side',
  'pallo molemmilla reunoilla': 'sphere on both edges', 'kiila kiilaa vastaan': 'wedge against wedge' }[d] + ' ');
r(/\(taulukko antaa suoraan\)/, '(set directly by the table)');
r(/\(jaettu tulos, heitot (\d+) \(\+(\d+)\) vs (\d+) \(\+(\d+)\), (.+?) valitsi\)/, '(split result, rolls $1 (+$2) vs $3 (+$4), $5 chose)');
r(/^Siemen (\d+)\. Sääntöversio: /, 'Seed $1. Rules version: ');
r(/^TULIDUELLI — ei liikettä\. Etäisyys (\d+) cm · (.+?) näyttää (\S+), (.+?) (\S+)\. Vain Lock On, Reload ja Brace käytössä\.$/,
  (m, d, a, ka, b, kb) => 'GUNNERY DUEL — no movement. Range ' + d + ' cm · ' + a + ' shows ' + (KUVE[ka] || ka) + ', ' + b + ' ' + (KUVE[kb] || kb) + '. Only Lock On, Reload and Brace are available.');
r(/^Maasto: Method 2 \/ (.+?) · pöytä (.+?) cm · (\d+) sektoria, kynnys (\d+)\+ · (\d+) kappaletta( · sijainnit arvottu)?$/,
  (m, z, t, s, k, b, sij) => 'Terrain: Method 2 / ' + z + ' · table ' + t + ' cm · ' + s + ' sectors, threshold ' + k + '+ · ' + b + ' bodies' + (sij ? ' · positions randomised' : ''));
r(/^(\s+)Aurinkoreuna: D6 = (\d+) → (vasen|oikea|ylä|ala)reuna\. Nauhamaiset kappaleet asetetaan sen suuntaisesti\.$/,
  (m, sp, d, e) => sp + 'Sunward edge: D6 = ' + d + ' → ' + REUNA[e] + ' edge. Band-shaped bodies are placed parallel to it.');
r(/^(\s+)Sektori (\d+): D6 = (\d+) — tyhjä\.$/, '$1Sector $2: D6 = $3 — empty.');
r(/^(\s+)Sektori (\d+): D6 = (\d+) ✔ · (.+?) D6 = (\d+)(?: \(uusinta (\d+)\))?$/, (m, sp, a, b, z, c, u) => sp + 'Sector ' + a + ': D6 = ' + b + ' ✔ · ' + z + ' D6 = ' + c + (u ? ' (re-roll ' + u + ')' : ''));
r(/^(\s+)→ (.+?) — koko pöydän ilmiö, ei sijoiteta kappaleena \(ei toteutettu simulaatiossa\)\.$/, '$1→ $2 — table-wide phenomenon, not placed as a body (not implemented in the simulation).');
r(/^Maasto-RNG: Method 2 \/ Primary Biosphere · aurinkoreuna (vasen|oikea|ylä|ala) \(D6=(\d+)\) · /, (m, e, d) => 'Terrain RNG: Method 2 / Primary Biosphere · sunward edge ' + REUNA[e] + ' (D6=' + d + ') · ');
r(/\balue (\d+): /g, 'area $1: ');
r(/ \(tyhjä\)/g, ' (empty)');
r(/ · (\d+) kuuheittoa jäi pöydän ulkopuolelle/, ' · $1 moon rolls fell outside the table');
r(/^(.+?): Ld (\d+) \(heitto (\d+)\)/, '$1: Ld $2 (roll $3)');
r(/ · Gift (\d+): (.+)$/, (m, n, g) => ' · Gift ' + n + ': ' + sana(g));
r(/^Quest for Knowledge (\d+): (.+)$/, (m, n, q) => 'Quest for Knowledge ' + n + ': ' + sana(q));
r(/^Koealus (.+?): (.+) — sivuvaikutus: (.+)$/, (m, s, a, b) => 'Experimental ship ' + s + ': ' + sana(a) + ' — side effect: ' + sana(b));
r(/^Pyhä alus: /, 'Sacred ship: ');
r(/^Palkinto: /, 'Prize: ');
r(/^Aloittajaheitot: (.+) — (.+?) valitsee ensimmäisen vuoron\.$/, 'First-turn rolls: $1 — choice of first turn: $2.');

/* ===== E. disengaging */
r(/^(.+?) ei voi irtautua: ei hive shipiä synapsikantamalla /, '$1 cannot disengage: no hive ship within synapse range ');
r(/ — irtautuminen epäonnistui: synaptic control /, ' — disengage failed: synaptic control ');
r(/ — irtautuminen epäonnistui: Ld-testi /, ' — disengage failed: Ld test ');
r(/; ei ammu, laukaise eikä anna käskyjä tällä vuorolla/, '; will not shoot, launch or give orders this turn');
r(/; putoaa laivueesta eikä voi liittyä takaisin/, '; drops out of its squadron and cannot rejoin');
r(/\+(\d+) blast markerit\b/g, '+$1 blast markers');
r(/\+3 taivaanilmiö/, '+3 celestial phenomenon');
r(/−(\d+) vihollista 15 cm:n sisällä/, (m, n) => '−' + n + (+n === 1 ? ' enemy' : ' enemies') + ' within 15 cm');
r(/ fade out — irtautui automaattisesti liikevaiheen lopussa /, ' fade out — disengaged automatically at the end of the movement phase ');
r(/ irtautui taistelusta: Ld-testi /, ' disengaged from the battle: Ld test ');
r(/ — (-?\d+)\/(\d+) vauriopistettä jäljellä\.$/, ' — $1/$2 hits left.');
r(/^(.+?) on kiinni boarding-taistelussa — ei liiku\.$/, '$1 is locked in a boarding action — does not move.');

/* ===== F. instinct and synapse */
r(/ toimii vaistolla \(ehto (\d+)\): /, ' acts on instinct (condition $1): ');
r(/: ei erikoiskäskyä\.$/, ': no special order.');
r(/^🧠 Täysi kontrolli \(variantti synapse=full\): vuokaaviota ei noudateta — (\d+) yksikköä pelaajan ohjauksessa\.$/, '🧠 Full control (variant synapse=full): the flowchart is not followed — $1 units under player control.');
r(/ — synaptic control epäonnistui /, ' — synaptic control failed ');
r(/; muut hive shipit voivat silti yrittää\./, '; other hive ships may still try.');
r(/ aiheutti kriittisen alukselle /, ' inflicted a critical on ');

/* ===== G. massive claws and feeder tentacles */
r(/^🦴 (.+?) iskee massive claws -kynsillä alukseen (.+?): /, '🦴 $1 strikes $2 with massive claws: ');
r(/^ {2}Kynnet saivat otteen — (.+?) ei päästä irti ennen kuin toinen tuhoutuu \(/, '  The claws take hold — $1 will not let go until one of them is destroyed (');
r(/ liikkuu puolella nopeudella ja raahaa sitä/, ' moves at half speed and drags it');
r(/ liikkuu puolella nopeudella ja raahaa saalistaan/, ' moves at half speed and drags its prey');
r(/kumpikaan ei voi liikkua/, 'neither can move');
r(/; molemmat ampuvat puolella teholla\)\./, '; both fire at half strength).');
r(/^🪱 (.+?) iskee feeder tentacles -lonkeroilla alukseen (.+?): /, '🪱 $1 strikes $2 with feeder tentacles: ');
r(/ → (\d+) hit-and-run-iskua\./, (m, n) => ' → ' + monikko(n, 'hit-and-run attack', 'hit-and-run attacks') + '.');
r(/ → 1 vauriopiste ja hit-and-run\./, ' → 1 damage point and a hit-and-run.');
r(/^(.+?) raahaa kynsillä kiinni olevaa alusta (.+?) mukanaan\.$/, '$1 drags $2 along in its claws.');
r(/^🦴 (.+?) repii otteessaan olevaa alusta (.+?): /, '🦴 $1 tears at $2 in its grip: ');
r(/ \+ 1 lisäosuma \(kaksi osui\)/, ' + 1 extra hit (two hit)');
r(/ \(ohittaa kilvet\)/g, ' (ignores shields)');

/* ===== H. special orders */
r(/^(.+?) ei pääse All Ahead Fullille — komentoketju on jo sekaisin\.$/, '$1 cannot go All Ahead Full — the chain of command is already in disarray.');
r(/ painaa punaista nappia — All Ahead Full \(ei Command checkiä\)\./, ' hits the big red button — All Ahead Full (no Command check).');
r(/ \((synaptic control|vaisto), ei Command checkiä\)\./, (m, k) => ' (' + (k === 'vaisto' ? 'instinct' : k) + ', no Command check).');
r(/ ✘ · laivaston muut käskyt peruuntuvat tältä vuorolta\./, ' ✘ · the fleet’s other orders are cancelled for this turn.');
r(/\+1 koealus/, '+1 experimental ship');
r(/ \(Dark Eldar: läpäisee automaattisesti, Fleets s\. 342\)/, ' (Dark Eldar: passes automatically, Fleets p. 342)');
r(/: Superstructure Damaged — erikoiskäskyn yritys maksoi vaurion \(D6 = 1, /, ': Superstructure Damaged — attempting a special order cost a damage point (D6 = 1, ');

/* ===== I. ramming */
r(/^(.+?) yritti rammata alusta (.+?) — (\d+)D6 Ld-testi (\d+) > (\d+), ohi meni\.$/, '$1 tried to ram $2 — $3D6 Ld test $4 > $5, missed.');
r(/^💥 (.+?) RAMMAA aluksen (.+?)! /, '💥 $1 RAMS $2! ');
r(/ torjui rammausyrityksen /, ' stopped the ram attempt ');
r(/ ei torjunut rammausta /, ' did not stop the ram ');
r(/^ {2}(\d+)D6 vs panssari (\d+)\+ → (\d+) osumaa \(kilvet eivät suojaa\)\.$/, (m, d, a, h) => '  ' + d + 'D6 vs armour ' + a + '+ → ' + monikko(h, 'hit', 'hits') + ' (shields do not protect).');
r(/^ {2}Vastaisku (\d+)D6( \(keula-keula\))? vs (\d+)\+ → (\d+) osumaa rammaajaan\.$/, (m, d, kk, a, h) => '  Counter-blow ' + d + 'D6' + (kk ? ' (head-on)' : '') + ' vs ' + a + '+ → ' + monikko(h, 'hit', 'hits') + ' on the rammer.');
r(/^(.+?) jatkoi rammauksen jälkeen täyden liikkeensä \((\d+) cm\)\.$/, '$1 continued its full move after ramming ($2 cm).');

/* ===== J. movement */
r(/^(.+?) liikkui (\d+) cm/, '$1 moved $2 cm');
r(/, käännös (\d+)×/, ', turned $1×');
r(/, painovoimakäännös (\d+)°/, ', gravity turn $1°');
r(/ · aurinkoreuna (\w+), nopeus ([\d.]+) cm/, ' · sunward edge $1, speed $2 cm');
r(/ \(toinen liike\)/, ' (second move)');
r(/ · maasto\/blast markerit −5 cm/, ' · terrain/blast markers −5 cm');
r(/ · pöydän reunassa/, ' · at the table edge');
r(/ · pysähtyi kontaktiin/, ' · stopped at contact');
r(/ · jalustakontakti/, ' · base contact');
r(/^(.+?) käytti painovoimakentän ilmaiseen (\d+)° loppukäännökseen\.$/, '$1 used the gravity well for a free $2° turn at the end of its move.');
r(/^(.+?) pysähtyi aluksen (.+?) sporepilveen — blast marker sen kylkeen /, '$1 stopped in the spore cloud of $2 — blast marker placed against it ');
r(/^(.+?) kärsi vaurion liikkuessaan (blast markerien|sporepilven) läpi \(D6=6\)\.$/, (m, s, v) => s + ' took damage moving through ' + (v === 'sporepilven' ? 'the spore cloud' : 'blast markers') + ' (D6=6).');
r(/^⇤ (.+?) irtautui taistelusta pöydän reunan yli /, '⇤ $1 disengaged over the table edge ');
r(/ ajautui pöydän reunan yli — irtautui taistelusta/, ' drifted over the table edge — disengaged from the battle');
r(/ \((-?\d+)\/(\d+) vauriopistettä jäljellä\)\./, ' ($1/$2 hits left).');
r(/^⚠ (.+?) ajoi ordnanceen: /, '⚠ $1 ran into ordnance: ');
r(/boarding-torpedosalvo Str/g, 'boarding torpedo salvo Str');
r(/\btorpedosalvo Str/g, 'torpedo salvo Str');
r(/\b(\d+) laivueen aalto\b/g, (m, n) => 'a wave of ' + monikko(n, 'squadron', 'squadrons'));
r(/^⚓ (.+?) julistaa BOARDING-hyökkäyksen alukseen (.+?) — ei ammu eikä laukaise ordnancea tällä vuorolla\.$/, '⚓ $1 declares a BOARDING attack on $2 — will not shoot or launch ordnance this turn.');
r(/^CAP-markerit ajautuivat blast markereihin aluksen (.+?) mukana: (\d+) laivuetta tuhoutui \(D6 = 6\)\.$/, (m, s, n) => 'CAP markers drifted into blast markers with ' + s + ': ' + monikko(n, 'squadron', 'squadrons') + ' destroyed (D6 = 6).');
r(/^Hylky (.+?) ajelehti pois pöydältä\.$/, 'Hulk $1 drifted off the table.');
r(/^Hylky (.+?) ajelehti kohteeseen (.+?) ja tuhoutui\.$/, 'Hulk $1 drifted into $2 and was destroyed.');
r(/^(Kouristeleva raato|Palava hylky) (.+?) ajelehti (\d+) cm — uusi katastrofiheitto\.$/, (m, k, s, d) => (k === 'Palava hylky' ? 'Blazing hulk ' : 'Convulsing carcass ') + s + ' drifted ' + d + ' cm — new catastrophic roll.');
r(/^Hylky (.+?) ajelehti (\d+) cm\.$/, 'Hulk $1 drifted $2 cm.');

/* ===== K. shooting */
r(/ tähtää muuhun kuin lähimpään: Ld-testi /, ' targets something other than the nearest: Ld test ');
r(/ \(−1 escort drone -suoja\)/, ' (−1 escort drone screen)');
r(/^ {2}(\d+) osumaa ei voinut kohdistua kenellekään kelvolliselle laivueen alukselle /, (m, n) => '  ' + monikko(n, 'hit', 'hits') + ' could not be allocated to any eligible ship of the squadron ');
r(/: yhdistetty patterituli FP /, ': combined battery fire FP ');
r(/ puolitettuna = /, ' halved = ');
r(/, kohde luetaan lähestyväksi \((lightning arc|Eldar-patteri)\)/, (m, w) => ', target counts as closing (' + (w === 'Eldar-patteri' ? 'Eldar battery' : w) + ')');
r(/, kohde (lähestyy|loittonee|sivuttain|Defences-sarake)/, (m, k) => ', target ' + { 'lähestyy': 'closing', loittonee: 'moving away', sivuttain: 'abeam', 'Defences-sarake': 'Defences column' }[k]);
r(/−1 lähietäisyys/g, '−1 close range');
r(/\+1 yli 30 cm/g, '+1 over 30 cm');
r(/\+1 holofieldit/g, '+1 holofields');
r(/ · Lock On uusinta \+(\d+)/, ' · Lock On re-roll +$1');
r(/^(.+?) ampui ordnancea \((\d+)D6, (\d+)\+\): ei osumia\.$/, '$1 fired at ordnance ($2D6, $3+): no hits.');
r(/ ampui CAP-hävittäjää \(/, ' fired at a CAP fighter (');
r(/\): osuma — yksi CAP-laivue tuhoutui \((\d+) jäljellä\)\./, '): hit — one CAP squadron destroyed ($1 left).');
r(/ ampui attack craft -aaltoa \(/, ' fired at an attack craft wave (');
r(/\): osuma — koko aalto \((\d+) laivuetta\) tuhoutui\./, (m, n) => '): hit — the whole wave (' + monikko(n, 'squadron', 'squadrons') + ') destroyed.');
r(/ ampui torpedosalvoa \(/, ' fired at a torpedo salvo (');
r(/\): osuma — koko salvo räjähti\./, '): hit — the whole salvo exploded.');
/* weapon name before FP / Str in "X → Y: weapon FP n" */
r(/^(.+? → .+?: )(.+?) (FP|Str) (\d+)/, (m, a, w, k, n) => a + ase(w) + ' ' + k + ' ' + n);
r(/ \(gunz-heitto (\d+)\)/, ' (gunz roll $1)');
r(/, osuu aina 4\+ → /, ', always hits on 4+ → ');
r(/ · kriittiset 4\+$/, ' · criticals on 4+');
r(/ · phantom lance: 5-6 = 2 osumaa/, ' · phantom lance: 5-6 = 2 hits');
r(/ · relays: (\d+)× kuutonen tuplana/, ' · relays: $1× six counts double');
r(/ · pulsar-ketju \+(\d+)/, ' · pulsar chain +$1');
r(/ · (\d+) osumaa ohittaa kilvet( ja holofieldit \(kuutoset\))?/, (m, n, h) => ' · ' + n + (+n === 1 ? ' hit ignores' : ' hits ignore') + ' shields' + (h ? ' and holofields (sixes)' : ''));
r(/ \(lanssit ohittavat panssarin\)/, ' (lances ignore armour)');
r(/^(.+?) lataa NOVA CANNONIN — sapluuna (\d+) cm päähän\.$/, '$1 fires the NOVA CANNON — template $2 cm away.');
r(/^ {2}Scatter-noppa (\d+) — /, '  Scatter die $1 — ');
r(/suora osuma sapluunan asettelussa/, 'direct hit where placed');
r(/hajonta (\d+)D6 = (\d+) cm/, 'scatter $1D6 = $2 cm');
r(/ — holofield torjui Nova Cannonin laukauksen /, ' — holofield stopped the Nova Cannon shot ');
r(/ — holofield ei torjunut \((\d+)\) → (\d+) osumaa\./, (m, s, n) => ' — holofield failed (' + s + ') → ' + monikko(n, 'hit', 'hits') + '.');
r(/ KESKIREIÄSSÄ → (\d+) osumaa, panssari ei vaikuta\./, (m, n) => ' UNDER THE CENTRE HOLE → ' + monikko(n, 'hit', 'hits') + ', armour has no effect.');
r(/ sapluunan alla → 1 osuma\./, ' under the template → 1 hit.');
r(/^ {2}Ohi — sapluuna korvataan blast markerilla\./, '  Miss — the template is replaced by a blast marker.');

/* ===== L. saves, damage, criticals, destruction */
r(/ \(korvaa Bracen pelastuksen\)/, ' (replaces the Brace save)');
r(/, panssari (\d+)\+/, ', armour $1+');
r(/4\+ pelastus vaurioita vastaan\./, '4+ save against damage.');
r(/ yritti braceata mutta epäonnistui \(/, ' tried to brace but failed (');
r(/ torjui (\d+)\/(\d+) osumaa \((\d+)\+\)\./, ' saved $1/$2 hits ($3+).');
r(/^ {2}Kilvet imivät (\d+) osumaa \((\d+) blast marker\)\./, (m, n, b) => '  Shields absorbed ' + monikko(n, 'hit', 'hits') + ' (' + monikko(b, 'blast marker', 'blast markers') + ').');
r(/^ {2}Hylkyyn osui — uusi Catastrophic Damage -heitto\./, '  The hulk was hit — new Catastrophic Damage roll.');
r(/^ {2}⛨ Brace torjui (\d+) vauriota\./, '  ⛨ Brace saved $1 damage.');
r(/^ {2}▸ (.+?) kärsi (\d+) vauriota \((-?\d+)\/(\d+) jäljellä\)\.$/, '  ▸ $1 took $2 damage ($3/$4 left).');
r(/^ {2}🔥 Pyro-acid: lisäksi automaattinen Fire!-kriittinen\./, '  🔥 Pyro-acid: plus an automatic Fire! critical.');
r(/ on CRIPPLED — kilvet, turretit, aseet ja ordnance puolittuvat, nopeus −5 cm\./, ' is CRIPPLED — shields, turrets, weapons and ordnance are halved, speed −5 cm.');
r(/^ {2}✸ KRIITTINEN (\d+): (.+?) — (.+)$/, (m, n, nimi, fi) => '  ✸ CRITICAL ' + n + ': ' + nimi + ' — ' + sana(fi));
r(/^ {4}\+(\d+) lisävauriota\./, '    +$1 extra damage.');
r(/ TUHOUTUI — escort poistetaan ja tilalle asetetaan blast marker\./, ' DESTROYED — the escort is removed and replaced by a blast marker.');
r(/ TUHOUTUI — 2D6 = (\d+): Drifting Hulk, ajelehtiva hylky\./, ' DESTROYED — 2D6 = $1: Drifting Hulk, a drifting wreck.');
r(/ TUHOUTUI — 2D6 = (\d+): Blazing Hulk, palava hylky\./, ' DESTROYED — 2D6 = $1: Blazing Hulk, a burning wreck.');
r(/ TUHOUTUI — 2D6 = (\d+): (.+?), (.+)\.$/, (m, n, nimi, fi) => ' DESTROYED — 2D6 = ' + n + ': ' + nimi + ', ' + sana(fi) + '.');
r(/ (\d+) blast markeria, lanssiosumat Str (\d+) 3D6 cm säteellä\./, ' $1 blast markers, Str $2 lance hits within 3D6 cm.');
r(/ (\d+) blast markeria, lanssiosumat Str (\d+)\./, ' $1 blast markers, Str $2 lance hits.');
r(/ (\d+) blast markeria, pyro-acid FP (\d+) 3D6 cm säteelle\./, ' $1 blast markers, pyro-acid FP $2 within 3D6 cm.');
r(/ (\d+) blast markeria, bio-plasma Str (\d+) 3D6 cm säteelle \(kilvet ja holofieldit eivät suojaa\)\./, ' $1 blast markers, bio-plasma Str $2 within 3D6 cm (shields and holofields do not protect).');
r(/^ {2}Bio-plasmaräjähdys (\d+) cm: (.+?) saa Str (\d+) → (\d+) osumaa \(ohittaa kilvet ja holofieldit\)\.$/, (m, d, s, st, h) => '  Bio-plasma detonation ' + d + ' cm: ' + s + ' takes Str ' + st + ' → ' + monikko(h, 'hit', 'hits') + ' (ignores shields and holofields).');
r(/^ {2}Räjähdys (\d+) cm: (.+?) saa (\d+)D6 lanssiosumaa → (\d+)\.$/, '  Explosion $1 cm: $2 takes $3D6 lance hits → $4.');
r(/^ {2}Pyro-acid-purkaus (\d+) cm: /, '  Pyro-acid eruption $1 cm: ');
r(/^ {2}🩸 (.+?) suihkuttaa bio-plasmaa 2D6 = (\d+) cm: /, '  🩸 $1 sprays bio-plasma 2D6 = $2 cm: ');
r(/: ei kohteita\.$/, ': no targets.');
r(/^ {2}(.+?) väisti bio-plasman\.$/, '  $1 evaded the bio-plasma.');

/* ===== M. ordnance */
r(/^🚀 (.+?) laukaisee (Tau-ohjussalvon|leech-torpedosalvon|torpedosalvon) Str /, (m, s, k) => '🚀 ' + s + ' launches a ' + { 'Tau-ohjussalvon': 'Tau missile salvo', 'leech-torpedosalvon': 'leech torpedo salvo', torpedosalvon: 'torpedo salvo' }[k] + ' Str ');
r(/ \(launcha-heitto (\d+)\)/, ' (launcha roll $1)');
r(/ \(nopeus (\d+(?:–\d+)?) cm\)\.$/, ' (speed $1 cm).');
r(/^✈ (.+?) laukaisee (\d+) laivuetta: (.+?)(?=( \(variable launch capacity \d+\))?( — .+)?\.$)/, (m, s, n, lista) => '✈ ' + s + ' launches ' + monikko(n, 'squadron', 'squadrons') + ': ' + lista.split(', ').map(alus).join(', '));
r(/ — torjuntatehtävä kohti vihollisen ordnancea/, ' — interception mission against enemy ordnance');
r(/ — torjuntatehtävä \(odotusasema\)/, ' — interception mission (holding station)');
r(/ — CAP aluksella /, ' — CAP on ');
r(/ — isku alukseen /, ' — strike at ');
r(/ — torjuntatehtävä \(doktriini\)/, ' — interception mission (doctrine)');
r(/ — miinatehtävä /, ' — mine mission ');
r(/ — saattotehtävä /, ' — escort mission ');
r(/ — isku \(doktriini\)/, ' — strike (doctrine)');
r(/ \(doktriini\)\.$/, ' (doctrine).');
r(/^Variable launch capacity (\d+): (\d+) ylimääräistä attack craft -laivuetta poistettiin vuoron lopussa /, (m, c, n) => 'Variable launch capacity ' + c + ': ' + n + ' surplus attack craft ' + (+n === 1 ? 'squadron' : 'squadrons') + ' removed at the end of the turn ');
r(/^🌑 (.+?) avaa Sepulchren alukseen (.+?): Ld-testi /, '🌑 $1 opens the Sepulchre on $2: Ld test ');
r(/ — kapteeni palauttaa järjestyksen\./, ' — the captain restores order.');
r(/ — miehistö sekoaa: Ld −1 pysyvästi, ei erikoiskäskyjä \(ei edes Bracea\) seuraavan oman vuoron loppuun\./, ' — the crew loses its mind: Ld −1 permanently, no special orders (not even Brace) until the end of its next turn.');
r(/^🌑 (.+?) avaa Sepulchren: (\d+) ordnance-markeria tuhoutui 20 cm:n sisällä\./, (m, s, n) => '🌑 ' + s + ' opens the Sepulchre: ' + monikko(n, 'ordnance marker', 'ordnance markers') + ' destroyed within 20 cm.');
r(/^⚡ (.+?) laukaisee star pulsen 20 cm: (\d+) alusta osui, (\d+) ordnance-markeria tuhoutui\./, (m, s, a, o) => '⚡ ' + s + ' fires a star pulse 20 cm: ' + monikko(a, 'ship', 'ships') + ' hit, ' + monikko(o, 'ordnance marker', 'ordnance markers') + ' destroyed.');
r(/^🌀 (.+?) avaa portaalin alukseen (.+?) \(kilvet alhaalla, (\d+) cm\) — hit-and-run\./, '🌀 $1 opens a portal to $2 (shields down, $3 cm) — hit-and-run.');
r(/^🛡 (\d+) CAP-laivuetta irtautuu aluksesta (.+?)(?= vastustajan| torjumaan|\.$| \(Rulebook)/, (m, n, s) => '🛡 ' + monikko(n, 'CAP squadron breaks', 'CAP squadrons break') + ' away from ' + s);
r(/ vastustajan ordnance-vaiheessa/, ' in the opponent’s ordnance phase');
r(/ torjumaan vihollisen ordnancea/, ' to intercept enemy ordnance');
r(/^🛡 Combat Air Patrol torjui (\d+) laivuetta 1:1 aluksen (.+?) edessä/, (m, n, s) => '🛡 Combat Air Patrol intercepted ' + monikko(n, 'squadron', 'squadrons') + ' 1:1 in front of ' + s);
r(/ \((\d+) resilient-pelastusta\)/, (m, n) => ' (' + monikko(n, 'resilient save', 'resilient saves') + ')');
r(/^🛡 Combat Air Patrol tuhosi (boarding-)?torpedosalvon \(Str (\d+)\) aluksen (.+?) edessä — /, (m, b, n, s) => '🛡 Combat Air Patrol destroyed a ' + (b ? 'boarding ' : '') + 'torpedo salvo (Str ' + n + ') in front of ' + s + ' — ');
r(/^(.+ — )(.+?) selvisi 4\+ pelastuksella\.$/, (m, a, c) => a + alus(c) + ' survived on a 4+ save.');
r(/yksi CAP-laivue kului\./, 'one CAP squadron was used up.');
r(/^↪ Boarding-torpedot kääntyivät (\d+)° kohti alusta (.+?)\.$/, '↪ Boarding torpedoes turned $1° towards $2.');
r(/^💥 Miina-aalto \((\d+) laivuetta\) iskee alukseen (.+?) — vihollinen tuli koneiden liikkeen päähän\./, (m, n, s) => '💥 Mine wave (' + monikko(n, 'squadron', 'squadrons') + ') strikes ' + s + ' — the enemy came within the craft’s move.');
r(/^Ordnance-markeri poistui pöydältä\./, 'Ordnance marker left the table.');
r(/^Torpedosalvo osui kohteeseen (.+?) ja räjähti\.$/, 'Torpedo salvo hit $1 and exploded.');
r(/^Attack craft -aalto lensi asteroidikentän läpi: (\d+) laivuetta tuhoutui\./, (m, n) => 'Attack craft wave flew through the asteroid field: ' + monikko(n, 'squadron', 'squadrons') + ' destroyed.');
r(/^Torpedosalvo ajautui blast markereihin ja tuhoutui \(D6 = 6\)\./, 'Torpedo salvo drifted into blast markers and was destroyed (D6 = 6).');
r(/^Attack craft -aalto ajautui blast markereihin ja tuhoutui \(D6 = 6, (\d+) laivuetta\)\./, (m, n) => 'Attack craft wave drifted into blast markers and was destroyed (D6 = 6, ' + monikko(n, 'squadron', 'squadrons') + ').');
r(/^⚓ Miina-aalto \((\d+) laivuetta\) jäi asemiin vihollisen reitille\./, (m, n) => '⚓ Mine wave (' + monikko(n, 'squadron', 'squadrons') + ') took position on the enemy’s route.');
r(/^Torpedosalvot törmäsivät — molemmat räjähtivät ennenaikaisesti\./, 'Torpedo salvoes collided — both detonated prematurely.');
r(/^Hävittäjät tuhosivat torpedosalvon \((.+?) selvisi 4\+ pelastuksella ja pysähtyi\)\./, (m, c) => 'Fighters destroyed a torpedo salvo (' + alus(c) + ' survived on a 4+ save and stopped).');
r(/^Hävittäjät tuhosivat torpedosalvon \(yksi laivue kului\)\./, 'Fighters destroyed a torpedo salvo (one squadron was used up).');
r(/^Hävittäjätaistelu: (\d+) laivuetta tuhoutui puolin ja toisin/, (m, n) => 'Dogfight: ' + monikko(n, 'squadron', 'squadrons') + ' destroyed on both sides');
r(/, (\d+) resilient-pelastusta \(pysähtyivät\)/, (m, n) => ', ' + monikko(n, 'resilient save', 'resilient saves') + ' (they stopped)');
r(/^🛡 Torjunta-aalto \((.+?)\) torjui (.+)\.$/, (m, s, mita) => '🛡 Interception wave (' + s + ') intercepted ' + torjunta(mita) + '.');
r(/^Torpedosalvo alukseen /, 'Torpedo salvo at ');
r(/: salvo tuhoutui kokonaan\./, ': the salvo was destroyed completely.');
r(/ — sporet eivät torju tyranidien ordnancea/, ' — spores do not stop tyranid ordnance');
r(/ — turretit \((\d+)D6(?:, (\d+)\+)?(?:, (\d+) sporea 6\+:lla blast markerien takia)?\) (pysäyttivät|pudottivat) (\d+)( laivuetta)?/,
  (m, d, k, sp, verbi, n, lv) => ' — turrets (' + d + 'D6' + (k ? ', ' + k + '+' : '') + (sp ? ', ' + sp + ' spores on 6+ because of blast markers' : '') + ') ' +
    (verbi === 'pysäyttivät' ? 'stopped ' : 'shot down ') + (lv ? monikko(n, 'squadron', 'squadrons') : n));
r(/ — turretit jo käytetty attack crafteihin/, ' — turrets already used against attack craft');
r(/ — turretit jo käytetty torpedoihin/, ' — turrets already used against torpedoes');
r(/^🚀 Boarding-torpedot osuvat alukseen /, '🚀 Boarding torpedoes hit ');
r(/^🚀 Torpedot osuvat alukseen /, '🚀 Torpedoes hit ');
r(/ → (\d+) hit-and-run-iskua \(ei vauriopisteitä\)/, (m, n) => ' → ' + monikko(n, 'hit-and-run attack', 'hit-and-run attacks') + ' (no damage points)');
r(/ \(Eldar: (\d+) ohilaukausta uusittiin\)/, (m, n) => ' (Eldar: ' + monikko(n, 'miss', 'misses') + ' re-rolled)');
r(/^Attack craft -aalto alukseen /, 'Attack craft wave at ');
r(/: koko aalto tuhoutui\./, ': the whole wave was destroyed.');
r(/^Rynnäkköveneet \((\d+)\) alukseen /, 'Assault boats ($1) at ');
r(/^✈ (\d+) pommituslaivuetta hyökkää alukseen /, (m, n) => '✈ ' + monikko(n, 'bomber squadron attacks', 'bomber squadrons attack') + ' ');
r(/ \(uusinta\)/g, ' (re-roll)');
r(/\] → (\d+) hyökkäystä vs /, (m, n) => '] → ' + monikko(n, 'attack', 'attacks') + ' vs ');
r(/^⚡ (.+?) teleporttaa iskuryhmän alukseen (.+?) \(kilvet alhaalla, (\d+) cm\)/, '⚡ $1 teleports a boarding party onto $2 (shields down, $3 cm)');
r(/ — Chosen Terminators, (\d+) noppaa\./, ' — Chosen Terminators, $1 dice.');

/* ===== N. end phase, hit-and-run, boarding, races */
r(/^🩸 (.+?): (\d+) vuotavaa raskasta haavaa\./, (m, s, n) => '🩸 ' + s + ': ' + monikko(n, 'bleeding heavy wound', 'bleeding heavy wounds') + '.');
r(/^🔥 (.+?): (\d+) sammuttamatonta tulipaloa\./, (m, s, n) => '🔥 ' + s + ': ' + monikko(n, 'fire', 'fires') + ' still burning.');
r(/^Loppuvaihe: poistetaan D6 = (\d+) blast markeria \((\d+) irrallista poistui, (\d+) jäljellä\)\./, (m, d, n, j) =>
  'End phase: remove D6 = ' + d + (+d === 1 ? ' blast marker (' : ' blast markers (') + monikko(n, 'loose one', 'loose ones') + ' removed, ' + j + ' left).');
r(/^(.+?) korjaus: (\d+)D6, ei (kuutosia|(\d+)\+ tuloksia) — (\d+) vauriota jäljellä\./, (m, s, d, k, n, j) => s + ' repairs: ' + d + 'D6, no ' + (k === 'kuutosia' ? 'sixes' : n + '+ results') + ' — ' + j + ' damage left.');
r(/^🔧 (.+?) korjaus: (\d+)D6 → (\d+)( kuutosta| × (\d+)\+), korjattiin: (.+)\.$/, (m, s, d, n, k, kk, l) => '🔧 ' + s + ' repairs: ' + d + 'D6 → ' + n + (kk ? ' × ' + kk + '+' : (+n === 1 ? ' six' : ' sixes')) + ', repaired: ' + l + '.');
r(/ torjui hit-and-run -iskun \(/, ' saved against the hit-and-run attack (');
r(/^ {2}Hit-and-run \((.+?)\) /, (m, s) => '  Hit-and-run (' + ({ 'rynnäkkövene': 'assault boat', 'boarding-torpedo': 'boarding torpedo' }[s] || s) + ') ');
r(/\) epäonnistui( \(.*\))?\.$/, ') failed$1.');
r(/^ {2}⛨ Brace torjui hit-and-run -iskun\./, '  ⛨ Brace saved against the hit-and-run attack.');
r(/\) osui escortiin: heitto (\d+)/, ') hit the escort: roll $1');
r(/ → alus tuhoutuu\./, ' → the ship is destroyed.');
r(/\) osui: heitto (\d+)/, ') hit: roll $1');
r(/ → kriittisten taulukko\./, ' → critical table.');
r(/ \((\d+) noppaa (.+?) → (\d+)\)/, ' ($1 dice $2 → $3)');
r(/ \(AdMech: uusinta (\d+)→(\d+)\)/, ' (AdMech: re-roll $1→$2)');
r(/ väisti boarding-yrityksen \(/, ' evaded the boarding attempt (');
r(/^ {2}(.+?) asettaa blast markerin kosketuskohtaan /, '  $1 places a blast marker at the point of contact ');
r(/^⚔ Boarding jatkuu: /, '⚔ Boarding continues: ');
r(/ \(arvo ([\d.]+) sis\. turretit, /, ' (value $1 incl. turrets, ');
r(/ \(arvo ([\d.]+), /, ' (value $1, ');
r(/\+4 nelinkertainen/g, '+4 quadruple');
r(/\+3 kolminkertainen/g, '+3 triple');
r(/\+2 kaksinkertainen/g, '+2 double');
r(/\+1 suurempi/g, '+1 larger');
r(/\+1 kohteella blast markereita/g, '+1 target in blast markers');
r(/\+2 kohde crippled/g, '+2 target crippled');
r(/\+1 kohde erikoiskäskyillä/g, '+1 target on special orders');
r(/ jatkokierros/g, ' later round');
r(/ 1\. kierros/g, ' round 1');
r(/ puolustaa \(keskikäytävä\)/g, ' defending (central corridor)');
r(/^ {2}Heitot: /, '  Rolls: ');
r(/ \(AdMech: hyökkääjä uusi (\d+)→(\d+), Fleets s\. 118\)/, ' (AdMech: attacker re-rolled $1→$2, Fleets p. 118)');
r(/^ {2}Tasapeli — alukset takertuvat toisiinsa ja taistelevat joka loppuvaiheessa kunnes toinen tuhoutuu\./, '  Draw — the ships stay locked together and fight every end phase until one is destroyed.');
r(/^ {2}(Pattitilanne|Rankka taistelu|Torjuttu|Ryntäys|Murskavoitto) \(ero (\d+)\): (.+?) menettää (\d+) vauriopistettä\.$/, (m, t, e, s, n) => '  ' + BOARDING[t] + ' (difference ' + e + '): ' + s + ' loses ' + monikko(n, 'damage point', 'damage points') + '.');
r(/ vallattiin — ajelehtiva hylky\./, ' was captured — a drifting hulk.');
r(/^ {2}Voittaja (.+?) inflicted /, '  Winner $1 inflicted ');
r(/^ {2}Häviäjä (.+?) inflicted /, '  Loser $1 inflicted ');
r(/^ {2}Boarding-taistelu jatkuu seuraavassa loppuvaiheessa\./, '  The boarding action continues in the next end phase.');
r(/^Tau-ohjukset: (\d+) kuutosta → salvo Str (\d+) /, (m, n, s) => 'Tau missiles: ' + n + (+n === 1 ? ' six' : ' sixes') + ' → salvo Str ' + s + ' ');
r(/^Tau-ohjussalvo hajosi kokonaan\./, 'Tau missile salvo broke up completely.');
r(/^🦠 Leech-torpedot osuvat alukseen /, '🦠 Leech torpedoes hit ');
r(/: (\d+) automaattista kriittistä \(ei panssariheittoa, /, (m, n) => ': ' + monikko(n, 'automatic critical', 'automatic criticals') + ' (no armour roll, ');
r(/^ {2}⛨ Brace torjui (\d+) leech-osumaa\./, (m, n) => '  ⛨ Brace saved ' + monikko(n, 'leech hit', 'leech hits') + '.');
r(/^ {2}(.+?): (\d+) leech-osumaa — nopeus −10 cm ja ei All Ahead Fullia kunnes kaikki on korjattu\./, (m, s, n) => '  ' + s + ': ' + monikko(n, 'leech hit', 'leech hits') + ' — speed −10 cm and no All Ahead Full until all are repaired.');
r(/^⚔ (.+?) laukaisee (\d+) Impaler-moduulia kohti alusta (.+?) \(30 cm, /, (m, s, n, t) => '⚔ ' + s + ' launches ' + monikko(n, 'Impaler module', 'Impaler modules') + ' at ' + t + ' (30 cm, ');
r(/^Impalerit alukseen /, 'Impalers at ');
r(/: kaikki pudotettiin \(moduulit palaavat, vaativat Reload Ordnancen\)\./, ': all shot down (the modules return and need Reload Ordnance).');
r(/^⚔ (\d+) Impaleria iskee alukseen /, (m, n) => '⚔ ' + monikko(n, 'Impaler strikes', 'Impalers strike') + ' ');
r(/ torjui Impalerin \(/, ' saved against the Impaler (');
r(/^ {2}Impaler-iskijät lyötiin \(D6 (.+?)\) — moduuli menetetty loppupeliksi /, '  The Impaler raiders were beaten back (D6 $1) — module lost for the rest of the game ');
r(/^ {2}⛨ Brace torjui Impalerin iskun\./, '  ⛨ Brace saved against the Impaler attack.');
r(/ ≥ 4: escort tuhoutuu /, ' ≥ 4: escort destroyed ');
r(/ < 4: escort selvisi\./, ' < 4: escort survived.');
r(/\) onnistui → kriittinen 2D6 = /, ') succeeded → critical 2D6 = ');
r(/^⛽ (\d+) Impaleria palasi emoaluksiinsa polttoaineen loputtua /, (m, n) => '⛽ ' + monikko(n, 'Impaler returned to its mothership', 'Impalers returned to their motherships') + ' as fuel ran out ');
r(/: kriittisen sijaan \+(\d+) VP \((.+?) yhteensä (\d+), /, ': +$1 VP instead of a critical ($2 total $3, ');
r(/^Mimic Engines: ei vaikutusta (.+?) -laivastoa vastaan /, 'Mimic Engines: no effect against the $1 fleet ');
r(/^Mimic Engines: (\d+) alusta tekee normaalin liikkeen ennen ensimmäistä vuoroa /, (m, n) => 'Mimic Engines: ' + monikko(n, 'ship makes', 'ships make') + ' a normal move before the first turn ');
r(/^Mimic Engines: (\d+) alusta yli 30 cm:n päässä — niitä ei voi kohdistaa ensimmäisellä vuorolla ennen kuin ne hyökkäävät /, (m, n) => 'Mimic Engines: ' + monikko(n, 'ship', 'ships') + ' more than 30 cm away — they cannot be targeted on the first turn until they attack ');
r(/^══════ TAISTELU PÄÄTTYI ══════$/, '══════ BATTLE OVER ══════');
r(/^(.+?): (\d+) vauriopistettä \+ (\d+) crippled \+ (\d+) tuhottua = (-?\d+) VP$/, (m, s, d, c, t, v) =>
  s + ': ' + monikko(d, 'damage point', 'damage points') + ' + ' + c + ' crippled + ' + t + ' destroyed = ' + v + ' VP');
r(/^TASAPELI\.$/, 'DRAW.');
r(/^VOITTAJA: /, 'WINNER: ');

/* ===== O. generic phrases and words (after every template) */
const YLEISET_ALKU = SAANNOT.length;
r(/\b(Täyttä vauhtia|Uusi suunta|Jarrutus|Lukitus|Lataus|Iskuvalmius)\b/g, (m) => KASKYT[m]);
r(/\bLaivue\b/g, 'Squadron');
r(/\blaivueelle\b/g, 'for squadron');
r(/\balukselle\b/g, 'for ship');
r(/\bLd-testi\b/g, 'Ld test');
r(/\bLd-testillä\b/g, 'on a Ld test');
r(/(\d+) osumaa\b/g, (m, n) => monikko(n, 'hit', 'hits'));
r(/\b1 osuma\b/g, '1 hit');
r(/\b(\d+) vauriota\b/g, '$1 damage');
r(/\bvauriopistettä\b/g, 'damage points');
r(/\b(\d+) laivuetta\b/g, (m, n) => monikko(n, 'squadron', 'squadrons'));
r(/\bjäljellä\b/g, 'left');
r(/ \(kilvet eivät suojaa\)/g, ' (shields do not protect)');
/* terrain names (rules.js / terrain.js) */
r(/Asteroidikenttä/g, 'Asteroid field');
r(/asteroidikenttä/g, 'asteroid field');
r(/Kaasu-\/pölypilvi/g, 'Gas/dust cloud');
r(/kaasu-\/pölypilvi/g, 'gas/dust cloud');
r(/Keskikokoinen planeetta/g, 'Medium planet');
r(/Pieni planeetta/g, 'Small planet');
r(/\bPlaneetta\b/g, 'Planet');
r(/\bplaneetta\b/g, 'planet');
r(/\bKuu\b/g, 'Moon');
/* rules.js hand-written cruiser variants in ship names: "Gothic (nova-keula)" */
r(/\((nova|torpedo|gunz)-?keula\)/g, '($1 prow)');
r(/ \(rengas\)/g, ' (ring)');
/* attack craft names "Fury-hävittäjä" */
r(/\b([A-Z][A-Za-z]+)-(hävittäjä|pommittaja|rynnäkkövene|rynnäkkömoduuli)/g, (m, n, k) => n + ' ' + RYHMA[k]);
r(/tyranidihävittäjä/g, 'tyranid fighter');
r(/tyranidirynnäkkövene/g, 'tyranid assault boat');
r(/\brynnäkkövene\b/g, 'assault boat');
/* side names ("Tyranidit", "Orkit A") */
r(/(^|[\s(:,])(Tyranidit|Orkit|Necronit|Imperiumi|Inkvisitio|Puolustukset|Lisäalukset)(?=$|[\s):,.·—'’-])/g, (m, a, s) => a + PUOLET[s]);
/* page references: "Rulebook s. 56", "Fleets s. 416-417", "RB s. 57" */
r(/\b(Rulebook|Fleets|RB|FL)( v[\d.]+)? s\. (\d+)/g, (m, k, v, n) => k + (v || '') + ' p. ' + n);

function alus(s) {
  s = String(s).trim();
  if (Object.prototype.hasOwnProperty.call(SANASTO, s)) return SANASTO[s];
  const m = /^([A-Z][A-Za-z]+)-(hävittäjä|pommittaja|rynnäkkövene|rynnäkkömoduuli)$/.exec(s);
  return m ? m[1] + ' ' + RYHMA[m[2]] : s;
}

function torjunta(s) {
  if (s === 'torpedosalvon') return 'a torpedo salvo';
  const m = /^(\d+) vihollisen laivuetta$/.exec(s);
  if (m) return monikko(m[1], 'enemy squadron', 'enemy squadrons');
  return sana(s);
}

/* ------------------------------------------------------------- core */

function kaanna(s, alku) {
  let out = s;
  for (let i = alku || 0; i < SAANNOT.length; i++) {
    const sa = SAANNOT[i];
    sa[0].lastIndex = 0;
    out = out.replace(sa[0], sa[1]);
  }
  return out;
}

const valimuisti = new Map();
const VALIMUISTI_MAX = 40000;

/** One engine log line in English. Empty and non-string input is returned as is. */
function rivi(text) {
  if (typeof text !== 'string' || !text) return text;
  const v = valimuisti.get(text);
  if (v !== undefined) return v;
  const out = kaanna(text);
  if (valimuisti.size >= VALIMUISTI_MAX) valimuisti.clear();
  valimuisti.set(text, out);
  return out;
}

/* Bookmark labels (tallennin.js DETECTORS label functions). */
const MERKIT = [];
function m(re, rep) { MERKIT.push([re, rep]); }
m(/^(.+?) tuhosi (\d+) laivueen aallon suoralla tulella$/, (x, s, n) => s + ' destroyed a wave of ' + monikko(n, 'squadron', 'squadrons') + ' with direct fire');
m(/^CAP torjui (\d+) laivuetta \((.+)\)$/, (x, n, s) => 'CAP intercepted ' + monikko(n, 'squadron', 'squadrons') + ' (' + s + ')');
m(/^CAP tuhosi (boarding-)?torpedosalvon Str (\d+) \((.+)\)$/, (x, b, n, s) => 'CAP destroyed a ' + (b ? 'boarding ' : '') + 'torpedo salvo Str ' + n + ' (' + s + ')');
m(/^(.+?) laukaisee (\d+) laivuetta$/, (x, s, n) => puoli(s) + ': ' + monikko(n, 'squadron', 'squadrons') + ' launched');
m(/^(\d+) rynnäkkövenettä alukseen (.+)$/, (x, n, s) => monikko(n, 'assault boat', 'assault boats') + ' against ' + s);
m(/^(.+?): synaptic control epäonnistui$/, '$1: synaptic control failed');
m(/^(.+?) braceaa$/, '$1 braces');
m(/^(.+?) irtautui reunan yli \(tahallinen\)$/, '$1 disengaged over the edge (deliberate)');
m(/^(.+?) irtautui reunan yli$/, '$1 disengaged over the edge');
m(/^(.+?) irtautui \(fade out\)$/, '$1 disengaged (fade out)');
m(/^(.+?) irtautui Ld-testillä$/, '$1 disengaged on a Ld test');
m(/^(.+?) ajoi ordnanceen \((.+)\)$/, (x, s, o) => s + ' ran into ordnance (' + kaanna(o) + ')');
m(/^(.+?): miina-aalto \((\d+) laivuetta\) jäi asemiin$/, (x, s, n) => puoli(s) + ': mine wave (' + monikko(n, 'squadron', 'squadrons') + ') took position');
m(/^miina-aalto \((\d+) laivuetta\) iskee: (.+)$/, (x, n, s) => 'mine wave (' + monikko(n, 'squadron', 'squadrons') + ') strikes: ' + s);
m(/^(.+?): torjunta-aalto torjui (.+)$/, (x, s, w) => puoli(s) + ': interception wave intercepted ' + torjunta(w));
m(/^hävittäjät tuhosivat torpedosalvon$/, 'fighters destroyed a torpedo salvo');
m(/^(.+?) ampuu Nova Cannonilla$/, '$1 fires the Nova Cannon');
m(/^(.+?) tuhoutui$/, '$1 destroyed');

function merkki(label, line) {
  if (typeof label !== 'string' || !label) return label;
  /* The 'tuho' detector (tallennin.js DETECTORS, not changed) names every
     ship loss "X tuhoutui", also a ship captured in a boarding action or
     lost in a warp rift. When the caller has the bookmark's log line, the
     English name says which. */
  if (typeof line === 'string' && / tuhoutui$/.test(label)) {
    const how = / vallattiin/.test(line) ? 'captured' : (/ katosi warp riftiin/.test(line) ? 'lost in the warp rift' : null);
    if (how) return kaanna(label.replace(/ tuhoutui$/, ''), YLEISET_ALKU) + ' ' + how;
  }
  let out = label;
  for (const [re, rep] of MERKIT) {
    if (re.test(out)) { out = out.replace(re, rep); break; }
  }
  /* "Laivue X ×8", side and terrain names: the generic word rules */
  return kaanna(out, YLEISET_ALKU);
}

function vaihe(nimi) {
  if (typeof nimi !== 'string') return nimi;
  return Object.prototype.hasOwnProperty.call(VAIHEET, nimi) ? VAIHEET[nimi] : nimi;
}

function laji(kind) {
  const T = root.BFGTallennin;
  return (T && T.KIND_EN && T.KIND_EN[kind]) || kind;
}

/* ---------------------------------------------------- Finnish check */

/* Markers of untranslated Finnish (used by tests/raportti*.js): Finnish
   letters, or a Finnish word stem at a word start. The list covers the
   engine's vocabulary; English words never start with these stems. */
const SUOMI_RE = new RegExp('[äöåÄÖÅ]' +
  /* word stems (match at a word start) */
  '|\\b(?:ampuu|ampui|osuu|osui|osuma|tuhoutui|tuhosi|tuhottu|laukaise|vuoro|liikku|kaantyy|torju|rynnakko|' +
  'kontakti|irtautu|epaonnistui|onnistui|vaurio|kilpi|kilvet|lataa|kasky|laivue|alus|markeri|ajelehti|hylky|' +
  'sapluuna|heitto|jaljella|kohde|kohteeseen|vaisto|nopeus|poyta|muodostelma|kartta|taulukko|yhteensa|siemen|' +
  'pelastus|uusinta|lisavaurio|kriittinen|torpedosalvo|hyokkays|vihollinen|vihollisen|suojaa|ohittaa|' +
  /* E3: stems of the engine's own words that the list above missed
     (order names, repairs, results, rolls; measured on untranslated lines) */
  'aluk|lataus|jarrutus|lukitus|uusi|suunta|korjau|korjat|voittaja|sammut|tulipalo|kuutos|heitot|noppa|hajonta|' +
  'aiheut|kriitti|korvaa|panssari|iskee|iskua|lonkero|ohjuks|rammaa|arvo|jatku|hajos|kaksin|kolmin|nelin|taistelu|' +
  'seuraava|loppuvaihe|tuhoutu|vuotava|haava|raskas)' +
  /* short function words (whole words only) */
  '|\\b(?:ja|ei|tai|kun|joka|eika|mutta|ovat|kaikki|vain)\\b', 'i');

function suomea(s) {
  const m = SUOMI_RE.exec(String(s == null ? '' : s));
  return m ? m[0] : null;
}

const api = { rivi, merkki, vaihe, puoli, lista, laji, suomea, SANASTO, PUOLET, VAIHEET,
  /* tests: translation without the cache, rule count */
  _kaanna: (s) => kaanna(String(s)), _saantoja: () => SAANNOT.length };
root.BFGKaannos = api;
if (typeof module === 'object' && module && module.exports) module.exports = api;

})(typeof window !== 'undefined' ? window : globalThis);
