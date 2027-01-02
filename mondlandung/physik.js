// Flug der Mondfähre in einer Ebene: nur Gewicht und Schub, keine Luft. Ohne Grafik, einzeln prüfbar (test/physik.mjs). x nach rechts (Westen), y nach oben, kipp > 0 nach rechts. Alles in m, kg, s, N.
const { sin, cos, min, max, abs, PI } = Math;
export const G = 1.62, MASSE = 7300, GEWICHT = MASSE * G, SCHUB = 27000, GRAD = PI / 180;      // Fähre kurz vor der Landung rund 7,3 t. Das Landetriebwerk ließ sich bis rund 60 % von 45 kN stufenlos regeln
export const HART = 3, SEIT = 1.2, SCHIEF = 9, TASTER = 1.7;      // Beine: höchstens 10 ft/s senkrecht, 4 ft/s seitlich. Fühler 1,7 m unter den Tellern
export const neu = o => ({ t: 0, x: 0, y: 60, vx: 0, vy: 0, kipp: 0, soll: 0, schub: 0, tank: 90, an: true, ...o });
// hebel: gewünschter Schub in N. sink: gewünschte Steiggeschwindigkeit, dann regelt der Computer den Schub (Programm P66 bei Apollo)
export function schritt(z, dt, { hebel = null, sink = null, soll = 0 }) {
  z.t += dt; z.soll = soll; z.kipp += (soll - z.kipp) * (1 - Math.exp(-dt / .45));
  let f = 0; if (z.an && z.tank > 0) { f = sink != null ? (GEWICHT + MASSE * max(-1.2, min(1.5, (sink - z.vy) * 1.4))) / max(.5, cos(z.kipp)) : hebel; f = max(0, min(SCHUB, f)); z.tank = max(0, z.tank - dt); }
  z.schub = f; const ax = f * sin(z.kipp) / MASSE, ay = f * cos(z.kipp) / MASSE - G; z.x += z.vx * dt + ax * dt * dt / 2; z.y += z.vy * dt + ay * dt * dt / 2; z.vx += ax * dt; z.vy += ay * dt; return z;
}
export const fallzeit = (h, v = 0) => (-v + Math.sqrt(v * v + 2 * G * h)) / G, aufprall = (h, v = 0) => Math.sqrt(v * v + 2 * G * h);
// Urteil beim Aufsetzen
export const urteil = z => abs(z.kipp) > SCHIEF * GRAD ? 'schief' : -z.vy > HART ? 'hart' : abs(z.vx) > SEIT ? 'seit' : 'gut';
