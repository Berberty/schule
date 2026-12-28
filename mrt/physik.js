// Nur Rechnung, ohne Grafik: Kerne im Magnetfeld, Form und Gewebe des Testkopfs, Schichtwahl, Bild aus Messungen, Abklingen. Alles selbst gerechnet, keine Aufnahme eines Menschen.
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
export const GEWEBE = { wasser: { pd: 1, t2: 791 }, grau: { pd: .82, t2: 95 }, weiss: { pd: .64, t2: 72 }, fett: { pd: .9, t2: 58 } };
export const NAMEN = ['wasser', 'grau', 'weiss', 'fett'], N = 256, WEIT = 1.02;    // Bildpunkte, Bildbreite in Kopfhöhen
// Feine Abstände: jeder Punkt einer Linie trägt sich in seine Umgebung ein. So bleiben auch Spalten unter einer Bildpunktbreite glatt.
class Feld {
  constructor() { this.d = new Float32Array(N * N).fill(99); }
  punkt(x, y, r, weit) { const a = (x + WEIT / 2) / PX, b = (WEIT / 2 + TIEFER - y) / PX, { d } = this; r /= PX; const R = weit + r; for (let j = max(0, floor(b - R)); j <= min(N - 1, b + R); j++) for (let i = max(0, floor(a - R)); i <= min(N - 1, a + R); i++) { const e = hypot(i + .5 - a, j + .5 - b) - r, p = j * N + i; if (e < d[p]) d[p] = e; } }
}
const PX = WEIT / N, TIEFER = .03, X = i => (i + .5) * PX - WEIT / 2, Y = j => WEIT / 2 + TIEFER - (j + .5) * PX, um = (a, b) => max(0, min(1, a - b + .5)), oval = (x, y, a, b) => (1 - hypot(x / a, y / b)) * min(a, b);
const lager = new Map(); export const stufe = h => round(h / .015) * .015;
export function schicht(h0) {                                                    // Anteile der Gewebe je Bildpunkt. Oben im Bild ist vorn.
  const h = stufe(h0); if (lager.has(h)) return lager.get(h);
  const innen = new Uint8Array(N * N), w = Object.fromEntries(NAMEN.map(n => [n, new Float32Array(N * N)])), rand = new Feld(), [V, H, B] = umriss(h), M = 720, p = []; for (let i = 0; i < M; i++) p.push(haut(h, i / M * TAU));
  for (let i = 0; i < M; i++) { const [a, b] = p[i], [c, d] = p[(i + 1) % M], n = Math.ceil(hypot(c - a, d - b) / PX); for (let k = 0; k < n; k++) rand.punkt(a + (c - a) * k / n, b + (d - b) * k / n, 0, 24); }
  for (let j = 0; j < N; j++) { const y = Y(j), s = []; for (let i = 0; i < M; i++) { const [a, b] = p[i], [c, d] = p[(i + 1) % M]; if (b > y !== d > y) s.push(a + (y - b) / (d - b) * (c - a)); } s.sort((a, b) => a - b); for (let i = 0; i < N; i++) { const x = X(i); let n = 0; for (const q of s) if (q < x) n++; innen[j * N + i] = n % 2; } }
  const ks = min(1, sqrt(max(0, 1 - h)) * 2.2), haut_ = .021 / PX, kn = haut_ + .027 / PX, unten = weich(.57, .5, h), wachs = 1 + 2.4 * weich(.505, .57, h);      // Fett unter der Haut, dann Knochen (fast ohne Signal), dann Hirn
  // Unten zerfällt das Hirn in Schläfenlappen, Hirnstamm und Kleinhirn, nach oben wachsen sie zusammen
  const hirnRand = (x, y, t) => { const a = t * PX - .048; return wachs > 3.3 ? a : min(a, max(oval(abs(x) - .165, y - .055, .115 * wachs, .165 * wachs), oval(x, y + .245, .235 * wachs, .155 * wachs), oval(x, y + .045, .062 * wachs, .062 * wachs))); };
  const furche = new Feld(); let z = 5; const q = () => (z = z * 16807 % 2147483647) / 2147483647, n = 54, C = 7;
  for (let i = 0; i < n; i++) {                                                  // Furchen: gewundene Spalten vom Rand nach innen, die sich mit der Höhe langsam verschieben
    const e = q(), l = q(), k = q(), a = (i + .7 * e) / n * TAU + .14 * sin(h * 9 + e * 9), c = cos(a), s = sin(a), rr = .05, R = [(B - rr) * s, (c > 0 ? V - rr : -H - rr) * c], lang = (i % 3 ? .05 + .05 * l : .1 + .06 * l) * ks; let [x, y] = R, r = Math.atan2(-R[1], -R[0]) + .7 * (k - .5);
    if (y < -.1 && unten > .5 || unten > .7 && y > .19) continue; for (let t = 0; t < lang; t += PX * .7) { r += PX * 11 * sin(t * 62 + e * 20 + h * 7) * (1 + l); x += cos(r) * PX * .7; y += sin(r) * PX * .7; furche.punkt(x, y, .0028 * (1.3 - .9 * t / lang), C); }
    if (i % 3 === 0) for (const v of [1, -1]) { let r2 = r + v * 1.1, x2 = x, y2 = y; for (let t = 0; t < .034 * ks; t += PX * .7) { r2 += v * PX * 5; x2 += cos(r2) * PX * .7; y2 += sin(r2) * PX * .7; furche.punkt(x2, y2, .0012, C); } }
  }
  const kammer = weich(.545, .6, h) * weich(.8, .73, h), balken = weich(.53, .58, h) * weich(.86, .8, h);      // Hirnkammern und Balken nur in mittlerer Höhe
  if (unten < .5) for (let y = H + .04; y < V - .04; y += PX * .7) if (abs(y + .02) > .19 * balken) furche.punkt(.004 * sin(y * 40 + h * 8), y, .0026, C);      // Spalt zwischen den Hälften
  for (const v of [1, -1]) { if (h > .5 && h < .7) for (let t = 0; t < .15; t += PX * .7) furche.punkt(v * (B - .05 - t * .82), .07 - t * .2 + .018 * sin(t * 40), .0035, C);      // seitliche Furche
    if (kammer > .02) for (let t = -1; t <= 1; t += .015) { const y = .015 + t * .145, b = t > 0 ? .02 + .05 * t * t : .022 + .085 * t * t; furche.punkt(v * b, y, .001 + .0135 * kammer * (.5 + .5 * cos(t * 2.2 + (t > 0 ? -.6 : .9))) * (1 - .25 * abs(t)), 2); } }
  if (kammer > .5 && h < .66) for (let y = -.06; y < .03; y += PX * .7) furche.punkt(0, y, .003, 2);
  const rinde = .0155 / PX;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const p = j * N + i, x = X(i), y = Y(j), t = innen[p] ? rand.d[p] : -rand.d[p]; if (t < -1) continue; const da = um(t, 0), fett = da * um(haut_ * (1 + .25 * sin(i * .13) * sin(j * .11)), t), r = hirnRand(x, y, t) / PX, hirn = um(r, 0) * da; let auge = 0, polster = 0;
    if (h < .57 && y > .15) { const R = sqrt(max(0, .062 ** 2 - ((h - .475) * 1.05) ** 2)), a = hypot(abs(x) - .142, y - .285); if (R > .012) { auge = um(R / PX, a / PX) * da; polster = (1 - auge) * um((R + .034) / PX, a / PX) * um(t, haut_ * .4) * .9; } }
    w.fett[p] = max(fett * (1 - auge), polster);
    if (unten > .1 && t > haut_ && !hirn) w.weiss[p] = unten * (.2 + .1 * sin(i * .31 + 2 * sin(j * .17)) * sin(j * .23)) * (1 - auge) * (1 - polster) * um(t, haut_ + 4) * (abs(r) < 3 ? 0 : 1);      // Knochen und Muskeln unter dem Hirn
    w.wasser[p] = auge; if (!hirn) { if (r > -2.5 && t > kn - 2) w.wasser[p] = max(auge, .8 * um(r, -2)); continue; }
    const d = min(furche.d[p], r + .3), nass = um(.6, d); let grau = um(rinde * (1 + .16 * sin(i * .21 + j * .17)), d);
    if (kammer > .02 && abs(x) < .16 && abs(y) < .14) { if (abs(x) < .1 && hypot(x / .11, (y - .01) / .15) < 1.1) grau = 0; const a = (abs(x) - .105) / .042, b = (y - .01) / .085; grau = max(grau, .8 * kammer * max(weich(1.25, .95, hypot(a - b * .25, b)), weich(1.2, .9, hypot((abs(x) - .04) / .034, (y + .045) / .055)) * weich(.7, .66, h))); }      // graue Kerne neben den Kammern
    { const unten_ = unten * weich(-.08, -.14, y); if (unten_ > .01) { const f = .5 + .5 * sin(hypot(x * .75, y + .1) / .0056 + 1.4 * sin(x * 22) + .8 * sin(y * 50)); grau = grau * (1 - unten_) + unten_ * (.35 + .5 * f); } }
    w.wasser[p] = hirn * nass; w.grau[p] = hirn * (1 - nass) * grau; w.weiss[p] = hirn * (1 - nass) * (1 - grau);
  }
  const e = { h, w }; lager.set(h, e); return e;
}
export const rest = (n, ms) => GEWEBE[n].pd * exp(-ms / GEWEBE[n].t2);           // Signalstärke nach ms Millisekunden
export function bild({ w }, ms, ziel = new Float32Array(N * N)) { const f = NAMEN.map(n => rest(n, ms)), a = NAMEN.map(n => w[n]); for (let i = 0; i < ziel.length; i++) { let s = 0; for (let k = 0; k < 4; k++) s += f[k] * a[k][i]; ziel[i] = s; } return ziel; }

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
