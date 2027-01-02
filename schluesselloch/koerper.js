// Bauchraum als Abstandsfeld (1 Einheit = 1 cm): daraus entstehen die sichtbaren Oberflächen und dieselben Formeln halten die Instrumente auf. y zeigt zur Bauchdecke, −z zum Kopf.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, min, max, abs, PI, sqrt, hypot, floor, ceil } = Math;
export const klemm = (x, a, b) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k), misch = (a, b, k) => a + (b - a) * k;
const hz = (x, y, z) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - floor(s); };
export const rz = (x, y, z) => { const i = floor(x), j = floor(y), k = floor(z), g = t => t * t * (3 - 2 * t), a = g(x - i), b = g(y - j), c = g(z - k), m = misch; return m(m(m(hz(i, j, k), hz(i + 1, j, k), a), m(hz(i, j + 1, k), hz(i + 1, j + 1, k), a), b), m(m(hz(i, j, k + 1), hz(i + 1, j, k + 1), a), m(hz(i, j + 1, k + 1), hz(i + 1, j + 1, k + 1), a), b), c); };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k / 4; }, smax = (a, b, k) => -smin(-a, -b, k);
const ell = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = hypot(a, b, d), k1 = hypot(a / r[0], b / r[1], d / r[2]); return k1 < 1e-6 ? -min(...r) : k0 * (k0 - 1) / k1; };
export const strecke = (x, y, z, a, b) => { const u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2], t = klemm(((x - a[0]) * u + (y - a[1]) * v + (z - a[2]) * w) / (u * u + v * v + w * w), 0, 1); return hypot(x - a[0] - u * t, y - a[1] - v * t, z - a[2] - w * t); };

// ---------- Leber und Gallenblase, im eigenen Maß der Leber: Sie klappt um ein Scharnier hinten oben ----------
export const ANGEL = [0, 4, -9], HUB = 40 * PI / 180, SCHNITT = 11, GRUND = [.15, -.62, 2.1], HALS = [1.15, -.75, -3.6];
const AX = [GRUND, [-.05, -.72, .2], [.25, -.72, -1.7], [.8, -.74, -2.9], HALS], RA = [1.28, 1.42, 1.1, .62, .3];
export function galle(x, y, z) { let d = 9; for (let i = 0; i < 4; i++) { const a = AX[i], b = AX[i + 1], u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2], t = klemm(((x - a[0]) * u + (y - a[1]) * v + (z - a[2]) * w) / (u * u + v * v + w * w), 0, 1); d = smin(d, hypot(x - a[0] - u * t, y - a[1] - v * t, z - a[2] - w * t) - misch(RA[i], RA[i + 1], t), .25); } return d; }
export function leber(x, y, z) {
  const kante = .25 + .5 * sin(x * .32 + .6) + .012 * x * x; let d = ell(x, y, z, [-1.5, 2.9, -5], [10.8, 4.5, 7.3]) + .55 * Math.exp(-(((x - 3.4 - .25 * (y - 3)) / .55) ** 2)) + .35 * (rz(x * .28 + 3, y * .3, z * .28) - .5);      // Furche zwischen den Lappen
  d = smax(d, kante + .05 * (z + 4) - y, .55); d = smax(d, .22 - hypot(x - 2.6, (y - .1) * 1.1) * .8 + max(0, -z - .2) * .6, .5);      // unten flach, vorn eine Kerbe
  return smax(d, -(galle(x, y, z) - .02), .3);
}
// ---------- Was unten liegt: Fettschürze, Magen, Darm ----------
const DARM = [[-13, -4.3, 2], [-10, -3.1, 4.6], [-6.5, -3.0, 5.6], [-3, -3.5, 5.2], [.5, -3.1, 6.3], [4, -3.5, 6.6], [7.5, -3.2, 5.6], [11, -3.9, 4]], DUO = [[7.5, -2.2, -2.6], [5, -1.7, -1.6], [3, -1.9, -1.2], [1.4, -2.7, -1.6]];
const kette = (x, y, z, K, r, s) => { let d = 99; for (let i = 0; i < K.length - 1; i++) d = smin(d, strecke(x, y, z, K[i], K[i + 1]), s); return d - r; };
export function teile(x, y, z) {
  const fett = ell(x, y, z, [-1, -7.3, 0], [17.5, 4.4, 15]) + .5 * (rz(x * .55, y * .55, z * .55) - .5) * 1.1 + .28 * (rz(x * 1.5, y * 1.5, z * 1.5) - .5), magen = ell(x, y, z, [10.5, -3.3, -4], [5.6, 3.0, 5.6]), b = .16 * abs(sin(x * 1.35 + .5 * sin(z))) , darm = kette(x, y, z, DARM, 1.45, 1) - b, duo = kette(x, y, z, DUO, 1.0, .8);
  return [fett, magen, darm, duo];
}
export function unten(x, y, z) { const [a, b, c, d] = teile(x, y, z); return smax(smin(smin(a, b, .5), smin(c, d, .4), .45), z - SCHNITT + .05, .1); }

// ---------- Bauchdecke ----------
export const HALB = 17, TIEF = -8.5, DICK = 2.5;
export function decke(gas, z) { const f = z < 0 ? sqrt(max(0, 1 - (z / -15.5) ** 4)) : 1 - .10 * (z / SCHNITT) ** 2 * (1 - gas); return (misch(8.6, 13.4, gas) - TIEF) * f + TIEF; }
export const wandY = (gas, x, z) => { const s = sqrt(max(0, 1 - (x / HALB) ** 2)); return TIEF + (decke(gas, z) - TIEF) * s ** .7; };

// Oberfläche aus dem Abstandsfeld (glatte Netze): ein Punkt je Zelle mit Vorzeichenwechsel
export function netz(f, lo, hi, st, farbe) {
  const n = [0, 1, 2].map(i => ceil((hi[i] - lo[i]) / st) + 1), [A, B, C] = n, F = new Float32Array(A * B * C), ix = (i, j, k) => i + A * (j + B * k); for (let k = 0; k < C; k++) for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) F[ix(i, j, k)] = f(lo[0] + i * st, lo[1] + j * st, lo[2] + k * st);
  const P = [], N = [], K = [], I = [], id = new Int32Array(A * B * C).fill(-1), E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Array(8), h = st * .4;
  for (let k = 0; k < C - 1; k++) for (let j = 0; j < B - 1; j++) for (let i = 0; i < A - 1; i++) { let m = 0; for (let c = 0; c < 8; c++) { v[c] = F[ix(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; } if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, q = 0; for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; q++; }
    x = lo[0] + (i + x / q) * st; y = lo[1] + (j + y / q) * st; z = lo[2] + (k + z / q) * st; id[ix(i, j, k)] = P.length / 3; P.push(x, y, z); let a = f(x + h, y, z) - f(x - h, y, z), b = f(x, y + h, z) - f(x, y - h, z), c = f(x, y, z + h) - f(x, y, z - h), l = hypot(a, b, c) || 1; N.push(a / l, b / l, c / l); K.push(...farbe(x, y, z, a / l, b / l, c / l)); }
  const flaeche = (a, b, c, d, um) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; um ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c); };
  for (let k = 1; k < C - 1; k++) for (let j = 1; j < B - 1; j++) for (let i = 1; i < A - 1; i++) { const a = F[ix(i, j, k)] < 0; if (a !== F[ix(i + 1, j, k)] < 0) flaeche(id[ix(i, j - 1, k - 1)], id[ix(i, j, k - 1)], id[ix(i, j - 1, k)], id[ix(i, j, k)], !a); if (a !== F[ix(i, j + 1, k)] < 0) flaeche(id[ix(i - 1, j, k - 1)], id[ix(i, j, k - 1)], id[ix(i - 1, j, k)], id[ix(i, j, k)], a); if (a !== F[ix(i, j, k + 1)] < 0) flaeche(id[ix(i - 1, j - 1, k)], id[ix(i, j - 1, k)], id[ix(i - 1, j, k)], id[ix(i, j, k)], !a); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I); return g;
}
