// Der Mondboden im Bild: ein feines Netz, das die Höhen aus der Karte nimmt, mit echten Schatten (ein Strahl läuft durch das Höhenfeld zur Sonne) und dem Licht, wie Mondstaub es zurückwirft.
import * as THREE from '../saturn-v/lib/three.module.min.js';
const { sin, cos, tan, PI } = Math;
// Höhe, Steigung und Helligkeit an der Stelle p (km). Während eines Einschlags wird zwischen „vorher“ (tA) und „nachher“ (tB) überblendet, dazwischen öffnet sich die Mulde.
const FELD = `
uniform sampler2D tA,tB,tC;uniform vec2 L,mitte;uniform float R,tau,nachher,grund,lavaH,komplex;uniform vec3 lavaO;
float see(vec2 p){vec2 d=p-lavaO.xy;d-=L*floor(d/L+.5);return lavaH-max(0.,length(d)-lavaO.z)*.13;}
vec4 feld(vec2 p){
 vec2 ee=abs(p)/L;if(max(ee.x,ee.y)>.5)return texture2D(tC,p/L+.5);vec4 a=texture2D(tA,p/L+.5);if(nachher>.5){
  vec2 d=p-mitte;float r=length(d)/R,s=min(1.,pow(max(tau,0.)/1.13,.42));vec2 w=d/max(length(d),1e-4);vec4 b=texture2D(tB,p/L+.5);
  float front=max(0.,3.*(tau-1.45)),k=max(smoothstep(front,front-.55-.1*front,r),smoothstep(.75,1.9,tau)*step(r,1.7)*smoothstep(1.7,1.3,r)),m=smoothstep(1.1,mix(2.3,3.1,komplex),tau);
  vec4 o;float T=mix(.5,.42,komplex);if(r<s){o.z=grund+R*(.1*s-T*s*(1.-r*r/s/s));o.xy=w*2.*T*r/s;o.w=.5;}else{float e=exp(-(r-s)/.16);o=a;o.z=mix(a.z,grund,e*.6)+R*.1*s*e;o.xy=a.xy-w*.62*s*e;o.w=mix(a.w,.5,e);}
  vec4 i=mix(o,b,m);a=r<1.?i:mix(mix(a,o,(1.-k)*(1.-smoothstep(1.,1.5,r))),b,k);}
 return a;}`;
const SCHATTEN = { vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `precision highp float;varying vec2 v;uniform vec3 sonne;uniform float zelle,weit;${FELD}
void main(){vec2 p=(v-.5)*L;float h=max(feld(p).z,see(p));vec2 d=normalize(sonne.xz);float st=sonne.y/length(sonne.xz),t=zelle*1.1,o=1.;for(int i=0;i<44;i++){vec2 q=p+d*t;float u=h+t*st-max(feld(q).z,see(q));o=min(o,u/(t*.035+zelle*.12)*.5+.5);t*=1.0+weit;t+=zelle*.55;if(o<0.)break;}gl_FragColor=vec4(smoothstep(0.,1.,o));}` };
const V = `varying vec3 wp;varying vec2 pk;uniform vec2 fest;uniform float krumm;${FELD}
void main(){vec3 q=position;vec2 p=q.xz+fest;pk=p;vec2 ab=q.xz;q.y=max(feld(p).z,see(p))-dot(ab,ab)*krumm;q.xz=p;wp=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`;
const Fr = `precision highp float;varying vec3 wp;varying vec2 pk;uniform vec3 sonne,auge;uniform float zelle,hell,lavaGlut,zeit,glut,rand,lavaAlt,feinheit;uniform sampler2D tS;${FELD}
float z2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ra(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(z2(i),z2(i+vec2(1,0)),f.x),mix(z2(i+vec2(0,1)),z2(i+vec2(1,1)),f.x),f.y);}
// kleine Krater, feiner als die Karte
vec2 klein(vec2 p,float g,float dicht){vec2 s=vec2(0.),i=floor(p/g-.5);for(int a=0;a<=1;a++)for(int b=0;b<=1;b++){vec2 c=i+vec2(a,b);float h=z2(c+7.3);if(h>dicht)continue;float q=z2(c*1.7+3.1);vec2 m=(c+.25+.5*vec2(z2(c+1.9),z2(c+5.7)))*g;float r=g*(.07+.27*q*q*q);vec2 d=p-m;float u=length(d)/r;if(u<1.9)s+=d/max(length(d),1e-4)*(u<1.?u*.62:-.34*(1.-smoothstep(1.,1.9,u)));}return s;}
void main(){
 vec4 f=feld(pk);float se=see(pk),flut=smoothstep(-.02,.02,se-f.z);vec2 g=f.xy;float al=f.w;
 vec2 fein=(vec2(ra(pk/zelle*.9),ra(pk/zelle*.9+41.))-.5)*.16+(vec2(ra(pk/zelle*2.3+9.),ra(pk/zelle*2.3+71.))-.5)*.10+klein(pk,zelle*8.,.34)*.5+klein(pk+5.3,zelle*3.3,.42)*.45;
 g+=fein*feinheit*(1.-flut*.92);g=mix(g,fein*.12,flut);al=mix(al,lavaAlt,flut);al*=.94+.12*ra(pk/zelle*.35);
 vec3 n=normalize(vec3(-g.x,1.,-g.y)),v=normalize(auge-wp);float mu=dot(n,sonne),mv=max(dot(n,v),.04),s=texture2D(tS,pk/L+.5).r;mu=max(mu,0.)*smoothstep(-.02,.06,mu);
 float ph=dot(v,sonne);vec3 c=vec3(1.,.972,.935)*al*(hell*s*(1.55*mu/(mu+mv)+.32*mu)*(.92+.22*max(0.,ph))+.022);
 // Glut: geschmolzenes Gestein im frischen Krater, Lava im Becken
 if(glut>.001){vec2 d=pk-mitte;float r=length(d)/R,q=ra(pk/R*7.+3.)*.6+ra(pk/R*19.)*.4,w=glut*smoothstep(1.05,.1,r)*(.35+q)*1.5;c=mix(c,vec3(1.,.33,.06)*w*1.5+vec3(1.,.8,.3)*max(0.,w-.75)*2.2,clamp(w,0.,1.));}
 if(flut*lavaGlut>.001){vec2 q=pk/L.x*40.+vec2(ra(pk/L.x*13.+zeit*.07),ra(pk/L.x*13.+30.-zeit*.05))*1.6;float k=abs(ra(q)-.5)*2.,k2=abs(ra(q*2.3+4.)-.5)*2.,riss=pow(1.-min(k,k2*1.15),9.),ufer=smoothstep(.30,0.,se-f.z),w=clamp(lavaGlut*(.24+1.2*riss+ufer*.55+.25*ra(q*.45+zeit*.06))*1.25,0.,2.);vec3 l=vec3(1.,.27,.04)*w+vec3(1.,.75,.25)*max(0.,w-.72)*1.3;c=mix(c,l,flut*smoothstep(0.,.35,lavaGlut));c+=l*flut*.12*lavaGlut;}
 if(rand>.0){vec2 e=abs(pk)/L;float k=smoothstep(.5,.5-rand,max(e.x,e.y));c*=k;if(max(e.x,e.y)>.5)discard;}
 c=c/(1.+c*.35)*1.22;gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),1.);}`;
export class Boden {
  constructor(g, fein = 260) {
    this.g = g; const w = { value: null }; this.u = { tA: { value: null }, tB: { value: null }, tC: { value: null }, tS: w, L: { value: new THREE.Vector2(100, 100) }, mitte: { value: new THREE.Vector2() }, lavaO: { value: new THREE.Vector3(0, 0, 1e6) }, fest: { value: new THREE.Vector2() }, sonne: { value: new THREE.Vector3(0, 1, 0) }, auge: { value: new THREE.Vector3() } };
    for (const [k, v] of Object.entries({ R: 1, tau: 0, nachher: 0, grund: 0, lavaH: -99, komplex: 0, zelle: .2, weit: .05, hell: 1.15, krumm: 1 / 3474.8, lavaGlut: 0, zeit: 0, glut: 0, rand: 0, lavaAlt: .2, feinheit: 1 })) this.u[k] = { value: v };
    this.netz = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: V, fragmentShader: Fr, transparent: true })); this.netz.frustumCulled = false; this.fein = fein; this.form = '';
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.u, ...SCHATTEN, depthTest: false, depthWrite: false })); this.q.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.q); this.qk = new THREE.Camera(); this.ziel = {}; this.licht(-62, 20);
  }
  // Netz: in der Mitte fein, nach außen gröber. a, b halbe Breite und Tiefe in km
  lege(a, b, art = 'rund') {
    const s = [a, b, art].join(); if (s === this.form) return; this.form = s; const nx = art === 'rund' ? this.fein : 190, nz = art === 'rund' ? this.fein : 760, P = new Float32Array((nx + 1) * (nz + 1) * 3), I = new Uint32Array(nx * nz * 6), k = art === 'rund' ? t => t * (.32 + .68 * t * t) : t => t; let o = 0, q = 0;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { P[o++] = k(i / nx * 2 - 1) * a; P[o++] = 0; P[o++] = k(j / nz * 2 - 1) * b; } for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const m = j * (nx + 1) + i; I.set([m, m + nx + 1, m + 1, m + 1, m + nx + 1, m + nx + 2], q); q += 6; }
    const g = this.netz.geometry; g.dispose(); const n = this.netz.geometry = new THREE.BufferGeometry(); n.setAttribute('position', new THREE.BufferAttribute(P, 3)); n.setIndex(new THREE.BufferAttribute(I, 1));
  }
  licht(az, hoch) { const a = az * PI / 180, h = hoch * PI / 180; this.u.sonne.value.set(sin(a) * cos(h), sin(h), -cos(a) * cos(h)); }
  karte(r, fern = r, { lx = r.L, lz = r.L } = {}) { this.u.tA.value = r.tex; this.u.tC.value = fern.tex; this.u.L.value.set(lx, lz); this.u.zelle.value = lx / r.nx || lx / r.n; this.u.nachher.value = 0; }
  schatten(w = 1024, h = w) {      // Schattenkarte neu rechnen, nur wenn sich Boden oder Sonne ändern
    const s = w + 'x' + h; let z = this.ziel[s]; if (!z) { z = this.ziel[s] = new THREE.WebGLRenderTarget(w, h, { format: THREE.RedFormat, type: THREE.UnsignedByteType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); }
    const wdh = this.u.rand.value > 0 ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; if (z.texture.wrapS !== wdh) { z.texture.wrapS = z.texture.wrapT = wdh; z.texture.needsUpdate = true; } const g = this.g, alt = g.getRenderTarget(); this.u.tS.value = null; g.setRenderTarget(z); g.render(this.qs, this.qk); g.setRenderTarget(alt); this.u.tS.value = z.texture;
  }
}
