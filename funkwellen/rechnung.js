// Zahlen zu den Radiowellen. Eine Einheit im Modell sind 30 Zentimeter.
export const LAM = .66, MHZ = 450, E = .3, L = LAM / E, K = 2 * Math.PI / L, WAND = 2.5;      // Wellenlänge in Metern, Frequenz, Meter je Einheit, Wellenlänge im Modell, Ort der Metallwand
export const gedreht = w => Math.abs(Math.cos(w));                                            // Empfänger gegen die Schwingungsrichtung gedreht
export const stehend = x => Math.abs(Math.sin(K * (WAND - x)));                               // vor der Metallwand: Stärke an der Stelle x
export const VON = .66, BIS = 1e-10, laenge = v => VON * (BIS / VON) ** v, stelle = l => Math.log(l / VON) / Math.log(BIS / VON);
export const ARTEN = [[.3, 'Radiowelle'], [1e-3, 'Mikrowelle'], [7.8e-7, 'Wärmestrahlung'], [3.8e-7, 'Licht'], [1e-8, 'UV-Strahlung'], [0, 'Röntgenstrahlung']], art = l => ARTEN.findIndex(a => l >= a[0]);
const NB = '\u00a0', r = x => x >= 100 ? '' + Math.round(x / 10) * 10 : x >= 10 ? '' + Math.round(x) : x.toFixed(1).replace('.', ',');
export const meter = l => l >= .01 ? r(l * 100) + NB + 'cm' : l >= 1e-4 ? r(l * 1e3) + NB + 'mm' : l >= 1e-6 ? r(l * 1e6) + NB + 'µm' : r(l * 1e9) + NB + 'nm';
export function farbe(l) {                                                                    // ungefähre Farbe einer Wellenlänge, außerhalb des Lichts ein helles Grau
  const n = l * 1e9; if (n < 380 || n > 780) return [.72, .8, 1]; let a = n < 440 ? [(440 - n) / 60 * .7 + .1, 0, 1] : n < 490 ? [0, (n - 440) / 50, 1] : n < 510 ? [0, 1, (510 - n) / 20] : n < 580 ? [(n - 510) / 70, 1, 0] : n < 645 ? [1, (645 - n) / 65, 0] : [1, 0, 0]; return a.map(x => .06 + .94 * x);
}
