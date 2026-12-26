// Bildaufbau: Landschaft und Jet getrennt gezeichnet, dann verbunden. Bewegungsunschärfe der Landschaft aus Entfernung und Kamerafahrt,
// flimmernde Luft hinter den Düsen, Überstrahlen, und das Sehen unter Last (Farbe geht, Blickfeld wird eng, es wird schwarz).
import * as T from 'three';
const V = `out vec2 q;void main(){q=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
export const TIEFE = `float tiefe(sampler2D d,vec2 p,vec2 nf){float z=texture(d,p).r;return z>=1.?1e5:nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}`;
export class Bild {
  constructor(r, klein) {
    this.r = r; this.klein = klein; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.k = new T.Camera(); this.s = new T.Scene(); this.n = new T.Mesh(g); this.n.frustumCulled = false; this.s.add(this.n);
    const gl = r.getContext(), hell = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); this.art = hell ? T.HalfFloatType : T.UnsignedByteType; const m = gl.getInternalformatParameter(gl.RENDERBUFFER, hell ? gl.RGBA16F : gl.RGBA8, gl.SAMPLES); this.maxaa = m && m.length ? Math.max(...m) : 0;
    this.M = (f, u, toene) => { const x = new T.ShaderMaterial({glslVersion: T.GLSL3, uniforms: u, vertexShader: V, fragmentShader: `precision highp float;precision highp sampler3D;in vec2 q;out vec4 aus;\n#define gl_FragColor aus\n${f}`, depthTest: false, depthWrite: false}); x.toneMapped = !!toene; return x; };
    const v2 = () => ({value: new T.Vector2()}), t = () => ({value: null});
    this.hell = this.M(`uniform sampler2D tL,tJ,tV;uniform vec2 px;vec3 h(vec2 o){vec2 p=q+o*px;vec4 j=texture(tJ,p),v=texture(tV,p);vec3 c=min(textureLod(tL,p,0.).rgb,vec3(30.))*(1.-j.a)+j.rgb;c=c*(1.-v.a)+v.rgb;c=min(c,vec3(40.));float l=max(c.r,max(c.g,c.b));return c*smoothstep(2.2,6.,l);}void main(){aus=vec4((h(vec2(-1.))+h(vec2(1.,-1.))+h(vec2(-1.,1.))+h(vec2(1.)))*.25,1.);}`, {tL: t(), tJ: t(), tV: t(), px: v2()});
    this.ab = this.M(`uniform sampler2D t;uniform vec2 px;void main(){aus=(texture(t,q+vec2(-1.)*px)+texture(t,q+vec2(1.,-1.)*px)+texture(t,q+vec2(-1.,1.)*px)+texture(t,q+vec2(1.)*px)+texture(t,q)*2.)/6.;}`, {t: t(), px: v2()});
    this.auf = this.M(`uniform sampler2D t,u;uniform vec2 px;void main(){vec4 c=vec4(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;c+=texture(t,q+vec2(cos(a),sin(a))*px*1.2);}aus=c*.125*.85+texture(u,q);}`, {t: t(), u: t(), px: v2()});
    this.gl = this.M(TIEFE + `uniform sampler2D t,tD;uniform vec2 px,nf;void main(){float d=tiefe(tD,q,nf),g=0.;vec4 S=vec4(0.);for(int i=-1;i<2;i++)for(int k=-1;k<2;k++){vec2 p=q+vec2(i,k)*px;float e=tiefe(tD,p,nf),w=1./(.03+abs(e-d)/min(e,d)*8.);S+=texture(t,p)*w;g+=w;}aus=S/g;}`, {t: t(), tD: t(), px: v2(), nf: v2()});
    const U = this.U = {tL: t(), tJ: t(), tV: t(), tD: t(), tB: t(), tW: t(), tT: t(), nf: v2(), nfw: v2(), pv: v2(), pxL: v2(), inv: {value: new T.Matrix4()}, fahrt: {value: new T.Vector3()}, dreh: {value: new T.Vector3()}, bel: {value: 0}, hz: {value: new T.Vector4()}, hr: v2(), hs: {value: 0}, uhr: {value: 0}, seite: {value: 1}, sicht: {value: 1}, grau: {value: 0}, innen: {value: 0}, rot: {value: 0}, puls: {value: 0}, korn: {value: 0}};
    this.end = this.M(TIEFE + `
uniform sampler2D tL,tJ,tV,tD,tB,tW,tT;uniform vec2 nf,nfw,pv,pxL,hr;uniform mat4 inv;uniform vec3 fahrt,dreh;uniform float bel,hs,uhr,seite,sicht,grau,innen,rot,puls,korn;uniform vec4 hz;
float ha(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ra(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec2 fluss(vec2 p,float s){vec4 h=inv*vec4(p*2.-1.,.5,1.);vec3 P=h.xyz/h.w;P*=s/length(P);vec3 v=-fahrt-cross(dreh,P);float z=max(-P.z,.5);vec2 a=vec2(v.x*z+P.x*v.z,v.y*z+P.y*v.z)/(z*z);return a*bel;}
void main(){vec2 p=q;float w=0.;
 if(hs>0.){vec2 A=hz.xy,B=hz.zw,s=vec2(seite,1.),d=(B-A)*s;float u=clamp(dot((q-A)*s,d)/max(dot(d,d),1e-6),0.,1.),r=length((q-A)*s-d*u),R=mix(hr.x,hr.y,u),m=smoothstep(R,R*.2,r)*smoothstep(1.,.35,u)*smoothstep(0.,.10,u);vec2 W=q*s/max(hr.x,.003);p+=(vec2(ra(W*2.6+vec2(0.,-uhr*31.)),ra(W*2.6+vec2(17.,-uhr*37.)))-.5+(vec2(ra(W*7.-uhr*43.),ra(W*7.+9.+uhr*47.))-.5)*.30)*m*hs*hr.x/s*.085;w=m*hs;}
 vec4 J=texture(tJ,q);if(J.a>.5){ivec2 g=ivec2(gl_FragCoord.xy);vec4 a=texelFetch(tJ,g+ivec2(1,0),0),b=texelFetch(tJ,g-ivec2(1,0),0),d=texelFetch(tJ,g+ivec2(0,1),0),e=texelFetch(tJ,g-ivec2(0,1),0);vec3 y=vec3(.3,.6,.1);float m=max(max(dot(a.rgb,y),dot(b.rgb,y)),max(dot(d.rgb,y),dot(e.rgb,y)));if(dot(J.rgb,y)>m*2.+.03)J=(a+b+d+e)*.25;}float dj=tiefe(tD,q,nf);vec3 c;float s=min(tiefe(tT,p,nfw)*length(vec3((p*2.-1.)*pv*.5,1.)),6e4);
 if(J.a<.995){vec2 f=fluss(p,s)/pv;float l=length(f*vec2(seite,1.));f*=min(1.,.11/max(l,1e-5));float lw=w*clamp(log2(hr.x/pxL.y*.16),0.,3.);if(l<.0012)c=textureLod(tL,p,lw).rgb;else{float lo=max(lw,log2(l/(pxL.y*.5)/float(NB))-.6),o=ign(gl_FragCoord.xy+korn)-.5,g=0.;c=vec3(0.);for(int i=0;i<NB;i++){float a=(float(i)+.5+o)/float(NB)-.5;vec2 y=clamp(p+f*a,vec2(.001),vec2(.999));vec3 e=min(textureLod(tL,y,lo).rgb,vec3(24.));c+=e;g+=1.;}c/=g;}}
 c=c*(1.-J.a)+J.rgb;
 {vec2 t=q/pxL-.5,i=floor(t),f=t-i;vec4 S=vec4(0.);float g=0.;for(int k=0;k<4;k++){vec2 o=vec2(k&1,k>>1),y=(i+o+.5)*pxL;float b=(o.x>.5?f.x:1.-f.x)*(o.y>.5?f.y:1.-f.y)+.001,d=tiefe(tD,y,nf);b*=1./(.02+abs(d-dj)/min(d,dj)*6.);S+=texture(tV,y)*b;g+=b;}S/=g;c=c*(1.-S.a)+S.rgb;}
 vec3 B=texture(tB,q).rgb;c+=B*.055;
 if(innen>0.){ // Sehen unter Last: zuerst geht die Farbe, dann schrumpft das Blickfeld, zuletzt wird es schwarz
  vec2 e=(q-vec2(.5,.52))*vec2(min(seite,1.25),1./max(1./seite,1.)*1.);e=(q-vec2(.5,.52))*(seite>1.?vec2(1.1,1.):vec2(1.,min(1./seite,1.25)));float r=length(e)*1.9,k=1.-sicht;
  vec3 W=texture(tW,q).rgb;float un=smoothstep(mix(1.6,.05,k),mix(2.4,.75,k),r)*smoothstep(.02,.25,k);c=mix(c,W,un*.92);
  float y=dot(c,vec3(.27,.67,.06));c=mix(c,vec3(y)*vec3(.96,.98,1.04),grau);
  float R=mix(1.85,.04,pow(k,.76)),b=mix(1.1,.38,k);float tu=1.-smoothstep(R-b*.35,R+b,r+(ra(e*3.+uhr*.7)-.5)*.10*k+puls*.05*k);c*=mix(1.,tu,smoothstep(0.,.10,k));c*=smoothstep(1.,.90,k);
  if(rot>.003){float y2=dot(c,vec3(.27,.67,.06)),ra2=smoothstep(.15,1.15,r+puls*.10);vec3 R2=vec3(1.05,.10,.055)*(y2*.80+.10);c=mix(c,mix(c,W,.45),rot*ra2);c=mix(c,R2,rot*mix(.62,.93,ra2));c*=1.-.45*rot*ra2;}} // zu viel Blut im Kopf: alles wird rot
 vec2 e=q-.5;c*=1.-dot(e,e)*.42;c+=(ign(gl_FragCoord.xy*1.7+korn*3.)-.5)*.004;
 gl_FragColor=vec4(max(c,0.),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`, U, true); this.end.defines = {NB: klein ? 7 : 11};
  }
  groesse(w, h, aa) {
    if (this.w === w && this.h === h && this.aa === aa) return; this.w = w; this.h = h; this.aa = aa; aa = Math.min(aa, this.maxaa); for (const x of [this.L, this.J, this.D, this.D0, this.wei, this.wei2, ...(this.st ?? []), ...(this.ho ?? [])]) { x?.depthTexture?.dispose(); x?.dispose(); }
    const o = {type: this.art, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false}; this.L = new T.WebGLRenderTarget(w, h, {...o, depthBuffer: true, samples: aa, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter}); this.L.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType); this.J = new T.WebGLRenderTarget(w, h, {...o, depthBuffer: true, samples: aa}); this.J.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType);
    const t = this.teiler = 2; this.D0 = new T.WebGLRenderTarget(Math.ceil(w / t), Math.ceil(h / t), o); this.D = new T.WebGLRenderTarget(Math.ceil(w / t), Math.ceil(h / t), o); this.st = []; this.ho = []; let a = Math.ceil(w / 4), b = Math.ceil(h / 4); for (let i = 0; i < 5 && Math.min(a, b) > 5; i++) { this.st.push(new T.WebGLRenderTarget(a, b, o)); this.ho.push(new T.WebGLRenderTarget(a, b, o)); a >>= 1; b >>= 1; }
    this.wei = new T.WebGLRenderTarget(Math.ceil(w / 8), Math.ceil(h / 8), o); this.wei2 = new T.WebGLRenderTarget(Math.ceil(w / 16), Math.ceil(h / 16), o); }
  glatt(nf) { const u = this.gl.uniforms; u.t.value = this.D0.texture; u.tD.value = this.J.depthTexture; u.px.value.set(1 / this.D.width, 1 / this.D.height); u.nf.value.copy(nf); this.zug(this.gl, this.D); }
  zug(m, z) { this.n.material = m; this.r.setRenderTarget(z); this.r.render(this.s, this.k); }
  fertig() {
    const u = this.hell.uniforms; u.tL.value = this.L.texture; u.tJ.value = this.J.texture; u.tV.value = this.D.texture; u.px.value.set(1 / this.w, 1 / this.h); this.zug(this.hell, this.st[0]); let q = this.st[0]; for (let i = 1; i < this.st.length; i++) { this.ab.uniforms.t.value = q.texture; this.ab.uniforms.px.value.set(1 / q.width, 1 / q.height); this.zug(this.ab, this.st[i]); q = this.st[i]; }
    for (let i = this.st.length - 2; i >= 0; i--) { this.auf.uniforms.t.value = q.texture; this.auf.uniforms.u.value = this.st[i].texture; this.auf.uniforms.px.value.set(1 / q.width, 1 / q.height); this.zug(this.auf, this.ho[i]); q = this.ho[i]; }
    const e = this.U; e.tL.value = this.L.texture; e.tJ.value = this.J.texture; e.tV.value = this.D.texture; e.tD.value = this.J.depthTexture; e.tT.value = this.L.depthTexture; e.tB.value = q.texture; e.pxL.value.set(1 / this.D.width, 1 / this.D.height); e.seite.value = this.w / this.h;
    if (e.innen.value > 0 && (e.sicht.value < .99 || e.rot.value > .003)) { this.ver ??= this.M(`uniform sampler2D tL,tJ;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)for(int k=0;k<4;k++){vec2 p=q+(vec2(i,k)-1.5)*px*2.;vec4 j=texture(tJ,p);c+=min(texture(tL,p).rgb,vec3(20.))*(1.-j.a)+j.rgb;}aus=vec4(c/16.,1.);}`, {tL: {value: null}, tJ: {value: null}, px: {value: new T.Vector2()}}); const v = this.ver.uniforms; v.tL.value = this.L.texture; v.tJ.value = this.J.texture; v.px.value.set(1 / this.w, 1 / this.h); this.zug(this.ver, this.wei); this.ab.uniforms.t.value = this.wei.texture; this.ab.uniforms.px.value.set(1.5 / this.wei.width, 1.5 / this.wei.height); this.zug(this.ab, this.wei2); }
    e.tW.value = this.wei2.texture; this.zug(this.end, null); }
}
