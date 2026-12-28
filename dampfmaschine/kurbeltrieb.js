// Kurbeltrieb für stehende Maschinen (Dampfmaschine, Verbrennungsmotor): reine Rechnung. Winkel im Bogenmaß, 0 = oben, im Uhrzeigersinn. r = Kurbelradius, l = Länge der Pleuelstange.
const { sin, cos, sqrt } = Math;
export const zapfen = (w, r) => ({ x: r * sin(w), y: r * cos(w) });                                  // Kurbelzapfen, gemessen von der Welle
export const hoch = (w, r, l) => r * cos(w) + sqrt(l * l - (r * sin(w)) ** 2);                      // Höhe des oberen Pleuelendes über der Welle
export const hebel = (w, r, l) => r * sin(w) + r * r * sin(w) * cos(w) / sqrt(l * l - (r * sin(w)) ** 2);      // -d(hoch)/dw: So viel Drehmoment macht eine Kraft 1, die nach unten drückt
export const pleuel = (w, r, l) => Math.asin(r * sin(w) / l);                                       // Neigung der Pleuelstange
