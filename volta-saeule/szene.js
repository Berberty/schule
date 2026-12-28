// Voltas Säule in Echtzeit (three.js). Eine Einheit sind 1,35 cm: Scheiben von einem Zoll Durchmesser, Fuß und Ring aus Holz, drei Glasstäbe, Schale mit Salzwasser. Rechts das Messgerät von heute.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, stoffe, bauer, dreher, leitung, sockel, punkt, leinwand, einpassen, aufsBild } from './buehne.js';
import { metall } from './physik.js';
const { sin, cos, min, max, abs, PI, exp, sqrt } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a, b) => max(a, min(b, x));
export const DICK = { A: .13, Z: .18, K: .13, N: .16, T: .16 }, OBEN = 10.5, BODEN = -.85;
let saat = 7; const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 200); this.dreh = { a: 0, b: 0 }; this.zeit = 0; this.teile = []; this.fliegt = []; this.puls = 0; this.blick = null; this.spitzeY = this.spitzeZiel = .06; this.anzeige = null; this.wach = true;
    licht(r, this.s); this.stoff(); this.geraet(); this.zeig(0);
  }
  stoff() {
    const st = this.st = stoffe(), tex = (n, f, farbe) => { const t = new T.CanvasTexture(leinwand(n, n, f)); t.wrapS = t.wrapT = T.RepeatWrapping; if (farbe) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    const kratzer = tex(256, (g, w) => { g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, w, w); for (let i = 0; i < 520; i++) { const h = 90 + zufall() * 130 | 0; g.strokeStyle = `rgba(${h},${h},${h},.35)`; g.lineWidth = .4 + zufall(); g.beginPath(); const x = zufall() * w, y = zufall() * w, a = zufall() * 7, l = 6 + zufall() * 46; g.moveTo(x, y); g.lineTo(x + cos(a) * l, y + sin(a) * l); g.stroke(); } });
    const blume = tex(256, (g, w) => { g.fillStyle = '#c3c8cf'; g.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { const x = zufall() * w, y = zufall() * w, r = 8 + zufall() * 22, h = 150 + zufall() * 90 | 0; g.fillStyle = `rgba(${h},${h + 5},${h + 12},.42)`; g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 2 * PI + zufall() * .7, q = r * (.5 + .5 * zufall()); g.lineTo(x + cos(a) * q, y + sin(a) * q); } g.fill(); } }, true);        // matte Zinkhaut
    const faser = nass => tex(256, (g, w) => { g.fillStyle = nass ? '#5f422a' : '#ecd3a6'; g.fillRect(0, 0, w, w); for (let i = 0; i < 1500; i++) { const d = zufall() < .5; g.strokeStyle = d ? 'rgba(40,24,10,.16)' : 'rgba(255,236,200,.13)'; g.lineWidth = .6 + zufall(); const x = zufall() * w, y = zufall() * w, a = zufall() * 7, l = 4 + zufall() * 14; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + cos(a) * l, y + sin(a) * l, x + cos(a + .8) * l * 1.4, y + sin(a + .8) * l * 1.4); g.stroke(); } }, true);
    this.mat = { A: new T.MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: .44, roughnessMap: kratzer }), K: new T.MeshStandardMaterial({ color: '#d5764a', metalness: 1, roughness: .55, roughnessMap: kratzer }), Z: new T.MeshStandardMaterial({ color: '#8793a3', map: blume, metalness: .72, roughness: .56 }), N: new T.MeshPhysicalMaterial({ map: faser(true), roughness: .62, clearcoat: .65, clearcoatRoughness: .3 }), T: new T.MeshStandardMaterial({ map: faser(false), roughness: .95 }) };
    this.glasstab = new T.MeshPhysicalMaterial({ color: '#e6f4ff', roughness: .03, transparent: true, opacity: .26, envMapIntensity: 2, depthWrite: false });
    const maser = tex(512, (g, w) => { g.fillStyle = '#4a2a14'; g.fillRect(0, 0, w, w); for (let i = 0; i < 330; i++) { const y = zufall() * w, d = zufall() < .6; g.strokeStyle = d ? 'rgba(18,8,2,.30)' : 'rgba(150,92,48,.20)'; g.lineWidth = .6 + zufall() * 2.4; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 7 * sin(x * .0123 * 1 + y * .02) + 2 * sin(x * .05 + i)); g.stroke(); } }, true); maser.repeat.set(1.6, 1); this.holz = new T.MeshPhysicalMaterial({ map: maser, roughness: .5, clearcoat: .35, clearcoatRoughness: .35 }); st.holz.map = maser; st.holz.color.set('#8d7a6c'); st.holz.roughness = .6;
    // Scheiben als Drehkörper mit Fase, die Pappe weicher und etwas kleiner („un peu plus petites“)
    const scheibe = (r, d, f) => { const g = dreher([[0, 0], [r - f, 0], [r, f], [r, d - f], [r - f, d], [0, d]], 64); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) * .42 + .5 + p.getY(i), p.getZ(i) * .42 + .5 + p.getY(i) * .7); return g; };
    const pappe = () => { const g = scheibe(.94, .16, .045), p = g.attributes.position, a = zufall() * 6; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), w = Math.atan2(z, x), k = 1 + .012 * sin(3 * w + a) + .010 * sin(7 * w + 2 * a) + .006 * sin(17 * w); p.setX(i, x * k); p.setZ(i, z * k); } g.computeVertexNormals(); return g; };
    const p = [0, 1, 2, 3].map(pappe); this.form = { A: [scheibe(1, .13, .028)], K: [scheibe(1, .13, .028)], Z: [scheibe(.99, .18, .022)], N: p, T: p };
  }
  geraet() {
    const S = this.s, st = this.st, m = this.m = bauer(S), { holz, stahl, dunkel, messing } = st; sockel(m, st, BODEN, 5.6);
    m(dreher([[0, BODEN], [1.85, BODEN], [1.95, BODEN + .08], [1.95, BODEN + .22], [1.85, BODEN + .32], [1.62, BODEN + .38], [1.55, BODEN + .55], [1.52, -.08], [1.44, 0], [0, 0]], 96), this.holz);
    const ring = m(dreher([[1.02, 0], [1.3, 0], [1.36, .06], [1.36, .2], [1.3, .26], [1.02, .26], [1.02, 0]], 96), this.holz, 0, OBEN, 0); this.ring = ring;
    for (const a of [28, 152, 270]) { const x = 1.13 * cos(a * G), z = 1.13 * sin(a * G); const e = m(new T.CylinderGeometry(.085, .085, OBEN + .06, 20), this.glasstab, x, OBEN / 2, z); e.castShadow = false; e.renderOrder = 5; e.layers.set(1); }                              // Ebene 1: in der Lupe unsichtbar, sonst verdecken sie die Messspitze
    // Schale mit Salzwasser, dicker Silberdraht vom Fuß des Turms
    const bx = -3.45, bz = .55; this.schale = V(bx, BODEN, bz); m(dreher([[0, 0], [.62, 0], [.66, .1], [.9, .22], [1.28, .75], [1.36, 1.12], [1.33, 1.16], [1.28, 1.13], [1.2, .78], [.84, .32], [0, .22]], 80), new T.MeshPhysicalMaterial({ color: '#e9e0cf', roughness: .3, clearcoat: .8, clearcoatRoughness: .15, side: T.DoubleSide }), bx, BODEN, bz);
    const wasser = m(new T.CircleGeometry(1.24, 64), new T.MeshPhysicalMaterial({ color: '#7fa6b8', roughness: .02, transparent: true, opacity: .55, envMapIntensity: 1.6 }), bx, BODEN + .94, bz); wasser.rotation.x = -PI / 2; wasser.castShadow = false;
    const weg = this.weg = [[-.2, .012, .1], [-1.2, .04, .25], [-1.75, .12, .4], [-2.05, .5, .5], [-2.35, .72, .55], [-2.62, .5, .55], [-2.75, 0, .55], [-2.85, -.35, .55]]; m(leitung(weg, .05, 90), this.mat.A);
    // Stativ mit verschiebbarer Messspitze
    const sx = 2.75; m(dreher([[0, 0], [.62, 0], [.66, .05], [.66, .16], [.6, .22], [.14, .28], [.1, .4], [0, .4]]), dunkel, sx, BODEN, -.35); m(new T.CylinderGeometry(.055, .055, OBEN + 1.5, 18), stahl, sx, BODEN + (OBEN + 1.5) / 2, -.35);
    const q = this.spitze = new T.Group(); S.add(q); const liegt = (g, mat, x, z = 0) => { const e = m(g, mat, x, 0, z, q); e.rotation.z = PI / 2; return e; }; liegt(new T.CylinderGeometry(.012, .045, .5, 16), stahl, 1.26); liegt(dreher([[0, -.62], [.08, -.62], [.12, -.55], [.12, .3], [.17, .36], [.17, .44], [.1, .5], [.055, .62], [0, .62]].map(([r, y]) => [r, y]), 32), st.rot, 2.1);
    m(new T.BoxGeometry(.3, .26, .3), dunkel, 2.42, 0, -.12, q); m(new T.CylinderGeometry(.13, .13, .34, 24), dunkel, sx, 0, -.35, q); m(new T.BoxGeometry(.4, .1, .1), stahl, 2.6, 0, -.26, q); liegt(new T.CylinderGeometry(.07, .07, .16, 20), messing, sx + .2, -.35);
    // Messgerät von heute
    const g = this.gm = new T.Group(); g.position.set(4.05, BODEN + .98, 1.35); g.rotation.set(-22 * G, -14 * G, 0, 'YXZ'); S.add(g); const rund = (w, h, d, r, mat, z = 0) => { const f = new T.Shape(); f.moveTo(-w / 2 + r, -h / 2); f.lineTo(w / 2 - r, -h / 2); f.absarc(w / 2 - r, -h / 2 + r, r, -PI / 2, 0); f.lineTo(w / 2, h / 2 - r); f.absarc(w / 2 - r, h / 2 - r, r, 0, PI / 2); f.lineTo(-w / 2 + r, h / 2); f.absarc(-w / 2 + r, h / 2 - r, r, PI / 2, PI); f.lineTo(-w / 2, -h / 2 + r); f.absarc(-w / 2 + r, -h / 2 + r, r, PI, 1.5 * PI); const e = new T.ExtrudeGeometry(f, { depth: d, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 3, curveSegments: 10 }); return m(e, mat, 0, 0, z, g); };
    rund(1.34, 2.2, .34, .2, new T.MeshStandardMaterial({ color: '#d59a16', roughness: .5 })); rund(1.16, 2.0, .06, .13, new T.MeshStandardMaterial({ color: '#23262c', roughness: .6 }), .36);
    this.lcd = leinwand(256, 116, () => { }); this.lt = new T.CanvasTexture(this.lcd); this.lt.colorSpace = T.SRGBColorSpace; const d = new T.Mesh(new T.PlaneGeometry(.98, .444), new T.MeshBasicMaterial({ map: this.lt, toneMapped: false })); d.position.set(0, .62, .475); g.add(d);
    const w = m(dreher([[0, 0], [.33, 0], [.33, .04], [.27, .1], [0, .1]], 40), dunkel, 0, -.12, .45, g); w.rotation.x = PI / 2; m(new T.BoxGeometry(.05, .44, .05), new T.MeshStandardMaterial({ color: '#e8ebf2', roughness: .5 }), 0, -.12, .57, g).rotation.z = .5;
    for (const [x, f] of [[-.24, dunkel], [.24, st.rot]]) { const e = m(new T.CylinderGeometry(.1, .1, .16, 20), f, x, -.78, .52, g); e.rotation.x = PI / 2; } g.updateMatrixWorld(); this.buchse = [-.24, .24].map(x => V(x, -.78, .62).applyMatrix4(g.matrixWorld));
    const b = this.buchse[0]; m(leitung([[b.x, b.y, b.z], [b.x - .1, b.y - .12, b.z + .5], [2.6, BODEN + .06, 2.55], [.4, BODEN + .06, 2.6], [-1.6, BODEN + .06, 2.0], [-2.1, BODEN + .3, 1.2], [-1.98, .1, .62], [-1.95, .3, .49]], .05, 90), dunkel); const kl = m(new T.BoxGeometry(.2, .34, .16), dunkel, -1.97, .3, .5); kl.rotation.z = -.5;
    this.kabel = m(new T.BufferGeometry(), st.rot); this.legeKabel();
    // Stromstoß: Lichtpunkte laufen außen über den Draht und durch den Turm
    this.funken = [...Array(20)].map(() => { const e = new T.Sprite(new T.SpriteMaterial({ map: punkt(), blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, color: '#ffd98a' })); e.visible = false; S.add(e); return e; }); this.bahn = new T.CatmullRomCurve3(weg.map(p => V(...p)));
  }
  legeKabel() { const y = this.spitzeY, b = this.buchse[1]; this.kabel.geometry.dispose(); this.kabel.geometry = leitung([[2.7, y, 0], [3.1, y - .02, .1], [3.7, y * .8 - .3, .35], [4.75, y * .42 - .2, 1.0], [4.95, BODEN + .5, 2.1], [b.x + .12, b.y - .1, b.z + .45], [b.x, b.y, b.z]], .05, 70); this.kabelY = y; }
  zeig(u) {                                                                     // null: Gerät ist aus. Sonst sieben Balken je Ziffer, wie bei einem echten Messgerät
    const t = u === null ? '' : (u < -.04 ? '-' : '') + abs(u || 0).toFixed(1); if (t === this.anzeige) return; this.anzeige = t; const g = this.lcd.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = t ? '#aebd9c' : '#7d8a72'; g.fillRect(0, 0, 256, 116); if (!t) { this.lt.needsUpdate = true; return; } g.fillStyle = '#1a2114'; g.font = '700 30px "Barlow Condensed",sans-serif'; g.fillText('V', 224, 100); g.fillText('⎓', 220, 40);
    const S = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g' }, L = { a: [6, 0, 34, 8], b: [38, 5, 8, 36], c: [38, 47, 8, 36], d: [6, 80, 34, 8], e: [0, 47, 8, 36], f: [0, 5, 8, 36], g: [6, 40, 34, 8] }; let x = 206; g.transform(1, 0, -.09, 1, 10, 0);
    for (const c of [...t].reverse()) { if (c === '.') { g.fillRect(x - 5, 94, 9, 9); continue; } x -= 58; for (const s of S[c]) { const [a, b, w, h] = L[s]; g.fillRect(x + a, 14 + b, w, h); } } this.lt.needsUpdate = true; this.wach = true;
  }
  hoehen(s) { let y = 0; return [...s].map(t => { const u = y; y += DICK[t]; return u; }); }
  get hoch() { return this.teile.length ? this.teile.at(-1).ziel + DICK[this.teile.at(-1).t] : 0; }
  // Neuer Stapel: Was unten gleich bleibt, bleibt liegen, der Rest fliegt nach oben heraus, dann fällt Neues von oben herein.
  stapel(s, { sofort = false, takt = .07, trocknen = false } = {}) {
    let n = 0; if (trocknen) { [...s].forEach((t, i) => { const p = this.teile[i]; if (p.t !== t) { p.t = t; p.e.material = this.mat[t]; } }); this.wach = true; return 0; }
    while (n < this.teile.length && this.teile[n].t === s[n]) n++; const weg = this.teile.splice(n), zeit = min(takt, .9 / max(1, weg.length)); weg.reverse().forEach((p, i) => { if (sofort) this.s.remove(p.e); else this.fliegt.push({ ...p, warte: i * zeit, v: 0 }); });
    const start = sofort || !weg.length ? 0 : weg.length * zeit + .35, y = this.hoehen(s), neu = s.length - n, tk = min(takt, 1.5 / max(1, neu));
    for (let i = n; i < s.length; i++) { const t = s[i], f = this.form[t], e = this.m(f[i % f.length], this.mat[t], (zufall() - .5) * .05, y[i], (zufall() - .5) * .05); e.rotation.y = zufall() * 6; const p = { t, e, ziel: y[i], y: y[i], v: 0, warte: 0, da: sofort }; if (!sofort) { p.y = y[i] + 3.4; p.warte = start + (i - n) * tk; e.visible = false; } this.teile.push(p); }
    this.wach = true; return sofort ? 0 : neu ? start + neu * tk + .3 : start;                                    // so lange dauert es
  }
  get ruht() { return !this.fliegt.length && this.teile.every(p => p.da); }
  stoss(staerke) { this.puls = 1; this.staerke = staerke; }
  schritt(dt) {
    this.zeit += dt; for (const p of this.teile) if (!p.da) { p.warte -= dt; if (p.warte > 0) continue; p.e.visible = true; p.v += 42 * dt; p.y -= p.v * dt; if (p.y <= p.ziel) { p.y = p.ziel; p.da = true; this.landet?.(p.t); } p.e.position.y = p.y; }
    for (const p of this.fliegt) { p.warte -= dt; if (p.warte > 0) continue; p.v += 26 * dt; p.y += p.v * dt; p.e.position.y = p.y; if (p.y > max(this.hoch, 2) + 6) { this.s.remove(p.e); p.weg = true; } } this.fliegt = this.fliegt.filter(p => !p.weg);
    const d = this.spitzeZiel - this.spitzeY; this.spitzeY = abs(d) < .004 ? this.spitzeZiel : this.spitzeY + d * (1 - exp(-dt * 16)); if (abs(this.spitzeY - this.kabelY) > .01) this.legeKabel(); this.spitze.position.y = this.spitzeY;
    this.puls = max(0, this.puls - dt / 1.1); this.funken.forEach((f, i) => { const k = (1 - this.puls) * 1.5 - i * .022; f.visible = this.puls > 0 && this.staerke > 0 && k > 0 && k < 1; if (!f.visible) return; const l = .32; if (k < l) { const p = this.bahn.getPoint(1 - k / l); f.position.copy(p); } else f.position.set(.25 * sin(i * 9 + this.zeit * 30), (k - l) / (1 - l) * this.spitzeY, 1.03); f.scale.setScalar((.34 + .12 * this.staerke) * (1 - i / 34)); f.material.opacity = .8 - i / 28; });
    const z = this.zielblick; if (z) { const e = 1 - exp(-dt * 3.2); this.blick ||= { ...z }; for (const n in z) this.blick[n] += (z[n] - this.blick[n]) * e; } if (this.freiZiel) for (const n of 'xywh') this.frei[n] += (this.freiZiel[n] - this.frei[n]) * (1 - exp(-dt * 5)); this.setze();
  }
  // Ausschnitt: ganz (Turm mit Schale und Messgerät) oder nah am wachsenden Stapel
  schau(ganz, h = this.hoch) { const k = ganz ? 1 : klemm(h / 9.5, 0, 1); this.zielblick = ganz ? { x: .1, y: 4.85, b: 10.4, h: 12.6 } : { x: .75 - .65 * k, y: 1.05 + 3.8 * k, b: 6.2 + 4.2 * k, h: 5 + 7.6 * k }; }
  groesse(w, h, frei) { const d = min(2, devicePixelRatio || 1); if (w !== this.w || h !== this.h || d !== this.d2) { this.d2 = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.frei = null; } this.frei ||= { ...frei }; this.freiZiel = frei; this.w = w; this.h = h; this.k.aspect = w / h; this.wach = true; this.setze(); }
  setze() {
    if (!this.w) return; const z = this.blick || this.zielblick, m = V(z.x, z.y, 0), q = einpassen({ w: this.w, h: this.h, frei: this.frei, mitte: m, breite: z.b, hoehe: z.h, a: this.dreh.a + .03 * sin(this.zeit * .35) - 4 * G, b: this.dreh.b + 9 * G }), k = this.k; k.position.copy(q.ort); k.lookAt(m); k.setViewOffset(this.w, this.h, -q.x, -q.y, this.w, this.h); k.updateMatrixWorld();
  }
  neben(dx, y, tiefer = 0) { const m = this.ort(0, y, 0), e = abs(this.ort(0, 5, 0).y - this.ort(0, 6, 0).y) / cos(this.dreh.b + 9 * G); return { x: m.x + dx * e, y: m.y + tiefer * e }; }      // neben der Turmachse, egal wie weit gedreht
  ort(x, y, z) { return aufsBild(V(x, y, z), this.k, this.w, this.h); }
  // Lupe: zweiter Blick auf die Messspitze, rund mit Messingrand. {x, y, r} in Bildpunkten oder null
  lupe(l) {
    if (!this.L) { const s = new T.Scene(), t = new T.WebGLRenderTarget(256, 256, { type: T.HalfFloatType, samples: 4 }), k = new T.PerspectiveCamera(16, 1, .1, 60), o = new T.OrthographicCamera(0, 1, 1, 0, -10, 10), g = new T.Group(); g.add(new T.Mesh(new T.CircleGeometry(1, 72), new T.MeshBasicMaterial({ map: t.texture, depthTest: false }))); for (const [a, b, c] of [[.985, 1.075, '#6b4a18'], [1.0, 1.06, '#d9b066'], [1.018, 1.036, '#fff0c4']]) { const m = new T.Mesh(new T.RingGeometry(a, b, 72), new T.MeshBasicMaterial({ color: c, toneMapped: false, depthTest: false })); m.renderOrder = 1; g.add(m); } g.children.forEach((c, i) => c.renderOrder = i); s.add(g); this.L = { s, t, k, o, g }; }
    this.lupenort = l;
  }
  male() {
    const r = this.r; this.k.layers.enable(1); r.render(this.s, this.k); const l = this.lupenort; if (!l) return; const { s, t, k, o, g } = this.L, y = this.spitzeY, n = Math.round(l.r * 2 * this.d2); if (t.width !== n) t.setSize(n, n);
    k.position.set(1.7, y + 1.0, 5.2); k.lookAt(.86, y - .02, .1); k.updateMatrixWorld(); r.setRenderTarget(t); r.render(this.s, k); r.setRenderTarget(null); o.right = this.w; o.top = this.h; o.updateProjectionMatrix(); g.position.set(l.x, this.h - l.y, 0); g.scale.setScalar(l.r); const auto = r.autoClear, bg = r.shadowMap.autoUpdate; r.autoClear = false; r.shadowMap.autoUpdate = false; r.render(s, o); r.autoClear = auto; r.shadowMap.autoUpdate = bg;
  }
}
