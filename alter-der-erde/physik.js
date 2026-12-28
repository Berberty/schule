// Alter der Erde in Zahlen: nur Rechnung, ohne Bild. Zeiten in Millionen Jahren (Ma), wenn nichts anderes dasteht.
export const L238 = 1.55125e-4, L235 = 9.8485e-4;                    // Zerfallskonstanten je Ma (Jaffey u. a. 1971)
export const U_JETZT = 137.818;                                     // Uran-238 je Uran-235 heute (Hiess u. a. 2012), wie bei Ramezani u. a. 2022
const { exp, log, sqrt, floor, round, random, cos, PI } = Math, JAHR = 365.25 * 86400;

// ---------- Zählen: ein Milligramm Uran-238 ----------
export const ATOME_MG = 1e-3 / 238.0508 * 6.02214076e23;            // 2,53 · 10^18 Atome
export const RATE = 746.19 / 60;                                    // Zerfälle je Sekunde in 1 mg, gemessen von Jaffey u. a. 1971
/** Zufallszahl der Zerfälle in t Sekunden (Poisson, für große Mittelwerte als Glockenkurve). */
export function zerfaelle(t) { const m = RATE * t; if (m > 400) return Math.max(0, round(m + sqrt(m) * sqrt(-2 * log(1 - random())) * cos(2 * PI * random()))); let n = 0, s = -log(1 - random()); while (s < m) { n++; s -= log(1 - random()); } return n; }
/** Halbwertszeit in Milliarden Jahren aus n gezählten Zerfällen in t Sekunden, dazu die Unsicherheit durch den Zufall (1σ). */
export function halbwert(n, t) { const h = log(2) * ATOME_MG / (n / t) / JAHR / 1e9; return { h, pm: h / sqrt(n) }; }
/** Dieselbe Zählung, umgerechnet: Zerfälle in 1 Million Jahren von je 1 Million Atomen. */
export const jeMio = (n, t) => n / t * JAHR * 1e6 / (ATOME_MG / 1e6);

// ---------- Uhr ablesen ----------
/** Alter aus dem Verhältnis Tochter durch Mutter heute. */
export const alter = (v, L) => log(1 + v) / L;
/** So viel Blei kommt in t Mio. Jahren dazu, gerechnet auf 1 Million Uran-Atome, die heute noch da sind. */
export const neu = (t, L) => 1e6 * (exp(L * t) - 1);
/** Beide Uhren eines Kristalls (gemessene Verhältnisse v8 und v5), aus dem heute der Anteil f des Bleis verloren geht. */
export const verlust = (k, f) => ({ a: alter(k.v8 * (1 - f), L238), b: alter(k.v5 * (1 - f), L235) });

// ---------- Kristalle der unteren Asche (Jackson Coulee), Ramezani u. a. 2022, Tabelle S2: Name, Blei-206/Uran-238, Blei-207/Uran-235, Alter mit 2σ ----------
export const UNTEN = [
  ['z6', .011911, .078516, 76.33, .06, 76.749, .69, 1], ['z11', .011928, .079102, 76.44, .19, 77.30, 2.28, 1], ['z1', .011936, .078943, 76.49, .18, 77.15, 2.26, 1], ['z5', .011938, .079369, 76.50, .12, 77.55, 1.49, 0],
  ['z2', .012044, .080129, 77.18, .58, 78.27, 7.38, 0], ['z7', .012204, .083175, 78.20, .33, 81.13, 4.22, 0], ['z8', .01379, .091581, 88.29, .22, 88.98, 3.59, 0], ['z4', .01585, .105976, 101.38, .12, 102.28, 1.36, 0],
  ['z12', .016114, .10939, 103.05, .24, 105.41, 2.85, 0], ['z9', .027072, .185363, 172.19, .26, 172.66, 2.75, 0], ['z3', .069547, .535992, 433.43, .79, 435.78, 7.01, 0], ['z10', .27084, 3.581733, 1545.06, 1.33, 1545.49, 2.41, 0]
].map(([n, v8, v5, a, da, b, db, mit]) => ({ n, v8, v5, a, da, b, db, mit }));
export const ASCHE_UNTEN = { t: 76.354, pm: .057 }, ASCHE_OBEN = { t: 75.639, pm: .025 };      // Mittelwerte mit 2σ, nur Messfehler
/** Kristalle der oberen Asche (Plateau, Probe CD082717-1), dieselbe Tabelle: Alter mit 2σ. */
export const OBEN = [[75.606, .047, 1], [75.623, .048, 1], [75.626, .073, 1], [75.672, .055, 1], [75.673, .084, 1], [75.700, .090, 1], [76.661, .048, 0]].map(([a, da, mit]) => ({ a, da, mit }));
/** Mittelwert, bei dem genaue Messungen mehr zählen (Gewicht 1 / Fehler²). */
export const mittel = l => { const g = l.map(k => k.da ** -2), s = g.reduce((a, b) => a + b); return l.reduce((a, k, i) => a + g[i] * k.a, 0) / s; };
/** Dieselbe Asche mit zwei Uhren (Ramezani u. a. 2022, Tabelle S1 und S2): Name, Argon, ±, Uran, ± (Ma, 2σ). */
export const PAARE = [['Asche J', 73.52, .25, 73.496, .039], ['Asche 2', 75.05, .13, 75.166, .014], ['PPF1-03', 75.21, .24, 75.219, .031], ['KBC-144', 75.51, .30, 75.427, .012], ['KBC-109', 75.51, .30, 75.609, .015], ['KP-07', 75.97, .36, 76.394, .040], ['ST1-03', 76.24, .36, 76.329, .035]];

// ---------- Blei der Meteoriten: in Halbwertszeiten zurück ----------
export const HALB5 = log(2) / L235, HALB8 = log(2) / L238, JE5 = 138;       // Halbwertszeiten in Ma; heute 138 Uran-238 je Uran-235 (gerundet aus 137,82)
/** Vor t Ma: Uran-235 (heute 1), daraus seitdem Blei-207, aus Uran-238 seitdem Blei-206, und beide geteilt. */
export const zeile = t => { const u = 2 ** (t / HALB5), b6 = JE5 * (2 ** (t / HALB8) - 1); return { t, u, b7: u - 1, u8: b6 + JE5, b6, q: (u - 1) / b6 }; };

// ---------- Zahlen auf Deutsch ----------
export const zahl = (x, n = 0) => { const s = x.toFixed(n).replace('.', ','); return Math.abs(x) < 1e4 ? s : s.replace(/\B(?=(\d{3})+(?!\d)(?=,|$))/g, '\u202f'); };      // vierstellige Zahlen ohne Lücke
