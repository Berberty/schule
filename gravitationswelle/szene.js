// Der Detektor in Echtzeit (three.js): Laser, Strahlteiler, zwei Arme mit aufgehängten Spiegeln, Ausgang. Licht, Stoffe, Kammern und Raum kommen aus labor.js. Dahinter schweben die zwei Schwarzen Löcher mit ihrer Welle.
import * as T from '../saturn-v/lib/three.module.min.js';
import * as P from './physik.js';
import { zeichner, leitung, punkt, einpassen, aufsBild } from './buehne.js';
import { laborlicht, laborstoffe, raum, teile } from './labor.js';
const { PI, sin, cos, min, max, abs, exp, atan2, sqrt } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), W2 = Math.SQRT1_2;
// Achsen: R = rechter Arm, L = linker Arm (beide schräg nach hinten), der Laser steht vorn links, der Ausgang vorn rechts. Alles steht in einer Gruppe, die K-fach verkleinert auf dem Boden steht.
const K = .74, TIEF = 1.5;
export const R = V(W2, 0, -W2), L = V(-W2, 0, -W2), ARM = 9.2, HOCH = 1.5, VORN = 4.3;
const NULL = V(0, HOCH, 0), auf = (d, s, y = HOCH) => V(d.x * s, y, d.z * s);
export const LOECHER = V(0, 14.5, -30);
export const HUB = .95;                                             // so weit schwingen die Spiegel im Bild, rund 10^20-fach übertrieben

// Der Raum als Gitter knapp über dem Tisch: Die Welle dehnt es längs des einen Arms und staucht es längs des anderen
function gitter() {
  const u = { h: { value: 0 }, netz: { value: 0 } }, m = new T.Mesh(new T.CircleGeometry(60, 64).rotateX(-PI / 2), new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec2 w;void main(){w=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float h,netz;varying vec2 w;void main(){float a=dot(w,vec2(${W2},-${W2})),l=dot(w,vec2(-${W2},-${W2}));vec2 k=vec2(a/(1.+h*.105),l/(1.-h*.105))/1.55,b=fwidth(k),f=abs(fract(k-.5)-.5)/b;float z=(1.-min(min(f.x,f.y)/1.25,1.))*netz*exp(-length(w)*.05)*(1.-smoothstep(.25,.7,max(b.x,b.y)));gl_FragColor=vec4(vec3(.30,.55,1.)*z*.85,1.);}` })); m.position.y = .03; m.renderOrder = 2; return { m, u };
}
// Sterne: Sie erscheinen erst, wenn der Blick zu den Schwarzen Löchern geht
function sterne() {
  let s = 7; const z = () => (s = (s * 16807) % 2147483647) / 2147483647, p = [], c = [], gr = [];
  for (let i = 0; i < 5200; i++) { const a = z() * 2 * PI, y = .03 + .97 * z(), r = sqrt(1 - y * y), k = Math.pow(z(), 5), w = z(); p.push(290 * r * cos(a), 290 * y, 290 * r * sin(a)); const h = (.40 + .60 * k) * min(1, y * 7); c.push(h * (w < .3 ? 1 : .82), h * .9, h * (w < .3 ? .78 : 1)); gr.push(1.5 + 2.6 * k); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('farbe', new T.Float32BufferAttribute(c, 3)); g.setAttribute('gr', new T.Float32BufferAttribute(gr, 1));
  const u = { dichte: { value: 1 }, k: { value: 0 } }, m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: u, vertexShader: 'attribute vec3 farbe;attribute float gr;uniform float dichte;varying vec3 c;void main(){c=farbe;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=gr*dichte;}', fragmentShader: 'uniform float k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*exp(-d*d*3.)*k,1.);}' })); m.renderOrder = -6; return { m, u };
}
// Schwarze Löcher und Welle auf einer Fläche: Die Phase der Welle an jeder Stelle ist die der Löcher zu der Zeit, als sie dort losgelaufen ist
export const TEMPO = 9.5, WEG = LOECHER.length(), SPAET = 2.6;      // Welle im Bild, Längen je s; nach SPAET s kommt sie beim Detektor an
function loecher() {
  const n = 512, d = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const t = P.DAUER * i / (n - 1); d.set([P.phase(t), P.staerke(t), P.abstand(t), 0], i * 4); }
  const tx = new T.DataTexture(d, n, 1, T.RGBAFormat, T.FloatType); tx.needsUpdate = true; const G = 36;
  const u = { tab: { value: tx }, t: { value: -9 }, ab: { value: 9 }, zl: { value: .02 }, da: { value: 1 } }, f0 = 2 * PI * P.frequenz(0);
  const m = new T.Mesh(new T.PlaneGeometry(G * 2, G * 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: `varying vec2 w;varying float y;void main(){w=uv*2.-1.;y=(modelMatrix*vec4(position,1.)).y/${K.toFixed(3)};gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D tab;uniform float t,ab,zl,da;varying vec2 w;varying float y;
vec3 zu(float x){if(x<0.)return vec3(${P.phase(0).toFixed(4)}+${f0.toFixed(3)}*x,${P.staerke(0).toFixed(3)},1.);float i=clamp(x/${P.DAUER.toFixed(3)},0.,1.)*${(n - 1).toFixed(1)};int k=int(min(i,${(n - 2).toFixed(1)}));return mix(texelFetch(tab,ivec2(k,0),0).xyz,texelFetch(tab,ivec2(k+1,0),0).xyz,i-float(k));}
void scheibe(vec2 p,float r,inout vec3 c,inout float a){float d=length(p),px=fwidth(d);float ring=exp(-pow((d-r*1.13)/(r*.075+px*.5),2.));float hof=exp(-max(d-r,0.)/(r*.55))*.50;c+=vec3(.78,.88,1.)*ring*1.15+vec3(.30,.48,1.)*hof;a=max(a,max(ring,hof*.8));float s=1.-smoothstep(r-px,r+px,d);c*=1.-s;a=max(a,s);}
void main(){vec2 p=w*${G.toFixed(1)};float d=length(p),an=atan(p.y,p.x);vec3 c=vec3(0.);float a=0.;
float tr=t-(max(d-1.5,0.)/${TEMPO.toFixed(1)})*zl;vec3 z=zu(tr);float s=cos(z.x-2.*an),b=pow(max(s,0.),2.2)-.35*pow(max(-s,0.),2.);float st=(z.y-.20)*smoothstep(1.4,4.5,d)*exp(-d*.036)*max(smoothstep(ab,ab+.012,tr),1.-smoothstep(6.,15.,d))*smoothstep(${G.toFixed(1)},${(G * .7).toFixed(1)},d)*step(tr,${P.DAUER.toFixed(3)})*smoothstep(-1.,5.,y);
c+=vec3(.26,.56,1.)*max(b,0.)*st*1.2;a=max(a,max(b,0.)*st*.55);
vec3 j=zu(min(t,${P.DAUER.toFixed(3)}));float eins=smoothstep(${(P.VOR - .004).toFixed(4)},${(P.VOR + .001).toFixed(4)},t),weit=j.z*7.4*(1.-eins);vec2 r=vec2(cos(j.x*.5),sin(j.x*.5));
c+=vec3(.55,.72,1.)*exp(-d*.42)*exp(-pow((t-${P.VOR.toFixed(3)})/.006,2.))*.9;
if(eins<1.){scheibe(p-r*weit*.446,1.36*(1.+.25*eins),c,a);scheibe(p+r*weit*.554,1.10*(1.+.25*eins),c,a);}else scheibe(p*vec2(1.+.10*j.y*cos(j.x),1.-.10*j.y*cos(j.x)),2.25,c,a);
gl_FragColor=vec4(pow(c,vec3(.8)),a)*da;}`, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true }));
  m.position.copy(LOECHER); m.renderOrder = -4; return { m, u };
}
// Strahl: Band, das sich zum Betrachter dreht; helle Stellen laufen mit dem Licht mit
const VSB = `uniform vec3 A,B;uniform float breit;varying vec2 w;varying float s;void main(){vec3 p=mix(A,B,position.x);vec4 m=modelViewMatrix*vec4(p,1.);vec3 d=normalize((modelViewMatrix*vec4(B-A,0.)).xyz),q=normalize(cross(d,normalize(m.xyz)));m.xyz+=q*position.y*breit;w=vec2(position.x,position.y);s=position.x*length(B-A);gl_Position=projectionMatrix*m;}`;
const ZEIT = { value: 0 };
class Strahl {
  constructor(a, b, breit = .30 * K) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.u = { A: { value: a }, B: { value: b }, breit: { value: breit }, bis: { value: 0 }, kraft: { value: 1 }, zeit: ZEIT };
    this.m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: this.u, side: T.DoubleSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: VSB,
      fragmentShader: `uniform float bis,kraft,zeit;varying vec2 w;varying float s;void main(){if(w.x>bis)discard;float h=abs(w.y),k=exp(-h*h*60.),o=exp(-h*4.6)*.42*(1.-h);float l=.62+.38*sin((s-zeit*2.6)*6.2832/.62);vec3 c=vec3(1.,.10,.055)*(k*1.5+o)*l+vec3(1.,.62,.50)*k*k*.85*l;gl_FragColor=vec4(c*kraft,1.);}` })); this.m.frustumCulled = false; this.m.renderOrder = 6;
  }
}
const glanz = (gr, farbe) => { const u = { k: { value: 0 }, f: { value: new T.Color(farbe) } }; const m = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: farbe, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); m.scale.setScalar(gr); m.renderOrder = 8; m.k = v => { m.material.opacity = v; m.visible = v > .004; }; return m; };

export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv); r.shadowMap.autoUpdate = false; const s = this.s = new T.Scene(), g = this.g = new T.Group(); g.scale.setScalar(K); g.position.z = TIEF * K; s.add(g); this.k = new T.PerspectiveCamera(30, 1, .3, 400);
    this.dreh = { a: 0, b: 0, z: 1 }; this.sicht = null; this.frei = { x: 0, y: 0, w: 1, h: 1 }; this.h = 0; this.bis = 0; this.hell = 0; this.schub = 0; this.zeit = 0; this.all = 0;
    this.umgebung(); this.sterne = sterne(); s.add(this.sterne.m); this.gitter = gitter(); this.loch = loecher(); g.add(this.gitter.m, this.loch.m);
    this.rot = new T.PointLight(0xff3520, 0, 2.5, 1.6); this.rot.position.copy(NULL); g.add(this.rot); this.baue(); g.updateMatrixWorld(true); this.setze();
  }
  umgebung() { const s = this.s; if (this.lampen) s.remove(...this.lampen); const vor = [...s.children]; this.leuchten = laborlicht(this.r, s); s.background ||= new T.Color('#0a0e14'); this.lampen = s.children.filter(x => !vor.includes(x)); this.r.shadowMap.needsUpdate = true; }
  baue() {
    const g = this.g, st = laborstoffe(), { m, lang, kammer, stuetze, rohr, kasten } = teile(g, st); this.wand = raum(this.s, st);
    const gruppe = (d, sz) => { const e = new T.Group(); e.position.copy(auf(d, sz, 0)); e.rotation.y = atan2(-d.z, d.x); g.add(e); return e; };      // lokale x-Achse zeigt entlang d
    // Strahlteiler: halb durchlässige Glasscheibe in schlanker Halterung, in einer Kammer ohne Deckel
    const mi = new T.Group(); g.add(mi); kammer(mi, 1.72, 2.5, 0, false, .5); const te = new T.Group(); te.position.copy(NULL); g.add(te); const sch = lang([[0, -.07], [.70, -.07], [.72, -.05], [.72, .05], [.70, .07], [0, .07]], new T.MeshPhysicalMaterial({ color: '#cfe6ff', roughness: .03, metalness: .2, transparent: true, opacity: .34, envMapIntensity: 1.8, side: T.DoubleSide, depthWrite: false }), 0, 0, 0, te); sch.castShadow = false; sch.renderOrder = 7;
    for (const z of [-.86, .86]) { m(kasten(.12, 1.9, .10, .02), st.alu, 0, -.34, z, te); m(kasten(.14, .10, .16, .02), st.schwarz, 0, 0, z * .95, te); } m(kasten(.5, .10, 1.95, .02), st.alu, 0, -1.25, 0, te); m(new T.TorusGeometry(.75, .045, 12, 64).rotateY(PI / 2), st.stahl, 0, 0, 0, te);
    for (const d of [R, L]) { const von = 2.5, bis = ARM - 2.35; rohr(gruppe(d, (von + bis) / 2), bis - von, HOCH); }
    // Endspiegel: schwere Glaszylinder. Sie hängen an Glasfasern unter einer zweiten Masse, und die an der Decke der Kammer.
    const blank = new T.MeshPhysicalMaterial({ color: '#bfdcff', metalness: .25, roughness: .05, emissive: '#1c3550', transparent: true, opacity: .82, envMapIntensity: 1.6 }), belag = new T.MeshStandardMaterial({ color: '#cfe0f5', metalness: .35, roughness: .12, emissive: '#26394f' });
    this.spiegel = [R, L].map(d => {
      const o = gruppe(d, ARM); kammer(o, 1.75, 4.1, atan2(-d.z, d.x)); // Tragplatte mit Lochraster auf zwei Trägern, die in der Kammerwand sitzen; darunter ein offenes Gestell, die zwei oberen Massen und ihre Drähte
      m(new T.CylinderGeometry(1.28, 1.28, .16, 64), st.alu, 0, 4.0, 0, o); const loch = new T.InstancedMesh(new T.CylinderGeometry(.035, .035, .01, 8), st.schwarz, 200), q = new T.Object3D(); let n = 0; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) if (Math.hypot(i, j) * .19 < 1.18 && n < 200) { q.position.set(i * .19, 4.085, j * .19); q.updateMatrix(); loch.setMatrixAt(n++, q.matrix); } loch.count = n; o.add(loch);
      for (const j of [-.98, .98]) { for (const i of [-.26, .26]) m(kasten(.09, 3.62, .09, .02), st.alu, i, 2.10, j, o); for (const y of [.36, 1.0, 2.2, 3.0]) m(kasten(.52, .08, .07, .02), st.alu, 0, y, j, o); } m(kasten(.50, .10, 2.0, .02), st.alu, 0, .30, 0, o);
      m(kasten(.46, .22, 1.10, .05), st.stahl, 0, 3.66, 0, o); m(kasten(.50, .34, 1.30, .06), st.stahl, 0, 3.20, 0, o); for (const j of [-.5, .5]) for (const i of [-.12, .12]) { m(new T.CylinderGeometry(.012, .012, .26, 6), st.stahl, i, 3.42, j, o); m(new T.CylinderGeometry(.012, .012, .2, 6), st.stahl, i, 3.84, j, o); }
      const sp = new T.Group(); sp.position.y = HOCH; o.add(sp); lang([[0, -.24], [.70, -.24], [.74, -.20], [.74, .20], [.70, .24], [0, .24]], blank, 0, 0, 0, sp, 72); lang([[0, 0], [.69, 0]], belag, -.245, 0, 0, sp, 72).material.side = T.DoubleSide; for (const z of [-.72, .72]) m(new T.BoxGeometry(.30, .16, .07), st.weiss, 0, .12, z, sp);
      const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(24), 3)); const f = new T.LineSegments(fg, new T.LineBasicMaterial({ color: '#f4faff', transparent: true, opacity: .95 })); o.add(f);
      const pf = d === R && this.pfeil(); if (pf) { pf.position.set(0, 5.35, 0); o.add(pf); } return { d, f, sp, pf, x: 0 };
    });
    // Laser: geschlossenes Gehäuse auf einem Träger, Kabel nach hinten
    const la = gruppe(R, -VORN); m(kasten(2.3, .86, 1.05, .10), st.weiss, -.45, HOCH, 0, la); m(kasten(1.5, .05, .02, .008), st.blau, -.75, HOCH - .25, .53, la); for (let i = 0; i < 9; i++) m(new T.BoxGeometry(.035, .30, .02), st.schwarz, -1.36 + i * .085, HOCH + .06, .522, la); for (const x of [-1.62, .70]) m(kasten(.10, .80, .98, .04), st.schwarz, x, HOCH, 0, la); { const a = m(new T.PlaneGeometry(.52, .26), new T.MeshBasicMaterial({ color: '#0b1626', toneMapped: false }), .22, HOCH + .10, .531, la), b = m(new T.PlaneGeometry(.40, .02), new T.MeshBasicMaterial({ color: '#7fb4ff', toneMapped: false }), .22, HOCH + .15, .534, la), c = m(new T.PlaneGeometry(.26, .02), b.material, .15, HOCH + .06, .534, la); for (const e of [a, b, c]) e.castShadow = e.receiveShadow = false; } lang([[0, 0], [.30, 0], [.30, .10], [.20, .12], [.20, .34], [.13, .36], [0, .36]], st.stahl, .74, HOCH, 0, la); m(kasten(2.7, .14, 1.35, .03), st.alu, -.45, HOCH - .52, 0, la); for (const x of [-1.3, .4]) stuetze(la, x, HOCH - .60, .9);
    this.lampe = m(new T.SphereGeometry(.07, 20, 14), new T.MeshBasicMaterial({ color: 0x3a1512 }), -.42, HOCH + .44, 0, la); this.lampe.castShadow = false; this.lampeG = glanz(1.5 , 0xff4a30); this.lampeG.position.copy(this.lampe.position); la.add(this.lampeG); m(leitung([[-1.6, HOCH, 0], [-2.3, HOCH - .15, .15], [-2.9, .35, .5], [-3.9, .10, 1.0], [-5.2, .10, 2.4], [-7, .10, 6], [-10, .10, 13]], .075, 200), st.kabel, 0, 0, 0, la);
    // Ausgang: Lichtsensor, vereinfacht als runder Schirm im schwarzen Gehäuse
    const au = gruppe(L, -VORN); stuetze(au, 0, HOCH - .72, .5); lang([[.80, -.30], [.95, -.30], [.98, -.27], [.98, .10], [.95, .13], [.80, .13]], st.schwarz, 0, HOCH + .16, 0, au); m(new T.TorusGeometry(.90, .05, 12, 72).rotateY(PI / 2), st.stahl, -.29, HOCH + .16, 0, au); m(new T.TorusGeometry(.90, .05, 12, 72).rotateY(PI / 2), st.stahl, .13, HOCH + .16, 0, au);
    m(leitung([[-.35, HOCH - .55, .1], [-.5, .9, .5], [-.6, .12, 1.2], [-1.4, .10, 2.4], [-3, .10, 4], [-7, .10, 7]], .05, 160), st.kabel, 0, 0, 0, au); for (let i = 0; i < 3; i++) m(new T.TorusGeometry(.99, .022, 10, 72).rotateY(PI / 2), st.schwarz, -.20 + i * .10, HOCH + .16, 0, au);
    this.schirm = m(new T.CircleGeometry(.79, 56).rotateY(PI / 2), new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { b: { value: 0 } }, vertexShader: 'varying vec2 w;void main(){w=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float b;varying vec2 w;void main(){float d=length(w-vec2(0.,-.20));float k=exp(-d*d*9.),o=exp(-d*2.6);vec3 c=vec3(.016,.017,.024)+vec3(1.,.09,.05)*(k*1.4+o*.40)*b+vec3(1.,.7,.6)*k*k*b*.9;gl_FragColor=vec4(pow(c,vec3(.4545)),1.);}` }), 0, HOCH + .16, 0, au);
    this.schirmG = glanz(4.2, 0xff3a24); this.schirmG.material.depthTest = false; this.schirmG.position.copy(auf(L, -VORN)); g.add(this.schirmG);
    // Strahlen, hin und zurück leicht versetzt, damit man beide sieht
    const o = .13, q = (d, e) => V(-d.z * e, 0, d.x * e), str = (d, a, b, e) => { const x = new Strahl(auf(d, a).add(q(d, e)), auf(d, b).add(q(d, e))); x.q = q(d, e); g.add(x.m); return x; };
    this.st = { ein: str(R, -VORN + 1.05, 0, 0), rh: str(R, 0, ARM, -o), rr: str(R, ARM, 0, o), lh: str(L, 0, ARM, o), lr: str(L, ARM, 0, -o), aus: str(L, 0, -VORN, 0) };
    this.mitteG = glanz(1.7, 0xff5a3c); this.mitteG.position.copy(NULL); g.add(this.mitteG);
  }
  pfeil() { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: 0xffc52e, transparent: true, opacity: .95, depthWrite: false, depthTest: false, toneMapped: false }), l = new T.Mesh(new T.BoxGeometry(1, .17, .17), m), k = new T.Mesh(new T.ConeGeometry(.36, .62, 24).rotateZ(-PI / 2), m); g.add(l, k); g.renderOrder = 9; l.renderOrder = k.renderOrder = 9; g.setze = x => { const a = abs(x) * 1.6; g.visible = a > .24; if (!g.visible) return; g.scale.x = Math.sign(x); const la = max(.02, a - .45); l.scale.x = la; l.position.x = la / 2; k.position.x = la + .25; k.scale.setScalar(min(1, a / .8)); }; return g; }
  /** Zustand ins Bild: h = Dehnung (−1 … 1), schub = Verschiebung des rechten Spiegels im Bild, bis = 0 … 4 so weit ist das Licht, hell = Ausgang */
  setze() {
    const { h, bis } = this, k = (a, b) => min(1, max(0, (bis - a) / (b - a))), an = bis > 0;
    this.spiegel.forEach((m, i) => { const x = m.x = (i ? -h : h) * HUB + (i ? 0 : this.schub); m.sp.position.x = x; const p = m.f.geometry.attributes.position; let n = 0; for (const z of [-.62, .62]) for (const u of [-.11, .11]) { p.setXYZ(n++, u, 3.04, z); p.setXYZ(n++, x + u, HOCH + .33, z); } p.needsUpdate = true; if (m.pf) m.pf.setze(this.schub); if (abs(x - (m.s ?? 9)) > .002) { m.s = x; this.r.shadowMap.needsUpdate = true; } });      // Schatten nur neu, wenn sich ein Spiegel bewegt
    const { ein, rh, rr, lh, lr, aus } = this.st; for (const [s, d, u] of [[rh, R, 'B'], [rr, R, 'A'], [lh, L, 'B'], [lr, L, 'A']]) s.u[u].value.copy(auf(d, ARM - .17 + this.spiegel[d === R ? 0 : 1].x)).add(s.q);
    ein.u.bis.value = k(0, 1); rh.u.bis.value = lh.u.bis.value = k(1, 2); rr.u.bis.value = lr.u.bis.value = k(2, 3); aus.u.bis.value = k(3, 4); aus.u.kraft.value = this.hell; rh.u.kraft.value = lh.u.kraft.value = rr.u.kraft.value = lr.u.kraft.value = .62;
    const b = k(3.6, 4) * this.hell; this.schirm.material.uniforms.b.value = b; this.schirmG.k(b * .8); this.mitteG.k(k(.9, 1.1) * .75); this.rot.intensity = k(.9, 1.1) * 1.3; this.lampe.material.color.set(an ? 0xff5038 : 0x3a1512); this.lampeG.k(an ? .9 : 0);
    this.sterne.u.k.value = this.all; this.sterne.m.visible = this.loch.m.visible = this.all > .004; this.wand.blende(1 - this.all); this.s.background.set('#0a0e14').multiplyScalar(1 - this.all); this.s.environmentIntensity = 1 - .55 * this.all; this.leuchten.l.intensity = 1500 * (1 - .6 * this.all); 
  }
  groesse(w, h, dpr = min(2, devicePixelRatio || 1)) { if (this.w === w && this.hh === h && this.dpr === dpr) return; this.w = w; this.hh = h; this.dpr = dpr; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.sterne.u.dichte.value = dpr * 1.05; this.k.aspect = w / h; }
  /** Blick: Mitte o, Breite b und Höhe t, die ins freie Feld passen sollen (in Einheiten des Sockels), Höhenwinkel w und Seitenwinkel a in Grad */
  richte(z, sofort) { this.soll = z; if (sofort || !this.sicht) this.sicht = { ...z, o: [...z.o] }; }
  schritt(dt, tempo = 2.6) { this.zeit += dt; ZEIT.value = this.zeit; const s = this.sicht, z = this.soll, k = 1 - exp(-dt * tempo); for (const n of ['b', 't', 'w', 'a']) s[n] += (z[n] - s[n]) * k; for (let i = 0; i < 3; i++) s.o[i] += (z.o[i] - s.o[i]) * k; }
  kamera() {
    const { sicht: s, dreh: d, k } = this, m = V(...s.o), e = einpassen({ w: this.w, h: this.hh, frei: this.frei, mitte: m, breite: s.b / d.z, hoehe: s.t / d.z, a: (s.a + d.a + 1.2 * sin(this.zeit * .35)) * G, b: min(86, max(2, s.w + d.b)) * G });
    k.position.copy(e.ort); k.position.y = max(.5, k.position.y); k.lookAt(m); k.setViewOffset(this.w, this.hh, -e.x, -e.y, this.w, this.hh); k.updateMatrixWorld(); this.loch.m.quaternion.copy(k.quaternion);
  }
  male() { this.kamera(); this.r.render(this.s, this.k); }
  punkt(p) { const q = p.clone().multiplyScalar(K).add(this.g.position), v = q.clone().applyMatrix4(this.k.matrixWorldInverse); return { ...aufsBild(q, this.k, this.w, this.hh), da: v.z < 0 }; }
  ort(n) { const m = this.spiegel; return n === 'laser' ? auf(R, -VORN - .4, HOCH) : n === 'teiler' ? NULL.clone() : n === 'aus' ? auf(L, -VORN, HOCH + .2) : n === 'r' ? auf(R, ARM + m[0].x) : n === 'l' ? auf(L, ARM + m[1].x) : n === 'pr' ? auf(R, ARM, 5.6) : n === 'pl' ? auf(L, ARM, 5.6) : n === 'raum' ? V(0, 0, -15) : LOECHER.clone(); }
}
