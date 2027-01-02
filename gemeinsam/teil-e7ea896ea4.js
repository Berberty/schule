'use strict';/*teil*/
/* Karte Ägypten (eigene Zeichnung nach Längen- und Breitengraden): 22° bis 38° O, 33° bis 23° N, Bild 420 × 240 */
const AP = (lon, lat) => [(lon - 22) * 26.25, (33 - lat) * 24];
function apath(pts, close = true) { return pts.map((p, i) => { const [x, y] = AP(p[0], p[1]); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('') + (close ? 'Z' : ''); }
const AEG = {
  mittelmeer: [[22, 32.3], [24, 32.05], [25.15, 31.55], [27.2, 31.35], [29, 30.85], [29.9, 31.2], [30.4, 31.45], [31.1, 31.6], [31.8, 31.5], [32.3, 31.25], [33.8, 31.13], [34.45, 31.5], [34.8, 32.3]],
  rotes: [[32.55, 29.95], [32.9, 29.5], [33.3, 28.7], [33.9, 28], [34.25, 27.75], [34.45, 28.3], [34.7, 29.1], [34.95, 29.55], [34.85, 28.8], [35.2, 28.1], [35.6, 27.4], [36.5, 26], [37.2, 25], [38, 24.1], [38, 22.5], [36.6, 22.5], [35.8, 23.4], [35.5, 23.9], [34.6, 25.3], [33.9, 26.7], [33.6, 27.3], [32.9, 28.4], [32.6, 29.4]],
  nil: [[31.6, 22.5], [32.0, 22.8], [32.6, 23.2], [32.9, 23.7], [32.9, 24.1], [32.95, 24.45], [32.87, 24.98], [32.55, 25.3], [32.65, 25.7], [32.73, 26.16], [32.25, 26.05], [31.9, 26.3], [31.7, 26.55], [31.18, 27.18], [30.85, 27.75], [30.75, 28.1], [31.0, 28.7], [31.1, 29.07], [31.25, 29.6], [31.23, 30.05]],
  rosette: [[31.23, 30.05], [31.0, 30.4], [30.7, 30.9], [30.4, 31.45]], damiette: [[31.23, 30.05], [31.3, 30.5], [31.55, 31.0], [31.8, 31.5]],
  delta: [[30.25, 31.4], [31.0, 30.3], [31.23, 30.0], [31.5, 30.3], [32.2, 31.25], [31.8, 31.5], [31.1, 31.6], [30.4, 31.45]],
  orte: { 'Memphis': [31.25, 29.85], 'Gizeh': [31.13, 29.98], 'Theben': [32.65, 25.7], 'Assuan': [32.9, 24.1], 'Alexandria': [29.9, 31.2] }
};
function aegyptenKarte(ctx, s, o = {}) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 240, fill: '#7a6640' }));
  const R = RND(11); for (let i = 0; i < 90; i++) s.append(sv('path', { d: `M${(R() * 420).toFixed(0)} ${(R() * 240).toFixed(0)}q6 -3 12 0`, stroke: '#9a8456', 'stroke-width': 1.4, fill: 'none', opacity: 0.5 }));
  s.append(sv('path', { d: apath(AEG.mittelmeer.concat([[34.8, 33.3], [22, 33.3]])), fill: '#14306a', stroke: '#5a86d6', 'stroke-width': 1 }), sv('path', { d: apath(AEG.rotes), fill: '#14306a', stroke: '#5a86d6', 'stroke-width': 1 }));
  const fl = sv('g', {}); fl.append(sv('path', { d: apath(AEG.delta), fill: '#3f7a3a' }), sv('path', { d: apath(AEG.nil, false), fill: 'none', stroke: '#3f7a3a', 'stroke-width': 11, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  const [fx, fy] = AP(30.75, 29.3); fl.append(sv('ellipse', { cx: fx, cy: fy, rx: 8, ry: 5, fill: '#3f7a3a' })); s.append(fl);
  const nil = sv('g', {}); ['nil', 'rosette', 'damiette'].forEach(k => nil.append(sv('path', { d: apath(AEG[k], false), fill: 'none', stroke: '#5a9cff', 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })));
  const flow = sv('path', { d: apath(AEG.nil, false), fill: 'none', stroke: '#cfe3ff', 'stroke-width': 1.2, 'stroke-dasharray': '3 10' }); nil.append(flow); s.append(nil);
  loop(ctx, t => flow.setAttribute('stroke-dashoffset', (t * 12).toFixed(1)));
  const P = {};
  (o.orte || ['Memphis', 'Theben']).forEach(n => { const [x, y] = AP(...AEG.orte[n]), g = sv('g', {}); g.append(sv('circle', { cx: x, cy: y, r: 12, fill: 'transparent' }), sv('circle', { cx: x, cy: y, r: 4.5, fill: '#ffc52e', stroke: '#0d1630', 'stroke-width': 1.5 })); P[n] = g; g.lab = tx(g, x + 9, y + 4, n, 'sm', 'start'); s.append(g); });
  if (o.namen !== false) { [['Mittelmeer', 26.5, 32.4, 'b'], ['Rotes Meer', 36.3, 24.8, 'b'], ['Sinai', 34.1, 28.9, 'fs-h'], ['Wüste', 26.5, 26.5, 'fs-h'], ['Wüste', 34.2, 26.9, 'fs-h'], ['Nil', 31.75, 27.6, 'b fs-h']].forEach(([n, lo, la, c]) => { const [x, y] = AP(lo, la); tx(s, x, y, n, c + ' sm'); }); }
  return { fl, nil, P };
}
function nordpfeil(s, x, y) { s.append(sv('path', { d: `M${x} ${y - 14}l6 16 -6 -4 -6 4Z`, fill: '#eef2fb' })); tx(s, x, y + 16, 'N', 'sm'); }
/* Pyramide aus Steinlagen; set(k) baut sie bis zum Anteil k */
function pyramide(s, x, y, w, h, n = 12, o = {}) {
  const g = sv('g', {}), L = [];
  for (let i = 0; i < n; i++) { const y1 = y - i * h / n, hw = w / 2 * (1 - i / n), hw2 = w / 2 * (1 - (i + 1) / n); const p = sv('path', { d: `M${x - hw} ${y1}L${x - hw2} ${y1 - h / n}H${x + hw2}L${x + hw} ${y1}Z`, fill: i % 2 ? '#d8b46a' : '#cfa95e', stroke: '#8a6a2c', 'stroke-width': 0.6 }); g.append(p); L.push(p); }
  const ex = sv('g', {}); ex.append(sv('path', { d: `M${x} ${y - h}L${x + w / 2} ${y}H${x + w * 0.18}Z`, fill: '#8a6a2c', opacity: 0.35 }));
  if (o.spitze) ex.append(sv('path', { d: `M${x} ${y - h}l${w / n / 2} ${h / n}h${-w / n}Z`, fill: '#ffd75e' })); g.append(ex);
  s.append(g); g.set = k => { L.forEach((p, i) => p.setAttribute('opacity', i < k * n - 1e-9 ? 1 : 0)); ex.setAttribute('opacity', k >= 1 ? 1 : 0); }; return g;
}
/* Kronen: weiße Krone (Oberägypten), rote Krone (Unterägypten) */
function weisseKrone(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-12 0C-14 -14 -10 -30 -6 -40C-4 -46 4 -46 6 -40C10 -30 14 -14 12 0Z', fill: '#eef2fb', stroke: '#9aa6c4', 'stroke-width': 1.5 }), sv('circle', { cx: 0, cy: -46, r: 4, fill: '#eef2fb', stroke: '#9aa6c4' })); s.append(g); return g; }
function roteKrone(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-20 0V-18H8V-40H16V0Z', fill: '#c0304a', stroke: '#7a1424', 'stroke-width': 1.5 }), sv('path', { d: 'M0 -18C-4 -30 8 -36 12 -28', fill: 'none', stroke: '#ffc52e', 'stroke-width': 2 })); s.append(g); return g; }
/* Tiere als Zeichen der Götter */
function falke(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), w = sv('path', { d: 'M-4 -18C-30 -30 -40 -12 -38 -4C-26 -12 -14 -10 -4 -8Z', fill: '#8a6a3a', stroke: '#4a3418', 'stroke-width': 1.2, style: 'transform-box:fill-box;transform-origin:right center' });
  g.append(w, sv('path', { d: 'M-6 -20C-6 -30 4 -34 10 -28L16 -26L10 -22C12 -10 8 4 0 14L-8 14C-10 0 -10 -10 -6 -20Z', fill: '#a8844a', stroke: '#4a3418', 'stroke-width': 1.2 }), sv('circle', { cx: 6, cy: -27, r: 1.8, fill: '#1a1008' }), sv('path', { d: 'M6 -24l-2 6', stroke: '#1a1008', 'stroke-width': 1.4 }));
  s.append(g); g.fluegel = w; return g; }
function schakal(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), oh = sv('path', { d: 'M10 -30L12 -46L18 -32Z', fill: '#1e1a1a', stroke: '#c8a04a', 'stroke-width': 1, style: 'transform-box:fill-box;transform-origin:center bottom' });
  g.append(sv('path', { d: 'M-30 0V-8C-30 -16 -22 -18 -14 -18H6C8 -24 10 -30 14 -32L30 -24L22 -20L16 -20C14 -14 12 -8 12 0H6V-8H-20V0Z', fill: '#1e1a1a', stroke: '#c8a04a', 'stroke-width': 1.2 }), oh, sv('circle', { cx: 16, cy: -27, r: 1.4, fill: '#ffc52e' }), sv('path', { d: 'M-30 -10C-38 -10 -40 -4 -36 0', stroke: '#1e1a1a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }));
  s.append(g); g.ohr = oh; return g; }
function ibis(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), kopf = sv('g', { style: 'transform-box:fill-box;transform-origin:left bottom' });
  g.append(sv('path', { d: 'M-20 -14C-20 -24 -8 -28 4 -24C8 -22 10 -18 8 -14C0 -10 -12 -8 -20 -14Z', fill: '#eef2fb', stroke: '#6a7080', 'stroke-width': 1.2 }), sv('path', { d: 'M-22 -16L-26 -10L-18 -12Z', fill: '#1a1a2a' }), sv('path', { d: 'M-4 -12L-6 4M2 -12L4 4', stroke: '#1a1a2a', 'stroke-width': 1.6 }));
  kopf.append(sv('path', { d: 'M4 -22C8 -32 10 -36 14 -38', stroke: '#1a1a2a', 'stroke-width': 3, fill: 'none' }), sv('path', { d: 'M14 -38C22 -36 26 -30 28 -22', stroke: '#1a1a2a', 'stroke-width': 2, fill: 'none' })); g.append(kopf);
  s.append(g); g.kopf = kopf; return g; }
function sonnenscheibe(s, x, y, r = 14) { const g = sv('g', {}); g.append(sv('circle', { cx: x, cy: y, r: r * 2.2, fill: glowDef(s, '#ffb03a', gid('sd')) }), sv('circle', { cx: x, cy: y, r, fill: '#e8402a', stroke: '#ffc52e', 'stroke-width': 2 })); s.append(g); return g; }
/* Barke auf dem Nil */
function barke(s, x, y, k = 1, segel = true) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-40 -6C-30 4 30 4 40 -6L44 -14C30 -6 -30 -6 -44 -14Z', fill: '#a8723c', stroke: '#5a3418', 'stroke-width': 1.4 })); if (segel) g.append(sv('path', { d: 'M0 -8V-60', stroke: '#5a3418', 'stroke-width': 2.4 }), sv('path', { d: 'M-18 -56H18V-16H-18Z', fill: '#efe6cf', stroke: '#b8a478', 'stroke-width': 1 }), sv('path', { d: 'M-22 -58H22M-22 -14H22', stroke: '#5a3418', 'stroke-width': 2 })); s.append(g); return g; }