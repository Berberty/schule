// Stern-Gerlach-Versuch in Zahlen. Maße aus Gerlach und Stern, Zeitschrift für Physik 9 (1922), 349–352. Längen in mm, sonst SI.
// x: Flugrichtung, y: längs des Spalts, z: nach oben zur Schneide (Schneide bei z = 0).
export const MUB = 9.274e-24, MASSE = 107.868 * 1.66054e-27;
export const OFEN_B1 = 25, B1_B2 = 33, MAGNET = 35;                 // Abstände Ofen–Lochblende, Lochblende–Spalt, Länge der Schneide; die Platte steht direkt am Ende
export const ZSTRAHL = -.22;                                        // Abstand des Strahls von der Schneide (Annahme nach Mostafaeipour u. a. 2024)
const SPALT_L = .53, SPALT_B = .026, LOCH_R = .022;                 // wirksame Öffnungen, so gewählt, dass der Strich ohne Feld 1,1 mm lang und 0,06 bis 0,10 mm breit wird wie gemessen
const GR = 340;                                                     // Feldgefälle an der Schneide: G = GR / r in T/m, r in mm (rund 15 T/cm am Strahl)
/** Feldgefälle dB/dz in T/m an der Stelle (y, z): nahe der Schneide groß, seitlich davon klein. */
export function gefaelle(y, z) { const r2 = Math.max(.0036, y * y + z * z); return GR / Math.sqrt(r2) * z * z / r2; }
/** Geschwindigkeit eines Atoms im Strahl in m/s: gleichverteilt wie in der Nachrechnung von Mostafaeipour u. a. (2024). Mit der vollen Maxwell-Verteilung verschmieren die Spuren, und langsame Atome bleiben an der Schneide hängen; dann hat die obere Spur in der Mitte eine Kerbe statt der Spitze von 1922. */
export const tempo = () => 625 + 125 * Math.random();
/** Ein Teilchen: Startort an der Lochblende, Durchgang durch den Spalt, Geschwindigkeit. */
export function start() { const w = Math.random() * 2 * Math.PI, r = LOCH_R * Math.sqrt(Math.random()), y1 = r * Math.cos(w), z1 = r * Math.sin(w), y2 = (Math.random() - .5) * SPALT_L, z2 = (Math.random() - .5) * SPALT_B; return { y: y2, z: ZSTRAHL + z2, sy: (y2 - y1) / B1_B2, sz: (z2 - z1) / B1_B2, v: tempo() }; }
/** Flug durch den Magneten. u: Anteil des Atommagneten in Feldrichtung (−1 bis 1), feld: 0 bis 1. Gibt den Ort auf der Platte oder null, wenn das Atom an der Schneide hängen bleibt; bahn sammelt n Zwischenpunkte. */
export function flug(p, u, feld = 1, bahn = null, n = 14) {
  let y = p.y, z = p.z, vz = p.sz, weg = false; const dx = MAGNET / n, k = u * feld * MUB / MASSE / (p.v * p.v) * 1e-3;      // k mal Gefälle: Krümmung der Bahn in 1/mm
  if (bahn) bahn.push([y, z]);
  for (let i = 0; i < n; i++) { vz += k * gefaelle(y, z) * dx / 2; z += vz * dx; y += p.sy * dx; vz += k * gefaelle(y, z) * dx / 2; const kante = -.02 + 1.6 * Math.abs(y); if (z > kante) { weg = true; z = kante; } if (bahn) bahn.push([y, z]); }
  return weg ? null : { y, z };
}
export const klassisch = () => Math.random() * 2 - 1;               // jede Richtung im Raum gleich häufig: der Anteil in Feldrichtung ist gleichverteilt
export const quantum = () => Math.random() < .5 ? 1 : -1;           // Silber: nur zwei Möglichkeiten
