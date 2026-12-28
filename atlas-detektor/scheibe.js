// Querschnitt durch die Mitte, von vorn am Strahl entlang gesehen. Gebaut in echten Metern, der Schattierer dehnt das Innere (teile.js, DEHNUNG).
import * as T from '../saturn-v/lib/three.module.min.js';
import { Haufen, schnitt, G, V } from './teile.js';
const { PI, sin, cos } = Math, R = 2 * PI;
export class Scheibe {
  constructor(eltern) {
    const o = this.o = new T.Group(); eltern.add(o); const zu = (h, p) => { const e = h.fertig(schnitt(new T.MeshStandardMaterial({ side: T.DoubleSide, ...p }), 'scheibe'), false); o.add(e); return e; };
    const grund = new Haufen(), metall = new Haufen(), matt = new Haufen();
    grund.keil(.0, 1.1, 0, R, -.5, -.42, '#0d2036', 128).keil(1.1, 1.38, 0, R, -.5, -.42, '#1a2230', 128).keil(1.38, 2.02, 0, R, -.5, -.4, '#1d1540', 128).keil(2.02, 2.28, 0, R, -.5, -.42, '#1a2230', 128).keil(2.28, 4.25, 0, R, -.5, -.4, '#29211f', 128); for (const [a, b] of [[4.25, 5], [5, 6.2], [6.2, 7.5], [7.5, 8.8], [8.8, 10.6], [10.6, 10.9]]) grund.keil(a, b, 0, R, -.5, -.44, '#0c1a20', 128);
    metall.keil(.022, .03, 0, R, -.4, .06, '#e6c9a8', 40);
    for (const [r, n] of [[.05, 14], [.09, 22], [.12, 38]]) for (let i = 0; i < n; i++) matt.keil(r - .0022, r + .0022, (i + .06) / n * R, (i + .94) / n * R, -.4, .02, '#79c6ff'); for (const [r, n] of [[.3, 32], [.37, 40], [.44, 48], [.51, 56]]) for (let i = 0; i < n; i++) matt.keil(r - .008, r + .008, (i + .06) / n * R, (i + .94) / n * R, -.4, 0, '#79c6ff');
    for (let l = 0; l < 13; l++) { const r = .585 + l * .038, n = 60 + l * 5; for (let i = 0; i < n; i++) { const w = (i + (l % 2) / 2) / n * R; matt.keil(r - .009, r + .009, w - .0125 / r, w + .0125 / r, -.4, -.04, l % 3 ? '#3f7fb4' : '#5a9ccf'); } }
    metall.keil(1.14, 1.2, 0, R, -.4, .04, '#e08a55', 128).keil(1.26, 1.31, 0, R, -.4, .04, '#cdd6e2', 128).keil(2.1, 2.2, 0, R, -.4, .04, '#cdd6e2', 128);
    // Blei-Schicht: gefaltete Platten wie eine Ziehharmonika
    const N = 128, F = 8; for (let i = 0; i < N; i++) { const z = k => (k % 2 ? 1 : -1) * .012; for (let k = 0; k < F; k++) { const r0 = 1.42 + k * .075, r1 = r0 + .075, w = i / N * R, d = .0062; const a = w + z(k), b = w + z(k + 1); schraeg(metall, r0, r1, a - d, a + d, b - d, b + d, -.36, .0, i % 2 ? '#a68cf6' : '#8468e0'); } }
    // Stahl-Schicht: 64 Keile, darin Leuchtplatten
    for (let i = 0; i < 64; i++) { const w = i / 64 * R, e = R / 64; metall.keil(4.06, 4.24, w + .004, w + e - .004, -.38, .04, '#a9b4c2'); for (let j = 0; j < 11; j++) { const r = 2.32 + j * .158; metall.keil(r, r + .092, w + .005, w + e - .005, -.38, .0, j % 2 ? '#77818f' : '#69727f'); matt.keil(r + .1, r + .148, w + .007, w + e - .007, -.38, -.03, '#ff8d55'); } }
    // Ringmagnet: Von jeder Spule sieht man hier zwei Schnitte, innen und außen
    for (let i = 0; i < 8; i++) { const w = (22.5 + 45 * i) * G; for (const [a, b, d] of [[5.15, 5.95, .1], [8.9, 9.65, .055]]) { metall.keil(a, b, w - d, w + d, -.4, .05, '#c9d1dc', 2); matt.keil(a + .2, b - .2, w - d * .55, w + d * .55, -.4, .07, '#d9743c', 2); } metall.keil(5.95, 8.9, w - .012, w + .012, -.4, -.1, '#8a95a5'); }
    // Myonkammern: drei Lagen, 16 Felder, je zwei Reihen Röhren
    for (let i = 0; i < 16; i++) { const g = i % 2 === 0, w = i * 22.5 * G; for (const [r, h] of g ? [[4.8, 11.2], [7.1, 10.4], [9.75, 10.6]] : [[4.45, 5.6], [8.05, 6.6], [10.15, 6.4]]) { const H = h * G, n = Math.round(h * r / 8); metall.keil(r - .02, r + .4, w - H, w + H, -.4, -.12, '#2c6d68', 4); metall.keil(r - .05, r, w - H, w + H, -.4, .02, '#bfe6e0', 4).keil(r + .4, r + .45, w - H, w + H, -.4, .02, '#bfe6e0', 4); for (let k = 0; k < 2 * n; k++) for (const q of [.05, .22]) { const a = w - H + (k + .5) * H / n, d = H / n * .36; matt.keil(r + q, r + q + .13, a - d, a + d, -.4, -.02, '#48c9b5'); } } }
    zu(grund, { metalness: .2, roughness: .7 }); zu(metall, { metalness: .8, roughness: .36 }); zu(matt, { metalness: .15, roughness: .42 }); o.visible = false;
  }
}
function schraeg(h, r0, r1, a0, a1, b0, b1, x0, x1, farbe) {                    // Plattenstück zwischen zwei Knicken
  h.f.set(farbe); const { r, g, b } = h.f, P = (x, q, w) => [x, q * sin(w), q * cos(w)], fl = q => { const n = V(...q[1]).sub(V(...q[0])).cross(V(...q[3]).sub(V(...q[0]))).normalize(); for (const i of [0, 1, 2, 0, 2, 3]) { h.p.push(...q[i]); h.n.push(n.x, n.y, n.z); h.u.push(0, 0); h.c.push(r, g, b); } };
  fl([P(x1, r0, a0), P(x1, r1, b0), P(x1, r1, b1), P(x1, r0, a1)]); fl([P(x0, r0, a0), P(x1, r0, a0), P(x1, r1, b0), P(x0, r1, b0)].reverse()); fl([P(x0, r0, a1), P(x1, r0, a1), P(x1, r1, b1), P(x0, r1, b1)]);
}
