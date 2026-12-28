// Nur Rechnung, ohne Grafik. Haushaltsnetz 230 V, Sicherung B16, FI mit 30 mA.
export const U = 230, NENN = 16, FEHLER = .024;                                 // FEHLER: Hier löst unser FI aus. Erlaubt ist alles zwischen der Hälfte und dem Ganzen von 30 mA
export const KURZ = U / .6;                                                     // Kurzschlussstrom bei angenommenen 0,6 Ohm von der Trafostation bis zur Steckdose
export const GERAETE = { kocher: { name: 'Kocher', w: 2200 }, toaster: { name: 'Toaster', w: 1000 }, fritteuse: { name: 'Fritteuse', w: 1700 }, kaffee: { name: 'Kaffee', w: 1450 } };
export const strom = an => [...an].reduce((s, g) => s + GERAETE[g].w, 0) / U;
// Leitungsschutzschalter: Der Bimetallstreifen erwärmt sich mit dem Quadrat des Stroms und kühlt zugleich ab. Zeitkonstante angenommen, passend zu den Grenzen der Kennlinie B
export const TAU = 180, GRENZE = 1.69;
export class Schalter {
  constructor() { this.waerme = 0; this.aus = false; this.grund = ''; }
  schritt(dt, i) {                                                              // dt in echten Sekunden
    if (this.aus) i = 0; if (i >= 5 * NENN) { this.aus = true; this.grund = 'kurz'; return true; }
    const z = (i / NENN) ** 2; this.waerme = z + (this.waerme - z) * Math.exp(-dt / TAU); if (this.waerme >= GRENZE) { this.aus = true; this.grund = 'warm'; return true; } return false;
  }
}
export const dauer = i => { const z = (i / NENN) ** 2; return i >= 5 * NENN ? .01 : z <= GRENZE ? Infinity : TAU * Math.log(z / (z - GRENZE)); };      // Sekunden bis zum Abschalten, kalt begonnen
export const zahl = (x, n = 1) => x.toFixed(n).replace('.', ',');
