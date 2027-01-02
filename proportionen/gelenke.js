// Die Figur wie eine Gliederpuppe bewegen: Man zieht an Händen, Füßen, Knien, Ellbogen, Becken, Brust und Kopf. Gerechnet wird rückwärts aus dem Gerüst.
import { geruest, lot, V } from './skelett.js';
import { feld, ei } from './haut.js';
import { massen } from './masse.js';
const { min, max, hypot } = Math, klemme = (x, a, b) => min(b, max(a, x));
// je Anfasser: Ort und was er verstellt [Feld, Stelle, Schritt, von, bis]
const paar = (n, name) => ({
  ['hand' + n]: { n: name + ' Hand', o: J => J.arm[n].W.clone().addScaledVector(J.arm[n].hy, J.k.hand * .04), p: [0, 1, 2].map(i => ['h' + n, i, .01, -1, 1]) }, ['fuss' + n]: { n: name + 'r Fuß', o: J => J.bein[n].F.clone().add(V(0, 0, J.k.fuss * .03).applyQuaternion(J.bein[n].fq)), p: [['f' + n, 0, .01, -.45, .95], ['f' + n, 1, .01, 0, 1.25], ['f' + n, 2, .01, -.95, .95]] },
  ['knie' + n]: { n: name + 's Knie', klein: 1, o: J => J.bein[n].K.clone(), p: [['k' + n, null, 1, -75, 75]] }, ['elle' + n]: { n: name + 'r Ellbogen', klein: 1, o: J => J.arm[n].E.clone(), p: [['e' + n, null, 1, -95, 95]] } });
export const GELENKE = { ...paar('l', 'linke'), ...paar('r', 'rechte'), becken: { n: 'Becken', o: J => J.P.clone(), p: [['p', 0, .01, -.4, .4], ['p', 1, .01, -.84, .12], ['p', 2, .01, -.4, .4]] }, brust: { n: 'Brust', o: J => J.ort(J.B, J.bq, 0, J.l.m * 1.1, 0), p: [['r', 0, 1, -35, 62], ['r', 1, 1, -60, 60], ['r', 2, 1, -38, 38]] }, kopf: { n: 'Kopf', o: J => J.ort(J.K, J.kq, 0, J.k.kopf * .035, J.k.kopf * .055), p: [['k', 0, 1, -45, 48], ['k', 1, 1, -75, 75]] } };
const lies = (h, [f, i]) => i === null ? h[f] : h[f][i], schreib = (h, [f, i], v) => { if (i === null) h[f] = v; else h[f][i] = v; };
export const kopie = h => JSON.parse(JSON.stringify(h));
// dx, dy in Bildpunkten, bild(v) rechnet vom Raum aufs Bild. Gedämpfte kleinste Quadrate in der Bildebene
export function zieh(k, h0, name, dx, dy, bild) {
  const g = GELENKE[name], h = kopie(h0), a = bild(g.o(geruest(k, h))), zx = a.x + dx, zy = a.y + dy, W = g.p.map(p => p[2] / (p[2] === 1 ? 1 : 1));
  for (let r = 0; r < 12; r++) {
    const p = bild(g.o(geruest(k, h))), ex = zx - p.x, ey = zy - p.y; if (hypot(ex, ey) < .4) break; const S = g.p.map((q, i) => { const t = kopie(h), v = lies(h, q), s = v + q[2] > q[4] ? -q[2] : q[2]; schreib(t, q, v + s); const b = bild(g.o(geruest(k, t))); return [(b.x - p.x) / s * W[i], (b.y - p.y) / s * W[i]]; }); let A = .02, B = 0, C = .02; for (const [x, y] of S) { A += x * x; B += x * y; C += y * y; } const sp = (A + C) * .012; A += sp; C += sp; const D = A * C - B * B, u = (C * ex - B * ey) / D, v = (A * ey - B * ex) / D; g.p.forEach((q, i) => schreib(h, q, klemme(lies(h, q) + (S[i][0] * u + S[i][1] * v) * W[i], q[3], q[4])));
    if (/^hand/.test(name)) { const z = h['h' + name.at(-1)], l = hypot(...z); if (l > 1) for (let i = 0; i < 3; i++) z[i] /= l; }
  } return h;
}
// links und rechts tauschen
export const spiegel = h => { const r = kopie(h); for (const q of 'hedbvfazk') { const a = h[q + 'l'], b = h[q + 'r']; if (a === undefined) continue; r[q + 'l'] = Array.isArray(b) ? [...b] : b; r[q + 'r'] = Array.isArray(a) ? [...a] : a; } r.p[0] = -h.p[0]; for (const q of ['pd', 'r', 'k']) { r[q][1] = -h[q][1]; r[q][2] = -h[q][2]; } return r; };
// Regler, die es nur als Zahl gibt: [Name, Grenzen, lesen, setzen, Satz]
const grad = x => Math.round(x) + '°', beide = (q, a, b, n, s, w = grad) => ({ n, a, b, w, s, von: h => h[q + 'l'], nach: (h, v) => { h[q + 'l'] = h[q + 'r'] = v; } }), ein = (q, i, a, b, n, s) => ({ n, a, b, w: grad, s, von: h => h[q][i], nach: (h, v) => { h[q][i] = v; } });
export const DREHER = { kopfneig: ein('k', 2, -35, 35, 'Kopf neigen', 'Zur einen oder anderen Schulter.'), dreh: ein('r', 1, -60, 60, 'Oberkörper drehen', 'Schultern und Becken zeigen in verschiedene Richtungen.'), seit: ein('r', 2, -38, 38, 'Zur Seite', 'Die Schulterlinie kippt.'), beck: ein('pd', 2, -25, 25, 'Becken kippen', 'Ein Bein trägt, das andere spielt. So stehen Figuren seit den alten Griechen.'), beug: ein('pd', 0, -25, 70, 'Becken beugen', 'Nach vorn oder zurück.'), aus: beide('a', -15, 70, 'Füße nach außen', 'Zehen gerade oder nach außen.'), faust: beide('v', 0, 1, 'Hände', 'Offen oder zur Faust geschlossen.', x => x < .1 ? 'offen' : x > .85 ? 'Faust' : 'locker') };

// Arme bleiben draußen: Ellbogen, Unterarm und Hand dringen nie in Rumpf, Beine, Kopf oder den anderen Arm. Erst dreht sich der Ellbogen zur Seite, reicht das nicht, rückt die Hand nach vorn (hinter dem Rücken nach hinten).
const UM = u => u / 20 / Math.PI, punkte = (k, A, m) => { const l = (a, b, t) => a.clone().lerp(b, t), h = k.hand * .1, r = UM(k.elleu), g = UM(k.handu); return [[l(A.S, A.E, .72), UM(k.armu) * .8], [A.E, r * .9], [l(A.E, A.W, .25), r], [l(A.E, A.W, .5), r * .6 + g * .4], [l(A.E, A.W, .78), g], [A.W, g * .85], [A.W.clone().addScaledVector(A.hy, h * .4), .16 * m], [A.W.clone().addScaledVector(A.hy, h * (.9 - .35 * A.faust)), .09 * m]]; };
export function eindringen(k, J, n, P) { let c = 0, t = 0; for (const [p, r] of punkte(k, J.arm[n], J.l.m)) { const d = r - feld(P, p.x, p.y, p.z); if (d > t) t = d; if (d > .03) c += (d - .03) ** 2; } return { c, t }; }
export function umriss(k, h, e, mit = '') { const { J, P } = massen(k, h, e, 'rumpf'), q = k.kopf * .1; P.push(ei(J.ort(J.K, J.kq, 0, q * .31, q * .1), J.kq, [q * .32, q * .5, q * .42], .05)); if (mit) { const A = J.arm[mit]; for (const t of [.55, .7, .85, 1]) { const o = A.S.clone().lerp(A.E, t), r = UM(k.armu) * (1.1 - .25 * t); P.push(ei(o, J.bq, [r, r, r], .03)); } for (const t of [.15, .3, .45, .6, .75, .9, 1, 1.25]) { const o = A.E.clone().lerp(A.W, t), r = UM(k.elleu) * max(.55, 1 - .4 * t); P.push(ei(o, J.bq, [r, r, r], .03)); } } return P; }
const gemerkt = new Map();
export function armfrei(k, h0, e) {
  const wer = JSON.stringify([k, h0]); if (gemerkt.has(wer)) return kopie(gemerkt.get(wer)); const h = kopie(h0);
  for (const n of ['l', 'r']) {
    const P = umriss(k, h, e, n === 'r' ? 'l' : ''), z0 = [...h['h' + n]], e0 = h['e' + n], c = () => eindringen(k, geruest(k, h), n, P).c; if (c() < 1e-5) continue; const v = z0[2] < -.06 ? -1 : 1, W = [[0, 0, 1], [1, 0, 0], [.7, 0, .7], [.5, -.4, .6], [.7, .5, .5]]; let b = [9e9];
    // Güte: bleibt etwas stecken, zählt das am meisten, dann der Weg der Hand, dann die Drehung des Ellbogens
    for (let j = 0; j < 16 && j < b[0]; j++) for (const r of j ? W : W.slice(0, 1)) { const z = [0, 1, 2].map(i => z0[i] + r[i] * (i === 2 ? v : 1) * j * .03), l = hypot(...z); h['h' + n] = l > 1 ? z.map(q => q / l) : z; for (let i = 0; i < 40; i++) { const w = e0 + (i % 2 ? 1 : -1) * ((i + 1) >> 1) * 5; if (w < -95 || w > 95) continue; const g = j + Math.abs(w - e0) / 30; if (g >= b[0]) break; h['e' + n] = w; const q = c(), u = g + (q < 1e-5 ? 0 : 20 + q * 400); if (u < b[0]) b = [u, [...h['h' + n]], w]; } }
    h['h' + n] = b[1]; h['e' + n] = b[2];
  } if (gemerkt.size > 60) gemerkt.clear(); gemerkt.set(wer, kopie(h)); return h;
}
