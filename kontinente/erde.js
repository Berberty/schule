// Rechnung ohne Grafik: Drehungen, Umpolungen, Messkurve, Passung der Küsten. Einheiten: km, Millionen Jahre
export const R = 6371, { sin, cos, min, max, abs, sqrt, acos, asin, atan2, hypot, PI, exp, round, floor } = Math, G = PI / 180;
export const vek = (la, lo) => [cos(la * G) * cos(lo * G), cos(la * G) * sin(lo * G), sin(la * G)], ort = p => [asin(max(-1, min(1, p[2]))) / G, atan2(p[1], p[0]) / G];
export const pkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, weit = (a, b) => R * 2 * asin(min(1, hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 2));
// Drehungen als Quaternion [x, y, z, w]
export const mal = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const kehr = q => [-q[0], -q[1], -q[2], q[3]], dreh = (q, v) => { const t = kreuz(q, v).map(x => 2 * x), k = kreuz(q, t); return [v[0] + q[3] * t[0] + k[0], v[1] + q[3] * t[1] + k[1], v[2] + q[3] * t[2] + k[2]]; };
export const um = (achse, w) => { const a = norm(achse), s = sin(w / 2); return [a[0] * s, a[1] * s, a[2] * s, cos(w / 2)]; }, rund = q => { const l = hypot(...q); return q.map(x => x / l); };
export function zwischen(a, b, t) { let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; if (d < 0) { b = b.map(x => -x); d = -d; } if (d > .9995) return rund(a.map((x, i) => x + (b[i] - x) * t)); const w = acos(min(1, d)), s = sin(w), u = sin((1 - t) * w) / s, v = sin(t * w) / s; return a.map((x, i) => x * u + b[i] * v); }

// Zeiten, in denen das Erdfeld gepolt war wie heute (Cande und Kent 1995)
export const NORMAL = [[0, .78], [.99, 1.07], [1.77, 1.95], [2.581, 3.04], [3.11, 3.22], [3.33, 3.58], [4.18, 4.29], [4.48, 4.62], [4.8, 4.89], [4.98, 5.23], [5.894, 6.137], [6.269, 6.567], [6.935, 7.091], [7.432, 7.562], [7.65, 8.072], [8.225, 8.257], [8.699, 9.025], [9.23, 9.308], [9.58, 9.642], [9.74, 9.88], [9.92, 10.949], [11.052, 11.099], [11.476, 11.531], [11.935, 12.078], [12.184, 12.401], [12.678, 12.708], [12.775, 12.819], [12.991, 13.139], [13.302, 13.51], [13.703, 14.076], [14.178, 14.612], [14.8, 14.888], [15.034, 15.155], [16.014, 16.293], [16.327, 16.488], [16.556, 16.726], [17.277, 17.615], [18.281, 18.781], [19.048, 20.131], [20.518, 20.725], [20.996, 21.32], [21.768, 21.859], [22.588, 22.75], [22.804, 23.069], [23.353, 23.535], [23.677, 23.8], [23.999, 24.118], [24.73, 24.781], [24.835, 25.183], [25.823, 25.951], [25.992, 26.554], [27.027, 27.972], [28.283, 28.512], [28.578, 28.745], [29.401, 29.662], [29.765, 30.098], [30.479, 30.939], [33.058, 33.545], [34.655, 34.94]];
export const polung = a => NORMAL.some(([u, o]) => a >= u && a < o) ? 1 : 0;
export const BREIT = (9.92 + 10.949) / 2;                                      // der breite Streifen, an dem man misst

// Messfahrt: Alter unter dem Schiff, daraus die Magnetkurve. Gerechnet: Streifen im Gestein, gemessen 3 km darüber
export class Fahrt {
  constructor(d) { Object.assign(this, d); this.ende = this.km0 + this.schritt * (this.alter.length - 1); this.zwilling = [-1, 1].map(s => this.stelle(BREIT, s)); }
  alt(km) { const i = max(0, min(this.alter.length - 1.001, (km - this.km0) / this.schritt)), k = floor(i); return this.alter[k] + (this.alter[k + 1] - this.alter[k]) * (i - k); }
  stelle(a, seite) { let u = 0, o = seite * 470; for (let i = 0; i < 50; i++) { const m = (u + o) / 2; if (this.alt(m) < a) u = m; else o = m; } return (u + o) / 2; }
  kurve(tau = 0) {                                                             // tau: vor so vielen Millionen Jahren
    const n = 401, D = 2, x0 = -400, m = []; for (let i = -60; i < n + 60; i++) m.push(polung(this.alt(x0 + i * D) + tau) * 2 - 1);
    const k = []; for (let j = -60; j <= 60; j++) { const x = j * D; k.push((5 / (x * x + 25) - 14 / (x * x + 196)) * D / PI); }
    const y = []; for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j <= 120; j++) s += m[i + j] * k[j]; y.push(s); } const mi = y.reduce((a, b) => a + b) / n; return y.map(v => v - mi);
  }
  punkt(km, quer = 0) { const c = this.mitte, p = this.pol, k = hypot(...kreuz(p, c)), a = dreh(um(p, km / R / k), c); return quer ? norm(a.map((x, i) => x + (p[i] - pkt(a, p) * a[i]) / k * quer / R)) : a; }
}

// Küste gegen Küste: Abstand mit Vorzeichen zu einem Umriss (innen positiv) auf einem Gradraster
export class Umriss {
  constructor(ringe, g = { w: -32, o: 62, s: -46, n: 46 }) {
    this.g = g; this.b = (g.o - g.w) * 2 + 1; this.h = (g.n - g.s) * 2 + 1; this.f = new Float32Array(this.b * this.h); const P = ringe.flat(), L = ringe.map(r => r.map(ort));
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.b; i++) { const la = g.s + j / 2, lo = g.w + i / 2, v = vek(la, lo); let d = 9; for (const p of P) { const q = (p[0] - v[0]) ** 2 + (p[1] - v[1]) ** 2 + (p[2] - v[2]) ** 2; if (q < d) d = q; } let drin = false; for (const r of L) for (let a = 0, b = r.length - 1; a < r.length; b = a++) if ((r[a][0] > la) !== (r[b][0] > la) && lo < (r[b][1] - r[a][1]) * (la - r[a][0]) / (r[b][0] - r[a][0]) + r[a][1]) drin = !drin; this.f[j * this.b + i] = sqrt(d) * R * (drin ? 1 : -1); }
  }
  wert(v) { const g = this.g, [la, lo] = ort(v), x = (lo - g.w) * 2, y = (la - g.s) * 2; if (x < 0 || y < 0 || x >= this.b - 1 || y >= this.h - 1) return -2000; const i = floor(x), j = floor(y), a = x - i, c = y - j, f = this.f, k = j * this.b + i; return (f[k] * (1 - a) + f[k + 1] * a) * (1 - c) + (f[k + this.b] * (1 - a) + f[k + this.b + 1] * a) * c; }
  weg(v) { const [la, lo] = ort(v), e = .4, n = [-sin(la * G) * cos(lo * G), -sin(la * G) * sin(lo * G), cos(la * G)], o = [-sin(lo * G), cos(lo * G), 0], a = this.wert(vek(la + e, lo)) - this.wert(vek(la - e, lo)), b = this.wert(vek(la, lo + e)) - this.wert(vek(la, lo - e)), k = cos(la * G); return norm([0, 1, 2].map(i => -(a * n[i] + b / k * o[i]))); }      // Richtung nach draußen
}
// Stück gegen Umriss: harte Kanten. q wird so gedreht, dass kein Randpunkt tiefer als tief km eindringt
export function raus(q, rand, umriss, mitte, tief) {
  for (let n = 0; n < 14; n++) {
    let p = null, t = tief; for (const r of rand) { const v = dreh(q, r), d = umriss.wert(v); if (d > t) { t = d; p = v; } } if (!p) return [q, true]; const a = kreuz(p, umriss.weg(p)), c = dreh(q, mitte), k = 2 * pkt(a, c), m = a.map((x, i) => x + k * c[i]), w = min(.03, (t - tief + 2) / R) / pkt(a, m); q = rund(mal(um(m, hypot(...m) * w), q));
  } return [q, false];
}
