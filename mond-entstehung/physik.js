// Zahlen zur Entstehung des Mondes: Sauerstoff, Eisen, Roche-Grenze, Abstand und Tageslänge. Ohne Anzeige, darum auch in node prüfbar.
export { G, MOND, KMS, wuerfel } from './stoss.js';
const { sqrt, cbrt, atan, asin, PI, max, min } = Math;
// Sauerstoff: Abweichung des Anteils von Sauerstoff-17, in Teilen pro Million (Erde gegen Mond wenige Teile, Mars rund 320)
export const SAUER = { erde: 0, mond: 3, mars: 320 }, ABW = 12;
// Eisenkern: Anteil an der Masse und Halbmesser im Verhältnis zur ganzen Kugel
export const KERN = { erde: { masse: 30, r: 3480 / 6371 }, mond: { masse: 2, r: 350 / 1737 } };
export const ERDE = 6371, RM = 1737.4, HEUTE = 384400;                                              // km
export const ROCHE = 2.44 * cbrt(5514 / 3344), rocheKm = ROCHE * ERDE;                              // flüssiger Körper: 2,9 Erdradien, rund 18 000 km
// Abstand nach t Milliarden Jahren: Kurve durch Anfang, 620 Millionen Jahre vor heute (96,5 %, aus Gezeitenschichten im Gestein) und heute
export const ALT = 4.5, STUFE = .24, ANFANG = 3.6 * ERDE, abstand = t => max(ANFANG, HEUTE * (max(t, 1e-9) / ALT) ** STUFE);
// Tageslänge aus dem Drehimpuls: Was die Erde an Schwung verliert, bekommt der Mond. Werte in 10^34 kg m²/s
const BAHN = 2.88, DREH = .586; export const tag = km => 24 * DREH / (BAHN + DREH - BAHN * sqrt(km / HEUTE));
export const umlauf = km => 27.32 * (km / HEUTE) ** 1.5;                                              // Tage von heute
export const amHimmel = km => 2 * asin(min(1, RM / (km - ERDE))) * 180 / PI;                              // Grad, vom Boden aus gesehen
