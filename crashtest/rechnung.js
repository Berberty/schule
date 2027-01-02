// Aufprall als Rechnung: Das Auto ist ein Gitter aus Massen und Federn, die erst nachgeben, dann bleibend stauchen. Die Puppe darin besteht aus Becken, Brust und Kopf.
// Meter, Kilogramm, Sekunden. x nach vorn, y oben, z rechts, Ruhelage wie in glas-auto/koerper.js. Steifigkeiten und Abstände sind gewählt (README).
const { min, max, abs, hypot, sqrt, sin } = Math, klemm = (x, a = 0, b = 1) => max(a, min(b, x));
export const G = 9.81, DT = 1e-4, GRENZE = { kopf: 80, brust: 60 }, WAND = 2.68, NX = 15, NY = 4, NZ = 5;
export const DX = .382, XS = Array.from({ length: NX }, (_, i) => 2.66 - i * DX), YS = [.15, .55, .97, 1.55], ZS = [-.95, -.48, 0, .48, .95], FZ = -.383, TIEF = .04;      // Mitte des Fahrersitzes; die Puppe ist im alten Auto vermessen, im schwarzen sitzt sie 4 cm tiefer
const nr = (i, j, k) => (i * NY + j) * NZ + k, MASSE = 1300;
export const HINDERNIS = { wand: 'Mauer', halb: 'Halbe Mauer', pfahl: 'Pfahl' };
export class Crash {
  // o: { v (m/s), weich, gurt, sack, ziel, seite (-1 oder 1), zufall }
  constructor(o) {
    Object.assign(this, { o, t: 0, seite: o.seite || 1, F: 0, Fmax: 0, a: 0, stauch: 0, seit: 0, vMax: o.v }); const z = o.zufall || Math.random, n = this.n = NX * NY * NZ, P = this.p = new Float64Array(n * 3), V = this.v = new Float64Array(n * 3), M = this.m = new Float64Array(n); this.f = new Float64Array(n * 3);
    let sum = 0; for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (let k = 0; k < NZ; k++) { const q = nr(i, j, k); P[q * 3] = XS[i]; P[q * 3 + 1] = YS[j]; P[q * 3 + 2] = ZS[k]; V[q * 3] = o.v; const dach = j === 3; M[q] = dach ? (XS[i] < 1.1 && XS[i] > -1.9 ? .5 : .12) : j === 2 ? .7 : 1.2; if (i >= 2 && i <= 3 && j < 2 && abs(ZS[k]) < .6) M[q] *= 2.4; sum += M[q]; } for (let q = 0; q < n; q++) M[q] *= MASSE / sum;
    this.ruhe = P.slice(); const A = [], B = [], L = [], K = [], Y = []; this.ab = [];
    const fest = x => x > 1.0 ? (o.weich ? .08 + .74 * klemm((2.25 - x) / 1.25) : 1.05) : x < -1.6 ? .45 : 1.5;      // wie stark sich ein Abschnitt wehrt
    const feder = (a, b, g) => { const d = hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]), x = (P[a * 3] + P[b * 3]) / 2, y = (P[a * 3 + 1] + P[b * 3 + 1]) / 2, luft = y > 1.0 && (x > 1.0 || x < -1.8) ? .08 : 1, s = fest(x) * luft * g; A.push(a); B.push(b); L.push(d); K.push(1.6e6 * min(1, .35 + s) * (luft < 1 ? .1 : 1)); Y.push(46e3 * s * (.8 + .4 * z())); };
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (let k = 0; k < NZ; k++) for (const [a, b, c, g] of [[1, 0, 0, 1], [0, 1, 0, .8], [0, 0, 1, .8], [1, 1, 0, .35], [1, -1, 0, .35], [1, 0, 1, .35], [1, 0, -1, .35], [0, 1, 1, .4], [0, 1, -1, .4]]) { const I = i + a, J = j + b, Q = k + c; if (I < NX && J >= 0 && J < NY && Q >= 0 && Q < NZ) feder(nr(i, j, k), nr(I, J, Q), g); }
    this.A = Int32Array.from(A); this.B = Int32Array.from(B); this.L = Float64Array.from(L); this.L0 = this.L.slice(); this.K = Float64Array.from(K); this.Y = Float64Array.from(Y);
    this.zelle = []; for (let i = 0; i < NX; i++) if (XS[i] < .5 && XS[i] > -1.5) for (let j = 0; j < 3; j++) for (let k = 0; k < NZ; k++) this.zelle.push(nr(i, j, k)); this.pfz = .30 * (o.ziel === 'pfahl' ? (z() * 2 - 1) : 0); this.puppe = new Puppe(this);
  }
  halb() {
    const { p, v, m, f, A, B, L, L0, K, Y, n, o } = this, dt = DT; f.fill(0);
    for (let i = 0; i < A.length; i++) {
      const a = A[i] * 3, b = B[i] * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = sqrt(x * x + y * y + z * z) || 1e-6, e = d / L0[i]; let q = K[i] * (d - L[i]); const g = Y[i] * (e < .38 ? 1 + (.38 - e) * 60 : 1);      // ganz zusammengedrückt wird es hart
      if (q > Y[i]) { q = Y[i]; L[i] = d - q / K[i]; } else if (q < -g) { q = -g; L[i] = max(.12 * L0[i], d + g / K[i]); }
      const w = ((v[b] - v[a]) * x + (v[b + 1] - v[a + 1]) * y + (v[b + 2] - v[a + 2]) * z) / d; q = (q + 260 * w) / d; f[a] += q * x; f[a + 1] += q * y; f[a + 2] += q * z; f[b] -= q * x; f[b + 1] -= q * y; f[b + 2] -= q * z;
    }
    // Hindernis
    let F = 0; const s = this.seite; for (let q = 0; q < n; q++) { const a = q * 3, tief = p[a] - WAND; if (tief > -.7 && tief > (o.ziel === 'pfahl' ? -.7 : 0)) { const z = p[a + 2], y = p[a + 1]; let N = 0;
      if (o.ziel === 'wand') N = y < 2 ? tief * 2.4e6 : 0; else if (o.ziel === 'halb') N = z * s > -.12 ? tief * 2.4e6 : 0;
      else { const dx = WAND + .2 - p[a], dz = z - this.pfz, r = .40, l = hypot(dx, dz); if (l < r && dx > -.1) { const k = (r - l) * 2.4e6, d = max(0, 1 - .3 * v[a] / 5); N = k * dx / (l || 1); f[a + 2] += k * dz / (l || 1) * .6; } }
      if (N > 0) { N *= v[a] < 0 ? .25 : 1; f[a] -= N; f[a + 2] -= min(.3 * N, m[q] * 300) * klemm(v[a + 2] * 2, -1, 1); f[a + 1] -= min(.3 * N, m[q] * 300) * klemm(v[a + 1] * 2, -1, 1); F += N; } } }
    // Boden: Die Räder tragen und bremsen
    for (let q = 0; q < n; q++) { const a = q * 3, y0 = this.ruhe[a + 1], unten = y0 < .2; f[a + 1] -= m[q] * G; if (unten) { f[a + 1] += m[q] * G * 3.2 - 9e3 * (p[a + 1] - y0) - 260 * v[a + 1]; if (p[a + 1] < .07) f[a + 1] += (.07 - p[a + 1]) * 4e5; const w = hypot(v[a], v[a + 2]); if (this.F0) { const r = 4.5 * m[q] * G * .55 * klemm(w / .3) / (w || 1); f[a] -= r * v[a]; f[a + 2] -= r * v[a + 2]; } } }
    for (let q = 0; q < n; q++) { const a = q * 3, c = dt / m[q]; for (let j = 0; j < 3; j++) { v[a + j] = (v[a + j] + f[a + j] * c) * .99998; p[a + j] += v[a + j] * dt; } }
    if (F > 0) this.F0 = true; this.F += (F - this.F) * dt / .0015; this.Fmax = max(this.Fmax, this.F); let vx = 0, mx = 0; for (const q of this.zelle) { vx += v[q * 3] * m[q]; mx += m[q]; } vx /= mx; const ax = (vx - (this.vz ?? vx)) / dt; this.vz = vx; this.a += (ax - this.a) * dt / .002; this.aMax = max(this.aMax || 0, -this.a / G); this.t += dt; this.puppe.halb(this.a, dt);
  }
  lauf(d) { for (let u = 0; u < d - 1e-9; u += DT) this.halb(); }
  // Ort eines Punktes der Ruhelage im verformten Auto
  ort(x, y, z, aus = [0, 0, 0]) {
    const fx = klemm((XS[0] - x) / DX, 0, NX - 1.001), i = fx | 0, u = (XS[0] - x) / DX - i, such = (l, w) => { let j = 0; while (j < l.length - 2 && w > l[j + 1]) j++; return [j, (w - l[j]) / (l[j + 1] - l[j])]; }, [j, h] = such(YS, y), [k, w] = such(ZS, z), P = this.p; aus[0] = aus[1] = aus[2] = 0;
    for (let c = 0; c < 8; c++) { const g = (c & 1 ? u : 1 - u) * (c & 2 ? h : 1 - h) * (c & 4 ? w : 1 - w), q = nr(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2)) * 3; aus[0] += g * P[q]; aus[1] += g * P[q + 1]; aus[2] += g * P[q + 2]; } return aus;
  }
  get kurz() { const h = this.ort(-1, .5, 0)[0], v = this.ort(2.5, .5, this.o.ziel === 'halb' ? this.seite * .5 : this.o.ziel === 'pfahl' ? this.pfz : 0)[0]; return max(0, 3.5 - (v - h)); }
}
// ---------- Puppe, von der Seite gesehen, im Auto gemessen. Gurt, Airbag, Lenkrad, Scheibe und Armaturenbrett drücken sie zurück ----------
const PB = [-.02, .60], PC = [-.11, .92], PH = [-.10, 1.255], BK = .335, BH = .335;
// Harte Teile vor und über der Puppe, an den Netzen des Autos abgemessen (Ruhelage, Mitte des Fahrersitzes): Da kommt niemand hindurch. Nur das Lenkrad (Säule schiebt sich zusammen) und die Scheibe (beult aus) geben ein Stück nach, und das wird auch gezeichnet.
export const HART = [{ n: 'rad', a: [.393, .745], e: [.534, 1.115], d: .012, weit: .12 }, { n: 'glas', a: [.945, .985], e: [.66, 1.219], d: .004, weit: .03 }, { n: 'glas', a: [.66, 1.219], e: [.30, 1.434], d: .004, weit: .03 }, { n: 'dach', a: [.30, 1.434], e: [.20, 1.420], d: .004, weit: 0 }, { n: 'dach', a: [.20, 1.420], e: [-.72, 1.420], d: .004, weit: 0 }, { n: 'brett', a: [.56, .78], e: [.56, .955], d: .02, weit: 0 }, { n: 'brett', a: [.57, .955], e: [.92, .965], d: .01, weit: 0 }];
// Körper als Kreise: Anteil s auf der Linie Becken zur Brust (oder Hals, Kopf), Halbmesser, Kraft, ab der Rad und Scheibe nachgeben
export const KREISE = [['k', 1, .122, 9e3], ['n', .5, .05, 12e3], ['r', 1.36, .138, 2.9e4], ['r', 1, .138, 2.9e4], ['r', .7, .136, 2.9e4], ['r', .35, .10, 2.9e4], ['r', 0, .112, 2.9e4]];
class Puppe {
  constructor(c) { this.c = c; this.k = { b: { x: PB[0], y: PB[1], vx: 0, vy: 0, m: 38 }, c: { x: PC[0], y: PC[1], vx: 0, vy: 0, m: 28 }, h: { x: PH[0], y: PH[1], vx: 0, vy: 0, m: 5 } }; this.g = { kopf: 0, brust: 0 }; this.mess = { kopf: 0, brust: 0 }; this.ring = { kopf: [], brust: [] }; this.sack = 0; this.rein = 0; this.glas = 0; this.treffer = {}; this.zaehl = 0; this.kraft = {}; this.hart = HART.map(q => ({ ...q, ab: [0, 0], A: [...q.a], E: [...q.e] })); this.glasY = 1.2; this.hand = { x: .40, y: .96, vx: 0, vy: 0 }; }
  // Harte Teile im verformten Auto, gesehen vom Sitz aus
  stelle() {
    const c = this.c, z = FZ, hol = (x, y) => c.ort(x, y - TIEF, z), O = hol(-.5, .5), R = hol(-1, .5), X = [O[0] - R[0], O[1] - R[1], O[2] - R[2]], l = hypot(...X); for (let i = 0; i < 3; i++) X[i] /= l; const h = hypot(X[0], X[2]), Y = [-X[1] * X[0] / h, h, -X[1] * X[2] / h], ein = p => { const d = [p[0] - O[0], p[1] - O[1], p[2] - O[2]]; return [d[0] * X[0] + d[1] * X[1] + d[2] * X[2] - .5, d[0] * Y[0] + d[1] * Y[1] + d[2] * Y[2] + .5]; };
    const M = ein(hol(.5, .85)), N = ein(hol(.25, .85)), w = Math.atan2(M[1] - N[1], M[0] - N[0]), starr = p => { const x = p[0] - .5, y = p[1] - .85; return [M[0] + x * Math.cos(w) - y * sin(w), M[1] + x * sin(w) + y * Math.cos(w)]; }; for (const q of this.hart) { q.A = q.n === 'rad' ? starr(q.a) : ein(hol(...q.a)); q.E = q.n === 'rad' ? starr(q.e) : ein(hol(...q.e)); }
  }
  kreise() { const { b, c: r, h } = this.k; return KREISE.map(([n, s, R, g]) => { const [p, q] = n === 'r' ? [b, r] : [r, h]; return { n, s, R, g, p, q, x: p.x + (q.x - p.x) * s, y: p.y + (q.y - p.y) * s, vx: p.vx + (q.vx - p.vx) * s, vy: p.vy + (q.vy - p.vy) * s }; }); }
  // Abstand eines Kreises zu einem harten Teil: Tiefe (größer 0: berührt) und Richtung weg davon
  nah(q, x, y, R) { const ax = q.A[0] + q.ab[0], ay = q.A[1] + q.ab[1], dx = q.E[0] - q.A[0], dy = q.E[1] - q.A[1], u = klemm(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)), nx = x - ax - u * dx, ny = y - ay - u * dy, d = hypot(nx, ny) || 1e-6; return [R + q.d - d, nx / d, ny / d, u]; }
  get tiefe() { let m = 0, wo = ''; for (const k of this.kreise()) for (const q of this.hart) { const t = this.nah(q, k.x, k.y, k.R)[0]; if (t > m) { m = t; wo = k.n + k.s + ' ' + q.n; } } return [m, wo]; }
  halb(a, dt) {
    const c = this.c, o = c.o, { b, c: r, h } = this.k, ms = c.t * 1000, K = { b: [0, 0], c: [0, 0], h: [0, 0] }; if (c.F0) { this.tF ??= ms; }
    const t = this.tF === undefined ? 0 : ms - this.tF; this.sack = o.sack && this.tF !== undefined ? klemm((t - 14) / 22) * (1 - .55 * klemm((t - 75) / 90)) : 0; if (this.zaehl % 5 === 0) this.stelle(); if (this.zaehl % 20 === 0) { const q = c.ort(.5, .9 - TIEF, FZ), w = c.ort(-.5, .5 - TIEF, FZ); this.rein = max(0, 1.0 - (q[0] - w[0])); } const re = this.rein, ru = this.ruck = {};
    // Rumpf und Hals halten die Abstände, der Rumpf ist steif, der Hals weich
    const stab = (p, q, l, k, d, n, m) => { const x = q.x - p.x, y = q.y - p.y, e = hypot(x, y), f = (k * (e - l) + d * ((q.vx - p.vx) * x + (q.vy - p.vy) * y) / e) / e; K[n][0] += f * x; K[n][1] += f * y; K[m][0] -= f * x; K[m][1] -= f * y; }; stab(b, r, BK, 4e5, 1500, 'b', 'c'); stab(r, h, BH, 1.6e5, 420, 'c', 'h');
    const w1 = Math.atan2(r.x - b.x, r.y - b.y), w2 = Math.atan2(h.x - r.x, h.y - r.y), neig = (p, q, l, M, n, m) => { const x = (q.x - p.x) / l, y = (q.y - p.y) / l; K[m][0] += M * y / l; K[m][1] -= M * x / l; K[n][0] -= M * y / l; K[n][1] += M * x / l; }, om2 = ((h.vx - r.vx) * (h.y - r.y) - (h.vy - r.vy) * (h.x - r.x)) / BH / BH, om1 = ((r.vx - b.vx) * (r.y - b.y) - (r.vy - b.vy) * (r.x - b.x)) / BK / BK;
    const bieg = w2 - w1 - .30; neig(r, h, BH, -110 * bieg - 3.5 * (om2 - om1) - (abs(bieg) > .6 ? (abs(bieg) - .6) * 2600 * Math.sign(bieg) + 14 * (om2 - om1) : 0), 'c', 'h'); neig(b, r, BK, -160 * (w1 + .27) - 12 * om1 - (w1 > .85 ? (w1 - .85) * 9000 + 60 * om1 : 0), 'b', 'c');
    const stoss = (p, n, tief, k, d, vn, nx, ny, name, grenz = 1e9) => { if (tief <= 0) return 0; const f = min(grenz, max(0, k * tief - d * vn * min(1, tief * 30))); K[n][0] += f * nx; K[n][1] += f * ny; this.treffer[name] ??= c.t; this.kraft[name] = f; return f; }; this.kraft = {};
    // Sitz und Lehne
    stoss(b, 'b', .60 - b.y, 9e4, 900, b.vy, 0, 1, 'sitz'); stoss(r, 'c', PC[0] - .005 - r.x, 6e4, 1500, r.vx, 1, 0, 'lehne'); stoss(b, 'b', PB[0] - .005 - b.x, 6e4, 1500, b.vx, 1, 0, 'lehne2'); stoss(h, 'h', PH[0] - .07 - h.x, 2e4, 200, h.vx, 1, 0, 'stuetze');
    if (o.gurt) { stoss(b, 'b', b.x - PB[0] - .015, 1.5e5, 900, -b.vx, -.95, -.3, 'gurt2', 11e3); stoss(r, 'c', r.x - PC[0] - .025, 7e4, 700, -r.vx, -1, .05, 'gurt', 5.2e3 + max(0, r.x - PC[0] - .27) * 1e4); }
    stoss(b, 'b', b.x - PB[0] - .15 + re * .8, 2.2e5, 700, -b.vx, -1, 0, 'knie', 16e3 + max(0, b.x - PB[0] - .19 + re * .8) * 1.2e6);                                 // Knie am Armaturenbrett
    if (this.sack > .05) { const s = this.sack, rx = .335 - re; for (const [p, n, rad, k] of [[h, 'h', .11, 1.0e4], [r, 'c', .13, 1.1e4]]) { const d = p.x + rad - (rx - .15 * s); stoss(p, n, abs(p.y - .98) < .42 ? d : 0, k * s, n === 'h' ? 130 : 420, -p.vx, -1, 0, n === 'h' ? 'sackkopf' : 'sackbrust'); } }
    for (const k of this.kreise()) for (const q of this.hart) {
      if (k.s === 0 && q.n === 'brett') continue; const [t0, nx, ny, u] = this.nah(q, k.x, k.y, k.R); if (t0 <= 0) continue; const steif = k.n === 'r' ? 1.2e6 : 1.3e6; let f = steif * t0 - (k.n === 'r' ? 2200 : 500) * min(0, k.vx * nx + k.vy * ny);
      if (q.weit && f > k.g) { const w = min(t0, (f - k.g) / steif), x = q.ab[0] - nx * w, y = q.ab[1] - ny * w, l = hypot(x, y); if (l < q.weit) { q.ab = [x, y]; f = k.g; } }
      f = max(0, f); const A = k.n === 'r' ? 'b' : 'c', B = k.n === 'r' ? 'c' : 'h'; K[A][0] += f * nx * (1 - k.s); K[A][1] += f * ny * (1 - k.s); K[B][0] += f * nx * k.s; K[B][1] += f * ny * k.s; const name = { rad: k.n === 'k' ? 'kranz' : 'lenkrad', glas: 'scheibe', dach: 'dach', brett: 'brett' }[q.n]; this.treffer[name] ??= c.t; this.kraft[name] = f;
      if (q.n === 'glas') { if (!this.glas) this.glasY = q.a[1] + (q.e[1] - q.a[1]) * u; this.glas = max(.005, hypot(...q.ab)); }
    }
    for (const [n, p] of [['b', b], ['c', r], ['h', h]]) { const ex = K[n][0] / p.m, ey = K[n][1] / p.m; p.vx += (ex - a) * dt; p.vy += (ey - G) * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (t > 130) { const z = 1 - 9 * dt; p.vx *= z; p.vy *= z; } if (n !== 'b') ru[n] = [ex / G, ey / G]; }
    // Gelenke haben Anschläge: Rumpf und Hals lassen sich nicht weiter falten
    for (const [p, q, l, ab, u, w] of [[b, r, BK, 0, -.55, 1.15], [r, h, BH, 1, -.55, .62]]) { const x = q.x - p.x, y = q.y - p.y, n = ab ? Math.atan2(r.x - b.x, r.y - b.y) + .30 : 0, a0 = Math.atan2(x, y), d = Math.atan2(sin(a0 - n), Math.cos(a0 - n)), e = klemm(d, u, w); if (e !== d) { const L = hypot(x, y), zx = p.x + L * sin(n + e), zy = p.y + L * Math.cos(n + e), f = min(1, dt / .004); q.x += (zx - q.x) * f; q.y += (zy - q.y) * f; q.vx += (p.vx - q.vx) * f; q.vy += (p.vy - q.vy) * f; } }
    { const q = this.hand, los = t > 30 ? 1 : 0; q.vx += (-a * los + (los ? 0 : (.40 - re - q.x) * 4e4 - 300 * q.vx)) * dt; q.vy += los ? -G * dt : 0; q.x += q.vx * dt; q.y += q.vy * dt; const sx = r.x + .03, sy = r.y + .12, dx = q.x - sx, dy = q.y - sy, l = hypot(dx, dy); if (l > .54) { q.x = sx + dx / l * .54; q.y = sy + dy / l * .54; q.vx = r.vx; q.vy *= .99; } const vorn = .60 - re - .3 * max(0, q.y - 1); if (q.x > vorn) { q.x = vorn; q.vx = min(0, q.vx) * .5; } for (const w of this.hart) { const [t0, nx, ny] = w.n === 'rad' ? [0] : this.nah(w, q.x, q.y, .05); if (t0 > 0) { q.x += nx * t0; q.y += ny * t0; const v = min(0, q.vx * nx + q.vy * ny); q.vx -= v * nx; q.vy -= v * ny; } } if (q.y < .68) { q.y = .68; q.vy = 0; q.vx *= .999; } }
    this.zaehl++; for (const [n, q] of [['kopf', 'h'], ['brust', 'c']]) { const w = hypot(ru[q][0], ru[q][1]); this.g[n] += (w - this.g[n]) * dt / .0015; if (c.F0 && t < 170 && this.zaehl % 5 === 0) { const l = this.ring[n]; l.push(w); if (l.length > 6) l.shift(); if (l.length === 6) this.mess[n] = max(this.mess[n], min(...l)); } const R = this[n + 'R'] ||= [0, 0]; for (const i of [0, 1]) R[i] += (ru[q][i] - R[i]) * dt / .002; }
  }
}
