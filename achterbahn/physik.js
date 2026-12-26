// Die Fahrt, einmal ganz durchgerechnet: ein Zug aus sechs Wagen auf der Bahn, Schwerkraft, Rollreibung, Luft, Kette, Magnetbremse.
// Angezeigt wird immer der Zustand zur Zeit t. Nichts wird von Bild zu Bild weitergezählt.
export const G = 9.81, DT = 1 / 240, NW = 6, WL = 2.5, HERZ = 1.15, VORN = .42, SEIT = .33, KETTE = 2.8;
const ROLL = .012, LUFT = 2.6e-4;
export function lies(buf) {        // bahn.bin: beide Wege ganz, Punkt und Richtung nach oben alle 0,5 m
  const l = new DataView(buf).getUint32(0, true), m = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, l))), F = new Float32Array(buf, 4 + l), T = F.subarray(0, m.nT * 6), K = F.subarray(m.nT * 6);
  return {m, tropfen: new Weg(T, m, m.tropfen), kreis: new Weg(K, m, m.kreis)};
}
// m: Stellen als Nummern der Punkte; drop Ende der Abfahrt, lA/lT Beginn und Scheitel des Tropfens, kA/kE Kreis; el und brems zählen ab dem Ende des ersten Loopings
export class Weg {                // geschlossener Weg; Punkte im Abstand h, dazwischen kubisch
  constructor(F, m, ende) {
    const n = this.n = F.length / 6; this.F = F; this.m = m; this.ende = ende; this.laenge = 0; this.S = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; this.S[i + 1] = this.S[i] + Math.hypot(F[6 * j] - F[6 * i], F[6 * j + 1] - F[6 * i + 1], F[6 * j + 2] - F[6 * i + 2]); } this.L = this.S[n];
  }
  s(i) { return this.S[Math.max(0, Math.min(this.n, i))]; }
  // Lage bei der Länge s: Punkt p, Tangente t, Oben u, Rechts r
  bei(s, o = {}) {
    const {F, S, n} = this; s = ((s % this.L) + this.L) % this.L; let i = Math.min(n - 1, s / this.L * n | 0); while (S[i] > s) i--; while (S[i + 1] < s) i++;
    const h = S[i + 1] - S[i], x = (s - S[i]) / h, a = (i + n - 1) % n, b = i, c = (i + 1) % n, d = (i + 2) % n, x2 = x * x, x3 = x2 * x, w = [-.5 * x3 + x2 - .5 * x, 1.5 * x3 - 2.5 * x2 + 1, -1.5 * x3 + 2 * x2 + .5 * x, .5 * x3 - .5 * x2], dw = [-1.5 * x2 + 2 * x - .5, 4.5 * x2 - 5 * x, -4.5 * x2 + 4 * x + .5, 1.5 * x2 - x], q = [0, 0, 0, 0, 0, 0], e = [0, 0, 0];
    for (let k = 0; k < 6; k++) q[k] = w[0] * F[6 * a + k] + w[1] * F[6 * b + k] + w[2] * F[6 * c + k] + w[3] * F[6 * d + k]; for (let k = 0; k < 3; k++) e[k] = (dw[0] * F[6 * a + k] + dw[1] * F[6 * b + k] + dw[2] * F[6 * c + k] + dw[3] * F[6 * d + k]);
    let l = Math.hypot(...e); const t = e.map(y => y / l); let u = q.slice(3); l = u[0] * t[0] + u[1] * t[1] + u[2] * t[2]; u = u.map((y, k) => y - l * t[k]); l = Math.hypot(...u); u = u.map(y => y / l);
    o.p = q.slice(0, 3); o.t = t; o.u = u; o.r = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]; o.s = s; return o;
  }
  // ein Wagen steht auf zwei Drehgestellen
  wagen(s, o = {}) {
    const a = this.bei(s - .85), b = this.bei(s + .85), t = [0, 1, 2].map(k => b.p[k] - a.p[k]); let l = Math.hypot(...t); for (let k = 0; k < 3; k++) t[k] /= l; let u = [0, 1, 2].map(k => a.u[k] + b.u[k]); l = u[0] * t[0] + u[1] * t[1] + u[2] * t[2]; u = u.map((y, k) => y - l * t[k]); l = Math.hypot(...u); u = u.map(y => y / l);
    o.p = [0, 1, 2].map(k => (a.p[k] + b.p[k]) / 2); o.t = t; o.u = u; o.r = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]; return o;
  }
}
export const WS = i => ((NW - 1) / 2 - i) * WL;                  // Wagen i (0 vorn) vor der Zugmitte
export const VS = WS(0) + VORN;                                  // erste Reihe vor der Zugmitte
// o: {tempo: Anteil des Tempos, das die Bremse vor dem Looping übrig lässt (1 = ungebremst)}
export function rechne(W, o = {}) {
  const m = W.m, kuppe = W.s(m.kuppe), b0 = W.s(W.ende + m.brems) + 26, b1 = b0 + 54, S = [], V = [], N = []; let s = o.start ?? kuppe - 17, v = KETTE, t = 0, still = 0, stand = 0;
  // Schwerpunkt einer Person in der ersten Reihe als Kurve über s
  const h = .25, M = Math.ceil(W.L / h) + 1, H = new Float64Array(M * 3); for (let i = 0; i < M; i++) { const g = W.wagen(i * h - VORN); for (let k = 0; k < 3; k++) H[3 * i + k] = g.p[k] + g.u[k] * HERZ + g.t[k] * VORN; }
  const ha = (q, k, l) => { const x = Math.max(1, Math.min(M - 3, q / h)), i = Math.floor(x), f = x - i, d = j => l === 0 ? H[3 * j + k] : l === 1 ? (H[3 * (j + 1) + k] - H[3 * (j - 1) + k]) / (2 * h) : (H[3 * (j + 1) + k] - 2 * H[3 * j + k] + H[3 * (j - 1) + k]) / (h * h); return d(i) * (1 - f) + d(i + 1) * f; };
  // Steigung, Lage und Krümmung vorab über s, damit die Rechnung schnell geht
  const Ty = new Float64Array(M), Uy = new Float64Array(M), Ka = new Float64Array(M); { const a = {}, b = {}; for (let i = 0; i < M; i++) { W.bei(i * h, a); W.bei(i * h + h, b); Ty[i] = a.t[1]; Uy[i] = a.u[1]; const c = [0, 1, 2].map(k => (b.t[k] - a.t[k]) / h); Ka[i] = c[0] * a.u[0] + c[1] * a.u[1] + c[2] * a.u[2]; } } const nach = (A, q) => { const x = Math.max(0, Math.min(M - 2, q / h)), i = Math.floor(x), f = x - i; return A[i] * (1 - f) + A[i + 1] * f; };
  const tb = W.s(m.lA) - 1, trimm = o.tempo ?? 1; let vz = 0;
  for (let i = 0; t < 75; i++) {
    let a = 0; for (let c = 0; c < NW; c++) { const q = s + WS(c), ty = nach(Ty, q), n = Math.abs(v * v * nach(Ka, q) / G + nach(Uy, q)); a += -G * ty - Math.sign(v) * ROLL * G * n; if (q > b0 && q < b1 && v > 0) a -= 6.6 * 2 * v * 9 / (v * v + 81); if (trimm < 1 && q > tb - 14 && q < tb && v > 0) { vz ||= v * trimm; a -= Math.max(0, v - vz) * 14; } }
    a = a / NW - Math.sign(v) * LUFT * v * v; if (s < kuppe && v < KETTE + 1e-6 && a < 0) { a = 0; v = KETTE; }
    if (still || (s > b0 + 12 && v < 2.2)) { still = 1; a = -Math.min(2.2, v * 3 + .1); }
    if (i % 2 === 0) { const q = s + VS, r = [0, 1, 2].map(k => ha(q, k, 2) * v * v + ha(q, k, 1) * a); r[1] += G; const w = W.wagen(s + WS(0)), d = (x, y) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2]; S.push(s); V.push(v); N.push([d(r, w.u) / G, d(r, w.t) / G, d(r, w.r) / G]); }
    v += a * DT; if (still && v <= 0) { v = 0; if ((stand += DT) > .6) break; } s += v * DT; t += DT; if (o.zurueck !== false && v < 0 && s < tb - 30) break;
  }
  return {W, S, V, N, ende: (S.length - 1) * DT * 2, kuppe, b0, durch: s > W.s(W.ende)};
}
// Weg des Schwerpunkts der ersten Reihe: je Zeitschritt [Ort, Kraft des Sitzes durch g, Fahrtrichtung, Neigung, Richtung aus dem Sitz heraus]
export function spur(R) { const n = R.S.length; R.dt = R.ende / (n - 1); R.H = R.S.map((s, i) => { const q = R.W.wagen(s + WS(0)), N = R.N[i]; return [[0, 1, 2].map(c => q.p[c] + q.u[c] * HERZ + q.t[c] * VORN), [0, 1, 2].map(c => q.u[c] * N[0] + q.t[c] * N[1] + q.r[c] * N[2]), q.t, q.u[1], q.u]; }); return R; }
export function bei(R, t) { const x = Math.max(0, Math.min(R.S.length - 1.0001, t / (2 * DT))), i = Math.floor(x), f = x - i, j = Math.min(R.S.length - 1, i + 1), l = (A) => A[i] * (1 - f) + A[j] * f; return {s: l(R.S), v: l(R.V), n: R.N[i].map((y, k) => y * (1 - f) + R.N[j][k] * f)}; }
