// Das schwarze Auto für den Crashtest: dasselbe wie im gläsernen Auto und in der Formwerkstatt, hier einmal fertig gebogen und nach Stoffen zusammengelegt. Jede Ecke weiß, zu welchem Teil sie gehört (aTeil).
import * as T from '../saturn-v/lib/three.module.min.js';
import { wagen } from './wagen.js';
import { teileliste } from './zusammenbau.js';
import { blechTeil } from './zerlege.js';
import { NULL, ort } from './form.js';
import { verformbar, geist, nummer } from './verform.js';
import { WAND, FZ } from './rechnung.js';
const { hypot, abs, round, min, max, sqrt, sin, PI, random } = Math, klemm = (x, a = 0, b = 1) => max(a, min(b, x)), k01 = (a, b, x) => { const k = klemm((x - a) / (b - a)); return k * k * (3 - 2 * k); }, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), W = Object.fromEntries(Object.entries(NULL).map(([n, v]) => [n, v / 100])), R0 = [0, 0, 0, 0];
export const form = (p, starr = false) => ort(p, W, [], R0, starr);      // Ort aus den Bauplänen → Ort am fertigen Auto
const STARR = ['raeder', 'bremsen'], VERBORGEN = /^(Kurbelwelle|Kolben \d|Pleuel|Ventilfeder|Nockenwelle|Einlassventil|Auslassventil|Zahnrad|Schaltmuffe|Kupplungsscheibe|Druckplatte|Ausgangswelle|Eingangswelle|Ausgleich|Schaltgabel|Zündkerze)/;
// Was beim Aufprall abreißen kann: [Muster, Stauchung, ab der es sich löst]. Alles andere bleibt am Auto, wie bei echten Versuchen
const LOSE = [[/^Stoßstange vorn|^Zierstab/, .62], [/^Kennzeichen vorn|^Stoßstangenhorn vorn/, .40], [/^Grillstab/, .42], [/^Grillrahmen/, .66], [/^Abzeichen|^Nabe der Lampe|^Lampenring|^Blinkerring|^Blinker vorn/, .30], [/^Zierleiste|^Radlaufleiste|^Steinschlag|^Seitenblinker|^Chrompfeil/, .36]], GLAS = /^Scheinwerferglas/;
const STEIF = { motor: 1, getriebe: 1, bordnetz: 2, tank: 2, raeder: 3, bremsen: 3, federung: 3 }, SP = 5, EINS = new T.Matrix4();
function baue(tausche) {
  const L = teileliste(), { B, st, bleche, stoff, gruppen, glas, lack } = wagen(L.marke), netze = [], M1 = new T.Matrix4();
  for (const n in bleche) { const e = new T.Mesh(bleche[n], stoff(n)), P = bleche[n].attributes.position, mi = i => { const a = i - i % 3, q = { x: 0, y: 0, z: 0 }; for (let j = a; j < a + 3; j++) { q.x += P.getX(j) / 3; q.y += P.getY(j) / 3; q.z += P.getZ(j) / 3; } return q; }; L.wege(e, i => L.merke({ ...blechTeil(n, mi(i)), blech: true }), false); netze.push([e, false]); }
  for (const [n, g] of gruppen) { const starr = STARR.includes(n); g.updateMatrixWorld(true); g.traverse(e => { if (!e.isMesh) return; const a = e.geometry.attributes.teil; if (a) { const q = a.array; L.wege(e, i => q[i], starr); } else { const nr = L.marke(e, g); L.wege(e, () => nr, starr); } netze.push([e, starr]); }); }
  const tief = e => +(e.material.name === 'faden' || VERBORGEN.test(L.TEILE[e.geometry.attributes.aTeil.getX(0)].name));      // steckt so tief drin, dass man es beim Aufprall nie sieht
  // Nach Stoffen zusammenlegen und jede Ecke an ihren Platz biegen. Die Richtung des Blechs folgt aus zwei Nachbarpunkten
  const nach = new Map(), v = new T.Vector3(), n = new T.Vector3(), N3 = new T.Matrix3(), H = .004; for (const [e, starr] of netze) { const m = tausche(e.material, { glas, lack, st }); if (!m) continue; if (!nach.has(m)) nach.set(m, []); nach.get(m).push([e, starr]); }
  const fertig = []; for (const [m, l] of nach) {
    l.sort((p, q) => tief(p[0]) - tief(q[0])); let sicht = 0;
    let ne = 0, ni = 0; for (const [e] of l) { const k = e.isInstancedMesh ? e.count : 1, g = e.geometry; ne += g.attributes.position.count * k; ni += (g.index ? g.index.count : g.attributes.position.count) * k; }
    const P = new Float32Array(ne * 3), Q = new Int16Array(ne * 3), A = new Uint16Array(ne), C = m.vertexColors ? new Float32Array(ne * 3) : null, I = new Uint32Array(ni); let a = 0, b = 0;
    for (const [e, starr] of l) for (let k = 0; k < (e.isInstancedMesh ? e.count : 1); k++) {
      const g = e.geometry, p = g.attributes.position, q = g.attributes.normal, t = g.attributes.aTeil, c = g.attributes.color, M = M1.copy(e.matrixWorld); if (e.isInstancedMesh) { const E = new T.Matrix4(); e.getMatrixAt(k, E); M.multiply(E); } N3.getNormalMatrix(M); const dreh = M.determinant() < 0;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(M); n.fromBufferAttribute(q, i).applyMatrix3(N3).normalize(); const o = form([v.x, v.y, v.z], starr), j = (a + i) * 3; P[j] = o[0]; P[j + 1] = o[1]; P[j + 2] = o[2]; let x = n.x, y = n.y, z = n.z;
        if (!starr) { let tx, ty, tz; if (abs(y) < .9) { const r = hypot(x, z); tx = z / r; ty = 0; tz = -x / r; } else { const r = hypot(y, z); tx = 0; ty = -z / r; tz = y / r; } const bx = y * tz - z * ty, by = z * tx - x * tz, bz = x * ty - y * tx, s = form([v.x + tx * H, v.y + ty * H, v.z + tz * H]), u = form([v.x + bx * H, v.y + by * H, v.z + bz * H]), ax = s[0] - o[0], ay = s[1] - o[1], az = s[2] - o[2], cx = u[0] - o[0], cy = u[1] - o[1], cz = u[2] - o[2], X = ay * cz - az * cy, Y = az * cx - ax * cz, Z = ax * cy - ay * cx, r = hypot(X, Y, Z); if (r > 1e-9) { x = X / r; y = Y / r; z = Z / r; } }
        Q[j] = round(x * 32767); Q[j + 1] = round(y * 32767); Q[j + 2] = round(z * 32767); A[a + i] = t.getX(i); if (C && c) { C[j] = c.getX(i); C[j + 1] = c.getY(i); C[j + 2] = c.getZ(i); }
      }
      const ix = g.index, z = ix ? ix.count : p.count; for (let i = 0; i < z; i++) I[b + i] = a + (ix ? ix.getX(i) : i); if (dreh) for (let i = 0; i < z; i += 3) { const w = I[b + i]; I[b + i] = I[b + i + 1]; I[b + i + 1] = w; } a += p.count; b += z; if (!tief(e)) sicht = b;
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(Q, 3, true)); g.setAttribute('aTeil', new T.BufferAttribute(A, 1)); if (C) g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setIndex(new T.BufferAttribute(I, 1)); g.userData.sicht = sicht; fertig.push([m, g]);
  }
  for (const t of L.TEILE) { const a = [9, 9, 9], b = [-9, -9, -9]; t.punkte = []; for (const p of t.orte) { const q = form(p, t.starr); t.punkte.push(q); for (let i = 0; i < 3; i++) { a[i] = Math.min(a[i], q[i]); b[i] = Math.max(b[i], q[i]); } } t.kasten = [a, b]; t.mitte = a.map((x, i) => (x + b[i]) / 2); const s = Math.max(1, t.punkte.length / 48 | 0); t.punkte = t.punkte.filter((_, i) => i % s === 0); delete t.orte; }
  return { TEILE: L.TEILE, GRUPPEN: L.GRUPPEN, netze: fertig, st };
}
// Starrer Rahmen im verformten Auto: wo ein Punkt der Ruhelage jetzt ist und wie das Auto dort steht
export function rahmen(c, x, y, z, M = new T.Matrix4(), d = .25) { const a = c.ort(x, y, z), b = c.ort(x - d, y, z), e = c.ort(x, y, z + d), X = V(a[0] - b[0], a[1] - b[1], a[2] - b[2]).normalize(), Z = V(e[0] - a[0], e[1] - a[1], e[2] - a[2]); Z.addScaledVector(X, -Z.dot(X)).normalize(); return M.makeBasis(X, Z.clone().cross(X), Z).setPosition(...a); }
const FAHRER = t => t.mitte[2] < 0 && t.mitte[0] > -.5, GURT = /gurt$|^Gurtschloss|^Gurtroller/i, TUER = /^(Tür|Seitenfenster vorn|Fensterrahmen|Außenspiegel|Spiegelglas|Spiegelfuß|Türgriff|Griffsockel|Zierleiste der Tür)/;
export class Auto {
  constructor(u) {
    const p = o => new T.MeshPhysicalMaterial({ side: T.DoubleSide, ...o }), klar = p({ color: '#a9c4d4', roughness: .05, metalness: .1, transparent: true, opacity: .2, depthWrite: false }); klar.name = 'scheibe';
    const A = baue((m, q) => m === q.glas ? klar : m.name === 'glut' || m.name === 'fleck' ? null : m), n = A.TEILE.length; this.TEILE = A.TEILE; this.GRUPPEN = A.GRUPPEN; this.st = A.st; this.g = new T.Group(); this.a = new Float32Array(n * SP * 4);
    const bild = new T.DataTexture(this.a, SP, n, T.RGBAFormat, T.FloatType); this.u = { ...u, uT: { value: bild }, uZu: { value: 0 } }; const ug = { ...this.u, uZu: { value: 1 } }, gm = geist(ug), tief = verformbar(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }), this.u); this.nummer = nummer(this.u); this.netze = []; this.geister = [];
    for (const [m, g] of A.netze) { const q = m.clone(); q.side = T.DoubleSide; verformbar(q, this.u, { glas: m === klar }); const e = new T.Mesh(g, q); e.customDepthMaterial = tief; e.frustumCulled = false; e.receiveShadow = true; e.castShadow = !q.transparent && !/^(stahl|kupfer|faden|creme|uhr|heiss)$/.test(m.name); if (q.transparent) e.renderOrder = 2; this.g.add(e); this.netze.push(e); const f = new T.Mesh(g, gm); f.frustumCulled = false; f.renderOrder = 3; f.visible = false; f.userData.huelle = m === klar || m.name === 'lack' || m.name === 'chrom' || m.name === 'gummi' || !m.name; this.g.add(f); this.geister.push(f); }
    for (const t of this.TEILE) { const [x, y, z] = t.mitte, an = /pedal$/.test(t.name) ? 0 : STEIF[t.g] || (t.g === 'lenkung' && x < 1.05 && y > .5 ? 4 : 0); t.steif = an; if (an) t.anker = an === 1 ? form([1.5, .5, .1]) : an === 3 ? (q => [q[0], .5, q[2] * .9])(form([x > 0 ? 1.4 : -1.36, .345, Math.sign(z) * (x > 0 ? .8 : .77)], true)) : an === 4 ? form([.5, .85, -.36]) : t.mitte; if (/^Stabilisator/.test(t.name)) t.steif = 0;
      t.falte = t.blech && !/^Radhaus/.test(t.name) || !t.g ? 1 : t.g === 'kuehler' ? 1 : t.g === 'knautsch' ? 1.3 : 0; t.gr = t.kasten[0].map((a, i) => t.kasten[1][i] - a); if (x > .9) for (const [r, s] of LOSE) if (r.test(t.name)) t.lose = s; t.glas = GLAS.test(t.name); t.gurt = t.g === 'gurte' && GURT.test(t.name); t.tuer = TUER.test(t.name) && z < 0; }
    this.M = new T.Matrix4(); this.wahl = []; this.neu({});
  }
  neu(o) { this.o = o; this.los = new Map(); this.bruch = new Map(); this.schwelle = this.TEILE.map(t => t.lose ? t.lose * (.8 + .55 * random()) : 9); for (const t of this.TEILE) { t.schaden = null; t.reif = false; t.vor = undefined; } }
  // Beim Aufzeichnen: Was reißt jetzt ab? Zwischen Auto und Mauer bleibt es eingeklemmt, bis das Auto zurückprallt
  pruefe(c) {
    for (const t of this.TEILE) { if (!t.lose && !t.glas || this.los.has(t.nr) || this.bruch.has(t.nr)) continue; const [x, y, z] = t.mitte, x0 = max(x, 2.0) - .28, a = c.ort(x0 + .5, y, z), b = c.ort(x0, y, z), st = 1 - hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / .5;
      if (t.glas) { if (st > .10) this.bruch.set(t.nr, c.t); continue; } if (st < this.schwelle[t.nr] && !t.reif) continue; t.reif = true; const m = c.ort(x, y, z), alt = t.vor; t.vor = m[0]; if (alt === undefined || m[0] > alt - .0004 || c.t < .05) continue;
      const M = rahmen(c, x, y, z), P = V(), Q = new T.Quaternion(); P.setFromMatrixPosition(M); Q.setFromRotationMatrix(M); this.los.set(t.nr, { t: c.t, P, Q, v: [random() * .25, .2 + random() * .9, (random() - .5) * .9 + Math.sign(z) * (abs(z) > .5 ? .5 : 0)], w: (random() - .5) * 9, ax: V(random() - .5, random() - .5, random() - .5).normalize(), ...flach(t) }); }
  }
  // Lage eines abgefallenen Teils zur Zeit z (gerechnet, darum geht es auch rückwärts)
  flug(l, z) {
    const t = z - l.t, [vx, vy, vz] = l.v, fall = (vy + sqrt(vy * vy + 19.62 * max(.001, l.P.y - l.h))) / 9.81, k = min(t, fall), r = max(0, t - fall), g = (1 - Math.exp(-r * 6)) / 6, s = vy - 9.81 * fall, hoch = max(0, -s * .22 * r - 4.905 * r * r), u = k01(max(0, fall - .22), fall + .12, t), Q = l.Q.clone().premultiply(new T.Quaternion().setFromAxisAngle(l.ax, l.w * k * (1 - u * .999))).slerp(l.flach, u), P = V(l.P.x + vx * (k + g), t < fall ? l.P.y + vy * k - 4.905 * k * k : l.h + hoch, l.P.z + vz * (k + g)); P.x = min(P.x, WAND - .02 - l.r * (.3 + .7 * u)); P.y = max(P.y, l.h * u + .02); return [P, Q];
  }
  // Weg eines Teils beim Zerlegen (wie im gläsernen Auto)
  weg(t, u, e) { const q = t.stufe < .5 ? k01(0, .26, u) : t.stufe < 1.5 ? k01(.14, .50, u) : k01(.38, .78, u), z = e * k01(.68, 1, u), f = (e ? [0, 1, 2].map(i => t.roh[i] + (t.weg[i] - t.roh[i]) * e) : t.roh); return [0, 1, 2].map(i => f[i] * q + t.einzel[i] * z); }
  // c: ort() auf der Aufnahme, z: Zeit, dreh: Winkel der Räder, rad: Lenkrad verschoben, zer: { u, ebene, zurueck }, nur: Nummern, die man allein ansieht
  stelle(c, z, { dreh = 0, rad = null, u = 0, ebene = 0, zurueck = 0, nur = null, allein = false, gold = [], rot = 0, ganz: heilTuer = false } = {}) {
    const a = this.a, R = {}, M = this.M, rest = rahmen(c, -1, .5, 0, new T.Matrix4(), .5), D = new T.Matrix4().extractRotation(rest), w = V(), hoch = .92 * k01(0, .5, u); this.D = D; this.zurueck = zurueck; this.hoch = hoch; const G = new Set(gold), N = nur && new Set(nur);
    const fest = (t, k) => { let F = R[k]; if (!F) { F = R[k] = new T.Matrix4(); const [x, y, q] = t.anker; rahmen(c, x, y, q, F, t.steif === 3 ? .2 : .25); if (t.steif === 3) { const e = F.elements; e[13] = max(.5, e[13]); } F.multiply(new T.Matrix4().makeTranslation(-x, -y, -q)); if (t.steif === 4 && rad) { const X = V(rad[0], rad[1], 0).transformDirection(D).multiplyScalar(hypot(...rad)), e = F.elements; e[12] += X.x; e[13] += X.y; e[14] += X.z; } } return F; };
    for (const t of this.TEILE) {
      const i = t.nr * SP * 4, l = this.los.get(t.nr); let m = EINS, starr = 0, frei = 0;
      if (t.steif) { const k = t.steif === 3 ? 'r' + (t.mitte[0] > 0) + (t.mitte[2] > 0) : t.steif === 2 ? t.g : t.steif; m = fest(t, k); starr = 1; if (t.steif === 3 && (t.g === 'raeder' || /^Bremsscheibe|^Radnabe/.test(t.name))) { const k2 = 'd' + k; if (!R[k2]) { const x = t.anker[0], y = .345; R[k2] = new T.Matrix4().multiplyMatrices(m, new T.Matrix4().makeTranslation(x, y, 0)).multiply(new T.Matrix4().makeRotationZ(dreh)).multiply(new T.Matrix4().makeTranslation(-x, -y, 0)); } m = R[k2]; } }
      if (l && z > l.t) { const [P, Q] = this.flug(l, z), k = k01(0, .3, u), jetzt = rahmen(c, ...t.mitte, new T.Matrix4()); if (k > 0) { const F = jetzt; P.lerp(V().setFromMatrixPosition(F), k); P.y += sin(PI * k) * .35; Q.slerp(new T.Quaternion().setFromRotationMatrix(F), k); } m = M.compose(P, Q, V(1, 1, 1)).multiply(jetzt.clone().invert()); frei = 1; }
      const e = m.elements; w.set(0, 0, 0); if (u > 0) { w.set(...this.weg(t, u, ebene)).applyMatrix4(D); w.y += hoch; } w.x -= zurueck * (l && z > l.t ? k01(0, .3, u) : 1);
      if (frei) { let y = 9, x = -9; for (const p of t.punkte) { const q = c.ort(...p); x = Math.max(x, e[0] * q[0] + e[4] * q[1] + e[8] * q[2] + e[12] + w.x); y = min(y, e[1] * q[0] + e[5] * q[1] + e[9] * q[2] + e[13] + w.y); } w.y += Math.max(0, .006 - y); if (this.o.ziel === 'wand') w.x -= Math.max(0, x - WAND + .01); }      // liegt auf dem Boden und vor der Mauer, nie darin
      const da = t.punkte.length > 0 && !(this.bruch.has(t.nr) && z > this.bruch.get(t.nr)) && !(t.gurt && (!this.o.gurt || FAHRER(t) && u < .01)) && !(t.g === 'knautsch' && !this.o.weich && t.mitte[0] > 0) && !(t.fuge && u > .004);
      a[i] = e[0]; a[i + 1] = e[4]; a[i + 2] = e[8]; a[i + 3] = e[12] + w.x; a[i + 4] = e[1]; a[i + 5] = e[5]; a[i + 6] = e[9]; a[i + 7] = e[13] + w.y; a[i + 8] = e[2]; a[i + 9] = e[6]; a[i + 10] = e[10]; a[i + 11] = e[14] + w.z; a[i + 12] = starr;
      a[i + 13] = !da ? 2 : N ? (N.has(t.nr) ? 0 : !allein && (t.blech && t.key !== 'fuge' || t.g === 'raeder') ? 1 : 2) : t.tuer && u < .01 && !heilTuer ? 1 : 0; a[i + 14] = t.falte; a[i + 15] = G.has(t.nr) ? 1 : 0; a[i + 16] = rot * (t.schaden?.w || 0); t.da = da;
    }
    this.u.uT.value.needsUpdate = true; const ganz = u > .004 || !!nur; for (const e of this.netze) e.geometry.setDrawRange(0, ganz ? Infinity : e.geometry.userData.sicht); for (const f of this.geister) f.visible = f.userData.huelle && (nur ? !allein : !ganz && !heilTuer);
  }
  // Ort eines Punkts am Teil t, so wie es jetzt gezeichnet wird
  punkt(c, t, p) { const i = t.nr * SP * 4, a = this.a, q = t.steif ? p : c.ort(...p); return [0, 4, 8].map(k => a[i + k] * q[0] + a[i + k + 1] * q[1] + a[i + k + 2] * q[2] + a[i + k + 3]); }
  kasten(c, nrs) { const b = new T.Box3(), v = V(); for (const n of nrs) { const t = this.TEILE[n]; if (t.da) for (const p of t.punkte) b.expandByPoint(v.set(...this.punkt(c, t, p))); } return b; }
  // Nach dem Aufprall: Was ist mit jedem Teil passiert? w: wie schlimm (0 bis 1)
  bilanz(c, scheibe) {
    const Z = rahmen(c, -.5, .5, 0, new T.Matrix4(), .5).multiply(new T.Matrix4().makeTranslation(.5, -.5, 0)).invert(), v = V(), cm = x => round(x * 100) + '\u00a0cm';
    for (const t of this.TEILE) { let w = 0, s = 'heil geblieben'; const q = t.steif ? null : t.punkte.map(p => v.set(...c.ort(...p)).applyMatrix4(Z).toArray()), F = t.steif && rahmen(c, ...t.anker, new T.Matrix4()).premultiply(Z), lx = l => max(...l.map(p => p[0])) - min(...l.map(p => p[0])); let kurz = 0, ab = 0, krumm = 0;
      if (q) { kurz = lx(t.punkte) - lx(q); const m = [0, 1, 2].map(i => q.reduce((x, p, j) => x + p[i] - t.punkte[j][i], 0) / q.length); ab = -m[0]; krumm = max(...q.map((p, j) => hypot(p[0] - t.punkte[j][0] - m[0], p[1] - t.punkte[j][1] - m[1], p[2] - t.punkte[j][2] - m[2]))); } else { const e = F.elements; ab = t.anker[0] - e[12]; }
      if (this.bruch.has(t.nr)) { w = 1; s = 'zersplittert'; } else if (this.los.has(t.nr)) { w = 1; s = 'abgerissen'; } else if (t.name === 'Frontscheibe' && scheibe) { w = .8; s = 'zersprungen'; } else if (kurz > .03) { w = klemm(.3 + kurz * 2); s = cm(kurz) + (t.gr[0] > t.gr[2] * .8 ? ' kürzer' : ' flacher gedrückt'); } else if (krumm > .03) { w = klemm(.25 + krumm * 2); s = 'verbogen'; } else if (ab > .04) { w = klemm(ab * 1.2, 0, .5); s = cm(ab) + ' nach hinten geschoben'; }
      t.schaden = { w, s }; }
    for (const g of this.GRUPPEN) { const l = g.teile.map(n => this.TEILE[n]).filter(t => t.schaden && !t.fuge).sort((a, b) => b.schaden.w - a.schaden.w); g.schaden = l[0]?.schaden; }
  }
}
// Wie ein Teil am Boden liegt: die flachste Seite unten. h: halbe Höhe im Liegen, r: wie viel Platz es nach vorn braucht
function flach(t) { const g = t.gr, i = g.indexOf(min(...g)), n = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)][i], Q = new T.Quaternion().setFromUnitVectors(n, V(0, random() < .5 && i !== 1 ? -1 : 1, 0)); Q.premultiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), (random() - .5) * (max(...g) > .6 ? .3 : 2.4))); return { flach: Q, h: min(...g) / 2 + .004, r: i === 0 ? g[1] / 2 : g[0] / 2 }; }
