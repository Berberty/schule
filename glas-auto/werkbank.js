// Werkbank: eine Baugruppe groß auf dem Tisch. Drehen, zerlegen, in Bewegung setzen, Teile antippen. Laie: wenige Hauptteile; Experte: jedes Einzelteil
import * as T from '../saturn-v/lib/three.module.min.js';
import { einpassen } from './buehne.js';
import { versatz } from './w-bau.js';
const { min, max, abs, exp, hypot, sign } = Math, STUFEN = [0, .2, .4, .6, .8, 1], V = (x, y, z) => new T.Vector3(x, y, z);
export class Werkbank {
  constructor(r, k, s0) { this.r = r; this.k = k; this.s = new T.Scene(); this.s.background = s0.background; this.s0 = s0; const l = new T.DirectionalLight('#fff4e6', 2.2); l.position.set(3, 8, 5); const b = new T.DirectionalLight('#8db8ff', 1.2); b.position.set(-5, 4, -6); this.s.add(l, b); this.fach = new Map(); this.B = null; this.strahl = new T.Raycaster(); this.glanz = new Map(); this.durch = new Map(); this.b = V(0, 0, 0); this.ton = '#2f8cff'; }
  // modell: eine Baugruppe aus bremse.js und so weiter, experte: 0 oder 1
  lade(name, modell, experte) {
    if (this.B) this.s.remove(this.B.g); let B = this.fach.get(name); if (!B) { B = modell(); this.fach.set(name, B); for (const p of B.teile) { p.o.updateMatrix(); p.kasten = new T.Box3(); for (const e of p.netze) { e.geometry.computeBoundingBox(); p.kasten.union(e.geometry.boundingBox.clone().applyMatrix4(p.o.matrix)); } p.haupt = p.an || p; }
      B.raum = [0, 1].map(x => STUFEN.map(u => { const k = new T.Box3(), o = [0, 0, 0]; for (const p of B.teile) { versatz(x ? p.weg : p.haupt.laie, u, o); k.union(p.kasten.clone().translate(V(...o))); } return k; })); }
    this.B = B; this.s.environment = this.s0.environment; this.s.add(B.g); Object.assign(this, { u: 0, soll: 0, e: experte, eS: experte, g: 0, gS: 0, wahl: null, allein: false, fa: 0, neu: 4, fahrt: false }); this.schalte(0); this.faerbe(); return B;
  }
  // Vorführen: der Knopf geht reihum durch B.knopf, Stand 0 heißt aus
  schalte(x) { const B = this.B; this.stand = B.stand = x ?? ((this.stand || 0) + 1) % B.knopf.length; this.gS = this.stand ? 1 : 0; }
  get anzahl() { return this.B.teile.length; }
  get haupt() { return this.B.teile.filter(p => !p.an).length; }
  gehoert(p) { return this.wahl && (this.eS ? p === this.wahl : p.haupt === this.wahl); }
  ebene(x) { this.eS = x; if (this.wahl) this.wahl = x ? this.wahl : this.wahl.haupt; this.faerbe(); }
  waehle(p) { this.wahl = p ? (this.eS ? p : p.haupt) : null; if (!p) this.allein = false; this.faerbe(); }
  // Stoff je nach Zustand: gewählt leuchtet blau, beim Vorführen werden Gehäuse durchsichtig
  faerbe() { const blau = new T.Color(this.ton), zeigt = this.gS > 0 && this.B.durchsichtig, fort = this.gS > 0 && this.B.fort; for (const p of this.B.teile) for (const e of p.netze) { const m = e.userData.echt ||= e.material; let n = m; if (this.gehoert(p) && !this.allein) { n = this.glanz.get(m) || (this.glanz.set(m, m.clone()), this.glanz.get(m)); n.emissive.copy(blau); n.emissiveIntensity = .55; if (m.transparent) n.opacity = max(.6, m.opacity); } else if (zeigt && zeigt.includes(p.name)) { n = this.durch.get(m) || (this.durch.set(m, m.clone()), this.durch.get(m)); n.transparent = true; n.opacity = this.B.klar || .2; n.depthWrite = false; } e.material = n; e.renderOrder = n.transparent ? 2 : 0; p.a.visible = this.allein ? this.gehoert(p) : !(fort && fort.includes(p.name)); } this.neu = 3; }
  // Kasten der sichtbaren Teile an der Stelle u, zwischen Laie und Experte gemischt
  platzbedarf() { const j = min(STUFEN.length - 2, this.u * (STUFEN.length - 1) | 0), x = this.u * (STUFEN.length - 1) - j, q = f => { const [a, b] = [0, 1].map(n => { const [c, d] = [this.B.raum[n][j], this.B.raum[n][j + 1]]; return f(c) + (f(d) - f(c)) * x; }); return a + (b - a) * this.e; }; return [[q(k => k.min.x), q(k => k.min.y), q(k => k.min.z)], [q(k => k.max.x), q(k => k.max.y), q(k => k.max.z)]]; }
  bild(dt, dreh, F, W, H) {
    const B = this.B, zu = (a, b, t) => { const n = b + (a - b) * exp(-dt / t); if (abs(n - b) > 1e-4) { this.neu = 2; return n; } return b; }; if (this.u !== this.soll) { const v = dt * (this.fahrt ? .34 : 2.4); this.u = abs(this.soll - this.u) <= v ? this.soll : this.u + sign(this.soll - this.u) * v; this.neu = 2; } this.e = zu(this.e, this.eS, .25); this.g = zu(this.g, this.gS, B.zaeh || .18); this.fa = zu(this.fa, this.allein ? 1 : 0, .18); if (B.lauf && B.lauf(dt, this.g, this.u)) this.neu = 2; if (--this.neu < 0) return false;
    const o = [0, 0, 0], q = [0, 0, 0]; for (const p of B.teile) { versatz(p.haupt.laie, this.u, o); versatz(p.weg, this.u, q); p.a.position.set(o[0] + (q[0] - o[0]) * this.e, o[1] + (q[1] - o[1]) * this.e, o[2] + (q[2] - o[2]) * this.e); if (p.dehn) { const [f, von, bis] = p.dehn, w = (this.u - von) / (bis - von), s = w > 0 && w < 1 ? 1 + (f - 1) * min(1, 6 * w, 6 * (1 - w)) : 1; p.o.scale.set(s, 1, s); } }
    let [a, b] = this.platzbedarf(); if (B.nah && this.g > 0) { const [c, d] = B.nah, z = (v, w) => v + (w - v) * this.g; a = a.map((v, i) => z(v, c[i])); b = b.map((v, i) => z(v, d[i])); }      // beim Vorführen näher heran
    if (this.fa > 0 && this.wahl) { const k = new T.Box3(); for (const p of B.teile) if (this.gehoert(p)) k.union(p.kasten.clone().translate(p.a.position)); const c = [k.min.x, k.min.y, k.min.z], d = [k.max.x, k.max.y, k.max.z], m = max(8, hypot(...d.map((v, i) => v - c[i]))) * .06; a = a.map((v, i) => v + (c[i] - m - v) * this.fa); b = b.map((v, i) => v + (d[i] + m - v) * this.fa); }
    const l = b.map((v, i) => v - a[i]), m = this.b.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), ca = abs(Math.cos(dreh.a)), sa = abs(Math.sin(dreh.a)), cb = Math.cos(dreh.b), sb = abs(Math.sin(dreh.b)), breite = (ca * l[0] + sa * l[2]) * 1.1 / dreh.z, hoehe = (cb * l[1] + sb * (sa * l[0] + ca * l[2])) * 1.14 / dreh.z, e = einpassen({ w: W, h: H, frei: F, mitte: m, breite, hoehe, a: dreh.a, b: dreh.b });
    const k = this.k, r = hypot(...l), d = e.ort.distanceTo(m); k.position.copy(e.ort); k.near = max(d * .02, d - r * 1.2); k.far = d + r * 2; k.lookAt(m); k.setViewOffset(W, H, -e.x - (dreh.x || 0), -e.y - (dreh.y || 0), W, H); k.updateProjectionMatrix(); this.r.render(this.s, k); return true;
  }
  // Teil unter dem Finger, auch knapp daneben
  greif(x, y, W, H) { const k = this.k, v = k.view, e = this.B.teile.filter(p => p.a.visible).flatMap(p => p.netze); this.B.g.updateMatrixWorld(true); for (const r of [0, 7, 14]) { let best = null; for (let i = 0; i < (r ? 8 : 1); i++) { const w = i * Math.PI / 4; this.strahl.setFromCamera(new T.Vector2((x + r * Math.cos(w)) / W * 2 - 1, 1 - (y + r * Math.sin(w)) / H * 2), k); const t = this.strahl.intersectObjects(e, false).filter(q => !(q.object.material.transparent && q.object.material.opacity < .25)); if (t[0] && (!best || t[0].distance < best.distance)) best = t[0]; } if (best) return best.object.userData.p; } return null; }
}
