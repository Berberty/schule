// 3D: Jupiter mit Io und Schatten, Sonne mit Erdbahn, Fernrohrbild, Erde mit kreisendem Licht
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand, punkt } from './buehne.js';
import { Basis, V, G, PI, sin, cos, min, max, abs, exp, sqrt, hypot, floor, round, klemm, glatt, stufe, schein, wuerfler } from './basis.js';
import { JUPITER, IO as IOB, ERDE } from './bilder.js';
import { RJ, erdort, spaet, mehr, verdeckt, UMLAUF, GANZ, TAG2 } from './rechnung.js';
export const RI = 2.7, MESS = [0, 27, 54, 81, 108, 135, TAG2, 238, 265, 292, 319, 346, 373], HOCH = .062;      // Iobahn im Nahbild, Messtage, Säulenhöhe je Minute
const SO = V(.74, .03, .67).normalize(), ACHSE = Math.atan2(SO.z, -SO.x);      // Richtung zur Sonne; Bahnwinkel der Schattenmitte
export const AUF = ACHSE + Math.asin(1 / RI) + .035;                          // hier taucht Io wieder auf
export const ioOrt = w => V(RI * cos(w), 0, -RI * sin(w));
const lade = u => { const t = new T.TextureLoader().load(u); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = T.RepeatWrapping; return t; };
const ENDE = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
function planet(tex, sonne, o = {}) {                                         // Kugel mit Sonnenlicht von einer Seite, weicher Tag-Nacht-Grenze und Hauch am Rand
  const u = { bild: { value: tex }, so: { value: sonne.clone() }, hell: { value: o.hell ?? 1.5 }, nacht: { value: o.nacht ?? .012 }, hauch: { value: new T.Color(o.hauch ?? '#000') }, mond: { value: new T.Vector4(0, 0, 0, 0) }, dreh: { value: 0 } };
  const m = new T.Mesh(new T.SphereGeometry(1, 96, 64), new T.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 q;varying vec3 n,w,k;void main(){q=uv;k=position;n=normalize(mat3(modelMatrix)*normal);vec4 a=modelMatrix*vec4(position,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}', fragmentShader: `varying vec2 q;varying vec3 n,w,k;uniform sampler2D bild;uniform vec3 so,hauch;uniform float hell,nacht,dreh;uniform vec4 mond;
void main(){vec3 N=normalize(n),b=normalize(cameraPosition-w);float l=dot(N,so),t=smoothstep(-.05,.18,l)*pow(max(l,0.)+.02,.62);float s=1.;if(mond.w>0.){vec3 d=w-mond.xyz;float e=dot(d,so);if(e<0.){float r=length(d-so*e);s=smoothstep(mond.w*.7,mond.w*1.25,r);}}
float v=max(dot(N,b),0.);vec3 c=texture2D(bild,vec2(q.x+dreh,q.y)).rgb;gl_FragColor=vec4(c*hell*(t*s*(.55+.45*v)+nacht)+hauch*pow(1.-v,3.)*smoothstep(-.25,.5,l)*1.4,1.);${ENDE}` })); m.u = u; return m;
}
const glut = (k, h = 1) => new T.MeshBasicMaterial({ color: new T.Color(k).multiplyScalar(h), transparent: true, depthWrite: false, blending: T.AdditiveBlending });
const ring = (r, d, mat, a = 0, w = 2 * PI) => new T.Mesh(new T.RingGeometry(r - d, r + d, 180, 1, a, w).rotateX(-PI / 2), mat);
function sterne(o, n, r, s) { const w = wuerfler(s), P = [], F = []; for (let i = 0; i < n; i++) { const y = 2 * w() - 1, a = 2 * PI * w(), q = sqrt(1 - y * y), h = .28 + .72 * w() ** 5, k = w(); P.push(r * q * cos(a), r * y, r * q * sin(a)); F.push(h * (k < .3 ? 1 : .8), h * .88, h * (k > .6 ? 1 : .78)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(F, 3)); const p = new T.Points(g, new T.PointsMaterial({ map: punkt(), size: 3.2, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); p.renderOrder = -2; o.add(p); return p; }
export class Szene extends Basis {
  constructor(c) {
    super(c, ['jupiter', 'bahn', 'erde'], {
      start: { m: V(-.15, .05, -.15), w: 6.5, h: 4.8, a: 4, b: 20 }, nah: { m: V(-.15, .05, -.15), w: 6.2, h: 4.9, a: 4, b: 27 },
      rohr: { m: V(.1, 0, -2.05), w: 3, h: 4.9, a: 15, b: 33 }, jahr: { m: V(.15, .1, -1.6), w: 2.7, h: 4.55, a: 11, b: 34 }, licht: { m: V(.1, 0, -1.85), w: 2.8, h: 5.2, a: 11, b: 44 }, tempo: { m: V(0, .28, -.05), w: 2.7, h: 2.5, a: 11, b: 33 },
      erde: { m: V(0, 0, 0), w: 2.9, h: 2.75, a: 14, b: 16 } });
    this.s.environment = this.s.background = null; this.s.add(this.hg = new T.Group()); sterne(this.hg, 1500, 60, 5);
    this.jt = lade(JUPITER); this.baueJupiter(); this.baueBahn(); this.baueErde(); this.baueRohr(); this.zeig('jupiter');
  }
  baueJupiter() {
    const o = this.g.jupiter, j = this.jup = planet(this.jt, SO, { hell: 1.75 }); j.scale.set(1, .94, 1); o.add(j);
    const io = this.io = planet(lade(IOB), SO, { hell: 1.9, nacht: .004 }); io.scale.setScalar(.15); o.add(io); this.ioS = schein(o, '#ffe9a8', 0, 0, 0, .7);
    const bahn = ring(RI, .006, new T.MeshBasicMaterial({ color: '#9fb4ff', transparent: true, opacity: .42, side: T.DoubleSide, depthWrite: false })); o.add(bahn); this.spur = null;
    // Schatten: eine Röhre hinter dem Planeten, am Rand ganz schwach aufgehellt
    const l = 4.3, g = new T.CylinderGeometry(.985, .985, l, 96, 1, true); g.translate(0, l / 2, 0); const s = this.schatten = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { an: { value: 1 } }, vertexShader: 'varying vec3 n,w;varying float h;void main(){h=position.y;n=normalize(mat3(modelMatrix)*normal);vec4 a=modelMatrix*vec4(position,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}', fragmentShader: `varying vec3 n,w;varying float h;uniform float an;void main(){float v=abs(dot(normalize(n),normalize(cameraPosition-w)));float e=pow(1.-v,2.2),z=1.-smoothstep(${(l * .45).toFixed(2)},${l.toFixed(2)},h);gl_FragColor=vec4(mix(vec3(.004,.006,.014),vec3(.16,.24,.5),e),(.34+.4*e)*z*an);${ENDE}` })); s.quaternion.setFromUnitVectors(V(0, 1, 0), SO.clone().negate()); s.renderOrder = 1; o.add(s);
  }
  // Helligkeit von Io: im Schatten dunkel, der Rand des Schattens ist weich
  ioHell(w) { const p = ioOrt(w), e = p.dot(SO); if (e > 0) return 1; return stufe(.97, 1.07, p.addScaledVector(SO, -e).length()); }
  stellIo(w) { const p = ioOrt(w), h = this.ioHell(w); this.io.position.copy(p); this.io.u.hell.value = .02 + 1.9 * h; this.io.rotation.y = w; this.ioS.position.copy(p); this.ioS.material.opacity = .3 * h; this.jup.u.mond.value.set(p.x, p.y, p.z, .15); this.io.renderOrder = 2; }
  baueBahn() {
    const o = this.g.bahn, erd = this.erd = planet(lade(ERDE), V(0, 0, 1), { hell: 1.7, hauch: '#3d7dff', nacht: .16 }); erd.scale.setScalar(.085); o.add(erd); this.geist = planet(this.erd.u.bild.value, V(0, 0, 1), { hell: 1.4, hauch: '#3d7dff', nacht: .16 }); this.geist.scale.setScalar(.085); o.add(this.geist);
    const j = this.jb = planet(this.jt, V(0, 0, 1), { hell: 1.9 }); j.scale.set(.34, .32, .34); j.position.set(0, 0, -RJ); o.add(j); this.iob = new T.Mesh(new T.SphereGeometry(.03, 24, 16), new T.MeshBasicMaterial({ color: '#ffe08a' })); this.iob.position.set(-.5, 0, -RJ - .36); o.add(this.iob); this.iobS = schein(o, '#ffe08a', -.5, 0, -RJ - .36, .3); const ib = ring(.615, .004, glut('#8fa4ff', .5)); ib.position.z = -RJ; o.add(ib);
    const so = new T.Mesh(new T.SphereGeometry(.17, 48, 32), new T.MeshBasicMaterial({ color: new T.Color('#ffb84a').multiplyScalar(1.5) })); o.add(so); schein(o, '#ffcf7a', 0, 0, 0, 1.25).material.opacity = .75; schein(o, '#ff9a3c', 0, 0, 0, 2.6).material.opacity = .2;
    o.add(ring(1, .006, glut('#7fa0ff', .8))); const jb = ring(RJ, .008, glut('#7fa0ff', .55), 50 * G, 80 * G); o.add(jb);
    // Säulen: so viele Minuten kam Io zu spät. Ringe: so viele wären es beim eingestellten Tempo.
    this.saeulen = MESS.map(t => { const g = new T.Group(), [x, z] = erdort(t), h = max(.012, spaet(t) * HOCH), k = new T.Mesh(new T.CylinderGeometry(.026, .026, 1, 24).translate(0, .5, 0), this.st.goldS ||= new T.MeshBasicMaterial({ color: '#f2b62c' })), d = new T.Mesh(new T.SphereGeometry(.026, 20, 12), new T.MeshBasicMaterial({ color: '#ffe3a0' })); k.scale.y = h; d.position.y = h; const r = new T.Mesh(new T.TorusGeometry(.055, .011, 12, 40).rotateX(PI / 2), new T.MeshBasicMaterial({ color: '#8fd0ff' })); g.add(k, d, r); g.position.set(x, 0, z); o.add(g); return { t, g, k, d, r, h, a: 0 }; });
    this.gruen = new T.Color('#62f09a'); this.hellblau = new T.Color('#8fd0ff');
    // Strahl und Wellenfront
    this.strahl = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2).translate(0, 0, -.5), glut('#ffe08a', .55)); o.add(this.strahl); this.front = new T.Mesh(new T.PlaneGeometry(2.7, .5, 90, 1).rotateX(-PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { r: { value: 1 }, an: { value: 0 } }, vertexShader: 'varying vec2 q;uniform float r;void main(){q=vec2(position.x/1.35,position.z/.5+.5);float a=q.x*min(1.3,1.25/max(r,.3));float e=r-(1.-q.y)*.42;gl_Position=projectionMatrix*modelViewMatrix*vec4(sin(a)*e,0.,cos(a)*e,1.);}', fragmentShader: 'varying vec2 q;uniform float an;void main(){float k=pow(q.y,5.)+.6*smoothstep(.93,.99,q.y);gl_FragColor=vec4(vec3(1.,.83,.42)*k*(1.-pow(abs(q.x),3.))*an,1.);}' })); this.front.position.z = -RJ; this.front.frustumCulled = false; o.add(this.front);
    this.da = [0, 1].map(() => schein(o, '#ffe08a', 0, 0, 0, .8)); this.blink = [0, 0];
  }
  baueErde() {
    const o = this.g.erde, e = this.erdeG = planet(this.erd.u.bild.value, V(-.35, .35, .87).normalize(), { hell: 1.75, hauch: '#4a8dff', nacht: .02 }); e.rotation.y = -PI / 2 - .25; o.add(e); const w = this.licht = new T.Mesh(new T.TorusGeometry(1.06, .022, 16, 260), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { w: { value: 0 }, an: { value: 0 }, l: { value: 1 } }, vertexShader: 'varying float a;void main(){a=atan(position.y,position.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float a;uniform float w,an,l;void main(){float d=mod(w-a,6.28318);float k=exp(-d/l);gl_FragColor=vec4(mix(vec3(1.,.62,.18),vec3(1.,.97,.85),k)*k*an*1.6,1.);}' })); const k = this.kreis = new T.Group(); k.rotation.set(PI / 2 - .5, .22, 0); k.add(w); k.add(new T.Mesh(new T.TorusGeometry(1.06, .004, 8, 200), glut('#9fb4ff', .45))); o.add(k); this.kopf = schein(k, '#fff0c0', 1.06, 0, 0, .42);
  }
  // ---------- Blick durchs Fernrohr, liegt als runde Scheibe über dem Bild ----------
  baueRohr() {
    const s = this.rs = new T.Scene(), k = this.rk = new T.OrthographicCamera(0, 1, 1, 0, -10, 10), g = this.rg = new T.Group(); s.add(g); g.add(new T.Mesh(new T.CircleGeometry(1, 96), new T.MeshBasicMaterial({ color: '#03050b' }))); this.rohrRand = new T.Mesh(new T.RingGeometry(.985, 1.05, 96), new T.MeshBasicMaterial({ color: '#c9d2e0' })); g.add(this.rohrRand, new T.Mesh(new T.RingGeometry(1.05, 1.075, 96), new T.MeshBasicMaterial({ color: '#3c4454' })));
    const w = wuerfler(12); for (let i = 0; i < 16; i++) { const a = w() * 6.3, r = .25 + .68 * w(), q = new T.Mesh(new T.CircleGeometry(.006 + .008 * w(), 8), new T.MeshBasicMaterial({ color: '#8d97ad' })); q.position.set(r * cos(a), r * sin(a), .1); g.add(q); }
    const j = this.rj = new T.Mesh(new T.SphereGeometry(.36, 64, 48), new T.ShaderMaterial({ uniforms: { bild: { value: this.jt }, dreh: { value: 0 } }, vertexShader: 'varying vec2 q;varying vec3 n;void main(){q=uv;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 q;varying vec3 n;uniform sampler2D bild;uniform float dreh;void main(){float l=max(n.z*.96+n.x*.28,0.);gl_FragColor=vec4(texture2D(bild,vec2(q.x+dreh,q.y)).rgb*1.6*pow(l,.55),1.);${ENDE}` })); j.scale.set(1, .94, .2); j.position.set(.24, 0, .5); g.add(j);
    this.ri = new T.Mesh(new T.CircleGeometry(.042, 32), new T.MeshBasicMaterial({ color: '#ffe9a8', transparent: true })); this.ri.position.set(-.5, 0, .6); g.add(this.ri); this.riS = new T.Mesh(new T.PlaneGeometry(.5, .5), new T.MeshBasicMaterial({ map: punkt(), color: '#ffd76a', transparent: true, blending: T.AdditiveBlending, depthWrite: false })); this.riS.position.set(-.5, 0, .55); g.add(this.riS);
    // Zielkreis um die Stelle, an der Io erscheinen soll
    this.rz = new T.Mesh(new T.RingGeometry(.125, .137, 48), new T.MeshBasicMaterial({ color: '#8fd0ff', transparent: true, opacity: .8 })); this.rz.position.set(-.5, 0, .58); g.add(this.rz);
  }
  setze(f) { super.setze(f); const r = this.rr = min(f.w * .25, f.h * .24, 150); this.rx = f.x + r * 1.12 + 6; this.ry = f.y + r * 1.12 + 4; this.rk.right = this.w; this.rk.top = this.h; this.rk.updateProjectionMatrix(); this.rg.position.set(this.rx, this.h - this.ry, 0); this.rg.scale.set(r, r, 1); }
  male() { const e = this.r; e.setClearColor('#04050b', 1); this.hg.position.copy(this.k.position); e.render(this.s, this.k); if (this.rohr > .01 && this.jetzt === 'bahn') { const k = glatt(this.rohr); this.rg.scale.set(this.rr * k, this.rr * k, 1); e.autoClear = false; e.clearDepth(); e.render(this.rs, this.rk); e.autoClear = true; } }
  // ---------- Takt ----------
  stell(Z, dt) {
    this.kamera(dt); const o = this.jetzt, ab = k => exp(-dt * k);
    if (o === 'jupiter') { this.stellIo(Z.io); this.jup.rotation.y = .9 + Z.io * 4.27 * .25; }
    if (o === 'bahn') {
      const setz = (e, t) => { const [x, z] = erdort(t); e.position.set(x, 0, z); e.u.so.value.set(-x, 0, -z).normalize(); }; setz(this.erd, Z.tag); this.erd.visible = !Z.ohneErde; this.erd.rotation.y = Z.tag * 1.7 - 1.4; this.jb.rotation.y = this.t * .12; this.rj.material.uniforms.dreh.value = -this.t * .012;
      this.geist.visible = !!Z.geist; if (Z.geist) setz(this.geist, 0); this.rohr = (this.rohr || 0) + ((Z.rohr ? 1 : 0) - (this.rohr || 0)) * (1 - ab(7)); this.ri.material.opacity = Z.io2; this.riS.material.opacity = Z.io2 * .55; this.rz.material.opacity = .8 * (1 - Z.io2); this.iob.material.color.setRGB(1, .8, .35).multiplyScalar(.12 + .88 * Z.io3); this.iobS.material.opacity = .9 * Z.io3; 
      const gut = Z.ringe && abs(Z.ganz - GANZ) < .01; for (const q of this.saeulen) { const ziel = q.t <= Z.bis + .5 && Z.saeulen ? 1 : 0; q.a += (ziel - q.a) * (1 - ab(8)); q.g.visible = q.a > .01; q.k.scale.y = max(.001, q.h * q.a); q.d.position.y = q.h * q.a; q.r.visible = !!Z.ringe; if (Z.ringe) { q.r.position.y = spaet(q.t, Z.ganz) * HOCH; q.r.material.color.copy(gut ? this.gruen : this.hellblau); } }
      const l = this.strahl, zu = V(...[erdort(Z.tag)].flatMap(([x, z]) => [x, 0, z])), von = V(0, 0, -RJ); l.visible = !!Z.strahl; if (Z.strahl) { l.position.copy(von); l.lookAt(zu); l.rotateY(PI); l.scale.set(.012, 1, von.distanceTo(zu)); l.material.opacity = verdeckt(Z.tag) ? .25 : 1; }
      this.front.visible = Z.front > 0; if (Z.front > 0) { this.front.material.uniforms.r.value = max(.02, Z.front); this.front.material.uniforms.an.value = Z.frontAn; } [0, Z.tag].forEach((t, i) => { const [x, z] = erdort(t); this.blink[i] *= ab(1.1); const s = this.da[i]; s.position.set(x, 0, z); s.material.opacity = min(1, this.blink[i]); s.scale.setScalar(.35 + .5 * (1 - this.blink[i])); });
    }
    if (o === 'erde') { const u = this.licht.material.uniforms; u.w.value = (Z.kreis % 1) * 2 * PI - PI; u.an.value = Z.glanz; u.l.value = Z.schweif; const a = u.w.value; this.kopf.position.set(1.06 * cos(a), 1.06 * sin(a), 0); this.kopf.material.opacity = Z.glanz; }
  }
}
