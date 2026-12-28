// Bausteine: Stoffe, Studiolicht, runde Körper, Atome und Moleküle, Glasrohre, Weizen. Alles selbst gebaut.
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand, dreher } from './buehne.js';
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
// ---------- Atome und Moleküle ----------
export const FARBEN = { N: '#2f7dff', H: '#f3f6fb', O: '#ff4436', C: '#3b4350', A: '#a58be0' }, RAD = { N: .2, H: .135, O: .19, C: .19, A: .2 };
const nh = 107 * G, wasserstoffe = [0, 1, 2].map(i => [.245 * .94 * cos(i * 2 * PI / 3), -.245 * .34, .245 * .94 * sin(i * 2 * PI / 3)]); void nh;
export const MOL = {                                                             // Orte der Atome, Kugeln überlappen wie in Kalottenmodellen
  N2: [['N', -.135, 0, 0], ['N', .135, 0, 0]], O2: [['O', -.14, 0, 0], ['O', .14, 0, 0]], H2: [['H', -.085, 0, 0], ['H', .085, 0, 0]], Ar: [['A', 0, 0, 0]],
  NH3: [['N', 0, 0, 0], ...wasserstoffe.map(p => ['H', ...p])], CO2: [['C', 0, 0, 0], ['O', -.24, 0, 0], ['O', .24, 0, 0]], H2O: [['O', 0, 0, 0], ['H', -.17, -.13, 0], ['H', .17, -.13, 0]],
  HARN: [['C', 0, 0, 0], ['O', 0, .26, 0], ['N', -.26, -.15, 0], ['N', .26, -.15, 0], ['H', -.45, -.02, 0], ['H', -.28, -.38, 0], ['H', .45, -.02, 0], ['H', .28, -.38, 0]],
};
const M4 = new T.Matrix4(), P3 = V(0, 0, 0), S3 = V(1, 1, 1), Q0 = new T.Quaternion(), HOCH = V(0, 1, 0), D3 = V(0, 0, 0), QS = new T.Quaternion();
export class Atome {                                                            // alle Atome einer Ansicht, jedes Bild neu gesetzt: start(), dann atom() und molekuel(), dann ende()
  constructor(o, zahl = {}) {
    this.e = {}; for (const a in FARBEN) { const n = zahl[a] ?? 400, m = new T.InstancedMesh(new T.SphereGeometry(1, 24, 16), new T.MeshPhysicalMaterial({ color: FARBEN[a], roughness: .26, clearcoat: .7, clearcoatRoughness: .2, emissive: FARBEN[a], emissiveIntensity: a === 'H' ? .06 : .16 }), n); m.frustumCulled = false; m.castShadow = true; m.count = 0; o.add(m); this.e[a] = { m, n: 0, max: n }; }
    this.b = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 10), new T.MeshStandardMaterial({ color: '#dfe8f5', metalness: .6, roughness: .25, emissive: '#9fc4ff', emissiveIntensity: .35 }), 260); this.b.frustumCulled = false; this.b.count = 0; o.add(this.b); this.nb = 0;
  }
  hoefe(o, t, n = 70) { const g = this.hg = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('gr', new T.BufferAttribute(new Float32Array(n), 1)); g.setAttribute('fa', new T.BufferAttribute(new Float32Array(n * 4), 4)); this.hm = new T.ShaderMaterial({ vertexShader: VSP, fragmentShader: FSP, uniforms: { t: { value: t }, s: { value: 1 } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending }); const e = new T.Points(g, this.hm); e.frustumCulled = false; e.renderOrder = 8; o.add(e); this.hn = 0; this.hz = n; return this; }      // grüner Schein hinter jedem Ammoniak, damit man es findet
  hof(p, r, k = 1) { if (!this.hg || this.hn >= this.hz) return; const i = this.hn++; this.hg.attributes.position.setXYZ(i, p.x, p.y, p.z); this.hg.attributes.gr.setX(i, r); this.hg.attributes.fa.setXYZW(i, .1, 1.1, .45, .62 * k); }
  start() { for (const a in this.e) this.e[a].n = 0; this.nb = 0; this.hn = 0; }
  atom(a, x, y, z, s = 1) { const e = this.e[a]; if (e.n >= e.max || s < .002) return; const r = RAD[a] * s; M4.makeScale(r, r, r).setPosition(x, y, z); e.m.setMatrixAt(e.n++, M4); }
  molekuel(art, p, q = Q0, s = 1, dicke = 1) { for (const [a, x, y, z] of MOL[art]) { P3.set(x, y, z).multiplyScalar(s).applyQuaternion(q).add(p); this.atom(a, P3.x, P3.y, P3.z, s * dicke); } }
  stab(a, b, r) { if (this.nb >= 260 || r < .002) return; D3.copy(b).sub(a); const l = D3.length(); if (l < 1e-4) return; QS.setFromUnitVectors(HOCH, D3.divideScalar(l)); P3.copy(a).add(b).multiplyScalar(.5); this.b.setMatrixAt(this.nb++, M4.compose(P3, QS, S3.set(r, l, r))); }
  ende(pk) { if (this.hg) { this.hm.uniforms.s.value = pk; this.hg.setDrawRange(0, this.hn); for (const n of ['position', 'gr', 'fa']) this.hg.attributes[n].needsUpdate = true; } for (const a in this.e) { const e = this.e[a]; e.m.count = e.n; e.m.instanceMatrix.needsUpdate = true; } this.b.count = this.nb; this.b.instanceMatrix.needsUpdate = true; }
}
export const dreh = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z));
// Ein Stickstoff und drei Wasserstoff legen sich aufs Eisen, zerfallen in Atome und gehen als zwei Ammoniak wieder weg. Rückwärts abgespielt ist es der Zerfall.
export class Umbau {
  constructor(ort, frei, weg, s, hoch) {                                         // ort: Stelle auf dem Eisen, frei: [N2, H2, H2, H2] und weg: [NH3, NH3], je {p, q}; s: Größe, hoch: Höhe der Atome über dem Eisen
    const w = (m, i, p, q) => { const [, x, y, z] = MOL[m][i]; return V(x, y, z).multiplyScalar(s).applyQuaternion(q).add(p); }, r = (x, y, z) => V(x, y, z).multiplyScalar(s).add(ort); this.s = s; this.t = 0; this.K = [];
    const seite = [[-.72, .5], [.72, .5], [0, -.75]];                            // hier landen die drei Wasserstoffe
    for (let i = 0; i < 2; i++) { const v = i ? 1 : -1; this.K.push({ a: 'N', k: [w('N2', i, frei[0].p, frei[0].q), r(v * .135, hoch, 0), r(v * .5, hoch - .03, 0), r(v * .52, hoch + .1, 0), w('NH3', 0, weg[i].p, weg[i].q)] }); }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) { const v = i ? 1 : -1, [x, z] = seite[j], ziel = MOL.NH3[1 + j]; this.K.push({ a: 'H', k: [w('H2', i, frei[j + 1].p, frei[j + 1].q), r(x + v * .085, hoch - .05, z), r(v * (.5 + .3 * cos(j * 2.1 + .5)), hoch - .1, .33 * sin(j * 2.1 + .5)), r(v * .52 + ziel[1], hoch + .1 + ziel[2], ziel[3]), w('NH3', 1 + j, weg[i].p, weg[i].q)] }); }
  }
  // t von 0 bis 1. ZEIT: wann welcher Zustand erreicht ist
  stelle(at, t) {
    const Z = Umbau.ZEIT; let i = 0; while (i < 3 && t > Z[i + 1]) i++; const k = glatt(klemm((t - Z[i]) / (Z[i + 1] - Z[i]))); this.o ||= this.K.map(() => V(0, 0, 0)); this.K.forEach((q, j) => { const o = this.o[j].lerpVectors(q.k[i], q.k[i + 1], k); at.atom(q.a, o.x, o.y, o.z, this.s); }); return [i, k];
  }
}
Umbau.ZEIT = [0, .26, .5, .72, 1];

// ---------- Rohre ----------
export function bahn(p, r = .25) {                                               // Weg mit runden Ecken durch die Punkte
  const c = new T.CurvePath(), q = p.map(a => V(...a)); let a = q[0]; for (let i = 1; i < q.length - 1; i++) { const e = q[i], u = q[i - 1].clone().sub(e), v = q[i + 1].clone().sub(e), l = min(r, u.length() / 2.01, v.length() / 2.01), x = e.clone().addScaledVector(u.normalize(), l), y = e.clone().addScaledVector(v.normalize(), l); c.add(new T.LineCurve3(a, x)); c.add(new T.CubicBezierCurve3(x, x.clone().lerp(e, .5523), y.clone().lerp(e, .5523), y)); a = y; } c.add(new T.LineCurve3(a, q[q.length - 1])); return c;
}
export function rohrform(c, r, teile, rund = 16) {                               // Rohr entlang eines Wegs, gleichmäßig unterteilt
  const L = c.getLength(), k = { getPointAt: t => c.getPointAt(t), getPoint: t => c.getPointAt(t), getTangentAt: t => c.getTangentAt(t), computeFrenetFrames: T.Curve.prototype.computeFrenetFrames, getTangent: t => c.getTangentAt(t) }; return new T.TubeGeometry(k, teile || Math.ceil(L / .08), r, rund);
}

// ---------- Weizen ----------
function mische(l) {                                                            // mehrere Formen mit eigener Farbe zu einer zusammenfassen
  let n = 0; l = l.map(([g, f]) => { g = g.index ? g.toNonIndexed() : g; n += g.attributes.position.count; return [g, new T.Color(f)]; }); const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let i = 0;
  for (const [g, f] of l) { P.set(g.attributes.position.array, i * 3); N.set(g.attributes.normal.array, i * 3); for (let j = 0; j < g.attributes.position.count; j++) C.set([f.r, f.g, f.b], (i + j) * 3); i += g.attributes.position.count; } const e = new T.BufferGeometry(); e.setAttribute('position', new T.BufferAttribute(P, 3)); e.setAttribute('normal', new T.BufferAttribute(N, 3)); e.setAttribute('color', new T.BufferAttribute(C, 3)); return e;
}
function blatt(y, w, l, b, fall) {                                               // schmales Blatt, das vom Halm weg steigt und überhängt
  const n = 9, P = [], I = []; for (let i = 0; i <= n; i++) { const k = i / n, x = l * k * (1 - .15 * k), h = y + l * (.95 * k - fall * k * k), d = b * sin(PI * min(1, .12 + k * .88)) ** .7; for (const [v, tief] of [[-1, 0], [0, -.35], [1, 0]]) P.push(x, h + tief * d, v * d); } for (let i = 0; i < n; i++) for (const q of [0, 1]) { const a = i * 3 + q; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g.rotateY(w);
}
export function weizen(fein = 1) {                                              // eine Pflanze, 1 hoch. Zwei Teile: Grünes und Ähre, damit beide eigene Farben annehmen
  const halm = new T.CatmullRomCurve3([V(0, 0, 0), V(.006, .35, .004), V(.012, .7, 0), V(.045, .97, 0)]), g = [[new T.TubeGeometry(halm, 10, .0095, 6), '#dfe8b8']]; for (const [y, w, l, b, f] of [[.06, .3, .34, .017, 1.25], [.2, 2.5, .42, .019, 1.2], [.36, 4.6, .42, .019, 1.15], [.52, 1.2, .36, .017, 1.1]]) g.push([blatt(y, w, l, b, f), '#ffffff']);
  const a = [], n = fein ? 10 : 7; for (let i = 0; i < n; i++) for (const v of fein ? [-1, 1, 0] : [-1, 1]) { const k = i / (n - 1), y = .8 + .19 * k, x = .02 + .035 * k * k, d = v ? .017 : .001; a.push([new T.SphereGeometry(1, 8, 6).scale(.0125 * (1 - .35 * k), .022 * (1 - .25 * k), .0125).rotateZ(-v * .42).translate(x + v * d, y, v ? 0 : (i % 2 ? .012 : -.012)), i % 2 ? '#ffffff' : '#f0e6cc']); if (fein) a.push([new T.ConeGeometry(.0014, .13, 3).translate(0, .065, 0).rotateZ(-v * .3 - .08).rotateX(v ? 0 : .25 * (i % 2 ? 1 : -1)).translate(x + v * d, y + .01, 0), '#fff4d8']); }
  return { gruen: mische(g), aehre: mische(a) };
}
export function brot() {                                                        // runder Laib mit Einschnitten
  const g = new T.SphereGeometry(1, 56, 36), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let h = y > 0 ? y * .68 : y * .3; if (y > .25) for (const c of [-.42, 0, .42]) h -= .05 * Math.exp(-(((x + z * .25 - c) / .055) ** 2)) * klemm((y - .25) * 3); p.setXYZ(i, x, h, z * .86); } g.computeVertexNormals(); const n = p.count, C = new Float32Array(n * 3), a = new T.Color('#a8622a'), b = new T.Color('#dba765'), c = new T.Color();
  for (let i = 0; i < n; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i) / .86; let k = .2 * klemm(1 - abs(y) * 3); for (const q of [-.42, 0, .42]) if (y > .15) k = max(k, Math.exp(-(((x + z * .25 - q) / .075) ** 2))); c.lerpColors(a, b, k); C.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new T.BufferAttribute(C, 3)); return g;
}
// ---------- weiche Punkte: Leuchten, Dunst ----------
export class Schwarm {                                                                 // Flammen, Rauch, Dampf: weiche Punkte, die aufsteigen, wachsen und vergehen
  constructor(n, hell, o, t) { this.n = n; this.i = 0; this.d = Array.from({ length: n }, () => ({ l: 1, v: V(0, 0, 0), p: V(0, -99, 0), z: 1, g0: 0, g1: 0, f: null })); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('gr', new T.BufferAttribute(new Float32Array(n), 1)); g.setAttribute('fa', new T.BufferAttribute(new Float32Array(n * 4), 4)); this.m = new T.ShaderMaterial({ vertexShader: VSP, fragmentShader: FSP, uniforms: { t: { value: t }, s: { value: 1 } }, transparent: true, depthWrite: false, blending: hell ? T.AdditiveBlending : T.NormalBlending }); const e = new T.Points(g, this.m); e.frustumCulled = false; e.renderOrder = hell ? 9 : 8; o.add(e); }
  neu(x, y, z, vx, vy, vz, dauer, g0, g1, f) { const q = this.d[this.i = (this.i + 1) % this.n]; q.p.set(x, y, z); q.v.set(vx, vy, vz); q.l = 0; q.z = dauer; q.g0 = g0; q.g1 = g1; q.f = f; }
  leer() { for (const q of this.d) q.l = 1; }
  stell(dt, s) { const P = this.g.attributes.position, G_ = this.g.attributes.gr, F = this.g.attributes.fa; this.m.uniforms.s.value = s; this.d.forEach((q, i) => { if (q.l < 1) { q.l = min(1, q.l + dt / q.z); q.p.addScaledVector(q.v, dt); } if (q.l >= 1) { G_.setX(i, 0); F.setW(i, 0); return; } P.setXYZ(i, q.p.x, q.p.y, q.p.z); G_.setX(i, q.g0 + (q.g1 - q.g0) * q.l); const [r, g, b, a] = q.f(q.l); F.setXYZW(i, r, g, b, a); }); P.needsUpdate = G_.needsUpdate = F.needsUpdate = true; }
}
