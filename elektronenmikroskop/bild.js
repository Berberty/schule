// Das Bild des Mikroskops: Licht, Durchstrahlen, Abrastern und die Welle am Virus. Eine Fläche, ein Programm auf der Grafikkarte.
import * as T from '../saturn-v/lib/three.module.min.js';
export const WEIT = 3072, NAH = 360, HELD = [-527.2, 647.9];
const FRAG = `precision highp float; varying vec2 vU; uniform sampler2D tem, nah, licht, rem; uniform int art; uniform vec2 gr, mitte; uniform float mass, blur, dreh, dosis, zeile, hell, zeit, lam, rund, fein, remBreit, rb;
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float rausch(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float stoff(vec2 p,float w){float a=textureLod(tem,p/${WEIT.toFixed(1)}+.5,log2(max(w/1.5,1.))).r;vec2 q=(p-vec2(${HELD.join(',')}))/${NAH.toFixed(1)};float d=max(abs(q.x),abs(q.y));if(d<.5)a=mix(a,textureLod(nah,q+.5,log2(max(w/.5,1.))).r,smoothstep(.5,.44,d)*smoothstep(3.,1.5,w));return a;}
float scharf(vec2 p){float w=max(mass/fein,.2);if(blur<w)return stoff(p,w);float s=0.,g=0.;for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),b=float(i)*2.39996;s+=stoff(p+blur*r*vec2(cos(b),sin(b)),max(w,blur*.42));g+=1.;}return s/g;}
vec2 cmul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}
vec2 feld(vec2 p){float k=6.28318/lam,b=k*40.*40./2.;float y=-p.y;vec2 z=vec2(p.x*p.x+y*y-b*b,-2.*y*b);float m=length(z);vec2 R=vec2(sqrt(max(0.,(m+z.x)*.5)),0.);R.y=sqrt(max(0.,(m-z.x)*.5))*(z.y<0.?-1.:1.);
 float e=exp(-k*(R.y+b));vec2 s=e*vec2(cos(k*R.x),sin(k*R.x));float d=max(dot(R,R),1.);s=cmul(s,vec2(R.x,-R.y)/d);s=cmul(s,vec2(0.,-b));return vec2(cos(k*y),sin(k*y))-s;}      // ebene Welle minus das, was das Virus wegnimmt (exakte Lösung mit komplexem Quellpunkt)
float sechs(vec2 p){p=abs(p);return max(p.x-38.,max(dot(p,vec2(.5,.866))-45.,p.y-52.));}
vec3 wellenfarbe(){vec3 g=vec3(.36,1.,.42),v=vec3(.62,.42,1.),u=vec3(.55,.72,1.);return mix(u,mix(v,g,smoothstep(405.,500.,lam)),smoothstep(250.,400.,lam));}
void main(){vec2 px=(vU-.5)*gr,ecke=abs(px)-gr*.5+rund;float maske=clamp(.5-(length(max(ecke,0.))+min(max(ecke.x,ecke.y),0.)-rund)*fein,0.,1.);if(maske<=0.)discard;vec3 c=vec3(0.);float st=h2(floor(px*fein)+.5);
 float cd=cos(dreh),sd=sin(dreh);vec2 p=mitte+mat2(cd,sd,-sd,cd)*px*mass;
 if(art==0){float l=texture2D(licht,p/${WEIT.toFixed(1)}+.5).r;c=vec3(.90,.97,.78)*(.20+.72*l)+(st-.5)*.022;float v=length(px/gr);c*=1.-.35*v*v;}
 else if(art==1){float b=scharf(p),pn=mass/fein;float k=(rausch(p/1.3)-.5)*.16*smoothstep(2.2,.6,pn)+(rausch(p/3.1+7.)-.5)*.12*smoothstep(5.,1.2,pn);b*=1.+k*smoothstep(8.,1.,blur);
  if(dosis<200.){vec2 z=floor(px*fein/max(1.,floor(fein*1.2+.3)));float q=b*dosis,u=h2(z+3.7),t=exp(-q),s=t,n=0.;if(q<14.){for(int i=1;i<30;i++){if(u<s)break;n+=1.;t*=q/float(i);s+=t;}}else{float g=sqrt(-2.*log(max(u,1e-4)))*cos(6.28318*h2(z+91.3));n=max(0.,q+sqrt(q)*g);}b=n/max(dosis,2.4);}
  else b+=(st-.5)*.05;c=vec3(smoothstep(-.02,1.04,b));}
 else if(art==2){vec2 t=px/gr.x*vec2(rb)+.5;t.y=px.y/gr.x*rb+.5;float b=texture2D(rem,t).r;b+=(st-.5)*.075;float y=1.-vU.y;float an=step(y,zeile);float pz=max(1./gr.y,.004);c=vec3(b)*an;if(zeile<.999){c+=vec3(.25,.75,1.)*smoothstep(pz*1.6,0.,abs(y-zeile))*.55;c+=vec3(.03,.045,.09)*(1.-an);}}
 else{float un=.5-vU.y;vec2 q=px*mass+vec2(0.,-gr.y*mass*.10);float yS=-.34*gr.y;vec3 f=wellenfarbe();if(px.y>yS){vec2 u=feld(q);float w=u.x*cos(zeit)+u.y*sin(zeit);w=.5+.5*w;c=f*(.05+.80*w*w);float s=sechs(q);c=mix(c,vec3(.93,.95,1.),smoothstep(1.2*mass,-.2*mass,abs(s)-1.6*mass));if(s<0.)c=vec3(.16,.17,.24)+.10*smoothstep(-40.,0.,s);}
  else if(px.y>yS-3.)c=vec3(.02);else{vec2 u=feld(vec2(q.x,-235.));float I=dot(u,u);c=mix(vec3(1.),f,.35)*clamp(I*.62,0.,1.);}}
 gl_FragColor=vec4(pow(clamp(c*hell,0.,1.),vec3(1.)),maske);}`;
export class Bild {
  constructor() {
    this.s = new T.Scene(); this.k = new T.OrthographicCamera(-.5, .5, .5, -.5, 0, 2); this.k.position.z = 1;
    const leer = new T.DataTexture(new Uint8Array([190, 190, 190, 255]), 1, 1); leer.needsUpdate = true;
    this.u = Object.fromEntries(Object.entries({ tem: leer, nah: leer, licht: leer, rem: leer, art: 1, gr: new T.Vector2(1, 1), mitte: new T.Vector2(), mass: 5, blur: 0, dreh: 0, dosis: 999, zeile: 1, hell: 1, zeit: 0, lam: 550, rund: 14, fein: 1, remBreit: 1, rb: 1 }).map(([n, v]) => [n, { value: v }]));
    this.s.add(new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: FRAG })));
  }
  async lade(namen) {
    const L = new T.TextureLoader(); this.karte = null;
    await Promise.all(Object.entries(namen).map(async ([n, a]) => { const t = await L.loadAsync(a); t.colorSpace = T.NoColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; this.u[n].value = t; if (n === 'nah') { const c = document.createElement('canvas'), g = 240; c.width = c.height = g; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(t.image, 0, 0, g, g); const d = x.getImageData(0, 0, g, g).data; this.karte = new Float32Array(g * g); for (let i = 0; i < g * g; i++) this.karte[i] = d[i * 4] / 255; } }));
  }
  durch(x, y) { const g = 240, i = Math.floor((x / NAH + .5) * g), j = Math.floor((.5 - y / NAH) * g); return i < 0 || j < 0 || i >= g || j >= g ? .74 : this.karte[j * g + i]; }      // wie viele Elektronen kommen an dieser Stelle durch (nm um das Virus)
  male(r, k, w, h, d) { const u = this.u; u.gr.value.set(k.w, k.h); u.fein.value = d; r.setViewport(k.x, h - k.y - k.h, k.w, k.h); r.setScissor(k.x, h - k.y - k.h, k.w, k.h); r.setScissorTest(true); r.render(this.s, this.k); r.setScissorTest(false); r.setViewport(0, 0, w, h); }
}
