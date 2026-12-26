// Der Versuch vom 17. Dezember 1938 in Zahlen. Quellen in ../README.md.
// Drei Portionen Bariumbromid. Darin: der Stoff aus dem Uran (Halbwertszeit rund 83 min, damals gemessen 86 min) und als Vergleich echtes Radium (Mesothorium 1 = Radium-228).
// Radium-228 selbst merkt das Zählrohr kaum. Sein Folgeprodukt Actinium-228 (6,15 h) wächst nach und wird gezählt.
export const HWZ = 83 / 60, HWZ_AC = 6.15;                        // Stunden
export const STOFF = [81, 72, 81];                                // Impulse je Minute des Stoffs aus dem Uran, zurückgerechnet auf den Anfang (Hahn, Straßmann, 10.2.1939)
export const RADIUM = [67.6, 25, 11];                             // Impulse je Minute des Radiums am Ende
export const NULL = 5;                                            // Impulse je Minute ohne Probe (Annahme)
export const FERTIG = .75;                                        // Stunden vom Beginn des Trennens bis zur ersten Messung (Annahme)
export const ENDE = 72;                                           // Stunden; gemessen wurde mehr als 70 Stunden lang
export const stoff = (i, t) => STOFF[i] * 2 ** (-t / HWZ), radium = (i, t) => RADIUM[i] * (1 - 2 ** (-t / HWZ_AC));
export const rate = (i, t) => (i < 0 ? 0 : stoff(i, t) + radium(i, t)) + NULL;      // Impulse je Minute, t in Stunden; i = -1: leer
export function erwartet(i, t, min) { let s = 0; const n = 8; for (let k = 0; k < n; k++) s += rate(i, t + (k + .5) / n * min / 60); return s / n * min; }   // mittlere Impulszahl in min Minuten
export function wuerfle(m, z = Math.random) {                      // Poisson: Zerfälle sind Zufall
  if (m > 60) { const u = Math.sqrt(-2 * Math.log(1 - z())) * Math.cos(2 * Math.PI * z()); return Math.max(0, Math.round(m + Math.sqrt(m) * u)); }
  const g = Math.exp(-m); let k = 0, p = z(); while (p > g) { k++; p *= z(); } return k;
}
// Ausgleich nach der Methode der kleinsten Quadrate: Anteile A (zerfällt) und B (wächst nach) aus den Messwerten einer Probe
export function ausgleich(mess) {                                  // mess = [{ t (Mitte, h), r (je Minute ohne Nullrate), s (Streuung) }]
  let aa = 0, ab = 0, bb = 0, ar = 0, br = 0; for (const m of mess) { const w = 1 / (m.s * m.s), a = 2 ** (-m.t / HWZ), b = 1 - 2 ** (-m.t / HWZ_AC); aa += w * a * a; ab += w * a * b; bb += w * b * b; ar += w * a * m.r; br += w * b * m.r; }
  const d = aa * bb - ab * ab; if (mess.length < 2 || Math.abs(d) < 1e-9) return null; return { A: Math.max(0, (ar * bb - br * ab) / d), B: Math.max(0, (br * aa - ar * ab) / d) };
}
// Energie der Spaltung: zwei Kerne Barium und Krypton, die sich gerade berühren, stoßen sich elektrisch ab (Meitner und Frisch)
export const KE2 = 1.44, R0 = 1.2;                                // MeV·fm und fm
export const radius = A => R0 * Math.cbrt(A);
export const abstoss = (Z1, A1, Z2, A2) => KE2 * Z1 * Z2 / (1.25 * (radius(A1) + radius(A2)));   // die Teile sind beim Trennen länglich, daher ein Viertel mehr Abstand
