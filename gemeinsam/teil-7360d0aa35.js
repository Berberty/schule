'use strict';/*teil*/

/* ---------- Satellitenbahnen: ISS, GPS, geostationär; Bodenstation dreht sich mit der Erde ---------- */
const SAT = { iss: ['ISS', 1.05, 1.5, '6 700 km', '1,5 h', '400 km'], gps: ['GPS', 4.2, 12, '26 800 km', '12 h', '20 200 km'], geo: ['Fernsehsatellit', 6.6, 24, '42 000 km', '24 h', '35 800 km'] };
class Satelliten {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.w = o.w || 'iss'; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Die Erde mit drei Satellitenbahnen; eine Bodenstation dreht sich mit der Erde und verfolgt den gewählten Satelliten'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 240, 240, 90, 29);
    this.lr = lcd(this.st, 262, 64, 160, 'BAHNRADIUS', ''); this.lh = lcd(this.st, 262, 110, 160, 'HÖHE ÜBER DEM BODEN', ''); this.lt = lcd(this.st, 262, 156, 160, 'UMLAUFZEIT', ''); this.lz = lcd(this.st, 262, 202, 160, 'VERGANGENE ZEIT', '');
    if (!o.fix) wahl(host, '', ['iss', 'gps', 'geo'], this.w, v => SAT[v][0], v => { this.w = v; this.seen[v] = 1; });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt * 2.2; const g = this.g, svg = this.svg, cx = 126, cy = 128, k = 16.5; g.innerHTML = '';
    const rot = this.t / 24 * TAU;
    Object.entries(SAT).forEach(([key, s]) => g.append(ring(cx, cy, s[1] * k, key === this.w ? '#8fa2d8' : '#3a4a78', key === this.w ? 1.8 : 1, key === this.w ? '' : 'stroke-dasharray:3 4')));
    g.append(sv('g', { transform: `rotate(${(-rot / RAD).toFixed(1)} ${cx} ${cy})` }, koerper(svg, cx, cy, k, 'erde', 0)));
    g.append(sv('path', { d: `M${cx} ${cy - k}A${k} ${k} 0 0 1 ${cx} ${cy + k}Z`, style: 'fill:rgba(5,8,20,.55)' }));
    const mx = cx + k * Math.cos(rot), my = cy - k * Math.sin(rot); g.append(dot(mx, my, 3, AC.sun, `stroke:${AC.k};stroke-width:1`));
    Object.entries(SAT).forEach(([key, s]) => {
      const a = this.t / s[2] * TAU, x = cx + s[1] * k * Math.cos(a), y = cy - s[1] * k * Math.sin(a), on = key === this.w;
      g.append(sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-a / RAD).toFixed(1)})`, style: `opacity:${on ? 1 : 0.55}` }, sv('rect', { x: -9, y: -2, width: 6, height: 4, style: 'fill:#3f6fd8' }), sv('rect', { x: 3, y: -2, width: 6, height: 4, style: 'fill:#3f6fd8' }), sv('rect', { x: -3, y: -3, width: 6, height: 6, rx: 1, style: `fill:${gr(svg, 'metall')}` })));
      if (on) { const vx = x - mx, vy = y - my, nx = mx - cx, ny = my - cy; if (vx * nx + vy * ny > 0) g.append(fl(`M${mx.toFixed(1)} ${my.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`, AC.gruen, 1.2, 'stroke-dasharray:3 3')); }
    });
    const s = SAT[this.w]; g.append(tlab(342, 40, s[0], 't2'));
    this.lr.textContent = s[3]; this.lh.textContent = s[5]; this.lt.textContent = this.o.frage === this.w && !this.auf ? '?' : s[4]; this.lz.textContent = de(this.t % 24, 1) + ' h';
    g.append(tlab(126, 250, 'Gelb: Bodenstation am Äquator', 't1'));
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ===== Bilder Kapitel 3 (überarbeitet 08.12.2026): Lochkamera, Sonnenflecken, Bestrahlung, Fusion, Aufbau, Sonnensturm, Spektroskop, Planck-Kurve, Strahlungsgleichgewicht ===== */

/* Sonnenscheibe mit Randverdunkelung, Granulation und Flecken (lon in Grad, 0 = Mitte) */
function sonnenscheibe(svg, g, cx, cy, R, flecken = [], gran = 1) {
  g.append(sv('circle', { cx, cy, r: R * 1.08, style: `fill:${gr(svg, 'sunrim')}` }), sv('circle', { cx, cy, r: R, style: `fill:${grc(svg, 'scheibe', 'r', [[0, '#fff7da'], [0.55, '#ffd978'], [0.85, '#f5a23c'], [1, '#c8661a']])}` }));
  if (gran) { const r = zufall(77); for (let i = 0; i < 140 * gran; i++) { const a = r() * TAU, q = Math.sqrt(r()) * R * 0.95; g.append(sv('circle', { cx: (cx + q * Math.cos(a)).toFixed(1), cy: (cy + q * Math.sin(a)).toFixed(1), r: (0.8 + r() * 1.4).toFixed(1), style: `fill:${r() > 0.5 ? '#fff3c4' : '#d98a2a'};opacity:.22` })); } }
  flecken.forEach(([lon, lat, s]) => {
    const L = lon * RAD, B = lat * RAD; if (Math.cos(L) <= 0.03) return;
    const x = cx + R * Math.sin(L) * Math.cos(B), y = cy - R * Math.sin(B), f = Math.cos(L);
    g.append(sv('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: (s * 1.5 * f + 0.4).toFixed(1), ry: s * 1.5, style: 'fill:#9a5214;opacity:.6' }), sv('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: (s * 0.75 * f + 0.3).toFixed(1), ry: s * 0.75, style: 'fill:#3a1a06' }));
  });
}

/* ---------- Lochkamera auf der optischen Bank: Sonnenbild messen ---------- */
class Lochkamera {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.L = o.L || 107; this.mess = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Eine Lochkamera auf einer optischen Bank: Licht der Sonne fällt durch ein kleines Loch auf einen verschiebbaren Schirm; rechts das Sonnenbild und eine Messreihe'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    /* Bank mit Maßstab */
    this.st.append(sv('rect', { x: 20, y: 150, width: 266, height: 12, rx: 2, style: `fill:${gr(svg, 'metallh')}` }), sv('rect', { x: 24, y: 162, width: 8, height: 22, style: 'fill:#56617f' }), sv('rect', { x: 274, y: 162, width: 8, height: 22, style: 'fill:#56617f' }));
    for (let c = 0; c <= 160; c += 10) { const x = 60 + c * 1.35; this.st.append(fl(`M${x} 150v${c % 50 ? 4 : 8}`, '#1a2550', 1)); if (c % 50 === 0) this.st.append(sv('text', { x, y: 176, class: 't1', 'text-anchor': 'middle', style: 'font-size:9.5px', text: c + ' cm' })); }
    /* Lochblende */
    this.st.append(sv('rect', { x: 56, y: 70, width: 8, height: 80, style: `fill:${gr(svg, 'metall')}` }), sv('rect', { x: 52, y: 146, width: 16, height: 6, style: 'fill:#3b4a7a' }), tlab(60, 64, 'Loch', 't1'));
    this.st.append(sv('circle', { cx: -40, cy: 108, r: 70, style: `fill:${gr(svg, 'sunrim')}` }), sv('circle', { cx: -40, cy: 108, r: 52, style: `fill:${gr(svg, 'sun')}` }), tlab(22, 32, 'Sonne, 150 Mio. km', 't1', 'start'));
    /* Messwerte */
    this.D = diagramm(this.st, 330, 150, 96, 74, { x0: 0, x1: 160, y0: 0, y1: 16, xt: [0, 80, 160], yt: [0, 8, 16], yl: 'Bild in mm', xl: 'Abstand in cm' });
    this.lb = lcd(this.st, 20, 200, 120, 'ABSTAND LOCH–SCHIRM', ''); this.lm = lcd(this.st, 146, 200, 120, 'BILDDURCHMESSER', '');
    if (!o.fix) {
      slide(host, 'Schirm', { min: 50, max: 160, step: 1, val: this.L, fmt: v => v + ' cm', on: v => { this.L = v; this.seen.an = this.seen.l = 1; if (!this.mess.some(m => Math.abs(m - v) < 8)) this.mess.push(v); } });
      
    } else this.mess = [60, 100, 140];
    this.tick(0);
  }
  tick() {
    const g = this.g, svg = this.svg, xs = 60 + this.L * 1.35, b = this.L / 107 * 10, bh = Math.max(1.6, b * 2.8); g.innerHTML = '';
    g.append(sv('path', { d: `M12 92L60 110L${xs} ${110 + bh / 2}M12 128L60 110L${xs} ${110 - bh / 2}`, style: `fill:none;stroke:${AC.sun};stroke-width:1;opacity:.6` }), sv('path', { d: `M60 110L${xs} ${110 - bh / 2}V${110 + bh / 2}Z`, style: `fill:${AC.sun};opacity:.14` }));
    g.append(sv('rect', { x: xs - 3, y: 72, width: 6, height: 78, style: 'fill:#eef1f8' }), sv('rect', { x: xs - 8, y: 146, width: 16, height: 6, style: 'fill:#3b4a7a' }), sv('ellipse', { cx: xs - 4, cy: 110, rx: 1.8, ry: bh / 2, style: `fill:${AC.sun}` }), tlab(xs, 64, 'Schirm', 't1'));
    g.append(fl(`M60 140H${xs}`, AC.gruen, 1.2), fl(`M60 136v8M${xs} 136v8`, AC.gruen, 1.2));
    /* Blick auf den Schirm */
    g.append(sv('rect', { x: 330, y: 14, width: 96, height: 104, rx: 6, style: 'fill:#eef1f8;stroke:#8392bd' }));
    const rr = b * 2.6; sonnenscheibe(svg, g, 378, 58, Math.max(2, rr), [[-30, 12, rr * 0.06], [20, -15, rr * 0.05]], 0.4);
    g.append(fl(`M${378 - rr} 100H${378 + rr}`, '#1a2550', 1.2), sv('text', { x: 378, y: 112, 'text-anchor': 'middle', style: 'font:600 9px var(--f-body);fill:#3b4a7a', text: 'Schirm, vergrößert' }));
    this.mess.forEach(L => g.append(dot(this.D.X(L), this.D.Y(L / 107 * 10), 3, AC.sun, `stroke:${AC.k};stroke-width:1`)));
    if (this.mess.length >= 2) g.append(fl(`M${this.D.X(0)} ${this.D.Y(0)}L${this.D.X(160)} ${this.D.Y(160 / 107 * 10)}`, AC.sun, 1, 'stroke-dasharray:4 3;opacity:.7'));
    this.lb.textContent = this.L + ' cm'; this.lm.textContent = de(b, 1) + ' mm';
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Sonnenflecken wandern mit der Drehung; ihre Lage als Messkurve ---------- */
class Flecken {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.d = o.d || 0; this.mess = {};
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Die Sonnenscheibe mit Granulation und Flecken, die im Lauf der Tage über die Scheibe wandern; rechts die Lage eines Flecks gegen die Zeit'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    this.D = diagramm(this.st, 272, 40, 152, 140, { x0: 0, x1: 27, y0: -1, y1: 1, xt: [0, 9, 18, 27], yt: [-1, 0, 1], yf: v => v < 0 ? 'links' : v > 0 ? 'rechts' : 'Mitte', yl: 'Lage des großen Flecks', xl: '' });
    this.st.append(sv('text', { x: 399, y: 192, class: 't1', 'text-anchor': 'middle', style: 'font-size:10px', text: 'Tage' }));
    this.ld = lcd(this.st, 272, 206, 152, 'BEOBACHTUNGSTAG', '');
    if (!o.fix) slide(host, 'Tag', { min: 0, max: 27, step: 0.5, val: this.d, fmt: v => de(v, 1) + ' Tage', on: v => { this.d = v; this.seen.d = 1; if (v >= 13.5) this.seen.halb = 1; } });
    this.tick(0);
  }
  tick() {
    const g = this.g, svg = this.svg, d = this.d; g.innerHTML = '';
    const lon = -85 + d / 27 * 360;
    sonnenscheibe(svg, g, 136, 128, 104, [[lon, 12, 6], [lon + 8, 14, 3], [-25 + d / 27 * 360, -18, 4], [-200 + d / 27 * 360, 22, 5]]);
    const x = Math.sin(lon * RAD); if (Math.cos(lon * RAD) > 0) this.mess[d] = x;
    Object.entries(this.mess).forEach(([dd, xx]) => g.append(dot(this.D.X(+dd), this.D.Y(xx), 2.6, AC.sun)));
    if (Math.cos(lon * RAD) > 0.03) g.append(ring(136 + 104 * Math.sin(lon * RAD) * Math.cos(12 * RAD), 128 - 104 * Math.sin(12 * RAD), 14, AC.gruen, 1.4));
    this.ld.textContent = de(d, 1);
    g.append(tlab(136, 250, 'Grüner Kreis: der verfolgte Fleck', 't1'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Bestrahlung: dieselbe Strahlung fällt auf 1, 4 oder 9 Quadratmeter ---------- */
class Strahlung {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.r = o.r || 1;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Strahlenbündel der Sonne trifft in 1 AE einen Quadratmeter, in 2 AE dieselbe Strahlung vier Quadratmeter, in 3 AE neun; rechts die Leistung je Quadratmeter gegen den Abstand'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 270, 240, 50, 33);
    this.D = diagramm(this.st, 314, 44, 112, 120, { x0: 0, x1: 3.2, y0: 0, y1: 1.6, xt: [1, 2, 3], yt: [0, 0.4, 0.8, 1.2, 1.6], yf: v => de(v, 1), xf: v => v + ' AE', yl: 'kW je m²' });
    let d = ''; for (let r = 0.94; r <= 3.2; r += 0.05) d += (d ? 'L' : 'M') + this.D.X(r).toFixed(1) + ' ' + this.D.Y(1.4 / r / r).toFixed(1); this.st.append(fl(d, AC.sun, 2));
    this.lp = lcd(this.st, 314, 200, 112, 'MESSGERÄT 1 m²', '');
    if (!o.fix) wahl(host, '', [1, 2, 3], this.r, v => v + ' AE', v => { this.r = v; this.seen['r' + v] = 1; });
    this.tick(0);
  }
  tick() {
    const g = this.g, svg = this.svg, S = [30, 126], k = 78, s = 18; g.innerHTML = '';
    g.append(sv('path', { d: `M${S[0]} ${S[1]}L${S[0] + 3.2 * k} ${S[1] - 3.2 * s}L${S[0] + 3.2 * k + 3.2 * s * 0.5} ${S[1] - 3.2 * s * 0.2}L${S[0] + 3.2 * k} ${S[1] + 3.2 * s}Z`, style: `fill:${AC.sun};opacity:.1` }));
    [1, 2, 3].forEach(r => {
      const x = S[0] + r * k, h = r * s, on = r === this.r;
      /* Tafel in Schrägansicht mit r × r Feldern */
      const P = (u, v) => [x + v * h * 0.5, S[1] - h + u * 2 * h - v * h * 0.4 + v * 0];
      const pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => [x + v * h * 0.55, S[1] - h + u * 2 * h - v * h * 0.25]);
      g.append(sv('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z', style: `fill:${on ? 'rgba(92,210,255,.16)' : 'rgba(92,210,255,.05)'};stroke:${on ? AC.blau : '#3a5a9a'};stroke-width:${on ? 1.6 : 1}` }));
      for (let i = 1; i < r; i++) { const a = [x, S[1] - h + i / r * 2 * h], b = [x + h * 0.55, S[1] - h + i / r * 2 * h - h * 0.25]; g.append(fl(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, on ? AC.blau : '#3a5a9a', 0.8)); const c = [x + i / r * h * 0.55, S[1] - h - i / r * h * 0.25], e = [x + i / r * h * 0.55, S[1] + h - i / r * h * 0.25]; g.append(fl(`M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}`, on ? AC.blau : '#3a5a9a', 0.8)); }
      if (on) { const cell = [[0, 0], [1 / r, 0], [1 / r, 1 / r], [0, 1 / r]].map(([u, v]) => [x + v * h * 0.55, S[1] - h + u * 2 * h - v * h * 0.25]); g.append(sv('path', { d: 'M' + cell.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z', style: `fill:${AC.blau};opacity:.85` })); }
      g.append(tlab(x + h * 0.27, S[1] + h + 22, r + ' AE', 't1'), tlab(x + h * 0.27, S[1] + h + 36, r * r + ' m²', 't1'));
    });
    g.append(sonne(svg, S[0], S[1], 14, 2.2));
    const E = 1.4 / (this.r * this.r);
    g.append(dot(this.D.X(this.r), this.D.Y(E), 4.6, AC.blau, `stroke:${AC.k};stroke-width:1`));
    this.lp.textContent = de(E, 2) + ' kW';
    g.append(tlab(150, 24, 'Blau gefüllt: genau ein Quadratmeter', 't1'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Fusion: Proton-Proton-Zyklus mit Energiezähler oder Massenbilanz auf der Waage ---------- */
function kern(svg, g, x, y, p, n, s = 7) {
  const pos = [[0, 0], [1, 0], [0.5, 0.86], [0.5, -0.86]].slice(0, p + n), off = pos.length > 1 ? 0.5 : 0;
  pos.forEach(([u, v], i) => { const isP = i < p, cx = x + (u - off) * s * 1.6, cy = y + v * s * 1.1; g.append(sv('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: s, style: `fill:${isP ? grc(svg, 'prot', 'r', [[0, '#ffc2b5'], [0.5, '#ff6b5e'], [1, '#9a2a20']], { cx: '35%', cy: '30%' }) : grc(svg, 'neut', 'r', [[0, '#e8ecf6'], [0.5, '#9aa7c7'], [1, '#4a5574']], { cx: '35%', cy: '30%' })}` })); if (isP) g.append(sv('text', { x: cx.toFixed(1), y: (cy + 4).toFixed(1), 'text-anchor': 'middle', style: 'font:700 11px var(--f-display);fill:#fff', text: '+' })); });
}
class Fusion {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.m = o.m || 'kette'; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, this.m === 'kette' ? 'Der Proton-Proton-Zyklus in drei Schritten: Aus vier Protonen entsteht ein Heliumkern; ein Zähler addiert die frei werdende Energie' : 'Eine Präzisionswaage: vier Wasserstoffatome auf der einen, ein Heliumatom auf der anderen Seite'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    if (this.m === 'kette') { this.le = lcd(this.st, 312, 192, 114, 'FREIGESETZT', ''); this.st.append(sv('text', { x: 16, y: 252, class: 't1', style: 'font-size:10.5px', html: '<tspan fill="#ff8a7a">●</tspan> Proton  <tspan fill="#9aa7c7">●</tspan> Neutron  <tspan fill="#ffc94a">●</tspan> Positron  <tspan fill="#6fe3b0">∿</tspan> Gammaquant  <tspan fill="#9fb2e8">- -</tspan> Neutrino' })); }
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg; g.innerHTML = '';
    if (this.m === 'kette') {
      const T = 3.6, s = Math.floor(this.t / T) % 3, q = clamp((this.t % T) / 2.2, 0, 1), e = q * q * (3 - 2 * q), cy = 112, hit = q >= 1;
      const glei = ['¹H + ¹H → ²H + e⁺ + ν', '²H + ¹H → ³He + γ', '³He + ³He → ⁴He + 2 ¹H'][s], en = [1.44, 5.49, 12.86][s];
      g.append(tlab(220, 30, `Schritt ${s + 1}: ${glei}`, 't2'));
      if (hit) g.append(sv('circle', { cx: 220, cy, r: 30 + 26 * Math.min(1, (this.t % T - 2.2) * 2), style: `fill:${gr(svg, 'heiss')};opacity:${Math.max(0, 0.9 - (this.t % T - 2.2)).toFixed(2)}` }));
      if (s === 0) { if (!hit) { kern(svg, g, 110 + 100 * e, cy, 1, 0); kern(svg, g, 330 - 100 * e, cy, 1, 0); } else { kern(svg, g, 220, cy, 1, 1); const u = Math.min(1, (this.t % T - 2.2) / 1.2); g.append(dot(220 + 110 * u, cy - 50 * u, 3.6, AC.sun), fl(`M220 ${cy}L${220 - 150 * u} ${cy - 60 * u}`, '#9fb2e8', 1.4, 'stroke-dasharray:4 3')); } }
      if (s === 1) { if (!hit) { kern(svg, g, 110 + 100 * e, cy, 1, 1); kern(svg, g, 340 - 110 * e, cy, 1, 0); } else { kern(svg, g, 220, cy, 2, 1); const u = Math.min(1, (this.t % T - 2.2) / 1.2); g.append(sv('path', { d: `M${236 + 120 * u} ${cy - 40 * u}q5 -7 10 0t10 0t10 0`, style: `fill:none;stroke:${AC.gruen};stroke-width:2` })); } }
      if (s === 2) { if (!hit) { kern(svg, g, 110 + 96 * e, cy, 2, 1); kern(svg, g, 330 - 96 * e, cy, 2, 1); } else { kern(svg, g, 220, cy, 2, 2); const u = Math.min(1, (this.t % T - 2.2) / 1.2); kern(svg, g, 220 - 110 * u, cy - 40 * u, 1, 0, 6); kern(svg, g, 220 + 110 * u, cy - 40 * u, 1, 0, 6); } }
      const done = [0, 1, 2].slice(0, s).reduce((a, i) => a + [1.44, 5.49, 12.86][i] * (i < 2 ? 2 : 1), 0) + (hit ? en * (s < 2 ? 2 : 1) : 0);
      this.le.textContent = de(done, 1) + ' MeV';
      g.append(tlab(220, 176, s < 2 ? 'Dieser Schritt läuft zweimal ab.' : 'Ein Heliumkern ist entstanden.', 't1'));
    } else {
      const tilt = 5 * Math.min(1, this.t / 2), cx = 220;
      g.append(sv('rect', { x: cx - 70, y: 214, width: 140, height: 24, rx: 4, style: `fill:${gr(svg, 'metall')}` }), sv('rect', { x: cx - 6, y: 70, width: 12, height: 146, style: `fill:${gr(svg, 'metallh')}` }));
      const bar = sv('g', { transform: `rotate(${(-tilt).toFixed(1)} ${cx} 70)` }, sv('rect', { x: cx - 160, y: 66, width: 320, height: 8, rx: 3, style: `fill:${gr(svg, 'metall')}` }));
      [[cx - 140, 'l'], [cx + 140, 'r']].forEach(([x, k]) => { bar.append(fl(`M${x} 74L${x - 40} 150M${x} 74L${x + 40} 150`, '#8f9cc0', 1.2), sv('path', { d: `M${x - 52} 150H${x + 52}L${x + 40} 160H${x - 40}Z`, style: `fill:${gr(svg, 'metall')}` })); });
      [-36, -12, 12, 36].forEach(dx => { bar.append(sv('circle', { cx: cx - 140 + dx, cy: 134, r: 10, style: 'fill:none;stroke:#9fb2e8;stroke-width:.8;stroke-dasharray:2 2' })); kern(svg, bar, cx - 140 + dx, 134, 1, 0, 4.5); });
      bar.append(sv('circle', { cx: cx + 140, cy: 128, r: 18, style: 'fill:none;stroke:#9fb2e8;stroke-width:.8;stroke-dasharray:2 2' })); kern(svg, bar, cx + 140, 128, 2, 2, 5);
      bar.append(tlab(cx - 140, 180, '4 · 1,008 u = 4,032 u', 't1'), tlab(cx + 140, 180, '4,003 u', 't1'));
      g.append(bar, tlab(cx - 140, 40, '4 Wasserstoffatome', 't2'), tlab(cx + 140, 40, '1 Heliumatom', 't2'), tlab(cx, 252, 'Die Waage neigt sich zur Seite des Wasserstoffs.', 't1'));
    }
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Aufbau der Sonne: Querschnitt mit Energietransport und Temperaturverlauf ---------- */
class Aufbau {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = 0; this.rv = !o.verdeckt; this.z = o.z || '';
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Querschnitt durch die Sonne: Kern, Strahlungszone mit einem Lichtteilchen im Zickzack, Konvektionszone mit aufsteigendem Gas, Photosphäre und Korona; rechts der Temperaturverlauf'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    const cx = 6, cy = 130, R = 178, arc = (r, c) => sv('path', { d: `M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}Z`, style: `fill:${c}` });
    svg.append(sv('defs', {}, sv('clipPath', { id: svg.id0 + 'c' }, sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12 })))); [this.st, this.g].forEach(x => x.setAttribute('clip-path', `url(#${svg.id0}c)`));
    this.st.append(arc(R + 34, 'rgba(255,220,150,.06)'), arc(R + 16, 'rgba(255,220,150,.1)'));
    for (let k = 0; k < 7; k++) { const a = -1.2 + k * 0.4; this.st.append(fl(`M${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}L${cx + (R + 40) * Math.cos(a + 0.05)} ${cy + (R + 40) * Math.sin(a + 0.05)}`, 'rgba(255,230,180,.25)', 6)); }
    this.st.append(arc(R, grc(svg, 'konv', 'r', [[0.6, '#e2741c'], [1, '#c8521a']], { cx: '0%', cy: '50%', r: '100%' })), arc(R * 0.7, grc(svg, 'strz', 'r', [[0.3, '#ffcf5a'], [1, '#f39a2a']], { cx: '0%', cy: '50%', r: '100%' })), arc(R * 0.25, grc(svg, 'kern', 'r', [[0, '#ffffff'], [1, '#ffe486']], { cx: '0%', cy: '50%', r: '100%' })));
    this.st.append(sv('path', { d: `M${cx + R * Math.cos(-0.5)} ${cy + R * Math.sin(-0.5)}q30 -46 54 -8`, style: 'fill:none;stroke:#ff8a4a;stroke-width:5;opacity:.75;stroke-linecap:round' }));
    let s = 3; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; this.walk = [[0, 0]];
    for (let i = 0; i < 300; i++) { const p = this.walk[this.walk.length - 1], a = rnd() * TAU; this.walk.push([p[0] + 7 * Math.cos(a), p[1] + 7 * Math.sin(a)]); }
    this.cx = cx; this.cy = cy; this.R = R;
    this.D = diagramm(this.st, 270, 150, 154, 70, { x0: 0, x1: 1.1, y0: 3, y1: 7.5, xt: [0, 0.25, 0.7, 1], xf: v => v === 1 ? 'R' : de(v, 2), yt: [4, 5, 6, 7], yf: v => `10<tspan dy="-4" font-size="75%">${v}</tspan>`, yl: 'Temperatur in K' });
    let d = ''; [[0, 7.18], [0.25, 6.9], [0.5, 6.6], [0.7, 6.3], [0.85, 5.6], [0.98, 4.2], [1, 3.76], [1.01, 3.7], [1.03, 4.5], [1.06, 6.1], [1.1, 6.2]].forEach(([r, l], i) => d += (i ? 'L' : 'M') + this.D.X(r).toFixed(1) + ' ' + this.D.Y(l).toFixed(1));
    this.st.append(fl(d, AC.sun, 2));
    if (!o.fix) wahl(host, '', ['str', 'konv'], this.z, v => v === 'str' ? 'Strahlungszone' : 'Konvektionszone', v => { this.z = v; this.seen[v] = 1; });
    this.tick(0);
  }
  reveal() { this.rv = true; }
  tick(dt) {
    this.t += dt; const g = this.g, { cx, cy, R } = this; g.innerHTML = '';
    for (let k = -3; k <= 3; k++) { const a = k * 0.26, rm = R * 0.85, x = cx + rm * Math.cos(a), y = cy + rm * Math.sin(a), ph = this.t * 1.4 + k; g.append(ring(x, y, 17, 'rgba(255,240,200,.4)', 1.2, 'stroke-dasharray:6 5;stroke-dashoffset:' + (ph * 10).toFixed(1))); for (let j = 0; j < 2; j++) { const b = ph + j * Math.PI; g.append(dot(x + 17 * Math.cos(b), y + 17 * Math.sin(b), 3, Math.sin(b) < 0 ? '#fff1c0' : '#b8481a')); } }
    const n = Math.floor(this.t * 14) % 300; let d = '';
    for (let i = 0; i <= n; i++) { const p = this.walk[i], x = cx + R * 0.27 + Math.abs(p[0]) * 0.75, y = cy + p[1] * 0.5; d += (i ? 'L' : 'M') + clamp(x, cx + R * 0.26, cx + R * 0.69).toFixed(1) + ' ' + clamp(y, cy - 80, cy + 80).toFixed(1); }
    g.append(fl(d, '#fffbe6', 1.1, 'opacity:.8'));
    const hl = (r1, r2) => g.append(sv('path', { d: `M${cx} ${cy - r2}A${r2} ${r2} 0 0 1 ${cx} ${cy + r2}V${cy + r1}A${r1} ${r1} 0 0 0 ${cx} ${cy - r1}Z`, style: 'fill:none;stroke:#fff;stroke-width:2.4' }));
    if (this.z === 'str') hl(R * 0.25, R * 0.7); if (this.z === 'konv') hl(R * 0.7, R);
    if (this.z) g.append(sv('rect', { x: this.D.X(this.z === 'str' ? 0.25 : 0.7), y: 150, width: this.D.X(this.z === 'str' ? 0.7 : 1) - this.D.X(this.z === 'str' ? 0.25 : 0.7), height: 70, style: 'fill:#fff;opacity:.12' }));
    if (this.rv) {
      [['Kern · 15 Mio. K · Kernfusion', 0.12], ['Strahlungszone', 0.48], ['Konvektionszone', 0.86], ['Photosphäre · 5800 K', 1.0], ['Korona · über 1 Mio. K', 1.14]].forEach(([t, f], i) => { const y = 24 + i * 22, x = cx + R * f; g.append(fl(`M${x.toFixed(1)} ${cy - 10}L${x.toFixed(1)} ${y + 4}H262`, 'rgba(255,255,255,.45)', 1), tlab(266, y + 8, t, 't1', 'start')); });
    } else g.append(tlab(340, 60, 'Die Namen erscheinen', 't1'), tlab(340, 76, 'nach der Antwort.', 't1'));
  }
  fill() { this.all = 1; this.reveal(); }
  destroy() { this.svg.remove(); }
}

/* ---------- Sonnensturm: Plasmawolke trifft die Magnetosphäre der Erde ---------- */
class Sturm {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.p = o.fix ? 0.85 : -1; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Ausbruch auf der Sonne schleudert eine Plasmawolke zur Erde; das Magnetfeld der Erde lenkt die Teilchen ab, an den Polen leuchten Polarlichter; ein Satellit wird getroffen'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 240, 70, 37);
    sonnenscheibe(svg, this.st, -10, 118, 92, [[40, 10, 6], [52, 14, 4]], 0.6);
    this.lz = lcd(this.st, 16, 206, 126, 'ZEIT SEIT AUSBRUCH', '');
    if (!o.fix) { const row = el('div', { class: 'sc-row' }); host.append(row); benchBtn(row, 'Ausbruch auslösen', () => { this.p = 0; }); }
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, E = [340, 118]; g.innerHTML = '';
    if (this.p >= 0 && this.p < 1.5 && !this.o.fix) this.p += dt / 5;
    const hit = this.p >= 0.78; if (this.p >= 1) this.seen.cme = 1;
    const sq = hit ? 0.65 : 1;
    for (let k = 1; k <= 5; k++) { const r = 15 * k; g.append(sv('path', { d: `M${E[0]} ${E[1] - 10}C${E[0] - r * 1.3 * sq} ${E[1] - r * 1.7} ${E[0] - r * 1.3 * sq} ${E[1] + r * 1.7} ${E[0]} ${E[1] + 10}`, style: 'fill:none;stroke:#7f93d8;stroke-width:1;opacity:.6' }), sv('path', { d: `M${E[0]} ${E[1] - 10}C${E[0] + r * 3} ${E[1] - r * 1.5} ${E[0] + r * 3} ${E[1] + r * 1.5} ${E[0]} ${E[1] + 10}`, style: 'fill:none;stroke:#7f93d8;stroke-width:1;opacity:.6' })); }
    g.append(sv('path', { d: `M${E[0] - 78 * sq} ${E[1] - 92}Q${E[0] - 112 * sq} ${E[1]} ${E[0] - 78 * sq} ${E[1] + 92}`, style: 'fill:none;stroke:#9fb2e8;stroke-width:1.4;stroke-dasharray:5 4;opacity:.7' }));
    g.append(koerper(svg, E[0], E[1], 13, 'erde', 180), tlab(E[0] + 2, E[1] + 32, 'Erde', 't1'));
    const sat = [E[0] - 30, E[1] - 40]; g.append(sv('g', { transform: `translate(${sat[0]} ${sat[1]})` }, sv('rect', { x: -8, y: -2, width: 5, height: 4, style: `fill:${hit ? '#ff6b5e' : '#3f6fd8'}` }), sv('rect', { x: 3, y: -2, width: 5, height: 4, style: `fill:${hit ? '#ff6b5e' : '#3f6fd8'}` }), sv('rect', { x: -3, y: -3, width: 6, height: 6, style: `fill:${gr(svg, 'metall')}` })), tlab(sat[0] - 14, sat[1] - 8, 'Satellit', 't1', 'end'));
    if (this.p >= 0) {
      const x = 90 + this.p * 230, r = zufall(5);
      if (this.p < 1.3) for (let i = 0; i < 70; i++) { const a = (r() - 0.5) * 1.6, d = r() * (20 + this.p * 60), px = Math.min(x, E[0] - 70 * sq) + d * Math.cos(a) * 0.5 - 20, py = 118 + d * Math.sin(a) * 1.6; g.append(dot(px, py, 1.6, '#ffb36b', `opacity:${Math.max(0.15, 0.8 - this.p * 0.5).toFixed(2)}`)); }
      if (hit) { const glow = 0.6 + 0.4 * Math.sin(this.t * 8); [[-1, -1], [-1, 1]].forEach(([u, v]) => g.append(sv('path', { d: `M${E[0] - 10} ${E[1] + v * 11}q10 ${v * 7} 20 0`, style: `fill:none;stroke:${AC.gruen};stroke-width:5;opacity:${glow.toFixed(2)};filter:url(#${svg.id0}g)` }))); g.append(tlab(E[0], E[1] - 72, 'Polarlichter', 't1')); }
      this.lz.textContent = de(Math.min(this.p, 1) * 28, 0) + ' h';
    } else this.lz.textContent = '–';
    g.append(tlab(290, 250, this.p < 0 ? 'Löse einen Ausbruch aus.' : hit ? 'Das Magnetfeld lenkt die Teilchen ab.' : 'Eine Plasmawolke rast zur Erde …', 't1'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Spektroskop: Sonnenspektrum mit Fraunhoferlinien, Intensitätsverlauf, Laborspektrum ---------- */
const FRAUN = [[410, 'Hδ', 'H'], [434, 'Hγ', 'H'], [486, 'Hβ', 'H'], [517, 'Mg', 'Mg'], [527, 'Fe', 'Fe'], [589, 'Na', 'Na'], [656, 'Hα', 'H']];
class Spektrum {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.lab = o.lab || ''; this.last = null;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Spektroskop zerlegt das Sonnenlicht: Spektrum mit dunklen Linien, darunter der Intensitätsverlauf und das Leuchten eines Gases im Labor'); panel(svg, W, H);
    rainbow(svg, svg.id0 + 'rb', 400, 700); this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    /* Apparat: Fernrohr – Spalt – Linse – Gitter – Schirm */
    const y = 30; this.st.append(sonne(svg, 26, y, 9, 1.8), fl(`M36 ${y}H96`, AC.sun, 2, 'opacity:.7'), sv('rect', { x: 96, y: y - 12, width: 6, height: 24, style: `fill:${gr(svg, 'metall')}` }), fl(`M99 ${y - 2}v4`, '#fff', 1.4), tlab(99, y + 24, 'Spalt', 't1'));
    this.st.append(sv('ellipse', { cx: 150, cy: y, rx: 4, ry: 13, style: `fill:${gr(svg, 'glas')};stroke:#9fb2e8` }), tlab(150, y + 24, 'Linse', 't1'), sv('rect', { x: 196, y: y - 14, width: 5, height: 28, style: 'fill:#8f7fd0' }), tlab(198, y + 24, 'Gitter', 't1'));
    /* 1. Ordnung: alle Farben auf derselben Seite, Rot am weitesten außen; geradeaus das unzerlegte Licht */
    for (let l = 400; l <= 700; l += 20) this.st.append(fl(`M201 ${y}L310 ${(y + l * 0.036).toFixed(1)}`, wlCol(l), 1.2, 'opacity:.7'));
    this.st.append(fl(`M201 ${y}H310`, '#fff6d0', 2, 'opacity:.7'));
    this.st.append(fl(`M102 ${y}H196`, '#fff6d0', 2, 'opacity:.7'), sv('rect', { x: 310, y: y - 10, width: 6, height: 42, style: 'fill:#eef1f8' }), tlab(322, y + 14, 'Schirm', 't1', 'start'));
    const X = this.X = l => 30 + (l - 400) / 300 * 380;
    this.st.append(sv('text', { x: 410, y: 72, class: 't1', 'text-anchor': 'end', style: 'font-size:10.5px', text: 'Sonnenlicht' }), sv('rect', { x: 30, y: 76, width: 380, height: 34, rx: 3, style: `fill:url(#${svg.id0}rb)` }));
    FRAUN.forEach(([l, n]) => this.st.append(sv('rect', { x: (X(l) - 1.6).toFixed(1), y: 76, width: n === 'Hα' || n === 'Na' ? 3.4 : 2.4, height: 34, style: 'fill:#05070f' })));
    /* Intensitätsverlauf */
    let d = ''; for (let l = 400; l <= 700; l += 1) { let I = 0.6 + 0.35 * Math.exp(-Math.pow((l - 520) / 170, 2)); FRAUN.forEach(([c, n]) => { const w = n === 'Hα' || n === 'Na' ? 2.2 : 1.6; I -= (n === 'Hα' || n === 'Na' ? 0.5 : 0.4) * Math.exp(-Math.pow((l - c) / w, 2)); }); d += (d ? 'L' : 'M') + X(l).toFixed(1) + ' ' + (170 - I * 50).toFixed(1); }
    this.st.append(sv('rect', { x: 30, y: 114, width: 380, height: 60, style: 'fill:#0a1430;stroke:#2a3766' }), fl(d, '#f4f7ff', 1.4), sv('text', { x: 406, y: 126, class: 't1', 'text-anchor': 'end', style: 'font-size:10px', text: 'Intensität' }));
    [400, 500, 600, 700].forEach(l => this.st.append(sv('text', { x: X(l), y: 186, class: 't1', 'text-anchor': 'middle', style: 'font-size:10px', text: l + ' nm' })));
    this.st.append(sv('rect', { x: 30, y: 206, width: 380, height: 30, rx: 3, style: 'fill:#05070f;stroke:#31406f' }));
    if (!o.fix) wahl(host, '', ['H', 'Na'], this.lab, v => v === 'H' ? 'Wasserstoff' : 'Natrium', v => { this.lab = v; this.seen[v] = 1; });
    this.tick(0);
  }
  tick() {
    if (this.last === this.lab) return; this.last = this.lab;
    const g = this.g, X = this.X; g.innerHTML = '';
    g.append(sv('text', { x: 30, y: 202, class: 't1', style: 'font-size:10.5px', text: this.lab ? (this.lab === 'H' ? 'Wasserstoff im Labor' : 'Natrium im Labor') : 'Labor: ein Gas wählen' }));
    if (this.o.namen) FRAUN.forEach(([l, n]) => g.append(sv('text', { x: X(l), y: 74, class: 't1', 'text-anchor': 'middle', style: 'font-size:9.5px;fill:#c8d2ea', text: n })));
    if (this.lab) FRAUN.filter(f => f[2] === this.lab).forEach(([l]) => g.append(sv('rect', { x: (X(l) - 1.6).toFixed(1), y: 206, width: 3.2, height: 30, style: `fill:${wlCol(l)};filter:url(#${this.svg.id0}g)` }), fl(`M${X(l).toFixed(1)} 110V206`, '#ffffff', 0.8, 'stroke-dasharray:2 3;opacity:.6')));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Strahlung eines heißen Körpers: Planck-Kurve, Wien, Stefan-Boltzmann ---------- */
class Planck {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.T = o.T || 4000; this.last = null;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Spektrum eines heißen Körpers mit der Kurve der Sonne zum Vergleich; mit steigender Temperatur wandert das Maximum zu kürzeren Wellenlängen, und die abgestrahlte Leistung wächst stark'); panel(svg, W, H);
    rainbow(svg, svg.id0 + 'rb', 380, 750); this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    this.D = diagramm(this.st, 40, 34, 236, 170, { x0: 0, x1: 2000, y0: 0, y1: 1.05, xt: [0, 500, 1000, 1500, 2000], yt: [], xl: 'Wellenlänge in nm', yl: 'Strahlung je Wellenlänge (Maximum = 1)' });
    this.st.append(sv('rect', { x: this.D.X(380), y: 34, width: this.D.X(750) - this.D.X(380), height: 170, style: `fill:url(#${svg.id0}rb);opacity:.18` }));
    this.lt = lcd(this.st, 300, 132, 124, 'λ BEIM MAXIMUM', ''); this.lp = lcd(this.st, 300, 180, 124, 'LEISTUNG JE m² (SONNE = 1)', '');
    if (!o.fix) slide(host, 'Temperatur', { min: 2500, max: 12000, step: 100, val: this.T, fmt: v => tz(v) + ' K', on: v => { this.T = v; if (Math.abs(v - 5800) <= 100) this.seen.t58 = 1; if (v >= 11000) this.seen.hot = 1; if (v <= 3000) this.seen.kalt = 1; this.seen.d = 1; } });
    this.tick(0);
  }
  tick(dt) {
    this.tw = (this.tw || 0) + dt; const key = this.T + '|' + Math.floor(this.tw * 4); if (key === this.last) return; this.last = key;
    const g = this.g, svg = this.svg, T = this.T, D = this.D; g.innerHTML = '';
    const B = (l, TT) => 1 / (Math.pow(l, 5) * (Math.exp(1.4388e7 / (l * TT)) - 1));
    const kurve = TT => { const lm = 2.898e6 / TT, bm = B(lm, TT); let d = '', a = `M${D.X(60)} ${D.Y(0)}`; for (let l = 60; l <= 2000; l += 10) { const p = D.X(l).toFixed(1) + ' ' + D.Y(B(l, TT) / bm).toFixed(1); d += (d ? 'L' : 'M') + p; a += 'L' + p; } return [d, a + `L${D.X(2000)} ${D.Y(0)}Z`, lm]; };
    const [ds] = kurve(5800), [d, a, lm] = kurve(T);
    g.append(sv('path', { d: a, style: `fill:${bbCol(T)};opacity:.16` }), fl(ds, AC.sun, 1.2, 'stroke-dasharray:4 3;opacity:.7'), fl(d, '#f4f7ff', 2.4));
    g.append(fl(`M${D.X(lm).toFixed(1)} ${D.Y(0)}V${D.Y(1)}`, AC.sun, 1.4, 'stroke-dasharray:3 3'));
    g.append(tlab(270, 52, 'gestrichelt: Sonne', 't1', 'end'));
    const f = Math.pow(T / 5800, 4), pul = 1 + 0.03 * Math.sin(this.tw * 5);
    g.append(sv('circle', { cx: 362, cy: 66, r: 46 * pul, style: `fill:${bbCol(T)};opacity:.12` }), sv('circle', { cx: 362, cy: 66, r: 34, style: `fill:${grc(svg, 'pk' + Math.round(T / 100), 'r', [[0, '#ffffff'], [0.6, bbCol(T)], [1, bbCol(T * 0.8)]], { cx: '42%', cy: '40%' })}` }), tlab(362, 120, `${tz(T)} K`, 't2'));
    this.lt.innerHTML = Math.round(lm) + ' nm'; this.lp.textContent = de(f, f < 10 ? 2 : 0) + '-fach';
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Strahlungsgleichgewicht: Temperatur stellt sich ein; Lebenszone ---------- */
class Gleich {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.r = o.r || 1; this.t = 0; this.T = 278 / Math.sqrt(this.r); this.verl = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Planet ohne Atmosphäre in wählbarem Abstand von der Sonne: Sonnenlicht fällt auf seine Querschnittsfläche, Wärmestrahlung geht nach allen Seiten; seine Temperatur stellt sich ein'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 150, 50, 41);
    this.X = r => 40 + Math.log(r / 0.25) / Math.log(16) * 360;
    const y = 200, X = this.X;
    this.st.append(sv('rect', { x: X(0.56), y: y - 12, width: X(1.04) - X(0.56), height: 24, rx: 4, style: `fill:${AC.gruen};opacity:.22` }), fl(`M40 ${y}H400`, AC.ink, 1.3));
    [0.25, 0.5, 1, 2, 4].forEach(r => this.st.append(fl(`M${X(r).toFixed(1)} ${y - 4}v8`, AC.ink, 1.2), tlab(X(r), y + 20, de(r, r < 1 ? 2 : 0) + ' AE', 't1')));
    [['Venus', 0.72, 'venus'], ['Erde', 1, 'erde'], ['Mars', 1.52, 'mars']].forEach(([n, r, k]) => this.st.append(koerper(svg, X(r), y, 3.4, k, 180), tlab(X(r), y - 16, n, 't1')));
    this.st.append(tlab(220, 246, 'Grün: flüssiges Wasser möglich (ohne Atmosphäre gerechnet)', 't1'));
    this.lt = lcd(this.st, 312, 18, 114, 'TEMPERATUR', '');
    if (!o.fix) slide(host, 'Abstand', { min: 0.25, max: 4, step: 0.05, val: this.r, fmt: v => de(v, 2) + ' AE', on: v => { this.r = v; if (v >= 3.95) this.seen.r4 = 1; if (v <= 0.3) this.seen.r025 = 1; this.seen.d = 1; } });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, Teq = 278 / Math.sqrt(this.r); g.innerHTML = '';
    this.T += (Teq - this.T) * Math.min(1, dt * 1.6); const T = this.T;
    const px = 160, py = 82, R = 24;
    g.append(sonne(svg, -6, py, 40, 1.6));
    for (let k = -3; k <= 3; k++) { const off = (this.t * 60) % 20; for (let j = 0; j < 5; j++) { const x = 50 + j * 20 + off; if (x < px - R - 4) g.append(fl(`M${x} ${py + k * 7}h10`, AC.sun, 2, 'opacity:.75')); } }
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + 0.3, s = (this.t * 0.9 + k * 0.13) % 1, r0 = R + 4 + s * 28; g.append(sv('path', { d: `M${(px + r0 * Math.cos(a)).toFixed(1)} ${(py + r0 * Math.sin(a)).toFixed(1)}l${(5 * Math.cos(a + 0.5)).toFixed(1)} ${(5 * Math.sin(a + 0.5)).toFixed(1)}l${(5 * Math.cos(a - 0.5)).toFixed(1)} ${(5 * Math.sin(a - 0.5)).toFixed(1)}`, style: `fill:none;stroke:#ff8a7a;stroke-width:1.6;opacity:${(1 - s).toFixed(2)}` })); }
    const c1 = T < 273 ? '#e8f4ff' : T > 373 ? '#d9925a' : '#3d8fd8', c2 = T < 273 ? '#9fc4e8' : T > 373 ? '#8a4a2a' : '#1f5aa8';
    g.append(sv('circle', { cx: px, cy: py, r: R, style: `fill:${grc(svg, 'pl' + c1, 'r', [[0, c1], [1, c2]], { cx: '35%', cy: '35%' })}` }));
    if (T >= 273 && T <= 373) g.append(sv('path', { d: `M${px - 12} ${py - 8}q8 -8 16 -2q4 8 -6 10q-10 2 -10 -8Z`, style: 'fill:#4fae6a;opacity:.85' }));
    g.append(sv('circle', { cx: px, cy: py, r: R + 0.2, style: `fill:${gr(svg, 'schatten')}` }));
    g.append(tlab(px - 60, 30, 'aufgenommen: Querschnitt π R²', 't1'), tlab(px - 30, py + 64, 'abgestrahlt: ganze Oberfläche 4π R²', 't1'));
    /* Thermometer */
    const tx = 246, ty0 = 30, th = 110, f = clamp((T - 100) / 500, 0, 1);
    g.append(sv('rect', { x: tx - 5, y: ty0, width: 10, height: th, rx: 5, style: 'fill:#eef1f8;stroke:#8392bd' }), sv('rect', { x: tx - 3, y: ty0 + th - f * th, width: 6, height: f * th, rx: 3, style: `fill:${AC.rot}` }), dot(tx, ty0 + th + 6, 8, AC.rot));
    [[273, '0 °C'], [373, '100 °C']].forEach(([k, n]) => { const yy = ty0 + th - (k - 100) / 500 * th; g.append(fl(`M${tx + 6} ${yy}h6`, '#c8d2ea', 1), tlab(tx + 14, yy + 4, n, 't1', 'start')); });
    const zu = !this.auf && (this.o.zu || (this.o.frage && Math.abs(this.r - this.o.frage) < 0.04)); this.lt.textContent = (zu ? '?' : Math.round(T)) + ' K';
    g.append(tlab(369, 78, T < 273 ? 'Wasser gefriert' : T > 373 ? 'Wasser verdampft' : 'Wasser bleibt flüssig', 't1'), tlab(369, 96, Math.abs(T - Teq) > 2 ? 'Temperatur stellt sich ein …' : 'im Gleichgewicht', 't1'));
    g.append(fl(`M${this.X(this.r).toFixed(1)} 174V206`, c1, 3));
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ===== Bilder Kapitel 4 (überarbeitet 08.12.2026): Parallaxe, Dopplereffekt, Helligkeit, Spektralklassen, HRD, Sternentwicklung, Doppelsterne, Gravitationswellen, Transit ===== */

/* ---------- Parallaxe: Erde auf ihrer Bahn, Blick durchs Teleskop, Messkurve über ein Jahr ---------- */
class Parallaxe {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.m = o.m != null ? o.m : 3; this.lo = this.m; this.hi = this.m; this.mess = {};
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Die Erde auf ihrer Bahn um die Sonne; ein naher Stern erscheint im Teleskop im Lauf eines Jahres vor verschiedenen fernen Sternen; unten rechts die gemessene Verschiebung'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    this.st.append(sv('rect', { x: 14, y: 14, width: 212, height: 22, rx: 4, style: `fill:${gr(svg, 'nacht')}` })); himmel(this.st, 16, 16, 208, 18, 40, 5); this.st.append(tlab(14, 48, 'sehr ferne Sterne', 't1', 'start'));
    this.st.append(sv('circle', { cx: 330, cy: 78, r: 62, style: `fill:${gr(svg, 'nacht')};stroke:${gr(svg, 'metall')};stroke-width:5` })); himmel(this.st, 278, 26, 104, 104, 0, 1);
    [[-36, -28], [26, -38], [42, 16], [-20, 36], [6, 6], [-48, 8], [28, 42], [-8, -46], [48, -12]].forEach(([x, y]) => this.st.append(leucht(svg, 330 + x, 78 + y, 1.2, '#dfe9ff')));
    this.st.append(fl('M268 78h8M384 78h8M330 16v8M330 132v8', '#8f9cc0', 1), tlab(330, 156, 'Blick durchs Teleskop', 't1'));
    this.D = diagramm(this.st, 262, 176, 162, 54, { x0: 0, x1: 12, y0: -1.2, y1: 1.2, xt: [0, 3, 6, 9, 12], xf: v => ['Jan', 'Apr', 'Juli', 'Okt', 'Jan'][v / 3], yt: [] });
    this.st.append(sv('text', { x: 262, y: 172, class: 't1', style: 'font-size:10px', text: 'gemessene Verschiebung' }));
    if (!o.fix) slide(host, 'Monat', { min: 0, max: 12, step: 0.25, val: this.m, fmt: v => ['Jan.', 'Feb.', 'März', 'April', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.', 'Jan.'][Math.round(v)], on: v => { this.m = v; this.lo = Math.min(this.lo, v); this.hi = Math.max(this.hi, v); if (this.hi - this.lo >= 5.5) this.seen.jahr = 1; } });
    this.tick(0);
  }
  tick() {
    const g = this.g, svg = this.svg, S = [120, 186], rE = 58, St = [120, 76], a = this.m / 12 * TAU; g.innerHTML = '';
    g.append(sv('ellipse', { cx: S[0], cy: S[1], rx: rE, ry: rE * 0.4, style: 'fill:none;stroke:#3a5a9a;stroke-width:1.3;stroke-dasharray:3 4' }), sonne(svg, S[0], S[1], 9, 1.9));
    const E = [S[0] + rE * Math.cos(a), S[1] - rE * 0.4 * Math.sin(a)], dx = St[0] - E[0], dy = St[1] - E[1], k = (25 - E[1]) / dy;
    g.append(fl(`M${E[0].toFixed(1)} ${E[1].toFixed(1)}L${(E[0] + dx * k).toFixed(1)} 25`, AC.vio, 1.2, 'stroke-dasharray:4 3'), fl(`M${S[0]} ${S[1]}L${St[0]} ${St[1]}`, '#7d89ad', 1, 'stroke-dasharray:2 3'));
    g.append(leucht(svg, St[0], St[1], 3.4, '#ffe8b0'), tlab(St[0] + 12, St[1] + 4, 'naher Stern', 't1', 'start'));
    g.append(koerper(svg, E[0], E[1], 7, 'erde', Math.atan2(S[1] - E[1], S[0] - E[0]) / RAD), tlab(E[0] + (E[1] < S[1] - 8 ? 0 : 0), E[1] < S[1] ? E[1] - 12 : E[1] + 20, 'Erde', 't1'));
    g.append(fl(`M${S[0] - rE} 244H${S[0] + rE}`, AC.sun, 1.3), tlab(S[0], 240, '2 AE', 't1'));
    const off = -(E[0] - S[0]) / rE; this.mess[this.m] = off;
    g.append(fl('M296 64H364', '#ffe8b0', 0.8, 'stroke-dasharray:2 3;opacity:.5'), leucht(svg, 330 + off * 32, 64, 3, '#ffe8b0'));
    Object.entries(this.mess).forEach(([m, v]) => g.append(dot(this.D.X(+m), this.D.Y(v), 2.4, '#ffe8b0')));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Dopplereffekt: Wellenfronten eines bewegten Sterns, verschobene Spektrallinie ---------- */
class Doppler {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.v = o.v || 0; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Stern bewegt sich auf uns zu oder von uns weg; seine Wellenfronten liegen in Bewegungsrichtung dichter; unten die Spektrallinie im Vergleich zum Laborwert'); panel(svg, W, H);
    rainbow(svg, svg.id0 + 'rb', 560, 640); this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 140, 50, 43);
    this.st.append(sv('defs', {}, sv('clipPath', { id: svg.id0 + 'w' }, sv('rect', { x: 10, y: 10, width: 420, height: 142 }))));
    this.st.append(fernrohr(svg, 34, 66, 0.55, 0), tlab(34, 104, 'Erde', 't1'));
    this.lv = lcd(this.st, 312, 158, 114, 'RADIALGESCHWINDIGKEIT', ''); this.ll = lcd(this.st, 312, 204, 114, 'VERSCHIEBUNG Δλ', '');
    const X = this.X = l => 20 + (l - 560) / 80 * 280;
    this.st.append(sv('rect', { x: 20, y: 172, width: 280, height: 36, rx: 3, style: `fill:url(#${svg.id0}rb)` }), fl(`M${X(600)} 166V214`, '#ffffff', 1.2, 'stroke-dasharray:3 3'), tlab(X(600), 228, 'Laborwert 600 nm', 't1'), tlab(20, 248, '560 nm', 't1', 'start'), tlab(300, 248, '640 nm', 't1', 'end'));
    if (!o.fix) slide(host, 'Tempo', { min: -100, max: 100, step: 5, val: this.v, fmt: v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' km/s', on: v => { this.v = v; if (v >= 40) this.seen.rot = 1; if (v <= -40) this.seen.blau = 1; } });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, v = this.v, sx = 240, sy = 80, u = v / 100 * 0.6, c = 60; g.innerHTML = '';
    const w = sv('g', { 'clip-path': `url(#${svg.id0}w)` }); g.append(w);
    for (let i = 0; i < 9; i++) { const age = ((this.t % 0.5) + i * 0.5), r = age * c, x = sx - u * c * age; w.append(sv('circle', { cx: x.toFixed(1), cy: sy, r: r.toFixed(1), style: `fill:none;stroke:${v > 0 ? '#ff8a7a' : v < 0 ? '#7fb8ff' : '#e6eeff'};stroke-width:1.4;opacity:${Math.max(0, 0.8 - age * 0.16).toFixed(2)}` })); }
    w.append(leucht(svg, sx, sy, 6, '#fff1c8'));
    if (v !== 0) pfeil(w, sx + (v > 0 ? 16 : -16), sy + 26, sx + (v > 0 ? 16 + v * 0.45 : -16 + v * 0.45), sy + 26, v > 0 ? AC.rot : AC.blau, 3);
    g.append(sv('text', { x: 220, y: 30, class: 't1', 'text-anchor': 'middle', style: 'paint-order:stroke;stroke:#0c1530;stroke-width:4px', text: !this.auf ? '' : v > 0 ? 'Der Stern entfernt sich: Wellen bei uns gedehnt.' : v < 0 ? 'Der Stern kommt näher: Wellen bei uns gestaucht.' : 'Der Stern ruht relativ zu uns.' }));
    const sh = 600 * v / 300000, xs = this.X(600 + sh * 100);
    g.append(sv('rect', { x: (xs - 2).toFixed(1), y: 172, width: 4, height: 36, style: 'fill:#05070f' }), tlab(160, 162, 'im Bild 100-fach vergrößert', 't1'));
    this.lv.textContent = (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' km/s'; this.ll.textContent = (sh >= 0 ? '+' : '−') + de(Math.abs(sh), 2) + ' nm';
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Scheinbare Helligkeit in wachsender Entfernung; Messgerät am Teleskop ---------- */
class Ferne {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.u = o.u != null ? o.u : 1; this.M = o.M != null ? o.M : 3; this.mess = {};
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Stern in wählbarer Entfernung; ein Messgerät am Teleskop zeigt seine scheinbare Helligkeit; rechts unten der Zusammenhang mit der Entfernung'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 130, 60, 47);
    this.st.append(fernrohr(svg, 30, 92, 0.6, 0));
    [1, 10, 100, 1000].forEach(d => { const x = 80 + Math.log10(d) / 3 * 330; this.st.append(fl(`M${x} 128v8`, AC.ink, 1.2), tlab(x, 150, d + ' pc', 't1')); });
    this.st.append(fl('M80 132H410', AC.ink, 1.2));
    this.lm = lcd(this.st, 16, 168, 112, 'SCHEINBARE HELL. m', ''); this.la = lcd(this.st, 16, 214, 112, 'ABSOLUTE HELL. M', '');
    this.D = diagramm(this.st, 172, 170, 250, 60, { x0: 0, x1: 3, y0: this.M + 16, y1: this.M - 1, xt: [0, 1, 2, 3], xf: v => ['1', '10', '100', '1000'][v] + ' pc', yt: [this.M, this.M + 5, this.M + 10, this.M + 15], yf: v => de(v, 0), yl: 'm' });
    let d = ''; for (let u = 0; u <= 3.001; u += 0.1) d += (d ? 'L' : 'M') + this.D.X(u).toFixed(1) + ' ' + this.D.Y(this.M + 5 * (u - 1)).toFixed(1); this.st.append(fl(d, '#5d6fa6', 1, 'stroke-dasharray:3 3'));
    if (!o.fix) slide(host, 'Entfernung', { min: 0, max: 3, step: 0.05, val: this.u, fmt: v => { const dd = Math.pow(10, v); return (dd < 100 ? de(dd, dd < 10 ? 1 : 0) : Math.round(dd / 10) * 10) + ' pc'; }, on: v => { this.u = v; if (Math.abs(v - 2) < 0.03) this.seen.d100 = 1; this.seen.d = 1; } });
    this.tick(0);
  }
  tick() {
    const g = this.g, svg = this.svg, d = Math.pow(10, this.u), m = this.M + 5 * Math.log10(d / 10), f = Math.pow(10, -0.4 * (m - this.M)); g.innerHTML = '';
    const x = 80 + this.u / 3 * 330;
    g.append(sv('path', { d: `M58 92L${x} ${92 - 6 - 10 * Math.pow(f, 0.2)}V${92 + 6 + 10 * Math.pow(f, 0.2)}Z`, style: `fill:#ffe8b0;opacity:${(0.05 + 0.18 * Math.pow(f, 0.3)).toFixed(2)}` }));
    g.append(leucht(svg, x, 92, 1.4 + 5 * Math.pow(f, 0.25), '#ffe8b0'));
    this.mess[this.u.toFixed(2)] = m; Object.entries(this.mess).forEach(([u, mm]) => g.append(dot(this.D.X(+u), this.D.Y(mm), 2.4, AC.sun)));
    this.lm.textContent = de(m, 1); this.la.textContent = de(this.M, 1);
    g.append(tlab(220, 30, 'M: so hell, wie der Stern aus 10 pc erschiene · größere Zahl = schwächer', 't1'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Spektralklassen: Sterne, typische Spektren, Temperaturen ---------- */
const KL = [['O', 40000, 'He'], ['B', 20000, 'He, H'], ['A', 9000, 'H sehr stark'], ['F', 7000, 'H, Ca'], ['G', 5800, 'Ca, Metalle'], ['K', 4500, 'Metalle'], ['M', 3200, 'Moleküle']];
class Klassen {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.rv = !o.verdeckt; this.t = 0; this.last = null;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Sterne der sieben Spektralklassen mit Farbe, typischem Spektrum und Oberflächentemperatur'); panel(svg, W, H);
    rainbow(svg, svg.id0 + 'rb', 400, 700); this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    const lines = { O: [[468, 1], [541, 1]], B: [[447, 2], [486, 1.5], [434, 1.5], [656, 1.5]], A: [[410, 3], [434, 3.5], [486, 4], [656, 4]], F: [[434, 2.5], [486, 2.5], [656, 2.5], [430, 2], [527, 1]], G: [[430, 2.5], [486, 1.5], [517, 1.5], [527, 1.5], [589, 1.5], [656, 1.5], [440, 1], [495, 1], [540, 1]], K: [[422, 2], [430, 2], [517, 2], [527, 2], [589, 2], [450, 1], [470, 1], [500, 1], [560, 1], [610, 1]], M: [[476, 6], [517, 6], [545, 6], [585, 7], [616, 8], [665, 8], [422, 2]] };
    KL.forEach(([k, T], i) => {
      const y = 22 + i * 32, X = l => 140 + (l - 400) / 300 * 210;
      this.st.append(sv('circle', { cx: 46, cy: y + 10, r: 11, style: `fill:${grc(svg, 'k' + k, 'r', [[0, '#ffffff'], [0.55, bbCol(T)], [1, bbCol(T * 0.75)]], { cx: '40%', cy: '38%' })}` }));
      this.st.append(sv('rect', { x: 140, y: y, width: 210, height: 20, rx: 2, style: `fill:url(#${svg.id0}rb);opacity:${(0.55 + 0.45 * Math.min(1, T / 9000)).toFixed(2)}` }));
      lines[k].forEach(([l, w]) => this.st.append(sv('rect', { x: (X(l) - w / 2).toFixed(1), y, width: w, height: 20, style: 'fill:#05070f;opacity:.85' })));
      this.st.append(tlab(358, y + 14, tz(T) + ' K', 't1', 'start'));
    });
    this.st.append(tlab(245, 254, 'Spektren mit den typischen dunklen Linien', 't1'));
    this.tick(0);
  }
  reveal() { this.rv = true; }
  tick() {
    if (this.last === this.rv) return; this.last = this.rv; const g = this.g; g.innerHTML = '';
    KL.forEach(([k, T, n], i) => { const y = 22 + i * 32; g.append(tlab(16, y + 16, this.rv ? k : '?', 't2'), sv('text', { x: 64, y: y + 14, class: 't1', style: 'font-size:9.5px', text: this.rv ? n : '' })); });
    if (this.rv) g.append(ring(46, 22 + 4 * 32 + 10, 15, AC.sun, 1.8), tlab(16, 254, 'Gold: die Sonne (G2)', 't1', 'start'));
  }
  fill() { this.all = 1; this.reveal(); }
  destroy() { this.svg.remove(); }
}

/* ---------- Hertzsprung-Russell-Diagramm mit Radiuslinien; Sternhaufen und ihr Alter ---------- */
class HRD {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.grp = o.grp || ''; this.age = o.age || 7; this.m = o.m || 'gr'; this.last = null;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Hertzsprung-Russell-Diagramm: Leuchtkraft gegen Oberflächentemperatur, mit Linien gleichen Radius'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    const r = zufall(17); this.stars = [];
    for (let i = 0; i < 110; i++) { const M = Math.pow(10, -0.6 + r() * 1.9); this.stars.push({ g: 'h', T: 5800 * Math.pow(M, 0.55) * (0.94 + r() * 0.12), L: Math.pow(M, 3.5) * (0.7 + r() * 0.6) }); }
    for (let i = 0; i < 20; i++) this.stars.push({ g: 'r', T: 3500 + r() * 1600, L: Math.pow(10, 1.6 + r() * 1.4) });
    for (let i = 0; i < 7; i++) this.stars.push({ g: 'u', T: 3500 + r() * 18000, L: Math.pow(10, 4.4 + r() * 1.2) });
    for (let i = 0; i < 14; i++) this.stars.push({ g: 'w', T: 7000 + r() * 16000, L: Math.pow(10, -3.6 + r() * 1.4) });
    const X = this.X = T => 60 + (Math.log10(40000) - Math.log10(T)) / (Math.log10(40000) - Math.log10(2500)) * 350, Y = this.Y = L => 222 - (Math.log10(L) + 4) / 10.5 * 196;
    this.st.append(sv('rect', { x: 60, y: 26, width: 350, height: 196, style: 'fill:#081130;stroke:#2a3766' }));
    [0.01, 1, 100].forEach(R => { let d = ''; for (let T = 2500; T <= 40000; T *= 1.05) { const L = R * R * Math.pow(T / 5800, 4); if (L > 1e-4 && L < 2e6) d += (d ? 'L' : 'M') + X(T).toFixed(1) + ' ' + Y(L).toFixed(1); } this.st.append(fl(d, '#3a4a78', 1, 'stroke-dasharray:4 4')); const T0 = R === 100 ? (this.m === 'haufen' ? 21000 : 9000) : 37500, L0 = R * R * Math.pow(T0 / 5800, 4), x0 = X(T0).toFixed(1), y0 = (Y(L0) + (R === 100 ? 11 : -4)).toFixed(1); this.st.append(sv('text', { x: x0, y: y0, class: 't1', transform: `rotate(14.4 ${x0} ${y0})`, style: 'font-size:9.5px;fill:#c3cbef', text: R === 1 ? '1 Sonnenradius' : R === 100 ? '100 Sonnenradien' : '1/100 Sonnenradius' })); });
    [40000, 20000, 10000, 5000, 2500].forEach(T => this.st.append(fl(`M${X(T).toFixed(1)} 222v5`, AC.ink, 1.2), tlab(X(T), 237, tz(T), 't1')));
    ['O', 'B', 'A', 'F', 'G', 'K', 'M'].forEach((k, i) => this.st.append(tlab(X([35000, 16000, 9000, 7000, 5600, 4400, 3100][i]), 20, k, 't1')));
    [-4, -2, 0, 2, 4, 6].forEach(e => this.st.append(fl(`M55 ${Y(Math.pow(10, e)).toFixed(1)}h5`, AC.ink, 1.2), sv('text', { x: 52, y: Y(Math.pow(10, e)) + 4, class: 't1', 'text-anchor': 'end', style: 'font-size:10px', html: e === 0 ? '1' : `10<tspan dy="-4" font-size="75%">${e}</tspan>` })));
    this.st.append(tlab(236, 250, 'Oberflächentemperatur in K (heiß links)', 't1'), sv('text', { x: 16, y: 124, class: 't1', 'text-anchor': 'middle', transform: 'rotate(-90 16 124)', style: 'font-size:10.5px', text: 'Leuchtkraft (Sonne = 1)' }));
    if (!o.fix && this.m === 'gr') wahl(host, '', ['h', 'r', 'w'], this.grp, v => ({ h: 'Hauptreihe', r: 'Riesen', w: 'Weiße Zwerge' })[v], v => { this.grp = v; this.seen[v] = 1; });
    if (!o.fix && this.m === 'haufen') slide(host, 'Alter', { min: 6.5, max: 10, step: 0.05, val: this.age, fmt: v => { const a = Math.pow(10, v); return a >= 1e9 ? de(a / 1e9, 1) + ' Mrd. J.' : Math.round(a / 1e6) + ' Mio. J.'; }, on: v => { this.age = v; this.seen.alt = 1; if (v >= 8.4 && v <= 8.6) this.seen.a300 = 1; } });
    this.tick(0);
  }
  tick() {
    const key = this.grp + '|' + this.age + '|' + this.m; if (key === this.last) return; this.last = key;
    const g = this.g, svg = this.svg, X = this.X, Y = this.Y; g.innerHTML = '';
    if (this.m === 'gr') {
      this.stars.forEach(s => { const on = !this.grp || this.grp === s.g || (this.grp === 'r' && s.g === 'u'), R = Math.sqrt(s.L) / Math.pow(s.T / 5800, 2), rr = clamp(1.4 + Math.log10(R + 1) * 2.2, 1.2, 6); g.append(sv('circle', { cx: X(s.T).toFixed(1), cy: Y(s.L).toFixed(1), r: rr.toFixed(1), style: `fill:${bbCol(s.T)};opacity:${on ? 0.95 : 0.15}` })); });
      const lab = { h: ['Hauptreihe', 200, 118], r: ['Riesen und Überriesen', 320, 52], w: ['Weiße Zwerge', 130, 196] };
      if (this.grp) { const [t, x, y] = lab[this.grp]; g.append(sv('text', { x, y, class: 't2', 'text-anchor': 'middle', style: 'paint-order:stroke;stroke:#081130;stroke-width:4px', text: t })); }
      g.append(ring(X(5800), Y(1), 6, AC.sun, 1.8), sv('text', { x: X(5800) + 8, y: Y(1) - 10, class: 't1', style: 'paint-order:stroke;stroke:#081130;stroke-width:3px', text: 'Sonne' }));
    } else {
      const age = Math.pow(10, this.age), Mto = Math.pow(1e10 / age, 1 / 2.5), r = zufall(29);
      for (let i = 0; i < 140; i++) {
        const M = Math.pow(10, -0.3 + r() * 1.6), T = 5800 * Math.pow(M, 0.55), L = Math.pow(M, 3.5), a = r(), b = r(), c = r();
        if (M <= Mto) g.append(sv('circle', { cx: X(T * (0.96 + a * 0.08)).toFixed(1), cy: Y(L * (0.8 + b * 0.4)).toFixed(1), r: 2.2, style: `fill:${bbCol(T)}` }));
        else if (M <= Mto * 1.25) g.append(sv('circle', { cx: X(3600 + a * 1500).toFixed(1), cy: Y(L * (1.5 + b)).toFixed(1), r: 3.4, style: `fill:${bbCol(4000)}` }));
        else if (M <= 8 && c < 0.3) g.append(sv('circle', { cx: X(9000 + a * 15000).toFixed(1), cy: Y(Math.pow(10, -3 + b * 1.2)).toFixed(1), r: 1.8, style: 'fill:#cfe0ff' }));
      }
      g.append(fl(`M60 ${Y(Math.pow(Mto, 3.5)).toFixed(1)}H410`, AC.gruen, 1.2, 'stroke-dasharray:4 4'), sv('text', { x: 404, y: Math.max(39, Y(Math.pow(Mto, 3.5)) - 21), class: 't1', 'text-anchor': 'end', style: 'fill:#6fe3b0;paint-order:stroke;stroke:#081130;stroke-width:3px', text: this.auf ? `Abknickpunkt: ${de(Mto, 1)} Sonnenmassen` : '' }));
    }
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Kreislauf der Materie: Lebenslauf eines Sterns je nach Masse ---------- */
function stadium(svg, g, k, x, y, t, gross) {
  if (k === 0) { g.append(sv('ellipse', { cx: x, cy: y, rx: 26, ry: 15, style: `fill:${gr(svg, 'nebel')}` }), sv('ellipse', { cx: x + 6, cy: y - 3, rx: 14, ry: 8, style: 'fill:rgba(40,20,60,.6)' })); }
  if (k === 1) { g.append(sv('ellipse', { cx: x, cy: y, rx: 22, ry: 5, style: 'fill:#c96a3a;opacity:.5' }), leucht(svg, x, y, 4.5, '#ffb36b'), fl(`M${x} ${y - 6}V${y - 22}M${x} ${y + 6}V${y + 22}`, '#9fd0ff', 2, 'opacity:.7')); }
  if (k === 2) g.append(sv('circle', { cx: x, cy: y, r: gross ? 12 : 9, style: `fill:${grc(svg, 'hs' + (gross ? 'b' : 'g'), 'r', [[0, '#ffffff'], [0.6, gross ? '#cfe0ff' : '#ffe8a0'], [1, gross ? '#7fa8ff' : '#ffb43c']], { cx: '40%', cy: '38%' })};filter:url(#${svg.id0}g)` }));
  if (k === 3) { const r = (gross ? 22 : 18) * (1 + 0.04 * Math.sin(t * 3)); g.append(sv('circle', { cx: x, cy: y, r, style: `fill:${grc(svg, 'rr', 'r', [[0, '#ffd2a0'], [0.6, '#ff7a3a'], [1, '#9a2a10']], { cx: '40%', cy: '38%' })}` })); const z = zufall(3); for (let i = 0; i < 8; i++) g.append(sv('circle', { cx: x + (z() - 0.5) * r * 1.2, cy: y + (z() - 0.5) * r * 1.2, r: 2 + z() * 3, style: 'fill:#ffb070;opacity:.35' })); }
  if (k === 4) { if (gross) { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t, L = 14 + 8 * Math.sin(t * 5 + i); g.append(fl(`M${x} ${y}L${(x + L * Math.cos(a)).toFixed(1)} ${(y + L * Math.sin(a)).toFixed(1)}`, '#fff4b0', 2)); } g.append(leucht(svg, x, y, 6, '#fff4b0')); } else { g.append(sv('ellipse', { cx: x, cy: y, rx: 18, ry: 14, style: 'fill:none;stroke:#6fe3b0;stroke-width:5;opacity:.6' }), sv('ellipse', { cx: x, cy: y, rx: 12, ry: 9, style: 'fill:none;stroke:#ff7aa8;stroke-width:3;opacity:.5' }), leucht(svg, x, y, 1.6, '#ffffff')); } }
  if (k === 5) { if (gross) { g.append(sv('ellipse', { cx: x, cy: y, rx: 18, ry: 5, style: 'fill:none;stroke:#ffb36b;stroke-width:3;opacity:.8' }), dot(x, y, 6, '#05070f', 'stroke:#ffb36b;stroke-width:1')); const a = t * 4; g.append(fl(`M${x} ${y}l${(16 * Math.cos(a)).toFixed(1)} ${(-18).toFixed(1)}`, '#9fd0ff', 1.6, 'opacity:.6')); } else g.append(leucht(svg, x, y, 2.6, '#e6f0ff')); }
}
class Kreislauf {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.M = o.M || 1; this.t = 0; this.rv = !o.verdeckt;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Der Kreislauf der Materie: Gaswolke, Protostern, Hauptreihenstern, Riese, dann Planetarischer Nebel oder Supernova; von dort gelangt angereichertes Gas in neue Gaswolken, übrig bleibt der Rest des Sterns'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 240, 80, 53);
    if (!o.fix) wahl(host, '', [1, 20], this.M, v => v === 1 ? 'wie die Sonne' : '20 Sonnenmassen', v => { this.M = v; this.seen['m' + v] = 1; });
    this.tick(0);
  }
  reveal() { this.rv = true; }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, gross = this.M > 8; g.innerHTML = '';
    const st = gross ? ['Gaswolke', 'Protostern', 'Hauptreihenstern', 'Roter Überriese', 'Supernova', 'Neutronenstern|oder Schwarzes Loch'] : ['Gaswolke', 'Protostern', 'Hauptreihenstern', 'Roter Riese', 'Planetarischer Nebel', 'Weißer Zwerg'];
    const cx = 220, cy = 132, n = 6, cur = Math.floor(this.t / 1.8) % n;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + i * TAU / n, b = a + TAU / n, x = cx + 150 * Math.cos(a), y = cy + 80 * Math.sin(a), x2 = cx + 150 * Math.cos(b), y2 = cy + 80 * Math.sin(b);
      /* das Gas mit neuen Elementen kommt aus Nebel oder Supernova (i = 4), nicht vom Sternrest */
      if (i === n - 1) g.append(fl('M113 150Q126 100 192 64', AC.gruen, 1.6, 'stroke-dasharray:4 3'), fl('M185 64.1L192 64L188.1 69.8', AC.gruen, 1.6));
      else g.append(fl(`M${(x + (x2 - x) * 0.25).toFixed(1)} ${(y + (y2 - y) * 0.25).toFixed(1)}L${(x + (x2 - x) * 0.75).toFixed(1)} ${(y + (y2 - y) * 0.75).toFixed(1)}`, '#5d6fa6', 1.6));
      const s = sv('g', { style: `opacity:${i === cur ? 1 : 0.6}` }); stadium(svg, s, i, x, y, this.t, gross); g.append(s);
      if (i === cur) g.append(ring(x, y, 30, AC.sun, 1.4, 'opacity:.7'));
      if (this.rv) st[i].split('|').forEach((z, k) => g.append(sv('text', { x, y: y + (y > cy ? 36 : -36 - (st[i].includes('|') ? 13 : 0)) + k * 13, class: 't1', 'text-anchor': 'middle', style: 'paint-order:stroke;stroke:#0c1530;stroke-width:3px', text: z })));
    }
    if (!this.rv) g.append(tlab(cx, cy - 6, 'Die Namen erscheinen', 't1'), tlab(cx, cy + 12, 'nach der Antwort.', 't1'));
    else g.append(tlab(cx, cy - 6, gross ? 'Lebensdauer: einige Mio. Jahre' : 'Lebensdauer: rund 10 Mrd. Jahre', 't1'), tlab(cx, cy + 12, 'Grün: Gas mit neuen Elementen', 't1'));
  }
  fill() { this.all = 1; this.reveal(); }
  destroy() { this.svg.remove(); }
}

/* ---------- Doppelstern: Bahnen um den Schwerpunkt und Radialgeschwindigkeitskurven ---------- */
class Doppel {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.q = o.q || 1; this.t = 0; this.kurve = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Zwei Sterne umkreisen ihren gemeinsamen Schwerpunkt; rechts ihre gemessenen Geschwindigkeiten zu uns hin und von uns weg'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 230, 240, 60, 59);
    this.D = diagramm(this.st, 262, 40, 164, 150, { x0: 0, x1: 2, y0: -1.1, y1: 1.1, xt: [0, 1, 2], xf: v => v + ' T', yt: [-1, 0, 1], yf: v => v > 0 ? 'weg' : v < 0 ? 'zu uns' : '0', yl: 'Radialgeschwindigkeit' });
    if (!o.fix) slide(host, 'Masse von A', { min: 1, max: 4, step: 0.5, val: this.q, fmt: v => de(v, 1) + ' × B', on: v => { this.q = v; this.kurve = []; if (v >= 3) this.seen.m = 1; } });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, a = 140, cx = 124, cy = 128, ph = this.t * 0.9, r1 = a / (1 + this.q), r2 = a - r1; g.innerHTML = '';
    const A = [cx + r1 * Math.cos(ph), cy + r1 * 0.42 * Math.sin(ph)], B = [cx - r2 * Math.cos(ph), cy - r2 * 0.42 * Math.sin(ph)];
    g.append(sv('ellipse', { cx, cy, rx: r1, ry: r1 * 0.42, style: 'fill:none;stroke:#6f8fd8;stroke-width:1.2' }), sv('ellipse', { cx, cy, rx: r2, ry: r2 * 0.42, style: 'fill:none;stroke:#d89a6f;stroke-width:1.2;stroke-dasharray:3 4' }));
    g.append(fl(`M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${B[0].toFixed(1)} ${B[1].toFixed(1)}`, '#7d89ad', 1, 'stroke-dasharray:2 3'), fl(`M${cx - 5} ${cy - 5}l10 10M${cx + 5} ${cy - 5}l-10 10`, AC.gruen, 2));
    const front = Math.sin(ph) > 0, dA = leucht(svg, A[0], A[1], 6 + this.q * 1.6, '#cfe0ff'), dB = leucht(svg, B[0], B[1], 6, '#ffc98a');
    if (front) g.append(dB, dA); else g.append(dA, dB);
    g.append(tlab(A[0], A[1] - 18 - this.q * 2, 'A', 't2'), tlab(B[0], B[1] - 18, 'B', 't2'), tlab(cx, 236, 'Grünes Kreuz: Schwerpunkt', 't1'));
    const vA = -Math.cos(ph) / (1 + this.q) * 2, vB = Math.cos(ph) * this.q / (1 + this.q) * 2, tt = (ph / TAU) % 2;
    this.kurve.push([tt, vA * 0.5, vB * 0.5]); if (this.kurve.length > 400) this.kurve.shift();
    let da = '', db = '', last = null; this.kurve.forEach(([x, a1, b1]) => { const jump = last != null && x < last; da += (da && !jump ? 'L' : 'M') + this.D.X(x).toFixed(1) + ' ' + this.D.Y(a1).toFixed(1); db += (db && !jump ? 'L' : 'M') + this.D.X(x).toFixed(1) + ' ' + this.D.Y(b1).toFixed(1); last = x; });
    g.append(fl(da, '#9fc4ff', 1.8), fl(db, '#ffb36b', 1.8), tlab(426, 218, 'blau: A · orange: B', 't1', 'end'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Gravitationswellen: verschmelzende Schwarze Löcher, gekrümmtes Raumgitter, Detektor ---------- */
class Welle {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Zwei Schwarze Löcher umkreisen sich immer schneller und verschmelzen; Gravitationswellen laufen als Wellen im Raumgitter nach außen; ein Detektor mit zwei Armen misst das Signal'); panel(svg, W, H);
    this.g = sv('g'); svg.append(this.g); this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, T = 7, t = this.t % (T + 2.5), p = Math.min(1, t / T), cx = 116, cy = 118; g.innerHTML = '';
    if (t > T) this.seen.merge = 1;
    const r = 34 * Math.pow(1 - p, 0.5) + 0.5, ph = 2 * Math.PI * 9 * (1 - Math.pow(1 - p, 0.62)) / 0.62 * 0.6, amp = 2 + 7 * Math.pow(p, 2), k = 0.13 + 0.12 * p;
    for (let j = 0; j <= 14; j++) { let d1 = '', d2 = ''; for (let i = 0; i <= 28; i++) { const x0 = 10 + i * 8, y0 = 30 + j * 13; let dx = x0 - cx, dy = (y0 - cy) * 1.6, R = Math.hypot(dx, dy) + 1; const w = t > T + 1.5 ? 0 : amp * Math.sin(R * k - (ph * 2)) * Math.min(1, 30 / R); const dep = 12 * 40 / (R + 30); d1 += (i ? 'L' : 'M') + (x0 + dx / R * w).toFixed(1) + ' ' + (y0 + dy / R * w / 1.6 + dep * 0.25).toFixed(1); } g.append(fl(d1, '#2f4a8a', 0.8)); }
    for (let i = 0; i <= 28; i += 2) { let d = ''; for (let j = 0; j <= 14; j++) { const x0 = 10 + i * 8, y0 = 30 + j * 13; let dx = x0 - cx, dy = (y0 - cy) * 1.6, R = Math.hypot(dx, dy) + 1; const w = t > T + 1.5 ? 0 : amp * Math.sin(R * k - (ph * 2)) * Math.min(1, 30 / R), dep = 12 * 40 / (R + 30); d += (j ? 'L' : 'M') + (x0 + dx / R * w).toFixed(1) + ' ' + (y0 + dy / R * w / 1.6 + dep * 0.25).toFixed(1); } g.append(fl(d, '#2f4a8a', 0.8)); }
    const bh = (x, y) => g.append(sv('circle', { cx: x, cy: y, r: 13, style: 'fill:#ffb36b;opacity:.18' }), sv('ellipse', { cx: x, cy: y, rx: 12, ry: 4, style: 'fill:none;stroke:#ffb36b;stroke-width:2;opacity:.8' }), dot(x, y, 7, '#000'));
    if (t <= T) { bh(cx + r * Math.cos(ph), cy + r * Math.sin(ph) * 0.45); bh(cx - r * Math.cos(ph), cy - r * Math.sin(ph) * 0.45); }
    else { if (t < T + 0.6) g.append(sv('circle', { cx, cy, r: 40 * (t - T) / 0.6, style: `fill:${gr(svg, 'heiss')};opacity:${(1 - (t - T) / 0.6).toFixed(2)}` })); bh(cx, cy); }
    /* Detektor */
    const s = t <= T ? Math.sin(ph * 2) * amp / 9 : 0, dx0 = 276, dy0 = 106;
    g.append(sv('rect', { x: 246, y: 18, width: 180, height: 118, rx: 8, style: 'fill:#0f1b40;stroke:#31406f' }), tlab(336, 34, 'Detektor (Arme 4 km lang)', 't1'));
    g.append(fl(`M${dx0} ${dy0}H${dx0 + 110 + s * 8}`, AC.blau, 3), fl(`M${dx0} ${dy0}V${dy0 - 56 + s * 8}`, AC.blau, 3), sv('rect', { x: dx0 - 6, y: dy0 - 6, width: 12, height: 12, style: `fill:${gr(svg, 'metall')}` }), dot(dx0 + 110 + s * 8, dy0, 4, '#c8d2ea'), dot(dx0, dy0 - 56 + s * 8, 4, '#c8d2ea'));
    g.append(tlab(336, 128, 'Armlängen schwanken (übertrieben)', 't1'));
    const x0 = 246, x1 = 426, y0 = 196; let d = '';
    for (let i = 0; i <= 180; i++) { const u = i / 180 * Math.min(1, t / T); const f = 1 - Math.pow(1 - u, 0.62), A = 4 + 26 * Math.pow(u, 3); d += (i ? 'L' : 'M') + (x0 + u * (x1 - x0)).toFixed(1) + ' ' + (y0 - A * Math.sin(f * 60)).toFixed(1); }
    g.append(sv('rect', { x: 246, y: 150, width: 180, height: 90, rx: 6, style: 'fill:#04130c;stroke:#1c4a34' }), fl(`M${x0} ${y0}H${x1}`, '#0f3524', 1), fl(d, '#7dffb0', 1.5), sv('text', { x: 252, y: 162, style: 'font:600 9px var(--f-body);fill:#7da88e', text: 'GEMESSENES SIGNAL' }));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Transit: Planet vor seinem Stern; Messpunkte der Lichtkurve ---------- */
class Transit {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.k = o.k || 0.2; this.t = 0; this.pkt = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Planet zieht vor seinem Stern vorbei; ein Teleskop misst die Helligkeit des Sterns, die Messpunkte bilden die Lichtkurve mit einem Einbruch'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 136, 50, 61);
    sonnenscheibe(svg, this.st, 220, 74, 56, [], 0.5);
    this.D = diagramm(this.st, 60, 158, 300, 72, { x0: 0, x1: 1, y0: 0.9, y1: 1.01, xt: [], yt: [0.9, 0.95, 1], yf: v => Math.round(v * 100) + ' %', yl: 'gemessene Helligkeit', xl: 'Zeit' });
    this.le = lcd(this.st, 366, 186, 62, 'EINBRUCH', '');
    if (!o.fix) slide(host, 'Planet', { min: 0.05, max: 0.3, step: 0.01, val: this.k, fmt: v => de(v, 2) + ' · R<sub>S</sub>'.replace(/<[^>]+>/g, ''), on: v => { this.k = v; this.pkt = []; if (Math.abs(v - 0.1) < 0.006) this.seen.k10 = 1; } });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, R = 56, cx = 220, cy = 74, rp = this.k * R, u = (this.t % 6) / 6, px = cx - 170 + u * 340; g.innerHTML = '';
    if (u < 0.01) this.pkt = [];
    g.append(sv('circle', { cx: px, cy: cy + 8, r: rp + 1.6, style: 'fill:#9fd0ff;opacity:.25' }), dot(px, cy + 8, rp, '#06091a'));
    const dep = this.k * this.k, ov = Math.abs(px - cx) < R - rp ? 1 : Math.abs(px - cx) < R + rp ? (R + rp - Math.abs(px - cx)) / (2 * rp) : 0;
    const z = zufall(Math.floor(this.t * 10)); if (!this.pkt.length || u - this.pkt[this.pkt.length - 1][0] > 0.012) this.pkt.push([u, 1 - dep * ov + (z() - 0.5) * 0.004]);
    this.pkt.forEach(([x, y]) => g.append(dot(this.D.X(x), this.D.Y(clamp(y, 0.9, 1.01)), 1.8, AC.gruen)));
    this.le.textContent = de(dep * 100, dep < 0.01 ? 2 : 1) + ' %';
    g.append(sv('path', { d: 'M388 40l18 -10l4 8l-18 10Z', style: `fill:${gr(this.svg, 'metall')}` }), fl('M396 46l-6 26M400 44l6 28', '#8f9cc0', 1.6), tlab(398, 94, 'Teleskop', 't1'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ===== Bilder Kapitel 5 (überarbeitet 08.12.2026): Fenster der Atmosphäre, Milchstraße, Zentrum, Rotationskurve, Cepheiden, Rotverschiebung, Ausdehnung, Hintergrundstrahlung ===== */

/* Spiralgalaxie aus Lichtpunkten: x, y Mitte, r Radius, k Neigung (1 = von oben), w Drehwinkel */
function galaxie(svg, g, x, y, r, k = 0.45, w = -20, seed = 9, rot = 0, n = 220) {
  const z = zufall(seed), gg = sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w})` });
  gg.append(sv('ellipse', { rx: r, ry: r * k, style: `fill:${grc(svg, 'gal', 'r', [[0, 'rgba(255,236,190,.55)'], [0.35, 'rgba(200,215,255,.22)'], [1, 'rgba(120,150,230,0)']])}` }));
  for (let i = 0; i < n; i++) { const arm = i % 2, t = z() * 3.2, rr = r * 0.12 * Math.exp(0.6 * t) * (0.9 + z() * 0.2), a = t * 1.15 + arm * Math.PI + (z() - 0.5) * 0.45 + rot; if (rr > r) continue; const inner = rr < r * 0.3; gg.append(sv('circle', { cx: (rr * Math.cos(a)).toFixed(1), cy: (rr * k * Math.sin(a)).toFixed(1), r: (0.4 + z() * 0.8) * Math.max(0.6, r / 60), style: `fill:${inner ? '#ffe8b8' : z() > 0.8 ? '#ff9ac0' : '#cfe0ff'};opacity:${(0.45 + z() * 0.5).toFixed(2)}` })); }
  gg.append(sv('ellipse', { rx: r * 0.16, ry: r * 0.16 * Math.max(k, 0.5), style: 'fill:#fff4d6;opacity:.85' }));
  g.append(gg); return gg;
}