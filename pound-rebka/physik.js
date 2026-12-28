// Nur Rechnung, ohne Bild. Tempo nach oben ist positiv; im Labor in mm je Sekunde, im Turm in mm je Stunde.
export const C = 299792458, G = 9.80, H = 22.5;                       // Lichtgeschwindigkeit m/s, Fallbeschleunigung m/s², Höhe des Turms m (74 Fuß)
export const BREITE = .339;                                           // beobachtete volle Linienbreite 1960: 1,13·10⁻¹² · c in mm/s
export const TIEFE = .3;                                              // so viel verschluckt der Empfänger im besten Fall
export const WIPP = BREITE / (2 * Math.sqrt(3));                      // Tempo an der steilsten Stelle des Tals, dorthin wippt die Quelle
const JE_STUNDE = 3.6e6;                                              // m/s in mm je Stunde
export const ausgleich = h => G * h / C * JE_STUNDE;                  // so schnell muss sich die Quelle heben, damit es wieder passt
export const verschiebung = h => G * h / C / C;                       // Δf/f nach Einstein
export const passt = v => 1 / (1 + (2 * v / BREITE) ** 2);            // 1 = passt genau, 0 = gar nicht (v in mm/s)
export const durch = v => 1 - TIEFE * passt(v);                       // dieser Anteil kommt durch
// Abweichung am Empfänger in mm je Stunde: negativ = zu rot, positiv = zu blau
export const versatz = (v, h, quelleOben) => quelleOben ? ausgleich(h) - v : v - ausgleich(h);
// Unterschied der beiden Zähler (hinauf gegen hinunter), bezogen auf die Summe
export function schief(o, quelleOben) { const a = o / 3600, s = quelleOben ? -1 : 1, auf = durch(a + s * WIPP), ab = durch(a - s * WIPP); return (auf - ab) / (auf + ab); }
export const jahre = h => 1 / verschiebung(h) / 31557600;             // nach so vielen Jahren gehen die Uhren eine Sekunde auseinander
