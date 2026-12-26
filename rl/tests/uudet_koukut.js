'use strict';

/**
 * uudet_koukut.js — vaiheen 2 päätöstyyppien (7 irtautuminen, 8 Reload, 9 Nova, 10 koneiden tehtävä)
 * kestävyystesti: satunnaispolitiikka (kaikki tyypit) molemmin puolin kaikissa vaiheissa, pelit
 * päättyvät ilman kaatumista, jokaista uutta tyyppiä syntyy, valinnat ovat ehdokasjoukossa ja
 * piirteet ovat äärellisiä. Lisäksi: vanhat painot (meta.dtypes puuttuu) eivät tee uusia päätöksiä.
 *
 *   node rl/tests/uudet_koukut.js [pelejä per vaihe]
 */

const RL = require('../js/rl_hooks');
const { Policy } = require('../js/policy');
const { sampleGame, loadStages } = require('../js/stages');

const per = Number(process.argv[2] || 12);
RL.loadEngine();
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.log('  FAIL ' + msg); } else console.log('  ok   ' + msg); };

RL.policies.cur = Policy.random(7);
const stages = Object.keys(loadStages());
let games = 0, crashes = 0, skipped = 0;
const errs = [];
RL.recorder.reset();
RL.configure({ sides: { A: { kind: 'policy', policy: 'cur', record: true }, B: { kind: 'policy', policy: 'cur', record: true } }, rngSeed: 11, temperature: 1 });
for (const st of stages) {
  for (let i = 0; i < per; i++) {
    const seed = 7_300_000 + games;
    try {
      const gs = sampleGame(st, i, seed);
      RL.playGame(seed, gs.opts, gs.meta);
    } catch (e) {
      /* laajat listat (minRosters) tarvitsevat BFG_EXTRA_BUILDS-ympäristömuuttujan: ilman sitä peli ohitetaan */
      if (/BFG_EXTRA_BUILDS/.test(String(e && e.message))) { games++; skipped++; continue; }
      crashes++; if (errs.length < 5) errs.push(st + ' ' + seed + ': ' + (e && e.stack || e).toString().split('\n').slice(0, 3).join(' | '));
    }
    games++;
  }
}
const D = RL.stats.decisions;
ok(crashes === 0, `satunnaispolitiikka molemmin puolin: ${games - skipped} peliä ${stages.length} vaiheessa (ohitettu ${skipped}: BFG_EXTRA_BUILDS), kaatumisia ${crashes}` + (errs.length ? '\n       ' + errs.join('\n       ') : ''));
ok(D[7] > 0 && D[8] > 0 && D[10] > 0, `uusia päätöksiä: irtautuminen ${D[7]}, reload ${D[8]}, nova ${D[9]}, koneiden tehtävä ${D[10]}`);
{
  const act = RL.recorder.action.view(), co = RL.recorder.candOff.view();
  let bad = 0;
  for (let i = 0; i < RL.recorder.n; i++) if (act[i] < 0 || act[i] >= co[i + 1] - co[i]) bad++;
  ok(bad === 0, `valinnat ehdokasjoukossa (${bad} virhettä / ${RL.recorder.n})`);
  let nan = 0;
  for (const k of ['glob', 'cands', 'ships']) { const v = RL.recorder[k].view(); for (let i = 0; i < v.length; i++) if (!Number.isFinite(v[i]) || Math.abs(v[i]) > 1.0001) nan++; }
  ok(nan === 0, `piirteet äärellisiä ja |x| ≤ 1 (${nan} poikkeamaa)`);
}

/* vanhat painot: meta.dtypes puuttuu → uudet tyypit opettajalle, ei tallennusta */
const old = Policy.random(8);
old.meta = { version: 1 };
RL.policies.old = old;
RL.recorder.reset();
RL.configure({ sides: { A: { kind: 'argmax', policy: 'old', record: true }, B: { kind: 'teacher', record: false } }, rngSeed: 3 });
for (let i = 0; i < 6; i++) { const seed = 7_400_000 + i; const gs = sampleGame('s4_fe1200_v4', i, seed); RL.playGame(seed, gs.opts, gs.meta); }
const dt = RL.recorder.dtype.view();
let newRec = 0;
for (let i = 0; i < RL.recorder.n; i++) if (dt[i] >= 7) newRec++;
ok(newRec === 0 && RL.stats.decisions.slice(7).every(x => x === 0), `vanhat painot: uusia päätöksiä ${RL.stats.decisions.slice(7).join('/')}, tallennettu ${newRec}`);

console.log(fails ? `\nFAIL uudet_koukut (${fails})` : '\nPASS uudet_koukut');
process.exit(fails ? 1 : 0);
