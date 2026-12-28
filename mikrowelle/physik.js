// Rechnung ohne Grafik: Wellen im Garraum (zweidimensional, von oben gesehen), Erwärmung der Speise. Längen in Metern.
export const F = 2.45e9, C = 299792458, LAMBDA = C / F;                          // Frequenz üblicher Haushaltsgeräte, Wellenlänge 12,2 cm
export const N = 66, DX = .005, SEITE = N * DX;                                   // Garraum 33 cm × 33 cm in 5-mm-Feldern
const K = .7, W = 2 * Math.PI * F * DX * K / C;                                   // Courant-Zahl, Phase je Rechenschritt
export const PERIODE = 2 * Math.PI / W;                                           // Rechenschritte je Schwingung
export class Wellen {                                                            // Wellengleichung, Metallwände: Feld am Rand null. Der Sender strahlt durch die Öffnung rechts hinten.
  constructor(speise = 0) { this.speise = speise; this.leer(); }
  leer() { const n = N + 1; this.a = new Float32Array(n * n); this.b = new Float32Array(n * n); this.t = 0; this.an = true; }
  schritt() {
    const n = N + 1, { a, b } = this, k = K * K, r2 = (this.speise / DX) ** 2, m = N / 2; this.t++;
    for (let j = 1; j < N; j++) for (let i = 1; i < N; i++) { const q = j * n + i, d = r2 && (i - m) ** 2 + (j - m) ** 2 < r2 ? .0025 : .0015; b[q] = ((2 - k * 4) * a[q] + k * (a[q - 1] + a[q + 1] + a[q - n] + a[q + n]) - (1 - d) * b[q]) / (1 + d); }      // d: Verluste, in der Speise größer
    if (this.an) { const s = Math.sin(W * this.t) * Math.min(1, this.t / PERIODE); for (let j = 13; j <= 23; j++) b[j * n + N - 2] += .06 * s * Math.sin(Math.PI * (j - 12) / 12); }
    this.a = b; this.b = a;
  }
}
// Mittlere Stärke (Feld im Quadrat) nach dem Einschwingen: Dort wird die Speise heiß
export function staerke(radius) {
  const w = new Wellen(radius), s = new Float32Array((N + 1) ** 2); for (let i = 0; i < 2600; i++) w.schritt();
  const z = Math.round(PERIODE * 8); for (let i = 0; i < z; i++) { w.schritt(); for (let q = 0; q < s.length; q++) s[q] += w.a[q] ** 2 / z; } return s;
}
export class Speise {                                                            // Temperatur je Feld, im Bezug der Speise. Gesamtwärme mit und ohne Drehen gleich.
  constructor(radius, st) { this.r = radius; this.st = st; this.n = 54; this.T = new Float32Array(this.n ** 2); this.neu(); }
  neu() { this.T.fill(20); this.w = 0; this.t = 0; }
  ort(i) { return ((i + .5) / this.n * 2 - 1) * this.r; }
  in(i, j) { return this.ort(i) ** 2 + this.ort(j) ** 2 < this.r ** 2; }
  heize(dt, dreh) {                                                              // dt in Sekunden, eine Umdrehung in 12 s
    const { n, T, st } = this; this.t += dt; if (dreh) this.w += dt / 12 * 2 * Math.PI; const c = Math.cos(this.w), s = Math.sin(this.w), P = this.P ||= new Float32Array(n * n); let sum = 0, z = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (this.in(i, j)) { const x = this.ort(i), y = this.ort(j), u = Math.round((x * c + y * s) / DX + N / 2), v = Math.round((-x * s + y * c) / DX + N / 2); sum += P[j * n + i] = st[v * (N + 1) + u]; z++; }
    const A = this.A ||= new Float32Array(n * n); A.set(T); const k = Math.min(.2, .012 * dt);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (this.in(i, j)) { const q = j * n + i; let l = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (this.in(i + a, j + b)) l += A[(j + b) * n + i + a] - A[q]; T[q] = Math.min(100, A[q] + k * l + dt * .72 * P[q] / (sum / z)); }
  }
  werte() { const { n, T } = this, a = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (this.in(i, j)) a.push(T[j * n + i]); a.sort((x, y) => x - y); return [a[a.length * .03 | 0], a[a.length * .97 | 0]]; }
}
// Reines Wasser bei 25 °C nach Debye: Wie tief kommt eine Welle der Frequenz f, bis nur noch 37 % ihrer Leistung übrig sind? Dazu die Wellenlänge im Wasser.
export function wasser(f) {
  const w = 2 * Math.PI * f * 8.27e-12, e0 = 78.4, eu = 5.2, r = eu + (e0 - eu) / (1 + w * w), i = (e0 - eu) * w / (1 + w * w), b = Math.hypot(r, i), n = Math.sqrt((b + r) / 2), k = Math.sqrt((b - r) / 2); return { tiefe: C / (4 * Math.PI * f * k), lambda: C / f / n };
}
// Welle vor einem Metallgitter mit Schlitzen, von oben gesehen: 65 cm lang, 36 cm breit, seitlich fortgesetzt. Enden schlucken die Welle.
export const GX = 130, GY = 72, WAND = 66, LOECHER = [.1, 2, 4, 6, 8, 10], RASTER = [8, 8, 12, 18, 24, 24];       // Lochbreite in cm, Abstand der Löcher in Feldern
export class Gitter {
  constructor(i = 0) { this.a = new Float32Array(GX * GY); this.b = new Float32Array(GX * GY); this.t = 0; this.setze(i); }
  setze(i) { const w = LOECHER[i] < 1 ? 0 : LOECHER[i] / 100 / DX, r = RASTER[i]; this.zu = Array.from({ length: GY }, (_, j) => j % r >= w); }
  schritt() {
    const { a, b, zu } = this, k = K * K, m = (K - 1) / (K + 1); this.t++;
    for (let j = 0; j < GY; j++) { const o = (j + GY - 1) % GY * GX, u = (j + 1) % GY * GX, q = j * GX; for (let i = 1; i < GX - 1; i++) b[q + i] = zu[j] && (i === WAND || i === WAND + 1) ? 0 : (2 - 4 * k) * a[q + i] + k * (a[q + i - 1] + a[q + i + 1] + a[o + i] + a[u + i]) - b[q + i]; b[q + 3] += .7 * Math.sin(W * this.t) * Math.min(1, this.t / PERIODE); b[q] = a[q + 1] + m * (b[q + 1] - a[q]); b[q + GX - 1] = a[q + GX - 2] + m * (b[q + GX - 2] - a[q + GX - 1]); }
    this.a = b; this.b = a;
  }
}
export function durchlass(i) {                                                   // Anteil der Leistung hinter dem Gitter, verglichen mit freier Bahn
  const miss = f => { const g = new Gitter(i); if (f) g.zu.fill(false); for (let n = 0; n < 900; n++) g.schritt(); let s = 0; const z = Math.round(PERIODE * 4); for (let n = 0; n < z; n++) { g.schritt(); for (let j = 0; j < GY; j++) s += g.a[j * GX + 112] ** 2; } return s; }; return miss(false) / miss(true);
}
