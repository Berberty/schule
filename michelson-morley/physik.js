// Rechnung zum Michelson-Morley-Versuch: Lichtwege, Ätherwind, erwartete Verschiebung, Messwerte von 1887. Ohne Grafik, einzeln prüfbar (test/physik.mjs).
// Winkel in Bogenmaß gegen den Uhrzeigersinn von oben. Der Ätherwind weht nach rechts (+x). Steinkoordinaten: x rechts, y nach hinten, in Metern.
import { OPTIK } from './daten/optik.js';
import { aether } from './interferometer.js';
const { sqrt, cos, sin, PI, hypot, floor, max, min, abs } = Math;
export const TAU = 2 * PI, WEG = 11, BETA = 1e-4, LAMBDA = 590e-9;     // Weg je Arm (einfach), Erdgeschwindigkeit geteilt durch Lichtgeschwindigkeit (30 zu 300 000 km/s), gelbes Licht
export const HUB = .4;                                                // erwartete Wanderung zwischen den Extremen, in Streifenbreiten (Rechnung von 1887, gerundet)

/** Erwartete Verschiebung der Streifen bei Stellung t des Steins, in Streifenbreiten. Arm 1 (gelb) zeigt bei t = 0 schräg nach hinten rechts, Arm 2 (blau) nach hinten links. */
export const erwartet = t => -HUB / 2 * sin(2 * t);
/** Dasselbe ohne Rundung, aus der Formel. */
export const gerechnet = t => aether(WEG, BETA, PI / 4 + t) / LAMBDA;

/** Hin- und Rückweg eines Arms: Punkte, Längen, Richtungen. */
const weg = p => { const q = [...p, ...p.slice(0, -1).reverse()], s = []; let l = 0; for (let i = 1; i < q.length; i++) { const dx = q[i][0] - q[i - 1][0], dy = q[i][1] - q[i - 1][1], d = hypot(dx, dy); s.push({ a: q[i - 1], b: q[i], d, l0: l, w: Math.atan2(dy, dx) }); l += d; } return { p: q, s, l }; };
export const ARME = [weg(OPTIK.arm1), weg(OPTIK.arm2)];

/** Tempo des Lichts gegenüber dem Stein (Lichttempo = 1), wenn es im Winkel w zum Wind läuft und der Wind die Stärke b hat. */
export const tempo = (w, b) => b * cos(w) + sqrt(1 - (b * sin(w)) ** 2);
/** Ankunftszeiten an den Spiegeln, wenn der Stein um t gedreht ist. */
export function fahrplan(arm, t, b) { let z = 0; const f = [0]; for (const s of ARME[arm].s) { z += s.d / tempo(s.w + t, b); f.push(z); } return f; }
/** Zurückgelegter Weg nach der Zeit z. */
export function strecke(arm, plan, z) { const s = ARME[arm].s; if (z >= plan[plan.length - 1]) return ARME[arm].l; let i = 0; while (plan[i + 1] < z) i++; return s[i].l0 + s[i].d * max(0, z - plan[i]) / (plan[i + 1] - plan[i]); }
/** Ort auf dem Stein nach dem Weg l. */
export function ort(arm, l) { const s = ARME[arm].s; let i = 0; while (i < s.length - 1 && s[i + 1].l0 <= l) i++; const k = min(1, max(0, (l - s[i].l0) / s[i].d)); return [s[i].a[0] + (s[i].b[0] - s[i].a[0]) * k, s[i].a[1] + (s[i].b[1] - s[i].a[1]) * k]; }

// Messwerte vom Juli 1887 (Michelson und Morley, American Journal of Science 34, 1887, S. 340): Stand der Messschraube bei 17 Stellungen, je drei Tage. 50 Schraubenteile sind eine Streifenbreite.
const MITTAGS = ['44.7 44.0 43.5 39.7 35.2 34.7 34.3 32.5 28.2 26.2 23.8 23.2 20.3 18.7 17.5 16.8 13.7', '57.4 57.3 58.2 59.2 58.7 60.2 60.8 62.0 61.5 63.3 65.8 67.3 69.7 70.7 73.0 70.2 72.2', '27.3 23.5 22.0 19.3 19.2 19.3 18.7 18.8 16.2 14.3 13.3 12.8 13.3 12.3 10.2 7.3 6.5'];
const ABENDS = ['61.2 63.3 63.3 68.2 67.7 69.3 70.3 69.8 69.0 71.3 71.3 70.5 71.2 71.2 70.5 72.5 75.7', '26.0 26.0 28.2 29.2 31.5 32.0 31.3 31.7 33.0 35.8 36.5 37.3 38.8 41.0 42.7 43.7 44.0', '66.8 66.5 66.0 64.3 62.2 61.0 61.3 59.7 58.2 55.7 53.7 54.7 55.0 58.2 58.5 57.0 56.0'];
/** Mittel der drei Tage in Streifenbreiten, das gleichmäßige Wandern durch die Wärme abgezogen (Gerade durch die erste und letzte Ablesung), um null gelegt. */
function auswertung(r) { const z = r.map(s => s.split(' ').map(Number)), m = z[0].map((_, i) => z.reduce((a, q) => a + q[i], 0) / z.length / 50), d = m.map((v, i) => v - m[0] - (m[16] - m[0]) * i / 16), g = d.slice(0, 16).reduce((a, b) => a + b, 0) / 16; return d.map(v => v - g); }
export const mittags = auswertung(MITTAGS), abends = auswertung(ABENDS);
/** Gemessene Verschiebung bei Stellung t, zwischen den 16 Marken geglättet. */
export function gemessen(t) { const x = ((t / TAU * 16) % 16 + 16) % 16, i = floor(x), k = x - i, u = k * k * (3 - 2 * k); return mittags[i] + (mittags[i + 1] - mittags[i]) * u; }
// Auswertung: Welcher Ätherwind passt zu den Messwerten?
export const BAHN = 30;                                               // Tempo der Erde auf ihrer Bahn in km/s, so stark sollte der Ätherwind wehen
export const STREUUNG = .04;                                          // so weit schwanken die Messwerte von selbst (zwei Standardabweichungen der 32 Werte, gerundet)
/** Erwartete Verschiebung bei einem Ätherwind von v km/s: Sie wächst mit dem Quadrat der Geschwindigkeit. */
export const beiWind = (t, v) => erwartet(t) * (v / BAHN) ** 2;
export const passt = (wert, t, v) => abs(wert - beiWind(t, v)) <= STREUUNG;
/** Alle 34 Punkte des Bildes: Stellung und Verschiebung, mittags und abends. */
export const PUNKTE = [mittags, abends].flatMap(r => r.map((y, i) => ({ t: i / 16 * TAU, y })));
