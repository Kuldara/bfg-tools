import { LISTS } from "../../../packages/ui/catalog.js";

/* ============================================================ HELPERS ===== */
export function fnv(s){
  let h = 0x811c9dc5;
  for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return ("0000000" + h.toString(16)).slice(-8);
}
export const clone = o => JSON.parse(JSON.stringify(o));
export const listByName = nm => LISTS.filter(x => x.nm === nm)[0] || null;
export const listOf = (u, L0) => (u && u.lst && listByName(u.lst)) || L0;
export const $ = s => document.querySelector(s);
export const EM = "\u2014", MID = "\u00b7", TIMES = "\u00d7";

/* A colour for white letters to stand on: the colour itself when white reads
   4.5:1 on it, otherwise the nearest darker shade that does (the hue stays).
   The faction and weapon colours come from the printed cards, where the
   letters are larger; on a phone the amber of a weapons battery gave white
   3.9:1 (UX review 7.12.2026). Anything but a #rrggbb colour passes through. */
export function deepen(colour){
  const m = /^#([0-9a-f]{6})$/i.exec(String(colour).trim());
  if(!m) return colour;
  const n = parseInt(m[1], 16), rgb = [n >> 16, n >> 8 & 255, n & 255];
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const white = c => 1.05 / (0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]) + 0.05);
  let k = 0, c = rgb;
  while(white(c) < 4.5 && k < 0.7){ k += 0.01; c = rgb.map(v => Math.round(v * (1 - k))); }
  return k ? "#" + c.map(v => v.toString(16).padStart(2, "0")).join("") : colour;
}
