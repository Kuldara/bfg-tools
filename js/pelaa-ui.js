/* ==========================================================================
   pelaa-ui.js — pelattavan käyttöliittymän DOM-kerros (pelaa.html)

   Pelilogiikka on js/pelaa.js:ssä (BFGPelaa.Peli): tämä tiedosto vain näyttää
   tilan, piirtää päätösehdokkaat kankaalle ja välittää valinnat ohjaimelle.
   Älä laske sääntöasioita tässä — ne kuuluvat moottoriin ja ohjaimeen.

   Käyttöliittymän kieli on ENGLANTI (käyttäjän päätös 18.10.2026); koodin
   kommentit suomeksi kuten muualla projektissa. Moottorin lokirivit ja
   vaiheiden nimet tulevat suomeksi (baseline-sormenjäljet nojaavat niihin);
   vaiheet käännetään PHASE_EN-taulukolla, loki näytetään sellaisenaan.

   Käytettävyysperiaate "all user input is error": oletus = AI:n ehdotus
   Enterillä; toimintorivi ("AI suggestion", "Undo") on aina samassa
   paikassa; ei vahvistuskysymyksiä eikä toasteja; loki ei vie lukijan
   paikkaa; valinta kankaalla saa välittömän palautteen (flash); valitut
   päätöstyypit voi automatisoida ja paneeli kertoo mitä automatisoitiin.

   Pelin kulku: Peli.reset() → runUntil(animateFrom) nopeasti → askel kerrallaan
   animoiden (loop) kunnes NeedInput (päätöspaneeli) tai loppu. Valinta →
   Peli.choose() → sama uudestaan. Undo = Peli.undo(). Tallennus = JSON.
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const { sideView, ROSTERS, DEFAULT_FLEET, PROFILES, ORDERS, TERRAIN_MODES, BATTLE_SCENARIOS, factionInfo, dist } = B;
const P = window.BFGPelaa;
const RLH = () => window.BFGAI._rl;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CLASS = () => window.BFGRender.CLASS;

const LS_SETUP = 'bfgPelaaSetupV1';
const LS_SAVE = 'bfgPelaaV1';
const LS_AUTO = 'bfgPelaaAutoV1';
const ORDER_COL = { none: '#dfe9ff', lock: '#7fe9ff', aaf: '#ff9b3a', cnh: '#e08cff', br: '#8fb4ff', reload: '#7cf29a' };
const CTRL_NAME = { human: 'Human', bot: 'Bot (heuristic v3)', nn: 'Neural network (RL)' };
const WTYPE = { battery: 'weapons battery', lance: 'lance', torpedo: 'torpedoes', bay: 'launch bay', nova: 'Nova Cannon', bombardment: 'bombardment', impaler: 'impaler' };
const TERRAIN_EN = { open: 'Open table', random: 'Random: Primary Biosphere', training: 'Training: asteroids + moon', phase1: 'Phase 1: full terrain', custom: 'Custom terrain' };
const PHASE_EN = { 'Pystytys': 'Deployment', 'Käskyt': 'Orders', 'Liikkuminen': 'Movement', 'Ampuminen': 'Shooting', 'Ordnance': 'Ordnance',
  'Loppuvaihe': 'End phase', 'Lopputulos': 'Result', 'Tilanne': 'Scenario', 'Mimic Engines': 'Mimic Engines' };
const phaseEn = (p) => PHASE_EN[p] || p || '';
const terrainEn = (k) => TERRAIN_EN[k] || (TERRAIN_MODES[k] && TERRAIN_MODES[k].fi) || k;

let peli = null, renderer = null;
let playing = false, speed = 16, acc = 0, last = performance.now();
let logMark = 0, logIndex = 0, fleetsStamp = 0;
let hover = null;                 // { idx } – listan/kankaan korostus
let filterOrder = 'all';          // liike-ehdokkaiden käskysuodatin
let draft = null;                 // asetusnäkymän luonnos
let auto = {};                    // päätöstyypit, jotka AI ratkaisee puolestani (ehdotus kirjautuu lokiin)
let autoTimer = null;
let autoLog = [];                 // AI:n puolestani tekemät päätökset viimeisimmän oman valintani jälkeen
let flash = null;                 // { x, y, until } – välitön palaute kankaalla (cm)
let customSides = { A: null, B: null };   // auto fleet / registry-tuonti (BFGFleetTools)
let importSide = 'A';
let showWhy = false;              // B2: heuristiikan pistekomponentit liikelistassa
let snapAtChoose = null;          // B4: tilannekuva viimeisimmän oman päätöksen hetkellä (indeksit, ei UID)
let changedIdx = new Set();       // B4: alukset joiden tila muuttui edellisen päätöksen jälkeen
let diffLine = '';                // B4: yhteenveto paneeliin
const AUTO_PRESETS = {            // B5 (+ kierros 3: same target)
  full: {}, normal: { braceLow: true, forced: true, sameTarget: true },
  fast: { braceLow: true, forced: true, sameTarget: true, target: true, torpedo: true, craft: true },
};
/* Kierros 3: nopeus ja delegointi */
let history = [];                 // Peli-oliot omissa kysymyksissä → undo välitön (enintään 4)
let spec = null;                  // spekulatiivinen esilaskenta AI:n ehdotukselle { base, value, peli, stopAt, timer, ready }
let phaseAuto = null;             // "AI finishes this phase": { side, key }
let latT0 = null;                 // valinnan aika → viive seuraavaan kysymykseen
let lastShownReq = null;           // kohdistus ja esikatselun nollaus kerran per kysymys
const latency = [];               // ms per oma päätös (mittari, BFGPelaaUI.latency)
const FT = () => window.BFGFleetTools || null;
const AUTO_POINTS = [500, 750, 1000, 1200, 1500];

/* ===================================================== kangas: näkymä */
/* render.js:n Renderer + näkymämuunnos (zoom kursorin kohtaan, pan, fit) ja laivueen nimi kerran.
   index.html käyttää alkuperäistä luokkaa; tämä aliluokka on vain pelaa.html:n. */
let movePreview = null;           // { idx } — klikkaus tyhjään kohtaan: lähin laillinen loppuasema, vahvistus 2. klikkaus/Enter
/* Kierros 4 (käyttäjä 18.10.): laukaukset näkyviin, päätöshistoria (Back), vaihe kerrallaan, viivoitin ja ruudukko */
const LS_VIEW = 'bfgPelaaViewV1';
let view = { shots: true, grid: false, phaseStep: false };
let ruler = { on: false, a: null, b: null, drag: false };   // cm-pisteet { x, y, si (aluksen indeksi tai -1) }
let phasePause = null;            // { key, line0, line1 } kun "phase by phase" pysäytti vaiheen lopussa
let phaseWatch = { key: null, line0: 0, game: null };   // nykyisen vaiheen avain ja alkurivi
let shotFocus = null;             // korostettu laukaus (tapahtuman id)
let shotsStamp = 0;
let histOpen = false;             // "Your decisions" -lista auki
let reloadArm = false;            // "⟳ Reload + my move": seuraava käskytön liike tehdään Reload-käskyllä
const TT = () => window.BFGTaistelu || null;
function makeRenderer(canvas) {
  const Base = window.BFGRender.Renderer;
  const { TABLE, SIZES, ORDERS: OR } = B;
  class PelaaRenderer extends Base {
    constructor(c) { super(c); this.view = { z: 1, cx: null, cy: null }; this.follow = true; this.hoverId = null; }
    resize() {
      super.resize();
      this.baseS = this.s;
      const v = this.view;
      if (v.z === 1 && v.cx == null) return;
      this.s = this.baseS * v.z;
      const cx = v.cx != null ? v.cx : TABLE.w / 2, cy = v.cy != null ? v.cy : TABLE.h / 2;
      this.ox = this.c.width / 2 - cx * this.s;
      this.oy = this.c.height / 2 - cy * this.s;
    }
    clampView() {
      const v = this.view;
      if (v.cx == null) return;
      v.cx = Math.max(0, Math.min(TABLE.w, v.cx)); v.cy = Math.max(0, Math.min(TABLE.h, v.cy));
      if (v.z <= 1.0001) { v.z = 1; v.cx = null; v.cy = null; }
    }
    fitView() { this.view = { z: 1, cx: null, cy: null }; }
    /** Zoom kertoimella niin, että kursorin alla oleva piste pysyy paikallaan. */
    zoomAt(clientX, clientY, factor) {
      this.resize();
      const r = this.c.getBoundingClientRect();
      const sx = (clientX - r.left) * this.dpr, sy = (clientY - r.top) * this.dpr;
      const cm = { x: (sx - this.ox) / this.s, y: (sy - this.oy) / this.s };
      const z = Math.max(1, Math.min(6, this.view.z * factor));
      const s2 = this.baseS * z;
      this.view.z = z;
      this.view.cx = (this.c.width / 2 - sx) / s2 + cm.x;
      this.view.cy = (this.c.height / 2 - sy) / s2 + cm.y;
      this.clampView();
    }
    panBy(dxClient, dyClient) {
      if (this.view.z <= 1) return;
      if (this.view.cx == null) { this.view.cx = TABLE.w / 2; this.view.cy = TABLE.h / 2; }
      this.view.cx -= dxClient * this.dpr / this.s; this.view.cy -= dyClient * this.dpr / this.s;
      this.clampView();
    }
    /** Kohdista pisteeseen (FE: päättävä alus), vain kun pelaaja ei ole itse siirtänyt näkymää. */
    focusOn(x, y, z) { this.view.z = z; this.view.cx = x; this.view.cy = y; this.clampView(); }
    /* Laivueen nimi ja käsky kerran (ensimmäinen elävä jäsen, "Hemlock ×5"); muiden nimet vain
       valitulle tai hiiren alla olevalle. Muuten sama kuin render.js shipStatus. */
    shipStatus(g, s, x, y) {
      const ctx = this.ctx;
      const col = s.fleet === 'A' ? sideView('A').color : sideView('B').color;
      const cls = window.BFGRender.CLASS[s.profile.type] || window.BFGRender.CLASS.Cruiser;
      const baseR = SIZES.base * cls.base;
      const sh = s.shields();
      if (sh > 0) {
        ctx.strokeStyle = 'rgba(120,200,255,' + (0.22 + 0.16 * sh) + ')';
        ctx.lineWidth = 1.6 * this.dpr;
        ctx.beginPath(); ctx.arc(x, y, this.L(baseR + 0.5), 0, 7); ctx.stroke();
      }
      if (this.selected === s.id) {
        ctx.strokeStyle = col; ctx.lineWidth = 1.5 * this.dpr;
        ctx.setLineDash([this.L(.6), this.L(.6)]);
        ctx.beginPath(); ctx.arc(x, y, this.L(baseR + 1.4), 0, 7); ctx.stroke();
        ctx.setLineDash([]);
      }
      const w = this.L(5), h = 2.6 * this.dpr;
      const bx = x - w / 2, by = y + this.L(2.4);
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
      const frac = Math.max(0, s.hits) / s.hitsMax;
      ctx.fillStyle = frac > .5 ? '#59d97a' : frac > .25 ? '#e8c93a' : '#e0603a';
      ctx.fillRect(bx, by, w * frac, h);
      const mates = s.squad && s.squad.members ? s.squad.members.filter(m => m.alive) : [s];
      const lead = mates[0] === s;
      const focus = this.selected === s.id || this.hoverId === s.id;
      if (mates.length > 1 && !lead && !focus) return;
      ctx.font = (9 * this.dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = col;
      ctx.textAlign = 'center';
      let tag = mates.length > 1 && !focus ? s.profile.name.replace(/ class.*$/i, '') + ' ×' + mates.length : s.short;
      if (s.crippled) tag += ' ⚠';
      ctx.fillText(tag, x, by + h + 9 * this.dpr);
      if (s.orders) {
        ctx.fillStyle = s.orders === 'brace' ? '#7fd6ff' : '#fff';
        ctx.fillText(OR[s.orders].sym + ' ' + OR[s.orders].name, x, by + h + 19 * this.dpr);
      }
      ctx.textAlign = 'left';
    }
  }
  return new PelaaRenderer(canvas);
}

/* ================================================================ apurit */
function orderColor(order) { return ORDER_COL[order || 'none'] || ORDER_COL.none; }
function orderName(order) { return order ? ORDERS[order].name : 'No order'; }
/* Puolen nimi englanniksi: faktion nimi, peilipelissä + puoli (kuten moottorin sideName). */
function sideName(side) {
  const info = peli && peli.game ? peli.game.info(side) : sideView(side);
  return info.name + (peli && peli.game && peli.game.mirror ? ' ' + side : '');
}
function hotSeat() { return peli && peli.controllers.A === 'human' && peli.controllers.B === 'human'; }
function clsChip(s) { const k = CLASS()[s.profile.type] || CLASS().Cruiser; return '<span class="clschip" title="' + esc(s.profile.type) + '">' + k.tag + '</span>'; }
function hpBar(s) {
  const f = Math.max(0, s.hits) / s.hitsMax;
  return '<span class="bar"><i class="' + (f > .5 ? '' : f > .25 ? 'warn' : 'bad') + '" style="width:' + (100 * f).toFixed(0) + '%"></i></span>';
}
function shipLine(s, extra) {
  return '<div class="ship">' + clsChip(s) + '<b class="c' + s.fleet + '">' + esc(s.name) + '</b>' +
    '<small>HP ' + Math.max(0, s.hits) + '/' + s.hitsMax + ' · shields ' + s.shields() + '/' + s.shieldsMax + ' · Ld ' + s.ld() +
    (s.orders ? ' · ' + ORDERS[s.orders].sym + ' ' + ORDERS[s.orders].name : '') + (s.crippled ? ' · CRIPPLED' : '') +
    (extra ? ' · ' + extra : '') + '</small></div>';
}
function weaponName(w) { return w ? (w.name || w.fi || w.type) : ''; }
function attackerText(a) {
  if (!a) return '?';
  const id = String(a.id || '');
  if (a.profile) return a.name + ' (' + sideName(a.fleet) + ')';
  if (a.kind === 'torp') return 'torpedo salvo Str ' + (a.str || '?') + ' (' + sideName(a.fleet) + ')';
  if (a.kind === 'craft') return 'attack craft, ' + ((a.markers || []).length) + ' markers (' + sideName(a.fleet) + ')';
  if (id.startsWith('blast-')) return 'blast marker';
  if (id.startsWith('terrain-')) return 'terrain';
  if (id.startsWith('fire-')) return 'fire';
  return id || 'unknown';
}
function fmtDeg(rad) { return Math.round(((rad * 180 / Math.PI) % 360 + 360) % 360) + '°'; }
function relBearing(from, to) {
  const rel = B.norm(B.bearing(from, to) - from.heading) * 180 / Math.PI;
  const a = Math.abs(Math.round(rel));
  return a < 3 ? 'dead ahead' : (rel > 0 ? a + '° to starboard' : a + '° to port');
}

/* ========================================================== asetusnäkymä */
function fleetOptions() {
  const out = [];
  for (const f of Object.keys(DEFAULT_FLEET)) {
    out.push({ value: 'default:' + f, label: factionInfo(f).name + ' — default fleet ' + DEFAULT_FLEET[f].points + ' pts' });
  }
  for (const id of Object.keys(ROSTERS)) {
    const r = ROSTERS[id];
    out.push({ value: 'roster:' + id, label: r.name + ' — ' + r.points + ' pts · ' + r.ships.length + ' ships' +
      (r.squads && r.squads.length ? ' · squadrons' : '') });
  }
  return out;
}
function sideFor(value, side) {
  const i = value.indexOf(':');
  const kind = value.slice(0, i), key = value.slice(i + 1);
  if (kind === 'custom') {
    if (!customSides[side]) throw new Error('No auto fleet or imported fleet for side ' + side + ' yet');
    return customSides[side];
  }
  return kind === 'roster' ? P.sideFromRoster(key) : P.sideDefault(key);
}
function defaultDraft() {
  return { scenarioType: 'cruiserclash', terrain: 'open', fleet: { A: 'default:admech', B: 'default:ork' },
    controllers: { A: 'human', B: 'bot' }, seed: Math.floor(Math.random() * 999999) + 1, custom: { A: null, B: null },
    autoFac: { A: 'admech', B: 'ork' }, autoPts: { A: 1200, B: 1200 } };
}
function loadDraft() {
  try {
    const d = JSON.parse(localStorage.getItem(LS_SETUP) || 'null');
    if (d && d.fleet && d.controllers) return Object.assign(defaultDraft(), d, { seed: Math.floor(Math.random() * 999999) + 1 });
  } catch (e) {}
  return defaultDraft();
}
/** Mukautettu puoli (auto fleet / tuonti) valintaan ja luonnokseen. */
function setCustomSide(side, s) {
  customSides[side] = s;
  const sel = $('suFleet' + side);
  let opt = sel.querySelector('option[value="custom:' + side + '"]');
  if (!opt) { opt = document.createElement('option'); opt.value = 'custom:' + side; sel.insertBefore(opt, sel.firstChild); }
  opt.textContent = '★ ' + s.label;
  sel.value = 'custom:' + side;
  draft.fleet[side] = 'custom:' + side;
  draft.custom = draft.custom || { A: null, B: null };
  draft.custom[side] = s.gen || null;
  refreshSetupNote();
}
/** Tallennetun pelin tai luonnoksen mukautetut laivastot takaisin rekisteriin (sama id, samat avaimet). */
function ensureSides(setup) {
  const T = FT();
  for (const side of ['A', 'B']) {
    const s = setup.sides[side];
    if (!s || !s.gen) continue;
    if (s.roster && window.BFG.ROSTERS[s.roster]) continue;
    if (!T) throw new Error('The saved game uses an auto/imported fleet but js/fleet_tools.generated.js is not loaded');
    const r = T.restore(s.gen);
    s.roster = r.side.roster; s.ships = r.side.ships; s.squads = r.side.squads; s.rerolls = r.side.rerolls; s.faction = r.side.faction;
    if (!s.label) s.label = r.side.label;
  }
  return setup;
}
function loadSaved(obj) {
  if (!obj || !obj.setup) throw new Error('The file is not a pelaa.html save');
  ensureSides(obj.setup);
  installGame(P.Peli.fromJSON(obj, { headless: false, autoDecider: uiAutoDecider }));
}
function initSetup() {
  draft = loadDraft();
  const sc = $('suScenario');
  sc.innerHTML = Object.values(BATTLE_SCENARIOS).map(s => '<option value="' + s.key + '">' + esc(s.name) + ' · ' + s.table.w + ' × ' + s.table.h + ' cm' +
    (s.turnLimitIsSafetyOnly ? ' · no turn limit' : ' · ' + s.maxTurns + ' turns') + '</option>').join('');
  const tr = $('suTerrain');
  tr.innerHTML = Object.keys(TERRAIN_MODES).filter(k => k !== 'custom').map(k => '<option value="' + k + '">' + esc(terrainEn(k)) + '</option>').join('');
  const fo = fleetOptions();
  for (const side of ['A', 'B']) {
    $('suFleet' + side).innerHTML = fo.map(o => '<option value="' + esc(o.value) + '">' + esc(o.label) + '</option>').join('');
    $('suCtrl' + side).innerHTML = Object.keys(CTRL_NAME).map(k => '<option value="' + k + '"' +
      (k === 'nn' && !(window.BFGRL && window.BFGRL.policy) ? ' disabled' : '') + '>' + esc(CTRL_NAME[k]) + '</option>').join('');
  }
  initFleetTools();
  initQuickPlay();
  const apply = () => {
    sc.value = draft.scenarioType; tr.value = draft.terrain; $('suSeed').value = draft.seed;
    for (const side of ['A', 'B']) {
      /* edellisen istunnon auto fleet / tuonti palautetaan gen-kuvauksesta */
      if (draft.fleet[side] === 'custom:' + side && draft.custom && draft.custom[side] && FT() && !customSides[side]) {
        try { setCustomSide(side, FT().restore(draft.custom[side]).side); } catch (e) { console.warn('fleet restore failed', e); draft.fleet[side] = fo[0].value; }
      }
      if (!fo.some(o => o.value === draft.fleet[side]) && !(draft.fleet[side] === 'custom:' + side && customSides[side])) draft.fleet[side] = fo[side === 'A' ? 0 : 1].value;
      $('suFleet' + side).value = draft.fleet[side];
      $('suCtrl' + side).value = draft.controllers[side];
      if ($('suAutoFac' + side).querySelector('option[value="' + (draft.autoFac || {})[side] + '"]')) $('suAutoFac' + side).value = draft.autoFac[side];
      $('suAutoPts' + side).value = String((draft.autoPts || {})[side] || 1200);
    }
    refreshSetupNote();
  };
  const read = () => {
    draft.scenarioType = sc.value; draft.terrain = tr.value;
    draft.seed = Math.max(1, Math.floor(Number($('suSeed').value) || 1));
    for (const side of ['A', 'B']) {
      draft.fleet[side] = $('suFleet' + side).value; draft.controllers[side] = $('suCtrl' + side).value;
      draft.autoFac = draft.autoFac || {}; draft.autoPts = draft.autoPts || {};
      draft.autoFac[side] = $('suAutoFac' + side).value; draft.autoPts[side] = Number($('suAutoPts' + side).value) || 1200;
    }
    refreshSetupNote();
  };
  for (const id of ['suScenario', 'suTerrain', 'suSeed', 'suFleetA', 'suFleetB', 'suCtrlA', 'suCtrlB', 'suAutoFacA', 'suAutoFacB', 'suAutoPtsA', 'suAutoPtsB']) $(id).addEventListener('change', read);
  $('suRand').onclick = () => { $('suSeed').value = Math.floor(Math.random() * 999999) + 1; read(); };
  $('suStart').onclick = () => {
    read();
    let setup;
    try {
      setup = { seed: draft.seed, scenarioType: draft.scenarioType, terrain: draft.terrain,
        sides: { A: sideFor(draft.fleet.A, 'A'), B: sideFor(draft.fleet.B, 'B') }, controllers: Object.assign({}, draft.controllers) };
    } catch (e) { $('suNote').textContent = e.message; return; }
    try { localStorage.setItem(LS_SETUP, JSON.stringify(draft)); } catch (e) {}
    startGame(setup, []);
  };
  $('suCancel').onclick = () => { if (peli) $('setup').classList.add('hidden'); };
  $('suLoad').onclick = () => $('fileLoad').click();
  $('suResume').onclick = () => {
    try {
      const obj = JSON.parse(localStorage.getItem(LS_SAVE) || 'null');
      if (obj) loadSaved(obj);
    } catch (e) { alert('Could not read the saved game: ' + e.message); }
  };
  apply();
}

/* ------------------------------------------------------------ quick play */
/* Yksi napautus → peli käyntiin: satunnaiset laivastot ja siemen (B1). */
/* Quick play muistaa pelaajan faktion (oletus AdMech, localStorage); vastustaja arvotaan muista faktioista. */
const LS_QUICK = 'bfgPelaaQuickFacV1';
function initQuickPlay() {
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rnd(arr.length)];
  const research = () => Object.keys(ROSTERS).filter(id => !(FT() && FT().registered.has(id)));
  const facs = [...new Set(research().map(id => ROSTERS[id].faction))].sort((a, b) => factionInfo(a).name.localeCompare(factionInfo(b).name));
  const sel = document.getElementById('quickFac');
  sel.innerHTML = facs.map(f => '<option value="' + f + '">' + esc(factionInfo(f).name) + '</option>').join('');
  let saved = null; try { saved = localStorage.getItem(LS_QUICK); } catch (e) {}
  sel.value = facs.includes(saved) ? saved : (facs.includes('admech') ? 'admech' : facs[0]);
  sel.onchange = () => { try { localStorage.setItem(LS_QUICK, sel.value); } catch (e) {} };
  for (const b of document.querySelectorAll('#quick button[data-quick]')) {
    b.onclick = () => {
      const kind = b.dataset.quick, mine = sel.value;
      const note = document.getElementById('quickNote');
      note.textContent = 'Building…';
      setTimeout(() => {
        try {
          const seed = rnd(999999) + 1;
          const others = facs.filter(f => f !== mine);
          let setup;
          if (kind === '500bot') {
            const T = FT();
            let sides;
            if (T && T.OWN_LISTS[mine]) {
              const opp = pick(others.filter(f => T.OWN_LISTS[f]));
              sides = { A: T.autoFleet(mine, 500, rnd(999999) + 1, {}).side, B: T.autoFleet(opp, 500, rnd(999999) + 1, {}).side };
            } else sides = { A: P.sideDefault('admech'), B: P.sideDefault('ork') };
            setup = { seed, scenarioType: 'cruiserclash', terrain: 'open', sides, controllers: { A: 'human', B: 'bot' } };
          } else {
            const nn = window.BFGRL && window.BFGRL.policy ? 'nn' : 'bot';
            const ids = research();
            const ra = kind === 'watch' ? pick(ids) : pick(ids.filter(id => ROSTERS[id].faction === mine));
            const rb = pick(ids.filter(id => ROSTERS[id].faction !== ROSTERS[ra].faction));
            setup = { seed, scenarioType: 'fleetengagement', terrain: 'open', sides: { A: P.sideFromRoster(ra), B: P.sideFromRoster(rb) },
              controllers: kind === 'watch' ? { A: 'bot', B: nn } : { A: 'human', B: nn } };
          }
          note.textContent = '';
          startGame(setup, []);
        } catch (e) { note.textContent = 'Quick play failed: ' + e.message; }
      }, 0);
    };
  }
}

/* ------------------------------------------------- auto fleet ja tuonti */
function initFleetTools() {
  const T = FT();
  for (const side of ['A', 'B']) {
    const row = document.querySelector('.autorow[data-side="' + side + '"]');
    if (!T) { if (row) row.classList.add('hidden'); continue; }
    const facs = Object.keys(T.OWN_LISTS).sort((a, b) => factionInfo(a).name.localeCompare(factionInfo(b).name));
    $('suAutoFac' + side).innerHTML = facs.map(f => '<option value="' + f + '">' + esc(factionInfo(f).name) + '</option>').join('');
    $('suAutoPts' + side).innerHTML = AUTO_POINTS.map(p => '<option value="' + p + '">' + p + ' pts</option>').join('');
    $('suAuto' + side).onclick = () => {
      const fac = $('suAutoFac' + side).value, pts = Number($('suAutoPts' + side).value) || 1200;
      const seed = Math.floor(Math.random() * 999999) + 1;
      const btn = $('suAuto' + side);
      btn.disabled = true; btn.textContent = '… building';
      setTimeout(() => {
        try {
          const r = T.autoFleet(fac, pts, seed, {});
          setCustomSide(side, r.side);
        } catch (e) { $('suNote').textContent = 'Auto fleet failed: ' + e.message; }
        btn.disabled = false; btn.textContent = '🎲 Auto fleet';
      }, 0);
    };
    $('suImport' + side).onclick = () => openImport(side, 'side');
    $('suBuild' + side).onclick = () => openBuilder(side);
  }
  initBuilder();
  if (!T) { $('suFleetNote').textContent = 'Fleets: the research rosters or a faction\'s default fleet (js/fleet_tools.generated.js is not loaded, so Auto fleet and Registry import are unavailable).'; return; }
  $('imCancel').onclick = () => $('import').classList.add('hidden');
  $('imFile').onclick = () => $('imFileInput').click();
  $('imFileInput').onchange = (e) => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { $('imText').value = String(rd.result || ''); };
    rd.readAsText(f);
  };
  $('imDo').onclick = () => {
    const note = $('imNote');
    note.classList.remove('hidden', 'good', 'bad');
    let r;
    try { r = T.importRegistry($('imText').value, { allowIllegal: $('imAllow').checked || importTarget === 'builder' }); }
    catch (e) {
      note.classList.add('bad');
      note.textContent = e.message + (e.lost && e.lost.length ? '\nUnmatched rows: ' + e.lost.join(', ') : '');
      return;
    }
    const lines = [];
    if (importTarget === 'builder') {
      /* rakentajaan muokattavaksi: rivit, raja ja lista tuodusta dokumentista */
      T.unregister(r.side.roster);
      bdraft.list = r.result.list; bdraft.limit = r.result.limit; bdraft.units = r.result.intents.map(u => JSON.parse(JSON.stringify(u)));
      bdraft.name = r.side.gen.doc.ln; bOpen = -1; bNotes = [];
      lines.push('Loaded ' + r.side.label + ' into the builder.');
      renderBuilder(true);
    } else {
      setCustomSide(importSide, r.side);
      lines.push('Imported ' + r.side.label + ' to side ' + importSide + ': ' + r.side.ships.length + ' ships, ' + r.side.squads.length + ' squadrons, ' + r.side.rerolls + ' re-rolls.');
    }
    if (r.lost.length) lines.push('Rows or options that could not be matched: ' + r.lost.join(', '));
    if (!r.legal) lines.push('The Registry validator reports the list as NOT legal:\n' + r.explain);
    note.classList.add(r.legal && !r.lost.length ? 'good' : 'bad');
    note.textContent = lines.join('\n');
    if (r.legal && !r.lost.length) $('import').classList.add('hidden');
  };
}
let importTarget = 'side';
function openImport(side, target) {
  importSide = side; importTarget = target || 'side';
  $('imSide').textContent = target === 'builder' ? 'builder' : side;
  $('imNote').classList.add('hidden');
  $('import').classList.remove('hidden');
  $('imText').focus();
}

/* ------------------------------------------------------- Build fleet */
/* Builder-tyylinen valinta: rivit builderin listasta, + ja − kuten Registryssä (rowStep),
   laillisuusrivi elää koko ajan, ei vahvistuksia. Luonnos bdraft = { side, list, limit, units, name }. */
const LS_PRESETS = 'bfgPelaaPresetsV1';
let bdraft = { side: 'A', list: null, limit: 1200, units: [], name: null };
let brows = null;                 // builderRows(list) välimuisti
let bflashKey = null;             // rivi joka välähtää (+ / −)
let bflashCards = new Set();      // kortit jotka välähtävät (auto-fillin lisäämät)
let bOpen = -1;                   // kortti jonka optioeditori on auki (indeksi bdraft.unitsissa)
let bNotes = [];                  // builderin transition-ilmoitukset viimeisimmästä muutoksesta (pysyvä rivi)

function initBuilder() {
  const T = FT();
  if (!T) return;
  /* listat faktioittain: own listat ensin, sitten muut saman faktion listat */
  const opts = [];
  for (const f of Object.keys(T.OWN_LISTS).sort((a, b) => factionInfo(a).name.localeCompare(factionInfo(b).name))) {
    for (const nm of T.listsOf(f)) opts.push({ value: nm, label: (nm === T.OWN_LISTS[f] ? '★ ' : '') + nm });
  }
  $('bList').innerHTML = opts.map(o => '<option value="' + esc(o.value) + '">' + esc(o.label) + '</option>').join('');
  $('bLimit').innerHTML = AUTO_POINTS.map(p => '<option value="' + p + '">' + p + ' pts</option>').join('') + '<option value="custom">custom…</option>';
  $('bList').onchange = () => { bdraft.list = $('bList').value; bdraft.units = []; bdraft.name = null; brows = null; bOpen = -1; bNotes = []; renderBuilder(true); };
  $('bLimit').onchange = () => {
    const v = $('bLimit').value;
    $('bLimitCustom').classList.toggle('hidden', v !== 'custom');
    if (v !== 'custom') bdraft.limit = Number(v);
    else { $('bLimitCustom').value = bdraft.limit; $('bLimitCustom').focus(); }
    renderBuilder(false);
  };
  $('bLimitCustom').oninput = () => { const v = Math.max(100, Math.floor(Number($('bLimitCustom').value) || 100)); bdraft.limit = v; renderBuilder(false); };
  $('bClose').onclick = () => $('builder').classList.add('hidden');
  $('bUse').onclick = () => useDraft(false);
  $('bUseStart').onclick = () => useDraft(true);
  $('bClear').onclick = () => { bdraft.units = []; bdraft.name = null; bOpen = -1; bNotes = []; renderBuilder(false); };
  $('bFill').onclick = () => {
    const btn = $('bFill'); btn.disabled = true; btn.textContent = '… filling';
    setTimeout(() => {
      try {
        const seed = Math.floor(Math.random() * 999999) + 1;
        const before = bdraft.units;
        const u = T.autoFill(bdraft.list, bdraft.limit, bdraft.units, seed, {});
        if (!u) setStatus('Auto-fill could not find a legal completion from these rows (try a higher limit, fewer rows or the mandatory commander).', 'bad');
        else {
          /* lisätyt kortit välähtävät oikealla: kaikki, jotka eivät olleet luonnoksessa ennen täyttöä
             (gen_fleet kloonaa pidetyt rivit, joten vertailu sisällön eikä viitteen mukaan) */
          const had = before.map(it => JSON.stringify(it));
          bflashCards = new Set(u.map((it, i) => i).filter(i => { const k = JSON.stringify(u[i]); const j = had.indexOf(k); if (j < 0) return true; had.splice(j, 1); return false; }));
          bdraft.units = u; bOpen = -1; bNotes = []; renderBuilder(false);
        }
      } catch (e) { setStatus('Auto-fill failed: ' + e.message, 'bad'); }
      btn.disabled = false; btn.textContent = '✨ Auto-fill remaining';
    }, 0);
  };
  $('bRoster').innerHTML = '<option value="">Load roster as base…</option>' + Object.keys(ROSTERS).filter(id => T.OWN_LISTS[ROSTERS[id].faction])
    .map(id => '<option value="' + esc(id) + '">' + esc(ROSTERS[id].name + ' · ' + ROSTERS[id].points + ' pts') + '</option>').join('');
  $('bRoster').onchange = () => {
    const id = $('bRoster').value; $('bRoster').value = '';
    if (!id) return;
    try {
      const d = T.rosterToDraft(id);
      bdraft.list = d.list; bdraft.units = d.units; bdraft.name = d.name; brows = null; bOpen = -1; bNotes = [];
      if (AUTO_POINTS.includes(d.limit)) { bdraft.limit = d.limit; }
      renderBuilder(true);
      if (d.lost.length) setStatus(statusText() + '\nRows not found in the list: ' + d.lost.join(', '), 'bad');
    } catch (e) { setStatus('Could not load the roster: ' + e.message, 'bad'); }
  };
  $('bSave').onclick = () => {
    const name = ($('bPresetName').value || '').trim() || (bdraft.list + ' ' + draftPoints() + ' pts');
    const list = loadPresets().filter(p => p.name !== name);
    list.unshift({ name, list: bdraft.list, limit: bdraft.limit, units: bdraft.units, saved: new Date().toISOString().slice(0, 10) });
    try { localStorage.setItem(LS_PRESETS, JSON.stringify(list.slice(0, 40))); } catch (e) {}
    bdraft.name = name; $('bPresetName').value = '';
    fillPresetSelect(); renderBuilder(false);
    setStatus(statusText() + '\nSaved preset "' + name + '".', null);
  };
  $('bPreset').onchange = () => {
    const name = $('bPreset').value;
    const p = loadPresets().find(x => x.name === name);
    if (!p) return;
    bdraft.list = p.list; bdraft.limit = p.limit; bdraft.units = p.units.map(u => JSON.parse(JSON.stringify(u))); bdraft.name = p.name; brows = null; bOpen = -1; bNotes = [];
    renderBuilder(true);
  };
  $('bPresetDel').onclick = () => {
    const name = $('bPreset').value; if (!name) return;
    try { localStorage.setItem(LS_PRESETS, JSON.stringify(loadPresets().filter(p => p.name !== name))); } catch (e) {}
    fillPresetSelect();
    setStatus(statusText() + '\nDeleted preset "' + name + '".', null);
  };
  $('bExport').onclick = () => {
    if (!bdraft.units.length) { setStatus('Nothing to export yet.', 'bad'); return; }
    const doc = T.docFromIntents(bdraft.list, bdraft.limit, bdraft.units);
    const text = JSON.stringify(doc, null, 1);
    const fname = bdraft.list + ' ' + draftPoints() + ' pts.json';
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    let msg = 'Downloaded "' + fname + '". In the Registry: Saved fleets → Import.';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => setStatus(statusText() + '\n' + msg + ' The JSON is also on the clipboard.', null),
        () => setStatus(statusText() + '\n' + msg, null));
    } else setStatus(statusText() + '\n' + msg, null);
  };
  $('bImport').onclick = () => openImport(bdraft.side, 'builder');
  $('bRows').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-dir]');
    if (!b) return;
    const row = rowById(b.dataset.row);
    if (!row) return;
    const r = T.stepRow(bdraft.list, bdraft.units, row, Number(b.dataset.dir));
    if (!r.act) return;
    const openIt = bOpen >= 0 ? bdraft.units[bOpen] : null;
    bdraft.units = r.units; bflashKey = b.dataset.row; bOpen = openIt ? bdraft.units.indexOf(openIt) : -1;
    renderBuilder(false);
  });
  /* optioeditori: valintaruudut, määrät ja runko muutetaan builderin transitiolla */
  $('bUnits').addEventListener('change', (e) => {
    const el = e.target;
    const i = Number(el.dataset.card);
    const it = bdraft.units[i];
    if (!it) return;
    let action = null;
    if (el.dataset.oid) action = { type: 'option', id: el.dataset.oid, state: el.checked ? 'take' : 'opt' };
    else if (el.dataset.uid) action = { type: 'upgrade', id: el.dataset.uid, state: el.checked ? 'take' : 'opt' };
    else if (el.dataset.qid) action = { type: 'quantity', id: el.dataset.qid, qty: Number(el.value) || 1 };
    else if (el.dataset.hull != null) action = { type: 'hull', ref: el.value };
    if (!action) return;
    try {
      const r = T.applyAction(bdraft.list, it, action);
      bdraft.units = bdraft.units.map((u, k) => (k === i ? r.intent : u));
      bNotes = r.notices.map(n => n.message).concat(r.issues.map(x => x.message || x.code));
      bflashCards = new Set([i]);
    } catch (err) { bNotes = ['Could not apply: ' + err.message]; }
    renderBuilder(false);
  });
  $('bUnits').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-card]');
    if (!b) return;
    const i = Number(b.dataset.card);
    const it = bdraft.units[i]; if (!it) return;
    const act = b.dataset.act;
    if (act === 'opts') { bOpen = bOpen === i ? -1 : i; bNotes = []; renderBuilder(false); return; }
    if (act === 'x') { bdraft.units = bdraft.units.filter((_, k) => k !== i); if (bOpen === i) bOpen = -1; else if (bOpen > i) bOpen--; }
    else {
      const row = rowOfIntent(it);
      const min = row && row.buy.min ? Math.max(1, row.buy.min) : 1, max = row && row.buy.max != null ? row.buy.max : Infinity;
      const n = (it.hulls || 1) + (act === '+' ? 1 : -1);
      if (n < min || n > max) return;
      const c = JSON.parse(JSON.stringify(it)); c.hulls = n;
      bdraft.units = bdraft.units.map((u, k) => (k === i ? c : u));
    }
    renderBuilder(false);
  });
  fillPresetSelect();
}
function loadPresets() { try { return JSON.parse(localStorage.getItem(LS_PRESETS) || '[]') || []; } catch (e) { return []; } }
function fillPresetSelect() {
  $('bPreset').innerHTML = '<option value="">Load preset…</option>' + loadPresets().map(p => '<option value="' + esc(p.name) + '">' + esc(p.name + ' · ' + p.list + ' · ' + p.limit + ' pts') + '</option>').join('');
}
function rowsNow() { if (!brows || brows.list !== bdraft.list) brows = FT().builderRows(bdraft.list); return brows; }
function rowById(id) { for (const s of rowsNow().sections) for (const r of s.rows) if (r.si + ':' + r.ei === id) return r; return null; }
function rowOfIntent(it) { for (const s of rowsNow().sections) for (const r of s.rows) if (s.title === it.entry.section && r.label === it.entry.label) return r; return null; }
function draftPoints() { try { return FT().draftVerdict(bdraft.list, bdraft.limit, bdraft.units).points; } catch (e) { return 0; } }
let bstatusCache = '';
function statusText() { return bstatusCache; }
function setStatus(text, cls) {
  const el = $('bStatus');
  el.className = 'bstatus' + (cls ? ' ' + cls : '');
  el.textContent = text;
}

function openBuilder(side) {
  const T = FT(); if (!T) return;
  bdraft.side = side;
  const cur = customSides[side];
  if (cur && cur.gen && cur.gen.kind === 'build') {
    bdraft.list = cur.gen.list; bdraft.limit = cur.gen.limit; bdraft.units = cur.gen.units.map(u => JSON.parse(JSON.stringify(u))); bdraft.name = cur.gen.name || null;
  } else {
    let faction = 'admech';
    try { faction = sideFor(draft.fleet[side], side).faction; } catch (e) {}
    bdraft.list = T.OWN_LISTS[faction] || Object.values(T.OWN_LISTS)[0];
    bdraft.units = []; bdraft.name = null;
    bdraft.limit = Number((draft.autoPts || {})[side]) || 1200;
  }
  brows = null; bOpen = -1; bNotes = [];
  $('bSide').textContent = side;
  $('bList').value = bdraft.list;
  $('bLimit').value = AUTO_POINTS.includes(bdraft.limit) ? String(bdraft.limit) : 'custom';
  $('bLimitCustom').classList.toggle('hidden', AUTO_POINTS.includes(bdraft.limit));
  $('bLimitCustom').value = bdraft.limit;
  $('builder').classList.remove('hidden');
  renderBuilder(true);
}
function renderBuilder(full) {
  const T = FT();
  const R = rowsNow();
  const L = T.FL.list(bdraft.list);
  const catEl = $('bRows');
  const keep = catEl.scrollTop;
  /* laskurit riveittäin: aluksia yhteensä ja kortteja */
  const counts = new Map();
  for (const it of bdraft.units) {
    const k = it.entry.section + '\u0001' + it.entry.label;
    const c = counts.get(k) || { ships: 0, cards: 0 };
    c.ships += it.hulls || 1; c.cards++; counts.set(k, c);
  }
  let h = '';
  for (const s of R.sections) {
    h += '<div class="bsec">' + esc(s.title) + (s.kind === 'cmd' ? ' · commander' : '') + '</div>';
    for (const r of s.rows) {
      const id = r.si + ':' + r.ei;
      const c = counts.get(s.title + '\u0001' + r.label) || { ships: 0, cards: 0 };
      const sq = r.buy.kind === 'squadron' || r.buy.kind === 'group';
      h += '<div class="brow' + (bflashKey === id ? ' flash' : '') + (c.ships ? ' has' : '') + '" data-row="' + id + '"><span class="bname">' + esc(r.label) +
        '<small>' + esc(r.type || '') + (r.page ? ' · p. ' + r.page : '') + (sq ? ' · squadron ' + r.buy.min + '–' + r.buy.max : '') + '</small></span>' +
        '<span class="bpts">' + (r.basePoints != null ? r.basePoints + ' pts' : '') + (sq && r.basePoints != null && r.buy.min > 1 ? ' /' + r.buy.min : '') + '</span>' +
        '<span class="bctl"><button data-dir="-1" data-row="' + id + '" title="remove one ship">−</button>' +
        '<b class="bcount' + (c.ships ? '' : ' zero') + '">' + c.ships + (sq && c.cards > 1 ? '<small>/' + c.cards + '</small>' : '') + '</b>' +
        '<button data-dir="1" data-row="' + id + '" title="add one ship">+</button></span></div>';
    }
  }
  catEl.innerHTML = h;
  catEl.scrollTop = keep;
  bflashKey = null;
  /* oikea sarake: palkki, laillisuusrivi, kortit */
  let dv;
  try { dv = T.draftVerdict(bdraft.list, bdraft.limit, bdraft.units); }
  catch (e) { dv = { ok: false, points: 0, over: false, explain: e.message, perUnit: [] }; }
  const pct = Math.min(100, 100 * dv.points / Math.max(1, bdraft.limit));
  $('bBarFill').style.width = pct.toFixed(1) + '%';
  $('bBarFill').classList.toggle('over', dv.over);
  $('bBarText').textContent = dv.points + ' / ' + bdraft.limit + ' pts' + (bdraft.name ? ' · ' + bdraft.name : '');
  if (!bdraft.units.length) { bstatusCache = 'Pick ships with + on the left (' + L.nm + ').'; setStatus(bstatusCache, null); }
  else if (dv.ok) { bstatusCache = 'Legal · ' + dv.points + ' / ' + bdraft.limit + ' pts · ' + bdraft.units.reduce((n, u) => n + (u.ref != null ? (u.hulls || 1) : 0), 0) + ' ships'; setStatus(bstatusCache, 'good'); }
  else { bstatusCache = 'NOT legal (' + dv.points + ' / ' + bdraft.limit + ' pts):\n' + dv.explain; setStatus(bstatusCache, 'bad'); }
  let u = '';
  if (bOpen >= bdraft.units.length) bOpen = -1;
  bdraft.units.forEach((it, i) => {
    const row = rowOfIntent(it);
    const sq = row && (row.buy.kind === 'squadron' || row.buy.kind === 'group');
    let det = null;
    try { det = T.unitDetails(bdraft.list, it); } catch (e) { det = null; }
    const nOpt = det ? det.taken.options + det.taken.upgrades : 0;
    const editable = det && (det.options.length || det.upgrades.length || det.hulls.length);
    const summary = !det ? 'options: ?' : (nOpt ? nOpt + ' option' + (nOpt > 1 ? 's' : '') + ' taken' : 'default options') +
      (det.gaps.some(g => !g.soft) ? ' · ⚠ not all simulated' : '');
    u += '<div class="bcard' + (bflashCards.has(i) ? ' flash' : '') + (bOpen === i ? ' open' : '') + '"><span>' + esc(it.entry.label) + (it.hulls > 1 ? ' ×' + it.hulls : '') +
      '<small>' + esc(it.entry.section) + (it.ref == null ? ' · commander' : '') + ' · ' + esc(summary) + '</small></span>' +
      '<span class="bpts">' + (dv.perUnit[i] != null ? dv.perUnit[i] + ' pts' : '') + '</span><span class="bctl">' +
      (editable ? '<button data-card="' + i + '" data-act="opts" class="optbtn' + (bOpen === i ? ' on' : '') + '" title="options and upgrades">⚙</button>' : '') +
      (sq ? '<button data-card="' + i + '" data-act="-">−</button><button data-card="' + i + '" data-act="+">+</button>' : '') +
      '<button data-card="' + i + '" data-act="x" class="x" title="remove">✕</button></span></div>';
    if (bOpen === i && det) u += optionsEditor(i, det);
  });
  const keepU = $('bUnits').scrollTop;
  $('bUnits').innerHTML = u || '<div class="bcard"><span class="fleetnote">No ships yet.</span></div>';
  $('bUnits').scrollTop = keepU;                 // ei hyppyä uudelleenpiirrossa
  bflashCards = new Set();
  $('bUse').disabled = !bdraft.units.length; $('bUseStart').disabled = !bdraft.units.length;
  if (full) $('bList').value = bdraft.list;
}
/* Kortin alle aukeava optioeditori (kasvaa napautetun kortin alle, ei modaalia). */
const SIM_TAG = { rules: '', partial: '<span class="simtag part" title="Partly simulated; the missing part is listed as an approximation">partly simulated</span>',
  price: '<span class="simtag price" title="Points only: the engine does not model this effect">points only</span>' };
function optionsEditor(i, det) {
  const short = (t) => { const s = String(t || ''); return s.length > 110 ? s.slice(0, 107) + '…' : s; };
  let h = '<div class="bopts">';
  /* ilmoitusrivillä on aina varattu paikka, jottei napautettu valintaruutu siirry sen alta */
  h += '<div class="bnote slot' + (bNotes.length ? '' : ' empty') + '">' + (bNotes.length ? bNotes.map(esc).join('<br>') : 'Changes the Registry makes for you (group swaps, conflicts) appear here.') + '</div>';
  if (det.hulls.length) {
    h += '<label class="bohull">Hull <select data-card="' + i + '" data-hull="1">' + det.hulls.map(x =>
      '<option value="' + esc(x.ref) + '"' + (String(x.ref) === String(det.hull) ? ' selected' : '') + '>' + esc(x.name + ' · ' + x.points + ' pts') + '</option>').join('') + '</select></label>';
  }
  if (det.options.length) {
    h += '<div class="bohead">Ship options</div>';
    let lastGroup = null;
    for (const o of det.options) {
      if (o.group && o.group !== lastGroup) h += '<div class="bogroup">' + esc(o.group.replace(/_/g, ' ')) + (o.groupMax > 1 ? ' · up to ' + o.groupMax : ' · pick one') + '</div>';
      lastGroup = o.group;
      const on = o.state === 'take';
      h += '<label class="boline' + (o.forbidden ? ' dis' : '') + '" title="' + esc(o.text) + '"><input type="checkbox" data-card="' + i + '" data-oid="' + esc(o.id) + '"' +
        (on ? ' checked' : '') + (o.forbidden ? ' disabled' : '') + '><span>' + esc(short(o.text)) + SIM_TAG[o.sim] + '</span><b>' + (o.cost ? '+' + o.cost : '0') + '</b>' +
        (o.max > 1 ? '<input type="number" min="1" max="' + o.max + '" value="' + (o.qty || 1) + '" data-card="' + i + '" data-qid="' + esc(o.id) + '" title="quantity">' : '') + '</label>';
    }
  }
  const own = det.upgrades.filter(x => x.owner === 'own'), other = det.upgrades.filter(x => x.owner !== 'own');
  const upLines = (list) => list.map(x => {
    const on = x.state === 'take', lock = x.required || x.included;
    return '<label class="boline' + (lock ? ' dis' : '') + '" title="' + esc(x.description || x.note || x.label) + '"><input type="checkbox" data-card="' + i + '" data-uid="' + esc(x.id) + '"' +
      (on ? ' checked' : '') + (lock ? ' disabled' : '') + '><span>' + esc(x.label) + (x.group ? ' <small>(' + esc(x.group) + ')</small>' : '') +
      (x.fleetWide ? ' <small>· fleet-wide</small>' : '') + SIM_TAG[x.sim] + '</span><b>' + (lock ? 'incl.' : (x.cost ? '+' + x.cost : '0')) + '</b></label>';
  }).join('');
  if (own.length) h += '<div class="bohead">' + (det.isCmd ? 'Commander upgrades' : 'Upgrades for this ship') + '</div>' + upLines(own);
  if (other.length) h += '<div class="bohead">Fleet upgrades this ship may take</div>' + upLines(other);
  const hard = det.gaps.filter(g => !g.soft);
  if (hard.length) h += '<div class="bnote warn">Not simulated: ' + hard.map(g => esc(g.weapon + ' (' + g.why + ')')).join('; ') + '</div>';
  h += '<div class="bofoot">Rules and prices: Gothic Fleet Registry (same validator). "points only" = the cost counts, the engine does not model the effect.</div>';
  return h + '</div>';
}
function useDraft(start) {
  const T = FT();
  if (!bdraft.units.length) return;
  let r;
  try { r = T.buildDraft({ list: bdraft.list, limit: bdraft.limit, units: bdraft.units, name: bdraft.name }); }
  catch (e) { setStatus('Could not build the fleet: ' + e.message, 'bad'); return; }
  setCustomSide(bdraft.side, r.side);
  $('builder').classList.add('hidden');
  if (start) $('suStart').click();
}
function refreshSetupNote() {
  const sides = {};
  for (const side of ['A', 'B']) {
    try {
      const s = sides[side] = sideFor(draft.fleet[side], side);
      const pts = s.ships.reduce((n, k) => n + (PROFILES[k] ? PROFILES[k].points : 0), 0);
      $('suPts' + side).textContent = s.ships.length + ' ships · ' + pts + ' pts' +
        (s.squads && s.squads.length ? ' · ' + s.squads.length + ' squadrons' : '') + (s.rerolls ? ' · ' + s.rerolls + ' re-rolls' : '') +
        ' · ' + CTRL_NAME[draft.controllers[side]] +
        (s.ships.length ? ': ' + summarizeShips(s.ships) : '');
    } catch (e) { $('suPts' + side).textContent = e.message; }
  }
  const big = ['A', 'B'].some(side => sides[side] && sides[side].ships.length > 8);
  $('suNote').textContent = (draft.scenarioType === 'cruiserclash' && big
    ? 'Note: 1,200 pt rosters are cramped on the 90 × 60 cm Cruiser Clash table — Fleet Engagement is the scenario meant for them. '
    : '') + (draft.controllers.A !== 'human' && draft.controllers.B !== 'human'
    ? 'Without a human player the game runs from start to finish as a replay to watch (bot vs neural network etc.).'
    : hotSeatDraft() ? 'Hot seat: both sides decide on the same screen in turn.' : '');
  let resume = null;
  try { resume = JSON.parse(localStorage.getItem(LS_SAVE) || 'null'); } catch (e) {}
  const btn = $('suResume');
  if (resume && resume.log) { btn.classList.remove('hidden'); btn.textContent = '▶ Resume previous game (' + resume.log.length + ' decisions, seed ' + resume.seed + ')'; }
  else btn.classList.add('hidden');
}
function hotSeatDraft() { return draft.controllers.A === 'human' && draft.controllers.B === 'human'; }
/** "Dictator, Gothic ×2, Cobra ×3" */
function summarizeShips(keys) {
  const counts = new Map();
  for (const k of keys) { const nm = PROFILES[k] ? PROFILES[k].name : k; counts.set(nm, (counts.get(nm) || 0) + 1); }
  return [...counts].map(([nm, n]) => nm + (n > 1 ? ' ×' + n : '')).join(', ');
}

/* ============================================================ pelin kulku */
function startGame(setup, log) {
  let p;
  try { ensureSides(setup); p = new P.Peli(setup, log || [], { headless: false, autoDecider: uiAutoDecider }); }
  catch (e) { alert('Could not start the game: ' + e.message); return; }
  installGame(p);
}
function installGame(p) {
  stopSpec();
  if (peli) peli.uninstall();
  peli = p;
  peli.autoDecider = uiAutoDecider;
  history = []; phaseAuto = null;
  $('setup').classList.add('hidden');
  $('end').classList.add('hidden');
  renderer.selected = null; renderer.stars = null;
  if (renderer.fitView) renderer.fitView();
  hover = null; filterOrder = 'all'; logMark = 0; logIndex = 0; autoLog = [];
  snapAtChoose = null; changedIdx = new Set(); diffLine = '';
  peli.reset();
  if (!peli.log.length) peli.animateFrom = 0;         // uusi peli: pystytys animoidaan
  advance(false);
  autosave();
}
function animMode() { const el = $('animMode'); return el ? el.value : 'normal'; }
function advance(instant) {
  playing = false;
  if (!instant && animMode() !== 'instant' && peli.animateFrom != null && peli.state === 'running') {
    peli.runUntil(peli.animateFrom);
    resetPhaseWatch(watchKeyAfterChoice); watchKeyAfterChoice = null;   // vaihe kerrallaan: vain uusi osa pysäyttää
    snapDisplay();
    if (peli.state === 'running') { playing = true; acc = 0; syncUI(true); return; }
  } else if (peli.state === 'running') {
    /* Vaihe kerrallaan vain uudelle osalle: toisto tunnettuun kohtaan (undo, lataus) ajetaan suoraan. */
    if (view.phaseStep && !instant && peli.animateFrom != null) { peli.runUntil(peli.animateFrom); resetPhaseWatch(watchKeyAfterChoice); watchKeyAfterChoice = null; runToPhaseEnd(); }
    else { peli.runAll(); resetPhaseWatch(); watchKeyAfterChoice = null; }
  }
  snapDisplay();
  onStop();
}
function onStop() { playing = false; syncUI(true); }
function skipAnimation() {
  if (!peli || peli.state !== 'running') return;
  playing = false; phasePause = null;
  peli.runAll();
  resetPhaseWatch();
  snapDisplay();
  onStop();
}
/* ------------------------------------------------ vaihe kerrallaan (kierros 4) */
/* Toisto pysähtyy beatiin, jossa päätös kysyttiin, eli ENNEN askelta, jonka aikana vaihe on jo voinut
   vaihtua (esim. ampumavaihe alkaa ja heti kysytään kohde). Siksi valinnan jälkeen vahdin avaimeksi
   asetetaan päätöksen hetken vaihe (watchKeyAfterChoice), ei toistetun pelin sen hetken avainta. */
let watchKeyAfterChoice = null;
function resetPhaseWatch(key) {
  if (!peli || !peli.game) return;
  phaseWatch = { key: key || peli.phaseKey(), line0: peli.game.logLines.length, game: peli.game };
}
/** Kutsutaan jokaisen askeleen jälkeen: true = vaihe vaihtui ja "phase by phase" pysäyttää.
    Tyhjiä vaiheita (vain vuoro-otsikko) ei pysäytetä. */
function checkPhaseBoundary() {
  const g = peli.game;
  if (!g) return false;
  const key = peli.phaseKey();
  if (phaseWatch.game !== g || phaseWatch.key === null) { phaseWatch = { key, line0: g.logLines.length, game: g }; return false; }
  if (key === phaseWatch.key) return false;
  const old = phaseWatch;
  phaseWatch = { key, line0: g.logLines.length, game: g };
  if (!view.phaseStep || peli.state !== 'running') return false;
  const lines = g.logLines;
  let content = 0;
  /* pelkät vuoro-otsikot ja himmeät rutiinirivit (blast markerien poisto ym.) eivät pysäytä */
  for (let i = old.line0; i < lines.length; i++) if (lines[i] && lines[i].cls !== 'turnhead' && lines[i].cls !== 'dim') content++;
  if (!content) return false;
  phasePause = { key: old.key, line0: old.line0, line1: lines.length };
  return true;
}
/** Instant-tila + vaihe kerrallaan: aja seuraavaan vaiherajaan tai päätökseen. */
function runToPhaseEnd() {
  let guard = 0;
  if (phaseWatch.game !== peli.game) resetPhaseWatch();
  while (peli.state === 'running' && guard++ < 400000) {
    peli.step();
    if (peli.state !== 'running') break;
    if (checkPhaseBoundary()) break;
  }
}
function continuePhase() {
  if (!peli || peli.state !== 'running') return;
  phasePause = null;
  if (animMode() === 'instant') { runToPhaseEnd(); snapDisplay(); onStop(); }
  else { playing = true; acc = 0; syncUI(true); }
}
function snapDisplay() {
  const g = peli.game;
  for (const s of g.ships) { s.px = s.x; s.py = s.y; s.pheading = s.heading; }
  for (const o of g.ord) { o.px = o.x; o.py = o.y; }
  g.fx.length = 0;
}

/* ---------------------------------------------------- automaatiot (koukussa) */
/** Pelin autoDecider: vastaa ilman kysymystä, jos automaatio kattaa pyynnön. Kutsutaan vain uusille
    päätöksille (lokista toistetut eivät kysy), joten valinnat kirjautuvat lokiin ja toistuvat. */
function uiAutoDecider(req, g, pl) {
  const a = uiAutoDecider0(req, g, pl);
  if (a) a.desc = describeChoice(req, a.value) + ' [auto: ' + a.rule + ']';
  return a;
}
function uiAutoDecider0(req, g, pl) {
  const sug = () => P.suggestion(req);
  if (phaseAuto && req.side === phaseAuto.side && pl.phaseKey() === phaseAuto.key) return { value: sug(), rule: 'phase' };
  if (req.type === 'target' && auto.sameTarget && pl.lastTarget && pl.lastTarget.key === pl.phaseKey() && pl.lastTarget.ship === req.shipIndex) {
    const i = req.cands.findIndex(c => g.ships.indexOf(c) === pl.lastTarget.target);
    if (i >= 0) return { value: i, rule: 'same target' };
  }
  if (auto[req.type]) return { value: sug(), rule: 'type' };
  if (req.type === 'brace' && auto.braceLow && req.expected < 1) return { value: sug(), rule: 'brace < 1' };
  if (req.type === 'move' && auto.forced && req.forced) return { value: sug(), rule: 'follower' };
  return null;
}

/* ------------------------------------------- spekulatiivinen esilaskenta */
/* Kun päätös näytetään, AI:n ehdotuksen jatko lasketaan taustalla pienissä paloissa
   (setTimeout, ≤ 10 ms kerrallaan, ei jäädytä UI:ta). Animaatiotilassa toisto ajetaan
   päätöskohtaan asti (animaatio jatkuu siitä), instant-tilassa seuraavaan kysymykseen asti.
   Jos pelaaja valitsee ehdotuksen, valmis Peli otetaan käyttöön → ei toistoa. */
let specEnabled = true;           // mittausta varten (BFGPelaaUI.setSpec)
function startSpec() {
  if (!specEnabled || !peli || peli.state !== 'input' || (spec && spec.base === peli)) return;
  stopSpec();
  const base = peli, value = P.suggestion(base.pending);
  let sp;
  try { sp = base.withChoice(value, { desc: describeChoice(base.pending, value) }); } catch (e) { return; }
  sp.autoDecider = uiAutoDecider;
  const stopAt = (animMode() === 'instant' && !view.phaseStep) ? Infinity : base.resumeBeat;
  const my = spec = { base, value, peli: sp, stopAt, timer: null, ready: false };
  const tick = () => {
    if (spec !== my) return;
    const t0 = performance.now();
    try {
      if (sp.state === 'idle') sp.reset();
      while (sp.state === 'running' && sp.beat < stopAt && performance.now() - t0 < 10) sp.step();
    } catch (e) { stopSpec(); return; }
    if (sp.state !== 'running' || sp.beat >= stopAt) { my.ready = true; my.timer = null; return; }
    my.timer = setTimeout(tick, 0);
  };
  my.timer = setTimeout(tick, 40);
}
function stopSpec() { if (spec && spec.timer) clearTimeout(spec.timer); spec = null; }
/** Mittausta varten: ajaa odottavan esilaskennan loppuun heti (vastaa pelaajan miettimisaikaa). */
function runSpecNow() {
  startSpec();
  if (!spec) return false;
  if (spec.timer) { clearTimeout(spec.timer); spec.timer = null; }
  const sp = spec.peli;
  if (sp.state === 'idle') sp.reset();
  while (sp.state === 'running' && sp.beat < spec.stopAt) sp.step();
  spec.ready = true;
  return true;
}
const sameValue = (a, b) => a === b;

/** value = valinta. opts.auto = AI päätti puolestani (asetus muuttui kesken kysymyksen),
    opts.rule = sääntö, opts.noSpec = älä käytä esilaskentaa (esim. AI finishes this phase). */
function choose(value, opts) {
  if (!peli || peli.state !== 'input') return;
  if (reloadArm && !(opts && opts.auto) && peli.pending.type === 'move' && peli.pending.reload && Number.isInteger(value) &&
      peli.pending.plans[value] && !peli.pending.plans[value].m.order) value = 'reload:' + value;
  if (!(opts && opts.auto)) reloadArm = false;
  hidePickMenu();
  const old = peli, req = old.pending, isAuto = !!(opts && opts.auto);
  movePreview = null;
  latT0 = isAuto ? latT0 : performance.now();
  let next;
  try {
    if (!isAuto) { logMark = old.game.logLines.length; autoLog = []; takeSnap(req.side); diffLine = ''; changedIdx = new Set(); }
    if (!isAuto && !(opts && opts.noSpec) && spec && spec.base === old && sameValue(spec.value, value)) {
      next = spec.peli; spec = null;               // valmiiksi laskettu (tai osittain laskettu) jatko
      if (next.state === 'idle') next.reset(); else next.install();
    } else {
      stopSpec();
      next = old.withChoice(value, isAuto ? { auto: true, desc: describeChoice(req, value) + ' [auto: ' + ((opts && opts.rule) || 'auto') + ']' }
        : { desc: describeChoice(req, value) });
      next.autoDecider = uiAutoDecider;
      next.reset();
    }
  } catch (e) { alert(e.message); return; }
  if (isAuto) next.autoSince = old.autoSince.concat([{ req, value, rule: (opts && opts.rule) || 'auto' }]);
  else { history.push(old); if (history.length > 4) history.shift(); }
  watchKeyAfterChoice = old.phaseKey();
  peli = next;
  hover = null; filterOrder = 'all'; phasePause = null;
  autosave();
  advance(false);
}
/** "AI finishes this phase" (A): oman puolen loput päätökset tästä vaiheesta AI:n ehdotuksella. */
function finishPhase() {
  if (!peli || peli.state !== 'input') return;
  const req = peli.pending;
  phaseAuto = { side: req.side, key: peli.phaseKey() };
  choose(P.suggestion(req), { noSpec: true });
}
/* B4: tilannekuva oman päätöksen hetkellä → seuraavassa päätöksessä yhteenveto siitä mitä tapahtui.
   Avaimena aluksen indeksi g.ships-taulukossa (UID vaihtuu jokaisessa toistossa). */
function takeSnap(side) {
  const g = peli.game;
  snapAtChoose = { side, turn: g.turn, hits: g.ships.map(s => s.hits), alive: g.ships.map(s => s.alive), crippled: g.ships.map(s => !!s.crippled),
    dealt: { A: g.damageDealt.A, B: g.damageDealt.B }, kills: { A: g.killCount.A, B: g.killCount.B }, ord: g.ord.length };
}
function computeDiff(side) {
  changedIdx = new Set(); diffLine = '';
  const s0 = snapAtChoose, g = peli.game;
  if (!s0 || s0.side !== side || g.ships.length !== s0.hits.length) return;
  const other = side === 'A' ? 'B' : 'A';
  const parts = [];
  const dealt = g.damageDealt[side] - s0.dealt[side], taken = g.damageDealt[other] - s0.dealt[other];
  const mine = [], theirs = [];
  g.ships.forEach((s, i) => {
    const lost = s0.hits[i] - s.hits;
    const died = s0.alive[i] && !s.alive, crip = !s0.crippled[i] && s.crippled;
    if (lost > 0 || died || crip) changedIdx.add(i);
    const txt = s.short + (died ? ' destroyed' : crip ? ' crippled' : lost > 0 ? ' −' + lost : '');
    if (lost > 0 || died || crip) (s.fleet === side ? mine : theirs).push(txt);
  });
  if (dealt > 0 || theirs.length) parts.push('you dealt ' + dealt + (theirs.length ? ' (' + theirs.join(', ') + ')' : ''));
  if (taken > 0 || mine.length) parts.push('you took ' + taken + (mine.length ? ' (' + mine.join(', ') + ')' : ''));
  const ordDelta = g.ord.length - s0.ord;
  if (ordDelta > 0) parts.push('+' + ordDelta + ' ordnance markers');
  if (ordDelta < 0) parts.push(-ordDelta + ' ordnance markers gone');
  diffLine = parts.length ? 'Since your last decision: ' + parts.join(' · ') : 'Since your last decision: no damage either way.';
}
/** Lyhyt kuvaus automaattisesta päätöksestä paneelin tilariville. */
function describeChoice(req, value) {
  const s = req.ship.short;
  switch (req.type) {
    case 'move': {
      if (typeof value === 'string' && value.startsWith('reload:')) {
        const q = req.plans[Number(value.slice(7))];
        return 'move ' + s + ': Reload Ordnance + ' + P.describePlan(q.m, q.p, req.ship).text.replace('No order · ', '').replace(' · LEAVES THE TABLE', ' ⚠');
      }
      const pl = value === 'reload' ? req.reload : req.plans[value]; return 'move ' + s + ': ' + P.describePlan(pl.m, pl.p, req.ship).text.replace(' · LEAVES THE TABLE', ' ⚠'); }
    case 'target': return 'target ' + s + ' → ' + req.cands[value].short;
    case 'torpedo': return 'torpedoes ' + s + ' → ' + (value === 'hold' ? 'hold' : req.cands[value].short);
    case 'craft': return 'craft ' + s + ' → ' + req.cands[value].short;
    case 'brace': return 'brace ' + s + ': ' + (value ? 'yes' : 'no') + ' (expected ' + req.expected.toFixed(1) + ')';
    case 'board': return 'boarding ' + s + ': ' + (value ? 'yes' : 'no');
    case 'ram': return 'ramming ' + s + ': ' + (value ? 'yes' : 'no');
  }
  return req.type;
}
/** Välitön palaute kankaalla: rengas valitussa kohdassa 0,25 s. */
function flashAt(x, y) { flash = { x, y, until: performance.now() + 250 }; }
/** Undo palaa viimeiseen OMAAN päätökseen (sen jälkeiset automaattiset poistuvat). Jos sama
    kysymys on undo-historiassa, se otetaan käyttöön heti ilman toistoa. */
function undo() {
  if (!peli || !peli.log.length) return;
  const len = peli.humanUndoLength();
  if (len < 0) return;
  hidePickMenu();
  stopSpec();
  phaseAuto = null; movePreview = null;
  $('end').classList.add('hidden');
  const want = JSON.stringify(peli.log.slice(0, len));
  let h = -1;
  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i].state === 'input' && history[i].log.length === len && JSON.stringify(history[i].log) === want) { h = i; break; }
  }
  logMark = -1; hover = null; filterOrder = 'all'; autoLog = []; diffLine = ''; changedIdx = new Set(); snapAtChoose = null;
  if (h >= 0) {
    peli = history[h];
    history = history.slice(0, h);
    peli.install();
    snapDisplay();
    autosave();
    onStop();
    return;
  }
  history = [];
  peli.undoHuman();
  autosave();
  advance(true);
}
/** Palaa ennen lokin merkintää len (päätöshistorian ◀): se ja kaikki sen jälkeen perutaan. */
function rewindTo(len) {
  if (!peli || !(len >= 0) || len >= peli.log.length) return;
  hidePickMenu(); stopSpec();
  phaseAuto = null; movePreview = null; phasePause = null;
  $('end').classList.add('hidden');
  logMark = -1; hover = null; filterOrder = 'all'; autoLog = []; diffLine = ''; changedIdx = new Set(); snapAtChoose = null;
  history = [];
  peli.undo(peli.log.length - len);
  autosave();
  advance(true);
}
/** Omat päätökset uusimmasta vanhimpaan (8), jokaiselle ◀ = palaa siihen. */
function historyHtml() {
  if (!peli || !peli.log.length) return '';
  const g = peli.game;
  const items = [];
  let n = 0;
  for (let k = peli.log.length - 1; k >= 0; k--) {
    const e = peli.log[k];
    if (e.a) continue;
    n++;
    if (items.length >= 8) continue;
    const ship = g && g.ships[e.s];
    const txt = e.d || ((P.TYPE_NAME[e.t] || e.t) + ' · ' + (ship ? ship.short : '#' + e.s));
    items.push('<div class="hist" data-back="' + k + '" title="Go back to this decision: it and everything after it is undone"><span class="hb">◀</span><span class="ht">' + esc(txt) + '</span></div>');
  }
  if (!items.length) return '';
  return '<details class="history"' + (histOpen ? ' open' : '') + '><summary>Your decisions (' + n + ') — ◀ goes back to one</summary>' + items.join('') + '</details>';
}
const keyOfEv = (e) => e.turn + '/' + e.active + '/' + e.phase;
function shortW(e) { return String(e.wname || '').replace(/ weapons? battery/i, ' battery').replace(/ lance battery/i, ' lance'); }
function shotRow(g, e) {
  const T = TT();
  const sh = g.ships[e.shooter];
  const ctrl = e.side ? peli.controllers[e.side] : 'bot';
  const by = e.by === 'you' ? '<span class="by you" title="You picked this target">★ you</span>'
    : e.by === 'auto' ? '<span class="by auto" title="Picked automatically for you (Targets: per ship or AI)">⚙ auto</span>'
    : ctrl === 'human' && e.kind === 'nova' ? '<span class="by rule" title="The AI aims the Nova Cannon for you (not a player decision yet)">AI aim</span>'
    : ctrl === 'human' && e.kind === 'ordnance' ? '<span class="by rule" title="Ordnance attack: the torpedo or attack craft target was chosen when it was launched">ordn.</span>'
    : ctrl === 'human' && e.kind === 'gunord' ? '<span class="by rule" title="The weapon had no ship target and fired at enemy ordnance (AI)">AI</span>'
    : ctrl === 'human' ? '<span class="by rule" title="Only one legal target, or the rules decided (nearest target, squadron fire)">rule</span>'
    : '<span class="by ai">' + (ctrl === 'nn' ? 'NN' : 'bot') + '</span>';
  const who = sh ? sh.short + (e.shooters && e.shooters.length > 1 ? ' ×' + e.shooters.length : '') : (e.kind === 'ordnance' ? 'ordnance' : '?');
  return '<div class="shot s' + e.side + (shotFocus === e.id ? ' focus' : '') + (e.pending ? ' pend' : '') + '" data-shot="' + e.id + '" title="Click: highlight on the table">' + by +
    '<span class="sw"><b class="c' + e.side + '">' + esc(who) + '</b> ' + esc(shortW(e)) + ' → <b>' + esc(e.tname || '') + '</b></span>' +
    '<span class="sr' + (e.dmg > 0 ? ' hit' : '') + '">' + esc(T ? T.resultText(g, e) : '') + '</span></div>';
}
/** Laukausten yhteenveto vaiheelle: "4 shots · −5 damage · Terror Ship crippled". */
function shotsSummary(g, evs) {
  if (!evs.length) return '';
  const dmg = evs.reduce((n, e) => n + (e.dmg || 0), 0);
  const crip = [].concat(...evs.map(e => e.crippled || [])).map(i => g.ships[i] && g.ships[i].short);
  const dead = [].concat(...evs.map(e => e.destroyed || [])).map(i => g.ships[i] && g.ships[i].short);
  return evs.length + ' attack' + (evs.length > 1 ? 's' : '') + ' · ' + (dmg ? '−' + dmg + ' damage' : 'no damage') + (crip.length ? ' · crippled: ' + crip.join(', ') : '') + (dead.length ? ' · destroyed: ' + dead.join(', ') : '');
}
function phaseSummary(pp) {
  const g = peli.game;
  const lines = g.logLines.slice(pp.line0, pp.line1);
  const moves = lines.filter(l => /liikkui/.test(l.text)).length;
  const evs = (g._ev || []).filter(e => keyOfEv(e) === pp.key);
  let h = '<div class="note">';
  if (moves) h += moves + ' ship move' + (moves > 1 ? 's' : '') + ' (see the table and the battle log). ';
  if (evs.length) h += '<b>' + esc(shotsSummary(g, evs)) + '</b>';
  else if (!moves) h += lines.length + ' log line' + (lines.length === 1 ? '' : 's') + ' in this phase.';
  h += '</div>';
  if (evs.length) h += '<div class="shotlist">' + evs.map(e => shotRow(g, e)).join('') + '</div>';
  return h;
}
/** Laukauslista: tämän (tai edellisen) vuoron tapahtumat vaiheittain, uusin alimpana. */
function renderShots() {
  const el = $('shots');
  if (!el) return;
  const g = peli && peli.game;
  const T = TT();
  if (!g || !T || !g._ev || !g._ev.length) { el.innerHTML = '<h3><span>SHOTS</span><span class="who">who fired at whom</span></h3><div class="note">No attacks yet. Every shot, ordnance attack, ram and boarding is listed here with its result; ★ = you picked the target.</div>'; return; }
  let turn = g.turn;
  let evs = g._ev.filter(e => e.turn === turn);
  if (!evs.length) { turn = turn - 1; evs = g._ev.filter(e => e.turn === turn); }
  const list = el.querySelector('.shotlist');
  const near = !list || list.scrollTop + list.clientHeight >= list.scrollHeight - 30;
  const keep = list ? list.scrollTop : 0;
  let h = '<h3><span>SHOTS — TURN ' + turn + '</span><span class="who">★ you · ⚙ auto · bot/NN</span></h3><div class="shotlist">';
  let cur = null;
  for (const e of evs) {
    const k = keyOfEv(e);
    if (k !== cur) {
      cur = k;
      const grp = evs.filter(x => keyOfEv(x) === k);
      h += '<div class="grp c' + e.active + '">' + esc(sideName(e.active)) + ' · ' + esc(phaseEn(e.phase)) + ' <span>' + esc(shotsSummary(g, grp)) + '</span></div>';
    }
    h += shotRow(g, e);
  }
  el.innerHTML = h + '</div>';
  const l2 = el.querySelector('.shotlist');
  if (l2) l2.scrollTop = near ? l2.scrollHeight : keep;
  for (const r of el.querySelectorAll('.shot[data-shot]')) r.onclick = () => { const id = Number(r.dataset.shot); shotFocus = shotFocus === id ? null : id; renderShots(); };
}
function restartSameSeed() {
  if (!peli) return;
  stopSpec(); history = []; phaseAuto = null;
  $('end').classList.add('hidden');
  peli.restart();
  logMark = 0; hover = null; filterOrder = 'all'; autoLog = []; snapAtChoose = null; diffLine = ''; changedIdx = new Set();
  peli.animateFrom = 0;
  autosave();
  advance(false);
}
/* B6: katselu — sama peli alusta animoituna, päätökset tulevat lokista (ei kysymyksiä). */
function reviewGame() {
  if (!peli) return;
  stopSpec(); history = [];
  $('end').classList.add('hidden');
  peli.reset();
  peli.animateFrom = 0;
  logMark = -1; hover = null; snapAtChoose = null; diffLine = ''; changedIdx = new Set();
  advance(false);
}
/* B6: uusinta puolet vaihtaen (laivastot vaihtavat puolta, ohjaimet pysyvät, uusi siemen). */
function rematchSwapped() {
  if (!peli) return;
  const s = peli.setup;
  const setup = Object.assign({}, s, { seed: Math.floor(Math.random() * 999999) + 1,
    sides: { A: JSON.parse(JSON.stringify(s.sides.B)), B: JSON.parse(JSON.stringify(s.sides.A)) } });
  startGame(setup, []);
}
function autosave() {
  if (!peli) return;
  try {
    if (peli.hasHuman()) localStorage.setItem(LS_SAVE, JSON.stringify(peli.toJSON()));
  } catch (e) {}
}
function saveFile() {
  if (!peli) return;
  const data = JSON.stringify(peli.toJSON(), null, 1);
  const blob = new Blob([data], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const g = peli.game;
  const safe = (s) => String(s).replace(/[^\w\s-]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  a.download = 'bfg ' + safe(sideName('A')) + ' ' + g.fleetPoints.A + ' vs ' + safe(sideName('B')) + ' ' + g.fleetPoints.B +
    ' pts seed ' + peli.seed + ' d' + peli.log.length + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function loadFile(file) {
  if (!file) return;
  const rd = new FileReader();
  rd.onload = () => {
    try { loadSaved(JSON.parse(rd.result)); }
    catch (e) { alert('Could not load the file: ' + e.message); }
  };
  rd.readAsText(file);
}

/* ================================================================= loop */
function loop(ts) {
  const dt = Math.min(0.1, (ts - last) / 1000);
  last = ts;
  if (playing && peli) {
    acc += dt * speed * (animMode() === 'fast' ? 2.5 : 1);
    let n = 0, stopped = false;
    while (acc >= 1 && n < 400) {
      acc -= 1; n++;
      const r = peli.step();
      if (r !== 'beat') { stopped = true; break; }
      if (checkPhaseBoundary()) { stopped = true; break; }
    }
    if (stopped) { onStop(); }
    else if (n) syncLive();
  }
  if (peli && peli.game) { renderer.draw(peli.game, dt); drawOverlay(); }
  schedule(loop);
}
function schedule(fn) {
  if (document.hidden) setTimeout(() => fn(performance.now()), 40);
  else requestAnimationFrame(fn);
}

/* ============================================================== näkymät */
function syncUI(full) {
  if (!peli || !peli.game) return;
  renderHeader();
  renderStatus();
  renderFleets();
  if (full) renderLogFull(); else flushLog();
  renderDecision();
  renderShots();
  renderHint();
  if (peli.state === 'done') showEnd();
}
function syncLive() {
  renderStatus();
  flushLog();
  const t = performance.now();
  if (t - fleetsStamp > 250) { fleetsStamp = t; renderFleets(); }
  if (t - shotsStamp > 300) { shotsStamp = t; renderShots(); }
}

function renderHeader() {
  const g = peli.game;
  const lab = (side) => (peli.setup.sides[side].label || sideName(side)) + ' (' + CTRL_NAME[peli.controllers[side]] + ')';
  $('hdrTitle').textContent = g.battle.name.toUpperCase();
  $('hdrInfo').textContent = lab('A') + ' vs ' + lab('B') + ' · ' + terrainEn(g.terrainMode) + ' · ' +
    g.tableSize.w + ' × ' + g.tableSize.h + ' cm · seed ' + peli.seed + ' · decisions ' + peli.log.length;
  $('btnUndo').disabled = !peli.log.length;
}

function renderStatus() {
  const g = peli.game;
  $('whereTurn').textContent = g.turn >= 1 && g.turn <= g.maxTurns ? 'Turn ' + g.turn + (g.battle.turnLimitIsSafetyOnly ? '' : '/' + g.maxTurns) : (g.result ? 'Result' : 'Deployment');
  $('wherePhase').textContent = (g.activeFleet && !g.result ? sideName(g.activeFleet) + ' · ' : '') + phaseEn(g.phaseName);
  for (const side of ['A', 'B']) {
    $('name' + side).textContent = sideName(side).toUpperCase() + (peli.controllers[side] === 'human' ? ' · you' : peli.controllers[side] === 'nn' ? ' · neural net' : ' · bot');
    $('vp' + side).textContent = g.vp[side];
    $('sub' + side).textContent = g.damageDealt[side] + ' damage · ' + g.crippledCount[side] + ' crippled · ' + g.killCount[side] + ' destroyed';
    const el = $('sub' + side).parentElement;
    el.classList.toggle('turn', g.activeFleet === side && !g.result);
  }
}

function renderFleets() {
  const g = peli.game;
  const req = peli.state === 'input' ? peli.pending : null;
  let html = '';
  for (const fleet of ['A', 'B']) {
    const alive = g.ships.filter(s => s.fleet === fleet && s.alive).length;
    html += '<div class="sectitle"><span class="c' + fleet + '">' + esc(sideName(fleet).toUpperCase()) + ' — ' + g.fleetPoints[fleet] + ' pts</span><span>' + alive + ' active</span></div>';
    /* laivue yhdeksi kortiksi (HP per alus), jotta paneeli ei vaadi vieritystä */
    const done = new Set();
    for (const s of g.ships.filter(x => x.fleet === fleet)) {
      if (done.has(s)) continue;
      const mem = s.squad && s.squad.members && s.squad.members.length > 1 ? s.squad.members.filter(m => m.fleet === fleet) : null;
      if (mem && mem.length > 1) { mem.forEach(m => done.add(m)); html += squadCard(mem, req && mem.includes(req.ship)); }
      else { done.add(s); html += card(s, req && req.ship === s); }
    }
  }
  $('fleets').innerHTML = html;
  for (const el of $('fleets').querySelectorAll('.card')) {
    el.onclick = () => { renderer.selected = (renderer.selected === el.dataset.id) ? null : el.dataset.id; renderFleets(); };
  }
}
function card(s, active) {
  const p = s.profile;
  const dead = s.hulk || s.dead;
  let h = '<div class="card ' + s.fleet + (dead ? ' dead' : '') + (renderer.selected === s.id ? ' sel' : '') + (active ? ' act' : '') + '" data-id="' + s.id + '">';
  h += '<h4><span>' + clsChip(s) + esc(p.name) + '</span><small>' + Math.max(0, s.hits) + '/' + s.hitsMax + ' HP · ' + p.points + ' pts</small></h4>';
  h += '<div class="row">' + hpBar(s) + '<span>shields <b>' + s.shields() + '</b></span><span>Ld <b>' + s.ld() + '</b></span><span>speed <b>' + s.speed() + '</b></span>';
  if (dead) h += '<span class="tag crippled">' + (s.dead && !s.hulk ? (s.disengaged ? 'DISENGAGED' : 'LEFT THE TABLE') : 'HULK') + '</span>';
  else {
    if (s.crippled) h += '<span class="tag crippled">CRIPPLED</span>';
    if (s.orders) h += '<span class="tag order">' + ORDERS[s.orders].sym + ' ' + ORDERS[s.orders].name + '</span>';
    if (s.grappledWith) h += '<span class="tag crit">boarding</span>';
    if (!s.torpLoaded) h += '<span class="tag">torpedoes fired</span>';
    if (!s.bayLoaded) h += '<span class="tag">bays empty</span>';
    for (const c of s.crits) h += '<span class="tag crit">' + esc(c.name || c.fi) + '</span>';
  }
  return h + '</div></div>';
}

function squadCard(mem, active) {
  const lead = mem.find(m => m.alive) || mem[0];
  const p = lead.profile;
  const names = new Map();
  for (const m of mem) names.set(m.profile.name, (names.get(m.profile.name) || 0) + 1);
  const title = [...names].map(([n, k]) => n.replace(/ class.*$/i, '') + ' ×' + k).join(', ');
  const alive = mem.filter(m => m.alive).length, crip = mem.filter(m => m.alive && m.crippled).length;
  const allDead = alive === 0;
  const sel = mem.some(m => renderer.selected === m.id);
  let h = '<div class="card squad ' + lead.fleet + (allDead ? ' dead' : '') + (sel ? ' sel' : '') + (active ? ' act' : '') + '" data-id="' + lead.id + '">';
  h += '<h4><span>' + clsChip(lead) + esc(title) + '</span><small>' + alive + '/' + mem.length + ' active · ' + mem.reduce((n, m) => n + m.profile.points, 0) + ' pts</small></h4>';
  h += '<div class="row"><span class="sqhp">' + mem.map(m => {
    const f = Math.max(0, m.hits) / m.hitsMax;
    const cls = !m.alive ? 'x' : f > .5 ? '' : f > .25 ? 'warn' : 'bad';
    return '<i class="' + cls + '" title="' + esc(m.short + ' ' + Math.max(0, m.hits) + '/' + m.hitsMax + ' HP') + '"></i>';
  }).join('') + '</span><span>shields <b>' + lead.shields() + '</b></span><span>speed <b>' + lead.speed() + '</b></span>';
  if (!allDead) {
    if (crip) h += '<span class="tag crippled">' + crip + ' crippled</span>';
    if (lead.orders) h += '<span class="tag order">' + ORDERS[lead.orders].sym + ' ' + ORDERS[lead.orders].name + '</span>';
    if (mem.some(m => m.alive && !m.torpLoaded && m.profile.weapons.some(w => w.type === 'torpedo'))) h += '<span class="tag">torpedoes fired</span>';
  } else h += '<span class="tag crippled">GONE</span>';
  return h + '</div></div>';
}

/* ------------------------------------------------------------------ loki */
function lineHtml(l, i) {
  return '<div class="l-' + (l.cls || l.f || 'dim') + (logMark >= 0 && i >= logMark ? ' new' : '') + '">' + esc(l.text) + '</div>';
}
/* Loki ei vie lukijan paikkaa: vieritetään loppuun vain jos lukija oli jo lopussa. */
function logNearEnd(el) { return el.scrollTop + el.clientHeight >= el.scrollHeight - 40; }
function renderLogFull() {
  const el = $('log');
  const lines = peli.game.logLines;
  const near = logNearEnd(el) || el.childNodes.length === 0;
  const keep = el.scrollTop;
  const from = Math.max(0, lines.length - 600);
  let html = from > 0 ? '<div class="l-dim">… ' + from + ' earlier lines</div>' : '';
  for (let i = from; i < lines.length; i++) html += lineHtml(lines[i], i);
  el.innerHTML = html;
  logIndex = lines.length;
  el.scrollTop = near ? el.scrollHeight : keep;
}
function flushLog() {
  const el = $('log');
  const lines = peli.game.logLines;
  if (logIndex > lines.length) { renderLogFull(); return; }
  const near = logNearEnd(el);
  let html = '';
  for (; logIndex < lines.length; logIndex++) html += lineHtml(lines[logIndex], logIndex);
  if (html) {
    el.insertAdjacentHTML('beforeend', html);
    while (el.childNodes.length > 900) el.removeChild(el.firstChild);
    if (near) el.scrollTop = el.scrollHeight;
  }
}

/* --------------------------------------------------------- päätöspaneeli */
function renderHint() {
  const el = $('tableHint');
  if (!peli) { el.innerHTML = ''; return; }
  if (ruler.on) { el.innerHTML = '📏 <b>Ruler</b>: drag on the table to measure in cm (snaps to ship centres; ship → ship lists the weapons in range and arc) · <b>R</b> or <b>Esc</b> = off'; return; }
  if (peli.state === 'running') { el.innerHTML = 'Events are playing · <b>⏩ Skip</b> or <b>Enter</b> jumps to the next decision · <b>space</b> pauses'; return; }
  if (peli.state !== 'input') { el.innerHTML = 'Click a ship → firing arcs and ranges.'; return; }
  const t = peli.pending.type;
  if (t === 'move' && movePreview) {
    const pl = peli.pending.plans[movePreview.idx];
    el.innerHTML = 'Preview: <b>' + esc(P.describePlan(pl.m, pl.p, peli.pending.ship).text) + '</b> · click the same spot again or <b>Enter</b> to confirm · <b>Esc</b> cancels';
  } else if (t === 'move' && reloadArm) el.innerHTML = '<b>⟳ Reload + my move:</b> click any no-order ghost or spot on the table — the move is made with Reload Ordnance. <b>L</b> = off.';
  else if (t === 'move') el.innerHTML = 'Click a <b>ghost</b>, or anywhere on the table for the nearest legal end position. Double ring = AI suggestion. <b>Enter</b> = suggestion · <b>1–5</b> · <b>Z</b> = back · wheel = zoom, drag = pan.';
  else if (t === 'target' || t === 'torpedo' || t === 'craft') el.innerHTML = 'Click a <b>numbered target ship</b> on the table or a row in the list. <b>Enter</b> = AI suggestion · <b>Z</b> = back.';
  else el.innerHTML = 'Answer in the panel. <b>Enter</b> = AI suggestion · <b>Z</b> = back.';
}

function panelHead(req) {
  const g = peli.game;
  const who = (hotSeat() ? 'Side ' + req.side + ' · ' : '') + sideName(req.side);
  return '<h3><span>' + esc(P.TYPE_NAME[req.type].toUpperCase()) + '</span><span class="who c' + req.side + '">' + esc(who) + '</span></h3>' +
    shipLine(req.ship, 'turn ' + g.turn + ' · ' + esc(phaseEn(g.phaseName)));
}
/** Toimintorivi on AINA samassa paikassa (otsikon ja alusrivin alla), jotta
    "AI suggestion" ja "Undo" pysyvät sormen alla päätöksestä toiseen. */
/** Kiinteä toimintorivi: [ensisijainen] [AI finishes phase] [Undo] — samat paikat joka tilassa,
    jotta ensisijainen nappi ja Undo pysyvät sormen alla. */
function panelActions(primaryHtml, midHtml) {
  const canUndo = peli.humanUndoLength() >= 0;
  return '<div class="actions fixed">' + primaryHtml +
    (midHtml != null ? midHtml : '<button data-act="phase" disabled title="AI finishes this phase: available when you are asked a decision">⏭ Phase <span class="kbd">A</span></button>') +
    '<button data-act="undo"' + (canUndo ? '' : ' disabled') + ' title="Back to your previous decision (Z or Backspace); the decision list below goes back further">◀ Back <span class="kbd">Z</span></button></div>';
}
const SUGG_BTN = '<button class="sugg" data-act="sugg" title="AI suggestion (heuristic v3)">★ Suggestion <span class="kbd">Enter</span></button>';
const PHASE_BTN = '<button data-act="phase" title="AI finishes this phase: it makes your remaining decisions in this phase with its suggestions">⏭ AI: phase <span class="kbd">A</span></button>';
/** Tilarivit: mitä tapahtui edellisen oman päätöksen jälkeen (B4) ja mitä AI päätti puolestani (tiivistettynä). */
function autoLine() {
  let h = '';
  if (diffLine) h += '<div class="autoline diff">' + esc(diffLine) + '</div>';
  const list = (peli && peli.autoSince) || [];
  if (list.length) {
    const full = list.map(a => describeChoice(a.req, a.value) + (a.rule ? ' [' + a.rule + ']' : '')).join('\n');
    h += '<div class="autoline" title="' + esc(full) + '"><b>The AI decided for you:</b> ' + esc(summarizeAuto(list)) + '</div>';
  }
  return h;
}
/** "4 followers moved (Hemlock ×4) · 2 braces (1 yes) · 3 targets (2 same target)" */
function summarizeAuto(list) {
  const parts = [];
  const byType = (t) => list.filter(a => a.req.type === t);
  const phase = list.filter(a => a.rule === 'phase');
  if (phase.length) parts.push('finished the phase: ' + phase.length + ' decision' + (phase.length > 1 ? 's' : ''));
  const rest = list.filter(a => a.rule !== 'phase');
  const moves = rest.filter(a => a.req.type === 'move');
  if (moves.length) {
    const byName = new Map();
    for (const a of moves) { const k = a.req.ship.profile.name; byName.set(k, (byName.get(k) || 0) + 1); }
    parts.push(moves.length + ' follower' + (moves.length > 1 ? 's' : '') + ' moved (' + [...byName].map(([k, n]) => k + (n > 1 ? ' ×' + n : '')).join(', ') + ')');
  }
  const br = rest.filter(a => a.req.type === 'brace');
  if (br.length) { const yes = br.filter(a => a.value).length; parts.push(br.length + ' brace' + (br.length > 1 ? 's' : '') + (yes ? ' (' + yes + ' yes)' : ' (no)')); }
  const tg = rest.filter(a => a.req.type === 'target');
  if (tg.length) { const same = tg.filter(a => a.rule === 'same target').length; parts.push(tg.length + ' target' + (tg.length > 1 ? 's' : '') + (same ? ' (' + same + ' same target)' : '')); }
  for (const t of ['torpedo', 'craft', 'board', 'ram']) {
    const xs = rest.filter(a => a.req.type === t);
    if (xs.length) parts.push(xs.length + ' ' + P.TYPE_NAME[t].toLowerCase());
  }
  return parts.join(' · ');
}
/** Automaattisen päätöksen sääntö näytetylle pyynnölle (asetus muuttui kesken), tai null. */
function autoRule(req) {
  const a = peli && uiAutoDecider(req, peli.game, peli);
  return a ? a : null;
}
function wirePanel(el, req) {
  for (const b of el.querySelectorAll('[data-act]')) {
    b.onclick = () => {
      const a = b.dataset.act;
      if (a === 'sugg') choose(P.suggestion(req));
      else if (a === 'phase') finishPhase();
      else if (a === 'undo') undo();
      else if (a === 'yes') choose(true);
      else if (a === 'no') choose(false);
      else if (a === 'hold') choose('hold');
      else if (a === 'reload') choose('reload');
      else if (a === 'restart') { stopSpec(); history = []; peli.restart(); logMark = 0; autoLog = []; autosave(); advance(true); }
      else if (a === 'skip') skipAnimation();
      else if (a === 'new') showSetup();
      else if (a === 'same') restartSameSeed();
      else if (a === 'review') reviewGame();
      else if (a === 'rematch') rematchSwapped();
      else if (a === 'why') { showWhy = !showWhy; renderDecision(); }
      else if (a === 'cont') continuePhase();
      else if (a === 'rarm') { reloadArm = !reloadArm; filterOrder = reloadArm ? 'none' : 'all'; hover = null; renderDecision(); renderHint(); }
      else if (a === 'tmode') setTargetMode(b.dataset.tmode);
    };
  }
  for (const h of el.querySelectorAll('[data-back]')) h.onclick = () => rewindTo(Number(h.dataset.back));
  const det = el.querySelector('details.history');
  if (det) det.ontoggle = () => { histOpen = det.open; };
  for (const r of el.querySelectorAll('.shot[data-shot]')) r.onclick = () => { const id = Number(r.dataset.shot); shotFocus = shotFocus === id ? null : id; renderDecision(); renderShots(); };
  for (const row of el.querySelectorAll('.cand[data-idx], .q5[data-idx]')) {
    const idx = Number(row.dataset.idx);
    row.onclick = () => {
      if (req && req.type === 'move') flashAt(req.plans[idx].p.x, req.plans[idx].p.y);
      else if (req && req.cands) flashAt(req.cands[idx].px, req.cands[idx].py);
      choose(idx);
    };
    row.onmouseenter = () => { hover = { idx }; };
    row.onmouseleave = () => { if (hover && hover.idx === idx) hover = null; };
  }
  for (const c of el.querySelectorAll('.chip[data-order]')) {
    c.onclick = () => { filterOrder = c.dataset.order; hover = null; renderDecision(); };
  }
}

function renderDecision() {
  const el = $('decision');
  if (!peli) { el.className = 'panel'; el.innerHTML = ''; return; }
  if (peli.state === 'error') {
    el.className = 'panel err';
    el.innerHTML = '<h3><span>ERROR</span></h3><div class="note">' + esc(peli.error ? peli.error.message : '?') +
      '</div><div class="note">The saved decision log does not match the course of the game (for example the engine has changed). The game can be restarted from the beginning with the same seed.</div>' +
      '<div class="actions"><button data-act="restart" class="primary">Restart (clear the log)</button><button data-act="new">⚓ New game</button></div>';
    wirePanel(el, null);
    return;
  }
  if (peli.state === 'running' && phasePause && !playing) {
    const parts = phasePause.key.split('/');
    el.className = 'panel ask';
    el.innerHTML = '<h3><span>PHASE COMPLETE</span><span class="who c' + parts[1] + '">' + esc(sideName(parts[1])) + ' · ' + esc(phaseEn(parts[2])) + ' · turn ' + esc(parts[0]) + '</span></h3>' +
      '<div class="ship"><small>Phase by phase is on (top bar). Read what happened, then continue.</small></div>' +
      panelActions('<button class="sugg" data-act="cont" title="Play the next phase">▶ Continue <span class="kbd">Enter</span></button>',
        '<button data-act="skip" title="Play straight to your next decision without phase pauses">⏩ To my turn</button>') +
      phaseSummary(phasePause) + autoLine() + historyHtml();
    wirePanel(el, null);
    return;
  }
  if (peli.state === 'running') {
    el.className = 'panel';
    el.innerHTML = '<h3><span>GAME IN PROGRESS</span><span class="who">' + (peli.hasHuman() ? 'waiting for your turn' : 'watching') + '</span></h3>' +
      '<div class="ship"><small>Events play step by step · speed in the top bar · space = pause' + (view.phaseStep ? ' · stops after every phase' : '') + '</small></div>' +
      panelActions('<button class="sugg" data-act="skip" title="Skip to the next decision">⏩ Skip <span class="kbd">Enter</span></button>') + autoLine() + historyHtml();
    wirePanel(el, null);
    return;
  }
  if (peli.state === 'done') {
    const r = peli.game.result;
    el.className = 'panel';
    el.innerHTML = '<h3><span>GAME OVER</span></h3><div class="ship"><b>' + esc(resultText(r)) + '</b></div>' +
      panelActions('<button data-act="new" class="primary">⚓ New game</button>', '<button data-act="rematch">🔁 Rematch, sides swapped</button>') +
      '<div class="actions"><button data-act="review">▶ Review the game</button><button data-act="same">Same seed again</button></div>' + autoLine() + historyHtml();
    wirePanel(el, null);
    return;
  }
  const req = peli.pending;
  if (!req) { el.className = 'panel'; el.innerHTML = ''; return; }
  if (snapAtChoose && !diffLine) computeDiff(req.side);
  if (latT0 != null) { latency.push(Math.round(performance.now() - latT0)); latT0 = null; }
  const rule = autoRule(req);
  if (rule) {
    /* Asetus muuttui kesken kysymyksen: AI:n vastaus kirjataan lokiin (voi perua).
       setTimeout katkaisee rekursion (choose → advance → syncUI → tänne). */
    el.className = 'panel';
    el.innerHTML = '<h3><span>' + esc(P.TYPE_NAME[req.type].toUpperCase()) + '</span><span class="who">the AI decides for you (' + esc(rule.rule) + ')…</span></h3>' + shipLine(req.ship);
    if (!autoTimer) autoTimer = setTimeout(() => { autoTimer = null; if (peli && peli.state === 'input' && peli.pending === req) choose(rule.value, { auto: true, rule: rule.rule }); }, 0);
    return;
  }
  if (lastShownReq !== req) { lastShownReq = req; reloadArm = false; if (movePreview && req.type !== 'move') movePreview = null; autoFocus(req); }
  startSpec();
  el.className = 'panel ask';
  let body = '';
  switch (req.type) {
    case 'move': body = moveBody(req); break;
    case 'target': body = targetBody(req); break;
    case 'brace': body = braceBody(req); break;
    case 'torpedo': body = torpedoBody(req); break;
    case 'craft': body = craftBody(req); break;
    case 'board': body = boardBody(req); break;
    case 'ram': body = ramBody(req); break;
  }
  el.innerHTML = panelHead(req) + panelActions(SUGG_BTN, PHASE_BTN) + autoLine() + body + historyHtml();
  wirePanel(el, req);
  if (renderer.selected !== req.ship.id) { renderer.selected = req.ship.id; renderFleets(); }
}

/* liike */
function planRows(req) {
  const rows = req.plans.map((pl, i) => ({ pl, i, d: P.describePlan(pl.m, pl.p, req.ship), teacher: i === req.teacherIdx }));
  rows.sort((a, b) => (b.teacher - a.teacher) || (b.pl.score - a.pl.score));
  return rows;
}
function visiblePlans(req) {
  return planRows(req).filter(r => filterOrder === 'all' || (r.pl.m.order || 'none') === filterOrder);
}
/* B2: viisi erilaista vaihtoehtoa (eri käsky tai loppuasema/suunta), ehdotus ensimmäisenä. */
function quickOptions(req) {
  const out = [], seen = new Set();
  for (const r of planRows(req)) {
    const p = r.pl.p, m = r.pl.m;
    const key = (m.order || '') + '|' + Math.round(p.x / 4) + '|' + Math.round(p.y / 4) + '|' + Math.round(p.heading * 180 / Math.PI / 30);
    if (seen.has(key)) continue;
    seen.add(key); out.push(r);
    if (out.length === 5) break;
  }
  return out;
}
/* B2: liikkeen reitti (suoraan käännösmatkan verran, käännös, loppu suoraan) — sama kaava kuin ai.js project(). */
function planPath(ship, m, p) {
  if (m.absolute != null) return [[ship.x, ship.y], [p.x, p.y]];
  let x = ship.x, y = ship.y, h = ship.heading, remaining = m.dist;
  const need = m.burn ? 0 : ship.turnDistance();
  const pts = [[x, y]];
  for (const t of (m.turns || [])) {
    const seg = Math.min(need, remaining);
    x += Math.cos(h) * seg; y += Math.sin(h) * seg; remaining -= seg;
    pts.push([x, y]);
    if (seg < need - 0.01) break;
    h = B.norm(h + t * B.D2R);
  }
  x += Math.cos(h) * remaining; y += Math.sin(h) * remaining;
  pts.push([x, y]);
  return pts;
}
function whyText(r) {
  const c = r.pl.r || {};
  const bits = [];
  if (c.off != null) bits.push('fire out ' + c.off.toFixed(1));
  if (c.def != null) bits.push('fire in ' + c.def.toFixed(1));
  if (c.closest != null && c.closest < 1e8) bits.push('nearest enemy ' + c.closest.toFixed(0) + ' cm');
  if (c.sc != null && Math.round(c.sc) !== Math.round(r.pl.score)) bits.push('position ' + Math.round(c.sc) + ' → with Command check odds ' + Math.round(r.pl.score));
  if (r.pl.m.wf != null && r.pl.m.wf !== 1) bits.push('weapons ×' + r.pl.m.wf);
  if (r.pl.p.offTable) bits.push('leaves the table (−400)');
  return bits.join(' · ');
}
function moveBody(req) {
  const g = peli.game;
  let h = '';
  const quick = quickOptions(req);
  h += '<div class="quick5">' + quick.map((r, k) => '<button class="q5' + (r.teacher ? ' teacher' : '') + '" data-idx="' + r.i + '"><b>' + (k + 1) + '</b>' +
    (r.teacher ? '★ ' : '') + esc(r.d.text.replace(' · LEAVES THE TABLE', ' ⚠')) + '<span class="sc">' + Math.round(r.pl.score) + '</span></button>').join('') +
    '<span class="hint">keys <span class="kbd">1</span>–<span class="kbd">' + quick.length + '</span> · <button data-act="why" class="mini' + (showWhy ? ' on' : '') + '">Why?</button></span></div>';
  const notes = [];
  if (req.forced) notes.push('<b>The squadron order is already decided' + (req.forceOrder ? ': ' + esc(orderName(req.forceOrder)) : ' (no order)') + '.</b> Only moves with that order are available; the ship keeps formation.');
  else if (req.unit && req.unit.length > 1) notes.push('<b>Squadron leader:</b> the order you pick applies to the whole squadron (one Command check).');
  if (req.retreat) notes.push('<span class="warn">The fleet is disengaging — the suggestions head for the table edge.</span>');
  if (g.orderFailed[req.side]) notes.push('<span class="warn">A Command check failed earlier this turn: no more special orders this turn.</span>');
  notes.push('Move order: the AI chose this ship to move now (extension point). Score = the heuristic\'s estimate of the end position.');
  h += '<div class="note">' + notes.join('<br>') + '</div>';

  const counts = {};
  for (const pl of req.plans) { const k = pl.m.order || 'none'; counts[k] = (counts[k] || 0) + 1; }
  const keys = Object.keys(counts).sort((a, b) => (a === 'none' ? -1 : b === 'none' ? 1 : a.localeCompare(b)));
  if (req.plans.length > 8) {
    h += '<div class="chips"><span class="chip' + (filterOrder === 'all' ? ' on' : '') + '" data-order="all">all ' + req.plans.length + '</span>';
    for (const k of keys) {
      h += '<span class="chip' + (filterOrder === k ? ' on' : '') + '" data-order="' + k + '"><i style="background:' + orderColor(k === 'none' ? null : k) + '"></i>' +
        esc(k === 'none' ? 'no order' : ORDERS[k].name) + ' ' + counts[k] + '</span>';
    }
    h += '</div>';
  }
  if (req.reload) {
    h += '<div class="reloadarm' + (reloadArm ? ' on' : '') + '"><button data-act="rarm" class="' + (reloadArm ? 'on' : '') + '" title="Reload Ordnance lets the ship move normally: switch this on, then pick ANY no-order move (ghost, list or table click). Key L">⟳ Reload + my move <span class="kbd">L</span></button>' +
      '<small>' + (reloadArm ? '<b>ON:</b> pick a no-order move — it is made with Reload Ordnance (Command check).' : 'or take the ready-made row below (best plain move + Reload).') + '</small></div>';
  }
  h += '<div class="cands">';
  if (req.reload && !reloadArm && (filterOrder === 'all' || filterOrder === 'reload')) {
    const d = P.describePlan(req.reload.m, req.reload.p, req.ship);
    h += '<div class="cand" data-act="reload"><span class="sym" style="color:' + ORDER_COL.reload + '">' + ORDERS.reload.sym + '</span><span class="txt">' +
      esc('Reload Ordnance · ' + Math.round(d.dist) + ' cm · ' + d.text.split(' · ')[2]) +
      '<small>reloads torpedoes and launch bays; moves like the best plain move · Command check</small></span><span class="sc">' + Math.round(req.reload.score) + '</span></div>';
  }
  for (const r of visiblePlans(req)) {
    const m = r.pl.m, p = r.pl.p, d = r.d;
    let tnote = '';
    if (r.teacher) {
      tnote = '<span class="star">★ AI suggestion</span>';
      if ((req.teacherOrder || null) !== (m.order || null)) tnote += ' → executes with <b>' + esc(req.teacherOrder ? orderName(req.teacherOrder) : 'no order') + '</b> (AI post-correction)';
    }
    h += '<div class="cand' + (r.teacher ? ' teacher' : '') + (p.offTable ? ' off' : '') + (hover && hover.idx === r.i ? ' hover' : '') + '" data-idx="' + r.i + '">' +
      '<span class="sym" style="color:' + orderColor(m.order) + '">' + (m.order ? ORDERS[m.order].sym : '·') + '</span>' +
      '<span class="txt">' + esc(d.text) + (tnote ? '<small>' + tnote + '</small>' : '') +
      '<small>end position ' + p.x.toFixed(0) + ', ' + p.y.toFixed(0) + ' cm · heading ' + fmtDeg(p.heading) + (m.order === 'lock' ? ' · re-roll misses' : '') +
      (m.order === 'aaf' || m.order === 'cnh' || m.order === 'br' ? ' · weapons halved' : '') + '</small>' +
      (showWhy ? '<small class="why">' + esc(whyText(r)) + '</small>' : '') + '</span>' +
      '<span class="sc">' + Math.round(r.pl.score) + '</span></div>';
  }
  h += '</div>';
  return h;
}

/* kohteet */
function candShipRow(req, c, i, extraSmall, extraRight) {
  const teacher = i === req.teacherIdx;
  return '<div class="cand' + (teacher ? ' teacher' : '') + (hover && hover.idx === i ? ' hover' : '') + '" data-idx="' + i + '">' +
    '<span class="sym">' + (i + 1) + '</span><span class="txt">' + clsChip(c) + '<b class="c' + c.fleet + '">' + esc(c.name) + '</b>' +
    (teacher ? ' <span class="star">★</span>' : '') +
    '<small>' + hpBar(c) + ' ' + Math.max(0, c.hits) + '/' + c.hitsMax + ' HP · shields ' + c.shields() + ' · ' + extraSmall + '</small></span>' +
    '<span class="sc">' + extraRight + '</span></div>';
}
function targetMode() { return auto.target ? 'ai' : auto.sameTarget ? 'ship' : 'each'; }
const TMODE_TXT = { each: 'each weapon', ship: 'per ship', ai: 'AI' };
/** Kohdetila yhdellä napautuksella myös päätöspaneelista (sama kuin Targets-valinta yläpalkissa). */
function setTargetMode(m) {
  auto.target = m === 'ai'; auto.sameTarget = m === 'ship';
  try { localStorage.setItem(LS_AUTO, JSON.stringify(auto)); } catch (e) {}
  if (window.__syncAutoUI) window.__syncAutoUI();
  stopSpec(); renderDecision();
}
/** Päättävän aluksen aseet tässä vaiheessa: mitkä ovat jo ampuneet ja mitä saivat aikaan. */
function shipWeaponsNow(req) {
  const g = peli.game, s = req.ship, T = TT();
  const key = peli.phaseKey();
  const evs = T ? (g._ev || []).filter(e => e.shooters && e.shooters.includes(req.shipIndex) && (e.turn + '/' + e.active + '/' + e.phase) === key) : [];
  const ws = s.profile.weapons.filter(x => (x.type === 'battery' || x.type === 'lance' || x.type === 'bombardment') && s.weaponOk(x));
  if (ws.length < 2 && !evs.length) return '';
  let h = '<div class="wlist"><div class="wl-h">' + esc(s.short) + ' · this shooting phase</div>';
  let after = false;
  for (const x of ws) {
    const fired = evs.filter(e => e.wname === weaponName(x));
    if (x === req.weapon) { h += '<div class="wl now">▶ <b>' + esc(weaponName(x)) + '</b> — choose its target now</div>'; after = true; continue; }
    if (fired.length) { for (const e of fired) h += '<div class="wl done">✓ ' + esc(weaponName(x)) + ' → <b>' + esc(e.tname) + '</b> · ' + esc(T.resultText(g, e)) + '</div>'; continue; }
    if (!after) continue;                                  // ennen tätä asetta ampumatta jääneet: ei kohdetta kaaressa/kantamalla
    h += '<div class="wl later">· ' + esc(weaponName(x)) + (targetMode() === 'ship' ? ' — will follow your choice if legal' : ' — asked next if it has a target') + '</div>';
  }
  return h + '</div>';
}
function targetBody(req) {
  const g = peli.game, s = req.ship, w = req.weapon;
  const tm = targetMode();
  let h = '<div class="tmode" title="You pick the target of this weapon. each weapon = you are asked for every weapon; per ship = once per ship and shooting phase, its other weapons follow when the target is legal for them; AI = the AI picks for your ships"><span>Targets:</span>' +
    ['each', 'ship', 'ai'].map(m => '<button data-act="tmode" data-tmode="' + m + '" class="' + (m === tm ? 'on' : '') + '" title="' +
      (m === 'each' ? 'Ask me for every weapon' : m === 'ship' ? 'Ask once per ship; its other weapons this phase fire at the same target when legal' : 'The AI picks targets for my ships from now on (shown in the Shots list)') + '">' + TMODE_TXT[m] + '</button>').join('') + '</div>' +
    shipWeaponsNow(req);
  h += '<div class="note"><b>Weapon:</b> ' + esc(weaponName(w)) + ' (' + esc(WTYPE[w.type] || w.type) + (w.fp ? ', FP ' + w.fp : w.str ? ', Str ' + w.str : '') +
    ', range ' + s.weaponRange(w) + ' cm, arc ' + esc(w.arc) + ')' +
    '<br>Shooting anything but the nearest target needs a Leadership test (Rulebook p. 60); on a failure the fire goes to the nearest.' +
    (g.focus && req.cands.includes(g.focus) ? ' Fleet focus target: <b>' + esc(g.focus.name) + '</b>.' : '') + '</div><div class="cands">';
  const nearest = req.cands.slice().sort((a, b) => dist(s, a) - dist(s, b))[0];
  for (let i = 0; i < req.cands.length; i++) {
    const c = req.cands[i];
    const eh = RLH().expectedHitsVs(g, s, w, c);
    const arm = RLH().armourToward(c, s);
    h += candShipRow(req, c, i, dist(s, c).toFixed(0) + ' cm · armour ' + arm + '+' + (c === nearest ? ' · <b>nearest</b>' : ' · Ld test') + (c.crippled ? ' · crippled' : ''),
      '≈' + eh.toFixed(1) + ' hits');
  }
  return h + '</div>';
}
function torpedoBody(req) {
  const s = req.ship, w = req.weapon;
  let h = '<div class="note"><b>Weapon:</b> ' + esc(weaponName(w)) + ' · Str ' + (w.str || (w.strDice ? w.strDice.n + 'D6+' + w.strDice.plus : '?')) +
    ' · speed ' + w.speed + ' cm/phase' + (w.boarding ? ' · boarding torpedoes' : '') +
    '<br>The salvo flies toward the target in the ordnance phases; turrets shoot at it. Reloading needs a Reload Ordnance order.</div><div class="cands">';
  for (let i = 0; i < req.cands.length; i++) {
    const c = req.cands[i];
    h += candShipRow(req, c, i, dist(s, c).toFixed(0) + ' cm · ' + relBearing(s, c) + ' · turrets ' + c.turrets(), '~' + Math.max(1, Math.round(dist(s, c) / w.speed)) + ' phases');
  }
  h += '<div class="cand hold" data-act="hold"><span class="sym">–</span><span class="txt">Hold fire<small>do not launch this turn; the salvo stays loaded</small></span><span class="sc"></span></div>';
  return h + '</div>';
}
function craftBody(req) {
  const s = req.ship, w = req.weapon;
  let h = '<div class="note"><b>Launch bays:</b> ' + (w && w.bays ? w.bays + ' squadrons' : 'doctrine launch') +
    '<br>Pick the strike target. The mission (strike / CAP / intercept) and the craft mix stay with the AI (extension point).</div><div class="cands">';
  for (let i = 0; i < req.cands.length; i++) {
    const c = req.cands[i];
    h += candShipRow(req, c, i, dist(s, c).toFixed(0) + ' cm · turrets ' + c.turrets() + (c.crippled ? ' · crippled' : ''), '~' + Math.max(1, Math.round(dist(s, c) / 20)) + ' phases');
  }
  return h + '</div>';
}
function yesNo(req, yesLabel, noLabel) {
  const t = req.teacher;
  return '<div class="actions">' +
    '<button data-act="yes" class="' + (t ? 'sugg' : 'good') + '">' + yesLabel + (t ? ' ★' : '') + '</button>' +
    '<button data-act="no" class="' + (!t ? 'sugg' : 'bad') + '">' + noLabel + (!t ? ' ★' : '') + '</button>' +
    '</div>';
}
function braceBody(req) {
  const h = '<div class="note"><b>Attacker:</b> ' + esc(attackerText(req.attacker)) +
    '<br><b>Expected damage without Brace:</b> ≈ ' + req.expected.toFixed(1) + ' hits' +
    '<br>Brace for Impact: a 4+ save against every hit, but weapons are halved and no special orders until the end of your next turn. Needs a Command check (Ld ' + req.ship.ld() + ').</div>';
  return h + yesNo(req, '⛨ Brace', 'No brace');
}
function boardBody(req) {
  const t = req.target, ev = req.exp ? req.exp.ev : null;
  const h = '<div class="note"><b>Target:</b> ' + clsChip(t) + esc(t.name) + ' · ' + Math.max(0, t.hits) + '/' + t.hitsMax + ' HP · shields ' + t.shields() + ' · turrets ' + t.turrets() +
    '<br><b>Expected value:</b> ' + (ev == null ? '—' : (ev > 0 ? '+' : '') + ev.toFixed(1) + ' (damage to the target minus own)') +
    '<br>A boarding ship stays in contact and does not shoot normally; the result comes from the boarding table (Rulebook p. 89).</div>';
  return h + yesNo(req, '⚔ Board', 'No boarding');
}
function ramBody(req) {
  const g = peli.game, s = req.ship, t = req.target, info = req.info || {};
  const dice = g.ramLeadershipDice ? g.ramLeadershipDice(s, t) : 2;
  const ld = info.ramLd != null ? info.ramLd : s.ld();
  const pr = RLH().nd6PassProbability(dice, ld);
  const h = '<div class="note"><b>Target:</b> ' + clsChip(t) + esc(t.name) + ' · ' + Math.max(0, t.hits) + '/' + t.hitsMax + ' HP · ' + (info.d != null ? info.d.toFixed(0) + ' cm' : '') +
    '<br><b>Leadership test:</b> ' + dice + 'D6 ≤ ' + ld + ' → succeeds ≈ ' + Math.round(pr * 100) + ' %' +
    '<br>Ramming needs All Ahead Full straight at the target; both ships take damage (Rulebook p. 85).</div>';
  return h + yesNo(req, '💥 Ram', 'No ramming');
}

/* --------------------------------------------------------------- loppu */
function resultText(r) {
  if (!r) return '';
  if (r.winner === 'draw') return 'Draw ' + r.A + ' – ' + r.B;
  return sideName(r.winner) + ' wins ' + Math.max(r.A, r.B) + ' – ' + Math.min(r.A, r.B);
}
function showEnd() {
  const g = peli.game, r = g.result;
  if (!r) return;
  const you = ['A', 'B'].filter(s => peli.controllers[s] === 'human');
  let verdict = '';
  if (you.length === 1) verdict = r.winner === 'draw' ? 'Draw.' : (r.winner === you[0] ? 'You won!' : 'You lost.');
  $('endTitle').textContent = 'Game over' + (verdict ? ' — ' + verdict : '');
  const lab = (side) => (peli.setup.sides[side].label || sideName(side)) + ' (' + CTRL_NAME[peli.controllers[side]] + ')';
  let h = '<div class="big ' + r.winner + '">' + esc(resultText(r)) + '</div><table>' +
    '<tr><td>Fleets</td><td><span class="cA">' + esc(lab('A')) + '</span><br><span class="cB">' + esc(lab('B')) + '</span></td></tr>' +
    '<tr><td>Scenario</td><td>' + esc(g.battle.name) + ' · ' + esc(terrainEn(g.terrainMode)) + ' · ' + g.tableSize.w + ' × ' + g.tableSize.h + ' cm</td></tr>' +
    '<tr><td>Victory points</td><td><span class="cA">' + esc(sideName('A')) + ' ' + r.A + '</span> · <span class="cB">' + esc(sideName('B')) + ' ' + r.B + '</span></td></tr>' +
    '<tr><td>Turns</td><td>' + r.turns + (r.approximations && r.approximations.turn_limit_hit ? ' (safety limit)' : '') + '</td></tr>' +
    '<tr><td>Active ships at the end</td><td>' + r.survivors.A + ' · ' + r.survivors.B + '</td></tr>' +
    '<tr><td>Your decisions</td><td>' + peli.log.length + '</td></tr>' +
    '<tr><td>Seed</td><td>' + peli.seed + '</td></tr></table>' +
    '<p class="mcp">The same seed and the same decisions always produce the same game. "Same seed again" restarts the same setup; "Back" returns to your last decision.</p>';
  $('endBody').innerHTML = h;
  $('end').classList.remove('hidden');
}
function showSetup() {
  refreshSetupNote();
  $('end').classList.add('hidden');
  $('setup').classList.remove('hidden');
}

/* ============================================================ kanvas */
function drawFlash() {
  if (!flash) return;
  const r = renderer, ctx = r.ctx;
  const left = flash.until - performance.now();
  if (left <= 0) { flash = null; return; }
  const k = 1 - left / 250;
  ctx.save();
  ctx.globalAlpha = 1 - k;
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5 * r.dpr;
  ctx.beginPath(); ctx.arc(r.X(flash.x), r.Y(flash.y), r.L(2.2 + 4 * k), 0, 7); ctx.stroke();
  ctx.restore();
}
function drawChanged() {
  /* B4: edellisen päätöksen jälkeen muuttuneet alukset (vaurio, crippled, tuho) */
  if (!changedIdx.size || !peli || peli.state !== 'input') return;
  const r = renderer, ctx = r.ctx, g = peli.game;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,160,90,.75)'; ctx.lineWidth = 1.2 * r.dpr; ctx.setLineDash([r.L(.5), r.L(.5)]);
  for (const i of changedIdx) {
    const s = g.ships[i]; if (!s || s.dead) continue;
    ctx.beginPath(); ctx.arc(r.X(s.px), r.Y(s.py), r.L(4.2), 0, 7); ctx.stroke();
  }
  ctx.restore();
}
function drawOverlay() {
  if (view.grid) drawCmGrid();
  if (view.shots) drawShots();
  drawFlash();
  drawChanged();
  drawDecisionOverlay();
  drawRuler();
}
/* ---------------------------------------------- cm-ruudukko (kierros 4) */
function drawCmGrid() {
  const r = renderer, ctx = r.ctx, T = B.TABLE, dpr = r.dpr;
  ctx.save();
  ctx.lineWidth = 1;
  for (let x = 0; x <= T.w + 0.01; x += 5) {
    ctx.strokeStyle = x % 10 === 0 ? 'rgba(150,180,240,.20)' : 'rgba(150,180,240,.08)';
    ctx.beginPath(); ctx.moveTo(r.X(x), r.Y(0)); ctx.lineTo(r.X(x), r.Y(T.h)); ctx.stroke();
  }
  for (let y = 0; y <= T.h + 0.01; y += 5) {
    ctx.strokeStyle = y % 10 === 0 ? 'rgba(150,180,240,.20)' : 'rgba(150,180,240,.08)';
    ctx.beginPath(); ctx.moveTo(r.X(0), r.Y(y)); ctx.lineTo(r.X(T.w), r.Y(y)); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(175,200,245,.75)';
  ctx.font = (9 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
  const W = r.c.width, H = r.c.height;
  /* reunanumerot pysyvät näkyvissä myös zoomattuna (kiinnitetään kankaan reunaan) */
  const top = Math.max(r.Y(0), 0) + 10 * dpr, left = Math.max(r.X(0), 0) + 2 * dpr;
  for (let x = 10; x < T.w; x += 10) { const px = r.X(x); if (px > 14 * dpr && px < W - 10 * dpr) ctx.fillText(String(x), px + 2 * dpr, top); }
  for (let y = 10; y < T.h; y += 10) { const py = r.Y(y); if (py > 20 * dpr && py < H - 4 * dpr) ctx.fillText(String(y), left, py - 2 * dpr); }
  ctx.restore();
}
/* ---------------------------------------------- laukaukset kankaalla (kierros 4) */
function recentShots(g) {
  const ev = g._ev || [];
  if (!ev.length) return [];
  const keys = [];
  for (let i = ev.length - 1; i >= 0 && keys.length < 2; i--) { const k = keyOfEv(ev[i]); if (!keys.includes(k)) keys.push(k); }
  return ev.filter(e => (keys.includes(keyOfEv(e)) && e.turn >= g.turn - 1) || e.id === shotFocus);
}
function drawShots() {
  if (!peli || !peli.game || !TT()) return;
  const g = peli.game, r = renderer, ctx = r.ctx, dpr = r.dpr;
  const evs = recentShots(g);
  if (!evs.length) return;
  ctx.save();
  ctx.font = '700 ' + (10 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
  evs.forEach((e) => {
    const a = g.ships[e.shooter], t = e.target >= 0 ? g.ships[e.target] : null;
    if (!a || !t) return;
    const col = sideView(e.side || a.fleet).color;
    const focus = shotFocus === e.id;
    const x1 = r.X(a.px), y1 = r.Y(a.py), x2 = r.X(t.px), y2 = r.Y(t.py);
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 4) return;
    ctx.globalAlpha = focus ? 1 : (e.dmg > 0 ? .8 : .45);
    ctx.strokeStyle = col; ctx.lineWidth = (focus ? 3.2 : e.dmg > 0 ? 2 : 1.1) * dpr;
    ctx.setLineDash(e.dmg > 0 || focus ? [] : [5 * dpr, 4 * dpr]);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const back = Math.min(len * 0.4, r.L(2.4));
    const hx = x2 - Math.cos(ang) * back, hy = y2 - Math.sin(ang) * back;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col;
    const ah = 8 * dpr;
    ctx.beginPath(); ctx.moveTo(hx, hy);
    ctx.lineTo(hx - Math.cos(ang - .42) * ah, hy - Math.sin(ang - .42) * ah);
    ctx.lineTo(hx - Math.cos(ang + .42) * ah, hy - Math.sin(ang + .42) * ah);
    ctx.closePath(); ctx.fill();
    const lbl = (e.destroyed && e.destroyed.length) ? '✖ ' + (e.dmg ? '−' + e.dmg : '') : e.dmg > 0 ? '−' + e.dmg + (e.crits ? ' ✶' : '') : e.pending ? '…' : (e.shield ? 'shields' : 'miss');
    const txt = focus ? shortW(e) + ' ' + lbl : lbl;
    const mx = x1 + (hx - x1) * .7, my = y1 + (hy - y1) * .7;
    const tw = ctx.measureText(txt).width;
    ctx.globalAlpha = focus ? 1 : .92;
    ctx.fillStyle = 'rgba(5,7,13,.85)';
    ctx.fillRect(mx - tw / 2 - 3 * dpr, my - 9 * dpr, tw + 6 * dpr, 13 * dpr);
    ctx.fillStyle = e.dmg > 0 ? '#ff9c7a' : '#aab6d0';
    ctx.textAlign = 'center';
    ctx.fillText(txt, mx, my + 1 * dpr);
    ctx.textAlign = 'left';
  });
  ctx.restore();
}
/* ---------------------------------------------- viivoitin (kierros 4) */
function rulerPoint(cm) {
  const g = peli && peli.game;
  if (g) {
    let best = null, bd = Math.max(2.5, 12 / renderer.s * renderer.dpr);
    for (const s of g.ships) {
      if (s.dead) continue;
      const d = Math.hypot(s.x - cm.x, s.y - cm.y);
      if (d < bd) { bd = d; best = s; }
    }
    if (best) return { x: best.x, y: best.y, si: g.ships.indexOf(best) };
  }
  return { x: cm.x, y: cm.y, si: -1 };
}
const ARC_TXT = { F: 'prow', L: 'port', R: 'starboard', A: 'aft' };
function rulerWeapons(a, b) {
  const g = peli.game;
  const s = g.ships[a.si], t = g.ships[b.si];
  if (!s || !t || s === t) return [];
  const d = Math.hypot(t.x - s.x, t.y - s.y);
  const hitArc = B.arcOf(s, t);
  const out = [];
  for (const w of s.profile.weapons) {
    if (w.type === 'bay' || w.type === 'impaler' || w.type === 'portal') continue;
    const name = weaponName(w);
    if (w.type === 'torpedo') { out.push((B.inArc(w.arc, hitArc) ? '• ' : '✗ ') + name + ': ~' + Math.max(1, Math.ceil(d / w.speed)) + ' ordnance phase' + (Math.ceil(d / w.speed) > 1 ? 's' : '') + (B.inArc(w.arc, hitArc) ? '' : ' (not in prow arc)')); continue; }
    const rng = w.type === 'nova' ? (w.range || 150) : s.weaponRange(w);
    const inA = B.inArc(w.arc || 'F', hitArc), inR = d <= rng && (w.type !== 'nova' || d >= (w.min || 30));
    out.push((inA && inR ? '✓ ' : '✗ ') + name + ' ' + rng + ' cm' + (inA ? '' : ' · out of arc') + (inR ? '' : ' · out of range'));
  }
  return out.slice(0, 7);
}
function drawRuler() {
  if (!ruler.a || !ruler.b || !peli || !peli.game) return;
  const r = renderer, ctx = r.ctx, dpr = r.dpr, a = ruler.a, b = ruler.b;
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  const x1 = r.X(a.x), y1 = r.Y(a.y), x2 = r.X(b.x), y2 = r.Y(b.y);
  ctx.save();
  ctx.strokeStyle = '#ffe28a'; ctx.fillStyle = '#ffe28a'; ctx.lineWidth = 2 * dpr;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  if (d > 0.5) {
    const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
    for (let k = 1; k * 5 <= d + 1e-6; k++) {
      const big = k % 2 === 0, L = (big ? 6 : 3.5) * dpr;
      const px = r.X(a.x + ux * 5 * k), py = r.Y(a.y + uy * 5 * k);
      ctx.beginPath(); ctx.moveTo(px - uy * L, py + ux * L); ctx.lineTo(px + uy * L, py - ux * L); ctx.stroke();
    }
  }
  for (const [x, y] of [[x1, y1], [x2, y2]]) { ctx.beginPath(); ctx.arc(x, y, 3.5 * dpr, 0, 7); ctx.stroke(); }
  const g = peli.game;
  const head = d.toFixed(1) + ' cm' + (a.si >= 0 && b.si >= 0 && g.ships[a.si] && g.ships[b.si] && a.si !== b.si ? ' · ' + g.ships[a.si].short + ' → ' + g.ships[b.si].short : '');
  const lines = [head].concat(a.si >= 0 && b.si >= 0 ? rulerWeapons(a, b) : []);
  ctx.font = '700 ' + (11 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
  const lh = 14 * dpr;
  let tw = 0;
  for (const t of lines) tw = Math.max(tw, ctx.measureText(t).width);
  let lx = (x1 + x2) / 2 + 10 * dpr, ly = (y1 + y2) / 2 - 8 * dpr;
  lx = Math.max(4 * dpr, Math.min(r.c.width - tw - 12 * dpr, lx));
  ly = Math.max(16 * dpr, Math.min(r.c.height - lines.length * lh - 4 * dpr, ly));
  ctx.fillStyle = 'rgba(5,7,13,.9)';
  ctx.fillRect(lx - 5 * dpr, ly - 12 * dpr, tw + 10 * dpr, lines.length * lh + 6 * dpr);
  lines.forEach((t, i) => {
    ctx.fillStyle = i === 0 ? '#ffe28a' : (t[0] === '✓' ? '#9be8a8' : t[0] === '•' ? '#ffcf9a' : '#8b97b3');
    if (i === 1) ctx.font = (10.5 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    ctx.fillText(t, lx, ly + i * lh);
  });
  ctx.restore();
}
function setRuler(on) {
  ruler.on = on; if (!on) { ruler.a = null; ruler.b = null; ruler.drag = false; }
  const b = $('btnRuler'); if (b) b.classList.toggle('on', on);
  $('table').classList.toggle('measuring', on);
  renderHint();
}
function drawDecisionOverlay() {
  if (!peli || peli.state !== 'input' || !peli.pending) return;
  const req = peli.pending, r = renderer, ctx = r.ctx;
  const dpr = r.dpr;
  ctx.save();
  ctx.font = (10 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
  if (req.type === 'move') {
    const ship = req.ship;
    const sx = r.X(ship.px), sy = r.Y(ship.py);
    const rows = visiblePlans(req);
    /* Eldar: nopeus riippuu suunnasta aurinkoreunaan (Fleets s. 302) → aurinkoreuna näkyviin */
    if (ship.profile.freeTurn && peli.game.sunEdge) {
      const T = B.TABLE, e = peli.game.sunEdge;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,200,90,.85)'; ctx.lineWidth = 4 * dpr; ctx.shadowColor = 'rgba(255,190,80,.9)'; ctx.shadowBlur = 10 * dpr;
      ctx.beginPath();
      if (e === 'top' || e === 'bottom') { const y = r.Y(e === 'top' ? 0 : T.h); ctx.moveTo(r.X(0), y); ctx.lineTo(r.X(T.w), y); }
      else { const x = r.X(e === 'left' ? 0 : T.w); ctx.moveTo(x, r.Y(0)); ctx.lineTo(x, r.Y(T.h)); }
      ctx.stroke();
      /* merkintä pysyy kankaan reunassa myös silloin, kun aurinkoreuna on zoomatun näkymän ulkopuolella */
      ctx.shadowBlur = 0; ctx.font = '700 ' + (11 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
      const W = r.c.width, H = r.c.height, pad = 8 * dpr;
      const arrow = { top: '↑', bottom: '↓', left: '←', right: '→' }[e];
      const txt = arrow + ' ☀ SUN (' + e + ' edge) — Eldar speed depends on the heading to it';
      const tw = ctx.measureText(txt).width;
      let lx = e === 'right' ? r.X(T.w) - tw - pad : e === 'left' ? r.X(0) + pad : r.X(T.w / 2) - tw / 2;
      let ly = e === 'bottom' ? r.Y(T.h) - pad : e === 'top' ? r.Y(0) + 16 * dpr : r.Y(T.h / 2);
      lx = Math.max(pad, Math.min(W - tw - pad, lx));
      ly = Math.max(16 * dpr + 18 * dpr, Math.min(H - pad - 18 * dpr, ly));
      ctx.fillStyle = 'rgba(5,7,13,.85)'; ctx.fillRect(lx - 4 * dpr, ly - 12 * dpr, tw + 8 * dpr, 16 * dpr);
      ctx.fillStyle = '#ffd98a';
      ctx.fillText(txt, lx, ly);
      ctx.restore();
      ctx.font = (10 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    }
    /* esikatselu (klikkaus tyhjään kohtaan): lähin laillinen loppuasema */
    if (movePreview && req.plans[movePreview.idx]) {
      const pl = req.plans[movePreview.idx];
      ctx.save();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4 * dpr;
      ctx.beginPath(); ctx.arc(r.X(pl.p.x), r.Y(pl.p.y), r.L(3.4), 0, 7); ctx.stroke();
      ctx.setLineDash([r.L(.4), r.L(.4)]);
      ctx.beginPath(); ctx.arc(r.X(pl.p.x), r.Y(pl.p.y), r.L(4.4), 0, 7); ctx.stroke();
      ctx.restore();
    }
    /* B2: reitti korostetulle ehdokkaalle */
    if (hover && req.plans[hover.idx]) {
      const pl = req.plans[hover.idx];
      const pts = planPath(ship, pl.m, pl.p);
      ctx.save();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2 * dpr; ctx.globalAlpha = .85; ctx.setLineDash([r.L(1), r.L(.6)]);
      ctx.beginPath(); pts.forEach(([x, y], k) => { if (k === 0) ctx.moveTo(r.X(x), r.Y(y)); else ctx.lineTo(r.X(x), r.Y(y)); }); ctx.stroke();
      ctx.restore();
    }
    const quick = quickOptions(req);
    // tavalliset ensin, ehdotus ja korostettu päälle
    rows.sort((a, b) => (a.teacher || (hover && hover.idx === a.i) ? 1 : 0) - (b.teacher || (hover && hover.idx === b.i) ? 1 : 0));
    for (const row of rows) {
      const p = row.pl.p, m = row.pl.m;
      const x = r.X(p.x), y = r.Y(p.y);
      const col = orderColor(m.order);
      const isT = row.teacher, isH = hover && hover.idx === row.i;
      ctx.globalAlpha = isH ? 1 : (isT ? .95 : .5);
      ctx.strokeStyle = col; ctx.lineWidth = (isH || isT ? 1.6 : .8) * dpr;
      ctx.setLineDash(isT || isH ? [] : [r.L(.5), r.L(.7)]);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(x, y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.save();
      ctx.translate(x, y); ctx.rotate(p.heading);
      const L = r.L(isH || isT ? 2.3 : 1.7);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(L, 0); ctx.lineTo(-L * .65, L * .6); ctx.lineTo(-L * .3, 0); ctx.lineTo(-L * .65, -L * .6); ctx.closePath(); ctx.fill();
      if (p.offTable) { ctx.strokeStyle = '#ff4d4d'; ctx.lineWidth = 1.5 * dpr; ctx.beginPath(); ctx.arc(0, 0, r.L(2.2), 0, 7); ctx.stroke(); }
      ctx.restore();
      if (isT) {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4 * dpr;
        ctx.beginPath(); ctx.arc(x, y, r.L(2.8), 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, r.L(3.4), 0, 7); ctx.stroke();
      }
      if (isH) {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2 * dpr;
        ctx.beginPath(); ctx.arc(x, y, r.L(3.0), 0, 7); ctx.stroke();
      }
      if (isT || isH) {
        ctx.globalAlpha = 1;
        const txt = (isT ? '★ ' : '') + row.d.text.replace(' · LEAVES THE TABLE', ' ⚠') + nearestEnemyText(req.ship, p);
        const tw = ctx.measureText(txt).width;
        ctx.fillStyle = 'rgba(5,7,13,.8)';
        ctx.fillRect(x + r.L(3.6), y - 12 * dpr, tw + 8 * dpr, 16 * dpr);
        ctx.fillStyle = isH ? '#fff' : col;
        ctx.fillText(txt, x + r.L(3.6) + 4 * dpr, y);
      }
    }
    /* B2: top-5 numerot haamujen viereen (näppäimet 1–5) */
    ctx.globalAlpha = 1;
    ctx.font = '700 ' + (10 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    quick.forEach((q, k) => {
      const x = r.X(q.pl.p.x), y = r.Y(q.pl.p.y);
      ctx.fillStyle = q.teacher ? '#ffd98a' : '#dfe9ff';
      ctx.fillRect(x - r.L(1.2) - 7 * dpr, y - r.L(3.2) - 12 * dpr, 14 * dpr, 13 * dpr);
      ctx.fillStyle = '#070a12';
      ctx.fillText(String(k + 1), x - r.L(1.2) - 4 * dpr, y - r.L(3.2) - 2 * dpr);
    });
  } else if (req.type === 'target' || req.type === 'torpedo' || req.type === 'craft') {
    /* kierros 4: ampujan etäisyys jokaiseen ehdokkaaseen (cm) ja tämän aseen kaari + kantama */
    const sh = req.ship, w0 = req.weapon;
    ctx.save();
    if (req.type === 'target' && w0) {
      const rng = sh.weaponRange(w0);
      const SEC = { F: [-45, 45], L: [-135, -45], R: [45, 135], A: [135, 225], LFR: [-135, 135], LF: [-135, 45], FR: [-45, 135] };
      const sec = SEC[w0.arc] || null;
      ctx.translate(r.X(sh.px), r.Y(sh.py)); ctx.rotate(sh.pheading);
      ctx.fillStyle = 'rgba(255,226,138,.06)'; ctx.strokeStyle = 'rgba(255,226,138,.55)'; ctx.lineWidth = 1.4 * dpr;
      ctx.beginPath();
      if (sec) { ctx.moveTo(0, 0); ctx.arc(0, 0, r.L(rng), sec[0] * Math.PI / 180, sec[1] * Math.PI / 180); ctx.closePath(); }
      else ctx.arc(0, 0, r.L(rng), 0, 7);
      ctx.fill(); ctx.stroke();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = 'rgba(255,226,138,.9)'; ctx.font = (10 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
      const lab = weaponName(w0) + ' · ' + rng + ' cm';
      ctx.fillText(lab, r.X(sh.px) + r.L(2.6), r.Y(sh.py) + r.L(4.2) + 12 * dpr);
    }
    ctx.restore();
    ctx.save();
    ctx.font = (10 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    req.cands.forEach((c) => {
      const x1 = r.X(sh.px), y1 = r.Y(sh.py), x2 = r.X(c.px), y2 = r.Y(c.py);
      ctx.strokeStyle = 'rgba(255,226,138,.35)'; ctx.lineWidth = 1 * dpr; ctx.setLineDash([3 * dpr, 4 * dpr]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
      const t = Math.hypot(c.x - sh.x, c.y - sh.y).toFixed(0) + ' cm';
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, tw = ctx.measureText(t).width;
      ctx.fillStyle = 'rgba(5,7,13,.8)'; ctx.fillRect(mx - tw / 2 - 3 * dpr, my - 9 * dpr, tw + 6 * dpr, 13 * dpr);
      ctx.fillStyle = '#ffe28a'; ctx.textAlign = 'center'; ctx.fillText(t, mx, my + 1 * dpr); ctx.textAlign = 'left';
    });
    ctx.restore();
    req.cands.forEach((c, i) => {
      const x = r.X(c.px), y = r.Y(c.py);
      const isT = i === req.teacherIdx, isH = hover && hover.idx === i;
      ctx.globalAlpha = 1;
      ctx.strokeStyle = isH ? '#fff' : (isT ? '#ffd98a' : '#ff8a5c');
      ctx.lineWidth = (isH || isT ? 2.2 : 1.4) * dpr;
      ctx.setLineDash(isT || isH ? [] : [r.L(.7), r.L(.5)]);
      ctx.beginPath(); ctx.arc(x, y, r.L(3.2), 0, 7); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(5,7,13,.85)';
      ctx.fillRect(x + r.L(2.6), y - r.L(5.2), 18 * dpr, 15 * dpr);
      ctx.fillStyle = isT ? '#ffd98a' : '#fff';
      ctx.font = '700 ' + (11 * dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillText((i + 1) + (isT ? '★' : ''), x + r.L(2.6) + 3 * dpr, y - r.L(5.2) + 11.5 * dpr);
    });
    if (req.type === 'torpedo') {
      // keulakaari 42° ja kantama 2,2 × nopeus
      const s = req.ship, w = req.weapon;
      ctx.save(); ctx.translate(r.X(s.px), r.Y(s.py)); ctx.rotate(s.pheading);
      ctx.strokeStyle = 'rgba(255,160,90,.45)'; ctx.lineWidth = 1 * dpr; ctx.setLineDash([r.L(.8), r.L(.6)]);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r.L(w.speed * 2.2), -42 * Math.PI / 180, 42 * Math.PI / 180); ctx.closePath(); ctx.stroke();
      ctx.restore();
    }
  } else if (req.type === 'board' || req.type === 'ram' || req.type === 'brace') {
    const s = req.ship;
    const other = req.type === 'brace' ? (req.attacker && req.attacker.px != null ? req.attacker : null) : req.target;
    ctx.globalAlpha = 1;
    ctx.strokeStyle = req.type === 'brace' ? '#7fd6ff' : '#ff8a5c'; ctx.lineWidth = 2 * dpr;
    ctx.beginPath(); ctx.arc(r.X(s.px), r.Y(s.py), r.L(3.2), 0, 7); ctx.stroke();
    if (other) {
      ctx.setLineDash([r.L(.8), r.L(.6)]);
      ctx.beginPath(); ctx.moveTo(r.X(s.px), r.Y(s.py)); ctx.lineTo(r.X(other.px), r.Y(other.py)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(r.X(other.px), r.Y(other.py), r.L(2.6), 0, 7); ctx.stroke();
    }
  }
  ctx.restore();
}

/** " · 23 cm to Terror" — lähimmän vihollisen etäisyys loppuasemasta (kierros 4). */
function nearestEnemyText(ship, p) {
  const g = peli.game;
  let best = null, bd = Infinity;
  for (const e of g.enemiesOf(ship)) { const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < bd) { bd = d; best = e; } }
  return best ? ' · ' + bd.toFixed(0) + ' cm to ' + best.short : '';
}
function nearestPlan(req, cm) {
  let best = null, bd = Math.max(2.2, 10 / renderer.s * renderer.dpr);
  for (const row of visiblePlans(req)) {
    const d = Math.hypot(row.pl.p.x - cm.x, row.pl.p.y - cm.y);
    if (d < bd) { bd = d; best = row.i; }
  }
  return best;
}
/** Samaan loppupisteeseen päättyvät ehdokkaat: "ei käskyä" ja "Lukitus" samalla
    matkalla, ja risteilijän 10 cm:n liikkeet, joissa käännös tehdään vasta
    lopussa (sama piste, eri suunta). Valikko erottaa ne. */
function plansAt(req, idx) {
  const p = req.plans[idx].p;
  return visiblePlans(req).filter(row => Math.hypot(row.pl.p.x - p.x, row.pl.p.y - p.y) < 0.6).map(row => row.i);
}
function showPickMenu(req, idxs, clientX, clientY) {
  hidePickMenu();
  const menu = document.createElement('div');
  menu.id = 'pickMenu';
  const wrap = $('tableWrap').getBoundingClientRect();
  menu.style.left = Math.min(wrap.width - 260, Math.max(0, clientX - wrap.left + 8)) + 'px';
  menu.style.top = Math.min(wrap.height - 40 * idxs.length - 24, Math.max(0, clientY - wrap.top + 8)) + 'px';
  let h = '<div class="pm-head">Same end position — pick the order</div>';
  for (const i of idxs) {
    const pl = req.plans[i], d = P.describePlan(pl.m, pl.p, req.ship);
    h += '<div class="cand' + (i === req.teacherIdx ? ' teacher' : '') + '" data-idx="' + i + '"><span class="sym" style="color:' + orderColor(pl.m.order) + '">' +
      (pl.m.order ? ORDERS[pl.m.order].sym : '·') + '</span><span class="txt">' + esc(d.orderName) + (i === req.teacherIdx ? ' <span class="star">★</span>' : '') +
      '<small>' + esc(d.text) + '</small></span><span class="sc">' + Math.round(pl.score) + '</span></div>';
  }
  menu.innerHTML = h;
  for (const row of menu.querySelectorAll('.cand')) {
    const i = Number(row.dataset.idx);
    row.onclick = (ev) => { ev.stopPropagation(); hidePickMenu(); flashAt(req.plans[i].p.x, req.plans[i].p.y); choose(i); };
    row.onmouseenter = () => { hover = { idx: i }; };
  }
  $('tableWrap').appendChild(menu);
}
function hidePickMenu() { const m = $('pickMenu'); if (m) m.remove(); }
/** Lähin laillinen loppuasema mihin tahansa pisteeseen (klikkaus tyhjään kohtaan). */
function snapPlan(req, cm) {
  let best = null, bd = Infinity;
  for (const row of visiblePlans(req)) {
    const d = Math.hypot(row.pl.p.x - cm.x, row.pl.p.y - cm.y);
    if (d < bd) { bd = d; best = row.i; }
  }
  return best;
}
function clearMovePreview() { movePreview = null; renderHint(); }
let dragState = null;             // { x, y, moved } — raahaus = pan
function canvasClick(e) {
  if (!peli || !peli.game) return;
  if (ruler.on) return;                                   // viivoitintila: klikkaus mittaa, ei valitse
  if (dragState && dragState.moved) { dragState = null; return; }   // raahauksen päätteeksi ei valintaa
  hidePickMenu();
  const cm = renderer.toCm(e.clientX, e.clientY);
  const req = peli.state === 'input' ? peli.pending : null;
  if (req && req.type === 'move') {
    const i = nearestPlan(req, cm);
    if (i != null) {
      flashAt(req.plans[i].p.x, req.plans[i].p.y);
      const same = plansAt(req, i);
      if (same.length > 1) showPickMenu(req, same, e.clientX, e.clientY);
      else choose(i);
      return;
    }
    /* tyhjä kohta: lähin laillinen loppuasema esikatseluun; sama kohta uudelleen tai Enter vahvistaa */
    const s0 = renderer.hitTest(peli.game, cm);
    if (!s0) {
      const j = snapPlan(req, cm);
      if (j != null) {
        if (movePreview && movePreview.idx === j) { flashAt(req.plans[j].p.x, req.plans[j].p.y); movePreview = null; choose(j); return; }
        movePreview = { idx: j }; hover = { idx: j };
        renderHint();
        return;
      }
    }
  }
  const s = renderer.hitTest(peli.game, cm);
  if (req && (req.type === 'target' || req.type === 'torpedo' || req.type === 'craft') && s) {
    const i = req.cands.indexOf(s);
    if (i >= 0) { flashAt(s.px, s.py); choose(i); return; }
  }
  renderer.selected = s ? (renderer.selected === s.id ? null : s.id) : null;
  renderFleets();
}
function canvasMove(e) {
  if (!peli || !peli.game) return;
  if (ruler.on && ruler.drag) { ruler.b = rulerPoint(renderer.toCm(e.clientX, e.clientY)); return; }
  if (dragState) {
    const dx = e.clientX - dragState.x, dy = e.clientY - dragState.y;
    if (dragState.moved || Math.hypot(dx, dy) > 5) {
      dragState.moved = true;
      renderer.panBy(dx, dy); renderer.follow = false; syncFollowUI();
      dragState.x = e.clientX; dragState.y = e.clientY;
      return;
    }
  }
  const cm = renderer.toCm(e.clientX, e.clientY);
  const sh = renderer.hitTest(peli.game, cm);
  renderer.hoverId = sh ? sh.id : null;
  if (peli.state !== 'input') return;
  const req = peli.pending;
  let h = null;
  if (req.type === 'move') { const i = nearestPlan(req, cm); if (i != null) h = { idx: i }; else if (movePreview) h = { idx: movePreview.idx }; }
  else if (req.type === 'target' || req.type === 'torpedo' || req.type === 'craft') {
    const i = sh ? req.cands.indexOf(sh) : -1; if (i >= 0) h = { idx: i };
  }
  const changed = (h ? h.idx : null) !== (hover ? hover.idx : null);
  hover = h;
  if (changed) {
    /* korostus listassa ilman vieritystä (ei vieritystä vastoin käyttäjää) */
    for (const row of $('decision').querySelectorAll('.cand[data-idx]')) {
      row.classList.toggle('hover', !!hover && Number(row.dataset.idx) === hover.idx);
    }
  }
}
function canvasWheel(e) {
  if (!peli || !peli.game) return;
  e.preventDefault();
  renderer.zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.2 : 1 / 1.2);
  renderer.follow = false; syncFollowUI();
}
function syncFollowUI() {
  const b = $('btnFollow'); if (b) b.classList.toggle('on', !!renderer.follow);
}
/** FE: kohdista päättävään alukseen, jos pelaaja ei ole itse zoomannut tai siirtänyt näkymää. */
function autoFocus(req) {
  if (!renderer.follow || !peli || !peli.game) return;
  const g = peli.game;
  if (g.tableSize.w <= 100) { renderer.fitView(); return; }
  renderer.focusOn(req.ship.x, req.ship.y, 1.7);
}

/* ================================================================= init */
window.addEventListener('DOMContentLoaded', () => {
  renderer = makeRenderer($('table'));
  renderer.resize();
  initSetup();

  $('btnSetup').onclick = showSetup;
  $('btnUndo').onclick = undo;
  $('btnSave').onclick = saveFile;
  $('btnLoad').onclick = () => $('fileLoad').click();
  $('fileLoad').onchange = (e) => { loadFile(e.target.files[0]); e.target.value = ''; };
  $('btnSkip').onclick = skipAnimation;
  $('speed').oninput = (e) => { speed = Number(e.target.value); $('speedVal').textContent = speed + '/s'; };
  $('arcs').onchange = (e) => { renderer.showArcs = e.target.checked; };
  /* kierros 4: näkymäasetukset muistetaan */
  try { Object.assign(view, JSON.parse(localStorage.getItem(LS_VIEW) || '{}') || {}); } catch (e) {}
  const saveView = () => { try { localStorage.setItem(LS_VIEW, JSON.stringify(view)); } catch (e) {} };
  $('shotsChk').checked = !!view.shots; $('gridChk').checked = !!view.grid; $('phaseStep').checked = !!view.phaseStep;
  $('shotsChk').onchange = (e) => { view.shots = e.target.checked; saveView(); };
  $('gridChk').onchange = (e) => { view.grid = e.target.checked; saveView(); };
  $('phaseStep').onchange = (e) => {
    view.phaseStep = e.target.checked; saveView();
    if (!view.phaseStep && phasePause && peli && peli.state === 'running') continuePhase(); else if (peli) renderDecision();
  };
  $('btnRuler').onclick = () => setRuler(!ruler.on);
  $('endUndo').onclick = undo;
  $('endSame').onclick = restartSameSeed;
  $('endNew').onclick = showSetup;
  $('endReview').onclick = reviewGame;
  $('endRematch').onclick = rematchSwapped;
  $('endClose').onclick = () => $('end').classList.add('hidden');
  $('logBigger').onclick = () => { const f = parseFloat(getComputedStyle($('log')).fontSize) || 11.5; $('log').style.fontSize = Math.min(20, f + 1) + 'px'; };
  $('logSmaller').onclick = () => { const f = parseFloat(getComputedStyle($('log')).fontSize) || 11.5; $('log').style.fontSize = Math.max(9, f - 1) + 'px'; };

  const table = $('table');
  table.addEventListener('click', canvasClick);
  table.addEventListener('pointermove', canvasMove);
  table.addEventListener('pointerleave', () => { hover = movePreview ? { idx: movePreview.idx } : null; renderer.hoverId = null; dragState = null; });
  table.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    if (ruler.on && peli && peli.game) { ruler.a = rulerPoint(renderer.toCm(e.clientX, e.clientY)); ruler.b = ruler.a; ruler.drag = true; return; }
    dragState = { x: e.clientX, y: e.clientY, moved: false };
  });
  table.addEventListener('pointerup', () => { if (ruler.drag) { ruler.drag = false; return; } if (dragState && !dragState.moved) dragState = null; });
  table.addEventListener('wheel', canvasWheel, { passive: false });
  $('btnFit').onclick = () => { renderer.fitView(); renderer.follow = false; syncFollowUI(); };
  $('btnFollow').onclick = () => { renderer.follow = !renderer.follow; syncFollowUI(); if (renderer.follow && peli && peli.state === 'input') autoFocus(peli.pending); else if (!renderer.follow) renderer.fitView(); };
  syncFollowUI();

  document.addEventListener('keydown', (e) => {
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') { if (e.key === 'Enter' && !$('setup').classList.contains('hidden')) $('suStart').click(); return; }
    if (!$('setup').classList.contains('hidden')) {
      if (e.key === 'Escape' && peli) $('setup').classList.add('hidden');
      else if (e.key === 'Enter') $('suStart').click();
      return;
    }
    if (!$('import').classList.contains('hidden')) {
      if (e.key === 'Escape') $('import').classList.add('hidden');
      return;
    }
    if (!$('builder').classList.contains('hidden')) {
      if (e.key === 'Escape') $('builder').classList.add('hidden');
      return;
    }
    if (!$('end').classList.contains('hidden')) {
      if (e.key === 'Escape') $('end').classList.add('hidden');
      else if (e.key === 'z' || e.key === 'Z') undo();
      return;
    }
    if (!peli) return;
    if (e.key === 'r' || e.key === 'R') { setRuler(!ruler.on); e.preventDefault(); return; }
    if ((e.key === 'l' || e.key === 'L') && peli.state === 'input' && peli.pending.type === 'move' && peli.pending.reload) {
      reloadArm = !reloadArm; filterOrder = reloadArm ? 'none' : 'all'; hover = null; renderDecision(); renderHint(); e.preventDefault(); return;
    }
    if (e.key === 'Escape' && (ruler.a || ruler.on)) { setRuler(false); e.preventDefault(); return; }
    if (e.key === 'Enter') {
      if (peli.state === 'input') choose(movePreview && peli.pending.type === 'move' ? movePreview.idx : P.suggestion(peli.pending));
      else if (peli.state === 'running' && phasePause && !playing) continuePhase();
      else if (peli.state === 'running') skipAnimation();
      e.preventDefault();
    } else if (/^[1-9]$/.test(e.key) && peli.state === 'input') {
      /* B2/B3: numeronäppäimet: liike → top-5, kohde/torpedot/koneet → ehdokas n */
      const req = peli.pending, d = Number(e.key);
      if (req.type === 'move') { const q = quickOptions(req)[d - 1]; if (q) { flashAt(q.pl.p.x, q.pl.p.y); choose(q.i); } }
      else if (req.cands && d <= req.cands.length) { const c = req.cands[d - 1]; flashAt(c.px, c.py); choose(d - 1); }
      e.preventDefault();
    } else if ((e.key === 'h' || e.key === 'H') && peli.state === 'input' && peli.pending.type === 'torpedo') {
      choose('hold'); e.preventDefault();
    } else if ((e.key === 'a' || e.key === 'A') && peli.state === 'input') { finishPhase(); e.preventDefault(); }
    else if (e.key === 'Escape' && movePreview) { clearMovePreview(); e.preventDefault(); }
    else if (e.key === 'z' || e.key === 'Z' || e.key === 'Escape' || e.key === 'Backspace') { undo(); e.preventDefault(); }
    else if (e.key === ' ') {
      if (peli.state === 'running' && phasePause && !playing) continuePhase();
      else if (peli.state === 'running') { playing = !playing; renderHint(); }
      e.preventDefault();
    } else if (e.key === 'ArrowRight' && peli.state === 'running' && !playing) {
      const r = peli.step(); if (r !== 'beat') onStop(); else syncLive();
      e.preventDefault();
    }
  });

  // automaattiset päätökset: esiasetukset (B5) + valintaruudut (custom).
  // Uudelle käyttäjälle oletus on Normal (brace < 1 + seuraajat): ensimmäinen kysymys ei saa
  // olla Brace odotetulla vahingolla 0,0 ("all user input is error").
  try {
    const raw = localStorage.getItem(LS_AUTO);
    auto = raw == null ? Object.assign({}, AUTO_PRESETS.normal) : (JSON.parse(raw) || {});
  } catch (e) { auto = Object.assign({}, AUTO_PRESETS.normal); }
  const saveAuto = () => { try { localStorage.setItem(LS_AUTO, JSON.stringify(auto)); } catch (e) {} };
  const syncAutoUI = () => {
    for (const cb of document.querySelectorAll('#autos input[data-auto]')) cb.checked = !!auto[cb.dataset.auto];
    const active = Object.keys(AUTO_PRESETS).find(k => {
      const p = AUTO_PRESETS[k];
      const keys = new Set([...Object.keys(p), ...Object.keys(auto)]);
      return [...keys].every(x => !!p[x] === !!auto[x]);
    }) || 'custom';
    for (const b of document.querySelectorAll('#autos button[data-preset]')) b.classList.toggle('on', b.dataset.preset === active);
    const tm = targetMode();
    for (const b of document.querySelectorAll('#segTarget button[data-tmode]')) b.classList.toggle('on', b.dataset.tmode === tm);
  };
  window.__syncAutoUI = syncAutoUI;
  for (const b of document.querySelectorAll('#segTarget button[data-tmode]')) b.onclick = () => setTargetMode(b.dataset.tmode);
  for (const b of document.querySelectorAll('#autos button[data-preset]')) {
    b.onclick = () => { auto = Object.assign({}, AUTO_PRESETS[b.dataset.preset] || {}); saveAuto(); syncAutoUI(); stopSpec(); renderDecision(); };
  }
  for (const cb of document.querySelectorAll('#autos input[data-auto]')) {
    cb.onchange = () => { auto[cb.dataset.auto] = cb.checked; saveAuto(); syncAutoUI(); stopSpec(); renderDecision(); };
  }
  syncAutoUI();

  window.addEventListener('resize', () => renderer.resize());
  schedule(loop);
});

/* Pieni rajapinta testeille ja laajennuksille (ei käytetä sisäisesti). */
window.BFGPelaaUI = {
  get peli() { return peli; },
  get renderer() { return renderer; },
  choose, undo, skipAnimation, startGame, showSetup, finishPhase, rewindTo, continuePhase, setRuler, setTargetMode,
  get phasePause() { return phasePause; }, get view() { return view; }, get ruler() { return ruler; },
  latency, get specReady() { return !!(spec && spec.ready); }, setSpec(on) { specEnabled = !!on; if (!on) stopSpec(); }, runSpecNow,
};
})();
