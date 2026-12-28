// Bausteine aus der Düngemittelfabrik (Stoffe, Studiolicht, runde Körper, Rohre, weiche Punkte), dazu Kugeln in jeder Farbe, Strömungspfeile und aufgeschnittene Behälter.
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand, dreher as drehform } from './buehne.js';
const { sin, cos, min, max, abs, PI, floor, hypot, sqrt } = Math, G = PI / 180;
export const V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = x => max(0, min(1, x));
let saat = 7; export const saee = n => { saat = n; }; export const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;      // immer dasselbe Bild
export const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const kasten = (b, h, t) => new T.BoxGeometry(b, h, t);
export function umriss(b, t, r) { const s = new T.Shape(), x = b / 2, z = t / 2; r = min(r, x, z); s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.absarc(x - r, -z + r, r, -PI / 2, 0); s.lineTo(x, z - r); s.absarc(x - r, z - r, r, 0, PI / 2); s.lineTo(-x + r, z); s.absarc(-x + r, z - r, r, PI / 2, PI); s.lineTo(-x, -z + r); s.absarc(-x + r, -z + r, r, PI, PI * 1.5); return s; }
export function platte(b, t, h, r = .1, f = .02, loch) {                               // Kasten mit runden Ecken und Fase, unten auf Null. loch: [Breite, Tiefe, Radius] oder Radius
  const s = umriss(b - 2 * f, t - 2 * f, max(.001, r - f)); if (loch) { if (Array.isArray(loch)) s.holes.push(new T.Path(umriss(loch[0], loch[1], loch[2]).getPoints(10).reverse())); else { const l = new T.Path(); l.absarc(0, 0, loch, 0, 2 * PI, true); s.holes.push(l); } }
  return new T.ExtrudeGeometry(s, { depth: h - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 3, curveSegments: loch ? 40 : 8 }).rotateX(-PI / 2).translate(0, f, 0);
}
// Studio: große weiche Leuchtflächen vor Schwarz. Metall bekommt dadurch klare Lichtkanten und tiefe Schatten
export function spiegelung(r, szene) {
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(kasten(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#34435c', .75, 0, 0, 0, 44, 30, 44); k('#10151f', .5, 0, -9, 0, 40, .4, 40); k('#f4f8ff', 9, -5, 13, 3, 9, .4, 14); k('#f4f8ff', 5, 9, 13, -4, 4, .4, 18); k('#ffffff', 8, -17, 3, 9, .5, 13, 5); k('#ffffff', 4, 15, 4, 13, 4, 14, .5); k('#a9ccff', 5, 19, 2, -7, .5, 13, 3); k('#a9ccff', 4, -15, 2, -15, 5, 14, .5); k('#dfeaff', 2.6, 10, -5, 18, 9, 10, .5); k('#f2f6ff', 1.5, 1, 4, 20.500, 7, 9, .5); k('#c4d8ff', 1.8, -10, -5, 19, 6, 8, .5); k('#eaf2ff', 2.8, -13, 12, -16, 15, 7, .5); k('#eaf2ff', 1.7, 3, 13.5, -10, 16, .4, 7);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .012, .1, 60).texture; szene.environment = t; p.dispose();
}
export const hdr = (f, k) => new T.Color(f).multiplyScalar(k), std = o => new T.MeshStandardMaterial(o), leucht = (f, k = 3) => new T.MeshBasicMaterial({ color: hdr(f, k) }), glas = (o, c = '#cfe4ff') => new T.MeshPhysicalMaterial({ color: c, roughness: .03, transparent: true, opacity: o, envMapIntensity: 1.1, side: T.DoubleSide, depthWrite: false });
export const tex = (w, h, f, wdh, roh) => { const t = new T.CanvasTexture(leinwand(w, h, f)); if (!roh) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (wdh) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...wdh); } return t; };
const rausch = (w, h, lang) => tex(w, h, (g, W, H) => { const d = g.createImageData(W, H); for (let y = 0; y < H; y++) { let v = 128; for (let x = 0; x < W; x++) { v = lang ? v * .9 + (90 + zufall() * 76) * .1 + (zufall() - .5) * 9 : 105 + zufall() * 90; const i = (y * W + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } } g.putImageData(d, 0, 0); }, [1, 1], true);
export function stoffe() {
  const korn = rausch(256, 256, false), strich = rausch(512, 512, true); korn.repeat.set(5, 5); strich.repeat.set(1.2, 1.2);
  return { stahl: std({ color: '#cdd4dc', metalness: 1, roughness: .26, roughnessMap: strich }), nickel: std({ color: '#b9c0c9', metalness: 1, roughness: .5, roughnessMap: strich, bumpMap: strich, bumpScale: .25 }), matt: std({ color: '#7d8794', metalness: 1, roughness: .62, roughnessMap: korn }), schwarz: std({ color: '#0d1015', roughness: .62, metalness: .75, roughnessMap: korn, bumpMap: korn, bumpScale: .12 }), graphit: std({ color: '#1b2028', roughness: .7, metalness: .7, roughnessMap: korn }), klavier: std({ color: '#05070b', roughness: .06, metalness: .4 }), gold: std({ color: '#f0bd62', metalness: 1, roughness: .32 }), zinn: std({ color: '#d7dbe0', metalness: 1, roughness: .35 }), kupfer: std({ color: '#e58a58', metalness: 1, roughness: .34, roughnessMap: korn }), silizium: std({ color: '#46536b', metalness: .85, roughness: .32 }), gummi: std({ color: '#0a0c10', roughness: .75 }), kante: leucht('#d4e6ff', 1.9) };
}
export const VSP = 'attribute float gr;attribute vec4 fa;uniform float s;varying vec4 v;void main(){v=fa;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(400.,gr*s/-p.z);}', FSP = 'uniform sampler2D t;varying vec4 v;void main(){float a=texture2D(t,gl_PointCoord).a;gl_FragColor=vec4(v.rgb,v.a*a);}';
export const weichTex = () => new T.CanvasTexture(leinwand(64, 64, g => { const v = g.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(.45, 'rgba(255,255,255,.5)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 64, 64); }));
export const dreh = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z));
// ---------- Rohre ----------
export function bahn(p, r = .25) {                                               // Weg mit runden Ecken durch die Punkte
  const c = new T.CurvePath(), q = p.map(a => V(...a)); let a = q[0]; for (let i = 1; i < q.length - 1; i++) { const e = q[i], u = q[i - 1].clone().sub(e), v = q[i + 1].clone().sub(e), l = min(r, u.length() / 2.01, v.length() / 2.01), x = e.clone().addScaledVector(u.normalize(), l), y = e.clone().addScaledVector(v.normalize(), l); c.add(new T.LineCurve3(a, x)); c.add(new T.CubicBezierCurve3(x, x.clone().lerp(e, .5523), y.clone().lerp(e, .5523), y)); a = y; } c.add(new T.LineCurve3(a, q[q.length - 1])); return c;
}
export function rohrform(c, r, teile, rund = 16) {                               // Rohr entlang eines Wegs, gleichmäßig unterteilt
  const L = c.getLength(), k = { getPointAt: t => c.getPointAt(t), getPoint: t => c.getPointAt(t), getTangentAt: t => c.getTangentAt(t), computeFrenetFrames: T.Curve.prototype.computeFrenetFrames, getTangent: t => c.getTangentAt(t) }; return new T.TubeGeometry(k, teile || Math.ceil(L / .08), r, rund);
}

// ---------- weiche Punkte: Leuchten, Dunst ----------
export class Schwarm {                                                                 // Flammen, Rauch, Dampf: weiche Punkte, die aufsteigen, wachsen und vergehen
  constructor(n, hell, o, t) { this.n = n; this.i = 0; this.d = Array.from({ length: n }, () => ({ l: 1, v: V(0, 0, 0), p: V(0, -99, 0), z: 1, g0: 0, g1: 0, f: null })); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('gr', new T.BufferAttribute(new Float32Array(n), 1)); g.setAttribute('fa', new T.BufferAttribute(new Float32Array(n * 4), 4)); this.m = new T.ShaderMaterial({ vertexShader: VSP, fragmentShader: FSP, uniforms: { t: { value: t }, s: { value: 1 } }, transparent: true, depthWrite: false, blending: hell ? T.AdditiveBlending : T.NormalBlending }); const e = new T.Points(g, this.m); e.frustumCulled = false; e.renderOrder = hell ? 9 : 8; o.add(e); }
  neu(x, y, z, vx, vy, vz, dauer, g0, g1, f) { const q = this.d[this.i = (this.i + 1) % this.n]; q.p.set(x, y, z); q.v.set(vx, vy, vz); q.l = 0; q.z = dauer; q.g0 = g0; q.g1 = g1; q.f = f; }
  leer() { for (const q of this.d) q.l = 1; }
  stell(dt, s) { const P = this.g.attributes.position, G_ = this.g.attributes.gr, F = this.g.attributes.fa; this.m.uniforms.s.value = s; this.d.forEach((q, i) => { if (q.l < 1) { q.l = min(1, q.l + dt / q.z); q.p.addScaledVector(q.v, dt); } if (q.l >= 1) { G_.setX(i, 0); F.setW(i, 0); return; } P.setXYZ(i, q.p.x, q.p.y, q.p.z); G_.setX(i, q.g0 + (q.g1 - q.g0) * q.l); const [r, g, b, a] = q.f(q.l); F.setXYZW(i, r, g, b, a); }); P.needsUpdate = G_.needsUpdate = F.needsUpdate = true; }
}

// ---------- Kugeln in jeder Farbe: Protonen, Neutronen, Atome, Tropfen. start(), k(...), ende() in jedem Bild ----------
const M4 = new T.Matrix4(), F4 = new T.Color(), FA = new Map(), Q4 = new T.Quaternion(), S4 = V(1, 1, 1), P4 = V(0, 0, 0), H4 = V(0, 1, 0);
export const farbe = f => { let c = FA.get(f); if (!c) FA.set(f, c = new T.Color(f)); return c; };
export class Kugeln {
  constructor(o, n, { hell = false, fein = 20, rau = .3 } = {}) { const g = new T.SphereGeometry(1, fein, Math.round(fein * .7)); this.max = n; this.m = new T.InstancedMesh(g, hell ? new T.MeshBasicMaterial() : new T.MeshPhysicalMaterial({ roughness: rau, clearcoat: .6, clearcoatRoughness: .25 }), n); this.m.frustumCulled = false; this.m.castShadow = !hell; this.m.receiveShadow = !hell; this.m.setColorAt(0, F4); this.m.count = 0; o.add(this.m); this.n = 0; }
  start() { this.n = 0; }
  k(x, y, z, r, f) { if (this.n >= this.max || r < .002) return; M4.makeScale(r, r, r).setPosition(x, y, z); this.m.setMatrixAt(this.n, M4); this.m.setColorAt(this.n++, f.isColor ? f : farbe(f)); }
  wasser(x, y, z, r, w, f = '#ff5648', h = '#eef4ff') { const c = cos(w), s = sin(w); this.k(x, y, z, r, f); this.k(x + r * (.75 * c - .62 * s), y + r * (.75 * s + .62 * c), z + r * .25, r * .66, h); this.k(x + r * (-.75 * c - .62 * s), y + r * (-.75 * s + .62 * c), z + r * .25, r * .66, h); }      // H2O: zwei Wasserstoffe im Winkel von rund 105 Grad
  ende() { this.m.count = this.n; this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor.needsUpdate = true; }
}
// Strömung in Rohren: Pfeilspitzen auf einem Weg. w: aus weg(punkte), f(t): Farbe an der Stelle t
export const weg = (p, r = .3) => { const c = bahn(p, r); return { c, L: c.getLength() }; };
export class Strom {
  constructor(o, n, r = .1) { this.m = new T.InstancedMesh(new T.ConeGeometry(r, r * 3, 14), new T.MeshBasicMaterial(), n); this.m.frustumCulled = false; this.max = n; this.m.setColorAt(0, F4); o.add(this.m); this.n = 0; }
  start() { this.n = 0; }
  lauf(w, abstand, stelle, f, s = 1) { const n = Math.max(1, Math.round(w.L / abstand)); for (let i = 0; i < n && this.n < this.max; i++) { const t = (((i + stelle / abstand) / n) % 1 + 1) % 1, k = s * min(1, t * w.L * 4 + .15, (1 - t) * w.L * 4 + .15); Q4.setFromUnitVectors(H4, w.c.getTangentAt(t)); this.m.setMatrixAt(this.n, M4.compose(w.c.getPointAt(t), Q4, S4.set(k, k, k))); this.m.setColorAt(this.n++, f(t)); } }
  ende() { this.m.count = this.n; this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor.needsUpdate = true; }
}
void P4;
// Drehkörper, deren Umriss von oben nach unten läuft, wären nach innen gewendet: umdrehen
export const dreher = (p, n) => { let f = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; f += a[0] * b[1] - b[0] * a[1]; }); return drehform(f < 0 ? [...p].reverse() : p, n); };
// Behälter, vorn aufgeschnitten: hintere Hälfte innen und außen, dazu die Schnittfläche. Umrisse [Radius, Höhe] von unten nach oben. luecken: [Seite, y0, y1] für Stutzen
const teil = (p, a, b) => { const e = []; for (let i = 0; i < p.length; i++) { const q = p[i], v = p[i - 1]; if (v) for (const g of v[1] < q[1] ? [a, b] : [b, a]) if ((v[1] - g) * (q[1] - g) < 0) e.push([v[0] + (q[0] - v[0]) * (g - v[1]) / (q[1] - v[1]), g]); if (q[1] >= a && q[1] <= b) e.push(q); } return e; };
export function schale(m, o, aussen, innen, mat, schnitt, luecken = [], z = 0) {
  const G = new T.Group(); o.add(G); const P = q => q.map(a => new T.Vector2(...a)); for (const q of [aussen, innen]) m(new T.LatheGeometry(P(q), 64, PI / 2, PI), mat, 0, 0, z, G);
  const y0 = min(...aussen.map(a => a[1])), y1 = max(...aussen.map(a => a[1])); for (const s of [-1, 1]) { const l = luecken.filter(a => a[0] === s).sort((a, b) => a[1] - b[1]); let u = y0; for (const [, a, b] of [...l, [s, y1, y1]]) { const A = teil(aussen, u, a), I = teil(innen, u, a).reverse(); if (A.length > 1) { const f = new T.Shape([...A, ...I].map(q => new T.Vector2(q[0] * s, q[1]))); const e = m(new T.ShapeGeometry(f), schnitt, 0, 0, z + .001, G); e.castShadow = false; } u = b; } } return G;
}
