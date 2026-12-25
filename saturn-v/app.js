// Start der Saturn V (Apollo 11) von Rampe 39A: Ablauf, Darstellung und Bedienung.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {flame} from './physik.js';
import {bahn, HOCH, ZEIT0, ZEIT1} from './zeit.js';
import {Ton} from './ton.js';
import {Film} from './film.js';
import {Rauch, MARSCH, VOLQ, FILM_T0} from './rauch.js';
import {GY, SUN, FOG, U, SKY, MT, einbau, himmel, gelaende} from './welt.js';

const $ = i => document.getElementById(i), V3 = THREE.Vector3;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const rnd = (a = 1, b) => b === undefined ? (Math.random() * 2 - 1) * a : a + Math.random() * (b - a);
const phone = matchMedia('(pointer:coarse)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const DECK = {x0: -35.05, x1: 13.72, z: 20.57, loch: 6.86};
const STAND = {"apollo.glb": "e8d77274", "saturn.jpg": "49f92064", "karte_nah.jpg": "3a91b76e", "karte_fern.jpg": "7f70f47c", "karte_wasser.jpg": "07b44ad7", "rauch.mp4": "e02679ad", "rauch_a.jpg": "11192405", "rauch_b.jpg": "0a81964d", "rauch_alpha.jpg": "63d3bce3"};
const DATEI = n => new URL(n + '?v=' + STAND[n], import.meta.url).href;      // alle Daten liegen neben diesem Skript
// Die Wege nach draußen (Impressum, Datenschutz, Logo) stehen auf der Startansicht
{ const z = document.querySelector('.npm-zeile'), f = document.querySelector('.npm-fuss'); if (z) $('intro').prepend(z); if (f) $('intro').append(f); }

// Ohne WebGL 2 kann die Seite nichts zeigen: dann eine klare Meldung statt eines endlosen „Lädt …“
{ const probe = document.createElement('canvas').getContext('webgl2');
  if (!probe) { const g = $('go'); g.textContent = 'Dieses Gerät kann die 3D-Ansicht nicht zeigen (WebGL 2 fehlt).'; g.style.cssText += ';white-space:normal;text-align:left;line-height:1.3;padding:12px 20px;height:auto;max-width:100%'; throw new Error('WebGL 2 fehlt'); }
  const weg = probe.getExtension('WEBGL_lose_context'); if (weg) weg.loseContext(); }

// ---- Renderer, Szene, Licht ----
const ren = new THREE.WebGLRenderer({canvas: $('gl'), antialias: false, powerPreference: 'high-performance'});
ren.toneMapping = THREE.NoToneMapping; ren.outputColorSpace = THREE.LinearSRGBColorSpace; ren.autoClear = false;
ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.shadowMap.autoUpdate = false;
if (phone) {
  const c = THREE.ShaderChunk.shadowmap_pars_fragment, i = c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'), j = c.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )');
  if (i > 0 && j > i) THREE.ShaderChunk.shadowmap_pars_fragment = c.slice(0, i) + `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
   vec2 texelSize = vec2( 1.0 ) / shadowMapSize; vec2 uv = shadowCoord.xy; vec2 f = fract( uv * shadowMapSize + 0.5 ); uv -= f * texelSize;
   shadow = mix( mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( texelSize.x, 0.0 ), shadowCoord.z ), f.x ),
    mix( texture2DCompare( shadowMap, uv + vec2( 0.0, texelSize.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ), f.x ), f.y );
  ` + c.slice(j);
}
// Güte: dpr Auflösung, vs Auflösung des Rauchs, vst Schritte durch den Rauch, steps Schritte im Abgasstrahl, cap Rauchballen,
// aa Kantenglättung (Abtastwerte je Bildpunkt), sch Schattentakt (jedes wievielte Bild die Schatten neu gerechnet werden)
const Q = {dpr: Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75), fx: .5, steps: phone ? 22 : 32, cap: phone ? 700 : 1200, vs: phone ? .4 : .5, vst: phone ? 56 : 96, aa: 4, sch: phone ? 2 : 1};
const scene = new THREE.Scene(), fxS = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .4, 40000);
scene.fog = new THREE.FogExp2(FOG, .000085);
const fq = {value: 7.2e-9};            // Quadrat der Trübung, für die eigenen Shader
const SUNC = new THREE.Color(1, .93, .82), sun = new THREE.DirectionalLight(SUNC, 4.2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .12;
Object.assign(sun.shadow.camera, {left: -115, right: 115, top: 112, bottom: -112, near: 10, far: 720});
sun.position.copy(SUN).multiplyScalar(320).add(new V3(-8, 28, 0)); sun.target.position.set(-8, 28, 0); scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(new THREE.Color(.55, .72, 1), new THREE.Color(.34, .31, .24), .35); scene.add(hemi);
const feuer = [0, 1, 2].map(() => { const l = new THREE.PointLight(new THREE.Color(1, .43, .12), 0, 0, 1.3); scene.add(l); return l; });
const skyB = himmel(scene);
gelaende(scene);

// ---- Render-Ziele und Nachbearbeitung ----
const gU = {dep: {value: null}, res: {value: new THREE.Vector2()}, nf: {value: new THREE.Vector2()}};
const HF = THREE.HalfFloatType, rt = (o = {}) => new THREE.WebGLRenderTarget(4, 4, {type: HF, depthBuffer: false, ...o});
const R0 = rt({depthBuffer: true, samples: 4}); R0.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
const VR = rt({count: 2}), R1 = rt(), B1 = rt(), B2 = rt(), C1 = rt(), C2 = rt();
const fsC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsM = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), fsS = new THREE.Scene();
fsM.frustumCulled = false; fsS.add(fsM);
const VS = 'varying vec2 u;varying vec2 u0;void main(){u=uv;u0=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fs = (f, u) => new THREE.ShaderMaterial({depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: (f.includes('u=u0') ? 'varying vec2 u0;' : 'varying vec2 u;') + f, uniforms: u});
// Helle Stellen herausziehen, weichzeichnen (Überstrahlung)
const mDown = fs(`uniform sampler2D a,b;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=u+px*vec2(float(i&1)-.5,float(i>>1)-.5);vec4 f=texture2D(b,o);s+=min(texture2D(a,o).rgb*(1.-f.a)+f.rgb,vec3(24.));}s*=.25;float l=max(s.r,max(s.g,s.b));gl_FragColor=vec4(s*smoothstep(th,th*2.5,l),1.);}`, {a: {}, b: {}, px: {value: new THREE.Vector2()}, th: {value: 1.6}});
const mBlur = fs(`uniform sampler2D a;uniform vec2 d;void main(){vec3 s=texture2D(a,u).rgb*.227;s+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.316;s+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}`, {a: {}, d: {value: new THREE.Vector2()}});
// Endbild: Druckwellen und Hitzeflimmern verzerren das Bild (Wellen nur, wo sie gröber als das Bildraster sind), Kamerazittern, Bewegungsunschärfe, Belichtung, Filmkorn
const mOut = fs(`uniform sampler2D a,b,c,e;uniform float ex,t,bl;vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
 uniform sampler2D dp;uniform vec2 rf,nf,mv;uniform float A,wv,wt;uniform vec3 sr,cp,cr,cu,cf;uniform highp sampler3D noi;float ld(vec2 q){float z=texture2D(dp,q).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
 void main(){vec2 u=u0;float zq=ld(u);vec3 ray=cf+cr*(u.x*2.-1.)+cu*(u.y*2.-1.);vec3 wp=cp+ray*min(zq,900.)-sr;float r=length(wp);
 float ph=(r-340.*wt)/17.,en=texture(noi,vec3((r-340.*wt)*.0045,wp.x*.0012,wp.z*.0012)).r;float fade=wv*exp(-r/260.)*smoothstep(6.,40.,r)*(1.-smoothstep(500.,850.,zq))*(1.-smoothstep(.04,.12,fwidth(r)/17.));float sw=sin(6.2832*ph)*(.35+1.4*en);
 u+=vec2(cr.x*wp.x+cr.z*wp.z,wp.y)/max(r,1.)*sw*fade*.0035;
 vec2 hz=vec2(texture(noi,vec3(u*vec2(1.25,.9),wt*1.3)).r,texture(noi,vec3(u*vec2(1.25,.9)+3.,wt*1.5)).g)-.5;u+=hz*.0050*wv*(1.-smoothstep(30.,150.,r));
 u.x+=A*(sin(u.y*23.+wt*171.)*.0017+sin(u.y*61.-wt*233.)*.0008);u.y+=A*sin(u.y*37.+wt*197.)*.0010;
 float z0=ld(u);vec2 gg=u*rf-.5,i=floor(gg),k=gg-i;vec4 f=vec4(0.);float ws=0.;for(int n=0;n<4;n++){vec2 o=vec2(float(n&1),float(n>>1)),q=(i+o+.5)/rf;float w=((o.x>.5?k.x:1.-k.x)*(o.y>.5?k.y:1.-k.y)+.02)/(1.+40.*max(0.,abs(ld(q)-z0)/z0-.1));f+=texture2D(b,q)*w;ws+=w;}f/=ws;
 vec3 c0=texture2D(a,u).rgb*(1.-f.a)+f.rgb;float ml=length(mv);if(ml>.0012){vec3 sm=c0;for(int n=1;n<7;n++){vec2 q=u+mv*((float(n)-3.5)/6.);vec4 h=texture2D(b,q);sm+=texture2D(a,q).rgb*(1.-h.a)+h.rgb;}c0=sm/7.;}
 c0*=1.+sw*fade*.12;c0+=(texture2D(c,u).rgb*.09+texture2D(e,u).rgb*.12)*bl;vec2 q=u-.5;c0*=ex*(1.-.55*dot(q,q));vec3 o=pow(aces(c0),vec3(1./2.2));
 float g=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(o+(g-.5)*.022,1.);}`,
 {a: {}, b: {}, c: {}, e: {}, ex: {value: 1}, t: {value: 0}, bl: {value: 1}, dp: {}, rf: gU.res, nf: gU.nf, noi: U.noi, mv: {value: new THREE.Vector2()}, A: {value: 0}, wv: {value: 0}, wt: {value: 0}, sr: {value: new V3()}, cp: {value: new V3()}, cr: {value: new V3()}, cu: {value: new V3()}, cf: {value: new V3()}});
let W = 1, Hh = 1;
function size() {
  W = innerWidth; Hh = innerHeight; ren.setPixelRatio(Q.dpr); ren.setSize(W, Hh, false);
  if (R0.samples !== Q.aa) { R0.samples = Q.aa; R0.dispose(); }
  const w = W * Q.dpr | 0, h = Hh * Q.dpr | 0;
  R0.setSize(w, h); R1.setSize(Math.max(2, w * Q.fx | 0), Math.max(2, h * Q.fx | 0)); VR.setSize(Math.max(2, w * Q.vs | 0), Math.max(2, h * Q.vs | 0));
  for (const [a, k] of [[B1, 6], [B2, 6], [C1, 24], [C2, 24]]) a.setSize(Math.max(2, w / k | 0), Math.max(2, h / k | 0));
  cam.aspect = W / Hh;
}
addEventListener('resize', size);
const PRE = {transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation};

// ---- Rauch am Boden: Strömungssimulation als Volumen ----
const RA = new Rauch(ren), v3 = () => ({value: new V3()});
let film = null;
U.vol.value = RA.tex;
const rU = {dp: {value: null}, nf: gU.nf, cp: v3(), cr: v3(), cu: v3(), cf: v3(), sun: {value: SUN}, pp: v3(), pn: v3(), fogc: {value: FOG}, fq, fp: v3(), vol: {value: RA.tex}, bn: {value: RA.noise},
  zo: {value: 1}, T: {value: 0}, steps: {value: Q.vst}, jit: {value: 0}, fi: {value: 0}, aus: {value: 1}, dr: {value: 0}};
const mVol = new THREE.ShaderMaterial({glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: MARSCH, uniforms: rU});
// Auflegen der niedriger aufgelösten Rauchlagen: kantenbewusst, Ränder nachgeschärft
const mLay = fs(`uniform sampler2D a,dp;uniform vec2 rs,nf;float ld(vec2 q){float z=texture2D(dp,q).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
 void main(){float z0=ld(u);vec4 s=vec4(0.);float ws=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y)),q=u+o/rs;float w=(1.-.5*abs(o.x))*(1.-.5*abs(o.y))/(1.+40.*max(0.,abs(ld(q)-z0)/z0-.1));s+=texture2D(a,q)*w;ws+=w;}
 s/=ws;float A=s.a,B=mix(A,smoothstep(.06,.94,A),.12);gl_FragColor=s*(A>1e-4?B/A:0.);}`, {a: {}, dp: {}, rs: {value: new THREE.Vector2()}, nf: gU.nf});
Object.assign(mLay, PRE);

// ---- Abgasstrahl der fünf F-1: Durchlaufen eines Zylinders im Raketensystem ----
const GEOM = `uniform sampler2D dep;uniform vec2 res;uniform vec2 nf;float scD(){float z=texture2D(dep,gl_FragCoord.xy/res).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}`;
const pU = {...gU, noi: U.noi, t: {value: 0}, L: {value: 10}, pw: {value: [0, 0, 0, 0, 0]}, mp: {value: 0}, hy: {value: 0}, cl: {value: new V3()}, steps: {value: Q.steps}, fwd: {value: new V3()}, rb: {value: 12}};
const plume = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1).translate(0, -.5, 0), new THREE.ShaderMaterial({...PRE, side: THREE.BackSide, uniforms: pU,
  vertexShader: 'varying vec3 lp;varying vec3 vw;void main(){lp=position;vec4 q=modelMatrix*vec4(position,1.);vw=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader: `precision highp sampler3D;${GEOM}varying vec3 lp;varying vec3 vw;uniform sampler3D noi;uniform float t,L,mp,hy,rb;uniform float pw[5];uniform vec3 cl,fwd;uniform float steps;
 float jet(vec2 q,float s){float w=1.72+.13*s,d=1e3;d=min(d,length(q)-w+(1.-pw[0])*4.);const float k=3.267;d=min(d,length(q-vec2(k,-k))-w+(1.-pw[1])*4.);d=min(d,length(q-vec2(-k,-k))-w+(1.-pw[2])*4.);d=min(d,length(q-vec2(-k,k))-w+(1.-pw[3])*4.);d=min(d,length(q-vec2(k,k))-w+(1.-pw[4])*4.);return d;}
 float sat(float x){return clamp(x,0.,1.);}
 void main(){vec3 lpp=vec3(lp.x*rb,lp.y*L,lp.z*rb);vec3 rd=lpp-cl;float tl=length(rd);rd/=tl;
 // Eintritt in den Zylinder
 float A=dot(rd.xz,rd.xz),B=dot(cl.xz,rd.xz),C=dot(cl.xz,cl.xz)-rb*rb,D=B*B-A*C;float t0=0.;if(D>0.&&A>1e-6&&C>0.)t0=max(t0,(-B-sqrt(D))/A);if(cl.y>0.&&rd.y<0.)t0=max(t0,-cl.y/rd.y);if(cl.y<-L&&rd.y>0.)t0=max(t0,(-L-cl.y)/rd.y);
 float zf=dot(normalize(vw-cameraPosition),fwd);float t1=min(tl,scD()/zf);if(t1<=t0)discard;
 float dt=(t1-t0)/steps,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))+t*7.13));vec3 acc=vec3(0.);float tr=1.;
 for(float i=0.;i<steps;i++){vec3 p=cl+rd*(t0+(i+j)*dt);float s=-p.y,wy=p.y+hy;if(wy<0.&&max(abs(p.x),abs(p.z))>6.8)continue;
  float w=smoothstep(3.,16.,s),dj=jet(p.xz,s),R=(6.1+.050*s*(1.-.25*s/L))*mix(.4,1.,mp),dm=length(p.xz)-R;
  float amp=mix(.25,.42*R,smoothstep(1.,45.,s)),d0=mix(dj,dm,w);if(d0-.84*amp>=.35)continue;      // sicher außerhalb des Strahls: das Rauschen gar nicht erst lesen
  vec3 q=vec3(p.x*.050,(s-t*150.)*.0115,p.z*.050);vec2 n=texture(noi,q).rg;float n2=texture(noi,vec3(p.x*.16,(s-t*190.)*.035,p.z*.16)).g;float nn=n.x*.65+n2*.35;
  float d=d0+(nn-.42)*amp*2.;
  float in_=1.-smoothstep(-.9-.10*R*w,.35,d);if(in_<=0.)continue;
  float tail=1.-smoothstep(.30*L,L,s*(.75+.6*n.y));float hot=smoothstep(.2,4.2,s+n2*1.2-.5);   // dunkler, fetter Abgasfilm direkt unter der Düse
  float core=sat(-d/(.55*R));
  vec3 e=mix(vec3(1.,.19,.02),vec3(1.,.46,.11),clamp(core*1.5+.25*n2,0.,1.));e=mix(e,vec3(1.,.72,.38),smoothstep(.75,1.,core)*(1.-smoothstep(10.,.5*L,s)));
  float E=mix(.10,1.,hot)*mix(.10,1.,tail)*(9.+27.*core)*(.25+1.5*nn);float sg=in_*mix(.55,.20,smoothstep(5.,70.,s))*tail*mix(.6,1.,hot);
  float a=1.-exp(-sg*dt);acc+=tr*a*e*E;tr*=1.-a;if(tr<.02)break;}
 gl_FragColor=vec4(acc*mp,(1.-tr)*min(1.,mp*2.));}`}));
plume.frustumCulled = false; plume.renderOrder = 1; fxS.add(plume);

// ---- Einzelne Rauch- und Dampfballen (Reifschleier, Entlüftung, Zündschlag): Bilder mit aus sechs Richtungen gebackenem Licht ----
const MAXP = 1400, P = [];
for (let i = 0; i < MAXP; i++) P.push({on: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1, g: 0, smax: 9, a: 0, L: 1, r: 0, vr: 0, k: 0, h: 0, hc: 1, c: 1, o: 1, d: 0, dr: .3, b: 0, deck: 0});
const mkG = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  for (const n of ['iA', 'iB']) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 4), 4).setUsage(THREE.DynamicDrawUsage));
  g.instanceCount = 0; return g;
};
const sU = {...gU, noi: U.noi, vol: U.vol, vk: U.vk, t: pU.t, fi2: {value: 0}, sA: {value: null}, sB: {value: null}, sL: {value: null}, sun: {value: SUN}, fp: {value: new V3()}, fi: {value: 0}, fogc: {value: FOG}, fq};
const sM = new THREE.ShaderMaterial({...PRE, uniforms: sU, vertexShader: `attribute vec4 iA,iB;varying vec3 wq;varying vec2 sh;uniform float fi2;varying vec2 uvv,qq;varying vec4 B;varying float tc,vz,sz;varying vec3 l1,l2,f1,f2;uniform vec3 sun,fp;uniform float fi;uniform highp sampler3D vol;uniform vec2 vk;${VOLQ}
 void ax(vec3 w,mat3 b,out vec3 p,out vec3 m){vec3 l=vec3(dot(w,b[0]),dot(w,b[1]),-dot(w,b[2]));vec3 q=l*l;p=q*step(0.,l);m=q*step(l,vec3(0.));}
 void main(){vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),f=cross(r,u);float kk=floor(iB.y),c=cos(iB.x),s=sin(iB.x);vec3 R=r*c+u*s,Uu=u*c-r*s;mat3 b=mat3(R,Uu,f);
 vec3 w=iA.xyz+(R*position.x+Uu*position.y)*iA.w;vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;vz=-v.z;sz=iA.w;ax(sun,b,l1,l2);vec3 d=fp-iA.xyz;float dd=length(d);ax(d/max(dd,.1),b,f1,f2);float g=fi/(1.+pow(dd/28.,1.7));f1=(f1+.12)*g;f2=(f2+.12)*g;
 vec3 q=volq(iA.xyz);float S=vk.x*volin(q)>.5?textureLod(vol,q,1.).b:1.;sh=vec2(S,.5+.5*S);wq=w;
 qq=position.xy;uvv=(vec2(mod(kk,4.),1.-floor(kk/4.))+(position.xy*.49+.5))*vec2(.25,.5);B=iB;tc=fract(iB.y)*1.25;}`,
  fragmentShader: `${GEOM}varying vec2 uvv,qq;varying vec4 B;varying float tc,vz,sz;varying vec3 l1,l2,f1,f2;uniform sampler2D sA,sB,sL;uniform vec3 fogc;uniform float fq;varying vec3 wq;varying vec2 sh;uniform highp sampler3D noi;uniform float t;
 void main(){float a=texture2D(sL,uvv).r,a0=a;if(a0<=.04||dot(qq,qq)>=1.)discard;      // durchsichtiger Rand: nichts weiter rechnen
 float zf=clamp((scD()-vz)/(sz*.35),0.,1.)*clamp((vz-2.)/(sz*.9+11.),0.,1.);if(zf<=0.)discard;      // hinter der Szene oder direkt vor der Kamera
 vec3 nq=wq*.030+vec3(B.y*.13,-t*.05,B.x*.1);float n1=texture(noi,nq).r,n2=texture(noi,wq*.105+vec3(t*.06,B.y*.3,-t*.09)).g,nn=n1*.6+n2*.4;{float x=a-(nn-.42)*1.25*(1.-a*.88),k=smoothstep(.0,.85,x);a=max(k*k*(1.5-.5*k),.30*a0*a0);}if(tc>.995)a=a0*a0*a0*smoothstep(.22,.72,nn);a*=smoothstep(.04,.42,a0)*B.z*(1.-smoothstep(.55,1.,length(qq)))*zf;if(a<.004)discard;vec3 A=texture2D(sA,uvv).rgb,C=texture2D(sB,uvv).rgb;
 float s=dot(A,l1)+dot(C,l2),amb=dot(A+C,vec3(.12))+.30*A.g+.12*C.g;vec3 alb=mix(vec3(.17,.13,.10),vec3(.93,.93,.92),min(tc,1.));
 float cv=.30+1.4*nn;vec3 c=alb*(s*sh.x*cv*vec3(3.9,3.4,2.8)+amb*sh.y*cv*vec3(.40,.47,.60)+(dot(A,f1)+dot(C,f2))*vec3(1.,.29,.055));
 float h=B.w;if(h>0.){float k=h*(.15+.75*a+.85*(nn-.35)*1.6);k=max(k,0.);c+=mix(vec3(1.,.16,.02),vec3(1.,.40,.08),clamp(k*1.1-.25,0.,1.))*k*k*17.;}
 c=mix(c,fogc,1.-exp(-vz*vz*fq));gl_FragColor=vec4(c*a,a);}`});
const sF = new THREE.Mesh(mkG(), sM), sN = new THREE.Mesh(mkG(), sM);
sF.renderOrder = 0; sN.renderOrder = 2;
for (const m of [sF, sN]) { m.frustumCulled = false; fxS.add(m); }
let pi = 0;
function emit(o) {
  let p = P[pi];
  for (let j = 0; j < 60 && p.on; j++) { pi = (pi + 1) % Q.cap; p = P[pi]; }
  pi = (pi + 1) % Q.cap;
  Object.assign(p, {on: 1, a: 0, r: rnd(3.14), vr: rnd(.25), k: Math.random() * 8 | 0, h: 0, hc: 1, c: 1, o: 1, dr: .35, b: 1, deck: 0}, o);
}

// ---- Eis ----
// 1) Feiner Schauer: tausende dünne Plättchen und Reifflocken. Ihre Bahn (Schwerkraft, Luftwiderstand, Taumeln) rechnet die Grafikkarte aus Startort und -zeit.
const FN = phone ? 3500 : 6500;
const fkG = new THREE.InstancedBufferGeometry();
fkG.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); fkG.setIndex([0, 1, 2, 0, 2, 3]);
const FK = {};
for (const n of ['a0', 'a1', 'a2']) { FK[n] = new THREE.InstancedBufferAttribute(new Float32Array(FN * 4), 4).setUsage(THREE.DynamicDrawUsage); fkG.setAttribute(n, FK[n]); }
fkG.instanceCount = FN;
const fkU = {t: {value: -20}, pxk: {value: .001}, rp: v3(), sun: {value: SUN}, fp: sU.fp, fi: sU.fi, fogc: {value: FOG}, fq, vol: U.vol, vk: U.vk, thr: {value: 0}};
const flocken = new THREE.Mesh(fkG, new THREE.ShaderMaterial({side: THREE.DoubleSide, uniforms: fkU,
  vertexShader: `attribute vec4 a0,a1,a2;uniform float t,pxk,thr;uniform vec3 rp;varying vec2 q;varying float sd,fd;varying vec3 nn,wp;
 vec3 dreh(vec3 v,vec3 A,float c,float s){return v*c+cross(A,v)*s+A*dot(A,v)*(1.-c);}
 void main(){float tau=t-a0.w;gl_Position=vec4(2.,2.,2.,1.);if(tau<0.||tau>8.||a1.w<=0.)return;
  float k=mix(.95,.45,clamp(a1.w*4.,0.,1.));vec3 vt=vec3(-.8,-9.81/k,.8);float e=exp(-k*tau);vec3 c=a0.xyz+vt*tau+(a1.xyz-vt)*(1.-e)/k;
  // auf dem Deck bleibt nichts liegen, im Abgasstrahl verdampft das Eis
  if(c.y<.06&&c.y>-4.&&c.x>${DECK.x0.toFixed(2)}&&c.x<${DECK.x1.toFixed(2)}&&abs(c.z)<${DECK.z.toFixed(2)}&&max(abs(c.x),abs(c.z))>${DECK.loch.toFixed(2)})return;
  if(c.y<-26.5||(thr>.3&&c.y<rp.y+1.5&&length(c.xz-rp.xz)<7.5))return;
  float th=a2.w*6.283+a2.z*tau;vec3 A=vec3(sin(a2.x)*cos(a2.y),cos(a2.x),sin(a2.x)*sin(a2.y)),u0=normalize(cross(A,vec3(.31,.77,.55))),v0=normalize(cross(A,u0)+A*.7);
  float cs=cos(th),sn=sin(th);vec3 Uu=dreh(u0,A,cs,sn),Vv=dreh(v0,A,cs,sn);nn=normalize(cross(Uu,Vv));
  vec4 mv=viewMatrix*vec4(c,1.);if(-mv.z<4.)return;float px=-mv.z*pxk,s=a1.w,s2=max(s,px*.8);fd=s*s/(s2*s2);
  vec3 w=c+(Uu*position.x+Vv*position.y*.8)*s2;wp=w;q=position.xy;sd=a2.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader: `varying vec2 q;varying float sd,fd;varying vec3 nn,wp;uniform vec3 sun,fp,fogc;uniform float fi,fq;uniform highp sampler3D vol;uniform vec2 vk;${VOLQ}
 void main(){for(int i=0;i<5;i++){float f=float(i),w=f*1.2566+.9*fract(sd*(17.3+f*7.1));if(dot(q,vec2(cos(w),sin(w)))>.34+.42*fract(sd*(31.7+f*13.3)))discard;}if(fract(sd*57.31)>fd*1.3+.04)discard;
  vec3 N=normalize(nn),v=cameraPosition-wp;float d=length(v);v/=d;if(dot(N,v)<0.)N=-N;
  vec3 c=volq(wp);float S=vk.x*volin(c)>.5?textureLod(vol,c,1.).b:1.;
  float df=length(wp-fp);vec3 col=vec3(.84,.91,.97)*(vec3(4.2,3.9,3.4)*(.28+.72*abs(dot(N,sun)))*S+vec3(.45,.55,.72)+fi/(1.+df*df/500.)*vec3(1.,.32,.07)*.6)*.30+vec3(1.,.95,.86)*pow(max(dot(N,normalize(sun+v)),0.),160.)*9.*S;
  gl_FragColor=vec4(mix(col,fogc,1.-exp(-d*d*fq)),1.);}`}));
flocken.frustumCulled = false; scene.add(flocken);
let fkI = 0, fkLo = FN, fkHi = -1;
const iv = new V3(), ip = new V3();
function flocke(a, z, gross) {
  const j = fkI, r = z > 73 ? 3.38 : 5.12, sp = rnd(.3, 2.6), A0 = FK.a0.array, A1 = FK.a1.array, A2 = FK.a2.array;
  fkI = (fkI + 1) % FN;
  ip.set(r * Math.cos(a), z, r * Math.sin(a)).applyEuler(rocket.rotation).add(rocket.position);
  A0[4 * j] = ip.x; A0[4 * j + 1] = ip.y; A0[4 * j + 2] = ip.z; A0[4 * j + 3] = F.t;
  A1[4 * j] = Math.cos(a) * sp + rnd(.6); A1[4 * j + 1] = F.v + rnd(-1.5, .4); A1[4 * j + 2] = Math.sin(a) * sp + rnd(.6); A1[4 * j + 3] = gross ? rnd(.07, .16) : .028 + .17 * Math.random() ** 2.2;
  A2[4 * j] = Math.random() * 3.14; A2[4 * j + 1] = Math.random() * 6.28; A2[4 * j + 2] = rnd(3, 15) * (Math.random() < .5 ? -1 : 1); A2[4 * j + 3] = Math.random();
  fkLo = Math.min(fkLo, j); fkHi = Math.max(fkHi, j);
}
function flockenLeer() { const a = FK.a0.array; for (let i = 0; i < FN; i++) a[4 * i + 3] = -1e9; fkLo = 0; fkHi = FN - 1; fkI = 0; }
function flockenHoch() {
  if (fkHi < fkLo) return;
  for (const n of ['a0', 'a1', 'a2']) { const at = FK[n]; at.clearUpdateRanges(); at.addUpdateRange(fkLo * 4, (fkHi - fkLo + 1) * 4); at.needsUpdate = true; }
  fkLo = FN; fkHi = -1;
}

// 2) Schollen: drei zufällig gezackte Formen, jede beim Fallen eigens verzerrt; sie brechen in der Luft und zersplittern auf dem Deck
const IC = phone ? 900 : 1500;
const scholle = () => {
  const n = 9 + (Math.random() * 5 | 0);
  const h = new THREE.Shape(Array.from({length: n}, (_, i) => { const a = (i + rnd(.36)) / n * 6.2832, r = .40 + .17 * Math.random(); return new THREE.Vector2(Math.cos(a) * r * 1.25, Math.sin(a) * r); }));
  const g = new THREE.ExtrudeGeometry(h, {depth: .1, bevelEnabled: true, bevelThickness: .03, bevelSize: .045, bevelSegments: 1, steps: 1}).translate(0, 0, -.05), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) * (.55 + .9 * Math.abs(Math.sin(x * 5.1 + y * 3.3))) + .06 * Math.sin(x * 4 + y * 2.6)); }
  g.computeVertexNormals(); return g;
};
const iceM = einbau(new THREE.MeshStandardMaterial({color: 0xe9f2f8, roughness: .38, emissive: 0x1c2830, envMapIntensity: 1.2, flatShading: true}), {buckel: '.9',
  // Reif auf der Außenseite, klares bläuliches Eis an den Bruchflächen, jede Scholle anders gemasert
  farbe: `{vec3 q=lP*1.3+wP.yzx*.013;float n=texture(noi,q).r,m=texture(noi,q*3.1).g;const float E=.02;uG=(vec3(texture(noi,q+vec3(E,0.,0.)).r,texture(noi,q+vec3(0.,E,0.)).r,texture(noi,q+vec3(0.,0.,E)).r)-n)*(.10/E);vec3 klar=vec3(.56,.70,.80);diffuseColor.rgb=mix(klar,diffuseColor.rgb*(.88+.18*m),smoothstep(.16,.46,n+.4*step(.02,lP.z)));uR=.22*n;}`});
const iceV = [0, 1, 2].map(() => { const m = new THREE.InstancedMesh(scholle(), iceM, Math.ceil(IC / 3)); m.frustumCulled = false; m.castShadow = true; scene.add(m); return m; });
const I = [];
for (let i = 0; i < IC; i++) I.push({on: 0, p: new V3(), v: new V3(), r: new THREE.Euler(), w: new V3(), s: 1, ex: 1, ey: 1, br: 9, b: 0});
let ii = 0;

// 3) Eiskruste: durchgehende Schicht mit schwankender Dicke auf den kalten Tanks (Sauerstoff der 1. Stufe, 2. und 3. Stufe).
// Zufällige, verbogene Bruchzellen sehr verschiedener Größe legen fest, wann welche Scholle abgeht.
const crust = new THREE.Group(), CELL = [];
U.it = {value: -20}; U.cr = {value: 0};
for (const [z0, z1, r, n] of [[25.0, 38.9, 5.06, 95], [47.9, 63.5, 5.06, 105], [75.0, 82.9, 3.33, 48]]) {
  const Sx = [], w = 6.2832 * r, H = z1 - z0;
  for (let i = 0; i < n; i++) {
    const big = Math.random() < .22, c = Math.random() < .45 && Sx.length ? Sx[Math.random() * Sx.length | 0] : null;
    const x = c ? (c.x + rnd(1.7) + w) % w : Math.random() * w, y = c ? cl(c.y + rnd(1.7), 0, H) : Math.random() * H, an = x / r, z = z0 + y, f = .5 + .5 * Math.sin(an * 2 + z * .21) * Math.cos(an * 3 - z * .13);
    Sx.push({x, y, k: big ? rnd(.7, 1.9) : rnd(0, .5), T: cl(-6.0 + f * 4.6 + Math.random() ** 1.7 * 4.4, -6.1, 3.8), n: 0, a: an, z, r, st: 0});
  }
  const X = phone ? 320 : 448, Y = phone ? 160 : 224, d = new Uint8Array(X * Y * 4), q = Array.from({length: 8}, () => rnd(3.1));
  const wr = (u, v, s) => .55 * Math.sin(u * 1.3 + q[s] + 1.1 * Math.sin(v * 1.7 + q[s + 1])) + .28 * Math.sin(v * 3.1 + q[s + 2] + 1.4 * Math.sin(u * 2.7 + q[s + 3])) + .13 * Math.sin(u * 7.3 + v * 5.9 + q[s]);
  for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) {
    const u0 = i / X * w, v0 = j / Y * H, e = Math.min(1, Math.min(u0, w - u0) / 1.5), u = u0 + wr(u0, v0, 0) * .75 * e, v = v0 + wr(v0, u0, 4) * .75 * e;
    let a = 9e9, b = 9e9, m = 0;
    for (let c = 0; c < n; c++) { const s = Sx[c]; let x = Math.abs(u - s.x); if (x > w / 2) x = w - x; const y = v - s.y, D = Math.sqrt(x * x * .8 + y * y * 1.15) - s.k; if (D < a) { b = a; a = D; m = c; } else if (D < b) b = D; }
    const o = 4 * (i + X * j);
    d[o] = (Sx[m].T + 6.5) / 11 * 255; d[o + 1] = Math.min(255, (b - a) * 200); d[o + 2] = (m * 67) % 256; d[o + 3] = 255; Sx[m].n++;
  }
  for (const s of Sx) { s.s = Math.sqrt(s.n / (X * Y) * w * H); if (s.n) CELL.push(s); }
  const t = new THREE.DataTexture(d, X, Y, THREE.RGBAFormat); t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true;
  const g = new THREE.CylinderGeometry(r, r, H, phone ? 120 : 180, phone ? 40 : 64, true).translate(0, (z0 + z1) / 2, 0), p = g.attributes.position, uv = g.attributes.uv, nm = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const an = uv.getX(i) * 6.283185; p.setX(i, Math.cos(an) * r); p.setZ(i, -Math.sin(an) * r); nm.setXYZ(i, Math.cos(an), 0, -Math.sin(an)); }
  const uni = 'uniform sampler2D ct;uniform float it,cr;uniform vec2 zr;';
  const dick = `float thick(vec3 p){float a=texture(noi,p*vec3(.085,.06,.085)).r,b=texture(noi,p*vec3(.33,.24,.33)+.3).g,s=texture(noi,vec3(p.x*.30,p.y*.028,p.z*.30)).g,c=texture(noi,p*1.1).r;float e=(p.y-zr.x)/(zr.y-zr.x);float w=(texture(noi,vec3(p.x*.5,.2,p.z*.5)).r-.5);
   return (a-.5)*1.5+(b-.5)*.75+(s-.5)*1.15+(c-.5)*.28+.66+.20*(1.-smoothstep(.0,.35,e))-1.3*smoothstep(.93+w*.16,1.02,e)-1.3*(1.-smoothstep(-.01,.055+w*.10,e));}`;
  const relief = 'float relief(vec3 p){return (texture(noi,p*vec3(.33,.24,.33)+.3).g*.75+texture(noi,vec3(p.x*.30,p.y*.028,p.z*.30)).g*1.15+texture(noi,p*1.1).r*.34)*.17+texture(noi,p*2.7).g*.018;}';
  const m = einbau(new THREE.MeshStandardMaterial({color: 0xffffff, roughness: .62, transparent: true, envMapIntensity: .8, side: THREE.DoubleSide}), {
    kruste: CELL.length, uni: {it: U.it, cr: U.cr, ct: {value: t}, zr: {value: new THREE.Vector2(z0, z1)}},
    vdecl: 'varying vec2 cU;uniform highp sampler3D noi;' + uni + dick, decl: 'varying vec2 cU;' + uni + dick + relief, buckel: '1.1',
    vert: 'cU=uv;{float h=clamp(thick(position),0.,1.4);float T=texture2D(ct,uv).r*11.-6.5;transformed+=normal*(.015+h*.17+smoothstep(T-.5,T,it)*.16);}',
    farbe: `{vec3 p=lP;float n=texture(noi,p*.8).r,n3=texture(noi,p*2.7).g;vec2 q=cU+(vec2(n,n3)-.5)*vec2(.020,.028);vec4 c=texture2D(ct,q);float T=c.r*11.-6.5+(n3-.5)*.12;if(it>T)discard;
     float h=thick(p),a=smoothstep(.06,.52,h);if(a<.02)discard;${phone ? 'uH=clamp(h,0.,1.4)*.17+n3*.022+n*.03;' : `{const float E=.05;uG=(vec3(relief(p+vec3(E,0.,0.)),relief(p+vec3(0.,E,0.)),relief(p+vec3(0.,0.,E)))-relief(p))/E;}`}
     float ed=c.g+(n3-.5)*.25,k=cr*(1.-smoothstep(.0,.20,ed))*smoothstep(T-5.,T-1.,it);
     vec3 col=mix(vec3(.47,.60,.70),vec3(.86,.905,.93),smoothstep(.25,.95,h+(n3-.5)*.5));col*=.80+.34*n;col=mix(col,vec3(.20,.29,.36),k*.75);diffuseColor=vec4(col,clamp(a*(.55+.45*smoothstep(.2,.9,h))+k*.3,0.,.97));}`,
    rauh: 'roughnessFactor=clamp(.72-(uH>0.?uH:.16)*1.6+(texture(noi,lP*1.9).g-.5)*.4,.22,1.);'});
  const o = new THREE.Mesh(g, m); o.receiveShadow = true; crust.add(o);
}
function chip(p, v, s, br = 9) {
  const o = I[ii]; ii = (ii + 1) % IC;
  o.on = 1; o.p.copy(p); o.v.copy(v); o.w.set(rnd(4), rnd(4), rnd(4)); o.r.set(rnd(3), rnd(3), rnd(3)); o.s = s; o.ex = rnd(.6, 1.35); o.ey = rnd(.65, 1.3); o.br = br; o.b = 0;
  return o;
}
function shatter(o, n, sp) {
  for (let i = 0; i < n; i++) {
    iv.copy(o.v).multiplyScalar(.75).add(ip.set(rnd(sp), rnd(sp) * .7, rnd(sp)));
    const f = chip(o.p, iv, o.s * rnd(.22, .62), o.s > .9 ? rnd(.25, .9) : 9);
    f.p.add(ip.set(rnd(.4), rnd(.4), rnd(.4)).multiplyScalar(o.s));
  }
  emit({x: o.p.x, y: o.p.y, z: o.p.z, vx: o.v.x + rnd(1), vy: o.v.y * .8, vz: o.v.z + rnd(1), s: o.s * .5, g: rnd(2, 4), smax: rnd(2, 4.5), L: rnd(.5, 1.1), c: 1, o: .05, dr: .6, b: -5});
}

// ---- Kraftpfeile ----
const arrow = c => {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({color: c, fog: false});
  const s = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 1, 16).translate(0, .5, 0), m), h = new THREE.Mesh(new THREE.ConeGeometry(2.3, 4, 20).translate(0, -2, 0), m);
  g.add(s, h);
  g.set = L => { const n = Math.abs(L); g.visible = n > .3; const k = Math.min(1, n / 6); h.scale.setScalar(k); h.position.y = n; s.scale.set(k, Math.max(.01, n - 3.9 * k), k); g.scale.y = Math.sign(L) || 1; };
  g.visible = false; scene.add(g); return g;
};
const AK = 1.5, aT = arrow(new THREE.Color(3, .75, .08)), aG = arrow(new THREE.Color(1.6, 1.6, 1.6)), aR = arrow(new THREE.Color(.12, .9, 2.6));

// ---- Zustand ----
// F ist der Flugzustand zur Zeit F.t. Alles im Bild folgt aus F.t (und simClock = F.t + 20 für Rauschen und Flackern), nichts wird von
// Bild zu Bild weitergezählt: Nur so lässt sich die Zeit mit dem Regler vor- und zurückstellen (zeit, springe).
let loop = true, F = bahn.bei(bahn.T0), run = false, speed = .1, camI = 0, auto = true, vec = false, simClock = 0, began = false, last = 0;
const ton = new Ton(), rocket = new THREE.Group(), parts = {};
const F1 = [0, 1, 2, 3, 4].map(i => ({fein: [], grob: [], nah: null, d: 0, p: new V3(i ? 4.62 * Math.cos((i - .5) * Math.PI / 2) : 0, 2.2, i ? -4.62 * Math.sin((i - .5) * Math.PI / 2) : 0)})), STUMM = new THREE.MeshBasicMaterial({colorWrite: false, depthWrite: false});
scene.add(rocket);

// Kameras: Position, Blickpunkt, Bildwinkel; ex = Blende bei vollem Feuer, sh = Stärke der Erschütterung
const camW = (p, l, f, o = {}) => ({p, l, f, ...o});
const CAMS = [
  {n: 'Regie'},
  {n: 'Triebwerke', ...camW([9.6, 1.5, 9.0], [.5, .1, .3], 56, {ex: .105, sh: 1})},
  {n: 'Haltearm', ...camW([5.6, 3.5, -12.6], [-.3, 2.3, -5.6], 50, {ex: .105, sh: 1})},
  {n: 'Flammengraben', ...camW([-232, -15.5, -128], [-52, -9, 0], 38, {ex: .27, sh: .6})},
  {n: 'Schwenkarme', ...camW([-13.5, 88.5, -18.5], [-4, 71, 0], 62, {ex: .55, sh: .6})},
  {n: 'Turmspitze', ...camW([-12.6, 122, -8.5], [-1, 40, 0], 66, {ex: .33, sh: .6})},
  {n: 'Totale', ...camW([150, -24, -318], [6, 38, 0], 33, {ex: .36, sh: .34})},
  {n: 'Verfolger', ...camW([720, -21.5, -985], [0, 40, 0], 9, {ex: .58, sh: .16, track: 1})},
  {n: 'An der Rakete', ...camW([5.6, 58, -8.6], [2.4, 0, -3.6], 62, {ex: .48, sh: .75, ride: 1})},
  {n: 'Rampenrand', ...camW([84, 46, -172], [-4, 42, 0], 50, {ex: .27, sh: .95})},
  {n: 'Eis', ...camW([10.8, 22.5, -11.6], [.4, 32.5, -1.2], 64, {ex: .42, sh: .8})},
  {n: 'Frei', ...camW([0, 0, 0], [0, 45, 0], 50, {ex: .46, sh: .2, free: 1})},
  // Erste Einstellung: 1,8 km entfernt mit langer Brennweite über das Wasser hinweg. Aus dieser Entfernung fällt am wenigsten auf,
  // dass das Bild gerechnet ist; der Dunst (dunst = Vielfaches der üblichen Trübung) gehört zu einem Sommermorgen in Florida.
  {n: 'Ferne', ...camW([1062, -22, -1452], [0, 80, 0], 6.4, {ex: .58, sh: .05, dunst: 2.8, nah: 20, vor: [15, 10]})},
  // Ganz nah an einem Außentriebwerk, fliegt mit; der Finger dreht um dieses Triebwerk
  {n: 'Triebwerk nah', ...camW([0, 0, 0], [0, 0, 0], 54, {ex: .12, sh: .8, ride: 1, um: 1})}];      // vor: Blickhöhe und Bildwinkel im Vorspann (Rakete steht über dem Text)
const FR = 11, NF = 13;
// Regie: bis zum Abheben nur weite Einstellungen, in denen die ganze Rakete zu sehen ist; eine einzige Nahaufnahme (Triebwerke) beim Abheben
const REG = [[-20, 12], [-5, 6], [-3.2, 9], [-1.6, 3], [.1, 1], [1.6, 9], [4.2, 6], [7.6, 5], [10.2, 4], [12.2, 6], [18, 7], [27, 8], [38, 7], [52, 8], [60, 7]];
// Freier Standort: a Richtung, d Abstand, y Höhe, yl Blickhöhe an der Rakete, fly = mitfliegen
const fr = {a: -1.15, d: 60, y: 20, yl: 30, fly: false, snap: true}, cE = new V3(), cT = new V3();
let cF = 60;
const aufDeck = (x, z) => x > DECK.x0 - 1.5 && x < DECK.x1 + 1.5 && Math.abs(z) < DECK.z + 1.5;
// Höhe des Bodens: Deck, Flammengraben, Hügel der Rampe mit Auffahrt
const boden = (x, z) => {
  const X = Math.abs(x), Z = Math.abs(z);
  if (Z < 8.85 && X < 110) return GY;
  let h = -14.3 - 12.7 * Math.max((X - 68.5) / 40, (Z - 50) / 42, 0);
  if (x > 68.5 && Z < 21) h = Math.max(h, -14.3 - 12.7 * (x - 68.5) / 256);
  return Math.max(GY, h);
};
function freeEye() {
  fr.d = cl(fr.d, 7.6, 1600); fr.y = cl(fr.y, -25, fr.fly ? 170 : 180);
  const rp = rocket.position;
  eye.set(Math.cos(fr.a) * fr.d, fr.y, Math.sin(fr.a) * fr.d);
  if (!fr.fly || rp.y < 2) {
    const x = eye.x, z = eye.z;
    if (aufDeck(x, z)) eye.y = eye.y < -4 ? cl(eye.y, -12.6, -9.2) : Math.max(eye.y, 1.3);
    else eye.y = Math.max(eye.y, boden(x, z) + 1.7);
    if (x < -16.8 && x > -32 && Math.abs(z) < 7.6 && eye.y < 126 && eye.y > -7) eye.x = -16.8;
  }
  if (fr.fly) eye.add(rp);
  tgt.set(rp.x, rp.y + fr.yl, rp.z);
  return 2 * Math.atan(Math.tan(.52) * Math.pow(Math.min(1, 75 / fr.d), .72)) * 57.3;
}
// Standort am Triebwerk: a Richtung, y Höhe über der Düsenmündung, d Abstand von der Düsenachse; e = geglättet
const NAH0 = {a: -.62, y: 3.1, d: 4.6}, nf = {...NAH0, e: {...NAH0}}, NX = 3.267, NZ = -3.267;
function naheEye() {
  nf.d = cl(nf.d, 2.75, 7.5); nf.a = cl(nf.a, -1.95, Math.asin(Math.min(1, 1.1 / nf.d))); nf.d = Math.max(nf.d, 2.75 + .9 * ss(-1.35, -1.8, nf.a));      // Platz für Haltearm und Turbopumpe
  nf.y = cl(nf.y, -3.2, 4.6);
  const q = camera.cut ? 1 : 1 - Math.exp(-rawDt * 10), e = nf.e; for (const k of ['a', 'y', 'd']) e[k] += (nf[k] - e[k]) * q;
  const x = NX + Math.cos(e.a) * e.d, z = NZ + Math.sin(e.a) * e.d;
  let y = e.y; if (rocket.position.y < 9) y = Math.max(y, mix(-9, .75 - rocket.position.y, ss(5.7, 6.7, Math.max(Math.abs(x), Math.abs(z)))));      // über Deck bleiben, im Schacht frei
  const n = 1 - (e.d - 2.75) / 4.75;
  eye.set(x, y, z); tgt.set(NX * (1 - .12 * (1 - n)), mix(2.2, 2.55, n), NZ * (1 - .12 * (1 - n)));
}
function grab() {
  if (camera.i === NF) { if (auto) pick(NF); return; }
  if (camera.i === FR) return;
  const c = CAMS[camera.i || 6], rp = rocket.position, ox = c.ride ? rp.x : 0, oz = c.ride ? rp.z : 0;
  fr.fly = !!c.ride; fr.a = Math.atan2(eye.z - oz, eye.x - ox); fr.d = Math.hypot(eye.x - ox, eye.z - oz); fr.y = eye.y - (c.ride ? rp.y : 0); fr.yl = cl(tgt.y - rp.y, 1, 100);
  cE.copy(eye); cT.copy(tgt); cF = c.f; fr.snap = false; pick(FR); press($('fly'), fr.fly);
}
const EVT = [[-20, 'Interne Stromversorgung, Tanks unter Druck'], [-16.2, 'Schwenkarm 2 fährt zurück'], [-8.9, 'Startsequenz der Triebwerke'], [-6.4, 'Zündung: Mitteltriebwerk'], [-6.1, 'Zündung: Außentriebwerke, paarweise'], [-5, 'Der Eispanzer reißt von den Tanks'], [-3.2, 'Schub steigt, Haltearme halten'], [-1.6, 'Alle Triebwerke mit vollem Schub'], [.3, 'Haltearme frei'], [1.0, 'Abheben'], [2.5, 'Ausweichen vom Turm'], [12, 'Turm passiert'], [14, 'Neigung nach Osten'], [28, 'Leichter und schneller: Treibstoff verbrennt'], [70, 'Ende der Simulation, die Stufe brennt noch 92 s']];
const de = (x, n = 1) => x.toFixed(n).replace('.', ',').replace('-', '−');

// Alles auf die Zeit t stellen
function zeit(t) {
  bahn.bei(t, F); simClock = t - bahn.T0; pose();
  U.rs.value.y = ss(-6.2, 4, t) * (.35 + .65 * (flame(0, t) + flame(1, t) + flame(2, t) + flame(3, t) + flame(4, t)) / 5);
}
// Sprung auf eine beliebige Zeit, vorwärts oder rückwärts
function springe(t) {
  zeit(t); ton.still(); kick = 0; for (const q of ['x', 'y', 'z']) J[q].p = J[q].v = 0;
  sprung = schatten = true; M.ruhe = Math.max(M.ruhe, .4); M.aus = 3;
  for (const p of P) p.on = 0;
  for (const i of I) i.on = 0;
  for (const c of CELL) c.st = t >= c.T ? 1 : 0;
  flockenLeer(); emA.fill(0);
}
// Übergang, solange Eis und Ballen noch Bild für Bild gerechnet werden: nach dem Ziehen die letzten Sekunden rasch nachrechnen,
// damit beides wieder in der Luft ist. Fällt weg, sobald alles direkt aus der Zeit folgt.
function nachholen(t) {
  const r = run; run = false; springe(Math.max(ZEIT0, t - 1.8));
  while (F.t < t - 1e-6) sim(Math.min(.075, t - F.t));
  run = r; kick = 0; sprung = schatten = true;
}
const again = () => { RA.leer(); springe(ZEIT0); camera.cut = true; fr.snap = true; };
let sprung = false, schatten = true;      // Bild ist gesprungen; Schatten müssen neu gerechnet werden
const emA = new Float64Array(12);
const HITS = [[-6.4, 'boom', 1.5, 1], [-6.1, 'boom', 1.6, .92], [-5.85, 'boom', 1.8, .85], [-4.7, 'boom', 1.3, .7], [.3, 'clang', 1.2, 1], [.36, 'boom', 1.7, .75], [.75, 'clang', 1, .8], [3.2, 'clang', .8, .7], [3.35, 'clang', .7, .62]];
const tick = (i, rate, dt) => { emA[i] += rate * dt; const n = emA[i] | 0; emA[i] -= n; return n; };
const fp = new V3(), ax = new V3();

// ---- Ein Zeitschritt der ganzen Szene ----
function sim(dt) {
  const tb = F.t, t = Math.min(ZEIT1, tb + dt);
  zeit(t); if (F.h < 140) schatten = true;
  // Schläge: der Schall läuft mit 340 m/s zur Kamera, Ton und Stoß kommen entsprechend später an
  for (const [a, k, v, r] of HITS) {
    if (run && tb < a && t >= a) ton.event(k, dist / 340 / speed, v * Math.pow(Math.min(1, 120 / dist), .5), r * Math.pow(speed, .45));
    const an = a + dist / 340; if (tb < an && t >= an) kick += k === 'boom' ? v : .5 * v;
  }
  const h = F.h, p = F.throttle, rp = rocket.position, k = Q.cap / 1200;
  const fm = (flame(0, t) + flame(1, t) + flame(2, t) + flame(3, t) + flame(4, t)) / 5;
  // Zündschlag: Feuerbälle und fetter Rauch schlagen um die Düsen hoch
  for (let i = tick(0, 70 * k * ss(-6.35, -5.8, t) * (1 - ss(-4.4, -3.0, t)), dt); i > 0; i--) {
    const a = rnd(3.14), r = rnd(4.5, 6.6);
    emit({x: Math.cos(a) * r, y: -1, z: Math.sin(a) * r, vx: Math.cos(a) * rnd(4, 20), vy: rnd(6, 22), vz: Math.sin(a) * rnd(4, 20), s: rnd(1.2, 2.6), g: rnd(6, 12), smax: rnd(6, 12), L: rnd(.5, 1.3), h: rnd(.9, 1.7), hc: 1.3, c: rnd(.02, .2), o: .75, dr: 1.6, b: 9, vr: rnd(2)});
  }
  // Reif platzt in Schleiern von den Tanks
  if (t > -6.3 && h < 400) for (let i = tick(1, 70 * k * p * (1 - .6 * ss(2, 8, t)), dt); i > 0; i--) {
    const a = rnd(3.14), z = Math.random() < .65 ? rnd(25, 39) : rnd(48, 63);
    emit({x: rp.x + Math.cos(a) * 5.4, y: rp.y + z, z: rp.z + Math.sin(a) * 5.4, vx: Math.cos(a) * rnd(1, 4), vy: F.v - rnd(2, 8), vz: Math.sin(a) * rnd(1, 4), s: rnd(.8, 1.8), g: rnd(3, 6), smax: rnd(4, 8), L: rnd(1, 2.4), c: 1, o: .04, dr: .3, b: -13});
  }
  // Löschwasser sprüht über das Deck und verdampft
  if (t > -1 && h < 260) for (let i = tick(2, 30 * k, dt); i > 0; i--) {
    const s = Math.random() < .5 ? -1 : 1;
    emit({x: rnd(-9, 9.5), y: 1.4, z: s * 7.6, vx: rnd(3), vy: rnd(2, 5), vz: -s * rnd(3, 8), s: .8, g: rnd(3, 6), smax: rnd(6, 12), L: rnd(1.5, 3.5), c: 1, o: .5, dr: 1, b: 2, deck: 1});
  }
  // Entlüftung der Tanks: kalter Sauerstoff und Wasserstoff wehen als dünne Fahnen weg
  if (t < 4) for (let i = tick(3, 30 * k, dt); i > 0; i--) {
    const e = [[40.3, 5.1], [65.5, 5.1], [83.6, 3.4]][Math.random() * 3 | 0], a = rnd(-1, .9);
    emit({x: rp.x + Math.cos(a) * e[1], y: rp.y + e[0], z: rp.z - Math.sin(a) * e[1] - .4, vx: rnd(-2.6, -.6), vy: rnd(-1.6, .2), vz: rnd(.4, 2.2), s: .7, g: rnd(1.1, 2.2), smax: 9, L: rnd(3, 6), c: 1, o: .045, dr: .4, b: -.5});
  }
  // Abgasfahne oberhalb des berechneten Bodenrauchs
  if (h > 330) {
    const L = pU.L.value;
    for (let i = tick(4, 34 * k * (1 - ss(4500, 7500, h)), dt); i > 0; i--) {
      const q = L * rnd(.72, .98);
      emit({x: rp.x - ax.x * q + rnd(4), y: rp.y - ax.y * q + rnd(4), z: rp.z - ax.z * q + rnd(4), vx: rnd(3) - ax.x * 30, vy: rnd(3) - ax.y * 30, vz: rnd(3) - ax.z * 30, s: rnd(12, 18), g: rnd(7, 11), smax: 42, L: rnd(6, 10), h: rnd(.1, .5), hc: 3, c: rnd(.35, .7), o: .15, dr: .9, b: .3});
    }
  }
  for (const q of P) if (q.on) {
    q.a += dt; if (q.a > q.L) { q.on = 0; continue; }
    const e = Math.exp(-q.dr * dt);
    q.vx = q.vx * e - 1.4 * dt; q.vz = q.vz * e + 1.4 * dt; q.vy = q.vy * e + q.b * (1 + 1.6 * q.h) * dt;
    const w = .5 * Math.sin(q.a * .9 + q.k * 5);
    q.x += (q.vx + w) * dt; q.y += q.vy * dt; q.z += (q.vz + w) * dt; q.s = Math.min(q.smax, q.s + q.g * dt * (1 - .7 * q.s / q.smax)); q.h *= Math.exp(-q.hc * dt); q.r += q.vr * dt;
    const fy = (aufDeck(q.x, q.z) && q.y > -4 ? 0 : boden(q.x, q.z)) + q.s * .38;
    if (q.y < fy) { q.y = mix(q.y, fy, Math.min(1, dt * 6)); if (q.vy < 0) q.vy *= -.15; }
  }
  // Eiskruste: Schollen schälen sich ab
  for (const o of CELL) if (!o.st && t >= o.T) {
    o.st = 1;
    const m = o.s > 2.4 ? 3 + (Math.random() * 3 | 0) : o.s > 1.3 ? 2 : 1;
    for (let i = 0; i < m; i++) {
      const g = o.s * .42, an = o.a + rnd(g) / o.r * (m > 1 ? 1 : 0), z = o.z + rnd(g) * (m > 1 ? 1 : 0), q = rnd(.7, 3);
      ip.set(Math.cos(an) * (o.r + .4), z, -Math.sin(an) * (o.r + .4)).applyEuler(rocket.rotation).add(rp);
      iv.set(Math.cos(an) * q + rnd(.5), F.v - rnd(.4, 2.4), -Math.sin(an) * q + rnd(.5));
      const c = chip(ip, iv, Math.min(2.1, o.s * (m > 1 ? rnd(.3, .7) : .9)), rnd(.2, 1.1));
      c.r.set(rnd(.5), Math.PI / 2 + an, rnd(3.1)); c.w.set(rnd(1.7), rnd(1.2), rnd(1.7));
    }
    // der Abriss staubt: Reif und ein Schwung Flocken
    if (o.s > 1.2) emit({x: ip.x, y: ip.y, z: ip.z, vx: iv.x, vy: iv.y - 2, vz: iv.z, s: o.s * .5, g: 3, smax: 5, L: rnd(.8, 1.6), c: 1, o: .10, dr: .5, b: -7});
    for (let i = Math.min(26, o.s * o.s * 4 | 0); i > 0; i--) flocke(-o.a + rnd(.5 * o.s / o.r), o.z + rnd(.5 * o.s), Math.random() < .2);
  }
  // Dauerschauer aus Reif und dünnen Plättchen, solange die Rakete bebt; davor rieselt es nur
  const zone = () => { const q = Math.random(); return q < .55 ? rnd(25, 38.8) : q < .9 ? rnd(48, 63.4) : rnd(75, 82.8); };
  const rate = t > -6.3 && h < 900 ? (t < 9 ? 1 : .35) * FN / 8 * .8 * (.2 + .8 * p) : 5;
  for (let i = tick(5, rate, dt); i > 0; i--) flocke(rnd(3.1416), zone(), false);
  // größere Brocken
  for (let i = tick(6, t > -6.2 && h < 700 ? (t < 9 ? 1 : .25) * 60 * p + 3 : 0, dt); i > 0; i--) {
    const a = rnd(3.14), z = zone(), r = z > 73 ? 3.5 : 5.2;
    ip.set(r * Math.cos(a), z, r * Math.sin(a)).applyEuler(rocket.rotation).add(rp);
    iv.set(Math.cos(a) * rnd(.2, 1.2), F.v * .98, Math.sin(a) * rnd(.2, 1.2));
    chip(ip, iv, .07 + .4 * Math.random() ** 2);
  }
  for (const o of I) if (o.on) {
    o.v.y -= 9.81 * dt;
    const v = o.v.length();
    o.v.multiplyScalar(1 - Math.min(.5, (o.s > .8 ? .006 : .012) * v * dt)); o.p.addScaledVector(o.v, dt);
    o.r.x += o.w.x * dt; o.r.y += o.w.y * dt; o.r.z += o.w.z * dt; o.br -= dt;
    const R = Math.hypot(o.p.x, o.p.z);
    if (o.br <= 0 && o.s > .35) { o.on = 0; shatter(o, 3 + (Math.random() * 3 | 0), 2.2); continue; }
    // im Abgasstrahl verdampft das Eis schlagartig
    if (p > .3 && Math.hypot(o.p.x - rp.x, o.p.z - rp.z) < 8 && o.p.y < rp.y + 1) {
      o.on = 0;
      if (o.s > .3) emit({x: o.p.x, y: o.p.y, z: o.p.z, vx: rnd(6), vy: rnd(-10, 2), vz: rnd(6), s: .8, g: 8, smax: 5, L: .6, c: 1, o: .4, dr: 1, b: 3});
      continue;
    }
    if (o.p.y < .12 && o.p.y > -3 && Math.max(Math.abs(o.p.x), Math.abs(o.p.z)) > DECK.loch && o.p.x > DECK.x0 && o.p.x < DECK.x1 && Math.abs(o.p.z) < DECK.z) {
      o.p.y = .12;
      if (o.s > .3) { o.on = 0; o.v.y = Math.abs(o.v.y) * .22; shatter(o, 5, Math.min(9, v * .28)); }
      else if (o.b++ > 2) o.on = 0;
      else { o.v.y *= -.3; o.v.x += o.p.x / R * p * 14; o.v.z += o.p.z / R * p * 14; }
    }
    if (o.p.y < GY) o.on = 0;
  }
}

// ---- Stellung von Rakete, Turm, Armen ----
const achse = new V3();
function pose() {
  const t = F.t; bahn.lage(t, rocket.position, rocket.rotation, F);
  ax.set(0, 1, 0).applyEuler(rocket.rotation); rocket.updateMatrixWorld(true); U.rI.value.copy(rocket.matrixWorld).invert();
  // der Turm zittert im Schalldruck
  const T = parts.tower, z = F.throttle * (1 - ss(60, 260, F.h)), n = simClock;
  if (T) { T.rotation.z = z * (Math.sin(n * 31) * .0007 + Math.sin(n * 83) * .0005); T.rotation.x = z * (Math.sin(n * 37 + 1) * .0006 + Math.sin(n * 71) * .0004); T.position.y = z * Math.sin(n * 97) * .05; }
  rocket.rotation.z += z * (F.h < 1 ? 1 : .3) * Math.sin(n * 67) * .0004;
  // Schwenkarme: 1, 3 und 9 sind längst weg, 2 fährt bei T−16 s zurück, 4 bis 8 schwingen mit dem ersten Zentimeter Flug
  for (let i = 1; i <= 9; i++) {
    const o = parts['arm' + i]; if (!o) continue;
    const mit = i >= 4 && i <= 8, k = i === 2 ? ss(-16.2, -9.5, t) : mit ? ss(.05 + .05 * i, 3.1 + .1 * i, t) : 1, e = k * k * (3 - 2 * k);
    o.rotation.y = e * (mit ? 2.25 : 2.85) + (mit && t > 3.2 ? .055 * Math.sin((t - 3.2) * 9) * Math.exp(-(t - 3.2) * 1.4) : 0) + z * .004 * Math.sin(n * (53 + i * 7) + i);
  }
  for (let i = 0; i < 4; i++) { const o = parts['hold' + i], a = i * Math.PI / 2; if (o) o.setRotationFromAxisAngle(achse.set(-Math.sin(a), 0, -Math.cos(a)), ss(.3, .75, t) * .78); }
  for (let i = 0; i < 3; i++) { const o = parts['tsm' + i], a = i * Math.PI / 2 + .35; if (o) o.setRotationFromAxisAngle(achse.set(-Math.sin(a), 0, -Math.cos(a)), ss(.3, 2.2, t) * .95); }
}

// ---- Kamera ----
const tempo = () => Math.hypot(F.v, F.vx, F.ve);
const eye = new V3(), tgt = new V3(), tmp = new V3();
let shakeN = 0, dist = 100, exNow = 1, beben = !calm, kick = 0, rawDt = .016;
const J = {x: {p: 0, v: 0}, y: {p: 0, v: 0}, z: {p: 0, v: 0}}, mv = new THREE.Vector2(), mvl = new THREE.Vector2();
camera.rp = new V3();
function camera(dt) {
  let i = camI;
  if (auto) { i = 6; for (const [a, c] of REG) if (F.t >= a) i = c; }
  if (i !== camera.i) { camera.i = i; camera.cut = true; document.body.classList.toggle('nah', i === NF); }
  const c = CAMS[i], rp = rocket.position, h = F.h;
  eye.set(...c.p); tgt.set(...c.l);
  let f = c.f;
  // Vorspann: weiter gefasst, die Rakete steht über dem Text. Ab dem Start (T−8) fährt die Kamera ruhig heran und schwenkt nach oben.
  if (c.vor) {
    const k = ss(-8, -6.8, F.t), quer = cam.aspect >= 1;      // erst der Schwenk, dann die Fahrt heran
    tgt.y = mix(c.vor[0], c.l[1] - (quer ? 18 : 0), k); f = mix(c.vor[1], c.f, ss(-8, -5.4, F.t));      // im Querformat bleibt die Rampe im Bild
    if (quer) tgt.addScaledVector(tmp.subVectors(tgt, eye).cross(cam.up).normalize(), -95 * (1 - k));      // Vorspann im Querformat: Rakete rechts, Text links
  }
  cam.up.set(0, 1, 0);
  if (c.um) naheEye();
  if (c.ride) { eye.applyMatrix4(rocket.matrixWorld); tgt.applyMatrix4(rocket.matrixWorld); }
  if (c.track) {
    tgt.set(rp.x, rp.y + 35, rp.z).addScaledVector(ax, -18 * ss(20, 200, h));
    const d = eye.distanceTo(tgt); f = 2 * Math.atan(105 * (1 + ss(200, 2500, h) * .5) / d) * 57.3;
    cam.up.lerp(ax, ss(.5, .85, (tgt.y - eye.y) / d)).normalize();     // steil nach oben: das Bild richtet sich an der Rakete aus
  }
  if (i === 6) { tgt.y += Math.min(h * .62, 330); f = c.f + Math.min(26, h * .075); }
  if (i === 5) tgt.lerp(tmp.set(rp.x, rp.y + 30, rp.z), ss(20, 95, h));
  if (i === 4) tgt.y += ss(12, 60, h) * 18;
  if (i === 3) tgt.y += ss(-1, 9, F.t) * 26 + (cam.aspect < 1 ? 17 : 0);
  if (i === 1) tgt.y += Math.min(9, h * .5);
  if (i === 10) tgt.y -= ss(0, 14, h) * 22;
  let sh = c.sh, ex = c.ex;
  if (c.free) {
    f = freeEye();
    const e = fr.snap ? 1 : 1 - Math.exp(-rawDt * 11);
    if (fr.fly && !fr.snap) { cE.add(rp).sub(camera.rp); cT.add(rp).sub(camera.rp); }
    fr.snap = false; cE.lerp(eye, e); cT.lerp(tgt, e); cF += (f - cF) * e; eye.copy(cE); tgt.copy(cT); f = cF;
    const q = cl(Math.log(fr.d / 10) / Math.log(40));
    sh = mix(1, .3, q); ex = mix(.13, .40, q); showDot();
  }
  camera.rp.copy(rp);
  if (cam.aspect < 1) f = 2 * Math.atan(Math.tan(f / 114.6) * Math.min(1.55, 1 / cam.aspect)) * 57.3;
  cam.fov = Math.min(100, f);
  // Schall läuft mit 340 m/s: Erschütterung und Ton kommen verspätet an
  fp.copy(rp).addScaledVector(ax, -20); dist = c.ride ? 45 : Math.max(10, eye.distanceTo(fp));
  const pd = bahn.schub(F.t - dist / 340) * (c.ride ? 1 - ss(290, 345, tempo()) : 1); camera.p = pd;
  const A = (beben ? 1 : .06) * sh * Math.pow(pd, .8) * Math.pow(Math.min(1, 70 / dist), .18) * (c.ride ? 1 : 1 - ss(400, 2500, h) * .75); camera.A = A;
  // Stöße: unregelmäßige Schläge auf ein gedämpftes Feder-System, dazu Zittern
  if (run && dt > 0) {
    shakeN += dt;
    for (const q of ['x', 'y', 'z']) {
      let s = 0; if (Math.random() < dt * 17) s = (Math.random() < .5 ? -1 : 1) * (.5 + Math.random() * 1.4);
      J[q].v += s * A * 13 + kick * (Math.random() * 2 - 1) * 24 * A; J[q].v += (-J[q].p * 620 - J[q].v * 17) * Math.min(dt, .02); J[q].p += J[q].v * Math.min(dt, .02);
    }
    kick *= Math.exp(-dt * 7);
  }
  const s = shakeN, w = (a, b, q) => Math.sin(s * a + q) * .5 + Math.sin(s * b + q * 2.3) * .35 + Math.sin(s * (a + b) * .61 + q * 4.) * .3;
  cam.position.copy(eye); cam.lookAt(tgt);
  const fz = cam.fov / 60; cam.updateMatrixWorld();
  const rx = (w(83, 131, .3) * .016 + w(23, 37, 1.3) * .011) * A + J.x.p * .075, ry = (w(97, 149, 1.7) * .016 + w(19, 31, .7) * .011) * A + J.y.p * .075, rz = (w(61, 113, 2.9) * .013 + w(13, 29, 2) * .009) * A + J.z.p * .06;
  cam.rotateX(rx * fz); cam.rotateY(ry * fz); cam.rotateZ(rz);
  const near1 = c.track || i === 6 || c.free ? 1 : .55;
  cam.position.x += w(71, 127, 4) * A * .09 * near1; cam.position.y += w(89, 139, 5) * A * .13 * near1 + J.x.p * .2; cam.fov *= 1 + w(47, 79, 6) * A * .018;
  mv.set(ry * fz - mvl.x, -(rx * fz - mvl.y)); mvl.set(ry * fz, rx * fz); mv.multiplyScalar(-1 / (cam.fov / 57.3)); mv.multiplyScalar(Math.min(1, .008 / Math.max(.004, rawDt))); if (mv.length() > .026) mv.setLength(.026); if (sprung) mv.set(0, 0);
  cam.near = c.nah || (c.track ? 20 : i === 6 || (c.free && fr.d > 150) ? 3 : .5); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  const fm = (flame(0, F.t) + flame(1, F.t) + flame(2, F.t) + flame(3, F.t) + flame(4, F.t)) / 5;
  const ziel = mix(1.02, (i === 4 || i === 5) ? c.ex * (1 - .5 * ss(20, 70, h) * (1 - ss(150, 400, h) * .7)) : ex, ss(.02, .6, Math.max(F.throttle, fm)));
  exNow = camera.cut || sprung ? ziel : mix(exNow, ziel, 1 - Math.exp(-dt * 2.2)); camera.cut = sprung = false;      // bei Schnitt und Sprung sofort auf den Zielwert
}

// Feines Triebwerksmodell nur zeigen, wenn ein Meter dort genug Bildpunkte füllt; auf Telefonen höchstens die drei nächsten
const f1p = new V3();
function feinheit() {
  const k = Hh * Q.dpr / (2 * Math.tan(cam.fov / 114.592)), grenze = Q.dpr < 1 ? 60 : 13;
  for (const T of F1) { f1p.copy(T.p).applyMatrix4(rocket.matrixWorld); T.d = cam.position.distanceTo(f1p); }
  const D = phone ? F1.map(T => T.d).sort((a, b) => a - b)[2] : 1e9;
  for (const T of F1) {
    const n = T.d <= D && k / Math.max(1, T.d) > (T.nah ? .85 : 1) * grenze;
    if (n === T.nah) continue;
    T.nah = n; for (const o of T.fein) o.visible = n; for (const o of T.grob) o.material = n ? STUMM : o.userData.mat;
  }
}

// ---- Ein Bild ----
const vA = new V3(), vB = new V3(), ord = [], M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), S3 = new V3();
function draw() {
  const t = F.t, h = F.h, p = F.throttle || 0, rp = rocket.position;
  const fm = cl([0, 1, 2, 3, 4].reduce((a, i) => a + flame(i, t), 0) / 5), fk = 1 + .16 * Math.sin(simClock * 57) + .12 * Math.sin(simClock * 91 + 2) + .10 * Math.sin(simClock * 23);
  // Feuerlicht
  feuer[0].position.copy(rp).addScaledVector(ax, -Math.min(24, 5 + h * .4)); feuer[0].position.y = Math.max(h < 30 ? .9 : 2, feuer[0].position.y); feuer[0].intensity = fm * (h < 25 ? 620 : 2600) * fk;
  for (const i of [1, 2]) { feuer[i].position.set((i === 1 ? 1 : -1) * 46, -17, 0); feuer[i].intensity = fm * 1500 * fk * (1 - ss(50, 190, h)); }
  U.it.value = t; U.cr.value = ss(-6.4, -5, t); U.rs.value.x = mix(.33, 1, ss(-6, 7, t));
  skyB.position.copy(cam.position); skyB.material.uniforms.alt.value = ss(1500, 9000, cam.position.y); scene.fog.density = .000085 * (CAMS[camera.i].dunst || 1) * (1 - .6 * ss(500, 6000, cam.position.y)); fq.value = scene.fog.density ** 2;
  // Abgasstrahl
  const L = mix(14, h < 4 ? 34 : Math.min(230, 34 + h * 1.5), fm) * (1 + .35 * ss(3000, 8000, h));
  pU.L.value = L; pU.rb.value = (8 + L * .075) * (1 + .6 * ss(2500, 8000, h)); pU.t.value = simClock % 600; pU.mp.value = fm; pU.hy.value = h > 210 ? 1e5 : rp.y; pU.pw.value = [0, 1, 2, 3, 4].map(i => flame(i, t)); pU.steps.value = Q.steps; U.pw.value = pU.pw.value; U.gt.value = pU.t.value;
  plume.visible = fm > .01; plume.matrixAutoUpdate = false; plume.matrix.copy(rocket.matrixWorld).multiply(M4.makeScale(pU.rb.value, L, pU.rb.value)); plume.matrixWorldNeedsUpdate = true;
  vA.copy(cam.position); pU.cl.value.copy(rocket.worldToLocal(vA)); cam.getWorldDirection(pU.fwd.value);
  // Rauchvolumen auf den Stand der Zeit bringen
  if (film) RA.update(t, film);
  U.vk.value.set(RA.any ? 1 : 0, 1);
  // Einzelne Ballen sortieren: hinter und vor der Rakete
  const fw = pU.fwd.value, cp = cam.position; ord.length = 0;
  for (const q of P) if (q.on) { q.d = (q.x - cp.x) * fw.x + (q.y - cp.y) * fw.y + (q.z - cp.z) * fw.z; if (q.d > -q.s) ord.push(q); }
  ord.sort((a, b) => b.d - a.d);
  vB.copy(rp); if (h > 30) vB.addScaledVector(ax, -Math.min(60, h * .5));
  const pd = vB.sub(cp).dot(fw); let a = 0, b = 0;
  for (const q of ord) {
    const far = q.d > pd, g = (far ? sF : sN).geometry, j = far ? a++ : b++, A = g.attributes.iA.array, B = g.attributes.iB.array, u = q.a / q.L;
    A[j * 4] = q.x; A[j * 4 + 1] = q.y; A[j * 4 + 2] = q.z; A[j * 4 + 3] = q.s;
    B[j * 4] = q.r; B[j * 4 + 1] = q.k + cl(q.c) * .8; B[j * 4 + 2] = q.o * Math.min(1, q.a * 9) * (1 - ss(.45, 1, u)); B[j * 4 + 3] = q.h;
  }
  for (const [m, n] of [[sF, a], [sN, b]]) {
    m.geometry.instanceCount = n; m.visible = n > 0;
    for (const k of ['iA', 'iB']) { const at = m.geometry.attributes[k]; at.clearUpdateRanges(); at.addUpdateRange(0, n * at.itemSize); at.needsUpdate = true; }
  }
  sU.fp.value.set(rp.x, h < 40 ? mix(-14, h - 20, ss(5, 40, h)) : h - 30, rp.z); sU.fi.value = fm * (h < 30 ? 11 : 17) * fk; sU.fi2.value = fm * 15 * fk * (1 - ss(60, 200, h));
  // Eis
  fkU.t.value = t; fkU.pxk.value = 2 * Math.tan(cam.fov / 114.592) / (Hh * Q.dpr); fkU.rp.value.copy(rp); fkU.thr.value = p; flockenHoch();
  const cn = [0, 0, 0];
  I.forEach((o, i) => { if (!o.on) return; const v = i % 3; M4.compose(o.p, Q4.setFromEuler(o.r), S3.set(o.s * o.ex, o.s * o.ey, Math.min(1.3, .35 + o.s * .7))); iceV[v].setMatrixAt(cn[v]++, M4); });
  iceV.forEach((m, v) => { m.count = cn[v]; m.instanceMatrix.needsUpdate = true; });
  // Kraftpfeile, Angriffspunkt etwa im Schwerpunkt; 1,5 m je MN
  if (vec && F.W && !CAMS[camera.i].ride) {
    const by = rp.y + 48, x = rp.x + 11;
    aT.position.set(x, by, rp.z); aG.position.set(x, by, rp.z); aR.position.set(x + 7, by, rp.z);
    aT.set(AK * F.T / 1e6); aG.set(-AK * F.W / 1e6); aR.set(F.free ? AK * F.m * F.a / 1e6 : 0); aT.rotation.copy(rocket.rotation);
  } else aT.visible = aG.visible = aR.visible = false;
  lab('lT', aT, AK * F.T / 1e6); lab('lG', aG, -AK * F.W / 1e6 + 4); lab('lR', aR, AK * F.m * F.a / 2e6);
  // Szene
  draw.n = (draw.n || 0) + 1;
  if (draw.n < 4 || (schatten && draw.n % Q.sch === 0)) { ren.shadowMap.needsUpdate = true; schatten = false; }
  feinheit(); ren.setRenderTarget(R0); ren.clear(); ren.render(scene, cam);
  gU.dep.value = R0.depthTexture; gU.res.value.set(R1.width, R1.height); gU.nf.value.set(cam.near, cam.far);
  const pass = (m, o) => { fsM.material = m; ren.setRenderTarget(o); ren.render(fsS, fsC); };
  const tv = Math.tan(cam.fov / 114.592), e = cam.matrixWorld.elements, o = mOut.uniforms;
  for (const w of [o, rU]) { w.cp.value.copy(cam.position); w.cr.value.set(e[0], e[1], e[2]).multiplyScalar(tv * cam.aspect); w.cu.value.set(e[4], e[5], e[6]).multiplyScalar(tv); w.cf.value.set(-e[8], -e[9], -e[10]); }
  ren.setClearColor(0, 0);
  // Rauch: ein Durchlauf, zwei Lagen (hinter und vor der Rakete)
  if (RA.any) {
    rU.dp.value = R0.depthTexture; rU.zo.value = Math.min(1, cam.fov / 45); rU.T.value = simClock % 260; rU.jit.value = run ? (draw.n % 2) * .125 : 0; rU.steps.value = Q.vst;
    rU.pp.value.copy(rp); rU.pn.value.set(cam.position.x - rp.x, 0, cam.position.z - rp.z).normalize();
    rU.fp.value.set(rp.x, h < 40 ? mix(-14, h - 20, ss(5, 40, h)) : h - 40, rp.z); rU.fi.value = fm * 9 * fk;
    rU.aus.value = 1 - .8 * ss(22, 70, t); rU.dr.value = cl(t - 20, 0, 50);
    pass(mVol, VR);
  }
  const lay = x => { mLay.uniforms.a.value = x; mLay.uniforms.dp.value = R0.depthTexture; mLay.uniforms.rs.value.set(VR.width, VR.height); pass(mLay, R1); };
  ren.setRenderTarget(R1); ren.clear();
  if (RA.any) lay(VR.textures[1]);
  ren.setRenderTarget(R1); ren.render(fxS, cam);
  if (RA.any) lay(VR.textures[0]);
  // Überstrahlung und Endbild
  mDown.uniforms.a.value = R0.texture; mDown.uniforms.b.value = R1.texture; mDown.uniforms.px.value.set(1 / B1.width, 1 / B1.height); mDown.uniforms.th.value = 1.3 / Math.max(.3, exNow); pass(mDown, B1);
  const bl = (s, d, x, y) => { mBlur.uniforms.a.value = s.texture; mBlur.uniforms.d.value.set(x / d.width, y / d.height); pass(mBlur, d); };
  bl(B1, B2, 1.5, 0); bl(B2, B1, 0, 1.5); bl(B1, C1, 1, 0); bl(C1, C2, 0, 1); bl(C2, C1, 2, 0); bl(C1, C2, 0, 2);
  o.a.value = R0.texture; o.dp.value = R0.depthTexture; o.b.value = R1.texture; o.c.value = B1.texture; o.e.value = C2.texture;
  o.ex.value = exNow * (1 + (camera.A || 0) * .05 * Math.sin(simClock * 140)); o.mv.value.copy(mv); o.A.value = camera.A || 0; o.wv.value = beben ? p * (1 - ss(150, 600, h)) : p * .3; o.wt.value = simClock % 300;
  o.sr.value.set(rp.x, Math.max(-8, h - 12), rp.z); o.t.value = performance.now() % 997 / 997;
  pass(mOut, null);
}
function lab(id, a, y) {
  const e = $(id);
  if (!a.visible) { e.hidden = true; return; }
  vA.set(a.position.x, a.position.y + y, a.position.z).project(cam);
  e.hidden = vA.z > 1 || Math.abs(vA.x) > 1.1; e.style.transform = `translate(${(vA.x * .5 + .5) * W + 10}px,${(-vA.y * .5 + .5) * Hh - 10}px)`;
}
const last_ = {}, put = (i, v) => { if (last_[i] !== v) { last_[i] = v; $(i).textContent = v; } };
// Dritter Balken: jede Kraft hat ihre eigene Farbe. Blau ist wie beim Kraftpfeil der Resultierenden.
const DRITTE = {Auflage: '#4b8b5a', Haltekraft: '#ff2fa0', Resultierende: '#4fb3e8'};
function hud() {
  const t = F.t;
  put('clock', 'T' + (t < 0 ? '−' : '+') + de(Math.abs(t)));
  let e = ''; for (const [a, s] of EVT) if (t >= a) e = s; put('ev', e);
  put('dh', F.h < 1000 ? Math.round(F.h) + ' m' : de(F.h / 1000, 1) + ' km'); put('dv', Math.round(tempo() * 3.6) + ' km/h'); put('da', de(F.free ? F.a : 0) + ' m/s²');
  const hp = camera.p || 0;
  put('ds', hp > .01 ? '≈ ' + Math.round(Math.min(172, 204 + 10 * Math.log10(hp) - 10 * Math.log10(2 * Math.PI * dist * dist))) + ' dB hier' : '');
  const T = F.T / 1e6, Wt = (F.W || F.m * 9.81) / 1e6, hold = F.hold > 1e4, x = (hold ? F.hold : F.free ? Math.abs(F.m * F.a) : F.support) / 1e6;
  for (const [i, v] of [[1, T], [2, Wt], [3, x]]) { put('n' + i, de(v) + ' MN'); $('b' + i).style.width = cl(v / 40) * 100 + '%'; }
  const art = hold ? 'Haltekraft' : F.free ? 'Resultierende' : 'Auflage';      // Resultierende erst, wenn nichts mehr hält
  if (last_.l3 !== art) $('b3').style.background = DRITTE[art];
  put('l3', art);
  if (!zieht) zrZeigen(t);
}

// ---- Bedienung ----
const press = (b, v) => b.setAttribute('aria-pressed', v);
$('cams').innerHTML = CAMS.map((c, i) => `<button id="c${i}" aria-pressed="${!i}">${c.n}</button>`).join('');
const pick = i => { auto = i === 0; camI = i || 6; CAMS.forEach((_, j) => press($('c' + j), j === i)); $('c' + i).scrollIntoView({block: 'nearest', inline: 'center'}); };
CAMS.forEach((_, i) => $('c' + i).onclick = () => pick(i));
[[1, 1], [2, .25], [3, .1]].forEach(([i, v]) => $('s' + i).onclick = () => { speed = v; [1, 2, 3].forEach(j => press($('s' + j), j === i)); });
let will = false, zieht = false;      // will: soll laufen (Pause-Knopf); solange am Zeitregler gezogen wird, steht der Lauf (run) trotzdem
const setRun = v => { will = v; run = v && !zieht; $('play').textContent = v ? 'Pause' : 'Weiter'; };
$('play').onclick = () => { if (F.t >= ZEIT1) again(); setRun(!will); };
$('again').onclick = () => { again(); setRun(true); };
$('loop').onclick = () => { loop = !loop; press($('loop'), loop); };
$('vec').onclick = () => { vec = !vec; press($('vec'), vec); if (vec && ![6, 7, 11].includes(camera.i)) pick(6); };
$('snd').onclick = () => { ton.on = !ton.on; press($('snd'), ton.on); };
$('go').onclick = () => { $('intro').hidden = true; document.body.classList.remove('idle'); began = true; M.ruhe = 1; M.aus = 3; try { ton.start(); ton.c?.resume?.(); } catch (e) {} film?.wecken(); again(); setRun(true); };
// ---- Zeitregler ----
// Der spannende Teil bis zum Verlassen des Turms bekommt fast drei Viertel des Weges, der lange Flug danach den Rest.
const KNICK = [12, .73], REGLER = 1000, zr = $('zr'), zb = $('zeit');
const ort = t => t < KNICK[0] ? (t - ZEIT0) / (KNICK[0] - ZEIT0) * KNICK[1] : KNICK[1] + (t - KNICK[0]) / (ZEIT1 - KNICK[0]) * (1 - KNICK[1]);
const ortZeit = x => x < KNICK[1] ? ZEIT0 + x / KNICK[1] * (KNICK[0] - ZEIT0) : KNICK[0] + (x - KNICK[1]) / (1 - KNICK[1]) * (ZEIT1 - KNICK[0]);
for (const m of zb.querySelectorAll('[data-t]')) m.style.left = ort(+m.dataset.t) * 100 + '%';
let gewollt = null, zrPos = -1;      // vom Regler gewünschte Zeit; umgesetzt wird sie einmal je Bild
const zrText = t => zr.setAttribute('aria-valuetext', (t < 0 ? de(-t) + ' Sekunden vor' : de(t) + ' Sekunden nach') + ' dem Abheben');
function zrZeigen(t) { const p = Math.round(ort(t) * REGLER); if (p !== zrPos) { zrPos = p; zr.value = p; zb.style.setProperty('--p', p / REGLER); if (document.activeElement !== zr) zrText(t); } }
function stelle(t) { gewollt = cl(t, ZEIT0, ZEIT1); zrZeigen(gewollt); zrText(gewollt); if ($('play').textContent === 'Ende') setRun(false); }
const greifen = v => { zieht = RA.knapp = v; zb.classList.toggle('zieht', v); run = will && !v; if (!v) stelle(gewollt ?? F.t); };
const zrOrt = e => { const r = $('zbahn').getBoundingClientRect(); if (r.width) stelle(ortZeit(cl((e.clientX - r.left) / r.width))); };
zb.onpointerdown = e => { if (e.button) return; e.preventDefault(); try { zb.setPointerCapture(e.pointerId); } catch (_) {} zb._p = e.pointerId; greifen(true); zrOrt(e); };
zb.onpointermove = e => { if (zieht && e.pointerId === zb._p) zrOrt(e); };
zb.onpointerup = zb.onpointercancel = zb.onlostpointercapture = e => { if (zieht && e.pointerId === zb._p) greifen(false); };
zr.onfocus = () => zrText(F.t);
zr.oninput = () => stelle(ortZeit(zr.value / REGLER));      // Vorleseprogramme verstellen den Regler ohne Finger

const pt = new Map(), cv = $('gl');
let pinch = 0, mid = 0, moved = 0;
cv.onpointerdown = e => { pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) moved = 0; pinch = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {} };
cv.onpointermove = e => {
  const o = pt.get(e.pointerId); if (!o || !began) return;
  const dx = e.clientX - o[0], dy = e.clientY - o[1];
  moved += Math.abs(dx) + Math.abs(dy); if (moved < 5) return;
  pt.set(e.pointerId, [e.clientX, e.clientY]); grab();
  if (pt.size === 2) {
    const [p, q] = [...pt.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]), m = (p[1] + q[1]) / 2;
    if (pinch && camera.i === NF) nf.d *= pinch / d;
    else if (pinch) { fr.d *= pinch / d; fr.yl = cl(fr.yl + (m - mid) * .0022 * Math.min(120, fr.d + 15), -10, 115); }
    pinch = d; mid = m; return;
  }
  if (pt.size === 1 && camera.i === NF) { nf.a += dx * .006; nf.y += dy * .014; }
  else if (pt.size === 1) { fr.a += dx * .0075; fr.y += dy * (.05 + .0045 * Math.min(260, fr.d)); }
};
cv.onpointerup = cv.onpointercancel = e => { pt.delete(e.pointerId); pinch = 0; if (moved < 6 && began && !pt.size && !zieht) document.body.classList.toggle('clean'); };      // nicht, solange der andere Finger am Zeitregler zieht
cv.addEventListener('wheel', e => { e.preventDefault(); if (!began) return; grab(); (camera.i === NF ? nf : fr).d *= Math.exp(e.deltaY * .0011); }, {passive: false});
// Standortfeld: waagerecht Abstand (logarithmisch), senkrecht Höhe
const PW = 132, PH = 168, pX = d => 26 + Math.log(d / 7.6) / Math.log(1500 / 7.6) * (PW - 36), pY = y => PH - 20 - (y + 14) / 152 * (PH - 30), pad = $('pad');
function showDot() { $('dot').setAttribute('cx', cl(pX(fr.d), 26, PW - 8)); $('dot').setAttribute('cy', cl(pY(fr.y), 8, PH - 20)); }
const spot = e => {
  const r = pad.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * PW, y = (e.clientY - r.top) / r.height * PH;
  if (camera.i !== FR) grab();
  fr.d = 7.6 * Math.exp(cl((x - 26) / (PW - 36)) * Math.log(1500 / 7.6)); fr.y = cl((PH - 20 - y) / (PH - 30) * 152 - 14, -14, 140);
  fr.yl = mix(cl(fr.y, 1.5, 103), 42, cl(Math.log(fr.d / 14) / Math.log(12)));
};
pad.onpointerdown = e => { e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch (_) {} pad._d = 1; spot(e); };
pad.onpointermove = e => { if (pad._d) spot(e); };
pad.onpointerup = pad.onpointercancel = () => { pad._d = 0; };
$('fly').onclick = () => { grab(); fr.fly = !fr.fly; fr.y += (fr.fly ? -1 : 1) * rocket.position.y; press($('fly'), fr.fly); };
addEventListener('keydown', e => { if (e.target.tagName === 'BUTTON' && e.key === ' ') return; if (e.key === ' ') { e.preventDefault(); setRun(!will); } if (e.key >= '0' && e.key <= '9') pick(+e.key); if (e.key === 'r') again();
  const d = {ArrowLeft: -.25, ArrowRight: .25, PageDown: -2, PageUp: 2}[e.key]; if (d && began && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); stelle((gewollt ?? F.t) + d); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && began) setRun(false); });
// Vibrationsmotor (Android) und zitternde Anzeige
let vt = 0;
function rumble(now) {
  const A = run ? (camera.A || 0) : 0;
  $('top').style.transform = A > .05 && !calm ? `translate(${(Math.random() - .5) * A * 9}px,${(Math.random() - .5) * A * 9}px)` : '';
  if (now - vt > 240 && navigator.vibrate) { vt = now; try { if (A > .04) { const on = Math.round(30 + 200 * Math.min(1, A)); navigator.vibrate([on * .4, 8 + Math.random() * 20, on * .6]); } } catch (e) {} }
}
$('bb').onclick = () => { beben = !beben; press($('bb'), beben); };
press($('bb'), beben);

// ---- Schleife und Güteregelung ----
// Etwa jede halbe Sekunde wird Bilanz gezogen: mittlerer Abstand der Bilder und Rechenzeit im Hauptprozess.
// Schafft das Gerät keine rund 45 Bilder je Sekunde, sinkt die Güte stufenweise: solange Rauch im Bild ist, abwechselnd die des Rauchs
// und die des Bildes, sonst nur die des Bildes (Auflösung, Kantenglättung). Liegt es am Rechnen statt am Zeichnen, hilft weniger
// Auflösung nicht; dann sinken Teilchenzahl und Schattentakt.
const RAUCH_ST = [[.34, 48, 20], [.30, 42, 18], [.26, 34, 14], [.22, 28, 12]];        // Auflösung des Rauchs, Schritte durch den Rauch, Schritte im Abgasstrahl
const BILD_ST = [q => { q.aa = Math.min(q.aa, 2); }, q => { q.dpr = Math.min(q.dpr, 1.4); q.cap = Math.min(q.cap, 500); }, q => { q.dpr = Math.min(q.dpr, 1.25); }, q => { q.dpr = Math.min(q.dpr, 1.1); q.cap = Math.min(q.cap, 380); },
  q => { q.dpr = Math.min(q.dpr, 1); }, q => { q.aa = 0; }, q => { q.dpr = Math.min(q.dpr, .85); }];
const Q0 = {...Q};
const RECHEN_ST = [q => { q.cap = Math.min(q.cap, 400); q.sch = Math.max(q.sch, 3); }, q => { q.cap = Math.min(q.cap, 250); q.sch = Math.max(q.sch, 4); }];
const M = {dts: [], t: 0, js: 0, ruhe: 1.2, aus: 3, bps: 0, ms: 0, schlecht: 0, r: 0, b: 0, c: 0, dran: 0};
function stufe(rechnen) {
  const vor = JSON.stringify(Q), kappe = Q.cap;
  const bild = () => { while (M.b < BILD_ST.length && JSON.stringify(Q) === vor) BILD_ST[M.b++](Q); };
  const rauch = () => { while (M.r < RAUCH_ST.length && JSON.stringify(Q) === vor) { const [vs, vst, st] = RAUCH_ST[M.r++]; Q.vs = Math.min(Q.vs, vs); Q.vst = Math.min(Q.vst, vst); Q.steps = Math.min(Q.steps, st); } };
  if (rechnen) { while (M.c < RECHEN_ST.length && JSON.stringify(Q) === vor) RECHEN_ST[M.c++](Q); }
  else if (RA.any && (M.dran++ % 2 === 0 || M.b >= BILD_ST.length)) { rauch(); bild(); }
  else { bild(); if (RA.any) rauch(); }
  if (JSON.stringify(Q) === vor) return false;
  if (Q.cap < kappe) { pi = 0; for (let i = Q.cap; i < MAXP; i++) P[i].on = 0; }
  size(); return true;
}
function regeln(raw, js) {
  const neu = () => { M.dts.length = 0; M.t = M.js = 0; };
  if (raw > 1.5 || document.hidden) { M.ruhe = Math.max(M.ruhe, .5); M.aus = 2; neu(); return; }      // Pause oder anderer Tab
  if (M.ruhe > 0 || M.aus > 0) { M.ruhe -= raw; M.aus--; neu(); return; }                             // nach Start oder Stufenwechsel kurz nicht messen
  M.dts.push(raw); M.t += raw; M.js += js;
  if (M.t < .5 || M.dts.length < 3) return;
  // Maßgeblich ist der Abstand, den sieben von zehn Bildern einhalten: Einzelne Ruckler zählen nicht, regelmäßig verpasste Bilder schon.
  const n = M.dts.length, ms = M.js / n; M.bps = n / M.t; M.ms = ms;
  const dt = M.dts.sort((x, y) => x - y)[Math.min(n - 1, Math.floor(n * .7))]; neu();
  if (dt > .0235) {                                                               // langsamer als etwa 43 Bilder je Sekunde
    if (!M.fest && (++M.schlecht >= (M.b + M.r + M.c > 0 ? 1 : 2) || dt > .036)) {      // der erste Schritt braucht zwei schlechte Messungen, danach genügt eine
      M.schlecht = 0; const rechnen = ms > dt * 550;                              // über die Hälfte der Zeit geht im Hauptprozess drauf
      if (M.dt0 === undefined) M.dt0 = dt;
      if (!rechnen && (Q.dpr / Q0.dpr) ** 2 <= .55 && dt > M.dt0 * .9) {
        // Halb so viele Bildpunkte und trotzdem nicht schneller: Das Gerät begrenzt selbst (Stromsparen: 30 Bilder je Sekunde).
        // Dann bringt weniger Güte nichts; gute Güte wiederherstellen und dabei bleiben.
        Object.assign(Q, {dpr: Math.min(Q0.dpr, 1.4), aa: 2, vs: Math.min(Q0.vs, .34), vst: Math.min(Q0.vst, 48), steps: Math.min(Q0.steps, 20), cap: Math.min(Q0.cap, 500)}); M.fest = true; size();
      } else if (stufe(rechnen) && dt > .055 && !rechnen) stufe(false);           // weit weg vom Ziel: zwei Stufen auf einmal
      M.ruhe = .35; M.aus = 3;
    }
  } else M.schlecht = 0;
  messZeile();
}
// Tippen auf die Uhr blendet die Messwerte ein: Bilder je Sekunde, Rechenzeit je Bild, Zeit für ein Filmbild, Gütestufe, Grafikkarte
let messEl = null, messGpu = '';
function messZeile() {
  if (!messEl) return;
  messEl.textContent = `${Math.round(M.bps)} Bilder/s · Rechnen ${M.ms.toFixed(0)} ms · Film ${(RA.msFilm || 0).toFixed(1)} ms${RA.roh ? ' (Helligkeit)' : ''}\nGüte ${Q.dpr.toFixed(2)} · Rauch ${Q.vs.toFixed(2)}/${Q.vst} · Glättung ${Q.aa} · Ballen ${Q.cap}${M.fest ? ' · fest' : ''}\n${messGpu}`;
  RA.msFilm = 0;
}
$('clock').style.pointerEvents = 'auto';
$('clock').addEventListener('click', () => {
  if (messEl) { messEl.remove(); messEl = null; return; }
  if (!messGpu) { try { const gl = ren.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); messGpu = String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).slice(0, 60) + ' · Film: ' + (film ? film.art : '–'); } catch (e) { messGpu = '–'; } }
  messEl = document.createElement('div'); messEl.style.cssText = 'font-size:12px;line-height:1.35;opacity:.9;margin-top:4px;white-space:pre-line;max-width:74vw';
  $('ev').after(messEl); messZeile();
});
function frame(now) {
  requestAnimationFrame(frame);
  const raw = (now - last) / 1000; last = now;
  const t0 = performance.now();
  const dt = Math.min(.06, Math.max(0, raw)); rawDt = dt;
  if (gewollt !== null) { (zieht ? springe : nachholen)(gewollt); gewollt = null; }
  if (run) {
    const vor = F.t; sim(dt * speed);
    // Die Schleife beginnt bei T+11 s von vorn. Wer weiter vorgezogen hat, sieht den Flug bis zum Ende.
    if (loop && (vor <= 11 && F.t > 11 || F.t >= ZEIT1)) again(); else if (F.t >= ZEIT1) { setRun(false); $('play').textContent = 'Ende'; }
  }
  else if (!began) simClock += dt;
  camera(dt * speed); draw(); if (began) hud(); rumble(now); ton.set(camera.p || 0, dist, speed, run);
  regeln(raw, performance.now() - t0);
}

// ---- Laden ----
const img = (u, srgb) => new Promise((r, j) => new THREE.TextureLoader().load(DATEI(u), t => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; r(t); }, undefined, j));
const geladen = {};
async function hole(url) {            // Datei mit Fortschrittsanzeige laden
  const res = await fetch(DATEI(url)); if (!res.ok) throw Error(url + ' ' + res.status);
  const rd = res.body.getReader(), ch = [];
  for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); geladen[url] = (geladen[url] || 0) + value.length; $('go').textContent = 'Lädt … ' + de(Object.values(geladen).reduce((a, b) => a + b, 0) / 1e6, 1) + ' MB'; }
  return new Blob(ch);
}
(async () => {
  try {
    const bilder = [img('saturn.jpg', true), img('rauch_a.jpg'), img('rauch_b.jpg'), img('rauch_alpha.jpg'), img('karte_nah.jpg', true), img('karte_fern.jpg', true), img('karte_wasser.jpg')];
    await MeshoptDecoder.ready;          // das Modell ist komprimiert
    const [modell, filmBlob] = await Promise.all([hole('apollo.glb'), hole('rauch.mp4')]);
    const glb = await modell.arrayBuffer();
    const [haut, A, B, AL, nah, fern, wasser] = await Promise.all(bilder);
    sU.sA.value = A; sU.sB.value = B; sU.sL.value = AL;
    for (const t of [nah, fern, wasser]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true; }
    U.nah.value = nah; U.fern.value = fern; U.wasser.value = wasser;
    haut.flipY = false; haut.wrapS = THREE.RepeatWrapping; haut.anisotropy = 8;
    const lader = new GLTFLoader(); lader.setMeshoptDecoder(MeshoptDecoder);
    const g = await new Promise((r, j) => lader.parse(glb, '', r, j));
    g.scene.updateMatrixWorld(true);
    for (const o of [...g.scene.children]) {
      o.traverse(m => {
        if (!m.isMesh) return;
        const name = m.material.name, neu = MT[name] || MT.grey, alt = m.material.map;
        if (alt && (name === 'paint' || name === 'sm') && !neu.map) { const t = haut.clone(); t.offset.copy(alt.offset); t.repeat.copy(alt.repeat); t.needsUpdate = true; neu.map = t; }
        m.material = neu; m.castShadow = m.receiveShadow = true;
      });
      if (o.name === 'rocket') rocket.add(o, crust);
      else if (o.name.startsWith('f1')) {
        rocket.add(o); const T = F1[+o.name.slice(-1)], L = o.name.startsWith('f1fein') ? T.fein : T.grob;
        o.traverse(m => { if (m.isMesh) { m.userData.mat = m.material; L.push(m); if (L === T.fein) m.castShadow = false; } });
      } else { scene.add(o); parts[o.name] = o; }
    }
    // Umgebungslicht aus dem Himmel
    const pm = new THREE.PMREMGenerator(ren), es = new THREE.Scene(), gr = new THREE.Mesh(new THREE.CircleGeometry(900, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: new THREE.Color(.16, .16, .11)}));
    es.add(skyB.clone()); gr.position.y = -20; es.add(gr);
    scene.environment = pm.fromScene(es, 0, .1, 40000).texture; scene.environmentIntensity = .75;
    // Rauchfilm
    film = await Film.oeffnen(await filmBlob.arrayBuffer());
    await RA.eichen(film);
    size(); pose(); sim(1e-3); springe(bahn.T0); camera(0);
    // Shader vorab übersetzen, damit der Start nicht ruckt (höchstens 10 s warten)
    $('go').textContent = 'Bereitet vor …';
    await Promise.race([Promise.all([ren.compileAsync(scene, cam), ren.compileAsync(fxS, cam)]).catch(() => {}), new Promise(r => setTimeout(r, 10000))]);
    $('go').textContent = 'Zünden'; $('go').disabled = false;
    requestAnimationFrame(n => { last = n; frame(n); });
  } catch (e) { console.error(e); $('go').textContent = 'Laden fehlgeschlagen: ' + (e.message || e); }
})();
