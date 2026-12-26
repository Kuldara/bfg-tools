/* ==========================================================================
   raportti/soitin.js — kelattava uusintasoitin (selain)

   BFGSoitin.create(container, spec, options) -> player

   Piirtää tallentimen (raportti/tallennin.js) tilannevedoksista, ei
   Game-oliosta. Tallennus käynnistyy laiskasti (näkyviin tultaessa tai
   toistoa painettaessa). Soittimella on oma tallennusjono: samaa matsia ei
   tallenneta kahdesti (välimuisti spec.id:llä), ja kun viimeinen soitin
   joka odottaa tallennetta tuhotaan, kesken oleva tallennus perutaan.

   Kerralla toistaa enintään yksi soitin: toiston aloitus pysäyttää muut.

   Värit tulevat AINA sivun tokeneista (ei kovakoodattuja värejä):
     --soitin-poyta --soitin-viiva --soitin-teksti   pöytä, ruudukko, pöydän teksti
     --muste --himmea --paneeli --reunus --korostus  paneelin värit
     --puoliA --puoliB                               osapuolten värit
   Puuttuvat tokenit korvautuvat järjestelmäväreillä (Canvas, CanvasText …);
   puolille käytetään faktion väriä moottorin datasta. Kanvaasi lukee värit
   ratkaistuina koetinelementin kautta ja piirtää uudelleen teeman vaihtuessa.

   options:
     startBeat, startBookmark  aloituskohta
     record      'visible' (oletus) | 'now' | 'play'
     hideKinds   piilotettavat kirjanmerkkilajit (oletus brace, synapsi)
     kinds       näytä vain nämä lajit
     speed       1 | 2 | 4 | 8
     logRows     lokirivien määrä (oletus 6)
     textOnly    true = lokiriveistä riisutaan kuvamerkit (emojit)
     footnote    alaviiterivin alkuteksti (rivi varataan vain jos annettu)
     onReady(rec, player)  kutsutaan kun tallenne on valmis

   Kieli: kaikki soittimen tekstit tulevat raportti/pohja/tekstit.js:stä
   (BFGRaporttiTekstit.soitin, englanniksi). Moottorin suomenkieliset
   lokirivit, vaiheiden nimet, puolten lyhenteet ja kirjanmerkkien nimet
   käännetään näytettäessä raportti/kaannos.js:llä (BFGKaannos); tallenne
   itse pysyy suomeksi (tarkiste ja tunnistimet riippuvat siitä).
   Latausjärjestys: tekstit.js, moottori, tallennin.js, kaannos.js, soitin.js.

   Käyttäjän UI-periaatteet: mahdollisimman vähän napautuksia, ei
   automaattista sivun vieritystä, ei itsestään sulkeutuvia elementtejä,
   ei toasteja, layout ei hypi (kaikki tilat varattu etukäteen).
   ========================================================================== */
'use strict';

(function (root) {

const DEFAULT_HIDDEN_KINDS = ['brace', 'synapsi-epaonnistui'];
const SPEEDS = [1, 2, 4, 8];
const BASE_BEAT_MS = 240;        // 1× nopeudella liikebeatin kesto
const QUIET_FACTOR = 0.35;       // beatit joissa mikään ei liiku kulkevat nopeammin
const SLICE_MS = 25;             // tallennusviipaleen pituus
const CACHE_MAX = 24;            // valmiita tallenteita muistissa enintään
const ORDER_LETTER = { aaf: 'A', cnh: 'N', br: 'B', lock: 'L', reload: 'R', brace: '' };
const ORDER_NAME = { aaf: 'All Ahead Full', cnh: 'Come to New Heading', br: 'Burn Retros',
  lock: 'Lock On', reload: 'Reload Ordnance', brace: 'Brace for Impact' };
const SHIP_LEN = [2.4, 3.6, 4.8];        // cm: escort, cruiser, battleship
const SHIP_MINPX = [7, 10, 13];
/* Kuvamerkit (emojit, dingbatit) lokiriveistä; nuolet ja lainausmerkit jäävät. */
const PICTO_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]\u{FE0F}?\s?/gu;

/* Kuvakkeet piirretään currentColorilla, jotta ne seuraavat teemaa eivätkä
   muutu emojeiksi millään alustalla. */
const ICON = {
  play: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg>',
  prevBm: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 2.5h2v11H3zM14 2.5v11L6 8z" fill="currentColor"/></svg>',
  nextBm: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M11 2.5h2v11h-2zM2 2.5v11L10 8z" fill="currentColor"/></svg>'
};

/* ------------------------------------------------------------ tyylit */
let styleDone = false;
function injectStyle() {
  if (styleDone || typeof document === 'undefined') return;
  styleDone = true;
  const css = `
.bfgs{--_poyta:var(--soitin-poyta,Canvas);--_viiva:var(--soitin-viiva,GrayText);
--_pteksti:var(--soitin-teksti,CanvasText);--_muste:var(--muste,CanvasText);--_himmea:var(--himmea,GrayText);
--_paneeli:var(--paneeli,Canvas);--_reunus:var(--reunus,GrayText);--_korostus:var(--korostus,Highlight);
--_puoliA:var(--puoliA,var(--_puoliA0,LinkText));--_puoliB:var(--puoliB,var(--_puoliB0,VisitedText));
display:block;box-sizing:border-box;max-width:100%;color:var(--_muste);background:var(--_paneeli);
border:1px solid var(--_reunus);border-radius:10px;padding:10px;font-variant-numeric:tabular-nums;line-height:1.35}
.bfgs *,.bfgs *::before,.bfgs *::after{box-sizing:border-box}
.bfgs:focus{outline:none}.bfgs:focus-visible{outline:2px solid var(--_korostus);outline-offset:2px}
.bfgs-head{display:grid;grid-template-columns:minmax(0,1fr);gap:1px;margin-bottom:6px}
.bfgs-head>div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;height:1.35em}
.bfgs-title{font-weight:600}
.bfgs-status,.bfgs-score,.bfgs-foot{font-size:.86em;color:var(--_himmea)}
.bfgs-foot.warn{color:var(--_korostus);font-weight:600}
.bfgs-head>.bfgs-score{display:flex;flex-wrap:wrap;column-gap:1.2em;height:auto;white-space:normal;overflow:visible}
.bfgs-score>span{flex:0 0 auto;width:18em;max-width:100%;height:1.35em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bfgs-score b{color:var(--_muste);font-weight:600}
.bfgs-dot{display:inline-block;width:.62em;height:.62em;border-radius:50%;margin-right:.3em;vertical-align:baseline}
.bfgs-stage{position:relative;width:100%;max-width:100%;background:var(--_poyta);border-radius:6px;overflow:hidden}
.bfgs-stage canvas{display:block;width:100%;height:100%;touch-action:manipulation;cursor:crosshair}
.bfgs-probe{position:absolute;width:0;height:0;overflow:hidden;visibility:hidden}
.bfgs-info{font-size:.84em;height:2.7em;overflow:hidden;margin:5px 0 2px;color:var(--_himmea);
display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.bfgs-info b{color:var(--_muste)}
.bfgs-tl{position:relative;height:30px;margin:2px 0}
.bfgs-marks{position:absolute;left:8px;right:8px;top:0;bottom:0;pointer-events:none}
.bfgs-marks i{position:absolute;display:block;transform:translateX(-50%)}
.bfgs-marks i.t{top:9px;width:1px;height:12px;background:var(--_himmea);opacity:.55}
.bfgs-marks i.k{top:1px;width:6px;height:6px;border-radius:50%}
.bfgs-range{position:absolute;inset:0;width:100%;height:30px;margin:0;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer}
.bfgs-range:focus{outline:none}.bfgs-range:focus-visible{outline:2px solid var(--_korostus);outline-offset:1px;border-radius:4px}
.bfgs-range::-webkit-slider-runnable-track{height:4px;background:var(--_reunus);border-radius:2px}
.bfgs-range::-moz-range-track{height:4px;background:var(--_reunus);border-radius:2px}
.bfgs-range::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;background:var(--_korostus);border:2px solid var(--_paneeli)}
.bfgs-range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--_korostus);border:2px solid var(--_paneeli)}
.bfgs-ctl{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0 6px}
.bfgs button{font:inherit;font-size:.9em;color:var(--_muste);background:transparent;border:1px solid var(--_reunus);
border-radius:6px;min-height:34px;min-width:38px;padding:3px 8px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px}
.bfgs button svg{display:block}
.bfgs button:hover:not(:disabled){border-color:var(--_himmea)}
.bfgs button:focus{outline:none}.bfgs button:focus-visible{outline:2px solid var(--_korostus);outline-offset:1px}
.bfgs button:disabled{opacity:.4;cursor:default}
.bfgs button[aria-pressed=true]{border-color:var(--_korostus);color:var(--_korostus);font-weight:600}
.bfgs-play{min-width:64px!important;font-weight:600}
.bfgs-speed{display:inline-flex;gap:3px}
.bfgs-speed button{min-width:34px;padding:3px 5px}
.bfgs-pos{margin-left:auto;font-size:.82em;color:var(--_himmea);white-space:nowrap;min-width:9.5em;text-align:right}
.bfgs-chips{display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px;height:4.9em;overflow-y:auto;margin-bottom:6px;padding:1px}
.bfgs-chips button{min-height:28px;font-size:.78em;padding:2px 8px;max-width:100%;white-space:nowrap;overflow:hidden;
text-overflow:ellipsis;border-left-width:3px;display:inline-block}
.bfgs-chips button[aria-current=true]{background:var(--_reunus);font-weight:600}
.bfgs-chips .bfgs-empty{font-size:.8em;color:var(--_himmea);padding:4px}
.bfgs-log{font-size:.8em;border-top:1px solid var(--_reunus);padding-top:4px;overflow:hidden}
.bfgs-log div{line-height:1.4em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-left:6px;border-left:3px solid transparent;color:var(--_himmea)}
.bfgs-log div.cur{white-space:normal;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;height:4.2em;
color:var(--_muste);font-weight:600;border-left-color:var(--_korostus)}
.bfgs-log div.kill{color:var(--_muste)}
.bfgs-log div.sideA{border-left-color:var(--_puoliA)}.bfgs-log div.sideB{border-left-color:var(--_puoliB)}
.bfgs-log div.cur.sideA,.bfgs-log div.cur.sideB{border-left-color:var(--_korostus)}
.bfgs-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
`;
  const el = document.createElement('style');
  el.setAttribute('data-bfgs', '1');
  el.textContent = css;
  document.head.appendChild(el);
}

/* ------------------------------------------------------------ apurit */
const T = () => root.BFGTallennin;
const TX = () => root.BFGRaporttiTekstit;
const KA = () => root.BFGKaannos;
function h(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function lerpAngle(a, b, t) {   // asteet
  let d = ((b - a + 540) % 360) - 180;
  return a + d * t;
}
function sideOfSpec(spec, side) {
  const B = root.BFG || {};
  let f = spec.opts && spec.opts.factions && spec.opts.factions[side];
  if (spec.rosters && spec.rosters[side] && B.ROSTERS && B.ROSTERS[spec.rosters[side]]) f = B.ROSTERS[spec.rosters[side]].faction;
  if (!f || !B.factionInfo) return { name: side, color: null };
  const info = B.factionInfo(f);
  return { name: info.name || side, short: info.short || side, color: info.color || null };
}
function tableOfSpec(spec) {
  const B = root.BFG || {};
  const o = spec.opts || {};
  if (o.table && o.table.w && o.table.h) return o.table;
  const sc = B.BATTLE_SCENARIOS && (B.BATTLE_SCENARIOS[o.scenarioType] || B.BATTLE_SCENARIOS.cruiserclash);
  return (sc && sc.table) || { w: 90, h: 60 };
}
/* Puolten oletusvärit tulevat faktioista (moottorin data); peilipelissä (tai
   kun sävyt ovat lähes samat, esim. Chaos vs Tyranids) B:n sävyä kierretään
   niin että puolet erottuvat. Sivun --puoliA / --puoliB ohittavat tämän aina. */
function hexToHsl(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!m) return null;
  const n = parseInt(m[1], 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let hh = 0;
  if (d) hh = mx === r ? ((g - b) / d) % 6 : (mx === g ? (b - r) / d + 2 : (r - g) / d + 4);
  return { h: (hh * 60 + 360) % 360, s: d ? d / (1 - Math.abs(2 * l - 1)) : 0, l };
}
function hslCss(c) { return 'hsl(' + Math.round(c.h) + 'deg ' + Math.round(100 * c.s) + '% ' + Math.round(100 * c.l) + '%)'; }
function hueGap(a, b) { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
function distinctColors(ca, cb) {
  const a = hexToHsl(ca), b = hexToHsl(cb);
  if (a && (!b || ca === cb || (hueGap(a.h, b.h) < 50 && Math.abs(a.l - b.l) < 0.25))) {
    const rot = { h: (a.h + 160) % 360, s: Math.max(0.45, a.s), l: Math.min(0.6, Math.max(0.42, a.l)) };
    return [ca, hslCss(rot)];
  }
  return [ca, cb];
}
const reduceMotion = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);

/* -------------------------------------------- tallennusjono (jaettu)
   Yksi tallennus kerrallaan (moottorin TABLE ja SIDE_VIEW ovat globaaleja).
   Jokainen soitin "hankkii" tallenteen ja vapauttaa sen tuhoutuessaan;
   kun odottajia ei enää ole, kesken oleva tallennus perutaan. */
const recCache = new Map();      // avain -> { key, spec, rec, waiters:Set, cancelled, last }
const recQueue = [];
let recRunning = null;

let channel = null;
const waiting = [];
function yieldToUI() {
  if (!channel && typeof MessageChannel !== 'undefined') {
    channel = new MessageChannel();
    channel.port1.onmessage = () => { const f = waiting.shift(); if (f) f(); };
  }
  if (channel) return new Promise(res => { waiting.push(res); channel.port2.postMessage(0); });
  return new Promise(res => setTimeout(res, 0));
}

function trimCache() {
  if (recCache.size <= CACHE_MAX) return;
  for (const [k, e] of recCache) {
    if (recCache.size <= CACHE_MAX) break;
    if (e.rec) recCache.delete(k);       // Map säilyttää lisäysjärjestyksen: vanhin ensin
  }
}

function acquire(spec, onProgress) {
  const key = T().specKey(spec);
  let e = recCache.get(key);
  if (!e) {
    const done = T().cached ? T().cached(spec) : null;
    e = { key, spec, rec: done || null, waiters: new Set(), cancelled: false, last: null };
    recCache.set(key, e);
    if (!e.rec) { recQueue.push(e); runQueue(); }
  }
  if (e.rec) return { promise: Promise.resolve(e.rec), release() {} };
  const w = { onProgress, resolve: null, reject: null };
  const promise = new Promise((res, rej) => { w.resolve = res; w.reject = rej; });
  e.waiters.add(w);
  if (e.last && onProgress) { try { onProgress(e.last); } catch (er) { /* ohitetaan */ } }
  return {
    promise,
    release() {
      if (!e.waiters.delete(w) || e.waiters.size || e.rec) return;
      e.cancelled = true;
      const i = recQueue.indexOf(e);
      if (i >= 0) recQueue.splice(i, 1);
      if (recCache.get(key) === e) recCache.delete(key);
    }
  };
}

async function runQueue() {
  if (recRunning) return;
  while (recQueue.length) {
    const e = recQueue.shift();
    if (e.cancelled) continue;
    recRunning = e;
    try {
      const rc = new (T().Recorder)(e.spec);
      let fin = false;
      while (!e.cancelled) {
        fin = rc.step(SLICE_MS);
        e.last = rc.progress();
        for (const w of e.waiters) if (w.onProgress) { try { w.onProgress(e.last); } catch (er) { /* kuuntelijan virhe ei kaada tallennusta */ } }
        if (fin) break;
        await yieldToUI();
      }
      if (!e.cancelled && fin) {
        e.rec = rc.finish();
        for (const w of e.waiters) w.resolve(e.rec);
        e.waiters.clear();
        trimCache();
      }
    } catch (err) {
      for (const w of e.waiters) w.reject(err);
      e.waiters.clear();
      if (recCache.get(e.key) === e) recCache.delete(e.key);
    }
    recRunning = null;
  }
}

/* ------------------------------------------- yksi toistaja kerrallaan */
let soiva = null;

/* ============================================================ create */
function create(container, spec, options) {
  if (!container) throw new Error('BFGSoitin.create: container missing');
  if (!T()) throw new Error('BFGSoitin: raportti/tallennin.js is not loaded');
  if (!TX()) throw new Error('BFGSoitin: raportti/pohja/tekstit.js is not loaded');
  if (!KA()) throw new Error('BFGSoitin: raportti/kaannos.js is not loaded');
  injectStyle();
  const TS = TX().soitin, K = KA();
  const PTS = ' ' + TX().luku.pisteet;
  options = options || {};
  const hidden = new Set(options.hideKinds || DEFAULT_HIDDEN_KINDS);
  const kindFilter = options.kinds ? new Set(options.kinds) : null;
  const recordMode = options.record || 'visible';     // 'visible' | 'now' | 'play'
  const nLog = Math.max(2, Math.min(10, options.logRows || 6));
  const textOf = options.textOnly ? (t) => String(t || '').replace(PICTO_RE, '').trim() || ' ' : (t) => t || ' ';

  /* -------------------- DOM */
  const wrap = h('div', 'bfgs');
  wrap.tabIndex = 0;
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', TS.uusinta(spec.title || spec.id || TS.matsi));
  const preA = sideOfSpec(spec, 'A'), preB = sideOfSpec(spec, 'B');
  const preCols = distinctColors(preA.color, preB.color);
  if (preA.color) wrap.style.setProperty('--_puoliA0', preCols[0]);
  if (preB.color) wrap.style.setProperty('--_puoliB0', preCols[1]);

  const head = h('div', 'bfgs-head');
  const elTitle = h('div', 'bfgs-title', spec.title || TS.otsikko(K.puoli(preA.name), K.puoli(preB.name), spec.seed));
  const elStatus = h('div', 'bfgs-status', TS.odottaa);
  const elScore = h('div', 'bfgs-score');
  elScore.innerHTML = '<span> </span><span> </span>';
  head.append(elTitle, elStatus, elScore);
  let elFoot = null;
  if (options.footnote != null) { elFoot = h('div', 'bfgs-foot', options.footnote || ' '); head.append(elFoot); }

  const tbl = tableOfSpec(spec);
  const stage = h('div', 'bfgs-stage');
  stage.style.aspectRatio = tbl.w + ' / ' + tbl.h;
  const canvas = h('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', TS.poyta);
  const probe = h('span', 'bfgs-probe');
  stage.append(canvas, probe);

  const elInfo = h('div', 'bfgs-info', TS.infoOhje);

  const tl = h('div', 'bfgs-tl');
  const marks = h('div', 'bfgs-marks');
  const range = h('input', 'bfgs-range');
  range.type = 'range'; range.min = '0'; range.max = '0'; range.value = '0'; range.step = '1';
  range.setAttribute('aria-label', TS.aikajana);
  range.disabled = true;
  tl.append(range, marks);

  const ctl = h('div', 'bfgs-ctl');
  const btn = (html, label, cls) => { const b = h('button', cls || ''); b.innerHTML = html; b.type = 'button'; b.setAttribute('aria-label', label); b.title = label; return b; };
  const bPrevBm = btn(ICON.prevBm, TS.edellinenMerkki);
  const bPrevTurn = btn(esc(TS.vuoroTaakse), TS.edellinenVuoro);
  const bPlay = btn(ICON.play, TS.toista, 'bfgs-play');
  const bNextTurn = btn(esc(TS.vuoroEteen), TS.seuraavaVuoro);
  const bNextBm = btn(ICON.nextBm, TS.seuraavaMerkki);
  const speedBox = h('span', 'bfgs-speed');
  speedBox.setAttribute('role', 'group');
  speedBox.setAttribute('aria-label', TS.nopeus);
  const speedBtns = SPEEDS.map(s => { const b = btn(s + '×', TS.nopeusN(s)); b.dataset.speed = s; speedBox.append(b); return b; });
  const elPos = h('span', 'bfgs-pos', ' ');
  ctl.append(bPrevBm, bPrevTurn, bPlay, bNextTurn, bNextBm, speedBox, elPos);

  const chips = h('div', 'bfgs-chips');
  chips.setAttribute('aria-label', TS.merkit);
  chips.append(h('span', 'bfgs-empty', TS.merkitOdottaa));

  const log = h('div', 'bfgs-log');
  log.setAttribute('aria-label', TS.loki);
  log.style.height = 'calc(' + (nLog + 2) + ' * 1.4em + 6px)';
  const logRows = [];
  for (let i = 0; i < nLog; i++) { const d = h('div', '', ' '); logRows.push(d); log.append(d); }

  const live = h('div', 'bfgs-sr');
  live.setAttribute('aria-live', 'polite');

  wrap.append(head, stage, elInfo, tl, ctl, chips, log, live);
  container.innerHTML = '';
  container.append(wrap);

  /* -------------------- tila */
  let rec = null, recording = false, error = null, job = null;
  let bms = [];                   // suodatetut kirjanmerkit
  let names = [];                 // yksilölliset nimilaput alusindeksin mukaan
  let cur = 0, frac = 0;          // nykyinen beat ja interpolaatio seuraavaan
  let accMs = 0;                  // toistossa kertynyt aika nykyisen beatin sisällä
  let playing = false, speed = SPEEDS.indexOf(options.speed) >= 0 ? options.speed : 1;
  let visible = false, raf = 0, lastTs = 0;
  let selected = -1, hover = -1;
  let theme = null;
  let quiet = null;               // Uint8Array: 1 = beatista seuraavaan ei liikettä
  let pendingStart = null;        // { beat } tai { bookmark }
  let destroyed = false;
  let chipEls = [];
  let lastUiBeat = -1, lastChip = -1;
  let cssW = 0, cssH = 0, dpr = 1;
  let self = null;

  if (options.startBeat != null) pendingStart = { beat: options.startBeat };
  if (options.startBookmark != null) pendingStart = { bookmark: options.startBookmark };

  function setSpeedUi() { for (const b of speedBtns) b.setAttribute('aria-pressed', String(+b.dataset.speed === speed)); }
  setSpeedUi();

  /* -------------------- teema: tokenit ratkaistaan koetinelementillä */
  function resolveColor(token) {
    probe.style.color = '';
    probe.style.color = 'var(' + token + ')';
    return getComputedStyle(probe).color || 'currentColor';
  }
  function readTheme() {
    const cs = getComputedStyle(wrap);
    theme = {
      poyta: resolveColor('--_poyta'), viiva: resolveColor('--_viiva'), teksti: resolveColor('--_pteksti'),
      muste: resolveColor('--_muste'), himmea: resolveColor('--_himmea'), korostus: resolveColor('--_korostus'),
      A: resolveColor('--_puoliA'), B: resolveColor('--_puoliB'),
      font: cs.fontFamily || 'sans-serif'
    };
  }

  /* -------------------- koko */
  function resize() {
    const r = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const tb = rec ? rec.table : tbl;
    const hh = Math.max(1, Math.round(w * tb.h / tb.w));
    dpr = Math.max(1, Math.min(3, root.devicePixelRatio || 1));
    if (w === cssW && hh === cssH && canvas.width === Math.round(w * dpr)) return;
    cssW = w; cssH = hh;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(hh * dpr);
    draw();
  }

  /* -------------------- tallennus */
  function startRecording() {
    if (rec || recording || destroyed) return;
    recording = true;
    elStatus.textContent = TS.edistys(0);
    draw();
    job = acquire(spec, (p) => {
      if (!destroyed && !rec) elStatus.textContent = TS.edistys(p.pct, p.turn || 1);
    });
    job.promise.then(r => { recording = false; job = null; if (!destroyed) onReady(r); },
      e => { recording = false; job = null; error = e; if (!destroyed) { elStatus.textContent = TS.virhe(e && e.message || e); draw(); } });
  }

  function uniqueNames(r) {
    const count = { A: {}, B: {} }, seen = { A: {}, B: {} };
    for (const s of r.ships) count[s.side][s.short] = (count[s.side][s.short] || 0) + 1;
    return r.ships.map(s => {
      if (count[s.side][s.short] < 2) return s.short;
      seen[s.side][s.short] = (seen[s.side][s.short] || 0) + 1;
      return s.short + ' ' + seen[s.side][s.short];
    });
  }

  function onReady(r) {
    rec = r;
    names = uniqueNames(r);
    const cols = distinctColors(r.sides.A.color, r.sides.B.color);
    wrap.style.setProperty('--_puoliA0', cols[0]);
    wrap.style.setProperty('--_puoliB0', cols[1]);
    if (!spec.title) elTitle.textContent = TS.otsikko(K.puoli(r.sides.A.name), K.puoli(r.sides.B.name), r.spec.seed);
    stage.style.aspectRatio = r.table.w + ' / ' + r.table.h;
    readTheme();
    const all = r.bookmarks();
    bms = all.filter(b => kindFilter ? kindFilter.has(b.kind) : !hidden.has(b.kind));
    computeQuiet();
    range.max = String(r.beats - 1);
    range.disabled = false;
    buildMarks();
    buildChips();
    cssW = 0; resize();
    let start = 0;
    if (pendingStart) {
      if (pendingStart.beat != null) start = pendingStart.beat;
      else {
        const i = resolveBookmark(pendingStart.bookmark);
        if (i >= 0) start = bms[i].beat;
      }
    }
    const wantPlay = playing;
    seekBeat(start);
    if (wantPlay) play();
    else updateButtons();
    if (options.onReady) { try { options.onReady(r, self); } catch (e) { /* kutsujan virhe ei kaada soitinta */ } }
  }

  function resolveBookmark(x) {
    if (typeof x === 'number') return x >= 0 && x < bms.length ? x : -1;
    if (typeof x === 'string') return bms.findIndex(b => b.kind === x);
    if (x && typeof x === 'object') {
      return bms.findIndex(b => (!x.kind || b.kind === x.kind) && (x.turn == null || b.turn === x.turn) &&
        (!x.side || b.side === x.side));
    }
    return -1;
  }

  function computeQuiet() {
    const n = rec.nShips, S = rec.S;
    quiet = new Uint8Array(rec.beats);
    for (let i = 0; i < rec.beats - 1; i++) {
      let still = true;
      const a = i * n, b = (i + 1) * n;
      for (let k = 0; k < n && still; k++) {
        if (S.x[a + k] !== S.x[b + k] || S.y[a + k] !== S.y[b + k] || S.h[a + k] !== S.h[b + k]) still = false;
      }
      if (still) {
        const o1 = rec.ordStart[i], e1 = rec.ordStart[i + 1], o2 = rec.ordStart[i + 1], e2 = rec.ordStart[i + 2];
        if (e1 - o1 !== e2 - o2) still = false;
        else for (let p = 0; p < e1 - o1 && still; p++) if (rec.ordData[o1 + p] !== rec.ordData[o2 + p]) still = false;
      }
      quiet[i] = still ? 1 : 0;
    }
  }

  /* -------------------- aikajanan merkit ja sirut */
  function buildMarks() {
    marks.innerHTML = '';
    const max = Math.max(1, rec.beats - 1);
    let lastTurn = -1;
    for (const b of rec.turnStarts) {
      const t = rec.turn[b];
      if (t === lastTurn) continue;
      lastTurn = t;
      const i = h('i', 't'); i.style.left = (100 * b / max) + '%'; marks.append(i);
    }
    for (const bm of bms) {
      const i = h('i', 'k');
      i.style.left = (100 * bm.beat / max) + '%';
      i.style.background = bm.side === 'A' ? 'var(--_puoliA)' : (bm.side === 'B' ? 'var(--_puoliB)' : 'var(--_korostus)');
      marks.append(i);
    }
  }

  function buildChips() {
    chips.innerHTML = '';
    chipEls = [];
    if (!bms.length) { chips.append(h('span', 'bfgs-empty', TS.eiMerkkeja)); return; }
    bms.forEach((bm, i) => {
      const label = K.merkki(bm.label, rec.lineText[bm.beat]);
      const b = h('button', '', TS.vuoroLyh + bm.turn + ' · ' + label);
      b.type = 'button';
      b.title = TS.merkkiTitle(bm.turn, K.laji(bm.kind), label);
      b.style.borderLeftColor = bm.side === 'A' ? 'var(--_puoliA)' : (bm.side === 'B' ? 'var(--_puoliB)' : 'var(--_korostus)');
      b.dataset.bm = String(i);
      chips.append(b);
      chipEls.push(b);
    });
  }

  /* -------------------- navigointi */
  function clampBeat(n) { return rec ? Math.max(0, Math.min(rec.beats - 1, n | 0)) : 0; }

  function seekBeat(n) {
    if (!rec) { pendingStart = { beat: n }; startRecording(); return; }
    cur = clampBeat(n); frac = 0; accMs = 0;
    renderAll();
  }
  function seekBookmark(i) {
    if (!rec) { pendingStart = { bookmark: i }; startRecording(); return; }
    const k = resolveBookmark(i);
    if (k < 0) return;
    cur = clampBeat(bms[k].beat); frac = 0; accMs = 0;
    renderAll();
    live.textContent = TS.merkkiLive(bms[k].turn, K.merkki(bms[k].label, rec.lineText[bms[k].beat]));
  }
  function stepTurn(dir) {
    if (!rec) return;
    const ts = rec.turnStarts;
    if (dir < 0) { let t = -1; for (const b of ts) { if (b < cur) t = b; else break; } seekBeat(t >= 0 ? t : 0); }
    else { const t = ts.find(b => b > cur); seekBeat(t != null ? t : rec.beats - 1); }
  }
  function stepBookmark(dir) {
    if (!rec || !bms.length) return;
    if (dir < 0) { let k = -1; for (let i = 0; i < bms.length; i++) { if (bms[i].beat < cur) k = i; else break; } if (k >= 0) seekBookmark(k); }
    else { const k = bms.findIndex(b => b.beat > cur); if (k >= 0) seekBookmark(k); }
  }

  /* -------------------- toisto */
  function beatDur(i) {
    const base = BASE_BEAT_MS / speed;
    return quiet && quiet[i] ? base * QUIET_FACTOR : base;
  }
  function play() {
    if (destroyed) return;
    if (soiva && soiva !== self) soiva.pause();
    soiva = self;
    if (!rec) { playing = true; updateButtons(); startRecording(); return; }
    if (cur >= rec.beats - 1) { cur = 0; frac = 0; accMs = 0; }
    playing = true;
    updateButtons();
    kick();
  }
  function pause() {
    if (soiva === self) soiva = null;
    if (!playing) return;
    playing = false; frac = 0; accMs = 0;
    updateButtons();
    if (rec) renderAll();
  }
  function kick() {
    if (raf || !playing || !visible || destroyed) return;
    lastTs = 0;
    raf = requestAnimationFrame(tick);
  }
  function tick(ts) {
    raf = 0;
    if (!playing || !visible || destroyed || !rec) return;
    const dt = lastTs ? Math.min(250, ts - lastTs) : 0;
    lastTs = ts;
    const smooth = !reduceMotion();
    accMs += dt;
    while (accMs >= beatDur(cur)) {
      accMs -= beatDur(cur);
      if (cur >= rec.beats - 1) break;
      cur++;
    }
    if (cur >= rec.beats - 1) { cur = rec.beats - 1; frac = 0; accMs = 0; playing = false; if (soiva === self) soiva = null; updateButtons(); renderAll(); return; }
    frac = smooth ? accMs / beatDur(cur) : 0;
    if (cur !== lastUiBeat) renderUi();
    draw();
    raf = requestAnimationFrame(tick);
  }

  function updateButtons() {
    bPlay.innerHTML = playing ? ICON.pause : ICON.play;
    bPlay.setAttribute('aria-pressed', String(playing));
    const ready = !!rec;
    for (const b of [bPrevTurn, bNextTurn, bPrevBm, bNextBm]) b.disabled = !ready;
    if (ready) {
      bPrevBm.disabled = !bms.some(b => b.beat < cur);
      bNextBm.disabled = !bms.some(b => b.beat > cur);
      bPrevTurn.disabled = cur <= 0;
      bNextTurn.disabled = cur >= rec.beats - 1;
    }
  }

  /* -------------------- UI-päivitys (vain kun beat vaihtuu) */
  function renderAll() { renderUi(); draw(); }

  function sideName(s) { return K.puoli(rec.sides[s].short || rec.sides[s].name); }

  function renderUi() {
    if (!rec) return;
    lastUiBeat = cur;
    const i = cur;
    const act = [null, 'A', 'B'][rec.active[i]];
    const ph = K.vaihe(rec.phaseNames[rec.phase[i]] || '');
    elStatus.textContent = TS.tila(rec.turn[i], ph, act ? sideName(act) : null);
    elScore.innerHTML =
      '<span><i class="bfgs-dot" style="background:var(--_puoliA)"></i>' + esc(sideName('A')) +
      ' ' + esc(TS.tuhosi) + ' <b>' + rec.ptsA[i] + esc(PTS) + '</b> · ' + esc(TS.elossa) + ' <b>' + rec.aliveA[i] + '</b></span>' +
      '<span><i class="bfgs-dot" style="background:var(--_puoliB)"></i>' + esc(sideName('B')) +
      ' ' + esc(TS.tuhosi) + ' <b>' + rec.ptsB[i] + esc(PTS) + '</b> · ' + esc(TS.elossa) + ' <b>' + rec.aliveB[i] + '</b></span>';
    if (+range.value !== i) range.value = String(i);
    elPos.textContent = TS.beat(i + 1, rec.beats);
    // loki: edelliset + nykyinen
    for (let r = 0; r < nLog; r++) {
      const li = i - (nLog - 1) + r;
      const d = logRows[r];
      if (li < 0) { d.textContent = ' '; d.className = ''; continue; }
      d.textContent = textOf(K.rivi(rec.lineText[li]));
      const c = rec.lineCls[li];
      d.className = (li === i ? 'cur ' : '') + (c === 'A' ? 'sideA' : c === 'B' ? 'sideB' : (c === 'kill' ? 'kill' : ''));
    }
    // nykyinen kirjanmerkki = viimeinen jonka beat <= cur
    let k = -1;
    for (let j = 0; j < bms.length; j++) { if (bms[j].beat <= i) k = j; else break; }
    if (k !== lastChip) {
      if (lastChip >= 0 && chipEls[lastChip]) chipEls[lastChip].removeAttribute('aria-current');
      if (k >= 0 && chipEls[k]) {
        chipEls[k].setAttribute('aria-current', 'true');
        // vain sirulaatikon sisäinen vieritys — ei koskaan sivun
        const el = chipEls[k];
        const top = el.offsetTop - chips.offsetTop, bottom = top + el.offsetHeight;
        if (top < chips.scrollTop) chips.scrollTop = top;
        else if (bottom > chips.scrollTop + chips.clientHeight) chips.scrollTop = bottom - chips.clientHeight;
      }
      lastChip = k;
    }
    updateButtons();
    renderInfo();
  }

  function renderInfo() {
    if (!rec) return;
    const k = selected >= 0 ? selected : hover;
    if (k < 0) { elInfo.textContent = TS.infoOhje; return; }
    const s = rec.ships[k], o = cur * rec.nShips + k, SS = rec.S;
    const fl = SS.flags[o], F = T().FLAGS;
    const state = [], ST = TS.tilat;
    if (fl & F.DISENGAGED) state.push(ST.irtautunut);
    else if (fl & F.HULK) state.push(ST.hylky);
    else if (fl & F.DEAD) state.push(ST.tuhottu);
    else if (fl & F.CRIPPLED) state.push(ST.crippled);
    if (fl & F.BRACE) state.push(ST.brace);
    if (fl & F.GRAPPLED) state.push(ST.boarding);
    if (fl & F.BLAZING) state.push(ST.palaa);
    const ord = T().ORDER_KEYS[SS.order[o]];
    const alive = !!(fl & F.ALIVE);
    elInfo.innerHTML =
      '<span class="bfgs-dot" style="background:var(--_puoli' + s.side + ')"></span><b>' + esc(names[k] || s.short) + '</b> ' +
      esc(s.name) + ' · ' + esc(sideName(s.side)) + ' · ' + esc(s.type) + ' · ' + s.points + esc(PTS) +
      (s.hive ? ' · ' + esc(TS.hive) : '') + (s.carrier && !s.hive ? ' · ' + esc(TS.carrier) : '') + '<br>' +
      esc(TS.rungot) + ' <b>' + SS.hits[o] + '/' + s.hitsMax + '</b>' +
      (alive ? ' · ' + esc(s.spores ? TS.sporet : TS.kilvet) + ' <b>' + SS.shield[o] + '</b>' + (s.spores ? '' : '/' + s.shieldsMax) +
        ' · ' + esc(TS.turretit) + ' <b>' + SS.turret[o] + '</b>' : '') +
      (ord ? ' · ' + esc(TS.kasky) + ' <b>' + esc(ORDER_NAME[ord] || ord) + '</b>' : '') +
      (state.length ? ' · ' + esc(state.join(', ')) : '') +
      (selected === k ? ' · <i>' + esc(TS.valittu) + '</i>' : '');
  }

  /* -------------------- piirto */
  function shipLenPx(size, scale) { return Math.max(SHIP_MINPX[size], SHIP_LEN[size] * scale); }

  function shipPose(k) {
    // palauttaa {x,y,h} interpoloituna (cm, asteet)
    const n = rec.nShips, S = rec.S, a = cur * n + k;
    let x = S.x[a] / 10, y = S.y[a] / 10, hd = S.h[a] / 10;
    if (frac > 0 && cur + 1 < rec.beats) {
      const b = (cur + 1) * n + k;
      const fb = S.flags[b];
      if (fb & (T().FLAGS.ALIVE | T().FLAGS.HULK)) {
        x += (S.x[b] / 10 - x) * frac; y += (S.y[b] / 10 - y) * frac;
        hd = lerpAngle(hd, S.h[b] / 10, frac);
      }
    }
    return { x, y, h: hd };
  }

  function draw() {
    if (!theme) readTheme();
    const ctx = canvas.getContext('2d');
    if (!ctx || !cssW) return;
    const tb = rec ? rec.table : tbl;
    const sc = cssW / tb.w;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.poyta;
    ctx.fillRect(0, 0, cssW, cssH);

    // ruudukko 30 cm
    ctx.strokeStyle = theme.viiva; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 30; x < tb.w; x += 30) { const px = Math.round(x * sc) + 0.5; ctx.moveTo(px, 0); ctx.lineTo(px, cssH); }
    for (let y = 30; y < tb.h; y += 30) { const py = Math.round(y * sc) + 0.5; ctx.moveTo(0, py); ctx.lineTo(cssW, py); }
    ctx.stroke();

    // mittakaava 30 cm
    const sx0 = 10, sy0 = cssH - 10;
    ctx.strokeStyle = theme.teksti; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.lineTo(sx0 + 30 * sc, sy0);
    ctx.moveTo(sx0, sy0 - 4); ctx.lineTo(sx0, sy0 + 2); ctx.moveTo(sx0 + 30 * sc, sy0 - 4); ctx.lineTo(sx0 + 30 * sc, sy0 + 2);
    ctx.stroke();
    ctx.fillStyle = theme.teksti; ctx.font = '600 10px ' + theme.font; ctx.textBaseline = 'bottom'; ctx.textAlign = 'left';
    ctx.fillText(TS.mittakaava, sx0, sy0 - 5);

    if (!rec) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '13px ' + theme.font;
      ctx.fillText(recording ? TS.simuloidaan : (error ? TS.virheLyhyt : TS.painaToista), cssW / 2, cssH / 2);
      return;
    }

    // maasto
    for (const t of rec.terrain) {
      ctx.save();
      ctx.translate(t.x * sc, t.y * sc); ctx.rotate(t.angle || 0);
      ctx.beginPath(); ctx.ellipse(0, 0, Math.max(2, t.rx * sc), Math.max(2, t.ry * sc), 0, 0, Math.PI * 2);
      ctx.globalAlpha = 0.08; ctx.fillStyle = theme.teksti; ctx.fill();
      ctx.globalAlpha = 0.5; ctx.strokeStyle = theme.viiva; ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // blast markerit
    const bOff = rec.blastOff[cur], bLen = rec.blastLen[cur];
    if (bLen) {
      const r = Math.max(2.5, 1.4 * sc);
      ctx.fillStyle = theme.teksti; ctx.globalAlpha = 0.16;
      ctx.beginPath();
      for (let p = bOff, e = bOff + 2 * bLen; p < e; p += 2) {
        const x = rec.blastData[p] / 10 * sc, y = rec.blastData[p + 1] / 10 * sc;
        ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // ordnance
    drawOrdnance(ctx, sc);

    // alukset
    const n = rec.nShips, S = rec.S, F = T().FLAGS, base = cur * n;
    for (let k = 0; k < n; k++) {
      const fl = S.flags[base + k];
      if (!(fl & (F.ALIVE | F.HULK))) continue;
      drawShip(ctx, sc, k, fl);
    }

    // efektit tällä beatilla
    drawFx(ctx, sc);

    // valinta + nimilappu
    const selK = selected >= 0 ? selected : hover;
    if (selK >= 0) {
      const fl = S.flags[base + selK];
      if (fl & (F.ALIVE | F.HULK)) {
        const p = shipPose(selK), s = rec.ships[selK];
        const L = shipLenPx(s.size, sc);
        ctx.strokeStyle = theme.korostus; ctx.lineWidth = 2; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.arc(p.x * sc, p.y * sc, L * 0.95 + 4, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        const label = names[selK] || s.short;
        ctx.font = '600 11px ' + theme.font; ctx.textBaseline = 'bottom';
        const tw = ctx.measureText(label).width;
        let lx = p.x * sc + L + 6, ly = p.y * sc - L * 0.6;
        if (lx + tw > cssW - 4) lx = p.x * sc - L - 6 - tw;
        if (ly < 14) ly = p.y * sc + L + 16;
        ctx.textAlign = 'left';
        ctx.globalAlpha = 0.85; ctx.fillStyle = theme.poyta; ctx.fillRect(lx - 3, ly - 13, tw + 6, 15);
        ctx.globalAlpha = 1; ctx.fillStyle = theme.teksti; ctx.fillText(label, lx, ly);
      }
    }
  }

  function drawShip(ctx, sc, k, fl) {
    const s = rec.ships[k], F = T().FLAGS, o = cur * rec.nShips + k;
    const p = shipPose(k);
    const x = p.x * sc, y = p.y * sc, L = shipLenPx(s.size, sc), W = L * (s.size === 0 ? 0.62 : 0.42);
    const col = s.side === 'A' ? theme.A : theme.B;
    if (fl & F.HULK) {
      ctx.strokeStyle = theme.himmea; ctx.lineWidth = 2;
      const r = L * 0.4;
      ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke();
      return;
    }
    // hive ship / carrier -kehä
    if (s.hive || s.carrier) {
      ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.globalAlpha = 0.75;
      ctx.setLineDash(s.hive ? [2, 2] : [4, 3]);
      ctx.beginPath(); ctx.arc(x, y, L * 0.78, 0, Math.PI * 2); ctx.stroke();
      if (s.hive) { ctx.beginPath(); ctx.arc(x, y, L * 0.78 + 3, 0, Math.PI * 2); ctx.stroke(); }
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    // brace-kehä
    if (fl & F.BRACE) {
      ctx.strokeStyle = theme.teksti; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, L * 0.62, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.save();
    ctx.translate(x, y); ctx.rotate(p.h * Math.PI / 180);
    ctx.beginPath();
    if (s.size === 0) {
      ctx.moveTo(L / 2, 0); ctx.lineTo(-L / 2, W / 2); ctx.lineTo(-L / 4, 0); ctx.lineTo(-L / 2, -W / 2);
    } else {
      ctx.moveTo(L / 2, 0); ctx.lineTo(L / 8, W / 2); ctx.lineTo(-L / 2, W / 2); ctx.lineTo(-L / 2.6, 0);
      ctx.lineTo(-L / 2, -W / 2); ctx.lineTo(L / 8, -W / 2);
    }
    ctx.closePath();
    if (fl & F.CRIPPLED) { ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); }
    else { ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = theme.poyta; ctx.lineWidth = 0.8; ctx.stroke(); }
    ctx.restore();
    // käskykirjain
    const ok = T().ORDER_KEYS[rec.S.order[o]];
    const letter = ok ? ORDER_LETTER[ok] : '';
    if (letter) {
      ctx.font = '700 9px ' + theme.font; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillStyle = theme.teksti;
      ctx.fillText(letter, x + L * 0.45, y - L * 0.35);
    }
    // rungot capitaleille
    if (s.size > 0) {
      const bw = Math.max(14, L * 1.1), bh = 3, bx = x - bw / 2, by = y + L * 0.55 + 2;
      ctx.fillStyle = theme.viiva; ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = col; ctx.fillRect(bx, by, bw * Math.max(0, Math.min(1, rec.S.hits[o] / s.hitsMax)), bh);
    }
  }

  function drawOrdnance(ctx, sc) {
    const d = rec.ordData, ST = T().ORD_STRIDE;
    const o1 = rec.ordStart[cur], e1 = rec.ordStart[cur + 1];
    let next = null;
    if (frac > 0 && cur + 1 < rec.beats) {
      next = new Map();
      for (let p = rec.ordStart[cur + 1]; p < rec.ordStart[cur + 2]; p += ST) next.set(d[p], p);
    }
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.font = '600 9px ' + theme.font;
    for (let p = o1; p < e1; p += ST) {
      let x = d[p + 3] / 10, y = d[p + 4] / 10, hd = d[p + 5] / 10;
      if (next && next.has(d[p])) {
        const q = next.get(d[p]);
        x += (d[q + 3] / 10 - x) * frac; y += (d[q + 4] / 10 - y) * frac;
        if (!d[p + 1]) hd = lerpAngle(hd, d[q + 5] / 10, frac);
      }
      const col = d[p + 2] === 1 ? theme.A : theme.B;
      const px = x * sc, py = y * sc, cnt = d[p + 6], mission = d[p + 7];
      if (d[p + 1]) {
        // attack craft -aalto: vinoneliö + laivuemäärä; CAP katkoviivalla
        const r = Math.max(4, 1.0 * sc);
        ctx.beginPath(); ctx.moveTo(px, py - r); ctx.lineTo(px + r, py); ctx.lineTo(px, py + r); ctx.lineTo(px - r, py); ctx.closePath();
        if (mission === 1) { ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.setLineDash([2, 2]); ctx.stroke(); ctx.setLineDash([]); }
        else { ctx.globalAlpha = 0.85; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = theme.poyta; ctx.lineWidth = 0.8; ctx.stroke(); }
        ctx.fillStyle = theme.teksti; ctx.fillText(String(cnt), px + r + 2, py);   // CAP = katkoviivareuna
      } else {
        // torpedosalvo: lyhyt viiva kulkusuuntaan + vahvuus
        const a = hd * Math.PI / 180, len = Math.max(8, 2.4 * sc);
        ctx.strokeStyle = col; ctx.lineWidth = mission === 3 ? 3 : 2;
        ctx.beginPath(); ctx.moveTo(px - Math.cos(a) * len, py - Math.sin(a) * len); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = theme.teksti; ctx.fillText(String(cnt), px + 4, py - 5);
      }
    }
  }

  function drawFx(ctx, sc) {
    const d = rec.fxData, ST = T().FX_STRIDE, FT = T().FX_TYPES;
    const a = rec.fxStart[cur], e = rec.fxStart[cur + 1];
    if (a === e) return;
    const fade = 1 - 0.6 * frac;
    for (let p = a; p < e; p += ST) {
      const type = d[p], side = d[p + 1];
      const x1 = d[p + 2] / 10 * sc, y1 = d[p + 3] / 10 * sc, x2 = d[p + 4] / 10 * sc, y2 = d[p + 5] / 10 * sc;
      const col = side === 1 ? theme.A : (side === 2 ? theme.B : theme.korostus);
      ctx.globalAlpha = 0.9 * fade;
      if (type === FT.battery || type === FT.lance || type === FT.beam) {
        ctx.strokeStyle = col; ctx.lineWidth = type === FT.lance ? 2.6 : 1.4;
        ctx.setLineDash(type === FT.battery ? [5, 3] : []);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
      } else if (type === FT.ram) {
        ctx.strokeStyle = theme.korostus; ctx.lineWidth = 2.5; const r = 7;
        ctx.beginPath(); ctx.moveTo(x1 - r, y1 - r); ctx.lineTo(x1 + r, y1 + r); ctx.moveTo(x1 + r, y1 - r); ctx.lineTo(x1 - r, y1 + r); ctx.stroke();
      } else {
        const r = type === FT.nova ? Math.max(8, 2.5 * sc) : (type === FT.boomSmall ? 5 : 10);
        ctx.strokeStyle = theme.korostus; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x1, y1, r, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 0.25 * fade; ctx.fillStyle = theme.korostus; ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  /* -------------------- osuma-testi */
  function shipAt(ev) {
    if (!rec) return -1;
    const r = canvas.getBoundingClientRect();
    const mx = ev.clientX - r.left, my = ev.clientY - r.top;
    const sc = cssW / rec.table.w;
    const n = rec.nShips, F = T().FLAGS, base = cur * n;
    let best = -1, bd = Infinity;
    for (let k = 0; k < n; k++) {
      if (!(rec.S.flags[base + k] & (F.ALIVE | F.HULK))) continue;
      const p = shipPose(k);
      const d = Math.hypot(p.x * sc - mx, p.y * sc - my);
      const lim = Math.max(12, shipLenPx(rec.ships[k].size, sc) * 0.8);
      if (d < lim && d < bd) { bd = d; best = k; }
    }
    return best;
  }

  /* -------------------- tapahtumat (kaikki irrotetaan destroyssa) */
  const cleanups = [];
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); cleanups.push(() => el.removeEventListener(ev, fn, opt)); };

  on(bPlay, 'click', () => { playing ? pause() : play(); });
  on(bPrevTurn, 'click', () => stepTurn(-1));
  on(bNextTurn, 'click', () => stepTurn(1));
  on(bPrevBm, 'click', () => stepBookmark(-1));
  on(bNextBm, 'click', () => stepBookmark(1));
  for (const b of speedBtns) on(b, 'click', () => { speed = +b.dataset.speed; setSpeedUi(); });
  on(chips, 'click', (ev) => {
    const b = ev.target && ev.target.closest ? ev.target.closest('button[data-bm]') : null;
    if (b) seekBookmark(+b.dataset.bm);
  });
  on(range, 'input', () => { if (rec) { cur = clampBeat(+range.value); frac = 0; accMs = 0; renderAll(); } });
  on(canvas, 'pointermove', (ev) => {
    if (ev.pointerType === 'touch') return;
    const k = shipAt(ev);
    if (k !== hover) { hover = k; renderInfo(); if (!playing) draw(); }
  });
  on(canvas, 'pointerleave', () => { if (hover >= 0) { hover = -1; renderInfo(); if (!playing) draw(); } });
  on(canvas, 'click', (ev) => {
    const k = shipAt(ev);
    selected = k;
    renderInfo(); if (!playing) draw();
  });
  on(wrap, 'keydown', (ev) => {
    if (ev.target !== wrap && ev.target !== canvas) return;
    let handled = true;
    switch (ev.key) {
      case ' ': case 'Spacebar': playing ? pause() : play(); break;
      case 'ArrowLeft': if (ev.shiftKey) stepTurn(-1); else seekBeat(cur - 1); break;
      case 'ArrowRight': if (ev.shiftKey) stepTurn(1); else seekBeat(cur + 1); break;
      case 'PageUp': stepBookmark(-1); break;
      case 'PageDown': stepBookmark(1); break;
      case 'Home': seekBeat(0); break;
      case 'End': if (rec) seekBeat(rec.beats - 1); break;
      default: handled = false;
    }
    if (handled) ev.preventDefault();
  });

  /* -------------------- havaitsijat */
  let ro = null, io = null, mo = null, mq = null;
  const onTheme = () => { readTheme(); draw(); };
  if (root.ResizeObserver) { ro = new ResizeObserver(() => resize()); ro.observe(stage); }
  else { const f = () => resize(); root.addEventListener('resize', f); cleanups.push(() => root.removeEventListener('resize', f)); }
  if (root.IntersectionObserver) {
    io = new IntersectionObserver((ents) => {
      for (const e of ents) visible = e.isIntersecting;
      if (visible) {
        if (recordMode === 'visible') startRecording();
        kick();
      }
    }, { rootMargin: '200px 0px' });
    io.observe(wrap);
  } else { visible = true; if (recordMode === 'visible') startRecording(); }
  if (root.matchMedia) {
    mq = root.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', onTheme); else if (mq.addListener) mq.addListener(onTheme);
  }
  if (root.MutationObserver) {
    mo = new MutationObserver(onTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  }

  readTheme();
  resize();
  if (recordMode === 'now') startRecording();
  updateButtons();

  function destroy() {
    if (destroyed) return;
    destroyed = true; playing = false;
    if (soiva === self) soiva = null;
    if (job) { job.release(); job = null; }
    if (raf) cancelAnimationFrame(raf);
    for (const f of cleanups) f();
    cleanups.length = 0;
    if (ro) ro.disconnect(); if (io) io.disconnect(); if (mo) mo.disconnect();
    if (mq) { if (mq.removeEventListener) mq.removeEventListener('change', onTheme); else if (mq.removeListener) mq.removeListener(onTheme); }
    wrap.remove();
  }

  function setFootnote(text, warn) {
    if (!elFoot) return;
    elFoot.textContent = text || ' ';
    elFoot.classList.toggle('warn', !!warn);
  }

  self = {
    element: wrap,
    seekBeat, seekBookmark, play, pause, destroy, setFootnote,
    record: () => startRecording(),
    get recording() { return rec; },
    get beat() { return cur; },
    get playing() { return playing; },
    get destroyed() { return destroyed; },
    get bookmarks() { return bms.map(b => Object.assign({}, b)); }
  };
  return self;
}

root.BFGSoitin = {
  create, DEFAULT_HIDDEN_KINDS: DEFAULT_HIDDEN_KINDS.slice(), SPEEDS: SPEEDS.slice(),
  /* Testejä ja diagnostiikkaa varten: tallennusjonon tila ja suora hankinta
     (sama polku jota create käyttää; palauttaa { promise, release }). */
  _jono: () => ({ cached: recCache.size, queued: recQueue.length, running: !!recRunning }),
  _hanki: acquire
};

})(typeof window !== 'undefined' ? window : globalThis);
