// Öltröpfchen zwischen zwei waagrechten Platten. Quellen der Zahlen in ../README.md.
export const E = 1.602176634e-19;        // Elementarladung in C (seit 2019 genau festgelegt)
export const G = 9.80;                   // Fallbeschleunigung in Chicago, m/s²
export const D = 0.016;                  // Abstand der Platten, m
export const RHO = 919.9 - 1.2;          // Dichte des Öls minus Auftrieb der Luft, kg/m³
export const ETA = 1.833e-5;             // Zähigkeit der Luft bei 23 °C, Pa·s
export const L = 8.1e-8;                 // Korrektur zum Gesetz von Stokes für sehr kleine Tropfen (Cunningham), m
export const KT = 1.380649e-23 * 296;    // für die Zitterbewegung (Brown), J
export const UMAX = 6000;                // Volt

export const masse = r => 4 / 3 * Math.PI * r ** 3 * RHO;
export const gewicht = r => masse(r) * G;                                       // Gewichtskraft (abzüglich Auftrieb), N
export const beweglich = r => (1 + L / r) / (6 * Math.PI * ETA * r);            // Geschwindigkeit je Kraft, m/s je N
export const fallen = r => gewicht(r) * beweglich(r);                           // Fallgeschwindigkeit ohne Spannung, m/s
export const radius = v => { const k = 9 * ETA * v / (2 * RHO * G); return -L / 2 + Math.sqrt(L * L / 4 + k); };   // aus der Fallgeschwindigkeit
export const schwebe = (r, n) => gewicht(r) * D / (n * E);                      // Spannung, bei der ein Tropfen mit n überzähligen Elektronen schwebt, V
export const sinken = (r, n, U) => (gewicht(r) - n * E * U / D) * beweglich(r); // Geschwindigkeit nach unten, m/s
export const zittern = (r, dt) => Math.sqrt(2 * KT * beweglich(r) * dt);        // mittlerer Sprung der Zitterbewegung, m
export const ladung = (weg, zeit, U) => gewicht(radius(weg / zeit)) * D / U;    // Messung: Fallweg, Fallzeit, Schwebespannung → C

// Wie gut passen die Ladungen (in 1e-19 C) auf eine Treppe mit der Stufe s?
export const passt = (q, s) => { const n = Math.max(1, Math.round(q / s)); return Math.abs(q - n * s) < Math.min(.24 * s, .30); };
export const stufe = q => { let s0 = 0; for (let s = 2.4; s >= 1.2; s -= .005) if (q.every(x => passt(x, s))) { s0 = s; break; } return s0; };
// beste Stufe in der Nähe von s: Ausgleich nach kleinsten Quadraten
export const ausgleich = (q, s) => { let a = 0, b = 0; for (const x of q) { const n = Math.max(1, Math.round(x / s)); a += n * x; b += n * n; } return b ? a / b : 0; };
