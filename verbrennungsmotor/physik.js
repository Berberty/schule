// Rechnung zum Viertaktmotor, ohne Grafik. Winkel w der Kurbelwelle in Grad, ein Arbeitsspiel sind 720 Grad: ansaugen, verdichten, arbeiten, ausstoßen. Längen: 1 = halbe Bohrung (41,5 mm).
export const KURBEL = 1.1, PLEUEL = 3.5, KRONE = .6, DECK = 5.25, DACH = 5.66, ABSTAND = 2.3;       // Hub 2,2 (92 mm), Pleuel, Bolzen bis Kolbenboden, Unterkante und First des Brennraums, Abstand der Zylinder
export const VERSATZ = [0, 540, 180, 360], ZYL = VERSATZ.length, LEER = 900, VOLL = 7200;               // Zündfolge 1-3-4-2. Drehzahlen je Minute
const R = Math.PI / 180, { sin, cos, sqrt, max, min, PI } = Math;
export const runde = w => ((w % 720) + 720) % 720, spiel = (w, i) => runde(w - VERSATZ[i]), takt = w => Math.floor(runde(w) / 180);
export const bolzen = w => KURBEL * cos(w * R) + sqrt(PLEUEL ** 2 - (KURBEL * sin(w * R)) ** 2);          // Höhe des Kolbenbolzens über der Mitte der Kurbelwelle
export const boden = (w, tief = 0) => bolzen(w) + KRONE - tief;                                          // tief: um so viel sitzt der Kolben tiefer (kleinere Verdichtung)
const DACHRAUM = (DACH - DECK) / 2 * .85;                                                               // mittlere Höhe des Daches über dem runden Kolben
export const raum = (w, tief = 0) => DECK - boden(w, tief) + DACHRAUM;
export const tiefe = r => 2 * KURBEL / (r - 1) - raum(0), NORMAL = tiefe(10);                            // Verdichtung r : 1 stellt man ein, indem der Kolben höher oder tiefer sitzt, wie in heutigen Motoren mit verstellbarer Verdichtung
// Vereinfachter Kreisprozess (Gleichraum, Adiabatenexponent 1,3): gleiche Menge Benzin heizt immer um 1700 Grad auf. Temperaturen in Kelvin
const K = .3, T1 = 350, HEIZT = 1700;
export const anteil = r => 1 - r ** -K, spitze = r => T1 * r ** K + HEIZT, ende = r => spitze(r) * r ** -K;      // Anteil der Wärme, der Bewegung wird; Gas gleich nach dem Zünden und am Ende des Arbeitstakts
export const druck = r => r * spitze(r) / (10 * spitze(10));                                              // Spitzendruck gegenüber 10 : 1
export const waerme = (w, r, tief) => spitze(r) * (raum(360, tief) / raum(w, tief)) ** K;
export const DAUER = 190, hub = (w, aus) => { const x = runde(w - (aus ? 530 : 0)); return x < DAUER ? .3 * sin(PI * x / DAUER) ** 2 : 0; };      // Ventilhub
export const kraft = (w, tief = NORMAL) => { w = runde(w); return w >= 360 && w < 540 ? (raum(360, tief) / raum(w, tief)) ** 1.3 * min(1, (w - 360) / 14 + .2) : 0; };          // Druck beim Arbeiten, 1 = Spitze (adiabatische Ausdehnung)
export const zuendungen = n => n / 60 * ZYL / 2;                                                       // je Sekunde
