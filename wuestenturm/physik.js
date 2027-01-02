// Nur Rechnung. H Turmhöhe in m, R Dachradius in m, w Anteil des Bodens unter dem Dach, auf dem Meerwasser steht (0 bis .8)
// Strom: Leistung = nutz · Sonne · Dachfläche · g·H/(c·T). „nutz“ ist an Manzanares angepasst (195 m, 122 m, rund 50 kW).
// Wasser: Die Luft verlässt das Dach 10 Grad wärmer als draußen und um so feuchter, je größer die Wasserfläche. Oben streicht sie durch hohle Blätter, um die der kühle Höhenwind weht, und kühlt bis auf 8 Grad über dessen Temperatur ab. Was sie dann nicht mehr als Dampf halten kann, wird zu Tropfen.
const g = 9.81, c = 1005, LV = 2.43e6, SONNE = 1000, TAG = 6 * 3.6e6, { PI, exp, max, min, pow } = Math;
export const AUSSEN = 30, FEUCHTE = .4, PLUS = 10, NAHE = 8, EIN = .5, MENSCH = 20, HAUS = 10;      // Annahmen: 30 °C, 40 % Feuchte am Boden, halbe Sonnenwärme kommt in die Luft, 6 kWh Sonne je m² und Tag
export const MANZ = { H: 195, R: 122, kW: 50, kWhTag: 44190 / 365 };
const ideal = (H, R) => SONNE * PI * R * R * g * H / (c * 293) / 1000, NUTZ = MANZ.kW / ideal(MANZ.H, MANZ.R);
const ps = t => 611.2 * exp(17.62 * t / (243.12 + t)), druck = z => 101325 * pow(1 - 2.2558e-5 * z, 5.2559), misch = (t, f, p) => .622 * f * ps(t) / (p - f * ps(t));      // Sättigungsdruck nach Magnus, Wasserdampf in kg je kg Luft
export const aussen = H => AUSSEN - .0065 * H;                                     // Normalatmosphäre: 6,5 Grad kühler je Kilometer
export function luft(H, w) { const w0 = misch(AUSSEN, FEUCHTE, druck(0)), f = w <= 0 ? 0 : .9 * (1 - exp(-4.5 * w)), t = AUSSEN + PLUS, auf = w <= 0 ? w0 : max(w0, misch(t, f, druck(0))), oben = aussen(H) + NAHE, satt = misch(oben, 1, druck(H)), heiz = c * PLUS + LV * (auf - w0), tropf = w <= 0 ? 0 : max(0, auf - satt); return { t, f, auf, oben, tropf, anteil: auf > w0 ? min(1, tropf / (auf - w0)) : 0, je: EIN / heiz, warm: c * PLUS / heiz * (1 + .61 * (auf - w0) * 313 / PLUS) }; }      // „warm“: Nur dieser Teil der Wärme treibt den Turm. Feuchte Luft ist leichter, das hilft ein wenig.
export const kW = (H, R, w = 0) => NUTZ * ideal(H, R) * luft(H, w).warm;
export const kWhTag = (H, R, w = 0) => kW(H, R, w) * MANZ.kWhTag / MANZ.kW;
export const liter = (H, R, w) => { const l = luft(H, w); return PI * R * R * TAG * l.je * l.tropf; };
export function abHoehe(w) { for (let H = 100; H <= 2400; H += 20) if (luft(H, w).tropf > 2e-4) return H; return Infinity; }
export const rund = x => { if (x < 1) return 0; const s = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1); return Math.round(x / s) * s; };
export const zahl = x => { x = rund(x); return x >= 1e6 ? (x / 1e6).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + '\u00a0Mio.' : x >= 1e4 ? Math.round(x).toLocaleString('de-DE').replace(/\./g, '\u00a0') : String(Math.round(x)); };
export const leistung = k => k >= 1000 ? (rund(k) / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + '\u00a0MW' : zahl(k) + '\u00a0kW';
