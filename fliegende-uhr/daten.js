// Zahlen zum Versuch von Frisch und Smith (gemessen 1962, erschienen 1963). Zeiten in Mikrosekunden, Längen in Metern.
export const OBEN = 563, UNTEN = 408;                                          // Myonen je Stunde auf dem Mount Washington und am Meer
export const LEBEN = 2.197, HOEHE = 1907, C = 299.792, TEMPO = .995;             // mittlere Lebensdauer in Ruhe, Höhenunterschied, Licht in m/µs, Geschwindigkeit in c
export const FLUG = HOEHE / (TEMPO * C);                                       // so lange dauert der Flug nach unseren Uhren: 6,4
export const uebrig = t => OBEN * Math.exp(-t / LEBEN), EIGEN = LEBEN * Math.log(OBEN / UNTEN);      // so viel Zeit ist für die Myonen vergangen: 0,7
export const gamma = b => 1 / Math.sqrt(1 - b * b);
// Zerfallszeiten der 563 Punkte im Bild: gleichmäßig nach dem Zerfallsgesetz verteilt und gemischt, damit die Zahl der übrigen immer stimmt
let a = 11; const w = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const ENDE = Array.from({ length: OBEN }, (_, i) => -LEBEN * Math.log(1 - (i + .5) / OBEN)); for (let i = OBEN - 1; i > 0; i--) { const j = Math.floor(w() * (i + 1)); [ENDE[i], ENDE[j]] = [ENDE[j], ENDE[i]]; }
export const lebende = t => ENDE.filter(e => e > t).length;
