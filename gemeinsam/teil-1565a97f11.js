'use strict';/*teil*/
/* Lückenaufgabe mit gemerkten Daten */
function SL(o) { const f = Task.slots(o); f.o = o; f.kind = 'slots'; return f; }
/* lateinisches Wort im Text: kursiv, leicht golden */
const LA = w => `<i class="la">${w}</i>`;

/* ---------- Bauwerke und Dinge ---------- */
const MARM = '#e9e3d5', MARM2 = '#c9c1af', MARM3 = '#a99f8a', TRAV = '#d9c497', TRAV2 = '#ab956a', DUNK = '#1d1a33';
/* Tempel mit Giebel; Fußpunkt Mitte unten */
function tempel(s, x, y, k = 1, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), n = o.n || 6, w = 18;
  g.append(sv('path', { d: 'M-64 0H64V-6H-64Z', fill: MARM3 }), sv('path', { d: 'M-58 -6H58V-12H-58Z', fill: MARM2 }), sv('path', { d: 'M-52 -12H52V-16H-52Z', fill: MARM }));
  for (let i = 0; i < n; i++) { const cx = -(n - 1) * w / 2 + i * w; g.append(sv('rect', { x: cx - 4.5, y: -58, width: 9, height: 42, fill: MARM }), sv('rect', { x: cx + 1.5, y: -58, width: 3, height: 42, fill: MARM2 }), sv('path', { d: `M${cx - 2} -56V-18`, stroke: MARM2, 'stroke-width': 0.8 }), sv('rect', { x: cx - 6.5, y: -61, width: 13, height: 3.5, rx: 1, fill: MARM })); }
  g.append(sv('rect', { x: -56, y: -70, width: 112, height: 9, fill: MARM }), sv('path', { d: 'M-56 -63H56', stroke: MARM2, 'stroke-width': 1 }));
  g.append(sv('path', { d: 'M-61 -70L0 -92L61 -70Z', fill: MARM, stroke: MARM3, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }), sv('path', { d: 'M-48 -72L0 -88L48 -72Z', fill: MARM2 }));
  if (o.gold) g.append(sv('path', { d: 'M0 -92v-6', stroke: '#ffc52e', 'stroke-width': 3, 'stroke-linecap': 'round' }));
  s.append(g); return g;
}
/* Kolosseum: Ansicht von außen, rechts abgebrochen wie heute */
function kolosseum(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-72 0V-84C-30 -92 30 -92 72 -84V-40L62 -36V0Z', fill: TRAV, stroke: TRAV2, 'stroke-width': 1.2 }));
  for (let r = 0; r < 3; r++) { const y0 = -6 - r * 22; g.append(sv('path', { d: `M-72 ${y0 - 20}H${r ? 62 : 62}`, stroke: TRAV2, 'stroke-width': 1.4 })); for (let i = 0; i < 9; i++) { const ax = -64 + i * 15; if (r === 2 && ax > 50) continue; g.append(sv('path', { d: `M${ax} ${y0}v-10a5 5 0 0 1 10 0v10Z`, fill: DUNK })); } }
  for (let i = 0; i < 12; i++) { const ax = -66 + i * 11.5; if (ax > 66) continue; g.append(sv('rect', { x: ax, y: -80, width: 4, height: 5, fill: DUNK, opacity: 0.8 })); }
  g.append(sv('path', { d: 'M-72 -84C-30 -92 30 -92 72 -84', stroke: TRAV2, 'stroke-width': 2, fill: 'none' }));
  s.append(g); return g;
}
/* Säule (einzeln, auch als Ruine) */
function saeule(s, x, y, h = 60, k = 1, ruine = false) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('rect', { x: -9, y: -5, width: 18, height: 5, fill: MARM2 }), sv('rect', { x: -6, y: -h, width: 12, height: h - 5, fill: MARM }), sv('rect', { x: 2, y: -h, width: 4, height: h - 5, fill: MARM2 }));
  if (ruine) g.append(sv('path', { d: `M-6 ${-h}l4 -5 3 3 5 -4v6Z`, fill: MARM }));
  else g.append(sv('rect', { x: -9, y: -h - 4, width: 18, height: 4, rx: 1, fill: MARM }), sv('path', { d: `M-9 ${-h - 2}c-4 0-4 5 0 5M9 ${-h - 2}c4 0 4 5 0 5`, stroke: MARM3, 'stroke-width': 1.2, fill: 'none' }));
  s.append(g); return g;
}
/* Amphore; Fußpunkt unten */
function amphore(s, x, y, k = 1, col = '#c8743f') {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-5 -62h10v8c11 5 15 15 15 27c0 13-8 22-13 27l-7 8l-7-8c-5-5-13-14-13-27c0-12 4-22 15-27Z', fill: col, stroke: '#6b3418', 'stroke-width': 1.3, 'stroke-linejoin': 'round' }));
  g.append(sv('path', { d: 'M-5 -56c-8 -2-12 6-9 12M5 -56c8 -2 12 6 9 12', stroke: '#6b3418', 'stroke-width': 2.6, fill: 'none', 'stroke-linecap': 'round' }));
  g.append(sv('path', { d: 'M-9 -42c-3 8-3 22 2 32', stroke: '#ffd2a8', 'stroke-width': 2, fill: 'none', opacity: 0.45 }), sv('path', { d: 'M-12 -30h24', stroke: '#6b3418', 'stroke-width': 1, opacity: 0.5 }));
  s.append(g); return g;
}
/* Theatermaske; set(k): 1 lacht, 0 ernst */
function maske(s, x, y, k = 1, col = '#e9e3d5') {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-24 -26C-26 -6 -20 18 0 28C20 18 26 -6 24 -26C14 -32 -14 -32 -24 -26Z', fill: col, stroke: MARM3, 'stroke-width': 1.5 }));
  g.append(sv('path', { d: 'M-24 -26C-14 -32 14 -32 24 -26C24 -22 -24 -22 -24 -26Z', fill: '#ffc52e', opacity: 0.85 }));
  const eyeL = sv('path', { fill: DUNK }), eyeR = sv('path', { fill: DUNK }), mouth = sv('path', { fill: DUNK }), brow = sv('path', { stroke: MARM3, 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' });
  g.append(eyeL, eyeR, mouth, brow, sv('path', { d: 'M0 -6v8', stroke: MARM3, 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
  g.set = q => {
    const e = (cx, sgn) => `M${cx - 7} -10Q${cx} ${-16 - 3 * q} ${cx + 7} -10Q${cx} ${-6 + 2 * q} ${cx - 7} -10Z`;
    eyeL.setAttribute('d', e(-10)); eyeR.setAttribute('d', e(10));
    const c = 10 + 10 * q, d = 4 - 10 * q; mouth.setAttribute('d', `M-13 ${8 - 2 * q}Q0 ${8 + c} 13 ${8 - 2 * q}Q0 ${8 + d + c * 0.45} -13 ${8 - 2 * q}Z`);
    brow.setAttribute('d', `M-17 ${-18 - 3 * q}Q-10 ${-22 - 4 * q} -4 -18M4 -18Q10 ${-22 - 4 * q} 17 ${-18 - 3 * q}`);
  };
  g.set(1); s.append(g); return g;
}
/* Wölfin / Wolf, Blick nach rechts, Pfoten auf y = 0 */
function wolf(s, x, y, k = 1, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${o.flip ? -k : k} ${k})` }), c = o.fill || '#8a8f9c', d = o.dark || '#4a4e5a';
  const tail = sv('path', { d: 'M-40 -34C-52 -34 -60 -26 -64 -14C-58 -20 -52 -22 -46 -24Z', fill: c, stroke: d, 'stroke-width': 1.2, 'stroke-linejoin': 'round', style: 'transform-box:fill-box;transform-origin:right top' });
  g.append(tail);
  g.append(sv('path', { d: 'M-42 -30C-44 -40 -34 -46 -18 -46L14 -46C20 -46 24 -48 28 -52L34 -64L38 -54L42 -60L44 -50C50 -48 56 -44 62 -41C63 -38 60 -36 56 -36L46 -35C42 -32 38 -30 34 -28L30 -18L32 0L26 0L23 -16L20 -26C10 -24 -8 -24 -20 -26L-24 -16L-21 0L-27 0L-31 -16C-33 -20 -38 -24 -42 -30Z', fill: c, stroke: d, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }));
  g.append(sv('path', { d: 'M-12 -26L-10 -14L-8 0L-14 0L-16 -14M12 -26L14 -14L16 0L10 0L8 -14', fill: c, stroke: d, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }));
  g.append(sv('path', { d: 'M-30 -42C-12 -38 8 -40 26 -46', stroke: '#c8ccd6', 'stroke-width': 2.5, fill: 'none', opacity: 0.5 }), sv('path', { d: 'M48 -38C52 -37 56 -37 58 -38', stroke: d, 'stroke-width': 1.2, fill: 'none' }));
  const eye = sv('ellipse', { cx: 44, cy: -47, rx: 2, ry: 1.6, fill: o.eye || '#ffd75e' }); g.append(eye, sv('circle', { cx: 61, cy: -40, r: 1.8, fill: '#1a1a22' }));
  s.append(g); g.tail = tail; g.eye = eye; return g;
}
/* Wachstafel mit Griffel */
function wachstafel(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('rect', { x: -40, y: -28, width: 80, height: 56, rx: 4, fill: '#8a5a2c', stroke: '#4a2a14', 'stroke-width': 1.5 }), sv('rect', { x: -34, y: -22, width: 68, height: 44, rx: 2, fill: '#3a2a18' }));
  s.append(g); return g;
}
/* Karte der Stadt Rom (stark vereinfacht, eigene Zeichnung), 420 × 220; gibt Orte zurück */
const ROM = {
  hills: { Kapitol: [176, 96, 20, 14], Palatin: [232, 132, 26, 18], Aventin: [176, 182, 26, 18], Caelius: [312, 162, 26, 17], Esquilin: [322, 84, 30, 22], Viminal: [282, 50, 22, 14], Quirinal: [226, 46, 28, 15] },
  orte: { forum: [214, 104], kapitol: [176, 92], kolosseum: [284, 118], circus: [214, 168], thermen: [334, 204] }
};
function romKarte(ctx, s, o = {}) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 220, fill: '#3e4a3a' }));
  const R = RND(11); for (let i = 0; i < 60; i++) s.append(sv('circle', { cx: (R() * 420).toFixed(0), cy: (R() * 220).toFixed(0), r: (1 + R() * 2).toFixed(1), fill: '#34402f', opacity: 0.8 }));
  Object.entries(ROM.hills).forEach(([n, [x, y, rx, ry]]) => { s.append(sv('ellipse', { cx: x, cy: y + 3, rx: rx + 3, ry: ry + 3, fill: '#2e382b' }), sv('ellipse', { cx: x, cy: y, rx, ry, fill: '#5d6b4c' }), sv('ellipse', { cx: x - rx * 0.25, cy: y - ry * 0.3, rx: rx * 0.55, ry: ry * 0.45, fill: '#6d7c58' })); if (o.namen !== false) tx(s, x, y + ry + 13, n, 'dim sm'); });
  const fluss = 'M118 0C130 30 150 52 146 80C142 106 112 120 116 150C120 176 150 190 142 220';
  s.append(sv('path', { d: fluss, stroke: '#14306a', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round' }), sv('path', { d: fluss, stroke: '#2d5fb4', 'stroke-width': 12, fill: 'none' }));
  const glanz = sv('path', { d: fluss, stroke: '#8ab4ff', 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '6 22', opacity: 0.7 }); s.append(glanz);
  s.append(sv('path', { d: 'M126 150C140 146 150 150 156 154L150 160C144 156 136 154 126 156Z', fill: '#5d6b4c', opacity: 0.9 }));
  loop(ctx, t => glanz.setAttribute('stroke-dashoffset', (-t * 18).toFixed(1)));
  s.append(sv('path', { d: 'M8 210C60 200 80 150 180 120M200 110C240 96 300 110 412 74', stroke: '#c8a878', 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '1 4', opacity: 0.6 }));
  const nord = sv('g', { transform: 'translate(398 22)' }); nord.append(sv('path', { d: 'M0 -12L5 4L0 1L-5 4Z', fill: '#eef2fb' })); tx(nord, 0, 16, 'N', 'dim sm'); s.append(nord);
  return { fluss, glanz };
}
/* kleine Kennzeichen der Orte auf der Karte */
function ortZeichen(s, art, x, y) {
  const g = sv('g', { transform: `translate(${x} ${y})` });
  if (art === 'forum') { g.append(sv('rect', { x: -14, y: -9, width: 28, height: 18, rx: 2, fill: '#c9b48a', stroke: '#7a6a4a', 'stroke-width': 1 })); [-9, -3, 3, 9].forEach(c => g.append(sv('rect', { x: c - 1.4, y: -7, width: 2.8, height: 11, fill: MARM }))); }
  if (art === 'kapitol') { g.append(sv('path', { d: 'M-10 6V-4H10V6Z', fill: MARM }), sv('path', { d: 'M-12 -4L0 -12L12 -4Z', fill: MARM, stroke: MARM3, 'stroke-width': 0.8 })); [-6, -2, 2, 6].forEach(c => g.append(sv('path', { d: `M${c} -3V5`, stroke: MARM3, 'stroke-width': 1 }))); }
  if (art === 'kolosseum') { g.append(sv('ellipse', { rx: 17, ry: 13, fill: TRAV, stroke: TRAV2, 'stroke-width': 1.2 }), sv('ellipse', { rx: 8, ry: 5, fill: '#c8a66a' }), sv('ellipse', { rx: 13, ry: 9.5, fill: 'none', stroke: TRAV2, 'stroke-width': 1, 'stroke-dasharray': '2 2' })); }
  if (art === 'circus') { g.append(sv('rect', { x: -40, y: -10, width: 80, height: 20, rx: 10, fill: '#c8a66a', stroke: '#8a6a3a', 'stroke-width': 1.2 }), sv('path', { d: 'M-26 0H26', stroke: MARM, 'stroke-width': 2.5 })); }
  if (art === 'thermen') { g.append(sv('rect', { x: -16, y: -8, width: 32, height: 16, rx: 2, fill: MARM, stroke: MARM3, 'stroke-width': 1 }), sv('rect', { x: -10, y: -4, width: 20, height: 8, rx: 3, fill: '#5aa2ff' })); }
  s.append(g); return g;
}