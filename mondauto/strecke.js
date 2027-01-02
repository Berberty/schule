// Die Strecken: Bremsbahn mit Kraterrand dahinter, Kurve aus Flaggen, Steine ringsum. Gefahren wird zuerst nach Norden (−z), die Sonne steht links im Osten.
import { wuerfel } from '../mondlandung/gelaende.js?2';
import { G, MU } from './physik.js';
const { hypot, abs, atan2, PI, min, max, sqrt } = Math;
export const FAEHRE = [474, -57], BREIT = 3.4, EDGE = 2.3, BAHN = 455, FELD = [480, -15, 150], KRATER = { x: BAHN, z: -77, r: 14 }, ZIEL = [45.5, 51.5], KURVE = { x0: 490, z0: 32, z1: 8, r: 12, x1: 518 }, GRENZE = sqrt(MU * G * KURVE.r);
// Abstand zur Mittellinie der Kurve und Weg entlang der Linie
export function spur(x, z) { const K = KURVE, cx = K.x0 + K.r, cz = K.z1; if (z > cz) return { d: x - K.x0, u: K.z0 - z }; if (x > cx) return { d: z - (cz - K.r), u: K.z0 - cz + K.r * PI / 2 + x - cx }; const w = atan2(cz - z, cx - x); return { d: K.r - hypot(x - cx, z - cz), u: K.z0 - cz + K.r * w }; }

export const linie = u => { const K = KURVE, a = K.z0 - K.z1, b = a + K.r * PI / 2; if (u < a) return [K.x0, K.z0 - u, 1, 0]; if (u > b) return [K.x0 + K.r + u - b, K.z1 - K.r, 0, 1]; const w = (u - a) / K.r; return [K.x0 + K.r - K.r * Math.cos(w), K.z1 - K.r * Math.sin(w), Math.cos(w), Math.sin(w)]; }, LANG = KURVE.z0 - KURVE.z1 + KURVE.r * PI / 2 + KURVE.x1 - KURVE.x0 - KURVE.r;
export const TORE = Array.from({ length: 22 }, (_, i) => { const [x, z, nx, nz] = linie((i >> 1) * LANG / 10), q = i % 2 ? 1 : -1; return [x + nx * BREIT * q, z + nz * BREIT * q]; });      // Flaggen der Kurve
const nahBahn = (x, z, r) => abs(x - BAHN) < 7 + r && z < 30 + r && z > -66 - r || abs(x - KURVE.x0) < 7 + r && z < 44 + r && z > -12 - r || x > KURVE.x0 - 4 - r && x < 530 + r && z > -14 - r && z < 12 + r;
const zz = wuerfel(88), felsen = []; for (let i = 0; i < 900 && felsen.length < 120; i++) { const x = FELD[0] + (zz() - .5) * 170, z = FELD[1] + (zz() - .5) * 170, r = .28 * (1 - zz() * .97) ** -.5; if (r > 1.5 || hypot(x - FAEHRE[0] - 4, z - FAEHRE[1]) < 11 + r || nahBahn(x, z, r + 1.2) || hypot(x - KRATER.x, z - KRATER.z) < 9) continue; if (!felsen.some(f => hypot(f[0] - x, f[1] - z) < f[2] + r + .3)) felsen.push([x, z, r]); }
for (const [x, z, r] of [[442, -66, .9], [468, -69, 1.2], [437, -84, 1.1], [471, -86, .8], [463, -93, 1.4], [446, -94, .7]]) felsen.push([x, z, r]);
export const PLAN = { ohne: (x, z, r) => nahBahn(x, z, r * 1.9), krater: [[KRATER.x, KRATER.z, KRATER.r, .3, .22], [418, 18, 9, .22, .5], [530, -48, 11, .2, .5], [432, 40, 4, .2, .6], [505, 48, 5, .2, .6], [522, 34, 3.4, .22, .5], [472, 6, 3, .2, .6], [476, -34, 4, .2, .6], [508, -36, 3, .22, .5], [424, -30, 5, .2, .6]], felsen, schatten: [380, -120, 210], fein: [FELD[0], FELD[1], FELD[2], 230] };
