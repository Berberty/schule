// Gemeinsames 3D für die Stationen „Stoffe und Wärme“: helles Labor bei Nacht, Glas, weiche Kamera, Luftteilchen, Pfeile
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, einpassen, aufsBild, punkt, leinwand } from './buehne.js';
const { sin, cos, PI, min, max, exp, hypot, random, sqrt } = Math, G = PI / 180;
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), std = o => new T.MeshStandardMaterial(o), phys = o => new T.MeshPhysicalMaterial(o), bildstoff = (w, h, f) => { const t = new T.CanvasTexture(leinwand(w, h, f)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
// Glas: von vorn fast unsichtbar, an den Kanten hell
export function glas(kern = .05, kante = .8, farbe = '#dcebf2') {
  const m = phys({ color: farbe, roughness: .03, transparent: true, opacity: 1, envMapIntensity: 1.8, side: T.DoubleSide, depthWrite: false });
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rn=1.-abs(dot(normalize(vViewPosition),normal));float gl=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));diffuseColor.a=clamp(${kern.toFixed(2)}+${kante.toFixed(2)}*rn*rn*rn+.35*smoothstep(.5,2.5,gl),0.,1.);\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'glas' + kern + '/' + kante; return m;
}
export const metalle = () => ({ stahl: std({ color: '#cfd5de', metalness: 1, roughness: .24 }), matt: std({ color: '#9aa4b2', metalness: .85, roughness: .42 }), dunkel: std({ color: '#1b212b', roughness: .45, metalness: .3 }), weiss: phys({ color: '#e8ecf1', roughness: .35, clearcoat: .6 }), gummi: std({ color: '#15181d', roughness: .8 }), rot: std({ color: '#d23b30', roughness: .45 }), gelb: std({ color: '#f5b921', roughness: .45 }), messing: std({ color: '#d8b36a', metalness: 1, roughness: .28 }), queck: std({ color: '#dfe4ea', metalness: 1, roughness: .07 }) });
function spiegelung(r, s0) {
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#56616f', .5, 0, 0, 0, 44, 26, 44); k('#10151d', .8, 0, -9, 0, 44, .4, 44); for (const z of [-9, 0, 9]) k('#fff8ee', 7, 0, 12, z, 26, .4, 1.8); k('#ffffff', 4, -19, 4, 4, .5, 12, 5); k('#cfe2ff', 2.6, 19, 3, 2, .5, 11, 4); k('#fff1dc', 3, 7, 4, 20, 6, 9, .5); k('#a9c4ec', 1.6, 0, 3, -20, 30, 3, .5);
  for (const [x, z, a, c] of [[0, 20, 34, .5], [20, 0, .5, 34], [-20, 0, .5, 34]]) k('#dfe9f7', 1.3, x, -3.2, z, a, 2.6, c);      // niedrige Bänder: Metall, das nach unten schaut, bleibt hell
  const p = new T.PMREMGenerator(r); s0.environment = p.fromScene(s, .015, .1, 70).texture; p.dispose();
}
export class Raum {
  constructor(canvas, { grund = ['#31435c', '#16202f', '#080c14'], tisch = true } = {}) {
    const r = this.r = zeichner(canvas), s = this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 400); this.dreh = { a: 0, b: 0 }; this.dichte = min(2, devicePixelRatio || 1); this.zeit = 0; this.g = {}; this.B = {}; this.st = metalle(); this.nun = null; this.F = { x: 0, y: 0, w: 1, h: 1 };
    spiegelung(r, s); s.environmentIntensity = .8; canvas.addEventListener('webglcontextrestored', () => { spiegelung(r, s); setTimeout(() => dispatchEvent(new Event('resize'))); });
    this.grund = s.background = bildstoff(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .4, 0, w * .5, w * .4, w * .78); v.addColorStop(0, grund[0]); v.addColorStop(.5, grund[1]); v.addColorStop(1, grund[2]); g.fillStyle = v; g.fillRect(0, 0, w, w); });
    const l = this.sonne = new T.DirectionalLight('#fff1de', 2.6); l.position.set(7, 15, 10); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); Object.assign(l.shadow.camera, { left: -9, right: 9, top: 12, bottom: -9, near: 1, far: 45 }); l.shadow.bias = -.0006; l.shadow.normalBias = .03; const b = new T.DirectionalLight('#8db4ff', .8); b.position.set(-8, 7, -9); s.add(l, l.target, b);
    if (tisch) { const t = this.tisch = new T.Mesh(new T.CircleGeometry(40, 64).rotateX(-PI / 2), phys({ color: '#2b3645', roughness: .4, metalness: .15, clearcoat: .35, clearcoatRoughness: .35, transparent: true, alphaMap: new T.CanvasTexture(leinwand(256, 256, g => { const v = g.createRadialGradient(128, 128, 10, 128, 128, 127); v.addColorStop(0, '#fff'); v.addColorStop(.3, '#bbb'); v.addColorStop(.75, '#000'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); })) })); t.receiveShadow = true; t.renderOrder = -2; s.add(t); }
  }
  gruppe(n) { const g = this.g[n] = new T.Group(); g.visible = false; this.s.add(g); return g; }
  zeig(n) { if (this.jetzt === n) return; this.jetzt = n; for (const i in this.g) this.g[i].visible = i === n; }
  fahr(n, sofort) { const z = this.B[n]; if (!z) return; this.ziel = z; if (sofort || !this.nun) this.nun = { ...z, m: z.m.clone() }; }      // Ansichten B: {m: Mitte, w: Breite, h: Höhe, a: von der Seite, b: von oben (Grad)}
  kamera(dt) { const k = 1 - exp(-dt * 2.6), n = this.nun, z = this.ziel; n.m.lerp(z.m, k); for (const i of ['w', 'h', 'a', 'b']) n[i] += (z[i] - n[i]) * k; }
  stell(Z, dt, st, q) { this.zeit += dt; this.kamera(dt); this.stelle?.(Z, dt, st, q); }
  groesse(w, h) { if (this.w === w && this.h === h && this.alt === this.dichte) return; this.w = w; this.h = h; this.alt = this.dichte; this.r.setPixelRatio(this.dichte); this.r.setSize(w, h, false); this.k.aspect = w / h; }
  setze(F) { this.F = F; const n = this.nun, e = einpassen({ w: this.w, h: this.h, frei: n.teil ? n.teil(F) : F, mitte: n.m, breite: n.w, hoehe: n.h, a: n.a * G + this.dreh.a + sin(this.zeit * .35) * .012, b: min(1.5, n.b * G + this.dreh.b) }); this.k.position.copy(e.ort); this.k.lookAt(n.m); this.k.setViewOffset(this.w, this.h, -e.x, -e.y, this.w, this.h); this.k.updateProjectionMatrix(); this.k.updateMatrixWorld(); }
  male() { this.r.render(this.s, this.k); }
  auf3D(p) { return aufsBild(p, this.k, this.w, this.h); }
}
// Leuchtende Teilchen
export class Punkte {
  constructor(o, n, groesse, farbe = '#a9d8ff', hell = 1) { this.n = n; this.p = new Float32Array(n * 3).fill(999); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); this.m = new T.Points(g, new T.PointsMaterial({ map: punkt(), size: groesse, color: farbe, transparent: true, opacity: hell, depthWrite: false, blending: T.AdditiveBlending })); this.m.frustumCulled = false; this.m.renderOrder = 4; o.add(this.m); }
  setz(i, x, y, z) { this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; } weg(i) { this.p[i * 3 + 1] = 999; } fertig() { this.g.attributes.position.needsUpdate = true; }
}
export const zufallsrichtung = () => { const z = random() * 2 - 1, a = random() * 2 * PI, r = sqrt(1 - z * z); return [r * cos(a), z, r * sin(a)]; };
// Pfeil aus Stiel und Spitze, Länge 1 in Richtung +y, beginnt im Ursprung. setze(von, richtung, länge)
export class Pfeil {
  constructor(o, farbe, dick = .06) { const m = new T.MeshBasicMaterial({ color: farbe, toneMapped: false, transparent: true, opacity: .95, depthTest: false }); this.g = new T.Group(); this.s = new T.Mesh(new T.CylinderGeometry(dick, dick, 1, 12).translate(0, .5, 0), m); this.k = new T.Mesh(new T.ConeGeometry(dick * 2.6, dick * 5.4, 18).translate(0, dick * -2.7, 0), m); this.s.renderOrder = this.k.renderOrder = 8; this.d = dick * 5.4; this.g.add(this.s, this.k); o.add(this.g); this.m = m; }
  setze(von, ri, l) { const k = min(1, l / (this.d * 1.5)); this.g.visible = l > .002; this.g.position.copy(von); this.g.quaternion.setFromUnitVectors(V(0, 1, 0), ri); this.k.scale.setScalar(k); this.k.position.y = l; this.s.scale.set(k, max(.001, l - this.d * k * .9), k); }
}
