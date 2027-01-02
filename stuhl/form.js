// Baut den Stuhl aus seinen Maßen: Sitzbrett, vier gedrechselte Beine, zwei Stäbe und ein gebogenes Lehnenbrett, Streben. Eigene Form, kein bekanntes Möbel nachgebaut. 1 Einheit = 10 cm.
import * as T from '../saturn-v/lib/three.module.min.js';
import { holz, HOLZ, rohr } from './stoffe.js';
import { beine, ruecken, ecke, BRETT, HINTEN, STOFF } from './rechnung.js';
const { sin, cos, abs, sign, min, max, PI, sqrt, hypot, random } = Math, V = (x, y, z) => new T.Vector3(x, y, z), OBEN = V(0, 1, 0);

export { holz, HOLZ };
// Fläche aus einem Gitter: f(i, j) gibt Punkte, i läuft rundum (geschlossen), j von innen nach außen
function gitter(n, k, f, rundum = true) {
  const p = new Float32Array((n + 1) * k * 3), ix = []; for (let j = 0; j < k; j++) for (let i = 0; i <= n; i++) p.set(f(i, j), (j * (n + 1) + i) * 3);
  for (let j = 0; j < k - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; ix.push(a, c, b, b, c, d); }
  let vol = 0; const pk = i => V(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); for (let i = 0; i < ix.length; i += 3) vol += pk(ix[i]).dot(pk(ix[i + 1]).cross(pk(ix[i + 2]))); if (vol < 0) for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]];          // Außenseite immer nach außen
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
  if (rundum) { const N = g.attributes.normal; for (let j = 0; j < k; j++) { const a = j * (n + 1), b = a + n, v = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } } return g;
}
export function sitzbrett(c) {
  const a = (c.t / 10 + HINTEN) / 2, b = c.b / 20, n = ecke(c), D = BRETT, tief = c.mulde * .15, N = 72, prof = []; for (const [s, y] of [[0, -D], [.5, -D], [.93, -D], [.975, -D * .92], [.995, -D * .7], [1, -D * .5], [.997, -D * .3], [.985, -D * .12], [.965, -.01], [.93, 0]]) prof.push([s, y, 0]); for (let i = 1; i <= 9; i++) prof.push([.93 * (1 - i / 9), 0, 1]);
  return gitter(N, prof.length, (i, j) => { const w = -i / N * 2 * PI, C = cos(w), S = sin(w), q = 2 / n, [s, y, oben] = prof[j], x = sign(C) * abs(C) ** q * a * s, z = sign(S) * abs(S) ** q * b * s, v = s / .93, dell = oben ? -tief * (1 - v * v) ** 1.4 * (1 - .25 * cos(z / b * 2.6) ** 2 * (x > 0 ? 1 : .2)) : 0, x0 = c.t / 10 - a; return [x0 + x, y + dell, z]; });
}
// Bein: k 0 gerade, .5 zulaufend, 1 bauchig gedrechselt. Oben liegt y = L, unten y = 0
const dicke = (u, k) => { const zu = 1 - .42 * min(1, k * 2) * (1 - u) ** .9, bauch = max(0, k - .5) * 2; return zu * (1 - bauch * .34 * (1 - sin(PI * min(1, u * 1.15)) ** 1.3)) ; };
export function stab(r0, L, k, { von = 0, bis = 1, zack = 0, teile = 26, z = [] } = {}) {
  const N = 26; const n = teile + 2;
  return gitter(N, n, (i, j) => { const w = -i / N * 2 * PI, J = klem((j - 1) / (teile - 1)), mitte = j === 0 || j === n - 1, u = von + (bis - von) * J, r = mitte ? 0 : r0 * dicke(u, k) * (j === 1 && !von ? .93 : 1), rauh = zack && (zack > 0 ? j >= n - 2 : j <= 1) ? (z[i % N] - .5) * .36 * (mitte ? 0 : 1) : 0; return [cos(w) * r, u * L + rauh, sin(w) * r]; });
}
const klem = x => min(1, max(0, x));
// Lehnenbrett: waagrecht hohl (Seiten kommen nach vorn), senkrecht mit Schwung im Kreuz. Vorderseite in der Mitte liegt genau auf der Lehnenlinie.
export const lehnform = c => { const o = c.lh / 10, B = c.b / 20 * .9, unten = min(.9, o * .25); return { o, B, unten, hohl: .34, vor: v => c.schwung * .22 * (sin(PI * klem(v * 1.5)) - 1) }; };
function lehnbrett(c) {
  const F = lehnform(c), D = .13, N = 64, prof = [[0, 0], [.6, 0], [.93, 0], [.985, .18], [1, .5], [.985, .82], [.93, 1], [.6, 1], [0, 1]], H2 = (F.o - F.unten) / 2, ym = (F.o + F.unten) / 2;
  return gitter(N, prof.length, (i, j) => { const w = -i / N * 2 * PI, C = cos(w), S = sin(w), q = 2 / (2.6 + 5 * (1 - c.rund)), [s, d] = prof[j], z = sign(C) * abs(C) ** q * F.B * s, y = ym + sign(S) * abs(S) ** q * H2 * s, v = (y - F.unten) / (F.o - F.unten); return [F.hohl * (z / F.B) ** 2 + F.vor(v) - d * D, y, z]; });
}

// Stab der Lehne: steckt im Sitz und läuft, im Dampf gebogen, hinter dem Brett hoch
export function lehnstab(c, e, r) {
  const F = lehnform(c), a = (c.t / 10 + HINTEN) / 2, b = c.b / 20, n = ecke(c), h = c.h / 10, z = F.B * (.56 - .14 * c.rund), xs = a * (1 - (1 - (z / b) ** n) ** (1 / n)) - HINTEN + r + .07, l = [[xs, h - BRETT * .5, z], [xs - .01, h + .1, z]];
  for (const y of [F.unten - .16, F.unten + .05, ...[.2, .36, .52, .68, .84].map(v => F.unten + (F.o - F.unten) * v)]) { const x = F.hohl * (z / F.B) ** 2 + F.vor((y - F.unten) / (F.o - F.unten)) - .13 - r + .01; l.push([x * cos(e) - y * sin(e), h + x * sin(e) + y * cos(e), z]); } return l;
}
function rund(k, r, n = 46) {                                                   // runder Stab entlang einer Kurve in der x-y-Ebene, oben abgerundet
  const N = 18; return gitter(N, n + 4, (i, j) => { const w = -i / N * 2 * PI, u = klem((j - 1) / n), p = k.getPointAt(u), t = k.getTangentAt(u), q = j === 0 || j === n + 3 ? 0 : j === n + 2 ? .7 : 1, vor = j > n + 1 ? r * (j === n + 3 ? .8 : .55) : 0; return [p.x + t.x * vor + t.y * cos(w) * r * q, p.y + t.y * vor - t.x * cos(w) * r * q, p.z + sin(w) * r * q]; });
}
export class Stuhl {
  constructor(o) {
    this.g = new T.Group(); o.add(this.g); this.m = { sitz: holz('fichte', 'x'), lehne: holz('fichte', 'z'), rahmen: holz('fichte', 'y') }; this.beinm = [0, 1, 2, 3].map(() => holz('fichte', 'y')); this.stahl = [0, 1, 2, 3, 4].map(rohr);
    const n = m => { const e = new T.Mesh(new T.BufferGeometry(), m); e.castShadow = e.receiveShadow = true; this.g.add(e); return e; }; this.sitz = n(this.m.sitz); this.lehne = n(this.m.lehne); this.stab = [n(this.m.rahmen), n(this.m.rahmen)]; this.bein = this.beinm.map(n); this.stumpf = n(this.m.rahmen); this.stumpf.visible = false; this.streb = [n(this.m.rahmen), n(this.m.rahmen), n(this.m.rahmen)];
  }
  neu(e, g) { e.geometry.dispose(); e.geometry = g; }
  // Füße gerade absägen, damit sie flach aufstehen und nicht im Boden stecken
  eben(e) { const p = e.geometry.attributes.position, v = V(0, 0, 0), d = OBEN.clone().applyQuaternion(e.quaternion).y; for (let i = 0; i < 54; i++) { v.fromBufferAttribute(p, i).applyQuaternion(e.quaternion); p.setY(i, p.getY(i) - (v.y + e.position.y) / d); } }
  // tiefster Punkt eines Teils, wenn es um q gedreht wird
  tiefst(e, q, n = 1) { const p = e.geometry.attributes.position, v = V(0, 0, 0); let m = 99; for (let i = 0; i < p.count; i += n) m = min(m, v.fromBufferAttribute(p, i).applyQuaternion(q).y); return m; }
  zwischen(e, a, b) { const d = b.clone().sub(a); e.position.copy(a); e.quaternion.setFromUnitVectors(OBEN, d.normalize()); }
  setze(c) {
    this.c = { ...c }; const S = STOFF[c.stoff], st = !!S.wand, art = ['', 'nuss', 'schwarz'][c.farbe] || (c.stoff === 'fichte' ? 'fichte' : 'buche'), k = st ? 0 : c.bein, r = c.d / 200; for (const m of [...Object.values(this.m), ...this.beinm]) m.userData.art(art);
    this.g.position.set(0, 0, 0); this.g.quaternion.identity(); this.neu(this.sitz, sitzbrett(c)); this.sitz.position.y = c.h / 10; const R = ruecken(c); this.neu(this.lehne, lehnbrett(c)); this.lehne.position.y = c.h / 10; this.lehne.rotation.z = R.e; this.B = beine(c);
    this.B.forEach((b, i) => { const o = V(...b.oben), u = V(...b.unten), e = this.bein[i]; this.neu(e, stab(r, o.distanceTo(u) + .1, k)); this.zwischen(e, u, o); this.eben(e); e.material = st ? this.stahl[i] : this.beinm[i]; e.material.userData.u.lang.value = o.distanceTo(u); e.visible = true; }); this.stumpf.visible = false;
    const rs = min(r * .8, .1); this.holme = lehnstab(c, R.e, rs); this.stab.forEach((e, i) => { const k = new T.CatmullRomCurve3(this.holme.map(p => V(p[0], p[1], i ? p[2] : -p[2])), false, 'centripetal'); this.neu(e, rund(k, rs)); e.position.set(0, 0, 0); e.quaternion.identity(); e.material = st ? this.stahl[4] : this.m.rahmen; });
    const B = this.B, auf = (i, v) => V(...B[i].unten).lerp(V(...B[i].oben), v), L = [[auf(0, .42), auf(2, .42)], [auf(1, .42), auf(3, .42)]]; L.push([L[0][0].clone().lerp(L[0][1], .5), L[1][0].clone().lerp(L[1][1], .5)]);
    this.streb.forEach((e, i) => { e.visible = !!c.strebe; if (!c.strebe) return; this.neu(e, stab(r * .62, L[i][0].distanceTo(L[i][1]), 0)); this.zwischen(e, L[i][0], L[i][1]); e.material = st ? this.stahl[4] : this.m.rahmen; }); this.zeigeLast(0);
  }
  zeigeLast(v) { const x = klem((v - .45) / .55); this.beinm.forEach(m => { m.userData.u.rot.value = x; }); this.stahl.forEach((m, i) => { if (i < 4) m.userData.u.rot.value = x; }); this.druck = v; }
  // Bein i bricht: oben bleibt ein zackiger Stumpf, das lange Stück fällt nach außen. t: Zeit seit dem Bruch
  brich(i) {
    const c = this.c, b = this.B[i], o = V(...b.oben), u = V(...b.unten), L = o.distanceTo(u), r = c.d / 200, st = !!STOFF[c.stoff].wand; this.bruch = { i, L, st, u, o, aus: V(b.sx, 0, b.sz).normalize(), hin: V(-b.sx * .35, 0, b.sz).normalize(), ende: 0 };
    if (!st) { const z = Array.from({ length: 26 }, () => random()); z[26] = z[0]; this.neu(this.bein[i], stab(r, L, c.bein, { bis: .86, zack: 1, z })); this.zwischen(this.bein[i], u, o); this.eben(this.bein[i]); this.neu(this.stumpf, stab(r, L, c.bein, { von: .868, zack: -1, teile: 8, z })); this.zwischen(this.stumpf, u, o); this.stumpf.material = this.beinm[i]; this.stumpf.visible = true; }
    const A = V(...this.B[i === 0 || i === 3 ? 1 : 0].unten), B = V(...this.B[i === 0 || i === 3 ? 2 : 3].unten); this.achse = B.clone().sub(A).normalize(); this.fuss = A; if (this.achse.clone().cross(this.bruch.aus).y > 0) this.achse.negate();
    // So weit kippt er, bis das erste Teil aufliegt. Er dreht sich dabei auf den Kanten der beiden Füße
    const ecken = (e, n, l = []) => { const p = e.geometry.attributes.position; for (let j = 0; j < p.count; j += n) l.push(V(p.getX(j), p.getY(j), p.getZ(j)).applyQuaternion(e.quaternion).add(e.position)); return l; }, nr = i === 0 || i === 3 ? [1, 2] : [0, 3];
    this.stuetz = [...ecken(this.sitz, 3), ...ecken(this.lehne, 2)]; const P = [...this.stuetz, ...this.stab.flatMap(e => ecken(e, 3)), ...(st ? [] : ecken(this.stumpf, 1)), ...this.streb.filter(e => e.visible).flatMap(e => ecken(e, 2))]; this.fuesse = nr.flatMap(j => ecken(this.bein[j], 1).slice(0, 54));
    this.seit = 0; this.w = 0; this.v = .01; const q = new T.Quaternion(), v = V(0, 0, 0), tief = (l, q) => { let m = 99; for (const p of l) m = min(m, v.copy(p).sub(A).applyQuaternion(q).y); return m; }; this.hebt = q => -tief(this.fuesse, q); let w = 0; const grenze = st ? .2 : 1.3; for (; w < grenze; w += .01) { q.setFromAxisAngle(this.achse, w + .01); if (tief(P, q) + this.hebt(q) < .005) break; } this.bruch.ende = w;
  }
  // Höchster Punkt von Sitz und Lehne über einem Kreis, damit der Stempel Platz macht
  hoechst(x, z, r) { const q = this.g.quaternion, g = this.g.position, v = V(0, 0, 0); let m = 0; for (const p of this.stuetz) { v.copy(p).applyQuaternion(q).add(g); if (hypot(v.x - x, v.z - z) < r) m = max(m, v.y); } return m; }
  falle(dt) {                                                                   // gibt beim Aufschlag dessen Stärke zurück
    const b = this.bruch; if (!b) return 0; this.seit += dt; let stoss = 0; const a = (b.st ? 1.6 : 9) * ((b.st ? .35 : .14) + this.w); if (this.w < b.ende || this.v < 0) { this.v += a * dt; this.w += this.v * dt; if (this.w >= b.ende) { this.w = b.ende; stoss = min(1, this.v / 3); this.v = this.v > .5 && !b.st ? -this.v * .18 : 0; } }
    const q = new T.Quaternion().setFromAxisAngle(this.achse, this.w); this.g.quaternion.copy(q); this.g.position.copy(this.fuss).sub(this.fuss.clone().applyQuaternion(q)); this.g.position.y += this.hebt(q); const e = this.bein[b.i], zur = q.clone().invert(), welt = (pos, quat) => { e.position.copy(pos.clone().sub(this.g.position).applyQuaternion(zur)); e.quaternion.copy(zur.clone().multiply(quat)); };
    if (b.st) { const o = b.o.clone().applyQuaternion(q).add(this.g.position), L = b.L, h = min(L, o.y), weit = sqrt(max(0, L * L - h * h)), f = V(o.x, 0, o.z).addScaledVector(b.aus, weit); const d = o.clone().sub(f).normalize(), dq = new T.Quaternion().setFromUnitVectors(OBEN, d); welt(f.setY(-this.tiefst(e, dq)), dq); return stoss; }
    // loses Bein: dreht sich um seinen Fuß nach außen, bis es liegt
    const L = b.L * .86, r = this.c.d / 200, unten = Math.asin(min(1, r * .4 / L)), t = this.seit, f = min(1, (t * 1.9) ** 2), w = (PI / 2 - unten) * f, lage = b.hin.clone().multiplyScalar(sin(w)).addScaledVector(OBEN, cos(w)), vor = b.o.clone().sub(b.u).normalize().lerp(lage, min(1, t * 4)).normalize(), dq = new T.Quaternion().setFromUnitVectors(OBEN, vor); welt(b.u.clone().addScaledVector(b.hin, min(1, t) * .4).setY(-this.tiefst(e, dq)), dq); if (f >= 1 && !b.lag) { b.lag = true; stoss = max(stoss, .35); } return stoss;
  }
}
