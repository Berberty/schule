'use strict';/*teil*/
/* Haus im Schnitt (für szPunkte) */
function hausMal(s) {
  papInit(); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: papGlow('#f4fbff', '#cfe8fa', '#9ccbee') }));
  let g; const lage = (sch = 'frsch') => { g = sv('g', { filter: `url(#${sch})` }); s.append(g); }, R = (x, y, w, h, f, o = {}) => g.append(sv('rect', Object.assign({ x, y, width: w, height: h, fill: f }, o)));
  lage(); g.append(sv('path', { d: 'M-16 150c60-26 120-20 180-6s150-30 272-8V200H-16Z', fill: '#a9d3a0' }));
  lage(); R(-16, 176, 452, 30, '#6fae5e'); baumZ(s, 376, 178, 0.9);
  lage(); g.append(sv('path', { d: 'M46 56L190 8L334 56Z', fill: '#b8523e' })); R(60, 54, 260, 122, '#f4ecd8');
  lage('frsch2'); R(64, 58, 124, 56, '#cfd9ea'); R(192, 58, 124, 56, '#e6d2d8'); R(64, 118, 124, 58, '#e2e0c4'); R(192, 118, 124, 58, '#d2e2d0');
  lage('frsch2'); R(74, 86, 50, 20, '#5aa2ff', { rx: 4 }); R(74, 80, 16, 12, '#fbf6ea', { rx: 3 }); R(150, 66, 26, 24, '#9cc8ee'); R(212, 70, 30, 36, '#fbf6ea', { rx: 4 }); R(270, 62, 30, 18, '#9cc8ee'); g.append(sv('circle', { cx: 284, cy: 96, r: 9, fill: '#fbf6ea' }));
  R(76, 146, 70, 24, '#6a8ab8', { rx: 6 }); R(156, 128, 24, 18, '#2a2a3a'); R(206, 150, 60, 6, '#8a6a42'); R(212, 156, 4, 20, '#8a6a42'); R(256, 156, 4, 20, '#8a6a42'); R(280, 126, 28, 50, '#fbf6ea'); R(176, 140, 22, 36, '#6a4a32');
  lage('frsch2'); R(336, 150, 10, 26, '#8a6a42'); g.append(sv('path', { d: 'M334 150h56', stroke: '#8a6a42', 'stroke-width': 3 }));
}
/* Frankreich-Karte (eigene, vereinfachte Umrisse): Frankreich mit Korsika grün, Nachbarländer grau, Meere blau */
const FRK = (lon, lat) => [((lon + 5.6) * 12.6 + 110).toFixed(1), ((51.4 - lat) * 18.4 + 12).toFixed(1)];
function franceMal(s, o = {}) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: papGlow('#3a78b4', '#2a5f98', '#1c4474') }));
  const pts = l => l.map((p, i) => (i ? 'L' : 'M') + FRK(p[0], p[1]).join(' ')).join('');
  const U = [[2.5, 51.05], [1.6, 50.9], [1.5, 50.1], [0.1, 49.5], [-1.2, 49.4], [-1.9, 49.7], [-1.5, 48.65], [-3, 48.8], [-4.7, 48.4], [-4.3, 47.8], [-2.5, 47.3], [-2.1, 46.8], [-1.2, 46.1], [-1.1, 45.3], [-1.2, 44.6], [-1.6, 43.4], [-0.3, 42.8], [1.7, 42.5], [3.1, 42.4], [3.1, 43.1], [4.2, 43.5], [5.4, 43.2], [6.6, 43.1], [7.5, 43.8], [6.9, 44.4], [7, 45.3], [6.9, 45.9], [6.1, 46.2], [6.9, 47.3], [7.6, 47.6], [7.8, 48.6], [8.2, 49], [6.4, 49.5], [4.9, 49.8], [4.2, 50.3], [3.2, 50.7]];
  const LAND = [
    [[2.5, 51.05], [3.3, 51.4], [4.1, 51.95], [4.2, 52.4], [20, 52.4], [20, 41.7], [18.1, 42.6], [16.4, 43.5], [15.2, 44.2], [14.5, 45.3], [13.9, 44.8], [13.6, 45.5], [13.1, 45.7], [12.4, 45.4], [12.4, 44.8], [12.3, 44.3], [13.5, 43.6], [14.2, 42.5], [15.2, 41.9], [16.1, 41.9], [16, 40.8], [13.4, 40.8], [13.1, 41.25], [12.2, 41.75], [11.7, 42.2], [11.1, 42.4], [10.5, 42.95], [10.3, 43.5], [9.8, 44.05], [8.9, 44.4], [8.2, 43.95], [7.5, 43.8], [6.4, 44], [5.5, 46], [6, 48.5], [3.5, 49.8], [2.2, 50.8]],
    [[-1.6, 43.4], [-3.8, 43.5], [-5.8, 43.65], [-7.8, 43.75], [-9.2, 43.1], [-8.8, 42.1], [-8.8, 40.8], [1, 40.8], [2.2, 41.35], [3.1, 41.85], [3.1, 42.4], [2.8, 42.7], [1.5, 42.9], [-0.3, 43.2]],
    [[-5.7, 50.1], [-5.1, 50], [-3.7, 50.2], [-3.3, 50.65], [-2.4, 50.55], [-1.3, 50.6], [0.3, 50.75], [1, 50.95], [1.4, 51.2], [1.4, 51.4], [0.7, 51.5], [1.2, 51.8], [1.6, 52.4], [-5.2, 52.4], [-5.1, 51.65], [-4.2, 51.55], [-3.1, 51.4], [-2.7, 51.6], [-3.1, 51.2], [-4.2, 51.2], [-4.6, 50.8]]];
  s.append(sv('path', { d: LAND.map(l => pts(l) + 'Z').join(''), fill: '#566a78' }));
  s.append(sv('path', { d: [[[3.4, 51.4], [5, 51.45], [5.8, 51.1], [6.1, 50.75], [6, 51.8], [7, 52.4]], [[6.1, 50.75], [6.1, 50.1], [6.5, 49.8], [6.4, 49.5]], [[6.1, 50.1], [5.8, 49.6]], [[7.6, 47.6], [8.6, 47.75], [9.6, 47.5], [10.9, 47.45], [13, 47.6], [12.9, 48.2], [13.8, 48.75], [12.2, 50.2], [15, 51], [14.7, 52.4]], [[9.6, 47.5], [9.6, 47.1], [10.4, 46.9], [12.2, 47.05], [13.7, 46.5], [13.7, 45.6]], [[10.4, 46.9], [10.2, 46.3], [9.3, 46.4], [9, 45.85], [8.4, 46.35], [7.9, 45.95], [6.9, 45.9]], [[-8.8, 41.9], [-8.1, 41.9], [-6.6, 41.95], [-6.2, 41.6], [-6.9, 40.8]]].map(pts).join(''), fill: 'none', stroke: '#8fa2b0', 'stroke-width': 0.8, 'stroke-linejoin': 'round' }));
  const K = [[9.35, 43], [9.55, 42.1], [9.2, 41.4], [8.6, 41.9], [8.6, 42.6], [9.1, 42.75]];
  s.append(sv('path', { d: pts(U) + 'Z' + pts(K) + 'Z', fill: '#5f9a62', stroke: '#f4ecd8', 'stroke-width': 1.4, filter: 'url(#frsch)' }));
  if (o.berge !== false) [[[6.4, 45.6], 1.2], [[0.4, 42.9], 1], [[2.9, 45.3], 0.8]].forEach(([[lo, la], k]) => { const [x, y] = FRK(lo, la); s.append(sv('path', { d: `M${x - 9 * k} ${+y + 5 * k}l${6 * k} ${-11 * k} ${4 * k} ${6 * k} ${3 * k} ${-4 * k} ${6 * k} ${9 * k}Z`, fill: '#b8b0a0', stroke: '#f4f6fb', 'stroke-width': 0.8 })); });
  const FL = { seine: [[4.6, 47.5], [3.3, 48.3], [2.35, 48.86], [1.1, 49.4], [0.2, 49.45]], loire: [[4, 45], [3.2, 46.8], [2, 47.9], [0.7, 47.4], [-1.55, 47.2], [-2.2, 47.25]], rhone: [[6.1, 46.2], [4.85, 45.75], [4.8, 44.5], [4.7, 43.5]], garonne: [[0.7, 42.8], [1.44, 43.6], [0.3, 44.4], [-0.58, 44.84], [-1, 45.5]], rhin: [[9.5, 47.6], [8.6, 47.75], [7.6, 47.6], [7.8, 48.6], [8.2, 49], [8.45, 49.5], [8.2, 50], [7.6, 50.35], [7, 50.95], [6.2, 51.8], [4.2, 51.9]] };
  Object.values(FL).forEach(l => s.append(sv('path', { d: pts(l), fill: 'none', stroke: '#7fc0e8', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })));
  const T = (lon, lat, t, c = '#cfe6f6') => { const [x, y] = FRK(lon, lat), e = tx(s, x, y, t, ''); e.setAttribute('style', `font:italic 600 10px var(--f-body);fill:${c}`); };
  T(-4.6, 45.6, 'Atlantique'); T(5.8, 41.65, 'Méditerranée'); T(-1.9, 50, 'Manche'); T(10.4, 50.4, 'Allemagne', '#dfe7f6');
}
/* Stadtplan zum Weg beschreiben: tout droit, à gauche, à droite */
function szWeg(ctx, o) {
  const s = board(ctx, 420, 200, o.label || 'Stadtplan mit Straßen; ein Pfeil läuft nach deinen Anweisungen'); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#8a9a7a' }));
  const X = [50, 160, 270, 380], Y = [36, 100, 164]; X.forEach(x => s.append(sv('rect', { x: x - 9, y: 0, width: 18, height: 200, fill: '#d8d2c4' }))); Y.forEach(y => s.append(sv('rect', { x: 0, y: y - 9, width: 420, height: 18, fill: '#d8d2c4' })));
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s.append(sv('rect', { x: X[i] + 15, y: Y[j] + 15, width: 80, height: 34, rx: 4, fill: (i + j) % 2 ? '#c9b89a' : '#b8c4a8' }));
  o.orte.forEach(([i, j, bild, name]) => { ikon(s, bild, X[i] + 55, Y[j] + 28, 0.7); const t = tx(s, X[i] + 55, Y[j] + 47, name, ''); t.setAttribute('style', 'font:italic 700 9.5px var(--f-body);fill:#1a2a3a'); });
  let px = o.start[0], py = o.start[1], ri = o.start[2];
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], pf = sv('g', {}); pf.append(sv('circle', { r: 11, fill: '#0c0640', stroke: '#ffc52e', 'stroke-width': 2 }), sv('path', { d: 'M0 -7L5 4H-5Z', fill: '#ffc52e' })); s.append(pf);
  const setz = () => pf.setAttribute('transform', `translate(${X[px]} ${Y[py]}) rotate(${ri * 90})`); setz();
  const geh = (was, txt) => { sag(txt); if (was === 0) { const nx = px + DX[ri], ny = py + DY[ri]; if (nx < 0 || nx > 3 || ny < 0 || ny > 2) { ctx.cap('Hier endet der Plan. Dreh dich um.'); return; } const x0 = X[px], y0 = Y[py]; px = nx; py = ny; play(ctx, 0.5, k => pf.setAttribute('transform', `translate(${lerp(x0, X[px], k).toFixed(1)} ${lerp(y0, Y[py], k).toFixed(1)}) rotate(${ri * 90})`), () => { const z = o.ziel; if (px === z[0] && py === z[1]) ctx.cap(o.da || 'Angekommen!'); }); } else { ri = (ri + was + 4) % 4; setz(); } };
  [['à gauche', -1, fr('à gauche')], ['tout droit', 0, fr('tout droit')], ['à droite', 1, fr('à droite')]].forEach(([l, w, t]) => { const b = sbtn(ctx, l, () => geh(w, t)); b.setAttribute('lang', 'fr'); });
  sbtn(ctx, 'Neu', () => { px = o.start[0]; py = o.start[1]; ri = o.start[2]; setz(); });
  const z = o.ziel; s.append(sv('circle', { cx: X[z[0]], cy: Y[z[1]], r: 15, fill: 'none', stroke: '#d83a3a', 'stroke-width': 2.4, 'stroke-dasharray': '4 3' }));
  return s;
}