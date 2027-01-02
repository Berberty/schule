// Bewegungen der Skulpturen: Sturz (vorab gerechnet, bahn.js), Wackeln und Zittern
import { BAHN } from './bahn.js';
const { sin, min } = Math;
// Lage des Schwerpunkts beim Sturz [x, z, Winkel im Uhrzeigersinn], t in Sekunden. Der Schwerpunkt liegt .22 über der Fußplatte
export const M = .22, DAUER = 2.5; export function fall(n, t) { const B = BAHN[n], f = min(B.length - 1.001, t * 60), i = f | 0, u = f - i; return B[i].map((v, k) => (v + (B[i + 1][k] - v) * u) / 1e4); }
// Steht fest: nur ein kurzes Zittern. Wackelt: kippt über die eine Kante, dann über die andere, immer weniger. Gibt den Winkel (im Uhrzeigersinn), gedreht wird um die Kante der Fußplatte
export const zittern = t => t < .5 ? .006 * sin(t * 95) * (1 - t / .5) ** 2 : 0;
export function wippen(t) { let a = .2, s = 1; for (let n = 0; n < 9; n++) { const d = 2.1 * Math.sqrt(a) * .62; if (t < d) { const u = t / d; return s * a * 4 * u * (1 - u); } t -= d; a *= .62; s = -s; } return 0; }
// Messingkugel am Faden: hängt zurückgezogen bereit, schwingt in T Sekunden gegen die Skulptur, prallt ab und wird wieder festgehalten. Fällt die Skulptur, pendelt die Kugel an ihrer Stelle aus. STOSS: Mitte der Kugel bei der Berührung, aus den Umrissen der Bilder gemessen
export const R = .05, LANG = .9, T = .47, WEG = -.33, STOSS = { note: [-.093, .4], rahmen: [-.181, .4], zucker: [-.113, .35], frage: [-.158, .38], gitter: [-.187, .4], anker: [-.153, .385] };
export function kugel(n, art, t) { const [x0, z0] = STOSS[n], a = x0 - WEG, o = Math.PI / 2 / T; let x = WEG; if (t >= 0) { const s = t - T; x = s < 0 ? x0 - a * Math.cos(o * t) : art === 'faellt' ? x0 + a * .45 * Math.exp(-s * .7) * sin(o * s) : x0 - a * sin(min(Math.PI / 2, o * s)); } return [x, z0 + LANG - Math.sqrt(LANG * LANG - (x - x0) ** 2), x0, z0 + LANG]; }
