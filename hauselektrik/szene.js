// Bühne: Haus, Kasten und die zwei geöffneten Schalter, dazu Licht und Kamera
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, leinwand, einpassen, aufsBild } from './buehne.js';
import { V, glatt, klemm, schein } from './formen.js';
import { Haus, KASTEN, WAND, STECK } from './haus.js';
import { Kasten, Sicherung, Fi, Kabel, REIHE, PLATZ } from './schalter.js';
const { min, max, PI } = Math, G = PI / 180;
export const VORNE = V(KASTEN.x, KASTEN.y, -.35);                               // Hier schweben die geöffneten Schalter
export const ORTE = { Hausanschluss: V(-4.3, .5, WAND + .3), Zähler: V(-4.45, 2.0, WAND), Sicherungskasten: V(KASTEN.x, KASTEN.y + .5, WAND + .2), Küche: V(1.4, 1.0, WAND + .8), Erde: V(-2.5, -.75, 2.2), Waschmaschine: V(-1.95, 4.4, WAND + .9), Schutzleiter: V(-3.525, 3.45, WAND), Kabelschaden: V(STECK[1] + .43, 1.55, WAND + .17) };
const imKasten = (x, y) => V(KASTEN.x + x * .1, KASTEN.y + y * .1, WAND + .17), inS = (x, y, k = .1) => V(VORNE.x + x * k, VORNE.y + y * k, VORNE.z);
Object.assign(ORTE, { 'FI-Schutzschalter': imKasten(-3.14, REIHE[0] - .6), 'Sicherung der Küche': imKasten(PLATZ(0), REIHE[0] - .9), Metallstreifen: inS(-.32, -1.1), Auslöser: inS(-.9, -.75), Kontakt: inS(.5, .06), Spule: inS(-.12, 1), Löschbleche: inS(1, -.6), hin: inS(-.4, -2.25), zurück: inS(.4, -2.25), Ring: inS(-1.05, -.7), 'Schalter aus': inS(-1.55, .1) });
Object.assign(ORTE, { 'Strom hin': V(-2.3, 2.62, WAND), 'Strom zurück': V(-2.62, 2.545, WAND), 'Strom hin ': V(-5.05, -.95, -.24), 'Strom zurück ': V(-4.8, -.852, -.9), Kocher: V(STECK[0], 1.35, WAND + .7) });
Object.assign(ORTE, { Außenleiter: inS(-1.15, -.45), Neutralleiter: inS(.02, -.75, .1), 'Schutzleiter ': inS(1.2, .5) });
const SICHT = {
  kabel: { mitte: VORNE.clone(), breite: .37, hoehe: .46, a: -12, b: 8 },
  kreis: { mitte: V(-1.95, 1.72, -1.4), breite: 4.3, hoehe: 2.75, a: 0, b: 5 },
  haus: { mitte: V(0, 2.2, -.4), breite: 11.6, hoehe: 7.4, a: 13, b: 9 }, kasten: { mitte: V(KASTEN.x, KASTEN.y, WAND + .1), breite: 1.2, hoehe: 1.68, a: 10, b: 5 }, kueche: { mitte: V(1.45, 1.5, -1.4), breite: 4.4, hoehe: 2.5, a: 6, b: 9 }, schaden: { mitte: V(1.0, 1.5, -1.5), breite: 1.8, hoehe: 1.25, a: 8, b: 10 },
  ls: { mitte: VORNE.clone().add(V(-.02, 0, 0)), breite: .47, hoehe: .6, a: 9, b: 6 }, fi: { mitte: VORNE.clone().add(V(0, 0, 0)), breite: .39, hoehe: .56, a: -10, b: 20 }, bad: { mitte: V(-2.2, 2.0, -1), breite: 6.4, hoehe: 7.6, a: 8, b: 6 } };

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv), s = this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 120); this.dreh = { a: 0, b: 0 }; this.dichte = 2; this.ruck = true; r.shadowMap.autoUpdate = false; this.spiegelung();
    const bg = s.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .72); v.addColorStop(0, '#223a63'); v.addColorStop(.5, '#101c35'); v.addColorStop(1, '#060a15'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); bg.colorSpace = T.SRGBColorSpace;
    const l = this.spot = new T.SpotLight('#dfe9ff', 1500, 70, 24 * G, .7, 2); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0005; l.shadow.normalBias = .03; l.position.set(6, 13, 15); l.target.position.set(0, 2, 0); const b = new T.DirectionalLight('#7fb0ff', 1); b.position.set(8, 6, -9); this.hemi = new T.HemisphereLight('#b9d0f5', '#1c2636', .5); s.add(l, l.target, b, this.hemi);
    cv.addEventListener('webglcontextrestored', () => { this.spiegelung(); this.ruck = true; setTimeout(() => dispatchEvent(new Event('resize'))); });
    const m = bauer(s); this.haus = new Haus(s, m); this.kasten = new Kasten(s, m, KASTEN); this.ls = new Sicherung(s, m); this.fi = new Fi(s, m); this.kabel = new Kabel(s, m); this.kabel.g.position.copy(VORNE);
    // Hinter den geöffneten Schaltern wird es dunkel, damit nur sie zählen
    this.vorhang = new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ color: '#0a1428', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); this.vorhang.position.copy(VORNE).add(V(0, 0, -.42)); this.vorhang.renderOrder = 5; s.add(this.vorhang); this.schein = new T.Mesh(new T.PlaneGeometry(1.7, 1.7), new T.MeshBasicMaterial({ map: schein('rgba(70,120,220,.55)'), transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); this.schein.position.copy(this.vorhang.position).add(V(0, 0, .01)); this.schein.renderOrder = 6; s.add(this.schein);
    this.nah = new T.PointLight('#fff1dc', 0, 3, 1.5); this.nah.position.copy(VORNE).add(V(.45, .5, .8)); s.add(this.nah);
    for (const o of [this.ls, this.fi, this.kabel]) o.g.traverse(e => { e.renderOrder += 10; e.castShadow = false; });
  }
  spiegelung() {
    const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
    k('#46536a', .5, 0, 0, 0, 40, 26, 40); k('#1c2430', .6, 0, -9, 0, 40, .4, 40); for (const x of [-12, -4, 4, 12]) k('#eef5ff', 6, x, 12, 0, 2, .4, 26); k('#ffffff', 5, -15, 3, 12, 1.4, 12, .5); k('#ffffff', 2.6, 14, 2, 15, 2, 11, .5); k('#a9ccff', 3, 19, 3, -4, .5, 11, 3); k('#a9ccff', 3, -19, 3, -6, .5, 11, 3);
    const p = new T.PMREMGenerator(this.r); this.s.environment = p.fromScene(s, .015, .1, 60).texture; p.dispose();
  }
  // z.offenLs, z.offenFi: 0 im Kasten, 1 geöffnet vor dem Betrachter
  stell(z, dt) {
    this.haus.stell(z, dt); this.haus.zeigeZaehler(z.spannung > .4 ? (z.kreis.ls && z.kreis.fi ? z.ampere * 230 : 0) + 180 : 0); this.kasten.stell(z, dt); const von = [[z.offenLs, this.ls, PLATZ(0), 1], [z.offenFi, this.fi, -3.14, 0]];
    for (const [q, o, x, dreh] of von) { const k = glatt(q); o.g.visible = q > .004; if (!o.g.visible) continue; const a = V(KASTEN.x + x * .1, KASTEN.y + REIHE[0] * .1, WAND + .02); o.g.position.lerpVectors(a, VORNE, glatt(q * 1.15)); o.g.position.z = a.z + (VORNE.z - a.z) * glatt(klemm(q * 1.5)); o.g.rotation.y = dreh ? PI / 2 * (1 - glatt(klemm((q - .3) / .7))) : 0; o.g.scale.setScalar(.1 * (dreh ? .55 + .45 * k : .5 + .5 * k)); }
    if (this.ls.g.visible) this.ls.stell(z.ls, dt); if (this.fi.g.visible) this.fi.stell(z.fi, dt); const ka = glatt(z.offenKabel); this.kabel.g.visible = ka > .004; if (this.kabel.g.visible) { this.kabel.g.scale.setScalar(.1 * (.35 + .65 * ka)); this.kabel.stell(z.kabel, dt); } const v = max(glatt(z.offenLs), glatt(z.offenFi), ka); this.vorhang.material.opacity = .93 * v; this.schein.material.opacity = v; this.vorhang.visible = this.schein.visible = v > .01; this.nah.intensity = 1.5 * v; this.s.environmentIntensity = .5 + .4 * v; if (v > .01 && v < .99 || z.bewegt) this.ruck = true;
  }
  sicht(n, w, h, f) { const B = SICHT[n], e = einpassen({ w, h, frei: f, ...B, a: B.a * G + this.dreh.a, b: max(-12 * G, min(70 * G, B.b * G + this.dreh.b)) }); return { ort: e.ort, ziel: B.mitte.clone(), x: e.x, y: e.y }; }
  setze(b, w, h) { const k = this.k, d = b.ort.distanceTo(b.ziel); k.near = max(.02, d * .12); k.far = d * 6 + 30; k.aspect = w / h; k.position.copy(b.ort); k.lookAt(b.ziel); k.setViewOffset(w, h, -b.x, -b.y, w, h); k.updateMatrixWorld(); }
  groesse(w, h) { const d = min(devicePixelRatio || 1, this.dichte); if (this.gw === w && this.gh === h && this.gd === d) return; this.gw = w; this.gh = h; this.gd = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); }
  male() { if (this.ruck) { this.r.shadowMap.needsUpdate = true; this.ruck = false; } this.r.render(this.s, this.k); }
  ort(n) { return aufsBild(ORTE[n], this.k, this.gw, this.gh); }
}
