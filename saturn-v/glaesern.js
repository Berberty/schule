// Knopf „Gläsern“: das Innenleben der Rakete im laufenden Start. Wird erst beim ersten Antippen geladen (zusammen mit innen.js, glas.js, teile.js und buehne.js aus den
// Nachbarordnern saturn-v-innen und versuch-stil). Alles folgt allein aus der verbrauchten Masse, darum stimmt es auch, wenn der Zeitregler vor- oder zurückspringt.
import * as THREE from 'three';
import { M0 } from './physik.js';
import { Innenleben } from './innen.js';

// Erste Stufe: 1500 t Sauerstoff, 647 t Kerosin. Sauerstoff strömt mit 1789 kg/s je Triebwerk durch ein 17-Zoll-Rohr, Kerosin mit 788 kg/s durch zwei 12-Zoll-Rohre
const SAUER = 1500e3, KEROSIN = 647e3, GANZ = SAUER + KEROSIN, WEG = SAUER / GANZ / (5 * 1141 * Math.PI * .216 ** 2), WEGK = KEROSIN / GANZ / (10 * 810 * Math.PI * .1524 ** 2);
export const rest = m => { const k = Math.min(1, (M0 - m) / GANZ); return { k: 1 - k, sauer: SAUER * (1 - k), kerosin: KEROSIN * (1 - k) }; };
// Schilder neben der Rakete: Höhe über den Düsen, Name. Wird es eng, gewinnt das obere in dieser Liste
const SCHILDER = [[30, 'Sauerstoff'], [14, 'Kerosin'], [58, 'Wasserstoff'], [49.5, 'Sauerstoff'], [89, 'Mondfähre'], [100, 'Kapsel'], [79, 'Wasserstoff'], [74, 'Sauerstoff'], [96.4, 'Versorgungsmodul'], [85.2, 'Bordcomputer'], [2.6, 'Triebwerke']];
const v = new THREE.Vector3(), r = new THREE.Vector3();

export class Glasrakete {
  // rocket: die fliegende Gruppe. alt: Außenhaut und Eiskrusten der Seite, die dem Glas weichen
  constructor(rocket, haut, alt) {
    const I = this.I = new Innenleben(); I.baue(haut, true); this.alt = alt; this.k = -1; this.zeigt = false;
    for (const t of I.G.teile.values()) for (const n of t.netze) { n.castShadow = t.huelle; n.receiveShadow = false; }      // den Schatten wirft weiter die Hülle, innen soll es hell bleiben
    // Dünne gläserne Tankwände, damit man sieht, wie weit ein Tank schon leer ist
    for (const id of ['kerosin', 'sauer1']) I.teil('wand' + id, 0, t => I.netz(t, new THREE.LatheGeometry(I.tanks[id].prof.map(q => new THREE.Vector2(Math.max(0, q[0] + .04), q[1])), 64), new THREE.MeshStandardMaterial({ color: '#dfe8f5', roughness: .3, side: THREE.DoubleSide })), { huelle: true });
    this.stroeme(); I.welt.visible = false; rocket.add(I.welt);
    this.schilder = SCHILDER.map(([y, s]) => { const e = document.createElement('div'); e.className = 'lab tank'; e.textContent = s; e.hidden = true; document.body.append(e); return { y, e }; });
  }
  // Leuchtende Ringe, die auf den Rohren mit der wirklichen Strömung wandern
  stroeme() {
    const I = this.I, K = Math.PI / 4, orte = [[0, 0], ...[0, 1, 2, 3].map(i => [4.62 * Math.cos(K + i * 2 * K), 4.62 * Math.sin(K + i * 2 * K)])], P = (x, y, z) => new THREE.Vector3(x, y, z), kurve = q => new THREE.CatmullRomCurve3(q);
    const sauer = orte.map(([x, z]) => { const k = x ? .62 : 0, X = x * k, Z = z * k; return kurve([22.6, 19.5, 16, 12.5, 10, 8.35].map(y => P(X, y, Z)).concat(P(X * 1.05, 7.6, Z * 1.05), P(x + (x ? .5 : 1) * .6, 6.4, z), P(x + (x ? 0 : .95), 5, z))); });
    const kero = orte.flatMap(([x, z], i) => [-1, 1].map(s => { const w = i ? K + (i - 1) * 2 * K : 0, qx = -Math.sin(w) * s * .55, qz = Math.cos(w) * s * .55, k = x ? .8 : 0; return kurve([P(x * k + qx * 1.6, x ? 9.35 : 8.0, z * k + qz * 1.6), P(x * k + qx * 1.7, 7.4, z * k + qz * 1.7), P(x + qx * 1.6, 6.2, z + qz * 1.6), P(x + qx, 4.7, z + qz)]); }));
    I.teil('leitung', 0, t => { for (const c of kero) I.netz(t, new THREE.TubeGeometry(c, 24, .16, 12), I.st.rohr); });
    const ringe = (kurven, radius, farbe, weg, abstand) => {
      const n = Math.max(...kurven.map(c => Math.ceil(c.getLength() / abstand))), g = new THREE.CylinderGeometry(radius, radius, .55, 20, 1, true), m = new THREE.MeshBasicMaterial({ color: farbe, side: THREE.DoubleSide });
      const e = new THREE.InstancedMesh(g, m, n * kurven.length); e.frustumCulled = false; e.renderOrder = 1; I.gr[0].add(e);
      return { e, kurven, n, weg, abstand, lang: kurven.map(c => c.getLength()) };
    };
    this.ringe = [ringe(sauer, .335, new THREE.Color(.5, 1.5, 3.2), WEG, 2.4), ringe(kero, .19, new THREE.Color(3, 1.3, .2), WEGK, 1.6)];
  }
  fliesse(verbraucht) {
    const d = this.d ||= new THREE.Object3D(), hoch = new THREE.Vector3(0, 1, 0);
    for (const s of this.ringe) {
      const ab = (verbraucht * s.weg) % s.abstand; let i = 0;
      s.kurven.forEach((c, j) => { for (let a = 0; a < s.n; a++) { const x = (a * s.abstand + ab) / s.lang[j], da = x > 0 && x < 1; if (da) { c.getPointAt(x, d.position); c.getTangentAt(x, v); d.quaternion.setFromUnitVectors(hoch, v); d.scale.setScalar(Math.min(1, x * s.lang[j] / .5 + .01, (1 - x) * s.lang[j] / .5 + .01)); } else d.scale.setScalar(0); d.updateMatrix(); s.e.setMatrixAt(i++, d.matrix); } });
      s.e.instanceMatrix.needsUpdate = true;
    }
  }
  // Programme übersetzen, bevor zum ersten Mal gezeichnet wird, sonst stockt der Flug
  bereit(ren, ziel, scene, cam) { const vor = ren.getRenderTarget(); ren.setRenderTarget(ziel); const p = ren.compileAsync(this.I.welt, cam, scene); ren.setRenderTarget(vor); return p.catch(() => {}); }
  an(ja, sofort) { this.I.G.glas(ja, sofort); }
  // In jedem Bild, vor dem Zeichnen. m: Masse der Rakete in kg
  stand(m, dt) {
    const G = this.I.G; G.schritt(dt); const da = G.glasZiel > 0 || G.g > .01;
    if (da !== this.zeigt) { this.zeigt = da; this.I.welt.visible = da; for (const o of this.alt) o.visible = !da; }
    if (!da || m === this.m) return; this.m = m;
    const q = rest(m); for (const id of ['kerosin', 'sauer1']) this.I.fuelle(id, q.k); this.fliesse(M0 - m);
  }
  // seite: 1 rechts neben der Rakete, −1 links. unten: hier beginnt das Bedienfeld
  beschrifte(rocket, cam, W, H, seite, unten) {
    r.setFromMatrixColumn(cam.matrixWorld, 0); const belegt = [], oben = y => v.set(0, y, 0).applyMatrix4(rocket.matrixWorld).project(cam).y * H / 2, an = this.I.G.g > .5 && Math.abs(oben(105) - oben(0)) > 130;      // aus der Ferne wäre es nur ein Gedränge
    for (const { y, e } of this.schilder) {
      let zu = !an; if (an) {
        v.set(0, y, 0).applyMatrix4(rocket.matrixWorld).addScaledVector(r, seite * (y > 86 ? 3.4 : y > 73 ? 4.2 : 6)).project(cam); const x = (v.x * .5 + .5) * W, u = (-v.y * .5 + .5) * H;
        zu = v.z > 1 || x < 8 || x > W - 8 || u < (x > W * .4 ? 124 : 90) || u > unten - 8 || belegt.some(b => Math.abs(b - u) < 22); if (!zu) { belegt.push(u); e.style.transform = `translate(${x}px,${u - 9}px)${seite < 0 ? ' translateX(-100%)' : ''}`; }
      } if (e.hidden !== zu) e.hidden = zu;
    }
  }
}
