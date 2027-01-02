// Schrank mit sechs Fächern und Türen, Tisch zum Tauschen. Die Maße stammen aus bilder/szenen.py (Fach, Kippwinkel der Kamera)
import { ORT, bild, hinter, lage } from './bildraum.js';
const { min, max, sin, cos, PI, round } = Math, FB = .21, FH = .19, TIEF = .15, W = .016, KIPP = Math.atan2(.3, 2.05), M = 1440 / .93, G = 2 * FH + 3 * W, DING = .26, TM = 1645;      // M und TM: Bildpunkte je Meter im Schrank- und im Tischbild
export const TEMPO = 1.5;
Object.assign(ORT, { schrank: [720, 482, 1220, 800], tisch: [720, 512, 640, 430] });
const hoehe = (z, y) => 480 - (y * sin(KIPP) + (z - G / 2) * cos(KIPP)) * M;                     // Zeile im Schrankbild
// Fach i (0 bis 5, oben links zuerst) im Schrankbild: Öffnung an der Vorderkante, dazu Mitte des Dings auf dem Boden
const fach = i => { const s = i % 3 - 1, z = W + (i < 3 ? 1 : 0) * (FH + W), x = 720 + s * (FB + W) * M; return { x, links: x - FB / 2 * M, breit: FB * M, oben: hoehe(z + FH, -TIEF / 2), unten: hoehe(z, -TIEF / 2), boden: hoehe(z + .078, 0) }; };
export function fachAn(F, px, py) { const { k, x, y } = lage('schrank', F); for (let i = 0; i < 6; i++) { const f = fach(i); if (px > x + f.links * k && px < x + (f.links + f.breit) * k && py > y + f.oben * k && py < y + f.unten * k) return i; } return -1; }
export const fachMitte = (F, i) => { const { k, x, y } = lage('schrank', F), f = fach(i); return { x: x + f.x * k, y: y + (f.oben + f.unten) / 2 * k, b: f.breit * k, unten: y + f.unten * k }; };
// Tür aus schmalen Streifen: an der Außenseite angeschlagen, öffnet nach vorn. auf: 0 bis 1 (90 Grad)
function tuer(c, F, i, auf, mitte) {
  const { k, x, y } = lage('schrank', F), f = fach(i), rechts = i % 3 === 2, a = auf * PI / 2, D = f.breit * k * 9, hx = x + (rechts ? f.links + f.breit : f.links) * k, r = rechts ? -1 : 1, o = y + f.oben * k, u = y + f.unten * k, my = y + 482 * k, b = f.breit * k, N = 26; const p = t => { const s = D / (D - t * b * sin(a)), px = hx + r * t * b * cos(a); return { x: mitte + (px - mitte) * s, o: my + (o - my) * s, u: my + (u - my) * s }; };
  const A = p(0), Z = p(1), innen = (Z.x - A.x) * r < 0, q = bild(innen ? 'innen' : 'tuer'); if (!q) return; const dunkel = innen ? .12 + .3 * (rechts ? 1 : .35) : auf * .25, flach = Math.abs(Z.x - A.x);
  if (flach < .8) return; for (let n = 0; n < N; n++) { const l = p(n / N), m = p((n + 1) / N), xa = min(l.x, m.x), xb = max(l.x, m.x), sa = rechts ? 1 - (n + 1) / N : n / N; c.drawImage(q, sa * q.width, 0, q.width / N, q.height, xa - .3, (l.o + m.o) / 2, xb - xa + .6, (l.u + m.u - l.o - m.o) / 2); }
  if (dunkel > 0) { c.fillStyle = `rgba(10,6,2,${dunkel})`; c.beginPath(); c.moveTo(A.x, A.o); c.lineTo(Z.x, Z.o); c.lineTo(Z.x, Z.u); c.lineTo(A.x, A.u); c.fill(); }
  if (auf > .02) { const d = .014 / FB * b * sin(a); c.fillStyle = '#5b371c'; c.fillRect(min(Z.x, Z.x + r * d), Z.o, d, Z.u - Z.o); }                                             // Kante der Tür
}
// was(i): Name des Dings im Fach. auf[i]: 0 bis 1. Ding und Schatten bleiben in ihrem Fach
export function schrank(c, F, w, h, was, auf) {
  if (!hinter(c, 'schrank', F, w, h)) return false; const { k, x, y } = lage('schrank', F), s = DING * M * k;
  for (let i = 0; i < 6; i++) { const n = auf[i] > 0 && was(i), q = n && bild(n); if (!q) continue; const f = fach(i); c.save(); c.beginPath(); c.rect(x + f.links * k, y + f.oben * k, f.breit * k, (f.unten - f.oben) * k); c.clip(); c.drawImage(q, x + f.x * k - s / 2, y + f.boden * k - s / 2, s, s); c.restore(); }
  for (const i of [1, 0, 2, 4, 3, 5]) tuer(c, F, i, auf[i], x + 720 * k); return true;
}
// Ding auf dem Tisch. ort: -1 links, 1 rechts, dazwischen unterwegs. tief: 0 Mitte, 1 vorn, -1 hinten (größer und tiefer im Bild, wenn vorn)
export function aufTisch(c, F, n, ort, tief, a = 1) { const q = bild(n); if (!q || a <= 0) return; const { k, x, y } = lage('tisch', F), g = 1 / (1 - tief * .13), s = DING * TM * k * g, fuss = 610 + tief * (tief > 0 ? 62 : 44); c.globalAlpha = a; c.drawImage(q, x + (720 + ort * 163 * g) * k - s / 2, y + fuss * k - s * (.5 + .078 * cos(KIPP) / DING), s, s); c.globalAlpha = 1; }
export const tischStelle = (F, ort) => { const { k, x, y } = lage('tisch', F); return { x: x + (720 + ort * 163) * k, unten: y + 622 * k, k }; };
