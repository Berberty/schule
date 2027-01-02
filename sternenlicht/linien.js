// Linien im Sternenlicht, selbst gerechnet: Saha (wie viele Atome sind ionisiert), Boltzmann (wie viele sind angeregt), dann Tiefe und Breite jeder Linie. Wellenlängen in nm aus Labormessungen, Häufigkeiten wie in der Sonne.
const { exp, log10, max, min, sqrt, abs, pow } = Math, K = 8.617e-5;
export const VON = 388, BIS = 702, N = 1256, L = Array.from({ length: N }, (_, i) => VON + (BIS - VON) * i / (N - 1));
// Stoff: Häufigkeit je Wasserstoffatom, Ionisierungsenergien in eV, Zustandssummen der drei Stufen
const STOFF = { H: [1, 13.598, 999, 2, 1, 1], He: [.085, 24.587, 54.4, 1, 2, 1], Li: [1e-11, 5.392, 75, 2, 1, 1], Na: [1.7e-6, 5.139, 47.3, 2, 1, 1], Mg: [4e-5, 7.646, 15.035, 1, 2, 1], Ca: [2.2e-6, 6.113, 11.872, 1.2, 2.3, 1], Fe: [3.2e-5, 7.902, 16.19, 27, 43, 25] };
// Linie: nm, Stoff, Stufe (0 neutral, 1 einfach ionisiert), Anregung eV, log gf
export const LINIEN = [[656.28, 'H', 0, 10.2, .71], [486.13, 'H', 0, 10.2, -.02], [434.05, 'H', 0, 10.2, -.447], [410.17, 'H', 0, 10.2, -.753], [397.01, 'H', 0, 10.2, -.99], [589.0, 'Na', 0, 0, .108], [589.59, 'Na', 0, 0, -.194], [670.78, 'Li', 0, 0, .17], [393.37, 'Ca', 1, 0, .135], [396.85, 'Ca', 1, 0, -.18], [422.67, 'Ca', 0, 0, .24], [616.22, 'Ca', 0, 1.9, -.09], [643.91, 'Ca', 0, 2.53, .39], [445.48, 'Ca', 0, 1.9, .26],
  [518.36, 'Mg', 0, 2.72, -.24], [517.27, 'Mg', 0, 2.71, -.45], [516.73, 'Mg', 0, 2.71, -.93], [448.11, 'Mg', 1, 8.86, .74], [404.58, 'Fe', 0, 1.48, .28], [406.36, 'Fe', 0, 1.56, .06], [407.17, 'Fe', 0, 1.61, -.02], [430.79, 'Fe', 0, 1.56, -.07], [432.58, 'Fe', 0, 1.61, .01], [438.35, 'Fe', 0, 1.48, .2], [440.48, 'Fe', 0, 1.56, -.14], [489.15, 'Fe', 0, 2.85, -.11], [492.05, 'Fe', 0, 2.83, .07], [495.76, 'Fe', 0, 2.81, .23], [516.75, 'Fe', 0, 1.48, -1.12], [526.95, 'Fe', 0, .86, -1.32], [527.04, 'Fe', 0, 1.61, -1.34], [532.8, 'Fe', 0, .91, -1.47], [537.15, 'Fe', 0, .96, -1.65], [561.56, 'Fe', 0, 3.33, .05], [640, 'Fe', 0, 3.6, -.29], [649.5, 'Fe', 0, 2.4, -1.27],
  [587.56, 'He', 0, 20.96, .74], [447.15, 'He', 0, 20.96, .05], [501.57, 'He', 0, 20.62, -.82], [667.82, 'He', 0, 21.22, .33], [402.62, 'He', 0, 20.96, -.37]];
const DRUCK = 20;                                                               // Druck der freien Elektronen in Pascal
export function anteil(s, stufe, chi, T) {                                      // Bruchteil aller Atome des Stoffs, der die Linie schlucken kann (ohne statistisches Gewicht)
  const [, i1, i2, u0, u1, u2] = STOFF[s], f = .0333 * pow(T, 2.5) / DRUCK * 2, a = f * u1 / u0 * exp(-i1 / K / T), b = f * u2 / u1 * exp(-i2 / K / T), n = 1 + a + a * b; return (stufe ? a : 1) / n / (stufe ? u1 : u0) * exp(-chi / K / T);
}
const SAEULE = 1.6e9; export const SONNE = 5772;
export const tau = ([, s, stufe, chi, gf], T, menge = 1) => SAEULE * STOFF[s][0] * menge * anteil(s, stufe, chi, T) * pow(10, gf);
const PROFIL = (s, t, d, b) => 1 - exp(-t / (1 + (d / b) ** 2));
// Helligkeit eines Sterns je Wellenlänge, 1 = ohne Linien. Linien etwas breiter gezeichnet, als sie sind
export function stern(T, luft = false) {
  const o = new Float64Array(N).fill(1); for (const z of LINIEN) { const t = pow(tau(z, T), .62), b = z[1] === 'H' ? .24 : .3; if (t < .02) continue; for (let i = 0; i < N; i++) { const d = abs(L[i] - z[0]); if (d < 24) o[i] *= 1 - .93 * PROFIL(z[1], t, d, b); } }
  const k = max(0, min(1, (4100 - T) / 700)); if (k) for (const [a, t] of [[476, .5], [495.5, .7], [516.7, .85], [544.8, .8], [584.7, .6], [615.9, .75], [665.1, .6]]) for (let i = 0; i < N; i++) { const d = L[i] - a; if (d > 0 && d < 24) o[i] *= 1 - k * t * (1 - d / 24); }       // Banden von Titanoxid
  if (luft) for (let i = 0; i < N; i++) { const d = L[i] - 686.7; if (d > -.3 && d < 3) o[i] *= .45 + .13 * max(0, d); } return o;
}
// Leuchtende Dämpfe im Labor: nur helle Linien
export const PROBEN = [['Sonne'], ['Natrium', [589, 1], [589.59, .9]], ['Lithium', [670.78, 1], [610.36, .4]], ['Calcium', [393.37, .9], [396.85, .8], [422.67, 1], [445.48, .5], [558.9, .35], [616.22, .5], [643.91, .5]], ['Wasserstoff', [656.28, 1], [486.13, .8], [434.05, .6], [410.17, .45]], ['Eisen', ...LINIEN.filter(z => z[1] === 'Fe').map(z => [z[0], .55 + .2 * max(-1, min(1, z[4]))])]];
export function dampf(n) { const o = new Float64Array(N); for (const [l, h] of PROBEN[n].slice(1)) for (let i = 0; i < N; i++) { const d = abs(L[i] - l); if (d < 3) o[i] = min(1, o[i] + h * exp(-((d / .55) ** 2))); } return o; }
export function verwisch(o, nm) { const k = max(0, Math.round(nm / (BIS - VON) * N / 2)); if (!k) return o; const s = new Float64Array(N + 1); for (let i = 0; i < N; i++) s[i + 1] = s[i] + o[i]; return o.map((_, i) => { const a = max(0, i - k), b = min(N, i + k + 1); return (s[b] - s[a]) / (b - a); }); }      // breiter Spalt: Farben überlappen
// Farbe des Lichts einer Wellenlänge, linear
const g = (l, m, a, b) => exp(-.5 * ((l - m) / (l < m ? a : b)) ** 2);
export function farbe(l) { const x = 1.056 * g(l, 599.8, 37.9, 31) + .362 * g(l, 442, 16, 26.7) - .065 * g(l, 501.1, 20.4, 26.2), y = .821 * g(l, 568.8, 46.9, 40.5) + .286 * g(l, 530.9, 16.3, 31.1), z = 1.217 * g(l, 437, 11.8, 36) + .681 * g(l, 459, 26, 13.8), c = [3.24 * x - 1.54 * y - .5 * z, -.97 * x + 1.88 * y + .04 * z, .056 * x - .2 * y + 1.06 * z].map(v => max(0, v)), m = max(...c, 1e-4); return c.map(v => v / m * (.35 + .65 * min(1, pow(m, .5)))); }
export const FARBEN = L.map(farbe);
// Farbe eines glühenden Körpers (linear, größter Anteil 1)
export function glut(T) { const c = [0, 0, 0]; for (let l = 390; l <= 700; l += 10) { const b = pow(l / 500, -5) / (exp(1.4388e7 / l / T) - 1), x = 1.056 * g(l, 599.8, 37.9, 31) + .362 * g(l, 442, 16, 26.7) - .065 * g(l, 501.1, 20.4, 26.2), y = .821 * g(l, 568.8, 46.9, 40.5) + .286 * g(l, 530.9, 16.3, 31.1), z = 1.217 * g(l, 437, 11.8, 36) + .681 * g(l, 459, 26, 13.8); c[0] += b * (3.24 * x - 1.54 * y - .5 * z); c[1] += b * (-.97 * x + 1.88 * y + .04 * z); c[2] += b * (.056 * x - .2 * y + 1.06 * z); } const m = max(...c); return c.map(v => max(0, v / m)); }
export const staerke = T => pow(tau(LINIEN[1], T), .31);                          // Stärke der Wasserstofflinien für die kleine Kurve
// Mitte der roten Wasserstofflinie im Sonnenlicht, wenn auf ein Eisenatom „zahl“ Wasserstoffatome kommen. x in Linienbreiten
export const JE_EISEN = 1 / STOFF.Fe[0]; export const rot = (x, zahl) => exp(-1.7 * zahl / JE_EISEN / (1 + x * x));
