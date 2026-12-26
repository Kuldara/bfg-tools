/* ==========================================================================
   render.js — pöydän piirto canvakselle
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const { TABLE, SIZES, CRAFT, ORDERS, sideView, D2R, norm } = B;

const COL = {
  bg: '#070a12', grid: 'rgba(120,150,200,.06)', gridStrong: 'rgba(120,150,200,.13)',
  zone: 'rgba(120,150,200,.10)',
  orkJaw: '#e07b1f',
  blast: '#ff7b32', hull: '#4b5566'
};
/* Puolten värit tulevat faktiorekisteristä ajonaikana. */
Object.defineProperty(COL, 'A', { get() { return sideView('A').color; } });
Object.defineProperty(COL, 'B', { get() { return sideView('B').color; } });
/** Sävyttää hex-värin tummemmaksi (f < 0) tai vaaleammaksi (f > 0). */
function hexToRgbList(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
}
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v =>
    Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))));
  return '#' + ch.map(v => v.toString(16).padStart(2, '0')).join('');
}

/* Alusluokat: koko pöydällä, jalustan muoto ja lyhenne.
   scale = rungon piirtokoko, base = jalustaympyrän kerroin. */
const CLASS = {
  Escort:     { scale: 0.46, base: 0.62, shape: 'square', tag: 'E',  fi: 'Escort' },
  Cruiser:    { scale: 1.00, base: 1.00, shape: 'circle', tag: 'C',  fi: 'Risteilijä' },
  Battleship: { scale: 1.42, base: 1.30, shape: 'double', tag: 'BB', fi: 'Battleship' },
  Defence:    { scale: 0.80, base: 0.90, shape: 'square', tag: 'D',  fi: 'Puolustus' }
};

class Renderer {
  constructor(canvas) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.stars = null;
    this.selected = null;
    this.showArcs = true;
    this.hover = null;
    this.arranging = false;
  }

  resize() {
    const r = this.c.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.c.width = Math.max(300, Math.floor(r.width * dpr));
    this.c.height = Math.max(200, Math.floor(r.height * dpr));
    this.dpr = dpr;
    // sovita 90 x 60 cm näkymään
    const pad = 10 * dpr;
    this.s = Math.min((this.c.width - pad * 2) / TABLE.w, (this.c.height - pad * 2) / TABLE.h);
    this.ox = (this.c.width - TABLE.w * this.s) / 2;
    this.oy = (this.c.height - TABLE.h * this.s) / 2;
  }

  X(cm) { return this.ox + cm * this.s; }
  Y(cm) { return this.oy + cm * this.s; }
  L(cm) { return cm * this.s; }
  /** ruutukoordinaatti -> cm */
  toCm(px, py) {
    const r = this.c.getBoundingClientRect();
    const x = (px - r.left) * this.dpr, y = (py - r.top) * this.dpr;
    return { x: (x - this.ox) / this.s, y: (y - this.oy) / this.s };
  }

  makeStars(seed) {
    const rng = B.makeRng(seed || 1);
    this.stars = [];
    for (let i = 0; i < 420; i++) {
      this.stars.push({ x: rng() * TABLE.w, y: rng() * TABLE.h, r: 0.05 + rng() * 0.16, a: 0.15 + rng() * 0.65 });
    }
    this.neb = [];
    for (let i = 0; i < 5; i++) {
      this.neb.push({ x: rng() * TABLE.w, y: rng() * TABLE.h, r: 12 + rng() * 22,
        h: 200 + rng() * 90, a: 0.03 + rng() * 0.05 });
    }
  }

  /* --------------------------------------------------------------- MAIN */
  draw(g, dt) {
    const ctx = this.ctx;
    if (!this.stars) this.makeStars(g.seed);
    this.resize();

    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, this.c.width, this.c.height);

    this.drawSpace(g);
    this.drawTerrain(g);
    this.drawGrid(g);
    this.drawBlast(g);
    this.drawOrdnance(g, dt);
    this.drawFx(g, dt);
    this.drawShips(g, dt);
    this.drawOverlay(g);
  }

  drawSpace(g) {
    const ctx = this.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.rect(this.X(0), this.Y(0), this.L(TABLE.w), this.L(TABLE.h));
    ctx.clip();
    for (const n of this.neb) {
      const gr = ctx.createRadialGradient(this.X(n.x), this.Y(n.y), 0, this.X(n.x), this.Y(n.y), this.L(n.r));
      gr.addColorStop(0, 'hsla(' + n.h + ',70%,55%,' + n.a + ')');
      gr.addColorStop(1, 'hsla(' + n.h + ',70%,45%,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(this.X(n.x - n.r), this.Y(n.y - n.r), this.L(n.r * 2), this.L(n.r * 2));
    }
    for (const s of this.stars) {
      ctx.globalAlpha = s.a;
      ctx.fillStyle = '#dfe9ff';
      ctx.beginPath();
      ctx.arc(this.X(s.x), this.Y(s.y), Math.max(0.5, this.L(s.r)), 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  drawTerrain(g) {
    const ctx = this.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.rect(this.X(0), this.Y(0), this.L(TABLE.w), this.L(TABLE.h));
    ctx.clip();

    for (const t of (g.terrain || [])) {
      const x = this.X(t.x), y = this.Y(t.y), rx = this.L(t.rx), ry = this.L(t.ry);
      const seed = Array.from(t.id).reduce((n, c) => ((n * 31) ^ c.charCodeAt(0)) >>> 0, g.seed >>> 0);
      const rng = B.makeRng(seed || 1);

      if (t.type === 'gas') {
        ctx.save(); ctx.translate(x, y); ctx.rotate(t.angle || 0);
        ctx.fillStyle = 'rgba(85,110,170,.15)';
        ctx.strokeStyle = 'rgba(125,170,225,.42)';
        ctx.lineWidth = 1.2 * this.dpr;
        ctx.setLineDash([this.L(.55), this.L(.5)]);
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 18; i++) {
          const a = rng() * Math.PI * 2, r = Math.sqrt(rng());
          const px = Math.cos(a) * rx * r * .82, py = Math.sin(a) * ry * r * .75;
          const rr = this.L(.55 + rng() * 1.15);
          const gr = ctx.createRadialGradient(px, py, 0, px, py, rr);
          gr.addColorStop(0, 'rgba(145,175,225,.20)');
          gr.addColorStop(1, 'rgba(75,95,150,0)');
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(px, py, rr, 0, 7); ctx.fill();
        }
        ctx.restore();
      } else if (t.type === 'asteroid') {
        ctx.save(); ctx.translate(x, y); ctx.rotate(t.angle || 0);
        ctx.fillStyle = 'rgba(105,75,48,.13)';
        ctx.strokeStyle = 'rgba(195,145,85,.55)';
        ctx.lineWidth = 1.25 * this.dpr;
        ctx.setLineDash([this.L(.5), this.L(.35)]);
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 34; i++) {
          const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * .9;
          const px = Math.cos(a) * rx * r, py = Math.sin(a) * ry * r;
          const rr = this.L(.12 + rng() * .34);
          ctx.fillStyle = rng() > .45 ? 'rgba(165,130,90,.75)' : 'rgba(100,82,66,.8)';
          ctx.beginPath(); ctx.arc(px, py, rr, 0, 7); ctx.fill();
          ctx.strokeStyle = 'rgba(230,185,125,.28)'; ctx.lineWidth = .7 * this.dpr; ctx.stroke();
        }
        ctx.restore();
      } else if (t.type === 'rift') {
        ctx.save(); ctx.translate(x, y); ctx.rotate(t.angle || 0);
        const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(rx, ry));
        gr.addColorStop(0, 'rgba(190,110,255,.42)');
        gr.addColorStop(.6, 'rgba(120,50,190,.22)');
        gr.addColorStop(1, 'rgba(60,20,110,0)');
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(214,150,255,.75)'; ctx.lineWidth = 1.4 * this.dpr;
        ctx.setLineDash([this.L(.9), this.L(.6)]);
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 9; i++) {
          const a = rng() * Math.PI * 2, r = Math.sqrt(rng());
          ctx.strokeStyle = 'rgba(235,190,255,' + (.15 + rng() * .3) + ')';
          ctx.lineWidth = 1 * this.dpr;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx * r, ry * r, a, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      } else if (t.type === 'moon' || t.type === 'planet') {
        const gravity = this.L(t.ry + (t.gravity || 0));
        ctx.strokeStyle = 'rgba(130,165,220,.25)'; ctx.lineWidth = 1 * this.dpr;
        ctx.setLineDash([this.L(.65), this.L(.65)]);
        ctx.beginPath(); ctx.arc(x, y, gravity, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        const gr = ctx.createRadialGradient(x - rx * .35, y - ry * .35, rx * .08, x, y, rx);
        if (t.type === 'planet') {
          gr.addColorStop(0, '#d6c79b'); gr.addColorStop(.52, '#657f78'); gr.addColorStop(1, '#202d37');
        } else {
          gr.addColorStop(0, '#cbd1d8'); gr.addColorStop(.55, '#727b87'); gr.addColorStop(1, '#272d37');
        }
        ctx.fillStyle = gr; ctx.strokeStyle = 'rgba(220,230,245,.65)'; ctx.lineWidth = 1.2 * this.dpr;
        ctx.beginPath(); ctx.ellipse(x, y, rx, ry, t.angle || 0, 0, 7); ctx.fill(); ctx.stroke();
        for (let i = 0; i < (t.type === 'planet' ? 12 : 7); i++) {
          const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * rx * .65;
          ctx.fillStyle = 'rgba(35,42,52,.30)'; ctx.beginPath();
          ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, this.L(.1 + rng() * .23), 0, 7); ctx.fill();
        }
      }

      ctx.fillStyle = 'rgba(205,218,238,.67)';
      ctx.font = (8 * this.dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillText(t.name, this.X(t.x - t.rx), this.Y(t.y + t.ry) + 11 * this.dpr);
    }
    ctx.restore();
  }

  drawGrid(g) {
    const ctx = this.ctx;
    ctx.lineWidth = 1;
    ctx.strokeStyle = COL.grid;
    ctx.beginPath();
    for (let x = 10; x < TABLE.w; x += 10) { ctx.moveTo(this.X(x), this.Y(0)); ctx.lineTo(this.X(x), this.Y(TABLE.h)); }
    for (let y = 10; y < TABLE.h; y += 10) { ctx.moveTo(this.X(0), this.Y(y)); ctx.lineTo(this.X(TABLE.w), this.Y(y)); }
    ctx.stroke();

    // sijoitusvyöhykkeet
    ctx.strokeStyle = COL.zone;
    ctx.setLineDash([this.L(1.2), this.L(1.2)]);
    ctx.beginPath();
    ctx.moveTo(this.X(0), this.Y(TABLE.zone)); ctx.lineTo(this.X(TABLE.w), this.Y(TABLE.zone));
    ctx.moveTo(this.X(0), this.Y(TABLE.h - TABLE.zone)); ctx.lineTo(this.X(TABLE.w), this.Y(TABLE.h - TABLE.zone));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(150,180,230,.28)';
    ctx.lineWidth = 1.5 * this.dpr;
    ctx.strokeRect(this.X(0), this.Y(0), this.L(TABLE.w), this.L(TABLE.h));

    ctx.fillStyle = 'rgba(150,180,230,.35)';
    ctx.font = (9 * this.dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    ctx.fillText(TABLE.w + ' × ' + TABLE.h + ' cm', this.X(1), this.Y(TABLE.h) - 4 * this.dpr);

    if (g.terrainGeneration && (g.terrainGeneration.sunward || g.terrainGeneration.sunEdge)) {
      const tg = g.terrainGeneration;
      const sun = tg.sunward || { edge: tg.sunEdge, fi: tg.sunFi, roll: tg.sunRoll };
      ctx.save();
      ctx.strokeStyle = 'rgba(255,190,80,.65)';
      ctx.fillStyle = 'rgba(255,205,105,.80)';
      ctx.lineWidth = 2 * this.dpr;
      ctx.setLineDash([this.L(.8), this.L(.45)]);
      ctx.beginPath();
      if (sun.edge === 'top' || sun.edge === 'bottom') {
        const yy = this.Y(sun.edge === 'top' ? 0 : TABLE.h);
        ctx.moveTo(this.X(0), yy); ctx.lineTo(this.X(TABLE.w), yy);
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillText('SUNWARD D6=' + sun.roll, this.X(TABLE.w / 2 - 6),
          yy + (sun.edge === 'top' ? 12 : -5) * this.dpr);
      } else {
        const xx = this.X(sun.edge === 'left' ? 0 : TABLE.w);
        ctx.moveTo(xx, this.Y(0)); ctx.lineTo(xx, this.Y(TABLE.h));
        ctx.stroke(); ctx.setLineDash([]);
        ctx.save(); ctx.translate(xx + (sun.edge === 'left' ? 12 : -5) * this.dpr, this.Y(TABLE.h / 2 + 6));
        ctx.rotate(-Math.PI / 2); ctx.fillText('SUNWARD D6=' + sun.roll, 0, 0); ctx.restore();
      }
      ctx.restore();
    }
  }

  drawBlast(g) {
    const ctx = this.ctx;
    for (const b of g.blast) {
      const r = this.L(SIZES.blast);
      const gr = ctx.createRadialGradient(this.X(b.x), this.Y(b.y), 0, this.X(b.x), this.Y(b.y), r);
      gr.addColorStop(0, 'rgba(255,190,110,.55)');
      gr.addColorStop(.55, 'rgba(255,110,40,.30)');
      gr.addColorStop(1, 'rgba(180,50,10,0)');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(this.X(b.x), this.Y(b.y), r, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,140,60,.35)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(this.X(b.x), this.Y(b.y), r * .75, 0, 7); ctx.stroke();
    }
  }

  drawOrdnance(g, dt) {
    const ctx = this.ctx;
    for (const o of g.ord) {
      if (o.px == null) { o.px = o.x; o.py = o.y; }
      o.px += (o.x - o.px) * Math.min(1, dt * 7);
      o.py += (o.y - o.py) * Math.min(1, dt * 7);
      const x = this.X(o.px), y = this.Y(o.py);
      const col = o.fleet === 'A' ? COL.A : COL.B;

      if (o.kind === 'torp') {
        ctx.save();
        ctx.translate(x, y); ctx.rotate(o.heading);
        // vana
        const gr = ctx.createLinearGradient(-this.L(6), 0, 0, 0);
        gr.addColorStop(0, 'rgba(255,255,255,0)');
        gr.addColorStop(1, shade(COL[o.fleet], 0.45));
        ctx.strokeStyle = gr; ctx.lineWidth = 2 * this.dpr;
        ctx.beginPath(); ctx.moveTo(-this.L(6), 0); ctx.lineTo(0, 0); ctx.stroke();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(this.L(1.3), 0); ctx.lineTo(-this.L(.8), this.L(.7)); ctx.lineTo(-this.L(.8), -this.L(.7));
        ctx.closePath(); ctx.fill();
        ctx.restore();
        ctx.fillStyle = col;
        ctx.font = (8 * this.dpr) + 'px ui-monospace,monospace';
        ctx.fillText('S' + o.str, x + this.L(1.6), y - this.L(1.2));
      } else {
        const n = o.markers.length;
        for (let i = 0; i < n; i++) {
          const a = (i / Math.max(1, n)) * Math.PI * 2;
          const rr = n > 1 ? this.L(1.1) : 0;
          const mx = x + Math.cos(a) * rr, my = y + Math.sin(a) * rr;
          const c = CRAFT[o.markers[i].craft];
          ctx.fillStyle = c.role === 'fighter' ? '#9fd6ff' : c.role === 'assault' ? '#ff9b6b' : col;
          ctx.fillRect(mx - this.L(.5), my - this.L(.5), this.L(1), this.L(1));
          ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 1;
          ctx.strokeRect(mx - this.L(.5), my - this.L(.5), this.L(1), this.L(1));
        }
      }
    }
  }

  drawFx(g, dt) {
    const ctx = this.ctx;
    for (let i = g.fx.length - 1; i >= 0; i--) {
      const f = g.fx[i];
      f.life -= dt * 1.6;
      if (f.life <= 0) { g.fx.splice(i, 1); continue; }
      const a = Math.max(0, Math.min(1, f.life));
      if (f.type === 'beam') {
        const col = hexToRgbList(COL[f.fleet]);
        ctx.save();
        ctx.globalAlpha = a * .9;
        if (f.kind === 'lance') {
          ctx.strokeStyle = 'rgba(120,235,255,' + a + ')';
          ctx.lineWidth = 2.2 * this.dpr;
          ctx.shadowColor = 'rgba(120,235,255,.9)'; ctx.shadowBlur = 8 * this.dpr;
        } else {
          ctx.strokeStyle = 'rgba(' + col + ',' + a + ')';
          ctx.lineWidth = 1.2 * this.dpr;
          ctx.setLineDash([this.L(1.4), this.L(1.1)]);
        }
        ctx.beginPath();
        ctx.moveTo(this.X(f.x1), this.Y(f.y1));
        ctx.lineTo(this.X(f.x2), this.Y(f.y2));
        ctx.stroke();
        ctx.restore();
      } else if (f.type === 'boom') {
        const r = this.L((f.small ? 2 : 5) * (1.4 - a));
        ctx.strokeStyle = 'rgba(255,180,90,' + a + ')';
        ctx.lineWidth = 2.5 * this.dpr;
        ctx.beginPath(); ctx.arc(this.X(f.x), this.Y(f.y), r, 0, 7); ctx.stroke();
      } else if (f.type === 'nova') {
        ctx.save();
        ctx.globalAlpha = a;
        ctx.strokeStyle = '#7fe9ff'; ctx.lineWidth = 2 * this.dpr;
        ctx.beginPath(); ctx.arc(this.X(f.x), this.Y(f.y), this.L(SIZES.nova), 0, 7); ctx.stroke();
        ctx.fillStyle = 'rgba(127,233,255,.25)';
        ctx.beginPath(); ctx.arc(this.X(f.x), this.Y(f.y), this.L(SIZES.nova), 0, 7); ctx.fill();
        ctx.fillStyle = '#eaffff';
        ctx.beginPath(); ctx.arc(this.X(f.x), this.Y(f.y), this.L(SIZES.novaHole), 0, 7); ctx.fill();
        ctx.restore();
      } else if (f.type === 'ram') {
        ctx.strokeStyle = 'rgba(255,90,60,' + a + ')';
        ctx.lineWidth = 3 * this.dpr;
        const r = this.L(4 * (1.5 - a));
        ctx.beginPath(); ctx.arc(this.X(f.x), this.Y(f.y), r, 0, 7); ctx.stroke();
      }
    }
  }

  /* ------------------------------------------------------------- ALUKSET */
  drawShips(g, dt) {
    const ctx = this.ctx;
    for (const s of g.ships) {
      if (s.dead) continue;
      // tween
      const k = Math.min(1, dt * 6);
      s.px += (s.x - s.px) * k;
      s.py += (s.y - s.py) * k;
      let dh = norm(s.heading - s.pheading);
      s.pheading = norm(s.pheading + dh * k);

      const x = this.X(s.px), y = this.Y(s.py);

      if (this.showArcs && this.selected === s.id && !s.hulk) this.drawArcs(s, x, y);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(s.pheading);
      ctx.scale(CLASS[s.profile.type].scale, CLASS[s.profile.type].scale);
      // Rungon muoto tulee faktiosta, väri puolesta.
      if (s.faction === 'ork') this.hullOrky(s); else this.hullSleek(s);
      ctx.restore();
      if (!s.hulk) this.classBadge(s, x, y);

      if (!s.hulk) this.shipStatus(g, s, x, y);
      else this.hulkMark(s, x, y);
    }
  }

  /** Alusluokan tunnus: koko, jalustan muoto ja kirjaintunniste.
      Escortit ovat pieniä ja neliöjalustalla, risteilijät normaaleja,
      battleshipit isoja ja kaksoisrenkaalla — sama logiikka kuin pöydällä,
      jossa escortit ovat pienellä ja capital shipit isolla jalustalla. */
  classBadge(s, x, y) {
    const ctx = this.ctx;
    const c = CLASS[s.profile.type];
    const col = s.fleet === 'A' ? COL.A : COL.B;
    const r = this.L(SIZES.base * c.base);

    ctx.strokeStyle = 'rgba(255,255,255,.30)';
    ctx.lineWidth = 1 * this.dpr;
    if (c.shape === 'square') {
      ctx.strokeRect(x - r, y - r, r * 2, r * 2);
    } else {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
      if (c.shape === 'double') {
        ctx.strokeStyle = 'rgba(255,255,255,.18)';
        ctx.beginPath(); ctx.arc(x, y, r * 1.28, 0, 7); ctx.stroke();
      }
    }
    // kirjaintunniste jalustan vasemmalla puolella
    ctx.font = '700 ' + (8 * this.dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    ctx.fillStyle = col;
    ctx.globalAlpha = .85;
    ctx.textAlign = 'right';
    ctx.fillText(c.tag, x - r - 2 * this.dpr, y + 3 * this.dpr);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }

  hullSleek(s) {
    const ctx = this.ctx, L = (v) => this.L(v);
    const hulk = s.hulk;
    const body = hulk ? '#3a3a3a' : (s.key === 'dictator' ? '#b99444' : '#a88a48');
    const dark = hulk ? '#242424' : shade(COL[s.fleet], -0.52);
    // runko: pitkä katedraali
    ctx.fillStyle = body;
    ctx.strokeStyle = dark; ctx.lineWidth = 1 * this.dpr;
    ctx.beginPath();
    ctx.moveTo(L(3.1), 0);
    ctx.lineTo(L(1.6), L(.55));
    ctx.lineTo(L(-.4), L(1.15));
    ctx.lineTo(L(-2.2), L(1.0));
    ctx.lineTo(L(-2.6), L(.45));
    ctx.lineTo(L(-2.6), L(-.45));
    ctx.lineTo(L(-2.2), L(-1.0));
    ctx.lineTo(L(-.4), L(-1.15));
    ctx.lineTo(L(1.6), L(-.55));
    ctx.closePath(); ctx.fill(); ctx.stroke();
    if (!hulk) {
      // selkäranka + punainen paneeli
      ctx.fillStyle = '#8c2b2b';
      ctx.fillRect(L(-1.6), L(-.28), L(2.4), L(.56));
      // moottorien hehku
      ctx.fillStyle = 'rgba(57,211,200,.85)';
      ctx.fillRect(L(-2.9), L(-.7), L(.45), L(1.4));
      // sponsonit
      ctx.fillStyle = dark;
      ctx.fillRect(L(-.8), L(-1.5), L(1.2), L(.45));
      ctx.fillRect(L(-.8), L(1.05), L(1.2), L(.45));
    }
  }

  hullOrky(s) {
    const ctx = this.ctx, L = (v) => this.L(v);
    const hulk = s.hulk;
    const body = hulk ? '#3a3a3a' : shade(COL[s.fleet], -0.3);
    ctx.fillStyle = body;
    ctx.strokeStyle = hulk ? '#242424' : shade(COL[s.fleet], -0.62); ctx.lineWidth = 1 * this.dpr;
    ctx.beginPath();
    ctx.moveTo(L(2.9), L(.2));
    ctx.lineTo(L(1.4), L(1.35));
    ctx.lineTo(L(-1.4), L(1.5));
    ctx.lineTo(L(-2.7), L(.9));
    ctx.lineTo(L(-2.5), L(-.9));
    ctx.lineTo(L(-1.2), L(-1.45));
    ctx.lineTo(L(1.4), L(-1.2));
    ctx.closePath(); ctx.fill(); ctx.stroke();
    if (!hulk) {
      // oranssi leuka
      ctx.fillStyle = COL.orkJaw;
      ctx.beginPath();
      ctx.moveTo(L(3.3), 0); ctx.lineTo(L(1.5), L(1.0)); ctx.lineTo(L(1.5), L(-.9));
      ctx.closePath(); ctx.fill();
      // keltainen hazard-raita
      ctx.fillStyle = '#e8c93a';
      ctx.fillRect(L(-.6), L(-1.2), L(.5), L(2.5));
      // moottorit
      ctx.fillStyle = '#ff8b3a';
      ctx.fillRect(L(-3.0), L(-.9), L(.5), L(1.8));
    }
  }

  hulkMark(s, x, y) {
    const ctx = this.ctx;
    ctx.strokeStyle = 'rgba(190,190,190,.5)';
    ctx.lineWidth = 1 * this.dpr;
    ctx.beginPath();
    ctx.moveTo(x - this.L(1.5), y - this.L(1.5)); ctx.lineTo(x + this.L(1.5), y + this.L(1.5));
    ctx.moveTo(x + this.L(1.5), y - this.L(1.5)); ctx.lineTo(x - this.L(1.5), y + this.L(1.5));
    ctx.stroke();
    ctx.fillStyle = 'rgba(200,200,200,.6)';
    ctx.font = (8 * this.dpr) + 'px ui-monospace,monospace';
    ctx.fillText('HYLKY', x + this.L(2), y + this.L(3));
  }

  shipStatus(g, s, x, y) {
    const ctx = this.ctx;
    const col = s.fleet === 'A' ? COL.A : COL.B;

    // jalusta piirretään classBadge():ssa alusluokan mukaan
    const cls = CLASS[s.profile.type] || CLASS.Cruiser;
    const baseR = SIZES.base * cls.base;

    // kilvet
    const sh = s.shields();
    if (sh > 0) {
      ctx.strokeStyle = 'rgba(120,200,255,' + (0.22 + 0.16 * sh) + ')';
      ctx.lineWidth = 1.6 * this.dpr;
      ctx.beginPath(); ctx.arc(x, y, this.L(baseR + 0.5), 0, 7); ctx.stroke();
    }
    if (this.selected === s.id) {
      ctx.strokeStyle = col; ctx.lineWidth = 1.5 * this.dpr;
      ctx.setLineDash([this.L(.6), this.L(.6)]);
      ctx.beginPath(); ctx.arc(x, y, this.L(baseR + 1.4), 0, 7); ctx.stroke();
      ctx.setLineDash([]);
    }

    // hit-palkki
    const w = this.L(5), h = 2.6 * this.dpr;
    const bx = x - w / 2, by = y + this.L(2.4);
    ctx.fillStyle = 'rgba(0,0,0,.55)';
    ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
    const frac = Math.max(0, s.hits) / s.hitsMax;
    ctx.fillStyle = frac > .5 ? '#59d97a' : frac > .25 ? '#e8c93a' : '#e0603a';
    ctx.fillRect(bx, by, w * frac, h);

    // nimi + käsky
    ctx.font = (9 * this.dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    ctx.fillStyle = col;
    ctx.textAlign = 'center';
    let tag = s.short;
    if (s.crippled) tag += ' ⚠';
    ctx.fillText(tag, x, by + h + 9 * this.dpr);
    if (s.orders) {
      ctx.fillStyle = s.orders === 'brace' ? '#7fd6ff' : '#fff';
      ctx.fillText(ORDERS[s.orders].sym + ' ' + ORDERS[s.orders].fi, x, by + h + 19 * this.dpr);
    }
    ctx.textAlign = 'left';
  }

  drawArcs(s, x, y) {
    const ctx = this.ctx;
    const rings = [];
    for (const w of s.profile.weapons) {
      if (w.type === 'bay' || w.type === 'impaler') continue;
      const r = w.type === 'torpedo' ? w.speed * 2 : (w.type === 'nova' ? 60 : s.weaponRange(w));
      rings.push({ r, arc: w.arc, type: w.type });
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(s.pheading);
    // kaarilinjat
    ctx.strokeStyle = 'rgba(255,255,255,.18)';
    ctx.setLineDash([this.L(.5), this.L(.8)]);
    ctx.lineWidth = 1;
    for (const a of [45, 135, -45, -135]) {
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a * D2R) * this.L(30), Math.sin(a * D2R) * this.L(30));
      ctx.stroke();
    }
    for (const g2 of rings) {
      let a0 = -45, a1 = 45;
      if (g2.arc === 'L') { a0 = -135; a1 = -45; }
      else if (g2.arc === 'R') { a0 = 45; a1 = 135; }
      else if (g2.arc === 'LFR') { a0 = -135; a1 = 135; }
      ctx.strokeStyle = g2.type === 'lance' ? 'rgba(120,235,255,.32)' :
        g2.type === 'torpedo' ? 'rgba(255,160,90,.3)' :
        g2.type === 'nova' ? 'rgba(200,140,255,.3)' : 'rgba(255,235,150,.22)';
      ctx.beginPath();
      ctx.arc(0, 0, this.L(g2.r), a0 * D2R, a1 * D2R);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  drawOverlay(g) {
    const ctx = this.ctx;
    if (this.arranging) {
      ctx.save();
      ctx.strokeStyle = 'rgba(111,143,216,.9)';
      ctx.lineWidth = 2 * this.dpr;
      ctx.strokeRect(this.X(0), this.Y(0), this.L(TABLE.w), this.L(TABLE.h));
      const s = g.ships.find(ship => !ship.dead && ship.id === this.selected);
      if (s) {
        const x = this.X(s.x), y = this.Y(s.y);
        const col = s.fleet === 'A' ? COL.A : COL.B;
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 2 * this.dpr;
        ctx.beginPath(); ctx.arc(x, y, this.L(SIZES.base + .7), 0, Math.PI * 2); ctx.stroke();
        const hx = x + Math.cos(s.heading) * this.L(5.2);
        const hy = y + Math.sin(s.heading) * this.L(5.2);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(hx, hy); ctx.stroke();
        ctx.save(); ctx.translate(hx, hy); ctx.rotate(s.heading);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(this.L(-1.2), this.L(-.65));
        ctx.lineTo(this.L(-1.2), this.L(.65)); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      ctx.restore();
    }
    ctx.font = (11 * this.dpr) + 'px ui-monospace,Menlo,Consolas,monospace';
    ctx.fillStyle = 'rgba(220,230,250,.75)';
    const t = 'Vuoro ' + (g.turn || '–') + '/' + g.maxTurns + '   ' +
      (g.activeFleet ? sideView(g.activeFleet).short.toUpperCase() : '') + '   ' + g.phaseName;
    ctx.fillText(t, this.X(1), this.Y(0) + 13 * this.dpr);
  }

  hitTest(g, cm) {
    let best = null, bd = 3.2;
    for (const s of g.ships) {
      if (s.dead) continue;
      const d = Math.hypot(s.px - cm.x, s.py - cm.y);
      if (d < bd) { bd = d; best = s; }
    }
    return best;
  }
}

window.BFGRender = { Renderer, CLASS };
})();
