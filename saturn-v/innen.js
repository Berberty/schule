// Das Innenleben der Saturn V, in Metern (y nach oben, 0 = Düsenkante der F-1), in vier Baugruppen. Benutzt von der Seite „Gläserne Saturn V“ und vom Knopf „Gläsern“ im „Raketenstart“ (physik/saturn-v/site/glaesern.js).
import * as T from 'three';
import { leinwand } from './buehne.js';
import { Glaeser } from './glas.js';
import { FARBE } from './teile.js';
const { sin, cos, tan, min, max, sqrt, PI, exp, hypot } = Math, M = .1, R1 = 5.03, R3 = 3.302, RS = 1.956, G45 = PI / 4;
const std = o => new T.MeshStandardMaterial(o), v = (x, y, z) => new T.Vector3(x, y, z);
const dreh = (p, n = 64) => new T.LatheGeometry(p.map(q => new T.Vector2(max(0, q[0]), q[1])), n);
const mix = (a, b, k) => a + (b - a) * k;
// Tank als Drehkörper: Zylinder von a bis b, unten und oben ein Boden der Höhe u und o (negativ: nach innen gewölbt)
function tank(r, a, b, u, o, n = 16) { const p = []; for (let i = 0; i <= n; i++) { const w = i / n * PI / 2; p.push([r * sin(w), a - u * cos(w)]); } for (let i = 0; i <= n; i++) { const w = i / n * PI / 2; p.push([r * cos(w), b + o * sin(w)]); } return p; }

export class Innenleben {
  // lack: Bild der Außenhaut (kopfstehend, wenn flipY aus ist). flug: Einsatz im „Raketenstart“, dort bringt die Seite die F-1 schon mit
  baue(lack, flug = false) {
    this.flug = flug; this.G = new Glaeser({ flug }); this.welt = new T.Group(); this.gr = [0, 1, 2, 3].map(() => { const g = new T.Group(); this.welt.add(g); return g; });
    this.st = { stahl: std({ color: '#c4c9d2', metalness: 1, roughness: .3, side: T.DoubleSide }), duese: std({ color: '#8d857c', metalness: .9, roughness: .38, side: T.DoubleSide }), innen: std({ color: '#3a3532', metalness: .5, roughness: .7, side: T.DoubleSide }), alu: std({ color: '#aeb6c2', metalness: .75, roughness: .45, side: T.DoubleSide }), gruen: std({ color: '#7c8a78', metalness: .35, roughness: .55 }), weiss: std({ color: '#e9e8e3', roughness: .5, side: T.DoubleSide }), dunkel: std({ color: '#26282d', roughness: .55, metalness: .3, side: T.DoubleSide }), gold: std({ color: '#d99a35', metalness: .85, roughness: .38, flatShading: true }), silber: std({ color: '#b9bec8', metalness: .7, roughness: .4, flatShading: true }), helium: std({ color: '#dfe5ee', metalness: .9, roughness: .22 }), rohr: std({ color: '#d5dbe4', metalness: .6, roughness: .35 }) };
    this.relief(); this.huelle(lack); this.stufe1(); this.stufe2(); this.stufe3(); this.schiff();
  }
  netz(o, g, m, x = 0, y = 0, z = 0) { const e = new T.Mesh(g, m); e.position.set(x, y, z); o.add(e); return e; }
  stab(o, a, b, r, m, r2 = r, n = 10) { const p = v(...a), q = v(...b), e = this.netz(o, new T.CylinderGeometry(r2, r, p.distanceTo(q), n), m); e.position.copy(p).add(q).multiplyScalar(.5); e.quaternion.setFromUnitVectors(v(0, 1, 0), q.clone().sub(p).normalize()); return e; }
  teil(id, g, baue, o) { const t = new T.Group(); baue(t); this.gr[g].add(t); this.G.teil(id, t, o); return t; }
  fluessig(farbe) { return std({ color: farbe, roughness: .18, metalness: 0, opacity: .6, emissive: farbe, emissiveIntensity: .3 }); }
  // Tank mit Inhalt: leuchtend gefärbte Flüssigkeit, darin feine Ringe, die das Schwappen bremsen
  fass(id, g, prof, farbe, ringe = []) { this.teil(id, g, t => { this.netz(t, dreh(prof), this.fluessig(farbe)).userData.fluessig = true; for (const [r, y] of ringe) this.netz(t, dreh([[r - .34, y - .02], [r, y - .02], [r, y + .02], [r - .34, y + .02], [r - .34, y - .02]], 72), this.st.alu); if (ringe.length > 2) { const a = ringe[0][1], b = ringe.at(-1)[1], r = ringe[0][0]; this.viele(t, new T.BoxGeometry(.13, b - a, .03), this.st.alu, this.kreis(48, r - .06, (a + b) / 2)); } this.pegelflaeche(t, id, prof, farbe); }); }
  // Oberfläche der Flüssigkeit: eine Scheibe, die mit dem Füllstand sinkt
  pegelflaeche(t, id, prof, farbe) { const e = this.netz(t, new T.CircleGeometry(1, 64), std({ color: farbe, roughness: .08, opacity: .82, emissive: farbe, emissiveIntensity: .25 })); e.rotation.x = -PI / 2; e.userData.fluessig = true; e.visible = false;
    const rand = this.netz(e, new T.CylinderGeometry(1.006, 1.006, .035, 64, 1, true).rotateX(PI / 2), std({ color: '#fff', roughness: .4, emissive: new T.Color(farbe).lerp(new T.Color('#fff'), .75), emissiveIntensity: 1.6, side: T.DoubleSide })); rand.renderOrder = 1;          // heller Rand: Hier steht der Pegel
    (this.tanks ||= {})[id] = { e, prof, u: Math.min(...prof.map(q => q[1])), o: Math.max(...prof.map(q => q[1])) }; }
  // k: 0 leer bis 1 voll. Außen- und Innenrand der Flüssigkeit kommen aus dem Profil
  fuelle(id, k) {
    const q = this.tanks[id]; q.e.visible = k < 1 && k > .004; if (k >= 1) return this.G.pegel(id, null); const breit = y => { let a = 0, b = 1e9; for (let i = 1; i < q.prof.length; i++) { const [p, o] = [q.prof[i - 1], q.prof[i]]; if ((p[1] - y) * (o[1] - y) <= 0 && p[1] !== o[1]) { const r = mix(p[0], o[0], (y - p[1]) / (o[1] - p[1])); a = max(a, r); b = min(b, r); } } return [a, b]; };
    if (!q.v) { q.v = [0]; for (let i = 0; i < 200; i++) { const [a, b] = breit(q.u + (i + .5) / 200 * (q.o - q.u)); q.v.push(q.v[i] + a * a - (b < a - .001 ? b * b : 0)); } } let i = 0; while (i < 200 && q.v[i + 1] < k * q.v[200]) i++; const y = q.u + (q.o - q.u) * (i + (k * q.v[200] - q.v[i]) / (q.v[i + 1] - q.v[i])) / 200; let r = 0; for (let i = 1; i < q.prof.length; i++) { const [a, b] = [q.prof[i - 1], q.prof[i]]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) r = max(r, mix(a[0], b[0], (y - a[1]) / (b[1] - a[1]))); } this.G.pegel(id, y); q.e.position.y = y - .01; q.e.scale.setScalar(max(.01, r - .01)); }

  // Relief: feine Röhrchen der Düsenwand, zerknitterte Folie, gewalzte Rippen der Außenhaut
  relief() {
    const S = this.st, bild = (w, h, f, x, y) => { const t = new T.CanvasTexture(leinwand(w, h, f)); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(x, y); t.anisotropy = 8; return t; };
    const roehren = bild(64, 4, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 255 * Math.abs(sin(x / w * PI)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 1, h); } }, 120, 1); S.duese.bumpMap = roehren; S.duese.bumpScale = 1.6;
    let z = 7; const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647, folie = bild(256, 256, (g, w, h) => { g.fillStyle = '#888'; g.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const x = zufall() * w, y = zufall() * h, r = 10 + zufall() * 34, v = 90 + zufall() * 110 | 0; g.fillStyle = `rgba(${v},${v},${v},.5)`; for (const [a, b] of [[0, 0], [w, 0], [0, h], [-w, 0], [0, -h]]) { g.beginPath(); g.moveTo(x + a, y + b); g.lineTo(x + a + r * cos(i), y + b + r * sin(i * 2)); g.lineTo(x + a + r * sin(i * 3), y + b - r * cos(i)); g.fill(); } } }, 1.6, 1); S.gold.bumpMap = folie; S.gold.bumpScale = 5; S.gold.flatShading = false; S.silber.flatShading = false;
    if (this.flug) return; this.rippen = new T.CanvasTexture(leinwand(4096, 512, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); const y = v => h * (1 - v / 110.65); for (const [a, b, n] of [[4.4, 9.8, 216], [18.3, 24.9, 216], [39, 49.8, 216], [63.6, 66.92, 216], [66.92, 72.69, 180], [72.69, 74.9, 144], [81.7, 84.79, 144]]) for (let i = 0; i < n; i++) { g.fillStyle = '#e8e8e8'; g.fillRect(i / n * w, y(b), w / n * .45, y(a) - y(b)); } })); this.rippen.wrapS = T.RepeatWrapping; this.rippen.anisotropy = 8;
  }
  // Viele gleiche Kleinteile auf einmal: lagen = [[x, y, z, Drehung um die Hochachse, Maßstab?], …]
  viele(o, g, m, lagen) { const e = new T.InstancedMesh(g, m, lagen.length), d = new T.Object3D(); lagen.forEach(([x, y, z, w = 0, k = 1], i) => { d.position.set(x, y, z); d.rotation.set(0, w, 0); d.scale.setScalar(k); d.updateMatrix(); e.setMatrixAt(i, d.matrix); }); o.add(e); return e; }
  kreis(n, r, y, ab = 0) { return Array.from({ length: n }, (_, i) => { const a = ab + i / n * 2 * PI; return [r * cos(a), y, r * sin(a), -a]; }); }

  // ---------- Außenhaut mit der selbst gemalten Lackierung der Seite „Raketenstart“ ----------
  huelle(bild) {
    const lack = std({ ...(bild.flipY ? { bumpMap: this.rippen, bumpScale: 2.2 } : {}), map: bild, roughness: .5, metalness: .05, side: T.DoubleSide }), haut = p => { const g = dreh(p, 96), u = g.attributes.uv, q = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) - .25, bild.flipY ? q.getY(i) / 110.65 : 1 - q.getY(i) / 110.65); return g; };
    const kante = (r, y) => [[r, y - .1], [r + .05, y - .07], [r + .05, y + .07], [r, y + .1]], bau = (g, p, extra) => this.teil('h' + g, g, t => { this.netz(t, haut(p), lack); extra?.(t); }, { huelle: true });
    bau(0, [[R1, 4.4], ...[9.8, 18.3, 24.9, 39].flatMap(y => kante(R1, y)), [R1, 42.03]], t => {
      for (let i = 0; i < 4; i++) { const a = G45 + i * PI / 2, k = new T.Group(); k.rotation.y = -a; t.add(k);          // Verkleidungen der äußeren Triebwerke und Flossen
        this.netz(k, dreh([[2.5, 4.2], [2.42, 5], [2.12, 6.4], [1.78, 7.9], [1.4, 9.4], [1, 10.8], [.62, 11.9], [.2, 12.8], [0, 12.9]], 40), this.st.weiss, 4.4, 0, 0);
        const f = new T.Shape([[6.75, 4.45], [9.55, 4.45], [9.55, 6.25], [6.75, 9.05]].map(q => new T.Vector2(...q))); this.netz(k, new T.ExtrudeGeometry(f, { depth: .12, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 1 }), this.st.weiss, 0, 0, -.06); } });
    bau(1, [[R1, 42.1], ...[47.64, 49.8, 63.6].flatMap(y => kante(R1, y)), [R1, 66.88]]);
    bau(2, [[R1, 66.96], [R3, 72.69], ...[74.9, 81.7].flatMap(y => kante(R3, y)), [R3, 84.79]]);
    bau(3, [[R3, 85.74], [RS, 94.24], [RS, 98.75]]);
    this.teil('h3', 3, t => this.netz(t, dreh([[RS, 98.78], [1.92, 98.95], [1.1, 100.4], [.6, 101.5], [.42, 102], [0, 102.1]], 48), this.st.weiss), { huelle: true });
  }

  // ---------- Erste Stufe ----------
  triebwerk(o, x, z, y, s, f1) {          // Düse mit Brennkammer, Turbopumpe und Rohren. y: Düsenkante, s: Maßstab, f1: großes Triebwerk mit Abgasring
    const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = -Math.atan2(z, x); o.add(g); const p = [[1.85, 0], [1.76, .5], [1.6, 1.05], [1.38, 1.65], [1.1, 2.25], [.82, 2.8], [.56, 3.3], [.45, 3.62], [.5, 3.95], [.55, 4.25], [.55, 4.75]], S = this.st;
    this.netz(g, dreh([...p, [.4, 4.95], [0, 5]], 48), S.duese); this.netz(g, dreh(p.map(([r, h]) => [r - .05, h + .01]), 48), S.innen); for (const i of f1 ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, 1, 2, 3]) { const h = .02 + i * (f1 ? .27 : .5); let j = 0; while (p[j + 1][1] < h) j++; const r = mix(p[j][0], p[j + 1][0], (h - p[j][1]) / (p[j + 1][1] - p[j][1])); const e = this.netz(g, new T.TorusGeometry(r + .02, .035, 6, 48), S.stahl, 0, h, 0); e.rotation.x = PI / 2; }
    if (f1) { const e = this.netz(g, new T.TorusGeometry(1.08, .2, 12, 48), S.stahl, 0, 2.55, 0); e.rotation.x = PI / 2; }
    this.netz(g, new T.CylinderGeometry(.62, .62, .28, 32), S.stahl, 0, 4.72, 0); this.netz(g, new T.SphereGeometry(.24, 20, 14), S.stahl, 0, 5.18, 0); this.stab(g, [0, 5.1, 0], [0, 5.7, 0], .16, S.stahl);
    this.stab(g, [1.02, 3.1, 0], [1.02, 4.9, 0], .34, S.stahl, .34, 20); this.stab(g, [1.02, 3.55, 0], [1.02, 3.95, 0], .43, S.dunkel, .43, 20); this.stab(g, [1.02, 2.5, 0], [1.02, 3.1, 0], .26, S.duese, .34, 20);          // Turbopumpe
    const bogen = (q, r) => this.netz(g, new T.TubeGeometry(new T.CatmullRomCurve3(q.map(a => v(...a))), 20, r, 10), S.rohr); bogen([[1.02, 4.9, 0], [.95, 5.3, .1], [.5, 5.35, .1], [.15, 5, 0]], .15); bogen([[1.02, 4.3, .3], [.8, 4.5, .62], [.3, 4.65, .6]], .12); bogen([[1.02, 4.3, -.3], [.8, 4.5, -.62], [.3, 4.65, -.6]], .12);
    for (const q of [-1, 1]) this.stab(g, [-.5, 3.4, q * .75], [-.5, 5.5, q * .75], .09, S.helium);          // Stellzylinder zum Schwenken
  }
  // Ein Punkt am Triebwerk i der ersten Stufe, in den Maßen des Triebwerks (x zur Turbopumpe, z nach oben), wie in physik/saturn-v/triebwerk.py und modell3.py
  amTriebwerk(i, x, y, z) { const w = i ? G45 + (i - 1) * PI / 2 : 0, a = i ? w + G45 : 0, X = (i ? 4.62 * cos(w) : 0) + x * cos(a) - y * sin(a), Y = (i ? 4.62 * sin(w) : 0) + x * sin(a) + y * cos(a); return v(X, z, -Y); }
  // Leitungen der ersten Stufe, an beiden Enden angeschlossen: je Triebwerk ein Sauerstoffrohr durch den Kerosintank oben in die Pumpe, zwei Kerosinrohre seitlich hinein
  leitungen() {
    const S = this.st, kurve = q => new T.CatmullRomCurve3(q, false, 'centripetal'), boden = r => 11.3 - 3.5 * sqrt(1 - (min(r, 4.8) / 4.9) ** 2); this.wege = { sauer: [], kerosin: [] };
    const bund = (t, p, d, r, h = .1) => { const e = this.netz(t, new T.CylinderGeometry(r, r, h, 28), S.stahl); e.position.copy(p); e.quaternion.setFromUnitVectors(v(0, 1, 0), d); return e; }, hoch = v(0, 1, 0);
    const rohr = (t, c, r, n = 40) => this.netz(t, new T.TubeGeometry(c, n, r, 18), S.rohr);
    this.teil('rohre', 0, t => { for (let i = 0; i < 5; i++) {
      const p = this.amTriebwerk(i, 1.42, 0, 4.4), k = i ? 2.86 / hypot(p.x, p.z) : 0, X = p.x * k, Z = p.z * k, d = hypot(X, Z), oben = 25.9 - 3.4 * sqrt(1 - (d / 4.9) ** 2), u = boden(d), q = (y, m) => v(mix(X, p.x, m), y, mix(Z, p.z, m));
      const c = kurve([q(oben, 0), q(17, 0), q(u + .5, 0), q(u - .15, .02), q(mix(u, 5.4, .5), .5), q(5.55, .97), q(5, 1), q(4.4, 1)]); rohr(t, c, .29, 90); this.wege.sauer.push(c);
      for (const y of [oben - .05, 17.8, 14, u + .02]) bund(t, q(y, 0), hoch, .37, .16); for (const y of [4.46, 5]) bund(t, q(y, 1), hoch, .4, .09);
    } });
    this.teil('leitung', 0, t => { for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
      const P = (x, y, z) => this.amTriebwerk(i, x, y, z), e = P(2.12, s * .5, 4.6), r = hypot(e.x, e.z), k = min(1, 4.1 / r), o = v(e.x * k, 0, e.z * k), u = boden(hypot(o.x, o.z)); o.y = u + .12;
      const c = kurve([o, v(o.x, u - .5, o.z), v(mix(o.x, e.x, .5), mix(u, 5.1, .6), mix(o.z, e.z, .5)), v(e.x, 5.1, e.z), P(2.12, s * .5, 4.1), P(2.0, s * .42, 3.72), P(1.68, s * .18, 3.64)]); rohr(t, c, .15); this.wege.kerosin.push(c); bund(t, v(o.x, u - .02, o.z), hoch, .21, .1); bund(t, P(2.12, s * .5, 4.6), hoch, .2, .08);
    } });
    if (this.flug) this.kopf(kurve, bund, hoch);
  }
  // Was im Raketenstart über dem Hitzeschutz verborgen bleibt: Kopf der Brennkammer mit Gelenk, Druckrohre von der Pumpe in den Kopf, Verlängerung der Schwenkzylinder
  kopf(kurve, bund, hoch) {
    const S = this.st; this.teil('kopf', 0, t => { for (let i = 0; i < 5; i++) {
      const P = (x, y, z) => this.amTriebwerk(i, x, y, z), m = P(0, 0, 0), g = this.netz(t, dreh([[.632, 4.1], [.69, 4.14], [.69, 4.34], [.65, 4.38], [.65, 4.6], [.6, 4.74], [.46, 4.9], [.28, 4.99], [.2, 5.02], [.2, 5.12], [.3, 5.14], [.3, 5.24], [.17, 5.28], [.17, 6], [.42, 6.02], [.42, 6.1]], 40), S.stahl); g.position.set(m.x, 0, m.z);
      for (const s of [-1, 1]) for (const [q, r] of [[[[.64, .97, 4.2], [.64, .97, 4.36], [.6, .9, 4.49], [.36, .54, 4.5]], .115], [[[.93, .68, 4.3], [.93, .68, 4.55], [.84, .61, 4.72], [.36, .26, 4.74]], .125]]) { this.netz(t, new T.TubeGeometry(kurve(q.map(([x, y, z]) => P(x, s * y, z))), 20, r, 14), S.rohr); const [x, y, z] = q[0]; bund(t, P(x, s * y, z + .06), hoch, r + .05, .06); }
      for (const s of [-1, 1]) { const w = .75 * PI * s, A = k => P((1.24 + .62 * k) * cos(w), (1.24 + .62 * k) * sin(w), 2.92 + 1.53 * k), a = A(.86), b = A(1.97); this.stab(t, a.toArray(), b.toArray(), .075, S.helium, .075, 16); const k = this.netz(t, new T.SphereGeometry(.16, 16, 12), S.stahl); k.position.copy(b); }
    } });
  }
  stufe1() {
    const S = this.st, orte = [[0, 0], ...[0, 1, 2, 3].map(i => [4.62 * cos(G45 + i * PI / 2), 4.62 * sin(G45 + i * PI / 2)])]; if (!this.flug) this.teil('f1', 0, t => { for (const [x, z] of orte) this.triebwerk(t, x, z, 0, 1, true); });
    this.teil('schub', 0, t => { for (const y of [6.1, 7.1]) { for (const w of [G45, -G45]) { const e = this.netz(t, new T.BoxGeometry(9.8, .3, .5), S.gruen, 0, y, 0); e.rotation.y = w; } const e = this.netz(t, new T.TorusGeometry(4.85, .14, 8, 72), S.gruen, 0, y, 0); e.rotation.x = PI / 2; } for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, b = a + PI / 12; this.stab(t, [4.85 * cos(a), 6.1, 4.85 * sin(a)], [4.85 * cos(b), 7.1, 4.85 * sin(b)], .07, S.gruen); } for (const [x, z] of orte) for (let i = 0; i < 4; i++) { const a = i * PI / 2; this.stab(t, [x + .25 * cos(a), 5.7, z + .25 * sin(a)], [x * .93 + .8 * cos(a), 7.1, z * .93 + .8 * sin(a)], .1, S.gruen); } });
    this.fass('kerosin', 0, tank(4.9, 11.3, 16.9, 3.5, 3.5), FARBE.kerosin, [11.4, 12.8, 14.2, 15.6, 16.8].map(y => [4.86, y]));
    this.leitungen();
    this.fass('sauer1', 0, tank(4.9, 25.9, 38.1, 3.4, 3.4), FARBE.sauer, [26, 28, 30, 32, 34, 36, 38].map(y => [4.86, y]));
    this.teil('helium', 0, t => { for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .2, x = 3.9 * cos(a), z = 3.9 * sin(a); this.netz(t, new T.CapsuleGeometry(.28, 5.4, 8, 20), S.helium, x, 31.5, z); for (const y of [29.6, 33.4]) this.stab(t, [x, y, z], [4.85 * cos(a), y, 4.85 * sin(a)], .07, S.alu); } });
  }
  // ---------- Zweite Stufe ----------
  stufe2() {
    const S = this.st, R = 4.92, orte = [[0, 0], ...[0, 1, 2, 3].map(i => [2.67 * cos(G45 + i * PI / 2), 2.67 * sin(G45 + i * PI / 2)])], b = 3.2; this.teil('j2a', 1, t => { for (const [x, z] of orte) this.triebwerk(t, x, z, 42.4, .56, false); this.netz(t, dreh([[3.5, 46.1], [R, 48.6]], 64), S.gruen); for (let i = 0; i < 4; i++) { const e = this.netz(t, new T.BoxGeometry(7.2, .3, .3), S.gruen, 0, 45.75, 0); e.rotation.y = i * G45; } });
    this.fass('sauer2', 1, tank(R, 49.9, 49.9, b, b - .06), FARBE.sauer, [[R - .03, 49.9], [R * .93, 48.75]]); this.teil('boden', 1, t => this.netz(t, dreh(Array.from({ length: 21 }, (_, i) => [R * sin(i / 20 * PI / 2), 49.95 + b * cos(i / 20 * PI / 2)])), S.stahl)); this.fass('wasser2', 1, tank(R, 50.05, 63.5, -b, 3.2), FARBE.wasser, [51.5, 53.9, 56.3, 58.7, 61.1, 63.4].map(y => [R - .03, y]));
  }
  // ---------- Dritte Stufe und Instrumentenring ----------
  stufe3() {
    const S = this.st, R = 3.2; this.teil('j2b', 2, t => { this.triebwerk(t, 0, 0, 68.2, .56, false); this.netz(t, dreh([[.75, 71.05], [2.2, 72.6]], 48), S.gruen); });
    this.fass('sauer3', 2, tank(R, 74.5, 74.5, 3, 1.85), FARBE.sauer, [[R - .03, 74.5]]);
    this.teil('wasser3', 2, t => { const prof = tank(R, 74.62, 81.7, -1.95, 2.95); this.netz(t, dreh(prof), this.fluessig(FARBE.wasser)).userData.fluessig = true; this.pegelflaeche(t, 'wasser3', prof, FARBE.wasser); for (const y of [76.2, 77.9, 79.6, 81.6]) this.netz(t, dreh([[R - .28, y - .02], [R - .02, y - .02], [R - .02, y + .02], [R - .28, y + .02]], 64), S.alu); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; this.stab(t, [2.75 * cos(a), 75.4, 2.75 * sin(a)], [3.18 * cos(a), 75.4, 3.18 * sin(a)], .04, S.alu); } for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; this.netz(t, new T.SphereGeometry(.32, 18, 12), S.helium, 2.75 * cos(a), 75.4, 2.75 * sin(a)); } });
    this.teil('ring', 2, t => { this.netz(t, dreh([[3.3, 84.81], [3.3, 85.7]], 96), S.alu); for (const y of [84.83, 85.68]) { const e = this.netz(t, new T.TorusGeometry(3.27, .06, 6, 96), S.stahl, 0, y, 0); e.rotation.x = PI / 2; } const farben = [S.dunkel, S.weiss, S.alu, S.gold, S.dunkel, S.gruen]; for (let i = 0; i < 24; i++) { if (i === 7) continue; const a = i / 24 * 2 * PI, h = .42 + .2 * ((i * 7) % 3) / 2, e = this.netz(t, new T.BoxGeometry(.34 + .12 * (i % 2), h, .56), farben[i % 6], 3.0 * cos(a), 85.25, 3.0 * sin(a)); e.rotation.y = -a; } });
  }
  // ---------- Raumschiff ----------
  schiff() {
    const S = this.st, acht = (r, h) => { const g = new T.CylinderGeometry(r, r, h, 8); g.rotateY(PI / 8); return g; };
    this.teil('faehre', 3, t => {          // Unterteil in Goldfolie mit angeklappten Beinen, oben die Kabine
      this.netz(t, acht(2.1, 1.6), S.gold, 0, 87.7, 0); this.netz(t, dreh([[.75, 85.95], [.6, 86.4], [.3, 86.9]], 32), S.innen); for (let i = 0; i < 4; i++) { const a = i * PI / 2, c = cos(a), s = sin(a); this.stab(t, [2.05 * c, 88.4, 2.05 * s], [2.45 * c, 86.2, 2.45 * s], .09, S.gold); for (const w of [-.35, .35]) this.stab(t, [1.95 * cos(a + w), 87, 1.95 * sin(a + w)], [2.4 * c, 86.6, 2.4 * s], .05, S.gold); const e = this.netz(t, new T.CylinderGeometry(.45, .3, .14, 20), S.gold, 2.47 * c, 86.12, 2.47 * s); e.rotation.set(0, 0, 0); }
      const k = this.netz(t, new T.CylinderGeometry(1.15, 1.15, 2, 12), S.silber, 0, 89.75, .1); k.rotation.x = PI / 2; this.netz(t, new T.BoxGeometry(2.5, 1.5, 1.4), S.silber, 0, 89.7, -.5); for (const q of [-1, 1]) { this.netz(t, new T.SphereGeometry(.62, 14, 10), S.gold, q * 1.35, 89.5, -.35); const f = this.netz(t, new T.CircleGeometry(.3, 3), S.dunkel, q * .48, 90.05, 1.12); f.rotation.z = PI / 2 + q * .4; for (const z of [-1.3, 1.2]) { this.stab(t, [q * 1.1, 89.7, z * .7], [q * 1.75, 89.7, z], .04, S.silber); this.netz(t, new T.BoxGeometry(.24, .3, .24), S.dunkel, q * 1.75, 89.7, z); } } this.netz(t, new T.CylinderGeometry(.42, .42, .5, 24), S.silber, 0, 91.05, -.1); this.netz(t, dreh([[.45, 91.42], [.35, 91.32], [.08, 91.2]], 24), S.weiss, .85, 0, .2); });
    this.teil('modul', 3, t => {
      this.netz(t, dreh([[1.2, 91.75], [1.02, 92.5], [.66, 93.4], [.28, 94], [.3, 94.3]], 40), S.duese); for (const y of [94.35, 98.6]) this.netz(t, new T.CylinderGeometry(1.86, 1.86, .1, 48), S.alu, 0, y, 0);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI, e = this.netz(t, new T.BoxGeometry(1.25, 4.1, .05), S.alu, 1.2 * cos(a), 96.45, 1.2 * sin(a)); e.rotation.y = -a; } for (let i = 0; i < 4; i++) { const a = [1, 2, 4, 5][i] / 6 * 2 * PI + PI / 6; this.netz(t, new T.CapsuleGeometry(.52, 2.7, 8, 24), S.helium, 1.22 * cos(a), 96.4, 1.22 * sin(a)); } for (const y of [95.4, 97.3]) this.netz(t, new T.SphereGeometry(.5, 24, 16), S.gold, 0, y, 0); const a = PI / 6; for (const [y, m] of [[95, S.dunkel], [96, S.weiss], [97.1, S.stahl], [98, S.stahl]]) this.netz(t, y > 97 ? new T.SphereGeometry(.4, 20, 14) : new T.BoxGeometry(.7, .7, .7), m, 1.25 * cos(a), y, 1.25 * sin(a)); });
    this.teil('kapsel', 3, t => { this.netz(t, dreh([[0, 98.72], [1.2, 98.76], [1.8, 98.95], [1.84, 99.1]], 48), S.dunkel); this.netz(t, dreh([[1.84, 99.1], [1.0, 100.42], [.55, 101.25], [.42, 101.9], [0, 101.95]], 48), S.silber); for (const a of [-.5, .5, PI]) { const e = this.netz(t, new T.PlaneGeometry(.42, .34), S.dunkel, 1.3 * sin(a), 100.02, 1.3 * cos(a)); e.rotation.order = 'YXZ'; e.rotation.set(-.57, a, 0); } });
    this.teil('turm', 3, t => { const E = [0, 1, 2, 3].map(i => G45 + i * PI / 2), P = (a, k) => [cos(a) * mix(.62, .4, k), mix(101.7, 104.7, k), sin(a) * mix(.62, .4, k)]; for (let i = 0; i < 4; i++) { this.stab(t, P(E[i], 0), P(E[i], 1), .06, S.stahl); for (const k of [.33, .66, 1]) this.stab(t, P(E[i], k), P(E[(i + 1) % 4], k), .035, S.stahl); for (const k of [0, .33, .66]) this.stab(t, P(E[i], k), P(E[(i + 1) % 4], k + .33), .03, S.stahl); this.stab(t, [.3 * cos(E[i]), 105, .3 * sin(E[i])], [.78 * cos(E[i]), 104.35, .78 * sin(E[i])], .19, S.dunkel, .1); } this.netz(t, dreh([[0, 104.65], [.58, 104.65], [.5, 104.85], [.34, 105.25], [.335, 109.2], [.3, 109.5], [.25, 109.95], [.15, 110.35], [0, 110.65]], 32), S.weiss); });
  }
}
