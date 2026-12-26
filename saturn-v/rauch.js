// Rauch und Feuer am Boden: eine vorab gerechnete Strömungssimulation (320 × 104 × 160 Zellen, 3,25 m Kantenlänge, sim/fluid.c),
// gespeichert als Film. Jedes Filmbild enthält untereinander: Dichte (40 Höhenschichten), Hitze (die untersten zehn), Sonnenlicht,
// Rußanteil und Geschwindigkeit. Hier werden daraus drei 3D-Texturen, die je Bildpunkt durchlaufen werden.
// Die feinen Schlieren liefert ein zweites Volumen mit echter Verwirbelung (sim/wirbel.py), das mit der Strömung mitwandert.
import * as THREE from 'three';
import {FEUER} from './feuer.js';

const FW = 1280, FH = 1600;
// Ausdehnung in Metern: x und z wie in der Simulation, Höhe der Schichtgrenze m: Y = SA·m + SB·m² über dem Grund (-27 m)
const LX = 1040, LZ = 520, NS = 40, SA = 3.8, SB = .116;
const D = {x: 256, z: 128, s: 40}, V = {x: 128, z: 64, s: 20}, G = {x: 64, z: 32, s: 10};      // Dichte+Hitze · grobes Volumen · Geschwindigkeit
export const FILM_T0 = -6.6, FILM_FPS = 15, VMAX = 160;

// Abstimmung an echten Startfilmen, allein aus der Zeit t: x = Trübung (der erste Ausstoß ist sofort undurchsichtig, die große Wolke nach
// dem Turm am mächtigsten), y = Rußanteil (braun ist nur die vorderste Front in der ersten Sekunde),
// z = offene Flammen im Rauch (nach dem Abheben bleibt nur noch ihr Schein), w = Rußanteil des Rauchs am Turm nach dem Abheben
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const ausklang = t => 1 - .8 * ss(22, 70, t);      // nach dem Ende des Films wird die Wolke dünner, ihr Schatten und ihr Schein mit
export const rauchStand = (t, v) => v.set(1 + 1.8 * (1 - ss(-4.4, -2.2, t)) + 1.2 * ss(5, 13, t), 1 - .82 * ss(-4.8, -3.4, t), 1 - .93 * ss(.5, 4, t), .34 * ss(1, 4, t));

const fl = x => { const q = String(x); return /[.e]/.test(q) ? q : q + '.'; };
// Weltpunkt -> Koordinate in den 3D-Texturen. Die Schichten liegen nach oben hin weiter auseinander.
export const VOLQ = `
vec3 volq(vec3 p){float Y=max(p.y+27.,0.);return vec3((p.x+${fl(LX / 2)})/${fl(LX)},(p.z+${fl(LZ / 2)})/${fl(LZ)},(sqrt(${fl(+(SA * SA).toFixed(4))}+${fl(4 * SB)}*Y)-${fl(SA)})/${fl(+(2 * SB * NS).toFixed(4))});}
float volin(vec3 q){vec3 e=min(q,1.-q);return step(0.,min(e.x,min(e.y,e.z)));}`;

// Licht aus dem Rauchkasten (g = Feuerschein, b = Sonne) für eine Stelle p. Wer außerhalb steht, kann trotzdem im Schatten der Wolke liegen:
// Dann zählt, was dort ankommt, wo der Strahl zur Sonne in den Kasten eintritt. So endet der Schatten nicht an der Wand des Kastens. s = Richtung zur Sonne
export const VOLICHT = `vec4 volicht(vec3 p,vec3 s){if(vk.x<.5)return vec4(0.,0.,1.,0.);vec3 q=volq(p);if(volin(q)>.5)return textureLod(vol,q,.5);
 vec3 a=(vec3(-520.,-27.,-260.)-p)/s,b=(vec3(520.,310.,260.)-p)/s,m=min(a,b),n=max(a,b);float t0=max(m.x,max(m.y,m.z)),t1=min(n.x,min(n.y,n.z));if(t0<0.||t1<t0+4.)return vec4(0.,0.,1.,0.);
 return vec4(0.,0.,textureLod(vol,volq(p+s*(t0+2.)),.5).b,0.);}`;

// Verwirbelung: 96³ Punkte, in alle Richtungen kachelbar, drei unabhängige Felder; als Bild mit 12 × 8 Schichten gespeichert.
// Der vierte Kanal ist das erste Feld, ein Stück (9 von 118 m) zur Sonne hin verschoben: Der Unterschied der beiden zeigt, ob eine
// Schliere im Licht liegt oder von der nächsten beschattet wird, ohne dass dafür noch einmal gelesen werden muss.
export function wirbel(bild, sonne) {
  const n = 96, c = document.createElement('canvas'); c.width = 12 * n; c.height = 8 * n;
  const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(bild, 0, 0);
  const q = x.getImageData(0, 0, c.width, c.height).data, d = new Uint8Array(n * n * n * 4);
  for (let z = 0, o = 0; z < n; z++) for (let y = 0; y < n; y++) {
    const a = (((z / 12 | 0) * n + y) * c.width + (z % 12) * n) * 4;
    d.set(q.subarray(a, a + n * 4), o); o += n * 4;
  }
  const [ax, ay, az] = sonne.map(v => Math.round(v * 9 / 118 * n));
  for (let z = 0, o = 3; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, o += 4) d[o] = d[4 * ((x + ax + n) % n + n * ((y + ay + n) % n + n * ((z + az + n) % n)))];
  const t = new THREE.Data3DTexture(d, n, n, n);
  t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = THREE.LinearMipmapNearestFilter; t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

// Bausteine der Programme, die ein Filmbild in die 3D-Texturen umsortieren
const KOPF = `#version 300 es
precision highp float;precision highp sampler3D;uniform sampler2D a,b;uniform sampler3D gv;uniform float s,k,dt,aus;uniform vec2 cal;out vec4 o;
const vec2 F=vec2(${FW}.,${FH}.);
// Kachel (spalten je Reihe n, Größe g, ab Zeile z0) an der Stelle q in Bildpunkten, ohne in die Nachbarkachel zu greifen
vec2 ka(float i,float n,vec2 g,float z0,vec2 q){float r=floor((i+.5)/n);return (vec2(i-n*r,r)*g+vec2(0.,z0)+clamp(q,vec2(.5),g-.5))/F;}
float A(vec2 u){return clamp((texture(a,u).r-cal.x)*cal.y,0.,1.);}
float B(vec2 u){return clamp((texture(b,u).r-cal.x)*cal.y,0.,1.);}
float M(vec2 u){return mix(A(u),B(u),k);}`;
const TEILE = {
  // Geschwindigkeit: Vorzeichen und Wurzel, 0,5 heißt Ruhe
  g: `void main(){vec2 q=gl_FragCoord.xy,g=vec2(${G.x}.,${G.z}.);o=vec4(M(ka(s,20.,g,1536.,q)),M(ka(s+10.,20.,g,1536.,q)),M(ka(s+20.,20.,g,1536.,q)),1.);}`,
  // Dichte und Hitze: Zwischen zwei Filmbildern wandert der Rauch mit der Strömung weiter, statt nur überzublenden
  d: `void main(){vec2 q=gl_FragCoord.xy,g=vec2(${D.x}.,${D.z}.);vec3 v=textureLod(gv,vec3(q/g,(s+.5)/${NS}.),0.).xyz*2.-1.;v*=abs(v)*${fl(VMAX)};
   vec2 w=clamp(v.xz*dt/${fl(LX / D.x)},-9.,9.),qa=q-w*k,qb=q+w*(1.-k);
   float r=mix(A(ka(s,5.,g,0.,qa)),B(ka(s,5.,g,0.,qb)),k),h=s<9.5?mix(A(ka(s,5.,g,1024.,qa)),B(ka(s,5.,g,1024.,qb)),k)*(1.-smoothstep(7.,10.,s)):0.;
   o=vec4(max(0.,r-.016)/.984,max(0.,h-.02)/.98,0.,1.);}`,
  // Grobes Volumen: Hitze (g), Sonnenlicht im Rauch (b), Rußanteil (a); auch für das Licht auf Rampe, Rakete und Eis
  v: `void main(){vec2 q=gl_FragCoord.xy,g=vec2(${V.x}.,${V.z}.),G=vec2(${D.x}.,${D.z}.);float t=2.*s;
   float h=s<4.5?.5*(M(ka(t,5.,G,1024.,q*2.))+M(ka(t+1.,5.,G,1024.,q*2.)))*(1.-smoothstep(3.5,5.,s)):0.;
   o=vec4(0.,h*aus,mix(1.,M(ka(s,10.,g,1280.,q)),aus),M(ka(s,10.,g,1408.,q)));}`
};

export class Rauch {
  constructor(ren) {
    this.ren = ren; this.aus = 1; this.any = false; this.k = -1; this.dirty = false; this.such = -1; this.seit = 0;
    this.knapp = false;      // solange am Zeitregler gezogen wird: nichts auf Vorrat entschlüsseln
    this.cal = [0, 1];       // Schwarzwert des Films und Kehrwert der Spanne bis Weiß
    // Ein Filmbild liegt als Textur vor: entweder als Videobild (die Grafikkarte kopiert es) oder als reine Helligkeitswerte (ein Kanal)
    this.atlas = roh => {
      const t = roh ? new THREE.DataTexture(new Uint8Array(FW * FH), FW, FH, THREE.RedFormat, THREE.UnsignedByteType) : new THREE.Texture();
      if (!roh) t.format = THREE.RGBAFormat;
      t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false;
      t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.idx = -1;
      return t;
    };
    this.roh = false; this.lo = this.atlas(false); this.hi = this.atlas(false);
    // Die drei Volumen; die Verkleinerungsstufen (Mipmaps) dienen als Grobsuche und für weiches Licht
    const ziel = (m, format, stufen) => {
      const C = new THREE.WebGL3DRenderTarget(m.x, m.z, m.s, {depthBuffer: false});
      C.texture.format = format;      // three.js übergeht das Format im Aufruf
      C.texture.minFilter = stufen ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; C.texture.magFilter = THREE.LinearFilter; C.texture.generateMipmaps = false;
      C.stufen = stufen; C.m = m; this.anlegen(C);
      return C;
    };
    this.C = {g: ziel(G, THREE.RGBAFormat, false), d: ziel(D, THREE.RGFormat, true), v: ziel(V, THREE.RGBAFormat, true)};
    ren.setRenderTarget(null);
    // Nimmt das Gerät der Seite die Grafik weg und gibt sie zurück (Telefon, Wechsel der App), wird alles neu angelegt
    ren.domElement.addEventListener('webglcontextrestored', () => { this.R = undefined; for (const C of Object.values(this.C)) this.anlegen(C); ren.setRenderTarget(null); this.leer(); });
  }
  // Speicher anlegen und leeren; tiefere Verkleinerungsstufen als die dritte liest niemand
  anlegen(C) {
    const ren = this.ren, gl = ren.getContext();
    for (let s = 0; s < C.m.s; s++) { ren.setRenderTarget(C, s); ren.clear(); }
    if (!C.stufen) return;
    ren.state.bindTexture(gl.TEXTURE_3D, ren.properties.get(C.texture).__webglTexture);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAX_LEVEL, 3); gl.generateMipmap(gl.TEXTURE_3D); ren.state.unbindTexture();
  }
  // Die Schichten werden in rohem WebGL geschrieben. Über three.js kostete das je Bild 70 volle Zeichenaufrufe
  // und damit mehrere Millisekunden Rechenzeit im Hauptprozess – auf Telefonen der größte einzelne Posten.
  programme() {
    const gl = this.ren.getContext(), sh = (art, q) => { const x = gl.createShader(art); gl.shaderSource(x, q); gl.compileShader(x); return x; };
    const vs = sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(float(gl_VertexID&1)*4.-1.,float(gl_VertexID>>1)*4.-1.,0.,1.);}'), R = {vao: gl.createVertexArray(), fbo: gl.createFramebuffer(), p: {}};
    for (const n of ['g', 'd', 'v']) {
      const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, KOPF + TEILE[n])); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('Rauch: Programm ' + n, gl.getProgramInfoLog(p)); return null; }
      const u = {}; for (const m of ['a', 'b', 'gv', 's', 'k', 'dt', 'aus', 'cal']) u[m] = gl.getUniformLocation(p, m);
      R.p[n] = {p, u};
    }
    return R;
  }
  // Mischt die beiden Filmbilder a und b (Anteil k, Abstand dt Sekunden) in alle Schichten der drei Volumen
  schichten(a, b, k, dt) {
    if (this.R === undefined) this.R = this.programme();
    const R = this.R, ren = this.ren, gl = ren.getContext(), tx = t => ren.properties.get(t).__webglTexture;
    if (!R || !tx(a) || !tx(b) || Object.values(this.C).some(C => !tx(C.texture))) return false;
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.fbo);
    for (const c of [gl.BLEND, gl.DEPTH_TEST, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.CULL_FACE]) gl.disable(c);
    gl.colorMask(true, true, true, true); gl.bindVertexArray(R.vao);
    for (const n of ['g', 'd', 'v']) {
      const {p, u} = R.p[n], C = this.C[n], tc = tx(C.texture);
      gl.useProgram(p); gl.viewport(0, 0, C.m.x, C.m.z);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_3D, n === 'd' ? tx(this.C.g.texture) : null);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tx(b)); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx(a));
      gl.uniform1i(u.a, 0); gl.uniform1i(u.b, 1); gl.uniform1i(u.gv, 2); gl.uniform1f(u.k, k); gl.uniform1f(u.dt, dt); gl.uniform1f(u.aus, this.aus); gl.uniform2f(u.cal, this.cal[0], this.cal[1]);
      for (let s = 0; s < C.m.s; s++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, tc, 0, s); gl.uniform1f(u.s, s); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      if (C.stufen) { gl.bindTexture(gl.TEXTURE_3D, tc); gl.generateMipmap(gl.TEXTURE_3D); }
    }
    ren.resetState();            // three.js seinen Zustand neu aufbauen lassen
    return true;
  }
  get tex() { return this.C.v.texture; }
  // Felder für das Durchlaufen (siehe MARSCH); bn kommt nach dem Laden dazu
  get felder() { return {dv: {value: this.C.d.texture}, vol: {value: this.C.v.texture}, gv: {value: this.C.g.texture}, bn: {value: null}}; }
  leer() { this.lo.idx = this.hi.idx = -1; this.any = false; this.k = -1; this.such = -1; }
  // Art der Atlas-Texturen wechseln (Videobild oder Helligkeitswerte). Die Eichung wird umgerechnet: Helligkeitswerte liegen
  // im Film zwischen 16 und 235 von 255, Videobilder rechnet der Browser auf 0 bis 255 um.
  art(roh, umrechnen = false) {
    if (roh === this.roh) return;
    this.lo.dispose(); this.hi.dispose();
    this.roh = roh; this.lo = this.atlas(roh); this.hi = this.atlas(roh); this.leer();
    if (umrechnen) { const [s, c] = this.cal, w = s + 1 / c, f = v => roh ? v * 219 / 255 + 16 / 255 : (v - 16 / 255) * 255 / 219; this.cal = [f(s), 1 / (f(w) - f(s))]; }
  }
  laden(t, r) {
    const t0 = performance.now();
    if (!!r.bytes !== this.roh) { this.art(!!r.bytes, true); t = this.hi; }
    if (r.bytes) t.image = {data: r.bytes.subarray(0, FW * FH), width: FW, height: FH}; else t.image = r.img;
    t.needsUpdate = true; this.ren.initTexture(t); t.idx = r.idx; this.dirty = true;
    this.msFilm = Math.max(this.msFilm || 0, performance.now() - t0);
  }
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
    // Schwarz- und Weißwert des Films messen (Videos werden je nach Gerät leicht verschieden umgerechnet)
    const ren = this.ren, z = new THREE.WebGLRenderTarget(2, 1, {depthBuffer: false}), szene = new THREE.Scene();
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({depthTest: false, depthWrite: false, uniforms: {a: {value: this.hi}},
      vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform sampler2D a;void main(){gl_FragColor=vec4(texture2D(a,vec2(gl_FragCoord.x<1.?800.5/${FW}.:1120.5/${FW}.,1584.5/${FH}.)).r);}`}));
    q.frustumCulled = false; szene.add(q); ren.setRenderTarget(z); ren.render(szene, new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1));
    const px = new Uint8Array(8);
    ren.readRenderTargetPixels(z, 0, 0, 2, 1, px);
    ren.setRenderTarget(null); q.material.dispose(); q.geometry.dispose(); z.dispose();
    const s = px[0] / 255, w = px[4] / 255;
    if (w - s > .6) this.cal = [s, 1 / (w - s)];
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
    const steht = f === this.fAlt, weit = this.lo.idx >= 0 && this.hi.idx - this.lo.idx > 2;      // weit: zwischen den beiden Bildern fehlen welche
    this.fAlt = f;
    if (this.such < 0 && (this.hi.idx < 0 || f < unten - .01 || f > this.hi.idx + 12 || (steht && weit && this.hi.idx >= soll))) { this.such = Math.max(0, soll - 1); this.seit = performance.now(); }
    if (this.such >= 0) {
      const lang = performance.now() - this.seit > 1500;      // das gesuchte Bild fehlt: dann genügt eins davor
      const r = film.get(lang ? -1 : this.such - 1, this.such, true);
      if (r) { this.lo.idx = -1; this.laden(this.hi, r); this.such = -1; }
    } else if (this.hi.idx < soll) {
      const r = film.get(this.hi.idx, soll, this.knapp);
      if (r) { const x = this.lo; this.lo = this.hi; this.hi = x; this.laden(this.hi, r); }
    }
    if (this.hi.idx < 0) return false;
    const aus = ausklang(t); if (Math.abs(aus - this.aus) > .02 || (aus === 1 && this.aus < 1)) { this.aus = aus; this.dirty = true; }
    const k = this.lo.idx < 0 ? 1 : Math.min(1, Math.max(0, (f - this.lo.idx) / (this.hi.idx - this.lo.idx)));
    if (zwang || this.dirty || (this.such < 0 && Math.abs(k - this.k) > (this.traege ? .04 : .015))) {
      const a = this.lo.idx < 0 ? this.hi : this.lo;
      if (!this.schichten(a, this.hi, k, (this.hi.idx - a.idx) / FILM_FPS)) return false;
      this.k = k; this.dirty = false; this.any = true;
    }
    return this.such < 0 && !(this.lo.idx >= 0 && this.hi.idx - this.lo.idx > 2) && this.hi.idx >= f && f >= (this.lo.idx >= 0 ? this.lo.idx : this.hi.idx - 1) - .01;
  }
}

// Durchlaufen des Volumens. Ausgabe in zwei Lagen: vor und hinter der Rakete, damit der Abgasstrahl dazwischen passt.
// Der Rauch hat nirgends eine Oberfläche: Die Trübung folgt der gerechneten Dichte, die nach außen in einen langen, dünnen Schleier
// ausläuft. Die Verwirbelung verschiebt den Ort (das zieht Fäden) und verstärkt oder schwächt die Dichte, am dünnen Rand am stärksten.
export const MARSCH = `precision highp float;precision highp sampler3D;
varying vec2 u;
layout(location=0) out vec4 oN;
layout(location=1) out vec4 oF;
uniform sampler2D dp;uniform vec2 nf;
uniform vec3 cp,cr,cu,cf,sun,pp,pn,fogc;uniform vec4 st0;
uniform sampler3D dv,vol,gv,bn;
uniform float zo,T,steps,jit,aus,dr,fq;
${VOLQ}
const vec3 B0=vec3(-520.,-27.,-260.),B1=vec3(520.,310.,260.);
const float S0=.15,P=1.3;      // Trübung je Meter bei voller Dichte; Umlaufzeit der mitwandernden Verwirbelung
${FEUER}
// Im Kern ist der Rauch dicht und gut gezeichnet, nach außen läuft er dünn und gleichmäßig aus
float kern(float r){float E=r*r;return E*(1.+2.6*smoothstep(.03,.40,E));}
float dichte(vec3 q,float l){return kern(textureLod(dv,q,l).r);}
// Drehung um die Sonnenrichtung: Die feineren Muster liegen schräg zum groben, so wiederholt sich nirgends etwas im Gleichtakt,
// und der zur Sonne verschobene Kanal stimmt trotzdem
mat3 dreh(float w){float c=cos(w),s=sin(w);vec3 a=sun;return mat3(c)+(1.-c)*mat3(a*a.x,a*a.y,a*a.z)+s*mat3(0.,a.z,-a.y,-a.z,0.,a.x,a.y,-a.x,0.);}
void main(){
 float z=texture2D(dp,u).r;z=nf.x*nf.y/(nf.y-z*(nf.y-nf.x));
 vec3 ray=cf+cr*(u.x*2.-1.)+cu*(u.y*2.-1.);float ln=length(ray);vec3 rd=ray/ln+1e-6;
 vec3 drift=vec3(-2.8,1.2,2.8)*dr;      // nach dem Ende des Films verweht die Wolke; ihr Kasten zieht mit
 vec3 a=(B0+vec3(drift.x,0.,drift.z)-cp)/rd,b=(B1+drift-cp)/rd,mn=min(a,b),mx=max(a,b);
 float t0=max(max(mn.x,mn.y),max(mn.z,0.)),t1=min(min(mx.x,mx.y),min(mx.z,z*ln));
 oN=vec4(0.);oF=vec4(0.);if(t1<=t0)return;
 float den=dot(rd,pn),ts=dot(pp-cp,pn)/(abs(den)<1e-4?1e-4:den);if(ts<0.)ts=1e6;
 vec2 fc=mod(floor(gl_FragCoord.xy),2.);float j=fract(fc.x*.5+fc.y*.75-fc.x*fc.y+jit);   // 2x2-Muster: der Filter beim Auflegen mittelt es genau weg
 // Verwirbelung in zwei Phasen, die gegeneinander überblenden: Sie wandert mit der Strömung, ohne sich mit der Zeit zu verzerren
 float f1=fract(T/P),f2=fract(f1+.5),m=abs(2.*f1-1.),nm=inversesqrt(m*m+(1.-m)*(1.-m));
 vec3 o1=vec3(floor(T/P)*.37,0.,0.),o2=vec3(.31+floor(T/P+.5)*.37,.53,.17);
 mat3 M2=dreh(1.9)*3.71,M3=dreh(4.3)*13.3;
 vec3 aN=vec3(0.),aF=vec3(0.);float trN=1.,trF=1.,mN=0.,mF=0.,mu=dot(rd,sun),ph=.80+.55*pow(max(mu,0.),4.)+.25*mu*mu;
 float t=t0,ds=max(clamp(t*zo*.014+1.2,2.,9.),.25*(t1-t0)/steps);t+=ds*j;
 for(float i=0.;i<steps;i++){
  float tr=trN*trF;if(t>t1||tr<.015)break;
  ds=max(clamp(t*zo*.020+1.2,2.5,12.)*(2.2-1.2*tr),.25*(t1-t)/(steps-i));      // hinter dichtem Rauch gröber; reichen die Schritte sonst nicht bis ans Ende, werden sie länger
  vec3 p=cp+rd*t,q=p-drift,c=volq(q);
  vec2 gc=textureLod(dv,c,3.).rg;
  if(gc.r<mix(.02,.004,smoothstep(.2,1.,st0.y))){t+=max(ds,18.);continue;}      // leere Luft; der allererste Rauch ist noch klein und darf nicht übersehen werden
  vec3 v=textureLod(gv,c,0.).xyz*2.-1.;v*=abs(v)*160.;v.y+=2.5;
  float ln_=log2(max(1.,t*zo*.0011*2.));
  vec3 q1=(p-v*(f1-.5)*P)/118.+o1,q2=(p-v*(f2-.5)*P)/118.+o2;
  vec4 n=(mix(textureLod(bn,q1,ln_),textureLod(bn,q2,ln_),m)-.5)*nm;
  // Ort verschieben: Aus der glatten Rechnung werden Schlieren und Fäden
  vec3 c2=volq(q+n.yzx*vec3(34.,26.,34.));
  float lod=clamp(log2(ds*.25),0.,2.);vec2 g=textureLod(dv,c2,lod).rg;float E=g.r*g.r;
  if(E<.0006){t+=ds*2.;continue;}
  vec2 fein=(mix(textureLod(bn,M2*q1+n.zxy*.3,ln_+1.9).ra,textureLod(bn,M2*q2+n.zxy*.3,ln_+1.9).ra,m)-.5)*nm*.6*(1.-smoothstep(250.,900.,t*zo)),ww=n.xw+fein;
  if(t*zo<150.&&tr>.3){vec3 q4=n.yzx*.8;ww+=(mix(textureLod(bn,M3*q1+q4,ln_+3.7).ra,textureLod(bn,M3*q2+q4,ln_+3.7).ra,m)-.5)*nm*.4*(1.-smoothstep(60.,150.,t*zo));}
  float w=ww.x;
  float rand_=1.-smoothstep(.0,.30,E);                       // 1 am dünnen Rand, 0 im dichten Kern
  float k=mix(2.8,5.5,rand_),d=kern(g.r)*exp(k*w-k*k*.022)*st0.x;
  // Zum Rand des Kastens läuft die Wolke aus: breit, rund und verwirbelt, nach oben schmäler. Sonst sähe man von oben ein Rechteck und von der Seite eine Wand
  vec3 eg=min(c,1.-c);d*=smoothstep(0.,.05,min(eg.x,eg.y))*(1.-smoothstep(70.,165.,length(max(150.+140.*c.z-eg.xy*vec2(1040.,520.),0.))+n.x*110.+52.*sin(q.x*.0121+.7)+38.*sin(q.x*.0273+q.y*.02+2.)))*(1.-smoothstep(.76,1.,c.z+n.y*.25))*smoothstep(1.5,14.,t)*aus;
  // Licht: grobe Schatten aus der Rechnung; zur Sonne hin eine Probe mit derselben Verwirbelung für die Zeichnung im Rauch
  vec4 gv_=textureLod(vol,c2,0.);
  float d2=d<.05?d:dichte(volq(q+n.yzx*vec3(34.,26.,34.)+sun*9.),lod)*exp(k*ww.y-k*k*.022);
  float so=gv_.b*(.90*exp(-d2*S0*22.)+.10)*1.12*ph;
  float ao=exp(-2.4*gc.r*gc.r)*(.50+.50*exp(-d*S0*14.));
  // Weißer Dampf, ockerbrauner Rauch mit Staub vom Deck, dunkler Ruß: je nach Rußanteil gleitend
  float ru=gv_.a*max(st0.y,st0.w*(1.-smoothstep(25.,75.,length(p.xz))));
  vec3 alb=mix(mix(vec3(.91,.90,.88),vec3(.62,.49,.36),smoothstep(.04,.48,ru)),vec3(.13,.095,.07),smoothstep(.45,1.,ru));
  vec3 L=so*vec3(2.62,2.46,2.18)+(.30+.70*ao)*vec3(.28,.34,.42)+vec3(.19,.17,.14)*(.25+.75*gv_.b);
  // Über dem Deck und nahe der Rakete zeichnet feuer.js das Feuer; das Volumen leuchtet dort nicht selbst
  float hd=1.-smoothstep(-6.,0.,p.y)*(1.-smoothstep(22.,36.,length(p.xz)));
  L+=gc.g*gc.g*(.4+.6*ao)*(.35+.65*hd)*vec3(34.,15.,4.6)+feuerlicht(p)*vec3(.62,.90,1.55);
  vec3 col=alb*L;
  float h=hd*smoothstep(.40,.98,g.g*(.8+1.4*w));h*=st0.z;col=col*(1.-.7*h)+glut(h);
  float st=ds*mix(3.,1.,smoothstep(0.,.10,d)),ta=d*min(st,t1-t)*S0,vo=clamp((ts-t)/st,0.,1.);      // im dünnen Schleier größere Schritte; der letzte endet genau an der Fläche dahinter
  // Ein Schritt über die Trennfläche hinweg zählt anteilig zu beiden Lagen, sonst entstehen Streifen vor der Rußfahne
  float al=1.-exp(-ta*vo);aN+=trN*al*col;mN+=trN*al*t;trN*=1.-al;al=1.-exp(-ta*(1.-vo));aF+=trF*al*col;mF+=trF*al*t;trF*=1.-al;
  t+=st;
 }
 float A=1.-trN,mt=mN/max(A,1e-4);oN=vec4(mix(aN,fogc*A,1.-exp(-mt*mt*fq)),A);
 A=1.-trF;mt=mF/max(A,1e-4);oF=vec4(mix(aF,fogc*A,1.-exp(-mt*mt*fq)),A);
}`;
