'use strict';/*teil*/
function boden(s, y = 172, col = '#3a3a48', h = 200) { s.append(sv('rect', { x: 0, y, width: 420, height: h - y, fill: col })); }
/* Ein Blatt Papier mit Kopf und Zeilen (Quelle, Urkunde, Brief) */
function zettel(g, x, y, w, Z, o = {}) {
  const lh = o.lh || 13, h = o.h || (o.kopf ? 26 : 10) + Z.length * lh + 6;
  const c = sv('g', o.rot ? { transform: `rotate(${o.rot} ${x + w / 2} ${y + h / 2})` } : {});
  c.append(sv('rect', { x, y, width: w, height: h, rx: 3, fill: o.col || '#f4ecd8', stroke: '#8a7a5a' }));
  if (o.kopf) { const t = tx(c, x + w / 2, y + 17, o.kopf, 'sm'); t.style.fill = o.ink || '#3a2a1a'; t.style.fontWeight = 700; }
  Z.forEach((z, i) => { const t = tx(c, o.mitte ? x + w / 2 : x + 7, y + (o.kopf ? 32 : 15) + i * lh, z, 'sm', o.mitte ? 'middle' : 'start'); t.style.fill = o.ink || '#3a2a1a'; t.style.fontSize = (o.fs || 11) + 'px'; });
  g.append(c); return c;
}
/* Sprechblase */
function blase(g, x, y, w, Z, o = {}) {
  const lh = 13, h = 12 + Z.length * lh, c = sv('g', {}), sx = o.sx == null ? x + 18 : o.sx, sy = o.sy == null ? y + h + 14 : o.sy;
  c.append(sv('path', { d: `M${x + 6} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}V${y + h - 6}Q${x + w} ${y + h} ${x + w - 6} ${y + h}H${Math.min(x + w - 10, sx + 14)}L${sx} ${sy}L${Math.max(x + 10, sx + 2)} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}V${y + 6}Q${x} ${y} ${x + 6} ${y}Z`, fill: o.col || '#fffaf0', stroke: '#5a4a3a', 'stroke-width': 1.2 }));
  Z.forEach((z, i) => { const t = tx(c, x + w / 2, y + 15 + i * lh, z, 'sm'); t.style.fill = '#2a2018'; t.style.fontSize = '11px'; });
  g.append(c); return c;
}
/* Bildschirm (Handy, Computer, Fernseher) */
function schirm(g, x, y, w, h, col = '#24345a') { const c = sv('g', {}); c.append(sv('rect', { x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: 6, fill: '#1a1a22' }), sv('rect', { x, y, width: w, height: h, rx: 2, fill: col })); g.append(c); return c; }
/* Denkmal auf Sockel */
function sockel(g, x, y, w, h, col = '#a8a090') { const c = sv('g', {}); c.append(sv('rect', { x: x - w / 2 - 6, y: y - 8, width: w + 12, height: 8, fill: FK.dk(col, .8) }), sv('rect', { x: x - w / 2, y: y - 8 - h, width: w, height: h, fill: col, stroke: FK.dk(col, .7) })); g.append(c); return c; }
/* Koffer */
function koffer(g, x, y, k = 1, col = '#8a5a3a') { const c = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); c.append(sv('path', { d: 'M-6 -22V-27H6V-22', fill: 'none', stroke: '#3a2414', 'stroke-width': 2.4 }), sv('rect', { x: -16, y: -22, width: 32, height: 22, rx: 3, fill: col, stroke: '#3a2414' }), sv('path', { d: 'M-16 -12H16', stroke: '#3a2414', 'stroke-width': 1 })); g.append(c); return c; }
/* Schiff (Dampfer) */
function dampfer(g, x, y, k = 1, col = '#2a2a34') { const c = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); c.append(sv('path', { d: 'M-70 -16H74L62 0H-60Z', fill: col }), sv('rect', { x: -46, y: -30, width: 84, height: 14, fill: '#e8e2d4' }), sv('rect', { x: -20, y: -52, width: 12, height: 22, fill: '#c8202a' }), sv('rect', { x: 6, y: -52, width: 12, height: 22, fill: '#c8202a' }));
  for (let i = 0; i < 8; i++) c.append(sv('circle', { cx: -40 + i * 10, cy: -23, r: 2, fill: '#3a4a6a' })); g.append(c); return c; }
/* Balken mit Beschriftung: D = [[Beschriftung, Wert, Farbe]] */
function balken(g, x, y, w, h, D, max, o = {}) {
  const c = sv('g', {}), bw = w / D.length, B = [];
  c.append(sv('path', { d: `M${x} ${y}H${x + w}`, stroke: o.achse || '#c8c0a8', 'stroke-width': 1.4 }));
  D.forEach(([l, v, f], i) => { const hh = h * v / max, r = sv('rect', { x: x + i * bw + bw * .18, y: y - hh, width: bw * .64, height: hh, fill: f || '#5aa2ff' }); c.append(r); const t = tx(c, x + i * bw + bw / 2, y + 14, l, 'sm'); t.style.fontSize = '10.5px'; const z = tx(c, x + i * bw + bw / 2, y - hh - 4, o.fmt ? o.fmt(v) : String(v), 'sm'); z.style.fontSize = '10.5px'; z.style.fontWeight = 700; B.push([r, z]); });
  g.append(c); return { c, B, set(i, v) { const hh = h * v / max; B[i][0].setAttribute('y', y - hh); B[i][0].setAttribute('height', hh); B[i][1].setAttribute('y', y - hh - 4); B[i][1].textContent = o.fmt ? o.fmt(v) : String(v); } };
}
/* Karten zum Antippen nebeneinander, ohne Jahreszahlen (für Reihenfolge-Aufgaben) */
function kartenReihe(ctx, s, K, y = 30, h = 120) {
  const n = K.length, w = (400 - (n - 1) * 8) / n, G = [];
  K.forEach(([kopf, Z, col], i) => { const x = 10 + i * (w + 8), g = sv('g', {}); g.append(sv('rect', { x, y, width: w, height: h, rx: 8, fill: col || '#2a3a62', stroke: '#e8dcc0' })); const t = tx(g, x + w / 2, y + 20, kopf, 'sm'); t.style.fontWeight = 700; t.style.fill = '#fff6d8'; Z.forEach((z, j) => { const u = tx(g, x + w / 2, y + 42 + j * 14, z, 'sm'); u.style.fontSize = '10.5px'; u.style.fill = '#e8e2d4'; }); s.append(g); G.push(g); });
  return G;
}
/* Pfeil */
function pfeilL(g, x1, y1, x2, y2, col = '#ffc52e', w = 2.4) { const a = Math.atan2(y2 - y1, x2 - x1), c = sv('g', {}); c.append(sv('path', { d: `M${x1} ${y1}L${x2} ${y2}`, stroke: col, 'stroke-width': w, fill: 'none' }), sv('path', { d: `M${x2} ${y2}l${(-9 * Math.cos(a - .45)).toFixed(1)} ${(-9 * Math.sin(a - .45)).toFixed(1)}M${x2} ${y2}l${(-9 * Math.cos(a + .45)).toFixed(1)} ${(-9 * Math.sin(a + .45)).toFixed(1)}`, stroke: col, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round' })); g.append(c); return c; }
/* Häuserzeile als Stadtsilhouette */
function stadt(g, y, col = '#6a6478', seed = 3) { const r = RND(seed), c = sv('g', {}); let x = 0; while (x < 420) { const w = 24 + r() * 30, h = 30 + r() * 60; c.append(sv('rect', { x, y: y - h, width: w, height: h, fill: col, stroke: FK.dk(col, .75) })); for (let j = 8; j < h - 8; j += 14) for (let i = 5; i < w - 8; i += 10) c.append(sv('rect', { x: x + i, y: y - h + j, width: 5, height: 7, fill: r() > .5 ? '#f2d48a' : FK.dk(col, .6) })); x += w + 2; } g.append(c); return c; }
/* Messingstein im Pflaster */
function messingstein(g, x, y, k = 1) { const c = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); c.append(sv('rect', { x: -14, y: -14, width: 28, height: 28, rx: 2, fill: '#d8b04a', stroke: '#8a6a1c', 'stroke-width': 1.5 })); for (let i = 0; i < 4; i++) c.append(sv('path', { d: `M-9 ${-7 + i * 5}H${i === 0 ? 9 : 6 - i}`, stroke: '#6a4a10', 'stroke-width': 1.2 })); g.append(c); return c; }
/* Rednerpult mit Mikrofon */
function pult(g, x, y, col = '#5a4a3a') { const c = sv('g', {}); c.append(sv('path', { d: `M${x - 20} ${y}L${x - 16} ${y - 40}H${x + 16}L${x + 20} ${y}Z`, fill: col, stroke: FK.dk(col, .7) }), sv('path', { d: `M${x + 6} ${y - 40}L${x + 12} ${y - 54}`, stroke: '#1a1a1a', 'stroke-width': 2 }), sv('circle', { cx: x + 12, cy: y - 56, r: 3, fill: '#1a1a1a' })); g.append(c); return c; }
/* Tisch mit Stühlen (Verhandlung) */
function tisch(g, x, y, w, col = '#6a4a2a') { const c = sv('g', {}); c.append(sv('rect', { x: x - w / 2, y: y - 34, width: w, height: 6, fill: col }), sv('path', { d: `M${x - w / 2 + 8} ${y - 28}V${y}M${x + w / 2 - 8} ${y - 28}V${y}`, stroke: FK.dk(col, .7), 'stroke-width': 4 }), sv('rect', { x: x - w / 2 + 10, y: y - 40, width: w - 20, height: 6, fill: '#e8e2d4' })); g.append(c); return c; }
/* einfache Fahne in drei Querstreifen */
function fahneQ(g, x, y, cols, w = 40, h = 26) { const c = sv('g', {}); c.append(sv('path', { d: `M${x} ${y}V${y + h + 50}`, stroke: '#4a3a2a', 'stroke-width': 2 })); cols.forEach((f, i) => c.append(sv('rect', { x: x + 1, y: y + i * h / cols.length, width: w, height: h / cols.length, fill: f }))); g.append(c); return c; }
/* Menschen von heute */
const OMA = (k = '#7a5a6a', o = {}) => person(k, Object.assign({ top: 'lang', bottom: 'rock', pants: '#4a3a4a', hair: 'bob', hairC: '#c8c4c0', skin: '#e8c0a0' }, o));
const OPA = (k = '#5a5a4a', o = {}) => person(k, Object.assign({ top: 'lang', pants: '#3a3a3a', hairC: '#d0ccc8', skin: '#e0b090' }, o));
const JUNG = (k = '#3a7aa8', o = {}) => person(k, Object.assign({ top: 'hoodie', pants: '#2a3a5a', hairC: '#3a2414', skin: '#d8a880' }, o));
const JUNGE = (k = '#a84a5a', o = {}) => person(k, Object.assign({ top: 'tshirt', pants: '#3a3a5a', hair: 'lang', hairC: '#6a3a1a', skin: '#e8b994' }, o));
/* Regler, der beim Öffnen schon den ersten Zustand zeigt (Regel aus der Prüfung von Klasse 10) */
function sl0(ctx, o) { const r = slider(ctx, o); r.set(o.value || 0); return r; }