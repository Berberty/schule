// Himmel, Berge und Boden der Black Rock Desert: alles aus Formeln und selbst gerechneten Bildern. Das Auto steht im Ursprung, die Wüste zieht vorbei.
import * as THREE from 'three';
export const SONNE = new THREE.Vector3(.370, .485, -.793).normalize();      // 15. Oktober, gut 10 Uhr: 29° hoch, links vor dem Auto
export const SK = 2.7;      // Helligkeit der Sonne
// Zufallszahlen für das weiche Rauschen: 256 × 256 Werte, einmal gewürfelt, immer dieselben
const zufall = (() => { let s = 7; const d = new Uint8Array(65536); for (let i = 0; i < 65536; i++) { s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; d[i] = (Math.imul(s ^ s >>> 13, 0x297a2d39) >>> 24); } const t = new THREE.DataTexture(d, 256, 256, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
export const U = { tRa: { value: zufall }, uSonne: { value: SONNE }, tBerge: { value: null }, tBoden: { value: null }, tSchatten: { value: null }, tStSch: { value: null }, uT: { value: [] }, uWeg: { value: 0 }, uV: { value: 336 }, uM: { value: 1 }, uAc: { value: 2 }, uZeit: { value: 0 }, uBlur: { value: 0 }, uKreise: { value: 0 }, uXe: { value: new Float32Array(28) }, uRe: { value: new Float32Array(28) }, uStaub: { value: 1 }, uLin: { value: 0 }, uOrt: { value: new THREE.Vector4(0, 0, 0, 0) } };
export const HIMMEL = /* glsl */`
uniform vec3 uSonne; uniform sampler2D tBerge,tRa;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return textureLod(tRa,(i+f+.5)/256.,0.).r;}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 luft(vec3 d){
  float h=max(d.y,0.),mu=max(dot(d,uSonne),0.);
  vec3 c=mix(vec3(.50,.64,.82),vec3(.055,.135,.36),1.-exp(-h*3.4));
  c=mix(c,vec3(.82,.78,.71),exp(-h*13.)*.66);
  c+=vec3(1.,.86,.66)*(.16*pow(mu,5.)+.34*pow(mu,60.)+1.6*pow(mu,900.));
  return c;
}
vec3 himmel(vec3 d,bool scheibe){
  vec3 c=luft(d);
  if(d.y>.03){vec2 q=d.xz/(d.y+.12);float z=fbm(vec2(q.x*.55+q.y*.35,q.y*1.9-q.x*.5)+3.1),w=fbm(q*.45+9.);c=mix(c,vec3(.95,.95,.96)*(1.+.8*pow(max(dot(d,uSonne),0.),6.)),smoothstep(.50,.86,z)*smoothstep(.42,.7,w)*.42*smoothstep(.03,.22,d.y));}
  if(scheibe)c+=vec3(1.,.93,.8)*60.*smoothstep(.99994,.999985,dot(d,uSonne));
  float el=degrees(asin(clamp(d.y,-1.,1.)));
  if(el<9.9){vec4 b=textureGrad(tBerge,vec2(.5+atan(d.z,d.x)/6.2831853,(max(el,-.95)+1.)/11.),vec2(1./9000.,0.),vec2(0.,1./300.));vec3 f=pow(b.rgb,vec3(2.2));f=mix(f,f*vec3(1.10,.86,.70),.8)*.96;c=mix(c,f,b.a*smoothstep(9.9,8.,el));}
  return c;
}`;
export const BODEN = /* glsl */`
uniform sampler2D tBoden,tSchatten;uniform highp sampler3D tStSch;uniform vec3 uT[24];uniform float uWeg,uV,uM,uAc,uZeit,uBlur,uKreise,uStaub;uniform float uXe[28],uRe[28];uniform float uLin;uniform vec4 uOrt;
const vec3 ERDE=vec3(.392,.284,.180);
float alterK(float tau){return min(log(1.+max(tau,0.)/.012)/.2864,22.999);}
// Reichweite der Stoßwelle seitlich am Boden: rund 15 m bei 740 mph, 45 m kurz über Mach 1, bis 90 m
float reich(float m){return 2.+13.*smoothstep(.90,.972,m)+32.*smoothstep(.972,1.003,m)+42.*smoothstep(1.003,1.022,m);}
float bugAb(float m){return .62*pow(max(m*m-1.,1e-4),-.6667);}      // abgelöste Bugwelle: je knapper über Mach 1, desto weiter voraus
float cotM(float m){return sqrt(max(m*m-1.,0.));}
float wellenstaub(vec2 q){      // q: Ort relativ zum Auto (längs, quer)
  float a=abs(q.y),c=cotM(uM),s=0.,wx=q.x+uWeg;
  float n=max(0.,-.05+2.1*fbm(vec2(wx*.045,q.y*.16))*(.35+1.3*fbm(vec2(wx*.42,q.y*.30))));
  { float xs=-6.5-3.*smoothstep(.9,1.,uM)-(sqrt(a*a+9.)-3.)*c,d=xs-q.x-1.6*(fbm(vec2(q.y*.28,wx*.03))-.5);if(d>0.){float t=d/uV,R=reich(uM-uAc*t/336.);s+=(1.-exp(-d*1.1))*exp(-t*1.3)*(1.-smoothstep(R*.35,R,a))*(.62+2.9*exp(-d*.24));} }
  { float g=smoothstep(1.0005,1.006,uM);if(g>0.){float xs=5.2+bugAb(uM)-(sqrt(a*a+36.)-6.)*c,d=xs-q.x-1.8*(fbm(vec2(q.y*.25,wx*.03+5.))-.5);if(d>0.){float t=d/uV,R=reich(uM-uAc*t/336.)*1.05;s+=.55*g*(1.-exp(-d*1.))*exp(-t*1.4)*(1.-smoothstep(R*.35,R,a))*(.55+3.*exp(-d*.24));}} }
  return s*n;
}
vec3 bodenfarbe(vec3 ro,vec3 rd,float t,vec2 gx,vec2 gy,out vec2 sch){
  vec3 p=ro+rd*t;vec2 q=p.xz,w=vec2(p.x+uWeg,p.z);float fern=smoothstep(60.,700.,t);
  // Bewegungsunschärfe: die Bildweite längs der Fahrt wird beim Ablesen gestreckt
  vec2 bl=vec2(uBlur,0.);vec2 g1=gx+bl*.7,g2=gy+bl*.7*sign(gx.x*gy.y+1e-6)*0.;
  float gross=fbm(w*.021),mit=fbm(w*vec2(.11,.13)+4.),sehr=fbm(w*.0032+2.);
  float mi=smoothstep(.40,.60,fbm(w*.23+11.));
  vec3 A=textureGrad(tBoden,w/3.,g1/3.,g2/3.).rgb,B=textureGrad(tBoden,mat2(.8,.6,-.6,.8)*w/4.1+.37,mat2(.8,.6,-.6,.8)*g1/4.1,mat2(.8,.6,-.6,.8)*g2/4.1).rgb;
  vec3 a=mix(A,B,mi);
  vec2 so=normalize(uSonne.xz)*.010;float hA=textureGrad(tBoden,(w+so)/3.,g1/3.,g2/3.).g,hB=textureGrad(tBoden,mat2(.8,.6,-.6,.8)*(w+so)/4.1+.37,mat2(.8,.6,-.6,.8)*g1/4.1,mat2(.8,.6,-.6,.8)*g2/4.1).g;
  float rel=a.g-mix(hA,hB,mi);
  float hell=(.62+.76*a.r)*(.90+.20*mit)*(.74+.52*gross)*(.80+.40*sehr)*(.92+.16*fbm(vec2(w.x*.006,w.y*.05)+7.))*(.93+.14*a.b);
  // alte Fahrspuren neben der Bahn: helle Streifen, leicht gekrümmt
  float sp=0.;for(int i=0;i<5;i++){float f=float(i),z=(f-1.6)*21.+7.*sin(f*2.7)+5.*sin(w.x*.0021+f*1.9)+1.2*sin(w.x*.011+f);if(abs(z)>4.){float e=abs(abs(w.y-z)-(i==2?1.48:.82));float br=max(.13,.7*length(gy));sp+=(1.-smoothstep(br*.5,br*1.5,e))*(.35+.65*fbm(vec2(w.x*.05,f*3.)))*.13/br*.9;}}
  hell*=1.+.26*min(sp,1.);
  // Spuren von Begleitfahrzeugen, die quer über die Bahn führen: je Abschnitt von 90 m eine, jede anders schräg
  { float qs=0.;for(int i=0;i<2;i++){float c0=floor(w.x/90.)+float(i)-.5+sign(fract(w.x/90.)-.5)*.5,z1=fract(sin(c0*12.9898)*43758.5453),z2=fract(z1*57.31);if(z1<.25)continue;float e=abs(abs((w.x-(c0+.5)*90.-(z1-.6)*50.)*cos((z2-.5)*1.5)-(w.y+6.*sin(w.y*.013+c0))*sin((z2-.5)*1.5))-.8),br=max(.14,.7*(length(gx)+uBlur+.3*length(gy)));qs+=(1.-smoothstep(br*.5,br*1.5,e))*min(1.,.14/br*1.6);}hell*=1.+.30*min(qs,1.)*(.5+.5*mit); }
  // weiße Leitlinie: an ihr hielt der Fahrer das Auto auf Kurs
  { float e=abs(w.y+.03*sin(w.x*.05)),br=max(.07,.7*length(gy));hell*=1.+1.1*(1.-smoothstep(br*.6,br*1.5,e))*min(1.,.10/br)*(.45+.55*fbm(vec2(w.x*.35,w.y*5.)))*smoothstep(-3.,1.5,q.x); }
  // bei hohem Tempo verwischt die Kruste zu Schlieren längs der Fahrt
  { float st=smoothstep(.5,2.6,uBlur)*(1.-smoothstep(.02,.16,length(gy)));if(st>0.)hell*=1.+st*.8*(fbm(vec2(w.x*.10,w.y*7.))-.48)+st*.55*(fbm(vec2(w.x*.22+9.,w.y*19.))-.48); }
  // die eigene Bahn: hinter dem Auto ist die Kruste gepflügt und zu Mehl zermahlen
  float hin=smoothstep(.0,-.4,q.x)*(1.-smoothstep(.12,.16,abs(abs(q.y)-1.486)))+smoothstep(-6.5,-14.,q.x)*(1.-smoothstep(1.5,2.3,abs(q.y)+.5*(fbm(w*1.3)-.5)));hin=clamp(hin,0.,1.);
  hell*=1.-.20*hin*(.6+.8*fbm(w*vec2(1.2,6.)));
  vec3 c=ERDE*hell*mix(vec3(1.03,1.,.95),vec3(.98,1.,1.04),gross);
  // Licht: Sonne (Schatten des Autos und des Staubs) und Himmel
  float s=1.,o=1.;
  if(q.x>-14.&&q.x<7.&&q.y>-4.5&&q.y<7.5){vec2 uv=vec2((q.x+14.)/21.,1.-(q.y+4.5)/12.);uv.y=clamp(uv.y,.002,.998);float r=smoothstep(-14.,-12.5,q.x);s=mix(1.,textureLod(tSchatten,vec2(uv.x,.5+uv.y*.5),0.).r,1.);o=mix(1.,textureLod(tSchatten,vec2(uv.x,uv.y*.5),0.).r,r);}
  float st=1.;
  if(q.x<0.){float k=alterK(-q.x/uV);int i=int(k);vec3 W=mix(uT[i],uT[i+1],fract(k));float u=(-q.y+W.x+1.7*W.y)/(2.*W.x+1.7*W.y);if(u>0.&&u<1.){float h=smoothstep(12.,40.,ro.y),a=0.;if(h>0.)for(int j=-3;j<=3;j++)a+=texture(tStSch,vec3((w.x+1.3*float(j))/64.,u*.97+.004*float(j),(k+.5)/24.)).r/7.;st=mix(1.,mix(texture(tStSch,vec3(w.x/64.,u,(k+.5)/24.)).r,.35+.65*a,h),uStaub);}}
  sch=vec2(s,o);float n=clamp(uSonne.y*(1.+rel*2.6*(1.-fern)),0.,1.);
  vec3 L=vec3(1.,.93,.82)*${SK.toFixed(2)}*n*s*st+vec3(.36,.42,.50)*(o*(.55+.45*st));
  c*=L;
  // Staubschleier, den die Stoßwelle aus der Kruste schlägt
  if(uStaub>0.){float d=wellenstaub(q);if(d>.001){float al=1.-exp(-d*.075/max(-rd.y,.05));vec3 sc=vec3(.76,.625,.47)*(vec3(1.,.93,.82)*${SK.toFixed(2)}*(.54+.34*pow(max(dot(rd,uSonne),0.),4.))*mix(s,1.,.4)+vec3(.30,.34,.40));c=mix(c,sc,al*uStaub*.85);}}
  if(uKreise>0.){vec3 k=vec3(0.);for(int i=0;i<28;i++){float r=uRe[i];if(r>0.){float d=abs(distance(q,vec2(uXe[i],0.))-r),b=max(.10,.75*length(gy)+.0*r);k+=vec3(.25,.85,1.)*(1.-smoothstep(b*.6,b*1.7,d))*exp(-r*.012)*.9*min(1.,.14/b+.35);}}c=mix(c,c*.72,uKreise)+k*uKreise;}
  // Knall-Linien: wo Bugwelle (rot) und Heckwelle (violett) gerade den Boden berühren; dazu der markierte Standort
  if(uLin>0.){float a=abs(q.y),m=cotM(uM),f=length(vec2(gx.x,gy.x)),b=max(.16,.95*f),an=uLin*exp(-a*.011),a1=an*smoothstep(1.004,1.008,uM),a2=an*smoothstep(1.0005,1.003,uM);      // die Bugwelle erst, wenn die Näherung für ihren Abstand trägt
    float d1=q.x-(5.2+bugAb(uM)-(sqrt(a*a+36.)-6.)*m),d2=q.x-(-9.5-(sqrt(a*a+9.)-3.)*m);
    float k1=(1.-smoothstep(b*.7,b*1.7,abs(d1)))*min(1.,.3/b+.3),k2=(1.-smoothstep(b*.7,b*1.7,abs(d2)))*min(1.,.3/b+.3);
    float s1=d1<0.?exp(d1*.55)*.38:0.,s2=d2<0.?exp(d2*.55)*.38:0.;
    c=mix(c,vec3(1.35,.05,.20),a1*min(1.,max(k1,s1)));c=mix(c,vec3(.30,.16,1.50),a2*min(1.,max(k2,s2)));}
  if(uOrt.w>0.){float r=distance(q,uOrt.xy),b=max(.12,.9*max(length(gx),length(gy)));float k=1.-smoothstep(b*.7,b*1.7,abs(r-1.5));k=max(k,1.-smoothstep(.35,.35+b,r));c=mix(c,vec3(2.2),k*uOrt.w);
    if(uOrt.z>0.){float R=1.5+uOrt.z*16.,e=1.-uOrt.z;c=mix(c,vec3(2.6,2.2,1.2),(1.-smoothstep(b*1.2,b*1.2+1.2*e+.1,abs(r-R)))*e*uOrt.w);}}
  return c;
}
vec3 welt(vec3 ro,vec3 rd,bool scheibe){
  float t=ro.y/max(-rd.y,1e-6);vec2 q=ro.xz+rd.xz*min(t,9e4);vec2 gx=dFdx(q),gy=dFdy(q);
  // Luftspiegelung: ganz flache Blicke auf den heißen Boden zeigen den Himmel und die Berge kopfüber
  float w=.0022+.00045*sin(atan(rd.z,rd.x)*96.+uZeit*3.)+.00022*sin(atan(rd.z,rd.x)*310.-uZeit*7.);
  if(rd.y>=0.){vec3 d=rd;return himmel(d,scheibe);}
  vec2 s;float gm=length(gx)+length(gy);if(gm>400.){gx*=400./gm;gy*=400./gm;}
  vec3 c=bodenfarbe(ro,rd,min(t,9e4),gx,gy,s);
  vec3 dunst=mix(vec3(.60,.50,.39),luft(vec3(rd.x,.01,rd.z)),.35);c=mix(c,dunst,1.-exp(-t/9000.));
  float m=smoothstep(-w*1.5,-w*.45,rd.y);if(m>0.)c=mix(c,himmel(normalize(vec3(rd.x,-rd.y*1.3+.0012,rd.z)),false)*.97,m*.92);
  return c;
}`;
export const STRAHL = /* glsl */`
uniform mat4 uIP,uCW;varying vec2 vUv;
vec3 strahl(vec2 uv){vec4 p=uIP*vec4(uv*2.-1.,1.,1.);return normalize(mat3(uCW)*(p.xyz/p.w));}`;
export const cam = { uIP: { value: new THREE.Matrix4() }, uCW: { value: new THREE.Matrix4() } };
export const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}';
export const hintergrund = new THREE.ShaderMaterial({ uniforms: { ...U, ...cam }, vertexShader: VS, depthTest: false, depthWrite: false,
  fragmentShader: HIMMEL + BODEN + STRAHL + 'void main(){vec3 rd=strahl(vUv);gl_FragColor=vec4(welt(cameraPosition,rd,true),1.);}' });
// Fähnchen am Streckenrand, alle 50 m eines auf jeder Seite: an ihnen sieht man das Tempo. Sie stehen am Boden fest, das Auto zieht daran vorbei.
export const FAHNE = 50, faehnchen = (() => {
  const pos = [], art = [], idx = []; const viereck = (P, a) => { const n = pos.length / 3; P.forEach(p => { pos.push(...p); art.push(a); }); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  viereck([[-1, 0, 0], [1, 0, 0], [1, 1.5, 0], [-1, 1.5, 0]], 0); viereck([[0, 0, -1], [0, 0, 1], [0, 1.5, 1], [0, 1.5, -1]], 1);      // Stab als Kreuz
  viereck([[0, .95, 0], [-.42, 1.08, -.36], [-.42, 1.38, -.36], [0, 1.5, 0]], 2); viereck([[-1, 0, 0], [1, 0, 0], [1, 1, 0], [-1, 1, 0]], 4);      // Tuch, Schatten
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('art', new THREE.Float32BufferAttribute(art, 1)); g.setIndex(idx); const o = []; for (let i = -14; i <= 40; i++) o.push(i, -1, i, 1); g.setAttribute('ort', new THREE.InstancedBufferAttribute(new Float32Array(o), 2)); g.instanceCount = o.length / 2;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uWeg: U.uWeg, uBlur: U.uBlur, uPix: { value: .001 } }, vertexShader: `attribute float art;attribute vec2 ort;uniform float uWeg,uBlur,uPix;varying vec4 c;
    void main(){vec3 b=vec3(ort.x*50.-mod(uWeg,50.),0.,ort.y*15.5),p=position;float e=max(1.,distance(cameraPosition,b)),hw=max(.022,e*uPix*.6),a=min(1.,.022/hw*1.4);vec3 f=vec3(.30,.27,.23);
      if(art<.5){p.x=p.x*(hw+uBlur*.5);a*=hw/(hw+uBlur*.5);}else if(art<1.5)p.z*=hw;
      else if(art<2.5){f=vec3(1.25,.20,.02);p.x+=(p.x<-.1?-.5:.5)*uBlur;a=.55/(.55+uBlur);}      else{f=vec3(.05,.035,.02);float l=p.y*1.5;p=vec3(-.763*l+p.x*(hw+uBlur*.5),.012,1.635*l);a*=.55*hw/(hw+uBlur*.5);}
      a*=1.-smoothstep(1300.,1900.,e);c=vec4(f,a);gl_Position=projectionMatrix*viewMatrix*vec4(b+p,1.);}`, fragmentShader: 'varying vec4 c;void main(){gl_FragColor=c;}' });
  const n = new THREE.Mesh(g, m); n.frustumCulled = false; n.renderOrder = 5; return n; })();
// Knall-Linien in der Luft: Bugwelle und Heckwelle als durchsichtige Flächen mit Linien darauf, Drehkörper um die Fahrtlinie (dieselbe Form wie in ton.js und am Boden)
export const fronten = (() => {
  const A = 48, B = 20, pos = [], idx = []; for (const w of [0, 1]) { const n = pos.length / 3; for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) pos.push((j / B) ** 1.5, i / A, w); for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const k = n + i * (B + 1) + j; idx.push(k, k + 1, k + B + 2, k, k + B + 2, k + B + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uM: U.uM, uLin: U.uLin, uR: { value: 46 } }, vertexShader: `uniform float uM,uR;varying vec3 o,p;
    void main(){float r=position.x*uR,f=position.y*3.14159265,q=max(uM*uM-1.,1e-4),c=sqrt(q);float x=position.z<.5?5.2+.62*pow(q,-.6667)-(sqrt(r*r+36.)-6.)*c:-9.5-(sqrt(r*r+9.)-3.)*c;p=vec3(x,r*sin(f),r*cos(f));o=vec3(r,f,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `uniform float uM,uLin,uR;varying vec3 o,p;
    void main(){float r=o.x,h=uR/7.667,w=fwidth(r),u=fwidth(o.y),a=abs(fract(r/h-.5)-.5)*h/w,b=abs(fract(o.y/.2617994)-.5)*.2617994/u;
      float k=max((1.-smoothstep(.5,1.5,a))*smoothstep(3.,1.2,w*6./h),(1.-smoothstep(.4,1.4,b))*.6*smoothstep(.13,.05,u)*smoothstep(.1,.3,r/uR))*smoothstep(2.,6.,r);
      float s=pow(1.-abs(normalize(p-cameraPosition).x),4.);float al=(.024+.5*k+.16*s)*smoothstep(3.,11.,r)*(1.-smoothstep(.43*uR,.98*uR,r))*(o.z<.5?smoothstep(1.004,1.008,uM):smoothstep(1.0005,1.003,uM))*uLin;
      gl_FragColor=vec4(o.z<.5?vec3(1.35,.07,.24):vec3(.34,.20,1.5),al);}` });
  const n = new THREE.Mesh(g, m); n.frustumCulled = false; n.renderOrder = 6; return n; })();
// Umgebung für Spiegelungen im Lack: Himmel, Berge und ein ruhiger, heller Boden
export function umgebung(ren) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: U, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: HIMMEL + `varying vec3 d;void main(){vec3 r=normalize(d);vec3 c;if(r.y>0.)c=min(himmel(r,false),vec3(3.));else{float f=fbm(r.xz/max(-r.y,.02)*.6);c=vec3(.392,.284,.180)*(.8+.4*f)*(vec3(1.,.93,.82)*${(SK * .485).toFixed(3)}+vec3(.36,.42,.50));c=mix(c,vec3(.70,.65,.58),exp(r.y*16.)*.6);}gl_FragColor=vec4(c,1.);}` });
  const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), m));
  const p = new THREE.PMREMGenerator(ren), r = p.fromScene(s, 0, .1, 100).texture; m.dispose(); return r;
}
