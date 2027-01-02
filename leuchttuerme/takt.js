// Pulsierende Sterne (Cepheiden): Lichtkurve, Regel von Leavitt mit heutigen Werten, Entfernung. Größenklassen im sichtbaren Licht
const { log10, pow, floor, cos, PI } = Math;
export const SONNE = 4.83, GENAU = 2.5;                                           // absolute Helligkeit der Sonne; Entfernung Andromedas in Millionen Lichtjahren
export const absolut = P => -2.43 * (log10(P) - 1) - 4.05, sonnen = P => pow(10, .4 * (SONNE - absolut(P)));      // Periode in Tagen → wahre Helligkeit
export const modul = ly => 5 * log10(ly / 3.2616) - 5;                            // Entfernung in Lichtjahren → Unterschied scheinbar minus wahr
// Verlauf eines Takts: schnell heller, langsam dunkler, 1 = am hellsten, −1 = am dunkelsten, Mittel rund 0
export function welle(f) { f -= floor(f); return f < .28 ? -cos(PI * f / .28) : cos(PI * pow((f - .28) / .72, .8)); }
export const WOLKE = 200000, STERNE = [[3, .1], [6, .55], [12, .3], [24, .75], [46, .05]].map(([P, f]) => ({ P, f, m: absolut(P) + modul(WOLKE) })), HUB = .5;
export const klasse = (s, t) => s.m - HUB * welle(t / s.P + s.f);
export const V1 = { P: 31.4, M: absolut(31.4) };                                  // Hubbles Stern in Andromeda, 1923
