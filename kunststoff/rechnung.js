// Rechnung zum Spalten, ohne Grafik (test/rechnung.mjs). Oktan zerfällt hier glatt: C8H18 -> 4 C2H4 + H2
const { min, max } = Math, s = (a, b, x) => { const k = max(0, min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
export const GUT = [800, 900];                                                  // Grad, technischer Bereich des Steamcrackens
export const bruch = T => s(560, 800, T), russ = T => s(900, 1000, T);          // Form der Kurven angenommen, nur die Lage ist belegt
export const MUELL = { neu: 9, verbrannt: 12, rest: 79 };                       // von 100 Teilen Abfall, 1950 bis 2015
