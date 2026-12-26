/* ==========================================================================
   pelaa-taistelu.js — taistelutapahtumien tallennin pelaa.html:lle
   ("kuka ampui ketä millä aseella ja mitä sai aikaan").

   Moottori kirjoittaa tulokset vain suomenkieliseen tekstilokiin. Tämä tiedosto
   käärii Game.prototype:n tulifunktiot (generaattorit) ohuella kääreellä, joka
   kirjaa jokaisesta laukauksesta rakenteisen tapahtuman g._ev-taulukkoon:
   ampuja, ase, kohde, osumat, kilpiin menneet osumat, vauriot, kriittiset,
   cripplaus ja tuho. Kääre EI kuluta noppia eikä muuta pelitilaa (lukee vain
   aluksia ja lokirivejä), joten determinismi ja toisto siemenestä säilyvät
   (02_ARKKITEHTUURI invariantti 1). Ladataan vain pelaa.html:ssä, index.html
   ja tutkimusajot eivät käytä sitä.

   Tapahtuma:
     { id, kind: 'gun'|'squad'|'nova'|'ordnance'|'gunord'|'ram'|'board',
       turn, phase, active, side, shooter, shooters, wname, wtype, target,
       tname, line0, line1, hits, shield, braced, dmg, per: [{i,d}], crits,
       crippled: [i], destroyed: [i], by, pending }
   by: 'you' | 'auto' (pelaajan puolella AI:n automaatio) | null (botti /
   neuroverkko tai sääntö: ainoa laillinen kohde) — Peli asettaa g._shotBy
   kohdepäätöksen yhteydessä (js/pelaa.js humanDecide).
   ========================================================================== */
(function () {
'use strict';
const W = (typeof window !== 'undefined') ? window : global;

const HITS_RE = /→ (\d+) osumaa/g;
const SHIELD_RE = /Kilvet imivät (\d+) osumaa/g;
const BRACE_RE = /Brace torjui (\d+) vauriota/g;

function sumRe(lines, a, b, re) {
  let n = 0;
  for (let i = a; i < b; i++) {
    const t = lines[i] && lines[i].text;
    if (!t) continue;
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(t))) n += Number(m[1]);
  }
  return n;
}

function idx(g, s) { return s ? g.ships.indexOf(s) : -1; }

function snapshot(g) {
  return g.ships.map(s => ({ h: s.hits, c: s.crits.length, cr: !!s.crippled, al: !!s.alive }));
}

/** Kääreen alku: tallentaa tapahtuman (pending) ja alkutilan. */
function begin(g, kind, a) {
  if (!g._ev) g._ev = [];
  g._evDepth = (g._evDepth || 0) + 1;
  if (g._evDepth > 1) return null;                 // sisäkkäinen kutsu (esim. ryhmätuli → ase): ulompi kirjaa
  const rec = Object.assign({
    id: g._ev.length, kind, turn: g.turn, phase: g.phaseName, active: g.activeFleet,
    line0: g.logLines.length, line1: null, pending: true, by: null,
  }, a);
  const sh = rec.shooter >= 0 ? g.ships[rec.shooter] : null;
  rec.side = sh ? sh.fleet : (a.side || null);
  if (g._shotBy && rec.shooter >= 0 && g._shotBy.s === rec.shooter && (kind === 'gun' || kind === 'squad' || kind === 'nova')) {
    rec.by = g._shotBy.by;
  }
  if (kind === 'gun' || kind === 'squad' || kind === 'nova') g._shotBy = null;
  rec._before = snapshot(g);
  g._ev.push(rec);
  return rec;
}

/** Kääreen loppu: laskee tuloksen alkutilan ja nykytilan erosta + lokiriveistä. */
function end(g, rec) {
  g._evDepth = Math.max(0, (g._evDepth || 1) - 1);
  if (!rec) return;
  const before = rec._before;
  delete rec._before;
  rec.line1 = g.logLines.length;
  rec.pending = false;
  rec.hits = sumRe(g.logLines, rec.line0, rec.line1, HITS_RE);
  rec.shield = sumRe(g.logLines, rec.line0, rec.line1, SHIELD_RE);
  rec.braced = sumRe(g.logLines, rec.line0, rec.line1, BRACE_RE);
  rec.per = []; rec.crippled = []; rec.destroyed = []; rec.dmg = 0; rec.crits = 0;
  g.ships.forEach((s, i) => {
    const b = before[i];
    if (!b) return;
    const d = b.h - s.hits;
    if (d > 0) { rec.per.push({ i, d }); rec.dmg += d; }
    if (s.crits.length > b.c) rec.crits += s.crits.length - b.c;
    if (!b.cr && s.crippled) rec.crippled.push(i);
    if (b.al && !s.alive) rec.destroyed.push(i);
  });
}

function abort(g, rec) {
  /* NeedInput (esim. Brace-kysymys kesken laukauksen) tai virhe: tapahtuma jää kesken-tilaan */
  g._evDepth = Math.max(0, (g._evDepth || 1) - 1);
  if (rec) { delete rec._before; rec.line1 = g.logLines.length; }
}

function wrap(proto, name, describe) {
  const orig = proto[name];
  if (typeof orig !== 'function' || orig.__bfgEv) return false;
  const wrapped = function* (...args) {
    let info;
    try { info = describe(this, args); } catch (e) { info = { kind: name, shooter: -1, shooters: [], target: -1, tname: '' }; }
    const rec = begin(this, info.kind || name, info);
    let r;
    try { r = yield* orig.apply(this, args); }
    catch (e) { abort(this, rec); throw e; }
    end(this, rec);
    return r;
  };
  wrapped.__bfgEv = true;
  wrapped.__orig = orig;
  proto[name] = wrapped;
  return true;
}

const wInfo = (w) => ({ wname: w ? (w.name || w.fi || w.type) : '', wtype: w ? w.type : '' });

function install(proto) {
  if (!proto || proto.__bfgEvInstalled) return false;
  proto.__bfgEvInstalled = true;
  const gun = (kind) => (g, [ship, w, target]) => Object.assign({ kind, shooter: idx(g, ship), shooters: [idx(g, ship)],
    target: idx(g, target), tname: target ? target.short : '' }, wInfo(w));
  wrap(proto, 'fireBattery', gun('gun'));
  wrap(proto, 'fireLance', gun('gun'));
  wrap(proto, 'fireBombardment', gun('gun'));
  wrap(proto, 'fireNova', (g, [ship, w]) => Object.assign({ kind: 'nova', shooter: idx(g, ship), shooters: [idx(g, ship)], target: -1, tname: 'template' }, wInfo(w)));
  wrap(proto, 'fireBatteryGroup', (g, [unit, grp]) => {
    const firers = grp && grp.entries ? [...new Set(grp.entries.map(e => e.ship))] : [];
    const w = grp && grp.entries && grp.entries[0] ? grp.entries[0].w : null;
    return Object.assign({ kind: 'squad', shooter: idx(g, firers[0]), shooters: firers.map(s => idx(g, s)),
      target: idx(g, grp && grp.aim), tname: grp && grp.aim ? grp.aim.short : '' }, wInfo(w));
  });
  wrap(proto, 'fireAtOrdnance', (g, [ship, w, marker]) => Object.assign({ kind: 'gunord', shooter: idx(g, ship), shooters: [idx(g, ship)],
    target: -1, tname: marker && marker.kind === 'torp' ? 'torpedo salvo' : 'attack craft' }, wInfo(w)));
  wrap(proto, 'ordnanceVsShip', (g, [m, ship]) => {
    const owner = m && m.owner ? g.ships.find(s => s.id === m.owner) : null;
    return { kind: 'ordnance', shooter: idx(g, owner), shooters: owner ? [idx(g, owner)] : [], side: m ? m.fleet : null,
      target: idx(g, ship), tname: ship ? ship.short : '',
      wname: m && m.kind === 'torp' ? 'torpedoes' + (m.str ? ' (' + m.str + ')' : '') : 'attack craft' + (m && m.markers ? ' ×' + m.markers.length : ''),
      wtype: m && m.kind === 'torp' ? 'torpedo' : 'craft' };
  });
  wrap(proto, 'resolveRam', (g, [ship, target]) => ({ kind: 'ram', shooter: idx(g, ship), shooters: [idx(g, ship)],
    target: idx(g, target), tname: target ? target.short : '', wname: 'ramming', wtype: 'ram' }));
  wrap(proto, 'boardingAction', (g, [a, b, cont]) => ({ kind: 'board', shooter: idx(g, a), shooters: [idx(g, a)],
    target: idx(g, b), tname: b ? b.short : '', wname: cont ? 'boarding (continued)' : 'boarding', wtype: 'board' }));
  return true;
}

/** Tapahtumat, joiden turn/phase/active vastaa avainta (Peli.phaseKey: "turn/active/phase"). */
function inPhase(g, key) {
  return (g && g._ev || []).filter(e => (e.turn + '/' + e.active + '/' + e.phase) === key);
}

/** Lyhyt englanninkielinen tulos: "4 hits · 2 on shields · −2 · crit · CRIPPLED". */
function resultText(g, e) {
  if (e.pending) return 'in progress…';
  const parts = [];
  if (e.kind === 'gunord') return e.hits ? e.hits + ' hit' + (e.hits > 1 ? 's' : '') : 'missed';
  if (e.kind === 'board') {
    if (e.dmg) parts.push('−' + e.dmg + ' total');
  } else if (e.hits != null && (e.kind === 'gun' || e.kind === 'squad' || e.kind === 'ram')) {
    parts.push(e.hits ? e.hits + ' hit' + (e.hits > 1 ? 's' : '') : 'no hits');
  }
  if (e.shield) parts.push(e.shield + ' on shields');
  if (e.braced) parts.push(e.braced + ' braced');
  const enemyDmg = e.per.filter(p => g.ships[p.i] && g.ships[p.i].fleet !== e.side).reduce((n, p) => n + p.d, 0);
  const ownDmg = e.per.filter(p => g.ships[p.i] && g.ships[p.i].fleet === e.side).reduce((n, p) => n + p.d, 0);
  if (enemyDmg) parts.push('−' + enemyDmg + ' damage');
  if (ownDmg) parts.push(ownDmg + ' to own ship' + (ownDmg > 1 ? 's' : ''));
  if (e.crits) parts.push(e.crits + ' crit' + (e.crits > 1 ? 's' : ''));
  for (const i of e.crippled) parts.push((g.ships[i] ? g.ships[i].short : '?') + ' CRIPPLED');
  for (const i of e.destroyed) parts.push((g.ships[i] ? g.ships[i].short : '?') + ' DESTROYED');
  if (!parts.length) parts.push(e.kind === 'ordnance' ? 'no effect' : 'no effect');
  return parts.join(' · ');
}

const API = { install, inPhase, resultText, wrap };
W.BFGTaistelu = API;
if (W.BFGEngine && W.BFGEngine.Game) install(W.BFGEngine.Game.prototype);
if (typeof module !== 'undefined' && module.exports) module.exports = API;
})();
