// Bausteine: gerundete Kästen, Drehkörper, bewegliche Schläuche, Glas, Glutfarben, Rauch und Funken. 1 Einheit = 1 Zentimeter.
import * as T from '../saturn-v/lib/three.module.min.js';
const { min, max, abs, PI, sin, cos, sqrt, exp, random: R } = Math;
export const V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), glatt = k => { k = klemm(k); return k * k * (3 - 2 * k); }, misch = (a, b, k) => a + (b - a) * k;
export const std = o => new T.MeshStandardMaterial(o), lack = o => new T.MeshPhysicalMaterial(o);
export const leinwand = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export const tex = (w, h, f, farbe = true) => { const t = new T.CanvasTexture(leinwand(w, h, f)); if (farbe) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
let saat = 7; export const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;
export const netz = (o, g, m, x = 0, y = 0, z = 0) => { const e = new T.Mesh(g, m); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; o.add(e); return e; };
export const dreh = (p, n = 48) => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), n);
export const stab = (r, h, n = 32, r2 = r) => new T.CylinderGeometry(r2, r, h, n).translate(0, h / 2, 0);
// Zylinder mit Fase oben und unten, steht auf y = 0
export const rolle = (r, h, f = .03, n = 40) => dreh([[0, 0], [r - f, 0], [r, f], [r, h - f], [r - f, h], [0, h]], n);
// Kasten b × h × t mit runden Ecken (von oben gesehen) und Fase, steht auf y = 0
export function kasten(b, h, t, r = .3, f = .08, seg = 3) {
  const s = new T.Shape(), a = b / 2 - f, c = t / 2 - f, q = max(.001, r - f); s.moveTo(-a + q, -c); s.lineTo(a - q, -c); s.absarc(a - q, -c + q, q, -PI / 2, 0); s.lineTo(a, c - q); s.absarc(a - q, c - q, q, 0, PI / 2); s.lineTo(-a + q, c); s.absarc(-a + q, c - q, q, PI / 2, PI); s.lineTo(-a, -c + q); s.absarc(-a + q, -c + q, q, PI, PI * 1.5);
  return new T.ExtrudeGeometry(s, { depth: max(.001, h - 2 * f), bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: seg, curveSegments: 8 }).translate(0, 0, f).rotateX(-PI / 2);
}
// Normalen glätten: Flächen, die weniger als w (Bogenmaß) gegeneinander geknickt sind, gehen weich ineinander über
export function weich(g, w = .9) {
  const q = g.index ? g.toNonIndexed() : g, p = q.attributes.position, n = p.count, F = [], ort = new Map(), a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0), k = Math.cos(w), N = new Float32Array(n * 3), key = i => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`;
  for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); const f = b.clone().cross(c); f.userData = f.length(); F.push(f); for (let j = 0; j < 3; j++) { const s = key(i + j); if (!ort.has(s)) ort.set(s, []); ort.get(s).push(F.length - 1); } }
  for (let i = 0; i < n; i++) { const f = F[i / 3 | 0], m = V(0, 0, 0); for (const j of ort.get(key(i))) { const g_ = F[j]; if (g_.dot(f) >= k * g_.userData * f.userData) m.add(g_); } m.normalize(); N[i * 3] = m.x; N[i * 3 + 1] = m.y; N[i * 3 + 2] = m.z; } q.setAttribute('normal', new T.BufferAttribute(N, 3)); return q;
}
// Schlauch, dessen Mittellinie sich jederzeit ändern darf
export class Schlauch {
  constructor(o, mat, n = 48, ecken = 10, farbe = false) {
    this.n = n; this.e = ecken; const k = (n + 1) * (ecken + 1), g = this.g = new T.BufferGeometry(), ix = []; for (const [a, b] of [['position', 3], ['normal', 3], ['uv', 2]]) g.setAttribute(a, new T.BufferAttribute(new Float32Array(k * b), b)); if (farbe) g.setAttribute('color', new T.BufferAttribute(new Float32Array(k * 3), 3));
    for (let i = 0; i < n; i++) for (let j = 0; j < ecken; j++) { const a = i * (ecken + 1) + j, b = a + ecken + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } g.setIndex(ix); const u = g.attributes.uv.array; for (let i = 0, q = 0; i <= n; i++) for (let j = 0; j <= ecken; j++) { u[q++] = i / n; u[q++] = j / ecken; }
    this.m = new T.Mesh(g, mat); this.m.castShadow = this.m.receiveShadow = true; this.m.frustumCulled = false; o.add(this.m); this.p = Array.from({ length: n + 1 }, () => V(0, 0, 0));
  }
  kurve(c) { this.p = c.getSpacedPoints(this.n); return this; }
  stell(r, farbe) {                                                             // r Zahl oder Funktion(u)
    const { p, n, e } = this, P = this.g.attributes.position.array, N = this.g.attributes.normal.array, C = farbe && this.g.attributes.color.array, t = V(0, 0, 0), a = V(0, 1, 0), b = V(0, 0, 0), t0 = p[1].clone().sub(p[0]).normalize(); if (abs(t0.y) > .9) a.set(1, 0, 0); a.addScaledVector(t0, -a.dot(t0)).normalize(); let q = 0, f = [0, 0, 0];
    for (let i = 0; i <= n; i++) { t.copy(p[min(n, i + 1)]).sub(p[max(0, i - 1)]).normalize(); a.addScaledVector(t, -a.dot(t)).normalize(); b.crossVectors(t, a); const d = typeof r === 'number' ? r : r(i / n); if (C) f = farbe(i / n); for (let j = 0; j <= e; j++) { const w = j / e * 2 * PI, x = cos(w), y = sin(w), nx = a.x * x + b.x * y, ny = a.y * x + b.y * y, nz = a.z * x + b.z * y; P[q] = p[i].x + nx * d; P[q + 1] = p[i].y + ny * d; P[q + 2] = p[i].z + nz * d; N[q] = nx; N[q + 1] = ny; N[q + 2] = nz; if (C) { C[q] = f[0]; C[q + 1] = f[1]; C[q + 2] = f[2]; } q += 3; } }
    this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true; if (C) this.g.attributes.color.needsUpdate = true; return this;
  }
}
export const draht = (o, mat, punkte, r, n = 24, ecken = 8) => new Schlauch(o, mat, n, ecken).kurve(new T.CatmullRomCurve3(punkte.map(q => q.isVector3 ? q : V(...q)), false, 'centripetal')).stell(r);
// Farbe glühender Körper (linear, darf über 1 gehen) zur Temperatur in Kelvin
export function glut(t, aus = [0, 0, 0]) {
  const k = klemm((t - 820) / 120); if (k <= 0) { aus[0] = aus[1] = aus[2] = 0; return aus; } const x = t / 100, h = .9 * exp(-8200 * (1 / t - 1 / 1500)) * k * k; let g = (99.47 * Math.log(x) - 161.12) / 255, b = x <= 19 ? 0 : (138.52 * Math.log(x - 10) - 305.04) / 255; g = max(0, g) ** 2.2; b = max(0, b) ** 2.2; if (t < 1500) g *= misch(.35, 1, klemm((t - 900) / 600)); aus[0] = h; aus[1] = h * min(1, g); aus[2] = h * min(1, b); return aus;
}
// Glas: ein Hauch Farbe, dazu nur die Spiegelung hell obendrauf
export function glas(o, g, { f = '#dfeaf5', d = .07, rau = .02, kraft = 1 } = {}) { const a = netz(o, g, lack({ color: f, roughness: .2, transparent: true, opacity: d, depthWrite: false, side: T.DoubleSide, envMapIntensity: .2 })), b = netz(o, g, lack({ color: '#000', roughness: rau, metalness: 0, transparent: true, blending: T.AdditiveBlending, depthWrite: false, envMapIntensity: kraft * 1.5, side: T.FrontSide })); a.castShadow = b.castShadow = a.receiveShadow = b.receiveShadow = false; a.renderOrder = 3; b.renderOrder = 4; return [a, b]; }

const RAUSCH = `float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}float n3(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export { RAUSCH };
// Rauch aus weichen Ballen mit gerissenem Rand. Steigt, wirbelt, wird dünner
export class Rauch {
  constructor(o, n = 520) {
    this.n = n; this.i = 0; this.t = 0; this.p = Array.from({ length: n }, () => ({ l: 0 })); const g = this.g = new T.BufferGeometry(); for (const [k, c] of [['position', 3], ['farbe', 4], ['gr', 2]]) g.setAttribute(k, new T.BufferAttribute(new Float32Array(n * c), c));
    this.m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { h: { value: 700 } }, vertexShader: 'attribute vec4 farbe;attribute vec2 gr;uniform float h;varying vec4 f;varying float s;void main(){f=farbe;s=gr.y;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=farbe.a==0.?0.:min(420.,gr.x*h/-q.z);}',
      fragmentShader: `varying vec4 f;varying float s;${RAUSCH}void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float c=cos(s),d=sin(s);vec2 w=vec2(q.x*c-q.y*d,q.x*d+q.y*c);float n=n3(vec3(w*2.1,s))*.6+n3(vec3(w*4.7,s+9.))*.4;float k=f.a<0.?pow(1.-r,1.6):smoothstep(1.,.05,r)*smoothstep(.22,.78,n+.32*(1.-r));float a=abs(f.a)*k;if(a<.003)discard;float l=.72+.5*(n-.5)-q.y*.22;gl_FragColor=vec4(f.rgb*l*a,f.a<0.?a*.1:a);}` });
    const e = new T.Points(g, this.m); e.frustumCulled = false; e.renderOrder = 9; o.add(e);
  }
  // gl: leuchtend (Flamme). wirbel: wie stark es sich kräuselt
  neu(x, y, z, vx, vy, vz, d, g0, g1, c, a, { gl = false, wirbel = 1 } = {}) { const q = this.p[this.i = (this.i + 1) % this.n]; Object.assign(q, { x, y, z, vx, vy, vz, l: d, d, g0, g1, c, a, gl, wirbel, s: R() * 60, y0: y }); }
  stell(dt, h) {
    this.t += dt; const { position: P, farbe: F, gr: G } = this.g.attributes; this.m.uniforms.h.value = h; let lebt = false;
    this.p.forEach((q, i) => { if (q.l <= 0) { F.array[i * 4 + 3] = 0; return; } lebt = true; q.l -= dt; const k = 1 - max(0, q.l) / q.d, w = q.wirbel * min(1.6, (q.y - q.y0) * .22), t = this.t; q.x += (q.vx + w * (sin(q.y * .9 - t * 1.7) + .6 * sin(q.y * 2.1 + t * 2.3 + q.s * .02)) * 1.5) * dt; q.z += (q.vz + w * (cos(q.y * .8 - t * 1.3) + .5 * sin(q.y * 1.7 - t * 2.9)) * 1.1) * dt; q.y = max(.05, q.y + q.vy * dt); const b = 1 - dt * 1.3; q.vx *= b; q.vz *= b; q.vy += ((q.gl ? 6 : 4.2) - q.vy) * dt * .7; const a = q.a * min(1, max(k * 9, (q.d - q.l) * 16)) * (1 - k) ** (q.gl ? .7 : 1.4); P.setXYZ(i, q.x, q.y, q.z); F.setXYZW(i, q.c[0], q.c[1], q.c[2], q.gl ? -a : a); G.setXY(i, misch(q.g0, q.g1, sqrt(k)), q.s + t * (q.s % 2 > 1 ? .3 : -.3)); }); if (lebt || this.war) for (const n in this.g.attributes) this.g.attributes[n].needsUpdate = true; this.war = lebt;
  }
  leer() { for (const q of this.p) q.l = 0; this.war = true; }
}
// Flamme: eine Fläche, die zur Kamera schaut, mit züngelndem Rand
export class Flamme {
  constructor(o) { this.m = new T.Mesh(new T.PlaneGeometry(1, 1).translate(0, .5, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, side: T.DoubleSide, uniforms: { t: { value: 0 }, k: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;uniform float t,k;${RAUSCH}void main(){float y=u.y,x=(u.x-.5)*2.,n=n3(vec3(u.x*3.2,y*2.3-t*2.6,t*.8))*.65+n3(vec3(u.x*7.,y*5.-t*4.4,t*1.3))*.35,w=(1.-y)*(.45+.95*sqrt(y+.02)),d=abs(x+(n-.46)*1.1*y)/max(w,.01),a=(1.-smoothstep(.1,1.,d))*(1.-smoothstep(.55,1.05,y+(n-.42)*.9))*smoothstep(0.,.07,y);vec3 c=mix(vec3(2.6,.5,.04),vec3(4.,2.3,.7),1.-smoothstep(.1,.95,d+y*.45));gl_FragColor=vec4(c*a*k,a*k*.55);}` })); this.m.visible = false; this.m.renderOrder = 8; this.m.frustumCulled = false; o.add(this.m); }
  setze(p, b, h, k, t, kam) { this.m.visible = k > .01; this.m.position.copy(p); this.m.scale.set(b, h * (.55 + .45 * k), 1); this.m.rotation.y = Math.atan2(kam.position.x - p.x, kam.position.z - p.z); this.m.material.uniforms.t.value = t; this.m.material.uniforms.k.value = min(1, k * 1.4); }
}
// Funken: glühende Striche, fallen und hüpfen auf dem Tisch
export class Funken {
  constructor(o, n = 220) { this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ l: 0 })); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 6), 3)); this.m = new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true, blending: T.AdditiveBlending, transparent: true, depthWrite: false })); this.m.frustumCulled = false; this.m.renderOrder = 8; o.add(this.m); }
  spruehe(n, x, y, z, kraft = 30, hoch = .5, dauer = .8) { for (let i = 0; i < n; i++) { const w = R() * 2 * PI, h = misch(-.3, 1, R() ** .7) * 1, q = this.p[this.i = (this.i + 1) % this.n], k = kraft * (.25 + R() * .85); Object.assign(q, { x, y, z, vx: cos(w) * k * sqrt(1 - min(1, h * h) * .8), vy: h * k * (.5 + hoch), vz: sin(w) * k * sqrt(1 - min(1, h * h) * .8), d: dauer * (.4 + R()), h: 6 + R() * 12 }); q.l = q.d; } }
  stell(dt) { const P = this.g.attributes.position.array, C = this.g.attributes.color.array; let lebt = false; this.p.forEach((q, i) => { const j = i * 6; if (q.l <= 0) { if (C[j] || C[j + 3]) { C.fill(0, j, j + 6); lebt = true; } return; } lebt = true; q.l -= dt; q.vy -= 380 * dt * .35; const br = 1 - dt * 1.5; q.vx *= br; q.vz *= br; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .04) { q.y = .04; q.vy = abs(q.vy) * .35; q.vx *= .6; q.vz *= .6; } const s = .016, k = max(0, q.l / q.d), c = q.h * k; P[j] = q.x; P[j + 1] = q.y; P[j + 2] = q.z; P[j + 3] = q.x - q.vx * s; P[j + 4] = max(.03, q.y - q.vy * s); P[j + 5] = q.z - q.vz * s; C[j] = c; C[j + 1] = c * (.25 + .4 * k); C[j + 2] = c * .12 * k; C[j + 3] = C[j] * .15; C[j + 4] = C[j + 1] * .1; C[j + 5] = 0; }); if (lebt) this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true; this.m.visible = lebt; }
  leer() { for (const q of this.p) q.l = 0; }
}
