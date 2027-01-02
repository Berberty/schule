// 3D-Bilder: Sternwolke mit pulsierenden Sternen, Milchstraße und Andromeda im echten Maßstab, Galaxien im wachsenden Raum
import * as T from '../saturn-v/lib/three.module.min.js';
import { STERNE } from './takt.js';
const { PI, min, max, tan, cos, sin, sqrt, log, pow, exp } = Math, G = PI / 180, LICHT = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
const wuerfel = s => () => (s = s * 16807 % 2147483647) / 2147483647, glocke = z => sqrt(-2 * log(z() + 1e-9)) * cos(2 * PI * z());
export const MILCH = 1;                                                          // 1 Einheit = 100 000 Lichtjahre
export class Szene {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); r.setClearColor('#04050a'); canvas.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    this.s = new T.Scene(); this.k = new T.PerspectiveCamera(26, 1, .01, 400); this.dichte = min(2, devicePixelRatio || 1); this.up = { d: { value: 1 }, px: { value: 600 } }; this.wolke(); this.paar(); this.raum();
    canvas.addEventListener('webglcontextrestored', () => setTimeout(() => dispatchEvent(new Event('resize'))));
  }
  punkte(po, fa, gr, fest = true) {                                               // leuchtende Punkte, Größe in Bildpunkten (fest) oder im Raum
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(po, 3)); g.setAttribute('color', new T.Float32BufferAttribute(fa, 3)); g.setAttribute('gr', new T.Float32BufferAttribute(gr, 1)); const m = new T.Points(g, new T.ShaderMaterial({ uniforms: this.up, vertexColors: true, vertexShader: `attribute float gr; varying vec3 f; uniform float d, px; void main() { f = color; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = ${fest ? 'gr * d' : 'max(1., gr * length(modelMatrix[0].xyz) * px / -m.z)'}; }`, fragmentShader: 'varying vec3 f; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(f * (exp(-r * r * 5.) + .9 * smoothstep(.35, .1, r)) * step(r, 1.), 1.); }', ...LICHT })); m.frustumCulled = false; return m;
  }
  wolke() {
    const z = wuerfel(77), A = this.wo = new T.Group(), M = 5200, po = [], fa = [], gr = []; this.s.add(A); for (let i = 0; i < M; i++) { const k = i % 5 === 0 ? .25 : 1, x = glocke(z) * .5 * k, y = glocke(z) * .3 * k + x * .25, q = glocke(z) * .34 * k, h = .16 + .75 * pow(z(), 7), w = z(), c = w < .35 ? [.68, .8, 1] : w < .75 ? [1, .97, .9] : [1, .78, .55]; po.push(x, y, q); fa.push(...c.map(v => v * h)); gr.push(2 + 5 * h); } A.add(this.punkte(po, fa, gr));
    this.orte = [[-.62, -.3, .1], [.42, .46, -.1], [-.2, .28, .35], [.6, -.12, .2], [.08, -.42, .3]]; this.puls = this.punkte(this.orte.flat(), STERNE.flatMap(() => [1, .9, .7]), STERNE.map(() => 10)); A.add(this.puls); const fern = [], ff = [], fg = []; for (let i = 0; i < 500; i++) { const c = z() * 2 - 1, w = z() * 7, k = sqrt(1 - c * c), h = .15 + .4 * pow(z(), 4); fern.push(cos(w) * k * 120, c * 120, sin(w) * k * 120); ff.push(h, h, h * 1.1); fg.push(3); } this.himmel = this.punkte(fern, ff, fg); this.s.add(this.himmel);
  }
  helligkeit(i, m, da = true) { const h = pow(10, -.4 * (m - 15)), g = this.puls.geometry.attributes; g.gr.setX(i, da ? 9 + 15 * pow(h, .42) : 17 - i * 1.5); const f = da ? min(1, .25 + .75 * pow(h, .5)) : .75; g.color.setXYZ(i, f, .9 * f, .7 * f); g.gr.needsUpdate = g.color.needsUpdate = true; }
  galaxie(seed, arme, M, ton = 1) {                                               // Spirale mit Durchmesser 1
    const z = wuerfel(seed), po = [], fa = [], gr = []; for (let i = 0; i < M; i++) { const kern = i < M * .25, r = kern ? .075 * Math.abs(glocke(z)) : min(.52, .06 - .15 * log(z() + .02)), a = kern ? z() * 7 : floorArm(z, arme) + 3.1 * log(r / .05) * .9 + glocke(z) * (.24 + .1 * z()), h = kern ? (M > 1000 ? .2 : .5) : .14 + .4 * exp(-r * 3) * z(), c = kern ? [1, .82, .58] : z() < .07 ? [1, .45, .55] : [.62, .76, 1]; po.push(cos(a) * r, glocke(z) * (kern ? .03 : .008), sin(a) * r); fa.push(...c.map(v => v * h * ton)); gr.push(M > 1000 ? (kern ? .016 : .011 + .012 * z()) : kern ? .035 : .017 + .02 * z()); } return this.punkte(po, fa, gr, false);
  }
  paar() {
    const A = this.pa = new T.Group(); this.s.add(A); this.milch = this.galaxie(5, 4, 9000, .8); this.andro = this.galaxie(23, 2, 9000, .8); A.add(this.milch); const a = this.androHalter = new T.Group(); a.rotation.set(.9, .3, .55); a.add(this.andro); A.add(a); const k = this.kugel = new T.Mesh(new T.SphereGeometry(.012, 16, 12), new T.MeshBasicMaterial({ color: '#7ff0a8' })); k.position.set(-.26, 0, .05); A.add(k);
  }
  abstand(mly) { const x = mly * 10, h = this.androHalter; h.position.set(x * .94 - .26, x * .2, 0); h.scale.setScalar(max(.02, x * .0585)); return h.position; }      // am Himmel immer gleich groß: je weiter weg, desto größer in Wirklichkeit
  raum() {
    const z = wuerfel(4711), A = this.ra = new T.Group(), O = this.gal = [[0, 0, 0]]; this.s.add(A); while (O.length < 88) { const p = [z() * 2 - 1, z() * 2 - 1, z() * 2 - 1]; if (O.every(q => Math.hypot(...p.map((v, n) => rund(v - q[n]))) > .29)) O.push(p); }      // setzt sich nach allen Seiten fort, damit es keinen Rand gibt
    this.halter = O.map((p, i) => { const g = i % 4 === 3 ? this.oval(i * 31 + 9) : this.galaxie(i * 97 + 3, 2 + i % 3, 420, 2.1); g.rotation.set(z() * 7, z() * 7, z() * 7); g.userData.s = .22 + .08 * z(); A.add(g); return g; });
    const l = new T.BufferGeometry(); l.setAttribute('position', new T.BufferAttribute(new Float32Array(O.length * 6), 3)); l.setAttribute('color', new T.BufferAttribute(new Float32Array(O.length * 6), 3)); this.spur = new T.LineSegments(l, new T.LineBasicMaterial({ vertexColors: true, ...LICHT })); this.spur.frustumCulled = false; A.add(this.spur);
  }
  oval(seed) { const z = wuerfel(seed), po = [], fa = [], gr = []; for (let i = 0; i < 300; i++) { const e = .25 + .9 * z(); po.push(glocke(z) * .13 * e, glocke(z) * .09 * e, glocke(z) * .09 * e); const h = .13; fa.push(h, h * .78, h * .5); gr.push(.13); } return this.punkte(po, fa, gr, false); }
  dehne(a, heim) {                                                              // alle Abstände von der Galaxie „heim“ aus mal a, Galaxien selbst wachsen nicht
    const p = this.spur.geometry.attributes.position, c = this.spur.geometry.attributes.color, H = this.gal[heim]; this.gal.forEach((q, i) => { const d = q.map((v, n) => rund(v - H[n])), da = Math.hypot(...d) < 1, e = d.map(v => v * a); this.halter[i].position.set(...e); this.halter[i].visible = da; this.halter[i].scale.setScalar(this.halter[i].userData.s); this.halter[i].userData.d = Math.hypot(...d); if (!da) e.splice(0, 3, ...d); p.setXYZ(i * 2, ...d); p.setXYZ(i * 2 + 1, ...e); c.setXYZ(i * 2, .12, .05, .02); c.setXYZ(i * 2 + 1, 1, .42, .18); }); p.needsUpdate = c.needsUpdate = true;
  }
  zeig(n) { this.wo.visible = n === 'wolke'; this.pa.visible = n === 'paar'; this.ra.visible = n === 'raum'; }
  groesse(w, h) { if (this.w === w && this.h === h && this.d === this.dichte) return; this.w = w; this.h = h; this.d = this.dichte; this.r.setPixelRatio(this.dichte); this.r.setSize(w, h, false); }
  kamera(mitte, weite, la, lo, F) { this.up.d.value = this.dichte * max(1, min(1.9, min(F.w, F.h) / 330)); this.mitte = new T.Vector3(...mitte); const k = this.k, f = 13, D = weite / tan(f * G); k.near = D * .02; k.far = D * 4 + 300; k.fov = min(150, Math.atan(tan(f * G) * this.h / max(1, min(F.w, F.h))) / G * 2); k.aspect = this.w / this.h; this.up.px.value = this.h * this.dichte / (2 * tan(k.fov * G / 2)); const d = [cos(la * G) * sin(lo * G), sin(la * G), cos(la * G) * cos(lo * G)]; k.position.set(mitte[0] + d[0] * D, mitte[1] + d[1] * D, mitte[2] + d[2] * D); k.up.set(0, 1, 0); k.lookAt(...mitte); k.setViewOffset(this.w, this.h, this.w / 2 - (F.x + F.w / 2), this.h / 2 - (F.y + F.h / 2), this.w, this.h); k.updateProjectionMatrix(); k.updateMatrixWorld(); this.himmel.position.copy(k.position); }
  punkt(x, y, z) { const p = new T.Vector3(x, y, z).project(this.k); return { x: (p.x + 1) / 2 * this.w, y: (1 - p.y) / 2 * this.h, da: p.z < 1 }; }
  male() { this.r.render(this.s, this.k); }
  lupe(ort, weite, x, y, b) {                                                     // kleiner Ausschnitt, gleiche Blickrichtung, bei (x, y) mit der Kantenlänge b
    const r = this.r, k = this.kl ||= new T.PerspectiveCamera(20, 1, .01, 400), d = this.k.position.clone().sub(this.mitte).normalize(), D = weite / tan(10 * G); k.position.copy(ort).addScaledVector(d, D); k.up.set(0, 1, 0); k.lookAt(ort); k.updateMatrixWorld(); const px = this.up.px.value; this.up.px.value = b * this.dichte / (2 * tan(10 * G)); this.kugel.visible = false; r.setScissorTest(true); r.setScissor(x, this.h - y - b, b, b); r.setViewport(x, this.h - y - b, b, b); r.render(this.s, k); r.setScissorTest(false); r.setViewport(0, 0, this.w, this.h); this.up.px.value = px; this.kugel.visible = true;
  }
}
function floorArm(z, n) { return Math.floor(z() * n) * 2 * PI / n; }
const rund = v => v - 2 * Math.round(v / 2);
