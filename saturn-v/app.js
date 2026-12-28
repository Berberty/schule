// Start der Saturn V (Apollo 11) von Rampe 39A: Ablauf, Darstellung und Bedienung.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {flame, MDOT} from './physik.js';
import {bahn, HOCH, ZEIT0, ZEIT1} from './zeit.js';
import {Ton} from './ton.js';
import {Film} from './film.js';
import {Rauch, MARSCH, VOLQ, wirbel, rauchStand, ausklang} from './rauch.js';
import {Schwaden} from './schwaden.js';
import {Fahne} from './russ.js';
import {strahl, zuendfeuer, feuerStand, strahlLang, FE} from './feuer.js';
import {Eis} from './eis.js';
import {GY, SUN, FOG, U, SKY, MT, einbau, himmel, gelaende} from './welt.js';
import {pflanzen} from './umland.js';
import {Frei, WEIT} from './frei.js';

const $ = i => document.getElementById(i), V3 = THREE.Vector3;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const rnd = (a = 1, b) => b === undefined ? (Math.random() * 2 - 1) * a : a + Math.random() * (b - a);
const phone = matchMedia('(pointer:coarse)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const DECK = {x0: -35.05, x1: 13.72, z: 20.57, loch: 6.86};
const STAND = {"apollo.glb": "d043c536", "saturn.jpg": "49f92064", "karte_nah.jpg": "eff3db76", "karte_fern.jpg": "af50c3fc", "karte_weit.jpg": "57eeb6a4", "karte_wasser.jpg": "08d91c9f", "himmel.webp": "a60df84d", "pflanzen.webp": "35ea51bd", "rauch.mp4": "9374ef23", "wirbel.jpg": "3c8347c4"};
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
   if ( shadowRadius > 1.5 ) { shadow = 0.0;      // nahe Ansichten: über 3 × 3 Kartenpunkte gemittelt, die Schattenkante wird weich statt gezackt
    for ( int n = 0; n < 16; n ++ ) { ivec2 o = ivec2( n & 3, n >> 2 ); vec2 w = vec2( o.x == 0 ? 1.0 - f.x : o.x == 3 ? f.x : 1.0, o.y == 0 ? 1.0 - f.y : o.y == 3 ? f.y : 1.0 ); shadow += w.x * w.y * texture2DCompare( shadowMap, uv + ( vec2( o ) - 1.0 ) * texelSize, shadowCoord.z ); }
    shadow /= 9.0; } else
   shadow = mix( mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( texelSize.x, 0.0 ), shadowCoord.z ), f.x ),
    mix( texture2DCompare( shadowMap, uv + vec2( 0.0, texelSize.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ), f.x ), f.y );
  ` + c.slice(j);
}
// Güte: dpr Auflösung, vs Auflösung des Rauchs, vst Schritte durch den Rauch, steps Schritte im Abgasstrahl,
// aa Kantenglättung (Abtastwerte je Bildpunkt), sch Schattentakt (jedes wievielte Bild die Schatten neu gerechnet werden)
const Q = {dpr: Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75), fx: .5, steps: phone ? 22 : 32, vs: phone ? .4 : .5, vst: phone ? 48 : 96, aa: 4, sch: phone ? 2 : 1};
const scene = new THREE.Scene(), fxS = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .4, 130000);
scene.fog = new THREE.FogExp2(FOG, .00015);
const fq = {value: 7.2e-9};            // Quadrat der Trübung, für die eigenen Shader
const SUNC = new THREE.Color(1, .93, .82), sun = new THREE.DirectionalLight(SUNC, 4.2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .12;
Object.assign(sun.shadow.camera, {left: -115, right: 115, top: 112, bottom: -112, near: 10, far: 720});
sun.position.copy(SUN).multiplyScalar(320).add(new V3(-8, 28, 0)); sun.target.position.set(-8, 28, 0); scene.add(sun, sun.target);
// In den nahen Ansichten am Heck deckt die Schattenkarte nur die nächsten 34 m um die Triebwerke ab: Schattenkanten werden dreimal so fein.
// Der Ausschnitt folgt aus Ansicht und Ort der Rakete und rückt nur um ganze Kartenpunkte weiter, damit nichts flimmert.
const SX = new V3(0, 1, 0).cross(SUN).normalize(), SY = new V3().crossVectors(SUN, SX).normalize(), SP = new V3();
function schattenFenster(nah, ort) {
  const S = sun.shadow, c = S.camera; let x = 0, y = 0, w = 115, h = 112;
  if (nah) { SP.copy(ort).sub(sun.target.position); const r = 68 / 2048; w = h = 34; x = Math.round(SP.dot(SX) / r) * r; y = Math.round((SP.dot(SY) + 3) / r) * r; }
  if (c.left === x - w && c.bottom === y - h) return false;
  c.left = x - w; c.right = x + w; c.bottom = y - h; c.top = y + h; c.updateProjectionMatrix(); S.bias = nah ? -.00022 : -.0006; S.normalBias = nah ? .05 : .12; S.radius = nah ? 2 : 1; return true;
}
const hemi = new THREE.HemisphereLight(new THREE.Color(.55, .72, 1), new THREE.Color(.34, .31, .24), .35); scene.add(hemi);
const skyB = himmel(scene);
gelaende(scene); let wiese = null;      // Pflanzen kommen dazu, sobald die Karten geladen sind

// ---- Render-Ziele und Nachbearbeitung ----
const gU = {dep: {value: null}, res: {value: new THREE.Vector2()}, nf: {value: new THREE.Vector2()}, zm: {value: 1e4}};      // zm: dahinter liegt kein Bodenrauch mehr
const HF = THREE.HalfFloatType, rt = (o = {}) => new THREE.WebGLRenderTarget(4, 4, {type: HF, depthBuffer: false, ...o});
const R0 = rt({depthBuffer: true, samples: 4}); R0.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
const VR = rt({count: 2}), R1 = rt(), B1 = rt(), B2 = rt(), C1 = rt(), C2 = rt();
// An den Kanten schmaler Flächen rechnet die Kantenglättung Eckenfarben über den Rand hinaus weiter: schwarze und bunte Punkte. Deshalb begrenzt.
THREE.ShaderChunk.color_fragment = THREE.ShaderChunk.color_fragment.replace(/\bvColor\b/g, 'clamp(vColor,0.,1.)');
// Jedes Bauteil schreibt seine Entfernung z als z/(z+60) in den Alphakanal. Die Kantenglättung mittelt sie mit; so ist später an jedem
// Bildpunkt bekannt, zu welchem Anteil ihn eine dünne Strebe bedeckt (siehe mOut).
THREE.ShaderChunk.opaque_fragment += '\n#ifdef OPAQUE\ngl_FragColor.a=1./(1.+60.*gl_FragCoord.w);\n#endif\n';
// Tiefe für die gröber gerechneten Lagen: im Schachbrett abwechselnd der nächste und der fernste Punkt der überdeckten Bildpunkte.
// So kommt auch dünner Stahl vor dem Rauch sicher vor, ebenso das, was dahinter liegt.
const tief = () => { const r = new THREE.WebGLRenderTarget(4, 4, {depthBuffer: true}); r.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); return r; }, T1 = tief(), T2 = tief();
const fsC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsM = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), fsS = new THREE.Scene();
fsM.frustumCulled = false; fsS.add(fsM);
const VS = 'varying vec2 u;varying vec2 u0;void main(){u=uv;u0=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fs = (f, u) => new THREE.ShaderMaterial({depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: (f.includes('u=u0') ? 'varying vec2 u0;' : 'varying vec2 u;') + f, uniforms: u});
const mTief = fs(`uniform sampler2D dp;uniform vec2 px;uniform int n;void main(){vec2 c=floor(gl_FragCoord.xy);float s=mod(c.x+c.y,2.)<.5?1.:-1.,z=-9.;float m=float(n-1)*.5;for(int i=0;i<n*n;i++)z=max(z,s*texture2D(dp,u+px*vec2(float(i%n)-m,float(i/n)-m)).r);gl_FragDepth=z*s;gl_FragColor=vec4(1.);}`, {dp: {}, px: {value: new THREE.Vector2()}, n: {value: 3}});      // n × n Abtastungen: genug, dass keine Bildspalte ausfällt
Object.assign(mTief, {depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth, colorWrite: false});
// Helle Stellen herausziehen, weichzeichnen (Überstrahlung)
const mDown = fs(`uniform sampler2D a,b;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=u+px*vec2(float(i&1)-.5,float(i>>1)-.5);vec4 f=texture2D(b,o);s+=min(texture2D(a,o).rgb*(1.-f.a)+f.rgb,vec3(24.));}s*=.25;float l=max(s.r,max(s.g,s.b));gl_FragColor=vec4(s*smoothstep(th,th*2.5,l),1.);}`, {a: {}, b: {}, px: {value: new THREE.Vector2()}, th: {value: 1.6}});
const mBlur = fs(`uniform sampler2D a;uniform vec2 d;void main(){vec3 s=texture2D(a,u).rgb*.227;s+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.316;s+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}`, {a: {}, d: {value: new THREE.Vector2()}});
// Endbild: Druckwellen und Hitzeflimmern verzerren das Bild (Wellen nur, wo sie gröber als das Bildraster sind), Kamerazittern, Bewegungsunschärfe, Belichtung, Filmkorn.
// Liegen in einem Bildpunkt dünner Stahl und Hintergrund zusammen, bekommt jeder Anteil den Rauch, der zu seiner Entfernung gehört.
// Sonst zerfielen Masten und Streben vor der Wolke zu Strichlinien.
// Belichtung wie auf den Startfotos: Himmel und Rakete bleiben taghell (exh), nur was heller ist als weiße Flächen in der Sonne, wird zur
// Blende des Feuers (ex) hin gestaucht. Der Übergang läuft stetig über gut drei Blendenstufen.
const mOut = fs(`uniform sampler2D a,b,c,e;uniform float ex,exh,t,bl;vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
 uniform sampler2D dp,dt;uniform vec2 rf,ra,nf,mv;uniform float A,wv,wt,zm;uniform vec3 sr,cp,cr,cu,cf;uniform highp sampler3D noi;float lz(float z){return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}float ld(vec2 q){return lz(texture2D(dp,q).r);}
 vec4 rauch(vec2 u,float z0){z0=min(z0,zm);vec2 gg=u*rf-.5,i=floor(gg),k=gg-i;vec4 f=vec4(0.);float ws=0.;for(int n=0;n<4;n++){vec2 o=vec2(float(n&1),float(n>>1)),q=(i+o+.5)/rf;float w=((o.x>.5?k.x:1.-k.x)*(o.y>.5?k.y:1.-k.y)+.02),x=max(0.,abs(min(zm,lz(texture2D(dt,q).r))-z0)/z0-.1);w/=1.+40.*x+4000.*x*x;f+=texture2D(b,q)*w;ws+=w;}
  if(ws<.015)for(int n=0;n<16;n++){vec2 o=vec2(float(n%4),float(n/4))-1.,q=(i+o+.5)/rf;float x=max(0.,abs(min(zm,lz(texture2D(dt,q).r))-z0)/z0-.1),w=.3*exp(-dot(o-k,o-k))/(1.+40.*x+4000.*x*x);f+=texture2D(b,q)*w;ws+=w;}      // Keine der vier Stellen liegt in dieser Entfernung: weiter außen suchen, sonst franst die Kante aus
  return f/ws;}
 float G(float z){return z/(z+60.);}
 // Bild und Rauch an einer Stelle zusammensetzen, an Kanten nach Anteilen getrennt
 vec3 farbe(vec2 u){float z0=ld(u);vec4 g0=texture2D(a,u),f=rauch(u,z0);vec3 c0=g0.rgb*(1.-f.a)+f.rgb;
 if(abs(g0.a-G(z0))>.004){float zn=z0,zf=z0;vec2 fern=u;for(int n=0;n<9;n++){vec2 q=u+vec2(float(n%3)-1.,float(n/3)-1.)/ra;float z=ld(q);zn=min(zn,z);if(z>zf){zf=z;fern=q;}}
  if(zf<zn*1.1&&g0.a<G(z0))for(int n=0;n<9;n++)zn=min(zn,lz(texture2D(dt,u+vec2(float(n%3)-1.,float(n/3)-1.)/rf).r));      // Strebe schmaler als ein Bildpunkt: ihre Entfernung steht ein Stück weiter
  if(zf>zn*1.1){float an=clamp((G(zf)-g0.a)/(G(zf)-G(zn)),0.,1.);if(z0<zn*1.1&&an<.1)an=1.;      // Reif und Pflanzen lassen im Alphakanal die Entfernung dahinter stehen
   vec4 fn=rauch(u,zn),ff=rauch(u,zf);c0=max(vec3(0.),g0.rgb*(1.-fn.a)+an*fn.rgb+(1.-an)*(ff.rgb+texture2D(a,fern).rgb*(fn.a-ff.a)));}}
 return c0;}
 // Dasselbe für die Bewegungsunschärfe: abseits von Kanten genügt der einfach ausgelesene Rauch
 vec3 rasch(vec2 u){vec4 f=texture2D(b,u);if(f.a>.02){vec2 i=floor(u*rf-.5);float p=1e9,q=0.;for(int n=0;n<4;n++){float z=min(zm,lz(texture2D(dt,(i+vec2(float(n&1),float(n>>1))+.5)/rf).r));p=min(p,z);q=max(q,z);}if(q>p*1.1)return farbe((floor(u*ra)+.5)/ra);}return texture2D(a,u).rgb*(1.-f.a)+f.rgb;}
 void main(){vec2 u=u0;float zq=ld(u);vec3 ray=cf+cr*(u.x*2.-1.)+cu*(u.y*2.-1.);vec3 wp=cp+ray*min(zq,900.)-sr;float r=length(wp);
 float ph=(r-340.*wt)/17.,en=texture(noi,vec3((r-340.*wt)*.0045,wp.x*.0012,wp.z*.0012)).r;float fade=wv*exp(-r/260.)*smoothstep(6.,40.,r)*(1.-smoothstep(500.,850.,zq))*(1.-smoothstep(.04,.12,fwidth(r)/17.));float sw=sin(6.2832*ph)*(.35+1.4*en);
 u+=vec2(cr.x*wp.x+cr.z*wp.z,wp.y)/max(r,1.)*sw*fade*.0035;
 vec2 hz=vec2(texture(noi,vec3(u*vec2(1.25,.9),wt*1.3)).r,texture(noi,vec3(u*vec2(1.25,.9)+3.,wt*1.5)).g)-.5;u+=hz*.0050*wv*(1.-smoothstep(30.,150.,r));
 u.x+=A*(sin(u.y*23.+wt*171.)*.0017+sin(u.y*61.-wt*233.)*.0008);u.y+=A*sin(u.y*37.+wt*197.)*.0010;
 vec3 c0=farbe(u);
 float ml=length(mv);if(ml>.0012){vec3 sm=c0;for(int n=1;n<7;n++){sm+=rasch(u+mv*((float(n)-3.5)/6.));}c0=sm/7.;}
 c0*=1.+sw*fade*.12;c0+=(texture2D(c,u).rgb*.09+texture2D(e,u).rgb*.12)*bl;vec2 q=u-.5;c0*=exh*pow(ex/exh,smoothstep(-.4,1.7,log(max(max(c0.r,max(c0.g,c0.b)),1e-4))))*(1.-.55*dot(q,q));vec3 o=pow(aces(c0),vec3(1./2.2));
 float g=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(o+(g-.5)*.022,1.);}`,
 {a: {}, b: {}, c: {}, e: {}, ex: {value: 1}, exh: {value: 1}, t: {value: 0}, bl: {value: 1}, dp: {}, dt: {}, rf: gU.res, zm: gU.zm, ra: {value: new THREE.Vector2()}, nf: gU.nf, noi: U.noi, mv: {value: new THREE.Vector2()}, A: {value: 0}, wv: {value: 0}, wt: {value: 0}, sr: {value: new V3()}, cp: {value: new V3()}, cr: {value: new V3()}, cu: {value: new V3()}, cf: {value: new V3()}});
let W = 1, Hh = 1;
let vFein = 1;      // Von weit weg füllt die Wolke nur ein Stück des Bilds: Dann wird sie doppelt so fein gerechnet, bei etwa gleicher Arbeit
function size() {
  W = innerWidth; Hh = innerHeight; ren.setPixelRatio(Q.dpr); ren.setSize(W, Hh, false);
  if (R0.samples !== Q.aa) { R0.samples = Q.aa; R0.dispose(); }
  const w = W * Q.dpr | 0, h = Hh * Q.dpr | 0;
  R0.setSize(w, h); for (const [a, k] of [[R1, Q.fx], [T1, Q.fx], [VR, Q.vs * vFein], [T2, Q.vs * vFein]]) a.setSize(Math.max(2, w * k | 0), Math.max(2, h * k | 0));
  for (const [a, k] of [[B1, 6], [B2, 6], [C1, 24], [C2, 24]]) a.setSize(Math.max(2, w / k | 0), Math.max(2, h / k | 0));
  cam.aspect = W / Hh;
}
addEventListener('resize', size);
const PRE = {transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation};

// ---- Rauch am Boden: Strömungssimulation als Volumen ----
const RA = new Rauch(ren), v3 = () => ({value: new V3()});
let film = null;
U.vol.value = RA.tex;
const rU = {dp: {value: null}, nf: gU.nf, cp: v3(), cr: v3(), cu: v3(), cf: v3(), sun: {value: SUN}, pp: v3(), pn: v3(), fogc: {value: FOG}, fq, ...RA.felder,
  zo: {value: 1}, T: {value: 0}, steps: {value: Q.vst}, jit: {value: 0}, st0: {value: new THREE.Vector4()}, aus: {value: 1}, dr: {value: 0}, ...FE};
const mVol = new THREE.ShaderMaterial({glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: MARSCH, uniforms: rU});
// Auflegen der niedriger aufgelösten Rauchlagen, ohne über die Kanten der Bauteile zu verschmieren
const mLay = fs(`uniform sampler2D a,dp,dz;uniform vec2 rs,nf;uniform float zm;float lz(float z){return min(zm,nf.x*nf.y/(nf.y-z*(nf.y-nf.x)));}
 void main(){float z0=lz(texture2D(dz,u).r);vec4 s=vec4(0.);float ws=0.;vec2 g=floor(u*rs)+.5,k=u*rs-g;      // genau auf die Mitte der Bildpunkte zielen: dazwischen mischt die Textur Rauch von beiden Seiten einer Kante
 for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y)),q=(g+o)/rs,d=abs(o-k),e=mix(.75-d*d,.5*(1.5-d)*(1.5-d),step(.5,d));float r=max(0.,abs(lz(texture2D(dp,q).r)-z0)/z0-.1),w=(e.x*e.y+.01)/(1.+40.*r+4000.*r*r);s+=texture2D(a,q)*w;ws+=w;}
 gl_FragColor=s/ws;}`, {a: {}, dp: {}, dz: {}, rs: {value: new THREE.Vector2()}, nf: gU.nf, zm: gU.zm});
Object.assign(mLay, PRE);

// ---- Abgasstrahl der fünf F-1 und Zündfeuer (feuer.js) ----
const GEOM = `uniform sampler2D dep;uniform vec2 res;uniform vec2 nf;float scD(){float z=texture2D(dep,gl_FragCoord.xy/res).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}`;
const {m: plume, u: pU} = strahl(gU, U.noi, Q.steps), zuend = zuendfeuer(gU, U.noi), uhr = {value: 0};      // uhr: laufende Zeit für das Rauschen
fxS.add(plume, zuend.m);

// ---- Kleiner Dampf ----
const sU = {fp: v3(), fi: {value: 0}};      // Ort und Stärke des Feuerscheins, für Schwaden und Eis
// Kalter Dampf an den Tanks und Rußfahne hinter der Flamme: folgen allein aus der Zeit
const schwaden = new Schwaden(fxS, PRE, {...gU, bn: rU.bn, vol: U.vol, vk: U.vk, sun: {value: SUN}, fogc: {value: FOG}, fq, fp: sU.fp, fi: sU.fi});
const fahne = new Fahne(fxS, PRE, {...gU, bn: rU.bn, sun: {value: SUN}, fogc: {value: FOG}, fq});

// ---- Eis: Reif, Schollen, Krümel, Reifschleier (eis.js). Jedes Bild folgt allein aus der Zeit. ----
let eis = null;      // entsteht beim Laden, während die Daten unterwegs sind: Das Zerbrechen der Reifschicht kostet einmal etwa eine Sekunde Rechenzeit
const eisBauen = () => new Promise((r, j) => setTimeout(() => { try { eis = new Eis({scene, fxS, phone, DECK, GEOM, gU, PRE, fq, fp: sU.fp, fi: sU.fi}); r(); } catch (e) { j(e); } }, 60));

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
  {n: 'Ferne', ...camW([1062, -22, -1452], [0, 80, 0], 6.4, {ex: .58, sh: .05, dunst: 1.7, nah: 20, vor: [15, 10]})},
  // Ganz nah an einem Außentriebwerk, fliegt mit; der Finger dreht um dieses Triebwerk
  {n: 'Triebwerk nah', ...camW([0, 0, 0], [0, 0, 0], 54, {ex: .12, sh: .8, ride: 1, um: 1})},
  // Pressetribüne am Wendebecken neben der Montagehalle, 5,6 km von der Rampe: So sahen es die Gäste. Der Schall braucht über 16 Sekunden.
  {n: 'Zuschauer', ...camW([3540, -24.6, 4330], [0, 90, 0], 10, {ex: .58, sh: .05, nah: 3, fern: 1})},
  // Aus dem Flugzeug über dem Banana River: das ganze Kap, die Küste und das Meer
  {n: 'Aus der Luft', ...camW([6900, 1900, 5600], [0, 0, 0], 15, {ex: .58, sh: .03, nah: 25, fern: 1})}];      // vor: Blickhöhe und Bildwinkel im Vorspann (Rakete steht über dem Text)
const FR = 11, NF = 13;
// Regie: bis zum Abheben nur weite Einstellungen, in denen die ganze Rakete zu sehen ist; eine einzige Nahaufnahme (Triebwerke) beim Abheben
const REG = [[-20, 12], [-5, 6], [-3.2, 9], [-1.6, 3], [.1, 1], [1.6, 9], [4.2, 6], [7.6, 5], [10.2, 4], [12.2, 6], [18, 7], [27, 8], [38, 14], [47, 7], [54, 8], [60, 7]];
const cE = new V3(), cT = new V3(); let cF = 60;      // freie Kamera: geglättete Fassung von Auge, Blickpunkt und Bildwinkel
// Höhe des Bodens: Deck, Flammengraben, Hügel der Rampe mit Auffahrt
const boden = (x, z) => {
  const X = Math.abs(x), Z = Math.abs(z);
  if (Z < 8.85 && X < 110) return GY;
  let h = -14.3 - 12.7 * Math.max((X - 68.5) / 40, (Z - 50) / 42, 0);
  if (x > 68.5 && Z < 21) h = Math.max(h, -14.3 - 12.7 * (x - 68.5) / 256);
  return Math.max(GY, h);
};
const frei = new Frei({boden, DECK}); frei.snap = true;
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
// Der Verfolger richtet das Bild steil nach oben an der Rakete aus. „Frei“ übernimmt diese Drehung und lässt sie in gut einer Sekunde ausklingen
const rolle = {w: 0, t: 9}, rR = new V3(), rO = new V3();
function uebernahme(fly) {
  rO.subVectors(tgt, eye).normalize(); rR.crossVectors(rO, tmp.set(0, 1, 0)).normalize(); rO.cross(rR).negate();      // rechts und oben, wie „Frei“ sie sieht
  rolle.w = Math.atan2(-cam.up.dot(rR), cam.up.dot(rO)); rolle.t = 0;
  frei.rakete(rocket.position, ax); frei.uebernimm(eye, tgt, camera.f, fly); cE.copy(eye); cT.copy(tgt); cF = camera.f; frei.snap = false; pick(FR);
}
function grab() {
  if (camera.i === NF) { if (auto) pick(NF); return; }
  if (camera.i === FR) return;
  const c = CAMS[camera.i || 6];
  uebernahme(!!c.ride);
}
const EVT = [[-20, 'Interne Stromversorgung, Tanks unter Druck'], [-16.2, 'Schwenkarm 2 fährt zurück'], [-8.9, 'Startsequenz der Triebwerke'], [-6.4, 'Zündung: Mitteltriebwerk'], [-6.1, 'Zündung: Außentriebwerke, paarweise'], [-5, 'Der Eispanzer reißt von den Tanks'], [-3.2, 'Schub steigt, Haltearme halten'], [-1.6, 'Alle Triebwerke mit vollem Schub'], [.3, 'Haltearme frei: Die Rakete hebt ab'], [2.5, 'Ausweichen vom Turm'], [12, 'Turm passiert'], [14, 'Neigung nach Osten'], [28, 'Leichter und schneller: Treibstoff verbrennt'], [70, 'Ende der Simulation, die Stufe brennt noch 92 s']];
const de = (x, n = 1) => x.toFixed(n).replace('.', ',').replace('-', '−');

// Alles auf die Zeit t stellen
function zeit(t) {
  bahn.bei(t, F); simClock = t - bahn.T0; pose();
  U.rs.value.y = ss(-6.2, 4, t) * (.35 + .65 * (flame(0, t) + flame(1, t) + flame(2, t) + flame(3, t) + flame(4, t)) / 5);
}
// Sprung auf eine beliebige Zeit, vorwärts oder rückwärts
function springe(t) {
  zeit(t); ton.still(); gehoert.clear(); for (const [a] of HITS) if (a + dist / 340 <= t) gehoert.add(a); kick = 0; for (const q of ['x', 'y', 'z']) J[q].p = J[q].v = 0;
  sprung = schatten = true; M.ruhe = Math.max(M.ruhe, .4); M.aus = 3;
}
const gehoert = new Set();      // Schläge, die in diesem Durchlauf schon angekommen sind
const again = () => { RA.leer(); springe(ZEIT0); camera.cut = true; frei.snap = true; };
let sprung = false, schatten = true;      // Bild ist gesprungen; Schatten müssen neu gerechnet werden
const HITS = [[-6.4, 'boom', 1.5, 1], [-6.1, 'boom', 1.6, .92], [-5.85, 'boom', 1.8, .85], [-4.7, 'boom', 1.3, .7], [.3, 'clang', 1.2, 1], [.36, 'boom', 1.7, .75], [.75, 'clang', 1, .8], [3.2, 'clang', .8, .7], [3.35, 'clang', .7, .62]];
const fp = new V3(), ax = new V3();

// ---- Ein Zeitschritt der ganzen Szene ----
function sim(dt) {
  const t = Math.min(ZEIT1, F.t + dt);
  zeit(t); if (F.h < 140) schatten = true;
  // Schläge: der Schall läuft mit 340 m/s zur Kamera, Ton und Stoß kommen entsprechend später an
  for (const [a, k, v, r] of HITS) {
    const an = a + dist / 340; if (t < an || gehoert.has(a)) continue;      // ausgelöst wird bei der Ankunft: So stimmen sie auch nach Pause, Tempo- und Kamerawechsel
    gehoert.add(a); if (t - an > .6) continue; kick += k === 'boom' ? v : .5 * v; if (run) ton.event(k, 0, v * Math.pow(Math.min(1, 120 / dist), .5), r * Math.pow(speed, .45));
  }
}

// ---- Stellung von Rakete, Turm, Armen ----
const achse = new V3();
// Schwenkarme: 1, 3 und 9 sind längst weg und liegen an der Ostseite des Turms, 2 fährt bei T−16,2 s in 8 s zurück, 4 bis 8 schwingen mit dem ersten
// Zentimeter Flug los und brauchen 6,4 bis 9 s (Zeiten: Technical Information Summary AS-506). Zuerst ziehen sie den Kopf mit den Steckplatten ein (s),
// weil das Drehlager seitlich versetzt sitzt und die Spitze sonst in die steigende Rakete schwenkt. Prüfen: node arm_frei.mjs
const armLage = (i, t) => {
  if (i < 4 || i > 8) return {a: i === 9 ? 2.85 : i === 2 ? ss(-16.2, -8.2, t) * 3.12 : 3.12, s: 1};
  const von = .02 + .02 * i, d = [6.4, 7.4, 7.7, 8.4, 9][i - 4], nach = t - von - d * .93;
  return {a: ss(von, von + d, t) * 3.12 + (nach > 0 ? .03 * Math.sin(nach * 7) * Math.exp(-nach * 1.1) : 0), s: 1 - .10 * ss(0, .9, t)};
};
function pose() {
  const t = F.t; bahn.lage(t, rocket.position, rocket.rotation, F);
  ax.set(0, 1, 0).applyEuler(rocket.rotation); rocket.updateMatrixWorld(true); U.rI.value.copy(rocket.matrixWorld).invert();
  // der Turm zittert im Schalldruck
  const T = parts.tower, z = F.throttle * (1 - ss(60, 260, F.h)), n = simClock;
  if (T) { T.rotation.z = z * (Math.sin(n * 31) * .0007 + Math.sin(n * 83) * .0005); T.rotation.x = z * (Math.sin(n * 37 + 1) * .0006 + Math.sin(n * 71) * .0004); T.position.y = z * Math.sin(n * 97) * .05; }
  rocket.rotation.z += z * (F.h < 1 ? 1 : .3) * Math.sin(n * 67) * .0004;
  for (let i = 1; i <= 9; i++) {
    const o = parts['arm' + i]; if (!o) continue;
    const q = armLage(i, t); o.rotation.y = q.a + z * .004 * Math.sin(n * (53 + i * 7) + i); o.scale.x = q.s;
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
  if (i !== camera.i) { camera.i = i; camera.cut = true; ansicht(i); }
  const c = CAMS[i], rp = rocket.position, h = F.h;
  eye.set(...c.p); tgt.set(...c.l);
  let f = c.f;
  // Vorspann: weiter gefasst, die Rakete steht über dem Text. Ab dem Start (T−8) fährt die Kamera ruhig heran und schwenkt nach oben.
  if (c.vor) {
    const k = ss(-8, -6.8, F.t), breit = cam.aspect >= 1;      // erst der Schwenk, dann die Fahrt heran
    tgt.y = mix(c.vor[0], c.l[1] - (breit ? 18 : 0), k); f = mix(c.vor[1], c.f, ss(-8, -5.4, F.t));      // im Querformat bleibt die Rampe im Bild
    if (breit) tgt.addScaledVector(tmp.subVectors(tgt, eye).cross(cam.up).normalize(), -95 * (1 - k));      // Vorspann im Querformat: Rakete rechts, Text links
  }
  cam.up.set(0, 1, 0);
  if (c.um) naheEye();
  if (c.ride) { eye.applyMatrix4(rocket.matrixWorld); tgt.applyMatrix4(rocket.matrixWorld); }
  if (c.track) {
    tgt.set(rp.x, rp.y + 35, rp.z).addScaledVector(ax, -18 * ss(20, 200, h));
    const d = eye.distanceTo(tgt); f = 2 * Math.atan(105 * (1 + ss(200, 2500, h) * .5) / d) * 57.3;
    cam.up.lerp(ax, ss(.5, .85, (tgt.y - eye.y) / d)).normalize();     // steil nach oben: das Bild richtet sich an der Rakete aus
  }
  if (c.fern) {      // Der Blick hebt sich erst, wenn die Rakete höher steigt; dann wird das Bild weiter, damit auch die Fahne hineinpasst
    const q = i === 14 ? ss(150, 2600, h) : ss(400, 4000, h), hoch = i === 14 ? Math.max(0, rp.y - 130) : Math.max(0, rp.y - 500);
    tgt.set(rp.x * .8, c.l[1] + hoch * (1 - .16 * q), rp.z * .8); f = c.f * (1 + (i === 14 ? 1.1 : .55) * q);
  }
  if (i === 6) { tgt.y += Math.min(h * .62, 330); f = c.f + Math.min(26, h * .075); }
  if (i === 5) tgt.lerp(tmp.set(rp.x, rp.y + 30, rp.z), ss(20, 95, h));
  if (i === 4) tgt.y += ss(12, 60, h) * 18;
  if (i === 3) tgt.y += ss(-1, 9, F.t) * 26 + (cam.aspect < 1 ? 17 : 0);
  if (i === 1) tgt.y += Math.min(9, h * .5);
  if (i === 10) tgt.y -= ss(0, 14, h) * 22;
  let sh = c.sh, ex = c.ex, nah = 0; const quer = cam.aspect < 1 ? Math.min(1.55, 1 / cam.aspect) : 1;      // im Hochformat wird der Bildwinkel größer
  if (c.free) {
    frei.rakete(rp, ax); frei.H = Hh; frei.quer = quer; frei.aspekt = cam.aspect; f = frei.stand(eye, tgt);
    const e = frei.snap ? 1 : 1 - Math.exp(-rawDt * 11);
    if (!frei.snap) { tmp.subVectors(rp, camera.rp); if (frei.fly) cE.add(tmp); if (frei.fly || frei.folgt) cT.add(tmp); }      // mit der Rakete mit, ohne hinterherzuhinken
    frei.snap = false; cE.lerp(eye, e); cT.lerp(tgt, e); cF += (f - cF) * e; eye.copy(cE); tgt.copy(cT); f = cF;
    const d = Math.max(8, Math.hypot(eye.x - rp.x, eye.z - rp.z)), q = cl(Math.log(d / 10) / Math.log(40)), w = ss(500, 2500, d);
    sh = mix(mix(1, .3, q), .05, w); ex = mix(mix(.13, .40, q), .58, w);
    nah = d > 150 ? Math.max(3, Math.min(d / 400, (eye.y - GY) / 3)) : .5;      // von weitem darf die vordere Schnittebene weiter weg liegen: genauere Tiefen
  }
  camera.rp.copy(rp);
  camera.f = f; if (quer > 1) f = 2 * Math.atan(Math.tan(f / 114.6) * quer) * 57.3;
  cam.fov = Math.min(100, f);
  // Schall läuft mit 340 m/s: Erschütterung und Ton kommen verspätet an
  fp.copy(rp).addScaledVector(ax, -20); dist = c.ride ? 45 : Math.max(10, eye.distanceTo(fp)); tempoNachOrt(c);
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
  cam.position.copy(eye); cam.lookAt(tgt); if (c.free && rolle.t < 1.2) { rolle.t += rawDt; cam.rotateZ(rolle.w * (1 - ss(0, 1.2, rolle.t))); }
  const fz = cam.fov / 60; cam.updateMatrixWorld();
  const rx = (w(83, 131, .3) * .016 + w(23, 37, 1.3) * .011) * A + J.x.p * .075, ry = (w(97, 149, 1.7) * .016 + w(19, 31, .7) * .011) * A + J.y.p * .075, rz = (w(61, 113, 2.9) * .013 + w(13, 29, 2) * .009) * A + J.z.p * .06;
  cam.rotateX(rx * fz); cam.rotateY(ry * fz); cam.rotateZ(rz);
  const near1 = c.track || i === 6 || c.free ? 1 : .55;
  cam.position.x += w(71, 127, 4) * A * .09 * near1; cam.position.y += w(89, 139, 5) * A * .13 * near1 + J.x.p * .2; cam.fov *= 1 + w(47, 79, 6) * A * .018;
  mv.set(ry * fz - mvl.x, -(rx * fz - mvl.y)); mvl.set(ry * fz, rx * fz); mv.multiplyScalar(-1 / (cam.fov / 57.3)); mv.multiplyScalar(Math.min(1, .008 / Math.max(.004, rawDt))); if (mv.length() > .026) mv.setLength(.026); if (sprung) mv.set(0, 0);
  cam.near = nah || c.nah || (c.track ? 20 : i === 6 ? 3 : .5); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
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
// Maße des Abgasstrahls zur Zeit t: Länge L, Radien des Kegels, Feuer auf dem Deck, Lauf der Wirbel (n = laufende Zeit, Weg je Sekunde mal Feinheit)
function strahlStand(L, fm, h, y) {
  const u = pU, wt = 1 + .6 * ss(2500, 8000, h), n = simClock;
  u.L.value = L; u.wt.value = wt; u.mp.value = fm; u.hy.value = h > 260 ? 1e5 : y; u.fl.value = ss(60, 200, h); u.steps.value = Q.steps;
  u.sp.value = 3 * ss(1, 6, h) * (1 - ss(45, 110, h)); u.r0.value = 7.4 * wt + u.sp.value; u.r1.value = (9.5 + L * .115) * wt + u.sp.value;
  u.ph.value.set(n * 330 * .018 % 1, n * 170 * .0165 % 1, n * 260 * .06 % 1, n * 190 * .034 % 1);
}
// Trübung der Luft. Von weit weg gesehen ist die Luft im Modell klarer als am Starttag (Sicht rund 16 km), sonst bliebe von der Rakete nichts übrig:
// Bis zur Rampe geht höchstens ein Viertel des Lichts verloren. Steil nach oben schaut man rasch über die Dunstschicht hinaus.
function dunst(c) {
  const y = cam.position.y; let d = .00015 * (c.dunst || 1) * (1 - .6 * ss(500, 6000, y)); U.duft.value = c.free || c.fern ? 1 : 0;
  if (c.free || c.fern) { cam.getWorldDirection(vA); d = Math.min(d, mix(.55, .4, ss(500, 5000, y)) / Math.max(1, cam.position.length())) * (1 - .8 * ss(.10, .55, vA.y)); }
  return d;
}
const vA = new V3(), M4 = new THREE.Matrix4();
function draw() {
  const t = F.t, h = F.h, p = F.throttle || 0, rp = rocket.position;
  const fm = cl([0, 1, 2, 3, 4].reduce((a, i) => a + flame(i, t), 0) / 5), fk = 1 + .16 * Math.sin(simClock * 57) + .12 * Math.sin(simClock * 91 + 2) + .10 * Math.sin(simClock * 23);
  U.rs.value.x = mix(.33, 1, ss(-6, 7, t)); U.ruz.value = Math.max(0, t + 6.4) / 29.8;
  skyB.position.copy(cam.position); skyB.material.uniforms.alt.value = ss(1500, 9000, cam.position.y); scene.fog.density = dunst(CAMS[camera.i]); fq.value = scene.fog.density ** 2;
  // Abgasstrahl
  const L = fm < 1 ? mix(14, strahlLang(h), fm) : strahlLang(h);
  uhr.value = U.gt.value = simClock % 600; U.pw.value = pU.pw.value = [0, 1, 2, 3, 4].map(i => flame(i, t));
  strahlStand(L, fm, h, rp.y); feuerStand({t, h, L, fm, fk, rp, ax});
  plume.visible = fm > .01; plume.matrix.copy(rocket.matrixWorld); plume.matrixWorldNeedsUpdate = true;
  vA.copy(cam.position); pU.cl.value.copy(rocket.worldToLocal(vA)); cam.getWorldDirection(pU.fwd.value); zuend.stand(t, simClock, pU.fwd.value, Q.steps, 1 - ss(22, 50, vA.length()));
  // Rauchvolumen auf den Stand der Zeit bringen
  if (film) { RA.traege = run && speed < .5; RA.update(t, film); }      // in der Zeitlupe genügt es, die Volumen jedes zweite Bild neu zu mischen
  U.vk.value.set(RA.any ? 1 : 0, 1);
  schwaden.zeit(t); fahne.zeit(t, cam, R1.height, Math.round(Q.steps * .8));
  sU.fp.value.set(rp.x, h < 40 ? mix(-14, h - 20, ss(5, 40, h)) : h - 30, rp.z); sU.fi.value = fm * (h < 30 ? 11 : 17) * fk;
  // Eis
  eis.zeige(t, rocket, h, p, cam, Hh * Q.dpr);
  // Kraftpfeile, Angriffspunkt etwa im Schwerpunkt; 1,5 m je MN
  if (vec && F.W && !CAMS[camera.i].ride) {
    const by = rp.y + 48, x = rp.x + 11;
    aT.position.set(x, by, rp.z); aG.position.set(x, by, rp.z); aR.position.set(x + 7, by, rp.z);
    aT.set(AK * F.T / 1e6); aG.set(-AK * F.W / 1e6); aR.set(F.free ? AK * F.m * F.a / 1e6 : 0); aT.rotation.copy(rocket.rotation);
    vA.copy(ax).multiplyScalar(F.T - (F.D || 0)); vA.y -= F.W; if (F.free && vA.y > 0) aR.quaternion.setFromUnitVectors(vB.set(0, 1, 0), vA.normalize()); else aR.rotation.set(0, 0, 0);      // Resultierende: Schub und Gewicht als Pfeile addiert, im geneigten Flug also schräg nach Osten
  } else aT.visible = aG.visible = aR.visible = false;
  // von oben nach unten; aus der Ferne sind die Pfeile klein, dann rücken die Wörter auseinander, statt übereinander zu liegen
  let frei_ = -1e9; for (const o of [lab('lT', aT, AK * F.T / 1e6), lab('lR', aR, AK * F.m * F.a / 2e6), lab('lG', aG, -AK * F.W / 1e6 + 4)].filter(Boolean).sort((a, b) => a.y - b.y)) { o.y = Math.max(o.y, frei_); frei_ = o.y + 19; o.e.style.transform = `translate(${o.x}px,${o.y}px)`; }
  if (glas) { glas.stand(F.m, calm ? 9 : Math.max(.001, rawDt)); glas.beschrifte(rocket, cam, W, Hh, vec ? -1 : 1, Hh - $('bot').offsetHeight); }
  // Szene
  draw.n = (draw.n || 0) + 1;
  if (schattenFenster(camera.i === 1 || camera.i === 2 || camera.i === NF, rp)) schatten = true;
  if (draw.n < 4 || (schatten && draw.n % Q.sch === 0)) { ren.shadowMap.needsUpdate = true; schatten = false; }
  U.sp.value.set(rp.x, rp.y, rp.z, fm * fk); if (wiese) wiese(cam, Q.aa);
  feinheit(); ren.setRenderTarget(R0); ren.clear(); ren.render(scene, cam);
  gU.dep.value = T1.depthTexture; gU.res.value.set(R1.width, R1.height); U.bp.value = 2 / R0.height; gU.nf.value.set(cam.near, cam.far); gU.zm.value = cam.position.length() + 900;
  const pass = (m, o) => { fsM.material = m; ren.setRenderTarget(o); ren.render(fsS, fsC); };
  const tiefe = r => { mTief.uniforms.dp.value = R0.depthTexture; const n = Math.max(3, Math.ceil(R0.width / r.width - .01)); mTief.uniforms.n.value = n; mTief.uniforms.px.value.set(1 / n / r.width, 1 / n / r.height); pass(mTief, r); };
  tiefe(T1);
  const tv = Math.tan(cam.fov / 114.592), e = cam.matrixWorld.elements, o = mOut.uniforms;
  for (const w of [o, rU]) { w.cp.value.copy(cam.position); w.cr.value.set(e[0], e[1], e[2]).multiplyScalar(tv * cam.aspect); w.cu.value.set(e[4], e[5], e[6]).multiplyScalar(tv); w.cf.value.set(-e[8], -e[9], -e[10]); }
  ren.setClearColor(0, 0);
  // Rauch: ein Durchlauf, zwei Lagen (hinter und vor der Rakete)
  if (RA.any) {
    { const an = 1100 / (cam.position.length() * Math.tan(cam.fov / 114.592) * cam.aspect * 2), q = an < (vFein > 1 ? .75 : .65) ? 2 : 1; if (q !== vFein) { vFein = q; for (const a of [VR, T2]) a.setSize(Math.max(2, R0.width * Q.vs * q | 0), Math.max(2, R0.height * Q.vs * q | 0)); } }
    tiefe(T2); rU.dp.value = T2.depthTexture; rU.zo.value = Math.min(1, cam.fov / 45) / vFein; rU.T.value = simClock % 260; rU.jit.value = run && speed > .5 ? (draw.n % 2) * .125 : 0; rU.steps.value = Q.vst;
    rU.pp.value.copy(rp); rU.pn.value.set(cam.position.x - rp.x, 0, cam.position.z - rp.z).normalize();
    rauchStand(t, rU.st0.value); rU.aus.value = ausklang(t); rU.dr.value = cl(t - 20, 0, 50);
    pass(mVol, VR);
  }
  const lay = x => { mLay.uniforms.a.value = x; mLay.uniforms.dp.value = T2.depthTexture; mLay.uniforms.dz.value = T1.depthTexture; mLay.uniforms.rs.value.set(VR.width, VR.height); pass(mLay, R1); };
  ren.setRenderTarget(R1); ren.clear();
  if (RA.any) lay(VR.textures[1]);
  ren.setRenderTarget(R1); ren.render(fxS, cam);
  if (RA.any) lay(VR.textures[0]);
  // Überstrahlung und Endbild
  mDown.uniforms.a.value = R0.texture; mDown.uniforms.b.value = R1.texture; mDown.uniforms.px.value.set(1 / B1.width, 1 / B1.height); mDown.uniforms.th.value = 1.3 / Math.max(.3, exNow); pass(mDown, B1);
  const bl = (s, d, x, y) => { mBlur.uniforms.a.value = s.texture; mBlur.uniforms.d.value.set(x / d.width, y / d.height); pass(mBlur, d); };
  bl(B1, B2, 1.5, 0); bl(B2, B1, 0, 1.5); bl(B1, C1, 1, 0); bl(C1, C2, 0, 1); bl(C2, C1, 2, 0); bl(C1, C2, 0, 2);
  o.a.value = R0.texture; o.dp.value = R0.depthTexture; o.dt.value = T1.depthTexture; o.ra.value.set(R0.width, R0.height); o.b.value = R1.texture; o.c.value = B1.texture; o.e.value = C2.texture;
  o.ex.value = exNow * (1 + (camera.A || 0) * .05 * Math.sin(simClock * 140)); o.exh.value = Math.max(o.ex.value, Math.min(.72, o.ex.value * 1.4 + 4 * Math.max(0, o.ex.value - .12))); o.mv.value.copy(mv); o.A.value = camera.A || 0; o.wv.value = (beben ? p * (1 - ss(150, 600, h)) : p * .3) * (camera.i === NF ? .2 : 1);      // dicht am Triebwerk liegt kaum heiße Luft dazwischen: nur wenig Flimmern
  o.wt.value = simClock % 300;
  o.sr.value.set(rp.x, Math.max(-8, h - 12), rp.z); o.t.value = performance.now() % 997 / 997;
  pass(mOut, null);
}
function lab(id, a, y) {
  const e = $(id);
  if (!a.visible) { e.hidden = true; return null; }
  vA.set(0, y, 0).applyQuaternion(a.quaternion).add(a.position).project(cam);      // am Pfeil entlang, auch wenn er mit der Rakete geneigt ist
  e.hidden = vA.z > 1 || Math.abs(vA.x) > 1.1; return e.hidden ? null : {e, x: (vA.x * .5 + .5) * W + 10, y: (-vA.y * .5 + .5) * Hh - 10};
}
const last_ = {}, put = (i, v) => { if (last_[i] !== v) { last_[i] = v; $(i).textContent = v; } };
// Dritter Balken: jede Kraft hat ihre eigene Farbe. Blau ist wie beim Kraftpfeil der Resultierenden.
const DRITTE = {Auflage: '#4b8b5a', Haltekraft: '#ff2fa0', Resultierende: '#4fb3e8'};
const strecke = m => m < 1000 ? Math.round(m) + '\u00a0m' : de(m / 1000, 1) + '\u00a0km', vB = new V3();
function hud() {
  const t = F.t;
  put('clock', 'T' + (t < 0 ? '−' : '+') + de(Math.abs(t)));
  let e = ''; for (const [a, s] of EVT) if (t >= a) e = s; put('ev', e);
  put('dh', 'Höhe ' + strecke(F.h)); put('dv', Math.round(tempo() * 3.6) + ' km/h'); put('da', de(F.free ? F.a : 0) + ' m/s²');
  // Abstand der Kamera zur nächsten Stelle der Rakete (10 m dicke Achse, 0 bis 110 m über den Düsen)
  vB.copy(cam.position).sub(rocket.position); vB.addScaledVector(ax, -cl(vB.dot(ax), 0, 110)); put('dw', strecke(Math.max(0, vB.length() - 5)) + ' entfernt');
  const hp = camera.p || 0, dz = CAMS[camera.i].ride ? Math.max(10, cam.position.distanceTo(fp)) : dist, bis = dist / 340 - 6.4 - t;
  put('ds', hp > .01 ? '≈ ' + Math.round(Math.min(172, 204 + 10 * Math.log10(hp) - 10 * Math.log10(2 * Math.PI * dz * dz))) + ' dB hier' : dist > 700 && t > -6.4 ? bis > 0 ? 'Schall kommt in ' + Math.ceil(bis) + ' s' : 'Schall kommt an' : '');
  const T = F.T / 1e6, Wt = (F.W || F.m * 9.81) / 1e6, hold = F.hold > 1e4, x = (hold ? F.hold : F.free ? Math.abs(F.m * F.a) : F.support) / 1e6;
  for (const [i, v] of [[1, T], [2, Wt], [3, x]]) { put('n' + i, de(v) + ' MN'); $('b' + i).style.width = cl(v / 40) * 100 + '%'; }
  const art = hold ? 'Haltekraft' : F.free ? 'Resultierende' : 'Auflage';      // Resultierende erst, wenn nichts mehr hält
  if (last_.l3 !== art) $('b3').style.background = DRITTE[art];
  put('l3', art);
  if (glas && glasAn) { const q = glas.rest(F.m); put('m1', de(q.sauer / 1e3, 0) + ' t'); put('m2', de(q.kerosin / 1e3, 0) + ' t'); put('m3', de(MDOT * (F.throttle || 0) / 1e3) + ' t/s'); $('v1').style.width = $('v2').style.width = q.k * 100 + '%'; $('v3').style.width = (F.throttle || 0) * 100 + '%'; }
  if (!zieht) zrZeigen(t);
  // „Zur Rakete“ leuchtet, solange der Blick mit ihr mitgeht, und tritt hervor, wenn sie aus dem stehenden Bild geflogen ist
  const z = camera.i !== FR ? 0 : frei.folgt && !frei.fly ? 1 : frei.imBild() ? 0 : 2; if (z !== zurZ) { zurZ = z; press($('zur'), z === 1); $('zur').classList.toggle('ruf', z === 2); }
}
let zurZ = 0;

// ---- Bedienung ----
const press = (b, v) => b.setAttribute('aria-pressed', v);
// Beim ersten Mal in „Frei“ steht einige Sekunden da, wie es geht
let tippZeit = 0;
function tipp() {
  if (!began || tipp.da) return; tipp.da = true; const e = $('tipp');
  e.textContent = matchMedia('(pointer:coarse)').matches ? 'Ein Finger dreht, zwei Finger verschieben und zoomen.' : 'Ziehen dreht, die rechte Maustaste verschiebt, das Rad zoomt.';
  e.textContent += ' So bleibt die Kamera dann stehen. „Zur Rakete“ schaut ihr nach, „Mitfliegen“ nimmt dich mit.';
  e.classList.add('an'); clearTimeout(tippZeit); tippZeit = setTimeout(() => e.classList.remove('an'), 9000);
}
$('cams').insertAdjacentHTML('beforeend', CAMS.map((c, i) => `<button id="c${i}" aria-pressed="${!i}">${c.n}</button>`).join('')); $('c' + FR).after($('zur'), $('um'), $('fly'));      // was „Frei“ zusätzlich kann, steht gleich daneben in derselben Reihe
function ansicht(i) { for (const [k, v] of [['nah', i === NF], ['frei', i === FR], ['fern', !!CAMS[i].fern]]) document.body.classList.toggle(k, v); }
let vorher = 0, weitWeg = false;      // vorher: Zeitlupe, die in der Ferne verlassen wurde
const lauf = v => { speed = v; [1, .25, .1].forEach((q, j) => { const b = $('s' + (j + 1)); press(b, q === v); if (q === v) b.scrollIntoView({block: 'nearest', inline: 'nearest'}); }); };
// Von weit weg geschieht in der Zeitlupe minutenlang nichts, und der Schall käme erst nach fast drei Minuten: dort läuft alles in Echtzeit,
// zurück an der Rampe wieder die Zeitlupe von vorher. Wer selbst ein Tempo antippt, behält es. „Frei“ zählt ab 2,5 km von Rampe und Rakete.
function tempoNachOrt(c) {
  const w = !auto && (!!c.fern || !!c.free && Math.min(dist, eye.length()) > (weitWeg ? 2000 : 2500)); if (w === weitWeg) return;
  weitWeg = w; if (w) { if (speed < 1) { vorher = speed; lauf(1); } } else if (vorher) { lauf(vorher); vorher = 0; }
}
const pick = i => { auto = i === 0; camI = i || 6; if (i === FR) tipp(); else $('tipp').classList.remove('an'); press($('fly'), i === FR && frei.fly);
  CAMS.forEach((_, j) => press($('c' + j), j === i)); if (i) ansicht(i); $('c' + i).scrollIntoView({block: 'nearest', inline: i === FR ? 'start' : 'center'}); };      // „Frei“ an den linken Rand, dann passen seine drei Knöpfe daneben
CAMS.forEach((_, i) => $('c' + i).onclick = () => pick(i));
[[1, 1], [2, .25], [3, .1]].forEach(([i, v]) => $('s' + i).onclick = () => { vorher = 0; lauf(v); });
let will = false, zieht = false;      // will: soll laufen (Pause-Knopf); solange am Zeitregler gezogen wird, steht der Lauf (run) trotzdem
// Pause und Abspielen: auf allen Kräfte-Seiten dieselben Zeichen (zwei Striche, Dreieck)
const ppZeig = (b, an, ende) => { const s = an ? 'Pause' : ende ? 'Von vorn abspielen' : 'Abspielen'; if (b.title === s) return; b.title = s; b.setAttribute('aria-label', s); b.querySelector('path').setAttribute('d', an ? 'M6 4.500h4v15H6zM14 4.500h4v15h-4z' : 'M7 4.500v15l13-7.500z'); };
const setRun = v => { will = v; run = v && !zieht; ppZeig($('play'), v, (gewollt ?? F.t) >= ZEIT1); };
const umschalten = () => { if (!will && (gewollt ?? F.t) >= ZEIT1) { gewollt = null; again(); } setRun(!will); };
$('play').onclick = umschalten;
$('again').onclick = () => { again(); setRun(true); };
$('loop').onclick = () => { loop = !loop; press($('loop'), loop); };
$('vec').onclick = () => { vec = !vec; press($('vec'), vec); if (vec && ![6, 7, 11].includes(camera.i)) pick(6); };
// Gläsern: Das Innenleben wird erst beim ersten Antippen geladen, der Start läuft derweil weiter
let glas = null, glasAn = false, glasLaedt = null;
$('glas').onclick = async () => {
  glasAn = !glasAn; press($('glas'), glasAn); document.body.classList.toggle('glas', glasAn && !!glas);
  if (!glas) {
    if (glasLaedt) return; $('glas').textContent = 'Lädt …';
    glasLaedt = import('./glaesern.js').then(async m => { const g = new m.Glasrakete(rocket, hautBild, aussen); g.rest = m.rest; await g.bereit(ren, R0, scene, cam); glas = g; });
    try { await glasLaedt; } catch (e) { console.warn('Innenleben fehlt', e); glasAn = false; press($('glas'), false); $('glas').textContent = 'Nicht geladen'; glasLaedt = null; return; }
    $('glas').textContent = 'Gläsern'; document.body.classList.toggle('glas', glasAn);
  }
  glas.an(glasAn);
  // Aus der Regie heraus geht es neben die Rakete und mit ihr hinauf: Dort sieht man die Tanks groß. Eine selbst gewählte Kamera bleibt
  if (glasAn && auto) { pick(FR); $('tipp').classList.remove('an'); frei.rakete(rocket.position, ax); frei.setUm(false); press($('um'), false); frei.standort({a: -1.15, d: 78, y: 20, yl: 8, fly: true}); press($('fly'), true); frei.snap = true; }
};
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
function stelle(t) { gewollt = cl(t, ZEIT0, ZEIT1); zrZeigen(gewollt); zrText(gewollt); if (!will) setRun(false); }
const greifen = v => { zieht = RA.knapp = v; zb.classList.toggle('zieht', v); run = will && !v; if (!v) stelle(gewollt ?? F.t); };
const zrOrt = e => { const r = $('zbahn').getBoundingClientRect(); if (r.width) stelle(ortZeit(cl((e.clientX - r.left) / r.width))); };
zb.onpointerdown = e => { if (e.button) return; e.preventDefault(); try { zb.setPointerCapture(e.pointerId); } catch (_) {} zb._p = e.pointerId; greifen(true); zrOrt(e); };
zb.onpointermove = e => { if (zieht && e.pointerId === zb._p) zrOrt(e); };
zb.onpointerup = zb.onpointercancel = zb.onlostpointercapture = e => { if (zieht && e.pointerId === zb._p) greifen(false); };
zr.onfocus = () => zrText(F.t);
zr.oninput = () => stelle(ortZeit(zr.value / REGLER));      // Vorleseprogramme verstellen den Regler ohne Finger

// ---- Finger und Maus auf dem Bild ----
// Ein Finger dreht, zwei Finger verschieben und gehen näher oder weiter. Maus: ziehen, mit rechter Taste oder Umschalt verschieben, Rad.
const pt = new Map(), cv = $('gl');
let pinch = 0, mx = 0, my = 0, moved = 0;
// Weit weg vom Triebwerk gezogen: Aus „Triebwerk nah“ wird die freie Kamera, die an derselben Stelle weitermacht
const hinaus = () => { if (camera.i !== NF || nf.d <= 7.5) return false; uebernahme(true); return true; };
cv.oncontextmenu = e => e.preventDefault();
cv.addEventListener('touchstart', e => e.preventDefault(), {passive: false});      // sonst hält der Browser schnelles Drehen für Schwung und verschluckt das nächste Antippen eines Knopfes
cv.onpointerdown = e => { pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) moved = 0; pinch = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {} };
cv.onpointermove = e => {
  const o = pt.get(e.pointerId); if (!o || !began) return;
  const dx = e.clientX - o[0], dy = e.clientY - o[1];
  moved += Math.abs(dx) + Math.abs(dy); if (moved < 5) return;
  pt.set(e.pointerId, [e.clientX, e.clientY]); grab();
  if (pt.size === 2) { zwei = true; return; }      // beide Finger melden sich einzeln; ausgewertet wird einmal je Bild, wenn beide neuen Orte da sind
  if (pt.size !== 1) return;
  if (camera.i === NF) { nf.a += dx * .006; nf.y += dy * .014; return; }
  if (e.buttons & 6 || e.shiftKey) frei.schieben(dx, dy); else frei.drehen(dx, dy);
};
let zwei = false;
function zweiFinger() {
  if (!zwei) return; zwei = false;
  if (pt.size === 2) {
    const [p, q] = [...pt.values()], d = Math.max(20, Math.hypot(p[0] - q[0], p[1] - q[1])), x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2;
    if (pinch && camera.i === NF) { nf.d *= pinch / d; hinaus(); }
    else if (pinch) { frei.schieben(x - mx, y - my); frei.zoomen(pinch / d, x - W / 2, y - Hh / 2); }
    pinch = d; mx = x; my = y;
  }
}
cv.onpointerup = cv.onpointercancel = e => { zweiFinger(); pt.delete(e.pointerId); pinch = 0; if (moved < 6 && began && !pt.size && !zieht) document.body.classList.toggle('clean'); };      // nicht, solange der andere Finger am Zeitregler zieht
cv.addEventListener('wheel', e => {
  e.preventDefault(); if (!began) return; grab(); const k = Math.exp(cl(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * .0011);
  if (camera.i === NF) { nf.d *= k; hinaus(); } else { frei.zoomen(k, e.clientX - W / 2, e.clientY - Hh / 2); }
}, {passive: false});
$('fly').onclick = () => { const soll = camera.i !== FR || !frei.fly; grab(); if (camI !== FR) return; frei.rakete(rocket.position, ax); frei.setFly(soll); press($('fly'), soll); };
$('zur').onclick = () => { const an = camera.i === FR && frei.folgt && !frei.fly; grab(); if (camera.i !== FR && camI !== FR) return; frei.rakete(rocket.position, ax); if (an) frei.halt(); else frei.zurRakete(); };      // noch einmal: Der Blick bleibt stehen
$('um').onclick = () => { grab(); frei.rakete(rocket.position, ax); frei.setUm(!frei.um); press($('um'), frei.um); };
addEventListener('keydown', e => { if (e.target.tagName === 'BUTTON' && e.key === ' ') return; if (e.key === ' ' && began) { e.preventDefault(); if (!e.repeat) umschalten(); } if (e.key >= '0' && e.key <= '9') pick(+e.key); if (e.key === 'r') { again(); setRun(will); }
  const nah = {'+': .85, '-': 1.18}[e.key]; if (nah && began && !e.ctrlKey && !e.metaKey) { grab(); if (camera.i === NF) nf.d *= nah; else { frei.zoomen(nah); } }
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
// Auflösung nicht; dann werden die Schatten seltener neu gerechnet.
const RAUCH_ST = [[.34, 48, 20], [.30, 42, 18], [.26, 34, 14], [.22, 28, 12]];        // Auflösung des Rauchs, Schritte durch den Rauch, Schritte im Abgasstrahl
const BILD_ST = [q => { q.aa = Math.min(q.aa, 2); }, q => { q.dpr = Math.min(q.dpr, 1.4); }, q => { q.dpr = Math.min(q.dpr, 1.25); }, q => { q.dpr = Math.min(q.dpr, 1.1); },
  q => { q.dpr = Math.min(q.dpr, 1); }, q => { q.aa = 0; }, q => { q.dpr = Math.min(q.dpr, .85); }];
const Q0 = {...Q};
const RECHEN_ST = [q => { q.sch = Math.max(q.sch, 3); }, q => { q.sch = Math.max(q.sch, 4); }];
const M = {dts: [], t: 0, js: 0, ruhe: 1.2, aus: 3, bps: 0, ms: 0, schlecht: 0, r: 0, b: 0, c: 0, dran: 0};
function stufe(rechnen) {
  const vor = JSON.stringify(Q);
  const bild = () => { while (M.b < BILD_ST.length && JSON.stringify(Q) === vor) BILD_ST[M.b++](Q); };
  const rauch = () => { while (M.r < RAUCH_ST.length && JSON.stringify(Q) === vor) { const [vs, vst, st] = RAUCH_ST[M.r++]; Q.vs = Math.min(Q.vs, vs); Q.vst = Math.min(Q.vst, vst); Q.steps = Math.min(Q.steps, st); } };
  if (rechnen) { while (M.c < RECHEN_ST.length && JSON.stringify(Q) === vor) RECHEN_ST[M.c++](Q); }
  else if (RA.any && (M.dran++ % 2 === 0 || M.b >= BILD_ST.length)) { rauch(); bild(); }
  else { bild(); if (RA.any) rauch(); }
  if (JSON.stringify(Q) === vor) return false;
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
        Object.assign(Q, {dpr: Math.min(Q0.dpr, 1.4), aa: 2, vs: Math.min(Q0.vs, .34), vst: Math.min(Q0.vst, 48), steps: Math.min(Q0.steps, 20)}); M.fest = true; size();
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
  messEl.textContent = `${Math.round(M.bps)} Bilder/s · Rechnen ${M.ms.toFixed(0)} ms · Film ${(RA.msFilm || 0).toFixed(1)} ms${RA.roh ? ' (Helligkeit)' : ''}\nGüte ${Q.dpr.toFixed(2)} · Rauch ${Q.vs.toFixed(2)}/${Q.vst} · Glättung ${Q.aa}${M.fest ? ' · fest' : ''}\n${messGpu}`;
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
  zweiFinger();
  const t0 = performance.now();
  const dt = Math.min(.06, Math.max(0, raw)); rawDt = dt;
  if (gewollt !== null) { springe(gewollt); gewollt = null; }
  if (run) {
    const vor = F.t; sim(dt * speed);
    // Die Schleife beginnt bei T+11 s von vorn. Wer weiter vorgezogen hat oder von weit weg zusieht, sieht den Flug bis zum Ende.
    if (loop && (vor <= 11 && F.t > 11 && dist < 2500 || F.t >= ZEIT1)) again(); else if (F.t >= ZEIT1) setRun(false);
  }
  else if (!began) simClock += dt;
  camera(dt * speed); draw(); if (began) hud(); rumble(now); ton.set(camera.p || 0, dist, speed, run);
  regeln(raw, performance.now() - t0);
}

// ---- Laden ----
const img = (u, srgb) => new Promise((r, j) => new THREE.TextureLoader().load(DATEI(u), t => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; r(t); }, undefined, j));
const geladen = {}, aussen = []; let hautBild = null;      // Außenhaut und Bemalung, die der Knopf „Gläsern“ austauscht
async function hole(url) {            // Datei mit Fortschrittsanzeige laden
  const res = await fetch(DATEI(url)); if (!res.ok) throw Error(url + ' ' + res.status);
  const rd = res.body.getReader(), ch = [];
  for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); geladen[url] = (geladen[url] || 0) + value.length; $('go').textContent = 'Lädt … ' + de(Object.values(geladen).reduce((a, b) => a + b, 0) / 1e6, 1) + ' MB'; }
  return new Blob(ch);
}
(async () => {
  try {
    const bilder = [img('saturn.jpg', true), img('karte_nah.jpg', true), img('karte_fern.jpg', true), img('karte_wasser.jpg'), img('wirbel.jpg'), img('karte_weit.jpg', true)];
    const umland = [img('himmel.webp'), img('pflanzen.webp')].map(p => p.catch(e => (console.warn('Himmel oder Pflanzen fehlen', e), null)));      // ohne sie läuft die Seite trotzdem
    const eisFertig = eisBauen(); eisFertig.catch(() => {});      // ein Fehler wird unten beim Warten gemeldet
    await MeshoptDecoder.ready;          // das Modell ist komprimiert
    const [modell, filmBlob] = await Promise.all([hole('apollo.glb'), hole('rauch.mp4')]);
    const glb = await modell.arrayBuffer();
    const [haut, nah, fern, wasser, wirbelbild, weit] = await Promise.all(bilder);
    const [wolken, gruen] = await Promise.all(umland);
    rU.bn.value = wirbel(wirbelbild.image, SUN.toArray()); wirbelbild.dispose();
    for (const t of [nah, fern, weit, wasser]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true; }
    U.nah.value = nah; U.fern.value = fern; U.weit.value = weit; U.wasser.value = wasser;
    if (wolken) { wolken.wrapS = THREE.RepeatWrapping; wolken.generateMipmaps = false; wolken.minFilter = THREE.LinearFilter; wolken.format = THREE.RedFormat; U.himmel.value = wolken; }
    wasser.format = THREE.RGFormat;
    if (gruen) try { wiese = pflanzen(scene, {U, GY, SUN, FOG, fq, VOLQ, karten: {nah, fern, wasser, pflanzen: gruen}, handy: phone}); } catch (e) { console.warn('Pflanzen fehlen', e); }
    hautBild = haut; haut.flipY = false; haut.wrapS = THREE.RepeatWrapping; haut.anisotropy = 8;
    const lader = new GLTFLoader(); lader.setMeshoptDecoder(MeshoptDecoder);
    const g = await new Promise((r, j) => lader.parse(glb, '', r, j));
    g.scene.updateMatrixWorld(true); await eisFertig;
    for (const o of [...g.scene.children]) {
      o.traverse(m => {
        if (!m.isMesh) return;
        const name = m.material.name, neu = MT[name] || MT.grey, alt = m.material.map;
        if (alt && (name === 'paint' || name === 'sm') && !neu.map) { const t = haut.clone(); t.offset.copy(alt.offset); t.repeat.copy(alt.repeat); t.needsUpdate = true; neu.map = t; }
        m.material = neu; m.castShadow = m.receiveShadow = true;
      });
      if (o.name === 'rocket') { rocket.add(o, eis.krusten); aussen.push(o, eis.krusten); }
      else if (o.name.startsWith('f1')) {
        rocket.add(o); const T = F1[+o.name.slice(-1)], L = o.name.startsWith('f1fein') ? T.fein : T.grob;
        o.traverse(m => { if (m.isMesh) { m.userData.mat = m.material; L.push(m); if (L === T.fein) m.castShadow = false; } });
      } else { scene.add(o); parts[o.name] = o; }
    }
    // Umgebungslicht aus dem Himmel
    const pm = new THREE.PMREMGenerator(ren), es = new THREE.Scene(), gr = new THREE.Mesh(new THREE.CircleGeometry(900, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: new THREE.Color(.16, .16, .11)}));
    es.add(skyB.clone()); gr.position.y = -20; es.add(gr);
    scene.environment = pm.fromScene(es, 0, .1, 200000).texture; scene.environmentIntensity = .75;
    // Gibt das Telefon die Grafik nach einem App-Wechsel zurück, sind Umgebungslicht und Schatten leer: neu rechnen
    ren.domElement.addEventListener('webglcontextrestored', () => { scene.environment = new THREE.PMREMGenerator(ren).fromScene(es, 0, .1, 200000).texture; draw.n = 0; schatten = true; });
    // Rauchfilm
    film = await Film.oeffnen(await filmBlob.arrayBuffer());
    await RA.eichen(film);
    size(); pose(); sim(1e-3); springe(bahn.T0); camera(0);
    // Shader vorab übersetzen, damit der Start nicht ruckt (höchstens 10 s warten)
    $('go').textContent = 'Bereitet vor …';
    await Promise.race([Promise.all([ren.compileAsync(scene, cam), ren.compileAsync(fxS, cam)]).catch(() => {}), new Promise(r => setTimeout(r, 10000))]);
    // Zwei Bilder beim Zünden und eins mit der Rußfahne zeichnen: Manches Programm übersetzt der Treiber erst beim ersten Gebrauch, das soll nicht im Lauf geschehen
    for (const t of [-3, .5, 16]) { springe(t); camera(0); draw(); } RA.leer(); springe(bahn.T0); camera(0); camera.cut = true;
    $('go').textContent = 'Zünden'; $('go').disabled = false;
    requestAnimationFrame(n => { last = n; frame(n); });
  } catch (e) { console.error(e); $('go').textContent = 'Laden fehlgeschlagen: ' + (e.message || e); }
})();
