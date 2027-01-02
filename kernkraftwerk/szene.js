// Das Kernkraftwerk in Echtzeit (three.js): Zeichner, Licht, Kamera, Schilder. Die Ansichten stehen in anlage.js (Kraftwerk), kerne.js (Teilchen) und tief.js (freiwillige Themen). Eigener Entwurf ohne Vorbild einer Marke.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, einpassen, aufsBild } from './buehne.js';
import { Glanz } from './glanz.js';
import { V, glatt, ruhig, spiegelung, std, tex, stoffe, weichTex, rohrform, dreher } from './formen.js';
import { ANLAGE } from './anlage.js';
import { KERNE } from './kerne.js';
import { TIEF } from './tief.js';
import { UNFALL } from './unfall.js';
const { sin, min, max, abs, PI, exp, floor, log } = Math, G = PI / 180;

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); r.toneMapping = T.NoToneMapping; this.nach = new Glanz(r); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .05, 300); this.dreh = { a: 0, b: 0 }; this.zeit = this.bilder = 0; this.dichte = 2; this.st = stoffe(); this.m = bauer(this.s); r.shadowMap.autoUpdate = false; this.hilf = new T.Object3D(); this.wt = weichTex();
    spiegelung(r, this.s); this.s.background = tex(512, 512, (g, w) => { const v = g.createRadialGradient(w * .42, w * .4, 0, w * .42, w * .4, w * .75); v.addColorStop(0, '#46607f'); v.addColorStop(.45, '#24334a'); v.addColorStop(1, '#101824'); g.fillStyle = v; g.fillRect(0, 0, w, w); });
    const l = new T.SpotLight('#fff6ea', 900, 60, 26 * G, .8, 2); l.position.set(9, 17, 11); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0004; l.shadow.normalBias = .025; const b = new T.DirectionalLight('#8dbbff', 1.3); b.position.set(-9, 6, -8); const v = new T.DirectionalLight('#eef4ff', .9); v.position.set(4, 3, 12); this.spot = l; this.s.add(l, l.target, b, v); this.s.fog = new T.Fog('#1c2939', 10, 60);
    cv.addEventListener('webglcontextlost', () => { cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => { spiegelung(r, this.s); this.nach.w = 0; cv.style.visibility = ''; });
    this.g = {}; this.uk = 0;
    this.B = {                                                                   // m Mitte, b und h Ausschnitt, a und n Blick von der Seite und von oben, u Unschärfe
      werk: { m: V(0, .85, -.2), b: 10.6, h: 8.6, a: -.24, n: .34, u: .4 }, stab: { m: V(0, 0, 0), b: 5.4, h: 6.6, a: .22, n: .14, u: .7 }, stab2: { m: V(0, -.35, .3), b: 7.4, h: 5.2, a: .06, n: .24, u: .6 }, kern: { m: V(.3, 0, 0), b: 7.7, h: 6, a: .06, n: .08, u: .5 }, waerme: { m: V(-.25, 0, 0), b: 8.3, h: 6.0, a: .1, n: .1, u: .4 }, wasser: { m: V(0, -.1, 0), b: 8.3, h: 6.4, a: .05, n: .09, u: .4 }, regel: { m: V(0, .7, 0), b: 7.7, h: 7.4, a: .1, n: .1, u: .5 },
      kreis: { m: V(2.1, 0, 0), b: 10.6, h: 10.8, a: -.12, n: .1, u: .3 }, rohr: { m: V(0, 0, 0), b: 7.6, h: 6.4, a: .08, n: .06, u: .4 }, turbine: { m: V(-.7, 0, 0), b: 7.2, h: 6.4, a: -.3, n: .2, u: .5 }, gener: { m: V(4.3, .35, 0), b: 6.2, h: 5.4, a: .34, n: .16, u: .5 }, generP: { m: V(4.25, .1, 0), b: 5.6, h: 5.5, a: .52, n: .2, u: .4 }, konden: { m: V(0, .1, 0), b: 7.2, h: 7.2, a: .06, n: .07, u: .4 }, tropf: { m: V(.3, .35, .1), b: 2.9, h: 2.9, a: .06, n: .05, u: .5 }, turm: { m: V(.35, .75, 0), b: 8.2, h: 8.8, a: .08, n: .16, u: .3 }, kessel: { m: V(0, .35, 0), b: 7.7, h: 9.0, a: .08, n: .09, u: .4 },
      unfall: { m: V(0, .15, 0), b: 7.6, h: 9.4, a: .08, n: .09, u: .3 }, unfallTief: { m: V(0, -2.35, 0), b: 6.4, h: 5.2, a: .1, n: .16, u: .3 }, unfallWeit: { m: V(0, 2.1, -.9), b: 14.4, h: 14.6, a: .06, n: .07, u: .2 },
      zerfall: { m: V(0, 0, 0), b: 6.6, h: 5.6, a: .06, n: .08, u: .5 }, masse: { m: V(0, .1, 0), b: 9.3, h: 6.4, a: .05, n: .16, u: .5 },
      tscherno: { m: V(0, .55, 0), b: 8.6, h: 8.6, a: .1, n: .14, u: .3 }, fuku: { m: V(0, .2, 0), b: 9.4, h: 6.6, a: .1, n: .18, u: .3 }, lager: { m: V(0, .1, 0), b: 8.6, h: 8.2, a: .14, n: .16, u: .3 }, lagerNah: { m: V(-.6, -2.2, 1.6), b: 3.7, h: 3.1, a: .08, n: .12, u: .5 }, co2: { m: V(0, .1, 0), b: 9.2, h: 5.6, a: .04, n: .24, u: .4 },
    };
    this.setzeStufe('werk'); this.blick = { ...this.B.werk }; this.fahrt = null;
  }
  nah(n) { const b = this.B[n] || this.B.werk, z = { werk: V(-3.4, -.4, .3), stab: V(0, 0, 0), kern: V(2, 0, 0), wasser: V(3, 0, 0), kreis: V(4.4, 0, 0), turbine: V(1, 0, 0), kessel: V(0, -.6, 0) }[n]; return { ...b, m: z || b.m, b: b.b * .22, h: b.h * .22 }; }
  setzeStufe(n) { this.wo = n; if (!this.g[n]) { this.g[n] = new T.Group(); this.s.add(this.g[n]); this['baue_' + n](this.g[n]); } for (const k in this.g) this.g[k].visible = k === n; this.spot.intensity = { kern: 700, zerfall: 700, wasser: 800 }[n] || 950; }
  still(e) { e.castShadow = e.receiveShadow = false; return e; }
  viele(g, mat, n, o) { const e = new T.InstancedMesh(g, mat, n); e.castShadow = e.receiveShadow = true; e.frustumCulled = false; o.add(e); return e; }
  boden(o, y, rau = .3, f = '#07090d') { const e = this.m(new T.CircleGeometry(22, 64).rotateX(-PI / 2), std({ color: f, roughness: rau, metalness: .55, transparent: true, alphaMap: this.rand ||= tex(256, 256, g => { const v = g.createRadialGradient(128, 128, 20, 128, 128, 128); v.addColorStop(0, '#fff'); v.addColorStop(.35, '#bbb'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); }, null, true) }), 0, y, 0, o); e.castShadow = false; e.renderOrder = -1; const s = this.still(this.m(new T.CircleGeometry(10, 64).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: this.hof ||= tex(256, 256, g => { const v = g.createRadialGradient(128, 128, 10, 128, 128, 128); v.addColorStop(0, 'rgba(120,160,220,.34)'); v.addColorStop(1, 'rgba(120,160,220,0)'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false }), 0, y + .01, 0, o)); s.renderOrder = 1; return e; }
  schein(o, f, x, y, z, s, a = 1) { const e = new T.Sprite(new T.SpriteMaterial({ map: this.wt, color: f, blending: T.AdditiveBlending, transparent: true, opacity: a, depthWrite: false })); e.position.set(x, y, z); e.scale.setScalar(s); o.add(e); return e; }
  rohr(o, c, r, mat = this.st.stahl) { const e = this.m(rohrform(c, r), mat, 0, 0, 0, o); if (mat.transparent) { this.still(e); e.renderOrder = 4; } return e; }
  flansch(o, x, y, z, r, achse) { const e = this.m(dreher([[r * .9, -.05], [r * 1.5, -.05], [r * 1.55, -.03], [r * 1.55, .03], [r * 1.5, .05], [r * .9, .05]], 40), this.st.nickel, x, y, z, o); if (achse === 'x') e.rotation.z = PI / 2; return e; }
  pk() { return this.h_ * this.d * .5 / Math.tan(15 * G); }
  // ---------- Kamera ----------
  fahr(ziel, dauer) { const z = typeof ziel === 'string' ? this.B[ziel] : ziel; if (!dauer) { this.blick = { ...z }; this.fahrt = null; } else this.fahrt = { von: { ...this.blick }, zu: z, t: 0, d: dauer }; }
  groesse(w, h, frei) { const d = min(this.dichte, devicePixelRatio || 1); if (w !== this.w || h !== this.h_ || d !== this.d) { this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.nach.groesse(floor(w * d), floor(h * d)); } this.w = w; this.h_ = h; this.k.aspect = w / h; this.f = frei; }
  stell(Z, dt) {
    this.zeit += dt; const f = this.fahrt; if (f) { f.t = min(1, f.t + dt / f.d); const k = glatt(f.t), a = f.von, b = f.zu, B = this.blick; const lb = exp(log(a.b) + (log(b.b) - log(a.b)) * k), q = abs(a.b - b.b) < 1e-6 ? k : (lb - a.b) / (b.b - a.b); B.m = a.m.clone().lerp(b.m, q); B.b = lb; B.h = exp(log(a.h) + (log(b.h) - log(a.h)) * k); for (const n of ['a', 'n', 'u']) B[n] = a[n] + (b[n] - a[n]) * k; if (f.t >= 1) this.fahrt = null; } this[this.wo + 'Stellen'](Z, dt);
  }
  setze() { const w = this.w, h = this.h_, b = this.blick, e = einpassen({ w, h, frei: this.f, mitte: b.m, breite: b.b, hoehe: b.h, a: this.dreh.a + b.a + (ruhig ? 0 : .03 * sin(this.zeit * .35)), b: min(1.5, max(-.02, this.dreh.b + b.n)) }), k = this.k, d = e.ort.distanceTo(b.m); this.weit = d; this.s.fog.near = d * 1.12; this.s.fog.far = d * 2.6; k.near = max(.004, d * .06); k.far = max(120, d * 4); k.position.copy(e.ort); if (this.ruettel && this.wo === 'unfall') { const q = this.ruettel * b.b * .012; k.position.x += (Math.random() - .5) * q; k.position.y += (Math.random() - .5) * q; } k.lookAt(b.m); k.setViewOffset(w, h, -e.x, -e.y, w, h); k.updateProjectionMatrix(); k.updateMatrixWorld(); }
  ort(x, y, z) { return aufsBild(V(x, y, z), this.k, this.w, this.h_); }
  orte(Z) { const q = (p, t) => { const a = this.ort(...(p.isVector3 ? [p.x, p.y, p.z] : p)); return { x: a.x, y: a.y, tx: a.x + t[0], ty: a.y + t[1] }; }; return this['orte_' + this.wo]?.(q, Z) || {}; }      // Schilder: Punkt am Teil, von dort eine feine Linie zum Wort
  male() { const b = this.blick; this.r.shadowMap.needsUpdate = this.bilder++ % 2 < 1; this.nach.male(this.s, this.k, { fokus: this.weit * .96, unscharf: b.u, radius: b.b * .05, schein: .13, hell: 1.6, zeit: this.zeit }); }
}
Object.assign(Szene.prototype, ANLAGE, KERNE, TIEF, UNFALL); void std;
