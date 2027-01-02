// Himmelsmechanik: Örter von Venus, Erde und Mars aus mittleren Bahnelementen (Standish/JPL, 1800 bis 2050), ekliptikal, Äquinoktium J2000, in Astronomischen Einheiten. Zeit: Julianisches Datum.
export const G = Math.PI / 180, JAHR = 365.256, MARSJAHR = 686.98;
const EL = {          // a, e, Neigung, mittlere Länge, Perihel, Knoten; darunter Änderung je Jahrhundert
  venus: [[.72333566, .00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255], [.0000039, -.00004107, -.0007889, 58517.81538729, .00268329, -.27769418]],
  erde: [[1.00000261, .01671123, -.00001531, 100.46457166, 102.93768193, 0], [.00000562, -.00004392, -.01294668, 35999.37244981, .32327364, 0]],
  mars: [[1.52371034, .0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [.00001847, .00007882, -.00813131, 19140.30268499, .44441088, -.29257343]] };
export const elemente = (n, jd) => EL[n][0].map((x, i) => x + EL[n][1][i] * (jd - 2451545) / 36525);
export function ort(n, jd) {
  const [a, e, i, L, w, O] = elemente(n, jd), M = ((L - w) % 360) * G; let E = M; for (let k = 0; k < 6; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), p = (w - O) * G, o = O * G, I = i * G, c = Math.cos, s = Math.sin, u = x * c(p) - y * s(p), v = x * s(p) + y * c(p); return [u * c(o) - v * c(I) * s(o), u * s(o) + v * c(I) * c(o), v * s(I)];
}
export const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mal = (a, k) => [a[0] * k, a[1] * k, a[2] * k], lang = a => Math.hypot(...a), norm = a => mal(a, 1 / lang(a));
const EPS = 23.43928 * G; export const ekl = ([x, y, z]) => [x, y * Math.cos(EPS) + z * Math.sin(EPS), -y * Math.sin(EPS) + z * Math.cos(EPS)];      // äquatorial in ekliptikal
export const radec = (ra, de) => ekl([Math.cos(de * G) * Math.cos(ra * G), Math.cos(de * G) * Math.sin(ra * G), Math.sin(de * G)]);
export const lb = v => [(Math.atan2(v[1], v[0]) / G + 360) % 360, Math.asin(v[2] / lang(v)) / G], vek = (l, b = 0) => [Math.cos(b * G) * Math.cos(l * G), Math.cos(b * G) * Math.sin(l * G), Math.sin(b * G)];
export const jd = (j, m, t) => { const a = Math.floor((14 - m) / 12), y = j + 4800 - a, n = m + 12 * a - 3; return t + Math.floor((153 * n + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045.5; };
export const datum = t => { let a = Math.floor(t + .5) + 32044, b = Math.floor((4 * a + 3) / 146097), c = a - Math.floor(146097 * b / 4), d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153); return [e - Math.floor((153 * m + 2) / 5) + 1, m + 3 - 12 * Math.floor(m / 10), 100 * b + d - 4800 + Math.floor(m / 10)]; };
// Venusphase: beleuchteter Anteil und Winkeldurchmesser in Bogensekunden, Erde bei e, Venus bei v, Sonne bei s
export const phase = (e, v, s) => { const a = minus(s, v), b = minus(e, v), k = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / lang(a) / lang(b); return { k: (1 + k) / 2, d: 16.68 / lang(b), rechts: a[0] * b[1] - a[1] * b[0] }; };
// Schnitt zweier Sehstrahlen in der Ebene der Erdbahn
export const schnitt = (p, r, q, s) => { const d = r[0] * s[1] - r[1] * s[0], t = ((q[0] - p[0]) * s[1] - (q[1] - p[1]) * s[0]) / d; return [p[0] + r[0] * t, p[1] + r[1] * t, 0]; };
