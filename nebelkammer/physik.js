// Physik der Nebelkammer. Längen in cm, Energien in MeV, Impulse in MeV/c, Feld in Tesla, Flugzeit in Nanosekunden. Keine Darstellung, prüfbar mit node test/physik.mjs.
export const ME = .511, MA = 3727.4, MP = 938.3, C = 29.979;                     // Ruheenergien in MeV, Lichtgeschwindigkeit in cm je ns
export const RHO0 = 1.225e-3, X0 = 36.62, W = 34e-6;                              // Luft bei 15 °C in g/cm³, Strahlungslänge in g/cm², Energie je Ionenpaar in MeV
export const DEHNUNG = 1.33;                                                      // Volumen nach dem Ausdehnen durch Volumen vorher
export const LUFT = { kalt: 1.204e-3 * 293.15 / 243.15, gedehnt: 1.204e-3 / DEHNUNG };      // Dichte der Luft in g/cm³: rund −30 °C dicht über der eiskalten Platte (Annahme) und nach dem Ausdehnen in Andersons Kammer
export let RHO = LUFT.kalt; export const fuelle = rho => { RHO = rho; };                    // womit die Kammer gerade gefüllt ist
const { sqrt, exp, log, min, max, abs, PI, cos, sin, hypot } = Math;

// ---------- Zufall mit Startwert, damit sich ein Ereignis wiederholen lässt ----------
export function wuerfel(s) { let a = s >>> 0; const z = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  z.n = () => sqrt(-2 * log(1 - z())) * cos(2 * PI * z()); z.exp = m => -m * log(1 - z()); z.poisson = m => { let k = 0, p = exp(-m), q = z(); let c = p; while (q > c && k < 400) { k++; p *= m / k; c += p; } return k; }; return z; }

// ---------- Bewegung ----------
export const impuls = (T, m) => sqrt(T * (T + 2 * m)), tempo = (T, m) => impuls(T, m) / (T + m), energie = (p, m) => sqrt(p * p + m * m) - m;
export const radius = (p, B, q = 1) => p / (2.998 * abs(B) * q);                   // Kreisradius in cm

// Bremsvermögen für Elektronen in Luft (Stöße), MeV cm²/g, doppelt logarithmisch zwischen den Stützwerten der NIST-Tabelle ESTAR
const EST = [[.001, 105], [.002, 68], [.005, 33.5], [.01, 19.76], [.02, 11.57], [.05, 5.819], [.1, 3.633], [.2, 2.470], [.5, 1.802], [1, 1.661], [2, 1.684], [5, 1.79], [10, 1.98], [100, 2.35], [1000, 2.6]].map(a => a.map(log));
export function bremsE(T) { const x = log(max(.001, T)); let i = 1; while (i < EST.length - 1 && EST[i][0] < x) i++; const [a, b] = [EST[i - 1], EST[i]]; return exp(a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])); }

// Reichweite eines Alphateilchens in Luft bei 15 °C und Normaldruck in cm (Geigers Faustformel), umgerechnet auf die Dichte in der Kammer
export const reichweiteA = (T, rho = RHO) => .315 * T ** 1.5 * RHO0 / rho;
export const energieA = (r, rho = RHO) => (r * rho / RHO0 / .315) ** (2 / 3);          // Energie, die für die Reststrecke r noch da ist
// Ionenpaare je cm bei der Reststrecke r (Braggsche Kurve, vor dem Ende am dichtesten), so skaliert, dass die Summe Energie durch 34 eV ergibt
const bragg = x => (1 - exp(-x / .10)) * (x + .22) ** -.42;
export function ionenA(r, T, rho = RHO) { const f = RHO0 / rho, R = reichweiteA(T, rho); let s = 0; const n = 200; for (let i = 0; i < n; i++) s += bragg((i + .5) / n * R / f) * R / n; return T / W / s * bragg(r / f); }

// ---------- Spuren ----------
// Ergebnis: { art, punkte: [{ x, y, z, s (Weg in cm), t (ns), n (Ionenpaare je cm) }], T, p, q, laenge, ende: 'glas' | 'steht' }
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = hypot(...a) || 1; return a.map(x => x / l); };
export function quer(d) { const h = abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0], a = norm(kreuz(d, h)); return [a, kreuz(d, a)]; }
export function streue(d, winkel, phi) { const [a, b] = quer(d), s = sin(winkel), c = cos(winkel); return norm([0, 1, 2].map(i => d[i] * c + (a[i] * cos(phi) + b[i] * sin(phi)) * s)); }
/** Fliegt in Schritten: o Ort, d Richtung, T Energie, m Ruheenergie, q Ladung (±1, 2), B Feldvektor in Tesla, drin(p) innerhalb der Kammer, blei(p) im Blei */
export function flieg(z, { art, o, d, T, m, q, B = [0, 0, 0], drin, blei, max: lang = 60, ds = .05, streuung = 1, verlustBlei }) {
  let p = [...o], v = norm(d), s = 0, t = 0; const T0 = T, P = []; let ende = 'steht', kinder = [], bleiWeg = 0;
  while (s < lang) {
    if (!drin(p)) { ende = 'glas'; break; } const im = blei?.(p), pc = impuls(T, m), b = tempo(T, m), n = im ? 0 : (m === ME ? bremsE(T) : 1.9 * q * q / max(b * b, .01)) * RHO / W;
    P.push({ x: p[0], y: p[1], z: p[2], s, t, n, blei: !!im, T }); if (T < .0015) break;
    const h = min(ds, m === ME && !im ? max(.004, .12 * T / (bremsE(T) * RHO)) : ds), r = B.some(x => x) ? kreuz(v, B).map(x => x * 2.998 * q / pc) : [0, 0, 0];
    v = norm([0, 1, 2].map(i => v[i] + r[i] * h));
    if (!im) { const th = 9.8 * abs(q) / (b * pc) * sqrt(h * RHO / X0) * streuung; if (th > 1e-5) v = streue(v, min(1.2, abs(z.n()) * th * 1.3), z() * 2 * PI); T -= (m === ME ? bremsE(T) : 1.9) * RHO * h; } else { T -= (verlustBlei ?? 0) * h; bleiWeg += h; }
    p = p.map((x, i) => x + v[i] * h); s += h; t += h / (b * C); if (T <= 0) { P.push({ x: p[0], y: p[1], z: p[2], s, t, n: 0, T: 0 }); break; }
    // herausgeschlagene Elektronen (Deltaelektronen) über 4 keV: 0,1535·Z/A-Glied je cm und 1/T
    if (!im && m !== ME && kinder.length < 6) { const mitte = .0768 * q * q / (b * b) * RHO * (1 / .004) * h; if (z() < mitte) { const Td = min(.25, .004 / (1 - z() + 1e-6)); kinder.push(flieg(z, { art: 'delta', o: p, d: streue(v, PI / 2 - .25 - z() * .5, z() * 2 * PI), T: Td, m: ME, q: -1, B, drin, blei })); } }
  }
  if (P.length > 1) return { art, punkte: P, T: T0, p: impuls(T0, m), q, laenge: s, ende, kinder }; return { art, punkte: P, T: T0, p: impuls(T0, m), q, laenge: 0, ende, kinder: [] };
}
export function alpha(z, { o, d, T, B = [0, 0, 0], drin, aus = 0 }) {
  const R = reichweiteA(T) * (1 + .009 * z.n()) - aus, P = [], ds = .06; let p = [...o], v = norm(d), s = 0, t = 0, ende = 'steht', knick = z() < .06 ? z() * .7 : -1; const kinder = [];
  while (s < R) { if (!drin(p)) { ende = 'glas'; break; } const r = R - s, E = max(.05, energieA(r)), pc = impuls(E, MA), b = tempo(E, MA); P.push({ x: p[0], y: p[1], z: p[2], s, t, n: ionenA(r, T), T: E });
    const k = kreuz(v, B).map(x => x * 2.998 * 2 / pc), h = min(ds, r); v = norm(v.map((x, i) => x + k[i] * h)); v = streue(v, min(.5, abs(z.n()) * 9.8 * 2 / (b * pc) * sqrt(h * RHO / X0) * 1.3), z() * 2 * PI);
    if (knick > 0 && r < knick) { v = streue(v, .35 + z() * .8, z() * 2 * PI); knick = -1; }
    p = p.map((x, i) => x + v[i] * h); s += h; t += h / (b * C); }
  if (ende === 'steht') P.push({ x: p[0], y: p[1], z: p[2], s, t, n: 0, T: 0 }); return { art: 'alpha', punkte: P, T, p: impuls(T, MA), q: 2, laenge: s, ende, kinder };
}
// Energie eines Betateilchens aus Strontium-90 und dem Folgekern Yttrium-90 (Form eines erlaubten Spektrums mit einfacher Coulomb-Näherung)
export function betaEnergie(z) { const Q = z() < .5 ? .546 : 2.28, Z = Q < 1 ? 39 : 40, f = T => { const p = impuls(T, ME), E = T + ME, eta = Z / 137 * E / p, F = 2 * PI * eta / (1 - exp(-2 * PI * eta)); return p * E * (Q - T) ** 2 * F; }; let m = 0; for (let i = 1; i < 40; i++) m = max(m, f(Q * i / 40)); for (;;) { const T = z() * Q; if (T > .02 && z() * m * 1.05 < f(T)) return T; } }

// ---------- Tröpfchen ----------
/** Verteilt Tröpfchen auf eine Spur: ruf(x, y, z, t, breite) je Tröpfchen. faktor = Tröpfchen je Ionenpaar. Bei dünnen Spuren sitzen sie in kleinen Haufen, wie die Ionen. */
export function tropfen(z, spur, faktor, ruf) {
  const P = spur.punkte; let n = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = b.s - a.s; if (a.blei || b.blei) continue; let k = z.poisson((a.n + b.n) / 2 * l * faktor / (spur.art === 'alpha' ? 1 : 2.2));
    while (k-- > 0) { const f = z(); let h = 1; if (spur.art !== 'alpha') { const u = z(); h = u < .62 ? 1 : u < .80 ? 2 : u < .88 ? 3 : u < .97 ? 3 + (z() * 5 | 0) : 9 + (z() * 14 | 0); } while (h-- > 0) { n++; ruf(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, a.z + (b.z - a.z) * f, a.t + (b.t - a.t) * f, 1); } } } return n; }
