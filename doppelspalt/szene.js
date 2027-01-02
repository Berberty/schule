// 3D: Vakuumkammer, Sandkiste mit zwei Schlitzen, Wellenwanne, Doppelspalt mit Schirm
import * as T from '../saturn-v/lib/three.module.min.js';
import { bauer, dreher, leitung, leinwand } from './buehne.js';
import { Basis, V, G, PI, sin, cos, min, max, abs, exp, sqrt, hypot, floor, round, klemm, glatt, stufe, std, phys, sektor, kasten, rund, liegend, Schwarm, schein, wuerfler } from './basis.js';
import { dichte, ohneStreifen, verteiler, damm, RAND } from './rechnung.js';
export const H = 3.4, D = .8, B = D * 50 / 280, SX = 3, P = SX / RAND, LAM = P * D / H;      // Höhe der Spalte über dem Schirm, Spaltabstand, Spaltbreite, halbe Schirmbreite, Streifenabstand, Wellenlänge in Einheiten des Modells
const N = 6235, X0 = 1.15, SL = 1.3, GX = 1.15, WZ = -1.5, WL = .8, VORN = 2.9;
const TW = 1200, TH = 720;
export class Szene extends Basis {
  constructor(c) {
    super(c, ['geraet', 'sand', 'wasser', 'spalt'], {
      vorn: { m: V(.1, .1, 0), w: 6, h: 8.9, a: 22, b: 10 }, sand: { m: V(0, 1.72, 0), w: 6.7, h: 6.4, a: 12, b: 24 }, wasser: { m: V(0, .1, .3), w: 6.9, h: 5.6, a: 0, b: 46 },
      spalt: { m: V(0, 2.02, 0), w: 6.7, h: 7, a: 0, b: 33 }, licht: { m: V(0, 2.2, 0), w: 6.7, h: 6.9, a: 0, b: 17 }, seite: { m: V(0, 2.3, 0), w: 6.7, h: 6.9, a: 0, b: 20 } });
    this.baueGeraet(); this.baueSand(); this.baueWasser(); this.baueSpalt(); this.zeig('geraet');
  }
  // ---------- Vakuumkammer, vorn aufgeschnitten ----------
  baueGeraet() {
    const o = this.g.geraet, s = this.st, m = bauer(o), A = 58 * G, ring = (p, mat) => m(sektor(p, A, 2 * PI - A, 60), mat), voll = (p, mat, n = 72) => m(dreher(p, n), mat);
    const flansch = (y, r) => { ring(kasten(.96, r, y - .13, y - .01, .025), s.stahl); ring(kasten(.96, r, y + .01, y + .13, .025), s.stahl); ring(kasten(.99, r - .05, y - .012, y + .012, .002), s.kupfer); for (let i = 0; i < 16; i++) { const w = A + (i + .5) / 16 * (2 * PI - 2 * A), x = (r - .11) * sin(w), z = (r - .11) * cos(w); m(new T.CylinderGeometry(.045, .045, .06, 6), s.eisen, x, y + .16, z); m(new T.CylinderGeometry(.045, .045, .06, 6), s.eisen, x, y - .16, z); } };
    ring([[.92, -2.9], [.99, -2.9], [.99, 2.5], [.92, 2.5]], s.stahl); ring([[.9, -2.9], [.919, -2.9], [.919, 2.5], [.9, 2.5]], s.matt); for (const y of [2.5, .55, -2.9]) flansch(y, 1.3);
    // Elektronenquelle oben
    voll([[0, 4.05], [.72, 4.05], [.78, 3.98], [.78, 2.78], [.74, 2.72], [.5, 2.72], [.5, 2.64], [0, 2.64]], s.stahl); voll([[0, 4.3], [.3, 4.3], [.34, 4.25], [.34, 4.05], [0, 4.05]], s.keramik); m(leitung([[0, 4.28, 0], [.1, 4.7, -.1], [.9, 4.75, -.7], [1.5, 3.2, -1.2], [1.6, 0, -1.3]], .085), s.dunkel);
    voll([[0, 2.64], [.3, 2.64], [.33, 2.6], [.33, 2.05], [.22, 1.98], [.05, 1.98], [.05, 2.02], [0, 2.02]], s.keramik); for (const y of [1.78, 1.6, 1.42]) voll([[.14, y - .05], [.42, y - .05], [.45, y - .02], [.45, y + .02], [.42, y + .05], [.14, y + .05], [.14, y - .05]], s.gold); for (const w of [70, 180, 290]) m(new T.CylinderGeometry(.03, .03, 1.3, 12), s.keramik, .38 * sin(w * G), 1.98, .38 * cos(w * G));
    this.quelle = schein(o, '#9fdcff', 0, 1.98, .06, .5);
    // Doppelspalt auf einem Halter, von der Seite eingeschoben
    const halter = m(liegend(rund(1.05, .8, .07, .06, [[0, 0, .34, .34]])), s.matt, 0, -.15, 0); m(liegend(rund(.5, .5, .03, .03, [[-.035, 0, .018, .26], [.035, 0, .018, .26]])), s.gold, 0, -.1, 0); for (const [x, z] of [[-.4, -.3], [.4, -.3], [-.4, .3], [.4, .3]]) m(new T.CylinderGeometry(.045, .045, .05, 6), s.eisen, x, -.09, z);
    const quer = (r, l, mat, x, y = -.15) => { const q = m(new T.CylinderGeometry(r, r, l, 32), mat, x, y, 0); q.rotation.z = PI / 2; return q; }; quer(.045, 1.1, s.stahl, 1.05); quer(.24, .5, s.stahl, 1.2); quer(.4, .1, s.stahl, 1.46); quer(.4, .1, s.stahl, 1.6); quer(.2, .5, s.dunkel, 1.88); quer(.27, .2, s.matt, 2.2); quer(.05, .12, s.stahl, 2.36);
    // Schirm und Kamera
    voll([[0, -2.5], [.74, -2.5], [.78, -2.46], [.78, -2.36], [.74, -2.32], [.66, -2.32], [.66, -2.36], [0, -2.36]], s.matt); this.kl = this.schirmstoff(); const k = m(new T.CylinderGeometry(.65, .65, .02, 64), new T.MeshStandardMaterial({ color: '#15352b', roughness: .18, metalness: .2, emissive: '#3dffb0', emissiveIntensity: .12 }), 0, -2.345, 0); k.castShadow = false;
    for (const w of [80, 180, 280]) m(new T.CylinderGeometry(.04, .04, .4, 12), s.keramik, .55 * sin(w * G), -2.7, .55 * cos(w * G)); voll([[0, -3.04], [1.28, -3.04], [1.3, -3.06], [1.3, -3.14], [0, -3.14]], s.stahl); voll([[0, -3.14], [.42, -3.14], [.42, -3.6], [.5, -3.64], [.5, -4.1], [0, -4.1]], s.dunkel);
    // Pumpe hinten, Tisch
    const pr = new T.Mesh(new T.CylinderGeometry(.45, .45, 1.3, 40), s.stahl); pr.rotation.x = PI / 2; pr.position.set(0, -1.3, -1.5); o.add(pr); m(new T.CylinderGeometry(.75, .75, 1.7, 48), s.matt, 0, -1.7, -2.4); for (let i = 0; i < 7; i++) m(new T.TorusGeometry(.76, .02, 8, 48).rotateX(PI / 2), s.dunkel, 0, -2.3 + i * .2, -2.4);
    for (const [x, z] of [[-1.5, 1], [1.5, 1], [-1.5, -1.2], [1.5, -1.2]]) m(rund(.2, 1.1, .2, .03), s.matt, x, -3.68, z); m(liegend(rund(3.5, 2.9, .14, .1, [[0, .05, 2.2, 2.2]])), s.matt, 0, -3.08, -.05); m(liegend(rund(6.4, 5, .34, .1)), s.dunkel, 0, -4.42, -.4); m(liegend(rund(6.4, 5, .03, .1)), s.matt, 0, -4.235, -.4); m(new T.CylinderGeometry(40, 40, .1, 48), s.boden, 0, -4.66, 0);
  }
  schirmstoff() { return 0; }
  // ---------- Sandkiste ----------
  baueSand() {
    const o = this.g.sand, s = this.st, m = bauer(o), sand = std({ color: '#d8b377', roughness: .95 }), y0 = 3.2, acryl = s.glas; this.wf = wuerfler(7);
    m(liegend(rund(6.2, 4, .16, .1)), s.schwarz, 0, -.08, 0); m(liegend(rund(4.6, 1.9, .1, .03, [[-X0, 0, .12, SL], [X0, 0, .12, SL]])), s.stahl, 0, y0, 0);                 // Tisch, Kistenboden mit zwei Schlitzen
    m(rund(4.6, .95, .07, .02), s.stahl, 0, y0 + .52, -.915); for (const x of [-2.265, 2.265]) { const q = m(rund(1.76, .95, .07, .02), s.stahl, x, y0 + .52, 0); q.rotation.y = PI / 2; } m(rund(4.6, .95, .05, .02), acryl, 0, y0 + .52, .925).castShadow = false;
    for (const x of [-2.55, 2.55]) for (const z of [-1, 1]) m(new T.CylinderGeometry(.06, .06, y0 + .2, 24), s.matt, x, (y0 + .2) / 2, z); for (const z of [-1, 1]) { const q = m(new T.CylinderGeometry(.045, .045, 5.1, 20), s.matt, 0, y0 - .1, z); q.rotation.z = PI / 2; }
    for (const x of [-X0, X0]) { const r = m(liegend(rund(.34, SL + .1, .03, .02)), s.eisen, x, y0 - .07, 0); (this.riegel ||= []).push(r); }
    // Sand in der Kiste: Körper, der sinkt, mit Rinne über jedem Schlitz
    const g = this.kiste = new T.PlaneGeometry(4.44, 1.78, 90, 24).rotateX(-PI / 2); this.kisteN = m(g, sand, 0, 0, 0); this.sandV = m(new T.PlaneGeometry(4.44, 1, 90, 1), sand, 0, 0, .895); this.sandV.castShadow = false;
    const d = this.daemme = new T.PlaneGeometry(5.6, 3.7, 150, 90).rotateX(-PI / 2); this.rau = Float32Array.from({ length: d.attributes.position.count }, () => this.wf() - .5); m(d, sand, 0, 0, 0);
    const korn = this.korn = new T.InstancedMesh(new T.IcosahedronGeometry(.024, 0), sand, 900); korn.frustumCulled = false; o.add(korn); this.kd = Array.from({ length: 900 }, (_, i) => ({ s: i & 1 ? 1 : -1, x: this.wf() - .5, z: this.wf() - .5, v: this.wf() - .5, t: this.wf() })); this.sandMenge = -1; this.sandAuf = 0;
  }
  sandbild(m, auf) {
    const y0 = 3.25; if (abs(m - this.sandMenge) > .002 || m === 0 && this.sandMenge !== 0) { this.sandMenge = m; let p = this.daemme.attributes.position; for (let i = 0; i < p.count; i++) { const h = damm(p.getX(i), p.getZ(i), m, X0, SL); p.setY(i, h > 0 ? h + this.rau[i] * .035 * min(1, h * 8) : -.02); } p.needsUpdate = true; this.daemme.computeVertexNormals();
      const ob = x => y0 + .72 - .34 * m - .22 * stufe(0, .25, m) * (exp(-(((x - X0) / .32) ** 2)) + exp(-(((x + X0) / .32) ** 2))); p = this.kiste.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, ob(p.getX(i)) + (this.rau[i] || 0) * .02); p.needsUpdate = true; this.kiste.computeVertexNormals(); p = this.sandV.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, i < 91 ? ob(p.getX(i)) : y0 - .195 + .2); p.needsUpdate = true; }
    const M = new T.Matrix4(); this.kd.forEach((k, i) => { const yo = y0 - .12, t = (this.t * 1.15 + k.t) % 1 * .8, y = yo - 4.9 * 1.25 * t * t - .5 * t, x = k.s * X0 + k.x * .1 + k.v * .16 * t, z = k.z * (SL - .05), da = auf > .5 && y > damm(x, z, max(.001, m), X0, SL) + .02; M.makeTranslation(da ? x : 99, da ? y : 99, z); this.korn.setMatrixAt(i, M); }); this.korn.instanceMatrix.needsUpdate = true;
    this.riegel.forEach((r, i) => { r.position.x = (i ? 1 : -1) * (X0 + .42 * auf); });                     // Riegel schieben sich unter dem Boden nach außen
  }
  // ---------- Wellenwanne ----------
  baueWasser() {
    const o = this.g.wasser, s = this.st, m = bauer(o), W = 6.6, L = 6.2, rahmen = (w, h, d, x, y, z) => m(rund(w, h, d, .03), s.stahl, x, y, z); rahmen(W + .3, .8, .12, 0, -.15, -L / 2 - .07); rahmen(W + .3, .62, .12, 0, -.24, L / 2 + .07); for (const x of [-1, 1]) { const q = rahmen(L + .02, .8, .12, x * (W / 2 + .07), -.15, 0); q.rotation.y = PI / 2; }
    m(liegend(rund(W + .2, L + .2, .1, .03)), s.schwarz, 0, -.52, 0); m(new T.CylinderGeometry(40, 40, .1, 48), s.boden, 0, -1.2, 0);
    const u = this.wu = { t: { value: 0 }, auf: { value: new T.Vector2(0, 0) }, seit: { value: new T.Vector2(0, 0) }, an: { value: 0 } };
    const wasser = new T.Mesh(new T.PlaneGeometry(W, L, 1, 1).rotateX(-PI / 2), new T.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 p;uniform float t,an;uniform vec2 auf,seit;
const float K=6.28318/${WL},V0=1.25,GX=${GX},WZ=${WZ.toFixed(2)};
float quell(vec2 q,float a,float s){float r=length(q)+.12;float vor=smoothstep(0.,.5,V0*s-r);float w=.55+.45*q.y/r;return a*vor*w*sin(K*(r-V0*t))*.62/sqrt(r+.25);}
float hoch(vec2 q){if(q.y<WZ)return an*.36*sin(K*((q.y-WZ)-V0*t));return an*(quell(q-vec2(-GX,WZ),auf.x,seit.x)+quell(q-vec2(GX,WZ),auf.y,seit.y));}
void main(){vec2 q=p.xz;float e=.012,h=hoch(q);float dx=(hoch(q+vec2(e,0.))-h)/e,dz=(hoch(q+vec2(0.,e))-h)/e;float zit=.05*sin(q.x*9.+t*1.3)*sin(q.y*8.-t*1.1);vec3 n=normalize(vec3(-dx*.3+zit*.2,1.,-dz*.3));vec3 b=normalize(cameraPosition-p);
float f=.04+.96*pow(1.-max(dot(n,b),0.),4.);vec3 r=reflect(-b,n);vec3 him=mix(vec3(.05,.09,.16),vec3(.62,.8,1.),smoothstep(.25,1.,r.y))*(.5+.7*smoothstep(-.2,.9,-r.z));vec3 tief=mix(vec3(.004,.045,.085),vec3(.03,.27,.36),.5+h*1.1);
vec3 l=normalize(vec3(.5,.75,-.55));float g=pow(max(dot(r,l),0.),60.);gl_FragColor=vec4(tief+him*f*1.25+vec3(1.,.93,.8)*g*.75,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); wasser.position.y = -.02; o.add(wasser);
    const wand = std({ color: '#c8742f', roughness: .5 }), LB = .5, k = (x0, x1) => m(rund(x1 - x0, .8, .16, .02), wand, (x0 + x1) / 2, -.05, WZ); k(-W / 2, -GX - LB / 2); k(-GX + LB / 2, GX - LB / 2); k(GX + LB / 2, W / 2);
    this.tor = [-GX, GX].map(x => { const t = new T.Group(); m(rund(LB - .03, .8, .1, .02), s.weiss, 0, 0, 0, t); m(new T.TorusGeometry(.09, .022, 10, 24), s.stahl, 0, .47, 0, t); t.position.set(x, -.05, WZ); o.add(t); return t; }); this.torauf = [0, 0];
    const balken = this.wellenmacher = m(new T.CylinderGeometry(.13, .13, W - .3, 32), s.matt, 0, 0, -L / 2 + .22); balken.rotation.z = PI / 2;
    // Korken auf dem Wasser, dahinter zeigt ein Lichtband, wie weit sie auf und ab gehen
    this.korken = []; const kork = std({ color: '#f2f4f7', roughness: .5 }), rot = std({ color: '#e0442f', roughness: .45 }); for (let i = -7; i <= 7; i++) { const g = new T.Group(), x = i * .42; m(new T.SphereGeometry(.13, 24, 12, 0, 2 * PI, 0, PI / 2), rot, 0, 0, 0, g); m(new T.SphereGeometry(.13, 24, 12, 0, 2 * PI, PI / 2, PI / 2), kork, 0, 0, 0, g); o.add(g); const b = new T.Mesh(new T.PlaneGeometry(.1, 1), new T.MeshBasicMaterial({ color: '#ffc52e', transparent: true, opacity: .8, depthWrite: false })); b.position.set(x, 0, VORN - .16); b.renderOrder = 3; o.add(b); this.korken.push({ g, b, x, a: 0 }); }
  }
  wasserHoch(x, z, t) { let re = 0, im = 0; for (const i of [0, 1]) { const q = x - (i ? GX : -GX), y = z - WZ, r = hypot(q, y) + .12, vor = stufe(0, .5, 1.25 * this.wu.seit.value.getComponent(i) - r), a = this.wu.auf.value.getComponent(i) * vor * (.55 + .45 * y / r) * .62 / sqrt(r + .25), K = 2 * PI / WL; re += a * sin(K * (r - 1.25 * t)); im += a * cos(K * (r - 1.25 * t)); } return [re, hypot(re, im)]; }
  wasserbild(Z, dt) { const u = this.wu; u.t.value += dt; u.an.value = min(1, u.an.value + dt); const ziel = Z.tore; ziel.forEach((a, i) => { this.torauf[i] += (a - this.torauf[i]) * (1 - exp(-dt * 4)); this.tor[i].position.y = -.05 + this.torauf[i] * .95; const o = this.torauf[i] > .6 ? 1 : 0, alt = u.auf.value.getComponent(i); u.auf.value.setComponent(i, alt + (o - alt) * min(1, dt * 4)); u.seit.value.setComponent(i, o ? u.seit.value.getComponent(i) + dt : 0); }); this.wellenmacher.position.y = .06 + .07 * sin(u.t.value * 2 * PI * 1.25 / WL); for (const k of this.korken) { const [h, a] = this.wasserHoch(k.x, VORN, u.t.value); k.a += (a - k.a) * min(1, dt * 3); k.g.position.set(k.x, .15 + h * .4, VORN); k.b.scale.y = max(.02, .8 * k.a); k.b.position.y = .2; } }
  wasserFertig(beide) { this.torauf = [1, beide ? 1 : 0]; this.wu.auf.value.set(1, beide ? 1 : 0); this.wu.seit.value.set(50, beide ? 50 : 0); this.wu.an.value = 1; }
  // ---------- Doppelspalt und Schirm, stark vergrößert ----------
  baueSpalt() {
    const o = this.g.spalt, s = this.st, m = bauer(o);
    // Schirm: dunkles Leuchtglas in Metallrahmen, darüber das Bild der Treffer
    m(liegend(rund(2 * SX + .5, 4.1, .22, .12)), s.matt, 0, -.13, 0); m(liegend(rund(2 * SX + .14, 3.74, .04, .05)), phys({ color: '#0b1a17', roughness: .22, clearcoat: .5 }), 0, 0, 0);
    for (const x of [-1, 1]) for (const z of [-1, 1]) m(new T.CylinderGeometry(.06, .06, .05, 6), s.eisen, x * (SX + .15), .0, z * 1.94);
    this.cv = leinwand(TW, TH, () => { }); this.cx = this.cv.getContext('2d'); this.tx = new T.CanvasTexture(this.cv); this.tx.colorSpace = T.SRGBColorSpace; this.tx.anisotropy = 4; const bild = new T.Mesh(new T.PlaneGeometry(2 * SX, 3.6).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: this.tx, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); bild.position.y = .028; bild.renderOrder = 2; o.add(bild);
    const blob = (f, k) => leinwand(32, 32, g => { const v = g.createRadialGradient(16, 16, 0, 16, 16, 16); v.addColorStop(0, '#fff'); v.addColorStop(.28, f); v.addColorStop(k, f + '40'); v.addColorStop(1, f + '00'); g.fillStyle = v; g.fillRect(0, 0, 32, 32); }); this.blob = [blob('#5dffb5', .55), blob('#ffa53a', .55)];
    const w = wuerfler(2013); this.zu = Array.from({ length: N }, () => ({ a: w(), b: w(), c: w(), d: w() })); this.bildJetzt = '';
    // Wand: Siliziumrahmen mit hauchdünner vergoldeter Haut, zwei Spalte mit Stützsteg in der Mitte
    const L = .78, off = D / 2; this.haut = m(liegend(rund(2.5, 1.9, .05, .02, [[-off, .42, B, L], [off, .42, B, L], [-off, -.42, B, L], [off, -.42, B, L]])), std({ color: '#f0c66a', metalness: .7, roughness: .38, emissive: '#5a3c0c', emissiveIntensity: .35 }), 0, H, 0); m(liegend(rund(4.5, 2.7, .16, .1, [[0, 0, 2.3, 1.72]])), std({ color: '#3c4454', metalness: .75, roughness: .3 }), 0, H - .11, 0);
    for (const x of [-1, 1]) { m(rund(.24, H + .5, .24, .03), s.matt, x * 2.9, H / 2 - .28, -1.35 - .95); m(rund(.24, .12, 2.5, .03), s.matt, x * 2.1, H - .25, -1.2).visible = true; const q = m(rund(1.05, .24, .24, .03), s.matt, x * 2.5, H - .25, -2.3); q.castShadow = true; }
    // Schieber über dem linken Spalt
    this.schieber = new T.Group(); m(liegend(rund(1.5, 2.1, .05, .02)), s.stahl, -.75, 0, 0, this.schieber); m(rund(.9, .16, .16, .02), s.matt, -1.1, .1, 0, this.schieber); o.add(this.schieber);
    // Düse der Elektronenquelle
    m(dreher([[.07, 0], [.34, .02], [.5, .34], [.56, .4], [.56, 1.3], [.5, 1.36], [0, 1.36]], 64), s.stahl, 0, 5.35, 0); m(dreher([[.57, .55], [.62, .58], [.62, .82], [.57, .85]], 64), s.keramik, 0, 5.35, 0); this.blitz = schein(o, '#9fdcff', 0, 5.33, .05, 1.1);
    // Lichtstrahl zum Nachsehen, dicht unter den Spalten
    const q = this.laser = new T.Group(); o.add(q); const quer = (r, l, mat, x) => { const k = m(new T.CylinderGeometry(r, r, l, 32), mat, x, 0, 0, q); k.rotation.z = PI / 2; return k; }; quer(.17, .7, s.dunkel, -2.75); quer(.1, .14, s.stahl, -2.35); quer(.15, .3, s.dunkel, 2.75); q.position.y = H - .66; this.licht = quer(.07, 5, new T.MeshBasicMaterial({ color: '#8fc2ff', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), .1); this.licht.castShadow = this.licht.receiveShadow = false; this.auge = [-off, off].map(x => schein(o, '#ffb14a', x, H - .64, .05, 1.3)); this.augen = [0, 0];
    // Welle eines einzelnen Elektrons, Schnitt durch die Mitte
    this.ww = { weg: { value: -3 }, an: { value: 0 } }; const wg = new T.PlaneGeometry(2 * SX, 5.35); wg.translate(0, 5.35 / 2, 0); this.wl = new T.Mesh(wg, new T.ShaderMaterial({ uniforms: this.ww, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, vertexShader: 'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 q;uniform float weg,an;const float K=6.28318/${LAM.toFixed(5)},H=${H.toFixed(2)},D=${D.toFixed(3)},B=${B.toFixed(4)},PI=3.14159;
float sinc(float x){x*=PI;return abs(x)<.001?1.:sin(x)/x;}
vec2 teil(float x,float s,float x0){float d=x-x0,r=s+d*d/(2.*s),a=sinc(B*d/(${LAM.toFixed(5)}*s));float u=(weg-r)/.62;float f=K*(r-weg);return a*exp(-u*u)*vec2(cos(f),sin(f));}
void main(){float s=H-q.y;vec2 w=vec2(0.);if(s<0.){float u=(weg-s)/.62,b=.16+.28*(1.+s/1.95);float f=K*(s-weg);w=1.35*exp(-u*u-q.x*q.x/(b*b))*vec2(cos(f),sin(f));}else if(s>.02){w=(teil(q.x,s,-D*.5)+teil(q.x,s,D*.5))*min(1.,sqrt(.55/(s+.1))+.36);}
float i=dot(w,w);float l=.55+.45*w.x/max(.001,sqrt(i));gl_FragColor=vec4(vec3(.36,.78,1.)*i*l*an*1.5+vec3(1.)*i*i*.12*an,1.);}` })); this.wl.renderOrder = 4; o.add(this.wl);
    this.trefferS = schein(o, '#8dffcc', 0, .08, 0, .8); this.einzel = [];
  }
  // Treffer zeichnen. n: wie viele, offen: linker Spalt, sehen: Anteil der beobachteten Elektronen, matt: Helligkeit
  schirmbild(n, offen = 1, sehen = 0, matt = 1, liste = null) {
    const k = [n, offen.toFixed(3), sehen.toFixed(3), matt.toFixed(2), liste ? liste.length : ''].join(); if (k === this.bildJetzt) return; this.bildJetzt = k; const x = this.cx; x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH); x.globalCompositeOperation = 'lighter';
    if (this.vs !== offen) { this.vs = offen; this.v1 = verteiler(u => dichte(u, offen)); this.v2 ||= verteiler(u => ohneStreifen(u)); } let rate = (1 + offen) / 2; this.gezaehlt = 0; this.an = 0; this.gesehen = 0;
    const g = liste ? 46 : n < 12 ? 46 : max(13, 46 - 15 * Math.log10(n / 12)), al = matt * (n > 2000 ? .62 : .95); x.globalAlpha = al; const q = liste || this.zu; for (let i = 0; i < n; i++) { const z = q[i]; if (!liste && z.d > rate) continue; const s = z.c < sehen ? 1 : 0, u = z.u ?? (s ? this.v2 : this.v1)(z.a); this.an++; this.gesehen += s; if (abs(abs(u) - .5) < .12) this.gezaehlt++; x.drawImage(this.blob[s], (u / RAND + 1) / 2 * TW - g / 2, (.07 + .86 * z.b) * TH - g / 2, g, g); }
    this.tx.needsUpdate = true;
  }
  ort(z) { const u = z.u ?? this.v1(z.a); return V(u * P, .06, (.07 + .86 * z.b - .5) * 3.6); }
  schuss(z, leise) { this.blitzt = leise ? .5 : 1; }
  trifft(z) { this.trefferS.position.copy(this.ort(z)); this.tr = 1; }
  // ---------- Takt ----------
  stell(Z, dt) {
    this.kamera(dt); const o = this.jetzt, ab = k => exp(-dt * k);
    if (o === 'geraet') this.quelle.material.opacity = .7 + .15 * sin(this.t * 2);
    if (o === 'sand') this.sandbild(Z.sand || 0, this.riegelAuf = (this.riegelAuf ?? 0) + ((Z.riegel || 0) - (this.riegelAuf ?? 0)) * (1 - ab(5)));
    if (o === 'wasser') this.wasserbild(Z, dt);
    if (o === 'spalt') {
      this.blitzt = (this.blitzt || 0) * ab(5); this.blitz.material.opacity = .25 + this.blitzt * .75; this.blitz.scale.setScalar(.7 + this.blitzt); this.tr = (this.tr || 0) * ab(2.4); this.trefferS.material.opacity = min(1, this.tr * 1.2);
      this.schieber.visible = !!Z.mitSchieber; this.schieber.position.set(-D / 2 - B / 2 - .06 + (B + .1) * (Z.zu || 0), H + .1, 0); this.laser.visible = !!Z.mitLicht; this.licht.material.opacity = .75 * (Z.sehen || 0) ** .7; this.augen.forEach((a, i) => { this.augen[i] = a * ab(5); this.auge[i].material.opacity = min(1, a * 1.3); }); this.wl.visible = this.ww.an.value > .001;
    }
  }
}
