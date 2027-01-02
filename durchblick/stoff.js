// Die Hand als räumliche Daten: einmal laden, dann daraus Haut, Knochen, Röntgenschatten und CT-Schichten rechnen. Maße in mm (x Daumen, y Fingerspitzen, z Handrücken)
export const N = [188, 304, 64], VOX = .85, O = [-60, -64, -27], GR = N.map(n => n * VOX);
export const KAHN = [14.5, -1.5, -2.5], RISS = [.55, .60, -.58];      // Mitte des Kahnbeins, Richtung senkrecht zum Riss
const { min, max, abs, floor, exp, sin, cos, PI, hypot } = Math;
export async function lade(quelle) {
  let r; if (quelle.startsWith('data:')) r = new Response(Uint8Array.from(atob(quelle.slice(quelle.indexOf(',') + 1)), c => c.charCodeAt(0))); else { r = await fetch(quelle); if (!r.ok) throw Error('Daten fehlen'); } const b = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), [nx, ny, nz] = N, n = nx * ny * nz, d = new Uint8Array(n * 4);
  for (let c = 0; c < 4; c++) for (let z = 0, q = c * n, i = 0; z < ny * nz; z++) for (let x = 0, v = 0; x < nx; x++, q++, i++) d[i * 4 + c] = v = (v + b[q]) & 255;
  return d;
}
// Schwächung je cm (Werkstoff- und Gewebewerte nach den Tabellen des NIST, gerundet), dazwischen doppelt logarithmisch
const E = [15, 20, 30, 40, 50, 60, 80, 100, 150], WEICH = [1.74, .86, .40, .285, .24, .217, .193, .18, .159], HART = [17.3, 7.68, 2.556, 1.278, .8145, .604, .428, .356, .284];
const inter = (T, e) => { let i = 0; while (i < E.length - 2 && E[i + 1] < e) i++; const k = Math.log(e / E[i]) / Math.log(E[i + 1] / E[i]); return exp(Math.log(T[i]) * (1 - k) + Math.log(T[i + 1]) * k); };
export const schwaech = e => [inter(WEICH, e), inter(HART, e)];
export const rissAb = (x, y, z) => RISS[0] * (x - KAHN[0]) + RISS[1] * (y - KAHN[1]) + RISS[2] * (z - KAHN[2]) + .42 * sin(x * 1.1 + z * .7) + .3 * sin(y * 1.7 - z * 1.3);
export function kahnb(x, y, z) { const a = x - KAHN[0], b = y - KAHN[1], c = z - KAHN[2], l = (a * .60 + b * .66 - c * .45) / .9987, e2 = (a * a + b * b + c * c - l * l) / 62.4; return e2 + l * l / 212; }
const rau = (x, y, z) => .5 + .5 * sin(x * 3.1 + 1.7 * sin(y * 2.3 + z)) * sin(y * 3.7 + 1.9 * sin(z * 2.9 + x)) * sin(z * 3.3 + 1.3 * sin(x * 2.1 + y));
// Dichte an einem Ort: [Gewebe 0…1, harter Knochen 0…1]
export function dichte(D, x, y, z, aus) {
  const u = (x - O[0]) / VOX, v = (y - O[1]) / VOX, w = (z - O[2]) / VOX, i = floor(u), j = floor(v), k = floor(w); aus[0] = aus[1] = 0; if (i < 0 || j < 0 || k < 0 || i >= N[0] - 1 || j >= N[1] - 1 || k >= N[2] - 1) return aus;
  const a = u - i, b = v - j, c = w - k, q = (i + N[0] * (j + N[1] * k)) * 4, X = 4, Y = N[0] * 4, Z = Y * N[1], tri = h => { const g = q + h, m = (p) => D[p] + (D[p + X] - D[p]) * a, l0 = m(g) + (m(g + Y) - m(g)) * b, l1 = m(g + Z) + (m(g + Y + Z) - m(g + Z)) * b; return l0 + (l1 - l0) * c; };
  const H = (tri(1) / 127.5 - 1) * 16; if (H > .6) return aus; aus[0] = min(1, max(0, .5 - H / .9)); let K = (tri(0) / 127.5 - 1) * 4; if (K > .5) { const fett = H > -2.2 ? .88 : 1; aus[0] *= fett; return aus; }
  const R = tri(2) / 85, tr = .16 + .3 * (1 - min(1, R / 1.4)), h = min(1, max(0, (R + K) / .6 + .5)); let d = min(1, max(0, .5 - K / .7)) * (tr * (.55 + .9 * rau(x, y, z)) * (1 - h) + h);
  if (kahnb(x, y, z) < 1.1) d *= min(1, max(0, (abs(rissAb(x, y, z)) - .22) / .3)); aus[1] = d; return aus;
}
// CT: eine Schicht quer durch das Handgelenk, aufgenommen aus vielen Richtungen und zurückgerechnet (gefilterte Rückprojektion)
export const CT = { n: 200, r: 44, mx: 3, mz: -2, winkel: 180 };
export class Schicht {
  constructor(D) { this.D = D; const n = CT.n; this.mu = new Float32Array(n * n); this.bild = new Float32Array(n * n); this.prof = new Float32Array(n); this.filt = new Float32Array(n); this.da = new Uint8Array(CT.winkel); this.zahl = 0; this.kern = new Float32Array(n); for (let i = 0; i < n; i++) this.kern[i] = i ? (i % 2 ? -1 / (PI * PI * i * i) : 0) : .25; }
  setz(y) { const { n, r, mx, mz } = CT, p = 2 * r / n, a = [0, 0], [w, h] = schwaech(65); this.y = y; for (let j = 0, q = 0; j < n; j++) for (let i = 0; i < n; i++, q++) { const x = (i + .5) * p - r, z = (j + .5) * p - r; if (x * x + z * z > r * r) { this.mu[q] = 0; continue; } dichte(this.D, x + mx, y, z + mz, a); this.mu[q] = a[0] * w * (1 - a[1] * .5) + a[1] * (h - w * .5); } this.leer(); }
  leer() { this.bild.fill(0); this.da.fill(0); this.zahl = 0; }
  schatten(g) { const n = CT.n, c = cos(g), s = sin(g), m = (n - 1) / 2, M = this.mu; for (let u = 0; u < n; u++) { let S = 0; const e = u - m, t = Math.sqrt(max(0, m * m - e * e)) | 0; for (let v = -t; v <= t; v++) { const x = m + e * c - v * s, y = m + e * s + v * c, i = x | 0, j = y | 0, a = x - i, b = y - j, q = j * n + i; if (i < 0 || j < 0 || i >= n - 1 || j >= n - 1) continue; S += (M[q] * (1 - a) + M[q + 1] * a) * (1 - b) + (M[q + n] * (1 - a) + M[q + n + 1] * a) * b; } this.prof[u] = S; } return this.prof; }
  dazu(i) { i = ((i % CT.winkel) + CT.winkel) % CT.winkel; if (this.da[i]) return false; this.da[i] = 1; this.zahl++; const g = i / CT.winkel * PI, n = CT.n, P = this.schatten(g), F = this.filt, K = this.kern; for (let u = 0; u < n; u++) { let S = P[u] * K[0]; for (let d = 1; d < n; d += 2) S += K[d] * ((P[u - d] || 0) + (P[u + d] || 0)); F[u] = S; } const c = cos(g), s = sin(g), m = (n - 1) / 2, B = this.bild; for (let y = 0, q = 0; y < n; y++) for (let x = 0; x < n; x++, q++) { const e = m + (x - m) * c + (y - m) * s, a = e | 0; if (e >= 0 && a < n - 1) B[q] += F[a] + (F[a + 1] - F[a]) * (e - a); } return true; }
  ganz() { for (let i = 0; i < CT.winkel; i += 2) this.dazu(i); }
  malen(aus) { const k = PI / max(1, this.zahl), B = this.bild, n = CT.n, m = (n - 1) / 2; for (let j = 0, q = 0; j < n; j++) for (let i = 0; i < n; i++, q++) { const v = this.zahl ? B[q] * k : 0, r = hypot(i - m, j - m) / m; aus[q] = 255 * min(1, max(0, (v - .03) / .42)) ** .8 * min(1, max(0, (1 - r) * 30)); } }
}
