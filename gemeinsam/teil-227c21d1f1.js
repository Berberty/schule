'use strict';/*teil*/
/* Jahreszahlen: negativ = vor Christus */
const NBS = ' ';
function zahl(n) { n = Math.round(Math.abs(n)); const s = String(n); return n >= 10000 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, NBS) : s; }
function jahr(y, nc = false) { return y < 0 ? zahl(y) + NBS + 'v.' + NBS + 'Chr.' : zahl(y) + (nc ? NBS + 'n.' + NBS + 'Chr.' : ''); }
/* Zeitstrahl: a, b = Jahre (negativ = v. Chr.), x0..x1 Bildbreite; gibt X(jahr) zurück */
function zeitstrahl(s, o) {
  const { a, b, x0 = 20, x1 = 400, y = 100, ticks = [], lab = true, cg = true } = o, X = v => x0 + (v - a) / (b - a) * (x1 - x0);
  s.append(sv('path', { d: `M${x0} ${y}H${x1 + 8}`, stroke: '#9aa7c7', 'stroke-width': 2.5 }), sv('path', { d: `M${x1 + 14} ${y}l-9 -5v10Z`, fill: '#9aa7c7' }));
  ticks.forEach(v => { s.append(sv('path', { d: `M${X(v)} ${y - 6}v12`, stroke: '#9aa7c7', 'stroke-width': 1.6 })); if (lab) tx(s, X(v), y + 22, v === 0 ? 'Christi Geburt' : jahr(v), 'dim sm'); });
  if (cg && a < 0 && b > 0) { s.append(sv('path', { d: `M${X(0)} ${y - 14}v28`, stroke: '#ffc52e', 'stroke-width': 2.5 })); tx(s, X(0) - 8, y - 20, 'v. Chr.', 'b sm', 'end'); tx(s, X(0) + 8, y - 20, 'n. Chr.', 'b sm', 'start'); }
  return X;
}
/* Lagerfeuer mit Holzscheiten, Flammen, Funken; set(k) regelt die Größe 0…1 */
function feuer(ctx, s, x, y, k = 1, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  const glow = sv('circle', { cx: 0, cy: -16, r: 70, fill: glowDef(s, '#ff9a3c', gid('fg')) }); g.append(glow);
  g.append(sv('path', { d: 'M-24 2L22 -10M-22 -10L24 2', stroke: '#5a3418', 'stroke-width': 7, 'stroke-linecap': 'round' }), sv('path', { d: 'M-24 2L22 -10M-22 -10L24 2', stroke: '#8a5a2c', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.7 }));
  [-26, -14, 0, 14, 26].forEach((a, i) => g.append(sv('ellipse', { cx: a, cy: 4, rx: 7, ry: 4.5, fill: i % 2 ? '#5b6788' : '#6f7a99' })));
  const F = [['#d8402a', 1.15], ['#ff8a2c', 0.9], ['#ffd25a', 0.55]].map(([c, q]) => { const p = sv('path', { d: 'M0 0C-15 -6 -15 -27 -2 -48C0 -36 8 -32 8 -22C12 -28 12 -34 10 -38C21 -25 17 -4 0 0Z', fill: c, transform: `scale(${q})`, style: 'transform-box:fill-box;transform-origin:center bottom' }); const w = sv('g', { transform: `translate(0 -4) scale(${q})` }); w.append(p); p.removeAttribute('transform'); g.append(w); return p; });
  const sparks = []; for (let i = 0; i < 7; i++) { const c = sv('circle', { r: 1.4, fill: '#ffd25a', opacity: 0 }); g.append(c); sparks.push([c, Math.random() * 3, (Math.random() - 0.5) * 24]); }
  s.append(g); let lev = o.level == null ? 1 : o.level;
  const set = v => { lev = v; F.forEach(f => f.parentNode.setAttribute('opacity', v > 0 ? 1 : 0)); glow.setAttribute('opacity', (0.15 + 0.85 * v).toFixed(2)); };
  set(lev);
  loop(ctx, t => { F.forEach((f, i) => { const a = 1 + 0.12 * Math.sin(t * (9 + i * 3) + i) + 0.06 * Math.sin(t * 23 + i * 2); f.style.transform = `scale(${(lev * (2 - a)).toFixed(3)},${(lev * a).toFixed(3)})`; }); glow.setAttribute('r', (60 + 8 * Math.sin(t * 7)).toFixed(1)); sparks.forEach(sp => { const q = ((t * 0.6 + sp[1]) % 1.6) / 1.6; sp[0].setAttribute('cx', (sp[2] * q + 4 * Math.sin(t * 3 + sp[1] * 5)).toFixed(1)); sp[0].setAttribute('cy', (-30 - 80 * q).toFixed(1)); sp[0].setAttribute('opacity', lev ? (0.9 * (1 - q)).toFixed(2) : 0); }); });
  g.set = set; g.glow = glow; return g;
}
/* Tiere als Umrisse (Füße auf y = 0, Blick nach rechts) */
function mammut(s, x, y, k = 1, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${o.flip ? -k : k} ${k})` }), st = o.paint ? { fill: o.paint, 'fill-opacity': 0.35, stroke: o.paint, 'stroke-width': 2.2, 'stroke-linejoin': 'round' } : { fill: o.fill || '#6b4a32', stroke: '#3a2618', 'stroke-width': 1.5, 'stroke-linejoin': 'round' };
  g.append(sv('path', Object.assign({ d: 'M-36 -8C-40 -24 -36 -40 -20 -46C-6 -52 10 -58 22 -58C34 -58 40 -48 40 -36C42 -24 44 -12 42 -4C41 0 37 1 36 -3C37 -12 35 -22 31 -26L28 -14L28 0L20 0L20 -14L4 -16L2 0L-6 0L-6 -14L-22 -14L-24 0L-32 0L-32 -6Z' }, st)));
  g.append(sv('path', { d: 'M33 -24C40 -10 30 -1 18 -6', fill: 'none', stroke: o.paint || '#efe6cf', 'stroke-width': 3, 'stroke-linecap': 'round' }));
  if (!o.paint) { g.append(sv('circle', { cx: 30, cy: -40, r: 1.6, fill: '#1a1008' })); for (let i = 0; i < 9; i++) g.append(sv('path', { d: `M${-24 + i * 6} -15l${i % 2 ? 2 : -2} 7`, stroke: '#4a3020', 'stroke-width': 1.6, 'stroke-linecap': 'round' })); }
  s.append(g); return g;
}
function rentier(s, x, y, k = 1, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${o.flip ? -k : k} ${k})` }), c = o.paint || o.fill || '#8a6a4a', st = o.paint ? { fill: c, 'fill-opacity': 0.35, stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' } : { fill: c, stroke: '#3a2a1a', 'stroke-width': 1.3, 'stroke-linejoin': 'round' };
  g.append(sv('path', Object.assign({ d: 'M-24 -16C-28 -26 -20 -32 -8 -32L12 -32C18 -32 20 -36 22 -42L30 -47L39 -40L35 -36L27 -36C25 -30 22 -24 18 -18L16 -14L17 0L13 0L12 -12L-13 -12L-15 0L-19 0L-20 -13Z' }, st)));
  g.append(sv('path', { d: 'M27 -46C24 -58 16 -64 8 -64M22 -56L26 -65M29 -46C32 -57 38 -63 45 -62M36 -58L41 -51', fill: 'none', stroke: o.paint || '#d8c8a8', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  if (!o.paint) g.append(sv('path', { d: 'M-6 -30C2 -26 12 -26 18 -30', stroke: '#e8dcc4', 'stroke-width': 3, fill: 'none', opacity: 0.6 }));
  s.append(g); return g;
}
/* Faustkeil mit Schlagnarben */
function faustkeil(s, x, y, k = 1, rot = 0) {
  const g = sv('g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${k})` });
  g.append(sv('path', { d: 'M0 -34C10 -24 18 -6 16 10C14 22 6 28 0 28C-6 28 -14 22 -16 10C-18 -6 -10 -24 0 -34Z', fill: '#a89a86', stroke: '#5a5040', 'stroke-width': 1.6 }));
  [['M0 -30C4 -20 6 -10 4 0', 0.5], ['M-4 -16C-10 -6 -10 6 -6 16', 0.4], ['M6 -4C12 4 12 14 6 22', 0.4], ['M-12 4C-8 10 -2 12 4 10', 0.3]].forEach(([d, o]) => g.append(sv('path', { d, fill: 'none', stroke: '#5a5040', 'stroke-width': 1.2, opacity: o })));
  g.append(sv('path', { d: 'M-8 -12C-4 -22 2 -26 4 -26', stroke: '#e8e0d0', 'stroke-width': 1.6, fill: 'none', opacity: 0.6 }));
  s.append(g); return g;
}
/* Gefäß der Jungsteinzeit mit Bandmuster */
function topf(s, x, y, k = 1, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-20 -40C-28 -30 -30 -12 -22 -2C-14 6 14 6 22 -2C30 -12 28 -30 20 -40Z', fill: o.fill || '#a8683a', stroke: '#5a3418', 'stroke-width': 1.6 }));
  g.append(sv('path', { d: 'M-20 -40H20', stroke: '#5a3418', 'stroke-width': 2 }));
  if (o.muster !== false) { g.append(sv('path', { d: 'M-24 -28C-12 -20 -4 -34 6 -26S20 -22 25 -28M-24 -20C-12 -12 -4 -26 6 -18S20 -14 25 -20', fill: 'none', stroke: '#3a2010', 'stroke-width': 1.5, opacity: 0.8 })); [-14, -2, 10].forEach(a => g.append(sv('circle', { cx: a, cy: -9, r: 1.4, fill: '#3a2010' }))); }
  g.append(sv('path', { d: 'M-16 -34C-20 -24 -20 -14 -16 -8', stroke: '#e8b088', 'stroke-width': 2, fill: 'none', opacity: 0.45 }));
  s.append(g); return g;
}
/* Getreideähre */
function aehre(s, x, y, h = 40, col = '#e8c66a') {
  const g = sv('g', { transform: `translate(${x} ${y})` }), k = sv('g', { style: 'transform-box:fill-box;transform-origin:center bottom' }); g.append(k);
  k.append(sv('path', { d: `M0 0V${-h}`, stroke: '#b89a4a', 'stroke-width': 1.8 }));
  for (let i = 0; i < 5; i++) { const yy = -h + 4 + i * 5; k.append(sv('ellipse', { cx: -3, cy: yy, rx: 2.6, ry: 4, fill: col, transform: `rotate(-25 -3 ${yy})` }), sv('ellipse', { cx: 3, cy: yy, rx: 2.6, ry: 4, fill: col, transform: `rotate(25 3 ${yy})` })); }
  k.append(sv('path', { d: `M0 ${-h - 2}v-8M-3 ${-h + 2}l-4 -9M3 ${-h + 2}l4 -9`, stroke: col, 'stroke-width': 1, opacity: 0.8 }));
  s.append(g); g.inner = k; return g;
}
/* Zelt aus Fellen */
function zelt(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-30 0L0 -46L30 0Z', fill: '#8a6a4a', stroke: '#4a3020', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }), sv('path', { d: 'M-4 -54L4 -38M4 -54L-4 -38M0 -46L-8 0', stroke: '#c8a878', 'stroke-width': 2 }), sv('path', { d: 'M-8 0L0 -26L8 0Z', fill: '#2a1a10' }));
  g.append(sv('path', { d: 'M-20 -14l10 2M12 -22l8 4M-12 -30l6 2', stroke: '#5a4030', 'stroke-width': 1.4 }));
  s.append(g); return g;
}
/* Strauch mit Beeren */
function strauch(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), B = [];
  [[-12, -12, 12], [6, -16, 14], [16, -6, 10], [-4, -4, 11]].forEach(([a, b, r]) => g.append(sv('circle', { cx: a, cy: b, r, fill: '#2f5a3a' })));
  [[-10, -16], [2, -22], [12, -12], [-2, -8], [16, -2], [8, -4]].forEach(([a, b]) => { const c = sv('circle', { cx: a, cy: b, r: 2.6, fill: '#c0304a' }); g.append(c); B.push(c); });
  s.append(g); g.beeren = B; return g;
}
/* Erdschichten-Profil; gibt die Schicht-Grenzen zurück */
function erdprofil(s, x, y, w, schichten) {
  let yy = y; const out = [];
  schichten.forEach(([h, c], i) => { const r = RND(i + 5); let d = `M${x} ${yy}`; for (let k = 1; k <= 10; k++) d += `L${(x + w * k / 10).toFixed(1)} ${(yy + (r() - 0.5) * 4).toFixed(1)}`; d += `V${yy + h}H${x}Z`; s.append(sv('path', { d, fill: c, stroke: '#0d1630', 'stroke-width': 0.6 })); for (let k = 0; k < w * h / 220; k++) s.append(sv('circle', { cx: (x + r() * w).toFixed(1), cy: (yy + 3 + r() * (h - 6)).toFixed(1), r: (0.7 + r() * 1.4).toFixed(1), fill: '#0d1630', opacity: 0.25 })); out.push([yy, yy + h]); yy += h; });
  return out;
}
/* Karte Europa, Mittelmeer und Vorderasien (eigene, stark vereinfachte Zeichnung nach Längen- und Breitengraden)
   Ausschnitt 12° W bis 63° O, 58° N bis 30° N; P(lon, lat) liefert den Bildpunkt (420 × 220) */
const KARTE = {
  med: [[-5.6,36],[-4.4,36.7],[-2,36.8],[0,38.7],[-0.3,39.5],[0.9,41],[3.2,41.9],[3.1,43],[4.8,43.4],[6.5,43.1],[7.5,43.8],[8.8,44.4],[10.2,43.9],[10.5,42.9],[11.2,42.4],[12.5,41.7],[14,40.8],[15.6,40],[15.7,38.3],[16.6,38.4],[17.1,39],[16.5,39.7],[17.2,40.5],[18.5,40.1],[16.2,41.4],[14.1,42.5],[13.6,43.5],[12.3,44.5],[12.4,45.4],[13.6,45.7],[14.5,45.2],[15.9,43.6],[17.4,43.1],[18.6,42.4],[19.4,41.8],[19.4,40.3],[20.2,39.4],[21.1,38.3],[21.6,37],[22.4,36.4],[22.9,36.5],[23.2,38],[24,38.2],[22.9,39.3],[22.6,40.3],[23.9,40.4],[24.6,40.9],[26,40.8],[26.2,40.1],[26.6,39],[27.2,37.9],[27.4,37],[28.2,36.7],[29.6,36.2],[30.6,36.8],[32,36.4],[34,36.3],[35.9,36.8],[35.9,35.5],[35,33.5],[34.5,31.5],[32.3,31.2],[30,31.3],[29,30.9],[25,31.6],[20,30.8],[19.5,30.3],[20.1,32.2],[15.6,31.6],[13,32.8],[11,33.3],[10.2,34.2],[11.1,35.2],[10.4,36.8],[9.8,37.3],[8.6,36.9],[5,36.8],[1.4,36.5],[-1,35.6],[-2.2,35.1],[-5.3,35.9]],
  atl: [[-12,58],[8,58],[8.5,56.5],[8,55],[7,53.5],[4.8,53],[4,51.5],[2,51],[1.5,50],[-1.5,49.6],[-1.9,48.7],[-4.5,48.5],[-2.5,47.3],[-1.2,46],[-1.5,44],[-1.8,43.4],[-4,43.4],[-8,43.7],[-9.3,43],[-8.8,41],[-9.4,39],[-8.8,37],[-7.4,37.2],[-6,36.3],[-5.6,36],[-6,35.8],[-9.8,30],[-12,30]],
  schwarz: [[29,41.1],[28,41.5],[28.6,43.5],[28,45.4],[29.7,45.4],[30.7,46.5],[33,46],[32.5,45.4],[33.5,44.5],[35,45],[36.5,45.2],[38,47],[39.3,47],[37.5,44.8],[40,43.5],[41.6,41.6],[38,41],[35.5,41.7],[34,42],[31.3,41.1]],
  kasp: [[46.7,44.5],[47.5,45.6],[49.2,46.4],[51.5,47],[53,46.8],[53.2,45.3],[51.3,44.5],[50.3,44.3],[51.2,43.1],[52.7,42.4],[52.8,41.2],[54,40.9],[53.9,37.3],[51.6,36.8],[50.3,37.3],[49,37.6],[48.9,38.4],[49.4,40.2],[50.3,40.4],[49.2,41.1],[48.6,41.9],[47.5,42.9]],
  ost: [[12.9,55.4],[14.3,54],[18.5,54.6],[21.2,55.3],[21.1,57],[22.5,57.6],[24.3,57.2],[24,58],[16.5,58],[16.5,56.2],[14.5,56],[12.6,56],[12,57.5],[10.5,57.6],[10.6,56]],
  rot: [[32.5,30],[33.4,28.2],[34.5,28.1],[35,30],[34.6,30],[33.6,28.8],[32.7,30]],
  golf: [[47.9,30],[48.6,29.9],[50.2,30.1],[51,29.2],[54,30]],
  gb: [[-5.7,50],[1.4,51.2],[1.7,52.7],[0,53.5],[-0.5,54.5],[-1.6,55.6],[-2,57.6],[-3,58],[-5,58],[-6,56.5],[-4.8,55],[-3,54.3],[-3.1,53.3],[-4.5,52.5],[-4.2,51.6],[-5.6,51.8]],
  ir: [[-6,52.1],[-6.2,53.9],[-5.6,55.2],[-8.2,55.2],[-10,54.2],[-10.2,51.8],[-8,51.6]],
  inseln: [[[12.4,38.1],[15.6,38.3],[15.1,36.7],[12.4,37.8]], [[8.4,41.1],[9.8,41],[9.6,39.1],[8.4,39]], [[8.6,43],[9.4,42.9],[9.5,41.4],[8.7,41.8]], [[23.5,35.6],[26.3,35.2],[24.5,34.9]], [[32.3,35],[34.6,35.6],[33.8,34.6],[32.4,34.7]]],
  donau: [[8.5,48],[10,48.5],[12,49],[13.5,48.6],[16.4,48.2],[19,47.6],[19,45.5],[21,44.7],[22.5,44.2],[25,43.7],[28,45],[29.6,45.2]],
  rhein: [[9.5,47.6],[7.6,47.6],[8.3,49],[8.2,50],[7,50.7],[6.5,51.8],[4.5,51.9]],
  euphrat: [[38.5,38.8],[38,36.5],[40.5,34.4],[44.4,32.5],[47.5,30.5]],
  tigris: [[40,38],[42.2,37.1],[43.1,36.3],[44.4,33.3],[46.5,31.2],[47.5,30.5]],
  nil: [[31.2,30],[30.9,31.4],[31.3,30],[32,31.3]]
};