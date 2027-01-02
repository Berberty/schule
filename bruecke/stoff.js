// Rauer Fels, Beton, Rost und Gras: Körnung, Flecken und kleine Dellen direkt im Farbprogramm, dazu Kraftpfeile.
import * as T from '../saturn-v/lib/three.module.min.js';
const RAUSCH = `varying vec3 vW;float rz(vec3 q){q=fract(q*.1031);q+=dot(q,q.zyx+31.32);return fract((q.x+q.y)*q.z);}
float rn(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(rz(i),rz(i+vec3(1,0,0)),f.x),mix(rz(i+vec3(0,1,0)),rz(i+vec3(1,1,0)),f.x),f.y),mix(mix(rz(i+vec3(0,0,1)),rz(i+vec3(1,0,1)),f.x),mix(rz(i+vec3(0,1,1)),rz(i+1.),f.x),f.y),f.z);}
float rf(vec3 q){return rn(q)*.5+rn(q*2.3+7.)*.3+rn(q*5.1+3.)*.2;}`;
// s: Körnung je Meter, f: Flecken, b: Tiefe der Dellen in Metern, art: 'fels' mit Schichten, 'beton' mit Schalungsfugen, '' sonst
export function rau(m, { s = .6, f = .35, b = .12, art = '' } = {}) {
  const z = x => Number(x).toFixed(4); m.onBeforeCompile = p => {
    p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;');
    const q = art === 'fels' ? `vec3 rq=vW*vec3(${z(s)},${z(s * 2.6)},${z(s)})+vec3(0.,rn(vW*.12)*3.,0.)` : `vec3 rq=vW*${z(s)}`;
    p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\n' + RAUSCH).replace('#include <color_fragment>', `#include <color_fragment>\n${q};float rh=rf(rq);diffuseColor.rgb*=1.+${z(f * 2)}*(rh-.5);${art === 'beton' ? 'float fu=min(abs(fract(vW.y/1.1)-.5),abs(fract(vW.x/2.6)-.5));diffuseColor.rgb*=mix(.72,1.,smoothstep(0.,.022,fu))*(1.-.22*smoothstep(.45,.9,rn(vec3(vW.x*1.7,vW.y*.12,vW.z*1.7))));' : ''}${art === 'fels' ? 'diffuseColor.rgb*=mix(.66,1.08,smoothstep(.2,.65,rn(rq*.5+9.)));' : ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1),h0=rh*${z(b)}*smoothstep(260.,60.,length(vViewPosition));vec3 gr=sign(de)*(dFdx(h0)*r1+dFdy(h0)*r2);normal=normalize(abs(de)*normal-gr);}`);
  }; const k = [s, f, b, art].join(); m.customProgramCacheKey = () => k; return m;
}
// Kraftpfeile, immer vor dem Bild. Ein Pfeil zeigt von (x, y) in Richtung (dx, dy)
export class Pfeile {
  constructor(o, Vorrat) { const m = () => new T.MeshBasicMaterial({ color: '#ffffff', depthTest: false, fog: false, toneMapped: false, transparent: true }); this.rand = new Vorrat(o, new T.CylinderGeometry(.5, .5, 1, 10).rotateZ(-Math.PI / 2), m(), 260, false); this.randk = new Vorrat(o, new T.ConeGeometry(.5, 1, 14).rotateZ(-Math.PI / 2), m(), 260, false); this.stiel = new Vorrat(o, new T.CylinderGeometry(.5, .5, 1, 10).rotateZ(-Math.PI / 2), m(), 260, false); this.kopf = new Vorrat(o, new T.ConeGeometry(.5, 1, 14).rotateZ(-Math.PI / 2), m(), 260, false); this.alle = [this.rand, this.randk, this.stiel, this.kopf]; this.alle.forEach((v, i) => { v.m.renderOrder = i < 2 ? 7 : 8; }); this.du = new T.Color('#10131c'); }
  los() { for (const v of this.alle) v.los(); } fertig() { for (const v of this.alle) v.fertig(); }
  pfeil(x, y, z, dx, dy, l, d, f) { if (l < .25) return; d *= this.g || 1; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n; const k = Math.min(l * .6, d * 2.6), r = d * .22, sx = x + dx * (l - k), sy = y + dy * (l - k), X = x + dx * l, Y = y + dy * l; this.rand.stab(x - dx * r * .5, y - dy * r * .5, z, sx, sy, z, d + r, this.du); this.randk.stab(sx - dx * r * .5, sy - dy * r * .5, z, X + dx * r * 1.4, Y + dy * r * 1.4, z, d * 2.5 + r * 1.6, this.du); this.stiel.stab(x, y, z, sx, sy, z, d, f); this.kopf.stab(sx, sy, z, X, Y, z, d * 2.5, f); }
}
