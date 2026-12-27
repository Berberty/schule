// Blick in den Apparat, quer zum Strahl stark vergrößert: Schneide oben, Rinne unten, Glasplatte vorn. Alles in Echtzeit (three.js).
import * as T from '../saturn-v/lib/three.module.min.js';
import * as P from './physik.js';
const { sin, cos, min, max, abs, PI, exp, random, sqrt, hypot } = Math, G = PI / 180;
// Maßstab: 1 mm im Versuch sind quer 2,5 cm (längs des Spalts) und 4 cm (hoch), entlang des Strahls 2 mm je mm im Magneten. Einheit hier: cm.
export const SY = 2.5, SZ = 4, XM = 3.5, XP = 3.95, XSPALT = -4.1, XLOCH = -7.7, XOFEN = -10.9, XSTART = -5.4;
const hoch = z => (z - P.ZSTRAHL) * SZ, quer = y => -y * SY, SCHNEIDE = hoch(0), RINNE = hoch(-1);
const GY = 200, GZ = 160, FY = 2, FZ = 1;                           // Raster der Platte: 2 mm mal 1 mm um den Strahl
const V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a, b) => max(a, min(b, x));
const leinwand = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const bild = (c, farbe = true) => { const t = new T.CanvasTexture(c); if (farbe) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
/** Feine Schleifspuren für Metall. */
const schliff = (a, b, n = 900, waag = true) => { const t = bild(leinwand(256, 256, (g, w, h) => { g.fillStyle = `rgb(${a},${a},${a})`; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = a + (random() - .5) * 2 * b; g.fillStyle = `rgba(${v},${v},${v},.5)`; const l = 40 + random() * 200, x = random() * w, y = random() * h; waag ? g.fillRect(x - l / 2, y, l, 1) : g.fillRect(x, y - l / 2, 1, l); } }), false); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };

/** Zähler für Treffer auf der Platte: Dichte im Raster, daraus ein Graubild. */
export class Platte {
  constructor(k = .16) { this.d = new Float32Array(GY * GZ); this.b = new Uint8Array(GY * GZ); this.k = k; this.t = new T.DataTexture(this.b, GY, GZ, T.RedFormat, T.UnsignedByteType); this.t.minFilter = this.t.magFilter = T.LinearFilter; this.t.unpackAlignment = 1; this.neu = true; }
  leer() { this.d.fill(0); this.neu = true; }
  treffer(y, z, stark = 1, r = 1.3) { const cy = (y / FY + .5) * GY, cz = ((z - P.ZSTRAHL) / FZ + .5) * GZ, R = Math.ceil(r * 2.4); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const a = Math.round(cy) + i, b = Math.round(cz) + j; if (a < 0 || b < 0 || a >= GY || b >= GZ) continue; const q = ((a - cy) ** 2 + (b - cz) ** 2) / (r * r); this.d[b * GY + a] += stark * exp(-q); } this.neu = true; }
  bild() { if (!this.neu) return; this.neu = false; const { d, b, k } = this; for (let i = 0; i < d.length; i++) b[i] = 255 * (1 - exp(-d[i] * k)); this.t.needsUpdate = true; }
}
/** Mikroskopbild (maßstäblich): schwarzes Silber auf hellem Glas. art: klassisch, silber oder ohne. */
export function mikroskop(art, px, feld = 1, n = 90000) {
  const p = new Platte(.036); for (let i = 0; i < n; i++) { const e = P.flug(P.start(), art === 'klassisch' ? P.klassisch() : P.quantum(), art === 'ohne' ? 0 : feld); if (e) p.treffer(e.y, e.z, 1, .9); } p.bild();
  const c = leinwand(px, px, g => { const im = g.createImageData(px, px), F = 1.3; for (let j = 0; j < px; j++) for (let i = 0; i < px; i++) { const y = (i / px - .5) * F, z = (.5 - j / px) * F, a = (y / FY + .5) * GY - .5, b = (z / FZ + .5) * GZ - .5, a0 = Math.floor(a), b0 = Math.floor(b), u = a - a0, v = b - b0, h = (x, y) => x < 0 || y < 0 || x >= GY || y >= GZ ? 0 : p.b[y * GY + x] / 255, s = (h(a0, b0) * (1 - u) + h(a0 + 1, b0) * u) * (1 - v) + (h(a0, b0 + 1) * (1 - u) + h(a0 + 1, b0 + 1) * u) * v, r = hypot(i / px - .5, j / px - .5) * 2, e = klemm((s - .20) / .72, 0, 1), w = (214 - 40 * r * r + (random() - .5) * 13) * (1 - .90 * e), o = 4 * (j * px + i); im.data[o] = w; im.data[o + 1] = w * .985; im.data[o + 2] = w * .945; im.data[o + 3] = 255; } g.putImageData(im, 0, 0); });
  return c;
}

export class Szene {
  constructor(cv) {
    const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, 1, 200); this.sicht = null; this.dreh = { a: 0, b: 0, z: 1 }; this.heim = false; this.frei = null; this.w = 0;
    this.winkel = 60 * G; this.feld = 1; this.apparat = 0; this.licht = 0; this.entw = 0; this.ofen = 0; this.zeigStart = 1; this.uhr = 0; this.platte = new Platte(); this.fliegt = []; this.ringe = [];
    this.umgebung(); this.lichter(); this.magnet(); this.glas(); this.quelle(); this.teilchen(); this.setze();
  }
  // ---------- Umgebung: vorläufig ein gerechnetes Labor bei Nacht, weich gezeichnet ----------
  umgebung() {
    const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
    k('#3a2c1e', .5, 0, 0, 0, 40, 26, 40); k('#0c0a08', .5, 0, -9, 0, 40, .4, 40); k('#3c2a19', .5, -12, -6, -8, 14, 1, 10); k('#ffca80', 16, -7, 9, 8, 5, .6, 5); k('#ffb35c', 5, 9, 4, -14, 2.2, 2.2, 2.2); k('#5b7fc0', .9, -19, 3, -6, .5, 11, 6); k('#5b7fc0', .9, -19, 3, 3, .5, 11, 6); k('#ffd9a0', 3, 16, 7, 12, 1, 3, 8); k('#8a5a2a', .5, 12, -3, -17, 18, 7, 1); k('#c7a469', .6, 4, 2, -18, 3, 4, 1); k('#4b5a53', .7, -4, 1, -18, 4, 5, 1);
    const p = new T.PMREMGenerator(this.r), t = p.fromScene(s, .02, .1, 60).texture; this.s.environment = t; this.s.environmentIntensity = .75; this.s.background = t; this.s.backgroundBlurriness = .32; this.s.backgroundIntensity = .8; p.dispose();
  }
  lichter() {
    const l = this.lampe = new T.SpotLight('#ffe2b8', 900, 60, 28 * G, .6, 2); l.position.set(9, 15, 12); l.target.position.set(0, 0, 0); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 40; l.shadow.bias = -.0006; l.shadow.normalBias = .03; this.s.add(l, l.target);
    const b = new T.DirectionalLight('#7ea4e8', .5); b.position.set(-10, 6, -9); this.s.add(b);
    const f = new T.DirectionalLight('#fff0dc', 1.5); f.position.set(12, -2.5, 9); this.s.add(f); this.s.add(new T.HemisphereLight('#8fa6d8', '#6b4a2c', 1.3));      // von vorn unten, damit die Flanken der Schneide zu sehen sind
    this.glut = new T.PointLight('#ff7a28', 0, 14, 2); this.glut.position.set(XOFEN + 1.1, 0, .2); this.s.add(this.glut);
  }
  // ---------- Magnet: Schneide (Südpol) oben, Rinne (Nordpol) unten, Spulen ----------
  magnet() {
    const M = this.mag = new T.Group(); this.s.add(M); const rau = schliff(120, 70); rau.repeat.set(.18, .18);
    const eisen = new T.MeshStandardMaterial({ color: '#a3abb8', metalness: .62, roughness: .58, roughnessMap: rau, envMapIntensity: 1.2 }), blank = new T.MeshStandardMaterial({ color: '#c9ced6', metalness: 1, roughness: .24 });
    const zieh = (pts, mat) => { const s = new T.Shape(pts.map(p => new T.Vector2(...p))), g = new T.ExtrudeGeometry(s, { depth: 2 * XM, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2 }); g.translate(0, 0, -XM); g.rotateY(PI / 2); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; M.add(m); return m; };
    const t = SCHNEIDE + .05, h = 3.1, b = 2.35; zieh([[-.05, t], [.05, t], [b, t + h], [b, t + h + 1.5], [-b, t + h + 1.5], [-b, t + h]], eisen);
    const kante = new T.Mesh(new T.CylinderGeometry(.045, .045, 2 * XM + .1, 10), blank); kante.rotation.z = PI / 2; kante.position.y = t; M.add(kante);
    const o = RINNE, w = .75 * SY; zieh([[-3.4, o - 4.2], [3.4, o - 4.2], [3.4, o - 1.6], [2.75, o], [w, o], [w, o - 1.9], [-w, o - 1.9], [-w, o], [-2.75, o], [-3.4, o - 1.6]], eisen);
    // Spulen: gewickelter Kupferdraht
    const profil = [], n = 9; for (let i = 0; i <= n * 8; i++) { const q = i / 8, y = q / n * 3.4 - 1.7; profil.push(new T.Vector2(3.55 + .17 * abs(sin(q * PI)) ** .6, y)); }
    const kupfer = new T.MeshStandardMaterial({ color: '#c8733a', metalness: 1, roughness: .33 }); for (const y of [t + h + 3.4, o - 6.1]) { const l = new T.Mesh(new T.LatheGeometry(profil, 64), kupfer); l.scale.set(1.12, 1, .95); l.position.y = y; l.castShadow = l.receiveShadow = true; M.add(l); const k = new T.Mesh(new T.CylinderGeometry(4.0, 4.0, .28, 64), new T.MeshStandardMaterial({ color: '#2b1c12', roughness: .5 })); k.scale.set(1.12, 1, .95); for (const e of [-1.84, 1.84]) { const x = k.clone(); x.position.y = y + e; x.castShadow = true; M.add(x); } }
    // farbiger Lackstreifen: Südpol grün, Nordpol rot
    const lack = (f, y, x, z) => { const m = new T.Mesh(new T.BoxGeometry(2 * XM + .13, .5, 2 * z + .13), new T.MeshStandardMaterial({ color: f, roughness: .35, metalness: .1 })); m.position.y = y; M.add(m); }; lack('#1f8f4d', t + h + .75, 0, b); lack('#c9302c', o - 2.9, 0, 3.4);
    // Feldlinien: oben dicht, unten locker
    const li = [], fl = this.linien = new T.Group(); M.add(fl); const mat = this.lmat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { f: { value: 1 }, t: { value: 0 } }, vertexShader: 'attribute float q;varying float s;void main(){s=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float f,t;varying float s;void main(){float p=fract(s*1.4-t*.22);gl_FragColor=vec4(vec3(.38,.62,1.)*(.30+.85*smoothstep(.80,1.,p)),f*.62);}' });
    for (const x of [-2.6, 0, 2.6]) for (let i = -4; i <= 4; i++) { const u = i / 4, a = V(x, o - (abs(u * 2.6) < w ? .55 : .03), u * 2.6), s = .10 + 1.7 * abs(u) ** 1.7, e = V(x, t + s * .8, Math.sign(u) * s * .55), k = new T.CubicBezierCurve3(a, V(x, o + 1.7, u * 2.75), V(x, t - 1.0 + s * .2, Math.sign(u) * (s * 1.0 + .28 * abs(u))), e), g = new T.TubeGeometry(k, 28, .017, 5), c = g.attributes.uv.count, q = new Float32Array(c); for (let j = 0; j < c; j++) q[j] = g.attributes.uv.getX(j); g.setAttribute('q', new T.BufferAttribute(q, 1)); fl.add(new T.Mesh(g, mat)); li.push(k); }
  }
  // ---------- Glasplatte mit Silberschicht ----------
  glas() {
    const B = 5.6, H = 4.9, g = this.gl = new T.Group(); g.position.x = XP; this.s.add(g); const messing = this.messing = new T.MeshStandardMaterial({ color: '#c79a4b', metalness: 1, roughness: .34, roughnessMap: null });
    const u = this.gu = { tex: { value: this.platte.t }, licht: { value: 0 }, entw: { value: 0 }, sicht: { value: 1 } };
    const m = new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 p;varying vec3 n,w;void main(){p=vec2(-position.x,position.y);vec4 q=modelMatrix*vec4(position,1.);w=normalize(cameraPosition-q.xyz);n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}',
      fragmentShader: `uniform sampler2D tex;uniform float licht,entw,sicht;varying vec2 p;varying vec3 n,w;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=vec2(p.x/${(FY * SY).toFixed(3)}+.5,p.y/${(FZ * SZ).toFixed(3)}+.5);float d=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?0.:texture2D(tex,q).r;float fr=pow(1.-abs(dot(n,w)),3.);
vec3 a=vec3(.55,.75,.82)*(.05+.5*fr)+vec3(.86,.93,1.)*d*sicht*1.25;float aa=clamp(.10+.55*fr+d*sicht*1.1,0.,1.);
float r=length(p/vec2(2.8,2.45));vec3 hell=vec3(.80,.785,.74)*(1.-.22*r*r)*(1.+(h(floor(p*60.))-.5)*.05);float s=smoothstep(.22,.85,d)*entw;vec3 b=hell*(1.-.93*s);
gl_FragColor=vec4(mix(a,b,licht),mix(aa,1.,licht));
#include <colorspace_fragment>
}` });
    const f = new T.Mesh(new T.PlaneGeometry(B, H), m); f.rotation.y = PI / 2; f.renderOrder = 4; g.add(f);
    const rand = new T.Mesh(new T.BoxGeometry(.12, H, B), new T.MeshStandardMaterial({ color: '#bfe3e0', transparent: true, opacity: .16, roughness: .05, metalness: 0, envMapIntensity: 1.6, depthWrite: false })); rand.position.x = -.08; rand.renderOrder = 3; g.add(rand);
    const kant = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.12, H, B)), new T.LineBasicMaterial({ color: '#a9dcd8', transparent: true, opacity: .55 })); kant.position.x = -.08; g.add(kant);
    for (const z of [-1, 1]) { const k = new T.Mesh(new T.BoxGeometry(.5, .9, .5), messing); k.position.set(-.05, -H / 2 + .1, z * (B / 2 - .5)); k.castShadow = true; g.add(k); const s = new T.Mesh(new T.CylinderGeometry(.17, .17, .16, 20), messing); s.rotation.z = PI / 2; s.position.set(.26, -H / 2 + .15, z * (B / 2 - .5)); g.add(s); }
    const st = new T.Mesh(new T.BoxGeometry(.4, .35, B + .4), messing); st.position.set(-.05, -H / 2 - .4, 0); st.castShadow = true; g.add(st);
  }
  // ---------- Ofen und Blenden, fahren im zweiten Teil herein ----------
  quelle() {
    const q = this.qu = new T.Group(); this.s.add(q); const platin = new T.MeshStandardMaterial({ color: '#d9dade', metalness: 1, roughness: .28, side: T.DoubleSide, roughnessMap: null }), blech = (x, loch) => { const s = new T.Shape(); s.absarc(0, 0, 1.75, 0, 2 * PI); s.holes.push(loch); const g = new T.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false, curveSegments: 40 }), m = new T.Mesh(g, platin); m.rotation.y = PI / 2; m.position.x = x; m.castShadow = true; q.add(m); const r = new T.Mesh(new T.TorusGeometry(1.86, .2, 14, 60), this.messing); r.rotation.y = PI / 2; r.position.x = x + .03; r.castShadow = true; q.add(r); const f = new T.Mesh(new T.CylinderGeometry(.17, .17, 3.2, 16), this.messing); f.position.set(x + .03, -3.6, 0); f.castShadow = true; q.add(f); };
    const l = new T.Path(); l.absarc(0, 0, .16, 0, 2 * PI, true); blech(XLOCH, l); const s = new T.Path(), a = .8 * SY / 2, b = .11; s.moveTo(-a, -b); s.lineTo(-a, b); s.lineTo(a, b); s.lineTo(a, -b); blech(XSPALT, s);
    const stein = new T.MeshStandardMaterial({ color: '#b9a58c', roughness: .95, metalness: 0 }), ton = new T.Mesh(new T.LatheGeometry([[.42, 1.5], [1.25, 1.5], [1.42, 1.34], [1.42, -1.4], [1.25, -1.55], [0, -1.55]].map(p => new T.Vector2(...p)), 56), stein); ton.rotation.z = -PI / 2; ton.position.x = XOFEN - 1.5; ton.castShadow = ton.receiveShadow = true; q.add(ton);
    this.mund = new T.MeshBasicMaterial({ color: '#000' }); const mu = new T.Mesh(new T.CircleGeometry(.44, 32), this.mund); mu.rotation.y = PI / 2; mu.position.x = XOFEN - .12; q.add(mu);
    const st = new T.Mesh(new T.TorusGeometry(.43, .07, 12, 40), new T.MeshStandardMaterial({ color: '#6d6f74', metalness: 1, roughness: .4 })); st.rotation.y = PI / 2; st.position.x = XOFEN + .02; q.add(st);
    class Wendel extends T.Curve { getPoint(t, o = new T.Vector3()) { const w = t * 2 * PI * 8; return o.set(XOFEN - 2.8 + 2.5 * t, 1.5 * cos(w), 1.5 * sin(w)); } } this.draht = new T.MeshStandardMaterial({ color: '#3a2f2a', emissive: '#ff5a12', emissiveIntensity: 0, metalness: .6, roughness: .5 }); q.add(new T.Mesh(new T.TubeGeometry(new Wendel(), 420, .055, 7), this.draht));
    const hof = bild(leinwand(128, 128, (g, w) => { const v = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); v.addColorStop(0, 'rgba(255,190,110,1)'); v.addColorStop(.25, 'rgba(255,120,40,.45)'); v.addColorStop(1, 'rgba(255,80,10,0)'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); this.hof = new T.Sprite(new T.SpriteMaterial({ map: hof, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); this.hof.scale.set(4.4, 4.4, 1); this.hof.position.set(XOFEN + .15, 0, 0); q.add(this.hof);
    const bock = new T.Mesh(new T.BoxGeometry(2.2, 3, 1.6), this.messing); bock.position.set(XOFEN - 1.5, -2.95, 0); bock.castShadow = true; q.add(bock);
  }
  // ---------- Stabmagnete und Silberatome ----------
  teilchen() {
    const rot = new T.Color('#e23a34'), gruen = new T.Color('#27a35a'), stab = (l, d) => { const g = new T.BoxGeometry(d, l, d, 1, 2, 1), f = new Float32Array(g.attributes.position.count * 3), ix = g.toNonIndexed(), p = ix.attributes.position, c = new Float32Array(p.count * 3); void f; for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3; for (let j = 0; j < 3; j++) (y > 0 ? rot : gruen).toArray(c, (i + j) * 3); } ix.setAttribute('color', new T.BufferAttribute(c, 3)); return ix; };
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .35, metalness: .05, emissive: '#fff', emissiveIntensity: .03 });
    this.stab = new T.Group(); const k = new T.Mesh(stab(1.7, .44), m); k.castShadow = true; this.stab.add(k); this.s.add(this.stab);
    const buch = (z, y) => { const t = bild(leinwand(64, 64, g => { g.fillStyle = '#fff'; g.font = '700 52px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(z, 32, 35); })); for (let i = 0; i < 4; i++) { const e = new T.Mesh(new T.PlaneGeometry(.4, .4), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); const h = new T.Group(); e.position.z = .225; e.position.y = y; h.rotation.y = i * PI / 2; h.add(e); this.stab.add(h); } }; buch('N', .58); buch('S', -.58);
    const pf = this.pfeil = new T.Group(), gelb = new T.MeshBasicMaterial({ color: '#ffd23c', depthTest: false, transparent: true }), sch = new T.Mesh(new T.CylinderGeometry(.06, .06, 1, 12), gelb), sp = new T.Mesh(new T.ConeGeometry(.17, .38, 18), gelb); sch.position.y = .5; sp.position.y = 1.1; pf.add(sch, sp); pf.traverse(o => o.renderOrder = 6); pf.visible = false; this.s.add(pf);
    this.N = 150; this.viele = new T.InstancedMesh(stab(.62, .17), m, this.N); this.viele.frustumCulled = false; this.s.add(this.viele);
    this.NA = 420; this.atome = new T.InstancedMesh(new T.SphereGeometry(.085, 12, 10), new T.MeshStandardMaterial({ color: '#eef3fb', metalness: .85, roughness: .22, emissive: '#b9cdf0', emissiveIntensity: .55 }), this.NA); this.atome.frustumCulled = false; this.s.add(this.atome);
    this.atom = new T.Mesh(new T.SphereGeometry(.2, 32, 24), new T.MeshStandardMaterial({ color: '#f2f5fb', metalness: .95, roughness: .16, emissive: '#c5d6f5', emissiveIntensity: .35 })); this.atom.visible = false; this.s.add(this.atom);
    const hof = bild(leinwand(64, 64, (g, w) => { const v = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); v.addColorStop(0, 'rgba(210,226,255,.9)'); v.addColorStop(.3, 'rgba(150,185,255,.35)'); v.addColorStop(1, 'rgba(120,160,255,0)'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); const h = new T.Sprite(new T.SpriteMaterial({ map: hof, blending: T.AdditiveBlending, depthWrite: false })); h.scale.set(1.5, 1.5, 1); this.atom.add(h);
    const rg = new T.RingGeometry(.86, 1, 40); for (let i = 0; i < 6; i++) { const r = new T.Mesh(rg, new T.MeshBasicMaterial({ color: '#ffe08a', transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide })); r.rotation.y = PI / 2; r.renderOrder = 7; r.visible = false; r.t = 9; this.s.add(r); this.ringe.push(r); }
    this.strom = null; this.los = null;
  }
  // ---------- Zustand ins Bild übertragen ----------
  setze() {
    const a = glatt(klemm(this.apparat, 0, 1)); this.qu.visible = a > .001; this.qu.position.x = -(1 - a) * 15; const g = this.ofen * a, f = 1 + .05 * sin(this.uhr * 7) + .03 * sin(this.uhr * 13.7); this.glut.intensity = 34 * g * f; this.draht.emissiveIntensity = 2.4 * g * f; this.mund.color.setRGB(4.2 * g + .02, 1.7 * g + .01, .5 * g); this.hof.material.opacity = .75 * g * f;
    this.lmat.uniforms.f.value = this.feld; this.lmat.uniforms.t.value = this.uhr; this.linien.visible = this.feld > .01; this.gu.licht.value = this.licht; this.gu.entw.value = this.entw; this.gu.sicht.value = this.unsichtbar ? 0 : 1; this.platte.bild();
    const st = this.zeigStart; this.stab.visible = !!(this.los?.art === 'stab') || st > .01; if (this.los?.art !== 'stab') { this.stab.scale.setScalar(max(.001, st)); this.stab.position.set(XSTART, 0, 0); this.richtung(this.stab, this.winkel, -PI / 2); }
  }
  richtung(o, th, ph) { const d = this._d ||= V(), q = V(0, 1, 0); d.set(sin(th) * cos(ph), cos(th), sin(th) * sin(ph)); o.quaternion.setFromUnitVectors(q, d); }
  ort(b, x0, k) {                                                     // Ort auf der Bahn: k 0 bis 1 vom Start bis zur Platte
    const L = XP - x0, x = x0 + L * k; if (x < -XM) { const a = max(x0, XLOCH), f = klemm((x - a) / (XSPALT - a), 0, 1); return [x, hoch(b[0][1]) * f, quer(b[0][0]) * f, 0]; } const i = min(b.length - 1, (x + XM) / (2 * XM) * (b.length - 1)), j = min(b.length - 2, Math.floor(i)), u = i - j, a = b[j], c = b[j + 1]; return [x, hoch(a[1] + (c[1] - a[1]) * u), quer(a[0] + (c[0] - a[0]) * u), 1];
  }
  ring(y, z) { const r = this.ringe.reduce((a, b) => a.t > b.t ? a : b); r.t = 0; r.position.set(XP + .06, hoch(z), quer(y)); r.visible = true; }
  /** Ein einzelner Stabmagnet mit der eingestellten Drehung oder ein einzelnes Silberatom. */
  einer(art, fertig) {
    const F = this.feldAn ? 1 : 0, s = P.start(); s.v = 687; s.sy *= .3; s.y *= .3; s.sz = 0; s.z = P.ZSTRAHL; const u = art === 'stab' ? cos(this.winkel) : P.quantum(); if (art === 'atom') { s.y = (random() - .5) * .1; s.sy = s.y / P.B1_B2; } let b = [], e = P.flug(s, u, F, b); if (!e) { s.v = 760; b = []; e = P.flug(s, u, F, b) || { y: b[b.length - 1][0], z: b[b.length - 1][1] }; }
    this.los = { art, b, e, u, t: 0, dauer: art === 'stab' ? 1.9 : 1.7, x0: art === 'stab' ? XSTART : XOFEN, ph: -PI / 2, th: this.winkel, fertig };
  }
  /** Viele auf einmal. n: so viele Treffer insgesamt, dauer in s. */
  viel(art, n, dauer, fertig) { this.strom = { art, n, dauer, feld: this.feldAn ? 1 : 0, t: 0, getan: 0, fertig, teile: [], naechst: 0 }; }
  halt() { this.strom = this.los = null; this.viele.count = this.atome.count = 0; this.pfeil.visible = this.atom.visible = false; }
  schritt(dt) {
    this.uhr += dt; const m = this._m ||= new T.Matrix4(), q = this._q ||= new T.Quaternion(), o = this._o ||= new T.Object3D(), eins = V(1, 1, 1), p = this._p ||= V();
    for (const r of this.ringe) { if (!r.visible) continue; r.t += dt * 1.6; if (r.t >= 1) { r.visible = false; continue; } r.scale.setScalar(.12 + .55 * sqrt(r.t)); r.material.opacity = 1 - r.t; }
    const l = this.los; if (l) {
      l.t += dt; const k = min(1, l.t / l.dauer), [x, y, z, da] = this.ort(l.b, l.x0, k); if (l.art === 'stab') { if (da && this.feld > .05) l.ph += dt * 9; this.stab.position.set(x, y, z); this.richtung(this.stab, l.th, l.ph); const nah = klemm((XP - x) / 1.6, 0, 1); this.stab.scale.setScalar(.25 + .75 * nah); this.pfeil.visible = !!da && abs(l.u * this.feld) > .06 && nah > .2; this.pfeil.position.set(x, y, z); this.pfeil.scale.set(1, l.u * 1.35 * this.feld || .01, 1); } else { this.atom.visible = true; this.atom.position.set(x, y, z); }
      if (k >= 1) { this.los = null; this.pfeil.visible = this.atom.visible = false; this.platte.treffer(l.e.y, l.e.z, 14, 2.1); this.ring(l.e.y, l.e.z); l.fertig?.(l); }
    }
    const s = this.strom; if (s) {
      s.t += dt; const im = s.art === 'stab' ? this.viele : this.atome, N = s.art === 'stab' ? this.N : this.NA, reise = s.art === 'stab' ? 1.5 : 1.15, x0 = s.art === 'stab' ? XSTART - 1.5 : XOFEN, takt = reise / N;
      while (s.naechst < min(s.t, s.dauer)) { s.naechst += takt; if (s.teile.length >= N) continue; const st = P.start(), u = s.art === 'stab' ? P.klassisch() : P.quantum(), b = [], e = P.flug(st, u, s.feld, b, 10); s.teile.push({ b, e, u, t0: s.naechst, ph: random() * 6.3, y0: st.y, z0: st.z }); }
      const soll = Math.floor(s.n * klemm((s.t - reise) / s.dauer, 0, 1)); while (s.getan < soll) { s.getan++; const e = P.flug(P.start(), s.art === 'stab' ? P.klassisch() : P.quantum(), s.feld, null, 9); if (e) this.platte.treffer(e.y, e.z, .112, 1.6); }
      let c = 0; s.teile = s.teile.filter(t => { const k = (s.t - t.t0) / reise; if (k >= 1) return false; if (k < 0) return true; const [x, y, z, da] = this.ort(t.b, x0, k); let yy = y, zz = z; if (!da) { const f = s.art === 'stab' ? 1 : klemm((x - XLOCH) / (XSPALT - XLOCH), 0, 1.02); yy = hoch(t.z0) * f; zz = quer(t.y0) * f; } p.set(x, yy, zz); if (s.art === 'stab') { this.richtung(o, Math.acos(t.u), t.ph + (da ? s.t * 9 : 0)); q.copy(o.quaternion); } else q.identity(); im.setMatrixAt(c++, m.compose(p, q, eins)); return true; });
      im.count = c; im.instanceMatrix.needsUpdate = true; if (s.t > s.dauer + reise + .1) { im.count = 0; this.strom = null; s.fertig?.(); }
    } else { this.viele.count = this.atome.count = 0; }
    this.setze();
  }
  get rege() { return !!(this.los || this.strom || this.ringe.some(r => r.visible)); }
  // ---------- Kamera ----------
  /** Blick auf den Punkt ziel aus der Richtung a (Grad, 0 = genau gegen den Strahl), b (Höhe), so weit weg, dass die Breite br und die Höhe ho ins freie Feld passen. */
  blick(ziel, a, b, br, ho, sofort, tempo = 2.4) { this.soll = { z: ziel, a, b, br, ho }; this.tempo = tempo; if (sofort || !this.sicht) this.sicht = { ...this.soll, z: ziel.clone() }; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; this.r.setPixelRatio(min(2, devicePixelRatio || 1)); this.r.setSize(w, h, false); }
  kamera(dt) {
    const s = this.sicht, o = this.soll; if (!s || !this.frei) return; const k = 1 - exp(-dt * this.tempo); for (const n of ['a', 'b', 'br', 'ho']) s[n] += (o[n] - s[n]) * k; s.z.lerp(o.z, k);
    const f = this.frei, fov = 30, a = (s.a + this.dreh.a) * G, b = klemm(s.b + this.dreh.b, -20, 80) * G, t = Math.tan(fov * G / 2), d = max(s.ho / 2 / t, s.br / 2 / (t * f.w / f.h)) / this.dreh.z, c = this.k; c.fov = 2 * Math.atan(t * this.h / f.h) / G; c.aspect = this.w / this.h;
    c.position.set(s.z.x + d * cos(b) * cos(a), s.z.y + d * sin(b), s.z.z + d * cos(b) * sin(a)); c.lookAt(s.z); const mx = f.x + f.w / 2 - this.w / 2, my = f.y + f.h / 2 - this.h / 2; c.setViewOffset(this.w, this.h, -mx, -my, this.w, this.h); c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.ruhig = abs(s.a - o.a) + abs(s.b - o.b) + abs(s.br - o.br) + s.z.distanceTo(o.z) < .02;
  }
  punkt(v) { const p = v.clone().project(this.k); return { x: (p.x + 1) / 2 * this.w, y: (1 - p.y) / 2 * this.h, da: p.z < 1 }; }
  male() { this.r.render(this.s, this.k); }
}
export const ORT = { start: V(XSTART, 0, 0), schneide: V(XM * .1, SCHNEIDE + 2.2, 1.7), rinne: V(XM * .1, RINNE - .05, 2.6), platte: V(XP, 2.45, -1.6), ofen: V(XOFEN - 1.4, 1.5, 0), loch: V(XLOCH, 2.0, 0), spalt: V(XSPALT, 2.0, 0), oben: V(XP, hoch(P.ZSTRAHL + .19), -1.6), mitte: V(XP, 0, -2.2), unten: V(XP, hoch(P.ZSTRAHL - .19), -1.6) };
export { V };
