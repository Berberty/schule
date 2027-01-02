// Felder aus je hundert Lichtern: von hundert Menschen oder Einzelheiten leuchten erst `v`, später `n`. Genutzt von Testeffekt und Gemischtes Üben.
import { punkt } from './licht.js';
const { min, PI } = Math, klemm = (x, a = 0, b = 1) => min(b, Math.max(a, x)), weich = x => x * x * (3 - 2 * x);
// Reihenfolge des Verlöschens: gleichmäßig verteilt, damit keine Flecken oder Ziffern entstehen
export const rang = k => { const w = i => ((i % 10 + k) * .7548777 + (i / 10 | 0) * .5698403) % 1, r = []; [...Array(100).keys()].sort((a, b) => w(a) - w(b)).forEach((i, n) => { r[i] = n; }); return r; };
// felder: [Reihenfolge, [vorher, nachher], [obere Zeile, untere Zeile], Farbe]. t: Sekunden seit dem Erscheinen. spaet: 0 bis 1. zahl(an, k): Aufschrift darunter
export function hundert(c, F, felder, t, spaet, zahl = an => `${an} %`) {
  const gross = F.w > 560, q = gross ? 25 : 18, eng = F.h < q * 4.6 + 110, rand = eng ? 0 : q * 4.6, N = felder.length, s = min((F.w - 36) / (10 * N + 1.5 * (N - 1)), (F.h - rand) / 10, gross ? 27 : 30), b = s * 10, luecke = min(F.w - 24 - N * b, s * 2.4), y0 = F.y + (F.h - b - rand) / 2 + (eng ? 0 : q * 2.6); c.textAlign = 'center'; c.textBaseline = 'middle';      // eng: hinter der Abschlusskarte nur die Lichter, ohne Schrift
  felder.forEach(([r, [v, n], [o, u], farbe], k) => {
    const x0 = F.x + F.w / 2 + (N === 1 ? -b / 2 : k ? luecke / 2 : -luecke / 2 - b), e = weich(klemm(t * 1.5 - k * .5)); c.globalAlpha = eng ? 0 : e; c.fillStyle = farbe; c.font = `600 ${q}px "Barlow Condensed",sans-serif`; c.fillText(o, x0 + b / 2, y0 - q * 2); c.fillText(u, x0 + b / 2, y0 - q * .9); let an = 0;
    for (let i = 0; i < 100; i++) { const px = x0 + (i % 10 + .5) * s, py = y0 + ((i / 10 | 0) + .5) * s, h = r[i] < n ? 1 : r[i] < v ? 1 - weich(klemm(spaet * 1.35 - (v - 1 - r[i]) / (v - n) * 1.05, 0, .3) / .3) : 0; if (h > .5) an++; c.globalAlpha = e; c.beginPath(); c.arc(px, py, s * (.17 + h * .07), 0, 2 * PI); c.fillStyle = h > .5 ? (k ? '#ffe6a8' : '#dcecff') : '#3d4767'; c.fill(); if (h) punkt(c, px, py, s * .95, h * .5 * e); }
    c.globalAlpha = eng ? 0 : e; c.fillStyle = '#fff'; c.font = `700 ${q * 1.9}px "Barlow Condensed",sans-serif`; c.fillText(zahl(an, k), x0 + b / 2, y0 + b + q * 1.15); c.globalAlpha = 1; });
}
