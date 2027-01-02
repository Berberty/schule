// Die Rechnung zum Mondbeben: Zittern nach dem Aufprall, Wellen im rissigen Gestein, Ortung mit drei Messgeräten, Gezeiten. Ohne Anzeige, darum auch in node prüfbar.
const { sin, cos, exp, sqrt, hypot, acos, asin, min, max, abs, PI, log } = Math, GR = PI / 180;
export const wuerfel = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Apollo 12, 20. November 1969: Die leere Oberstufe schlug 72 km entfernt auf. Größter Ausschlag 10 Nanometer nach rund 7 Minuten, im Rauschen verschwunden nach rund 55 Minuten (Preliminary Science Report).
// Form der Hüllkurve: Wellen, die an Rissen immer wieder abgelenkt werden, breiten sich aus wie ein Tintentropfen (Diffusion), dazu eine sehr kleine Dämpfung
export const GIPFEL = 7, RUHE = 55, NM = 10, GRENZE = .5, TAU = 10, AB = 1.5 * GIPFEL + GIPFEL * GIPFEL / TAU;
const roh = t => t <= .25 ? 0 : sqrt(t ** -1.5 * exp(-AB / t - t / TAU)), SPITZE = roh(GIPFEL);
export const mond = t => NM * roh(t) / SPITZE;                                   // Nanometer, t in Minuten
// Erde, gleicher Aufprall, gleiche Entfernung: erste Wellen nach 12 s, stärkste nach 21 s, nach gut einer Minute ist es still (Faustformel für kleine Beben)
export const erde = t => { const s = t * 60, p = s - 12, q = s - 21; return p < 0 ? 0 : NM * (.45 * exp(-p / 7) * min(1, p / .6) + (q < 0 ? 0 : exp(-q / 15) * min(1, q / .8))); };
export const ERDE = 1.1;

// Ein Stück Gestein, 10 breit und 6,5 tief. Ein Schlag schickt viele kleine Wellenpakete los. Risse lenken sie ab, Wasser schluckt sie, am Rand laufen sie davon
export const BREIT = 10, TIEF = 6.5, TEMPO = 3.2, WEGL = .6, SCHLUCK = .7, ORT = 7.6, RASCH = 1.8, FENSTER = 46;      // RASCH: so viel schneller läuft die Anzeige, FENSTER: Länge der Aufzeichnung
export class Block {
  constructor(n = 1400, saat = 5) { this.n = n; this.z = wuerfel(saat); this.x = new Float32Array(n); this.y = new Float32Array(n); this.r = new Float32Array(n); this.e = new Float32Array(n); this.t = 0; this.spur = []; this.an = false; this.dauer = 0; this.mess = 0; this.risse = true; this.wasser = false; }
  schlag(x) { this.x0 = x; this.t = 0; this.spur = []; this.mess = 0; this.dauer = 0; this.an = true; for (let i = 0; i < this.n; i++) { this.x[i] = x; this.y[i] = .02; this.r[i] = (i + .5) / this.n * PI; this.e[i] = 1; } }
  schritt(d) {
    if (!this.an) return; this.t += d; const p = this.risse ? 1 - exp(-TEMPO * d / WEGL) : 0, k = this.wasser ? exp(-SCHLUCK * d) : exp(-.012 * d); let s = 0, da = 0; for (let i = 0; i < this.n; i++) { if (!this.e[i]) continue; if (p && this.z() < p) this.r[i] = this.z() * 2 * PI; let x = this.x[i] + cos(this.r[i]) * TEMPO * d, y = this.y[i] + sin(this.r[i]) * TEMPO * d; if (y < 0) { y = -y; this.r[i] = -this.r[i]; } if (x < -.3 || x > BREIT + .3 || y > TIEF + .3) { this.e[i] = 0; continue; } this.x[i] = x; this.y[i] = y; this.e[i] *= k; if (this.e[i] < .004) { this.e[i] = 0; continue; } da++; const q = hypot(x - ORT, y); if (q < 1) s += this.e[i] * (1 - q); }
    this.mess += (s - this.mess) * min(1, d * 7); const a = sqrt(this.mess / this.n * 60); this.spur.push([this.t, a]); if (a > .1) this.dauer = this.t; if (!da || this.t > 3 && this.t - this.dauer > 2.5) { this.an = false; this.e.fill(0); }
  }
}

// Ortung: Die schnelle Welle (P) läuft im Mantel rund 8 km/s, die langsame (S) rund 4,6 km/s. Je größer der Abstand ihrer Ankunft, desto weiter weg war das Beben
export const RM = 1737.4, VP = 8, VS = 8 / sqrt(3), STATION = [{ n: 'Apollo 12', b: -3.01, l: -23.42 }, { n: 'Apollo 15', b: 26.13, l: 3.63 }, { n: 'Apollo 16', b: -8.97, l: 15.5 }];
export const ort = (b, l) => [cos(b * GR) * cos(l * GR), sin(b * GR), -cos(b * GR) * sin(l * GR)];      // Vorderseite zeigt nach +x
export const winkel = (a, b) => { const p = ort(a.b, a.l), q = ort(b.b, b.l); return acos(max(-1, min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]))); };
export const sehne = w => 2 * RM * sin(w / 2), pause = w => sehne(w) * (1 / VS - 1 / VP), winkelAus = s => 2 * asin(min(1, s / (1 / VS - 1 / VP) / 2 / RM)), boden = w => RM * w;
export function neuesBeben(z) { for (;;) { const q = { b: (z() - .5) * 90, l: (z() - .5) * 110 }, w = STATION.map(s => winkel(s, q)); if (min(...w) > .22 && max(...w) < 1.25) return q; } }

// Gezeiten: Der Mond läuft auf einer leichten Ellipse. Die tiefen Beben häufen sich, wenn er der Erde am nächsten und wenn er am fernsten ist
export const E = .0549, A = 384400, TAGE = 27.5, entfernung = f => A * (1 - E * E) / (1 + E * cos(f));
const spitz = (f, w) => { const d = Math.atan2(sin(f), cos(f)); return exp(-d * d / w); };
export const haeufig = f => .6 + 5.6 * spitz(f, .22) + 4.2 * spitz(f - PI, .22);      // Beben je Tag, nur das Muster
