// Protonen und Neutronen als Kugeln (three.js). 1 Einheit = 1 Femtometer. Eigener Entwurf.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, einpassen, aufsBild } from './buehne.js';
import { Glanz } from './glanz.js';
import { V, ruhig, spiegelung, tex, weichTex, Kugeln, saee, zufall } from './formen.js';
import { KERNE } from './physik.js';
const { sin, min, max, floor } = Math;
export const PROTON = '#ff4a38', NEUTRON = '#7fa6e8', NR = .46;
function packung(n, r, s) {                                                     // n Kugeln dicht um die Mitte: zufällig verteilt, dann zusammengezogen und auseinandergerückt
  saee(s); const p = Array.from({ length: n }, () => { let q; do q = V(zufall() * 2 - 1, zufall() * 2 - 1, zufall() * 2 - 1); while (q.length() > 1); return q.multiplyScalar(r * 1.5 * Math.cbrt(n)); }); const d = V(0, 0, 0); for (let q = 0; q < 160; q++) { for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) { d.copy(p[i]).sub(p[j]); const l = d.length(); if (l < r * 1.94 && l > 1e-6) { d.multiplyScalar((r * 1.94 - l) / l * .5); p[i].add(d); p[j].sub(d); } } for (const x of p) x.multiplyScalar(q < 130 ? .985 : .998); } const m = V(0, 0, 0); for (const x of p) m.addScaledVector(x, 1 / n); for (const x of p) x.sub(m); return p;
}
const fertig = [];
export function kern(i) {                                                       // Plätze und Sorte aller Teilchen, dazu ein Proton vorn am Rand mit seinen Nachbarn
  if (fertig[i]) return fertig[i]; const [, z, n] = KERNE[i], p = packung(z + n, NR, 5 + i), w = p.map((_, k) => k); saee(31 + i); for (let k = w.length - 1; k > 0; k--) { const j = floor(zufall() * (k + 1)); [w[k], w[j]] = [w[j], w[k]]; } const prot = p.map(() => false); w.slice(0, z).forEach(k => { prot[k] = true; });
  let wahl = -1, best = -1e9; p.forEach((q, k) => { const g = q.x * .75 + q.y * .55 + q.z * .5; if (prot[k] && g > best) { best = g; wahl = k; } }); const nachbar = p.map((q, k) => k).filter(k => k !== wahl && p[k].distanceTo(p[wahl]) < NR * 2.7), R = max(...p.map(q => q.length())) + NR; return fertig[i] = { p, prot, wahl, nachbar, R };
}
export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); r.toneMapping = T.NoToneMapping; this.nach = new Glanz(r); this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .05, 300); this.dreh = { a: 0, b: 0 }; this.zeit = this.bilder = this.stufe = 0; this.schatten = 1; this.dichte = 2; this.wt = weichTex(); spiegelung(r, this.s);
    this.s.background = tex(512, 512, (g, w) => { const v = g.createRadialGradient(w * .5, w * .4, 0, w * .5, w * .4, w * .8); v.addColorStop(0, '#2b3f68'); v.addColorStop(.5, '#141f3a'); v.addColorStop(1, '#070c18'); g.fillStyle = v; g.fillRect(0, 0, w, w); });
    const l = new T.DirectionalLight('#fff6ea', 2.4); l.position.set(5, 9, 8); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.0006; l.shadow.normalBias = .03; const q = l.shadow.camera; q.left = q.bottom = -5; q.right = q.top = 5; q.near = 1; q.far = 30; const b = new T.DirectionalLight('#6fa8ff', 1.6); b.position.set(-7, -2, -6); this.s.add(l, b);
    cv.addEventListener('webglcontextlost', () => { cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => { spiegelung(r, this.s); this.nach.w = 0; cv.style.visibility = ''; });
    this.g = new T.Group(); this.s.add(this.g); this.kug = new Kugeln(this.g, 240, { fein: 40, rau: .22 }); this.gl = Array.from({ length: 6 }, () => { const e = new T.Sprite(new T.SpriteMaterial({ map: this.wt, color: '#ffb52e', blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); this.g.add(e); return e; }); this.b = 4; this.h = 4;
  }
  // teile: [{p: Vector3, z: Proton?}], glut: [{p, s, a}] Leuchten, wo die Kernkraft zieht
  stelle(teile, glut = []) { this.kug.start(); for (const t of teile) this.kug.k(t.p.x, t.p.y, t.p.z, t.r || NR, t.z ? PROTON : NEUTRON); this.kug.ende(); this.gl.forEach((e, i) => { const q = glut[i]; e.visible = !!q && q.a > .02; if (e.visible) { e.position.copy(q.p); e.scale.setScalar(q.s); e.material.opacity = q.a; } }); }
  fahr(b, h, dt) { const q = dt ? 1 - Math.exp(-dt * 4) : 1; this.b += (b - this.b) * q; this.h += (h - this.h) * q; }
  groesse(w, h, frei) { const d = min(this.dichte, devicePixelRatio || 1); if (w !== this.w || h !== this.h_ || d !== this.d) { this.d = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.nach.groesse(floor(w * d), floor(h * d)); } this.w = w; this.h_ = h; this.k.aspect = w / h; this.f = frei; }
  setze(schwenk) { const w = this.w, h = this.h_, m = V(0, 0, 0), e = einpassen({ w, h, frei: this.f, mitte: m, breite: this.b, hoehe: this.h, a: 0, b: .08 }), k = this.k, d = e.ort.length(); this.weit = d; this.g.rotation.set(this.dreh.b, this.dreh.a + (ruhig || !schwenk ? 0 : schwenk * sin(this.zeit * .4)), 0); this.g.updateMatrixWorld(); k.near = d * .1; k.far = d * 4; k.position.copy(e.ort); k.lookAt(m); k.setViewOffset(w, h, -e.x, -e.y, w, h); k.updateProjectionMatrix(); k.updateMatrixWorld(); }
  ort(p) { const a = aufsBild(this.g.localToWorld(p.clone()), this.k, this.w, this.h_); return [a.x, a.y]; }
  // Langsame Rechner: nach und nach weniger Bildpunkte, keine Fugenschatten, keine Nachbearbeitung, ruhende Schatten
  sparen() { const n = ++this.stufe; if (n === 1) this.dichte = 1; if (n === 2) this.nach.guete = 0; if (n === 3) { this.schlicht = true; this.r.toneMapping = T.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.35; } if (n === 4) this.dichte = .6; if (n === 5) this.schatten = 6; return n < 5; }
  male() { const r = this.r; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = this.bilder++ % this.schatten === 0; if (this.schlicht) { r.setRenderTarget(null); r.render(this.s, this.k); } else this.nach.male(this.s, this.k, { fokus: this.weit, unscharf: .1, radius: .5, schein: .16, hell: 1.5, zeit: this.zeit }); }
}
