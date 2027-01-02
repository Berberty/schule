'use strict';/*teil*/

/* ---------- Fenster der Atmosphäre: Strahlung dringt verschieden tief ein ---------- */
class Fenster {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.u = o.u != null ? o.u : -6.3; this.last = null;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Querschnitt durch die Lufthülle mit Höhenskala: Gammastrahlung, Röntgenstrahlung und UV werden hoch oben verschluckt, Licht und Radiowellen erreichen die Teleskope am Boden'); panel(svg, W, H);
    rainbow(svg, svg.id0 + 'rb', 400, 700); this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    const Y = this.Y = h => 186 - h * 1.6;
    this.st.append(sv('rect', { x: 40, y: 12, width: 256, height: 174, style: `fill:${grc(svg, 'luft', 'l', [[0, '#050a1c'], [0.55, '#14275a'], [1, '#3a6fb8']], { x1: 0, y1: 0, x2: 0, y2: 1 })}` }));
    himmel(this.st, 40, 12, 256, 60, 40, 71);
    this.st.append(sv('rect', { x: 40, y: Y(30), width: 256, height: Y(20) - Y(30), style: 'fill:#8fd0ff;opacity:.12' }), sv('text', { x: 292, y: Y(25) + 4, class: 't1', 'text-anchor': 'end', style: 'font-size:9.5px;fill:#bfe3ff', text: 'Ozonschicht' }));
    this.st.append(fl(`M40 ${Y(12)}H296`, '#9fb2e8', 0.8, 'stroke-dasharray:3 4;opacity:.6'), sv('text', { x: 292, y: Y(12) - 3, class: 't1', 'text-anchor': 'end', style: 'font-size:9.5px', text: 'Wolken, Wasserdampf' }));
    [0, 20, 40, 60, 80, 100].forEach(h => this.st.append(fl(`M36 ${Y(h)}h4`, AC.ink, 1), sv('text', { x: 33, y: Y(h) + 3.5, class: 't1', 'text-anchor': 'end', style: 'font-size:9.5px', text: h })));
    this.st.append(sv('text', { x: 12, y: 99, class: 't1', 'text-anchor': 'middle', transform: 'rotate(-90 12 99)', style: 'font-size:10px', text: 'Höhe in km' }));
    this.st.append(sv('path', { d: 'M40 186Q90 178 140 184T240 182T296 184V196H40Z', style: 'fill:#1d3a2a' }), fernrohr(svg, 120, 158, 0.6, -90), schuessel(svg, 236, 170, 0.62, 0));
    this.st.append(sv('g', { transform: `translate(250 ${Y(100) + 8})` }, sv('rect', { x: -9, y: -2.5, width: 7, height: 5, style: 'fill:#3f6fd8' }), sv('rect', { x: 2, y: -2.5, width: 7, height: 5, style: 'fill:#3f6fd8' }), sv('rect', { x: -2.5, y: -4, width: 5, height: 8, style: `fill:${gr(svg, 'metall')}` })), sv('text', { x: 238, y: Y(100) + 12, class: 't1', 'text-anchor': 'end', style: 'font-size:9.5px', text: 'Weltraumteleskop' }));
    this.B = [['Gamma', -11.5], ['Röntgen', -9.5], ['UV', -7.2], ['Licht', -6.3], ['Infrarot', -4.6], ['Mikrow.', -2.6], ['Radio', -0.3]];
    this.lw = lcd(this.st, 310, 18, 116, 'WELLENLÄNGE', ''); this.lh = lcd(this.st, 310, 64, 116, 'VERSCHLUCKT IN', '');
    /* Durchlässigkeit über alle Wellenlängen */
    const X = this.X = u => 40 + (u + 12) / 13 * 386; let d = `M${X(-12)} 248`; for (let u = -12; u <= 1.001; u += 0.05) d += `L${X(u).toFixed(1)} ${(248 - this.durch(u) * 34).toFixed(1)}`; d += `L${X(1)} 248Z`;
    this.st.append(sv('rect', { x: 40, y: 212, width: 386, height: 36, style: 'fill:#0a1430;stroke:#2a3766' }), sv('path', { d, style: `fill:${AC.blau};opacity:.35` }), sv('rect', { x: X(-6.4), y: 212, width: X(-6.15) - X(-6.4), height: 36, style: `fill:url(#${svg.id0}rb);opacity:.8` }), sv('text', { x: 44, y: 224, class: 't1', style: 'font-size:9.5px', text: 'Anteil, der den Boden erreicht' }));
    this.B.forEach(([n, u]) => this.st.append(sv('text', { x: X(u), y: 208, class: 't1', 'text-anchor': 'middle', style: 'font-size:9.5px', text: n })));
    if (!o.fix) slide(host, 'Wellenlänge', { min: -12, max: 1, step: 0.1, val: this.u, fmt: v => this.fmt(v), on: v => { this.u = v; this.seen.d = 1; if (v < -8.5) this.seen.kurz = 1; if (v > -2) this.seen.radio = 1; } });
    this.tick(0);
  }
  fmt(v) { const l = Math.pow(10, v); return l < 1e-9 ? de(l * 1e12, 0) + ' pm' : l < 1e-6 ? de(l * 1e9, 0) + ' nm' : l < 1e-3 ? de(l * 1e6, 0) + ' µm' : l < 1 ? de(l * 1e3, 0) + ' mm' : de(l, 0) + ' m'; }
  durch(u) { if (u < -6.53) return 0; if (u < -6.12) return 0.9; if (u < -5.3) return 0.35 * (1 + Math.sin(u * 9)) / 2; if (u < -3.3) return 0.08; if (u < -2) return 0.5 * (u + 3.3) / 1.3; return 0.95; }
  hoehe(u) { if (this.durch(u) > 0.6) return 0; if (u < -9) return 45 + (u + 12) * 8; if (u < -7.5) return 70; if (u < -6.53) return 28; return 10; }
  tick(dt) {
    this.tw = (this.tw || 0) + dt; const key = this.u + '|' + Math.floor(this.tw * 8); if (key === this.last) return; this.last = key;
    const g = this.g, Y = this.Y; g.innerHTML = '';
    this.B.forEach(([n, u], i) => { const x = 58 + i * 32, h = this.hoehe(u), y1 = Y(h); g.append(fl(`M${x} 14V${y1}`, '#c8d2ea', 1, 'opacity:.22')); });
    const u = this.u, h = this.hoehe(u), teil = h > 0 && (u > -6.12 && u < -4.65 || u > -3.3), x = 58 + clamp((u + 11.5) / 11.2, 0, 1) * 192, c = u > -6.42 && u < -6.12 ? wlCol(Math.pow(10, u) * 1e9) : u < -6.42 ? '#d9b8ff' : '#ffb39a', y1 = Y(h);
    const L = clamp(6 + (u + 12) * 1.6, 4, 26), ph = this.tw * 30; let d = '';
    for (let yy = 14; yy <= y1; yy += 1) d += (d ? 'L' : 'M') + (x + 5 * Math.sin((yy - ph) / L * TAU)).toFixed(1) + ' ' + yy;
    g.append(fl(d, c, 2.2));
    if (h > 0) g.append(sv('circle', { cx: x, cy: y1, r: 7 + 2 * Math.sin(this.tw * 8), style: `fill:${c};opacity:.35;filter:url(#${this.svg.id0}g)` }), sv('text', { x: x + 12, y: y1 + 4, class: 't1', style: 'font-size:10px;paint-order:stroke;stroke:#0c1530;stroke-width:3px', text: teil ? 'zum Teil' : 'verschluckt' }));
    else g.append(sv('path', { d: `M${x - 6} 176l6 9l6 -9`, style: `fill:${c}` }));
    g.append(fl(`M${this.X(u).toFixed(1)} 212V248`, '#ffffff', 2));
    this.lw.textContent = this.fmt(u); this.lh.textContent = h > 0 ? 'rund ' + Math.round(h) + ' km' : 'erreicht Boden';
    (teil ? ['Teilweise von', 'hohen Bergen aus', 'zu beobachten'] : [h > 0 ? 'Nur aus dem Weltraum' : 'Vom Boden aus', 'zu beobachten']).forEach((z, i) => g.append(tlab(368, 140 + 16 * i, z, 't1')));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Die Milchstraße von oben, von der Seite und als Band am Nachthimmel ---------- */
class Milch {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.m = o.m || 'oben'; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Die Milchstraße: von oben eine Spirale mit der Sonne weit außen, von der Seite eine flache Scheibe mit Staubband, Zentralbereich und Halo mit Kugelsternhaufen'); panel(svg, W, H);
    this.g = sv('g'); svg.append(this.g);
    const r = zufall(23); this.K = []; for (let i = 0; i < 30; i++) { const a = r() * TAU, q = 40 + r() * 70; this.K.push([q * Math.cos(a) * 1.6, q * Math.sin(a) * 0.9]); }
    if (!o.fix) wahl(host, '', ['oben', 'seite'], this.m, v => v === 'oben' ? 'von oben' : 'von der Seite', v => { this.m = v; this.seen[v] = 1; });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const svg = this.svg; if (this.lm === this.m && Math.floor(this.t * 6) === this.lt) return; this.lm = this.m; this.lt = Math.floor(this.t * 6);
    const g = this.g, cx = 200, cy = 118; g.innerHTML = ''; himmel(g, 10, 10, 420, 240, 90, 13);
    if (this.m === 'oben') {
      const rot = -this.t * 0.04;
      galaxie(svg, g, cx, cy, 112, 0.92, 0, 23, rot, 900);
      for (let k = 0; k < 2; k++) { let d = ''; for (let t = 0.6; t < 3.1; t += 0.05) { const rr = 112 * 0.12 * Math.exp(0.6 * t), a = t * 1.15 + k * Math.PI + rot - 0.25; d += (d ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * 0.92 * Math.sin(a)).toFixed(1); } g.append(fl(d, '#3a2a30', 2.4, 'opacity:.55')); }
      const rs = 62, sa = 0.9 + rot * 0.9, sx = cx + rs * Math.cos(sa), sy = cy + rs * 0.92 * Math.sin(sa);
      g.append(sv('ellipse', { cx, cy, rx: rs, ry: rs * 0.92, style: 'fill:none;stroke:#ffc94a;stroke-width:1;stroke-dasharray:3 4;opacity:.7' }), ring(sx, sy, 6, AC.sun, 1.6), dot(sx, sy, 2.4, AC.sun), sv('text', { x: sx + 10, y: sy + 4, class: 't1', style: 'paint-order:stroke;stroke:#0c1530;stroke-width:3px', text: 'Sonne' }));
      g.append(fl(`M${cx - 106} 246H${cx + 106}`, AC.ink, 1.4), fl(`M${cx - 106} 242v8M${cx + 106} 242v8`, AC.ink, 1.4), tlab(cx + 112, 250, '100 000 Lj', 't1', 'start'));
      g.append(tlab(372, 30, 'Blick von oben', 't2'), tlab(372, 48, '(nur als Zeichnung möglich)', 't1'));
    } else {
      this.K.forEach(([x, y]) => g.append(leucht(svg, cx + x, cy + y, 1.2, '#ffd9a0')));
      g.append(sv('ellipse', { cx, cy, rx: 190, ry: 110, style: 'fill:none;stroke:#7d89ad;stroke-width:1;stroke-dasharray:3 5' }), sv('text', { x: cx + 130, y: cy - 92, class: 't1', 'text-anchor': 'middle', text: 'Halo mit Kugelsternhaufen' }));
      g.append(sv('ellipse', { cx, cy, rx: 170, ry: 12, style: `fill:${grc(svg, 'disk', 'r', [[0, 'rgba(255,240,210,.95)'], [0.4, 'rgba(200,215,255,.6)'], [1, 'rgba(120,150,230,0)']])}` }), sv('ellipse', { cx, cy, rx: 42, ry: 26, style: `fill:${grc(svg, 'bulge', 'r', [[0, '#fff6dc'], [0.6, 'rgba(255,220,160,.7)'], [1, 'rgba(255,200,140,0)']])}` }));
      g.append(sv('ellipse', { cx, cy: cy + 0.5, rx: 160, ry: 1.8, style: 'fill:#2a1a1a;opacity:.8' }));
      const sx = cx + 96; g.append(ring(sx, cy, 6, AC.sun, 1.6), dot(sx, cy, 2.2, AC.sun), tlab(sx, cy + 24, 'Sonne', 't1'), tlab(cx, cy - 32, 'Zentralbereich', 't1'), tlab(cx - 110, cy + 26, 'Scheibe, rund 1000 Lj dick', 't1'), tlab(cx - 110, cy - 14, 'Staubband', 't1'));
      g.append(fl(`M${cx} 162H${sx}`, AC.ink, 1.4), fl(`M${cx} 158v8M${sx} 158v8`, AC.ink, 1.4), tlab((cx + sx) / 2, 176, '26 000 Lj', 't1'));
      /* So sehen wir sie: Band am Himmel */
      const by = 214; g.append(sv('rect', { x: 14, y: 190, width: 412, height: 58, rx: 6, style: 'fill:#050a1c;stroke:#2a3766' }));
      g.append(sv('ellipse', { cx: 220, cy: by, rx: 200, ry: 12, style: `fill:${grc(svg, 'band', 'r', [[0, 'rgba(255,240,215,.55)'], [0.5, 'rgba(200,215,255,.2)'], [1, 'rgba(120,150,230,0)']])}` }), sv('ellipse', { cx: 220, cy: by + 1, rx: 150, ry: 1.6, style: 'fill:#1a1012;opacity:.7' }));
      const z = zufall(5); for (let i = 0; i < 260; i++) { const x = 18 + z() * 404, s = Math.exp(-Math.pow((x - 220) / 200, 2)), y = by + (z() - 0.5) * 22 * (0.4 + s); g.append(sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (0.3 + z() * 0.7).toFixed(2), style: `fill:#e6eeff;opacity:${(0.3 + 0.6 * s * z()).toFixed(2)}` })); }
      g.append(sv('path', { d: 'M14 248V238L60 230L90 236L130 226L170 234L220 228L270 236L320 230L380 236L426 232V248Z', style: 'fill:#06100b' }), sv('text', { x: 22, y: 202, class: 't1', style: 'font-size:9.5px', text: this.auf ? 'So sehen wir die Scheibe von innen: ein Lichtband am Nachthimmel' : 'Nachthimmel' }));
    }
  }
  reveal() { this.auf = 1; this.lm = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}