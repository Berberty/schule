'use strict';/*teil*/
const mk = (svg, c) => { const id = ART.id(svg, 'pf' + c.slice(1)); if (!svg.querySelector('#' + id)) ART.defs(svg, sv('marker', { id, viewBox: '0 0 10 10', refX: 6, refY: 5, markerWidth: 3.4, markerHeight: 3.4, orient: 'auto' }, sv('path', { d: 'M0 0L10 5L0 10Z', fill: c }))); return `url(#${id})`; };
/* Pfeil, gerade oder gebogen (k = Wölbung), optional laufende Striche (t in Sekunden) */
function pfeil(svg, P, x1, y1, x2, y2, c, w = 2, o = {}) {
  if (o.r) { const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L * o.r, uy = (y2 - y1) / L * o.r; x1 += ux; y1 += uy; x2 -= ux; y2 -= uy; }
  const k = o.k || 0, mx = (x1 + x2) / 2 - (y2 - y1) * k, my = (y1 + y2) / 2 + (x2 - x1) * k;
  const p = sv('path', { d: `M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'marker-end': o.kopf === false ? null : mk(svg, c) });
  if (o.t != null) { p.setAttribute('stroke-dasharray', o.dash || '6 5'); p.setAttribute('stroke-dashoffset', (-o.t * (o.v || 18)).toFixed(1)); }
  if (o.op) p.setAttribute('stroke-opacity', o.op); P.append(p); return p;
}
/* Kasten mit Text: erste Zeile fett */
function kasten(P, x, y, w, lines, o = {}) {
  const h = o.h || 8 + lines.length * (o.dy || 11.5); verdeckt(P, x, y, w, h);
  P.append(sv('rect', { x, y, width: w, height: h, rx: o.r || 5, fill: o.f || '#fbf8f0', 'fill-opacity': o.op || .94, stroke: o.st || 'none', 'stroke-width': o.sw || 1 }));
  lines.forEach((t, i) => P.append(tx(x + (o.a === 'middle' ? w / 2 : 6), y + 12 + i * (o.dy || 11.5), t, { s: i ? (o.s2 || 7.6) : (o.s1 || 8.6), w: i ? 600 : 700, c: o.c || '#14203f', f: i ? 'body' : 'display', a: o.a || 'start' })));
  return h;
}
const legende = (P, x, y, items, titel, o = {}) => { const w = o.w || 110; verdeckt(P, x, y, w, 14 + items.length * 10.5); P.append(sv('rect', { x, y, width: w, height: 14 + items.length * 10.5, rx: 5, fill: '#fbf8f0', 'fill-opacity': .94 }), tx(x + 5, y + 9.6, titel, { s: 7.6, w: 700 }));
  items.forEach(([c, t, art], i) => { const yy = y + 13.2 + i * 10.5; P.append(art === 'l' ? sv('path', { d: `M${x + 5} ${yy + 4}h12`, stroke: c, 'stroke-width': 2.2, 'stroke-dasharray': o.dash && o.dash[i] ? o.dash[i] : null }) : art === 'p' ? sv('circle', { cx: x + 10, cy: yy + 4, r: 3, fill: c, stroke: '#14203f', 'stroke-width': .6 }) : sv('rect', { x: x + 5, y: yy, width: 12, height: 8, fill: c, stroke: '#9aa4b4', 'stroke-width': .3 }), tx(x + 21, yy + 7.5, t, { s: 7.4 })); }); };
/* Beschriftungen ohne Überlappung: Punkte zuerst, Landschaftsnamen weichen aus oder entfallen */
const BOX = (x, y, t, s, a) => { const w = t.length * s * .53 + 2; return [a === 'end' ? x - w : a === 'middle' ? x - w / 2 : x - 1, y - s * .82, w, s * 1.08]; };
const trifft = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const drin = b => b[0] > 7 && b[0] + b[2] < 413 && b[1] > 7 && b[1] + b[3] < 243;
function ortsnamen(P, L, belegt = [], o = {}) {
  L.forEach(q => belegt.push([q.x - (q.r || 2.5), q.y - (q.r || 2.5), 2 * (q.r || 2.5), 2 * (q.r || 2.5)]));
  L.forEach(q => { if (!q.t) return; const s = o.s || 8.2, d = (q.r || 2.5) + 2.5, li = q.seite === -1, K = [[d, -3, 'start'], [-d, -3, 'end'], [d, 7, 'start'], [-d, 7, 'end'], [0, -d - 1.5, 'middle'], [0, d + 7, 'middle'], [d, -11, 'start'], [-d, -11, 'end'], [d, 15, 'start'], [-d, 15, 'end']]; if (li) [K[0], K[1]] = [K[1], K[0]];
    const k = K.find(([dx, dy, a]) => { const b = BOX(q.x + dx, q.y + dy, q.t, s, a); return drin(b) && !belegt.some(c => trifft(b, c)); }) || K[0];
    belegt.push(BOX(q.x + k[0], q.y + k[1], q.t, s, k[2])); P.append(tx(q.x + k[0], q.y + k[1], q.t, { s, w: 700, a: k[2], x: halo() })); });
  return belegt;
}
/* Kreislauf aus Kästen; Pfeile laufen von Rand zu Rand */
const zykM = (i, n, rx, ry, cy) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [210 + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
function zyklusZ(A, svg, t, n, rx, ry, cy, w, h) {
  for (let i = 0; i < n; i++) { const p = zykM(i, n, rx, ry, cy), q = zykM((i + 1) % n, n, rx, ry, cy), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), f = Math.min(w / 2 / Math.abs(dx || 1e-6), h / 2 / Math.abs(dy || 1e-6)), g1 = 4 / L, g2 = 6 / L;
    pfeil(svg, A, p[0] + dx * (f + g1), p[1] + dy * (f + g1), q[0] - dx * (f + g2), q[1] - dy * (f + g2), '#ffc52e', 2.4, { t, dash: '4 3' }); }
}
const verdeckt = (P, x, y, w, h) => [...P.querySelectorAll('text.kl')].forEach(e => trifft(e.__b, [x, y, w, h]) && e.remove());
const bruchZ = (P, x, y, vor, z, n, s = 11) => { const w = Math.max(z.length, n.length) * s * .52 + 8; P.append(tx(x, y + s * .35, vor, { s, w: 700, a: 'end' }), tx(x + 6 + w / 2, y - 4, z, { s, w: 700, a: 'middle' }), sv('path', { d: `M${x + 6} ${y}h${w}`, stroke: '#14203f', 'stroke-width': 1.3 }), tx(x + 6 + w / 2, y + s + 1, n, { s, w: 700, a: 'middle' })); };
const meerLab = (P, x, y, t, s = 7.6) => P.append(tx(x, y, t, { s, w: 700, a: 'middle', c: '#1f4f8a', x: 'font-style:italic;' + halo('#dbe9f4') }));

/* ---------- Regionale Karte: Relief, Staaten, Flüsse, Seen, Punkte, Flächen und Linien ---------- */
const HS6 = ['#cfe0a0', '#e6dfac', '#d9c28c', '#bf9a68', '#9a7450', '#76563e'];
const ZON = { R: ['#1f7a3a', 'Tropischer Regenwald'], S: ['#a9cf6a', 'Savanne'], W: ['#f3dca8', 'Wüste'], D: ['#e3c07a', 'Steppe, Dornsavanne'], M: ['#c9a0d0', 'Winterregen (Cs)'], C: ['#8fd0a0', 'feucht-gemäßigt (Cf, Cw)'], K: ['#7fb0d8', 'kontinental, boreal (D)'], E: ['#eef1f5', 'Tundra, Eis (E)'] };
function karteZ(P, svg, M, o = {}) {
  const id = o.id || 'k';
  P.append(sv('rect', { x: 0, y: 0, width: 420, height: 250, fill: o.meer || '#c6dcee' }));
  const LC = sv('g', { 'clip-path': kclip(svg, id + 'land', M.land) });
  P.append(sv('path', { d: M.land, fill: o.landf || HS6[0] }), LC);
  if (M.hoehe && o.relief !== false) M.hoehe.forEach((d, i) => d && LC.append(sv('path', { d, fill: (o.hs || HS6)[i], 'fill-rule': 'evenodd' })));
  if (o.zonen && M.zonen) Object.entries(M.zonen).forEach(([k, d]) => d && LC.append(sv('path', { d, fill: ZON[k][0], 'fill-opacity': .82 })));
  if (M.fo && o.fokus !== false) P.append(sv('path', { d: M.land + M.fo, fill: '#eeeae0', 'fill-opacity': o.blass ?? .62, 'fill-rule': 'evenodd' }));
  if ((M.adm || M.admf) && o.adm) P.append(sv('path', { d: M.adm || Object.values(M.admf).join(''), fill: o.admf || 'none', stroke: '#8a94a8', 'stroke-width': .45 }));
  (o.flaechen || []).forEach(([k, c, op = .5]) => M.po && M.po[k] && P.append(sv('path', { d: M.po[k], 'clip-path': M.fo ? kclip(svg, id + 'fo', M.fo) : null, fill: c, 'fill-opacity': op, stroke: c, 'stroke-width': .8 })));
  P.append(sv('path', { d: M.gr, fill: 'none', stroke: '#ffffff', 'stroke-width': .55 }), sv('path', { d: M.land, fill: 'none', stroke: '#6a7a8c', 'stroke-width': .4 }));
  if (M.fo && o.fokus !== false) P.append(sv('path', { d: M.fo, fill: 'none', stroke: '#c0392b', 'stroke-width': .9, 'stroke-opacity': .8 }));
  if (M.seen) P.append(sv('path', { d: M.seen, fill: '#9cc4e4', stroke: '#3f7fc0', 'stroke-width': .3 }));
  if (M.fl && o.fluesse !== false) Object.values(M.fl).forEach(d => d && P.append(sv('path', { d, fill: 'none', stroke: '#3f7fc0', 'stroke-width': 1, 'stroke-linejoin': 'round' })));
  if (M.pl && o.platten) P.append(sv('path', { d: M.pl, fill: 'none', stroke: '#d0302a', 'stroke-width': 1.6, 'stroke-dasharray': '4 2' }));
  (o.linien || []).forEach(([k, c, w = 1.8, da]) => M.li && M.li[k] && P.append(sv('path', { d: M.li[k], fill: 'none', stroke: c, 'stroke-width': w, 'stroke-dasharray': da || null, 'stroke-linecap': 'round' })));
  const L = (o.punkte || []).filter(k => M.pt && M.pt[k]).map(k => { const p = M.pt[k], hi = (o.hi || []).includes(k); P.append(sv('circle', { cx: p[0], cy: p[1], r: hi ? 3.2 : 2.2, fill: hi ? '#ffc52e' : '#ffffff', stroke: '#14203f', 'stroke-width': 1 })); return { x: p[0], y: p[1], r: hi ? 3.6 : 2.6, t: k, seite: (o.links || []).includes(k) || (!(o.rechts || []).includes(k) && p[0] > 330) ? -1 : 1 }; });
  const bel = ortsnamen(P, L, (o.sperr || []).slice());
  (o.labs || []).forEach(k => { const p = M.lab && M.lab[k]; if (!p) return; const meer = /meer|ozean|Pazifik|Atlantik|Adria|Golf|See$|Nordsee|Ostsee/i.test(k) && !/Platte/.test(k), s = 7.8, b0 = BOX(0, 0, k, s, 'middle');
    for (const [dx, dy] of [[0, 0], [0, 9], [0, -9], [14, 0], [-14, 0], [0, 17], [0, -17], [22, 9], [-22, 9], [22, -9], [-22, -9], [30, 0], [-30, 0]]) { const x = Math.min(410 + b0[0], Math.max(10 - b0[0], p[0] + dx)), y = p[1] + dy, b = BOX(x, y, k, s, 'middle'); if (!drin(b) || bel.some(c => trifft(b, c))) continue; bel.push(b);
      if (meer) meerLab(P, x, y, k, s); else P.append(tx(x, y, k, { s, w: 700, a: 'middle', c: '#4a3a28', x: 'letter-spacing:.02em;' + halo('#f4efe0') })); const e = P.lastChild; e.setAttribute('class', 'kl'); e.__b = b; break; } });
}
/* ---------- Weltkarte (Equal Earth) ---------- */
function weltZ(P, svg, W, o = {}) {
  P.append(sv('rect', { x: 0, y: 0, width: 420, height: 250, fill: '#0f1c3f' }), sv('path', { d: W.rand, fill: o.meer || '#c6dcee', stroke: '#7a8aa8', 'stroke-width': .6 }));
  const hi = o.hi || {};
  W.c.forEach(c => P.append(sv('path', { d: c.d, fill: hi[c.n] || o.land || '#e2ddcf', stroke: '#ffffff', 'stroke-width': .3 })));
  if (o.zonen && W.zonen) { const LC = sv('g', { 'clip-path': kclip(svg, 'wland', W.c.map(c => c.d).join('')) }); P.append(LC); Object.entries(W.zonen).forEach(([k, d]) => (!o.nur || o.nur.includes(k)) && d && LC.append(sv('path', { d, fill: ZON[k][0], 'fill-opacity': .9 }))); }
  if (o.kreise) Object.entries(W.kreise).forEach(([l, d]) => P.append(sv('path', { d, fill: 'none', stroke: l == 0 ? '#c0392b' : '#5a6a8a', 'stroke-width': .6, 'stroke-dasharray': l == 0 ? null : '3 2' })));
  if (o.platten && W.pl) P.append(sv('path', { d: W.pl, fill: 'none', stroke: '#d0302a', 'stroke-width': 1, 'stroke-opacity': .85 }));
  (o.linien || []).forEach(([k, c, w = 2, t]) => W.li && W.li[k] && P.append(sv('path', { d: W.li[k], fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'marker-end': mk(svg, c), 'stroke-dasharray': t != null ? '5 4' : null, 'stroke-dashoffset': t != null ? (-t * 14).toFixed(1) : null })));
  const L = (o.punkte || []).filter(k => W.pt[k]).map(k => { const p = W.pt[k]; P.append(sv('circle', { cx: p[0], cy: p[1], r: 2.3, fill: '#ffc52e', stroke: '#14203f', 'stroke-width': .9 })); return { x: p[0], y: p[1], r: 2.8, t: o.namen === false ? '' : k, seite: p[0] > 340 ? -1 : 1 }; });
  ortsnamen(P, L, [], { s: 7.6 });
}
const weltPt = (W, n) => W.pt[n];
/* ---------- Liniendiagramm oder Säulendiagramm ---------- */
function diagZ(P, x, y, w, h, o) {
  const [y0, y1] = o.y, JZ = !o.bar && o.xs.every(t => /^\d{4}$/.test(t)), jj = o.xs.map(Number), X = i => x + (o.bar ? (i + .5) * w / o.xs.length : 10 + (w - 20) * (JZ ? (jj[i] - jj[0]) / (jj[jj.length - 1] - jj[0]) : i / (o.xs.length - 1))), Y = v => y + h - (v - y0) / (y1 - y0) * h, f = o.f == null ? 1 : o.f;
  P.append(sv('rect', { x: x - (o.pl || 34), y: y - 20, width: w + (o.pl || 34) + 12, height: h + (o.leg ? 52 : 38), rx: 6, fill: '#fbf8f0' }));
  if (o.titel) P.append(tx(x - (o.pl || 34) + 6, y - 7, o.titel + (o.yu ? ` (in ${o.yu})` : ''), { s: 9.2, w: 700, f: 'display' }));
  (o.yt || []).forEach(v => P.append(sv('path', { d: `M${x} ${Y(v)}H${x + w}`, stroke: '#d6d3cc', 'stroke-width': .6 }), tx(x - 3, Y(v) + 2.8, o.yf ? o.yf(v) : zahl(v), { s: 7.4, a: 'end', c: '#3a4566' })));
  P.append(sv('path', { d: `M${x} ${y}V${y + h}H${x + w}`, stroke: '#3a4566', 'stroke-width': .8, fill: 'none' }));
  let vor = -99; o.xs.forEach((t, i) => (!o.xjede || i % o.xjede === 0) && P.append(tx(X(i), y + h + (X(i) - vor < 20 && !o.bar ? (vor = -99, 16.5) : (vor = X(i), 10)), t, { s: 7.4, a: 'middle', c: '#3a4566' })));
  (o.serien || []).forEach((s, si) => {
    const n = Math.max(1, Math.round(s.v.length * f));
    if (o.bar) { const bw = w / o.xs.length * .7 / o.serien.length; s.v.slice(0, n).forEach((v, i) => v != null && P.append(sv('rect', { x: X(i) - w / o.xs.length * .35 + si * bw, y: Y(Math.max(v, y0)), width: bw - 1, height: Math.abs(Y(v) - Y(y0)), fill: s.c }))); }
    else { const d = s.v.slice(0, n).map((v, i) => v == null ? '' : `${i && s.v[i - 1] != null ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(''); P.append(sv('path', { d, stroke: s.c, 'stroke-width': s.w || 2, fill: 'none', 'stroke-linejoin': 'round', 'stroke-dasharray': s.da || null })); if (s.punkte) s.v.slice(0, n).forEach((v, i) => v != null && P.append(sv('circle', { cx: X(i), cy: Y(v), r: 1.8, fill: s.c }))); }
  });
  if (o.leg) o.serien.forEach((s, i) => P.append(sv('rect', { x: x + i * (o.legw || 84), y: y + h + 17, width: 10, height: 7, fill: s.c }), tx(x + 13 + i * (o.legw || 84), y + h + 23.5, s.n, { s: 7.6 })));
  return { X, Y };
}
/* ---------- Klimadiagramm nach Walter und Lieth (Temperatur 10 °C = Niederschlag 20 mm) ---------- */
function klimaZ(P, x, y, w, h, d) {
  const M = 'JFMAMJJASOND', T = d.T, N = d.N, lo = Math.min(-10, Math.floor(Math.min(...T) / 10) * 10), mx = Math.max(100, ...N), ein = Math.min(h / (50 - lo), (h + 14) / (50 - lo + (mx - 100) / 20)), Y = v => y + h - (v - lo) * ein, YN = n => n <= 100 ? Y(n / 2) : Y(50) - (n - 100) / 20 * ein, X = i => x + (i + .5) * w / 12, ob = mx > 100 ? YN(mx) - 2 : Y(50);
  P.append(sv('rect', { x: x - 28, y: y - 40, width: w + 56, height: h + 58, rx: 6, fill: '#fbf8f0' }), tx(x - 22, y - 28, `${d.n} (${d.h} m)`, { s: 8.6, w: 700, f: 'display' }), tx(x + w + 22, y - 28, `${kom(T.reduce((a, b) => a + b) / 12)} °C · ${zahl(N.reduce((a, b) => a + b))} mm`, { s: 7.6, a: 'end', c: '#3a4566' }));
  [-40, -30, -20, -10, 0, 10, 20, 30, 40, 50].filter(v => v >= lo).forEach(v => { P.append(sv('path', { d: `M${x} ${Y(v)}H${x + w}`, stroke: '#e2ddd0', 'stroke-width': .5 }), tx(x - 3, Y(v) + 2.5, v, { s: 6.6, a: 'end', c: '#c0392b' })); if (v >= 0) P.append(tx(x + w + 3, Y(v) + 2.5, v * 2, { s: 6.6, c: '#2a6ac0' })); });
  for (let n = mx > 500 ? 300 : 200; n <= mx; n += mx > 500 ? 200 : 100) P.append(tx(x + w + 3, YN(n) + 2.5, n, { s: 6.6, c: '#2a6ac0' }));
  P.append(tx(x - 3, Y(50) - 7, '°C', { s: 6.6, a: 'end', c: '#c0392b' }), tx(x + w + 3, Math.min(ob - 4, Y(50) - 7), 'mm', { s: 6.6, c: '#2a6ac0' }));
  const pT = T.map((v, i) => [X(i), Y(v)]), pN = N.map((v, i) => [X(i), YN(v)]);
  const y5 = Y(50);
  for (let i = 0; i < 11; i++) { const a = pT[i], b = pT[i + 1], c = pN[i], e = pN[i + 1], fl = (d, f, o2) => P.append(sv('path', { d, fill: f, 'fill-opacity': o2 })), d1 = a[1] - c[1], d2 = b[1] - e[1];
    if (d1 * d2 < 0) { const u = d1 / (d1 - d2), xs = a[0] + (b[0] - a[0]) * u, ys = a[1] + (b[1] - a[1]) * u; fl(`M${a[0]} ${a[1]}L${xs} ${ys}L${c[0]} ${c[1]}Z`, d1 > 0 ? '#5a8fd0' : '#e6b43a', d1 > 0 ? .55 : .65); fl(`M${b[0]} ${b[1]}L${xs} ${ys}L${e[0]} ${e[1]}Z`, d2 > 0 ? '#5a8fd0' : '#e6b43a', d2 > 0 ? .55 : .65); }
    else fl(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${e[0]} ${e[1]}L${c[0]} ${c[1]}Z`, d1 + d2 > 0 ? '#5a8fd0' : '#e6b43a', d1 + d2 > 0 ? .55 : .65);
    if (c[1] < y5 || e[1] < y5) { const g = (y5 - c[1]) / (e[1] - c[1] || 1), xs = c[0] + (e[0] - c[0]) * g; fl(c[1] < y5 && e[1] < y5 ? `M${c[0]} ${y5}L${c[0]} ${c[1]}L${e[0]} ${e[1]}L${e[0]} ${y5}Z` : c[1] < y5 ? `M${c[0]} ${y5}L${c[0]} ${c[1]}L${xs} ${y5}Z` : `M${xs} ${y5}L${e[0]} ${e[1]}L${e[0]} ${y5}Z`, '#1f4f9a', .8); } }
  P.append(sv('path', { d: 'M' + pN.map(p => p.join(' ')).join('L'), stroke: '#2a6ac0', 'stroke-width': 1.6, fill: 'none' }), sv('path', { d: 'M' + pT.map(p => p.join(' ')).join('L'), stroke: '#c0392b', 'stroke-width': 1.6, fill: 'none' }));
  M.split('').forEach((m, i) => P.append(tx(X(i), y + h + 10, m, { s: 6.8, a: 'middle', c: '#3a4566' })));
  P.append(sv('path', { d: `M${x} ${Y(50)}V${y + h}H${x + w}V${Math.min(ob, Y(50))}`, stroke: '#3a4566', 'stroke-width': .7, fill: 'none' }));
  if (N.some(n => n > 100)) P.append(tx(x + w - 2, y - 19, 'über 100 mm gestaucht (dunkelblau)', { s: 6.2, a: 'end', c: '#2a6ac0' }));
}
/* ---------- Bevölkerungspyramide: Anteile je Altersgruppe in Prozent (m, w) ---------- */
function pyrZ(P, x, y, w, h, d, o = {}) {
  const n = d.m.length, bh = h / n, mx = o.max || Math.max(...d.m, ...d.w), cx = x + w / 2, s = (w / 2 - 14) / mx;
  P.append(sv('rect', { x: x - 6, y: y - 22, width: w + 12, height: h + 40, rx: 6, fill: '#fbf8f0' }), tx(cx, y - 10, d.n, { s: 8.4, w: 700, a: 'middle', f: 'display' }));
  d.m.forEach((v, i) => { const yy = y + h - (i + 1) * bh; P.append(sv('rect', { x: cx - 7 - v * s, y: yy + .4, width: v * s, height: bh - .8, fill: '#5a8fd0' }), sv('rect', { x: cx + 7, y: yy + .4, width: d.w[i] * s, height: bh - .8, fill: '#d0607a' })); if (i % 2 === 0) P.append(tx(cx, yy + bh - 1, i * (o.step || 5), { s: 5.4, a: 'middle', c: '#3a4566' })); });
  P.append(tx(x + 4, y + h + 10, 'Männer', { s: 6.4, c: '#2a5a9a' }), tx(x + w - 4, y + h + 10, 'Frauen', { s: 6.4, a: 'end', c: '#a0304a' }), tx(cx, y + h + 10, 'Alter', { s: 6, a: 'middle', c: '#3a4566' }));
}
/* ---------- Landschaftsbausteine ---------- */
function krone(P, cx, cy, rx, ry, pal, q, o = {}) {
  const n = o.n || Math.round(10 + rx * ry / 10), d = o.dunst || 0, C = c => d ? mischen(c, '#b9cfc6', d) : c;
  P.append(sv('ellipse', { cx, cy: cy + ry * .18, rx: rx * .96, ry: ry * .82, fill: C(pal[0]) }));
  for (let i = 0; i < n; i++) { const a = q() * Math.PI * 2, r = Math.sqrt(q()), x = cx + Math.cos(a) * rx * r * .92, y = cy + Math.sin(a) * ry * r * .86, t = .5 - (x - cx) / rx * .32 - (y - cy) / ry * .42 + (q() - .5) * .3;
    P.append(sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (Math.min(rx, ry) * (.2 + q() * .22)).toFixed(1), fill: C(t > .72 ? pal[3] || pal[2] : t > .5 ? pal[2] : t > .28 ? pal[1] : pal[0]) })); }
}
const baum = (P, x, y, s, q, pal = ['#2f6a3a', '#3f8a4a', '#5aa85a', '#8cc870']) => { P.append(sv('path', { d: `M${x - 1.2 * s} ${y}L${x - .6 * s} ${y - 9 * s}H${x + .6 * s}L${x + 1.2 * s} ${y}Z`, fill: '#5a4636' })); krone(P, x, y - 12 * s, 7 * s, 6 * s, pal, q); };
const tanne = (P, x, y, s, c = '#2c5a3a') => P.append(sv('path', { d: `M${x} ${y - 16 * s}L${x + 3 * s} ${y - 10 * s}H${x + 1.6 * s}L${x + 4.6 * s} ${y - 4 * s}H${x + 2 * s}L${x + 6 * s} ${y}H${x - 6 * s}L${x - 2 * s} ${y - 4 * s}H${x - 4.6 * s}L${x - 1.6 * s} ${y - 10 * s}H${x - 3 * s}Z`, fill: c }), sv('path', { d: `M${x} ${y - 16 * s}L${x + 3 * s} ${y - 10 * s}H${x + 1.6 * s}L${x + 4.6 * s} ${y - 4 * s}H${x + 2 * s}L${x + 6 * s} ${y}H${x}Z`, fill: '#000', 'fill-opacity': .18 }));
const palme = (P, x, y, h, q, c = '#3f8a3a') => { P.append(sv('path', { d: `M${x} ${y}q${(q() - .5) * 5} ${-h / 2} ${(q() - .5) * 4} ${-h}`, stroke: '#7a6448', 'stroke-width': Math.max(1.2, h / 14), fill: 'none' }));
  for (let i = 0; i < 8; i++) { const a = Math.PI + i * Math.PI / 7 + (q() - .5) * .2, L = h * .45, ex = x + Math.cos(a) * L, ey = y - h + Math.sin(a) * L * .4 + L * .35; P.append(sv('path', { d: `M${x} ${y - h}Q${(x + ex) / 2} ${y - h - L * .3} ${ex.toFixed(1)} ${ey.toFixed(1)}`, stroke: c, 'stroke-width': Math.max(1.4, h / 10), fill: 'none', 'stroke-linecap': 'round' })); } };
const himmel = (P, svg, n, top = '#4a7fc0', bot = '#cfe2f0', y1 = 250) => P.append(sv('rect', { x: 0, y: 0, width: 420, height: y1, fill: ART.lin(svg, n, [[0, top], [1, bot]]) }));
const wolke = (P, x, y, s, q, c = '#ffffff') => { for (let i = 0; i < 7; i++) { const a = q() * Math.PI, r = q(); P.append(sv('circle', { cx: x + Math.cos(a) * 22 * s * r, cy: y - Math.sin(a) * 7 * s * r, r: (5 + q() * 6) * s, fill: c, 'fill-opacity': .92 })); } };
const haus = (P, x, y, w, h, c = '#e8e2d4', dach = '#9a4a3a') => { P.append(sv('rect', { x, y: y - h, width: w, height: h, fill: c }), sv('rect', { x: x + w * .65, y: y - h, width: w * .35, height: h, fill: '#000', 'fill-opacity': .12 }), sv('path', { d: `M${x - 2} ${y - h}L${x + w / 2} ${y - h - h * .55}L${x + w + 2} ${y - h}Z`, fill: dach }));
  for (let i = 0; i < Math.floor(w / 7); i++) P.append(sv('rect', { x: x + 2.5 + i * 7, y: y - h * .7, width: 3, height: 3.6, fill: '#3a4a6a' })); };
const turm = (P, x, y, w, h, c = '#9aa7c7', q = Math.random) => { P.append(sv('rect', { x, y: y - h, width: w, height: h, fill: c }), sv('rect', { x: x + w * .6, y: y - h, width: w * .4, height: h, fill: '#000', 'fill-opacity': .15 }));
  for (let r = 4; r < h - 2; r += 5) for (let k = 2; k < w - 2; k += 4) if (q() < .7) P.append(sv('rect', { x: x + k, y: y - h + r, width: 2, height: 2.4, fill: q() < .25 ? '#ffe28a' : '#2a3a5a' })); };

/* Schieberegler unter dem Bild */
function schieber(host, label, vals, cur, fmt, on) {
  const out = el('b', { class: 'sc-lab' }), rng = el('input', { type: 'range', min: 0, max: vals.length - 1, step: 1, value: Math.max(0, vals.indexOf(cur)), 'aria-label': label.replace(/<[^>]+>/g, ''), style: 'width:min(15rem,60%);accent-color:#ffc52e;height:2rem' });
  const zeig = () => { out.innerHTML = fmt(vals[+rng.value]); }; rng.addEventListener('input', () => { zeig(); on(vals[+rng.value]); }); zeig();
  const row = el('div', { class: 'sc-row' }, el('span', { class: 'sc-lab', html: label }), rng, out); host.append(row); return row;
}
/* ---------- Szene mit Auswahl (Chips oder Regler) und optionaler Bewegung ---------- */
class Bild {
  constructor(host, o = {}) {
    this.seen = {}; this.o = o; this.t = 0; this.k = o.k || 0;
    this.svg = stage(host, 420, 250, o.alt || 'Grafik');
    this.g = sv('g'); this.a = sv('g'); this.svg.append(this.g, this.a);
    this.names = o.namen || ['Bild'];
    if (o.regler) { this.seen[this.k] = 1; schieber(host, o.regler, this.names.map((_, i) => i), this.k, i => this.names[i], i => { this.k = i; this.seen[i] = 1; this.seen[this.names[i]] = 1; this.draw(); }); }
    else if (this.names.length > 1 && !o.fix) benchChips(host, o.label || 'Zeigen', this.names.map((_, i) => i), this.k, i => this.names[i], i => { this.k = i; this.seen[this.names[i]] = 1; this.draw(); });
    this.seen[this.names[this.k]] = 1; this.draw();
  }
  fill() { this.all = 1; }
  draw() { this.g.innerHTML = ''; const P = sv('g', { 'clip-path': rbox(this.svg, 'bb', 6, 6, 408, 238, 9) }); this.g.append(P); this.o.zeichne(P, this.svg, this.names[this.k], this.k, this); this.frame(); }
  frame() { if (!this.o.bewegt) return; this.a.innerHTML = ''; const A = sv('g', { 'clip-path': rbox(this.svg, 'bb', 6, 6, 408, 238, 9) }); this.a.append(A); this.o.bewegt(A, this.svg, this.t, this.names[this.k], this.k, this); }
  tick(dt) { if (!this.o.bewegt) return; this.t += dt; this.acc = (this.acc || 0) + dt; if (this.acc > (this.o.dt || .05)) { this.acc = 0; this.frame(); } }
}
const bild = o => sc(Bild, o);