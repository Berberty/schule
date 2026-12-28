// Nur Rechnung: ein kleines neuronales Netz (eine Zwischenschicht), seine Lernregel, selbst erzeugte Formen und Sätze. Ohne Grafik, einzeln prüfbar.
const { exp, sqrt, tanh, max, min, cos, sin, PI, hypot, floor, abs } = Math;
export const N = 12, FORMEN = ['Kreis', 'Dreieck', 'Quadrat'];
export const wuerfel = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export class Netz {
  constructor(ein, mitte, aus, z, streu = .35) {
    Object.assign(this, { ein, mitte, aus }); const g = () => sqrt(-2 * Math.log(1 - z())) * cos(2 * PI * z());
    this.v = Float32Array.from({ length: ein * mitte }, () => g() * .05); this.bv = new Float32Array(mitte); this.w = Float32Array.from({ length: mitte * aus }, () => g() * streu); this.bw = new Float32Array(aus);
    this.h = new Float32Array(mitte); this.p = new Float32Array(aus);
  }
  get zahl() { return this.v.length + this.bv.length + this.w.length + this.bw.length; }
  rechne(x) {                                                                   // x: Feld mit ein Zahlen von 0 bis 1. Ergebnis: Wahrscheinlichkeiten, zusammen 1
    const { ein, mitte, aus, v, w, h, p } = this; let gr = -1e9, su = 0;
    for (let j = 0; j < mitte; j++) { let s = this.bv[j]; for (let i = 0, q = j * ein; i < ein; i++) if (x[i]) s += v[q + i] * x[i]; h[j] = tanh(s); }
    for (let k = 0; k < aus; k++) { let s = this.bw[k]; for (let j = 0; j < mitte; j++) s += w[k * mitte + j] * h[j]; p[k] = s; gr = max(gr, s); }
    for (let k = 0; k < aus; k++) su += p[k] = exp(p[k] - gr); for (let k = 0; k < aus; k++) p[k] /= su; return p;
  }
  lerne(x, ziel, rate) {                                                        // ein Beispiel: jedes Gewicht ein kleines Stück in die Richtung, in der der Fehler kleiner wird
    this.rechne(x); const { ein, mitte, aus, v, w, h, p } = this, d = new Float32Array(mitte);
    for (let k = 0; k < aus; k++) { const f = p[k] - (k === ziel); for (let j = 0; j < mitte; j++) { const q = k * mitte + j; d[j] += f * w[q]; w[q] -= rate * f * h[j]; } this.bw[k] -= rate * f; }
    for (let j = 0; j < mitte; j++) { const f = rate * d[j] * (1 - h[j] * h[j]); for (let i = 0, q = j * ein; i < ein; i++) if (x[i]) v[q + i] -= f * x[i]; this.bv[j] -= f; }
  }
}
export const groesstes = p => { let b = 0; for (let i = 1; i < p.length; i++) if (p[i] > p[b]) b = i; return b; };
export const quote = (n, liste) => liste.reduce((s, b) => s + (groesstes(n.rechne(b.x)) === b.ziel), 0) / liste.length;

// ---------- Formen: Striche sind Listen von Punkten [x, y] ----------
export function raster(striche) {                                               // Zeichnung mittig auf N mal N Felder bringen
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const s of striche) for (const [x, y] of s) { a = min(a, x); b = max(b, x); c = min(c, y); d = max(d, y); }
  const x = new Float32Array(N * N); if (b < a) return x; const m = (N - 2.6) / max(b - a, d - c, 1e-6), mx = (a + b) / 2, my = (c + d) / 2, P = q => [(q[0] - mx) * m + N / 2, (q[1] - my) * m + N / 2];
  for (const s of striche) for (let i = 0; i < s.length; i++) { const p = P(s[i]), q = P(s[min(i + 1, s.length - 1)]), ux = q[0] - p[0], uy = q[1] - p[1], l = ux * ux + uy * uy;
    for (let r = max(0, floor(min(p[1], q[1]) - 1.5)); r < min(N, max(p[1], q[1]) + 1.5); r++) for (let k = max(0, floor(min(p[0], q[0]) - 1.5)); k < min(N, max(p[0], q[0]) + 1.5); k++) { const X = k + .5, Y = r + .5, t = l ? max(0, min(1, ((X - p[0]) * ux + (Y - p[1]) * uy) / l)) : 0, e = 1.25 - hypot(p[0] + ux * t - X, p[1] + uy * t - Y); if (e > 0) x[r * N + k] = max(x[r * N + k], min(1, e)); } }
  return x;
}
const ecken = (p, n = 14) => { const o = []; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < n; k++) o.push([p[i][0] + (p[i + 1][0] - p[i][0]) * k / n, p[i][1] + (p[i + 1][1] - p[i][1]) * k / n]); o.push(p.at(-1)); return o; };
const kreis = (von = 0, um = 2 * PI) => Array.from({ length: 49 }, (_, i) => [cos(von + um * i / 48), sin(von + um * i / 48)]);
export const VORLAGE = {                                                        // sauber gezeichnet, zum Vorzeichnen
  Kreis: () => kreis(-PI / 2), Dreieck: () => ecken([[0, -1], [1, .8], [-1, .8], [0, -1]]), Quadrat: () => ecken([[-.9, -.9], [.9, -.9], [.9, .9], [-.9, .9], [-.9, -.9]]),
  Stern: () => ecken(Array.from({ length: 11 }, (_, i) => { const r = i % 2 ? .42 : 1, w = -PI / 2 + i * PI / 5; return [cos(w) * r, sin(w) * r]; }), 6),
  Herz: () => Array.from({ length: 61 }, (_, i) => { const t = i / 60 * 2 * PI; return [sin(t) ** 3 * .95, -(13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) / 16.5]; }),
};
export function form(ziel, z) {                                                 // eine krakelige Form, jedes Mal anders
  const u = (a, b) => a + (b - a) * z(), e = () => u(-.16, .16); let p;
  if (ziel === 0) p = kreis(u(0, 2 * PI), (z() < .5 ? 1 : -1) * u(5.6, 6.9));
  else if (ziel === 1) { const s = u(-.45, .45); p = ecken([[s + e(), -1 + e()], [1 + e(), .8 + e()], [-1 + e(), .8 + e()], [s + e(), -1 + e()]]); }
  else p = ecken([[-.9 + e(), -.9 + e()], [.9 + e(), -.9 + e()], [.9 + e(), .9 + e()], [-.9 + e(), .9 + e()], [-.9 + e(), -.9 + e()]]);
  const w = u(-.26, .26), sx = u(.78, 1.15), a1 = u(0, .06), a2 = u(0, .04), f1 = u(2, 5), f2 = u(6, 11), o1 = u(0, 7), o2 = u(0, 7);
  return p.map(([x, y], i) => { const t = i / p.length * 2 * PI; x = x * sx + a1 * sin(f1 * t + o1) + a2 * sin(f2 * t); y += a1 * cos(f1 * t + o2) + a2 * cos(f2 * t + o1); return [x * cos(w) - y * sin(w), x * sin(w) + y * cos(w)]; });
}
export const beispiel = (z, ziel = floor(z() * 3)) => { const s = form(ziel, z); return { ziel, s, x: raster([s]) }; };
export const RATE = .035;

// ---------- Sätze: alle selbst geschrieben. Das Sprachnetz sieht die letzten drei Wörter und sagt das nächste voraus ----------
export const SAETZE = `Im Winter fällt Schnee auf die Stadt .
Im Winter fällt Schnee auf den Garten .
Im Winter schläft der Igel unter dem Laub .
Im Winter schläft der Bär in der Höhle .
Im Winter leuchtet der Mond über dem Haus .
Im Winter scheint die Sonne auf das Dach .
Im Sommer scheint die Sonne auf den See .
Im Sommer scheint die Sonne auf die Wiese .
Im Sommer blüht die Wiese hinter dem Haus .
Im Sommer schwimmt der Fisch im See .
Im Sommer schwimmt der Bär im See .
Im Sommer singt der Vogel im Garten .
Am Morgen singt der Vogel im Garten .
Am Morgen singt der Vogel auf dem Dach .
Am Morgen scheint die Sonne auf das Haus .
Am Morgen trinkt die Katze Milch .
Am Morgen trinkt der Igel Milch .
Am Morgen schläft die Eule in der Höhle .
Am Abend sitzt die Katze auf dem Dach .
Am Abend sitzt die Eule auf dem Dach .
Am Abend leuchtet der Mond über dem See .
Am Abend schläft der Hund vor dem Haus .
Am Abend schläft der Vogel im Garten .
Am Abend singt der Vogel auf dem Dach .
In der Nacht leuchtet der Mond über der Stadt .
In der Nacht leuchtet der Mond über der Wiese .
In der Nacht jagt die Eule über die Wiese .
In der Nacht jagt die Eule die Maus .
In der Nacht jagt die Katze die Maus .
In der Nacht schläft der Hund vor dem Haus .
Der Hund jagt die Katze durch den Garten .
Der Hund jagt die Katze durch das Haus .
Der Hund schläft vor dem Haus .
Der Hund trinkt im Garten .
Die Katze jagt die Maus durch das Haus .
Die Katze jagt die Maus über die Wiese .
Die Katze schläft auf dem Dach .
Die Katze trinkt Milch .
Der Vogel sitzt auf dem Dach .
Der Igel schläft unter dem Laub .
Der Bär schläft in der Höhle .
Die Eule sitzt auf dem Dach .`.split('\n').map(s => s.split(' '));
export const WOERTER = [...new Set(SAETZE.flat())], SATZZAHL = SAETZE.length, ANFAENGE = [['Im', 'Winter'], ['Im', 'Sommer'], ['Am', 'Morgen'], ['Am', 'Abend'], ['In', 'der', 'Nacht'], ['Der', 'Hund'], ['Die', 'Katze']];
const V = WOERTER.length, nr = new Map(WOERTER.map((w, i) => [w, i]));
export const kontext = w => { const x = new Float32Array(3 * V); w.slice(-3).reverse().forEach((q, i) => { x[i * V + nr.get(q)] = 1; }); return x; };
export const sprachnetz = z => new Netz(3 * V, 16, V, z, .06);
export const LESEN = SAETZE.flatMap(s => s.slice(1).map((q, i) => ({ x: kontext(s.slice(0, i + 1)), ziel: nr.get(q) })));
export function liesAlles(n, z) { for (let i = 0; i < LESEN.length; i++) { const b = LESEN[floor(z() * LESEN.length)]; n.lerne(b.x, b.ziel, .12); } }      // einmal durch alle Sätze, in zufälliger Reihenfolge
// Alle Gewichte, die zu einem Wort gehören: 48 am Eingang (drei Plätze mal 16 Knoten), 16 am Ausgang. Wörter mit ähnlichen Zahlen verhalten sich für das Netz ähnlich
export const zahlen = (n, w) => { const i = nr.get(w), r = []; for (let j = 0; j < n.mitte; j++) { for (let s = 0; s < 3; s++) r.push(n.v[j * n.ein + s * V + i]); r.push(n.w[i * n.mitte + j]); } return r; };
export const GRUPPEN = [['Hund', 'Katze', 'Eule', 'Vogel', 'Igel', 'Bär'], ['Dach', 'Haus', 'See', 'Garten', 'Wiese', 'Höhle', 'Stadt'], ['Winter', 'Sommer', 'Morgen', 'Abend', 'Nacht'], ['jagt', 'schläft', 'singt', 'sitzt', 'trinkt', 'leuchtet']], KARTE = GRUPPEN.flat();
export function richtungen(X, k = 3) {                                          // Hauptachsen: die k Richtungen, in denen sich die Zahlenlisten am stärksten unterscheiden
  const n = X.length, d = X[0].length, m = X[0].map((_, i) => X.reduce((s, x) => s + x[i], 0) / n), Y = X.map(x => x.map((q, i) => q - m[i])), A = [];
  for (let a = 0; a < k; a++) { let v = Array.from({ length: d }, (_, i) => cos(i * 7.3 + a * 2.1)); for (let t = 0; t < 300; t++) { const u = Y.map(y => y.reduce((s, q, i) => s + q * v[i], 0)); let r = v.map((_, i) => Y.reduce((s, y, l) => s + y[i] * u[l], 0)); for (const b of A) { const p = r.reduce((s, q, i) => s + q * b[i], 0); r = r.map((q, i) => q - p * b[i]); } const l = hypot(...r) || 1; v = r.map(q => q / l); } A.push(v); }
  return { m, A, lege: x => A.map(a => a.reduce((s, q, i) => s + q * (x[i] - m[i]), 0)) };
}
export const aehnlich = (a, b) => { let s = 0, p = 0, q = 0; for (let i = 0; i < a.length; i++) { s += a[i] * b[i]; p += a[i] ** 2; q += b[i] ** 2; } return s / sqrt(p * q || 1); };
export const kennt = s => SAETZE.some(q => q.join(' ') === s.join(' '));
