// Gemeinsames für alle Flächen: Sonne, Himmelslicht, Dunst, Schatten, Umrechnung ins Bild. Einheit: Leuchtdichte wie im Rundbild der Ferne.
import * as THREE from '../saturn-v/lib/three.module.min.js';
export const SUN = new THREE.Vector3(.247, .789, -.563).normalize(), SONNE = [1.30, 1.20, 1.03];
export const U = {t: {value: 0}, sun: {value: SUN}, fein: {value: null}, wellen: {value: null}, licht: {value: null}, ferne: {value: null}, himmel: {value: null}, tiefe: {value: null}, spiegel: {value: null}, spM: {value: new THREE.Matrix4()}, spAn: {value: 0}, schS: {value: null}, schD: {value: null}, mS: {value: new THREE.Matrix4()}, mD: {value: new THREE.Matrix4()}, sAn: {value: 0}, maske: {value: 1}, wind: {value: 1}};
export const FELD = [-420, 300, -340, 340];
export const AUS = `vec3 aus(vec3 c){c=max(c,vec3(0.))*1.16;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}`;
export const LUFT = `uniform vec3 sun;${AUS}
vec3 luft(vec3 c,vec3 p){vec3 d=p-cameraPosition;float s=max(length(d),.01);d/=s;float hm=max(.5*(p.y+cameraPosition.y),0.);vec3 b=vec3(5.8e-6,13.5e-6,33.1e-6)*1.3+4.2e-5*exp(-hm/900.);vec3 t=exp(-b*s);float m=max(dot(d,sun),0.);vec3 q=mix(vec3(.60,.80,1.08),vec3(1.15,1.08,.98),pow(m,6.)*.55)*.361;return c*t+q*(1.-t);}`;
export const HIMMEL = `uniform sampler2D himmel,ferne;
vec3 himmelbild(vec3 d){float v=1.-pow(clamp(asin(clamp(d.y,-1.,1.))*.63661977,0.,1.),.6666667);vec2 h=vec2(atan(d.z,d.x)*.15915494,clamp(v,.0006,.9994)),j=fract(sin(vec2(dot(gl_FragCoord.xy,vec2(12.9898,78.233)),dot(gl_FragCoord.xy,vec2(39.346,11.135))))*43758.547)-.5;vec3 e=textureLod(himmel,h,0.).rgb,g=textureLod(himmel,h+j*vec2(.012,.05),0.).rgb;if(distance(e,g)<.02)e=g;vec3 c=pow(e,vec3(2.6))*3.36;vec3 q=mix(vec3(.60,.80,1.08),vec3(1.15,1.08,.98),pow(max(dot(d,sun),0.),6.)*.55)*.361;return mix(q,c,smoothstep(-.004,.06,d.y));}
const vec3 AUGE=vec3(10.,30.,5.);
vec4 fernbild(vec3 d,float l){vec2 q=vec2(atan(d.z,d.x)*.15915494,(36.-degrees(asin(clamp(d.y,-1.,1.))))/48.);vec4 c=textureLod(ferne,vec2(q.x,clamp(q.y,.002,.998)),l);c.a*=step(q.y,1.)*smoothstep(0.,.01,q.y);c.rgb=pow(c.rgb,vec3(2.2));return c;}`;
export const SCHATTEN = `uniform highp sampler2DShadow schS,schD;uniform mat4 mS,mD;uniform float sAn;
float sch4(highp sampler2DShadow m,vec3 q,vec2 e){return .25*(texture(m,q+vec3(e.x,e.y*.5,0.))+texture(m,q+vec3(-e.x*.5,e.y,0.))+texture(m,q+vec3(-e.x,-e.y*.5,0.))+texture(m,q+vec3(e.x*.5,-e.y,0.)));}
float schatten(vec3 p,vec3 n){if(sAn<.5)return 1.;float s=1.;vec3 a=(mS*vec4(p+n*.09,1.)).xyz;if(a.x>.002&&a.x<.998&&a.y>.002&&a.y<.998)s=sch4(schS,a-vec3(0.,0.,.0007),1.1/vec2(textureSize(schS,0)));vec3 b=(mD*vec4(p+n*.018,1.)).xyz;if(b.x>.01&&b.x<.99&&b.y>.01&&b.y<.99&&b.z<1.)s*=sch4(schD,b-vec3(0.,0.,.0009),1.2/vec2(textureSize(schD,0)));return s;}`;
const LB = THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );\ndirectLight.color*=schatten(vWP,vWN0);');
if (!LB.includes('schatten')) throw new Error('Schattenhaken fehlt');
// Standardstoffe von three.js an unser Licht anschließen. o: {zug: gehört zum Zug (keine Bewegungsunschärfe), vk, vm: Zusatz im Vertexteil, fk, fc, fr: Zusatz Kopf, Farbe, Rauheit, durch: durchsichtig}
export function stoff(m, o = {}) {
  const vorher = o.vorher; m.onBeforeCompile = s => { vorher?.(s);
    for (const k of ['sun', 'schS', 'schD', 'mS', 'mD', 'sAn', 'fein', 't', 'maske']) s.uniforms[k] = U[k]; Object.assign(s.uniforms, o.uniforms || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP;${o.vk || ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vm || ''}`).replace('#include <project_vertex>', `#include <project_vertex>\n{vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvWP=(modelMatrix*wq).xyz;}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP;uniform sampler2D fein;uniform float t,maske;${LUFT}${SCHATTEN}${o.fk || ''}`).replace('#include <color_fragment>', `#include <color_fragment>\n${o.fc || ''}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${o.fr || ''}`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.fn || ''}\nvec3 vWN0=inverseTransformDirection(normal,viewMatrix);`)
      .replace('#include <lights_fragment_begin>', LB).replace('#include <aomap_fragment>', o.ao || '').replace('#include <tonemapping_fragment>', `${o.vorLuft || ''}gl_FragColor.rgb=aus(luft(gl_FragColor.rgb,vWP));${o.durch ? '' : `gl_FragColor.a=${o.zug ? 'maske' : '1.'};`}`).replace('#include <colorspace_fragment>', '');
  };
  m.customProgramCacheKey = () => JSON.stringify([o.name, o.zug, o.vk, o.vm, o.fk, o.fc, o.fr, o.fn, o.ao, o.durch, o.vorLuft]); return m;
}
// ---- Schattenkarten: eine große für die ganze Bahn (nur bei Wechsel des Loopings neu), eine kleine für den Zug ----
const TM = new THREE.MeshDepthMaterial({side: THREE.DoubleSide}); TM.colorWrite = false;
export class Schatten {
  constructor(klein) {
    const karte = (w, h) => { const r = new THREE.WebGLRenderTarget(w, h, {format: THREE.RedFormat, depthBuffer: true, generateMipmaps: false}), d = r.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; return r; };
    this.S = klein ? karte(4096, 1024) : karte(8192, 2048); this.D = klein ? karte(768, 768) : karte(1280, 1280); this.cS = new THREE.OrthographicCamera(-252, 252, 63.6, -63.6, 1, 420); this.cD = new THREE.OrthographicCamera(-9.5, 9.5, 9.5, -9.5, 1, 60);
    const z = new THREE.Vector3(0, 15.5, 25.3); this.cS.position.copy(z).addScaledVector(SUN, 210); this.cS.up.set(0, 1, 0).cross(SUN).set(0, 0, 1); this.cS.lookAt(z); this.cS.updateMatrixWorld(); U.schS.value = this.S.depthTexture; U.schD.value = this.D.depthTexture;
  }
  _(ren, sz, cam, ziel, M) { const a = ren.getRenderTarget(), alt = []; cam.updateMatrixWorld(); sz.traverse(o => { if (o.isMesh) { alt.push([o, o.material]); o.material = o.userData.tiefe || TM; } }); ren.setRenderTarget(ziel); ren.clear(); ren.render(sz, cam); ren.setRenderTarget(a); for (const [o, m] of alt) o.material = m; M.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse); }
  // sz: eigene Szene, die nur das Schattenwerfende enthält (Objekte werden kurz umgehängt)
  fest(ren, gr) { this.nur(ren, gr, this.cS, this.S, U.mS); U.sAn.value = 1; }
  zug(ren, gr, ort) { this.cD.position.copy(ort).addScaledVector(SUN, 30); this.cD.up.set(0, 0, 1); this.cD.lookAt(ort); this.nur(ren, gr, this.cD, this.D, U.mD); }
  nur(ren, gr, cam, ziel, M) { const sz = this.sz ||= new THREE.Scene(), alt = gr.map(g => g.parent); for (const g of gr) sz.add(g); this._(ren, sz, cam, ziel, M); gr.forEach((g, i) => alt[i] ? alt[i].add(g) : sz.remove(g)); }
}
