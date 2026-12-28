// Das Auto im Studio (three.js): Hülle aus koerper.js, Bauteile aus teile.js, Glas und Hervorheben aus versuch-stil/glas.js, dazu Kamera, Fahrt und der Weg der Energie.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, leinwand, einpassen, aufsBild, punkt } from './buehne.js';
import { Glaeser, versatz } from './glas.js';
import { karosserie, MASS as M } from './koerper.js';
import { bauteile, WASSER } from './teile.js';
import { Vorgaenge, faltbar, wand } from './vorgang.js';
import { studioFuer } from './studio.js';
const { sin, cos, min, max, abs, PI, exp } = Math, G = PI / 180, GR = 2.2, BODEN = -1.6, V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k);
export const NUR = { benzin: ['tank', 'motor', 'getriebe', 'wellenvorn', 'kat', 'auspuff'], elektro: ['laden', 'akku', 'elektronik', 'emotor', 'wellenhinten'] };

// Wege der Energie in Metern, jeder Punkt läuft vom Anfang zum Ende
const RAD = (von, x) => [1, -1].map(s => [...von, [x, M.rad, s * .72]]), ZUR = [[-1.62, .80, 1.45], [-1.62, .80, .95], [-1.62, .77, .83], [-1.66, .66, .74], [-1.70, .50, .52], [-1.74, .43, .30]];
const WEGE = {
  benzin: { farbe: '#ffa24a', wege: [[[-.76, .32, .36], [-.56, .27, .36], [-.3, .205, .34], [.9, .205, .34], [1.18, .33, .40], [1.40, .66, .37], [1.52, .715, .34], [1.56, .62, .25]]] },
  giftig: { farbe: '#d4e24a', wege: [.012, .298].map(z => [[1.55, .63, z], [1.478, .650, z], [1.40, .665, z], [1.30, .645, .155 + (z - .155) * .5], [1.22, .575, .14], [1.185, .44, .125]]) },
  abgas: { farbe: '#e3e9f2', wege: [[[1.16, .38, .12], [1.13, .27, .12], [1.08, .215, .08], [.9, .20, 0], [-.35, .20, 0], [-.62, .19, .02], [-1.05, .19, .12], [-1.36, .22, .30], [-1.66, .30, .10], [-1.80, .31, .34], [-2.10, .285, .46], [-2.72, .27, .46]]] },
  kraftB: { farbe: '#ffffff', wege: RAD([[1.56, .375, .30], [1.56, .375, -.20], [1.455, .43, -.24], [1.40, .345, -.12]], M.vorn) },
  strom: { farbe: '#a8f0ff', wege: [-.5, 0, .5].map(z => [[.7, .29, z], [-.4, .29, z * .7], [-.92, .33, .02], [-1.12, .55, .02], [-1.36, .56, .08]]) },
  wechsel: { farbe: '#ffe07a', wege: [0, 1, 2].map(i => [[-1.36, .56, .08], [-1.50 + i * .05, .53, .25], [-1.50 + i * .05, .53, .30], [-1.46 + i * .05, .46, .30], [-1.42 + i * .03, .42, .27], [-1.36, .355, .16]]) },
  dose: { farbe: '#ffe07a', wege: [ZUR] },
  laden: { farbe: '#a8f0ff', wege: [[[-1.74, .43, .28], [-1.60, .42, .28], [-1.52, .36, .40], [-1.2, .30, .42], [-.92, .27, .40], [-.3, .29, .35], [.6, .29, .3]]] },
  kraftE: { farbe: '#ffffff', wege: RAD([[-1.36, .355, .16], [-1.24, .36, -.12], [-1.34, .345, -.14]], M.hinten) },
  heiss: { farbe: '#ff5a3c', wege: [[[1.58, .62, .10], ...WASSER.heiss, [1.955, .52, -.30], [1.955, .46, .0]]] },
  kalt: { farbe: '#4aa8ff', wege: [[[1.955, .40, .0], [1.955, .33, .30], ...WASSER.kalt, [1.58, .45, .15]]] },
  licht: { farbe: '#ffe07a', wege: [[[1.80, .66, -.56], [1.95, .74, -.62], [2.23, .715, -.655]], [[1.80, .66, -.56], [1.72, .74, -.3], [1.72, .74, .3], [1.95, .74, .62], [2.23, .715, .655]]] },
};
// Auseinandergezogen: wohin jedes Teil rückt (Meter)
const WEIT = { dach: [0, .95, 0], scheibe: [0, .95, 0], haube: [.35, .75, 0], klappe: [-.75, .25, 0], tuerR: [0, .1, .95], tuerL: [0, .1, -.95], tuerhellR: [0, .1, .95], tuerhellL: [0, .1, -.95], chrom: [0, .95, 0], fensterR: [0, .1, .95], fensterL: [0, .1, -.95], zelle: [0, .48, 0], airbags: [0, .30, 0], innen: [0, .20, 0], lenkung: [.10, .20, 0], motor: [.35, .42, .12], getriebe: [.35, .32, -.42], kuehler: [.62, .05, 0], bordnetz: [.55, .30, -.25], knautsch: [0, 0, 0], tank: [0, -.02, 0], akku: [0, -.02, 0], kat: [0, .10, 0], mensch: [0, 0, 0], elektronik: [-.35, .45, 0], emotor: [-.45, .12, 0], laden: [-.55, .30, .45], blech: [0, 0, 0] };

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv), s = this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 200); r.shadowMap.autoUpdate = false; r.toneMappingExposure = 1.05; studioFuer(r, s); s.environmentIntensity = 1;
    cv.addEventListener('webglcontextrestored', () => { studioFuer(r, s); dispatchEvent(new Event('resize')); });
    const bg = s.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .75); v.addColorStop(0, '#2a4168'); v.addColorStop(.5, '#13213d'); v.addColorStop(1, '#070c18'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); bg.colorSpace = T.SRGBColorSpace;
    const l = new T.SpotLight('#fff4e6', 1500, 60, 26 * G, .8, 2); l.position.set(6, 18, 9); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 40; l.shadow.bias = -.0006; l.shadow.normalBias = .03; const b = new T.DirectionalLight('#8db8ff', .9); b.position.set(-8, 7, -9); s.add(l, l.target, b);
    const auto = this.auto = new T.Group(); auto.scale.setScalar(GR); auto.position.y = BODEN; s.add(auto); this.gl = new Glaeser(); this.gruppen = {};
    // Hülle
    const B = bauteile(), st = B.st, p = o => new T.MeshPhysicalMaterial({ side: T.DoubleSide, ...o }), zwei = q => { const c = q.clone(); c.side = T.DoubleSide; return c; }, lack = zwei(st.lack), schwarz = p({ color: '#0a0d12', roughness: .45 }), scheibe = p({ color: '#0b1119', roughness: .04, metalness: .3 });
    const stoff = { scheibe, fensterR: scheibe, fensterL: scheibe, schwarz, gitter: schwarz, fuge: p({ color: '#04060a', roughness: .7 }), radhaus: schwarz, chrom: zwei(st.chrom), };
    const K = karosserie(); for (const n in K) { const g = new T.Group(), m = new T.Mesh(K[n], stoff[n] || lack); m.castShadow = n !== 'fuge'; m.receiveShadow = true; g.add(m); if (B.anbau[n]) g.add(B.anbau[n]); auto.add(g); this.gruppen[n] = g; this.gl.teil('huelle', g, { huelle: true }); }
    this.beweg = B.beweg; for (const n in B.teile) { auto.add(B.teile[n]); this.gruppen[n] = B.teile[n]; this.gl.teil(n, B.teile[n]); } for (const t of ['getriebe', 'bremsen']) for (const n of this.gl.teile.get(t).netze) { let q = n; while (q && q !== this.gruppen[t]) { if (q === B.beweg.hebel || Object.values(B.beweg.pedale).includes(q)) n.userData.klein = true; q = q.parent; } }
    this.vor = new Vorgaenge(B.beweg); this.uD = { value: 0 }; const huelle = this.gl.teile.get('huelle').netze; faltbar([...huelle, ...['kuehler', 'bordnetz'].flatMap(n => this.gl.teile.get(n).netze)], this.uD, GR, BODEN, 31); faltbar(this.gl.teile.get('knautsch').netze, this.uD, GR, BODEN, 62); this.wand = wand(auto); this.gruppen.mensch.visible = false;
    this.birnen = huelle.map(n => n.material).filter((q, i, l) => l.indexOf(q) === i && q.emissiveIntensity === .22); this.balken = new T.Mesh(new T.CylinderGeometry(.075, .075, 1.96, 32, 1, false, 0, PI).rotateZ(PI / 2).rotateY(PI / 2), new T.MeshStandardMaterial({ color: '#ffc52e', roughness: .5 })); this.balken.scale.set(1.5, 1, 1); this.balken.visible = false; auto.add(this.balken);
    // Boden mit Fahrbahnstreifen, die nur beim Fahren zu sehen sind
    const rund = new T.CanvasTexture(leinwand(256, 256, g => { const v = g.createRadialGradient(128, 128, 20, 128, 128, 127); v.addColorStop(0, '#fff'); v.addColorStop(.45, '#999'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); })), boden = new T.Mesh(new T.CircleGeometry(15, 64).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#1b2536', roughness: .42, metalness: .2, transparent: true, alphaMap: rund })); boden.position.y = BODEN - .003; boden.receiveShadow = true; boden.renderOrder = -2; s.add(boden);
    const streif = this.streif = new T.CanvasTexture(leinwand(256, 256, g => { g.fillStyle = '#fff'; g.fillRect(20, 40, 130, 9); g.fillRect(20, 207, 130, 9); })); streif.wrapS = T.RepeatWrapping; streif.repeat.set(5, 1); streif.anisotropy = 8; this.bahn = new T.Mesh(new T.PlaneGeometry(26, 9).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: streif, alphaMap: rund, transparent: true, opacity: 0, depthWrite: false })); this.bahn.position.y = BODEN + .004; this.bahn.renderOrder = -1; s.add(this.bahn);
    // Leuchtpunkte für die Energie
    this.fluss = {}; for (const n in WEGE) { const w = WEGE[n], k = w.wege.map(q => new T.CatmullRomCurve3(q.map(e => V(...e)), false, 'centripetal')), je = k.map(c => max(7, Math.round(c.getLength() / .17))), g = new T.BufferGeometry(); for (const c of k) c.arcLengthDivisions = 300; g.setAttribute('position', new T.BufferAttribute(new Float32Array(je.reduce((a, c) => a + c) * 3), 3)); const pt = new T.Points(g, new T.PointsMaterial({ map: punkt(), color: w.farbe, size: .34, transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: n === 'abgas' || n === 'giftig' ? T.NormalBlending : T.AdditiveBlending, toneMapped: false })); pt.renderOrder = 9; pt.frustumCulled = false; auto.add(pt); this.fluss[n] = { k, je, pt, t: 0 }; }
    this.dreh = { a: 0, b: 0, z: 1, weg: V() };      // weg: mit zwei Fingern verschoben
    this.jetzt = null; this.art = 'benzin'; this.offen = 0; this.zerlegt = false; this.tempo = 0; this.weg = 0; this.sack = 0; this.zeit = 0; this.matt = 0; this.kette = []; this.schatten = 2; this.stelleArt('benzin');
  }
  stelleArt(a) { this.art = a; for (const n in NUR) for (const t of NUR[n]) this.gruppen[t].traverse(o => { o.visible = n === a; }); this.schatten = 2; this.beweg.zelle.visible = false; }
  // Teil und Umriss, auf den die Kamera schaut
  ziel(wahl) {
    const box = new T.Box3(); if (wahl) { for (const n of this.gl.teile.get(wahl).netze) if (!n.userData.klein) box.expandByObject(n); if (wahl === 'akku') box.max.y = max(box.max.y, BODEN + 1.02 * GR); if (this.crash != null) box.set(...(wahl === 'gurte' || wahl === 'airbags' ? [V(-.45, .25, -.6), V(1.75, 1.45, .6)] : [V(-.6, 0, -.85), V(2.75, 1.5, .85)])), box.min.multiplyScalar(GR), box.max.multiplyScalar(GR), box.translate(V(0, BODEN, 0)); } else { const o = glatt(this.zerlegt ? 1 : 0); box.set(V(-2.56 - .45 * o, .0, -.93 - .75 * o).multiplyScalar(GR), V(2.46 + .40 * o, 1.54 + .95 * o, .93 + .75 * o).multiplyScalar(GR)); box.translate(V(0, BODEN, 0)); } return box;
  }
  blick(wahl, seite, dt, sofort) {
    const box = this.ziel(wahl), m = box.getCenter(V()).add(this.dreh.weg), h = box.getSize(V()).multiplyScalar(.5), a = seite.a * G + this.dreh.a, b = klemm(seite.b * G + this.dreh.b, -.02, 1.45), re = V(cos(a), 0, -sin(a)), ob = V(-sin(a) * sin(b), cos(b), -cos(a) * sin(b)), breit = q => 2 * (abs(q.x) * h.x + abs(q.y) * h.y + abs(q.z) * h.z), tief = abs(sin(a) * h.x) + abs(cos(a) * h.z), rand = wahl ? 1.28 : 1.02 + .012 * tief;
    const z = { m, a, b, w: max(wahl ? 1.7 : 0, breit(re)) * rand / this.dreh.z, h: max(wahl ? 1.15 : 0, breit(ob)) * rand / this.dreh.z }, j = this.jetzt; if (!j || sofort) { this.jetzt = z; return; }
    const k = 1 - exp(-dt * 3.2), f = 1 - exp(-dt * 14), dreht = this.zieht; j.m.lerp(z.m, k); j.w += (z.w - j.w) * (dreht ? f : k); j.h += (z.h - j.h) * (dreht ? f : k); j.a += (z.a - j.a) * (dreht ? f : k); j.b += (z.b - j.b) * (dreht ? f : k);
  }
  gerade() { this.dreh.z = 1; this.dreh.weg.set(0, 0, 0); }
  // Verschieben und Zoomen folgen den Fingern sofort. Der Blickpunkt bleibt am Auto, damit man es nicht verliert
  schieb(wahl, x, y) {
    const j = this.jetzt, F = this.F, W = this.dreh.weg, alt = W.clone(), m = this.ziel(wahl).getCenter(V()), weit = einpassen({ w: this.w, h: this.h, frei: F, mitte: V(), breite: j.w, hoehe: j.h, a: j.a, b: j.b }).ort.length();
    W.add(versatz(this.k, weit, x, y, this.h)).add(m); this.ziel(null).clampPoint(W, W).sub(m); j.m.add(W).sub(alt);
  }
  zoome(wahl, f, x, y) {
    const D = this.dreh, F = this.F, j = this.jetzt, z = klemm(D.z * f, .7, wahl ? 5 : 4), q = z / D.z; D.z = z; j.w /= q; j.h /= q; this.schieb(wahl, (x - F.x - F.w / 2) * (1 - q), (y - F.y - F.h / 2) * (1 - q));
  }
  schritt(dt, z) {
    this.zeit += dt; this.gl.schritt(dt); this.matt += ((z.kette ? 1 : 0) - this.matt) * (1 - exp(-dt * 4));      // Beim Fahren treten nur die Teile hervor, durch die gerade Energie fließt
    if (z.kette) this.kette = z.kette; if (this.matt > .004) for (const t of this.gl.teile.values()) if (!t.huelle && !this.kette.includes(t.id)) { t.u.uBlass.value = max(t.u.uBlass.value, this.matt); for (const n of t.netze) n.material.depthWrite = false; } const o0 = this.offen; this.offen += ((this.zerlegt ? 1 : 0) - this.offen) * (1 - exp(-dt * 4)); if (abs(this.offen - (this.zerlegt ? 1 : 0)) < .002) this.offen = this.zerlegt ? 1 : 0;
    if (o0 !== this.offen || this.schatten > 0) { for (const n in this.gruppen) { const w = WEIT[n]; if (w) this.gruppen[n].position.set(w[0], w[1], w[2]).multiplyScalar(this.offen); } this.r.shadowMap.needsUpdate = true; this.schatten--; }
    // Glas wirft kaum Schatten: Beim Umschalten einmal neu rechnen
    const fest = this.gl.g < .5; if (fest !== this.festVorher) { this.festVorher = fest; for (const n of this.gl.teile.get('huelle').netze) n.castShadow = fest; this.r.shadowMap.needsUpdate = true; }
    this.weg += this.tempo * dt; const w = -this.weg / M.rad, lenk = z.lenken * .42; for (const q of this.beweg.raeder) { q.dreh.rotation.z = w; if (q.vorn) q.halter.rotation.y = lenk; } this.beweg.lenkrad.rotation.x = z.lenken * -1.9;
    this.vor.schritt(dt, { ...z, tempo: this.tempo, art: this.art }); this.balken.visible = this.vor.balken != null; if (this.balken.visible) { this.balken.position.x = this.vor.balken; this.r.shadowMap.needsUpdate = true; }
    if (this.crash != null) this.crash += dt; const c = this.crash, prall = this.vor.aufprall(c, this.uD, this.wand); if (c != null && this.uD.value !== this.uAlt) { this.uAlt = this.uD.value; this.r.shadowMap.needsUpdate = true; } for (const n of ['motor', 'getriebe']) this.gruppen[n].position.x = (WEIT[n][0] * this.offen) - .15 * this.uD.value; this.gruppen.mensch.visible = !!z.schutz;
    this.pr = (this.pr || 0) + ((c != null ? 1 : 0) - (this.pr || 0)) * (1 - exp(-dt * 5)); const hu = this.gl.teile.get('huelle').u; if (this.pr > .01) { hu.uGlas.value = min(hu.uGlas.value, 1 - .8 * this.pr); hu.uBlass.value *= 1 - this.pr; for (const n of ['airbags', 'gurte', 'innen', 'lenkung', 'raeder', 'motor', 'zelle', 'knautsch']) { const t = this.gl.teile.get(n); t.u.uBlass.value *= 1 - this.pr; if (this.pr > .9) for (const q of t.netze) q.material.depthWrite = !q.userData.fluessig; } if (this.pr > .9) for (const q of this.gl.teile.get('huelle').netze) q.material.depthWrite = true; } if (z.schutz) { const t = this.gl.teile.get('mensch'); t.u.uBlass.value = 0; for (const q of t.netze) q.material.depthWrite = true; }
    for (const n of ['tuerR', 'tuerhellR', 'fensterR']) this.gruppen[n].visible = c == null;      // Tür auf unserer Seite weg, damit man hineinsieht
    this.sack = c != null ? prall : this.sack * exp(-dt * 5); for (const g of this.beweg.sack) { const k = this.sack; g.visible = k > .02; if (g.userData.vorhang) g.visible = false; else g.scale.setScalar(max(.02, k)); }
    for (const q of this.birnen) q.emissiveIntensity += ((z.wahl === 'bordnetz' ? 3.2 : .22) - q.emissiveIntensity) * (1 - exp(-dt * 3));
    this.streif.offset.x = (this.weg * GR / (26 / 5)) % 1; this.bahn.material.opacity = .5 * klemm(this.tempo / 1.2);
    for (const n in this.fluss) { const f = this.fluss[n], an = z.fluss[n] || 0, m = f.pt.material; m.opacity += (abs(an) * (n === 'abgas' || n === 'giftig' ? .9 : 1) - m.opacity) * (1 - exp(-dt * 5)); f.pt.visible = m.opacity > .01; if (!f.pt.visible) continue; f.t += dt * an * (n === 'dose' || n === 'wechsel' ? 1.5 * cos(this.zeit * 5) : .55); const a = f.pt.geometry.attributes.position; let i = 0; f.k.forEach((c, q) => { const l = c.getLength(), je = f.je[q]; for (let e = 0; e < je; e++) { const u = ((e / je + f.t / l) % 1 + 1) % 1, p = c.getPointAt(u); a.setXYZ(i++, p.x, p.y, p.z); } }); a.needsUpdate = true; m.size = (n === 'heiss' || n === 'kalt' ? .13 : .115) * this.jetzt.w; }
  }
  groesse(w, h, F) {
    this.F = F;
    const d = min(2, devicePixelRatio || 1); if (this.w !== w || this.h !== h || this.d !== d) { this.w = w; this.h = h; this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); }
    const j = this.jetzt, e = einpassen({ w, h, frei: F, mitte: j.m, breite: j.w, hoehe: j.h, a: j.a, b: j.b }); this.k.aspect = w / h; this.k.position.copy(e.ort); if (this.k.position.y < BODEN + .3) this.k.position.y = BODEN + .3; this.k.lookAt(j.m); this.k.setViewOffset(w, h, -e.x, -e.y, w, h); this.k.updateProjectionMatrix(); this.k.updateMatrixWorld();
  }
  ort(x, y, z) { return aufsBild(this.auto.localToWorld(V(x, y, z)), this.k, this.w, this.h); }
  male() { this.r.render(this.s, this.k); }
}
