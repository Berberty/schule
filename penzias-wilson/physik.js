// Nur Rechnung: wie viel Rauschen (in Kelvin) die Hornantenne aus einer Richtung empfängt. Winkel in Grad, Azimut von Norden über Osten.
export const LUFT = 2.3, ANT = .9, REST = 3.5, TAUBEN = .5, NAHT = .3, HELIUM = 5.0, BODEN = 290;      // Zenitwerte aus Penzias und Wilson 1965; TAUBEN und NAHT: Aufteilung ist eine Annahme (zusammen 0,8 K)
export const ZENTRUM = 4, MOND = 50, G = Math.PI / 180;                    // Mitte der Milchstraße und Mond in der Keule bei 4 GHz, grob geschätzt
const { sin, cos, acos, min, max, exp, hypot } = Math;
export const luftmenge = h => { const s = sin(max(0, h) * G); return 1 / (s + .025 * exp(-11 * s)); };                    // Vielfaches der Luft über uns, 1 im Zenit, 40 am Horizont
export const luft = h => 270 * (1 - exp(-LUFT / 268.85 * luftmenge(h)));
export const richtung = (az, h) => [sin(az * G) * cos(h * G), sin(h * G), -cos(az * G) * cos(h * G)];                     // x Osten, y oben, z Süden
export const winkel = (a, b) => acos(min(1, max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) / G;
export const lage = d => ({ az: (Math.atan2(d[0], -d[2]) / G + 360) % 360, h: Math.asin(max(-1, min(1, d[1]))) / G });

// Sternenhimmel über dem Crawford Hill (40,39° N): äquatorial -> Ort, t = Sternzeit in Grad
export const BREITE = 40.39, STERNZEIT = 240;                                                                          // 21. Mai 1964, 1 Uhr nachts
export function drehung(t) {                                                                                            // Zeilen: Osten, oben, Süden
  const c = cos(t * G), s = sin(t * G), p = sin(BREITE * G), q = cos(BREITE * G); return [[-s, c, 0], [q * c, q * s, p], [p * c, p * s, -q]];
}
export const mal = (M, v) => M.map(z => z[0] * v[0] + z[1] * v[1] + z[2] * v[2]);
export const GAL = [[-.0548756, -.8734371, -.4838350], [.4941094, -.4448296, .7469822], [-.8676661, -.1980764, .4559838]];   // äquatorial -> galaktisch
const T = M => M[0].map((_, i) => M.map(z => z[i]));
export const zentrum = t => mal(drehung(t), T(GAL).map(z => z[0]));
export const galaktisch = (d, t) => { const g = mal(GAL, mal(T(drehung(t)), d)); return { l: Math.atan2(g[1], g[0]) / G, b: Math.asin(g[2]) / G }; };

const glatt = (a, b, x) => { const k = min(1, max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** z: { t: Sternzeit, mond: Richtung, tauben: 0..1 Schmutz, naht: 0..1 offen, wald: Azimut -> Höhe der Baumkronen in Grad } */
export function rauschen(az, h, z) {
  const d = richtung(az, h), wald = z.wald ? z.wald(az) : 0, boden = 1 - glatt(wald - 1, wald + 2, h), g = galaktisch(d, z.t), al = Math.abs(g.l);
  const milch = ZENTRUM * exp(-((g.l / 5) ** 2) - (g.b / 2.6) ** 2) + .3 * exp(-((g.b / 2) ** 2) - (al / 45) ** 2), mond = z.mond ? MOND * exp(-((winkel(d, z.mond) / .75) ** 2)) : 0;
  const o = { luft: luft(h) * (1 - boden), antenne: ANT, milch: milch * (1 - boden), mond: mond * (1 - boden), boden: (BODEN - ANT - TAUBEN - NAHT) * boden, schmutz: TAUBEN * z.tauben + NAHT * z.naht, rest: REST * (1 - boden) };
  o.rechnung = o.luft + o.antenne + o.boden; o.summe = o.rechnung + o.milch + o.mond + o.schmutz + o.rest; return o;
}
