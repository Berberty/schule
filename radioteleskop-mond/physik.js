// Die Rechnung zum Radioteleskop: Lärm der Erde rund um den Mond, Brennpunkt der Schüssel, gedehnte Welle, Rauschen und Sammelzeit. Ohne Anzeige, darum auch in node prüfbar.
const { sin, cos, exp, sqrt, abs, PI, log, min, max, hypot } = Math;
export const wuerfel = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Lärm der Erde in Dezibel über dem Rauschen des Himmels. w: Winkel vom Punkt, über dem die Erde steht. RAE-1 maß bis 40 dB. Hinter dem Rand nimmt die gebeugte Welle je Grad ab: 80 dB in 4 Grad bei 10 MHz (Bassett 2020), mit der dritten Wurzel der Frequenz
export const LAERM = 40, STILL = 80, abfall = (mhz = 18) => 80 / 3.95 * (mhz / 10) ** (1 / 3), laerm = (w, mhz) => LAERM - max(0, abs(w) - 90) * abfall(mhz);
// Netz: 350 m breit, in einem Krater von 1,3 km. Brennweite 140 m ist unsere Annahme
export const NETZ = 175, BRENN = 140, KRATER = 650, RING = 6, hoehe = r => r * r / 4 / BRENN;
export const C = 299.792458, RUHEF = 1420.405751, RUHEL = C / RUHEF, ZIEL = 18, DEHN = RUHEF / ZIEL, LANG = C / ZIEL;      // MHz, Meter. 21 cm werden 16,7 m
// Alle Wellenstücke, die auf das Netz fallen, treffen sich am Empfänger in Höhe h. Nur im Brennpunkt schwingen sie im Gleichtakt
export function signal(h, l = LANG) { let a = 0, b = 0, s = 0; for (let i = 0; i < 60; i++) { const r = (i + .5) / 60 * NETZ, z = hoehe(r), w = (-z + hypot(r, h - z)) * 2 * PI / l; a += cos(w) * r; b += sin(w) * r; s += r; } return (a * a + b * b) / s / s; }
// Alter des Alls, als die Welle aufbrach. z + 1 = Dehnung. Materie überwiegt; H0 = 67,7, Anteil 0,31
export const HEUTE = 13.8e9, alter = d => { const a = 1 / d, H = 14.44e9, m = .31, l = .69; return 2 / 3 / sqrt(l) * Math.asinh(sqrt(l / m) * a ** 1.5) * H; };
// Himmelsrauschen in Kelvin (Faustformel) und die berechnete Delle: rund 40 Millikelvin tief bei 18 MHz
export const himmel = f => 180 * (f / 180) ** -2.6, delle = f => -40 * exp(-(log(f / ZIEL) ** 2) / 2 / .42 ** 2), NACHT = 14 * 86400, BAND = 2e6, streu = (f, n) => 1000 * himmel(f) / sqrt(BAND * NACHT * max(.02, n)), GENUG = 36, FV = 10, FB = 44;
