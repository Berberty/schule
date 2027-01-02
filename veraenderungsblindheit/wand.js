// Museumswand mit einem gerahmten Bild. Die Wandfarbe ändert sich so langsam, dass es kaum jemand merkt.
import { GRAU } from './bilder.js';
const { min, max, PI, round, sin } = Math, mix = (a, b, t) => a + (b - a) * t, flaeche = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = round(w); cv.height = round(h); f(cv.getContext('2d'), cv.width, cv.height); return cv; }, zufall = n => () => (n = (n * 16807) % 2147483647) / 2147483647;
const GRUEN = [44, 86, 76], ROT = [122, 48, 50]; export const farbe = t => `rgb(${GRUEN.map((g, i) => round(mix(g, ROT[i], t) * 10) / 10).join(' ')})`, B = { x: 0, y: 0, s: 1, klein: 1 };
let putz = null, putzFuer = '', rahmen = null, skaliert = new WeakMap();
// Licht, Schatten und Struktur der Wand ohne Farbe, liegt über der Farbfläche
function licht(w, h) {
  const k = w + 'x' + h; if (putzFuer === k) return putz; putzFuer = k; return putz = flaeche(w, h, c => {
    const z = zufall(23); for (let i = 0; i < w * h / 260; i++) { const x = z() * w, y = z() * h, r = 1.5 + z() * 9; c.globalAlpha = .015 + z() * .03; c.fillStyle = z() < .5 ? '#000' : '#fff'; c.beginPath(); c.ellipse(x, y, r * 1.8, r * .5, z() * 3, 0, 2 * PI); c.fill(); } c.globalAlpha = 1;
    const q = max(w, h), o = c.createRadialGradient(w / 2, h * .02, 0, w / 2, h * .1, q * .62); o.addColorStop(0, 'rgba(255,232,190,.5)'); o.addColorStop(.35, 'rgba(255,224,176,.2)'); o.addColorStop(1, 'rgba(255,214,160,0)'); c.fillStyle = o; c.fillRect(0, 0, w, h);
    const v = c.createRadialGradient(w / 2, h * .36, q * .22, w / 2, h * .42, q * .74); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.66)'); c.fillStyle = v; c.fillRect(0, 0, w, h); });
}
// Nussbaumrahmen mit goldener Innenleiste, Öffnung 1000 Punkte breit
const RA = 46, LE = 9, SCH = 70, E = 1000;
function holzrahmen() {
  return rahmen ||= flaeche(E + 2 * (RA + SCH), E + 2 * (RA + SCH), c => {
    const a = SCH, b = SCH + RA, e = SCH + RA * 2 + E, i = e - RA; c.save(); c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 46; c.shadowOffsetY = 26; c.fillStyle = '#1d0f07'; c.beginPath(); c.rect(a, a, e - a, e - a); c.rect(b, b, i - b, i - b); c.fill('evenodd'); c.restore(); c.clearRect(b, b, i - b, i - b); const z = zufall(5);
    const seite = (q, x0, y0, x1, y1, hell, quer) => { c.save(); c.beginPath(); q.forEach(([x, y], n) => n ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip(); const g = c.createLinearGradient(x0, y0, x1, y1), f = k => `rgb(${150 * k * hell | 0},${92 * k * hell | 0},${54 * k * hell | 0})`; g.addColorStop(0, f(.34)); g.addColorStop(.14, f(1.02)); g.addColorStop(.3, f(.72)); g.addColorStop(.62, f(.5)); g.addColorStop(.8, f(.28)); g.addColorStop(1, f(.2)); c.fillStyle = g; c.fillRect(0, 0, e + SCH, e + SCH);
      for (let n = 0; n < 34; n++) { const s = (quer ? min(y0, y1) : min(x0, x1)) + z() * RA, p = z() * 6, am = 1 + z() * 3; c.beginPath(); for (let t = a; t <= e; t += 20) quer ? c.lineTo(t, s + am * sin(t * .011 + p)) : c.lineTo(s + am * sin(t * .011 + p), t); c.strokeStyle = z() < .65 ? `rgba(20,8,2,${.1 + z() * .25})` : `rgba(255,210,160,${.04 + z() * .1})`; c.lineWidth = .8 + z() * 1.8; c.stroke(); } c.restore(); };
    seite([[a, a], [e, a], [i, b], [b, b]], 0, a, 0, b, 1.12, true); seite([[a, e], [e, e], [i, i], [b, i]], 0, e, 0, i, .72, true); seite([[a, a], [b, b], [b, i], [a, e]], a, 0, b, 0, .95); seite([[e, a], [i, b], [i, i], [e, e]], e, 0, i, 0, .8);
    for (const [x0, y0, x1, y1, o, u] of [[b, b, i, b + LE, 1, 1], [b, i - LE, i, i, .9, 1], [b, b, b + LE, i, .8, 0], [i - LE, b, i, i, .9, 0]]) { const g = u ? c.createLinearGradient(0, y0, 0, y1) : c.createLinearGradient(x0, 0, x1, 0), f = (r, s, t) => `rgb(${r * o | 0},${s * o | 0},${t * o | 0})`; g.addColorStop(0, f(120, 84, 30)); g.addColorStop(.4, f(246, 214, 138)); g.addColorStop(1, f(140, 100, 40)); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0); } });
}
// Lage des Bildes in der freien Fläche
export function lage(F) { const rand = 1 + 2 * (RA + LE + 6) / (E - 2 * LE), s = min(F.w - 8, F.h - 8) / rand * B.klein; B.s = s; B.x = mix(F.x + (F.w - s) / 2, F.x + F.w - 4 - s * (rand + 1) / 2, F.x > 40 ? max(0, B.klein - .7) / .3 : 0);      // flach im Querformat: nach rechts, links liegen die Knöpfe
  B.y = F.y + (F.h - s) / 2; return B; }
// auf die Zielgröße vorverkleinert, damit das Wechseln nichts kostet
function passend(bild, px, ruhig) { if (!ruhig || px >= bild.width) return bild; const q = skaliert.get(bild); if (q && q.width === px) return q; const cv = flaeche(px, px, c => { c.imageSmoothingQuality = 'high'; c.drawImage(bild, 0, 0, px, px); }); skaliert.set(bild, cv); return cv; }
let altS = 0, ruhe = 0;
// bild: Fläche oder null (Grau des Lidschlags). naht: 0 bis 1, so weit ist links die Farbe vom Anfang aufgezogen
export function zeichne(c, F, w, h, { ton, bild, zweites = null, misch = 0, blende = 0, naht = 0, inhalt = null }) {
  lage(F); c.fillStyle = farbe(ton); c.fillRect(0, 0, w, h); if (naht > 0) { c.fillStyle = farbe(0); c.fillRect(0, 0, (B.x + B.s / 2) * naht, h); } c.drawImage(licht(w, h), 0, 0, w, h); if (naht > 0) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect((B.x + B.s / 2) * naht - .75, 0, 1.5, h); }
  const { x, y, s } = B, d = c.getTransform().a, k = s / (E - 2 * LE); ruhe = Math.abs(s - altS) < .01 ? ruhe + 1 : 0; altS = s; c.fillStyle = `rgb(${GRAU})`; c.fillRect(x, y, s, s); c.imageSmoothingQuality = 'medium';
  if (bild) c.drawImage(passend(bild, round(s * d), ruhe > 6), x, y, s, s); if (zweites && misch > 0) { c.globalAlpha = misch; c.drawImage(passend(zweites, round(s * d), ruhe > 6), x, y, s, s); c.globalAlpha = 1; } if (blende > 0) { c.fillStyle = `rgb(${GRAU} / ${blende})`; c.fillRect(x, y, s, s); } inhalt?.(c, x, y, s);
  const g = c.createLinearGradient(0, y, 0, y + s * .05); g.addColorStop(0, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x, y, s, s * .05); const q = (E + 2 * (RA + SCH)) * k; c.drawImage(passend(holzrahmen(), round(q * d), ruhe > 6), x - (RA + SCH + LE) * k, y - (RA + SCH + LE) * k, q, q);
}
export function schrift(c, t, x, y, q = 22, f = '#fff') { c.font = `700 ${q}px "Barlow Condensed",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 6; c.fillStyle = f; c.fillText(t, x, y); c.shadowBlur = 0; c.shadowColor = 'transparent'; }
