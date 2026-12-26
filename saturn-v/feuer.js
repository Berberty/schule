// Feuer: der Abgasstrahl der fünf F-1, das Feuer beim Zünden und das Licht, das beides auf Rakete, Turm, Rampe und Rauch wirft.
// Alles folgt unmittelbar aus der Zeit und dem Flugzustand; nichts wird von Bild zu Bild weitergerechnet.
import * as THREE from 'three';

// Leuchtfarbe des glühenden Rußes zur Hitze h (0 = kalt, 1 = Kern der Flamme, darüber heller). Wie bei jedem heißen Körper fällt
// Blau zuerst weg, dann Grün, zuletzt Rot: Der Übergang von Weißgelb über Orange und Dunkelrot bis Schwarz ist stetig, ohne Schwelle.
export const GLUT = `vec3 glut(float h){h=max(h,0.);float a=h*h,b=a*h;return 30.*vec3(b,.47*a*a,.15*b*b);}`;

const V3 = THREE.Vector3, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };

// Länge der Flamme hinter den Düsen und ihr sichtbarer Halbmesser im Abstand s, in Metern (h = Flughöhe)
export const strahlLang = h => (h < 4 ? 34 : Math.min(230, 34 + h * 1.5)) * (1 + .35 * ss(3000, 8000, h));
export const strahlWeit = (s, L, h) => (5.9 + .062 * s * (1 - .30 * s / L)) * (1 + .6 * ss(2500, 8000, h));

// ---- Feuerschein ----
// Zwei leuchtende Linien statt einzelner Lichtpunkte: fA–fB ist der Strahl über dem Deck (beim Zünden das hochschlagende Feuer),
// fC–fD das Feuer im Flammengraben. fI = Stärke der beiden, fL = ihre Längen. Einheit wie das Sonnenlicht (Sonne = 4,2).
export const FE = {fA: {value: new V3()}, fB: {value: new V3()}, fC: {value: new V3()}, fD: {value: new V3()}, fI: {value: new THREE.Vector2()}, fL: {value: new THREE.Vector2(3, 3)}};
const LINIE = `uniform vec3 fA,fB,fC,fD;uniform vec2 fI,fL;vec3 feuerNah(vec3 p,vec3 a,vec3 b){vec3 e=b-a;return a+e*clamp(dot(p-a,e)/max(dot(e,e),.01),0.,1.)-p;}`;
// Für den Rauch: Licht am Punkt p. Mit dem Weg durch den Rauch wird es schwächer und röter.
export const FEUER = `${GLUT}${LINIE}
vec3 feuerlicht(vec3 p){float a=length(feuerNah(p,fA,fB)),b=length(feuerNah(p,fC,fD));const vec3 k=vec3(.010,.022,.040);
 return .7*(fI.x*fL.x/((a+9.)*(a+9.+fL.x))*exp(-k*a)+fI.y*fL.y/((b+9.)*(b+9.+fL.y))*exp(-k*b))*vec3(1.,.47,.15);}`;
// Für die Oberflächen (einbau in welt.js): Über dem Deck leuchtet der Strahl, darunter der Graben.
// fF: Farbe des Feuerscheins. Unter dem Heck (einbau, rak) ist er blasser und schwächer: Dort liegt der rußige Abgasfilm vor der Flamme,
// und eine Kamera, die auf das Tageslicht eingestellt ist, zeigt so helles Licht fast weiß.
// fE: Stärke des Feuerscheins an dieser Stelle, fG: wie weit das Licht um die Kante greift (am Triebwerk wenig: Die Düsenwand zeigt nach oben und bleibt dunkel).
export const FEUER_DECL = LINIE + 'vec3 fF=vec3(1.,.47,.15);float fE=0.,fG=1.6;';
export const FEUER_FLAECHE = `{float o_=smoothstep(-9.,-3.,wP.y),dr=smoothstep(5.8,7.6,length(wP.xz));vec3 a_=fA,b_=fB;a_.y=mix(a_.y,max(a_.y,.3),dr);b_.y=mix(b_.y,max(b_.y,.3),dr);      // außerhalb des Schachts kommt das Licht erst über die Deckkante
 vec3 F=feuerNah(wP,a_,b_);F.xz*=max(0.,1.-5.5/max(length(F.xz),.01));F=mix(feuerNah(wP,fC,fD),F,o_);float d=length(F),l_=mix(fL.y,fL.x,o_),e=mix(fI.y,fI.x,o_)*l_/((d+3.)*(d+3.+l_));fE=e;
 if(e>.01){IncidentLight fl_;fl_.color=fF*e;fl_.visible=true;fl_.direction=normalize((viewMatrix*vec4(F,0.)).xyz+normal*(fG+.15*d));      // ausgedehnte Lichtquelle: dicht am Feuer kommt das Licht von allen Seiten
  RE_Direct(fl_,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  // Das Feuer ist breit: Es hellt auch abgewandte Flächen etwas auf und spiegelt sich im Metall
  vec3 Nw=inverseTransformDirection(normal,viewMatrix),Dw=F/max(d,.1);float ca=d/sqrt(d*d+42.),ro=material.roughness,sp_=smoothstep(ca-.22*fG-.6*ro,ca+.25,dot(reflect(normalize(wP-cameraPosition),Nw),Dw));
  reflectedLight.directDiffuse+=material.diffuseColor*fF*e*.12*(.5+.5*dot(Nw,Dw));
  reflectedLight.directSpecular+=material.specularColor*fF*min(e*.30,14.)*sp_*min(1.,.52+.3*fG);}}`;
export function feuerStand({t, h, L, fm, fk, rp, ax}) {
  const zf = zuendHoehe(t), a = FE.fA.value, b = FE.fB.value;
  a.copy(rp).addScaledVector(ax, -3.5); b.copy(rp).addScaledVector(ax, -Math.max(4, L * .8));
  b.y = Math.max(b.y, Math.min(a.y, .3)); if (zf.H > .4) a.y = Math.max(a.y, zf.H * .55);
  const l = Math.max(a.y, .3) - Math.max(b.y, .3);
  // solange der Strahl im Schacht steckt, leuchtet er nur durch die Öffnung im Deck
  FE.fI.value.set(fk * (400 * fm * (.40 + .60 * ss(1, 9, h)) + 24 * zf.I), 330 * fk * fm * (1 - ss(60, 230, h)));
  FE.fL.value.set(l + 8, 60);
  const w = 16 + 40 * ss(-6.2, -4, t); FE.fC.value.set(-w, -12.5, 0); FE.fD.value.set(w, -12.5, 0);
}
// Das Feuer, das beim Zünden um die Düsen hochschlägt: Höhe über dem Deck, Helligkeit und Weg der aufsteigenden Schwaden.
// Sobald der Schub steigt, reißt der Strahl die Luft mit nach unten und saugt das Feuer in den Schacht zurück.
const steig = t => 17 * ss(-6.4, -6.0, t) * (1 - 1.8 * ss(-4.7, -3.7, t));
function zuendHoehe(t) {
  if (t < -6.4 || t > -2.8) return {H: 0, I: 0, y: 0};
  let y = 0; const n = 24, d = (t + 6.4) / n; for (let i = 0; i < n; i++) y += steig(-6.4 + (i + .5) * d) * d;
  return {H: 21 * ss(-6.4, -5.0, t) * (1 - ss(-4.6, -3.0, t)), I: ss(-6.4, -5.7, t) * (1 - ss(-4.6, -3.0, t)), y};
}
// Versatz des ersten Schritts: im Vierermuster verteilt, dazu etwas Zufall. So bleibt feines Korn statt Streifen.
export const KORN = `float korn(vec2 g,float n){vec2 c=mod(floor(g),2.);return fract(c.x*.5+c.y*.75-c.x*c.y+fract(sin(dot(floor(g*.5)+n*61.,vec2(12.9898,78.233)))*43758.5453));}`;
const GEOM = `uniform sampler2D dep;uniform vec2 res,nf;float scD(){float z=texture2D(dep,gl_FragCoord.xy/res).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}`;
const TIEFE = {transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation};

// ---- Abgasstrahl ----
// Durchlaufen eines Kegelstumpfs im Raketensystem. s = Weg hinter der Düsenmündung in Metern.
// Aufbau: Jede Düse stößt einen eigenen Strahl aus. Um ihn liegt der kühle, rußige Abgasfilm der Turbine; er entzündet sich erst rund drei
// Viertel eines Düsendurchmessers weiter hinten, wenn genug Luft eingemischt ist. Weiter unten wachsen die fünf Strahlen zusammen, der
// Rand franst in immer größere Wirbel aus, und am Ende verglüht der Ruß über Orange und Rot.
export function strahl(gU, noi, steps) {
  const u = {...gU, noi, L: {value: 10}, pw: {value: [0, 0, 0, 0, 0]}, mp: {value: 0}, hy: {value: 0}, cl: {value: new V3()}, fwd: {value: new V3()}, steps: {value: steps},
    r0: {value: 8}, r1: {value: 12}, wt: {value: 1}, ph: {value: new THREE.Vector4()}, sp: {value: 0}, fl: {value: 0}};
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.01, 1.01, 1, 28, 1).translate(0, -.5, 0), new THREE.ShaderMaterial({...TIEFE, side: THREE.BackSide, uniforms: u,
    vertexShader: 'uniform float r0,r1,L;varying vec3 lp,vw;void main(){float r=mix(r0,r1,-position.y*1.22);lp=position*vec3(r,L*1.22,r);vec4 q=modelMatrix*vec4(lp,1.);vw=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: `precision highp sampler3D;${GEOM}${GLUT}${KORN}
 varying vec3 lp,vw;uniform sampler3D noi;uniform float L,mp,hy,steps,r0,r1,wt,sp,fl;uniform float pw[5];uniform vec3 cl,fwd;uniform vec4 ph;
 float sat(float x){return clamp(x,0.,1.);}
 void main(){vec3 rd=lp-cl;float tl=length(rd);rd/=tl;
  // Eintritt in den Kegelstumpf und Austritt
  float k=(r1-r0)/L,a0=r0-k*cl.y,b0=-k*rd.y,A=dot(rd.xz,rd.xz)-b0*b0,B=dot(cl.xz,rd.xz)-a0*b0,C=dot(cl.xz,cl.xz)-a0*a0,D=B*B-A*C,t0=0.;
  float t1=min(tl,scD()/dot(normalize(vw-cameraPosition),fwd));
  if(abs(A)<1e-6)A=-1e-6;
  if(A>0.){if(D<=0.)discard;t0=max(0.,(-B-sqrt(D))/A);}else if(D>0.&&rd.y<0.&&C>0.)t0=max(0.,(-B-sqrt(D))/A);
  if(cl.y>0.&&rd.y<0.)t0=max(t0,-cl.y/rd.y);if(cl.y<-1.22*L&&rd.y>0.)t0=max(t0,(-1.22*L-cl.y)/rd.y);
  if(t1<=t0)discard;
  float j=korn(gl_FragCoord.xy,ph.x),t=t0,tr=1.,fein=32./steps,ein=0.;vec3 acc=vec3(0.);bool neu=true;
  for(float i=0.;i<steps;i++){
   if(t>=t1)break;
   vec3 p=cl+rd*t;float s=max(-p.y,0.),wy=p.y+hy,ds=(.19+.028*s)*fein*min(1.25,.35+.13*ein);      // am Rand feine Schritte, innen gröbere
   if(wy<0.&&wy>-7.4&&max(abs(p.x),abs(p.z))>6.8){t+=ds*2.;neu=true;continue;}            // im Schacht der Plattform
   // Abstand vom Rand der Strahlen: Mitte und das Außentriebwerk im selben Viertel, weich vereinigt
   vec2 q=p.xz/wt;float po=q.x>0.?(q.y<0.?pw[1]:pw[4]):(q.y<0.?pw[2]:pw[3]),r=length(q);
   float wj=1.80+.055*s,dC=r-wj*mix(.35,1.,pw[0]),dO=length(abs(q)-3.267)-wj*mix(.35,1.,po),kk=.25+.30*s,h_=sat(.5+.5*(dO-dC)/kk);
   float d0=mix(dO,dC,h_)-kk*h_*(1.-h_),R=(5.9+.062*s*(1.-.30*min(s/L,1.)))*mix(.4,1.,mp),w=smoothstep(5.,30.,s);
   float spr=sp*exp(-abs(wy)*.30);d0=mix(d0,r-R,w)-spr;                                   // über dem Deck spritzt das Feuer auseinander
   float amp=min(.10+.100*s,.62*R)+.25*spr,del=min(.20+.055*s,.42*R)+.45*spr,frei=d0-amp-del;
   if(frei>0.){t+=max(ds,frei*.8);neu=true;ein=0.;continue;}                       // sicher außerhalb: weiter bis kurz vor den Rand
   if(neu){neu=false;t+=ds*j;p=cl+rd*t;s=max(-p.y,0.);q=p.xz/wt;}           // versetzter Anfang, sonst entstehen Streifen
   // Rauschen: nahe der Düse schnelle, langgezogene Streifen, weiter unten große, langsamere Wirbel
   float g=smoothstep(6.,55.,s),gf=smoothstep(18.,60.,s),nc=0.;
   vec2 na=vec2(.5),nb=texture(noi,vec3(q.x*.034,s*.0165-ph.y,q.y*.034+.37)).rg;
   if(g<1.){na=texture(noi,vec3(q.x*.13,s*.018-ph.x,q.y*.13)).rg;}
   if(gf<1.)nc+=(1.-gf)*texture(noi,vec3(q.x*.23,s*.060-ph.z,q.y*.23)).g;
   if(gf>0.)nc+=gf*texture(noi,vec3(q.x*.080,s*.034-ph.w,q.y*.080)).g;
   float n=mix(na.x,nb.x,g)*.68+nc*.32;
   float d=d0+(.5-n)*2.*amp,in_=1.-smoothstep(-del,del,d);
   bool leer=true;
   if(in_>0.){
    float tief=sat(-d/(.62*R)),x=s/L+(nb.y-.5)*mix(.45,.80,fl)+(.10-.16*tief)*fl,aus=smoothstep(.40,1.05,x);
    // Flammenfront hinter dem dunklen Abgasfilm: ausgefranst, dahinter sofort volle Glut
    float sf=.9+3.4*na.y,front=smoothstep(sf-.6,sf+1.,s+.9*nc);
    float hz=(.60+.10*(1.-smoothstep(3.,22.,s))+.36*tief+(n-.5)*mix(1.35,.95,g)*(1.-.65*aus))*(1.-.60*aus);
    // Rußiger Mantel: Am Rand mischt sich der Abgasfilm der Turbine ein, in der hinteren Hälfte ziehen dunkle Schlieren durch die Flamme
    float ru=fl*smoothstep(.22,.85,s/L)*(1.-.75*tief)*smoothstep(.42,.66,nb.x*.6+(1.-nc)*.4);hz*=1.-.72*ru;
    float film=.08+.62*smoothstep(.52,.86,na.x*.6+nc*.4);                   // im Film: Ruß mit durchbrechenden Glutstreifen
    float ht=mix(film,hz,front)*mix(.55,1.,mp);
    float sg=in_*in_*mix(1.7,mix(1.05,.24,smoothstep(4.,80.,s)),front)*(1.-smoothstep(.70,1.12,x))*(1.-smoothstep(1.,1.2,s/L));
    if(wy>0.)sg*=mix(1.,smoothstep(0.,2.2,wy),smoothstep(5.8,8.,max(abs(p.x),abs(p.z))));  // läuft über dem Deck weich aus
    leer=sg<.02;
    float a=1.-exp(-sg*ds);
    acc+=tr*a*(glut(ht)+mix(vec3(.20,.155,.12),vec3(.13,.10,.082),g)*(1.-sat(ht*1.4)));tr*=1.-a;if(tr<.02)break;
   }
   if(leer&&s>30.)ds=max(ds,.8*(t1-t)/(steps-i));                                // neben und hinter der Flamme große Schritte, sonst reichen sie beim Blick von hinten nicht bis zu den Düsen
   t+=ds;ein++;}
  gl_FragColor=vec4(acc,1.-tr)*min(1.,mp*3.);}`}));
  m.frustumCulled = false; m.renderOrder = 1; m.matrixAutoUpdate = false;
  return {m, u};
}

// ---- Zündfeuer ----
// Durchlaufen eines flachen Zylinders über dem Schacht. Keine einzelnen Ballen, sondern ein zusammenhängendes Feuer, das nach außen
// und oben ausdünnt. Der Ort jedes Schwadens folgt aus der Zeit (zuendHoehe), Vor- und Zurückspulen ist deshalb möglich.
export function zuendfeuer(gU, noi) {
  const u = {...gU, noi, fwd: {value: new V3()}, st: {value: new THREE.Vector4()}, n0: {value: 0}, steps: {value: 20}};
  const m = new THREE.Mesh(new THREE.CylinderGeometry(14.4, 14.4, 38, 20, 1).translate(0, 11, 0), new THREE.ShaderMaterial({...TIEFE, side: THREE.BackSide, uniforms: u,
    vertexShader: 'varying vec3 vw;void main(){vw=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp sampler3D;${GEOM}${GLUT}${KORN}
 varying vec3 vw;uniform sampler3D noi;uniform vec3 fwd;uniform vec4 st;uniform float steps,n0;
 void main(){vec3 rd=vw-cameraPosition;float tl=length(rd);rd/=tl;float H=st.x,t1=min(tl,scD()/dot(rd,fwd));
  // Eintritt: Zylinder mit 14 m Radius, Höhe -7 bis H + 4
  float A=max(dot(rd.xz,rd.xz),1e-6),B=dot(cameraPosition.xz,rd.xz),C=dot(cameraPosition.xz,cameraPosition.xz)-196.,D=B*B-A*C;if(D<=0.)discard;
  float t0=max(0.,(-B-sqrt(D))/A);t1=min(t1,(-B+sqrt(D))/A);float ya=(-7.-cameraPosition.y)/rd.y,yb=(H+4.-cameraPosition.y)/rd.y;t0=max(t0,min(ya,yb));t1=min(t1,max(ya,yb));
  if(t1<=t0)discard;
  float dt=(t1-t0)/steps,j=korn(gl_FragCoord.xy,n0);vec3 acc=vec3(0.);float tr=1.;
  float t=t0+dt*j;
  for(float i=0.;i<steps;i++){if(t>t1)break;vec3 p=cameraPosition+rd*t;float r=length(p.xz);
   if(p.y<0.&&max(abs(p.x),abs(p.z))>6.8){t+=dt;continue;}
   // Hülle: im Schacht 6,8 m weit, darüber quillt das Feuer zwischen den Haltearmen hervor und zieht sich nach oben aus
   // Die Höhe wechselt von Ort zu Ort: einzelne Zungen schlagen hoch, dazwischen bleibt es niedrig
   float zu=texture(noi,vec3(p.x*.040+.31,st.y*.0035,p.z*.040)).r*.65+texture(noi,vec3(p.x*.085,st.y*.009+.4,p.z*.085+.17)).g*.35;
   float y=max(p.y,0.),hy=y/(H*(.48+1.10*smoothstep(.26,.70,zu))),unten=1.-smoothstep(1.,8.,y),R=6.9+6.2*st.z*smoothstep(0.,4.5,y)*(1.-.35*min(hy,1.)),f=1.02+.34*unten*st.z-1.02*pow(hy,1.15)-.80*smoothstep(.40,1.45,r/R);
   if(f<=.12){t+=dt;continue;}
   // Schwaden steigen auf; große Wirbel verdrehen das feine Rauschen, dadurch entstehen Fetzen und Zungen statt runder Ballen
   vec3 q=vec3(p.x,p.y-st.y,p.z);vec2 a=texture(noi,q*vec3(.021,.013,.021)).rg,b=texture(noi,q*vec3(.047,.026,.047)+a.yxy*.35).rg;
   if(f*1.30-(.66-a.x*.30-b.y*.30)*1.25+.10<=0.){t+=dt;continue;}            // auch mit den feinen Wirbeln bliebe es hier leer
   vec3 w=q+vec3(a.x-.5,(b.x-.5)*.6,a.y-.5)*7.+vec3(b.y-.5,0.,b.x-.5)*3.;
   vec2 c=texture(noi,w*vec3(.105,.050,.105)).rg;float e=texture(noi,w*vec3(.19,.080,.19)+a.x).g;
   float n=a.x*.30+b.y*.30+c.x*.25+e*.15;
   float d=smoothstep(.0,.75,f*1.30-(1.-n)*1.25+.10)*smoothstep(.12,.40,f);
   if(d>0.){
    // heiß ist es dort, wo Luft an die Dämpfe kommt; nach oben und außen kühlt das Feuer zu rußigem Rauch ab
    float h=st.w*(.20+.95*smoothstep(.30,.78,c.y*.55+b.x*.30+e*.25)-.30*hy-.12*smoothstep(.7,1.4,r/R));
    float al=1.-exp(-d*dt*(.95-.60*min(hy,1.))*(.04+.96*smoothstep(3.,19.,t)));  // unmittelbar vor der Kamera dünner, sonst sähe man nur Gelb
    acc+=tr*al*(glut(h)+vec3(.36,.28,.21)*(.55+.9*c.x)*(1.-clamp(h*1.4,0.,1.)));tr*=1.-al;if(tr<.02)break;}
   t+=dt;}
  gl_FragColor=vec4(acc,1.-tr);}`}));
  m.frustumCulled = false; m.renderOrder = 1; m.matrixAutoUpdate = false;
  return {m, u, stand(t, n, fwd, steps, nah) {
    const z = zuendHoehe(t); m.visible = z.H > .4; if (!m.visible) return;
    u.st.value.set(z.H, z.y, ss(-6.3, -5.2, t), (.28 + .50 * z.I) * (1 - .12 * nah)); u.fwd.value.copy(fwd); u.steps.value = Math.round(steps * (1.5 - .4 * nah)); u.n0.value = n * 7.13 % 1;
  }};
}
