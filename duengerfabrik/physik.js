// Nur Rechnung, ohne Grafik: Gleichgewicht und Tempo der Ammoniaksynthese N2 + 3 H2 -> 2 NH3. T in Kelvin, P in bar.
const { exp, log10, sqrt, min, max } = Math, ATM = 1.01325;
export const KELVIN = 273.15, BINDUNG = { O: 498, N: 945 };                     // Energie zum Trennen der beiden Atome in kJ/mol
export const ka = T => 10 ** (-2.691122 * log10(T) - 5.519265e-5 * T + 1.848863e-7 * T * T + 2001.6 / T + 2.6899);       // Gillespie und Beattie 1930, für 1/2 N2 + 3/2 H2 -> NH3, Drücke in atm
function aktiv(T, p) {                                                          // Abweichung vom idealen Gas (Fugazitätskoeffizienten nach Dyson und Simon 1968)
  return { h: exp(exp(-3.8402 * T ** .125 + .541) * p - exp(-.1263 * sqrt(T) - 15.98) * p * p + 300 * exp(-.011901 * T - 5.941) * (exp(-p / 300) - 1)), n: .93431737 + .3101804e-3 * T + .295896e-3 * p - .2707279e-6 * T * T + .4775207e-6 * p * p, a: .1438996 + .2028538e-2 * T - .4487672e-3 * p - .1142945e-5 * T * T + .2761216e-6 * p * p };
}
export function gleichgewicht(C, bar) {                                         // höchster möglicher Anteil Ammoniak (0 bis 1) aus Stickstoff und Wasserstoff 1 zu 3
  const T = C + KELVIN, p = bar / ATM, f = aktiv(T, p), K = ka(T) * f.n ** .5 * f.h ** 1.5 / f.a * p; let a = 0, b = 1;
  for (let i = 0; i < 50; i++) { const y = (a + b) / 2, n = (1 - y) / 4, h = 3 * n; if (y / (n ** .5 * h ** 1.5) < K) a = y; else b = y; } return (a + b) / 2;
}
// Tempo am Eisen nach Temkin (Zahlen von Dyson und Simon), Gas strömt bei gleichbleibender Temperatur durch das Eisen. RAUM: Liter Gas (Normzustand) je Stunde und Liter Eisen
export const RAUM = 15000;
export function ausbeute(C, bar, eisen = true) {
  if (!eisen) return 0; const T = C + KELVIN, p = bar / ATM, f = aktiv(T, p), K2 = ka(T) ** 2, k = 1.7698e15 * exp(-40765 / (1.987 * T)), F = RAUM / 22.414, grenze = gleichgewicht(C, bar); let y = .002, n = 4000;      // F: kmol je m³ Eisen und Stunde
  for (let i = 0; i < n; i++) { const x = (1 - y) / 4, aN = x * f.n * p, aH = 3 * x * f.h * p, aA = y * f.a * p, w = aH ** 1.5 / aA, r = k * (K2 * aN * w - 1 / w); y += 2 * r / F * (1 + y) ** 2 / n / 1; if (y >= grenze || y !== y) return grenze; } return max(0, min(grenze, y));
}
export const umsatz = y => 2 * y / (1 + y);                                      // Anteil des Stickstoffs, der verwandelt ist
export const nachRunden = (u, n) => 1 - (1 - u) ** n;
