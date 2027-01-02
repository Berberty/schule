'use strict';/*teil*/

/* ---------- Läuferin und Radfahrer auf der 100-m-Bahn ---------- */
function runnerG(c) {
  const g = sv('g', { class: 'runner' }), legs = sv('path', { class: 'r-leg', stroke: c }), arms = sv('path', { class: 'r-leg', stroke: c });
  g.append(sv('circle', { cx: 0, cy: -34, r: 5.5, fill: c }), sv('path', { d: 'M0 -28L-2 -12', class: 'r-leg', stroke: c }), legs, arms);
  g.pose = ph => { const a = Math.sin(ph) * 9, b = Math.cos(ph) * 7; legs.setAttribute('d', `M-2 -12L${-2 + a} 0M-2 -12L${-2 - a} 0`); arms.setAttribute('d', `M-1 -24L${-1 - b} -15M-1 -24L${-1 + b} -16`); };
  g.pose(0); return g;
}
function bikeG(c) {
  const g = sv('g', { class: 'bike' }), w1 = sv('circle', { cx: -13, cy: -8, r: 8, class: 'b-w', stroke: c }), w2 = sv('circle', { cx: 13, cy: -8, r: 8, class: 'b-w', stroke: c });
  g.append(w1, w2, sv('path', { d: 'M-13 -8L-3 -20H9L13 -8M-3 -20L0 -8L-13 -8M9 -20L7 -25', class: 'b-f', stroke: c }), sv('circle', { cx: -1, cy: -38, r: 5, fill: c }), sv('path', { d: 'M-1 -33L-4 -22L0 -8M-2 -28L8 -24', class: 'r-leg', stroke: c }));
  g.pose = () => {}; return g;
}
class Race {
  constructor(host, o) {
    this.o = o = Object.assign({ L: 100, speedup: 4 }, o);
    const W = 420, H = 64 + o.items.length * 62, svg = this.svg = stage(host, W, H, 'Rennbahn mit 100 Metern und Stoppuhr');
    this.x0 = 74; this.x1 = 372;
    svg.append(sv('rect', { x: 8, y: 8, width: W - 16, height: H - 16, rx: 12, fill: `url(#${svg.id0}bg)` }));
    o.items.forEach((it, i) => {
      const y = 70 + i * 62;
      svg.append(sv('rect', { x: this.x0 - 10, y: y - 26, width: this.x1 - this.x0 + 20, height: 40, rx: 6, class: 'lane' }));
      it.y = y; it.g = it.kind === 'bike' ? bikeG(PAL[it.c]) : runnerG(PAL[it.c]); svg.append(it.g);
      it.tag = tlab(this.x1 + 12, y - 2, '', 'r-time', 'start'); svg.append(it.tag);
      svg.append(tlab(this.x0 - 14, y - 2, it.name, 'r-name', 'end'));
    });
    for (let m = 0; m <= o.L; m += 20) { const x = this.X(m); svg.append(sv('path', { d: `M${x} 42V${H - 18}`, class: m === 0 || m === o.L ? 'r-line' : 'r-tick' }), tlab(x, 36, m + ' m', 'r-m')); }
    const sw = sv('g', { transform: `translate(${W / 2} ${H - 2})` }); svg.append(sw);
    this.clock = tlab(0, 0, '0,0 s', 'r-clock'); sw.append(this.clock);
    this.t = 0; this.hold = 0; this.T = Math.max(...o.items.map(it => o.L / it.v)); this.seen = {}; this.zt = 0;
    if (o.zeit) regler(host, 'Zeit', Array.from({ length: this.T + 1 }, (_, k) => k), 0, v => v + ' s', v => { this.zt = v; this.seen['t' + v] = 1; });
    this.tick(0);
  }
  X(m) { return this.x0 + m / this.o.L * (this.x1 - this.x0); }
  tick(dt) {
    if (this.o.zeit) { const z = this.zt - this.t; this.t = Math.abs(z) < 0.02 ? this.zt : this.t + z * Math.min(1, dt * 7); }
    else if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.t = 0; } else { this.t += dt * this.o.speedup; if (this.t >= this.T) { this.t = this.T; this.hold = 2.2; } }
    this.clock.textContent = de(this.t, 1) + ' s';
    for (const it of this.o.items) {
      const s = Math.min(this.o.L, it.v * this.t), done = s >= this.o.L - 1e-9;
      it.g.setAttribute('transform', `translate(${this.X(s).toFixed(1)} ${it.y + 8})`); if (!done) it.g.pose(this.t * it.v * 0.9);
      it.tag.textContent = this.o.zeit ? de(s, 0) + ' m' : done && this.o.times ? de(this.o.L / it.v, 0) + ' s' : '';
    }
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Stroboskopbild: Lage in gleichen Zeitabständen ---------- */
class Strobe {
  constructor(host, rows, o = {}) {
    this.o = o; const W = 420, H = o.h || 40 + rows.length * 56, svg = this.svg = stage(host, W, H, o.label || 'Stroboskopbilder');
    svg.append(sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12, fill: `url(#${svg.id0}bg)` }));
    this.seen = {}; this.gR = sv('g'); svg.append(this.gR); this.bau(rows); this.t = 0; this.blitz = 1;
    if (o.blitze) regler(host, 'Blitz', Array.from({ length: Math.max(...this.dots.map(x => x.n)) }, (_, k) => k + 1), 1, v => 'Nr. ' + v, v => { this.blitz = v; if (v > 7) this.seen.alle = 1; this.tick(0); });
    if (o.beweg) { const N = ['bremst stark', 'bremst', 'gleich schnell', 'wird schneller', 'wird viel schneller']; const xs = a => { const L = []; let x = 40, v = a < 0 ? 58 : a > 0 ? 14 : 38; for (let k = 0; k < 9 && x < 385; k++) { L.push(x); v = Math.max(3, v + a * 3.6); x += v; } return L; }, setz = a => { this.bau([{ label: '', xs: xs(a), arrows: 0.85, aoff: 26 }]); this.t = 0; this.tick(0); }; setz(0); regler(host, 'Kugel', [-2, -1, 0, 1, 2], 0, v => N[v + 2], v => { this.seen['a' + v] = 1; setz(v); }); }
    this.tick(0);
  }
  bau(rows) {
    const svg = this.svg; this.gR.innerHTML = ''; this.dots = [];
    rows.forEach((r, i) => {
      const g = sv('g'); this.gR.append(g);
      const pts = r.pts || r.xs.map(x => [x, 44 + i * 56]);
      if (r.label) g.append(tlab(18, pts[0][1] + 5, r.label, 'sb-l', 'start'));
      if (r.path) g.append(sv('path', { d: r.path, class: 'sb-path' }));
      pts.forEach((p, k) => {
        const d = sv('g', { transform: `translate(${p[0]} ${p[1]})`, class: 'sb-dot' }, sv('circle', { r: 9, class: 'sb-h' }), sv('circle', { r: 6.5, class: 'sb-b', fill: r.c || '#ffc94a' }));
        g.append(d); this.dots.push({ d, k, n: pts.length });
        if (r.arrows && k < pts.length - 1) { const q = pts[k + 1], s = r.arrows, o2 = r.aoff || 0; const w = arrow(svg, p[0], p[1] + o2, p[0] + (q[0] - p[0]) * s, p[1] + o2 + (q[1] - p[1]) * s, COL.v, 3); d.parentNode.insertBefore(w, d); this.dots.push({ d: w, k, n: pts.length }); }
      });
    });
  }
  fill() { this.all = 1; }
  tick(dt) { if (this.o.beweg) return; if (this.o.blitze) { for (const x of this.dots) x.d.style.opacity = x.k < this.blitz ? 1 : 0; return; } if (this.o.still) return; this.t = (this.t + dt) % 4.2; const k = Math.floor(this.t / 0.32); for (const x of this.dots) x.d.style.opacity = x.k <= k ? 1 : 0.12; }
  destroy() { this.svg.remove(); }
}

/* ---------- Puck auf dem Eis: gleiten, angestoßen werden ---------- */
class Ice {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ mode: 'glide' }, o);
    const W = 420, H = 230, svg = this.svg = stage(host, W, H, 'Puck auf einer glatten Eisfläche');
    svg.append(sv('defs', {}, sv('linearGradient', { id: svg.id0 + 'ice', x1: 0, y1: 0, x2: 1, y2: 1 }, sv('stop', { offset: 0, 'stop-color': '#dff3ff' }), sv('stop', { offset: 1, 'stop-color': '#a9d6f2' }))),
      sv('rect', { x: 8, y: 8, width: W - 16, height: H - 16, rx: 26, fill: `url(#${svg.id0}ice)`, stroke: '#e8f4ff', 'stroke-width': 5 }),
      sv('path', { d: 'M40 60q60 -10 120 4M250 170q50 8 110 -6M60 190q40 -6 80 2M280 44q40 4 90 -4', class: 'ice-s' }),
      sv('circle', { cx: 210, cy: 115, r: 34, class: 'ice-c' }), sv('path', { d: 'M210 16V214', class: 'ice-c' }));
    this.gT = sv('g'); this.gA = sv('g'); svg.append(this.gT, this.gA);
    this.stick = sv('g', { class: 'stick' }, sv('path', { d: 'M0 0L-12 70', class: 'st-shaft' }), sv('path', { d: 'M-4 -2h22a6 6 0 0 1 0 12h-22Z', class: 'st-blade' })); this.stick.style.opacity = 0; svg.append(this.stick);
    this.puck = sv('g', {}, sv('ellipse', { cx: 0, cy: 4, rx: 15, ry: 6, fill: '#0b0f1a', opacity: .25 }), sv('ellipse', { cx: 0, cy: 0, rx: 14, ry: 9, fill: '#14171f' }), sv('ellipse', { cx: -3, cy: -3, rx: 7, ry: 2.4, fill: '#5b6478' }));
    svg.append(this.puck);
    this.seen = {}; this.r = o.reib ? 3 : 0;
    if (o.reib) regler(host, 'Reibung', [3, 2, 1, 0], 3, v => ['keine', 'wenig', 'mittel', 'viel'][v], v => { this.r = v; this.seen['r' + v] = 1; this.reset(); });
    if (o.knopf) knopf(host, 'Stoßen', () => { if (this.pause > 0) this.reset(); this.will = true; });
    if (o.wahl) wahl(host, 'Stoß', ['back', 'front', 'up'], o.kick, v => ({ back: 'von hinten', front: 'von vorn', up: 'von der Seite' }[v]), v => { o.kick = v; this.seen[v] = 1; this.reset(); });
    this.t = 0; this.reset(); this.tick(0);
  }
  fill() { this.all = 1; }
  reset() { this.will = false; this.x = 40; this.y = this.o.mode === 'kick' ? 170 : 120; this.vx = 70; this.vy = 0; this.kicked = false; this.trail = 0; while (this.gT.firstChild) this.gT.firstChild.remove(); this.pause = 0; }
  arrows() {
    if (this.shown) return; this.shown = true; const s = this.svg, x = 190, y = 170, k = this.o.kick || 'up';
    if (k === 'up') {
      this.gA.append(arrow(s, x - 75, y, x, y, COL.v), tlab(x - 40, y + 20, '<tspan class="it">v</tspan><tspan class="sub" dy="4">vorher</tspan>', 'lab-d'),
        arrow(s, x, y, x, y - 100, COL.dv), tlab(x + 12, y - 52, 'Δ<tspan class="it">v</tspan>', 'lab-d', 'start'),
        arrow(s, x - 75, y, x, y - 100, COL.v2, 3.4, 'dash'), tlab(x - 64, y - 60, '<tspan class="it">v</tspan><tspan class="sub" dy="4">nachher</tspan>', 'lab-d', 'end'));
    }
  }
  tick(dt) {
    const o = this.o;
    if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) this.reset(); return; }
    if (o.reib) { if (this.r) this.vx = Math.max(0, this.vx - this.r * 9 * dt); if (!this.vx) { this.pause = 2; return; } }
    this.x += this.vx * dt; this.y += this.vy * dt; this.trail += dt;
    if (o.mode === 'kick' && !this.kicked && (o.knopf ? this.will && this.x > 60 : this.x >= 190)) { this.seen.stoss = 1;
      this.kicked = true; const k = o.kick || 'up';
      if (k === 'up') this.vy = -93; else if (k === 'back') this.vx = 130; else this.vx = 28;
      this.stick.setAttribute('transform', k === 'up' ? `translate(${this.x - 4} ${this.y + 16})` : k === 'back' ? `translate(${this.x - 30} ${this.y - 6}) rotate(-70)` : `translate(${this.x + 30} ${this.y + 4}) rotate(110)`);
      this.stick.style.opacity = 1; setTimeout(() => { this.stick.style.opacity = 0; }, 350);
      if (o.arrowsAfter) this.arrows();
    }
    if (this.trail >= 0.35 && (o.mode === 'kick' || o.trail)) { this.trail = 0; this.gT.append(sv('circle', { cx: this.x.toFixed(1), cy: this.y.toFixed(1), r: 5, class: 'trail' })); }
    if (this.x > 395 || this.y < 30) { this.pause = 1.6; }
    this.puck.setAttribute('transform', `translate(${this.x.toFixed(1)} ${this.y.toFixed(1)})`);
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Pfeile auf Kästchenpapier ---------- */
function vecGrid(host, o = {}) {
  const W = 420, H = 230, s = stage(host, W, H, 'Geschwindigkeitspfeile auf Kästchenpapier'), q = 28, x0 = 110, y0 = 190;
  s.append(sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12, fill: `url(#${s.id0}bg)` }));
  for (let x = 26; x < W - 10; x += q) s.append(sv('path', { d: `M${x} 14V${H - 14}`, class: 'vg' }));
  for (let y = 22; y < H - 10; y += q) s.append(sv('path', { d: `M14 ${y}H${W - 14}`, class: 'vg' }));
  s.append(arrow(s, x0, y0, x0 + 3 * q, y0, COL.v), tlab(x0 + 1.5 * q, y0 + 22, '<tspan class="it">v</tspan><tspan class="sub" dy="4">vorher</tspan> · 3 Kästchen', 'lab-d'));
  const dv = sv('g', { style: 'transition:transform .6s' }, arrow(s, x0 + 3 * q, y0, x0 + 3 * q, y0 - 4 * q, COL.dv), tlab(x0 + 3 * q + 12, y0 - 2 * q, 'Δ<tspan class="it">v</tspan> · 4 Kästchen', 'lab-d', 'start')); s.append(dv);
  const res = sv('g'), Q = (l, w) => [x0 + 0.6 * l - 0.8 * w, y0 - 0.8 * l - 0.6 * w], pt = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1), rd = `M${pt(Q(0, 4))}L${pt(Q(5 * q, 4))}L${pt(Q(5 * q, 20))}L${pt(Q(0, 20))}Z`;
  res.append(sv('path', { d: rd, style: 'fill:#f1f4fc;opacity:.16' }), sv('path', { d: rd, style: 'fill:none;stroke:#f1f4fc;stroke-width:1.2' }));
  for (let k = 0; k <= 5; k++) { const a = Q(k * q, 4), b = Q(k * q, 20), c = Q(k * q, 31); res.append(sv('path', { d: `M${pt(a)}L${pt(b)}`, style: 'fill:none;stroke:#f1f4fc;stroke-width:1.8' })); if (o.nums || k < 5) res.append(tlab(c[0], c[1] + 5, String(k), 'lab-d')); }
  const five = tlab(Q(5 * q, 31)[0], Q(5 * q, 31)[1] + 5, '5', 'lab-d'); five.style.opacity = 0; five.style.transition = 'opacity .6s';
  res.append(five, arrow(s, x0, y0, x0 + 3 * q, y0 - 4 * q, COL.v2, 4), tlab(x0 + 3 * q + 12, y0 - 4 * q + 6, '<tspan class="it">v</tspan><tspan class="sub" dy="4">nachher</tspan>', 'lab-d', 'start'));
  s.append(res);
  const G = { an: !o.bau, show() { five.style.opacity = 1; } };
  if (o.bau) { dv.style.transform = `translate(${3 * q}px, 0px)`; res.style.opacity = 0; res.style.transition = 'opacity .5s .5s'; const b = knopf(host, 'Pfeil Δv anhängen', () => { G.an = true; dv.style.transform = ''; res.style.opacity = 1; b.disabled = true; }); }
  return G;
}

/* ---------- Zwei Wagen werden gleich angeschoben ---------- */
class Carts {
  constructor(host, o) {
    this.o = o; const W = 420, H = 52 + o.items.length * 80, svg = this.svg = stage(host, W, H, 'Wagen auf einer Schiene werden angeschoben');
    svg.append(sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12, fill: `url(#${svg.id0}bg)` }));
    this.lay = sv('g'); svg.append(this.lay); this.seen = {}; this.bau(); const u = o.items[o.items.length - 1];
    if (o.masse) regler(host, 'Masse unten', [1, 2, 3, 4], u.m, v => v + ' kg', v => { u.m = v; this.seen['m' + v] = 1; this.bau(); });
    if (o.dauer) regler(host, 'Schieben unten', [0.5, 1, 1.5], u.dt, v => de(v, 1) + ' s', v => { u.dt = v; this.seen['d' + v] = 1; this.bau(); });
  }
  fill() { this.all = 1; }
  bau() {
    const o = this.o, svg = this.lay; svg.id0 = this.svg.id0; svg.mk = this.svg.mk; svg.innerHTML = ''; svg.mk = {};
    o.items.forEach((it, i) => {
      const y = 78 + i * 80; it.y = y;
      svg.append(sv('path', { d: `M22 ${y + 14}H400`, class: 'rail' }));
      const g = sv('g'); svg.append(g); it.g = g;
      g.append(sv('rect', { x: -26, y: -14, width: 52, height: 22, rx: 5, class: 'cart', fill: PAL[it.c] }), sv('circle', { cx: -15, cy: 10, r: 5, class: 'wheel' }), sv('circle', { cx: 15, cy: 10, r: 5, class: 'wheel' }));
      for (let k = 0; k < it.m; k++) g.append(sv('rect', { x: -12, y: -26 - k * 11, width: 24, height: 10, rx: 2.5, class: 'wgt' }));
      g.append(tlab(0, -0.5, it.m + ' kg', 'cart-t'));
      it.F = arrow(svg, 0, 0, 0, 0, COL.F, 4); svg.append(it.F);
      it.vt = tlab(398, y - 26, '', 'cart-v', 'end'); svg.append(it.vt);
      svg.append(tlab(30, y - 30, it.name || '', 'r-name', 'start'));
    });
    this.t = 0; this.tick(0);
  }
  tick(dt) {
    const o = this.o, k = 26; this.t += dt; if (this.t > 7.2) this.t = 0;
    for (const it of o.items) {
      const a = o.F / it.m, dv = a * it.dt, t = this.t; let x, v;
      if (t < 0.6) { x = 0; v = 0; } else if (t < 0.6 + it.dt) { const s = t - 0.6; x = 0.5 * a * s * s; v = a * s; } else { const s = t - 0.6 - it.dt; x = 0.5 * a * it.dt * it.dt + dv * s; v = dv; }
      const X = Math.min(48 + x * k, 372);
      it.g.setAttribute('transform', `translate(${X.toFixed(1)} ${it.y})`);
      const push = t >= 0.6 && t < 0.6 + it.dt;
      it.F.setAttribute('d', `M${X - 70} ${it.y - 3}L${X - 30} ${it.y - 3}`); it.F.style.opacity = push ? 1 : 0;
      it.vt.textContent = t >= 0.6 + it.dt && o.showV ? `${fmtNum(dv)} m/s` : '';
    }
  }
  destroy() { this.svg.remove(); }
}