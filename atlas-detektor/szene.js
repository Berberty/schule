// Bühne, Kamera und Licht. Der Detektor steht im Maßstab 0,3, damit das gemeinsame Studio passt.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, einpassen, aufsBild } from './buehne.js';
import { Detektor } from './detektor.js';
import { Scheibe } from './scheibe.js';
import { U, V, G, dehne } from './teile.js';
const { min, max, sin, cos } = Math; export const M = .3;
// mitte, Breite und Höhe in Metern, a: Blick von der Seite (90 Grad = am Strahl entlang), b: von oben
const SICHT = {
  aussen: { mitte: [0, -.8, 0], breite: 50, hoehe: 30, a: 36, b: 12 }, auf: { mitte: [0, .2, 0], breite: 27, hoehe: 24, a: 20, b: 17 },
  nahe: { mitte: [0, .02, .02], breite: 1.45, hoehe: 1.1, a: 14, b: 16 }, stoss: { mitte: [0, .6, 0], breite: 8.6, hoehe: 9, a: 16, b: 17 },
  ganz: { mitte: [0, 0, 0], breite: 24.4, hoehe: 24.4, a: 90, b: 0 }, keil: { mitte: [0, 5.4, 0], breite: 11.6, hoehe: 13, a: 90, b: 0 }, oben: { mitte: [0, 4.4, 0], breite: 14, hoehe: 15.4, a: 90, b: 0 } };
export class Szene {
  constructor(canvas) {
    const r = this.r = zeichner(canvas), s = this.s = new T.Scene(); licht(r, s); s.traverse(l => { if (l.isSpotLight) { l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0012; l.shadow.normalBias = .06; } }); s.backgroundIntensity = .13; r.toneMappingExposure = 1.08; this.k = new T.PerspectiveCamera(30, 1, .02, 200); this.dichte = min(2, devicePixelRatio || 1); this.dreh = { a: 0, b: 0 };
    const w = this.welt = new T.Group(); w.scale.setScalar(M); s.add(w); this.det = new Detektor(w); this.scheibe = new Scheibe(w); this.spuren = [];
    const b = new T.Mesh(new T.CylinderGeometry(60, 60, .1, 64), new T.MeshStandardMaterial({ color: '#15171d', roughness: .78, metalness: 0, transparent: true, envMapIntensity: .12 })); b.position.y = this.det.boden * M - .06; b.receiveShadow = true; s.add(b); this.grund = b;
    const l = new T.PointLight('#dfe9ff', 30, 14, 2); l.position.set(0, 1.6, 3.6); s.add(l); this.innen = l; const v = new T.DirectionalLight('#fff1dd', 0); v.position.set(12, 5, 4); s.add(v); this.vorn = v;
  }
  groesse(w, h) { if (this.w === w && this.h === h && this.d === this.dichte) return; this.w = w; this.h = h; this.d = this.dichte; this.r.setPixelRatio(this.dichte); this.r.setSize(w, h, false); this.k.aspect = w / h; }
  sicht(name, w, h, frei) { const c = SICHT[name], eng = name === 'ganz' || name === 'keil' || name === 'oben', a = c.a * G + this.dreh.a * (eng ? .5 : 1), b = max(-.1, min(1.4, c.b * G + this.dreh.b)), mitte = V(...c.mitte).multiplyScalar(M), e = einpassen({ w, h, frei, mitte, breite: c.breite * M, hoehe: c.hoehe * M, a, b, winkel: 30 }); const d = e.ort.clone().sub(mitte); return { weit: d.length(), a, b, ziel: mitte, x: e.x, y: e.y }; }
  setze(q, w, h) { const { k } = this; k.position.set(sin(q.a) * cos(q.b), sin(q.b), cos(q.a) * cos(q.b)).multiplyScalar(q.weit).add(q.ziel); k.lookAt(q.ziel); k.near = max(.005, q.weit * .02); k.far = q.weit + 90; k.setViewOffset(w, h, -q.x, -q.y, w, h); k.updateMatrixWorld(); }
  // auf: 0 geschlossen bis 1 offen; ab: 0 ganz bis 1 von vorn bis zur Mitte abgetragen; k: Dehnung
  stell({ auf, ab, k, dunkel = 1.08 }, dt = 1) {
    this.r.toneMappingExposure += (dunkel - this.r.toneMappingExposure) * (1 - Math.exp(-dt * 3));
    U.auf.value = auf * 112 * G; U.ux.value = ab > .001 ? 24 - 48 * ab : 99; U.k.value = k; this.det.stell(); this.scheibe.o.visible = U.ux.value < .1; this.det.o.visible = ab < .999; this.grund.material.opacity = 1 - min(1, ab * 2); this.grund.visible = ab < .5; this.vorn.intensity = ab * 2.6; this.innen.intensity = 30 * auf * (1 - ab);
  }
  zeig(o) { this.spuren.push(o); this.welt.add(o); return o; }
  weg(o) { this.welt.remove(o); o.geometry?.dispose(); o.material?.dispose(); this.spuren = this.spuren.filter(q => q !== o); }
  ort(x, r, w, gedehnt = true) { if (gedehnt) r = r * (1 - U.k.value) + dehne(r) * U.k.value; return aufsBild(V(x, r * sin(w * G), r * cos(w * G)).multiplyScalar(M), this.k, this.w, this.h); }
  punkt(p) { return aufsBild(V(...p).multiplyScalar(M), this.k, this.w, this.h); }
  male() { this.r.render(this.s, this.k); }
}
