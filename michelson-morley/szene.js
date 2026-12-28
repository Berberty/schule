// Das Gerät von 1887 in Echtzeit (three.js): Eisentrog mit Quecksilber, Holzring, Stein, darauf Spiegel, Glasplatten, Lampe und Fernrohr. Dazu die beiden Lichthälften und der Ätherwind.
// Maße in Metern, die Gruppe „g“ vergrößert alles fünffach auf das Maß der gemeinsamen Bühne (physik/versuch-stil).
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, stoffe, bauer, dreher, sockel, punkt, leinwand, einpassen, aufsBild } from './buehne.js';
import * as P from './physik.js';
import { OPTIK } from './daten/optik.js';
const { sin, cos, min, max, abs, PI, exp, random, atan2, hypot } = Math, G = PI / 180, MASS = 5, Y0 = -2.1;
const V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a = 0, b = 1) => max(a, min(b, x));
export const ZO = .586, HOCH = ZO + OPTIK.hoehe;                       // Oberkante des Steins, Höhe der Lichtstrahlen
export const ORANGE = '#ff7a12', BLAU = '#2f86ff';                    // kräftiger als in der Schrift, weil Licht auf hellem Stein ausbleicht
const auf = (p, y = HOCH) => V(p[0], y, -p[1]);                        // Steinkoordinaten (x rechts, y nach hinten) nach three.js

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

// Sandstein: Flecken, Körner und kleine Poren, auf die Fläche gemalt
const steinbild = () => leinwand(1024, 1024, (x, w) => {
  x.fillStyle = '#93866f'; x.fillRect(0, 0, w, w); for (let i = 0; i < 300; i++) { const r = 30 + random() * 190, X = random() * w, Y = random() * w, f = random() < .5 ? '255,236,200' : '44,30,18', v = x.createRadialGradient(X, Y, 0, X, Y, r); v.addColorStop(0, `rgba(${f},.075)`); v.addColorStop(1, `rgba(${f},0)`); x.fillStyle = v; x.fillRect(X - r, Y - r, 2 * r, 2 * r); }
  const b = x.getImageData(0, 0, w, w), d = b.data; for (let i = 0; i < d.length; i += 4) { const k = (random() - .5) * 26 + (random() < .02 ? -34 * random() : 0); d[i] += k; d[i + 1] += k; d[i + 2] += k * .9; } x.putImageData(b, 0, 0); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(38,27,17,${.15 + .3 * random()})`; x.beginPath(); x.ellipse(random() * w, random() * w, .8 + random() * 2, .6 + random() * 1.3, random() * 3, 0, 7); x.fill(); }
});

// Leiste mit kleiner Fase: Die Kante fängt das Licht
const leiste = (x, y, z, f = .0015) => { const s = new T.Shape(), a = x / 2 - f, b = y / 2 - f; s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.closePath(); return new T.ExtrudeGeometry(s, { depth: z - 2 * f, bevelEnabled: true, bevelThickness: f, bevelSize: f, bevelSegments: 1 }).translate(0, 0, f - z / 2); };

export class Szene {
  constructor(cv) {
    this.r = zeichner(cv); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .5, 200); this.dreh = { a: 0, b: 0, z: 1 }; this.heim = false; this.winkel = 0; this.wind = 0; this.lampe = 0; this.hell = 1; this.ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches; this.uhr = 0; this.w = 0;
    licht(this.r, this.s); this.lichter = this.s.children.filter(o => o.isLight).map(o => [o, o.intensity]); this.umwelt = this.s.environmentIntensity;
    const g = this.g = new T.Group(); g.scale.setScalar(MASS); g.position.y = Y0; this.s.add(g); this.st = new T.Group(); g.add(this.st); this.stoff = stoffe(); this.stoff.boden.metalness = .5; sockel(bauer(this.s), this.stoff, Y0, 5.1); this.trog(); this.stein(); this.optik(); this.strahlen(); this.luft(); this.schatten = true;
  }
  // ---------- was stehen bleibt: Trog und Quecksilber ----------
  trog() {
    const { g, stoff: st } = this, m = bauer(g), guss = new T.MeshStandardMaterial({ color: '#6a6661', metalness: .45, roughness: .5 });
    m(dreher([[.30, 0], [.83, 0], [.836, .006], [.836, .018], [.83, .024], [.809, .03], [.805, .036], [.805, .176], [.82, .182], [.83, .187], [.83, .197], [.827, .2], [.795, .2], [.792, .197], [.792, .02], [.30, .02]], 128), guss);
    m(new T.TorusGeometry(.831, .0055, 12, 128), st.messing, 0, .186, 0).rotation.x = PI / 2;
    const q = m(new T.RingGeometry(.3, .795, 128), new T.MeshStandardMaterial({ color: '#dfe3e8', metalness: 1, roughness: .05, emissive: '#9fb2c8', emissiveIntensity: .28 }), 0, .186, 0); q.rotation.x = -PI / 2; q.castShadow = false;      // Quecksilber
    const a = new T.InstancedMesh(new T.BoxGeometry(.03, .002, .009), new T.MeshStandardMaterial({ color: '#f2ead6', roughness: .6 }), 16), o = new T.Object3D(); for (let i = 0; i < 16; i++) { const w = i / 16 * 2 * PI; o.position.set(.811 * cos(w), .2008, -.811 * sin(w)); o.rotation.y = w; o.scale.z = i % 4 ? 1 : 1.9; o.updateMatrix(); a.setMatrixAt(i, o.matrix); } g.add(a);      // 16 Marken
  }
  // ---------- was sich dreht: Holzring, Stein, Optik ----------
  stein() {
    const { st: d, stoff: st } = this, m = bauer(d), b = .014, holz = new T.MeshStandardMaterial({ color: '#7a4d28', roughness: .55 });
    m(dreher([[.35, .042], [.744, .042], [.75, .048], [.75, .284], [.744, .288], [.35, .288]], 128), holz); for (const y of [.215, .262]) m(new T.TorusGeometry(.7505, .005, 10, 128), st.messing, 0, y, 0).rotation.x = PI / 2;
    const t = new T.CanvasTexture(steinbild()); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.setScalar(1 / 1.5); t.offset.setScalar(.5); t.anisotropy = min(8, this.r.capabilities.getMaxAnisotropy()); const h = t.clone(); h.colorSpace = T.NoColorSpace;
    const f = new T.Shape(), e = .75 - b; f.moveTo(-e, -e); f.lineTo(e, -e); f.lineTo(e, e); f.lineTo(-e, e); f.closePath(); const g = new T.ExtrudeGeometry(f, { depth: .298 - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3 }); g.rotateX(-PI / 2);
    m(g, new T.MeshStandardMaterial({ map: t, bumpMap: h, bumpScale: 1.6, roughness: .86 }), 0, .288 + b, 0);
    m(new T.CylinderGeometry(.0065, .0008, .05, 16), st.messing, .811, .231, 0); m(new T.BoxGeometry(.08, .014, .03), st.messing, .783, .262, 0);              // Zeiger für die Marken
  }
  optik() {
    const { st: d, stoff: st } = this, m = bauer(d), { messing, gedreht, dunkel, stahl } = st, spiegel = new T.MeshStandardMaterial({ color: '#f1efe8', metalness: 1, roughness: .06, emissive: '#aebccf', emissiveIntensity: .5 }), rahmen = new T.MeshStandardMaterial({ color: '#e8c27a', metalness: .7, roughness: .5 }), U = -OPTIK.hoehe;
    // Sechzehn Spiegel: alle Teile gemeinsam gezeichnet. Vorn (+z) ist die Spiegelfläche, y = 0 die Höhe der Strahlen
    const orte = OPTIK.spiegel.map(([x, y, a, b]) => { const z = V(a, 0, -b), o = V(0, 1, 0); return new T.Matrix4().makeBasis(o.clone().cross(z), o, z).setPosition(auf([x, y])); }), viele = (g, mat) => { const i = new T.InstancedMesh(g, mat, orte.length); orte.forEach((o, n) => i.setMatrixAt(n, o)); i.castShadow = i.receiveShadow = true; d.add(i); }, vorn = p => dreher(p, 40).rotateX(PI / 2);
    viele(vorn([[0, -.018], [.0300, -.018], [.0322, -.0155], [.0322, .001], [.0305, .0032], [.0276, .0032], [.0268, .0008], [0, .0008]]), gedreht); viele(new T.CircleGeometry(.0268, 40).translate(0, 0, .0012), spiegel);
    viele(new T.CylinderGeometry(.0065, .0065, .085, 16).translate(0, -.0675, -.016), messing); viele(dreher([[0, 0], [.027, 0], [.0285, .0015], [.0285, .008], [.026, .0105], [.012, .013], [.0085, .02], [0, .02]], 36).translate(0, U, -.016), messing);
    for (const w of [90, 210, 330]) viele(new T.CylinderGeometry(.0052, .0052, .012, 14).rotateX(PI / 2).translate(.02 * cos(w * G), .02 * sin(w * G), -.024), stahl);
    { const o = new T.Group(); o.applyMatrix4(orte.at(-1)); d.add(o); const s = (p, y) => { const e = m(dreher(p, 40), messing, 0, 0, 0, o); e.rotation.x = -PI / 2; e.position.z = y; }; m(new T.CylinderGeometry(.004, .004, .06, 14), stahl, 0, 0, -.05, o).rotation.x = PI / 2; s([[0, 0], [.019, 0], [.02, .001], [.02, .014], [.019, .015], [0, .015]], -.07); }      // letzter Spiegel mit Feinschraube
    // Zwei Glasplatten in Messingrahmen
    const gl = new T.MeshPhysicalMaterial({ color: '#cfeee6', roughness: .03, transparent: true, opacity: .32, depthWrite: false, envMapIntensity: 1.8 }), [x, y] = OPTIK.arm1[0], [u, v] = OPTIK.arm1[1], n = hypot(u - x, v - y);
    for (const q of [0, .285]) { const o = new T.Group(); o.position.copy(auf([x + (u - x) / n * q, y + (v - y) / n * q])); d.add(o); const s = m(new T.BoxGeometry(.0125, .056, .066), gl, 0, 0, 0, o); s.castShadow = false; s.renderOrder = 4; for (const e of [-1, 1]) m(leiste(.016, .064, .006), rahmen, 0, 0, e * .0355, o); m(leiste(.018, .007, .080), rahmen, 0, -.031, 0, o); m(new T.CylinderGeometry(.0065, .0065, .075, 16), messing, 0, -.071, 0, o); m(dreher([[0, 0], [.03, 0], [.0315, .0015], [.0315, .008], [.029, .0105], [.012, .013], [.0085, .02], [0, .02]], 36), messing, 0, U, 0, o); }
    // Öllampe mit Glaszylinder, davor eine Linse
    const [l, k] = OPTIK.lampe.map(p => auf(p, ZO)); m(dreher([[0, 0], [.050, 0], [.053, .003], [.053, .008], [.046, .012], [.030, .017], [.024, .024], [.030, .032], [.040, .042], [.042, .056], [.036, .068], [.020, .076], [.018, .082], [.024, .085], [.024, .094], [.021, .097], [0, .097]], 56), messing, l.x, l.y, l.z);
    const zy = m(dreher([[.0205, 0], [.0205, .030], [.0125, .052], [.0115, .125]], 40), new T.MeshPhysicalMaterial({ color: '#fff4e2', roughness: .03, transparent: true, opacity: .16, depthWrite: false, side: T.DoubleSide, envMapIntensity: 1.8 }), l.x, l.y + .096, l.z); zy.castShadow = zy.receiveShadow = false; zy.renderOrder = 7; const kn = m(new T.CylinderGeometry(.009, .009, .006, 20), messing, l.x - .052, l.y + .072, l.z); kn.rotation.z = PI / 2; m(new T.CylinderGeometry(.003, .003, .036, 10), messing, l.x - .034, l.y + .072, l.z).rotation.z = PI / 2;
    { const o = new T.Group(); o.position.copy(k); o.lookAt(o.position.clone().add(auf(OPTIK.arm1[0], ZO)).sub(k)); o.rotation.set(0, atan2(-(l.x - k.x), -(l.z - k.z)), 0); d.add(o); m(new T.TorusGeometry(.029, .0042, 12, 48), messing, 0, -U, 0, o); const s = m(new T.CircleGeometry(.028, 40), gl, 0, -U, 0, o); s.castShadow = false; m(new T.CylinderGeometry(.005, .005, .085, 14), messing, 0, .046, 0, o); m(dreher([[0, 0], [.028, 0], [.030, .002], [.030, .007], [.010, .011], [0, .011]], 36), messing, 0, 0, 0, o); }
    // Fernrohr mit Messschraube, die Drehachse zeigt vom Glas zum Auge
    const a = auf(OPTIK.rohr[0]), e = auf(OPTIK.rohr[1]), lg = a.distanceTo(e), f = this.rohr = new T.Group(); f.position.copy(a); f.quaternion.setFromUnitVectors(V(0, 1, 0), e.clone().sub(a).normalize()); d.add(f); this.lg = lg;
    m(dreher([[.026, .004], [.031, 0], [.034, .002], [.034, .034], [.031, .037], [.0265, .040], [.0265, lg - .115], [.030, lg - .112], [.030, lg - .096], [.0265, lg - .093], [.0195, lg - .090], [.0195, lg - .044], [.023, lg - .041], [.023, lg - .016], [.0275, lg - .006], [.0275, lg], [.012, lg], [.010, lg - .004]], 64), messing, 0, 0, 0, f); m(new T.CircleGeometry(.027, 36).rotateX(PI / 2), dunkel, 0, .004, 0, f); m(dreher([[.0232, 0], [.0285, 0], [.0295, .002], [.0295, .010], [.0285, .012], [.0232, .012]], 48), dunkel, 0, lg - .010, 0, f);
    const au = new T.Mesh(new T.CircleGeometry(.0115, 28).rotateX(-PI / 2), this.auge = new T.MeshBasicMaterial({ color: '#0b0e14' })); au.position.y = lg + .0025; f.add(au);
    m(new T.CylinderGeometry(.0045, .0045, .05, 14), stahl, 0, lg - .067, -.036, f).rotation.x = PI / 2; const tr = m(dreher([[0, 0], [.0165, 0], [.0175, .001], [.0175, .013], [.0165, .014], [0, .014]], 40), gedreht, 0, lg - .067, -.055, f); tr.rotation.x = -PI / 2;
    const r = e.clone().sub(a).normalize(); for (const t of [.07, lg - .15]) { const c = a.clone().addScaledVector(r, t); m(new T.CylinderGeometry(.0075, .0075, .085, 16), messing, c.x, ZO + .045, c.z); m(dreher([[0, 0], [.032, 0], [.034, .002], [.034, .008], [.031, .011], [.012, .014], [.009, .022], [0, .022]], 36), messing, c.x, ZO, c.z); m(new T.TorusGeometry(.0295, .0042, 12, 44), messing, 0, t, 0, f).rotation.x = PI / 2; }
  }
  // ---------- Licht: Flamme, zwei Hälften, Lichtpunkte im Wettlauf ----------
  strahlen() {
    const d = this.st, sp = (f, s, p) => { const m = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: f, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); m.scale.setScalar(s); if (p) m.position.copy(p); m.visible = false; m.renderOrder = 6; d.add(m); return m; };
    this.flamme = [sp('#ff9f45', .62, auf(OPTIK.lampe[0], HOCH + .005)), sp('#fff0cc', .13, auf(OPTIK.lampe[0], HOCH + .005))]; this.flammeL = new T.PointLight('#ffb060', 0, 9, 2); this.flammeL.position.copy(auf(OPTIK.lampe[0], HOCH + .05)); d.add(this.flammeL); this.baelle = [ORANGE, BLAU].map(f => { const h = sp(f, .34), k = sp('#ffffff', .10); h.material.blending = T.NormalBlending; k.renderOrder = 7; return [h, k]; });
    // Wegmarken: Lampe bis Glas −x bis 0, die Arme 0 bis 22 m, Glas bis Fernrohr 0 bis x
    const zug = (p, l0) => { const z = []; let l = l0; for (let i = 1; i < p.length; i++) { const q = hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); z.push([auf(p[i - 1]).toArray(), auf(p[i]).toArray(), l, l + q]); l += q; } return z; };
    const L = [...OPTIK.lampe, OPTIK.arm1[0]], R = [OPTIK.arm1[0], OPTIK.rohr[0]], len = q => q.slice(1).reduce((s, w, i) => s + hypot(w[0] - q[i][0], w[1] - q[i][1]), 0), n = .0055 * .7071; this.lAn = len(L); this.lAus = len(R);
    this.an = new Strahl(zug(L, -this.lAn), '#ffe3b0', .014, .3); this.arm = [0, 1].map(i => new Strahl(zug(P.ARME[i].p, 0), [ORANGE, BLAU][i], .0105)); this.aus = [0, 1].map(i => new Strahl(zug(R.map(q => [q[0] + n * (i ? 1 : -1), q[1] + n * (i ? 1 : -1)]), 0), [ORANGE, BLAU][i], .0095)); d.add(this.an, ...this.arm, ...this.aus);
  }
  luft() {
    const N = 110, g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 0, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 2, 1, 3]); const i = new Float32Array(N * 4); for (let n = 0; n < N; n++) i.set([random() * 4.4, HOCH - .05 + random() * .34, -1.3 + 2.6 * (n + random()) / N, random()], n * 4); g.setAttribute('i', new T.InstancedBufferAttribute(i, 4)); g.instanceCount = N;
    const m = this.wd = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: WIND_V, fragmentShader: WIND_F, uniforms: { zeit: Strahl.zeit, st: { value: 0 }, br: { value: .0045 * MASS }, fl: Strahl.fl }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); m.frustumCulled = false; m.renderOrder = 8; m.visible = false; this.g.add(m);
  }
  /** Lichtbündel zeigen: vorn = wie weit das Licht seit der Lampe gekommen ist (Meter ab dem Glas, negativ: noch davor; Infinity: alles steht). spaet: 1 Orange kommt später und leuchtet kräftiger, −1 Blau. */
  buendel(vorn, hell = 1, spaet = 0) { this.an.u.kopf.value = vorn; this.an.u.hell.value = hell * (vorn > -9 ? 1 : 0); for (const i of [0, 1]) { this.arm[i].u.kopf.value = vorn; this.arm[i].u.hell.value = hell * (.8 + (i ? -.3 : .3) * spaet); this.aus[i].u.kopf.value = vorn - P.ARME[i].l; this.aus[i].u.hell.value = hell; } }
  /** Einzelne Lichtpulse im Wettlauf: l = Weg im Arm (0 bis 22 m), danach zum Fernrohr; null blendet sie aus. */
  puls(i, l) {
    const [h, k] = this.baelle[i], A = P.ARME[i], a = this.arm[i].u, o = this.aus[i].u; h.visible = k.visible = l !== null && l < A.l + this.lAus; if (l === null) { a.puls.value = o.puls.value = -9; a.stark.value = o.stark.value = 0; return; }
    a.puls.value = l; a.stark.value = 1.25; a.schweif.value = .42; o.puls.value = l - A.l; o.stark.value = 1.3; o.schweif.value = .2; let p; if (l <= A.l) p = P.ort(i, l); else { const q = klemm((l - A.l) / this.lAus), [u, v] = [OPTIK.arm1[0], OPTIK.rohr[0]]; p = [u[0] + (v[0] - u[0]) * q, u[1] + (v[1] - u[1]) * q]; } h.position.copy(auf(p)); k.position.copy(h.position);
  }
  schritt(dt) {
    this.uhr += dt; Strahl.zeit.value = this.uhr * (this.ruhig ? .5 : 1); if (this.st.rotation.y !== this.winkel) { this.st.rotation.y = this.winkel; this.schatten = true; }
    if (this.hellAlt !== this.hell) { const h = this.hellAlt = this.hell; for (const [o, i] of this.lichter) o.intensity = i * h; this.s.environmentIntensity = this.umwelt * (.35 + .65 * h); }
    const l = this.lampe * (.93 + .05 * sin(this.uhr * 11) * sin(this.uhr * 5.3)); this.flamme.forEach((m, i) => { m.visible = l > 0; m.material.opacity = l * [.62, 1][i]; }); this.flammeL.intensity = 15 * l; this.wd.visible = this.wind > .003; this.wd.material.uniforms.st.value = this.wind; this.kamera(dt);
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
  /** Punkt auf dem Stein (Meter, dreht sich mit) im Bild. */
  marke(p, y = HOCH) { return this.ort(auf(p, y).applyAxisAngle(V(0, 1, 0), this.winkel)); }
  /** Winkel und Abstand (Meter) der Bildstelle von der Drehachse, gemessen auf der Oberfläche des Steins. */
  trifft(x, y) { const r = this.ray ||= new T.Raycaster(); r.setFromCamera(new T.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2), this.k); const p = r.ray.intersectPlane(new T.Plane(V(0, 1, 0), -(Y0 + ZO * MASS)), V(0, 0, 0)); return p && { w: atan2(-p.z, p.x), r: hypot(p.x, p.z) / MASS }; }
  /** Ort und Durchmesser des Okulars im Bild: Von dort wächst der Blick ins Fernrohr heraus. */
  okular() { this.g.updateMatrixWorld(); const m = this.rohr.localToWorld(V(0, this.lg, 0)), a = aufsBild(m, this.k, this.w, this.h), b = aufsBild(m.clone().add(V(0, .0275 * MASS, 0)), this.k, this.w, this.h); return { x: a.x, y: a.y, d: 2 * hypot(a.x - b.x, a.y - b.y) }; }
  schilder() { return { Lampe: this.marke([-.60, -.80], HOCH - .16), Spiegel: this.marke([-.57, .57], HOCH + .17), Glasplatten: this.marke([.08, -.40], ZO), Fernrohr: this.marke([.60, -.92], HOCH - .13), 'Trog mit Quecksilber': this.ort(V(-.30, .10, .95)) }; }
  male() { if (this.schatten) { this.r.shadowMap.needsUpdate = true; this.schatten = false; } this.r.shadowMap.autoUpdate = false; this.r.render(this.s, this.k); }
}
export { V, auf, OPTIK };
