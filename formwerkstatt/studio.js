// Licht des Studios: lange Leuchtbänder, die helle Streifen über Lack und Chrom ziehen
import * as T from '../saturn-v/lib/three.module.min.js';
export function studioFuer(r, s0) {                                                         // Lichtbänder wie im Fotostudio, sie ziehen helle Streifen über den Lack
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#46505f', .5, 0, 0, 0, 44, 26, 44); k('#0d131d', .8, 0, -9, 0, 44, .4, 44); for (const z of [-9, 0, 9]) k('#fff8ee', 9, 0, 12, z, 30, .4, 1.7); k('#ffffff', 5, -4, 4, 20, 26, 1.6, .5); k('#cfe2ff', 3, 4, 5, -20, 26, 2, .5); k('#ffffff', 5, 20, 4, 5, .5, 8, 2); k('#a9ccff', 4, -20, 4, -4, .5, 8, 3);
  k('#dfe9f7', 1.5, 2, -3.2, 20, 34, 2.6, .5); k('#dfe9f7', 1.5, 21, -3.2, 0, .5, 2.6, 34); k('#c4d6ee', 1.2, -21, -3.2, 0, .5, 2.6, 34); k('#c4d6ee', 1.0, 0, -3.2, -21, 34, 2.6, .5);      // niedrige Bänder: Chrom, das nach unten schaut, bleibt hell
  const p = new T.PMREMGenerator(r); s0.environment = p.fromScene(s, .012, .1, 70).texture; p.dispose();
}
