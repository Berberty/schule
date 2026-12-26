// Gauß’ absolute Messung des Erdmagnetfelds: zwei Versuche mit demselben Stabmagneten, zwei Geraden, ein Ergebnis.
//   Ablenken   der Magnet liegt quer auf den Messlatten, im Abstand R nördlich der Nadel, und dreht sie um φ:  tan φ = K/R³ + K5/R⁵,  K = μ0·m/(4π·B)
//   Schwingen  der Magnet hängt selbst am Faden, zwei Gewichte im Abstand r von der Mitte:                     T² = π²·(J + 2·p·r²)/(m·B)   (T von Umkehr zu Umkehr, so zählte Gauß)
// Aus der ersten Steigung folgt m/B, aus der zweiten m·B; zusammen B, die waagrechte Stärke des Erdmagnetfelds.
import { MASS } from './mass.js';
export const MU0 = 4e-7 * Math.PI, B = 17.748e-6;                  // T: Mittel der drei Messungen in diesem Haus, 17., 20. und 21. Juli 1834
export const K = .043435, K5 = .002449;                             // m³, m⁵: Gauß’ eigene Ausgleichsrechnung, Juni 1832, Stäbe von 0,3 m
export const M = 4 * Math.PI * B * K / MU0;                         // magnetisches Moment in A·m²
export const J = 3.27e-3, P = .1032572;                             // kg·m² mit Holzstab (gerechnet: 0,3 m, etwa 0,42 kg), kg je Gewicht (Gauß)
export const D = MASS.D, NULL = 500;                                // Spiegel bis Skala in m, Teilstrich im Fadenkreuz ohne Magnet in mm
export const RMIN = 1.1, RMAX = 2.6, WMIN = .03, WMAX = .18;      // m; Gauß hängte die Gewichte ab 30 mm ein
export const winkel = R => R ? Math.atan(K / R ** 3 + K5 / R ** 5) : 0;                    // rad
export const skale = phi => NULL + D * 1000 * Math.tan(2 * phi);    // mm: Der gespiegelte Blick dreht sich doppelt so weit wie die Nadel
export const ausSkale = n => Math.atan((n - NULL) / (D * 1000)) / 2;
export const dauer = r => Math.PI * Math.sqrt((J + 2 * P * r * r) / (M * B));              // s von Umkehr zu Umkehr
export const ursprung = q => q.reduce((a, [x, y]) => a + x * y, 0) / q.reduce((a, [x]) => a + x * x, 0);
export const gerade = q => { const n = q.length, x = q.reduce((a, p) => a + p[0], 0) / n, y = q.reduce((a, p) => a + p[1], 0) / n, k = q.reduce((a, p) => a + (p[0] - x) * (p[1] - y), 0) / q.reduce((a, p) => a + (p[0] - x) ** 2, 0); return [k, y - k * x]; };
// k1: Steigung von tan φ über 1/R³ (m³), k2: Steigung von T² über r² (s²/m²)
export function ergebnis(k1, k2) { const q = 4 * Math.PI * k1 / MU0, p = 2 * P * Math.PI ** 2 / k2; return { mdurchB: q, malB: p, B: Math.sqrt(p / q), m: Math.sqrt(p * q) }; }
