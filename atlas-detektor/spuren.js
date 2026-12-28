// Leuchtende Spuren: Bänder und Punkte, immer zur Kamera gedreht. Jede Stelle leuchtet erst auf, wenn das Teilchen dort ankommt.
import * as T from '../saturn-v/lib/three.module.min.js';
import { DEHN, U } from './teile.js';
export function leuchtspur(e, { dehn = true, tiefe = false, dick = 1 } = {}) {
  const P = [], D = [], E = [], Z = [], F = [], I = []; let n = 0; const c = new T.Color();
  const vier = (a, b, t0, t1, d, f, punkt) => { c.set(f); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = !punkt && i > 0 ? b : a; P.push(...p); D.push(...(punkt ? [0, 0, 0] : [b[0] - a[0], b[1] - a[1], b[2] - a[2]])); E.push(i, j, d, punkt ? 1 : 0); Z.push(punkt || i < 0 ? t0 : t1); F.push(c.r, c.g, c.b); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; };
  for (const [a, b, t0, t1, d, f] of e.strecken) vier(a, b, t0, t1, d, f, false); for (const [p, t, d, f] of e.punkte) vier(p, p, t, t, d, f, true);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('aD', new T.Float32BufferAttribute(D, 3)); g.setAttribute('aE', new T.Float32BufferAttribute(E, 4)); g.setAttribute('aT', new T.Float32BufferAttribute(Z, 1)); g.setAttribute('aF', new T.Float32BufferAttribute(F, 3)); g.setIndex(I);
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: tiefe, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { uT: { value: 0 }, uA: { value: 1 }, uW: { value: dick }, uK: dehn ? U.k : { value: 0 } },
    vertexShader: `attribute vec3 aD,aF;attribute vec4 aE;attribute float aT;varying vec4 vE;varying vec3 vF;varying float vT;uniform float uW;${DEHN}
void main(){vE=aE;vF=aF;vT=aT;vec4 p=modelViewMatrix*vec4(dehnung(position),1.);if(aE.w>.5)p.xy+=aE.xy*aE.z*uW;else{vec3 q=(modelViewMatrix*vec4(dehnung(position-aD*.02),1.)).xyz,w=(modelViewMatrix*vec4(dehnung(position+aD*.02),1.)).xyz;vec2 d=w.xy-q.xy;d=length(d)>1e-7?normalize(d):vec2(1.,0.);p.xy+=vec2(-d.y,d.x)*aE.y*aE.z*uW;}gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec4 vE;varying vec3 vF;varying float vT;uniform float uT,uA;void main(){float t=uT-vT;if(t<0.)discard;float r=vE.w>.5?length(vE.xy):abs(vE.y);float k=vE.w>.5?exp(-r*r*7.)*(1.-smoothstep(.8,1.,r))*.34:exp(-r*r*6.)*(1.-smoothstep(.8,1.,r))*.3+exp(-r*r*60.)*.75;float neu=exp(-t*5.);gl_FragColor=vec4(mix(vF,vec3(1.),.45*exp(-r*r*30.)+.3*neu)*k*uA*(.8+.9*neu),1.);
#include <colorspace_fragment>
}` });
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 5; o.ende = e.ende; return o;
}
