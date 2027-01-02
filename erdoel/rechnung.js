// Die Falle im Untergrund, ohne Grafik (test/rechnung.mjs). Höhen in Einheiten des Modells. Gas ist am leichtesten, Öl schwimmt auf Wasser: Grenzen liegen waagrecht
export const RAND = 3.7, OBEN = 2.2, UNTEN = -3.1, SCHEITEL = .9;
export const wolbe = x => 1.25 * Math.exp(-(((x - SCHEITEL) / 1.3) ** 2)) - .05 * x;
export const GRENZEN = [[OBEN, 0], [1.4, .22], [.6, .6], [-.35, .95], [-1.25, .95], [-2.05, .7]], grenze = (i, x) => GRENZEN[i][0] + GRENZEN[i][1] * wolbe(x);
export const GAS = .45, WASSER = -.15, dach = x => grenze(3, x), sohle = x => grenze(4, x);
export const fund = x => dach(x) > GAS + .05 ? 'gas' : dach(x) > WASSER + .1 ? 'oel' : 'wasser';      // was die Bohrung beim ersten Anstich der Schicht trifft
