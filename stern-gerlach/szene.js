// Der Apparat mit heutigen Laborgeräten (Norbert, 28.12.2026: „High-Tech modernste Laborausstattung“), quer zum Strahl stark vergrößert: Schneide oben, Rinne unten, Glasplatte vorn. Alles in Echtzeit (three.js), selbst entworfen.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, dreher, leitung, leinwand, punkt, aufsBild } from './buehne.js';
import * as P from './physik.js';
const { sin, cos, min, max, abs, PI, exp, random, sqrt, hypot } = Math, G = PI / 180;
// Maßstab: 1 mm im Versuch sind quer 2,5 cm (längs des Spalts) und 4 cm (hoch), entlang des Strahls 2 mm je mm im Magneten. Einheit hier: cm.
export const SY = 2.5, SZ = 4, XM = 3.5, XP = 3.95, XSPALT = -4.1, XLOCH = -7.7, XOFEN = -10.9, XSTART = -5.4, XBAD = 7.9;
const DREHUNG = -40 * G, BODEN = -6.35;                              // Der ganze Aufbau steht schräg, damit das Studiolicht auf die Vorderseite fällt; Oberkante der Holzplatte
const hoch = z => (z - P.ZSTRAHL) * SZ, quer = y => -y * SY, SCHNEIDE = hoch(0), RINNE = hoch(-1);
const GY = 200, GZ = 160, FY = 2, FZ = 1;                           // Raster der Platte: 2 mm mal 1 mm um den Strahl
export const FELD_CM = 1.3 * SY;                                    // Durchmesser des Blicks durch das Mikroskop: 1,3 mm
const V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a, b) => max(a, min(b, x));
const bild = (c, farbe = true) => { const t = new T.CanvasTexture(c); if (farbe) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };

// ---------- Stoffe und Bauteile eines heutigen Labors ----------
const std = o => new T.MeshStandardMaterial(o), leucht = (f, h = 1) => new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h) });
const stoffe = () => ({ edel: std({ color: '#d3dae2', metalness: 1, roughness: .2 }), matt: std({ color: '#aab4bf', metalness: 1, roughness: .42 }), schwarz: std({ color: '#171c24', roughness: .42, metalness: .55 }), weiss: new T.MeshPhysicalMaterial({ color: '#e4eaf1', roughness: .34, metalness: .05, clearcoat: .7, clearcoatRoughness: .2 }), keramik: std({ color: '#f1f0ea', roughness: .5 }), kabel: std({ color: '#232a35', roughness: .5 }), kante: leucht('#6fc3ff', 1.7), rot: std({ color: '#d8342e', roughness: .4 }), blau: std({ color: '#2f6fd0', roughness: .4 }) });
/** Kasten mit runden Ecken und Fase: Breite x, Höhe y, Tiefe z, Mitte im Ursprung */
const kasten = (a, b, c, r = .12, f = .05) => { r = min(r, a / 2 - f - .001, c / 2 - f - .001); const s = new T.Shape(), x = a / 2 - f, z = c / 2 - f; s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z); const g = new T.ExtrudeGeometry(s, { depth: b - 2 * f, bevelSize: f, bevelThickness: f, bevelSegments: 3, curveSegments: 6 }); g.rotateX(-PI / 2); g.translate(0, f - b / 2, 0); return g; };
/** Schrauben im Kreis, Achse x oder y */
const schrauben = (o, mat, r, n, x, y, z, achse, d = .09) => { const e = new T.InstancedMesh(new T.CylinderGeometry(d, d, .14, 6), mat, n), q = new T.Object3D(); for (let i = 0; i < n; i++) { const a = 2 * PI * (i + .5) / n; if (achse === 'x') { q.position.set(x, y + r * sin(a), z + r * cos(a)); q.rotation.set(0, 0, PI / 2); } else { q.position.set(x + r * cos(a), y, z + r * sin(a)); q.rotation.set(0, 0, 0); } q.updateMatrix(); e.setMatrixAt(i, q.matrix); } o.add(e); return e; };
/** Säule für optische Tische: Klemmfuß, schwarzer Halter mit Rändelschraube, blanker Stab bis zur Höhe oben */
const saeule = (m, st, x, z, oben, r = .2) => { const h = oben - BODEN, k = min(2.1, h * .55); m(kasten(1.5, .2, .95, .3), st.schwarz, x, BODEN + .1, z); for (const i of [-1, 1]) m(new T.CylinderGeometry(.12, .12, .12, 6), st.edel, x + i * .56, BODEN + .26, z); m(new T.CylinderGeometry(r + .17, r + .17, k, 36), st.schwarz, x, BODEN + .2 + k / 2, z); m(new T.CylinderGeometry(r + .19, r + .19, .08, 36), st.matt, x, BODEN + .2 + k, z); m(new T.CylinderGeometry(.13, .13, .34, 20).rotateX(PI / 2), st.matt, x, BODEN + k - .15, z + r + .3); m(new T.CylinderGeometry(r, r, h - .3, 32), st.edel, x, BODEN + .3 + (h - .3) / 2, z); };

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
    this.r = zeichner(cv); this.s = new T.Scene(); this.g = new T.Group(); this.g.rotation.y = DREHUNG; this.g.updateMatrixWorld(); this.s.add(this.g);
    this.k = new T.PerspectiveCamera(30, 1, .5, 200); this.sicht = null; this.dreh = { a: 0, b: 0, z: 1 }; this.heim = false; this.frei = null; this.w = 0; this.wiegt = 1;
    this.winkel = 60 * G; this.feld = 1; this.apparat = 0; this.licht = 0; this.entw = 0; this.flach = 0; this.ofen = 0; this.zeigStart = 1; this.bad = 0; this.becken = 0; this.schub = [0, 0]; this.uhr = 0; this.platte = new Platte(); this.fliegt = []; this.ringe = [];
    this.st = stoffe(); this.umgebung(); this.tisch(); this.magnet(); this.glas(); this.entwickler(); this.quelle(); this.teilchen(); this.setze();
  }
  umgebung() {                                                        // auch nach einem verlorenen Grafikkontext aufrufbar
    if (this.lampen) this.s.remove(...this.lampen); const vor = new Set(this.s.children); this.studio(); this.lampen = this.s.children.filter(c => !vor.has(c)); this.spiegel = this.spiegelung(); for (const m of [this.stahl, this.platin]) if (m) m.envMap = this.spiegel;
  }
  // Kühles Licht aus großen Leuchtfeldern: Blanker Stahl spiegelt klare Streifen. Dahinter ein dunkelblauer Raum.
  studio() {
    const s = new T.Scene(), z = this.s, k = (f, h, x, y, zz, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, zz); s.add(m); };
    k('#45566f', .5, 0, 0, 0, 40, 26, 40); k('#151d2b', .6, 0, -9, 0, 40, .4, 40); for (const x of [-12, -4, 4, 12]) k('#f2f7ff', 6.5, x, 12, 0, 2, .4, 26); k('#ffffff', 5, -14, 3, 13, 2, 11, .5); k('#ffffff', 3.4, 11, 2, 16, 3, 10, .5); k('#8ec8ff', 3, 19, 3, -4, .5, 10, 3); k('#8ec8ff', 2.6, -19, 3, -6, .5, 10, 3); k('#0b111b', 1, 2, 0, 18, 6, 14, .5); k('#e6f0ff', 1.6, 0, 4, -19, 26, .8, .5);
    const p = new T.PMREMGenerator(this.r); z.environment = p.fromScene(s, .015, .1, 60).texture; z.environmentIntensity = 1; p.dispose();
    const b = z.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .45, w * .4, 0, w * .45, w * .4, w * .75); v.addColorStop(0, '#29436e'); v.addColorStop(.5, '#12203d'); v.addColorStop(1, '#070c18'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); b.colorSpace = T.SRGBColorSpace;
    const l = new T.SpotLight('#f3f8ff', 1700, 70, 28 * G, .7, 2); l.position.set(9, 18, 12); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 48; l.shadow.bias = -.0006; l.shadow.normalBias = .03; const d = new T.DirectionalLight('#7db1ff', .9); d.position.set(-8, 7, -9); z.add(l, l.target, d);
  }
  // Optischer Tisch: Stahlplatte mit Gewindelöchern im Raster, schwarzer Kern, Lichtkante
  tisch() {
    const m = bauer(this.g), st = this.st, X0 = -17.5, X1 = 12.5, B = 15, L = X1 - X0, r = 1.25;
    const t = bild(leinwand(128, 128, g => { g.fillStyle = '#c2cad3'; g.fillRect(0, 0, 128, 128); g.beginPath(); g.arc(64, 64, 17, 0, 7); g.fillStyle = '#e6ecf2'; g.fill(); g.beginPath(); g.arc(64, 64, 13, 0, 7); g.fillStyle = '#0b0f16'; g.fill(); })); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / r, 1 / r); t.anisotropy = 8;
    const p = m(kasten(L, .5, B, .5), [std({ color: '#8f9aa7', map: t, metalness: .9, roughness: .4 }), st.edel], (X0 + X1) / 2, BODEN - .25, 0); p.castShadow = false; m(kasten(L - .3, 1.5, B - .3, .5), st.schwarz, (X0 + X1) / 2, BODEN - 1.25, 0).castShadow = false; m(kasten(L - .1, .07, B - .1, .5, .02), st.kante, (X0 + X1) / 2, BODEN - .56, 0).castShadow = false;
  }
  // ---------- Magnet: Schneide (Südpol) oben, Rinne (Nordpol) unten, dazu je eine vergossene, wassergekühlte Spule, gehalten von einem weiß lackierten Joch ----------
  magnet() {
    const M = this.mag = new T.Group(), st = this.st, m = bauer(M); this.g.add(M);
    const stahl = this.stahl = new T.MeshStandardMaterial({ color: '#d3dae4', metalness: 1, roughness: .42, roughnessMap: this.schliff(), envMap: this.spiegel, envMapIntensity: 1 }), an = this.an = leucht('#6fc3ff', 1.8);      // Leuchtringe: an, solange das Feld an ist
    const zieh = (pts, mat, tief = XM, f = .09, innen = true) => { const g = new T.ExtrudeGeometry(new T.Shape(pts.map(p => new T.Vector2(...p))), { depth: 2 * tief - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 3, bevelOffset: innen ? -f : 0 }); g.translate(0, 0, f - tief); g.rotateY(PI / 2); return m(g, mat); };
    const t = SCHNEIDE + .05, o = RINNE, w = .75 * SY; zieh([[-.05, t], [.05, t], [1.95, t + 2.05], [1.95, t + 2.75], [-1.95, t + 2.75], [-1.95, t + 2.05]], stahl, XM, .05, false);
    const kante = m(new T.CylinderGeometry(.045, .045, 2 * XM + .02, 10), st.edel, 0, t); kante.rotation.z = PI / 2;
    zieh([[-3.1, o - 1.5], [3.1, o - 1.5], [3.1, o - .75], [2.6, o], [w, o], [w, o - 1.05], [-w, o - 1.05], [-w, o], [-2.6, o], [-3.1, o - .75]], stahl);
    const band = (f, y, z) => m(new T.BoxGeometry(2 * XM + .03, .3, 2 * z + .03), new T.MeshPhysicalMaterial({ color: f, roughness: .35, clearcoat: 1, clearcoatRoughness: .15 }), 0, y); band('#1f8f4d', t + 2.42, 2.0); band('#c9302c', o - 1.32, 3.1);      // Südpol grün, Nordpol rot
    const spule = (y, h) => {                                         // Gehäuse zwischen zwei Stahlflanschen, Leuchtring, Anschlüsse für das Kühlwasser hinten
      const H = h + .4; m(dreher([[0, 0], [2.86, 0], [2.92, .06], [2.92, H - .06], [2.86, H], [0, H]], 96), st.weiss, 0, y); m(dreher([[2.9, 0], [2.96, 0], [2.96, .1], [2.9, .1]], 96), an, 0, y + H / 2 - .05).castShadow = false;
      for (const u of [y, y + H - .2]) { m(dreher([[0, 0], [3.16, 0], [3.2, .04], [3.2, .16], [3.16, .2], [0, .2]], 96), st.edel, 0, u); } schrauben(M, st.matt, 3.04, 20, 0, y + H + .03, 0, 'y', .07);
      for (const x of [-.7, .7]) { m(new T.CylinderGeometry(.2, .2, .5, 24).rotateX(PI / 2), st.edel, x, y + H / 2, -3.05); m(new T.CylinderGeometry(.26, .26, .16, 6).rotateX(PI / 2), st.matt, x, y + H / 2, -3.2); }
    }; spule(t + 2.8, .86); spule(o - 2.76, .86);
    const oben = t + 4.06; zieh([[-1.55, oben], [3.75, oben], [3.75, BODEN + .55], [-1.9, BODEN + .55], [-1.9, BODEN], [5, BODEN], [5, oben + .45], [4.65, oben + .8], [-1.2, oben + .8], [-1.55, oben + .45]], st.weiss, 1.6, .1);
    m(kasten(2.5, .1, 4.6, .2), st.schwarz, 0, oben + .84, -1.4); m(kasten(.07, .05, 3.6, .02, .015), an, .95, oben + .9, -1.4).castShadow = false; for (const z of [-3, .2]) for (const x of [-.9, .7]) m(new T.CylinderGeometry(.13, .13, .12, 6), st.edel, x, oben + .94, z);
    m(kasten(.12, .9, 1.5, .1), st.schwarz, 1.64, oben + .38, -.1); const tafel = bild(leinwand(256, 144, (g, w, h) => { g.fillStyle = '#071630'; g.fillRect(0, 0, w, h); g.fillStyle = '#7fc8ff'; g.font = '700 58px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.fillText('MAGNET', w / 2, 66); g.fillRect(30, 92, 196, 12); })); const sch = this.schirm = m(new T.PlaneGeometry(1.3, .72), new T.MeshBasicMaterial({ map: tafel }), 1.71, oben + .38, -.1); sch.rotation.y = PI / 2; sch.castShadow = false;
    // Kabel und Kühlschläuche nach hinten
    for (const [x, mat, d] of [[1.0, st.rot, 0], [-.7, st.blau, .5]]) { m(new T.CylinderGeometry(.24, .24, .5, 24), st.schwarz, x, oben + 1.0, -3.2); m(new T.CylinderGeometry(.25, .25, .12, 24), mat, x, oben + 1.18, -3.2); m(leitung([[x, oben + 1.2, -3.2], [x + .1, oben + 1.9, -3.9 - d], [x + .5, 2, -6 - d], [x + .7, -3.5, -6.5 - d], [x + 1.5, BODEN + .15, -7 - d], [x + 6, BODEN - 2, -11]], .13, 70), st.kabel); }
    for (const x of [-.7, .7]) m(leitung([[x, t + 3.43, -3.3], [x * 1.4, t + 3.2, -4.6], [x * 1.6 - 1, -1.5, -5.4], [x * 1.4 - 1, o - 2.2, -4.7], [x, o - 2.13, -3.3]], .11, 60), x < 0 ? st.blau : st.kabel);
    // Feldlinien: oben dicht, unten locker
    const fl = this.linien = new T.Group(); M.add(fl); const mat = this.lmat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { f: { value: 1 }, t: { value: 0 } }, vertexShader: 'attribute float q;varying float s;void main(){s=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float f,t;varying float s;void main(){float p=fract(s*1.4-t*.22);gl_FragColor=vec4(vec3(.38,.62,1.)*(.30+.85*smoothstep(.80,1.,p)),f*.62);}' });
    for (const x of [-2.6, 0, 2.6]) for (let i = -4; i <= 4; i++) { const u = i / 4, a = V(x, o - (abs(u * 2.6) < w ? .55 : .03), u * 2.6), s = .10 + 1.7 * abs(u) ** 1.7, e = V(x, t + s * .8, Math.sign(u) * s * .55), k = new T.CubicBezierCurve3(a, V(x, o + 1.7, u * 2.75), V(x, t - 1.0 + s * .2, Math.sign(u) * (s * 1.0 + .28 * abs(u))), e), g = new T.TubeGeometry(k, 28, .017, 5), c = g.attributes.uv.count, q = new Float32Array(c); for (let j = 0; j < c; j++) q[j] = g.attributes.uv.getX(j); g.setAttribute('q', new T.BufferAttribute(q, 1)); fl.add(new T.Mesh(g, mat)); }
  }
  spiegelung() {                                                      // Ebener Stahl zeigt nur einen kleinen Teil des Studios. Darum spiegelt er eigene Lichtstreifen: So bekommt jede Fläche einen Verlauf wie blankes Metall.
    const s = new T.Scene(), h = (u, a, b, c) => a + b * exp(-(((u - c) / 2.6) ** 2)), k = (f, l, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(l), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
    k('#4a4e58', .35, 0, 0, 0, 60, 60, 60); for (let u = -20; u <= 20; u++) { k('#dfe6f2', h(u, .10, .75, -3) + h(u, 0, .35, 7), u, -14, 0, 1, .2, 40); k('#e9ecf2', h(u, .22, 1.5, 0) + h(u, 0, .5, -8), 20, 0, u, .2, 26, 1); k('#dce9fb', h(u, .16, .95, 5) + h(u, 0, .4, -4), -20, 0, u, .2, 26, 1); k('#e6f0ff', h(u, .2, 1.4, 4), u, 4, -20, 1, 30, .2); }
    const p = new T.PMREMGenerator(this.r), t = p.fromScene(s, .01, .1, 80).texture; p.dispose(); return t;
  }
  schliff() {                                                         // feine Schleifspuren: Sie teilen die Spiegelung auf ebenem Stahl
    const t = new T.CanvasTexture(leinwand(512, 512, (g, w, h) => { g.fillStyle = '#7d7d7d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 84 + random() * 84, l = 160 + random() * 350, y = random() * h; g.fillStyle = `rgba(${v},${v},${v},.3)`; g.fillRect(random() * (w + l) - l, y, l, .6 + random()); } })); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(.13, .21); t.anisotropy = 8; return t;
  }
  // ---------- Glasplatte mit Silberschicht in einem Messinghalter ----------
  glas() {
    const B = 5.6, H = 5.4, st = this.st, g = this.gl = new T.Group(), h = new T.Group(), m = bauer(h); g.position.x = h.position.x = XP; this.g.add(g, h);
    const u = this.gu = { tex: { value: this.platte.t }, licht: { value: 0 }, entw: { value: 0 }, sicht: { value: 1 } };
    const sm = new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 p;varying vec3 n,w;void main(){p=vec2(-position.x,position.y);vec4 q=modelMatrix*vec4(position,1.);w=normalize(cameraPosition-q.xyz);n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}',
      fragmentShader: `uniform sampler2D tex;uniform float licht,entw,sicht;varying vec2 p;varying vec3 n,w;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=vec2(p.x/${(FY * SY).toFixed(3)}+.5,p.y/${(FZ * SZ).toFixed(3)}+.5);float d=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?0.:texture2D(tex,q).r;float fr=pow(1.-abs(dot(n,w)),3.);
vec3 a=vec3(.55,.75,.82)*(.05+.5*fr)+vec3(1.,.94,.82)*d*sicht*1.25;float aa=clamp(.10+.55*fr+d*sicht*1.1,0.,1.);
float r=length(p/vec2(2.8,2.7));vec3 hell=vec3(.80,.785,.74)*(1.-.22*r*r)*(1.+(h(floor(p*60.))-.5)*.05);float s=smoothstep(.22,.85,d)*entw;vec3 b=hell*(1.-.985*s);
gl_FragColor=vec4(mix(a,b,licht),mix(aa,1.,licht));
#include <colorspace_fragment>
}` });
    const f = new T.Mesh(new T.PlaneGeometry(B, H), sm); f.rotation.y = PI / 2; f.renderOrder = 4; g.add(f);
    const rand = new T.Mesh(new T.BoxGeometry(.12, H, B), new T.MeshStandardMaterial({ color: '#bfe3e0', transparent: true, opacity: .12, roughness: .05, metalness: 0, envMapIntensity: 1.5, depthWrite: false })); rand.position.x = -.08; rand.renderOrder = 3; g.add(rand);
    const kant = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.12, H, B)), new T.LineBasicMaterial({ color: '#a9dcd8', transparent: true, opacity: .55 })); kant.position.x = -.08; g.add(kant);
    // Schwarz eloxierte Schiene mit zwei Klemmen auf zwei Säulen
    const y = -H / 2 - .2; m(kasten(.46, .36, B + 1, .08), st.schwarz, -.06, y, 0); m(kasten(.03, .06, B + .3, .01, .01), st.kante, .19, y, 0).castShadow = false; for (const z of [-1, 1]) { saeule(m, st, -.06, z * 1.75, y - .1, .19); for (const s of [-1, 1]) m(kasten(.12, .66, .8, .05, .03), st.schwarz, -.08 + s * .15, -H / 2 + .1, z * 1.75); m(new T.CylinderGeometry(.13, .13, .2, 6).rotateZ(PI / 2), st.edel, .2, -H / 2 + .12, z * 1.75); m(new T.CylinderGeometry(.2, .2, .1, 28).rotateX(PI / 2), st.matt, -.06, y, z * (B / 2 + .54)); }
  }
  // ---------- Becken mit Entwickler: fährt herein, die Platte taucht ein (Wert bad von 0 bis 1) ----------
  entwickler() {
    const g = this.be = new T.Group(), st = this.st, m = bauer(g), W = 6.7, H = 6.7, D = 2.1, U = BODEN + .4, F = 5.9; g.visible = false; this.g.add(g);
    const wanne = new T.MeshStandardMaterial({ color: '#d8f0f2', transparent: true, opacity: .13, roughness: .05, metalness: 0, envMapIntensity: 1.5, depthWrite: false }), saft = new T.MeshStandardMaterial({ color: '#c9a866', transparent: true, opacity: .20, roughness: .1, metalness: 0, depthWrite: false });
    const wand = (a, b, c, x, y, z) => { const e = m(new T.BoxGeometry(a, b, c), wanne, x, y, z); e.renderOrder = 6; e.castShadow = e.receiveShadow = false; }; for (const s of [-1, 1]) { wand(.12, H, W, s * D / 2, U + H / 2, 0); wand(D, H, .12, 0, U + H / 2, s * W / 2); } wand(D, .16, W, 0, U + .08, 0);
    const kant = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(D + .12, H, W + .12)), new T.LineBasicMaterial({ color: '#c4ecea', transparent: true, opacity: .6 })); kant.position.y = U + H / 2; g.add(kant);
    this.saft = m(new T.BoxGeometry(D - .14, F, W - .14), saft, 0, U + .16 + F / 2, 0); this.saft.renderOrder = 5; this.saft.castShadow = this.saft.receiveShadow = false; this.spiegelY = U + .16 + F;
    const o = m(new T.PlaneGeometry(D - .14, W - .14), new T.MeshStandardMaterial({ color: '#e8d2a0', transparent: true, opacity: .35, roughness: .06, metalness: 0, depthWrite: false }), 0, this.spiegelY + .01, 0); o.rotation.x = -PI / 2; o.renderOrder = 5; o.castShadow = false;
    m(kasten(D + .9, .34, W + .9, .25), st.weiss, 0, BODEN + .19, 0); m(kasten(D + .5, .06, W + .5, .2, .02), st.kante, 0, BODEN + .38, 0).castShadow = false; for (const y of [U + .2, U + H]) for (const q of [-1, 1]) m(kasten(D + .3, .12, .1, .03, .02), st.edel, 0, y, q * (W / 2 + .06));
  }
  // ---------- Ofen und Blenden, fahren im zweiten Teil herein ----------
  quelle() {
    const q = this.qu = new T.Group(), st = this.st, m = bauer(q); this.g.add(q); const platin = this.platin = std({ color: '#e6e8ec', metalness: 1, roughness: .34, envMap: this.spiegel, envMapIntensity: 1.3, side: T.DoubleSide });
    const blende = (x, loch) => {                                      // Platinblende im Stahlring, der sitzt in einem schwarzen Halter mit Feintrieben
      const s = new T.Shape(); s.absarc(0, 0, 1.6, 0, 2 * PI); s.holes.push(loch); m(new T.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false, curveSegments: 40 }), platin, x).rotation.y = PI / 2;
      const f = new T.Shape(), w = 2.05, e = .35; f.moveTo(-w + e, -w); f.lineTo(w - e, -w); f.quadraticCurveTo(w, -w, w, -w + e); f.lineTo(w, w - e); f.quadraticCurveTo(w, w, w - e, w); f.lineTo(-w + e, w); f.quadraticCurveTo(-w, w, -w, w - e); f.lineTo(-w, -w + e); f.quadraticCurveTo(-w, -w, -w + e, -w); const h = new T.Path(); h.absarc(0, 0, 1.68, 0, 2 * PI, true); f.holes.push(h); const g = new T.ExtrudeGeometry(f, { depth: .3, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 2, curveSegments: 40 }); m(g, st.schwarz, x - .14).rotation.y = PI / 2;
      m(dreher([[1.5, 0], [1.74, 0], [1.78, .04], [1.78, .1], [1.5, .1]], 80), st.edel, x + .2).rotation.z = -PI / 2; schrauben(q, st.matt, 1.64, 6, x + .32, 0, 0, 'x', .06);
      for (const [y, z] of [[1.6, -1.6], [-1.6, 1.6]]) m(new T.CylinderGeometry(.17, .17, .5, 24).rotateZ(PI / 2), st.matt, x - .45, y, z); saeule(m, st, x, 0, -2.0);
    };
    const l = new T.Path(); l.absarc(0, 0, .16, 0, 2 * PI, true); blende(XLOCH, l); const s = new T.Path(), a = .8 * SY / 2, b = .11; s.moveTo(-a, -b); s.lineTo(-a, b); s.lineTo(a, b); s.lineTo(a, -b); blende(XSPALT, s);
    const dreh = (p, mat, x) => { const e = m(dreher(p, 80), mat, x); e.rotation.z = -PI / 2; return e; };      // Drehachse in Strahlrichtung
    // Verdampferzelle: Tiegel aus weißer Keramik mit Heizwendel, dahinter ein Vakuumflansch mit Schrauben und Stromzuführung
    dreh([[0, -1.4], [1.15, -1.4], [1.24, -1.3], [1.24, 1.42], [1.15, 1.5], [.42, 1.5]], st.keramik, XOFEN - 1.5); dreh([[.42, 0], [1.5, 0], [1.56, .05], [1.56, .2], [1.5, .25], [.42, .25]], st.edel, XOFEN - .2); schrauben(q, st.matt, 1.32, 8, XOFEN + .08, 0, 0, 'x', .07);
    const XF = XOFEN - 3.3; for (const x of [XF - .42, XF]) dreh([[0, 0], [2.0, 0], [2.06, .06], [2.06, .3], [2.0, .36], [0, .36]], st.edel, x); schrauben(q, st.matt, 1.76, 16, XF + .42, 0, 0, 'x', .11); schrauben(q, st.matt, 1.76, 16, XF - .47, 0, 0, 'x', .11); for (let i = 0; i < 3; i++) { const w = i * 2 * PI / 3 + PI / 2; m(new T.CylinderGeometry(.08, .08, 3.3, 16).rotateZ(PI / 2), st.edel, XOFEN - 1.7, 1.5 * sin(w), 1.5 * cos(w)); }
    dreh([[0, -1], [.85, -1], [.95, -.9], [.95, .02]], st.weiss, XF - .42); dreh([[.94, 0], [.99, 0], [.99, .08], [.94, .08]], st.kante, XF - .75); m(leitung([[XF - 1.3, .2, 0], [XF - 2.2, .1, -.2], [XF - 2.9, -2.5, -1.4], [XF - 2.6, BODEN + .15, -3.4], [XF, BODEN + .15, -9]], .14, 50), st.kabel);
    this.mund = new T.MeshBasicMaterial({ color: '#000' }); const mu = m(new T.CircleGeometry(.44, 32), this.mund, XOFEN - .02); mu.rotation.y = PI / 2; mu.castShadow = false;
    class Wendel extends T.Curve { getPoint(t, o = new T.Vector3()) { const w = t * 2 * PI * 8; return o.set(XOFEN - 2.55 + 2.1 * t, 1.33 * cos(w), 1.33 * sin(w)); } } this.draht = new T.MeshStandardMaterial({ color: '#3a2f2a', emissive: '#ff5a12', emissiveIntensity: 0, metalness: .6, roughness: .5 }); m(new T.TubeGeometry(new Wendel(), 420, .06, 7), this.draht);
    this.hof = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: '#ff9a4a', blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); this.hof.scale.set(4.4, 4.4, 1); this.hof.position.set(XOFEN + .15, 0, 0); q.add(this.hof);
    m(kasten(.7, .5, 2.4, .1), st.schwarz, XF + .16, -2.2, 0); for (const z of [-.8, .8]) saeule(m, st, XF + .16, z, -2.4, .18); this.glut = new T.PointLight('#ff7a28', 0, 14, 2); this.glut.position.set(XOFEN + 1.1, 0, .2); q.add(this.glut);
  }
  // ---------- Stabmagnete und Silberatome ----------
  teilchen() {
    const rot = new T.Color('#e23a34'), gruen = new T.Color('#27a35a'), stab = (l, d) => { const g = new T.BoxGeometry(d, l, d, 1, 2, 1), f = new Float32Array(g.attributes.position.count * 3), ix = g.toNonIndexed(), p = ix.attributes.position, c = new Float32Array(p.count * 3); void f; for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3; for (let j = 0; j < 3; j++) (y > 0 ? rot : gruen).toArray(c, (i + j) * 3); } ix.setAttribute('color', new T.BufferAttribute(c, 3)); return ix; };
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .35, metalness: .05, emissive: '#fff', emissiveIntensity: .03 });
    this.stab = new T.Group(); const k = new T.Mesh(stab(1.95, .5), m); k.castShadow = true; this.stab.add(k); this.g.add(this.stab);
    const buch = (z, y) => { const t = bild(leinwand(64, 64, g => { g.fillStyle = '#fff'; g.font = '700 52px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(z, 32, 35); })); for (let i = 0; i < 4; i++) { const e = new T.Mesh(new T.PlaneGeometry(.46, .46), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); const h = new T.Group(); e.position.z = .255; e.position.y = y; h.rotation.y = i * PI / 2; h.add(e); this.stab.add(h); } }; buch('N', .66); buch('S', -.66);
    const pf = this.pfeil = new T.Group(), gelb = new T.MeshBasicMaterial({ color: '#ffc52e', depthTest: false, transparent: true }), sch = new T.Mesh(new T.CylinderGeometry(.06, .06, 1, 12), gelb), sp = new T.Mesh(new T.ConeGeometry(.17, .38, 18), gelb); sch.position.y = .5; sp.position.y = 1.1; pf.add(sch, sp); pf.traverse(o => o.renderOrder = 6); pf.visible = false; this.g.add(pf);
    this.N = 150; this.viele = new T.InstancedMesh(stab(.62, .17), m, this.N); this.viele.frustumCulled = false; this.g.add(this.viele);
    this.NA = 420; const ag = this.ag = new T.BufferGeometry(); ag.setAttribute('position', new T.BufferAttribute(new Float32Array(this.NA * 3), 3)); ag.setDrawRange(0, 0);        // Silberatome als warme Lichtpunkte
    const ap = this.atome = new T.Points(ag, this.am = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { m: { value: punkt() }, h: { value: 700 } }, vertexShader: 'uniform float h;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=.5*h/-q.z;}', fragmentShader: 'uniform sampler2D m;void main(){gl_FragColor=vec4(vec3(1.,.94,.80)*texture2D(m,gl_PointCoord).a*.42,1.);}' })); ap.frustumCulled = false; ap.renderOrder = 5; this.g.add(ap);
    this.atom = new T.Mesh(new T.SphereGeometry(.2, 32, 24), new T.MeshStandardMaterial({ color: '#f5f3ee', metalness: .95, roughness: .16, emissive: '#ffe9c4', emissiveIntensity: .35 })); this.atom.visible = false; this.g.add(this.atom);
    const h = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: '#ffe6bd', blending: T.AdditiveBlending, depthWrite: false, transparent: true })); h.scale.set(2.3, 2.3, 1); this.atom.add(h);
    const rg = new T.RingGeometry(.86, 1, 40); for (let i = 0; i < 6; i++) { const r = new T.Mesh(rg, new T.MeshBasicMaterial({ color: '#ffe08a', transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide })); r.rotation.y = PI / 2; r.renderOrder = 7; r.visible = false; r.t = 9; this.g.add(r); this.ringe.push(r); }
    this.strom = null; this.los = null;
  }
  // ---------- Zustand ins Bild übertragen ----------
  setze() {
    const a = glatt(klemm(this.apparat, 0, 1)); this.qu.visible = a > .001; this.qu.position.x = -(1 - a) * 15; const g = this.ofen * a, f = 1 + .05 * sin(this.uhr * 7) + .03 * sin(this.uhr * 13.7); this.glut.intensity = 34 * g * f; this.draht.emissiveIntensity = 2.4 * g * f; this.mund.color.setRGB(4.2 * g + .02, 1.7 * g + .01, .5 * g); this.hof.material.opacity = .75 * g * f;
    this.an.color.set('#6fc3ff').multiplyScalar(.12 + 1.7 * this.feld); this.schirm.material.color.setScalar(.15 + .85 * this.feld); this.lmat.uniforms.f.value = this.feld; this.lmat.uniforms.t.value = this.uhr; this.linien.visible = this.feld > .01; this.gu.licht.value = this.licht; this.gu.entw.value = this.entw; this.gu.sicht.value = this.unsichtbar ? 0 : 1; this.gl.scale.y = 1 - .375 * this.flach; this.platte.bild(); this.tauche();
    const st = this.zeigStart; this.stab.visible = !!(this.los?.art === 'stab') || st > .01; if (this.los?.art !== 'stab') { this.stab.scale.setScalar(max(.001, st)); this.stab.position.set(XSTART, 0, 0); this.richtung(this.stab, this.winkel, -PI / 2); }
  }
  tauche() {                                                          // hoch aus dem Halter, vor zum Becken, hinein, warten, zurück
    const b = this.bad, r = (a, e) => glatt(klemm((b - a) / (e - a), 0, 1)), g = this.gl, vor = r(.10, .24) - r(.80, .93); g.position.x = XP + (XBAD - XP) * vor; g.position.y = 3.6 * (r(0, .12) - r(.90, 1)) - 6.9 * (r(.22, .40) - r(.68, .82)); const k = glatt(klemm(this.becken, 0, 1)); this.be.visible = k > .001; this.be.position.x = XBAD + (1 - k) * 14;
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
  halt() { this.strom = this.los = null; this.viele.count = 0; this.ag.setDrawRange(0, 0); this.pfeil.visible = this.atom.visible = false; }
  schritt(dt) {
    this.uhr += dt; const m = this._m ||= new T.Matrix4(), q = this._q ||= new T.Quaternion(), o = this._o ||= new T.Object3D(), eins = V(1, 1, 1), p = this._p ||= V();
    for (const r of this.ringe) { if (!r.visible) continue; r.t += dt * 1.6; if (r.t >= 1) { r.visible = false; continue; } r.scale.setScalar(.12 + .55 * sqrt(r.t)); r.material.opacity = 1 - r.t; }
    const l = this.los; if (l) {
      l.t += dt; const k = min(1, l.t / l.dauer), [x, y, z, da] = this.ort(l.b, l.x0, k); if (l.art === 'stab') { if (da && this.feld > .05) l.ph += dt * 9; this.stab.position.set(x, y, z); this.richtung(this.stab, l.th, l.ph); const nah = klemm((XP - x) / 1.6, 0, 1); this.stab.scale.setScalar(.25 + .75 * nah); this.pfeil.visible = !!da && abs(l.u * this.feld) > .06 && nah > .2; this.pfeil.position.set(x, y, z); this.pfeil.scale.set(1, l.u * 1.35 * this.feld || .01, 1); } else { this.atom.visible = true; this.atom.position.set(x, y, z); }
      if (k >= 1) { this.los = null; this.pfeil.visible = this.atom.visible = false; this.platte.treffer(l.e.y, l.e.z, 16, 2.7); this.ring(l.e.y, l.e.z); l.fertig?.(l); }
    }
    const s = this.strom; if (s) {
      s.t += dt; const im = this.viele, pos = this.ag.attributes.position, stab = s.art === 'stab', N = s.art === 'stab' ? this.N : this.NA, reise = s.art === 'stab' ? 1.5 : 1.15, x0 = s.art === 'stab' ? XSTART - 1.5 : XOFEN, takt = reise / N;
      while (s.naechst < min(s.t, s.dauer)) { s.naechst += takt; if (s.teile.length >= N) continue; const st = P.start(), u = s.art === 'stab' ? P.klassisch() : P.quantum(), b = [], e = P.flug(st, u, s.feld, b, 10); s.teile.push({ b, e, u, t0: s.naechst, ph: random() * 6.3, y0: st.y, z0: st.z }); }
      const soll = Math.floor(s.n * klemm((s.t - reise) / s.dauer, 0, 1)); while (s.getan < soll) { s.getan++; const e = P.flug(P.start(), s.art === 'stab' ? P.klassisch() : P.quantum(), s.feld, null, 9); if (e) this.platte.treffer(e.y, e.z, .112, 1.6); }
      let c = 0; s.teile = s.teile.filter(t => { const k = (s.t - t.t0) / reise; if (k >= 1) return false; if (k < 0) return true; const [x, y, z, da] = this.ort(t.b, x0, k); let yy = y, zz = z; if (!da) { const f = s.art === 'stab' ? 1 : klemm((x - XLOCH) / (XSPALT - XLOCH), 0, 1.02); yy = hoch(t.z0) * f; zz = quer(t.y0) * f; } p.set(x, yy, zz); if (stab) { this.richtung(o, Math.acos(t.u), t.ph + (da ? s.t * 9 : 0)); q.copy(o.quaternion); im.setMatrixAt(c++, m.compose(p, q, eins)); } else pos.setXYZ(c++, x, yy, zz); return true; });
      if (stab) { im.count = c; im.instanceMatrix.needsUpdate = true; } else { this.ag.setDrawRange(0, c); pos.needsUpdate = true; } if (s.t > s.dauer + reise + .1) { this.halt(); s.fertig?.(); }
    } else { this.viele.count = 0; this.ag.setDrawRange(0, 0); }
    this.setze();
  }
  get rege() { return !!(this.los || this.strom || this.ringe.some(r => r.visible)); }
  // ---------- Kamera ----------
  /** Blick auf den Punkt ziel aus der Richtung a (Grad, 0 = genau gegen den Strahl), b (Höhe), so weit weg, dass die Breite br und die Höhe ho ins freie Feld passen. */
  blick(ziel, a, b, br, ho, sofort, tempo = 2.4) { this.soll = { z: ziel, a, b, br, ho }; this.tempo = tempo; if (sofort || !this.sicht) this.sicht = { ...this.soll, z: ziel.clone() }; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; this.r.setPixelRatio(min(2, devicePixelRatio || 1)); this.r.setSize(w, h, false); }
  kamera(dt) {
    const s = this.sicht, o = this.soll; if (!s || !this.frei) return; const k = 1 - exp(-dt * this.tempo); for (const n of ['a', 'b', 'br', 'ho']) s[n] += (o[n] - s[n]) * k; s.z.lerp(o.z, k);
    const f = this.frei, fov = 30, a = (s.a + this.dreh.a + this.wiegt * 1.6 * sin(this.uhr * .35)) * G, b = klemm(s.b + this.dreh.b, -20, 80) * G, t = Math.tan(fov * G / 2), d = max(s.ho / 2 / t, s.br / 2 / (t * f.w / f.h)) / this.dreh.z, c = this.k; c.fov = 2 * Math.atan(t * this.h / f.h) / G; c.aspect = this.w / this.h;
    const z = s.z.clone(); z.y += this.schub[1]; z.z += this.schub[0]; this.g.localToWorld(c.position.set(z.x + d * cos(b) * cos(a), z.y + d * sin(b), z.z + d * cos(b) * sin(a))); c.lookAt(this.g.localToWorld(z)); this.am.uniforms.h.value = this.h * this.r.getPixelRatio() / 2 / Math.tan(c.fov * G / 2); const mx = f.x + f.w / 2 - this.w / 2, my = f.y + f.h / 2 - this.h / 2; c.setViewOffset(this.w, this.h, -mx, -my, this.w, this.h); c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.ruhig = abs(s.a - o.a) + abs(s.b - o.b) + abs(s.br - o.br) + s.z.distanceTo(o.z) < .02;
  }
  punkt(v) { return aufsBild(this.g.localToWorld(v.clone()), this.k, this.w, this.h); }
  male() { this.r.render(this.s, this.k); }
}
export const ORT = { stab: V(XSTART, -1.55, 0), schneide: V(-.9, SCHNEIDE + 1.35, 1.5), rinne: V(0, RINNE - 1.2, 3.6), platte: V(XP, -1.95, -.5), ofen: V(XOFEN - 1.5, 2.1, 0), bad: V(XBAD, BODEN + .9, -2.2), oben: V(XP, hoch(P.ZSTRAHL + .15), -2.7), unten: V(XP, hoch(P.ZSTRAHL - .15), -2.7) };
export { V };
