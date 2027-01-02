// Der Motor von der Seite „Feuer im Motor“ im echten Maßstab: Kolben, Pleuel, Kurbelwelle, Ventile und Nockenwellen kommen aus deren teile.js (hier motorteile.js), die Rechnung aus deren physik.js (hier viertakt.js).
// Er liegt quer im Auto. Vorn ist er aufgeschnitten, damit man hineinsehen kann.
import * as T from '../saturn-v/lib/three.module.min.js';
import * as B from './motorteile.js';
import * as P from './viertakt.js';
const { sin, cos, asin, PI, round } = Math, G = PI / 180, N = B.NEIGUNG, SITZ = [.53, 5.47], NOCKE = 3, X = i => (1.5 - i) * P.ABSTAND;
export const EINS = .0415, ORT = [1.56, .375, .155];                               // 1 Einheit = halbe Bohrung, Mitte der Kurbelwelle im Auto
// Die Mantelfläche des Kolbens zeigt in motorteile.js nach innen, hier nach außen drehen
const wenden = g => { const q = g.children[0].geometry, i = q.index.array; for (let k = 0; k < i.length; k += 3) [i[k + 1], i[k + 2]] = [i[k + 2], i[k + 1]]; const n = q.attributes.normal.array; for (let k = 0; k < n.length; k++) n[k] *= -1; return g; };
export function baueMotor(um, st0, buendeln) {
  const st = { ...st0, schnitt: st0.schnittfl, schmiede: st0.stahl, blank: st0.stahl, ring: st0.dunkel, graphit: st0.dunkel, bronze: st0.kupfer, kolben: st0.alu, feder: st0.stahl, schwarz: st0.dunkel, carbon: st0.lack };
  const g = new T.Group(); g.position.set(...ORT); g.rotation.y = -PI / 2; g.scale.set(EINS, EINS, -EINS); um.add(g);      // Längsachse des Motors zeigt quer zum Auto, die offene Seite nach vorn
  const m = (geo, mat, x = 0, y = 0, z = 0, o = g) => { const e = new T.Mesh(geo, Array.isArray(mat) ? mat[0] : mat); e.position.set(x, y, z); o.add(e); return e; }, lose = (o = g) => { const q = new T.Group(); q.userData.lose = true; o.add(q); return q; };
  const a = -4.75, b = 4.75, zyl = [], kurbel = lose(), wellen = [];
  const feder = B.feder(.78), nase = new T.ExtrudeGeometry(new T.Shape(B.nocken(P.DAUER, .3).filter((_, i) => i % 3 < 1).map(p => new T.Vector2(...p))), { depth: .2, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1, bevelOffset: -.015 }).translate(0, 0, -.1).rotateY(PI / 2);
  for (let i = 0; i < 4; i++) {
    const z = { i, kolben: lose(), pleuel: lose(), ventile: [] }; zyl.push(z); z.kolben.add(wenden(B.kolben(st, m))); z.pleuel.add(B.pleuel(st, m, P.PLEUEL)); z.kolben.position.x = z.pleuel.position.x = X(i); buendeln(z.kolben); buendeln(z.pleuel);
    const k = B.kroepfung(st, m, P.KURBEL, P.ABSTAND).g; k.position.x = X(i); k.rotation.x = -P.VERSATZ[i] * G; kurbel.add(k);
    for (const s of [1, -1]) { const kipp = new T.Group(); kipp.position.set(X(i), SITZ[1], s * SITZ[0]); kipp.rotation.x = s * N; g.add(kipp); const v = lose(kipp), f = lose(kipp); f.position.y = 1.66; for (const x of [-.44, .44]) { const e = B.ventil(st, m, s > 0 ? st.stahl : st.heiss); e.position.x = x; v.add(e); m(feder, st.feder, x, 0, 0, f); } buendeln(v); buendeln(f); z.ventile.push({ v, f, aus: s < 0 }); }
    const gas = z.gas = m(new T.CylinderGeometry(.95, .95, 1, 32), st0.glut.clone(), X(i), 5, 0); gas.userData.fluessig = gas.userData.lose = true; gas.castShadow = false;
    const kz = new T.Group(); kz.position.set(X(i), P.DACH, 0); g.add(kz); m(new T.CylinderGeometry(.1, .1, 1.1, 14), st0.weiss, 0, .8, 0, kz); m(new T.CylinderGeometry(.13, .13, 1.3, 14), st.dunkel, 0, 2, 0, kz); m(new T.BoxGeometry(.5, .28, .42), st.dunkel, 0, 2.75, 0, kz);      // Zündkerze
  }
  // Schwungrad und Kettenrad gehören zur Kurbelwelle
  const zahn = (r, n, d) => B.zahnrad(r, n, d); m(new T.CylinderGeometry(1.8, 1.8, .24, 72).rotateZ(PI / 2), st.stahl, -5.05, 0, 0, kurbel); m(new T.CylinderGeometry(.42, .42, .6, 24).rotateZ(PI / 2), st.stahl, -4.95, 0, 0, kurbel); m(zahn(.62, 20, .14), st.stahl, 4.72, 0, 0, kurbel); buendeln(kurbel);
  for (const s of [1, -1]) { const w = lose(); w.position.set(0, SITZ[1] + NOCKE * cos(N), s * (SITZ[0] + NOCKE * sin(N))); w.rotation.order = 'XYZ'; const d = lose(w); m(new T.CylinderGeometry(.19, .19, 9.6, 24).rotateZ(PI / 2), st.stahl, 0, 0, 0, d); for (let i = 0; i < 4; i++) { const e = new T.Group(); e.position.x = X(i); e.rotation.x = -P.VERSATZ[i] / 2 * G; d.add(e); for (const x of [-.44, .44]) m(nase, st.stahl, x, 0, 0, e); } m(zahn(1.2, 40, .14), st.guss, 4.72, 0, 0, d); w.rotation.x = s * N; buendeln(d); wellen.push({ d, aus: s < 0 }); }
  // Block, Kopf, Ölwanne, Haube: wie auf der Motorseite in der Mitte der Zylinder aufgeschnitten
  const f = new T.Shape(); f.moveTo(a, -1.75); f.lineTo(b, -1.75); f.lineTo(b, 0); for (let i = 0; i < 4; i++) { f.lineTo(X(i) + 1.09, 0); f.absarc(X(i), 0, 1.09, 0, PI, true); } f.lineTo(a, 0); f.closePath(); m(new T.ExtrudeGeometry(f, { depth: 3.33, bevelEnabled: false, curveSegments: 24 }).rotateX(-PI / 2).scale(1, 1, -1).translate(0, 1.9, 0), st0.block); for (let i = 0; i < 4; i++) m(new T.CylinderGeometry(1.045, 1.045, 3.4, 40, 1, true, PI / 2, PI), st0.lauf, X(i), 3.53, 0);
  const S = p => p.map(([z, y]) => [-z, y]), schnitt = (p, mat) => m(B.schnitt(p, a, b), mat); m(new T.BoxGeometry(9.5, .05, 1.78), st.kupfer, 0, 5.25, -.9); m(new T.BoxGeometry(9.2, .2, 2.9), st0.oel, 0, -1.68, .05);
  schnitt([[-1.75, 1.9], [-1.9, 1.6], [-1.9, -1.4], [-1.6, -1.75], [1.5, -1.75], [1.5, -1.9], [-1.7, -1.9], [-2.05, -1.5], [-2.05, 1.7], [-1.9, 2.1], [-1.75, 2.1]], st.guss); m(new T.BoxGeometry(9.5, .3, 3.2), st.dunkel, 0, -2.04, -.1); for (let i = 1; i < 4; i++) m(new T.BoxGeometry(.3, 2.4, 1.6), st.guss, (2 - i) * P.ABSTAND, .7, -1.12);
  schnitt(S([[.17, 5.62], ...B.bogen([.2, 5.6], [.42, 6.62], [2, 6.86]), [2, 7.05], [.17, 7.05]]), st.alu); schnitt(S([[.88, 5.32], [1, 5.27], [2, 5.27], ...B.bogen([2, 6.2], [1.18, 6.12], [.88, 5.32])]), st.alu); schnitt([[-2.1, 7.05], [-2.1, 8.6], [-1.7, 9.0], [-.25, 9.0], [-.25, 8.85], [-1.6, 8.85], [-1.95, 8.5], [-1.95, 7.05]], st.lack); for (let i = 0; i < 9; i++) m(new T.BoxGeometry(9.0, .05, .05), st0.chrom, 0, 9.02, -.45 - i * .14);
  // Steuerkette: treibt beide Nockenwellen mit halber Drehzahl
  const kz = SITZ[0] + NOCKE * sin(N), ky = SITZ[1] + NOCKE * cos(N), bahn = B.kettenbahn([[0, 0, .64], [kz, ky, 1.22], [-kz, ky, 1.22]], 0), n = round(bahn.L / .19), kette = new T.InstancedMesh(new T.BoxGeometry(.17, .085, .15), st.dunkel, n); kette.userData.lose = true; kette.frustumCulled = false; g.add(kette);
  const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), O = new T.Vector3(), I = new T.Vector3(1, 1, 1), farbe = new T.Color(), FARBEN = ['#5fb4ff', '#7fc4ff', '#ff7a1c', '#8d8f96'].map(c => new T.Color(c));
  const glieder = w => { for (let i = 0; i < n; i++) { const [z, y, c] = bahn.ort(i * bahn.L / n + w * G * .64); kette.setMatrixAt(i, M.compose(O.set(4.8, y, z), Q.setFromEuler(E.set(-c, 0, 0)), I)); } kette.instanceMatrix.needsUpdate = true; }; glieder(0);      // schon beim Bauen auf der Bahn, sonst kennt die Stückliste nur ein Glied
  return function stelle(w, feuer = 1) {                                          // w: Winkel der Kurbelwelle in Grad. Im Auto dreht sie oben nach vorn wie die Räder
    kurbel.rotation.x = w * G; for (const z of zyl) {
      const v = P.spiel(w, z.i), y = P.bolzen(v), t = P.takt(v), u = P.boden(v), k = (v % 180) / 180; z.kolben.position.y = z.pleuel.position.y = y; z.pleuel.rotation.x = -asin(P.KURBEL * sin(v * G) / P.PLEUEL);
      for (const q of z.ventile) { const l = P.hub(v, q.aus); q.v.position.y = -l; q.f.scale.y = 1 - l / .78; } z.gas.scale.y = Math.max(.02, P.DACH - .1 - u); z.gas.position.y = (P.DACH - .1 + u) / 2; const s = z.gas.material; farbe.copy(FARBEN[t]); s.color.copy(farbe); s.emissive.copy(farbe); s.emissiveIntensity = t === 2 ? 3.2 * (1 - k * .75) * feuer : .25; s.opacity = (t === 2 ? .92 - .45 * k : t === 1 ? .18 + .4 * k : t === 0 ? .22 : .5 - .3 * k) * feuer;
    }
    for (const q of wellen) q.d.rotation.x = (w - (q.aus ? 530 : 0) - P.DAUER / 2) / 2 * G + PI; glieder(w);
  };
}
