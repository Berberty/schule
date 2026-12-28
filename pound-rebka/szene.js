// Der Versuch in Echtzeit (three.js): links der Turm aus Glas und Stahl oder der Laboraufbau, rechts die Anzeige mit zwei Leuchtsäulen, alles auf einer runden Lochplatte. Eigener Entwurf nach heutigen Laborgeräten, Geräte im Turm stark vergrößert.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, dreher, leitung, leinwand, einpassen, aufsBild } from './buehne.js';
const { sin, cos, min, max, abs, PI, exp, random, round, hypot, tanh, sign } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a, b) => max(a, min(b, x));
const B = -5, H = 22.5, JE_M = 6.2 / H, TX = -2.05, QT = -3.4, DACH = 4.95;   // Grundplatte, Einheiten je Meter, Achse des Turms, strahlende Fläche unten im Turm, Dach
const LX = -1.9, LG = 1.75, QL = -2.35, EL = .62;                               // Labor: Achse, Größe der Geräte, Flächen von Quelle und Empfänger
const WX = 2.72, WG = 1.2, ARM = 1.42, FUSS = 1.42, STUFE = .17, N = 24;           // Anzeige: Mitte, Größe, halber Abstand der Säulen, Höhe des Gehäuses, Abstand und Zahl der Leuchtscheiben
export const FARBEN = { gut: '#7ff0a8', rot: '#ff2a18', blau: '#2f74ff', aus: '#1d2b40' };
const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;

const kasten = (b, h, t) => new T.BoxGeometry(b, h, t);
function platte(b, t, h, r = .1, f = .02) {                                     // Kasten mit runden Ecken und Fase, unten auf Null
  const s = new T.Shape(), x = b / 2 - f, z = t / 2 - f; r = min(r, x, z); s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
  return new T.ExtrudeGeometry(s, { depth: h - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 2, curveSegments: 10 }).rotateX(-PI / 2).translate(0, f, 0);
}
// Kühles Licht aus großen Leuchtfeldern: Blanker Stahl spiegelt klare Streifen
function spiegelung(r, szene) {
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(kasten(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#46536a', .5, 0, 0, 0, 40, 26, 40); k('#1c2430', .6, 0, -9, 0, 40, .4, 40); for (const x of [-12, -4, 4, 12]) k('#eef5ff', 7, x, 12, 0, 2, .4, 26); k('#ffffff', 6, -14, 3, 13, 2, 12, .5); k('#ffffff', 3.4, 12, 2, 16, 3, 11, .5); k('#a9ccff', 3, 19, 3, -4, .5, 11, 3); k('#a9ccff', 3, -19, 3, -6, .5, 11, 3); k('#0b1018', 1, 2, 0, 18, 6, 14, .5);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .015, .1, 60).texture; szene.environment = t; p.dispose();
}
function licht(r, szene) {
  spiegelung(r, szene); szene.environmentIntensity = .95; const bg = szene.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .72); v.addColorStop(0, '#22375c'); v.addColorStop(.5, '#101c35'); v.addColorStop(1, '#060a15'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); bg.colorSpace = T.SRGBColorSpace;
  const l = new T.SpotLight('#f3f8ff', 1500, 60, 26 * G, .7, 2); l.position.set(10, 16, 12); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0006; l.shadow.normalBias = .03; const b = new T.DirectionalLight('#7fb0ff', 1.1); b.position.set(-8, 7, -9); szene.add(l, l.target, b, new T.HemisphereLight('#b9d0f5', '#1c2636', .5));
}
const std = o => new T.MeshStandardMaterial(o), glas = o => new T.MeshPhysicalMaterial({ color: '#cfe4ff', roughness: .04, transparent: true, opacity: o, envMapIntensity: 1.4, side: T.DoubleSide, depthWrite: false }), leucht = f => new T.MeshBasicMaterial({ color: f, toneMapped: false });
const stoffe = () => ({ stahl: std({ color: '#d3dae2', metalness: 1, roughness: .24 }), matt: std({ color: '#a9b3bf', metalness: 1, roughness: .44 }), weiss: std({ color: '#d3dbe6', roughness: .34, metalness: .05 }), schwarz: std({ color: '#161b23', roughness: .42, metalness: .55 }), graphit: std({ color: '#2c3542', roughness: .5, metalness: .6 }), kabel: std({ color: '#0f1319', roughness: .55 }), kabel2: std({ color: '#d9e0ea', roughness: .5 }), glas: glas(.12), scheibe: glas(.20), led: leucht('#e6f2ff'), kante: leucht('#7db4ff'), gruen: leucht('#7ff0a8') });

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 200); this.dreh = { a: 0, b: 0 }; this.zeit = this.bilder = 0; this.dichte = 2; licht(r, this.s); r.shadowMap.autoUpdate = false;
    cv.addEventListener('webglcontextlost', () => { cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => { spiegelung(r, this.s); cv.style.visibility = ''; });      // Handy hat die Grafik weggenommen: Spiegelungen neu rechnen
    this.st = stoffe(); this.m = bauer(this.s); this.bauePlatte(); this.turm = new T.Group(); this.labor = new T.Group(); this.s.add(this.turm, this.labor); this.baueTurm(); this.baueLabor(); this.baueWaage(); this.blick = this.sicht('turm'); this.fahrt = null; this.ort_ = 'turm'; this.zeige('turm');
  }
  bauePlatte() {                                                                // runde Lochplatte aus schwarzem Aluminium mit Lichtkante, darunter ihr Schein auf dem Boden
    const { st, m } = this, t = new T.CanvasTexture(leinwand(64, 64, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#05070a'; g.beginPath(); g.arc(32, 32, 9, 0, 7); g.fill(); g.strokeStyle = '#c8d2de'; g.lineWidth = 2; g.stroke(); })); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(22, 22); t.anisotropy = 8; t.colorSpace = T.SRGBColorSpace;
    m(dreher([[0, -.34], [4.9, -.34], [5, -.28], [5, -.05], [4.95, 0], [0, 0]], 128), st.schwarz, 0, B, 0); m(new T.CircleGeometry(4.93, 96).rotateX(-PI / 2), std({ color: '#39434f', map: t, roughness: .4, metalness: .6 }), 0, B + .004, 0).castShadow = false; m(new T.TorusGeometry(5.01, .035, 8, 160).rotateX(PI / 2), st.kante, 0, B - .17, 0).castShadow = false;
    const s = new T.CanvasTexture(leinwand(256, 256, g => { const v = g.createRadialGradient(128, 128, 70, 128, 128, 128); v.addColorStop(0, 'rgba(80,140,255,.42)'); v.addColorStop(1, 'rgba(80,140,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); })); const e = m(new T.CircleGeometry(8.6, 64).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: s, transparent: true, depthWrite: false, toneMapped: false }), 0, B - .4, 0); e.castShadow = e.receiveShadow = false;
  }
  // ---------- Quelle und Empfänger, Null auf der strahlenden Fläche ----------
  quelle(gr, kabel) {                                                           // strahlende Scheibe auf einem Kühlkörper und einem Piezo-Hubtisch
    const { st, m } = this, o = new T.Group(), d = (p, mat) => m(dreher(p), mat, 0, 0, 0, o); gr.add(o);
    d([[0, -.09], [.50, -.09], [.53, -.06], [.53, -.03], [.50, 0], [0, 0]], st.stahl); d([[0, -.5], [.4, -.5], [.4, -.09], [0, -.09]], st.schwarz); for (const y of [-.17, -.27, -.37, -.47]) d([[.4, y - .022], [.52, y - .022], [.525, y], [.52, y + .022], [.4, y + .022]], st.matt);
    m(platte(1.12, 1.02, .41, .16), st.weiss, 0, -.94, 0, o); m(platte(1.14, 1.04, .05, .16), st.schwarz, 0, -.75, 0, o); m(kasten(.34, .035, .02), st.kante, 0, -.65, .51, o).castShadow = false; m(new T.CylinderGeometry(.022, .022, .02, 12).rotateX(PI / 2), st.gruen, .42, -.65, .51, o).castShadow = false;
    const ri = m(new T.TorusGeometry(.515, .018, 8, 64).rotateX(PI / 2), leucht('#ffdc8c'), 0, -.045, 0, o); ri.castShadow = false;
    const g = m(new T.CircleGeometry(.46, 48), new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false }), 0, .006, 0, o); g.rotation.x = -PI / 2; g.castShadow = g.receiveShadow = false; o.glut = g; const l = o.licht = new T.PointLight('#ffcf7a', 3, 5, 2); l.position.set(0, .5, .2); o.add(l);
    if (kabel) for (const [z, f] of [[.1, st.kabel], [-.1, st.kabel2]]) m(leitung([[.54, -.7, z], [.78, -.72, z], [1.02, -1.05, z - .05], [1.06, -1.7, z - .2], [1.35, -2.35, z - .5], [1.9, -2.42, z - 1.4]], .034, 50), f, 0, 0, 0, o);
    return o;
  }
  empfaenger(gr) {                                                              // Eisenfolie im Halter, darüber der Halbleiterzähler mit Kühlrippen und Anzeige
    const { st, m } = this, o = new T.Group(), d = (p, mat) => m(dreher(p), mat, 0, 0, 0, o); gr.add(o);
    d([[0, 0], [.5, 0], [.5, .03], [0, .03]], this.folie ||= std({ color: '#8f9db3', metalness: 1, roughness: .3 })); d([[.5, -.03], [.61, -.03], [.64, 0], [.64, .11], [.61, .14], [.5, .14]], st.stahl); d([[0, .14], [.55, .14], [.55, .38], [0, .38]], st.schwarz);
    d([[0, .38], [.58, .38], [.61, .41], [.61, 1.04], [.58, 1.07], [0, 1.07]], st.weiss); for (const y of [1.13, 1.23, 1.33]) d([[0, y - .025], [.56, y - .025], [.57, y], [.56, y + .025], [0, y + .025]], st.matt); d([[0, 1.07], [.44, 1.07], [.44, 1.42], [.40, 1.46], [0, 1.46]], st.schwarz); d([[0, 1.46], [.13, 1.46], [.13, 1.54], [0, 1.54]], st.stahl);
    const ring = m(new T.TorusGeometry(.60, .04, 12, 72), o.ringstoff = new T.MeshBasicMaterial({ color: FARBEN.aus, toneMapped: false }), 0, .26, 0, o); ring.rotation.x = PI / 2; ring.castShadow = false;       // leuchtet grün, wenn das Licht passt
    m(new T.CylinderGeometry(.622, .622, .40, 40, 1, true, -.62, 1.24), st.schwarz, 0, .73, 0, o); o.lampe = m(new T.SphereGeometry(.12, 24, 16), new T.MeshBasicMaterial({ color: '#16253c', toneMapped: false }), 0, .73, .60, o); o.lampe.scale.z = .5; o.lampe.castShadow = false; m(new T.TorusGeometry(.15, .018, 8, 40), st.stahl, 0, .73, .635, o);       // blitzt, wenn der Zähler zählt
    return o;
  }
  // ---------- Turm: Rahmen aus Stahl, gläserne Seiten, Böden mit Lichtkante, Strahlrohr. Vorn offen ----------
  baueTurm() {
    const { st, m } = this, t = this.turm, h = DACH - B, my = (DACH + B) / 2, X = 1.6; t.position.x = TX; const still = e => { e.castShadow = e.receiveShadow = false; return e; };
    m(kasten(3.2, h, .06), st.graphit, 0, my, -1.2, t); for (const x of [-1.07, 1.07]) for (const y of [-3.4, -.8, 1.35, 3.6]) still(m(kasten(.94, .012, .01), st.schwarz, x, y + .8, -1.165, t)); for (const x of [-.56, .56]) still(m(kasten(.03, h - .3, .02), st.kante, x, my, -1.16, t));
    for (const x of [-X, X]) { for (const z of [-1.12, .9]) m(platte(.14, .14, h, .03, .012), st.stahl, x, B, z, t); const g = still(m(kasten(.03, h - .1, 1.9), st.scheibe, x, my, -.1, t)); g.renderOrder = 4; }
    const loch = (y, zu) => { const f = new T.Shape([[-1.6, -.97], [1.6, -.97], [1.6, 1.14], [-1.6, 1.14]].map(p => new T.Vector2(...p))); if (!zu) { const l = new T.Path(); l.absarc(0, 0, .74, 0, 2 * PI, true); f.holes.push(l); } m(new T.ExtrudeGeometry(f, { depth: .1, bevelEnabled: false, curveSegments: 40 }).rotateX(-PI / 2), st.weiss, 0, y, 0, t); still(m(kasten(3.1, .035, .02), st.led, 0, y + .05, .985, t)); if (!zu) still(m(new T.TorusGeometry(.74, .022, 8, 64).rotateX(PI / 2), st.kante, 0, y + .105, 0, t)); };
    this.boden = [7.5, 15, 22.5].map(q => QT + q * JE_M - .32); this.boden.forEach(y => loch(y)); loch(B + .01, true); loch(DACH - .1, true); m(platte(3.5, 2.4, .1, .12), st.schwarz, 0, DACH, -.12, t);
    // Ausstattung: Rechnerschränke, Heliumflaschen, Messplatz
    const led = [], schrank = (x, y, hh) => { m(platte(.52, .5, hh, .04), st.schwarz, x, y, -.82, t); for (let i = 0; i < hh / .13 - 1.4; i++) { still(m(kasten(.44, .085, .01), st.graphit, x, y + .11 + i * .13, -.565, t)); for (let j = 0; j < 4; j++) if ((i * 5 + j * 3) % 4) led.push([x - .16 + j * .05, y + .11 + i * .13, (i + j) % 5 === 0]); } };
    const flasche = (x, y) => { m(dreher([[0, 0], [.15, 0], [.16, .02], [.16, .78], [.12, .90], [.05, .95], [.05, 1.0], [0, 1.0]], 32), st.weiss, x, y, -.75, t); m(dreher([[.162, .5], [.164, .5], [.164, .6], [.162, .6]], 32), st.kante, x, y, -.75, t); m(new T.CylinderGeometry(.045, .045, .1, 12), st.stahl, x, y + 1.05, -.75, t); };
    const platz = (x, y) => { m(platte(.74, .5, .04, .03, .01), st.weiss, x, y + .46, -.6, t); for (const a of [-.31, .31]) m(kasten(.03, .46, .4), st.stahl, x + a, y + .23, -.6, t); m(platte(.6, .03, .38, .02, .008), st.schwarz, x, y + .60, -.72, t); m(kasten(.05, .12, .04), st.stahl, x, y + .55, -.72, t); const c = new T.CanvasTexture(leinwand(128, 80, (g, w, h) => { g.fillStyle = '#0a1a3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7db4ff'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 60; i++) { const v = i / 30 - 1; g.lineTo(8 + i * 1.87, 16 + 44 / (1 + 12 * v * v)); } g.stroke(); })); c.colorSpace = T.SRGBColorSpace; still(m(new T.PlaneGeometry(.55, .33), new T.MeshBasicMaterial({ map: c, toneMapped: false }), x, y + .79, -.70, t)); };
    const [a, b, c] = this.boden.map(y => y + .1), u = B + .11; schrank(-1.12, u, 1.25); flasche(1.0, u); flasche(1.34, u); schrank(1.12, a, 1.3); platz(-1.08, a); platz(1.08, b); schrank(-1.12, b, 1.3); schrank(-1.12, c, 1.05); schrank(1.12, c, 1.05);
    for (const gr of [false, true]) { const L = led.filter(q => q[2] === gr), e = new T.InstancedMesh(kasten(.024, .024, .01), gr ? st.gruen : st.kante, L.length), M = new T.Matrix4(); L.forEach((q, i) => e.setMatrixAt(i, M.makeTranslation(q[0], q[1], -.555))); t.add(e); }
    for (const y of [-3.0, -.9, 1.2, 3.8]) { const l = new T.PointLight('#dbe9ff', 3.4, 5, 1.7); l.position.set(0, y, .7); t.add(l); }
    // Führungsschienen an der Rückwand, darauf der Schlitten mit dem oberen Gerät
    for (const x of [-.3, .3]) m(kasten(.07, h - .2, .08), st.stahl, x, my, -1.1, t); const sl = this.schlitten = new T.Group(); t.add(sl); m(kasten(.86, .42, .14), st.schwarz, 0, 0, -1.0, sl); for (const s of [-1, 1]) m(kasten(.1, .16, 1.0), st.matt, s * .38, 0, -.55, sl); m(new T.TorusGeometry(.635, .05, 12, 64).rotateX(PI / 2), st.stahl, 0, 0, 0, sl);
    this.qt = this.quelle(t); this.et = this.empfaenger(t); this.schaft = new T.Group(); t.add(this.schaft); m(new T.CylinderGeometry(.2, .2, .5, 28), st.stahl, 0, B + .5, 0, this.schaft); m(platte(1.2, 1.1, .3, .16), st.schwarz, 0, B + .1, 0, this.schaft);
    this.rohr = m(new T.CylinderGeometry(.40, .40, 1, 48, 1, true), st.glas, 0, 0, 0, t); this.rohr.castShadow = this.rohr.receiveShadow = false; this.rohr.renderOrder = 3;
  }
  // ---------- Labor: Profilschiene, unten die Quelle auf ihrem Antrieb, darüber der Empfänger ----------
  baueLabor() {
    const { st, m } = this, l = this.labor, SZ = -1.75; l.position.x = LX; m(platte(1.9, 1.1, .16, .1), st.stahl, 0, B, SZ, l); m(platte(1.0, .5, 9.5, .05), st.schwarz, 0, B + .1, SZ, l); for (const x of [-.28, .28]) m(kasten(.1, 9.2, .1), st.stahl, x, B + 4.85, SZ + .28, l); for (const x of [-.52, .52]) m(kasten(.02, 9.2, .05), st.kante, x, B + 4.85, SZ + .1, l).castShadow = false;
    const y = EL + .72 * LG; m(platte(1.3, .3, 1.0, .06), st.weiss, 0, y - .5, SZ + .45, l); for (const s of [-1, 1]) m(kasten(.16, .3, 1.7), st.matt, s * 1.12, y + .30, SZ + 1.15, l); m(kasten(2.4, .3, .18), st.matt, 0, y + .30, SZ + .5, l); m(new T.TorusGeometry(1.10, .07, 12, 72).rotateX(PI / 2), st.stahl, 0, y + .30, 0, l);
    const e = this.el = this.empfaenger(l); e.scale.setScalar(LG); e.position.y = EL; m(leitung([[0, EL + 1.52 * LG, 0], [0, EL + 1.54 * LG + .3, 0], [-.3, EL + 1.54 * LG + .5, -.4], [-.75, EL + 1.54 * LG + .1, -1.3], [-.85, 1.5, -2.1], [-.8, -4.8, -2.2]], .06, 90), st.kabel, 0, 0, 0, l);
    const q = this.ql = this.quelle(l, true); q.scale.setScalar(LG); m(platte(2.2, 1.9, .56, .24, .03), st.weiss, 0, B, 0, l); m(platte(2.22, 1.92, .06, .24), st.schwarz, 0, B + .36, 0, l); m(kasten(.7, .05, .02), st.kante, 0, B + .2, .955, l).castShadow = false; m(dreher([[0, 0], [.5, 0], [.54, .04], [.54, .1], [0, .1]]), st.stahl, 0, B + .55, 0, l); this.kolben = m(new T.CylinderGeometry(.3, .3, 1.4, 32), st.stahl, 0, QL - .95 * LG - .6, 0, l);
  }
  // ---------- Anzeige der zwei Zähler: links zählt sie, während die Quelle hinaufwippt, rechts hinab ----------
  baueWaage() {
    const { st, m } = this, w = this.waage = new T.Group(), hoch = N * STUFE + .16; w.position.set(WX, 0, .2); this.s.add(w); m(platte(4.06, 1.5, FUSS, .22, .04), st.schwarz, 0, B, 0, w); m(platte(4.10, 1.54, .05, .22), st.stahl, 0, B + FUSS - .14, 0, w); m(kasten(3.5, .03, .02), st.kante, 0, B + .1, .755, w).castShadow = false;
    const f = this.saeulen = new T.Group(); f.position.y = B + FUSS; w.add(f); this.linie = m(kasten(2 * ARM, .03, .03), leucht('#7ff0a8'), 0, 0, 0, f); this.linie.castShadow = false;
    this.schalen = [-1, 1].map(s => { const o = new T.Group(); o.position.x = s * ARM; o.s = s; f.add(o); m(dreher([[0, 0], [.60, 0], [.62, .02], [.62, .08], [.60, .1], [0, .1]]), st.stahl, 0, 0, 0, o); m(dreher([[0, 0], [.56, 0], [.58, .02], [.58, .08], [.56, .1], [0, .1]]), st.stahl, 0, hoch + .1, 0, o); const g = m(new T.CylinderGeometry(.54, .54, hoch, 48, 1, true), st.glas, 0, hoch / 2 + .1, 0, o); g.castShadow = g.receiveShadow = false; g.renderOrder = 3;
      const k = new T.InstancedMesh(new T.CylinderGeometry(.43, .43, STUFE * .42, 40), o.stoff = leucht('#a9cdff'), N), M = new T.Matrix4(); for (let i = 0; i < N; i++) k.setMatrixAt(i, M.makeTranslation(0, .2 + i * STUFE, 0)); k.frustumCulled = k.castShadow = k.receiveShadow = false; const c = o.schein = m(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: this.hof ||= new T.CanvasTexture(leinwand(128, 128, g => { const v = g.createRadialGradient(64, 64, 0, 64, 64, 64); v.addColorStop(0, 'rgba(255,255,255,.5)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 128, 128); })), transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }), 0, 0, -.5, o); c.castShadow = c.receiveShadow = false; o.add(k); o.kugeln = k; return o; });
  }
  zeige(was) { this.ort_ = was; this.turm.visible = was === 'turm'; this.labor.visible = was === 'labor'; }
  flaeche(quelle) { if (this.ort_ === 'labor') return V(LX, quelle ? QL + this.hub : EL, 0); const { h, oben } = this, ob = QT + h * JE_M; return V(TX, quelle === !oben ? QT + (oben ? 0 : this.hub) : ob + (oben ? this.hub : 0), 0); }
  // Ausschnitte: der ganze Aufbau oder ganz nah an der Quelle (dort beginnt und endet die Vergrößerung)
  sicht(n) { if (n === 'nah') { const l = this.ort_ === 'labor', g = l ? LG : 1; return { m: V(l ? LX : TX, l ? QL - .05 * g : this.oben ? QT + this.h * JE_M + .05 : QT - .05, 0), b: 1.5 * g, h: 1.5 * g }; } return n === 'labor' ? { m: V(.2, -.45, 0), b: 10.7, h: 10.4 } : { m: V(.2, .36, 0), b: 10.7, h: 11.5 }; }
  fahr(n, dauer = 1.3) { const z = this.sicht(n); if (!dauer) { this.blick = z; this.fahrt = null; } else this.fahrt = { von: { ...this.blick, m: this.blick.m.clone() }, zu: z, t: 0, d: dauer }; }
  groesse(w, h, frei) { const d = min(this.dichte, devicePixelRatio || 1); if (w !== this.w || h !== this.h || d !== this.d) { this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); } this.w = w; this.h_ = h; this.k.aspect = w / h; this.f = frei; }
  stell(Z, dt) {
    this.zeit += dt; if (this.fahrt) { const f = this.fahrt, k = glatt(f.t = min(1, f.t + dt / f.d)), l = (a, b) => a * (b / a) ** k; this.blick = { m: f.von.m.clone().lerp(f.zu.m, k ** (f.zu.b < f.von.b ? .6 : 1.7)), b: l(f.von.b, f.zu.b), h: l(f.von.h, f.zu.h) }; if (f.t >= 1) this.fahrt = null; }
    const labor = this.ort_ === 'labor', { oben } = Z; this.h = Z.hoehe; this.oben = oben; this.hub = Z.hub * (labor ? .36 : .11);
    if (labor) { this.ql.position.y = QL + this.hub; this.kolben.position.y = QL - .95 * LG - .6 + this.hub; }
    else { const ob = QT + this.h * JE_M, o = oben ? this.qt : this.et, u = oben ? this.et : this.qt; o.position.y = ob + (oben ? this.hub : 0); u.position.y = QT + (oben ? 0 : this.hub); this.qt.rotation.z = oben ? PI : 0; this.et.rotation.z = oben ? PI : 0; this.schlitten.position.y = o.position.y + (oben ? .73 : .92); this.schaft.visible = !oben; this.rohr.scale.y = ob - QT - .1; this.rohr.position.y = (ob + QT) / 2; }
    // Anzeige: je mehr Licht durchkam, desto höher die Säule. Gleich hoch: beide grün
    this.waage.visible = Z.zeigWaage > .01; const w = this.neig = klemm(tanh(Z.neigung), -1, 1) * .36, auf = max(.01, glatt(Z.zeigWaage)), gl = this.gl = (this.gl || 0) + ((labor ? 1 : Z.gerade) - (this.gl || 0)) * (1 - exp(-dt * 8)); this.waage.scale.setScalar(auf * WG); this.waage.position.y = B * (1 - auf * WG); this.saeulen.scale.y = labor ? .62 : 1; const voll = this.voll = Z.leer ? 0 : min(1, (this.voll || 0) + dt / 2); const sf = this.saft ||= new T.Color('#e6edfb'), zf = this.c3 ||= new T.Color(), pa = labor ? 2 : Z.passt; zf.set(pa === 2 ? FARBEN.gut : pa < 0 ? FARBEN.rot : pa > 0 ? FARBEN.blau : '#e6edfb'); sf.lerp(zf, 1 - exp(-dt * 8)); for (const o of this.schalen) { const n = o.kugeln.count = round(klemm(12 + o.s * w * 25, 2, N) * voll), l = n * STUFE; o.stoff.color.copy(this.saft);  o.schein.visible = n > 0; o.schein.scale.set(3, l * 1.5 + 1.4, 1); o.schein.position.y = .1 + l / 2; o.schein.material.color.copy(o.stoff.color).multiplyScalar(.55); }
    this.linie.position.y = .1 + 12.1 * STUFE; this.linie.visible = gl > .5;
    // Leuchten: Glut der Quelle, Ring am Empfänger (grün: passt), Lampe des Zählers
    const q = labor ? this.ql : this.qt, e = labor ? this.el : this.et, c = this.c ||= new T.Color(), p = .85 + .15 * sin(this.zeit * 3); q.glut.material.opacity = .8 * p; q.licht.intensity = (labor ? 9 : 3) * p; const r = Z.passt; c.set(FARBEN.aus); if (r === 2) c.set(FARBEN.gut); else if (r) c.set(r < 0 ? FARBEN.rot : FARBEN.blau); e.ringstoff.color.lerp(c, 1 - exp(-dt * 9)); e.lampe.material.color.set('#16253c').lerp(this.c2 ||= new T.Color('#ffffff'), Z.licht || 0);
  }
  setze() { const w = this.w, h = this.h_, b = this.blick, e = einpassen({ w, h, frei: this.f, mitte: b.m, breite: b.b, hoehe: b.h, a: this.dreh.a + (ruhig ? 0 : .03 * sin(this.zeit * .35)) - 2 * G, b: this.dreh.b + 7 * G }), k = this.k; k.position.copy(e.ort); k.lookAt(b.m); k.setViewOffset(w, h, -e.x, -e.y, w, h); k.updateMatrixWorld(); }
  ort(p) { return aufsBild(p, this.k, this.w, this.h_); }
  mass() { const p = this.flaeche(true), a = this.ort(p), b = this.ort(p.clone().add(V(0, 1, 0))); return hypot(a.x - b.x, a.y - b.y); }       // Bildpunkte je Einheit
  schalenOrt(s) { return this.ort(V(s * ARM, B + FUSS * .62, .78).multiplyScalar(this.waage.scale.x).add(this.waage.position)); }      // vorn auf dem Gehäuse, unter der Säule
  punkt(x, y, z = 0) { return this.ort(V(x, y, z)); }
  // Orte der Schilder und Zeichen, die über dem Bild liegen
  orte() {
    const l = this.ort_ === 'labor', q = this.flaeche(true), e = this.flaeche(false), o = !l && this.oben, p = (x, y, z = .6) => this.ort(V(x, y, z)), n = l ? { Quelle: p(LX - 1.35, QL - 1.75), Empfänger: p(LX - 1.7, EL + .32), Zähler: p(LX - 1.7, EL + .84 * LG) } : { Quelle: p(TX, q.y + (o ? 1.12 : -1.3)), Empfänger: p(TX, e.y + (o ? -1.35 : 1.78)), Säulen: p(WX, B + .55, 1.1) };
    const m = [p(TX - 2.12, QT, .8), p(TX - 2.12, QT + this.h * JE_M, .8)]; return { schild: n, licht: [this.ort(q), this.ort(e)], neben: o ? p(TX - 2.7, e.y - .3, 0) : p(TX + 2.5, e.y + .3, 0), schub: l ? p(LX - 1.35, q.y - .5, .3) : p(TX + 1.05, q.y + (o ? .2 : -.2), .3), mass: m, rechts: p(l ? -.5 : .1, 0, 0).x, kopf: p(WX, .72, 0).y };
  }
  male() { this.r.shadowMap.needsUpdate = this.bilder++ % 2 < 1; this.r.render(this.s, this.k); }      // Schatten nur in jedem zweiten Bild neu
}
