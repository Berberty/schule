// Rechnung ohne Grafik: Spiegel aus Sechsecken, flimmernde Luft, Sterne auf Keplerbahnen und das Bild, das der Spiegel daraus macht (Fraunhofer-Beugung mit schneller Fourier-Transformation).
const { sin, cos, sqrt, PI, floor, round, min, max, log, abs, asinh, exp, atan2, hypot } = Math;
export const ALLE = 798, BRENN = 34.5, WELLE = 2.2e-6, R0 = .92;                 // R0: so große Stücke Luft sind bei 2,2 Mikrometern noch glatt (0,155 m bei grünem Licht, mittlere Nacht)
export function zufall(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const glocke = r => { const u = sqrt(-2 * log(r() + 1e-12)), w = 2 * PI * r(); return [u * cos(w), u * sin(w)]; };

// ---------- Hauptspiegel ---------- Sechsecke im Wabengitter (Meter), sechsfach symmetrisch, innen Platz für 61 Stücke
export const WABE = 1.26;                                                         // Abstand der Mitten
export const segmente = (() => {
  const p = []; for (let q = -20; q <= 20; q++) for (let r = -20; r <= 20; r++) { const x = WABE * (q + r / 2), y = WABE * r * sqrt(3) / 2; p.push({ q, r, x, y, d: round((q * q + q * r + r * r)) }); }
  const ring = p.filter(s => max(abs(s.q), abs(s.r), abs(s.q + s.r)) > 4).sort((a, b) => a.d - b.d), feld = []; for (let i = 0; feld.length < ALLE && i < ring.length;) { const g = ring.filter(s => s.d === ring[i].d); i += g.length; if (feld.length + g.length <= ALLE) feld.push(...g); }
  const start = { x: 6.3, y: 4.4 }; for (const s of feld) s.weg = hypot(s.x - start.x, s.y - start.y); return feld.sort((a, b) => a.weg - b.weg);      // Reihenfolge: Der Spiegel wächst von einem Stück aus
})();
export const anzahl = k => max(1, round(1 + (ALLE - 1) * k * k));                 // Regler 0 bis 1
export function breite(n) { return n >= ALLE ? 39 : 1.4 + (39 - 1.4) * (segmente[n - 1].weg / segmente[ALLE - 1].weg); }

// ---------- schnelle Fourier-Transformation ----------
class Fft {
  constructor(n) { this.n = n; this.c = new Float32Array(n / 2); this.s = new Float32Array(n / 2); for (let i = 0; i < n / 2; i++) { this.c[i] = cos(2 * PI * i / n); this.s[i] = -sin(2 * PI * i / n); } this.u = new Uint16Array(n); const b = Math.log2(n); for (let i = 0; i < n; i++) { let x = i, y = 0; for (let j = 0; j < b; j++) { y = y << 1 | x & 1; x >>= 1; } this.u[i] = y; } }
  zeile(a, b, o) { const { n, c, s, u } = this; for (let i = 0; i < n; i++) { const j = u[i]; if (j > i) { let t = a[o + i]; a[o + i] = a[o + j]; a[o + j] = t; t = b[o + i]; b[o + i] = b[o + j]; b[o + j] = t; } }
    for (let l = 1; l < n; l <<= 1) { const w = n / (2 * l); for (let i = 0; i < n; i += 2 * l) for (let j = 0, k = 0; j < l; j++, k += w) { const p = o + i + j, q = p + l, x = a[q] * c[k] - b[q] * s[k], y = a[q] * s[k] + b[q] * c[k]; a[q] = a[p] - x; b[q] = b[p] - y; a[p] += x; b[p] += y; } } }
  drehe(a) { const n = this.n; for (let y = 0; y < n; y++) for (let x = y + 1; x < n; x++) { const p = y * n + x, q = x * n + y, t = a[p]; a[p] = a[q]; a[q] = t; } }
  zwei(a, b) { const n = this.n; for (let y = 0; y < n; y++) this.zeile(a, b, y * n); this.drehe(a); this.drehe(b); for (let y = 0; y < n; y++) this.zeile(a, b, y * n); }      // Ergebnis liegt gespiegelt (x und y vertauscht)
}

// ---------- Luft ---------- Kolmogorow-Turbulenz auf 512 × 512 Punkten, zwei Schichten, die der Wind vorbeischiebt
const L = 512, DX = 39 / 128;
export class Luft {
  constructor() {
    const r = zufall(7), f = new Fft(L), dk = 1 / (L * DX), neu = () => [new Float32Array(L * L), new Float32Array(L * L)], voll = neu(), rest = neu(), weich = neu();
    for (let j = 0; j < L; j++) for (let i = 0; i < L; i++) { const kx = (i < L / 2 ? i : i - L) * dk, ky = (j < L / 2 ? j : j - L) * dk, k2 = kx * kx + ky * ky, o = j * L + i, [a, b] = glocke(r); if (!o) continue;
      const h = sqrt(.0229 * R0 ** (-5 / 3) * (k2 + 1 / 625) ** (-11 / 6)) * dk, k = sqrt(k2), fein = k * k / (k * k + .75 * .75), lag = .05; voll[0][o] = a * h; voll[1][o] = b * h; const q = fein * 1.2 + lag * (1 - fein); rest[0][o] = a * h * q; rest[1][o] = b * h * q; const w = exp(-k2 / (.085 * .085)) * k2 / (k2 + .03 * .03); weich[0][o] = a * h * w; weich[1][o] = b * h * w; }
    for (const x of [voll, rest, weich]) f.zwei(x[0], x[1]); this.voll = voll; this.rest = rest; this.weich = weich; this.t = 0;
  }
  // Versatz der zwei Schichten in Gitterpunkten
  wo() { const t = this.t; return [t * 26, t * 9, -t * 13, t * 21]; }
  hol(f, x, y) { const i = floor(x), j = floor(y), u = x - i, v = y - j, a = i & 511, b = i + 1 & 511, c = (j & 511) * L, d = (j + 1 & 511) * L; return (f[c + a] * (1 - u) + f[c + b] * u) * (1 - v) + (f[d + a] * (1 - u) + f[d + b] * u) * v; }
  welle(x, y) { const [a, b, c, d] = this.wo(); return (this.hol(this.weich[0], x / DX + a + 900, y / DX + b + 900) + this.hol(this.weich[1], x / DX + c + 9000, y / DX + d + 900)) * .7071; }      // weiche Verbiegung für die Anschauung, x und y in Metern
}

// ---------- Sterne ---------- S2 mit veröffentlichten Bahndaten (GRAVITY), die übrigen frei erfunden, aber mit demselben Gesetz
const G = PI / 180, S2 = { a: .125, e: .8844, i: 134.7, O: 228.19, w: 66.28, t0: 2018.38, m: 13.9, s2: true };
export const UMLAUF = 16.05, ANFANG = 2010.4;
const sterne = (() => { const r = zufall(41), l = [S2]; for (let i = 0; i < 74; i++) { const innen = i < 15, a = innen ? .1 + .3 * r() : .3 + .62 * sqrt(r()); l.push({ a, e: sqrt(r()) * (innen ? .8 : .55), i: Math.acos(2 * r() - 1) / G, O: 360 * r(), w: 360 * r(), t0: 2000 + 300 * r(), m: innen ? 14.7 + 2 * r() : i < 21 ? 14.1 + r() : 15.4 + 2.9 * sqrt(r()) }); } for (const s of l) { s.P = UMLAUF * (s.a / .125) ** 1.5; const O = s.O * G, w = s.w * G, c = cos(s.i * G); s.A = s.a * (cos(O) * cos(w) - sin(O) * sin(w) * c); s.B = s.a * (sin(O) * cos(w) + cos(O) * sin(w) * c); s.F = s.a * (-cos(O) * sin(w) - sin(O) * cos(w) * c); s.G = s.a * (-sin(O) * sin(w) + cos(O) * cos(w) * c); s.h = 10 ** (-.4 * (s.m - 14)); } return l; })();
export function ort(s, jahr) { let M = 2 * PI * ((jahr - s.t0) / s.P % 1), E = M + s.e * sin(M); for (let i = 0; i < 12; i++) E -= (E - s.e * sin(E) - M) / (1 - s.e * cos(E)); const X = cos(E) - s.e, Y = sqrt(1 - s.e * s.e) * sin(E); return [-(s.B * X + s.G * Y), -(s.A * X + s.F * Y)]; }      // Bogensekunden, rechts und unten positiv (Osten links, Norden oben)
export const s2 = jahr => ort(S2, jahr), STERNE = sterne;

// ---------- Bild ----------
export const N = 256, PX = WELLE / (N * DX) / G * 3600, FELD = .62;               // Bogensekunden je Bildpunkt (0,0058) und Halbmesser des runden Ausschnitts
export class Bild {
  constructor(luft) { this.luft = luft; this.f = new Fft(N); const n = N * N; this.a = new Float32Array(n); this.b = new Float32Array(n); this.sz = new Float32Array(n); this.acc = new Float32Array(n); this.maske = new Float32Array(128 * 128); this.teil = 0; this.n = 0; this.jahr = -1; this.r = zufall(3); this.erst = true; this.spitze = .02;
    this.stueck = segmente.map(s => { const m = new Map(), u = 4; for (let j = -3 * u; j <= 3 * u; j++) for (let i = -3 * u; i <= 3 * u; i++) { const x = (i + .5) / u * DX, y = (j + .5) / u * DX, k = WABE / 2; if (abs(x) > k || abs(x / 2 + y * .8660254) > k || abs(x / 2 - y * .8660254) > k) continue; const a = floor((s.x + x) / DX + 64), b = floor((s.y + y) / DX + 64); if (a < 0 || b < 0 || a > 127 || b > 127) continue; m.set(b * 128 + a, (m.get(b * 128 + a) || 0) + 1 / u / u); } return [...m]; }); }
  baue(n) { if (n === this.n) return; if (n < this.n) { this.maske.fill(0); this.n = 0; } for (let i = this.n; i < n; i++) for (const [p, w] of this.stueck[i]) this.maske[p] = min(1, this.maske[p] + w); this.n = n; }
  szene(jahr) { if (jahr === this.jahr) return; this.jahr = jahr; const z = this.sz; z.fill(0); for (const s of sterne) { const [x, y] = ort(s, jahr), X = x / PX + N / 2, Y = y / PX + N / 2, i0 = round(X), j0 = round(Y); for (let j = j0 - 3; j <= j0 + 3; j++) for (let i = i0 - 3; i <= i0 + 3; i++) z[(j & 255) * N + (i & 255)] += s.h * exp(-((i - X) ** 2 + (j - Y) ** 2) / 1.3) / (1.3 * PI); } }
  // z: n Stücke, luft 0 bis 1, regel 0 bis 1 (Ausgleich), jahr. Ein Aufruf rechnet ein Drittel, damit das Handy nicht stockt. Rückgabe: true, wenn ein Bild fertig ist
  schritt(z) {
    const { a, b, f, maske: m } = this, n2 = N * N;
    if (this.teil === 0) { this.baue(z.n); this.szene(z.jahr); a.fill(0); b.fill(0); const [p, q, r, s] = this.luft.wo(), P = floor(p), Q = floor(q), R = floor(r), S = floor(s), V = this.luft.voll, X = this.luft.rest, l = z.luft * .7071, g = 1 - z.regel, h = z.regel;
      for (let j = 0; j < 128; j++) { const o1 = (j + Q & 511) * L, o2 = (j + S & 511) * L; for (let i = 0; i < 128; i++) { const w = m[j * 128 + i]; if (!w) continue; const u = o1 + (i + P & 511), v = o2 + (i + R & 511), ph = l ? l * (g * (V[0][u] + V[1][v]) + h * (X[0][u] + X[1][v])) : 0; a[j * N + i] = w * cos(ph); b[j * N + i] = w * sin(ph); } } f.zwei(a, b); this.teil = 1; return false; }
    if (this.teil === 1) { let s = 0; for (let i = 0; i < n2; i++) { const v = a[i] * a[i] + b[i] * b[i]; a[i] = v; s += v; } s = 1 / s; for (let j = 0; j < N; j++) for (let i = j; i < N; i++) { const p = j * N + i, q = i * N + j, t = a[p] * s; a[p] = a[q] * s; a[q] = t; } b.set(this.sz); f.zwei(a, b); this.teil = 2; return false; }
    for (let j = 0; j <= N / 2; j++) for (let i = 0; i < N; i++) { const p = j * N + i, q = (N - j & 255) * N + (N - i & 255); if (q < p) continue; const pr = (a[p] + a[q]) / 2, pi = (b[p] - b[q]) / 2, sr = (b[p] + b[q]) / 2, si = (a[q] - a[p]) / 2, x = pr * sr - pi * si, y = pr * si + pi * sr; a[p] = x; b[p] = -y; a[q] = x; b[q] = y; }      // Faltung; zum Zurückrechnen gleich konjugiert
    f.zwei(a, b); const k = this.erst ? 1 : z.luft > .02 ? .3 : .8, c = this.acc; this.erst = false; let sp = 0; for (let i = 0; i < n2; i++) { c[i] += (a[i] / n2 - c[i]) * k; if (c[i] > sp) sp = c[i]; } this.spitze += (sp - this.spitze) * (this.spitze === .02 ? 1 : .5); this.teil = 0; return true;
  }
  // In Farbe: Infrarot ist unsichtbar, deshalb eine eigene Farbtafel. Wenig Spiegel heißt wenig Licht und Körnung aus einzelnen Lichtteilchen
  male(d, n) {
    const c = this.acc, hell = (n / ALLE) ** .13, photonen = 9000 * n / ALLE * 90, norm = 1 / (this.spitze ** .72 * .2 ** .28), weich = .012, sk = 1 / asinh(1 / weich), r = this.r;
    for (let i = 0; i < N * N; i++) { let v = max(0, c[i]); const e = v * photonen; if (e < 4000) v = max(0, v + sqrt(e + .02) * (r() + r() + r() - 1.5) * 2 / photonen); v = asinh(v * norm / weich) * sk * hell; const k = min(255, v * 255 | 0) * 3; d[i * 4] = FARBE[k]; d[i * 4 + 1] = FARBE[k + 1]; d[i * 4 + 2] = FARBE[k + 2]; d[i * 4 + 3] = 255; }
  }
}
const FARBE = (() => { const t = new Uint8Array(768), p = [[0, 5, 8, 22], [.12, 14, 18, 50], [.3, 92, 34, 52], [.5, 214, 92, 36], [.72, 255, 186, 92], [1, 255, 252, 240]]; for (let i = 0; i < 256; i++) { const x = i / 255; let j = 0; while (j < p.length - 2 && x > p[j + 1][0]) j++; const u = (x - p[j][0]) / (p[j + 1][0] - p[j][0]); for (let k = 0; k < 3; k++) t[i * 3 + k] = p[j][k + 1] + (p[j + 1][k + 1] - p[j][k + 1]) * u; } return t; })();
