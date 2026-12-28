// Das Streugerät in Echtzeit (three.js): Drehscheibe mit Gradteilung, darauf der Kasten mit Strahler, Goldfolie und Mikroskop. Der Kasten war aus Metall, hier ist er aus Glas, damit man hineinsieht.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, stoffe, bauer, dreher, leitung, sockel, punkt, leinwand, einpassen, aufsBild } from './buehne.js';
const { sin, cos, min, max, PI, exp, random, sqrt, hypot, tan } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a, b) => max(a, min(b, x));
const RQ = 1.62, RS = 1.7, RK = 2.75, YT = -1.55, YO = 1.45, RT = 4.3, OKULAR = 6.92, LINSE = .47;     // Abstand Strahler und Leuchtschirm von der Folie, Halbmesser und Höhe des Kastens, Drehscheibe, Ort und Halbmesser des Okulars
const ort = (r, w, h = 0) => V(r * cos(w * G), h, r * sin(w * G));                                     // w = Ablenkwinkel: 0° nach rechts, 90° auf den Betrachter zu, 180° zurück zum Strahler

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .05, 200); this.dreh = { a: 0, b: 0 }; this.zeit = 0; this.wo = 'geraet'; this.seite = 1; this.f = 1; this.hell = this.hellZiel = 1; this.wach = true; this.strom = Array.from({ length: 46 }, (_, i) => ({ s: i / 46, y: random() - .5, z: random() - .5, g: .7 + .6 * random() }));
    licht(r, this.s); this.geraet(); this.funken(); this.stelle(60);
  }
  geraet() {
    const S = this.s, st = stoffe(), { messing, gedreht, dunkel, stahl, glas } = st, m = bauer(S), std = o => new T.MeshStandardMaterial(o), blei = std({ color: '#7d848c', metalness: .85, roughness: .5 }), gold = std({ color: '#ffc33a', metalness: 1, roughness: .24, side: T.DoubleSide, emissive: '#7a4a00', emissiveIntensity: .45 });
    sockel(m, st, -3.9, 6.1);
    // fest: Fuß mit drei Beinen, Schlauch zur Pumpe
    m(dreher([[0, -3.25], [.95, -3.25], [1.05, -3.15], [1.05, -2.8], [.95, -2.7], [.8, -2.6], [.72, -2.2], [.72, -2.05], [0, -2.05]]), messing); for (const w of [90, 215, 325]) { m(leitung([[.6 * cos(w * G), -2.95, .6 * sin(w * G)], [1.9 * cos(w * G), -2.95, 1.9 * sin(w * G)], [3.1 * cos(w * G), -3.3, 3.1 * sin(w * G)], [3.55 * cos(w * G), -3.75, 3.55 * sin(w * G)]], .2, 40), messing); const f = ort(3.55, w, -3.9); m(dreher([[0, 0], [.42, 0], [.46, .04], [.46, .16], [.38, .22], [0, .22]], 36), dunkel, f.x, f.y, f.z); }
    m(leitung([[-.7, -3, -.3], [-2.2, -3.1, -.9], [-4.2, -3.62, -.6], [-6.4, -3.75, 1.4], [-9, -3.9, 1.2], [-16, -4, -4]], .24, 90), st.gummi);
    // fest: Halter mit Goldfolie und Strahler im Bleikästchen
    m(dreher([[0, YT], [.34, YT], [.34, YT + .12], [.13, YT + .22], [.13, -.74], [0, -.74]], 32), messing); const arm = m(new T.CylinderGeometry(.08, .08, RQ + .3, 16), messing, -(RQ + .3) / 2, YT + .32, 0); arm.rotation.z = PI / 2; m(new T.CylinderGeometry(.09, .09, 1, 16), messing, -RQ - .28, -.75, 0); m(new T.SphereGeometry(.13, 18, 12), messing, -RQ - .28, YT + .32, 0);
    { const a = .6, f = new T.Shape(); f.moveTo(-a - .13, -a - .13); f.lineTo(a + .13, -a - .13); f.lineTo(a + .13, a + .13); f.lineTo(-a - .13, a + .13); f.closePath(); const l = new T.Path(); l.moveTo(-a, -a); l.lineTo(-a, a); l.lineTo(a, a); l.lineTo(a, -a); l.closePath(); f.holes.push(l); const g = m(new T.ExtrudeGeometry(f, { depth: .07, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }), messing, -.035, 0, 0); g.rotation.y = PI / 2; const o = m(new T.PlaneGeometry(2 * a, 2 * a, 14, 14), gold); o.rotation.y = PI / 2; const q = o.geometry.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, .014 * sin(q.getX(i) * 9 + 1) * cos(q.getY(i) * 7)); o.geometry.computeVertexNormals(); }
    { const b = .4, f = new T.Shape(); f.moveTo(-b, -b); f.lineTo(b, -b); f.lineTo(b, b); f.lineTo(-b, b); f.closePath(); const l = new T.Path(); l.absarc(0, 0, .17, 0, 2 * PI, true); f.holes.push(l); const g = m(new T.ExtrudeGeometry(f, { depth: .56, bevelEnabled: true, bevelSize: .035, bevelThickness: .035, bevelSegments: 3, curveSegments: 28 }), blei, -RQ - .58, 0, 0); g.rotation.y = PI / 2; const k = m(new T.CircleGeometry(.17, 28), new T.MeshBasicMaterial({ color: '#d9ffe6' }), -RQ - .2, 0, 0); k.rotation.y = PI / 2; k.castShadow = false; }
    // drehbar: Scheibe mit Gradteilung, Kasten, Mikroskop mit Leuchtschirm
    const d = this.kreis = new T.Group(); S.add(d); const n = (g, mat, x = 0, y = 0, z = 0) => m(g, mat, x, y, z, d); n(dreher([[0, YT - .5], [RT - .12, YT - .5], [RT, YT - .38], [RT, YT - .12], [RT - .12, YT], [0, YT]], 96), gedreht);
    const teil = new T.CanvasTexture(leinwand(1024, 1024, x => { x.translate(512, 512); x.strokeStyle = x.fillStyle = '#1d1003'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 40px "Barlow Condensed",sans-serif'; for (let i = 0; i < 360; i += 2) { x.save(); x.rotate(i * G); x.lineWidth = i % 10 ? 3 : 5; x.beginPath(); x.moveTo(0, -508); x.lineTo(0, i % 10 ? -484 : -466); x.stroke(); if (i % 30 === 0) x.fillText(i > 180 ? 360 - i : i, 0, -434); x.restore(); } })); teil.anisotropy = 8; teil.colorSpace = T.SRGBColorSpace; const ring = n(new T.CircleGeometry(RT - .16, 96), new T.MeshBasicMaterial({ map: teil, transparent: true, opacity: .8, depthWrite: false }), 0, YT + .006, 0); ring.rotation.x = -PI / 2; ring.castShadow = false;
    n(dreher([[RK - .08, YT], [RK + .22, YT], [RK + .26, YT + .05], [RK + .26, YT + .2], [RK + .12, YT + .3], [RK - .08, YT + .3]], 96), messing); n(dreher([[RK - .2, YO - .06], [RK + .1, YO - .06], [RK + .2, YO + .02], [RK + .2, YO + .22], [RK + .1, YO + .3], [RK - .12, YO + .3], [RK - .2, YO + .22], [RK - .2, YO - .06]], 96), messing);
    for (const [g, y] of [[new T.CylinderGeometry(RK, RK, YO - YT, 80, 1, true), (YO + YT) / 2], [new T.CylinderGeometry(RK - .2, RK - .2, .08, 80), YO + .16]]) { const e = n(g, glas, 0, y, 0); e.castShadow = e.receiveShadow = false; e.renderOrder = 6; }
    const roehre = (p, mat) => { const e = n(dreher(p, 56), mat); e.rotation.z = -PI / 2; return e; };              // Drehkörper liegt entlang der x-Achse, die Folie ist bei 0
    roehre([[0, RS + .03], [.44, RS + .03], [.47, RS + .06], [.47, RS + .2], [.36, RS + .28], [.36, RK - .1]], messing); roehre([[.36, RK - .16], [.78, RK - .16], [.82, RK - .12], [.82, RK + .16], [.76, RK + .22], [.52, RK + .26], [.52, 3.75], [.68, 3.81], [.72, 3.85], [.72, 4.15], [.68, 4.2], [.6, 4.22], [.6, 5.3], [.7, 5.35], [.7, 5.55], [.62, 5.6], [.44, 5.62], [.44, 6.25]], messing);
    roehre([[.44, 6.1], [.56, 6.14], [.56, 6.4], [.68, 6.55], [.74, 6.6], [.74, 6.84], [.68, OKULAR], [.52, OKULAR], [LINSE, OKULAR - .06], [LINSE, OKULAR - .4]], dunkel); roehre([[.5, OKULAR - .02], [.60, OKULAR - .02], [.62, OKULAR], [.60, OKULAR + .025], [.5, OKULAR + .025], [.48, OKULAR]], messing); roehre([[.61, 4.35], [.66, 4.38], [.66, 5.15], [.61, 5.18]], dunkel);
    const schirm = n(new T.CylinderGeometry(.58, .58, .07, 48), std({ color: '#e8f4e0', roughness: .9, emissive: '#4dff8a', emissiveIntensity: .9 }), RS, 0, 0); schirm.rotation.z = PI / 2; schirm.castShadow = false;
    const lin = n(new T.CircleGeometry(LINSE, 40), new T.MeshBasicMaterial({ color: '#0b0e14' }), OKULAR - .1, 0, 0); lin.rotation.y = PI / 2; const hof = n(new T.CircleGeometry(.4, 32), new T.MeshBasicMaterial({ map: punkt(), transparent: true, opacity: .4, color: '#7dffa8', depthWrite: false }), OKULAR - .09, 0, 0); hof.rotation.y = PI / 2; hof.castShadow = lin.castShadow = false;
    n(new T.CylinderGeometry(.17, .2, 1.15, 20), messing, 3.6, YT + .55, 0); n(dreher([[0, 0], [.34, 0], [.36, .03], [.36, .12], [.2, .2], [0, .2]], 30), messing, 3.6, YT, 0); { const k = n(new T.CylinderGeometry(.07, .07, 1.9, 14), stahl, 4.77, -.1, 0); k.rotation.x = PI / 2; for (const s of [-1, 1]) { const q = n(dreher([[0, -.13], [.27, -.13], [.31, -.09], [.31, .09], [.27, .13], [0, .13]], 40), messing, 4.77, -.1, s * .92); q.rotation.x = PI / 2; } }
  }
  funken() {                                                                    // Teilchen auf dem Weg zur Folie, sichtbar gemacht. Wohin sie danach fliegen, soll man selbst suchen.
    const N = this.N = 60, g = this.g = new T.BufferGeometry(); this.p = new Float32Array(N * 3).fill(-99); this.a = new Float32Array(N); this.d = new Float32Array(N); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('a', new T.BufferAttribute(this.a, 1)); g.setAttribute('d', new T.BufferAttribute(this.d, 1));
    const m = this.wolke = new T.Points(g, this.pm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { m: { value: punkt() }, h: { value: 700 } }, vertexShader: 'attribute float a,d;uniform float h;varying float v;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=d*h/-q.z;}', fragmentShader: 'uniform sampler2D m;varying float v;void main(){gl_FragColor=vec4(vec3(1.,.96,.82)*texture2D(m,gl_PointCoord).a*v,1.);}' })); m.frustumCulled = false; m.renderOrder = 5; this.s.add(m);
  }
  stelle(w) { this.winkel = w; this.kreis.rotation.y = -w * G; this.wach = true; }
  // ---------- Kamera: Gerät von außen, Blick ins Okular, ganz nah an die Goldfolie ----------
  lage(n) {
    const { w, h, frei: f, kreis_: c } = this, W = ort(1, this.winkel); if (n === 'okular') return { p: W.multiplyScalar(OKULAR - .1 + 2 * LINSE * h / (2 * tan(15 * G) * c.d)), z: V(0, 0, 0), x: c.x + c.d / 2 - w / 2, y: c.y + c.d / 2 - h / 2 };
    if (n === 'folie') return { p: V(1.15 * this.seite, .1, .55), z: V(0, 0, 0), x: f.x + f.w / 2 - w / 2, y: f.y + f.h / 2 - h / 2 };
    const mitte = V(.42, -1.05, .6), e = einpassen({ w, h, frei: f, mitte, breite: 10.1, hoehe: 8.9, a: this.dreh.a - 20 * G + .03 * sin(this.zeit * .35), b: this.dreh.b + 17 * G }); return { p: e.ort, z: mitte, x: e.x, y: e.y };
  }
  zu(n, dauer = 1.5) { if (n === this.wo) return; this.von = this.jetzt || this.lage(this.wo); this.wo = n; this.seite = this.winkel < 90 ? -1 : 1; this.f = 0; this.dauer = dauer; const a = this.von.p, b = this.lage(n).p; this.ueber = a.clone().add(b).multiplyScalar(.5).add(n === 'folie' ? V(5 * this.seite, 4, 4) : V(0, 1.2, 0)); }
  sofort(n) { this.wo = n; this.f = 1; this.wach = true; }
  schritt(dt) {
    this.zeit += dt; if (this.freiZiel) for (const n of 'xywh') this.frei[n] += (this.freiZiel[n] - this.frei[n]) * (1 - exp(-dt * 6)); if (this.f < 1) this.f = min(1, this.f + dt / this.dauer); const u = this.hellZiel - this.hell; this.hell += klemm(u, -dt / .9, dt / .9); for (const t of this.strom) { t.s += dt * .62; if (t.s > 1) { t.s -= 1; t.y = random() - .5; t.z = random() - .5; } }
    if (this.wo === 'geraet' || this.f < 1 || u) this.wach = true;
  }
  groesse(w, h, frei, kreis) { const d = min(2, devicePixelRatio || 1); if (w !== this.w || h !== this.h || d !== this.d2) { this.d2 = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.frei = { ...frei }; } this.freiZiel = frei; this.w = w; this.h = h; this.kreis_ = kreis; this.k.aspect = w / h; this.pm.uniforms.h.value = h * d / (2 * tan(15 * G)); this.wach = true; this.setze(); }
  setze() {
    if (!this.w) return; const k = this.k, l = this.lage(this.wo), e = glatt(this.f), v = this.von; if (this.f < 1 && v) { const q = 1 - e; l.p = v.p.clone().multiplyScalar(q * q).add(this.ueber.clone().multiplyScalar(2 * q * e)).add(l.p.multiplyScalar(e * e)); l.z = v.z.clone().lerp(l.z, e); l.x = v.x * q + l.x * e; l.y = v.y * q + l.y * e; } this.jetzt = l;
    k.position.copy(l.p); k.lookAt(l.z); k.setViewOffset(this.w, this.h, -l.x, -l.y, this.w, this.h); k.updateMatrixWorld();
  }
  ort(p) { return aufsBild(p, this.k, this.w, this.h); }
  auge() { const a = this.ort(ort(OKULAR - .1, this.winkel)), b = this.ort(ort(OKULAR - .1, this.winkel, LINSE)); return { x: a.x, y: a.y, d: 2 * hypot(a.x - b.x, a.y - b.y) }; }
  schilder() { return { Strahler: this.ort(V(-RQ - .75, .95, 0)), Goldfolie: this.ort(V(.1, 1.22, 0)), Leuchtschirm: this.ort(ort(RS + .1, this.winkel, -.95).add(V(-.9, 0, 0))), Mikroskop: this.ort(ort(5.4, this.winkel, -1.3)) }; }
  male() {
    this.setze(); const l = this.hell, h = .05 + .95 * l * l, { p, a, d, N } = this; this.r.toneMappingExposure = 1.02 * h; this.wolke.visible = l > .3; let i = 0;
    for (const t of this.strom) { const x = -RQ - .15 + (RQ + .15) * t.s, q = .10 + .16 * t.s; p[3 * i] = x; p[3 * i + 1] = t.y * q * 2; p[3 * i + 2] = t.z * q * 2; a[i] = min(1, t.s * 8) * .95 * l; d[i++] = .21 * t.g; } for (; i < N; i++) a[i] = 0; for (const n of ['position', 'a', 'd']) this.g.attributes[n].needsUpdate = true; this.r.render(this.s, this.k); this.wach = false;
  }
}
