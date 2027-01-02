// Gibt jedem Körper des Autos eine Nummer, einen Namen und seine Wege beim Zerlegen. Gemeinsam für Formwerkstatt, gläsernes Auto und Crashtest.
import * as T from '../saturn-v/lib/three.module.min.js';
import { teil } from './zerlege.js';
import { AUSWEICH } from './ausweichen.js';
import { GRUPPE, KLEIN } from './gruppen.js';
const { max, min } = Math;
export function teileliste() {
  const TEILE = [], GRUPPEN = [], nachG = new Map(), nach = new Map(), unter = new Map(), kasten = new T.Box3(), cM = new T.Vector3(), cS = new T.Vector3();
  const merke = t => { let n = nach.get(t.key); if (n === undefined) { n = TEILE.length; const [a, b] = AUSWEICH[t.key] || [[0, 0, 0], [0, 0, 0]]; TEILE.push({ ...t, weg: t.weg.map((v, i) => v + a[i]), einzel: t.einzel.map((v, i) => v + b[i]), roh: t.weg, nr: n, orte: [], gruppe: gruppe(t, n) }); nach.set(t.key, n); } return n; };
  // Baugruppe für den Laien: Räder, Bremsen, Federung je Ecke, Zierrat bei seinem Blech
  function gruppe(t, n) { const g = t.eigen ? '' : t.g, k = t.eigen ? t.eigen : g ? g + (KLEIN.includes(g) ? t.ecke : '') : 'b' + t.weg.join() + t.stufe; let i = nachG.get(k); if (i === undefined) { i = GRUPPEN.length; GRUPPEN.push({ nr: i, g, name: '', teile: [] }); nachG.set(k, i); } const q = GRUPPEN[i]; q.teile.push(n); if (!q.name || t.blech) q.name = g ? (GRUPPE[g] || [''])[0] : t.name; return i; }
  function marke(o, wurzel) {
    kasten.setFromObject(o); kasten.getCenter(cM); kasten.getSize(cS); const p = o.parent === wurzel ? 0 : unter.get(o.parent) || (unter.set(o.parent, unter.size + 1), unter.size);
    const g = wurzel.userData.teil, mit = g.startsWith('an_') ? {} : { g, ecke: `${cM.x > 0}${cM.z > 0}` }; return merke({ ...(o.isInstancedMesh && g === 'motor' ? { key: 'kette', name: 'Steuerkette', weg: [.50, 1.45, 0], einzel: [0, .30, .95], stufe: 2 } : teil(g, o.material.name, cM, cS, p)), ...mit });
  }
  // Schreibt die Nummer des Teils an jede Ecke, nr(i) gibt sie für die Ecke i. Merkt sich für jedes Teil einige Punkte, daraus folgen Mitte und Größe. Danach werden gleiche Ecken zusammengelegt: rund ein Viertel der Arbeit fürs Handy
  function wege(e, nr, starr) {
    const g = e.geometry, n = g.attributes.position.count, N = new Float32Array(n), P = g.attributes.position, v = new T.Vector3(), mal = e.isInstancedMesh ? new T.Matrix4() : null, M = e.matrixWorld; if (mal) { e.getMatrixAt(0, mal); mal.premultiply(M); }
    for (let i = 0; i < n; i++) { const k = nr(i), t = TEILE[k]; N[i] = k; t.starr = starr; t.zahl = (t.zahl || 0) + 1; if (t.zahl < 60 || i % 7 === 0) t.orte.push(v.fromBufferAttribute(P, i).applyMatrix4(mal || M).toArray()); }
    if (mal) { const t = TEILE[nr(0)], q = new T.Matrix4(); for (let i = 0; i < e.count; i++) { e.getMatrixAt(i, q); t.orte.push(v.setFromMatrixPosition(q.premultiply(M)).toArray()); } }
    if (e.material.vertexColors) g.setAttribute('aTeil', new T.BufferAttribute(N, 1)); else e.geometry = verschweisse(g, N);      // das Leder behält seine Nähte und Schatten an den Ecken
  }
  const duenne = t => { const o = t.orte, schritt = max(1, o.length / 400 | 0); t.orte = o.filter((_, i) => i % schritt === 0); };
  return { TEILE, GRUPPEN, merke, marke, wege, duenne };
}
export function verschweisse(g, N) {
  const P = g.attributes.position.array, Q = g.attributes.normal.array, ix = g.index?.array, n = ix ? ix.length : N.length, m = N.length; let gr = 1; while (gr < m * 1.6) gr *= 2; const tab = new Int32Array(gr).fill(-1), wo = new Int32Array(m).fill(-1), p = new Float32Array(m * 3), q = new Int16Array(m * 3), t = new Float32Array(m), I = new Uint32Array(n); let z = 0;
  const r = (v, f) => Math.round(v * f); for (let k = 0; k < n; k++) { const i = ix ? ix[k] : k; if (wo[i] < 0) { const a = r(P[i * 3], 2e4), b = r(P[i * 3 + 1], 2e4), c = r(P[i * 3 + 2], 2e4), d = r(Q[i * 3], 127), e = r(Q[i * 3 + 1], 127), f = r(Q[i * 3 + 2], 127); let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791) ^ Math.imul(d * 65536 + e * 256 + f, 2654435761) ^ Math.imul(N[i], 40503)) >>> 0 & gr - 1, j; while ((j = tab[h]) >= 0 && !(t[j] === N[i] && r(p[j * 3], 2e4) === a && r(p[j * 3 + 1], 2e4) === b && r(p[j * 3 + 2], 2e4) === c && r(q[j * 3] / 32767, 127) === d && r(q[j * 3 + 1] / 32767, 127) === e && r(q[j * 3 + 2] / 32767, 127) === f)) h = h + 1 & gr - 1; if (j < 0) { j = tab[h] = z++; for (let o = 0; o < 3; o++) { p[j * 3 + o] = P[i * 3 + o]; q[j * 3 + o] = Math.round(max(-1, min(1, Q[i * 3 + o])) * 32767); } t[j] = N[i]; } wo[i] = j; } I[k] = wo[i]; }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(p.slice(0, z * 3), 3)); o.setAttribute('normal', new T.BufferAttribute(q.slice(0, z * 3), 3, true)); o.setAttribute('aTeil', new T.BufferAttribute(t.slice(0, z), 1)); o.setIndex(new T.BufferAttribute(z < 65536 ? Uint16Array.from(I) : I, 1)); return o;
}
