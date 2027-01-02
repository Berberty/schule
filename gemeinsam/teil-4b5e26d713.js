'use strict';/*teil*/
/* Europaflagge: zwölf Sterne im Kreis */
function drapeauEU(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('rect', { x: -27, y: -18, width: 54, height: 36, rx: 2, fill: '#1a3a9a' })); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, q = sv('g', { transform: `translate(${(11.5 * Math.sin(a)).toFixed(2)} ${(-11.5 * Math.cos(a)).toFixed(2)}) scale(.085)` }); q.innerHTML = '<path d="M0 -16l4.7 10.3 11.3 1.2-8.4 7.6 2.4 11.1L0 8.5-10 14.2l2.4-11.1L-16 -4.5l11.3-1.2Z" fill="#ffc52e"/>'; g.append(q); } s.append(g); return g; }

if (document.body) papInit(); else document.addEventListener('DOMContentLoaded', papInit);

/* ================= Ergänzungen ab Klasse 10 ================= */
/* Maghreb (eigene, stark vereinfachte Karte, nach Süden bei 28° Nord abgeschnitten) */
const MK = (lon, lat) => [+((lon + 13) * 16 + 10).toFixed(1), +((38.5 - lat) * 19).toFixed(1)];
function maghrebMal(s) {
  papInit(); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: papGlow('#3a78b4', '#2a5f98', '#1c4474') }));
  const pts = l => l.map((p, i) => (i ? 'L' : 'M') + MK(p[0], p[1]).join(' ')).join('') + 'Z', K = [[-13.2, 27.9], [-12, 28.2], [-10.2, 29.3], [-9.6, 30.4], [-9.8, 31.5], [-9.2, 32.6], [-8.5, 33.3], [-7.6, 33.6], [-6.8, 34], [-6.3, 35.1], [-5.9, 35.8], [-5.3, 35.9], [-4.4, 35.2], [-3, 35.3], [-2.2, 35.1]], G1 = [[-2.2, 35.1], [-1.7, 34], [-1.2, 32.2], [-3.6, 31], [-5.2, 29.9], [-8.67, 28.7], [-8.67, 27.9]], K2 = [[-1, 35.7], [0.5, 36.2], [1.5, 36.6], [3.06, 36.77], [5.1, 36.8], [7, 37], [8.6, 36.95]], G2 = [[8.6, 36.95], [8.3, 36], [8.2, 34.7], [7.5, 33.8], [8.3, 32.5], [9.05, 32.1], [9.5, 30.3]], K3 = [[9.8, 37.3], [10.2, 36.85], [11.1, 37], [10.6, 36.4], [10.6, 35.8], [11, 35.2], [10.1, 34.3], [10.9, 33.7], [11.5, 33.2]], G3 = [[11.5, 33.2], [11.5, 32.6], [10.3, 31.7], [10.2, 30.3], [9.5, 30.3]];
  const g = sv('g', { filter: 'url(#frsch)' }); s.append(g);
  g.append(sv('path', { d: pts([...K, ...G1]), fill: '#e0a05a' }), sv('path', { d: pts([...G1.slice().reverse(), ...K2, ...G2, [9.5, 27.9], [-8.67, 27.9]]), fill: '#e8c27a' }), sv('path', { d: pts([...G2.slice().reverse(), ...K3, ...G3]), fill: '#d8845a' }), sv('path', { d: pts([[9.5, 27.9], [9.5, 30.3], ...G3.slice().reverse(), [12.6, 33], [12.6, 27.9]]), fill: '#cdbd9c' }));
  g.append(sv('path', { d: pts([[-9.6, 38.6], [-8.9, 37], [-7.4, 37.2], [-6.4, 36.9], [-5.6, 36.05], [-4.4, 36.7], [-2.2, 36.7], [-0.7, 37.6], [0.2, 38.6]]), fill: '#cdbd9c' }));
  [[-5.5, 32.6, 1.2], [-7.6, 31.2, 1], [-3.8, 33.2, 0.8]].forEach(([lo, la, k]) => { const [x, y] = MK(lo, la); g.append(sv('path', { d: `M${x - 9 * k} ${y + 5 * k}l${6 * k} ${-11 * k} ${4 * k} ${6 * k} ${3 * k} ${-4 * k} ${6 * k} ${9 * k}Z`, fill: '#b89a78', stroke: '#fbf6ea', 'stroke-width': 0.8 })); });
  const T = (lon, lat, t, c = '#3a2a1a', gr = 11) => { const [x, y] = MK(lon, lat), e = tx(s, x, y, t, ''); e.setAttribute('style', `font:italic 700 ${gr}px var(--f-body);fill:${c}`); };
  T(-6.2, 30.2, 'le Maroc'); T(3, 31.5, 'l\'Algérie', '#3a2a1a', 13); T(9.6, 33.4, 'la Tunisie', '#3a2a1a', 9); T(-3.4, 37.9, 'l\'Espagne', '#5a5244', 9.5); T(4.5, 37.75, 'la Méditerranée', '#cfe6f6', 10); T(-11.4, 34.6, 'l\'Atlantique', '#cfe6f6', 9.5);
}
/* Feuerwerk aus Papierpunkten */
function feuerwerk(s, x, y, r, c) { const g = sv('g', { filter: 'url(#frsch2)' }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.append(sv('path', { d: `M${(x + r * 0.35 * Math.cos(a)).toFixed(1)} ${(y + r * 0.35 * Math.sin(a)).toFixed(1)}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`, stroke: c, 'stroke-width': 2.4, 'stroke-linecap': 'round' }), sv('circle', { cx: (x + r * 1.12 * Math.cos(a)).toFixed(1), cy: (y + r * 1.12 * Math.sin(a)).toFixed(1), r: 1.8, fill: c })); } s.append(g); return g; }
/* ===== Oberstufe: Schaubild, Belgien, Welt, Paris, Parlament ===== */
/* Schaubild aus Papierkarten mit Pfeilen: o.k [[x, y, Breite, französisch, deutsch, Farbe?]], o.pf [[von, nach, Beschriftung?]] */
function szSchema(ctx, o) {
  const H = o.h || 200, s = board(ctx, 420, H, o.label); papInit(); s.append(sv('rect', { x: 0, y: 0, width: 420, height: H, fill: papGlow('#40528a', '#2a3870', '#182250') }));
  const hh = 16, rand = (i, ux, uy) => { const hw = o.k[i][2] / 2; return Math.min(ux ? hw / Math.abs(ux) : 1e9, uy ? hh / Math.abs(uy) : 1e9); };
  (o.pf || []).forEach(([a, b, t, v]) => { const [x1, y1] = o.k[a], [x2, y2] = o.k[b], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, t1 = rand(a, ux, uy) + 3, t2 = rand(b, ux, uy) + 9;
    const ax = x1 + ux * t1, ay = y1 + uy * t1, bx = x2 - ux * t2, by = y2 - uy * t2;
    s.append(sv('path', { d: `M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`, stroke: '#ffd98a', 'stroke-width': 2.2, 'stroke-linecap': 'round' }), sv('path', { d: `M${(bx + ux * 7).toFixed(1)} ${(by + uy * 7).toFixed(1)}L${(bx - uy * 4.5).toFixed(1)} ${(by + ux * 4.5).toFixed(1)}L${(bx + uy * 4.5).toFixed(1)} ${(by - ux * 4.5).toFixed(1)}Z`, fill: '#ffd98a' }));
    if (t) { const e = tx(s, (ax + bx) / 2 + (v ? v[0] : Math.abs(uy) > 0.5 ? 6 : 0), (ay + by) / 2 + (v ? v[1] : Math.abs(uy) > 0.5 ? 4 : -6), t, '', v ? v[2] : Math.abs(uy) > 0.5 ? 'start' : 'middle'); e.setAttribute('style', 'font:italic 600 10.5px var(--f-body);fill:#dfe6f6'); } });
  o.k.forEach(([x, y, w, f, d, c]) => { const g = sv('g', {}), r = sv('rect', { x: x - w / 2, y: y - hh, width: w, height: hh * 2, rx: 9, fill: c || '#f4ecd8', stroke: '#e2d5b6', 'stroke-width': 1.5, filter: 'url(#frsch2)' }); g.append(r);
    const e = tx(g, x, y + 4.5, f, ''); e.setAttribute('style', `font:italic 700 ${Math.min(13.5, (w - 10) / (f.length * 0.5)).toFixed(1)}px var(--f-body);fill:#22305e`);
    s.append(g); tap(g, () => { sag(f); r.setAttribute('stroke', '#ff8a4c'); r.setAttribute('stroke-width', 2.4); ctx.cap(f + ' – ' + d); }, f); });
  return s;
}
/* Belgien (eigene, vereinfachte Umrisse) mit den Sprachgebieten */
const BK = (lon, lat) => [+((lon - 2.4) * 57 + 78).toFixed(1), +((51.6 - lat) * 90 + 4).toFixed(1)];
function belgiqueMal(s) {
  papInit(); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: papGlow('#56707c', '#40586a', '#2c4054') }));
  const pts = l => l.map((p, i) => (i ? 'L' : 'M') + BK(p[0], p[1]).join(' ')).join('') + 'Z';
  const U = pts([[2.55, 51.09], [3.37, 51.37], [3.9, 51.21], [4.25, 51.37], [4.9, 51.48], [5.1, 51.45], [5.85, 51.15], [5.7, 50.82], [6.02, 50.75], [6.27, 50.62], [6.4, 50.33], [6.13, 50.13], [5.75, 49.8], [5.9, 49.64], [5.82, 49.54], [5.47, 49.5], [4.86, 49.8], [4.87, 50.14], [4.2, 49.97], [4.15, 50.27], [3.65, 50.33], [3.28, 50.53], [3.15, 50.78], [2.9, 50.7], [2.63, 50.82]]);
  s.append(sv('path', { d: pts([[2.4, 51.6], [3.37, 51.37], [2.55, 51.09], [2.4, 51.0]]), fill: '#2a5f98' }));
  const cp = sv('clipPath', { id: 'frpl' + (PLN++) }); cp.append(sv('path', { d: U })); s.append(cp); const sch = sv('g', { filter: 'url(#frsch)' }); s.append(sch); sch.append(sv('path', { d: U, fill: '#5aa2ff' })); const g = sv('g', { 'clip-path': `url(#${cp.id})` }); s.append(g);
  g.append(sv('path', { d: U, fill: '#5aa2ff' }), sv('path', { d: pts([[2.3, 51.7], [6.6, 51.7], [6.6, 50.74], [5.9, 50.76], [5.0, 50.74], [4.2, 50.72], [3.4, 50.74], [2.3, 50.76]]), fill: '#e0b040' }), sv('path', { d: pts([[6.0, 50.72], [6.5, 50.72], [6.5, 50.1], [6.05, 50.14], [6.1, 50.4]]), fill: '#5f8f6a' }));
  const [bx, by] = BK(4.36, 50.85); g.append(sv('circle', { cx: bx, cy: by, r: 8, fill: '#e0b040' }), sv('path', { d: `M${bx} ${by - 8}a8 8 0 0 1 0 16Z`, fill: '#5aa2ff' }), sv('circle', { cx: bx, cy: by, r: 8, fill: 'none', stroke: '#f4ecd8', 'stroke-width': 1.4 }));
  s.append(sv('path', { d: U, fill: 'none', stroke: '#f4ecd8', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }));
  const T = (x, y, t, c = '#c4d0dc', gr = 10, a = 'middle') => { const e = tx(s, x, y, t, '', a); e.setAttribute('style', `font:italic 600 ${gr}px var(--f-body);fill:${c}`); };
  T(120, 150, 'France'); T(250, 14, 'Pays-Bas'); T(336, 70, 'Allemagne'); T(304, 190, 'Luxembourg'); T(40, 22, 'mer du Nord');
  [['#e0b040', 'néerlandais'], ['#5aa2ff', 'français'], ['#5f8f6a', 'allemand']].forEach(([c, t], i) => { s.append(sv('rect', { x: 14, y: 60 + i * 17, width: 11, height: 11, rx: 2, fill: c })); T(30, 70 + i * 17, t, '#eef2fb', 10.5, 'start'); });
}
/* Weltkarte (eigene, stark vereinfachte Umrisse) */
const WK = (lon, lat) => [+((lon + 180) * 1.1667).toFixed(1), +((82 - lat) * 1.42).toFixed(1)];
function mondeMal(s) {
  papInit(); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: papGlow('#3a78b4', '#2a5f98', '#1c4474') }));
  const pts = l => l.map((p, i) => (i ? 'L' : 'M') + WK(p[0], p[1]).join(' ')).join('') + 'Z', g = sv('g', { filter: 'url(#frsch)' }); s.append(g);
  [[[-165, 65], [-140, 70], [-95, 72], [-80, 68], [-62, 58], [-55, 50], [-66, 44], [-76, 35], [-81, 26], [-90, 29], [-97, 26], [-97, 19], [-88, 16], [-83, 9], [-78, 8], [-85, 12], [-95, 16], [-105, 20], [-112, 30], [-123, 38], [-125, 48], [-135, 58], [-152, 58], [-165, 62]],
   [[-52, 66], [-42, 60], [-22, 70], [-20, 80], [-55, 80], [-58, 74]],
   [[-78, 8], [-70, 12], [-60, 10], [-50, 2], [-35, -6], [-39, -15], [-48, -26], [-58, -36], [-65, -42], [-68, -54], [-74, -50], [-72, -35], [-70, -18], [-80, -5]],
   [[-9, 37], [-9, 43], [-1, 44], [-4, 48], [2, 51], [8, 54], [8, 57], [5, 60], [12, 65], [25, 71], [40, 67], [60, 68], [80, 73], [110, 74], [140, 72], [170, 68], [180, 66], [162, 58], [156, 51], [142, 46], [135, 35], [128, 35], [122, 30], [120, 22], [108, 20], [109, 11], [104, 9], [101, 13], [98, 8], [98, 16], [92, 22], [88, 21], [80, 14], [77, 8], [72, 20], [66, 25], [57, 26], [51, 29], [48, 30], [56, 24], [58, 20], [52, 16], [44, 12], [40, 18], [35, 28], [35, 36], [28, 41], [23, 36], [20, 40], [16, 38], [12, 44], [7, 44], [3, 42], [0, 38], [-5, 36]],
   [[-6, 35], [10, 37], [11, 33], [20, 31], [32, 31], [34, 27], [38, 18], [43, 11], [51, 11], [42, -2], [40, -12], [35, -24], [28, -33], [19, -35], [14, -22], [12, -6], [9, 4], [-4, 5], [-12, 6], [-17, 14], [-16, 22], [-10, 30]],
   [[44, -16], [50, -13], [50, -20], [45, -25]],
   [[114, -22], [122, -18], [131, -12], [137, -15], [142, -11], [146, -19], [153, -27], [150, -37], [140, -38], [132, -32], [124, -33], [115, -34]]
  ].forEach(l => g.append(sv('path', { d: pts(l), fill: '#5f9a62', stroke: '#f4ecd8', 'stroke-width': 0.9, 'stroke-linejoin': 'round' })));
  const [ex, ey] = WK(0, 0); s.append(sv('path', { d: `M0 ${ey}H420`, stroke: '#cfe6f6', 'stroke-width': 0.8, 'stroke-dasharray': '3 5', opacity: 0.6 }));
  const T = (lon, lat, t) => { const [x, y] = WK(lon, lat), e = tx(s, x, y, t, ''); e.setAttribute('style', 'font:italic 600 9.5px var(--f-body);fill:#cfe6f6'); };
  T(-38, 32, 'Atlantique'); T(-135, 8, 'Pacifique'); T(90, -9, 'océan Indien');
}
/* Paris und sein Umland (eigene Skizze): Stadt, Ringautobahn, Vororte, neue Ringbahn */
function parisMal(s) {
  papInit(); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: papGlow('#6f8f68', '#56765a', '#3c5a48') }));
  const a = sv('g', { filter: 'url(#frsch)' }); s.append(a); a.append(sv('ellipse', { cx: 212, cy: 102, rx: 168, ry: 84, fill: '#cdbf9c' }));
  [[66, 60], [112, 150], [150, 38], [300, 40], [344, 132], [250, 168], [60, 116], [366, 84]].forEach(([x, y], i) => { for (let j = 0; j < 4; j++) a.append(sv('rect', { x: x + (j % 2) * 11, y: y + (j > 1) * 9, width: 8, height: 6, fill: i % 2 ? '#b9a988' : '#a99878' })); });
  const b = sv('g', { filter: 'url(#frsch)' }); s.append(b); b.append(sv('ellipse', { cx: 212, cy: 102, rx: 64, ry: 44, fill: '#f4ecd8', stroke: '#e0761e', 'stroke-width': 3.2 }));
  s.append(sv('path', { d: 'M212 102c4-5 12-4 13 2s-7 13-17 11-16-13-12-23 19-16 31-10 18 21 11 33-27 18-42 11-23-25-16-40', fill: 'none', stroke: '#b9ae98', 'stroke-width': 1.3 }));
  s.append(sv('path', { d: 'M420 152C380 150 330 138 290 122S236 96 212 100s-44 18-62 4-14-40-34-44-30 30-52 32S20 74 0 86', fill: 'none', stroke: '#5aa2ff', 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
  s.append(sv('ellipse', { cx: 212, cy: 102, rx: 122, ry: 66, fill: 'none', stroke: '#22305e', 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }));
  const c = sv('g', { filter: 'url(#frsch2)' }); s.append(c); [[100, 54, 30], [108, 46, 38], [117, 58, 26]].forEach(([x, y, h]) => c.append(sv('rect', { x, y, width: 7, height: h, fill: '#3a4a6a' })));
  c.append(sv('path', { d: 'M201 84l-1.4 11h2.8ZM199 96l-4 17h3.4c0-4.4 5.2-4.4 5.2 0h3.4l-4-17Z', fill: '#22305e' }));
}
/* Halbrund des Parlaments: links, Mitte, rechts */
function hemiMal(s) {
  papInit(); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: papGlow('#5a4a44', '#3e3230', '#261e20') }));
  const g = sv('g', { filter: 'url(#frsch2)' }); s.append(g);
  for (let r = 0; r < 5; r++) { const R = 60 + r * 24, n = 9 + r * 3; for (let i = 0; i < n; i++) { const w = Math.PI * (i + 0.5) / n, x = 210 - R * Math.cos(w), y = 176 - R * Math.sin(w) * 0.92; g.append(sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 5.4, fill: w < Math.PI * 0.36 ? '#e8607a' : w < Math.PI * 0.64 ? '#f0c060' : '#5aa2ff' })); } }
  g.append(sv('rect', { x: 186, y: 158, width: 48, height: 26, rx: 4, fill: '#f4ecd8' }), sv('rect', { x: 198, y: 148, width: 24, height: 12, rx: 3, fill: '#e2d5b6' }));
}
/* Die Erde als Karikaturfigur mit Fieberthermometer */
function terreMal(s, x, y, r = 30) {
  const g = sv('g', { filter: 'url(#frsch2)', transform: `translate(${x} ${y})` }); s.append(g);
  g.append(sv('circle', { cx: 0, cy: 0, r, fill: '#5aa2ff' }), sv('path', { d: `M${-r * 0.7} ${-r * 0.3}q${r * 0.3} ${-r * 0.5} ${r * 0.7} ${-r * 0.3}t${r * 0.2} ${r * 0.5}q${-r * 0.5} ${r * 0.3} ${-r * 0.9} ${-r * 0.2}Z`, fill: '#5f9a62' }), sv('path', { d: `M${r * 0.1} ${r * 0.35}q${r * 0.4} ${-r * 0.2} ${r * 0.6} ${r * 0.1}q${-r * 0.2} ${r * 0.4} ${-r * 0.6} ${-r * 0.1}Z`, fill: '#5f9a62' }));
  g.append(sv('circle', { cx: -r * 0.3, cy: r * 0.05, r: r * 0.09, fill: '#22305e' }), sv('circle', { cx: r * 0.2, cy: r * 0.05, r: r * 0.09, fill: '#22305e' }), sv('path', { d: `M${-r * 0.3} ${r * 0.5}q${r * 0.25} ${-r * 0.22} ${r * 0.5} 0`, fill: 'none', stroke: '#22305e', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  g.append(sv('path', { d: `M${r * 0.05} ${r * 0.42}L${r * 1.15} ${-r * 0.5}`, stroke: '#f4ecd8', 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('path', { d: `M${r * 0.3} ${r * 0.21}L${r * 0.95} ${-r * 0.33}`, stroke: '#e8506a', 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
  [[-r * 1.05, -r * 0.5], [-r * 1.25, r * 0.1], [r * 0.9, r * 0.75]].forEach(([dx, dy]) => g.append(sv('path', { d: `M${dx} ${dy}q-5 8 0 11q5-3 0-11Z`, fill: '#9fd2f4' })));
  return g;
}