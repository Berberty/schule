// Die feste Welt: Sonne des 16. Juli 1969 um 9:32 Uhr Ortszeit, Himmel, Gelände von Cape Kennedy, Werkstoffe.
// Koordinaten: Deck der Startplattform y = 0, Gelände y = -27; Norden bei -x (dort steht der Turm), Osten (Meer, Sonne) bei -z.
import * as THREE from 'three';
import {VOLQ} from './rauch.js';
import {FE, FEUER_DECL, FEUER_FLAECHE} from './feuer.js';

export const GY = -27;
// Sonnenstand: 36,5° hoch, Azimut 83,6° (fast genau im Osten)
export const SUN = new THREE.Vector3(-.089, .595, -.799).normalize();
export const FOG = new THREE.Color(.52, .63, .74);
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

// Gemeinsame Größen aller Oberflächen. vk: x = Rauchvolumen aktiv, y = Stärke des Feuerscheins. rs.x = Verrußung (wächst beim Brennen)
export const U = {
  noi: {value: noise3()}, noiF: {value: noise3(48, true)},      // noiF: mit Verkleinerungsstufen für Oberflächen, damit feine Muster in der Ferne nicht flimmern
  vol: {value: null}, vk: {value: new THREE.Vector2(0, 1)}, rs: {value: new THREE.Vector2(.5, 0)},
  nah: {value: null}, fern: {value: null}, wasser: {value: null}, sD: {value: SUN}, rI: {value: new THREE.Matrix4()},
  pw: {value: [0, 0, 0, 0, 0]}, gt: {value: 0}                    // Schub der fünf Triebwerke (0…1) und laufende Zeit, für das Glühen in den Düsen
};

export const SKY = `vec3 sky(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.55,.66,.76),vec3(.085,.215,.53),pow(h,.44));float m=max(dot(d,s),0.);c+=vec3(1.,.82,.58)*(pow(m,5.)*.13+pow(m,70.)*.5);return c;}`;

// ---- Werkstoffe ----
// Jede Oberfläche bekommt: Weltposition, Schatten des Rauchs auf dem Sonnenlicht, Feuerschein aus dem Rauchvolumen.
// Dazu je nach Angabe: Schmutz, Fugen, Gebrauchsspuren der Triebwerke, Ruß durch den Start, Geländekarte von oben.
const LICHT = THREE.ShaderChunk.lights_fragment_begin;
const DIR = 'getDirectionalLightInfo( directionalLight, directLight );';
if (!LICHT.includes(DIR)) console.warn('Lichtbaustein hat sich geändert: Rauchschatten fehlt');
const BUCKEL = k => `{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a=cross(sy,normal),b=cross(normal,sx);float dt=dot(sx,a)*faceDirection;vec3 gr=sign(dt)*(dFdx(uH)*a+dFdy(uH)*b);normal=normalize(abs(dt)*normal-gr*${k});
 vec3 g_=(viewMatrix*vec4(uG,0.)).xyz;normal=normalize(normal-(g_-normal*dot(g_,normal)));}`;      // uG: fertig berechnetes Gefälle (feiner als die Ableitung über Bildpunkte)

// Gebrauchsspuren: Kühlrohre, Knitterdämmung, Anlauffarben, Ruß, Schlieren (0 Düse außen, 1 Düse innen, 2 Hitzeschild und Verkleidungen, 3 Metallteile)
const GEBRAUCH = (mode, extra = '') => `{vec3 p=lP;vec2 c=length(p.xz)<2.1?vec2(0.):sign(p.xz)*3.267;vec2 e=p.xz-c;float an=atan(e.y,e.x),y=p.y,id=c.x*.7+c.y*1.3;
 float n1=texture(noi,p*.23+id).r,n2=texture(noi,p*.9+id).g,n3=texture(noi,p*3.1).r,st=texture(noi,vec3(e.x*.75,y*.045+id,e.y*.75)).r,st2=texture(noi,vec3(e.x*2.6,y*.09,e.y*2.6)).g;
 vec3 col=diffuseColor.rgb;
 ${mode === 0 ? `float s2=an*3.8197,fx=fract(s2),fy=y/.38-.03,aa=clamp(1.-fwidth(s2)*9.,0.,1.);      // Düsenverlängerung: Dämmfelder aus Knitterfolie zwischen den Ringen
  float rx=min(fx,1.-fx)*.42,ry=abs(fract(fy)-.5),feld=smoothstep(.0,.055,rx),id2=fract(sin(dot(floor(vec2(s2,fy)),vec2(12.9,78.2))+id)*43758.5);
  float kn=abs(texture(noi,p*1.35+id2).g-.5)+.35*abs(n3-.5);uH=feld*.016*aa+n2*.010;{const float E=.012;vec3 q=p*1.35+id2;float k0=abs(texture(noi,q).g-.5);uG=(vec3(abs(texture(noi,q+vec3(E,0.,0.)).g-.5),abs(texture(noi,q+vec3(0.,E,0.)).g-.5),abs(texture(noi,q+vec3(0.,0.,E)).g-.5))-k0)*(1.35/E)*.040*feld;}+sin(feld*3.14)*.004;
  col=mix(vec3(.50,.485,.46),vec3(.62,.60,.565),id2)*(.72+.75*n3*n2+.25*id2);col*=mix(1.,.45+.55*feld,aa);
  float ht=y+(n1-.5)*1.1;vec3 tint=mix(vec3(.20,.215,.255),vec3(.31,.235,.225),smoothstep(.35,.75,ht));tint=mix(tint,vec3(.46,.37,.25),smoothstep(.75,1.3,ht));col=mix(col,tint,(1.-smoothstep(1.2,2.2,ht))*(.30+.45*n2));
  float run=smoothstep(.60,.84,st2)*smoothstep(.1,1.2,y);col=mix(col,vec3(.17,.115,.07),run*.45);uR+=.10*n3+run*.2;
  uSoot=(1.-smoothstep(-.7,.75+rs.x*2.1,y+(st-.5)*2.4+(n2-.5)*.8))*.9;`
  : mode === 4 ? `float ph=an*89.,aa=clamp(1.-fwidth(ph)*.55,0.,1.),w_=abs(cos(ph));uH=w_*.013*aa+n3*.002;      // Brennkammer: 178 Kühlrohre
  col*=mix(.86,.42+.72*w_,aa);col=mix(col,vec3(.50,.40,.27),smoothstep(.45,.75,n1)*.45);col=mix(col,vec3(.22,.24,.30),smoothstep(.55,.8,n2)*.35);uR+=.12*n3;uSoot=1.-smoothstep(1.2,1.4+rs.x*1.7,y+(st-.5)*1.5);`
  : mode === 5 ? `uH=n3*.004+n2*.006;float an2=smoothstep(.42,.70,n1*.6+n3*.4);col=mix(col,vec3(.47,.37,.24),an2*.55);col=mix(col,vec3(.24,.25,.33),smoothstep(.62,.82,n2)*.45);col*=.78+.42*n2;uR+=.16*n3;uSoot=(1.-smoothstep(.2,.65,st))*mix(.25,.8,rs.x)*(1.-smoothstep(2.6,4.2,y)*.6);`
  : mode === 1 ? `float ph=an*89.,aa=clamp(1.-fwidth(ph)*.55,0.,1.);uH=n2*.012+n3*.005+abs(cos(ph))*.012*aa*smoothstep(1.95,2.05,y);uH+=(1.-smoothstep(1.95,2.05,y))*.010*step(.08,abs(fract(y*5.)-.5));col=mix(col,vec3(.16,.10,.06),smoothstep(.5,.75,n1)*.6);uSoot=.55+.45*st;`
  : mode === 2 ? `uH=(n2*.012+n3*.004);float ed=(1.-smoothstep(3.2,3.4+rs.x*5.,y+(st-.5)*3.4));col=mix(col,vec3(.42,.30,.18),ed*.55*rs.x);float chip=smoothstep(.70,.86,n3*.62+n2*.38)*(1.-smoothstep(3.6,8.5,y));col=mix(col,vec3(.24,.225,.21),chip*.7);col*=.86+.26*n2;uSoot=1.-smoothstep(2.6,3.0+rs.x*4.6,y+(st-.5)*3.2+(n1-.5));${extra}`
  : `uH=n2*.014+n3*.006;col=mix(col,vec3(.19,.085,.035),smoothstep(.50,.80,n1*.5+n3*.5)*.6);col*=.7+.5*n2;uSoot=(1.-smoothstep(.25,.70,st))*mix(.45,.9,rs.x);`}
 uSoot*=mix(.55,1.,smoothstep(0.,.6,rs.x))*(.72+.5*n3);uSoot=clamp(uSoot,0.,.96);diffuseColor.rgb=mix(col,vec3(.017,.015,.014),uSoot*(.45+.55*rs.x));}`;

// Das Innere einer brennenden F-1-Düse: Am Düsenansatz liegt der dunkle, fette Abgasfilm der Turbine an der Wand, darüber leuchtet das Gas,
// Düsenhals und Einspritzkopf sind weißgelb. Die Helligkeit des Gases wächst mit dem Weg des Sehstrahls durch die Düse.
const GLUT = `{vec2 q=lP.xz;float kw=length(q)<2.1?pw[0]:(q.x>0.?(q.y<0.?pw[1]:pw[4]):(q.y<0.?pw[2]:pw[3]));
 if(kw>.003){vec3 rd=normalize(mat3(rI)*(wP-cameraPosition));float y=max(lP.y,0.);float L=min(y/max(rd.y,.04),3.8);
  float st=texture(noi,vec3(lP.x*1.5,lP.y*.10+gt*2.,lP.z*1.5)).g,fl=texture(noi,vec3(lP.x*.45,lP.y*.22+gt*7.,lP.z*.45)).r;
  float film=1.-smoothstep(1.6,2.5,y+(st-.5)*.9);
  vec3 gf=vec3(1.,.24,.035)*(.30+1.5*st)*(.5+.5*smoothstep(0.,1.9,y))+vec3(1.,.40,.10)*.8*(1.-exp(-.4*L));
  vec3 gg=mix(vec3(1.,.42,.10),vec3(1.,.66,.30),smoothstep(2.2,3.6,y))*(2.2+5.*smoothstep(2.,3.7,y))*(1.35-exp(-.6*L));
  vec3 g=mix(gg,gf,film)+vec3(1.,.80,.56)*46.*smoothstep(3.1,4.05,y);
  totalEmissiveRadiance+=g*kw*kw*(.78+.44*fl);}}`;

export function einbau(m, o = {}) {
  m.customProgramCacheKey = () => 'w' + JSON.stringify(o, (k, v) => k === 'uni' ? Object.keys(v) : v);      // Schlüssel ohne die laufenden Werte: sonst würde bei jeder Änderung neu übersetzt
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, {noi: U.noiF, vol: U.vol, vk: U.vk, rs: U.rs, nah: U.nah, rI: U.rI, ...FE});
    if (o.uni) Object.assign(s.uniforms, o.uni);
    let farbe = '';
    if (o.karte) farbe += `diffuseColor.rgb*=texture2D(nah,(wP.xz+700.)/1400.).rgb*1.12;`;
    if (o.dirt) { const [amt, sc] = o.dirt; farbe += `{float a=texture(noi,wP*${sc}).r,b=texture(noi,wP*${sc * .13}).g,c=texture(noi,wP*vec3(${sc * 2},${sc * .12},${sc * 2})).g;diffuseColor.rgb*=1.+${amt}*((a-.5)*.6+(b-.5)*.9+(c-.5)*.7);}`; }
    if (o.fugen) farbe += `{float dn=length(cameraPosition-wP),k=1.-smoothstep(30.,110.,dn),r_=floor(wP.y/.3);vec2 q=vec2((wP.x+r_*.31)/.62,wP.y/.3),f=abs(fract(q)-.5);float fu=max(smoothstep(.42,.49,f.y),smoothstep(.46,.49,f.x)),id=fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5);diffuseColor.rgb*=mix(1.,(.8+.4*id)*(1.-.4*fu),k);}`;
    if (o.used !== undefined) farbe += GEBRAUCH(o.used, o.extra);
    // Ruß und Hitzespuren durch den Start: nahe am Flammenweg, wächst mit der Brenndauer
    if (o.russ) farbe += `{float n=texture(noi,wP*.07).r*.6+texture(noi,wP*.31).g*.4;float nah_=1.-smoothstep(${o.russ[1].toFixed(1)},${o.russ[0].toFixed(1)},length(wP.xz*vec2(1.,1.25))+wP.y*${(o.russ[2] || 0).toFixed(2)});
      float k=rs.y*nah_*smoothstep(.25,.7,n+rs.y*.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.026,.022),k*.85);uR+=k*.3;}`;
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
varying vec3 wP;varying vec3 lP;uniform highp sampler3D noi;uniform highp sampler3D vol;uniform sampler2D nah;uniform vec2 vk,rs;vec3 uG=vec3(0.);float uH=0.,uSoot=0.,uR=0.;vec4 vS;${VOLQ}${FEUER_DECL}
${o.decl || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${o.vor || ''}${farbe}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (o.used !== undefined ? 'roughnessFactor=clamp(roughnessFactor+uR+uSoot*.42+(texture(noi,lP*.9).g-.5)*.35,.16,1.);' : 'roughnessFactor=clamp(roughnessFactor+uR,.05,1.);') + (o.rauh || ''))
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=1.-uSoot*.75;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.used !== undefined || o.buckel ? BUCKEL(o.buckel || '.8') : ''))
      .replace('#include <lights_fragment_begin>', `{vec3 q=volq(wP+vec3(0.,1.,0.));vS=vk.x*volin(q)>.5?textureLod(vol,q,.5):vec4(0.,0.,1.,0.);}
${LICHT.replace(DIR, DIR + 'directLight.color*=vS.b;')}
${FEUER_FLAECHE}`)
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
 float fu=1.-smoothstep(.006,.016,s_);float beul=sin(fract(w)*3.1416)*sin(fract(fy)*3.1416);uH+=(beul*.005*(.6+.8*n1)-fu*.006)*k;col*=1.-.30*fu*k;col*=.97+.04*beul;float lauf=smoothstep(.55,.85,texture(noi,vec3(e.x*1.9,y*.07,e.y*1.9)).r);col*=1.-.16*lauf;}`;
// Hitzeschild: Platten mit Schrauben
const SCHILD = `if(y<4.6){const float E=.03;vec3 q=p*1.7;float k0=texture(noi,q).r,m_=texture(noi,p*.42+3.).g;      // Hitzeschild: gespachtelte Dämmmasse, fleckig, mit Fugen der Tafeln
 uG=(vec3(texture(noi,q+vec3(E,0.,0.)).r,texture(noi,q+vec3(0.,E,0.)).r,texture(noi,q+vec3(0.,0.,E)).r)-k0)*(.045/E);
 vec2 g=p.xz/1.22,f=min(fract(g),1.-fract(g))*1.22;float fu=1.-smoothstep(.004,.022,min(f.x,f.y)),id2=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5);
 col=mix(vec3(.36,.30,.235),vec3(.47,.43,.37),m_)*(.72+.5*k0)*(.9+.2*id2)*(1.-.4*fu);uR+=.2;}`;
export const MT = {
  // Rakete
  paint: S([1, 1, 1], .40, 0, {used: 2, rak: 1, extra: HAUT}), sm: S([1, 1, 1], .30, .55, {}, {envMapIntensity: 1.1}), bpc: S([.84, .84, .82], .42, 0),
  les: S([.80, .80, .78], .45, .05), lestruss: S([.42, .43, .44], .45, .6), fair: S([.82, .82, .81], .42, 0, {used: 2, rak: 1, extra: VERKL}), fin: S([.80, .80, .79], .42, .05, {used: 2, rak: 1}),
  heat: S([.34, .32, .285], .7, .2, {used: 2, rak: 1, extra: SCHILD}),
  // F-1: Dämmung der Düsenverlängerung, Kühlrohre der Brennkammer, Ringe und Sammler aus Nickelstahl, polierte Kolbenstangen, Faltenbalg
  ext: S([.58, .56, .53], .36, .72, {used: 0, rak: 1}, {envMapIntensity: 1.15}), tube: S([.60, .575, .53], .34, .8, {used: 4, rak: 1}, {envMapIntensity: 1.15}), mani: S([.56, .54, .51], .34, .8, {used: 5, rak: 1}, {envMapIntensity: 1.1}),
  blank: S([.80, .80, .79], .16, .95, {}, {envMapIntensity: 1.2}), boot: S([.46, .45, .42], .75, .15, {}, {side: D2}),
  bellin: S([.10, .085, .075], .8, .3, {used: 1, rak: 1, uni: {pw: U.pw, gt: U.gt}, decl: 'uniform float pw[5];uniform float gt;uniform mat4 rI;', nach: GLUT}, {side: D2}),
  duct: S([.44, .415, .38], .42, .75, {used: 5, rak: 1}), rod: S([.62, .61, .59], .30, .9, {}), dark: S([.035, .035, .04], .6, .2),
  // Startplattform
  deck: S([.25, .255, .26], .88, .05, {dirt: [.4, .11], russ: [34, 6, 0],
    // Stahlplatten mit Stößen, jede Platte etwas anders gealtert, feine Riffelung
    farbe: `{vec2 g=wP.xz/2.44,f=abs(fract(g)-.5);float naht=smoothstep(.46,.495,max(f.x,f.y)),id=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5);diffuseColor.rgb*=(.84+.26*id)*(1.-.5*naht)*(.86+.28*texture(noi,wP*2.1).r);uR+=.1*id;}`}, {envMapIntensity: .3}), mlpan: S([.56, .575, .57], .62, .15, {dirt: [.5, .09], russ: [30, 12, 1.2], farbe: `{float st=smoothstep(.5,.8,texture(noi,vec3(wP.x*1.7,wP.y*.05,wP.z*1.7)).r);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.52,.40),st*.5);float nh=abs(fract(wP.y/1.9)-.5);diffuseColor.rgb*=1.-.22*smoothstep(.487,.497,nh);}`}), mlrib: S([.47, .485, .48], .6, .2, {dirt: [.5, .2], russ: [30, 12, 1.2]}),
  steel: S([.33, .34, .34], .7, .3, {dirt: [.8, .2], russ: [40, 10, 0]}), rail: S([.62, .53, .12], .6, .2), conc: S([.50, .48, .43], .95, 0, {dirt: [.7, .045]}), pipe: S([.52, .54, .56], .35, .6, {used: 3, welt: 1}),
  wpipe: S([.78, .78, .76], .45, .1), grey: S([.40, .42, .43], .6, .3, {dirt: [.6, .2]}), white: S([.80, .80, .78], .5, 0, {dirt: [.3, .1]}),
  hold: S([.60, .47, .10], .6, .25, {used: 3, welt: 1}), holdarm: S([.66, .53, .12], .55, .25, {used: 3, welt: 1}), tsm: S([.74, .70, .58], .55, .1, {dirt: [.6, .3], russ: [22, 6, 0]}),
  // Turm und Schwenkarme
  lut: S([.50, .085, .05], .6, .15, {dirt: [.4, .1], russ: [70, 16, 2.2]}), lutd: S([.33, .07, .045], .7, .15, {russ: [70, 16, 2.2]}), shaft: S([.40, .115, .08], .8, .1, {dirt: [.4, .1]}), grate: S([.16, .085, .07], .9, .2, {}, {side: D2}),
  teal: S([.10, .34, .33], .5, .1), yellow: S([.78, .58, .07], .5, .1, {dirt: [.3, .2]}), craner: S([.50, .09, .05], .6, .2), arm: S([.52, .13, .07], .6, .2), armdark: S([.20, .07, .05], .7, .2),
  // Rampe
  pad: S([1, 1, 1], .93, 0, {karte: 1, dirt: [.35, .5], farbe: `{float dn=length(cameraPosition-wP),k=1.-smoothstep(50.,190.,dn);vec2 f=abs(fract(wP.xz/7.6)-.5);diffuseColor.rgb*=1.-.3*k*smoothstep(.492,.499,max(f.x,f.y));}`}), padwall: S([.47, .455, .42], .95, 0, {dirt: [.8, .05], russ: [130, 30, 0]}), brick: S([.40, .34, .28], .95, 0, {dirt: [.8, .08], fugen: 1, russ: [150, 40, 0]}, {side: D2}),
  defl: S([.43, .385, .33], .85, .05, {dirt: [.45, .3], russ: [60, 0, 0], farbe: `{float sx=abs(wP.x);vec2 q=vec2(wP.z/2.57,(sx+wP.y*.7)/2.3),f=abs(fract(q)-.5);float fu=max(smoothstep(.475,.495,f.x),smoothstep(.475,.495,f.y)),id=fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5),st=texture(noi,vec3(wP.z*1.2,wP.y*.08+sx*.05,.3)).r;diffuseColor.rgb*=(1.-.45*fu)*(.72+.42*st)*(.9+.2*id);}`})
};

// ---- Himmel ----
export function himmel(scene) {
  const m = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {s: {value: SUN}, noi: U.noi, alt: {value: 0}},
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp sampler3D;varying vec3 d;uniform vec3 s;uniform sampler3D noi;uniform float alt;${SKY}
    void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c*=mix(1.,.55,alt*max(n.y,0.));
     if(n.y>.012){vec2 p=n.xz/(n.y+.09);
      // hoher, dünner Schleier und ein paar flache Haufenwolken über dem Meer (Wetter des Starttags)
      float ci=texture(noi,vec3(p.x*.03+p.y*.012,p.y*.011-p.x*.004,.4)).r*.62+texture(noi,vec3(p*.085,.1)).g*.38;
      float veil=smoothstep(.30,.78,ci)*smoothstep(.0,.22,n.y)*(1.-alt);
      c=mix(c,vec3(.84,.89,.95)*(1.+.7*pow(max(dot(n,s),0.),3.)),veil*.30);
      float a=texture(noi,vec3(p*.055,.2)).r*.6+texture(noi,vec3(p*.17,.6)).g*.3+texture(noi,vec3(p*.6,.3)).r*.13;
      float k=smoothstep(.60,.82,a)*smoothstep(.015,.07,n.y)*(1.-smoothstep(.12,.36,n.y));float l=texture(noi,vec3((p+s.xz*.5)*.055,.2)).r;
      c=mix(c,vec3(1.02,1.,.97)*(1.15-.55*l),k*.72);}
     c+=vec3(30.,26.,20.)*smoothstep(.99996,.99999,dot(n,s));gl_FragColor=vec4(c,1.);}`});
  const o = new THREE.Mesh(new THREE.SphereGeometry(30000, 32, 16), m);
  o.frustumCulled = false; o.renderOrder = -1; scene.add(o);
  return o;
}

// ---- Gelände: Karte der Umgebung (16 km) und der Rampe (1,4 km), Wasser spiegelt ----
export function gelaende(scene) {
  const g = new THREE.RingGeometry(1, 29000, 96, 44), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y) / 29000, k = Math.pow(r, 2.2) / Math.max(r, 1e-6); p.setXY(i, x * k, y * k); }
  g.rotateX(-Math.PI / 2);
  const m = einbau(new THREE.MeshStandardMaterial({color: 0xffffff, roughness: 1}), {
    uni: {fern: U.fern, wasser: U.wasser, sD: U.sD},
    decl: 'uniform sampler2D fern,wasser;uniform vec3 sD;float wat;',
    farbe: `{vec2 p=wP.xz,uf=(p+8000.)/16000.;float n1=texture(noi,vec3(p*.00022,.1)).r,n4=texture(noi,vec3(p*.07,.2)).g,n5=texture(noi,vec3(p*.33,.5)).r;
     const vec3 FK=vec3(1.6,1.42,1.5);vec3 c=texture2D(fern,uf).rgb*FK;wat=smoothstep(.45,.62,texture2D(wasser,uf).r);c=mix(c,textureLod(fern,uf,3.5).rgb*(.92+.16*n1),wat);
     float nb=1.-smoothstep(585.,700.,max(abs(p.x),abs(p.y)));if(nb>0.){vec2 un=(p+700.)/1400.;vec3 cn=texture2D(nah,un,-.7).rgb;
      // zum Rand hin an die Helligkeit der Umgebungskarte angleichen, damit kein Rahmen sichtbar wird
      cn*=mix(vec3(1.),clamp(textureLod(fern,uf,2.5).rgb*FK/max(textureLod(nah,un,5.).rgb,vec3(.03)),.5,1.6),smoothstep(240.,640.,max(abs(p.x),abs(p.y))));c=mix(c,cn,nb);wat=mix(wat,1.-smoothstep(.065,.105,dot(cn,vec3(.3,.5,.2))),nb);}
     // jenseits der Karte: Meer im Osten, sonst Lagunen und flaches Land
     float aus=smoothstep(7000.,7900.,max(abs(p.x),abs(p.y)));if(aus>0.){float sea=1.-smoothstep(-1300.,-900.,p.y+(n1-.5)*300.);float w2=max(sea,smoothstep(.52,.56,n1));c=mix(c,mix(vec3(.095,.115,.05),mix(vec3(.02,.05,.07),vec3(.02,.085,.14),sea),w2),aus);wat=mix(wat,w2,aus);}
     float dn=length(cameraPosition-wP);
     // feine Körnung von Gras und Sand, in der Ferne ausgeblendet
     c*=mix(.74+.32*n4+.24*n5,1.,wat);c*=mix(1.,.60+.52*texture(noi,vec3(p*1.7,.3)).r+.34*texture(noi,vec3(p*6.3,.8)).g,(1.-wat)*(1.-smoothstep(30.,240.,dn)));
     diffuseColor.rgb=c;}`,
    ende: `if(wat>0.){vec3 v=normalize(cameraPosition-wP);float wd=length(cameraPosition-wP),wk=.26*(1.-smoothstep(500.,3500.,wd));vec2 wa=wP.xz*mat2(.8,.6,-.6,.8);vec3 n=normalize(vec3((texture(noi,vec3(wa*.0113,.3)).r+texture(noi,vec3(wP.xz*.0031,.6)).g-1.)*wk,1.,(texture(noi,vec3(wa*.0147,.8)).g+texture(noi,vec3(wP.zx*.0037,.2)).r-1.)*wk));float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 rr=reflect(-v,n);
     outgoingLight=mix(outgoingLight,mix(outgoingLight,vec3(.44,.56,.70)*(.35+.65*vS.b),f)+vec3(1.,.85,.6)*pow(max(dot(rr,sD),0.),140.)*1.6*vS.b,wat);}`});
  const o = new THREE.Mesh(g, m);
  o.position.y = GY - .12; o.receiveShadow = true; scene.add(o);
  // Montagehalle (VAB), 5,2 km entfernt im Südwesten – 1969 noch ohne Flagge
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const x = c.getContext('2d');
  x.fillStyle = '#dcdbd5'; x.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 64; i++) { x.fillStyle = i % 2 ? 'rgba(0,0,0,.035)' : 'rgba(255,255,255,.05)'; x.fillRect(i * 8, 0, 8, 384); }
  x.fillStyle = '#2f3236'; x.fillRect(120, 20, 62, 364); x.fillRect(330, 20, 62, 364); x.fillStyle = '#a9aaa6'; x.fillRect(0, 300, 512, 84);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const vab = new THREE.Mesh(new THREE.BoxGeometry(218, 160, 158), new THREE.MeshStandardMaterial({map: t, roughness: .9}));
  vab.position.set(2440, GY + 80, 4590); scene.add(vab);
  return o;
}
