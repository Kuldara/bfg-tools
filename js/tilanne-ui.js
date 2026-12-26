/* ==========================================================================
   tilanne-ui.js — tilannepöydän käyttöliittymä

   Totuuden lähde on `tilanne`-olio: se on täsmälleen se JSON joka
   tallennetaan levylle ja jonka engine.js ottaa vastaan `opts.scenario`ina.
   Jokaisen muokkauksen jälkeen siitä rakennetaan uusi Game, joka piirretään
   ja analysoidaan. Rakentaminen ei kuluta noppaa eikä pelaa mitään, joten
   sen tekeminen sadasti sekunnissa on ilmaista — ja se takaa, ettei
   editorin näkymä voi ajautua eri tilaan kuin sääntömoottori.
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const E = window.BFGEngine;
const T = window.BFGTilanne;
const { PROFILES, sideView, FLEET_CATALOG, ORDERS, CRITICALS, MECHANICUS_GIFTS,
        TERRAIN_PRESETS, SIZES, R2D, D2R, dist } = B;
const $ = (id) => document.getElementById(id);
const AVAIN = 'bfgTilanneV1';

/* ------------------------------------------------------------------ tila */
let tilanne = null;          // muokattava tilannekuva (kulmat asteina)
let game = null;             // tilanteesta rakennettu pelitila, piirtoa ja analyysiä varten
let renderer = null;
let valittu = null;          // indeksi tilanne.ships-taulukkoon
let valittuMaasto = null;    // indeksi tilanne.terrain-taulukkoon
let tyokalu = 'valitse';
let raahaus = null;
let naytaMitat = false;
let pelaa = null;            // { game, iter, beat, done, raja, loki }

const KRIITTISET = ['dorsal', 'starboard', 'port', 'prow', 'engine', 'fire', 'thrusters', 'bridge', 'shields'];
const KRIT_NIMI = {};
for (const r of Object.keys(CRITICALS)) KRIT_NIMI[CRITICALS[r].key] = CRITICALS[r];
const GIFT_LISTA = Object.keys(MECHANICUS_GIFTS).map(r => MECHANICUS_GIFTS[r]);

const MAASTO_NIMI = {
  asteroid: 'Asteroidikenttä', gas: 'Kaasupilvi', planet: 'Planeetta',
  moon: 'Kuu', rift: 'Warp rift', sun: 'Aurinko'
};
const MAASTO_OLETUS = {
  asteroid: { rx: 9, ry: 5 }, gas: { rx: 8, ry: 6 }, planet: { rx: 7, ry: 7, gravity: 6 },
  moon: { rx: 3.5, ry: 3.5, gravity: 4 }, rift: { rx: 6, ry: 5 }, sun: { rx: 10, ry: 10 }
};

/* ============================================================== MALLITILAT */

function tyhjaTilanne() {
  return {
    version: 1,
    name: 'Uusi tilanne',
    notes: '',
    table: { w: 90, h: 60, zone: 15 },
    turn: 1, first: 'A', active: 'A', phase: 'move',
    maxTurns: 8,
    skills: { A: 100, B: 100 },
    seed: 1337,
    terrain: [], blast: [], ships: [], ordnance: []
  };
}

/** Esimerkki on tarkoituksella keskeneräinen taistelu eikä pystytys:
    juuri sellaisen replikoimiseen työkalu on tehty. */
function esimerkkiTilanne() {
  return {
    version: 1,
    name: 'Vuoro 3 — orkit kääntyvät kylkeen',
    notes: 'Gothic otti torpedoja keulaan ja on crippled. Dictator on ladannut bayt tyhjiksi. ' +
      'Orkit yrittävät saada heavy gunzit kantamaan ennen kuin AdMech pääsee ulos.',
    table: { w: 90, h: 60, zone: 15 },
    turn: 3, first: 'B', active: 'A', phase: 'move',
    maxTurns: 8,
    skills: { A: 100, B: 100 },
    seed: 1337,
    terrain: [
      { type: 'asteroid', name: 'Asteroidikenttä', x: 44, y: 36, rx: 10, ry: 5, angle: -0.2 },
      { type: 'moon', name: 'Kuu', x: 22, y: 48, rx: 3.5, ry: 3.5, angle: 0, gravity: 4 }
    ],
    blast: [{ x: 37, y: 21 }, { x: 39, y: 24 }, { x: 35, y: 24 }],
    ships: [
      { key: 'gothic', fleet: 'A', x: 34, y: 20, heading: 110, hits: 4, ld: 8,
        orders: 'lock', crits: ['fire'], gift: 'gyro', damage: { B: 4 } },
      { key: 'dictator', fleet: 'A', x: 28, y: 33, heading: 80, hits: 7, ld: 9,
        bayLoaded: false, gift: 'engines', damage: { B: 1 } },
      { key: 'kroozerGunz', fleet: 'B', x: 50, y: 25, heading: 250, hits: 6, ld: 7,
        damage: { A: 4 } },
      { key: 'kroozerTorp', fleet: 'B', x: 56, y: 41, heading: 235, hits: 10, ld: 6,
        torpLoaded: false },
      { key: 'terror', fleet: 'B', x: 60, y: 26, heading: 215, hits: 8, ld: 8,
        damage: { A: 4 } }
    ],
    ordnance: [
      { kind: 'torp', fleet: 'B', owner: 3, x: 46, y: 39, heading: 215, speed: 30, str: 6 }
    ]
  };
}

/* ================================================================ RAKENNUS */

/** Rakentaa pelitilan nykyisestä tilanteesta. Kutsutaan jokaisen muutoksen
    jälkeen; ei kuluta noppaa eikä pelaa mitään. */
function rakenna() {
  try {
    game = new E.Game(tilanne.seed >>> 0, {
      scenario: tilanne,
      headless: false,
      maxTurns: tilanne.maxTurns || 8,
      skills: tilanne.skills
    });
    return true;
  } catch (e) {
    virhe('Tilanteen rakentaminen epäonnistui: ' + e.message);
    return false;
  }
}

function virhe(teksti) {
  $('statusrivi').innerHTML = '<b style="color:#ff6b6b">' + esc(teksti) + '</b>';
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function n1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
function pros(v) { return Math.round(v * 100) + ' %'; }

/* ================================================================== PIIRTO */

function piirra() {
  if (!game || !renderer) return;
  renderer.selected = (valittu != null && game.ships[valittu]) ? game.ships[valittu].id : null;
  renderer.draw(game, 0);
  if (naytaMitat && valittu != null && game.ships[valittu]) piirraMitat(game.ships[valittu]);
  if (valittuMaasto != null) korostaMaasto(valittuMaasto);
}

/** Kantamarenkaat valitusta aluksesta: 15 / 30 / 45 cm ovat ne etäisyydet
    joilla gunnery-sarake ja useimmat kantamat vaihtuvat. */
function piirraMitat(s) {
  const ctx = renderer.ctx;
  ctx.save();
  ctx.lineWidth = Math.max(1, renderer.dpr);
  for (const r of [15, 30, 45]) {
    ctx.beginPath();
    ctx.arc(renderer.X(s.x), renderer.Y(s.y), renderer.L(r), 0, Math.PI * 2);
    ctx.strokeStyle = r === 15 ? 'rgba(122,211,154,.35)' : r === 30 ? 'rgba(159,212,232,.25)' : 'rgba(159,212,232,.14)';
    ctx.setLineDash([5 * renderer.dpr, 5 * renderer.dpr]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(159,212,232,.55)';
    ctx.font = (10 * renderer.dpr) + 'px ui-monospace,monospace';
    ctx.fillText(r + ' cm', renderer.X(s.x) + renderer.L(r) + 3 * renderer.dpr, renderer.Y(s.y) - 2 * renderer.dpr);
  }
  // etäisyysviivat vihollisiin
  for (const e of game.enemiesOf(s)) {
    ctx.beginPath();
    ctx.moveTo(renderer.X(s.x), renderer.Y(s.y));
    ctx.lineTo(renderer.X(e.x), renderer.Y(e.y));
    ctx.strokeStyle = 'rgba(159,212,232,.18)';
    ctx.stroke();
    const mx = (renderer.X(s.x) + renderer.X(e.x)) / 2, my = (renderer.Y(s.y) + renderer.Y(e.y)) / 2;
    ctx.fillStyle = 'rgba(215,224,244,.75)';
    ctx.fillText(Math.round(dist(s, e)) + '', mx, my);
  }
  ctx.restore();
}

function korostaMaasto(i) {
  const t = tilanne.terrain[i];
  if (!t) return;
  const ctx = renderer.ctx;
  ctx.save();
  ctx.translate(renderer.X(t.x), renderer.Y(t.y));
  ctx.rotate(t.angle || 0);
  ctx.beginPath();
  ctx.ellipse(0, 0, renderer.L(t.rx), renderer.L(t.ry), 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#57b6d6';
  ctx.lineWidth = 2 * renderer.dpr;
  ctx.setLineDash([6 * renderer.dpr, 4 * renderer.dpr]);
  ctx.stroke();
  ctx.restore();
}

/* ============================================================ PÄIVITYSKETJU */

/** Yksi paikka josta kaikki näkyvä johdetaan. */
function paivita() {
  if (!rakenna()) return;
  piirra();
  paivitaYla();
  paivitaAluslista();
  paivitaMuokkaus();
  paivitaAnalyysi();
  paivitaLlm();
  paivitaStatus();
  tallennaPaikallisesti();
}

function paivitaYla() {
  $('vuoro').value = tilanne.turn;
  $('vaihe').value = tilanne.phase;
  $('aktiivinen').value = tilanne.active;
  $('siemen').value = tilanne.seed;
  $('poytaW').value = tilanne.table.w;
  $('poytaH').value = tilanne.table.h;
  $('simTaitoA').value = tilanne.skills.A;
  $('simTaitoO').value = tilanne.skills.B;
  $('simVuorot').value = tilanne.maxTurns;
  const ad = tilanne.ships.filter(s => s.fleet === 'A').length;
  const ork = tilanne.ships.filter(s => s.fleet === 'B').length;
  $('tilanneInfo').textContent = tilanne.name + ' · vuoro ' + tilanne.turn + ' · ' +
    sideView(tilanne.active).short + ' vuorossa · ' + ad + ' ' + sideView('A').short + '- ja ' + ork + ' ' + sideView('B').short + '-alusta · ' +
    tilanne.table.w + ' × ' + tilanne.table.h + ' cm';
}

function paivitaStatus(lisa) {
  if (!game) return;
  const osat = [];
  osat.push('<b>VP</b> ' + sideView('A').short + ' ' + game.vp.A + ' — ' + sideView('B').short + ' ' + game.vp.B);
  osat.push('<b>' + game.ships.filter(s => !s.dead).length + '</b> alusta');
  osat.push('<b>' + tilanne.blast.length + '</b> blast');
  osat.push('<b>' + tilanne.terrain.length + '</b> maastokappaletta');
  if (valittu != null && game.ships[valittu]) {
    const s = game.ships[valittu];
    osat.push('<b>' + esc(s.short) + '</b> (' + n1(s.x) + ', ' + n1(s.y) + ') ' +
      Math.round(s.heading * R2D) + '° · ' + s.hits + '/' + s.hitsMax + ' hits');
  }
  if (lisa) osat.push(lisa);
  $('statusrivi').innerHTML = osat.join(' &nbsp;·&nbsp; ');
}

/* ============================================================== ALUSLISTA */

function paivitaAluslista() {
  const el = $('aluslista');
  if (!tilanne.ships.length) {
    el.innerHTML = '<div class="tyhja">Ei aluksia. Lisää ensimmäinen yltä.</div>';
    return;
  }
  let h = '';
  tilanne.ships.forEach((s, i) => {
    const p = PROFILES[s.key];
    const gs = game && game.ships[i];
    const hits = gs ? gs.hits : s.hits;
    const max = p.hits;
    const crip = gs ? gs.crippled : (hits <= max / 2);
    const osuus = Math.max(0, Math.min(100, 100 * hits / max));
    const tila = [];
    if (s.hulk) tila.push('HYLKY');
    else if (crip) tila.push('<span class="crip">CRIPPLED</span>');
    if (s.orders) tila.push(ORDERS[s.orders].name);
    if (s.crits && s.crits.length) tila.push(s.crits.length + ' krit');
    h += '<div class="aluskortti ' + s.fleet + (i === valittu ? ' valittu' : '') + '" data-i="' + i + '">' +
      '<span class="tag">' + (p.type === 'Escort' ? 'E' : p.type === 'Battleship' ? 'BB' : 'C') + '</span>' +
      '<span><span class="nimi">' + esc(s.short || p.short) + '</span> ' +
      '<span class="tila">' + hits + '/' + max + (tila.length ? ' · ' + tila.join(' · ') : '') + '</span>' +
      '<span class="hpbar"><i class="' + (crip ? 'crip' : '') + '" style="width:' + osuus + '%"></i></span></span>' +
      '<button class="poista" data-poista="' + i + '" title="Poista pöydältä">✕</button>' +
      '</div>';
  });
  el.innerHTML = h;
  el.querySelectorAll('.aluskortti').forEach(k => {
    k.onclick = (ev) => {
      if (ev.target.dataset.poista != null) return;
      valittu = Number(k.dataset.i);
      valittuMaasto = null;
      paivita();
    };
  });
  el.querySelectorAll('[data-poista]').forEach(bt => {
    bt.onclick = (ev) => {
      ev.stopPropagation();
      poistaAlus(Number(bt.dataset.poista));
    };
  });
}

function poistaAlus(i) {
  // Kaikki indeksiviittaukset (boarding, kynnet, ordnancen omistaja/kohde,
  // CAP:n isäntä) siirtyvät samassa paikassa: tilanne.js removeScenarioShip.
  T.removeScenarioShip(tilanne, i);
  if (valittu === i) valittu = null;
  else if (valittu != null && valittu > i) valittu--;
  paivita();
}

/* ========================================================== ALUSLOMAKE */

function paivitaMuokkaus() {
  const el = $('alusMuokkaus');
  if (valittu == null || !tilanne.ships[valittu]) {
    el.innerHTML = valittuMaasto != null ? maastoLomake() :
      '<div class="tyhja">Valitse alus luettelosta tai pöydältä.</div>';
    if (valittuMaasto != null) sidoMaastoLomake();
    return;
  }
  const s = tilanne.ships[valittu];
  const p = PROFILES[s.key];
  const gs = game.ships[valittu];

  let h = '<div class="lomake"><div class="otsikko">' + esc(s.short || p.short) +
    '<small>' + esc(p.name) + ' · ' + p.type + ' · ' + p.points + ' p</small></div>';

  h += '<div class="kentat">';
  h += '<label>Nimi</label><input type="text" id="fNimi" value="' + esc(s.short || p.short) + '">';
  h += '<label>Sijainti x</label><input type="number" id="fX" step="0.5" value="' + s.x + '">';
  h += '<label>Sijainti y</label><input type="number" id="fY" step="0.5" value="' + s.y + '">';
  h += '<label>Suunta °</label><input type="number" id="fHdg" step="5" value="' + Math.round(s.heading) + '">';
  h += '<label>Vauriopisteet</label><input type="number" id="fHits" min="0" max="' + p.hits +
    '" value="' + s.hits + '"> ';
  h += '<label>Leadership</label><input type="number" id="fLd" min="1" max="10" value="' + s.ld + '">';
  h += '<label>Käsky</label><select id="fOrders"><option value="">— ei käskyä —</option>' +
    Object.keys(ORDERS).map(k => '<option value="' + k + '"' + (s.orders === k ? ' selected' : '') +
      '>' + ORDERS[k].name + '</option>').join('') + '</select>';
  if (s.fleet === 'A' && p.type !== 'Escort') {
    h += '<label>Mechanicus Gift</label><select id="fGift"><option value="">— ei lahjaa —</option>' +
      GIFT_LISTA.map(g => '<option value="' + g.key + '"' + (s.gift === g.key ? ' selected' : '') +
        '>' + g.name + '</option>').join('') + '</select>';
  }
  h += '</div>';

  h += '<div class="valintaruudut">';
  h += ruutu('fTorp', 'torpedot ladattu', s.torpLoaded !== false);
  h += ruutu('fBay', 'bayt ladattu', s.bayLoaded !== false);
  h += ruutu('fBrace', 'brace lukittu', !!s.braceLock);
  h += ruutu('fHulk', 'hylky', !!s.hulk);
  h += ruutu('fBlazing', 'palava', !!s.blazing);
  h += '</div>';

  h += '<h3 style="margin-top:12px">Kriittiset vauriot</h3><div class="valintaruudut">';
  for (const k of KRIITTISET) {
    const kelpaa = KRIT_NIMI[k].loc ? p.weapons.some(w => w.loc === KRIT_NIMI[k].loc) : true;
    if (!kelpaa) continue;
    h += ruutu('fKrit_' + k, KRIT_NIMI[k].name, (s.crits || []).indexOf(k) >= 0);
  }
  h += '</div>';

  h += '<h3 style="margin-top:12px">Vihollisen ansaitsemat voittopisteet</h3>';
  h += '<div class="kentat">';
  const vihu = s.fleet === 'A' ? 'B' : 'A';
  h += '<label>' + sideView(vihu).short + ' saanut</label><input type="number" id="fDmg" min="0" value="' +
    ((s.damage && s.damage[vihu]) || 0) + '">';
  h += '</div>';
  h += '<div class="vinkki">Tähän alukseen jo tehty vaurio, joka on kirjattu vihollisen voittopisteiksi. ' +
    'Tarvitaan vain jos haluat VP-laskennan jatkuvan oikein kesken taistelun.</div>';

  h += '</div>';

  // tilannekuva aluksesta moottorin silmin
  h += '<div class="tulos"><div class="pää"><b>Moottorin tulkinta</b>' +
    '<span class="luku">' + gs.hits + '/' + gs.hitsMax + '</span></div>' +
    '<div class="meta">kilvet ' + gs.shields() + '/' + gs.shieldsMax + ' · turretit ' + gs.turrets() +
    ' · Ld ' + gs.ld() + ' · nopeus ' + gs.speed() + ' cm · panssari ' +
    p.armour.front + '/' + p.armour.side + '/' + p.armour.rear +
    (gs.crippled ? ' · CRIPPLED' : '') + (gs.canTurn() ? '' : ' · ei voi kääntyä') + '</div></div>';

  el.innerHTML = h;
  sidoAlusLomake();
}

function ruutu(id, teksti, arvo) {
  return '<label><input type="checkbox" id="' + id + '"' + (arvo ? ' checked' : '') + '> ' + esc(teksti) + '</label>';
}

function sidoAlusLomake() {
  const s = tilanne.ships[valittu];
  const p = PROFILES[s.key];
  const luku = (id, kentta, min, max) => {
    const el = $(id);
    if (!el) return;
    el.onchange = () => {
      let v = Number(el.value);
      if (!Number.isFinite(v)) v = 0;
      if (min != null) v = Math.max(min, v);
      if (max != null) v = Math.min(max, v);
      s[kentta] = v;
      el.value = v;
      paivita();
    };
  };
  luku('fX', 'x', 0, tilanne.table.w);
  luku('fY', 'y', 0, tilanne.table.h);
  luku('fHits', 'hits', 0, p.hits);
  luku('fLd', 'ld', 1, 10);
  const hdg = $('fHdg');
  if (hdg) hdg.onchange = () => { s.heading = ((Number(hdg.value) % 360) + 360) % 360; paivita(); };
  const nimi = $('fNimi');
  if (nimi) nimi.onchange = () => { s.short = nimi.value.trim() || null; paivita(); };
  const ord = $('fOrders');
  if (ord) ord.onchange = () => { s.orders = ord.value || null; paivita(); };
  const gift = $('fGift');
  if (gift) gift.onchange = () => { s.gift = gift.value || null; paivita(); };
  const dmg = $('fDmg');
  if (dmg) dmg.onchange = () => {
    const vihu = s.fleet === 'A' ? 'B' : 'A';
    s.damage = s.damage || {};
    s.damage[vihu] = Math.max(0, Number(dmg.value) || 0);
    paivita();
  };
  const lippu = (id, kentta, kaanteinen) => {
    const el = $(id);
    if (!el) return;
    el.onchange = () => { s[kentta] = kaanteinen ? !el.checked : el.checked; paivita(); };
  };
  lippu('fTorp', 'torpLoaded');
  lippu('fBay', 'bayLoaded');
  lippu('fBrace', 'braceLock');
  lippu('fHulk', 'hulk');
  lippu('fBlazing', 'blazing');
  for (const k of KRIITTISET) {
    const el = $('fKrit_' + k);
    if (!el) continue;
    el.onchange = () => {
      s.crits = s.crits || [];
      const i = s.crits.indexOf(k);
      if (el.checked && i < 0) s.crits.push(k);
      if (!el.checked && i >= 0) s.crits.splice(i, 1);
      paivita();
    };
  }
}

/* ------------------------------------------------------------ maastolomake */

function maastoLomake() {
  const t = tilanne.terrain[valittuMaasto];
  if (!t) return '<div class="tyhja">—</div>';
  let h = '<div class="lomake"><div class="otsikko">' + esc(t.name || MAASTO_NIMI[t.type] || t.type) +
    '<small>maastokappale</small></div><div class="kentat">';
  h += '<label>x</label><input type="number" id="mX" step="1" value="' + Math.round(t.x) + '">';
  h += '<label>y</label><input type="number" id="mY" step="1" value="' + Math.round(t.y) + '">';
  h += '<label>Leveys (säde)</label><input type="number" id="mRx" step="0.5" min="0.5" value="' + t.rx + '">';
  h += '<label>Korkeus (säde)</label><input type="number" id="mRy" step="0.5" min="0.5" value="' + t.ry + '">';
  h += '<label>Kierto °</label><input type="number" id="mAng" step="5" value="' +
    Math.round((t.angle || 0) * R2D) + '">';
  h += '</div><div class="rivi" style="margin-top:9px"><button id="mPoista">✕ Poista kappale</button></div></div>';
  return h;
}

function sidoMaastoLomake() {
  const t = tilanne.terrain[valittuMaasto];
  if (!t) return;
  const luku = (id, kentta, muunna) => {
    const el = $(id);
    if (!el) return;
    el.onchange = () => {
      const v = Number(el.value);
      if (!Number.isFinite(v)) return;
      t[kentta] = muunna ? muunna(v) : v;
      paivita();
    };
  };
  luku('mX', 'x'); luku('mY', 'y');
  luku('mRx', 'rx', v => Math.max(0.5, v));
  luku('mRy', 'ry', v => Math.max(0.5, v));
  luku('mAng', 'angle', v => v * D2R);
  const po = $('mPoista');
  if (po) po.onclick = () => {
    tilanne.terrain.splice(valittuMaasto, 1);
    valittuMaasto = null;
    paivita();
  };
}

/* ================================================================ ANALYYSI */

function paivitaAnalyysi() {
  const a = T.analyse(game);
  let h = '';

  h += '<table class="data"><tr><th></th><th>' + sideView('A').short + '</th><th>' + sideView('B').short + '</th></tr>';
  h += rivi('Aluksia', a.A.aluksia, a.B.aluksia);
  h += rivi('Vauriopisteitä', a.A.hits + '/' + a.A.hitsMax, a.B.hits + '/' + a.B.hitsMax);
  h += rivi('Crippled', a.A.crippled, a.B.crippled);
  h += rivi('Voittopisteet', a.vp.A, a.vp.B);
  h += '</table>';

  const jarj = a.alukset.slice().sort((x, y) => y.vaurioUlos - x.vaurioUlos);
  h += '<h3>Tuliratkaisut tälle ampumavaiheelle</h3>';
  let mitaan = false;
  for (const s of jarj) {
    const kohteet = s.tuli.filter(t => t.raakaVaurio > 0.05);
    if (!kohteet.length) continue;
    mitaan = true;
    h += '<div class="tulos"><div class="pää"><b style="color:var(--' + s.fleet + ')">' + esc(s.short) + '</b>' +
      '<span class="luku' + (s.vaurioUlos >= 3 ? ' vaara' : '') + '">' + n1(s.vaurioUlos) + '</span></div>';
    h += '<div class="meta">' + s.hits + '/' + s.hitsMax + ' hits' +
      (s.crippled ? ' · crippled' : '') + (s.ordersFi ? ' · ' + esc(s.ordersFi) : '') + '</div>';
    h += '<ul>';
    for (const t of kohteet) {
      const aseet = t.aseet.filter(w => w.ok);
      const lisa = [];
      if (t.pTappaa > 0.005) lisa.push('<b style="color:var(--kill)">' + pros(t.pTappaa) + ' tuhoutuu</b>');
      else if (t.pCripple > 0.005) lisa.push(pros(t.pCripple) + ' crippled');
      if (t.kilvet > 0) lisa.push(pros(t.pLapi) + ' läpäisee kilvet');
      if (t.braced) lisa.push('brace 4+');
      h += '<li><b>' + esc(t.kohde) + '</b> ' + n1(t.etaisyys) + ' cm, ' + t.orientaatio +
        ', ' + t.kohdeNaytaa + ' → <b>' + n1(t.vaurio) + '</b> vauriota läpi ' +
        '<span style="opacity:.6">(' + n1(t.raakaVaurio) + ' osumaa, kilvet ' + t.kilvet + ')</span>' +
        (lisa.length ? '<br>' + lisa.join(' · ') : '') +
        '<br>' + aseet.map(w => esc(w.ase) + ' ' + w.dice + 'D6 ' + w.need + '+' +
          (w.col != null ? ' /sar. ' + w.col : '') + ' → ' + n1(w.vaurio)).join(' · ') +
        '</li>';
    }
    h += '</ul></div>';
  }
  if (!mitaan) h += '<div class="tyhja">Yksikään ase ei kanna. Tarkista kaaret, kantamat ja hylkyjen näköesteet.</div>';

  if (valittu != null && a.alukset.some(x => x.id === (game.ships[valittu] || {}).id)) {
    const s = a.alukset.find(x => x.id === game.ships[valittu].id);
    h += '<h3>Valittu: ' + esc(s.short) + '</h3>';
    h += '<div class="tulos"><div class="meta">' +
      'nopeus ' + s.liike.nopeus + ' cm · All Ahead Full ' + s.liike.aafMin + '–' + s.liike.aafMax + ' cm · ' +
      (s.liike.voiKaantya ? 'kääntövara ' + s.liike.kaantoAste + '° / ' + s.liike.kaantovali + ' cm'
        : '<span style="color:var(--crit)">ei voi kääntyä</span>') +
      ' · suoraa tilaa edessä ' + s.kiitorata + ' cm' +
      (s.blastKosketus ? ' · ' + s.blastKosketus + ' blast markeria kosketuksessa' : '') +
      (s.maasto.length ? ' · maastossa: ' + esc(s.maasto.join(', ')) : '') +
      '</div>';
    if (s.ordnance.length) {
      h += '<ul>' + s.ordnance.map(o => '<li class="' + (o.valmis ? '' : 'ei') + '"><b>' + esc(o.nimi) +
        '</b> ' + o.str + (o.valmis ? ' — valmis' : ' — ' + esc(o.syy)) + '</li>').join('') + '</ul>';
    }
    h += '</div>';

    const uhat = s.uhka.filter(u => u.raakaVaurio > 0.05);
    if (uhat.length) {
      h += '<div class="tulos"><div class="pää"><b>Uhka tälle alukselle</b>' +
        '<span class="luku ' + (s.vaurioSisaan >= s.hits ? 'vaara' : '') + '">' + n1(s.vaurioSisaan) + '</span></div>' +
        '<ul>' + uhat.map(u => '<li>' + esc(u.ampuja) + ' ' + n1(u.etaisyys) + ' cm → <b>' +
          n1(u.vaurio) + '</b></li>').join('') + '</ul>' +
        '<div class="meta">Jäljellä jos kaikki ampuvat: ' +
        n1(Math.max(0, s.hits - s.vaurioSisaan)) + '/' + s.hitsMax + '</div></div>';
    }

    // aseet jotka eivät kanna — ja miksi
    const eiKanna = [];
    for (const t of s.tuli) for (const w of t.aseet) {
      if (!w.ok && w.syy && w.tyyppi !== 'bay' && w.tyyppi !== 'torpedo') {
        eiKanna.push(esc(w.ase) + ' → ' + esc(t.kohde) + ': ' + esc(w.syy));
      }
    }
    if (eiKanna.length) {
      h += '<h3>Miksi ei kanna</h3><div class="tulos"><ul class="ei">' +
        eiKanna.slice(0, 24).map(x => '<li class="ei">' + x + '</li>').join('') + '</ul></div>';
    }
  }

  $('analyysiSisalto').innerHTML = h;
}

function rivi(nimi, a, o) {
  return '<tr><td>' + nimi + '</td><td>' + a + '</td><td>' + o + '</td></tr>';
}

/* ============================================================== SIMULOINTI */

let simKesken = false;

function ajaSimulointi() {
  if (simKesken) return;
  if (!tilanne.ships.filter(s => s.fleet === 'A').length ||
      !tilanne.ships.filter(s => s.fleet === 'B').length) {
    $('simTulos').innerHTML = '<div class="varoitus">Simulointi vaatii aluksia molemmilta puolilta.</div>';
    return;
  }
  const maara = Math.max(10, Math.min(5000, Number($('simMaara').value) || 200));
  const vuorot = Math.max(tilanne.turn, Math.min(20, Number($('simVuorot').value) || 8));
  const skills = {
    A: Math.max(0, Math.min(100, Number($('simTaitoA').value))),
    B: Math.max(0, Math.min(100, Number($('simTaitoO').value)))
  };
  simKesken = true;

  const tulos = {
    n: 0, voitot: { A: 0, B: 0, draw: 0 }, vpA: 0, vpO: 0, vuoroja: 0,
    alukset: tilanne.ships.map(() => ({ tuhottu: 0, crippled: 0, hits: 0, elossa: 0 }))
  };
  const pohja = (tilanne.seed >>> 0) || 1;
  let i = 0;

  const eraKoko = 25;
  const askel = () => {
    const loppu = Math.min(maara, i + eraKoko);
    for (; i < loppu; i++) {
      const g = new E.Game((pohja + i * 2654435761) >>> 0, {
        headless: true, scenario: tilanne, maxTurns: vuorot, skills
      });
      const it = g.play();
      let n = 0;
      while (!it.next().done && n++ < 400000) { /* tyhjennä */ }
      const r = g.result || { winner: 'draw', A: g.vp.A, B: g.vp.B, turns: g.turn };
      tulos.n++;
      tulos.voitot[r.winner]++;
      tulos.vpA += r.A; tulos.vpO += r.B; tulos.vuoroja += r.turns;
      g.ships.forEach((s, k) => {
        if (!tulos.alukset[k]) return;
        if (s.hulk || (s.dead && !s.disengaged)) tulos.alukset[k].tuhottu++;
        else {
          tulos.alukset[k].elossa++;
          tulos.alukset[k].hits += Math.max(0, s.hits);
          if (s.crippled) tulos.alukset[k].crippled++;
        }
      });
    }
    naytaSim(tulos, maara, vuorot, skills);
    if (i < maara) setTimeout(askel, 0);
    else simKesken = false;
  };
  $('simTulos').innerHTML = '<div class="tyhja">Ajetaan…</div>';
  setTimeout(askel, 0);
}

function naytaSim(t, maara, vuorot, skills) {
  const p = (x) => (100 * x / t.n).toFixed(1) + ' %';
  let h = '';
  if (t.n < maara) h += '<div class="vinkki">Ajettu ' + t.n + ' / ' + maara + '…</div>';
  h += '<table class="data">';
  h += '<tr><th>Lopputulos</th><th>osuus</th></tr>';
  h += '<tr class="sA"><td>' + sideView('A').short + ' voittaa</td><td>' + p(t.voitot.A) + '</td></tr>';
  h += '<tr class="sB"><td>' + sideView('B').short + ' voittaa</td><td>' + p(t.voitot.B) + '</td></tr>';
  h += '<tr><td>Tasapeli</td><td>' + p(t.voitot.draw) + '</td></tr>';
  h += '<tr><td>Voittopisteet keskimäärin</td><td>' + (t.vpA / t.n).toFixed(1) + ' – ' +
    (t.vpO / t.n).toFixed(1) + '</td></tr>';
  h += '<tr><td>Taistelu kestää</td><td>vuoroon ' + (t.vuoroja / t.n).toFixed(1) + '</td></tr>';
  h += '</table>';

  h += '<h3>Alusten kohtalo</h3><table class="data">';
  h += '<tr><th>Alus</th><th>tuhoutuu</th><th>hits jäljellä</th></tr>';
  tilanne.ships.forEach((s, k) => {
    const a = t.alukset[k];
    const tuho = 100 * a.tuhottu / t.n;
    const keski = a.elossa ? (a.hits / a.elossa) : 0;
    h += '<tr class="' + s.fleet + '"><td>' + esc(s.short || PROFILES[s.key].short) + '</td>' +
      '<td class="' + (tuho >= 60 ? 'paha' : tuho <= 20 ? 'hyva' : '') + '">' + tuho.toFixed(0) + ' %</td>' +
      '<td>' + keski.toFixed(1) + ' / ' + PROFILES[s.key].hits + '</td></tr>';
  });
  h += '</table>';
  h += '<div class="vinkki">Tekoäly pelaa molempia puolia taitotasoilla ' + skills.A + ' / ' +
    skills.B + ' vuoroon ' + vuorot + ' asti. Luvut kertovat mihin tilanne yleensä johtaa, ' +
    'eivät sitä miten hyvin sinä pelaisit sen.</div>';
  $('simTulos').innerHTML = h;
}

/* ==================================================================== PELAA */

function pelaaAlusta() {
  const g = new E.Game((tilanne.seed >>> 0) || 1, {
    scenario: tilanne, headless: false,
    maxTurns: Math.max(tilanne.turn, tilanne.maxTurns || 8),
    skills: tilanne.skills
  });
  pelaa = { game: g, iter: g.play(), beat: 0, done: false, raja: null, alkuLoki: 0 };
  // aja tilannerivit heti näkyviin
  pelaaAskella(() => pelaa.game.atBoundary != null);
  return pelaa;
}

/** Askeltaa kunnes `ehto` täyttyy tai peli loppuu. */
function pelaaAskella(ehto, katto) {
  const raja = katto || 200000;
  let n = 0;
  while (n++ < raja) {
    const r = pelaa.iter.next();
    if (r.done) { pelaa.done = true; break; }
    pelaa.beat++;
    if (ehto()) break;
  }
  if (pelaa.game.atBoundary) pelaa.raja = pelaa.game.atBoundary;
}

function pelaaEteen(mika) {
  if (!pelaa) pelaaAlusta();
  if (pelaa.done) { naytaPelaa('Taistelu on jo päättynyt. Palauta alkutilaan jatkaaksesi.'); return; }
  const alku = pelaa.game.atBoundary || { turn: pelaa.game.turn, fleet: pelaa.game.activeFleet, phase: '', serial: -1 };
  const ehto = () => {
    const b = pelaa.game.atBoundary;
    if (!b || b.serial === alku.serial) return false;
    if (mika === 'phase') return true;
    if (mika === 'fleet') return b.fleet !== alku.fleet || b.turn !== alku.turn;
    if (mika === 'turn') return b.turn !== alku.turn;
    return false;
  };
  if (mika === 'end') pelaaAskella(() => false);
  else pelaaAskella(ehto);
  naytaPelaa();
}

function naytaPelaa(viesti) {
  if (!pelaa) return;
  const g = pelaa.game;
  // pöytä näyttämään pelattua tilaa
  game = g;
  for (const s of g.ships) { s.px = s.x; s.py = s.y; s.pheading = s.heading; }
  g.fx.length = 0;
  renderer.selected = null;
  renderer.draw(g, 0);

  const el = $('pelaaLoki');
  el.innerHTML = g.logLines.map(l =>
    '<div class="' + (l.cls || '') + '">' + esc(l.text) + '</div>').join('');
  el.scrollTop = el.scrollHeight;

  const v = $('pelaaVaroitus');
  if (viesti) { v.style.display = ''; v.textContent = viesti; }
  else if (pelaa.done) {
    v.style.display = '';
    v.textContent = 'Taistelu päättyi: ' + (g.result
      ? (g.result.winner === 'draw' ? 'tasapeli' : sideView(g.result.winner).name + ' voitti') +
        ' ' + g.result.A + ' – ' + g.result.B
      : 'kesken');
  } else if (pelaa.raja) {
    v.style.display = '';
    v.textContent = 'Seuraavaksi: vuoro ' + pelaa.raja.turn + ' · ' + sideView(pelaa.raja.fleet).name +
      ' · ' + (E.SCENARIO_PHASE_FI[pelaa.raja.phase] || pelaa.raja.phase) +
      '. Tästä kohdasta voi ottaa uuden tilanteen.';
  } else v.style.display = 'none';

  paivitaStatus('pelattu ' + pelaa.beat + ' tapahtumaa');
}

function otaPelattuTilaksi() {
  if (!pelaa) return;
  if (!pelaa.raja) {
    naytaPelaa('Tilanteen voi ottaa vain vaiherajalla. Aja yksi vaihe eteenpäin.');
    return;
  }
  const s = pelaa.game.snapshot({
    name: tilanne.name, notes: tilanne.notes,
    turn: pelaa.raja.turn, active: pelaa.raja.fleet,
    first: pelaa.game.firstFleet, phase: pelaa.raja.phase
  });
  s.seed = tilanne.seed;
  s.maxTurns = tilanne.maxTurns;
  tilanne = s;
  pelaa = null;
  valittu = null;
  $('pelaaLoki').innerHTML = '';
  $('pelaaVaroitus').style.display = 'none';
  paivita();
}

/* ====================================================================== LLM */

function paivitaLlm() {
  const valittuPrompt = $('promptit').querySelector('button.aktiivi');
  const avain = valittuPrompt ? valittuPrompt.dataset.k : 'analysoi';
  let teksti = T.briefing(game, { kysymys: T.PROMPTS[avain] ? T.PROMPTS[avain].teksti : '' });
  if ($('llmJson') && $('llmJson').checked) {
    teksti += '\n\n---\n\n## Kone­luettava tilanne (JSON)\n\n```json\n' +
      JSON.stringify(tilanne, null, 1) + '\n```\n';
  }
  $('llmTeksti').value = teksti;
}

function rakennaPromptit() {
  const el = $('promptit');
  el.innerHTML = Object.keys(T.PROMPTS).map((k, i) =>
    '<button data-k="' + k + '"' + (i === 0 ? ' class="aktiivi primary"' : '') + '>' +
    esc(T.PROMPTS[k].nimi) + '</button>').join('');
  el.querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      el.querySelectorAll('button').forEach(x => { x.className = ''; });
      b.className = 'aktiivi primary';
      paivitaLlm();
    };
  });
}

/* ============================================================ TIEDOSTOT */

function tallennaPaikallisesti() {
  try { localStorage.setItem(AVAIN, JSON.stringify(tilanne)); } catch (e) { /* täysi kiintiö */ }
}

function lataaPaikallisesti() {
  try {
    const raw = localStorage.getItem(AVAIN);
    if (!raw) return null;
    const o = JSON.parse(raw);
    return (o && Array.isArray(o.ships)) ? o : null;
  } catch (e) { return null; }
}

/**
 * Poistaa alukset joiden `key` ei ole profiililuettelossa ja siirtää
 * indeksiviittaukset mukana.
 *
 * Tämä on pakollinen eikä kosmeettinen: moottorin `normalizeScenario`
 * pudottaa tuntemattomat avaimet hiljaisesti, joten jos editori pitäisi ne,
 * `tilanne.ships[i]` ja `game.ships[i]` tarkoittaisivat eri alusta — ja
 * boarding-lukot, ordnancen omistajat ja valinta osoittaisivat väärään
 * alukseen. Käsin kirjoitetussa tiedostossa kirjoitusvirhe avaimessa on
 * täysin normaali tapaus.
 */
function siivoaTilanne(o) {
  return T.dropUnknownShips(o, s => !!PROFILES[s.key]);
}

/** Lataa tilanne JSON-tekstistä — sama polku tiedostolle ja leikepöydälle.
    Sietää ympärillä olevan ```json-aidan, koska teksti tulee usein chatista. */
function lataaTekstista(teksti) {
  try {
    let s = String(teksti).trim();
    const aita = s.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (aita) s = aita[1].trim();
    const alku = s.indexOf('{'), loppu = s.lastIndexOf('}');
    if (alku < 0 || loppu < alku) throw new Error('tekstistä ei löytynyt JSON-oliota');
    s = s.slice(alku, loppu + 1);
    const o = JSON.parse(s);
    if (!o || !Array.isArray(o.ships)) throw new Error('ships-taulukko puuttuu');
    const pudotetut = siivoaTilanne(o);
    tilanne = Object.assign(tyhjaTilanne(), o);
    tilanne.table = Object.assign({ w: 90, h: 60, zone: 15 }, o.table || {});
    tilanne.skills = Object.assign({ A: 100, B: 100 }, o.skills || {});
    valittu = null; valittuMaasto = null; pelaa = null;
    $('pelaaLoki').innerHTML = '';
    $('pelaaVaroitus').style.display = 'none';
    paivita();
    paivitaStatus(pudotetut > 0
      ? '⚠ ' + pudotetut + ' alusta pudotettiin — tuntematon key-arvo'
      : 'tilanne ladattu: ' + tilanne.ships.length + ' alusta');
  } catch (e) {
    virhe('Tilannetta ei voitu lukea: ' + e.message);
  }
}

function tallennaTiedostoon(sisalto, nimi, tyyppi) {
  const blob = new Blob([sisalto], { type: (tyyppi || 'application/json') + ';charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = nimi;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

function tiedostonimi(pate) {
  const puhdas = (tilanne.name || 'tilanne').replace(/[^\wÀ-ſ -]/g, '').trim().replace(/\s+/g, '-');
  return (puhdas || 'tilanne').toLowerCase() + pate;
}

/* ============================================================ KANGASHIIRI */

function alusOsuma(cm) {
  let paras = null, parasD = Infinity;
  tilanne.ships.forEach((s, i) => {
    const d = Math.hypot(s.x - cm.x, s.y - cm.y);
    if (d < SIZES.base * 1.8 && d < parasD) { paras = i; parasD = d; }
  });
  return paras;
}

function blastOsuma(cm) {
  let paras = null, parasD = Infinity;
  tilanne.blast.forEach((b, i) => {
    const d = Math.hypot(b.x - cm.x, b.y - cm.y);
    if (d < SIZES.blast * 1.4 && d < parasD) { paras = i; parasD = d; }
  });
  return paras;
}

function maastoOsuma(cm) {
  for (let i = tilanne.terrain.length - 1; i >= 0; i--) {
    const t = tilanne.terrain[i];
    const a = -(t.angle || 0), dx = cm.x - t.x, dy = cm.y - t.y;
    const x = dx * Math.cos(a) - dy * Math.sin(a);
    const y = dx * Math.sin(a) + dy * Math.cos(a);
    if ((x * x) / (t.rx * t.rx) + (y * y) / (t.ry * t.ry) <= 1) return i;
  }
  return null;
}

function sidoKangas() {
  const c = $('table');

  c.addEventListener('mousedown', (ev) => {
    if (ev.button !== 0) return;
    const cm = renderer.toCm(ev.clientX, ev.clientY);

    if (tyokalu === 'blast') {
      const i = blastOsuma(cm);
      if (i != null) tilanne.blast.splice(i, 1);
      else tilanne.blast.push({ x: rajaa(cm.x, 0, tilanne.table.w), y: rajaa(cm.y, 0, tilanne.table.h) });
      paivita();
      return;
    }
    if (tyokalu === 'maasto') {
      const osui = maastoOsuma(cm);
      if (osui != null) { valittuMaasto = osui; valittu = null; paivita(); return; }
      const tyyppi = $('maastoTyyppi').value;
      const o = MAASTO_OLETUS[tyyppi] || { rx: 6, ry: 5 };
      tilanne.terrain.push(Object.assign({
        type: tyyppi, name: MAASTO_NIMI[tyyppi] || tyyppi,
        x: Math.round(cm.x), y: Math.round(cm.y), angle: 0
      }, o));
      valittuMaasto = tilanne.terrain.length - 1;
      valittu = null;
      paivita();
      return;
    }

    const i = alusOsuma(cm);
    if (i != null) {
      valittu = i; valittuMaasto = null;
      raahaus = {
        tyyppi: ev.shiftKey ? 'kaanna' : 'siirra', i,
        dx: tilanne.ships[i].x - cm.x, dy: tilanne.ships[i].y - cm.y
      };
      paivita();
      return;
    }
    const m = maastoOsuma(cm);
    if (m != null) {
      valittuMaasto = m; valittu = null;
      raahaus = { tyyppi: 'maasto', i: m, dx: tilanne.terrain[m].x - cm.x, dy: tilanne.terrain[m].y - cm.y };
      paivita();
      return;
    }
    valittu = null; valittuMaasto = null;
    paivita();
  });

  c.addEventListener('mousemove', (ev) => {
    const cm = renderer.toCm(ev.clientX, ev.clientY);
    if (!raahaus) {
      paivitaStatus('kohdistin (' + n1(cm.x) + ', ' + n1(cm.y) + ') cm');
      return;
    }
    if (raahaus.tyyppi === 'siirra') {
      const s = tilanne.ships[raahaus.i];
      s.x = Math.round(rajaa(cm.x + raahaus.dx, 0, tilanne.table.w) * 2) / 2;
      s.y = Math.round(rajaa(cm.y + raahaus.dy, 0, tilanne.table.h) * 2) / 2;
    } else if (raahaus.tyyppi === 'kaanna') {
      const s = tilanne.ships[raahaus.i];
      const a = Math.atan2(cm.y - s.y, cm.x - s.x) * R2D;
      s.heading = Math.round(((a % 360) + 360) % 360);
    } else if (raahaus.tyyppi === 'maasto') {
      const t = tilanne.terrain[raahaus.i];
      t.x = Math.round(cm.x + raahaus.dx);
      t.y = Math.round(cm.y + raahaus.dy);
    }
    if (!rakenna()) return;
    piirra();
    paivitaStatus();
  });

  const lopeta = () => { if (raahaus) { raahaus = null; paivita(); } };
  c.addEventListener('mouseup', lopeta);
  c.addEventListener('mouseleave', lopeta);

  // rullalla kääntö kun alus on valittuna
  c.addEventListener('wheel', (ev) => {
    if (valittu == null || !tilanne.ships[valittu]) return;
    ev.preventDefault();
    const s = tilanne.ships[valittu];
    s.heading = ((s.heading + (ev.deltaY > 0 ? 5 : -5)) % 360 + 360) % 360;
    paivita();
  }, { passive: false });

  window.addEventListener('keydown', (ev) => {
    if (/input|select|textarea/i.test((ev.target.tagName || ''))) return;
    if (valittu == null || !tilanne.ships[valittu]) return;
    const s = tilanne.ships[valittu];
    const askel = ev.shiftKey ? 5 : 1;
    let kasitelty = true;
    if (ev.key === 'ArrowLeft') s.x = rajaa(s.x - askel, 0, tilanne.table.w);
    else if (ev.key === 'ArrowRight') s.x = rajaa(s.x + askel, 0, tilanne.table.w);
    else if (ev.key === 'ArrowUp') s.y = rajaa(s.y - askel, 0, tilanne.table.h);
    else if (ev.key === 'ArrowDown') s.y = rajaa(s.y + askel, 0, tilanne.table.h);
    else if (ev.key === 'q' || ev.key === 'Q') s.heading = ((s.heading - 15) % 360 + 360) % 360;
    else if (ev.key === 'e' || ev.key === 'E') s.heading = ((s.heading + 15) % 360 + 360) % 360;
    else if (ev.key === 'Delete') { poistaAlus(valittu); return; }
    else kasitelty = false;
    if (kasitelty) { ev.preventDefault(); paivita(); }
  });
}

function rajaa(v, min, max) { return Math.max(min, Math.min(max, v)); }

/** Reunaväli cm: kuinka lähelle pöydän reunaa maastokappaleen reuna saa tulla.
    Talletetaan tilanteeseen, jotta sama tiedosto arpoo saman maaston. */
function reunavali() {
  const el = $('reunavali');
  const v = el ? Number(el.value) : NaN;
  return Number.isFinite(v) ? rajaa(v, 0, 30) : 1;
}

/* =================================================================== SIDONTA */

function sidoOhjaimet() {
  // välilehdet
  $('valilehdet').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      $('valilehdet').querySelectorAll('button').forEach(x => x.classList.remove('aktiivi'));
      document.querySelectorAll('.paneeli').forEach(x => x.classList.remove('nakyy'));
      b.classList.add('aktiivi');
      $(b.dataset.p).classList.add('nakyy');
    };
  });

  // työkalut
  const tyokalut = { tValitse: 'valitse', tBlast: 'blast', tMaasto: 'maasto' };
  Object.keys(tyokalut).forEach(id => {
    $(id).onclick = () => {
      tyokalu = tyokalut[id];
      Object.keys(tyokalut).forEach(x => $(x).classList.toggle('aktiivi', x === id));
      $('table').style.cursor = tyokalu === 'valitse' ? 'grab' : 'crosshair';
    };
  });

  // ylärivin kentät
  $('vuoro').onchange = () => { tilanne.turn = Math.max(1, Number($('vuoro').value) || 1); paivita(); };
  $('vaihe').onchange = () => { tilanne.phase = $('vaihe').value; paivita(); };
  $('aktiivinen').onchange = () => {
    tilanne.active = $('aktiivinen').value;
    tilanne.first = tilanne.active;      // vuoron aloittaja seuraa oletuksena vuorossa olevaa
    paivita();
  };
  $('siemen').onchange = () => { tilanne.seed = (Number($('siemen').value) || 1) >>> 0; paivita(); };
  const poyta = () => {
    tilanne.table.w = rajaa(Number($('poytaW').value) || 90, 30, 400);
    tilanne.table.h = rajaa(Number($('poytaH').value) || 60, 30, 400);
    for (const s of tilanne.ships) {
      s.x = rajaa(s.x, 0, tilanne.table.w);
      s.y = rajaa(s.y, 0, tilanne.table.h);
    }
    paivita();
  };
  $('poytaW').onchange = poyta;
  $('poytaH').onchange = poyta;

  $('arcs').onchange = () => { renderer.showArcs = $('arcs').checked; piirra(); };
  $('mitat').onchange = () => { naytaMitat = $('mitat').checked; piirra(); };

  $('maastoPohja').onchange = () => {
    const v = $('maastoPohja').value;
    if (!v) return;
    if (v === 'random') {
      /* Method 2 suoraan terrain.js:stä, ei rules.js:n vanhaa kahden alueen
         generaattoria: tämä osaa minkä tahansa pöytäkoon ja tuntee reunavälin. */
      const g = window.BFGTerrain.generateMethod2((tilanne.seed >>> 0) ^ 0x5bf03635, {
        table: { w: tilanne.table.w, h: tilanne.table.h, zone: tilanne.table.zone },
        zone: 'primary',
        edgeMargin: reunavali()
      });
      tilanne.terrain = g.terrain.map(t => Object.assign({}, t));
    } else {
      tilanne.terrain = (TERRAIN_PRESETS[v] || []).map(t => Object.assign({}, t));
    }
    valittuMaasto = null;
    $('maastoPohja').value = '';
    paivita();
  };

  // aluslisäys
  const taytaAlusvalikko = () => {
    const fleet = $('lisaaFleet').value;
    $('lisaaAlus').innerHTML = (FLEET_CATALOG[sideView(fleet).key] || [])
      .map(k => '<option value="' + k + '">' + esc(PROFILES[k].name) + ' — ' + PROFILES[k].points + ' p</option>')
      .join('');
  };
  $('lisaaFleet').onchange = taytaAlusvalikko;
  taytaAlusvalikko();

  $('btnLisaaAlus').onclick = () => {
    const key = $('lisaaAlus').value;
    const fleet = $('lisaaFleet').value;
    const p = PROFILES[key];
    if (!p) return;
    const omat = tilanne.ships.filter(s => s.fleet === fleet).length;
    tilanne.ships.push({
      key, fleet, short: null,
      x: Math.round(tilanne.table.w / 2 + (fleet === 'A' ? -14 : 14)),
      y: Math.round(tilanne.table.h / 2 + (omat - 1) * 8),
      heading: fleet === 'A' ? 0 : 180,
      hits: p.hits, ld: fleet === 'A' ? 8 : 7,
      orders: null, crits: [], gift: null,
      torpLoaded: true, bayLoaded: true,
      hulk: false, dead: false, blazing: false,
      damage: { A: 0, B: 0 }
    });
    valittu = tilanne.ships.length - 1;
    valittuMaasto = null;
    paivita();
  };

  // tiedostot
  $('btnUusi').onclick = () => {
    if (tilanne.ships.length && !confirm('Tyhjennetäänkö pöytä?')) return;
    tilanne = tyhjaTilanne();
    valittu = null; valittuMaasto = null; pelaa = null;
    paivita();
  };
  $('btnEsimerkki').onclick = () => {
    if (tilanne.ships.length && !confirm('Korvataanko nykyinen tilanne esimerkillä?')) return;
    tilanne = esimerkkiTilanne();
    valittu = null; valittuMaasto = null; pelaa = null;
    paivita();
  };
  $('btnAvaa').onclick = () => $('tiedosto').click();
  $('tiedosto').onchange = (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => lataaTekstista(r.result);
    r.readAsText(f, 'utf-8');
    ev.target.value = '';
  };
  $('btnTallenna').onclick = () => {
    tallennaTiedostoon(JSON.stringify(tilanne, null, 1), tiedostonimi('.json'), 'application/json');
  };

  /* Liitä ja kopioi: tilanteen voi siirtää keskustelusta suoraan pöydälle ja
     takaisin ilman tiedostoja. Tämä on se reitti jolla valokuvasta luettu
     tilanne tuodaan sisään ja korjattu tilanne annetaan takaisin. */
  $('btnLiita').onclick = async () => {
    let teksti = null;
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        teksti = await navigator.clipboard.readText();
      }
    } catch (e) { teksti = null; }
    if (!teksti) teksti = window.prompt('Liitä tilanne JSONina:');
    if (!teksti) return;
    lataaTekstista(teksti);
  };

  $('btnKopioi').onclick = () => {
    const json = JSON.stringify(tilanne, null, 1);
    const ta = document.createElement('textarea');
    ta.value = json;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    if (!ok && navigator.clipboard) navigator.clipboard.writeText(json).catch(() => {});
    $('btnKopioi').textContent = '✔ Kopioitu';
    setTimeout(() => { $('btnKopioi').textContent = '⧉ Kopioi'; }, 1600);
  };

  // simulointi
  $('btnSim').onclick = ajaSimulointi;
  const taito = () => {
    tilanne.skills.A = rajaa(Number($('simTaitoA').value) || 0, 0, 100);
    tilanne.skills.B = rajaa(Number($('simTaitoO').value) || 0, 0, 100);
  };
  $('simTaitoA').onchange = taito;
  $('simTaitoO').onchange = taito;
  $('simVuorot').onchange = () => {
    tilanne.maxTurns = rajaa(Number($('simVuorot').value) || 8, 1, 20);
  };

  // pelaaminen
  $('btnVaihe').onclick = () => pelaaEteen('phase');
  $('btnVuoro').onclick = () => pelaaEteen('fleet');
  $('btnKierros').onclick = () => pelaaEteen('turn');
  $('btnLoppuun').onclick = () => pelaaEteen('end');
  $('btnPeruuta').onclick = () => {
    pelaa = null;
    $('pelaaLoki').innerHTML = '';
    $('pelaaVaroitus').style.display = 'none';
    paivita();
  };
  $('btnOtaTilaksi').onclick = otaPelattuTilaksi;

  // llm
  $('llmJson').onchange = paivitaLlm;
  $('btnLlmKopioi').onclick = () => {
    const ta = $('llmTeksti');
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    if (navigator.clipboard && !ok) navigator.clipboard.writeText(ta.value).catch(() => {});
    $('btnLlmKopioi').textContent = ok ? '✔ Kopioitu' : '📋 Kopioi leikepöydälle';
    setTimeout(() => { $('btnLlmKopioi').textContent = '📋 Kopioi leikepöydälle'; }, 1600);
  };
  $('btnLlmTallenna').onclick = () => {
    tallennaTiedostoon($('llmTeksti').value, tiedostonimi('.md'), 'text/markdown');
  };
}

/* ================================================================ KÄYNNISTYS */

function kaynnista() {
  renderer = new window.BFGRender.Renderer($('table'));
  tilanne = lataaPaikallisesti() || esimerkkiTilanne();
  // selaimeen tallennettu tilanne voi olla vanhalta profiiliversiolta
  siivoaTilanne(tilanne);
  if (!tilanne.skills) tilanne.skills = { A: 100, B: 100 };
  if (tilanne.seed == null) tilanne.seed = 1337;
  rakennaPromptit();
  sidoOhjaimet();
  sidoKangas();
  $('table').style.cursor = 'grab';
  window.addEventListener('resize', () => piirra());
  paivita();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kaynnista);
else kaynnista();
})();
