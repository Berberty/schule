// Bilder in Echtzeit (three.js): Galaxie im Fernrohr, Wolke der gemessenen Galaxien, Sternhaufen M 92. Alle Galaxien sind gerechnet, keine Fotos.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner } from './buehne.js';
import * as P from './physik.js';
const { sin, cos, min, max, PI, exp, random, sqrt } = Math, G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z);
const zufall = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const RAUSCH = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;
const SCHEIBE = `precision highp float;varying vec2 u;uniform float saat,arme,wind,balken,alt;${RAUSCH}
void main(){vec2 p=u*2.-1.;float r=length(p)+1e-4;vec2 w=p+.09*vec2(fbm(p*3.+saat)-.5,fbm(p*3.+saat+7.)-.5);float R=length(w)+1e-4,a=atan(w.y,w.x);
 float ph=arme*(a+log(R+.05)*wind)+saat,arm=pow(.5+.5*cos(ph),2.2),innen=smoothstep(balken*.5,balken*.5+.22,R);arm=mix(.45,arm,innen);
 float fl=fbm(p*9.+saat*3.),kl=pow(fbm(p*22.+saat),2.6)*5.;float disc=exp(-r*3.1)*smoothstep(1.,.55,r);
 float staub=pow(.5+.5*cos(ph+1.15),5.)*innen*smoothstep(.95,.2,r)*(.35+1.2*fbm(p*14.+saat*5.));staub+=.55*smoothstep(.56,.75,fbm(p*7.+saat*9.))*innen;
 vec3 gelb=vec3(1.,.80,.54),blau=vec3(.56,.72,1.);vec3 c=gelb*disc*(.62+.5*fl)*1.15+mix(blau,gelb,alt)*disc*arm*(.45+1.5*kl)*2.3*smoothstep(.06,.3,r);
 vec2 q=p*46.+saat;vec2 z=floor(q);float hz=h2(z),kn=smoothstep(.5,.05,length(fract(q)-.5+.3*(vec2(h2(z+3.),h2(z+5.))-.5)));c+=vec3(1.,.36,.46)*kn*step(.90,hz)*arm*disc*5.*(1.-alt)*innen;c+=vec3(.75,.85,1.)*kn*step(hz,.10)*arm*disc*4.*innen;
 c*=1.-.72*clamp(staub,0.,1.);float ba=exp(-pow(p.y/.055,2.))*exp(-pow(p.x/(balken*.62+.001),4.))*step(.01,balken);c+=gelb*ba*.75;
 c+=gelb*exp(-r*r*70.)*.8;c=1.-exp(-c*1.45);gl_FragColor=vec4(c,1.);}`;
const VOLL = `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`, UV = `varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;

const GRUND = new T.Color('#0b0806');
export class Szene {
  constructor(cv) {
    cv.getContext('webgl2', { alpha: true, antialias: true, stencil: true, powerPreference: 'high-performance' });      // mit Schablone für das Fenster, zeichner() bekommt dieselbe Grafik
    const r = this.r = zeichner(cv); r.autoClear = false; r.shadowMap.autoUpdate = false;
    this.k = new T.PerspectiveCamera(30, 1, .1, 200); this.blickArt = 'galaxie'; this.nr = 0; this.aufleuchten = 0; this.lampe = 0; this.dreh = 0; this.kipp = .32; this.t = 0; this.spur = 1; this.sort = 0; this.f = null; this.ofen = [];
    this.fern(); this.galaxien(); this.wolke(); this.haufen(); this.fenster();
  }
  // ---------- Fenster: Kreis oder Tafel mit runden Ecken. Eine Schablone hält den Inhalt darin, davor liegt der dunkle Rand des Okulars ----------
  fenster() {
    const U = this.mu = { f: { value: new T.Vector4(0, 0, 1, 1) }, r: { value: 0 }, c: { value: new T.Color() }, v: { value: 0 } }, q = new T.PlaneGeometry(2, 2), bau = (o, mat) => { const s = new T.Scene(), m = new T.Mesh(q, new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: VOLL, ...o })); m.frustumCulled = false; Object.assign(m.material, mat); s.add(m); return s; };
    this.maske = bau({ fragmentShader: `uniform vec4 f;uniform float r;uniform vec3 c;void main(){vec2 p=abs(gl_FragCoord.xy-f.xy)-f.zw+r;if(length(max(p,0.))+min(max(p.x,p.y),0.)-r>1.)discard;gl_FragColor=vec4(c,1.);}` }, { stencilWrite: true, stencilRef: 1, stencilFunc: T.AlwaysStencilFunc, stencilZPass: T.ReplaceStencilOp });
    this.glas = bau({ transparent: true, fragmentShader: `uniform vec4 f;uniform float v;void main(){float r=length((gl_FragCoord.xy-f.xy)/f.zw);gl_FragColor=vec4(0.,0.,0.,v*(.12*smoothstep(.45,.85,r)+.75*smoothstep(.80,1.02,r)));}` }, {}); for (const s of [this.himmel, this.sg, this.sw, this.sh, this.glas]) s.traverse(o => { if (o.material) Object.assign(o.material, { stencilWrite: true, stencilRef: 1, stencilFunc: T.EqualStencilFunc }); });
  }
  /** Kopie eines Bilds für das Startbild (andere Szene, ohne Schablone). */
  kopie(o) { const k = o.clone(); k.traverse(m => { if (!m.material) return; const a = m.material, b = m.material = new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: a.depthTest, side: a.side, blending: a.blending, vertexShader: a.vertexShader, fragmentShader: a.fragmentShader, uniforms: {} }); for (const n in a.uniforms) b.uniforms[n] = { value: a.uniforms[n].value }; }); return k; }
  // ---------- Galaxien rechnen: einmal in ein Bild, dann nur noch zeigen ----------
  rechne(o, px) {
    const z = new T.WebGLRenderTarget(px, px, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, depthBuffer: false }), s = new T.Scene(), m = new T.ShaderMaterial({ vertexShader: VOLL, fragmentShader: SCHEIBE, uniforms: Object.fromEntries(Object.entries({ saat: 1, arme: 2, wind: 3.2, balken: 0, alt: .1, ...o }).map(([k, v]) => [k, { value: v }])) });
    s.add(new T.Mesh(new T.PlaneGeometry(2, 2), m)); z.texture.anisotropy = 4; this.back(z, s, this.k); return z.texture;
  }
  /** In ein Bild rechnen und merken, damit es nach verlorener Grafik noch einmal geht. */
  back(z, s, k) { const f = () => { this.r.setRenderTarget(z); this.r.render(s, k); this.r.setRenderTarget(null); }; f(); this.ofen.push(f); }
  neu() { for (const f of this.ofen) f(); }
  fern() {                                                            // Hintergrund: ferne Galaxien und ein paar Vordergrundsterne
    const s = this.himmel = new T.Scene(), z = zufall(11), n = 420, p = [], c = [], g = []; for (let i = 0; i < n; i++) { p.push((z() * 2 - 1) * 15, (z() * 2 - 1) * 22, -14 - z() * 4); const w = z(), h = z() ** 3 * .75 + .16; c.push(...(w < .5 ? [1, .78, .56] : w < .8 ? [.72, .82, 1] : [1, .95, .9]).map(x => x * h)); g.push(z() < .12 ? 3 + z() * 6 : 1.2 + z() * 1.8); }
    const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3)); b.setAttribute('c', new T.Float32BufferAttribute(c, 3)); b.setAttribute('g', new T.Float32BufferAttribute(g, 1));
    this.sternMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { px: { value: 1 }, hell: { value: 1 } }, vertexShader: `attribute vec3 c;attribute float g;uniform float px;varying vec3 f;varying vec2 e;void main(){f=c;e=vec2(fract(position.x*7.3)*3.14,.35+.65*fract(position.y*3.7));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=g*px*1.6;}`, fragmentShader: `uniform float hell;varying vec3 f;varying vec2 e;void main(){vec2 q=gl_PointCoord*2.-1.;q=mat2(cos(e.x),sin(e.x),-sin(e.x),cos(e.x))*q;q.y/=e.y;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(f*hell*exp(-r*3.2),1.);}` });
    s.add(new T.Points(b, this.sternMat));
  }
  galaxien() {
    const s = this.sg = new T.Scene(); this.gal = [];
    const ART = [{ saat: 2.1, arme: 2, wind: 3.1, balken: .3, alt: .05, r: 2.4, rot: [-52 * G, 0, 28 * G], ort: [-.45, .5], sn: [.42, .34] }, { saat: 8.4, arme: 2, wind: 2.5, balken: .0, alt: .28, r: 1.32, rot: [-48 * G, 0, -40 * G], ort: [-.45, .7], sn: [-.46, .18] }];
    for (const a of ART) {
      const t = this.rechne(a, 1024), g = new T.Group(), m = new T.Mesh(new T.PlaneGeometry(2 * a.r, 2 * a.r), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { b: { value: t }, h: { value: 1 } }, vertexShader: UV, fragmentShader: `varying vec2 u;uniform sampler2D b;uniform float h;void main(){gl_FragColor=vec4(texture2D(b,u).rgb*h,1.);}` }));
      m.rotation.set(...a.rot, 'ZXY'); g.add(m); const k = new T.Mesh(new T.PlaneGeometry(2 * a.r, 2 * a.r), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: UV, fragmentShader: `varying vec2 u;void main(){vec2 p=(u*2.-1.)*vec2(1.,1.25);float r=length(p);gl_FragColor=vec4(vec3(1.,.84,.60)*(.85*exp(-r*r*90.)+.55*exp(-r*11.)*smoothstep(1.,.3,r)),1.);}` })); g.add(k);
      g.position.set(a.ort[0], a.ort[1], 0); s.add(g); g.updateMatrixWorld(true); const o = m.localToWorld(V(a.sn[0] * a.r, a.sn[1] * a.r, 0)); this.gal.push({ g, m, ort: o, a });
    }
    // Supernova und Vergleichslampe: gleiche Darstellung, nur die Lichtmenge zählt
    const stern = () => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, uniforms: { l: { value: 1 } }, vertexShader: UV, fragmentShader: `varying vec2 u;uniform float l;void main(){vec2 p=(u*2.-1.)*2.6;float r=length(p),g=sqrt(l);float k=smoothstep(.13*g+.035,.05*g,r)*1.5+.55*l*exp(-r*r*16./(l+.12))+.10*l*exp(-r*2.6)*smoothstep(2.6,.8,r);float s=exp(-abs(p.x)*26.)*exp(-abs(p.y)*2.6/g)+exp(-abs(p.y)*26.)*exp(-abs(p.x)*2.6/g);k+=s*.5*g*smoothstep(2.6,.6,r);vec3 c=mix(vec3(.62,.78,1.),vec3(1.),clamp(k*.7,0.,1.));gl_FragColor=vec4(c*k,1.);}` })); m.scale.setScalar(4.6); m.renderOrder = 5; s.add(m); return m; };
    this.sn = stern(); this.vergleich = stern(); this.vergleich.position.set(1.4, -1.5, .2);
  }
  // ---------- Wolke: jede gemessene Galaxie an ihrem Ort am Himmel, Entfernung maßstäblich ----------
  wolke() {
    const s = this.sw = new T.Scene(), n = P.WOLKE.length, z = zufall(5), px = 128, K = 4, at = new T.WebGLRenderTarget(px * K, px, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, depthBuffer: false }), o = new T.OrthographicCamera(0, K, 1, 0, -1, 1), as = new T.Scene();
    [0, 1].forEach(i => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ vertexShader: UV, fragmentShader: `varying vec2 u;uniform sampler2D b;void main(){gl_FragColor=vec4(texture2D(b,u).rgb*1.5,1.);}`, uniforms: { b: { value: this.gal[i].m.material.uniforms.b.value } } })); m.position.set(i + .5, .5, 0); as.add(m); });
    [[1, .8, .56, 5.5], [1, .74, .5, 8]].forEach((c, i) => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ vertexShader: UV, fragmentShader: `varying vec2 u;void main(){float r=length(u*2.-1.);gl_FragColor=vec4(vec3(${c.slice(0, 3).map(x => x.toFixed(2))})*(exp(-r*${c[3].toFixed(1)})*1.3)*smoothstep(1.,.6,r),1.);}` })); m.position.set(i + 2.5, .5, 0); as.add(m); });
    this.back(at, as, o);
    const g = new T.InstancedBufferGeometry(), e = new T.PlaneGeometry(1, 1); g.index = e.index; g.attributes.position = e.attributes.position; g.attributes.uv = e.attributes.uv; const ri = [], d = [], ti = [], w = [];
    P.WOLKE.forEach((a, i) => { const ra = a[3] * G, de = a[4] * G; ri.push(cos(de) * cos(ra), sin(de), -cos(de) * sin(ra)); d.push(a[1] / 200); ti.push(P.ZEITEN[i]); w.push(z() < .62 ? (z() * 2 | 0) : 2 + (z() * 2 | 0), z() * 6.28, .3 + .7 * z(), .8 + .5 * z()); });
    const att = (q) => { q.setAttribute('ri', new T.InstancedBufferAttribute(new Float32Array(ri), 3)); q.setAttribute('d', new T.InstancedBufferAttribute(new Float32Array(d), 1)); q.setAttribute('ti', new T.InstancedBufferAttribute(new Float32Array(ti), 1)); }; att(g); g.setAttribute('w', new T.InstancedBufferAttribute(new Float32Array(w), 4)); g.instanceCount = n;
    const U = this.wu = { t: { value: 0 }, b: { value: at.texture }, gr: { value: .3 }, nebel: { value: 0 }, sp: { value: 1 }, vz: { value: 25 } };
    const VS = `attribute vec3 ri;attribute float d,ti;attribute vec4 w;uniform float t,gr,vz;varying vec2 u;varying float k,h;varying vec3 ton;void main(){vec4 o=modelViewMatrix*vec4(ri*d*(1.-t/ti),1.);vec2 q=position.xy*vec2(1.,w.x<1.5?w.z:.75+.25*w.z);q=mat2(cos(w.y),sin(w.y),-sin(w.y),cos(w.y))*q;o.xy+=q*gr*w.w;u=uv;k=w.x;ton=mix(vec3(1.12,.9,.7),vec3(.74,.92,1.2),fract(w.y*5.3));h=(.62+.38*w.z)*clamp(1.+(o.z+vz)*.05,.4,1.35);gl_Position=projectionMatrix*o;}`;
    // Galaxien überdecken sich, ohne sich aufzuhellen (hellerer Wert gewinnt); erst ganz am Ende kommt ein Schimmer dazu
    const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, uniforms: U, vertexShader: VS, fragmentShader: `uniform sampler2D b;uniform float nebel;varying vec2 u;varying float k,h;varying vec3 ton;void main(){vec3 c=texture2D(b,vec2((k+.02+u.x*.96)/4.,u.y)).rgb;gl_FragColor=vec4(c*ton*h*(1.-.25*nebel),1.);}` })); m.frustumCulled = false; s.add(m);
    const sch = this.schimmer = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, uniforms: U, vertexShader: VS, fragmentShader: `uniform float nebel;varying vec2 u;void main(){float r=length(u*2.-1.);gl_FragColor=vec4(vec3(1.,.70,.40)*.014*nebel*exp(-r*r*4.)*smoothstep(1.,.7,r),1.);}` })); sch.frustumCulled = false; sch.renderOrder = 1; s.add(sch);
    const l = new T.InstancedBufferGeometry(); l.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 1, 0, 0], 3)); att(l); l.instanceCount = n; const L = new T.LineSegments(l, new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, uniforms: U, vertexShader: `attribute vec3 ri;attribute float d,ti;uniform float t;varying float k;void main(){k=position.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(ri*d*mix(1.-t/ti,1.,k),1.);}`, fragmentShader: `uniform float sp;varying float k;void main(){gl_FragColor=vec4(vec3(.36,.55,1.)*.38*sp*(1.-k),1.);}` })); L.frustumCulled = false; L.renderOrder = -1; s.add(L);
    const wir = this.wir = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, vertexShader: UV, fragmentShader: `varying vec2 u;void main(){float r=length(u*2.-1.);gl_FragColor=vec4(vec3(1.,.8,.25)*(smoothstep(.09,.0,abs(r-.72))*.9+exp(-r*r*40.)),1.);}` })); wir.renderOrder = 6; s.add(wir);
  }
  // ---------- M 92: jeder Punkt ein gemessener Stern; Lage am Himmel oder im Diagramm ----------
  haufen() {
    const s = this.sh = new T.Scene(), d = P.sterne(), n = d.n, a = new Float32Array(n * 4), z = new Float32Array(n * 2), r = zufall(9); for (let i = 0; i < n; i++) { a.set([d.x[i], d.y[i], d.m[i], d.f[i]], 4 * i); z[2 * i] = r(); z[2 * i + 1] = i < d.sauber ? 1 : 0; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('a', new T.BufferAttribute(a, 4)); g.setAttribute('z', new T.BufferAttribute(z, 2));
    const U = this.hu = { sort: { value: 0 }, himmel: { value: new T.Vector4(0, 0, 1, 1) }, dia: { value: new T.Vector4(-1, -1, 1, 1) }, ach: { value: new T.Vector4(.3, .95, 21.4, 16.9) }, px: { value: 1 }, hell: { value: 1 } };
    const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, uniforms: U, vertexShader: `attribute vec4 a;attribute vec2 z;uniform float sort,px,hell;uniform vec4 himmel,dia,ach;varying vec3 f;varying float h;
vec3 farbe(float c){vec3 a1=vec3(.55,.72,1.),b1=vec3(1.,.97,.92),c1=vec3(1.,.74,.42),d1=vec3(1.,.42,.22);return c<.46?mix(a1,b1,smoothstep(.34,.47,c)):c<.68?mix(b1,c1,smoothstep(.47,.68,c)):mix(c1,d1,smoothstep(.68,1.,c));}
void main(){float k=smoothstep(0.,1.,clamp(sort*1.9-z.x*.9,0.,1.));vec2 p=himmel.xy+a.xy*himmel.zw,q=vec2(mix(dia.x,dia.z,(a.w-ach.x)/(ach.y-ach.x)),mix(dia.y,dia.w,(a.z-ach.z)/(ach.w-ach.z)));vec2 o=mix(p,q,k);float L=pow(10.,-.4*(a.z-17.6));f=farbe(a.w);float gs=1.5+3.4*sqrt(sqrt(L))*sqrt(L)/(.4+sqrt(L))*1.5;
gl_PointSize=px*mix(gs,1.9,k);h=mix(min(1.2,.30+.9*sqrt(L))*hell,.72,k)*(z.y>.5?1.:1.-smoothstep(.0,.35,sort));if(q.x<dia.x||q.x>dia.z||q.y<dia.y||q.y>dia.w)h*=1.-k;gl_Position=vec4(o,0.,1.);}`, fragmentShader: `varying vec3 f;varying float h;void main(){float r=length(gl_PointCoord*2.-1.);if(r>1.)discard;gl_FragColor=vec4(f*h*exp(-r*r*2.4),1.);}` })); m.frustumCulled = false; s.add(m);
  }
  // ---------- Größe und Zeichnen ----------
  groesse(w, h) { this.w = w; this.h = h; this.pr = min(2, devicePixelRatio || 1); this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); }
  leere() { const r = this.r; r.setScissorTest(false); r.setViewport(0, 0, this.w, this.h); r.setClearColor(GRUND, 1); r.clear(); }     // Grund jedes Mal neu: nach verlorener Grafik ist er sonst schwarz
  /** Kamera für das Blickfeld b (Punkte von oben links); b.frei: nur dieser obere Teil ist nicht vom Bedienfeld verdeckt. */
  kamera(f) { const k = this.k; k.aspect = f.w / f.h; k.clearViewOffset(); const fr = f.frei || f.h, br = f.breit || f.w, sicht = br / fr; if (f.frei || f.breit) k.setViewOffset(f.w, f.h, (f.w - br) / 2, (f.h - fr) / 2 - (f.oben || 0) / 2, f.w, f.h); if (this.blickArt === 'wolke') { const q = this.fernW ?? 1, d = max(sicht < 1 ? 26 : 19, (sicht < 1 ? 20.5 : 27) / sicht) * q * f.h / fr; k.fov = 34; k.near = .05; k.far = 400; k.position.set(d * cos(this.kipp) * sin(this.dreh), d * sin(this.kipp), d * cos(this.kipp) * cos(this.dreh)); k.lookAt(0, 0, 0); } else if (this.nah) { const o = this.gal[this.nr].g.position; k.fov = 30; k.position.set(o.x, o.y, 7.6); k.lookAt(o.x, o.y, 0); } else { k.fov = 30; k.position.set(0, 0, 3.05 / Math.tan(15 * G) / min(1, k.aspect * 1.02)); k.lookAt(0, 0, 0); } k.updateProjectionMatrix(); k.updateMatrixWorld(); }
  /** f: Fenster {x, y, w, h, r}, b: Blickfeld, in das das Bild gerechnet wird, rund: 1 im Okular, 0 auf der Tafel, grund: Farbe dahinter */
  male(f, b, rund, grund) {
    if (f.w < 4 || f.h < 4 || b.w < 4 || b.h < 4) return; this.f = b; const r = this.r, a = this.blickArt, p = this.pr, U = this.mu; r.setScissorTest(false); r.setViewport(0, 0, this.w, this.h); r.clearDepth(); U.f.value.set((f.x + f.w / 2) * p, (this.h - f.y - f.h / 2) * p, f.w / 2 * p, f.h / 2 * p); U.r.value = f.r * p; U.v.value = rund; U.c.value.setRGB(...grund); r.render(this.maske, this.k); if (a === 'leer') return;
    this.kamera(b); r.setViewport(b.x, this.h - b.y - b.h, b.w, b.h); this.sternMat.uniforms.px.value = p;
    if (a === 'galaxie') { this.sternMat.uniforms.hell.value = 1; r.render(this.himmel, this.k); this.gal.forEach((g, i) => { g.g.visible = i === this.nr; }); const g = this.gal[this.nr], L = this.licht ?? 1; this.sn.position.copy(g.ort); this.sn.position.z += .1; this.sn.visible = this.aufleuchten > .002; this.sn.material.uniforms.l.value = max(.001, L * this.aufleuchten); this.vergleich.visible = this.lampe > 0; this.vergleich.material.uniforms.l.value = max(.004, this.lampe); r.render(this.sg, this.k); }
    if (a === 'wolke') { const U = this.wu, t = this.t; U.t.value = t; U.gr.value = .82 * (this.fernW ?? 1) ** .9; U.nebel.value = T.MathUtils.smoothstep(t, 11.6, 12.9); U.sp.value = this.spur * min(1, t / 2) * (1 - .75 * U.nebel.value); this.wir.quaternion.copy(this.k.quaternion); U.vz.value = this.k.position.length(); this.wir.scale.setScalar(.95 * (this.fernW ?? 1)); this.wir.visible = t < 11; r.render(this.sw, this.k); }
    if (a === 'haufen') { const U = this.hu, s = b.w / b.h, g = 1.02; U.himmel.value.set(0, 0, s < 1 ? g / s : g, s < 1 ? g : g * s); U.px.value = p * min(2, max(1, min(b.w, b.h * 1.6) / 420)); U.hell.value = min(1, max(.5, b.w / 640)); U.sort.value = this.sort; r.render(this.sh, this.k); }
    if (rund > .01) { r.setViewport(0, 0, this.w, this.h); r.render(this.glas, this.k); }
  }
  /** Diagrammfläche d für M 92 (Fensterpunkte) und Achsenbereiche setzen; f: Blickfeld, das gerade gilt. */
  diagramm(d, ach, f) { const n = (x, y) => [(x - f.x) / f.w * 2 - 1, 1 - (y - f.y) / f.h * 2], [x0, y0] = n(d.x, d.y + d.h), [x1, y1] = n(d.x + d.w, d.y); this.hu.dia.value.set(x0, y0, x1, y1); this.hu.ach.value.set(...ach); }
  punkt(v, f = this.f) { const p = v.clone().project(this.k); return [f.x + (p.x + 1) / 2 * f.w, f.y + (1 - p.y) / 2 * f.h]; }
}
