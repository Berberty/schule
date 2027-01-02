// Form der Fähre in Metern. x nach vorn, y nach oben (0 = Kiel), z nach rechts. Ohne Grafik, damit Rechnung und Bild dieselbe Form benutzen.
const { min, max, abs, sqrt, pow } = Math;
export const L = 66, HECK = -33, BUG = 33, B = 7.6, DECK = 5.6, OBEN = 10.6, KL = (x, a, b) => max(a, min(b, x));
export const SCHOTT = [-24, -14.5, -5, 4.5, 14, 23];                            // Querwände unter dem Autodeck
const weich = t => { t = KL(t, 0, 1); return t * t * (3 - 2 * t); };
export const kiel = x => x < -17 ? 2.6 * pow((-17 - x) / 16, 1.7) : x > 27 ? 1.6 * pow((x - 27) / 6, 2.2) : 0;      // Heck steigt an, damit Platz für die Propeller ist
// größte halbe Breite in Höhe y
function breit(x, y) {
  const h = KL(y / OBEN, 0, 1); let b = B;
  if (x > 8) { const ab = 8 + 9 * h, t = KL((x - ab) / (BUG + .15 - ab), 0, 1); b = B * pow(1 - pow(t, 1.75 + 1.1 * h), .92 - .2 * h); }
  if (x < -20) b = B * (1 - .06 * pow((-20 - x) / 13, 2));
  return b;
}
export function halb(x, y) {                                                    // halbe Breite des Rumpfs an der Stelle x in der Höhe y
  const k = kiel(x), rund = x > 8 ? 1.9 + 5.2 * weich((x - 8) / 24) : x < -15 ? 1.9 + .5 * weich((-15 - x) / 18) : 1.9, t = KL((y - k) / rund, 0, 1), flach = x > 8 ? max(0, 1 - pow((x - 8) / 21, 1.1)) * .74 : .74, b = breit(x, y);
  return b * (flach + (1 - flach) * sqrt(max(0, 1 - (1 - t) * (1 - t))));
}
export const STATION = (() => { const s = [HECK]; for (let x = -31.5; x < 15; x += 1.9) s.push(x); for (let x = 15.5; x < 32; x += 1.25) s.push(x); s.push(32.2, BUG - .05); for (const q of SCHOTT) s.push(q); return s.sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > .35 || SCHOTT.includes(x)).filter((x, i, a) => SCHOTT.includes(x) || !SCHOTT.some(q => abs(q - x) < .35)); })();
// Querschnitt als Vieleck [z, y], rechts hinauf, links hinunter
export function schnitt(x, u = kiel(x), o = OBEN) {
  const p = [], k = kiel(x), n = 11; u = max(u, k); if (o <= u) return []; for (let i = 0; i <= n; i++) { const y = u + (o - u) * pow(i / n, u === k ? 1.7 : 1); p.push([halb(x, y), y]); } return [...p, ...p.slice().reverse().map(([z, y]) => [-z, y])];
}
// Vieleck abschneiden: behält, was a·z + b·y <= c erfüllt
export function kappe(p, a, b, c) {
  const r = []; for (let i = 0, n = p.length; i < n; i++) { const P = p[i], Q = p[(i + 1) % n], d = a * P[0] + b * P[1] - c, e = a * Q[0] + b * Q[1] - c; if (d <= 0) r.push(P); if ((d < 0 && e > 0) || (d > 0 && e < 0)) { const t = d / (d - e); r.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); } } return r;
}
