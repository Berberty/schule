// Das Innenleben der Saturn V, in Metern (y nach oben, 0 = Düsenkante der F-1), in vier Baugruppen. Benutzt von der Seite „Gläserne Saturn V“ und vom Knopf „Gläsern“ im „Raketenstart“ (physik/saturn-v/site/glaesern.js).
import * as T from '../saturn-v/lib/three.module.min.js';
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
  // lack: Bild der Außenhaut (kopfstehend, wenn flipY aus ist). flug: Einsatz im „Raketenstart“, dort bringt die Seite die F-1 schon mit. f1: Ergebnis von ladeF1(), ohne wird ein einfaches Triebwerk gezeichnet
  baue(lack, flug = false, f1 = null) {
    this.flug = flug; this.f1 = f1; this.G = new Glaeser({ flug }); this.welt = new T.Group(); this.gr = [0, 1, 2, 3].map(() => { const g = new T.Group(); this.welt.add(g); return g; });
    this.st = { stahl: std({ color: '#c4c9d2', metalness: 1, roughness: .3, side: T.DoubleSide }), duese: std({ color: '#8d857c', metalness: .9, roughness: .38, side: T.DoubleSide }), innen: std({ color: '#3a3532', metalness: .5, roughness: .7, side: T.DoubleSide }), alu: std({ color: '#aeb6c2', metalness: .75, roughness: .45, side: T.DoubleSide }), gruen: std({ color: '#7c8a78', metalness: .35, roughness: .55 }), weiss: std({ color: '#e9e8e3', roughness: .5, side: T.DoubleSide }), dunkel: std({ color: '#26282d', roughness: .55, metalness: .3, side: T.DoubleSide }), gold: std({ color: '#d99a35', metalness: .85, roughness: .38, flatShading: true }), silber: std({ color: '#b9bec8', metalness: .7, roughness: .4, flatShading: true }), helium: std({ color: '#dfe5ee', metalness: .9, roughness: .22 }), rohr: std({ color: '#d5dbe4', metalness: .6, roughness: .35 }) };
    this.relief(); this.huelle(lack); this.stufe1(); this.stufe2(); this.stufe3(); this.schiff();
  }
  netz(o, g, m, x = 0, y = 0, z = 0) { const e = new T.Mesh(g, m); e.position.set(x, y, z); o.add(e); return e; }
  stab(o, a, b, r, m, r2 = r, n = 10) { const p = v(...a), q = v(...b), e = this.netz(o, new T.CylinderGeometry(r2, r, p.distanceTo(q), n), m); e.position.copy(p).add(q).multiplyScalar(.5); e.quaternion.setFromUnitVectors(v(0, 1, 0), q.clone().sub(p).normalize()); return e; }
  teil(id, g, baue, o) { const t = new T.Group(); baue(t); this.gr[g].add(t); if (this.flug && g === 3 && !o?.huelle) t.rotation.y = 2.72;          /* im Flug schaut die Kamera von der anderen Seite: aufgeschnittene Kapsel dorthin */ this.G.teil(id, t, o); return t; }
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
    const roehren = bild(64, 4, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 255 * Math.abs(sin(x / w * PI)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 1, h); } }, 120, 1); S.duese.bumpMap = roehren; S.duese.bumpScale = .8;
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
    this.teil('rohre', 0, t => { for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
      const P = (x, y, z) => this.amTriebwerk(i, x, y, z), e = P(2.12, s * .5, 4.6), r = hypot(e.x, e.z), k = min(1, 4.1 / r), o = v(e.x * k, 0, e.z * k), u = boden(hypot(o.x, o.z)); o.y = u + .12;
      const c = kurve([o, v(o.x, u - .5, o.z), v(mix(o.x, e.x, .5), mix(u, 5.1, .6), mix(o.z, e.z, .5)), v(e.x, 5.1, e.z), P(2.12, s * .5, 4.1), P(2.0, s * .42, 3.72), P(1.68, s * .18, 3.64)]); rohr(t, c, .15); this.wege.kerosin.push(c); bund(t, v(o.x, u - .02, o.z), hoch, .21, .1); bund(t, P(2.12, s * .5, 4.6), hoch, .2, .08);
    } });
    this.kopf(kurve, bund, hoch);
  }
  // Was im Raketenstart über dem Hitzeschutz verborgen bleibt: Kopf der Brennkammer mit Gelenk, Druckrohre von der Pumpe in den Kopf, Verlängerung der Schwenkzylinder
  kopf(kurve, bund, hoch) {
    const S = this.st; this.teil(this.flug ? 'kopf' : 'f1', 0, t => { for (let i = 0; i < 5; i++) {
      const P = (x, y, z) => this.amTriebwerk(i, x, y, z), m = P(0, 0, 0), g = this.netz(t, dreh([[.632, 4.1], [.69, 4.14], [.69, 4.34], [.65, 4.38], [.65, 4.6], [.6, 4.74], [.46, 4.9], [.28, 4.99], [.2, 5.02], [.2, 5.12], [.3, 5.14], [.3, 5.24], [.17, 5.28], [.17, 6], [.42, 6.02], [.42, 6.1]], 40), S.stahl); g.position.set(m.x, 0, m.z);
      for (const s of [-1, 1]) for (const [q, r] of [[[[.64, .97, 4.2], [.64, .97, 4.36], [.6, .9, 4.49], [.36, .54, 4.5]], .115], [[[.93, .68, 4.3], [.93, .68, 4.55], [.84, .61, 4.72], [.36, .26, 4.74]], .125]]) { this.netz(t, new T.TubeGeometry(kurve(q.map(([x, y, z]) => P(x, s * y, z))), 20, r, 14), S.rohr); const [x, y, z] = q[0]; bund(t, P(x, s * y, z + .06), hoch, r + .05, .06); }
      for (const s of [-1, 1]) { const w = .75 * PI * s, A = k => P((1.24 + .62 * k) * cos(w), (1.24 + .62 * k) * sin(w), 2.92 + 1.53 * k), a = A(.86), b = A(1.97); this.stab(t, a.toArray(), b.toArray(), .075, S.helium, .075, 16); const k = this.netz(t, new T.SphereGeometry(.16, 16, 12), S.stahl); k.position.copy(b); }
    } });
  }
  // Das fein modellierte F-1 fünfmal. Die Eckpunktfarben tragen die Schatten in den Fugen
  motoren(t) {
    const m = (color, roughness, metalness, side = T.FrontSide) => std({ color, roughness, metalness, side, vertexColors: true }), F = { ext: m('#8f8c86', .4, .85, T.DoubleSide), bellin: m('#4a4643', .75, .3, T.DoubleSide), tube: m('#a8a49d', .36, .85), mani: m('#a5a29b', .36, .85), rod: m('#b8b5ae', .3, .9), duct: m('#b9b6af', .34, .85), blank: m('#e2e2e0', .18, .95), boot: m('#a9a8a2', .8, .05, T.DoubleSide), rahmen: m('#8d908f', .5, .6) };
    const lage = [0, 1, 2, 3, 4].map(i => { const p = this.amTriebwerk(i, 0, 0, 0); return new T.Matrix4().makeRotationY(i ? G45 + (i - 1) * PI / 2 + G45 : 0).setPosition(p); });
    for (const { stoff, geometrie, lage: eigen } of this.f1) { const e = new T.InstancedMesh(geometrie, F[stoff] || F.mani, 5); lage.forEach((l, i) => e.setMatrixAt(i, l.clone().multiply(eigen))); t.add(e); }
  }
  stufe1() {
    const S = this.st, orte = [[0, 0], ...[0, 1, 2, 3].map(i => [4.62 * cos(G45 + i * PI / 2), 4.62 * sin(G45 + i * PI / 2)])]; if (!this.flug) this.teil('f1', 0, t => { if (this.f1) this.motoren(t); else for (const [x, z] of orte) this.triebwerk(t, x, z, 0, 1, true); });
    this.teil('schub', 0, t => { for (const y of [6.1, 7.1]) { for (const w of [G45, -G45]) { const e = this.netz(t, new T.BoxGeometry(9.8, .3, .5), S.gruen, 0, y, 0); e.rotation.y = w; } const e = this.netz(t, new T.TorusGeometry(4.85, .14, 8, 72), S.gruen, 0, y, 0); e.rotation.x = PI / 2; } for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, b = a + PI / 12; this.stab(t, [4.85 * cos(a), 6.1, 4.85 * sin(a)], [4.85 * cos(b), 7.1, 4.85 * sin(b)], .07, S.gruen); } for (const [x, z] of orte) for (let i = 0; i < 4; i++) { const a = i * PI / 2; this.stab(t, [x + .25 * cos(a), 5.7, z + .25 * sin(a)], [x * .93 + .8 * cos(a), 7.1, z * .93 + .8 * sin(a)], .1, S.gruen); } });
    this.fass('kerosin', 0, tank(4.9, 11.3, 16.9, 3.5, 3.5), FARBE.kerosin, [11.4, 12.8, 14.2, 15.6, 16.8].map(y => [4.86, y]));
    this.leitungen();
    this.fass('sauer1', 0, tank(4.9, 25.9, 38.1, 3.4, 3.4), FARBE.sauer, [26, 28, 30, 32, 34, 36, 38].map(y => [4.86, y]));
    this.teil('helium', 0, t => { for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .2, x = 3.9 * cos(a), z = 3.9 * sin(a); this.netz(t, new T.CapsuleGeometry(.28, 5.4, 8, 20), S.helium, x, 31.5, z); for (const y of [29.6, 33.4]) this.stab(t, [x, y, z], [4.85 * cos(a), y, 4.85 * sin(a)], .07, S.alu); const A = (r, y) => v(r * cos(a), y, r * sin(a)); this.zulauf(t, [A(3.9, 28.52), A(3.95, 28), A(4.5, 27.5), A(4.97, 27.1), A(4.97, 26), A(4.97, 21.9), A(4.6, 21.2), A(3.2, 20.5), A(3, 19.72)], .06); } });
  }
  // J-2: 3,4 m hoch, Düse gut 2 m weit. Auf der einen Seite die Pumpe für Wasserstoff, gegenüber die für Sauerstoff. w: Richtung der Wasserstoffpumpe. Ergebnis: Eingänge der Pumpen
  j2(o, x, y, z, w) {
    const S = this.st, g = new T.Group(); g.position.set(x, y, z); g.rotation.y = -w; o.add(g); const p = [[1.02, 0], [.985, .25], [.89, .62], [.75, 1], [.57, 1.38], [.37, 1.74], [.215, 1.97], [.2, 2.06], [.25, 2.22], [.25, 2.5]], ring = (r, y, d, m = S.stahl) => { const e = this.netz(g, new T.TorusGeometry(r, d, 10, 48), m, 0, y, 0); e.rotation.x = PI / 2; };
    this.netz(g, dreh(p, 56), S.duese); this.netz(g, dreh(p.map(([r, h]) => [r - .025, h + .005]), 40), S.innen); ring(1.03, .02, .025); for (const [r, h] of [[.945, .43], [.83, .8], [.655, 1.2], [.47, 1.56]]) ring(r + .012, h, .016); ring(.8, .98, .075, S.rohr); ring(.6, 1.42, .085, S.rohr);
    this.netz(g, dreh([[.25, 2.48], [.36, 2.5], [.36, 2.6], [.31, 2.63], [.27, 2.76], [.14, 2.84], [.09, 2.86], [.09, 2.94], [.17, 2.95], [.17, 3.02], [.08, 3.05], [.08, 3.2], [.2, 3.21], [.2, 3.26]], 36), S.stahl);
    const pumpe = (X, r, a, b) => { const h = b - a; this.netz(g, dreh([[0, a], [r * .75, a], [r * .75, a + h * .1], [r, a + h * .12], [r, a + h * .3], [r * .7, a + h * .34], [r * .7, a + h * .46], [r * 1.25, a + h * .5], [r * 1.25, a + h * .7], [r * .8, a + h * .76], [r * .66, a + h * .9], [r * .86, a + h * .92], [r * .86, b], [0, b]], 32), S.stahl, X, 0, 0); }; pumpe(.66, .2, 1.72, 2.86); pumpe(-.64, .18, 1.84, 2.7);
    const rohr = (q, r, m = S.rohr) => this.netz(g, new T.TubeGeometry(new T.CatmullRomCurve3(q.map(a => v(...a)), false, 'centripetal'), 26, r, 12), m);
    rohr([[.66, 2.38, .18], [.62, 2.2, .42], [.6, 1.8, .52], [.58, 1.2, .56], [.56, 1, .57]], .075); rohr([[-.64, 2.38, .14], [-.5, 2.46, .34], [-.3, 2.66, .26], [-.16, 2.74, .1]], .07);          // Wasserstoff kühlt zuerst die Düse, Sauerstoff geht oben hinein
    rohr([[.66, 1.8, -.12], [.5, 1.72, -.46], [.1, 1.68, -.66], [-.36, 1.76, -.52], [-.62, 1.92, -.12]], .085, S.duese); rohr([[-.62, 1.88, .08], [-.66, 1.66, .2], [-.58, 1.46, .16]], .085, S.duese);          // Heißes Gas treibt erst die eine, dann die andere Turbine und strömt in die Düse
    for (const s of [-1, 1]) this.stab(g, [.42 * s, 2.0, -.42], [.62 * s, 3.2, -.62], .045, S.helium, .045, 12); this.netz(g, new T.SphereGeometry(.2, 20, 14), S.helium, .1, 2.1, .56); this.stab(g, [.1, 2.1, .2], [.1, 2.1, .56], .04, S.alu);
    g.updateMatrix(); return { wasser: v(.66, 2.86, 0).applyMatrix4(g.matrix), sauer: v(-.64, 2.7, 0).applyMatrix4(g.matrix) };
  }
  zulauf(t, punkte, r) { const e = this.netz(t, new T.TubeGeometry(new T.CatmullRomCurve3(punkte, false, 'centripetal'), 48, r, 16), this.st.rohr); e.userData.nebenbei = true; for (const i of [0, -1]) { const p = punkte.at(i), f = this.netz(t, new T.CylinderGeometry(r + .05, r + .05, .07, 24), this.st.stahl); f.position.copy(p); f.userData.nebenbei = true; } }
  // Fünf J-2 mit Zuläufen: Sauerstoff kommt aus dem Tank direkt darüber, Wasserstoff in fünf Rohren außen am Sauerstofftank vorbei
  motoren2(t, orte) {
    const winkel = [81, 9, 297, 225, 153]; orte.forEach(([x, z], i) => {
      const a = -winkel[i] * PI / 180, e = this.j2(t, x, 42.4, z, i ? Math.atan2(z, x) : a), s = e.sauer, w = e.wasser, d = min(4.2, hypot(s.x, s.z)), u = 49.9 - 3.2 * sqrt(1 - (d / 4.92) ** 2); this.zulauf(t, [v(s.x, u + .08, s.z), v(s.x, u - .25, s.z), v(s.x, s.y + .3, s.z), s], .13);
      const A = (r, y) => v(r * cos(a), y, r * sin(a)); this.zulauf(t, [A(4.85, 50.75), A(5.2, 50.6), A(5.25, 50.1), A(5.25, 47.2), A(4.95, 46.2), A(4.3, 45.72), v(mix(4.3 * cos(a), w.x, .6), 45.62, mix(4.3 * sin(a), w.z, .6)), v(w.x, 45.55, w.z), w], .12);
    });
  }
  motor3(t) { const e = this.j2(t, 0, 68.2, 0, .6), s = e.sauer, w = e.wasser, c = cos(.6), q = sin(.6), A = (r, y) => v(r * c, y, r * q); this.zulauf(t, [v(s.x * 1.4, 71.63, s.z * 1.4), v(s.x * 1.3, 71.35, s.z * 1.3), s], .11); this.zulauf(t, [A(3.12, 75.15), A(3.4, 75), A(3.46, 74.6), A(3.46, 72.7), A(3.15, 71.75), A(2.3, 71.35), A(1, 71.4), A(.68, 71.3), w], .11); }
  // ---------- Zweite Stufe ----------
  stufe2() {
    const S = this.st, R = 4.92, orte = [[0, 0], ...[0, 1, 2, 3].map(i => [2.67 * cos(G45 + i * PI / 2), 2.67 * sin(G45 + i * PI / 2)])], b = 3.2; this.teil('j2a', 1, t => { this.motoren2(t, orte); this.netz(t, dreh([[3.5, 46.1], [R, 48.6]], 64), S.gruen); for (let i = 0; i < 4; i++) { const e = this.netz(t, new T.BoxGeometry(7.2, .3, .3), S.gruen, 0, 45.75, 0); e.rotation.y = i * G45; } });
    this.fass('sauer2', 1, tank(R, 49.9, 49.9, b, b - .06), FARBE.sauer, [[R - .03, 49.9], [R * .93, 48.75]]); this.teil('boden', 1, t => this.netz(t, dreh(Array.from({ length: 21 }, (_, i) => [R * sin(i / 20 * PI / 2), 49.95 + b * cos(i / 20 * PI / 2)])), S.stahl)); this.fass('wasser2', 1, tank(R, 50.05, 63.5, -b, 3.2), FARBE.wasser, [51.5, 53.9, 56.3, 58.7, 61.1, 63.4].map(y => [R - .03, y]));
  }
  // ---------- Dritte Stufe und Instrumentenring ----------
  stufe3() {
    const S = this.st, R = 3.2; this.teil('j2b', 2, t => { this.motor3(t); this.netz(t, dreh([[.75, 71.05], [2.2, 72.6]], 48), S.gruen); });
    this.fass('sauer3', 2, tank(R, 74.5, 74.5, 3, 1.85), FARBE.sauer, [[R - .03, 74.5]]);
    this.teil('wasser3', 2, t => { const prof = tank(R, 74.62, 81.7, -1.95, 2.95); this.netz(t, dreh(prof), this.fluessig(FARBE.wasser)).userData.fluessig = true; this.pegelflaeche(t, 'wasser3', prof, FARBE.wasser); for (const y of [76.2, 77.9, 79.6, 81.6]) this.netz(t, dreh([[R - .28, y - .02], [R - .02, y - .02], [R - .02, y + .02], [R - .28, y + .02]], 64), S.alu); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; this.stab(t, [2.75 * cos(a), 75.4, 2.75 * sin(a)], [3.18 * cos(a), 75.4, 3.18 * sin(a)], .04, S.alu); } for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; this.netz(t, new T.SphereGeometry(.32, 18, 12), S.helium, 2.75 * cos(a), 75.4, 2.75 * sin(a)); } });
    this.teil('ring', 2, t => { this.netz(t, dreh([[3.3, 84.81], [3.3, 85.7]], 96), S.alu); for (const y of [84.83, 85.68]) { const e = this.netz(t, new T.TorusGeometry(3.27, .06, 6, 96), S.stahl, 0, y, 0); e.rotation.x = PI / 2; } const farben = [S.dunkel, S.weiss, S.alu, S.gold, S.dunkel, S.gruen]; for (let i = 0; i < 24; i++) { if (i === 17) continue; const a = i / 24 * 2 * PI, h = .42 + .2 * ((i * 7) % 3) / 2, e = this.netz(t, new T.BoxGeometry(.34 + .12 * (i % 2), h, .56), farben[i % 6], 3.0 * cos(a), 85.25, 3.0 * sin(a)); e.rotation.y = -a; } for (const [y, d] of [[84.98, .03], [85.05, .022], [85.6, .025]]) { const e = this.netz(t, new T.TorusGeometry(3.17, d, 8, 96), S.dunkel, 0, y, 0); e.rotation.x = PI / 2; }
      const a = 17 / 24 * 2 * PI, x = 2.92 * cos(a), z = 2.92 * sin(a); this.netz(t, new T.SphereGeometry(.27, 28, 20), S.gold, x, 85.25, z); const g = this.netz(t, new T.TorusGeometry(.3, .035, 10, 40), S.stahl, x, 85.25, z); g.rotation.y = -a + PI / 2; this.stab(t, [x, 84.9, z], [x, 85, z], .16, S.alu); });          // die Kugel ist die Kreiselplattform
  }
  // ---------- Raumschiff ----------
  schiff() {
    const S = this.st, acht = (r, h) => { const g = new T.CylinderGeometry(r, r, h, 8); g.rotateY(PI / 8); return g; };
    this.teil('faehre', 3, t => {          // Unterteil in Goldfolie mit angeklappten Beinen, oben die Kabine
      const folie = std({ color: '#3b3a3d', metalness: .55, roughness: .5, flatShading: true }), kasten = (o, b, h, l, m, x, y, z, ry = 0, rx = 0) => { const e = this.netz(o, new T.BoxGeometry(b, h, l), m, x, y, z); e.rotation.set(rx, ry, 0, 'YXZ'); return e; };
      this.netz(t, acht(2.1, 1.5), S.gold, 0, 87.75, 0); for (const [y, h] of [[88.52, .06], [86.98, .06]]) this.netz(t, acht(2.13, h), S.silber, 0, y, 0); for (let i = 0; i < 4; i++) { const a = G45 + i * PI / 2; kasten(t, .92, 1.1, .03, i % 2 ? folie : S.silber, 1.955 * sin(a), 87.75, 1.955 * cos(a), a); }
      this.netz(t, dreh([[.78, 85.9], [.74, 86.05], [.58, 86.4], [.36, 86.75], [.2, 86.98]], 40), S.duese); this.netz(t, dreh([[.75, 85.91], [.55, 86.4], [.17, 86.98]], 40), S.innen);
      for (let i = 0; i < 4; i++) { const a = i * PI / 2, c = cos(a), q = sin(a); this.stab(t, [2.02 * c, 88.42, 2.02 * q], [2.4 * c, 87.1, 2.4 * q], .1, S.gold, .1, 16); this.stab(t, [2.4 * c, 87.1, 2.4 * q], [2.5 * c, 86.22, 2.5 * q], .065, S.silber, .065, 14); for (const w of [-.4, .4]) { this.stab(t, [2 * cos(a + w), 87.05, 2 * sin(a + w)], [2.44 * c, 86.75, 2.44 * q], .045, S.gold); this.stab(t, [2 * cos(a + w), 88.3, 2 * sin(a + w)], [2.38 * c, 87.2, 2.38 * q], .03, S.gold); }
        this.netz(t, dreh([[0, 0], [.34, .01], [.46, .07], [.46, .09], [.32, .04], [0, .05]], 32), S.gold, 2.5 * c, 86.12, 2.5 * q); }
      for (const x of [-.2, .2]) this.stab(t, [x, 88.3, 2.16], [x, 86.6, 2.56], .018, S.stahl); for (let i = 0; i < 8; i++) { const k = i / 7; this.stab(t, [-.2, mix(88.25, 86.65, k), mix(2.17, 2.55, k)], [.2, mix(88.25, 86.65, k), mix(2.17, 2.55, k)], .014, S.stahl); } kasten(t, .8, .04, .75, S.silber, 0, 88.62, 1.75);          // Leiter und kleine Plattform vor der Luke
      // Kabine: Zylinder quer, vorn schräg abgeflacht, zwei dreieckige Fenster, Luke
      const k = this.netz(t, new T.CylinderGeometry(1.12, 1.12, 1.7, 20), S.silber, 0, 89.8, .12); k.rotation.x = PI / 2; const f = new T.Shape([[-1.02, .2], [-.72, .78], [-.3, 1.02], [.3, 1.02], [.72, .78], [1.02, .2], [.62, -.12], [.5, -1.02], [-.5, -1.02], [-.62, -.12]].map(q => new T.Vector2(...q))); this.netz(t, new T.ExtrudeGeometry(f, { depth: .2, bevelEnabled: true, bevelSize: .06, bevelThickness: .08, bevelSegments: 2 }), S.silber, 0, 89.8, .98);
      for (const q of [-1, 1]) { const w = new T.Shape([[q * .2, .1], [q * .72, .42], [q * .26, .56]].map(p => new T.Vector2(...p))), r = new T.Shape([[q * .15, .05], [q * .8, .44], [q * .22, .62]].map(p => new T.Vector2(...p))); this.netz(t, new T.ShapeGeometry(r), folie, 0, 89.86, 1.268); this.netz(t, new T.ShapeGeometry(w), std({ color: '#0c1220', roughness: .08, metalness: .4, side: T.DoubleSide }), 0, 89.86, 1.275); } kasten(t, .72, .74, .03, folie, 0, 89.18, 1.27); kasten(t, .62, .64, .04, S.silber, 0, 89.18, 1.275); this.netz(t, new T.SphereGeometry(.045, 12, 8), S.stahl, .2, 89.18, 1.31);
      kasten(t, 2.3, 1.75, 1.05, S.silber, 0, 89.72, -.75); kasten(t, 1.7, 1.3, .5, folie, 0, 89.7, -1.5); for (let i = 0; i < 5; i++) kasten(t, 1.6, .02, .52, S.alu, 0, 89.2 + i * .24, -1.52);
      for (const q of [-1, 1]) { this.netz(t, new T.SphereGeometry(.62, 24, 16), S.gold, q * 1.42, 89.5, -.35); for (const z of [-1.3, 1.25]) { this.stab(t, [q * 1.02, 89.55, z * .62], [q * 1.72, 89.72, z], .035, S.silber); this.stab(t, [q * 1.02, 89.95, z * .62], [q * 1.72, 89.76, z], .03, S.silber); kasten(t, .2, .26, .2, S.silber, q * 1.75, 89.74, z);
        for (const [x, y, w] of [[0, 1, 0], [0, -1, 0], [q, 0, 0], [0, 0, Math.sign(z)]]) { const d = this.netz(t, new T.CylinderGeometry(.03, .075, .2, 16, 1, true), S.duese, q * 1.75 + x * .2, 89.74 + y * .23, z + w * .2); d.quaternion.setFromUnitVectors(v(0, 1, 0), v(-x, -y, -w)); } } }          // Treibstoffkugeln, vier Gruppen kleiner Steuerdüsen
      this.netz(t, dreh([[.42, 90.7], [.42, 91.2], [.46, 91.22], [.46, 91.3], [.38, 91.32], [0, 91.33]], 32), S.silber, 0, 0, -.1); this.stab(t, [.7, 90.5, .75], [.7, 91, .85], .05, S.silber); const r = this.netz(t, dreh([[.36, .16], [.26, .07], [.12, .015], [0, 0]], 28), S.weiss, .7, 91.02, .9); r.rotation.x = 1.1; this.stab(t, [-.85, 90.4, -.6], [-.95, 91.25, -.6], .02, S.stahl); });
    this.teil('modul', 3, t => {
      this.netz(t, dreh([[1.2, 91.75], [1.17, 91.95], [1.02, 92.5], [.84, 93], [.62, 93.45], [.42, 93.75], [.24, 93.98], [.2, 94.08], [.27, 94.2], [.27, 94.42]], 56), std({ color: '#5a5552', metalness: .8, roughness: .42, side: T.DoubleSide })); for (const [r, y] of [[1.19, 91.78], [.85, 93], [.5, 93.65]]) { const e = this.netz(t, new T.TorusGeometry(r, .022, 8, 56), S.stahl, 0, y, 0); e.rotation.x = PI / 2; }
      for (const y of [94.4, 98.6]) this.netz(t, new T.CylinderGeometry(1.86, 1.86, .08, 64), S.alu, 0, y, 0); this.netz(t, new T.CylinderGeometry(.56, .56, .06, 32), S.stahl, 0, 94.32, 0);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI, e = this.netz(t, new T.BoxGeometry(1.22, 4.1, .04), S.alu, 1.2 * cos(a), 96.48, 1.2 * sin(a)); e.rotation.y = -a; }
      // Sechs Fächer: in vieren große Treibstofftanks, in einem Brennstoffzellen mit Sauerstoff und Wasserstoff, eines fast leer. In der Mitte zwei Heliumkugeln
      const ort = (i, r, dx = 0) => { const a = (i + .5) / 6 * 2 * PI; return [r * cos(a) - dx * sin(a), r * sin(a) + dx * cos(a)]; };
      for (const [i, r, m] of [[2, .56, S.gruen], [3, .5, S.gruen], [5, .56, S.helium], [0, .5, S.helium]]) { const [x, z] = ort(i, 1.21); this.netz(t, new T.CapsuleGeometry(r, 3.9 - 2 * r, 10, 32), m, x, 96.5, z); for (const y of [95.3, 97.7]) { const e = this.netz(t, new T.TorusGeometry(r + .012, .022, 6, 40), S.alu, x, y, z); e.rotation.x = PI / 2; } const e = this.netz(t, new T.TubeGeometry(new T.CatmullRomCurve3([v(x, 94.6, z), v(x * .9, 94.22, z * .9), v(x * .5, 94.12, z * .5), v(x * .16, 94.3, z * .16)]), 20, .045, 10), S.rohr); e.userData.nebenbei = true; }
      for (const y of [95.55, 97.25]) this.netz(t, new T.SphereGeometry(.5, 28, 18), S.gold, 0, y, 0); this.stab(t, [0, 94.4, 0], [0, 98.55, 0], .05, S.rohr);
      for (const d of [-.36, 0, .36]) { const [x, z] = ort(1, d ? 1.18 : 1.5, d); this.netz(t, dreh([[0, 97.55], [.2, 97.55], [.2, 97.95], [.24, 97.98], [.24, 98.2], [.15, 98.34], [0, 98.36]], 24), S.weiss, x, 0, z); } for (const d of [-.34, .34]) { const [x, z] = ort(1, 1.28, d); this.netz(t, new T.SphereGeometry(.32, 24, 16), S.stahl, x, 96.95, z); } for (const y of [96.15, 95.2]) { const [x, z] = ort(1, 1.28); this.netz(t, new T.SphereGeometry(.4, 24, 16), S.helium, x, y, z); }
      { const [x, z] = ort(1, 1.02); this.stab(t, [x, 95, z], [x, 97.7, z], .03, S.rohr); }
      for (let i = 0; i < 4; i++) { const a = G45 + i * PI / 2, g = new T.Group(); g.position.set(2 * cos(a), 97.2, 2 * sin(a)); g.rotation.y = -a; t.add(g); this.netz(g, new T.BoxGeometry(.1, .5, .3), S.weiss); for (const [y, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const d = this.netz(g, new T.CylinderGeometry(.035, .085, .22, 16, 1, true), S.duese, .13, y * .3, z * .24); d.rotation.x = y ? (y > 0 ? PI : 0) : -z * PI / 2; } }
    });
    this.teil('kapsel', 3, t => {          // vorn aufgeschnitten: drei Liegen, drei Menschen, davor das Armaturenbrett
      const auf = .95, offen = q => new T.LatheGeometry(q.map(a => new T.Vector2(...a)), 48, auf, 2 * PI - 2 * auf); this.netz(t, dreh([[0, 98.72], [1.2, 98.76], [1.8, 98.95], [1.85, 99.08], [1.82, 99.16]], 64), S.dunkel);
      this.netz(t, offen([[1.84, 99.14], [1.0, 100.42], [.55, 101.25], [.42, 101.85]]), S.silber); this.netz(t, offen([[1.66, 99.17], [.92, 100.32], [.48, 101.15], [.4, 101.85]]), S.weiss); this.netz(t, dreh([[.42, 101.83], [.44, 101.86], [.4, 101.93], [0, 101.95]], 32), S.stahl);
      for (const w of [auf, -auf]) { const f = new T.Shape([[1.84, 99.14], [1.0, 100.42], [.55, 101.25], [.42, 101.85], [.4, 101.85], [.48, 101.15], [.92, 100.32], [1.66, 99.17]].map(q => new T.Vector2(...q))), e = this.netz(t, new T.ShapeGeometry(f), std({ color: '#d8b46a', roughness: .8, side: T.DoubleSide })); e.rotation.y = w - PI / 2; }          // Schnittkante der Isolierung
      this.netz(t, dreh([[0, 99.18], [1.62, 99.18]], 48), S.alu); const anzug = std({ color: '#f1f1ee', roughness: .75 }), sitz = std({ color: '#5b6472', roughness: .7 });
      for (const x of [-.58, 0, .58]) { const g = new T.Group(); g.position.set(x, 99.42, .12); g.rotation.y = PI; t.add(g); const K = (r, l, y, z, w, m = anzug, dx = 0) => { const e = this.netz(g, new T.CapsuleGeometry(r, l, 6, 14), m, dx, y, z); e.rotation.x = w; return e; };          // liegen auf dem Rücken, Knie angewinkelt, Kopf nach vorn
        const l = this.netz(g, new T.BoxGeometry(.5, .05, 1.0), sitz, 0, -.03, -.22); l.rotation.x = .06; const u = this.netz(g, new T.BoxGeometry(.46, .05, .5), sitz, 0, .2, .4); u.rotation.x = -1.05; for (const q of [-.2, .2]) this.stab(g, [q, -.24, -.4], [q, -.05, -.4], .018, S.alu); for (const q of [-.2, .2]) this.stab(g, [q, -.24, .22], [q, -.03, .22], .018, S.alu);
        K(.15, .34, .13, -.16, PI / 2); this.netz(g, new T.SphereGeometry(.145, 20, 14), anzug, 0, .15, -.55); const vis = this.netz(g, new T.SphereGeometry(.12, 18, 12), S.gold, 0, .2, -.55); vis.scale.set(1, .85, 1); for (const q of [-1, 1]) { K(.072, .34, .3, .27, .5, anzug, q * .1); K(.06, .3, .36, .52, -.75, anzug, q * .1); K(.05, .42, .17, -.12, PI / 2 - .25, anzug, q * .21); } }
      const brett = this.netz(t, new T.BoxGeometry(1.5, .06, .5), sitz, 0, 100.42, .02); brett.rotation.x = -.3; const lampen = this.viele(t, new T.BoxGeometry(.05, .02, .05), std({ color: '#ffd98a', emissive: '#ffb84a', emissiveIntensity: 1.2 }), Array.from({ length: 40 }, (_, i) => [-.66 + (i % 10) * .147, 100.47 + (i / 10 | 0) * .031, .17 - (i / 10 | 0) * .1])); lampen.position.set(0, 0, 0);
    });
    this.teil('turm', 3, t => { const E = [0, 1, 2, 3].map(i => G45 + i * PI / 2), P = (a, k) => [cos(a) * mix(.62, .4, k), mix(101.7, 104.7, k), sin(a) * mix(.62, .4, k)]; for (let i = 0; i < 4; i++) { this.stab(t, P(E[i], 0), P(E[i], 1), .06, S.stahl); for (const k of [.33, .66, 1]) this.stab(t, P(E[i], k), P(E[(i + 1) % 4], k), .035, S.stahl); for (const k of [0, .33, .66]) this.stab(t, P(E[i], k), P(E[(i + 1) % 4], k + .33), .03, S.stahl); this.stab(t, [.3 * cos(E[i]), 105, .3 * sin(E[i])], [.78 * cos(E[i]), 104.35, .78 * sin(E[i])], .19, S.dunkel, .1); } this.netz(t, dreh([[0, 104.65], [.58, 104.65], [.5, 104.85], [.34, 105.25], [.335, 109.2], [.3, 109.5], [.25, 109.95], [.15, 110.35], [0, 110.65]], 32), S.weiss); });
  }
}
