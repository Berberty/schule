// Nur Rechnung, ohne Grafik. Entfernungen in Mio. Lichtjahren (Entfernung heute), Zeiten in Mrd. Jahren, Tempo in km/s.
import { WOLKE, VERLAUF, PASST, M92, LEBEN } from './daten.js';
const { sqrt, log, exp, asinh, sinh, max, min, abs } = Math;
export { WOLKE, VERLAUF, PASST };
export const C = 299792.458, HUBBLEZEIT = 977.7922 / PASST.h0;       // Mrd. Jahre: 1/H0
/** Zeit, die eine Galaxie mit gleichbleibendem Tempo gebraucht hätte: Entfernung durch Tempo. s = Rotverschiebung = Tempo / Lichttempo. */
export const zeit = (d, s) => d / s / 1000;
const such = n => { const w = WOLKE.find(w => w[0] === n); return { name: n, d: w[1], z: w[2] }; };
/** Die zwei Galaxien zum Selbstmessen: SN 2006ac in NGC 4619 (Jagdhunde), SN 2005hc in MCG+00-06-003 (Walfisch). */
export const GAL = [such('2006AC'), such('2005HC')];
/** Licht der Vergleichslampe gegen das Licht der Supernova: doppelte Entfernung, ein Viertel Licht. */
export const licht = (dWahr, d) => (dWahr / d) ** 2;
/** Dunkle Linien im Licht einer Galaxie (Laborwellenlängen in nm) mit Tiefe und Breite. */
export const LINIEN = [[393.4, .85, 1.5, 'Kalzium'], [396.8, .85, 1.5, ''], [430.4, .5, 1.7, ''], [486.1, .5, 1.1, 'Wasserstoff'], [517.5, .6, 2, 'Magnesium'], [589.2, .6, 1.6, 'Natrium']];

// ---------- Rückwärts mit gleichbleibendem Tempo ----------
const T_ = WOLKE.map(w => zeit(w[1], w[2])), SUM = WOLKE.reduce((s, w) => s + w[1], 0);
export const ZEITEN = T_;
/** Mittlere Entfernung aller Galaxien vor t Mrd. Jahren, gegen heute. */
export const beisammen = t => WOLKE.reduce((s, w, i) => s + w[1] * abs(1 - t / T_[i]), 0) / SUM;
export const besteZeit = (() => { let b = 0, m = 9; for (let t = 8; t < 18; t += .01) { const v = beisammen(t); if (v < m) { m = v; b = t; } } return b; })();

// ---------- Verlauf der Ausdehnung: flacher Raum, Anteil der Materie m, Rest wirkt wie konstante Dunkle Energie ----------
/** Vor wie vielen Mrd. Jahren waren alle Abstände a-mal so groß wie heute (beste Kurve)? */
export const her = a => { const m = PASST.materie; return HUBBLEZEIT * 2 / (3 * sqrt(1 - m)) * (asinh(sqrt((1 - m) / m)) - asinh(sqrt((1 - m) / m) * a ** 1.5)); };
export const alter = (m, th = HUBBLEZEIT) => m > .9999 ? th * 2 / 3 : th * 2 / (3 * sqrt(1 - m)) * asinh(sqrt((1 - m) / m));
/** Größe (Abstände gegen heute) t Mrd. Jahre nach dem Anfang. */
export const groesse = (t, m, th = HUBBLEZEIT) => t <= 0 ? 0 : m > .9999 ? (1.5 * t / th) ** (2 / 3) : (m / (1 - m)) ** (1 / 3) * sinh(1.5 * sqrt(1 - m) * t / th) ** (2 / 3);
/** Vor wie vielen Mrd. Jahren war die Größe a? */
export const vorZeit = (a, m, th = HUBBLEZEIT) => { const f = x => m > .9999 ? th * 2 / 3 * x ** 1.5 : th * 2 / (3 * sqrt(1 - m)) * asinh(sqrt((1 - m) / m) * x ** 1.5); return f(1) - f(a); };
/** Seit wann wird die Ausdehnung schneller? */
export const wende = m => vorZeit((m / (2 * (1 - m))) ** (1 / 3), m);
/** Was bremst und was treibt, als die Abstände a-mal so groß waren wie heute: Materie verdünnt sich mit a hoch 3, die Dunkle Energie (als gleichbleibend gerechnet) nicht. Gleich groß genau bei wende(). */
export const bremse = (a, m = PASST.materie) => m / 2 / a ** 3, antrieb = (m = PASST.materie) => 1 - m;
/** Mittlere Abweichung der Messpunkte von der Kurve, in Messunsicherheiten. */
export const abweichung = m => sqrt(VERLAUF.reduce((s, [a, t, e]) => s + ((vorZeit(a, m) - t) / max(e, .03)) ** 2, 0) / VERLAUF.length);

// ---------- Sternhaufen ----------
const lies = b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Uint16Array(u.buffer); };
export function sterne() { const u = lies(M92.b64), n = M92.n, o = { n, sauber: M92.sauber, x: new Float32Array(n), y: new Float32Array(n), m: new Float32Array(n), f: new Float32Array(n) }; for (let i = 0; i < n; i++) { o.x[i] = u[4 * i] / 65535 * 2 - 1; o.y[i] = u[4 * i + 1] / 65535 * 2 - 1; o.m[i] = 14 + u[4 * i + 2] / 65535 * 9; o.f[i] = -.4 + u[4 * i + 3] / 65535 * 2; } return o; }
// ---------- Sterne brennen aus ----------
/** Drei Nachbarn, an Doppelsternen gewogen: Name, Masse (Vorrat) und Leuchtkraft (Verbrauch) gegen die Sonne, Halbmesser, Farbe. */
export const DREI = [['Sirius', 2.06, 24.7, 1.71, [190, 212, 255]], ['Sonne', 1, 1, 1, [255, 236, 190]], ['Alpha Centauri B', .909, .498, .86, [255, 205, 140]]];
/** Rest des Vorrats nach t Mrd. Jahren: Die Sonne reicht rund 10 Mrd. Jahre, die anderen nach Vorrat durch Verbrauch. */
export const rest = (i, t) => max(0, 1 - t * DREI[i][2] / DREI[i][1] / 10), leer = i => 10 * DREI[i][1] / DREI[i][2];
const LB = lies(LEBEN.b64), LP = LEBEN.punkte; let lt = NaN, lw = null; export const RIESE = 26;
/** Haufen im Alter t (Mrd. Jahre): je Station im Sternenleben Masse, Helligkeit, Farbe. */
export function haufen(t) { if (t === lt) return lw; lt = t; const q = min(LEBEN.zahl - 1.0001, max(0, (Math.log10(t) + 9 - LEBEN.von) / LEBEN.schritt)), i = q | 0, k = q - i; return lw = [0, 1, 2].map(n => Float32Array.from({ length: LP }, (_, j) => (LB[3 * (i * LP + j) + n] * (1 - k) + LB[3 * ((i + 1) * LP + j) + n] * k) / [20000, 1000, 10000][n] - (n === 2 ? 1 : 0))); }
/** Ein Stern der Masse m im Haufen: [Helligkeit, Farbe, Station] oder null, wenn er schon ausgebrannt ist. */
export function stern([M, V, F], m) { if (m > M[LP - 1]) return null; let a = 0, b = LP - 1; while (b - a > 1) { const c = (a + b) >> 1; M[c] <= m ? a = c : b = c; } const k = M[b] > M[a] ? max(0, (m - M[a]) / (M[b] - M[a])) : 0; return [V[a] + (V[b] - V[a]) * k, F[a] + (F[b] - F[a]) * k, a + k]; }
/** Sterne des gerechneten Haufens [Masse, Streuung hell, Streuung Farbe]: viele leichte, wenige schwere, Streuung wie im Bild. */
export const HAUFEN = (() => { const n = 1500, a = .59 ** -3, b = 2.15 ** -3, z = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(11), g = () => (z() + z() + z() + z() - 2) * 1.7, o = []; for (let i = 0; i < n; i++) o.push([(a - (i + z()) / n * (a - b)) ** (-1 / 3), g(), g()]); return o; })();

// ---------- Schreibweise ----------
const E_ = '\u00a0', S_ = '\u202f';
export const zahl = (x, n = 0) => { const [g, d] = x.toFixed(n).replace('-', '−').split('.'), t = g.replace('−', '').length > 4 ? g.replace(/\B(?=(\d{3})+$)/g, S_) : g; return d ? t + ',' + d : t; };
export const mio = d => zahl(d < 100 ? d : Math.round(d)) + E_ + 'Mio.', mrd = t => zahl(t, 1) + E_ + 'Mrd.', kms = s => zahl(Math.round(s * C / 100) * 100) + E_ + 'km/s';
