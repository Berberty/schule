'use strict';/*teil*/

/* ===== Lichtlabor: Simulationen auf der dunklen Werkbank ===== */
const RAD = Math.PI / 180;
const LASER = '#ff3b3b', LIGHT = '#ffd25e';
function stageO(host, w, h, label) {
  const svg = sv('svg', { viewBox: `0 0 ${w} ${h}`, class: 'stage', role: 'img', 'aria-label': label });
  host.append(svg); const id = 'op' + (++stageO.n); svg.id0 = id;
  svg.append(sv('defs', {},
    sv('filter', { id: id + 'bl', filterUnits: 'userSpaceOnUse', x: 0, y: 0, width: w, height: h }, sv('feGaussianBlur', { stdDeviation: 3.2 })),
    sv('radialGradient', { id: id + 'bg', cx: '35%', cy: '30%', r: '85%' }, sv('stop', { offset: 0, 'stop-color': '#221873' }), sv('stop', { offset: 1, 'stop-color': '#0c0640' })),
    sv('linearGradient', { id: id + 'gl', x1: 0, y1: 0, x2: 1, y2: 1 }, sv('stop', { offset: 0, 'stop-color': '#d8f4ff', 'stop-opacity': .75 }), sv('stop', { offset: 1, 'stop-color': '#6fc3ec', 'stop-opacity': .45 })),
    sv('radialGradient', { id: id + 'fl', cx: '50%', cy: '65%', r: '60%' }, sv('stop', { offset: 0, 'stop-color': '#fffbe6' }), sv('stop', { offset: .45, 'stop-color': '#ffd25e' }), sv('stop', { offset: 1, 'stop-color': '#ff7b1c' })),
    sv('radialGradient', { id: id + 'ha' }, sv('stop', { offset: 0, 'stop-color': '#ffe9a8', 'stop-opacity': .55 }), sv('stop', { offset: 1, 'stop-color': '#ffb52e', 'stop-opacity': 0 }))));
  svg.append(sv('rect', { x: 0, y: 0, width: w, height: h, rx: 12, fill: `url(#${id}bg)` }));
  return svg;
}
stageO.n = 0;
function tl(x, y, html, cls = 'o-lab', anchor = 'middle') { return sv('text', { x, y, class: cls, 'text-anchor': anchor, html }); }
const P2 = pts => 'M' + pts.map(p => (+p[0]).toFixed(1) + ' ' + (+p[1]).toFixed(1)).join('L');
/* Laserstrahl mit Leuchten */
function beam(g, svg, pts, o = {}) {
  const d = P2(pts), c = o.c || LASER, a = o.a == null ? 1 : o.a;
  if (a < 0.02) return;
  g.append(sv('path', { d, class: 'bm-g', stroke: c, 'stroke-opacity': (0.6 * a).toFixed(2), filter: `url(#${svg.id0}bl)` }),
    sv('path', { d, class: 'bm-m', stroke: c, 'stroke-opacity': Math.min(1, a * 1.1).toFixed(2) }),
    sv('path', { d, class: 'bm-c', 'stroke-opacity': a.toFixed(2) }));
}
/* Lichtstrahl im Modell, mit Pfeilspitzen */
function midArrow(g, a, b, c, s = 5.5) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  g.append(sv('path', { d: `M${(mx + ux * s).toFixed(1)} ${(my + uy * s).toFixed(1)}L${(mx - ux * s - uy * s * .75).toFixed(1)} ${(my - uy * s + ux * s * .75).toFixed(1)}L${(mx - ux * s + uy * s * .75).toFixed(1)} ${(my - uy * s - ux * s * .75).toFixed(1)}Z`, fill: c }));
}
function ray(g, pts, c, o = {}) {
  g.append(sv('path', { d: P2(pts), class: 'ray' + (o.dash ? ' dash' : ''), stroke: c, 'stroke-opacity': o.a == null ? 1 : o.a, 'stroke-width': o.w || 2.2 }));
  if (!o.dash && !o.noArrow) for (let i = 0; i < pts.length - 1; i++) if (Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) > 34) midArrow(g, pts[i], pts[i + 1], c);
}
function clear(g) { while (g.firstChild) g.firstChild.remove(); }

/* ---------- Bedienelemente auf der Werkbank ---------- */
function ctlBox(host) { const c = el('div', { class: 'sc-ctl' }); host.append(c); return c; }
function slider(host, o) {
  const val = el('output', { class: 'sl-v' }), inp = el('input', { type: 'range', min: o.min, max: o.max, step: o.step || 1, value: o.value, 'aria-label': o.aria || o.label.replace(/<[^>]+>/g, '') });
  const row = el('label', { class: 'sl' }, el('span', { class: 'sl-l', html: o.label }), inp, val);
  const show = () => { val.innerHTML = o.fmt ? o.fmt(+inp.value) : inp.value; };
  inp.addEventListener('input', () => { show(); o.on(+inp.value); });
  host.append(row); show();
  return { inp, set(v) { inp.value = v; show(); o.on(+v); }, get: () => +inp.value };
}
function pickRow(host, opts, on, sel = 0) {
  const row = el('div', { class: 'sc-pick', role: 'group' });
  const bs = opts.map((t, i) => { const b = el('button', { type: 'button', class: 'pk', 'aria-pressed': String(i === sel), html: t }); b.addEventListener('click', () => { bs.forEach((x, j) => x.setAttribute('aria-pressed', String(j === i))); on(i); }); row.append(b); return b; });
  host.append(row); return { set(i) { bs[i].click(); }, bs };
}

/* ---------- Kerze ---------- */
function candle(svg, x, yTip, h, o = {}) {
  const g = sv('g', { class: 'candle' + (o.ghost ? ' ghost' : ''), transform: o.flip ? `translate(${x} ${yTip}) scale(${o.s || 1} -${o.s || 1})` : `translate(${x} ${yTip}) scale(${o.s || 1})` });
  const bodyH = h - 14;
  g.append(sv('rect', { x: -7, y: 14, width: 14, height: bodyH, rx: 2.5, class: 'cd-body' }), sv('path', { d: 'M0 14V9', class: 'cd-wick' }));
  if (!o.ghost) g.append(sv('ellipse', { cx: 0, cy: 6, rx: 14, ry: 16, fill: `url(#${svg.id0}ha)` }));
  const fl = sv('path', { d: 'M0 0C4 4 6 8 4.5 11C3.5 13 -3.5 13 -4.5 11C-6 8 -4 4 0 0Z', class: 'cd-flame', fill: o.ghost ? 'none' : `url(#${svg.id0}fl)` });
  g.append(fl); g.fl = fl; return g;
}

/* ---------- Optische Scheibe: Spiegel, Brechung, Totalreflexion ---------- */
class Disk {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ mode: 'mirror', a: 30, amax: 80, n: 1.5 }, o);
    const W = 420, H = 336, svg = this.svg = stageO(host, W, H, o.mode === 'mirror' ? 'Optische Scheibe mit Spiegel und Laser' : 'Optische Scheibe mit Halbzylinder aus Glas und Laser');
    const C = this.C = [210, 168], R = this.R = 128;
    svg.append(sv('circle', { cx: C[0], cy: C[1] + 3, r: R + 5, fill: '#000', opacity: .35 }), sv('circle', { cx: C[0], cy: C[1], r: R + 4, class: 'dk-face' }));
    if (o.mode === 'mirror') svg.append(sv('path', { d: `M${C[0] - R - 4} ${C[1]}A${R + 4} ${R + 4} 0 0 0 ${C[0] + R + 4} ${C[1]}Z`, class: 'dk-back' }));
    for (let d = 0; d < 360; d++) {
      const L = d % 10 === 0 ? 12 : d % 5 === 0 ? 7 : 3.5, s = Math.sin(d * RAD), c = Math.cos(d * RAD);
      svg.append(sv('path', { d: `M${(C[0] + R * s).toFixed(2)} ${(C[1] - R * c).toFixed(2)}L${(C[0] + (R - L) * s).toFixed(2)} ${(C[1] - (R - L) * c).toFixed(2)}`, class: d % 10 === 0 ? 'dk-t1' : 'dk-t' }));
      if (d % 10 === 0) { const v = d % 180 <= 90 ? d % 180 : 180 - d % 180; svg.append(tl((C[0] + (R - 23) * s).toFixed(1), (C[1] - (R - 23) * c + 3.6).toFixed(1), String(v), 'dk-n')); }
    }
    if (o.mode !== 'mirror') svg.append(sv('path', { d: `M${C[0] - 92} ${C[1]}A92 92 0 0 0 ${C[0] + 92} ${C[1]}Z`, fill: `url(#${svg.id0}gl)`, class: 'dk-glass' }),
      tl(o.mode === 'tir' ? C[0] - 64 : C[0] - 52, o.mode === 'tir' ? C[1] + 24 : C[1] + 58, 'Glas', 'dk-m'), tl(C[0] - 80, C[1] - 9, 'Luft', 'dk-m'));
    svg.append(sv('path', { d: `M${C[0]} ${C[1] - R - 8}V${C[1] + R + 8}`, class: 'dk-lot' }), tl(C[0] + 12, C[1] - R - 8, 'Lot', 'o-lab', 'start'));
    if (o.mode === 'mirror') {
      svg.append(sv('rect', { x: C[0] - R, y: C[1], width: 2 * R, height: 6, class: 'dk-mir' }));
      for (let x = C[0] - R + 6; x < C[0] + R; x += 9) svg.append(sv('path', { d: `M${x} ${C[1] + 7}l-6 9`, class: 'dk-hatch' }));
      svg.append(tl(C[0] + 70, C[1] + 26, 'Spiegel', 'dk-m'));
    } else svg.append(sv('path', { d: `M${C[0] - R} ${C[1]}H${C[0] + R}`, class: 'dk-edge' }));
    this.gA = sv('g'); this.gB = sv('g'); this.gL = sv('g'); svg.append(this.gA, this.gB, this.gL);
    if (o.ctl) this.sl = slider(o.ctl, { label: 'Einfallswinkel <i>α</i>', min: o.amin || 0, max: o.amax, value: o.a, fmt: v => v + '°', on: v => this.set(v) });
    this.t = 0; this.set(o.a);
  }
  P(phi, r) { return [this.C[0] + r * Math.sin(phi * RAD), this.C[1] - r * Math.cos(phi * RAD)]; }
  arc(p1, p2, r, lab, cls) {
    const a = this.P(p1, r), b = this.P(p2, r), m = this.P((p1 + p2) / 2, r + 13);
    this.gA.append(sv('path', { d: `M${a[0].toFixed(1)} ${a[1].toFixed(1)}A${r} ${r} 0 0 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`, class: 'dk-arc ' + cls }));
    if (lab && Math.abs(p2 - p1) > 4) this.gA.append(tl(m[0].toFixed(1), (m[1] + 5).toFixed(1), lab, 'dk-al ' + cls));
  }
  set(a) {
    this.a = a; const o = this.o, n = o.n, C = this.C, R = this.R;
    clear(this.gA); clear(this.gB); clear(this.gL);
    let inPhi; const outs = []; this.b = null; this.total = false;
    if (o.mode === 'mirror') { inPhi = 360 - a; outs.push({ phi: a, I: 1, beta: true }); this.b = a; }
    else if (o.mode === 'refr') { const b = Math.asin(Math.sin(a * RAD) / n) / RAD; inPhi = 360 - a; outs.push({ phi: 180 - b, I: 0.92, beta: true }, { phi: a, I: a < 1 ? 0 : 0.2 }); this.b = b; }
    else {
      const s = n * Math.sin(a * RAD), crit = Math.asin(1 / n) / RAD; inPhi = 180 + a;
      const Rf = a >= crit ? 1 : 0.07 + 0.93 * Math.pow(a / crit, 10);
      outs.push({ phi: 180 - a, I: a < 1 ? 0 : Rf, refl: true });
      if (s < 1) { const b = Math.asin(s) / RAD; outs.push({ phi: b, I: Math.max(0.12, 1 - Rf), beta: true }); this.b = b; } else this.total = true;
    }
    const Lp = this.P(inPhi, 140);
    beam(this.gB, this.svg, [Lp, C], { a: 1 });
    for (const q of outs) { beam(this.gB, this.svg, [C, this.P(q.phi, R - 1)], { a: q.I }); if (q.I > 0.15) this.gB.append(sv('circle', { cx: this.P(q.phi, R - 5)[0].toFixed(1), cy: this.P(q.phi, R - 5)[1].toFixed(1), r: 3.4, class: 'dk-dot' })); }
    this.gB.append(sv('circle', { cx: C[0], cy: C[1], r: 3.2, class: 'dk-dot' }));
    const th = Math.atan2(C[1] - Lp[1], C[0] - Lp[0]) / RAD;
    this.gL.append(sv('g', { transform: `translate(${Lp[0].toFixed(1)} ${Lp[1].toFixed(1)}) rotate(${th.toFixed(1)})` },
      sv('rect', { x: -26, y: -7.5, width: 26, height: 15, rx: 4, class: 'lz-b' }), sv('rect', { x: -3, y: -4, width: 4, height: 8, rx: 1, class: 'lz-t' })));
    if (a > 0) o.mode === 'tir' ? this.arc(180, 180 + a, 38, '<tspan class="it">α</tspan>', 'ca') : this.arc(360 - a, 360, 38, '<tspan class="it">α</tspan>', 'ca');
    const bo = outs.find(q => q.beta);
    if (bo && this.b > 0.5) { if (o.mode === 'refr') this.arc(180 - this.b, 180, 46, '<tspan class="it">β</tspan>', 'cb'); else this.arc(0, this.b, 46, '<tspan class="it">β</tspan>', 'cb'); }
    if (this.onSet) this.onSet(a);
  }
  tick(dt) { if (!this.o.sweep) return; this.t += dt; const a = Math.round(40 + 32 * Math.sin(this.t * 0.6)); if (a !== this.a) this.set(a); }
  destroy() { this.svg.remove(); }
}

/* ---------- Ebener Spiegel: Kerze, Bild und Auge ---------- */
class MirrorImg {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ g: 6, eye: 110, img: true, rays: true }, o);
    const W = 420, H = 270, svg = this.svg = stageO(host, W, H, 'Kerze vor einem ebenen Spiegel, Spiegelbild und Auge');
    this.mx = 240; this.k = 13; this.base = 214; const mx = this.mx;
    svg.append(sv('rect', { x: 10, y: this.base, width: W - 20, height: 46, rx: 4, class: 'tbl' }));
    for (let c = 0; c <= 12; c++) for (const s of [-1, 1]) { const x = mx + s * c * this.k; if (x < 14 || x > W - 14) continue; svg.append(sv('path', { d: `M${x} ${this.base}v${c % 2 ? 4 : 8}`, class: 'ob-tk' })); if (c % 2 === 0 && c) svg.append(tl(x, this.base + 21, String(c), 'ob-n')); }
    svg.append(tl(mx, this.base + 21, '0', 'ob-n'), tl(16, this.base + 38, 'Abstand vom Spiegel in cm', 'ob-n', 'start'));
    svg.append(sv('rect', { x: mx, y: 28, width: 12, height: this.base - 28, class: 'mi-glass' }), sv('path', { d: `M${mx} 28V${this.base}`, class: 'mi-face' }));
    for (let y = 34; y < this.base; y += 10) svg.append(sv('path', { d: `M${mx + 13} ${y}l8 -6`, class: 'dk-hatch' }));
    svg.append(tl(mx + 30, 22, 'Spiegel', 'o-lab', 'start'));
    this.gImg = sv('g'); this.gC = sv('g'); this.gR = sv('g'); this.gE = sv('g'); svg.append(this.gImg, this.gR, this.gC, this.gE);
    if (o.ctl) { if (o.papier) pickRow(o.ctl, ['ohne Papier', 'Papier hinter den Spiegel'], i => this.set({ blatt: i })); else if (!o.nurAuge) this.sg = slider(o.ctl, { label: 'Kerze', min: 3, max: 12, value: o.g, fmt: v => v + ' cm', on: v => this.set({ g: v }) }); if (o.eyeCtl) this.se = slider(o.ctl, { label: 'Auge', min: 60, max: 180, value: o.eye, fmt: v => (v < 100 ? 'oben' : v > 140 ? 'unten' : 'Mitte'), on: v => this.set({ eye: v }) }); }
    this.t = 0; this.set({});
  }
  set(ch) {
    Object.assign(this.o, ch); const o = this.o, mx = this.mx, xc = mx - o.g * this.k, xi = mx + o.g * this.k, tip = this.base - 68;
    clear(this.gC); clear(this.gImg); clear(this.gR); clear(this.gE);
    this.cd = candle(this.svg, xc, tip, 68); this.gC.append(this.cd);
    if (o.img) this.gImg.append(candle(this.svg, xi, tip, 68, { ghost: true }));
    if (o.blatt) this.gImg.append(sv('rect', { x: xi - 3, y: this.base - 100, width: 6, height: 100, rx: 1.5, style: 'fill:#5d6680;stroke:#aab4d0;stroke-width:1' }), tl(xi + 10, this.base - 104, 'Papier: bleibt dunkel', 'o-lab'));
    const ex = 34, ey = o.eye;
    this.gE.append(sv('g', { transform: `translate(${ex} ${ey})` }, sv('path', { d: 'M-16 0Q0 -13 16 0Q0 13 -16 0Z', class: 'eye-w' }), sv('circle', { cx: 6, cy: 0, r: 6, class: 'eye-i' }), sv('circle', { cx: 7.5, cy: 0, r: 2.6, class: 'eye-p' })));
    if (o.rays) {
      const F = [xc, tip + 5], Fi = [xi, tip + 5];
      for (const dy of [-6, 6]) {
        const E = [ex + 14, ey + dy], t = (mx - Fi[0]) / (E[0] - Fi[0]), M = [mx, Fi[1] + t * (E[1] - Fi[1])];
        ray(this.gR, [F, M, E], LIGHT, { w: 2 });
        if (o.img) ray(this.gR, [M, Fi], LIGHT, { dash: true, a: .7, w: 1.6 });
      }
    }
    if (this.onSet) this.onSet(o);
  }
  tick(dt) { this.t += dt; if (this.cd) this.cd.fl.setAttribute('transform', `scale(${(1 + 0.06 * Math.sin(this.t * 13)).toFixed(3)} ${(1 + 0.08 * Math.sin(this.t * 9)).toFixed(3)})`); }
  destroy() { this.svg.remove(); }
}

/* ---------- Licht und Sehen ---------- */
class SeeScene {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ on: true }, o);
    const W = 420, H = 250, svg = this.svg = stageO(host, W, H, 'Eine Lampe beleuchtet ein Buch, Licht vom Buch gelangt ins Auge');
    this.dark = sv('rect', { x: 0, y: 0, width: W, height: H, rx: 12, fill: '#03060f', class: 'dark' });
    this.gR = sv('g'); svg.append(this.gR);
    const L = [74, 62], B = [214, 196], E = [376, 118];
    this.L = L; this.B = B; this.E = E;
    this.lamp = sv('g', { transform: `translate(${L[0]} ${L[1]})` }, sv('circle', { r: 46, fill: `url(#${svg.id0}ha)`, class: 'lp-h' }), sv('path', { d: 'M0 -28V-14', class: 'lp-c' }), sv('path', { d: 'M-26 -14H26L16 2H-16Z', class: 'lp-s' }), sv('circle', { cx: 0, cy: 8, r: 9, class: 'lp-b' }));
    const book = sv('g', { transform: `translate(${B[0]} ${B[1]})` }, sv('path', { d: 'M-46 0L0 8L46 0V-14L0 -6L-46 -14Z', class: 'bk-p' }), sv('path', { d: 'M-46 -14L0 -6L46 -14L46 -18L0 -10L-46 -18Z', class: 'bk-c' }), sv('path', { d: 'M0 -6V8', class: 'bk-s' }));
    const eye = sv('g', { transform: `translate(${E[0]} ${E[1]}) scale(-1.4 1.4)` }, sv('path', { d: 'M-16 0Q0 -13 16 0Q0 13 -16 0Z', class: 'eye-w' }), sv('circle', { cx: 6, cy: 0, r: 6, class: 'eye-i' }), sv('circle', { cx: 7.5, cy: 0, r: 2.6, class: 'eye-p' }));
    svg.append(book, eye, this.dark, this.lamp, tl(L[0], L[1] + 46, 'Lampe', 'o-lab'), tl(B[0], B[1] + 30, 'Buch', 'o-lab'), tl(E[0], E[1] + 34, 'Auge', 'o-lab'));
    const hits = [[-30, -12], [0, -6], [28, -12]].map(d => [B[0] + d[0], B[1] + d[1]]);
    this.rays = [];
    hits.forEach(h => this.rays.push({ a: [L[0] + 8, L[1] + 14], b: h, c: LIGHT }));
    const s = [B[0], B[1] - 8];
    this.rays.push({ a: s, b: [E[0] - 18, E[1] + 2], c: '#fff2c4', main: true });
    [[120, 120], [250, 70], [330, 150]].forEach(p => this.rays.push({ a: s, b: p, c: '#fff2c4', faint: true }));
    this.t = 0; this.set(o.on);
    if (o.ctl) pickRow(o.ctl, ['Lampe an', 'Lampe aus'], i => this.set(i === 0), o.on ? 0 : 1);
  }
  set(on) {
    this.on = on; clear(this.gR); this.dark.style.opacity = on ? 0 : 0.78; this.lamp.classList.toggle('off', !on);
    if (!on) return;
    this.paths = this.rays.map(r => { const p = sv('path', { d: P2([r.a, r.b]), class: 'see-r' + (r.faint ? ' faint' : '') + (r.main ? ' main' : ''), stroke: r.c }); this.gR.append(p); if (!r.faint) midArrow(this.gR, r.a, r.b, r.c, 6); return p; });
  }
  tick(dt) { this.t += dt; if (this.paths) this.paths.forEach(p => p.style.strokeDashoffset = (-this.t * 40).toFixed(1)); }
  destroy() { this.svg.remove(); }
}

/* ---------- Laser im Nebel und drei Lochblenden ---------- */
class FogLaser {
  constructor(host, o = {}) {
    const W = 420, H = 210, svg = this.svg = stageO(host, W, H, 'Laserstrahl im Nebel durch drei Lochblenden');
    this.gF = sv('g'); svg.append(this.gF);
    this.fog = Array.from({ length: 70 }, () => { const c = sv('circle', { r: 1 + Math.random() * 2.2, class: 'fog' }); this.gF.append(c); return { c, x: Math.random() * W, y: 20 + Math.random() * (H - 40), v: 4 + Math.random() * 8 }; });
    this.gB = sv('g'); this.gK = sv('g'); svg.append(this.gB, this.gK);
    svg.append(sv('g', { transform: 'translate(40 105)' }, sv('rect', { x: -30, y: -9, width: 30, height: 18, rx: 4, class: 'lz-b' }), sv('rect', { x: -3, y: -4.5, width: 4, height: 9, rx: 1, class: 'lz-t' })));
    svg.append(sv('rect', { x: 398, y: 30, width: 10, height: 150, rx: 2, class: 'wall' }));
    this.off = 0; this.set(0);
    if (o.ctl) pickRow(o.ctl, ['in einer Linie', 'mittlere Karte verschoben'], i => this.set(i));
  }
  set(k) {
    this.k = k; clear(this.gB); clear(this.gK);
    const cards = [[140, 0], [230, k ? 26 : 0], [320, 0]];
    let end = 398;
    if (k) end = 230;
    beam(this.gB, this.svg, [[40, 105], [end, 105]], { a: 1 });
    if (!k) this.gB.append(sv('circle', { cx: 398, cy: 105, r: 5, class: 'dk-dot' }));
    cards.forEach(([x, dy]) => { this.gK.append(sv('path', { d: `M${x} 40V${99 + dy}M${x} ${111 + dy}V170`, class: 'card' })); });
  }
  tick(dt) { for (const f of this.fog) { f.x = (f.x + f.v * dt) % 420; f.c.setAttribute('cx', f.x.toFixed(1)); f.c.setAttribute('cy', f.y.toFixed(1)); } }
  destroy() { this.svg.remove(); }
}

/* ---------- Münze im Becher: mit Wasser wird sie sichtbar ---------- */
class CoinCup {
  constructor(host, o = {}) {
    const W = 420, H = 250, svg = this.svg = stageO(host, W, H, 'Becher mit Münze, das Auge sieht die Münze erst mit Wasser');
    this.n = 1.33; this.E = [110, 30]; this.coin = [315, 205]; this.cup = { l: 215, r: 345, top: 100, bot: 212 }; this.wl = 106;
    const c = this.cup;
    this.gW = sv('g'); this.gR = sv('g'); svg.append(this.gW);
    svg.append(sv('path', { d: `M${c.l} ${c.top}V${c.bot}H${c.r}V${c.top}`, class: 'cup' }), sv('ellipse', { cx: this.coin[0], cy: this.coin[1], rx: 13, ry: 4, class: 'coin' }), this.gR);
    svg.append(sv('g', { transform: `translate(${this.E[0]} ${this.E[1]}) rotate(38)` }, sv('path', { d: 'M-16 0Q0 -13 16 0Q0 13 -16 0Z', class: 'eye-w' }), sv('circle', { cx: 6, cy: 0, r: 6, class: 'eye-i' }), sv('circle', { cx: 7.5, cy: 0, r: 2.6, class: 'eye-p' })));
    this.msg = tl(210, 238, '', 'o-lab'); svg.append(this.msg);
    this.set(0);
    if (o.ctl) pickRow(o.ctl, ['leer', 'mit Wasser'], i => this.set(i));
  }
  solve() {
    const [ex, ey] = this.E, [cx, cy] = this.coin, y = this.wl, n = this.n;
    const f = xs => { const sa = (xs - ex) / Math.hypot(xs - ex, y - ey), sw = (cx - xs) / Math.hypot(cx - xs, cy - y); return sa - n * sw; };
    let a = this.cup.l + 1, b = cx - 1; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; }
    return (a + b) / 2;
  }
  set(k) {
    this.k = k; clear(this.gW); clear(this.gR); const c = this.cup, [ex, ey] = this.E;
    if (!k) {
      ray(this.gR, [this.coin, [c.l, ey + (this.coin[1] - ey) * (c.l - ex) / (this.coin[0] - ex)]], LIGHT, { noArrow: true, a: .9 });
      this.gR.append(sv('path', { d: P2([[c.l, ey + (this.coin[1] - ey) * (c.l - ex) / (this.coin[0] - ex)], [ex + 12, ey + 9]]), class: 'ray dash', stroke: '#9aa6c4', 'stroke-opacity': .6 }));
      this.msg.textContent = 'Leer: Der Becherrand verdeckt die Münze.';
    } else {
      this.gW.append(sv('rect', { x: c.l, y: this.wl, width: c.r - c.l, height: c.bot - this.wl, class: 'water' }), sv('path', { d: `M${c.l} ${this.wl}H${c.r}`, class: 'water-s' }));
      const xs = this.solve(), S = [xs, this.wl];
      ray(this.gR, [this.coin, S, [ex + 10, ey + 8]], LIGHT, { w: 2.4 });
      const L = Math.hypot(S[0] - ex, S[1] - ey), ux = (S[0] - ex) / L, uy = (S[1] - ey) / L, A = [S[0] + ux * 70, S[1] + uy * 70];
      ray(this.gR, [S, A], LIGHT, { dash: true, a: .75 });
      this.gR.append(sv('ellipse', { cx: A[0].toFixed(1), cy: A[1].toFixed(1), rx: 13, ry: 4, class: 'coin ghost' }), sv('path', { d: `M${xs} ${this.wl - 34}V${this.wl + 40}`, class: 'dk-lot' }));
      this.msg.textContent = 'Mit Wasser: Die Münze ist zu sehen.';
    }
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Lichtleiter ---------- */
class Fiber {
  constructor(host, o = {}) {
    this.W = stageO(host, 420, 220, 'Licht wird in einem gebogenen Lichtleiter durch Totalreflexion weitergeleitet'); this.t = 0; this.bau(1);
    if (o.biegen) slider(o.ctl, { label: 'Biegung', min: 0, max: 4, value: 4, fmt: v => ['gerade', 'schwach', 'mittel', 'deutlich', 'stark'][v], on: v => this.bau(v / 4) });
  }
  bau(k) {
    if (this.svg) this.svg.remove(); const svg = this.svg = sv('g'); svg.id0 = this.W.id0; this.W.append(svg);
    const y = v => (110 + (v - 110) * k).toFixed(1), ye = +y(120), ya = +y(150), d = `M40 ${ya}C120 ${ya} 140 ${y(60)} 220 ${y(70)}S330 ${y(170)} 395 ${ye}`;
    svg.append(sv('path', { d, class: 'lf-o' }), sv('path', { d, class: 'lf-i' }));
    const g = sv('path', { d, fill: 'none' }); svg.append(g); const sm = samplePath(g); g.remove();
    const pts = []; const N = 15, w = 7;
    for (let i = 0; i <= N; i++) {
      const s = sm.L * i / N, [x, y] = at(sm, s), [x2, y2] = at(sm, Math.min(sm.L, s + 1)), L = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / L, ny = (x2 - x) / L, side = i === 0 || i === N ? 0 : (i % 2 ? 1 : -1);
      pts.push([x + nx * w * side, y + ny * w * side]);
    }
    this.gB = sv('g'); svg.append(this.gB);
    beam(this.gB, svg, pts, { a: .9 });
    this.pulse = sv('path', { d: P2(pts), class: 'lf-p', filter: `url(#${svg.id0}bl)` }); svg.append(this.pulse);
    this.pL = 0; for (let i = 1; i < pts.length; i++) this.pL += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    this.pulse.style.strokeDasharray = `26 ${this.pL}`;
    svg.append(sv('g', { transform: `translate(40 ${ya})` }, sv('rect', { x: -30, y: -9, width: 30, height: 18, rx: 4, class: 'lz-b' }), sv('rect', { x: -3, y: -4.5, width: 4, height: 9, rx: 1, class: 'lz-t' })),
      sv('circle', { cx: 397, cy: ye, r: 16, fill: `url(#${svg.id0}ha)` }), tl(210, 200, 'Lichtleiter aus Glas', 'o-lab'));
    this.tick(0);
  }
  tick(dt) { this.t += dt; this.pulse.style.strokeDashoffset = (-(this.t * 140) % (this.pL + 26)).toFixed(1); }
  destroy() { this.W.remove(); }
}

/* ---------- Sammel- und Zerstreuungslinse im Sonnenlicht ---------- */
function lensShape(x, y, h, t) { return `M${x} ${y - h}Q${x + t} ${y} ${x} ${y + h}Q${x - t} ${y} ${x} ${y - h}Z`; }
function concaveShape(x, y, h, t) { return `M${x - t} ${y - h}H${x + t}Q${x + 2} ${y} ${x + t} ${y + h}H${x - t}Q${x - 2} ${y} ${x - t} ${y - h}Z`; }
class Focus {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ lens: 0, paper: false }, o);
    const W = 420, H = 250, svg = this.svg = stageO(host, W, H, 'Paralleles Licht trifft auf eine Linse');
    this.ax = 118; this.xl = 150; this.k = 7;
    svg.append(sv('path', { d: `M14 ${this.ax}H406`, class: 'ob-ax' }), sv('rect', { x: this.xl - 2, y: 210, width: 264, height: 12, rx: 3, class: 'ob-rail' }));
    for (let c = 0; c <= 36; c++) { const x = this.xl + c * this.k; svg.append(sv('path', { d: `M${x} 210v${c % 10 === 0 ? 9 : c % 5 === 0 ? 6 : 3}`, class: 'ob-tk' })); if (c % 5 === 0) svg.append(tl(x, 236, String(c), 'ob-n')); }
    svg.append(tl(this.xl - 8, 236, 'cm', 'ob-n', 'end'));
    svg.append(sv('g', { transform: 'translate(36 40)' }, sv('circle', { r: 20, class: 'sun' }), ...Array.from({ length: 8 }, (_, i) => sv('path', { d: `M${(26 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(26 * Math.sin(i * Math.PI / 4)).toFixed(1)}L${(34 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(34 * Math.sin(i * Math.PI / 4)).toFixed(1)}`, class: 'sun-r' }))));
    svg.append(sv('defs', {}, sv('clipPath', { id: svg.id0 + 'c' }, sv('rect', { x: 0, y: 0, width: W, height: 205 })))); this.gR = sv('g', { 'clip-path': `url(#${svg.id0}c)` }); this.gL = sv('g'); this.gP = sv('g'); svg.append(this.gR, this.gL, this.gP);
    if (o.ctl && o.schirm) slider(o.ctl, { label: 'Papier', min: 2, max: 20, value: o.schirm, fmt: v => v + ' cm', on: v => { o.schirm = v; this.set(o.lens); } });
    else if (o.ctl && o.woelb) slider(o.ctl, { label: 'Wölbung', min: 0, max: o.lensDefs.length - 1, value: o.lens, fmt: v => o.lensDefs[v].w, on: v => this.set(v) });
    else if (o.ctl) this.pk = pickRow(o.ctl, o.choices || ['Linse A', 'Linse B'], i => this.set(i), o.lens);
    this.t = 0; this.set(o.lens);
  }
  lenses() { return this.o.lensDefs || [{ f: 10, t: 14, name: 'A' }, { f: 5, t: 30, name: 'B' }, { f: -10, t: 0, name: 'C' }]; }
  set(i) {
    const L = this.lenses()[i], o = this.o; this.cur = L; clear(this.gR); clear(this.gL); clear(this.gP);
    const ax = this.ax, xl = this.xl, F = xl + L.f * this.k;
    this.gL.append(sv('path', { d: L.f > 0 ? lensShape(xl, ax, 78, L.t) : concaveShape(xl, ax, 78, 9), class: 'lens', fill: `url(#${this.svg.id0}gl)` }), tl(xl, ax - 88, ('Linse ' + L.name).trim(), 'o-lab'));
    if (o.schirm) { const xp = xl + o.schirm * this.k, hp = Math.max(2.5, 60 * Math.abs(1 - o.schirm / L.f)); this.gP.append(sv('rect', { x: xp - 3, y: ax - 80, width: 6, height: 160, rx: 1.5, class: 'paper' }), sv('rect', { x: xp - 3.5, y: ax - hp, width: 7, height: 2 * hp, rx: 2, style: `fill:#ffb52e;stroke:#fff2c4;stroke-width:${hp < 4 ? 2 : .6}` }), sv('path', { d: `M${xp} ${ax + 80}V210`, class: 'ob-ax' })); }
    for (const h of [-60, -40, -20, 0, 20, 40, 60]) {
      const y0 = ax + h, Pin = [20, y0], Pl = [xl, y0];
      if (L.f > 0) { /* am Papier enden die Strahlen; steht es vor F, ist der Weg bis F nur angedeutet */ const Y = x => ax + h * (1 - (x - xl) / (L.f * this.k)), xe = o.schirm ? xl + o.schirm * this.k : o.paper ? F : 406; ray(this.gR, [Pin, Pl, [xe, Y(xe)]], LIGHT, { w: 1.8 }); if (xe < F) ray(this.gR, [[xe, Y(xe)], [F, ax]], LIGHT, { dash: true, a: .45, w: 1.2 }); }
      else { const sl = h / (-L.f * this.k), xe = 406, ye = y0 + sl * (xe - xl); ray(this.gR, [Pin, Pl, [xe, ye]], LIGHT, { w: 1.8 }); if (h) ray(this.gR, [Pl, [F, ax]], LIGHT, { dash: true, a: .6, w: 1.4 }); }
    }
    this.gP.append(sv('circle', { cx: F, cy: ax, r: 4.5, class: 'fpt' }), tl(F, ax + (L.f > 0 ? 24 : 33), L.f > 0 ? 'F' : 'F (scheinbar)', 'o-lab'));
    if (o.paper && L.f > 0) {
      this.gP.append(sv('rect', { x: F - 3, y: ax - 50, width: 6, height: 100, rx: 1.5, class: 'paper' }), sv('circle', { cx: F, cy: ax, r: 9, fill: `url(#${this.svg.id0}ha)` }));
      this.smoke = [0, 1, 2].map(k => { const p = sv('path', { class: 'smoke' }); this.gP.append(p); return { p, k }; });
    } else this.smoke = null;
    if (this.onSet) this.onSet(i);
  }
  tick(dt) { this.t += dt; if (this.smoke) { const F = this.xl + this.cur.f * this.k; this.smoke.forEach(s => { const ph = (this.t * 0.7 + s.k / 3) % 1, y = this.ax - 8 - ph * 70, x = F + 6 + Math.sin(ph * 9 + s.k) * 6; s.p.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)}q6 -8 0 -16`); s.p.style.opacity = (1 - ph).toFixed(2); }); } }
  destroy() { this.svg.remove(); }
}

/* ---------- Optische Bank: Kerze, Sammellinse, Schirm ---------- */
class LensBench {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ f: 10, g: 30, s: 25, rays: false, screen: true }, o);
    const W = 420, H = 280, svg = this.svg = stageO(host, W, H, 'Optische Bank mit Kerze, Sammellinse und Schirm');
    this.k = 3.7; this.x0 = 24; this.ax = 150; this.XL = this.X(40); const ax = this.ax, XL = this.XL;
    svg.append(sv('rect', { x: 14, y: 240, width: 392, height: 13, rx: 3, class: 'ob-rail' }));
    for (let cm = 0; cm <= 100; cm++) { const x = this.X(cm), L = cm % 10 === 0 ? 9 : cm % 5 === 0 ? 6 : 3; svg.append(sv('path', { d: `M${x.toFixed(1)} 240v${L}`, class: 'ob-tk' })); if (cm % 10 === 0) svg.append(tl(x.toFixed(1), 268, cm === 100 ? '100 cm' : String(cm), 'ob-n')); }
    svg.append(sv('path', { d: `M14 ${ax}H406`, class: 'ob-ax' }));
    svg.append(sv('path', { d: `M${XL} ${ax + 64}V240`, class: 'post' }), sv('path', { d: lensShape(XL, ax, 64, 13), class: 'lens', fill: `url(#${svg.id0}gl)` }));
    for (const s of [-1, 1]) { const x = this.X(40 + s * o.f); svg.append(sv('circle', { cx: x, cy: ax, r: 3.6, class: 'fpt' }), tl(x, ax + 18, s < 0 ? 'F' : 'F′', 'o-lab')); }
    svg.append(sv('clipPath', { id: svg.id0 + 'ob' }, sv('rect', { x: 0, y: 0, width: W, height: 238 })));
    this.gR = sv('g', { 'clip-path': `url(#${svg.id0}ob)` }); this.gI = sv('g', { 'clip-path': `url(#${svg.id0}ob)` }); this.gC = sv('g'); this.gS = sv('g'); this.gE = sv('g'); svg.append(this.gI, this.gR, this.gC, this.gS, this.gE);
    // Blick auf den Schirm
    const ins = this.ins = sv('g', { transform: 'translate(10 10)' }); svg.append(ins);
    ins.append(sv('rect', { width: 118, height: 82, rx: 8, class: 'ins-b' }), sv('clipPath', { id: svg.id0 + 'ic' }, sv('rect', { x: 4, y: 4, width: 110, height: 66, rx: 5 })), tl(59, 78, 'Bild auf dem Schirm', 'ins-t'));
    this.insG = sv('g', { 'clip-path': `url(#${svg.id0}ic)` }); ins.append(this.insG);
    svg.append(sv('defs', {}, sv('filter', { id: svg.id0 + 'ib', x: '-60%', y: '-60%', width: '220%', height: '220%' }, this.blurF = sv('feGaussianBlur', { stdDeviation: 0 }))));
    if (o.ctl) {
      if (o.ctlG !== false) this.sg = slider(o.ctl, { label: 'Kerze', min: o.gmin || 5, max: 35, value: o.g, fmt: v => `<i>g</i> = ${v} cm`, on: v => this.set({ g: v }) });
      if (o.screen && o.ctlS !== false) this.ss = slider(o.ctl, { label: 'Schirm', min: 5, max: 60, value: o.s, fmt: v => `${v} cm`, on: v => this.set({ s: v }) });
      if (o.rayCtl) pickRow(o.ctl, ['ohne Strahlen', 'Hauptstrahlen zeigen'], i => this.set({ rays: i === 1 }), o.rays ? 1 : 0);
    }
    this.t = 0; this.set({});
  }
  X(cm) { return this.x0 + cm * this.k; }
  b() { const { g, f } = this.o; return g === f ? Infinity : g * f / (g - f); }
  set(ch) {
    Object.assign(this.o, ch); const o = this.o, ax = this.ax, XL = this.XL, k = this.k, G = 36;
    clear(this.gR); clear(this.gI); clear(this.gC); clear(this.gS); clear(this.gE); clear(this.insG);
    const Xc = this.X(40 - o.g), b = this.b(), real = o.g > o.f, m = Math.abs(b) / o.g;
    this.cd = candle(this.svg, Xc, ax - G, G + 28); this.gC.append(this.cd, sv('path', { d: `M${Xc} ${ax - G + 64}V240`, class: 'post' }));
    const sharp = real && o.screen && Math.abs(o.s - b) <= 0.6;
    if (o.screen) { const Xs = this.X(40 + o.s); this.gS.append(sv('path', { d: `M${Xs} ${ax + 70}V240`, class: 'post' }), sv('rect', { x: Xs - 3, y: ax - 70, width: 6, height: 140, rx: 2, class: 'scr' + (sharp ? ' lit' : '') })); }
    if (real && isFinite(b) && (o.rays || sharp || o.showImg)) { const Xi = this.X(40 + b); if (Xi < 410) this.gI.append(candle(this.svg, Xi, ax + G * m, G + 28, { flip: true, ghost: !sharp, s: m })); }
    if (!real && o.g < o.f) { const Xi = this.X(40 + b); if (o.rays || o.showImg) this.gI.append(candle(this.svg, Xi, ax - G * m, G + 28, { ghost: true, s: m })); const eC = o.screen && o.s < 35 ? o.s / 2 : 26; /* Auge nur zwischen Linse und Schirm */ if (!o.screen || o.s > 20) this.gE.append(sv('g', { transform: `translate(${this.X(40 + eC)} ${ax - 14}) scale(-1.3 1.3)` }, sv('path', { d: 'M-16 0Q0 -13 16 0Q0 13 -16 0Z', class: 'eye-w' }), sv('circle', { cx: 6, cy: 0, r: 6, class: 'eye-i' }), sv('circle', { cx: 7.5, cy: 0, r: 2.6, class: 'eye-p' }))); }
    if (o.rays) {
      const P = [Xc, ax - G], Ff = this.X(40 + o.f), Fb = this.X(40 - o.f), xe = o.screen ? this.X(40 + o.s) : real && isFinite(b) ? Math.min(406, this.X(40 + b) + 40) : 406;
      const lineAt = (A, B, x) => [x, A[1] + (B[1] - A[1]) * (x - A[0]) / (B[0] - A[0])];
      const r1 = [P, [XL, ax - G]], r1e = lineAt([XL, ax - G], [Ff, ax], xe);
      ray(this.gR, [...r1, r1e], '#ffd25e');
      ray(this.gR, [P, lineAt(P, [XL, ax], xe)], '#5cd2ff');
      if (Math.abs(Fb - Xc) > 3) { const h3 = lineAt(P, [Fb, ax], XL); if (Math.abs(h3[1] - ax) <= 64) ray(this.gR, [P, h3, [xe, h3[1]]], '#ff8a7a'); }
      if (!real) { const Xi = this.X(40 + b), Ti = [Xi, ax - G * m]; ray(this.gR, [[XL, ax - G], Ti], '#ffd25e', { dash: true, a: .7 }); ray(this.gR, [[XL, ax], Ti], '#5cd2ff', { dash: true, a: .7 }); }
    }
    // Schirmbild
    if (o.screen) {
      if (real && isFinite(b)) {
        const dz = Math.abs(o.s - b), blur = Math.min(14, 30 * dz / Math.max(b, 5)), sc = Math.min(2.2, m) * 0.46;
        this.blurF.setAttribute('stdDeviation', blur.toFixed(2));
        const im = sv('g', { filter: `url(#${this.svg.id0}ib)`, opacity: Math.max(0.35, Math.min(1, 1.3 / Math.max(m, .5) - dz * 0.02)).toFixed(2) });
        im.append(sv('rect', { x: 4, y: 4, width: 110, height: 66, fill: '#ffe6a6', opacity: Math.min(0.5, dz * 0.05).toFixed(2) }));
        const c = candle(this.svg, 59, 37 + 32 * sc, 64, { flip: true, s: sc }); im.append(c);
        this.insG.append(im);
      } else { this.blurF.setAttribute('stdDeviation', 10); this.insG.append(sv('rect', { x: 4, y: 4, width: 110, height: 66, fill: '#ffe6a6', opacity: .18 }), tl(59, 42, 'kein Bild', 'ins-t big')); }
      const xs = this.X(40 + o.s), rechts = !real && xs < 288;
      this.ins.setAttribute('transform', rechts ? 'translate(292 10)' : 'translate(10 10)');
      this.ins.style.display = '';
    } else this.ins.style.display = 'none';
    this.sharp = sharp;
    if (this.onSet) this.onSet(o);
  }
  tick(dt) { this.t += dt; if (this.cd) this.cd.fl.setAttribute('transform', `scale(${(1 + 0.06 * Math.sin(this.t * 13)).toFixed(3)} ${(1 + 0.08 * Math.sin(this.t * 9)).toFixed(3)})`); }
  destroy() { this.svg.remove(); }
}

/* ---------- Das Auge mit Brille ---------- */
/* Entfernung, Divergenz des Lichts, Dicke der Augenlinse (anschaulich, übertrieben gezeichnet) */
const FERN = [['25 cm', .2, 19], ['50 cm', .42, 15.5], ['1 m', .62, 13], ['2 m', .78, 11.5], ['5 m', .9, 10.5], ['weit weg', 1, 10]];
class EyeSim {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ type: 'normal', glasses: 0 }, o);
    const W = 420, H = 240, svg = this.svg = stageO(host, W, H, 'Schnitt durch ein Auge, paralleles Licht wird auf der Netzhaut gebündelt');
    this.ax = 120; this.xe = 250; this.fe = 70; this.xg = 196;
    this.gEye = sv('g'); this.gR = sv('g'); this.gG = sv('g'); this.gT = sv('g'); svg.append(this.gEye, this.gR, this.gG, this.gT);
    this.kopf = tl(16, 26, 'Licht von einem weit entfernten Gegenstand', 'o-lab', 'start'); svg.append(this.kopf);
    if (o.ctl && o.fern != null) slider(o.ctl, { label: 'Gegenstand', min: 0, max: 5, value: o.fern, fmt: v => FERN[v][0], on: v => this.set({ fern: v }) });
    else if (o.ctl) this.pk = pickRow(o.ctl, ['ohne Brille', 'Sammellinse', 'Zerstreuungslinse'], i => this.set({ glasses: i }), o.glasses);
    this.set({});
  }
  set(ch) {
    Object.assign(this.o, ch); const o = this.o, ax = this.ax, xe = this.xe, fe = this.fe;
    const xr = xe + fe + (o.type === 'kurz' ? 18 : o.type === 'weit' ? -16 : 0);
    clear(this.gEye); clear(this.gR); clear(this.gG); clear(this.gT);
    const cx = (xe - 26 + xr) / 2, rx = (xr - (xe - 26)) / 2;
    const E = this.gEye, N = o.fern != null ? FERN[o.fern] : FERN[5]; if (o.fern != null) this.kopf.textContent = o.fern === 5 ? 'Licht von einem weit entfernten Gegenstand' : 'Licht von einem Gegenstand in ' + N[0] + ' Entfernung';
    E.append(sv('ellipse', { cx, cy: ax, rx: rx + 4, ry: 60, class: 'ey-sc' }), sv('ellipse', { cx, cy: ax, rx: rx - 1, ry: 55, class: 'ey-vb' }),
      sv('path', { d: `M${(cx + (rx - 4) * .533).toFixed(1)} ${ax - 44}A${rx - 4} 52 0 0 1 ${(cx + (rx - 4) * .533).toFixed(1)} ${ax + 44}`, class: 'ey-ret' }), sv('path', { d: `M${xr + 17} ${ax - 43}L${(cx + (rx - 4) * .78).toFixed(1)} ${ax - 33}`, style: 'stroke:#e0567a;stroke-width:1.2;fill:none' }), sv('path', { d: `M${xe - 24} ${ax - 34}Q${xe - 46} ${ax} ${xe - 24} ${ax + 34}`, class: 'ey-cor' }),
      sv('path', { d: `M${xe - 8} ${ax - 36}V${ax - 20}M${xe - 8} ${ax + 20}V${ax + 36}`, class: 'ey-iris' }), sv('path', { d: lensShape(xe, ax, 21, N[2]), class: 'ey-lens' }),
      sv('path', { d: `M${xr + 2} ${ax + 10}q24 6 40 30`, class: 'ey-nerv' }), tl(xr + 20, ax - 40, 'Netzhaut', 'o-lab', 'start'), tl(xe, ax + 76, 'Augenlinse', 'o-lab'));
    const fgNeed = (() => { const v = xr - xe, u = 1 / (1 / fe - 1 / v), Q = xe - u; return Q - this.xg; })();
    let fg = null;
    if (o.glasses === 1) fg = Math.abs(fgNeed) > 1e4 ? 330 : Math.abs(fgNeed);
    if (o.glasses === 2) fg = Math.abs(fgNeed) > 1e4 ? -330 : -Math.abs(fgNeed);
    if (fg) this.gG.append(sv('path', { d: fg > 0 ? lensShape(this.xg, ax, 46, 10) : concaveShape(this.xg, ax, 46, 7), class: 'lens', fill: `url(#${this.svg.id0}gl)` }), sv('path', { d: `M${this.xg} ${ax - 46}L${this.xg + 30} ${ax - 64}`, class: 'gl-arm' }), tl(this.xg, ax + 64, 'Brille', 'o-lab'));
    let v;
    if (fg) { const Q = this.xg + fg, u = xe - Q; v = 1 / (1 / fe - 1 / u); } else v = fe;
    let spread = 0;
    for (const h of [-18, -12, -6, 6, 12, 18]) {
      let pts = [[16, ax + h * N[1]]], he = h;
      if (fg) { pts.push([this.xg, ax + h]); he = h - h / fg * (xe - this.xg); }
      pts.push([xe, ax + he]);
      const yr = ax + he * (1 - (xr - xe) / v);
      pts.push([xr - 6, ax + he * (1 - (xr - 6 - xe) / v)]);
      spread = Math.max(spread, Math.abs(yr - ax));
      ray(this.gR, pts, LIGHT, { w: 1.6 });
    }
    const ok = spread < 2.5;
    this.gT.append(sv('path', { d: `M${xr - 7} ${ax - Math.max(3, spread)}V${ax + Math.max(3, spread)}`, class: 'ey-spot' + (ok ? ' ok' : '') }),
      tl(16, 226, ok ? 'Das Bild auf der Netzhaut ist scharf.' : 'Unscharf: Die Strahlen treffen sich ' + ((xe + v) < xr ? 'vor' : 'hinter') + ' der Netzhaut.', 'ey-msg' + (ok ? ' ok' : ''), 'start'));
    this.sharp = ok; if (this.onSet) this.onSet(o);
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Warnzeichen Laser ---------- */
function laserSign(host) {
  const svg = stageO(host, 420, 220, 'Warnzeichen vor Laserstrahlung');
  svg.append(sv('path', { d: 'M110 30L186 170H34Z', class: 'warn-t' }),
    sv('g', { transform: 'translate(126 130)' }, sv('circle', { r: 9, fill: '#111' }), ...Array.from({ length: 12 }, (_, i) => sv('path', { d: `M${(13 * Math.cos(i * Math.PI / 6)).toFixed(1)} ${(13 * Math.sin(i * Math.PI / 6)).toFixed(1)}L${(21 * Math.cos(i * Math.PI / 6)).toFixed(1)} ${(21 * Math.sin(i * Math.PI / 6)).toFixed(1)}`, stroke: '#111', 'stroke-width': 3 })), sv('path', { d: 'M-12 0H-60', stroke: '#111', 'stroke-width': 4 })));
  const g = sv('g'); svg.append(g);
  beam(g, svg, [[228, 70], [330, 70]], { a: 1 });
  svg.append(sv('g', { transform: 'translate(214 70)' }, sv('rect', { x: -26, y: -7, width: 26, height: 14, rx: 4, class: 'lz-b' })),
    sv('g', { transform: 'translate(356 70) scale(-1.5 1.5)' }, sv('path', { d: 'M-16 0Q0 -13 16 0Q0 13 -16 0Z', class: 'eye-w' }), sv('circle', { cx: 6, cy: 0, r: 6, class: 'eye-i' }), sv('circle', { cx: 7.5, cy: 0, r: 2.6, class: 'eye-p' })),
    sv('path', { d: 'M318 40L394 100M394 40L318 100', class: 'nope' }), tl(300, 150, 'Nie in einen Laserstrahl blicken,', 'o-lab'), tl(300, 170, 'auch nicht in seine Spiegelung.', 'o-lab'));
  return svg;
}

/* ===== Lichtlabor: acht Stationen zum Lernbereich Optik ===== */
const withHint = (h, task) => ctx => { ctx.hint(h); task(ctx); };
function sim(ctx, Cls, o = {}, cap) {
  const c = el('div', { class: 'sc-ctl' }), s = new Cls(ctx.sceneEl, Object.assign({ ctl: o.noCtl ? null : c }, o));
  if (c.childNodes.length) ctx.sceneEl.append(c);
  if (!s.tick) s.tick = () => {};
  s.seen = {}; c.addEventListener('input', e => { s.seen[e.target.getAttribute('aria-label')] = 1; }); c.addEventListener('click', e => { const b = e.target.closest('.pk'); if (b) s.seen['k' + [...b.parentNode.children].indexOf(b)] = 1; });
  ctx.add(s); if (cap) ctx.cap(cap); return s;
}
const aIs = v => ctx => ctx.scene.a === v;
const setA = v => ctx => ctx.scene.sl.set(v);