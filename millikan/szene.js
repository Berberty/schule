// Das Gerät in Echtzeit (three.js), Maße in cm: zwei Messingplatten im Abstand von 1,6 cm, darüber die Kammer mit Zerstäuber, von links Licht, vorn das Fernrohr.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, stoffe, bauer, dreher, leitung, sockel, punkt, einpassen, aufsBild } from './buehne.js';
const { sin, cos, min, max, abs, PI, exp, random, sqrt, hypot, tan, atan } = Math, G = PI / 180, GAP = .8, R = 5, DICK = .62, KR = 2.35, KH = 4.1;
const V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a, b) => max(a, min(b, x));
const AZ = 21 * G, ROHR = V(sin(AZ), 0, cos(AZ)), OKULAR = 10.3;                // Richtung des Fernrohrs vom Spalt zum Auge, Ort des Okulars

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv);
    this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 200); this.dreh = { a: 0, b: 0 }; this.fahrt = 0; this.ziel = 0; this.zeit = 0; this.druck = 0; this.naeher = 0; this.nahziel = 0; this.nebel = []; this.tropfen = []; this.rest = 0; this.wach = true;
    licht(r, this.s); this.geraet(); this.staub(); this.setze();
  }
  geraet() {
    const S = this.s, st = stoffe(), { messing, gedreht, dunkel, stahl, glas } = st, m = bauer(S);
    const platte = (u, o) => dreher([[0, u], [R - .12, u], [R, u + .12], [R, o - .12], [R - .12, o], [0, o]], 96);
    m(platte(GAP, GAP + DICK), gedreht); m(platte(-GAP - DICK, -GAP), gedreht);                                                             // obere und untere Platte
    for (const a of [90, 205, 335]) { const x = (R - .42) * cos(a * G), z = -(R - .42) * sin(a * G); m(new T.CylinderGeometry(.2, .2, 2 * GAP, 20), dunkel, x, 0, z); m(new T.CylinderGeometry(.27, .27, .16, 20), dunkel, x, GAP + DICK + .08, z); m(new T.CylinderGeometry(.24, .34, 2.1, 20), messing, x, -GAP - DICK - 1.05, z); }
    sockel(m, st, -GAP - DICK - 2.1, R + 1.1);
    // Kammer über der Platte: hier aus Glas, damit der Ölnebel zu sehen ist
    const y0 = GAP + DICK;
    const gl = m(new T.CylinderGeometry(KR, KR, KH, 72, 1, true), glas, 0, y0 + KH / 2, 0); gl.castShadow = gl.receiveShadow = false; gl.renderOrder = 6; m(new T.TorusGeometry(KR, .11, 14, 72), messing, 0, y0 + .08, 0).rotation.x = PI / 2; m(dreher([[0, 0], [KR + .1, 0], [KR + .16, .08], [KR + .16, .26], [KR + .05, .36], [.5, .42], [.42, .8], [0, .8]]), messing, 0, y0 + KH, 0);
    m(new T.CylinderGeometry(.13, .13, .03, 24), new T.MeshBasicMaterial({ color: '#000' }), 0, y0 + .012, 0).castShadow = false; m(new T.TorusGeometry(.16, .035, 10, 32), stahl, 0, y0 + .02, 0).rotation.x = PI / 2;                // das Loch
    // Zerstäuber: Düse durch den Deckel, Schlauch, Gummiball
    const o = y0 + KH + .8; m(new T.CylinderGeometry(.13, .2, .9, 20), stahl, 0, o + .4, 0); m(new T.SphereGeometry(.3, 24, 16), stahl, 0, o + .95, 0); m(new T.CylinderGeometry(.06, .10, .7, 16), stahl, 0, y0 + KH - .3, 0); const q = V(3.05, o - 1.35, 2.5);
    m(leitung([[.2, o + .95, 0], [1.3, o + 1.35, .5], [2.6, o + .9, 1.5], [3.1, o - .1, 2.3], [3.05, o - .75, 2.5]], .13), st.schlauch); this.ball = m(new T.SphereGeometry(.82, 40, 28), st.gummi, q.x, q.y, q.z); this.ball.scale.y = 1.16; m(new T.CylinderGeometry(.19, .19, .3, 18), stahl, q.x, q.y + .92, q.z);
    // Kabel zur Batterie, oben plus, unten minus
    const kabel = (y, f, z) => { m(new T.CylinderGeometry(.13, .13, .5, 16), stahl, -R - .02, y, z).rotation.z = PI / 2; m(new T.SphereGeometry(.2, 20, 14), stahl, -R - .32, y, z); m(leitung([[-R - .35, y, z], [-R - 1.3, y - .5, z - .4], [-R - 1.9, -3.2, z - 1.6], [-R - 4.5, -3.8, z - 5], [-16, -3.8, -13]], .1, 70), f); }; kabel(GAP + DICK / 2, st.rot, 1.6); kabel(-GAP - DICK / 2, st.blau, .9);
    // Fernrohr, waagrecht auf den Spalt gerichtet
    const f = this.fern = new T.Group(); f.position.copy(ROHR).multiplyScalar(OKULAR); f.lookAt(0, 0, 0); S.add(f); const achse = (p, mat, n = 48) => { const e = m(dreher(p, n), mat, 0, 0, 0, f); e.rotation.x = PI / 2; return e; };        // Drehachse nach vorn (+z zeigt zum Spalt)
    achse([[.62, 4.7], [.70, 4.7], [.70, 4.2], [.6, 4.1], [.6, 1.9], [.5, 1.8], [.5, .55], [.62, .45], [.62, 0], [.46, 0], [.46, .3]], messing); achse([[.6, 3.5], [.66, 3.5], [.66, 2.2], [.6, 2.2]], dunkel);
    const linse = new T.Mesh(new T.CircleGeometry(.47, 40), this.lins = new T.MeshBasicMaterial({ color: '#0b0e14' })); linse.rotation.y = PI; linse.position.z = .12; f.add(linse); const hof = new T.Mesh(new T.CircleGeometry(.40, 32), new T.MeshBasicMaterial({ map: punkt(), transparent: true, opacity: .35, color: '#bcd4ff', depthWrite: false })); hof.rotation.y = PI; hof.position.z = .1; f.add(hof);
    const u = V(0, 0, 3.85).applyQuaternion(f.quaternion).add(f.position); m(new T.CylinderGeometry(.17, .17, 3.1, 18), messing, u.x, -2.2, u.z); m(new T.TorusGeometry(.66, .09, 10, 40), messing, 0, 0, 3.85, f); m(new T.CylinderGeometry(.75, .95, .3, 36), dunkel, u.x, -3.85, u.z);
    // Lichtbündel von links durch den Spalt
    const b = this.strahl = new T.Mesh(new T.CylinderGeometry(.5, .5, 70, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec3 n,w;varying float l;void main(){vec4 q=modelMatrix*vec4(position,1.);l=q.x;w=normalize(cameraPosition-q.xyz);n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: 'varying vec3 n,w;varying float l;void main(){float d=abs(dot(n,w));float a=pow(d,1.5)*(1.-smoothstep(-2.,11.,l));gl_FragColor=vec4(vec3(1.,.86,.58)*.34*a,1.);}' })); b.rotation.z = PI / 2; b.renderOrder = 4; S.add(b);
  }
  staub() {                                                                     // Ölnebel in der Kammer und leuchtende Tröpfchen im Spalt
    const N = this.N = 420, g = this.g = new T.BufferGeometry(), p = this.p = new Float32Array(N * 3).fill(-99), a = this.a = new Float32Array(N), d = this.d = new Float32Array(N); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('a', new T.BufferAttribute(a, 1)); g.setAttribute('d', new T.BufferAttribute(d, 1));
    const m = new T.Points(g, this.pm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { m: { value: punkt() }, h: { value: 700 } }, vertexShader: 'attribute float a,d;uniform float h;varying float v;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=d*h/-q.z;}', fragmentShader: 'uniform sampler2D m;varying float v;void main(){gl_FragColor=vec4(vec3(1.,.93,.76)*texture2D(m,gl_PointCoord).a*v,1.);}' })); m.frustumCulled = false; m.renderOrder = 5; this.s.add(m); this.i = 0;
    for (let i = 0; i < 26; i++) this.tropf(true);
  }
  tropf(sofort) { const w = random() * 2 * PI, r = 1.9 * sqrt(random()); this.tropfen.push({ x: r * cos(w) * .5, y: sofort ? (random() * 2 - 1) * GAP * .9 : GAP, z: r * sin(w) * .25, vx: (random() - .5) * .10, vz: (random() - .5) * .05, v: .10 + .16 * random(), h: 0, g: .6 + .8 * random(), ph: random() * 9 }); }
  leer() { this.tropfen = []; this.nebel = []; }
  spruehe() { this.druck = 1; this.nahziel = 1; this.rest = 90; this.warte = .45; }
  schritt(dt) {
    this.zeit += dt; if (this.freiZiel) for (const n of 'xywh') this.frei[n] += (this.freiZiel[n] - this.frei[n]) * (1 - exp(-dt * 5)); this.druck = max(0, this.druck - dt * 1.5); const q = sin(PI * min(1, (1 - this.druck) * 1.6)) * (this.druck > 0 ? 1 : 0); this.ball.scale.set(1 + .10 * q, 1.16 - .1 * q, 1 - .38 * q);
    if (this.druck > .35) for (let i = 0; i < dt * 420; i++) { const w = random() * 2 * PI, s = random(); this.nebel.push({ x: 0, y: GAP + DICK + KH - .65, z: 0, vx: 4.6 * s * cos(w), vz: 4.6 * s * sin(w), vy: -2 - 5.5 * random(), t: 0, l: 3.5 + 3 * random(), g: .5 + random() }); }
    for (const n of this.nebel) { n.t += dt; const b = exp(-dt * 2.4); n.vx *= b; n.vz *= b; n.vy = n.vy * b - .16 * (1 - b); n.x += n.vx * dt; n.y += n.vy * dt; n.z += n.vz * dt; const r = hypot(n.x, n.z); if (r > KR - .1) { n.x *= (KR - .1) / r; n.z *= (KR - .1) / r; } if (n.y < GAP + DICK + .04) n.t += dt * 6; } this.nebel = this.nebel.filter(n => n.t < n.l);
    if (this.rest) { this.warte -= dt; if (this.warte < 0) { this.warte = .05; this.rest--; if (this.tropfen.length < 80) this.tropf(); } }
    for (const t of this.tropfen) { t.h = min(1, t.h + dt * 2); t.y -= t.v * dt; t.x += t.vx * dt; t.z += t.vz * dt; } this.tropfen = this.tropfen.filter(t => t.y > -GAP);
    if (this.nahziel > this.naeher && this.druck < .25) this.naeher = min(1, this.naeher + dt / 2.2); if (abs(this.ziel - this.fahrt) > .0005) this.fahrt = klemm(this.fahrt + Math.sign(this.ziel - this.fahrt) * dt / 1.25, 0, 1); this.setze();
  }
  zumRohr() { this.ziel = 1; } zumGeraet() { this.ziel = this.fahrt = this.nahziel = this.naeher = 0; this.dreh.a = this.dreh.b = 0; }
  groesse(w, h, frei, kreis) {                                                  // frei: Rechteck, das von Text und Bedienfeld nicht verdeckt ist; kreis: dort liegt am Ende das Okular
    const d = min(2, devicePixelRatio || 1); if (w !== this.w || h !== this.h || d !== this.d2) { this.d2 = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); } if (w !== this.w || h !== this.h || !this.frei) this.frei = { ...frei }; this.freiZiel = frei; this.w = w; this.h = h; this.kreis = kreis; this.k.aspect = w / h; this.pm.uniforms.h.value = h * d / (2 * tan(15 * G)); this.wach = true; this.setze();
  }
  setze() {
    if (!this.w) return; const f = this.frei, c = this.kreis, k = this.k, e = glatt(this.fahrt), v = glatt(this.naeher), mitte = V(.1 + .2 * v, 1.9 - 1.1 * v, .6), aussen = einpassen({ w: this.w, h: this.h, frei: f, mitte, hoehe: 12.8 - 5 * v, breite: 11.6 - 3.6 * v, a: this.dreh.a + .035 * sin(this.zeit * .35) - 3 * G, b: this.dreh.b + (9.5 - 3.5 * v) * G }), am = ROHR.clone().multiplyScalar(OKULAR + .94 * this.h / (2 * tan(15 * G) * c.d)); k.position.lerpVectors(aussen.ort, am, e); const schau = mitte.clone().lerp(V(0, 0, 0), min(1, e * 1.3)); k.lookAt(schau);
    const x = aussen.x * (1 - e) + (c.x + c.d / 2 - this.w / 2) * e, y = aussen.y * (1 - e) + (c.y + c.d / 2 - this.h / 2) * e; k.setViewOffset(this.w, this.h, -x, -y, this.w, this.h);
  }
  ort(p) { return aufsBild(p, this.k, this.w, this.h); }
  auge() { this.k.updateMatrixWorld(); const m = this.fern.position, a = this.ort(m), b = this.ort(m.clone().add(V(0, .47, 0))); return { x: a.x, y: a.y, d: 2 * hypot(a.x - b.x, a.y - b.y) }; }
  schilder() { const y0 = GAP + DICK; return { Zerstäuber: this.ort(V(3.05, y0 + KH - 1.9, 2.5)), 'zwei Messingplatten': this.ort(V(-1.9, -GAP - DICK - .55, 4.6)), Licht: this.ort(V(-4.3, 0, 3)), Fernrohr: this.ort(ROHR.clone().multiplyScalar(8.2).add(V(0, -1.05, 0))) }; }
  male() {
    let i = 0; const { p, a, d, N } = this, setz = (x, y, z, h, g) => { if (i >= N) return; p[3 * i] = x; p[3 * i + 1] = y; p[3 * i + 2] = z; a[i] = h; d[i++] = g; };
    for (const t of this.tropfen) { const im = exp(-((t.y * t.y + t.z * t.z) / .30)); setz(t.x, t.y, t.z, t.h * (.3 + 1.6 * im) * (.8 + .2 * sin(this.zeit * 6 + t.ph)), .42 * t.g); } for (const n of this.nebel) setz(n.x, n.y, n.z, .20 * min(1, n.t * 6) * min(1, (n.l - n.t) * .8), .5 * n.g); for (let j = i; j < N; j++) a[j] = 0;
    for (const n of ['position', 'a', 'd']) this.g.attributes[n].needsUpdate = true; this.r.render(this.s, this.k);
  }
}
