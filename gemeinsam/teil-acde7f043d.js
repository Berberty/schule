'use strict';/*teil*/
/* Text mit lateinischen Wörtern zum Antippen (HTML unter dem Bild) */
function laText(ctx, zeilen, glossar) {
  const box = el('div', { class: 'la-txt', style: 'font:600 1.02rem/1.55 var(--f-body);color:#eef2fb;background:#1b1070;border:1px solid #5058b0;border-radius:10px;padding:.55rem .8rem;margin:.35rem 0 .2rem' });
  zeilen.forEach(z => { const p = el('div', {}); z.split(/(\s+)/).forEach(w => { if (/^\s+$/.test(w)) { p.append(document.createTextNode(' ')); return; } const key = w.toLowerCase().replace(/[^a-zäöüāēīōū]/g, ''); if (glossar[key]) { const sp = el('span', { text: w, style: 'border-bottom:1.5px dotted #6ea0ff;cursor:pointer' }); tap(sp, () => { box.querySelectorAll('span').forEach(q => q.style.color = ''); sp.style.color = '#ffc52e'; ctx.cap(`<i>${key}</i>: ${glossar[key]}`); }, key); p.append(sp); } else p.append(document.createTextNode(w)); }); box.append(p); });
  ctx.sceneEl.append(box); return box;
}


/* ---------- aus l6-2.js ---------- */
/* Grundriss eines römischen Hauses mit Atrium; Regen fällt ins Becken */
function domus(ctx, s, o = {}) {
  s.append(sv('rect', { x: 20, y: 20, width: 380, height: 170, rx: 4, fill: '#c9a878', stroke: '#6b4a2a', 'stroke-width': 4 }));
  const R = [[20, 20, 90, 60, 'cubiculum'], [20, 80, 90, 50, 'culina'], [20, 130, 90, 60, 'fauces'], [310, 20, 90, 60, 'cubiculum'], [310, 80, 90, 110, 'tablinum']];
  R.forEach(([x, y, w, h]) => s.append(sv('rect', { x, y, width: w, height: h, fill: '#b8946a', stroke: '#6b4a2a', 'stroke-width': 2 })));
  s.append(sv('rect', { x: 110, y: 20, width: 200, height: 170, fill: '#d8b88a' }));
  for (let i = 0; i < 10; i++) for (let k = 0; k < 8; k++) if ((i + k) % 2) s.append(sv('rect', { x: 110 + i * 20, y: 20 + k * 21.25, width: 20, height: 21.25, fill: '#c9a878', opacity: 0.5 }));
  s.append(sv('rect', { x: 170, y: 70, width: 80, height: 60, fill: '#2d5fb4', stroke: '#e9e3d5', 'stroke-width': 4 }));
  const tr = []; for (let i = 0; i < 14; i++) { const l = sv('path', { stroke: '#9ac0ff', 'stroke-width': 1.4, opacity: 0.8 }); s.append(l); tr.push(l); }
  const ri = []; for (let i = 0; i < 4; i++) { const c = sv('ellipse', { rx: 0, ry: 0, fill: 'none', stroke: '#cfe0ff', 'stroke-width': 1 }); s.append(c); ri.push(c); }
  loop(ctx, t => { tr.forEach((l, i) => { const q = (t * 1.4 + i / 14) % 1, x = 176 + (i * 37) % 68, y = 72 + q * 54; l.setAttribute('d', `M${x} ${y}l-2 6`); l.setAttribute('opacity', q < 0.9 ? 0.8 : 0); }); ri.forEach((c, i) => { const q = (t * 0.8 + i / 4) % 1; c.setAttribute('cx', 186 + i * 16); c.setAttribute('cy', 96 + (i % 2) * 14); c.setAttribute('rx', (q * 9).toFixed(1)); c.setAttribute('ry', (q * 4).toFixed(1)); c.setAttribute('opacity', (1 - q).toFixed(2)); }); });
  if (o.namen !== false) { tx(s, 210, 46, 'atrium', 'ink sm').setAttribute('style', 'font:italic 700 13px var(--f-body);fill:#3a2a18'); tx(s, 210, 150, 'impluvium', 'ink sm').setAttribute('style', 'font:italic 700 12px var(--f-body);fill:#3a2a18'); }
  return R;
}
/* Kleidungsstück an einem Haken */
function gewand(s, x, y, art, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M0 -6v6M-16 4Q0 -6 16 4', stroke: '#9aa7c7', 'stroke-width': 2, fill: 'none' }));
  if (art === 'tunica') g.append(sv('path', { d: 'M-16 4L-28 14L-22 24L-14 18V70H14V18L22 24L28 14L16 4Z', fill: '#c8a878', stroke: '#7a5a3a', 'stroke-width': 1.2 }), sv('path', { d: 'M-6 18v50M6 18v50', stroke: '#a8885a', 'stroke-width': 1 }));
  if (art === 'toga') { g.append(sv('path', { d: 'M-16 4L-30 18L-26 76H26L30 18L16 4Z', fill: '#f2efe6', stroke: '#a8a090', 'stroke-width': 1.2 })); [0, 1, 2, 3].forEach(i => g.append(sv('path', { d: `M-24 ${24 + i * 12}Q0 ${34 + i * 12} 24 ${16 + i * 12}`, stroke: '#c8c0b0', 'stroke-width': 1.4, fill: 'none' }))); g.append(sv('path', { d: 'M-26 76H26', stroke: '#a8283a', 'stroke-width': 4, opacity: 0 })); }
  if (art === 'stola') g.append(sv('path', { d: 'M-12 4L-18 14L-22 86H22L18 14L12 4Z', fill: '#5a7ac8', stroke: '#2d4a8a', 'stroke-width': 1.2 }), sv('path', { d: 'M-20 80H20', stroke: '#ffc52e', 'stroke-width': 2.5 }));
  if (art === 'bulla') g.append(sv('path', { d: 'M-10 4Q0 20 10 4', stroke: '#8a5a2c', 'stroke-width': 1.6, fill: 'none' }), sv('circle', { cy: 28, r: 11, fill: '#d8a83a', stroke: '#8a6a1c', 'stroke-width': 1.6 }), sv('path', { d: 'M-6 24a7 7 0 0 1 12 0', stroke: '#fff3c8', 'stroke-width': 1.4, fill: 'none' }));
  s.append(g); return g;
}
/* Rechenbrett mit Kugeln: Spalten (Zehner, Einer); gibt set(z, e) zurück */
function abakus(s, x, y) {
  const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('rect', { x: -70, y: -50, width: 140, height: 100, rx: 6, fill: '#6b4422', stroke: '#3a2412', 'stroke-width': 3 }), sv('rect', { x: -62, y: -42, width: 124, height: 84, fill: '#2a1e14' }));
  const K = [[], []]; [-24, 24].forEach((cx, c) => { g.append(sv('path', { d: `M${cx} -40V40`, stroke: '#9aa7c7', 'stroke-width': 1.5 })); for (let i = 0; i < 9; i++) { const b = sv('ellipse', { cx, cy: 0, rx: 13, ry: 4.2, fill: c ? '#e8c66a' : '#c8643a', stroke: '#3a2412', 'stroke-width': 0.8, style: 'transition:transform .3s' }); g.append(b); K[c].push(b); } });
  tx(g, -24, 64, 'Zehner', 'dim sm'); tx(g, 24, 64, 'Einer', 'dim sm');
  s.append(g);
  const set = (z, e) => [z, e].forEach((n, c) => K[c].forEach((b, i) => b.setAttribute('transform', `translate(0 ${i < n ? -36 + i * 8.6 : 36 - (8 - i) * 8.6})`)));
  set(0, 0); return set;
}
/* Pfeil zwischen zwei Punkten */
function pfeil(s, x1, y1, x2, y2, col = '#ffc52e') { const a = Math.atan2(y2 - y1, x2 - x1), g = sv('g', {}); g.append(sv('path', { d: `M${x1} ${y1}L${x2} ${y2}`, stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' }), sv('path', { d: `M${x2} ${y2}l${(-10 * Math.cos(a - 0.45)).toFixed(1)} ${(-10 * Math.sin(a - 0.45)).toFixed(1)}M${x2} ${y2}l${(-10 * Math.cos(a + 0.45)).toFixed(1)} ${(-10 * Math.sin(a + 0.45)).toFixed(1)}`, stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' })); s.append(g); return g; }
/* Wortkachel */
function kachel(s, x, y, w, txt, col = '#2a3560', rand = '#6ea0ff') { const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('rect', { x: -w / 2, y: -17, width: w, height: 34, rx: 8, fill: col, stroke: rand, 'stroke-width': 1.8 })); const t = tx(g, 0, 6, txt, ''); t.setAttribute('style', 'font:italic 700 17px var(--f-body)'); s.append(g); g.t = t; return g; }


/* ---------- aus l6-3.js ---------- */
function eule(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-18 30C-24 10 -22 -14 -14 -24L-16 -36L-6 -28C-2 -30 2 -30 6 -28L16 -36L14 -24C22 -14 24 10 18 30Z', fill: '#8a7458', stroke: '#4a3a24', 'stroke-width': 1.5 }));
  g.append(sv('path', { d: 'M-12 6C-8 14 -4 18 0 20C4 18 8 14 12 6', stroke: '#c8b08a', 'stroke-width': 1.4, fill: 'none' }), sv('path', { d: 'M-10 14c3 2 6 2 9 0M1 14c3 2 6 2 9 0', stroke: '#c8b08a', 'stroke-width': 1, fill: 'none' }));
  const aug = []; [-7, 7].forEach(cx => { g.append(sv('circle', { cx, cy: -14, r: 7, fill: '#efe6cf' })); const p = sv('circle', { cx, cy: -14, r: 3.4, fill: '#1a1408' }); g.append(p); aug.push(p); });
  const lid = sv('rect', { x: -15, y: -22, width: 30, height: 0, fill: '#8a7458' }); g.append(lid);
  g.append(sv('path', { d: 'M-3 -8L0 -2L3 -8Z', fill: '#d8a83a' }), sv('path', { d: 'M-10 30v4M-6 30v4M6 30v4M10 30v4', stroke: '#d8a83a', 'stroke-width': 2 }));
  s.append(g); g.aug = aug; g.lid = lid; return g;
}
function adler(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  const fl = sv('path', { d: 'M-4 -6C-20 -20 -40 -22 -52 -14C-40 -12 -30 -6 -24 0C-16 2 -8 0 -4 -6Z', fill: '#6b4a2a', stroke: '#3a2412', 'stroke-width': 1.2, style: 'transform-box:fill-box;transform-origin:right bottom' });
  g.append(fl, sv('path', { d: 'M-10 -4C-6 -16 6 -20 14 -18C20 -16 22 -10 18 -6C14 0 4 10 -6 12C-10 6 -12 0 -10 -4Z', fill: '#7a5a3a', stroke: '#3a2412', 'stroke-width': 1.2 }), sv('path', { d: 'M8 -20C12 -26 20 -26 22 -20C24 -16 22 -14 18 -14Z', fill: '#efe6cf', stroke: '#8a8070' }), sv('path', { d: 'M22 -20L28 -17L22 -15Z', fill: '#e8b83a' }), sv('circle', { cx: 18, cy: -19, r: 1.3, fill: '#1a1008' }), sv('path', { d: 'M-6 12L-14 22M-2 12L-6 22', stroke: '#e8b83a', 'stroke-width': 2 }));
  s.append(g); g.fl = fl; return g;
}
function blitz(s, x, y, k = 1, col = '#ffe066') { const p = sv('path', { d: 'M4 -30L-8 -2H2L-6 30L12 -6H2L10 -30Z', fill: col, stroke: '#c8a020', 'stroke-width': 1, transform: `translate(${x} ${y}) scale(${k})` }); s.append(p); return p; }
function sprechblase(s, x, y, w, txt, links = true) { const g = sv('g', { transform: `translate(${x} ${y})`, opacity: 0, style: 'transition:opacity .4s' }); g.append(sv('path', { d: `M0 0H${w}V30H${links ? 24 : w - 14}L${links ? 10 : w - 4} 42L${links ? 16 : w - 24} 30H0Z`, fill: '#eef2fb', stroke: '#9aa7c7', 'stroke-width': 1.2, 'stroke-linejoin': 'round' })); const t = tx(g, w / 2, 20, txt, 'ink sm'); t.setAttribute('style', 'font:italic 700 13px var(--f-body);fill:#0d1630'); s.append(g); g.t = t; return g; }


/* ---------- aus l6-4.js ---------- */
function holzpferd(s, k = 1) {
  const g = sv('g', { transform: `scale(${k})` });
  g.append(sv('path', { d: 'M-40 -30C-44 -44 -30 -52 -12 -52H22L30 -70L28 -86L40 -90L52 -74L58 -66L50 -60L40 -62L36 -50L32 -30Z', fill: '#a8783c', stroke: '#5a3a18', 'stroke-width': 2 }));
  for (let i = 0; i < 5; i++) g.append(sv('path', { d: `M${-36 + i * 14} -50V-32`, stroke: '#7a5428', 'stroke-width': 1.4 }));
  g.append(sv('path', { d: 'M-34 -30V-8M-24 -30V-8M18 -30V-8M28 -30V-8', stroke: '#8a5a2c', 'stroke-width': 6 }), sv('rect', { x: -44, y: -10, width: 80, height: 8, fill: '#6b4422' }));
  [-34, 26].forEach(x => g.append(sv('circle', { cx: x, cy: 0, r: 8, fill: '#5a3418', stroke: '#2a1808', 'stroke-width': 2 })));
  g.append(sv('path', { d: 'M28 -86C22 -80 20 -72 24 -64', stroke: '#5a3a18', 'stroke-width': 4, fill: 'none' }), sv('circle', { cx: 44, cy: -78, r: 2, fill: '#1a1008' }));
  const luke = sv('rect', { x: -14, y: -50, width: 18, height: 12, fill: '#5a3a18', style: 'transform-box:fill-box;transform-origin:left top;transition:transform .8s' }); g.append(luke);
  s.append(g); g.luke = luke; return g;
}
function stadtmauer(s, x, y, w, h, tor = true) {
  const g = sv('g', {}); g.append(sv('rect', { x, y, width: w, height: h, fill: '#a8946a', stroke: '#6a5a3a', 'stroke-width': 1.5 }));
  for (let i = 0; i < w / 14; i++) g.append(sv('rect', { x: x + i * 14, y: y - 8, width: 8, height: 8, fill: '#a8946a', stroke: '#6a5a3a' }));
  if (tor) g.append(sv('path', { d: `M${x + w / 2 - 18} ${y + h}V${y + h - 36}A18 18 0 0 1 ${x + w / 2 + 18} ${y + h - 36}V${y + h}Z`, fill: '#2a1e14' }));
  s.append(g); return g;
}
function schiff(s, k = 1, segel = '#efe6cf') {
  const g = sv('g', { transform: `scale(${k})` }); g.append(sv('path', { d: 'M-34 0H34L26 12H-26Z', fill: '#7a4a24', stroke: '#3a2412' }), sv('path', { d: 'M-34 0l-8 -10M34 0l10 -12', stroke: '#7a4a24', 'stroke-width': 3 }), sv('path', { d: 'M0 0V-44', stroke: '#3a2412', 'stroke-width': 2.4 }), sv('path', { d: 'M-20 -40H20V-12H-20Z', fill: segel, stroke: '#8a7a5a' }));
  for (let i = 0; i < 5; i++) g.append(sv('path', { d: `M${-20 + i * 9} 6l-6 10`, stroke: '#5a3418', 'stroke-width': 1.5 }));
  s.append(g); return g;
}


/* ---------- Karte Europa, Mittelmeer, Vorderasien (eigene, stark vereinfachte Zeichnung nach Längen- und Breitengraden; wie Geschichte)
   Ausschnitt 12° W bis 63° O, 58° N bis 30° N; KP(lon, lat) liefert den Bildpunkt (420 × 220) ---------- */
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
  nil: [[31.2,30],[30.9,31.4],[31.3,30],[32,31.3]]
};