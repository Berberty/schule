// Kamera, Zeichner und alle Pflanzensätze. Die Kamera passt ein Feld (Mitte x, y, z, Breite, Höhe) in die freie Fläche des Bildes ein.
import * as T from '../saturn-v/lib/three.module.min.js';
import { Beet } from './beet.js?v=a9b1be3a';
import * as P from './pflanzen.js?v=a9b1be3a';
const { sin, cos, tan, min, max, exp, PI } = Math, G = PI / 180, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export class Szene {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); canvas.addEventListener('touchmove', t => { if (t.cancelable) t.preventDefault(); }, { passive: false }); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .95; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; this.dichte = min(2, devicePixelRatio || 1);
    this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .3, 900); this.b = new Beet(this.s); this.spiegel(); canvas.addEventListener('webglcontextrestored', () => { this.spiegel(); setTimeout(() => dispatchEvent(new Event('resize'))); });
    this.saetze = {}; this.zoom = 1; this.dx = this.dy = 0; this.da = this.db = 0; this.soll = { x: 0, y: 6, z: -2, breit: 14, hoch: 20, a: 0, b: 12 }; this.ist = { ...this.soll };
  }
  spiegel() { const s = new T.Scene(), m = (f, y) => { const e = new T.Mesh(new T.SphereGeometry(20, 24, 12, 0, 7, y ? PI / 2 : 0, PI / 2), new T.MeshBasicMaterial({ color: f, side: T.BackSide })); s.add(e); }; m('#a9c6e6'); m('#3c3322', 1); const l = new T.Mesh(new T.SphereGeometry(3.2, 16, 12), new T.MeshBasicMaterial({ color: new T.Color('#fff3da').multiplyScalar(14) })); l.position.set(-9, 13, 9); s.add(l); const p = new T.PMREMGenerator(this.r); this.s.environment = p.fromScene(s, .03).texture; this.s.environmentIntensity = .42; p.dispose(); }
  satz(art, n, fern) { const k = art + n + (fern ? 'fern' : ''); return this.saetze[k] ||= (P[art] || P.radies)(this.s, n, fern); }
  nur(...an) { for (const k in this.saetze) this.saetze[k].g.visible = an.includes(this.saetze[k]); }
  groesse(w, h, F) { this.F = F; const d = this.dichte; if (this.w0 !== w || this.h0 !== h || this.d !== d) { this.w0 = w; this.h0 = h; this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); } }
  sicht(o, sofort) { Object.assign(this.soll, { a: 0, b: 12 }, o); this.zoom = 1; this.dx = this.dy = this.da = this.db = 0; if (sofort) Object.assign(this.ist, this.soll); this.b.schattenfeld(this.soll.x, this.soll.hoch, max(3, this.soll.breit * .62, this.soll.hoch * .72)); }
  drehe(a, b) { this.da = max(-50, min(50, this.da + a)); this.db = max(-14, min(38, this.db + b)); }
  zoomen(f, x, y) { const z = max(.75, min(5, this.zoom * f)), k = z / this.zoom, X = x - this.F.x - this.F.w / 2, Y = y - this.F.y - this.F.h / 2; this.dx = X - (X - this.dx) * k; this.dy = Y - (Y - this.dy) * k; this.zoom = z; this.schiebe(0, 0); }
  schiebe(x, y) { const w = this.F.w * max(0, this.zoom - .8) * .6, h = this.F.h * max(0, this.zoom - .8) * .6; this.dx = max(-w, min(w, this.dx + x)); this.dy = max(-h, min(h, this.dy + y)); }
  ort(x, y, z) { const v = V(x, y, z).project(this.k); return { x: (v.x + 1) / 2 * this.w0, y: (1 - v.y) / 2 * this.h0 }; }
  lauf(dt, ruhig) { const k = ruhig ? 1 - exp(-dt * 5) : 1 - exp(-dt * 2.6); for (const i in this.soll) this.ist[i] += (this.soll[i] - this.ist[i]) * k; this.t = (this.t || 0) + dt; P.wind(ruhig ? 0 : this.t); }
  male() {
    const { ist: i, k, F, w0: w, h0: h } = this, a = (i.a + this.da) * G, b = max(1.5, i.b + this.db) * G, tv = tan(15 * G), m = V(i.x, i.y, i.z), D = max(i.hoch * h / F.h, i.breit * h / F.w) / 2 / tv; k.zoom = this.zoom; k.aspect = w / h; k.position.set(sin(a) * cos(b), sin(b), cos(a) * cos(b)).multiplyScalar(D).add(m); k.lookAt(m); k.near = max(.05, D * .05); this.s.fog.near = D + 22; this.s.fog.far = D + 190; k.setViewOffset(w, h, -(F.x + F.w / 2 - w / 2 + this.dx), -(F.y + F.h / 2 - h / 2 + this.dy), w, h); k.updateProjectionMatrix(); this.r.render(this.s, k);
  }
}
