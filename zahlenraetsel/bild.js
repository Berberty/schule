// Zwei Kreise: außen alles, was die echte Regel erlaubt, innen die eigene Vermutung. Danach 29 Lichter für die 29 Studierenden von 1960.
import { punkt } from './licht.js';
const { min, max, cos, sin, PI, exp, sqrt } = Math, klemm = (x, a = 0, b = 1) => min(b, max(a, x)), weich = x => x * x * (3 - 2 * x);
export const B = { art: 'schloss', versuche: [], innen: ['', ''], t: 0, glanz: 0, zeit: 0 };
export function bild(art, daten) { if (B.art !== art || daten) B.t = 0; B.art = art; Object.assign(B, daten); }
const schrift = (c, q, fett = 600) => { c.font = `${fett} ${q}px "Barlow Condensed",sans-serif`; };
function kreise(c, F) {
  const gross = F.w > 560, x = F.x + F.w / 2, y = F.y + F.h / 2, rx = min(F.w / 2 - 10, 330), ry = min(F.h / 2 - 34, 270), q = gross ? 24 : 17, e1 = weich(klemm(B.t * 1.4)), e2 = weich(klemm(B.t * 1.4 - .6)), iy = y + ry * .33, irx = rx * .8, iry = ry * .56;
  const oval = (x, y, a, b, farbe, fuell, e) => { c.beginPath(); c.ellipse(x, y, a * (.9 + .1 * e), b * (.9 + .1 * e), 0, 0, 2 * PI); c.globalAlpha = e; c.fillStyle = fuell; c.fill(); c.strokeStyle = farbe; c.lineWidth = 2.5; c.stroke(); c.globalAlpha = 1; };
  oval(x, y, rx, ry, '#7ff0a8', '#7ff0a814', e2); oval(x, iy, irx, iry, '#9fd0ff', '#9fd0ff1f', e1); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.globalAlpha = e2; c.fillStyle = '#7ff0a8'; schrift(c, q + 3, 700); c.fillText('Die echte Regel', x, y - ry + q * 1.5); c.fillStyle = '#e9fff1'; schrift(c, q); c.fillText('jede Zahl größer als die davor', x, y - ry + q * 2.8); c.globalAlpha = e1; c.fillStyle = '#9fd0ff'; schrift(c, q + 1, 700); c.fillText(B.innen[0], x, iy - iry + q * 1.5); c.fillStyle = '#eaf4ff'; schrift(c, q); c.fillText(B.innen[1], x, iy - iry + q * 2.8); c.globalAlpha = 1;
  const platz = { innen: [[-.5, .13], [0, .13], [.5, .13], [-.27, .47], [.27, .47], [0, .78]], ring: [[0, -.4], [-.48, -.42], [.48, -.42], [-.77, -.2], [.77, -.2]], aussen: [[-.82, .96], [.82, .96], [.82, -.93], [-.82, -.93]] }, n = { innen: 0, ring: 0, aussen: 0 };
  B.versuche.forEach((v, i) => { const k = n[v.wo]++, p = platz[v.wo][k]; if (!p) return; const e = weich(klemm(B.t * 1.6 - 1.4 - i * .22)), px = v.wo === 'innen' ? x + p[0] * irx : x + p[0] * rx, py = v.wo === 'innen' ? iy + p[1] * iry : y + p[1] * (v.wo === 'aussen' ? ry + 14 : ry), farbe = v.wo === 'innen' ? '#fff' : v.wo === 'ring' ? '#ffc52e' : '#ff8d7a'; if (v.wo === 'ring') punkt(c, px, py, q * 3, e * .5); c.globalAlpha = e; c.fillStyle = farbe; schrift(c, v.wo === 'ring' ? q + 5 : q + 1, 700); c.fillText(v.z.join(' · '), px, py); c.globalAlpha = 1; });
}
function lichter(c, F) { const gross = F.w > 560, x = F.x + F.w / 2, y = F.y + F.h / 2, s = min(F.w / 7.2, F.h / 6.4, 82); for (let i = 0; i < 29; i++) { const r = i / 6 | 0, k = i % 6, z = r === 4 ? 5 : 6, px = x + (k - (z - 1) / 2) * s, py = y + (r - 2) * s, an = [3, 8, 13, 17, 22, 26].includes(i), e = weich(klemm(B.t * 2 - i * .05)), h = an ? weich(klemm(B.t * 1.5 - 1.6)) : 0; c.beginPath(); c.arc(px, py, s * .15, 0, 2 * PI); c.fillStyle = an && h > .5 ? '#fff3d8' : '#5a6588'; c.globalAlpha = e; c.fill(); c.globalAlpha = 1; if (h) punkt(c, px, py, s * .72 * (1 + .05 * sin(B.zeit * 1.6 + i)), h); } }
export function male(c, F, w, h) {
  const x = F.x + F.w / 2, y = F.y + F.h / 2, [r, g, b] = B.glanz > .02 ? [127 + 90 * (1 - B.glanz), 240, 168] : [255, 226, 180], v = c.createRadialGradient(x, y, 0, x, y, max(F.w, F.h) * .75); v.addColorStop(0, `rgba(${r},${g},${b},${.11 + B.glanz * .1})`); v.addColorStop(1, `rgba(${r},${g},${b},0)`); c.fillStyle = v; c.fillRect(0, 0, w, h);
  if (B.art === 'kreise') kreise(c, F); if (B.art === 'lichter') lichter(c, F);
}
