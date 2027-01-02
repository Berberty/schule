'use strict';/*teil*/

/* ---------- Das Zentrum der Milchstraße: Messpunkte der Sternbahnen um ein unsichtbares Objekt ---------- */
class Zentrum {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Infrarotaufnahmen des Zentrums der Milchstraße über viele Jahre: Die Positionen der Sterne bilden enge Ellipsen um einen unsichtbaren Punkt'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    this.st.append(sv('rect', { x: 14, y: 14, width: 236, height: 232, rx: 4, style: 'fill:#070b14;stroke:#31406f' })); himmel(this.st, 16, 16, 232, 228, 120, 9);
    const z = zufall(4); for (let i = 0; i < 7; i++) this.st.append(leucht(svg, 20 + z() * 224, 20 + z() * 220, 1 + z() * 1.6, '#ffd9b0'));
    for (let k = 0; k <= 4; k++) this.st.append(fl(`M${14 + k * 59} 14V246M14 ${14 + k * 58}H250`, '#16203f', 0.8));
    this.st.append(fl('M24 236h70', AC.ink, 1.4), tlab(59, 230, '1000 AE', 't1'), sv('text', { x: 244, y: 28, class: 't1', 'text-anchor': 'end', style: 'font-size:9.5px', text: 'Infrarotaufnahmen' }));
    this.O = [[0.88, 70, 33, 0.5, 16, '#cfe0ff', 'S2'], [0.55, 52, 44, 2.2, 10, '#ffe8b0', ''], [0.4, 90, 82, 4.0, 23, '#ffc98a', ''], [0.7, 40, 28, 1.2, 7, '#bfe0ff', '']];
    this.cx = 132; this.cy = 130;
    this.st.append(sv('rect', { x: 266, y: 18, width: 160, height: 128, rx: 8, style: 'fill:#0f1b40;stroke:#31406f' }), tlab(278, 40, 'Stern S2', 't2', 'start'), tlab(278, 64, 'große Halbachse', 't1', 'start'), tlab(414, 82, '1000 AE', 't2', 'end'), tlab(278, 104, 'Umlaufzeit', 't1', 'start'), tlab(414, 122, '16 Jahre', 't2', 'end'));
    this.ly = lcd(this.st, 266, 158, 160, 'BEOBACHTUNGSJAHR', '');
    this.tick(0);
  }
  pos(M, e, a, b, w) { let E = M; for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); const x = a * (Math.cos(E) - e), y = b * Math.sin(E); return [this.cx + x * Math.cos(w) - y * Math.sin(w), this.cy + x * Math.sin(w) + y * Math.cos(w)]; }
  tick(dt) {
    this.t += dt; const g = this.g, yr = (this.t * 1.6) % 32; g.innerHTML = '';
    this.O.forEach(([e, a, b, w, T, c, n]) => {
      const j0 = n ? 8 : 0; /* S2 war 2002 und 2018 dem Zentrum am nächsten */
      let d = ''; for (let k = 0; k <= 60; k++) { const p = this.pos(k / 60 * TAU, e, a, b, w); d += (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } g.append(fl(d, c, 0.8, 'opacity:.25;stroke-dasharray:2 3'));
      for (let j = 0; j <= Math.floor(yr); j++) { const p = this.pos(((j + j0) / T) * TAU, e, a, b, w); g.append(sv('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 2.3, style: `fill:none;stroke:${c};stroke-width:1.2;opacity:.8` })); }
      const p = this.pos(((yr + j0) / T) * TAU, e, a, b, w); g.append(leucht(this.svg, p[0], p[1], 2.4, c)); if (n) g.append(sv('text', { x: p[0] + 8, y: p[1] - 6, class: 't1', style: 'paint-order:stroke;stroke:#070b14;stroke-width:3px', text: n }));
    });
    g.append(ring(this.cx, this.cy, 5, '#ff8a7a', 1.4), sv('path', { d: `M${this.cx - 14} ${this.cy}h6M${this.cx + 8} ${this.cy}h6M${this.cx} ${this.cy - 14}v6M${this.cx} ${this.cy + 8}v6`, style: 'stroke:#ff8a7a;stroke-width:1.2' }));
    this.ly.textContent = String(1994 + Math.floor(yr));
    g.append(tlab(346, 222, 'Punkte: eine Messung je Jahr', 't1'), tlab(346, 240, 'Roter Kreis: nichts zu sehen', 't1'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Rotationskurve: Spektrograph am Spalt, Messpunkte und Erwartung ---------- */
class Rotation {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.m = o.m || 'erw'; this.t = 0; this.ang = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Eine Spiralgalaxie schräg von der Seite mit dem Spalt eines Spektrographen; daneben die gemessene Spektrallinie und die Rotationskurve mit Messpunkten und der Erwartung aus der sichtbaren Masse'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 210, 240, 50, 81);
    for (let i = 0; i < 6; i++) this.ang.push(i * 1.3);
    this.D = diagramm(this.st, 254, 28, 170, 150, { x0: 0, x1: 4.2, y0: 0, y1: 1.3, xt: [0, 1, 2, 3, 4], xf: v => v * 10 + '', yt: [0, 0.5, 1], yf: v => Math.round(v * 220) + '', xl: 'Abstand vom Zentrum in 1000 Lj', yl: 'Geschwindigkeit in km/s' });
    if (!o.fix) wahl(host, '', ['erw', 'mess'], this.m, v => v === 'erw' ? 'nur sichtbare Masse' : 'Messung', v => { this.m = v; this.seen[v] = 1; });
    this.tick(0);
  }
  v(r, mess) { return r < 1 ? r : mess ? 1 : 1 / Math.sqrt(r); }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, cx = 118, cy = 102, mess = this.m === 'mess' || this.o.beide; g.innerHTML = '';
    galaxie(svg, g, cx, cy, 98, 0.34, 0, 41, -this.t * 0.05, 420);
    [0.8, 1.6, 2.4, 3.2, 4.0].forEach((r, i) => { this.ang[i] -= dt * this.v(r, this.m === 'mess') / r * 1.1; g.append(leucht(svg, cx + r * 23 * Math.cos(this.ang[i]), cy + r * 7.8 * Math.sin(this.ang[i]), 1.6, '#ffffff')); });
    g.append(sv('rect', { x: cx - 104, y: cy - 3, width: 208, height: 6, style: 'fill:none;stroke:#7dffb0;stroke-width:1.2' }), tlab(cx, cy - 42, 'Spalt des Spektrographen', 't1'));
    /* Spektrallinie: Ort im Spalt gegen Verschiebung */
    const sy = 166; g.append(sv('rect', { x: 14, y: sy, width: 208, height: 76, rx: 3, style: `fill:${grc(svg, 'spk', 'l', [[0, '#7a1a10'], [0.5, '#d8401c'], [1, '#7a1a10']], { x1: 0, y1: 0, x2: 0, y2: 1 })}` }));
    let d = ''; for (let x = -100; x <= 100; x += 2) { const r = Math.abs(x) / 25, v = Math.sign(x) * this.v(r, this.m === 'mess' || this.o.beide); d += (d ? 'L' : 'M') + (cx + x).toFixed(1) + ' ' + (sy + 38 + v * 28).toFixed(1); }
    g.append(fl(`M14 ${sy + 38}H222`, '#ffffff', 0.6, 'stroke-dasharray:2 3;opacity:.5'), fl(d, '#120404', 3), sv('text', { x: 18, y: sy + 11, style: 'font:600 9px var(--f-body);fill:#ffd2c0', text: 'Hα-LINIE ENTLANG DES SPALTS' }), sv('text', { x: 18, y: sy + 72, style: 'font:600 9px var(--f-body);fill:#ffd2c0', text: 'unten: rotverschoben' }));
    const D = this.D; let d1 = ''; for (let r = 0; r <= 4.2; r += 0.05) d1 += (d1 ? 'L' : 'M') + D.X(r).toFixed(1) + ' ' + D.Y(this.v(r, false)).toFixed(1);
    g.append(fl(d1, AC.sun, 2, mess ? 'stroke-dasharray:5 4' : ''), sv('text', { x: D.X(3.2), y: D.Y(this.v(3.2, false)) + 16, class: 't1', 'text-anchor': 'middle', style: 'fill:#ffd27a', text: 'erwartet' }));
    if (mess) { const z = zufall(8); for (let r = 0.3; r <= 4.05; r += 0.25) { const v = this.v(r, true) + (z() - 0.5) * 0.06; g.append(fl(`M${D.X(r).toFixed(1)} ${D.Y(v - 0.05).toFixed(1)}V${D.Y(v + 0.05).toFixed(1)}`, AC.gruen, 1), dot(D.X(r), D.Y(v), 2.4, AC.gruen)); } g.append(sv('text', { x: D.X(3.2), y: D.Y(1) - 10, class: 't1', 'text-anchor': 'middle', style: `fill:${AC.gruen}`, text: 'gemessen' })); }
    g.append(tlab(339, 246, !this.auf ? '' : mess ? 'Außen laufen die Sterne zu schnell.' : 'Erwartung: außen langsamer', 't1'));
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Cepheiden: pulsierender Stern, gemessene Lichtkurve, Perioden-Leuchtkraft-Beziehung ---------- */
class Cepheide {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.P = o.P || 3; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein pulsierender Stern mit Messgerät, seine gemessene Lichtkurve und das Diagramm Periode gegen Leuchtkraft mit Messpunkten vieler Cepheiden'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 150, 130, 30, 91);
    this.LC = diagramm(this.st, 24, 160, 196, 70, { x0: 0, x1: 2, y0: -1.3, y1: 1.3, xt: [0, 1, 2], xf: v => v + ' P', yt: [], yl: 'Helligkeit' });
    this.PL = diagramm(this.st, 268, 28, 156, 150, { x0: 0, x1: 2, y0: 2, y1: 5, xt: [0, 1, 2], xf: v => ['1', '10', '100'][v], yt: [2, 3, 4, 5], yf: v => `10<tspan dy="-4" font-size="75%">${v}</tspan>`, xl: 'Periode in Tagen', yl: 'Leuchtkraft (Sonne = 1)' });
    const z = zufall(12); for (let i = 0; i < 26; i++) { const lp = 0.1 + z() * 1.8; this.st.append(dot(this.PL.X(lp), this.PL.Y(2.4 + 1.15 * lp + (z() - 0.5) * 0.25), 2.2, '#8fa3d8', 'opacity:.8')); }
    this.st.append(fl(`M${this.PL.X(0)} ${this.PL.Y(2.4)}L${this.PL.X(2)} ${this.PL.Y(4.7)}`, '#5d6fa6', 1.2, 'stroke-dasharray:4 3'));
    this.lp = lcd(this.st, 268, 206, 156, 'PERIODE', '');
    if (!o.fix) wahl(host, '', [3, 10, 30], this.P, v => v + ' Tage', v => { this.P = v; this.seen['p' + v] = 1; this.seen.p = 1; });
    this.tick(0);
  }
  kurve(u) { const f = u % 1; return f < 0.25 ? -1 + 2 * f / 0.25 : 1 - 2 * (f - 0.25) / 0.75; }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, lp = Math.log10(this.P), ph = (this.t * 0.45) % 2, s = this.kurve(ph); g.innerHTML = '';
    const R = 16 + lp * 9, r = R * (1 + 0.08 * s);
    g.append(leucht(svg, 84, 78, r * 0.55 * (1 + 0.12 * s), '#ffe3a6'), sv('circle', { cx: 84, cy: 78, r, style: `fill:${grc(svg, 'cep', 'r', [[0, '#ffffff'], [0.55, '#ffe0a0'], [1, '#e8962a']], { cx: '40%', cy: '38%' })};opacity:${(0.75 + 0.25 * s).toFixed(2)}` }));
    g.append(tlab(150, 82, 'Cepheide', 't1', 'start'));
    const LC = this.LC; let d = ''; for (let i = 0; i <= ph * 40; i++) { const u = i / 40; const p = LC.X(u).toFixed(1) + ' ' + LC.Y(this.kurve(u) + (zufall(i + 3)() - 0.5) * 0.16).toFixed(1); g.append(dot(LC.X(u), LC.Y(this.kurve(u) + (zufall(i + 3)() - 0.5) * 0.16), 1.8, AC.sun)); }
    g.append(fl(`M${LC.X(ph).toFixed(1)} 160V230`, '#ffffff', 1, 'opacity:.5'));
    g.append(ring(this.PL.X(lp), this.PL.Y(2.4 + 1.15 * lp), 6, AC.sun, 2), dot(this.PL.X(lp), this.PL.Y(2.4 + 1.15 * lp), 3.4, AC.sun));
    this.lp.textContent = this.P + ' Tage';
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Rotverschiebung: Galaxien in wachsender Entfernung, Spektren, Hubble-Diagramm ---------- */
class Rotversch {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.d = o.d || 100; this.last = null;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Eine Galaxie im Teleskop, ihr Spektrum im Vergleich zum Laborspektrum und das Hubble-Diagramm: Fluchtgeschwindigkeit gegen Entfernung'); panel(svg, W, H);
    rainbow(svg, svg.id0 + 'rb', 380, 750); this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    this.st.append(sv('circle', { cx: 56, cy: 56, r: 42, style: `fill:#060912;stroke:${gr(svg, 'metall')};stroke-width:4` })); himmel(this.st, 20, 20, 72, 72, 18, 97);
    this.X = l => 24 + (l - 380) / 370 * 236;
    this.st.append(sv('text', { x: 24, y: 128, class: 't1', style: 'font-size:10px', text: 'Galaxie' }), sv('rect', { x: 24, y: 132, width: 236, height: 30, rx: 3, style: `fill:url(#${svg.id0}rb)` }), sv('text', { x: 24, y: 196, class: 't1', style: 'font-size:10px', text: 'Labor' }), sv('rect', { x: 24, y: 200, width: 236, height: 30, rx: 3, style: `fill:url(#${svg.id0}rb)` }));
    [434, 486, 656].forEach(l => this.st.append(sv('rect', { x: (this.X(l) - 1.5).toFixed(1), y: 200, width: 3, height: 30, style: 'fill:#05070f' })));
    this.st.append(tlab(24, 246, '380 nm', 't1', 'start'), tlab(260, 246, '750 nm', 't1', 'end'));
    this.H = diagramm(this.st, 300, 28, 124, 130, { x0: 0, x1: 1000, y0: 0, y1: 80000, xt: [0, 500, 1000], yt: [0, 40000, 80000], yf: v => v / 1000 + '', xl: 'Entfernung in Mpc', yl: 'v in 1000 km/s' });
    const z = zufall(31); for (let i = 0; i < 18; i++) { const dd = 30 + z() * 960; this.st.append(dot(this.H.X(dd), this.H.Y(70 * dd * (0.9 + z() * 0.2)), 2, '#8fa3d8')); }
    this.st.append(fl(`M${this.H.X(0)} ${this.H.Y(0)}L${this.H.X(1000)} ${this.H.Y(70000)}`, '#5d6fa6', 1.2, 'stroke-dasharray:4 3'));
    this.lv = lcd(this.st, 300, 196, 124, 'FLUCHTGESCHWINDIGKEIT', '');
    if (!o.fix) wahl(host, '', [100, 300, 1000], this.d, v => v + ' Mpc', v => { this.d = v; this.seen['d' + v] = 1; });
    this.tick(0);
  }
  tick() {
    if (this.last === this.d) return; this.last = this.d;
    const g = this.g, svg = this.svg, z = 70 * this.d / 300000, X = this.X; g.innerHTML = '';
    galaxie(svg, g, 56, 56, 34 / Math.sqrt(this.d / 100), 0.45, -25, 7, 0, 160);
    g.append(tlab(110, 48, this.o.fix ? 'Eine ferne Galaxie' : `Galaxie in ${this.d} Mpc`, 't2', 'start'), tlab(110, 68, `z = ${de(z, 3)}`, 't1', 'start'));
    [434, 486, 656].forEach(l => { const ls = l * (1 + z); if (ls < 750) g.append(sv('rect', { x: (X(ls) - 1.5).toFixed(1), y: 132, width: 3, height: 30, style: 'fill:#05070f' }), fl(`M${X(l).toFixed(1)} 200L${X(ls).toFixed(1)} 162`, '#ffffff', 1, 'stroke-dasharray:2 3;opacity:.7')); else g.append(fl(`M${X(l).toFixed(1)} 200L260 ${(200 - (260 - X(l)) / (X(ls) - X(l)) * 38).toFixed(1)}`, '#ffffff', 1, 'stroke-dasharray:2 3;opacity:.5')); });
    if (!this.o.fix) g.append(ring(this.H.X(this.d), this.H.Y(70 * this.d), 6, AC.sun, 2), dot(this.H.X(this.d), this.H.Y(70 * this.d), 3.2, AC.sun));
    this.lv.textContent = this.o.fix ? '?' : tz(70 * this.d) + ' km/s';
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Ausdehnung des Raums: Galaxien in einem wachsenden Gitter, Blick von A oder B ---------- */
class Teig {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = o.fix ? 12 : 5; this.wo = 'A'; this.last = null; this.tw = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Galaxien in einem Raumgitter, das sich gleichmäßig ausdehnt; von jeder Galaxie aus entfernen sich alle anderen, die fernen schneller; rechts der Skalenfaktor im Lauf der Zeit'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    this.P = [[0, 0, 'A'], [1.2, -0.5, 'B'], [-1, 0.9, ''], [-1.4, -0.8, ''], [0.6, 1.1, ''], [2.1, 0.6, ''], [-2.1, 0.1, ''], [0.3, -1.3, ''], [1.8, -1.2, ''], [-0.4, 0.2, '']];
    this.D = diagramm(this.st, 318, 30, 106, 120, { x0: 0, x1: 14, y0: 0, y1: 1.1, xt: [0, 7, 14], yt: [0, 0.5, 1], yf: v => de(v, 1), xl: 'Zeit in Mrd. Jahren', yl: 'Skalenfaktor (heute = 1)' });
    let d = ''; for (let t = 0.05; t <= 14; t += 0.1) d += (d ? 'L' : 'M') + this.D.X(t).toFixed(1) + ' ' + this.D.Y(this.sf(t)).toFixed(1); this.st.append(fl(d, AC.sun, 1.8));
    if (o.fix) this.st.append(sv('text', { x: this.D.X(0.6), y: this.D.Y(1), class: 't1', style: 'font-size:10px', text: 'zuletzt steiler:' }), sv('text', { x: this.D.X(0.6), y: this.D.Y(1) + 13, class: 't1', style: 'font-size:10px', text: 'beschleunigt' }));
    this.la = lcd(this.st, 300, 196, 124, 'ABSTAND A–B', '');
    if (!o.fix) {
      slide(host, 'Zeit', { min: 4, max: 13.8, step: 0.1, val: this.t, fmt: v => de(v, 1) + ' Mrd. Jahre', on: v => { this.t = v; if (v >= 7) this.seen.z = 1; } });
      wahl(host, '', ['A', 'B'], this.wo, v => 'Galaxie ' + v, v => { this.wo = v; this.seen[v] = 1; });
    }
    this.tick(0);
  }
  sf(t) { return Math.pow(Math.sinh(1.205 * t / 13.8), 2 / 3) / Math.pow(Math.sinh(1.205), 2 / 3); }
  tick(dt) {
    this.tw += dt; const key = this.t + this.wo + Math.floor(this.tw * 6); if (key === this.last) return; this.last = key;
    const g = this.g, svg = this.svg, a = this.sf(this.t), s = 72 * a, cx = 146, cy = 128, O = this.P.find(p => p[2] === this.wo); g.innerHTML = '';
    g.append(sv('rect', { x: 14, y: 14, width: 270, height: 232, rx: 8, style: 'fill:#070c1e;stroke:#31406f' }));
    const clip = svg.id0 + 'tg'; if (!svg.querySelector('#' + clip)) svg.append(sv('defs', {}, sv('clipPath', { id: clip }, sv('rect', { x: 14, y: 14, width: 270, height: 232, rx: 8 }))));
    const w = sv('g', { 'clip-path': `url(#${clip})` }); g.append(w);
    for (let k = -8; k <= 8; k++) w.append(fl(`M${cx + k * s * 0.5} 14V246M14 ${cy + k * s * 0.5}H284`, '#18264e', 1));
    const P = p => [cx + (p[0] - O[0]) * s, cy + (p[1] - O[1]) * s];
    this.P.forEach((p, i) => { const [x, y] = P(p); if (p !== O) { const dx = x - cx, dy = y - cy, L = Math.hypot(dx, dy), f = 0.26 + 0.04 * Math.sin(this.tw * 3); pfeil(w, x + dx / L * 10, y + dy / L * 10, x + dx / L * 10 + dx * f, y + dy / L * 10 + dy * f, AC.rot, 1.8); } galaxie(svg, w, x, y, 9, 0.5, i * 37, 50 + i, 0, 50); if (p[2]) w.append(sv('text', { x: x + 10, y: y - 8, class: 't2', style: 'paint-order:stroke;stroke:#070c1e;stroke-width:3px', text: p[2] })); });
    w.append(ring(cx, cy, 14, AC.gruen, 1.6), sv('text', { x: cx, y: cy + 30, class: 't1', 'text-anchor': 'middle', style: 'paint-order:stroke;stroke:#070c1e;stroke-width:3px', text: 'hier stehen wir' }));
    g.append(dot(this.D.X(this.t), this.D.Y(a), 3.6, AC.gruen));
    this.la.textContent = de(40 * a, 0) + ' Mio. Lj';
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Hintergrundstrahlung: Himmelskarte, gedehnte Welle, Temperaturverlauf ---------- */
class Hintergrund {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.a = o.a || 1; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Karte der Hintergrundstrahlung am ganzen Himmel mit winzigen Schwankungen; eine Welle, die sich mit dem Raum dehnt; Temperatur der Strahlung gegen die Ausdehnung'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    const id = svg.id0; this.st.append(sv('defs', {}, sv('filter', { id: id + 'bl', x: '-20%', y: '-20%', width: '140%', height: '140%' }, sv('feGaussianBlur', { stdDeviation: 3.2 })), sv('clipPath', { id: id + 'cm' }, sv('ellipse', { cx: 104, cy: 62, rx: 90, ry: 46 }))));
    const m = sv('g', { 'clip-path': `url(#${id}cm)` }), b = sv('g', { filter: `url(#${id}bl)` }); m.append(sv('rect', { x: 14, y: 16, width: 180, height: 92, style: 'fill:#3a78c8' }), b); this.st.append(m);
    const z = zufall(41); for (let i = 0; i < 300; i++) b.append(sv('circle', { cx: (14 + z() * 180).toFixed(1), cy: (16 + z() * 92).toFixed(1), r: (2.5 + z() * 4.5).toFixed(1), style: `fill:${['#1a3a9a', '#2f6fd0', '#8fd0ff', '#ffe27a', '#ff9a3a', '#d8401c'][Math.floor(z() * 6)]};opacity:.75` }));
    this.st.append(sv('ellipse', { cx: 104, cy: 62, rx: 90, ry: 46, style: 'fill:none;stroke:#8f9cc0;stroke-width:1' }), tlab(104, 124, 'ganzer Himmel: Schwankungen 1/100 000', 't1'));
    this.D = diagramm(this.st, 258, 18, 166, 92, { x0: 0, x1: 3.04, y0: 0, y1: 3.6, xt: [0, 1, 2, 3], xf: v => ['1', '10', '100', '1000'][v], yt: [0, 1, 2, 3], yf: v => ['1', '10', '100', '1000'][v], yl: 'Temperatur in K' });
    this.st.append(sv('text', { x: 424, y: 134, class: 't1', 'text-anchor': 'end', style: 'font-size:10px', text: 'Ausdehnung seitdem' }));
    this.st.append(fl(`M${this.D.X(0)} ${this.D.Y(Math.log10(3000))}L${this.D.X(3.04)} ${this.D.Y(Math.log10(3000 / 1096))}`, AC.sun, 1.8));
    this.st.append(sv('rect', { x: 14, y: 142, width: 294, height: 104, rx: 6, style: 'fill:#070c1e;stroke:#31406f' }));
    this.lt = lcd(this.st, 316, 152, 110, 'TEMPERATUR', ''); this.ll = lcd(this.st, 316, 200, 110, 'λ BEIM MAXIMUM', '');
    if (!o.fix) slide(host, 'Ausdehnung', { min: 0, max: 3.04, step: 0.02, val: Math.log10(this.a), fmt: v => tz(Math.round(Math.pow(10, v))) + '-fach', on: v => { this.a = Math.pow(10, v); if (v > 3) this.seen.heute = 1; } });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, T = 3000 / this.a, la = Math.log10(this.a); g.innerHTML = '';
    const sp = 10 * Math.pow(this.a, 0.3); for (let x = 14; x <= 308; x += sp) g.append(fl(`M${x.toFixed(1)} 160V246`, '#18264e', 1));
    const L = 14 * Math.pow(this.a, 0.3), c = T > 2000 ? '#ffb36b' : T > 600 ? '#ff6a4a' : T > 50 ? '#d07ab0' : '#9fb2e8'; let d = '';
    for (let x = 0; x <= 290; x += 1.5) d += (x ? 'L' : 'M') + (16 + x).toFixed(1) + ' ' + (200 - 28 * Math.sin((x / L - this.t * 0.5) * TAU)).toFixed(1);
    g.append(fl(d, c, 2.2), sv('text', { x: 20, y: 156, style: 'font:600 9px var(--f-body);fill:#9aa7c7', text: 'EINE WELLE DER STRAHLUNG, GITTER = RAUM' }));
    g.append(sv('text', { x: 20, y: 240, class: 't1', style: 'font-size:10px', text: this.a < 1.5 ? '380 000 Jahre nach dem Urknall: Das All wird durchsichtig.' : this.a > 1000 ? (this.auf ? 'Heute: Mikrowellen aus allen Richtungen' : 'Heute') : 'Der Raum dehnt sich, die Welle mit ihm.' }));
    g.append(dot(this.D.X(la), this.D.Y(Math.log10(T)), 3.6, AC.gruen));
    this.lt.textContent = (T >= 10 ? tz(Math.round(T)) : de(T, 1)) + ' K';
    const lm = 2.9e-3 / T; this.ll.textContent = this.o.fix ? '?' : lm < 1e-5 ? de(lm * 1e9, 0) + ' nm' : lm < 1e-3 ? de(lm * 1e6, 0) + ' µm' : de(lm * 1e3, 1) + ' mm';
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}