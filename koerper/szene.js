// Der ganze Körper in cm (x zur linken Körperseite, y nach oben, z nach vorn). Kamera kreist um einen Punkt P im Abstand d. Jedes Teil ist fest, nur Umriss („Geist“) oder unsichtbar
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, aufsBild } from './buehne.js';
import { gespiegelt } from './lade.js';
import { ORGANE, stoffFuer } from './organe.js';
import { gewebe, geist, rauschbild, WELT, BEW, STK } from './gewebe.js';
import { Zerlegung } from './zerlegen.js';
const { sin, cos, min, max, abs, exp, PI, tan, sqrt, atan2, hypot } = Math, V = (x, y, z) => new T.Vector3(x, y, z), FOV = 26, TF = tan(FOV / 2 * PI / 180), G = PI / 180;
export const klemm = (x, a, b) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k), misch = (a, b, k) => a + (b - a) * k;
export class Szene {
  constructor(cv, netze) {
    const r = this.r = zeichner(cv), s = this.s = new T.Scene(); r.shadowMap.enabled = false; licht(r, s); for (const l of s.children.filter(l => l.isLight || l.isObject3D)) s.remove(l); s.environmentIntensity = .62; s.backgroundIntensity = .07;
    this.k = new T.PerspectiveCamera(FOV, 1, 1, 900); s.add(this.k); const h = this.haupt = new T.DirectionalLight('#fff1de', 2.9), g = this.gegen = new T.DirectionalLight('#86a8ff', 1.3), u = new T.HemisphereLight('#b9c9f0', '#5a3626', .75); for (const l of [h, g]) { this.k.add(l, l.target); } h.position.set(-5, 7, 5); g.position.set(7, 2, -6); s.add(u);
    WELT.uBild.value = rauschbild(); this.zeit = 0; this.lauf = []; this.teile = new Map(); this.a = V(); this.b = V(); this.strahl = new T.Raycaster(); this.scan = null; this.wahl = null; this.ansicht = null;
    const Z = this.Z = new Zerlegung(netze); WELT.uStk.value = Z.bild; BEW.uStW.value = Z.gewicht;
    for (const id in ORGANE) for (const n of ORGANE[id].t) this.teil(n, id, netze[n]); this.blick = { P: V(0, 88, 0), d: 400, a: .3, b: .04 }; this.ziel = { ...this.blick, P: this.blick.P.clone() }; this.grenze = new T.Box3(V(-46, 0, -16), V(46, 176, 18));
    this.griff = new T.WebGLRenderTarget(25, 25, { type: T.UnsignedByteType }); this.gs = new T.Scene(); const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...BEW, uAkt: { value: 0 }, uNah: WELT.uNah, uStk: WELT.uStk }, vertexShader: STK + 'varying float vZ;varying float vI;void main(){vec3 p=position,n=normal;beweg(p,n);vec4 m=modelViewMatrix*vec4(p+stk().xyz,1.);vZ=-m.z;vI=stueck+1.;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying float vZ;varying float vI;uniform float uNah;void main(){if(vZ<uNah)discard;float i=floor(vI+.5);gl_FragColor=vec4(mod(i,256.)/255.,floor(i/256.)/255.,0.,1.);}' }); for (const t of this.teile.values()) { t.pick = new T.Mesh(t.fest.geometry, m); this.gs.add(t.pick); }
    const sr = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uDa: { value: 0 } }, vertexShader: 'varying vec2 vU;void main(){vU=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;uniform float uDa;void main(){float r=length(vU/vec2(46.,26.));float a=smoothstep(1.,.2,r)*.20+.35*smoothstep(.03,0.,abs(r-.94));gl_FragColor=vec4(vec3(.30,.62,1.)*a*uDa,1.);}' }); this.ring = new T.Mesh(new T.PlaneGeometry(96, 56), sr); this.ring.rotation.x = -PI / 2; this.ring.visible = false; this.ring.renderOrder = 9; s.add(this.ring);
  }
  teil(n, id, g) {
    if (!g) return; const z_ = g.userData; if (n.endsWith('_l')) g = this.beide(g); g.userData.nummer = z_.nummer; g.userData.zahl = z_.zahl; g = this.Z.nummeriere(n, g); const st = stoffFuer(n), m = gewebe(st), fest = new T.Mesh(g, m), haut = n === 'haut', gm = geist(haut ? '#9fc2ff' : n.startsWith('k') && !n.startsWith('kehl') && !n.startsWith('kranz') ? '#a9bfe6' : st.f, haut ? 1.15 : .5, haut ? 2.2 : 2), h = new T.Mesh(g, gm); fest.visible = h.visible = false; h.renderOrder = haut ? 6 : 5; this.s.add(fest, h); fest.userData.teil = n;
    this.teile.set(n, { n, id, fest, geist: h, u: m.userData.u, g: gm.uniforms, soll: 0, war: 0, blass: 0, da: 0 });
  }
  beide(g) { const s = gespiegelt(g), r = new T.BufferGeometry(); for (const a in g.attributes) { const p = g.attributes[a], q = s.attributes[a], A = new p.array.constructor(p.array.length * 2); A.set(p.array); A.set(q.array, p.array.length); r.setAttribute(a, new T.BufferAttribute(A, p.itemSize, p.normalized)); } const v = g.attributes.position.count, i = g.index.array, I = new (v * 2 > 65535 ? Uint32Array : Uint16Array)(i.length * 2); I.set(i); for (let k = 0; k < i.length; k++) I[i.length + k] = s.index.array[k] + v; r.setIndex(new T.BufferAttribute(I, 1)); g.computeBoundingBox(); r.userData.seite = g.boundingBox.clone(); r.computeBoundingBox(); r.computeBoundingSphere(); if (r.attributes.wert && r.attributes.wert.itemSize === 4) { const w = r.attributes.wert.array; for (let k = v * 4; k < w.length; k += 4) w[k] = 255 - w[k]; } return r; }
  // ---------- Was ist zu sehen? soll: 0 nichts, 1 Umriss, 2 fest ----------
  zeige(ansicht, { scan = true, geister = {} } = {}) {
    this.ansicht = ansicht; this.fertig(); this.wahl = this.glanz = null; for (const t of this.teile.values()) { const o = ORGANE[t.id]; t.war = t.soll; t.soll = this.sicht(t, o, ansicht) ? 2 : t.n === 'haut' && !['alles', 'haut'].includes(ansicht) && !this.Z.an || ansicht !== 'alles' && !this.Z.an && /^(k_|kn_)/.test(t.n) && !['muskeln', 'haut'].includes(ansicht) ? 1 : 0; }
    if (scan) { this.scan = { t: 0, d: 1.5 }; this.stelle(); } else { this.scan = null; this.stelle(); }
  }
  sicht(t, o, a) { const zer = this.Z.an || this.Z.p > .001; if (a === 'alles') return zer ? t.n !== 'haut' : t.n === 'haut'; if (a === 'haut') return zer ? t.n === 'hautteile' : t.n === 'haut'; return o.s.includes(a) || a === 'muskeln' && /^(k_|kn_|auge|ohr|bs_)/.test(t.n); }
  // Zerlegen: ein oder aus, Stufe (Laie, Experte)
  zerlege(an, experte = this.Z.experte) { this.fertig(); this.Z.stelle(this.ansicht, an, experte); this.zeige(this.ansicht, { scan: false }); if (an) this.blickZer(); }
  grenzeNeu() { this.grenze.min.set(-46, 0, -16); this.grenze.max.set(46, 176, 18); }
  zeigGanz() { this.fliege(V(0, 87.5, 0), 62, 184, .3, .03); }
  blickZer() { const b = this.Z.kasten(this.ansicht), a = this.ansicht === 'alles' ? .95 : this.ansicht === 'muskeln' ? .12 : .18, br = this.ansicht === 'alles' ? (b.hi.z - b.lo.z) * .82 + (b.hi.x - b.lo.x) * .58 : b.hi.x - b.lo.x; this.fliege(b.lo.clone().add(b.hi).multiplyScalar(.5), br * (this.ansicht === 'alles' ? .84 : .95), (b.hi.y - b.lo.y) * (this.ansicht === 'muskeln' ? 1.16 : 1.05), a, this.ansicht === 'alles' ? .10 : .02); this.grenze.min.set(min(-46, b.lo.x), min(0, b.lo.y), min(-16, b.lo.z)); this.grenze.max.set(max(46, b.hi.x), max(176, b.hi.y), max(18, b.hi.z)); }
  stelle() {      // Regler der Teile nach war, soll und Abtastebene setzen
    for (const t of this.teile.values()) { const ab = !!this.scan, f0 = t.war === 2, f1 = t.soll === 2, g0 = t.war === 1, g1 = t.soll === 1; t.fest.visible = ab ? f0 || f1 : f1; t.u.uModus.value = !ab || f0 && f1 ? 0 : f1 ? 1 : 2; t.g.uModus.value = !ab || g0 && g1 ? 0 : g1 ? 1 : 2; t.da = (ab ? g0 || g1 : g1) ? 1 : 0; }
  }
  fertig() { if (this.scan) { this.scan = null; WELT.uScan.value = 999; this.ring.visible = false; for (const t of this.teile.values()) t.war = t.soll; this.stelle(); } }
  // ---------- Ein Organ wählen ----------
  kasten(id) { const o = ORGANE[id], b = new T.Box3(); for (const n of (o.fokus ? [o.fokus] : o.t)) { const g = this.teile.get(n)?.fest.geometry; if (!g) continue; b.union(!o.mitte && g.userData.seite ? g.userData.seite : g.boundingBox); } return b; }
  waehle(id, flug = true) { this.fertig(); this.wahl = id; this.Z.waehle(id ? this.stueck : -1); if (!id) return; if (this.Z.an) { const b = this.Z.kastenStk(this.stueck); if (b && flug) { const P = b.getCenter(V()), s = b.getSize(V()), d = this.ansicht === 'alles'; this.fliege(P, max(s.x, s.z) * 1.5 + 3, s.y * 1.35 + 3, d ? .6 : .3, .08); } return; } const o = ORGANE[id]; if (flug) { const b = this.kasten(id), P = b.getCenter(V()), s = b.getSize(V()); this.fliege(P, max(s.x, s.z) * 1.12 + .5, s.y * 1.12 + .5, (o.w ?? 15) * G, (o.b ?? 6) * G); } }
  // ---------- Kamera ----------
  fliege(P, br, ho, a, b, hart) { const f = this.frei || { w: 360, h: 380 }, H = this.hh || 631, d = max(ho * H / f.h, br * H / f.w) / 2 / TF + br * .35; const z = this.ziel; z.P.copy(P); z.d = max(3, d); if (a !== undefined) { z.a = this.blick.a + atan2(sin(a - this.blick.a), cos(a - this.blick.a)); z.b = b; } this.frei_ = false; if (hart) { Object.assign(this.blick, { d: z.d, a: z.a, b: z.b }); this.blick.P.copy(P); } this.nahZiel = 0; }
  ganz(hart, a = .3) { this.fliege(V(0, 87.5, 0), 62, 184, a, .03, hart); }
  dreh(x, y) { const z = this.ziel; z.a -= x * .0078; z.b = klemm(z.b + y * .006, -1.35, 1.35); this.dreht = false; }
  schieb(x, y) { const p = 2 * this.ziel.d * TF / this.hh, m = this.k.matrixWorld; this.ziel.P.addScaledVector(this.a.setFromMatrixColumn(m, 0), -x * p).addScaledVector(this.a.setFromMatrixColumn(m, 1), y * p); this.grenze.clampPoint(this.ziel.P, this.ziel.P); this.dreht = false; }
  zoom(f, x, y) {      // auf die Stelle unter den Fingern zu; ganz nah geht es durch die Oberfläche hindurch
    const z = this.ziel, t = performance.now(); this.dreht = false; if (!this.zq || t - this.zt > 350) { const h = this.ort(x, y); this.zq = h ? h.p : this.ebene(x, y); } this.zt = t; f = klemm(f, .5, 2); const d2 = klemm(z.d / f, 2.2, 520), k = d2 / z.d; z.P.sub(this.zq).multiplyScalar(k).add(this.zq); if (f > 1 && z.d / f < 9) { this.k.getWorldDirection(this.a); const vor = (f - 1) * 9 * klemm((10 - d2) / 6, 0, 1); z.P.addScaledVector(this.a, vor); this.zq.addScaledVector(this.a, vor); } z.d = d2; this.grenze.clampPoint(z.P, z.P); if (d2 > 300) { z.P.lerp(this.a.set(0, 87.5, 0), .12); } this.nahZiel = d2 < 150 ? .30 : 0;
  }
  ebene(x, y) { this.strahl.setFromCamera(this.ndc(x, y), this.k); const n = this.k.getWorldDirection(V()), e = new T.Plane().setFromNormalAndCoplanarPoint(n, this.ziel.P); return this.strahl.ray.intersectPlane(e, V()) || this.ziel.P.clone(); }
  ndc(x, y) { return new T.Vector2(x / this.w * 2 - 1, 1 - y / this.hh * 2); }
  // Was liegt unter dem Finger? Ein kleines Bild mit Nummern statt Farben, das nächste zur Mitte gewinnt
  greif(x, y, geister = false) {
    const k = this.k, n = 25, um = 1.3, v = k.view ? { ...k.view } : null; for (const t of this.teile.values()) t.pick.visible = t.n !== 'haut' || t.soll === 2 ? t.soll === 2 && (geister || !this.wahl || t.id === this.wahl) : false; k.setViewOffset(this.w, this.hh, x - this.ox - n * um / 2, y - this.oy - n * um / 2, n * um, n * um); k.updateProjectionMatrix(); const c = this.r.getClearColor(new T.Color()), ca = this.r.getClearAlpha(); this.r.setRenderTarget(this.griff); this.r.setClearColor(0, 0); this.r.clear(); this.r.toneMapping = T.NoToneMapping; this.r.render(this.gs, k); const b = new Uint8Array(n * n * 4); this.r.readRenderTargetPixels(this.griff, 0, 0, n, n, b); this.r.setRenderTarget(null); this.r.toneMapping = T.ACESFilmicToneMapping; this.r.setClearColor(c, ca); k.setViewOffset(this.w, this.hh, this.ox * -1, this.oy * -1, this.w, this.hh); k.updateProjectionMatrix();
    let best = null, bd = 1e9; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = (j * n + i) * 4, q = b[o] + b[o + 1] * 256; if (!q) continue; const d = hypot(i - 12, j - 12); if (d < bd) { bd = d; best = { t: this.teile.get(this.Z.st[q - 1].t), k: q - 1, x: x + (i - 12) * um, y: y - (j - 12) * um }; } } return best;
  }
  ort(x, y) { const g = this.greif(x, y, true); if (!g) return null; this.strahl.setFromCamera(this.ndc(g.x, g.y), this.k); const o = this.Z.ort(g.k); this.strahl.ray.origin.sub(o); this.strahl.near = WELT.uNah.value; const l = this.strahl.intersectObject(g.t.fest, false)[0]; this.strahl.near = 0; return l ? { p: l.point.add(o), t: g.t } : null; }
  // Ein Organ dazunehmen, es löst sich aus dem Umriss heraus
  dazu(id) { for (const t of this.teile.values()) if (t.id === id) { if (t.soll !== 2) t.blass = 1; t.soll = 2; t.fest.visible = true; } this.glanz = id; }
  treffer(x, y) { const g = this.wahl && !this.Z.an && this.greif(x, y) || this.greif(x, y, true); this.stueck = g ? g.k : -1; return g?.t.id || null; }
  groesse(w, h, frei) { this.w = w; this.hh = h; this.frei = frei; this.px_ = 0; }
  aufs(p) { return aufsBild(p, this.k, this.w, this.hh); }
  dann(d, f, fertig) { this.lauf.push({ t: 0, d, f, fertig }); }
  leer() { this.lauf.length = 0; }
  schritt(dt) {
    this.zeit += dt; const t = this.zeit, W = WELT; W.uZeit.value = t; for (const l of [...this.lauf]) { l.t += dt; l.f?.(min(1, l.t / l.d)); if (l.t >= l.d) { this.lauf.splice(this.lauf.indexOf(l), 1); l.fertig?.(); } }
    const h = t * 1.13 % 1, schlag = h < .14 ? sin(h / .14 * PI / 2) : exp(-(h - .14) * 7); W.uPuls.value = schlag; W.uStrom.value = t * 1.13; W.uAtem.value = .5 - .5 * cos(t * 2 * PI / 4.4);
    if (this.scan) { const c = this.scan; c.t += dt; const k = min(1, c.t / c.d), y = 179 - 182 * glatt(k); W.uScan.value = y; this.ring.visible = true; this.ring.position.y = y; this.ring.material.uniforms.uDa.value = min(1, k * 8, (1 - k) * 8); if (k >= 1) { this.fertig(); this.nachScan?.(); } }
    if (this.Z.schritt(dt)) for (const e of this.teile.values()) e.fest.frustumCulled = e.geist.frustumCulled = e.pick.frustumCulled = !this.Z.offen;
    const z = this.ziel, n = this.blick; if (this.dreht) z.a += dt * .16; const q = 1 - exp(-dt * (this.frei_ ? 12 : 4.2)), q2 = 1 - exp(-dt * 9); n.P.lerp(z.P, q); n.d = exp(misch(Math.log(n.d), Math.log(z.d), q)); n.a += (z.a - n.a) * (this.dreht ? 1 : q2 * .7); n.b += (z.b - n.b) * q2 * .7;
    W.uNah.value += ((this.nahZiel || 0) * n.d - W.uNah.value) * q2;
    for (const e of this.teile.values()) { const wg = this.wahl && !this.Z.an && e.soll === 2 && e.id !== this.wahl ? 1 : 0; e.blass += (wg - e.blass) * (1 - exp(-dt * 7)); if (abs(wg - e.blass) < .01) e.blass = wg; e.u.uGeist.value = e.blass; e.u.uLeucht.value += ((this.wahl === e.id && !this.Z.an ? 1 : this.glanz === e.id ? .7 : 0) * .35 - e.u.uLeucht.value) * q2; if (!this.scan) { e.fest.visible = e.soll === 2 && e.blass < .99; } e.g.uDa.value = this.akt ? (e.soll === 1 ? e.n === 'haut' ? .8 : e.akt ? 3.2 : 1.5 : 0) : e.soll === 1 || e.war === 1 ? e.da * (e.n === 'haut' ? this.wahl ? .45 : 1 : this.wahl ? .2 : .6) : e.blass * (e.n.startsWith('m_') ? .55 : .8); e.geist.visible = e.g.uDa.value > .01; }
  }
  kamera() { const n = this.blick, k = this.k; this.b.set(sin(n.a) * cos(n.b), sin(n.b), cos(n.a) * cos(n.b)); k.position.copy(n.P).addScaledVector(this.b, n.d); k.lookAt(n.P); k.near = max(.08, n.d * .03); k.far = n.d + 260; const f = this.frei; this.ox = f.x + f.w / 2 - this.w / 2; this.oy = f.y + f.h / 2 - this.hh / 2; k.setViewOffset(this.w, this.hh, -this.ox, -this.oy, this.w, this.hh); k.updateMatrixWorld(); }
  male() {
    if (!this.w) return; const r = this.r, k = this.k, pr = min(devicePixelRatio || 1, this.spar ? 1.2 : 2); if (this.px_ !== pr * 1e6 + this.w) { this.px_ = pr * 1e6 + this.w; r.setPixelRatio(pr); r.setSize(this.w, this.hh, false); k.aspect = this.w / this.hh; } this.kamera(); this.s.backgroundRotation.y = .3 - this.blick.a; r.render(this.s, k);
  }
}
