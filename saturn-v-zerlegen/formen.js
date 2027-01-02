// Formen für den Saturn-V-Bausatz: kleine Werkstatt aus Drehen, Ziehen, Rohrbiegen und Verrippen. Alles in Metern, y nach oben.
// Jede Form ist ein geschlossener Körper, Kanten über 32 Grad bleiben scharf. Winkel a zeigt von +x nach -z, genau wie eine Drehung um die Hochachse.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, tan, min, max, abs, sqrt, PI, hypot, atan2, ceil, round, sign } = Math, KANTE = cos(32 * PI / 180);
export const TAU = 2 * PI, Z = .0254, FUSS = .3048, LB = .45359;                                  // Zoll, Fuß, Pfund
export const v = (x, y, z) => new T.Vector3(x, y, z), mix = (a, b, k) => a + (b - a) * k;

// Rohre merken sich ihre Mittellinie (userData.achse), auch nach dem Verschieben und Vereinen. So kann später etwas hindurchfließen (aktion.js)
const SCHIEB = T.BufferGeometry.prototype.applyMatrix4; T.BufferGeometry.prototype.applyMatrix4 = function (m) { const a = this.userData.achse; if (a) { const s = m.getMaxScaleOnAxis(); this.userData = { achse: a.map(w => ({ ...w, P: w.P.map(p => p.clone().applyMatrix4(m)), r: w.r.map(r => r * s) })) }; } return SCHIEB.call(this, m); };

class Netz {
  constructor() { this.p = []; this.n = []; this.u = []; this.i = []; }
  punkt(x, y, z, a, b, c, s = 0, t = 0) { this.p.push(x, y, z); this.n.push(a, b, c); this.u.push(s, t); return this.p.length / 3 - 1; }
  drei(a, b, c) { this.i.push(a, b, c); }
  vier(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  fertig() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); return g; }
}
const flaeche2 = P => { let f = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; f += a[0] * b[1] - b[0] * a[1]; } return f / 2; };
const rum = P => flaeche2(P) < 0 ? [...P].reverse() : P;                                           // gegen den Uhrzeiger
// Zu jedem Abschnitt eines Umrisses die Normalen an seinem Anfang und Ende, weich oder mit Kante
function umrissnormalen(P, zu) {
  const n = zu ? P.length : P.length - 1, N = []; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % P.length], x = b[0] - a[0], y = b[1] - a[1], l = hypot(x, y) || 1; N.push([y / l, -x / l]); }
  const mit = (a, b) => { if (!b || a[0] * b[0] + a[1] * b[1] < KANTE) return a; const x = a[0] + b[0], y = a[1] + b[1], l = hypot(x, y); return [x / l, y / l]; };
  return N.map((m, i) => [mit(m, zu || i ? N[(i + n - 1) % n] : null), mit(m, zu || i < n - 1 ? N[(i + 1) % n] : null)]);
}
const dreiecke = (P, L = []) => T.ShapeUtils.triangulateShape(P.map(q => new T.Vector2(q[0], q[1])), L.map(l => l.map(q => new T.Vector2(q[0], q[1]))));

// Drehkörper aus dem geschlossenen Umriss [[Radius, Höhe], …]. a0, a1: nur ein Stück des Kreises. offen: nur eine Haut (beidseitig gemalt)
export function rev(P, n = 48, a0 = 0, a1 = TAU, offen = false) {
  P = P.map(([r, y]) => [max(0, r), y]); if (!offen) P = rum(P); const N = umrissnormalen(P, !offen), o = new Netz(), ganz = a1 - a0 > TAU - 1e-6, k = max(2, ceil(n * (a1 - a0) / TAU)), rm = P.reduce((s, q) => s + q[0], 0) / P.length; let s = 0;
  N.forEach(([A, B], i) => {
    const p = P[i], q = P[(i + 1) % P.length], l = hypot(q[0] - p[0], q[1] - p[1]); if (l < 1e-9 || p[0] < 1e-9 && q[0] < 1e-9) return; let vor;
    for (let j = 0; j <= k; j++) { const a = a0 + (a1 - a0) * j / k, c = cos(a), d = -sin(a), e = [o.punkt(p[0] * c, p[1], p[0] * d, A[0] * c, A[1], A[0] * d, a * rm, s), o.punkt(q[0] * c, q[1], q[0] * d, B[0] * c, B[1], B[0] * d, a * rm, s + l)]; if (vor) { if (p[0] > 1e-9) o.drei(vor[0], e[0], e[1]); if (q[0] > 1e-9) o.drei(vor[0], e[1], vor[1]); } vor = e; } s += l;
  });
  if (!ganz && !offen) for (const [a, w] of [[a0, -1], [a1, 1]]) { const c = cos(a), d = -sin(a), nx = -sin(a) * w, nz = -cos(a) * w, b = P.map(q => o.punkt(q[0] * c, q[1], q[0] * d, nx, 0, nz, q[0], q[1])); for (const [x, y, z] of dreiecke(P)) w < 0 ? o.drei(b[x], b[y], b[z]) : o.drei(b[x], b[z], b[y]); }
  return o.fertig();
}
// Ring mit eckigem Querschnitt, Scheibe, Zylinder, Kugel, Flasche
export const ring = (ri, ra, y0, y1, n = 48, f = 0) => rev(f ? [[ri, y0], [ra - f, y0], [ra, y0 + f], [ra, y1 - f], [ra - f, y1], [ri, y1]] : [[ri, y0], [ra, y0], [ra, y1], [ri, y1]], n);
export const zyl = (r, y0, y1, n = 24, f = min(r, abs(y1 - y0)) * .08) => rev([[0, y0], [r - f, y0], [r, y0 + f], [r, y1 - f], [r - f, y1], [0, y1]], n);
export const kugel = (r, n = 24) => rev(Array.from({ length: n / 2 + 1 }, (_, i) => { const w = -PI / 2 + PI * i / (n / 2); return [r * cos(w), r * sin(w)]; }), n);
export const flasche = (r, y0, y1, n = 24, q = .9) => { const p = [], m = 7; for (let i = 0; i <= m; i++) { const w = i / m * PI / 2; p.push([r * sin(w), y0 + r * q * (1 - cos(w))]); } for (let i = 0; i <= m; i++) { const w = i / m * PI / 2; p.push([r * cos(w), y1 - r * q * (1 - sin(w))]); } return rev(p, n); };
export const wulst = (R, r, y = 0, n = 48, m = 10) => rev(Array.from({ length: m }, (_, i) => [R + r * cos(i / m * TAU), y + r * sin(i / m * TAU)]), n);
// Halbkugelige oder flache Kuppel als Schale: r Radius, h Höhe (negativ: nach unten), d Dicke, ab: Winkel, bei dem am Pol ein Loch beginnt
export function kuppel(r, h, y, d, n = 72, a0 = 0, a1 = TAU, von = 0, bis = PI / 2, m = 14) { const A = [], B = []; for (let i = 0; i <= m; i++) { const w = von + (bis - von) * i / m, k = h < 0 ? -1 : 1; A.push([r * cos(w), y + h * sin(w)]); B.push([(r - d) * cos(w), y + (h - k * d) * sin(w)]); } return rev([...A, ...B.reverse()], n, a0, a1); }

// Gezogenes Profil: Umriss [[x, z], …] von y0 bis y1
export function prisma(P, y0, y1, L = []) {          // L: Löcher, ebenfalls als Umrisse
  P = rum(P); const o = new Netz(); L = L.map(q => rum(q).reverse());
  for (const Q of [P, ...L]) umrissnormalen(Q, true).forEach(([A, B], i) => { const p = Q[i], q = Q[(i + 1) % Q.length]; o.vier(o.punkt(p[0], y0, p[1], A[0], 0, A[1]), o.punkt(p[0], y1, p[1], A[0], 0, A[1], 0, 1), o.punkt(q[0], y1, q[1], B[0], 0, B[1], 1, 1), o.punkt(q[0], y0, q[1], B[0], 0, B[1], 1)); });
  for (const [y, w] of [[y0, -1], [y1, 1]]) { const b = [P, ...L].flat().map(q => o.punkt(q[0], y, q[1], 0, w, 0, q[0], q[1])); for (const [a, c, d] of dreiecke(P, L)) w > 0 ? o.drei(b[a], b[d], b[c]) : o.drei(b[a], b[c], b[d]); } return o.fertig();
}
// Quader mit Fase, Mitte im Ursprung
export function box(b, h, t, f = min(b, h, t) * .12) {
  const o = new Netz(), x = b / 2, y = h / 2, z = t / 2, E = (a, c, d, n) => o.punkt(a, c, d, ...n), s = [-1, 1];
  const vier = (P, n) => { const q = P.map(p => v(...p)), w = q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).dot(v(...n)) < 0; const k = (w ? [...P].reverse() : P).map(p => E(...p, n)); k.length === 3 ? o.drei(...k) : o.vier(...k); }, r = Math.SQRT1_2, k = 1 / sqrt(3);
  for (const i of s) { vier([[i * x, -y + f, -z + f], [i * x, y - f, -z + f], [i * x, y - f, z - f], [i * x, -y + f, z - f]], [i, 0, 0]); vier([[-x + f, i * y, -z + f], [x - f, i * y, -z + f], [x - f, i * y, z - f], [-x + f, i * y, z - f]], [0, i, 0]); vier([[-x + f, -y + f, i * z], [x - f, -y + f, i * z], [x - f, y - f, i * z], [-x + f, y - f, i * z]], [0, 0, i]);
    for (const j of s) { vier([[i * x, j * (y - f), -z + f], [i * x, j * (y - f), z - f], [i * (x - f), j * y, z - f], [i * (x - f), j * y, -z + f]], [i * r, j * r, 0]); vier([[i * x, -y + f, j * (z - f)], [i * x, y - f, j * (z - f)], [i * (x - f), y - f, j * z], [i * (x - f), -y + f, j * z]], [i * r, 0, j * r]); vier([[-x + f, i * y, j * (z - f)], [x - f, i * y, j * (z - f)], [x - f, i * (y - f), j * z], [-x + f, i * (y - f), j * z]], [0, i * r, j * r]);
      for (const l of s) vier([[i * x, j * (y - f), l * (z - f)], [i * (x - f), j * y, l * (z - f)], [i * (x - f), j * (y - f), l * z]], [i * k, j * k, l * k]); } } return o.fertig();
}
// Rohr durch Punkte, Radius fest oder je Stelle. o: n Ecken, m Abschnitte, gerade (Streckenzug statt Bogen), zu (geschlossen), flansch: [Radius, Dicke] an beiden Enden, bund: weitere Flansche bei t
export function rohr(punkte, r, o = {}) {
  const P = punkte.map(q => q.isVector3 ? q : v(...q)), kurve = o.gerade ? P.reduce((c, p, i) => { if (i) c.add(new T.LineCurve3(P[i - 1], p)); return c; }, new T.CurvePath()) : new T.CatmullRomCurve3(P, !!o.zu, 'centripetal'), n = o.n || 12, m = o.m || max(2, (P.length - 1) * (P.length > 2 ? 7 : 1)), R = typeof r === 'function' ? r : () => r, e = new Netz(), F = kurve.computeFrenetFrames(m, !!o.zu), sp = []; let L = 0;
  for (let i = 0; i <= m; i++) { const t = i / m, p = kurve.getPointAt(t), a = F.normals[i], b = F.binormals[i], q = R(t), dr = (R(min(1, t + .5 / m)) - R(max(0, t - .5 / m))) / (kurve.getLength() / m || 1), c = F.tangents[i]; if (i) L += p.distanceTo(sp[i - 1].p); const z = []; for (let j = 0; j <= n; j++) { const w = j / n * TAU, x = cos(w), y = sin(w), d = v(a.x * x + b.x * y, a.y * x + b.y * y, a.z * x + b.z * y), l = d.clone().addScaledVector(c, -dr).normalize(); z.push(e.punkt(p.x + d.x * q, p.y + d.y * q, p.z + d.z * q, l.x, l.y, l.z, w * q, L)); } sp.push({ p, c, z, q }); if (i) for (let j = 0; j < n; j++) e.vier(sp[i - 1].z[j], sp[i - 1].z[j + 1], z[j + 1], z[j]); }
  if (!o.zu) for (const [k, s] of [[sp[0], -1], [sp[m], 1]]) { const c = e.punkt(k.p.x, k.p.y, k.p.z, k.c.x * s, k.c.y * s, k.c.z * s), q = k.z.map(j => e.punkt(e.p[j * 3], e.p[j * 3 + 1], e.p[j * 3 + 2], k.c.x * s, k.c.y * s, k.c.z * s)); for (let j = 0; j < n; j++) s > 0 ? e.drei(c, q[j], q[j + 1]) : e.drei(c, q[j + 1], q[j]); }
  const g = e.fertig(), teile = [g]; if (m > 1) g.userData.achse = [{ P: sp.map(k => k.p.clone()), r: sp.map(k => k.q), zu: !!o.zu }]; if (o.flansch) for (const k of [sp[0], sp[m]]) teile.push(quer(ring(0, o.flansch[0], -o.flansch[1] / 2, o.flansch[1] / 2, max(16, n), o.flansch[1] * .15), k.p, k.c)); for (const t of o.bund || []) { const i = round(t * m); teile.push(quer(ring(0, (o.flansch || [R(t) * 1.3])[0], -(o.flansch || [0, R(t) * .3])[1] / 2, (o.flansch || [0, R(t) * .3])[1] / 2, max(16, n)), sp[i].p, sp[i].c)); } return teile.length > 1 ? eins(...teile) : g;
}
// Form, die längs y gebaut ist, an einen Punkt setzen und in eine Richtung drehen
export const quer = (g, p, d) => g.applyMatrix4(new T.Matrix4().compose(p.isVector3 ? p : v(...p), new T.Quaternion().setFromUnitVectors(v(0, 1, 0), (d.isVector3 ? d.clone() : v(...d)).normalize()), v(1, 1, 1)));
export const stab = (a, b, r, n = 10) => rohr([a, b], r, { n, m: 1 });
export const fach = (P, K, r, n = 8) => eins(...K.map(([a, b, q]) => stab(P[a], P[b], q || r, n)));                       // Fachwerk
// Verschieben, drehen, kopieren, vereinen
export const an = (g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1) => g.applyMatrix4(new T.Matrix4().compose(v(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? v(...s) : v(s, s, s)));
export const wdh = (g, lagen) => eins(...lagen.map(l => g.clone().applyMatrix4(l)));
export function eins(...G) {
  G = G.flat(9).filter(Boolean); if (G.length === 1) return G[0]; let n = 0, k = 0; for (const g of G) { n += g.attributes.position.count; k += g.index.count; } const p = new Float32Array(n * 3), q = new Float32Array(n * 3), u = new Float32Array(n * 2), i = n > 65535 ? new Uint32Array(k) : new Uint16Array(k); let a = 0, b = 0;
  for (const g of G) { p.set(g.attributes.position.array, a * 3); q.set(g.attributes.normal.array, a * 3); u.set(g.attributes.uv.array, a * 2); const x = g.index.array; for (let j = 0; j < x.length; j++) i[b + j] = x[j] + a; a += g.attributes.position.count; b += x.length; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(q, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setIndex(new T.BufferAttribute(i, 1)); const w = G.flatMap(g => g.userData.achse || []); if (w.length) g.userData.achse = w; return g;
}
// Lagen: n-mal um die Hochachse, oder einzelne Orte [x, y, z, Drehung um y, um x, um z]
export const um = (n, a0 = 0, r = 0, y = 0, nur) => (nur || Array.from({ length: n }, (_, i) => i)).map(i => new T.Matrix4().makeRotationY(a0 + i / n * TAU).multiply(new T.Matrix4().makeTranslation(r, y, 0)));
export const bei = (...L) => L.map(([x, y, z, ry = 0, rx = 0, rz = 0]) => new T.Matrix4().compose(v(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), v(1, 1, 1)));
export const mal = (A, B) => A.flatMap(a => B.map(b => a.clone().multiply(b)));
export const winkel = (L, r = 0, y = 0) => L.map(a => new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeTranslation(r, y, 0)));

// Schraube: Sechskantkopf oben, Scheibe, Schaft nach unten; Sitz bei y = 0
export function bolzen(r, l, kopf = r * 1.1) { const s = Array.from({ length: 6 }, (_, i) => [r * 1.75 * cos(i * PI / 3), r * 1.75 * sin(i * PI / 3)]); return eins(prisma(s, r * .3, r * .3 + kopf), zyl(r * 2.1, 0, r * .3, 10, 0), zyl(r, -l, 0, 8, 0)); }
export const mutter = r => prisma(Array.from({ length: 6 }, (_, i) => [r * 1.75 * cos(i * PI / 3), r * 1.75 * sin(i * PI / 3)]), 0, r * 1.5);
// Lochkranz aus Schraubenköpfen, als Zierde auf einem Flansch
export const koepfe = (n, R, y, r, runter = false) => wdh(an(prisma(Array.from({ length: 6 }, (_, i) => [r * 1.7 * cos(i * PI / 3), r * 1.7 * sin(i * PI / 3)]), 0, r * 1.2), 0, runter ? y : y, 0, 0, runter ? PI : 0), um(n, .01, 0, 0).map(m => m.clone().multiply(new T.Matrix4().makeTranslation(R, 0, 0))));

// Querschnitt einer Versteifung, [radial nach außen, quer]. h Höhe, b Breite, t Blech
export const PROFIL = {
  hut: (h, b, t) => [[0, -b * .8], [0, -b * .5], [h - t, -b * .3], [h - t, b * .3], [0, b * .5], [0, b * .8], [t, b * .8], [t, b * .5 + t], [h, b * .3 + t], [h, -b * .3 - t], [t, -b * .5 - t], [t, -b * .8]],
  T: (h, b, t) => [[0, -t / 2], [h - t, -t / 2], [h - t, -b / 2], [h, -b / 2], [h, b / 2], [h - t, b / 2], [h - t, t / 2], [0, t / 2]],
  steg: (h, b, t) => [[0, -t / 2], [h, -t / 2], [h, t / 2], [0, t / 2]],
  I: (h, b, t) => [[0, -b / 2], [t, -b / 2], [t, -t / 2], [h - t, -t / 2], [h - t, -b / 2], [h, -b / 2], [h, b / 2], [h - t, b / 2], [h - t, t / 2], [t, t / 2], [t, b / 2], [0, b / 2]],
  Z: (h, b, t) => [[0, 0], [0, b], [t, b], [t, t], [h - t, t], [h - t, t - b], [h, t - b], [h, 0]],
  L: (h, b, t) => [[0, 0], [0, b], [t, b], [t, t], [h, t], [h, 0]],
};
// Längsrippe außen (s = 1) oder innen (s = -1) auf einem Mantel. r0, r1: Radius unten und oben (Kegel)
export function rippe(form, r0, r1, y0, y1, a, h, b, t, s = 1) {
  const P = rum(PROFIL[form](h, b, t)), N = umrissnormalen(P, true), o = new Netz(), c = cos(a), d = -sin(a), ort = (q, r, y) => { const x = r + s * q[0], z = s * q[1]; return [x * c - z * d * -1 * -1, y, x * d + z * c]; }, ri = q => { const x = s * q[0], z = s * q[1]; return [x * c - z * d, 0, x * d + z * c]; };
  N.forEach(([A, B], i) => { const p = P[i], q = P[(i + 1) % P.length]; o.vier(o.punkt(...ort(p, r0, y0), ...ri(A)), o.punkt(...ort(p, r1, y1), ...ri(A)), o.punkt(...ort(q, r1, y1), ...ri(B)), o.punkt(...ort(q, r0, y0), ...ri(B))); });
  for (const [y, r, w] of [[y0, r0, -1], [y1, r1, 1]]) { const b2 = P.map(q => o.punkt(...ort(q, r, y), 0, w, 0)); for (const [x, y2, z] of dreiecke(P)) w > 0 ? o.drei(b2[x], b2[z], b2[y2]) : o.drei(b2[x], b2[y2], b2[z]); } return o.fertig();
}
// Ringspant: Profil h hoch (radial, s = 1 nach außen, -1 nach innen), b breit (längs der Achse)
export function spant(form, r, y, h, b, t, s = -1, n = 96, a0 = 0, a1 = TAU) { return rev(PROFIL[form](h, b, t).map(([q, w]) => [r + s * q, y + w]), n, a0, a1); }
// Gekrümmtes Blechfeld mit Rippen: a0 bis a1, auch kegelig. o: aussen / innen = [Form, Anzahl, Höhe, Breite, Blech], rand: dickere Ränder zum Verschweißen oder Vernieten
export function feld(r0, r1, y0, y1, a0, a1, d, o = {}) {
  const t = [rev([[r0, y0], [r1, y1], [r1 - d, y1], [r0 - d, y0]], o.n || 144, a0, a1)], e = o.luft ?? .04, yr = (y, k) => mix(r0, r1, (y - y0) / (y1 - y0)) - (k < 0 ? d : 0);
  for (const [k, s] of [['aussen', 1], ['innen', -1]]) if (o[k]) { const [f, n, h, b, bl] = o[k]; for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + .5) / n, u = y0 + e, w = y1 - e; t.push(rippe(f, yr(u, s), yr(w, s), u, w, a, h, b, bl, s)); } }
  for (const y of o.ringe || []) t.push(rev([[yr(y, -1), y - .03], [yr(y, -1) - .05, y - .03], [yr(y, -1) - .05, y + .03], [yr(y, -1), y + .03]], o.n || 144, a0, a1));
  if (o.rand) { const q = o.rand, w = q / max(r0, r1); for (const [a, b] of [[a0, a0 + w], [a1 - w, a1]]) t.push(rev([[r0 - d, y0], [r1 - d, y1], [r1 - d * 2.6, y1], [r0 - d * 2.6, y0]], o.n || 144, a, b)); for (const [u, w2] of [[y0, y0 + q], [y1 - q, y1]]) t.push(rev([[yr(u, -1), u], [yr(w2, -1), w2], [yr(w2, -1) - d * 1.6, w2], [yr(u, -1) - d * 1.6, u]], o.n || 144, a0, a1)); }
  if (o.nieten) { const [n, m, q] = o.nieten; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = a0 + (a1 - a0) * (i + .5) / n, y = mix(y0 + e, y1 - e, (j + .5) / m); t.push(an(box(q, q, q * .6, q * .2), yr(y, 1) * cos(a), y, -yr(y, 1) * sin(a), a + PI / 2)); } } return eins(...t);
}
// Kuppelsegment (wie ein Stück Orangenschale) mit dickeren Schweißrändern, h < 0 zeigt nach unten
export function gore(r, h, y, d, a0, a1, von = 0, bis = 1.33, rippen = 0) {
  const w = (a1 - a0), e = w * .035, k = h < 0 ? -1 : 1, t = [kuppel(r, h, y, d, 96, a0, a1, von, bis)]; for (const [a, b] of [[a0, a0 + e], [a1 - e, a1]]) t.push(kuppel(r - d, h - k * d, y, d * 1.4, 96, a, b, von, bis)); t.push(kuppel(r - d, h - k * d, y, d * 1.4, 96, a0, a1, von, von + .05, 2), kuppel(r - d, h - k * d, y, d * 1.4, 96, a0, a1, bis - .05, bis, 2));
  for (let i = 1; i <= rippen; i++) { const u = mix(von, bis, i / (rippen + 1)); t.push(kuppel(r - d, h - k * d, y, d * 1.1, 96, a0 + e, a1 - e, u - .006, u + .006, 1)); } return eins(...t);
}
// Löcher senkrecht durch eine Form schneiden. L: [[x, z, r], …]; haut: [aussen(x, z), innen(x, z), a0, a1] setzt die Lochwand einer Schale ein
export function lochen(g, L, haut, n = 40) {
  const p = g.attributes.position, m = g.attributes.normal, q = g.attributes.uv, I = g.index.array, o = new Netz(), K = L.map(q => { if (!q.P) return q; const P = rum(q.P), x = P.reduce((s, e) => s + e[0], 0) / P.length, z = P.reduce((s, e) => s + e[1], 0) / P.length; return { x, z, r: max(...P.map(e => hypot(e[0] - x, e[1] - z))), u: q.u ?? -1e9, h: q.h ?? 1e9, P }; }).map(q => q.P ? q : (([x, z, r, u = -1e9, h = 1e9]) => ({ x, z, r, u, h, P: Array.from({ length: n }, (_, i) => [x + r * cos(i / n * TAU), z + r * sin(i / n * TAU)]) }))(q)), ecke = i => [p.getX(i), p.getY(i), p.getZ(i), m.getX(i), m.getY(i), m.getZ(i), q.getX(i), q.getY(i)], neu = new Map(), alt = i => { if (!neu.has(i)) neu.set(i, o.punkt(...ecke(i))); return neu.get(i); };
  for (let i = 0; i < I.length; i += 3) { const D = [I[i], I[i + 1], I[i + 2]].map(ecke), x0 = min(D[0][0], D[1][0], D[2][0]), x1 = max(D[0][0], D[1][0], D[2][0]), z0 = min(D[0][2], D[1][2], D[2][2]), z1 = max(D[0][2], D[1][2], D[2][2]), k = K.filter(k => x1 > k.x - k.r && x0 < k.x + k.r && z1 > k.z - k.r && z0 < k.z + k.r && max(D[0][1], D[1][1], D[2][1]) > k.u && min(D[0][1], D[1][1], D[2][1]) < k.h); if (!k.length) { o.drei(alt(I[i]), alt(I[i + 1]), alt(I[i + 2])); continue; }
    let rest = [D]; for (const { P } of k) { const aus = []; for (let F of rest) { const n = P.length; for (let j = 0; j < n && F.length > 2; j++) { const [ax, az] = P[j], [bx, bz] = P[(j + 1) % n], s = e => (bx - ax) * (e[2] - az) - (bz - az) * (e[0] - ax), A = [], B = []; F.forEach((e, h) => { const f = F[(h + 1) % F.length], a = s(e), b = s(f); (a < 0 ? B : A).push(e); if (a < 0 !== b < 0) { const t = a / (a - b), c = e.map((w, l) => w + (f[l] - w) * t); A.push(c); B.push(c); } }); if (B.length > 2) aus.push(B); F = A; } } rest = aus; }
    for (const F of rest) { const e = F.map(c => o.punkt(...c)); for (let j = 1; j < e.length - 1; j++) o.drei(e[0], e[j], e[j + 1]); } }
  if (haut) { const [ya, yi, a0, a1] = haut, drin = (x, z) => { let a = atan2(-z, x); for (const w of [-TAU, 0, TAU]) if (a + w >= a0 && a + w <= a1) return true; return false; }; for (const { x, z, P } of K) for (let j = 0; j < n; j++) { const a = P[j], b = P[(j + 1) % n]; if (!drin((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) continue; const N = c => { const X = x - c[0], Z = z - c[1], l = hypot(X, Z); return [X / l, 0, Z / l]; }, u = ya(...a) < yi(...a), e = (c, f) => o.punkt(c[0], f(...c), c[1], ...N(c)); const E = [e(a, ya), e(b, ya), e(b, yi), e(a, yi)]; u ? o.vier(...E) : o.vier(...E.reverse()); } }
  return o.fertig();
}
// Loch in beliebiger Richtung d durch den Punkt p, nur bis zum Abstand l davor und dahinter
// r: Radius oder Vieleck [[x, z], …] in den gedrehten Achsen
export function bohren(g, p, d, r, l = .2) { const M = new T.Matrix4().compose(v(...p), new T.Quaternion().setFromUnitVectors(v(0, 1, 0), v(...d).normalize()), v(1, 1, 1)); return lochen(g.applyMatrix4(M.clone().invert()), [Array.isArray(r) ? { P: r, u: -l, h: l } : [0, 0, r, -l, l]]).applyMatrix4(M); }
// Schaufelkranz: n gewölbte Schaufeln zwischen Radius ri und ra, b breit längs y, schräg um w
export function schaufeln(n, ri, ra, b, w = .6, d = .12, y = 0) {
  const P = [], m = 6, s = TAU * ri / n, q = b / cos(w) / 2; for (let i = 0; i <= m; i++) { const t = i / m * 2 - 1; P.push([t * q, d * b * (1 - t * t) + .02 * b]); } for (let i = m; i >= 0; i--) { const t = i / m * 2 - 1; P.push([t * q, d * b * .35 * (1 - t * t) - .02 * b]); } const g = prisma(P, ri, ra); g.applyMatrix4(new T.Matrix4().makeRotationZ(-PI / 2)); g.applyMatrix4(new T.Matrix4().makeRotationX(w + PI / 2)); g.translate(0, y, 0); return wdh(g, um(n));
}
// Laufrad einer Kreiselpumpe: Nabe, Deckscheibe offen, n rückwärts gekrümmte Schaufeln
export function laufrad(ri, ra, h, n, y = 0, b = 0) {                       // b: Bohrung für die Welle
  const t = [rev([[b, y - h * .15], [ra, y - h * .15], [ra, y], [ra * .7, y + h * .12], [ri * 1.1, y + h * .75], [max(ri * .55, b + .006), y + h], [b, y + h]], 40)]; for (let i = 0; i < n; i++) { const o = new Netz(), m = 9, L = []; for (let j = 0; j <= m; j++) { const k = j / m, r = mix(ri * .95, ra * .985, k), a = i / n * TAU - k * 1.15, u = y + h * (k < .5 ? mix(.72, .2, k * 2) : mix(.2, 0, k * 2 - 1)), ob = y + h * mix(1.05, .42, sqrt(k)), d = .035 * ra; L.push([-1, 1].map(s => [[r * cos(a + s * d / r / 2), u, -r * sin(a + s * d / r / 2)], [r * cos(a + s * d / r / 2), ob, -r * sin(a + s * d / r / 2)]])); }
    const f = (a, b, c, d) => { const A = v(...a), N = v(...b).sub(A).cross(v(...d).sub(A)).normalize(), q = [a, b, c, d].map(p => o.punkt(...p, N.x, N.y, N.z)); o.vier(...q); }; for (let j = 0; j < m; j++) { const [A, B] = [L[j], L[j + 1]]; f(A[0][0], A[0][1], B[0][1], B[0][0]); f(A[1][0], B[1][0], B[1][1], A[1][1]); f(A[0][1], A[1][1], B[1][1], B[0][1]); } f(L[0][0][0], L[0][1][0], L[0][1][1], L[0][0][1]); f(L[m][0][0], L[m][0][1], L[m][1][1], L[m][1][0]); t.push(o.fertig()); } return eins(...t);
}
// Vorsatzläufer (Inducer): n Wendelflächen um eine Nabe
export function wendel(rn, ra, h, n, y = 0, dreh = 2.2, b = 0) {
  const t = [rev(b ? [[b, y], [rn, y], [rn, y + h * .85], [max(rn * .6, b + .005), y + h * 1.05], [b, y + h * 1.05]] : [[0, y], [rn, y], [rn, y + h * .85], [rn * .55, y + h * 1.05], [0, y + h * 1.12]], 28)]; for (let i = 0; i < n; i++) { const o = new Netz(), m = 18, d = h * .03; let vor; for (let j = 0; j <= m; j++) { const k = j / m, a = i / n * TAU + k * dreh, c = cos(a), s = -sin(a), q = y + h * (.04 + .9 * k), N = v(0, 1, 0), e = []; for (const w of [-1, 1]) for (const r of [rn * .9, ra]) e.push(o.punkt(r * c, q + w * d, r * s, 0, w, 0)); if (vor) { o.vier(vor[0], e[0], e[1], vor[1]); o.vier(vor[2], vor[3], e[3], e[2]); o.vier(vor[1], e[1], e[3], vor[3]); } vor = e; } t.push(o.fertig()); } return eins(...t);
}
// Schneckengehäuse einer Pumpe: Ring, dessen Querschnitt bis zum Austritt wächst, mit Stutzen
export function schnecke(R, r0, r1, y, a0 = 0, lang = .3, s = 1, fl = 1.2) { const P = [], m = 30, W = TAU * .93; for (let i = 0; i <= m; i++) { const k = i / m, a = a0 - s * W * (1 - k), r = mix(r0, r1, k); P.push(v((R + r * .6) * cos(a), y, -(R + r * .6) * sin(a))); } const e = P[m], a = a0 + s * PI / 2, d = v(cos(a), 0, -sin(a)); P.push(e.clone().addScaledVector(d, lang * .5), e.clone().addScaledVector(d, lang)); const g = rohr(P, t => mix(r0, r1, min(1, t * 1.12)), { n: 14, m: 54 }); return fl ? eins(g, quer(ring(0, r1 * fl, -.02, .02, 24), P.at(-1), d)) : g; }
// Schraubenfeder oder Rohrschlange
export const schlange = (R, r, y0, y1, n, o = {}) => rohr(Array.from({ length: max(8, ceil(n * 10)) + 1 }, (_, i, N = max(8, ceil(n * 10))) => [R * cos(i / N * n * TAU), mix(y0, y1, i / N), -R * sin(i / N * n * TAU)]), r, { n: 6, m: ceil(n * 18), ...o });
// Faltenbalg, längs y
export const balg = (r, y0, y1, n = 6, t = r * .14) => { const P = []; for (let i = 0; i <= n * 2; i++) P.push([r + (i % 2 ? t : 0), mix(y0, y1, i / (n * 2))]); return rev([[r * .8, y0], ...P, [r * .8, y1]], 28); };
// Düse: Wandprofil [[r, y], …] als Schale mit Dicke d, dazu Versteifungsringe bei den Höhen hh
export function duese(P, d, n = 64, hh = [], hr = d * 2.2) { const r = y => { let i = 0; while (i < P.length - 2 && P[i + 1][1] < y) i++; const [a, b] = [P[i], P[i + 1]]; return mix(a[0], b[0], (y - a[1]) / (b[1] - a[1])); }; return eins(rev([...P, ...[...P].reverse().map(([q, y]) => [q - d, y])], n), ...hh.map(y => rev([[r(y - hr * .6) - .001, y - hr * .6], [r(y) + hr, y - hr * .5], [r(y) + hr, y + hr * .5], [r(y + hr * .6) - .001, y + hr * .6]], n))); }
// Düse aus vielen dünnen Kühlröhrchen: gewellter Mantel, zahl(y) Röhrchen
export function roehrchen(P, d, zahl, k = 4) {
  const o = new Netz(), n = zahl * k, L = []; P.forEach((q, i) => { const a = P[max(0, i - 1)], b = P[min(P.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = hypot(x, y); L.push([q[0], q[1], y / l, -x / l]); });
  const z = L.map(([r, y, nr, ny]) => { const e = []; for (let j = 0; j <= n; j++) { const a = j / n * TAU, w = j % k / k * TAU, c = cos(a), s = -sin(a), h = abs(sin(w / 2)), q = r - d * (1 - h), m = cos(w / 2) * .75, nx = nr * sqrt(1 - m * m) * c + m * -sin(a) * (1), nz = nr * sqrt(1 - m * m) * s + m * -cos(a); e.push(o.punkt(q * c, y, q * s, nx, ny * sqrt(1 - m * m), nz)); } return e; }); for (let i = 1; i < z.length; i++) for (let j = 0; j < n; j++) o.vier(z[i - 1][j], z[i - 1][j + 1], z[i][j + 1], z[i][j]);
  return eins(o.fertig(), rev([...L.map(q => [q[0] - d * 1.02, q[1]]), ...[...L].reverse().map(q => [q[0] - d * 2, q[1]])], 72));
}
// Platte mit rechteckigem Rippenraster (Flugzeugbau), Mitte im Ursprung, Rippen nach +z
export function rippenplatte(b, h, d, nx, ny, t = d * 3, w = .008) { const g = [box(b, h, d, d * .2)]; for (let i = 0; i <= nx; i++) g.push(an(box(w, h, t, 0), mix(-b / 2 + w / 2, b / 2 - w / 2, i / nx), 0, d / 2 + t / 2)); for (let i = 0; i <= ny; i++) g.push(an(box(b, w, t, 0), 0, mix(-h / 2 + w / 2, h / 2 - w / 2, i / ny), d / 2 + t / 2)); return eins(...g); }
// Vieleck als Platte, Punkte [x, y], Dicke d längs z
export const platte = (P, d) => { const g = prisma(P.map(([x, y]) => [x, -y]), -d / 2, d / 2); return g.applyMatrix4(new T.Matrix4().makeRotationX(PI / 2)); };
// Rundstecker mit Flansch und Überwurfmutter, zeigt nach +y
export const stecker = (r, h = r * 1.5) => eins(zyl(r * 1.35, 0, h * .14, 6, 0), rev([[0, h * .1], [r * .82, h * .1], [r * .82, h * .3], [r, h * .34], [r, h], [r * .78, h], [r * .74, h * .6], [0, h * .6]], 16));
// Gerätekasten: Flansch mit Schrauben, abgesetzter Deckel, Kühlrippen, Griffleisten und Stecker nach vorn (+z). Mitte im Ursprung, Außenmaße b × h × t
export function geraet(b, h, t, st = 3) {
  const f = min(b, h, t) * .05, e = min(b, h) * .07, k = max(3, round(b / .045)), g = [an(box(b, h, t * .1, f * .5), 0, 0, -t * .45), an(box(b - e * 2, h - e * 2, t * .82, f), 0, 0, -t * .0), an(box(b - e * 2.9, h - e * 2.9, t * .03, f * .3), 0, 0, t * .425)];
  for (const x of [-1, 1]) for (let i = 0; i < 3; i++) g.push(an(zyl(e * .26, 0, t * .03, 6, 0), x * (b / 2 - e * .5), (i - 1) * (h / 2 - e * .6), -t * .4, 0, PI / 2)); for (let i = 0; i < k; i++) g.push(...[-1, 1].map(s => an(box(.004, e * .8, t * .6, 0), mix(-b / 2 + e * 1.4, b / 2 - e * 1.4, i / (k - 1)), s * (h / 2 - e * .6), 0)));
  const r = min(b / (st * 3.4), h * .11); for (let i = 0; i < st; i++) g.push(an(stecker(r, r * 1.3), mix(-b / 2 + e, b / 2 - e, (i + .5) / st), -h * .18, t * .44, 0, PI / 2)); g.push(an(box(b * .36, h * .2, t * .02, 0), 0, h * .2, t * .445)); return eins(...g);
}
// Ebenes Blech im Raum: Ecken [x, y, z] gegen den Uhrzeiger von außen gesehen, Dicke d nach innen, L: Löcher
export function wandplatte(P, d, L = []) {
  const A = P.map(p => v(...p)), n = v(0, 0, 0); A.forEach((p, i) => { const q = A[(i + 1) % A.length]; n.x += (p.y - q.y) * (p.z + q.z); n.y += (p.z - q.z) * (p.x + q.x); n.z += (p.x - q.x) * (p.y + q.y); }); n.normalize(); const e = A[1].clone().sub(A[0]).normalize(), f = e.clone().cross(n), nach = p => { const q = (p.isVector3 ? p : v(...p)).clone().sub(A[0]); return [q.dot(e), q.dot(f)]; };
  return prisma(A.map(nach), -d, 0, L.map(l => l.map(nach))).applyMatrix4(new T.Matrix4().makeBasis(e, n, f).setPosition(A[0]));
}
// Kleine Düse mit Brennkammer, Austritt bei y = 0, Achse nach oben. r Austritt, l Länge, e Engstelle
export const kleinduese = (r, l, e = r * .3, k = e * 1.7, d = r * .07) => rev([[r, 0], [r * .93, l * .12], [mix(r, e, .55), l * .34], [e, l * .55], [k, l * .68], [k, l * .97], [k * .7, l], [0, l], [0, l * .97], [k - d, l * .95], [k - d, l * .69], [e - d, l * .55], [mix(r, e, .55) - d, l * .33], [r * .93 - d, l * .11], [r - d, 0]], 28);
// Freie Schale: f(u, w) gibt den Punkt der Außenhaut, u und w laufen von 0 bis 1. d Dicke nach innen (gegen die Normale du × dw)
export function schale(f, nu, nw, d, s = 1) {
  const P = (u, w) => v(...f(u, w)), q = 1e-3, N = (u, w) => { const a = P(min(1, u + q), w).sub(P(max(0, u - q), w)), b = P(u, min(1, w + q)).sub(P(u, max(0, w - q))); let n = a.cross(b); if (n.lengthSq() < 1e-16) { const g = min(.98, max(.02, u)), h = min(.98, max(.02, w)); n = P(g + q, h).sub(P(g - q, h)).cross(P(g, h + q).sub(P(g, h - q))); } return n.normalize().multiplyScalar(s); }, o = new Netz(), A = [], B = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nw; j++) { const u = i / nu, w = j / nw, p = P(u, w), n = N(u, w), r = p.clone().addScaledVector(n, -d); A.push(o.punkt(p.x, p.y, p.z, n.x, n.y, n.z, u, w)); B.push(o.punkt(r.x, r.y, r.z, -n.x, -n.y, -n.z, u, w)); }
  const I = (i, j) => i * (nw + 1) + j, vier = (F, a, b, c, e, k) => k ? o.vier(F[a], F[b], F[c], F[e]) : o.vier(F[a], F[e], F[c], F[b]); for (let i = 0; i < nu; i++) for (let j = 0; j < nw; j++) { const q4 = [I(i, j), I(i + 1, j), I(i + 1, j + 1), I(i, j + 1)]; vier(A, ...q4, s > 0); vier(B, ...q4, s < 0); }
  const rand = L => { for (let i = 1; i < L.length; i++) { const g = k => v(o.p[k * 3], o.p[k * 3 + 1], o.p[k * 3 + 2]), a = g(A[L[i - 1]]), b = g(A[L[i]]), c = g(B[L[i]]), e = g(B[L[i - 1]]), n = b.clone().sub(a).cross(e.clone().sub(a)).normalize(), z = [a, b, c, e].map(p => o.punkt(p.x, p.y, p.z, n.x, n.y, n.z)); o.vier(...z); } }, zahl = n => Array.from({ length: n + 1 }, (_, i) => i), r4 = [zahl(nu).map(i => I(i, 0)).reverse(), zahl(nw).map(j => I(nu, j)).reverse(), zahl(nu).map(i => I(i, nw)), zahl(nw).map(j => I(0, j))]; for (const L of r4) rand(s > 0 ? L : [...L].reverse()); return o.fertig();
}
// Bemaltes Blech: außen dünne Lackhaut, innen blankes Blech mit Rippen
export const lackfeld = (r0, r1, y0, y1, a0, a1, d, o = {}, innen = 'alu') => [['haut', o.aussen ? feld(r0, r1, y0, y1, a0, a1, d * .4, { aussen: o.aussen, n: o.n, luft: o.luft }) : rev([[r0, y0], [r1, y1], [r1 - d * .4, y1], [r0 - d * .4, y0]], o.n || 144, a0, a1)], [innen, feld(r0 - d * .4, r1 - d * .4, y0, y1, a0, a1, d * .6, { ...o, aussen: null })]];

export const kreisP = (r, n = 32, x = 0, z = 0) => Array.from({ length: n }, (_, i) => [x + r * cos(i / n * TAU), z + r * sin(i / n * TAU)]);
// Ringblech mit Erleichterungslöchern, n Felder; Gurte innen und außen
export function schwallring(ri, ra, d = .006, n = 24, gurt = .06, loch = .62) { const L = [], rm = (ri + ra) / 2, h = (ra - ri) * loch / 2, w = PI / n * .62; for (let i = 0; i < n; i++) { const a = (i + .5) / n * TAU, q = []; for (const [s, t] of [[-1, -1], [-1, 0], [-1, 1], [1, 1], [1, 0], [1, -1]]) { const b = a + w * t, r = rm + s * h; q.push([r * cos(b), r * sin(b)]); } L.push(q); } return eins(prisma(kreisP(ra, 96), -d / 2, d / 2, [kreisP(ri, 96), ...L]), ring(ra - d * 1.4, ra, -gurt / 2, gurt / 2, 96), ring(ri, ri + d * 1.4, -gurt / 2, gurt / 2, 96), ...Array.from({ length: n }, (_, i) => an(box(ra - ri - .02, gurt * .8, d, 0), rm * cos(i / n * TAU), 0, -rm * sin(i / n * TAU), i / n * TAU))); }
// Blechschild, dessen Kontur f(x) folgt: von x0 bis x1, unten u(x), oben o(x), Dicke d in z; mit Versteifungen
export function schott(x0, x1, u, o, d = .008, n = 16, r = 4) { const P = []; for (let i = 0; i <= n; i++) { const x = mix(x0, x1, i / n); P.push([x, u(x)]); } for (let i = n; i >= 0; i--) { const x = mix(x0, x1, i / n); P.push([x, o(x)]); } return eins(platte(P, d), ...Array.from({ length: r }, (_, i) => { const x = mix(x0, x1, (i + .5) / r), a = u(x), b = o(x); return an(box(.05, b - a - .02, d * 6, 0), x, (a + b) / 2, 0); })); }
// Gebogenes Blech mit Waffelmuster: schräge Stege unter 45 Grad auf der Innenseite, aus dem vollen Blech gefräst
export function waffel(r, y0, y1, a0, a1, d, h = .02, weit = .25, steg = .006, rand = .07) {
  const t = [rev([[r - d, y0], [r, y0], [r, y1], [r - d, y1]], 96, a0, a1)], B = (a1 - a0) * r, H = y1 - y0, b0 = rand, b1 = B - rand, h0 = rand, h1 = H - rand, o = new Netz(), s = weit * Math.SQRT2, ri = r - d;
  for (const k of [1, -1]) for (let c = k > 0 ? b0 - H : b0; c < (k > 0 ? b1 : b1 + H); c += s) { // Gerade u = c + k·w
    let w0 = h0, w1 = h1; if (k > 0) { w0 = max(w0, b0 - c); w1 = min(w1, b1 - c); } else { w0 = max(w0, c - b1); w1 = min(w1, c - b0); } if (w1 - w0 < .05) continue; const m = max(1, ceil((w1 - w0) / .35)); let vor; const q = steg * Math.SQRT1_2;
    for (let i = 0; i <= m; i++) { const w = mix(w0, w1, i / m), e = [-1, 1].map(z => [0, 1].map(x => { const u = c + k * w + z * q, a = a0 + u / r, R = ri - x * h; return [R * cos(a), y0 + w - z * k * q, -R * sin(a)]; })); if (vor) { const f = (a, b, c2, d2, n) => { const A = v(...a), N = v(...b).sub(A).cross(v(...d2).sub(A)).normalize(); const g = N.dot(v(...n)) < 0; if (g) N.negate(); const l = [a, b, c2, d2].map(p => o.punkt(...p, N.x, N.y, N.z)); g ? o.vier(l[3], l[2], l[1], l[0]) : o.vier(...l); }; const a = a0 + (c + k * w) / r, tx = v(-sin(a), -k, -cos(a)), nach = v(-cos(a), 0, sin(a)); f(vor[0][0], e[0][0], e[0][1], vor[0][1], tx.clone().negate()); f(vor[1][0], e[1][0], e[1][1], vor[1][1], tx); f(vor[0][1], e[0][1], e[1][1], vor[1][1], nach); } vor = e; }
  }
  t.push(o.fertig()); for (const [u, w] of [[y0, y0 + rand], [y1 - rand, y1]]) t.push(rev([[ri - h * .8, u], [ri, u], [ri, w], [ri - h * .8, w]], 96, a0, a1)); for (const [u, w] of [[a0, a0 + rand / r], [a1 - rand / r, a1]]) t.push(rev([[ri - h * .8, y0], [ri, y0], [ri, y1], [ri - h * .8, y1]], 96, u, w)); return eins(...t);
}
// Kegelige Schale mit rechteckigen Ausschnitten: L = [[a0, a1, y0, y1], …]. ganz: einmal herum
export function lochschale(r0, r1, y0, y1, a0, a1, d, L = [], n = 96) {
  const ganz = a1 - a0 > TAU - 1e-6, o = new Netz(), nei = (r1 - r0) / (y1 - y0), q = 1 / sqrt(1 + nei * nei), ordne = l => [...new Set(l.map(x => +x.toFixed(6)))].sort((a, b) => a - b), A = ordne([...Array.from({ length: ceil(n * (a1 - a0) / TAU) + 1 }, (_, i, N = ceil(n * (a1 - a0) / TAU)) => a0 + (a1 - a0) * i / N).filter(a => !L.some(l => abs(a - l[0]) < .012 || abs(a - l[1]) < .012)), ...L.flatMap(l => [l[0], l[1]]), a0, a1]), Y = ordne([y0, y1, ...L.flatMap(l => [l[2], l[3]])]);
  const auf = (i, j) => { const a = (A[i] + A[i + 1]) / 2, y = (Y[j] + Y[j + 1]) / 2; return j >= 0 && j < Y.length - 1 && !L.some(l => a > l[0] && a < l[1] && y > l[2] && y < l[3]); }, r = y => r0 + (y - y0) * nei, P = (a, y, t) => [(r(y) - t * q) * cos(a), y + t * nei * q, -(r(y) - t * q) * sin(a)], N = (a, s) => [s * q * cos(a), -s * nei * q, -s * q * sin(a)], m = A.length - 1;
  for (let i = 0; i < m; i++) for (let j = 0; j < Y.length - 1; j++) { if (!auf(i, j)) continue; const [a, b, u, w] = [A[i], A[i + 1], Y[j], Y[j + 1]], e = (t, s) => [[a, u], [b, u], [b, w], [a, w]].map(([x, y]) => o.punkt(...P(x, y, t), ...N(x, s), x * r0, y)), f = e(0, 1), g = e(d, -1); o.vier(...f); o.vier(g[3], g[2], g[1], g[0]);
    const kante = (x1, v1, x2, v2, n2) => { const z = [[x1, v1, 0], [x2, v2, 0], [x2, v2, d], [x1, v1, d]].map(([x, y, t]) => o.punkt(...P(x, y, t), ...n2)); o.vier(z[3], z[2], z[1], z[0]); };
    if (!auf(i, j - 1)) kante(a, u, b, u, [0, -1, 0]); if (!auf(i, j + 1)) kante(b, w, a, w, [0, 1, 0]); const li = ganz ? (i + m - 1) % m : i - 1, re = ganz ? (i + 1) % m : i + 1; if (li < 0 || !auf(li, j)) kante(a, w, a, u, [sin(a), 0, cos(a)]); if (re >= m || !auf(re, j)) kante(b, u, b, w, [-sin(b), 0, -cos(b)]); }
  return o.fertig();
}
