'use strict';

/**
 * forward_dump.js — pariteettitarkistus: laskee JS-verkolla logitit ja arvon jokaiselle
 * BFGT-tiedoston päätökselle ja kirjoittaa ne JSON:ina. Python vertaa omaan laskentaansa.
 *
 *   node rl/js/forward_dump.js <painot.bfgw> <traj.bfgt> <ulos.json> [maxN]
 */

const fs = require('fs');
const { Policy, DIM } = require('./policy');

const [wPath, tPath, outPath, maxNArg] = process.argv.slice(2);
if (!wPath || !tPath || !outPath) { console.error('käyttö: forward_dump.js painot traj ulos.json [maxN]'); process.exit(2); }

const pol = Policy.load(wPath);
const buf = fs.readFileSync(tPath);
const hl = buf.readUInt32LE(4);
const header = JSON.parse(buf.toString('utf8', 8, 8 + hl));
const base = 8 + hl;
const arr = {};
for (const a of header.arrays) {
  const cnt = a.shape.reduce((x, y) => x * y, 1);
  const off = base + a.offset;
  const ab = buf.buffer.slice(buf.byteOffset + off, buf.byteOffset + off + cnt * 4);
  arr[a.name] = a.dtype === 'f32' ? new Float32Array(ab) : new Int32Array(ab);
}
const n = Math.min(header.n, maxNArg ? +maxNArg : header.n);
const out = [];
for (let i = 0; i < n; i++) {
  const glob = arr.glob.subarray(i * DIM.GLOB_F, (i + 1) * DIM.GLOB_F);
  const s0 = arr.ship_off[i], s1 = arr.ship_off[i + 1];
  const c0 = arr.cand_off[i], c1 = arr.cand_off[i + 1];
  const ships = arr.ships.subarray(s0 * DIM.SHIP_F, s1 * DIM.SHIP_F);
  const cands = arr.cands.subarray(c0 * DIM.CAND_F, c1 * DIM.CAND_F);
  const f = pol.forward(glob, ships, s1 - s0, cands, c1 - c0);
  out.push({ logits: Array.from(f.logits), value: f.value });
}
fs.writeFileSync(outPath, JSON.stringify(out));
console.log('kirjoitettu ' + n + ' päätöstä → ' + outPath);
