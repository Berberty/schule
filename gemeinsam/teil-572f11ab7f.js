'use strict';/*teil*/

/* ---------- Federkraftmesser auf Erde und Mond ---------- */
function weighArt(host, o = {}) {
  const W = 420, H = 250, s = stage(host, W, H, 'Ein Körper mit 60 Kilogramm hängt auf der Erde und auf dem Mond an einem Kraftmesser');
  s.append(sv('defs', {}, sv('radialGradient', { id: s.id0 + 'e', cx: '40%', cy: '30%' }, sv('stop', { offset: 0, 'stop-color': '#5cd2ff' }), sv('stop', { offset: 1, 'stop-color': '#1f5fa8' })),
    sv('radialGradient', { id: s.id0 + 'mo', cx: '40%', cy: '30%' }, sv('stop', { offset: 0, 'stop-color': '#e6e8ef' }), sv('stop', { offset: 1, 'stop-color': '#8a90a3' }))));
  s.append(sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12, fill: '#070c1c' }));
  for (let i = 0; i < 40; i++) s.append(sv('circle', { cx: (i * 97) % 410 + 6, cy: (i * 53) % 236 + 6, r: (i % 3) * 0.5 + 0.5, fill: '#c8d2ea', opacity: .5 }));
  const panel = (cx, name, N, ext, fill) => {
    const g = sv('g'); s.append(g);
    g.append(sv('ellipse', { cx, cy: 265, rx: 120, ry: 52, fill }), tlab(cx, 232, name, 'w-name'));
    g.append(sv('path', { d: `M${cx - 40} 22H${cx + 40}`, class: 'w-bar' }), sv('rect', { x: cx - 9, y: 22, width: 18, height: 92, rx: 4, class: 'w-tube' }));
    const L = 26 + ext; g.append(sv('path', { d: `M${cx} 30` + Array.from({ length: 9 }, (_, k) => `L${cx + (k % 2 ? 5 : -5)} ${30 + (k + 1) * L / 9}`).join(''), class: 'w-spring' }));
    for (let k = 0; k <= 6; k++) g.append(sv('path', { d: `M${cx + 9} ${40 + k * 11}h5`, class: 'w-tick' }));
    const y = 30 + L; g.append(sv('path', { d: `M${cx} ${y}V${y + 22}`, class: 'w-hook' }), sv('rect', { x: cx - 30, y: y + 22, width: 60, height: 44, rx: 8, class: 'w-mass' }), tlab(cx, y + 50, '60 kg', 'w-kg'));
    const v = tlab(cx + 46, 74, o.mask ? '? N' : N + ' N', 'w-N', 'start'); g.append(v);
    return v;
  };
  const a = panel(110, 'Erde', 600, 66, `url(#${s.id0}e)`), b = panel(310, 'Mond', 100, 11, `url(#${s.id0}mo)`);
  return { show(k) { (k === 0 ? a : b).textContent = (k === 0 ? 600 : 100) + ' N'; (k === 0 ? a : b).classList.add('lit'); } };
}

/* ---------- Balkenwaage auf Erde und Mond: vergleicht Massen ---------- */
class Balken {
  constructor(host) {
    this.ort = 0; this.m = 40; this.seen = {}; this.w = 0; const W = 420, H = 230, svg = this.svg = stage(host, W, H, 'Balkenwaage auf der Erde oder auf dem Mond: links die Astronautin, rechts Gewichtsstücke'); panel(svg, W, H);
    this.bo = sv('ellipse', { cx: 210, cy: 262, rx: 260, ry: 60 }); this.na = tlab(210, 218, '', 'w-name'); svg.append(this.bo, this.na, sv('path', { d: 'M210 60V196M176 198H244', style: 'stroke:#c8d2ea;stroke-width:7;stroke-linecap:round;fill:none' }));
    this.g = sv('g'); this.L = sv('g'); this.R = sv('g'); svg.append(this.g, this.L, this.R, sv('circle', { cx: 210, cy: 60, r: 7, fill: '#ffc94a' })); this.tx = tlab(210, 32, '', 'tug-N'); svg.append(this.tx);
    wahl(host, 'Ort', [0, 1], 0, v => v ? 'Mond' : 'Erde', v => { this.ort = v; this.merk(); }); regler(host, 'Gewichtsstücke', [10, 20, 30, 40, 50, 60, 70, 80], 40, v => v + ' kg', v => { this.m = v; this.merk(); }); this.tick(0);
  }
  merk() { if (this.m === 60) this.seen[this.ort ? 'mond' : 'erde'] = 1; }
  fill() { this.all = 1; }
  tick(dt) {
    this.w += (clamp((this.m - 60) / 40, -1, 1) * 13 - this.w) * Math.min(1, (dt || 1) * 5); const r = this.w * Math.PI / 180, c = 120, xa = 210 - c * Math.cos(r), ya = 60 - c * Math.sin(r), xb = 210 + c * Math.cos(r), yb = 60 + c * Math.sin(r);
    this.bo.setAttribute('fill', this.ort ? '#a4aabb' : '#2f6fb8'); this.na.textContent = this.ort ? 'Mond' : 'Erde'; this.g.innerHTML = ''; this.g.append(sv('path', { d: `M${xa} ${ya}L${xb} ${yb}`, style: 'stroke:#ffc94a;stroke-width:6;stroke-linecap:round' }));
    const sch = (G, x, y, kind) => { G.innerHTML = ''; G.append(sv('path', { d: `M${x} ${y}L${x - 38} ${y + 86}H${x + 38}Z`, style: 'fill:none;stroke:#8fa0c8;stroke-width:1.6' }), sv('rect', { x: x - 44, y: y + 86, width: 88, height: 7, rx: 3, fill: '#c8d2ea' }));
      if (kind) G.append(sv('rect', { x: x - 34, y: y + 46, width: 68, height: 40, rx: 8, class: 'w-mass' }), tlab(x, y + 63, 'Astronautin', 'w-kg'), tlab(x, y + 79, '? kg', 'w-kg'));
      else { for (let k = 0; k < this.m / 10; k++) G.append(sv('rect', { x: x - 34 + (k % 4) * 17.5, y: y + 68 - Math.floor(k / 4) * 20, width: 15, height: 18, rx: 2.5, fill: '#ffc94a', stroke: '#0d1630', 'stroke-width': 1.2 })); } };
    sch(this.L, xa, ya, 1); sch(this.R, xb, yb, 0); this.tx.textContent = Math.abs(this.w) < 0.3 && this.m === 60 ? 'Gleichgewicht' : '';
  }
  destroy() { this.svg.remove(); }
}
/* ---------- Kraftmesser mit Körper: Ort und Masse einstellbar ---------- */
class Kraftm {
  constructor(host, o = {}) {
    this.ms = o.ms || [1, 2, 3, 4, 5, 6]; this.m = this.ms[0]; this.ort = 0; this.max = this.ms[this.ms.length - 1] * 10; this.e = 0; this.seen = {}; const W = 420, H = 236, svg = this.svg = stage(host, W, H, 'Ein Körper hängt an einem Federkraftmesser'); panel(svg, W, H);
    this.bo = sv('ellipse', { cx: 210, cy: 266, rx: 260, ry: 56 }); this.na = tlab(210, 226, '', 'w-name'); svg.append(this.bo, this.na, sv('path', { d: 'M160 22H260', class: 'w-bar' }), sv('rect', { x: 201, y: 22, width: 18, height: 104, rx: 4, class: 'w-tube' })); for (let k = 0; k <= 6; k++) svg.append(sv('path', { d: `M219 ${50 + k * 11}h5`, class: 'w-tick' }));
    this.g = sv('g'); this.v = tlab(250, 78, '', 'w-N lit', 'start'); this.u = tlab(250, 98, 'Gewichtskraft', 't1', 'start'); svg.append(this.g, this.v, this.u);
    if (o.orte) wahl(host, 'Ort', [0, 1], 0, v => v ? 'Mond' : 'Erde', v => { this.ort = v; this.seen['o' + v] = 1; }); regler(host, 'Masse', this.ms, this.m, v => v + ' kg', v => { this.m = v; this.seen['m' + v] = 1; }); this.tick(0);
  }
  fill() { this.all = 1; }
  tick(dt) {
    const N = this.m * (this.ort ? 10 / 6 : 10); this.e += (N / this.max * 66 - this.e) * Math.min(1, (dt || 1) * 7); this.bo.setAttribute('fill', this.ort ? '#a4aabb' : '#2f6fb8'); this.na.textContent = this.ort ? 'Mond' : 'Erde'; this.v.textContent = fmtNum(Math.round(N * 10) / 10) + ' N';
    const g = this.g, y = 50 + this.e, b = 40 + 14 * Math.sqrt(this.m / this.ms[this.ms.length - 1]); g.innerHTML = ''; g.append(sv('path', { d: 'M210 30' + Array.from({ length: 9 }, (_, k) => `L${210 + (k % 2 ? 5 : -5)} ${(30 + (k + 1) * (y - 30) / 9).toFixed(1)}`).join(''), class: 'w-spring' }), sv('path', { d: `M210 ${y}V${y + 26}`, class: 'w-hook' }), sv('rect', { x: 210 - b / 2, y: y + 26, width: b, height: 34, rx: 7, class: 'w-mass' }), tlab(210, y + 48, this.m + ' kg', 'w-kg'));
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Tauziehen ---------- */
class Tug {
  constructor(host, o) {
    this.o = o; const W = 420, H = 190, svg = this.svg = stage(host, W, H, 'Tauziehen zweier Mannschaften');
    svg.append(sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12, fill: `url(#${svg.id0}bg)` }), sv('rect', { x: 6, y: 150, width: W - 12, height: 34, class: 'grass' }), sv('path', { d: 'M210 40V160', class: 'mid' }));
    this.g = sv('g'); svg.append(this.g);
    this.g.append(sv('path', { d: 'M60 112H360', class: 'rope' }), sv('rect', { x: 205, y: 104, width: 10, height: 16, rx: 2, fill: '#ff8a7a' }));
    [[60, 1, PAL.c2], [96, 1, PAL.c2], [324, -1, PAL.c1], [360, -1, PAL.c1]].forEach(([x, d, c]) => this.g.append(sv('g', { class: 'puller', transform: `translate(${x} 150) scale(${d} 1)`, stroke: c }, sv('circle', { cx: -10, cy: -62, r: 8, fill: c }), sv('path', { d: 'M-10 -54L0 -24L-10 0M0 -24L10 0M-8 -46L6 -38' }))));
    const f = s => tlab(0, 0, '', 'tug-F');
    this.aL = arrow(svg, 0, 0, 0, 0, PAL.c2, 5); this.aR = arrow(svg, 0, 0, 0, 0, PAL.c1, 5); svg.append(this.aL, this.aR);
    this.tL = tlab(90, 40, o.FL + ' N', 'tug-F'); this.tR = tlab(330, 40, o.FR + ' N', 'tug-F'); svg.append(this.tL, this.tR);
    if (o.regler) [['FL', 'Links', this.tL], ['FR', 'Rechts', this.tR]].forEach(([k, n, t]) => regler(host, n, [100, 200, 300, 400, 500, 600], o[k], v => v + ' N', v => { o[k] = v; t.textContent = v + ' N'; this.x = 0; this.bewegt = 1; }));
    this.net = arrow(svg, 0, 0, 0, 0, COL.ok, 5); this.net.style.opacity = 0; svg.append(this.net);
    this.netT = tlab(210, 32, '', 'tug-N'); svg.append(this.netT);
    this.t = 0; this.x = 0; this.tick(0);
  }
  fill() { this.all = 1; }
  showNet() { this.netOn = true; }
  tick(dt) {
    this.t += dt; const o = this.o, d = o.FR - o.FL;
    this.x = d ? clamp(this.x + Math.sign(d) * 6 * dt, -40, 40) : 2.2 * Math.sin(this.t * 3);
    if (Math.abs(this.x) >= 40) this.x = 0;
    this.g.setAttribute('transform', `translate(${this.x.toFixed(1)} 0)`);
    const L = F => F / 5;
    this.aL.setAttribute('d', `M${150 + this.x} 64L${150 + this.x - L(o.FL)} 64`); this.aR.setAttribute('d', `M${270 + this.x} 64L${270 + this.x + L(o.FR)} 64`);
    if (this.netOn && d) { this.net.style.opacity = 1; this.net.setAttribute('d', `M210 52L${210 + Math.sign(d) * L(Math.abs(d))} 52`); this.netT.textContent = Math.abs(d) + ' N'; this.netT.setAttribute('x', 210 + Math.sign(d) * L(Math.abs(d)) / 2); }
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Fallschirmspringer mit konstanter Geschwindigkeit ---------- */
class Chute {
  constructor(host, o = {}) {
    this.o = o; const W = 420, H = 250, svg = this.svg = stage(host, W, H, 'Fallschirmspringer mit Gewichtskraft und Luftwiderstand');
    svg.append(sv('defs', {}, sv('linearGradient', { id: svg.id0 + 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, sv('stop', { offset: 0, 'stop-color': '#1d3f7a' }), sv('stop', { offset: 1, 'stop-color': '#5b8fd1' }))),
      sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12, fill: `url(#${svg.id0}sky)` }), sv('clipPath', { id: svg.id0 + 'cp' }, sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12 })));
    this.cl = sv('g', { 'clip-path': `url(#${svg.id0}cp)` }); svg.append(this.cl);
    this.clouds = [[70, 60], [330, 150], [120, 210], [300, 20]].map(([x, y]) => { const c = sv('path', { d: `M${x - 30} ${y}a14 14 0 0 1 20-12a18 18 0 0 1 32 4a12 12 0 0 1 8 20h-60a10 10 0 0 1 0-12Z`, class: 'cloud' }); this.cl.append(c); return { c, y }; });
    const g = sv('g', { transform: 'translate(210 70)' }); svg.append(g);
    g.append(sv('path', { d: 'M-70 10Q0 -70 70 10Q35 -6 0 10Q-35 -6 -70 10Z', class: 'canopy' }), sv('path', { d: 'M-66 8L0 74M66 8L0 74M0 10L0 74', class: 'lines' }),
      sv('circle', { cx: 0, cy: 80, r: 8, class: 'diver' }), sv('path', { d: 'M0 88V116M0 116L-8 140M0 116L8 140M0 96L-12 86M0 96L12 86', class: 'diver-l' }));
    svg.append(arrow(svg, 258, 186, 258, 236, COL.G, 5), tlab(268, 222, 'Gewichtskraft 800 N', 'lab-d', 'start'));
    this.up = tlab(268, 52, o.mask ? 'Luftwiderstand ? N' : 'Luftwiderstand 800 N', 'lab-d', 'start');
    this.pf = arrow(svg, 258, 100, 258, 50, COL.R, 5); svg.append(this.pf, this.up); this.Lw = 800; this.v = 40; this.s = 0;
    if (o.regler) { this.Lw = 400; this.wie = tlab(104, 236, '', 'tug-N'); svg.append(this.wie); regler(host, 'Luftwiderstand', [400, 500, 600, 700, 800, 900, 1000], 400, v => v + ' N', v => { this.Lw = v; }); }
    this.t = 0; this.tick(0);
  }
  show() { this.up.textContent = 'Luftwiderstand 800 N'; }
  fill() { this.all = 1; }
  tick(dt) { this.t += dt; if (this.o.regler) { this.pf.setAttribute('d', `M258 100L258 ${100 - this.Lw / 16}`); this.up.textContent = 'Luftwiderstand ' + this.Lw + ' N'; this.up.setAttribute('y', 96 - this.Lw / 16); this.v = clamp(this.v + (800 - this.Lw) * 0.04 * dt, 12, 130); this.wie.textContent = this.Lw < 800 ? 'Er wird schneller.' : this.Lw > 800 ? 'Er wird langsamer.' : 'Er sinkt gleichmäßig.'; } this.s += dt * this.v;
    this.clouds.forEach(c => { const y = ((c.y - this.s) % 260 + 260) % 260 - 20; c.c.setAttribute('transform', `translate(0 ${(y - c.y).toFixed(1)})`); }); }
  destroy() { this.svg.remove(); }
}

/* ---------- Feder: Gewichtsstücke anhängen ---------- */
class Spring {
  constructor(host, o = {}) {
    this.o = o; const W = 420, H = 250, svg = this.svg = stage(host, W, H, 'Feder mit angehängten Gewichtsstücken');
    svg.append(sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12, fill: `url(#${svg.id0}bg)` }), sv('path', { d: 'M120 24H300', class: 'w-bar' }));
    for (let k = 0; k <= 8; k++) svg.append(sv('path', { d: `M262 ${104 + k * 15}h${k % 2 ? 8 : 14}`, class: 'w-tick' }), k % 2 ? null : tlab(284, 108 + k * 15, String(k), 'ru-t', 'start'));
    svg.append(tlab(284, 92, 'cm', 'ru-t', 'start'), sv('path', { d: 'M262 96V230', class: 'ruler' }));
    this.sp = sv('path', { class: 'w-spring' }); this.hk = sv('g'); this.mk = sv('path', { class: 'ru-mk' }); svg.append(this.sp, this.hk, this.mk);
    this.info = tlab(120, 60, '', 'sp-info'); svg.append(this.info);
    this.n = 0; this.t = 0; this.cur = 0; this.seen = {}; if (o.regler) regler(host, 'Gewichtsstücke', [0, 1, 2], 0, v => String(v), v => { this.n = v; });
    this.tick(0);
  }
  tick(dt) {
    this.t = (this.t + dt) % 8; const n = this.o.regler ? this.n : Math.floor(this.t / 2), ext = n * 2; this.cur += (ext - this.cur) * Math.min(1, dt * 6);
    const L = 80 + this.cur * 15, x = 210;
    this.sp.setAttribute('d', `M${x} 24V34` + Array.from({ length: 12 }, (_, k) => `L${x + (k % 2 ? 12 : -12)} ${34 + (k + 1) * (L - 20) / 12}`).join('') + `L${x} ${24 + L}`);
    while (this.hk.firstChild) this.hk.firstChild.remove();
    const y = 24 + L; this.hk.append(sv('path', { d: `M${x} ${y}V${y + 8}`, class: 'w-hook' }));
    for (let k = 0; k < n; k++) this.hk.append(sv('rect', { x: x - 18, y: y + 8 + k * 16, width: 36, height: 14, rx: 3, class: 'wgt' }));
    this.mk.setAttribute('d', `M${x + 22} ${104 + this.cur * 15}H262`);
    const hide = this.o.mask && n === 3;
    this.info.textContent = `${n} Gewichtsstück${n === 1 ? '' : 'e'}: ${hide ? '?' : ext} cm`;
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Kleine Bildzeichen ---------- */
const MICON = {
  schnecke: '<svg viewBox="0 0 44 30"><path d="M4 25h30c3 0 5-2 6-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="20" cy="16" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 16m-4 0a4 4 0 1 0 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M33 19l2-9M37 20l4-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  person: '<svg viewBox="0 0 44 30"><circle cx="22" cy="5" r="3.6" fill="currentColor"/><path d="M22 9v10l-5 9M22 19l5 9M15 14l7-3 7 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  rad: '<svg viewBox="0 0 44 30"><circle cx="10" cy="21" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="34" cy="21" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 21l9-11h11l4 11M19 10l3 11h-12M30 10l-1-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  auto: '<svg viewBox="0 0 44 30"><path d="M3 21v-5l5-1 6-7h14l7 7 6 1v5Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="22" r="4" fill="currentColor"/><circle cx="32" cy="22" r="4" fill="currentColor"/></svg>'
};
Object.assign(ICON, MICON);
function arrowPic(kind) {
  const s = sv('svg', { viewBox: '0 0 120 90', role: 'img' }), t = 0.835;
  const P = [14 * (1 - t) ** 2 + 120 * t * (1 - t) + 82 * t * t, 78 * (1 - t) ** 2 + 156 * t * (1 - t) + 50 * t * t];
  const d0 = [-28 * (1 - t) + 120 * (1 - 2 * t) + 164 * t, -56 * t], L0 = Math.hypot(...d0), u = [d0[0] / L0, d0[1] / L0];
  const dir = { tan: u, back: [-u[0], -u[1]], up: [0, -1], norm: [-u[1], u[0]] }[kind];
  const L = 30, ex = P[0] + dir[0] * L, ey = P[1] + dir[1] * L;
  s.append(sv('path', { d: 'M14 78Q60 78 82 50T106 10', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-dasharray': '4 4', opacity: .6 }),
    sv('path', { d: `M${P[0].toFixed(1)} ${P[1].toFixed(1)}L${(ex - dir[0] * 8).toFixed(1)} ${(ey - dir[1] * 8).toFixed(1)}`, stroke: '#1d57d6', 'stroke-width': 4, 'stroke-linecap': 'round' }),
    sv('path', { d: `M${ex.toFixed(1)} ${ey.toFixed(1)}L${(ex - 11 * dir[0] - 6 * dir[1]).toFixed(1)} ${(ey - 11 * dir[1] + 6 * dir[0]).toFixed(1)}L${(ex - 11 * dir[0] + 6 * dir[1]).toFixed(1)} ${(ey - 11 * dir[1] - 6 * dir[0]).toFixed(1)}Z`, fill: '#1d57d6' }),
    sv('circle', { cx: P[0].toFixed(1), cy: P[1].toFixed(1), r: 6, fill: '#ffb020', stroke: '#8a5a00', 'stroke-width': 1 }));
  return s;
}
function forcePic(dir) {
  const s = sv('svg', { viewBox: '0 0 120 70', role: 'img' }), d = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] }[dir], x = 60, y = 38;
  s.append(sv('ellipse', { cx: x, cy: y, rx: 11, ry: 7, fill: '#14171f' }), sv('path', { d: `M${x - 44} ${y}H${x - 16}`, stroke: '#9aa6c4', 'stroke-width': 2, 'stroke-dasharray': '3 4' }));
  const ex = x + d[0] * 28, ey = y + d[1] * 26;
  s.append(sv('path', { d: `M${x + d[0] * 6} ${y + d[1] * 5}L${ex} ${ey}`, stroke: '#d64532', 'stroke-width': 4, 'stroke-linecap': 'round' }),
    sv('path', { d: `M${ex + d[0] * 7} ${ey + d[1] * 7}L${ex - d[1] * 6} ${ey + d[0] * 6}L${ex + d[1] * 6} ${ey - d[0] * 6}Z`, fill: '#d64532' }));
  return s;
}

/* ===== Einstieg in die Mechanik: sechs Stationen ===== */
const withHint = (h, task) => ctx => { ctx.hint(h); task(ctx); };
const it = s => s.replace(/\b([vFmts])\b(?![^<]*>)/g, '<i>$1</i>');