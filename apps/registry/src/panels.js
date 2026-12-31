import { $ } from "./boot.js";

/* Every dropdown of the top bar opens in one place, whichever button opened
   it (user 2.11.2026: panels on top of each other, in changing places, now and
   then off the screen): under the block of buttons, against the right edge of
   the window. Only one is open at a time (the details' shared name in
   index.html). A list taller than the screen scrolls inside the panel, and the
   panel stays on the screen when the page scrolls the buttons away. On a
   narrow screen the pinned points strip stays above it, and the panel ends
   above the swipe pill of the lower edge: the pill is drawn over the bar and
   everything in it, and it covered the panel's last row of buttons
   (8.12.2026, found by the help's walk: Text and file could not be tapped). */
export function placePanel(d, p){
  if(!d || !d.open || !p || !p.getBoundingClientRect) return;
  const root = document.documentElement, acts = $(".tb-acts"), bar = $(".topbar"), strip = $(".tb-strip");
  const block = acts.getBoundingClientRect().height ? acts : bar;
  const floor = strip.getBoundingClientRect().height ? strip.getBoundingClientRect().bottom : 0;
  const top = Math.max(floor + 6, block.getBoundingClientRect().bottom + 6);
  p.style.top = top + "px";
  p.style.right = (window.innerWidth - root.clientWidth + 8) + "px";
  const pill = $("#swipenav"), pr = pill && pill.getBoundingClientRect ? pill.getBoundingClientRect() : null;
  const low = pr && pr.height ? root.clientHeight - pr.top + 6 : 8;
  p.style.maxHeight = Math.max(80, root.clientHeight - top - low) + "px";
}
/* Both dropdowns of the top bar: the saved fleets and the print setup. */
export function placeSaves(){
  placePanel($("#savenow"), $("#savebody"));
  placePanel($("#saves"), $("#savesbody"));
  placePanel($("#printset"), $("#printbody"));
}
