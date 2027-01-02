// Gezeichnetes über dem 3D-Bild: Anzeige des Messgeräts, Flugbahn, Roche-Grenze, Zeitleiste. Canvas 2D, Bildpunkte des Geräts rechnet szene.js um.
import * as P from './physik.js';
const { sin, cos, min, max, hypot, PI, round, atan2 } = Math, NB = '\u00a0';
export const schrift = (c, t, x, y, g, f, wo = 'center', rand = '#000c') => { c.font = `600 ${g}px 'Barlow Condensed','Arial Narrow',sans-serif`; c.textAlign = wo; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (rand) { c.lineWidth = 4; c.strokeStyle = rand; c.strokeText(t, x, y); } c.fillStyle = f; c.fillText(t, x, y); return c.measureText(t).width; };
const rund = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
export const pfeil = (c, x, y, w, l, f = '#ffc52e', b = 6) => { c.save(); c.translate(x, y); c.rotate(w); c.lineCap = 'round'; for (const [s, d] of [['#0009', b + 4], [f, b]]) { c.strokeStyle = c.fillStyle = s; c.lineWidth = d; const o = (d - b) / 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(l, 0); c.stroke(); c.beginPath(); c.moveTo(l + 13 + o * 1.6, 0); c.lineTo(l - 4 - o, -11 - o * 1.4); c.lineTo(l - 4 - o, 11 + o * 1.4); c.fill(); } c.restore(); };
const ring = (c, x, y, r, puls) => { c.strokeStyle = `rgba(255,197,46,${.45 + .5 * sin(puls * 3.4)})`; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); };
export const NAME = { erde: 'Erde', mars: 'Mars', mond: 'Mond' }, FARBE = { erde: '#8fc4ff', mars: '#ff9a6b', mond: '#f2efe4' };

// ---------- Sauerstoff ----------
export const anzeige = F => ({ x: F.x + 4, y: F.y, w: F.w - 8, h: max(92, min(112, F.h * .27)) });
// da: je Stein der Fortschritt der Messung (0 bis 1), liegt: gerade im Gerät
export function sauerstoff(c, F, da, steine) {
  const q = anzeige(F), x0 = q.x + 42, x1 = q.x + q.w - 34, X = v => x0 + (v + 20) / 380 * (x1 - x0), m = q.y + q.h * .64 + 3; rund(c, q.x, q.y, q.w, q.h, 10); c.fillStyle = '#071024f2'; c.fill(); c.strokeStyle = '#33478a'; c.lineWidth = 1.5; c.stroke(); schrift(c, 'Sauerstoff: anders als auf der Erde?', q.x + 12, q.y + 15, 17, '#c9d5f7', 'left', '');
  c.strokeStyle = '#5a72bd'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 - 20, m); c.lineTo(x1 + 20, m); for (let v = 0; v <= 350; v += 50) { c.moveTo(X(v), m - (v % 100 ? 4 : 7)); c.lineTo(X(v), m + (v % 100 ? 4 : 7)); } c.stroke(); schrift(c, 'gleich', X(0), m + 19, 16, '#9fb6f5', 'center', ''); schrift(c, 'anders', X(320), m + 19, 16, '#9fb6f5', 'center', '');
  for (const n of ['erde', 'mars', 'mond']) { const d = da[n]; if (!d) continue; const e = 1 - (1 - d) ** 3, x = X(P.SAUER[n] * e), y = m; c.strokeStyle = FARBE[n]; c.globalAlpha = .35; c.lineWidth = 6; c.beginPath(); c.moveTo(X(0), m); c.lineTo(x, m); c.stroke(); c.globalAlpha = 1; c.fillStyle = FARBE[n]; c.strokeStyle = '#05080f'; c.lineWidth = 2; c.beginPath(); n === 'mond' ? c.arc(x, y, 5.5, 0, 7) : c.arc(x, y, 9, 0, 7); c.fill(); c.stroke(); if (d >= 1) { const beide = da.erde >= 1 && da.mond >= 1; if (n === 'mars') schrift(c, 'Mars', x, m - 19, 19, FARBE.mars, 'center', ''); else if (!beide) schrift(c, NAME[n], x, m - 19, 19, FARBE[n], 'center', ''); else if (n === 'mond') schrift(c, 'Erde und Mond', x - 14, m - 19, 19, '#7ff0a8', 'left', ''); } }
  for (const n in steine) { const [x, y] = steine[n]; schrift(c, NAME[n], x, y, 19, FARBE[n]); }
}
export function stupser(c, von, nach, puls) { const w = atan2(nach[1] - von[1], nach[0] - von[0]), r = 30 + 5 * sin(puls * 3.4); pfeil(c, von[0] + cos(w) * r, von[1] + sin(w) * r, w, 26); }

// ---------- Eisen ----------
export function kerne(c, pk, phi, { puls, zieht, fertig, mass }) {
  const e = pk(0, .34), R = mass; if (!fertig) { if (!zieht) for (const s of [-1, 1]) pfeil(c, e[0] + s * (16 + 5 * sin(puls * 3.4)), e[1], s > 0 ? 0 : PI, R * .42); c.setLineDash([6, 6]); c.strokeStyle = '#ffc52eaa'; c.lineWidth = 2; if (phi < .03) { c.beginPath(); c.moveTo(e[0], e[1] - R); c.lineTo(e[0], e[1] + R); c.stroke(); } c.setLineDash([]); return; }
  const a = pk(0, 1.34), m = pk(.62, -1.28); schrift(c, 'Erde', a[0], max(a[1] - 4, 70), 20, '#fff'); const t = pk(-.93, .34), u = pk(-.28, -1.28); schrift(c, 'Eisen', t[0], t[1] - R * .36, 20, '#3a1600', 'center', '#ffe9b0'); schrift(c, 'Mond', m[0], m[1], 20, '#fff', 'left'); c.strokeStyle = '#ffe9b0'; c.lineWidth = 2; const l = pk(-.64, -1.28); c.beginPath(); c.moveTo(u[0] - 1, u[1]); c.lineTo(l[0], l[1]); c.stroke(); schrift(c, 'Eisen', l[0] - 4, l[1], 20, '#ffe9b0', 'right');
}

// ---------- Wurf ----------
export function bahn(c, weg, pk, th, er, { puls, zieht, R }) {
  c.strokeStyle = '#ffc52e'; c.lineWidth = 3; c.lineCap = 'round'; c.setLineDash([2, 9]); c.beginPath(); weg.forEach(([x, y], i) => { const [a, b] = pk(x, y, 0); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); c.setLineDash([]); const n = weg.length, [ax, ay] = pk(...weg[n - 2], 0), [bx, by] = pk(...weg[n - 1], 0), [mx, my] = pk(...weg[n >> 1], 0), [nx, ny] = pk(...weg[(n >> 1) + 1], 0); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx - 8, by - 8); c.lineTo(bx + 8, by + 8); c.moveTo(bx + 8, by - 8); c.lineTo(bx - 8, by + 8); c.stroke(); pfeil(c, mx, my, atan2(ny - my, nx - mx), 4, '#ffc52e', 4);
  schrift(c, 'junge Erde', er[0], er[1], 19, '#fff'); schrift(c, 'Theia', th[0], th[1] + R + 15, 19, '#fff'); if (!zieht) { const s = 5 * sin(puls * 3.4); pfeil(c, th[0], th[1] - R * .45 - s, -PI / 2, 16); pfeil(c, th[0], th[1] + R * .25 + s, PI / 2, 14); }
}
export function zeichenEisen(c, F) { const x = F.x + 12, y = F.y + 14; c.fillStyle = '#7fd8ff'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); schrift(c, 'Eisen', x + 12, y, 18, '#bfe9ff', 'left'); }

// Wo ist der Rest von Theia? Ist er aus dem Bild geflogen, zeigt ein Pfeil hin
export function fern(c, F, [x, y], [mx, my]) { const r = 46, l = F.x + r, e = F.x + F.w - r, o = F.y + 40, u = F.y + F.h - 30, drin = x > l && x < e && y > o && y < u; if (drin) { schrift(c, 'Rest von Theia', max(l + 14, min(e - 14, x)), y - 24, 18, '#fff'); return; } const dx = x - mx, dy = y - my, k = min(dx > 0 ? (e - mx) / dx : dx < 0 ? (l - mx) / dx : 9, dy > 0 ? (u - my) / dy : dy < 0 ? (o - my) / dy : 9), X = mx + dx * k, Y = my + dy * k, w = atan2(dy, dx); pfeil(c, X, Y, w, 16, '#fff', 5); schrift(c, 'Rest von Theia', max(F.x + 58, min(F.x + F.w - 58, X - cos(w) * 20)), Y - 22, 18, '#fff'); }

// ---------- Roche-Grenze ----------
export function grenze(c, pk, r, { puls, drin, text, F }) { c.setLineDash([7, 8]); c.lineWidth = 2.5; c.strokeStyle = drin ? '#ff8d7a' : '#9fd0ff'; c.beginPath(); for (let i = 0; i <= 90; i++) { const w = i / 45 * PI, [x, y] = pk(r * cos(w), r * sin(w), 0); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.setLineDash([]); if (text) { const [x, y] = pk(0, r, 0); schrift(c, 'Roche-Grenze, 18' + NB + '000' + NB + 'km', x, max(F.y + 12, y - 14), 18, drin ? '#ffb3a5' : '#cfe4ff'); } }
export const halt = (c, x, y, r, puls) => ring(c, x, y, r, puls);

// ---------- Zeit ----------
export const leiste = F => ({ x0: F.x + 34, x1: F.x + F.w - 34, y: F.y + F.h - 24 });
export function zeit(c, F, u, vor, { km, puls, zieht, fertig }) {
  const { x0, x1, y } = leiste(F), x = x0 + (x1 - x0) * u; c.lineCap = 'round'; c.strokeStyle = '#000a'; c.lineWidth = 14; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.strokeStyle = '#5a72bd'; c.lineWidth = 8; c.stroke(); c.strokeStyle = '#ffc52e'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x, y); c.stroke(); c.fillStyle = fertig ? '#7ff0a8' : '#ffc52e'; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 16, 0, 7); c.fill(); c.stroke(); if (!zieht && !fertig) pfeil(c, x + 24 + 5 * sin(puls * 3.4), y, 0, 24); schrift(c, vor, min(x1 - 50, max(x0 + 62, x)), y - 31, 19, '#fff');
  // Abstand im richtigen Verhältnis
  const je = (F.w - 74) / 61, a = F.x + 16, b = F.y + 15, m = a + km / P.ERDE * je; c.strokeStyle = '#9fb6f588'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(a, b); c.lineTo(m, b); c.stroke(); c.fillStyle = '#5aa0f0'; c.beginPath(); c.arc(a, b, max(3.5, je), 0, 7); c.fill(); c.fillStyle = '#f2efe4'; c.beginPath(); c.arc(m, b, max(1.8, je * .273), 0, 7); c.fill(); schrift(c, 'Mond', min(m, F.x + F.w - 24), b + 17, 16, '#f2efe4'); if (km > 17 * P.ERDE || m - a > 60) schrift(c, 'Erde', a + 6, b + 17, 16, '#9fd0ff');
}
