// Bausteine: Geometrie in Metern sammeln und zusammenfassen, Schnitt und Dehnung im Schattierer. Achsen: x längs des Strahls, y nach oben, z zum Betrachter. Winkel w um den Strahl: 0 zum Betrachter, 90 Grad nach oben.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, PI, min, max } = Math; export const G = PI / 180;
export const V = (x, y, z) => new T.Vector3(x, y, z), polar = (x, r, w) => [x, r * sin(w), r * cos(w)];

// Dehnung für den Querschnitt: Innen ist alles eng, außen weit. [echter Abstand in m, gezeichneter Abstand]. Steht einmal hier und gilt für Bild, Spuren und Schilder.
export const DEHNUNG = [[0, 0], [.13, 1.15], [1.1, 3.7], [1.38, 4.05], [2, 5.75], [2.28, 6.1], [4.25, 8.3], [5, 8.75], [7.5, 9.8], [10.6, 11]];
export function dehne(r) { for (let i = 1; i < DEHNUNG.length; i++) { const [a, A] = DEHNUNG[i - 1], [b, B] = DEHNUNG[i]; if (r <= b) return A + (B - A) * (r - a) / (b - a); } return r + .4; }
const f = v => v.toFixed(4), GLSL = `uniform float uK;float dehne(float r){${DEHNUNG.slice(1).map(([b, B], i) => { const [a, A] = DEHNUNG[i]; return `if(r<=${f(b)})return ${f(A)}+${f((B - A) / (b - a))}*(r-${f(a)});`; }).join('')}return r+.4;}vec3 dehnung(vec3 p){float r=length(p.yz);if(r<1e-5)return p;p.yz*=mix(1.,dehne(r)/r,uK);return p;}`;
export const U = { auf: { value: 0 }, von: { value: -14 * G }, ux: { value: 99 }, k: { value: 0 } }, DEHN = GLSL;
// art: 'keil' folgt dem Aufschneiden, 'x' nur dem Abtragen von vorn, 'scheibe' wird gedehnt
export function schnitt(mat, art = 'keil') {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uAuf: U.auf, uVon: U.von, uX: U.ux, uK: U.k });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vOrt;${art === 'scheibe' ? GLSL : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvOrt=transformed;${art === 'scheibe' ? 'transformed=dehnung(transformed);' : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;uniform float uAuf,uVon,uX;').replace('#include <clipping_planes_fragment>', art === 'scheibe' ? '' : `if(vOrt.x>uX)discard;${art === 'keil' ? 'if(mod(atan(vOrt.y,vOrt.z)-uVon,6.2831853)<uAuf)discard;' : ''}`);
  };
  mat.customProgramCacheKey = () => 'atlas-' + art; return mat;
}
// Sammelt viele kleine Körper zu einem einzigen, damit das Handy wenig zu zeichnen hat
export class Haufen {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.f = new T.Color(); }
  geo(g, farbe = '#fff', m = null) { g = g.index ? g.toNonIndexed() : g; if (m) g.applyMatrix4(m); this.f.set(farbe); const { r, g: gr, b } = this.f, P = g.attributes.position, N = g.attributes.normal, W = g.attributes.uv; for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.u.push(W ? W.getX(i) : 0, W ? W.getY(i) : 0); this.c.push(r, gr, b); } g.dispose(); return this; }
  quader(x, y, z, a, b, c, farbe, dreh = null) { const m = new T.Matrix4(); if (dreh) m.makeRotationFromEuler(new T.Euler(...dreh)); m.setPosition(x, y, z); return this.geo(new T.BoxGeometry(a, b, c), farbe, m); }
  // Block zwischen zwei Abständen, zwei Winkeln und zwei Stellen längs des Strahls. fein: Zahl der Stücke rundum
  keil(r0, r1, w0, w1, x0, x1, farbe = '#fff', fein = 1) {
    this.f.set(farbe); const { r, g, b } = this.f, P = (x, R, w) => [x, R * sin(w), R * cos(w)], flaeche = (q, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { const a = V(...q[0]), n = V(...q[1]).sub(a).cross(V(...q[3]).sub(a)); if (n.lengthSq() < 1e-14) n.copy(V(...q[2]).sub(a).cross(V(...q[3]).sub(a))); n.normalize(); for (const i of [0, 1, 2, 0, 2, 3]) { this.p.push(...q[i]); this.n.push(n.x, n.y, n.z); this.u.push(...uv[i]); this.c.push(r, g, b); } };
    for (let i = 0; i < fein; i++) { const a = w0 + (w1 - w0) * i / fein, e = w0 + (w1 - w0) * (i + 1) / fein, ui = i / fein, ue = (i + 1) / fein;
      flaeche([P(x1, r0, a), P(x1, r0, e), P(x1, r1, e), P(x1, r1, a)].reverse(), [[ui, 1], [ue, 1], [ue, 0], [ui, 0]]); flaeche([P(x0, r0, a), P(x0, r0, e), P(x0, r1, e), P(x0, r1, a)], [[ui, 0], [ue, 0], [ue, 1], [ui, 1]]);
      flaeche([P(x0, r1, a), P(x0, r1, e), P(x1, r1, e), P(x1, r1, a)], [[ui, 0], [ue, 0], [ue, 1], [ui, 1]]); if (r0 > 1e-4) flaeche([P(x0, r0, a), P(x0, r0, e), P(x1, r0, e), P(x1, r0, a)].reverse(), [[ui, 1], [ue, 1], [ue, 0], [ui, 0]]);
      if (!i) flaeche([P(x0, r0, a), P(x0, r1, a), P(x1, r1, a), P(x1, r0, a)]); if (i === fein - 1) flaeche([P(x0, r0, e), P(x0, r1, e), P(x1, r1, e), P(x1, r0, e)].reverse()); } return this;
  }
  stab(a, b, d, farbe, n = 6) { const A = V(...a), B = V(...b), l = A.distanceTo(B), m = new T.Matrix4().compose(A.clone().add(B).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()), V(1, 1, 1)); return this.geo(new T.CylinderGeometry(d, d, l, n), farbe, m); }
  fertig(mat, schatten = true) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); mat.vertexColors = true; const e = new T.Mesh(g, mat); e.frustumCulled = false; e.castShadow = e.receiveShadow = schatten; return e; }
}
