/* ==========================================================================
   terrain.js — Celestial Phenomena, Method 2 (Rulebook v1.10 s. 104–113)

   "Divide the table into 60cm square areas. Next roll a D6 for each area.
    On a 4 or more the area contains celestial phenomena which is determined
    using the appropriate battlezone generator." (s. 104)

   Kaikki kuusi battlezone-generaattoria ovat sääntökirjan s. 106–107
   taulukoita sanatarkasti. Kokoheitot ovat s. 109–113.

   TALON SÄÄNTÖ (valinnainen, oletuksena päällä): myös sijainti sektorin
   sisällä arvotaan — D6 X-suunnalle ja D6 Y-suunnalle, kumpikin yksi
   kuudesosakaista. RAW sallii sijoittaa vapaasti sektorin sisälle, mikä
   jättäisi viimeisen neuvottelunpaikan pelaajien väliin. Randomointi
   poistaa senkin: kumpikaan pelaaja ei päätä maastosta mitään.
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const Dice = B.Dice;

/* ------------------------------------------------------- BATTLEZONE-TAULUKOT
   Jokainen palauttaa listan { kind, n } — kind on 'asteroid' | 'gas' |
   'planet' | 'rift' | 'effect'. 'effect' on koko pöydän ilmiö (solar flare,
   radiation burst), jota ei sijoiteta kappaleena.                          */

function planetSize(dice, largeTable) {
  const r = dice.d6();
  if (largeTable) return r <= 3 ? 'small' : 'large';   // Outer Reaches
  return r <= 5 ? 'small' : 'medium';
}

const BATTLEZONES = {
  flare: {
    key: 'flare', fi: 'Flare Region', desc: 'Lähinnä aurinkoa — soihtuja ja säteilyä.',
    roll: function (d) {
      const r = d.d6();
      if (r === 1 || r === 2) return { rolled: r, out: [{ kind: 'effect', what: 'Solar flare' }] };
      if (r === 3) return { rolled: r, out: [{ kind: 'effect', what: 'Radiation burst' }] };
      if (r === 4) return { rolled: r, out: [{ kind: 'asteroid', n: 1 }] };
      if (r === 5) return { rolled: r, out: [{ kind: 'gas', n: d.d3() }] };
      return { rolled: r, out: [{ kind: 'planet', n: 1, size: planetSize(d) }] };
    }
  },
  mercurial: {
    key: 'mercurial', fi: 'Mercurial Zone', desc: 'Auringon lähialue, harvempia soihtuja.',
    roll: function (d) {
      const r = d.d6();
      if (r === 1) return { rolled: r, out: [{ kind: 'effect', what: 'Solar flare' }] };
      if (r === 2) return { rolled: r, out: [{ kind: 'effect', what: 'Radiation burst' }] };
      if (r === 3) return { rolled: r, out: [{ kind: 'asteroid', n: 1 }] };
      if (r === 4 || r === 5) return { rolled: r, out: [{ kind: 'gas', n: d.d3() }] };
      return { rolled: r, out: [{ kind: 'planet', n: 1, size: planetSize(d) }] };
    }
  },
  inner: {
    key: 'inner', fi: 'Inner Biosphere', desc: 'Asuttuja maailmoja, satunnaisia soihtuja.',
    roll: function (d) {
      const r = d.d6();
      if (r === 1) {
        const r2 = d.d6();
        return { rolled: r, sub: r2,
          out: [{ kind: 'effect', what: r2 <= 3 ? 'Radiation burst' : 'Solar flare' }] };
      }
      if (r === 2) return { rolled: r, out: [{ kind: 'asteroid', n: 1 }] };
      if (r === 3) return { rolled: r, out: [{ kind: 'asteroid', n: d.d3() }] };
      if (r === 4 || r === 5) return { rolled: r, out: [{ kind: 'gas', n: d.d3() }] };
      return { rolled: r, out: [{ kind: 'planet', n: 1, size: planetSize(d) }] };
    }
  },
  primary: {
    key: 'primary', fi: 'Primary Biosphere', desc: 'Vakioalue: ei soihtuja eikä säteilyä.',
    roll: function (d) {
      const r = d.d6();
      if (r === 1) return { rolled: r, out: [{ kind: 'asteroid', n: 1 }] };
      if (r === 2) return { rolled: r, out: [{ kind: 'asteroid', n: d.d3() }] };
      if (r === 3) return { rolled: r, out: [{ kind: 'gas', n: 1 }] };
      if (r === 4) return { rolled: r, out: [{ kind: 'gas', n: d.d3() }] };
      return { rolled: r, out: [{ kind: 'planet', n: 1, size: planetSize(d) }] };
    }
  },
  outer: {
    key: 'outer', fi: 'Outer Reaches', desc: 'Kaasujättiläisiä ja tiheitä asteroidikenttiä.',
    roll: function (d) {
      const r = d.d6();
      if (r === 1) return { rolled: r, out: [{ kind: 'asteroid', n: d.d3() + 1 }] };
      if (r === 2) return { rolled: r, out: [{ kind: 'asteroid', n: d.d3() }] };
      if (r === 3) return { rolled: r, out: [{ kind: 'gas', n: d.d3() }] };
      if (r === 4) return { rolled: r, out: [{ kind: 'gas', n: 1 }] };
      return { rolled: r, out: [{ kind: 'planet', n: 1, size: planetSize(d, true) }] };
    }
  },
  deep: {
    key: 'deep', fi: 'Deep Space', desc: 'Hyppypisteitä ja warp-riftejä.',
    roll: function (d) {
      const r = d.d6();
      if (r === 1) return { rolled: r, out: [{ kind: 'asteroid', n: d.d3() }] };
      if (r === 2) return { rolled: r, out: [{ kind: 'asteroid', n: 1 }] };
      if (r === 3) return { rolled: r, out: [{ kind: 'gas', n: d.d3() }] };
      if (r === 4) return { rolled: r, out: [{ kind: 'gas', n: 1 }] };
      if (r === 5) return { rolled: r, out: [{ kind: 'rift', n: 1 }] };
      return { rolled: r, out: [{ kind: 'planet', n: 1, size: 'small' }] };
    }
  }
};

/* -------------------------------------------------------------- PÖYTÄKOOT */
const TABLE_PRESETS = {
  cruiserClash: { key: 'cruiserClash', w: 90,  h: 60,  zone: 15, fi: '90 × 60 cm — Cruiser Clash' },
  standard:     { key: 'standard',     w: 120, h: 90,  zone: 20, fi: '120 × 90 cm — 4 × 3 jalkaa' },
  full:         { key: 'full',         w: 180, h: 120, zone: 30, fi: '180 × 120 cm — 6 × 4 jalkaa' }
};

/* ------------------------------------------------------------- KOKOHEITOT
   Rulebook s. 109–113. rx/ry ovat ellipsin säteitä, joten mitat puolitetaan. */
function rollSize(dice, kind, size) {
  if (kind === 'asteroid') {
    // "asteroid fields are D3x5cm wide and D3x5cm long"
    return { rx: dice.d3() * 5 / 2, ry: dice.d3() * 5 / 2 };
  }
  if (kind === 'gas') {
    // "Each band is D6x2cm wide and D6x5cm long"
    return { rx: dice.d6() * 5 / 2, ry: dice.d6() * 2 / 2 };
  }
  if (kind === 'rift') {
    // "The rift is D3x5cm wide and D3x10cm long"
    return { rx: dice.d3() * 10 / 2, ry: dice.d3() * 5 / 2 };
  }
  // planeetat: small ≤15, medium 16–25, large 26–50 cm läpimitta
  let dia, gravity;
  if (size === 'large') { dia = 26 + dice.d6() * 4; gravity = 30; }
  else if (size === 'medium') { dia = 16 + dice.d6() + dice.d3(); gravity = 15; }
  else { dia = 8 + dice.d6(); gravity = 10; }
  return { rx: dia / 2, ry: dia / 2, gravity: gravity, dia: dia };
}

const NAMES = { asteroid: 'Asteroidikenttä', gas: 'Kaasu-/pölypilvi',
                planet: 'Planeetta', moon: 'Kuu', rift: 'Warp rift' };

/* ============================================================ GENERAATTORI */
/**
 * opts:
 *   table            { w, h, zone }   pöydän koko senttimetreinä
 *   zone             battlezone-avain ('primary' oletus)
 *   threshold        sektorin kynnys, oletus 4 (= "4 or more")
 *   sectorSize       sektorin sivu, oletus 60 cm (RAW)
 *   randomPlacement  talon sääntö: arvo myös sijainti sektorin sisällä
 *   maxPlanets       oletus 1 (RAW: "a maximum of one planet")
 *   moons / rings    heitä kuut ja renkaat (oletus true)
 *   density          kerroin kappaleiden määrälle (1 = RAW)
 *   keepClear        vähimmäisväli kappaleiden välillä cm (oletus 3)
 *   edgeMargin       kuinka lähelle pöydän reunaa kappaleen reuna saa tulla cm
 *                    (oletus 1; 0 = saa koskettaa reunaa)
 */
function generateMethod2(seed, opts) {
  opts = opts || {};
  const table = opts.table || TABLE_PRESETS.cruiserClash;
  const zoneKey = BATTLEZONES[opts.zone] ? opts.zone : 'primary';
  const zone = BATTLEZONES[zoneKey];
  const threshold = Math.max(2, Math.min(7, opts.threshold == null ? 4 : opts.threshold));
  const sectorSize = Math.max(20, Math.min(120, opts.sectorSize || 60));
  const randomPlacement = opts.randomPlacement !== false;
  const maxPlanets = opts.maxPlanets == null ? 1 : Math.max(0, opts.maxPlanets);
  const density = opts.density == null ? 1 : Math.max(0.25, Math.min(4, opts.density));
  const keepClear = opts.keepClear == null ? 3 : opts.keepClear;
  /* Reunaväli koskee kappaleen *reunaa*, ei keskipistettä: arvo 5 tarkoittaa
     että sapluunan lähin kohta on 5 cm päässä pöydän reunasta. Oletus 1 on
     sama kuin aiempi kovakoodattu arvo, joten vanhat siemenet tuottavat
     edelleen täsmälleen saman maaston. */
  const edgeMargin = Math.max(0, Math.min(60,
    opts.edgeMargin == null ? 1 : Number(opts.edgeMargin) || 0));

  // Terrainilla on oma noppavirtansa, jotta se ei kuluta taistelunoppia.
  const d = new Dice(((seed >>> 0) ^ 0xA341316C) >>> 0);
  const terrain = [];
  const log = [];
  let serial = 1, planets = 0;

  /* --- aurinkoreuna: nauhamaiset kappaleet sen suuntaisesti --- */
  const sunRoll = d.d6();
  const sunEdge = sunRoll === 1 ? 'left' : sunRoll <= 3 ? 'top' : sunRoll <= 5 ? 'bottom' : 'right';
  const sunFi = { left: 'vasen', right: 'oikea', top: 'ylä', bottom: 'ala' }[sunEdge];
  const bandAngle = (sunEdge === 'left' || sunEdge === 'right') ? Math.PI / 2 : 0;
  log.push({ type: 'sun', text: 'Aurinkoreuna: D6 = ' + sunRoll + ' → ' + sunFi + 'reuna. ' +
    'Nauhamaiset kappaleet asetetaan sen suuntaisesti.' });

  /* --- sektoriruudukko --- */
  const cols = Math.ceil(table.w / sectorSize);
  const rows = Math.ceil(table.h / sectorSize);
  const sectors = [];
  for (let cy = 0; cy < rows; cy++) {
    for (let cx = 0; cx < cols; cx++) {
      const x0 = cx * sectorSize, y0 = cy * sectorSize;
      const w = Math.min(sectorSize, table.w - x0), h = Math.min(sectorSize, table.h - y0);
      sectors.push({ index: sectors.length + 1, x0: x0, y0: y0, w: w, h: h,
        partial: (w < sectorSize || h < sectorSize) });
    }
  }
  log.push({ type: 'edge', text: 'Reunaväli: maastoa ei sijoiteta ' + edgeMargin +
    ' cm lähemmäs pöydän reunaa.' });
  log.push({ type: 'grid', text: 'Pöytä ' + table.w + ' × ' + table.h + ' cm jaettu ' +
    sectorSize + ' cm sektoreihin: ' + cols + ' × ' + rows + ' = ' + sectors.length + ' sektoria' +
    (sectors.some(function (s) { return s.partial; }) ? ' (osa reunasektoreista vajaita)' : '') + '.' });

  function overlaps(cand) {
    return terrain.some(function (t) {
      const dx = Math.abs(t.x - cand.x), dy = Math.abs(t.y - cand.y);
      return dx < (t.rx + cand.rx + keepClear) && dy < (t.ry + cand.ry + keepClear);
    });
  }

  /** sijoita kappale sektoriin: talon sääntö arpoo kuudesosakaistat */
  function place(sec, cand) {
    // sallittu keskipisteen alue kun reunaväli otetaan huomioon
    const minX = cand.rx + edgeMargin, maxX = table.w - cand.rx - edgeMargin;
    const minY = cand.ry + edgeMargin, maxY = table.h - cand.ry - edgeMargin;
    // liian iso kappale liian suurella reunavälillä ei mahdu lainkaan
    if (minX > maxX || minY > maxY) return null;

    let bandLog = null;
    for (let attempt = 0; attempt < 24; attempt++) {
      if (randomPlacement && attempt < 12) {
        const bx = d.d6(), by = d.d6();
        cand.x = sec.x0 + (bx - 0.5) * (sec.w / 6);
        cand.y = sec.y0 + (by - 0.5) * (sec.h / 6);
        if (attempt === 0) bandLog = 'sijainti D6 = ' + bx + ' / ' + by;
      } else {
        cand.x = sec.x0 + d.range(cand.rx, Math.max(cand.rx + 0.1, sec.w - cand.rx));
        cand.y = sec.y0 + d.range(cand.ry, Math.max(cand.ry + 0.1, sec.h - cand.ry));
      }
      cand.x = Math.max(minX, Math.min(maxX, cand.x));
      cand.y = Math.max(minY, Math.min(maxY, cand.y));
      if (!overlaps(cand)) return bandLog || 'sijoitettu vapaasti sektoriin';
    }
    return null;
  }

  function addBody(sec, kind, size) {
    const s = rollSize(d, kind, size);
    const cand = {
      id: kind.charAt(0) + serial, type: kind,
      name: NAMES[kind] + ' ' + serial,
      rx: s.rx, ry: s.ry,
      angle: (kind === 'gas' || kind === 'asteroid' || kind === 'rift') ? bandAngle : 0,
      gravity: s.gravity || 0, size: size || null
    };
    const how = place(sec, cand);
    if (!how) {
      const liianIso = (cand.rx + edgeMargin) * 2 > table.w || (cand.ry + edgeMargin) * 2 > table.h;
      log.push({ type: 'skip', text: '   … ' + NAMES[kind] + ' ei mahtunut ' +
        (liianIso ? 'pöydälle ' + edgeMargin + ' cm reunavälillä' : 'sektoriin ' + sec.index) +
        ', ohitettiin.' });
      return null;
    }
    serial++;
    terrain.push(cand);
    const sizeFi = size === 'large' ? 'suuri' : size === 'medium' ? 'keskikokoinen' : 'pieni';
    log.push({ type: 'body', text: '   → ' + cand.name + ' ' +
      (kind === 'planet'
        ? '(' + sizeFi + ', halkaisija ' + Math.round(s.dia) + ' cm, painovoima ' + s.gravity + ' cm)'
        : '(' + Math.round(cand.rx * 2) + ' × ' + Math.round(cand.ry * 2) + ' cm)') +
      ' — ' + how });
    return cand;
  }

  /* --- sektorikohtaiset heitot --- */
  for (let si = 0; si < sectors.length; si++) {
    const sec = sectors[si];
    const roll = d.d6();
    if (roll < threshold) {
      log.push({ type: 'sector', text: 'Sektori ' + sec.index + ': D6 = ' + roll + ' — tyhjä.' });
      continue;
    }
    const res = zone.roll(d);
    log.push({ type: 'sector', text: 'Sektori ' + sec.index + ': D6 = ' + roll + ' ✔ · ' +
      zone.fi + ' D6 = ' + res.rolled + (res.sub ? ' (uusinta ' + res.sub + ')' : '') });

    for (let ii = 0; ii < res.out.length; ii++) {
      const item = res.out[ii];
      if (item.kind === 'effect') {
        log.push({ type: 'effect', text: '   → ' + item.what + ' — koko pöydän ilmiö, ' +
          'ei sijoiteta kappaleena (ei toteutettu simulaatiossa).' });
        continue;
      }
      let n = Math.max(1, Math.round((item.n || 1) * density));
      if (item.kind === 'planet') {
        if (planets >= maxPlanets) {
          log.push({ type: 'skip', text: '   → Planeetta, mutta pöydällä on jo ' + planets +
            ' — RAW: heitetään uudelleen, tässä ohitetaan.' });
          continue;
        }
        n = 1;
      }
      for (let i = 0; i < n; i++) {
        const body = addBody(sec, item.kind, item.size);
        if (!body) continue;
        if (item.kind !== 'planet') continue;
        planets++;

        if (opts.moons !== false && (item.size === 'medium' || item.size === 'large')) {
          const nm = item.size === 'large' ? Math.max(0, d.d6() - 2) : Math.max(0, d.d3() - 1);
          log.push({ type: 'body', text: '   · kuuheitto: ' + nm + ' kuuta' });
          for (let m = 0; m < nm; m++) {
            const dist = d.d66() * 10, dir = d.range(0, Math.PI * 2);
            const rr = Math.max(1.5, (d.d3() + 2) / 2);
            const moon = { id: 'm' + serial, type: 'moon', name: 'Kuu ' + serial,
              rx: rr, ry: rr, angle: 0, gravity: 10 };
            moon.x = Math.max(rr + 1, Math.min(table.w - rr - 1, body.x + Math.cos(dir) * dist));
            moon.y = Math.max(rr + 1, Math.min(table.h - rr - 1, body.y + Math.sin(dir) * dist));
            if (overlaps(moon)) continue;
            serial++;
            terrain.push(moon);
            log.push({ type: 'body', text: '     → ' + moon.name + ' (2D6×10 = ' + dist + ' cm planeetasta)' });
          }
        }
        if (opts.rings !== false && item.size === 'large') {
          const ringRoll = d.d6();
          log.push({ type: 'body', text: '   · rengasheitto: D6 = ' + ringRoll +
            (ringRoll >= 4 ? ' ✔ renkaat' : ' — ei renkaita') });
          if (ringRoll >= 4) {
            const nr = d.d3();
            for (let r = 0; r < nr; r++) {
              const kindR = d.d6() <= 4 ? 'gas' : 'asteroid';
              const gap = d.d6() * 5, wide = d.d6();
              terrain.push({ id: 'r' + serial, type: kindR, name: NAMES[kindR] + ' (rengas)',
                x: body.x, y: body.y,
                rx: body.rx + gap + wide, ry: (body.ry + gap + wide) * 0.35,
                angle: d.range(0, Math.PI), gravity: 0, ring: true });
              serial++;
              log.push({ type: 'body', text: '     → rengas ' + (r + 1) + ': ' +
                (kindR === 'gas' ? 'kaasua' : 'asteroideja') + ', ' + gap +
                ' cm planeetan reunasta, ' + wide + ' cm leveä' });
            }
          }
        }
      }
    }
  }

  log.push({ type: 'total', text: 'Yhteensä ' + terrain.length + ' kappaletta.' });

  return {
    terrain: terrain,
    meta: {
      seed: seed >>> 0, zone: zoneKey, zoneFi: zone.fi,
      table: { w: table.w, h: table.h, zone: table.zone },
      threshold: threshold, sectorSize: sectorSize, randomPlacement: randomPlacement,
      maxPlanets: maxPlanets, density: density, edgeMargin: edgeMargin,
      sunEdge: sunEdge, sunFi: sunFi, sunRoll: sunRoll,
      sectors: sectors.length, cols: cols, rows: rows,
      bodies: terrain.length, log: log
    }
  };
}

window.BFGTerrain = { BATTLEZONES: BATTLEZONES, TABLE_PRESETS: TABLE_PRESETS,
                      generateMethod2: generateMethod2, rollSize: rollSize, NAMES: NAMES };
})();
