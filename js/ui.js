/* ==========================================================================
   ui.js — ohjaus, aikajana, laivastopaneeli, loki ja Monte Carlo

   Kelaus taaksepäin: simulaatio on täysin deterministinen (mulberry32 +
   siemen), joten mihin tahansa tapahtumaan pääsee ajamalla saman siemenen
   uudelleen halutulle askeleelle. Koko peli on ~9 ms, joten kelaus on
   käytännössä välitön eikä vaadi tilan tallentamista.
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const { sideView, setSideView, availableFactions, factionInfo, BATTLE_SCENARIOS, ROSTERS, DEFAULT_FLEET, PROFILES, FLEET_CATALOG, FLEET_PRESETS, TERRAIN_MODES, ORDERS, SIZES, norm } = B;
const $ = (id) => document.getElementById(id);

/* Puoli -> faktio. Laivastovalikoima ja alusprofiilit ovat faktiokohtaisia,
   mutta käyttöliittymän sarakkeet ovat puolikohtaisia (A ja B). */
const factionOf = side => factions[side];
/* Faktion nimi kaikkiin staattisiin otsikoihin kerralla. */
function refreshSideLabels() {
  for (const side of ['A', 'B']) {
    for (const el of document.querySelectorAll('.sideLabel' + side)) {
      const name = sideView(side).name;
      el.textContent = el.classList.contains('nm') ? name.toUpperCase() : sideView(side).short;
    }
  }
}
const catalogFor = side => FLEET_CATALOG[factionOf(side)] || [];

let game = null, iter = null, done = false;
let renderer = null;
let seed = 1337;
let skills = { A: 100, B: 100 };
let terrainMode = 'open';
let scenarioType = 'cruiserclash';
let factions = { A: 'admech', B: 'ork' };
let fleets = {
  A: DEFAULT_FLEET.admech.ships.slice(),
  B: DEFAULT_FLEET.ork.ships.slice()
};
let beat = 0, totalBeats = 0, marks = [];
let playing = false, fast = false;
let speed = 12, acc = 0, last = performance.now();
let logIndex = 0, scrubbing = false, pendingSeek = null;
let placementEdits = [];
let arranging = false, arrangeBaseline = null, arrangeDrag = null;

function stopPlayback() {
  playing = false;
  fast = false;
  const button = $('btnPlay');
  if (button) button.textContent = '▶ Toista';
}

function placementSnapshot(g) {
  return g.ships.map((s, index) => ({ index, x: s.x, y: s.y, heading: s.heading }));
}

function restorePlacement(g, snapshot) {
  for (const p of (snapshot || [])) {
    const s = g.ships[p.index];
    if (!s) continue;
    s.x = p.x; s.y = p.y; s.heading = p.heading;
    s.px = p.x; s.py = p.y; s.pheading = p.heading;
  }
}

function placementDifference(g, before) {
  const out = [];
  for (const p of (before || [])) {
    const s = g.ships[p.index];
    if (!s) continue;
    if (Math.abs(s.x - p.x) > 0.0001 || Math.abs(s.y - p.y) > 0.0001 ||
        Math.abs(norm(s.heading - p.heading)) > 0.0001) {
      out.push({
        index: p.index,
        x: Math.round(s.x * 1000) / 1000,
        y: Math.round(s.y * 1000) / 1000,
        heading: Math.round(norm(s.heading) * 1000000) / 1000000
      });
    }
  }
  return out;
}

/** Poistaa vain sellaiset lähikontaktilukot, jotka käsin siirretty geometria
    teki mahdottomiksi. Aseet, vauriot, käskyt ja vuorovaihe eivät muutu. */
function sanitizePlacementState(g) {
  const contact = SIZES.base * 2 + 0.5;
  const apart = (a, b) => !b || b.dead || Math.hypot(a.x - b.x, a.y - b.y) > contact;
  for (const s of g.ships) {
    if (s.contactShip && apart(s, s.contactShip)) s.contactShip = null;
    if (s.boardTarget && apart(s, s.boardTarget)) s.boardTarget = null;
    if (s.grappledWith && apart(s, s.grappledWith)) {
      const other = s.grappledWith;
      s.grappledWith = null;
      s.grappleAttackerId = null;
      if (other.grappledWith === s) other.grappledWith = null;
      if (other.grappleAttackerId === s.id || other.grappleAttackerId === other.id) {
        other.grappleAttackerId = null;
      }
    }
    // massive claws -ote (Fleets s. 420) ei säily, jos alukset siirrettiin erilleen
    if (s.clawPrey && apart(s, s.clawPrey)) s.clawPrey = null;
  }
  if (typeof g.refreshClawGrips === 'function') g.refreshClawGrips();
}

function applyPlacementEdit(g, edit) {
  if (!edit || !Array.isArray(edit.ships)) return;
  for (const p of edit.ships) {
    const s = g.ships[p.index];
    if (!s) continue;
    s.x = p.x; s.y = p.y; s.heading = norm(p.heading);
    s.px = s.x; s.py = s.y; s.pheading = s.heading;
  }
  sanitizePlacementState(g);
}

function applyPlacementEditsAt(g, atBeat) {
  for (const edit of placementEdits) if (edit.beat === atBeat) applyPlacementEdit(g, edit);
}

function skillName(value) {
  const v = Number(value);
  if (v >= 100) return 'nykyinen AI';
  if (v >= 85) return 'ekspertti';
  if (v >= 65) return 'veteraani';
  if (v >= 45) return 'kokenut';
  if (v >= 25) return 'harjoittelija';
  return 'aloittelija';
}

function gameOptions(headless) {
  const o = {
    headless: !!headless,
    skills: { A: skills.A, B: skills.B },
    fleets: { A: fleets.A.slice(), B: fleets.B.slice() },
    factions: { A: factions.A, B: factions.B },
    scenarioType,
    terrain: terrainMode
  };
  /* AI v4 (18.10.2026) = v3 (AI-turnaus, handoff/12) + reunasuoja edgeSafe (handoff/13): ei vahingossa pöydältä.
     Valintaruutu skillbarissa (id aiV2 säilyy). */
  const v2 = document.getElementById('aiV2');
  /* v5 (19.10.2026) = v3 + tiukka reunasuoja edgeSafe 'strict' (reunasta pysytään kauempana, handoff/13). */
  if (v2 && v2.checked) o.doctrine = { A: { preset: 'v5' }, B: { preset: 'v5' } };
  /* RL (rl/LUEMINUT.md): neuroverkkopolitiikka valituille puolille. Koukut asetetaan tässä, koska
     jokainen Game (myös kelaus ja Monte Carlo) rakennetaan näistä optioista; argmax on deterministinen,
     joten kelaus toistaa saman pelin. Ilman js/rl_policy.generated.js:ää valintaa ei ole. */
  if (window.BFGRL) {
    const ra = document.getElementById('rlA'), rb = document.getElementById('rlB');
    window.BFGRL.configure({ A: !!(ra && ra.checked), B: !!(rb && rb.checked) });
  }
  // Maastogeneraattorista tuotu oma kenttä tuo mukanaan myös pöytäkoon
  if (terrainMode === 'custom' && customTerrain && customTerrain.terrain.length) {
    o.terrainCustom = customTerrain.terrain;
    o.terrainMeta = customTerrain.meta;
    o.table = customTerrain.meta.table;
  }
  return o;
}

function skillSummary(values) {
  return sideView('A').short + ' ' + values.A + ' (' + skillName(values.A) + ') · ' + sideView('B').short + ' ' +
    values.B + ' (' + skillName(values.B) + ')';
}

function fleetPoints(list) {
  return list.reduce((sum, key) => sum + (PROFILES[key] ? PROFILES[key].points : 0), 0);
}

function fleetSummary(values) {
  return sideView('A').short + ' ' + fleetPoints(values.A) + ' p / ' + values.A.length + ' alusta · ' + sideView('B').short + ' ' +
    fleetPoints(values.B) + ' p / ' + values.B.length + ' alusta';
}

function validFleetConfig(value) {
  if (!value || !Array.isArray(value.A) || !Array.isArray(value.B)) return false;
  if (!value.A.length || !value.B.length || value.A.length > 30 || value.B.length > 30) return false;
  return ['A', 'B'].every(fleet => value[fleet].every(key =>
    catalogFor(fleet).includes(key) && PROFILES[key] && PROFILES[key].faction === factionOf(fleet)));
}

/* ------------------------------------------------- taistelun indeksointi */
/** ajaa pelin kerran headlessina: montako tapahtumaa ja missä vuorot vaihtuvat */
function buildIndex(s) {
  const g = new window.BFGEngine.Game(s, gameOptions(true));
  const it = g.play();
  marks = [];
  let n = 0, lastTurn = -1, lastFleet = null;
  applyPlacementEditsAt(g, 0);
  while (n < 200000) {
    const r = it.next();
    if (r.done) break;
    n++;
    applyPlacementEditsAt(g, n);
    if (g.turn !== lastTurn || g.activeFleet !== lastFleet) {
      marks.push({ beat: n, turn: g.turn, fleet: g.activeFleet });
      lastTurn = g.turn; lastFleet = g.activeFleet;
    }
  }
  totalBeats = n;
  $('scrub').max = String(Math.max(1, n));
  let h = '';
  for (const m of marks) {
    if (!m.fleet) continue;
    h += '<i class="' + m.fleet + '" style="left:' + (100 * m.beat / Math.max(1, n)).toFixed(2) + '%"></i>';
  }
  $('ticks').innerHTML = h;
}

/* -------------------------------------------------------------- uusi peli */
function newGame(s) {
  if (arranging) closeArrange(false, true);
  placementEdits = [];
  seed = s >>> 0;
  if (renderer) renderer.selected = null;
  buildIndex(seed);
  build(0);
  // aja pystytysrivit heti näkyviin (Ld-heitot, Mechanicus Gifts, subplot)
  while (!done && game.turn < 1 && beat < 60) step();
  syncUI(true);
}

/** luo pelitila alusta ja aja n tapahtumaa */
function build(n) {
  game = new window.BFGEngine.Game(seed, gameOptions(false));
  refreshSideLabels();       // Game asettaa faktioiden värit ja nimet
  iter = game.play();
  done = false;
  beat = 0;
  applyPlacementEditsAt(game, 0);
  for (let i = 0; i < n; i++) {
    const r = iter.next();
    if (r.done) { done = true; break; }
    beat++;
    applyPlacementEditsAt(game, beat);
  }
  if (beat >= totalBeats) done = true;
  snapDisplay();
  playing = false;
  $('btnPlay').textContent = '▶ Toista';
}

/** kelauksen jälkeen ei tweenata vanhoista sijainneista */
function snapDisplay() {
  for (const s of game.ships) { s.px = s.x; s.py = s.y; s.pheading = s.heading; }
  for (const o of game.ord) { o.px = o.x; o.py = o.y; }
  game.fx.length = 0;
}

function seek(n) {
  const committedPlacement = arranging ? closeArrange(true, true) : false;
  n = Math.max(0, Math.min(totalBeats, Math.round(n)));
  if (n === beat) { if (committedPlacement) syncUI(); return; }
  if (n > beat) { while (beat < n && !done) step(); }     // eteenpäin riittää jatkaa
  else build(n);                                          // taaksepäin: aja siemenestä uudelleen
  syncUI(true);
}

/* ------------------------------------------- vapaa alusten sijoittelutila */
function selectedPlacementShip() {
  return game && renderer ? game.ships.find(s => !s.dead && s.id === renderer.selected) : null;
}

function updatePlacementStatus(message) {
  if (!$('placementStatus')) return;
  const s = selectedPlacementShip();
  if (message) $('placementStatus').textContent = message;
  else if (!s) $('placementStatus').textContent = 'Valitse ja raahaa alus. Käännä rullalla tai Q/E.';
  else {
    const deg = ((Math.round(norm(s.heading) * 180 / Math.PI) % 360) + 360) % 360;
    $('placementStatus').textContent = s.short + ' · x ' + s.x.toFixed(1) + ' · y ' +
      s.y.toFixed(1) + ' cm · suunta ' + deg + '°';
  }
}

function beginArrange() {
  if (!game || arranging) return;
  stopPlayback();
  arranging = true;
  arrangeDrag = null;
  arrangeBaseline = placementSnapshot(game);
  renderer.arranging = true;
  $('tableWrap').classList.add('placing');
  $('placementBar').classList.remove('hidden');
  $('btnArrange').classList.add('active');
  $('btnArrange').textContent = '✓ Sijoittelu käynnissä';
  $('logHint').textContent = 'sijoittelutila: raahaa aluksia · rulla tai Q/E kääntää · koko pöytä käytössä';
  updatePlacementStatus();
}

/** commit=true tallentaa muutoksen aikajanan nykyiseen beat-kohtaan. */
function closeArrange(commit, quiet) {
  if (!arranging) return false;
  const changed = commit ? placementDifference(game, arrangeBaseline) : [];
  if (!commit) restorePlacement(game, arrangeBaseline);
  else if (changed.length) {
    // Takaisin kelauksen jälkeen tehty muutos aloittaa uuden tulevaisuuden.
    placementEdits = placementEdits.filter(edit => edit.beat <= beat);
    sanitizePlacementState(game);
    placementEdits.push({ beat, ships: changed });
    buildIndex(seed);
  }

  arranging = false;
  arrangeDrag = null;
  arrangeBaseline = null;
  renderer.arranging = false;
  $('tableWrap').classList.remove('placing', 'dragging');
  $('placementBar').classList.add('hidden');
  $('btnArrange').classList.remove('active');
  $('btnArrange').textContent = '✥ Sijoittele';
  $('logHint').textContent = 'klikkaa alusta pöydällä → ampumakaaret ja kantamat';
  snapDisplay();
  if (!quiet) syncUI();
  return changed.length > 0;
}

function placementPositionValid(ship, x, y) {
  for (const other of game.ships) {
    if (other === ship || other.dead) continue;
    if (Math.hypot(other.x - x, other.y - y) < SIZES.base * 2 - 0.02) return false;
  }
  return true;
}

function movePlacementShip(ship, x, y) {
  const min = SIZES.base;
  x = Math.max(min, Math.min(game.tableSize.w - min, x));
  y = Math.max(min, Math.min(game.tableSize.h - min, y));
  x = Math.round(x * 10) / 10;
  y = Math.round(y * 10) / 10;
  if (!placementPositionValid(ship, x, y)) {
    updatePlacementStatus('Jalustat eivät voi olla päällekkäin. Siirrä alus vapaaseen kohtaan.');
    return false;
  }
  ship.x = x;
  ship.y = y;
  ship.px = ship.x; ship.py = ship.y;
  updatePlacementStatus();
  return true;
}

function rotatePlacementShip(degrees) {
  const s = selectedPlacementShip();
  if (!arranging || !s) { updatePlacementStatus('Valitse ensin käännettävä alus.'); return; }
  s.heading = norm(s.heading + degrees * Math.PI / 180);
  s.pheading = s.heading;
  updatePlacementStatus();
}

/* ------------------------------------------------------------------ askel */
function step() {
  if (done) return;
  const r = iter.next();
  if (r.done) {
    done = true; playing = false; fast = false;
    $('btnPlay').textContent = '▶ Toista';
  } else {
    beat++;
    applyPlacementEditsAt(game, beat);
  }
  if (beat >= totalBeats) done = true;
}

/* ------------------------------------------------------------------- loki */
function renderLogFull() {
  const el = $('log');
  const lines = game.logLines;
  const from = Math.max(0, lines.length - 500);
  let html = from > 0 ? '<div class="l-dim">… ' + from + ' aiempaa riviä</div>' : '';
  for (let i = from; i < lines.length; i++) {
    const l = lines[i];
    html += '<div class="l-' + (l.cls || l.f || 'dim') + '">' + esc(l.text) + '</div>';
  }
  el.innerHTML = html;
  el.scrollTop = el.scrollHeight;
  logIndex = lines.length;
}

function flushLog() {
  const el = $('log');
  if (logIndex > game.logLines.length) { renderLogFull(); return; }
  const near = el.scrollTop + el.clientHeight > el.scrollHeight - 60;
  let html = '';
  for (; logIndex < game.logLines.length; logIndex++) {
    const l = game.logLines[logIndex];
    html += '<div class="l-' + (l.cls || l.f || 'dim') + '">' + esc(l.text) + '</div>';
  }
  if (html) {
    el.insertAdjacentHTML('beforeend', html);
    while (el.childNodes.length > 900) el.removeChild(el.firstChild);
    if (near) el.scrollTop = el.scrollHeight;
  }
}
function esc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }

/* ------------------------------------------------------- laivastopaneeli */
function syncUI(rebuiltLog) {
  const g = game;
  $('vpA').textContent = g.vp.A;
  $('vpO').textContent = g.vp.B;
  $('subA').textContent = g.damageDealt.A + ' vauriota · ' + g.crippledCount.A + ' crippled · ' + g.killCount.A + ' tuhottu';
  $('subO').textContent = g.damageDealt.B + ' vauriota · ' + g.crippledCount.B + ' crippled · ' + g.killCount.B + ' tuhottu';

  let html = '';
  for (const fleet of ['A', 'B']) {
    html += '<div class="sectitle">' + sideView(fleet).name.toUpperCase() + ' — ' + g.fleetPoints[fleet] + ' p</div>';
    for (const s of g.ships.filter(x => x.fleet === fleet)) html += card(s);
  }
  $('fleets').innerHTML = html;
  for (const el of document.querySelectorAll('.card')) {
    el.onclick = () => {
      renderer.selected = (renderer.selected === el.dataset.id) ? null : el.dataset.id;
      if (arranging) updatePlacementStatus();
      syncUI();
    };
  }

  if (rebuiltLog) renderLogFull(); else flushLog();

  if (!scrubbing) $('scrub').value = String(beat);
  const m = currentMark();
  let where = '';
  if (m && m.fleet && m.turn <= g.maxTurns) where = '  ·  vuoro ' + m.turn + ' ' + sideView(m.fleet).short;
  else if (!m || !m.fleet) where = '  ·  pystytys';
  else where = '  ·  lopputulos';
  $('beatLabel').textContent = beat + ' / ' + totalBeats + where;

  const b = $('banner');
  if (done && game.result) {
    const r = game.result;
    b.className = r.winner;
    b.textContent = r.winner === 'draw'
      ? 'TASAPELI ' + r.A + ' – ' + r.B
      : sideView(r.winner).name.toUpperCase() + ' VOITTI  ' + Math.max(r.A, r.B) + ' – ' + Math.min(r.A, r.B);
  } else b.className = 'hidden';

  $('btnFleet').textContent = '⚓ Laivastot ' + g.fleetPoints.A + ' / ' + g.fleetPoints.B + ' p';
  $('matchInfo').textContent = sideView('A').name + ' ' + g.fleetPoints.A + ' p vs. ' + sideView('B').name + ' ' +
    g.fleetPoints.B + ' p · ' + TERRAIN_MODES[g.terrainMode].fi +
    ' · Rulebook v1.10 / Fleets WiP v0.36 · ' +
    g.tableSize.w + ' × ' + g.tableSize.h + ' cm · ' +
    (g.battle && g.battle.turnLimitIsSafetyOnly
      ? 'ei vuororajaa (turvaraja ' + g.maxTurns + ')'
      : g.maxTurns + ' vuoroa');
  if ($('battleTitle') && g.battle) $('battleTitle').textContent = g.battle.name.toUpperCase();

  drawSetup();
}

function currentMark() {
  let m = null;
  for (const k of marks) { if (k.beat <= beat) m = k; else break; }
  return m;
}

function drawSetup() {
  const g = game;
  let terrainRolls = '';
  if (g.terrainGeneration && g.terrainGeneration.log) {
    // Method 2 -generaattori (terrain.js)
    const tm = g.terrainGeneration;
    terrainRolls = '<br><b>Generaattori:</b> ' + tm.zoneFi + ' · pöytä ' + tm.table.w + ' × ' + tm.table.h +
      ' cm · ' + tm.sectors + ' sektoria, kynnys ' + tm.threshold + '+ · aurinkoreuna ' + tm.sunFi +
      ' (D6=' + tm.sunRoll + ')' + (tm.randomPlacement ? ' · sijainnit arvottu' : '') + '.';
  } else if (g.terrainGeneration && g.terrainGeneration.areas) {
    const tm = g.terrainGeneration;
    terrainRolls = '<br><b>Maastoheitot:</b> aurinkoreuna ' + tm.sunward.fi + ' (D6=' + tm.sunward.roll + ') · ' +
      tm.areas.map(a => 'alue ' + a.index + ' D6=' + a.presenceRoll +
        (a.presenceRoll < 4 ? ' tyhjä' : ' → Primary ' + a.generatorRolls.join('→') +
          ', ' + a.resultFi + ' ×' + a.count)).join(' · ') +
      (tm.skippedMoons ? ' · ' + tm.skippedMoons + ' kuuheittoa jäi pöydän ulkopuolelle' : '') + '.';
  }
  $('setupInfo').innerHTML =
    '<b>Pystytys.</b> ' + sideView('A').short + ' sijoittui ' + (g.admechTop ? 'yläreuna' : 'alareuna') +
    ', aloittaja ' + sideView(g.firstFleet).name + '.<br>' +
    (g.subplot ? '<b>Quest for Knowledge ' + g.subplotRoll + ':</b> ' + g.subplot.fi + '<br>' : '') +
    '<b>Laivastot:</b> ' + fleetSummary(g.fleetLists) + '.<br>' +
    '<b>Maasto:</b> ' + TERRAIN_MODES[g.terrainMode].fi + ' (' + g.terrain.length + ' kohdetta).' + terrainRolls + '<br>' +
    '<b>Taitotasot:</b> ' + skillSummary(g.skills) + '. 100 = nykyinen heuristiikka, ei täydellinen peli.<br>' +
    (placementEdits.length ? '<b>Käsin sijoittelu:</b> ' + placementEdits.length +
      ' aikajanaan tallennettua muutosta — kelaus toistaa ne automaattisesti.<br>' : '') +
    '<b>Voittopisteet:</b> ' + (g.battle && g.battle.vp === 'standard'
      ? 'standardi (Rulebook s. 122-123): tuhottu = pistearvo · crippled capital = 25 % · irtautunut 10/25 % · kentän pitäminen 50 % hylyistä'
      : 'Cruiser Clash: 1 p / vauriopiste · +1 p / crippled · +3 p / tuhottu alus') + '.<br>' +
    '<span style="opacity:.75">Siemen ' + seed + ' — sama siemen tuottaa aina saman taistelun. ' +
    'Aikajanaa voi kelata vapaasti kumpaankin suuntaan.</span>';
}

function card(s) {
  const p = s.profile;
  const dead = s.hulk || s.dead;
  const cls = 'card ' + s.fleet + (dead ? ' dead' : '') + (renderer.selected === s.id ? ' sel' : '');
  let h = '<div class="' + cls + '" data-id="' + s.id + '">';
  const klass = (window.BFGRender.CLASS[p.type] || window.BFGRender.CLASS.Cruiser);
  h += '<h3><span><span class="clschip" title="' + esc(klass.fi) + '">' + klass.tag + '</span>' +
       esc(p.name) + (p.variant ? ' <small>' + esc(p.variant) + '</small>' : '') +
       '</span><small>' + p.points + ' p</small></h3>';
  h += '<div class="stats">' +
       '<span>Ld <b>' + s.ld() + '</b></span>' +
       '<span>Kilvet <b>' + s.shields() + '/' + s.shieldsMax + '</b></span>' +
       '<span>Turretit <b>' + s.turrets() + '</b></span>' +
       '<span>Nopeus <b>' + s.speed() + '</b></span>' +
       '<span>Panssari <b>' + p.armour.front + '+/' + p.armour.side + '+/' + p.armour.rear + '+</b></span>' +
       '</div><div class="hp">';
  const frac = Math.max(0, s.hits) / s.hitsMax;
  for (let i = 0; i < s.hitsMax; i++) {
    h += '<i class="' + (i < Math.max(0, s.hits) ? 'on ' + (frac > .5 ? '' : frac > .25 ? 'warn' : 'bad') : '') + '"></i>';
  }
  h += '</div><div class="tags">';
  if (dead) h += '<span class="tag crippled">' + (s.dead && !s.hulk ? 'POISTUNUT' : 'HYLKY') + '</span>';
  else {
    if (s.crippled) h += '<span class="tag crippled">CRIPPLED</span>';
    if (s.orders) h += '<span class="tag order">' + ORDERS[s.orders].sym + ' ' + ORDERS[s.orders].fi + '</span>';
    if (s.grappledWith) h += '<span class="tag crit">boarding käynnissä</span>';
    if (!s.torpLoaded) h += '<span class="tag">torpedot laukaistu</span>';
    if (!s.bayLoaded) h += '<span class="tag">hangaarit tyhjät</span>';
    for (const c of s.crits) h += '<span class="tag crit">' + esc(c.fi) + '</span>';
    if (s.gift) h += '<span class="tag gift">' + esc(s.gift.name) + '</span>';
    if (s.sacred) h += '<span class="tag gift">Sacred Vessel</span>';
    if (s.experiment) h += '<span class="tag gift">koealus</span>';
  }
  return h + '</div></div>';
}

/* ------------------------------------------------------------- pääsilmukka */
function loop(ts) {
  const dt = Math.min(0.1, (ts - last) / 1000);
  last = ts;

  if (pendingSeek != null) { const n = pendingSeek; pendingSeek = null; seek(n); }

  if (fast && !done) {
    /* Loppuun-ajo isolla laivastolla on tuhansia tapahtumia. 12 ms per
       ruutu tarkoitti minuuttia odotusta 25 aluksen ottelussa; 80 ms on
       yhä responsiivinen mutta viisi kertaa nopeampi. */
    const t0 = performance.now();
    while (!done && performance.now() - t0 < 80) step();
    syncUI();
  } else if (playing && !done) {
    acc += dt * speed;
    let n = 0;
    while (acc >= 1 && !done && n < 200) { acc -= 1; step(); n++; }
    if (n) syncUI();
  }

  renderer.draw(game, dt);
  schedule(loop);
}

/** rAF pysähtyy piilotetulla välilehdellä — silloin jatketaan ajastimella */
function schedule(fn) {
  if (document.hidden) setTimeout(() => fn(performance.now()), 40);
  else requestAnimationFrame(fn);
}

/* ---------------------------------------------------------- vuorohyppääjät */
function jumpTurn(dir) {
  playing = false; fast = false;
  $('btnPlay').textContent = '▶ Toista';
  if (dir < 0) {
    let target = 0;
    for (const m of marks) { if (m.beat < beat - 1) target = m.beat; else break; }
    seek(target);
  } else {
    for (const m of marks) { if (m.beat > beat) { seek(m.beat); return; } }
    seek(totalBeats);
  }
}

/* ------------------------------------------------------------- Monte Carlo */
function runMonteCarlo(N) {
  const out = $('mcOut'), bar = $('mcBar');
  const runSkills = { A: skills.A, B: skills.B };
  const runFleets = { A: fleets.A.slice(), B: fleets.B.slice() };
  const runTerrain = terrainMode;
  out.innerHTML = '<p class="mcp">' + skillSummary(runSkills) + ' · ' + fleetSummary(runFleets) +
    ' · ' + TERRAIN_MODES[runTerrain].fi + '</p><p class="mcp mcprog">0 / ' + N + ' taistelua ajettu…</p>';
  const res = { a: 0, o: 0, d: 0, vpA: 0, vpO: 0, turns: 0, survA: 0, survO: 0,
    killA: 0, killO: 0, dmgA: 0, dmgO: 0, wipeA: 0, wipeO: 0, diffs: [] };
  let i = 0;
  const base = (Date.now() ^ 0x5bf03) >>> 0;

  function chunk() {
    const t0 = performance.now();
    // Taustavälilehdellä selain kuristaa setTimeoutin noin kerran sekunnissa.
    // Silloin tehdään paljon isompi siivu kerralla — käyttöliittymää ei
    // kuitenkaan piirretä, joten pidempi lohko ei tunnu missään.
    const budget = document.hidden ? 500 : 40;
    while (i < N && performance.now() - t0 < budget) {
      const r = window.BFGEngine.simulate((base + i * 2654435761) >>> 0, 8,
        { skills: runSkills, fleets: runFleets, terrain: runTerrain });
      if (r.winner === 'A') res.a++; else if (r.winner === 'B') res.o++; else res.d++;
      res.vpA += r.A; res.vpO += r.B; res.turns += r.turns;
      res.survA += r.survivors.A; res.survO += r.survivors.B;
      res.killA += r.kills.A; res.killO += r.kills.B;
      res.dmgA += r.damage.A; res.dmgO += r.damage.B;
      if (r.survivors.B === 0) res.wipeA++;
      if (r.survivors.A === 0) res.wipeO++;
      res.diffs.push(r.A - r.B);
      i++;
    }
    bar.style.width = (100 * i / N).toFixed(1) + '%';
    const prog = out.querySelector('.mcprog');
    if (prog) prog.textContent = i + ' / ' + N + ' taistelua ajettu…';
    if (i < N) setTimeout(chunk, 0); else render();
  }

  function render() {
    const f = (x) => (x / N).toFixed(2);
    const pc = (x) => (100 * x / N).toFixed(1) + ' %';
    const wa = 100 * res.a / N, wd = 100 * res.d / N, wo = 100 * res.o / N;
    let h = '<div class="winbar">';
    if (wa > 0) h += '<span class="wb-a" style="width:' + wa + '%">' + (wa >= 8 ? sideView('A').short + ' ' + wa.toFixed(0) + '%' : '') + '</span>';
    if (wd > 0) h += '<span class="wb-d" style="width:' + wd + '%">' + (wd >= 8 ? 'tasan' : '') + '</span>';
    if (wo > 0) h += '<span class="wb-o" style="width:' + wo + '%">' + (wo >= 8 ? sideView('B').short + ' ' + wo.toFixed(0) + '%' : '') + '</span>';
    h += '</div><table><tr><th>' + N + ' taistelua</th><th>' + sideView('A').short + '</th><th>' + sideView('B').short + '</th></tr>' +
      row('Voitot', pc(res.a), pc(res.o)) +
      row('Tasapelit', pc(res.d), pc(res.d)) +
      row('Voittopisteet (ka)', f(res.vpA), f(res.vpO)) +
      row('Vauriopisteitä (ka)', f(res.dmgA), f(res.dmgO)) +
      row('Tuhottuja aluksia (ka)', f(res.killA), f(res.killO)) +
      row('Aktiivisia aluksia lopussa (ka)', f(res.survA), f(res.survO)) +
      row('Vastustaja pyyhitty', pc(res.wipeA), pc(res.wipeO)) +
      '<tr><td>Kesto (ka vuoroa)</td><td colspan="2">' + f(res.turns) + '</td></tr></table>';

    const bins = new Array(21).fill(0);
    for (const d of res.diffs) bins[Math.max(0, Math.min(20, Math.round(d / 5) + 10))]++;
    const mx = Math.max.apply(null, bins) || 1;
    h += '<div class="sectitle">VOITTOPISTE-ERO (' + sideView('A').short + ' − ' + sideView('B').short + ')</div><div class="hist">';
    for (let b = 0; b < 21; b++) {
      const col = b < 10 ? 'var(--sB)' : b > 10 ? 'var(--sA)' : '#57647f';
      h += '<div title="' + ((b - 10) * 5) + ' VP: ' + bins[b] + ' peliä" style="height:' +
        (100 * bins[b] / mx) + '%;background:' + col + ';opacity:.85"></div>';
    }
    h += '</div><div class="note">Vasen = ' + sideView('B').short + ' voittaa, oikea = ' + sideView('A').short + ' voittaa. Pylväs = 5 voittopistettä.</div>' +
      '<div class="note"><b>Taitotasot:</b> ' + skillSummary(runSkills) + '.</div>' +
      '<div class="note"><b>Laivastot:</b> ' + fleetSummary(runFleets) + '.</div>' +
      '<div class="note">Jokainen peli ajettiin samalla sääntömoottorilla kuin animoitu taistelu — ' +
      'vain piirto on pois päältä. Tulos kuvaa näitä listoja <b>tämän tekoälyn pelaamina</b>, ei yleistä turnaustasapainoa.</div>';
    out.innerHTML = h;
  }
  function row(n, a, b) { return '<tr><td>' + n + '</td><td>' + a + '</td><td>' + b + '</td></tr>'; }
  chunk();
}

/* ------------------------------------------------------ laivastorakentaja */
function fleetCounts(list) {
  const counts = {};
  for (const key of list) counts[key] = (counts[key] || 0) + 1;
  return counts;
}

function setupFleetBuilder() {
  const makeRows = (fleet, targetId) => {
    let html = '';
    for (const key of catalogFor(fleet)) {
      const p = PROFILES[key];
      html += '<div class="fleetrow"><div class="fleetname">' + esc(p.name) +
        (p.variant ? ' · ' + esc(p.variant) : '') + (p.phase ? '<span class="phasebadge">P' + p.phase + '</span>' : '') +
        '<small>' + esc(p.type) + (p.note ? ' · ' + esc(p.note) : '') + '</small></div>' +
        '<span class="fleetprice">' + p.points + ' p</span>' +
        '<input class="fleetqty" type="number" min="0" max="30" step="1" value="0" ' +
        'aria-label="' + esc(p.name + ' määrä') + '" data-fleet="' + fleet + '" data-fleet-key="' + key + '"></div>';
    }
    $(targetId).innerHTML = html;
  };
  const rebuildRows = () => { makeRows('A', 'fleetRowsA'); makeRows('B', 'fleetRowsO'); };
  rebuildRows();

  /* Skenaario- ja rotuvalitsimet. Rodun vaihto vaihtaa alusvalikoiman ja
     tyhjentää listan, koska toisen rodun aluksia ei voi ottaa mukaan. */
  const scenSel = $('scenarioSel');
  if (scenSel) {
    scenSel.innerHTML = Object.values(BATTLE_SCENARIOS)
      .map(sc => '<option value="' + sc.key + '">' + esc(sc.fi) + ' · ' +
        sc.table.w + '×' + sc.table.h + ' cm</option>').join('');
    scenSel.value = scenarioType;
    scenSel.onchange = () => { scenarioType = scenSel.value; };
  }
  /* Valmiit listat: tutkimuksen oikeat rosterit yhdellä valinnalla.
     Vaihtaa rodun, täyttää alusmäärät ja lukitsee skenaarioksi Fleet
     Engagementin, koska Cruiser Clash ei salli näitä kokoonpanoja
     (Fleets s. 428). */
  const rosterIds = Object.keys(ROSTERS || {});
  /* Molemmat puolet ladataan YHDELLÄ rivien uudelleenrakennuksella:
     rebuildRows() rakentaa molempien sarakkeet, joten peräkkäiset kutsut
     pyyhkisivät edellisen puolen määrät. */
  const loadRosters = (aId, bId) => {
    const keep = collect();
    for (const [side, id] of [['A', aId], ['B', bId]]) {
      if (id && ROSTERS[id]) factions[side] = ROSTERS[id].faction;
    }
    setSideView(factions, factions.A === factions.B);
    refreshSideLabels();
    rebuildRows();
    wire();
    const want = {
      A: aId && ROSTERS[aId] ? fleetCounts(ROSTERS[aId].ships) : fleetCounts(keep.A),
      B: bId && ROSTERS[bId] ? fleetCounts(ROSTERS[bId].ships) : fleetCounts(keep.B),
    };
    for (const input of inputs()) {
      input.value = String(want[input.dataset.fleet][input.dataset.fleetKey] || 0);
    }
    update();
  };
  const loadRoster = (side, id) => loadRosters(side === 'A' ? id : null, side === 'B' ? id : null);
  for (const side of ['A', 'B']) {
    const rs = $('rosterSel' + side);
    if (rs) {
      rs.innerHTML = '<option value="">— oma kokoonpano —</option>' +
        rosterIds.map(id => '<option value="' + id + '">' + esc(ROSTERS[id].name) +
          ' · ' + ROSTERS[id].points + ' p</option>').join('');
      rs.onchange = () => { if (rs.value) loadRoster(side, rs.value); };
    }
  }
  if ($('rosterLoad')) {
    $('rosterLoad').onclick = () => {
      const a = $('rosterSelA').value, b = $('rosterSelB').value;
      loadRosters(a || null, b || null);
      if (a || b) {
        scenarioType = 'fleetengagement';
        if ($('scenarioSel')) $('scenarioSel').value = scenarioType;
      }
    };
  }

  for (const side of ['A', 'B']) {
    const sel = $('factionSel' + side);
    if (!sel) continue;
    sel.innerHTML = availableFactions()
      .filter(f => (FLEET_CATALOG[f] || []).length)
      .map(f => '<option value="' + f + '">' + esc(factionInfo(f).name) + '</option>').join('');
    sel.value = factions[side];
    sel.onchange = () => {
      factions[side] = sel.value;
      setSideView(factions, factions.A === factions.B);
      refreshSideLabels();
      rebuildRows();
      wire();
      update();
    };
  }

  const inputs = () => Array.from(document.querySelectorAll('.fleetqty'));
  const fill = (config) => {
    const counts = { A: fleetCounts(config.A), B: fleetCounts(config.B) };
    for (const input of inputs()) input.value = String(counts[input.dataset.fleet][input.dataset.fleetKey] || 0);
    update();
  };
  const collect = () => {
    const result = { A: [], B: [] };
    for (const input of inputs()) {
      const n = Math.max(0, Math.min(30, Math.floor(Number(input.value) || 0)));
      input.value = String(n);
      for (let i = 0; i < n; i++) result[input.dataset.fleet].push(input.dataset.fleetKey);
    }
    return result;
  };
  const update = () => {
    const draft = collect();
    const pa = fleetPoints(draft.A), po = fleetPoints(draft.B);
    $('fleetTotalA').textContent = pa + ' p · ' + draft.A.length + ' alusta';
    $('fleetTotalO').textContent = po + ' p · ' + draft.B.length + ' alusta';
    const errors = [];
    if (!draft.A.length) errors.push(sideView('A').short + ' tarvitsee vähintään yhden aluksen.');
    if (!draft.B.length) errors.push(sideView('B').short + ' tarvitsee vähintään yhden aluksen.');
    if (draft.A.length > 30 || draft.B.length > 30) errors.push('Enimmäismäärä on 30 alusta per puoli.');

    const warnings = [];
    const aCruisers = draft.A.filter(k => PROFILES[k].type === 'Cruiser').length;
    const aBattleships = draft.A.filter(k => PROFILES[k].type === 'Battleship').length;
    if (aBattleships > Math.floor(aCruisers / 3)) warnings.push(sideView('A').short + ': 1 battleship vaatii 3 cruiseria.');
    const oKroozers = draft.B.filter(k => ['terror', 'kroozerGunz', 'kroozerTorp'].includes(k)).length;
    const oBig = draft.B.filter(k => k === 'hammer' || k === 'dethdeala').length;
    if (oBig > Math.floor(oKroozers / 2)) warnings.push(sideView('B').short + ': 1 battlekroozer/battleship vaatii 2 kroozeria.');
    if (pa >= 1000) warnings.push(sideView('A').short + ' 1 000+ p vaatii Archmagoksen; komentajan pisteet eivät sisälly tähän.');
    if (po >= 500) warnings.push(sideView('B').short + ' 500+ p vaativat Warlordin; komentajan pisteet eivät sisälly tähän.');
    for (const fleet of ['A', 'B']) {
      for (const key of catalogFor(fleet).filter(k => PROFILES[k].type === 'Escort')) {
        const n = draft[fleet].filter(k => k === key).length;
        if (n === 1) warnings.push(PROFILES[key].name + ': escort-squadronissa pitää olla 2–6 alusta.');
      }
    }

    const v = $('fleetValidation');
    v.className = 'fleetnote ' + (errors.length ? 'bad' : 'good');
    v.textContent = errors.length ? errors.join(' ') :
      (warnings.length ? 'Listahuomiot: ' + warnings.join(' ') : 'Kokoonpano täyttää tarkistetut alusmäärärajoitukset.');
    $('fleetApply').disabled = errors.length > 0;
    return draft;
  };

  const wire = () => { for (const input of inputs()) input.addEventListener('input', update); };
  wire();
  for (const button of document.querySelectorAll('[data-fleet-preset]')) {
    button.onclick = () => {
      const preset = FLEET_PRESETS[button.dataset.fleetPreset] || {};
      fill({ A: (preset[factionOf('A')] || []).slice(), B: (preset[factionOf('B')] || []).slice() });
    };
  }
  $('btnFleet').onclick = () => { fill(fleets); $('fleetModal').className = ''; };
  $('fleetCancel').onclick = () => { $('fleetModal').className = 'hidden'; };
  $('fleetApply').onclick = () => {
    const draft = update();
    if (!validFleetConfig(draft)) return;
    fleets = { A: draft.A.slice(), B: draft.B.slice() };
    try { localStorage.setItem('bfgFleetsV1', JSON.stringify(fleets)); } catch (e) {}
    $('fleetModal').className = 'hidden';
    newGame(seed);
  };
}

/* ------------------------------------------------ lokipaneelin koon säätö */
function setupLogPanel() {
  const wrap = $('logWrap'), handle = $('logResize'), logEl = $('log');
  const MIN = 64;
  const maxH = () => Math.max(MIN, document.querySelector('main').clientHeight - 150);
  let restore = null;

  const setH = (px) => {
    const h = Math.max(MIN, Math.min(maxH(), px));
    wrap.style.height = h + 'px';
    try { localStorage.setItem('bfgLogH', String(h)); } catch (e) {}
    renderer.resize();
  };
  const setFont = (px) => {
    const f = Math.max(9, Math.min(20, px));
    logEl.style.fontSize = f + 'px';
    try { localStorage.setItem('bfgLogF', String(f)); } catch (e) {}
  };
  const fontNow = () => parseFloat(getComputedStyle(logEl).fontSize) || 11.5;

  // palauta edellinen koko
  try {
    const h = Number(localStorage.getItem('bfgLogH'));
    if (h) wrap.style.height = Math.max(MIN, Math.min(maxH(), h)) + 'px';
    const f = Number(localStorage.getItem('bfgLogF'));
    if (f) logEl.style.fontSize = f + 'px';
  } catch (e) {}

  // raahaus
  let dragging = false, startY = 0, startH = 0;
  handle.addEventListener('pointerdown', (e) => {
    dragging = true; startY = e.clientY; startH = wrap.getBoundingClientRect().height;
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}
    handle.classList.add('dragging');
    e.preventDefault();
  });
  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    setH(startH - (e.clientY - startY));          // ylös = isompi
  });
  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove('dragging');
    try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
  };
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);

  // tuplaklikkaus / ⤢ = suurenna tai palauta
  const toggleMax = () => {
    const cur = wrap.getBoundingClientRect().height;
    if (restore == null || cur < maxH() - 8) { restore = cur; setH(maxH()); }
    else { setH(restore); restore = null; }
    logEl.scrollTop = logEl.scrollHeight;
  };
  handle.addEventListener('dblclick', toggleMax);
  // ikkunan koon muutos ei saa litistää pöytää olemattomiin
  window.addEventListener('resize', () => {
    const cur = wrap.getBoundingClientRect().height;
    if (cur > maxH()) setH(maxH());
  });
  $('logMax').onclick = toggleMax;
  $('logBigger').onclick = () => setFont(fontNow() + 1);
  $('logSmaller').onclick = () => setFont(fontNow() - 1);
}

/* ============================================================== ANALYYSI ==
   Tekoälystä riippumattomat työkalut: tuliduellimatriisi ja pisteteho.
   ========================================================================== */

const A = () => window.BFGAnalysis;

function runDuelMatrix(N) {
  const out = $('duelOut'), bar = $('duelBar'), status = $('duelStatus');
  const ranges = A().DUEL_RANGES, pairs = A().DUEL_PAIRS;
  const cells = [];
  for (const r of ranges) for (const p of pairs) cells.push({ r, p });
  const results = {};
  let i = 0;
  const runFleets = { A: fleets.A.slice(), B: fleets.B.slice() };
  const base = (Date.now() ^ 0x51ed) >>> 0;
  out.innerHTML = '';
  status.textContent = '0 / ' + cells.length + ' ruutua';

  function chunk() {
    const t0 = performance.now();
    const budget = document.hidden ? 500 : 60;
    while (i < cells.length && performance.now() - t0 < budget) {
      const c = cells[i];
      results[c.r + '|' + c.p.key] = A().duelCell(N, c.r, c.p,
        { fleets: runFleets, skills: skills, seedBase: base });
      i++;
    }
    bar.style.width = (100 * i / cells.length).toFixed(1) + '%';
    status.textContent = i + ' / ' + cells.length + ' ruutua';
    if (i < cells.length) setTimeout(chunk, 0); else render();
  }

  function render() {
    let h = '<table class="duelgrid"><tr><th>Etäisyys</th>';
    for (const p of pairs) h += '<th>' + esc(p.fi) + '</th>';
    h += '</tr>';
    for (const r of ranges) {
      h += '<tr><td class="rng">' + r + ' cm</td>';
      for (const p of pairs) {
        const c = results[r + '|' + p.key];
        const w = c.orkWin;
        // väri: vihreä = orkit voittavat, keltainen = AdMech
        const hue = w >= 50 ? 88 : 45;
        const sat = Math.min(70, 12 + Math.abs(w - 50) * 1.2);
        const light = 14 + Math.abs(w - 50) * 0.22;
        h += '<td style="background:hsl(' + hue + ',' + sat + '%,' + light + '%)">' +
             '<b>' + w.toFixed(0) + ' %</b><small>VP ' + c.vpA.toFixed(0) + '–' + c.vpO.toFixed(0) +
             ' · ' + c.turns.toFixed(1) + ' vuoroa</small></td>';
      }
      h += '</tr>';
    }
    h += '</table><div class="note">Luku on <b>orkkien voittoprosentti</b>. ' +
      'Vihreä = ' + sideView('B').short + ' voittaa vaihdon, keltainen = ' + sideView('A').short + '. ' + N + ' peliä per ruutu, ' +
      'siemenet arvotaan joka ajolla uudestaan.</div>' +
      '<div class="note">Duellissa ei ole liikettä eikä asemointia, joten tekoäly ei vaikuta ' +
      'tulokseen. Se vastaa kysymykseen <i>"kuka voittaa tulitaistelun tällä etäisyydellä ja ' +
      'tässä asennossa"</i> — ei siihen pääseekö kumpikaan siihen asentoon 8 vuorossa.</div>';
    out.innerHTML = h;
    status.textContent = 'valmis';
  }
  chunk();
}

function renderPoints() {
  const range = Number($('ptsRange').value);
  const asp = { A: $('ptsAspA').value, B: $('ptsAspO').value };
  const r = A().pointsEfficiency(fleets, range, asp);
  const fi = A().ASPECT_FI;

  const row = (s, side) => {
    const cls = (window.BFGRender.CLASS[s.type] || {}).tag || '?';
    return '<tr class="' + side + '"><td><span class="clschip">' + cls + '</span> ' + esc(s.name) + '</td>' +
      '<td>' + s.points + '</td>' +
      '<td>' + s.damage.toFixed(2) + '</td>' +
      '<td><b>' + s.damagePer100.toFixed(2) + '</b></td>' +
      '<td>' + s.incoming.toFixed(2) + '</td>' +
      '<td>' + (isFinite(s.survivalTurns) ? s.survivalTurns.toFixed(1) : '∞') + '</td>' +
      '<td class="wep">' + s.topWeapons.map(w => esc(w[0]) + ' ' + w[1].toFixed(1)).join('<br>') + '</td></tr>';
  };

  let h = '<table class="ptsgrid"><tr><th>Alus</th><th>p</th><th>vaurio/<br>vuoro</th>' +
    '<th>vaurio /<br>100 p</th><th>saa/<br>vuoro</th><th>kestää<br>vuoroa</th><th>tärkeimmät aseet</th></tr>';
  h += '<tr class="sect"><td colspan="7">ADEPTUS MECHANICUS — näyttää ' + fi[asp.A] + '</td></tr>';
  for (const s of r.A) h += row(s, 'A');
  h += '<tr class="sect"><td colspan="7">ORKIT — näyttävät ' + fi[asp.B] + '</td></tr>';
  for (const s of r.B) h += row(s, 'B');
  h += '</table>';

  const ta = r.totals.A, to = r.totals.B;
  const ratio = to.damage > 0 ? (ta.damage / to.damage) : Infinity;
  h += '<div class="ptsum"><span class="sA">' + sideView('A').short + ' <b>' + ta.damage.toFixed(2) + '</b> vauriota/vuoro ' +
    '(' + ta.damagePer100.toFixed(2) + ' / 100 p)</span>' +
    '<span class="sB">' + sideView('B').short + ' <b>' + to.damage.toFixed(2) + '</b> vauriota/vuoro ' +
    '(' + to.damagePer100.toFixed(2) + ' / 100 p)</span>' +
    '<span>suhde <b>' + (isFinite(ratio) ? ratio.toFixed(2) + '×' : '∞') + '</b> ' + sideView('A').short + ':n hyväksi</span></div>';
  h += '<div class="note">Ei mukana: kriittiset osumat, blast markerit, maasto, boarding, ramming ' +
    'eikä erikoiskäskyjen vaikutus (paitsi ettei niitä oleteta). Torpedot ja hangaarit lasketaan ' +
    'puolella teholla, koska ne vaativat Reload-vuoron. Nova Cannon on karkea arvio.</div>';
  $('ptsOut').innerHTML = h;
}

/* ========================================================== MAASTOPANEELI ==
   Celestial Phenomena, Method 2. Generoi, muokkaa ja ota käyttöön.
   ========================================================================== */

let customTerrain = null;      // { terrain, meta } tai null
let terrainDraft = null;       // paneelissa muokattava kopio
let terrainSel = null;         // valittu kappale
let terrainDrag = null;

const TER = () => window.BFGTerrain;
const TCOL = { asteroid: '#c39155', gas: '#7daae1', planet: '#d6c79b',
               moon: '#cbd1d8', rift: '#c07bff' };

function terrainOpts() {
  const T = TER();
  const tbl = T.TABLE_PRESETS[$('tTable').value] || T.TABLE_PRESETS.cruiserClash;
  return {
    table: tbl,
    zone: $('tZone').value,
    sectorSize: Number($('tSector').value) || 60,
    threshold: Number($('tThreshold').value) || 4,
    density: Number($('tDensity').value) || 1,
    maxPlanets: Number($('tPlanets').value),
    edgeMargin: Number($('tEdge').value),
    randomPlacement: $('tRandom').checked,
    moons: $('tMoons').checked,
    rings: $('tRings').checked
  };
}

function generateTerrain() {
  const opts = terrainOpts();
  const seed = (Number($('tSeed').value) || 1) >>> 0;
  terrainDraft = TER().generateMethod2(seed, opts);
  terrainDraft.meta.tableKey = $('tTable').value;
  terrainSel = null;
  renderTerrainPanel();
}

function renderTerrainPanel() {
  const T = TER();
  $('tZoneDesc').textContent = (T.BATTLEZONES[$('tZone').value] || {}).desc || '';
  if (!terrainDraft) { $('tCount').textContent = ''; $('tList').innerHTML = ''; $('tLog').innerHTML = ''; return; }

  const m = terrainDraft.meta, list = terrainDraft.terrain;
  $('tCount').textContent = list.length + ' kappaletta · ' + m.table.w + ' × ' + m.table.h + ' cm';

  // heittoloki
  $('tLog').innerHTML = m.log.map(l => '<div class="tl-' + l.type + '">' + esc(l.text) + '</div>').join('');

  // kappalelista
  $('tList').innerHTML = list.map((t, i) =>
    '<div class="titem' + (terrainSel === i ? ' sel' : '') + '" data-i="' + i + '">' +
    '<span class="tdot" style="background:' + (TCOL[t.type] || '#888') + '"></span>' +
    '<span class="tname">' + esc(t.name) + '</span>' +
    'x<input data-f="x" data-i="' + i + '" value="' + t.x.toFixed(0) + '">' +
    'y<input data-f="y" data-i="' + i + '" value="' + t.y.toFixed(0) + '">' +
    'ø<input data-f="rx" data-i="' + i + '" value="' + (t.rx * 2).toFixed(0) + '">' +
    '<button data-del="' + i + '" title="poista">✕</button></div>').join('');

  for (const el of $('tList').querySelectorAll('input')) {
    el.onchange = (e) => {
      const i = Number(e.target.dataset.i), f = e.target.dataset.f;
      const v = Number(e.target.value);
      if (!isFinite(v)) return;
      const t = terrainDraft.terrain[i];
      if (f === 'rx') { const ratio = t.ry / t.rx; t.rx = Math.max(1, v / 2); t.ry = Math.max(0.6, t.rx * ratio); }
      else t[f] = v;
      renderTerrainPanel();
    };
  }
  for (const el of $('tList').querySelectorAll('button[data-del]')) {
    el.onclick = (e) => {
      terrainDraft.terrain.splice(Number(e.target.dataset.del), 1);
      terrainSel = null; renderTerrainPanel();
    };
  }
  for (const el of $('tList').querySelectorAll('.tname')) {
    el.onclick = (e) => { terrainSel = Number(e.target.parentElement.dataset.i); renderTerrainPanel(); };
  }
  drawTerrainPreview();
}

function drawTerrainPreview() {
  const c = $('tCanvas'), ctx = c.getContext('2d');
  const m = terrainDraft.meta;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const r = c.getBoundingClientRect();
  c.width = Math.max(200, Math.floor(r.width * dpr));
  c.height = Math.max(120, Math.floor(r.height * dpr));
  const pad = 6 * dpr;
  const s = Math.min((c.width - pad * 2) / m.table.w, (c.height - pad * 2) / m.table.h);
  const ox = (c.width - m.table.w * s) / 2, oy = (c.height - m.table.h * s) / 2;
  c.__t = { s, ox, oy, w: m.table.w, h: m.table.h, dpr };

  ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, c.width, c.height);

  // sektoriruudukko
  ctx.strokeStyle = 'rgba(120,150,200,.22)'; ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  for (let x = m.sectorSize; x < m.table.w; x += m.sectorSize) {
    ctx.beginPath(); ctx.moveTo(ox + x * s, oy); ctx.lineTo(ox + x * s, oy + m.table.h * s); ctx.stroke();
  }
  for (let y = m.sectorSize; y < m.table.h; y += m.sectorSize) {
    ctx.beginPath(); ctx.moveTo(ox, oy + y * s); ctx.lineTo(ox + m.table.w * s, oy + y * s); ctx.stroke();
  }
  ctx.setLineDash([]);
  // sijoitusvyöhykkeet
  ctx.strokeStyle = 'rgba(150,180,230,.18)';
  ctx.strokeRect(ox, oy, m.table.w * s, m.table.zone * s);
  ctx.strokeRect(ox, oy + (m.table.h - m.table.zone) * s, m.table.w * s, m.table.zone * s);
  ctx.strokeStyle = 'rgba(150,180,230,.5)'; ctx.lineWidth = 1.5;
  ctx.strokeRect(ox, oy, m.table.w * s, m.table.h * s);

  // aurinkoreuna
  ctx.fillStyle = 'rgba(255,210,120,.5)';
  ctx.font = (9 * dpr) + 'px ui-monospace,monospace';
  ctx.fillText('☀ ' + m.sunFi + 'reuna', ox + 4 * dpr, oy + 11 * dpr);

  terrainDraft.terrain.forEach((t, i) => {
    ctx.save();
    ctx.translate(ox + t.x * s, oy + t.y * s);
    ctx.rotate(t.angle || 0);
    const col = TCOL[t.type] || '#888';
    ctx.fillStyle = col + '33';
    ctx.strokeStyle = (terrainSel === i) ? '#fff' : col;
    ctx.lineWidth = (terrainSel === i ? 2 : 1.2) * dpr;
    ctx.beginPath(); ctx.ellipse(0, 0, t.rx * s, t.ry * s, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    if (t.gravity) {
      ctx.setLineDash([3, 3]); ctx.strokeStyle = col + '66';
      ctx.beginPath(); ctx.ellipse(0, 0, (t.rx + t.gravity) * s, (t.ry + t.gravity) * s, 0, 0, Math.PI * 2);
      ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.restore();
  });
}

function terrainCanvasPos(e) {
  const c = $('tCanvas'), t = c.__t;
  if (!t) return null;
  const r = c.getBoundingClientRect();
  return { x: ((e.clientX - r.left) * t.dpr - t.ox) / t.s,
           y: ((e.clientY - r.top) * t.dpr - t.oy) / t.s };
}

function addTerrainBody(kind) {
  if (!terrainDraft) generateTerrain();
  const m = terrainDraft.meta;
  const d = new window.BFG.Dice((Date.now() ^ terrainDraft.terrain.length) >>> 0);
  const s = TER().rollSize(d, kind, 'small');
  const n = terrainDraft.terrain.length + 1;
  terrainDraft.terrain.push({
    id: kind.charAt(0) + 'x' + n, type: kind,
    name: (TER().NAMES[kind] || kind) + ' ' + n + ' (käsin)',
    x: m.table.w / 2, y: m.table.h / 2,
    rx: s.rx, ry: s.ry, angle: 0, gravity: s.gravity || 0
  });
  terrainSel = terrainDraft.terrain.length - 1;
  renderTerrainPanel();
}

function applyTerrain() {
  if (!terrainDraft) return;
  customTerrain = {
    terrain: terrainDraft.terrain.map(t => Object.assign({}, t)),
    meta: terrainDraft.meta
  };
  try { localStorage.setItem('bfgTerrainData', JSON.stringify(customTerrain)); } catch (e) {}
  // lisää valintaan oma vaihtoehto ja aktivoi se
  let opt = $('terrainMode').querySelector('option[value="custom"]');
  if (!opt) {
    opt = document.createElement('option');
    opt.value = 'custom';
    $('terrainMode').appendChild(opt);
  }
  opt.textContent = 'Oma maasto (' + customTerrain.terrain.length + ' kpl, ' +
    customTerrain.meta.table.w + '×' + customTerrain.meta.table.h + ')';
  $('terrainMode').value = 'custom';
  terrainMode = 'custom';
  try { localStorage.setItem('bfgTerrain', 'custom'); } catch (e) {}
  $('terrainModal').className = 'hidden';
  newGame(seed);
}

function initTerrainPanel() {
  const T = TER();
  for (const k in T.TABLE_PRESETS) {
    const o = document.createElement('option');
    o.value = k; o.textContent = T.TABLE_PRESETS[k].fi;
    $('tTable').appendChild(o);
  }
  for (const k in T.BATTLEZONES) {
    const o = document.createElement('option');
    o.value = k; o.textContent = T.BATTLEZONES[k].fi;
    if (k === 'primary') o.selected = true;
    $('tZone').appendChild(o);
  }
  $('btnTerrain').onclick = () => {
    $('terrainModal').className = '';
    if (!terrainDraft) { $('tSeed').value = seed; generateTerrain(); }
    else renderTerrainPanel();
  };
  $('tClose').onclick = () => { $('terrainModal').className = 'hidden'; };
  $('tGen').onclick = generateTerrain;
  $('tGenRand').onclick = () => {
    $('tSeed').value = Math.floor(Math.random() * 999999) + 1;
    generateTerrain();
  };
  $('tApply').onclick = applyTerrain;
  $('tClear').onclick = () => { if (terrainDraft) { terrainDraft.terrain = []; terrainSel = null; renderTerrainPanel(); } };
  for (const id of ['tAdd', 'tAdd2', 'tAdd3', 'tAdd4', 'tAdd5']) {
    $(id).onclick = (e) => addTerrainBody(e.target.dataset.kind);
  }
  for (const id of ['tZone', 'tTable', 'tSector', 'tThreshold', 'tDensity', 'tPlanets',
                    'tEdge', 'tRandom', 'tMoons', 'tRings']) {
    $(id).onchange = generateTerrain;
  }

  // raahaus esikatselussa
  const c = $('tCanvas');
  c.addEventListener('pointerdown', (e) => {
    const p = terrainCanvasPos(e); if (!p || !terrainDraft) return;
    let best = null, bd = 1e9;
    terrainDraft.terrain.forEach((t, i) => {
      const d = Math.hypot(t.x - p.x, t.y - p.y);
      if (d < Math.max(t.rx, t.ry) + 3 && d < bd) { bd = d; best = i; }
    });
    terrainSel = best;
    if (best != null) {
      terrainDrag = { i: best, dx: terrainDraft.terrain[best].x - p.x, dy: terrainDraft.terrain[best].y - p.y };
      try { c.setPointerCapture(e.pointerId); } catch (err) {}
    }
    renderTerrainPanel();
  });
  c.addEventListener('pointermove', (e) => {
    if (!terrainDrag) return;
    const p = terrainCanvasPos(e); if (!p) return;
    const t = terrainDraft.terrain[terrainDrag.i];
    const m = terrainDraft.meta;
    t.x = Math.max(t.rx, Math.min(m.table.w - t.rx, p.x + terrainDrag.dx));
    t.y = Math.max(t.ry, Math.min(m.table.h - t.ry, p.y + terrainDrag.dy));
    drawTerrainPreview();
  });
  const endDrag = (e) => {
    if (!terrainDrag) return;
    terrainDrag = null;
    try { c.releasePointerCapture(e.pointerId); } catch (err) {}
    renderTerrainPanel();
  };
  c.addEventListener('pointerup', endDrag);
  c.addEventListener('pointercancel', endDrag);

  // palauta tallennettu oma maasto
  try {
    const saved = JSON.parse(localStorage.getItem('bfgTerrainData') || 'null');
    if (saved && Array.isArray(saved.terrain) && saved.terrain.length) {
      customTerrain = saved;
      const o = document.createElement('option');
      o.value = 'custom';
      o.textContent = 'Oma maasto (' + saved.terrain.length + ' kpl, ' +
        saved.meta.table.w + '×' + saved.meta.table.h + ')';
      $('terrainMode').appendChild(o);
    }
  } catch (e) {}
}

/* ------------------------------------------------------------------- init */
window.addEventListener('DOMContentLoaded', () => {
  renderer = new window.BFGRender.Renderer($('table'));
  renderer.resize();

  initTerrainPanel();
  try {
    const rawA = localStorage.getItem('bfgSkillA');
    const rawO = localStorage.getItem('bfgSkillO');
    const savedA = rawA == null ? NaN : Number(rawA);
    const savedO = rawO == null ? NaN : Number(rawO);
    if (Number.isFinite(savedA) && savedA >= 0 && savedA <= 100) skills.A = savedA;
    if (Number.isFinite(savedO) && savedO >= 0 && savedO <= 100) skills.B = savedO;
    const savedTerrain = localStorage.getItem('bfgTerrain');
    if (savedTerrain && TERRAIN_MODES[savedTerrain] &&
        (savedTerrain !== 'custom' || (customTerrain && customTerrain.terrain.length))) {
      terrainMode = savedTerrain;
    }
    const rawFleets = localStorage.getItem('bfgFleetsV1');
    if (rawFleets) {
      const savedFleets = JSON.parse(rawFleets);
      if (validFleetConfig(savedFleets)) fleets = {
        A: savedFleets.A.slice(), B: savedFleets.B.slice()
      };
    }
  } catch (e) {}
  setupFleetBuilder();
  $('terrainMode').value = terrainMode;
  $('skillA').value = String(skills.A);
  $('skillO').value = String(skills.B);
  const showSkillValues = () => {
    $('skillAVal').textContent = $('skillA').value + ' · ' + skillName($('skillA').value);
    $('skillOVal').textContent = $('skillO').value + ' · ' + skillName($('skillO').value);
    $('mcSkillInfo').textContent = 'Ajo käyttää yläpalkin taitoja: ' + skillSummary({
      A: Number($('skillA').value), B: Number($('skillO').value)
    }) + '. Laivastot: ' + fleetSummary(fleets) + '. Maasto: ' + TERRAIN_MODES[terrainMode].fi + '.';
  };
  showSkillValues();
  for (const id of ['skillA', 'skillO']) {
    $(id).addEventListener('input', showSkillValues);
    $(id).addEventListener('change', () => {
      skills = { A: Number($('skillA').value), B: Number($('skillO').value) };
      try {
        localStorage.setItem('bfgSkillA', String(skills.A));
        localStorage.setItem('bfgSkillO', String(skills.B));
      } catch (e) {}
      newGame(seed);
    });
  }
  $('terrainMode').addEventListener('change', () => {
    terrainMode = TERRAIN_MODES[$('terrainMode').value] ? $('terrainMode').value : 'open';
    try { localStorage.setItem('bfgTerrain', terrainMode); } catch (e) {}
    showSkillValues();
    newGame(seed);
  });

  $('btnPlay').onclick = () => {
    if (arranging) closeArrange(true);
    if (done && beat >= totalBeats) { build(0); }        // lopusta uudestaan alkuun
    playing = !playing; fast = false;
    $('btnPlay').textContent = playing ? '⏸ Tauko' : '▶ Toista';
  };
  $('btnStep').onclick = () => { if (arranging) closeArrange(true, true); stopPlayback(); step(); syncUI(); };
  $('btnFwd').onclick = () => { if (arranging) closeArrange(true, true); stopPlayback(); step(); syncUI(); };
  $('btnBack').onclick = () => { stopPlayback(); seek(beat - 1); };
  $('btnPrevTurn').onclick = () => jumpTurn(-1);
  $('btnNextTurn').onclick = () => jumpTurn(1);
  $('btnFast').onclick = () => { if (arranging) closeArrange(true, true); playing = false; fast = true; };

  $('scrub').addEventListener('input', (e) => {
    scrubbing = true; stopPlayback(); pendingSeek = Number(e.target.value);
  });
  $('scrub').addEventListener('change', () => { scrubbing = false; });

  $('speed').oninput = (e) => { speed = Number(e.target.value); $('speedVal').textContent = speed + '/s'; };
  $('btnNew').onclick = () => newGame(Number($('seed').value) || 1);
  $('btnRand').onclick = () => { const s = Math.floor(Math.random() * 999999) + 1; $('seed').value = s; newGame(s); };
  $('arcs').onchange = (e) => { renderer.showArcs = e.target.checked; };
  $('btnArrange').onclick = () => arranging ? closeArrange(true) : beginArrange();
  $('placementDone').onclick = () => closeArrange(true);
  $('placementCancel').onclick = () => closeArrange(false);
  $('placementLeft').onclick = () => rotatePlacementShip(-15);
  $('placementRight').onclick = () => rotatePlacementShip(15);

  $('btnMc').onclick = () => { showSkillValues(); $('mc').className = ''; };
  $('mcClose').onclick = () => { $('mc').className = 'hidden'; };

  // --- analyysipaneeli ---
  const rangeSel = $('ptsRange');
  for (const r of A().DUEL_RANGES) {
    const o = document.createElement('option');
    o.value = String(r); o.textContent = r + ' cm';
    if (r === 20) o.selected = true;
    rangeSel.appendChild(o);
  }
  $('btnAnalysis').onclick = () => { $('analysis').className = ''; renderPoints(); };
  $('analysisClose').onclick = () => { $('analysis').className = 'hidden'; };
  $('tabDuel').onclick = () => {
    $('tabDuel').classList.add('active'); $('tabPoints').classList.remove('active');
    $('paneDuel').className = ''; $('panePoints').className = 'hidden';
  };
  $('tabPoints').onclick = () => {
    $('tabPoints').classList.add('active'); $('tabDuel').classList.remove('active');
    $('panePoints').className = ''; $('paneDuel').className = 'hidden';
    renderPoints();
  };
  $('duelRun').onclick = () =>
    runDuelMatrix(Math.max(20, Math.min(1000, Number($('duelN').value) || 120)));
  for (const id of ['ptsRange', 'ptsAspA', 'ptsAspO']) $(id).onchange = renderPoints;
  $('mcRun').onclick = () => runMonteCarlo(Math.max(10, Math.min(5000, Number($('mcN').value) || 200)));

  const table = $('table');
  table.addEventListener('pointerdown', (e) => {
    if (!arranging || e.button !== 0) return;
    const cm = renderer.toCm(e.clientX, e.clientY);
    const s = renderer.hitTest(game, cm);
    renderer.selected = s ? s.id : null;
    updatePlacementStatus();
    syncUI();
    if (!s) return;
    arrangeDrag = { ship: s, dx: s.x - cm.x, dy: s.y - cm.y, pointerId: e.pointerId };
    $('tableWrap').classList.add('dragging');
    try { table.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  table.addEventListener('pointermove', (e) => {
    if (!arranging || !arrangeDrag || arrangeDrag.pointerId !== e.pointerId) return;
    const cm = renderer.toCm(e.clientX, e.clientY);
    movePlacementShip(arrangeDrag.ship, cm.x + arrangeDrag.dx, cm.y + arrangeDrag.dy);
    e.preventDefault();
  });
  const endPlacementDrag = (e) => {
    if (!arrangeDrag || arrangeDrag.pointerId !== e.pointerId) return;
    arrangeDrag = null;
    $('tableWrap').classList.remove('dragging');
    try { table.releasePointerCapture(e.pointerId); } catch (err) {}
    updatePlacementStatus();
  };
  table.addEventListener('pointerup', endPlacementDrag);
  table.addEventListener('pointercancel', endPlacementDrag);
  table.addEventListener('wheel', (e) => {
    if (!arranging || !selectedPlacementShip()) return;
    rotatePlacementShip((e.shiftKey ? 15 : 5) * Math.sign(e.deltaY || 1));
    e.preventDefault();
  }, { passive: false });

  table.onclick = (e) => {
    if (arranging) return;
    const cm = renderer.toCm(e.clientX, e.clientY);
    const s = renderer.hitTest(game, cm);
    renderer.selected = s ? (renderer.selected === s.id ? null : s.id) : null;
    syncUI();
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && arranging) { closeArrange(false); e.preventDefault(); return; }
    if (e.target.tagName === 'INPUT') return;
    if (arranging) {
      const s = selectedPlacementShip();
      if (e.key === 'q' || e.key === 'Q' || e.key === '[') rotatePlacementShip(-15);
      else if (e.key === 'e' || e.key === 'E' || e.key === ']') rotatePlacementShip(15);
      else if (s && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        const amount = e.shiftKey ? 2.5 : 0.5;
        movePlacementShip(s, s.x + (e.key === 'ArrowLeft' ? -amount : e.key === 'ArrowRight' ? amount : 0),
          s.y + (e.key === 'ArrowUp' ? -amount : e.key === 'ArrowDown' ? amount : 0));
      } else return;
      e.preventDefault();
      return;
    }
    if (e.key === 'Escape' && !$('fleetModal').classList.contains('hidden')) { $('fleetCancel').click(); e.preventDefault(); }
    else if (e.key === 'Escape' && !$('mc').classList.contains('hidden')) { $('mcClose').click(); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { stopPlayback(); step(); syncUI(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { stopPlayback(); seek(beat - 1); e.preventDefault(); }
    else if (e.key === ' ') { $('btnPlay').click(); e.preventDefault(); }
    else if (e.key === 'Home') { stopPlayback(); seek(0); }
    else if (e.key === 'End') { stopPlayback(); fast = true; }
  });

  setupLogPanel();
  window.addEventListener('resize', () => renderer.resize());

  newGame(Number($('seed').value) || 1337);
  schedule(loop);
});
})();
