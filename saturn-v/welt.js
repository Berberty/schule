// Die feste Welt: Sonne des 16. Juli 1969 um 9:32 Uhr Ortszeit, Himmel, Gelände von Cape Kennedy, Werkstoffe.
// Koordinaten: Deck der Startplattform y = 0, Gelände y = -27; Norden bei -x (dort steht der Turm), Osten (Meer, Sonne) bei -z.
import * as THREE from 'three';
import {VOLQ, VOLICHT} from './rauch.js';
import {NAHRAU, WASSER, HFARBE} from './umland.js';
import {HALLEN, hallen, WEG, WEG_DECL} from './weite.js';
import {FE, FEUER_DECL, FEUER_FLAECHE} from './feuer.js';

export const GY = -27;
// Sonnenstand: 36,5° hoch, Azimut 83,6° (fast genau im Osten)
export const SUN = new THREE.Vector3(-.089, .595, -.799).normalize();
export const FOG = new THREE.Color(.60, .69, .77);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;

// ---- Rauschen als 3D-Textur: zwei unabhängige Kanäle, kachelbar ----
function noise3(n = 48, stufen = false) {
  const d = new Uint8Array(n * n * n * 2);
  const gitter = (p, s) => { const a = new Float32Array(p * p * p); let x = s; for (let i = 0; i < a.length; i++) { x = (x * 16807) % 2147483647; a[i] = x / 2147483647; } return a; };
  const okt = [[6, .5], [12, .28], [24, .15]].map(([p, w], i) => [p, w, gitter(p, 77 + i * 991), gitter(p, 4711 + i * 77)]);
  let o = 0;
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let r = 0, g = 0;
    for (const [p, w, A, B] of okt) {
      const f = q => { const t = q * p / n, i = t | 0, u = t - i; return [i % p, (i + 1) % p, u * u * (3 - 2 * u)]; };
      const [a, b, c] = f(x), [e, h, k] = f(y), [l, m, q] = f(z);
      const S = T => { const G = (i, j, v) => T[i + p * (j + p * v)]; return mix(mix(mix(G(a, e, l), G(b, e, l), c), mix(G(a, h, l), G(b, h, l), c), k), mix(mix(G(a, e, m), G(b, e, m), c), mix(G(a, h, m), G(b, h, m), c), k), q); };
      r += w * S(A); g += w * S(B);
    }
    d[o++] = cl((r - .2) * 1.75) * 255; d[o++] = cl((g - .2) * 1.75) * 255;
  }
  const t = new THREE.Data3DTexture(d, n, n, n);
  t.format = THREE.RGFormat; t.type = THREE.UnsignedByteType; t.magFilter = THREE.LinearFilter; t.minFilter = stufen ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.generateMipmaps = stufen;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

// Gemeinsame Größen aller Oberflächen. vk: x = Rauchvolumen aktiv, y = Stärke des Feuerscheins. rs.x = Anlaufen beim Zünden, ruz = Dicke des Rußes im Flug (0 vor der Zündung, 1 bei T+23 s)
export const U = {
  noi: {value: noise3()}, noiF: {value: noise3(48, true)},      // noiF: mit Verkleinerungsstufen für Oberflächen, damit feine Muster in der Ferne nicht flimmern
  vol: {value: null}, vk: {value: new THREE.Vector2(0, 1)}, rs: {value: new THREE.Vector2(.5, 0)}, ruz: {value: 0},
  nah: {value: null}, fern: {value: null}, weit: {value: null}, wasser: {value: null}, duft: {value: 0}, sD: {value: SUN}, rI: {value: new THREE.Matrix4()},
  pw: {value: [0, 0, 0, 0, 0]}, gt: {value: 0},                   // Schub der fünf Triebwerke (0…1) und laufende Zeit, für das Glühen in den Düsen
  sp: {value: new THREE.Vector4(0, 0, 0, 0)}, himmel: {value: null}, bp: {value: .002}      // bp: 2 / Bildhöhe in Punkten; Ort der Rakete und Feuerstärke; Wolkenbild
};

export const SKY = `${HFARBE}vec3 sky(vec3 d,vec3 s){vec3 c=hfarbe(d.y);float m=max(dot(d,s),0.);c+=vec3(1.,.82,.58)*(pow(m,5.)*.13+pow(m,70.)*.5);return c;}`;

// ---- Werkstoffe ----
// Jede Oberfläche bekommt: Weltposition, Schatten des Rauchs auf dem Sonnenlicht, Feuerschein aus dem Rauchvolumen.
// Dazu je nach Angabe: Schmutz, Fugen, Gebrauchsspuren der Triebwerke, Ruß durch den Start, Geländekarte von oben.
const LICHT = THREE.ShaderChunk.lights_fragment_begin;
const DIR = 'getDirectionalLightInfo( directionalLight, directLight );';
if (!LICHT.includes(DIR)) console.warn('Lichtbaustein hat sich geändert: Rauchschatten fehlt');
const BUCKEL = k => `{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a=cross(sy,normal),b=cross(normal,sx);float dt=dot(sx,a)*faceDirection;vec3 gr=sign(dt)*(dFdx(uH)*a+dFdy(uH)*b);normal=normalize(abs(dt)*normal-gr*${k});
 vec3 g_=(viewMatrix*vec4(uG,0.)).xyz;normal=normalize(normal-(g_-normal*dot(g_,normal)));}`;      // uG: fertig berechnetes Gefälle (feiner als die Ableitung über Bildpunkte)

// Gebrauchsspuren: Kühlrohre, Knitterdämmung, Anlauffarben, Ruß, Schlieren (0 Düse außen, 1 Düse innen, 2 Hitzeschild und Verkleidungen, 3 Metallteile)
const BAND0 = '2.585', BANDA = '.072';      // Spannbänder der Brennkammer: erste Höhe und Abstand wie in triebwerk.py
const GEBRAUCH = (mode, extra = '') => `{vec3 p=lP;vec2 c=length(p.xz)<2.1?vec2(0.):sign(p.xz)*3.267;vec2 e=p.xz-c;float an=atan(e.y,e.x),y=p.y,id=c.x*.7+c.y*1.3;
 float n1=texture(noi,p*.23+id).r,n2=texture(noi,p*.9+id).g,n3=texture(noi,p*3.1).r,st=texture(noi,vec3(e.x*.75,y*.045+id,e.y*.75)).r,st2=texture(noi,vec3(e.x*2.6,y*.09,e.y*2.6)).g;rN=vec4(st,st2,n2,n3);
 vec3 col=diffuseColor.rgb;
 ${mode === 0 ? `float s3=texture(noi,vec3(e.x*7.5,y*.05+id,e.y*7.5)).r,ds=abs(fract(an*19.0986)-.5)*.05236*length(e),px=length(fwidth(p)),aa=1.-smoothstep(.004,.02,px),      // Düsenverlängerung: glattes Stahlblech mit Längsnähten
   dr=abs(fract(y*3.125+.5)-.5)*.32-.043;ds=.02618*length(e)-ds;
  col*=(.94+.06*st2+.06*s3)*(1.-.07*(1.-smoothstep(.0015,.003+px,ds))*aa);if(dr>.001)col*=1.-.42*exp(-dr/.022);      // Schatten an den Ringen
  float ht=y+(st-.5)*.7,gl=smoothstep(.0,1.,rs.x);col*=mix(vec3(1.),mix(vec3(.80,.76,.76),vec3(.95,.90,.84),smoothstep(.1,.9,ht)),(1.-smoothstep(.5,1.7,ht))*(.35+.5*gl));      // Anlauffarben zur Mündung hin
  uR+=.10*(s3-.5)+.08*(st2-.5);uG=vec3(-e.y,0.,e.x)/length(e)*((texture(noi,vec3(e.x*1.1,y*.10+id,e.y*1.1)).g-.5)*.20+(s3-.5)*.08);uSoot=gl*(.06+.40*(1.-smoothstep(-.1,.55,y+(st2-.5)*.5)));`
  : mode === 4 ? `float px=length(fwidth(p)),rr=length(e);vec3 tq=vec3(-e.y,0.,e.x)/rr;      // Brennkammer: Kühlrohre (unten doppelt so viele), darüber das Fingerband
  if(y<3.466){float N=y<2.93?356.:178.,ph=an*N*.5,pw_=6.2832*rr/N,aa=1.-smoothstep(.12,.36,px/pw_),w_=abs(cos(ph));uG=tq*sin(ph*2.)*.95*aa;
   col*=mix(.70,.30+.70*smoothstep(.0,.55,w_),aa);float db=abs(fract((y-${BAND0})/${BANDA}+.5)-.5)*${BANDA}-.0205;col*=.55+.45*smoothstep(0.,.013,db);uSoot=.05+.06*rs.x;}
  else{float u_=fract(an*6.3662),v_=(y-3.466)/.334,x_=min(u_,1.-u_),b_=.018+.070*smoothstep(.16,.34,v_)*(1.-smoothstep(.58,.80,v_)),m_=abs(u_-.5)-.012-.045*(1.-smoothstep(.10,.30,abs(v_-.80))),dx=.15708*rr,
    q_=min(x_-b_,v_>.46&&v_<.97?m_:1.)*dx,off=1.-smoothstep(-px*.5,px*.6+.001,q_);      // Schlitze zwischen den Fingern
   col=mix(vec3(.74,.73,.71),vec3(.10,.098,.095),off);col*=.93+.10*n3;uG=tq*sign(u_-.5)*exp(-max(q_,0.)/.006)*.35*(1.-off);uR+=.05*(n3-.5)-.04;uSoot=.45*off+.08*rs.x;}`
  : mode === 5 ? `float rr=length(e),nx=abs(fract(an*3.1831+.5)-.5)*.31416*rr,sr=step(1.95,y)*step(y,2.62)*exp(-nx/.05);      // glatte Rohre: Walzspuren, Anlauffarben nur an den Schweißnähten
  col*=.94+.08*n1+.05*n3;col=mix(col,col*vec3(.86,.76,.68),.40*sr);uR+=.07*(n1-.5)+.05*(n3-.5);uSoot=rs.x*(.05+.10*st);`
  : mode === 1 ? `float ph=an*89.,aa=clamp(1.-fwidth(ph)*.55,0.,1.);uH=n2*.012+n3*.005+abs(cos(ph))*.012*aa*smoothstep(1.95,2.05,y);uH+=(1.-smoothstep(1.95,2.05,y))*.010*step(.08,abs(fract(y*5.)-.5));col=mix(col,vec3(.16,.10,.06),smoothstep(.5,.75,n1)*.6);uSoot=.55+.45*st;`
  : mode === 6 ? extra
  : mode === 2 ? `uH=(n2*.006+n3*.002);float hz=smoothstep(.36,1.,rs.x),ed=1.-smoothstep(3.8,4.6+hz*3.4,y+(st-.5)*.8);col=mix(col,col*vec3(.88,.80,.70),ed*.35*hz);col*=.965+.07*n2;uSoot=(1.-smoothstep(3.9,4.6+hz*3.,y+(st-.5)*.9+(st2-.5)*.3))*(.05+.24*hz);${extra}`
  : `uH=n2*.004+n3*.003;col=mix(col,vec3(.19,.085,.035),smoothstep(.56,.82,n1*.5+n3*.5)*.45);col*=.84+.26*n2;uSoot=(1.-smoothstep(.22,.75,st))*mix(.30,.75,rs.x);`}
 uSoot*=mix(.55,1.,smoothstep(0.,.6,rs.x))*(.72+.5*n3);uSoot=clamp(uSoot,0.,.96);diffuseColor.rgb=mix(col,vec3(.017,.015,.014),uSoot*(.45+.55*rs.x));}`;

// Das Innere einer brennenden F-1-Düse: Am Düsenansatz liegt der dunkle, fette Abgasfilm der Turbine an der Wand, darüber leuchtet das Gas,
// Düsenhals und Einspritzkopf sind weißgelb. Die Helligkeit des Gases wächst mit dem Weg des Sehstrahls durch die Düse.
const GLUT = `{vec2 q=lP.xz;float kw=length(q)<2.1?pw[0]:(q.x>0.?(q.y<0.?pw[1]:pw[4]):(q.y<0.?pw[2]:pw[3]));
 if(kw>.003&&(rI*vec4(cameraPosition,1.)).y<.6){      // Von oben sieht man nie in die Düse. Ohne diese Abfrage blitzten am Umriss der Innenwand einzelne weiße Bildpunkte durch die Brennkammer.
  vec3 rd=normalize(mat3(rI)*(wP-cameraPosition));float y=max(lP.y,0.);float L=min(y/max(rd.y,.04),3.8);
  float st=texture(noi,vec3(lP.x*1.5,lP.y*.10+gt*2.,lP.z*1.5)).g,fl=texture(noi,vec3(lP.x*.45,lP.y*.22+gt*7.,lP.z*.45)).r;
  float film=1.-smoothstep(1.6,2.5,y+(st-.5)*.9);
  vec3 gf=vec3(1.,.24,.035)*(.30+1.5*st)*(.5+.5*smoothstep(0.,1.9,y))+vec3(1.,.40,.10)*.8*(1.-exp(-.4*L));
  vec3 gg=mix(vec3(1.,.42,.10),vec3(1.,.66,.30),smoothstep(2.2,3.6,y))*(2.2+5.*smoothstep(2.,3.7,y))*(1.35-exp(-.6*L));
  vec3 g=mix(gg,gf,film)+vec3(1.,.80,.56)*46.*smoothstep(3.1,4.05,y);
  totalEmissiveRadiance+=g*kw*kw*(.78+.44*fl);}}`;

const RUSS = .36;      // Stärke des Rußes im Flug (FLUGRUSS): .20 leicht, .36 mittel, .60 kräftig
// Was sich im blanken Metall unter dem Heck spiegelt: oben nicht der Himmel, sondern der Hitzeschutzboden, seitlich die Nachbartriebwerke.
// Ebene und Kegel werden vom gespiegelten Sehstrahl getroffen oder nicht; je rauer das Metall, desto weicher der Rand.
const HECKSPIEGEL = `if(lP.y<4.25&&lP.y>-.3&&dot(lP.xz,lP.xz)<60.){vec3 R=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float ro=material.roughness,L=max(length(R.xz),1e-3);vec2 D=R.xz/L;
 radiance*=mix(vec3(.37,.38,.48),vec3(1.12),smoothstep(-.75,.05,R.y));vec2 cE=dot(lP.xz,lP.xz)<4.41?vec2(0.):sign(lP.xz)*3.267;vec3 hier=fF*fE;radiance+=hier*(.025+.32*pow(abs(D.x),7.)+.05*max(dot(D,vec2(${SUN.clone().setY(0).normalize().x.toFixed(4)},${SUN.clone().setY(0).normalize().z.toFixed(4)})),0.))*smoothstep(-.95,-.25,R.y)*(1.-smoothstep(.15,.7,R.y))+hier*vec3(1.1,.85,.6)*.10*(1.-smoothstep(-.75,-.05,R.y))*exp(-max(lP.y,0.)/1.1);vec3 dunkel=.12*radiance+hier*.03;
 for(int i=0;i<5;i++){vec2 cN=i==0?vec2(0.):vec2(i<3?3.267:-3.267,(i&1)==1?3.267:-3.267),v=cN-lP.xz;if(distance(cN,cE)<.1)continue;float b=dot(v,D);if(b<0.)continue;float y=lP.y+R.y/L*b,ra=y<2.2?1.80:mix(1.7,.75,clamp((y-2.2)/1.4,0.,1.));
  radiance=mix(radiance,dunkel,(1.-smoothstep(ra-.5*ro,ra+.1+.9*ro,length(v-D*b)))*smoothstep(-.35,.05,y)*(1.-smoothstep(4.,4.4,y)));}
 vec2 h=lP.xz+R.xz*(4.2-lP.y)/max(R.y,.04);float a=(1.-smoothstep(5.-1.6*ro,5.4+3.*ro,length(h)))*smoothstep(-.35*ro,.06+.5*ro,R.y);radiance=mix(radiance,(vec3(.19,.187,.18)+hier*vec3(.17,.18,.20))*exp(-${(1.6 * RUSS).toFixed(3)}*ruz),a);}`;

// Ruß im Flug. Das Abgas der Turbinen ist fett und rußt; es tritt an der Düse aus, und ein Teil wirbelt zwischen den fünf Triebwerken nach oben
// gegen den Boden und an ihm entlang nach außen. Gerechnet wird wie bei einem echten Belag: Die Dicke wächst gleichmäßig mit der Zeit (ruz: 1 bei
// T+23 s), F sagt, wo wie viel ankommt, M streut es in feinen Strähnen, und gedeckt wird 1-exp(-Dicke). So gibt es keine Flecken mit Rand.
// art: 0 Triebwerk, 1 Hitzeschutzboden und Matten, 2 Verkleidungen, Flossen, Außenhaut, 3 Kolbenstangen und Schellen
const FLUGRUSS = (art, eigen) => `if(ruz>.002&&lP.y<${art === 2 ? '20.' : '6.'}){vec3 p=lP;vec2 c=length(p.xz)<2.1?vec2(0.):sign(p.xz)*3.267;vec2 e=p.xz-c;float y=p.y,rr=max(length(e),.01),F,n;      // rN: Strähnen und Flecken, schon in GEBRAUCH gelesen
 ${eigen ? 'rN=vec4(.5,.5,texture(noi,p*.9+c.x).g,texture(noi,p*3.1).r);' : ''}
 vec3 nR=mat3(rI)*inverseTransformDirection(normalize(vNormal),viewMatrix);if(!gl_FrontFacing)nR=-nR;
 ${art === 1 ? `float r=length(p.xz);vec2 er=p.xz/max(r,.3);rN.x=texture(noi,vec3(er.x*1.4,r*.09+.3,er.y*1.4)).r;rN.y=texture(noi,vec3(er.x*5.2,r*.32,er.y*5.2)).g;
 F=1.2+1.7*exp(-r*r/8.)+1.2*exp(-max(rr-1.45,0.)/.45);n=dot(rN,vec4(.42,.24,.14,.20));`
 : art === 2 ? `F=.9*exp(-max(y-4.2,0.)/1.9);n=dot(rN,vec4(.36,.42,.08,.14));`
 : `float inn=dot(c,c)>0.?-dot(e,c)/(rr*4.62):.45;float rg=1.-smoothstep(.03,.06,abs(fract(y*3.125+.5)-.5)*.32);F=(y<2.05?5.4-1.75*y+1.6*rg:2.1)*(1.+.20*inn-.50*nR.y)${eigen ? '*1.7' : ''};n=dot(rN,vec4(.34,.36,.08,.22));`}
 float k=1.-exp(-${RUSS}*ruz*F*exp2((n-.5)*${art === 1 ? '1.6' : '2.4'}));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.040,.043,.048),vec3(.0122,.0140,.0170),k*k)*(.65+.7*rN.w),k);uSoot=max(uSoot,k);uR+=k*(.06-.22*smoothstep(.56,.80,rN.y));}`;      // fette Stellen glänzen wie Teer

export function einbau(m, o = {}) {
  m.customProgramCacheKey = () => 'w' + JSON.stringify(o, (k, v) => k === 'uni' ? Object.keys(v) : v);      // Schlüssel ohne die laufenden Werte: sonst würde bei jeder Änderung neu übersetzt
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, {noi: U.noiF, vol: U.vol, vk: U.vk, rs: U.rs, ruz: U.ruz, nah: U.nah, rI: U.rI, ...FE});
    if (o.uni) Object.assign(s.uniforms, o.uni);
    let farbe = '';
    if (o.karte) farbe += `diffuseColor.rgb*=texture2D(nah,(wP.xz+700.)/1400.).rgb*1.12;`;
    if (o.dirt) { const [amt, sc] = o.dirt; farbe += `{float a=texture(noi,wP*${sc}).r,b=texture(noi,wP*${sc * .13}).g,c=texture(noi,wP*vec3(${sc * 2},${sc * .12},${sc * 2})).g;diffuseColor.rgb*=1.+${amt}*((a-.5)*.6+(b-.5)*.9+(c-.5)*.7);}`; }
    if (o.fugen) farbe += `{float dn=length(cameraPosition-wP),k=1.-smoothstep(30.,110.,dn),r_=floor(wP.y/.3);vec2 q=vec2((wP.x+r_*.31)/.62,wP.y/.3),f=abs(fract(q)-.5);float fu=max(smoothstep(.42,.49,f.y),smoothstep(.46,.49,f.x)),id=fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5);diffuseColor.rgb*=mix(1.,(.8+.4*id)*(1.-.4*fu),k);}`;
    if (o.used !== undefined) farbe += GEBRAUCH(o.used, o.extra);
    if (o.flug !== undefined) farbe += FLUGRUSS(o.flug, o.used === undefined);
    // Ruß und Hitzespuren durch den Start: nahe am Flammenweg, wächst mit der Brenndauer
    if (o.russ) farbe += `{float n=texture(noi,wP*.07).r*.6+texture(noi,wP*.31).g*.4;float nah_=1.-smoothstep(${o.russ[1].toFixed(1)},${o.russ[0].toFixed(1)},length(wP.xz*vec2(1.,1.25))+wP.y*${(o.russ[2] || 0).toFixed(2)});
      float k=rs.y*nah_*smoothstep(.25,.7,n+rs.y*.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.026,.022),k*${(o.russ[3] ?? .85).toFixed(2)});uR+=k*.3;}`;
    if (o.farbe) farbe += o.farbe;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wP;varying vec3 lP;uniform mat4 rI;' + (o.vdecl || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nlP=position;' + (o.vert || ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
{vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;${o.rak ? 'lP=(rI*vec4(wP,1.)).xyz;' : o.welt ? 'lP=wP;' : ''}}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 wP;varying vec3 lP;uniform highp sampler3D noi;uniform highp sampler3D vol;uniform sampler2D nah;uniform vec2 vk,rs;vec3 uG=vec3(0.);float uH=0.,uSoot=0.,uR=0.;vec4 rN=vec4(.5);vec4 vS;${VOLQ}${VOLICHT}${FEUER_DECL}
#define FALTE(x) sqrt((x-.5)*(x-.5)+.0012)
${o.flug !== undefined ? 'uniform float ruz;uniform mat4 rI;' : ''}${o.decl || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${o.vor || ''}${farbe}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (o.used !== undefined ? `roughnessFactor=clamp(roughnessFactor+uR+uSoot*.42${[0, 4, 5].includes(o.used) ? '' : '+(texture(noi,lP*.9).g-.5)*.35'},.16,1.);` : `roughnessFactor=clamp(roughnessFactor+uR${o.flug !== undefined ? '+uSoot*.42' : ''},.05,1.);`) + (o.rauh || ''))
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=1.-uSoot*.75;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n' + (o.flug !== undefined ? 'material.specularColor*=(1.-.62*uSoot)*mix(vec3(1.),vec3(.78,1.,1.25),uSoot);' : ''))      // Ruß schluckt auch den Glanz; leicht bläulich, damit er im Feuerschein schwarz wirkt und nicht wie braunes Holz
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.used !== undefined || o.buckel ? BUCKEL(o.buckel || '.8') : ''))
      .replace('#include <lights_fragment_begin>', `${o.rak ? 'fF=mix(vec3(.56,.385,.245),fF,smoothstep(3.,26.,lP.y));' : ''}${o.heck ? 'if(lP.y<4.25&&lP.y>-.3&&dot(lP.xz,lP.xz)<60.){fG=.25;fF=mix(fF,vec3(.62,.37,.18),.8);}' : ''}vS=volicht(wP+vec3(0.,1.,0.),vec3(${SUN.toArray().map(v => v.toFixed(5))}));
${LICHT.replace(DIR, DIR + 'directLight.color*=vS.b;')}
${FEUER_FLAECHE}`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>\n${o.rak ? 'if(lP.y<4.6){vec3 kb=mix(vec3(1.),vec3(.99,1.,1.27),smoothstep(.1,-.7,inverseTransformDirection(normal,viewMatrix).y));irradiance*=kb;iblIrradiance*=kb;}      // unter dem Heck kommt das Licht vom grauen Deck, nicht vom Gras\n' : ''}${o.heck ? HECKSPIEGEL : ''}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{vec3 q=volq(wP+vec3(0.,3.,0.));float hb=vk.x*volin(q)>.5?textureLod(vol,q,2.6).g:0.;reflectedLight.directDiffuse+=material.diffuseColor*hb*hb*vk.y*vec3(36.,10.,1.7);}
${o.nach || ''}`);
    if (o.ende) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', o.ende + '\n#include <opaque_fragment>');
  };
  return m;
}

const S = (c, r, me, o = {}, p = {}) => einbau(new THREE.MeshStandardMaterial({color: new THREE.Color(...c), roughness: r, metalness: me, vertexColors: true, envMapIntensity: .7, ...p}), o);
const D2 = THREE.DoubleSide;
// Außenhaut: Längsrippen der Wellblechzonen als Relief (gleich geteilt wie in der Bemalung), Nietreihen an den Stößen der Stufen
const HAUT = `{float w=atan(p.z,p.x),n=y<66.92?216.:y<72.69?180.:144.,zo=max(max(step(4.4,y)*step(y,9.7),step(18.4,y)*step(y,24.8)),max(step(39.1,y)*step(y,49.7),step(63.7,y)*step(y,74.8)));zo=max(zo,step(81.8,y)*step(y,84.7));
 float ph=w*n,aa=clamp(1.-fwidth(ph)*.45,0.,1.)*zo;uH+=cos(ph)*.013*aa;col*=1.-.16*aa*(.5-.5*cos(ph));
 float dn=length(cameraPosition-wP);if(dn<70.){float d=9.;d=min(d,abs(abs(y-9.8)-.24));d=min(d,abs(abs(y-18.3)-.24));d=min(d,abs(abs(y-24.9)-.24));d=min(d,abs(abs(y-39.)-.24));d=min(d,abs(abs(y-42.07)-.24));d=min(d,abs(abs(y-47.64)-.24));d=min(d,abs(abs(y-49.8)-.24));d=min(d,abs(abs(y-63.6)-.24));d=min(d,abs(abs(y-66.92)-.24));d=min(d,abs(abs(y-72.69)-.24));
  float rr=length(p.xz),q=length(vec2((fract(w*n/12.5664)-.5)*12.5664/n*rr,d)),ni=(1.-smoothstep(.012,.024,q))*(1.-smoothstep(35.,70.,dn));uH+=ni*.014;col*=1.-.22*ni;}}`;
// Verkleidungen der Triebwerke: Blechstöße mit Nieten
const VERKL = `{float w=atan(e.y,e.x)*2.8648,dn=length(cameraPosition-wP),r_=length(e),k=1.-smoothstep(30.,90.,dn);float fy=y/1.45+.1,dx=min(fract(w),1.-fract(w))*.349*r_,dy=min(fract(fy),1.-fract(fy))*1.45,s_=min(dx,dy);
 float fu=1.-smoothstep(.006,.016,s_);float beul=sin(fract(w)*3.1416)*sin(fract(fy)*3.1416);uH+=(beul*.005*(.6+.8*n1)-fu*.006*(1.-smoothstep(.002,.007,length(fwidth(p)))))*k;col*=1.-.30*fu*k;col*=.97+.04*beul;float lauf=smoothstep(.55,.85,texture(noi,vec3(e.x*1.9,y*.07,e.y*1.9)).r);col*=1.-.07*lauf;}`;
// Hitzeschutzboden (Form: heckboden.py). Ebene, cremeweiß verputzte Tafeln; die Fugen laufen parallel zu den Verbindungen Mitte–Außentriebwerk.
// u, v sind die um 45° gedrehten Koordinaten: Fugen bei 1.60, 2.32 und 3.04 m, dazu eine Ringfuge bei 4.30 m und Speichenfugen im Randstreifen.
// An jeder Fuge liegen zwei Reihen versenkter Schrauben. Der Ruß geht von den Ausschnitten der Triebwerke aus und zieht nach außen.
const TAFELN = `float eckig(vec2 q,float w,float r){vec2 a=abs(q)-w+r;return length(max(a,0.))+min(max(a.x,a.y),0.)-r;}
void fuge(inout vec4 N,inout float d2,float d,float s,vec2 n){if(abs(d)<abs(N.x)){d2=abs(N.x);N=vec4(d,s,n);}else d2=min(d2,abs(d));}
float wuerfel(vec3 q){return fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);}`;
const SCHILD = `{const float W=.70710678;vec2 q=vec2(p.x-p.z,p.x+p.z)*W,Q=abs(q),sg=vec2(q.x<0.?-1.:1.,q.y<0.?-1.:1.);float r=length(q),px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
 if(y<4.5){uH=0.;uR=0.;
  vec2 o=Q.x>Q.y?vec2(4.62,0.):vec2(0.,4.62);float dA=eckig(Q-o,1.50,.46),dM=eckig(q,1.50,.46),dE=min(dA,dM);      // Abstand zum nächsten Ausschnitt
  bool rand=r>4.95;vec4 N=vec4(9.,0.,0.,0.);float d2=9.;vec3 zl;float qd=(q.x<0.?1.:0.)+(q.y<0.?2.:0.);
  if(!rand){
   if(r<4.30){vec2 k=clamp(floor((Q-1.24)/.72),0.,2.),d=Q-1.60-k*.72;zl=vec3(step(1.60,Q)+step(2.32,Q)+step(3.04,Q),qd);
    fuge(N,d2,d.x,q.y,vec2(sg.x,0.));fuge(N,d2,d.y,q.x,vec2(0.,sg.y));fuge(N,d2,r-4.30,atan(q.y,q.x)*4.30,q/r);}
   else{float w=atan(Q.y,Q.x)-.7853982,a=abs(w)-.27,b=abs(w);zl=vec3(9.+step(0.,a)+step(0.,w)*2.,3.,qd);
    fuge(N,d2,r-4.30,atan(q.y,q.x)*4.30,q/r);float dw=b<abs(a)?w:a*sign(w);fuge(N,d2,dw*r,r,vec2(-q.y,q.x)/r*sg.x*sg.y);fuge(N,d2,(r-4.94)*1.,atan(q.y,q.x)*4.9,q/r);}
  }else{vec2 f=(Q.x>Q.y?Q:Q.yx)-vec2(4.4,0.);float re=length(f),w=atan(f.y,f.x),a=w<.92?w-.55:w-1.28;zl=vec3(20.+step(.55,w)+step(1.28,w),Q.x>Q.y?sg:sg.yx+5.);
   vec2 h=vec2(-f.y,f.x)/re;fuge(N,d2,a*re,re,(Q.x>Q.y?h:h.yx)*sg);fuge(N,d2,2.47-re,w*2.45,vec2(0.));fuge(N,d2,dA,abs(f.y)>abs(f.x+.22-1.5)?f.x:f.y,vec2(0.));}
  float id=wuerfel(zl+.37),id2=wuerfel(zl.zxy+4.1),d=abs(N.x);
  // Klappen, Messöffnungen
  float qa=mod(qd,2.),mitte=dot(q,sg)*W,quer=dot(q,vec2(-sg.y,sg.x))*W;vec2 kl=qd==0.||qd==3.?vec2(mitte-3.74,quer):Q-1.96;vec2 kh=qd==0.||qd==3.?vec2(.20,.27):vec2(.25,.21);
  vec2 ka=abs(kl)-kh+.045;float dk=length(max(ka,0.))+min(max(ka.x,ka.y),0.)-.045,kp=1.-smoothstep(.0,px,abs(dk)-.0025);
  vec2 l1=qd==0.||qd==3.?vec2(mitte-3.40,quer):Q-vec2(1.96,2.62),l2=qd==0.||qd==3.?vec2(mitte-4.12,quer):Q-vec2(2.62,1.96);float dl=min(length(l1),length(l2));
  // Schrauben: Reihen links und rechts der Fuge, an der Klappe innen entlang, eine in der Klappenmitte
  float T=.104,t_=N.y/T,dR=rand&&N.z==0.&&N.w==0.?abs(N.x)-.055:d-.045;vec2 b=vec2((fract(t_)-.5)*T,dR);float bi=wuerfel(vec3(floor(t_),N.zw+step(0.,N.x)*3.+zl.xy)),rb=length(b);
  if(d2<.045)rb=9.;if(dk>-.2&&dk<.03){vec2 g=ka+kh-.045;float m_=.11;vec2 e2=kl;float ba=abs(e2.x)-kh.x>abs(e2.y)-kh.y?e2.y:e2.x;rb=dk<0.?length(vec2((fract(ba/m_+.5)-.5)*m_,dk+.03)):9.;if(length(max(ka+.03,0.))>.0)rb=9.;bi=.5;}else if(dk<=-.2){rb=9.;}
  if(length(kl)<.03){rb=length(kl);bi=.3;}if(dl<.10)rb=9.;
  float nah_=1.-smoothstep(.010,.030,px),ho=(1.-smoothstep(.0105-px*.5,.0105+px*.6,rb))*nah_,hr=(1.-smoothstep(.006,.024,abs(rb-.012)))*nah_;
  float g=.0032,sp=(1.-smoothstep(g,g+max(px,.0015),d))*min(1.,2.4*g/px+.12),saum=exp(-max(d-g,0.)/.010)*nah_;
  float lo=1.-smoothstep(.046-px*.5,.046+px*.5,dl),lr=1.-smoothstep(.0,.006+px,abs(dl-.052));
  // Grundfarbe: gebrochenes Weiß, jede Tafel ein wenig anders, von Hand verstrichen
  vec3 hell=mix(vec3(.735,.725,.695),vec3(.765,.752,.72),id);hell=mix(hell,vec3(.70,.70,.685),id2*.55);
  float zug=texture(noi,vec3(q.x*(id<.5?.55:4.2),id*7.,q.y*(id<.5?4.2:.55))).g,wolke=n2*.6+n1*.4;
  col=hell*(.97+.06*zug)*(.965+.07*wolke);col*=1.-.05*smoothstep(.55,.75,n3);
  float griff=smoothstep(.56,.80,n2*.7+n3*.3)*exp(-min(dE,min(d,abs(dk)))/.09);col*=1.-.10*griff;      // Schmutz sammelt sich an Kanten und Griffstellen
  col*=1.-.13*saum;col=mix(col,vec3(.085,.08,.075),sp*.85);col=mix(col,vec3(.10,.095,.09),kp*.75);
  col=mix(col,vec3(.17,.155,.14)*(.6+.9*bi),ho*(.55+.4*bi));col*=1.-.10*hr;
  col=mix(col,vec3(.30,.29,.27),lr*.7);col=mix(col,vec3(.030,.026,.024),lo);
  // Hitze und Ruß wachsen mit der Brenndauer: dicht an den Ausschnitten am stärksten, dann in Schlieren nach außen
  float br=smoothstep(.36,1.,rs.x);vec2 er=q/max(r,.2);float w1=atan(q.y,q.x);
  float sr=texture(noi,vec3(er.x*.9,r*.13+.2,er.y*.9)).r,sf=texture(noi,vec3(er.x*2.3,r*.30,er.y*2.3)).g,se=texture(noi,vec3(e.x*.36,.7,e.y*.36)).g;
  float lauf=smoothstep(.18,.88,sr*.55+sf*.25+n2*.2),anf=exp(-max(dE,0.)/.30),weit=exp(-max(dE,0.)/1.0);
  col*=mix(vec3(1.),vec3(1.,.93,.82),br*.70*weit*(.6+.8*se));
  uSoot=clamp(.07*anf*(.4+n2)+br*(anf*(.22+.40*se)+weit*(.10+.26*lauf)+.05*lauf+.14*saum),0.,.93);uSoot=mix(uSoot,min(1.,uSoot*1.25),.5*sp);
  col*=mix(.66,1.,smoothstep(-.1,1.25,dE));      // zwischen den Triebwerken und an den Ausschnitten kommt weniger Licht an
  if(r>4.955&&y>4.216&&dA>0.){col*=.80;uSoot=max(uSoot,(.10+.45*br)*smoothstep(.25,.7,st));}      // schmaler Rand zur Außenhaut
  uR+=.18*(zug-.5)-.18*ho;
  // Wölbung der Tafeln, Fase an der Fuge, Senkung der Schrauben und der Klappe (Gefälle im Raketensystem)
  vec2 gz=(vec2(id,id2)-.5)*.030+(vec2(n1,n2)-.5)*.05+(vec2(zug,n3)-.5)*.05;
  gz+=N.zw*sign(N.x)*exp(-max(d-g,0.)/.007)*.42*nah_;
  uG=vec3(gz.x*W+gz.y*W,0.,-gz.x*W+gz.y*W);uH=-.004*ho-.003*kp-.02*lo;
 }else{col*=.86+.26*n2;}}`;
// lat: Breite eines Bildpunkts auf der Oberfläche in Metern (quer zum Blick), danach richten sich alle feinen Muster
const LAT = 'lat=min(length(dFdx(wP)),length(dFdy(wP)))+1e-4;';
// Beton der Rampe: Platten von 7,62 m, jede aus einem anderen Guss, mit Besenstrich, Rostläufen, Rissen, vergossenen Fugen und Gras darin
const BETON = `{${LAT}vec2 g=(wP.xz+3.)/7.62,z=floor(g),e=abs(fract(g)-.5);float id=fract(sin(dot(z,vec2(12.9,78.2)))*43758.5),id2=fract(id*57.31),dn=length(cameraPosition-wP);
 bool hang=wP.y<-14.42;vec2 A=abs(wP.xz);float quer=A.y>50.&&(A.y-50.)*40.>(A.x-68.5)*42.?wP.x:wP.z,tal=hang?-wP.y:wP.x*.4;      // quer: entlang der Höhenlinie, tal: Falllinie
 float a1=nl(wP*.028+.3,.028),a2=nl(wP*.13+id,.13),a3=nl(wP*.9,.9),a4=nl(wP*5.5,5.5),a5=nl(wP*23.,23.);
 vec3 c=diffuseColor.rgb;c*=(.90+.18*id)*mix(vec3(1.02,1.,.96),vec3(.97,1.,1.03),id2);c*=(.93+.14*a2)*(.94+.12*a3)*(.86+.28*a4)*(.86+.28*a5);if(hang)c=mix(c,diffuseColor.rgb*vec3(.97,.94,.89)*(.95+.1*a2)*(.88+.24*a5),.55);      // Böschung auf dem Startfoto: warm grau und fast glatt
 float be=sin((fract(id*9.)>.5?wP.x:wP.z)*78.);c*=1.+.035*be*(1.-smoothstep(.006,.02,lat));      // Besenstrich
 // Regen zieht dunkle Bahnen die Böschung hinab, unter den Fugen beginnen Rost und Kalk
 float b1=nl(vec3(quer*.35,tal*.022,.2),.35),b2=nl(vec3(quer*1.3,tal*.05,.7),1.3),bahn=smoothstep(.50,.78,b1*.6+b2*.4);c*=1.-(hang?.17:.10)*bahn;c=mix(c,c*vec3(1.05,.86,.68),smoothstep(.62,.85,b2)*(hang?.35:.12));
 c*=1.-(hang?.13:.26)*smoothstep(.56,.80,a1*.55+a2*.45);      // alte Flecken
 // Fuge: Vergussmasse, daneben abgeplatzte Kanten und Gras
 float d=(.5-max(e.x,e.y))*7.62,w=.022,fu=(1.-smoothstep(w,w+lat*1.4,d))*min(1.,2.6*w/lat+.12),kan=1.-smoothstep(.02,.16+.2*a3,d);c*=1.-.16*kan*(1.-smoothstep(.05,.3,lat));c=mix(c,min(c*.55,vec3(.12,.112,.10)),fu*(hang?.42:.85));
 float gn=nl(wP*.6+4.,.6),gras=smoothstep(.62,.72,gn)*smoothstep(.40,.62,a5*.6+a4*.4+.10*(1.-smoothstep(0.,.05,d)))*(1.-smoothstep(.04,.05+.16*a4,d))*(hang?1.:.35);c=mix(c,vec3(.13,.15,.05)*(.6+.9*a5),gras*.85*(1.-smoothstep(.08,.4,lat)));
 // Risse laufen quer durch einzelne Platten, leicht verwackelt
 if(dn<130.&&id2>.74){vec2 fr=fract(g);float r_=abs((id>.5?fr.x:fr.y)-.28-.44*fract(id*31.)+(a3-.5)*.10+(nl(wP*.33+id*7.,.33)-.5)*.34+(a4-.5)*.016)*7.62;c*=1.-.55*(1.-smoothstep(.006,.006+lat*1.3,r_))*min(1.,.02/lat)*(1.-smoothstep(70.,130.,dn));}
 uR+=(a4-.5)*.1;diffuseColor.rgb=c;}`;
// Wände aus Ortbeton: Lagen der Schalung, Ankerlöcher, Läufe vom Kopf der Wand
const WAND = `{${LAT}float u=abs(normalize(cross(dFdx(wP),dFdy(wP))).z)>.6?wP.x:wP.z,y=wP.y+27.;vec2 g=vec2(u/2.44,y/1.22),z=floor(g),e=abs(fract(g)-.5);float id=fract(sin(dot(z,vec2(12.9,78.2)))*43758.5);
 float a2=nl(wP*.17,.17),a3=nl(wP*1.1,1.1),a4=nl(wP*6.,6.),b1=nl(vec3(u*.42,y*.03,.3),.42),b2=nl(vec3(u*1.7,y*.07,.8),1.7);vec3 c=diffuseColor.rgb;c*=(.91+.17*id)*(.84+.3*a2)*(.92+.16*a3)*(.92+.16*a4);
 float d=min((.5-e.x)*2.44,(.5-e.y)*1.22);c*=1.-.30*(1.-smoothstep(.012,.012+lat*1.4,d))*min(1.,.03/lat+.1);
 vec2 l=vec2(e.x-.25,e.y-.16)*vec2(2.44,1.22);c*=1.-.55*(1.-smoothstep(.022,.026+lat,length(l)))*min(1.,.04/lat);
 c*=1.-.42*smoothstep(.48,.80,b1*.55+b2*.45);c=mix(c,c*vec3(1.06,.82,.62),smoothstep(.60,.85,b2)*.45);c*=mix(1.,.72,(1.-smoothstep(0.,1.4,y+a3))*.8);diffuseColor.rgb=c;}`;
// Seitenwände der Startplattform: weiche Schatten in den Ecken der Felder (Spanten alle gut 3 m, drei Gurte), Rostläufe unter den Gurten, geschweißte Bleche
const PLATTE = `{${LAT}bool sx=abs(wP.x+35.05)<.2||abs(wP.x-13.72)<.2;float bw=sx?3.1646:3.0481,u=(sx?wP.z+20.57:wP.x+35.05)/bw,fu=fract(u)*bw,id=fract(sin(floor(u)*12.9+(sx?3.1:0.)+(wP.y<-3.8?7.7:0.)+(wP.x>0.?1.3:0.))*43758.5);
 bool gl=wP.x>13.6;float o=gl||wP.y>-3.8?-.64-wP.y:-4.-wP.y,un=wP.y>-3.8&&!gl?wP.y+3.6:wP.y+6.96,se=min(fu,bw-fu)-.05,a2=nl(wP*.21,.21),a3=nl(wP*1.4,1.4),b1=nl(vec3(wP.x*1.5,wP.y*.05,wP.z*1.5),1.5),b2=nl(vec3(wP.x*4.7,wP.y*.12,wP.z*4.7),4.7);
 vec3 c=diffuseColor.rgb*(.93+.14*id)*(.88+.24*a2)*(.94+.12*a3);
 c*=(1.-.52*exp(-max(o,0.)/.42))*(1.-.30*exp(-max(un,0.)/.24))*(1.-.42*exp(-max(se,0.)/.27));
 float lauf=smoothstep(.50,.76,b1*.6+b2*.4)*exp(-max(o,0.)/1.7);c=mix(c,c*vec3(.70,.44,.27),lauf*.75);c=mix(c,vec3(.20,.115,.065),smoothstep(.62,.80,a3*.5+b2*.5)*exp(-max(un,0.)/.35)*.6);c=mix(c,c*vec3(.72,.62,.52),smoothstep(.55,.8,b1)*.30);
 float na=abs(fu-bw*.5);c*=1.-.14*(1.-smoothstep(.012,.012+lat*1.4,na))*min(1.,.03/lat);uR+=lauf*.25;diffuseColor.rgb=c;}`;
// Deck der Plattform: Riffelblech in Tafeln von 2,44 m, Schweißnähte, abgetretener grauer Anstrich mit Rost, Wasserlachen
const DECK = `{${LAT}vec2 g=wP.xz/2.44,e=.5-abs(fract(g)-.5);float d=min(e.x,e.y)*2.44,id=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5),a2=nl(wP*.37+id,.37),a3=nl(wP*1.9,1.9),a4=nl(wP*9.,9.);vec3 c=diffuseColor.rgb*(.82+.30*id)*(.80+.40*a2)*(.88+.24*a3);
 float fern=1.-smoothstep(.003,.009,lat);if(fern>0.){vec2 r=wP.xz/.052,f=fract(r)-.5;bool w=mod(floor(r.x)+floor(r.y),2.)>.5;vec2 q=w?f:f.yx;q=vec2(q.x+q.y,q.x-q.y)*.707;float h=(1.-smoothstep(.16,.26,length(q*vec2(.42,1.5))))*fern;uH+=h*.0016;c*=1.+.16*h;}
 float na=(1.-smoothstep(.008,.022+lat,d))*min(1.,.03/lat);uH+=na*.004*fern;c=mix(c,vec3(.17,.12,.085),na*.55);
 float ro=smoothstep(.56,.78,a3*.5+a2*.3+a4*.2+.12*(1.-smoothstep(.0,.25,d)));c=mix(c,vec3(.20,.105,.055)*(.7+.6*a4),ro*.75);c=mix(c,vec3(.36,.355,.34),smoothstep(.60,.74,a4*.6+a2*.4)*.35*(1.-ro));uR+=ro*.1;
 float na2=smoothstep(.50,.62,nl(wP*.21+.4,.21)*.7+nl(wP*.8,.8)*.3+.05*(1.-smoothstep(0.,.2,d)))*step(.6,abs(normalize(cross(dFdx(wP),dFdy(wP))).y));c*=1.-.42*na2;uR-=.68*na2;uH*=1.-.8*na2;diffuseColor.rgb=c;}`;
// Anstrich des Turms: Zinnober, vom Seewind stumpf und fleckig, Rostnasen nach unten
const ANSTRICH = `{${LAT}float a2=nl(wP*.16,.16),a3=nl(wP*1.7,1.7),b=nl(vec3(wP.x*2.3,wP.y*.12,wP.z*2.3),2.3);vec3 c=diffuseColor.rgb*(.82+.34*a2)*(.90+.2*a3);c=mix(c,vec3(dot(c,vec3(.5,.35,.15)))*vec3(1.35,.95,.8),smoothstep(.45,.75,a2)*.28);c=mix(c,vec3(.17,.075,.04),smoothstep(.60,.82,b*.6+a3*.4)*.55);uR+=(a3-.5)*.2;diffuseColor.rgb=c;}`;
// Gesteppte Matte zwischen Boden und Triebwerk und die Manschetten um die Leitungen: helles Glasgewebe, Nähte im Raster, dazwischen bauschig
const MATTE = `{vec2 q=vec2(e.x-e.y,e.x+e.y)*.70710678;float rr=length(e),px=max(length(dFdx(p)),length(dFdy(p))),T=.23;vec2 f=q/T+(vec2(texture(noi,vec3(q*.7,id)).r,texture(noi,vec3(q*.7,id+.4)).g)-.5)*.07,g=fract(f)-.5;float fern=1.-smoothstep(.02,.07,px),d=(.5-max(abs(g.x),abs(g.y)))*T;
 float id2=fract(sin(dot(floor(f),vec2(12.9,78.2))+id)*43758.5),st_=1.-smoothstep(.002,.004+px*1.2,d),kn=texture(noi,p*2.3+id2).g-.5,fa=texture(noi,vec3(q*5.5,p.y*5.5+id2)).r-.5;
 uH=0.;uR=0.;uG=vec3(0.);vec2 gz=sign(g)*pow(abs(g)*2.,vec2(3.))*.55*fern;{const float E=.02;vec3 w=vec3(q*2.1,id2*3.);float k0=texture(noi,w).g;gz+=vec2(texture(noi,w+vec3(E,0.,0.)).g-k0,texture(noi,w+vec3(0.,E,0.)).g-k0)*(.17*2.1/E)*.16*fern;}
 uG=vec3(gz.x+gz.y,0.,-gz.x+gz.y)*.70710678;
 col*=(.90+.12*id2)*(.86+.28*n2)*(1.+.22*kn);col*=1.-.16*st_*fern;col*=1.-.20*exp(-d/.022)*fern;col*=1.-.10*smoothstep(.10,.34,abs(fa));
 float br=smoothstep(.36,1.,rs.x);col*=mix(vec3(1.),vec3(.95,.92,.87),br*.7);uSoot=clamp(.05+.06*n2+br*(.16+.26*smoothstep(.3,.7,st)*smoothstep(1.5,.6,rr)+.10*n2),0.,.92);}`;
export const MT = {
  // Rakete
  paint: S([1, 1, 1], .40, 0, {used: 2, rak: 1, flug: 2, extra: HAUT}), sm: S([1, 1, 1], .30, .55, {}, {envMapIntensity: 1.1}), bpc: S([.84, .84, .82], .42, 0),
  les: S([.80, .80, .78], .45, .05), lestruss: S([.42, .43, .44], .45, .6), fair: S([.82, .82, .81], .42, 0, {used: 2, rak: 1, flug: 2, extra: VERKL}), fin: S([.80, .80, .79], .42, .05, {used: 2, rak: 1, flug: 2}),
  heat: S([.74, .72, .66], .74, 0, {used: 6, rak: 1, flug: 1, decl: TAFELN, extra: SCHILD}), rahmen: S([.47, .455, .43], .48, .62, {used: 5, rak: 1, heck: 1, flug: 0}),
  // F-1: Dämmung der Düsenverlängerung, Kühlrohre der Brennkammer, Ringe und Sammler aus Nickelstahl, polierte Kolbenstangen, Faltenbalg
  ext: S([.37, .365, .37], .36, .88, {used: 0, rak: 1, heck: 1, flug: 0}, {envMapIntensity: 1.15}), tube: S([.52, .51, .49], .36, .85, {used: 4, rak: 1, heck: 1, flug: 0}, {envMapIntensity: 1.15}), mani: S([.50, .49, .475], .36, .85, {used: 5, rak: 1, heck: 1, flug: 0}, {envMapIntensity: 1.1}),
  blank: S([.80, .80, .79], .16, .95, {rak: 1, heck: 1, flug: 3}, {envMapIntensity: 1.2}), boot: S([.60, .60, .585], .74, .10, {used: 6, rak: 1, flug: 1, extra: MATTE}, {side: D2}),
  bellin: S([.10, .085, .075], .8, .3, {used: 1, rak: 1, uni: {pw: U.pw, gt: U.gt}, decl: 'uniform float pw[5];uniform float gt;uniform mat4 rI;', nach: GLUT}, {side: D2}),
  duct: S([.60, .59, .57], .34, .85, {used: 5, rak: 1, heck: 1, flug: 0}), rod: S([.62, .61, .59], .30, .9, {rak: 1, heck: 1, flug: 0}), dark: S([.035, .035, .04], .6, .2),
  // Startplattform
  deck: S([.27, .272, .27], .86, .05, {decl: NAHRAU, buckel: '1.', russ: [34, 6, 0, .5], farbe: DECK}, {envMapIntensity: .45}), mlpan: S([.58, .59, .575], .62, .12, {decl: NAHRAU, russ: [30, 12, 1.2], farbe: PLATTE}), mlrib: S([.52, .53, .515], .6, .15, {decl: NAHRAU, russ: [30, 12, 1.2], farbe: `{${LAT}float a2=nl(wP*.4,.4),a3=nl(wP*2.3,2.3),b=nl(vec3(wP.x*3.,wP.y*.2,wP.z*3.),3.);vec3 c=diffuseColor.rgb*(.84+.28*a2)*(.92+.16*a3);c=mix(c,c*vec3(.62,.38,.24),smoothstep(.56,.80,b*.55+a3*.45)*.6);diffuseColor.rgb=c;}`}),
  steel: S([.33, .34, .34], .7, .3, {dirt: [.8, .2], russ: [40, 10, 0]}), rail: S([.50, .45, .19], .6, .1, {uni: {bp: U.bp}, decl: 'uniform float bp;', vdecl: 'uniform float bp;', vert: '{float w=length((modelViewMatrix*vec4(position,1.)).xyz)*bp/projectionMatrix[1][1];transformed+=normal*max(0.,w*.55-.025);}', farbe: '{float w=length(cameraPosition-wP)*bp*.35;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.39,.36),.8*clamp(1.-.05/max(w,.05),0.,1.));}'}), conc: S([.50, .48, .43], .95, 0, {dirt: [.7, .045]}), pipe: S([.52, .54, .56], .35, .6, {used: 3, welt: 1}),
  wpipe: S([.78, .78, .76], .45, .1), grey: S([.40, .42, .43], .6, .3, {dirt: [.6, .2]}), white: S([.80, .80, .78], .5, 0, {dirt: [.3, .1]}),
  hold: S([.60, .47, .10], .6, .25, {used: 3, welt: 1}), holdarm: S([.66, .53, .12], .55, .25, {used: 3, welt: 1}), tsm: S([.74, .70, .58], .55, .1, {dirt: [.6, .3], russ: [22, 6, 0]}),
  // Turm und Schwenkarme
  lutg: S([.47, .475, .46], .62, .15, {decl: NAHRAU, russ: [50, 14, 1.4], farbe: `{${LAT}float a2=nl(wP*.3,.3),b=nl(vec3(wP.x*2.3,wP.y*.12,wP.z*2.3),2.3);vec3 c=diffuseColor.rgb*(.80+.36*a2);c=mix(c,vec3(.19,.10,.055),smoothstep(.60,.84,b*.65+a2*.35)*.5);diffuseColor.rgb=c;}`}),      // unterstes Stockwerk: grau wie die Plattform
  lut: S([.62, .105, .048], .62, .08, {decl: NAHRAU, farbe: ANSTRICH, russ: [70, 16, 2.2]}), lutd: S([.47, .085, .043], .7, .08, {decl: NAHRAU, farbe: ANSTRICH, russ: [70, 16, 2.2]}), shaft: S([.50, .12, .07], .8, .05, {decl: NAHRAU, farbe: ANSTRICH}), grate: S([.27, .12, .085], .9, .15, {}, {side: D2}),
  teal: S([.10, .34, .33], .5, .1), yellow: S([.78, .58, .07], .5, .1, {dirt: [.3, .2]}), craner: S([.60, .10, .05], .6, .1), oliv: S([.50, .385, .125], .58, .06, {dirt: [.35, .12]}), olivd: S([.27, .215, .08], .6, .1), arm: S([.60, .13, .06], .6, .1, {decl: NAHRAU, farbe: ANSTRICH}), armdark: S([.20, .07, .05], .7, .2),
  // Rampe
  pad: S([1, 1, 1], .93, 0, {karte: 1, decl: NAHRAU, farbe: BETON}), padwall: S([.47, .455, .42], .95, 0, {decl: NAHRAU, farbe: WAND, russ: [130, 30, 0]}), brick: S([.40, .34, .28], .95, 0, {dirt: [.8, .08], fugen: 1, russ: [150, 40, 0]}, {side: D2}),
  defl: S([.43, .385, .33], .85, .05, {dirt: [.45, .3], russ: [60, 0, 0], farbe: `{float sx=abs(wP.x);vec2 q=vec2(wP.z/2.57,(sx+wP.y*.7)/2.3),f=abs(fract(q)-.5);float fu=max(smoothstep(.475,.495,f.x),smoothstep(.475,.495,f.y)),id=fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5),st=texture(noi,vec3(wP.z*1.2,wP.y*.08+sx*.05,.3)).r;diffuseColor.rgb*=(1.-.45*fu)*(.72+.42*st)*(.9+.2*id);}`})
};

// ---- Himmel ----
export const WELTRAND = 115000;      // Halbmesser der Bodenscheibe in m
export function himmel(scene) {
  const m = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {s: {value: SUN}, noi: U.noi, wolken: U.himmel, alt: {value: 0}, duft: U.duft, fogc: {value: FOG}},
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp sampler3D;varying vec3 d;uniform vec3 s;uniform sampler3D noi;uniform sampler2D wolken;uniform float alt,duft;uniform vec3 fogc;${SKY}
    void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c*=mix(1.,.55,alt*max(n.y,0.));
     // Wolken des Starttags, vorab gerechnet (wolken.mjs): Deckung in der oberen, Helligkeit in der unteren Bildhälfte
     if(n.y>.0004){vec2 q=vec2(fract(atan(n.z,n.x)/6.2831853),pow(n.y,.45));vec2 e=vec2(texture(noi,n*vec3(9.,26.,9.)).r,texture(noi,n*vec3(21.,60.,21.)).g)-.5;q+=e.xy*vec2(.0011,.0045);q.y=clamp(q.y,.002,.998);
      float a=textureLod(wolken,vec2(q.x,.5+.5*q.y),0.).r,l=textureLod(wolken,vec2(q.x,.5*q.y),0.).r*1.6;a=clamp(a*(1.+.9*(e.x+e.y)*(1.-a)*smoothstep(.35,.7,a)),0.,1.)*(1.-alt);
      c=mix(c,mix(vec3(.55,.62,.72),vec3(1.02,1.01,.98),clamp(l,0.,1.25)),a*.92);}
     c=mix(c,fogc,duft*(1.-smoothstep(-.002,.075,n.y)));      // freie Kamera: Der Himmel geht am Horizont in den Dunst über dem Land über, ohne Kante
     c+=vec3(30.,26.,20.)*smoothstep(.99996,.99999,dot(n,s));gl_FragColor=vec4(c,1.);}`});
  const o = new THREE.Mesh(new THREE.SphereGeometry(126000, 32, 16), m);
  o.frustumCulled = false; o.renderOrder = 4; scene.add(o);      // zuletzt: verdeckte Himmelspunkte werden so gar nicht erst gerechnet
  return o;
}

// Raupenweg: zwei Kiesbahnen auf einem bewachsenen Damm. e0, e1: große, gegen die Strecke gedrehte Muster, damit sich der Rand nirgends im Takt wiederholt
const RAUPE = `float d=${WEG('p')};
      if(d<60.){vec2 g=mat2(.79,.61,-.61,.79)*p,g2=mat2(.36,-.93,.93,.36)*p;float k=(1.-smoothstep(1.6,4.,lat))*(1.-nb),e0=nl(vec3(g/173.,.3),1./173.),e1=nl(vec3(g2/41.,.6),1./41.),e2=nl(vec3(g/9.7,.7),1./9.7),e3=nl(vec3(g2/1.9,.1),1./1.9),q=d+(e0-.5)*2.6+(e1-.5)*2.2+(e2-.5)*1.1,w=max(.7,lat*.9),ki=(1.-smoothstep(20.3-w,20.3+w,q))*smoothstep(7.-w,7.+w,q);
       vec3 gr=vec3(.083,.102,.031)*(.75+.5*e1),st=vec3(.40,.315,.20)*(.60+.30*e2+.24*e1+.42*e3)*(1.-.13*(1.-smoothstep(1.2,1.7,abs(abs(d-13.4)-2.9))));c=mix(c,mix(gr,st,ki),k*(1.-smoothstep(30.,58.,q+(e1-.5)*14.)));wat*=1.-k*(1.-smoothstep(34.,52.,q));}`;

// ---- Gelände: Karten der Rampe (1,4 km), der Umgebung (16 km) und des Landes ringsum (64 km), Wasser spiegelt ----
export function gelaende(scene) {
  const g = new THREE.RingGeometry(1, WELTRAND, 96, 52), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y) / WELTRAND, k = Math.pow(r, 2.6) / Math.max(r, 1e-6); p.setXY(i, x * k, y * k); }
  g.rotateX(-Math.PI / 2);
  const m = einbau(new THREE.MeshStandardMaterial({color: 0xffffff, roughness: 1}), {
    uni: {fern: U.fern, weit: U.weit, wasser: U.wasser, sD: U.sD, sp: U.sp, gt: U.gt, fogc: {value: FOG}},
    decl: 'uniform sampler2D fern,weit,wasser;uniform vec3 sD,fogc;float wat,ufer=1.,hs=1.;' + WEG_DECL + NAHRAU + WASSER,
    farbe: `{vec2 p=wP.xz,uf=(p+8000.)/16000.;float n1=texture(noi,vec3(p*.00022,.1)).r,n4=texture(noi,vec3(p*.07,.2)).g,n5=texture(noi,vec3(p*.33,.5)).r;
     const vec3 FK=vec3(1.6,1.42,1.5);vec3 c=texture2D(fern,uf).rgb*FK;lat=length(dFdx(p));ufer=texture2D(wasser,uf).r+(n5-.5)*.10;wat=smoothstep(.47,.56,ufer);c=mix(c,textureLod(fern,uf,3.5).rgb*(.92+.16*n1),wat);
     float nb=1.-smoothstep(585.,700.,max(abs(p.x),abs(p.y)));if(nb>0.){vec2 un=(p+700.)/1400.;vec3 cn=texture2D(nah,un,-.7).rgb;float blau=smoothstep(.10,.30,(cn.b-cn.r)/max(cn.b,.003));      // Wasser ist bläulich, Asphalt grau
      // zum Rand hin an die Helligkeit der Umgebungskarte angleichen, damit kein Rahmen sichtbar wird
      cn*=mix(vec3(1.),clamp(textureLod(fern,uf,2.5).rgb*FK/max(textureLod(nah,un,5.).rgb,vec3(.03)),.5,1.6),smoothstep(240.,640.,max(abs(p.x),abs(p.y))));c=mix(c,cn,nb);wat=mix(wat,(1.-smoothstep(.065,.105,dot(cn,vec3(.3,.5,.2))))*blau,nb);}
     // jenseits davon die Karte des ganzen Landes; noch weiter draußen verliert sich ihr Rand im Dunst
     float aus=smoothstep(7100.,7900.,max(abs(p.x),abs(p.y)));if(aus>0.){vec2 uw=(p+32000.)/64000.;float rd_=smoothstep(28000.,31500.,max(abs(p.x),abs(p.y))+(n1-.5)*2500.);vec3 cw=texture2D(weit,uw).rgb*FK;float uf2=texture2D(wasser,clamp(uw,.004,.996)).g+(n4-.5)*.16*(1.-rd_),w2=smoothstep(.44,.58,uf2);
      cw=mix(cw*(.84+.32*nl(vec3(p*.0061,.7),.0061)),textureLod(weit,uw,2.).rgb*(.92+.16*n1),w2);c=mix(c,cw,aus);wat=mix(wat,w2,aus);ufer=mix(ufer,uf2,aus);
       // Hinter dem Kartenrand (32 km) geht es mit gerader Küste weiter: im Westen Wald und Weiden, im Osten offenes Meer
       if(rd_>0.){float ks=p.x<0.?19400.-(p.x+32000.)*.54:400.+(p.x-32000.)*.16,b0=nl(vec3(p/7300.,.2),1./7300.),b1=nl(vec3(mat2(.6,.8,-.8,.6)*p/1700.,.5),1./1700.);ks=clamp(ks,-3000.,40000.)+(b0-.5)*1500.;float me=smoothstep(200.,-200.,p.y-ks);
        c=mix(c,mix(mix(vec3(.052,.075,.024),vec3(.12,.128,.052),smoothstep(.35,.7,b0*.5+b1*.5)),vec3(.004,.028,.066),me),rd_);wat=mix(wat,me,rd_);ufer=mix(ufer,me,rd_);}}
     // Raupenweg zu den Rampen: Aus geringer Höhe ist die Karte zu grob, dann werden die beiden Kiesbahnen hier berechnet
     if(lat<4.&&nb<1.&&p.y<4508.&&p.y>-60.&&p.x>-2191.&&p.x<2520.){${RAUPE}}
      // Rampe 39B, 1969 fertig, aber leer: Betonplatte mit Fugen und Flammengraben
      if(abs(p.x+2300.)<130.&&abs(p.y-1330.)<115.){vec2 b=p-vec2(-2300.,1330.),e=abs(b)-vec2(108.,92.),g=abs(fract(b/15.24)-.5);float w=max(.4,lat),n2=nl(vec3(p/61.,.4),1./61.),n3=nl(vec3(p/7.3,.9),1./7.3),pl=1.-smoothstep(-w,w,max(e.x,e.y)+(n3-.5)*2.),fu=(1.-smoothstep(.0,.03+lat*.07,.5-max(g.x,g.y)))*min(1.,.4/lat);
       vec3 be=vec3(.37,.345,.30)*(.70+.35*n2+.25*n3)*(1.-.22*fu);be=mix(be,vec3(.075,.068,.060)*(.7+.6*n3),1.-smoothstep(-w,w,max(abs(b.x)-68.6,abs(b.y)-8.9)));c=mix(c,be,pl);wat*=1.-pl;}
     // Schatten der Montagehalle und des Startkontrollzentrums
     if(abs(p.x-2500.)<420.&&abs(p.y-4650.)<460.){${HALLEN.map(k => `{vec2 a=(vec2(${k.x.toFixed(1)},${k.z.toFixed(1)})-p)/sD.xz,b=abs(vec2(${k.bx.toFixed(1)},${k.bz.toFixed(1)})/sD.xz),t0=a-b,t1=a+b;float e=min(t1.x,t1.y),s0=max(max(t0.x,t0.y),0.);hs=min(hs,1.-smoothstep(-2.,2.,min(e,${k.h.toFixed(1)}/sD.y)-s0));}`).join('')}}
     float dn=length(cameraPosition-wP);
     // Boden im Nahen und Mittleren: Grasbüschel, kahle sandige Stellen, Laub. Gras streut dunkler, Sand heller
     float land=1.-wat,gr=smoothstep(.25,.55,(c.g-c.b)/max(c.g,.01));if(land>0.){float quer=lat;lat=sqrt(lat*max(lat,length(dFdy(p))));float a1=nl(vec3(p*.021,.3),.021),a2=nl(vec3(p*.11+a1,.6),.11),a3=nl(vec3(p*.52,.2),.52),a4=nl(vec3(p*2.3,.8),2.3),a5=nl(vec3(p*8.,.4),8.);
      float bu=a2*.40+a3*.34+a4*.26;vec3 cg=c*mix(.60,1.30,smoothstep(.22,.78,bu))*(.74+.52*a5)*(.62+.76*a4);cg=mix(cg,cg*vec3(1.30,1.12,.80),smoothstep(.45,.75,a1));cg=mix(cg,vec3(.40,.345,.235)*(.75+.5*a5),smoothstep(.63,.80,a1*.5+a2*.5)*.55);
      cg*=mix(vec3(1.),vec3(.84,.74,.46),gr*(1.-smoothstep(60.,420.,dn))*(1.-smoothstep(12.,30.,cameraPosition.y-wP.y)));      // zwischen den Büscheln liegt schattige, trockene Streu
      vec3 co=c*(.80+.24*a3+.16*a5);c=mix(c,mix(co,cg,gr),land);lat=quer;}
     // Boden des Flammengrabens: feuerfester Beton in Bahnen, gegen die Mitte schwarz gebrannt, Pfützen vom Löschwasser
     vec2 ap=abs(p);if(ap.y<8.9&&ap.x<108.6){lat=max(lat,1e-3);vec2 g=vec2(p.x/3.05,(p.y+8.85)/2.95),e=abs(fract(g)-.5);float id=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5),d=min((.5-e.x)*3.05,(.5-e.y)*2.95);
      float b1=nl(vec3(p*vec2(.02,.11),.4),.11),b2=nl(vec3(p*vec2(.3,.9),.9),.9),b3=nl(vec3(p*4.,.1),4.),br=exp(-ap.x/62.);
      c=mix(vec3(.42,.385,.33),vec3(.13,.112,.095),clamp(br*1.2+(b1-.5)*.9,0.,1.))*(.82+.3*id)*(.78+.44*b2)*(.86+.28*b3);c=mix(c,vec3(.33,.19,.10),smoothstep(.60,.80,b1*.4+b2*.6)*.35);c*=1.-.5*(1.-smoothstep(.02,.02+lat*1.4,d))*min(1.,.05/lat+.1);
      float sch=min(abs(ap.y-4.9),abs(ap.y-6.4));c=mix(c,vec3(.21,.15,.115)*(.7+.6*b3),1.-smoothstep(.07,.07+lat,sch));      // Schienen des Flammenabweisers
      float rin=1.-smoothstep(.35,1.1,abs(ap.y-8.1));wat=smoothstep(.55,.63,nl(vec3(p*vec2(.022,.045),.8),.045)*.72+nl(vec3(p*.3,.5),.3)*.28+rin*.09)*.5*(1.-smoothstep(96.,108.,ap.x));c*=1.-.45*smoothstep(.0,.72,wat);}
     diffuseColor.rgb=c;}`,
    nach: 'reflectedLight.directDiffuse*=hs;reflectedLight.directSpecular*=hs;',
    ende: `if(wat>0.)outgoingLight=mix(outgoingLight,wasserfarbe(diffuseColor.rgb,ufer,vS.b,fogc),wat);
outgoingLight=mix(outgoingLight,fogc,.65*smoothstep(27000.,70000.,length(wP.xz)));`});
  const o = new THREE.Mesh(g, m);
  o.position.y = GY - .12; o.receiveShadow = true; o.renderOrder = 3; scene.add(o);      // nach Bauten und Pflanzen, aus demselben Grund
  hallen(scene, GY);
  return o;
}
