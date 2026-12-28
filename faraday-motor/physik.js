// Nur Rechnung, ohne Grafik: Kraft des Magneten auf den Draht, Bremsen im Quecksilber, Feldlinien. Winkel von oben gesehen, positiv gegen den Uhrzeigersinn.
import { MASS as M } from './mass.js';
const { sin, cos, atan2, hypot, PI, sqrt, abs, exp, sign, max } = Math;
export const RHO_HG = 13546, RHO_CU = 8960, RHO_FE = 7850;
const FLUSS = 8.5e-6;                                                          // Fluss durch den Stabmagneten in Weber: rund 0,25 Tesla in gehärtetem Stahl (Annahme)
// Anteil der Linien, die der Draht je Runde schneidet: Alles, was vom oberen Pol ausgeht, außer dem Kegel nach unten innerhalb der Kreisbahn
const D = M.draht, W = M.schwimmer, unten = atan2(D.kreis, M.magnet.ueber + D.tief); export const ANTEIL = 1 - (1 - cos(unten)) / 2;
// Drehmoment je Ampere: Je Runde und Ampere leistet die Kraft genau (geschnittener Fluss) Joule Arbeit, geteilt durch 2π
export const MOMENT = FLUSS * ANTEIL / (2 * PI);
const LD = hypot(D.kreis, D.hoehe), mD = RHO_CU * PI * D.r ** 2 * LD, JD = mD * D.kreis ** 2 / 3;                                                   // schräger Draht, oben im Gelenk
const mW = RHO_FE * PI * W.r ** 2 * W.l, tiefW = W.l - W.ueber, kipp = W.kreis / W.l, JW = mW * W.kreis ** 2 / 3 * 1.8;                               // schwimmender Magnet, unten angebunden, dazu mitbewegtes Quecksilber
// Widerstand: ½·ρ·c·Fläche·v², über die eingetauchte Länge zusammengezählt, dazu ein kleiner zäher Anteil, damit alles zur Ruhe kommt
const cD = .5 * RHO_HG * 1.1 * 2 * D.r * D.tief * D.kreis ** 3, cW = .5 * RHO_HG * 1.0 * 2 * W.r * (kipp ** 3) * tiefW ** 4 / 4;
const zD = 2.4e-7, zW = 3.5e-6;
export class Motor {
  constructor(art = 'draht') { this.art = art; this.phi = art === 'draht' ? .5 : 2.5; this.w = 0; this.I = 0; this.pol = 1; this.weg = 0; this.halt = null; }
  // I > 0: Strom fließt von oben nach unten. pol = 1: Nordpol oben. Kraft = I · L × B: von oben gesehen mit dem Uhrzeiger, für Draht und Magnet gleich
  moment() { return -this.I * this.pol * MOMENT; }
  get J() { return this.art === 'draht' ? JD : JW; }
  schritt(dt) {
    if (this.halt !== null) { let a = this.halt - this.phi; a = atan2(sin(a), cos(a)); const d = a * (1 - exp(-dt * 16)); this.phi += d; this.weg += d; this.w = 0; return; }      // der Finger führt den Draht
    const [J, c, z] = this.art === 'draht' ? [JD, cD, zD] : [JW, cW, zW], n = max(1, Math.ceil(dt / .002)), h = dt / n;
    for (let i = 0; i < n; i++) { const k = (c * abs(this.w) + z) / J; this.w = (this.w + h * this.moment() / J) / (1 + h * k); const d = this.w * h; this.phi += d; this.weg += d; }
    if (!this.I && abs(this.w) < .02) this.w = 0;
  }
  get jeMinute() { return abs(this.w) * 60 / (2 * PI); }
}
export const endtempo = (I, art = 'draht') => { const [c, z] = art === 'draht' ? [cD, zD] : [cW, zW], m = abs(I) * MOMENT; return (-z + sqrt(z * z + 4 * c * m)) / (2 * c) * 60 / (2 * PI); };      // Runden je Minute, wenn es gleichmäßig läuft
export const kraft = I => abs(I) * MOMENT / D.kreis;                            // Newton, waagrecht am unteren Ende

// Feldlinie zweier Pole auf der Achse (oben +, unten −) in Metern: [Abstand von der Achse, Höhe], teil: Anteil des Flusses innerhalb, 0 … 1
export function linie(teil, a, schritt = .0008, weit = .09) {
  const w0 = Math.acos(1 - 2 * teil); let x = .0022 * sin(w0), y = a + .0022 * cos(w0); const q = [[x, y]];
  for (let i = 0; i < 400; i++) { const f = (X, Y) => { const p = hypot(X, Y - a) ** 3, m = hypot(X, Y + a) ** 3, u = X / p - X / m, v = (Y - a) / p - (Y + a) / m, b = hypot(u, v); return [u / b, v / b]; }, [u, v] = f(x, y), [s, t] = f(x + u * schritt / 2, y + v * schritt / 2); x += s * schritt; y += t * schritt; q.push([x, y]); if (hypot(x, y) > weit || hypot(x, y + a) < .002) break; }
  return q;
}
