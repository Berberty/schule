// Messraum als Rundbild (Tag und Nacht), Messtisch als freigestelltes Bild vom selben Standpunkt, alles Bewegte in Echtzeit davor.
import * as T from '../saturn-v/lib/three.module.min.js';
import { Tropfen } from './tropfen.js';
const G = Math.PI / 180, { sin, cos, tan, atan, atan2, hypot, min, max, abs, PI, exp } = Math;
export const V = (x, y, z) => new T.Vector3(x, z, -y);            // Raummaße (x rechts, y nach vorn, z hoch) in three.js
const AUGE = V(0, 0, 1.50);
// Maße wie in raum/geraet.py und raum/raum.py
const A = -.13, B = .42, TZ = .76, BY = 1.16, BB = .17, BT = .13, Z1 = .030, Z2 = .060, Z3 = .092, Z4 = .134, ABL = .878, WAND = 4.70, UHR = [.325, 2.95], KAL = [-1.00, 1.81];
export const FARBE = ['#ff9a7a', '#a5e887', '#d9b8ff'], ROEM = ['I', 'II', 'III'];
const brett = i => V(A + (i - 1) * .118, ABL, TZ + .012), vorFach = V(A, BY - BT / 2 - .062, TZ + Z1 + .003), imFach = V(A, BY - .004, TZ + Z1);

const roh = (map, map2, deck = 1, saum = 0) => new T.ShaderMaterial({ uniforms: { map: { value: map }, map2: { value: map2 || map }, n: { value: 0 }, deck: { value: deck }, saum: { value: saum } }, transparent: true, premultipliedAlpha: true, depthWrite: false,
  vertexShader: 'varying vec2 w;void main(){w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D map,map2;uniform float deck,n,saum;varying vec2 w;void main(){vec2 r=min(w,1.-w);gl_FragColor=mix(texture2D(map,w),texture2D(map2,w),n)*deck*(saum>0.?smoothstep(0.,saum,min(r.x,r.y)):1.);}' });
function feld([l, r, u, o], rad) {                                // Kugelausschnitt, Winkel in Grad
  const n = max(12, Math.ceil((r - l) / 3)), m = max(10, Math.ceil((o - u) / 3)), p = [], w = [], ix = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = (l + (r - l) * i / n) * G, b = (u + (o - u) * j / m) * G; p.push(rad * sin(a) * cos(b), rad * sin(b), -rad * cos(a) * cos(b)); w.push(i / n, j / m); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(w, 2)); g.setIndex(ix); return g;
}
const leinwand = (b, h) => { const c = document.createElement('canvas'); c.width = b; c.height = h; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; return { c, x: c.getContext('2d'), t }; };
const glatt = k => k * k * (3 - 2 * k);
const TAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

export class Szene {
  constructor(cv, bilder) {
    this.b = bilder; const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
    r.autoClear = false; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.setClearColor(0x0d0f12, 1);
    this.cam = new T.PerspectiveCamera(50, 1, .05, 60); this.cam.position.copy(AUGE); this.cam.rotation.order = 'YXZ';
    this.lup = new T.PerspectiveCamera(5, 1, .05, 60); this.lup.position.copy(AUGE); this.lup.lookAt(V(A + .165, 1.094, TZ + .058)); this.lup.fov = 3.75; this.lup.updateProjectionMatrix();
    this.hinten = new T.Scene(); this.hinten.position.copy(AUGE); this.vorn = new T.Scene(); this.maske = new T.Scene(); this.mcam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mk = new T.Mesh(new T.CircleGeometry(1, 64), new T.MeshBasicMaterial({ colorWrite: false })); this.mk.position.z = -.0005; this.maske.add(this.mk);
    this.sicht = { a: 0, b: -20, f: 30 }; this.ziel = { ...this.sicht }; this.frei = { x: 0, y: 0, w: 1, h: 1 }; this.dreh = { a: 0, b: 0, z: 1 }; this.lupe = null;
    this.wahl = -1; this.offen = false; this.auf = 0; this.eile = 1; this.n = 0; this.uhrDreh = 0; this.raum(); this.modelle(); this.tropfen = new Tropfen(T, this.textur(bilder.wald.img));
  }
  textur(img, srgb) { const t = new T.Texture(img); t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.premultiplyAlpha = !srgb; t.anisotropy = min(8, this.r.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; }
  raum() {
    const b = this.b, tex = o => o && this.textur(o.img), leg = (f, rad, tag, nacht, ord, saum) => { const m = new T.Mesh(feld(f, rad), roh(tex(tag), tex(nacht), 1, saum)); m.renderOrder = ord; this.hinten.add(m); return m; };
    this.lagen = [leg([-180, 180, -90, 90], 40, b.raum, b.raumN, 0), leg(b.tisch.feld, 38, b.tisch, null, 1)]; if (b.nah) this.lagen.push(leg(b.nah.feld, 39, b.nah, b.nahN, .5, .08)); if (b.tischN) { const m = leg(b.tischN.feld, 37.5, b.tischN, null, 2); m.material.uniforms.deck.value = 0; this.tischN = m; }
    this.deckel = new T.Group(); for (const [k, ord] of [['deckel', 3], ['deckelN', 4]]) if (b[k]) { const m = new T.Mesh(feld(b[k].feld, 36), roh(tex(b[k]))); m.renderOrder = ord; this.deckel.add(m); if (k === 'deckelN') { m.material.uniforms.deck.value = 0; this.deckN = m; } } this.hinten.add(this.deckel); this.achse = new T.Vector3(cos(atan2(A, BY)), 0, sin(atan2(A, BY)));
    // Spiegelbild des Raums für Blei, Glas und Papier
    this.spiegel();
    const s = this.licht = new T.DirectionalLight(0xfff4e6, 1.5); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.radius = 6; s.shadow.bias = -.0004; const c = s.shadow.camera; c.left = c.bottom = -.42; c.right = c.top = .42; c.near = .2; c.far = 4; this.vorn.add(s, s.target); s.target.position.copy(V(A, 1.02, TZ)); s.position.copy(V(A - 1.3, 1.0, TZ + 1.5));
  }
  spiegel() { const b = this.b;                                       // Spiegelungen, auch nach verlorener Grafik neu
    const pm = new T.PMREMGenerator(this.r); this.umwelt = [b.raum, b.raumN || b.raum].map((o, i) => { const env = new T.Scene(), tx = this.textur(o.img, true); env.add(new T.Mesh(feld([-180, 180, -90, 90], 20), new T.MeshBasicMaterial({ map: tx, toneMapped: false, color: new T.Color(1.3, 1.3, 1.3) }))); if (!i) for (const y of [1.35, 3.45]) { const p = new T.Mesh(new T.PlaneGeometry(1.1, 1.7), new T.MeshBasicMaterial({ color: new T.Color(7, 7.4, 8), side: T.DoubleSide, toneMapped: false })); p.position.copy(V(-2.95, y, 2)).sub(AUGE); p.lookAt(0, 0, 0); env.add(p); } else { const p = new T.Mesh(new T.SphereGeometry(.17, 20, 14), new T.MeshBasicMaterial({ color: new T.Color(22, 15, 8), toneMapped: false })); p.position.copy(V(-.55, .9, 2.5)).sub(AUGE); env.add(p); } const e = pm.fromScene(env, 0, .1, 60).texture; tx.dispose(); return e; }); pm.dispose(); this.vorn.environment = this.umwelt[0];
  }
  modelle() {
    const v = this.vorn, zu = new T.MeshBasicMaterial({ colorWrite: false }), schat = new T.ShadowMaterial({ opacity: .36, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    const klotz = (x, y0, y1, z0, z1, b, faengt) => { const g = new T.BoxGeometry(b, z1 - z0, y1 - y0), m = new T.Mesh(g, zu); m.position.copy(V(x, (y0 + y1) / 2, TZ + (z0 + z1) / 2)); m.renderOrder = -1; v.add(m); if (faengt) { const s = new T.Mesh(g, schat); s.position.copy(m.position); s.receiveShadow = true; s.renderOrder = 1; v.add(s); } };
    // Was schon im Bild steht: verdeckt die Schiffchen und fängt ihre Schatten auf
    const h0 = BY - BT / 2, h1 = BY + BT / 2; klotz(0, .78, 1.58, -.035, 0, 1.5, 1); klotz(A, ABL - .055, ABL + .055, 0, .012, .37, 1); klotz(A, h0, h1, 0, Z1, BB, 1); for (const s of [-1, 1]) klotz(A + s * (BB / 2 - .0225), h0, h1, Z1, Z2, .045); klotz(A, h1 - .03, h1, Z1, Z2, BB - .09); klotz(A, BY + .0135, h1, Z2, Z3, BB); klotz(A + .165, 1.066, 1.154, 0, .014, .112);
    const blei = this.blei = new T.MeshStandardMaterial({ color: 0x7e868e, metalness: .78, roughness: .46 }), papier = new T.MeshStandardMaterial({ color: 0xf1ead8, roughness: .95 }), pulver = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }), draht = new T.MeshStandardMaterial({ color: 0xc9ced4, metalness: 1, roughness: .28 });
    const eck = (b, t, r) => { const f = new T.Shape(), x = b / 2, y = t / 2; f.moveTo(-x + r, -y); f.lineTo(x - r, -y); f.absarc(x - r, -y + r, r, -PI / 2, 0); f.lineTo(x, y - r); f.absarc(x - r, y - r, r, 0, PI / 2); f.lineTo(-x + r, y); f.absarc(-x + r, y - r, r, PI / 2, PI); f.lineTo(-x, -y + r); f.absarc(-x + r, -y + r, r, PI, 1.5 * PI); return f; };
    const boden = new T.ExtrudeGeometry(eck(.062, .074, .005), { depth: .004, bevelEnabled: false, curveSegments: 6 }), form = eck(.062, .074, .005), loch = new T.Path(); loch.absarc(0, .004, .0172, 0, 2 * PI, true); form.holes.push(loch); const rand = new T.ExtrudeGeometry(form, { depth: .006, bevelEnabled: true, bevelSize: .0008, bevelThickness: .0008, bevelSegments: 2, curveSegments: 40 });
    this.boote = ROEM.map((n, i) => { const g = new T.Group(), an = (geo, m, z) => { const o = new T.Mesh(geo, m); o.rotation.x = -PI / 2; o.position.y = z; o.castShadow = o.receiveShadow = true; g.add(o); return o; }; an(boden, blei, 0); an(rand, blei, .0045);
      an(new T.CylinderGeometry(.0162, .0162, .0012, 48), papier, .0062).rotation.x = 0; g.children.at(-1).position.z = -.004; const p = an(new T.CylinderGeometry(.0128, .0134, .0011, 48), pulver, .0072); p.rotation.x = 0; p.position.z = -.004;
      const L = leinwand(128, 96), x = L.x; x.fillStyle = '#f3ecd9'; x.fillRect(0, 0, 128, 96); x.strokeStyle = '#a9361f'; x.lineWidth = 5; x.strokeRect(5, 5, 118, 86); x.fillStyle = '#1d1a16'; x.font = '700 64px Georgia,"Times New Roman",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, 64, 52); const e = new T.Mesh(new T.PlaneGeometry(.024, .0165), new T.MeshStandardMaterial({ map: L.t, roughness: .9 })); e.rotation.x = -PI / 2; e.position.set(0, .0120, .0268); e.receiveShadow = true; g.add(e);
      const b = new T.Mesh(new T.TorusGeometry(.008, .0011, 8, 28, PI), draht); b.position.set(0, .007, .0385); b.rotation.x = 1.1; b.castShadow = true; g.add(b); g.userData = { k: 0, i }; g.position.copy(brett(i)); v.add(g); return g; });
    // Rollenzähler (beide Zählwerke), Stoppuhr, Zeiger der Verstärker
    const w = atan2(.044, .040), fenster = (x, L) => { const m = new T.Mesh(new T.PlaneGeometry(.060, .0175), new T.MeshBasicMaterial({ map: L.t, toneMapped: false })); m.rotation.x = -PI / 2 + w; const n = new T.Vector3(0, cos(w), sin(w)), o = new T.Vector3(0, sin(w), -cos(w)); m.position.copy(V(x, 1.094, TZ + .058)).addScaledVector(n, .0036).addScaledVector(o, .003); v.add(m); return m; };
    this.zw = leinwand(256, 75); this.zwM = fenster(A + .165, this.zw); const zb = leinwand(256, 75); this.zwB = fenster(B + .165, zb); this.rollen(zb, 0); this.rollen(this.zw, 0); this.stand = 0;
    const s = this.st = leinwand(256, 256), sm = this.stM = new T.Mesh(new T.CircleGeometry(.0242, 48), new T.MeshBasicMaterial({ map: s.t, toneMapped: false })), wn = atan2(.045, .062); sm.rotation.x = -PI / 2 + wn; sm.position.copy(V(A - .165, 1.075, TZ + .0225)).addScaledVector(new T.Vector3(0, cos(wn), sin(wn)), .0118); v.add(sm); this.stopp(0);
    const sk = leinwand(256, 256), x = sk.x; x.fillStyle = '#f4efe0'; x.fillRect(0, 0, 256, 256); x.translate(128, 150); x.strokeStyle = x.fillStyle = '#221d18'; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 84, PI * 1.2, PI * 1.8); x.stroke(); x.font = '600 21px Georgia,serif'; x.textAlign = 'center'; for (let i = 0; i <= 15; i++) { const a = PI * (1.2 + .6 * i / 15), l = i % 5 ? 9 : 17; x.beginPath(); x.moveTo(84 * cos(a), 84 * sin(a)); x.lineTo((84 + l) * cos(a), (84 + l) * sin(a)); x.stroke(); if (i % 5 === 0) x.fillText(i * 100, 118 * cos(a) * .98, 114 * sin(a)); } x.font = '600 26px Georgia,serif'; x.fillText('Volt', 0, -34); { const a = PI * (1.2 + .6 * 10.8 / 15); x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(94 * cos(a), 94 * sin(a)); x.stroke(); x.beginPath(); x.arc(0, 0, 11, 0, 7); x.fill(); }
    this.skalen = [A, B].map(m => { const o = new T.Mesh(new T.CircleGeometry(.0296, 48), new T.MeshBasicMaterial({ map: sk.t, toneMapped: false })); o.position.copy(V(m - .068, 1.3112, TZ + .088)); v.add(o); return o; });
    // Verdeckung: Bleiblöcke vor den Skalen, die Zählwerke davor
    klotz(B, h0, h1, 0, Z4, BB); this.dz = new T.Mesh(new T.BoxGeometry(BB, Z4 - Z3, BT), zu); this.dz.position.copy(V(A, BY, TZ + (Z3 + Z4) / 2)); this.dz.renderOrder = -1; const vs = new T.Mesh(new T.BoxGeometry(BB, Z3 - Z2, BT / 2 - .0135), zu); vs.position.set(0, (Z2 - Z4) / 2, (BT / 2 + .0135) / 2); vs.renderOrder = -1; this.dz.add(vs); v.add(this.dz);
    // Wanduhr, Kalender
    const u = this.wu = leinwand(320, 320); this.wuM = new T.Mesh(new T.CircleGeometry(.153, 72), new T.MeshBasicMaterial({ map: u.t, toneMapped: false })); this.wuM.position.copy(V(UHR[0], WAND - .078, UHR[1])); v.add(this.wuM);
    this.blatt = [0, 1].map(i => { const L = leinwand(270, 300), m = new T.Mesh(new T.PlaneGeometry(.225, .25), new T.MeshBasicMaterial({ map: L.t, toneMapped: false, transparent: true, side: T.DoubleSide })); m.geometry.translate(0, -.125, 0); m.position.copy(V(KAL[0], WAND - .031 - i * .002, KAL[1] + .125)); m.renderOrder = 2 + i; v.add(m); m.userData.L = L; return m; }); this.blatt[1].visible = false; this.riss = 1;
    // Laborbuch
    const H = this.hf = leinwand(512, 720), hm = this.hfM = new T.Mesh(new T.PlaneGeometry(.160, .225), new T.MeshBasicMaterial({ map: H.t, toneMapped: false })); hm.rotation.set(-PI / 2, 0, .10); { const c = cos(.10), q = sin(.10); hm.position.copy(V(-.535 - .084 * c, 1.005 - .084 * q, TZ + .0149)); } v.add(hm); this.schreibe([]);
    this.leucht = [this.zwM, this.zwB, this.stM, ...this.skalen, this.wuM, ...this.blatt, this.hfM];
  }
  // ---------- gezeichnete Flächen ----------
  rollen(L, zahl) {                                               // Rollenzähler mit vier Ziffern, die letzte läuft stufenlos
    const x = L.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#0a0a0b'; x.fillRect(0, 0, 256, 75); x.font = '600 58px "Barlow Condensed","Arial Narrow",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let s = 0; s < 4; s++) { const e = 10 ** (3 - s), r = zahl % (e * 10) / e, g = Math.floor(r), k = s === 3 ? r - g : max(0, 1 - (1 - (r - g)) * e), x0 = 6 + s * 62; x.save(); x.beginPath(); x.rect(x0, 4, 58, 67); x.clip(); x.fillStyle = '#16171a'; x.fillRect(x0, 0, 58, 75); x.fillStyle = '#f7f3e6'; for (const d of [0, 1]) x.fillText((g + d) % 10, x0 + 29, 40 + (d - k) * -62); const v = x.createLinearGradient(0, 4, 0, 71); v.addColorStop(0, 'rgba(0,0,0,.72)'); v.addColorStop(.3, 'rgba(0,0,0,0)'); v.addColorStop(.72, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.72)'); x.fillStyle = v; x.fillRect(x0, 0, 58, 75); x.restore(); }
    L.t.needsUpdate = true;
  }
  zaehler(z) { if (z === this.stand) return; this.stand = z; this.rollen(this.zw, z); }
  zeiger(x, a, l, b, hinten = 0) { x.lineWidth = b; x.beginPath(); x.moveTo(-hinten * sin(a), hinten * cos(a)); x.lineTo(l * sin(a), -l * cos(a)); x.stroke(); }
  stopp(sek) {
    const L = this.st, x = L.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#fbf8ee'; x.fillRect(0, 0, 256, 256); x.translate(128, 128); x.strokeStyle = x.fillStyle = '#1b1b1d'; x.font = '600 22px "Barlow Condensed",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 60; i++) { const a = i * PI / 30; x.lineWidth = i % 5 ? 2 : 4; x.beginPath(); x.moveTo(120 * sin(a), -120 * cos(a)); x.lineTo((i % 5 ? 112 : 106) * sin(a), -(i % 5 ? 112 : 106) * cos(a)); x.stroke(); if (i % 10 === 0) x.fillText(i || 60, 90 * sin(a), -90 * cos(a)); }
    x.save(); x.translate(0, -40); x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 25, 0, 7); x.stroke(); x.strokeStyle = '#a3261a'; this.zeiger(x, sek / 60 / 30 * 2 * PI, 21, 4); x.restore(); x.lineCap = 'round'; this.zeiger(x, sek / 60 * 2 * PI, 104, 5, 24); x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); L.t.needsUpdate = true;
  }
  wanduhr(stunde) {                                               // Stunde als Dezimalzahl
    const L = this.wu, x = L.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#f7f2e4'; x.fillRect(0, 0, 320, 320); x.translate(160, 160); x.strokeStyle = x.fillStyle = '#1b1a18'; x.lineCap = 'butt'; x.font = '600 40px Georgia,"Times New Roman",serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 60; i++) { const a = i * PI / 30; x.lineWidth = i % 5 ? 2.5 : 7; x.beginPath(); x.moveTo(150 * sin(a), -150 * cos(a)); x.lineTo((i % 5 ? 142 : 134) * sin(a), -(i % 5 ? 142 : 134) * cos(a)); x.stroke(); if (i % 5 === 0) x.fillText(i / 5 || 12, 110 * sin(a), -110 * cos(a) + 2); }
    x.lineCap = 'round'; this.zeiger(x, stunde / 12 * 2 * PI, 74, 13, 14); this.zeiger(x, stunde % 1 * 2 * PI, 122, 8, 18); x.beginPath(); x.arc(0, 0, 11, 0, 7); x.fill(); L.t.needsUpdate = true;
  }
  kalender(tag, sofort) {                                         // Tag im Dezember 1938; das alte Blatt fliegt weg
    if (tag === this.tag) return; const male = (m, d) => { const { x, t } = m.userData.L; x.fillStyle = '#fbf6e8'; x.fillRect(0, 0, 270, 300); x.textAlign = 'center'; x.fillStyle = '#2a2622'; x.font = '600 32px Georgia,"Times New Roman",serif'; x.fillText('Dezember 1938', 135, 44); x.fillStyle = TAG[(d + 3) % 7] === 'Sonntag' ? '#a8261b' : '#1d1a17'; x.font = '700 168px Georgia,"Times New Roman",serif'; x.fillText(d, 135, 212); x.font = '600 36px Georgia,"Times New Roman",serif'; x.fillText(TAG[(d + 3) % 7], 135, 272); t.needsUpdate = true; };
    if (this.tag !== undefined && !sofort) { male(this.blatt[1], this.tag); this.riss = 0; this.blatt[1].visible = true; } this.tag = tag; male(this.blatt[0], tag);
  }
  schreibe(zeilen, kopf = 'Messungen') {                                              // letzte Messungen im Laborbuch: [Text, …]
    const { x, t } = this.hf; x.fillStyle = '#f6f0df'; x.fillRect(0, 0, 512, 720); x.strokeStyle = '#a9bccb'; x.lineWidth = 1.5; for (let y = 110; y < 710; y += 50) { x.beginPath(); x.moveTo(24, y); x.lineTo(500, y); x.stroke(); } x.fillStyle = '#22304f'; x.font = 'italic 600 34px Georgia,"Times New Roman",serif'; x.fillText(kopf, 34, 60); x.font = 'italic 400 34px Georgia,"Times New Roman",serif'; zeilen.slice(-12).forEach((z, i) => { x.textAlign = 'left'; x.fillText(z[0], 34, 100 + i * 50); x.fillText(z[1], 270, 100 + i * 50); x.textAlign = 'right'; x.fillText(z[2], 480, 100 + i * 50); x.textAlign = 'left'; }); t.needsUpdate = true;
  }
  licht_(h) {                                                     // Helligkeit nach der Uhrzeit: Sonnenaufgang 8:11, Untergang 15:53 (Berlin, 17. Dezember)
    const k = (a, b) => max(0, min(1, (h - a) / (b - a))); this.n = 1 - glatt(k(7.7, 9.0)) * (1 - glatt(k(15.3, 16.6)));
  }
  // ---------- Blick ----------
  auf3(p) { const d = p.clone().sub(AUGE); return { a: atan2(d.x, -d.z) / G, b: atan2(d.y, hypot(d.x, d.z)) / G, d: d.length() }; }
  blick(p, halb, sofort, weit) { const o = this.auf3(p); this.richte(o.a, o.b, atan(halb / o.d) / G, sofort, weit); }   // p in die Mitte der freien Fläche, halb = halbe Breite in m
  richte(a, b, f, sofort, weit = 1.9, voll = .92) { const { w, h } = this.soll || this.frei; if (w > h * voll) f = atan(tan(f * G) * min(weit, w / (h * voll))) / G; this.ziel = { a, b, f }; if (sofort) this.sicht = { ...this.ziel }; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; this.r.setPixelRatio(min(2, devicePixelRatio || 1)); this.r.setSize(w, h, false); this.cam.aspect = w / h; }
  bild(p) { const q = p.clone().project(this.cam); return { x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h, da: q.z < 1 }; }
  bereit() { return this.boote.every(g => g.userData.k === (g.userData.i === this.wahl ? 1 : 0)); }
  schritt(dt, folge) {
    const k = 1 - exp(-dt * (folge || 3.6)), s = this.sicht, z = this.ziel; s.a += (z.a - s.a) * k; s.b += (z.b - s.b) * k; s.f += (z.f - s.f) * k;
    // Schiffchen: vom Brett anheben, vor das Fach, hineinschieben. Das nächste wartet, bis das Fach frei ist.
    for (const g of this.boote) { const u = g.userData, frei = this.boote.every(o => o === g || o.userData.k < .5), soll = u.i === this.wahl && frei ? 1 : u.i === this.wahl ? 0 : 0, v = dt * 1.15 * this.eile; u.k += max(-v, min(v, soll - u.k)); const a = brett(u.i); if (u.k < .62) { const q = glatt(u.k / .62); g.position.lerpVectors(a, vorFach, q); g.position.y += .055 * sin(PI * q); } else g.position.lerpVectors(vorFach, imFach, glatt((u.k - .62) / .38)); }
    this.auf += ((this.offen ? 1 : 0) - this.auf) * (1 - exp(-dt * 7)); this.deckel.setRotationFromAxisAngle(this.achse, this.auf * 7.4 * G); this.dz.visible = this.auf < .02;
    // Tag und Nacht
    const n = this.n; for (const m of this.lagen) m.material.uniforms.n.value = n; if (this.tischN) this.tischN.material.uniforms.deck.value = n; if (this.deckN) this.deckN.material.uniforms.deck.value = n;
    this.vorn.environment = this.umwelt[n > .5 ? 1 : 0]; this.vorn.environmentIntensity = n > .5 ? .5 + .9 * (n - .5) : 1.05 - .9 * n; this.licht.intensity = 1.5 * (1 - n) + 1.35 * n; this.licht.color.setRGB(1, .95 - .19 * n, .88 - .40 * n);
    const h = 1 - .42 * n; for (const m of this.leucht) m.material.color.setRGB(h * .97, h * (.96 - .06 * n), h * (.93 - .20 * n));
    if (this.riss < 1) { this.riss = min(1, this.riss + dt * 1.5 * this.eile); const m = this.blatt[1], q = this.riss; m.rotation.x = -q * q * 1.9; m.position.y = KAL[1] + .125 + .12 * q - .9 * max(0, q - .35) ** 2; m.position.z = -(WAND - .035) + .5 * q * q; m.position.x = KAL[0] + .18 * q * q; m.material.opacity = 1 - max(0, q - .55) / .45; if (q === 1) m.visible = false; }
    if (this.tropf) this.tropfen.schritt(dt);
  }
  male() {
    const r = this.r, { w, h, frei, cam } = this, s = this.sicht, d = this.dreh, L_ = this.lupe;
    r.setScissorTest(false); r.setViewport(0, 0, w, h);
    if (this.tropf) { r.clear(); this.tropfen.male(r, w, h, frei); if (this.tropf >= 1) return; }
    // Die Grenzen gelten nur fürs Herauszoomen: Der Blick aus dem Museumsraum kommt unverändert an (nachmessen: ../../newton-zimmer/test/sprung.cjs)
    const halb = min(max(60, s.f), max(1.2, s.f / d.z)), hoch = f => 2 * atan(h * tan(f * G) / frei.w) / G, px = frei.w / 2 / tan(halb * G); cam.fov = min(max(110, hoch(s.f)), hoch(halb)); cam.setViewOffset(w, h, w / 2 - (frei.x + frei.w / 2), h / 2 - (frei.y + frei.h / 2), w, h);
    cam.rotation.set(max(-88, min(88, s.b + d.b)) * G, -(s.a + d.a) * G, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); r.clear();
    if (L_) {
      r.setViewport(L_.x, h - L_.y - L_.d, L_.d, L_.d); r.setScissor(L_.x, h - L_.y - L_.d, L_.d, L_.d); r.setScissorTest(true); r.render(this.hinten, this.lup); r.render(this.vorn, this.lup); r.clearDepth(); r.setScissorTest(false); r.setViewport(0, 0, w, h);
      this.mk.scale.set(L_.d / w, L_.d / h, 1); this.mk.position.set((L_.x + L_.d / 2) / w * 2 - 1, 1 - (L_.y + L_.d / 2) / h * 2, -.0005); r.render(this.maske, this.mcam);
    }
    r.render(this.hinten, cam); r.render(this.vorn, cam);
  }
}
export const ORT = { tisch: V(A + .035, 1.02, TZ + .02), block: V(A, BY, TZ + .10), fach: V(A, BY - BT / 2, TZ + .016), zahlort: V(A + .075, 1.022, TZ), zahl: V(A + .165, 1.094, TZ + .058), uhr: V(UHR[0], WAND, UHR[1]), kal: V(KAL[0], WAND, KAL[1]), wand: V(-.33, WAND, 2.38), heft: V(-.535, 1.005, TZ + .015), boot: i => brett(i), rohr: V(A, BY, TZ + .077), stopp: V(A - .165, 1.075, TZ + .03) };
