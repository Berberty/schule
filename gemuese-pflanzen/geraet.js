// Was etwas bewirkt, sieht man: Brause der Gießkanne mit fallenden Tropfen, Wurzelballen beim Umpflanzen. 1 Einheit = 10 cm
import * as T from '../saturn-v/lib/three.module.min.js';
import { wuerfel, rohr } from './pflanzen.js?v=a9b1be3a';
const { sin, cos, sqrt, PI, max } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), sanft = u => { u = max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const FALL = 98.1, TROPFEN = 110, NEIG = -.62;                                    // Fallbeschleunigung in Einheiten je Sekunde im Quadrat
export class Geraet {
  constructor(s) {
    const g = this.g = new T.Group(), zink = new T.MeshStandardMaterial({ color: '#aeb6bb', metalness: .75, roughness: .42 }), m = (geo, st = zink) => { const e = new T.Mesh(geo, st); e.castShadow = true; g.add(e); return e; }; g.visible = false; s.add(g);
    // Brausekopf: gewölbte Lochscheibe, Trichter, Rohr. Die Achse zeigt nach links unten
    const kopf = new T.Group(); g.add(kopf); kopf.rotation.z = NEIG; const k = (pp, n = 40) => { const e = new T.Mesh(new T.LatheGeometry(pp.map(q => new T.Vector2(...q)), n), zink); e.castShadow = true; kopf.add(e); return e; };
    k([[0, -.035], [.12, -.03], [.24, -.016], [.30, 0], [.315, .012], [.31, .03], [.29, .045], [.17, .20], [.085, .34], [.075, .42]]); m(rohr([V(.26, .36, 0), V(.44, .60, 0), V(.78, .98, 0), V(1.25, 1.46, 0), V(1.9, 2.08, 0)], () => .075, 16));
    const loch = new T.InstancedMesh(new T.CircleGeometry(.0085, 10), new T.MeshBasicMaterial({ color: '#15181b' }), 61), M = new T.Matrix4(), q = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), PI / 2); this.loecher = []; let n = 0; for (let r = 0; r < 5; r++) for (let i = 0; i < (r ? r * 6 : 1); i++) { const a = i / (r * 6 || 1) * 2 * PI, x = r * .056 * cos(a), z = r * .056 * sin(a), y = -.037 + .021 * (r / 4.6) ** 2 - .002; loch.setMatrixAt(n++, M.compose(V(x, y, z), q, V(1, 1, 1))); this.loecher.push(V(x, y, z).applyAxisAngle(V(0, 0, 1), NEIG)); } kopf.add(loch);
    const w = wuerfel(77); this.tr = new T.InstancedMesh(new T.SphereGeometry(1, 7, 6), new T.MeshStandardMaterial({ color: '#d6ecff', roughness: .08, metalness: 0, transparent: true, opacity: .78 }), TROPFEN); this.tr.frustumCulled = false; this.tr.visible = false; s.add(this.tr); this.z = Array.from({ length: TROPFEN }, (_, i) => ({ l: this.loecher[i * 7 % 61], t: w(), v: 1.5 + .7 * w(), r: .007 + .005 * w() }));
    // Wurzelballen der drei Tomaten
    const bg = new T.CylinderGeometry(.53, .42, .84, 26, 8), P = bg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = 1 + .03 * sin(x * 21 + y * 17) + .03 * sin(z * 19 - y * 23); P.setXYZ(i, x * r, y, z * r); } bg.computeVertexNormals(); this.ballen = [0, 1, 2].map(() => { const e = new T.Mesh(bg, new T.MeshStandardMaterial({ color: '#3b2818', roughness: 1 })), f = new T.Group(); e.castShadow = true; f.add(e); for (let i = 0; i < 16; i++) { const a = w() * 2 * PI, Q = []; for (let j = 0; j <= 7; j++) { const u = j / 7, b = a + .5 * sin(u * 4 + i) * (.5 + w() * .3), y = .36 - .78 * u; Q.push(V((.445 + .11 * (y + .42) / .84) * cos(b), y, (.445 + .11 * (y + .42) / .84) * sin(b))); } f.add(new T.Mesh(rohr(Q, u => .012 * (1.2 - u), 4), new T.MeshStandardMaterial({ color: '#e0d2b4', roughness: .8 }))); } f.visible = false; s.add(f); return f; });
  }
  // t: Sekunden seit dem Tippen. Liefert, wie stark gerade gegossen wird
  giessen(t, boden) {
    const auf = sanft(t / .45) * (1 - sanft((t - 1.75) / .45)), an = t > .4 && t < 1.85; this.g.visible = auf > .001; this.tr.visible = an; if (!this.g.visible) return 0;
    this.g.position.set(.12 + 1.5 * (1 - auf), .56 + 1.5 * (1 - auf), -.34); if (an) { const M = new T.Matrix4(), q = new T.Quaternion(), s = V(), e = V(), r0 = V(), p = this.g.position; this.z.forEach((d, i) => {
      const h = V().copy(d.l).add(p), vx = -d.v * sin(-NEIG) * .55, vy = -d.v * cos(NEIG), D = h.y - boden(h.x, h.z), T1 = (vy + sqrt(vy * vy + 2 * FALL * D)) / FALL, periode = T1 * 1.25, lt = ((t - .4) + d.t * periode) % periode, da = lt < T1 && t - .4 > lt && t - lt < 1.75; const vyj = vy - FALL * lt, v = Math.hypot(vx, vyj); e.set(h.x + vx * lt, h.y + vy * lt - FALL * lt * lt / 2, h.z); q.setFromUnitVectors(V(0, 1, 0), r0.set(vx / v, vyj / v, 0)); s.set(d.r, da ? d.r * (1 + v * .28) : 0, d.r); if (!da) s.set(0, 0, 0); this.tr.setMatrixAt(i, M.compose(e, q, s)); }); this.tr.instanceMatrix.needsUpdate = true; }
    return an ? 1 : 0;
  }
}
