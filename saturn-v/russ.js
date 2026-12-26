// Rußfahne: der dunkle Rauchstreifen, der vom Ende der Flamme bis hinunter zur Startwolke stehen bleibt.
// Die F-1 verbrennt Kerosin mit zu wenig Sauerstoff, und die Turbine legt zusätzlich einen kühlen, fast schwarzen Mantel aus Ruß um den Strahl.
// Was davon in der Flamme nicht verbrennt, zieht die Rakete als Fahne hinter sich her. Je schneller sie fliegt, desto dünner wird
// derselbe Ruß auf die Strecke verteilt: dicht und dunkel über der Rampe, nach einer Minute nur noch ein grauer Schleier.
// Alles folgt allein aus der Zeit t: Zu jeder Höhe gehört ein Augenblick, in dem die Rakete dort vorbeikam; aus dem Alter ergeben sich
// Breite, Dichte und Verwehung. Diese Tabelle wird für jedes Bild neu ausgerechnet, nichts wird von Bild zu Bild mitgeführt.
import * as THREE from 'three';
import {bahn} from './zeit.js';
import {FEUER, FE, KORN, strahlLang, strahlWeit} from './feuer.js';

const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mix = (a, b, x) => a + (b - a) * x;
const N = 160, PROBEN = 200;             // Stufen der Tabelle und Stützstellen der Flugbahn
const WIND = [-2.8, 2.8];                // m/s in x und z, wie in der Strömungssimulation
const ENDE = .86;                        // hier (Anteil der Strahllänge) geht die Flamme in die Fahne über
const RUSS = 7600;                       // Ruß je Sekunde Flug, als Fläche, die er verdeckt, in m²/s
const T0 = (() => { let t = 5; while (bahn.bei(t).h < 134) t += .1; return t; })();      // vorher trifft die Flamme auf den Boden, der Ruß geht in die Startwolke

export class Fahne {
  constructor(szene, pre, u) {
    this.d = new Float32Array(N * 2 * 4); this.tab = new THREE.DataTexture(this.d, N, 2, THREE.RGBAFormat, THREE.FloatType);
    this.u = {...u, ...FE, tab: {value: this.tab}, yb: {value: new THREE.Vector2()}, pw: {value: .001}, n0: {value: 0}, steps: {value: 14}, oben: {value: 1}};
    const TAB = `uniform highp sampler2D tab;uniform vec2 yb;
 vec4 zeile(float u,int k){float x=clamp(u,0.,1.)*${N - 1}.;int i=min(int(x),${N - 2});return mix(texelFetch(tab,ivec2(i,k),0),texelFetch(tab,ivec2(i+1,k),0),x-float(i));}
 float hoeheU(float y){return sqrt(clamp((yb.y-y)/(yb.y-yb.x),0.,1.));}vec3 mitte(float u,vec4 a){return vec3(a.x,yb.y-(yb.y-yb.x)*u*u,a.y);}`;
    // Hülle: ein Schlauch um die Mittellinie. Gezeichnet werden die Rückseiten, das hintere Ende zuerst
    const g = new THREE.CylinderGeometry(1, 1, 1, 14, 56, false);
    const mat = an => new THREE.ShaderMaterial({...pre, side: THREE.DoubleSide, uniforms: {...this.u, an},
      vertexShader: `${TAB}uniform float oben;varying vec3 wq,ax,mi;varying float rr;
 void main(){float u=.5-position.y*oben;vec4 a=zeile(u,0);mi=mitte(u,a);float e=.012;
 vec3 m0=mitte(max(u-e,0.),zeile(max(u-e,0.),0)),m1=mitte(min(u+e,1.),zeile(min(u+e,1.),0));ax=normalize(m0-m1);
 vec3 s=normalize(cross(ax,vec3(0.,0.,1.))),q=cross(s,ax);rr=zeile(u,1).w*2.2;
 wq=mi+(s*position.x+q*position.z)*rr*1.03;gl_Position=projectionMatrix*viewMatrix*vec4(wq,1.);}`,
      fragmentShader: `precision highp sampler3D;${TAB}${FEUER}${KORN}
 uniform sampler2D dep;uniform vec2 res,nf;uniform highp sampler3D bn;uniform vec3 sun,fogc;uniform float fq,pw,n0,steps,oben,an;varying vec3 wq,ax,mi;varying float rr;
 void main(){if(gl_FrontFacing==(oben>0.))discard;
 vec3 rd=wq-cameraPosition;float t1=length(rd);rd/=t1;
 // Eintritt in den Schlauch: Schnitt mit einem Zylinder um die Mittellinie an dieser Stelle
 vec3 A=normalize(ax),o=cameraPosition-mi,oq=o-A*dot(o,A),dq=rd-A*dot(rd,A);float a=max(dot(dq,dq),1e-5),b=dot(oq,dq),D=b*b-a*(dot(oq,oq)-rr*rr*1.1),t0=max(0.,(-b-sqrt(max(D,0.)))/a);
 float r1=max(rr,2.2*zeile(hoeheU(cameraPosition.y+rd.y*t0),1).w);D=b*b-a*(dot(oq,oq)-r1*r1*1.1);t0=max(0.,(-b-sqrt(max(D,0.)))/a);      // von unten gesehen ist der Schlauch vorn weiter als hinten
 float z=texture2D(dep,gl_FragCoord.xy/res).r;z=nf.x*nf.y/(nf.y-z*(nf.y-nf.x));t1=min(t1,z/max(dot(rd,-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])),.05));
 if(t1<=t0+.05)discard;
 float ds=(t1-t0)*.10/(pow(1.10,steps)-1.),j=korn(gl_FragCoord.xy,n0),t=t0,tr=1.,st=ds;vec3 acc=vec3(0.);      // vorn feine Schritte, dahinter immer gröbere; im dichten Rauch so kurze, dass man seine Oberfläche sieht
 vec3 sq=sun-A*dot(sun,A);float sl=max(length(sq),.2);sq/=sl;float mu=dot(rd,sun),ph=.75+.9*pow(max(mu,0.),6.);
 for(float i=0.;i<steps;i++){if(t>=t1)break;st=min(st,t1-t);vec3 p=cameraPosition+rd*(t+st*j);float u=hoeheU(p.y);vec4 k=zeile(u,0),m=zeile(u,1);
  // Große Wirbel schieben die Fahne hin und her und blähen sie verschieden weit auf; jede Stelle behält ihre Form (sie hängt am mitgewanderten Ort)
  vec3 h=(textureLod(bn,vec3(.13,(p.y-m.y)*.0031,.57),max(0.,log2(pw*t*.3))).rgb-.5)*smoothstep(2.,27.,-m.y);
  vec3 q=p-vec3(k.x,p.y,k.y);q-=A*dot(q,A);float hu=1.-dot(q,q)/(4.84*m.w*m.w);q.xz-=h.xy*1.2*k.z;float R=k.z*(1.+1.1*h.z),r2=dot(q,q)/(R*R);
  float g=smoothstep(14.,48.,R),re=r2/1.7,c=k.w*.35/(R*R)*exp(-re*mix(.25+.75*re,.65+.35*re,g))*min(1.,hu*3.);
  if(r2<5.&&hu>0.&&c*st>.0015){      // wo auch die dichteste Schliere nichts mehr trübt, wird das Rauschen gar nicht erst gelesen
   vec3 s=p-m.xyz;s.xz+=s.y*vec2(.31,-.23);s.y*=.68;float lo=log2(max(pw*t,st*.33)*96.);
   vec4 nk=textureLod(bn,s*.0093+.37,max(0.,lo-6.75))-.5,n1=textureLod(bn,s*.0271+nk.zxy*.30,max(0.,lo-5.21))-.5,n2=vec4(0.);if(lo<8.)n2=textureLod(bn,s*.0813+n1.yzx*.35,max(0.,lo-3.62))-.5;
   vec2 ww=mix(.25,.95,g)*nk.xw+mix(1.,.7,g)*n1.xw+mix(.62,.35,g)*n2.xw;float w=ww.x,wl=ww.y;
   // Die Wirbel beulen den Rauch aus und ein (re: Abstand von der Mitte, gemessen am verbeulten Rand) und machen ihn dichter oder dünner, am Rand am stärksten
   float bu=max(.45,1.+.60*smoothstep(4.,24.,-m.y)*(ww.x-mix(.62,.35,g)*n2.x));re=r2/(bu*bu);float ra=smoothstep(0.,1.2,re);
   float d=k.w*.35/(R*R)*exp(-re*mix(.25+.75*re,.65+.35*re,g))*max(0.,1.-re/3.6)*min(1.,hu*3.)*exp(mix(2.2,4.4,ra)*w-.3*ra);
   // Weg des Sonnenlichts durch den Schlauch bis hierher
   float x=dot(q,sq)/R,y2=max(0.,r2-x*x),ts=k.w/(1.7725*R*sl)*exp(-y2)*(.5-.5*tanh(1.25*x));
   float li=clamp(.42-3.4*(wl-w),0.,1.),S=exp(-.55*ts)*(.10+1.35*li*li);      // Schlieren, hinter denen zur Sonne hin dichterer Rauch liegt, sind dunkel, die anderen hell
   float al=1.-exp(-d*st),fe=length(feuerNah(p,fA,fB));vec3 fl=vec3(0.);if(fe<120.)fl=feuerlicht(p)*(.25+.75*S)*1.1*exp(-.028*fe)*(1.-fe/120.);      // die Flamme beleuchtet nur den Rauch in ihrer Nähe
   vec3 alb=mix(vec3(.080,.064,.052),vec3(.17,.148,.13),smoothstep(20.,75.,R));
   acc+=tr*al*alb*(S*ph*vec3(3.0,2.6,2.1)+vec3(.42,.52,.70)*(.35+.65*exp(-.5*ts))*(.45+.8*li)+fl);tr*=1.-al;if(tr<.03)break;}
  t+=st;ds*=1.10;st=min(ds,max(.07*R,.9/max(c,1e-4)));}
 float al=1.-tr;if(al<.003)discard;
 acc=mix(acc,fogc*al,1.-exp(-t0*t0*fq));gl_FragColor=vec4(acc,al)*an;}`});
    // Zweimal dasselbe: hinter der Flamme gezeichnet und vor ihr. Wer von der Rakete her schaut, sieht die Flamme vor dem Ruß, wer von unten kommt, den Ruß vor der Flamme; dazwischen gleitend
    this.teile = [0, 2].map(o => { const an = {value: 1}, m = new THREE.Mesh(g, mat(an)); m.renderOrder = o; m.frustumCulled = false; m.visible = false; szene.add(m); return {m, an}; });
    this.pos = new THREE.Vector3(); this.rot = new THREE.Euler(); this.auf = new THREE.Vector3(); this.z = {}; this.p = new Float32Array((PROBEN + 8) * 8); this.st = new Uint16Array(N); this.v = new THREE.Vector3();
  }
  // Tabelle zur Zeit t. cam = Kamera, bild = Höhe des Bilds in Bildpunkten, steps = Schritte je Sehstrahl
  zeit(t, cam, bild, steps) {
    const {pos, rot, auf, z, p, d, teile} = this;
    const lage = te => { bahn.bei(te, z); bahn.lage(te, pos, rot, z); auf.set(0, 1, 0).applyEuler(rot); };
    if (t <= T0 + .05) { for (const q of teile) q.m.visible = false; return; }
    let n = 0; const dazu = (...w) => { p.set(w, 8 * n++); };
    // Von oben nach unten. Zuerst das Stück, das noch in der Flamme steckt: Dort setzt die Fahne unmerklich ein
    lage(t); const L = strahlLang(z.h);
    const menge = () => RUSS / Math.max(20, Math.hypot(z.v, z.vx, z.ve));
    for (let k = 0; k < 8; k++) { const f = .50 + (ENDE - .50) * k / 8, s = f * L; dazu(pos.y - auf.y * s, pos.x - auf.x * s, pos.z - auf.z * s, strahlWeit(s, L, z.h), menge() * ss(.50, 1.02, f), 0, 0, 0); }
    for (let i = 0; i < PROBEN; i++) {
      const te = t - (t - T0) * (i / (PROBEN - 1)) ** 2, a = t - te; lage(te);
      const l = strahlLang(z.h), e = (1 - Math.exp(-.9 * a)) / .9, s = ENDE * l + 30 * e, w = a * ss(2, 14, a);
      const wx = WIND[0] * a * .6 + w * 3.4 * Math.sin(z.h / 620 + .8), wz = WIND[1] * a * .6 + w * 3 * Math.sin(z.h / 910 + 2.1);
      dazu(pos.y - auf.y * s, pos.x - auf.x * s + wx, pos.z - auf.z * s + wz, strahlWeit(ENDE * l, l, z.h) + 20 * (1 - Math.exp(-.30 * a)) + .75 * a,
        menge() * mix(ss(.50, 1.02, ENDE), 1, ss(0, .9, a)) * ss(-60, 60, pos.y - ENDE * l), wx - auf.x * 30 * e, -auf.y * 30 * e, wz - auf.z * 30 * e);
    }
    const y1 = p[0], y0 = Math.max(-26, p[8 * (n - 1)]); this.u.yb.value.set(y0, y1);
    for (let k = 0, i = 0; k < N; k++) {
      const y = y1 - (y1 - y0) * (k / (N - 1)) ** 2; while (i < n - 2 && p[8 * (i + 1)] > y) i++;
      const a = 8 * i, b = a + 8, q = Math.min(1, Math.max(0, (p[a] - y) / Math.max(1e-3, p[a] - p[b]))), w = j => p[a + j] + (p[b + j] - p[a + j]) * q;
      d.set([w(1), w(2), w(3), w(4)], 4 * k); d.set([w(5), w(6), w(7), w(3)], 4 * (N + k));
    }
    // Halbmesser der Hülle: die straff darübergespannte Kurve. So ist der Schlauch nirgends eingeschnürt, und kein Sehstrahl zählt ein Stück doppelt
    const st = this.st, Y = k => y1 - (y1 - y0) * (k / (N - 1)) ** 2, R = k => d[4 * k + 2]; let m = 0;
    for (let k = 0; k < N; k++) { while (m > 1 && (R(st[m - 1]) - R(st[m - 2])) * (Y(st[m - 1]) - Y(k)) <= (R(k) - R(st[m - 1])) * (Y(st[m - 2]) - Y(st[m - 1]))) m--; st[m++] = k; }
    for (let i = 1; i < m; i++) for (let a = st[i - 1], b = st[i], k = a; k <= b; k++) d[4 * (N + k) + 3] = R(a) + (R(b) - R(a)) * (Y(a) - Y(k)) / (Y(a) - Y(b));
    this.tab.needsUpdate = true;
    lage(t); const s = -this.v.copy(cam.position).sub(pos).dot(auf), w = ss(.8 * L - 25, .8 * L + 25, s);      // s: wie weit die Kamera hinter den Düsen steht
    teile[1].an.value = w; teile[0].m.visible = w < 1; teile[1].m.visible = w > 0;
    const o = this.u; o.pw.value = 2 * Math.tan(cam.fov / 114.592) / bild; o.steps.value = steps; o.n0.value = t * 7.13 % 1; o.oben.value = s > .8 * L ? 1 : -1;
  }
}
