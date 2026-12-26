'use strict';

/**
 * policy.js — pieni neuroverkko puhtaalla JavaScriptillä (ei riippuvuuksia).
 *
 * Sama verkko on määritelty PyTorchilla tiedostossa rl/py/bfg_rl/model.py.
 * Kerrosten nimet, muodot ja järjestys on pidettävä IDENTTISINÄ molemmissa:
 * painotiedosto (BFGW) kirjoitetaan Pythonista ja luetaan tässä.
 *
 * Verkon rakenne (kaikki aktivaatiot ReLU, ulostulot lineaarisia):
 *
 *   alukset   ships[n, SHIP_F] ─ ship_fc1 ─ ReLU ─ ship_fc2 ─ ReLU ─┐
 *                                                      (keskiarvo ⊕ maksimi yli alusten = 2·SHIP_H)
 *   globaali  glob[GLOB_F] ⊕ pooli ─ glob_fc1 ─ ReLU ─ glob_fc2 ─ ReLU ─ h[H]
 *   arvo      h ─ val_fc1 ─ ReLU ─ val_fc2 ─ V
 *   ehdokas   logit_i = cand_out( ReLU( cand_fc_c·c_i + cand_fc_h·h + b ) )
 *
 * Politiikka on softmax ehdokkaiden logiteista: ehdokasjoukko on moottorin
 * laillinen päätösjoukko, joten laittomia toimintoja ei ole olemassa.
 *
 * Painotiedosto:  'BFGW' | u32 otsikon pituus | otsikko-JSON | float32-data
 *   otsikko = { version, dims, layers: [{ name, shape: [out, in], bias }] }
 *   data    = jokaisen kerroksen W (out × in, rivijärjestys) ja sitten b (out).
 *
 * Vaihe 3 (19.10.2026): piilokerrosten koot (SHIP_H, H, CAND_H, VAL_H) luetaan otsikon dims-kentästä,
 * joten sama koodi ajaa eri kokoisia verkkoja. Syötemitat (SHIP_F, GLOB_F, CAND_F) saavat olla piirteiden
 * mittoja PIENEMMÄT (piirreversio 4: uudet piirteet lisätään vain loppuun): verkko lukee jokaisesta
 * taulukosta oman etuliitteensä, ja datan rivinpituus on aina DIM (features.js).
 */

const fs = (typeof require === 'function') ? require('fs') : null;   // selainpaketissa require on shim

const DIM = Object.freeze({ SHIP_F: 36, GLOB_F: 120, CAND_F: 48, SHIP_H: 48, H: 128, CAND_H: 64, VAL_H: 64 });   // v4 (19.10.2026): 28/104/40 -> 36/120/48

const INPUT_KEYS = ['SHIP_F', 'GLOB_F', 'CAND_F'];
const HIDDEN_KEYS = ['SHIP_H', 'H', 'CAND_H', 'VAL_H'];

/** Mitat: oletukset + piilokerrokset annetusta (otsikon dims tai { H: 256, … }); syötemitat ≤ DIM (etuliite). */
function makeDims(over) {
  const d = Object.assign({}, DIM);
  if (over) for (const k of HIDDEN_KEYS) if (over[k] != null) d[k] = over[k] | 0;
  if (over) for (const k of INPUT_KEYS) if (over[k] != null) d[k] = over[k] | 0;
  return Object.freeze(d);
}

/** [nimi, out, in, bias] — järjestys = tiedostojärjestys */
function layersFor(d) {
  return [
    ['ship_fc1', d.SHIP_H, d.SHIP_F, true],
    ['ship_fc2', d.SHIP_H, d.SHIP_H, true],
    ['glob_fc1', d.H, d.GLOB_F + 2 * d.SHIP_H, true],
    ['glob_fc2', d.H, d.H, true],
    ['val_fc1', d.VAL_H, d.H, true],
    ['val_fc2', 1, d.VAL_H, true],
    ['cand_fc_c', d.CAND_H, d.CAND_F, false],
    ['cand_fc_h', d.CAND_H, d.H, true],
    ['cand_out', 1, d.CAND_H, true],
  ];
}
const LAYERS = Object.freeze(layersFor(DIM));

/* mulberry32 — sama kaava kuin js/rules.js, mutta OMA virta: politiikan
   otanta ei saa kuluttaa moottorin noppia (02_ARKKITEHTUURI invariantti 2). */
function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Policy {
  constructor(weights, dims) {
    this.W = weights;   // { name: { w: Float32Array, b: Float32Array|null, out, in } }
    this.meta = weights.__meta || {};
    const D = this.D = dims || DIM;
    // työpuskurit (ei allokointia päätöstä kohti)
    this.t1 = new Float32Array(D.SHIP_H);
    this.t2 = new Float32Array(D.SHIP_H);
    this.pool = new Float32Array(2 * D.SHIP_H);
    this.gin = new Float32Array(D.GLOB_F + 2 * D.SHIP_H);
    this.h1 = new Float32Array(D.H);
    this.h = new Float32Array(D.H);
    this.v1 = new Float32Array(D.VAL_H);
    this.hc = new Float32Array(D.CAND_H);   // cand_fc_h · h + b (kerran per päätös)
    this.cc = new Float32Array(D.CAND_H);
  }

  /** Parametrien määrä (raportointiin). */
  paramCount() {
    let n = 0;
    for (const [name] of layersFor(this.D)) { const L = this.W[name]; n += L.w.length + (L.b ? L.b.length : 0); }
    return n;
  }

  static load(path) {
    return Policy.fromBytes(new Uint8Array(fs.readFileSync(path)), path);
  }

  /** Painot tavuista (Node: Buffer/Uint8Array; selain: Uint8Array). Sama BFGW-muoto. */
  static fromBytes(u8, label) {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const magic = String.fromCharCode(u8[0], u8[1], u8[2], u8[3]);
    if (magic !== 'BFGW') throw new Error('ei BFGW-painotiedosto: ' + (label || '?'));
    const hl = dv.getUint32(4, true);
    const headerText = typeof TextDecoder !== 'undefined'
      ? new TextDecoder('utf-8').decode(u8.subarray(8, 8 + hl))
      : Buffer.from(u8.buffer, u8.byteOffset + 8, hl).toString('utf8');
    const header = JSON.parse(headerText);
    if (header.dims) for (const k of INPUT_KEYS) {
      if (header.dims[k] != null && header.dims[k] > DIM[k]) {
        throw new Error('painotiedoston syötemitta ' + k + ' = ' + header.dims[k] + ' > piirteet ' + DIM[k] + ': ' + (label || '?'));
      }
    }
    /* vanhat painot ilman dims-kenttää: piirreversion 2–3 syötemitat */
    const dims = makeDims(Object.assign({ SHIP_F: 28, GLOB_F: 104, CAND_F: 40 }, header.dims || {}));
    const layers = layersFor(dims);
    let off = 8 + hl;
    const weights = { __meta: header };
    for (const L of header.layers) {
      const [out, inn] = L.shape;
      const spec = layers.find(x => x[0] === L.name);
      if (!spec || spec[1] !== out || spec[2] !== inn || !!spec[3] !== !!L.bias) {
        throw new Error('painotiedoston kerros ei vastaa verkkoa: ' + JSON.stringify(L));
      }
      const w = new Float32Array(out * inn);
      for (let i = 0; i < w.length; i++) { w[i] = dv.getFloat32(off, true); off += 4; }
      let b = null;
      if (L.bias) { b = new Float32Array(out); for (let i = 0; i < out; i++) { b[i] = dv.getFloat32(off, true); off += 4; } }
      weights[L.name] = { w, b, out, in: inn };
    }
    for (const spec of layers) if (!weights[spec[0]]) throw new Error('painotiedostosta puuttuu kerros ' + spec[0]);
    return new Policy(weights, dims);
  }

  /** Selain: base64-merkkijonosta (js/rl_policy.generated.js upottaa painot näin). */
  static fromBase64(b64, label) {
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return Policy.fromBytes(u8, label || 'base64');
  }

  /** Satunnaiset pienet painot (savutestiin ilman Pythonia). */
  static random(seed, over) {
    const rng = makeRng(seed || 1);
    const dims = makeDims(over);
    const weights = { __meta: { version: 1, random: true, dims, meta: { dtypes: 1000 } } };   // satunnaispainot: kaikki päätöstyypit
    for (const [name, out, inn, bias] of layersFor(dims)) {
      const w = new Float32Array(out * inn);
      const s = Math.sqrt(2 / inn) * 0.5;
      for (let i = 0; i < w.length; i++) w[i] = (rng() * 2 - 1) * s;
      weights[name] = { w, b: bias ? new Float32Array(out) : null, out, in: inn };
    }
    return new Policy(weights, dims);
  }

  /** y = W x + b (+ReLU jos relu) ; x luetaan kohdasta xoff */
  _lin(name, x, xoff, y, relu) {
    const L = this.W[name];
    const w = L.w, b = L.b, inn = L.in, out = L.out;
    for (let o = 0; o < out; o++) {
      let s = b ? b[o] : 0;
      const base = o * inn;
      for (let i = 0; i < inn; i++) s += w[base + i] * x[xoff + i];
      y[o] = relu && s < 0 ? 0 : s;
    }
  }

  /**
   * Eteenpäinlasku yhdelle päätökselle.
   *   glob   Float32Array[GLOB_F]
   *   ships  Float32Array[nShips*SHIP_F], nShips
   *   cands  Float32Array[nCands*CAND_F], nCands
   * Palauttaa { logits: Float32Array[nCands], value }
   */
  forward(glob, ships, nShips, cands, nCands) {
    const D = this.D;
    const pool = this.pool;
    pool.fill(0);
    const SH = D.SHIP_H;
    if (nShips > 0) {
      for (let k = 0; k < SH; k++) pool[SH + k] = -Infinity;
      for (let s = 0; s < nShips; s++) {
        this._lin('ship_fc1', ships, s * DIM.SHIP_F, this.t1, true);   // datan rivinpituus = DIM, verkko lukee etuliitteen
        this._lin('ship_fc2', this.t1, 0, this.t2, true);
        for (let k = 0; k < SH; k++) {
          pool[k] += this.t2[k];
          if (this.t2[k] > pool[SH + k]) pool[SH + k] = this.t2[k];
        }
      }
      for (let k = 0; k < SH; k++) pool[k] /= nShips;
    }
    const gin = this.gin;
    gin.set(glob.length === D.GLOB_F ? glob : glob.subarray(0, D.GLOB_F), 0);
    gin.set(pool, D.GLOB_F);
    this._lin('glob_fc1', gin, 0, this.h1, true);
    this._lin('glob_fc2', this.h1, 0, this.h, true);
    this._lin('val_fc1', this.h, 0, this.v1, true);
    const Lv = this.W.val_fc2;
    let value = Lv.b[0];
    for (let i = 0; i < D.VAL_H; i++) value += Lv.w[i] * this.v1[i];

    this._lin('cand_fc_h', this.h, 0, this.hc, false);
    const logits = new Float32Array(nCands);
    const Lc = this.W.cand_fc_c, Lo = this.W.cand_out;
    const CF = D.CAND_F, CH = D.CAND_H;
    for (let c = 0; c < nCands; c++) {
      const base = c * DIM.CAND_F;   // datan rivinpituus = DIM
      let logit = Lo.b[0];
      for (let o = 0; o < CH; o++) {
        let s = this.hc[o];
        const wb = o * CF;
        for (let i = 0; i < CF; i++) s += Lc.w[wb + i] * cands[base + i];
        if (s > 0) logit += Lo.w[o] * s;
      }
      logits[c] = logit;
    }
    return { logits, value };
  }
}

/** softmax-todennäköisyydet lämpötilalla; palauttaa Float64Array */
function softmax(logits, temperature) {
  const T = temperature || 1;
  const n = logits.length;
  let mx = -Infinity;
  for (let i = 0; i < n; i++) if (logits[i] > mx) mx = logits[i];
  const p = new Float64Array(n);
  let z = 0;
  for (let i = 0; i < n; i++) { p[i] = Math.exp((logits[i] - mx) / T); z += p[i]; }
  for (let i = 0; i < n; i++) p[i] /= z;
  return p;
}

/** Otanta: { idx, logp } — logp lasketaan lämpötilalla 1 (PPO:n vanha logp). */
function sample(logits, rng, temperature) {
  const p = softmax(logits, temperature);
  const u = rng();
  let acc = 0, idx = p.length - 1;
  for (let i = 0; i < p.length; i++) { acc += p[i]; if (u < acc) { idx = i; break; } }
  const p1 = temperature && temperature !== 1 ? softmax(logits, 1) : p;
  return { idx, logp: Math.log(Math.max(1e-12, p1[idx])), p: p1 };
}

function argmax(logits) {
  let bi = 0;
  for (let i = 1; i < logits.length; i++) if (logits[i] > logits[bi]) bi = i;
  const p = softmax(logits, 1);
  return { idx: bi, logp: Math.log(Math.max(1e-12, p[bi])), p };
}

module.exports = { DIM, LAYERS, INPUT_KEYS, HIDDEN_KEYS, makeDims, layersFor, Policy, makeRng, softmax, sample, argmax };
