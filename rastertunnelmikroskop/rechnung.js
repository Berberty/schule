// Nur Rechnung, ohne Grafik. Längen in nm. Prüfung: test/rechnung.mjs
const { sqrt, PI, max, min, pow, exp, cos, sin, log, hypot, round, floor } = Math;
export const A = .2556, REIHE = A * sqrt(3) / 2, LAGE = A * sqrt(2 / 3), R_CU = A / 2, R_FE = .126, R_W = .137;       // Kupfer: Abstand der Atome, der Reihen, der Lagen
export const LUECKE = .6, E = 1.602176634e-19;                                  // Arbeitsabstand zwischen den Oberflächen
export const strom = d => 1e-9 * pow(10, -(d - LUECKE) / .1);                   // Tunnelstrom in Ampere: je 0,1 nm zehnmal weniger, 1 nA beim Arbeitsabstand
export const jeSekunde = d => strom(d) / E;
export const PIEZO = 5;                                                         // nm je Volt, übliche Röhre

// Kupferfläche (111): Lage 0 oben, Lage -1, -2 darunter, +1 darüber. Gibt Mittelpunkte [x, y, z] in einem Rechteck
export function lage(n, x0, x1, z0, z1) {
  const dx = n * A / 2, dz = n * REIHE / 3, L = []; for (let j = Math.ceil((z0 - dz) / REIHE); j * REIHE + dz <= z1; j++) for (let i = Math.ceil((x0 - dx) / A - (j & 1) / 2); i * A + (j & 1) * A / 2 + dx <= x1; i++) L.push([i * A + (j & 1) * A / 2 + dx, n * LAGE, j * REIHE + dz]); return L;
}
// Mulde der oberen Lage, die (x, z) am nächsten liegt: dort sitzt ein aufgelegtes Atom
export function mulde(x, z, n = 0) { let b = null, d = 9; for (const q of lage(n + 1, x - .3, x + .3, z - .3, z + .3)) { const e = hypot(q[0] - x, q[2] - z); if (e < d) { d = e; b = q; } } return [b[0], b[2]]; }
// Höhe, in der eine Kugel aufliegt, wenn der Abstand der Mittelpunkte r beträgt. Damit dringt nie etwas ein.
export function auflage(x, z, atome, r) { let y = -9; for (const q of atome) { const d = (q[0] - x) ** 2 + (q[2] - z) ** 2, k = q[3] ? r + q[3] : r; if (d < k * k) { const h = q[1] + sqrt(k * k - d); if (h > y) y = h; } } return y; }

// ---------- Elektronen an der Oberfläche: stehende Wellen zwischen Eisenatomen ----------
export const LAMBDA = 2.95, K = 2 * PI / LAMBDA;                                // Wellenlänge der Elektronen auf Cu(111) an der Fermikante
export function J0(x) { if (x < 8) { const y = x * x; return (57568490574 + y * (-13362590354 + y * (651619640.7 + y * (-11214424.18 + y * (77392.33017 + y * -184.9052456))))) / (57568490411 + y * (1029532985 + y * (9494680.718 + y * (59272.64853 + y * (267.8532712 + y))))); } const z = 8 / x, y = z * z, a = x - .785398164; return sqrt(.636619772 / x) * (cos(a) * (1 + y * (-.1098628627e-2 + y * (.2734510407e-4 + y * (-.2073370639e-5 + y * .2093887211e-6)))) - z * sin(a) * (-.1562499995e-1 + y * (.1430488765e-3 + y * (-.6911147651e-5 + y * (.7621095161e-6 - y * .934935152e-7))))); }
export function Y0(x) { if (x < 8) { const y = x * x; return (-2957821389 + y * (7062834065 + y * (-512359803.6 + y * (10879881.29 + y * (-86327.92757 + y * 228.4622733))))) / (40076544269 + y * (745249964.8 + y * (7189466.438 + y * (47447.26470 + y * (226.1030244 + y))))) + .636619772 * J0(x) * log(x); } const z = 8 / x, y = z * z, a = x - .785398164; return sqrt(.636619772 / x) * (sin(a) * (1 + y * (-.1098628627e-2 + y * (.2734510407e-4 + y * (-.2073370639e-5 + y * .2093887211e-6)))) + z * cos(a) * (-.1562499995e-1 + y * (.1430488765e-3 + y * (-.6911147651e-5 + y * (.7621095161e-6 - y * .934935152e-7))))); }
// G0 = -i/4 (J0 + i Y0) = (Y0 - i J0) / 4, als Tabelle über den Abstand
const TN = 4096, TM = 32, gr = new Float64Array(TN + 2), gi = new Float64Array(TN + 2); for (let i = 0; i < TN + 2; i++) { const x = K * max(.06, i / TN * TM); gr[i] = Y0(x) / 4; gi[i] = -J0(x) / 4; }
const G0 = (r, o, i) => { const u = min(TN, r / TM * TN), k = floor(u), f = u - k; o[i] = gr[k] + (gr[k + 1] - gr[k]) * f; o[i + 1] = gi[k] + (gi[k + 1] - gi[k]) * f; };
// Streuung an allen Atomen zugleich: T = (1/t - G0)^-1, jedes Atom schluckt einen Teil der Welle (1/t = i/2)
export function streu(P) {
  const n = P.length, M = Array.from({ length: n }, (_, a) => { const z = new Float64Array(4 * n), h = [0, 0]; for (let b = 0; b < n; b++) { if (a === b) z[2 * b + 1] = .5; else { G0(hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]), h, 0); z[2 * b] = -h[0]; z[2 * b + 1] = -h[1]; } } z[2 * (n + a)] = 1; return z; });
  for (let c = 0; c < n; c++) {
    let p = c, g = 0; for (let r = c; r < n; r++) { const m = M[r][2 * c] ** 2 + M[r][2 * c + 1] ** 2; if (m > g) { g = m; p = r; } } [M[c], M[p]] = [M[p], M[c]]; const z = M[c], a = z[2 * c] / g, b = -z[2 * c + 1] / g; for (let k = 2 * c; k < 4 * n; k += 2) { const x = z[k], y = z[k + 1]; z[k] = x * a - y * b; z[k + 1] = x * b + y * a; }
    for (let r = 0; r < n; r++) if (r !== c) { const w = M[r], x = w[2 * c], y = w[2 * c + 1]; if (x || y) for (let k = 2 * c; k < 4 * n; k += 2) { w[k] -= x * z[k] - y * z[k + 1]; w[k + 1] -= x * z[k + 1] + y * z[k]; } }
  }
  const o = new Float64Array(2 * n * n); M.forEach((z, r) => o.set(z.subarray(2 * n), 2 * n * r)); return o;
}
// Änderung der Elektronendichte gegenüber der glatten Fläche (0: wie ohne Atome) auf einem Gitter N × N der Kantenlänge breite
export function wellen(P, N, breite, aus = new Float32Array(N * N)) {
  const n = P.length; if (!n) return aus.fill(0); const t = streu(P), g = new Float64Array(2 * n);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i / (N - 1) - .5) * breite, z = (j / (N - 1) - .5) * breite; for (let a = 0; a < n; a++) G0(hypot(x - P[a][0], z - P[a][1]), g, 2 * a);
    let im = 0; for (let a = 0; a < n; a++) { let u = 0, v = 0; const q = 2 * n * a; for (let b = a; b < n; b++) { const f = b === a ? 1 : 2, c = t[q + 2 * b], d = t[q + 2 * b + 1], e = g[2 * b], h = g[2 * b + 1]; u += f * (c * e - d * h); v += f * (c * h + d * e); } im += g[2 * a] * v + g[2 * a + 1] * u; } aus[j * N + i] = -4 * im;
  } return aus;
}
// Formen aus Atomen, jedes in einer Mulde des Kupfers
const setz = L => { const da = new Set(); return L.map(p => mulde(...p)).filter(p => { const k = p.map(x => x.toFixed(3)).join(); return !da.has(k) && da.add(k); }); };
export const ring = (n = 48, r = 7.13) => setz(Array.from({ length: n }, (_, i) => { const f = -PI / 2 + i / n * 2 * PI; return [r * cos(f), r * sin(f)]; }));
export const vieleck = (e, n, r, d = 0) => setz(Array.from({ length: n }, (_, i) => { const u = i / n * e, k = floor(u), f = u - k, p = q => [r * cos(q / e * 2 * PI + d), r * sin(q / e * 2 * PI + d)], a = p(k), b = p(k + 1); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }));
