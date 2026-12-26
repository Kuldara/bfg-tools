'use strict';

/**
 * stages.js — opetussuunnitelman vaiheet: mitä laivastoja, mikä skenaario, mikä doktriini.
 *
 * Vaihe on JSON-määrittely (rl/configs/stages.json). sampleGame(stage, i, seed) palauttaa
 * { opts, meta }: moottorin opts (ilman headless-lippua) ja metatiedot tallennetta varten.
 * Listojen puolet vaihdetaan joka toisessa pelissä (i pariton), jotta pystytys- ja
 * aloittajaharha kumoutuu (tools/matsi.js:n periaate).
 *
 * Kentät:
 *   scenarioType   'cruiserclash' | 'fleetengagement'
 *   maxTurns       (valinnainen)
 *   terrain        'open' (oletus) | 'random' | 'training' | 'phase1'
 *   pairs          [{ A: { faction, ships, squads?, rerolls? }, B: {...} }]  kiinteät parit (arvotaan tasan)
 *   rosters        'all' | 'home' | [rosterId…]  → satunnainen pari (peilit sallittu, mirror:false estää);
 *                  'home' = vain omat rosterit, vaikka BFG_EXTRA_BUILDS olisi ladannut lisää
 *   rostersA/B     kuten rosters, mutta puolikohtaisesti (toinen puuttuu → rosters); puolet vaihtuvat silti
 *                  joka toisessa pelissä, esim. orkkien parhaat buildit vs omat rosterit (22.10.2026)
 *   subsetPoints   N → rosterista satunnainen osajoukko ≤ N pistettä (ilman laivueita)
 *   squadrons      true → rosterin laivuejako käyttöön (vain kokonaiset rosterit)
 *   rerolls        true → rosterin re-rollit käyttöön
 *   doctrine       'auto' | 'v2' | 'v3' | { … }  molemmille puolille (tyranidit: v3 → hive + kytkimet)
 *   doctrineA/B    puolikohtainen ohitus (seuraa listaa, ei puolta)
 *   minRosters     N → virhe, jos ladattuja rostereita on vähemmän (laajat listat tarvitsevat
 *                  ympäristömuuttujan BFG_EXTRA_BUILDS, esim. tutkimus/listat/satunnaiset_1200.builds.js)
 *   mix            [[vaihe, paino], …] → jokainen peli arpoo osavaiheen omasta virrastaan (sama siemen = sama
 *                  osavaihe); meta.stage = "seka/osavaihe" (19.10.2026: maasto ja laajat listat koulutukseen)
 */

const fs = require('fs');
const path = require('path');
const { makeRng } = require('./policy');

const CONFIG_DIR = path.resolve(__dirname, '..', 'configs');

function loadStages() {
  return JSON.parse(fs.readFileSync(path.join(CONFIG_DIR, 'stages.json'), 'utf8'));
}

function resolveStage(spec) {
  if (typeof spec === 'string') {
    const all = loadStages();
    if (!all[spec]) throw new Error('tuntematon vaihe: ' + spec + ' (' + Object.keys(all).join(', ') + ')');
    return Object.assign({ name: spec }, all[spec]);
  }
  return spec;
}

function rosterList(stage) {
  const R = global.BFG.ROSTERS;
  if (stage.minRosters && Object.keys(R).length < stage.minRosters) {
    throw new Error('vaihe ' + (stage.name || '?') + ' tarvitsee ≥ ' + stage.minRosters + ' rosteria, ladattu ' +
      Object.keys(R).length + ' (aseta BFG_EXTRA_BUILDS=tutkimus/listat/satunnaiset_1200.builds.js)');
  }
  if (stage.rosters === 'all' || stage.rosters === true) return Object.keys(R);
  /* 'home' = omat rosterit (js/rules.js), ei BFG_EXTRA_BUILDS-tiedostoista ladattuja (niillä source.file) */
  if (stage.rosters === 'home') return Object.keys(R).filter(k => !(R[k].source && R[k].source.file));
  if (Array.isArray(stage.rosters)) {
    for (const id of stage.rosters) if (!R[id]) throw new Error('tuntematon rosteri: ' + id + ' (lisälistat tarvitsevat BFG_EXTRA_BUILDS-ympäristömuuttujan)');
    return stage.rosters.slice();
  }
  return [];
}

function doctrineFor(stage, sideKey) {
  const d = stage['doctrine' + sideKey] !== undefined ? stage['doctrine' + sideKey] : stage.doctrine;
  if (d === undefined || d === null || d === 'auto') return undefined;
  if (typeof d === 'string') return { preset: d };
  return Object.assign({}, d);
}

/** Rosterin satunnainen osajoukko ≤ budget pistettä: ensin yksi capital (jos on), sitten täyttö. */
function subsetOf(roster, budget, rng) {
  const P = global.BFG.PROFILES;
  const keys = roster.ships.slice();
  for (let i = keys.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [keys[i], keys[j]] = [keys[j], keys[i]]; }
  const out = [];
  let pts = 0;
  const cap = keys.find(k => P[k].type !== 'Escort' && P[k].points <= budget);
  if (cap) { out.push(cap); pts += P[cap].points; keys.splice(keys.indexOf(cap), 1); }
  for (const k of keys) {
    if (pts + P[k].points <= budget) { out.push(k); pts += P[k].points; }
  }
  if (!out.length) { out.push(keys[0]); pts = P[keys[0]].points; }
  return { ships: out, points: pts };
}

/** { A: side, B: side } missä side = { faction, ships, squads?, rerolls?, label } */
function sampleLists(stage, rng) {
  if (stage.pairs && stage.pairs.length) {
    const pr = stage.pairs[Math.floor(rng() * stage.pairs.length)];
    /* Puoli voi olla myos rosteriviite: { roster: 'own_admech' } (laivueet/re-rollit vaiheen
       squadrons/rerolls-lippujen mukaan) — analyysiajot (rl/py/matrix.py) rakentavat parit nain. */
    const mk = (s, lab) => {
      if (s && s.roster) {
        const r = global.BFG.ROSTERS[s.roster];
        if (!r) throw new Error('tuntematon rosteri: ' + s.roster);
        return { faction: r.faction, ships: r.ships.slice(), squads: stage.squadrons ? (r.squads || []) : undefined,
          rerolls: stage.rerolls ? (r.rerolls || 0) : undefined, label: s.label || s.roster };
      }
      return { faction: s.faction, ships: s.ships.slice(), squads: s.squads, rerolls: s.rerolls, label: s.label || lab };
    };
    return { A: mk(pr.A, 'A'), B: mk(pr.B, 'B') };
  }
  const R = global.BFG.ROSTERS;
  let idsA, idsB;
  if (stage.rostersA || stage.rostersB) {
    /* puolikohtaiset listat (22.10.2026: orkkien parhaat buildit vs omat rosterit); puolet vaihtuvat silti
       joka toisessa pelissä (sampleGame), joten agentti pelaa kumpaakin puolta */
    idsA = rosterList(Object.assign({}, stage, { rosters: stage.rostersA || stage.rosters }));
    idsB = rosterList(Object.assign({}, stage, { rosters: stage.rostersB || stage.rosters }));
  } else {
    idsA = idsB = rosterList(stage);
  }
  if (!idsA.length || !idsB.length) throw new Error('vaiheella ei ole pareja eikä rostereita: ' + (stage.name || '?'));
  const ids = idsA;
  let ia = Math.floor(rng() * idsA.length), ib = Math.floor(rng() * idsB.length);
  if (stage.mirror === false && idsA === idsB && ids.length > 1) while (ib === ia) ib = Math.floor(rng() * ids.length);
  const mk = (id) => {
    const r = R[id];
    if (stage.subsetPoints) {
      const sub = subsetOf(r, stage.subsetPoints, rng);
      return { faction: r.faction, ships: sub.ships, label: id + '@' + sub.points };
    }
    return { faction: r.faction, ships: r.ships.slice(), squads: stage.squadrons ? (r.squads || []) : undefined,
      rerolls: stage.rerolls ? (r.rerolls || 0) : undefined, label: id };
  };
  return { A: mk(idsA[ia]), B: mk(idsB[ib]) };
}

/**
 * i = pelin järjestysnumero erässä (puolenvaihto parittomilla), seed = moottorin siemen.
 * Listojen arvonta käyttää omaa virtaa (seed ^ vakio), joten sama (vaihe, seed) antaa saman pelin.
 */
function sampleGame(stageSpec, i, seed) {
  const stage = resolveStage(stageSpec);
  if (stage.mix) {
    const u = makeRng(((seed >>> 0) ^ 0x51ED270B) >>> 0)();
    const tot = stage.mix.reduce((a, m) => a + m[1], 0);
    let acc = 0, pick = stage.mix[stage.mix.length - 1][0];
    for (const [name, w] of stage.mix) { acc += w / tot; if (u < acc) { pick = name; break; } }
    const sub = sampleGame(pick, i, seed);
    sub.meta.stage = (stage.name || 'seka') + '/' + sub.meta.stage;
    return sub;
  }
  const rng = makeRng(((seed >>> 0) ^ 0x7A3D11C9) >>> 0);
  const lists = sampleLists(stage, rng);
  const swap = stage.swap !== false && (i % 2 === 1);
  const first = swap ? 'B' : 'A', second = swap ? 'A' : 'B';
  const la = lists.A, lb = lists.B;
  const opts = {
    scenarioType: stage.scenarioType || 'cruiserclash',
    factions: { [first]: la.faction, [second]: lb.faction },
    fleets: { [first]: la.ships, [second]: lb.ships },
    skills: { A: 100, B: 100 },
    terrain: stage.terrain || 'open',
  };
  if (stage.maxTurns) opts.maxTurns = stage.maxTurns;
  const dA = doctrineFor(stage, 'A'), dB = doctrineFor(stage, 'B');
  if (dA || dB) { opts.doctrine = {}; if (dA) opts.doctrine[first] = dA; if (dB) opts.doctrine[second] = dB; }
  if (la.squads !== undefined || lb.squads !== undefined) {
    opts.squadrons = { [first]: la.squads || [], [second]: lb.squads || [] };
  }
  if (la.rerolls !== undefined || lb.rerolls !== undefined) {
    opts.rerolls = { [first]: la.rerolls || 0, [second]: lb.rerolls || 0 };
  }
  const meta = { stage: stage.name || 'inline', listA: swap ? lb.label : la.label, listB: swap ? la.label : lb.label, swapped: swap };
  return { opts, meta, stage };
}

module.exports = { loadStages, resolveStage, sampleGame, sampleLists, subsetOf, CONFIG_DIR };
