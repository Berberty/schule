// Die Saturn V als 3D-Bild. Gebaut in Metern (y nach oben, 0 = Düsenkante der F-1), die ganze Rakete wird auf ein Zehntel verkleinert. Vier Baugruppen, die man nebeneinander stellen kann.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, leinwand, aufsBild } from './buehne.js';
import { Innenleben } from './innen.js';
const { sin, cos, tan, min, max, sqrt, PI, exp, hypot } = Math, M = .1, v = (x, y, z) => new T.Vector3(x, y, z);

export class Szene extends Innenleben {
  constructor(canvas, f1) {
    super(); this.r = zeichner(canvas); this.r.shadowMap.enabled = false; this.s = new T.Scene(); licht(this.r, this.s); this.k = new T.PerspectiveCamera(30, 1, .05, 200); this.dichte = 2; this.zerlegt = 0;
    const l = new T.DirectionalLight('#fff1dc', 1.5); l.position.set(7, 5, 9); this.s.add(l); const kante = new T.DirectionalLight('#8db4ff', 1.6); kante.position.set(-9, 3, -5); this.s.add(kante);
    const bild = new T.TextureLoader().load(new URL('saturn-v/saturn.jpg', document.baseURI).href); bild.colorSpace = T.SRGBColorSpace; bild.wrapS = T.RepeatWrapping; bild.anisotropy = 8;
    this.baue(bild, false, f1); this.welt.scale.setScalar(M); this.s.add(this.welt); this.boden(); this.lege(0);
  }
  boden() { const e = new T.Mesh(new T.CircleGeometry(9, 64), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: new T.CanvasTexture(leinwand(256, 256, g => { const f = g.createRadialGradient(128, 128, 0, 128, 128, 128); f.addColorStop(0, 'rgba(120,150,215,.42)'); f.addColorStop(.35, 'rgba(70,95,160,.2)'); f.addColorStop(1, 'rgba(20,30,60,0)'); g.fillStyle = f; g.fillRect(0, 0, 256, 256); })) })); e.rotation.x = -PI / 2; e.position.y = -.02; this.s.add(e); }
  // Zerlegt stehen die vier Baugruppen nebeneinander auf dem Boden. Erst hebt sich alles auseinander, dann rückt es zur Seite
  lege(k) { this.zerlegt = k; const w = q => { q = max(0, min(1, q)); return q * q * (3 - 2 * q); }, seit = w(k / .75), ab = w((k - .3) / .7), X = [-14.5, -1.2, 9.6, 17.8], Y = [0, 42.1, 66.9, 85.7]; this.gr.forEach((g, i) => { const auf = i * 3.5 * sin(PI * min(1, k / .8)) * (1 - ab); g.position.set(X[i] * seit, -Y[i] * ab + auf, 0); }); }
  // Kasten in Weltmaßen um die ganze Rakete oder ein Teil
  kasten(id) { if (id) { this.welt.updateMatrixWorld(true); return this.G.umriss(id); } const k = this.zerlegtZiel ? 1 : 0; return k ? new T.Box3(v(-2.15, 0, -.5), v(2.02, 4.21, .5)) : new T.Box3(v(-.62, 0, -.62), v(.62, 11.07, .62)); }
  // Kamera um einen Mittelpunkt: Kasten füllt die freie Fläche
  sicht(kasten, f, w, h, a, b, zoom, luft, fov = 30) { const m = kasten.getCenter(v(0, 0, 0)), g = kasten.getSize(v(0, 0, 0)), br = hypot(g.x * cos(a), g.z * sin(a)), ho = g.y * cos(b) + hypot(g.x * sin(a), g.z * cos(a)) * Math.abs(sin(b)), d = max(ho * luft * h / f.h, br * luft * h / f.w) / 2 / tan(fov * PI / 360) / zoom + max(g.x, g.z) * .3; return { m, d: max(d, .35), a, b, x: f.x + f.w / 2 - w / 2, y: f.y + f.h / 2 - h / 2, fov }; }
  setze(p, w, h) { const k = this.k; k.fov = p.fov; k.aspect = w / h; k.position.set(sin(p.a) * cos(p.b), sin(p.b), cos(p.a) * cos(p.b)).multiplyScalar(p.d).add(p.m); k.lookAt(p.m); k.near = max(.02, p.d * .05); k.setViewOffset(w, h, -p.x, -p.y, w, h); k.updateMatrixWorld(); }
  groesse(w, h) { const d = min(devicePixelRatio || 1, this.dichte); if (this.gw === w && this.gh === h && this.gd === d) return; this.gw = w; this.gh = h; this.gd = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); }
  ort(x, y, z, g) { return aufsBild(v(x, y, z).applyMatrix4(this.gr[g].matrixWorld), this.k, this.gw, this.gh); }
  male() { this.r.render(this.s, this.k); }
}
