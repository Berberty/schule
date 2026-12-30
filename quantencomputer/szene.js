// Der Quantencomputer in Echtzeit (three.js), in drei Größenstufen, jede rund 8 Einheiten breit: Kühlturm, Chip, Wellen. Eigener Entwurf nach heutiger Bauart, ohne Vorbild einer Marke.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, dreher, leitung, leinwand, einpassen, aufsBild } from './buehne.js';
import { start, pruefe, teile, mische } from './logik.js';
const { sin, cos, min, max, abs, PI, floor, log, sign } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), stueck = (k, a, b) => glatt(min(1, max(0, (k - a) / (b - a))));
let saat = 7; const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;      // immer dasselbe Bild
const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const PLUS = new T.Color('#5cc8ff'), MINUS = new T.Color('#c58bff'), GUT = new T.Color('#7ff0a8'), ROT = new T.Color('#ff8d7a'), WEISS = new T.Color('#fff'), FEUER = new T.Color('#ffdcae');
const HALT = V(0, -2.2, .5), KLEIN = .15;                                      // Ort und Größe des Chips im Turm
const BY = [2.62, .87, -.88, -2.63], BH = 1.6, BB = 6, HUB = .66, WL = -1.92, WR = 1.84;      // vier Zeilen: Höhe, Größe; HUB: Ausschlag bei Stärke 1; WL, WR: Wellen zwischen Name links und Chance rechts

const kabel = (p, r, n) => new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => V(...q))), n, r, 6);      // sparsam, weil es Hunderte sind
const kasten = (b, h, t) => new T.BoxGeometry(b, h, t);
function tafel(b, t, h, r = .1, f = .02) {                                      // Platte mit runden Ecken und Fase, dem Betrachter zugewandt, hinten auf Null
  const s = new T.Shape(), x = b / 2 - f, z = t / 2 - f; r = min(r, x, z); s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
  return new T.ExtrudeGeometry(s, { depth: h - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, f);
}
function spiegelung(r, szene) {                                                 // kühles Licht aus großen Leuchtfeldern, dazu ein warmes für das Gold
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(kasten(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#2b3444', .45, 0, 0, 0, 40, 26, 40); for (const x of [-11, 11]) k('#ffffff', 9, x, 2, 15, 2.4, 17, .4); k('#eef5ff', 5, 0, 12.6, 4, 16, .4, 5); k('#ffe9c8', 2.6, -5, -12.5, 6, 9, .4, 9); k('#cfe2ff', 2.2, 8, -12.5, -4, 7, .4, 9); for (const x of [-19, 19]) k('#86b4ff', 5, x, 1, -6, .4, 18, 3); k('#ffffff', 1.1, 0, 4, 19.5, 9, 3, .3);      // zwei hohe Lichtwände, Decke, Aufheller von unten, kühle Kanten
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .015, .1, 60).texture; szene.environment = t; p.dispose();
}
function warmesStudio(r) {                                                       // nur für den goldenen Turm: schwarzer Raum mit schmalen, warmen Lichtwänden, daher der Glanz
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(kasten(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#6b3f14', .42, 0, 0, 0, 40, 26, 40); k('#fff0d0', 13, -10, 2, 13, 1.7, 17, .4); k('#ffe0ae', 10, 11, 1, 11, 1.2, 17, .4); k('#fff2d8', 7, 1, 11.5, 9, 13, .4, 2.4); k('#ffc678', 1.5, 0, -12.5, 5, 22, .4, 14); k('#ffe2b0', 6, -3, -12.4, 11, 7, .4, 1.4); for (const x of [-15, 15]) k('#ffb968', 6, x, 2, -12, 2.4, 18, .4); k('#ffd596', .9, 1, 2, 19.5, 11, 9, .3); k('#120802', 1, -5.4, 0, 18, 3, 24, .3); k('#120802', 1, 7.6, 0, 17, 3, 24, .3);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .012, .1, 60).texture; p.dispose(); return t;
}
const rang = (r, y) => { const g = r.map((a, i) => i).filter(i => r[i] * r[y] > 0); return g.indexOf(y) - (g.length - 1) / 2; };      // gleich schwingende Teile liegen knapp nebeneinander, damit man sie zählen kann
const std = o => new T.MeshStandardMaterial(o), leucht = f => new T.MeshBasicMaterial({ color: f, toneMapped: false });
const tex = (w, h, f) => { const t = new T.CanvasTexture(leinwand(w, h, f)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const stoffe = () => ({ gold: std({ color: '#f3c272', metalness: 1, roughness: .2 }), goldmatt: std({ color: '#e0ad5c', metalness: 1, roughness: .34 }), schliff: std({ color: '#f0c078', metalness: 1, roughness: .42, roughnessMap: mattglanz() }), stahl: std({ color: '#d3dae2', metalness: 1, roughness: .2 }), kupfer: std({ color: '#e08a55', metalness: 1, roughness: .28 }), schwarz: std({ color: '#161b23', roughness: .4, metalness: .55 }), graphit: std({ color: '#2c3542', roughness: .45, metalness: .6 }), kante: leucht('#7db4ff'), loch: std({ color: '#120d06', roughness: .7, metalness: .3 }) });

// Oberfläche des Chips: dunkler Metallfilm, darin helle Leiterbahnen. Koordinaten wie in der Szene, Chip 6 mal 6
const QB = [[-1.35, -.35], [1.35, -.35]];                                        // Mitten der beiden Quantenbits
const chipBild = nur => tex(2048, 2048, (g, w) => {
  const M = w / 6, X = x => (x + 3) * M, Y = y => (3 - y) * M; g.fillStyle = nur ? '#000' : '#5a6f93'; g.fillRect(0, 0, w, w);
  if (!nur) { const v = g.createLinearGradient(0, 0, w, w); v.addColorStop(0, '#7d95bd'); v.addColorStop(.5, '#4b6088'); v.addColorStop(1, '#6d83ad'); g.fillStyle = v; g.fillRect(0, 0, w, w); g.fillStyle = '#22304d'; for (let x = 10; x < w; x += 20) for (let y = 10; y < w; y += 20) g.fillRect(x, y, 5, 5); }      // Lochraster im Metallfilm
  g.lineJoin = g.lineCap = 'round'; const zug = p => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); }, bahn = p => { if (!nur) { zug(p); g.strokeStyle = '#7f97c0'; g.lineWidth = .16 * M; g.stroke(); zug(p); g.strokeStyle = '#060c1a'; g.lineWidth = .085 * M; g.stroke(); } zug(p); g.strokeStyle = nur ? '#123c78' : '#dbe7fb'; g.lineWidth = .03 * M; g.stroke(); };
  bahn([[-2.62, 2.45], [2.62, 2.45]]);                                           // Ausleseleitung
  for (const [x, y] of QB) { let h = y + 1.1, s = 1; const p = [[x, y + .93], [x, h]]; for (let i = 0; i < 9; i++) { p.push([x + s * .74, h], [x + s * .74, h + .125]); h += .125; s = -s; } p.push([x, h], [x, 2.36], [x + .8, 2.36]); bahn(p); }      // Mäander: Ausleseresonatoren
  { const p = [[-.45, -.35], [-.4, -.35]]; for (let i = 0; i < 9; i++) { const x = -.4 + i * .1; p.push([x, i % 2 ? .1 : -.8], [x + .1 * (i < 8), i % 2 ? .1 : -.8]); } p.push([.4, -.35], [.45, -.35]); bahn(p); }      // Kopplung zwischen beiden
  for (const [x, y] of QB) { const s = sign(x); bahn([[x, -2.62], [x, y - .98]]); bahn([[x + s * .55, -2.62], [x + s * .55, -2.1], [x + s * 1.2, -1.5], [x + s * 1.2, -.35], [x + s * .98, -.35]]); }      // Steuerleitungen
  if (nur) return; for (const [x, y] of QB) { g.fillStyle = '#060c1a'; const q = (a, b) => { g.beginPath(); g.roundRect(X(x - a), Y(y + b), 2 * a * M, 2 * b * M, .04 * M); g.fill(); }; q(.93, .24); q(.24, .93); }
  g.fillStyle = '#e8eefb'; for (let i = 0; i < 26; i++) { const c = -2.75 + i * .22; for (const [x, y] of [[c, 2.88], [c, -2.88], [2.88, c], [-2.88, c]]) g.fillRect(X(x) - .06 * M, Y(y) - .06 * M, .12 * M, .12 * M); } for (const [x, y] of [[-2.62, 2.45], [2.62, 2.45], ...QB.flatMap(([q]) => [[q, -2.62], [q + sign(q) * .55, -2.62]])]) { g.fillStyle = '#060c1a'; g.fillRect(X(x) - .13 * M, Y(y) - .13 * M, .26 * M, .26 * M); g.fillStyle = '#e8eefb'; g.fillRect(X(x) - .09 * M, Y(y) - .09 * M, .18 * M, .18 * M); }      // Anschlussflächen
});
const mattglanz = () => { const t = tex(256, 256, (g, w) => { for (let i = 0; i < w; i++) { const v = 196 + floor(zufall() * 26); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, i, w, 1); } }); t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(.12, .5); return t; };      // feiner Schliff
const schein = () => tex(4, 64, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); for (const [k, a] of [[0, 0], [.25, .06], [.42, .32], [.5, .75], [.58, .32], [.75, .06], [1, 0]]) v.addColorStop(k, `rgba(255,255,255,${a})`); g.fillStyle = v; g.fillRect(0, 0, w, h); });

// Eine Welle als leuchtender Schlauch. a: Stärke, phi: Drehung um die eigene Achse (180 Grad heißt umgedreht)
const N = 120, U = 7; let HOF;
class Welle {
  constructor(o, dick) {
    const g = this.geo = new T.BufferGeometry(), idx = []; this.p = new Float32Array((N + 1) * U * 3); this.n = new Float32Array((N + 1) * U * 3); for (let i = 0; i < N; i++) for (let j = 0; j < U; j++) { const a = i * U + j, b = i * U + (j + 1) % U; idx.push(a, b, a + U, b, b + U, a + U); }
    g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(this.n, 3)); g.setIndex(idx); this.dick = dick; this.mat = new T.MeshBasicMaterial({ color: PLUS, transparent: true, toneMapped: false }); this.e = new T.Mesh(g, this.mat); this.e.frustumCulled = false; this.e.renderOrder = 2; o.add(this.e);
    // Schleier zwischen Welle und Ruhelage, damit man die Stärke auf einen Blick sieht
    this.fp = new Float32Array((N + 1) * 6); const f = this.fg = new T.BufferGeometry(), fi = []; for (let i = 0; i < N; i++) fi.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); f.setAttribute('position', new T.BufferAttribute(this.fp, 3)); f.setIndex(fi); this.fm = new T.MeshBasicMaterial({ color: PLUS, transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }); this.fe = new T.Mesh(f, this.fm); this.fe.frustumCulled = false; o.add(this.fe);
    // Leuchthof: weiches Band um die Welle
    this.hp = new Float32Array((N + 1) * 6); const hg = this.hg = new T.BufferGeometry(), uv = new Float32Array((N + 1) * 4); for (let i = 0; i <= N; i++) uv.set([.5, 0, .5, 1], i * 4); hg.setAttribute('position', new T.BufferAttribute(this.hp, 3)); hg.setAttribute('uv', new T.BufferAttribute(uv, 2)); hg.setIndex(fi); this.hm = new T.MeshBasicMaterial({ color: PLUS, map: HOF ||= schein(), transparent: true, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }); this.he = new T.Mesh(hg, this.hm); this.he.frustumCulled = false; this.he.renderOrder = 1; o.add(this.he);
  }
  stell(y, z, a, phi, t, farbe, sicht = 1, schleier = .2) {
    this.e.visible = sicht > .01; this.he.visible = this.e.visible; this.fe.visible = this.e.visible && schleier > .005; if (!this.e.visible) return; const k = 2 * PI / 1.54, b = this.dick * 5, cy = cos(phi), cz = sin(phi), A = a * HUB, r = this.dick;
    for (let i = 0; i <= N; i++) {
      const x = WL + (WR - WL) * i / N, w = k * x - t, h = A * sin(w), s = A * k * cos(w), L = Math.hypot(1, s), nx = -s / L, nh = 1 / L;
      for (let j = 0; j < U; j++) { const q = j / U * 2 * PI, u = cos(q), v = sin(q), o = (i * U + j) * 3, X = nx * u, Y = nh * u * cy - v * cz, Zz = nh * u * cz + v * cy; this.n[o] = X; this.n[o + 1] = Y; this.n[o + 2] = Zz; this.p[o] = x + X * r; this.p[o + 1] = y + h * cy + Y * r; this.p[o + 2] = z + h * cz + Zz * r; }
      this.fp.set([x, y, z, x, y + h * cy, z + h * cz], i * 6); const S = s * cy, D = Math.hypot(1, S), hx = -S / D * b, hy = b / D; this.hp.set([x - hx, y + h * cy - hy, z + h * cz, x + hx, y + h * cy + hy, z + h * cz], i * 6);
    }
    this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = this.fg.attributes.position.needsUpdate = this.hg.attributes.position.needsUpdate = true; this.mat.color.copy(farbe).lerp(WEISS, .45); this.mat.opacity = sicht; this.hm.color.copy(farbe); this.hm.opacity = sicht * .8; this.fm.color.copy(farbe); this.fm.opacity = schleier * sicht;
  }
}

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .05, 300); this.dreh = { a: 0, b: 0 }; this.zeit = this.bilder = 0; this.dichte = 2; this.st = stoffe(); this.m = bauer(this.s); r.shadowMap.autoUpdate = false;
    spiegelung(r, this.s); this.s.environmentIntensity = .95; this.s.background = tex(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .72); v.addColorStop(0, '#22375c'); v.addColorStop(.5, '#101c35'); v.addColorStop(1, '#060a15'); g.fillStyle = v; g.fillRect(0, 0, w, w); });
    const l = new T.SpotLight('#f3f8ff', 1300, 60, 26 * G, .7, 2); l.position.set(10, 14, 14); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0006; l.shadow.normalBias = .03; const b = new T.DirectionalLight('#7fb0ff', 1.1); b.position.set(-8, 7, -9); this.s.add(l, l.target, b, this.himmel = new T.HemisphereLight('#b9d0f5', '#1c2636', .5)); this.strahler = l; this.kante = b;
    cv.addEventListener('webglcontextlost', () => { cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => { spiegelung(r, this.s); const w = warmesStudio(r); for (const q of this.turmstoffe) q.envMap = w; cv.style.visibility = ''; });
    this.g = {}; for (const n of ['turm', 'chip', 'wellen']) { this.g[n] = new T.Group(); this.s.add(this.g[n]); this['baue_' + n](this.g[n]); }
    // Blicke: m Mitte, b und h Ausschnitt, a und n Blick von der Seite und von oben
    this.B = { turm: { m: V(.1, .72, 0), b: 6.0, h: 8.2, a: -.12, n: -.07 }, turmNah: { m: HALT.clone(), b: 7 * KLEIN, h: 7 * KLEIN, a: 0, n: 0 }, chip: { m: V(0, .1, 0), b: 9.6, h: 9.2, a: -.34, n: -.42 }, chipNah: { m: V(QB[0][0], QB[0][1], .1), b: .7, h: .7, a: 0, n: 0 }, wellenWeit: { m: V(0, 0, 0), b: 26, h: 26, a: 0, n: 0 }, wellen: { m: V(0, 0, 0), b: 6.2, h: 7.2, a: -.1, n: .06 } };
    this.setzeStufe('turm'); this.blick = { ...this.B.turm }; this.fahrt = null;
  }
  setzeStufe(n) { this.wo = n; this.s.backgroundIntensity = n === 'turm' ? .07 : 1; for (const k in this.g) this.g[k].visible = k === n; }
  still(e) { e.castShadow = e.receiveShadow = false; return e; }
  viele(geo, mat, orte, o) { const e = new T.InstancedMesh(geo, mat, orte.length), M = new T.Matrix4(), q = new T.Quaternion(), hoch = V(0, 1, 0); orte.forEach(([x, y, z, d = 0, s = 1], i) => e.setMatrixAt(i, M.compose(V(x, y, z), q.setFromAxisAngle(hoch, d), V(1, s, 1)))); e.castShadow = e.receiveShadow = true; o.add(e); return e; }
  // ---------- Chip mit zwei Quantenbits in goldener Fassung. Steht im Turm klein und als eigene Stufe groß ----------
  chipteil(o, fein) {
    const { st, m, still } = this, film = this.film ||= std({ map: chipBild(false), emissiveMap: chipBild(true), emissive: '#ffffff', emissiveIntensity: 1, metalness: .8, roughness: .3 }), q = this.qm ||= std({ color: '#dfe9f8', metalness: 1, roughness: .2, emissive: PLUS, emissiveIntensity: .1 }), platine = this.pm ||= std({ color: '#0e1a2b', roughness: .35, metalness: .4 });
    m(tafel(9.2, 9.2, .5, .55, .07), st.schliff, 0, 0, -.72, o); m(tafel(8.2, 8.2, .2, .3, .03), platine, 0, 0, -.28, o); m(tafel(6.16, 6.16, .1, .06, .02), st.gold, 0, 0, -.14, o); m(tafel(6, 6, .12, .03, .01), st.graphit, 0, 0, -.08, o); still(m(new T.PlaneGeometry(5.98, 5.98), film, 0, 0, .045, o)).receiveShadow = true;
    for (const [x, y] of QB) { const s = new T.Shape(), a = .8, b = .13, p = [[-b, a], [b, a], [b, b], [a, b], [a, -b], [b, -b], [b, -a], [-b, -a], [-b, -b], [-a, -b], [-a, b], [-b, b]]; p.forEach((c, i) => i ? s.lineTo(...c) : s.moveTo(...c)); m(new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelSize: .014, bevelThickness: .014, bevelSegments: 3 }), q, x, y, .055, o); still(m(kasten(.05, .06, .03), leucht('#9fe0ff'), x, y - .87, .06, o)); }      // Kreuz mit winzigem Übergang am unteren Arm
    const rund = (r, h, n = 32) => new T.CylinderGeometry(r, r, h, n).rotateX(PI / 2); for (const x of [-4.28, 4.28]) for (const y of [-4.28, 4.28]) { m(rund(.17, .14), st.stahl, x, y, -.15, o); m(rund(.085, .02, 6), st.loch, x, y, -.075, o); } if (!fein) return;
    const M = new T.Matrix4(), dreh = (s, x, y, z) => M.makeRotationZ(s * PI / 2).multiply(new T.Matrix4().makeTranslation(x, y, z)), n = 26, w = new T.InstancedMesh(leitung([[0, 0, 0], [0, .08, .1], [0, .24, .14], [0, .42, .07], [0, .5, -.1]], .0105, 16), st.gold, 4 * n), pad = new T.InstancedMesh(kasten(.13, .3, .02), st.gold, 4 * n), ader = new T.InstancedMesh(kasten(.035, .42, .015), st.goldmatt, 4 * n); let i = 0; for (let s = 0; s < 4; s++) for (let j = 0; j < n; j++) { const x = -2.75 + j * .22; w.setMatrixAt(i, dreh(s, x, 2.88, .05)); pad.setMatrixAt(i, dreh(s, x, 3.42, -.075)); ader.setMatrixAt(i++, dreh(s, x, 3.78, -.075)); } w.castShadow = true; for (const e of [w, pad, ader]) { e.receiveShadow = true; o.add(e); }      // feine Golddrähte vom Chip zur Platine
  }
  baue_chip(o) {
    this.chipteil(o, true); this.puls = QB.map(([x]) => this.still(this.m(new T.SphereGeometry(.045, 14, 10), leucht('#c9f0ff'), x, -3, .07, o)));      // Steuerpulse laufen zu den Quantenbits
  }
  // ---------- Goldener Kühlturm: vier Scheiben, dazwischen Säulen und Kabel mit Schlaufen, darunter Kassetten mit Wendeln, ganz unten der Chip. Dieselbe Bauart wie im Bild der Startseite (bild/turm.py) ----------
  baue_turm(o) {
    const { m } = this, W = warmesStudio(this.r), S = 1.15, H0 = .35, warm = (c, r, x = {}) => std({ color: c, metalness: 1, roughness: r, envMap: W, envMapIntensity: 1, ...x }), D = 2 * PI;
    const gold = warm('#ffcd74', .19), blank = warm('#ffd27c', .1), matt = warm('#edbb66', .34), rot = warm('#f7b468', .22), hell = warm('#ffe9c0', .16), kab = warm('#ffdc9c', .18), glut = warm('#e0a04a', .4, { emissive: '#8a4a08', emissiveIntensity: .5 }), loch = std({ color: '#1c0e04', roughness: .8 }); this.turmstoffe = [gold, blank, matt, rot, hell, kab, glut];
    const pol = (r, a, y) => [cos(a) * r, y, -sin(a) * r], EB = [[3.27, 2.34], [2.13, 2.16], [1.05, 1.99], [0, 1.84]].map(([y, r]) => [H0 + y * S, r * S]), DI = .1;
    // je Sorte alle Orte sammeln, dann als eine Gruppe zeichnen. Ort: x, y, z, Drehung um die Hochachse, Streckung in der Höhe
    const sam = new Map(), setz = (geo, mat, ort) => { const k = geo.uuid + mat.uuid; if (!sam.has(k)) sam.set(k, [geo, mat, []]); sam.get(k)[2].push(ort); };
    const stift = new T.CylinderGeometry(.026, .026, .028, 6), bohr = new T.CylinderGeometry(.032, .032, .006, 12), buchse = dreher([[0, 0], [.03, 0], [.03, .045], [.022, .05], [.022, .085], [0, .09]], 6), stab = new T.CylinderGeometry(1, 1, 1, 6, 1, true), ring = new T.TorusGeometry(.128, .0135, 6, 26).rotateY(PI / 2);
    EB.forEach(([y, r], i) => {
      m(dreher([[0, 0], [r - .03, 0], [r - .01, .01], [r, .026], [r, .038], [r - .018, .042], [r - .018, .058], [r, .062], [r, DI - .026], [r - .01, DI - .01], [r - .03, DI], [0, DI]], 160), gold, 0, y, 0, o);
      for (const [q, n] of [[r - .085, 84], [r * .7, 54]]) for (let j = 0; j < n; j++) { const a = j / n * D, g = j % 3; for (const h of g ? [DI + .014, -.014] : [DI + .001, -.001]) setz(g ? stift : bohr, g ? blank : loch, pol(q, a, y + h)); }
    });
    const F = 9, draht = { dick: new T.CylinderGeometry(.019, .019, 1, 6, 1, true), duenn: new T.CylinderGeometry(.0135, .0135, 1, 5, 1, true) };
    for (let s = 0; s < 3; s++) {
      const ob = EB[s][0], [yu, r] = EB[s + 1], un = yu + DI, h = ob - un, mi = (ob + un) / 2, saeule = dreher([[0, 0], [.11, 0], [.115, .01], [.115, .08], [.08, .1], [.062, .115], [.062, h - .115], [.08, h - .1], [.115, h - .08], [.115, h - .01], [.11, h], [0, h]], 28);
      for (let i = 0; i < F; i++) {
        setz(saeule, gold, pol(r - .17, (i + .5) / F * D + .12, un)); const a = i / F * D + .12, tx = -sin(a), tz = -cos(a);
        for (let k = 0; k < 3; k++) {
          const q = r - .23 - .22 * k, n = 7 - k, br = 2 * q * sin(PI / F) - .48 - .06 * k, [x0, , z0] = pol(q, a, 0); setz(this.leisten?.[k] || ((this.leisten ||= [])[k] = kasten(.055, .04, br + .1)), k % 2 ? rot : matt, [x0, un + h * (k ? .66 : .88), z0, a]);
          for (let j = 0; j < n; j++) {
            const e = br * (j / (n - 1) - .5), x = x0 + tx * e, z = z0 + tz * e; setz(buchse, blank, [x, un, z, a]); setz(buchse, blank, [x, ob - .09, z, a]); setz(k === 1 || j % 4 === 0 ? draht.duenn : draht.dick, k === 2 ? rot : k || j % 4 === 0 ? hell : kab, [x, mi, z, 0, h]);
            if (k < 2 && (j + k + i) % 5 < 3) { const d = j < n / 2 ? .128 : -.128, y = un + h * (.44 + [-.17, .17, 0][j % 3]) + (zufall() - .5) * .07; setz(ring, k ? hell : kab, [x + tx * d + cos(a) * .02, y, z + tz * d - sin(a) * .02, a]); }      // Schlaufe, damit das Kabel beim Abkühlen nicht reißt
          }
        }
      }
      // Mitte: Behälter und Wärmetauscher, dahinter ein Schein von Glut
      const p = [[0, 0]]; for (let i = 0; i < 12; i++) p.push([.4, i * .034], [.49, i * .034 + .005], [.49, i * .034 + .021], [.4, i * .034 + .026]); p.push([0, .42]);
      m(dreher([[0, 0], [.5, 0], [.53, .03], [.53, h * .42 - .03], [.5, h * .42], [0, h * .42]], 56), blank, 0, un + h * .04, 0, o); m(dreher(p, 56), gold, 0, un + h * .5, 0, o); m(new T.CylinderGeometry(.23, .23, h * .2, 40), rot, 0, un + h * .9, 0, o);
      for (let i = 0; i < 7; i++) m(new T.CylinderGeometry(.052, .052, h, 18), glut, ...pol(.78, i / 7 * D, mi), o);
    }
    // Kassetten: sieben im Kreis, vorn eine Lücke für den Zylinder mit dem Chip
    const N7 = 7, HB = 1, yb = EB[3][0], fach = new T.BoxGeometry(.345, .121, .575), fuge = new T.BoxGeometry(.31, .024, .54), knopf = new T.CylinderGeometry(.025, .025, .03, 6).rotateZ(PI / 2), wend = (t, R, r) => { const p = []; for (let i = 0; i <= t * 12; i++) { const w = i / 12 * D; p.push([cos(w) * R, -i / (t * 12) * (HB - .16), sin(w) * R]); } return new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => V(...q))), t * 14, r, 5); }, w1 = wend(11, .071, .0135), w2 = wend(13, .071, .018);
    for (let i = 0; i < N7; i++) {
      const a = (i + .5) / N7 * D - PI / 2, c = cos(a), s = sin(a), r = 1.55, ort = (dr, dt, y) => [c * (r + dr) - s * dt, yb + y, -s * (r + dr) - c * dt, a];
      for (let k = 0; k < 7; k++) { const y = -.15 - k * .129; setz(fach, gold, ort(0, 0, y)); setz(fuge, loch, ort(0, 0, y - .064)); for (let j = 0; j < 5; j++) if ((k + j) % 2 < 1) setz(knopf, blank, ort(.18, .115 * (j - 2), y)); }
      setz(this.halter ||= kasten(.23, .1, .345), matt, ort(0, 0, -.045)); for (const sd of [-1, 1]) for (const v of [0, 1]) { setz(v ? w2 : w1, v ? kab : hell, ort(.08 - .19 * v, sd * .4, -.1)); setz(draht.duenn, hell, [...ort(.08 - .19 * v + .071, sd * .4, -.05), .1]); }
      for (let j = 0; j < 6; j++) { const A = ort(.24, -.23 + .058 * j, 0), B = ort(.38, -.23 + .058 * j, (-.28 - .12 * j) * .9), C = ort(.33, .1 - .0115 * j, -.39 - .12 * j), E = ort(.18, .26 - .0115 * j, -.39 - .12 * j), g = new T.TubeGeometry(new T.CubicBezierCurve3(...[A, B, C, E].map(q => V(q[0], q[1], q[2]))), 18, .0125, 5); m(g, hell, 0, 0, 0, o); }
    }
    for (const [g, mat, orte] of sam.values()) this.viele(g, mat, orte, o); delete this.leisten;
    // Zylinder in der Mitte, daran hängt der Chip in seinem Rahmen
    const zy = 1.12; m(dreher([[0, 0], [.6, 0], [.64, .02], [.65, .06], [.65, .18], [.675, .19], [.675, .24], [.65, .25], [.65, zy - .06], [.65, zy], [0, zy]], 96), blank, 0, yb - zy, 0, o);
    for (const x of [-.62, .62]) m(tafel(.1, 2.4, .1, .03), gold, x, HALT.y + .5, .1, o); m(tafel(1.5, .1, .09, .03), gold, 0, HALT.y + .84, .12, o);
    for (let i = 0; i < 10; i++) { const x = (i - 4.5) * .115; m(leitung([[x * .8, yb - zy + .04, .3], [x * .85, yb - zy - .12, .42], [x, HALT.y + .85, .44], [x, HALT.y + .64, HALT.z - .01]], .014, 24), hell, 0, 0, 0, o); m(new T.CylinderGeometry(.028, .028, .09, 6), blank, x, HALT.y + .64, HALT.z - .01, o); }
    const c = new T.Group(); c.position.copy(HALT); c.scale.setScalar(KLEIN); o.add(c); this.chipteil(c, false); m(tafel(1.5, 1.5, .1, .08, .02), gold, 0, HALT.y, HALT.z - .23, o);
    // Aufhängung und Zuleitungen
    const oben = this.oben = new T.Group(), yo = EB[0][0] + DI; o.add(oben); for (let i = 0; i < 6; i++) { const [x, , z] = pol(1.95, i / 6 * D + .3, 0); m(new T.CylinderGeometry(.086, .086, 9, 24), gold, x, yo + 4.5, z, oben); m(new T.CylinderGeometry(.17, .17, .1, 32), blank, x, yo + .05, z, oben); }
    m(new T.CylinderGeometry(.58, .58, 9, 56), blank, 0, yo + 4.5, 0, oben); for (let i = 0; i < 10; i++) { const [x, , z] = pol(1.2, i / 10 * D, 0); m(new T.CylinderGeometry(.08, .08, 9, 20), i % 2 ? rot : blank, x, yo + 4.5, z, oben); }
  }
  // ---------- Wellen: vier Zeilen, eine je Antwort. 4 Wellen und die 16 Teile, in die sie sich beim Mischen aufspalten ----------
  baue_wellen(o) {
    const { m, still } = this; this.zeilen = BY.map(y => { const glas = std({ color: '#0f1b36', roughness: .28, metalness: .5, emissive: '#000', emissiveIntensity: .14 }), rand = leucht('#3b5796'); m(tafel(BB + .045, BH + .045, .1, .2, .02), rand, 0, y, -.6, o).castShadow = false; m(tafel(BB, BH, .12, .18, .03), glas, 0, y, -.58, o).castShadow = false; for (const x of [WL - .12, WR + .12]) still(m(kasten(.008, BH - .3, .01), leucht('#2c4376'), x, y, -.45, o)); still(m(kasten(WR - WL, .008, .008), leucht('#5b77b8'), 0, y, 0, o)); return { glas, rand }; });
    this.haupt = BY.map(() => new Welle(o, .034)); this.teil = BY.map(() => BY.map(() => new Welle(o, .022)));
  }
  stellWellen(Z) {
    const t = this.zeit * (ruhig ? 1 : 1.7), tr = Z.treffer, amp = glatt(Z.amp), fl = Z.flip, a0 = start(), f = this.farbe ||= new T.Color(), aus = 1 - glatt(Z.mess), hit = i => i === tr ? 1 : 0, mix = Z.mix;
    // Die Kopplung lässt nur die richtige Welle zurückfallen. flip 1: eine halbe Schwingung, 2: eine ganze
    this.haupt.forEach((w, i) => { f.copy(PLUS).lerp(MINUS, (1 - cos(PI * fl)) / 2 * hit(i)); w.stell(BY[i], 0, a0[i] * amp * aus, 0, t - PI * fl * hit(i), f, Z.amp > .01 && mix < .001 ? min(1, amp * 3) * (.25 + .75 * aus) : 0, .2); });
    if (tr >= 0) { const p = pruefe(a0, tr), q = teile(p), e = mische(p), su = glatt(Z.summe), los = stueck(mix, 0, .6), dreh = stueck(mix, .45, 1);
      for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {                  // Teil von Welle y auf dem Weg in Zeile x
        const v = p[y] < 0 ? 1 : 0, n = q[x][y] < 0 ? 1 : 0, vz = v + (n - v) * dreh, st = abs(p[y]) + (abs(q[x][y]) - abs(p[y])) * dreh, a = st * (1 - su) * aus, sum = e[x] * su * aus, w = this.teil[x][y]; f.copy(PLUS).lerp(MINUS, vz * (1 - su));
        // Beim Zusammenzählen wandert jeder Teil zur Summe. Umgedrehte Teile (phi = 180 Grad) zählen negativ.
        w.stell(BY[y] + (BY[x] - BY[y]) * los + rang(q[x], y) * .062 * dreh * (1 - su), sin(los * PI) * .5, a + (n ? -sum : sum), PI * vz, t, f, mix > .001 ? .08 + .92 * aus * (1 - .8 * su * (1 - abs(e[x]))) : 0, .08 + .02 * su); } } else for (const r of this.teil) for (const w of r) w.stell(0, 0, 0, 0, 0, PLUS, 0);
    const me = glatt(Z.mess), gutM = Z.wert === tr; this.zeilen.forEach((z, i) => { const p = Z.probiert === i ? 1 : 0, an = max(i === Z.wert ? me : 0, p), gut = p ? i === tr : gutM; z.rand.color.set('#3b5796').lerp(GUT, hit(i) * .55).lerp(gut ? GUT : ROT, an); z.glas.emissive.set('#000').lerp(gut ? GUT : ROT, an); });
  }
  // ---------- Kamera ----------
  fahr(ziel, dauer) { const z = this.B[ziel]; if (!dauer) { this.blick = { ...z }; this.fahrt = null; } else this.fahrt = { von: { ...this.blick }, zu: z, t: 0, d: dauer }; }
  groesse(w, h, frei) { const d = min(this.dichte, devicePixelRatio || 1); if (w !== this.w || h !== this.h_ || d !== this.d) { this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); } this.w = w; this.h_ = h; this.k.aspect = w / h; this.f = frei; }
  stell(Z, dt) {
    { const t = this.wo === 'turm' ? 1 : 0, nah = t && this.fahrt && this.fahrt.zu === this.B.turmNah ? glatt(this.fahrt.t) : 0, w = t * (1 - nah); this.s.backgroundIntensity = 1 - .93 * w; this.strahler.color.set('#f3f8ff').lerp(FEUER, t); this.strahler.intensity = 1300 - 700 * w; this.kante.color.set('#7fb0ff').lerp(FEUER, t); this.himmel.intensity = .5 * (1 - w); }      // Turm: fast schwarzer Raum, warmes Licht. Zum Chip hin wird es wieder hell und blau
    this.zeit += dt; const z = this.zeit; if (this.fahrt) { const f = this.fahrt, k = glatt(f.t = min(1, f.t + dt / f.d)), l = (a, b) => a * (b / a) ** k, i = (a, b) => a + (b - a) * k, q = f.von.b / f.zu.b, km = abs(log(q)) < .3 ? k : (1 - q ** -k) / (1 - 1 / q); this.blick = { m: f.von.m.clone().lerp(f.zu.m, km), b: l(f.von.b, f.zu.b), h: l(f.von.h, f.zu.h), a: i(f.von.a, f.zu.a), n: i(f.von.n, f.zu.n) }; if (f.t >= 1) this.fahrt = null; }
    if (this.wo === 'wellen') return this.stellWellen(Z); this.qm.emissiveIntensity = .1 + .07 * sin(z * 2.2); if (this.wo === 'turm') { this.oben.visible = this.w > this.h_; } if (this.wo === 'chip') { const k = z * .4 % 1; this.puls.forEach(p => { p.position.y = -2.62 + min(1, k * 1.8) * 1.3; p.visible = k < .56; }); this.qm.emissiveIntensity = .1 + (k > .56 ? .5 * (1 - (k - .56) / .44) ** 2 : 0); }      // Steuerpulse treffen beide Quantenbits
  }
  setze() { const w = this.w, h = this.h_, b = this.blick, e = einpassen({ w, h, frei: this.f, mitte: b.m, breite: b.b, hoehe: b.h, a: this.dreh.a + b.a + (ruhig ? 0 : .03 * sin(this.zeit * .35)), b: min(1.5, max(-1.2, this.dreh.b + b.n)) }), k = this.k, d = e.ort.distanceTo(b.m); k.near = max(.004, d * .04); k.far = max(120, d * 4); k.position.copy(e.ort); k.lookAt(b.m); k.setViewOffset(w, h, -e.x, -e.y, w, h); k.updateProjectionMatrix(); k.updateMatrixWorld(); }
  ort(x, y, z) { return aufsBild(V(x, y, z), this.k, this.w, this.h_); }
  orte() {
    const o = (x, y, z) => this.ort(x, y, z); if (this.wo === 'turm') return { Kühlschrank: o(this.w > 900 ? 2.42 : 3.05, -.4, 1), Chip: o(-1.4, -2.2, .5) };
    if (this.wo === 'chip') return Object.fromEntries(QB.map(([x], i) => [`Quantenbit ${i + 1}`, o(x + sign(x) * .25, i ? -2.15 : -1.6, .1)])); return {};
  }
  zeilenOrt(i) { return [this.ort((WL - .12 - BB / 2) / 2, BY[i], -.45), this.ort((WR + .12 + BB / 2) / 2, BY[i], -.45), this.ort(0, BY[i], -.45)]; }
  zeileBei(x, y) { if (this.wo !== 'wellen') return -1; for (let i = 0; i < 4; i++) { const a = this.ort(-BB / 2, BY[i] + BH / 2, -.9), b = this.ort(BB / 2, BY[i] - BH / 2, -.9); if (x > min(a.x, b.x) && x < max(a.x, b.x) && y > min(a.y, b.y) && y < max(a.y, b.y)) return i; } return -1; }
  male() { this.r.shadowMap.needsUpdate = this.bilder++ % 2 < 1; this.r.render(this.s, this.k); }
}
