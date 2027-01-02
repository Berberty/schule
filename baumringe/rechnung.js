// Jahrringe vergleichen und Uhren für verschiedene Alter, ohne Grafik (test/rechnung.mjs). Die Ringbreiten sind erfunden, das Verfahren ist echt
let s = 4711; const z = () => (s = (s * 16807) % 2147483647) / 2147483647;
export const VON = 1821, BIS = 1920, WAHR = 1889, LAENGE = 45;                    // Eiche mit bekannten Jahren; Balken: letzter Ring 1889
const wetter = Array.from({ length: BIS - VON + 1 }, z), glatt = wetter.map((w, i) => .22 + .95 * (.78 * w + .22 * (wetter[i - 1] ?? .5)));
export const EICHE = glatt.map(w => w * (.94 + .12 * z())), BALKEN = Array.from({ length: LAENGE }, (_, i) => glatt[WAHR - LAENGE + 1 - VON + i] * .82 * (.86 + .28 * z()) + .03);
/** Gleichläufigkeit: In wie viel Prozent der Jahre werden beide Ringe zugleich breiter oder zugleich schmaler? */
export function gleich(ende) { const a = ende - LAENGE + 1 - VON; let n = 0; for (let i = 1; i < LAENGE; i++) if ((EICHE[a + i] - EICHE[a + i - 1]) * (BALKEN[i] - BALKEN[i - 1]) > 0) n++; return Math.round(100 * n / (LAENGE - 1)); }
export const HALB = 5730, rest = t => 2 ** (-t / HALB);
// Leuchtuhr: Strahlung im Fund in Gray und Strahlung aus dem Boden in Gray je 1000 Jahre (erfundener, üblicher Fall)
export const DOSIS = 30, RATE = 3, UNGENAU = 2, jahre = g => Math.round(g / RATE * 1000 / 100) * 100, hell = g => g / 60;
// Uhren: von, bis (Jahre)
export const UHREN = [['Baumringe', 1, 12500, '#e0a35a'], ['C14', 300, 60000, '#35d6bd'], ['Leuchtuhr', 1000, 400000, '#ffd23a'], ['Kalium-Argon', 100000, 4.6e9, '#b58cff'], ['Uran-Blei', 1e6, 4.6e9, '#ff8a5a']], taugt = (i, t) => t >= UHREN[i][1] && t <= UHREN[i][2];
