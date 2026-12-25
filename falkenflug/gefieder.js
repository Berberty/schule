// Werkstoff fuer Federn, dazu Schnabel und Augen
import * as T from 'three';
// Haltung aus der Haltungstabelle mischen, Schlag und Durchbiegung dazu, Kopf drehen (Vertexteil fuer alle Stoffe des Vogels)
const HALTUNG = `
uniform highp sampler2D pose;uniform vec3 bereich;uniform vec4 seite[2];uniform vec4 gel;uniform float spitze,stufen,heck;uniform vec2 kopf;vec3 hP,hN;
vec3 okt(float c){float a=floor(c/4096.);vec2 e=vec2(a,c-a*4096.)/4095.*2.-1.;vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-v.z,0.);v.xy+=vec2(v.x>=0.?-t:t,v.y>=0.?-t:t);return normalize(v);}
vec4 hol(int i){return texelFetch(pose,ivec2(i%2048,i/2048),0);}
void haltung(){hP=position;hN=normal;int id=gl_VertexID-int(bereich.x);int n=int(bereich.y);
 if(id>=0&&id<n){bool li=gl_VertexID>=int(bereich.z);vec4 q=li?seite[1]:seite[0];float k=min(floor(q.x),stufen-2.),u=q.x-k;vec4 a=hol(id+int(k)*n),b=hol(id+int(k)*n+n);hP=mix(a.xyz,b.xyz,u);hN=normalize(mix(okt(a.w),okt(b.w),u));
  float sg=li?-1.:1.,s=hP.x*sg,f=q.x/(stufen-1.);vec2 h=vec2(q.w,0.),p=vec2(s,hP.y)-gel.xy;float w=smoothstep(h.x-.03,h.x+.05,p.x),A=q.y,B=q.y+q.z*w;
  vec2 m=vec2(cos(A)*h.x-sin(A)*h.y,sin(A)*h.x+cos(A)*h.y);p-=h;p=m+vec2(cos(B)*p.x-sin(B)*p.y,sin(B)*p.x+cos(B)*p.y);float ha=clamp((s-gel.x-h.x)/max(.5-h.x,.05),0.,1.);p.y+=spitze*ha*ha*(1.-f);hP.xy=p+gel.xy;hP.x*=sg;
  vec2 nn=vec2(hN.x*sg,hN.y);nn=vec2(cos(B)*nn.x-sin(B)*nn.y,sin(B)*nn.x+cos(B)*nn.y);hN.xy=vec2(nn.x*sg,nn.y);}
 if(id<0&&bereich.x>0.)hP.y-=max(hP.z-.088,0.)*sin(heck);
 float kw=smoothstep(-.098,-.158,position.z)*step(float(id),-.5);if(kw>0.){float a=kopf.x*kw,b=kopf.y*kw;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));vec3 o=vec3(0.,.002,-.128);hP=R*(hP-o)+o;hN=R*hN;}}
`;
export function posieren(m, H) { const alt = m.onBeforeCompile, art = m.type; m.onBeforeCompile = (s, r) => { alt?.call(m, s, r); Object.assign(s.uniforms, H); s.vertexShader = s.vertexShader.replace('void main() {', HALTUNG + 'void main() {\nhaltung();').replace('#include <beginnormal_vertex>', 'vec3 objectNormal=hN;').replace('#include <begin_vertex>', 'vec3 transformed=hP;'); }; m.customProgramCacheKey = () => art + 'haltung' + (H.bereich.value.x > 1e8 ? 'r' : H.bereich.value.x > 0 ? 'f' : 'h') + (m.map ? 'm' : ''); return m; }
export function federstoff(muster, relief, U) {
  const m = new T.MeshStandardMaterial({map: muster, normalMap: relief, normalScale: new T.Vector2(.55, .55), side: T.DoubleSide, roughness: .66, metalness: 0, alphaTest: .42, envMapIntensity: 1});
  m.alphaToCoverage = true;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 fg,fd,fs;attribute vec4 fx;varying vec3 vG,vD,vS;varying vec4 vX;uniform float wind,uhr;`).replace('#include <project_vertex>', `vG=fg;vD=fd;vS=fs;vX=fx;{float a=uhr*(38.+30.*fx.z)+fx.z*41.+position.z*90.;transformed+=objectNormal*fx.y*wind*(.35+.65*sin(a)*sin(uhr*7.+fx.z*19.));}
#include <project_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vG,vD,vS;varying vec4 vX;uniform vec3 sonneV,sonneF;float seite;vec3 durch;`)
      .replace('#include <map_fragment>', `vec4 mu=texture2D(map,vMapUv);seite=(vX.x>.5&&dot(vNormal,vViewPosition)<0.)?-1.:1.;
{vec3 g=vG,d=vD,sm=vS;durch=mix(vec3(.60,.50,.38),vec3(.10,.075,.055),mu.r);if(seite<0.){g=vec3(.50,.47,.42);d=vec3(.085,.080,.080);sm=vec3(.6,.57,.52);}
 float hell=mu.g*2.;hell=mix(1.,hell,1.35);vec3 c=mix(g,d,mu.r);c=mix(c,sm,mu.b*.8);c*=max(hell,.2);diffuseColor=vec4(c,mu.a);}`)
      .replace('#include <normal_fragment_begin>', `float faceDirection=seite;vec3 normal=normalize(vNormal)*seite;
mat3 tbn=getTangentFrame(-vViewPosition,normal,vNormalMapUv);vec3 nonPerturbedNormal=normal;`)
      .replace('#include <normal_fragment_maps>', `{vec3 mn=texture2D(normalMap,vNormalMapUv).xyz;mn.xy=(mn.xy*2.-1.)*normalScale;mn.z=sqrt(max(1.-dot(mn.xy,mn.xy),.05));normal=normalize(tbn*mn);}`)
      .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.45;')
      .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse*=vX.w*vX.w;reflectedLight.indirectSpecular*=vX.w*vX.w*.6;reflectedLight.directDiffuse*=mix(.55,1.,vX.w);
if(vX.x>.5)reflectedLight.directDiffuse+=durch*sonneF*max(-dot(nonPerturbedNormal,sonneV),0.)*.30*vX.w*RECIPROCAL_PI;`);
  };
  return m;
}
const mi = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export function schnabelUndAugen(haut) {
  const g = new T.Group(), P = [], C = [], I = [];
  const schale = (ns, nw, f) => { const a = P.length / 3; for (let j = 0; j <= ns; j++) for (let i = 0; i <= nw; i++) { const {p, c} = f(j / ns, i / nw * 2 * Math.PI); P.push(...p); C.push(...c); if (j < ns && i < nw) { const q = a + j * (nw + 1) + i; I.push(q, q + nw + 1, q + 1, q + 1, q + nw + 1, q + nw + 2); } } };
  const wachs = [.72, .46, .045], horn = [.17, .205, .25], spitze = [.018, .019, .023];
  // Oberschnabel: Bogen nach unten, First gerundet, Schneide mit Zahn
  schale(34, 28, (s, w) => { const th = s * 1.42, cz = -.1835 - .0185 * Math.sin(th), cy = .0012 - .0140 * (1 - Math.cos(th)) * (1 + .25 * s), wulst = 1 + .10 * Math.exp(-(((s - .10) / .10) ** 2)) - .05 * ss(.22, .30, s), b = mi(.0080, .0004, s ** 1.35) * wulst, h = mi(.0088, .0006, s ** 1.5) * wulst, sn = Math.sin(w), co = Math.cos(w);
    const zahn = .0011 * Math.exp(-(((s - .66) / .06) ** 2)) - .0008 * Math.exp(-(((s - .77) / .05) ** 2)); let u = co > 0 ? h * Math.pow(co, .85) : -h * (.62 + zahn / Math.max(h, .001) * .9) * Math.pow(-co, .7); const nz = Math.sin(th) * .75, ny = Math.cos(th * .8);
    let c = s < .27 ? wachs : [0, 1, 2].map(k => mi(mi(wachs[k], horn[k], ss(.27, .33, s)), spitze[k], ss(.40, .82, s))); const nl = Math.hypot((s - .165) / .035, (Math.abs(sn) * 1 - .80) / .16) + (co < 0 ? 9 : 0); if (nl < 1.6) c = nl < .9 ? [.02, .014, .01] : c.map(x => x * .8); if (co < -.55) c = c.map(x => x * .5);
    return {p: [b * sn, cy + u * ny, cz - u * nz * .55], c}; });
  // Unterschnabel
  schale(16, 20, (s, w) => { const cz = -.180 - .0165 * s, cy = -.0052 - .0022 * s, b = mi(.0068, .0022, s ** 1.4), h = mi(.0036, .0010, s), c = [0, 1, 2].map(k => mi(mi(wachs[k], horn[k], ss(.25, .45, s)), spitze[k], ss(.55, .95, s)) * .85); return {p: [b * Math.sin(w), cy + h * Math.cos(w) * (Math.cos(w) > 0 ? .7 : 1), cz], c}; });
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(C, 3)); geo.setIndex(I); geo.computeVertexNormals();
  const m = new T.Mesh(geo, new T.MeshStandardMaterial({vertexColors: true, roughness: .34, side: T.DoubleSide})); m.castShadow = m.receiveShadow = true; g.add(m);
  for (const sg of [1, -1]) { const p = [0, 0, 0], a = [0, 0, 0]; haut(-.1685, sg * 1.25, -.0020, p); haut(-.1685, sg * 1.25, .01, a); const d = new T.Vector3(a[0] - p[0], a[1] - p[1], -.0035).normalize();
    const au = new T.Mesh(new T.SphereGeometry(.0050, 32, 24), new T.MeshPhysicalMaterial({color: new T.Color(.010, .0062, .0045), roughness: .03, clearcoat: 1, clearcoatRoughness: .02})); au.position.set(...p); g.add(au);
    const ri = new T.Mesh(new T.TorusGeometry(.00485, .00065, 12, 40), new T.MeshStandardMaterial({color: new T.Color(.70, .47, .06), roughness: .55})); ri.position.set(...p).addScaledVector(d, .0019); ri.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d); ri.scale.set(1, .94, 1.3); g.add(ri);
    // Augenbrauenwulst: gibt dem Falken den strengen Blick
    const br = new T.Mesh(new T.SphereGeometry(1, 20, 12), new T.MeshStandardMaterial({color: new T.Color(.034, .038, .046), roughness: .9})); { const b0 = [0, 0, 0], b1 = [0, 0, 0]; haut(-.1680, sg * .985, -.0012, b0); haut(-.1600, sg * 1.02, -.0012, b1); br.position.set(...b0); br.scale.set(.0030, .0030, .0090); br.lookAt(b1[0], b1[1], b1[2]); } br.castShadow = br.receiveShadow = true; g.add(br); }
  return g;
}
