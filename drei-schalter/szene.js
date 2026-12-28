// 3D-Bild: Mensch, Erde, Sonne als Punkte. Was nach dem Abschalten geschieht, rechnet der Schattierer aus der Zeit seit dem Abschalten: uE elektromagnetisch, uG Schwerkraft, uK Kernkräfte (Sekunden im Film, 0 = Kraft wirkt). So läuft der Film auch rückwärts.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, einpassen, punkt } from './buehne.js';
import { mensch, erde, sonne } from './figur.js';
const { sin, cos, max, min, exp, PI } = Math;
export const ORTE = ['mensch', 'erde', 'sonne'];
const BLICK = { mensch: { mitte: [.1, 1.6, 0], breite: 5.2, hoehe: 4.7, b: .13 }, erde: { mitte: [.55, 0, 0], breite: 5.3, hoehe: 4.3, b: .2 }, sonne: { mitte: [.55, 0, 0], breite: 5.3, hoehe: 4.3, b: .2 } };
const VS = `
uniform float uE,uG,uK,uT,uGr;uniform int uOrt;attribute vec3 aF;attribute vec4 aZ,aC;attribute float aA;varying vec3 vF;varying float vD;
mat3 um(vec3 a,float w){a=normalize(a);float c=cos(w),s=sin(w),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.x*a.z-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.x*a.z+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}
void main(){
 vec3 p=position,n=normal,f=aF;vec4 z=aZ;float gr=1.,leucht=uOrt==2?1.:0.;vD=1.;vec3 zuf=normalize(z.xyz-.5+1e-4);bool luft=aA>.5&&aA<1.5,koerper=aA>1.5,elek=z.w<.42;
 if(koerper)gr=aA>2.5?.4:.74;if(luft){gr=.55;vD=uOrt==1?.42:.0;}
 if(uG>0.){
  if(uOrt==0){
   if(koerper){float h=.16*uG*uG/(1.+.12*uG);n=um(vec3(.35,.2,1.),.05*uG*uG/(1.+.35*uG))*n;p=um(vec3(.35,.2,1.),.05*uG*uG/(1.+.35*uG))*(p-aC.xyz)+aC.xyz;p.y+=min(h,.7+.05*sin(uG));}
   else if(luft){vD=min(1.,uG)*.9;p.y=mod(p.y+uG*uG*.5*(1.+aC.w)+uG,6.5)-.3;gr=.42;}
   else{float w=max(0.,uG-1.-aC.w*1.6);w=w*w/(1.+.5*w);p=um(vec3(aC.z,.3,-aC.x)+.01,.05*w*(aC.w-.3))*(p-aC.xyz)+aC.xyz;p+=vec3(aC.x*.05,.1+.16*aC.w,aC.z*.05)*w;}
  }else if(uOrt==1){
   if(luft){p*=1.+uG*.5*(.4+aC.w);vD*=exp(-uG*.35);}
   else{float w=max(0.,uG-.7);w=w*w/(1.+w);p=um(zuf*0.+vec3(aC.w-.5,.4,aC.z),.22*w*(aC.w-.5))*(p-aC.xyz)+aC.xyz*(1.+.2*w*(.75+.5*aC.w));}
  }else{p*=1.+uG*.24*(.35+z.w*1.3);float k=exp(-uG*.16);f*=vec3(k,k*k,k*k*k)*.9+.1*vec3(1.,.3,.1);}
 }
 if(uE>0.){
  float an=min(1.,uE*1.6);
  if(elek){p+=zuf*(uE*.9+uE*uE*.55)*(.6+z.x);f=mix(f,vec3(.35,.66,1.),an);gr=mix(gr,.6,an);leucht=max(leucht,an);if(luft)vD=an;}
  else{f=mix(f,uOrt==2?vec3(.075,.045,.1):vec3(1.,.42,.3)*.85,uOrt==2?an:an*.85);gr=mix(gr,.72,an);
   if(uOrt==0){p+=zuf*uE*uE*.16*(.3+z.x)/(1.+.1*uE);if(luft)vD=an*.8;}
   else{float a=max(0.,uE-.8);a=a*a/(1.+.6*a);p+=(p*.16*(.5+z.y)+zuf*.26*(.2+z.x))*a;leucht=max(leucht,an*.3);}
  }
 }
 if(uK>0.){
  vec3 m=uOrt==0?p-vec3(0.,.9,0.):p;float d=koerper||uOrt>0?0.:min(.8,length(m)*.09),t=max(0.,uK-d),v=1.-exp(-t*t*.11/(1.+.35*t));p+=(normalize(m+1e-3)*(.55+z.x)+zuf*.55)*v*(uOrt==0?5.2:6.);
  float h=min(1.,t*2.5);vec3 g=mix(vec3(1.15,1.,.78),mix(vec3(1.5,.75,.2),vec3(.6,.13,.05),smoothstep(2.,6.,t)),smoothstep(.5,2.6,t));f=mix(f,g,h);leucht=max(leucht,h);gr=mix(gr,.8,h);if(luft)vD=h;vD*=1.-.5*smoothstep(4.,11.,t)*step(.25,z.y);
 }
 if(uOrt==2){float s=max(0.,normalize(normalMatrix*n).z);f*=mix(vec3(1.),vec3(.62+.45*s,.36+.72*s,.2+.95*s),exp(-(uE+uG+uK)*1.5));}
 vec3 N=normalize(normalMatrix*n),L=normalize(vec3(.55,.6,.65));float l=.2+1.05*max(0.,dot(N,L))+.16*max(0.,dot(N,normalize(vec3(-.8,.2,-.3))));
 vF=f*mix(l,1.,leucht);vec4 e=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=max(1.,uGr*gr/-e.z);
}`, FS = `varying vec3 vF;varying float vD;void main(){vec2 c=gl_PointCoord-.5;float r=dot(c,c);if(r>.25||vD<.02)discard;gl_FragColor=vec4(vF*(1.-r*1.1),1.)*vec4(1.,1.,1.,1.);if(vD<.99){if(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)>vD)discard;}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
const kugel = (r, farbe, leuchtet) => new T.Mesh(new T.SphereGeometry(r, 40, 28), leuchtet ? new T.MeshBasicMaterial({ color: farbe }) : new T.MeshStandardMaterial({ color: farbe, roughness: .9 }));
export class Szene {
  constructor(canvas) {
    this.r = zeichner(canvas); this.dichte = min(2, devicePixelRatio || 1); this.s = new T.Scene(); this.s.background = new T.Color('#06070d'); this.k = new T.PerspectiveCamera(30, 1, .1, 200); this.dreh = { a: 0, b: 0 }; this.zeit = 0; this.ort = 0;
    this.u = { uE: { value: 0 }, uG: { value: 0 }, uK: { value: 0 }, uT: { value: 0 }, uGr: { value: 1 }, uOrt: { value: 0 } };
    const mat = new T.ShaderMaterial({ uniforms: this.u, vertexShader: VS, fragmentShader: FS });
    this.bild = [mensch, erde, sonne].map(f => { const h = f(), g = new T.BufferGeometry(), a = (n, w, k) => g.setAttribute(n, new T.BufferAttribute(new Float32Array(w), k)); a('position', h.p, 3); a('normal', h.n, 3); a('aF', h.f, 3); a('aZ', h.z, 4); a('aC', h.c, 4); a('aA', h.a, 1); const o = new T.Group(), p = new T.Points(g, mat); p.frustumCulled = false; o.add(p); o.visible = false; o.punkte = p; this.s.add(o); return o; });
    const st = new Float32Array(1500), c = []; for (let i = 0; i < 500; i++) { const y = (i * .6180339 % 1) * 2 - 1, a = i * 2.39996 + i * i * .013, r = Math.sqrt(1 - y * y); st.set([r * cos(a) * 80, y * 80, r * sin(a) * 80], i * 3); const h = .25 + .75 * ((i * .7548) % 1) ** 3; c.push(h, h, h * 1.1); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(st, 3)); sg.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 3)); this.sterne = new T.Points(sg, new T.PointsMaterial({ size: 2.4, sizeAttenuation: false, vertexColors: true, map: punkt(), transparent: true, depthWrite: false })); this.s.add(this.sterne);
    // Füllung unter den Punkten, nur solange alles hält: Sonst sieht man durch die Lücken ins Innere
    const voll = (g, f, i) => { const e = new T.Mesh(g, new T.MeshBasicMaterial({ color: f })); this.bild[i].add(e); return e; }; this.fuell = [voll(new T.LatheGeometry([[0, -.07], [1, -.09], [2, -.145], [3, -.235], [4.25, -.4], [3.7, -1.1], [0, -1.1]].map(q => new T.Vector2(...q)), 60), '#2c5a1c', 0), voll(new T.SphereGeometry(1.685, 60, 40), '#123c66', 1), voll(new T.SphereGeometry(1.685, 60, 40), '#e8962c', 2)]; this.fuell[0].material.side = T.DoubleSide;
    // Himmel: blau, solange Luft da ist. Sie strömt ohne Schwerkraft davon, dann wird es schwarz wie auf dem Mond.
    this.himmel = new T.Mesh(new T.SphereGeometry(90, 32, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, transparent: true, uniforms: { da: { value: 1 } }, vertexShader: 'varying vec3 o;void main(){o=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 o;uniform float da;void main(){float h=smoothstep(-.1,.22,o.y);vec3 c=mix(vec3(.42,.6,.78),vec3(.07,.2,.45),h);gl_FragColor=vec4(c,da);\n#include <colorspace_fragment>\n}' })); this.himmel.renderOrder = -2; this.s.add(this.himmel);
    const l = new T.DirectionalLight('#fff', 2.6); l.position.set(5.5, 6, 6.5); this.s.add(l, new T.AmbientLight('#8fa6d8', .35));
    this.mond = kugel(.27, '#b9b6ae'); this.bild[1].add(this.mond); this.kleineErde = kugel(.1, '#4a8fe0', true); this.bild[2].add(this.kleineErde);
    const schein = (farbe, o) => { const e = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: farbe, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); o.add(e); return e; };
    this.hof = schein('#ff9c3a', this.bild[2]); this.hof.renderOrder = -1; this.blitz = schein('#ffe9c8', this.s); this.blitz.material.depthTest = false;
    this.bahn = [1, 2].map(i => { const R = i === 1 ? 2.55 : 2.6, p = []; for (let j = 0; j <= 128; j++) p.push(new T.Vector3(R * cos(j / 64 * PI), 0, R * sin(j / 64 * PI))); const b = new T.Line(new T.BufferGeometry().setFromPoints(p), new T.LineBasicMaterial({ color: '#8fa8ee', transparent: true, opacity: .4 })); b.rotation.x = .12; this.bild[i].add(b); return b; });
    this.wo = 0; this.setzeOrt(0);
  }
  setzeOrt(n) { this.ort = n; this.bild.forEach((b, i) => { b.visible = i === n; }); this.u.uOrt.value = n; this.dreh.a = this.dreh.b = 0; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; const r = this.r, d = this.dichte; if (r.w !== w || r.h !== h || r.d !== d) { r.w = w; r.h = h; r.d = d; r.setPixelRatio(d); r.setSize(w, h, false); } }
  // z = {e, g, k}: Sekunden seit dem Abschalten; steht: Mond und Erde halten auf ihrer Bahn an, solange eine Kraft fehlt (beim Einschalten läuft alles zurück)
  stell(z, dt) {
    this.zeit += dt; const u = this.u, frei = z.e + z.g + z.k <= 0; u.uE.value = z.e; u.uG.value = z.g; u.uK.value = z.k; u.uT.value = this.zeit; if (frei) this.wo += dt * .35; const n = this.ort;
    if (n === 1 && frei) this.bild[1].punkte.rotation.y += dt * .1; if (n === 2 && frei) this.bild[2].punkte.rotation.y += dt * .05;
    for (const [i, o, R] of [[1, this.mond, 2.55], [2, this.kleineErde, 2.6]]) if (n === i) {        // ohne Schwerkraft geradeaus, mit ihr auf der Bahn; ohne die beiden anderen Kräfte zerfällt auch der Mond
      const a = this.wo + (z.e + z.k) * .35, t = z.g * .55, x = R * cos(a) - t * sin(a) * 1, y = R * sin(a) + t * cos(a); o.position.set(x, -y * sin(.12), y * cos(.12)); const w = max(0, 1 - z.e * .5) * max(0, 1 - max(0, z.k - .1) * 4); o.scale.setScalar(max(.001, w)); this.bahn[i - 1].material.opacity = .4 * exp(-(z.e + z.g + z.k) * 1.5); }
    this.fuell.forEach((f, i) => { f.visible = frei; f.rotation.y = this.bild[i].punkte.rotation.y; }); this.himmel.visible = n === 0; this.himmel.material.uniforms.da.value = max(0, 1 - z.g * .3) * exp(-z.e * 1.1) * exp(-z.k * 1.2); const h = this.hof; h.scale.setScalar(6.8 * (1 + z.g * .12)); h.material.opacity = n === 2 ? .75 * exp(-z.e * 5 - z.g * .25 - z.k * .4) : 0;
    const b = this.blitz; b.visible = z.k > 0; const t = z.k; b.position.set(0, n ? 0 : .9, .5); b.scale.setScalar(3 + 9 * (1 - exp(-t * 2))); b.material.opacity = min(1, t * 3) * exp(-t * .8) * .75;
  }
  male() {
    const { w, h, frei } = this, B = BLICK[ORTE[this.ort]], m = new T.Vector3(...B.mitte), e = einpassen({ w, h, frei, mitte: m, breite: B.breite, hoehe: B.hoehe, a: -.14 + this.dreh.a + sin(this.zeit * .22) * .04, b: max(-.2, min(1.4, B.b + this.dreh.b)) }), k = this.k;
    k.aspect = w / h; k.position.copy(e.ort); k.lookAt(m); k.setViewOffset(w, h, -e.x, -e.y, w, h); k.updateProjectionMatrix(); this.u.uGr.value = h * this.dichte / 2 / Math.tan(15 * PI / 180) * [.04, .044, .04][this.ort]; this.r.render(this.s, k);
  }
}
