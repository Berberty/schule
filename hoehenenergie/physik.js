// Nur Rechnung, ohne Grafik: Höhenenergie, Fall mit und ohne Luft, Bruchenergie. Maße in Metern, Kilogramm, Sekunden.
export const M = 10, G = 9.81, CWA = .12;                                       // Vase 10 kg; Widerstandsbeiwert mal Querschnitt einer taumelnden Vase (geschätzt: 0,75 · 0,16 m²)
export const GIPFEL = 8849, GRUND = -10935;                                     // Mount Everest (2020), Challengertief (2021)
export const ORTE = {
  tisch: { name: 'Tisch', h: 1, unten: 0 }, haus: { name: 'Haus', h: 10, unten: 0 }, turm: { name: 'Turm', h: 100, unten: 0 }, everest: { name: 'Everest', h: GIPFEL - GRUND, unten: GRUND },
};
export const temperatur = h => h > 11000 ? 216.65 : 288.15 - .0065 * h;          // Normatmosphäre, im leeren Graben einfach nach unten verlängert
export const dichte = h => 1.225 * Math.pow(temperatur(h) / 288.15, 4.2559);
export const hoehenenergie = (h, m = M, g = G) => m * g * h;
export const MOND = 1.62;
export const kmh = v => v * 3.6;
// Ganzer Fall: t, h (über dem Aufprallort), v in gleichen Zeitschritten. luft: Anteil der Luft, 0 bis 1
export function fall(h0, unten = 0, luft = 1, g = G, m = M) {
  const dt = h0 > 2000 ? .02 : .001, jede = h0 > 2000 ? 10 : h0 > 50 ? 5 : 2, T = [0], H = [h0], V = [0]; let t = 0, h = h0, v = 0, q = 0, i = 0;
  while (h > 0) { const k = .5 * dichte(h + unten) * CWA * luft / m, a1 = g - k * v * v, vm = v + a1 * dt / 2, a = g - k * vm * vm, hn = h - vm * dt; q += k * m * vm * vm * vm * dt; if (hn <= 0) { const f = h / (h - hn); t += dt * f; v += a * dt * f; h = 0; } else { v += a * dt; h = hn; t += dt; } if (++i % jede === 0 || h === 0) { T.push(t); H.push(h); V.push(v); } }
  return { T, H, V, t, v, h0, luftwaerme: q, aufprall: .5 * m * v * v, vmax: Math.max(...V), bei: H[V.indexOf(Math.max(...V))] };
}
export function stand(f, t) { const { T, H, V } = f; if (t >= f.t) return { h: 0, v: f.v }; let a = 0, b = T.length - 1; while (b - a > 1) { const m = a + b >> 1; T[m] <= t ? a = m : b = m; } const k = (t - T[a]) / (T[b] - T[a]); return { h: H[a] + (H[b] - H[a]) * k, v: V[a] + (V[b] - V[a]) * k }; }
// Bruch: ab welcher Energie, wie viele Scherben
export const HAELT = { stein: 13, staub: 24, teppich: 75, schaum: 1600 };
export const scherben = E => Math.round(Math.min(420, 8 + 4 * Math.sqrt(E)));
export const BRUCH = 20;                                                        // Joule je Quadratmeter Riss, aus Zähigkeit 1,2 MPa√m und Elastizitätsmodul 70 GPa
export const WAERME = 800;                                                      // Joule je Kilogramm und Grad
