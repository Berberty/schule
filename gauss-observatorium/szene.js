// Raum als Rundbild, festes Gerät als freigestelltes Bild vom selben Standpunkt, alles Bewegte in Echtzeit davor: Schlitten mit Magnet, hängender Stab, Gewichte, Lichtweg.
import * as T from '../saturn-v/lib/three.module.min.js';
import { MASS } from './mass.js';
import { D } from './physik.js';
const G = Math.PI / 180, { sin, cos, tan, atan, atan2, hypot, min, max, abs, PI, exp, round } = Math;
export const V = (x, y, z) => new T.Vector3(x, z, -y);            // Raummaße (x rechts, y nach vorn, z hoch) in three.js; im Rahmen des Geräts: x magnetisch West, y magnetisch Süd
const AUGE = V(0, 0, MASS.auge), [MX, MY, MZ] = MASS.M, S_ = MASS.schiene, KA = MASS.kasten, STAB = MASS.stab, YF = MASS.D + MASS.spiegel;
const roh = (map, deck = 1, saum = 0) => new T.ShaderMaterial({ uniforms: { map: { value: map }, deck: { value: deck }, saum: { value: saum } }, transparent: true, premultipliedAlpha: true, depthWrite: false,
  vertexShader: 'varying vec2 w;void main(){w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D map;uniform float deck,saum;varying vec2 w;void main(){vec2 r=min(w,1.-w);gl_FragColor=texture2D(map,w)*deck*(saum>0.?smoothstep(0.,saum,min(r.x,r.y)):1.);}' });
function feld([l, r, u, o], rad) {                                // Kugelausschnitt, Winkel in Grad
  const n = max(12, Math.ceil((r - l) / 3)), m = max(10, Math.ceil((o - u) / 3)), p = [], w = [], ix = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = (l + (r - l) * i / n) * G, b = (u + (o - u) * j / m) * G; p.push(rad * sin(a) * cos(b), rad * sin(b), -rad * cos(a) * cos(b)); w.push(i / n, j / m); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(w, 2)); g.setIndex(ix); return g;
}
const lathe = (pts, n = 48) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(max(x, 1e-4), y)), n);
const BLICK = { raum: { a: -4, b: -9, f: 24 }, ab: { a: -4.5, b: -15, f: 18.5 }, sch: { a: -11, b: -10, f: 11.5 } };

export class Szene {
  constructor(cv, bilder) {
    this.b = bilder; const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
    r.autoClear = false; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.setClearColor(0x1a1610, 1);
    this.cam = new T.PerspectiveCamera(50, 1, .05, 60); this.cam.position.copy(AUGE); this.cam.rotation.order = 'YXZ';
    this.hinten = new T.Scene(); this.hinten.position.copy(AUGE); this.vorn = new T.Scene(); this.maske = new T.Scene(); this.mcam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mk = new T.Mesh(new T.CircleGeometry(1, 64), new T.MeshBasicMaterial({ colorWrite: false })); this.mk.position.z = -.0005; this.maske.add(this.mk);
    this.sicht = { ...BLICK.raum }; this.ziel = { ...this.sicht }; this.frei = { x: 0, y: 0, w: 1, h: 1 }; this.dreh = { a: 0, b: 0, z: 1 }; this.lupe = null; this.phi = 0; this.R = 2.6; this.g = 0;
    this.raum(); this.modelle(); this.aussen = {}; const o = this.ort_ = p => this.rahmen.localToWorld(V(...p));
    this.ort = { magnet: () => o([0, -this.R, MZ + .07]), gewicht: () => o([this.g + .02, -.02, MZ - .06]), nadel: () => o([0, -KA.r, KA.unten + .10]), stab: q => o([q * .18, -this.R, MZ]), unterm: () => o([0, -this.R - .06, S_.oben - .04]), skala: () => o([-.42, YF - .2, MASS.skala + .05]), rohr: () => o([0, YF, MASS.F[2] + .32]) };
  }
  textur(img, srgb) { const t = new T.Texture(img); t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.premultiplyAlpha = !srgb; t.anisotropy = min(8, this.r.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; }
  raum() {
    const { rund, nah, mitte, geraet } = this.b, kugel = new T.Mesh(feld([-180, 180, -90, 90], 40), roh(this.textur(rund.img))); this.hinten.add(kugel);
    if (nah) { const m = new T.Mesh(feld(nah.feld, 38), roh(this.textur(nah.img), 1, .06)); m.renderOrder = 1; this.hinten.add(m); }
    if (mitte) { const m = new T.Mesh(feld(mitte.feld, 37), roh(this.textur(mitte.img), 1, .04)); m.renderOrder = 1.5; this.hinten.add(m); }      // Gauß und Weber fein aufgelöst
    if (geraet) { const m = new T.Mesh(feld(geraet.feld, 36), roh(this.textur(geraet.img))); m.layers.set(1); this.hinten.add(m); }
    this.umgebung();
    const s = this.licht = new T.DirectionalLight(0xfff1dd, 1.9); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.radius = 5; s.shadow.bias = -.0004; const c = s.shadow.camera; c.left = c.bottom = -.7; c.right = c.top = .7; c.near = .2; c.far = 6; s.layers.enable(1); this.vorn.add(s, s.target);
  }
  umgebung() {                                                       // Spiegelbild des Raums für Stahl und Messing: dasselbe Rundbild, dazu die hellen Fenster; nach verlorener Grafik neu
    const env = new T.Scene(), tx = this.textur(this.b.rund.img, true), F = MASS.fenster, r = MASS.raum; env.add(new T.Mesh(feld([-180, 180, -90, 90], 20), new T.MeshBasicMaterial({ map: tx, toneMapped: false, color: new T.Color(1.5, 1.45, 1.4) })));
    for (const [x, y, k] of [...F.O.map(y => [r.x0, y, 11]), ...F.W.map(y => [r.x1, y, 15]), ...F.S.map(x => [x, r.y1, 13]), ...F.N.map(x => [x, r.y0, 9])]) { const p = new T.Mesh(new T.PlaneGeometry(.9, 1.4), new T.MeshBasicMaterial({ color: new T.Color(k, k, k * 1.05), side: T.DoubleSide, toneMapped: false })); p.position.copy(V(x, y, 1.67)).sub(AUGE); p.lookAt(0, 0, 0); env.add(p); }
    const pm = new T.PMREMGenerator(this.r); this.vorn.environment = pm.fromScene(env, 0, .1, 60).texture; pm.dispose(); tx.dispose();
  }
  modelle() {
    const v = this.rahmen = new T.Group(); v.position.copy(V(MX, MY, 0)); v.rotation.y = MASS.decl * G; this.vorn.add(v); v.updateMatrixWorld(true);
    const kasten = (b, t, h, m, x = 0, y = 0, z = 0) => { const k = new T.Mesh(new T.BoxGeometry(b, h, t), m); k.position.copy(V(x, y, z)); k.castShadow = true; return k; };        // Breite (x), Tiefe (y), Höhe (z)
    const messing = this.messing = new T.MeshStandardMaterial({ color: 0xd9a545, metalness: 1, roughness: .24, envMapIntensity: 1.2 }), stahl = new T.MeshStandardMaterial({ map: this.stahlbild(), metalness: 1, roughness: .26, envMapIntensity: 1.35 });
    const holz = new T.MeshStandardMaterial({ map: this.holzbild('#c99a5e', '#8f6131'), roughness: .62 }), nuss = new T.MeshStandardMaterial({ map: this.holzbild('#6d3d1d', '#3c1e0c'), roughness: .5 });
    const zu = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide }), schat = new T.ShadowMaterial({ opacity: .40, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    // Kasten und Messlatten stehen schon im Bild: hier nur, was sie verdecken und welchen Schatten sie auffangen
    { const g = new T.CylinderGeometry(KA.r, KA.r, KA.oben - KA.unten, 72, 1, true); g.translate(0, (KA.oben + KA.unten) / 2, 0); const m = new T.Mesh(g, zu); m.renderOrder = -1; m.userData.wand = 1; v.add(m); this.kastenwand = m; }
    for (const q of [-1, 1]) { const g = new T.BoxGeometry(S_.breit, S_.dick, 2 * S_.halb); g.translate(q * S_.abstand, S_.oben - S_.dick / 2 - .001, 0); const a = new T.Mesh(g, zu), s = new T.Mesh(g, schat); a.renderOrder = -1; s.renderOrder = 1; s.receiveShadow = true; v.add(a, s); }
    { const b = new T.Mesh(new T.PlaneGeometry(2.6, 4), new T.ShadowMaterial({ opacity: .22 })); b.rotation.x = -PI / 2; b.position.copy(V(0, -1.9, .002)); b.receiveShadow = true; b.material.depthWrite = false; b.layers.set(1); v.add(b); }      // Bodenschatten: eigene Lage unter den Böcken, siehe male()
    // der Stabmagnet, zweimal gebraucht: auf dem Schlitten und am Faden; N und S sind eingeschlagen
    const stab = () => { const g = new T.Group(), k = new T.Mesh(new T.BoxGeometry(STAB.lang, STAB.dick, STAB.breit, 1, 1, 1), stahl); k.castShadow = true; g.add(k); for (const [t, x] of [['N', 1], ['S', -1]]) { const p = new T.Mesh(new T.PlaneGeometry(.018, .018), this.zeichen(t)); p.rotation.x = -PI / 2; p.position.set(x * (STAB.lang / 2 - .016), STAB.dick / 2 + .0006, 0); g.add(p); } return g; };
    // Schlitten quer über beiden Messlatten, der Magnet liegt in einem flachen Holzkästchen in der Mitte, Nordpol nach Westen
    const s = this.schlitten = new T.Group(); v.add(s); const zo = S_.oben; s.add(kasten(1.14, .10, .014, holz, 0, 0, zo + .008), kasten(.35, .066, .010, nuss, 0, 0, zo + .020)); for (const q of [-1, 1]) s.add(kasten(.35, .008, .024, nuss, 0, q * .029, zo + .030), kasten(.012, .066, .024, nuss, q * .169, 0, zo + .030)); for (const q of [-1, 1]) { s.add(kasten(.02, .016, .03, nuss, q * .553, .042, zo - .004), kasten(.02, .016, .03, nuss, q * .553, -.042, zo - .004)); const z = kasten(.040, .0024, .0015, messing, q * .492, 0, zo + .0157); s.add(z); }
    this.liegt = stab(); this.liegt.position.copy(V(0, 0, MZ - .003)); this.liegt.scale.y = 1; s.add(this.liegt);
    // am Faden: Öse, Torsionskreis, Schiffchen aus Messing, darin der Stab längs, vorn (im Süden) der Spiegel
    const h = this.haenge = new T.Group(); h.position.copy(V(0, 0, MZ)); v.add(h); const st = this.haengt = stab(); st.rotation.y = -PI / 2; h.add(st);                                   // Nordpol zeigt nach Norden, zum Betrachter
    { const r = new T.Mesh(lathe([[0, .046], [.043, .046], [.043, .051], [.010, .053], [.006, .066], [0, .066]], 56), messing); r.castShadow = true; h.add(r); const o = new T.Mesh(new T.TorusGeometry(.010, .0022, 10, 32), messing); o.position.y = .076; h.add(o); const p = new T.Mesh(new T.CylinderGeometry(.0022, .0022, .036, 12), messing); p.rotation.z = PI / 2; p.position.y = .086; h.add(p); const f = new T.Mesh(new T.CylinderGeometry(.0026, .0026, .016, 12), messing); f.position.y = .093; h.add(f); }
    for (const y of [-.030, .030]) { h.add(kasten(.0024, .012, .054, messing, -.0135, y, .021), kasten(.0024, .012, .054, messing, .0135, y, .021), kasten(.0294, .012, .0024, messing, 0, y, -.0065), kasten(.0294, .012, .0024, messing, 0, y, .047)); }
    { const y = STAB.lang / 2; h.add(kasten(.030, .022, .016, messing, 0, y - .008, 0)); const sp = new T.Mesh(new T.BoxGeometry(.075, .050, .004), new T.MeshStandardMaterial({ color: 0xf2f6fa, metalness: 1, roughness: .03, envMapIntensity: 1.7 })); sp.position.copy(V(0, y + .018, .006)); h.add(sp); const r = kasten(.085, .003, .060, messing, 0, y + .013, .006); h.add(r); this.spiegel = sp; }
    // Holzstab mit zwei Gewichten, nur beim Schwingen
    const q = this.quer = new T.Group(); h.add(q); q.add(kasten(.42, .014, .009, holz, 0, 0, .0095)); for (let i = 1; i <= 6; i++) for (const e of [-1, 1]) q.add(kasten(.0016, .0016, .006, messing, e * i * .03, 0, .015));
    this.gew = [-1, 1].map(e => { const g = new T.Group(), k = new T.Mesh(lathe([[0, -.050], [.0135, -.050], [.0135, -.027], [.012, -.025], [.004, -.023], [.003, -.018], [0, -.018]], 40), messing); k.castShadow = true; g.add(k); const b = new T.Mesh(new T.TorusGeometry(.0185, .0013, 8, 32, PI), messing); b.rotation.y = PI / 2; b.position.y = -.0005; g.add(b); for (const z of [-.0185, .0185]) { const d = new T.Mesh(new T.CylinderGeometry(.0013, .0013, .024, 8), messing); d.position.set(0, -.0115, z); d.rotation.x = z > 0 ? -.32 : .32; d.position.z = z * .82; d.position.y = -.011; g.add(d); } g.userData.e = e; q.add(g); return g; });
    // Nur für den Blick von oben: Boden des Kastens mit Kissen und Meridianlinie
    const u = this.innen = new T.Group(); { const b = new T.Mesh(new T.CircleGeometry(KA.r, 64), nuss); b.rotation.x = -PI / 2; b.position.copy(V(0, 0, KA.unten + .016)); b.receiveShadow = true; u.add(b); const w = new T.Mesh(lathe([[KA.r, KA.unten], [KA.r, KA.oben], [KA.r - .012, KA.oben], [KA.r - .012, KA.unten]], 72), new T.MeshStandardMaterial({ map: nuss.map, roughness: .5, side: T.DoubleSide })); u.add(w); const samt = new T.MeshStandardMaterial({ color: 0x6b1218, roughness: .95 }); for (const y of [-.12, .12]) { const k = new T.Mesh(new T.SphereGeometry(.09, 32, 20), samt); k.scale.set(1, .34, .72); k.position.copy(V(0, y, KA.unten + .045)); k.receiveShadow = true; u.add(k); } const l = kasten(.0022, 2 * KA.r - .03, .0006, new T.MeshBasicMaterial({ color: 0xf0d48a }), 0, 0, KA.unten + .0166); l.castShadow = false; u.add(l); } u.visible = false; v.add(u);
    const oben = this.oben = new T.PerspectiveCamera(28, 1, .05, 10), p = V(0, 0, 2.02); v.add(oben); oben.position.copy(p); oben.up.set(0, 0, 1); { const c = new T.Object3D(); v.updateMatrixWorld(true); const a = v.localToWorld(p.clone()), z = v.localToWorld(V(0, 0, MZ)), up = v.localToWorld(V(0, 1, 0)).sub(v.localToWorld(V(0, 0, 0))); v.remove(oben); oben.position.copy(a); oben.up.copy(up); oben.lookAt(z); oben.updateMatrixWorld(); }
    // Lichtweg: Skala, Spiegel, Fernrohr
    const lm = this.lm = new T.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: .9, depthWrite: false, side: T.DoubleSide, toneMapped: false }); this.weg = new T.Mesh(new T.BufferGeometry(), lm); this.weg.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(3 * 12), 3)); this.weg.frustumCulled = false; this.weg.renderOrder = 6; this.vorn.add(this.weg);
    this.punkt = new T.Mesh(new T.CircleGeometry(1, 32), new T.MeshBasicMaterial({ color: 0xffd25a, toneMapped: false, transparent: true, depthTest: false })); this.punkt.renderOrder = 7; this.vorn.add(this.punkt);
  }
  leinwand(b, h) { const c = document.createElement('canvas'); c.width = b; c.height = h; return [c, c.getContext('2d')]; }
  alsTextur(c) { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }
  holzbild(hell, dunkel) { const [c, x] = this.leinwand(512, 128); let z = 11; const zf = () => (z = z * 16807 % 2147483647) / 2147483647; x.fillStyle = hell; x.fillRect(0, 0, 512, 128); for (let i = 0; i < 90; i++) { x.strokeStyle = dunkel; x.globalAlpha = .06 + zf() * .22; x.lineWidth = .5 + zf() * 2.4; const y = zf() * 128, d = (zf() - .5) * 14; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(170, y + d, 340, y - d, 512, y + d * .4); x.stroke(); } return this.alsTextur(c); }
  stahlbild() { const [c, x] = this.leinwand(512, 64); let z = 5; const zf = () => (z = z * 16807 % 2147483647) / 2147483647; x.fillStyle = '#8d949e'; x.fillRect(0, 0, 512, 64); for (let i = 0; i < 160; i++) { x.fillStyle = zf() < .5 ? 'rgba(40,46,56,.16)' : 'rgba(235,240,248,.14)'; const y = zf() * 64; x.fillRect(zf() * 460, y, 30 + zf() * 200, .6 + zf()); } for (let i = 0; i < 22; i++) { x.fillStyle = 'rgba(70,50,36,.12)'; x.beginPath(); x.ellipse(zf() * 512, zf() * 64, 4 + zf() * 14, 2 + zf() * 5, 0, 0, 7); x.fill(); } return this.alsTextur(c); }
  zeichen(t) { const [c, x] = this.leinwand(64, 64); x.font = '700 58px "Barlow Condensed",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#14181f'; x.fillText(t, 32, 35); return new T.MeshBasicMaterial({ map: this.alsTextur(c), transparent: true }); }
  // ---------- Stellung ----------
  versuch(v) { this.art = v; this.schlitten.visible = v === 'ab'; this.quer.visible = v === 'sch'; this.weg.visible = this.punkt.visible = v === 'ab'; }
  setzeMagnet(R) { this.R = R; this.soll = -R; if (this.schlitten.position.z === 0) this.schlitten.position.z = R; }
  setzeGewichte(r) { this.g = r; const e = max(r, .0001); for (const g of this.gew) { g.position.x = g.userData.e * e; g.position.y = .0145; } }
  nadel(phi) { this.phi = phi; this.haenge.rotation.y = -phi; }
  // ---------- Blick ----------
  auf3(p) { const d = p.clone().sub(AUGE); return { a: atan2(d.x, -d.z) / G, b: atan2(d.y, hypot(d.x, d.z)) / G, d: d.length() }; }
  stelle(name, sofort, frei = this.frei, hoch = frei.w < frei.h * .86) { let { a, b, f } = BLICK[name]; if (name === 'ab') { const flach = innerHeight <= 520; f = hoch ? 31 : flach ? f : 20; b -= hoch ? 0 : flach ? 4 : 2; } this.name = name; this.richte(a, b, f, sofort, name === 'raum' ? 2.1 : 1.9, frei); }      // hochkant weiter weg, damit das ganze Brett und beide Männer zu sehen sind; quer etwas tiefer, damit der Hinweis nicht auf dem Magneten steht
  richte(a, b, f, sofort, weit, { w, h }) { if (w > h * .86) f = atan(tan(f * G) * min(weit, w / (h * .86))) / G; this.ziel = { a, b, f }; if (sofort) this.sicht = { ...this.ziel }; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; this.r.setPixelRatio(min(2, devicePixelRatio || 1)); this.r.setSize(w, h, false); this.cam.aspect = w / h; }
  bild(p) { const q = p.clone().project(this.cam); return { x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h, da: q.z < 1 }; }
  strahl(x, y) { const o = this.cam.position.clone(), d = new T.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.cam).sub(o); this.rahmen.worldToLocal(o); d.applyAxisAngle(new T.Vector3(0, 1, 0), -MASS.decl * G); const t = (MZ - o.y) / d.y; return t > 0 && t < 40 ? { x: o.x + d.x * t, y: -(o.z + d.z * t) } : null; }        // Punkt in Höhe der Magnete, im Rahmen des Geräts
  greif(x, y) {
    if (this.art === 'ab') { const p = this.bild(this.ort_([0, -this.R, MZ])), q = this.bild(this.ort_([.17, -this.R, MZ])), b = max(48, hypot(q.x - p.x, q.y - p.y) + 24); if (abs(x - p.x) < b && abs(y - p.y) < 46) { const s = this.strahl(x, y); this.dg = s ? s.y + this.R : 0; return 'mag'; } return null; }
    const L = this.lupe; if (L && hypot(x - L.x - L.d / 2, y - L.y - L.d / 2) < L.d / 2) return 'nadel';
    for (const e of [1, -1]) { const p = this.bild(this.ort_([e * this.g, 0, MZ - .03])); if (hypot(x - p.x, y - p.y) < 30) { this.seite = e; return 'gewicht'; } } const p = this.bild(this.ort_([0, 0, MZ])); return hypot(x - p.x, y - p.y) < 70 ? 'nadel' : null;
  }
  zieh(griff, x, y) { const s = this.strahl(x, y); if (!s) return griff === 'mag' ? this.R : this.g; return griff === 'mag' ? -(s.y - this.dg) : max(0, this.g < .02 ? abs(s.x) : s.x * this.seite); }
  schritt(dt) {
    const k = 1 - exp(-dt * 3.6), s = this.sicht, z = this.ziel; for (const i of ['a', 'b', 'f']) s[i] += (z[i] - s[i]) * k;
    const p = this.schlitten.position, d = this.R - p.z; p.z += d * (1 - exp(-dt * 16)); this.gleitet = abs(d) > .002;
  }
  lichtweg(px) {                                                  // px: Bildpunkte je Bogenmaß; Bänder gleicher Bildbreite, die zum Auge schauen
    const o = this.ort_, X = D * tan(2 * this.phi), m = o([0, MASS.spiegel, MZ + .006]), sk = o([max(-.5, min(.5, X)), YF - .21, MASS.skala + .012]), f = o([0, YF - .245, MASS.F[2] - .008]), a = this.weg.geometry.attributes.position, w = .85 / px; let i = 0;
    for (const [A, B] of [[sk, m], [m, f]]) { const n = B.clone().sub(A).cross(A.clone().sub(AUGE)).normalize(), P = (p, e) => { const q = p.clone().addScaledVector(n, e * w * p.distanceTo(AUGE)); a.setXYZ(i++, q.x, q.y, q.z); }; P(A, -1); P(A, 1); P(B, 1); P(A, -1); P(B, 1); P(B, -1); }
    a.needsUpdate = true; this.punkt.position.copy(sk); this.punkt.scale.setScalar(3.4 / px * sk.distanceTo(AUGE)); this.punkt.lookAt(AUGE);
  }
  male() {
    const r = this.r, { w, h, frei, cam } = this, s = this.sicht, d = this.dreh, L = this.lupe;
    // Grenzen weit genug, sonst springt das Bild beim Übergang vom Rundbild des Museums (hochkant 118°, quer 67° halbe Breite)
    const px = frei.w / 2 / tan(min(max(60, s.f), max(1.2, s.f / d.z)) * G); cam.fov = min(140, 2 * atan(h / 2 / px) / G); cam.setViewOffset(w, h, w / 2 - (frei.x + frei.w / 2), h / 2 - (frei.y + frei.h / 2), w, h);
    cam.rotation.set(max(-88, min(88, s.b + d.b)) * G, -(s.a + d.a) * G, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); if (this.weg.visible) this.lichtweg(px);
    const p = this.rahmen.localToWorld(this.art === 'ab' ? V(0, this.schlitten.position.z * -1, MZ) : V(0, 0, MZ)); this.licht.target.position.copy(p); this.licht.position.copy(p).add(new T.Vector3(1.5, 2.1, .55));
    r.setScissorTest(false); r.setViewport(0, 0, w, h); r.clear();
    if (L) {
      const y = h - L.y - L.d; r.setViewport(L.x, y, L.d, L.d); r.setScissor(L.x, y, L.d, L.d); r.setScissorTest(true); this.innen.visible = true; this.kastenwand.visible = false; r.render(this.vorn, this.oben); this.innen.visible = false; this.kastenwand.visible = true; r.clearDepth(); r.setScissorTest(false); r.setViewport(0, 0, w, h);
      this.mk.scale.set(L.d / w, L.d / h, 1); this.mk.position.set((L.x + L.d / 2) / w * 2 - 1, 1 - (L.y + L.d / 2) / h * 2, -.0005); r.render(this.maske, this.mcam);
    }
    this.passe(cam);
  }
  passe(c) {                                                       // Raum, Schatten am Boden (Schattenbild vom letzten Bild), Böcke und Kasten, zuletzt alles Bewegliche; auch museum/aufnahme.cjs malt so
    const r = this.r; c.layers.set(0); r.render(this.hinten, c); c.layers.set(1); if (this.art === 'ab' && this.licht.shadow.map) { r.shadowMap.autoUpdate = false; r.render(this.vorn, c); r.shadowMap.autoUpdate = true; } r.render(this.hinten, c); c.layers.set(0); r.render(this.vorn, c);
  }
}
