// Bild: Kamera, Licht, Fähre im Meer, Kraftpfeile.
import * as T from '../saturn-v/lib/three.module.min.js';
import { Meer } from './meer.js';
import { Faehre, normale } from './faehre.js';
import { Einbau } from './einbau.js';
import { Wirkung } from './wirkung.js';
import { KONTAKT } from './rechnung.js';
const { sin, cos, tan, min, max, abs, exp, PI, hypot, sign } = Math, G = PI / 180;
export class Szene {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' }); canvas.addEventListener('touchmove', t => { if (t.cancelable) t.preventDefault(); }, { passive: false }); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .92; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; this.dichte = min(2, devicePixelRatio || 1);
    this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .5, 4000); this.meer = new Meer(this.s, r); this.f = new Faehre(); this.s.add(this.f.g); this.e = new Einbau(this.f); this.w = new Wirkung(this.s); this.meer.wasser.stencilWrite = true; this.meer.wasser.stencilRef = 1; this.meer.wasser.stencilFunc = T.NotEqualStencilFunc;
    this.a = .62; this.b = .2; this.zoom = 1; this.dx = this.dy = 0; this.ziel = new T.Vector3(0, 4, 0); this.weite = 1; this.soll = { a: .62, b: .2, x: 0, y: 1, z: 0, breit: 33, hoch: 15, tief: 5 }; this.ist = { ...this.soll };
  }
  groesse(w, h, F) { this.F = F; const d = this.dichte; if (this.w0 !== w || this.h0 !== h || this.d !== d) { this.w0 = w; this.h0 = h; this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); } }
  // Blick: seite = ganze Fähre schräg von vorn, bug = mehr von vorn, damit man die Neigung sieht, leck und tueren = nah heran. z = Seite des Betrachters, x und y = Mitte des Ausschnitts
  sicht(art, z = 0, x = 0, y = 2) { this.zoom = 1; this.dx = this.dy = 0; const hoch = this.F && this.F.w / this.F.h < 1.35, a = { seite: [hoch ? .92 : .6, hoch ? .24 : .2], bug: [1.16, .2], leck: [.5, .13], tueren: [.62, .16] }[art]; if (!a) return; const se = (z || (cos(this.soll.a) < 0 ? -1 : 1)); this.soll.b = a[1]; const ziel = se > 0 ? a[0] : PI - a[0], n = Math.round((this.soll.a - ziel) / 2 / PI); this.soll.a = ziel + n * 2 * PI; const nah = art === 'leck' || art === 'tueren'; this.nah = nah ? [x, y] : null; Object.assign(this.soll, nah ? { x, breit: art === 'leck' ? 9 : 19, hoch: 5.5, tief: 4 } : { x: 0, breit: 33, hoch: 15, tief: 5 }); }
  drehe(a, b) { this.soll.a += a; this.soll.b = max(-.12, min(1.35, this.soll.b + b)); this.ist.a += a * .8; }
  zoomen(f, x, y) { const z = max(.7, min(6, this.zoom * f)), k = z / this.zoom, X = x - this.F.x - this.F.w / 2, Y = y - this.F.y - this.F.h / 2; this.dx = X - (X - this.dx) * k; this.dy = Y - (Y - this.dy) * k; this.zoom = z; this.schiebe(0, 0); }
  schiebe(x, y) { const w = this.F.w * this.zoom * .6, h = this.F.h * this.zoom * .6; this.dx = max(-w, min(w, this.dx + x)); this.dy = max(-h, min(h, this.dy + y)); if (this.zoom < 1.02) { this.dx *= .8; this.dy *= .8; } }
  neu(schiff) { this.f.heile(); this.f.raeume(schiff); this.e.neu(schiff); }
  loch(x, y, z, r, schiff) { const l = { x, y, z, r, a: Math.random() * 3.1, e: 1 + .55 * Math.random(), s: Math.random() * 6.3 }; this.f.reisse(l); const M = this.f.g.matrixWorld, n = normale(x, y, sign(z) || 1); this.w.schlag(new T.Vector3(x, y, z).applyMatrix4(M), n.applyMatrix3(new T.Matrix3().setFromMatrix4(M)), r); this.ruettel = .5; return l; }
  treffer(px, py) {                                                             // Tipp auf die Hülle, in Schiffskoordinaten
    const c = new T.Raycaster(); c.setFromCamera(new T.Vector2(px / this.w0 * 2 - 1, 1 - py / this.h0 * 2), this.k); const t = c.intersectObject(this.f.vorn, false)[0]; if (!t) return null; const p = this.f.g.worldToLocal(t.point.clone()); return [p.x, p.y, p.z]; }
  ort(x, y, z) { const v = new T.Vector3(x, y, z).applyMatrix4(this.f.g.matrixWorld).project(this.k); return { x: (v.x + 1) / 2 * this.w0, y: (1 - v.y) / 2 * this.h0 }; }
  welt(p) { const v = p.clone().project(this.k); return { x: (v.x + 1) / 2 * this.w0, y: (1 - v.y) / 2 * this.h0 }; }
  lauf(dt, schiff, { tueren = false, glas = 0, kraft = false } = {}) { const k = 1 - exp(-dt * 2.4); for (const i in this.soll) this.ist[i] += (this.soll[i] - this.ist[i]) * k; this.f.lauf(dt, schiff, tueren, glas); this.e.lauf(); this.w.lauf(dt, schiff, this.f.g); this.w.kraefte(schiff, this.f.g, kraft, dt); this.ruettel = max(0, (this.ruettel || 0) - dt); this.dt = dt; }
  male() {
    const { ist: i, k, F, w0: w, h0: h } = this, tv = tan(15 * G), r = new T.Vector3(sin(i.a) * cos(i.b), sin(i.b), cos(i.a) * cos(i.b)), re = new T.Vector3(cos(i.a), 0, -sin(i.a)), ho = r.clone().cross(re), M = this.f.g.matrixWorld, v = new T.Vector3();
    // Abstand so, dass alles Wichtige in die freie Fläche passt
    const tx = tv * F.w / h, ty = tv * F.h / h, P = this.punkte(i); let D = 0, mx = 0, my = 0; for (let n = 0; n < 3; n++) { let l = 1e9, q = -1e9, u = 1e9, o = -1e9, W = 0; for (const p of P) { v.copy(p).sub(this.ziel); const a = v.dot(re), b = v.dot(ho), c = v.dot(r), e = max(1, (n ? D : 150) - c); l = min(l, a / e); q = max(q, a / e); u = min(u, b / e); o = max(o, b / e); } const d = n ? D : 150, f = max((q - l) / 2 / tx, (o - u) / 2 / ty); D = d * f; mx = (q + l) / 2 * D; my = (o + u) / 2 * D; }
    D *= 1.03; const z = this.ziel.clone().addScaledVector(re, mx).addScaledVector(ho, my); k.zoom = this.zoom; this.w.u.uH.value = h * this.d / 2 / tv * this.zoom; k.aspect = w / h; k.position.copy(z).addScaledVector(r, D); if (this.ruettel && !this.ruhig) k.position.add(v.set(Math.random() - .5, Math.random() - .5, 0).multiplyScalar(this.ruettel * .8)); k.up.set(0, 1, 0); k.lookAt(z); const x = F.x + F.w / 2 - w / 2 + this.dx, y = F.y + F.h / 2 - h / 2 + this.dy; k.setViewOffset(w, h, -x, -y, w, h); k.updateMatrixWorld();
    // Schnittflächen knapp neben dem Schiff. Quer und längs zum Schiff rückt die jeweils andere Fläche weit weg, dort wechselt sie unbemerkt die Seite
    const sa = sin(i.a), ca = cos(i.a), sx = sa < 0 ? -1 : 1, sz = ca < 0 ? -1 : 1; let X = 0, Z = 0; for (const [x, y, q] of KONTAKT) { v.set(x, y, q).applyMatrix4(M); X = max(X, v.x * sx); Z = max(Z, v.z * sz); } const weg = t => { t = max(0, 1 - abs(t) / .3); return 500 * t * t * t; }; this.meer.lauf(this.dt || 0, sx * (X + 1.6 + weg(sa)), sz * (Z + 1.8 + weg(ca))); this.r.render(this.s, k);
  }
  punkte(i) { const e = [], { x, z, breit: b } = i; for (const s of [-1, 1]) for (const t of this.nah ? [cos(i.a) < 0 ? -1 : 1] : [-1, 1]) e.push(new T.Vector3(x + s * b, i.y, z + t * 7.4), new T.Vector3(x + s * b * .9, i.y - i.tief, z + t * 6), new T.Vector3(x + s * b * .3, i.y + i.hoch, z + t * 2)); return e; }
}
