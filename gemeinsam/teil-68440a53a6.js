'use strict';/*teil*/
function griechenlandKarte(ctx, s, o = {}) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 290, fill: '#14306a' }));
  const wv = []; for (let i = 0; i < 14; i++) { const p = sv('path', { d: `M${(i * 37) % 400 + 10} ${(i * 71) % 260 + 20}q5 -3 10 0t10 0`, stroke: '#3a5aa0', 'stroke-width': 1.2, fill: 'none', opacity: 0.5 }); s.append(p); wv.push(p); }
  loop(ctx, t => wv.forEach((p, i) => p.setAttribute('transform', `translate(${(4 * Math.sin(t * 0.8 + i)).toFixed(1)} 0)`)));
  const L = { fill: '#5a6a44', stroke: '#9ab0d8', 'stroke-width': 1, 'stroke-linejoin': 'round' };
  ['festland', 'pelop', 'asien'].forEach(k => s.append(sv('path', Object.assign({ d: gpath(GR[k]) }, L)))); GR.inseln.forEach(p => s.append(sv('path', Object.assign({ d: gpath(p) }, L))));
  const B = sv('g', {}); [[20.8, 40.2], [21.2, 39.6], [21.5, 39.1], [21.8, 38.75], [22.35, 40.08], [22.2, 38.55], [22.6, 38.55], [22.2, 37.4], [22.4, 37.75], [21.9, 37.7], [22.3, 37], [23.2, 38.25], [24, 41.3], [25, 41.4], [28.6, 39.2], [29.3, 37.8], [28.3, 38.2]].forEach(([a, b]) => { const [x, y] = GP(a, b); B.append(sv('path', { d: `M${x - 7} ${y + 4}l7 -10 7 10Z`, fill: '#8a8a6a', stroke: '#c8c8a8', 'stroke-width': 0.7 }), sv('path', { d: `M${x - 2} ${y - 3}l2 -3 2 3Z`, fill: '#eef2fb' })); }); s.append(B);
  const P = {}; (o.orte || []).forEach(n => { const [x, y] = GP(...GR.orte[n]), g = sv('g', {}); g.append(sv('circle', { cx: x, cy: y, r: 11, fill: 'transparent' }), sv('circle', { cx: x, cy: y, r: 4, fill: '#ffc52e', stroke: '#0d1630', 'stroke-width': 1.4 })); g.lab = tx(g, x + (o.links && o.links.includes(n) ? -7 : 7), y + 4, n, 'sm', o.links && o.links.includes(n) ? 'end' : 'start'); s.append(g); P[n] = g; });
  if (o.namen !== false) [['Ägäis', 25.2, 39.3], ['Ionisches Meer', 20.9, 36.5], ['Kleinasien', 28.7, 38.9]].forEach(([n, a, b]) => { const [x, y] = GP(a, b); tx(s, x, y, n, (n === 'Kleinasien' ? 'fs-h' : 'b') + ' sm'); });
  return { B, P };
}
/* Säulentempel mit Giebel */
function tempel(s, x, y, w, h, o = {}) {
  const g = sv('g', {}), c = o.col || '#e8e4da', st = o.stroke || '#9a9488', n = o.n || 8;
  g.append(sv('path', { d: `M${x - w / 2 - 6} ${y}h${w + 12}v-5h${-w - 12}Z`, fill: c, stroke: st, 'stroke-width': 1 }), sv('path', { d: `M${x - w / 2 - 3} ${y - 5}h${w + 6}v-4h${-w - 6}Z`, fill: c, stroke: st, 'stroke-width': 1 }));
  for (let i = 0; i < n; i++) { const cx = x - w / 2 + (i + 0.5) * w / n, cw = w / n * 0.5; g.append(sv('rect', { x: cx - cw / 2, y: y - 9 - h * 0.62, width: cw, height: h * 0.62, fill: c, stroke: st, 'stroke-width': 0.6 }), sv('path', { d: `M${cx} ${y - 9 - h * 0.62}v${h * 0.62}`, stroke: st, 'stroke-width': 0.4, opacity: 0.6 })); }
  g.append(sv('path', { d: `M${x - w / 2 - 4} ${y - 9 - h * 0.62}h${w + 8}v-${h * 0.12}h${-w - 8}Z`, fill: c, stroke: st, 'stroke-width': 1 }), sv('path', { d: `M${x - w / 2 - 6} ${y - 9 - h * 0.74}L${x} ${y - h}L${x + w / 2 + 6} ${y - 9 - h * 0.74}Z`, fill: c, stroke: st, 'stroke-width': 1 }));
  s.append(g); return g;
}
/* Triere: drei Reihen Ruder, Rammsporn; rudern(t) bewegt die Ruder */
function triere(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), R = [];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 14; i++) { const l = sv('path', { stroke: '#c8a878', 'stroke-width': 1.2 }); l.o = [-60 + i * 8.5 + r * 2, -4 - r * 5, r]; g.append(l); R.push(l); }
  g.append(sv('path', { d: 'M-74 -20C-60 2 50 2 70 -10L84 -6L70 -2C50 8 -60 8 -78 -14Z', fill: '#5a3a24', stroke: '#c8a060', 'stroke-width': 1.2 }), sv('path', { d: 'M-70 -16H66', stroke: '#c0304a', 'stroke-width': 2 }), sv('circle', { cx: 58, cy: -9, r: 2.2, fill: '#eef2fb' }), sv('circle', { cx: 58, cy: -9, r: 1, fill: '#0d1630' }), sv('path', { d: 'M-74 -20C-82 -30 -80 -40 -70 -42', stroke: '#5a3a24', 'stroke-width': 3, fill: 'none' }));
  g.append(sv('path', { d: 'M0 -18V-62', stroke: '#5a3418', 'stroke-width': 2 }), sv('path', { d: 'M-22 -58H22V-26H-22Z', fill: '#efe6cf', stroke: '#b8a478' }));
  s.append(g); g.rudern = t => R.forEach(l => { const [x0, y0, r] = l.o, a = Math.sin(t * 3 + r * 0.4) * 0.5; l.setAttribute('d', `M${x0} ${y0}l${(8 * Math.sin(a)).toFixed(1)} ${(14 + r * 3).toFixed(1)}`); }); g.rudern(0); return g;
}
/* Amphore mit Mäander */
function amphore(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-8 -60h16l-2 10C18 -46 26 -30 24 -10C22 6 10 16 4 20h-8C-10 16 -22 6 -24 -10C-26 -30 -18 -46 -6 -50Z', fill: '#c8743a', stroke: '#5a2a10', 'stroke-width': 1.5 }), sv('path', { d: 'M-8 -54C-20 -54 -22 -40 -14 -36M8 -54C20 -54 22 -40 14 -36', stroke: '#5a2a10', 'stroke-width': 3, fill: 'none' }), sv('path', { d: 'M-4 20h8v6h-8Z', fill: '#3a1a08' }));
  let d = ''; for (let i = 0; i < 8; i++) { const a = -22 + i * 5.5; d += `M${a} -36h4v-4h-2v2`; } g.append(sv('path', { d, stroke: '#1a0a04', 'stroke-width': 1.2, fill: 'none' }), sv('path', { d: 'M-24 -6H24M-20 8H20', stroke: '#1a0a04', 'stroke-width': 1.4 }));
  s.append(g); return g;
}
function eule(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), aug = sv('g', {}); g.append(sv('path', { d: 'M-14 16C-18 0 -16 -14 -10 -20L-12 -28L-4 -22H4L12 -28L10 -20C16 -14 18 0 14 16Z', fill: '#8a7a5a', stroke: '#3a2a1a', 'stroke-width': 1.2 }), sv('path', { d: 'M-8 2l4 4M0 4l4 4M-6 10l4 4', stroke: '#5a4a3a', 'stroke-width': 1.2 })); aug.append(sv('circle', { cx: -5, cy: -12, r: 4.5, fill: '#ffd75e' }), sv('circle', { cx: 5, cy: -12, r: 4.5, fill: '#ffd75e' }), sv('circle', { cx: -5, cy: -12, r: 2, fill: '#1a1008' }), sv('circle', { cx: 5, cy: -12, r: 2, fill: '#1a1008' })); g.append(aug, sv('path', { d: 'M-1.5 -7h3l-1.5 3Z', fill: '#c8a060' })); s.append(g); g.augen = aug; return g; }
function olivenbaum(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-4 0C-2 -12 -8 -20 -4 -30M2 0C4 -14 10 -18 8 -30M0 -20C-6 -26 -14 -28 -18 -34', stroke: '#6a5a3a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' })); [[-14, -38, 12], [6, -40, 14], [-4, -50, 12], [16, -32, 9], [-22, -30, 8]].forEach(([a, b, r]) => g.append(sv('ellipse', { cx: a, cy: b, rx: r, ry: r * 0.7, fill: '#7a9a6a' }))); [[-12, -40], [8, -44], [-2, -48], [14, -34]].forEach(([a, b]) => g.append(sv('ellipse', { cx: a, cy: b, rx: 1.8, ry: 2.4, fill: '#2a3a1a' }))); s.append(g); return g; }
/* Karte Bayern und Alpenvorland (eigene, vereinfachte Zeichnung): 9° bis 14° O, 49,6° bis 47,6° N, Bild 420 × 250 */
const BP = (lon, lat) => [(lon - 9) * 84, (49.6 - lat) * 125];
function bpath(pts, close = false) { return pts.map((p, i) => { const [x, y] = BP(p[0], p[1]); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('') + (close ? 'Z' : ''); }
const BY = {
  donau: [[9, 48.2], [9.99, 48.4], [10.5, 48.55], [11, 48.72], [11.43, 48.76], [11.88, 48.92], [12.1, 49.02], [12.57, 48.88], [12.96, 48.83], [13.47, 48.57], [14, 48.45]],
  inn: [[11.4, 47.27], [12.17, 47.58], [12.12, 47.86], [12.23, 48.06], [12.52, 48.25], [13.03, 48.26], [13.47, 48.57]],
  lech: [[10.7, 47.57], [10.88, 48.05], [10.9, 48.37], [10.95, 48.72]],
  isar: [[11.26, 47.44], [11.56, 47.76], [11.58, 48.14], [12.15, 48.54], [12.96, 48.83]],
  salzach: [[13.04, 47.6], [13.04, 47.8], [12.9, 48.05], [13.03, 48.26]],
  limes: [[9, 48.85], [9.6, 48.9], [10.2, 48.95], [10.75, 49.12], [11.2, 49.08], [11.5, 48.95], [11.78, 48.85]],
  orte: { 'Augusta Vindelicum': [10.9, 48.37, 'Augsburg'], 'Castra Regina': [12.1, 49.02, 'Regensburg'], 'Cambodunum': [10.31, 47.73, 'Kempten'], 'Castra Batava': [13.47, 48.57, 'Passau'], 'Bedaium': [12.48, 47.93, 'Seebruck am Chiemsee'], 'Iuvavum': [13.04, 47.8, 'Salzburg'], 'Abusina': [11.78, 48.85, 'Eining bei Kelheim'] }
};
function bayernKarte(ctx, s, o = {}) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 250, fill: '#4a5a3a' }));
  const R = RND(17); for (let i = 0; i < 40; i++) s.append(sv('circle', { cx: (R() * 420).toFixed(0), cy: (R() * 200).toFixed(0), r: (2 + R() * 4).toFixed(1), fill: '#3a4a2e', opacity: 0.6 }));
  const al = sv('g', {}); for (let i = 0; i < 16; i++) { const x = 10 + i * 27, y = 244 + (i % 3) * 4; al.append(sv('path', { d: `M${x - 18} ${y + 20}l18 -26 18 26Z`, fill: '#7a8a9a', stroke: '#c8d4e4', 'stroke-width': 0.8 }), sv('path', { d: `M${x - 6} ${y - 2}l6 -4 6 4l-3 2Z`, fill: '#eef2fb' })); } s.append(al);
  const [cx, cy] = BP(12.43, 47.88); s.append(sv('ellipse', { cx, cy, rx: 13, ry: 9, fill: '#2f66c4', stroke: '#7fb0ff', 'stroke-width': 1 }));
  const fl = []; ['donau', 'inn', 'lech', 'isar', 'salzach'].forEach(k => { const p = sv('path', { d: bpath(BY[k]), fill: 'none', stroke: '#5a9cff', 'stroke-width': k === 'donau' ? 4 : 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); s.append(p); fl.push(p); });
  const flow = sv('path', { d: bpath(BY.donau), fill: 'none', stroke: '#cfe3ff', 'stroke-width': 1.2, 'stroke-dasharray': '3 10' }); s.append(flow); loop(ctx, t => flow.setAttribute('stroke-dashoffset', (-t * 12).toFixed(1)));
  [['Donau', 11.2, 48.82], ['Inn', 12.3, 47.7], ['Lech', 10.75, 48.1], ['Isar', 11.27, 47.86]].forEach(([n, a, b]) => { const [x, y] = BP(a, b); tx(s, x, y, n, n === 'Alpen' ? 'sm' : 'b sm'); });
  let lim = null; if (o.limes !== false) { lim = sv('path', { d: bpath(BY.limes), fill: 'none', stroke: '#ff8a4c', 'stroke-width': 3, 'stroke-dasharray': '6 3' }); s.append(lim); }
  const P = {}; (o.orte || []).forEach(n => { const [lo, la] = BY.orte[n], [x, y] = BP(lo, la), g = sv('g', {}); g.append(sv('circle', { cx: x, cy: y, r: 11, fill: 'transparent' }), sv('rect', { x: x - 4.5, y: y - 4.5, width: 9, height: 9, fill: '#ffc52e', stroke: '#0d1630', 'stroke-width': 1.4 })); g.lab = tx(g, x + (o.links && o.links.includes(n) ? -8 : 8), y + 4, o.heute ? BY.orte[n][2] : n, 'sm', o.links && o.links.includes(n) ? 'end' : 'start'); s.append(g); P[n] = g; });
  return { lim, P };
}
/* Rutenbündel mit Beil (Zeichen der Amtsgewalt) */
function fasces(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); for (let i = 0; i < 7; i++) g.append(sv('path', { d: `M${-9 + i * 3} -30V30`, stroke: '#a8723c', 'stroke-width': 3, 'stroke-linecap': 'round' })); g.append(sv('path', { d: 'M-12 -16h24M-12 0h24M-12 16h24', stroke: '#c0304a', 'stroke-width': 3 }), sv('path', { d: 'M8 -34C22 -40 26 -24 12 -22Z', fill: '#c8d0dc', stroke: '#6a7080' })); s.append(g); return g; }
/* Menora mit sieben Lichtern; licht(n) zündet n Lichter */
function menora(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), F = []; [12, 24, 36].forEach(d => g.append(sv('path', { d: `M${-d} -40C${-d} ${-14 + d * 0.2} ${d} ${-14 + d * 0.2} ${d} -40`, stroke: '#ffc52e', 'stroke-width': 3.5, fill: 'none' }))); g.append(sv('path', { d: 'M0 -44V10M-16 18H16', stroke: '#ffc52e', 'stroke-width': 3.5 })); [-36, -24, -12, 0, 12, 24, 36].forEach(xx => { const f = sv('path', { d: `M${xx} -58c4 5 5 8 5 10a5 5 0 0 1-10 0c0-2 1-5 5-10Z`, fill: '#ffd75e', opacity: 0 }); g.append(f); F.push(f); }); s.append(g); g.licht = n => F.forEach((f, i) => f.setAttribute('opacity', i < n ? 1 : 0)); return g; }

/* Maske „nur Land“ für Flächen auf der Europakarte (Meere bleiben frei) */
function landMaske(s) {
  const id = gid('lm'), m = sv('mask', { id }), d = sv('defs', {}); m.append(sv('rect', { x: 0, y: 0, width: 420, height: 220, fill: '#fff' }));
  ['atl', 'med', 'schwarz', 'kasp', 'ost', 'rot', 'golf'].forEach(k => m.append(sv('path', { d: kpath(KARTE[k]), fill: '#000' })));
  ['gb', 'ir'].forEach(k => m.append(sv('path', { d: kpath(KARTE[k]), fill: '#fff' }))); KARTE.inseln.forEach(p => m.append(sv('path', { d: kpath(p), fill: '#fff' })));
  d.append(m); s.append(d); return `url(#${id})`;
}