// Bergwerk ohne Grafik (test/rechnung.mjs)
export const OBEN = 1.9, UNTEN = -3.3, JE = 255, hoehe = t => OBEN - t / JE;      // Tiefe in m -> Höhe im Modell
export const ZIEL = 1150, GENAU = 30, trifft = t => Math.abs(t - ZIEL) <= GENAU;
export const warm = t => 10 + .03 * t;                                          // rund 3 Grad je 100 m (Annahme)
export const GAS = .8, methan = v => GAS / v;                                   // Prozent: gleich viel Gas, je mehr Luft, desto dünner. v: 1 = 100 %
export const EXPLOSIV = [5, 14], GRENZE = 1;
