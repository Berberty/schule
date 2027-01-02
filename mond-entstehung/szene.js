// Das Bild: glühende Planeten im All, der Steintisch, die aufgeschnittenen Kugeln, der Blick übers Meer. Darüber eine zweite Fläche für alles Gezeichnete.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner } from './buehne.js';
import { wuerfel, G } from './physik.js';
import { flaeche } from './stoss.js';
import { Glut } from './glut.js';
import { Labor } from './labor.js';
import { Kugeln } from './kugeln.js';
import { Meer } from './meer.js';
const ERDE = new URL('../co2-waerme/erde.webp', import.meta.url).href, KARTE = new URL('../mondbeben/mondkarte.webp', import.meta.url).href;
const { min, max, exp, PI, tan, sqrt, cos, sin } = Math, V = (x, y, z) => new T.Vector3(x, y, z), GR = PI / 180;
export const SONNE = V(-.78, -.42, .40).normalize(), PUNKTE = 1400, STAUB = 1600;
// Sterne, frei erfunden
function sterne(s) { const z = wuerfel(12), pos = [], far = [], gr = [], c = new T.Color(); for (let i = 0; i < 2600; i++) { const u = z() * 2 - 1, w = z() * 2 * PI, q = sqrt(1 - u * u), m = (1 - z() * .999) ** -.42, h = min(1, .26 * m); pos.push(q * cos(w) * 900, u * 900, q * sin(w) * 900); c.setHSL(z() < .3 ? .07 : .6, .4 * z(), .8); far.push(c.r * h, c.g * h, c.b * h); gr.push(min(4.2, 1 + .5 * m)); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.setAttribute('color', new T.Float32BufferAttribute(far, 3)); q.setAttribute('gr', new T.Float32BufferAttribute(gr, 1)); const u = { dicht: { value: 1 } }, p = new T.Points(q, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, vertexShader: 'attribute vec3 color; attribute float gr; uniform float dicht; varying vec3 c; void main(){ c = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = gr * dicht; }', fragmentShader: 'varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * smoothstep(1., .25, d) * 1.4, 1.); }' })); p.frustumCulled = false; s.add(p); return u; }
export class Szene {
  constructor(gl, ueber) {
    const r = this.r = zeichner(gl); this.ue = ueber; this.o = ueber.getContext('2d'); this.k = new T.PerspectiveCamera(40, 1, .1, 3000); this.cam = null; this.dreh = this.neig = 0; this.dicht = min(2, devicePixelRatio || 1); this.still = false;
    this.all = new T.Scene(); this.all.background = new T.Color('#010208'); this.h = sterne(this.all); this.glut = new Glut(r, PUNKTE);
    // Staub und Tropfen: winzige glühende Punkte, die nur der Anziehung folgen
    const q = new T.BufferGeometry(); this.sp = new T.BufferAttribute(new Float32Array(STAUB * 3), 3).setUsage(T.DynamicDrawUsage); this.sh = new T.BufferAttribute(new Float32Array(STAUB), 1).setUsage(T.DynamicDrawUsage); q.setAttribute('position', this.sp); q.setAttribute('h', this.sh); this.staub = new T.Points(q, new T.ShaderMaterial({ uniforms: { d: { value: 2 } }, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, vertexShader: 'attribute float h; uniform float d; varying float v; void main(){ v = h; gl_Position = h > .01 ? projectionMatrix * modelViewMatrix * vec4(position, 1.) : vec4(9., 9., 9., 1.); gl_PointSize = (1.1 + 1.6 * h) * d; }', fragmentShader: 'varying float v; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .42 + .3 * v, .14 + .3 * v * v) * smoothstep(1., .2, d) * (.25 + v), 1.); }' })); this.staub.frustumCulled = false; this.sst = new T.Scene(); this.sst.add(this.staub);
    this.labor = new Labor(r); this.kugeln = new Kugeln(r, ERDE, KARTE); this.meer = new Meer(KARTE);
    r.domElement.addEventListener('webglcontextrestored', () => setTimeout(() => dispatchEvent(new Event('resize'))));
  }
  groesse(w, h) { this.r.setPixelRatio(this.dicht); this.r.setSize(w, h, false); const q = min(2, devicePixelRatio || 1); this.ue.width = w * q; this.ue.height = h * q; this.q = q; this.w = w; this.hh = h; this.h.dicht.value = this.dicht; this.staub.material.uniforms.d.value = this.dicht; this.glut.groesse(w, h, this.dicht); }
  blick(dx, dy) { this.dreh = max(-.6, min(.6, this.dreh - dx * .004)); this.neig = min(.5, max(-.5, this.neig + dy * .004)); }
  kamera(e, dt) { const c = e.kam, W = this.w, H = this.hh, F = e.F, k = this.k, fov = c.fov || 40, hv = c.hoch, d = max(hv / 2 / tan(fov * GR / 2), c.breit / 2 / tan(fov * GR / 2) * F.h / F.w), b = c.b + this.neig, a = c.a + this.dreh, Z = V(...c.auf), K = [Z.x + d * cos(b) * sin(a), Z.y - d * cos(b) * cos(a), Z.z + d * sin(b), Z.x, Z.y, Z.z, F.x + F.w / 2, F.y + F.h / 2, 2 * Math.atan(tan(fov * GR / 2) * H / F.h) / GR]; if (!this.cam) this.cam = [...K]; const C = this.cam; K.forEach((v, i) => C[i] += (v - C[i]) * (1 - exp(-dt * (c.zaeh || 2.2)))); k.fov = C[8]; k.aspect = W / H; k.near = .1; k.up.set(0, 0, 1); k.position.set(C[0], C[1], C[2]); k.lookAt(C[3], C[4], C[5]); k.setViewOffset(W, H, W / 2 - C[6], H / 2 - C[7], W, H); k.updateMatrixWorld(); }
  male(e, dt) {
    if (this.still) return; const W = this.w, H = this.hh, r = this.r;
    if (e.welt === 'glut') { this.kamera(e, dt); r.setRenderTarget(null); r.render(this.all, this.k); const a = r.autoClear; r.autoClear = false; if (e.staub) r.render(this.sst, this.k); this.glut.male(this.k, SONNE, { zahl: this.zahl, ...e.glut }); r.autoClear = a; }
    else if (e.welt === 'tisch') { this.labor.kamera(W, H, e.F); r.setRenderTarget(null); r.render(this.labor.s, this.labor.k); }
    else if (e.welt === 'kugeln') { this.kugeln.kamera(W, H, e.F); r.setRenderTarget(null); r.render(this.kugeln.s, this.kugeln.k); }
    else if (e.welt === 'meer') { r.setRenderTarget(null); r.render(this.meer.s, this.meer.k); }
    const c = this.o; c.setTransform(this.q, 0, 0, this.q, 0, 0); c.clearRect(0, 0, W, H); if (e.drueber) e.drueber(c);
  }
  // Brocken des Zusammenstoßes in die Zeichnung füllen. glut: Grundwärme, dreh: Drehung der Erde, nur: wie viele (für die Erde allein)
  fuelle(st, glut, { nur = st.n, dreh = 0, neu = false } = {}) {
    const g = this.glut, c = cos(dreh), s = sin(dreh), { x, y, z, d } = st, X = this.fx ||= new Float64Array(PUNKTE), Y = this.fy ||= new Float64Array(PUNKTE), Z = this.fz ||= new Float64Array(PUNKTE); if (!this.zu) { const w = wuerfel(4); this.zu = Float32Array.from({ length: PUNKTE }, w); }
    for (let i = 0; i < nur; i++) { X[i] = x[i] * c - y[i] * s; Y[i] = x[i] * s + y[i] * c; Z[i] = z[i]; g.pos.setXYZ(i, X[i], Y[i], Z[i]); g.heiss.setX(i, (i >= st.ne && glut > .1 ? glut * .8 : glut) + .62 * sqrt(st.heiss[i])); } flaeche(nur, X, Y, Z, d * 1.5, g.norm.array, neu ? 1 : .35); if (neu || this.voll !== st) { this.voll = st; for (let i = 0; i < nur; i++) { g.gr.setX(i, d * (1.05 + .36 * this.zu[i])); g.art.setXYZ(i, st.art[i] & 1, st.art[i] > 1 ? 1 : 0, this.zu[i]); g.stoff.setXYZ(i, st.start[0][i] - (i >= st.ne ? 27 : 0), st.start[1][i], st.start[2][i]); } g.neu(['gr', 'art', 'stoff']); } g.neu(); this.zahl = nur;
  }
  // Dahinter die Körner des Brockens auf seiner Bahn
  koerner(br, ab, phi, glut) { const g = this.glut, n = br.n, X = this.kx ||= new Float64Array(n), Y = this.ky ||= new Float64Array(n); for (let i = 0; i < n; i++) { const r = br.a + br.x[i], w = phi + br.y[i] / br.a; X[i] = r * cos(w); Y[i] = r * sin(w); g.pos.setXYZ(ab + i, X[i], Y[i], br.z[i]); g.heiss.setX(ab + i, glut + .12 * this.zu[i]); g.gr.setX(ab + i, br.d * (1.05 + .4 * this.zu[i])); g.art.setXYZ(ab + i, 0, 1, this.zu[i]); if (!this.ks) g.stoff.setXYZ(ab + i, br.x[i] * 1.6 + 5, br.y[i] * 1.6, br.z[i] * 1.6); } this.ks = true; flaeche(n, X, Y, br.z, br.d * 1.5, g.norm.array, .35, ab); g.neu(['gr', 'art', 'stoff']); g.neu(); this.voll = br; this.zahl = ab + n; }
  // Staub: löst sich von heißen Brocken, fällt zurück oder kreist, verblasst
  staubNeu() { this.sh.array.fill(0); this.sh.needsUpdate = true; this.sv ||= new Float32Array(STAUB * 3); this.si = 0; this.sz ||= wuerfel(9); }
  staeube(st, mitte, tempo, dt) {
    const p = this.sp.array, h = this.sh.array, v = this.sv, z = this.sz; for (let k = 0; k < STAUB; k++) { if (h[k] < .01) continue; const o = 3 * k, a = p[o] - mitte[0], b = p[o + 1] - mitte[1], c = p[o + 2] - mitte[2], r2 = a * a + b * b + c * c, f = -G / (r2 * sqrt(r2)) * dt; if (r2 < 1.1) { h[k] = 0; continue; } v[o] += a * f; v[o + 1] += b * f; v[o + 2] += c * f; p[o] += v[o] * dt; p[o + 1] += v[o + 1] * dt; p[o + 2] += v[o + 2] * dt; h[k] *= 1 - min(.5, dt * .16); }
    if (dt > 0) for (let i = 0; i < st.n; i++) { if (st.heiss[i] < .06 || z() > min(.5, dt * 16 * (.15 + st.heiss[i]))) continue; const a = st.x[i] - mitte[0], b = st.y[i] - mitte[1], c = st.z[i] - mitte[2], r = sqrt(a * a + b * b + c * c); if (r < 1.12 || r > 7) continue; const o = 3 * (this.si = (this.si + 1) % STAUB); for (const [q, w, t] of [[0, st.x[i], st.u[i]], [1, st.y[i], st.v[i]], [2, st.z[i], st.w[i]]]) { p[o + q] = w + (z() - .5) * st.d * 1.4; v[o + q] = t * (.94 + .2 * z()) + (z() - .5) * 1.1; } h[o / 3] = .55 + .6 * z(); } this.sp.needsUpdate = this.sh.needsUpdate = true;
  }
  ebene(x, y) { const a = V(x / this.w * 2 - 1, 1 - y / this.hh * 2, .5).unproject(this.k).sub(this.k.position).normalize(); if (a.z > -.02) return null; const t = -this.k.position.z / a.z; return [this.k.position.x + a.x * t, this.k.position.y + a.y * t]; }      // Finger auf die Bahnebene
  punkt(x, y, z) { const v = V(x, y, z).project(this.k); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.hh, v.z]; }
}
