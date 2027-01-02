// Das Bild der Station: Jedes gelesene Wort hinterlässt ein Licht. Beim Nachsehen bekommen die Lichter ihre Wörter zurück, und die Lücke in der Mitte füllt sich.
import { licht } from './licht.js';
const { sin, cos, min, max, exp, PI } = Math, klemm = (x, a = 0, b = 1) => min(b, max(a, x)), weich = x => x * x * (3 - 2 * x);
const ORT = [[-.5, -.93], [.46, -.9], [-.92, -.57], [.02, -.6], [.93, -.53], [-.86, -.13], [.9, -.08], [-.9, .33], [.88, .38], [-.5, .68], [.44, .74], [-.04, 1]];      // zwölf Plätze rund um die leere Mitte
const TRAUM = ['Brücke', 'Lampe', 'Mittwoch', 'Apfel', 'Treppe', 'Geige', 'Papier', 'Garten', 'Löffel', 'Brief', 'Turm', 'Katze'];
export const B = { art: 'start', liste: null, n: 0, flug: null, namen: 0, an: Array(12).fill(0), mitte: 0, funken: [], zeit: 0, sicht: 1, farbe: [255, 226, 180] };
const ziel = { namen: 0, mitte: 0, sicht: 1 }, ist = { start: 1, sterne: 0 };
export function leer(liste) { Object.assign(B, { art: 'lesen', liste, n: 0, flug: null, namen: 0, mitte: 0, funken: [], an: Array(12).fill(0) }); ziel.namen = ziel.mitte = 0; }
export function netz(liste, mitNamen = true) { Object.assign(B, { art: 'netz', liste, n: 12, flug: null, funken: [] }); ziel.namen = mitNamen ? 1 : 0; }
export function wecke(i) { if (B.an[i]) return false; B.an[i] = .01; B.funken.push({ i, t: 0 }); return true; }
export const zeigNetz = x => { ziel.sicht = x; };      // 0: Lichter aus, damit Text darüber gut zu lesen ist
export const geweckt = () => B.an.filter(x => x).length;
export function stellMitte(x) { ziel.mitte = x; B.mitte = x; }
function masse(F) { return { x: F.x + F.w / 2, y: F.y + F.h / 2, rx: min(F.w / 2 - 44, 350), ry: min(F.h / 2 - 24, 290) }; }
const platz = (m, i) => [m.x + ORT[i][0] * m.rx, m.y + ORT[i][1] * m.ry];
const bogen = (m, i, t) => { const [x, y] = platz(m, i), dx = m.x - x, dy = m.y - y, kx = x + dx * .5 - dy * .16, ky = y + dy * .5 + dx * .16, u = 1 - t; return [u * u * x + 2 * u * t * kx + t * t * m.x, u * u * y + 2 * u * t * ky + t * t * m.y]; };
let M = null; export function treffer(x, y) { if (!M || B.art !== 'netz') return -1; let b = -1, n = 52; for (let i = 0; i < 12; i++) { const [a, c] = platz(M, i), d = Math.hypot((a - x) * .75, c - 8 - y); if (d < n) { n = d; b = i; } } return b; }
export function male(c, F, w, h) {
  const m = M = masse(F), [r, g, b] = B.farbe, t = B.zeit; c.textAlign = 'center'; c.textBaseline = 'middle';
  { const v = c.createRadialGradient(m.x, m.y, 0, m.x, m.y, max(m.rx, m.ry) * 1.7); v.addColorStop(0, `rgba(${r},${g},${b},${.1 + B.mitte * .16})`); v.addColorStop(1, `rgba(${r},${g},${b},0)`); c.fillStyle = v; c.fillRect(0, 0, w, h); }
  if (ist.start > .01) for (let i = 0; i < TRAUM.length; i++) {                  // Startbild: Wörter treiben langsam aus der Tiefe heran
    const z = ((t * .028 + (i * 5 % 12) / 12) % 1), q = .74 + z * .3, a = weich(klemm(z * 4)) * weich(klemm((1 - z) * 5)) * ist.start, x = m.x + ORT[i][0] * m.rx * q, y = m.y + ORT[i][1] * m.ry * q;
    c.globalAlpha = a * (.18 + z * .8); c.fillStyle = '#ffedd2'; c.font = `600 ${(15 + z * 21) * (m.rx > 220 ? 1.35 : 1)}px "Barlow Condensed",sans-serif`; c.fillText(TRAUM[i], x, y); }
  c.globalAlpha = 1; if (!B.liste || B.sicht < .01) return;
  const L = licht(), punkt = (x, y, q, a) => { c.globalCompositeOperation = 'lighter'; c.globalAlpha = min(1, a) * B.sicht; c.drawImage(L, x - q, y - q, q * 2, q * 2); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; };
  if (B.art === 'netz') for (let i = 0; i < 12; i++) if (B.an[i] > 0) { const e = klemm(B.an[i]); c.beginPath(); for (let k = 0; k <= 22; k++) { const [x, y] = bogen(m, i, e * k / 22 * .86); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = `rgba(${r},${g},${b},${.5 * B.sicht})`; c.lineWidth = 1.6; c.stroke(); }
  for (let i = 0; i < B.n; i++) { let [x, y] = platz(m, i), e = 1; if (B.flug?.i === i) { e = weich(klemm(B.flug.t / .7)); x = m.x + (x - m.x) * e; y = m.y + (y - m.y) * e; } const f = .86 + .14 * sin(t * 1.3 + i * 2.1), hell = B.an[i] > 0 ? 1.25 : 1; punkt(x, y, 17 * hell * f, .5 + .4 * e); }
  for (const f of B.funken) { const [x, y] = bogen(m, f.i, weich(klemm(f.t)) * .86); punkt(x, y, 26, 1); }
  if (B.namen > .01) { c.font = `600 ${m.rx > 220 ? 25 : 20}px "Barlow Condensed",sans-serif`; for (let i = 0; i < 12; i++) { const [x, y] = platz(m, i), v = weich(klemm(B.namen * 2.2 - i * .1)), d = c.measureText(B.liste.woerter[i]).width / 2 + 5; c.globalAlpha = v * B.sicht; c.fillStyle = B.an[i] > 0 ? `rgb(${r},${g},${b})` : '#fff'; c.fillText(B.liste.woerter[i], min(F.x + F.w - d, max(F.x + d, x)), y - 17); } c.globalAlpha = 1; }
  if (B.mitte > .01 && B.art === 'netz') { const q = m.rx > 220 ? 84 : 58; punkt(m.x, m.y, q * 2.4, B.mitte * .5); c.globalAlpha = weich(B.mitte) * B.sicht; c.shadowColor = `rgb(${r},${g},${b})`; c.shadowBlur = 26; c.fillStyle = '#fff'; c.font = `700 ${q}px "Barlow Condensed",sans-serif`; c.fillText(B.liste.fehlt, m.x, m.y + 3); c.shadowBlur = 0; c.globalAlpha = 1; }
}
male.takt = dt => {
  B.zeit += dt; const k = 1 - exp(-dt * 2.6); ist.start += ((B.art === 'start' ? 1 : 0) - ist.start) * k * 1.4; B.namen += (ziel.namen - B.namen) * k; B.mitte += (ziel.mitte - B.mitte) * k; B.sicht += (ziel.sicht - B.sicht) * k * 1.6; if (B.flug) B.flug.t += dt;
  const f = B.art === 'netz' && ziel.namen ? B.liste.farbe : [255, 226, 180]; B.farbe = B.farbe.map((x, i) => x + (f[i] - x) * k); for (let i = 0; i < 12; i++) if (B.an[i]) B.an[i] = min(1, B.an[i] + dt * 1.25);
  for (const x of B.funken) x.t += dt * 1.25; const da = B.funken.filter(x => x.t >= 1).length; if (da) { B.funken = B.funken.filter(x => x.t < 1); ziel.mitte = klemm(ziel.mitte + da * .2); }
};
