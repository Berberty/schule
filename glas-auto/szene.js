// Das Auto im Studio (three.js): Hülle aus koerper.js, Bauteile aus teile.js, Glas und Hervorheben aus versuch-stil/glas.js, dazu Kamera, Fahrt und der Weg der Energie.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, leinwand, einpassen, aufsBild, punkt } from './buehne.js';
import { Glaeser, versatz } from './glas.js';
import { MASS as M } from './koerper.js';
import { WASSER } from './teile.js';
import { wagen } from './wagen.js';
import { teileliste } from './zusammenbau.js';
import { blechTeil } from './zerlege.js';
import { NULL, ort } from './form.js';
import { Haut } from './haut.js';
import { Huelle } from './huelle.js';
import { Vorgaenge, wand } from './vorgang.js';
import { studioFuer } from './studio.js';
const { sin, cos, min, max, abs, PI, exp } = Math, G = PI / 180, GR = 2.2, BODEN = -1.6, V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k);
export const NUR = { benzin: ['tank', 'motor', 'getriebe', 'wellenvorn', 'kat', 'auspuff'], elektro: ['laden', 'akku', 'elektronik', 'emotor', 'wellenhinten'] };

// Wege der Energie in Metern, jeder Punkt läuft vom Anfang zum Ende
const RAD = (von, x) => [1, -1].map(s => [...von, [x, M.rad, s * .72]]), ZUR = [[-1.62, .80, 1.45], [-1.62, .80, .95], [-1.62, .77, .83], [-1.66, .66, .74], [-1.70, .50, .52], [-1.74, .43, .30]];
const QUER = s => [[.16, .56, s * .93], [-.1, .53, s * .87], [-.30, .50, s * .82], [-.33, .30, s * .79], [-.36, .325, s * .70], [-.36, .325, 0], [-.36, .325, -s * .70], [-.33, .30, -s * .79]];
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
  luft: { farbe: '#bfe6ff', wege: [-.28, 0, .28].map(z => [[3.2, .50, z * 1.15], [2.5, .52, z * 1.1], [2.2, .50, z], [1.99, .44, z * .9], [1.84, .42, z * .8]]) },
  wind: { farbe: '#dff1ff', wege: [-.5, 0, .5].map(z => [[3.5, .62, z], [2.75, .74, z], [2.35, .90, z], [1.6, 1.0, z], [1.05, 1.06, z], [.78, 1.26, z * .95], [.42, 1.47, z * .9], [-.2, 1.56, z * .9], [-.8, 1.54, z * .9], [-1.3, 1.40, z * .9], [-1.75, 1.14, z * .95], [-2.35, 1.04, z], [-3.4, .98, z]]).concat([1, -1].map(s => [[3.5, .62, s * .55], [2.7, .64, s * .78], [2.2, .68, s * .98], [1.3, .74, s * 1.05], [0, .78, s * 1.03], [-1.3, .78, s * 1.03], [-2.3, .76, s * .96], [-3.4, .74, s * .80]])) },
  blick: { farbe: '#fff3b0', wege: [[[-4.6, .98, -1.95], [-2, 1.05, -1.42], [.50, 1.10, -.955], [.60, 1.112, -.94], [.598, 1.115, -.91], [.50, 1.12, -.84], [.1, 1.18, -.49], [-.07, 1.21, -.38]]] },
  durch: { farbe: '#fff3b0', wege: [[[-4.6, 1.22, .1], [-2.4, 1.22, -.05], [-1.3, 1.22, -.16], [-.07, 1.21, -.38]]] },
  spritz: { farbe: '#a8d4ff', wege: [M.vorn, M.hinten].flatMap(x => [1, -1].map(s => [[x - .05, .02, s * .80], [x - .26, .10, s * .81], [x - .37, .30, s * .82], [x - .30, .56, s * .82], [x - .02, .70, s * .82], [x + .20, .64, s * .82]])) },
  querR: { farbe: '#ff9a3c', wege: [QUER(1)] }, querL: { farbe: '#ff9a3c', wege: [QUER(-1)] },
  dach: { farbe: '#ff9a3c', wege: [1, -1].flatMap(s => [[[.30, 1.44, s * .1], [.28, 1.42, s * .45], [.55, 1.30, s * .60], [.97, .84, s * .72], [.98, .62, s * .76], [.98, .28, s * .78]], [[-.36, 1.47, s * .1], [-.36, 1.43, s * .48], [-.335, 1.0, s * .70], [-.33, .78, s * .785], [-.33, .28, s * .80]], [[-.95, 1.44, s * .1], [-1.0, 1.40, s * .45], [-1.30, .92, s * .72], [-1.15, .62, s * .70], [-.98, .28, s * .78]]]) },
  blickR: { farbe: '#fff3b0', wege: [[[-4.6, .98, 1.95], [-2, 1.05, 1.42], [.50, 1.10, .955], [.60, 1.112, .94], [.595, 1.115, .90], [.40, 1.13, .50], [.1, 1.17, .0], [-.07, 1.21, -.38]]] },
  licht: { farbe: '#ffe07a', wege: [[[1.80, .66, -.56], [1.95, .74, -.62], [2.23, .715, -.655]], [[1.80, .66, -.56], [1.72, .74, -.3], [1.72, .74, .3], [1.95, .74, .62], [2.23, .715, .655]]] },
};
// Form des schwarzen Autos (form.js): biegt einen Punkt aus den Bauplänen an seinen Platz
const FORM = { w: Object.fromEntries(Object.entries(NULL).map(([n, v]) => [n, v / 100])), Z: [], R: [0, 0, 0, 0] }, biegen = (p, starr = false) => ort(p, FORM.w, FORM.Z, FORM.R, starr), STARR = ['raeder', 'bremsen'];
const k01 = (a, b, x) => { const k = klemm((x - a) / (b - a)); return k * k * (3 - 2 * k); };

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv), s = this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 200); r.shadowMap.autoUpdate = false; r.toneMappingExposure = 1.05; studioFuer(r, s); s.environmentIntensity = 1;
    cv.addEventListener('webglcontextrestored', () => { studioFuer(r, s); dispatchEvent(new Event('resize')); });
    const bg = s.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .75); v.addColorStop(0, '#2a4168'); v.addColorStop(.5, '#13213d'); v.addColorStop(1, '#070c18'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); bg.colorSpace = T.SRGBColorSpace;
    const l = new T.SpotLight('#fff4e6', 1500, 60, 26 * G, .8, 2); l.position.set(6, 18, 9); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 40; l.shadow.bias = -.0006; l.shadow.normalBias = .03; const b = new T.DirectionalLight('#8db8ff', .9); b.position.set(-8, 7, -9); s.add(l, l.target, b);
    const auto = this.auto = new T.Group(); auto.scale.setScalar(GR); auto.position.y = BODEN; s.add(auto); this.gl = new Glaeser(); this.gruppen = {};
    // Das ganze Auto, jeder Körper mit Nummer, Name und Weg
    const L = teileliste(), H = this.haut = new Haut(GR, BODEN), { B, st, bleche: K, stoff, gruppen } = wagen(L.marke, { alles: true }); this.L = L; this.TEILE = L.TEILE; this.GRUPPEN = L.GRUPPEN; this.beweg = B.beweg;
    const nimm = (id, g, n, o) => { g.traverse(e => { if (e.isMesh) e.userData.roh = e.material; }); auto.add(g); this.gruppen[n] = g; this.gl.teil(id, g, { huelle: o.huelle }); this.gl.teile.get(id).u.uDran ||= { value: 0 }; g.traverse(e => { if (e.isMesh) { H.ziehe(e, o); e.castShadow = e.castShadow || !!o.huelle; e.receiveShadow = true; } }); };
    for (const n in K) { const g = new T.Group(), e = new T.Mesh(K[n], stoff(n)), P = K[n].attributes.position, mi = i => { const a = i - i % 3, q = { x: 0, y: 0, z: 0 }; for (let j = a; j < a + 3; j++) { q.x += P.getX(j) / 3; q.y += P.getY(j) / 3; q.z += P.getZ(j) / 3; } return q; }; g.add(e); g.updateMatrixWorld(true); L.wege(e, i => L.merke({ ...blechTeil(n, mi(i)), blech: true }), false); nimm('huelle', g, n, { huelle: true, falte: n === 'radhaus' ? 0 : 31 }); if (n === 'fuge') e.castShadow = false; }
    for (const [n, g] of gruppen) { const starr = STARR.includes(n), an = n.startsWith('an_'); g.updateMatrixWorld(true); g.traverse(e => { if (!e.isMesh) return; const a = e.geometry.attributes.teil; if (a) { const q = a.array; L.wege(e, i => q[i], starr); } else { const nr = L.marke(e, g); L.wege(e, () => nr, starr); } }); nimm(an ? 'huelle' : n, g, n, { huelle: an, art: starr ? 1 : n === 'mensch' ? 2 : 0, falte: an || ['kuehler', 'bordnetz'].includes(n) ? 31 : n === 'knautsch' ? 62 : 0 }); }
    for (const q of H.netze) { const a = q.netz.geometry.attributes.aTeil.array, l = q.netz.userData.nr = new Set(a); for (const n of l) (this.TEILE[n].netze ||= []).push(q.netz); } H.tabelle(this.TEILE); this.vermesse(); this.huelle = new Huelle(this, biegen);
    for (const t of ['getriebe', 'bremsen']) for (const n of this.gl.teile.get(t).netze) { let q = n; while (q && q !== this.gruppen[t]) { if (q === B.beweg.hebel || Object.values(B.beweg.pedale).includes(q)) n.userData.klein = true; q = q.parent; } }
    this.vor = new Vorgaenge(B.beweg); this.uD = H.u.uD; H.u.uVor.value = this.vorn - 2.445; this.wand = wand(auto); this.gruppen.mensch.visible = false;
    this.balken = new T.Mesh(new T.CylinderGeometry(.075, .075, 1.96, 32, 1, false, 0, PI).rotateZ(PI / 2).rotateY(PI / 2), new T.MeshStandardMaterial({ color: '#8f9bb0', roughness: .8 })); this.balken.scale.set(1.5, 1, 1); this.balken.visible = false; auto.add(this.balken);
    // Boden mit Fahrbahnstreifen, die nur beim Fahren zu sehen sind
    const rund = new T.CanvasTexture(leinwand(256, 256, g => { const v = g.createRadialGradient(128, 128, 20, 128, 128, 127); v.addColorStop(0, '#fff'); v.addColorStop(.45, '#999'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); })), boden = new T.Mesh(new T.CircleGeometry(15, 64).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#1b2536', roughness: .42, metalness: .2, transparent: true, alphaMap: rund })); boden.position.y = BODEN - .003; boden.receiveShadow = true; boden.renderOrder = -2; s.add(boden);
    const streif = this.streif = new T.CanvasTexture(leinwand(256, 256, g => { g.fillStyle = '#fff'; g.fillRect(20, 40, 130, 9); g.fillRect(20, 207, 130, 9); })); streif.wrapS = T.RepeatWrapping; streif.repeat.set(5, 1); streif.anisotropy = 8; this.bahn = new T.Mesh(new T.PlaneGeometry(26, 9).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: streif, alphaMap: rund, transparent: true, opacity: 0, depthWrite: false })); this.bahn.position.y = BODEN + .004; this.bahn.renderOrder = -1; s.add(this.bahn);
    // Leuchtpunkte für die Energie
    this.fluss = {}; for (const n in WEGE) { const w = WEGE[n], k = w.wege.map(q => new T.CatmullRomCurve3(q.map(e => V(...biegen(e))), false, 'centripetal')), je = k.map(c => max(7, Math.round(c.getLength() / (n === 'wind' ? .11 : n === 'spritz' ? .07 : .17)))), g = new T.BufferGeometry(); for (const c of k) c.arcLengthDivisions = 300; g.setAttribute('position', new T.BufferAttribute(new Float32Array(je.reduce((a, c) => a + c) * 3), 3)); const pt = new T.Points(g, new T.PointsMaterial({ map: punkt(), color: w.farbe, size: .34, transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: n === 'abgas' || n === 'giftig' ? T.NormalBlending : T.AdditiveBlending, toneMapped: false })); pt.renderOrder = 9; pt.frustumCulled = false; auto.add(pt); this.fluss[n] = { k, je, pt, t: 0 }; }
    this.dreh = { a: 0, b: 0, z: 1, weg: V() };      // weg: mit zwei Fingern verschoben
    this.jetzt = null; this.art = 'benzin'; this.offen = this.soll = 0; this.ebene = 0; this.schau = null; this.einzeln = false; this.fahrt = false; this.tempo = 0; this.weg = 0; this.sack = 0; this.zeit = 0; this.matt = 0; this.kette = []; this.schatten = 2; this.stelleArt('benzin');
  }
  stelleArt(a) { this.art = a; for (const n in NUR) for (const t of NUR[n]) this.gruppen[t].traverse(o => { o.visible = n === a; }); this.schatten = 2; this.beweg.zelle.visible = false; }
  // Kasten jedes Teils am fertigen Auto (ohne Weg), daraus folgen Kamera und Wandabstand
  vermesse() {
    this.vorn = -9; this.hinten = 9; for (const t of this.TEILE) { const a = [9, 9, 9], b = [-9, -9, -9]; for (const p of t.orte) { const q = biegen(p, t.starr); for (let i = 0; i < 3; i++) { a[i] = min(a[i], q[i]); b[i] = max(b[i], q[i]); } } t.kasten = [a, b]; t.mitte = a.map((v, i) => (v + b[i]) / 2); t.elektro = NUR.elektro.includes(t.g); t.benziner = NUR.benzin.includes(t.g); if (/^an[sh]/.test(t.key)) { this.vorn = max(this.vorn, b[0]); this.hinten = min(this.hinten, a[0]); } if (t.key === 'frontscheibe0') t.punkte = t.orte; t.orte = { length: a[0] < 9 ? 1 : 0 }; }
  }
  // Nur diese Teile zeigen, null: alle
  zeigeNur(nrs) { this.nur = nrs && new Set(nrs); for (const t of this.TEILE) this.haut.sichtbar(t.nr, !this.nur || this.nur.has(t.nr)); this.haut.neu(); this.zielK = null; this.schatten = 2; }
  da(t) { return !(this.nur && !this.nur.has(t.nr)) && t.orte.length > 0 && !!t.name && !t.fuge && !(this.art === 'benzin' ? t.elektro : t.benziner); }
  // Weg eines Teils bei der Öffnung u, e: 0 Laie, 1 Experte. Dieselbe Rechnung wie weg() in form.js
  wegVon(t, u, e = this.ebene) { const q = t.stufe < .5 ? k01(0, .26, u) : t.stufe < 1.5 ? k01(.14, .50, u) : k01(.38, .78, u), z = e * k01(.68, 1, u); return [0, 1, 2].map(i => (e ? t.weg : t.roh)[i] * q + t.einzel[i] * z); }
  umriss(teile, u) { const b = new T.Box3(), v = V(); for (const t of teile) { const w = this.wegVon(t, u); for (const k of t.kasten) b.expandByPoint(v.set(k[0] + w[0], k[1] + w[1] + this.hochVon(u), k[2] + w[2])); } b.min.multiplyScalar(GR); b.max.multiplyScalar(GR); return b.translate(V(0, BODEN, 0)); }
  hochVon(u) { return .92 * k01(0, .5, u); }
  feld(b) { return new T.Box3().setFromPoints([V(b[0], b[1], b[2]), V(b[3], b[4], b[5])].map(p => p.multiplyScalar(GR).add(V(0, BODEN, 0)))); }
  // Teile, auf die die Kamera schaut
  ziel(wahl) {
    const schau = this.schau, u = this.soll, alle = () => this.TEILE.filter(t => this.da(t)); if (this.crash != null && this.klar) { const b = ({ knautsch: [.95, .05, -.75, 3.1, 1.1, .75], zelle: [-1.6, .1, -.8, 2.9, 1.5, .8] }[wahl] || [-.62, .22, -.62, 1.2, 1.42, .62]).slice(); for (const n of schau || []) { const k = this.TEILE[n].kasten; for (let i = 0; i < 3; i++) { b[i] = min(b[i], k[0][i]); b[i + 3] = max(b[i + 3], k[1][i]); } } return this.feld(b); }
    if (this.crash != null) { const box = new T.Box3(...(wahl === 'gurte' || wahl === 'airbags' ? [V(-.55, .21, -.64), V(1.9, 1.42, .64)] : [V(-.6, 0, -.9), V(3.0, 1.46, .9)])); box.min.multiplyScalar(GR); box.max.multiplyScalar(GR); return box.translate(V(0, BODEN, 0)); }
    if (this.bild && !u) { return this.feld(this.bild); }
    if (schau && schau.length) { const b = this.umriss(schau.map(n => this.TEILE[n]), u), h = b.getSize(V()), m = b.getCenter(V()), g = max(h.x, h.y, h.z), r = max(g * .5 * (this.eng || 1.25), this.platz ? this.platz * GR : klemm(g * 1.6, .11 * GR, .30 * GR)); h.multiplyScalar(.5).max(V(r * .8, r * .62, r * .8)); return b.set(m.clone().sub(h), m.add(h)); }
    const k = u + '' + this.ebene + this.art + (wahl || ''); if (this.zielK !== k) { this.zielK = k; this.zielB = this.umriss(wahl && !u && this.TEILE.some(t => t.g === wahl) ? this.TEILE.filter(t => t.g === wahl && this.da(t) && !/pedal/.test(t.name)) : alle(), u); if (wahl === 'akku' && !u) this.zielB.max.y = max(this.zielB.max.y, BODEN + .98 * GR); } return this.zielB.clone();
  }
  blick(wahl, seite, dt, sofort) {
    const box = this.ziel(wahl), m = box.getCenter(V()).add(this.dreh.weg), h = box.getSize(V()).multiplyScalar(.5), a = seite.a * G + this.dreh.a, b = klemm(seite.b * G + this.dreh.b, -.02, 1.45), re = V(cos(a), 0, -sin(a)), ob = V(-sin(a) * sin(b), cos(b), -cos(a) * sin(b)), breit = q => 2 * (abs(q.x) * h.x + abs(q.y) * h.y + abs(q.z) * h.z), tief = abs(sin(a) * h.x) + abs(cos(a) * h.z), rand = this.bild && !this.soll ? 1.04 : this.schau ? 1.28 : wahl ? 1.28 : this.soll > .5 ? this.nur ? 1.12 : .86 : 1.02 + .012 * tief;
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
    this.zeit += dt; this.gl.schritt(dt); if (!this.gl.glasZiel && this.gl.g < .6) for (const n of this.gl.teile.get('huelle').netze) if (!this.gl.wahl && n.userData.roh.opacity >= .5) n.material.depthWrite = true; this.matt += ((z.kette ? 1 : 0) - this.matt) * (1 - exp(-dt * 4));      // Beim Fahren treten nur die Teile hervor, durch die gerade Energie fließt
    if (z.kette) this.kette = z.kette; if (this.matt > .004) for (const t of this.gl.teile.values()) if (!t.huelle && !this.kette.includes(t.id)) { t.u.uBlass.value = max(t.u.uBlass.value, this.matt); for (const n of t.netze) n.material.depthWrite = false; } const H = this.haut, o0 = this.offen; { const v = dt * (this.fahrt ? .36 : 2.6), d = this.soll - o0; this.offen = abs(d) <= v ? this.soll : o0 + Math.sign(d) * v; if (this.offen === this.soll) this.fahrt = false; }
    { const e = H.u.uEbene, d = this.ebene - e.value; if (d) { e.value = abs(d) < .01 ? this.ebene : e.value + d * (1 - exp(-dt * 6)); this.schatten = 2; } } H.u.uOffen.value = this.offen; H.u.uHoch.value = this.hochVon(this.offen); if (o0 !== this.offen || this.schatten > 0) { this.r.shadowMap.needsUpdate = true; this.schatten--; }
    // Ein einzelnes Teil in seiner Baugruppe: Der Rest der Gruppe wird blass
    { const e = this.einzeln && !this.offen ? .8 : 0, r = H.u.uRest; r.value += (e - r.value) * (1 - exp(-dt * 6)); if (r.value < .005) r.value = 0; for (const t of this.gl.teile.values()) { const d = t.id === this.gl.wahl; t.u.uDran.value = d ? 1 : 0; if (d && (r.value > .02 || e)) { t.u.uLeucht.value *= 1 - r.value / .8; for (const n of t.netze) n.material.depthWrite = false; } } }
    { const F = H.u.uFern, e = this.klar && !this.offen ? .5 : 0; F.value += (e - F.value) * (1 - exp(-dt * 5)); if (F.value < .005) F.value = 0; }
    // Glas wirft kaum Schatten: Beim Umschalten einmal neu rechnen
    const fest = this.gl.g < .5; if (fest !== this.festVorher) { this.festVorher = fest; for (const n of this.gl.teile.get('huelle').netze) n.castShadow = fest; this.r.shadowMap.needsUpdate = true; }
    this.weg += this.tempo * dt; const w = -this.weg / M.rad, lenk = z.lenken * .42; for (const q of this.beweg.raeder) { q.dreh.rotation.z = w; if (q.vorn) q.halter.rotation.y = lenk; } this.beweg.lenkrad.rotation.x = z.lenken * -1.9;
    this.vor.schritt(dt, { ...z, tempo: this.tempo, art: this.art }); this.balken.visible = this.vor.balken != null; if (this.balken.visible) { this.balken.position.x = biegen([this.vor.balken, M.rad, .8], true)[0]; this.r.shadowMap.needsUpdate = true; }
    if (this.crash != null) this.crash += dt; const c = this.crash, prall = this.vor.aufprall(c, this.uD, this.wand); if (c != null && this.uD.value !== this.uAlt) { this.uAlt = this.uD.value; this.r.shadowMap.needsUpdate = true; } for (const n of ['motor', 'getriebe']) this.gruppen[n].position.x = -.15 * this.uD.value; if (c != null) this.wand.position.x += this.vorn - 2.445; this.gruppen.mensch.visible = !!(z.schutz || z.mensch); if (this.puppe !== !!this.hell) { this.puppe = !!this.hell; this.gruppen.mensch.traverse(e => { if (e.isMesh && e.userData.roh.name === 'haut') e.material.color.set(this.puppe ? '#aebdd4' : e.userData.roh.color); }); } this.huelle.schritt(dt, z.huelle, z.seit, z.hinten || z.huelle === 'heck', z.wahl === 'bordnetz', this.huelle.seite, this.huelle.quer);
    this.pr = (this.pr || 0) + ((c != null && !this.klar ? 1 : 0) - (this.pr || 0)) * (1 - exp(-dt * 5)); const hu = this.gl.teile.get('huelle').u; if (this.pr > .01) { hu.uGlas.value = min(hu.uGlas.value, 1 - .8 * this.pr); hu.uBlass.value *= 1 - this.pr; for (const n of ['airbags', 'gurte', 'innen', 'lenkung', 'raeder', 'motor', 'zelle', 'knautsch']) { const t = this.gl.teile.get(n); t.u.uBlass.value *= 1 - this.pr; if (this.pr > .9) for (const q of t.netze) q.material.depthWrite = !q.userData.fluessig; } if (this.pr > .9) for (const q of this.gl.teile.get('huelle').netze) q.material.depthWrite = true; } if (z.schutz || z.mensch) { const t = this.gl.teile.get('mensch'); t.u.uBlass.value = 0; for (const q of t.netze) q.material.depthWrite = true; }
    for (const n of ['tuerR', 'fensterVR', 'rahmenSR', 'an_tuerR']) this.gruppen[n].visible = c == null;      // Tür auf unserer Seite weg, damit man hineinsieht
    this.sack = c != null ? prall : this.sack * exp(-dt * 5); for (const g of this.beweg.sack) { const k = this.sack; g.visible = k > .02; if (g.userData.vorhang) { const a = z.huelle === 'seite' && Math.sign(g.position.z) === this.huelle.seite ? 1 : 0, v = g.userData.auf = (g.userData.auf || 0) + ((this.huelle.druck && a ? 1 : 0) - (g.userData.auf || 0)) * (1 - exp(-dt * 9)); g.visible = v > .02; g.scale.y = max(.02, v); } else g.scale.setScalar(max(.02, k)); }
    this.streif.offset.x = (this.weg * GR / (26 / 5)) % 1; this.bahn.material.opacity = .5 * klemm(this.tempo / 1.2);
    for (const n in this.fluss) { const f = this.fluss[n], an = z.fluss[n] || 0, m = f.pt.material; m.opacity += (abs(an) * (n === 'abgas' || n === 'giftig' ? .9 : 1) - m.opacity) * (1 - exp(-dt * 5)); f.pt.visible = m.opacity > .01; if (!f.pt.visible) continue; f.t += dt * an * (n === 'dose' || n === 'wechsel' ? 1.5 * cos(this.zeit * 5) : n === 'wind' ? 1.5 : n === 'spritz' || n === 'blick' || n === 'blickR' || n === 'durch' ? .9 : .55); const a = f.pt.geometry.attributes.position; let i = 0; f.k.forEach((c, q) => { const l = c.getLength(), je = f.je[q]; for (let e = 0; e < je; e++) { const u = ((e / je + f.t / l) % 1 + 1) % 1, p = c.getPointAt(u); a.setXYZ(i++, p.x, p.y, p.z); } }); a.needsUpdate = true; m.size = ({ heiss: .13, kalt: .13, wind: .055, luft: .08, spritz: .07, blick: .08, blickR: .08, durch: .08 }[n] || .115) * this.jetzt.w; }
  }
  groesse(w, h, F) {
    this.F = F;
    const d = min(2, devicePixelRatio || 1); if (this.w !== w || this.h !== h || this.d !== d) { this.w = w; this.h = h; this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); }
    const j = this.jetzt, e = einpassen({ w, h, frei: F, mitte: j.m, breite: j.w, hoehe: j.h, a: j.a, b: j.b }); this.k.aspect = w / h; this.k.position.copy(e.ort); if (this.k.position.y < BODEN + .3) this.k.position.y = BODEN + .3; this.k.lookAt(j.m); this.k.setViewOffset(w, h, -e.x, -e.y, w, h); this.k.updateProjectionMatrix(); this.k.updateMatrixWorld();
  }
  ort(x, y, z) { return aufsBild(this.auto.localToWorld(V(...biegen([x, y, z]))), this.k, this.w, this.h); }
  // Welches Teil liegt unter dem Finger? Zeichnet 15 mal 15 Punkte mit Nummern statt Farben und nimmt den nächsten. nurInnen: Die gläserne Hülle zählt nicht
  greif(x, y, nurInnen) {
    const r = this.r, k = this.k, N = 15, z = this.griff ||= new T.WebGLRenderTarget(N, N), p = this.griffP ||= new Uint8Array(N * N * 4), bg = this.s.background, v = { ...k.view }, weg = [], an = []; this.s.background = null; this.s.traverse(o => { if ((o.isMesh || o.isPoints || o.isSprite) && o.visible && !o.userData.nr) { o.visible = false; weg.push(o); } });
    for (const q of this.haut.netze) { q.echt = q.netz.material; q.netz.material = q.nummer; if (nurInnen && this.gl.teile.get('huelle').netze.includes(q.netz) && q.netz.visible) { q.netz.visible = false; an.push(q.netz); } }
    k.setViewOffset(this.w, this.h, v.offsetX + x - N / 2, v.offsetY + y - N / 2, N, N); k.updateProjectionMatrix(); const sch = r.shadowMap.needsUpdate; r.setRenderTarget(z); r.setClearColor(0, 0); r.clear(); r.shadowMap.needsUpdate = false; r.render(this.s, k); r.readRenderTargetPixels(z, 0, 0, N, N, p); r.setRenderTarget(null); r.shadowMap.needsUpdate = sch;
    for (const q of this.haut.netze) q.netz.material = q.echt; for (const o of [...weg, ...an]) o.visible = true; this.s.background = bg; k.setViewOffset(v.fullWidth, v.fullHeight, v.offsetX, v.offsetY, v.width, v.height); k.updateProjectionMatrix();
    let best = 99, nr = null; for (let i = 0; i < N * N; i++) { const n = p[i * 4] + 256 * p[i * 4 + 1]; if (!n) continue; const d = Math.hypot(i % N - 7, (i / N | 0) - 7); if (d < best) { best = d; nr = n - 1; } } return nr;
  }
  // Teile hervorholen: nrs undurchsichtig, gold davon mit goldenem Rand
  hebe(nrs, gold = nrs) { for (const n of this.gehoben || []) this.haut.kennung(n, 0); this.gehoben = nrs; for (const n of nrs) this.haut.kennung(n, gold.includes(n) ? 2 : 1); this.haut.neu(); { const k = nrs.length === 1 && this.TEILE[nrs[0]].kasten, d = k ? k[0].map((v, i) => k[1][i] - v).sort((a, b) => b - a)[1] : 1; this.haut.u.uStark.value = .1 + .5 * (1 - k01(.06, .5, d)); } this.haut.kern(nrs); this.r.shadowMap.needsUpdate = true; }
  // Wie viele Bildpunkte ein Meter am Auto in der Bildmitte misst
  proMeter() { const k = this.k, m = this.jetzt.m, q = V(1, 0, 0).applyQuaternion(k.quaternion).multiplyScalar(GR * .1), a = aufsBild(m.clone(), k, this.w, this.h), b = aufsBild(m.clone().add(q), k, this.w, this.h); return Math.hypot(b.x - a.x, b.y - a.y) * 10; }
  male() { this.r.render(this.s, this.k); }
}
