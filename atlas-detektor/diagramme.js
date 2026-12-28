// Alles Flache über dem 3D-Bild: Messlupe, Balken der Myonpaare, Aussortieren, Higgs-Daten, Messzellen. x: 2D-Zeichenfläche, f: Rechteck {x, y, w, h}
import * as P from './physik.js';
const { min, max, abs, sin, cos, sqrt, round, floor, PI, exp } = Math, S = (n, g = 600) => `${g} ${n}px "Barlow Condensed",sans-serif`, NB = '\u00a0';
export const zahl = n => round(n).toLocaleString('de-DE').replace(/\./g, NB);
export function feld(x, f) { x.beginPath(); x.roundRect(f.x, f.y, f.w, f.h, 14); x.fillStyle = '#091130f2'; x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#33478a'; x.stroke(); }
const text = (x, t, X, Y, { f = '#c9d5f7', s = 16, a = 'left', g = 500 } = {}) => { x.font = S(s, g); x.fillStyle = f; x.textAlign = a; x.fillText(t, X, Y); };
const punkt = (x, X, Y, r, f) => { x.fillStyle = f; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); };
// Lupe: Punkte der Spur, weit gestreckt. Waagrecht der Abstand von der Mitte, senkrecht die Abweichung von der Geraden
export function lupe(x, f, { p, soll, passt, nr }) {
  feld(x, f); const l = f.x + 46, r = f.x + f.w - 16, o = f.y + 62, u = f.y + f.h - 44, Y = 16, X = a => l + a / 1.12 * (r - l), H = m => u - m / Y * (u - o);
  text(x, `${nr}. Myon in der Spurkammer`, f.x + 14, f.y + 24, { f: '#fff', s: 18, g: 600 }); text(x, 'Abweichung von der Geraden in mm', f.x + 14, f.y + 45);
  x.lineWidth = 1; for (const m of [0, 4, 8, 12, 16]) { x.strokeStyle = m ? '#24366f' : '#7f95cf'; x.beginPath(); x.moveTo(l, H(m)); x.lineTo(r, H(m)); x.stroke(); text(x, m, l - 9, H(m) + 5, { a: 'right' }); } for (const a of [0, .5, 1]) text(x, `${a ? String(a).replace('.', ',') : 0}${NB}m`, X(a), u + 20, { a: 'center' }); text(x, 'Abstand von der Mitte', (l + r) / 2, u + 38, { a: 'center' });
  x.save(); x.beginPath(); x.rect(l, o - 8, r - l + 8, u - o + 16); x.clip(); x.lineWidth = 4; x.strokeStyle = passt ? '#7ff0a8' : '#ffc52e'; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 1.12; x.lineTo(X(a), H(P.pfeilhoehe(p, a))); } x.stroke();
  P.LAGEN.forEach((a, i) => { const y = P.pfeilhoehe(soll, a) + .1 * sin(i * 7.3 + nr), d = abs(H(y) - H(P.pfeilhoehe(p, a))); if (!passt && d > 9) { x.strokeStyle = '#ff8d7a'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X(a), H(y)); x.lineTo(X(a), H(P.pfeilhoehe(p, a))); x.stroke(); } punkt(x, X(a), H(y), 5.5, passt ? '#7ff0a8' : '#fff'); }); x.restore();
}
let hoch = 6;
export function balken(x, f, { n, dt }) {
  feld(x, f); const m = P.zMassen(), von = 40, br = 2, k = 50, t = P.topf(m, n, von, br, k), l = f.x + 14, r = f.x + f.w - 14, o = f.y + 58, u = f.y + f.h - 44, b = (r - l) / k, g = max(6, ...t) * 1.12; hoch += (g - hoch) * (1 - exp(-dt * 7)); const X = a => l + (a - von) / br * b;
  text(x, 'Masse aus zwei Myonen', f.x + 14, f.y + 24, { f: '#fff', s: 18, g: 600 }); text(x, `${zahl(n)} ${n === 1 ? 'Ereignis' : 'Ereignisse'}, je Balken 2${NB}GeV`, f.x + 14, f.y + 45);
  t.forEach((c, i) => { if (!c) return; const h = c / hoch * (u - o), z = n > 300 && abs(von + i * br + 1 - 91) < 5; x.fillStyle = z ? '#7ff0a8' : '#dfe8ff'; if (hoch < 14) for (let j = 0; j < c; j++) x.fillRect(l + i * b + .5, u - (j + 1) / hoch * (u - o) + 1, b - 1, (u - o) / hoch - 1.5); else x.fillRect(l + i * b + .5, u - h, b - 1, h); });
  x.strokeStyle = '#7f95cf'; x.lineWidth = 1; x.beginPath(); x.moveTo(l, u); x.lineTo(r, u); x.stroke(); for (const a of [40, 60, 80, 100, 120, 140]) text(x, a, X(a), u + 19, { a: a === 40 ? 'left' : a === 140 ? 'right' : 'center' }); text(x, 'GeV', (l + r) / 2, u + 37, { a: 'center' });
  if (n > 300) text(x, `Z-Teilchen, 91${NB}GeV`, X(98), o + 14, { f: '#7ff0a8', s: 19, g: 600 }); else if (n === 1) text(x, `dein Ereignis: 91${NB}GeV`, X(91), u - (u - o) / hoch - 12, { f: '#ffc52e', s: 18, a: 'center', g: 600 });
}
// Aussortieren: Jeder Balken ist ein Zusammenstoß, die Höhe zeigt die Energie zur Seite. Die gelbe Linie trennt Behalten und Wegwerfen
let lauf = 0; const HOEHEN = (w => Array.from({ length: 211 }, () => min(97, 3 + 2.6 / (w() ** .8 + .02))))(P.zufall(77));
export function sieb(x, f, { g, dt }) {
  feld(x, f); const l = f.x + 44, r = f.x + f.w - 14, o = f.y + 78, u = f.y + f.h - 84, H = e => u - e / 100 * (u - o), n = max(16, floor((r - l) / 15)), b = (r - l) / n, rate = P.bleibt(g), platz = rate <= P.SPEICHER, da = g <= P.HIGGS_PHOTON;
  text(x, `40${NB}Millionen Zusammenstöße pro Sekunde`, f.x + 14, f.y + 24, { f: '#fff', s: 18, g: 600 }); text(x, `Platz ist nur für 3000. Welche behältst du?`, f.x + 14, f.y + 45); text(x, 'Energie in GeV', f.x + 14, f.y + 66, { s: 15 });
  x.lineWidth = 1; for (const e of [0, 50, 100]) { x.strokeStyle = e ? '#24366f' : '#7f95cf'; x.beginPath(); x.moveTo(l, H(e)); x.lineTo(r, H(e)); x.stroke(); text(x, e, l - 6, H(e) + 5, { a: 'right', s: 15 }); }
  lauf += dt * .9; const erster = floor(lauf); let schild = null; x.save(); x.beginPath(); x.rect(l, o - 24, r - l, u - o + 24); x.clip();
  for (let i = erster; i <= erster + n; i++) { const h = i % (n - 3) === floor(n * .55), e = h ? P.HIGGS_PHOTON : HOEHEN[i % HOEHEN.length], X = l + (i - lauf) * b, bleibt = e >= g; x.fillStyle = h ? (bleibt ? '#c5a8ff' : '#ff8d7a') : bleibt ? '#7ff0a8' : '#5a6a9c'; x.globalAlpha = bleibt || h ? 1 : .6; x.fillRect(X + 1.5, H(e), b - 3, u - H(e)); if (h && (!schild || abs(X - (l + r) / 2) < abs(schild - (l + r) / 2))) schild = X + b / 2; } x.globalAlpha = 1; x.restore();
  x.strokeStyle = '#ffc52e'; x.lineWidth = 3; x.setLineDash([10, 6]); x.beginPath(); x.moveTo(l, H(g)); x.lineTo(r, H(g)); x.stroke(); x.setLineDash([]);
  if (schild) { const t = 'Higgs-Teilchen'; x.font = S(17, 600); const w = x.measureText(t).width + 14, X = max(l + w / 2, min(r - w / 2, schild)), Y = H(P.HIGGS_PHOTON) - 30; x.fillStyle = '#091130'; x.beginPath(); x.roundRect(X - w / 2, Y, w, 24, 7); x.fill(); text(x, t, X, Y + 18, { f: da ? '#c5a8ff' : '#ff8d7a', s: 17, a: 'center', g: 600 }); }
  const m = (f.x + 14 + r) / 2; [[f.x + 14, platz, 'Speicher', platz ? 'reicht' : 'läuft über'], [m + 5, da, 'Higgs-Teilchen', da ? 'behalten' : 'weggeworfen']].forEach(([X, gut, a, c]) => {
    const w = m - 5 - f.x - 14, Y = u + 22, F = gut ? '#7ff0a8' : '#ff8d7a'; x.fillStyle = '#16224e'; x.strokeStyle = F; x.lineWidth = 2; x.beginPath(); x.roundRect(X, Y, w, 50, 9); x.fill(); x.stroke(); text(x, a, X + 12, Y + 20, { s: 16 }); text(x, c, X + 12, Y + 41, { f: F, s: 20, g: 700 });
    x.lineWidth = 4; x.beginPath(); const Z = X + w - 24, V = Y + 25; if (gut) { x.moveTo(Z - 9, V); x.lineTo(Z - 2, V + 7); x.lineTo(Z + 10, V - 8); } else { x.moveTo(Z - 7, V - 7); x.lineTo(Z + 7, V + 7); x.moveTo(Z + 7, V - 7); x.lineTo(Z - 7, V + 7); } x.stroke(); });
}
// Higgs: oben alle Photonenpaare, unten dasselbe ohne den glatten Hang
export function higgs(x, f, { los, k, fertig, wer }) {
  feld(x, f); const l = f.x + 46, r = f.x + f.w - 12, h = f.h - 92, o1 = f.y + 52, u1 = o1 + h * .36, o2 = u1 + 36, u2 = f.y + f.h - 30, b = (r - l) / P.H.zahl, X = m => l + (m - P.H.von) * b, t = floor(k * P.H.teile + 1e-6), anteil = t / P.H.teile, n = los.map(q => q[t]), y1 = max(8, ...n) * 1.12, y2 = max(9, sqrt(P.erwartet[0] * anteil) * 3.7), mitte = o2 + (u2 - o2) * .64, s2 = (mitte - o2) / y2;
  text(x, `Paare aus zwei Photonen, ${wer}`, f.x + 14, f.y + 24, { f: '#fff', s: 18, g: 600 }); text(x, 'Anzahl je 1 GeV', f.x + 14, f.y + 44, { s: 15 }); x.lineWidth = 1; x.strokeStyle = '#7f95cf'; x.beginPath(); x.moveTo(l, o1); x.lineTo(l, u1); x.lineTo(r, u1); x.moveTo(l, o2); x.lineTo(l, u2); x.stroke(); text(x, zahl(y1 / 1.12), l - 5, o1 + 8, { a: 'right', s: 14 }); text(x, 0, l - 5, u1 + 4, { a: 'right', s: 14 });
  x.strokeStyle = '#ffc52e'; x.lineWidth = 2; x.beginPath(); P.erwartet.forEach((e, i) => x.lineTo(l + (i + .5) * b, u1 - e * anteil / y1 * (u1 - o1))); x.stroke(); n.forEach((c, i) => punkt(x, l + (i + .5) * b, u1 - c / y1 * (u1 - o1), 2.2, '#fff'));
  text(x, 'Dasselbe ohne die gelbe Linie:', f.x + 14, o2 - 9, { s: 16 }); x.fillStyle = '#ffffff1c'; x.beginPath(); P.erwartet.forEach((e, i) => x.lineTo(l + (i + .5) * b, mitte - sqrt(e * anteil) * s2)); for (let i = P.H.zahl - 1; i >= 0; i--) x.lineTo(l + (i + .5) * b, mitte + sqrt(P.erwartet[i] * anteil) * s2); x.fill(); x.strokeStyle = '#ffc52e'; x.beginPath(); x.moveTo(l, mitte); x.lineTo(r, mitte); x.stroke(); text(x, 0, l - 5, mitte + 5, { a: 'right', s: 14 });
  const da = fertig && k > .3; n.forEach((c, i) => { const d = c - P.erwartet[i] * anteil, X0 = l + (i + .5) * b, z = da && abs(P.H.von + i + .5 - P.H.masse) < 2.6; x.fillStyle = z ? '#7ff0a8' : '#dfe8ff'; x.globalAlpha = z ? 1 : .8; const y = max(o2, min(u2, mitte - d * s2)); x.fillRect(X0 - b * .36, min(y, mitte), b * .72, max(1, abs(y - mitte))); x.globalAlpha = 1; });
  for (const m of [110, 120, 130, 140, 150, 160]) text(x, m, X(m), f.y + f.h - 10, { a: m === 160 ? 'right' : 'center', s: 15 }); text(x, 'GeV', l - 5, f.y + f.h - 10, { a: 'right', s: 15 }); if (da) text(x, `Higgs, 125${NB}GeV`, X(130), o2 + 17, { f: '#7ff0a8', s: 19, g: 600 });
  if (!t) text(x, 'Noch keine Daten', (l + r) / 2, (o1 + u1) / 2, { a: 'center', s: 18 });
}
export function zellen(x, X, Y, werte, ziel, k = 1) {                            // Messzellen der Blei-Schicht mit Zahlen zum Nachrechnen
  const a = 25; x.globalAlpha = k; x.strokeStyle = '#b79bff'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X, Y); x.lineTo(ziel.x, ziel.y); x.stroke(); werte.forEach((w, i) => { const q = X + (i % 3 - 1.5) * a, p = Y + (floor(i / 3) - 1.5) * a, t = min(1, w / 30); x.fillStyle = `rgb(${round(36 + 170 * t)},${round(24 + 150 * t)},${round(92 + 163 * t)})`; x.fillRect(q, p, a - 1.5, a - 1.5); text(x, w, q + a / 2 - .5, p + a * .68, { a: 'center', f: t > .6 ? '#140b30' : '#fff', s: 16, g: 600 }); });
  const s = `${werte.reduce((a, b) => a + b)}${NB}GeV`; x.fillStyle = '#091130e6'; x.beginPath(); x.roundRect(X - 38, Y + 1.5 * a + 2, 75, 25, 7); x.fill(); text(x, s, X, Y + 1.5 * a + 21, { a: 'center', f: '#ffc52e', s: 22, g: 700 }); x.globalAlpha = 1;
}
