// 3D: das Gerät, die Spitze über dem Kupfer, die Keramik, das Abtasten, das Schieben eines Atoms, das fertige Bild als Landschaft
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, bauer, dreher, leitung, einpassen, aufsBild, punkt } from './buehne.js';
import { A, LAGE, R_CU, R_FE, R_W, LUECKE, lage, mulde, auflage, wellen, ring, vieleck } from './rechnung.js';
const { sin, cos, PI, min, max, abs, exp, sqrt, hypot, floor, round } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a = 0, b = 1) => min(b, max(a, x));
const std = o => new T.MeshStandardMaterial(o), phys = o => new T.MeshPhysicalMaterial(o);
const KUPFER = '#d9814a', KUPFER2 = '#e59a62', WOLFRAM = '#a9b6c9', EISEN = '#7fb2ff';
export const M = 3, FELD = 4.4, RINGFELD = 17.5, N1 = 200, N2 = 220, ZEILEN = 24;            // Einheiten je nm in den Atommodellen; Kantenlänge der Bilder in nm; Gitterpunkte

const kugelform = new T.SphereGeometry(1, 20, 14);
function kugeln(o, liste, rauh = .34) {                                         // [x, y, z, Radius, Farbe] in nm
  const k = new T.InstancedMesh(kugelform, std({ roughness: rauh, metalness: .55 }), liste.length), m = new T.Matrix4(), f = new T.Color(); liste.forEach(([x, y, z, r, c], i) => { k.setMatrixAt(i, m.makeScale(r, r, r).setPosition(x, y, z)); k.setColorAt(i, f.set(c)); }); k.castShadow = k.receiveShadow = true; k.frustumCulled = false; o.add(k); return k;
}
// Kupferblock: obere Lage ganz, darunter nur, was man von vorn und von den Seiten sieht
function block(x0, x1, z0, z1, tief = 3) { const L = []; for (let n = 0; n > -tief; n--) for (const [x, y, z] of lage(n, x0, x1, z0, z1)) if (!n || z > z1 - .5 || x < x0 + .3 || x > x1 - .3) L.push([x, y, z, R_CU, n & 1 ? KUPFER2 : KUPFER]); return L; }
// Wolframspitze: unten ein einziges Atom (Mittelpunkt im Ursprung), darüber immer größere Lagen
function spitze(o, lagen = 11) { const g = new T.Group(), a = 2 * R_W, L = []; for (let n = 0; n < lagen; n++) { const y = n * a * sqrt(2 / 3); for (let j = 0; j <= n; j++) for (let i = 0; i <= n - j; i++) L.push([(i + j / 2 - n / 2) * a, y, (j * sqrt(3) / 2 - n * sqrt(3) / 6) * a, R_W, n ? '#' + new T.Color(WOLFRAM).lerp(new T.Color('#0d1016'), klemm((n - lagen * .45) / (lagen * .5)) ** .8).getHexString() : '#eef4ff']); } kugeln(g, L, .28); g.rotation.y = .5; o.add(g); return g; }

// Leuchtende Punkte: Elektronen
class Schwarm {
  constructor(o, n, groesse) { this.n = n; this.p = new Float32Array(n * 3).fill(99); this.f = new Float32Array(n * 3); this.c = new T.Color('#62c4ff'); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('color', new T.BufferAttribute(this.f, 3)); const q = new T.Points(g, new T.PointsMaterial({ map: punkt(), size: groesse, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); q.frustumCulled = false; q.renderOrder = 5; o.add(q); }
  setz(i, x, y, z, h) { const k = i * 3; this.p[k] = x; this.p[k + 1] = y; this.p[k + 2] = z; this.f[k] = this.c.r * h; this.f[k + 1] = this.c.g * h; this.f[k + 2] = this.c.b * h; }
  fertig() { this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true; }
}

// Farben des Bildes: tief dunkelblau, hoch fast weiß. Selbst gewählt, das Mikroskop kennt nur Höhen.
const STUFEN = [[0, 16, 20, 62], [.28, 70, 38, 120], [.52, 190, 76, 84], [.75, 250, 168, 78], [1, 255, 246, 214]];
export function farbe(v) { v = klemm(v); let i = 1; while (i < STUFEN.length - 1 && v > STUFEN[i][0]) i++; const a = STUFEN[i - 1], b = STUFEN[i], k = (v - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * k); }
const catmull = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
function groesser(q, n, N, aus) { const Z = new Float32Array(N * n), h = (f, i) => f(min(n - 1, max(0, i))); for (let j = 0; j < n; j++) for (let i = 0; i < N; i++) { const u = i / (N - 1) * (n - 1), k = min(n - 2, floor(u)), t = u - k, f = x => q[j * n + x]; Z[j * N + i] = catmull(h(f, k - 1), f(k), h(f, k + 1), h(f, k + 2), t); } for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const u = j / (N - 1) * (n - 1), k = min(n - 2, floor(u)), t = u - k, f = y => Z[y * N + i]; aus[j * N + i] = catmull(h(f, k - 1), f(k), h(f, k + 1), h(f, k + 2), t); } return aus; }

export class Szene {
  constructor(canvas) {
    this.r = zeichner(canvas); this.s = new T.Scene(); licht(this.r, this.s); this.s.environmentIntensity = .9; this.k = new T.PerspectiveCamera(30, 1, .1, 120); this.dreh = { a: 0, b: 0 }; this.dichte = min(2, window.devicePixelRatio || 1); this.t = 0;
    this.st = { stahl: std({ color: '#cfd5de', metalness: 1, roughness: .24 }), eisen: std({ color: '#8b95a3', metalness: .85, roughness: .38 }), kupfer: std({ color: '#dd8a52', metalness: .95, roughness: .28 }), gold: std({ color: '#eec25f', metalness: 1, roughness: .26 }), keramik: phys({ color: '#f4efe2', roughness: .3, clearcoat: .7 }), dunkel: std({ color: '#1b212b', roughness: .45, metalness: .3 }), boden: std({ color: '#0d1118', roughness: .6 }), rot: std({ color: '#c3352b', roughness: .5 }), blau: std({ color: '#2c58c4', roughness: .5 }), wolfram: std({ color: '#b9c4d4', metalness: 1, roughness: .25 }) };
    this.g = {}; for (const n of ['geraet', 'nah', 'piezo', 'tast', 'zieh', 'relief']) { this.g[n] = new T.Group(); this.s.add(this.g[n]); } for (const n of ['nah', 'tast', 'zieh']) this.g[n].scale.setScalar(M);
    this.baueGeraet(); this.baueNah(); this.bauePiezo(this.g.piezo, 1, this.pz = {}); this.baueTast(); this.baueZieh(); this.baueRelief(); this.zeig('geraet');
    // Ansichten: Mitte, Breite, Höhe, Blick von der Seite und von oben
    this.B = { vorn: { m: V(0, .1, 0), w: 6.6, h: 8.6, a: 24, b: 12 }, nah: { m: V(0, 1.25 * M, 0), w: 2.9 * M, h: 3.5 * M, a: 8, b: 9 }, piezo: { m: V(0, .15, 0), w: 4.4, h: 7.2, a: 14, b: 7 }, zeile: { m: V(0, .85 * M, 0), w: 4.9 * M, h: 2.9 * M, a: 4, b: 14 }, tast: { m: V(0, .5 * M, 0), w: 5.7 * M, h: 4 * M, a: 20, b: 36 }, zieh: { m: V(0, .55 * M, 0), w: 4.1 * M, h: 2.9 * M, a: -12, b: 30 }, oben: { m: V(0, 0, 0), w: 7.1, h: 7.1, a: 0, b: 78 }, schraeg: { m: V(0, .1, 0), w: 7.8, h: 5.4, a: 24, b: 30 } };
    this.blick = { ...this.B.vorn, m: this.B.vorn.m.clone() }; this.fahrt = null;
  }
  zeig(n) { this.jetzt = n; for (const i in this.g) this.g[i].visible = i === n; }
  fahr(n, d) { const z = this.B[n]; if (!d) { this.blick = { ...z, m: z.m.clone() }; this.fahrt = null; } else this.fahrt = { t: 0, d, von: { ...this.blick, m: this.blick.m.clone() }, zu: z }; }

  // ---------- Keramikröhre mit Spitze über dem Kupfer. Oben fest, sie wird nach unten länger ----------
  bauePiezo(o, f, t) {
    const s = this.st, g = new T.Group(), m = bauer(g); g.scale.setScalar(f); o.add(g); t.g = g;
    m(dreher([[0, 3.5], [1.02, 3.5], [1.08, 3.44], [1.08, 2.96], [1.02, 2.9], [0, 2.9]]), s.stahl);
    const rohr = t.rohr = new T.Group(); rohr.position.y = 2.9; g.add(rohr); m(dreher([[.5, 0], [.62, 0], [.62, -3], [.5, -3], [.5, 0]]), s.keramik, 0, 0, 0, rohr);
    for (let i = 0; i < 4; i++) m(new T.CylinderGeometry(.632, .632, 2.5, 20, 1, true, i * PI / 2 + .14, PI / 2 - .28), Object.assign(s.gold.clone(), { side: T.DoubleSide }), 0, -1.5, 0, rohr);
    const u = t.unten = new T.Group(); g.add(u); m(dreher([[0, 0], [.6, 0], [.64, -.04], [.64, -.24], [.58, -.3], [.2, -.3], [.17, -.34], [.17, -.72], [.13, -.76], [0, -.76]]), s.stahl, 0, 0, 0, u); m(dreher([[0, -.7], [.055, -.7], [.055, -1.25], [.035, -1.42], [.006, -1.72], [0, -1.73]], 32), s.wolfram, 0, 0, 0, u);
    m(new T.CylinderGeometry(1.35, 1.4, .4, 72), s.kupfer, 0, -2.75, 0); m(new T.CylinderGeometry(1.75, 1.8, .3, 72), s.stahl, 0, -3.1, 0);
    for (const x of [1, -1]) m(leitung((f < 1 ? [[.6, 1.9, .28], [1.3, 1.9, .6], [1.9, .6, .8], [2, -1.5, .9], [2.1, -3.2, 1]] : [[.6, 1.9, .28], [1.15, 1.8, .5], [1.5, 2.5, .3], [1.45, 3.6, 0], [1.3, 4.4, -.3]]).map(([a, b, c]) => [a * x, b, c]), .035), x > 0 ? s.rot : s.blau);
    const marke = t.marke = new T.Group(); for (const x of [-1, 1]) { const q = new T.Mesh(new T.BoxGeometry(.5, .018, .018), new T.MeshBasicMaterial({ color: '#ffc52e' })); q.position.set(x * .42, -1.83, 0); marke.add(q); } g.add(marke); marke.visible = false; t.laenger = k => { rohr.scale.y = 1 + k * .15; u.position.y = -.1 - k * .45; }; t.laenger(0);
  }
  // ---------- das ganze Gerät: an Federn aufgehängt ----------
  baueGeraet() {
    const o = this.g.geraet, s = this.st, m = bauer(o); m(new T.CylinderGeometry(3.05, 3.15, .1, 96), s.stahl, 0, -3.55, 0); m(new T.CylinderGeometry(3.15, 3.15, .37, 96), s.stahl, 0, -3.785, 0); for (let i = 0; i < 12; i++) m(new T.CylinderGeometry(.11, .11, .12, 6), s.eisen, 2.85 * sin(i * 30 * G), -3.45, 2.85 * cos(i * 30 * G));
    const haengt = this.haengt = new T.Group(); o.add(haengt);
    for (const w of [60, 180, 300]) { const x = 2.32 * sin(w * G), z = 2.32 * cos(w * G); m(dreher([[0, 3.75], [.13, 3.75], [.17, 3.7], [.17, -3.5], [0, -3.5]], 32), s.stahl, x, 0, z); }
    m(dreher([[1.3, 3.75], [2.5, 3.75], [2.56, 3.7], [2.56, 3.52], [2.5, 3.46], [1.3, 3.46], [1.24, 3.52], [1.24, 3.7], [1.3, 3.75]], 96), s.stahl);
    const P = []; for (let i = 0; i <= 420; i++) { const k = i / 420, a = k * 26 * PI, r = .15; P.push(V(r * cos(a), -k * 2.6, r * sin(a))); } const feder = new T.TubeGeometry(new T.CatmullRomCurve3(P), 620, .026, 6);
    for (const w of [0, 120, 240]) { const x = 1.75 * sin(w * G), z = 1.75 * cos(w * G); m(feder, s.stahl, x, 3.42, z); m(dreher([[0, .84], [.05, .84], [.05, .62], [0, .62]], 16), s.stahl, x, 0, z, haengt); }
    m(dreher([[.5, .62], [1.98, .62], [2.03, .57], [2.03, .36], [1.98, .31], [.5, .31], [.5, .62]], 96), s.kupfer, 0, 0, 0, haengt); m(dreher([[1, -2.35], [1.98, -2.35], [2.03, -2.4], [2.03, -2.62], [1.98, -2.67], [0, -2.67], [0, -2.35], [1, -2.35]], 96), s.kupfer, 0, 0, 0, haengt);
    for (const w of [60, 180, 300]) m(new T.CylinderGeometry(.08, .08, 2.7, 24), s.stahl, 1.6 * sin(w * G), -1.02, 1.6 * cos(w * G), haengt);
    const t = this.pg = {}; this.bauePiezo(haengt, .44, t); t.g.position.y = -.92;      // Deckplatte der Röhre steckt im Ring, der Halter steht auf der unteren Platte
  }
  // ---------- Spitze über glattem Kupfer ----------
  baueNah() { const o = this.g.nah; kugeln(o, block(-1.55, 1.55, -1.1, 1.1, 4)); this.nsp = spitze(o, 12); this.el = new Schwarm(o, 46, .2 * M); this.glut = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: '#58b6ff', transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); o.add(this.glut); }
  // ---------- Stufe und einzelne Atome, zum Abtasten ----------
  baueTast() {
    const o = this.g.tast, f = FELD / 2 + .2, eis = [[-1.15, .12], [-.2, -1.2], [-1.5, -1.25], [.05, 1.6]].map(p => mulde(...p)), loch = lage(0, -.1, .4, .6, 1)[0], oben = lage(1, .75, f, -f, f), y = z => auflage(...z, lage(0, -2.5, 2.5, -2.5, 2.5), R_CU + R_FE), eo = mulde(1.6, .75, 1);
    const L = block(-f, f, -f, f).filter(q => hypot(q[0] - loch[0], q[1], q[2] - loch[2]) > .01); L.push(...lage(-1, loch[0] - .3, loch[0] + .3, loch[2] - .3, loch[2] + .3).map(q => [...q, R_CU, KUPFER2]), ...oben.map(q => [...q, R_CU, '#eeb07c'])); this.zeileZ = eis[0][1];
    const auf = [...eis.map(p => [p[0], y(p), p[1], R_FE, EISEN]), [eo[0], auflage(...eo, oben, R_CU + R_FE), eo[1], R_FE, EISEN]]; L.push(...auf); this.tk = kugeln(o, L); this.tkL = L; this.tsp = spitze(o, 8); this.atomX = eis[0][0];
    this.top = L.filter(q => q[1] > -.3).map(q => [q[0], q[1], q[2], q[3]]); this.te = new Schwarm(o, 14, .17 * M);
    // Höhe, die die Spitze hält (Mittelpunkt des letzten Atoms), und das Bild daraus
    const R = R_W + LUECKE, n = 90, roh = new Float32Array(n * n); this.hoehe = (x, z) => { let h = -9; for (const q of this.top) { const d = (q[0] - x) ** 2 + (q[2] - z) ** 2, k = (R + q[3]) ** 2; if (d < k) h = max(h, q[1] + sqrt(k - d)); } return h; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i / (n - 1) - .5) * FELD, z = (j / (n - 1) - .5) * FELD; let h = -9; for (const q of this.top) { const d = (q[0] - x) ** 2 + (q[2] - z) ** 2, k = .0484 + q[3] * .44; if (d < k) h = max(h, q[1] + sqrt(k - d)); } roh[j * n + i] = h; }
    const u = groesser(roh, n, N1, new Float32Array(N1 * N1)); let lo = 9, hi = -9; for (const q of u) { lo = min(lo, q); hi = max(hi, q); } this.feld1 = u.map(q => klemm((q - lo) / (hi - lo))); this.feld1 = weich(this.feld1, N1); for (let n = 0; n < 3; n++) { const w = weich(this.feld1, N1), q = [0, 2].map(i => (loch[i] / FELD + .5) * (N1 - 1)); this.feld1.forEach((v, i) => { const d = hypot(i % N1 - q[0], floor(i / N1) - q[1]) / 11; if (d < 1.6) this.feld1[i] += (w[i] - v) * max(0, 1 - d * d) - .034 * exp(-d * d * 5); }); }
    this.spurP = new Float32Array(600 * 3); this.spur = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: '#ffd84a' })); this.spur.frustumCulled = false; o.add(this.spur); this.spurBis = -9;
    // Zeilen beim Abtasten: die aktuelle leuchtet, die Strecke davor ist blass vorgezeichnet, fertige bleiben dünn stehen
    const hell = this.spur.material, blass = new T.MeshBasicMaterial({ color: '#fff3c0', transparent: true, opacity: .45, depthWrite: false }), alt = new T.MeshBasicMaterial({ color: '#ffd84a', transparent: true, opacity: .3, depthWrite: false });
    this.zeilen = Array.from({ length: ZEILEN }, (_, k) => { const z = ((k + .5) / ZEILEN - .5) * FELD, P = []; for (let i = 0; i <= 44; i++) { const x = (i / 44 - .5) * FELD * (k % 2 ? -1 : 1); P.push(V(x, this.hoehe(x, z), z)); } const q = new T.CatmullRomCurve3(P), g = new T.Group(); for (const [d, m] of [[.034, hell], [.014, blass], [.009, alt]]) { const e = new T.Mesh(new T.TubeGeometry(q, 88, d, 6), m); g.add(e); } g.visible = false; o.add(g); return g; });
  }
  // Atome unter der aktuellen Zeile leuchten auf
  beleuchte(z) { if (z === this.zhell) return; this.zhell = z; const c = new T.Color(), h = new T.Color('#fff0a0'); this.tkL.forEach((q, i) => { c.set(q[4]); if (z !== null && q[4] !== EISEN && abs(q[2] - z) < .115 && q[1] > -.05) c.lerp(h, .8); this.tk.setColorAt(i, c); }); this.tk.instanceColor.needsUpdate = true; }
  zeigeZeilen(Z) { const lauf = Z.spur === 1 && !Z.zeile; this.beleuchte(lauf ? ((Z.reihe + .5) / ZEILEN - .5) * FELD : null); this.zeilen.forEach((g, k) => { const an = Z.spur === 1 && !Z.zeile && k === Z.reihe, fertig = Z.spur === 1 && !Z.zeile && k < Z.reihe; g.visible = an || fertig; g.children[0].visible = g.children[1].visible = an; g.children[2].visible = fertig; if (an) g.children[0].geometry.setDrawRange(0, Math.ceil(Z.anteil * 88) * 36); }); }
  zeichneSpur(x) { if (abs(x - this.spurBis) < .012) return; this.spurBis = x; const P = []; for (let q = XA; q <= x; q += .04) P.push(V(q, this.hoehe(q, this.zeileZ), this.zeileZ)); P.push(V(x, this.hoehe(x, this.zeileZ), this.zeileZ)); this.spur.visible = P.length > 2; if (P.length < 3) return; this.spur.geometry.dispose(); this.spur.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(P), P.length * 2, .022, 8); }
  // ---------- ein Atom schieben ----------
  baueZieh() {
    const o = this.g.zieh, L = block(-2, 2, -1.15, 1.15), cu = lage(0, -2.3, 2.3, -1.4, 1.4); kugeln(o, L); const r = R_CU + R_FE, z = mulde(0, 0)[1], x0 = mulde(-1.5, z)[0]; this.zz = z; this.zx0 = x0; this.zx1 = x0 + 9 * A; this.zh = x => auflage(x, z, cu, r);
    // Reihe quer zum Weg mit einer Lücke: rechts davon wartet der Platz
    const reihe = [-3, -2, -1, 1, 2, 3].map(i => mulde(this.zx1 + (abs(i) & 1 ? A / 2 : 0), z + i * A * sqrt(3) / 2)); kugeln(o, reihe.map(([x, q]) => [x, auflage(x, q, cu, r), q, R_FE, EISEN]), .3);
    this.zatom = kugeln(o, [[0, 0, 0, R_FE, '#bfe0ff']], .25); this.zsp = spitze(o, 7); this.ze = new Schwarm(o, 20, .15 * M);
    const k = this.zring = new T.Mesh(new T.TorusGeometry(.17, .014, 10, 48), new T.MeshBasicMaterial({ color: '#7ff0a8' })); k.rotation.x = PI / 2; k.position.set(this.zx1, .2, z); o.add(k);
  }
  // ---------- das Bild als Landschaft ----------
  baueRelief() {
    const o = this.g.relief, mat = phys({ vertexColors: true, roughness: .36, metalness: .1, clearcoat: .35, clearcoatRoughness: .3 }); this.fl = {};
    for (const [n, N] of [['eins', N1], ['zwei', N2]]) { const g = new T.PlaneGeometry(6, 6, N - 1, N - 1); g.rotateX(-PI / 2); g.setAttribute('color', new T.BufferAttribute(new Float32Array(N * N * 3), 3)); const q = new T.Mesh(g, mat); q.receiveShadow = q.castShadow = true; q.frustumCulled = false; o.add(q); this.fl[n] = q; const r = new T.Mesh(new T.BoxGeometry(6.02, .3, 6.02), this.st.dunkel); r.position.y = -.42; o.add(r); }
    this.forme('eins', this.feld1, N1, .62); this.P = []; this.hoch = new Float32Array(N2 * N2); this.klein = new Float32Array(64 * 64); this.stelle([]);
  }
  forme(n, f, N, hub, tief = 0) { const g = this.fl[n].geometry, p = g.attributes.position, c = g.attributes.color, q = new T.Color(); for (let i = 0; i < N * N; i++) { p.array[i * 3 + 1] = (f[i] - tief) * hub; const [r, gr, b] = farbe(f[i]); q.setRGB(r / 255, gr / 255, b / 255, T.SRGBColorSpace); c.array[i * 3] = q.r; c.array[i * 3 + 1] = q.g; c.array[i * 3 + 2] = q.b; const x = i % N, z = floor(i / N); if (!x || !z || x === N - 1 || z === N - 1) p.array[i * 3 + 1] = -.3; } p.needsUpdate = c.needsUpdate = true; g.computeVertexNormals(); }
  // Eisenatome P = [[x, z] in nm], dazu die Wellen der Elektronen, wie man sie mit dem Mikroskop sieht
  stelle(P) {
    this.P = P; wellen(P, 64, RINGFELD, this.klein); groesser(this.klein, 64, N2, this.hoch); const f = this.hoch, N = N2, s = RINGFELD / (N - 1); for (let i = 0; i < f.length; i++) f[i] = .32 + .17 * Math.tanh(f[i] * .95);
    const r = Math.ceil(1.0 / s); for (const [x, z] of P) { const u = (x / RINGFELD + .5) * (N - 1), v = (z / RINGFELD + .5) * (N - 1); for (let j = max(0, floor(v) - r); j <= min(N - 1, floor(v) + r); j++) for (let i = max(0, floor(u) - r); i <= min(N - 1, floor(u) + r); i++) { const d = ((i - u) ** 2 + (j - v) ** 2) * s * s, k = exp(-d / .085); f[j * N + i] += (1 - f[j * N + i]) * k; } } this.forme('zwei', f, N, .85, .32);
  }
  aufFlaeche(x, y) { const q = new T.Raycaster(); q.setFromCamera(new T.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2), this.k); const p = V(); return q.ray.intersectPlane(new T.Plane(V(0, 1, 0), -.3), p) && (this.g.relief.worldToLocal(p), [p.x / 6 * RINGFELD, p.z / 6 * RINGFELD]); }

  // ---------- Takt ----------
  strahl(e, zahl, von, bis, weit, tempo = .9) { for (let i = 0; i < e.n; i++) { const an = i < zahl, k = (this.t * tempo + zufall(i, 1)) % 1, w = zufall(i, 2) * 6.28, r = weit * sqrt(zufall(i, 3)), a = cos(w) * r, b = sin(w) * r; if (!an) { e.setz(i, 99, 99, 99, 0); continue; } const q = r * r / .3; e.setz(i, von.x + (bis.x - von.x) * k + a * (.35 + k), von.y - q * .1 + (bis.y - von.y) * k, von.z + (bis.z - von.z) * k + b * (.35 + k), min(1, k * 6, (1 - k) * 6) * .95); } e.fertig(); }
  stell(Z, dt) {
    this.t += dt; if (this.fahrt) { const f = this.fahrt; f.t += dt; const k = glatt(klemm(f.t / f.d)); for (const i of ['w', 'h', 'a', 'b']) this.blick[i] = f.von[i] + (f.zu[i] - f.von[i]) * k; this.blick.m.lerpVectors(f.von.m, f.zu.m, k); if (k >= 1) this.fahrt = null; }
    const o = this.jetzt; if (o === 'geraet') this.haengt.position.y = .012 * sin(this.t * 1.7);
    if (o === 'nah') { const d = this.dz = (this.dz ?? Z.d) + (Z.d - (this.dz ?? Z.d)) * (1 - exp(-dt * 14)), y = R_CU + d + R_W, k = klemm((1.5 - d) / .9); this.nsp.position.y = y; this.strahl(this.el, 1 + k * k * 44, V(0, y - R_W, 0), V(0, R_CU, 0), .05 + .1 * k, 1.05); this.glut.position.set(0, R_CU + d / 2, .12); this.glut.scale.set(.55 * M / 3, d * 1.5, 1); this.glut.material.opacity = k * k * .75; }
    if (o === 'piezo') { this.pv = (this.pv ?? 0) + (Z.volt - (this.pv ?? 0)) * (1 - exp(-dt * 12)); this.pz.laenger(this.pv); this.pz.marke.visible = Z.volt > .02; }
    if (o === 'tast') { const x = Z.x, z = Z.zeile ? this.zeileZ : Z.z, y = this.hoehe(x, z); this.tsp.position.set(x, y, z); this.spur.visible = Z.zeile; if (Z.zeile) this.zeichneSpur(x); this.zeigeZeilen(Z); const q = this.naechste(x, y, z); this.strahl(this.te, 14, V(x, y - R_W, z), q, .07, 1.3); }
    if (o === 'zieh') { const ax = this.ax = (this.ax ?? Z.ax) + (Z.ax - (this.ax ?? Z.ax)) * (1 - exp(-dt * 16)), x = rast(ax, this.zx0), y = this.zh(x); this.zatom.position.set(x, y, this.zz); this.ag = (this.ag ?? Z.gap) + (Z.gap - (this.ag ?? Z.gap)) * (1 - exp(-dt * 5)); const sx = klemm(ax, this.zx0, this.zx1), sy = this.zh(this.zx0) + .04 + R_FE + R_W + this.ag; this.zsp.position.set(sx, sy, this.zz); this.zring.visible = abs(x - this.zx1) > .02; this.strahl(this.ze, 20, V(sx, sy - R_W, this.zz), V(x, y + R_FE, this.zz), .05, 1.4); }
    if (o === 'relief') { this.fl.eins.visible = Z.feld === 1; this.fl.zwei.visible = Z.feld === 2; this.g.relief.rotation.y = Z.rund; const b = this.B.oben, c = this.B.schraeg, k = this.rk = (this.rk ?? Z.kipp) + (Z.kipp - (this.rk ?? Z.kipp)) * (1 - exp(-dt * 9)); for (const i of ['w', 'h', 'a', 'b']) this.blick[i] = b[i] + (c[i] - b[i]) * k; this.blick.m.lerpVectors(b.m, c.m, k); }
  }
  naechste(x, y, z) { let b = null, d = 99; for (const q of this.top) { const e = hypot(q[0] - x, q[1] - y, q[2] - z) - q[3]; if (e < d) { d = e; b = q; } } const v = V(x - b[0], y - b[1], z - b[2]).setLength(b[3]); return v.add(V(b[0], b[1], b[2])); }
  sofort() { for (const i of ['dz', 'pv', 'ax', 'ag', 'rk']) this[i] = undefined; this.spurBis = -9; }
  groesse(w, h) { if (this.w === w && this.h === h && this.dd === this.dichte) return; this.w = w; this.h = h; this.dd = this.dichte; this.r.setPixelRatio(this.dichte); this.r.setSize(w, h, false); this.k.aspect = w / h; }
  setze(frei) { const b = this.blick, e = einpassen({ w: this.w, h: this.h, frei, mitte: b.m, breite: b.w, hoehe: b.h, a: b.a * G + this.dreh.a, b: klemm(b.b * G + this.dreh.b, .03, 1.5) }); this.k.position.copy(e.ort); this.k.lookAt(b.m); this.k.setViewOffset(this.w, this.h, -e.x, -e.y, this.w, this.h); this.k.updateProjectionMatrix(); this.k.updateMatrixWorld(); }
  male(drei) { this.r.setClearColor('#0b0806', 1); if (drei) this.r.render(this.s, this.k); else this.r.clear(); }
  auf3D(p) { return aufsBild(p, this.k, this.w, this.h); }
}
export const XA = -1.9, XE = 1.9;
// Das Atom springt von Mulde zu Mulde: dazwischen kurz, in der Mulde lang
function rast(x, x0) { const u = (x - x0) / A, k = round(u), f = u - k; return x0 + (k + Math.sign(f) * .5 * (2 * abs(f)) ** 5) * A; }
function weich(f, N) { const o = new Float32Array(f.length); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0, n = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < N && y < N) { s += f[y * N + x]; n++; } } o[j * N + i] = s / n; } return o; }
const zufall = (i, j) => { const x = sin(i * 127.1 + j * 311.7) * 43758.5453; return x - floor(x); };
export { ring, vieleck };
