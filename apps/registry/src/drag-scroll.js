/* Auto-scroll while a fleet row is dragged (user 14.10.2026): with the
   pointer near the top or the bottom of the window the page scrolls, the
   faster the closer to the edge, so a unit can travel the whole list in one
   drag. The top edge is the bottom of the sticky bar, not the window's own.
   A drag sends dragover as long as the pointer is over the page, also when
   it stands still; when they stop coming (pointer outside the window, drop,
   cancel) the scrolling stops with them. The speed is per second, not per
   frame: a busy or throttled page scrolls as far, only in bigger steps. */
export const DRAG_EDGE = 90, DRAG_MAX = 1300;              /* px from the edge, px/s at it */
export const DRAGS = { on: false, v: 0, t: 0, raf: 0, last: 0, acc: 0 };
export function dragTopEdge(){
  let y = 0;
  document.querySelectorAll(".topbar, .tb-strip, .tb-acts").forEach(el => {
    const r = el.getBoundingClientRect();
    if(r.height && r.top <= 1 && r.bottom > y) y = r.bottom;
  });
  return y;
}
export function dragScrollStep(){
  DRAGS.raf = 0;
  const now = performance.now();
  if(!DRAGS.on || !DRAGS.v || now - DRAGS.t > 250) return;
  DRAGS.acc += DRAGS.v * Math.min(120, now - DRAGS.last) / 1000;
  DRAGS.last = now;
  const px = Math.trunc(DRAGS.acc);
  DRAGS.acc -= px;
  if(px) window.scrollBy(0, px);
  DRAGS.raf = requestAnimationFrame(dragScrollStep);
}
export function dragScrollAt(y){
  const top = dragTopEdge(), h = window.innerHeight;
  let v = 0;
  if(y < top + DRAG_EDGE) v = -DRAG_MAX * Math.min(1, (top + DRAG_EDGE - y) / DRAG_EDGE);
  else if(y > h - DRAG_EDGE) v = DRAG_MAX * Math.min(1, (y - (h - DRAG_EDGE)) / DRAG_EDGE);
  DRAGS.v = v; DRAGS.t = performance.now();
  if(DRAGS.v && !DRAGS.raf){
    DRAGS.last = DRAGS.t; DRAGS.acc = 0;
    DRAGS.raf = requestAnimationFrame(dragScrollStep);
  }
}
export function dragScrollStop(){
  DRAGS.on = false; DRAGS.v = 0;
  if(DRAGS.raf) cancelAnimationFrame(DRAGS.raf);
  DRAGS.raf = 0;
}
