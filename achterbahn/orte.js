// Wo die Kameras „Daneben“ und „Überblick“ stehen: nur Zahlen, nur aus der Fahrt R und der Zeit t. Auch bau/kameras.mjs rechnet damit (Bäume und Stützen machen Platz).
import {bei, WS} from './physik.js?v=41f00d09';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const FREI = {ax: 0, ay: 0, r: 1}, ANLAUF = 8.5;      // so viele Meter vor der Kuppe beginnt die Fahrt
const stelle = (W, i, k) => W.s(W.ende + W.m.el[i][k]);
const mittel = (f, t, b) => { let a = 0; for (let k = -4; k <= 4; k++) a += f(t + k * b / 4) * (5 - Math.abs(k)) / 25; return a; };      // geglättet über t − b … t + b
// neben der ersten Reihe: hin auf der linken Seite des Zugs, über der Cobra-Rolle außen herum, zurück wieder links
export function daneben(R, t, frei = FREI, hoch = false) {
  const W = R.W, m = W.m, x = cl(t / R.dt, 0, R.H.length - 1.001), i = Math.floor(x), f = x - i, [h, , T] = R.H[i], [h2, , T2] = R.H[i + 1], p = h.map((y, c) => mix(y, h2[c], f)), Tx = mix(T[0], T2[0], f), b = bei(R, t), s = b.s, w = ss(stelle(W, 1, 1) + 24, stelle(W, 1, 5) - 20, s);
  // hinter dem Scheitel eines Loopings weiter weg: Dort liegt die Einfahrt daneben
  const weit = (a, o, e) => ss(W.s(o) - 4, W.s(o) + 14, s) * (1 - ss(W.s(e) - 26, W.s(e) - 6, s)), l2 = W.ende + m.el[2][2], l2e = W.ende + m.el[2][3], o1 = W.ende === m.kreis ? (m.kA + m.kE) >> 1 : m.lT;
  const a = mix(.60 * Tx, Math.PI - .60 * Tx, w) + frei.ax, e = cl(.10 + frei.ay, -1.2, 1.4), r = ((hoch ? 6.2 : 4.9) + .55 * mittel(q => Math.max(0, bei(R, q).n[0] - 3.2), t, .3) + 3.9 * Math.max(weit(0, o1, W.ende), weit(0, l2, l2e))) * frei.r;
  // in den Korkenziehern fliegt die Kamera in der Mitte der Windung voraus: Dorthin zeigen immer die Köpfe
  const kork = k => ss(stelle(W, k, 1), stelle(W, k, 1) + 14, s) * (1 - ss(stelle(W, k, 3) - 14, stelle(W, k, 3), s)), kk = Math.max(kork(3), kork(4)), d = [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)];
  if (kk > 0) { const U = [0, 1, 2].map(c => mittel(q => W.wagen(bei(R, q).s + WS(0)).u[c], t, .16)), z = [0, 1, 2].map(c => d[c] * .42 + (U[c] * [1.2, .7, 1.2][c] + (mix(T[c], T2[c], f)) * .42)); for (let c = 0; c < 3; c++) d[c] = mix(d[c], z[c], kk); const l = Math.hypot(...d); for (let c = 0; c < 3; c++) d[c] /= l; }
  return {ort: p.map((y, c) => y + d[c] * r * (1 - .12 * kk)), ziel: [p[0], p[1] - r * (hoch ? .10 : .05) * (1 - kk), p[2]], fov: hoch ? 62 : 52, b};
}
// Überblick: ein ruhiger Flug an der Bahn entlang. [Stelle der Bahn, Ort, Mitte des Bauteils, Anteil der Mitte am Blickziel, halbe Bildhöhe in Metern]
const WEG = W => { const m = W.m, q = (i, k, d = 0) => stelle(W, i, k) + d; return W.weg ||= [
  [W.s(m.kuppe) - 20, [-44, 33, -106], [-74, 45, 0], .55, 34], [W.s(m.drop) - 10, [-24, 26, -100], [-16, 28, 2], .5, 32], [W.s(m.lT), [-6, 25, -95], [4, 27, 2], .5, 28], [W.s(W.ende) + 10, [28, 25, -88], [32, 19, 3], .35, 25],
  [q(0, 2), [92, 25, -78], [117, 20, 4], .4, 25], [q(1, 1, 12), [138, 29, -62], [206, 19, 16], .4, 26], [q(1, 3), [146, 34, -50], [222, 21, 21], .5, 24], [q(1, 5), [142, 37, -39], [196, 16, 32], .4, 22],
  [q(2, 2), [128, 35, -28], [165, 19, 35], .5, 21], [q(3, 1), [102, 31, -18], [125, 11, 37], .3, 17], [q(3, 2), [68, 26, -5], [104, 16, 43], .35, 18], [q(4, 1), [46, 24, 15], [62, 12, 52], .3, 15], [q(4, 2), [24, 23, 26], [43, 15, 59], .35, 14], [q(5, 2), [-14, 20, 34], [-26, 12, 68], .3, 13], [R0(W) + 40, [-56, 20, 34], [-90, 10, 68], .3, 14]]; };
const R0 = W => W.s(W.ende + W.m.brems) + 26;
export function ueberblick(R, t, frei = FREI, hoch = false) {
  const W = R.W, s = bei(R, t).s, K = WEG(W), n = K.length; let i = 0; while (i < n - 2 && K[i + 1][0] < s) i++; const g = j => K[cl(j, 0, n - 1)], h = K[i + 1][0] - K[i][0], x = cl((s - K[i][0]) / h);
  const weich = f => { const a = f(g(i)), b = f(g(i + 1)), d = j => j <= 0 || j >= n - 1 ? 0 : (f(g(j + 1)) - f(g(j - 1))) / (g(j + 1)[0] - g(j - 1)[0]), x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * a + (x3 - 2 * x2 + x) * h * d(i) + (3 * x2 - 2 * x3) * b + (x3 - x2) * h * d(i + 1); };
  const c = [0, 1, 2].map(k => weich(q => q[1][k])), mi = [0, 1, 2].map(k => weich(q => q[2][k])), an = weich(q => q[3]), gr = weich(q => q[4]), zug = W.bei(s + 2).p, z = zug.map((y, k) => mix(y, mi[k], an)); c[0] += 70 * Math.sin(frei.ax); c[1] = Math.max(3, c[1] + frei.ay * 26); c[2] = z[2] + (c[2] - z[2]) * Math.cos(frei.ax * .6);
  return {ort: c, ziel: z, fov: cl(2 * Math.atan(gr * (hoch ? 1.45 : 1) * frei.r / Math.hypot(c[0] - z[0], c[1] - z[1], c[2] - z[2])) * 57.3, 10, hoch ? 74 : 60)};
}
