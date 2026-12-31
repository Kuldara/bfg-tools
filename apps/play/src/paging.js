/* The long roster on a small screen: whole cards to a page, and the way
   from one to the next. */
import { $ } from "./helpers.js";
import { peerSide } from "./peer.js";
import { appState } from "./state.js";

/* ----------------------------------------------- the row at the top --- */
/* The row whose top part is at the top of the screen, and where it is:
   a change of view keeps it there. */
export function barBottom(){ const t = document.querySelector(".top"); return t ? t.getBoundingClientRect().bottom : 0; }
export function topRow(){
  if(!document.querySelectorAll) return null;
  const y = barBottom();
  const rows = [...document.querySelectorAll("section.row[data-u]")];
  for(const r of rows){ const b = r.getBoundingClientRect(); if(b.bottom > y + 8) return { u: r.getAttribute("data-u"), top: b.top }; }
  return null;
}
/* The strip's tap: that ship's row just under the top bar. */
export function jumpTo(i){
  const el = document.querySelector('section.row[data-u="' + i + '"]');
  if(!el) return;
  window.scrollBy(0, el.getBoundingClientRect().top - barBottom() - 6);
}

/* A laptop shows the fleet as a grid that scrolls; the pager's pages are
   the scroll positions at which a whole screenful of rows begins, so the
   arrows jump a screen at a time and the wheel still works. Rows are
   measured after the render, so a card that grew (a popover) is counted. */
export function paginate(){
  const main = $(".main"), pager = $(".pager");
  if(!main) return;
  const cards = [...main.children];
  appState.V.pages = 1; appState.V.pageTops = [0];
  const desktop = window.matchMedia("(min-width:900px)").matches;
  if(!desktop || !cards.length){ if(pager) pager.classList.add("hide"); return; }
  const cols = Math.max(1, getComputedStyle(main).gridTemplateColumns.split(" ").filter(Boolean).length);
  const topH = ($(".top") || { getBoundingClientRect: () => ({ height: 0 }) }).getBoundingClientRect().height;
  const botH = ($(".bottom") || { getBoundingClientRect: () => ({ height: 0 }) }).getBoundingClientRect().height;
  const avail = window.innerHeight - topH - botH - 24;
  const gap = 10;
  const heights = cards.map(c => c.getBoundingClientRect().height);
  const tops = cards.map(c => c.getBoundingClientRect().top + window.scrollY - topH - 10);
  const pageTops = [tops[0]]; let used = 0;
  for(let r = 0; r * cols < cards.length; r++){
    const idx = []; for(let k = r * cols; k < Math.min(cards.length, r * cols + cols); k++) idx.push(k);
    const rh = Math.max.apply(null, idx.map(k => heights[k])) + gap;
    if(used + rh > avail && used > 0){ pageTops.push(tops[idx[0]]); used = 0; }
    used += rh;
  }
  appState.V.pages = pageTops.length; appState.V.pageTops = pageTops;
  if(pager) pager.classList.toggle("hide", appState.V.pages <= 1);
  pageLabel();
}
/* Which page the window is on, from the scroll position. */
export function pageLabel(){
  const pager = $(".pager"); if(!pager || !appState.V.pageTops) return;
  const y = window.scrollY, maxY = document.documentElement.scrollHeight - window.innerHeight;
  let cur = 0; appState.V.pageTops.forEach((t, k) => { if(y >= t - 2) cur = k; });
  if(maxY > 0 && y >= maxY - 2) cur = appState.V.pages - 1;
  appState.V.page = cur;
  const lab = pager.querySelector("b"); if(lab) lab.textContent = (cur + 1) + " / " + appState.V.pages;
  const prev = pager.querySelector("[data-arg='-1']"), next = pager.querySelector("[data-arg='1']");
  if(prev) prev.disabled = cur <= 0;
  if(next) next.disabled = cur >= appState.V.pages - 1;
}
window.addEventListener("scroll", () => { if((appState.V.screen === "roster" || peerSide()) && appState.V.sheet == null) pageLabel(); }, { passive: true });
window.addEventListener("resize", () => { if((appState.V.screen === "roster" || peerSide()) && appState.V.sheet == null) paginate(); });
