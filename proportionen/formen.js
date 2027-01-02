// Freies Formen wie mit dem Daumen: Tupfer aus Ton, die an Rumpf, Armen und Beinen haften und jede Haltung mitmachen. Nur Rechnung. Gespeichert in Körpergrößen, damit sie beim Wachsen mitwachsen.
import { Vector3 } from '../saturn-v/lib/three.module.min.js';
import { abst } from './haut.js';
import { rahmen, laenge } from './figur.js';
const { min, max, abs, hypot } = Math, klemme = (x, a, b) => min(b, max(a, x));
// An welchem Glied liegt der Punkt? Die Figur steht dabei ruhig. Hände, Füße, Hals und Schritt bleiben, wie sie sind
function glied(J, P, q, sperre) {
  const l = J.l, m = l.m, u = .1, n = q.x > 0 ? 'l' : 'r'; for (const [x, y, z, r] of sperre) if (hypot(q.x - x, q.y - y, q.z - z) < r) return null; if (abs(q.x) < .8 * m && q.y > l.schritt * u - 1 * m && q.y < l.schritt * u + 1.3 * m) return null;
  let a = 9, c = 9; for (const p of P) { const d = abst(p, q.x, q.y, q.z); if (p.g === 'a') a = min(a, d); else c = min(c, d); }
  if (a < c) { const A = J.arm[n], w = q.clone().sub(A.S).dot(A.E.clone().sub(A.S).normalize()), v = q.clone().sub(A.E).dot(A.W.clone().sub(A.E).normalize()); return w < l.oberarm * u ? ['o' + n, J.k.armu] : v < l.unterarm * u * .94 ? ['u' + n, J.k.elleu] : null; }
  if (q.y < l.knoech * u * 1.5) return null; if (q.y < l.schritt * u + .25 * m) return q.y > l.knie * u ? ['O' + n, J.k.schenku] : ['U' + n, J.k.wadeu]; return [q.y < (l.huefte + l.T) / 2 * u ? 'P' : q.y < (l.T + l.B) / 2 * u ? 'T' : 'B', J.k.tailleb * 3];
}
export function tupfe(f, J, P, q, r, art, beide, sperre = []) {
  const m = J.l.m, b = f.b ||= [], ort = e => { const R = rahmen(J, e.g); return new Vector3(e.p[0] * m, e.p[1] * laenge(J, e.g), e.p[2] * m).applyQuaternion(R.q).add(R.o); }; let getan = false;
  for (const s of beide ? [1, -1] : [1]) {
    const x = q.clone(); x.x *= s; if (s < 0 && abs(x.x) < .12 * r) continue; const G = glied(J, P, x, sperre); if (!G) continue;
    if (art === 'glatt') { for (const e of b) if (ort(e).distanceTo(x) < r) { e.a *= .82; getan = true; } f.b = b.filter(e => abs(e.a) > .002); continue; }
    const auf = art === 'auf', grenze = min(.45 * r, auf ? 9 : .36 * G[1] / 62.8), da = (auf ? -1 : 1) * .03 * r; let summe = 0, nah = null, nd = .42 * r; for (const e of b) { const d = ort(e).distanceTo(x), R = e.r * m, w = 1 - (d / R) ** 2; if (w > 0) summe += e.a * m * w * w; if (e.g === G[0] && d < nd && abs(R - r) < .3 * r) { nd = d; nah = e; } }
    if (auf ? summe < -grenze : summe > grenze) continue; getan = true; if (nah) { nah.a += da / m; continue; } if (b.length > 320) continue;
    const R = rahmen(J, G[0]), p = x.sub(R.o).applyQuaternion(R.q.clone().invert()); b.push({ g: G[0], p: [p.x / m, p.y / laenge(J, G[0]), p.z / m].map(v => +v.toFixed(4)), r: +(r / m).toFixed(3), a: da / m });
  } return getan;
}
