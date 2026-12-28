// Drehwaage in 3D (three.js): Balken mit Goldkugeln am Faden, Drehtisch mit Wolframkugeln, Laser, Spiegel, Skala. 1 Einheit = 2,5 cm. Eigener Entwurf ohne Vorbild einer Marke.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, einpassen, aufsBild } from './buehne.js';
import { Glanz } from './glanz.js';
import { V, ruhig, spiegelung, std, tex, stoffe, weichTex, dreher, platte, kasten, leucht, glas } from './formen.js';
const { sin, cos, min, max, PI, hypot } = Math, G = PI / 180;
export const MAL = 20, SKALA = V(0, 3.05, -7), JE = 1.27, ARM = 4, R = 1.06, KLEIN = .25;      // MAL: so stark ist die Drehung übertrieben. JE: Einheiten je Milliardstel Newton auf der Skala
export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); r.toneMapping = T.NoToneMapping; this.nach = new Glanz(r); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .05, 300); this.dreh = { a: 0, b: 0 }; this.zeit = this.bilder = this.stufe = 0; this.schatten = 1; this.dichte = 2; this.st = stoffe(); this.m = bauer(this.s); this.wt = weichTex();
    spiegelung(r, this.s); this.s.background = tex(512, 512, (g, w) => { const v = g.createRadialGradient(w * .5, w * .36, 0, w * .5, w * .36, w * .75); v.addColorStop(0, '#3d5674'); v.addColorStop(.45, '#1f2d43'); v.addColorStop(1, '#0c131e'); g.fillStyle = v; g.fillRect(0, 0, w, w); });
    const l = new T.SpotLight('#fff6ea', 950, 60, 26 * G, .8, 2); l.position.set(8, 17, 11); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0004; l.shadow.normalBias = .025; const b = new T.DirectionalLight('#8dbbff', 1.3); b.position.set(-9, 6, -8); this.s.add(l, l.target, b); this.s.fog = new T.Fog('#141f2e', 10, 60);
    cv.addEventListener('webglcontextlost', () => { cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => { spiegelung(r, this.s); this.nach.w = 0; cv.style.visibility = ''; });
    this.B = { geraet: { m: V(0, .8, -1.2), b: 11.6, h: 10.2, a: .1, n: .42 }, skala: { m: V(0, 2.55, -7), b: 6.9, h: 3.4, a: .02, n: .5 }, schwenk: { m: V(0, .25, -1.2), b: 11.4, h: 11.6, a: .06, n: .84 } }; this.blick = { ...this.B.geraet };
    this.baue();
  }
  baue() {
    const { st, m, s } = this, still = e => { e.castShadow = e.receiveShadow = false; return e; }, rund = (r, h, f = .05, n = 96) => dreher([[0, 0], [r - f, 0], [r, f], [r, h - f], [r - f, h], [0, h]], n);
    const boden = still(m(new T.CircleGeometry(30, 64).rotateX(-PI / 2), std({ color: '#0a0f17', roughness: .4, metalness: .5 }), 0, -2.62, 0)); boden.receiveShadow = true;
    m(rund(5.6, .32, .07), st.schwarz, 0, -2.6, 0); m(dreher([[5.25, 0], [5.45, 0], [5.45, .05], [5.25, .05]], 128), st.stahl, 0, -2.29, 0);
    for (let i = 0; i < 72; i++) { const a = i * 5 * G, e = still(m(kasten(i % 6 ? .16 : .3, .012, .025), leucht('#9fb6da', .9), 5.0 * cos(a), -2.27, 5.0 * sin(a))); e.rotation.y = -a; }
    const t = this.tisch = new T.Group(); s.add(t); m(rund(1.3, .3, .06, 64), st.nickel, 0, -2.26, 0, t); this.arme = [1, -1].map(q => { const g = new T.Group(); t.add(g); g.q = q; g.arm = m(platte(1, .62, .2, .1, .03), st.nickel, 0, -2.2, 0, g); g.k = new T.Group(); g.add(g.k); m(rund(.62, .26, .05, 48), st.schwarz, 0, -2.04, 0, g.k); m(dreher([[.2, 0], [.2, .55], [.5, .86], [.66, 1.02], [.6, 1.02], [.4, .84], [0, .74]], 48), st.stahl, 0, -1.8, 0, g.k); m(new T.SphereGeometry(R, 64, 48), this.wolf ||= std({ color: '#8f98a5', metalness: 1, roughness: .2 }), 0, 0, 0, g.k); return g; });
    // Gehäuse: schmaler Glaskasten auf einer Säule, damit kein Luftzug an den Balken kommt
    m(rund(.42, 1.5, .04, 48), st.schwarz, 0, -2.1, 0); m(platte(9.3, 1.36, .16, .3, .04), st.nickel, 0, -.86, 0); const gl = glas(.05), k = still(m(kasten(9.1, 1.3, 1.2), gl, 0, 0, 0)); k.renderOrder = 6; for (const x of [-1, 1]) for (const z of [-1, 1]) m(kasten(.07, 1.32, .07), st.stahl, x * 4.52, 0, z * .58); m(platte(9.3, 1.36, .1, .3, .03, .3), glas(.06), 0, .65, 0).renderOrder = 6;
    still(m(new T.CylinderGeometry(.24, .24, 2.1, 40, 1, true), glas(.13), 0, 1.75, 0)).renderOrder = 6; m(dreher([[.24, 0], [.42, 0], [.42, .1], [.26, .14], [.24, .14]], 48), st.stahl, 0, .72, 0); m(rund(.42, .34, .05, 48), st.schwarz, 0, 2.78, 0); m(rund(.3, .16, .03, 40), st.stahl, 0, 3.12, 0);
    this.faden = still(m(new T.CylinderGeometry(.014, .014, 1.4, 8), leucht('#ffe2a0', 1.6), 0, 2.1, 0));
    const w = this.balken = new T.Group(); s.add(w); const rohr = m(new T.CylinderGeometry(.06, .06, 2 * ARM - .3, 20), std({ color: '#c9d2de', metalness: .9, roughness: .3 }), 0, 0, 0, w); rohr.rotation.z = PI / 2; m(kasten(.34, .3, .2), st.stahl, 0, 0, 0, w); for (const x of [-1, 1]) m(new T.SphereGeometry(KLEIN, 40, 30), std({ color: '#ffc85a', metalness: 1, roughness: .18 }), x * ARM, 0, 0, w);
    const sp = this.spiegel = new T.Group(); sp.position.set(0, 1.45, 0); w.add(sp); m(new T.CylinderGeometry(.03, .03, 1.2, 12), st.stahl, 0, .75, 0, w); const h = m(new T.CylinderGeometry(.2, .2, .05, 40), std({ color: '#eaf3ff', metalness: 1, roughness: .03 }), 0, 0, 0, sp); h.rotation.x = PI / 2;
    // Laser und Skala hinten
    const y0 = 1.45; m(rund(1.1, .16, .04, 64), st.schwarz, 0, -2.6, -7); m(rund(.12, 3.7, .03, 24), st.stahl, 0, -2.5, -7); m(platte(.7, 1.3, .6, .12, .04), st.schwarz, 0, y0 - .3, -7.2); const li = m(new T.CylinderGeometry(.16, .16, .14, 32), st.stahl, 0, y0, -6.52); li.rotation.x = PI / 2;
    for (const x of [-1, 1]) { m(rund(.09, 5, .02, 20), st.stahl, x * 3.05, -2.55, -7.15); m(rund(.5, .1, .03, 40), st.schwarz, x * 3.05, -2.6, -7.15); }
    const bild = tex(2048, 480, (g, W, H) => { g.fillStyle = '#0e1626'; g.fillRect(0, 0, W, H); const e = W / 4.9; g.textAlign = 'center'; for (let i = -22; i <= 22; i++) { const x = W / 2 + i * e / 10, l = i % 10 ? i % 5 ? 46 : 80 : 112; g.fillStyle = i % 5 ? '#8ea6cf' : '#fff'; g.fillRect(x - (i % 10 ? 3 : 5), H - 14 - l, i % 10 ? 6 : 10, l); if (i % 10 === 0) { g.font = '600 176px "Barlow Condensed",sans-serif'; g.fillText(Math.abs(i / 10), x, H - 140); } } g.font = '600 92px "Barlow Condensed",sans-serif'; g.fillStyle = '#c9dcff'; g.fillText('Kraft in Milliardstel Newton', W / 2, 92); });
    const br = 4.9 * JE; m(platte(br + .24, .14, 1.5, .06, .02), st.nickel, 0, SKALA.y - .75, -7.12); still(m(new T.PlaneGeometry(br, br * 480 / 2048), new T.MeshBasicMaterial({ map: bild, color: new T.Color(.62, .62, .62) }), 0, SKALA.y + .03, -7.03));
    const strahl = () => { const e = still(m(new T.CylinderGeometry(.022, .022, 1, 10), new T.MeshBasicMaterial({ color: new T.Color('#54ff9a').multiplyScalar(1.7), transparent: true, opacity: .85, depthWrite: false }))); e.renderOrder = 7; return e; }; this.hin = strahl(); this.her = strahl(); this.quelle = V(0, y0, -6.45); this.mitte = V(0, 1.45, -.03);
    this.fleck = [.95, .3].map((g, i) => { const e = new T.Sprite(new T.SpriteMaterial({ map: this.wt, color: new T.Color(i ? '#eafff0' : '#3dff8c').multiplyScalar(i ? 3 : 1.5), blending: T.AdditiveBlending, transparent: true, depthWrite: false })); e.scale.setScalar(g); s.add(e); return e; });
  }
  zug(e, a, b) { const d = b.clone().sub(a); e.position.copy(a).addScaledVector(d, .5); e.scale.set(1, d.length(), 1); e.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }
  // w: wirkliche Drehung des Balkens (Bogenmaß), phi: Stellung des Drehtischs, ab: Abstand quer zum Balken (Einheiten), n: Ort des Lichtpunkts in Milliardstel Newton
  stelle({ w, phi, ab, n }) {
    const q = w * MAL; this.w3 = q; this.balken.rotation.y = -q; const rr = hypot(ARM, ab); this.tisch.rotation.y = -phi; for (const g of this.arme) { g.k.position.x = g.q * rr; g.arm.scale.x = rr; g.arm.position.x = g.q * rr / 2; } this.phi = phi; this.rr = rr;
    const z = V(n * JE, SKALA.y - .42, -7); this.zug(this.hin, this.quelle, this.mitte); this.zug(this.her, this.mitte, z); for (const f of this.fleck) f.position.set(z.x, z.y, -6.95); this.z = z;
  }
  schwer(i) { const s = i ? -1 : 1; return V(s * this.rr * cos(this.phi), 0, s * this.rr * sin(this.phi)); }
  gold(i) { const s = i ? -1 : 1; return V(s * ARM * cos(this.w3), 0, s * ARM * sin(this.w3)); }
  fahr(n, dt) { const b = this.B[n], q = dt ? 1 - Math.exp(-dt * 2.6) : 1; this.blick.m = this.blick.m.clone().lerp(b.m, q); for (const i of ['b', 'h', 'a', 'n']) this.blick[i] += (b[i] - this.blick[i]) * q; }
  groesse(w, h, frei) { const d = min(this.dichte, devicePixelRatio || 1); if (w !== this.w || h !== this.h_ || d !== this.d) { this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.nach.groesse(Math.floor(w * d), Math.floor(h * d)); } this.w = w; this.h_ = h; this.k.aspect = w / h; this.f = frei; }
  setze() { const w = this.w, h = this.h_, b = this.blick, e = einpassen({ w, h, frei: this.f, mitte: b.m, breite: b.b, hoehe: b.h, a: this.dreh.a + b.a + (ruhig ? 0 : .02 * sin(this.zeit * .35)), b: min(1.5, max(.02, this.dreh.b + b.n)) }), k = this.k, d = e.ort.distanceTo(b.m); this.weit = d; this.s.fog.near = d * 1.2; this.s.fog.far = d * 2.6; k.near = d * .06; k.far = max(120, d * 4); k.position.copy(e.ort); k.lookAt(b.m); k.setViewOffset(w, h, -e.x, -e.y, w, h); k.updateProjectionMatrix(); k.updateMatrixWorld(); }
  ort(p) { const a = aufsBild(p, this.k, this.w, this.h_); return [a.x, a.y]; }
  // Langsame Rechner: nach und nach weniger Bildpunkte, keine Fugenschatten, keine Nachbearbeitung, ruhende Schatten
  sparen() { const n = ++this.stufe; if (n === 1) this.dichte = 1; if (n === 2) this.nach.guete = 0; if (n === 3) { this.schlicht = true; this.r.toneMapping = T.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.35; } if (n === 4) this.dichte = .6; if (n === 5) this.schatten = 6; return n < 5; }
  male() { const r = this.r; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = this.bilder++ % this.schatten === 0; if (this.schlicht) { r.setRenderTarget(null); r.render(this.s, this.k); } else this.nach.male(this.s, this.k, { fokus: this.weit, unscharf: .25, radius: this.blick.b * .05, schein: .13, hell: 1.6, zeit: this.zeit }); }
}

