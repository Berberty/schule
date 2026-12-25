// Rauch und Feuer am Boden: eine vorab gerechnete Strömungssimulation (160 × 64 × 80 Zellen, 6,5 m Kantenlänge),
// gespeichert als Film. Jedes Filmbild enthält vier Felder (Dichte, Hitze, Sonnenschatten, Rußanteil), jedes in
// 40 Höhenschichten als Kacheln. Hier wird daraus eine 3D-Textur, die je Bildpunkt durchlaufen wird.
import * as THREE from 'three';

const NX = 160, NZ = 80, NS = 40, FW = 1280, FH = 1600;
export const FILM_T0 = -6.6, FILM_FPS = 15;

// Weltpunkt -> Koordinate in der 3D-Textur. Die Schichten liegen nach oben hin weiter auseinander.
export const VOLQ = `
vec3 volq(vec3 p){float Y=max(p.y+27.,0.);return vec3((p.x+520.)/1040.,(p.z+263.25)/520.,(sqrt(25.+.54*Y)-5.)/10.8);}
float volin(vec3 q){vec3 e=min(q,1.-q);return step(0.,min(e.x,min(e.y,e.z)));}`;

// Kachelbares Zellrauschen in drei Größen: daraus entstehen die blumenkohlartigen Ballen an der Oberfläche
function ballen(n = 64) {
  const d = new Uint8Array(n * n * n * 4);
  [4, 9, 18].forEach((c, kanal) => {
    const pt = new Float32Array(c * c * c * 3);
    let s = 1234 + kanal * 99;
    for (let i = 0; i < pt.length; i++) { s = (s * 16807) % 2147483647; pt[i] = s / 2147483647; }
    for (let z = 0, o = kanal; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, o += 4) {
      const X = x * c / n, Y = y * c / n, Z = z * c / n, a = X | 0, b = Y | 0, e = Z | 0;
      let m = 9;
      for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
        const q = 3 * (((a + i + c) % c) + c * (((b + j + c) % c) + c * ((e + k + c) % c)));
        const u = a + i + pt[q] - X, v = b + j + pt[q + 1] - Y, w = e + k + pt[q + 2] - Z, r = u * u + v * v + w * w;
        if (r < m) m = r;
      }
      d[o] = 255 * Math.max(0, 1 - Math.sqrt(m) * 1.05);
    }
  });
  const t = new THREE.Data3DTexture(d, n, n, n);
  t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

export class Rauch {
  constructor(ren) {
    this.ren = ren; this.any = false; this.k = -1; this.dirty = false; this.such = -1; this.seit = 0;
    this.knapp = false;      // solange am Zeitregler gezogen wird: nichts auf Vorrat entschlüsseln
    // Ein Filmbild liegt als Textur vor: entweder als Videobild (die Grafikkarte kopiert es) oder als reine Helligkeitswerte (ein Kanal)
    this.atlas = roh => {
      const t = roh ? new THREE.DataTexture(new Uint8Array(FW * FH), FW, FH, THREE.RedFormat, THREE.UnsignedByteType) : new THREE.Texture();
      if (!roh) t.format = THREE.RGBAFormat;
      t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false;
      t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.idx = -1;
      return t;
    };
    this.roh = false; this.lo = this.atlas(false); this.hi = this.atlas(false);
    // Das aktuelle Volumen; die Verkleinerungsstufen (Mipmaps) dienen als Grobsuche und für weiches Licht
    const C = this.C = new THREE.WebGL3DRenderTarget(NX, NZ, NS, {depthBuffer: false});
    C.texture.minFilter = THREE.LinearMipmapLinearFilter; C.texture.magFilter = THREE.LinearFilter; C.texture.generateMipmaps = false;
    this.noise = ballen();
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.szene = new THREE.Scene(); this.szene.add(this.quad);
    const lesen = `vec4 rd(sampler2D t,vec2 u){return vec4(texture2D(t,u).r,texture2D(t,u+vec2(0.,.25)).r,texture2D(t,u+vec2(0.,.5)).r,texture2D(t,u+vec2(0.,.75)).r);}`;
    // Zwei Filmbilder mischen und als eine Schicht ins Volumen schreiben
    this.mMisch = new THREE.ShaderMaterial({depthTest: false, depthWrite: false,
      uniforms: {a: {value: this.lo}, b: {value: this.hi}, s: {value: 0}, f: {value: 0}, cal: {value: new THREE.Vector2(0, 1)}},
      vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform sampler2D a,b;uniform float s,f;uniform vec2 cal;${lesen}
        void main(){vec2 u=(vec2(mod(s,8.),floor(s/8.))*vec2(${NX}.,${NZ}.)+gl_FragCoord.xy)/vec2(${FW}.,${FH}.);
        vec4 v=clamp((mix(rd(a,u),rd(b,u),f)-cal.x)*cal.y,0.,1.);v.r=max(0.,v.r-.014)/.986;gl_FragColor=v;}`});
    // Schwarz- und Weißwert des Films messen (Videos werden je nach Gerät leicht verschieden umgerechnet)
    this.mEich = new THREE.ShaderMaterial({depthTest: false, depthWrite: false, uniforms: {a: {value: this.hi}},
      vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform sampler2D a;void main(){vec2 u=vec2(1122.5/${FW}.,322.5/${FH}.);gl_FragColor=vec4(texture2D(a,gl_FragCoord.x<1.?u:u+vec2(0.,.5)).r);}`});
    this.rEich = new THREE.WebGLRenderTarget(2, 1, {depthBuffer: false});
    for (let s = 0; s < NS; s++) { ren.setRenderTarget(C, s); ren.clear(); }
    this.mips(); ren.setRenderTarget(null);
  }
  mips() {
    const gl = this.ren.getContext();
    this.ren.state.bindTexture(gl.TEXTURE_3D, this.ren.properties.get(this.C.texture).__webglTexture);
    gl.generateMipmap(gl.TEXTURE_3D);
    this.ren.state.unbindTexture();
  }
  // Die 40 Schichten werden in rohem WebGL geschrieben. Über three.js kostete das je Bild 40 volle Zeichenaufrufe
  // und damit mehrere Millisekunden Rechenzeit im Hauptprozess – auf Telefonen der größte einzelne Posten.
  rohProgramm() {
    const gl = this.ren.getContext(), sh = (art, q) => { const x = gl.createShader(art); gl.shaderSource(x, q); gl.compileShader(x); return x; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(float(gl_VertexID&1)*4.-1.,float(gl_VertexID>>1)*4.-1.,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;uniform sampler2D a,b;uniform float s,f;uniform vec2 cal;out vec4 o;
vec4 rd(sampler2D t,vec2 u){return vec4(texture(t,u).r,texture(t,u+vec2(0.,.25)).r,texture(t,u+vec2(0.,.5)).r,texture(t,u+vec2(0.,.75)).r);}
void main(){vec2 u=(vec2(mod(s,8.),floor(s/8.))*vec2(${NX}.,${NZ}.)+gl_FragCoord.xy)/vec2(${FW}.,${FH}.);
vec4 v=clamp((mix(rd(a,u),rd(b,u),f)-cal.x)*cal.y,0.,1.);v.r=max(0.,v.r-.014)/.986;o=v;}`));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('Rauch: rohes Programm', gl.getProgramInfoLog(p)); return null; }
    const u = {}; for (const n of ['a', 'b', 's', 'f', 'cal']) u[n] = gl.getUniformLocation(p, n);
    return {p, u, vao: gl.createVertexArray(), fbo: gl.createFramebuffer()};
  }
  // Mischt die beiden Filmbilder a und b (Anteil k) in alle Schichten des Volumens. Liefert false, wenn der schnelle Weg nicht geht.
  schichtenRoh(a, b, k) {
    if (this.R === undefined) this.R = this.rohProgramm();
    const R = this.R, ren = this.ren, gl = ren.getContext(), E = ren.properties;
    const ta = E.get(a).__webglTexture, tb = E.get(b).__webglTexture, tc = E.get(this.C.texture).__webglTexture;
    if (!R || !ta || !tb || !tc) return false;
    const cal = this.mMisch.uniforms.cal.value;
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.fbo); gl.viewport(0, 0, NX, NZ);
    for (const c of [gl.BLEND, gl.DEPTH_TEST, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.CULL_FACE]) gl.disable(c);
    gl.colorMask(true, true, true, true);
    gl.useProgram(R.p); gl.bindVertexArray(R.vao);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tb); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ta);
    gl.uniform1i(R.u.a, 0); gl.uniform1i(R.u.b, 1); gl.uniform1f(R.u.f, k); gl.uniform2f(R.u.cal, cal.x, cal.y);
    for (let s = 0; s < NS; s++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, tc, 0, s); gl.uniform1f(R.u.s, s); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.bindTexture(gl.TEXTURE_3D, tc); gl.generateMipmap(gl.TEXTURE_3D);
    ren.resetState();            // three.js seinen Zustand neu aufbauen lassen
    return true;
  }
  get tex() { return this.C.texture; }
  leer() { this.lo.idx = this.hi.idx = -1; this.any = false; this.k = -1; this.such = -1; }
  // Art der Atlas-Texturen wechseln (Videobild oder Helligkeitswerte). Die Eichung wird umgerechnet: Helligkeitswerte liegen
  // im Film zwischen 16 und 235 von 255, Videobilder rechnet der Browser auf 0 bis 255 um.
  art(roh, umrechnen = false) {
    if (roh === this.roh) return;
    this.lo.dispose(); this.hi.dispose();
    this.roh = roh; this.lo = this.atlas(roh); this.hi = this.atlas(roh); this.leer();
    if (umrechnen) { const c = this.mMisch.uniforms.cal.value, s = c.x, w = s + 1 / c.y, f = v => roh ? v * 219 / 255 + 16 / 255 : (v - 16 / 255) * 255 / 219; c.set(f(s), 1 / (f(w) - f(s))); }
  }
  laden(t, r) {
    const t0 = performance.now();
    if (!!r.bytes !== this.roh) { this.art(!!r.bytes, true); t = this.hi; }
    if (r.bytes) t.image = {data: r.bytes.subarray(0, FW * FH), width: FW, height: FH}; else t.image = r.img;
    t.needsUpdate = true; this.ren.initTexture(t); t.idx = r.idx; this.dirty = true;
    this.msFilm = Math.max(this.msFilm || 0, performance.now() - t0);
  }
  pass(m, ziel, schicht) { this.quad.material = m; this.ren.setRenderTarget(ziel, schicht); this.ren.render(this.szene, this.cam); }

  async eichen(film, weg = '') {
    let r = null;
    for (let i = 0; i < 400 && !(r = film.get(-1, 0)); i++) await new Promise(q => setTimeout(q, 15));
    if (!r) return false;
    this.laden(this.hi, r);
    // Wie lange hält das Hochladen eines Videobilds den Hauptprozess auf? Mehr als gut 2 ms heißt: Der Browser rechnet selbst um.
    if (film.kannRoh(r)) {
      let ms = 1e9;
      for (let i = 0; i < 2; i++) { const t0 = performance.now(); this.laden(this.hi, r); ms = Math.min(ms, performance.now() - t0); }
      this.msDirekt = ms;
      if (weg !== 'direkt' && (ms > 2.2 || weg === 'roh')) {
        film.rohAn(); r = null;
        for (let i = 0; i < 400 && !((r = film.get(-1, 0)) && r.bytes); i++) { if (r && !r.bytes && i > 60) break; r = null; await new Promise(q => setTimeout(q, 15)); }
        if (!r) return false;
        this.art(!!r.bytes); this.laden(this.hi, r);
      }
    }
    this.msFilm = 0;
    this.mEich.uniforms.a.value = this.hi;
    this.pass(this.mEich, this.rEich);
    const px = new Uint8Array(8);
    this.ren.readRenderTargetPixels(this.rEich, 0, 0, 2, 1, px);
    this.ren.setRenderTarget(null);
    const s = px[0] / 255, w = px[4] / 255;
    if (w - s > .6) this.mMisch.uniforms.cal.value.set(s, 1 / (w - s));
    this.leer();
    return true;
  }

  // Volumen auf die Zeit t (Sekunden relativ zum Abheben) bringen, vorwärts wie rückwärts. Liefert true, wenn der Stand genau zu t gehört.
  // Nach einem Sprung (Zeitregler) muss der Decoder das Bild erst suchen. Solange bleibt der letzte Rauch stehen, statt zu verschwinden.
  // Eine angefangene Suche läuft zu Ende, auch wenn der Finger schon weiter ist: So kommen beim Ziehen laufend neue Bilder an.
  update(t, film, zwang = false) {
    if (t < FILM_T0 - .02) { if (this.any || this.hi.idx >= 0 || this.such >= 0) this.leer(); return true; }
    const f = Math.min(film.n - 1, Math.max(0, (t - FILM_T0) * FILM_FPS)), soll = Math.ceil(f);
    const unten = this.lo.idx >= 0 ? this.lo.idx : this.hi.idx - 1;
    if (this.such < 0 && (this.hi.idx < 0 || f < unten - .01 || f > this.hi.idx + 12)) { this.such = Math.max(0, soll - 1); this.seit = performance.now(); }
    if (this.such >= 0) {
      const lang = performance.now() - this.seit > 1500;      // das gesuchte Bild fehlt: dann genügt eins davor
      const r = film.get(lang ? -1 : this.such - 1, this.such, true);
      if (r) { this.lo.idx = -1; this.laden(this.hi, r); this.such = -1; }
    } else if (this.hi.idx < soll) {
      const r = film.get(this.hi.idx, soll, this.knapp);
      if (r) { const x = this.lo; this.lo = this.hi; this.hi = x; this.laden(this.hi, r); }
    }
    if (this.hi.idx < 0) return false;
    const k = this.lo.idx < 0 ? 1 : Math.min(1, Math.max(0, (f - this.lo.idx) / (this.hi.idx - this.lo.idx)));
    if (zwang || this.dirty || (this.such < 0 && Math.abs(k - this.k) > .015)) {
      const u = this.mMisch.uniforms, a = this.lo.idx < 0 ? this.hi : this.lo;
      if (!this.schichtenRoh(a, this.hi, k)) {
        u.a.value = a; u.b.value = this.hi; u.f.value = k;
        for (let s = 0; s < NS; s++) { u.s.value = s; this.pass(this.mMisch, this.C, s); }
        this.mips();
        this.ren.setRenderTarget(null);
      }
      this.k = k; this.dirty = false; this.any = true;
    }
    return this.such < 0 && this.hi.idx >= f && f >= (this.lo.idx >= 0 ? this.lo.idx : this.hi.idx - 1) - .01;
  }
}

// Durchlaufen des Volumens. Ausgabe in zwei Lagen: vor und hinter der Rakete, damit der Abgasstrahl dazwischen passt.
export const MARSCH = `precision highp float;precision highp sampler3D;
varying vec2 u;
layout(location=0) out vec4 oN;
layout(location=1) out vec4 oF;
uniform sampler2D dp;uniform vec2 nf;
uniform vec3 cp,cr,cu,cf,sun,pp,pn,fogc,fp;
uniform sampler3D vol,bn;
uniform float zo,T,steps,jit,fi,aus,dr,fq;
${VOLQ}
const vec3 B0=vec3(-520.,-27.,-263.25),B1=vec3(520.,389.,256.75);
// Genäherte Strömung: entlang des Flammengrabens, weiter draußen radial und nach oben. Damit wandern die Ballen mit.
vec3 flow(vec3 p){float r=length(p.xz)+1.;vec2 d=mix(vec2(p.x>0.?1.:-1.,0.),p.xz/r,smoothstep(30.,170.,r));float sp=95./(1.+r/45.);
 return vec3(d.x*sp,(3.+8.*smoothstep(-22.,60.,p.y))*smoothstep(15.,90.,r+p.y),d.y*sp);}
float W(vec3 p,vec3 v,float tz){
 float a=fract(T/1.3),b=fract(a+.5),m=abs(2.*a-1.);
 vec3 q=p-v*(a-.5)*1.3,r=p-v*(b-.5)*1.3+31.7;q.y-=T*2.5;r.y-=T*2.5;
 float f=dot(mix(texture(bn,q/118.).rgb,texture(bn,r/118.).rgb,m),vec3(.52,.32,.16));
 if(tz<420.)f+=(mix(texture(bn,q/33.).g,texture(bn,r/33.).g,m)-.42)*.30*(1.-tz/420.);
 if(tz<90.)f+=(mix(texture(bn,q/9.).g,texture(bn,r/9.).g,m)-.42)*.18*(1.-tz/90.);
 return (f-.43)*inversesqrt(m*m+(1.-m)*(1.-m))+.43;}
// Die grobe Dichte der Simulation wird vom Rauschen angefressen: gewölbte Ballen. Der Rand ist breit und weich, und um die Ballen
// liegt ein dünner Schleier, damit die Wolke in den Raum ausklingt statt wie ausgeschnitten zu wirken.
float dens(float e,float w){float k=smoothstep(0.,.17,e-.095-(1.-w)*.46*smoothstep(.0,.3,e));return max(k*k*(1.6-.6*k),.085*smoothstep(.035,.26,e)*(.4+.6*w));}
void main(){
 float z=texture2D(dp,u).r;z=nf.x*nf.y/(nf.y-z*(nf.y-nf.x));
 vec3 ray=cf+cr*(u.x*2.-1.)+cu*(u.y*2.-1.);float ln=length(ray);vec3 rd=ray/ln+1e-6;
 vec3 a=(B0-cp)/rd,b=(B1-cp)/rd,mn=min(a,b),mx=max(a,b);
 float t0=max(max(mn.x,mn.y),max(mn.z,0.)),t1=min(min(mx.x,mx.y),min(mx.z,z*ln));
 oN=vec4(0.);oF=vec4(0.);if(t1<=t0)return;
 float den=dot(rd,pn),ts=dot(pp-cp,pn)/(abs(den)<1e-4?1e-4:den);if(ts<0.)ts=1e6;
 vec2 fc=mod(floor(gl_FragCoord.xy),2.);float j=fract(fc.x*.5+fc.y*.75-fc.x*fc.y+jit);   // 2x2-Muster: der Filter beim Auflegen mittelt es genau weg
 vec3 aN=vec3(0.),aF=vec3(0.);float trN=1.,trF=1.,mN=0.,mF=0.,mu=dot(rd,sun),ph=.86+.5*pow(max(mu,0.),5.);
 float t=t0,ds=clamp(t*zo*.014+1.2,2.,9.);t+=ds*j;vec3 drift=vec3(-2.8,1.2,2.8)*dr;
 for(float i=0.;i<steps;i++){
  if(t>t1||trN<.012||trF<.012)break;
  ds=clamp(t*zo*.014+1.2,2.,9.);
  vec3 p=cp+rd*t,c=volq(p-drift);
  vec4 gc=textureLod(vol,c,3.);
  if(gc.r<.004){t+=max(ds,22.);continue;}
  float lod=clamp(log2(ds*.22),0.,2.);
  vec4 g=textureLod(vol,c,lod);
  if(g.r<.035){t+=ds*1.7;continue;}
  float w=W(p,flow(p),t*zo),d=dens(g.r,w);
  if(d>.004){
   vec3 eg=min(c,1.-c);d*=smoothstep(0.,.045,min(eg.x,eg.y))*smoothstep(1.5,14.,t)*aus*mix(.6,1.,smoothstep(.15,.5,g.r));
   // Sonne: der grobe Schatten kommt aus der Simulation, die Feinheit aus einer zweiten Probe zur Sonne hin
   float d2=dens(textureLod(vol,volq(p-drift+sun*max(7.,ds*1.4)),lod).r,w);
   float so=g.b*exp(-1.5*d2)*mix(1.,1.2,1.-d2)*ph;
   float cr_=smoothstep(.28,.72,w);                       // Furchen zwischen den Ballen bleiben dunkel
   float ao=exp(-2.6*gc.r);
   vec3 alb=mix(vec3(.90,.875,.835),vec3(.115,.09,.07),g.a*.92);
   vec3 L=so*vec3(3.35,2.85,2.3)*(.60+.58*cr_)+(.14+.86*ao)*(.40+.72*cr_)*vec3(.40,.49,.66)+vec3(.20,.17,.12)*(.25+.75*g.b);
   // Feuerschein: weichgezeichnete Hitze aus dem Volumen und das Licht des Abgasstrahls
   float df=length(p-fp);L+=gc.g*gc.g*(.3+.9*cr_)*vec3(60.,16.,2.6)+fi/(1.+df*df/1100.)*vec3(1.,.30,.06)*(.3+.7*cr_);
   vec3 col=alb*L;
   // Über dem Deck und nahe der Rakete zeichnet feuer.js das Feuer selbst, die groben Zellen des Volumens gäben dort nur einen Block
   float nah=smoothstep(-6.,0.,p.y)*(1.-smoothstep(22.,36.,length(p.xz)));
   float h=smoothstep(.34,.86,g.g*(.5+1.25*w))*(1.-nah);
   col=mix(col,col*.3,h)+mix(vec3(1.,.13,.012),vec3(1.,.42,.09),h)*h*h*26.;
   float al=1.-exp(-d*ds*.30);
   if(t<ts){aN+=trN*al*col;mN+=trN*al*t;trN*=1.-al;}else{aF+=trF*al*col;mF+=trF*al*t;trF*=1.-al;}
  }
  t+=ds;
 }
 float A=1.-trN,m=mN/max(A,1e-4);oN=vec4(mix(aN,fogc*A,1.-exp(-m*m*fq)),A);
 A=1.-trF;m=mF/max(A,1e-4);oF=vec4(mix(aF,fogc*A,1.-exp(-m*m*fq)),A);
}`;
