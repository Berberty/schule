// Massive Tablette: ein fester Körper als Abstandsfeld. Beim Zerfallen wird er von außen abgetragen, jede Bruchfläche zeigt festes Inneres (nie hohl).
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, max, min, abs, hypot, floor, PI, sqrt } = Math;
const hz = (x, y, z) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - floor(s); }, g = t => t * t * (3 - 2 * t), m = (a, b, k) => a + (b - a) * k;
const rz = (x, y, z) => { const i = floor(x), j = floor(y), k = floor(z), a = g(x - i), b = g(y - j), c = g(z - k); return m(m(m(hz(i, j, k), hz(i + 1, j, k), a), m(hz(i, j + 1, k), hz(i + 1, j + 1, k), a), b), m(m(hz(i, j, k + 1), hz(i + 1, j, k + 1), a), m(hz(i, j + 1, k + 1), hz(i + 1, j + 1, k + 1), a), b), c); };
// Form: runde Scheibe, oben und unten leicht gewölbt, mit keilförmiger Bruchkerbe oben
function form(x, y, z) { const r = hypot(x, z), R = .09, h = .40 - .12 * r * r, a = r - 1.1 + R, b = abs(y) - h + R, d = min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - R; return max(d, (y - h + .12 - abs(z) * 1.3) * .6); }
const korn = (x, y, z) => .42 * rz(x * 2.2 + 9, y * 2.2 + 9, z * 2.2 + 9) + .33 * rz(x * 5.5 + 3, y * 5.5 + 3, z * 5.5 + 3) + .25 * rz(x * 11, y * 11 + 7, z * 11);
const ST = .05, LO = [-1.2, -.5, -1.2], A = 49, B = 21, C = 49, NN = A * B * C, ix = (i, j, k) => i + A * (j + B * k), D = new Float32Array(NN), R = new Float32Array(NN), F = new Float32Array(NN); let fertig = false;
function grund() { for (let k = 0; k < C; k++) for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const q = ix(i, j, k), x = LO[0] + i * ST, y = LO[1] + j * ST, z = LO[2] + k * ST; D[q] = form(x, y, z); R[q] = korn(x, y, z); } fertig = true; }
// Wert zwischen den Gitterpunkten, a, b, c in Gitterschritten
function wert(G, a, b, c) { a = min(A - 1.001, max(0, a)); b = min(B - 1.001, max(0, b)); c = min(C - 1.001, max(0, c)); const i = a | 0, j = b | 0, k = c | 0, q = ix(i, j, k), u = a - i, v = b - j, AB = A * B; return m(m(m(G[q], G[q + 1], u), m(G[q + A], G[q + A + 1], u), v), m(m(G[q + AB], G[q + AB + 1], u), m(G[q + AB + A], G[q + AB + A + 1], u), v), c - k); }
// Körper, wenn der Anteil los (0 bis 1) abgetragen ist. Abgetragen wird von außen, lockere Stellen zuerst
export function kern(los) {
  if (!fertig) grund(); const w = .56 * sqrt(max(0, sin(PI * los))) * min(1, los * 6); for (let q = 0; q < NN; q++) F[q] = D[q] + .44 * los + w * max(-.3, R[q] - .5);
  const P = [], N = [], K = [], I = [], id = new Int32Array(NN).fill(-1), E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float32Array(8);
  for (let k = 0; k < C - 1; k++) for (let j = 0; j < B - 1; j++) for (let i = 0; i < A - 1; i++) {
    let b = 0; for (let c = 0; c < 8; c++) { v[c] = F[ix(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (v[c] < 0) b |= 1 << c; } if (b === 0 || b === 255) continue;
    let x = 0, y = 0, z = 0, n = 0; for (const [a, c] of E) if ((v[a] < 0) !== (v[c] < 0)) { const t = v[a] / (v[a] - v[c]); x += m(a & 1, c & 1, t); y += m(a >> 1 & 1, c >> 1 & 1, t); z += m(a >> 2, c >> 2, t); n++; }
    x = i + x / n; y = j + y / n; z = k + z / n; id[ix(i, j, k)] = P.length / 3; const X = LO[0] + x * ST, Y = LO[1] + y * ST, Z = LO[2] + z * ST; P.push(X, Y, Z);
    let p, q, r; if (los < .002) { const h = .01; p = form(X + h, Y, Z) - form(X - h, Y, Z); q = form(X, Y + h, Z) - form(X, Y - h, Z); r = form(X, Y, Z + h) - form(X, Y, Z - h); } else { const h = .6; p = wert(F, x + h, y, z) - wert(F, x - h, y, z); q = wert(F, x, y + h, z) - wert(F, x, y - h, z); r = wert(F, x, y, z + h) - wert(F, x, y, z - h); } const l = hypot(p, q, r) || 1; N.push(p / l, q / l, r / l);
    const s = m(1, .72 + .28 * min(1, max(0, (wert(R, x, y, z) - .32) * 3)), min(1, max(0, -wert(D, x, y, z) / .06))); K.push(s, s * .985, s * .95);
  }
  const fl = (a, b, c, d, um) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; um ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c); };
  for (let k = 1; k < C - 1; k++) for (let j = 1; j < B - 1; j++) for (let i = 1; i < A - 1; i++) { const a = F[ix(i, j, k)] < 0; if (a !== F[ix(i + 1, j, k)] < 0) fl(id[ix(i, j - 1, k - 1)], id[ix(i, j, k - 1)], id[ix(i, j - 1, k)], id[ix(i, j, k)], !a); if (a !== F[ix(i, j + 1, k)] < 0) fl(id[ix(i - 1, j, k - 1)], id[ix(i, j, k - 1)], id[ix(i - 1, j, k)], id[ix(i, j, k)], a); if (a !== F[ix(i, j, k + 1)] < 0) fl(id[ix(i - 1, j - 1, k)], id[ix(i, j - 1, k)], id[ix(i - 1, j, k)], id[ix(i, j, k)], !a); }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(K, 3)); o.setIndex(I); return o;
}
