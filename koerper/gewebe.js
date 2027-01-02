// Gewebe: ein Stoff je Teil, das Aussehen entsteht auf der Grafikkarte. Dazu „Geist“, der durchsichtige Umriss. Alle Regler hängen an WELT (für alle gleich) oder am Teil
import * as T from '../saturn-v/lib/three.module.min.js';
const { min, max, floor, hypot } = Math;
// ---------- Rauschen als räumliches Bild: R und G weich, B Zellgrenzen, A Abstand zum Zellkern ----------
export function rauschbild(N = 48, zelle = 4) {
  let s = 7; const z = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, d = new Uint8Array(N * N * N * 4), M = N / zelle, K = new Float32Array(M * M * M * 3); for (let i = 0; i < K.length; i++) K[i] = .12 + .76 * z();
  let o = 0; for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / zelle, y = j / zelle, w = k / zelle, X = floor(x), Y = floor(y), W = floor(w); let a = 9, b = 9; for (let c = -1; c < 2; c++) for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const q = (((X + u + M) % M) + ((Y + v + M) % M) * M + ((W + c + M) % M) * M * M) * 3, e = hypot(X + u + K[q] - x, Y + v + K[q + 1] - y, W + c + K[q + 2] - w); if (e < a) { b = a; a = e; } else if (e < b) b = e; }
    d[o++] = z() * 255; d[o++] = z() * 255; d[o++] = min(255, (b - a) * 300); d[o++] = min(255, a * 210);
  }
  const t = new T.Data3DTexture(d, N, N, N); t.format = T.RGBAFormat; t.type = T.UnsignedByteType; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}
export const WELT = { uBild: { value: null }, uZeit: { value: 0 }, uNah: { value: 0 }, uScan: { value: 999 }, uPuls: { value: 0 }, uAtem: { value: 0 }, uStrom: { value: 0 }, uDruck: { value: 0 }, uBlase: { value: 0 }, uRaum: { value: 0 } };
const KOPF = `precision highp sampler3D; uniform sampler3D uBild; uniform float uZeit,uNah,uScan,uStrom,uRaum; uniform float uModus,uGeist,uLeucht; uniform vec3 uFarbe,uTief; varying vec3 vO,vB; varying float vT,vZ; varying vec4 vW;
vec4 rb(vec3 p){return texture(uBild,p/48.);}
float ra(vec3 p){return .55*rb(p).r+.3*rb(p*2.3+7.).g+.15*rb(p*5.1+3.).r;}
// Relief aus der Nähe: weich zwischen den Stützstellen, sonst sieht man Kästchen
vec4 rw(vec3 p){p+=.5;vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(uBild,(i+f)/48.-.5/48.);}
float rs(vec3 p){return .55*rw(p).r+.3*rw(p*2.3+7.).g+.15*rw(p*5.1+3.).r;}
float linie(float v,float b){return 1.-smoothstep(0.,b,abs(v-.5));}
float adern(vec3 p){float a=rb(p*.5).r*.6+rb(p*1.1+9.).g*.4; float b=rb(p*1.3+21.).g*.6+rb(p*2.7+5.).r*.4; return max(linie(a,.035),.7*linie(b,.045));}
`;
// je Gewebe: f Farbe, h Höhe fürs Relief, rau Glanz. Aus q (Ort in cm), t (Tiefe), w (Werte)
const ART = {
  nass: ['f*=.80+.40*ra(q*3.);f=mix(f,vec3(.45,.05,.04),.34*adern(q*1.5)*nah);h=.5*ra(q*9.);', .42, .75, 1], glatt: ['f*=.88+.24*ra(q*4.);h=.3*ra(q*12.);', .45, .5, .7],
  herz: ['float fett=smoothstep(.25,.75,w.x+.25*(ra(q*4.)-.5));f=mix(f*(.72+.5*ra(vec3(q.x+q.y*.6,q.y*.35-q.x*.3,q.z)*5.)),vec3(.93,.70,.34)*(.8+.35*ra(q*6.)),fett);f=mix(f,vec3(.35,.03,.03),.3*adern(q*1.3)*(1.-fett)*nah);h=.6*ra(q*8.)+fett*.5;', .36, .9, 1],
  ader: ['f*=.86+.25*ra(q*3.);float p=fract(uStrom-length(vO-vec3(1.4,129.,1.6))*.0125);f+=f*1.3*exp(-p*p*90.);h=.2*ra(q*8.);', .34, .8, .8], vene: ['f*=.86+.25*ra(q*3.);h=.2*ra(q*8.);', .38, .7, .8],
  lunge: ['vec4 z=rb(q*2.6);float g=1.-smoothstep(.02,.20,z.b);f*=.80+.4*ra(q*2.2);f=mix(f,vec3(.34,.22,.25),.42*g*(.4+.6*ra(q*.9+4.)));f=mix(f,f*vec3(.86,.80,.84),w.x*.5);h=.35*z.b+.3*ra(q*11.);', .48, .55, 1],
  knorpel: ['float r=smoothstep(.2,.7,w.x);f=mix(f*(.8+.4*ra(q*4.)),vec3(.90,.88,.80),r*.85);f=mix(f,vec3(.5,.08,.06),.3*adern(q*2.)*(1.-r)*nah);h=.4*ra(q*9.);', .4, .7, 1],
  platte: ['float s=smoothstep(.35,.75,w.x);vec3 d=normalize(vec3(q.x,0.,q.z+1.)+.001);vec3 u=q-d*dot(q,d)*.92;f=mix(f*(.62+.75*ra(u*6.)),vec3(.90,.82,.72)*(.85+.3*ra(u*5.)),s);h=.7*ra(u*6.);', .45, .5, 1],
  druese: ['vec4 z=rb(q*6.);f*=.72+.5*smoothstep(0.,.5,z.b);f*=.85+.3*ra(q*3.);f=mix(f,vec3(.6,.12,.08),.25*adern(q*1.8)*nah);h=.9*smoothstep(0.,.6,z.b);', .46, .6, 1],
  leber: ['f*=.78+.44*ra(q*2.);vec4 z=rb(q*12.);f*=.90+.16*smoothstep(0.,.5,z.b);h=.25*ra(q*10.)+.12*z.b;', .30, .9, 1],
  darm: ['f*=.84+.32*ra(q*2.6);f=mix(f,vec3(.62,.10,.08),.5*adern(q*1.9)*nah);h=.45*ra(q*7.);', .36, .85, 1],
  dick: ['float b=smoothstep(.3,.8,w.x);f*=.80+.4*ra(q*2.4);f=mix(f,vec3(.93,.78,.66),b*.7);f=mix(f,vec3(.55,.09,.07),.42*adern(q*1.6)*(1.-b)*nah);h=.5*ra(q*6.);', .40, .8, 1],
  hirn: ['f=mix(f,uTief,.45*smoothstep(.25,.85,w.x));f*=.86+.28*ra(q*3.);float a=adern(q*.9+2.);f=mix(f,vec3(.50,.07,.08),.6*a*nah*(1.-.6*w.x));h=.35*ra(q*8.)+.4*a;', .34, .85, 1],
  auge: ['float g=w.x*60.;vec2 e=vO.xy-vec2(vO.x>0.?3.1:-3.1,163.);float win=atan(e.y,e.x);vec3 iris=mix(vec3(.16,.30,.36),vec3(.42,.58,.56),rb(vec3(win*14.,g*.25,2.)).r);iris=mix(vec3(.62,.44,.22),iris,smoothstep(9.,17.,g));iris*=.55+.9*smoothstep(28.,24.,g);f=mix(iris,f,smoothstep(27.,29.5,g));f=mix(vec3(.008),f,smoothstep(8.,9.2,g));f=mix(f,vec3(.75,.12,.10),.5*adern(q*4.)*smoothstep(34.,60.,g));h=0.;', .07, 1, 1],
  knochen: ['f*=.84+.32*ra(q*1.7);f=mix(f,f*vec3(.84,.72,.52),.5*smoothstep(.5,.75,ra(q*.6+11.)));float p=rb(q*9.).a;f*=1.-.20*smoothstep(.35,.1,p)*nah;h=.55*ra(q*7.)-.4*smoothstep(.35,.1,p);', .62, .22, .5], zahn: ['f*=.94+.12*ra(q*3.);h=0.;', .2, .9, .5],
  muskel: ['vec3 d=normalize(w.xyz*2.-1.+1e-4),u=q-d*dot(q,d)*.955;float s=smoothstep(.25,.75,w.w);float x=ra(u*4.2),y=rb(u*13.).r;f*=.52+.62*x+.34*y*nah;f=mix(f,vec3(.93,.86,.76)*(.76+.34*x+.12*y),s*.92);f=mix(f,vec3(.93,.84,.72),.13*smoothstep(.62,.8,ra(q*.8+3.)));h=.8*x+.5*y;', .42, .6, .9],
  // ---- von innen ----
  schleim: ['float fl=nah*smoothstep(1.2,.25,vZ);f*=.80+.40*ra(q*4.);f=mix(f,vec3(.94,.80,.70)*(.86+.3*ra(q*6.)),w.x*.62);f=mix(f,vec3(.56,.06,.06),.62*adern(q*4.2)*(1.-.55*w.x)*nah);float ha=rb(vec3(q.x*52.,q.y*30.+uZeit*3.,q.z*52.)).g;f*=1.+(ha-.5)*.34*fl;h=.55*rs(q*13.)+.35*ha*fl;', .30, 1, 1],
  blase: ['vec3 qq=q+.10*(vec3(rb(q*6.).r,rb(q*6.+11.).g,rb(q*6.+23.).r)-.5);vec4 z=rb(qq*12.5);float g=1.-smoothstep(.34,.80,z.b),ru=1.-smoothstep(0.,.5,z.b);float st=smoothstep(.42,.62,rb(q*19.+vec3(uZeit*1.3,uZeit*.8,-uZeit*1.1)).g);vec3 ha=mix(vec3(1.,.70,.64),vec3(.96,.54,.50),ra(q*2.5)),bl=mix(vec3(.62,.05,.06),vec3(.92,.15,.11),st)*(.8+.4*ru);f=mix(ha,bl,(g*.86+.08)*nah+.55*(1.-nah));f=mix(f,vec3(.98,.76,.68),.22*smoothstep(.6,1.,w.x));h=(1.0*ru+.10*rs(q*24.))*nah;', .30, .9, .7],
  lippe: ['f=mix(f,vec3(.97,.92,.86)*(.90+.14*ra(vec3(q.x*9.,q.y*9.,q.z*3.))),smoothstep(.25,.72,w.x));f=mix(f,vec3(.66,.14,.12),.5*adern(vec3(q.x*6.,q.y*6.,q.z*2.5))*(1.-.8*w.x)*nah);h=.25*rs(q*14.);', .22, 1, .8],
  klappe: ['float fa=ra(vec3(w.y*46.,w.x*5.,3.));f=mix(vec3(.90,.62,.54),vec3(.96,.84,.76),.35+.75*fa);f=mix(f,vec3(.98,.90,.82),.5*smoothstep(.72,1.,w.x));f=mix(f,vec3(.72,.20,.17),.35*adern(vec3(w.y*9.,w.x*3.,1.))*(1.-w.x));h=.9*fa*smoothstep(1.,.6,w.x)+.35*rs(q*9.);', .30, 1, 1],
  herzinnen: ['f=mix(vec3(.90,.60,.53),f,smoothstep(.1,.9,w.x));f*=.80+.40*ra(q*1.6);float fa=ra(vec3(q.x*2.+q.y*5.,q.y*2.-q.x*5.,q.z*6.));f*=1.-.20*(fa-.3)*w.x;f=mix(f,vec3(.50,.05,.06),.40*adern(q*1.7)*nah);h=.5*rs(q*5.)+.7*fa*w.x;', .28, 1, 1],
  gefaess: ['f*=.86+.28*ra(q*1.4);f=mix(f,vec3(.97,.84,.62),.35*smoothstep(.5,.75,ra(q*1.1+8.)));f=mix(f,vec3(.66,.12,.10),.30*adern(q*2.4)*nah);h=.4*rs(vec3(q.x*6.,q.y*1.6,q.z*6.));', .26, 1, 1],
  haarwand: ['f=mix(f*(.84+.3*ra(q*.9)),vec3(.80,.40,.46),w.x*.5);f=mix(f,vec3(.99,.82,.74)*(.9+.2*ra(q*3.)),w.y);h=(.5*rs(q*1.6)+.2*rs(q*5.))*6.*(1.-w.y);', .28, .9, 1],
  haut: [`float rot=exp(-pow(length((vO-vec3(vO.x>0.?4.2:-4.2,159.2,7.))*vec3(1.,1.1,.9))/2.6,2.))*.5+exp(-pow(length(vO-vec3(0.,159.3,10.6))/1.3,2.))*.4;float glied=smoothstep(86.,74.,vO.y)*step(28.,abs(vO.x))*.35+exp(-pow((vO.y-51.)/3.5,2.))*step(0.,vO.z)*.25+smoothstep(6.,1.,vO.y)*.3;
    f*=.90+.22*ra(q*.8);f=mix(f,f*vec3(1.06,.72,.66),clamp(rot+glied,0.,1.)*(.7+.6*ra(q*1.5)));f*=.96+.10*rb(q*9.).r*nah;float lx=abs(vO.x)/2.55,lo=.98*(1.-lx*lx)*(1.+.10*cos(vO.x*3.6))+.02,lu=1.12*pow(max(0.,1.-lx*lx),.75)+.02,ly=vO.y-156.25;float lippe=step(7.,vO.z)*step(lx,1.)*(ly>0.?smoothstep(lo+.10,lo-.14,ly):smoothstep(-lu-.10,-lu+.14,ly));f=mix(f,vec3(.50,.16,.13)*(.85+.3*ra(vec3(q.x*6.,q.y,q.z))),lippe*.62);f*=1.-.55*exp(-pow((ly+.01*vO.x*vO.x)/.07,2.))*step(7.,vO.z)*step(lx,.97);
    vec2 au=vec2(abs(vO.x)-3.1,vO.y-162.42);float lid=step(6.5,vO.z)*smoothstep(1.55,1.25,abs(au.x));f=mix(f,vec3(.10,.06,.045),lid*.85*exp(-pow((au.y-.17*au.x*au.x+.05*au.x)/.085,2.)));f=mix(f,f*vec3(.93,.80,.78),lid*.5*smoothstep(1.6,.2,abs(au.y-.5)));
    float ax=abs(vO.x);float hl=vO.z>-1.?mix(168.,171.6-.16*ax*ax*.28,smoothstep(1.5,6.5,vO.z)):mix(168.,158.6,smoothstep(-1.,-6.5,vO.z));hl-=2.8*exp(-pow((vO.z-.9)/1.1,2.))*step(5.5,ax);float haar=smoothstep(-.35,.75,vO.y-hl+1.1*(ra(q*3.)-.5))*step(vO.y,999.);haar*=1.-smoothstep(7.25,7.75,ax);
    float bogen=164.75+.62*sin(clamp((ax-1.3)/3.9,0.,1.)*2.35)-.2*ax*.3;float braue=smoothstep(.42,.12,abs(vO.y-bogen)/(1.05-.12*ax))*smoothstep(1.,1.5,ax)*smoothstep(5.5,4.3,ax)*step(5.,vO.z);
    float str=rb(vec3(q.x*16.,q.y*3.5,q.z*16.)).r;f=mix(f,vec3(.085,.055,.04)*(.55+.95*str),max(haar*(.80+.2*str),braue*(.45+.5*str)));rau0=mix(rau0,.62,haar);h=.35*rb(q*10.).r+haar*1.6*str-lippe*.0;`, .52, .16, .6],
};
export function gewebe({ a, f, t }, doppel) {
  const [code, rau, lack, relief] = ART[a], u = { uModus: { value: 0 }, uGeist: { value: 0 }, uLeucht: { value: 0 }, uFarbe: { value: new T.Color(f) }, uTief: { value: new T.Color(t) } }, m = new T.MeshPhysicalMaterial({ color: '#fff', roughness: rau, clearcoat: lack, clearcoatRoughness: a === 'auge' ? .03 : .26, envMapIntensity: a === 'knochen' ? .8 : .95, side: T.DoubleSide });
  m.userData.u = u; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, WELT, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 wert; attribute float tief; varying vec3 vO,vB; varying float vT,vZ; varying vec4 vW; uniform float uPuls,uAtem,uDruck,uBlase;`).replace('#include <begin_vertex>', `vec3 transformed=position; vO=position; vT=tief; vW=wert;
${a === 'herzinnen' ? '{vec3 A=vec3(2.5,129.2,1.2),D=vec3(3.1,-2.7,2.5);vec3 c=A+D*clamp(dot(position-A,D)/dot(D,D),0.,1.);transformed=mix(transformed,c,uDruck*.22*wert.x);}' : a === 'blase' ? 'transformed+=normal*(.30-.42*uBlase)*wert.y;' : a === 'herz' ? 'transformed=mix(transformed,vec3(1.4,132.,0.),uPuls*.055*smoothstep(136.,128.,position.y));' : a === 'lunge' ? 'transformed=mix(transformed,vec3(sign(position.x)*5.5,136.,-1.),uAtem*.035);' : ''}`).replace('#include <project_vertex>', '#include <project_vertex>\nvZ=-mvPosition.z; vB=mvPosition.xyz;');
    s.fragmentShader = KOPF + s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
 if(vZ<uNah)discard; ${a === 'herzinnen' || a === 'gefaess' ? `{vec3 r=vO-vec3(-.28,132.62,1.7),x=vec3(-.2706,.9622,-.0301);float k=dot(r,x);if(length(r-k*x)<1.6&&k${a === 'gefaess' ? '<.40' : '>.42'}&&k${a === 'gefaess' ? '>-3.' : '<4.'})discard;}` : ''} if(uModus>.5&&uModus<1.5&&vO.y<uScan)discard; if(uModus>1.5&&vO.y>=uScan)discard; if(uGeist>.001&&rb(vO*5.).r*.98+.01<uGeist)discard;
 vec3 q=vO,f=mix(uTief,uFarbe,smoothstep(.0,.95,vT)); vec4 w=vW; float h=0.,rau0=roughness,nah=clamp(1.35-length(fwidth(vO))*5.,0.,1.); float schnitt=${a === 'klappe' ? '0.' : 'gl_FrontFacing?0.:1.'};
 if(schnitt<.5){${code}} else {q=vO*(uNah/max(vZ,.01))+cameraPosition*(1.-uNah/max(vZ,.01)); f=mix(uTief*1.25,uFarbe,.25+.5*ra(q*3.))*(.72+.5*rb(q*7.).b);}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb=f;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=schnitt>.5?.8:rau0;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 if(schnitt>.5){normal=normalize(vec3(.12,.18,1.));}else{vec3 sx=dFdx(vB),sy=dFdy(vB);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1);vec3 gr=sign(de)*(hx*r1+hy*r2);float st=${relief.toFixed(2)}*.085*nah*mix(.10,1.,smoothstep(.0007,.0030,length(fwidth(vO))));normal=normalize(abs(de)*normal-st*gr);}`)
      .replace('#include <opaque_fragment>', `float gf=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.); outgoingLight*=mix(.30,1.,vT); if(uRaum>0.)outgoingLight*=min(1.,.22+.95*vZ/uRaum); ${a === 'blase' ? 'outgoingLight+=f*vec3(.30,.13,.11)*(.4+.6*vT);' : ''} ${['knochen', 'zahn', 'auge'].includes(a) ? '' : 'outgoingLight+=f*pow(gf,2.)*.16*(1.-schnitt);'}
 if(uModus>.5&&uModus<2.5){float k=abs(vO.y-uScan);outgoingLight+=vec3(.35,.75,1.)*(exp(-k*1.6)*1.5+exp(-k*.25)*.16);} outgoingLight+=vec3(1.,.72,.18)*(pow(gf,3.)*.9+.02)*uLeucht;
#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'g' + a; if (!doppel) m.side = T.DoubleSide; return m;
}
// Durchsichtiger Umriss: nur die Ränder leuchten, wie bei Glas
export function geist(farbe, staerke = 1, schaerfe = 2.4) {
  const u = { uF: { value: new T.Color(farbe) }, uDa: { value: 0 }, uSt: { value: staerke }, uNah: WELT.uNah, uScan: WELT.uScan, uModus: { value: 0 }, uTon: { value: 0 } };
  return new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: `varying vec3 vN,vV;varying float vY;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-m.xyz;vY=position.y;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec3 vN,vV;varying float vY;uniform vec3 uF;uniform float uDa,uSt,uNah,uScan,uModus;void main(){if(uModus>.5&&uModus<1.5&&vY<uScan)discard;if(uModus>1.5&&vY>=uScan)discard;float r=1.-abs(dot(normalize(vN),normalize(vV)));float a=(pow(r,${schaerfe.toFixed(1)})*.55+.014)*uSt*uDa*smoothstep(uNah,uNah*1.5+.5,vV.z);gl_FragColor=vec4(uF*a,1.);}` });
}
