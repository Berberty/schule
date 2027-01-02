// Nur Rechnung, ohne Grafik. Prüfung: test/rechnung.mjs
const { sqrt, PI, max, min, pow } = Math;
export const LICHT = 550;                                                       // grünes Licht, nm
export const welle = U => 1.22643 / sqrt(U * (1 + .97847e-6 * U));              // Wellenlänge eines Elektrons in nm nach U Volt (de Broglie, relativistisch)
export const tempo = U => sqrt(1 - 1 / (1 + U / 510999) ** 2);                  // Anteil der Lichtgeschwindigkeit
export const grenze = (l, na) => l / (2 * na);                                  // Abbe: kleinster trennbarer Abstand
export const freiweg = p => .3e-3 * 1000 / p;                                   // mittlere freie Flugstrecke schneller Elektronen in Luft, Meter bei p hPa. 0,3 mm bei Normaldruck ist geschätzt (Streuquerschnitt leichter Atome bei 200 kV rund 7e-23 m²)
// Magnetlinse: Glockenfeld k(y) = K / (1 + (y / H)²), achsennahe Bahn im mitgedrehten Bild r'' = -k² r, Drehung ' = k
export const LINSE = { oben: 2.15, unten: -2.75, H: .6 };
export function bahn(K, steil, n = 120) {
  const d = (LINSE.oben - LINSE.unten) / n, k = y => K / (1 + (y / LINSE.H) ** 2); let r = 0, v = steil, w = 0; const weg = [[0, LINSE.oben, 0]];
  for (let i = 1; i <= n; i++) { const y = LINSE.oben - (i - .5) * d, q = k(y); v -= q * q * (r + v * d / 2) * d; r += v * d; w += q * d; weg.push([r, LINSE.oben - i * d, w]); } return weg;
}
let scharf = 0; export function scharfK() { if (scharf) return scharf; let a = .3, b = 2.2; for (let i = 0; i < 50; i++) { const m = (a + b) / 2, w = bahn(m, .01); w[w.length - 1][0] > 0 ? a = m : b = m; } return scharf = (a + b) / 2; }
export const fleck = K => bahn(K, 1).at(-1)[0];                                 // wie weit ein Strahl der Steilheit 1 am Schirm daneben liegt, null heißt scharf
export const dreh = K => K * LINSE.H * (Math.atan(LINSE.oben / LINSE.H) - Math.atan(LINSE.unten / LINSE.H));
