// Der Versuch von 1887 mit heutigen Laborgeräten (three.js): Drehtisch auf einem Luftlager, optischer Tisch mit Lochraster, darauf Spiegel in Kipphaltern, zwei Glasplatten, weiße LED, Kamera und Bildschirm. Dazu die beiden Lichthälften und der Ätherwind.
// Eigener Entwurf nach üblichen Bauformen, ohne Marke. Größe, Strahlengang und Zahl der Spiegel wie 1887. Norbert, 28.12.2026: kein Messing, modernste Laborausstattung.
// Maße in Metern, die Gruppe „g“ vergrößert alles fünffach auf das Maß der gemeinsamen Bühne (physik/versuch-stil).
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, dreher, leitung, punkt, leinwand, einpassen, aufsBild } from './buehne.js';
import { streifen } from './interferometer.js';
import * as P from './physik.js';
import { OPTIK } from './daten/optik.js';
const { sin, cos, min, max, abs, PI, exp, random, atan2, hypot } = Math, G = PI / 180, MASS = 5, Y0 = -2.1;
const V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a = 0, b = 1) => max(a, min(b, x));
export const ZO = .586, HOCH = ZO + OPTIK.hoehe;                       // Oberkante des Tisches, Höhe der Lichtstrahlen
export const ORANGE = '#ff7a12', BLAU = '#2f86ff';                    // kräftiger als in der Schrift, damit die Strahlen leuchten
const auf = (p, y = HOCH) => V(p[0], y, -p[1]);                        // Tischkoordinaten (x rechts, y nach hinten) nach three.js

const LEDWEISS = new T.Color('#ffffff');

// ---------- Lichtstrahl: Linienzug, der immer zur Kamera zeigt ----------
const STRAHL_V = `attribute vec3 a; attribute vec3 b; attribute vec3 k; uniform vec2 fl; uniform float br; varying float vS; varying float vL;
void main(){ vec4 A = projectionMatrix * modelViewMatrix * vec4(a, 1.), B = projectionMatrix * modelViewMatrix * vec4(b, 1.); vec2 p = A.xy / A.w * fl, q = B.xy / B.w * fl, d = q - p; float l = max(length(d), 1e-4); d /= l; vec4 C = mix(A, B, k.y);
 float w = max(br * projectionMatrix[1][1] * fl.y / C.w, 4.5); vec2 o = (vec2(-d.y, d.x) * k.x + d * (k.y * 2. - 1.) * .25) * w; C.xy += o / fl * C.w; gl_Position = C; vS = k.x; vL = k.z; }`;
const STRAHL_F = `precision highp float; uniform vec3 farbe; uniform float weiss, hell, kopf, puls, schweif, zeit, stark; varying float vS; varying float vL;
void main(){ if (vL > kopf) discard; float r = abs(vS), kern = smoothstep(.34, .10, r), hof = exp(-r * r * 7.) * (1. - r); float h = hell * (.86 + .14 * sin(vL * 9. - zeit * 7.));
 float d = puls - vL; if (puls > -1. && d > -.02) h += stark * exp(-max(d, 0.) / schweif); float d1 = min(1., kern * h * 1.15); gl_FragColor = vec4(farbe * hof * .34 * h + mix(farbe, vec3(1.), weiss + .4 * clamp(h - 1., 0., 1.)) * d1, d1); }`;
class Strahl extends T.Mesh {
  constructor(teile, farbe, br = .011, weiss = .10) {                               // teile: [von, nach, Wegmarke am Anfang, am Ende]
    const g = new T.BufferGeometry(), a = [], b = [], k = [], ix = [];
    for (const [p, q, l, m] of teile) { const n = a.length / 3; for (const [s, e] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { a.push(...p); b.push(...q); k.push(s, e, e ? m : l); } ix.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); }
    for (const [n, w] of [['a', a], ['b', b], ['k', k]]) g.setAttribute(n, new T.BufferAttribute(new Float32Array(w), 3)); g.setIndex(ix);
    super(g, new T.ShaderMaterial({ vertexShader: STRAHL_V, fragmentShader: STRAHL_F, uniforms: { fl: Strahl.fl, br: { value: br * MASS }, farbe: { value: new T.Color(farbe).convertLinearToSRGB() }, weiss: { value: weiss }, hell: { value: 1 }, kopf: { value: -9 }, puls: { value: -9 }, schweif: { value: .5 }, zeit: Strahl.zeit, stark: { value: 0 } }, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, side: T.DoubleSide }));
    this.frustumCulled = false; this.renderOrder = 5; this.u = this.material.uniforms;
  }
}
Strahl.fl = { value: new T.Vector2(1, 1) }; Strahl.zeit = { value: 0 };

// ---------- Ätherwind: ziehende Striche, sichtbar gemacht ----------
const WIND_V = `attribute vec4 i; uniform float zeit, st, br; uniform vec2 fl; varying float vA; varying float vS;
void main(){ float L = 4.4, x = mod(i.x + zeit * (.85 + .3 * i.w), L) - L * .5, l = .30 + .28 * i.w; vec3 o = vec3(x, i.y, i.z); vec4 A = projectionMatrix * modelViewMatrix * vec4(o, 1.), B = projectionMatrix * modelViewMatrix * vec4(o + vec3(l, 0., 0.), 1.); vec2 d = normalize((B.xy / B.w - A.xy / A.w) * fl); vec4 C = mix(A, B, position.x); float w = max(br * projectionMatrix[1][1] * fl.y / C.w, 1.6);
 C.xy += vec2(-d.y, d.x) * position.y * w / fl * C.w; gl_Position = C; vA = position.x * position.x * smoothstep(L * .5, L * .30, abs(x + l * .5)) * st; vS = position.y; }`;
const WIND_F = `precision mediump float; varying float vA; varying float vS; void main(){ gl_FragColor = vec4(vec3(.80, .90, 1.) * vA * .55 * (1. - vS * vS), 1.); }`;

// ---------- Bauteile und Licht eines heutigen Labors ----------
const std = o => new T.MeshStandardMaterial(o), leucht = f => new T.MeshBasicMaterial({ color: f, toneMapped: false });
/** Kasten mit runden Kanten entlang z, Mitte im Ursprung. */
function kasten(b, h, t, r = .006, f = .0015) {
  const s = new T.Shape(), x = b / 2 - f, y = h / 2 - f; r = min(r, x, y); s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  return new T.ExtrudeGeometry(s, { depth: t - 2 * f, bevelEnabled: true, bevelThickness: f, bevelSize: f, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, f - t / 2);
}
const zyl = (r, h, n = 20) => new T.CylinderGeometry(r, r, h, n), quer = g => g.rotateX(PI / 2);      // quer: Achse zeigt nach z
/** Quadratische Platte mit rundem Loch, Vorderseite bei z = 0. */
function rahmen(a, loch, d) { const s = new T.Shape(), b = a / 2 - .001, e = .006; s.moveTo(-b + e, -b); s.lineTo(b - e, -b); s.lineTo(b, -b + e); s.lineTo(b, b - e); s.lineTo(b - e, b); s.lineTo(-b + e, b); s.lineTo(-b, b - e); s.lineTo(-b, -b + e); s.closePath(); const l = new T.Path(); l.absarc(0, 0, loch, 0, 2 * PI, true); s.holes.push(l); return new T.ExtrudeGeometry(s, { depth: d - .002, bevelEnabled: true, bevelThickness: .001, bevelSize: .001, bevelSegments: 1, curveSegments: 24 }).translate(0, 0, .001 - d); }
function spiegelung(r, szene) {                                         // große Leuchtfelder: Blanker Stahl spiegelt klare Streifen
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#46536a', .5, 0, 0, 0, 40, 26, 40); k('#1c2430', .6, 0, -9, 0, 40, .4, 40); for (const x of [-12, -4, 4, 12]) k('#eef5ff', 7, x, 12, 0, 2, .4, 26); k('#ffffff', 6, -14, 3, 13, 2, 12, .5); k('#ffffff', 3.4, 12, 2, 16, 3, 11, .5); k('#a9ccff', 3, 19, 3, -4, .5, 11, 3); k('#a9ccff', 3, -19, 3, -6, .5, 11, 3);
  const p = new T.PMREMGenerator(r); szene.environment = p.fromScene(s, .015, .1, 60).texture; p.dispose(); s.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
}
function licht(r, szene) {
  spiegelung(r, szene); szene.environmentIntensity = .95; const bg = szene.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .72); v.addColorStop(0, '#22375c'); v.addColorStop(.5, '#101c35'); v.addColorStop(1, '#060a15'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); bg.colorSpace = T.SRGBColorSpace;
  const l = new T.SpotLight('#f3f8ff', 1500, 60, 26 * G, .7, 2); l.position.set(10, 16, 12); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0006; l.shadow.normalBias = .02; const b = new T.DirectionalLight('#7fb0ff', 1.1); b.position.set(-8, 7, -9); szene.add(l, l.target, b, new T.HemisphereLight('#b9d0f5', '#1c2636', .5));
}

export class Szene {
  constructor(cv) {
    this.r = zeichner(cv); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .5, 200); this.dreh = { a: 0, b: 0, z: 1 }; this.heim = false; this.winkel = 0; this.wind = 0; this.lampe = 0; this.hell = 1; this.ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches; this.uhr = 0; this.w = 0;
    licht(this.r, this.s); cv.addEventListener('webglcontextrestored', () => { spiegelung(this.r, this.s); this.schirmAlt = null; dispatchEvent(new Event('resize')); }); this.lichter = this.s.children.filter(o => o.isLight).map(o => [o, o.intensity]); this.umwelt = this.s.environmentIntensity;
    const g = this.g = new T.Group(); g.scale.setScalar(MASS); g.position.y = Y0; this.s.add(g); this.st = new T.Group(); g.add(this.st); this.stoff = { stahl: std({ color: '#d3dae2', metalness: 1, roughness: .24 }), matt: std({ color: '#a9b3bf', metalness: 1, roughness: .42 }), schwarz: std({ color: '#1b212b', metalness: .55, roughness: .42, envMapIntensity: 1.5 }), graphit: std({ color: '#39434f', metalness: .6, roughness: .45 }), weiss: std({ color: '#d3dbe6', metalness: .05, roughness: .34 }), knopf: std({ color: '#d8324a', metalness: .3, roughness: .42 }), kabel: std({ color: '#0f1319', roughness: .55 }), kante: leucht('#7db4ff'), gruen: leucht('#7ff0a8') };
    this.boden(); this.lager(); this.tisch(); this.optik(); this.schirm(); this.strahlen(); this.luft(); this.schatten = true;
  }
  // ---------- was stehen bleibt: Boden und Luftlager ----------
  boden() {                                                              // runde dunkle Platte mit Lichtkante, darunter ihr Schein
    const { g, stoff: st } = this, m = bauer(g), still = e => { e.castShadow = e.receiveShadow = false; return e; };
    m(dreher([[0, -.07], [1.14, -.07], [1.16, -.058], [1.16, -.012], [1.148, 0], [0, 0]], 128), std({ color: '#1a222e', metalness: .5, roughness: .5 })); still(m(new T.TorusGeometry(1.1615, .006, 8, 160).rotateX(PI / 2), st.kante, 0, -.035, 0));
    const s = new T.CanvasTexture(leinwand(256, 256, x => { const v = x.createRadialGradient(128, 128, 60, 128, 128, 128); v.addColorStop(0, 'rgba(80,140,255,.40)'); v.addColorStop(1, 'rgba(80,140,255,0)'); x.fillStyle = v; x.fillRect(0, 0, 256, 256); })); still(m(new T.CircleGeometry(1.95, 64).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: s, transparent: true, depthWrite: false, toneMapped: false }), 0, -.09, 0));
  }
  lager() {
    const { g, stoff: st } = this, m = bauer(g);
    m(dreher([[0, 0], [.832, 0], [.84, .008], [.84, .034], [.832, .042], [.80, .046], [.796, .052], [.796, .128], [.80, .134], [.84, .138], [.848, .146], [.848, .176], [.84, .184], [.70, .184], [0, .184]], 128), st.matt); m(dreher([[.7965, .056], [.7985, .056], [.7985, .124], [.7965, .124]], 128), st.schwarz);
    const l = m(new T.TorusGeometry(.8485, .0035, 8, 160).rotateX(PI / 2), st.kante, 0, .161, 0); l.castShadow = false; const sp = m(new T.CylinderGeometry(.742, .742, .008, 128, 1, true), st.kante, 0, .188, 0); sp.castShadow = false;      // Leuchtring und der Spalt, durch den die Luft strömt
    const a = new T.InstancedMesh(new T.BoxGeometry(.042, .0016, .009), leucht('#e6f2ff'), 16), o = new T.Object3D(); for (let i = 0; i < 16; i++) { const w = i / 16 * 2 * PI; o.position.set(.812 * cos(w), .1846, -.812 * sin(w)); o.rotation.y = w; o.scale.set(1, 1, i % 4 ? 1 : 2); o.updateMatrix(); a.setMatrixAt(i, o.matrix); } g.add(a);      // 16 Marken
    this.ring(g, 48, .818, .044, .0062); m(leitung([[-.80, .09, .12], [-.90, .07, .16], [-1.0, .014, .22], [-1.14, .012, .30], [-1.30, -.05, .42]], .011, 40), st.kabel); m(quer(zyl(.017, .04)).rotateY(-80 * G), st.stahl, -.806, .09, .12);      // Druckluft
  }
  /** Kranz aus Innensechskantschrauben, liegend. */
  ring(o, n, r, y, d) { const k = new T.InstancedMesh(dreher([[0, d * .35], [d * .5, d * .35], [d * .5, d], [d * .9, d], [d, d * .9], [d, 0]], 16), this.stoff.stahl, n), q = new T.Object3D(); for (let i = 0; i < n; i++) { const w = (i + .5) / n * 2 * PI; q.position.set(r * cos(w), y, r * sin(w)); q.updateMatrix(); k.setMatrixAt(i, q.matrix); } o.add(k); }
  // ---------- was sich dreht: Drehteller, optischer Tisch, Optik ----------
  tisch() {
    const { st: d, stoff: st } = this, m = bauer(d), H = .17, u = ZO - H, e = .75;
    m(dreher([[0, .192], [.752, .192], [.758, .198], [.758, .222], [.752, .228], [.66, .232], [.63, .24], [.63, u - .034], [.635, u - .03], [.70, u - .026], [.706, u - .02], [.706, u], [0, u]], 128), st.stahl); m(dreher([[.631, .262], [.6335, .262], [.6335, u - .062], [.631, u - .062]], 128), st.schwarz); this.ring(d, 36, .70, .2285, .0075);
    const t = new T.CanvasTexture(leinwand(128, 128, x => { x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#c9d2de'; x.beginPath(); x.arc(64, 64, 21, 0, 7); x.fill(); x.fillStyle = '#05070a'; x.beginPath(); x.arc(64, 64, 16, 0, 7); x.fill(); })); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.setScalar(1 / .05); t.colorSpace = T.SRGBColorSpace; t.anisotropy = min(8, this.r.capabilities.getMaxAnisotropy());
    const oben = std({ color: '#5b6675', map: t, metalness: .55, roughness: .42 }), f = kasten(2 * e, 2 * e, H, .06, .004); f.rotateX(-PI / 2); m(f, [oben, st.matt], 0, ZO - H / 2, 0);
    for (const w of [0, 1, 2, 3]) { const o = new T.Group(); o.rotation.y = w * PI / 2; d.add(o); m(kasten(1.30, .098, .006, .012), st.graphit, 0, ZO - H / 2 - .004, e, o); const l = m(kasten(1.18, .005, .003, .002, .0008), st.kante, 0, ZO - .047, e + .0035, o); l.castShadow = false; }      // dunkle Seitenblenden mit Lichtlinie
    m(kasten(.052, .010, .016, .003), st.schwarz, .778, .215, 0); m(kasten(.030, .004, .006, .001, .0005), st.gruen, .786, .2215, 0).castShadow = false;      // Zeiger für die Marken
  }
  /** Stiel im schwarzen Halterohr auf einem Fuß mit zwei Schrauben. bau(Geometrie, Stoff) setzt die Teile, z: Lage hinter der Strahlachse. */
  stiel(bau, z, kopf = .034) { const { stoff: st } = this, U = -OPTIK.hoehe; bau(zyl(.0058, -U - kopf).translate(0, (U - kopf) / 2, z), st.stahl); bau(zyl(.0105, .052).translate(0, U + .032, z), st.schwarz); bau(kasten(.024, .008, .062, .003).translate(0, U + .004, z), st.schwarz); for (const q of [-1, 1]) bau(zyl(.0048, .005, 14).translate(0, U + .0105, z + q * .0225), st.stahl); bau(zyl(.0042, .012, 12).rotateZ(PI / 2).translate(.0155, U + .044, z), st.knopf); }
  optik() {
    const { st: d, stoff: st } = this, m = bauer(d), spiegel = std({ color: '#eef3fb', metalness: 1, roughness: .05, emissive: '#a9bfe0', emissiveIntensity: .45 }), glas = new T.MeshPhysicalMaterial({ color: '#a9d2ff', roughness: .03, transparent: true, opacity: .42, depthWrite: false, envMapIntensity: 1.8 });
    // Sechzehn Spiegel in Kipphaltern: alle Teile gemeinsam gezeichnet. Vorn (+z) ist die Spiegelfläche, y = 0 die Höhe der Strahlen
    const orte = OPTIK.spiegel.map(([x, y, a, b]) => { const z = V(a, 0, -b), o = V(0, 1, 0); return new T.Matrix4().makeBasis(o.clone().cross(z), o, z).setPosition(auf([x, y])); }), viele = (g, mat) => { const i = new T.InstancedMesh(g, mat, orte.length); orte.forEach((o, n) => i.setMatrixAt(n, o)); i.castShadow = i.receiveShadow = true; d.add(i); };
    viele(rahmen(.064, .0262, .010), st.schwarz); viele(rahmen(.064, .018, .008).translate(0, 0, -.017), st.schwarz); viele(quer(zyl(.0258, .008, 40)).translate(0, 0, -.0032), st.stahl); viele(new T.CircleGeometry(.0245, 40).translate(0, 0, .0012), spiegel); viele(new T.TorusGeometry(.0256, .0014, 8, 44).translate(0, 0, .0006), st.stahl);
    for (const [x, y] of [[-1, 1], [1, 1], [1, -1]]) { viele(quer(zyl(.0024, .034, 10)).translate(x * .0245, y * .0245, -.025), st.stahl); viele(quer(zyl(.0062, .011, 18)).translate(x * .0245, y * .0245, -.041), st.knopf); } this.stiel(viele, -.0125);
    // Zwei Glasplatten in schwarzen Haltern
    const [x, y] = OPTIK.arm1[0], [u, v] = OPTIK.arm1[1], n = hypot(u - x, v - y);
    for (const q of [0, .285]) { const o = new T.Group(); o.position.copy(auf([x + (u - x) / n * q, y + (v - y) / n * q])); d.add(o); const s = m(new T.BoxGeometry(.0125, .056, .066), glas, 0, 0, 0, o); s.castShadow = false; s.renderOrder = 4; const k = new T.LineSegments(new T.EdgesGeometry(s.geometry), new T.LineBasicMaterial({ color: '#d6ecff', transparent: true, opacity: .8 })); k.renderOrder = 5; o.add(k); for (const e of [-1, 1]) { m(kasten(.017, .066, .007, .002), st.schwarz, 0, 0, e * .0365, o); m(zyl(.0032, .006, 12), st.stahl, 0, .0355, e * .0365, o); } m(kasten(.02, .008, .082, .002), st.schwarz, 0, -.032, 0, o); this.stiel((g, mat) => m(g, mat, 0, 0, 0, o), 0, .034); }
    // Weiße LED mit Kühlrippen und Linse, die Öffnung zeigt zum Glas
    const ziel = (o, p, r) => { o.position.copy(auf(p)); o.rotation.y = atan2(r.x, r.z); d.add(o); }, [l, k] = OPTIK.lampe, lr = auf(k).sub(auf(l)).normalize(), L = this.led = new T.Group(), a = [k[0] - lr.x * .028, k[1] + lr.z * .028]; ziel(L, a, lr); this.stiel((g, mat) => m(g, mat, 0, 0, 0, L), -.050, .026);
    m(quer(dreher([[.0205, -.034], [.0245, -.034], [.0245, -.006], [.0268, -.004], [.0268, .006], [.0255, .008], [.0205, .008]], 48)), st.schwarz, 0, 0, 0, L); m(new T.TorusGeometry(.0215, .0016, 8, 44), st.stahl, 0, 0, .0072, L); this.birne = leucht('#1d2736'); m(new T.CircleGeometry(.0205, 36), this.birne, 0, 0, .003, L).castShadow = false; m(kasten(.056, .056, .022, .006), st.weiss, 0, 0, -.045, L); for (let i = 0; i < 7; i++) m(kasten(.056, .056, .0032, .006, .0006), st.matt, 0, 0, -.0605 - i * .0062, L); m(kasten(.040, .040, .042, .004), st.schwarz, 0, 0, -.076, L); m(quer(zyl(.0022, .002, 10)), st.gruen, .0195, .0195, -.0335, L).castShadow = false;
    // Kamera: Objektiv zum Glas, dahinter das Gehäuse
    const [c, e] = OPTIK.rohr, kr = auf(c).sub(auf(e)).normalize(), K = new T.Group(); ziel(K, c, kr); this.stiel((g, mat) => m(g, mat, 0, 0, 0, K), -.082, .026);
    m(quer(dreher([[.0195, 0], [.0232, 0], [.0245, -.0015], [.0245, -.014], [.0225, -.016], [.0225, -.034], [.0205, -.036], [.0205, -.054], [0, -.054], [0, -.006], [.0195, -.006]].reverse(), 48)), st.schwarz, 0, 0, 0, K); m(quer(zyl(.0195, .003, 36)), new T.MeshPhysicalMaterial({ color: '#223a78', roughness: .04, metalness: .3, clearcoat: 1, envMapIntensity: 2 }), 0, 0, -.004, K); m(new T.TorusGeometry(.0226, .0013, 8, 44), st.kante, 0, 0, -.025, K).castShadow = false;
    m(kasten(.052, .052, .056, .005), st.weiss, 0, 0, -.082, K); for (let i = 0; i < 4; i++) m(kasten(.054, .054, .003, .005, .0006), st.matt, 0, 0, -.092 - i * .0062, K); m(quer(zyl(.0022, .002, 10)), st.gruen, .018, .018, -.0535, K).castShadow = false;
    // Netzgerät der LED und die Kabel auf dem Tisch
    const N = [-.29, -.66]; m(kasten(.12, .052, .07, .006), st.weiss, N[0], ZO + .029, -N[1]); m(kasten(.104, .036, .004, .004, .001), st.schwarz, N[0], ZO + .030, -N[1] + .035); m(quer(zyl(.0095, .012, 24)), st.stahl, N[0] + .034, ZO + .030, -N[1] + .042); m(kasten(.044, .018, .001, .002, .0003), leucht('#7db4ff'), N[0] - .020, ZO + .031, -N[1] + .0375).castShadow = false; for (const x of [-.045, .045]) m(zyl(.006, .004, 14), st.kabel, N[0] + x, ZO + .002, -N[1]);
    const kab = p => m(leitung(p.map(q => q.toArray ? q.toArray() : q), .0042, 60), st.kabel); L.updateMatrix(); K.updateMatrix(); const an = (o, z, y = 0) => V(0, y, z).applyMatrix4(o.matrix);
    kab([an(L, -.095), an(L, -.112), [-.56, ZO + .05, .715], [-.50, ZO + .006, .735], [-.40, ZO + .005, .725], [-.36, ZO + .02, .665], [-.345, ZO + .028, .655]]); kab([an(K, -.108), an(K, -.122), [.56, ZO + .05, .72], [.49, ZO + .006, .735], [.36, ZO + .005, .70], [.22, ZO + .005, .60], [.10, ZO + .012, .575], [.03, ZO + .06, .588]]);
  }
  // ---------- Bildschirm: zeigt, was die Kamera sieht ----------
  schirm() {
    const { st: d, stoff: st } = this, m = bauer(d), o = this.monitor = new T.Group(); o.position.set(0, ZO + .098, .615); o.rotation.x = -14 * G; d.add(o); m(kasten(.262, .164, .014, .009), st.schwarz, 0, 0, 0, o); m(kasten(.12, .09, .014, .006), st.graphit, 0, 0, -.012, o); m(kasten(.252, .002, .001, .001, .0003), st.kante, 0, -.0765, .0075, o).castShadow = false;
    m(kasten(.03, .075, .008, .003), st.stahl, 0, ZO + .045, .592).rotation.x = 8 * G; m(kasten(.13, .09, .006, .012), st.stahl, 0, ZO + .003, .600).rotation.x = PI / 2;
    this.sb = leinwand(320, 192, () => {}); this.st2 = new T.CanvasTexture(this.sb); this.st2.colorSpace = T.SRGBColorSpace; this.st2.anisotropy = 4; const f = m(new T.PlaneGeometry(.246, .1476), new T.MeshBasicMaterial({ map: this.st2, toneMapped: false }), 0, .002, .0078, o); f.castShadow = f.receiveShadow = false; this.zeige(0, 0);
  }
  /** Kamerabild auf den Bildschirm: stand = Lage der dunklen Mitte in Streifenbreiten, sicht = 0 (dunkel) bis 1. */
  zeige(stand, sicht) {
    const n = `${stand.toFixed(3)} ${sicht.toFixed(2)}`; if (n === this.schirmAlt) return; this.schirmAlt = n; const g = this.sb.getContext('2d'), W = 320, H = 192; g.globalAlpha = 1; g.fillStyle = '#0a1226'; g.fillRect(0, 0, W, H);
    if (sicht > .01) { g.globalAlpha = sicht; streifen(g, { x: 0, y: 0, b: W, h: H, verschiebung: stand, abstand: W * .42, weiss: true, rund: true, warm: .1 }); g.globalAlpha = 1; } else { g.strokeStyle = '#33539a'; g.lineWidth = 3; g.strokeRect(14, 14, W - 28, H - 28); }
    g.strokeStyle = sicht > .5 ? '#fff' : '#7db4ff'; g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, 26); g.moveTo(W / 2, H); g.lineTo(W / 2, H - 26); g.stroke(); this.st2.needsUpdate = true;
  }
  // ---------- Licht: LED, zwei Hälften, Lichtpunkte im Wettlauf ----------
  strahlen() {
    const d = this.st, sp = (f, s, p) => { const m = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: f, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); m.scale.setScalar(s); if (p) m.position.copy(p); m.visible = false; m.renderOrder = 6; d.add(m); return m; };
const vor = V(0, 0, .012).applyMatrix4(this.led.matrix); this.flamme = [sp('#8fb8ff', .40, vor), sp('#f4f8ff', .12, vor)]; this.flammeL = new T.PointLight('#dfeaff', 0, 9, 2); this.flammeL.position.copy(vor).y += .05; d.add(this.flammeL); this.baelle = [ORANGE, BLAU].map(f => { const h = sp(f, .34), k = sp('#ffffff', .10); h.material.blending = T.NormalBlending; k.renderOrder = 7; return [h, k]; });
    // Wegmarken: Lampe bis Glas −x bis 0, die Arme 0 bis 22 m, Glas bis Kamera 0 bis x
    const zug = (p, l0) => { const z = []; let l = l0; for (let i = 1; i < p.length; i++) { const q = hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); z.push([auf(p[i - 1]).toArray(), auf(p[i]).toArray(), l, l + q]); l += q; } return z; };
    const L = [...OPTIK.lampe, OPTIK.arm1[0]], R = [OPTIK.arm1[0], OPTIK.rohr[0]], len = q => q.slice(1).reduce((s, w, i) => s + hypot(w[0] - q[i][0], w[1] - q[i][1]), 0), n = .0055 * .7071; this.lAn = len(L); this.lAus = len(R);
    this.an = new Strahl(zug(L, -this.lAn), '#e9f1ff', .014, .3); this.arm = [0, 1].map(i => new Strahl(zug(P.ARME[i].p, 0), [ORANGE, BLAU][i], .0105)); this.aus = [0, 1].map(i => new Strahl(zug(R.map(q => [q[0] + n * (i ? 1 : -1), q[1] + n * (i ? 1 : -1)]), 0), [ORANGE, BLAU][i], .0095)); d.add(this.an, ...this.arm, ...this.aus);
  }
  luft() {
    const N = 110, g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 0, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 2, 1, 3]); const i = new Float32Array(N * 4); for (let n = 0; n < N; n++) i.set([random() * 4.4, HOCH - .05 + random() * .34, -1.3 + 2.6 * (n + random()) / N, random()], n * 4); g.setAttribute('i', new T.InstancedBufferAttribute(i, 4)); g.instanceCount = N;
    const m = this.wd = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: WIND_V, fragmentShader: WIND_F, uniforms: { zeit: Strahl.zeit, st: { value: 0 }, br: { value: .0045 * MASS }, fl: Strahl.fl }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); m.frustumCulled = false; m.renderOrder = 8; m.visible = false; this.g.add(m);
  }
  /** Lichtbündel zeigen: vorn = wie weit das Licht seit der Lampe gekommen ist (Meter ab dem Glas, negativ: noch davor; Infinity: alles steht). spaet: 1 Orange kommt später und leuchtet kräftiger, −1 Blau. */
  buendel(vorn, hell = 1, spaet = 0) { this.an.u.kopf.value = vorn; this.an.u.hell.value = hell * (vorn > -9 ? 1 : 0); for (const i of [0, 1]) { this.arm[i].u.kopf.value = vorn; this.arm[i].u.hell.value = hell * (.8 + (i ? -.3 : .3) * spaet); this.aus[i].u.kopf.value = vorn - P.ARME[i].l; this.aus[i].u.hell.value = hell; } }
  /** Einzelne Lichtpulse im Wettlauf: l = Weg im Arm (0 bis 22 m), danach zur Kamera; null blendet sie aus. */
  puls(i, l) {
    const [h, k] = this.baelle[i], A = P.ARME[i], a = this.arm[i].u, o = this.aus[i].u; h.visible = k.visible = l !== null && l < A.l + this.lAus; if (l === null) { a.puls.value = o.puls.value = -9; a.stark.value = o.stark.value = 0; return; }
    a.puls.value = l; a.stark.value = 1.25; a.schweif.value = .42; o.puls.value = l - A.l; o.stark.value = 1.3; o.schweif.value = .2; let p; if (l <= A.l) p = P.ort(i, l); else { const q = klemm((l - A.l) / this.lAus), [u, v] = [OPTIK.arm1[0], OPTIK.rohr[0]]; p = [u[0] + (v[0] - u[0]) * q, u[1] + (v[1] - u[1]) * q]; } h.position.copy(auf(p)); k.position.copy(h.position);
  }
  schritt(dt) {
    this.uhr += dt; Strahl.zeit.value = this.uhr * (this.ruhig ? .5 : 1); if (this.st.rotation.y !== this.winkel) { this.st.rotation.y = this.winkel; this.schatten = true; }
    if (this.hellAlt !== this.hell) { const h = this.hellAlt = this.hell; for (const [o, i] of this.lichter) o.intensity = i * h; this.s.environmentIntensity = this.umwelt * (.35 + .65 * h); this.s.backgroundIntensity = .4 + .6 * h; }
    const l = this.lampe; this.birne.color.set('#1d2736').lerp(LEDWEISS, l); this.flamme.forEach((m, i) => { m.visible = l > 0; m.material.opacity = l * [.5, .95][i]; }); this.flammeL.intensity = 9 * l; this.wd.visible = this.wind > .003; this.wd.material.uniforms.st.value = this.wind; this.kamera(dt);
  }
  // ---------- Kamera ----------
  /** Blick auf die Höhe y (Meter) von a (Grad, positiv = von rechts) und aus der Höhe b, so weit weg, dass Breite br und Höhe ho (Meter) in die freie Fläche passen. */
  blick(y, a, b, br, ho, sofort, tempo = 2.4) { this.soll = { y, a, b, br, ho }; this.tempo = tempo; if (sofort || !this.sicht) this.sicht = { ...this.soll }; }
  groesse(w, h, frei) { const d = min(2, devicePixelRatio || 1); if (w !== this.w || h !== this.h || d !== this.d2) { this.d2 = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); Strahl.fl.value.set(w * d / 2, h * d / 2); this.frei = { ...frei }; } this.frei ||= { ...frei }; this.freiZiel = frei; this.w = w; this.h = h; this.k.aspect = w / h; this.setze(); }
  kamera(dt) {
    const s = this.sicht, o = this.soll; if (!s || !this.frei) return; const k = 1 - exp(-dt * this.tempo), q = 1 - exp(-dt * 5); for (const n in s) s[n] += (o[n] - s[n]) * k; let r = 0; for (const n of 'xywh') { const e = this.freiZiel[n] - this.frei[n]; this.frei[n] += e * q; r += abs(e); }
    if (this.heim) { const e = exp(-dt * 5), d = this.dreh; d.a *= e; d.b *= e; d.z = 1 + (d.z - 1) * e; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) this.heim = false; } this.setze();
  }
  setze() {
    const s = this.sicht, d = this.dreh, k = this.k; if (!s || !this.w) return; const mitte = V(0, Y0 + s.y * MASS, 0), e = einpassen({ w: this.w, h: this.h, frei: this.frei, mitte, breite: s.br * MASS / d.z, hoehe: s.ho * MASS / d.z, a: (s.a + d.a + (this.ruhig ? 0 : 1.1 * sin(this.uhr * .35))) * G, b: klemm(s.b + d.b, 6, 86) * G });
    k.position.copy(e.ort); k.lookAt(mitte); k.setViewOffset(this.w, this.h, -e.x, -e.y, this.w, this.h); k.updateMatrixWorld();
  }
  ort(v) { return aufsBild(this.g.localToWorld(v), this.k, this.w, this.h); }
  /** Punkt auf dem Tisch (Meter, dreht sich mit) im Bild. */
  marke(p, y = HOCH) { return this.ort(auf(p, y).applyAxisAngle(V(0, 1, 0), this.winkel)); }
  /** Winkel und Abstand (Meter) der Bildstelle von der Drehachse, gemessen auf der Oberfläche des Tisches. */
  trifft(x, y) { const r = this.ray ||= new T.Raycaster(); r.setFromCamera(new T.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2), this.k); const p = r.ray.intersectPlane(new T.Plane(V(0, 1, 0), -(Y0 + ZO * MASS)), V(0, 0, 0)); return p && { w: atan2(-p.z, p.x), r: hypot(p.x, p.z) / MASS }; }
  /** Mitte und Höhe des Bildschirms im Bild: Von dort wächst das Kamerabild heraus. */
  bildschirm() { this.g.updateMatrixWorld(); const m = this.monitor.localToWorld(V(0, 0, .01)), a = aufsBild(m, this.k, this.w, this.h), b = aufsBild(m.clone().add(V(0, .07 * MASS, 0)), this.k, this.w, this.h); return { x: a.x, y: a.y, d: 2 * hypot(a.x - b.x, a.y - b.y) }; }
  schilder() { return { Lampe: this.marke([-.60, -.80], HOCH - .16), Spiegel: this.marke([-.57, .57], HOCH + .17), Glasplatten: this.marke([.05, -.02], HOCH + .10), Kamera: this.marke([.60, -.80], HOCH - .16), Bildschirm: this.marke([0, -.80], ZO - .06), Luftlager: this.ort(V(-.30, .10, .95)) }; }
  male() { if (this.schatten) { this.r.shadowMap.needsUpdate = true; this.schatten = false; } this.r.shadowMap.autoUpdate = false; this.r.render(this.s, this.k); }
}
export { V, auf, OPTIK };
