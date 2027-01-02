// Photovoltaik in Echtzeit (three.js), vier Bilder, jedes rund 8 Einheiten breit: Solarmodul, Zelle im Schnitt, Siliziumkristall, Bilanz. Eigener Entwurf, ohne Vorbild einer Marke.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, dreher, leitung, leinwand, punkt, einpassen, aufsBild } from './buehne.js';
import { LICHT, vielfach, loest, rest, EINFACH, TANDEM } from './rechnung.js';
const { sin, cos, min, max, abs, PI, exp, floor, hypot, log, sqrt } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = k => max(0, min(1, k));
let saat = 11; const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;      // immer dasselbe Bild
const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const perle = (f, g) => lack({ color: f, emissive: g, emissiveIntensity: .75, roughness: .25, clearcoat: 1, clearcoatRoughness: .1 }), blau = () => perle('#58b4ff', '#1f7fe0'), orange = () => perle('#ffa04a', '#e0660c');
export const ELEKTRON = '#6cc3ff', LOCH = '#ffa24d';
const TIEFE = .66, HOCH = .3, M0 = new T.Matrix4();                            // Grenzschicht in der ganzen Zelle: so weit reicht das Feld nach unten und oben
const kasten = (b, h, t) => new T.BoxGeometry(b, h, t);
function platte(b, t, h, r = .1, f = .02) {                                     // Kasten mit runden Ecken und Fase, unten auf Null
  const s = new T.Shape(), x = b / 2 - f, z = t / 2 - f; r = min(r, x, z); s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
  return new T.ExtrudeGeometry(s, { depth: h - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 3, curveSegments: 12 }).rotateX(-PI / 2).translate(0, f, 0);
}
// Fotostudio: große weiche Leuchtflächen, die sich in Glas und Metall spiegeln
function spiegelung(r, szene) {
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(kasten(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#3c4a63', .5, 0, 0, 0, 40, 26, 40); k('#141a25', .6, 0, -9, 0, 40, .4, 40); k('#fff6e8', 8, -7, 12, 3, 9, .4, 7); k('#eef5ff', 5, 9, 12, -5, 3, .4, 20); k('#ffffff', 6, -15, 3, 11, 1.4, 13, .5); k('#ffffff', 3.4, 13, 2, 15, 3, 12, .5); k('#a9ccff', 3, 19, 3, -4, .5, 12, 2); k('#ffd6a0', 3, -19, 4, -7, .5, 9, 3);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .012, .1, 60).texture; szene.environment = t; p.dispose();
}
const std = o => new T.MeshStandardMaterial(o), lack = o => new T.MeshPhysicalMaterial(o), leucht = f => new T.MeshBasicMaterial({ color: f, toneMapped: false });
const glas = (o, c = '#cfe4ff') => lack({ color: c, roughness: .04, transparent: true, opacity: o, envMapIntensity: 1.5, side: T.DoubleSide, depthWrite: false });
const tex = (w, h, f) => { const t = new T.CanvasTexture(leinwand(w, h, f)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; return t; };
const schein = (f, g, o = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: f, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); s.scale.setScalar(g); return s; };

// ---------- Vorderseite des Moduls: 6 mal 18 halbe Zellen, haarfeine Silberdrähte ----------
const CW = 1536, CH = 2400;
const modulBild = rau => tex(CW, CH, (g, w, h) => {
  g.fillStyle = rau ? '#4a4a4a' : '#050810'; g.fillRect(0, 0, w, h); const R = 34, mitte = 26, b = (w - 2 * R) / 6, t = (h - 2 * R - mitte) / 18;
  for (let i = 0; i < 18; i++) for (let j = 0; j < 6; j++) {
    const x = R + j * b + 5, y = R + i * t + (i > 8 ? mitte : 0) + 4, B = b - 10, H = t - 8, e = 14, d = zufall(); g.beginPath(); const oben = i % 2 < 1; if (oben) { g.moveTo(x, y + H); g.lineTo(x, y + e); g.lineTo(x + e, y); g.lineTo(x + B - e, y); g.lineTo(x + B, y + e); g.lineTo(x + B, y + H); } else { g.moveTo(x, y); g.lineTo(x + B, y); g.lineTo(x + B, y + H - e); g.lineTo(x + B - e, y + H); g.lineTo(x + e, y + H); g.lineTo(x, y + H - e); } g.closePath();
    if (rau) g.fillStyle = `rgb(0,${70 + d * 18},0)`; else { const v = g.createLinearGradient(x, y, x + B, y + H); v.addColorStop(0, `hsl(${218 + d * 6},70%,${21 + d * 4}%)`); v.addColorStop(1, `hsl(${224 + d * 6},74%,${12 + d * 3}%)`); g.fillStyle = v; } g.fill();
    if (!rau) { g.strokeStyle = 'rgba(150,175,225,.10)'; g.lineWidth = 1; for (let k = 1; k < 26; k++) { const q = y + k * H / 26; g.beginPath(); g.moveTo(x + 2, q); g.lineTo(x + B - 2, q); g.stroke(); } }
  }
  g.fillStyle = rau ? '#003800' : 'rgba(170,186,214,.62)'; for (let j = 0; j < 6; j++) for (let k = 0; k < 6; k++) { const x = R + j * b + 5 + (k + .5) * (b - 10) / 6; for (const o of [0, 1]) g.fillRect(x - 1, R + o * (9 * t + mitte) + 4, 2, 9 * t - 8); }
});

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .05, 300); this.dreh = { a: 0, b: 0 }; this.zeit = this.bilder = 0; this.dichte = 2; this.m = bauer(this.s); r.shadowMap.autoUpdate = false;
    this.st = { alu: std({ color: '#c9d0d9', metalness: 1, roughness: .27 }), eloxal: std({ color: '#1b2029', metalness: .9, roughness: .33 }), schwarz: std({ color: '#0c0f15', roughness: .42, metalness: .4 }), silber: std({ color: '#eceff3', metalness: 1, roughness: .2 }), kabel: std({ color: '#11151d', roughness: .55 }), boden: std({ color: '#0d1628', roughness: .42, metalness: .4, transparent: true, alphaMap: tex(256, 256, g => { const v = g.createRadialGradient(128, 128, 0, 128, 128, 128); v.addColorStop(0, '#fff'); v.addColorStop(.45, '#fff'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); }) }) };
    spiegelung(r, this.s); this.s.environmentIntensity = .95; this.s.background = tex(512, 512, (g, w) => { const v = g.createRadialGradient(w * .5, w * .4, 0, w * .5, w * .42, w * .74); v.addColorStop(0, '#28406a'); v.addColorStop(.5, '#111e39'); v.addColorStop(1, '#060a15'); g.fillStyle = v; g.fillRect(0, 0, w, w); });
    const l = this.sonne = new T.SpotLight('#fff0d6', 1700, 60, 27 * G, .7, 2); l.position.set(-9, 17, 12); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0005; l.shadow.normalBias = .025; const b = new T.DirectionalLight('#7fb0ff', 1.2); b.position.set(9, 6, -9); this.s.add(l, l.target, b, new T.HemisphereLight('#b9d0f5', '#1c2636', .45));
    cv.addEventListener('webglcontextlost', () => { cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => { spiegelung(r, this.s); cv.style.visibility = ''; });
    this.g = {}; for (const n of ['modul', 'zelle', 'grenze', 'kristall', 'bilanz']) { this.g[n] = new T.Group(); this.s.add(this.g[n]); this['baue_' + n](this.g[n]); }
    // Blicke: m Mitte, b und h Ausschnitt, a und n Blick von der Seite und von oben
    this.B = {
      modul: { m: V(-.1, -.5, .2), b: 6.3, h: 8.1, a: .1, n: .15 }, modulNah: { m: this.nah, b: .3, h: .3, a: -.02, n: .62 },
      zelleOben: { m: V(-.8, 1.6, 0), b: 9, h: 9, a: 0, n: 1.3 }, zelle: { m: V(-.8, -.1, .6), b: 7.2, h: 6.2, a: .3, n: .34 }, zelleNah: { m: V(-.6, -.6, 1.8), b: .3, h: .3, a: .1, n: .1 }, strom: { m: V(.1, .1, .8), b: 7.7, h: 6.4, a: .06, n: .17 },
      grenzeWeit: { m: V(0, 0, 0), b: 24, h: 24, a: 0, n: .1 }, grenzeNah: { m: V(.3, -1.4, .3), b: .4, h: .4, a: 0, n: .06 }, zelleNahGrenze: { m: V(-.6, .62, 1.7), b: .3, h: .3, a: .06, n: .1 }, grenze: { m: V(0, 0, 0), b: 7.6, h: 6.7, a: .12, n: .1 },
      kristallWeit: { m: V(0, 0, 0), b: 15, h: 15, a: .3, n: .14 }, kristall: { m: V(0, 0, 0), b: 7.8, h: 6.2, a: .3, n: .14 }, bilanz: { m: V(0, .15, 0), b: 7.9, h: 8.1, a: 0, n: .16 },
    };
    this.setzeStufe('modul'); this.blick = { ...this.B.modul }; this.fahrt = null;
  }
  setzeStufe(n) { this.wo = n; for (const k in this.g) this.g[k].visible = k === n; this.s.fog = n === 'kristall' ? this.dunst ||= new T.Fog('#13213f', 1, 2) : null; }
  still(e) { e.castShadow = e.receiveShadow = false; return e; }
  viele(geo, mat, n, o) { const e = new T.InstancedMesh(geo, mat, n); e.frustumCulled = false; o.add(e); return e; }
  // ---------- Leuchte: Glaskugel mit glimmendem Kern auf schlankem Fuß ----------
  leuchte(o, x, y, z, g = 1, fuss = true) {
    const { st, m } = this, L = new T.Group(); L.position.set(x, y, z); L.scale.setScalar(g); o.add(L); m(dreher([...(fuss ? [[0, 0], [.52, 0], [.56, .03], [.56, .1], [.52, .14], [.1, .16], [.07, .22], [.07, .5]] : [[0, .38], [.1, .38], [.12, .4], [.12, .52]]), [.2, .56], [.22, .62], [.22, .74], [.19, .78], [0, .78]], 64), st.alu, 0, 0, 0, L);
    const stoff = std({ color: '#6d6a66', emissive: '#ffcf80', emissiveIntensity: 0, roughness: .5 }); this.still(m(new T.SphereGeometry(.3, 40, 28), stoff, 0, 1.24, 0, L)); this.still(m(new T.SphereGeometry(.56, 48, 32), glas(.13), 0, 1.24, 0, L)).renderOrder = 4; const s = schein('#ffc56e', 5, 0); s.material.depthTest = false; s.position.y = 1.24; s.renderOrder = 3; L.add(s); const p = new T.PointLight('#ffcf8a', 0, 9, 1.7); p.position.y = 1.24; L.add(p);
    return k => { stoff.emissiveIntensity = k * 3.4; s.material.opacity = k * .8; p.intensity = k * 20; };
  }
  boden(o, y) { const { m, st } = this; const b = m(new T.CircleGeometry(13, 80).rotateX(-PI / 2), st.boden, 0, y, 0, o); b.castShadow = false; b.renderOrder = -2; this.still(m(new T.CircleGeometry(8, 64).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: this.hof ||= tex(256, 256, g => { const v = g.createRadialGradient(128, 128, 20, 128, 128, 128); v.addColorStop(0, 'rgba(105,155,240,.30)'); v.addColorStop(1, 'rgba(105,155,240,0)'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, toneMapped: false }), 0, y + .006, 0, o)).renderOrder = -1; }
  // ---------- Solarmodul: Glas auf Zellen im schlanken Rahmen, dahinter zwei Stützen, davor die Leuchte ----------
  baue_modul(o) {
    const { st, m } = this, U = -3.75, P = this.panel = new T.Group(), W = 4.3, H = 6.72, tief = .24, rand = .13; P.position.set(-.45, .3, 0); P.rotation.set(-.40, .30, 0, 'YXZ'); o.add(P);
    const zelle = lack({ map: modulBild(false), roughnessMap: modulBild(true), metalnessMap: null, roughness: 1, metalness: .3, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.25 }); m(new T.PlaneGeometry(W - .1, H - .1), zelle, 0, 0, tief / 2 - .02, P); m(kasten(W - .06, H - .06, .05), st.schwarz, 0, 0, tief / 2 - .06, P);
    for (const s of [-1, 1]) { m(platte(rand, tief, H + rand, .02, .014), st.alu, s * W / 2, -(H + rand) / 2, 0, P); const q = m(platte(rand, tief, W + rand, .02, .014), st.alu, 0, 0, 0, P); q.rotation.z = PI / 2; q.position.set((W + rand) / 2, s * H / 2, 0); }
    m(platte(.7, .16, .42, .05), st.schwarz, 0, 1.9, -.12, P);
    for (const s of [-1, 1]) { m(leitung([[-.55 + s * 1.5, 1.9, -1.05], [-.55 + s * 1.5, -.9, -2.0], [-.55 + s * 1.5, U + .04, -2.9]], .055, 40), st.alu, 0, 0, 0, o); m(platte(.24, 2.9, .07, .06), st.alu, -.55 + s * 1.5, U, -1.3 + s * .23, o); }
    this.boden(o, U); m(leitung([[1.1, U + .5, .9], [1.4, U + .06, 1.5], [1.7, U + .05, 2.3], [2.1, U + .05, 2.5], [2.35, U + .09, 2.25]], .035, 60), st.kabel, 0, 0, 0, o); this.lampe = this.leuchte(o, 2.2, U, 1.7, 1.2);
    P.updateMatrixWorld(true); this.nah = P.localToWorld(V(-.32, .55, .1)); const n = V(0, 0, 1).transformDirection(P.matrixWorld);
    // Lichtteilchen fallen als kurze goldene Striche auf die Scheibe
    this.fallweg = V(-.62, 1, .55).normalize(); const st2 = new T.MeshBasicMaterial({ color: '#ffdf8f', transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }); this.regen = this.viele(new T.CapsuleGeometry(.024, .42, 4, 8), st2, 64, o); this.rq = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), this.fallweg);
    this.rd = [...Array(64)].map(() => ({ p: P.localToWorld(V((zufall() - .5) * (W - .4), (zufall() - .62) * (H - 1.7), .12)), k: zufall(), v: .55 + zufall() * .25 })); this.treffer = this.viele(new T.CircleGeometry(.13, 20), new T.MeshBasicMaterial({ color: '#ffd98a', map: punkt(), transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), 64, o); this.tq = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), n);
  }
  // ---------- Zelle im Schnitt: Pyramiden, Silberleitung, Silizium mit Grenzschicht, Rückseite. Dazu Draht und Leuchte ----------
  baue_zelle(o) {
    const { st, m } = this, still = this.still, X = -.75, B = 5.2, D = 3.4, U = -1.95, J = this.J = .62, O = this.O = 1.12, F = this.F = D / 2, M = new T.Matrix4();
    const roh = tex(1024, 512, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#8fa3c9'); v.addColorStop(.3, '#66748f'); v.addColorStop(1, '#3f495e'); g.fillStyle = v; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${zufall() < .5 ? '255,255,255' : '10,16,30'},${zufall() * .045})`; g.fillRect(zufall() * w, zufall() * h, 40 + zufall() * 260, 1 + zufall() * 2); } });
    m(kasten(B, J - U, D), std({ map: roh, metalness: .7, roughness: .3 }), X, (J + U) / 2, 0, o); m(kasten(B, O - J, D), std({ color: '#4f7fe0', metalness: .55, roughness: .3 }), X, (O + J) / 2, 0, o);
    this.grenze = leucht('#9fe0ff'); still(m(kasten(B + .02, .045, D + .02), this.grenze, X, J, 0, o)); this.ghof = new T.MeshBasicMaterial({ color: '#63b8ff', map: tex(8, 128, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#000'); v.addColorStop(.5, '#fff'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, w, h); }), transparent: true, opacity: .45, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }); still(m(new T.PlaneGeometry(B, .7), this.ghof, X, J, F + .02, o));
    this.zone = still(m(new T.PlaneGeometry(B, TIEFE + HOCH), new T.MeshBasicMaterial({ map: tex(8, 128, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(70,140,235,0)'); v.addColorStop(.1, 'rgba(70,140,235,.9)'); v.addColorStop(.8, 'rgba(62,126,225,.9)'); v.addColorStop(1, 'rgba(62,126,225,0)'); g.fillStyle = v; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, toneMapped: false }), X, J + (HOCH - TIEFE) / 2, F + .025, o));
    for (const [y, k] of [[O, '#bcd4ff'], [U + .005, '#aab6cc']]) still(m(kasten(B + .01, .018, .012), leucht(k), X, y, F, o)); for (const v of [-1, 1]) still(m(kasten(.014, O - U, .014), leucht('#93a8d0'), X + v * B / 2, (O + U) / 2, F, o)); m(platte(B + .02, D + .02, .2, .02, .015), st.alu, X, U - .2, 0, o); m(platte(B + .5, D + .5, .12, .12, .03), st.eloxal, X, U - .33, 0, o);
    const nx = 26, nz = 17, q = this.viele(new T.ConeGeometry(.1414, .15, 4, 1).rotateY(PI / 4), lack({ color: '#16295f', metalness: .5, roughness: .22, clearcoat: 1, clearcoatRoughness: .1, iridescence: .9, iridescenceIOR: 1.8, iridescenceThicknessRange: [240, 240], flatShading: true }), nx * nz, o); q.castShadow = q.receiveShadow = true; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const s = .82 + zufall() * .36; q.setMatrixAt(i * nz + j, M.makeScale(1, s, 1).setPosition(X - B / 2 + .1 + i * .2, O + .075 * s, -D / 2 + .1 + j * .2)); }
    this.zeichen = [1, -1].map(v => { const q = this.viele(new T.PlaneGeometry(.22, .22), new T.MeshBasicMaterial({ map: tex(64, 64, c => { c.strokeStyle = '#fff'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 32); c.lineTo(52, 32); if (v > 0) { c.moveTo(32, 12); c.lineTo(32, 52); } c.stroke(); }), color: v > 0 ? '#ffc2b6' : '#e2f3ff', transparent: true, depthWrite: false, toneMapped: false }), 13, o); for (let i = 0; i < 13; i++) q.setMatrixAt(i, M.makeTranslation(X - 2.4 + i * .4, J + (v > 0 ? .17 : -.45), F + .04)); q.renderOrder = 2; return q; });
    this.finger = [X - 1.75, X + 1.05]; const f = new T.Shape(); f.moveTo(-.17, 0); f.lineTo(.17, 0); f.quadraticCurveTo(.15, .3, 0, .32); f.quadraticCurveTo(-.15, .3, -.17, 0); for (const x of this.finger) m(new T.ExtrudeGeometry(f, { depth: D - .02, bevelEnabled: false, curveSegments: 16 }), st.silber, x, O, -D / 2 + .01, o);
    const kupfer = std({ color: '#e9a070', metalness: 1, roughness: .22 }), dz = .95, dy = O + .41; m(new T.CylinderGeometry(.1, .1, B - .3, 24).rotateZ(PI / 2), st.silber, X, dy, dz, o);
    // Stromkreis: vom Draht über die Leuchte zurück zur Rückseite
    const K = this.kreis = new T.Group(); o.add(K); const xe = X + B / 2 - .2, lx = 3.0, ly = -1.0;
    const abg = (p, r) => { const c = new T.CurvePath(), v = p.map(a => V(...a)); let a = v[0]; for (let i = 1; i < v.length - 1; i++) { const e = min(r, v[i].distanceTo(a) * .48, v[i].distanceTo(v[i + 1]) * .48), x = v[i].clone().lerp(a, e / v[i].distanceTo(a)), y = v[i].clone().lerp(v[i + 1], e / v[i].distanceTo(v[i + 1])); c.add(new T.LineCurve3(a, x)); c.add(new T.QuadraticBezierCurve3(x, v[i], y)); a = y; } c.add(new T.LineCurve3(a, v.at(-1))); return c; };
    const hin = abg([[this.finger[0], dy, dz], [lx, dy, dz], [lx, ly + 2.15, dz]], .5), zur = abg([[lx, ly + .45, dz], [lx, U - .1, dz], [X + B / 2 - .1, U - .1, dz]], .45), rohr = c => m(new T.TubeGeometry(c, 90, .1, 16), kupfer, 0, 0, 0, K); rohr(abg([[xe, dy, dz], [lx, dy, dz], [lx, ly + 2.15, dz]], .5)); rohr(zur);
    this.zlampe = this.leuchte(K, lx, ly, dz, 1.15, false); this.still(m(new T.CylinderGeometry(.16, .16, .16, 24), st.alu, lx, ly + 2.08, dz, K)); this.hin = hin; this.zur = zur; this.draht = this.viele(new T.SphereGeometry(.12, 18, 14), blau(), 34, K); this.drahtlauf = 0; this.fluss = 0;
    // Lichtteilchen, Elektronen und Löcher vor der Schnittfläche
    const N = 18; this.zp = this.viele(new T.CapsuleGeometry(.035, .55, 4, 10), new T.MeshBasicMaterial({ color: '#ffdc80', toneMapped: false }), N, o); this.ze = this.viele(new T.SphereGeometry(.135, 20, 16), blau(), N, o); this.zl = this.viele(new T.TorusGeometry(.1, .034, 12, 28), orange(), N, o); this.zs = this.viele(new T.PlaneGeometry(.17, .8), new T.MeshBasicMaterial({ map: tex(32, 128, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(225,246,255,.95)'); v.addColorStop(1, 'rgba(160,215,255,0)'); g.fillStyle = v; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, toneMapped: false }), N, o); this.zf = [...Array(N)].map(() => { const s = schein('#ffe9b0', .9, 0); o.add(s); return s; }); this.paare = [...Array(N)].map(() => ({ da: false })); this.naechstes = 0; this.X = X; this.BZ = B; this.U = U;
    this.boden(o, U - .33);
  }
  // ---------- Grenzschicht ganz nah: oben Phosphor mit überzähligen Elektronen, unten Bor mit Löchern. Zusammengefügt bleibt eine geladene Schicht ----------
  baue_grenze(o) {
    const { m } = this, still = this.still, M = new T.Matrix4(), X = [-2.75, -1.65, -.55, .55, 1.65, 2.75], Y = [.5, 1.3, 2.1]; this.gx = X; this.gy = Y; this.haelfte = [1, -1].map(v => {
      const g = new T.Group(); o.add(g); const b = still(m(platte(7, 1.5, 2.6, .08, .03), glas(.2, v > 0 ? '#4d8dff' : '#ffb27a'), 0, v > 0 ? .02 : -2.62, 0, g)); b.renderOrder = 5; m(platte(7.04, 1.54, .07, .08, .015), this.st.alu, 0, v > 0 ? 2.64 : -2.71, 0, g);
      const klein = this.viele(new T.SphereGeometry(.07, 14, 10), std({ color: '#7486a8', metalness: .4, roughness: .4 }), 13 * 6, g); for (let i = 0; i < 13; i++) for (let j = 0; j < 6; j++) klein.setMatrixAt(i * 6 + j, M.makeTranslation(-3.3 + i * .55, v * (.2 + j * .42), -.45));
      const at = []; for (const y of Y) for (const x of X) { const st = lack({ color: v > 0 ? '#8fb4e6' : '#c98f63', metalness: .3, roughness: .24, clearcoat: 1, clearcoatRoughness: .08, emissive: v > 0 ? '#ff5a46' : '#2f7bff', emissiveIntensity: 0 }); m(new T.SphereGeometry(.27, 36, 24), st, x, v * y, 0, g); at.push(st); }
      const z = X.map(x => { const s = new T.Sprite(new T.SpriteMaterial({ map: tex(128, 128, c => { c.strokeStyle = '#fff'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 64); c.lineTo(98, 64); if (v > 0) { c.moveTo(64, 30); c.lineTo(64, 98); } c.stroke(); }), transparent: true, opacity: 0, depthTest: false, toneMapped: false })); s.position.set(x, v * Y[0], .3); s.renderOrder = 8; g.add(s); return s; }); return { g, at, z, v };
    });
    this.gfeld = still(m(new T.PlaneGeometry(7, 1.5), new T.MeshBasicMaterial({ color: '#4fa8ff', map: this.ghof.map, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), 0, 0, -.6, o)); this.gfeld.renderOrder = 1;
    this.gel = this.viele(new T.SphereGeometry(.125, 20, 16), blau(), 19, o); this.glo = this.viele(new T.TorusGeometry(.12, .038, 12, 30), orange(), 19, o); this.gph = still(m(new T.CapsuleGeometry(.04, .6, 4, 10), leucht('#ffdc80'), 0, 0, 0, o)); this.gbl = schein('#ffe9b0', 1.4, 0); this.gbl.material.depthTest = false; o.add(this.gbl); this.gsch = schein('#a8dcff', 2.1, 1); this.gsch.material.depthTest = false; this.gsch.renderOrder = 7; o.add(this.gsch);
    this.GP = 1.2; this.GZ = 3.5; this.gfuegen = 4.6; this.GR = 5.3; this.gdauer = 8;       // Einschlag, Erreichen der Schicht, Rückweg versucht, Dauer von Zusammenfügen und Schuss
    const k = a => new T.CatmullRomCurve3(a.map(p => V(...p))); this.gw = k([[.15, -1.72, .45], [-.55, -1.35, .5], [-1.05, -1.75, .5], [-.45, -1.0, .5], [0, -.72, .5]]); this.gh = k([[.15, -1.72, .45], [.75, -1.55, .5], [1.05, -2.0, .5], [1.1, -2.35, .5]]);
  }
  lauf_grenze(Z, dt, M) {
    const j = Z.fuge, s = Z.schub, z = this.zeit, { gx: X, gy: Y, GP, GZ } = this, spalt = .5 * (1 - glatt(klemm(j / 1.1))), p = V(0, 0, 0), e = V(1, 1, 1), Q = this.Q0 ||= new T.Quaternion(); this.haelfte.forEach(h => { h.g.position.y = h.v * spalt; }); let hell = 0, bl = 0, warm = null, rueck = null;
    for (let i = 0; i < 18; i++) {
      const r = floor(i / 6), x = X[i % 6], w = z * 1.6 + i * 2.3, zi = (r ? .1 : .05), a = V(x + .3 + zi * sin(w), Y[r] + spalt + .24 + zi * sin(w * 1.27), .42), b = V(x + .3 + zi * sin(w * .8), -Y[r] - spalt - .24 + zi * sin(w * 1.1), .42); let da = 1, gr = 1;
      if (!r) { const q = klemm((j - 1.5 - (i * 2 % 5) * .4) / 1.2), g = glatt(q); a.lerp(b, g); a.x += .25 * sin(PI * q); da = q < 1 ? 1 : 0; const f = klemm((q - .55) / .45); hell += f; for (const h of this.haelfte) { const an = h.v > 0 ? klemm(q * 3) : f; h.at[i].emissiveIntensity = an * .35; h.at[i].color.copy(h.v > 0 ? this.gk ||= new T.Color('#8fb4e6') : this.gb ||= new T.Color('#c98f63')).lerp(h.v > 0 ? this.gr ||= new T.Color('#e8453a') : this.gm ||= new T.Color('#2f6fe0'), an); h.z[i].material.opacity = an; h.z[i].scale.setScalar(.36 * an * (1 + (Z.zug ? .12 * sin(z * 9) : 0)) + .001); } }
      if (i === 7 && s > 0) { const q = (s - this.GR) / 2.3; if (q > 0 && q < 1) { rueck = a; gr = 1.5; const u = sin(PI * q); a.y += (.78 - a.y) * min(1, u * 1.25); a.x += .1 * u; } }                       // eines von oben versucht es hinunter und wird abgestoßen
      this.gel.setMatrixAt(i, M.compose(a, Q, e.setScalar(da * gr))); this.glo.setMatrixAt(i, M.compose(b, Q, e.setScalar(da)));
    }
    this.gfeld.material.opacity = hell / 6 * (Z.zug ? .75 : .5); this.gph.visible = s > 0 && s < GP; if (this.gph.visible) { const w = (GP - s) / GP * 6; this.gph.position.set(.15 - .42 * w, -1.72 + w, .5); this.gph.quaternion.copy(this.Q1 ||= new T.Quaternion().setFromUnitVectors(V(0, 1, 0), V(-.42, 1, 0).normalize())); }
    let el = 0, lo = 0; if (s >= GP) { const u = s - GP; el = lo = min(1, u * 6); bl = max(0, 1 - u / .5); if (s < GZ) this.gw.getPoint(klemm(u / (GZ - GP)), p); else { const q = klemm((s - GZ) / .75); p.set(.05 * q, -.72 + 2.42 * q * q * (1.6 - .6 * q), .5); if (q >= 1) p.set(.05 + .08 * sin(z * 1.7), 1.7 + .08 * sin(z * 2.1), .5); } warm = p; }
    Z.zug = s > GZ - .1 && s < GZ + .8 || s > this.GR + .6 && s < this.GR + 1.7; this.gel.setMatrixAt(18, M.compose(p, Q, e.setScalar(el * 1.6 + .0001))); const h = this.gh.getPoint(klemm((s - GP) / 3.6)); this.glo.setMatrixAt(18, M.compose(h, Q, e.setScalar(lo * 1.15 + .0001))); this.gel.instanceMatrix.needsUpdate = this.glo.instanceMatrix.needsUpdate = true; if (rueck) warm = rueck; this.gsch.visible = !!warm && s < this.gdauer; if (warm) this.gsch.position.copy(warm); this.gbl.visible = bl > 0; this.gbl.material.opacity = bl; this.gbl.position.set(.15, -1.72, .6); this.gbl.scale.setScalar(.8 + (1 - bl) * 1.8);
  }
  // ---------- Siliziumkristall: jedes Atom hält vier Nachbarn, in jeder Bindung zwei Elektronen ----------
  baue_kristall(o) {
    const { m } = this, a = 3.5, P = [], c = cos(PI / 4), basis = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]]; for (let i = -4; i < 4; i++) for (let j = -3; j < 3; j++) for (let k = -4; k < 4; k++) for (const b of basis) for (const d of [0, .25]) { const x = (i + b[0] + d) * a, y = (j + b[1] + d) * a + .1, z = (k + b[2] + d) * a, q = V((x - z) * c, y, (x + z) * c); if (abs(q.x) < 7 && abs(q.y) < 6 && q.z < .9 && q.z > -4.2) P.push({ p: q, w: V(zufall() * 6, zufall() * 6, zufall() * 6), v: 13 + zufall() * 5 }); }
    const L = a * sqrt(3) / 4, bind = []; P.forEach((x, i) => P.forEach((y, j) => { if (j > i && abs(x.p.distanceTo(y.p) - L) < .02) bind.push([i, j]); })); this.at = P; this.bi = bind;
    this.atome = this.viele(new T.SphereGeometry(.44, 40, 28), lack({ color: '#fff', metalness: .35, roughness: .24, clearcoat: 1, clearcoatRoughness: .08 }), P.length, o); this.atome.castShadow = this.atome.receiveShadow = true; this.atome.setColorAt(0, new T.Color('#fff')); this.stab = this.viele(new T.CylinderGeometry(.075, .075, 1, 16), std({ color: '#8f9cb5', metalness: .85, roughness: .3 }), bind.length, o); this.stab.castShadow = true; this.be = this.viele(new T.SphereGeometry(.105, 16, 12), blau(), bind.length * 2, o);
    let best = -99; bind.forEach(([i, j], n) => { const q = P[i].p.clone().add(P[j].p).multiplyScalar(.5), w = q.z * 1.2 - hypot(q.x, q.y); if (w > best) { best = w; this.ziel = n; this.zp0 = q; } }); this.frei = m(new T.SphereGeometry(.16, 24, 18), blau(), 0, 0, 0, o); this.still(this.frei); this.freiS = schein(ELEKTRON, 1.5, .8); o.add(this.freiS); this.loch = this.still(m(new T.TorusGeometry(.19, .05, 14, 40), orange(), 0, 0, 0, o)); this.lochS = schein(LOCH, 1.3, .7); o.add(this.lochS); this.blitz = schein('#fff2cc', 3, 0); o.add(this.blitz);
    // Lichtteilchen als kurzer Wellenzug: je mehr Energie, desto enger die Wellen
    this.welle = {}; for (const n in LICHT) { const { farbe, lang } = LICHT[n], pts = [...Array(181)].map((_, i) => { const x = (i / 180 - .5) * 3.4; return V(x, .42 * exp(-x * x / .85) * sin(x / lang * 2 * PI), 0); }), w = this.still(m(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 260, .042, 10), leucht(farbe), 0, 0, 0, o)), s = schein(farbe, 2.6, .55); w.add(s); w.visible = false; this.welle[n] = w; }
    this.flug = V(1, -.62, -.28).normalize(); const q = new T.Quaternion().setFromUnitVectors(V(1, 0, 0), this.flug); for (const n in this.welle) this.welle[n].quaternion.copy(q); this.schuss = null; this.hitze = 0;
    const p = this.zp0, zu = [[.55, .35, .3], [1.5, .75, .35], [2.3, -.1, .25], [1.9, -1.35, .4], [.5, -1.75, .3], [-1.2, -1.25, .4], [-1.9, .2, .3], [-1.0, 1.1, .4], [-.25, .5, .3]]; this.irrweg = new T.CatmullRomCurve3([p, ...zu.map(d => p.clone().add(V(...d))), p]); this.ausweg = new T.CatmullRomCurve3([p, ...[[.4, .3, .35], [.9, 1.1, .4], [.6, 2.2, .4], [1.3, 3.6, .3], [1.5, 7.5, .3]].map(d => p.clone().add(V(...d)))]);
  }
  schiesse(art, bleibt) { this.schuss = { art, bleibt, t: 0, traf: false, fertig: false }; this.hitze = 0; }
  // ---------- Bilanz: 100 Kugeln Sonnenenergie fallen auf die Zelle und landen in vier Gläsern ----------
  baue_bilanz(o) {
    const { st, m } = this, still = this.still, U = this.BU = -3.05, S = this.SX = [-2.85, -.95, .95, 2.85], F = this.BF = ['#ffd23a', '#ff8427', '#8ea3c9', '#a80f28']; this.boden(o, U - .12);
    this.schicht = new T.Group(); this.schicht.position.y = 2.45; o.add(this.schicht); m(platte(7.3, 1.9, .3, .08, .025), lack({ color: '#2b4fa6', metalness: .5, roughness: .24, clearcoat: 1, clearcoatRoughness: .06 }), 0, 0, 0, this.schicht); m(platte(7.34, 1.94, .07, .08, .015), st.alu, 0, -.07, 0, this.schicht); for (let i = 0; i < 9; i++) m(platte(.045, 1.86, .035, .01, .008), st.silber, -3.2 + i * .8, .3, 0, this.schicht);
    this.zweite = new T.Group(); o.add(this.zweite); m(platte(7.3, 1.9, .2, .08, .025), lack({ color: '#c4702c', metalness: .35, roughness: .2, clearcoat: 1, clearcoatRoughness: .05, emissive: '#7a3208', emissiveIntensity: .35 }), 0, 0, 0, this.zweite); for (let i = 0; i < 9; i++) m(platte(.045, 1.86, .035, .01, .008), st.silber, -3.2 + i * .8, .2, 0, this.zweite);
    S.forEach((x, i) => { m(platte(1.72, 1.2, .12, .12, .03), st.alu, x, U - .12, 0, o); still(m(kasten(1.3, .03, .02), leucht(F[i]), x, U - .06, .605, o)); const g = still(m(platte(1.5, 1.0, 3.75, .12, .015), glas(.09), x, U, 0, o)); g.renderOrder = 5; });
    this.kugeln = this.viele(new T.SphereGeometry(.205, 28, 20), lack({ color: '#fff', roughness: .25, metalness: .1, clearcoat: 1, clearcoatRoughness: .1 }), 100, o); this.kugeln.castShadow = this.kugeln.receiveShadow = true;
    const platz = (s, n) => { const e = floor(n / 6), i = n % 6; return V(S[s] + (i % 3 - 1) * .44 + (e % 2 ? .03 : -.03), U + .24 + e * .405, (i < 3 ? .22 : -.22)); }, zahl = [0, 0, 0, 0], K = this.kd = [];
    EINFACH.forEach((n, s) => { for (let i = 0; i < n; i++) K.push({ s, s2: s, a: platz(s, i), b: null }); }); const nach = TANDEM.map((n, s) => n - EINFACH[s]), neu = []; nach.forEach((d, s) => { for (let i = 0; i < d; i++) neu.push([s, platz(s, EINFACH[s] + i)]); }); const w = K.filter(k => k.s === 1).slice(TANDEM[1]).reverse(); w.forEach((k, i) => { [k.s2, k.b] = neu[i]; k.nr = i; });
    const folge = K.map((k, i) => { const n = zahl[k.s]++; return [(n + .5) / EINFACH[k.s], i]; }).sort((a, b) => a[0] - b[0]); folge.forEach(([, i], n) => { K[i].start = n * .06; K[i].x0 = (zufall() - .5) * 6.6; K[i].z0 = (zufall() - .5) * 1.2; K[i].c = new T.Color(F[K[i].s]); K[i].c2 = new T.Color(F[K[i].s2]); }); this.fallzeit = 6 + 1.7; this.wechselzeit = 13 * .13 + 1.1; this.gold = new T.Color('#fff0b8');
  }

  // ---------- Kamera ----------
  fahr(ziel, dauer) { const z = typeof ziel === 'string' ? this.B[ziel] : ziel; if (!dauer) { this.blick = { ...z }; this.fahrt = null; } else this.fahrt = { von: { ...this.blick }, zu: z, t: 0, d: dauer }; }
  groesse(w, h, frei) { const d = min(this.dichte, devicePixelRatio || 1); if (w !== this.w || h !== this.h_ || d !== this.d) { this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); } this.w = w; this.h_ = h; this.k.aspect = w / h; this.f = frei; }
  stell(Z, dt) {
    this.zeit += dt; if (this.fahrt) { const f = this.fahrt, k = glatt(f.t = min(1, f.t + dt / f.d)), l = (a, b) => a * (b / a) ** k, i = (a, b) => a + (b - a) * k, q = f.von.b / f.zu.b, km = abs(log(q)) < .3 ? k : (1 - q ** -k) / (1 - 1 / q); this.blick = { m: f.von.m.clone().lerp(f.zu.m, km), b: l(f.von.b, f.zu.b), h: l(f.von.h, f.zu.h), a: i(f.von.a, f.zu.a), n: i(f.von.n, f.zu.n) }; if (f.t >= 1) this.fahrt = null; }
    this['lauf_' + this.wo](Z, dt, this.M ||= new T.Matrix4());
  }
  lauf_modul(Z, dt, M) {
    const e = V(1, 1, 1), p = V(0, 0, 0); this.rd.forEach((d, i) => { d.k = (d.k + dt * d.v) % 1; const k = d.k / .8, w = 2.7 * (1 - k); p.copy(d.p).addScaledVector(this.fallweg, max(0, w) + .2); const g = k < 1 ? min(1, k * 4) : 0; this.regen.setMatrixAt(i, M.compose(p, this.rq, e.setScalar(g))); const b = k < 1 ? 0 : 1 - (k - 1) / .25; p.copy(d.p); this.treffer.setMatrixAt(i, M.compose(p, this.tq, e.setScalar(b > 0 ? .4 + (1 - b) * 1.6 : 0))); }); this.regen.instanceMatrix.needsUpdate = this.treffer.instanceMatrix.needsUpdate = true; this.lampe(.96 + (ruhig ? 0 : .04 * sin(this.zeit * 1.3)));
  }
  neuesPaar(f) {                                                                  // wo das Licht trifft und welchen Weg das Elektron danach nimmt
    const { J, U, X, BZ } = this, n = this.nr = (this.nr || 0) + 1, u = (n * .618) % 1, v = (n * .381) % 1, art = ['schicht', 'unten', 'unten', 'zurueck', 'schicht', 'unten', 'unten'][(n - 1) % 7], l = X - BZ / 2 + .3, r = X + BZ / 2 - .3, rand = J - TIEFE;
    const x = l + .2 + u * (r - l - .4), y = art === 'schicht' ? J - .22 - v * .2 : rand - .45 - v * 1.1, w = [V(x, y, 0)]; let irrt = 0;
    if (art !== 'schicht') { let a = x, b = y; for (let i = 0; i < (art === 'zurueck' ? 3 : 4); i++) { const g = zufall() * 6.283; a = max(l, min(r, a + .55 * cos(g))); b = max(U + .35, min(rand - .22, b + .5 * sin(g))); w.push(V(a, b, 0)); } if (art === 'zurueck') w.push(V(x, y, 0)); else { while (b < rand - .5) { b += .4; a = max(l, min(r, a + (zufall() - .5) * .9)); w.push(V(a, b, 0)); } w.push(V(a, rand + .04, 0)); } f.weg = new T.CatmullRomCurve3(w); irrt = f.weg.getLength() / .95; }
    Object.assign(f, { da: true, t: 0, art, x, y, e: 1, l: 1, s: n * 2.1, v: .3, w: .3, aus: 0, irrt, ex: x, ey: y, lx: x, ly: y }); const ende = w.at(-1).x; f.f = abs(ende - this.finger[0]) < abs(ende - this.finger[1]) ? 0 : 1;
  }
  lauf_zelle(Z, dt, M) {
    const { J, O, U, X, BZ, F } = this, e = V(1, 1, 1), p = V(0, 0, 0), Q = this.Q0 ||= new T.Quaternion(), schraeg = this.Q1 ||= new T.Quaternion().setFromUnitVectors(V(0, 1, 0), V(-.42, 1, 0).normalize()), z = F + .16; this.kreis.visible = Z.kreis; for (const q of this.zeichen) q.visible = Z.kreis; this.ghof.opacity = Z.kreis ? .16 : .3;
    this.grenze.color.set(Z.kreis ? '#5f9fe0' : '#9fe0ff'); this.zone.visible = Z.kreis; this.zone.material.opacity = .62 + .06 * sin(this.zeit * 2);
    // Jedes siebte Elektron fällt zurück, zwei entstehen in der Grenzschicht, vier darunter und irren erst umher
    if (Z.kreis && Z.licht) { this.naechstes -= dt; if (this.naechstes <= 0) { const f = this.paare.find(q => !q.da); if (f) this.neuesPaar(f); this.naechstes = .62; } }
    const A = 1.1, unten = J - TIEFE, null0 = M0.makeScale(0, 0, 0);
    this.paare.forEach((q, i) => {
      let ph = 0, el = 0, lo = 0, bl = 0, zug = 0;
      if (q.da) {
        q.t += dt; const t = q.t - A;
        if (t < 0) { const w = -t / A * 6.4; ph = 1; p.set(q.x - .42 * w - .1, q.y + w + .25, z); this.zp.setMatrixAt(i, M.compose(p, schraeg, e.setScalar(1))); }
        else {
          bl = max(0, 1 - t / .5);
          if (q.e) {
            el = min(1, t * 6);
            if (t < q.irrt) { q.weg.getPointAt(t / q.irrt, p); q.ex = p.x; q.ey = p.y; }                     // ohne Feld: ziellos
            else if (q.art === 'zurueck') { q.e = q.l = 0; q.aus = .6; }
            else if (q.ey < O - .2) { q.v = min(3.2, q.v + dt * 5); q.ey = min(O - .2, q.ey + dt * q.v); zug = min(1, q.v / 1.6); }      // im Feld: gepackt und hinauf
            else { const d = this.finger[q.f] - q.ex; q.ex += max(-dt * 1.5, min(dt * 1.5, d)); if (abs(d) < .03 && (q.ey += dt * 1.5) > O) { q.e = 0; this.kam = this.zeit; } }
          }
          if (q.l) {
            lo = min(1, t * 6);
            if (q.art === 'zurueck') { const k = glatt(klemm(t / q.irrt)); q.lx = q.x + .22 * sin(k * PI); q.ly = q.y; }
            else if (q.ly > unten) { q.w = min(2.4, q.w + dt * 4); q.ly -= dt * q.w; }                                   // im Feld: das Loch wird hinuntergestoßen
            else { q.lx = max(X - BZ / 2 + .2, min(X + BZ / 2 - .2, q.lx + dt * .4 * sin(q.t * 2.7 + q.s + 2))); q.ly -= dt * (.42 + .32 * sin(q.t * 3.7 + q.s)); if (q.ly < U + .08) q.l = 0; }
          }
          if (q.aus > 0) q.aus -= dt; if (!q.e && !q.l && !(q.aus > 0)) q.da = false;
        }
      }
      if (!ph) this.zp.setMatrixAt(i, null0); this.ze.setMatrixAt(i, el ? M.compose(p.set(q.ex, q.ey, z), Q, e.setScalar(el)) : null0); this.zl.setMatrixAt(i, lo ? M.compose(p.set(q.lx, q.ly, z), Q, e.setScalar(lo)) : null0);
      this.zs.setMatrixAt(i, zug ? M.compose(p.set(q.ex, q.ey - .4 * zug, z - .02), Q, e.set(1, zug, 1)) : null0); e.setScalar(1);
      const s = this.zf[i], aus = q.aus > 0 ? q.aus / .6 : 0; s.visible = bl > 0 || aus > 0; if (bl) { s.material.color.set('#ffe9b0'); s.position.set(q.x, q.y, z + .1); s.material.opacity = bl; s.scale.setScalar(.6 + (1 - bl) * 1.3); } else if (aus) { s.material.color.set('#ff8a4a'); s.position.set(q.x, q.y, z + .1); s.material.opacity = aus * .8; s.scale.setScalar(.9); }
    });
    for (const x of [this.zp, this.ze, this.zl, this.zs]) x.instanceMatrix.needsUpdate = true; const soll = Z.licht && this.zeit - (this.kam ?? -99) < 3 ? 1 : 0; this.fluss += (soll - this.fluss) * (1 - exp(-dt * (soll ? 2.2 : 5))); this.zlampe(this.fluss); if (!Z.kreis) return;
    this.drahtlauf += dt * 1.15 * this.fluss; const La = this.hin.getLength(), Lb = this.zur.getLength(), L = La + Lb, n = 34; for (let i = 0; i < n; i++) { const s = (i / n * L + this.drahtlauf) % L, a = s < La; (a ? this.hin : this.zur).getPointAt(klemm(a ? s / La : (s - La) / Lb), p); p.z += .1; this.draht.setMatrixAt(i, M.compose(p, Q, e.setScalar(.8))); } this.draht.instanceMatrix.needsUpdate = true;
  }
  lauf_kristall(Z, dt, M) {
    const s = this.schuss, P0 = this.zp0, AN = 1.7, e = V(1, 1, 1), z = this.zeit; for (const n in this.welle) this.welle[n].visible = false; let raus = false, frei = null, loch = 0, bl = 0;
    if (s) {
      s.t += dt; const los = loest(s.art), w = this.welle[s.art], weg = s.t * 4.4 - AN * 4.4; if (s.t < AN || !los) { w.visible = weg < 8; w.position.copy(P0).addScaledVector(this.flug, weg); w.position.z += .12; } if (!los && s.t > AN + 1.5) s.fertig = true;
      if (los && s.t >= AN) { const t = s.t - AN, D = s.bleibt ? 5.2 : 2.6; if (!s.traf) { s.traf = true; this.hitze = s.bleibt ? .12 : rest(s.art) * (vielfach(s.art) - 1) * 1.05; } bl = max(0, 1 - t / .7); raus = true; const k = t / D; if (k < 1) { frei = (s.bleibt ? this.irrweg : this.ausweg).getPointAt(s.bleibt ? glatt(k) * .5 + k * .5 : k ** 1.4); loch = 1; } else if (s.bleibt) { raus = false; if (!s.zu) { s.zu = true; this.hitze = .3; } bl = max(bl, .6 - (t - D)); s.fertig = t > D + .5; } else { loch = 1; s.fertig = true; } }
    }
    this.hitze *= exp(-dt * .42); const wellenfront = s && s.traf ? (s.t - AN) * 6 : 0, C = this.C ||= new T.Color(), kalt = this.kalt ||= new T.Color('#7f93bb'), heiss = this.heiss ||= new T.Color('#ff5a35'), W = this.wa ||= this.at.map(() => V(0, 0, 0));
    this.at.forEach((a, i) => { const d = a.p.distanceTo(P0), h = this.hitze * (d < wellenfront ? 1 : 0) * exp(-d * .16), A = .012 + h * .2; W[i].set(a.p.x + A * sin(z * a.v + a.w.x), a.p.y + A * sin(z * a.v * 1.1 + a.w.y), a.p.z + A * sin(z * a.v * .9 + a.w.z)); this.atome.setMatrixAt(i, M.makeTranslation(W[i].x, W[i].y, W[i].z)); this.atome.setColorAt(i, C.copy(kalt).lerp(heiss, min(.95, h * 1.25))); });
    const Y = V(0, 1, 0), d = V(0, 0, 0), q = new T.Quaternion(), mi = V(0, 0, 0), seite = V(0, 0, 0); this.bi.forEach(([i, j], n) => { const a = W[i], b = W[j]; d.subVectors(b, a); const l = d.length(); d.divideScalar(l); mi.addVectors(a, b).multiplyScalar(.5); this.stab.setMatrixAt(n, M.compose(mi, q.setFromUnitVectors(Y, d), e.set(1, l, 1))); seite.set(d.y, -d.x, 0).normalize().multiplyScalar(.13); for (const k of [0, 1]) { const f = raus && n === this.ziel && k; this.be.setMatrixAt(n * 2 + k, f ? M.makeScale(0, 0, 0) : M.makeTranslation(mi.x + (k ? -1 : 1) * (d.x * .13 + seite.x), mi.y + (k ? -1 : 1) * (d.y * .13 + seite.y), mi.z + .09 + (k ? -1 : 1) * d.z * .13)); } });
    for (const x of [this.atome, this.stab, this.be]) x.instanceMatrix.needsUpdate = true; this.atome.instanceColor.needsUpdate = true; this.frei.visible = this.freiS.visible = !!frei; if (frei) { this.frei.position.copy(frei); this.freiS.position.copy(frei); } this.loch.visible = this.lochS.visible = loch > 0; this.loch.position.copy(P0).add(V(0, 0, .2)); this.lochS.position.copy(this.loch.position); this.blitz.position.copy(P0).add(V(0, 0, .3)); this.blitz.material.opacity = klemm(bl); this.blitz.scale.setScalar(1.6 + (1 - bl) * 2.4);
  }
  lauf_bilanz(Z, dt, M) {
    const t = Z.regen, u = Z.zwei, C = this.C ||= new T.Color(), oben = 2.72, z = [0, 0, 0, 0], b0 = V(0, 0, 0); this.zweite.visible = Z.schicht > .01; this.zweite.position.set(0, 2.785 + (1 - glatt(Z.schicht)) * 2.6, 0);
    this.kd.forEach((k, i) => {
      const s = (t - k.start) / 1.7; let c = this.gold, wo = k.s; if (s <= 0) { this.kugeln.setMatrixAt(i, M.makeScale(0, 0, 0)); this.kugeln.setColorAt(i, c); return; }
      if (s < .4) b0.set(k.x0, oben + 4.6 * (1 - s / .4), k.z0); else if (s < 1) { const q = (s - .4) / .6, g = glatt(q); b0.set(k.x0 + (k.a.x - k.x0) * min(1, g * 1.7), oben + (k.a.y - oben) * q * q, k.z0 + (k.a.z - k.z0) * g); c = C.copy(this.gold).lerp(k.c, min(1, q * 2.5)); } else { b0.copy(k.a); c = k.c; z[k.s]++; if (k.b) { const q = klemm((u - k.nr * .13) / 1.1), g = glatt(q); if (q > 0) { b0.lerpVectors(k.a, k.b, g); b0.y += sin(PI * q) * (4.05 - max(k.a.y, k.b.y) + this.BU + .3); c = C.copy(k.c).lerp(k.c2, g); if (q > .5) { z[k.s]--; z[k.s2]++; } } } }
      this.kugeln.setMatrixAt(i, M.makeTranslation(b0.x, b0.y, b0.z)); this.kugeln.setColorAt(i, c);
    }); this.kugeln.instanceMatrix.needsUpdate = this.kugeln.instanceColor.needsUpdate = true; this.stand = z;
  }
  setze() { const w = this.w, h = this.h_, b = this.blick, e = einpassen({ w, h, frei: this.f, mitte: b.m, breite: b.b, hoehe: b.h, a: this.dreh.a + b.a + (ruhig ? 0 : .03 * sin(this.zeit * .35)), b: min(1.5, max(-.02, this.dreh.b + b.n)) }), k = this.k, d = e.ort.distanceTo(b.m); k.near = max(.004, d * .04); k.far = max(120, d * 4); if (this.s.fog) { this.s.fog.near = d - .4; this.s.fog.far = d + 4.8; } k.position.copy(e.ort); k.lookAt(b.m); k.setViewOffset(w, h, -e.x, -e.y, w, h); k.updateProjectionMatrix(); k.updateMatrixWorld(); }
  ort(x, y, z) { return aufsBild(V(x, y, z), this.k, this.w, this.h_); }
  orte(Z) {                                                                     // Schilder je Bild
    const o = (x, y, z) => this.ort(x, y, z), F = this.F; if (this.wo === 'modul') { const p = this.panel.localToWorld(V(0, -1.2, .1)); return { Licht: o(-2.6, 2.3, 2.2), Solarmodul: o(p.x, p.y, p.z), Lampe: o(1.0, -3.2, 2.2) }; }
    if (this.wo === 'zelle') return Z.kreis ? Z.licht ? {} : { Grenzschicht: o(this.X + 1.5, this.J - .18, F), Lampe: o(3.0, -.95, 1.6) } : { Silberleitung: o(this.finger[1] + .1, 2.0, F), Grenzschicht: o(this.X - 1.5, this.J - .4, F), Silizium: o(this.X + .3, -.85, F), Rückseite: o(this.X + 1.6, this.U - .12, F) };
    if (this.wo === 'grenze') return Z.schub > 0 && Z.schub < this.gdauer ? {} : Z.fuge > this.gfuegen ? { Phosphor: o(-2.2, 2.62, .8), Bor: o(-2.2, -2.62, .8), Grenzschicht: o(2.2, 0, .8) } : Z.fuge > 0 ? {} : { Phosphoratom: o(-1.65, 1.0 + .5, .6), 'Elektron zu viel': o(1.75, 3.3, .5), Boratom: o(-1.65, -1.3 - .1, .6), 'Elektron fehlt': o(1.75, -3.3, .5) };
    if (this.wo === 'kristall') { const s = this.schuss, p = this.zp0; if (s && s.traf && loest(s.art) && !(s.bleibt && s.zu)) return { Loch: o(p.x - .15, p.y - .55, p.z + .2), ...(this.frei.visible && this.frei.position.y < 2.6 ? { 'freies Elektron': o(this.frei.position.x, this.frei.position.y + .5, this.frei.position.z) } : {}) }; if (s && !s.fertig) return {}; const a = this.at.reduce((b, x) => hypot(x.p.x + 1.9, x.p.y - 1.6) - x.p.z * .5 < hypot(b.p.x + 1.9, b.p.y - 1.6) - b.p.z * .5 ? x : b); return { Siliziumatom: o(a.p.x, a.p.y, a.p.z + .4), 'zwei Elektronen': o(p.x, p.y - .5, p.z + .2) }; }
    return {};
  }
  saeulen() { return this.SX.map(x => this.ort(x, this.BU - .12, .75)); }
  male() { this.r.shadowMap.needsUpdate = this.bilder++ % 2 < 1; this.r.render(this.s, this.k); }
}
