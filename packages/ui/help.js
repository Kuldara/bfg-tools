/* In-page help, shared by the apps (prototype, 8.12.2026).

   One "?" opens help over the page the player is on. Three shapes, each a
   step smaller than the one before, so the page is never hidden longer
   than it has to be:

     panel    the topics, by task ("Play a game"), and a topic's steps. A
              step names its control by the control's own label.
     follow   "Show me": the panel steps aside to a strip at the screen's
              edge and the step's control is ringed on the real page. The
              player does the tap. Nothing is clicked for them.
     explain  the strip alone: every tap on the page is read, not carried
              out, and the strip says what the tapped part is (Play's card).

   What it never does (the owner's rules): open by itself, close by itself,
   move the screen without the player's own tap, advance on a timer, ask a
   question. The strip does move on when the player's own action finished
   the step it shows (the control went, or the step's `until` no longer
   matches) and the next step's control is in front of them: that is their
   tap, answered. It follows them to the next page of the same site for the
   same reason (sessionStorage, this tab only).

   Guides must not rot: a step is data, { sel, label } for every control it
   quotes, and tools/check_help.js opens the built pages in Chrome and fails
   when a control is missing or its label is not the quoted one (audit and
   auditParts below are the part of that check that runs in the page).

   createHelp({
     app      "registry" | "play" | ...            which page this is
     places   { registry: "in the builder", ... }  how a step elsewhere is named
     topics   [{ id, title, lead, steps: [step] }]
     where    () => "setup"                        the page's state, by name
     home     state => topic id | "explain" | null what "?" opens here
     explain  { title, lead, intro, when: [state], parts: [part], scope, other }
     onMode   mode => {}                           the page closes its own panels
     bars     { top: [sel], bottom: [sel] }        the page's own pinned bars: the
                                                   strip stands clear of them
     more     [{ title, lead, run }]               rows of the list that are the
                                                   page's own (its rules reference):
                                                   help closes and run() is called
   })
   step  { at, when: [state], text: "Tap {0}.", ctl: [{ sel, label }], until, or: [step] }
         ctl[0] is what Show me rings; {n} in the text is ctl[n]'s label.
         label: the control's words; a list when it wears one of several
         ("Open", "Reopen"); with starts: true the words it begins with
         ("New turn" of "New turn 2"); null when it has none to quote.
         until: a selector; the step is over when nothing drawn matches it
         (default: when its own control is gone). A hidden element is never a
         match: write "body:not(:has(#sheet:not([hidden])))", not "#sheet[hidden]". or: the same step as it is done in
         another place or state, each with its own words and control (the
         builder's button with a game in progress; Play's first screen).
   part  { id, sel, title, text, detail: el => "" } most specific first. */
import { esc } from "./format.js";

export const HELP_FOLLOW_KEY = "bfg-help-follow";

const store = {
  get(){ try{ return JSON.parse(sessionStorage.getItem(HELP_FOLLOW_KEY) || "null"); }catch(e){ return null; } },
  set(v){ try{ if(v) sessionStorage.setItem(HELP_FOLLOW_KEY, JSON.stringify(v)); else sessionStorage.removeItem(HELP_FOLLOW_KEY); }catch(e){} },
};

/* A control's label as the reader sees it: its own words, without the
   small print under them, counters and icons. */
export function labelOf(el){
  if(!el) return "";
  const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join(" ").replace(/\s+/g, " ").trim();
  if(own) return own;
  const inner = [...el.children].find(c => /^(SPAN|B)$/.test(c.tagName) && c.textContent.trim());
  if(inner) return inner.textContent.replace(/\s+/g, " ").trim();
  return (el.getAttribute("aria-label") || el.getAttribute("title") || "").trim();
}
/* does the control say what a step quotes of it */
export function labelSays(c, got){
  const l = c ? c.label : null;
  if(l == null) return true;
  const list = [].concat(l), g = String(got);
  return c.starts ? list.some(x => g.indexOf(x) === 0) : list.indexOf(g) >= 0;
}
/* of several labels, the one the control wears now */
const labelShown = (c, got) => (Array.isArray(c.label) ? c.label.find(x => (c.starts ? String(got).indexOf(x) === 0 : x === got)) || c.label[0] : c.label);
/* drawn, with a size: something a finger could meet */
export function shown(el){
  if(!el || !el.isConnected) return false;
  if(el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
}
/* the first match of a control's selector that is drawn */
export function findCtl(c){
  if(!c || !c.sel) return null;
  let all = [];
  try{ all = [...document.querySelectorAll(c.sel)]; }catch(e){ return null; }
  return all.find(shown) || null;
}

const X_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
export const HELP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2 1-1.2 2M12 16.9v.01"/></svg>';

export function createHelp(cfg){
  const live = typeof document !== "undefined" && !!document.addEventListener && !!document.createElement;
  let mode = null, topicId = null, cur = 0, pick = null, dock = "bottom", raf = 0, root = null, opener = null, drawn = "", armed = false;
  const els = {};

  const state = () => { try{ return String(cfg.where() || ""); }catch(e){ return ""; } };
  const hereStep = s => s.at === cfg.app && (!s.when || s.when.indexOf(state()) >= 0);
  /* the step as it is done on this page, when it has a second place */
  const alts = s => [s].concat(s.or ? [].concat(s.or) : []);
  const resolve = s => alts(s).find(hereStep) || s;
  const topics = () => cfg.topics.filter(t => t.steps.some(s => alts(s).some(x => x.at === cfg.app)));
  const topic = () => cfg.topics.find(t => t.id === topicId) || null;
  const steps = () => (topic() ? topic().steps.map(resolve) : []);
  const explainOk = () => !!cfg.explain && (!cfg.explain.when || cfg.explain.when.indexOf(state()) >= 0);
  /* a step is over when what it waits for is gone */
  const over = s => !hereStep(s) || (s.until ? !findCtl({ sel: s.until }) : !findCtl(s.ctl && s.ctl[0]));

  /* where a step that is not for this page, as it is now, is done */
  const placeOf = s => (s.at !== cfg.app ? (cfg.places && cfg.places[s.at]) || "" : hereStep(s) ? "" : s.later || "");
  function stepHTML(s){
    return esc(s.text).replace(/\{(\d)\}/g, (m, k) => {
      const c = (s.ctl || [])[+k];
      if(!c || !c.label) return "";
      const el = hereStep(s) ? findCtl(c) : null;
      const up = el && getComputedStyle(el).textTransform === "uppercase";
      const say = labelShown(c, el ? labelOf(el) : "");
      return `<b class="bfgh-ctl${up ? " up" : ""}">${esc(say)}</b>`;
    });
  }

  /* ------------------------------------------------------------ the DOM --- */
  function build(){
    if(root) return;
    root = document.createElement("div");
    root.className = "bfgh"; root.id = "bfghelp";
    root.innerHTML = `<div class="bfgh-ring" hidden></div><div class="bfgh-veil" data-h="close" hidden></div>
<section class="bfgh-panel" role="dialog" aria-modal="true" aria-label="Help" tabindex="-1" hidden></section>
<section class="bfgh-strip" role="region" aria-label="Help" aria-live="polite" hidden></section>`;
    document.body.appendChild(root);
    els.ring = root.querySelector(".bfgh-ring"); els.veil = root.querySelector(".bfgh-veil");
    els.panel = root.querySelector(".bfgh-panel"); els.strip = root.querySelector(".bfgh-strip");
    root.addEventListener("click", onOwnClick);
  }
  const head = (title, back) => `<header class="bfgh-hd">${back ? `<button type="button" class="bfgh-b" data-h="list">&lsaquo; All help</button>` : ""}<h2>${esc(title)}</h2>
    <button type="button" class="bfgh-x" data-h="close" aria-label="Close help">${X_ICON}</button></header>`;

  function listHTML(){
    const rows = topics().map(t => `<button type="button" class="bfgh-topic" data-h="topic" data-id="${esc(t.id)}"><span><b>${esc(t.title)}</b><small>${esc(t.lead)}</small></span><em aria-hidden="true">&rsaquo;</em></button>`).join("");
    const ex = cfg.explain;
    const exRow = !ex ? "" : explainOk()
      ? `<button type="button" class="bfgh-topic" data-h="explain"><span><b>${esc(ex.title)}</b><small>${esc(ex.lead)}</small></span><em aria-hidden="true">&rsaquo;</em></button>`
      : `<div class="bfgh-topic off"><span><b>${esc(ex.title)}</b><small>${esc(ex.later)}</small></span></div>`;
    const more = (cfg.more || []).map((m, k) => `<button type="button" class="bfgh-topic bfgh-more" data-h="more" data-k="${k}"><span><b>${esc(m.title)}</b><small>${esc(m.lead)}</small></span><em aria-hidden="true">&rsaquo;</em></button>`).join("");
    return head("Help", false) + `<div class="bfgh-bd"><p class="bfgh-lead">What do you want to do?</p>${rows}${exRow}${more}
      <p class="bfgh-foot">Help explains the page. The rules are in the books, and the page gives their page numbers.</p></div>`;
  }
  function topicHTML(){
    const t = topic(), ss = steps();
    const many = topics().length + (cfg.explain ? 1 : 0) + (cfg.more || []).length > 1;
    /* where a step is done, said once for the steps that share it */
    let said = "";
    const lis = ss.map((s, k) => {
      const h = hereStep(s), el = h ? findCtl(s.ctl && s.ctl[0]) : null;
      const place = placeOf(s), head = place && place !== said ? `<li class="bfgh-div">${esc(place.charAt(0).toUpperCase() + place.slice(1))}</li>` : "";
      said = place;
      /* a step that can be shown is one button, the whole row: a second
         button under each step did not fit a phone screen (six steps) */
      const row = `<i class="n">${k + 1}</i><span class="bfgh-t">${stepHTML(s)}${el ? ` <span class="bfgh-show">Show me</span>` : ""}</span>`;
      return head + `<li class="${h ? "here" : "away"}">${el ? `<button type="button" class="bfgh-row" data-h="show" data-step="${k}">${row}</button>` : `<div class="bfgh-row">${row}</div>`}</li>`;
    }).join("");
    return head(t.title, many) + `<div class="bfgh-bd"><p class="bfgh-lead">${esc(t.lead)}</p><ol class="bfgh-steps">${lis}</ol>
      <p class="bfgh-foot">Show me points at the control on the page. The tap is yours.</p></div>`;
  }
  function followHTML(){
    const t = topic(), ss = steps(), s = ss[cur], last = cur === ss.length - 1;
    const place = placeOf(s);
    return `<div class="bfgh-sh"><span class="bfgh-crumb">${esc(t.title)} &middot; ${cur + 1} of ${ss.length}</span><button type="button" class="bfgh-x" data-h="close" aria-label="Close help">${X_ICON}</button></div>
      <p class="bfgh-st">${stepHTML(s)}${place ? ` <small class="bfgh-place">${esc(place)}</small>` : ""}</p>
      <div class="bfgh-sb"><button type="button" data-h="prev"${cur ? "" : " disabled"}>&lsaquo; Back</button><button type="button" data-h="panel">All steps</button><button type="button" data-h="find" hidden>Find it</button><button type="button" class="pri" data-h="${last ? "close" : "next"}">${last ? "Done" : "Next &rsaquo;"}</button></div>`;
  }
  function explainHTML(){
    const ex = cfg.explain;
    const body = pick ? `<b class="bfgh-pt">${esc(pick.part.title)}</b> ${esc(pick.part.text)}${pick.detail ? `<small class="bfgh-detail">${esc(pick.detail)}</small>` : ""}`
      : pick === false ? esc(ex.other) : esc(ex.intro);
    return `<div class="bfgh-sh"><span class="bfgh-crumb">${esc(ex.title)}</span><button type="button" class="bfgh-x" data-h="close" aria-label="Close help">${X_ICON}</button></div>
      <p class="bfgh-st">${body}</p>
      <div class="bfgh-sb"><button type="button" data-h="list">All help</button><button type="button" class="pri" data-h="close">Done</button></div>`;
  }

  function draw(){
    if(!live) return;
    build();
    const panel = mode === "panel", strip = mode === "follow" || mode === "explain";
    els.veil.hidden = !panel; els.panel.hidden = !panel; els.strip.hidden = !strip;
    if(panel) els.panel.innerHTML = topicId ? topicHTML() : listHTML();
    if(strip){ els.strip.innerHTML = mode === "follow" ? followHTML() : explainHTML(); place(); }
    if(!strip) els.ring.hidden = true;
    root.dataset.mode = mode || "";
    drawn = mode + "|" + topicId + "|" + cur + "|" + state();
    if(document.body) document.body.classList.toggle("bfgh-explaining", mode === "explain");
    if(strip && !raf) raf = requestAnimationFrame(tick);
    marks();
  }
  /* every "?" on the page says whether help is up */
  function marks(){
    document.querySelectorAll("[data-help-open]").forEach(b => { const v = mode ? "true" : "false"; if(b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v); });
  }

  /* ------------------------------------------------------------ the ring -- */
  const ringed = () => (mode === "follow" ? (hereStep(steps()[cur]) ? findCtl(steps()[cur].ctl && steps()[cur].ctl[0]) : null) : mode === "explain" && pick && pick.el && pick.el.isConnected ? pick.el : null);
  function tick(){
    raf = 0;
    if(mode !== "follow" && mode !== "explain") return;
    /* the player's own action finished this step and the next one's control
       is in front of them: the strip moves on. The screen does not. */
    if(mode === "follow"){
      const ss = steps();
      /* the next step that is still to do, when every step up to it is over
         (a fleet of escorts has no Hit button: that step is passed). A step
         the player went to by Next or Back stays, done or not, until
         something of it was there to do. */
      let j = cur;
      if(!over(ss[cur])) armed = true;
      while(armed && j < ss.length && over(ss[j])) j++;
      if(j > cur && j < ss.length && hereStep(ss[j])){ cur = j; store.set({ topic: topicId, cur: cur }); draw(); }
      else if(drawn !== mode + "|" + topicId + "|" + cur + "|" + state()) draw();
    }
    const el = ringed(), ring = els.ring;
    let off = false;
    if(el){
      const r = el.getBoundingClientRect(), sr = els.strip.getBoundingClientRect();
      const mx = r.left + r.width / 2;
      let vis = r.bottom > 0 && r.top < window.innerHeight && mx > 0 && mx < window.innerWidth;
      /* under the strip counts as off the screen: Find it brings it clear */
      off = !vis || (r.top < sr.bottom && r.bottom > sr.top && r.left < sr.right && r.right > sr.left);
      /* under a panel of the page's own (a sheet the player opened): no ring
         on what cannot be tapped, and nothing to find */
      if(mode === "follow" && vis && !off){
        const cx = Math.min(window.innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(window.innerHeight - 1, Math.max(0, r.top + r.height / 2));
        const top = document.elementFromPoint(cx, cy);
        if(top && top !== el && !el.contains(top) && !top.contains(el) && !root.contains(top)){
          /* ... but under a pinned bar of the page it is only out of reach: Find it brings it clear */
          if(barEls().some(b => b.contains(top))) off = true; else vis = false;
        }
      }
      const box = [Math.round(r.left - 5), Math.round(r.top - 5), Math.round(r.width + 10), Math.round(r.height + 10)].join(",");
      if(ring.dataset.box !== box){ ring.dataset.box = box; ring.style.left = (r.left - 5) + "px"; ring.style.top = (r.top - 5) + "px"; ring.style.width = (r.width + 10) + "px"; ring.style.height = (r.height + 10) + "px"; }
      if(ring.hidden === vis) ring.hidden = !vis;
    }else if(!ring.hidden) ring.hidden = true;
    place();
    const f = els.strip.querySelector("[data-h=find]");
    if(f && f.hidden === (!!el && off)) f.hidden = !(el && off);
    marks();
    raf = requestAnimationFrame(tick);
  }
  /* how far a bar of the page's own reaches in from the screen's edge, when
     it is pinned there: the strip stands clear of it, so both bars stay in
     reach while help is up */
  function bar(top){
    const sels = (cfg.bars && cfg.bars[top ? "top" : "bottom"]) || [];
    let gap = 0;
    for(const q of sels){
      let el = null; try{ el = document.querySelector(q); }catch(e){}
      if(!shown(el)) continue;
      const r = el.getBoundingClientRect(), h = window.innerHeight;
      /* pinned to the edge, or standing right under a bar that is */
      if(top ? r.top <= gap + 1 && r.bottom > gap && r.bottom < h / 2 : r.bottom >= h - gap - 24 && r.top > h / 2) gap = top ? r.bottom : h - r.top;
    }
    return gap;
  }
  const barEls = () => ((cfg.bars && cfg.bars.top) || []).concat((cfg.bars && cfg.bars.bottom) || []).map(q => { try{ return document.querySelector(q); }catch(e){ return null; } }).filter(Boolean);
  function place(){
    const s = els.strip, top = dock === "top", gap = bar(top);
    const a = top && gap ? Math.round(gap + 6) + "px" : "", b = !top && gap ? Math.round(gap + 6) + "px" : "";
    if(s.style.top !== a) s.style.top = a;
    if(s.style.bottom !== b) s.style.bottom = b;
    if(s.classList.contains("bfgh-up") !== top) s.classList.toggle("bfgh-up", top);
  }
  /* the strip goes to the half of the screen the element is not in */
  function away(el){
    const r = el.getBoundingClientRect();
    dock = r.top + r.height / 2 > window.innerHeight / 2 + 1 ? "top" : "bottom";
    place();
  }
  /* The player asked to be shown: the control comes into view, clear of the
     page's bars, and the strip steps to the other half of the screen. */
  function bring(){
    const el = ringed();
    if(!el) return;
    const r = el.getBoundingClientRect();
    const down = r.top >= bar(true) + 4 && r.bottom <= window.innerHeight - bar(false) - 4;
    /* a row that scrolls sideways (a phone's row of tabs) may hold it off the screen's side */
    const across = r.left >= 0 && r.right <= window.innerWidth;
    if(!(down && across) && el.scrollIntoView) el.scrollIntoView({ block: down ? "nearest" : "center", inline: across ? "nearest" : "center" });
    away(el);
  }

  /* --------------------------------------------------------------- modes -- */
  function setMode(m){
    const was = mode; mode = m;
    if(m !== "follow") store.set(null);
    if(m !== "explain") pick = null;
    if(cfg.onMode && was !== m) try{ cfg.onMode(m, was); }catch(e){}
    draw();
    if(m === "panel" && els.panel.focus) els.panel.focus({ preventScroll: true });
    if(!m && opener && opener.isConnected && opener.focus) opener.focus({ preventScroll: true });
  }
  function open(what){
    if(!live) return;
    const want = what === undefined ? (cfg.home ? cfg.home(state()) : null) : what;
    if(want === "explain" && explainOk()){ pick = null; dock = "bottom"; setMode("explain"); return; }
    const list = topics();
    topicId = want && want !== "explain" && cfg.topics.some(t => t.id === want) ? want : list.length === 1 && !cfg.explain && !(cfg.more || []).length ? list[0].id : null;
    setMode("panel");
  }
  function close(){ if(mode) setMode(null); }
  function follow(k){
    cur = Math.max(0, Math.min(steps().length - 1, k));
    armed = false;
    store.set({ topic: topicId, cur: cur });
    mode === "follow" ? draw() : setMode("follow");
    bring();
  }
  /* the strip left on in this tab, on the page the player came to */
  function resume(){
    if(!live || mode) return;
    const f = store.get();
    if(!f || !cfg.topics.some(t => t.id === f.topic)) return;
    topicId = f.topic; cur = Math.max(0, Math.min(cfg.topics.find(t => t.id === f.topic).steps.length - 1, f.cur | 0));
    mode = "follow"; dock = "bottom"; armed = true;
    draw();
  }

  function onOwnClick(ev){
    const b = ev.target.closest("[data-h]");
    if(!b || b.disabled) return;
    const h = b.getAttribute("data-h");
    if(h === "close"){ if(b === els.veil && ev.target !== els.veil) return; close(); }
    else if(h === "list"){ topicId = null; setMode("panel"); }
    else if(h === "topic"){ topicId = b.getAttribute("data-id"); draw(); els.panel.scrollTop = 0; }
    else if(h === "explain") open("explain");
    else if(h === "show") follow(parseInt(b.getAttribute("data-step"), 10));
    else if(h === "next") follow(cur + 1);
    else if(h === "prev") follow(cur - 1);
    else if(h === "find") bring();
    else if(h === "panel") setMode("panel");
    else if(h === "more"){ const m = (cfg.more || [])[+b.getAttribute("data-k")]; close(); if(m && m.run) try{ m.run(); }catch(e){} }
  }
  /* which part of the page a tap landed on: the first part, in the table's
     order, that the tapped element or an ancestor of it matches */
  function partAt(el){
    const ex = cfg.explain;
    for(let e = el; e && e.nodeType === 1 && e !== document.body; e = e.parentElement)
      for(const p of ex.parts){ let ok = false; try{ ok = e.matches(p.sel); }catch(err){} if(ok) return { el: e, part: p }; }
    return null;
  }
  function explainTap(el){
    const hit = partAt(el);
    if(hit){ let d = ""; try{ d = hit.part.detail ? hit.part.detail(hit.el) || "" : ""; }catch(e){} pick = { el: hit.el, part: hit.part, detail: d }; away(hit.el); }
    else pick = false;
    draw();
  }

  /* ------------------------------------------------ for the checks -----
     tools/check_help.js runs these in the built page. audit: every step of
     every topic as it stands on this page now - is it for this state, is
     each control it quotes on the page, and what does the control say.
     auditParts: everything under the given roots that can be tapped or has
     words of its own, and the part of the explain table it reads as. */
  function audit(){
    const selOk = q => { try{ document.querySelector(q); return true; }catch(e){ return false; } };
    const out = [];
    /* a step that is done in a second place is two entries, v 0 and 1 */
    cfg.topics.forEach(t => t.steps.forEach((raw, k) => alts(raw).forEach((s, v) => {
      const h = hereStep(s);
      out.push({ topic: t.id, title: t.title, k: k, v: v, at: s.at, place: ((cfg.places && cfg.places[s.at]) || s.at) + (s.when ? ", " + s.when.join("/") : ""), here: h, text: s.text, until: s.until || "", untilOk: !s.until || selOk(s.until),
        ctl: (s.ctl || []).map(c => { const el = h ? findCtl(c) : null; const got = el ? labelOf(el) : ""; return { sel: c.sel, label: c.label, starts: !!c.starts, selOk: selOk(c.sel), found: !!el, got: got, says: labelSays(c, got) }; }) });
    })));
    return { app: cfg.app, where: state(), mode: mode, steps: out };
  }
  function auditParts(roots){
    const ex = cfg.explain, seen = {}, none = [], plain = [];
    if(!ex) return { seen: seen, live: [], none: none, plain: plain, parts: [] };
    const name = el => { let n = el.tagName.toLowerCase(); const c = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean).slice(0, 3).join("."); if(c) n += "." + c; const a = el.getAttribute("data-act"); return a ? n + "[data-act=" + a + "]" : n; };
    const path = el => (el.parentElement ? name(el.parentElement) + " > " : "") + name(el);
    (roots || []).forEach(q => document.querySelectorAll(q).forEach(root => [root].concat([...root.querySelectorAll("*")]).forEach(el => {
      if(!shown(el) || el.closest("svg")) return;
      const tappable = el.matches("[data-act],button,a,input,select,summary,[role=button]");
      const worded = [...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
      if(!tappable && !worded) return;
      const hit = partAt(el);
      if(!hit){ none.push(path(el)); return; }
      seen[hit.part.id] = (seen[hit.part.id] || 0) + 1;
      if(tappable && (ex.fallback || []).indexOf(hit.part.id) >= 0) plain.push(path(el));
    })));
    /* live: the entries whose selector matches something drawn right now */
    const live = ex.parts.filter(p => { try{ return [...document.querySelectorAll(p.sel)].some(shown); }catch(e){ return false; } }).map(p => p.id);
    return { seen: seen, live: live, none: [...new Set(none)], plain: [...new Set(plain)], parts: ex.parts.map(p => p.id) };
  }

  if(live){
    document.addEventListener("click", ev => {
      const t = ev.target;
      if(!t || !t.closest) return;
      if(root && root.contains(t)) return;
      const b = t.closest("[data-help-open]");
      if(b){
        ev.preventDefault(); ev.stopPropagation();
        opener = b;
        const what = b.getAttribute("data-help-open");
        if(mode && !what) close(); else open(what || undefined);
        return;
      }
      /* explaining: the tap is read, the page does not get it. A greyed
         control gives no click of its own (help.css lets the tap through to
         what is behind it), so the one under the finger is looked up. */
      if(mode === "explain"){
        ev.preventDefault(); ev.stopPropagation();
        const x = ev.clientX, y = ev.clientY;
        const grey = [...document.querySelectorAll("button:disabled,input:disabled,select:disabled")].find(d => { if(!shown(d)) return false; const r = d.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
        explainTap(grey || t);
      }
    }, true);
    /* ... and a field under the finger does not take the keyboard up */
    document.addEventListener("mousedown", ev => {
      if(mode === "explain" && ev.target && ev.target.closest && !(root && root.contains(ev.target)) && ev.target.closest("input,select,textarea")) ev.preventDefault();
    }, true);
    document.addEventListener("change", ev => { if(mode === "explain" && !(root && root.contains(ev.target))){ ev.stopPropagation(); } }, true);
    document.addEventListener("keydown", ev => { if(ev.key === "Escape" && mode){ ev.stopPropagation(); close(); } }, true);
  }

  return {
    open: open, close: close, resume: resume,
    /* for the page and its checks */
    mode: () => mode,
    look: () => ({ mode: mode, topic: topicId, step: cur, part: pick && pick.part ? pick.part.id : pick === false ? "" : null, dock: dock, where: state() }),
    partAt: el => { const h = cfg.explain ? partAt(el) : null; return h ? h.part.id : null; },
    config: cfg,
    audit: audit, auditParts: auditParts,
  };
}
