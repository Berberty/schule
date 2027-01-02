'use strict';/*teil*/

/* ===== Funktionsgraphen auf der Tafel ===== */
class Plot {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ x: [-5, 5], y: [-4, 4], w: 420, h: 300, step: [1, 1], lab: null, pad: [26, 14, 22, 14], paper: false, names: ['x', 'y'] }, o);
    const [pl, pt, pb, pr] = [o.pad[0], o.pad[1], o.pad[2], o.pad[3]];
    this.L = pl; this.Tp = pt; this.Wd = o.w - pl - pr; this.Ht = o.h - pt - pb;
    this.uid = 'pl' + (++Plot.n);
    this.still = REDUCED || !!o.still || !host;
    this.svg = sv('svg', { viewBox: `0 0 ${o.w} ${o.h}`, class: 'board' + (o.paper ? ' paper' : '') + (o.tap ? ' tap' : '') + ((REDUCED || o.still || !host) ? ' still' : ''), role: 'img', 'aria-label': o.label || 'Koordinatensystem mit Funktionsgraph' });
    this.svg.append(sv('defs', null, sv('clipPath', { id: this.uid + 'c' }, sv('rect', { x: pl, y: pt, width: this.Wd, height: this.Ht }))));
    const G = (cls, clip) => { const g = sv('g', { class: cls }); if (clip) g.setAttribute('clip-path', `url(#${this.uid}c)`); this.svg.append(g); return g; };
    this.gGrid = G('g-grid'); this.gBack = G('g-back', true); this.gCurve = G('g-curve', true); this.gFront = G('g-front', true); this.gTop = G('g-top'); this.gFx = G('g-fx');
    this.drawGrid();
    this.svg.__plot = this;
    if (host) host.append(this.svg);
  }
  X(x) { const [a, b] = this.o.x; return this.L + (x - a) / (b - a) * this.Wd; }
  Y(y) { const [c, d] = this.o.y; return this.Tp + (d - y) / (d - c) * this.Ht; }
  inv(px, py) { const [a, b] = this.o.x, [c, d] = this.o.y; return [a + (px - this.L) / this.Wd * (b - a), d - (py - this.Tp) / this.Ht * (d - c)]; }
  drawGrid() {
    const o = this.o, [a, b] = o.x, [c, d] = o.y, [sx, sy] = o.step, lab = o.lab || [sx * (((b - a) / sx > 14) ? 2 : 1), sy * (((d - c) / sy > 12) ? 2 : 1)];
    const g = this.gGrid, X0 = this.X(clamp(0, a, b)), Y0 = this.Y(clamp(0, c, d));
    const near = (v, s) => Math.abs(v / s - Math.round(v / s)) < 1e-6;
    for (let x = Math.ceil(a / sx) * sx; x <= b + 1e-9; x += sx) {
      g.append(sv('line', { class: 'gr', x1: this.X(x), y1: this.Tp, x2: this.X(x), y2: this.Tp + this.Ht }));
      if (Math.abs(x) > 1e-9 && near(x, lab[0]) && !o.noTicks) g.append(sv('text', { class: 'tk', x: this.X(x), y: Y0 + 14, 'text-anchor': 'middle', text: dn(x) }));
    }
    for (let y = Math.ceil(c / sy) * sy; y <= d + 1e-9; y += sy) {
      g.append(sv('line', { class: 'gr', x1: this.L, y1: this.Y(y), x2: this.L + this.Wd, y2: this.Y(y) }));
      if (Math.abs(y) > 1e-9 && near(y, lab[1]) && !o.noTicks) g.append(sv('text', { class: 'tk', x: X0 - 5, y: this.Y(y) + 4, 'text-anchor': 'end', text: dn(y) }));
    }
    if (a <= 0 && b >= 0 && c <= 0 && d >= 0 && !o.noTicks) g.append(sv('text', { class: 'tk', x: X0 - 5, y: Y0 + 14, 'text-anchor': 'end', text: '0' }));
    const xr = this.L + this.Wd + 8, yt = this.Tp - 8;
    g.append(sv('line', { class: 'ax', x1: this.L - 4, y1: Y0, x2: xr, y2: Y0 }), sv('path', { class: 'ah', d: `M${xr + 6} ${Y0}l-9 -4.5v9z` }));
    g.append(sv('line', { class: 'ax', x1: X0, y1: this.Tp + this.Ht + 4, x2: X0, y2: yt }), sv('path', { class: 'ah', d: `M${X0} ${yt - 6}l-4.5 9h9z` }));
    g.append(sv('text', { class: 'axn', x: xr + 2, y: Y0 - 8, 'text-anchor': 'end', text: o.names[0] }), sv('text', { class: 'axn', x: X0 + 8, y: yt + 4, text: o.names[1] }));
  }
  /* Funktionsgraph; Polstellen werden nicht verbunden */
  pathOf(f, o = {}) {
    const [a0, b0] = this.o.x, a = o.from != null ? Math.max(a0, o.from) : a0, b = o.to != null ? Math.min(b0, o.to) : b0;
    const [c, d] = this.o.y, span = d - c, lo = c - 2 * span, hi = d + 2 * span, N = o.n || 700, poles = o.poles || [];
    let s = '', pen = false, prev = null;
    for (let i = 0; i <= N; i++) {
      const x = a + (b - a) * i / N;
      let y = f(x);
      const pole = prev && poles.some(p => (prev[0] - p) * (x - p) <= 0);
      if (!isFinite(y) || pole) { pen = false; prev = [x, y]; continue; }
      if (prev && isFinite(prev[1]) && Math.abs(y - prev[1]) > 4 * span) pen = false;
      const yc = clamp(y, lo, hi);
      s += (pen ? 'L' : 'M') + this.X(x).toFixed(1) + ' ' + this.Y(yc).toFixed(1);
      pen = true; prev = [x, y];
    }
    return s;
  }
  curve(f, o = {}) {
    const d = this.pathOf(f, o), cls = o.cls ? ' ' + o.cls : '', layer = o.back ? this.gBack : this.gCurve;
    const glow = sv('path', { class: 'cvg' + cls, d }), p = sv('path', { class: 'cv' + cls, d });
    layer.append(glow, p);
    if (!this.still && !o.still) drawIn(p, glow);
    return { el: p, glow, set: (g, o2) => { const d2 = this.pathOf(g, Object.assign({}, o, o2)); p.setAttribute('d', d2); glow.setAttribute('d', d2); }, remove: () => { p.remove(); glow.remove(); } };
  }
  vas(x, cls = 'as') { const l = sv('line', { class: cls, x1: this.X(x), y1: this.Tp - 2, x2: this.X(x), y2: this.Tp + this.Ht + 2 }); this.gBack.append(l); return l; }
  has(y, cls = 'as') { const l = sv('line', { class: cls, x1: this.L - 2, y1: this.Y(y), x2: this.L + this.Wd + 2, y2: this.Y(y) }); this.gBack.append(l); return l; }
  /* Gerade y = m(x − x0) + y0 über die ganze Breite */
  line(m, x0, y0, cls = 'ln') { const [a, b] = this.o.x, l = sv('line', { class: cls }); this.gFront.append(l); const r = { el: l, set: (m, x0, y0) => { setAttrs(l, { x1: this.X(a - 1), y1: this.Y(m * (a - 1 - x0) + y0), x2: this.X(b + 1), y2: this.Y(m * (b + 1 - x0) + y0) }); } }; r.set(m, x0, y0); return r; }
  seg(x1, y1, x2, y2, cls = 'ln w', layer) { const l = sv('line', { class: cls, x1: this.X(x1), y1: this.Y(y1), x2: this.X(x2), y2: this.Y(y2) }); (layer || this.gFront).append(l); return l; }
  pt(x, y, cls = 'pt', r = 5.5) { const c = sv('circle', { class: cls, cx: this.X(x), cy: this.Y(y), r }); this.gTop.append(c); return { el: c, set: (x, y) => setAttrs(c, { cx: this.X(x), cy: this.Y(y) }) }; }
  txt(x, y, s, cls = 'lb', anchor = 'middle', dx = 0, dy = 0) { const t = sv('text', { class: cls, x: this.X(x) + dx, y: this.Y(y) + dy, 'text-anchor': anchor, text: s }); this.gTop.append(t); return t; }
  /* Steigungsdreieck von (x1|y1) nach (x2|y2) */
  tri(x1, y1, x2, y2, labels = true, quiet = false) {
    const g = sv('g', { class: quiet ? 'noanim' : null }); this.gFront.append(g);
    g.append(sv('path', { class: 'tri', d: `M${this.X(x1)} ${this.Y(y1)}H${this.X(x2)}V${this.Y(y2)}Z` }));
    if (labels) {
      const dx = x2 - x1, dy = y2 - y1;
      g.append(sv('text', { class: 'lb', x: (this.X(x1) + this.X(x2)) / 2, y: this.Y(y1) + (dy >= 0 ? 17 : -8), 'text-anchor': 'middle', text: 'Δx = ' + dn(dx) }));
      g.append(sv('text', { class: 'lb', x: this.X(x2) + 6, y: (this.Y(y1) + this.Y(y2)) / 2 + 4, 'text-anchor': 'start', text: 'Δy = ' + dn(dy) }));
    }
    return g;
  }
  clear(g) { while (g.firstChild) g.firstChild.remove(); }
  /* kurzer Lichtring an einer Stelle (Treffer, neuer Punkt) */
  ring(x, y, cls = 'ringfx') { if (this.still) return; const c = sv('circle', { class: cls, cx: this.X(x), cy: this.Y(y), r: 7 }); this.gFx.append(c); setTimeout(() => c.remove(), 900); }
  /* Hinweistext mitten auf der Tafel */
  note(s) { const t = sv('text', { class: 'wait', x: this.L + this.Wd / 2, y: this.Tp + this.Ht / 2 - 34, 'text-anchor': 'middle', text: s }); this.gTop.append(t); return t; }
  /* Antippen: liefert Koordinaten im Koordinatensystem */
  onTap(fn) {
    this.svg.classList.add('tap');
    this.svg.addEventListener('click', ev => {
      const p = this.svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
      const q = p.matrixTransform(this.svg.getScreenCTM().inverse());
      if (q.x < this.L - 8 || q.x > this.L + this.Wd + 8 || q.y < this.Tp - 8 || q.y > this.Tp + this.Ht + 8) return;
      fn(...this.inv(q.x, q.y), q);
    });
  }
  miss(x, y) {
    const cx = this.X(x), cy = this.Y(y), g = sv('g');
    g.append(sv('line', { class: 'miss', x1: cx - 6, y1: cy - 6, x2: cx + 6, y2: cy + 6 }), sv('line', { class: 'miss', x1: cx + 6, y1: cy - 6, x2: cx - 6, y2: cy + 6 }));
    this.gFx.append(g); setTimeout(() => g.remove(), 1100);
  }
}