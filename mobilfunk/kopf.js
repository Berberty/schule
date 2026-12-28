// Form eines Kopfs aus Zahlen, kein Abbild eines Menschen. Übernommen aus unserem Magnetresonanztomografen (physik/mrt), Kopfhöhe = 1, Kinn 0, Scheitel 1.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, abs, max, min, exp, PI } = Math, misch = (a, b, k) => a + (b - a) * k;
const PROFIL = [[-3.02, .2, -.36, .6], [-2.8, .27, -.43, .69], [-2.5, .32, -.47, .7], [-2.2, .33, -.45, .66], [-1.85, .31, -.4, .585], [-1.55, .32, -.4, .58], [-1.2, .38, -.44, .65], [-.9, .41, -.46, .71], [-.68, .37, -.47, .75], [-.53, .3, -.46, .73], [-.43, .24, -.44, .6], [-.35, .195, -.41, .41], [-.26, .168, -.375, .285], [-.15, .16, -.35, .245], [-.06, .19, -.335, .235], [-.015, .30, -.33, .235], [.03, .365, -.33, .24], [.09, .375, -.33, .262], [.17, .37, -.337, .285], [.28, .372, -.37, .308], [.4, .366, -.42, .326], [.5, .368, -.446, .336], [.6, .4, -.456, .341], [.7, .402, -.452, .342]];
const kub = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
export function umriss(h) {
  if (h >= .7) { const k = min(1, (h - .7) / .3), r = max(0, 1 - k ** 2.25) ** (1 / 2.05), m = -.03; return [m + (.402 - m) * r, m + (-.452 - m) * r, .342 * r]; }
  let i = 0; while (i < PROFIL.length - 2 && h > PROFIL[i + 1][0]) i++; const t = (h - PROFIL[i][0]) / (PROFIL[i + 1][0] - PROFIL[i][0]), n = j => PROFIL[max(0, min(PROFIL.length - 1, j))]; return [1, 2, 3].map(j => kub(n(i - 1)[j], n(i)[j], n(i + 1)[j], n(i + 2)[j], max(0, t)));
}
const g = (x, m, s) => exp(-(((x - m) / s) ** 2)), weich = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function nase(h) { return h < .235 || h > .56 ? 0 : h < .29 ? .118 * weich(.235, .29, h) : .118 * (1 - weich(.27, .56, h) * .98); }
// Punkt der Kopfhaut: w = 0 zeigt nach vorn. Ergebnis [x, y]
export function haut(h, w) {
  const [v, b, br] = umriss(h), s = sin(w), c = cos(w), e = 2 / 2.25, x = br * Math.sign(s) * abs(s) ** e, y = (c > 0 ? v : -b) * Math.sign(c) * abs(c) ** e; let p = 0;
  if (c > 0) { p += nase(h) * g(x, 0, .034 + .03 * (1 - weich(.27, .5, h))); p -= .036 * g(abs(x), .135, .062) * g(h, .465, .05); p += .016 * g(x, 0, .085) * (g(h, .195, .019) + g(h, .152, .02)); p -= .012 * g(x, 0, .1) * g(h, .105, .03); p += .012 * g(abs(x), .12, .09) * g(h, .555, .03); }
  return [x, y + p];
}
function netz(zeilen, um = false) {
  const m = zeilen.length, n = zeilen[0].length, p = new Float32Array(m * n * 3), ix = []; zeilen.forEach((z, i) => z.forEach((q, j) => p.set(q, (i * n + j) * 3)));
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n; um ? ix.push(a, b, c, b, d, c) : ix.push(a, c, b, b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
export function kopfForm(von = -.36, teile = 96, rundum = 120) { const z = []; for (let i = 0; i < 9; i++) { const w = i / 9 * PI / 2, r = []; for (let j = 0; j < rundum; j++) { const [x, y] = haut(von, j / rundum * 2 * PI), k = sin(w) ** .5; r.push([x * k, von - .05 * cos(w), -.1 + (y + .1) * k]); } z.push(r); } for (let i = 0; i <= teile; i++) { const k = i / teile, h = k < .7 ? misch(von, .7, k / .7) : .7 + .3 * sin((k - .7) / .3 * PI / 2), r = []; for (let j = 0; j < rundum; j++) { const [x, y] = haut(min(.99999, h), j / rundum * 2 * PI); r.push([x, h, y]); } z.push(r); } return netz(z, true); }      // steht aufrecht, Gesicht nach z
