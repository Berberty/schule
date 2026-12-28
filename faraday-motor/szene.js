// Der Aufbau in Echtzeit (three.js), Faradays Versuch mit heutigem Laborgerät: links das Netzgerät, rechts Stahlsäule, Glasbecher und Quecksilber. Eine Einheit sind 1,5 cm.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, bauer, dreher, punkt, einpassen, aufsBild } from './buehne.js';
import { laborlicht as licht, spiegelung, laborstoffe, platte, tisch, schraube, klemme, anzeige } from './labor.js';
import { MASS as M } from './mass.js';
import { linie } from './physik.js';
const { sin, cos, min, max, abs, PI, exp, hypot, floor, asin, sign } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a, b) => max(a, min(b, x)), teil = (u, a, b) => glatt(klemm((u - a) / (b - a), 0, 1));
export const U = 1 / M.einheit;
const C = V(1.55, 0, .25), HY = 3.5, HK = HY + M.draht.hoehe * U, RK = M.draht.kreis * U, TIEF = M.draht.tief * U, MR = M.magnet.r * U, ML = M.magnet.l * U, UE = M.magnet.ueber * U, SL = M.schwimmer.l * U, RS = 2.3, KIPP = 11 * G, SA = V(-.75, .45, -1.25), BR = 16 * G, BO = V(-4.25, 0, -1.2), NB = 4.5, NH = 2.75, NT = 2.1, PX = 1.62, PY = .62;      // Bechermitte, Höhe des Quecksilbers, Gelenk, Säule, Drehung, Ort und Größe des Netzgeräts, Lage seiner Buchsen
const kurve = p => new T.CatmullRomCurve3(p.map(q => q.isVector3 ? q : V(...q)), false, 'centripetal'), am = (x, y, z) => V(BO.x + x * cos(BR) + z * sin(BR), y, BO.z - x * sin(BR) + z * cos(BR)), pol = s => am(s * PX, PY, NT / 2 + .34);
const RE = pol(1), LI = pol(-1), FA = V(SA.x - .28, .86, SA.z + .42), FB = V(-.62, .84, 1.72);
// Wege der beiden Kabel auf dem Tisch: von der rechten und von der linken Buchse des Netzgeräts
const vorn = (s, y, d) => am(s * PX, y, NT / 2 + .34 + d);
const WEGE = [[[RE, vorn(1, .42, .42), V(-1.85, .16, .1), V(-1.45, .66, -.5), FA], [LI, vorn(-1, .36, .5), V(-3.3, .07, 1.35), V(-1.65, .56, .1), FA]], [[RE, vorn(1, .36, .5), V(-2.0, .07, 1.5), V(-1.45, .62, 1.95), FB], [LI, vorn(-1, .3, .6), V(-3.9, .07, 2.1), V(-1.75, .45, 2.35), FB]]];

const FL = [1.75, 1.6];                                                         // Länge der Pfeile an Daumen und Zeigefinger

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); r.localClippingEnabled = true; this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .1, 200); this.dreh = { a: 0, b: 0 }; this.heim = true; this.zeit = 0; this.ort = this.dort = 'draht'; this.nah = 0; this.blick = this.blickZiel = 0; this.hub = 1; this.hubZiel = 1; this.tausch = this.tauschZiel = 0; this.um = 0; this.umZiel = 0; this.phi = .5; this.w = 0; this.I = 0; this.zeigt = false; this.pfeilt = false; this.unsicht = 0; this.pf = 0; this.dt = 0; this.dreht = 0; this.ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    licht(r, this.s); this.s.traverse(o => { if (o.isLight) o.layers.enable(1); }); this.geraet(); this.quecksilber(); this.unsichtbares(); this.setze();
  }
  geraet() {
    const S = this.s, st = this.st = laborstoffe(), m = bauer(S), { stahl, matt, schwarz, graphit, weiss } = st, std = o => new T.MeshStandardMaterial(o), mit = e => { e.layers.enable(1); return e; }; tisch(m, st, 7.1);
    const kupfer = this.kupfer = std({ color: '#d98a55', metalness: 1, roughness: .34 }), garn = [st.kabel, st.kabel2], silber = std({ color: '#e6e8ec', metalness: 1, roughness: .16 });
    // Grundplatte auf Gerätefüßen, Stahlsäule mit Klemmblock, Querstange mit Gelenk
    m(platte(5.5, 4.5, .3, .22, .04), graphit, 1.45, .15, .1); m(platte(5.52, 4.52, .05, .22), stahl, 1.45, .27, .1); for (const [x, z] of [[-.95, -1.75], [-.95, 1.95], [3.85, -1.75], [3.85, 1.95]]) { m(new T.CylinderGeometry(.24, .28, .16, 32), schwarz, x, .08, z); schraube(m, st, x, .45, z); }
    m(platte(1.15, 1.15, .16, .14, .03), schwarz, SA.x, SA.y, SA.z); for (const x of [-.4, .4]) for (const z of [-.4, .4]) if (x < 0 || z < 0) schraube(m, st, SA.x + x, SA.y + .16, SA.z + z);
    mit(m(dreher([[0, .16], [.3, .16], [.3, .5], [.27, .54], [.165, .54], [.165, 7.5], [.14, 7.53], [0, 7.53]], 48), stahl, SA.x, SA.y, SA.z));
    const top = SA.y + 7.1, arm = V(C.x - SA.x, 0, C.z - SA.z), n = arm.clone().normalize(), bogen = this.armKurve = kurve([V(SA.x, top, SA.z), V(SA.x, top, SA.z).addScaledVector(n, .6), V(C.x, top, C.z).addScaledVector(n, -.6), V(C.x, top - .02, C.z).addScaledVector(n, -.2), V(C.x, top - .2, C.z).addScaledVector(n, -.02), V(C.x, top - .6, C.z), V(C.x, HK + .22, C.z)]); mit(m(new T.TubeGeometry(bogen, 110, .1, 18), stahl));
    const block = mit(m(platte(.62, .56, .56, .1, .03), schwarz, SA.x, top - .28, SA.z)); block.rotation.y = -Math.atan2(n.z, n.x); const kn = new T.Group(); kn.position.set(SA.x, top, SA.z); kn.rotation.y = block.rotation.y; S.add(kn); m(new T.CylinderGeometry(.06, .06, .3, 14).rotateX(PI / 2), stahl, 0, 0, .4, kn); m(new T.CylinderGeometry(.17, .17, .16, 24).rotateX(PI / 2), graphit, 0, 0, .56, kn);
    klemme(m, st, graphit, FA.x, FA.y - .4, FA.z); klemme(m, st, graphit, FB.x, FB.y - .4, FB.z); m(new T.BoxGeometry(.2, .1, .5), stahl, FA.x + .1, .66, FA.z - .2).rotation.y = -.55;
    m(new T.TubeGeometry(kurve([[C.x - .6, .52, C.z + .35], [.1, .5, 1.35], [FB.x, .52, FB.z]]), 24, .07, 10), stahl);
    // Erster Becher: flache Schale auf hohlem Glasfuß, darin die Stahlhülse mit dem Magneten
    const glas = this.glas = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec3 n,w;void main(){vec4 q=modelViewMatrix*vec4(position,1.);w=normalize(-q.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*q;}', fragmentShader: 'varying vec3 n,w;void main(){vec3 k=normalize(n),r=reflect(-normalize(w),k);float f=pow(1.-abs(dot(k,normalize(w))),2.2);float g=smoothstep(.93,.985,dot(r,normalize(vec3(.90,.42,-.12))))*.5+smoothstep(.88,.99,dot(r,normalize(vec3(-.93,.30,.12))))*.3+smoothstep(.96,.995,dot(r,normalize(vec3(.35,.5,.78))))*.35;gl_FragColor=vec4(vec3(.72,.84,1.)*(.04+.5*f)+vec3(1.,.93,.80)*g,1.);}' });
    const teller = o => { m(dreher([[0, .45], [1.32, .45], [1.36, .49], [1.36, .55], [1.32, .59], [0, .59]], 72), stahl, C.x, 0, C.z, o); }, glasig = (p, o) => { const e = m(dreher(p, 96), glas, C.x, 0, C.z, o); e.castShadow = e.receiveShadow = false; e.renderOrder = 6; return e; };
    const A = this.A = new T.Group(); S.add(A); teller(A); const rA = [[0, 2.16], [.5, 2.18], [1.2, 2.32], [1.86, 2.6], [2.19, 3.0], [2.3, 3.36], [RS, HY]];
    glasig([[1.18, .6], [1.24, .66], [1.16, .74], [.78, .86], [.52, 1.06], [.44, 1.4], [.46, 1.72], [.66, 1.98], [1.26, 2.16], [1.98, 2.46], [2.33, 2.94], [2.44, 3.42], [2.46, 4.16], [2.50, 4.24], [2.45, 4.30], [2.37, 4.24], [2.36, 3.6]], A); m(dreher([[0, .6], [.4, .6], [.4, .7], [.3, .76], [.3, 2.02], [.36, 2.08], [.36, 2.3], [.24, 2.3], [.24, 2.1]], 40), stahl, C.x, 0, C.z, A);
    // Zweiter Becher: gerader Zylinder, darin schwimmt ein Magnet, unten an einem Faden
    const B = this.B = new T.Group(); S.add(B); teller(B); const rB = [[0, .72], [2.1, .72], [2.24, .8], [RS, .94], [RS, HY]]; glasig([[0, .6], [2.28, .6], [2.42, .68], [2.45, .84], [2.45, 4.16], [2.49, 4.24], [2.44, 4.30], [2.36, 4.24], [2.36, 3.6]], B); this.koerper = [rA, rB]; this.gruppen = [A, B];
    // Der bewegliche Draht mit seinem Gelenk, daneben der feste für den zweiten Becher
    const kopf = [[0, .06], [.13, .04], [.16, -.05], [.21, -.03], [.225, .08], [.2, .2], [.135, .3], [.1, .36], [0, .36]]; mit(m(dreher(kopf, 32), silber, C.x, HK, C.z, A));
    const D = this.draht = new T.Group(); D.position.set(C.x, HK, C.z); A.add(D); const H = HK - HY, dk = this.drahtKurve = kurve([[0, 0, 0], [RK * .5, -H * .52, 0], [RK * .93, -H * .93, 0], [RK, -H - TIEF, 0]]), dg = new T.TubeGeometry(dk, 60, .055, 12); m(dg, kupfer, 0, 0, 0, D); m(new T.SphereGeometry(.115, 20, 14), kupfer, 0, 0, 0, D);
    const eb = new T.Plane(V(0, 1, 0), -HY), nurSpiegel = (e, mat, o) => { const c = new T.Mesh(e, mat.clone()); c.material.clippingPlanes = [eb]; c.layers.set(1); o.add(c); return c; }; nurSpiegel(dg, kupfer, D);
    this.fest = kurve([[C.x, HK + .3, C.z], [C.x, HK - .6, C.z], [C.x, HY + .9, C.z], [C.x, HY - .35, C.z]]); { const g = dreher([[0, -.3], [.05, -.3], [.05, .7], [.1, 1.0], [.1, HK - HY + .3], [0, HK - HY + .3]], 24); m(g, kupfer, C.x, HY, C.z, B); const c = nurSpiegel(g, kupfer, B); c.position.set(C.x, HY, C.z); }
    // Magnete: obere Hälfte Nord (rot), untere Hälfte Süd (grün), nach dem Umdrehen andersherum
    const nord = std({ color: '#b8291d', roughness: .34, metalness: .25 }), sued = std({ color: '#1f7a43', roughness: .36, metalness: .25 }); const stab = (l, o) => { const g = new T.Group(), f = .04; o.add(g); for (const [s, mat] of [[1, nord], [-1, sued]]) { const e = dreher(s > 0 ? [[0, 0], [MR, 0], [MR, l / 2 - f], [MR - f, l / 2], [0, l / 2]] : [[0, -l / 2], [MR - f, -l / 2], [MR, -l / 2 + f], [MR, 0], [0, 0]], 40); m(e, mat, 0, 0, 0, g); nurSpiegel(e, mat, g); } return g; };
    this.magnet = stab(ML, A); this.schwimmer = stab(SL, B); B.visible = false;
    // Netzgerät: weißes Gehäuse, schwarze Front mit Leuchtanzeige, Drehknopf und zwei Buchsen
    const K = this.netz = new T.Group(); K.position.copy(BO); K.rotation.y = BR; S.add(K); m(platte(NB, NT, NH - .14, .16, .04), weiss, 0, .14, 0, K); for (const x of [-1.8, 1.8]) for (const z of [-.7, .7]) m(new T.CylinderGeometry(.17, .17, .16, 20), schwarz, x, .08, z, K); const f = NT / 2, front = (b, h) => platte(b, h, .06, .1).rotateX(PI / 2);
    m(front(NB - .2, NH - .36), schwarz, 0, NH / 2 + .07, f, K); m(new T.BoxGeometry(NB - .5, .03, .02), st.kante, 0, 1.12, f + .07, K).castShadow = false; for (let i = 0; i < 7; i++) m(new T.BoxGeometry(2.6, .02, .07), schwarz, 0, NH + .005, -.6 + i * .2, K).castShadow = false;
    const Z = this.zahl = anzeige(2.7, 1.12); Z.position.set(-.62, 1.86, f + .072); K.add(Z); Z.schreib('0,0', 'A'); m(front(2.86, 1.28), graphit, -.62, 1.86, f + .005, K);
    m(new T.CylinderGeometry(.42, .44, .12, 48).rotateX(PI / 2), stahl, 1.55, 1.86, f + .1, K); this.knopf = m(new T.CylinderGeometry(.34, .36, .3, 40).rotateX(PI / 2), graphit, 1.55, 1.86, f + .24, K); m(new T.BoxGeometry(.05, .24, .02), st.kante, 0, .17, .16, this.knopf).castShadow = false;
    for (const s of [-1, 1]) { const q = s > 0 ? st.plus : st.minus; m(new T.CylinderGeometry(.27, .29, .1, 36).rotateX(PI / 2), stahl, s * PX, PY, f + .1, K); m(new T.CylinderGeometry(.19, .2, .34, 32).rotateX(PI / 2), q, s * PX, PY, f + .24, K); }
    this.lampe = m(new T.CylinderGeometry(.07, .07, .04, 20).rotateX(PI / 2), new T.MeshBasicMaterial({ color: '#1d2b40', toneMapped: false }), 0, PY, f + .08, K); m(new T.TorusGeometry(.11, .02, 8, 28), stahl, 0, PY, f + .08, K);
    this.kabel = [0, 1].map(i => { const e = m(new T.BufferGeometry(), garn[i]); return e; }); this.kabelNeu();
  }
  kabelNeu() {                                                                  // Beim Tauschen wandern beide Enden im Bogen zur anderen Klemme
    const u = this.tausch, k = glatt(u), h = sin(PI * u); this.kabelKurven = [0, 1].map(i => { const a = WEGE[i][i], b = WEGE[i][1 - i]; return kurve(a.map((p, j) => { const q = p.clone().lerp(b[j], k); q.y += h * [1.7, 1.6, 1.1, .3, 0][j]; q.z += h * (i ? .9 : -.9) * [1, 1, .8, .2, 0][j]; return q; })); }); this.kabel.forEach((e, i) => { e.geometry.dispose(); e.geometry = new T.TubeGeometry(this.kabelKurven[i], u % 1 ? 48 : 96, .07, 10); }); if (this.kA) this.ketten();
  }
  // ---------- Quecksilber: ein Spiegel, der alles zeigt, was über ihm steht, mit Wellen hinter dem Draht ----------
  quecksilber() {
    const m = bauer(this.s), hg = { color: '#dfe3e8', metalness: 1, roughness: .07, envMapIntensity: 1 }; this.koerper.forEach((p, i) => { m(dreher(p, 96), new T.MeshStandardMaterial({ ...hg, roughness: .16, emissive: '#6f7884', emissiveIntensity: .32 }), C.x, 0, C.z, this.gruppen[i]).castShadow = false; });
    this.ziel = new T.WebGLRenderTarget(512, 512, { type: T.HalfFloatType, samples: 4 }); this.sk = new T.PerspectiveCamera(40, 1, .1, 60); this.sk.layers.set(1); const u = this.hu = { bild: { value: this.ziel.texture }, spm: { value: new T.Matrix4() }, fuss: { value: V(0, 0, 0) }, stab: { value: V(0, 0, 0) }, w: { value: 0 }, zeit: { value: 0 } };
    const mat = new T.MeshStandardMaterial(hg); mat.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;varying vec4 vS;uniform mat4 spm;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vS=spm*modelMatrix*vec4(position,1.);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO;varying vec4 vS;uniform sampler2D bild;uniform vec3 fuss,stab;uniform float w,zeit;vec3 hgN;
float hoch(vec2 p){float s=min(1.,abs(w)*.14),h=-.050*exp(-9.*max(0.,distance(p,fuss.xy)-fuss.z))-.050*exp(-9.*max(0.,distance(p,stab.xy)-stab.z));
 h-=.060*exp(-9.*max(0.,${RS.toFixed(2)}-length(p)));float a=atan(fuss.y,fuss.x),r=length(fuss.xy);
 for(int j=1;j<9;j++){float t=float(j)*.055,b=a-w*t;vec2 q=r*vec2(cos(b),sin(b));float d=(distance(p,q)-t*2.6)/.10;h+=s*.018*(1.-d*d)*exp(-d*d*.7)*exp(-t*3.);}
 return h+.0012*s*sin(p.x*9.+zeit*7.)*sin(p.y*8.-zeit*6.);}`)
        .replace('#include <normal_fragment_maps>', `{vec2 p=vO.xz*vec2(1.,-1.);float e=.02,h=hoch(p);hgN=normalize(vec3(-(hoch(p+vec2(e,0.))-h)/e,1.,(hoch(p+vec2(0.,e))-h)/e));normal=normalize((viewMatrix*vec4(hgN,0.)).xyz);}`)
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>\n{vec2 q=vS.xy/vS.w*.5+.5+hgN.xz*.075;vec4 b=texture2D(bild,clamp(q,.002,.998));vec2 o=vO.xz+hgN.xz*3.2;float g=.30*smoothstep(-2.6,2.6,o.x*.8+o.y*.6)+.46*smoothstep(.62,.0,abs(o.x*.62-o.y*.5+.95))+.22*smoothstep(.30,.0,abs(o.x*.62-o.y*.5-1.25));gl_FragColor.rgb=(gl_FragColor.rgb*.85+vec3(.78,.85,.95)*(.05+g))*(1.-b.a)+b.rgb*(.86-.25*g);}`); };
    const f = this.flaeche = m(new T.CircleGeometry(RS, 96), mat, C.x, HY, C.z); f.geometry.rotateX(-PI / 2); f.castShadow = false;
  }
  spiegeln() {                                                                   // zweite Kamera unter der Oberfläche, nur für Draht, Magnet und Säule
    const r = this.r, k = this.sk, p = this.k.position, m = V(C.x, HY, C.z); k.position.set(p.x, 2 * HY - p.y, p.z); k.up.set(0, 1, 0); k.lookAt(m); k.fov = 2 * asin(min(.9, (RS + .1) / k.position.distanceTo(m))) / G; k.updateProjectionMatrix(); k.updateMatrixWorld(); this.hu.spm.value.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse);
    const b = this.s.background; this.s.background = null; r.shadowMap.autoUpdate = false; r.setClearColor(0, 0); r.setRenderTarget(this.ziel); r.clear(); r.render(this.s, k); r.setRenderTarget(null); r.setClearColor(0, 1); r.shadowMap.autoUpdate = true; this.s.background = b;
  }
  // ---------- Was man sonst nicht sieht: Feldlinien, Strom und Kraft ----------
  unsichtbares() {
    const S0 = this.s;
    const u = this.lu = { deck: { value: 0 }, zeit: { value: 0 }, sinn: { value: 1 } }, mat = new T.ShaderMaterial({ uniforms: u, transparent: true, depthTest: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute float lang;varying float s;varying float d;void main(){s=lang;d=length(position.xz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float deck,zeit,sinn;varying float s,d;void main(){float p=fract(sinn*s*.7-zeit*.55);gl_FragColor=vec4(vec3(.42,.70,1.)*(.55+1.2*smoothstep(.62,.95,p)*step(p,.985))*smoothstep(3.0,1.5,d)*deck,1.);}' });
    const rohr = (p, o) => { const c = kurve(p), g = new T.TubeGeometry(c, p.length * 2, .016, 6), n = g.attributes.position.count, l = new Float32Array(n), L = c.getLength(); for (let i = 0; i < n; i++) l[i] = floor(i / 7) / (p.length * 2) * L; g.setAttribute('lang', new T.BufferAttribute(l, 1)); const e = new T.Mesh(g, mat); e.renderOrder = 20; e.frustumCulled = false; o.add(e); };
    // Linien des oberen Pols, bis sie ins Quecksilber tauchen
    const F = this.linien = new T.Group(), a = ML / 2 / U * .86; F.position.set(C.x, HY + UE - ML / 2, C.z); this.A.add(F); const oben = HY - F.position.y; for (const [t, n, v] of [[.20, 8, 0], [.38, 8, .5], [.56, 8, 0]]) { const p = linie(t, a).map(([x, y]) => [x * U, y * U]), q = []; for (const z of p) { if (z[1] < oben || z[0] > 3.5) break; q.push(z); } if (q.length < 4) continue; const d = q.filter((_, i) => i % 3 === 0 || i === q.length - 1); for (let i = 0; i < n; i++) { const w = (i + v) / n * 2 * PI; rohr(d.map(([x, y]) => [x * cos(w), y, x * sin(w)]), F); } }
    // Kreise um den festen Draht: So wirkt der Strom auf den Pol
    const Q = this.kreise = new T.Group(); Q.position.set(C.x, 0, C.z); this.B.add(Q); for (const y of [HY + .35, HY + 1.0, HY + 1.65]) for (const R of [.62, 1.24, 1.86]) { const p = []; for (let i = 0; i <= 48; i++) p.push([R * cos(i / 48 * 2 * PI), y, -R * sin(i / 48 * 2 * PI)]); rohr(p, Q); }
    // Acht Kompassnadeln auf einer Glasscheibe um den festen Draht: Sie zeigen, wohin das Magnetfeld des Stroms einen Nordpol dreht
    const KO = this.kompass = new T.Group(), st = this.st, em = bauer(KO); KO.position.set(C.x, HY + 1.0, C.z); KO.visible = false; this.B.add(KO); const gl = em(new T.RingGeometry(.3, 1.82, 96).rotateX(-PI / 2), new T.MeshPhysicalMaterial({ color: '#cfe4ff', roughness: .05, transparent: true, opacity: .13, depthWrite: false, side: T.DoubleSide }), 0, -.1, 0); gl.castShadow = gl.receiveShadow = false; const rd = em(new T.TorusGeometry(1.82, .022, 8, 96).rotateX(PI / 2), st.kante, 0, -.1, 0); rd.castShadow = false;
    const halb = s => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([s * .46, 0, 0, 0, 0, .14, 0, .06, 0, s * .46, 0, 0, 0, .06, 0, 0, 0, -.14], 3)); g.computeVertexNormals(); return g; }, farbe = c => new T.MeshBasicMaterial({ color: c, side: T.DoubleSide, toneMapped: false, transparent: true }), rot = farbe('#f0321e'), gruen = farbe('#1f9d55');
    this.nadeln = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = (i + .5) * PI / 4, g = new T.Group(); g.position.set(1.24 * cos(a), 0, -1.24 * sin(a)); g.add(new T.Mesh(halb(1), rot), new T.Mesh(halb(-1), gruen)); for (const e of g.children) e.renderOrder = 22; em(new T.CylinderGeometry(.035, .045, .14, 16), st.stahl, 1.24 * cos(a), -.04, -1.24 * sin(a)); KO.add(g); return { g, a, d: PI / 2, v: 0 }; }); this.probe = this.probeZiel = 0; this.steil = this.steilZiel = 0;
    // Kraftpfeil am unteren Ende des Drahtes, er zeigt immer quer zu Draht und Linien
    const gelb = this.pm = new T.MeshBasicMaterial({ color: '#ffc52e', transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }), W = this.pfeil = new T.Group(); this.s.add(W); this.schaft = new T.Mesh(new T.CylinderGeometry(.06, .06, 1, 16).translate(0, .5, 0).rotateX(PI / 2), gelb); this.spitze = new T.Mesh(new T.ConeGeometry(.2, .46, 24).translate(0, .23, 0).rotateX(PI / 2), gelb); for (const e of [this.schaft, this.spitze]) { e.renderOrder = 24; W.add(e); }
    // Das Dreibein der linken Hand: Daumen (Elektronen) und Zeigefinger (Magnetfeld), der Mittelfinger ist der Kraftpfeil. Alle drei gehen vom selben Punkt am Draht aus.
    this.finger = ['#ffb066', '#7dbbff'].map(f => { const g = new T.Group(), m = gelb.clone(); m.color.set(f); for (const e of [this.schaft, this.spitze]) { const c = new T.Mesh(e.geometry, m); c.renderOrder = 24; g.add(c); } S0.add(g); return { g, m, k: 0 }; }); this.hand = 0; const kn = this.knoten = new T.Mesh(new T.SphereGeometry(.115, 20, 14), gelb.clone()); kn.material.color.set('#fff'); kn.renderOrder = 25; S0.add(kn);
    // Weißer Bogen vorn am Becherrand: Drehsinn
    const X = this.bogen = new T.Group(), hell = this.bm = new T.MeshBasicMaterial({ color: '#eaf2ff', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), R = 2.86, a0 = -128 * G, a1 = -58 * G, q = []; for (let i = 0; i <= 24; i++) { const w = a0 + (a1 - a0) * i / 24; q.push([R * cos(w), 0, -R * sin(w)]); } X.position.set(C.x, HY + .25, C.z); S0.add(X); const e1 = new T.Mesh(new T.TubeGeometry(kurve(q), 40, .045, 8), hell), e2 = new T.Mesh(new T.ConeGeometry(.17, .42, 20).translate(0, .21, 0), hell); e2.position.set(...q[24]); e2.quaternion.setFromUnitVectors(V(0, 1, 0), V(-sin(a1), 0, -cos(a1))); for (const e of [e1, e2]) { e.renderOrder = 23; X.add(e); }
    this.ketten();
  }
  ketten() {                                                                    // Lichtpunkte sind Elektronen: Sie laufen vom Minuspol durch Kabel, Quecksilber, Draht und Säule zum Pluspol
    const neu = (c, um, o) => { const q = c.getSpacedPoints(Math.ceil(c.getLength() / .06)); if (um) q.reverse(); const n = floor(q.length / 6), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(max(1, n) * 3), 3)); if (!this.punkte) { this.punkte = new T.PointsMaterial({ map: punkt(), color: '#ffb066', size: 12, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }); this.punkte.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nmvPosition.z+=.19;gl_Position=projectionMatrix*mvPosition;'); }; }      // knapp vor ihrem Draht, aber hinter allem, was davor steht
    const m = new T.Points(g, this.punkte); m.frustumCulled = false; m.renderOrder = 21; o.add(m); return { w: q, n, m }; };
    for (const k of this.kA || []) { k.m.removeFromParent(); k.m.geometry.dispose(); } const v = this.tausch < .5, S = this.s, hin = kurve([FA, V(SA.x, .8, SA.z), V(SA.x, 4, SA.z), V(SA.x, SA.y + 7.0, SA.z)]), weg = kurve([V(C.x, .62, C.z), V(C.x - .6, .55, C.z + .35), V(.1, .5, 1.35), FB]);
    // v: Kabel 0 (Säule) liegt am Pluspol. Dann laufen die Elektronen im Draht nach oben.
    this.kA = [neu(this.kabelKurven[0], v, S), neu(hin, v, S), neu(this.armKurve, v, S), neu(this.drahtKurve, v, this.draht), neu(this.fest, v, this.B), neu(weg, v, S), neu(this.kabelKurven[1], !v, S)]; this.ks ||= 0; this.wandern(0);
  }
  wandern(ds) { this.ks = (this.ks + ds) % 6; for (const k of this.kA) { const p = k.m.geometry.attributes.position; for (let i = 0; i < k.n; i++) { const x = i * 6 + this.ks, j = min(k.w.length - 1, floor(x)), a = k.w[j], b = k.w[min(k.w.length - 1, j + 1)], t = x - j; p.setXYZ(i, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t); } p.needsUpdate = true; } }
  wechsel(o) { this.dort = o; }                                                 // Die Kamera fährt dicht ans Quecksilber, dabei wird der Becher getauscht
  zeigeOrt() { this.A.visible = this.ort === 'draht'; this.B.visible = !this.A.visible; this.kA[3].m.visible = this.A.visible; }
  get taucht() { return 1 - this.hub; }                                          // so weit ist der Strom hochgefahren
  get faehrt() { return this.nah > 0 || this.dort !== this.ort; }
  stelleMagnet() {                                                              // um: 0 Nord oben, 1 Süd oben; dazwischen heraus, herum und wieder hinein
    const u = this.um % 1, half = floor(this.um) * PI, hebt = min(teil(u, 0, .32), 1 - teil(u, .70, 1)), vor = min(teil(u, .20, .42), 1 - teil(u, .58, .80)), dreh = half + PI * teil(u, .34, .66); this.magnet.position.set(C.x, HY + UE - ML / 2 + 2.3 * hebt, C.z + 3.0 * vor); this.magnet.rotation.set(0, 0, dreh);
    const s = this.schwimmer, c = cos(this.phi), z = -sin(this.phi), r = 1.0, h = HY + UE * .98, l = SL / 2, o = V(C.x + c * (r + UE * Math.tan(KIPP)), h, C.z + z * (r + UE * Math.tan(KIPP))), a = V(c * sin(KIPP), cos(KIPP), z * sin(KIPP)); s.quaternion.setFromUnitVectors(V(0, 1, 0), a.clone().lerp(V(0, 1, 0), hebt).normalize()).premultiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), dreh)); const mitte = o.addScaledVector(a, -l); if (hebt) mitte.lerp(V(C.x + 0, h - l + 3.4, C.z + 3.0 * vor), hebt); s.position.copy(mitte); { const p = teil(this.probe, 0, .55), k = 1 - teil(this.probe, .45, 1); s.position.y += 7 * p; s.visible = p < .99; this.kompass.visible = k < .99; this.kompass.position.y = HY + 1.0 + 6 * k; }      // erst geht der Magnet nach oben hinaus, dann kommen die Kompassnadeln
  }
  schritt(dt) {
    this.zeit += dt; this.dt = dt; if (this.freiZiel) for (const n of 'xywh') this.frei[n] += (this.freiZiel[n] - this.frei[n]) * (1 - exp(-dt * 6));
    if (this.dort !== this.ort) { this.nah = min(1, this.nah + dt / .8); if (this.nah === 1) { this.ort = this.dort; this.zeigeOrt(); } } else if (this.nah) this.nah = max(0, this.nah - dt / 1.0);
    if (this.heim) { const k = exp(-dt * 5); this.dreh.a *= k; this.dreh.b *= k; } this.blick = this.ruhig ? this.blickZiel : this.blick + (this.blickZiel - this.blick) * (1 - exp(-dt * 3.2)); if (this.ruhig) this.r.domElement.style.opacity = this.nah ? 1 - glatt(this.nah) : '';
    this.hub += (this.hubZiel - this.hub) * (1 - exp(-dt * 7)); if (abs(this.hubZiel - this.hub) < .002) this.hub = this.hubZiel; this.zahl.schreib(abs(this.I).toFixed(1).replace('.', ','), 'A'); this.lampe.material.color.set(this.I ? '#7ff0a8' : '#1d2b40'); this.knopf.rotation.z = 2.3 - 4.6 * abs(this.soll || 0) / M.strom.max;
    if (this.tausch !== this.tauschZiel) { const s = sign(this.tauschZiel - this.tausch); this.tausch = klemm(this.tausch + s * dt / 1.25, 0, 1); if (abs(this.tausch - this.tauschZiel) < .001) this.tausch = this.tauschZiel; this.kabelNeu(); }
    if (this.um < this.umZiel) this.um = min(this.umZiel, this.um + dt / 2.2); if (this.probe !== this.probeZiel) this.probe = this.probe < this.probeZiel ? min(1, this.probe + dt / 1.9) : max(0, this.probe - dt / 1.9); this.steil = this.ruhig ? this.steilZiel : this.steil + (this.steilZiel - this.steil) * (1 - exp(-dt * 3)); this.stelle(dt);
  }
  stelle(dt = 0) {
    this.draht.rotation.y = this.phi; this.stelleMagnet(); const A = this.ort === 'draht', c = cos(this.phi), z = sin(this.phi), h = this.hu, m = this.magnet.position; h.zeit.value = this.w ? this.zeit : 0; h.w.value = klemm(this.w, -14, 14);
    if (A) { h.fuss.value.set(RK * c, RK * z, .055); h.stab.value.set(m.x - C.x, -(m.z - C.z), this.um % 1 > .3 && this.um % 1 < .72 ? -9 : MR); } else { h.fuss.value.set(1.02 * c, 1.02 * z, this.probe > .08 || this.um % 1 > .22 && this.um % 1 < .8 ? -9 : MR); h.stab.value.set(0, 0, .05); }
    this.unsicht += ((this.zeigt ? 1 : 0) - this.unsicht) * (1 - exp(-dt * 5)); if (this.unsicht < .004 && !this.zeigt) this.unsicht = 0; const u = this.unsicht, an = klemm(abs(this.I) * .8, 0, 1), feld = this.um % 1 ? 0 : 1; this.lu.zeit.value = this.zeit; this.lu.sinn.value = A ? (floor(this.um) % 2 ? -1 : 1) : (this.I > 0 ? -1 : 1); this.lu.deck.value = u * (A ? feld * .8 : an * .8); this.linien.visible = this.kreise.visible = u > .01;
    if (this.kompass.visible) this.nadelnDrehen(dt); this.kreise.children.forEach((e, i) => { e.visible = !this.probe || i > 2 && i < 6; });      // um die Nadeln nur die Kreise auf ihrer Höhe
    this.wandern(dt * (abs(this.I) > .05 ? 11 + abs(this.I) * .9 : 0)); this.punkte.opacity = an * .8; this.punkte.size = this.pt || 12;
    this.pf += ((this.pfeilt && an > .5 && feld ? 1 : 0) - this.pf) * (1 - exp(-dt * 7)); if (this.pf < .004 && !this.pfeilt) this.pf = 0; this.pm.opacity = this.pf; this.pfeil.visible = this.pf > .01;
    if (this.pf > .01) { const s = this.sinn(), R = A ? RK * .93 : 1.13, l = this.lang(); this.pfeil.position.set(C.x + R * c, HY + (A ? .42 : 1.02), C.z - R * z); this.pfeil.rotation.y = this.phi + (s > 0 ? PI : 0); this.schaft.scale.z = max(.01, l * this.pf - .40); this.spitze.position.z = max(0, l * this.pf - .42); }
    this.finger.forEach((f, i) => { f.k += ((this.hand > i && A && feld && (i || an > .5) ? 1 : 0) - f.k) * (1 - exp(-dt * 6)); f.g.visible = f.k > .01; f.m.opacity = f.k; if (!f.g.visible) return; const l = FL[i] * f.k; f.g.position.copy(this.griffOrt()); f.g.quaternion.setFromUnitVectors(V(0, 0, 1), this.zeigt3(i)); f.g.children[0].scale.z = max(.01, l - .40); f.g.children[1].position.z = max(0, l - .42); });
    this.knoten.position.copy(this.griffOrt()); this.knoten.material.opacity = max(this.finger[0].k, this.finger[1].k); this.knoten.visible = this.knoten.material.opacity > .01;
    const sk = abs(this.w) > .8 && !this.faehrt && this.bogenAn ? 1 : 0; if (sk) this.dreht = sign(this.w); this.bm.opacity += (sk * .9 - this.bm.opacity) * (1 - exp(-dt * 6)); this.bogen.visible = this.bm.opacity > .02; this.bogen.scale.x = this.dreht || 1; this.setze();
  }
  nadelnDrehen(dt) {                                                            // Jede Nadel richtet sich nach Erdfeld (nach hinten, 20 µT) und Feld des Stroms, zusammen gerechnet, und schwingt gedämpft ein
    const b = -2e-7 * this.I / (1.24 * M.einheit) / 2e-5; for (const n of this.nadeln) { const x = -b * sin(n.a), y = 1 + b * cos(n.a), st = hypot(x, y), z = Math.atan2(y, x); if (dt > .2) { n.d = z; n.v = 0; } else for (let i = 0; i < 4; i++) { n.v += (16 * min(4, st) * sin(z - n.d) - 4.2 * n.v) * dt / 4; n.d += n.v * dt / 4; } n.g.rotation.y = n.d; }
  }
  griffOrt() { return V(C.x + RK * .93 * cos(this.phi), HY + .42, C.z - RK * .93 * sin(this.phi)); }
  zeigt3(i) { if (!i) return V(0, this.tausch < .5 ? 1 : -1, 0); const s = floor(this.um) % 2 ? -1 : 1; return V(s * cos(this.phi), 0, -s * sin(this.phi)); }      // Elektronen laufen dem festgelegten Strom entgegen; das Feld zeigt vom Nordpol weg, zum Südpol hin
  fingerOrt(i, gr = 1) { const o = this.griffOrt(), a = this.bild(o), b = this.bild(o.addScaledVector(this.zeigt3(i), FL[i])), u = b.x - a.x, v = b.y - a.y, d = hypot(u, v) || 1; if (i && u > 0) return { x: b.x, y: b.y - 32 * gr }; return { x: b.x + u / d * 44 * gr, y: b.y + v / d * 26 * gr }; }
  lang() { return this.lange && this.ort === 'draht' ? 1.7 : (this.ort === 'draht' ? 1.35 : 1.75) * min(1.5, .55 + abs(this.I) * .05); }
  sinn() { return -sign(this.I) * (floor(this.um) % 2 ? -1 : 1); }                // Drehsinn der Kraft: −1 mit dem Uhrzeiger
  groesse(w, h, frei) {                                                         // frei: Rechteck, das Titel, Bedienfeld und Tafeln nicht verdecken
    const d = min(2, devicePixelRatio || 1); if (w !== this.w0 || h !== this.h || d !== this.d2) { this.d2 = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.frei = { ...frei }; } this.freiZiel = frei; this.w0 = w; this.h = h; this.k.aspect = w / h; this.pt = max(9, min(18, frei.w * .028)) * d; this.setze();
  }
  setze() {
    if (!this.w0) return; const f = this.frei, k = this.k, v = this.ruhig ? 0 : glatt(this.nah), n = glatt(klemm(this.blick, 0, 1)), breit = f.w / f.h, hoch = klemm((1.25 - breit) / .5, 0, 1);
    const mitte = V(-1.28, 3.35, 0).lerp(V(C.x, 4.75, C.z), n).lerp(V(C.x, HY, C.z), v), e = einpassen({ w: this.w0, h: this.h, frei: f, mitte, breite: 11.3 + (6.4 - 11.3) * n + (1.7 - (11.3 + (6.4 - 11.3) * n)) * v, hoehe: 9.0 + (7.1 - 9.0) * n - (5.2 - 2.4 * n) * v, a: this.dreh.a + (4 + 4 * n) * G, b: klemm(this.dreh.b + (17 + 6 * hoch + 5 * n + 34 * v + 13 * this.steil) * G, .12, 1.5) });
    k.position.copy(e.ort); k.lookAt(mitte); k.setViewOffset(this.w0, this.h, -e.x, -e.y, this.w0, this.h); k.updateMatrixWorld();
  }
  bild(p) { return aufsBild(p, this.k, this.w0, this.h); }
  fuss() { return V(C.x + RK * cos(this.phi), HY, C.z - RK * sin(this.phi)); }
  winkel(x, y) {                                                                // Punkt auf dem Bildschirm → Winkel und Abstand auf der Höhe des Quecksilbers
    const k = this.k, p = V(x / this.w0 * 2 - 1, 1 - y / this.h * 2, .5).unproject(k).sub(k.position), t = (HY - k.position.y) / p.y; if (!(t > 0)) return null; const q = k.position.clone().addScaledVector(p, t); return { a: Math.atan2(-(q.z - C.z), q.x - C.x), r: hypot(q.x - C.x, q.z - C.z) };
  }
  pole() { return [this.bild(am(PX - .62, PY, NT / 2 + .3)), this.bild(am(-PX + .62, PY, NT / 2 + .3))]; }
  kasten() { return [this.bild(am(1.5, NH / 2, NT / 2)), this.bild(am(-1.5, NH / 2, NT / 2))]; }
  kraftOrt(gr = 1) {                                                            // hinter der Pfeilspitze, damit der Pfeil frei bleibt
    const s = this.sinn(), A = this.ort === 'draht', R = A ? RK * .93 : 1.13, l = this.lang(), c = cos(this.phi), z = sin(this.phi), y = HY + (A ? .42 : 1.02), a = this.bild(V(C.x + R * c, y, C.z - R * z)), b = this.bild(V(C.x + R * c - s * l * z, y, C.z - R * z - s * l * c)), u = b.x - a.x, v = b.y - a.y, d = hypot(u, v) || 1; return { x: b.x + u / d * 30 * gr, y: b.y + v / d * 20 * gr + (abs(u) < 14 ? 6 : 0) };
  }
  feldOrt() { return this.bild(this.ort === 'draht' ? V(C.x + 1.75, HY + UE + 1.25, C.z) : V(C.x + 1.5, HY + 2.35, C.z)); }
  polOben() { const A = this.ort === 'draht', o = A ? V(C.x, HY + UE + .42, C.z) : V(C.x + 1.27 * cos(this.phi), HY + UE + .5, C.z - 1.27 * sin(this.phi)); return this.bild(o); }
  schilder() { const A = this.ort === 'draht', f = V(C.x + RK * .5 * cos(this.phi), HY + (HK - HY) * .5, C.z - RK * .5 * sin(this.phi)); return { Netzgerät: this.bild(am(0, NH + .45, 0)), Quecksilber: this.bild(V(C.x + .7, HY - .75, C.z + 2.3)), Draht: this.bild(A ? f.add(V(1.15, .4, 0)) : V(C.x + .95, HK - .8, C.z)), Magnet: this.bild(A ? V(C.x - 1.35, HY + UE + .15, C.z) : V(C.x - 1.9, HY + UE + .2, C.z)) }; }
  heile() { spiegelung(this.r, this.s); this.zahl.neu(); this.stand = ''; }      // nach einem Verlust der Grafik fehlt die gerechnete Spiegelung
  male() {                                                                       // Steht alles still, wird nicht neu gezeichnet: Das schont den Akku
    const f = this.frei, t = [this.phi * 9, this.dreh.a * 9, this.dreh.b * 9, this.nah, this.blick, this.hub, this.tausch, this.um, this.probe, this.steil, this.unsicht, this.pf, f.x, f.y, f.w, f.h, this.w0, this.h].map(v => (+v || 0).toFixed(3)).join() + this.ort + this.d2 + this.I.toFixed(1), lebt = this.unsicht > .01 || abs(this.I) > .05;
    if (t === this.stand && !lebt) return false; this.stand = t; this.spiegeln(); this.r.render(this.s, this.k); return true;
  }
}
