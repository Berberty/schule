// Rechnungen: Kratergröße, Kraterform, Zahl der Krater nach Alter. Ohne Bild, damit test/physik.mjs sie prüfen kann. Längen in km, Zeiten in Milliarden Jahren.
const { log10, exp, pow, min, max, sin, PI, sqrt } = Math;
export const G = 1.62, RMOND = 1737.4, FLAECHE = 150 * 600;
// Näherung für Einschläge in Gestein (Collins, Melosh und Marcus 2005): Brocken L km breit, Dichte wie der Boden, v in km/s, Winkel w zur Waagrechten
export function krater(L, v = 17, w = PI / 2) {
  const t = 1.161 * pow(L * 1000, .78) * pow(v * 1000, .44) * pow(G, -.22) * pow(sin(w), 1 / 3) / 1000, g = 3.2 * 9.81 / G, D = 1.25 * t; return D < g ? D : 1.17 * pow(t, 1.13) / pow(g, .13);
}
// Form frischer Mondkrater nach Pike 1977: Tiefe ab Rand, Höhe des Rands, Breite des Bodens, Höhe des Zentralbergs (alles km)
export const GRENZE = 17;
export const form = D => D < GRENZE ? { tief: .196 * pow(D, 1.01), rand: .036 * pow(D, 1.014), boden: 0, berg: 0 } : { tief: 1.044 * pow(D, .301), rand: .236 * pow(D, .399), boden: min(.8 * D, .19 * pow(D, 1.25)), berg: min(2.6, .0006 * pow(D, 1.97)) * min(1, (D - GRENZE) / 10 + .15) };
// Zahl der Krater ab 1 km je Quadratkilometer nach T Milliarden Jahren (Neukum, Ivanov, Hartmann 2001), geeicht an Mondproben
export const n1 = T => 5.44e-14 * (exp(6.93 * T) - 1) + 8.38e-4 * T;
const A = [0, -3.557528, .781027, 1.021521, -.156012, -.444058, .019977, .08685, -.005874, -.006809, 8.25e-4, 5.54e-5];
// Anteil der Krater ab D km an denen ab 1 km (gleiche Quelle, gültig von 0,01 bis 300 km)
export const anteil = D => { const x = log10(D); let s = 0, p = 1; for (const a of A) { s += a * p; p *= x; } return pow(10, s); };
export const zahlKrater = (T, D = 5, F = FLAECHE) => n1(T) * anteil(D) * F;
export function alter(n, D = 5, F = FLAECHE) { let a = 0, b = 4.6; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; zahlKrater(m, D, F) < n ? a = m : b = m; } return (a + b) / 2; }
// Durchmesser zu einer Zufallszahl q (0 bis 1), Krater zwischen D0 und D1
export function wuerfleD(q, D0, D1) { const o = anteil(D0), u = anteil(D1), z = u + (o - u) * q; let a = D0, b = D1; for (let i = 0; i < 30; i++) { const m = sqrt(a * b); anteil(m) > z ? a = m : b = m; } return sqrt(a * b); }
// Auswurf: Gestein, das beim Abstand r (in Kraterhalbmessern) losfliegt, landet bei r + X / r³; Zeiten in Einheiten von Wurzel(R/g)
export const WURF = { X: .35, AUS: 1.13 };
// Gesteinsproben: Ort, Alter in Milliarden Jahren
export const PROBEN = [['Chang’e 5', 2.0], ['Apollo 15', 3.3], ['Apollo 11', 3.6], ['Apollo 17', 3.75], ['Apollo 14', 3.9]];
