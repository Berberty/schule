// Ölraffinerie in Echtzeit (three.js), gebaut wie ein aufgeschnittenes Modell. x von links (Rohöl) nach rechts (Tanks), y nach oben, z zum Betrachter. Freier Entwurf, keine bestimmte Anlage.
import * as T from '../saturn-v/lib/three.module.min.js';
import { SORTEN, anteil } from './physik.js';
import { zeichner, bauer, dreher, leinwand, einpassen, aufsBild } from './buehne.js';
import { Glanz } from './glanz.js';
import { Lupe4, Erde } from './tiefer.js';
const { sin, cos, min, max, PI, sqrt, floor, abs, exp } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), stueck = (k, a, b) => glatt(klemm((k - a) / (b - a)));
let saat = 11; const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;
const std = o => new T.MeshStandardMaterial(o), lack = o => new T.MeshPhysicalMaterial(o), leucht = (f, h = 1) => new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h) });
export const FARBE = ['#dbe8ff', '#35d6bd', '#3f95ff', '#a873ff', '#ff6f3c']; const F3 = FARBE.map(f => new T.Color(f)), WEISS = new T.Color('#f2f5fb'), ROHOEL = '#0b0705';
const TX = .35, TR = .95, BODEN = [6.95, 5.45, 4.05, 2.7, .72], FEED = 1.85;           // Turm: Mitte, Radius, Höhe der Böden je Sorte (Gas verlässt oben den Turm)
const TANK = i => 5.62 - i * .86, TZ = 1.15, TH = 2.6, TR2 = .33;                     // Tanks: Gas ganz rechts, Schweres neben dem Turm
const LINSE = 1.75, L1 = V(-3.4, 4.9, 2.2), L2 = V(TX, 3.3, 3.2), L3 = V(3.9, 4.4, 3.0), L4 = V(2.9, 4.4, 3.0), Q4 = V(3.04, 1.2, 1.5), Q1 = V(-4.4, 1.5, .5), Q2 = V(TX, 2.8, .9), Q3 = V(3.7, 3.0, -1.2);

function rund(w, h, d, r = .06, f = min(r, .05)) {                               // Quader mit runden Ecken und Fase
  const a = w / 2 - f, b = h / 2 - f, q = max(.001, r - f), s = new T.Shape(); s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q); s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q); s.quadraticCurveTo(-a, -b, -a + q, -b);
  return new T.ExtrudeGeometry(s, { depth: d - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 4, curveSegments: 8 }).translate(0, 0, f - d / 2);
}
function bahn(punkte, r = .22) {                                                  // gerade Rohrstücke mit runden Bögen
  const p = punkte.map(q => V(...q)), c = new T.CurvePath(); let a = p[0]; for (let i = 1; i < p.length; i++) { const e = p[i], n = p[i + 1]; if (!n) { c.add(new T.LineCurve3(a, e)); break; } const q = min(r, e.distanceTo(a) * .49, e.distanceTo(n) * .49), x = e.clone().add(p[i - 1].clone().sub(e).setLength(q)), y = e.clone().add(n.clone().sub(e).setLength(q)); if (a.distanceTo(x) > 1e-4) c.add(new T.LineCurve3(a, x)); c.add(new T.QuadraticBezierCurve3(x, e, y)); a = y; } return c;
}
// Inhalt der gläsernen Rohre: fließende Flüssigkeit (gas = 0) oder strömender Dampf (gas = 1), füllt sich von vorn
const FLUSS_V = 'varying vec2 u;varying vec3 n,b;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);b=normalize(-p.xyz);gl_Position=projectionMatrix*p;}';
const FLUSS_F = `precision highp float;varying vec2 u;varying vec3 n,b;uniform vec3 fa,fe;uniform vec2 gas;uniform float weg,lang,voll,hell;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float tropfen(vec2 q,float a){vec2 i=floor(q);i.y=mod(i.y,3.);vec2 f=fract(q)-.5;float z=h(i);vec2 o=vec2(h(i+7.1),h(i+3.7))*.5-.25;return z<a?smoothstep(.32,.12,length(f-o)):0.;}
void main(){if(u.x>voll)discard;float g=mix(gas.x,gas.y,u.x),l=max(dot(n,b),0.),s=u.x*lang-weg;vec3 f=mix(fa,fe,u.x);vec2 q=vec2(s*5.,u.y*3.);
vec3 fl=f*(.55+.45*l)+(f*.5+.05)*smoothstep(.32,.5,abs(fract(s*.8+.12*sin(u.y*6.283+s*3.))-.5))+vec3(.3)*tropfen(q*vec2(1.7,1.)+11.,.5)*smoothstep(.05,.5,g);
vec3 ga=f*(.25+.2*l)+(f+.3)*tropfen(q,.62)*.8;vec3 c=mix(fl,ga,smoothstep(.35,.75,g))+vec3(.3)*pow(l,14.);gl_FragColor=vec4(c*hell,1.);}`;
// Flüssigkeit mit bewegtem Spiegel: Einheitskörper (oben y = 1), in der Höhe skaliert
function saft(farbe, o = {}) {
  const m = lack({ color: farbe, roughness: .06, transparent: true, opacity: .86, envMapIntensity: 1.3, clearcoat: 1, clearcoatRoughness: .03, emissive: farbe, emissiveIntensity: .1, ...o }); m.userData = { zeit: { value: 0 }, hoch: { value: 1 }, welle: { value: .02 } };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, m.userData); s.vertexShader = 'uniform float zeit,hoch,welle;float wl(vec2 p){return sin(p.x*7.+zeit*3.1)+.7*sin(p.y*9.-zeit*4.3+p.x*3.)+.5*sin((p.x+p.y)*15.+zeit*6.7);}\n' + s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normal;vec2 wo=(modelMatrix*vec4(position,1.)).xz;if(position.y>.99&&normal.y>.5){float e=.02;objectNormal=normalize(vec3(-(wl(wo+vec2(e,0.))-wl(wo))*welle/e,1.,-(wl(wo+vec2(0.,e))-wl(wo))*welle/e));objectNormal.y/=hoch;objectNormal=normalize(vec3(objectNormal.x,1.,objectNormal.z));}').replace('#include <begin_vertex>', 'vec3 transformed=position;if(position.y>.99)transformed.y+=wl((modelMatrix*vec4(position,1.)).xz)*welle/hoch;'); }; return m;
}
const saule = r => new T.LatheGeometry([[0, 1], [.25, 1], [.5, 1], [.75, 1], [1, 1], [1, .98], [1, 0], [0, 0]].map(([a, b]) => new T.Vector2(max(.0001, a * r), b)).reverse(), 56);

// Schreibt Ketten aus Kugeln in zwei Instanz-Netze, jedes Bild neu: Kohlenstoff farbig, Wasserstoff klein und hell
const A = V(0, 0, 0), B = V(0, 0, 0), C = V(0, 0, 0), P = V(0, 0, 0), M = new T.Matrix4(), O = V(0, 0, 0);
class Ketten {
  constructor(o, nc, nh) { const k = new T.SphereGeometry(1, 16, 12), h = new T.SphereGeometry(1, 10, 8); this.c = new T.InstancedMesh(k, lack({ roughness: .24, clearcoat: .8, clearcoatRoughness: .15 }), nc); this.h = new T.InstancedMesh(h, lack({ roughness: .3, clearcoat: .5 }), nh); for (const e of [this.c, this.h]) { e.frustumCulled = false; e.setColorAt(0, WEISS); o.add(e); } this.max = [nc, nh]; }
  beginne() { this.i = this.j = 0; }
  // p: Mitte, r: Richtung in der Bildebene (Bogenmaß), n: Atome, d: Abstand, zapp: Zittern, bieg: Krümmung, dh: Doppelbindung am Anfang (ein H weniger an den ersten zwei)
  setze({ x, y, z, r = 0, n, d = .1, f, zapp = .1, bieg = .25, ph = 0, t = 0, s = 1, h = true, dh = false, kipp = 0, oA = false, oE = false }) {
    if (s < .02 || this.i + n > this.max[0] || this.j + 2 * n + 2 > this.max[1]) return; d *= s; const px = [], py = []; let a = r, X = 0, Y = 0, sx = 0, sy = 0;
    for (let i = 0; i < n; i++) { const w = r + bieg * sin(i * .42 + ph + t * .7) + zapp * sin(i * 1.3 + ph * 3 + t * 9) * .55; a = w; px.push(X); py.push(Y); sx += X; sy += Y; X += cos(a) * d; Y += sin(a) * d; } sx /= n; sy /= n;
    for (let i = 0; i < n; i++) {
      const e = min(i + 1, n - 1), v = max(i - 1, 0), ux = px[e] - px[v], uy = py[e] - py[v], l = Math.hypot(ux, uy) || 1; A.set(ux / l, uy / l, 0); B.set(-uy / l, ux / l, 0).multiplyScalar(cos(kipp)); B.z = sin(kipp); C.crossVectors(A, B); const zz = (i % 2 ? 1 : -1), b = zapp * d * .16; P.set(x + px[i] - sx, y + py[i] - sy, z).addScaledVector(B, zz * d * .3).add(O.set(sin(t * 23 + i * 2.1 + ph) * b, sin(t * 27 + i * 3.7 + ph) * b, sin(t * 25 + i * 1.3) * b));
      const q = d * .86; M.makeScale(q, q, q).setPosition(P); this.c.setMatrixAt(this.i, M); this.c.setColorAt(this.i++, f); if (!h) continue;
      const kl = d * .5, H = (a, b, c) => { M.makeScale(kl, kl, kl).setPosition(P.x + A.x * a + B.x * b + C.x * c, P.y + A.y * a + B.y * b + C.y * c, P.z + A.z * a + B.z * b + C.z * c); this.h.setMatrixAt(this.j, M); this.h.setColorAt(this.j++, WEISS); };
      if (!(dh && i === 1)) H(0, zz * d * .62, d * .8); H(0, zz * d * .62, -d * .8); if (i === n - 1 && !oE) H(d * .95, 0, 0); if (i === 0 && !dh && !oA) H(-d * .95, 0, 0);
    }
  }
  kugel(x, y, z, r, f) { if (r < .001 || this.i >= this.max[0]) return; M.makeScale(r, r, r).setPosition(x, y, z); this.c.setMatrixAt(this.i, M); this.c.setColorAt(this.i++, f); }
  ende() { this.c.count = this.i; this.h.count = this.j; for (const e of [this.c, this.h]) { e.instanceMatrix.needsUpdate = true; e.instanceColor.needsUpdate = true; } }
}
const VSP = 'attribute float gr;attribute vec4 fa;varying vec4 f;uniform float s;void main(){f=fa;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(gr*s/-p.z,400.);gl_Position=projectionMatrix*p;}', FSP = 'varying vec4 f;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(f.rgb,f.a*a*a);}';
class Schwarm {                                                                 // Flammen und Dampf: weiche Punkte, die aufsteigen, wachsen und vergehen
  constructor(n, hell, o) { this.n = n; this.i = 0; this.d = Array.from({ length: n }, () => ({ l: 1, p: V(0, -99, 0), v: V(0, 0, 0), z: 1 })); const g = this.g = new T.BufferGeometry(); for (const [k, w] of [['position', 3], ['gr', 1], ['fa', 4]]) g.setAttribute(k, new T.BufferAttribute(new Float32Array(n * w), w)); this.m = new T.ShaderMaterial({ vertexShader: VSP, fragmentShader: FSP, uniforms: { s: { value: 1 } }, transparent: true, depthWrite: false, blending: hell ? T.AdditiveBlending : T.NormalBlending }); const e = new T.Points(g, this.m); e.frustumCulled = false; e.renderOrder = 4; o.add(e); }
  neu(x, y, z, vx, vy, vz, dauer, g0, g1, f) { const q = this.d[this.i = (this.i + 1) % this.n]; q.p.set(x, y, z); q.v.set(vx, vy, vz); Object.assign(q, { l: 0, z: dauer, g0, g1, f }); }
  stell(dt, s) { const { position: p, gr, fa } = this.g.attributes; this.m.uniforms.s.value = s; this.d.forEach((q, i) => { if (q.l < 1) { q.l = min(1, q.l + dt / q.z); q.p.addScaledVector(q.v, dt); } if (q.l >= 1) { gr.setX(i, 0); fa.setW(i, 0); return; } p.setXYZ(i, q.p.x, q.p.y, q.p.z); gr.setX(i, q.g0 + (q.g1 - q.g0) * q.l); fa.setXYZW(i, ...q.f(q.l)); }); p.needsUpdate = gr.needsUpdate = fa.needsUpdate = true; }
}
const FLAMME = l => [5 * (1 - l * .5), 2.3 * (1 - l) ** 1.3 + .2, .5 * (1 - l) ** 3, .55 * min(1, l * 9) * (1 - l)], DAMPF = l => [.85, .9, 1, .13 * min(1, l * 4) * (1 - l)], QUALM = l => [.55, .6, .68, .16 * min(1, l * 4) * (1 - l)];

function spiegelung(r, szene) {                                                   // Fotostudio: große weiche Lichtwannen, schmale Kantenlichter, dunkler Grund
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#3a475e', .42, 0, 0, 0, 40, 26, 40); k('#141b27', .6, 0, -9, 0, 40, .4, 40); k('#f4f8ff', 7, -4, 12, 3, 12, .4, 6); k('#fff3e2', 5, 12, 11, -2, 8, .4, 3); k('#ffffff', 5, -18, 3, 9, 1, 14, 3); k('#ffffff', 4, 18, 3, 9, 1, 14, 2); k('#dbe9ff', 2, -3, 6, 19, 9, 5, .5); k('#a9ccff', 4, 8, 4, -19, 3, 14, .5); k('#a9ccff', 4, -10, 4, -19, 3, 14, .5);
  const p = new T.PMREMGenerator(r); szene.environment = p.fromScene(s, .008, .1, 60).texture; p.dispose();
}

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); r.toneMapping = T.NoToneMapping; r.shadowMap.autoUpdate = false; this.nach = new Glanz(r); const haupt = this.s = new T.Scene(), s = this.h = new T.Group(); haupt.add(s); this.saftMat = saft; this.k = new T.PerspectiveCamera(30, 1, .3, 160); this.dreh = { a: 0, b: 0 }; this.dichte = 2; this.zeit = 0; this.bilder = 0; this.m = bauer(s);
    spiegelung(r, haupt); haupt.environmentIntensity = .85; const bg = haupt.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .75); v.addColorStop(0, '#3d5f92'); v.addColorStop(.45, '#1d3157'); v.addColorStop(1, '#090e1c'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); bg.colorSpace = T.SRGBColorSpace;
    const l = new T.SpotLight('#fff4e6', 1500, 70, 27 * G, .8, 2); l.position.set(9, 17, 13); l.target.position.set(0, 2, 0); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.camera.near = 8; l.shadow.camera.far = 42; l.shadow.bias = -.0005; l.shadow.normalBias = .03; l.shadow.radius = 5; const b = new T.DirectionalLight('#7fb0ff', 1.2); b.position.set(-7, 7, -10); haupt.add(l, l.target, b, new T.HemisphereLight('#bcd2f7', '#1c2636', .4));
    this.glut = new T.PointLight('#ff8a35', 0, 7, 1.8); this.glut.position.set(-2.25, 1.0, .3); s.add(this.glut);
    cv.addEventListener('webglcontextlost', () => { cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => { spiegelung(r, haupt); this.nach.w = 0; this.gw = 0; cv.style.visibility = ''; setTimeout(() => dispatchEvent(new Event('resize'))); });
    this.st = { stahl: std({ color: '#cbd2dc', metalness: 1, roughness: .27 }), matt: std({ color: '#9aa4b2', metalness: 1, roughness: .42 }), dunkel: lack({ color: '#1c222c', roughness: .4, metalness: .6, clearcoat: .5, clearcoatRoughness: .3 }), hell: lack({ color: '#c6ced8', roughness: .34, metalness: .15, clearcoat: .6, clearcoatRoughness: .25 }), glas: lack({ color: '#e6f2ff', roughness: .03, transparent: true, opacity: .13, envMapIntensity: 1.5, depthWrite: false }) };
    this.fl = []; this.saefte = []; this.baueGrund(); this.baueRohoel(); this.baueOfen(); this.baueTurm(); this.baueTanks(); this.baueCracker(); this.baueLinsen();
    this.ketten = new Ketten(s, 1700, 2600); this.feuer = new Schwarm(420, true, s); this.dunst = new Schwarm(260, false, s); this.li.push(this.linse(L4, Q4)); this.lupe4 = new Lupe4(this, this.li[3]); this.erde = new Erde(this); this.bereite();
  }
  baueGrund() {
    const { m, st } = this; m(rund(12.7, .5, 5.6, .14), std({ color: '#161b25', roughness: .34, metalness: .75 }), .55, -.26, -.2); const e = m(rund(12.74, .035, 5.64, .015), leucht('#8fc2ff', 1.6), .55, -.12, -.2); e.castShadow = false;
    const t = new T.CanvasTexture(leinwand(256, 256, g => { const v = g.createRadialGradient(128, 128, 40, 128, 128, 128); v.addColorStop(0, 'rgba(90,150,255,.4)'); v.addColorStop(1, 'rgba(90,150,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); })), q = m(new T.PlaneGeometry(22, 13).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }), .5, -.56, 0); q.castShadow = q.receiveShadow = false;
    for (const [x, z, a, b] of [[-4.4, 0, 2.3, 2.3], [-2.25, 0, 1.95, 1.95], [TX, 0, 2.5, 2.5], [3.95, TZ, 4.3, 1], [4.1, -1.5, 3, 1.6]]) m(rund(a, .1, b, .04), st.dunkel, x, .04, z);
  }
  // gläserner Behälter mit Stahldeckeln, Mitte unten bei (x, y, z)
  behaelter(x, y, z, r, h, o, glas = this.st.glas) { const { m, st } = this; const g = m(new T.CylinderGeometry(r, r, h, 72, 1, true), glas, x, y + h / 2, z, o); g.castShadow = false; g.renderOrder = 6; const d = min(.16, r * .3); m(dreher([[0, -d], [r * .9, -d], [r * 1.06, -d * .7], [r * 1.08, -d * .3], [r * 1.08, 0], [0, 0]], 72), st.stahl, x, y, z, o); m(dreher([[0, 0], [r * 1.08, 0], [r * 1.08, d * .35], [r * 1.02, d * .7], [r * .7, d * 1.5], [0, d * 1.9]], 72), st.stahl, x, y + h, z, o); }
  fuell(r, farbe, x, y, z, o = {}) { const mat = saft(farbe, o), e = this.m(saule(r), mat, x, y, z); e.castShadow = false; e.renderOrder = 3; const q = { e, mat, h: 0, stell: h => { e.visible = h > .004; e.scale.y = max(.004, h); mat.userData.hoch.value = max(.004, h); q.h = h; } }; q.stell(0); this.saefte.push(q); return q; }
  rohr(punkte, r, fa, fe = fa, g0 = 0, g1 = g0, bogen) {
    const c = bahn(punkte, bogen), lang = c.getLength(), n = Math.ceil(lang / .06), mat = new T.ShaderMaterial({ vertexShader: FLUSS_V, fragmentShader: FLUSS_F, uniforms: { fa: { value: new T.Color(fa) }, fe: { value: new T.Color(fe) }, gas: { value: new T.Vector2(g0, g1) }, weg: { value: 0 }, lang: { value: lang }, voll: { value: 0 }, hell: { value: 1 } } });
    const i = this.m(new T.TubeGeometry(c, n, r * .74, 12), mat); i.castShadow = i.receiveShadow = false; const g = this.m(new T.TubeGeometry(c, n, r, 16), this.st.glas); g.castShadow = g.receiveShadow = false; g.renderOrder = 5;
    for (const k of [0, 1]) { const p = c.getPointAt(k), t = c.getTangentAt(k), e = this.m(dreher([[r, -.07], [r * 1.5, -.06], [r * 1.55, -.04], [r * 1.55, .04], [r * 1.5, .06], [r, .07]], 28), this.st.stahl, p.x, p.y, p.z); e.quaternion.setFromUnitVectors(V(0, 1, 0), t); } const f = { u: mat.uniforms, i, c, v: .9 }; this.fl.push(f); return f;
  }
  baueRohoel() {
    this.behaelter(-4.4, .25, 0, .95, 2.5, undefined, lack({ color: '#05070a', roughness: .03, transparent: true, opacity: .1, envMapIntensity: 1, depthWrite: false })); this.roh = this.fuell(.9, ROHOEL, -4.4, .27, 0, { opacity: 1, transparent: false, emissiveIntensity: 0, roughness: .16, clearcoat: 0, envMapIntensity: .5 }); this.roh.stell(2.05); this.roh.mat.userData.welle.value = .012;
    this.zu = this.rohr([[-3.42, .55, .35], [-2.95, .55, .35], [-2.78, .55, .35]], .1, '#1d120a'); this.zu.u.voll.value = 1;
  }
  baueOfen() {
    const { m, st } = this, x = -2.25; for (const [a, b] of [[-1, -1], [1, -1]]) m(rund(.16, 2.7, .16, .04), st.dunkel, x + a * .74, 1.45, b * .66); for (const a of [-1, 1]) m(rund(.12, 2.7, .12, .04), st.dunkel, x + a * .76, 1.45, .7);
    const innen = std({ color: '#5a4a42', roughness: .9, emissive: '#ff5a18', emissiveIntensity: 0 }); this.innen = innen; m(rund(1.5, 2.6, .1, .03), innen, x, 1.42, -.68); m(rund(1.66, .16, 1.62, .06), st.dunkel, x, .16, 0); m(rund(1.66, .16, 1.62, .06), st.dunkel, x, 2.84, 0);
    for (const a of [-1, 1]) { const e = m(rund(.04, 2.5, 1.3, .015), st.glas, x + a * .78, 1.45, 0); e.castShadow = false; } const v = m(rund(1.42, 2.5, .03, .02, .01), st.glas, x, 1.45, .74); v.castShadow = false; v.renderOrder = 6;
    m(dreher([[.5, 0], [.3, .4], [.24, .5], [.24, 2.3], [.27, 2.32], [.27, 2.42], [.22, 2.42]], 48), st.matt, x, 2.9, -.15); for (const y of [1, 1.7]) m(new T.TorusGeometry(.245, .02, 8, 48).rotateX(PI / 2), st.stahl, x, 2.9 + y, -.15);
    const p = [[-2.78, .55, .35]]; let l = 1; for (let i = 0; i < 6; i++) { const y = .95 + i * .3; if (!i) p.push([x - .5, .55, .35], [x - .5, y, .2]); p.push([x + l * .5, y, .2]); if (i < 5) p.push([x + l * .5, y + .3, .2]); l = -l; } p.push([x - .5, 2.45, .2], [x - .5, 2.62, .2], [x + .5, 2.62, .2], [-1.3, 2.62, .2], [-1.3, FEED, 0], [TX - TR - .02, FEED, 0]);
    this.schlange = this.rohr(p.filter((q, i) => !i || V(...q).distanceTo(V(...p[i - 1])) > .02), .095, '#1d120a', '#8a3a14', 0, 0, .14); this.schlange.u.voll.value = 1;
    for (const a of [-.42, 0, .42]) m(dreher([[.05, 0], [.12, .02], [.13, .12], [.1, .16], [.05, .16]], 32), st.stahl, x + a, .24, .2);
    // Koks, der sich bei zu großer Hitze festsetzt
    const c = this.schlange.c, n = 260, k = this.koks = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), std({ color: '#070606', roughness: .95 }), n); this.kp = Array.from({ length: n }, () => { const q = c.getPointAt(.12 + zufall() * .6), w = zufall() * 6.28; return [q.x + cos(w) * .02, q.y + sin(w) * .1, q.z + cos(w) * .1, .03 + zufall() * .045]; }); k.frustumCulled = false; k.visible = false; this.h.add(k);
  }
  baueTurm() {
    const { m, st } = this, H = 6.9, y0 = .3; this.warm = new T.CanvasTexture(leinwand(4, 256, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); for (const [k, f] of [[0, '#2f7fe8'], [.3, '#58a9d8'], [.52, '#e0a050'], [.78, '#ff6a22'], [1, '#ff3a12']]) v.addColorStop(k, f); g.fillStyle = v; g.fillRect(0, 0, w, h); })); this.warm.colorSpace = T.SRGBColorSpace;
    this.wand = std({ color: '#8d97a6', metalness: .5, roughness: .5, side: T.DoubleSide, emissive: '#ffffff', emissiveMap: this.warm, emissiveIntensity: 0 }); m(new T.CylinderGeometry(TR, TR, H, 72, 1, true, PI / 2 - .1, PI + .2), this.wand, TX, y0 + H / 2, 0); m(new T.CylinderGeometry(TR + .07, TR + .07, H, 72, 1, true, PI / 2 - .04, PI + .08), st.hell, TX, y0 + H / 2, 0);
    for (const a of [-1, 1]) m(rund(.1, H, .1, .03), st.stahl, TX + a * (TR + .04), y0 + H / 2, .06); const g = m(new T.CylinderGeometry(TR, TR, H, 72, 1, true, -PI / 2, PI), st.glas, TX, y0 + H / 2, 0); g.castShadow = false; g.renderOrder = 6;
    const kuppel = Array.from({ length: 15 }, (_, i) => [(TR + .06) * cos(i / 14 * PI / 2), .5 * sin(i / 14 * PI / 2)]); m(dreher([[TR + .14, -.12], [TR + .16, -.1], [TR + .16, -.02], [TR + .06, 0], ...kuppel], 80), st.stahl, TX, y0 + H, 0); m(dreher([[0, -.12], [TR, -.12], [TR + .16, -.08], [TR + .16, .02], [TR + .08, .04], [0, .04]], 80), st.stahl, TX, y0, 0);
    for (const y of [1.45, 3.4, 4.8, 6.2]) { const e = m(new T.TorusGeometry(TR + .09, .03, 10, 80, PI + .1).rotateX(-PI / 2), st.stahl, TX, y, 0); e.castShadow = false; }
    this.pfuetze = [null]; for (let i = 1; i < 5; i++) {
      const y = BODEN[i]; if (i < 4) { m(dreher([[0, -.05], [TR - .02, -.05], [TR - .02, .0], [0, 0]], 72), st.stahl, TX, y, 0); for (const [x, z] of [[-.5, .1], [0, .45], [.5, .1], [0, -.3]]) m(dreher([[.17, .05], [.17, .16], [.13, .22], [0, .24]], 32), st.matt, TX + x, y, z); } this.pfuetze[i] = this.fuell(TR - .03, i === 4 ? '#6d2410' : FARBE[i], TX, i === 4 ? .35 : y, 0); this.pfuetze[i].mat.userData.welle.value = .016;
    }
    // Steigleiter und Bühnen
    for (const a of [-.13, .13]) m(new T.CylinderGeometry(.015, .015, H, 8), st.stahl, TX - TR * .8 + a, y0 + H / 2, -TR * .86);
  }
  baueTanks() {
    this.tank = []; this.ab = []; this.strahl = []; const { m, st } = this;
    SORTEN.forEach((s, i) => {
      const x = TANK(i); this.behaelter(x, .22, TZ, TR2, TH); const f = this.tank[i] = this.fuell(TR2 - .03, i === 4 ? '#7a2a14' : FARBE[i], x, .23, TZ, i ? {} : { opacity: .55 }); f.mat.userData.welle.value = .009;
      const y = i === 0 ? 7.62 : BODEN[i] + .12, von = i === 0 ? [TX, 7.62, 0] : i === 4 ? [TX + TR + .08, .5, 0] : [TX + TR + .06, y, 0], p = i === 4 ? [von, [1.72, .5, 0], [1.72, .5, TZ], [x - TR2, .5, TZ]] : i === 0 ? [[TX, 7.65, 0], [TX, 7.95, 0], [x, 7.95, 0], [x, 7.95, TZ], [x, TH + .42, TZ]] : [von, [x, y, 0], [x, y, TZ], [x, TH + .42, TZ]];
      this.ab[i] = this.rohr(p, .075, i === 4 ? '#7a2a14' : FARBE[i], undefined, i ? 0 : 1, i ? 0 : 1, .2); this.ab[i].v = 1.5;
      const mat = this.ab[i].i.material.clone(); mat.uniforms.voll.value = 1; mat.uniforms.lang.value = 2.4; const g = new T.CylinderGeometry(.03, .045, 1, 14, 6, true).translate(0, -.5, 0), u = g.attributes.uv; for (let j = 0; j < u.count; j++) u.setXY(j, 1 - u.getY(j), u.getX(j)); const e = m(g, mat, x, .22 + TH, TZ); e.castShadow = false; e.visible = false; this.strahl[i] = { e, u: mat.uniforms };
      m(dreher([[.05, -.05], [.12, -.04], [.12, .04], [.05, .05]], 6), st.dunkel, x, TH + .75, TZ).visible = i !== 4;
    });
    const ring = this.ring = m(new T.TorusGeometry(TR2 + .06, .022, 10, 72).rotateX(PI / 2), leucht('#ffffff', 2.2), TANK(4), .22 + 3 / 50 * TH + .02, TZ); ring.castShadow = false; ring.visible = false;
  }
  baueCracker() {                                                                 // Reaktor und Regenerator: heißer Katalysator läuft zwischen beiden im Kreis
    const { m, st } = this, z = -1.5, form = (r, h) => [[.1, 0], [.14, .1], [r * .8, .5], [r, .7], ...Array.from({ length: 13 }, (_, i) => [r * cos(i / 12 * PI / 2), h + r * .7 * sin(i / 12 * PI / 2)])]; m(dreher(form(.5, 3.4), 72), st.stahl, 3.3, .7, z); m(dreher(form(.68, 2.5), 72), st.matt, 4.85, .5, z); for (const [x, y, r] of [[3.3, 1.7, .5], [3.3, 3.4, .5], [4.85, 1.6, .68], [4.85, 2.7, .68]]) m(new T.TorusGeometry(r + .01, .035, 10, 72).rotateX(PI / 2), st.dunkel, x, y, z);
    this.guck = m(new T.CylinderGeometry(.2, .2, .08, 40).rotateX(PI / 2), leucht('#ff7a2a', .3), 3.3, 2.6, z + .5); m(new T.TorusGeometry(.21, .04, 12, 48), st.stahl, 3.3, 2.6, z + .54); this.kreis = [this.rohr([[3.3, .72, z], [3.3, .35, z], [4.1, .35, z], [4.1, 1.3, z], [4.3, 1.3, z]], .09, '#ffb070', '#ff8a3a'), this.rohr([[4.85, 3.5, z], [4.85, 4.0, z], [4.1, 4.0, z], [4.1, 3.1, z], [3.8, 3.1, z]], .09, '#ff8a3a', '#ffb070')];
    this.speise = this.rohr([[TANK(4), .5, TZ - TR2], [TANK(4), .5, -.5], [2.55, .5, z], [2.55, 1.5, z], [2.82, 1.5, z]], .075, '#7a2a14');
  }
  linse(ort, quelle) {                                                              // runde Lupe: Stahlring, dunkle Scheibe, zarter Lichtkegel von der Stelle, die sie vergrößert
    const g = new T.Group(), { st } = this; this.h.add(g); const s = this.m(new T.CircleGeometry(LINSE, 96), new T.ShaderMaterial({ vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 a,b;void main(){float r=length(u-.5)*2.;vec3 c=mix(a,b,smoothstep(0.,1.,r));gl_FragColor=vec4(c,1.);}', uniforms: { a: { value: new T.Color('#1d3158') }, b: { value: new T.Color('#070d1c') } } }), 0, 0, -.55, g); s.castShadow = false; s.receiveShadow = false;
    this.m(new T.TorusGeometry(LINSE + .05, .075, 24, 128), st.stahl, 0, 0, -.5, g); this.m(new T.TorusGeometry(LINSE + .05, .11, 16, 128), st.dunkel, 0, 0, -.6, g); return { g, s, ort, quelle, k: 0 };
  }
  baueLinsen() {
    const { m, st } = this; this.li = [this.linse(L1, Q1), this.linse(L2, Q2), this.linse(L3, Q3)];
    // Lupe 1: leuchtende Haftstellen zwischen zwei Ketten
    this.haft = new T.InstancedMesh(new T.SphereGeometry(1, 12, 10), leucht('#ffe08a', 3), 40); this.haft.frustumCulled = false; this.li[0].g.add(this.haft);
    // Lupe 2: Boden im Turm mit zwei Glocken, darüber siedende Flüssigkeit
    const g = this.li[1].g; for (const [x, w] of [[-1.27, .5], [-.12, .72], [1.08, .62]]) m(rund(w, .09, 1, .03), st.stahl, x, -.62, 0, g); this.glocke = [-.95, .62]; for (const x of [-.75, .5]) { m(new T.CylinderGeometry(.27, .27, .42, 40, 1, true), Object.assign(st.stahl.clone(), { side: T.DoubleSide }), x, -.46, 0, g); const h = m(dreher([[.44, -.12], [.46, -.12], [.46, .16], [.4, .26], [.2, .33], [0, .34]], 56), lack({ color: '#dfe9f6', metalness: .6, roughness: .2, transparent: true, opacity: .42, depthWrite: false, side: T.DoubleSide }), x, -.28, 0, g); h.castShadow = false; h.renderOrder = 5; }
    const w = new T.BoxGeometry(3.02, 1, .96, 60, 1, 14).translate(0, .5, 0); this.bad = { mat: saft(FARBE[3], { opacity: .36, depthWrite: false, emissiveIntensity: .16 }) }; const e = m(w, this.bad.mat, -.05, -.57, 0, g); e.scale.y = .78; this.bad.mat.userData.hoch.value = .78; this.bad.mat.userData.welle.value = .022; e.castShadow = false; e.renderOrder = 7; m(rund(.05, .84, 1, .02), st.stahl, 1.49, -.2, 0, g);
    this.blasen = new T.InstancedMesh(new T.SphereGeometry(1, 24, 18), lack({ color: '#f0f6ff', roughness: .02, transparent: true, opacity: .3, envMapIntensity: 2.4, emissive: '#b99aff', emissiveIntensity: .25, depthWrite: false }), 60); this.blasen.frustumCulled = false; this.blasen.renderOrder = 8; g.add(this.blasen);
    // Lupe 3: poröse Körnchen des Katalysators
    const korn = new T.IcosahedronGeometry(1, 24), p = korn.attributes.position, loch = Array.from({ length: 70 }, () => V(zufall() - .5, zufall() - .5, zufall() - .5).normalize()), q = V(0, 0, 0); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); let t = .025 * sin(q.x * 9 + q.y * 5) + .02 * sin(q.z * 13 - q.y * 7); for (const l of loch) { const d = q.distanceTo(l); if (d < .17) t -= .12 * glatt(1 - d / .17); } q.multiplyScalar(1 + t); p.setXYZ(i, q.x, q.y, q.z); } korn.computeVertexNormals();
    this.koernerM = std({ color: '#d9d2c4', roughness: .85, emissive: '#ff5a1a', emissiveIntensity: .12 }); this.koerner = [[-.82, -.86, .62], [.42, -.92, .66], [1.3, -.35, .3], [-1.45, .1, .22], [-.2, -1.45, .3]].map(([x, y, r]) => { const e = m(korn, this.koernerM, x, y, -.05, this.li[2].g); e.scale.setScalar(r); e.userData = { x, y }; return e; }); this.bruch = m(new T.SphereGeometry(1, 20, 14), leucht('#fff0c0', 5), 0, 0, 0, this.li[2].g); this.bruch.castShadow = false;
  }
  bereite() {
    // Lupe 1: Reihen aus Ketten, dicht wie in einer Flüssigkeit. Einige davon ordnen sich später zu Paaren
    const reihen = [[8, 12], [16, 8], [24, 4], [12, 16], [8, 24], [16, 12], [24], [8, 16], [12, 8]], d = .1, zahl = {}, paar = { 8: 1.02, 12: .4, 16: -.22, 24: -.84 }; this.gemisch = []; reihen.forEach((r, j) => { const y = (j - 4) * .325, w = r.reduce((a, n) => a + n * d, 0) + (r.length - 1) * .16; let x = -w / 2; for (const n of r) { const i = SORTEN.findIndex(s => s.c === n), k = zahl[n] = (zahl[n] || 0) + 1, q = { x: x + n * d / 2, y, n, i, ph: zufall() * 6, r: (zufall() - .5) * .1, dy: 0, weg: 0 }; if (n === 4) q.ziel = [.9, 1.0]; else if (k <= 2) q.ziel = [0, paar[n] + (k === 1 ? .128 : -.128)], q.oben = k === 1; this.gemisch.push(q); x += n * d + .16; } });
    // Turm: jede Kette bekommt eine Sorte und einen eigenen Siedepunkt
    this.teile = []; [6, 22, 12, 22, 18].forEach((n, i) => { for (let j = 0; j < n; j++) this.teile.push({ i, sied: SORTEN[i].von + (min(SORTEN[i].bis, 360) - SORTEN[i].von) * (j + .5) / n, k: zufall(), v: .8 + zufall() * .4, a: zufall() * 6.28, q: zufall(), ph: zufall() * 6 }); });
    // Lupe 2: Ketten im Dampf
    this.steig = Array.from({ length: 11 }, (_, j) => ({ k: j / 11, i: [1, 3, 2, 3, 1, 3][j % 6], g: j % 2, l: j % 4 < 2 ? 1 : -1, ph: j * 1.7, z: ((j * 7) % 5 - 2) * .1 })); this.liegt = Array.from({ length: 6 }, (_, j) => ({ x: zufall(), y: zufall(), z: zufall(), ph: j }));
    this.perlen = Array.from({ length: 44 }, () => ({ k: zufall(), g: floor(zufall() * 2), a: zufall() * 6.28, r: .5 + zufall() }));
  }
  zeige(tief) { this.tief = tief; this.h.visible = !tief; this.erde.g.visible = tief; this.bilder = 0; }
  stell(z, dt) {
    this.zeit += dt; if (this.tief) return this.erde.stell(z, this.zeit, dt); const t = this.zeit, K = this.ketten, hitze = klemm((z.ofen - 20) / 350), px = this.r.domElement.height / 2 / Math.tan(15 * G); K.beginne();
    for (const q of this.saefte) q.mat.userData.zeit.value = t; this.bad.mat.userData.zeit.value = t; for (const f of this.fl) f.u.weg.value += dt * f.v * (f.lauf ?? 1);
    // Ofen: Flammen, Glut, heißes Rohr
    const heiz = z.heiz * (.12 + .88 * hitze); this.glut.intensity = 26 * heiz * (1 + .12 * sin(t * 17) + .08 * sin(t * 29)); this.innen.emissiveIntensity = .5 * heiz; this.fz = (this.fz || 0) + dt * 130 * heiz; while (this.fz > 1) { this.fz--; const a = floor(zufall() * 3) - 1; this.feuer.neu(-2.25 + a * .42 + (zufall() - .5) * .16, .4, .2 + (zufall() - .5) * .16, (zufall() - .5) * .25, 1.1 + zufall() * 1.6 * heiz, (zufall() - .5) * .25, .35 + zufall() * .35, .5, .16, FLAMME); }
    if (zufall() < dt * 9 * heiz) this.dunst.neu(-2.25, 5.35, -.15, .12 + zufall() * .15, .5 + zufall() * .2, 0, 2.6, .35, 1.4, QUALM); const s = this.schlange.u; s.fe.value.set('#1d120a').lerp(this.f1 ||= new T.Color('#b8481a'), hitze * z.heiz); s.gas.value.set(0, .75 * hitze * z.heiz); this.schlange.lauf = this.zu.lauf = z.heiz; this.schlange.i.visible = true;
    { const k = this.koks; k.visible = z.koks > .01; if (k.visible) { this.kp.forEach(([x, y, zz, r], i) => { const q = r * klemm(z.koks * 1.6 - i / 260 * .6); M.makeScale(q, q, q).setPosition(x, y, zz); k.setMatrixAt(i, M); }); k.instanceMatrix.needsUpdate = true; } }
    // Turm: Dampf steigt, jede Kette bis zu ihrem Boden
    this.wand.emissiveIntensity = .1 * hitze * z.heiz + .5 * z.warm; const an = z.turm; this.teile.forEach(q => {
      q.k += dt * q.v * (q.i === 4 ? .2 : .13) * (q.dampf ? 1 : 1.3); if (q.k >= 1 || q.dampf === undefined) { q.k = q.dampf === undefined ? q.k : 0; q.dampf = q.i < 4 && q.sied <= z.ofen; q.a = zufall() * 6.28; q.q = zufall(); } if (an < .02) return;
      const n = SORTEN[q.i].c, ein = stueck(q.k, 0, .14), ziel = q.dampf ? BODEN[q.i] + (q.i ? .2 : .2) : .55, w = q.dampf ? stueck(q.k, .08, .86) : stueck(q.k, .06, .5) ** 1.4, r = (.12 + .5 * sqrt(q.q)) * (q.dampf ? 1 : .8), dreh = q.a + t * .5 * (q.q - .5); let x = TX - TR + (TR + r * cos(dreh)) * ein, y = FEED + (ziel - FEED) * w, zz = r * sin(dreh) * ein * .8 + .1; const nass = q.dampf && q.i ? stueck(q.k, .84, .9) : 0, s = an * min(1, q.k * 12) * min(1, (1 - q.k) * 9); y += .05 * sin(t * 3 + q.ph) * (1 - nass);
      K.setze({ x, y: y - nass * .06, z: zz, r: q.dampf ? (1.1 + sin(t * .8 + q.ph) * .5) * (1 - nass) : .15 + sin(q.ph) * .3, n, d: .042, f: F3[q.i], zapp: q.dampf ? .5 * (1 - nass) + .12 : .12, bieg: .32, ph: q.ph, t, s, h: false }); });
    const da = z.heiz * an; for (let i = 1; i < 5; i++) { const f = this.pfuetze[i], w = (i === 4 ? .75 : .3 * min(1, .3 + anteil(i, z.ofen)) * (anteil(i, z.ofen) > .04 ? 1 : 0)) * da; f.stell(f.h + (w - f.h) * (1 - exp(-dt * .9))); }
    if (an > .3 && zufall() < dt * 40 * hitze) { const w = zufall() * 6.28, r = sqrt(zufall()) * .6; this.dunst.neu(TX + cos(w) * r, FEED + zufall() * 4.4 * hitze, sin(w) * r, 0, .5 + zufall() * .4, 0, 1.8, .3, .9, DAMPF); }
    // Abfluss und Tanks
    z.tanks.forEach((soll, i) => { const f = this.tank[i], a = this.ab[i], ziel = min(1, soll / 50) * TH * z.hahn; a.u.voll.value = klemm(z.offen * 1.02); a.i.visible = z.offen > .01 && soll > .3; const vor = z.offen > .95 ? 1 - exp(-dt * 1.4) : 0; const d = (ziel - f.h) * vor; f.stell(f.h + (z.offen > .01 ? d : -f.h)); const s = this.strahl[i], h = TH - f.h; s.e.visible = i > 0 && i < 4 && z.offen > .95 && soll > .3 && h > .05; s.e.scale.set(1, h, 1); s.u.weg.value += dt * 2.6; f.mat.userData.welle.value = .007 + .02 * min(1, abs(d) / dt * .5); });
    this.ring.visible = z.ring > .02; this.ring.scale.setScalar(1 + .35 * (1 - z.ring) + .03 * sin(t * 4)); this.guck.material.color.set('#ff7a2a').multiplyScalar(.15 + 3 * z.crack * (1 + .15 * sin(t * 9))); for (const f of [...this.kreis, this.speise]) { f.u.voll.value = z.crack; f.i.visible = z.crack > .01; }
    // Lupen
    [z.l1, z.l2, z.l3, z.l4].forEach((k, i) => { const l = this.li[i], q = glatt(k); l.k = q; l.g.visible = q > .01; l.g.scale.setScalar(max(.001, q)); l.g.position.lerpVectors(l.quelle, l.ort, q); });
    if (z.l1 > .01) this.maleGemisch(z, t, dt); if (z.l2 > .01) this.maleBoden(z, t, dt); if (z.l3 > .01) this.maleBruch(z, t); if (z.l4 > .01) this.lupe4.male(z, t); K.ende(); this.feuer.stell(dt, px); this.dunst.stell(dt, px);
  }
  maleGemisch(z, t, dt) {                                                           // erst alles durcheinander, dann Paare: Die obere Kette löst sich, sobald ihr Siedepunkt erreicht ist
    const { g, k } = this.li[0], o = z.ordne, hitze = klemm((z.probe - 20) / 350) * o, H = this.haft; let h = 0; const O_ = g.position;
    for (const q of this.gemisch) {
      const e = glatt(klemm(o * 1.25 - q.ph * .04)); let x = q.x + .05 * sin(t * .8 + q.ph), y = q.y + .03 * sin(t * 1.1 + q.ph * 2), s = 1, zz = 0, r = q.r + .05 * sin(t * .6 + q.ph), zapp = .1 + .55 * hitze, bieg = .16;
      if (!q.ziel) s = 1 - e; else {
        x += (q.ziel[0] - x) * e; y += (q.ziel[1] - y) * e; r *= 1 - e; bieg = .16 - .1 * e; const S = SORTEN[q.i], weg = q.n === 4 ? o > .9 : z.probe >= S.siedet && o > .9 && (q.oben || this.gemisch.find(p => p.oben && p.n === q.n).weg > .45); s = 1 - .14 * e; q.weg = klemm(q.weg + (weg ? dt / 2.2 : -dt / .7));
        const w = q.weg, m = glatt(min(1, w * 1.25)); if (w > 0) { const a = t * (.42 + q.i * .1) + q.ph + (q.oben ? 0 : 2.6), L = q.n * .05, R = max(.15, 1.45 - L); x += (cos(a) * R * .8 - x) * m; y += ((q.oben ? .62 : .3) + .62 * sin(a * 1.3) * min(1, R) - y) * m; r += (sin(a * .7) * .9) * m; zz = .42 * m + q.i * .05 * m; zapp += .25 * m; bieg += .2 * m; const l = Math.hypot(x, y) + L * .8; if (l > 1.62) { x *= 1.62 / l; y *= 1.62 / l; } }
        if (q.oben) { const fest = (1 - w * 6) * stueck(o, .85, 1), n = q.n / 2; if (fest > 0) for (let i = 0; i < n; i++) { const p = .034 * fest * (.85 + .25 * sin(t * 6 + i)); M.makeScale(p, p, p).setPosition((i - (n - 1) / 2) * .172, q.ziel[1] - .128, .15); H.setMatrixAt(h++, M); } }
      }
      if (q.n === 4) { x += (-.98 + .16 * cos(t * .9) - x) * e; y += (.93 + .12 * sin(t * 1.2) - y) * e; }
      this.ketten.setze({ x: O_.x + x * k, y: O_.y + y * k, z: O_.z + zz * k, r, n: q.n, d: .1, f: F3[q.i], zapp, bieg, ph: q.ph, t, s: s * k });
    }
    H.count = h; H.instanceMatrix.needsUpdate = true;
  }
  maleBoden(z, t, dt) {                                                             // Dampf steigt durch das Rohr, unter der Glocke hervor und als Blase durch die Flüssigkeit
    const { g, k } = this.li[1], p = g.position, B_ = this.blasen; let b = 0; const blase = (x, y, zz, r) => { M.makeScale(r * 1.1, r * .92, r * 1.1).setPosition(x, y, zz); B_.setMatrixAt(b++, M); };
    for (const q of this.steig) {
      q.k = (q.k + dt * .085) % 1; const c = q.k, gx = q.g ? .5 : -.75, n = SORTEN[q.i].c, bleibt = q.i === 3; let x, y, r = PI / 2, s = min(1, c * 9), zz = q.z, zapp = .5, bieg = .3;
      const a = stueck(c, 0, .3), u = stueck(c, .3, .4), h = klemm((c - .4) / .18); x = gx + q.l * .5 * u; y = -1.45 + 1.15 * a - .06 * u; if (c > .4) y = -.36 + .55 * h; r += q.l * -.9 * u;
      if (c > .32 && c < .6) blase(x, y, zz + .1, .25 * stueck(c, .32, .42) * (bleibt ? 1 - .75 * stueck(c, .5, .58) : 1 + .15 * h));
      if (c > .58) { const e = (c - .58) / .42; if (bleibt) { const f = stueck(e, 0, .25); r += (0 - r) * f; y -= (.35 + .1 * sin(q.ph)) * f; x += (1.25 - x) * stueck(e, .2, .9); zapp = .5 - .35 * f; const über = stueck(e, .84, 1); y += .5 * stueck(e, .72, .86); x += .5 * über; y -= 1.1 * über * über; s = 1 - stueck(e, .93, 1); } else { y += 1.55 * e; x += (gx * .5 - x) * stueck(e, .1, .8); r += e * 1.5 * q.l; s = 1 - stueck(e, .85, 1); } }
      const l = Math.hypot(x, y); if (l > 1.66) s *= klemm(1 - (l - 1.66) * 8); this.ketten.setze({ x: p.x + x * k, y: p.y + y * k, z: p.z + zz * k, r, n, d: .052, f: F3[q.i], zapp, bieg, ph: q.ph, t, s: s * k });
    }
    for (const q of this.liegt) { q.x = (q.x + dt * .035) % 1; const s = min(1, q.x * 9, (1 - q.x) * 9); this.ketten.setze({ x: p.x + (-1.35 + q.x * 2.5) * k, y: p.y + (-.42 + q.y * .5) * k, z: p.z + (-.35 + q.z * .5) * k, r: .1 * sin(t + q.ph), n: 16, d: .046, f: F3[3], zapp: .16, bieg: .25, ph: q.ph, t, s: s * k }); }
    for (const q of this.perlen) { q.k += dt * (.7 + q.r * .3); if (q.k > 1) { q.k = 0; q.a = zufall() * 6.28; } const gx = q.g ? .5 : -.75; blase(gx + cos(q.a) * (.47 + .1 * q.k) + .03 * sin(t * 9 + q.a * 3), -.38 + .56 * q.k ** 1.2, sin(q.a) * .42, .045 * q.r * min(1, q.k * 5) * (.6 + q.k * .6)); } B_.count = b; B_.instanceMatrix.needsUpdate = true;
  }
  maleBruch(z, t) {                                                                 // b1, b2: 0 ganz, ab .55 gebrochen. weg: Stücke fliegen davon, neu: nächste Kette kommt
    const { g, k } = this.li[2], p = g.position, { b1, b2 } = z, d = .1, zug = b => stueck(b, .05, .5) * (1 - stueck(b, .55, .62)), a1 = stueck(b1, .55, 1), a2 = stueck(b2, .55, 1), y0 = .2, kx = -2.6 * (1 - glatt(z.neu)), zapp = .75 + .5 * max(zug(b1), zug(b2)), f = z.weg;
    const S = (x, y, n, i, r, dh, w = 0) => { const l = Math.hypot(x, y), s = klemm((2.0 - l) * 3) * k * (1 - w); this.ketten.setze({ x: p.x + x * k, y: p.y + y * k, z: p.z + .12 * k, r, n, d, f: F3[i], zapp, bieg: .1 + .12 * a1, ph: n + r, t, s, dh }); }; const senk = -.12 * max(zug(b1), 0), w = 1.7 * f * f;
    if (b1 < .55) S(kx, y0 + senk, 24, 4, .03 * sin(t), false); else { S(-.82 - .12 * a1, y0 + .42 * a1 + w, 8, 1, .5 * a1, false, stueck(f, .8, 1)); if (b2 < .55) S(.4 + .1 * a1, y0 - .02 - .1 * zug(b2), 16, 3, -.04 * a1, true); else { S(.1 - .1 * a2, y0 + .1 * a2 + w * .9, 8, 1, .25 * a2, true, stueck(f, .8, 1)); S(.9 + .1 * a2, y0 + .5 * a2 + w * .8, 8, 1, -.5 * a2, true, stueck(f, .8, 1)); } }
    const g1 = zug(b1), g2 = zug(b2), l = max(g1, g2); this.bruch.visible = l > .02; this.bruch.position.set(g1 > g2 ? -.4 : .5, y0 + .02 - .1 * l, .2); this.bruch.scale.setScalar(.05 + .07 * l * (1 + .3 * sin(t * 40))); this.koernerM.emissiveIntensity = .16 + .3 * l; this.koerner.forEach((e, i) => { e.position.y = e.userData.y + .02 * sin(t * 1.3 + i * 2) + (i < 2 ? .16 * (i ? g2 : g1) : 0); e.position.x = e.userData.x + (i === 0 ? .38 * g1 : i === 1 ? .08 * g2 : 0); e.rotation.set(t * .05 + i, t * .08 + i * 2, 0); });
  }
  sicht(n, w, h, F) {                                                              // Mitte, Breite, Höhe, Winkel, Unschärfe
    const quer = F.w / F.h > 1.15, L = (p, k = 3.85) => [p.x, p.y, p.z, k, k, 0, 4, .5], S = { ganz: [.5, 3.9, 0, quer ? 13.2 : 12.6, 9, -8, 11, .05], l1: L(L1), l2: L(L2), l3: L(L3), l4: L(L4), erde: [0, 3.55, 0, 6.1, 7.4, -10, 6, .05], bohr: [0, 4.4, 0, 6.1, 9.4, -10, 6, .05], ofen: [-.9, 3.95, 0, 5.2, 8.3, -6, 6, .1], turm: [TX + .1, 3.95, 0, 3.3, 8.2, 0, 4, .1], tanks: [3.85, 2.05, TZ, 5.1, 4.6, 3, 9, .12], alles: [1.9, 3.95, 0, 10.2, 9, -4, 8, .05] }[n], [x, y, z, b, hh, a, c, u] = S, m = V(x, y, z), e = einpassen({ w, h, frei: F, mitte: m, breite: b, hoehe: hh, a: a * G + this.dreh.a, b: klemm(c * G + this.dreh.b, .02, 1.3) });
    return { ...e, ziel: m, u };
  }
  groesse(w, h) { const d = min(devicePixelRatio || 1, this.dichte); if (this.gw === w && this.gh === h && this.gd === d) return; this.gw = w; this.gh = h; this.gd = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.nach.groesse(floor(w * d), floor(h * d)); }
  setze(b, w, h) { const k = this.k; k.aspect = w / h; k.position.copy(b.ort); k.lookAt(b.ziel); k.setViewOffset(w, h, -b.x, -b.y, w, h); k.updateMatrixWorld(); this.weit = b.ort.distanceTo(b.ziel); this.u = b.u; }
  ort(p) { return aufsBild(p, this.k, this.gw, this.gh); }
  get punkte() { const l = (i, x, y) => V(x, y, .2).multiplyScalar(this.li[i].k).add(this.li[i].g.position), tk = (i, y) => V(TANK(i), y, TZ + .3); return { roh: V(-4.4, 3.15, 0), ofen: V(-2.25, 3.35, .6), schlot: V(-2.25, 5.5, 0), turm: V(TX, 8.05, 0), tanks: V(3.9, 3.7, TZ), cracker: V(4.1, 4.6, -1.5), l: l, tank: tk, boden: i => V(TX + TR * .1, i ? BODEN[i] + .72 : 6.75, TR), rand: i => V(TX - TR - .1, i === 4 ? .75 : BODEN[i] + .35, .3), rechts: i => V(TX + TR + .1, i === 4 ? .75 : i ? BODEN[i] + .35 : 7.2, .3) }; }
  male() { this.r.shadowMap.needsUpdate = this.bilder++ % 3 < 1; this.nach.male(this.s, this.k, { fokus: this.weit, unscharf: this.u, radius: .32, schein: .13, hell: 1.8, zeit: this.zeit }); }
}
