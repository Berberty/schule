// Jeder Stoff des Autos bekommt hier drei Dinge dazu: die Form (form.js, gerechnet in der Grafikkarte), den Weg beim Zerlegen und die eigene Bewegung eines Teils (Tür schwenkt, Wischer wischt). Was jedes Teil gerade tut, steht in einer Tabelle, eine Zeile je Teil.
import * as T from '../saturn-v/lib/three.module.min.js';
import { GLSL, NULL } from './form.js';
const SPALTEN = 7, ZEILEN = 1024, f = x => x.toFixed(4);
// Spalten: 0 Weg und Stufe, 1 Einzelweg und sichtbar, 2 Weg beim Laien und Baugruppe, 3 frei, 4 Drehung, 5 Drehpunkt und an, 6 Versatz und Kennung (1 hervorgeholt, 2 mit goldenem Rand)
export class Haut {
  constructor(GR, BODEN) {
    this.GR = GR; this.BODEN = BODEN; const bild = (w, h, a) => { const t = new T.DataTexture(a, w, h, T.RGBAFormat, T.FloatType); t.needsUpdate = true; return { value: t }; };
    this.a = new Float32Array(SPALTEN * ZEILEN * 4); this.u = { uOffen: { value: 0 }, uEbene: { value: 0 }, uZahl: { value: 0 }, uRadMit: { value: new T.Vector4(0, 0, 0, 0) }, uZug: bild(1, 1, new Float32Array(4)), uTeile: bild(SPALTEN, ZEILEN, this.a), uHoch: { value: 0 }, uD: { value: 0 }, uVor: { value: 0 }, uRest: { value: 0 }, uFern: { value: 0 }, uStark: { value: .1 }, uGold: { value: new T.Color('#ffc52e') } }; for (const n in NULL) this.u['w' + n[0].toUpperCase() + n.slice(1)] = { value: NULL[n] / 100 };
    this.netze = []; this.fertig = new WeakSet(); this.kerne = new Map();
  }
  tabelle(TEILE) { for (const t of TEILE) this.a.set([...t.weg, t.fuge ? -1 : t.stufe, ...t.einzel, 1, ...t.roh, t.gruppe, 0, 0, 0, 0, 0, 0, 0, 1], t.nr * SPALTEN * 4); this.neu(); }
  neu() { this.u.uTeile.value.needsUpdate = true; }
  sichtbar(nr, an) { this.a[(nr * SPALTEN + 1) * 4 + 3] = an ? 1 : 0; }
  kennung(nr, k) { this.a[(nr * SPALTEN + 6) * 4 + 3] = k; }
  // Drehung q (Quaternion) um den Punkt o, danach Versatz v, alles in Metern am fertigen Auto
  bewege(nr, q, o, v = [0, 0, 0]) { const i = nr * SPALTEN * 4; this.a.set([q.x, q.y, q.z, q.w, ...o, 1, ...v], i + 16); }
  ruhe(nr) { const i = nr * SPALTEN * 4; this.a.set([0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0], i + 16); }
  // Gemeinsamer Kopf für alle Schatten- und Bildstoffe. falte: 0 keine, 31 Blech, 62 Träger. art: 0 mitbiegen, 1 Räder und Bremsen starr, 2 nur tiefer legen (Puppen)
  kopf(falte, art) {
    const B = f(this.BODEN), G = f(this.GR), k = f(falte), t = falte > 50 ? '.030' : '.016';
    return GLSL + `uniform float uHoch,uD,uVor;
vec4 dR,dM,dV;
void hole2(){hole();int n=int(aTeil+.5);dR=texelFetch(uTeile,ivec2(4,n),0);dM=texelFetch(uTeile,ivec2(5,n),0);dV=texelFetch(uTeile,ivec2(6,n),0);}
vec3 dreh(vec3 v){return v+2.*cross(dR.xyz,cross(dR.xyz,v)+dR.w*v);}
vec3 figur(vec3 p){vec3 q=${art === 2 ? 'p+vec3(0.,wTief,0.)' : 'forme(p)'};
${falte ? `{float x=q.x-uVor,y=q.y,z=q.z,A=smoothstep(1.02,1.5,x)*uD*2.,P=${t}*A,g=x<1.75?.18*smoothstep(1.02,1.75,x):.18+.82*(x-1.75)/.695;q.x-=uD*g;q.y+=P*sin(x*${k});q.z+=sign(z)*P*smoothstep(0.,.3,abs(z))*(.8*sin(x*${k}+1.2)+${falte > 50 ? '0.' : '1.6'});${falte > 50 ? '' : 'float h=smoothstep(.70,.84,y)*smoothstep(.66,.42,abs(z))*smoothstep(1.02,1.12,x)*smoothstep(2.25,2.,x);q.y+=uD*.62*h*pow(max(sin(3.1415*clamp((x-1.02)/1.15,0.,1.)),1e-4),1.4);'}}` : ''}return q;}
vec3 inMeter(vec3 w){return vec3(w.x,w.y-(${B}),w.z)/${G};}
vec3 inWelt(vec3 p){return vec3(p.x,p.y+uHoch,p.z)*${G}+vec3(0.,${B},0.);}
vec3 stelle(vec3 p){if(dM.w>.5)p=dreh(p-dM.xyz)+dM.xyz+dV.xyz;return p+weg();}
`;
  }
  ecke() { return `vec4 w0=vec4(position,1.);
#ifdef USE_INSTANCING
w0=instanceMatrix*w0;
#endif
hole2();vec3 p0=inMeter((modelMatrix*w0).xyz),p1=figur(p0);`; }
  // netz bekommt Form, Weg und Bewegung, dazu Schattenstoff und Nummernstoff (für greif)
  ziehe(netz, { falte = 0, art = 0 } = {}) {
    const H = this, kopf = H.kopf(falte, art), u = { ...H.u, starr: { value: art === 1 ? 1 : 0 } }, aus = k => `if(gB.w<.5||${k})gl_Position=vec4(2.,2.,2.,1.);`;
    const ver = (m, kern) => { const vorher = m.onBeforeCompile; m.onBeforeCompile = s => {
      vorher?.call(m, s); Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + kopf + 'varying float vGold;')
        .replace('#include <defaultnormal_vertex>', `#include <defaultnormal_vertex>
${H.ecke()}
vec3 n0=normalize(transpose(mat3(viewMatrix))*transformedNormal),n2=n0;
${art ? '' : 'vec3 h0=abs(n0.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),t0=normalize(cross(h0,n0)),b0=cross(n0,t0),n1=cross(figur(p0+t0*.004)-p1,figur(p0+b0*.004)-p1);if(dot(n1,n1)>1e-16)n2=normalize(n1);'}
if(dM.w>.5)n2=dreh(n2);transformedNormal=mat3(viewMatrix)*n2;`)
        .replace('#include <project_vertex>', `vec4 wP=vec4(inWelt(stelle(p1)),1.),mvPosition=viewMatrix*wP;gl_Position=projectionMatrix*mvPosition;vGold=dV.w>1.5?1.:0.;${aus(kern ? 'dV.w<.5' : 'dV.w>.5')}`)
        .replace('#include <worldpos_vertex>', 'vec4 worldPosition=wP;');
      if (kern) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGold;uniform vec3 uGold;uniform float uStark;').replace('#include <opaque_fragment>', 'float gk=max(0.,1.-abs(dot(normalize(normal),normalize(vViewPosition))));outgoingLight+=vGold*uGold*(diffuseColor.a<.6?.55:uStark+.95*pow(gk,2.2));diffuseColor.a=max(diffuseColor.a,vGold*(.26+.6*gk));\n#include <opaque_fragment>');
      else s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTeil;uniform float uOffen,uRest,uFern;').replace('#include <opaque_fragment>', 'diffuseColor.a*=1.-uFern*(1.-uDran*.5);\n#include <opaque_fragment>').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vTeil<-.5&&uOffen>.004)discard;').replace('uniform float uGlas,uBlass,uLeucht,uPegel;', '@@').replace(/uBlass/g, 'max(uBlass,uRest*uDran)').replace('@@', 'uniform float uGlas,uBlass,uLeucht,uPegel,uDran;');
    }; const key = m.customProgramCacheKey?.() || ''; m.customProgramCacheKey = () => 'haut' + falte + art + (kern ? 'K' : '') + key; return m; };
    if (!this.fertig.has(netz.material)) { ver(netz.material, false); this.fertig.add(netz.material); } netz.frustumCulled = false;
    const tief = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }); tief.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + kopf).replace('#include <project_vertex>', `${H.ecke()}gl_Position=projectionMatrix*viewMatrix*vec4(inWelt(stelle(p1)),1.);${aus('false')}`); }; tief.customProgramCacheKey = () => 'tief' + falte + art; netz.customDepthMaterial = tief;
    const nummer = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: kopf + `void main(){${H.ecke()}gl_Position=projectionMatrix*viewMatrix*vec4(inWelt(stelle(p1)),1.);${aus('false')}}`, fragmentShader: 'varying float vTeil;void main(){if(vTeil<-.5)discard;float n=floor(vTeil+.5)+1.;gl_FragColor=vec4(mod(n,256.)/255.,floor(n/256.)/255.,0.,1.);}' });
    this.netze.push({ netz, nummer, ver });
  }
  // Teile mit Kennung zeichnet ein zweites, undurchsichtiges Netz an derselben Stelle. Es entsteht erst, wenn man es braucht
  kern(nrs) { for (const q of this.netze) { const an = nrs.some(n => q.netz.userData.nr?.has(n)); let k = this.kerne.get(q); if (!k && an) { const roh = q.netz.userData.roh.clone(); roh.userData = {}; if (roh.alphaMap || roh.map && roh.transparent) { roh.alphaTest = .4; roh.transparent = false; } else if (roh.opacity >= .5) roh.transparent = false; k = q.netz.isInstancedMesh ? new T.InstancedMesh(q.netz.geometry, q.ver(roh, true), q.netz.count) : new T.Mesh(q.netz.geometry, q.ver(roh, true)); if (k.isInstancedMesh) k.instanceMatrix = q.netz.instanceMatrix; k.frustumCulled = false; k.castShadow = false; k.receiveShadow = true; k.renderOrder = .5; q.netz.add(k); this.kerne.set(q, k); } if (k) k.visible = an; } }
}
