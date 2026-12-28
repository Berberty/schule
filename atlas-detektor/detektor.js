// Der Detektor in 3D, in Metern, frei nach den veröffentlichten Maßen gebaut (README.md). Vieles ist vereinfacht: weniger Kammern, keine Kabel, keine Kühlung.
import * as T from '../saturn-v/lib/three.module.min.js';
import { Haufen, schnitt, G, U, V } from './teile.js';
import { leinwand } from './buehne.js';
const { PI, sin, cos, abs, min, max } = Math, R = 2 * PI;
export const TON = { spur: '#4fa8e8', blei: '#8f72e6', stahl: '#e2703f', myon: '#37c9b0' };
const bild = (w, h, f, rx = 1, ry = 1) => { const t = new T.CanvasTexture(leinwand(w, h, f)); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export function stoffeAtlas() {
  // Myonkammer: Aluminiumrohre dicht an dicht in einem Rahmen
  const rohre = bild(256, 256, (g, w, h) => { for (let i = 0; i < 16; i++) { const v = g.createLinearGradient(0, i * 16, 0, i * 16 + 16); v.addColorStop(0, '#6d7681'); v.addColorStop(.35, '#ffffff'); v.addColorStop(1, '#59626d'); g.fillStyle = v; g.fillRect(0, i * 16, w, 16); } g.strokeStyle = '#eef3f8'; g.lineWidth = 16; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#dfe6ee'; g.fillRect(w / 2 - 6, 0, 12, h); g.strokeStyle = '#3b444f'; g.lineWidth = 2; g.strokeRect(14, 14, w - 28, h - 28); });
  const s = o => new T.MeshStandardMaterial({ side: T.DoubleSide, ...o });
  return { rohre, kammer: s({ map: rohre, metalness: .75, roughness: .34 }), metall: s({ metalness: .92, roughness: .3 }), matt: s({ metalness: .35, roughness: .5 }), glanz: s({ metalness: 1, roughness: .16 }), kappe: s({ metalness: .45, roughness: .38 }), leucht: s({ metalness: .1, roughness: .35, emissive: '#ffffff', emissiveIntensity: 0 }) };
}
const klon = (m, art) => schnitt(m.clone(), art);
function tiefenstoff(art) { return schnitt(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }), art + ''); }
export class Detektor {
  constructor(eltern) {
    const o = this.o = new T.Group(); eltern.add(o); const st = stoffeAtlas(), keilTiefe = tiefenstoff('keil'); this.st = st;
    const zu = (h, m, art = 'keil', gruppe = o) => { const e = h.fertig(klon(m, art)); if (art === 'keil') e.customDepthMaterial = keilTiefe; gruppe.add(e); return e; };
    const alu = '#aab6c6', hell = '#d5dde8', dunkel = '#4b5563';
    // Myonkammern im Mittelteil: 16 Felder rundum, drei Lagen
    { const h = new Haufen(), q = new Haufen(); for (let i = 0; i < 16; i++) { const gross = i % 2 === 0, w = i * 22.5 * G; for (const [r, b, xe] of gross ? [[4.95, 1.85, 6.6], [7.05, 2.55, 9.6], [9.45, 3.45, 12.8]] : [[4.5, .85, 6.6], [8.05, 1.75, 9.6], [10.55, 2.15, 12.8]]) { if (!gross && r > 10 && (i === 11 || i === 13)) continue; const n = r < 6 ? 4 : r < 9 ? 5 : 6, l = 2 * xe / (2 * n); for (let k = 0; k < 2 * n; k++) { const x = -xe + l * (k + .5), m = new T.Matrix4().makeRotationX(-w).multiply(new T.Matrix4().makeTranslation(x, 0, r)); h.geo(new T.BoxGeometry(l - .16, b * 1.0, .34), (i + k) % 2 ? '#cfe6e6' : '#bfd9dc', m); if (r > 9) for (const s of [-1, 1]) q.geo(new T.BoxGeometry(l - .1, .09, .5), hell, new T.Matrix4().makeRotationX(-w).multiply(new T.Matrix4().makeTranslation(x, s * b * .5, r))); } } } zu(h, st.kammer); zu(q, st.metall); }
    // Acht Spulen des großen Ringmagneten: gerundete Rahmen, 25 m lang
    { const h = new Haufen(), b = new Haufen(); const rahmen = (s, x, r0, r1, c) => { s.moveTo(-x + c, r0); s.lineTo(x - c, r0); s.absarc(x - c, r0 + c, c, -PI / 2, 0); s.lineTo(x, r1 - c); s.absarc(x - c, r1 - c, c, 0, PI / 2); s.lineTo(-x + c, r1); s.absarc(-x + c, r1 - c, c, PI / 2, PI); s.lineTo(-x, r0 + c); s.absarc(-x + c, r0 + c, c, PI, PI * 1.5); return s; };
      for (let i = 0; i < 8; i++) { const w = (22.5 + 45 * i) * G, S = rahmen(new T.Shape(), 12.65, 4.72, 10.05, 1.35); S.holes.push(rahmen(new T.Path(), 11.55, 5.82, 8.95, .55)); const M = new T.Matrix4().makeRotationX(-w).multiply(new T.Matrix4().makeRotationX(PI / 2)), g = new T.ExtrudeGeometry(S, { depth: .62, bevelEnabled: true, bevelThickness: .16, bevelSize: .16, bevelSegments: 4, curveSegments: 14 }); g.translate(0, 0, -.31); h.geo(g, '#c9d1dc', M);
        for (const x of [-9.2, -6.1, -3.05, 0, 3.05, 6.1, 9.2]) { const m = new T.Matrix4().makeRotationX(-w); b.geo(new T.BoxGeometry(.42, .5, 3.4), '#9aa6b6', m.clone().multiply(new T.Matrix4().makeTranslation(x, 0, 7.4))); for (const r of [5.27, 9.5]) b.geo(new T.BoxGeometry(.2, 1.06, 1.5), '#d9743c', m.clone().multiply(new T.Matrix4().makeTranslation(x, 0, r))); }
        for (const x of [-9.2, -3.05, 3.05, 9.2]) for (const r of [5.6, 9.2]) { const a = w, e = w + 45 * G, P = v => [x, r * sin(v), r * cos(v)]; b.stab(P(a), P(e), .16, '#9aa6b6', 8); } }
      zu(h, st.metall); zu(b, st.metall); }
    // Hadronkalorimeter: 64 Stahlkeile je Ring
    { const h = new Haufen(); for (const [a, b] of [[-2.9, 2.9], [3.55, 6.15], [-6.15, -3.55]]) for (let i = 0; i < 64; i++) { const w = i / 64 * R, d = .06 / 4 * .6; h.keil(2.3, 4.05, w + d, w + R / 64 - d, a, b, i % 2 ? '#8d97a6' : '#7d8797'); h.keil(4.05, 4.25, w + d * 2, w + R / 64 - d * 2, a + .05, b - .05, '#d9743c'); } zu(h, st.metall); }
    // Kühlbehälter: Mitte und Enden
    { const h = new Haufen(); h.keil(2.12, 2.24, 0, R, -3.38, 3.38, hell, 96).keil(1.22, 1.3, 0, R, -3.38, 3.38, hell, 96).keil(1.3, 2.12, 0, R, -3.38, -3.3, hell, 96).keil(1.3, 2.12, 0, R, 3.3, 3.38, hell, 96); for (const s of [1, -1]) { const x = (a, b) => s > 0 ? [a, b] : [-b, -a]; h.keil(2.14, 2.24, 0, R, ...x(3.5, 6.4), hell, 96).keil(.1, 2.14, 0, R, ...x(3.5, 3.56), hell, 96).keil(.1, 2.14, 0, R, ...x(6.32, 6.4), hell, 96); } zu(h, st.metall); }
    // Spurkammer: Lagen aus Sensoren, dahinter dünne Röhrchen. Innere Spule in Kupfer
    { const h = new Haufen(), k = new Haufen(); for (const [r, l, n] of [[.05, .4, 14], [.09, .4, 22], [.12, .4, 38], [.3, .75, 32], [.37, .75, 40], [.44, .75, 48], [.51, .75, 56]]) for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const w = i / n * R, x = -l + j * l / 3; h.keil(r, r + .008, w + .04 * R / n, w + R / n * .93, x + .01, x + l / 3 - .01, (i + j) % 2 ? '#5db4f2' : '#3f8fd4'); }
      for (let i = 0; i < 96; i++) { const w = i / 96 * R; h.keil(.57, 1.07, w + .004, w + R / 96 - .004, -.74, .74, i % 2 ? '#9fc3e2' : '#7fa9cf'); } for (const s of [1, -1]) { for (const x of [.86, .95, 1.1, 1.3, 1.53, 1.8, 2.1, 2.5, 2.72]) h.keil(.29, .55, 0, R, s * x - .012, s * x + .012, '#4c9fe0', 48); for (let i = 0; i < 12; i++) h.keil(.64, 1.03, 0, R, s * (.88 + i * .155) - .045, s * (.88 + i * .155) + .045, i % 2 ? '#9fc3e2' : '#7fa9cf', 64); }
      k.keil(1.13, 1.19, 0, R, -2.65, 2.65, '#e08a55', 96); zu(h, st.matt); zu(k, st.metall); }
    // Endkappen: Ringmagnete, Abschirmung, drei Räder aus Myonkammern
    { const h = new Haufen(), a = new Haufen(); for (const s of [1, -1]) { const x = (p, q) => s > 0 ? [p, q] : [-q, -p];
        for (let i = 0; i < 8; i++) { const w = (22.5 + 45 * i) * G; h.keil(.95, 5.35, w - 13 * G, w + 13 * G, ...x(8, 12.8), '#7f8b9c', 6); h.keil(.95, 4.7, w + 13 * G, w + 32 * G, ...x(8.25, 12.55), '#667182', 4); for (const p of [8.9, 10.4, 11.9]) h.keil(5.35, 5.45, w - 9 * G, w + 9 * G, ...x(p - .16, p + .16), '#d9743c', 4); }
        h.keil(.12, .9, 0, R, ...x(6.9, 13), '#a7713f', 48).keil(.12, 1.25, 0, R, ...x(14.6, 18.6), '#a7713f', 48).keil(.12, .75, 0, R, ...x(18.6, 21), '#a7713f', 48);
        for (const [p, q, r0, r1, n, t] of [[7.15, 7.6, 1.1, 4.4, 16, 2], [13.45, 13.9, 1.8, 11.4, 16, 4], [21.7, 22.15, 4.2, 12.3, 16, 3]]) for (let i = 0; i < n; i++) { const w = (i - .5) / n * R, v = i % 2 ? .22 : 0; for (let j = 0; j < t; j++) { const d = (r1 - r0) / t; a.keil(r0 + d * j + .05, r0 + d * (j + 1) - .05, w + .012, w + R / n - .012, ...x(p + v, q + v), (i + j) % 2 ? '#cfe6e6' : '#b9d6d9'); } h.stab([s * (q + .5), r0 * sin(w), r0 * cos(w)], [s * (q + .5), r1 * sin(w), r1 * cos(w)], .11, alu); const e = w + R / n; h.stab([s * (q + .5), r1 * sin(w), r1 * cos(w)], [s * (q + .5), r1 * sin(e), r1 * cos(e)], .13, alu); } }
      zu(h, st.metall); zu(a, st.kammer); }
    // Strahlrohr, Füße, Boden
    { const h = new Haufen(); h.keil(.03, .042, 0, R, -23, 23, '#e6c9a8', 24); zu(h, st.glanz); const f = new Haufen(), y = this.boden = -12.6; for (const x of [-11.2, -8.4, -5.6, -2.8, 0, 2.8, 5.6, 8.4, 11.2]) for (const s of [1, -1]) { f.stab([x, -8.6, s * 5.3], [x, y, s * 6.6], .3, dunkel, 8); f.quader(x, y + .16, s * 6.6, 1.3, .32, 1.7, dunkel); } for (const s of [1, -1]) { f.quader(0, y + .06, s * 6.6, 46, .12, .5, '#2f3743'); f.quader(0, -8.7, s * 5.2, 24.4, .6, .5, dunkel); for (const x of [13.7, 21.95]) for (const e of [1, -1]) { f.stab([e * x, -(x > 20 ? 11 : 10), s * 4.6], [e * x, y, s * 6.6], .24, dunkel, 8); } } zu(f, st.metall, 'x'); }
    this.geruest(st, zu); this.mensch(); this.kappen(st);
  }
  // Schnittflächen: Jede zeigt dieselbe Hälfte des Längsschnitts. Eine liegt fest, die andere dreht sich beim Öffnen mit.
  kappen(st) {
    const bau = () => { const h = new Haufen(), q = (x0, x1, r0, r1, f, d = .05) => { for (const s of [1, -1]) h.quader(s * (x0 + x1) / 2, 0, (r0 + r1) / 2, x1 - x0, d, r1 - r0, f); };
      for (const r of [.05, .09, .12]) q(0, .4, r, r + .012, '#bfe4ff'); for (const r of [.3, .37, .44, .51]) q(0, .75, r, r + .016, '#bfe4ff'); q(0, 2.75, .045, 1.08, '#16365a', .02); for (let i = 0; i < 12; i++) q(0, .74, .58 + i * .042, .6 + i * .042, '#4fa8e8'); for (const x of [.86, .95, 1.1, 1.3, 1.53, 1.8, 2.1, 2.5, 2.72]) q(x, x + .02, .29, .55, '#bfe4ff'); for (let i = 0; i < 12; i++) q(.84 + i * .155, .93 + i * .155, .64, 1.03, '#4fa8e8'); q(0, 2.65, 1.13, 1.19, '#e08a55', .07);
      q(0, 3.38, 1.22, 2.24, '#c8d2de', .03); q(0, 3.25, 1.42, 1.98, '#2f2459', .06); for (let i = 0; i < 44; i++) q(.03 + i * .0735, .068 + i * .0735, 1.43, 1.97, i % 2 ? '#a58bf5' : '#7d5fdc', .08);
      q(3.5, 6.4, .1, 2.24, '#c8d2de', .03); q(3.62, 4.28, .3, 2.06, '#2f2459', .06); for (let i = 0; i < 9; i++) q(3.65 + i * .07, 3.685 + i * .07, .32, 2.04, i % 2 ? '#a58bf5' : '#7d5fdc', .08); q(4.36, 6.26, .5, 2.04, '#5b2c18', .06); for (let i = 0; i < 22; i++) q(4.38 + i * .085, 4.425 + i * .085, .52, 2.02, '#c96a3e', .08); q(4.6, 6.26, .1, .46, '#c96a3e', .07);
      for (const [a, b] of [[0, 2.9], [3.55, 6.15]]) { q(a, b, 2.3, 4.05, '#59626f', .06); q(a, b, 4.05, 4.25, '#a9b4c2', .08); const n = Math.round((b - a) / .1); for (let i = 0; i < n; i++) for (let j = 0; j < 11; j++) if ((i + j) % 2) q(a + .012 + i * .1, a + .072 + i * .1, 2.36 + j * .153, 2.48 + j * .153, '#ff8d55', .085); }
      return h; };
    this.kappe = [0, 1].map(() => { const e = bau().fertig(schnitt(st.kappe.clone(), 'x')); this.o.add(e); return e; });
  }
  geruest(st, zu) {                                                             // Arbeitsbühnen und Treppen dahinter, sie zeigen die Größe
    const h = new Haufen(), y = this.boden, f = '#6b7686'; for (const z of [-13.6, -15.8]) for (let i = 0; i <= 8; i++) h.stab([-15.2 + i * 3.8, y, z], [-15.2 + i * 3.8, 12.5, z], .09, f, 6);
    for (let e = 0; e < 8; e++) { const Y = y + 3.1 * (e + 1); h.quader(0, Y, -14.7, 30.6, .12, 2.3, '#3b4452'); for (const d of [.55, 1.1]) h.stab([-15.2, Y + d, -13.6], [15.2, Y + d, -13.6], .035, '#d9743c', 5); for (const s of [1, -1]) { const u = e % 2 ? 1 : -1; for (const z of [-14.2, -15.2]) h.stab([s * 13 + u * 1.7, Y - 3.1, z], [s * 13 - u * 1.7, Y, z], .07, f, 5); for (let k = 0; k < 12; k++) h.quader(s * 13 + u * (1.7 - 3.4 * k / 12), Y - 3.1 + 3.1 * k / 12, -14.7, .3, .04, 1, '#8c97a7'); } }
    zu(h, st.metall, 'x');
  }
  mensch() {                                                                    // 1,75 m groß, Helm und Warnweste
    const g = this.person = new T.Group(), s = (c, r = .6) => new T.MeshStandardMaterial({ color: c, roughness: r }), t = (p, m, x = 0, y = 0, z = 0) => { const e = new T.Mesh(new T.LatheGeometry(p.map(q => new T.Vector2(...q)), 28), m); e.position.set(x, y, z); e.castShadow = true; g.add(e); return e; }, hose = s('#22314f'), weste = s('#ff7a2f', .5), haut = s('#c98d68'), helm = s('#f4f6fa', .3), schuh = s('#15181f');
    for (const d of [-1, 1]) { t([[0, 0], [.062, .02], [.07, .3], [.082, .52], [.098, .82], [.05, .87], [0, .87]], hose, d * .098, .04, 0); const f = new T.Mesh(new T.SphereGeometry(.07, 16, 10), schuh); f.scale.set(.85, .7, 1.75); f.position.set(d * .1, .045, .05); g.add(f); const a = t([[0, -.62], [.035, -.6], [.036, -.36], [.05, -.1], [.055, 0], [0, .045]], weste, d * .235, 1.4, 0); a.rotation.z = d * .12; const h = new T.Mesh(new T.SphereGeometry(.045, 12, 10), haut); h.scale.y = 1.4; h.position.set(d * .312, .76, 0); g.add(h); }
    const r = t([[0, .8], [.15, .82], [.165, .9], [.15, 1.08], [.185, 1.3], [.19, 1.38], [.13, 1.45], [.06, 1.48], [0, 1.48]], weste); r.scale.z = .66; const b = t([[.168, 1.02], [.17, 1.03], [.176, 1.08], [.17, 1.085]], helm); b.scale.z = .68; t([[0, 1.44], [.052, 1.45], [.05, 1.56], [0, 1.57]], haut); const k = new T.Mesh(new T.SphereGeometry(.095, 20, 16), haut); k.scale.set(.88, 1.18, 1); k.position.y = 1.625; g.add(k); t([[.135, 1.655], [.14, 1.665], [.11, 1.68], [.105, 1.72], [.075, 1.765], [.03, 1.785], [0, 1.787]], helm);
    g.position.set(-9, this.boden, 13); g.rotation.y = -.5; this.o.add(g);
  }
  stell() { const [a, b] = this.kappe; a.visible = b.visible = U.auf.value > .01; a.rotation.x = -(U.von.value - .001); b.rotation.x = -(U.von.value + U.auf.value + .001); }
}
