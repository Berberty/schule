// Das Bild: ein Stück Erbgut (DNA-Doppelhelix) und die Genschere (Cas9) im echten Größenverhältnis. Ein Nanometer ist eine Einheit.
// Die Schere entsteht als eine einzige weiche Oberfläche aus mehreren Lappen (wie in Strukturbildern), mit einer Rinne, in der die DNA liegt.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, einpassen, aufsBild, stoffe, punkt, leinwand } from './buehne.js';
import * as G from './genetik.js';
const { sin, cos, min, max, abs, PI, exp, sqrt, floor, hypot, random } = Math, RAD = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z);
const klemm = (x, a, b) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k), misch = (a, b, k) => a + (b - a) * k, stufe = (a, b, x) => glatt(klemm((x - a) / (b - a), 0, 1));

const HELIX = .9, WINDUNG = G.PRO_WINDUNG * G.STEIG, VERSATZ = 143 * RAD;        // Versatz der beiden Stränge: daher die breite und die schmale Furche der echten DNA
const platzVon = (i, strang) => { const w = i * 2 * PI / G.PRO_WINDUNG + (strang < 0 ? VERSATZ : 0); return V(i * G.STEIG, HELIX * cos(w), HELIX * sin(w)); };

// ---------- Werkstoffe ----------
// Ein Schnitt teilt das ganze Bild: Alles rechts davon rückt ein Stück weg. Das rechnet die Grafikkarte, damit auch Rohre und Sprossen in einem Stück bleiben.
function schnittfaehig(m) {
  m.onBeforeCompile = s => {
    s.uniforms.uSchnitt = m.userData.u.schnitt; s.uniforms.uLuecke = m.userData.u.luecke;
    s.vertexShader = 'uniform float uSchnitt;uniform float uLuecke;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n float xw = (instanceMatrix * vec4(position,1.0)).x;\n#else\n float xw = transformed.x;\n#endif\n if (xw > uSchnitt) transformed.x += uLuecke;');
  };
  m.customProgramCacheKey = () => 'schnitt'; return m;
}
const UNI = { schnitt: { value: 1e9 }, luecke: { value: 0 } };

function werkstoffe() {
  const dna = new T.MeshPhysicalMaterial({ color: '#dfe7f5', metalness: .05, roughness: .22, clearcoat: .9, clearcoatRoughness: .18, envMapIntensity: 1.25 });
  const base = f => new T.MeshPhysicalMaterial({ color: f, metalness: 0, roughness: .34, clearcoat: .55, envMapIntensity: .9 });
  const o = {
    ruecken: dna, spross: base('#8ea4cf'), pam: base('#ffc52e'), treffer: base('#7ff0a8'), vorlage: base('#9fd0ff'),
    rna: new T.MeshPhysicalMaterial({ color: '#9fd0ff', metalness: 0, roughness: .3, clearcoat: 1, emissive: '#1b3f6d', emissiveIntensity: .6, envMapIntensity: 1.4 }),
    schere: new T.MeshPhysicalMaterial({ color: '#b9c6de', metalness: 0, roughness: .62, clearcoat: .35, clearcoatRoughness: .55, sheen: .7, sheenColor: '#9fc0ff', sheenRoughness: .6, envMapIntensity: .85 }),
    klinge1: new T.MeshPhysicalMaterial({ color: '#9fb6e6', metalness: .05, roughness: .4, clearcoat: .8, envMapIntensity: 1.2 }),
    klinge2: new T.MeshPhysicalMaterial({ color: '#c6b0e0', metalness: .05, roughness: .4, clearcoat: .8, envMapIntensity: 1.2 }),
  };
  for (const n in o) { o[n].userData.u = UNI; if (n !== 'schere' && n !== 'klinge1' && n !== 'klinge2') schnittfaehig(o[n]); }
  return o;
}

// ---------- Weiche Oberfläche aus Lappen (Metaballs), mit ausgespartem Kanal für die DNA ----------
// f(x) > 1 heißt „innen“. Jeder Lappen ist eine weiche Kugel, der Kanal zieht davon ab, damit die Rinne entsteht.
const knubbel = (x, y, z) => sin(1.5 * x + 1.3) * sin(1.3 * y + .7) * sin(1.6 * z + 2.1) + .5 * sin(2.9 * x + .4) * sin(2.7 * y + 2.2) * sin(3.1 * z);      // feine Unebenheit, damit die Oberfläche nicht wie Plastik wirkt
function oberflaeche(lappen, kanal, stufen = 5, rau = .05) {
  const g = new T.IcosahedronGeometry(1, stufen), p = g.attributes.position, mitte = V(), d = V(), x = V(), q = V();
  for (const l of lappen) mitte.addScaledVector(l.p, 1 / lappen.length);
  const feld = (X, Y, Z) => {
    let s = 0; for (const l of lappen) { const dx = X - l.p.x, dy = Y - l.p.y, dz = Z - l.p.z, r2 = (dx * dx + dy * dy + dz * dz) / (l.r * l.r); s += l.g * exp(-2.2 * r2); }
    if (kanal) { const dy = Y - kanal.y, dz = Z - kanal.z, r2 = (dy * dy + dz * dz) / (kanal.r * kanal.r), dx = X - kanal.x; s -= kanal.g * exp(-2.2 * r2) * exp(-.5 * dx * dx / (kanal.l * kanal.l)); }
    return s + rau * knubbel(X, Y, Z);
  };
  const nor = new Float32Array(p.count * 3), h = .015;
  for (let i = 0; i < p.count; i++) {
    d.fromBufferAttribute(p, i).normalize(); let a = .05, b = 14;
    for (let k = 0; k < 26; k++) { const m = (a + b) / 2; if (feld(mitte.x + d.x * m, mitte.y + d.y * m, mitte.z + d.z * m) > 1) a = m; else b = m; }
    x.copy(mitte).addScaledVector(d, a); p.setXYZ(i, x.x, x.y, x.z);
    // Die Normale ist der Anstieg des Feldes: so wird die Oberfläche glatt und nicht facettiert
    q.set(feld(x.x + h, x.y, x.z) - feld(x.x - h, x.y, x.z), feld(x.x, x.y + h, x.z) - feld(x.x, x.y - h, x.z), feld(x.x, x.y, x.z + h) - feld(x.x, x.y, x.z - h)).normalize().multiplyScalar(-1);
    nor[3 * i] = q.x; nor[3 * i + 1] = q.y; nor[3 * i + 2] = q.z;
  }
  g.setAttribute('normal', new T.BufferAttribute(nor, 3)); return g;
}

// Die Schere als Kugelmodell: So zeichnet man große Moleküle, jede Kugel steht für eine Gruppe von Atomen. Nur die äußere Schale wird gebaut, innen sieht man nichts.
function perlen(lappen, kanal, stoff, { gitter = .42, kugel = .40, rau = .06 } = {}) {
  const feld = (X, Y, Z) => {
    let s = 0; for (const l of lappen) { const dx = X - l.p.x, dy = Y - l.p.y, dz = Z - l.p.z; s += l.g * exp(-2.2 * (dx * dx + dy * dy + dz * dz) / (l.r * l.r)); }
    if (kanal) { const dy = Y - kanal.y, dz = Z - kanal.z, dx = X - kanal.x; s -= kanal.g * exp(-2.2 * (dy * dy + dz * dz) / (kanal.r * kanal.r)) * exp(-.5 * dx * dx / (kanal.l * kanal.l)); }
    return s + rau * knubbel(X, Y, Z);
  };
  let a = V(1e9, 1e9, 1e9), b = V(-1e9, -1e9, -1e9); for (const l of lappen) { a.min(l.p.clone().subScalar(l.r * 1.6)); b.max(l.p.clone().addScalar(l.r * 1.6)); }
  const orte = [], innen = (x, y, z) => feld(x, y, z) > 1;
  for (let x = a.x; x <= b.x; x += gitter) for (let y = a.y; y <= b.y; y += gitter) for (let z = a.z; z <= b.z; z += gitter) {
    if (!innen(x, y, z)) continue;
    let rand = false; for (const [dx, dy, dz] of [[gitter, 0, 0], [-gitter, 0, 0], [0, gitter, 0], [0, -gitter, 0], [0, 0, gitter], [0, 0, -gitter]]) if (!innen(x + dx, y + dy, z + dz)) { rand = true; break; }
    if (rand) orte.push([x, y, z]);
  }
  const m = new T.InstancedMesh(new T.IcosahedronGeometry(kugel, 2), stoff, orte.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
  const M = new T.Matrix4(), f = new T.Color(); let i = 0;
  for (const [x, y, z] of orte) { const w = .88 + .24 * (knubbel(x * 2.3, y * 2.1, z * 2.7) * .5 + .5), g = .9 + .22 * ((x * 7919 + y * 104729 + z * 1299709) % 1 + 1) % 1; M.makeScale(g, g, g); M.setPosition(x + .13 * sin(x * 9.1 + z), y + .13 * sin(y * 8.3 + x), z + .13 * sin(z * 7.7 + y)); m.setMatrixAt(i, M); m.setColorAt(i, f.copy(stoff.color).multiplyScalar(w)); i++; }
  m.instanceColor.needsUpdate = true; return m;
}

// ---------- Die Szene ----------
export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); const s = this.s = new T.Scene(); licht(r, s); this.st = { ...stoffe(), ...werkstoffe() };
    this.k = new T.PerspectiveCamera(30, 1, .4, 400); this.dreh = { a: 0, b: 0 }; this.lauf = []; this.zeit = 0; this.wach = true;
    // Das gemeinsame Licht ist auf ein Gerät von 10 Einheiten gebaut. Hier ist die Bühne 80 Nanometer lang, darum wandern Strahler und Nebel mit dem Blick mit.
    this.spot = s.children.find(o => o.isSpotLight); this.spot.distance = 0; this.spot.angle = 42 * RAD; this.spot.intensity = 900; this.spot.shadow.camera.far = 120;
    this.kante = s.children.find(o => o.isDirectionalLight); this.kante.intensity = 1.5; s.children.find(o => o.isHemisphereLight).intensity = 1.9; s.environmentIntensity = 1.5;
    this.s.fog = new T.Fog('#0b0806', 40, 150);
    this.erb = G.erbgut(); this.pam = G.pamStellen(this.erb.oben); this.luecke = 0; this.schnittX = 1e9;
    this.baueDNA(); this.baueSchere(); this.blickZiel = { m: V(this.x(this.erb.ziel + 8), 0, 0), b: 24, h: 11 }; this.blickNun = { ...this.blickZiel, m: this.blickZiel.m.clone() };
    this.setzeSchere(this.erb.ziel + 26, 1, 5.5); this.offen = 0; this.schnitt = 0;
  }
  x(i) { return i * G.STEIG; }
  posMitte(i) { return V(this.x(i), 0, 0); }
  netz(g, m, o = this.s) { const e = new T.Mesh(g, m); e.castShadow = e.receiveShadow = true; o.add(e); return e; }

  // Erbgut: zwei Rückgrat-Bänder als Rohre, dazwischen für jedes Basenpaar eine Sprosse aus zwei Hälften
  baueDNA() {
    const n = this.erb.oben.length, D = this.dna = new T.Group(); this.s.add(D);
    for (const strang of [1, -1]) {
      const p = []; for (let i = -1; i <= n; i += .25) p.push(platzVon(i, strang));
      this.netz(new T.TubeGeometry(new T.CatmullRomCurve3(p), p.length, .26, 14), this.st.ruecken, D);
    }
    const halb = platzVon(0, 1).distanceTo(platzVon(0, -1)) / 2, geo = new T.CylinderGeometry(.19, .19, halb - .03, 14, 1, false); geo.rotateZ(-PI / 2); geo.translate(halb / 2, 0, 0);
    this.sprossen = []; const M = new T.Matrix4(), Q = new T.Quaternion(), achse = V(1, 0, 0);
    for (const strang of [1, -1]) {
      const m = new T.InstancedMesh(geo, this.st.spross, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; D.add(m); this.sprossen.push(m);
      for (let i = 0; i < n; i++) { const a = platzVon(i, strang), b = platzVon(i, -strang); Q.setFromUnitVectors(achse, b.clone().sub(a).normalize()); M.compose(a, Q, V(1, 1, 1)); m.setMatrixAt(i, M); m.setColorAt(i, new T.Color('#8ea4cf')); }
      m.instanceColor.needsUpdate = true;
    }
    this.farbeAlle(); this.sichtbar = { von: 0, bis: n };
  }
  farbe(i, strang, f) { const m = this.sprossen[strang === 1 ? 0 : 1]; m.setColorAt(i, new T.Color(f)); m.instanceColor.needsUpdate = true; }
  farbeAlle() { const n = this.erb.oben.length; for (let i = 0; i < n; i++) for (const s of [1, -1]) this.farbe(i, s, '#8ea4cf'); }
  // Die zwei G des PAM leuchten auf, solange die Schere dort prüft
  zeigePam(stelle, an) { if (!stelle) return; const i = stelle.i, s = stelle.strang; for (const k of s === 1 ? [i + 1, i + 2] : [i, i + 1]) { this.farbe(k, 1, an ? '#ffc52e' : '#8ea4cf'); this.farbe(k, -1, an ? '#ffc52e' : '#8ea4cf'); } }
  zeigeTreffer(stelle, wieviel) { const v = stelle.vor; for (let k = 0; k < 20; k++) { const an = k < wieviel * 20; this.farbe(v + (stelle.strang === 1 ? 19 - k : k), 1, an ? '#7ff0a8' : '#8ea4cf'); this.farbe(v + (stelle.strang === 1 ? 19 - k : k), -1, an ? '#7ff0a8' : '#8ea4cf'); } }

  // Die Schere: zwei große Lappen, dazwischen die Rinne für die DNA, dazu die beiden schneidenden Teile und das Leitstück
  baueSchere() {
    const S = this.sch = new T.Group(); this.s.add(S);
    const lappen = [                                                             // grobe Form nach Strukturaufnahmen von Cas9: ein großer Erkennungslappen oben, zwei Arme, die die DNA von hinten umfassen, vorn bleibt sie offen sichtbar
      { p: V(-1.2, 2.6, -.5), r: 3.2, g: 1.5 }, { p: V(1.9, 2.3, -.7), r: 2.8, g: 1.35 }, { p: V(.1, 3.9, .4), r: 2.0, g: .95 },
      { p: V(.2, .3, -2.5), r: 2.4, g: 1.2 }, { p: V(-2.6, -1.3, 1.4), r: 1.8, g: 1.05 }, { p: V(2.5, -1.4, 1.3), r: 1.8, g: 1.05 }, { p: V(-2.4, 1.4, 1.9), r: 1.5, g: .9 }, { p: V(2.3, 1.3, 1.8), r: 1.5, g: .9 },
      { p: V(0, -2.7, -.7), r: 2.1, g: 1.1 },
    ];
    S.add(perlen(lappen, { x: 0, y: 0, z: .2, r: 1.5, g: 2.0, l: 8 }, this.st.schere));
    const k1 = perlen([{ p: V(0, 0, 0), r: .95, g: 1.5 }, { p: V(.6, -.4, .2), r: .7, g: 1.1 }], null, this.st.klinge1, { gitter: .42, kugel: .38, rau: .04 }); k1.position.set(-.6, -1.3, 1.25); S.add(k1);
    const k2 = perlen([{ p: V(0, 0, 0), r: .9, g: 1.5 }, { p: V(-.5, -.3, -.2), r: .7, g: 1.1 }], null, this.st.klinge2, { gitter: .42, kugel: .38, rau: .04 }); k2.position.set(.5, -1.4, -1.25); S.add(k2);
    this.klingen = [k1, k2]; this.klingeRuhe = [k1.position.clone(), k2.position.clone()];
    // Das Leitstück: Es kommt oben aus der Schere und liegt dann 20 Basenpaare lang in der Rinne am Erbgut an.
    const bahn = [V(-5.2, 2.9, -.3), V(-4.4, 2.2, .9), V(-4.0, .9, 1.3), V(-3.6, -.1, 1.15)];
    for (let i = 0; i <= 20; i++) { const u = i / 20; bahn.push(V(misch(-3.4, 3.4, u), -.30 + .06 * sin(u * PI * 3), 1.05)); }
    this.rna = this.netz(new T.TubeGeometry(new T.CatmullRomCurve3(bahn), 160, .17, 10), this.st.rna, S); this.rna.visible = false;
    this.glanz = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: '#ffc52e', transparent: true, blending: T.AdditiveBlending, depthWrite: false })); this.glanz.scale.setScalar(5); this.glanz.visible = false; this.s.add(this.glanz);
  }
  setzeSchere(i, strang = 1, hoehe = 0, dreh = 0) { this.weg = false; const p = platzVon(i, 1); this.sch.position.set(this.x(i), hoehe, 0); this.sch.rotation.set(0, strang === 1 ? 0 : PI, dreh); this.schOrt = { i, hoehe }; }

  // ---------- Bewegungen ----------
  dann(dauer, f, fertig, warte = 0) { const l = { t: -warte, d: dauer, f, fertig }; this.lauf.push(l); return l; }
  leer() { this.lauf.length = 0; }
  // Ein Sprung: Die Schere löst sich, taumelt frei durch die Zelle und landet an der nächsten Stelle mit PAM.
  springe(ziel, dauer, fertig) {
    const von = { x: this.sch.position.x, y: this.sch.position.y }, zu = { x: this.x(ziel.strang === 1 ? ziel.i - 10 : ziel.i - 10), y: 0 }, hoch = 3.2 + random() * 2.5, seit = (random() - .5) * 3;
    this.dann(dauer, k => { const e = glatt(k); this.sch.position.x = misch(von.x, zu.x, e); this.sch.position.y = misch(von.y, zu.y, e) + hoch * sin(PI * k); this.sch.position.z = seit * sin(PI * k); this.sch.rotation.x = .5 * sin(PI * k * 2); this.sch.rotation.y = (ziel.strang === 1 ? 0 : PI) + .7 * sin(PI * k); this.sch.rotation.z = .3 * sin(PI * k * 1.5); }, fertig);
  }
  // An der Stelle: Die Schere greift die zwei G, öffnet die Helix einen Spalt und legt das Leitstück an.
  oeffne(stelle, wieweit, dauer, fertig) { this.zeigePam(stelle, true); this.dann(dauer, k => { this.offen = glatt(k) * wieweit; this.zeigeTreffer(stelle, this.offen); }, fertig); }
  schliesse(stelle, dauer, fertig) { this.dann(dauer, k => { this.offen = (1 - glatt(k)) * this.offen; this.zeigeTreffer(stelle, this.offen); }, () => { this.zeigePam(stelle, false); this.zeigeTreffer(stelle, 0); this.offen = 0; fertig?.(); }); }
  schneide(stelle, dauer, fertig) {
    this.schnittX = this.x(G.schnittstelle(stelle)); UNI.schnitt.value = this.schnittX; const [a, b] = this.klingeRuhe;
    this.dann(dauer, k => { const e = glatt(min(1, k / .45)); this.klingen[0].position.lerpVectors(a, V(a.x, -.35, .45), e); this.klingen[1].position.lerpVectors(b, V(b.x, -.4, -.45), e); if (k > .5) { UNI.luecke.value = this.luecke = 1.5 * glatt((k - .5) / .5); } }, fertig);
  }
  // Nach dem Flicken schwebt die Schere wieder davon, das Leitstück geht mit.
  loesen(dauer) { const p = this.sch.position.clone(); this.dann(dauer, k => { const e = glatt(k); this.sch.position.set(p.x + 1.2 * e, p.y + 3.4 * e, p.z + 1.2 * e); this.sch.rotation.z = .5 * e; }, () => { this.rna.visible = false; this.weg = true; }); }
  heile(dauer, fertig) { const l0 = this.luecke; this.dann(dauer, k => { UNI.luecke.value = this.luecke = l0 * (1 - glatt(k)); const [a, b] = this.klingeRuhe; this.klingen[0].position.lerp(a, .08); this.klingen[1].position.lerp(b, .08); }, () => { UNI.schnitt.value = 1e9; fertig?.(); }); }

  // ---------- Kamera, Schilder, Bild ----------
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; this.neuMessen = true; }
  blickAuf(m, b, h) { this.blickZiel = { m: m.clone(), b, h }; }
  schritt(dt) {
    this.zeit += dt;
    for (const l of this.lauf.slice()) { l.t += dt; if (l.t < 0) continue; const k = min(1, l.t / l.d); l.f(k); if (k >= 1) { this.lauf.splice(this.lauf.indexOf(l), 1); l.fertig?.(); } }
    const z = this.blickZiel, n = this.blickNun, s = min(1, dt * 2.6); n.m.lerp(z.m, s); n.b = misch(n.b, z.b, s); n.h = misch(n.h, z.h, s);
    this.spot.position.set(n.m.x + 14, 22, 18); this.spot.target.position.copy(n.m); this.spot.target.updateMatrixWorld(); this.kante.position.set(n.m.x - 12, 9, -14);
    if (this.rna.visible) this.rna.material.emissiveIntensity = .5 + .18 * sin(this.zeit * 2.2);
  }
  kamera() {
    const f = this.frei || { x: 0, y: 50, w: this.w, h: this.h - 60 }, n = this.blickNun;
    const e = einpassen({ w: this.w, h: this.h, frei: f, mitte: n.m, breite: n.b, hoehe: n.h, a: this.dreh.a - 4 * RAD, b: this.dreh.b + 14 * RAD, winkel: 30 });
    this.k.position.copy(e.ort); this.k.up.set(0, 1, 0); this.k.lookAt(n.m); this.k.setViewOffset(this.w, this.h, -e.x, -e.y, this.w, this.h);
    const d = this.k.position.distanceTo(n.m); this.s.fog.near = d * .75; this.s.fog.far = d * 2.6;
  }
  male() {
    if (!this.w) return; if (this.r.domElement.width !== this.w * devicePixelRatio) this.r.setPixelRatio(min(2, devicePixelRatio)), this.r.setSize(this.w, this.h, false);
    this.k.aspect = this.w / this.h; this.kamera(); this.k.updateProjectionMatrix(); this.r.render(this.s, this.k);
  }
  schilder() {
    const o = {}, p = (v, n) => { const q = aufsBild(v, this.k, this.w, this.h); o[n] = q; };
    if (!this.weg) p(this.sch.position.clone().add(V(1.6, 4.4, 0)), 'Schere (Cas9)');
    p(V(this.blickNun.m.x - this.blickNun.b * .36, -1.9, 1.2), 'Erbgut (DNA)');
    if (this.rna.visible) p(this.sch.position.clone().add(V(-4.6, 1.9, 1.6)), 'Leitstück (RNA)');
    return o;
  }
}
