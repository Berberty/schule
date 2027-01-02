// Nachbearbeitung wie bei Produktaufnahmen: Schatten in den Fugen, Lichtschein um Helles, Unschärfe vor und hinter der Schärfeebene, Filmkurve, feines Korn gegen Streifen in dunklen Flächen. Alles selbst geschrieben, ohne Zusatzpakete.
import * as T from '../saturn-v/lib/three.module.min.js';
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', KOPF = 'precision highp float;varying vec2 u;';
const TIEFE = 'uniform sampler2D tT;uniform mat4 inv;vec3 ort(vec2 q){vec4 p=inv*vec4(q*2.-1.,texture2D(tT,q).r*2.-1.,1.);return p.xyz/p.w;}';
export class Glanz {
  constructor(r) {
    this.r = r; this.guete = 2; this.k = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.s = new T.Scene(); this.f = new T.Mesh(new T.PlaneGeometry(2, 2)); this.f.frustumCulled = false; this.s.add(this.f);
    const m = (fs, un) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: KOPF + fs, uniforms: Object.fromEntries(Object.entries(un).map(([k, value]) => [k, { value }])), depthTest: false, depthWrite: false, toneMapped: false }), v = () => new T.Vector2();
    this.ab = m('uniform sampler2D t;uniform vec2 p;uniform float d;vec3 s(vec2 o){return min(texture2D(t,u+o*p).rgb,vec3(d));}void main(){gl_FragColor=vec4((s(vec2(0.))*4.+s(vec2(-1.))+s(vec2(1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+(s(vec2(0.,2.))+s(vec2(0.,-2.))+s(vec2(2.,0.))+s(vec2(-2.,0.)))*.5)/10.,1.);}', { t: null, p: v(), d: 14 });
    this.auf = m('uniform sampler2D t,g;uniform vec2 p;uniform float a;void main(){vec3 c=texture2D(g,u).rgb*4.;c+=texture2D(g,u+vec2(p.x,0.)).rgb*2.+texture2D(g,u-vec2(p.x,0.)).rgb*2.+texture2D(g,u+vec2(0.,p.y)).rgb*2.+texture2D(g,u-vec2(0.,p.y)).rgb*2.;c+=texture2D(g,u+p).rgb+texture2D(g,u-p).rgb+texture2D(g,u+vec2(p.x,-p.y)).rgb+texture2D(g,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(mix(texture2D(t,u).rgb,c/16.,a),1.);}', { t: null, g: null, p: v(), a: .62 });
    this.fuge = m(TIEFE + 'uniform mat4 pr;uniform float R;void main(){float d=texture2D(tT,u).r;if(d>=1.){gl_FragColor=vec4(1.);return;}vec3 p=ort(u);vec3 n=normalize(cross(dFdx(p),dFdy(p)));float w=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.,a=w+float(i)*2.39996;vec3 h=vec3(cos(a)*sqrt(1.-f*f),sin(a)*sqrt(1.-f*f),f);vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0.,1.,0.)):cross(n,vec3(1.,0.,0.)));vec3 q=p+(t*h.x+cross(n,t)*h.y+n*h.z)*R*(.15+.85*f*f)+n*R*.02;vec4 c=pr*vec4(q,1.);vec2 e=c.xy/c.w*.5+.5;float z=ort(e).z;o+=step(q.z+R*.03,z)*smoothstep(0.,1.,R/max(abs(p.z-z),1e-5));}gl_FragColor=vec4(vec3(1.-o/14.),1.);}', { tT: null, inv: new T.Matrix4(), pr: new T.Matrix4(), R: 1 });
    this.weich = m(TIEFE + 'uniform sampler2D t;uniform vec2 p;uniform float R;void main(){float z=ort(u).z,s=0.,w=0.;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){vec2 q=u+(vec2(float(i),float(j))+.5)*p;float g=exp(-abs(ort(q).z-z)/R*3.)+1e-4;s+=texture2D(t,q).r*g;w+=g;}gl_FragColor=vec4(vec3(s/w),1.);}', { t: null, tT: null, inv: new T.Matrix4(), p: v(), R: 1 });
    this.ende = m(TIEFE + `uniform sampler2D t,b1,b2,b3,sch,ao;uniform vec2 p;uniform float fz,un,schein,ka,hell,zeit;
vec3 zelt(sampler2D s,vec2 q){return (texture2D(s,u).rgb*2.+texture2D(s,u+q).rgb+texture2D(s,u-q).rgb+texture2D(s,u+vec2(q.x,-q.y)).rgb+texture2D(s,u+vec2(-q.x,q.y)).rgb)/6.;}
vec3 film(vec3 v){v*=.6;v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);v=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v;return clamp(v,0.,1.);}
void main(){vec3 c=texture2D(t,u).rgb;float d=texture2D(tT,u).r;float z=-ort(u).z;float co=d>=1.?0.:clamp(abs(1./z-1./fz)*fz*un-.12,0.,1.);
if(co>0.){vec3 a=zelt(b1,p*2.),b=zelt(b2,p*4.),e=zelt(b3,p*8.);vec3 un=co<.33?mix(c,a,co*3.):co<.66?mix(a,b,co*3.-1.):mix(b,e,co*3.-2.);c=un;}
float l=dot(c,vec3(.3,.6,.1));c*=mix(1.,mix(texture2D(ao,u).r,1.,smoothstep(.5,2.,l)),ka*(1.-co*.7));c=mix(c,texture2D(sch,u).rgb,schein);c=film(c*hell);
vec2 q=u-.5;c*=1.-dot(q,q)*.55;c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+zeit,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/110.,1.);}`,
      { t: null, tT: null, b1: null, b2: null, b3: null, sch: null, ao: null, inv: new T.Matrix4(), p: v(), fz: 1, un: 0, schein: .1, ka: 1, hell: 1.5, zeit: 0 });
    this.weiss = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.weiss.needsUpdate = true;
  }
  ziel(w, h, o = {}) { return new T.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o }); }
  groesse(w, h) {
    if (w === this.w && h === this.h) return; this.w = w; this.h = h; for (const z of this.alle || []) { z.depthTexture?.dispose(); z.dispose(); }
    this.a = this.ziel(w, h, { depthBuffer: true, samples: 4, depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType) }); const g = i => [w >> i, h >> i]; this.D = [1, 2, 3, 4, 5, 6].map(i => this.ziel(...g(i))); this.U = [1, 2, 3, 4, 5].map(i => this.ziel(...g(i))); this.f1 = this.ziel(...g(1), { type: T.UnsignedByteType }); this.f2 = this.ziel(...g(1), { type: T.UnsignedByteType }); this.alle = [this.a, ...this.D, ...this.U, this.f1, this.f2];
  }
  lauf(m, ziel, werte) { for (const k in werte) { const v = m.uniforms[k]; if (v.value?.isVector2 && Array.isArray(werte[k])) v.value.set(...werte[k]); else v.value = werte[k]; } this.f.material = m; this.r.setRenderTarget(ziel); this.r.render(this.s, this.k); }
  // fokus: Entfernung der Schärfeebene, unscharf: Stärke, radius: Reichweite der Fugenschatten, alles in Einheiten der Szene
  male(szene, kamera, { fokus, unscharf = 0, radius = .4, schein = .1, hell = 1.5, zeit = 0 }) {
    const r = this.r, { a, D, U } = this, t = a.depthTexture, inv = kamera.projectionMatrixInverse; r.setRenderTarget(a); r.render(szene, kamera); const schatten = r.shadowMap.needsUpdate; r.shadowMap.needsUpdate = false; void schatten;
    let q = a; D.forEach((d, i) => { this.lauf(this.ab, d, { t: q.texture, p: [1 / q.width, 1 / q.height], d: i ? 1e4 : 14 }); q = d; }); let o = D[5]; for (let i = 4; i >= 0; i--) { this.lauf(this.auf, U[i], { t: D[i].texture, g: o.texture, p: [1 / o.width, 1 / o.height] }); o = U[i]; }
    const f = this.guete > 0; if (f) { this.lauf(this.fuge, this.f1, { tT: t, inv, pr: kamera.projectionMatrix, R: radius }); this.lauf(this.weich, this.f2, { t: this.f1.texture, tT: t, inv, p: [1 / this.f1.width, 1 / this.f1.height], R: radius }); }
    this.lauf(this.ende, null, { t: a.texture, tT: t, b1: D[0].texture, b2: D[1].texture, b3: D[2].texture, sch: U[0].texture, ao: f ? this.f2.texture : this.weiss, inv, p: [1 / this.w, 1 / this.h], fz: fokus, un: unscharf, schein, hell, zeit: zeit % 10 });
  }
}
