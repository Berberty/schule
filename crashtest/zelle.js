// Der Akku mit den runden Zellen von der Seite „Tief im Akku“ (Hülle, Deckel und Folien nach deren szene.js), dazu eine Zelle, die sich heraushebt und öffnet.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, max, PI } = Math, G = PI / 180, RAD = .023, HOCH = .080;       // Zellen mit 46 mm Durchmesser und 80 mm Höhe, eine heute übliche Größe
const huelle = (r, h) => { const g = h / 2; return [[0, -g], [r - .16, -g], [r - .05, -g + .05], [r, -g + .16], [r, g - .62], [r - .13, g - .49], [r - .13, g - .43], [r, g - .3], [r, g - .08], [r - .1, g], [r - .16, g - .02]]; };
function band(punkt, s0, s1, off, dick, y0, y1, n = 80) {
  const P = [], I = []; for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n, [x, z, a, b] = punkt(s), v = off * (1 + max(0, s) * 1.5); for (const o of [v + dick / 2, v - dick / 2]) P.push(x + a * o, y0, z + b * o, x + a * o, y1, z + b * o); }
  const q = (a, b, c, d) => I.push(a, b, d, a, d, c); for (let i = 0; i < n; i++) { const a = i * 4, b = a + 4; q(a, b, a + 1, b + 1); q(b + 2, a + 2, b + 3, a + 3); q(a + 1, b + 1, a + 3, b + 3); q(b, a, b + 2, a + 2); } const e = n * 4; q(e, e + 2, e + 1, e + 3);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const f = g.toNonIndexed(); f.computeVertexNormals(); return f;
}
export function baueAkku(akku, st, m, { kasten, lose, buendeln }) {
  m(akku, kasten(1.94, .022, 1.38, .008), st.alu, .02, .166, 0); for (const [l, b, x, z] of [[1.94, .03, .02, .675], [1.94, .03, .02, -.675], [.03, 1.38, .975, 0], [.03, 1.38, -.935, 0], [1.9, .02, .02, 0], [.02, 1.34, .34, 0], [.02, 1.34, -.30, 0]]) m(akku, kasten(l, .10, b, .008), st.alu, x, .222, z); m(akku, kasten(.18, .05, .36, .015), st.dunkel, -.84, .325, 0);
  const orte = []; for (let i = 0; i < 38; i++) for (let j = 0; j < 13; j++) { const x = -.895 + i * .0485, z = .040 + j * .0485 + (i % 2) * .0242; if (z > .640 || Math.abs(x - .34) < .034 || Math.abs(x + .30) < .034) continue; orte.push([x, z], [x, -z]); }
  const D = (p, n) => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), n), viele = (g, s) => { const e = new T.InstancedMesh(g, s, orte.length); e.userData.lose = true; const M = new T.Matrix4(); orte.forEach(([x, z], i) => e.setMatrixAt(i, M.makeTranslation(x, .180, z))); akku.add(e); return e; };
  viele(D([[RAD, 0], [RAD, HOCH - .003], [RAD - .003, HOCH]], 14), st.mantel); viele(D([[RAD - .002, HOCH], [.012, HOCH + .001], [.012, HOCH + .004], [0, HOCH + .004]], 12), st.kupferhell);
  for (let i = 0; i < 38; i += 2) { const x = -.895 + i * .0485; if (Math.abs(x - .34) < .034 || Math.abs(x + .30) < .034) continue; for (const s of [1, -1]) m(akku, kasten(.012, .003, .58, .001), st.kupfer, x + .012, .267, s * .335); }
  // Die herausgehobene Zelle: Maße wie auf der Akkuseite, dort ist der Radius 2 und die Höhe 7
  const heb = lose(akku, .60, .22, .33), z = new T.Group(); heb.add(z); z.scale.setScalar(HOCH / 7); const v0 = 118 * G, l0 = 262 * G, H = 7, R = 2, P = huelle(R, H).map(q => new T.Vector2(...q)), zu = (g, s, x = 0, y = 0, zz = 0) => m(z, g, s, x, y, zz);
  zu(new T.LatheGeometry(P, 60, v0 - .1, l0), st.mantel2); zu(new T.LatheGeometry(P.slice(4), 60), st.mantel2); zu(new T.LatheGeometry(P.slice(0, 4).concat(new T.Vector2(R, -H / 2 + .42)), 60), st.mantel2); zu(D([[0, -.05], [1.86, -.05], [1.86, .02], [0, .05]], 60), st.dunkel, 0, 3.4); zu(D([[0, .05], [1.04, .05], [1.08, .2], [1.02, .26], [0, .26]], 48), st.kupferhell, 0, 3.4); zu(new T.CylinderGeometry(1.7, 1.7, 5.7, 48), st.weiss, 0, -.1);
  const r0 = 1.74, bahn = s => { if (s < 0) { const w = s / r0; return [sin(w) * r0, cos(w) * r0, sin(w), cos(w)]; } const q = s / 5, Z = t => r0 + .62 * sin(t * 9) * t + .5 * t * t, e = .001, a = Z(q), b = Z((s + e) / 5), n = Math.hypot(e, b - a); return [s, a, -(b - a) / n, e / n]; };
  for (const [mat, s1, off, d, h] of [[st.weiss2, .75, .19, .02, 5.7], [st.kohle, 1.75, .15, .03, 5.5], [st.kupfer2, 3.2, .125, .018, 5.5], [st.kohle, 1.75, .1, .03, 5.5], [st.weiss2, 3.65, .065, .02, 5.7], [st.oxid, 4.35, .03, .03, 5.4], [st.lauf, 5.6, .005, .018, 5.4], [st.oxid, 4.35, -.02, .03, 5.4]]) zu(band(bahn, -r0 * 2.2, s1, off * 1.15, d, -.1 - h / 2, -.1 + h / 2), mat);
  buendeln(heb); return { heb, zahl: orte.length };
}
