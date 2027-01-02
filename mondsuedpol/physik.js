// Landschaft und Licht am Südpol. Eigene, ausgedachte Landschaft, Höhen überhöht. Die Sonne steht immer SONNE (Tangens) über dem Horizont und wandert in einem Mondtag einmal ringsum.
const { sin, cos, min, max, PI, exp, abs, pow, hypot, floor } = Math;
export const SONNE = .06, TAGE = 29.5, B = 15, N = 128, AZ = 64, K = { x: 3.4, z: -1.6, r: 5.4 };
export const ORT = { ebene: { name: 'Ebene', x: -6.6, z: 5.6 }, krater: { name: 'Krater', x: 3.4, z: -1.6 }, grat: { name: 'Kraterrand', x: -2.3, z: .2 } };
let s = 41; const zu = () => (s = s * 16807 % 2147483647) / 2147483647, klein = Array.from({ length: 46 }, () => ({ x: zu() * 30 - 15, z: zu() * 30 - 15, r: .25 + 1.1 * pow(zu(), 3) })).filter(k => hypot(k.x + 2.3, k.z - .2) > k.r * 1.6 + 1.5 && hypot(k.x - K.x, k.z - K.z) > 6.4 + k.r);
const glocke = (x, z, a, b, h, r) => h * exp(-((x - a) ** 2 + (z - b) ** 2) / (2 * r * r)), st = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function roh(x, z) {
  const dx = x - K.x, dz = z - K.z, d = hypot(dx, dz) / K.r, w = Math.atan2(dz, dx), rand = 1.5 + .28 * sin(w * 3 + 1) + .16 * sin(w * 7) + .07 * sin(w * 17); let h = d < 1 ? -4.3 + (4.3 + rand) * pow(st(.18, 1.08, d) / st(.18, 1.08, 1), 1.15) : rand * exp(-(d - 1) * 2.1);
  h += glocke(x, z, -9.5, -8.5, 4.4, 2.5) + glocke(x, z, -5.5, -11, 2.6, 2) + glocke(x, z, 11, -9.5, 2.9, 2.4) + glocke(x, z, 9.5, 8, 1.1, 2.2) + glocke(x, z, -13, 2, 1.5, 2) + .1 * sin(x * .9 + z * .5) + .07 * sin(z * 1.7 - x * .6) + .05 * sin(x * 2.9) * sin(z * 2.3);
  for (const k of klein) { const q = hypot(x - k.x, z - k.z) / k.r; if (q < 1.9) h += k.r * (q < 1 ? -.3 + .42 * q * q : .12 * exp(-(q - 1) * 4)); } return h;
}
const sanft = (x, z) => { const q = hypot(x - ORT.grat.x, z - ORT.grat.z), t = 1 - st(1.75, 4.3 + .7 * sin(Math.atan2(z - .2, x + 2.3) * 3 + 1), q); return roh(x, z) * (1 - t) + GH * t; }, PX = ORT.grat.x - 3.4, PZ = ORT.grat.z + 2.9; let ph;
// um den Landeplatz ist es eben
export const GH = 2.25; export const hoehe = (x, z) => { const q = hypot(x - PX, z - PZ), h = sanft(x, z); if (q > 2.9) return h; ph ??= max(1.8, sanft(PX, PZ)); const t = 1 - st(.95, 2.9, q); return h + (ph - h) * t; };
// Für jeden Punkt und jede Himmelsrichtung: Wie hoch ragt das Gelände (Tangens)? Steht die Sonne höher, ist es hell.
export function horizont() {
  const H = new Float32Array(N * N), W = 2 * B / (N - 1), D = new Uint8Array(N * N * AZ), M = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = hoehe(-B + i * W, -B + j * W);
  const S = []; for (let q = 1; q < N * 1.42; q += max(1, q * .06)) S.push(q);
  for (let a = 0; a < AZ; a++) { const c = cos(a / AZ * 2 * PI), d = sin(a / AZ * 2 * PI); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const h = H[j * N + i]; let m = 0; for (const q of S) { const x = i + c * q, z = j + d * q; if (x < 0 || z < 0 || x >= N - 1 || z >= N - 1) break; const u = floor(x), v = floor(z), f = x - u, g = z - v, o = v * N + u, t = ((H[o] * (1 - f) + H[o + 1] * f) * (1 - g) + (H[o + N] * (1 - f) + H[o + N + 1] * f) * g - h) / (q * W); if (t > m) m = t; } D[(a * N + j) * N + i] = min(255, Math.round(m / .3 * 255)); } }
  const gr = SONNE / .3 * 255; for (let o = 0; o < N * N; o++) { let n = 0; for (let a = 0; a < AZ; a++) if (D[a * N * N + o] < gr) n++; M[o] = Math.round(n / AZ * 255); }
  const an = (x, z) => Math.round((z + B) / W) * N + Math.round((x + B) / W), hell = (x, z, w) => { const q = ((w / 2 / PI) % 1 + 1) % 1 * AZ, a = floor(q), f = q - a, o = an(x, z), t = D[(a % AZ) * N * N + o] * (1 - f) + D[((a + 1) % AZ) * N * N + o] * f; return min(1, max(0, (gr - t) / 8 + .5)); };
  const bilanz = ort => { const o = an(ort.x, ort.z); let n = 0, lang = 0, l = 0; for (let a = 0; a < 2 * AZ; a++) { if (D[(a % AZ) * N * N + o] < gr) { l = 0; if (a < AZ) n++; } else lang = max(lang, ++l); } return { licht: n / AZ, nacht: min(AZ, lang) / AZ * TAGE }; }; return { D, M, hell, bilanz };
}
