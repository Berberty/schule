// Das Herz von außen, massiv als Abstandsfeld (1 Einheit = 1 cm, Ursprung in der Herzmitte, y nach oben, z nach vorn, +x linke Körperseite), rund 12 cm lang wie eine Faust.
// Maße und Lage nach Lehrbuchwissen: Spitze nach links vorn unten, rechte Kammer vorn, linke Kammer links hinten, Aorta hinter dem Lungenstamm.
import * as T from '../saturn-v/lib/three.module.min.js';
import { netz, smin, smax, ell, strecke, klemm, misch, glatt, rz } from './netz.js';
const { min, max, abs, hypot, exp, sin, cos, PI, sqrt } = Math;
const kegel = (x, y, z, a, b, ra, rb) => { const u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2], t = klemm(((x - a[0]) * u + (y - a[1]) * v + (z - a[2]) * w) / (u * u + v * v + w * w), 0, 1); return hypot(x - a[0] - u * t, y - a[1] - v * t, z - a[2] - w * t) - misch(ra, rb, t); };
export const SPITZE = [4.6, -5.6, 2.2], BASIS = [.4, .7, -1.0];
const bogen = (P, n) => { const k = new T.CatmullRomCurve3(P.map(p => new T.Vector3(...p))); return Array.from({ length: n + 1 }, (_, i) => k.getPoint(i / n).toArray()); };
const AO = bogen([[-.5, 1.6, -.1], [-1.25, 3.6, .5], [-1.35, 5.5, .2], [-.4, 7.0, -.9], [1.0, 7.2, -2.6], [1.9, 6.1, -4.6], [2.0, 4.2, -6.0], [2.0, 1.6, -6.5]], 26), LU = bogen([[.9, 1.6, 2.2], [1.25, 3.2, 1.7], [1.35, 4.5, .6], [1.1, 5.1, -.7]], 9), LL = bogen([[1.1, 5.0, -.6], [2.6, 5.3, -1.3], [4.2, 5.2, -1.9]], 6), LR = bogen([[1.1, 5.0, -.7], [-.6, 5.0, -1.5], [-2.6, 4.7, -1.6], [-4.3, 4.5, -1.6]], 8);
const OH = [[-3.1, 2.2, -.5], [-3.0, 7.2, -.6]], UH = [[-3.1, -.6, -1.4], [-3.0, -3.6, -1.6]], AB = [[[-1.05, 6.6, -.35], [-1.9, 8.6, -.1]], [[-.1, 7.2, -1.3], [-.1, 9.0, -1.2]], [[.95, 7.3, -2.3], [1.5, 9.0, -2.4]]];
const LV = [[[1.9, 3.0, -3.9], [5.0, 3.8, -4.4]], [[1.9, 1.7, -4.0], [5.0, 1.4, -4.6]], [[-1.2, 3.0, -3.9], [-4.4, 3.5, -4.0]], [[-1.2, 1.7, -4.0], [-4.4, 1.2, -4.2]]];
const zug = (x, y, z, K) => { let d = 99; for (let i = 0; i < K.length - 1; i++) d = min(d, strecke(x, y, z, K[i], K[i + 1])); return d; };
export const kammerL = (x, y, z) => smin(kegel(x, y, z, BASIS, [2.7, -2.5, .5], 3.0, 2.75), kegel(x, y, z, [2.7, -2.5, .5], SPITZE, 2.75, 1.0), .5);
export const kammerR = (x, y, z) => smin(smin(kegel(x, y, z, [-2.0, -1.5, 1.0], [2.9, -4.3, 2.3], 2.15, 1.1), kegel(x, y, z, [-1.4, -1.0, 1.4], [.9, 1.8, 2.1], 2.1, 1.25), 1.2), kegel(x, y, z, [1.5, -2.6, 2.2], [.8, .9, 2.0], 1.3, 1.3), 1.3);
const vorhofR = (x, y, z) => smin(ell(x, y, z, [-3.2, 1.1, -.5], [2.0, 2.8, 2.0]), ell(x, y, z, [-1.9, 2.5, 1.5], [1.5, 1.0, .85]), .7), vorhofL = (x, y, z) => smin(ell(x, y, z, [.3, 2.3, -3.3], [2.8, 1.9, 1.7]), ell(x, y, z, [2.75, 2.5, .0], [1.0, 1.0, 1.7]), .6);
// Gefäße an den Schnittstellen 0,9 cm tief hohl, sonst massiv
const ROHR = [[AO, 1.3], [LU, 1.3], [LL, .95], [LR, .95], [OH, 1.0], [UH, 1.1], ...AB.map((a, i) => [a, [.62, .42, .48][i]]), ...LV.map(a => [a, .68])];
const ENDE = [[AO[26], [0, -1, -.1]], [LL[6], [1, 0, -.3]], [LR[8], [-1, 0, 0]], [OH[1], [0, 1, 0]], [UH[1], [0, -1, 0]], ...AB.map(a => [a[1], [a[1][0] - a[0][0], a[1][1] - a[0][1], a[1][2] - a[0][2]]]), ...LV.map(a => [a[1], [a[1][0] - a[0][0], a[1][1] - a[0][1], a[1][2] - a[0][2]]])].map(([p, n]) => { const l = hypot(...n); return [p, n.map(v => v / l)]; });
function rohre(x, y, z) { let d = 99, h = 99, k = 0; ROHR.forEach(([K, r], i) => { const a = zug(x, y, z, K); if (a - r < d) { d = a - r; k = i; } h = min(h, a - (r - min(.3, r * .42))); }); let e = -99, tief = 99; for (const [p, n] of ENDE) { const q = hypot(x - p[0], y - p[1], z - p[2]); if (q < 1.9) { const s = (x - p[0]) * n[0] + (y - p[1]) * n[1] + (z - p[2]) * n[2] + .05; e = max(e, s); tief = min(tief, -s - .9); } } h = max(h, tief); return [d, h, e, k]; }
export function muskel(x, y, z) { const l = kammerL(x, y, z), r = kammerR(x, y, z), vr = vorhofR(x, y, z), vl = vorhofL(x, y, z); let k = smin(l, r, .28), v = smin(vr, vl, .3); return smin(k, v, .22); }
export function feld(x, y, z) { const m = muskel(x, y, z) + .09 * (rz(x * 1.1, y * 1.1, z * 1.1) - .5), [d, h, e] = rohre(x, y, z); let g = smax(d, e, .1); g = smin(m, g, .3); return max(g, -max(h, -(m + .9))); }
// auf die Oberfläche ziehen: vom Herzinneren nach außen suchen
const KERN = [.6, -.9, 0];
export function auf(x, y, z, hoch = 0) { let a = .2, b = 2.6; const f = t => muskel(KERN[0] + (x - KERN[0]) * t, KERN[1] + (y - KERN[1]) * t, KERN[2] + (z - KERN[2]) * t) - hoch; for (let i = 0; i < 26; i++) { const c = (a + b) / 2; f(c) < 0 ? a = c : b = c; } return new T.Vector3(KERN[0] + (x - KERN[0]) * a, KERN[1] + (y - KERN[1]) * a, KERN[2] + (z - KERN[2]) * a); }
// Kranzgefäße: [Stützpunkte ungefähr, Dicke am Anfang, am Ende]. Radius in cm: Stamm rund 2 mm, vorderer Ast 1,6 mm
export const ADERN = {
  stamm: [[[-.2, 2.3, 1.2], [1.6, 2.2, 1.9], [2.35, 1.5, 1.9]], .21, .19], vorn: [[[2.35, 1.5, 1.9], [2.7, .1, 2.4], [3.1, -1.8, 2.7], [3.6, -3.6, 3.1], [4.4, -5.3, 3.0], [4.7, -6.4, 1.6]], .18, .07],
  seit: [[[2.35, 1.5, 1.9], [3.4, 1.2, .8], [4.0, .9, -.9], [3.4, .4, -3.2], [1.8, 0, -4.2]], .16, .08], rechts: [[[-.9, 2.1, 1.2], [-1.6, 1.3, 2.5], [-2.9, .2, 2.4], [-4.1, -1.3, .9], [-3.3, -2.1, -1.2], [-1.0, -2.2, -2.6], [1.2, -3.6, -2.0], [3.4, -5.3, -.4]], .18, .07],
  d1: [[[2.72, 0, 2.4], [3.7, -1.1, 1.9], [4.7, -2.6, 1.1], [5.2, -4.0, .6]], .1, .04], d2: [[[3.12, -1.9, 2.7], [4.1, -3.0, 2.2], [5.0, -4.4, 1.6]], .08, .03], m1: [[[4.0, .95, -.5], [4.9, -.9, -.6], [5.3, -2.8, -.7], [5.3, -4.5, -.1]], .1, .04], r1: [[[-3.3, -.3, 2.1], [-2.0, -1.9, 3.1], [-.2, -3.3, 3.3], [1.6, -4.4, 3.3]], .09, .035], r2: [[[-1.5, 1.4, 2.5], [-.6, .2, 3.3], [.5, -.7, 3.5]], .07, .03], s1: [[[2.9, -.9, 2.5], [1.8, -1.9, 3.3], [.9, -2.3, 3.5]], .06, .025], s2: [[[3.3, -2.6, 2.8], [2.5, -3.4, 3.3], [1.8, -3.6, 3.4]], .05, .02] };
export const bahn = (P, hoch = .05) => new T.CatmullRomCurve3(new T.CatmullRomCurve3(P.map(p => auf(...p))).getSpacedPoints(36).map(p => auf(p.x, p.y, p.z, hoch)), false, 'centripetal');
const rinne = (() => { let L; return () => L || (L = ['vorn', 'seit', 'rechts', 'stamm'].map(k => bahn(ADERN[k][0]).getSpacedPoints(40).map(p => p.toArray()))); })();
export const naheAder = (x, y, z) => min(...rinne().map(K => zug(x, y, z, K)));
const F = c => new T.Color(c);
export function herzNetz(st = .15) {
  const rot = F('#7c1f1a'), rot2 = F('#98322a'), fett = F('#e0ab52'), fett2 = F('#f0c97c'), ao = F('#dfb5a0'), lu = F('#9a7f97'), ve = F('#5f5a7c'), in_ = F('#4a0d0e'), vor = F('#8f3a35'), c = F(), q = F();
  return netz((x, y, z) => { const d = feld(x, y, z); return d > .6 || d < -.6 ? d : d - .1 * exp(-((naheAder(x, y, z) / .5) ** 2)) ; }, [-5.6, -7.6, -8.2], [6.9, 9.4, 4.6], st, (x, y, z) => { const m = muskel(x, y, z), [d, h, e, k] = rohre(x, y, z); c.copy(rot).lerp(rot2, rz(x * .9, y * .9, z * .9)); const v = min(vorhofR(x, y, z), vorhofL(x, y, z)) - min(kammerL(x, y, z), kammerR(x, y, z)); c.lerp(vor, klemm(.5 - v * 2, 0, 1) * .8);
    const w = .1 + .5 * rz(x * 1.3 + 9, y * 1.3, z * 1.3), a = naheAder(x, y, z), f = max(1 - glatt(klemm((a - w) / .45, 0, 1)), (1 - glatt(klemm((abs(v) - .25) / .5, 0, 1))) * .9); c.lerp(q.copy(fett).lerp(fett2, rz(x * 3, y * 3, z * 3)), f * .92);
    if (d < m - .05) { q.copy(k === 0 || k > 5 && k < 9 ? ao : k < 4 ? lu : k < 6 ? ve : F('#a8565a')); c.lerp(q, klemm((m - d) * 3.2, 0, 1)); } if (h < .03 && m > .1) c.copy(in_); return [c.r, c.g, c.b]; });
}
