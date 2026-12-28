// Nur Rechnung, alles in kg, m, s. Die Maße sind unser eigener Entwurf, G und die Erde sind die heute gemessenen Werte.
const { PI, sin, cos, hypot, atan2 } = Math;
export const G = 6.6743e-11, M = 1.5, MK = .02, ARM = .1, ABSTAND = .045, DAUER = 600;      // Wolframkugel, Goldkugel, Balkenhälfte, Mitte zu Mitte, eine Schwingung
export const RE = 6.371e6, GEWICHT = MK * 9.81;
export const NAH = atan2(ABSTAND, ARM);                                        // Stellung des Drehtischs, bei der die Kugeln genau quer zum Balken ziehen
export const STEIF = 2 * MK * ARM ** 2 * (2 * PI / DAUER) ** 2;                 // Faden: Drehmoment je Bogenmaß, aus der Schwingungsdauer
export const kraft = (r = ABSTAND) => G * M * MK / r ** 2;
export function ruhe(phi, r = ABSTAND) {                                       // Winkel, bei dem der Faden dem Zug beider schweren Kugeln das Gleichgewicht hält
  const R = hypot(ARM, r), x = R * cos(phi), z = R * sin(phi), quer = (dx, dz) => dz / hypot(dx, dz) ** 3; return 2 * ARM * G * M * MK * (quer(x - ARM, z) + quer(-x - ARM, -z)) / STEIF;
}
const FERN = 1 - (ABSTAND / hypot(2 * ARM, ABSTAND)) ** 3;                       // die ferne Kugel zieht 1 % dagegen
export const punkt = w => STEIF * w / (2 * ARM) / FERN * 1e9;                    // Beschriftung der Skala: Zug auf eine Goldkugel in Milliardstel Newton
export const zugErde = (masse, f) => f * masse / M * (ABSTAND / RE) ** 2;       // was eine Erde dieser Masse an der Goldkugel zöge
