// Rechnung zum Triebwerk, ohne Grafik. Musterwerte für ein großes Mantelstromtriebwerk beim Start am Boden (Annahmen, siehe README).
const { min, max, exp, sqrt } = Math;
export const LUFT = { aussen: 1045, innen: 105 };                               // Luft je Sekunde in kg: Verhältnis rund 10 zu 1
export const TEMPO = { aussen: 255, innen: 450 };                               // Strahltempo in m/s bei voller Kraft
export const LEER1 = .22, LEER2 = .6, ANLASS = .28;                             // Drehzahlen im Leerlauf, Anteil von voll: Fan, Verdichter; und was der Anlasser schafft
export const FAN_UPM = 2560, KERN_UPM = 11377;                                  // 100 Prozent Drehzahl je Minute: Fan mit hinterer Turbine, Verdichter mit vorderer Turbine (Musterzulassung eines heutigen Großtriebwerks)
export const umdrehungen = z => ({ fan: z.n1 * FAN_UPM / 60, kern: z.n2 * KERN_UPM / 60 });      // je Sekunde
export const WISCH = (jeSekunde, schaufeln) => { const k = klemm((jeSekunde * schaufeln / 60 - .3) / .25); return k * k * (3 - 2 * k); };      // 0 bis 1: Rückt ein Kranz je Bild um mehr als eine drittel Schaufelteilung weiter, verwischt er (Bildschirm mit 60 Bildern je Sekunde)
// Kraft = Luft je Sekunde mal Tempozuwachs. Beides wächst mit der Drehzahl, der Schub also mit ihrem Quadrat (vereinfacht). In kN.
export const schub = n => { const a = LUFT.aussen * TEMPO.aussen * n * n / 1e3, i = LUFT.innen * TEMPO.innen * n * n / 1e3; return { aussen: a, innen: i, summe: a + i }; };
export const VOLL = schub(1).summe, ANTEIL = schub(1).aussen / VOLL;
export const drehzahl = hebel => sqrt(LEER1 ** 2 + (1 - LEER1 ** 2) * hebel);   // Hebel 0 bis 1 teilt den Schub gleichmäßig auf
// Zustand: n1 Fan mit Welle und hinterer Turbine, n2 Verdichter mit vorderer Turbine, f Flamme
export const neu = () => ({ n1: 0, n2: 0, f: 0 });
export function schritt(z, dt, { anlasser, feuer, hebel, fanFrei = true }) {
  const k = t => 1 - exp(-dt / t), zf = feuer ? 1 : 0; z.f += (zf - z.f) * k(.5); if (abs1(z.f - zf) < .002) z.f = zf;
  const z2 = feuer ? LEER2 + (1 - LEER2) * hebel : anlasser ? ANLASS : 0, z1 = feuer && fanFrei ? drehzahl(hebel) : 0;
  z.n2 += (z2 - z.n2) * k(feuer ? 1.1 : 1.3); z.n1 += (z1 - z.n1) * k(z1 > z.n1 ? 1.0 : 1.4); return z;
}
const abs1 = Math.abs, linear = (X, Y, x) => { if (x <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (x <= X[i]) { const k = (x - X[i - 1]) / (X[i] - X[i - 1]), g = k * k * (3 - 2 * k); return Y[i - 1] + (Y[i] - Y[i - 1]) * g; } return Y[Y.length - 1]; };
// Weg der Luft: innerer und äußerer Rand des Stroms und Tempo über der Achse x (vorn negativ)
export const A = { x: [-11, -6.6, -5.4, -3.5, -2.5, -1.4, 0, 1.5, 3.2, 5.2, 11], i: [2.2, 1.6, 1.3, 1.35, 1.78, 2, 2.27, 2.3, 2.2, 1.95, 1.95], a: [5.6, 4.1, 3.25, 3.2, 3.2, 3.2, 3.2, 3.18, 3.1, 3.05, 3.3], v: [.35, .6, .9, 1, 1.15, 1.2, 1.25, 1.35, 1.6, 1.6, 1.5] };
export const I = { x: [-11, -6.6, -5.4, -3.6, -2.5, .35, .85, 1.85, 2.15, 3.9, 5.3, 6.8, 11], i: [0, 0, .12, 1.02, 1.12, 1.12, .95, .95, 1.06, 1, .86, .35, .2], a: [2, 1.5, 1.2, 1.3, 1.58, 1.24, 1.34, 1.34, 1.32, 1.66, 1.3, 1.3, 1.45], v: [.35, .6, .9, 1, .9, .7, .45, .8, 1.3, 1.2, 2.6, 2.7, 2.4] };
export const rand = (S, x, q) => { const i = linear(S.x, S.i, x), a = linear(S.x, S.a, x); return sqrt(i * i + (a * a - i * i) * q); };
export const tempo = (S, x) => linear(S.x, S.v, x);
export const flugzeit = S => { let t = 0; for (let x = -9; x < 9; x += .05) t += .05 / tempo(S, x); return t; };
export const klemm = (x, a = 0, b = 1) => max(a, min(b, x));
// Verdichter: Druck am Ausgang gegen den Eingang. 40-fach bei voller Drehzahl (heutiger Wert), dazwischen angenommen. Beim Pressen wird die Luft heiß (Wirkungsgrad je Stufe 0,9), darum wächst die Dichte weniger als der Druck
export const VERD = { von: -2.75, ab: -2.25, bis: .25, ende: .62, innen: 1.11, vorn: 1.5, hinten: 1.23 };
export const druck = n2 => 1 + 39 * n2 ** 2.5;
export const waerme = p => p ** (.4 / 1.4 / .9);                                // Temperatur gegen den Eingang (absolut)
export const dichte = p => p / waerme(p);
// Ort der Teilchen aus der Menge: m = Dichte mal Querschnitt, von vorn aufsummiert. So stimmt die Zahl der Teilchen je Raum an jeder Stelle genau
const aussenV = k => VERD.vorn + (VERD.hinten - VERD.vorn) * k, STEP = 90;
export const verdichterK = x => klemm((x - VERD.ab) / (VERD.bis - VERD.ab));
export function mengen(n2, m = new Float32Array(STEP + 1)) { const D = dichte(druck(n2)), h = (VERD.ende - VERD.von) / STEP; m[0] = 0; for (let i = 0; i < STEP; i++) { const k = verdichterK(VERD.von + (i + .5) * h); m[i + 1] = m[i] + D ** k * (aussenV(k) ** 2 - VERD.innen ** 2) * h; } return m; }
export function ortZuMenge(m, q) { if (q >= m[STEP]) return null; let a = 0, b = STEP; while (b - a > 1) { const c = (a + b) >> 1; if (m[c] <= q) a = c; else b = c; } return VERD.von + (a + (q - m[a]) / (m[b] - m[a])) * (VERD.ende - VERD.von) / STEP; }
export const radiusV = (x, q) => { const a = aussenV(verdichterK(x)); return sqrt(VERD.innen ** 2 + (a * a - VERD.innen ** 2) * q); };
