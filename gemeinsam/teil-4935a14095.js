'use strict';/*teil*/

/* ---------- Bilder mit Regler (23.12.2026) ---------- */
/* Mars von der Erde aus: Monate schieben, die Spur wächst mit */
class MarsZ {
  constructor(host) {
    this.seen = {}; const svg = this.svg = stage(host, 420, 270, 'Blick von oben: Die Erde ruht in der Mitte, Sonne und Mars laufen um sie; der Weg des Mars wird als rote Spur gezeichnet'); panel(svg, 420, 270);
    this.g = sv('g'); svg.append(this.g); [['Sonne', HC.sun, 290], ['Erde', HC.erde, 312], ['Mars', HC.mars, 334]].forEach(([n, c], i) => svg.append(dot(330, 60 + i * 24, 6, c), tlab(344, 65 + i * 24, n, 't2', 'start')));
    const V = []; for (let m = 0; m <= 36; m++) V.push(m);
    regler(host, 'Zeit', V, 0, v => v + (v === 1 ? ' Monat' : ' Monate'), v => { this.seen['t' + v] = 1; if (v >= 24) this.seen.weit = 1; this.z(v); }); this.z(0);
  }
  z(v) {
    const g = this.g, cx = 160, cy = 135, k = 48, p = t => { const a = t / 12 * TAU + 2.4, b = t / 22.6 * TAU + 2.9; return [k * 1.52 * Math.cos(b) - k * Math.cos(a), k * 1.52 * Math.sin(b) - k * Math.sin(a)]; }, a = v / 12 * TAU + 2.4;
    g.innerHTML = ''; g.append(ring(cx, cy, k, HC.bahn, 1.2, 'stroke-dasharray:3 4')); let q = '';
    for (let t = 0; t <= v + 0.001; t += 0.1) { const [x, y] = p(t); q += (q ? 'L' : 'M') + (cx + x).toFixed(1) + ' ' + (cy - y).toFixed(1); } if (v) g.append(fl(q, HC.mars, 2.2, 'opacity:.8'));
    const [x, y] = p(v); g.append(dot(cx - k * Math.cos(a), cy + k * Math.sin(a), 11, HC.sun, `filter:url(#${this.svg.id0}g)`), dot(cx, cy, 7, HC.erde), dot(cx + x, cy - y, 6, HC.mars, 'stroke:#fff;stroke-width:1'));
  }
  tick() {} fill() { this.all = 1; } destroy() { this.svg.remove(); }
}
/* Jupiter im Fernrohr: Nacht für Nacht; vier Monde laufen auf (von der Seite gesehenen) Kreisbahnen */
class JupN {
  constructor(host) {
    this.seen = {}; const svg = this.svg = stage(host, 420, 230, 'Blick durch das Fernrohr: Jupiter in der Mitte, daneben vier Lichtpunkte, die jede Nacht anders stehen'); panel(svg, 420, 230);
    svg.append(sv('ellipse', { cx: 210, cy: 108, rx: 196, ry: 92, style: 'fill:#050a18;stroke:#5a6a9a;stroke-width:3' })); this.g = sv('g'); svg.append(this.g, tlab(210, 220, 'Blick durch das Fernrohr', 't1'));
    regler(host, 'Nacht', Array.from({ length: 17 }, (_, i) => i + 1), 1, v => String(v), v => { this.seen['n' + v] = 1; if (v > 4) this.seen.weit = 1; this.z(v - 1); }); this.z(0);
  }
  z(t) {
    const g = this.g; g.innerHTML = ''; const M = [[1.77, 30, 0.6, '#ffe08a'], [3.55, 48, 2.2, '#9fd8ff'], [7.15, 77, 4.1, '#ffffff'], [16.7, 136, 5.4, '#c8b8ff']];
    const P = M.map(([T, r, f, c]) => { const w = t / T * TAU + f; return [210 + r * Math.cos(w), Math.sin(w), c]; });
    P.filter(p => p[1] < 0).forEach(p => g.append(dot(p[0], 108, 4, p[2])));
    g.append(dot(210, 108, 15, '#e2b98a'), fl('M197 102H223M196 112H224', '#a9744a', 2.4)); P.filter(p => p[1] >= 0).forEach(p => g.append(dot(p[0], 108, 4, p[2])));
    M.forEach((m, i) => g.append(tlab(P[i][0], 108 + (i % 2 ? 24 + i * 5 : -20 - i * 5), String(i + 1), 't1')));
  }
  tick() {} fill() { this.all = 1; } destroy() { this.svg.remove(); }
}
/* Ellipse: m 'ort' zeigt die Abstände zu beiden Brennpunkten, m 'zeit' setzt nach jeweils gleicher Zeit eine Marke */
class KepR {
  constructor(host, o) {
    this.o = o; this.seen = {}; const svg = this.svg = stage(host, 420, o.m === 'ort' ? 268 : 250, 'Ein Planet auf einer Ellipse um die Sonne'); panel(svg, 420, o.m === 'ort' ? 268 : 250);
    svg.append(sv('ellipse', { cx: 210, cy: 122, rx: 130, ry: 104, style: `fill:none;stroke:${HC.bahn};stroke-width:1.6` })); this.g = sv('g'); svg.append(this.g);
    if (o.m === 'ort') regler(host, 'Planet', Array.from({ length: 25 }, (_, i) => i), 5, () => '', v => { this.seen['p' + v] = 1; if ([11, 12, 13].includes(v)) this.seen.fern = 1; if ([0, 1, 23, 24].includes(v)) this.seen.nah = 1; this.ort(v); });
    else regler(host, 'Zeit', Array.from({ length: 17 }, (_, i) => i), 0, v => String(v), v => { this.seen['z' + v] = 1; if (v >= 16) this.seen.um = 1; this.zeit(v); });
    if (o.m === 'ort') this.ort(5); else this.zeit(0);
  }
  pos(M) { let E = M; for (let k = 0; k < 9; k++) E -= (E - 0.6 * Math.sin(E) - M) / (1 - 0.6 * Math.cos(E)); return this.ep(E); }
  ep(E) { return [210 - 130 * Math.cos(E), 122 - 104 * Math.sin(E)]; }
  sonne() { return dot(132, 122, 12, HC.sun, `filter:url(#${this.svg.id0}g)`); }
  ort(v) {
    const g = this.g, p = this.ep(v / 24 * TAU), e = 5 / 130, a = Math.hypot(p[0] - 132, p[1] - 122) * e, b = Math.hypot(p[0] - 288, p[1] - 122) * e; g.innerHTML = '';
    g.append(fl(`M132 122L${p[0].toFixed(1)} ${p[1].toFixed(1)}`, HC.sun, 3), fl(`M288 122L${p[0].toFixed(1)} ${p[1].toFixed(1)}`, HC.vio, 3), this.sonne(), dot(288, 122, 4, HC.vio), dot(p[0], p[1], 7, HC.erde, 'stroke:#fff;stroke-width:1'));
    const w = 32; g.append(box(50, 238, (a * w).toFixed(1), 13, `fill:${HC.sun}`, 3), box((50 + a * w).toFixed(1), 238, (b * w).toFixed(1), 13, `fill:${HC.vio}`, 3));
  }
  zeit(v) {
    const g = this.g; g.innerHTML = ''; for (let k = 0; k <= v; k++) { const p = this.pos(k / 16 * TAU); g.append(fl(`M132 122L${p[0].toFixed(1)} ${p[1].toFixed(1)}`, HC.bahn, 1), dot(p[0], p[1], k === v ? 8 : 4, k === v ? HC.erde : '#9fb6e8', k === v ? 'stroke:#fff;stroke-width:1.2' : '')); }
    g.append(this.sonne(), tlab(210, 244, 'Zwischen zwei Marken vergeht immer gleich viel Zeit.', 't1'));
  }
  tick() {} fill() { this.all = 1; } destroy() { this.svg.remove(); }
}
/* Drittes Gesetz: Erdjahre zählen, bis der äußere Planet einmal herum ist */
class KepJ {
  constructor(host) {
    this.seen = {}; const svg = this.svg = stage(host, 420, 262, 'Erde und ein Planet in vierfachem Abstand laufen um die Sonne; beide starten oben'); panel(svg, 420, 262);
    svg.append(ring(210, 131, 28, HC.bahn, 1.5), ring(210, 131, 112, HC.bahn, 1.5), fl('M210 131V8', HC.ink, 1.2, 'stroke-dasharray:4 4;opacity:.6'), dot(210, 131, 9, HC.sun, `filter:url(#${svg.id0}g)`), tlab(244, 118, 'Erde', 't1', 'start'), tlab(306, 66, 'Planet', 't1', 'start')); this.g = sv('g'); svg.append(this.g);
    const V = []; for (let i = 0; i <= 48; i++) V.push(i / 4); regler(host, 'Zeit', V, 0, v => fmtNum(v) + ' Jahre', v => { this.seen.an = 1; this.z(v); }); this.z(0);
  }
  z(v) { const g = this.g, f = (T, r) => { const a = v / T * TAU; return [210 - r * Math.sin(a), 131 - r * Math.cos(a)]; }; g.innerHTML = ''; const w = Math.min(v / 8, 1) * TAU; if (w > 0.01) g.append(w > 6.28 ? ring(210, 131, 112, HC.vio, 4, 'opacity:.55') : fl(`M210 19A112 112 0 ${w > Math.PI ? 1 : 0} 0 ${(210 - 112 * Math.sin(w)).toFixed(1)} ${(131 - 112 * Math.cos(w)).toFixed(1)}`, HC.vio, 4, 'opacity:.55')); const e = f(1, 28), p = f(8, 112); g.append(dot(e[0], e[1], 6, HC.erde), dot(p[0], p[1], 9, HC.vio, 'stroke:#fff;stroke-width:1')); }
  tick() {} fill() { this.all = 1; } destroy() { this.svg.remove(); }
}
/* Licht vom Raumschiff: Tempo des Schiffs wählen, Ankunftstempo messen */
class Schiff {
  constructor(host) {
    this.seen = {}; this.v = 0; this.t = 0; const svg = this.svg = stage(host, 420, 190, 'Ein Raumschiff schickt einen Lichtblitz zu einem Messgerät'); panel(svg, 420, 190); this.g = sv('g');
    svg.append(box(330, 66, 74, 62, 'fill:#22305e;stroke:#8fa0c8;stroke-width:2', 8), tlab(367, 150, 'Messgerät', 't1'), box(338, 80, 58, 22, 'fill:#07101f', 4), this.g); this.a = tlab(367, 95, '', 't1'); this.a.setAttribute('style', 'fill:#6fe3b0'); svg.append(this.a, tlab(367, 119, 'km/s', 't1'));
    regler(host, 'Raumschiff', [0, 0.1, 0.2, 0.3, 0.4, 0.5], 0, v => v ? fmtNum(v) + ' c' : 'ruht', v => { this.v = v; this.t = 0; this.seen['v' + v] = 1; });
  }
  tick(dt) {
    this.t += dt; if (this.t > 4.2) this.t = 0; const g = this.g, x0 = 44, s = 118 * this.t, xs = x0 + this.v * s, xl = x0 + 40 + s, da = xl >= 330; g.innerHTML = ''; if (!da || !this.ok) this.a.textContent = da ? '300 000' : '…'; this.ok = da;
    const n = Math.min(xs, 238); g.append(sv('path', { d: `M${n - 34} 82L${n + 14} 82L${n + 40} 97L${n + 14} 112L${n - 34} 112L${n - 24} 97Z`, style: 'fill:#aeb9d8;stroke:#e8ecf6;stroke-width:1.5' }), dot(n + 6, 97, 6, HC.erde)); if (this.v) g.append(sv('path', { d: `M${n - 30} 90L${n - 44 - this.v * 40} 97L${n - 30} 104Z`, style: 'fill:#ff9b4a' }));
    if (!da) g.append(dot(xl, 97, 6, '#fff3b0', `filter:url(#${this.svg.id0}g)`), fl(`M${Math.max(xl - 26, n + 38)} 97H${xl - 6}`, '#ffe08a', 3));
  }
  fill() { this.all = 1; } destroy() { this.svg.remove(); }
}