/* Gothic Fleet Play's game record as the other pages may see it: the keys,
   a read-only summary and Play's own mark.

   Play (apps/play) owns and writes the record. The Registry reads the
   summary for its "Game in progress" row and its Play controls, and never
   writes either key.

   gothic-fleet-play-v1     the game: its set-up is done (started), or it is a
                            record from before 8.12.2026 still at its set-up
   gothic-fleet-play-next   a set-up not started yet. It becomes the game at
                            Start and only then replaces the one in progress. */
export const KEY_PLAY = "gothic-fleet-play-v1";
export const KEY_PLAY_NEXT = "gothic-fleet-play-next";

/* Play's mark: the ship of its icon (apps/play/assets/make_icons.py), seen
   from above, as one path in the colour of the text around it. */
export const PLAY_MARK = '<svg class="pmark" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">' +
  '<path fill="currentColor" d="M8 1.2l2 3.8v2l3.4 1.4v2.2h-3.2l.6 4H5.2l.6-4H2.6V8.4L6 7V5z"/></svg>';

/* The record as text -> what a row says of it, or null when there is none
   that can be read. name is the fleet's own name where the record has one
   (a saved fleet's), else the fleet list. */
export function gameSummary(raw){
  if(!raw) return null;
  let g = null;
  try{ g = JSON.parse(raw); }catch(e){ return null; }
  if(!g || g.v !== 1 || !g.doc || !Array.isArray(g.st)) return null;
  return {
    name: String(g.name || g.ln || (g.doc && g.doc.ln) || ""),
    ln: String(g.ln || ""),
    fp: g.fp || "",
    turn: g.fleet && g.fleet.turn | 0,
    units: g.st.length,
    /* a record from before the set-up screen has no started field and is a
       game under way */
    started: g.started !== false,
    ended: typeof g.ended === "number" ? g.ended : 0,
    t0: typeof g.t0 === "number" ? g.t0 : 0,
  };
}
/* A game that is being played: started and not put away. */
export const gameLive = s => !!(s && s.started && !s.ended);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/* "21:05" on the same day, "6 Dec" on another one; "" without a time. */
export function whenText(t, now){
  if(!t) return "";
  const d = new Date(t), n = new Date(now == null ? Date.now() : now), p = x => (x < 10 ? "0" : "") + x;
  const same = d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
  return same ? p(d.getHours()) + ":" + p(d.getMinutes()) : d.getDate() + " " + MONTHS[d.getMonth()];
}
/* "turn 3 · started 21:05" */
export function gameLine(s, now){
  const w = whenText(s.t0, now);
  return "turn " + s.turn + (w ? " · started " + w : "");
}
