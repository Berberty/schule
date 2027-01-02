// Hintergrund und zweimal hundert Lichter: wie viel vom Text nach fünf Minuten und nach einer Woche noch da ist (Roediger und Karpicke 2006, zweiter Versuch).
import { punkt } from './licht.js';
const { min, max, PI, exp } = Math, klemm = (x, a = 0, b = 1) => min(b, max(a, x)), weich = x => x * x * (3 - 2 * x);
export const B = { art: '', t: 0, woche: 0, ziel: 0, zeit: 0 }, WERTE = { lesen: [83, 40], fragen: [71, 61] };
export function bild(art, ziel = 0) { if (B.art !== art) { B.t = 0; B.woche = ziel; } B.art = art; B.ziel = ziel; }
// Reihenfolge des Verlöschens: gleichmäßig verteilt, damit keine Flecken oder Ziffern entstehen
const rang = k => { const w = i => ((i % 10 + k) * .7548777 + (i / 10 | 0) * .5698403) % 1, r = []; [...Array(100).keys()].sort((a, b) => w(a) - w(b)).forEach((i, n) => { r[i] = n; }); return r; }, FELDER = [[rang(0), WERTE.lesen, ['4-mal', 'gelesen'], '#9fd0ff'], [rang(5), WERTE.fragen, ['1-mal gelesen,', '3-mal abgefragt'], '#ffc52e']];
function hundert(c, F) {
  // eng: hinter der Abschlusskarte stehen nur die Lichter, ohne Schrift
  const gross = F.w > 560, q = gross ? 25 : 18, eng = F.h < q * 4.6 + 110, rand = eng ? 0 : q * 4.6, s = min((F.w - 36) / 21.5, (F.h - rand) / 10, gross ? 27 : 30), b = s * 10, luecke = min(F.w - 24 - 2 * b, s * 2.4), y0 = F.y + (F.h - b - rand) / 2 + (eng ? 0 : q * 2.6); c.textAlign = 'center'; c.textBaseline = 'middle';
  FELDER.forEach(([r, [v, n], [o, u], farbe], k) => {
    const x0 = F.x + F.w / 2 + (k ? luecke / 2 : -luecke / 2 - b), e = weich(klemm(B.t * 1.5 - k * .5)); c.globalAlpha = eng ? 0 : e; c.fillStyle = farbe; c.font = `600 ${q}px "Barlow Condensed",sans-serif`; c.fillText(o, x0 + b / 2, y0 - q * 2); c.fillText(u, x0 + b / 2, y0 - q * .9); let an = 0;
    for (let i = 0; i < 100; i++) { const px = x0 + (i % 10 + .5) * s, py = y0 + ((i / 10 | 0) + .5) * s, h = r[i] < n ? 1 : r[i] < v ? 1 - weich(klemm(B.woche * 1.35 - (v - 1 - r[i]) / (v - n) * 1.05, 0, .3) / .3) : 0; if (h > .5) an++; c.globalAlpha = e; c.beginPath(); c.arc(px, py, s * (.17 + h * .07), 0, 2 * PI); c.fillStyle = h > .5 ? (k ? '#ffe6a8' : '#dcecff') : '#3d4767'; c.fill(); if (h) punkt(c, px, py, s * .95, h * .5 * e); }
    c.globalAlpha = eng ? 0 : e; c.fillStyle = '#fff'; c.font = `700 ${q * 1.9}px "Barlow Condensed",sans-serif`; c.fillText(`${an} %`, x0 + b / 2, y0 + b + q * 1.15); c.globalAlpha = 1; });
}
export function male(c, F, w, h) { const x = F.x + F.w / 2, y = F.y + F.h / 2, v = c.createRadialGradient(x, y, 0, x, y, max(F.w, F.h) * .75); v.addColorStop(0, 'rgba(190,208,255,.13)'); v.addColorStop(1, 'rgba(190,208,255,0)'); c.fillStyle = v; c.fillRect(0, 0, w, h); if (B.art === 'hundert') hundert(c, F); }
male.takt = dt => { B.zeit += dt; B.t += dt; B.woche += Math.sign(B.ziel - B.woche) * min(Math.abs(B.ziel - B.woche), dt / 2.6); };
