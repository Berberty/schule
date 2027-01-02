// Nur Rechnung: Kessel, Schieber, Druck auf beiden Seiten des Kolbens, Drehung des Rades. Längen in Einheiten des Bildes, Drücke in bar über dem Luftdruck.
import { hoch, hebel } from './kurbeltrieb.js';
const { sin, cos, sqrt, exp, min, max, abs, PI } = Math;
export const M = { r: .85, l: 2.2, welle: 1.95, stange: 2.65, halb: .2, unten: 5.45, oben: 8.15, voll: 5, ex: .26, exl: sqrt(2.1 ** 2 + 2.25 ** 2), vx: -2.1, vy: 4.2, kanal: .13, kopf: .15 };
export const kolben = w => M.welle + hoch(w, M.r, M.l) + M.stange;               // Mitte des Kolbens
const NEI = Math.atan2(M.vx, M.vy - M.welle);                                    // Richtung von der Welle zum Schieber
export const exzenter = w => { const a = w - PI / 2 + NEI; return { x: M.ex * sin(a), y: M.welle + M.ex * cos(a) }; };
export const schieber = w => { const e = exzenter(w); return e.y + sqrt(M.exl ** 2 - (e.x - M.vx) ** 2) - M.vy; };      // Auslenkung des Schiebers, plus = nach oben = Dampf kommt oben hinein
export const LUFT = 1;                                                          // Luftdruck in bar
// Arbeit je Hub, verglichen mit dem Hub ohne frühes Abschalten. f = Anteil des Weges, auf dem Dampf nachströmt. Danach dehnt er sich aus: Druck mal Rauminhalt bleibt ungefähr gleich.
export const arbeit = f => { const p = M.voll + LUFT; return (p * f * (1 + Math.log(1 / f)) - LUFT) / (p - LUFT); };
export const nutzen = f => arbeit(f) / f;                                          // Arbeit aus derselben Menge Dampf, verglichen mit dem Hub ohne frühes Abschalten: f = 1/4 gibt 2,06. Am größten bei f = 1/6, bis zum Anschlag des Reglers wächst sie also immer
const WEG = 2 * M.r, HOCH = M.welle + M.stange + M.l + M.r;                      // Kolbenweg und höchste Stelle des Kolbens
export class Maschine {
  constructor() { this.w = START; this.om = 0; this.p = 0; this.po = this.pu = 0; this.s = 0; this.f = 1; this.auto = false; this.heiz = false; this.hub = null; this.T = 20; this.ventil = true; }
  halb() { this.hub = { t: 0, a: this.w, b: this.w + PI }; }                      // eine halbe Drehung, von Hand gesteuert
  weg() { const u = (HOCH - kolben(this.w)) / WEG; return this.s > 0 ? u : 1 - u; }      // Wie weit ist der Kolben auf diesem Hub schon, 0 bis 1
  takt(dt) {
    if (this.heiz) { if (this.T < 100) this.T = min(100, this.T + dt * 32); else if (this.p < M.voll) this.p = min(M.voll, this.p + dt * 1.05); }
    if (this.auto) this.s = schieber(this.w);
    const x = max(.001, this.weg()), auf = min(1, max(0, abs(this.s) - .02) / .2); this.ventil = this.f >= 1 || x <= this.f;
    const k = 1 - exp(-dt * auf * (6 + this.om * 5)), dehnt = !this.ventil && auf > 0, ein = dehnt ? (this.p + LUFT) * this.f / x - LUFT : this.p, k2 = dehnt ? 1 - exp(-dt * 40) : k;
    if (this.s > 0) { this.po += (ein - this.po) * k2; this.pu -= this.pu * k; } else if (this.s < 0) { this.pu += (ein - this.pu) * k2; this.po -= this.po * k; }
    if (this.auto) { const h = hebel(this.w, M.r, M.l) / M.r; this.om = max(.3, this.om + dt * (3.7 * (this.po - this.pu) / M.voll * h - .5 * this.om)); this.w += this.om * dt; }
    else if (this.hub) { const H = this.hub; H.t = min(1, H.t + dt / 4.2 * min(1, .25 + abs(this.po - this.pu) / M.voll)); const k = H.t * H.t * (3 - 2 * H.t), v = this.w; this.w = H.a + (H.b - H.a) * k; this.om = (this.w - v) / dt; if (H.t >= 1) { this.hub = null; this.om = 0; } }
    else this.om = 0;
  }
}
export const START = .3;                                                         // knapp hinter dem obersten Punkt, sonst könnte der Dampf das Rad nicht andrehen
