// Die Hand auf der Grafikkarte: Haut und Knochen (Strahl tastet das Abstandsfeld ab) und der Röntgenschatten (Strahl zählt Gewebe und Knochen)
import * as T from '../saturn-v/lib/three.module.min.js';
import { N, VOX, O, GR, KAHN, RISS } from './stoff.js';
const f = a => `vec3(${a.map(x => x.toFixed(4)).join(',')})`;
const GELENK = [[68.3, 86.6, -13, .5, .87], [26.1, 130.4, 1, .08, 1], [28.7, 154.9, -4, .1, 1], [4.3, 136.2, 1.5, 0, 1], [4.4, 164.9, -4, 0, 1], [-17.5, 122.5, 1, -.08, 1], [-19.6, 150.1, -4, -.08, 1], [-37.4, 104.5, -3, -.25, .97], [-42.1, 124.2, -6, -.23, .97]];
const FELD = `precision highp float;precision highp sampler3D;uniform sampler3D vol;
const vec3 N=${f(N)},O=${f(O)},S=${f(GR)},KM=${f(KAHN)},RN=${f(RISS)};
vec4 A(vec3 p){return texture(vol,((p-O)/${VOX}+.5)/N);}
float risab(vec3 p){return dot(RN,p-KM)+.42*sin(p.x*1.1+p.z*.7)+.3*sin(p.y*1.7-p.z*1.3);}
float kahnb(vec3 p){vec3 v=p-KM,a=normalize(vec3(.60,.66,-.45));float l=dot(v,a),e=length(v-a*l)/7.9;return e*e+l*l/212.;}
float hz(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec2 kiste(vec3 o,vec3 d){vec3 a=(O+.5-o)/d,b=(O+S-1.5-o)/d,l=min(a,b),h=max(a,b);return vec2(max(max(l.x,l.y),max(l.z,0.)),min(h.x,min(h.y,h.z)));}
`;
export function textur(d) { const t = new T.Data3DTexture(d, ...N); t.format = T.RGBAFormat; t.type = T.UnsignedByteType; t.minFilter = t.magFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; }
export function handkoerper(vol) {
  const g = new T.BoxGeometry(...GR); g.translate(O[0] + GR[0] / 2, O[1] + GR[1] / 2, O[2] + GR[2] / 2);
  const m = new T.ShaderMaterial({ glslVersion: T.GLSL3, side: T.BackSide, transparent: true, premultipliedAlpha: true, uniforms: { vol: { value: vol }, L: { value: new T.Vector3(.4, .3, .8) }, L2: { value: new T.Vector3(-.6, -.2, .4) }, haut: { value: 1 }, kahn: { value: 0 }, riss: { value: 1 }, schnitt: { value: -999 }, kreuz: { value: 0 }, da: { value: 1 } },
    vertexShader: `out vec3 vP;out vec3 vO;void main(){vP=position;vO=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: FELD + `in vec3 vP;in vec3 vO;layout(location=0) out highp vec4 aus;uniform vec3 L,L2;uniform float haut,kahn,riss,schnitt,kreuz,da;uniform mat4 modelViewMatrix,projectionMatrix;
float dH(vec3 p){return (A(p).g*2.-1.)*16.;}
float dK(vec3 p){float d=(A(p).r*2.-1.)*4.;if(riss>0.&&kahnb(p)<1.1)d=max(d,(.5-abs(risab(p))));return d;}
vec3 nH(vec3 p){const vec2 e=vec2(1.1,0);return normalize(vec3(dH(p+e.xyy)-dH(p-e.xyy),dH(p+e.yxy)-dH(p-e.yxy),dH(p+e.yyx)-dH(p-e.yyx)));}
vec3 nK(vec3 p){const vec2 e=vec2(.55,0);return normalize(vec3(dK(p+e.xyy)-dK(p-e.xyy),dK(p+e.yxy)-dK(p-e.yxy),dK(p+e.yyx)-dK(p-e.yyx))+1e-5);}
const vec3 GO[9]=vec3[9](${GELENK.map(q => f(q.slice(0, 3))).join(',')});const vec2 GD[9]=vec2[9](${GELENK.map(q => `vec2(${q[3].toFixed(2)},${q[4].toFixed(2)})`).join(',')});
float falten(vec3 p){float h=0.;for(int i=0;i<9;i++){vec3 q=p-GO[i];float y=dot(q.xy,GD[i]),x=q.x*GD[i].y-q.y*GD[i].x;if(abs(y)<6.&&abs(x)<11.&&q.z>0.){float b=y+.035*x*x*sign(y)*.5+.35*sin(x*.9+float(i));h-=.5*exp(-y*y*.10)*smoothstep(10.,4.,abs(x))*(smoothstep(.35,1.,sin(b*2.5+1.5)));}}return h;}
float poren(vec3 p){return .10*rz(p*1.9)+.07*rz(p*vec3(3.3,1.7,3.)+7.)+.05*rz(p*5.2);}
float schatten(vec3 p,vec3 l){float s=1.,t=1.6;for(int i=0;i<16;i++){float d=dH(p+l*t);s=min(s,.5+d*3.2/t);if(s<0.||t>60.)break;t+=clamp(d,1.2,8.);}return smoothstep(0.,1.,s);}
float licht(vec3 n,vec3 h,float e){return pow(max(dot(n,h),0.),e);}
void main(){vec3 d=normalize(vP-vO);vec2 k=kiste(vO,d);if(k.x>k.y)discard;float t=k.x;if(schnitt>-900.){float q=(schnitt-vO.y)/d.y;if(d.y>0.)t=max(t,q);else k.y=min(k.y,q);}
 vec3 p;float h=1.;bool tr=false;for(int i=0;i<110;i++){p=vO+d*t;h=dH(p);if(h<.05){tr=true;break;}t+=max(h*.92,.22);if(t>k.y)break;}
 if(!tr)discard;float t0=t;vec4 f=vec4(0);vec3 tief=p;
 if(haut<.999){float u=t;bool kn=false;vec3 q;for(int i=0;i<150;i++){q=vO+d*u;float b=max(dK(q),dH(q)*.9);if(b<.04){kn=true;break;}u+=max(b*.9,.16);if(u>k.y)break;}
  if(kn){vec3 n=nK(q);float r=rz(q*1.3)*.5+rz(q*3.1)*.3+rz(q*7.)*.2;n=normalize(n+.22*(vec3(rz(q*2.2),rz(q*2.2+9.),rz(q*2.2+19.))-.5));float kb=kahnb(q);bool rr=riss>0.&&kb<1.08&&abs(risab(q))<.95;float ao=clamp(.45+.28*(dK(q+n*1.8)+dK(q+n*3.2)*.5),.25,1.);
   float w=max(dot(n,L),0.),w2=max(dot(n,L2),0.);vec3 c=mix(vec3(.80,.70,.54),vec3(.93,.87,.74),r);if(kb<1.08)c=mix(c,vec3(1.,.66,.16),kahn*.8);if(rr)c=mix(c,vec3(.75,.06,.03),.3+.6*kahn);
   c=c*c*.92;f=vec4(c*(w*1.75*mix(.5,1.,ao)+w2*.55*vec3(.7,.85,1.2)+.42*ao)+vec3(.35)*licht(n,normalize(L-d),30.)*ao,1.);tief=q;}}
 if(haut>.001){vec3 n=nH(p);const vec2 e=vec2(.22,0);float fa=1.;
  {float b=falten(p)+poren(p);vec3 g=vec3(falten(p+e.xyy)+poren(p+e.xyy),falten(p+e.yxy)+poren(p+e.yxy),falten(p+e.yyx)+poren(p+e.yyx))-b;g/=e.x;g-=n*dot(g,n);n=normalize(n-g*.85);fa=1.+.55*falten(p);}
  float na=smoothstep(.3,.7,A(p-n*.3).a),w=dot(n,L),sch=schatten(p+n*.6,L);float fl=rz(p*.16)*.6+rz(p*.5)*.4;
  vec3 c=mix(vec3(.70,.415,.285),vec3(.80,.53,.385),fl);float rot=0.;for(int i=0;i<9;i++)rot+=exp(-dot(p-GO[i],p-GO[i])*.012);c=mix(c,vec3(.72,.34,.26),clamp(rot,0.,1.)*.38+.3*smoothstep(150.,185.,p.y+abs(p.x-5.)*.45));if(n.z<-.3)c=mix(c,vec3(.86,.55,.44),.6);c*=fa;
  if(na>0.){c=mix(c,vec3(.90,.60,.52),na);n=normalize(mix(n,nH(p),na));}
  c=pow(c,vec3(2.1))*1.05;vec3 wr=vec3(max((w+.28)/1.28,0.),max((w+.10)/1.10,0.),max((w+.04)/1.04,0.))*mix(vec3(.25,.12,.10),vec3(1),sch);float ao=clamp(.5+.09*(dH(p+n*3.)+dH(p+n*7.)*.6),.3,1.);
  c=c*(wr*1.75+max(dot(n,L2),0.)*.42*vec3(.7,.85,1.2)+vec3(.34,.32,.33)*ao);c+=(mix(.11,.5,na)*licht(n,normalize(L-d),mix(22.,90.,na))*sch+.05*pow(1.+dot(d,n),4.));
  if(kreuz>0.){float a=min(abs(p.x-6.),abs(p.y-60.));vec3 lk=vec3(1.,.93,.66)*.55*step(abs(p.x-8.),72.)*step(abs(p.y-60.),118.)*max(nH(p).z,0.);c=c*(1.+lk*1.0*kreuz)-c*kreuz*.8*(1.-smoothstep(.5,1.1,a))*max(nH(p).z,0.);}
  float rd=pow(1.-abs(dot(d,nH(p))),2.2),al=mix(.10+.55*rd,1.,haut);vec3 cg=mix(vec3(.75,.55,.48)*(.35+.65*max(w,0.)),c,haut);f=vec4(mix(f.rgb*f.a,cg,al),f.a+al*(1.-f.a));if(haut>.5)tief=p;}
 aus=vec4(f.rgb,1.);
#include <tonemapping_fragment>
 aus=linearToOutputTexel(aus);aus=vec4(aus.rgb*f.a,f.a)*da;vec4 c=projectionMatrix*modelViewMatrix*vec4(tief,1.);gl_FragDepth=f.a*da<.35?1.:.5*c.z/c.w+.5;}`.replace('#include <tonemapping_fragment>', ' aus.rgb=toneMapping(aus.rgb/max(f.a,.001));') });
  const e = new T.Mesh(g, m); e.frustumCulled = false; e.renderOrder = 5; return e;
}
// Röntgenschatten: Weglängen durch Gewebe und Knochen (cm), für jeden Punkt der Platte. Die Hand ist um die Längsachse des Arms gedreht.
export const DREH = [-4, -3];      // Drehachse: x, z
export function schattenbild(vol, b = 400) {
  const h = Math.round(b * GR[1] / GR[0]), ziel = new T.WebGLRenderTarget(b, h, { type: T.HalfFloatType, format: T.RGBAFormat, depthBuffer: false }), szene = new T.Scene(), kam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const m = new T.ShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: { vol: { value: vol }, w: { value: 0 } }, vertexShader: 'out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: FELD + `in vec2 u;uniform float w;layout(location=0) out highp vec4 aus;void main(){float c=cos(w),s=sin(w);vec2 m=vec2(${DREH});float e=(u.x-.5)*S.x+O.x+S.x*.5-m.x;vec3 o=vec3(m.x+c*e-s*-90.,O.y+u.y*S.y,m.y+s*e+c*-90.),d=vec3(-s,0.,c);o=vec3(m.x+c*e+s*90.,o.y,m.y+s*e-c*90.);if(abs(d.x)<1e-4)d.x=1e-4;if(abs(d.z)<1e-4)d.z=1e-4;d.y=1e-5;vec2 k=kiste(o,d);float G=0.,K=0.;if(k.x<k.y){const int n=170;float ds=(k.y-k.x)/float(n);for(int i=0;i<n;i++){vec3 p=o+d*(k.x+(float(i)+.5)*ds);vec4 a=A(p);float h=(a.g*2.-1.)*16.;if(h<.6){G+=clamp(.5-h/.9,0.,1.)*ds;float b=(a.r*2.-1.)*4.;if(b<.5){float R=a.b*3.,tr=.16+.3*(1.-min(1.,R/1.4)),q=clamp((R+b)/.6+.5,0.,1.),y=clamp(.5-b/.7,0.,1.)*mix(tr*(.5+rz(p*vec3(1.3,.75,1.3))*.55+rz(p*2.6)*.45),1.,q);if(kahnb(p)<1.1)y*=clamp((abs(risab(p))-.22)/.3,0.,1.);K+=y*ds;}}}}aus=vec4(G/10.,K/10.,0.,1.);}` });
  szene.add(new T.Mesh(new T.PlaneGeometry(2, 2), m)); let alt = null;
  return { ziel, rechne(r, w) { if (alt === w) return; alt = w; m.uniforms.w.value = w; const v = r.getRenderTarget(); r.setRenderTarget(ziel); r.render(szene, kam); r.setRenderTarget(v); }, neu() { alt = null; } };
}
// Die Aufnahme auf der Platte: je mehr Strahlung ankommt, desto dunkler. n: wie viele Lichtteilchen schon gezählt sind
export function aufnahme(ziel) {
  return new T.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { bild: { value: ziel.texture }, mu: { value: new T.Vector2(.3, 1.3) }, n: { value: 0 }, an: { value: 0 }, zeit: { value: 0 }, px: { value: new T.Vector2(ziel.width, ziel.height) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform sampler2D bild;uniform vec2 mu,px;uniform float n,an,zeit;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ros(vec2 p){return h(p)+h(p+17.3)+h(p+31.7)+h(p+47.1)-2.;}
void main(){vec2 t=texture2D(bild,u).rg;float I=exp(-mu.x*max(t.x-t.y*.5,0.)-(mu.y-mu.x*.5)*t.y);vec2 z=floor(u*px*.9);float N=mix(1.5,1500.,n*n*n);float k=I+ros(z*.013+.1)*1.7*sqrt(max(I,.002)/N)+ros(z*.017+3.)*.010;k=mix(1.,k,smoothstep(0.,.03,n));
 float v=clamp(1.-k,0.,1.);v=pow(v,.95);vec3 c=mix(vec3(.008,.011,.016),vec3(.90,.96,1.),v);vec2 r=smoothstep(vec2(0),vec2(.012,.007),min(u,1.-u));gl_FragColor=vec4(c,an*r.x*r.y);}` });
}
