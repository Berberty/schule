// Der Streuversuch in Zahlen. Quellen in ../README.md.
const { sin, cos, sqrt, atan2, abs, PI, hypot, min, max } = Math; export const G = PI / 180;
export const ruth = w => 1 / sin(w * G / 2) ** 4;                   // Rutherford 1911: So hängt die Zahl der Blitze vom Winkel ab
// Geiger und Marsden, Phil. Mag. 25 (1913), Tabelle II, Gold, erste Reihe: Winkel in Grad, Zahl der Blitze (auf gleiche Bedingungen umgerechnet)
export const DAMALS = [[150, 33.1], [135, 43.0], [120, 51.9], [105, 69.5], [75, 211], [60, 477], [45, 1435], [37.5, 3300], [30, 7800], [22.5, 27300], [15, 132000]];
export const FAKTOR = 30;                                          // N · sin⁴(φ/2) lag damals zwischen 27,5 und 39,6, bei großen Winkeln um 29
export const WMIN = 15, WMAX = 150;                                // weiter als 150° ging es nicht, dort saß das Blei um den Strahler
export const blitze = w => .5 * ruth(w);                           // Blitze je Sekunde im Mikroskop, bei 150° einer in rund zwei Sekunden (Zeitraffer)
export function wuerfle(m, z = Math.random) {                      // Poisson: Wann ein Teilchen kommt, ist Zufall
  if (m > 60) { const u = sqrt(-2 * Math.log(1 - z())) * cos(2 * PI * z()); return max(0, Math.round(m + sqrt(m) * u)); }
  const g = Math.exp(-m); let k = 0, p = z(); while (p > g) { k++; p *= z(); } return k;
}
// Ein Alphateilchen und eine positiv geladene Kugel. Längen in fm (Billiardstel Millimeter)
export const ATOM = 144000, KERN = 7, NAH = 2 * 79 * 1.44 / 7.69;   // Radius des Goldatoms, des Goldkerns; so nah kommt ein Alphateilchen von Radium C (7,69 MeV) einer Punktladung: 29,6 fm
// Bahn in Einheiten des Bildes: b = seitlicher Abstand, D = NAH, R = Radius der gleichmäßig geladenen Kugel; Start links außerhalb. Liefert [x, y, x, y, …] in gleichen Zeitschritten und den Winkel.
export function bahn(b, D, R, X = 1.5, dt = .004) {
  const k = D / 2, kraft = (x, y) => { const r = hypot(x, y), f = r > R ? k / (r * r * r) : k / (R * R * R); return [f * x, f * y]; };      // außen wie eine Punktladung, innen nimmt die Kraft zur Mitte hin ab
  let x = -X, y = b, vx = sqrt(max(.01, 1 - D / hypot(X, b))), vy = 0; const p = [x, y]; let t = 0;
  for (let n = 0; n < 4000; n++) {
    const teile = max(1, Math.ceil(dt / (.12 * max(hypot(x, y), .3 * D)))), h = dt / teile;
    for (let i = 0; i < teile; i++) { let [ax, ay] = kraft(x, y); vx += ax * h / 2; vy += ay * h / 2; x += vx * h; y += vy * h; [ax, ay] = kraft(x, y); vx += ax * h / 2; vy += ay * h / 2; }
    t += dt; if (n % 2) p.push(x, y); if (hypot(x, y) > X * 1.35 && x * vx + y * vy > 0) break;
  }
  return { p, w: abs(atan2(vy, vx)) / G, dt: 2 * dt };
}
// Wasserstoff nach Bohr
export const A0 = 52.9, STURZ = 1.56e-11;                           // pm; Sekunden bis zum Absturz vom ersten Bohrschen Radius (klassische Rechnung)
export const linie = n => 364.507 * n * n / (n * n - 4);            // nm, Sprung von Bahn n auf Bahn 2 (Balmer)
export function farbe(l) {                                         // Wellenlänge in nm als Farbe für den Bildschirm
  let r = 0, g = 0, b = 0; if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
  const k = l < 420 ? .45 + .55 * max(0, l - 380) / 40 : l > 700 ? .3 + .7 * max(0, 780 - l) / 80 : 1; return [r, g, b].map(v => (max(0, v) * k) ** .8);
}
