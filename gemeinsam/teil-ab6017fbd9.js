'use strict';/*teil*/

/* ===== Astrophysik 13: gemeinsame Bausteine (Schieberegler, Farben, Sternfarbe) ===== */
const AC = { sun: '#ffc94a', blau: '#5cd2ff', rot: '#ff6b5e', gruen: '#6fe3b0', vio: '#c3a6ff', ink: '#c8d2ea', bahn: '#3a4a78', k: '#0d1630', dim: '#7d89ad', or: '#ff9f4a' };
const RAD = Math.PI / 180;
/* Schieberegler unter dem Bild: Beschriftung, Regler, Anzeige */
function slide(host, label, o) {
  const id = 'sl' + (++slide.n);
  const out = el('output', { for: id, class: 'sc-lab', style: 'min-width:5.2rem;text-align:right;letter-spacing:.02em;text-transform:none;color:var(--bench-ink)' });
  const inp = el('input', { type: 'range', id, min: o.min, max: o.max, step: o.step || 1, value: o.val, 'aria-label': label, style: 'flex:1 1 8rem;min-width:0;height:2rem;accent-color:var(--lamp)' });
  const upd = () => { const v = parseFloat(inp.value); out.textContent = o.fmt ? o.fmt(v) : String(v); o.on(v); };
  inp.addEventListener('input', upd);
  host.append(el('div', { class: 'sc-row', style: 'flex-wrap:nowrap' }, el('span', { class: 'sc-lab', style: 'min-width:0', text: label }), inp, out));
  out.textContent = o.fmt ? o.fmt(o.val) : String(o.val);
  inp.set = v => { inp.value = v; upd(); };
  return inp;
}
slide.n = 0;
/* Farbe eines Schwarzen Körpers (grobe Näherung, für Sterne von 2500 K bis 30 000 K) */
function bbCol(T) {
  const t = clamp(T, 2000, 30000) / 100; let r, g, b;
  r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
  g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755);
  b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  const c = v => Math.round(clamp(v, 0, 255));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}
/* Wellenlänge (nm) → sichtbare Farbe */
function wlCol(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else r = 1;
  const f = l < 420 ? 0.35 + 0.65 * (l - 380) / 40 : l > 680 ? 0.35 + 0.65 * (750 - l) / 70 : 1;
  const c = v => Math.round(255 * clamp(v * f, 0, 1));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}
/* Regenbogenverlauf als Farbverlauf im SVG */
function rainbow(svg, id, l0 = 380, l1 = 750) {
  const g = sv('linearGradient', { id, x1: 0, x2: 1, y1: 0, y2: 0 });
  for (let l = l0; l <= l1; l += 10) g.append(sv('stop', { offset: ((l - l0) / (l1 - l0)).toFixed(3), 'stop-color': wlCol(l) }));
  svg.append(sv('defs', {}, g));
}
/* Sterne als kleine Funkelpunkte */
function sternPkt(x, y, r, c = '#f4f7ff') { return sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2), style: `fill:${c}` }); }
/* zufällige, aber feste Hintergrundsterne */
function hgSterne(g, n, x0, y0, w, h, seed = 7) {
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) g.append(sv('circle', { cx: (x0 + rnd() * w).toFixed(1), cy: (y0 + rnd() * h).toFixed(1), r: (0.4 + rnd() * 0.9).toFixed(2), style: `fill:#c8d2ea;opacity:${(0.25 + rnd() * 0.5).toFixed(2)}` }));
}
const zp = (v, d = 0) => de(v, d);
/* Zehnerpotenz als Text */
const pot = (m, e) => `${m} · 10<tspan dy="-5" font-size="80%">${e}</tspan><tspan dy="5"></tspan>`;

const tz = n => String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1 ');

/* ===== Zeichenbausteine für aufwendige Darstellungen (08.12.2026) ===== */
/* Verläufe einmal je Bild anlegen und als url(#…) zurückgeben */
const GR = {
  sun: [['r', { cx: '42%', cy: '40%', r: '62%' }], [[0, '#fffbe6'], [0.45, '#ffe48f'], [0.8, '#ffb43c'], [1, '#e2741c']]],
  sunrim: [['r', {}], [[0, 'rgba(255,220,140,.55)'], [0.55, 'rgba(255,190,90,.18)'], [1, 'rgba(255,170,60,0)']]],
  erde: [['r', { cx: '35%', cy: '32%', r: '75%' }], [[0, '#9fdcff'], [0.45, '#3a8fe0'], [1, '#0e2a6a']]],
  mars: [['r', { cx: '35%', cy: '32%', r: '75%' }], [[0, '#ffb08a'], [0.5, '#d0603a'], [1, '#6a2412']]],
  venus: [['r', { cx: '35%', cy: '32%', r: '75%' }], [[0, '#fff6d8'], [0.5, '#e9d29a'], [1, '#8f7440']]],
  merkur: [['r', { cx: '35%', cy: '32%', r: '75%' }], [[0, '#e6e2dc'], [0.55, '#a39d94'], [1, '#4e4a45']]],
  mond: [['r', { cx: '35%', cy: '32%', r: '75%' }], [[0, '#f3f3f0'], [0.55, '#b8b8b2'], [1, '#55554f']]],
  jupiter: [['l', { x1: 0, y1: 0, x2: 0, y2: 1 }], [[0, '#c9a27a'], [0.14, '#efd9b8'], [0.24, '#b77c4e'], [0.34, '#f4e6cc'], [0.46, '#c58b5a'], [0.56, '#f1dfc0'], [0.66, '#b47a4a'], [0.78, '#ead5b2'], [0.9, '#a87450'], [1, '#d9b994']]],
  saturn: [['l', { x1: 0, y1: 0, x2: 0, y2: 1 }], [[0, '#d8c08a'], [0.2, '#f3e3b8'], [0.38, '#c9a86c'], [0.55, '#f0dcae'], [0.75, '#c4a066'], [1, '#e6cf98']]],
  uranus: [['r', { cx: '35%', cy: '32%', r: '75%' }], [[0, '#d8fbff'], [0.5, '#8fdde6'], [1, '#2f7a86']]],
  neptun: [['r', { cx: '35%', cy: '32%', r: '75%' }], [[0, '#b9ccff'], [0.5, '#4f6ff0'], [1, '#1a2780']]],
  schatten: [['l', { x1: 0, y1: 0, x2: 1, y2: 0 }], [[0, 'rgba(5,8,20,0)'], [0.55, 'rgba(5,8,20,0)'], [0.75, 'rgba(5,8,20,.65)'], [1, 'rgba(5,8,20,.92)']]],
  metall: [['l', { x1: 0, y1: 0, x2: 0, y2: 1 }], [[0, '#e3e8f3'], [0.45, '#97a3c0'], [1, '#56617f']]],
  metallh: [['l', { x1: 0, y1: 0, x2: 1, y2: 0 }], [[0, '#56617f'], [0.5, '#d6dceb'], [1, '#56617f']]],
  glas: [['l', { x1: 0, y1: 0, x2: 0, y2: 1 }], [[0, 'rgba(210,225,255,.28)'], [0.5, 'rgba(210,225,255,.06)'], [1, 'rgba(210,225,255,.2)']]],
  nacht: [['l', { x1: 0, y1: 0, x2: 0, y2: 1 }], [[0, '#03071a'], [0.7, '#0c1840'], [1, '#1f3270']]],
  holz: [['l', { x1: 0, y1: 0, x2: 0, y2: 1 }], [[0, '#8a5a32'], [0.5, '#6d4424'], [1, '#4e2f17']]],
  stern: [['r', {}], [[0, '#ffffff'], [0.25, 'rgba(255,255,255,.9)'], [0.6, 'rgba(200,220,255,.25)'], [1, 'rgba(200,220,255,0)']]],
  nebel: [['r', {}], [[0, 'rgba(255,140,190,.55)'], [0.5, 'rgba(160,110,230,.3)'], [1, 'rgba(90,80,200,0)']]],
  heiss: [['r', {}], [[0, '#ffffff'], [0.4, '#fff2b0'], [1, 'rgba(255,170,60,0)']]],
  lcd: [['l', { x1: 0, y1: 0, x2: 0, y2: 1 }], [[0, '#06160f'], [1, '#0b2419']]]
};
function gr(svg, name) {
  const id = svg.id0 + 'G' + name;
  if (!svg.querySelector('#' + id)) {
    const [[typ, at], st] = GR[name];
    const g = sv(typ === 'r' ? 'radialGradient' : 'linearGradient', Object.assign({ id }, at));
    st.forEach(([o, c]) => g.append(sv('stop', { offset: o, 'stop-color': c })));
    svg.insertBefore(sv('defs', {}, g), svg.firstChild);
  }
  return `url(#${id})`;
}
/* eigener Verlauf aus Farben (für Sterne bestimmter Temperatur u. a.) */
function grc(svg, key, typ, stops, at = {}) {
  const id = svg.id0 + 'C' + key.replace(/[^a-z0-9]/gi, '');
  if (!svg.querySelector('#' + id)) { const g = sv(typ === 'r' ? 'radialGradient' : 'linearGradient', Object.assign({ id }, at)); stops.forEach(([o, c]) => g.append(sv('stop', { offset: o, 'stop-color': c }))); svg.insertBefore(sv('defs', {}, g), svg.firstChild); }
  return `url(#${id})`;
}
/* Himmelskörper mit Tag- und Nachtseite; a = Richtung zum Licht in Grad (0 = von links, null = ohne Nachtseite) */
function koerper(svg, x, y, r, art, a = 0) {
  const g = sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` });
  if (art === 'saturn') g.append(sv('path', { d: `M${-r * 2.1} 0A${r * 2.1} ${r * 0.55} 0 0 1 ${r * 2.1} 0`, style: 'fill:none;stroke:#cdb985;stroke-width:' + Math.max(1, r * 0.32) + ';opacity:.75' }));
  g.append(sv('circle', { r, style: `fill:${gr(svg, art === 'sonne' ? 'sun' : art)}` }));
  if (art === 'erde' && r > 4) g.append(sv('path', { d: `M${-r * 0.45} ${-r * 0.3}q${r * 0.3} ${-r * 0.35} ${r * 0.55} ${-r * 0.05}q${r * 0.1} ${r * 0.35} ${-r * 0.2} ${r * 0.5}q${-r * 0.35} ${r * 0.05} ${-r * 0.35} ${-r * 0.45}ZM${r * 0.15} ${r * 0.25}q${r * 0.35} ${-r * 0.1} ${r * 0.45} ${r * 0.2}q${-r * 0.1} ${r * 0.3} ${-r * 0.35} ${r * 0.25}Z`, style: 'fill:#5fbf74;opacity:.85' }), sv('path', { d: `M${-r * 0.8} ${r * 0.1}q${r * 0.5} ${-r * 0.2} ${r * 0.9} ${r * 0.05}M${-r * 0.2} ${-r * 0.7}q${r * 0.4} ${-r * 0.05} ${r * 0.7} ${r * 0.15}`, style: `fill:none;stroke:#ffffff;stroke-width:${Math.max(0.8, r * 0.12)};opacity:.55;stroke-linecap:round` }));
  if (art === 'mars' && r > 3) g.append(sv('ellipse', { cx: 0, cy: -r * 0.82, rx: r * 0.38, ry: r * 0.14, style: 'fill:#fff;opacity:.85' }));
  if ((art === 'mond' || art === 'merkur') && r > 4) [[-0.3, -0.25, 0.18], [0.25, 0.1, 0.13], [-0.1, 0.4, 0.1], [0.35, -0.4, 0.08]].forEach(([u, v, s]) => g.append(sv('circle', { cx: u * r, cy: v * r, r: s * r, style: 'fill:rgba(60,60,55,.35)' })));
  if (art === 'jupiter' && r > 6) g.append(sv('ellipse', { cx: r * 0.3, cy: r * 0.28, rx: r * 0.2, ry: r * 0.11, style: 'fill:#c0583a;opacity:.85' }));
  if (art !== 'sonne' && a !== null) g.append(sv('circle', { r: r + 0.2, style: `fill:${gr(svg, 'schatten')}`, transform: `rotate(${a + 180})` }));
  if (art === 'saturn') g.append(sv('path', { d: `M${-r * 2.1} 0A${r * 2.1} ${r * 0.55} 0 0 0 ${r * 2.1} 0`, style: 'fill:none;stroke:#e6d3a0;stroke-width:' + Math.max(1, r * 0.32) + ';opacity:.9' }));
  return g;
}
/* Sonne mit Strahlenkranz */
function sonne(svg, x, y, r, glanz = 2.2) {
  return sv('g', {}, sv('circle', { cx: x, cy: y, r: r * glanz, style: `fill:${gr(svg, 'sunrim')}` }), sv('circle', { cx: x, cy: y, r, style: `fill:${gr(svg, 'sun')}` }));
}
/* leuchtender Stern mit Hof */
function leucht(svg, x, y, r, c = '#ffffff') {
  return sv('g', {}, sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (r * 3.2).toFixed(1), style: `fill:${c};opacity:.12` }), sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (r * 1.8).toFixed(1), style: `fill:${c};opacity:.3` }), sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2), style: 'fill:#ffffff' }));
}
/* Anzeige eines Messgeräts */
function lcd(g, x, y, w, label, wert, h = 40) {
  g.append(sv('rect', { x, y, width: w, height: h, rx: 6, style: 'fill:#151d38;stroke:#3b4a7a;stroke-width:1.2' }), sv('rect', { x: x + 5, y: y + 15, width: w - 10, height: h - 20, rx: 3, style: 'fill:#06160f;stroke:#1c4a34;stroke-width:1' }));
  g.append(sv('text', { x: x + 6, y: y + 11, style: 'font:600 9px var(--f-body);fill:#9aa7c7;letter-spacing:.04em', text: label }));
  const t = sv('text', { x: x + w - 9, y: y + h - 9, 'text-anchor': 'end', style: 'font:700 14px var(--f-display);fill:#7dffb0;letter-spacing:.06em', html: wert }); g.append(t); return t;
}
/* Diagramm mit Achsen, Gitter, Beschriftung; liefert Umrechnungen X(), Y() */
function diagramm(g, x, y, w, h, o) {
  const X = v => x + (v - o.x0) / (o.x1 - o.x0) * w, Y = v => y + h - (v - o.y0) / (o.y1 - o.y0) * h;
  g.append(sv('rect', { x, y, width: w, height: h, style: 'fill:#0a1430;stroke:#2a3766;stroke-width:1' }));
  (o.xt || []).forEach(v => { g.append(fl(`M${X(v).toFixed(1)} ${y}V${y + h}`, '#1d2a52', 1), tlab(X(v), y + h + 12, o.xf ? o.xf(v) : de(v, 0), 't1')); });
  (o.yt || []).forEach(v => { g.append(fl(`M${x} ${Y(v).toFixed(1)}H${x + w}`, '#1d2a52', 1), sv('text', { x: x - 4, y: Y(v) + 4, class: 't1', 'text-anchor': 'end', html: o.yf ? o.yf(v) : de(v, 0) })); });
  if (o.xl) g.append(sv('text', { x: x + w, y: y + h + 26, class: 't1', 'text-anchor': 'end', html: o.xl }));
  if (o.yl) g.append(sv('text', { x: x + 2, y: y - 6, class: 't1', 'text-anchor': 'start', html: o.yl }));
  g.querySelectorAll('.t1').forEach(t => t.style.fontSize = '10.5px');
  return { X, Y };
}
/* fester Zufall */
function zufall(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
/* Sternenhimmel mit farbigen Sternen */
function himmel(g, x0, y0, w, h, n, seed = 3, svg) {
  const r = zufall(seed), cs = ['#ffffff', '#cfe0ff', '#fff1d0', '#ffd6a8', '#bcd2ff'];
  for (let i = 0; i < n; i++) { const m = r(); g.append(sv('circle', { cx: (x0 + r() * w).toFixed(1), cy: (y0 + r() * h).toFixed(1), r: (0.35 + m * m * 1.4).toFixed(2), style: `fill:${cs[Math.floor(r() * 5)]};opacity:${(0.35 + r() * 0.6).toFixed(2)}` })); }
}
/* Fernrohr auf Stativ (Seitenansicht), Neigung a in Grad */
function fernrohr(svg, x, y, s, a = -35) {
  return sv('g', { transform: `translate(${x} ${y}) scale(${s})` },
    fl('M0 0L-16 34M0 0L16 34M0 0V36', '#8f9cc0', 2.4),
    sv('g', { transform: `rotate(${a})` }, sv('rect', { x: -14, y: -6, width: 50, height: 12, rx: 3, style: `fill:${gr(svg, 'metall')}` }), sv('rect', { x: 34, y: -8, width: 8, height: 16, rx: 2, style: 'fill:#2b3558' }), sv('rect', { x: -20, y: -3.5, width: 7, height: 7, rx: 1.5, style: 'fill:#56617f' })),
    sv('circle', { r: 3.2, style: 'fill:#c8d2ea' }));
}
/* Parabolantenne, Blickrichtung a in Grad (0 = nach oben) */
function schuessel(svg, x, y, s, a = 0) {
  return sv('g', { transform: `translate(${x} ${y}) scale(${s})` }, sv('path', { d: 'M-10 30L0 6L10 30Z', style: 'fill:#56617f' }), sv('g', { transform: `rotate(${a})` }, sv('path', { d: 'M-22 -2Q0 18 22 -2Z', style: `fill:${gr(svg, 'metallh')};stroke:#3b4a7a;stroke-width:1` }), fl('M-14 2L0 -16L14 2', '#c8d2ea', 1.2), dot(0, -16, 2.2, '#ffc94a')));
}

/* ===== Bilder Kapitel 1 (überarbeitet 08.12.2026): Nordhimmel, Himmelskugel, drehbare Sternkarte, Planetenstellungen, Überholen, Helligkeiten, Mondmonat ===== */
const SB = {
  wagen: { n: 'Großer Wagen', s: [[11.06, 61.75, 1.8, '#ffd2a0'], [11.03, 56.38, 2.4], [11.90, 53.69, 2.4], [12.26, 57.03, 3.3], [12.90, 55.96, 1.8], [13.40, 54.93, 2.2], [13.79, 49.31, 1.9, '#cfe0ff']], l: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]] },
  kass: { n: 'Kassiopeia', s: [[0.15, 59.15, 2.3], [0.68, 56.54, 2.2, '#ffd2a0'], [0.95, 60.72, 2.4, '#cfe0ff'], [1.43, 60.24, 2.7], [1.91, 63.67, 3.4]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  klein: { n: 'Kleiner Wagen', s: [[2.53, 89.26, 2.0, '#fff4d0'], [17.54, 86.59, 4.4], [16.77, 82.04, 4.2], [15.73, 77.79, 4.3], [16.29, 75.76, 4.9], [14.85, 74.16, 2.1, '#ffc58a'], [15.35, 71.83, 3.0]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 6], [6, 5], [5, 3]] },
  orion: { n: 'Orion', s: [[5.92, 7.41, 0.5, '#ffb27a'], [5.42, 6.35, 1.6, '#cfe0ff'], [5.53, -0.30, 2.2], [5.60, -1.20, 1.7], [5.68, -1.94, 1.8], [5.80, -9.67, 2.1], [5.24, -8.20, 0.1, '#bcd2ff']], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 5], [5, 6], [6, 2]] },
  hund: { n: 'Großer Hund', s: [[6.75, -16.72, -1.4, '#dfe9ff'], [6.38, -17.96, 2.0], [7.14, -26.39, 1.8], [6.98, -28.97, 1.5]], l: [[1, 0], [0, 2], [2, 3]] },
  stier: { n: 'Stier', s: [[4.60, 16.51, 0.9, '#ffb27a'], [4.48, 15.87, 3.5], [4.33, 15.63, 3.7], [5.44, 28.61, 1.7], [5.63, 21.14, 3.0]], l: [[2, 1], [1, 0], [0, 4], [1, 3]] },
  zwil: { n: 'Zwillinge', s: [[7.58, 31.89, 1.6], [7.76, 28.03, 1.1, '#ffd2a0'], [6.63, 16.40, 1.9], [6.38, 22.51, 2.9]], l: [[0, 3], [1, 2]] },
  loewe: { n: 'Löwe', s: [[10.14, 11.97, 1.4, '#cfe0ff'], [10.33, 19.84, 2.0, '#ffd2a0'], [11.24, 20.52, 2.6], [11.82, 14.57, 2.1], [11.24, 15.43, 3.3]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] },
  schwan: { n: 'Schwan', s: [[20.69, 45.28, 1.3], [20.37, 40.26, 2.2], [19.51, 27.96, 3.1, '#ffd2a0'], [20.77, 33.97, 2.5], [19.75, 45.13, 2.9]], l: [[0, 1], [1, 2], [4, 1], [1, 3]] },
  skorp: { n: 'Skorpion', s: [[16.09, -19.81, 2.6], [16.01, -22.62, 2.3], [15.98, -26.11, 2.9], [16.49, -26.43, 1.0, '#ff9a6a'], [16.60, -28.22, 2.8], [16.84, -34.29, 2.3], [16.86, -38.05, 3.0]], l: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6]] },
  einz: { n: '', s: [[18.62, 38.78, 0.0, '#dfe9ff'], [5.28, 46.00, 0.1, '#fff1c8'], [14.26, 19.18, -0.1, '#ffc58a'], [13.42, -11.16, 1.0, '#cfe0ff'], [19.85, 8.87, 0.8], [7.66, 5.22, 0.4]], l: [] }
};
const EINZ = ['Wega', 'Kapella', 'Arktur', 'Spika', 'Atair', 'Prokyon'];
const PHI = 48;
const magR = m => Math.max(0.9, 3.6 - 0.75 * m);
const uhr = t => { const h = ((Math.floor(t) % 24) + 24) % 24, m = Math.round((t - Math.floor(t)) * 60); return (m === 60 ? h + 1 : h) % 24 + ':' + String(m % 60).padStart(2, '0') + ' Uhr'; };
const MW = [[0, 62], [1.5, 62], [3, 58], [4.2, 50], [5.2, 38], [5.9, 24], [6.5, 8], [7.1, -8], [7.7, -22], [8.3, -36], [16.6, -42], [17.6, -30], [18.3, -18], [18.9, -6], [19.5, 8], [20.1, 22], [20.6, 34], [21.3, 46], [22.2, 55], [23.2, 60], [24, 62]];

/* ---------- Nordhimmel über dem Chiemgau: Drehung um den Polarstern, Strichspuren, Hilfslinie ---------- */
class Nordhimmel {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = o.t || 20; this.spur = !!o.spur; this.linie = !!o.linie; this.last = null;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Der Nordhimmel über einer Landschaft mit Bergen und Bäumen: Polarstern, Großer und Kleiner Wagen, Kassiopeia; eine Kamera auf dem Stativ');
    svg.append(sv('defs', {}, sv('clipPath', { id: svg.id0 + 'c' }, sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12 })), sv('filter', { id: svg.id0 + 'b' }, sv('feGaussianBlur', { stdDeviation: 7 }))));
    const all = sv('g', { 'clip-path': `url(#${svg.id0}c)` }); svg.append(all);
    all.append(sv('rect', { x: 0, y: 0, width: W, height: H, style: `fill:${gr(svg, 'nacht')}` }));
    all.append(sv('ellipse', { cx: 70, cy: 120, rx: 34, ry: 150, transform: 'rotate(-28 70 120)', style: 'fill:#9fb2e8;opacity:.09', filter: `url(#${svg.id0}b)` }));
    const bg = sv('g'); himmel(bg, 6, 6, W - 12, 190, 150, 11); all.append(bg);
    this.dyn = sv('g'); all.append(this.dyn);
    all.append(sv('path', { d: 'M0 200L30 178L58 190L92 160L124 182L150 170L178 186L206 166L240 184L262 176L300 194L330 172L360 188L392 168L420 186L440 180V260H0Z', style: 'fill:#0b1430' }));
    all.append(sv('path', { d: 'M0 214Q110 200 220 210T440 206V260H0Z', style: 'fill:#0a1126' }));
    const r = zufall(5); for (let i = 0; i < 34; i++) { const x = 6 + r() * 428, h = 10 + r() * 16, y = 212 - r() * 8; all.append(sv('path', { d: `M${x.toFixed(1)} ${(y - h).toFixed(1)}l${(h * 0.32).toFixed(1)} ${h.toFixed(1)}h${(-h * 0.64).toFixed(1)}Z`, style: 'fill:#060c1e' })); }
    all.append(sv('g', { transform: 'translate(392 204)' }, fl('M0 0L-12 40M0 0L12 40M0 0V42', '#5d6a94', 2), sv('g', { transform: 'rotate(-40)' }, sv('rect', { x: -14, y: -9, width: 24, height: 16, rx: 3, style: 'fill:#2b3558;stroke:#5d6a94' }), sv('rect', { x: 10, y: -6, width: 10, height: 10, rx: 2, style: 'fill:#3b4a7a' }), sv('circle', { cx: 20, cy: -1, r: 3, style: 'fill:#9fb2e8;opacity:.6' }))));
    [['NW', 60], ['N', 220], ['NO', 380]].forEach(([n, x]) => all.append(fl(`M${x} 226v6`, '#8392bd', 1.2), tlab(x, 246, n, 't2')));
    this.lz = lcd(all, 316, 14, 110, 'ORTSZEIT', uhr(this.t)); this.lw = lcd(all, 316, 58, 110, 'DREHUNG SEIT 18 UHR', '0°');
    if (!o.fix) {
      slide(host, 'Uhrzeit', { min: 18, max: 30, step: 0.25, val: this.t, fmt: v => uhr(v), on: v => { this.t = v; if (Math.abs(v - 20) >= 3) this.seen.zeit = 1; } });
      const row = el('div', { class: 'sc-row' }); host.append(row);
      if (o.spuren !== false) { const b = benchBtn(row, 'Belichtung: Strichspuren', () => { this.spur = !this.spur; this.seen.spur = 1; b.setAttribute('aria-pressed', String(this.spur)); this.last = null; }); b.setAttribute('aria-pressed', String(this.spur)); }
      if (o.hilfe) { const b = benchBtn(row, 'Hilfslinie', () => { this.linie = !this.linie; this.seen.linie = 1; b.setAttribute('aria-pressed', String(this.linie)); this.last = null; }); b.setAttribute('aria-pressed', String(this.linie)); }
    }
    this.tick(0);
  }
  xy(ra, dec, t) { const lst = 1.45 + (t - 20) * 1.0027, H = (lst - ra) * 15 * RAD, pd = (90 - dec) * 2.0; return [220 - pd * Math.sin(H), 98 - pd * Math.cos(H)]; }
  tick(dt) {
    this.tw = (this.tw || 0) + dt;
    const key = this.t + '|' + this.spur + '|' + this.linie + '|' + Math.floor(this.tw * 3);
    if (key === this.last) return; this.last = key;
    const g = this.dyn, t = this.t; g.innerHTML = '';
    const keys = ['wagen', 'kass', 'klein'];
    if (this.spur) keys.forEach(k => SB[k].s.forEach(s => {
      let d = ''; for (let u = 18; u <= t + 1e-6; u += 0.25) { const p = this.xy(s[0], s[1], u); d += (d ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
      if (d) g.append(fl(d, s[3] || '#c9d6ff', 1.3, 'opacity:.6'));
    }));
    /* Namen setzen sich dorthin, wo sie keinen Stern, keine Linie und kein Schild verdecken */
    const PP = keys.map(k => SB[k].s.map(s => this.xy(s[0], s[1], t))), voll = [], kaesten = [[310, 8, 434, 104]];
    const strecke = (A, B) => { const n = Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) / 2) || 1; for (let i = 0; i <= n; i++) voll.push([A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n]); };
    keys.forEach((k, j) => SB[k].l.forEach(([a, b]) => strecke(PP[j][a], PP[j][b])));
    if (this.linie) { const a = PP[0][1], b = PP[0][0], dx = b[0] - a[0], dy = b[1] - a[1]; strecke(a, [a[0] + 6.2 * dx, a[1] + 6.2 * dy]); for (let k = 2; k <= 6; k++) strecke([a[0] + dx * k + 4, a[1] + dy * k], [a[0] + dx * k + 14, a[1] + dy * k]); }
    this.lp = this.lp || {};
    const name = (k, txt, P, fill, r) => {
      const e = sv('text', { class: 't1', 'text-anchor': 'middle', style: `fill:${fill};paint-order:stroke;stroke:#050a1c;stroke-width:3px`, text: txt }); g.append(e);
      const w = (e.getComputedTextLength() || txt.length * 6.2) / 2, xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs) - r, x1 = Math.max(...xs) + r, y0 = Math.min(...ys) - r, y1 = Math.max(...ys) + r, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      const O = [[x1 + w + 2, my + 4], [mx, y1 + 10], [mx, y0 - 3], [x0 - w - 2, my + 4], [x1 + w, y0 + 2], [x1 + w, y1 + 6], [x0 - w, y0 + 2], [x0 - w, y1 + 6], [mx - w * 0.75, y0 - 6], [mx + w * 0.75, y0 - 6], [mx - w * 0.75, y1 + 13], [mx + w * 0.75, y1 + 13]];
      const kosten = ([x, y]) => { let c = 0; const q = [x - w - 2, y - 11, x + w + 2, y + 4]; voll.forEach(p => { if (p[0] > q[0] && p[0] < q[2] && p[1] > q[1] && p[1] < q[3]) c++; }); PP.forEach(L => L.forEach(p => { if (p[0] > q[0] - 3 && p[0] < q[2] + 3 && p[1] > q[1] - 3 && p[1] < q[3] + 3) c += 6; }));
        kaesten.forEach(b => { if (q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1]) c += 60; }); if (q[0] < 10 || q[2] > 430 || q[1] < 8 || q[3] > 172) c += 60; return c; };
      const K = O.map(kosten); let i = this.lp[k]; if (i == null || K[i] > 0) { i = K.indexOf(Math.min(...K)); this.lp[k] = i; }
      const [x, y] = O[i]; e.setAttribute('x', x.toFixed(1)); e.setAttribute('y', y.toFixed(1)); kaesten.push([x - w - 2, y - 11, x + w + 2, y + 4]);
    };
    keys.forEach((k, j) => {
      const C = SB[k], P = PP[j];
      C.l.forEach(([a, b]) => g.append(fl(`M${P[a][0].toFixed(1)} ${P[a][1].toFixed(1)}L${P[b][0].toFixed(1)} ${P[b][1].toFixed(1)}`, '#6f82bd', 1, 'opacity:.7')));
      C.s.forEach((s, i) => { const f = 0.85 + 0.15 * Math.sin(this.tw * 3 + i * 1.7 + s[0]); g.append(leucht(this.svg, P[i][0], P[i][1], magR(s[2]) * f * (k === 'klein' && i === 0 ? 1.3 : 1), s[3] || '#dfe9ff')); });
    });
    name('pol', 'Polarstern', [PP[2][0]], AC.sun, 8);
    keys.forEach((k, j) => { if (k !== 'klein' || this.o.klein) name(k, SB[k].n, PP[j], '#a9bbf0', 7); });
    if (this.linie) {
      const a = this.xy(11.03, 56.38, t), b = this.xy(11.06, 61.75, t), dx = b[0] - a[0], dy = b[1] - a[1];
      g.append(fl(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${(a[0] + 6.2 * dx).toFixed(1)} ${(a[1] + 6.2 * dy).toFixed(1)}`, AC.gruen, 1.6, 'stroke-dasharray:5 4'));
      for (let k = 1; k <= 5; k++) g.append(dot(a[0] + dx * (k + 1), a[1] + dy * (k + 1), 2.2, AC.gruen), sv('text', { x: (a[0] + dx * (k + 1) + 6).toFixed(1), y: (a[1] + dy * (k + 1) + 4).toFixed(1), class: 't1', style: `fill:${AC.gruen};font-size:9px`, text: String(k) }));
    }
    this.lz.textContent = uhr(t); this.lw.textContent = Math.round((t - 18) * 15) + '°';
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Himmelskugel: Horizont, Himmelsachse, Tagbogen eines Sterns; daneben die Höhe über einen Tag ---------- */
class Meridian {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.d = o.d != null ? o.d : 20; this.phi = o.phi || PHI; this.H = 0; this.last = '';
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Die Himmelskugel über einem Beobachter: Horizont, Himmelsachse zum Polarstern, Himmelsäquator und der tägliche Kreis eines Sterns; rechts seine Höhe über einen Tag'); panel(svg, W, H);
    this.st = sv('g'); this.dy = sv('g'); svg.append(this.st, this.dy);
    if (!o.fix) {
      if (!o.nurort) slide(host, 'Deklination δ', { min: -60, max: 88, step: 2, val: this.d, fmt: v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '°', on: v => { this.d = v; this.seen.d = 1; this.chk(); } });
      if (o.orte) wahl(host, '', [48, 0, 90], this.phi, v => v === 48 ? 'Bayern 48°' : v === 0 ? 'Äquator' : 'Nordpol', v => { this.phi = v; this.seen['p' + v] = 1; this.chk(); });
    }
    this.chk(); this.tick(0);
  }
  chk() { const p = this.phi * RAD, d = this.d * RAD; this.hmin = Math.asin(clamp(Math.sin(p) * Math.sin(d) - Math.cos(p) * Math.cos(d), -1, 1)) / RAD; this.hmax = Math.asin(clamp(Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d), -1, 1)) / RAD; if (this.seen.d || this.seen.p90 || this.seen.p0) { if (this.hmin >= 0 && this.phi > 0) this.seen.zirk = 1; if (this.hmax < 0) this.seen.nie = 1; } }
  pos(Hdeg, dec) { const p = this.phi * RAD, d = dec * RAD, H = Hdeg * RAD; return [-Math.cos(d) * Math.sin(H), Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(H), Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H)]; }
  P([x, y, z]) { const e = 18 * RAD, b = 38 * RAD, R = 88, cx = 124, cy = 148, xs = x * Math.cos(b) - y * Math.sin(b), ys = x * Math.sin(b) + y * Math.cos(b); return [cx + R * ys, cy - R * (z * Math.cos(e) - xs * Math.sin(e))]; }
  tick(dt) {
    this.H = (this.H + dt * 30) % 360;
    const key = this.d + '|' + this.phi;
    if (key !== this.last) { this.last = key; this.statisch(); }
    const g = this.dy; g.innerHTML = '';
    const s = this.pos(this.H, this.d), q = this.P(s), up = s[2] >= 0;
    g.append(up ? leucht(this.svg, q[0], q[1], 3.4, '#fff1c8') : dot(q[0], q[1], 3, '#7d89ad', 'opacity:.6'));
    const hNow = Math.asin(clamp(s[2], -1, 1)) / RAD, t = this.H / 15;
    g.append(dot(this.dX(t), this.dYv(hNow), 4.2, up ? '#fff1c8' : '#7d89ad', `stroke:${AC.k};stroke-width:1`));
  }
  statisch() {
    const g = this.st; g.innerHTML = '';
    const R = 88, cx = 124, cy = 148, e = 18 * RAD;
    g.append(sv('circle', { cx, cy, r: R, style: 'fill:#132250;stroke:#3a4a78;stroke-width:1.2' }));
    g.append(sv('ellipse', { cx, cy, rx: R, ry: R * Math.sin(e), style: 'fill:#16301e;opacity:.85;stroke:#5f8a6a;stroke-width:1.2' }));
    const lab = (pt, t) => { const q = this.P(pt); g.append(sv('text', { x: q[0].toFixed(1), y: (q[1] + 4).toFixed(1), class: 't2', 'text-anchor': 'middle', style: 'font-size:13px;paint-order:stroke;stroke:#0c1530;stroke-width:3px', text: t })); };
    lab([0, -1.1, 0], 'S'); lab([0, 1.1, 0], 'N'); lab([1.12, 0, 0], 'O'); lab([-1.12, 0, 0], 'W');
    const kurve = (dec, c, w, dash) => {
      const segs = [[], []]; let cur = null, d1 = '', d2 = '';
      for (let H = 0; H <= 360; H += 3) { const p = this.pos(H, dec), q = this.P(p), up = p[2] >= -0.001, s = q[0].toFixed(1) + ' ' + q[1].toFixed(1); if (up) { d1 += (cur === 'u' ? 'L' : 'M') + s; cur = 'u'; } else { d2 += (cur === 'd' ? 'L' : 'M') + s; cur = 'd'; } }
      if (d2) g.append(fl(d2, c, w * 0.8, 'stroke-dasharray:3 4;opacity:.5')); if (d1) g.append(fl(d1, c, w, dash || ''));
    };
    kurve(0, AC.blau, 1.4, 'stroke-dasharray:6 4');
    const pn = this.pos(0, 89.999), ps = this.pos(0, -89.999), a = this.P(ps.map(v => v * 1.15)), b = this.P(pn.map(v => v * 1.15));
    g.append(fl(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, AC.sun, 1.4, 'stroke-dasharray:5 4'));
    const pq = this.P(pn); g.append(leucht(this.svg, pq[0], pq[1], 3, '#fff4d0'), sv('text', { x: (pq[0] + (this.phi > 80 ? -6 : 8)).toFixed(1), y: (pq[1] - 6).toFixed(1), class: 't1', 'text-anchor': this.phi > 80 ? 'end' : 'start', style: `fill:${AC.sun}`, text: 'Polarstern' }));
    kurve(this.d, AC.vio, 2.2);
    g.append(fernrohr(this.svg, cx, cy - 2, 0.5, -60));
    g.append(tlab(22, 34, `δ = ${this.d > 0 ? '+' : this.d < 0 ? '−' : ''}${Math.abs(this.d)}°`, 't2', 'start'), tlab(22, 52, `Ort: φ = ${this.phi}°`, 't1', 'start'), fl('M22 64h22', AC.blau, 1.4, 'stroke-dasharray:6 4'), tlab(48, 68, 'Himmelsäquator', 't1', 'start'));
    const x0 = 276, y0 = 40, w = 150, h = 150; this.dX = t => x0 + t / 24 * w; this.dYv = v => y0 + h / 2 - v / 90 * h / 2;
    const D = diagramm(g, x0, y0, w, h, { x0: 0, x1: 24, y0: -90, y1: 90, xt: [0, 6, 12, 18, 24], yt: [-90, -45, 0, 45, 90], xf: v => v + ' h', yf: v => v + '°', yl: 'Höhe über dem Horizont' });
    g.append(sv('rect', { x: x0, y: D.Y(0), width: w, height: h / 2, style: 'fill:#16301e;opacity:.55' }), fl(`M${x0} ${D.Y(0)}H${x0 + w}`, '#5f8a6a', 1.6));
    let d = ''; for (let t = 0; t <= 24.001; t += 0.25) { const p = this.pos(t * 15, this.d); d += (d ? 'L' : 'M') + D.X(t).toFixed(1) + ' ' + D.Y(Math.asin(clamp(p[2], -1, 1)) / RAD).toFixed(1); }
    g.append(fl(d, AC.vio, 2), tlab(x0 + w / 2, y0 + h + 26, 'Zeit seit dem höchsten Stand', 't1'));
    if (!this.o.nohoch) {
      const z = this.hmin >= 0 && this.phi > 0, txt = this.hmax < 0 ? 'Geht hier nie auf.' : z ? `Zirkumpolar · höchster Stand ${Math.round(this.hmax)}°` : `Höchster Stand: ${Math.round(this.hmax)}°`;
      pill(g, 220, 240, txt, this.hmax < 0 ? AC.rot : z ? AC.gruen : AC.vio, 'middle', 1);
    }
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Drehbare Sternkarte: Sternscheibe mit Datumsring, Deckscheibe mit Fenster und Stundenring ---------- */
const MON = ['Jan.', 'Feb.', 'März', 'April', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];
class Sternkarte {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = o.t || 22; this.mon = o.mon || 'dez'; this.last = '';
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Eine drehbare Sternkarte: Die Sternscheibe mit Datumsring dreht sich unter der Deckscheibe mit dem Horizontfenster und dem Stundenring'); panel(svg, W, H);
    this.cx = 220; this.cy = 72; this.k = 1.18;
    svg.append(sv('defs', {}, sv('clipPath', { id: svg.id0 + 'c' }, sv('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 12 })), sv('filter', { id: svg.id0 + 'b' }, sv('feGaussianBlur', { stdDeviation: 4 }))));
    const all = sv('g', { 'clip-path': `url(#${svg.id0}c)` }); svg.append(all);
    this.disk = sv('g'); all.append(this.disk);
    const hz = []; for (let A = 0; A <= 360; A += 3) { const a = A * RAD, dd = Math.asin(Math.cos(PHI * RAD) * Math.cos(a)) / RAD, Hh = Math.atan2(-Math.sin(a), -Math.sin(PHI * RAD) * Math.cos(a)) / RAD; hz.push(this.map(dd, Hh)); }
    const win = 'M' + hz.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z', Rc = 156;
    all.append(sv('path', { d: `M${this.cx - Rc} ${this.cy}a${Rc} ${Rc} 0 1 0 ${2 * Rc} 0a${Rc} ${Rc} 0 1 0 ${-2 * Rc} 0Z` + win, 'fill-rule': 'evenodd', style: 'fill:#24356e;stroke:#7f93d8;stroke-width:1.6' }), sv('path', { d: win, style: 'fill:none;stroke:#c8d6ff;stroke-width:1.8' }));
    for (let h = 0; h < 24; h++) { const a = ((h - 24) * 15) * RAD, p = r => [this.cx + r * Math.sin(a), this.cy + r * Math.cos(a)]; const [x1, y1] = p(Rc - 3), [x2, y2] = p(Rc - (h % 2 ? 8 : 12)); all.append(fl(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, '#c8d6ff', 1.2)); if (h % 2 === 0) { const [x, y] = p(Rc - 20); if (y < 250 && y > 0) all.append(sv('text', { x: x.toFixed(1), y: (y + 4).toFixed(1), class: 't1', 'text-anchor': 'middle', style: 'fill:#e6ecff;font-size:10px', text: String(h) })); } }
    [['S', 180], ['O', 90], ['W', 270]].forEach(([n, A]) => { const a = A * RAD, dd = Math.asin(Math.cos(PHI * RAD) * Math.cos(a)) / RAD, Hh = Math.atan2(-Math.sin(a), -Math.sin(PHI * RAD) * Math.cos(a)) / RAD, q = this.map(dd, Hh), ux = q[0] - this.cx, uy = q[1] - (this.cy + 50), L = Math.hypot(ux, uy) || 1; if (n === 'S') all.append(sv('circle', { cx: q[0] + ux / L * 12, cy: q[1] + uy / L * 12 + 0.6, r: 8.5, style: 'fill:#24356e;stroke:#c8d6ff;stroke-width:1.2' })); all.append(tlab(q[0] + ux / L * 12, q[1] + uy / L * 12 + 5, n, 't2')); });
    const z = this.map(PHI, 0); all.append(fl(`M${z[0] - 5} ${z[1]}h10M${z[0]} ${z[1] - 5}v10`, '#c8d6ff', 1.4));
    all.append(sv('circle', { cx: this.cx, cy: this.cy, r: 4, style: `fill:${gr(svg, 'metall')};stroke:#1a2550` }));
    this.lt = lcd(all, 14, 14, 116, 'EINGESTELLT', '');
    if (!o.fix) {
      if (!o.nurzeit) wahl(host, '', ['dez', 'mar', 'jun', 'sep'], this.mon, v => ({ dez: '15. Dez.', mar: '15. März', jun: '15. Juni', sep: '15. Sept.' })[v], v => { this.mon = v; this.seen[v] = 1; });
      if (!o.nurdat) slide(host, 'Uhrzeit', { min: 18, max: 30, step: 0.25, val: this.t, fmt: v => uhr(v), on: v => { this.t = v; this.seen['t' + Math.round(v)] = 1; this.seen.zeit = 1; } });
    }
    this.tick(0);
  }
  map(dec, Hdeg) { const r = (90 - dec) * this.k, a = Hdeg * RAD; return [this.cx + r * Math.sin(a), this.cy + r * Math.cos(a)]; }
  lst() { return 1.45 + { dez: 0, mar: 6, jun: 12, sep: 18 }[this.mon] + (this.t - 20) * 1.0027; }
  tick() {
    const key = this.mon + this.t; if (key === this.last) return; this.last = key;
    const g = this.disk, L = this.lst(), svg = this.svg; g.innerHTML = '';
    g.append(sv('circle', { cx: this.cx, cy: this.cy, r: 178, style: 'fill:#d8dceb' }), sv('circle', { cx: this.cx, cy: this.cy, r: 158, style: 'fill:#081232' }));
    for (let m = 0; m < 12; m++) {
      const ra = 5.46 + (m - 11) * 2, a = (L - ra) * 15 * RAD, x = this.cx + 168 * Math.sin(a), y = this.cy + 168 * Math.cos(a);
      g.append(sv('text', { x: x.toFixed(1), y: (y + 4).toFixed(1), 'text-anchor': 'middle', style: 'font:700 10px var(--f-display);fill:#1a2550', transform: `rotate(${(-a / RAD).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`, text: MON[m] }));
      for (let k = -2; k <= 3; k++) { const b = (L - ra + k * 0.333) * 15 * RAD, r2 = k === 0 ? 165 : 161; g.append(fl(`M${(this.cx + 158 * Math.sin(b)).toFixed(1)} ${(this.cy + 158 * Math.cos(b)).toFixed(1)}L${(this.cx + r2 * Math.sin(b)).toFixed(1)} ${(this.cy + r2 * Math.cos(b)).toFixed(1)}`, '#1a2550', 1)); }
    }
    let d = ''; MW.forEach(([ra, de0], i) => { const p = this.map(de0, (L - ra) * 15); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); });
    g.append(fl(d, '#9fb2e8', 16, `opacity:.13;filter:url(#${svg.id0}b)`));
    g.append(sv('circle', { cx: this.cx, cy: this.cy, r: 90 * this.k, style: 'fill:none;stroke:#2a3766;stroke-width:1;stroke-dasharray:3 4' }));
    Object.entries(SB).forEach(([k, C]) => {
      const P = C.s.map(s => this.map(s[1], (L - s[0]) * 15));
      C.l.forEach(([a, b]) => g.append(fl(`M${P[a][0].toFixed(1)} ${P[a][1].toFixed(1)}L${P[b][0].toFixed(1)} ${P[b][1].toFixed(1)}`, '#5d6fa6', 1)));
      C.s.forEach((s, i) => g.append(leucht(svg, P[i][0], P[i][1], magR(s[2]) * 0.75, s[3] || '#e6eeff')));
      if (C.n && k !== 'klein') { const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = P.reduce((a, p) => a + p[1], 0) / P.length; g.append(sv('text', { x: cx.toFixed(1), y: (cy - 9).toFixed(1), class: 't1', 'text-anchor': 'middle', style: 'fill:#a9bbf0;font-size:10.5px;paint-order:stroke;stroke:#081232;stroke-width:3px', text: C.n })); }
      else if (!C.n) C.s.forEach((s, i) => g.append(sv('text', { x: (P[i][0] + 5).toFixed(1), y: (P[i][1] + 3).toFixed(1), class: 't1', style: 'fill:#8a97bd;font-size:9.5px', text: EINZ[i] })));
    });
    this.lt.textContent = ({ dez: '15. Dez.', mar: '15. März', jun: '15. Juni', sep: '15. Sept.' })[this.mon] + ' · ' + uhr(this.t).replace(' Uhr', '');
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Planetenstellungen: Bahnen von oben, Winkel zur Sonne als Messkurve, Anblick am Himmel ---------- */
class Stellung {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.pl = o.pl || 'mars'; this.t = o.t0 || 0.3; this.run = !o.fix; this.spur = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Sonne, Erde und ein Planet von oben gesehen; rechts der Winkel zwischen Sonne und Planet im Lauf der Zeit und der Anblick am Himmel'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 210, 240, 60, 7);
    if (!o.fix) {
      this.run = false; this.zt = this.t; const W0 = []; for (let i = 0; i <= 84; i++) W0.push(0.3 + i * 0.025); regler(host, 'Zeit', W0, 0.3, v => fmtNum(Math.round((v - 0.3) * 12)) + '\u00a0Monate', v => { this.zt = v; this.seen.an = 1; });
      if (o.wahl) wahl(host, '', ['mars', 'venus'], this.pl, v => v === 'mars' ? 'Mars' : 'Venus', v => { this.pl = v; this.seen[v] = 1; this.spur = []; });
    }
    this.tick(0);
  }
  tick(dt) {
    if (this.zt != null) this.t += clamp(this.zt - this.t, -dt * 0.9, dt * 0.9);
    const g = this.g, svg = this.svg, cx = 112, cy = 128, rE = 62, inner = this.pl === 'venus', rP = inner ? 45 : 94, TP = inner ? 0.615 : 1.88; g.innerHTML = '';
    const aE = this.t * TAU + 0.4, aP = this.t * TAU / TP + (inner ? 2.2 : 0.4);
    const E = [cx + rE * Math.cos(aE), cy - rE * Math.sin(aE)], P = [cx + rP * Math.cos(aP), cy - rP * Math.sin(aP)];
    g.append(ring(cx, cy, rE, '#3a5a9a', 1.3), ring(cx, cy, rP, inner ? '#8f7f5a' : '#8f4a3a', 1.3, 'stroke-dasharray:3 3'), sonne(svg, cx, cy, 11));
    const vx = P[0] - E[0], vy = P[1] - E[1], L = Math.hypot(vx, vy), sx = cx - E[0], sy = cy - E[1], sl = Math.hypot(sx, sy);
    g.append(fl(`M${E[0].toFixed(1)} ${E[1].toFixed(1)}L${(E[0] + vx / L * 130).toFixed(1)} ${(E[1] + vy / L * 130).toFixed(1)}`, AC.ink, 1, 'stroke-dasharray:4 3;opacity:.7'));
    g.append(koerper(svg, E[0], E[1], 7.5, 'erde', Math.atan2(sy, sx) / RAD), koerper(svg, P[0], P[1], inner ? 6 : 5.5, inner ? 'venus' : 'mars', Math.atan2(cy - P[1], cx - P[0]) / RAD));
    g.append(tlab(E[0], E[1] + 21, 'Erde', 't1'), tlab(P[0], P[1] - 11, inner ? 'Venus' : 'Mars', 't1'));
    const eps = Math.acos(clamp((sx * vx + sy * vy) / (sl * L), -1, 1)) / RAD, ost = (sx * vy - sy * vx) * (inner ? -1 : 1) > 0; /* Mars: um Mitternacht im Osten; Venus: östlich der Sonne, also am Abendhimmel */
    let msg, c;
    if (!inner) {
      if (eps > 164) { msg = 'Opposition: die ganze Nacht zu sehen'; c = AC.gruen; this.seen.opp = 1; }
      else if (eps < 12) { msg = 'Konjunktion: unsichtbar hinter der Sonne'; c = AC.rot; this.seen.konj = 1; }
      else if (Math.abs(eps - 90) < 10) { msg = 'Quadratur: halbe Nacht zu sehen'; c = AC.sun; this.seen.quad = 1; }
      else { msg = eps > 90 ? 'großer Teil der Nacht zu sehen' : 'nur abends oder morgens kurz'; c = AC.ink; }
    } else {
      if (eps < 8) { msg = 'Konjunktion: unsichtbar bei der Sonne'; c = AC.rot; this.seen.konj = 1; }
      else if (eps > 42) { msg = ost ? 'größter Abstand: Abendstern' : 'größter Abstand: Morgenstern'; c = AC.gruen; this.seen.max = 1; this.seen[ost ? 'abend' : 'morgen'] = 1; }
      else { msg = ost ? 'Abendstern nach Sonnenuntergang' : 'Morgenstern vor Sonnenaufgang'; c = AC.ink; }
    }
    this.spur = this.spur.filter(p => p[0] < this.t); this.spur.push([this.t, eps]); if (this.spur.length > 500) this.spur.shift(); if (!this.auf) msg = !inner && eps > 164 ? 'Opposition' : eps < (inner ? 8 : 12) ? 'Konjunktion' : '';
    const x0 = 250, y0 = 30, w = 174, h = 84, t0 = this.t - 3;
    g.append(sv('rect', { x: x0, y: y0, width: w, height: h, style: 'fill:#0a1430;stroke:#2a3766' }));
    [0, 90, 180].forEach(v => g.append(fl(`M${x0} ${(y0 + h - v / 180 * h).toFixed(1)}H${x0 + w}`, '#1d2a52', 1), sv('text', { x: x0 - 4, y: y0 + h - v / 180 * h + 4, class: 't1', 'text-anchor': 'end', style: 'font-size:10px', text: v + '°' })));
    let d = ''; this.spur.forEach(([tt, e]) => { if (tt < t0) return; d += (d ? 'L' : 'M') + (x0 + (tt - t0) / 3 * w).toFixed(1) + ' ' + (y0 + h - e / 180 * h).toFixed(1); });
    if (d) g.append(fl(d, c === AC.ink ? AC.blau : c, 1.8));
    g.append(sv('text', { x: x0, y: y0 - 7, class: 't1', style: 'font-size:10.5px', text: 'Winkel Sonne – Planet, letzte 3 Jahre' }), tlab(x0 + w, y0 + h + 14, `jetzt ${Math.round(eps)}°`, 't2', 'end'));
    const hx = 250, hy = 156, hw = 174, hh = 62;
    g.append(sv('rect', { x: hx, y: hy, width: hw, height: hh, rx: 4, style: `fill:${gr(svg, 'nacht')};stroke:#2a3766` }), sv('rect', { x: hx, y: hy + hh - 14, width: hw, height: 14, style: 'fill:#0b1430' }));
    g.append(sv('text', { x: hx, y: hy - 6, class: 't1', style: 'font-size:10.5px', text: inner ? (ost ? 'Abendhimmel im Westen' : 'Morgenhimmel im Osten') : 'Himmel um Mitternacht' }));
    if (!inner) { ['O', 'S', 'W'].forEach((n, i) => g.append(tlab(hx + 22 + i * 65, hy + hh - 3, n, 't1'))); const off = (180 - eps) * (ost ? 1 : -1), alt = 50 - Math.abs(off) * 0.55, x = hx + hw / 2 - off * 0.8; if (alt > -5) g.append(leucht(svg, clamp(x, hx + 8, hx + hw - 8), hy + hh - 14 - alt * 0.9, 2.6, '#ffb08a')); }
    else { g.append(sv('circle', { cx: hx + hw / 2, cy: hy + hh - 4, r: 9, style: `fill:${AC.or};opacity:.75` })); g.append(leucht(svg, hx + hw / 2 + (ost ? -1 : 1) * eps * 0.6, hy + hh - 14 - eps * 0.95, 3, '#fff6d8')); }
    g.append(tlab(220, 246, msg, 't2'));
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Überholen: Wanduhr oder Erde und äußerer Planet; Vorsprung als Sägezahnkurve ---------- */
class Ueberholen {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.m = o.m || 'uhr'; this.t = 0; this.n = 0; this.prev = null; this.runs = !o.fix; this.kurve = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, this.m === 'uhr' ? 'Eine Wanduhr: Der Minutenzeiger überholt den Stundenzeiger; rechts der Vorsprung des Minutenzeigers' : 'Die Erde überholt einen äußeren Planeten; rechts ihr Vorsprung'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    const cx = 118, cy = 128;
    if (this.m === 'uhr') {
      this.st.append(sv('circle', { cx, cy, r: 100, style: `fill:${gr(svg, 'metall')}` }), sv('circle', { cx, cy, r: 92, style: 'fill:#f4f1e8;stroke:#3b4a7a;stroke-width:1.5' }));
      for (let k = 0; k < 60; k++) { const a = k * 6 * RAD, r0 = k % 5 ? 84 : 76; this.st.append(fl(`M${(cx + r0 * Math.sin(a)).toFixed(1)} ${(cy - r0 * Math.cos(a)).toFixed(1)}L${(cx + 88 * Math.sin(a)).toFixed(1)} ${(cy - 88 * Math.cos(a)).toFixed(1)}`, '#1a2550', k % 5 ? 1 : 3)); }
      for (let h = 1; h <= 12; h++) { const a = h * 30 * RAD; this.st.append(sv('text', { x: (cx + 64 * Math.sin(a)).toFixed(1), y: (cy - 64 * Math.cos(a) + 6).toFixed(1), 'text-anchor': 'middle', style: 'font:700 17px var(--f-display);fill:#1a2550', text: String(h) })); }
    } else himmel(this.st, 10, 10, 220, 240, 70, 4);
    this.lz = lcd(this.st, 252, 18, 84, this.m === 'uhr' ? 'ZEIT' : 'JAHRE', '0'); this.ln = lcd(this.st, 342, 18, 86, this.m === 'uhr' ? 'ÜBERHOLUNGEN' : 'OPPOSITIONEN', '0');
    this.zt = 0; if (!o.fix) { this.runs = false; const uh = this.m === 'uhr', W0 = []; for (let i = 0; i <= (uh ? 72 : 60); i++) W0.push(uh ? i / 6 : i / 12); regler(host, 'Zeit', W0, 0, v => uh ? uhr(v) : fmtNum(Math.round(v * 10) / 10) + '\u00a0Jahre', v => { this.zt = v; this.seen.an = 1; }); }
    this.tick(0);
  }
  tick(dt) {
    const g = this.g, svg = this.svg, uhr = this.m === 'uhr', TP = this.o.T || 12; g.innerHTML = '';
    this.t += clamp(this.zt - this.t, -dt * (uhr ? 6 : 2), dt * (uhr ? 6 : 2));
    const a1 = uhr ? this.t / 12 * TAU : this.t / TP * TAU, a2 = this.t * TAU, diff = ((a2 - a1) % TAU + TAU) % TAU;
    this.n = Math.floor(this.t * (uhr ? 11 / 12 : 1 - 1 / TP) + 1e-6); if (this.n >= 2) this.seen.zwei = 1;
    this.prev = diff; this.kurve = this.kurve.filter(p => p[0] < this.t); this.kurve.push([this.t, diff]); if (this.kurve.length > 900) this.kurve.shift();
    const cx = 118, cy = 128;
    if (uhr) {
      const hand = (a, L, w, c, tail) => sv('path', { d: `M${(cx - tail * Math.sin(a)).toFixed(1)} ${(cy + tail * Math.cos(a)).toFixed(1)}L${(cx + L * Math.sin(a)).toFixed(1)} ${(cy - L * Math.cos(a)).toFixed(1)}`, style: `stroke:${c};stroke-width:${w};stroke-linecap:round` });
      g.append(hand(a1, 50, 7, '#1a2550', 10), hand(a2, 80, 4, '#2f6fd0', 14), sv('circle', { cx, cy, r: 6, style: `fill:${gr(svg, 'metall')};stroke:#1a2550` }));
      if (diff < 0.1 || diff > TAU - 0.1) g.append(sv('circle', { cx, cy, r: 96, style: `fill:none;stroke:${AC.gruen};stroke-width:3;opacity:.8` }));
    } else {
      const rE = 46, rP = 92;
      g.append(ring(cx, cy, rE, '#3a5a9a', 1.3), ring(cx, cy, rP, '#7a6a4a', 1.3), sonne(svg, cx, cy, 11));
      const E = [cx + rE * Math.cos(a2), cy - rE * Math.sin(a2)], P = [cx + rP * Math.cos(a1), cy - rP * Math.sin(a1)];
      if (diff < 0.12 || diff > TAU - 0.12) g.append(fl(`M${cx} ${cy}L${P[0].toFixed(1)} ${P[1].toFixed(1)}`, AC.gruen, 1.6, 'stroke-dasharray:4 3'));
      const jup = this.o.name === 'Jupiter';
      g.append(koerper(svg, E[0], E[1], 7, 'erde', Math.atan2(cy - E[1], cx - E[0]) / RAD), koerper(svg, P[0], P[1], jup ? 10 : 7, jup ? 'jupiter' : 'mars', Math.atan2(cy - P[1], cx - P[0]) / RAD), tlab(E[0], E[1] + 20, 'Erde', 't1'), tlab(P[0], P[1] - 14, this.o.name || 'Planet', 't1'));
    }
    this.lz.textContent = uhr ? de(this.t, 1) + ' h' : de(this.t, 1); this.ln.textContent = String(this.n);
    const x0 = 254, y0 = 92, w = 172, h = 112, span = uhr ? 26 : 5;
    g.append(sv('rect', { x: x0, y: y0, width: w, height: h, style: 'fill:#0a1430;stroke:#2a3766' }));
    [0, 180, 360].forEach(v => g.append(fl(`M${x0} ${(y0 + h - v / 360 * h).toFixed(1)}H${x0 + w}`, '#1d2a52', 1), sv('text', { x: x0 - 4, y: y0 + h - v / 360 * h + 4, class: 't1', 'text-anchor': 'end', style: 'font-size:10px', text: v + '°' })));
    let d = '', lastY = null; this.kurve.forEach(([tt, df]) => { if (tt < this.t - span) return; const x = x0 + (tt - (this.t - span)) / span * w, y = y0 + h - df / TAU * h; d += (lastY != null && Math.abs(y - lastY) < h / 2 ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); lastY = y; });
    if (d) g.append(fl(d, AC.blau, 1.8));
    g.append(sv('text', { x: x0, y: y0 - 7, class: 't1', style: 'font-size:10.5px', text: uhr ? 'Vorsprung des Minutenzeigers' : 'Vorsprung der Erde' }), tlab(x0 + w / 2, y0 + h + 16, uhr ? 'Jeder Sprung auf 0°: eine Überholung' : 'Jeder Sprung auf 0°: eine Opposition', 't1'));
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Helligkeitsskala mit gezeichneten Himmelsobjekten ---------- */
class Hell {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.rv = !!o.offen; this.w = this.rv ? 1 : 0; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Sonne, Vollmond, Venus, Sirius, Polarstern und Andromeda-Galaxie; darunter die Skala der scheinbaren Helligkeit'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    const X = this.X = m => 40 + (m + 27) / 33 * 360;
    this.st.append(sv('rect', { x: 40, y: 176, width: 360, height: 12, rx: 6, style: `fill:${grc(svg, 'hl', 'l', [[0, '#fff6d0'], [0.4, '#7f8fc0'], [1, '#141d40']])}` }));
    for (let m = -27; m <= 6; m++) { const x = X(m); this.st.append(fl(`M${x.toFixed(1)} 190v${m % 5 ? 4 : 9}`, '#8392bd', 1)); if ((m % 5 === 0 && m !== -25 && m !== 5) || m === -27 || m === 6) this.st.append(tlab(x, 212, (m < 0 ? '−' : m > 0 ? '+' : '') + Math.abs(m), 't1')); }
    this.st.append(tlab(40, 232, 'sehr hell', 't1', 'start'), tlab(400, 232, 'schwach', 't1', 'end'), tlab(220, 26, 'Scheinbare Helligkeit in Größenklassen (mag)', 't2'), fl(`M${X(6).toFixed(1)} 166V196`, AC.rot, 2), tlab(X(6) - 4, 160, 'Grenze des bloßen Auges', 't1', 'end'), tlab(220, 250, '5 Größenklassen Unterschied: 100-fache Helligkeit', 't1'));
    this.tick(0);
  }
  reveal() { this.rv = true; }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg; g.innerHTML = ''; this.w = this.rv ? Math.min(1, this.w + dt * 1.2) : 0;
    const L = [['Sonne', -26.7, 'sonne'], ['Vollmond', -12.7, 'mond'], ['Venus', -4.4, 'venus'], ['Sirius', -1.5, 's'], ['Polarstern', 2.0, 'p'], ['Andromeda', 3.4, 'g']];
    L.forEach(([n, m, k], i) => {
      const e = this.w * this.w * (3 - 2 * this.w), sx = 46 + i * 64, x = sx + (this.X(m) - sx) * e, y = 80 + ([62, 106, 62, 106, 62, 106][i] - 80) * e;
      if (k === 'sonne') g.append(sonne(svg, x, y, 13, 1.7));
      else if (k === 'mond') g.append(koerper(svg, x, y, 12, 'mond', null));
      else if (k === 'venus') g.append(leucht(svg, x, y, 4.2, '#fff6d8'));
      else if (k === 's') g.append(leucht(svg, x, y, 3.4 + 0.4 * Math.sin(this.t * 6), '#cfe0ff'));
      else if (k === 'p') g.append(leucht(svg, x, y, 2.2, '#fff4d0'));
      else g.append(sv('ellipse', { cx: x, cy: y, rx: 14, ry: 4.5, transform: `rotate(-30 ${x} ${y})`, style: `fill:${gr(svg, 'stern')};opacity:.8` }), sv('ellipse', { cx: x, cy: y, rx: 3, ry: 1.6, transform: `rotate(-30 ${x} ${y})`, style: 'fill:#fff;opacity:.8' }));
      g.append(sv('text', { x, y: y + 26, class: 't1', 'text-anchor': 'middle', style: 'paint-order:stroke;stroke:#0c1530;stroke-width:3px', text: n }));
      if (this.w > 0.98) g.append(fl(`M${this.X(m).toFixed(1)} ${y + 32}V174`, AC.sun, 1, 'opacity:.6'), dot(this.X(m), 182, 3, AC.sun));
    });
    if (!this.rv) g.append(tlab(220, 150, 'Die Objekte rücken nach der Antwort an ihren Platz.', 't1'));
  }
  fill() { this.all = 1; this.reveal(); }
  destroy() { this.svg.remove(); }
}

/* ---------- Der Mond: siderischer und synodischer Monat, dazu die Mondphase ---------- */
function mondphase(g, x, y, r, psi) {
  g.append(sv('circle', { cx: x, cy: y, r, style: 'fill:#1c2238' }));
  const k = Math.cos(psi * RAD), wax = Math.sin(psi * RAD) >= 0, s = wax ? 1 : 0;
  g.append(sv('path', { d: `M${x} ${y - r}A${r} ${r} 0 0 ${s} ${x} ${y + r}A${(r * Math.abs(k)).toFixed(2)} ${r} 0 0 ${k > 0 ? 1 - s : s} ${x} ${y - r}Z`, style: 'fill:#e8e6dc' }));
}
class Monat {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.d = 0; this.run = !o.fix;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Erde und Mond auf dem Weg um die Sonne: Nach 27,3 Tagen zeigt der Mond wieder zu denselben Sternen, Neumond ist erst nach 29,5 Tagen'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 240, 90, 12);
    this.lt = lcd(this.st, 300, 18, 124, 'TAGE SEIT NEUMOND', '0,0');
    this.zt = 0; if (!o.fix) { this.run = false; const W0 = []; for (let i = 0; i <= 64; i++) W0.push(i / 2); regler(host, 'Zeit', W0, 0, v => fmtNum(v) + '\u00a0Tage', v => { this.zt = v; this.seen.an = 1; }); }
    this.tick(0);
  }
  tick(dt) {
    this.d += clamp(this.zt - this.d, -dt * 20, dt * 20);
    const g = this.g, svg = this.svg, d = this.d, S = [24, 236], R = 220, rm = 38; g.innerHTML = '';
    g.append(sonne(svg, S[0], S[1], 22, 2.4), tlab(S[0] + 40, S[1] + 4, 'Sonne', 't1', 'start'));
    const Pp = a => [S[0] + R * Math.cos(a * RAD), S[1] + R * Math.sin(a * RAD)], p1 = Pp(-30), p2 = Pp(-72);
    g.append(sv('path', { d: `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}A${R} ${R} 0 0 0 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`, style: 'fill:none;stroke:#3a5a9a;stroke-width:1.2;stroke-dasharray:3 4' }));
    const E = Pp(-36 - d), E0 = Pp(-36), toS = Math.atan2(S[1] - E[1], S[0] - E[0]), a0 = Math.atan2(S[1] - E0[1], S[0] - E0[0]);
    const aM = a0 - d / 27.3 * TAU, M = [E[0] + rm * Math.cos(aM), E[1] + rm * Math.sin(aM)];
    g.append(ring(E[0], E[1], rm, '#3a4a78', 1.2), fl(`M${E[0].toFixed(1)} ${E[1].toFixed(1)}L${(E[0] + 60 * Math.cos(toS)).toFixed(1)} ${(E[1] + 60 * Math.sin(toS)).toFixed(1)}`, AC.sun, 1.4, 'stroke-dasharray:4 3'));
    g.append(fl(`M${E[0].toFixed(1)} ${E[1].toFixed(1)}L${(E[0] + 60 * Math.cos(a0)).toFixed(1)} ${(E[1] + 60 * Math.sin(a0)).toFixed(1)}`, AC.vio, 1.6, 'stroke-dasharray:2 3'));
    g.append(koerper(svg, E[0], E[1], 9, 'erde', toS / RAD), koerper(svg, M[0], M[1], 5, 'mond', Math.atan2(S[1] - M[1], S[0] - M[0]) / RAD), tlab(E[0] + 14, E[1] - 14, 'Erde', 't1', 'start'));
    let psi = (toS - aM) / RAD; psi = ((psi % 360) + 360) % 360;
    g.append(sv('rect', { x: 300, y: 70, width: 124, height: 100, rx: 8, style: 'fill:#0a1430;stroke:#2a3766' }), tlab(362, 86, 'So sieht man den Mond', 't1'));
    mondphase(g, 362, 128, 28, psi);
    g.append(fl('M300 190h20', AC.vio, 1.8, 'stroke-dasharray:2 3'), tlab(326, 194, 'zu den Sternen', 't1', 'start'), fl('M300 210h20', AC.sun, 1.8, 'stroke-dasharray:4 3'), tlab(326, 214, 'zur Sonne', 't1', 'start'));
    this.lt.textContent = de(d, 1);
    if (Math.abs(d - 27.3) < 0.9) { pill(g, 180, 246, 'nach 27,3 Tagen: wieder dieselben Sterne', AC.vio, 'middle', 1); this.seen.sid = 1; }
    if (Math.abs(d - 29.5) < 0.9) { pill(g, 180, 246, 'nach 29,5 Tagen: wieder Neumond', AC.sun, 'middle', 1); this.seen.syn = 1; }
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Entfernungsleiter: ein Lichtsignal läuft von der Erde hinaus (logarithmische Skala) ---------- */
const LEIT = [['Mond', 4.1e-8, '1,3 Lichtsekunden', 'mond'], ['Sonne', 1.58e-5, '8 Lichtminuten', 'sonne'], ['Jupiter', 7.6e-5, '40 Lichtminuten', 'jupiter'], ['Sirius', 8.6, '8,6 Lichtjahre', 'stern'], ['Orionnebel', 1300, '1300 Lichtjahre', 'nebel'], ['Andromeda-Galaxie', 2.5e6, '2,5 Mio. Lichtjahre', 'galaxie']];
class Leiter {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.rv = !o.verdeckt; this.u = -8.5;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Entfernungen im Weltall auf einer Skala, auf der jeder Schritt das Zehntausendfache bedeutet; ein Lichtsignal läuft von der Erde aus hinaus'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 240, 70, 21);
    const X = this.X = l => 42 + (l + 8.5) / 19 * 380;
    this.st.append(fl('M42 196H422', '#8392bd', 1.4));
    [-8, -4, 0, 4, 8].forEach(e => this.st.append(fl(`M${X(e)} 192v8`, '#8392bd', 1.2), sv('text', { x: X(e), y: 214, class: 't1', 'text-anchor': 'middle', style: 'font-size:10.5px', html: e === 0 ? '1 Lj' : `10<tspan dy="-4" font-size="75%">${e}</tspan><tspan dy="4"> Lj</tspan>` })));
    this.st.append(koerper(svg, 26, 196, 9, 'erde', 0), tlab(26, 230, 'Erde', 't1'));
    this.lt = lcd(this.st, 166, 10, 126, 'LICHT UNTERWEGS', '');
    this.tick(0);
  }
  reveal() { this.rv = true; }
  tick(dt) {
    this.u += dt * 2.2; if (this.u > 11.5) this.u = -8.5;
    const g = this.g, svg = this.svg, X = this.X; g.innerHTML = '';
    const xs = X(Math.min(this.u, 10.5));
    g.append(fl(`M42 196H${xs.toFixed(1)}`, AC.sun, 3, 'opacity:.85'), leucht(svg, xs, 196, 3.4, '#fff1c8'));
    const ly = Math.pow(10, this.u), s = ly * 3.156e7;
    this.lt.textContent = s < 60 ? de(s, 1) + ' s' : s < 3600 ? de(s / 60, 0) + ' min' : s < 86400 ? de(s / 3600, 1) + ' h' : ly < 1 ? de(s / 86400, 0) + ' Tage' : ly < 1e6 ? de(ly, ly < 10 ? 1 : 0) + ' Jahre' : de(ly / 1e6, 1) + ' Mio. Jahre';
    LEIT.forEach(([n, d, t, k], i) => {
      const x = X(Math.log10(d)), y = [150, 62, 106, 150, 106, 62][i], an = this.u >= Math.log10(d), li = i === 5;
      if (!this.rv) { if (i === 0) g.append(tlab(220, 120, 'Die Objekte erscheinen nach der Antwort.', 't1')); return; }
      g.append(fl(`M${x.toFixed(1)} ${y + 12}V190`, an ? AC.sun : '#3a4a78', 1, 'stroke-dasharray:2 3'));
      if (k === 'sonne') g.append(sonne(svg, x, y, 9, 1.8)); else if (k === 'mond' || k === 'jupiter') g.append(koerper(svg, x, y, k === 'mond' ? 6 : 8, k, 180));
      else if (k === 'stern') g.append(leucht(svg, x, y, 3.4, '#dfe9ff'));
      else if (k === 'nebel') g.append(sv('ellipse', { cx: x, cy: y, rx: 14, ry: 10, style: `fill:${gr(svg, 'nebel')}` }), leucht(svg, x, y, 1.6, '#fff'));
      else g.append(sv('ellipse', { cx: x, cy: y, rx: 16, ry: 5, transform: `rotate(-25 ${x} ${y})`, style: `fill:${gr(svg, 'stern')};opacity:.85` }));
      const tx = li ? x - 18 : x + 14, an2 = li ? 'end' : 'start';
      g.append(sv('text', { x: tx, y: y - 2, class: 't1', 'text-anchor': an2, style: `fill:${an ? '#f1f4fc' : '#7d89ad'};font-size:10.5px;paint-order:stroke;stroke:#0c1530;stroke-width:3px`, text: n }), sv('text', { x: tx, y: y + 11, class: 't1', 'text-anchor': an2, style: `fill:${an ? AC.sun : '#5d6a94'};font-size:9.5px;paint-order:stroke;stroke:#0c1530;stroke-width:3px`, text: t }));
    });
    g.append(tlab(220, 246, 'Jeder Strich der Skala: zehntausendmal weiter', 't1'));
  }
  fill() { this.all = 1; this.reveal(); }
  destroy() { this.svg.remove(); }
}

/* ---------- Planetenschleife: von oben die Bahnen, oben am Himmel die Spur des Mars vor den Sternen ---------- */
class Schleife {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = 0.15; this.spur = [];
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Erde und Mars auf ihren Bahnen von oben; oben am Himmel die Spur, die der Mars vor den Sternen zieht: eine Schleife, wenn die Erde ihn überholt'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g);
    this.st.append(sv('rect', { x: 14, y: 14, width: 412, height: 70, rx: 6, style: `fill:${gr(svg, 'nacht')};stroke:#2a3766` })); himmel(this.st, 16, 16, 408, 66, 80, 31);
    this.st.append(sv('text', { x: 20, y: 96, class: 't1', style: 'font-size:10.5px', text: 'Himmel: Lage des Mars vor den Sternen' }));
    this.zt = this.t; if (o.hand) { this.t = this.zt = 0; const W0 = []; for (let i = 0; i <= 33; i++) W0.push(i * 0.02); regler(host, 'Zeit', W0, 0, v => fmtNum(Math.round(v * 12)) + '\u00a0Monate', v => { this.zt = v; this.seen.an = 1; if (v > 0.44) this.seen.vor = 1; }); }
    this.tick(0);
  }
  tick(dt) {
    if (this.o.hand) { const a = this.t; this.t += clamp(this.zt - this.t, -dt * 0.5, dt * 0.5); if (a === this.t && this.fertig && !dt === false && this.fa === this.auf) return; this.fertig = 1; this.fa = this.auf; if (this.t < a) this.spur = this.spur.filter(p => p[2] <= this.t); }
    else { this.t += dt / 10; if (this.t > 0.66) { this.t = 0.0; this.spur = []; } }
    const g = this.g, svg = this.svg, cx = 220, cy = 176, rE = 50, rM = 76, TP = 1.88, k = 0.5; g.innerHTML = '';
    const aE = this.t * TAU, aM = this.t * TAU / TP + 0.95, E = [cx + rE * Math.cos(aE), cy - rE * k * Math.sin(aE)], M = [cx + rM * Math.cos(aM), cy - rM * k * Math.sin(aM)];
    g.append(sv('ellipse', { cx, cy, rx: rE, ry: rE * k, style: 'fill:none;stroke:#3a5a9a;stroke-width:1.2' }), sv('ellipse', { cx, cy, rx: rM, ry: rM * k, style: 'fill:none;stroke:#8f4a3a;stroke-width:1.2;stroke-dasharray:3 3' }), sonne(svg, cx, cy, 8));
    const ex = rE * Math.cos(aE), ey = rE * Math.sin(aE), mx = rM * Math.cos(aM), my = rM * Math.sin(aM), dist = Math.hypot(mx - ex, my - ey);
    const lam = Math.atan2(my - ey, mx - ex) / RAD, w = ((lam - 116) % 360 + 540) % 360 - 180;
    const lx = 220 - w * 2.6, beta = 4 * Math.sin(aM - 1.2) * (rM / dist), ly = 49 - beta * 4;
    if (!this.spur.length || this.spur[this.spur.length - 1][2] < this.t) this.spur.push([lx, ly, this.t]);
    g.append(fl(`M${E[0].toFixed(1)} ${E[1].toFixed(1)}L${(E[0] + (M[0] - E[0]) * 2.2).toFixed(1)} ${(E[1] + (M[1] - E[1]) * 2.2).toFixed(1)}`, AC.ink, 1, 'stroke-dasharray:3 3;opacity:.6'));
    g.append(koerper(svg, E[0], E[1], 6, 'erde', Math.atan2(cy - E[1], cx - E[0]) / RAD), koerper(svg, M[0], M[1], 5, 'mars', Math.atan2(cy - M[1], cx - M[0]) / RAD));
    let d = ''; this.spur.forEach(([x, y]) => { if (x < 18 || x > 422) return; d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); });
    if (d) g.append(fl(d, '#ff9a7a', 1.8, 'opacity:.85'));
    if (lx > 18 && lx < 422) g.append(leucht(svg, lx, ly, 3, '#ffb08a'));
    const rueck = this.spur.length > 2 && this.spur[this.spur.length - 1][0] > this.spur[this.spur.length - 2][0];
    g.append(tlab(cx, 252, !this.auf ? '' : rueck ? 'Die Erde überholt den Mars: Er läuft vor den Sternen rückwärts.' : 'Vor den Sternen wandert der Mars nach links (nach Osten).', 't1'));
    g.append(tlab(E[0], E[1] + 18, 'Erde', 't1'), tlab(M[0], M[1] - 10, 'Mars', 't1'));
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ===== Bilder Kapitel 2 (überarbeitet 08.12.2026): Radar zur Venus, Bahnen, Planeten, Komet, Schwerefeld, Satelliten ===== */

/* ---------- Radar zur Venus: Wellenfront hin und zurück, Echo auf dem Oszilloskop ---------- */
class Radar {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.p = -1; this.done = !!o.fix; this.ts = o.fix ? 280 : 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Sonne, Venus und Erde auf einer Linie; eine Radioantenne auf der Erde sendet einen Puls zur Venus; unten zeigt ein Oszilloskop gesendeten Puls und Echo'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 120, 70, 13);
    const S = 34, V = S + 0.72 * 360, E = S + 360, y = 58; this.S = S; this.V = V; this.E = E; this.y = y;
    this.st.append(sv('path', { d: `M${S + 0.72 * 360 * Math.cos(0.18)} ${y - 0.72 * 360 * Math.sin(0.18)}A${0.72 * 360} ${0.72 * 360} 0 0 1 ${S + 0.72 * 360 * Math.cos(0.18)} ${y + 0.72 * 360 * Math.sin(0.18)}`, style: 'fill:none;stroke:#7a6a4a;stroke-width:1;stroke-dasharray:3 4' }));
    this.st.append(sv('path', { d: `M${S + 360 * Math.cos(0.14)} ${y - 360 * Math.sin(0.14)}A360 360 0 0 1 ${S + 360 * Math.cos(0.14)} ${y + 360 * Math.sin(0.14)}`, style: 'fill:none;stroke:#3a5a9a;stroke-width:1;stroke-dasharray:3 4' }));
    this.st.append(sonne(svg, S, y, 20, 2), koerper(svg, V, y, 7, 'venus', 180), koerper(svg, E, y, 9, 'erde', 180), schuessel(svg, E - 4, y - 20, 0.42, -90));
    this.st.append(tlab(S + 34, y - 26, 'Sonne', 't1', 'start'), tlab(V, y - 14, 'Venus', 't1'), tlab(E - 16, y - 22, 'Erde', 't1', 'end'));
    /* Oszilloskop */
    const ox = 20, oy = 150, ow = 290, oh = 84; this.ox = ox; this.oy = oy; this.ow = ow; this.oh = oh;
    this.st.append(sv('rect', { x: ox - 6, y: oy - 18, width: ow + 12, height: oh + 30, rx: 8, style: 'fill:#151d38;stroke:#3b4a7a' }), sv('rect', { x: ox, y: oy, width: ow, height: oh, rx: 3, style: 'fill:#04130c;stroke:#1c4a34' }));
    for (let i = 0; i <= 10; i++) this.st.append(fl(`M${ox + i * ow / 10} ${oy}V${oy + oh}`, '#0f3524', 1));
    for (let i = 0; i <= 4; i++) this.st.append(fl(`M${ox} ${oy + i * oh / 4}H${ox + ow}`, '#0f3524', 1));
    [0, 100, 200, 300].forEach(t => this.st.append(sv('text', { x: ox + t / 300 * ow, y: oy + oh + 10, 'text-anchor': 'middle', style: 'font:600 9px var(--f-body);fill:#7da88e', text: t + ' s' })));
    this.st.append(sv('text', { x: ox, y: oy - 6, style: 'font:600 9px var(--f-body);fill:#9aa7c7;letter-spacing:.04em', text: 'EMPFÄNGER: GESENDETER PULS UND ECHO' }));
    this.lt = lcd(this.st, 324, 150, 100, 'LAUFZEIT', '0 s', 44);
    if (!o.fix) { const row = el('div', { class: 'sc-row' }); host.append(row); benchBtn(row, 'Radarpuls senden', () => { this.p = 0; this.done = false; this.ts = 0; }); }
    this.tick(0);
  }
  tick(dt) {
    const g = this.g, { S, V, E, y, ox, oy, ow, oh } = this; g.innerHTML = '';
    const dim = (x1, x2, yy, t, c) => g.append(fl(`M${x1} ${yy}H${x2}M${x1} ${yy - 4}v8M${x2} ${yy - 4}v8`, c, 1.2), tlab((x1 + x2) / 2, yy - 5, t, 't1'));
    dim(S, V, 92, '0,72 AE', AC.ink); if (this.done) dim(V, E, 92, '0,28 AE', AC.gruen); dim(S, E, 116, '1 AE = ?', AC.sun);
    if (this.p >= 0) {
      this.p += dt / 4.5; const q = Math.min(1, this.p); this.ts = 280 * q;
      const x = q < 0.5 ? E - (E - V) * q * 2 : V + (E - V) * (q - 0.5) * 2, dir = q < 0.5 ? -1 : 1;
      for (let k = 0; k < 4; k++) { const xx = x - dir * k * 6; g.append(sv('path', { d: `M${xx} ${y - 16 + k * 2}q${dir * 7} ${16 - k * 2} 0 ${32 - k * 4}`, style: `fill:none;stroke:${AC.gruen};stroke-width:2;opacity:${(1 - k * 0.22).toFixed(2)}` })); }
      if (q >= 1) { this.p = -1; this.done = true; this.seen.puls = 1; }
    }
    /* Spur des Oszilloskops */
    const X = t => ox + t / 300 * ow, base = oy + oh * 0.72; let d = `M${ox} ${base}`;
    const spike = (t0, A) => { d += `L${X(t0 - 3)} ${base}L${X(t0 - 1)} ${base - A}L${X(t0 + 1)} ${base + A * 0.3}L${X(t0 + 3)} ${base}`; };
    if (this.ts > 0 || this.done) spike(4, 52);
    const tEnd = this.done ? 300 : this.ts;
    if (this.done) spike(280, 30);
    d += `L${X(Math.max(8, tEnd))} ${base}`;
    g.append(fl(d, '#7dffb0', 1.6, 'filter:url(#' + this.svg.id0 + 'g)'));
    if (this.p >= 0) g.append(dot(X(this.ts), base, 2.6, '#c8ffe0'));
    this.lt.textContent = Math.round(this.done ? 280 : this.ts) + ' s';
  }
  fill() { this.all = 1; this.done = true; this.ts = 280; }
  destroy() { this.svg.remove(); }
}

/* ---------- Bahnen: Gravitationskraft als Zentripetalkraft; Messpunkte entlang der Bahn ---------- */
const SYS = {
  erde: { n: 'Erde um die Sonne', z: 'sonne', zr: 17, b: 'erde', br: 7, a: '1,5 · 10<tspan dy="-5" font-size="80%">11</tspan><tspan dy="5"> m</tspan>', T: 'π · 10<tspan dy="-5" font-size="80%">7</tspan><tspan dy="5"> s</tspan>', Tn: '1 Jahr', tt: 7, e: 'Monat', ne: 12 },
  mond: { n: 'Mond um die Erde', z: 'erde', zr: 14, b: 'mond', br: 5, a: '3,8 · 10<tspan dy="-5" font-size="80%">8</tspan><tspan dy="5"> m</tspan>', T: '2,4 · 10<tspan dy="-5" font-size="80%">6</tspan><tspan dy="5"> s</tspan>', Tn: '27,3 Tage', tt: 5, e: 'Tage', ne: 27 },
  io: { n: 'Io um den Jupiter', z: 'jupiter', zr: 20, b: 'mond', br: 4.5, a: '4,2 · 10<tspan dy="-5" font-size="80%">8</tspan><tspan dy="5"> m</tspan>', T: '1,5 · 10<tspan dy="-5" font-size="80%">5</tspan><tspan dy="5"> s</tspan>', Tn: '1,8 Tage', tt: 3, e: 'Stunden', ne: 42 }
};
class Bahnen {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.s = o.s || 'erde'; this.t = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Himmelskörper umkreist einen Zentralkörper; die Gravitationskraft wirkt als Zentripetalkraft; Messpunkte zeigen gleiche Zeitabstände'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 230, 240, 70, 17);
    if (!o.fix) wahl(host, '', ['erde', 'mond', 'io'], this.s, v => ({ erde: 'Erde–Sonne', mond: 'Mond–Erde', io: 'Io–Jupiter' })[v], v => { this.s = v; this.seen[v] = 1; this.t = 0; });
    this.tick(0);
  }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg, Y = SYS[this.s], cx = 122, cy = 128, r = 92, a = this.t * TAU / Y.tt; g.innerHTML = '';
    g.append(ring(cx, cy, r, '#3a4a78', 1.2));
    for (let k = 0; k < Y.ne; k++) { const b = k / Y.ne * TAU; g.append(fl(`M${(cx + (r - 4) * Math.cos(b)).toFixed(1)} ${(cy - (r - 4) * Math.sin(b)).toFixed(1)}L${(cx + (r + 4) * Math.cos(b)).toFixed(1)} ${(cy - (r + 4) * Math.sin(b)).toFixed(1)}`, '#5d6fa6', k % (Y.ne / (Y.ne === 12 ? 3 : Y.ne === 27 ? 27 : 6)) ? 1 : 1.6)); }
    for (let k = 1; k < 30; k++) { const b = a - k * 0.04; g.append(dot(cx + r * Math.cos(b), cy - r * Math.sin(b), 2.6 * (1 - k / 30), '#c8d2ea', `opacity:${(0.5 * (1 - k / 30)).toFixed(2)}`)); }
    g.append(Y.z === 'sonne' ? sonne(svg, cx, cy, Y.zr, 1.9) : koerper(svg, cx, cy, Y.zr, Y.z, 160));
    const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
    pfeil(g, x, y, x - 38 * Math.cos(a), y + 38 * Math.sin(a), AC.rot, 3.4);
    pfeil(g, x, y, x - 44 * Math.sin(a), y - 44 * Math.cos(a), AC.blau, 3);
    g.append(koerper(svg, x, y, Y.br, Y.b, Math.atan2(cy - y, cx - x) / RAD));
    g.append(sv('text', { x: x - 38 * Math.cos(a) * 0.5 + 8, y: y + 38 * Math.sin(a) * 0.5 - 6, class: 't1', style: `fill:${AC.rot};font-style:italic;font-weight:700`, html: 'F<tspan dy="3" font-size="75%">G</tspan>' }));
    g.append(box(246, 18, 180, 222, 'fill:#0f1b40;stroke:#31406f;stroke-width:1.2', 8), tlab(336, 40, Y.n, 't2'));
    g.append(tlab(258, 66, 'Bahnradius r', 't1', 'start'), sv('text', { x: 414, y: 86, class: 't2', 'text-anchor': 'end', html: Y.a }));
    g.append(tlab(258, 112, 'Umlaufzeit T', 't1', 'start'), tlab(414, 130, Y.Tn, 't2', 'end'), sv('text', { x: 414, y: 150, class: 't1', 'text-anchor': 'end', html: '≈ ' + Y.T }));
    const frac = (this.t / Y.tt) % 1; g.append(tlab(258, 176, 'seit dem Start', 't1', 'start'), tlab(414, 176, de(frac * Y.ne, 0) + ' ' + Y.e, 't1', 'end'));
    g.append(fl('M258 200h18', AC.rot, 3), tlab(282, 204, 'Gravitationskraft', 't1', 'start'), fl('M258 222h18', AC.blau, 3), tlab(282, 226, 'Geschwindigkeit', 't1', 'start'));
  }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}

/* ---------- Die Planeten: Größen im Vergleich oder Abstände von der Sonne ---------- */
const PLN = [['Merkur', 0.38, 0.39, 'merkur'], ['Venus', 0.95, 0.72, 'venus'], ['Erde', 1, 1, 'erde'], ['Mars', 0.53, 1.52, 'mars'], ['Jupiter', 11.2, 5.2, 'jupiter'], ['Saturn', 9.45, 9.5, 'saturn'], ['Uranus', 4.0, 19.2, 'uranus'], ['Neptun', 3.9, 30.1, 'neptun']];
class Planeten {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.m = o.m || 'gr'; this.rv = !o.verdeckt; this.t = 0; this.last = '';
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Die acht Planeten: Größen im Vergleich mit der Sonne oder Abstände von der Sonne'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 240, 80, 19);
    if (!o.fix) wahl(host, '', ['gr', 'ab'], this.m, v => v === 'gr' ? 'Größen' : 'Abstände', v => { this.m = v; this.seen[v] = 1; });
    this.tick(0);
  }
  reveal() { this.rv = this.auf = true; this.last = ''; }
  tick(dt) {
    this.t += dt; const g = this.g, svg = this.svg;
    if (this.m === 'gr') {
      if (this.last === 'gr' + this.rv) return; this.last = 'gr' + this.rv; g.innerHTML = '';
      g.append(sv('circle', { cx: -345, cy: 122, r: 379, style: `fill:${gr(svg, 'sunrim')}` }), sv('circle', { cx: -345, cy: 122, r: 371, style: `fill:${gr(svg, 'sun')}` }));
      const k = 3.4, xl = []; let x = 34;
      PLN.forEach(([n, r, a, art], i) => {
        const rr = Math.max(1.6, r * k); x += rr + (n === 'Saturn' ? 22 : 6); xl.push([x - rr, x + rr]);
        g.append(koerper(svg, x, 122, rr, art, 180));
        if (r < 2) g.append(fl(`M${x.toFixed(1)} 114V100`, '#7d89ad', 1), sv('text', { x: (x + 2).toFixed(1), y: 96, class: 't1', transform: `rotate(-55 ${(x + 2).toFixed(1)} 96)`, text: n }));
        else g.append(tlab(x, i % 2 ? 176 : 194, n, 't1'));
        x += rr + (n === 'Saturn' ? 18 : 4);
      });
      const a1 = xl[0][0] - 4, b1 = xl[3][1] + 4, a2 = xl[4][0], b2 = xl[7][1];
      if (this.auf) g.append(fl(`M${a1} 206V212H${b1}V206`, AC.ink, 1.2), tlab((a1 + b1) / 2, 228, 'Gesteinsplaneten', 't1'), fl(`M${a2} 206V212H${b2}V206`, AC.ink, 1.2), tlab((a2 + b2) / 2, 228, 'Gasplaneten', 't1'));
      g.append(tlab(250, 30, 'Links die Sonne · Durchmesser maßstäblich', 't1'));
    } else {
      this.last = ''; g.innerHTML = '';
      const S = [24, 150], X = a => a / 31 * 390;
      g.append(sonne(svg, S[0], S[1], 8, 2));
      PLN.forEach(([n, r, a, art], i) => {
        const R = X(a); if (i > 3) g.append(sv('path', { d: `M${(S[0] + R * Math.cos(0.32)).toFixed(1)} ${(S[1] - R * Math.sin(0.32)).toFixed(1)}A${R} ${R} 0 0 1 ${(S[0] + R * Math.cos(0.32)).toFixed(1)} ${(S[1] + R * Math.sin(0.32)).toFixed(1)}`, style: 'fill:none;stroke:#3a4a78;stroke-width:1' }));
        const ang = Math.sin(this.t * 0.6 / Math.pow(a, 1.5) + i) * 0.25, x = S[0] + R * Math.cos(ang), y = S[1] - R * Math.sin(ang);
        if (i > 3) { g.append(koerper(svg, x, y, [7, 6, 4.5, 4.5][i - 4], art, Math.atan2(S[1] - y, S[0] - x) / RAD)); if (this.rv) g.append(tlab(x, y - 14, n, 't1')); }
      });
      [0, 5, 10, 15, 20, 25, 30].forEach(a => g.append(fl(`M${S[0] + X(a)} 236v6`, AC.ink, 1.2), tlab(S[0] + X(a), 254, String(a), 't1')));
      g.append(fl(`M${S[0]} 239H${S[0] + X(31)}`, AC.ink, 1.2), tlab(420, 228, 'Abstand in AE', 't1', 'end'));
      const x0 = 22, x1 = 236, Xi = a => x0 + 14 + a / 1.6 * (x1 - x0 - 28);
      g.append(box(x0, 18, x1 - x0, 66, 'fill:#0f1b40;stroke:#31406f;stroke-width:1.2', 8), fl(`M${Xi(0)} 56H${Xi(1.6)}`, '#5d6fa6', 1), tlab(x1 - 8, 78, 'innerer Teil, vergrößert', 't1', 'end'), sonne(svg, Xi(0), 56, 6, 1.6));
      PLN.slice(0, 4).forEach(([n, r, a, art]) => { g.append(koerper(svg, Xi(a), 56, 4.5, art, 180)); if (this.rv) g.append(tlab(Xi(a), 42, n, 't1')); });
      if (!this.rv) g.append(tlab(330, 40, 'Namen nach der Antwort', 't1'));
    }
  }
  fill() { this.all = 1; this.reveal(); }
  destroy() { this.svg.remove(); }
}

/* ---------- Komet auf einer langgestreckten Ellipse; Schweif von der Sonne weg ---------- */
class Komet {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.M = 0;
    const W = 440, H = 260, svg = this.svg = stage(host, W, H, 'Ein Komet auf einer langgestreckten Ellipse um die Sonne; nahe der Sonne bildet sich ein Schweif, der von der Sonne weg zeigt; dazu die Bahnen der Planeten'); panel(svg, W, H);
    this.st = sv('g'); this.g = sv('g'); svg.append(this.st, this.g); himmel(this.st, 10, 10, 420, 240, 90, 23);
    this.k = 12.4; const a = 16 * this.k, e = 15 / 16, b = a * Math.sqrt(1 - e * e); this.a = a; this.e = e; this.b = b; this.S = [36, 116];
    this.st.append(sv('ellipse', { cx: this.S[0] + a * e, cy: this.S[1], rx: a, ry: b, style: 'fill:none;stroke:#8fa2d8;stroke-width:1.2;stroke-dasharray:4 4' }));
    [[1, '#3a8fe0'], [5.2, '#c9a27a'], [9.5, '#d8c08a'], [19.2, '#8fdde6'], [30.1, '#4f6ff0']].forEach(([r, c]) => this.st.append(sv('path', { d: `M${this.S[0] + r * this.k * Math.cos(0.5)} ${this.S[1] - r * this.k * Math.sin(0.5)}A${r * this.k} ${r * this.k} 0 0 1 ${this.S[0] + r * this.k * Math.cos(0.5)} ${this.S[1] + r * this.k * Math.sin(0.5)}`, style: `fill:none;stroke:${c};stroke-width:1;opacity:.55` })));
    [['Jupiter', 5.2], ['Saturn', 9.5], ['Uranus', 19.2], ['Neptun', 30.1]].forEach(([n, r]) => this.st.append(sv('text', { x: this.S[0] + r * this.k * Math.cos(0.5) + 2, y: this.S[1] - r * this.k * Math.sin(0.5) - 4, class: 't1', style: 'font-size:9.5px;fill:#8a97bd', text: n })));
    this.st.append(sonne(svg, this.S[0], this.S[1], 7, 2.2), fl(`M${this.S[0]} 236H${this.S[0] + 10 * this.k}M${this.S[0]} 232v8M${this.S[0] + 10 * this.k} 232v8`, AC.ink, 1.2), tlab(this.S[0] + 5 * this.k, 228, '10 AE', 't1'));
    this.ld = lcd(this.st, 300, 18, 126, 'ABSTAND ZUR SONNE', '');
    if (o.hand) { const W0 = []; for (let i = 0; i <= 40; i++) W0.push(i / 40); regler(host, 'Umlauf', W0, 0, v => Math.round(v * 100) + '\u00a0%', v => { this.zt = v * TAU; this.seen.an = 1; if (v >= 0.5) this.seen.halb = 1; }); this.zt = 0; }
    this.tick(0);
  }
  tick(dt) {
    if (this.o.hand) this.M += clamp(this.zt - this.M, -dt * 3, dt * 3); else this.M += dt * 0.42; const g = this.g, svg = this.svg, { a, b, e, S } = this; g.innerHTML = '';
    let E = this.M; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - this.M) / (1 - e * Math.cos(E));
    const px = S[0] + a * e - a * Math.cos(E), py = S[1] + b * Math.sin(E); /* E = 0: sonnennächster Punkt */
    const rx = px - S[0], ry = py - S[1], r = Math.hypot(rx, ry), rAE = r / this.k, L = Math.min(70, 60 / Math.max(rAE, 0.8));
    if (rAE < 6) { const ux = rx / r, uy = ry / r; g.append(sv('path', { d: `M${px.toFixed(1)} ${py.toFixed(1)}L${(px + ux * L - uy * L * 0.18).toFixed(1)} ${(py + uy * L + ux * L * 0.18).toFixed(1)}L${(px + ux * L + uy * L * 0.18).toFixed(1)} ${(py + uy * L - ux * L * 0.18).toFixed(1)}Z`, style: 'fill:#bfe2ff;opacity:.35' }), fl(`M${px.toFixed(1)} ${py.toFixed(1)}L${(px + ux * L * 1.2).toFixed(1)} ${(py + uy * L * 1.2).toFixed(1)}`, '#e6f3ff', 1.4, 'opacity:.6')); }
    g.append(leucht(svg, px, py, 2.4, '#e6f3ff'));
    this.ld.textContent = (this.o.hand && rAE > 30.4 && !this.auf ? '?' : de(rAE, 1)) + ' AE';
    g.append(tlab(220, 252, rAE < 6 ? 'Nahe der Sonne: Eis verdampft, der Schweif entsteht.' : 'Weit draußen: ein dunkler Brocken aus Eis und Staub', 't1'));
  }
  reveal() { this.auf = 1; this.last = null; }
  fill() { this.all = 1; }
  destroy() { this.svg.remove(); }
}