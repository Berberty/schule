// Umland der Rampe: Gras, Strandhafer, Sträucher und Palmen als kleine Bildtafeln, dazu das Aussehen von Wasser und Boden.
// Die Pflanzen sind selbst gebaut und gerendert (pflanzen.py). Das Bild enthält keine Farbe, sondern die Antwort auf Licht:
// Rot = Sonne im Rücken der Kamera, Grün = Gegenlicht, Blau = Himmelslicht. Die Farbe kommt von der Geländekarte und je Pflanze dazu.
import * as THREE from 'three';
import {VOLICHT} from './rauch.js';
import {WEG, WEG_DECL, wegWeit} from './weite.js';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
// Bildfelder: Breite des Ausschnitts in Metern (0–3, 6, 7 Gras; 4, 5 Strandhafer; 8–11 Sträucher; 12, 13 Sägepalmen; 14, 15 Sabalpalmen)
const FELD = [1.25, 1.25, 1.25, 1.25, 2.4, 2.4, 1.35, 1.25, 3, 3, 3, 3, 3, 3, 7.2, 7.2];

// ---- Boden: Rauschen, das sich nach der Breite eines Bildpunkts richtet. Die üblichen Verkleinerungsstufen richten sich nach der Tiefe
// und verwischen bei flachem Blick alles zu Streifen.
export const NAHRAU = `float lat;float nl(vec3 q,float s){return textureLod(noi,q,log2(max(lat*s*48.,1.))+.35).r;}vec2 nl2(vec3 q,float s){return textureLod(noi,q,log2(max(lat*s*48.,1.))+.2).rg;}`;

// Grundfarbe des Himmels nach der Höhe über dem Horizont, für Himmel und Spiegelbild gleich: blass durch den hohen Schleier
export const HFARBE = `vec3 hfarbe(float h){return mix(vec3(.63,.72,.80),vec3(.105,.245,.53),pow(max(h,0.),.44));}`;

// ---- Wasser ----
// Wellen in vier Größen, jede um einen anderen Winkel gedreht (gleiche Winkel ergäben ein Webmuster), neigen die Fläche; gespiegelt werden Himmel, Rampe, Turm, Rakete und das Feuer. sp: Ort der Rakete und Feuerstärke
export const WASSER = `${HFARBE}uniform vec4 sp;uniform float gt;
vec3 wasserfarbe(vec3 grund,float ufer,float S,vec3 fogc){
 vec3 v=cameraPosition-wP;float wd=length(v);v/=wd;float h=max(cameraPosition.y-wP.y,1.),tief=lat*wd/h;vec2 p=wP.xz,w=vec2(gt*.9,-gt*.5);
 vec2 a=nl2(vec3((p+w*3.)/190.,.13),1./190.)-.5,b=nl2(vec3((p*mat2(.978,.208,-.208,.978)+w*2.)/47.,.43),1./47.)-.5,c=nl2(vec3((p*mat2(.8,.6,-.6,.8)-w*1.4)/12.5,.71+gt*.01),1./12.5)-.5,d=nl2(vec3((p*mat2(.946,-.326,.326,.946)+w)/3.4,.27+gt*.03),1./3.4)-.5;
 float bo=nl(vec3(p/1400.+vec2(gt*.0004,0.),.6),1./1400.),wf=smoothstep(.8,5.,lat);mat2 R1=mat2(.79,.61,-.61,.79),R2=mat2(.31,-.95,.95,.31);
 float zw=max(smoothstep(.3,.7,lat),smoothstep(.04,.16,lat)*smoothstep(15.,50.,h)),zc=max(zw,.8*smoothstep(.03,.10,lat));if(zc>0.){a=mix(a,(a+nl2(vec3(R2*p/271.,.77),1./271.)-.5)*.72,zw);b=mix(b,(b+nl2(vec3((R1*p+w)/67.,.29),1./67.)-.5)*.72,zw);c=mix(c,(c+nl2(vec3((R2*p-w)/17.3,.51),1./17.3)-.5)*.72,zc);}      // die kurzen Wellen auch flach über dem Wasser, sonst reihen sie sich zu Streifen auf
 if(wf>0.){a*=1.-wf;a+=wf*(nl2(vec3(R1*p/830.,.37),1./830.)-.5)*.8;b*=1.-.7*wf;bo=mix(bo,nl(vec3(R2*p/5300.,.2),1./5300.)*.6+nl(vec3(R1*p/2100.,.8),1./2100.)*.4,wf);}      // aus der Höhe fiele auf, dass sich das Rauschen wiederholt: dort größere, gedrehte Muster
 float wind=mix(.55,1.25,smoothstep(.35,.7,bo));      // Böen rauen die Fläche fleckweise auf
 vec2 g=(a*.10+b*.17/(1.+tief*.05)+c*.30/(1.+tief*.22)+d*.32/(1.+tief*.8))*wind;if(lat<.05)g+=((nl2(vec3((p*mat2(.9,.44,-.44,.9)-w*.7)/.85,.55+gt*.05),1./.85)-.5)*.22+(nl2(vec3((p.yx+w*.5)/.24,.15+gt*.09),1./.24)-.5)*.16)*(1.-smoothstep(.02,.05,lat));
 vec2 zu=normalize(v.xz);g-=zu*(.028+.05*wind*smoothstep(8.,400.,wd));      // bei flachem Blick sieht man fast nur die zugewandten Wellenseiten
 vec3 n=normalize(vec3(-g.x,1.,-g.y));float ko=clamp(dot(n,v),0.,1.),f=.02+.98*pow(1.-ko,5.);vec3 r=reflect(-v,n);float kn=.012+.10*smoothstep(.1,2.,tief);r.y=sqrt(r.y*r.y+kn*kn);r=normalize(r);      // weicher Knick: sonst zeichnen sich Wellen, die unter den Horizont spiegeln, als Punktlinien ab
 vec3 hi=mix(hfarbe(r.y),vec3(.80,.83,.85),.38);hi+=vec3(1.,.82,.58)*pow(max(dot(r,sD),0.),5.)*.13;
 // Spiegelbild: der gespiegelte Strahl trifft eine senkrechte Ebene durch die Rakete
 float t=-dot(p-sp.xz,zu)/min(dot(r.xz,zu),-1e-3);
 if(t<0.)t=0.;else if(wd<16000.&&t>1.){vec3 h0=hi;vec3 X=wP+r*t;vec2 q=vec2(-zu.y,zu.x);float u=dot(X.xz-sp.xz,q),ut=dot(X.xz-vec2(-24.4,0.),q),y=X.y,s=1.5+t*.004;
  float ff=smoothstep(.03,.5,tief);      // fern vom Betrachter ist jeder Bildpunkt viele Wellen tief: dann verschmiert das Spiegelbild zu einer hellen Säule
  float ra=(1.-smoothstep(mix(5.,1.6,smoothstep(68.,102.,y-sp.y))-s,mix(5.,1.6,smoothstep(68.,102.,y-sp.y))+s,abs(u)))*smoothstep(-2.,1.,y-sp.y)*(1.-smoothstep(106.,112.,y-sp.y));ra=mix(ra,.34*(1.-smoothstep(2.,8.,abs(u))),ff);
  float tu=(1.-smoothstep(6.5-s,6.5+s,abs(ut)))*(1.-smoothstep(114.,122.,y))*step(-7.,y)*.8;tu=mix(tu,.24*(1.-smoothstep(4.,11.,abs(ut))),ff);
  float pl=(1.-smoothstep(23.-s,23.+s,abs(dot(X.xz-vec2(-10.,0.),q))))*step(-8.,y)*(1.-step(.5,y)),wa=(1.-smoothstep(70.,108.,abs(dot(X.xz,q))))*(1.-smoothstep(-16.,-13.,y));
  float nebel=1.-exp(-(wd+t)*(wd+t)*4.e-8);
  hi=mix(hi,mix(vec3(.46,.45,.42),fogc,nebel),max(wa*.8,pl)*(1.-ff));hi=mix(hi,mix(vec3(.24,.075,.05),fogc,nebel),tu);hi=mix(hi,mix(vec3(.95,.93,.88),fogc,nebel),ra);
  float fl=exp(-abs(u)/(9.+t*.012))*smoothstep(-70.,-10.,y-sp.y)*(1.-smoothstep(-2.,14.,y-sp.y));hi+=sp.w*vec3(1.,.42,.10)*fl*7.;hi=mix(hi,h0,smoothstep(8000.,16000.,wd));}
 vec3 tiefe=mix(vec3(.050,.085,.082),grund*.8,.4);
 vec3 o=mix(tiefe*(.5+.5*S),hi*(.45+.55*S),f);
 // Sonnenglitzer: Von weit oben ist jeder Bildpunkt viele Wellen groß, dann verschmelzen die Blitze zu einem breiten, matten Schein
 float gz=smoothstep(.12,2.5,lat);vec3 hv=normalize(v+sD);o+=vec3(1.,.86,.62)*pow(max(dot(normalize(mix(n,vec3(0.,1.,0.),gz*.92)),hv),0.),mix(420.,46.,gz))*mix(7.,.55*wind,gz)*S;
 // Brandung am flachen Ufer
 float br=(1.-smoothstep(.50,.72,ufer))*smoothstep(.40,.5,ufer),ze=sin(ufer*95.+gt*.5+a.x*16.+b.y*9.);o=mix(o,vec3(.80,.84,.86)*(.35+.65*S),clamp(br*smoothstep(.55,.95,ze+b.x*1.4)*.8*(1.-smoothstep(.5,1.8,lat)),0.,1.));
 return o;}`;

// ---- Pflanzen ----
const LICHT = `
uniform vec3 sD,fogc;uniform vec4 sp;uniform float fq,gt;uniform highp sampler3D vol;uniform vec2 vk;varying vec2 u;varying vec3 so,am;varying float neb,vor;
float ha(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1.,0.)),f.x),mix(ha(i+vec2(0.,1.)),ha(i+1.),f.x),f.y);}
${VOLICHT}
void licht(vec3 b,vec3 farbe,float hoch){vec3 v=cameraPosition-b;float d=length(v);vor=.5+.5*dot(normalize(v.xz),normalize(sD.xz));vor=smoothstep(.1,.9,vor);
 vec4 s=volicht(b+vec3(0.,1.5,0.),sD);so=farbe*vec3(1.,.93,.82)*1.45*s.b;am=farbe*vec3(.33,.40,.47)*(.45+.55*s.b);
 // Feuerschein
 float g=pow(distance(b,vec3(46.,-17.,0.)),-1.3)+pow(distance(b,vec3(-46.,-17.,0.)),-1.3);if(sp.y>45.)g=pow(distance(b,sp.xyz-vec3(0.,24.,0.)),-1.3)*2.;am+=farbe*vec3(1.,.43,.12)*sp.w*g*210.;
 neb=1.-exp(-d*d*fq);}
// Tafel dreht sich um die Senkrechte zur Kamera; von oben gesehen legt sie sich etwas zurück
vec3 tafel(vec3 b,vec2 p,float w,float zittern){vec3 v=cameraPosition-b;vec2 z=normalize(v.xz);float e=atan(max(v.y,0.),length(v.xz))*.8;vec3 r=vec3(z.y,0.,-z.x),o=vec3(-z.x*sin(e),cos(e),-z.y*sin(e));
 float wi=(sin(gt*1.7+b.x*.21+b.z*.13)*.5+sin(gt*2.9+b.x*.37-b.z*.29)*.3)*(.035+.03*sp.w)+zittern;return b+r*(p.x*w+wi*p.y*p.y*w)+o*p.y*w;}`;
const FRAG = `uniform sampler2D bild;uniform vec3 fogc;uniform float hart;varying vec2 u;varying vec3 so,am;varying float neb,vor;
void main(){vec4 t=texture2D(bild,u);vec2 q=u*vec2(2048.,512.);float l=max(0.,.5*log2(max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))));float fy=fract(u.y*2.),fz=fract(sin(floor(u.x*620.)*12.9)*437.5);float a=t.a*(1.+l*.33)*smoothstep(.012,.035+.05*fz,fy);
 a=clamp((a-.42)/max(fwidth(a),.02)+.5,0.,1.);if(a<hart)discard;vec3 k=t.rgb*t.rgb;vec3 c=so*mix(k.g,k.r,vor)*1.15+am*k.b*1.5;gl_FragColor=vec4(mix(c,fogc,neb),a);}`;

// karten: {nah, fern, wasser} als geladene Bilder, daraus wird beim Laden abgelesen, wo etwas wachsen kann
export function pflanzen(scene, {U, GY, SUN, FOG, fq, VOLQ, karten, handy}) {
  const uni = {bild: {value: karten.pflanzen}, sD: {value: SUN}, fogc: {value: FOG}, sp: U.sp, fq, gt: U.gt, vol: U.vol, vk: U.vk, nah: U.nah, fern: U.fern, hart: {value: .02}, mitte: {value: new THREE.Vector2()}, blick: {value: new THREE.Vector2(1, 0)}};
  const tafel = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
  const stoff = (vertexShader, u) => new THREE.ShaderMaterial({uniforms: {...uni, ...u}, vertexShader, fragmentShader: FRAG, side: THREE.DoubleSide, alphaToCoverage: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor});      // im Alphakanal bleibt die Entfernung (mOut in app.js) stehen
  const out = [];

  // 1) Einzelne Sträucher, Palmen und Strandhafer mit festem Platz
  const lesen = (t, n) => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(t.image, 0, 0, n, n); const d = x.getImageData(0, 0, n, n).data; return (px, pz, E) => { const i = cl((px + E) / (2 * E) * n | 0, 0, n - 1), j = cl((pz + E) / (2 * E) * n | 0, 0, n - 1), o = 4 * (i + n * j); return [d[o], d[o + 1], d[o + 2]]; }; };
  const N = lesen(karten.nah, 700), F = lesen(karten.fern, 1024), Wa = lesen(karten.wasser, 1024);
  let z = 1969; const r = () => (z = (z * 16807) % 2147483647) / 2147483647;
  const nass = (x, y) => Math.max(Math.abs(x), Math.abs(y)) < 640 ? N(x, y, 700)[0] < 60 && N(x, y, 700)[2] > 45 && N(x, y, 700)[2] > N(x, y, 700)[0] : Wa(x, y, 8000)[0] > 118;
  const gruen = (x, y) => { const c = Math.max(Math.abs(x), Math.abs(y)) < 640 ? N(x, y, 700) : F(x, y, 8000); return (c[1] - c[2]) / Math.max(c[1], 1) > .22 && !nass(x, y) && wegWeit(x, y) > 26 && !(Math.abs(x + 2300) < 115 && Math.abs(y - 1330) < 99); };      // auf dem Kies des Raupenwegs wächst nichts
  const innen = (x, y) => Math.max(Math.abs(x) / 470, Math.abs(y) / 440, (Math.abs(x) / 470 + Math.abs(y) / 440) / 1.42);
  const P = [], Q = [];
  const setze = (x, y, art, groesse, ton) => { P.push(x, GY - .06, y, FELD[art] * groesse); Q.push(art, ton, r(), 0); };
  const buesche = (x, y) => { const q = r(); setze(x, y, q < .74 ? 8 + (r() * 4 | 0) : q < .982 || Math.hypot(x, y) < 1900 ? 12 + (r() * 2 | 0) : 14 + (r() * 2 | 0), .45 + .95 * r() ** 1.4, .6 + .6 * r()); };
  const viel = handy ? .6 : 1;
  // Buschinseln außerhalb des Zauns, nahe der Rampe dichter
  for (let k = 0; k < 900 * viel; k++) {
    const w = r() * 6.2832, d = 480 + 2600 * r() ** 1.6, x = Math.cos(w) * d, y = Math.sin(w) * d; if (innen(x, y) < 1.03 || !gruen(x, y)) continue;
    for (let n = 2 + r() * 9 | 0, i = 0; i < n; i++) { const a = r() * 6.2832, e = 16 * Math.sqrt(r()), X = x + Math.cos(a) * e, Y = y + Math.sin(a) * e; if (innen(X, Y) > 1.03 && gruen(X, Y)) buesche(X, Y); }
  }
  // Dünen am Strand: Strandhafer vorn, dahinter Meertrauben und Sägepalmen; dicht dort, wo die Kamera „Ferne“ hinsieht
  for (let k = 0; k < 4200 * viel; k++) {
    const x = r() < .62 ? 150 + 1000 * r() : -2600 + 5200 * r(); let y = -1500; while (y < -600 && nass(x, y)) y += 16; if (y >= -600) continue;
    const e = 34 + 170 * r() ** 1.5, art = r(); if (!gruen(x, y + e) && r() < .7) continue;
    if (e < 62 && art < .6) setze(x, y + e, 4 + (r() * 2 | 0), .6 + .5 * r(), 1.1 + .4 * r()); else buesche(x, y + e);
  }
  // Schilf und Büsche an den Ufern der Lagunen
  for (let k = 0; k < 5200 * viel; k++) { const w = r() * 6.2832, d = 470 + 1900 * r() ** 1.4, x = Math.cos(w) * d, y = Math.sin(w) * d; if (nass(x, y) || !(nass(x + 22, y) || nass(x - 22, y) || nass(x, y + 22) || nass(x, y - 22))) continue; if (r() < .6) setze(x, y, 4 + (r() * 2 | 0), .6 + .5 * r(), .8 + .4 * r()); else buesche(x, y); }
  const g = tafel(); g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(P), 4)); g.setAttribute('iQ', new THREE.InstancedBufferAttribute(new Float32Array(Q), 4)); g.instanceCount = P.length / 4;
  out.push(new THREE.Mesh(g, stoff(`attribute vec4 iP,iQ;${VOLQ}${LICHT}
void main(){vec2 p=position.xy;float s=iQ.z>.5?1.:-1.;vec3 w=tafel(iP.xyz,vec2(p.x*s*(iQ.x>7.5&&iQ.x<13.5?.85+.9*fract(iQ.z*13.):1.),p.y),iP.w,0.);u=(vec2(mod(iQ.x,8.),1.-floor(iQ.x/8.))+vec2(p.x+.5,p.y))*vec2(.125,.5);
 vec3 f=iQ.x<7.5?vec3(.62,.56,.30):iQ.x<11.5?vec3(.235,.30,.13):iQ.x<13.5?vec3(.29,.36,.18):mix(vec3(.42,.40,.34),vec3(.26,.33,.16),smoothstep(.5,.62,p.y));f=mix(f,f.grb*vec3(1.15,.95,.8),.45*fract(iQ.z*7.))*iQ.y;licht(iP.xyz,f,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`)));

  const grenze = [];
  // 2) Wiese: Gitter von Büscheln, das mit der Kamera mitwandert. Der Platz eines Büschels hängt nur von seiner Gitterzelle ab, deshalb schwimmt nichts.
  for (const [zelle, n, gr, dichte] of [[.42, handy ? 58 : 72, .52, 1], [1.05, handy ? 76 : 96, .92, .97], [3.4, handy ? 92 : 116, 1.35, .9]]) {
    const g = tafel(), G = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) G.push([i - n / 2, j - n / 2, r()]);
    G.sort((a, b) => a[2] - b[2]);      // fest gemischt: bei niedriger Güte wird nur der vordere Teil gezeichnet und die Wiese bleibt gleichmäßig
    g.setAttribute('iG', new THREE.InstancedBufferAttribute(new Float32Array(G.flatMap(q => [q[0], q[1]])), 2)); g.instanceCount = n * n; grenze.push([GY + 14 + zelle * 14, n * n]);
    out.push(new THREE.Mesh(g, stoff(`attribute vec2 iG;uniform vec2 mitte,blick;uniform sampler2D nah,fern;${VOLQ}${LICHT}
${WEG_DECL}
void main(){const float Z=${zelle.toFixed(2)},R=${(zelle * n * .5).toFixed(1)};gl_Position=vec4(2.,2.,2.,1.);float hoch=1.-smoothstep(.6,1.,(cameraPosition.y-(${GY.toFixed(1)}))/${(14 + zelle * 14).toFixed(1)});if(hoch<=0.)return;vec2 z=floor((mitte+blick*R*.86)/Z)+iG,h=vec2(ha(z),ha(z+71.3)),b=(z+h)*Z;float r1=ha(z+17.7),r2=ha(z*1.3+5.1),r3=ha(z*.7+91.);
 if(r1>${dichte.toFixed(2)})return;vec4 im=projectionMatrix*viewMatrix*vec4(b.x,${GY.toFixed(1)},b.y,1.);if(im.w<-5.||abs(im.x)>im.w+5.*projectionMatrix[0][0])return;      // neben dem Bild
 vec2 A=abs(b);if(A.x<113.&&A.y<96.||b.x>60.&&b.x<332.&&A.y<27.||abs(b.x+2300.)<112.&&abs(b.y-1330.)<96.)return;      // Hügel der Rampe und Auffahrt, Platte der Rampe 39B
 float wg=${WEG('b')};if(wg>5.5&&wg<22.5)return;      // Kiesbahnen des Raupenwegs
 bool nk=max(A.x,A.y)<640.;vec3 c=nk?textureLod(nah,(b+700.)/1400.,1.5).rgb:textureLod(fern,(b+8000.)/16000.,0.).rgb*vec3(1.6,1.42,1.5);if(!nk)c=mix(vec3(.083,.102,.031),c,smoothstep(30.,58.,wg));float gr=(c.g-c.b)/max(c.g,.01);float fl=vn(b/23.)*.6+vn(b/7.+31.)*.4;if(gr<.26||c.g<.04||r1>smoothstep(.12,.62,fl+(gr-.55)*1.4)*.7+.3)return;      // Flecken: mal dicht und hoch, mal schütter und sandig
 float inn=max(max(A.x/470.,A.y/440.),(A.x/470.+A.y/440.)/1.42),d=distance(b,cameraPosition.xz),rand=(1.-smoothstep(R*1.2,R*1.85,d))*hoch;vec2 kk=abs(b-mitte-blick*R*.86)/R;rand*=1.-smoothstep(.78,.98,max(kk.x,kk.y));if(rand<=0.||d<1.6)return;
 float art=r2<.40?0.:r2<.56?1.:r2<.86?2.:r2<.90?7.:inn>1.?(r3<.5?3.:6.):(r3<.12?3.:7.),w=${gr.toFixed(2)}*(.6+.8*r3)*(inn>1.?1.35:.70)*(1.+.55*smoothstep(${(GY + 4).toFixed(1)},${(GY + 13).toFixed(1)},cameraPosition.y))*rand*mix(.62,1.30,smoothstep(.25,.75,fl));
 float hh=art<.5?.50:art<1.5?.36:art<2.5?.59:art>6.5?.26:.86;vec2 p=vec2(position.x,position.y*hh);vec3 B=vec3(b.x,${(GY - .13).toFixed(2)},b.y);vec3 W=tafel(B,vec2(p.x*(h.x>.5?1.:-1.),p.y),w*1.7,0.);u=(vec2(art,1.)+vec2(p.x+.5,p.y))*vec2(.125,.5);
 vec3 f=c*(inn>1.?vec3(1.):vec3(1.10,.97,.82))*mix(vec3(1.),vec3(1.40,1.18,.80),clamp(r2*r2*.8+.9*(1.-smoothstep(.25,.55,fl)),0.,1.))*mix(1.75,2.6,r3)*(1.+.35*smoothstep(${(GY + 10).toFixed(1)},${(GY + 26).toFixed(1)},cameraPosition.y));licht(B,f,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`)));
  }
  for (const m of out) { m.frustumCulled = false; m.renderOrder = 1; scene.add(m); }
  const d = new THREE.Vector3();
  const je = (cam, aa) => {      // je Bild: Gitter vor die Kamera legen, Kantenart nach Gütestufe
    cam.getWorldDirection(d); const l = Math.hypot(d.x, d.z) || 1; uni.mitte.value.set(cam.position.x, cam.position.z); uni.blick.value.set(d.x / l, d.z / l); uni.hart.value = aa ? .02 : .5;
    grenze.forEach(([h, anz], i) => { const m = out[i + 1]; m.visible = cam.position.y < h; m.geometry.instanceCount = aa ? anz : anz * .7 | 0; });
  };
  je.teile = out; return je;
}
