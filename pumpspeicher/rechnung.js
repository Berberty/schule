// Rechnung zum Wasserkraftwerk, ohne Grafik, einzeln prüfbar (test/rechnung.mjs).
export const G = 9.81, ETA = .9;                                                // Turbine und Generator zusammen
export const WANNE = 150;                                                       // Liter je Sekunde: eine Badewanne voll
export const kW = (h, q = WANNE) => q * G * h * ETA / 1000;
export const KOCHER = 2;                                                        // Kilowatt je Wasserkocher
export const kocher = h => Math.round(kW(h) / KOCHER);
// ---------- Netz: d = Überschuss im Netz, von -1 bis 1, in Teilen der Leistung des Kraftwerks. u: Stellung, minus pumpt, plus gibt Strom ----------
export const LAGE = { mittag: .7, abend: -.8 }, BAND = .06;
export const fehler = (lage, u) => LAGE[lage] + u;
export const hertz = f => 50 + .07 * f;                                         // rund 3000 MW Unterschied verschieben das europäische Netz um 0,2 Hz, also 1060 MW um 0,07 Hz
// ---------- Goldisthal ----------
export const GWH = 8.5, MW = 1060, M3 = 12e6, HOEHE = 300, ZURUECK = 80, AUTO = 60;      // AUTO: Kilowattstunden in einem Autoakku
export const inhalt = M3 * 1000 * G * HOEHE * ETA / 3.6e12;                     // GWh, zur Kontrolle
