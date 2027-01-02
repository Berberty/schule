'use strict';/*teil*/
/* ===================== Die Stationen: Chemie 8 (NTG) ===================== */
const MI = v => String(v).replace('-', '−');

/* ---------- Formelsprache ---------- */
/* CF: Formel als HTML. Ziffern nach Buchstaben werden tiefgestellt, ^3+ wird zur Ladung. */
const CF = s => `<span class="cf">${String(s).replace(/\^([0-9]*[+−-])/g, (m, c) => `<sup>${c.replace('-', '−')}</sup>`).replace(/([A-Za-z\)])(\d+)/g, '$1<sub>$2</sub>')}</span>`;
/* ftx: Formel als SVG-Text mit tiefgestellten Ziffern und hochgestellten Ladungen */
function ftx(s, x, y, str, cls, anchor) {
  const t = sv('text', { class: 't ' + (cls || ''), x, y, 'text-anchor': anchor || 'middle' }), seg = [];
  const src = String(str);
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '_' && src[i + 1] === '{') { const j = src.indexOf('}', i); seg.push(['b', src.slice(i + 2, j)]); i = j; continue; }
    if (ch === '^') { let j = i + 1, c = ''; while (j < src.length && /[0-9]/.test(src[j])) c += src[j++]; if (j < src.length && /[+−-]/.test(src[j])) c += src[j++].replace('-', '−'); seg.push(['p', c]); i = j - 1; continue; }
    if (/[0-9]/.test(ch) && i > 0 && /[A-Za-z\)]/.test(src[i - 1])) { let j = i, d = ''; while (j < src.length && /[0-9]/.test(src[j])) d += src[j++]; seg.push(['b', d]); i = j - 1; continue; }
    if (seg.length && seg[seg.length - 1][0] === 'n') seg[seg.length - 1][1] += ch; else seg.push(['n', ch]);
  }
  let off = 0;
  seg.forEach(([k, v]) => {
    const want = k === 'b' ? 0.32 : k === 'p' ? -0.45 : 0, a = { dy: (want - off).toFixed(2) + 'em' };
    if (k !== 'n') a.style = 'font-size:70%';
    t.append(sv('tspan', a, v)); off = want;
  });
  s.append(t); return t;
}

/* ---------- Atome und Moleküle ---------- */
const ELC = { H: '#eef2fb', O: '#ff7a7a', C: '#5b6788', N: '#7fb0ff', Cl: '#4fd494', Na: '#c39bff', S: '#ffd23f', Cu: '#dc8f50', Fe: '#9aa6c4', Mg: '#e6ebf5', Al: '#b8c4da', Au: '#ffc52e', He: '#ffb3d9', Ca: '#f0e6c8', K: '#d9b8ff' };
const ELR = { H: 0.72 };
function atom(s, x, y, r, e, o = {}) {
  const g = sv('g', {});
  g.append(sv('circle', { cx: x, cy: y, r, fill: ELC[e] || '#d4dcf0', stroke: e === 'C' ? '#aab4d0' : '#0d1630', 'stroke-width': 1.5 }));
  if (o.lab !== false && r >= 8.5) g.append(sv('text', { x, y: y + r * 0.36, 'text-anchor': 'middle', fill: e === 'C' ? '#ffffff' : '#0d1630', style: `font:700 ${Math.round(r * (e.length > 1 ? 0.85 : 1))}px var(--f-display);pointer-events:none`, text: e }));
  s.append(g); return g;
}
const MOL = {
  H2: [['H', -0.5, 0], ['H', 0.5, 0]],
  O2: [['O', -0.8, 0], ['O', 0.8, 0]],
  N2: [['N', -0.8, 0], ['N', 0.8, 0]],
  Cl2: [['Cl', -0.8, 0], ['Cl', 0.8, 0]],
  H2O: [['H', -0.88, 0.62], ['H', 0.88, 0.62], ['O', 0, 0]],
  CO2: [['O', -1.55, 0], ['O', 1.55, 0], ['C', 0, 0]],
  CH4: [['H', -0.82, -0.82], ['H', 0.82, -0.82], ['H', -0.82, 0.82], ['H', 0.82, 0.82], ['C', 0, 0]],
  NH3: [['H', -0.9, 0.55], ['H', 0.9, 0.55], ['H', 0, -1.0], ['N', 0, 0.1]],
  HCl: [['H', -0.85, 0], ['Cl', 0.45, 0]],
  He: [['He', 0, 0]]
};
function mol(s, x, y, k, u, o = {}) { const g = sv('g', {}); MOL[k].forEach(([e, dx, dy]) => atom(g, x + dx * u, y + dy * u, u * (ELR[e] || 1), e, o)); s.append(g); return g; }
/* Alkan als flache Kugelkette mit n C-Atomen */
function alkane(s, x, y, n, u) {
  const g = sv('g', {}), d = u * 1.9, x0 = x - (n - 1) * d / 2, h = u * 0.72;
  for (let i = 0; i < n; i++) { const cx = x0 + i * d; atom(g, cx, y - u * 1.25, h, 'H', { lab: false }); atom(g, cx, y + u * 1.25, h, 'H', { lab: false }); }
  atom(g, x0 - u * 1.25, y, h, 'H', { lab: false }); atom(g, x0 + (n - 1) * d + u * 1.25, y, h, 'H', { lab: false });
  for (let i = 0; i < n; i++) atom(g, x0 + i * d, y, u, 'C', { lab: false });
  s.append(g); return g;
}
function arrowR(s, x1, x2, y, cls = '#d4dcf0') { s.append(sv('path', { d: `M${x1} ${y}H${x2 - 8}`, stroke: cls, 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }), sv('path', { d: `M${x2} ${y}l-11 -6v12z`, fill: cls })); }
function arrowL(s, x1, y1, x2, y2, col = '#d4dcf0', w = 2.2) {
  const a = Math.atan2(y2 - y1, x2 - x1), ex = x2 - 9 * Math.cos(a), ey = y2 - 9 * Math.sin(a);
  s.append(sv('line', { x1, y1, x2: ex, y2: ey, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }));
  s.append(sv('path', { d: `M${x2} ${y2}L${ex - 5 * Math.sin(a)} ${ey + 5 * Math.cos(a)}L${ex + 5 * Math.sin(a)} ${ey - 5 * Math.cos(a)}Z`, fill: col }));
}
const RND = (seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; });

/* ---------- Laborgeräte ---------- */
/* Reagenzglas (Gerät nach Fachabbildung: fingerförmig, runder Boden, Bördelrand; etwa 16 mm × 160 mm) */
function tube(s, x, y, h, fill, o = {}) {
  const w = o.w || 26, g = sv('g', {}), lv = o.level == null ? 0.55 : o.level, r = w / 2;
  const liq = sv('path', { d: `M${x - r + 2} ${y + h * (1 - lv)}V${y + h - r}a${r - 2} ${r - 2} 0 0 0 ${w - 4} 0V${y + h * (1 - lv)}Z`, fill: fill || 'none', opacity: o.op || 0.85 });
  g.append(sv('path', { d: `M${x - r} ${y}V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${y}Z`, fill: 'rgba(200,225,255,.07)' }), liq,
    sv('path', { d: `M${x - r + 4} ${y + 8}V${y + h - r}`, stroke: '#ffffff', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0.2, fill: 'none' }),
    sv('path', { d: `M${x - r - 3} ${y - 1.5}q3 0 3 3V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${y + 1.5}q0 -3 3 -3`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  s.append(g); return { g, liq };
}
/* Becherglas (niedrige Form nach Fachabbildung: zylindrisch, flacher Boden, Bördelrand mit Ausguss, grobe Skala) */
function beaker(s, x, y, w, h, fill, lv = 0.6) {
  const liq = sv('rect', { x: x + 2, y: y + h * (1 - lv), width: w - 4, height: Math.max(0, h * lv - 2), rx: 4, fill, opacity: 0.8 });
  const sk = sv('g', { stroke: '#e8eefc', 'stroke-width': 1.3, opacity: 0.5 });
  for (let k = 1; k <= 3; k++) { const yy = y + h - (h - 8) * k / 4; sk.append(sv('line', { x1: x + w * 0.64, y1: yy, x2: x + w * 0.64 + (k % 2 ? 7 : 11), y2: yy })); }
  s.append(sv('path', { d: `M${x} ${y + 2}V${y + h - 6}a6 6 0 0 0 6 6H${x + w - 6}a6 6 0 0 0 6 -6V${y + 2}Z`, fill: 'rgba(200,225,255,.07)' }), liq, sk,
    sv('path', { d: `M${x + 5} ${y + 9}V${y + h - 10}`, stroke: '#ffffff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.17, fill: 'none' }),
    sv('path', { d: `M${x - 9} ${y - 4}q6 0 9 6V${y + h - 6}a6 6 0 0 0 6 6H${x + w - 6}a6 6 0 0 0 6 -6V${y + 2}q0 -3 4 -3`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  return liq;
}
/* Gasbrenner (nach Fachabbildung: Metallfuß, Gaszufuhr mit Schlauchanschluss, Gasregulierungsschraube, Brennerrohr mit Luftregulierung) */
function burner(s, x, y) {
  const g = sv('g', {});
  g.append(sv('path', { d: `M${x - 44} ${y - 11}q-9 0 -11 10`, fill: 'none', stroke: '#b8572e', 'stroke-width': 6, 'stroke-linecap': 'round' }),
    sv('rect', { x: x - 44, y: y - 14, width: 34, height: 6, rx: 2, fill: '#8f9cc0' }),
    ...[0, 1, 2].map(i => sv('rect', { x: x - 42 + i * 5, y: y - 15, width: 2.5, height: 8, rx: 1, fill: '#6b7798' })),
    sv('path', { d: `M${x - 28} ${y + 2}L${x - 20} ${y - 9}Q${x} ${y - 13} ${x + 20} ${y - 9}L${x + 28} ${y + 2}Z`, fill: '#4a5578' }),
    sv('path', { d: `M${x - 21} ${y - 8}Q${x} ${y - 12} ${x + 21} ${y - 8}`, fill: 'none', stroke: '#8592b3', 'stroke-width': 1.6 }),
    sv('rect', { x: x + 14, y: y - 6, width: 12, height: 7, rx: 2, fill: '#2f3a5c' }),
    ...[0, 1, 2, 3].map(i => sv('line', { x1: x + 16 + i * 2.6, y1: y - 5, x2: x + 16 + i * 2.6, y2: y, stroke: '#6b7798', 'stroke-width': 1 })),
    sv('rect', { x: x - 8, y: y - 46, width: 16, height: 38, fill: '#9aa6c4' }),
    sv('rect', { x: x - 5.5, y: y - 46, width: 3, height: 38, fill: '#dfe6f5', opacity: 0.75 }),
    sv('rect', { x: x + 3.5, y: y - 46, width: 4.5, height: 38, fill: '#6b7798', opacity: 0.8 }),
    sv('rect', { x: x - 10, y: y - 26, width: 20, height: 11, rx: 2, fill: '#7a86a8' }),
    sv('rect', { x: x - 4, y: y - 23.5, width: 8, height: 6, rx: 1.5, fill: '#141c38' }),
    sv('rect', { x: x - 9.5, y: y - 48, width: 19, height: 3.5, rx: 1, fill: '#c8d0e4' }));
  s.append(g); return g;
}
function flamePath(x, y, w, h) { return `M${x} ${y - h}C${x + w * 0.55} ${y - h * 0.55} ${x + w * 0.62} ${y - h * 0.15} ${x + w * 0.4} ${y}H${x - w * 0.4}C${x - w * 0.62} ${y - h * 0.15} ${x - w * 0.55} ${y - h * 0.55} ${x} ${y - h}Z`; }

/* ---------- Gefahrstoff-Piktogramme (vereinfacht) als HTML-Markup ---------- */
const GHS = {
  flamme: '<path d="M30 15c5 6 9 10 8 17-1 6-4 9-8 9s-8-3-8-8c0-4 3-6 4-10 2 3 2 5 1 8 3-2 5-8 3-16z" fill="#000"/><rect x="20" y="42" width="20" height="2.6" fill="#000"/>',
  gift: '<circle cx="30" cy="25" r="8.5" fill="#000"/><rect x="25.5" y="29" width="9" height="6" rx="1.5" fill="#000"/><circle cx="26.8" cy="24.5" r="2.4" fill="#fff"/><circle cx="33.2" cy="24.5" r="2.4" fill="#fff"/><path d="M20 37l20 7M40 37l-20 7" stroke="#000" stroke-width="3" stroke-linecap="round"/>',
  aetzend: '<path d="M20 14l7 3-2 5-7-3z M33 17l7-3 2 5-7 3z" fill="#000"/><path d="M24 25q-2 3 0 4q2-1 0-4z M36 25q-2 3 0 4q2-1 0-4z" fill="#000"/><path d="M15 36h12v3l-2 2-2-2-2 2-2-2-2 2-2-2z" fill="#000"/><path d="M33 34h9l2 2v6h-11z" fill="#000"/><path d="M36 34l-2-4M39 34l-1-5M42 34l1-4" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>',
  umwelt: '<path d="M22 42V22M22 28l-5-5M22 26l5-6M22 32l4-3" stroke="#000" stroke-width="2.4" stroke-linecap="round" fill="none"/><ellipse cx="35" cy="37" rx="6" ry="3.2" fill="#000"/><path d="M40 37l5-3v6z" fill="#000"/><path d="M14 43h32" stroke="#000" stroke-width="2"/>',
  ausruf: '<rect x="27.5" y="16" width="5" height="17" rx="2" fill="#000"/><circle cx="30" cy="39" r="3" fill="#000"/>'
};
const GHS_BILD = { flamme: 'Flamme', gift: 'Totenkopf', aetzend: 'Flüssigkeit tropft auf Hand und Metall', umwelt: 'Baum und Fisch', ausruf: 'Ausrufezeichen' };
const ghs = (k, sz = 54) => `<svg class="ghs" viewBox="0 0 60 60" width="${sz}" height="${sz}" role="img" aria-label="Gefahrensymbol: ${GHS_BILD[k]}"><rect x="13" y="13" width="34" height="34" transform="rotate(45 30 30)" fill="#fff" stroke="#e3001b" stroke-width="4.5"/>${GHS[k]}</svg>`;
function ghsIn(s, k, x, y, sz) { const g = sv('g', { transform: `translate(${x - sz / 2} ${y - sz / 2}) scale(${sz / 60})` }); g.innerHTML = `<rect x="13" y="13" width="34" height="34" transform="rotate(45 30 30)" fill="#fff" stroke="#e3001b" stroke-width="4.5"/>${GHS[k]}`; s.append(g); return g; }