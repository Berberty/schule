// Das Bild: Mondboden mit dem Seismometer und dem Unterteil der Mondfähre, oder der Mond als Kugel. Darüber eine zweite Fläche für alles Gezeichnete.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner } from './buehne.js';
import { Boden, SONNE, HOCH, wuerfel } from '../mondlandung/gelaende.js?2';
import { Faehre, umwelt } from '../mondlandung/faehre.js';
import { Geraet } from './geraet.js';
import { Kugel } from './kugel.js';
const { sin, cos, min, max, hypot, exp, PI, tan } = Math, V = (x, y, z) => new T.Vector3(x, y, z), GR = PI / 180, misch = (a, b, t) => a + (b - a) * t;
export const OX = 455, OZ = 0, FAEHRE = [434, -46];
const zz = wuerfel(31), felsen = []; for (let i = 0; i < 700 && felsen.length < 90; i++) { const x = OX + (zz() - .5) * 150, z = -28 + (zz() - .5) * 130, r = .16 * (1 - zz() * .98) ** -.55; if (r > 1.3 || hypot(x - OX, z - OZ) < 5 + r * 5 || hypot(x - FAEHRE[0] - 3, z - FAEHRE[1]) < 10 + r || felsen.some(f => hypot(f[0] - x, f[1] - z) < f[2] + r + .2)) continue; felsen.push([x, z, r]); }
const PLAN = { ohne: (x, z, r) => hypot(x - OX, z - OZ) < 6 + r * 1.9 || hypot(x - FAEHRE[0], z - FAEHRE[1]) < 8 + r * 1.5, krater: [[441, -14, 3.6, .22, .45], [470, -22, 6, .22, .4], [462, -9, 1.5, .2, .4], [449, 7, 2, .2, .5], [478, -48, 9, .24, .35], [414, -24, 7, .2, .5], [448, -70, 12, .22, .5]], felsen, schatten: [380, -120, 210], fein: [OX, -18, 90, 210] };
// Was sich in der Folie spiegelt: heller Boden, schwarzer Himmel mit einem Hauch von Streulicht, die tief stehende Sonne
function spiegel(r) { const s = new T.Scene(); s.add(new T.Mesh(new T.SphereGeometry(50, 64, 48), new T.ShaderMaterial({ side: T.BackSide, uniforms: { so: { value: SONNE } }, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 d; uniform vec3 so; void main(){ vec3 n = normalize(d); float b = smoothstep(.16, -.16, n.y), l = max(0., dot(n, so)); vec3 c = vec3(1., .96, .9) * b * (.3 + .75 * exp(n.y * 3.)) + vec3(.42, .42, .44) * (1. - b) * exp(-max(0., n.y) * 2.6) + vec3(1., .95, .86) * (9. * smoothstep(.95, .985, l) + .9 * pow(l, 6.)); gl_FragColor = vec4(c, 1.); }' }))); const p = new T.PMREMGenerator(r), t = p.fromScene(s, 0, .1, 100).texture; p.dispose(); return t; }
export class Szene {
  constructor(gl, ueber) {
    const r = this.r = zeichner(gl), s = this.s = new T.Scene(); r.localClippingEnabled = true; this.ue = ueber; this.o = ueber.getContext('2d'); s.background = new T.Color('#000'); s.environment = umwelt(r); this.k = new T.PerspectiveCamera(40, 1, .1, 30000); r.domElement.addEventListener('webglcontextrestored', () => { s.environment = umwelt(r); const n = spiegel(r); this.g.g.traverse(e => { if (e.material?.envMap) e.material.envMap = n; }); setTimeout(() => dispatchEvent(new Event('resize'))); });
    const b = this.b = new Boden(s, min(8, r.capabilities.getMaxAnisotropy()), PLAN); this.y0 = b.grund(OX, OZ);
    // Unterteil der Fähre: oben gekappt, denn die Oberstufe ist ja die, die abstürzt
    const fa = new Faehre(); this.g = new Geraet(b.grund, OX, OZ, spiegel(r), fa.st.gold.normalMap); s.add(this.g.g); const fy = b.grund(...FAEHRE) + .02; fa.g.position.set(FAEHRE[0], fy, FAEHRE[1]); fa.g.rotation.y = -.7; fa.haltung(0, 0); const kappe = new T.Plane(V(0, -1, 0), fy + 3.16); for (const k in fa.st) { fa.st[k].clippingPlanes = [kappe]; } fa.g.traverse(e => { e.castShadow = e.receiveShadow = false; }); s.add(fa.g); this.langschatten(...FAEHRE, 4.4, 4, 3.2);
    const l = this.l = new T.DirectionalLight('#fff3e2', 5.4); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -2.6, right: 2.6, top: 1.9, bottom: -1.9, near: 1, far: 1500 }); l.shadow.bias = -.00002; l.shadow.normalBias = .006; l.target.position.set(OX + .9, this.y0, OZ - .7); l.position.copy(l.target.position).addScaledVector(SONNE, 20); s.add(l, l.target);
    this.kugel = new Kugel(r); this.cam = null; this.dreh = this.neig = 0; this.dicht = min(2, devicePixelRatio || 1); this.still = false; this.mitte = [0, 0, 1];
  }
  langschatten(x, z, breit, oben, hoch) { const L = hoch / tan(HOCH), p = [], n = 24, ix = []; for (let i = 0; i <= n; i++) { const u = i / n, b = misch(breit, oben, min(1, u * 2.2)) / 2, X = x + u * L; for (const q of [-1, 1]) p.push(X, this.b.grund(X, z + q * b) + .04, z + q * b); if (i < n) ix.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#030303', transparent: true, opacity: .93, side: T.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.frustumCulled = false; this.s.add(m); }
  groesse(w, h) { this.r.setPixelRatio(this.dicht); this.r.setSize(w, h, false); const q = min(2, devicePixelRatio || 1); this.ue.width = w * q; this.ue.height = h * q; this.q = q; this.w = w; this.h = h; }
  blick(dx, dy) { this.dreh -= dx * .006; this.neig = min(.7, max(-.12, this.neig + dy * .004)); }
  // Kugel: Mitte und Radius in Bildpunkten, damit Finger und Kreise zusammenpassen
  lage(F, r, oben = .5) { const f = 24 * GR, d = this.h / 2 / tan(f / 2) / r; return { f: 24, d: hypot(d, 1), x: F.x + F.w / 2, y: F.y + F.h * oben }; }
  male(e, dt) {
    const W = this.w, H = this.h, k = this.k, F = e.F; if (this.still) return; if (e.welt === 'blatt') { this.r.setClearColor('#04060d', 1); this.r.setRenderTarget(null); this.r.clear(); }
    else if (e.welt === 'boden') {
      const c = e.kam, eng = max(.42, min(1.25, min(F.w / 330, F.h / 300))), d = c.d / eng, a = c.az * GR + this.dreh, el = c.el * GR + this.neig, K = [OX + c.x + d * cos(el) * sin(a), this.y0 + c.y + d * sin(el), OZ + d * cos(el) * cos(a), OX + c.x, this.y0 + c.y, OZ, F.x + F.w / 2, F.y + F.h * (c.oben ?? .5)]; if (!this.cam) this.cam = [...K]; const C = this.cam; K.forEach((v, i) => C[i] += (v - C[i]) * (1 - exp(-dt * 3))); k.fov = 40; k.aspect = W / H; k.position.set(C[0], max(C[1], this.b.grund(C[0], C[2]) + .25), C[2]); k.lookAt(C[3], C[4], C[5]); k.setViewOffset(W, H, W / 2 - C[6], H / 2 - C[7], W, H); k.updateMatrixWorld();
      const u = this.b.u, l = this.l; if (!u.sm.value) { this.r.render(this.s, k); u.sm.value = l.shadow.map.texture; } l.updateMatrixWorld(); l.target.updateMatrixWorld(); l.shadow.updateMatrices(l); u.smM.value.copy(l.shadow.matrix); u.smW.value.set(5.2, 1499, 1); this.r.render(this.s, k);
    } else {
      const q = this.kugel, L = this.lage(F, e.radius); k.fov = L.f; k.aspect = W / H; const a = (e.seite || 0) + (e.frei ? this.dreh : 0), el = e.hoehe || 0; k.position.set(L.d * cos(el) * cos(a), L.d * sin(el), L.d * cos(el) * sin(a)); k.lookAt(0, 0, 0); k.setViewOffset(W, H, W / 2 - L.x, H / 2 - L.y, W, H); k.updateMatrixWorld(); q.sonne.position.copy(k.position).normalize().add(V(-sin(a), 0, cos(a)).multiplyScalar(-.75)).add(V(0, .55, 0)); this.r.render(q.s, k);
    }
    const c = this.o; c.setTransform(this.q, 0, 0, this.q, 0, 0); c.clearRect(0, 0, W, H); if (e.drueber) e.drueber(c);
  }
  punkt(x, y, z) { const v = V(x, y, z).project(this.k); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h, v.z]; }
  // Wo trifft der Finger die Kugel? Daneben gilt der nächste Punkt am Rand
  treffe(x, y) { const o = this.k.position, d = V(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.k).sub(o).normalize(), b = o.dot(d), c = o.lengthSq() - 1, w = b * b - c; return w > 0 ? o.clone().addScaledVector(d, -b - Math.sqrt(w)).normalize() : o.clone().addScaledVector(d, -b).normalize(); }
}
