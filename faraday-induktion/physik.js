// Induktion in der Spule und Bewegung der Galvanometernadel. Reine Rechnung, ohne Bild; geprüft in test/physik.mjs.
import { MASS } from './mass.js';
const { sqrt, sin, cos, min, max, PI, exp, acos } = Math;
export const POL = MASS.magnet.l * .42;                            // Abstand der Pole von der Mitte des Magneten: beim Stabmagneten etwas innerhalb der Enden
// Anteil der Feldlinien des Magneten (Mitte bei 0, Achse x), die durch einen Kreis mit Radius r um die Achse an der Stelle x gehen
export const fluss = (r, x, h = POL) => ((x + h) / sqrt((x + h) ** 2 + r * r) - (x - h) / sqrt((x - h) ** 2 + r * r)) / 2;
const A = (MASS.spule.ri + MASS.spule.ra) / 2, LS = MASS.spule.l / 2, W = u => sqrt(u * u + A * A);
// Mittel über alle Windungen der Spule, wenn die Mitte des Magneten um d neben der Mitte der Spule liegt (geschlossen integriert)
const mittel = d => (W(LS + d + POL) - W(-LS + d + POL) - W(LS + d - POL) + W(-LS + d - POL)) / (4 * LS), VOLL = mittel(0);
export const linien = d => mittel(d) / VOLL;                       // 1 = Magnet steckt ganz in der Spule
// Feldlinie, die den Flussanteil c einschließt: Punkte (x, r) vom Pol bei +h zum Pol bei −h. Winkel a und b an den Polen erfüllen cos b − cos a = 2c.
export function linie(c, n = 60, h = POL) {
  const p = [], a0 = acos(1 - 2 * c); for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + (PI - a0) * (.5 - .5 * cos(PI * t)), b = acos(max(-1, min(1, 2 * c + cos(a)))); if (i === 0) { p.push([h, 0]); continue; } if (i === n) { p.push([-h, 0]); continue; } const r = 2 * h / (cos(b) / sin(b) - cos(a) / sin(a)); p.push([-h + r * cos(b) / sin(b), r]); }
  return p;
}
export const RING = { hub: .85, an: .055, aus: .035 };             // Eisenring: Hub der Feldlinien in Einheiten der Magnetspule, Zeiten in s
export const NADEL = { w0: 2 * PI / .9, d: .58, k: .36 };       // Eigenschwingung der Nadel, Dämpfung, Ausschlag je Strom
export class Kreis {                                                // Spule, Seite B des Rings und Galvanometer in einem Stromkreis
  constructor() { this.th = 0; this.v = 0; this.I = 0; this.lam = null; this.ring = 0; this.an = false; }
  schritt(dt, d) {                                                  // d = Abstand der Magnetmitte von der Spulenmitte in m
    const lam = linien(d); if (this.lam === null) this.lam = lam; const r0 = this.ring; this.ring += ((this.an ? 1 : 0) - r0) * (1 - exp(-dt / (this.an ? RING.an : RING.aus)));
    this.I = ((lam - this.lam) + (this.ring - r0) * RING.hub) / dt; this.lam = lam;      // Strom proportional zur Änderung je Zeit, hinein zählt positiv
    const n = max(1, Math.ceil(dt / .004)), h = dt / n, { w0, d: z, k } = NADEL; for (let i = 0; i < n; i++) { this.v += h * (-w0 * w0 * sin(this.th) + w0 * w0 * k * this.I * cos(this.th) - 2 * z * w0 * this.v); this.th += h * this.v; }
  }
  get grad() { return this.th * 180 / PI; }
  get ruhig() { return Math.abs(this.th) < .02 && Math.abs(this.v) < .08; }
}
