// Fünf Möhrensamen an der Schnittfläche: liegen, keimen, den Vorrat verbrauchen oder ans Licht kommen. 1 Einheit = 10 cm
import * as T from '../saturn-v/lib/three.module.min.js';
import { rohr, keimblaetter } from './pflanzen.js?v=a9b1be3a';
import { weich, K } from './wachsen.js?v=a9b1be3a';
const { sin, cos, max, min, PI } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), F = h => new T.Color(h);
const X = [-.36, -.11, .14, .39, .64], VORRAT = [4.4, 3.4, 5.1, 3.8, 4.8], TROCKEN = [1, 0, 1, 1, 0];      // so weit (cm) reicht der Vorrat eines Samens; 0: trocknet bei sehr flacher Saat aus
export class Saat {
  constructor(szene) {
    this.g = new T.Group(); szene.add(this.g); this.k = keimblaetter(this.g, 5, .34); const korn = new T.SphereGeometry(.5, 16, 10), P = korn.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), x = P.getX(i), z = P.getZ(i), r = 1 + .10 * cos(Math.atan2(z, x) * 7); P.setXYZ(i, x * .5 * r, y, z * .4 * r); } korn.computeVertexNormals();
    this.s = X.map(() => ({ korn: this.netz(korn, '#a5834f'), spross: this.netz(new T.BufferGeometry(), '#dfe8b4'), wurzel: this.netz(new T.BufferGeometry(), '#efe6cf') })); this.stand = '';
  }
  netz(g, f) { const e = new T.Mesh(g, new T.MeshStandardMaterial({ color: f, roughness: .6 })); e.castShadow = e.receiveShadow = true; this.g.add(e); return e; }
  lauf(tief, t, i) {
    const neu = tief + '|' + t.toFixed(3) + '|' + i; if (neu === this.stand) return; this.stand = neu;
    this.s.forEach((q, k) => {
      const x = X[k], y0 = max(.0, tief / 10) * -1 + (tief ? 0 : .012), keimt = tief >= 1 || (tief >= .5 && TROCKEN[k]), z = .035; q.korn.position.set(x, y0, z); q.korn.rotation.z = 1.1 + k * .7; q.korn.scale.setScalar(.034 * (1 - .25 * weich(.3, 1, t) * (keimt ? 1 : 0))); q.korn.material.color.set('#a5834f').lerp(F(keimt ? '#6e5233' : '#d8cdb5'), weich(.1, .9, t));
      const weg = keimt ? weich(.28, .92, t) : 0, reicht = VORRAT[k] >= tief, ziel = reicht ? tief / 10 + .30 : VORRAT[k] / 10 * .96, l = ziel * weg; q.spross.visible = q.wurzel.visible = weg > .01; let spitze = V(x, y0, z);
      if (weg > .01) {
        const welk = reicht ? 0 : weich(.80, 1, t), Q = []; for (let j = 0; j <= 18; j++) { const u = j / 18, h = l * u; Q.push(V(x + .022 * (sin(h * 13 + k * 2) - sin(k * 2)) + (reicht ? 0 : welk * .07 * u * u * (k % 2 ? 1 : -1)), y0 + h - welk * .06 * u * u, z - .012 * (reicht ? weich(-.05, .05, y0 + h) : 0))); } spitze = Q.at(-1); q.spross.geometry.dispose(); q.spross.geometry = rohr(Q, u => .0095 * (1 - .15 * u), 7); q.spross.material.color.set('#e6ecc4').lerp(F('#9a7a50'), welk).lerp(F('#8fbf62'), reicht ? weich(.7, 1, t) * .55 : 0);
        const R = []; const wl = (reicht ? .42 : .2) * weich(.18, 1, t); for (let j = 0; j <= 14; j++) { const u = j / 14; R.push(V(x + .03 * sin(u * 6 + k) * u, y0 - wl * u, z - .01)); } q.wurzel.geometry.dispose(); q.wurzel.geometry = rohr(R, u => .008 * (1.05 - u), 6); q.wurzel.material.color.set('#efe6cf').lerp(F('#9a7a50'), welk * .8);
      }
      const auf = reicht ? K((spitze.y - .02) / .14) : 0; this.k.setze(k, { x: spitze.x, y: spitze.y - .004, z: spitze.z, dreh: k * 1.1, mass: weg > .01 ? (.25 + .75 * auf) * weich(0, .3, weg) : 0, w: 1, blass: reicht ? .5 * (1 - auf) : 1 });
    });
  }
}
