// Nur Rechnung, ohne Bild: ein Beispieljahr und was aus einer Saat wird. Maße in cm und Tagen (1 = 1. Januar). Vereinfachtes Modell, Grenzen siehe README.
const { min, max, exp } = Math, K = (x, a = 0, b = 1) => max(a, min(b, x)), weich = (a, b, x) => { const t = K((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const MONAT = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], LANG = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const tag = (m, t) => LANG.slice(0, m - 1).reduce((a, b) => a + b, 0) + t;
export function datum(d) { let m = 0; d = Math.round(d); while (d > LANG[m]) d -= LANG[m++]; return `${d}.\u00a0${MONAT[m]}`; }

// Beispieljahr im deutschen Flachland: übliche Nachtkälte und Bodenwärme zur Monatsmitte, dazu eine späte Frostnacht
const NACHT = [-2, -2, 1, 4, 8, 11, 13, 13, 10, 6, 2, -1], BODEN = [1, 2, 5, 9, 14, 18, 20, 20, 16, 11, 6, 3];
const mitte = (L, d) => { const x = d / 30.42 - .5, i = Math.floor(x), f = x - i; return L[(i + 12) % 12] * (1 - f) + L[(i + 13) % 12] * f; };
export const FROST = tag(5, 6);                                                  // Nacht zum 6. Mai: −2 °C
export const nacht = d => Math.round(mitte(NACHT, d)), boden = d => Math.round(mitte(BODEN, d)), erdwarm = d => mitte(BODEN, d);

// Tomate, gepflanzt am Tag p. Liefert den Zustand am Tag d
export function tomate(p, d) {
  const tot = p < FROST && d >= FROST, t = max(0, (tot ? FROST : d) - p), w = .24 + .76 * weich(0, 70, t) * (1 - .25 * weich(tag(6, 10), tag(7, 1), p));
  return { w, frost: tot ? weich(FROST, FROST + 1, d) : 0, bluet: tot ? 0 : weich(28, 42, t) * (1 - weich(56, 70, t)), frucht: tot ? 0 : weich(44, 68, t), reif: tot ? 0 : weich(62, 84, t) };
}
export const ersteReife = p => p + 78;

// Möhre: Wie viele Keimlinge kommen aus der Tiefe (cm) ans Licht, und wie dick wird die Rübe bei so viel Platz (cm)?
export const auflauf = t => t < .5 ? 0 : t < 1 ? .5 : t <= 3 ? 1 : K(1 - (t - 3) / 2.5);
export const dicke = a => 1.18 * a ** 2.1 / (a ** 2.1 + 2.3 ** 2.1);             // 1 = kräftige Möhre
export const platzurteil = a => a < 2.8 ? 'eng' : a <= 5.5 ? 'gut' : 'weit';

// Zucchini: n Pflanzen auf 2 Quadratmetern. Jede braucht rund 1 Quadratmeter
export const zucchini = n => ({ gross: n <= 2 ? 1 : K((2 / n) ** .1, .8, 1), frucht: n <= 2 ? 1 : K((2 / n) ** 1.1) });

// Fruchtfolge: Kreuzblütler bekommen die Kohlhernie, alle anderen nicht
export const krank = art => ['kohl', 'radies'].includes(art);
export { weich, K };
