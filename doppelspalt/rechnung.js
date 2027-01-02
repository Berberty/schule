// Doppelspalt für Elektronen. Maße wie bei Bach, Pope, Liou und Batelaan 2013: Spalte 50 nm breit, Mitte zu Mitte 280 nm, 600 eV. Ort auf dem Schirm u in Streifenabständen (u = d·sin(Winkel)/Wellenlänge)
const { sin, cos, PI, sqrt, abs, min, max } = Math;
export const D_NM = 280, B_NM = 50, ENERGIE = 600, LAMBDA_NM = 1.2264 / sqrt(ENERGIE), RAND = 4.5;
const sinc = x => abs(x) < 1e-6 ? 1 : sin(PI * x) / (PI * x);
// offen: wie weit der linke Spalt offen ist (0 bis 1), er wird von außen her zugeschoben. ab: Spaltbreite durch Abstand
export function welle(u, offen = 1, ab = B_NM / D_NM) { const r = ab * sinc(ab * u), bl = ab * offen, l = bl * sinc(bl * u), m = -.5 + (ab - bl) / 2, a = 2 * PI * u * .5, b = 2 * PI * u * m; return [(r * cos(a) + l * cos(b)) / ab, (r * sin(a) + l * sin(b)) / ab]; }
export const dichte = (u, offen, ab) => { const [x, y] = welle(u, offen, ab); return x * x + y * y; };                                   // beide Wege, niemand sieht nach
export const ohneStreifen = (u, ab = B_NM / D_NM) => 2 * sinc(ab * u) ** 2;                                                               // Weg bekannt: Wahrscheinlichkeiten addieren sich
// Umkehrung der Summenkurve: aus einer Zufallszahl 0 bis 1 ein Ort u
export function verteiler(f, n = 900) { const s = new Float32Array(n + 1); for (let i = 0; i < n; i++) s[i + 1] = s[i] + f(-RAND + (i + .5) / n * 2 * RAND); const g = s[n]; return q => { let a = 0, b = n; const z = q * g; while (b - a > 1) { const m = (a + b) >> 1; s[m] <= z ? a = m : b = m; } return -RAND + (a + (z - s[a]) / max(1e-12, s[a + 1] - s[a])) / n * 2 * RAND; }; }
// Sand: zwei Dämme unter den Schlitzen bei ±x0, Querschnitt dreieckig mit Schüttwinkel 33 Grad, Kamm gerundet. m: Menge 0 bis 1
export const STEIL = Math.tan(33 * PI / 180);
export function damm(x, z, m, x0, lang) { const h0 = .62 * sqrt(m); let h = 0; for (const s of [-x0, x0]) { const a = sqrt((x - s) ** 2 + .004), b = max(0, abs(z) - lang / 2); h = max(h, h0 + .04 * sqrt(m) - sqrt(a * a + b * b) * STEIL); } return max(0, h); }
