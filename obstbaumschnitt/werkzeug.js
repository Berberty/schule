// Gartenschere und Baumsäge in echter Größe. Örtlich: x zeigt von den Griffen zur Spitze, der Ast liegt im Ursprung und läuft in Richtung z
import * as T from '../saturn-v/lib/three.module.min.js';
const V = (x, y, z) => new T.Vector3(x, y, z), st = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .35, ...o });
const flach = (pts, dicke, mat) => { const s = new T.Shape(pts.map(p => new T.Vector2(...p))), g = new T.ExtrudeGeometry(s, { depth: dicke, bevelEnabled: true, bevelThickness: dicke * .3, bevelSize: dicke * .3, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -dicke / 2); const m = new T.Mesh(g, mat); m.castShadow = true; return m; };
const griff = (p, mat) => { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => V(...q))), 24, .0085, 10), mat), k = new T.Mesh(new T.SphereGeometry(.0085, 10, 8), mat), e = p[p.length - 1]; k.position.set(...e); m.add(k); m.castShadow = true; return m; };
export function schere() {
  const g = new T.Group(), stahl = st('#b9c0ca', { metalness: .35, roughness: .3 }), rot = st('#c8102a', { roughness: .42 }), oben = new T.Group(), unten = new T.Group(), P = -.03;      // Drehpunkt liegt hinter dem Ast
  for (const h of [oben, unten]) { h.position.x = P; g.add(h); }
  // Klinge mit gebogener Schneide (oben) und hakenförmige Gegenklinge (unten), sie gleiten aneinander vorbei
  const kl = flach([[-.012, -.004], [.012, -.006], [.035, -.0035], [.058, .004], [.05, .014], [.03, .019], [.008, .015], [-.012, .009]], .003, stahl); kl.position.z = .0021; oben.add(kl);
  const ge = flach([[-.012, .004], [.01, .003], [.03, -.006], [.046, -.004], [.056, .004], [.055, -.007], [.04, -.016], [.018, -.015], [-.012, -.01]], .0032, stahl); ge.position.z = -.0021; unten.add(ge);
  oben.add(griff([[-.008, .002, 0], [-.03, -.012, 0], [-.07, -.021, 0], [-.11, -.02, 0], [-.145, -.012, 0]], rot)); unten.add(griff([[-.008, -.002, 0], [-.03, .012, 0], [-.07, .021, 0], [-.11, .02, 0], [-.145, .012, 0]], rot));
  const bolzen = new T.Mesh(new T.CylinderGeometry(.0065, .0065, .011, 16), stahl); bolzen.rotation.x = Math.PI / 2; bolzen.position.x = P; g.add(bolzen);
  g.auf = w => { oben.rotation.z = w / 2; unten.rotation.z = -w / 2; }; g.auf(.8); g.art = 'schere'; return g;
}
export function saege() {
  const g = new T.Group(), stahl = st('#b9c0c8', { metalness: .35, roughness: .32 }), L = .33, z = []; for (let i = 0; i <= 44; i++) { const x = -.05 + L * i / 44; z.push([x, -.5 * (x - .1) ** 2 + (i % 2 ? .0035 : 0)]); }
  const blatt = flach([...z, [L - .05, .016], [.12, .034], [-.05, .036]], .0014, stahl); g.add(blatt); const h = griff([[-.05, .02, 0], [-.09, .024, 0], [-.14, .018, 0], [-.18, .0, 0]], st('#d8571a', { roughness: .5 })); h.scale.set(1, 1, 1.5); g.add(h); g.art = 'saege'; g.auf = () => { }; return g;
}
