// Erdbebenwellen in einer kugelförmigen Erde: Strahlen Schicht für Schicht nach dem Brechungsgesetz. Längen in km, Winkel in Grad, Zeiten in Sekunden
import { PREM } from './prem.js';
export const R = 6371, KERN = 3480, INNEN = 1221.5; const G = Math.PI / 180, { acos, sqrt, min, max } = Math;
function wert(tiefe, s, von, bis) { let a = null; for (const z of PREM) { if (z[0] < von - .01 || z[0] > bis + .01) continue; if (z[0] >= tiefe && a) return a[0] === z[0] ? a[s] : a[s] + (z[s] - a[s]) * (tiefe - a[0]) / (z[0] - a[0]); a = z; } return a[s]; }
const zeile = (() => { const i = PREM.map((z, n) => n).filter(n => n && PREM[n][0] === PREM[n - 1][0]); return i.map(n => PREM[n][0]); })(), CMB = zeile.at(-2), ICB = zeile.at(-1);
// drei Stoffe, jeder lässt sich über seine heutige Grenze hinaus fortsetzen: so kann man die Kerngröße im Modell verstellen
const MV = PREM.slice(0, PREM.findIndex((z, n) => n && PREM[n - 1][0] === CMB && z[0] === CMB)), IV = PREM.slice(PREM.findLastIndex((z, n) => n && PREM[n - 1][0] === ICB && z[0] === ICB)), AV = PREM.slice(MV.length, PREM.length - IV.length);
const lies = (T, d, s) => { if (d <= T[0][0]) return T[0][s]; for (let n = 1; n < T.length; n++) if (T[n][0] >= d && T[n][0] > T[n - 1][0]) return T[n - 1][s] + (T[n][s] - T[n - 1][s]) * (d - T[n - 1][0]) / (T[n][0] - T[n - 1][0]); return T.at(-1)[s]; };
// Schalen [außen, innen, Geschwindigkeit, Stoff] für Wellenart s (1 = P, 2 = S), Kernhalbmesser rk, innerer Kern ri
export function schalen(s = 1, rk = KERN, ri = INNEN, dick = 20) { const o = [], g = [R]; for (const z of zeile) if (R - z > rk) g.push(R - z); if (rk > 0) g.push(rk); if (ri > 0) g.push(ri); g.push(0); for (let n = 1; n < g.length; n++) { const k = max(1, Math.ceil((g[n - 1] - g[n]) / dick)), stoff = g[n - 1] > rk ? 0 : g[n - 1] > ri ? 1 : 2; for (let i = 0; i < k; i++) { const a = g[n - 1] + (g[n] - g[n - 1]) * i / k, b = g[n - 1] + (g[n] - g[n - 1]) * (i + 1) / k; o.push([a, b, lies([MV, AV, IV][stoff], R - (a + b) / 2, s), stoff]); } } return o; }
// Strahl mit Strahlparameter p (Sekunden je Bogenmaß). spiegel: prallt außen am inneren Kern ab. Ergebnis: Winkelabstand d, Laufzeit t, tiefster Stoff, Weg als [Winkel, Halbmesser, Zeit]
export function strahl(S, p, spiegel = false) {
  let d = 0, t = 0, stoff = 0; const w = [[0, R, 0]]; let ende = false; for (const [a, b, v, s] of S) { if (s === 2 && spiegel) { ende = true; break; } if (v <= 0) return null; const u = p * v; if (u >= a) { ende = true; break; } stoff = s; if (u > b) { d += acos(u / a); t += sqrt(a * a - u * u) / v; w.push([d, u, t]); ende = true; break; } d += acos(min(1, u / a)) - (b > 0 ? acos(min(1, u / b)) : Math.PI / 2 * (u > 0 ? 1 : 0)); t += (sqrt(a * a - u * u) - sqrt(max(0, b * b - u * u))) / v; w.push([d, b, t]); }
  const n = w.length, D = 2 * d, T = 2 * t; for (let i = n - 2; i >= 0; i--) w.push([D - w[i][0], w[i][1], T - w[i][2]]); return { d: D / G, t: T, stoff, w, p };
}
export const pMax = S => S[0][0] / S[0][2];
// Alle Strahlen eines Modells, gleichmäßig über den Startwinkel
export function faecher(S, n = 400, spiegel = false) { const o = [], m = pMax(S); for (let i = 1; i < n; i++) { const q = strahl(S, m * Math.sin(i / n * Math.PI / 2), spiegel); if (q) o.push(q); } return o; }
// Ankunftszeit am Abstand d: früheste Welle mit gewünschtem tiefstem Stoff, sonst null
export function ankunft(F, d, stoff) { let t = null; for (let i = 1; i < F.length; i++) { const a = F[i - 1], b = F[i]; if (a.stoff !== stoff || b.stoff !== stoff || (a.d - d) * (b.d - d) > 0 || abs(a.d - b.d) > 12) continue; const k = a.d === b.d ? 0 : (d - a.d) / (b.d - a.d), z = a.t + (b.t - a.t) * k; if (t === null || z < t) t = z; } return t; } const abs = Math.abs;
// Strahl, der am inneren Kern abprallt oder ihn durchquert und genau bei d ankommt
export function zumInneren(d, ri, rk = KERN) { if (ri < 60) return null; const S = schalen(1, rk, ri), v = S.filter(s => s[3] === 1).at(-1)[2], pm = ri / v; let a = 0, b = pm * .99999; const f = p => strahl(S, p, true).d - d; if (f(b) < 0) return null; for (let i = 0; i < 44; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; } return strahl(S, a, true); }
