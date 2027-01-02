// Der Auswurf: viele Gesteinsbrocken fliegen auf Wurfbahnen, ohne Luft. Alle Bahnen rechnet die Grafikeinheit aus Ort, Winkel und Zeit.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import { zufall } from './relief.js';
const V = `attribute vec4 a,b;uniform float tau,R,komplex,pix,flach,schraeg,richtung;uniform vec2 mitte;uniform vec3 sonne;uniform float grund;varying float vd,vh,vq;varying vec3 vf;
void main(){float r0=a.y,w=a.x,los=1.13*pow(r0,2.5),t=tau-los,s=.5916*pow(r0,-1.5)*(.9+.2*a.z),el=.785+(a.w-.5)*.22+(r0<.5?.06:0.);
 float vor=cos(w-richtung);s*=1.+schraeg*.55*vor;el-=schraeg*.16*vor;
 vec2 d=vec2(cos(w),sin(w));float vx=s*cos(el),vy=s*sin(el),x=r0*min(1.,pow(max(tau,0.)/1.13,.42)/max(r0,.01))+vx*t,y=vy*t-.5*t*t;
 vec3 p=vec3(mitte.x+d.x*x*R,grund+y*R,mitte.y+d.y*x*R);float da=step(0.,t)*step(0.,y);vh=y;
 if(flach>.5){p-=sonne*(p.y-grund)/sonne.y;p.y=grund+.01*R;}
 float ab=dot(p.xz-mitte,p.xz-mitte);p.y-=0.;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;if(da<.5)gl_Position=vec4(2.,2.,2.,1.);
 vq=b.x;vd=(1.-smoothstep(.2,.42,r0))*(1.-smoothstep(.5,2.,t));float g=R*(.021+.05*b.y*b.y*b.y)*(flach>.5?1.5:1.)*(1.+.25*t);gl_PointSize=clamp(g*pix/gl_Position.w,1.2,90.);vec3 no=normalize(vec3(d.x,-.9,d.y)),au=normalize(cameraPosition-p);float sei=dot(no,sonne)*sign(dot(no,au));vf=vec3((.78+.3*b.z)*(.72+.5*smoothstep(-.5,.75,sei)));}`;
const F = `precision highp float;varying float vd,vh,vq;varying vec3 vf;uniform float flach,dichte;uniform vec3 sonne;
void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float k=1.-r;k*=.55+.45*fract(sin(dot(floor(gl_PointCoord*6.)+floor(vq*50.),vec2(12.9,78.2)))*437.5);
 if(flach>.5){gl_FragColor=vec4(0.,0.,0.,k*.10*dichte);return;}
 vec3 c=vf*vec3(.95,.91,.86);c=mix(c,vec3(1.,.55,.16)*1.5,vd*.9);gl_FragColor=vec4(pow(c,vec3(.8)),k*(.5+.4*fract(vq*7.))*dichte);}`;
export class Auswurf {
  constructor(n = 44000) {
    const r = zufall(77), a = new Float32Array(n * 4), b = new Float32Array(n * 4), T = Array.from({ length: 46 }, () => [r() * 6.283, .03 + r() * .16, r()]);
    for (let i = 0; i < n; i++) { let w = r() * 6.283; if (r() < .55) { const t = T[floor(r() * T.length)]; w = t[0] + (r() + r() - 1) * t[1]; } a.set([w, .25 + .75 * r() ** .62, r(), r()], i * 4); b.set([r(), r(), r(), 0], i * 4); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('a', new THREE.BufferAttribute(a, 4)); g.setAttribute('b', new THREE.BufferAttribute(b, 4));
    const u = this.u = {}; for (const [k, v] of Object.entries({ tau: 0, R: 1, komplex: 0, pix: 500, schraeg: 0, richtung: 0, grund: 0, dichte: 1 })) u[k] = { value: v }; u.mitte = { value: new THREE.Vector2() }; u.sonne = { value: new THREE.Vector3(0, 1, 0) };
    const m = f => { const p = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...u, flach: { value: f } }, vertexShader: V, fragmentShader: F, transparent: true, depthWrite: false, depthTest: !f })); p.frustumCulled = false; p.renderOrder = f ? 2 : 3; return p; }; this.gruppe = new THREE.Group(); this.gruppe.add(m(1), m(0)); this.gruppe.visible = false;
  }
}
const { floor } = Math;
