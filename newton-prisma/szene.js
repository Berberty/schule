// Newtons Zimmer als Rundbild, Gerät als freigestelltes Bild vom selben Standpunkt; Licht, Prismen und Schirm in Echtzeit davor.
import * as T from '../saturn-v/lib/three.module.min.js';
import * as P from './physik.js';
const G = Math.PI / 180, { sin, cos, tan, atan, atan2, hypot, min, max, abs, PI, exp, sqrt } = Math;
export const V = (x, y, z) => new T.Vector3(x, z, -y);            // Raummaße (x rechts, y nach vorn, z hoch) in three.js
const AUGE = V(0, 0, 1.62);
// Maße wie in raum/geraet.py und raum/raum.py
export const YS = 2.90, PX = -1.58, PZ = 1.30, LX = -1.926, LZ = 1.6115, STEIG = .07545, BRETT1 = -1.44, BRETT2 = BRETT1 + 3.658, P2X = BRETT2 + .13, WY = 4.60;
const RAUM = [-1.95, 5.10, -2.20, 4.60, 0, 3], SEITE = .042, LANG = .21, D0 = -P.HOEHE;
export const linie = x => PZ + (x - PX) * STEIG, HUB = .011, WANDX = P2X + 1.70, WANDZ = linie(P2X) + 1.70 * Math.SQRT2 * STEIG, XMIN = PX + 1.0, XMAX = PX + P.WAND - .03;
const BRX = -.54, BRZ = LZ - (BRX - LX) * tan(P.HOEHE);           // schräges Brett ohne Prisma, quer zum Strahl
/** Strahl durch das Prisma, in der Ebene (x, z) um seine Mitte: Eintritt, Austritt, Richtungen. */
export function gang(e) {
  const a1 = D0 + e, a2 = a1 - P.KEIL, ap = a1 - PI + (PI - P.KEIL) / 2, h = SEITE * cos(P.KEIL / 2), S = [cos(ap) * h * 2 / 3, sin(ap) * h * 2 / 3 + HUB];      // etwas höher, damit der Strahl bei jeder Drehung das Glas trifft
  const d0 = [cos(D0), sin(D0)], trifft = (o, d, w) => { const n = [cos(w), sin(w)], t = ((S[0] - o[0]) * n[0] + (S[1] - o[1]) * n[1]) / (d[0] * n[0] + d[1] * n[1]); return [o[0] + d[0] * t, o[1] + d[1] * t]; };
  const p = P.prisma(e), ein = trifft([0, 0], d0, a1), wi = a1 - p.r, aus = trifft(ein, [cos(wi), sin(wi)], a2); return { ein, aus, wi, ap, d: p.d - P.HOEHE, streck: p.streck };
}
/** Richtung vom Austritt aus dem ersten Prisma zum Loch im zweiten Brett, und der Einfallswinkel, bei dem die Farbe k genau dorthin läuft. */
const zumLoch = e => { const w = gang(e); return atan2(linie(BRETT2) - PZ - w.aus[1], BRETT2 - PX - w.aus[0]); };
export function einfallFuer(k) { let a = P.EMIN - 14 * G, b = P.EMIN; const f = e => (P.steig(e, k) ?? 9) - zumLoch(e); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; f(m) > 0 ? a = m : b = m; } return (a + b) / 2; }
const VS = 'varying vec2 w;varying vec3 q;void main(){w=uv;q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', KORN = 'float korn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}';
// gemeinsame Beleuchtung für alle Bilder des Raums: Helligkeit und drei farbige Lichtquellen, Abstand aus einem Quader für das Zimmer
const LICHT = { hell: { value: 1 }, lp: { value: [0, 1, 2].map(() => new T.Vector3()) }, lc: { value: [0, 1, 2].map(() => new T.Vector3()) } };
const roh = (map, deck = 1, saum = 0) => new T.ShaderMaterial({ uniforms: { map: { value: map }, deck: { value: deck }, saum: { value: saum }, ...LICHT }, transparent: true, premultipliedAlpha: true, depthWrite: false, vertexShader: VS,
  fragmentShader: `uniform sampler2D map;uniform float deck,saum,hell;uniform vec3 lp[3],lc[3];varying vec2 w;varying vec3 q;${KORN}
void main(){vec4 t=texture2D(map,w);vec3 c=t.rgb/max(t.a,.004);vec2 r=min(w,1.-w);float a=deck*(saum>0.?smoothstep(0.,saum,min(r.x,r.y)):1.);
if(hell<.999){vec3 d=normalize(q),o=vec3(0.,1.62,0.),lo=vec3(${RAUM[0].toFixed(3)},0.,${(-RAUM[3]).toFixed(3)}),hi=vec3(${RAUM[1].toFixed(3)},3.,${(-RAUM[2]).toFixed(3)}),k=max((lo-o)/d,(hi-o)/d);float m=min(k.x,min(k.y,k.z));vec3 p=o+d*m,n=m==k.x?vec3(-sign(d.x),0.,0.):m==k.y?vec3(0.,-sign(d.y),0.):vec3(0.,0.,-sign(d.z)),L=vec3(0.);
for(int i=0;i<3;i++){vec3 v=lp[i]-p;float e=dot(v,v);L+=lc[i]*(.25+.75*max(0.,dot(n,v)/sqrt(e+.0001)))/(.12+e);}
vec3 h=mix(vec3(.80,.92,1.18),vec3(1.),hell)*hell;c=sqrt(c*c*(h+(1.-hell)*L)+.0)+(korn(gl_FragCoord.xy)-.5)/255.;}
gl_FragColor=vec4(c*t.a,t.a)*a;}` });
export function feld([l, r, u, o], rad) {                         // Kugelausschnitt, Winkel in Grad
  const n = max(12, Math.ceil((r - l) / 3)), m = max(10, Math.ceil((o - u) / 3)), p = [], w = [], ix = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = (l + (r - l) * i / n) * G, b = (u + (o - u) * j / m) * G; p.push(rad * sin(a) * cos(b), rad * sin(b), -rad * cos(a) * cos(b)); w.push(i / n, j / m); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(w, 2)); g.setIndex(ix); return g;
}
// ---------- Licht ----------
const N = P.N, BC = P.BAND.map(b => new T.Vector3(...b.c)), ZEIT = { value: 0 }, PIX = { value: .002 };
const licht = (u, f, plus = '') => new T.ShaderMaterial({ uniforms: { bc: { value: BC }, zeit: ZEIT, pix: PIX, ...u }, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true, depthWrite: false, side: T.DoubleSide, vertexShader: VS,
  fragmentShader: `uniform vec3 bc[${N}];uniform float zeit,pix;varying vec2 w;varying vec3 q;${KORN}
float rau(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(korn(i),korn(i+vec2(1.,0.)),f.x),mix(korn(i+vec2(0.,1.)),korn(i+1.),f.x),f.y);}
vec3 zeig(vec3 c,float g){float y=max(c.r,max(c.g,c.b)),t=1.-exp(-y*g);c/=max(y,1e-6);c=mix(c,vec3(1.),.01+.08*t*t*t);return pow(max(c*t,vec3(0.)),vec3(.4545));}
${plus}void main(){${f}}` });
// Bild auf einer Fläche: Summe aller Sonnenscheibchen, je Farbe eines. ort = Verschiebung je Farbe in m, rad = Halbachsen, ge = Gewichte
const fleckMat = papier => { const u = { ort: { value: Array.from({ length: N }, () => new T.Vector2()) }, ge: { value: new Float32Array(N).fill(1) }, rad: { value: new T.Vector2(.03, .03) }, weich: { value: .2 }, kraft: { value: 1 }, gr: { value: new T.Vector2(.4, 1) }, mitte: { value: new T.Vector2() }, papier: { value: papier }, loch: { value: 0 } };
  return licht(u, `vec2 p=(w-.5)*gr+mitte;vec3 c=vec3(0.);for(int i=0;i<${N};i++){float d=length((p-ort[i])/rad);c+=bc[i]*ge[i]*(1.-smoothstep(1.-weich,1.+weich,d));}
float l=loch>0.?smoothstep(loch,loch*1.25,length(p)):1.;vec3 z=zeig(c,kraft)*l;float pa=papier*(.93+.07*rau(p*160.));gl_FragColor=vec4(max(z,vec3(0.))+vec3(pa,pa*.985,pa*.95)*(1.-max(z.r,max(z.g,z.b))),papier>0.?1.:max(z.r,max(z.g,z.b)));`, 'uniform vec2 ort[' + N + '],rad,gr,mitte;uniform float ge[' + N + '],weich,kraft,papier,loch;'); };
// Fächer in der Ebene des Strahls: Staub in der Luft macht ihn sichtbar
const faecherMat = () => { const u = { st: { value: new Float32Array(N) }, m: { value: 1 }, von: { value: 0 }, weit: { value: 5 }, kraft: { value: 1 } };
  return licht(u, `float D=von+w.x*(weit-von),h=q.y;float r=${(P.LOCH / 2).toFixed(6)}+D*${(P.SONNE / 2).toFixed(6)}*m,R=r+pix*.8;vec3 c=vec3(0.);for(int i=0;i<${N};i++){float a=(h-D*st[i])/R;c+=bc[i]*sqrt(max(0.,1.-a*a));}
float staub=.72+.56*rau(vec2(q.x*5.-zeit*.05,q.y*16.+zeit*.03))*rau(vec2(q.x*13.+zeit*.02,q.y*31.-zeit*.05))*1.6;vec3 z=zeig(c,kraft*staub*r/R/(.30+pow(D,.62))*(1.-.9*smoothstep(weit-.09,weit,D)));gl_FragColor=vec4(z,max(z.r,max(z.g,z.b))*.35);`, 'uniform float st[' + N + '],m,von,weit,kraft;'); };
// schmaler Strahl als Band zum Betrachter: weißer oder einfarbiger Kern mit zartem Hof
const strahlMat = () => { const u = { farbe: { value: new T.Vector3(1, 1, 1) }, ra: { value: .003 }, rb: { value: .003 }, breit: { value: .05 }, lang: { value: 1 }, kraft: { value: 1 } };
  return licht(u, `float r=mix(ra,rb,w.x),R=max(r,pix*1.1),h=abs(w.y-.5)*breit;float k=1.-smoothstep(R*.55,R*1.15,h),hof=.022*exp(-h/(R*2.+.004))*smoothstep(breit*.5,breit*.1,h);
float staub=.70+.6*rau(vec2(w.x*lang*9.-zeit*.07,h*60.))*rau(vec2(w.x*lang*31.+zeit*.05,3.));vec3 z=zeig(farbe*(k+hof),kraft*staub);gl_FragColor=vec4(z,max(z.r,max(z.g,z.b))*.35);`, 'uniform vec3 farbe;uniform float ra,rb,breit,lang,kraft;'); };

export class Szene {
  constructor(cv, bilder) {
    this.b = bilder; const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
    r.autoClear = false; r.toneMapping = T.NeutralToneMapping; r.setClearColor(0x0b0806, 1);
    this.cam = new T.PerspectiveCamera(50, 1, .05, 60); this.cam.position.copy(AUGE); this.cam.rotation.order = 'YXZ';
    this.lup = new T.PerspectiveCamera(13.5, 1, .05, 20); this.lup.position.copy(V(PX + .10, YS - .62, PZ + .05)); this.lup.lookAt(V(PX + .012, YS, PZ + .002)); this.lup.layers.enable(1);
    this.hinten = new T.Scene(); this.hinten.position.copy(AUGE); this.vorn = new T.Scene(); this.maske = new T.Scene(); this.flach = new T.Scene(); this.ocam = new T.OrthographicCamera(-.5, .5, .5, -.5, -1, 1);
    this.sicht = { a: 6, b: -4, f: 34 }; this.ziel = { a: 6, b: -4, f: 34 }; this.frei = { x: 0, y: 0, w: 1, h: 1 }; this.dreh = { a: 0, b: 0, z: 1 }; this.lupe = null;
    this.dunkel = 0; this.offen = 0; this.auf = 1; this.e = P.EMIN; this.xs = XMAX; this.pw = 1; this.zw = 0; this.br = 0; this.bilderG = {}; this.uhr = 0;
    this.raum(); this.modelle(); this.strahlen(); this.setze();
  }
  textur(img, srgb) { const t = new T.Texture(img); t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.premultiplyAlpha = !srgb; t.anisotropy = min(8, this.r.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; }
  raum() {
    const { rund, nah } = this.b, kugel = new T.Mesh(feld([-180, 180, -90, 90], 40), roh(this.textur(rund.img))); kugel.renderOrder = 0; this.hinten.add(kugel); this.rundM = kugel;
    if (nah) { const m = new T.Mesh(feld(nah.feld, 38), roh(this.textur(nah.img), 1, .06)); m.renderOrder = 1; this.hinten.add(m); }
    this.spiegel();
    this.lampe = new T.DirectionalLight(0xfff4e4, 1.1); this.lampe.position.set(-1, 4, 2); this.vorn.add(this.lampe, this.lampe.target);
  }
  spiegel() {                                                       // Spiegelbild des Raums, auch nach verlorener Grafik neu
    const env = new T.Scene(), tx = this.textur(this.b.rund.img, true); env.add(new T.Mesh(feld([-180, 180, -90, 90], 20), new T.MeshBasicMaterial({ map: tx, toneMapped: false, color: new T.Color(1.5, 1.5, 1.5) }))); const p = new T.Mesh(new T.PlaneGeometry(4, 3), new T.MeshBasicMaterial({ color: new T.Color(3, 2.9, 2.7), side: T.DoubleSide })); p.position.set(1, 4, 0); p.rotation.x = PI / 2; env.add(p);
    const pm = new T.PMREMGenerator(this.r); this.vorn.environment = pm.fromScene(env, 0, .1, 60).texture; pm.dispose(); tx.dispose();
  }
  bild(name, img, deck = 0) { const m = new T.Mesh(feld(img.feld, 36), roh(this.textur(img.img), deck)); m.renderOrder = 2; this.hinten.add(m); this.bilderG[name] = m; m.visible = deck > 0; return m; }
  holz(a = '#684833', b = '#3f2b1d') {
    const c = document.createElement('canvas'); c.width = 128; c.height = 512; const x = c.getContext('2d'); let z = 5; const zf = () => (z = z * 16807 % 2147483647) / 2147483647; x.fillStyle = a; x.fillRect(0, 0, 128, 512);
    for (let i = 0; i < 150; i++) { const u = zf() * 128, h = 80 + zf() * 420, y = zf() * 512; x.strokeStyle = b; x.globalAlpha = .06 + zf() * .22; x.lineWidth = .6 + zf() * 2; x.beginPath(); x.moveTo(u, y); x.quadraticCurveTo(u + (zf() - .5) * 14, y + h / 2, u + (zf() - .5) * 6, y + h); x.stroke(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return new T.MeshStandardMaterial({ map: t, roughness: .68, toneMapped: false });      // die Tonwertkurve macht dunkles Holz sonst gelb
  }
  prismaModell() {
    const g = new T.Group(), h = SEITE * cos(P.KEIL / 2), b = SEITE * sin(P.KEIL / 2), E = [[0, -h * 2 / 3], [b, h / 3], [-b, h / 3]], f = new T.Shape(); E.forEach(([x, y], i) => i ? f.lineTo(x, y) : f.moveTo(x, y)); f.closePath();      // Kante nach unten, gegenüberliegende Fläche oben
    const k = new T.ExtrudeGeometry(f, { depth: LANG, bevelEnabled: false }); k.translate(0, 0, -LANG / 2);
    const glas = new T.MeshPhysicalMaterial({ color: 0xdfeee6, emissive: 0x9fc4c8, emissiveIntensity: 0, metalness: 0, roughness: .03, transparent: true, opacity: .22, envMapIntensity: 2.6, side: T.DoubleSide, depthWrite: false, specularIntensity: 1 }), m = new T.Mesh(k, glas); m.renderOrder = 12; g.add(m);
    const kante = new T.LineSegments(new T.EdgesGeometry(k), new T.LineBasicMaterial({ color: 0xe6f6ee, transparent: true, opacity: .55, toneMapped: false })); kante.renderOrder = 13; g.add(kante); g.userData.kante = kante;
    const cap = new T.ExtrudeGeometry(f, { depth: .004, bevelEnabled: false }); cap.scale(1.08, 1.08, 1); for (const s of [-1, 1]) { const c = new T.Mesh(cap, this.messing); c.position.z = s > 0 ? LANG / 2 - .001 : -LANG / 2 - .003; if (s > 0) c.userData.vorn = 1; g.add(c); } return g;
  }
  modelle() {
    const v = this.vorn; this.messing = new T.MeshStandardMaterial({ color: 0xc99a45, metalness: 1, roughness: .3 }); const holz = this.holz(), hell = this.holz('#ab8f6c', '#806444'), papier = this.papier = new T.MeshStandardMaterial({ color: 0xe4e0d2, roughness: .95, emissive: 0xfff6ea, emissiveIntensity: 0 }), kasten = (b, h, t, m) => new T.Mesh(new T.BoxGeometry(b, h, t), m);
    const p1 = this.p1 = this.prismaModell(); v.add(p1); const p2 = this.p2 = this.prismaModell(); p2.position.copy(V(P2X, YS, linie(P2X) - .006)); p2.rotation.set(PI / 2, 0, 0); p2.scale.setScalar(.8); v.add(p2); const bm = this.brett2 = new T.Mesh(new T.BoxGeometry(.012, .60, .22), new T.MeshBasicMaterial({ colorWrite: false })); bm.position.copy(V(BRETT2 + .006, YS, linie(BRETT2))); bm.renderOrder = -2; v.add(bm);      // unsichtbares Brett: Das gemalte verdeckt, was dahinter liegt      // zweites Prisma steht senkrecht und lenkt zur Seite ab
    // Gegenlager nur für die Lupe
    const pf = kasten(.030, .36, .016, holz); pf.position.copy(V(PX, YS + .125, PZ - .122)); pf.layers.set(1); v.add(pf);
    // Schirm auf Ständer, wandert auf dem Strahl
    const s = this.schirm = new T.Group(); v.add(s); const br = kasten(.014, 1.0, .44, hell); br.position.set(.0085, 1.62, 0); const pa = new T.Mesh(new T.PlaneGeometry(.40, .96), papier); pa.rotation.y = -PI / 2; pa.position.set(-.0002, 1.62, 0); const st = new T.Mesh(new T.CylinderGeometry(.017, .019, 1.30, 24), holz); st.position.set(.036, .66, 0); s.add(br, pa, st);
    for (const a of [.35, .35 + PI / 2]) { const f = kasten(.44, .045, .05, holz); f.rotation.y = a; f.position.set(.036, .023, 0); s.add(f); }
    const schat = this.schatten(); schat.scale.set(.62, .62, 1); schat.position.set(.036, .002, 0); s.add(schat);
    // schräges Brett mit Papier für den Sonnenfleck ohne Prisma
    const b = this.brett = new T.Group(); b.position.copy(V(BRX, YS, BRZ)); b.rotation.z = -P.HOEHE; v.add(b); const bb = kasten(.012, .46, .40, hell), bp = new T.Mesh(new T.PlaneGeometry(.36, .42), papier); bb.position.x = .0065; bp.rotation.y = -PI / 2; b.add(bb, bp);
    for (const q of [-.15, .15]) for (const [x, l] of [[.10, .45], [-.10, .23]]) { const H = P.HOEHE, y = l / 2 - BRZ, m = kasten(.018, l, .022, holz); m.position.set(x * cos(H) - y * sin(H), x * sin(H) + y * cos(H), q); m.rotation.z = H; b.add(m); } const bs = this.schatten(); bs.scale.set(.75, .62, 1); bs.position.copy(V(BRX + .05, YS, .002)); this.brettS = bs; v.add(bs);
  }
  schatten() { this.schT ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })(); const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: this.schT, transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; m.renderOrder = -1; return m; }
  band(mat) { const g = new T.PlaneGeometry(1, 1, 24, 1), m = new T.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 8; this.vorn.add(m); return m; }
  lege(m, a, b, breit) {                                          // Band von a nach b, mit der Breitseite zum Betrachter
    const d = b.clone().sub(a), l = d.length(), q = new T.Vector3().crossVectors(d, a.clone().add(b).multiplyScalar(.5).sub(AUGE)).normalize().multiplyScalar(breit / 2), p = m.geometry.attributes.position, n = 25;
    for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const t = i / (n - 1), s = j ? -1 : 1; p.setXYZ(j * n + i, a.x + d.x * t + q.x * s, a.y + d.y * t + q.y * s, a.z + d.z * t + q.z * s); } p.needsUpdate = true; const u = m.material.uniforms; u.breit.value = breit; u.lang.value = l;
  }
  strahlen() {
    this.s1 = this.band(strahlMat()); this.s0 = this.band(strahlMat()); this.sI = this.band(strahlMat()); this.s2 = this.band(strahlMat());
    this.f1 = this.band(faecherMat()); this.f1.material.uniforms.kraft.value = 14;
    const auf = (mat, b, h) => { const m = new T.Mesh(new T.PlaneGeometry(b, h), mat); mat.uniforms.gr.value.set(b, h); m.renderOrder = 9; mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -4; return m; };
    this.fs = auf(fleckMat(0), .40, .96); this.fs.rotation.y = -PI / 2; this.fs.position.set(-.0015, 1.62, 0); this.schirm.add(this.fs);
    this.fb = auf(fleckMat(0), .36, .42); this.fb.rotation.y = -PI / 2; this.fb.position.x = -.0015; this.brett.add(this.fb);
    this.f2 = auf(fleckMat(0), .33, .58); this.f2.rotation.y = -PI / 2; this.f2.position.copy(V(BRETT2 - .002, YS, linie(BRETT2))); this.vorn.add(this.f2);
    this.fw = auf(fleckMat(0), .50, .34); this.fw.position.copy(V(WANDX + .08, WY - .006, WANDZ)); this.vorn.add(this.fw);
    this.lm = fleckMat(.2); this.flach.add(new T.Mesh(new T.PlaneGeometry(1, 1), this.lm));      // dieselben Bilder gerade von vorn, für die Lupe
    // Glanzpunkte, wo Licht auf Glas trifft
    const gl = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
    this.gl = [0, 1, 2, 3].map(() => { const s = new T.Sprite(new T.SpriteMaterial({ map: gl, transparent: true, blending: T.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false })); s.renderOrder = 14; this.vorn.add(s); return s; });
  }
  /** Durchgelassene Farben am zweiten Brett. Wegen der Größe der Sonne käme rund ein Fünftel des Bands durch; hier vereinfacht nur der mittlere Teil davon, damit die Farbe klar bleibt. */
  durch() { const st = P.BAND.map(b => P.steig(this.e, b.k) ?? 9), m = P.prisma(this.e).streck, r = zumLoch(this.e); return P.BAND.map((b, i) => { const q = (st[i] - r) / (P.SONNE / 2 * m); return abs(q) < 1 ? exp(-((q / .42) ** 2)) : 0; }); }
  /** alles Licht nach dem Stand von Loch, Prisma, Schirm und Aufbau ausrichten */
  setze() {
    const w = gang(this.e), o = this.offen, eins = this.pw > .5, A = V(LX, YS, LZ), E = V(PX + w.ein[0], YS, PZ + w.ein[1]), X = V(PX + w.aus[0], YS, PZ + w.aus[1]), zwei = this.zw, L = LICHT;
    this.gangW = w; this.aus = X; this.p1.position.copy(V(PX, YS, PZ + HUB)).lerp(V(PX + .06, YS - .0, .996 + SEITE * .32), 1 - this.pw); this.p1.position.y += .09 * sin(PI * this.pw); this.p1.rotation.set(0, 0, (w.ap + PI / 2) * this.pw + (1 - this.pw) * PI);
    const s1 = this.s1, b0 = V(BRX, YS, BRZ); this.lege(s1, A, eins ? E : b0, .07); { const u = s1.material.uniforms, l = A.distanceTo(eins ? E : b0); u.ra.value = P.LOCH / 2; u.rb.value = P.LOCH / 2 + l * P.SONNE / 2; u.kraft.value = 1.5 * o; } s1.visible = o > .01 && (eins || this.br > .5);
    this.s0.visible = false; this.lege(this.sI, E, X, .03); { const u = this.sI.material.uniforms; u.ra.value = u.rb.value = P.LOCH / 2; u.kraft.value = 1.1 * o; } this.sI.visible = o > .01 && eins && this.pw > .98;
    // Fächer
    const st = P.BAND.map(b => tan(P.steig(this.e, b.k) ?? 1.2)), da = o > .01 && eins && this.pw > .98, fu = this.f1.material.uniforms, xe = zwei > .5 ? BRETT2 : this.xs, D = xe - X.x; fu.st.value = new Float32Array(st); fu.m.value = w.streck; fu.von.value = 0; fu.weit.value = D; this.f1.position.copy(X); this.f1.visible = da; this.f1.userData.k = o;
    { const p = this.f1.geometry.attributes.position, n = 25, lo = min(...st), hi = max(...st); for (let i = 0; i < n; i++) { const d = D * i / (n - 1), r = P.LOCH / 2 + d * P.SONNE / 2 * w.streck + .012; p.setXYZ(i, d, d * hi + r, 0); p.setXYZ(n + i, d, d * lo - r, 0); } p.needsUpdate = true; } fu.kraft.value = 12 * o;
    // Bild auf dem Schirm
    const flach = (m, kraft) => { m.kraft.value = kraft * o; };
    { const u = this.fs.material.uniforms, z0 = X.y - 1.62; st.forEach((s, i) => u.ort.value[i].set(0, z0 + D * s)); u.rad.value.set((P.LOCH + D * P.SONNE) / 2, (P.LOCH + D * P.SONNE * w.streck) / 2); u.weich.value = min(.45, P.LOCH / (P.LOCH + D * P.SONNE) * .9 + .06); flach(u, 3.4 * (1.6 / (.8 + D * .16))); this.fs.visible = da && zwei < .5; }
    { const l = A.distanceTo(b0), u = this.fb.material.uniforms, r = (P.LOCH + l * P.SONNE) / 2; u.ort.value.forEach(q => q.set(0, 0)); u.rad.value.set(r, r); u.weich.value = .06; flach(u, 3.2); this.fb.visible = o > .01 && !eins && this.br > .9; this.rohr = 2 * r; }
    // zweiter Aufbau: Farbband auf dem zweiten Brett, ausgewählte Farbe durch das Loch, zweites Prisma, Wand
    const g = this.ge = this.durch(), sum = g.reduce((a, x) => a + x, 0) || 1, an2 = da && zwei > .5; { const u = this.f2.material.uniforms, d2 = BRETT2 - X.x; st.forEach((s, i) => u.ort.value[i].set(0, X.y + d2 * s - linie(BRETT2))); u.rad.value.set((P.LOCH + d2 * P.SONNE) / 2, (P.LOCH + d2 * P.SONNE * w.streck) / 2); u.weich.value = .2; u.loch.value = .005; flach(u, 2.4); this.f2.visible = an2; }
    const dl = 1.70, ab = P.BAND.map(b => P.prisma(P.EMIN, P.NM + P.B_ * (b.k - P.KM)).d), sm = g.some(x => x > 0) ? ab.reduce((a, d, i) => a + d * g[i], 0) / sum : ab[N >> 1]; const xw = d => P2X + dl / tan(d); { const u = this.fw.material.uniforms; ab.forEach((d, i) => { u.ort.value[i].set(xw(d) - (WANDX + .08), 0); u.ge.value[i] = g[i]; }); u.rad.value.set(.0074 * Math.SQRT2, .0074); u.weich.value = .35; flach(u, 9); this.fw.visible = an2 && g.some(x => x > 0); this.xw = xw(sm); }
    const f = P.BAND.reduce((a, b, i) => a.map((q, j) => q + b.c[j] * g[i]), [0, 0, 0]).map(q => q * N / 9), mn = min(...f, 0), fa = f.map(q => q - mn), mx = max(...fa, .001); this.farbe = fa.map(q => q / mx); const Q = V(P2X + .006, YS + .004, linie(P2X)), Z = V(this.xw, WY - .01, WANDZ); this.lege(this.s2, Q, Z, .08); { const u = this.s2.material.uniforms; u.farbe.value.set(...this.farbe); u.ra.value = .0032; u.rb.value = .0075; u.kraft.value = 1.5 * o; } this.s2.visible = this.fw.visible; this.p2.visible = this.brett2.visible = zwei > .5;
    // Widerschein im Raum
    const h = this.hell = 1 - this.dunkel * .935; L.hell.value = h; const lc = L.lc.value, lp = L.lp.value, k = o * this.dunkel; lp[0].copy(eins ? E : V(LX + .25, YS, LZ)); lc[0].set(.030, .028, .025).multiplyScalar(k);
    if (!eins) { lp[1].copy(b0).add(V(-.25, 0, .22)); lc[1].set(.13, .122, .110).multiplyScalar(k * (this.br > .9 ? 1 : 0)); } else { const px = zwei > .5 ? BRETT2 : this.xs; lp[1].copy(V(px - .32, YS, zwei > .5 ? linie(px) : X.y + D * (st[0] + st[N - 1]) / 2)); lc[1].set(.24, .22, .225).multiplyScalar(k * (da ? 1 : 0)); }
    lp[2].copy(V(this.xw, WY - .25, WANDZ)); lc[2].set(...this.farbe).multiplyScalar(an2 && this.fw.visible ? .05 * k : 0);
    this.papier.emissiveIntensity = k * (da || !eins && this.br > .9 ? .16 : 0); this.vorn.environmentIntensity = h * .95; this.lampe.intensity = 1.1 * h; for (const m of [this.p1, this.p2]) m.userData.kante.material.opacity = .45 + .2 * h; for (const m of [this.p1, this.p2]) { m.children[0].material.envMapIntensity = 2.6 + 9 * (1 - h); m.children[0].material.emissiveIntensity = .34 * k; }
    this.gl.forEach((s, i) => { const p = [A, E, X, Q][i], da_ = o > .01 && (i === 0 || (i < 3 ? da : an2 && this.fw.visible)); s.visible = da_; s.position.copy(p); s.scale.setScalar([.022, .020, .020, .022][i]); s.material.opacity = o * [.8, .7, .7, .7][i]; s.material.color.setRGB(...(i === 3 ? this.farbe : [1, 1, 1])); });
    const S = this.schirm; S.position.set(this.xs, 0, -YS); S.visible = zwei < .5 && this.pw > .5; this.brett.visible = this.brettS.visible = this.br > .02; this.brett.scale.setScalar(.2 + .8 * this.br);
  }
  /** Schirm von vorn für die Lupe: b, h = sichtbarer Ausschnitt in m, art = schirm, brett oder wand */
  lupenbild(art, b, h, mitte) { const q = (art === 'wand' ? this.fw : art === 'brett' ? this.fb : this.fs).material.uniforms, u = this.lm.uniforms; for (const n of ['ort', 'ge', 'rad', 'weich', 'kraft']) u[n].value = q[n].value; u.gr.value.set(b, h); u.mitte.value.set(...mitte); u.papier.value = .30; const z = (art === 'wand' ? this.fw : art === 'brett' ? this.fb : this.fs); if (!z.visible) u.kraft.value = 0; }
  // ---------- Blick ----------
  auf3(p) { const d = p.clone().sub(AUGE); return { a: atan2(d.x, -d.z) / G, b: atan2(d.y, hypot(d.x, d.z)) / G, d: d.length() }; }
  blick(p, halb, sofort, weit) { const o = this.auf3(p); this.richte(o.a, o.b, atan(halb / o.d) / G, sofort, weit); }
  richte(a, b, f, sofort, weit = 1.9) { const { w, h } = this.frei; if (w > h * .92) f = atan(tan(f * G) * min(weit, w / (h * .92))) / G; this.ziel = { a, b, f }; if (sofort) this.sicht = { ...this.ziel }; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; this.r.setPixelRatio(min(2, devicePixelRatio || 1)); this.r.setSize(w, h, false); this.cam.aspect = w / h; }
  punkt(p) { const q = p.clone().project(this.cam); return { x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h, da: q.z < 1 }; }
  schritt(dt, folge) { const k = 1 - exp(-dt * (folge || 3.6)), s = this.sicht, z = this.ziel; s.a += (z.a - s.a) * k; s.b += (z.b - s.b) * k; s.f += (z.f - s.f) * k; this.uhr += dt; ZEIT.value = this.uhr; for (const n in this.bilderG) { const m = this.bilderG[n], soll = n === 'zwei' ? this.zw : 1, u = m.material.uniforms.deck; u.value = soll; m.visible = soll > .001; } }
  male() {
    const r = this.r, { w, h, frei, cam } = this, s = this.sicht, d = this.dreh, L = this.lupe;
    const halb = min(max(60, s.f), max(1.2, s.f / d.z)), hoch = f => 2 * atan(h * tan(f * G) / frei.w) / G, px = frei.w / 2 / tan(halb * G); cam.fov = min(max(110, hoch(s.f)), hoch(halb)); cam.setViewOffset(w, h, w / 2 - (frei.x + frei.w / 2), h / 2 - (frei.y + frei.h / 2), w, h);      // Grenzen gelten nur fürs Herauszoomen: Der Blick aus dem Museumsraum kommt unverändert an
    cam.rotation.set(max(-88, min(88, s.b + d.b)) * G, -(s.a + d.a) * G, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    PIX.value = 3.6 / px; r.setScissorTest(false); r.setViewport(0, 0, w, h); r.clear(); r.render(this.hinten, cam); r.render(this.vorn, cam);
    if (L) { r.setViewport(L.x, h - L.y - L.h, L.w, L.h); r.setScissor(L.x, h - L.y - L.h, L.w, L.h); r.setScissorTest(true); r.clear(); if (L.art === 'prisma') { this.lup.aspect = L.w / L.h; this.lup.updateProjectionMatrix(); PIX.value = .62 * 2 * tan(this.lup.fov / 2 * G) / L.h; const v = this.p1.children.filter(c => c.userData.vorn); v.forEach(c => c.visible = false); r.render(this.vorn, this.lup); v.forEach(c => c.visible = true); } else r.render(this.flach, this.ocam); r.setScissorTest(false); r.setViewport(0, 0, w, h); }
  }
}
export const ORT = { bild: x => V(x, YS, 1.62), prisma: V(PX, YS, PZ), loch: V(LX, YS, LZ), brett: V(BRX, YS, BRZ), zwei: V(BRETT2 + .7, YS + .45, 1.62) };
