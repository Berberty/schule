// Blech verformen: Die Knoten aus rechnung.js liegen in einer kleinen Textur, die Grafikkarte verschiebt jeden Punkt des Autos danach, legt gestauchtes Blech in Falten und zeichnet Sprünge ins Glas.
// Danach kommt, was das einzelne Teil tut (Tabelle uT aus auto.js): starr mitfahren, abfallen, sich beim Zerlegen entfernen, golden oder durchsichtig sein.
import * as T from '../saturn-v/lib/three.module.min.js';
import { NX, NY, NZ, DX, XS, YS, ZS } from './rechnung.js';
const f = x => x.toFixed(4);
const KOPF = `uniform highp sampler2D uN,uT; uniform float uZu; attribute float aTeil; float uFalte; varying float vGold,vRot; uniform vec4 uRiss,uBeule; varying float vKn; varying vec3 vRu;
vec3 nk(int i,int j,int k){return texelFetch(uN,ivec2(i*${NY}+j,k),0).xyz;}
float hz(vec3 q){q=fract(q*.1031);q+=dot(q,q.zyx+31.32);return fract((q.x+q.y)*q.z);}
float nz(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+1.),f.x),f.y),f.z);}
vec3 vfP,vfN;
void verf(vec3 p,vec3 n){vRu=p; float fx=clamp((${f(XS[0])}-p.x)/${f(DX)},-.4,${f(NX - 1)}+.4); int i=int(clamp(floor(fx),0.,${f(NX - 2)})); float u=fx-float(i);
 int j=p.y<${f(YS[1])}?0:p.y<${f(YS[2])}?1:2; float y0=j==0?${f(YS[0])}:j==1?${f(YS[1])}:${f(YS[2])}, dy=j==0?${f(YS[1] - YS[0])}:j==1?${f(YS[2] - YS[1])}:${f(YS[3] - YS[2])}, v=(p.y-y0)/dy;
 int k=p.z<${f(ZS[1])}?0:p.z<0.?1:p.z<${f(ZS[3])}?2:3; float z0=k==0?${f(ZS[0])}:k==1?${f(ZS[1])}:k==2?0.:${f(ZS[3])}, dz=k==0||k==3?.47:.48, w=(p.z-z0)/dz;
 vec3 a=nk(i,j,k),b=nk(i+1,j,k),c=nk(i,j+1,k),d=nk(i+1,j+1,k),e=nk(i,j,k+1),g=nk(i+1,j,k+1),h=nk(i,j+1,k+1),m=nk(i+1,j+1,k+1);
 vec3 ab=mix(a,b,u),cd=mix(c,d,u),eg=mix(e,g,u),hm=mix(h,m,u); vfP=mix(mix(ab,cd,v),mix(eg,hm,v),w);
 vec3 jx=-mix(mix(b-a,d-c,v),mix(g-e,m-h,v),w)/${f(DX)}, jy=mix(cd-ab,hm-eg,w)/dy, jz=mix(eg-ab,hm-cd,v)/dz; vec3 q=cross(jy,jz)*n.x+cross(jz,jx)*n.y+cross(jx,jy)*n.z; vfN=q/max(length(q),1e-5);
 float st=clamp(1.-length(jx),0.,1.),sch=abs(dot(jx,jy))+abs(dot(jx,jz)); vKn=max(st-.05,0.)+.5*max(sch-.12,0.);
 float s1=nz(p*vec3(7.,5.,5.)),s2=nz(p*vec3(19.,13.,13.)+5.),s3=sin(p.x*34.+5.*s1+2.*p.y); vfP+=vfN*uFalte*min(vKn,.7)*(.26*(s1-.5)+.12*(s2-.5)+.055*s3);
 float vo=smoothstep(.95,1.25,p.x)*smoothstep(2.66,2.3,p.x)*smoothstep(.95,.70,abs(p.z)), zk=max(st-.04,0.)*vo*uFalte; vfP.y+=zk*.62*smoothstep(.72,.90,p.y)*smoothstep(.95,.45,abs(p.z))*(.75+.5*s1); vfP.z+=sign(p.z)*zk*.34*smoothstep(.55,.85,abs(p.z))*(.4+1.2*s1); vKn+=.4*zk; /*GLAS*/}
// Zeile je Teil: drei Zeilen einer Matrix, dann starr, Zustand (0 da, 1 durchsichtig, 2 weg), Falten, Gold, zuletzt Schaden
bool teil(vec3 p,vec3 n){int k=int(aTeil+.5);vec4 a=texelFetch(uT,ivec2(0,k),0),b=texelFetch(uT,ivec2(1,k),0),c=texelFetch(uT,ivec2(2,k),0),d=texelFetch(uT,ivec2(3,k),0);vGold=d.w;vRot=texelFetch(uT,ivec2(4,k),0).x;if(abs(d.y-uZu)>.5)return false;uFalte=d.z;
 if(d.x<.5)verf(p,n);else{vfP=p;vfN=n;vKn=0.;vRu=p;}vfP=vec3(dot(a.xyz,vfP)+a.w,dot(b.xyz,vfP)+b.w,dot(c.xyz,vfP)+c.w);vfN=vec3(dot(a.xyz,vfN),dot(b.xyz,vfN),dot(c.xyz,vfN));return true;}
`;
export function knoten() { const t = new T.DataTexture(new Float32Array(NX * NY * NZ * 4), NX * NY, NZ, T.RGBAFormat, T.FloatType); t.needsUpdate = true; return t; }
// glas: Sprünge; u: { uN, uT, uZu, uRiss, uBeule }
export function verformbar(m, u, { glas = false } = {}) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); const mitN = s.vertexShader.includes('defaultnormal_vertex') && !m.isMeshDepthMaterial, ruf = 'bool da=teil((modelMatrix*vec4(position,1.)).xyz,'; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + KOPF.replace('/*GLAS*/', glas ? 'if(p.x>.25){vec2 g=vec2(p.z-uRiss.y,(p.y-uRiss.x)*1.6)/.24; vfP+=uBeule.xyz*uBeule.w*1.15*exp(-dot(g,g));}' : ''))
      .replace('#include <defaultnormal_vertex>', ruf + 'mat3(modelMatrix)*objectNormal); vec3 transformedNormal=mat3(viewMatrix)*vfN;')
      .replace('#include <project_vertex>', (mitN ? '' : ruf + 'vec3(0.,1.,0.));') + 'vec4 mvPosition=viewMatrix*vec4(vfP,1.); gl_Position=da?projectionMatrix*mvPosition:vec4(2.,2.,2.,1.);').replace('#include <worldpos_vertex>', 'vec4 worldPosition=vec4(vfP,1.);');
    if (m.isMeshDepthMaterial) return;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vKn,vGold,vRot; varying vec3 vRu; uniform vec4 uRiss; float hh(float x){return fract(sin(x*91.7)*4375.5);}').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 fl=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));fl*=sign(dot(fl,normal)+1e-5);normal=normalize(mix(normal,fl,smoothstep(.06,.3,vKn)*.9));}');
    if (glas) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{float ri=0.; vec2 q=vec2(vRu.z,vRu.y*1.25)-vec2(uRiss.y,uRiss.x*1.25); float d=length(q),w=atan(q.y,q.x)*2.6,sp=floor(w),fw=abs(fract(w+.35*sin(d*21.+sp))-.5); if(uRiss.z>0.&&vRu.x*uRiss.w>0.){float br=.0035/max(d,.02); ri=smoothstep(.5-br-.02,.5-br*.3,1.-fw-.5+.0)*step(d,uRiss.z*(.6+.6*hh(sp))); float k=fract(d*15.+.5*hh(sp+3.)+.1*sin(w*9.)); ri=max(ri,step(d,uRiss.z*.55)*smoothstep(.06,.0,abs(k-.5)));} 
      float kn=smoothstep(.02,.10,vKn),n1=abs(fract(vRu.z*9.+.6*sin(vRu.y*31.)+hh(floor(vRu.y*12.)))-.5),n2=abs(fract(vRu.y*12.+.5*sin(vRu.z*27.))-.5); ri=max(ri,kn*(1.-smoothstep(.0,.06,min(n1,n2)))); outgoingLight=mix(outgoingLight,vec3(.92,.97,1.),ri*.8); diffuseColor.a=max(diffuseColor.a,ri*.85);}\n#include <opaque_fragment>`);
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '{float gk=max(0.,1.-abs(dot(normalize(normal),normalize(vViewPosition))));outgoingLight+=vGold*vec3(1.,.56,.03)*(.07+.95*pow(gk,2.2))+vRot*vec3(.85,.10,.02)*(.10+.5*gk);float kl=vGold*(1.-step(.95,diffuseColor.a));outgoingLight=mix(outgoingLight,vec3(1.,.68,.14),kl*.55);diffuseColor.a=max(diffuseColor.a,vGold*(.42+.45*gk));}\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => 'verf' + glas + m.type; return m;
}
// Durchsichtig wie Glas: Nur die Ränder leuchten. Und für den Finger: Nummern statt Farben
const kurzForm = (u, frag, o) => new T.ShaderMaterial({ uniforms: u, side: T.DoubleSide, vertexShader: KOPF + 'varying vec3 vN,vB;void main(){bool da=teil(position,normal);vec4 q=viewMatrix*vec4(vfP,1.);vN=mat3(viewMatrix)*vfN;vB=q.xyz;vNr=aTeil;gl_Position=da?projectionMatrix*q:vec4(2.,2.,2.,1.);}'.replace('void main', 'varying float vNr;void main'), fragmentShader: 'varying vec3 vN,vB;varying float vNr;' + frag, ...o });
export const geist = u => kurzForm(u, 'void main(){float g=1.-abs(dot(normalize(vN),normalize(vB)));gl_FragColor=vec4(.62,.80,1.,.018+.30*pow(g,3.2));}', { transparent: true, depthWrite: false });
export const nummer = u => kurzForm(u, 'void main(){float n=floor(vNr+.5)+1.;gl_FragColor=vec4(mod(n,256.)/255.,floor(n/256.)/255.,0.,1.);}', {});
