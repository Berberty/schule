// Nur Rechnung, ohne Grafik. Temperaturen in Grad Celsius, Drücke in bar (absolut).
const { max, min, round } = Math, K = 273.15;
// Anteil an der Grenze nach Carnot, angepasst an Prüfwerte von 210 zertifizierten Propan-Geräten, Abtauen eingeschlossen (README, test/pruefwerte.py): bei Frost 41 %, ab 2 Grad 45 %, bei kleinem Abstand weniger
export const guete = (luft, wasser) => (.41 + .04 * max(0, min(1, (luft + 7) / 9))) * min(1, .72 + .01 * (wasser - luft));
export const carnot = (luft, wasser) => (wasser + K) / (wasser - luft);
export const START = { luft: -7, wasser: 35 };
export const arbeitszahl = (luft, wasser) => guete(luft, wasser) * carnot(luft, wasser);   // Wärme durch Strom
export const mindest = (luft, wasser, waerme = 10) => waerme / carnot(luft, wasser);
export const KUEHL = { strom: 100, weg: 200 };                                     // Watt, Beispielwerte für den Kühlschrank (Annahme)
export const strom = (luft, wasser, waerme = 10) => waerme / arbeitszahl(luft, wasser);
// Propan (R290), Verdichtung mit 70 % Wirkungsgrad, gerechnet mit CoolProp: [Druck, Temperatur, Rauminhalt]
export const WEG = [[3.02, -8, 1], [3.49, -.9, .882], [4.05, 6.2, .777], [4.69, 13.4, .683], [5.42, 20.6, .6], [6.28, 27.8, .527], [7.27, 35.1, .461], [8.42, 42.4, .404], [9.75, 49.8, .353], [11.29, 57.3, .307], [13.07, 64.8, .267]];
export function druecken(k) { const x = max(0, min(1, k)) * 10, i = min(9, Math.floor(x)), f = x - i, m = n => WEG[i][n] + (WEG[i + 1][n] - WEG[i][n]) * f; return { p: m(0), t: m(1), v: m(2) }; }
// Vier Stellen im Kreis. Annahme: Kältemittel 7 Grad kälter als die Luft, 3 Grad wärmer als das Heizwasser, das Gas kommt 6 Grad über dem Siedepunkt an
export const kreis = (luft, wasser) => ({ kalt: luft - 7, gas: luft - 1, heiss: 63.3 + 1.15 * (wasser - 30) - .52 * (luft + 15), fluessig: wasser });
export const zahl = (x, n = 0) => (round(x * 10 ** n) / 10 ** n + 0).toFixed(n).replace('.', ',').replace('-', '−');
