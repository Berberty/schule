// Nur Rechnung, ohne Grafik: Kerne im Magnetfeld, Form des Testkopfs, Schichtwahl, Bild aus Messungen, Abklingen. Alles selbst gerechnet, keine Aufnahme eines Menschen.
const { sin, cos, abs, max, min, sqrt, hypot, PI, exp, floor, round } = Math, TAU = 2 * PI;
export const B0 = 1.5, GAMMA = 42.577, F0 = GAMMA * B0;                          // Tesla, MHz je Tesla, MHz
export const G = .020, KOPF = .225;                                              // Feldanstieg Tesla je Meter, Kopfhöhe in Metern
export const ueberschuss = (T = 310) => 6.62607e-34 * F0 * 1e6 / (2 * 1.380649e-23 * T);      // (mit dem Feld minus gegen das Feld) / alle
export const U = .44, O = .97, MITTE = .7;                                       // Bereich der wählbaren Schichten, Anteil der Kopfhöhe über dem Kinn
export const frequenz = h => F0 + GAMMA * G * (h - MITTE) * KOPF;

// ---------- Viele kleine Magnete ----------
// Jeder Pfeil steht für sehr viele Kerne. Ohne Feld heben sie sich genau auf, das Feld (Richtung x) zieht jeden ein wenig zu sich. Der Radiopuls dreht dann alle gemeinsam.
export class Kerne {
  constructor(gruppen = 6) {
    let z = 11; const q = () => (z = z * 16807 % 2147483647) / 2147483647; this.a = [];
    for (let g = 0; g < gruppen; g++) { const c = (g + .5) / gruppen * .96, s = sqrt(1 - c * c), w = q() * TAU; for (let i = 0; i < 4; i++) for (const v of [1, -1]) { const p = w + i * PI / 2; this.a.push([v * c, v * s * cos(p), v * s * sin(p)]); } }
    this.takt = this.a.map(() => { const u = q() * .96 + .02; return Math.tan(PI * (u - .5)) * .5; }).map(x => max(-4, min(4, x)));      // kleine Unterschiede im Tempo: Sie laufen auseinander
    this.neu();
  }
  neu() { this.feld = 0; this.kipp = 0; this.dreh = 0; this.aus = 0; this.zurueck = 0; this.R = [0, 0]; }
  // Zustand: kipp = Winkel der Summe zum Feld, aus = Zeit seit Ende des Pulses, dreh = Kreisen um das Feld
  richtungen() {
    const k = this.feld * .55, w = this.kipp * (1 - this.zurueck), c = cos(w), s = sin(w);
    return this.a.map(([x, y, z], i) => { let X = x + k; const n = hypot(X, y, z); X /= n; y /= n; z /= n; const a = c * X - s * y, b = s * X + c * y, p = this.dreh + this.takt[i] * this.aus; return [a, b * cos(p) - z * sin(p), b * sin(p) + z * cos(p)]; });
  }
  summe(r = this.richtungen()) { const s = [0, 0, 0]; for (const v of r) for (let i = 0; i < 3; i++) s[i] += v[i] / r.length; return s; }
}
// Sender mit Abstand d (rad/s) zur richtigen Frequenz: So weit kippt die Summe höchstens (Bloch, ohne Abklingen)
export const kippMax = (d, w) => 2 * Math.atan2(w, abs(d));

// ---------- Form des Kopfs: vorn, hinten, halbe Breite je Höhe (Kopfhöhe = 1, Kinn 0, Scheitel 1) ----------
const T = [[-3.02, .2, -.36, .6], [-2.8, .27, -.43, .69], [-2.5, .32, -.47, .7], [-2.2, .33, -.45, .66], [-1.85, .31, -.4, .585], [-1.55, .32, -.4, .58], [-1.2, .38, -.44, .65], [-.9, .41, -.46, .71], [-.68, .37, -.47, .75], [-.53, .3, -.46, .73], [-.43, .24, -.44, .6], [-.35, .195, -.41, .41], [-.26, .168, -.375, .285], [-.15, .16, -.35, .245], [-.06, .19, -.335, .235], [-.015, .30, -.33, .235], [.03, .365, -.33, .24], [.09, .375, -.33, .262], [.17, .37, -.337, .285], [.28, .372, -.37, .308], [.4, .366, -.42, .326], [.5, .368, -.446, .336], [.6, .4, -.456, .341], [.7, .402, -.452, .342]];
const kub = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
export function umriss(h) {
  if (h >= .7) { const k = min(1, (h - .7) / .3), r = max(0, 1 - k ** 2.25) ** (1 / 2.05), m = -.03; return [m + (.402 - m) * r, m + (-.452 - m) * r, .342 * r]; }
  let i = 0; while (i < T.length - 2 && h > T[i + 1][0]) i++; const t = (h - T[i][0]) / (T[i + 1][0] - T[i][0]), n = j => T[max(0, min(T.length - 1, j))]; return [1, 2, 3].map(j => kub(n(i - 1)[j], n(i)[j], n(i + 1)[j], n(i + 2)[j], max(0, t)));
}
const g = (x, m, s) => exp(-(((x - m) / s) ** 2)), weich = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function nase(h) { return h < .235 || h > .56 ? 0 : h < .29 ? .118 * weich(.235, .29, h) : .118 * (1 - weich(.27, .56, h) * .98); }
// Punkt der Kopfhaut: w = 0 zeigt nach vorn. Ergebnis [x, y]
export function haut(h, w) {
  const [v, b, br] = umriss(h), s = sin(w), c = cos(w), e = 2 / 2.25, x = br * Math.sign(s) * abs(s) ** e, y = (c > 0 ? v : -b) * Math.sign(c) * abs(c) ** e; let p = 0;
  if (c > 0) { p += nase(h) * g(x, 0, .034 + .03 * (1 - weich(.27, .5, h))); p -= .036 * g(abs(x), .135, .062) * g(h, .465, .05); p += .016 * g(x, 0, .085) * (g(h, .195, .019) + g(h, .152, .02)); p -= .012 * g(x, 0, .1) * g(h, .105, .03); p += .012 * g(abs(x), .12, .09) * g(h, .555, .03); }
  return [x, y + p];
}

// ---------- Gewebe: Wassergehalt (Anteil) und Abklingzeit T2 bei 1,5 T in Millisekunden ----------
export const GEWEBE = { wasser: { pd: 1, t2: 791 }, grau: { pd: .82, t2: 95 }, weiss: { pd: .64, t2: 72 }, fett: { pd: .9, t2: 58 }, muskel: { pd: .78, t2: 44 } };
export const NAMEN = ['wasser', 'grau', 'weiss', 'fett', 'muskel'], N = 256, WEIT = 1.02;    // Bildpunkte, Bildbreite in Kopfhöhen
// Den künstlichen Kopf rechnet kopf/kopf.py vorab. Er liegt in Kacheln: je Gewebe 37 Schichten, Helligkeit = Anteil. Die Seite gibt mit lade() eine Funktion Kachelnummer -> Bytes.
export const KACHEL = { b: 176, h: 242, x: 40, y: 14, reihe: 16, von: 29, zahl: 37 };
let quelle = null; const lager = new Map(); export const lade = f => { quelle = f; lager.clear(); }, stufe = h => round(h / .015) * .015;
export function schicht(h) {                                                     // Anteile der Gewebe je Bildpunkt. Oben im Bild ist vorn.
  const { b, h: H, x, y, von, zahl } = KACHEL, i = max(0, min(zahl - 1, round(h / .015) - von)); if (lager.has(i)) return lager.get(i);
  const w = Object.fromEntries(NAMEN.map((n, a) => { const f = new Float32Array(N * N), q = quelle(a * zahl + i); for (let j = 0; j < H; j++) for (let k = 0; k < b; k++) f[(j + y) * N + k + x] = max(0, q[j * b + k] - 2) / 253; return [n, f]; })), e = { h: stufe(h), w }; lager.set(i, e); return e;
}
export const rest = (n, ms) => GEWEBE[n].pd * exp(-ms / GEWEBE[n].t2);           // Signalstärke nach ms Millisekunden
export function bild({ w }, ms, ziel = new Float32Array(N * N)) { const f = NAMEN.map(n => rest(n, ms)), a = NAMEN.map(n => w[n]); for (let i = 0; i < ziel.length; i++) { let s = 0; for (let k = 0; k < f.length; k++) s += f[k] * a[k][i]; ziel[i] = s; } return ziel; }

// ---------- Aus Messungen wird ein Bild ----------
// Jede Messung liefert für alle Spalten zugleich ein Streifenmuster einer Feinheit (Zeile im Frequenzraum). Hier wird das fertige Bild zerlegt und Messung für Messung wieder zusammengesetzt.
export class Messung {
  constructor(b) {
    const C = this.C = new Float32Array(N), S = this.S = new Float32Array(N); for (let i = 0; i < N; i++) { C[i] = cos(TAU * i / N); S[i] = sin(TAU * i / N); } this.a = []; this.b = [];
    for (let k = 0; k <= N / 2; k++) { const a = new Float32Array(N), c = new Float32Array(N); for (let j = 0; j < N; j++) { const co = C[k * j % N] / N, si = S[k * j % N] / N, o = j * N; for (let x = 0; x < N; x++) { const v = b[o + x]; a[x] += v * co; c[x] += v * si; } } this.a.push(a); this.b.push(c); }
    this.summe = new Float32Array(N * N); this.n = 0;
  }
  muster(m, ziel = new Float32Array(N * N)) { const k = m >> 1, g = k === 0 ? 1 : k === N / 2 ? 1 : 1; ziel.fill(0); this.dazu(m, g, ziel); return ziel; }      // Beitrag der Messung m = 1 … N
  dazu(m, v, ziel) { const k = m >> 1, a = this.a[k], b = this.b[k], { C, S } = this; for (let j = 0; j < N; j++) { const c = C[k * j % N] * v, s = S[k * j % N] * v, o = j * N; for (let x = 0; x < N; x++) ziel[o + x] += a[x] * c + b[x] * s; } }
  bis(n) { n = max(0, min(N, n)); while (this.n < n) this.dazu(++this.n, 1, this.summe); while (this.n > n) this.dazu(this.n--, -1, this.summe); return this.summe; }
}
// ---------- Kälte ----------
export const SPRUNG = 7;                                                         // Kelvin: Hier verliert Niob-Titan im starken Feld seine Supraleitung, ohne Feld erst bei gut 9 Kelvin
