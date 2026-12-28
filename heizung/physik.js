// Nur Rechnung, ohne Grafik. Temperaturen in Grad Celsius, Leistungen in Watt, Rauminhalte in Litern, Drücke in bar Überdruck.
const { exp, max, min, round } = Math, klemme = (x, a = 0, b = 1) => max(a, min(b, x));
export const zahl = (x, n = 0) => (round(x * 10 ** n) / 10 ** n + 0).toFixed(n).replace('.', ',').replace('-', '−');
export const VOR = 55, RUECK = 40, KALT = 16;                                      // Heizwasser hin und zurück, ausgekühltes Haus

// Wärme in 1 Liter je Grad (kJ): Wasser 4,18. Luft bei 20 Grad: 1,204 g · 1,005 J/(g K)
export const LUFTLITER = 4180 / (1.204 * 1.005);                                   // so viele Liter Luft tragen gleich viel wie 1 Liter Wasser

// Thermostat: Stufe 1 bis 5 in Schritten von 4 Grad (3 = 20 Grad). Ganz offen bis ein halbes Grad darunter, 1 Grad darüber zu (Annahme)
export const soll = s => 8 + 4 * s, offen = (t, s) => klemme((soll(s) + 1 - t) / 1.5);

// Ein Zimmer beim Aufheizen: Heizkörper 1500 W bei 47,5 Grad im Mittel und 20 Grad im Zimmer, Exponent 1,3
export const ZIMMER = { P: 1500, H: 35, C: 1.5e6, aussen: 0 };
export const heizkoerper = (P, mittel, t) => P * max(0, (mittel - t) / 27.5) ** 1.3;
export function wettlauf(stunden, stufe, start = KALT) { let t = start; const R = ZIMMER; for (let s = 0; s < stunden * 3600; s += 60) t += 60 * (offen(t, stufe) * heizkoerper(R.P, 47.5, t) - R.H * (t - R.aussen)) / R.C; return t; }

// Dichte von Wasser (Kell 1975), kg/m³
export const dichte = t => (999.83952 + 16.945176 * t - 7.9870401e-3 * t ** 2 - 46.170461e-6 * t ** 3 + 105.56302e-9 * t ** 4 - 280.54253e-12 * t ** 5) / (1 + 16.87985e-3 * t);
export const ANLAGE = 150, GEFAESS = { V: 18, vor: 1, fuell: 1.2 };
export const mehr = t => ANLAGE * (dichte(10) / dichte(t) - 1);                    // zusätzliche Liter gegenüber 10 Grad
export function gefaess(t) { const G = GEFAESS, w0 = G.V * (1 - (G.vor + 1) / (G.fuell + 1)), w = w0 + mehr(t); return { wasser: w, p: (G.vor + 1) * G.V / (G.V - w) - 1 }; }

// Brennwert: 1 mol Methan mit 20 Prozent Luftüberschuss, trockene Verbrennungsluft. 802 kJ fühlbar, 88 kJ stecken im Wasserdampf
const LAM = 1.2, TROCKEN = 1 + 2 * 3.76 * LAM + 2 * (LAM - 1), DAMPF = 2, HI = 802, LAT = 88;
const satt = t => 6.1094 * exp(17.625 * t / (t + 243.04)) / 1013;
export const taupunkt = () => { let t = 20; while (satt(t) < DAMPF / (DAMPF + TROCKEN)) t += .1; return t; };
export function brennwert(rueck) {                                                 // Annahme: Abgas geht 5 Grad wärmer als der Rücklauf hinaus
  const t = rueck + 5, p = satt(t), rest = min(DAMPF, p < 1 ? p / (1 - p) * TROCKEN : DAMPF), k = 1 - rest / DAMPF, waerme = HI + LAT * k - .031 * (TROCKEN + rest) * (t - 20);
  return { abgas: t, kondens: k, nutz: waerme / (HI + LAT), wasser: k * DAMPF * .018 / ((HI + LAT) / 3600) };       // Anteil der Energie im Gas, Liter Wasser je kWh
}

// Ganzes Haus im freien Teil: 200 W je Grad Unterschied, Heizkörper so groß, dass bei −15 Grad 60/45 reicht
export const HAUS = { H: 200, mittel: 32.5, Q: 7000 };
export function haus(aussen, stufe) {
  const kurve = 20 + HAUS.mittel * (max(0, 20 - aussen) * HAUS.H / HAUS.Q) ** (1 / 1.3), m = kurve + 3; // Heizkurve mit 3 Grad Reserve
  let a = -20, b = 40; for (let i = 0; i < 40; i++) { const t = (a + b) / 2; offen(t, stufe) * HAUS.Q * max(0, (m - t) / HAUS.mittel) ** 1.3 > HAUS.H * (t - aussen) ? a = t : b = t; }
  const t = max(a, aussen), q = HAUS.H * max(0, t - aussen), sp = 15 * q / HAUS.Q + 2, vor = m + sp / 2, rueck = m - sp / 2, e = brennwert(rueck); return { t, q, vor, rueck, gas: q * 24 / 1000 / e.nutz, nutz: e.nutz, auf: offen(t, stufe) };
}

// Hydraulischer Abgleich: drei Heizkörper an einer Pumpe. Widerstände (ohne Einheit) angenommen, der nahe hat fast keinen
export const WEIT = [2.8, 4], NAH = [.28, 3.4];
export function abgleich(drossel) {
  const k = [NAH[0] + (NAH[1] - NAH[0]) * drossel ** 1.6, ...WEIT], g = k.map(x => 1 / x ** .5), s = g.reduce((a, b) => a + b), f = g.map(x => 3 * x / s);      // Anteil am Wasser, 1 = genau richtig
  return f.map(x => { let lo = 0, hi = 45; const R = ZIMMER, w = x * 30 * 4180 / 3600; let rueck = 40; for (let i = 0; i < 40; i++) { const t = (lo + hi) / 2, q = R.H * t; rueck = 55 - q / w; heizkoerper(900, max(t, (55 + rueck) / 2), t) > q ? lo = t : hi = t; } return { f: x, t: lo, rueck }; });
}

// Legionellen: nur die Richtung, keine genaue Rechnung. Quellen in der README
export const keime = t => t < 20 ? 0 : t < 25 ? .15 : t <= 45 ? 1 : t < 55 ? .35 * (55 - t) / 10 : t < 60 ? -.4 : -1;

// Vergleich für 10 kWh Wärme: Erdgas 182 g CO₂ je kWh Brennwert, deutscher Strom 2025 344 g je kWh, Jahresarbeitszahl 3,4
export const CO2 = { gas: 182, strom: 344, jaz: 3.4 };
export const vergleich = (jaz = CO2.jaz, nutz = brennwert(RUECK).nutz) => ({ gas: 10 / nutz, strom: 10 / jaz, cg: 10 / nutz * CO2.gas / 1000, cs: 10 / jaz * CO2.strom / 1000 });
