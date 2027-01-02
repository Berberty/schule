// Nur Rechnung. H Turmhöhe in m, R Dachradius in m, w Anteil des Bodens, der Wasserrinne ist (0 bis .8)
// Auftrieb: Leistung = nutz · Sonne · Dachfläche · g·H/(c·T). „nutz“ (Erwärmung mal Turbine) ist an Manzanares angepasst: 195 m, 122 m, rund 50 kW.
const g = 9.81, c = 1005, T = 293, SONNE = 1000;
export const MANZ = { H: 195, R: 122, kW: 50, kWhTag: 44190 / 365 };            // gemessener Jahresertrag rund 44,19 MWh
const ideal = (H, R) => SONNE * Math.PI * R * R * g * H / (c * T) / 1000, NUTZ = MANZ.kW / ideal(MANZ.H, MANZ.R);
export const LITER = 2.5, MENSCH = 20, HAUS = 10;                                 // Liter je m² Rinne und Tag; Liter je Mensch und Tag; kWh je Haushalt und Tag
// Annahme: Wo eine Rinne liegt, geht die Sonnenwärme ins Verdunsten und fehlt dem Turm
export const kW = (H, R, w = 0) => NUTZ * ideal(H, R) * (1 - w);
export const kWhTag = (H, R, w = 0) => kW(H, R, w) * MANZ.kWhTag / MANZ.kW;
export const liter = (R, w) => Math.PI * R * R * w * LITER;
export const rund = x => { if (x < 1) return 0; const s = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1); return Math.round(x / s) * s; };
export const zahl = x => { x = rund(x); return x >= 1e6 ? (x / 1e6).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + '\u00a0Mio.' : x >= 1e4 ? Math.round(x).toLocaleString('de-DE').replace(/\./g, '\u00a0') : String(Math.round(x)); };
export const leistung = k => k >= 1000 ? (rund(k) / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + '\u00a0MW' : zahl(k) + '\u00a0kW';
