// Nur Rechnung: Röntgenbild eines Fadens aus Schrauben (Cochran, Crick, Vand 1952). Längen in nm, auf dem Film Kehrwerte davon. Ohne Grafik, einzeln prüfbar.
const { PI, cos, sin, abs, exp, min, max, round } = Math, NM = 26, XM = 24, XS = .05, T = [];
for (let n = 0; n <= NM; n++) { const a = T[n] = new Float32Array(XM / XS + 2); for (let i = 0; i < a.length; i++) { let s = 0; for (let k = 0; k < 64; k++) { const t = (k + .5) * PI / 64; s += cos(n * t - i * XS * sin(t)); } a[i] = s / 64; } }
export const bessel = (n, x) => { n = abs(n); return n > NM || x >= XM ? 0 : T[n][round(x / XS)]; };      // nur das Quadrat zählt, darum ohne Vorzeichen
export const ECHT = { form: 'schraube', P: 3.4, d: 2, zwei: true, v: .375 }, STEIG = .34, RAND = 3.45;
export const strangfaktor = (n, m) => m.zwei ? (1 + cos(2 * PI * n * m.v)) / 2 : 1;            // zwei gleiche Stränge, um den Anteil v einer Windung verschoben
// Helligkeit auf dem Film, N × N, Mitte = Strahl. Nur eine Hälfte wird gerechnet, das Bild ist spiegelgleich
export function muster(N, m) {
  const a = new Float32Array(N * N), M = (N - 1) / 2, px = RAND / M, lin = (Z, f) => { if (abs(Z) > RAND + .1) return; const y0 = M - Z / px, w = .075 / px; for (let y = max(0, Math.floor(y0 - 3 * w)); y <= min(N - 1, y0 + 3 * w); y++) { const g = exp(-(((y - y0) / w) ** 2)); for (let x = Math.floor(M); x < N; x++) a[y * N + x] += g * f((x - M) * px); } };
  const r = m.d / 2; if (m.form !== 'schraube') { for (const k of [-1, 0, 1]) lin(k / STEIG, R => exp(-R * R * .9) * (k ? .5 : .8)); }
  else for (const k of [-1, 0, 1]) for (let n = -18; n <= 18; n++) { const s = strangfaktor(n, m); if (s < 1e-3) continue; lin(n / m.P + k / STEIG, R => s * bessel(n, 2 * PI * R * r) ** 2); }
  for (let y = 0; y < N; y++) for (let x = Math.floor(M); x < N; x++) { const R = (x - M) * px, Z = (M - y) * px, q = R * R + Z * Z; let v = (a[y * N + x] * exp(-q * .05 - R * R * .42) * 3.6) ** 1.45 * 1.5; if (m.form === 'schraube') v += .9 * exp(-((abs(Z) - 1 / STEIG) ** 2) / .012 - R * R / .22); a[y * N + x] = v; a[y * N + N - 1 - x] = v; }
  return a;
}
// Film: dunkle Flecken auf hellem Grund, links die Aufnahme, rechts das Modell. rauh: Korn, zeit 0 bis 1: wie weit belichtet
export function film(x, N, links, rechts, zeit = 1, korn = null) {
  const b = x.createImageData(N, N), M = (N - 1) / 2; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, l = i < M, q = Math.hypot(i - M, j - M) / M; let v = l ? links[k] : rechts ? rechts[k] : links[k]; v += .30 * exp(-q * q * 9) + .05; if (korn) v *= 1 + (korn[k] - .5) * .5; let d = 1 - exp(-v * 1.5 * zeit); if (zeit < 1 && korn) d = korn[k] < v * zeit * .9 ? min(1, d + .25) : d * .45; const st = q < .075 ? 0 : 1, h = (1 - d * .93) * st + (1 - st) * .93, o = k * 4; b.data[o] = 226 * h; b.data[o + 1] = 223 * h; b.data[o + 2] = 212 * h; b.data[o + 3] = q > 1.38 ? 0 : 255; } x.putImageData(b, 0, 0);
}
export const koerner = N => Float32Array.from({ length: N * N }, Math.random);
