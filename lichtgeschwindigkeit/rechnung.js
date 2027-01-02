// Zahlen zur Jupiter-Uhr. Beide Bahnen als Kreise, Jupiter festgehalten: die Erde läuft um, bis beide wieder gleich stehen (399 Tage).
export const AE = 149.597871e6, C = 299792.458, AEmin = AE / C / 60, RJ = 5.203, UMLAUF = 398.88, IO = 1.769861, GANZ = 2 * AEmin;      // Kilometer, km/s, Lichtminuten je Abstand Erde–Sonne, Abstände, Tage, Minuten quer über die Erdbahn
const { cos, sin, sqrt, PI, abs, round } = Math;
export const winkel = tag => tag / UMLAUF * 2 * PI;
export const erdort = tag => { const w = winkel(tag); return [-sin(w), -cos(w)]; };      // x nach rechts, z nach vorn, Jupiter bei (0, −RJ)
export const weit = tag => sqrt(1 + RJ * RJ - 2 * RJ * cos(winkel(tag)));
export const mehr = tag => weit(tag) - weit(0);                                          // zusätzlicher Weg in Erdbahnhalbmessern
export const spaet = (tag, ganz = GANZ) => mehr(tag) / 2 * ganz;                         // Verspätung in Minuten
export const runden = tag => round(tag / IO);
export const verdeckt = tag => abs(tag - UMLAUF / 2) < 22;                               // Jupiter steht zu nah an der Sonne
export const tempo = ganz => ganz < .05 ? Infinity : 2 * AE / (ganz * 60);
export const TAG2 = 91 * IO;                                                             // 91 Runden nach der ersten Messung
