// Glasur, Gold und roher Scherben auf einem einzigen Netz. Jede Ecke kennt ihre Scherbe, die Lage kommt aus einer kleinen Tabelle auf der Grafikkarte.
import * as T from '../saturn-v/lib/three.module.min.js';
import { GOLD } from './muster.js';
const HOLE = `attribute float sid;attribute float art;uniform sampler2D tab;varying float vArt;varying vec3 vRuh;
vec3 drehe(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}`;
const LAGE = 'ivec2 zi=ivec2(0,int(sid+.5));vec4 T0=texelFetch(tab,zi,0),T1=texelFetch(tab,zi+ivec2(1,0),0),T2=texelFetch(tab,zi+ivec2(2,0),0);';
const KORN = `float kz(vec3 q){q=fract(q*.1031);q+=dot(q,q.zyx+31.32);return fract((q.x+q.y)*q.z);}
float kn(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(kz(i),kz(i+vec3(1,0,0)),f.x),mix(kz(i+vec3(0,1,0)),kz(i+vec3(1,1,0)),f.x),f.y),mix(mix(kz(i+vec3(0,0,1)),kz(i+vec3(1,0,1)),f.x),mix(kz(i+vec3(0,1,1)),kz(i+1.),f.x),f.y),f.z);}`;
export class Porzellan {
  constructor(bild) {
    this.u = { tab: { value: null } }; const u = this.u, ecke = p => { p.uniforms.tab = u.tab; p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\n' + HOLE).replace('#include <beginnormal_vertex>', LAGE + '\nvec3 objectNormal=drehe(T1,normal);').replace('#include <begin_vertex>', `vec3 transformed=T0.xyz+drehe(T1,position-T2.xyz)*T0.w;vArt=art;vRuh=position;`); };
    this.stoff = new T.MeshPhysicalMaterial({ map: bild, roughness: .16, metalness: 0, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1 });
    this.stoff.onBeforeCompile = p => { ecke(p); const gold = GOLD.map(([a, b]) => `smoothstep(${a.toFixed(4)},${(a + .0016).toFixed(4)},vMapUv.y)*(1.-smoothstep(${(b - .0016).toFixed(4)},${b.toFixed(4)},vMapUv.y))`).join('+');
      p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vArt;varying vec3 vRuh;' + KORN).replace('#include <map_fragment>', `float roh=step(1.5,vArt),innen=step(.5,vArt)*(1.-roh),boden=(1.-step(.5,vArt))*(1.-step(.1125,vMapUv.y)),gold=clamp(${gold},0.,1.)*(1.-roh)*(1.-innen);
vec4 farbe=texture2D(map,vMapUv);vec3 fw=mix(farbe.rgb,vec3(.90,.915,.91),max(innen,boden));fw=mix(fw,vec3(.86,.62,.24),gold);float kg=kn(vRuh*900.)*.6+kn(vRuh*2600.)*.4;fw=mix(fw,vec3(.86,.845,.80)*(.86+.24*kg),roh);diffuseColor.rgb*=fw;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(roughness,.24,gold),.85,roh);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gold;')
        .replace('#include <normal_fragment_maps>', `if(roh>.5){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1),h0=(kn(vRuh*420.)*.7+kn(vRuh*1300.)*.3)*.0016;vec3 gr=sign(de)*(dFdx(h0)*r1+dFdy(h0)*r2);normal=normalize(abs(de)*normal-gr);}`)
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=(1.-roh)*(1.-.5*gold);'); };
    this.tiefe = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }); this.tiefe.onBeforeCompile = p => { p.uniforms.tab = u.tab; p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\n' + HOLE).replace('#include <begin_vertex>', LAGE + 'vec3 transformed=T0.xyz+drehe(T1,position-T2.xyz)*T0.w;vArt=art;vRuh=position;'); };
    this.netz = new T.Mesh(new T.BufferGeometry(), this.stoff); this.netz.customDepthMaterial = this.tiefe; this.netz.castShadow = this.netz.receiveShadow = true; this.netz.frustumCulled = false;
  }
  setze(V) { const g = new T.BufferGeometry(); for (const [n, k] of [['position', 'pos'], ['normal', 'nor']]) g.setAttribute(n, new T.BufferAttribute(V[k], 3)); g.setAttribute('uv', new T.BufferAttribute(V.uv, 2)); g.setAttribute('sid', new T.BufferAttribute(V.sid, 1)); g.setAttribute('art', new T.BufferAttribute(V.art, 1)); g.setIndex(new T.BufferAttribute(V.idx, 1)); this.netz.geometry.dispose(); this.netz.geometry = g; this.V = V;
    this.d = new Float32Array(V.N * 12); this.u.tab.value?.dispose(); const t = this.u.tab.value = new T.DataTexture(this.d, 3, V.N, T.RGBAFormat, T.FloatType); V.S.forEach((s, i) => this.d.set(s.c, i * 12 + 8)); this.ganz([0, V.c[1], 0], [0, 0, 0, 1]); t.needsUpdate = true; }
  // Ganze Vase: Schwerpunkt und Lage
  ganz(x, q) { const V = this.V, C = V.c, [a, b, c, w] = q; for (let i = 0; i < V.N; i++) { const s = V.S[i].c, X = s[0] - C[0], Y = s[1] - C[1], Z = s[2] - C[2], tx = 2 * (b * Z - c * Y), ty = 2 * (c * X - a * Z), tz = 2 * (a * Y - b * X); this.d.set([x[0] + X + w * tx + b * tz - c * ty, x[1] + Y + w * ty + c * tx - a * tz, x[2] + Z + w * tz + a * ty - b * tx, 1, a, b, c, w], i * 12); } this.u.tab.value.needsUpdate = true; }
  teile(o, wo = [0, 0, 0]) { for (let i = 0; i < this.V.N; i++) { const k = i * 7, e = i * 12; this.d[e] = o[k] + wo[0]; this.d[e + 1] = o[k + 1] + wo[1]; this.d[e + 2] = o[k + 2] + wo[2]; this.d[e + 3] = 1; for (let j = 0; j < 4; j++) this.d[e + 4 + j] = o[k + 3 + j]; } this.u.tab.value.needsUpdate = true; }
}
