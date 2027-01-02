// Rechnungen: Gläser in der Sonne, Wärmestrahlung durch CO2, Temperatur der Erde, Messreihen
import { CO2, WARM } from './werte.js';
const { exp, pow, log2, abs, min, max, floor } = Math;
export const SONNE = 10, ENDE = 20, START = 27;                                   // Minuten in der Sonne, ganze Zeit, Anfang in Grad. Höchstwerte nach Foote 1856: Luft 106 °F, CO2 125 °F
const glas = (hoch, rauf, runter) => t => { const g = s => (1 - exp(-s / rauf)) / (1 - exp(-SONNE / rauf)) * (hoch - START); return START + (t <= SONNE ? g(t) : g(SONNE) * exp(-(t - SONNE) / runter)); };
export const luft = glas(41, 2.6, 2.2), gas = glas(52, 3, 8);
// Wärmestrahlung: Wellenlänge in Mikrometern, Körper mit T Kelvin; Durchlass bei einer Menge n von CO2 (0 bis 1)
export const planck = (l, T) => pow(l, -5) / (exp(14388 / l / T) - 1), durch = (l, n) => exp(-n * (9 * exp(-abs(l - 15) / .7) + 9 * exp(-abs(l - 4.3) / .12)));
export function rest(n, T = 373) { let a = 0, b = 0; for (let l = 3; l < 60; l += .05) { const p = planck(l, T); a += p; b += p * durch(l, n); } return b / a; }
export const mittel = x => -18 + 33 * pow(x, .6);                                  // Erde: ohne Treibhausgase −18, heute 15 Grad; dazwischen nur ungefähr
export const MONAT0 = 1958 + 2.5 / 12, monat = n => MONAT0 + n / 12, wertCO2 = j => CO2[max(0, min(CO2.length - 1, Math.round((j - MONAT0) * 12)))] / 10, JETZT = monat(CO2.length - 1);
const EIS = [[1850, 285], [1875, 289], [1900, 296], [1920, 303], [1940, 311], [1950, 312], [1958, 315]];      // Eisbohrkerne, gerundet
const JAHR = {}; for (let n = 0; n < CO2.length; n++) { const j = floor(monat(n)); (JAHR[j] ||= []).push(CO2[n] / 10); }
export const co2 = j => { if (j > 1958 && JAHR[j]) return JAHR[j].reduce((a, b) => a + b) / JAHR[j].length; let n = 1; while (n < EIS.length - 1 && EIS[n][0] < j) n++; const [a, b] = EIS[n - 1], [c, d] = EIS[n]; return b + (d - b) * (j - a) / (c - a); };
export const WARMJE = 2.15, VON = 1850, BIS = VON + WARM.length - 1, gemessen = j => WARM[j - VON] / 100, gerechnet = (j, s) => s * log2(co2(j) / 287);
