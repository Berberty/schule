// Raum als Rundbild, Gerät als freigestelltes Bild vom selben Standpunkt, alles Bewegte in Echtzeit davor.
import * as T from '../saturn-v/lib/three.module.min.js';
import { ELLE, L, R, TIEF, gewichte } from './physik.js';
const G = Math.PI / 180, { sin, cos, tan, atan, atan2, hypot, min, max, abs, PI, exp } = Math;
export const V = (x, y, z) => new T.Vector3(x, z, -y);            // Werkstattmaße (x rechts, y nach vorn, z hoch) in three.js
const AUGE = V(0, 0, 1.62);
// Maße wie in raum/geraet.py
const RX = .62, RY = 1.52, H0 = .62, BREIT = .058, HOCH = ELLE / 2, WX = -.80, WY = 1.95, WGLAS = .84, ROHR = 1.20 + .028 - .115, TH = .62;
export const LEER = -30;                                          // ohne Messglas zieht das leere Gegenglas die rechte Schale hinunter
const GLAS = { a: .027, i: .024, h: .092, b: .006 };
export const pegel = g => g * 1e-6 / (PI * GLAS.i ** 2);          // Wasserstand im Glas in m
export function rampe(hub) { const si = hub * ELLE / L, co = Math.sqrt(1 - si * si); return (s, q = 0, h = 0) => V(RX + q, RY + s * co - h * si, H0 + s * si + h * co); }
export const mitte = e => .029 + e / 12 * (L - .062);             // Kugelmitte auf der Rinne für einen Weg von e Ellen bis zum Anschlag

const roh = (map, deck = 1, saum = 0) => new T.ShaderMaterial({ uniforms: { map: { value: map }, deck: { value: deck }, saum: { value: saum } }, transparent: true, premultipliedAlpha: true, depthWrite: false,
  vertexShader: 'varying vec2 w;void main(){w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D map;uniform float deck,saum;varying vec2 w;void main(){vec2 r=min(w,1.-w);gl_FragColor=texture2D(map,w)*deck*(saum>0.?smoothstep(0.,saum,min(r.x,r.y)):1.);}' });
function feld([l, r, u, o], rad) {                                // Kugelausschnitt, Winkel in Grad
  const n = max(12, Math.ceil((r - l) / 3)), m = max(10, Math.ceil((o - u) / 3)), p = [], w = [], ix = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = (l + (r - l) * i / n) * G, b = (u + (o - u) * j / m) * G; p.push(rad * sin(a) * cos(b), rad * sin(b), -rad * cos(a) * cos(b)); w.push(i / n, j / m); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(w, 2)); g.setIndex(ix); return g;
}
const lathe = (pts, n = 48) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(max(x, 1e-4), y)), n);

export class Szene {
  constructor(cv, bilder) {
    this.b = bilder; const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
    r.autoClear = false; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.setClearColor(0x120c08, 1);
    this.cam = new T.PerspectiveCamera(50, 1, .05, 60); this.cam.position.copy(AUGE); this.cam.rotation.order = 'YXZ';
    this.lup = new T.PerspectiveCamera(5, 1, .05, 60); this.lup.position.copy(AUGE); this.lup.lookAt(V(WX, WY, .953)); this.lup.fov = 7.7; this.lup.updateProjectionMatrix();
    this.hinten = new T.Scene(); this.hinten.position.copy(AUGE); this.vorn = new T.Scene(); this.maske = new T.Scene(); this.mcam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mk = new T.Mesh(new T.CircleGeometry(1, 64), new T.MeshBasicMaterial({ colorWrite: false })); this.mk.position.z = -.0005; this.maske.add(this.mk);
    this.sicht = { a: -2, b: -12, f: 24 }; this.ziel = { a: -2, b: -12, f: 24 }; this.frei = { x: 0, y: 0, w: 1, h: 1 }; this.dreh = { a: 0, b: 0, z: 1 }; this.lupe = null;
    this.geraete = {}; this.raum(); this.modelle();
  }
  textur(img, srgb) { const t = new T.Texture(img); t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.premultiplyAlpha = !srgb; t.anisotropy = min(8, this.r.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; }
  raum() {
    const { rund, nah } = this.b; const kugel = new T.Mesh(feld([-180, 180, -90, 90], 40), roh(this.textur(rund.img))); kugel.renderOrder = 0; this.hinten.add(kugel); this.rundM = kugel;
    if (nah) { const m = new T.Mesh(feld(nah.feld, 38), roh(this.textur(nah.img), 1, .06)); m.renderOrder = 1; this.hinten.add(m); }
    this.spiegel();
    const s = this.licht = new T.DirectionalLight(0xfff1dd, 2.1); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.radius = 5; s.shadow.bias = -.0004; const c = s.shadow.camera; c.left = c.bottom = -.55; c.right = c.top = .55; c.near = .2; c.far = 5; this.vorn.add(s, s.target);
  }
  spiegel() {                                                       // Spiegelbild des Raums für Kugel, Messing und Glas: dasselbe Rundbild, dazu die hellen Fenster; auch nach verlorener Grafik neu
    const env = new T.Scene(), tx = this.textur(this.b.rund.img, true); env.add(new T.Mesh(feld([-180, 180, -90, 90], 20), new T.MeshBasicMaterial({ map: tx, toneMapped: false, color: new T.Color(1.5, 1.45, 1.4) })));
    for (const [x, y, z, b, h, k] of [[-2.5, 3.05, 1.85, .9, 1.4, 16], [-2.5, 6.15, 1.85, .9, 1.4, 14], [-1.3, 9, 1.3, 1, 2, 9]]) { const p = new T.Mesh(new T.PlaneGeometry(b, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k * 1.06), side: T.DoubleSide, toneMapped: false })); p.position.copy(V(x, y, z)).sub(AUGE); p.lookAt(0, 0, 0); env.add(p); }
    const pm = new T.PMREMGenerator(this.r); this.vorn.environment = pm.fromScene(env, 0, .1, 60).texture; pm.dispose(); tx.dispose();
  }
  neigung(hub, img, sofort) {                                     // Gerätebild wechseln, das alte blendet aus
    for (const g of this.hinten.children) if (g.userData.geraet) g.userData.soll = 0;
    const m = new T.Mesh(feld(img.feld, 36), roh(this.textur(img.img), sofort ? 1 : 0)); m.renderOrder = 2; m.userData = { geraet: 1, soll: 1 }; this.hinten.add(m); this.hub = hub; this.P = rampe(hub);
    const w = Math.asin(hub * ELLE / L); this.leiste.rotation.x = w; this.leiste.position.copy(this.P(0)); this.setzeRiegel(this.start || 12);
  }
  modelle() {
    const v = this.vorn, kasten = (b, h, t, m) => new T.Mesh(new T.BoxGeometry(b, h, t), m);
    const bronze = this.bronze(), messing = new T.MeshStandardMaterial({ color: 0xd9a545, metalness: 1, roughness: .24, envMapIntensity: 1.25 }), dunkel = new T.MeshStandardMaterial({ color: 0x8a5f28, metalness: 1, roughness: .35 });
    const holz = new T.MeshStandardMaterial({ color: 0x5b3115, roughness: .6 }), leder = new T.MeshStandardMaterial({ color: 0x7a2a1c, roughness: .7 });
    const zu = new T.MeshBasicMaterial({ colorWrite: false }), schat = new T.ShadowMaterial({ opacity: .42, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    const verdeckt = (g, o) => { const a = new T.Mesh(g, zu); a.renderOrder = -1; const s = new T.Mesh(g, schat); s.receiveShadow = true; s.renderOrder = 1; o.add(a, s); };
    // Leiste, Tisch und Gestell stehen schon im Bild: hier nur, was sie verdecken und welchen Schatten sie auffangen
    this.leiste = new T.Group(); v.add(this.leiste); { const g = new T.BoxGeometry(BREIT, HOCH, L); g.translate(0, -HOCH / 2 - .0015, -L / 2); verdeckt(g, this.leiste); const k = new T.BoxGeometry(.12, .16, .045); k.translate(0, -.03, .0245); verdeckt(k, this.leiste); }
    const tisch = new T.Group(); tisch.position.copy(V(-.11, 1.94, TH)); v.add(tisch); { const g = new T.BoxGeometry(.82, .04, .44); g.translate(0, -.02, 0); verdeckt(g, tisch); }
    const gst = new T.Group(); gst.position.copy(V(WX, WY, 0)); v.add(gst); { const g = new T.BoxGeometry(.36, .024, .36); g.translate(0, WGLAS - .012, 0); verdeckt(g, gst); for (const x of [-.17, .17]) for (const z of [-.17, .17]) { const b = new T.BoxGeometry(.042, 1.2, .042); b.translate(x, .6, z); const m = new T.Mesh(b, zu); m.renderOrder = -1; gst.add(m); } }
    // Kugel
    this.kugel = new T.Mesh(new T.SphereGeometry(R, 64, 40), bronze); this.kugel.castShadow = true; v.add(this.kugel);
    // Riegel: zwei Backen und eine Klappe, die zur Seite aufgeht
    const rg = this.riegel = new T.Group(); for (const s of [-1, 1]) { const b = kasten(.013, .052, .034, holz); b.position.set(s * (BREIT / 2 + .0066), -.012, 0); b.castShadow = true; rg.add(b); }
    this.klappe = new T.Group(); this.klappe.position.set(-BREIT / 2, .006, 0); { const k = kasten(BREIT, .017, .007, leder); k.position.set(BREIT / 2, .0095, 0); k.castShadow = true; this.klappe.add(k); const s = new T.Mesh(new T.CylinderGeometry(.003, .003, .04, 12), messing); s.rotation.x = PI / 2; this.klappe.add(s); } rg.add(this.klappe); this.leiste.add(rg);
    // Hähnchen am Röhrchen, Wasserstrahl
    this.hahn = new T.Group(); this.hahn.position.copy(V(WX, WY, ROHR + .035)); { const q = new T.Mesh(new T.CylinderGeometry(.007, .007, .026, 20), messing); q.rotation.x = PI / 2; const h = kasten(.006, .006, .05, messing); h.position.set(0, 0, .034); const k = new T.Mesh(new T.SphereGeometry(.0062, 16, 12), messing); k.position.set(0, 0, .06); this.hebel = new T.Group(); this.hebel.add(h, k); this.hahn.add(q, this.hebel); this.hahn.rotation.y = -.4; } v.add(this.hahn);
    const nass = this.nass = new T.MeshStandardMaterial({ color: 0x5fb0d8, metalness: .05, roughness: .05, transparent: true, opacity: .62, envMapIntensity: 1.6, depthWrite: false }), strahl = new T.MeshStandardMaterial({ color: 0xeaf8ff, metalness: .1, roughness: .08, transparent: true, opacity: .92, envMapIntensity: 1.6, emissive: 0x4d7f96, emissiveIntensity: .5 });
    this.strahl = new T.Mesh(new T.CylinderGeometry(.0034, .0026, 1, 12, 24, true), strahl); this.strahl.geometry.translate(0, -.5, 0); this.strahl.position.copy(V(WX, WY, ROHR)); this.strahl.visible = false; v.add(this.strahl);
    this.ringe = [0, 1].map(() => { const m = new T.Mesh(new T.RingGeometry(.8, 1, 40), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5, depthWrite: false })); m.rotation.x = -PI / 2; m.visible = false; v.add(m); return m; });
    // Waage: Säule, Balken, zwei Schalen, Gegenglas
    const w = this.waage = new T.Group(); w.position.copy(V(-.11, 2.04, TH)); v.add(w); const fest = new T.Mesh(lathe([[0, 0], [.055, 0], [.055, .006], [.046, .012], [.02, .018], [.009, .03], [.007, .05], [.0095, .06], [.006, .075], [.0052, .21], [.009, .225], [.0052, .24], [.0052, .285], [.0085, .292], [.0085, .3], [0, .306]], 48), messing); fest.castShadow = true; w.add(fest);
    this.balken = new T.Group(); this.balken.position.y = .285; { const f = new T.Shape(); f.moveTo(-.152, .001); f.quadraticCurveTo(-.06, .008, 0, .011); f.quadraticCurveTo(.06, .008, .152, .001); f.lineTo(.152, -.002); f.quadraticCurveTo(.06, -.004, 0, -.008); f.quadraticCurveTo(-.06, -.004, -.152, -.002); const g = new T.ExtrudeGeometry(f, { depth: .005, bevelEnabled: true, bevelSize: .0008, bevelThickness: .0008, bevelSegments: 2, curveSegments: 20 }); g.translate(0, 0, -.0025); const b = new T.Mesh(g, messing); b.castShadow = true; this.balken.add(b); const z = new T.Mesh(new T.ConeGeometry(.0028, .07, 10), dunkel); z.rotation.x = PI; z.position.set(0, -.04, .008); this.balken.add(z); for (const s of [-1, 1]) { const o = new T.Mesh(new T.TorusGeometry(.005, .0012, 8, 24), messing); o.position.set(s * .15, -.004, 0); this.balken.add(o); } } w.add(this.balken);
    const faden = new T.MeshStandardMaterial({ color: 0xb98f5a, roughness: .8 }); this.schalen = [-1, 1].map(s => { const g = new T.Group(), sch = new T.Mesh(lathe([[0, 0], [.03, .0008], [.05, .005], [.058, .0125], [.0592, .0125], [.0512, .004], [.03, -.0008], [0, -.0016]], 56), messing); sch.castShadow = true; g.add(sch); for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + PI / 6, p = new T.Vector3(.058 * cos(a), .0125, .058 * sin(a)), o = new T.Vector3(0, .185, 0), d = o.clone().sub(p), c = new T.Mesh(new T.CylinderGeometry(.0008, .0008, d.length(), 6), faden); c.position.copy(p).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.add(c); } g.userData.s = s; w.add(g); return g; });
    this.gegen = this.glas(0); this.gegen.position.y = .0012; this.schalen[1].add(this.gegen);
    this.klotz = new T.Group(); this.schalen[1].add(this.klotz); this.messing = messing; this.kipp = 0; this.kippV = 0; this.last = LEER; this.gl = null; this.reihe = [];
  }
  bronze() {                                                      // leichte Flecken und Schleifspuren, damit man das Rollen sieht
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); let z = 7; const zf = () => (z = z * 16807 % 2147483647) / 2147483647;
    x.fillStyle = '#c98a45'; x.fillRect(0, 0, 512, 256); for (let i = 0; i < 70; i++) { const r = 10 + zf() * 46, a = zf() * 512, b = zf() * 256; for (const d of [-512, 0, 512]) { const g = x.createRadialGradient(a + d, b, 0, a + d, b, r); const h = zf() < .55; g.addColorStop(0, h ? 'rgba(88,48,16,.30)' : 'rgba(255,205,130,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(a + d - r, b - r, 2 * r, 2 * r); } }
    x.lineWidth = 1; for (let i = 0; i < 60; i++) { x.strokeStyle = zf() < .5 ? 'rgba(70,38,12,.35)' : 'rgba(255,225,170,.35)'; const a = zf() * 512, b = 20 + zf() * 216, l = 14 + zf() * 60; x.beginPath(); x.moveTo(a, b); x.lineTo(a + l, b + (zf() - .5) * 26); x.stroke(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return new T.MeshStandardMaterial({ map: t, metalness: 1, roughness: .2, envMapIntensity: 1.35 });
  }
  glas(g) {
    const o = new T.Group(), { a, i, h, b } = GLAS, wand = this.wand ||= new T.MeshPhysicalMaterial({ color: 0xe9f2ee, metalness: 0, roughness: .04, transparent: true, opacity: .17, envMapIntensity: 2.2, side: T.DoubleSide, depthWrite: false, specularIntensity: 1 }), rand = this.rand ||= new T.MeshStandardMaterial({ color: 0xf4fbf8, metalness: .3, roughness: .06, transparent: true, opacity: .62, envMapIntensity: 1.6 });
    const w = new T.Mesh(lathe([[0, 0], [a * .93, 0], [a * .96, .002], [a, h], [i, h], [i * .97, b], [0, b]], 48), wand); w.renderOrder = 5; const r1 = new T.Mesh(new T.TorusGeometry((a + i) / 2, .0014, 10, 56), rand); r1.rotation.x = PI / 2; r1.position.y = h; r1.renderOrder = 6; const r2 = new T.Mesh(new T.CylinderGeometry(a * .92, a * .92, .005, 48), rand); r2.position.y = .0026; r2.renderOrder = 3; r2.castShadow = true; o.add(w, r1, r2);
    const n = new T.Mesh(new T.CylinderGeometry(i * .985, i * .955, 1, 48), this.nass); n.geometry.translate(0, .5, 0); n.position.y = b; n.renderOrder = 4; const sp = new T.Mesh(new T.CircleGeometry(i * .985, 48), this.spiegel ||= new T.MeshStandardMaterial({ color: 0xcfe9f2, metalness: .35, roughness: .04, transparent: true, opacity: .55, envMapIntensity: 1.7, depthWrite: false })); sp.rotation.x = -PI / 2; sp.renderOrder = 4.5; o.add(n, sp); o.userData = { n, sp }; this.fuelle(o, g); return o;
  }
  fuelle(o, g) { const { n, sp } = o.userData, h = pegel(g); n.visible = sp.visible = g > .4; n.scale.y = max(1e-4, h); sp.position.y = GLAS.b + h + .0002; o.userData.g = g; }
  setzeRiegel(e) { this.start = e; this.riegel.position.set(0, 0, -(mitte(e) - R - .0055)); }
  setzeKugel(e) { const s = mitte(e); if (this.ks !== undefined) this.kugel.rotateOnWorldAxis(new T.Vector3(1, 0, 0), (this.ks - s) / TIEF); this.ks = s; this.kugel.position.copy(this.P(s, 0, TIEF)); }   // rollt zum Betrachter
  neuesGlas() { const g = this.gl = this.glas(0); g.position.copy(V(WX, WY, WGLAS)); this.vorn.add(g); return g; }
  gewicht(i, w) { const m = new T.Mesh(this.gk?.[w] || ((this.gk ||= {})[w] = lathe((r => [[0, 0], [r, 0], [r, r * 1.7], [r * .9, r * 1.85], [r * .3, r * 1.95], [r * .28, r * 2.2], [r * .45, r * 2.45], [0, r * 2.7]])(Math.cbrt(w * 1e-6 / 8.4 / 6.2) * 1), 28)), this.messing), a = -2.5 + i * .74; m.position.set(.043 * cos(a), .003, .043 * sin(a)); m.castShadow = true; m.userData.w = w; this.klotz.add(m); return m; }
  // ---------- Blick ----------
  auf3(p) { const d = p.clone().sub(AUGE); return { a: atan2(d.x, -d.z) / G, b: atan2(d.y, hypot(d.x, d.z)) / G, d: d.length() }; }
  blick(p, halb, sofort, weit) { const o = this.auf3(p); this.richte(o.a, o.b, atan(halb / o.d) / G, sofort, weit); }   // p in die Mitte der freien Fläche, halb = halbe Breite in m
  richte(a, b, f, sofort, weit = 1.9) { const { w, h } = this.frei; if (w > h * .92) { f = atan(tan(f * G) * min(weit, w / (h * .92))) / G; } this.ziel = { a, b, f }; if (sofort) this.sicht = { ...this.ziel }; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; this.r.setPixelRatio(min(2, devicePixelRatio || 1)); this.r.setSize(w, h, false); this.cam.aspect = w / h; }
  bild(p) { const q = p.clone().project(this.cam); return { x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h, da: q.z < 1 }; }
  schritt(dt, folge) {
    const k = 1 - exp(-dt * (folge || 3.6)), s = this.sicht, z = this.ziel; s.a += (z.a - s.a) * k; s.b += (z.b - s.b) * k; s.f += (z.f - s.f) * k;
    for (const m of [...this.hinten.children]) if (m.userData.geraet) { const u = m.material.uniforms.deck, d = m.userData.soll - u.value; u.value += Math.sign(d) * min(abs(d), dt * 2.6); if (!m.userData.soll && u.value <= 0) { this.hinten.remove(m); m.material.uniforms.map.value.dispose(); m.geometry.dispose(); m.material.dispose(); } }
    // Balkenwaage: gedämpfte Schwingung um die Gleichgewichtslage
    const soll = max(-.115, min(.115, this.last * .0052)); this.kippV += ((soll - this.kipp) * 46 - this.kippV * 5.2) * dt; this.kipp += this.kippV * dt; this.balken.rotation.z = this.kipp;
    for (const g of this.schalen) { const e = g.userData.s, c = cos(this.kipp), n = sin(this.kipp); g.position.set(e * .15 * c, .285 + e * .15 * n - .004 - .19, 0); }
    // Riegel, Hähnchen
    this.klappe.rotation.z += ((this.offen ? 1.95 : 0) - this.klappe.rotation.z) * (1 - exp(-dt * 16)); this.hebel.rotation.z += 0; this.hebel.rotation.x += ((this.laeuft ? 1.25 : 0) - this.hebel.rotation.x) * (1 - exp(-dt * 18));
    this.uhr = (this.uhr || 0) + dt; const f = this.laeuft && this.gl; this.strahl.visible = !!f;
    if (f) { const y = WGLAS + GLAS.b + pegel(this.gl.userData.g); this.strahl.scale.set(1 + .12 * sin(this.uhr * 41), ROHR - y, 1 + .12 * cos(this.uhr * 37)); }
    this.ringe.forEach((m, i) => { m.visible = !!f && this.gl.userData.g > 2; if (!m.visible) return; const t = (this.uhr * 2.6 + i / 2) % 1; m.position.copy(V(WX, WY, WGLAS + GLAS.b + .0008 + pegel(this.gl.userData.g))); m.scale.setScalar(.003 + t * .019); m.material.opacity = .55 * (1 - t); });
  }
  male() {
    const r = this.r, { w, h, frei, cam } = this, s = this.sicht, d = this.dreh, L_ = this.lupe;
    const halb = min(max(60, s.f), max(1.2, s.f / d.z)), hoch = f => 2 * atan(h * tan(f * G) / frei.w) / G, px = frei.w / 2 / tan(halb * G); cam.fov = min(max(110, hoch(s.f)), hoch(halb)); cam.setViewOffset(w, h, w / 2 - (frei.x + frei.w / 2), h / 2 - (frei.y + frei.h / 2), w, h);      // Grenzen gelten nur fürs Herauszoomen: Der Blick aus dem Museumsraum kommt unverändert an
    cam.rotation.set(max(-88, min(88, s.b + d.b)) * G, -(s.a + d.a) * G, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const p = this.fokus || this.kugel.position; this.licht.target.position.copy(p); this.licht.position.copy(p).add(new T.Vector3(-1.25, 1.75, -.55)); 
    r.setScissorTest(false); r.setViewport(0, 0, w, h); r.clear();
    if (L_) {
      r.setViewport(L_.x, h - L_.y - L_.d, L_.d, L_.d); r.setScissor(L_.x, h - L_.y - L_.d, L_.d, L_.d); r.setScissorTest(true); r.render(this.hinten, this.lup); r.render(this.vorn, this.lup); r.clearDepth(); r.setScissorTest(false); r.setViewport(0, 0, w, h);
      this.mk.scale.set(L_.d / w, L_.d / h, 1); this.mk.position.set((L_.x + L_.d / 2) / w * 2 - 1, 1 - (L_.y + L_.d / 2) / h * 2, -.0005); r.render(this.maske, this.mcam);
    }
    r.render(this.hinten, cam); r.render(this.vorn, cam);
  }
}
export const ORT = { waage: V(-.11, 1.90, .745), waageHoch: V(-.11, 1.90, .90), schale: V(-.26, 2.04, .72), platz: (i, n) => V(-.11 + (i - (n - 1) / 2) * min(.118, .70 / n), 1.795, TH), schild: (i, n) => V(-.11 + (i - (n - 1) / 2) * min(.118, .70 / n), 1.745, TH), zahl: V(-.11, 2.04, .965), hahn: V(WX, WY, .98) };
