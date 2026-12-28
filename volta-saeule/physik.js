// Nur Rechnung: beliebiger Stapel von unten nach oben. A Silber, Z Zink, K Kupfer, N nasse Pappe, T trockene Pappe. Ohne Grafik, geprüft mit test/physik.mjs.
// Lage der Metalle in Salzwasser in Volt, gerundet (galvanische Reihe in Seewasser, gegen eine gemeinsame Bezugselektrode). Nur Unterschiede zählen.
export const LAGE = { A: -.1, K: -.3, Z: -1 }, NAMEN = { A: 'Silber', Z: 'Zink', K: 'Kupfer', N: 'nasse Pappe', T: 'trockene Pappe' };
export const metall = t => t in LAGE;
// Spannung jeder Metallscheibe gegen die unterste: Metall auf Metall ändert nichts, jede nasse Pappe bringt den Unterschied ihrer beiden Nachbarn. Nach einer trockenen Pappe ist der Kreis offen (null), das Messgerät zeigt 0.
export function spannungen(stapel) {
  const aus = []; let u = 0, unten = null, nass = false, offen = false;
  [...stapel].forEach((t, i) => { if (t === 'N') nass = true; else if (t === 'T') { if (unten) offen = true; } else { if (unten && nass) u += LAGE[t] - LAGE[unten]; aus.push({ i, t, u: offen ? null : +u.toFixed(3) }); unten = t; nass = false; } });
  return aus;
}
export const turm = n => 'A' + 'ZNA'.repeat(n);
export const kopf = (n, a, b) => 'A' + 'ZNA'.repeat(a) + 'ANZ'.repeat(b - a) + 'ZNA'.repeat(n - b);                 // Stockwerke a+1 bis b stehen kopf
// Wie weit der Schlag reicht (0 nichts … 5 Schulter). Belegt sind 3 bis 4 Paare: Fingergelenk, 20 Paare: Finger, Handgelenk, bis zum Ellbogen, 40 bis 50: Schulter. Dazwischen von uns ergänzt.
export const GRENZEN = [2.6, 6, 11, 17, 34], schlag = u => GRENZEN.filter(g => Math.abs(u || 0) >= g).length;
