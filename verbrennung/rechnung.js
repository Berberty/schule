// Nur Rechnung: Stahlwolle, geschlossener Kolben, Lavoisiers Quecksilberversuch
export const EISEN = 5, AUF = 1.0, KOLBEN = 10, DO2 = 1.33, DLUFT = 1.2;        // g, g Sauerstoff, Liter, g je Liter bei 20 °C
export const O2ANTEIL = .21 * KOLBEN * DO2;                                     // g Sauerstoff im Kolben (2,8 g)
export const NACH = AUF / DO2 * DLUFT;                                          // g Luft, die nach dem Öffnen einströmen (0,9 g)
// Traité 1789: aus 50 Kubikzoll Luft wurden in zwölf Tagen 42 bis 43. Pariser Kubikzoll = 19,84 cm³
export const ZOLL3 = .019836, VOR = 50 * ZOLL3, REST = 42.5 * ZOLL3, TAGE = 12;
export const luft = tag => tag <= 1 ? VOR : VOR - (VOR - REST) * (1 - Math.exp(-(tag - 1) / 3.2)) / (1 - Math.exp(-(TAGE - 1) / 3.2));      // Verlauf dazwischen angenommen: am ersten Tag nichts, dann immer langsamer
