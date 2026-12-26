// Thrust SSC an der Schallmauer: Ablauf, Kameras, Bildaufbau, Bedienung. Alles auf dem Bild folgt allein aus der Zeit t (0 = Mach 1).
import * as THREE from 'three';
import { U, cam, VS, HIMMEL, STRAHL, hintergrund, umgebung, faehnchen, fronten } from './welt.js';
import { mat as staub, ladeStaub } from './staub.js';
import { auto, ladeAuto, raeder, flamme, uGlut, pfeile, pfeil, stelle, MITTE } from './auto.js';
import { tempo, weg, besch, schub, luft, boden, C, M } from './physik.js';
import * as Ton from './ton.js';
{ const f = document.querySelector('.npm-fuss'); if (f) document.getElementById('intro').append(f); }      // die Fußzeile steht auf der Startansicht
const $ = i => document.getElementById(i), DATEI = n => new URL(n, import.meta.url).href;
const TA = -6, TE = 7, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const ren = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); ren.outputColorSpace = THREE.LinearSRGBColorSpace; ren.toneMapping = THREE.NoToneMapping; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.shadowMap.autoUpdate = false; ren.autoClear = false; ren.setClearColor(0, 0);
const szene = new THREE.Scene(), kam = new THREE.PerspectiveCamera(40, 1, .1, 4000);
const FSG = new THREE.PlaneGeometry(2, 2), hg = new THREE.Mesh(FSG, hintergrund); hg.frustumCulled = false; hg.renderOrder = -9; szene.add(hg, auto, flamme, faehnchen, fronten);
const fsS = new THREE.Scene(), fsM = new THREE.Mesh(FSG); fsM.frustumCulled = false; fsS.add(fsM);
const HF = THREE.HalfFloatType, rt = o => new THREE.WebGLRenderTarget(4, 4, { type: HF, depthBuffer: false, ...o });
const R0 = rt({ depthBuffer: true, samples: 4 }); R0.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
const RP = rt({ samples: 4, type: THREE.UnsignedByteType });      // Kraftpfeile, geglättet; wird erst angelegt, wenn sie eingeschaltet sind
const RC = rt({ depthBuffer: true, samples: 4 }), RA = rt();      // das vorbeischießende Auto: mehrere Lagen innerhalb eines Bildes, übereinandergelegt
const RS = rt(), B1 = rt(), B2 = rt(), B3 = rt(), B4 = rt();
const bloom = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, d: { value: new THREE.Vector2() }, s: { value: 0 } }, vertexShader: VS, fragmentShader: 'uniform sampler2D t;uniform vec2 d;uniform float s;varying vec2 vUv;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float g=exp(-float(i*i)/9.);vec3 q=texture2D(t,vUv+d*float(i)).rgb;if(s>0.){q=min(q,vec3(9.));q*=smoothstep(1.5,3.2,max(q.r,max(q.g,q.b)));}c+=q*g;w+=g;}gl_FragColor=vec4(c/w,1.);}' });
const ueber = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { t: { value: RP.texture } }, vertexShader: VS, fragmentShader: 'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=texture2D(t,vUv);}' });
const lage = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { t: { value: RC.texture }, a: { value: 1 } }, vertexShader: VS, fragmentShader: 'uniform sampler2D t;uniform float a;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(30.))*a;}' });
const ende = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { ...U, ...cam, t0: { value: R0.texture }, tT: { value: R0.depthTexture }, tS: { value: RS.texture }, b1: { value: B2.texture }, b2: { value: B4.texture }, uPS: { value: new THREE.Vector2() }, uNF: staub.uniforms.uNF, uBel: { value: .74 }, tA: { value: RA.texture }, uA: { value: 0 }, uStark: { value: 1 }, uAsp: { value: 1 } }, vertexShader: VS,
  fragmentShader: HIMMEL + STRAHL + `uniform sampler2D t0,tT,tS,tA,b1,b2;uniform float uA;uniform vec2 uPS,uNF;uniform float uBel,uStark,uM,uKreise,uZeit,uAsp;
  float tf(vec2 u){float n=texture2D(tT,u).r*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-n*(uNF.y-uNF.x));}
  // Stoßfläche als Drehkörper um die Fahrtlinie; am streifenden Blick bricht die dichte Luft das Licht
  float fl(vec3 p,float x0,float r0,float c){return p.x-(x0-(sqrt(dot(p.yz,p.yz)+r0*r0)-r0)*c);}
  vec2 schliere(vec3 o,vec3 d,float x0,float r0,float c,float R,float tm){vec2 s=vec2(0.);float a=0.,f0=fl(o,x0,r0,c);for(int i=1;i<=22;i++){float t=.5*pow(2.,float(i)*.42);t=min(t,tm);vec3 p=o+d*t;float f=fl(p,x0,r0,c);if(f*f0<0.){float k=f0/(f0-f),u=mix(a,t,k);vec3 q=o+d*u;float r=length(q.yz);float g=abs(f-f0)/(t-a);s+=vec2(1.,sign(f-f0))*exp(-r/R)*min(1.,pow(.085/(g+.02),1.7))*smoothstep(.5,3.,u);}f0=f;a=t;if(t>=tm)break;}return s;}
  vec3 aces(vec3 x){x*=mat3(.93,.04,.03,.03,.94,.03,.03,.04,.93);return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){
    vec2 uv=vUv;vec3 ro=cameraPosition,rd=strahl(uv);float zd=tf(uv);float tm=texture2D(tT,uv).r<1.?zd:900.;if(rd.y<0.)tm=min(tm,-ro.y/rd.y);
    float c=sqrt(max(uM*uM-1.,0.));vec2 q=vec2(0.);
    if(uM>.93){float am=smoothstep(.93,1.,uM);q+=am*schliere(ro,rd,-6.5-3.*smoothstep(.9,1.,uM),3.,c,4.+60.*smoothstep(.96,1.01,uM),tm);if(uM>1.0005)q+=smoothstep(1.0005,1.006,uM)*schliere(ro,rd,5.2+.62*pow(max(uM*uM-1.,1e-4),-.6667),6.,c,70.,tm);}
    float stark=mix(uStark,3.2,uKreise);uv.x+=q.y*.0009*stark;uv.y+=q.x*.0004*stark;
    { // Hitzeflimmern im heißen Abgas
      vec3 a=vec3(-6.,1.05,0.),n1=ro-a;float B=rd.x,D=dot(n1,rd),E=n1.x,den=1.-B*B+1e-4,s=max((B*E-D)/den,.1),x=E+B*s;if(x<0.&&s<tm){vec3 p=ro+rd*s;float ab=length((p.yz-vec2(1.05,0.))/vec2(1.1+.03*-x,1.7+.03*-x));float k=exp(-ab*ab*1.6)*smoothstep(0.,-1.5,x)*exp(x*.035)*min(1.,14./s);uv+=k*.0034*(vec2(vn(vec2(p.x*3.1+uZeit*900.,p.y*4.)),vn(vec2(p.x*2.7+uZeit*900.+40.,p.y*4.3)))-.5);} }
    vec3 col=texture2D(t0,uv).rgb;
    // Staub liegt in halber Auflösung vor: Nachbarn mit ähnlicher Tiefe zählen mehr
    vec2 g=uv/uPS-.5,b=floor(g),f=g-b;vec4 S=vec4(0.);float w=0.;float z=min(tf(uv),900.);
    for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){vec2 e=b+vec2(i,j),u=(e+.5)*uPS;vec2 k=abs(g-e);float v=exp(-dot(k,k)*.85)/(.02+abs(min(tf(u),900.)-z)/z);S+=v*texture2D(tS,u);w+=v;}
    S/=w;col=col*(1.-S.a)+S.rgb;if(uA>0.){vec4 A=texture2D(tA,uv);col=col*(1.-A.a)+A.rgb;}
    col+=(texture2D(b1,uv).rgb*.10+texture2D(b2,uv).rgb*.09)*(1.-.6*S.a);
    col*=1.+q.x*(.018*uStark+.12*uKreise);col+=uKreise*vec3(.10,.42,.55)*q.x*.55;
    vec2 v=(vUv-.5)*vec2(min(uAsp,1.4),1.);col*=1.-.30*dot(v,v);
    col=aces(col*uBel);col=pow(col,vec3(1./2.2));
    float n=fract(sin(dot(gl_FragCoord.xy+fract(uZeit*60.)*61.,vec2(12.9898,78.233)))*43758.5453);col+=(n-.5)*.022*(1.-.5*col.g);
    gl_FragColor=vec4(col,1.);}` });
let W = 1, H = 1, stufe = 0, bereit = false; const GUETE = [[1, .5, 44], [.85, .45, 36], [.72, .4, 30], [.6, .34, 24]];
function mass() { const g = GUETE[stufe], d = Math.min(devicePixelRatio || 1, 2) * g[0], mx = Math.min(1, Math.sqrt(2.6e6 / (innerWidth * innerHeight * d * d))); W = Math.round(innerWidth * d * mx); H = Math.round(innerHeight * d * mx); ren.setPixelRatio(1); ren.setSize(W, H, false); R0.setSize(W, H); RP.setSize(W, H); RC.setSize(W, H); RA.setSize(W, H);  const sw = Math.ceil(W * g[1]), sh = Math.ceil(H * g[1]); RS.setSize(sw, sh); ende.uniforms.uPS.value.set(1 / sw, 1 / sh); for (const [r, k] of [[B1, 4], [B2, 4], [B3, 16], [B4, 16]]) r.setSize(Math.ceil(W / k), Math.ceil(H / k)); kam.aspect = W / H; ende.uniforms.uAsp.value = W / H; if (staub.defines.N !== g[2]) { staub.defines.N = g[2]; staub.needsUpdate = true; } neu = true; }
// ---- Zeit und Kameras ----
let t = TA, laeuft = false, neu = true, k0 = 0, dreh = { a: 0, h: 0, z: 1 }, wellen = 0, kraefte = false, ton = false, knallT = 0, heckT = 0;
let linien = true;      // Knall-Linien: Bug- und Heckwelle eingezeichnet, dazu der Countdown
let takt = 0, wieder = false, fertig = false, stand = false;      // stand: mit dem Regler eingestelltes Standbild; takt: 0 = von selbst (Echtzeit mit kurzen Zeitlupen), sonst festes Tempo; wieder: die Vorbeifahrt läuft noch einmal in Zeitlupe
const ss5 = x => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mi = (a, b, f) => a + (b - a) * f;
const XF = 1925, TP = (() => { let t = 5; while (weg(t) < XF) t += .001; return t; })(), ORTF = [XF, 1.5, -12];      // fester Standort am Rand der Strecke, mitten zwischen zwei Fähnchen; dort kommt das Auto bei t = 5,66 vorbei
const LUPE = 16, WA = TP - .27, WE = TP + .1;      // Vorbeifahrt noch einmal von oben: 16-mal langsamer
// Der Schluss ohne Schnitt: Nach dem Knall steigt die Kamera in NS Sekunden vom Standort auf, dabei läuft die Zeit weich zurück (TU nach WA). In den letzten NE Sekunden steht das Bild, die Erklärung kommt.
const TU = 6.4, NS = 4, NE = 1.6, rueck = n => { const s = Math.min(1, n / NS), q = s * s, c = q * s; return (2 * c - 3 * q + 1) * TU + (c - 2 * q + s) * NS + (3 * q - 2 * c) * WA + (c - q) * NS / LUPE; };
let steig = NS, ausk = 0;      // Sekunden seit dem Abheben, Sekunden seit dem Stillstand am Ende
const imFlug = () => wieder && steig < NS;
// Der Ablauf der Regie: Abschnitte mit Anfang, Ende, Tempo (am Anfang, am Ende) und Kamera. 1 = Echtzeit.
const FILM = [
  [-6, -4.4, 1, 1, u => kreis(mi(-19, -36, u), mi(1.2, 2.4, u), mi(8.6, 11.4, u), [mi(-1.6, -3, u), .95, 0], 56)],
  [-4.4, -3, 1, 1, u => ({ p: V3(-4.1, 2.2, 0), z: V3(8, .35, 0), f: 74, r: 1 })],
  [-3, -1.8, 1, 1, u => ({ p: V3(mi(3.9, 2.9, u), .42, mi(-4.9, -4.3, u)), z: V3(-1.6, .72, -1), f: 60, r: 1 })],
  [-1.8, -.7, 1, .2, u => ({ p: V3(mi(-16, -12.6, u), mi(2.4, 1.9, u), mi(-6.8, -5.0, u)), z: V3(-5.2, 1.0, -.6), f: 48, r: .6 })],
  [-.7, .3, .2, .2, u => kreis(mi(-84, -58, u), mi(3.6, 2.6, u), mi(24, 17.5, u), [mi(-5.5, -2.5, u), 1.4, 0], 44)],
  [.3, 2.8, .3, 1, u => kreis(mi(-160, -122, u), mi(10, 18, u), mi(42, 66, u), [mi(-15, -8, u), 2, 0], 48)],
  [2.8, TE, 1, 1, (u, t) => KAM[5].f(t)]];
const abschnitt = t => FILM.find(f => t < f[1]) || FILM[FILM.length - 1];
function rate() { if (stand) return .1; if (imFlug()) return Math.max(.02, Math.abs(rueck(steig + .02) - rueck(steig - .02)) / .04); if (takt) return takt; if (wieder || k0 === 7) return mi(1, .2, ss(TP + .045, WE, t)) / LUPE; if (k0) return 1; const [a, b, r0, r1] = abschnitt(t), u = Math.max(0, (t - a) / (b - a)); return r0 === r1 ? r0 : r0 > r1 ? mi(r0, r1, ss(.15, .75, u)) : mi(r0, r1, ss(0, .2, u)); }
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches ? .15 : 1, zit = (t, s) => (Math.sin(t * 211 + s) + Math.sin(t * 373 + s * 2.3) * .7 + Math.sin(t * 97 + s * 3.1) * .8) * .4;
// Umkreisende Kamera: Winkel (0 = von vorn, 90 = von links), Höhe, Abstand, Ziel
const kreis = (w, h, d, z, f) => { w *= Math.PI / 180; h *= Math.PI / 180; return { z: V3(...z), w, h, d, f, kr: 1 }; };
const KAM = [
  { n: 'Regie', f: regie },
  { n: 'Mitfahren', f: t => kreis(-38, 7, 15, [-3, .9, 0], 42) },
  { n: 'Vorderrad', f: t => ({ p: V3(2.6, .62, -4.1), z: V3(-1.2, .72, -1.1), f: 46, r: .5 }) },
  { n: 'Nachbrenner', f: t => ({ p: V3(-10.5, 1.55, -3.9), z: V3(-4.6, .95, -.7), f: 48, r: .6 }) },
  { n: 'Über dem Cockpit', f: t => ({ p: V3(-4.3, 2.35, 0), z: V3(8, .7, 0), f: 62, r: .5 }) },
  { n: 'Wüstenrand', f: t => wieder ? oben(t) : rand(t) },
  { n: 'Ultraleicht', f: t => kreis(-150, 17, 64, [-14, 2, 0], 46) },
  { n: 'Knall von oben', f: oben }];
const anfang = () => k0 === 5 ? 2.8 : k0 === 7 ? WA : TA;
// Blick von schräg oben auf den Standort: Man sieht die Stoßwellen auf ihn zulaufen
function oben(t) {
  const hoch = innerHeight > innerWidth, flug = imFlug(), u = flug ? 0 : Math.min(1, Math.max(0, (t - WA) / (WE - WA))), x = XF - weg(t), v = flug ? 0 : ss(TP - .02, WE, t);      // v: zum Schluss folgt der Blick dem Auto ein Stück, damit Auto, Wellen und Standort zusammen im Bild bleiben
  return { ...kreis(hoch ? mi(-31, -26, u) : mi(-42, -34, u), hoch ? 36 : 29, mi(hoch ? 70 : 88, hoch ? 80 : 104, v), [mi(x - 13, hoch ? -20 : -14, v), 0, hoch ? -5 : -3], 46), fest: 1, oben: 1, v, s: wieder ? ss5(steig / NS) : 1 };
}
function regie(t) { if (document.body.classList.contains('idle')) return kreis(-36, 4.8, 13.4, [-2.4, .95, 0], 40); if (wieder) return oben(t); const [a, b, , , f] = abschnitt(t); return f(Math.min(1, Math.max(0, (t - a) / (b - a))), t); }
// Fester Standort. Bei stehendem Bild folgt der Blick dem Auto. In Echtzeit ist das unmöglich: Es schießt durchs Bild, der Kopf kommt erst danach herum.
function rand(t) { if (rate() < .4) { const x = XF - weg(t), e = t - TP; return { p: V3(x, ORTF[1], ORTF[2]), z: V3(-2 - 5 * ss(-.05, .2, e), 1.5, 0), f: mi(34, 66, Math.exp(-((e / .11) ** 2))), fest: 1 }; } return randblick(t); }
function randblick(t) { const x = XF - weg(t), e = t - TP;
  const h = takt || stand ? 1 : 0;      // im Ablauf bleibt der Blick stehen: Von hier steigt die Kamera gleich auf
  const w = (mi(innerHeight > innerWidth ? 7 : 13, 163, h * ss(.16, .85, e))) * Math.PI / 180; return { p: V3(x, ORTF[1], ORTF[2]), z: V3(x - Math.cos(w) * 20, 1.6 + .6 * ss(-3, 0, e) + 1.2 * h * ss(.2, 1, e), ORTF[2] + Math.sin(w) * 20), f: mi(24, 62, ss(-2.6, -.2, e)), fest: 1 };
}
function kamera(t) {
  let k = KAM[k0].f(t); const hoch = innerHeight > innerWidth, breit = kam.aspect;
  if (k.kr) { const w = k.w + dreh.a, h = Math.min(1.45, Math.max(.012, k.h + dreh.h)), d = Math.max(Math.cos(w) < 0 ? 11 * (Math.cos(w) * Math.cos(h)) ** 4 : 0, k.d * dreh.z * (hoch ? (kraefte ? 2.1 : document.body.classList.contains('idle') ? 1.95 : 1.7) : 1)); dreh.h = h - k.h; /* genau von hinten nicht ins Heck */ k = { ...k, p: V3(k.z.x + Math.cos(w) * Math.cos(h) * d, k.z.y + Math.sin(h) * d, k.z.z + Math.sin(w) * Math.cos(h) * d), r: k.fest ? 0 : .25 }; if (k.p.y < .35) k.p.y = .35; }
  else { const r = k.z.clone().sub(k.p), L = r.length(); const a = Math.atan2(r.z, r.x) - dreh.a, h0 = Math.asin(r.y / L), h = Math.min(1.4, Math.max(-1.4, h0 + dreh.h)); dreh.h = h - h0; k = { ...k, z: V3(k.p.x + Math.cos(h) * Math.cos(a) * L, k.p.y + Math.sin(h) * L, k.p.z + Math.cos(h) * Math.sin(a) * L), f: k.f * Math.min(1.5, Math.max(.3, dreh.z)) }; }
  if (k.r) { const s = k.r * .012 * ruhig * mi(1, 2.4, ss(.3, 1, rate())); k.p.x += zit(t, 1) * s; k.p.y += zit(t, 5) * s; k.p.z += zit(t, 9) * s; }
  if (k.fest && !(k.s < 1)) { const e = t - knallT, h = t - heckT, s = ((e > 0 ? Math.exp(-e * 8) : 0) + (h > 0 ? Math.exp(-h * 6) : 0)) * .09 * ruhig, L = k.z.distanceTo(k.p) / 20; k.p.y += zit(t * 1.4, 2) * s * .4; k.z.y += zit(t * 1.4, 6) * s * 6 * L; k.z.x += zit(t * 1.2, 4) * s * 5 * L; }      // die Stoßwelle trifft den Standort
  const weit = q => hoch ? Math.min(75, 2 * Math.atan(Math.tan(q.f * Math.PI / 360) * (q.kr ? 1.12 : 1.45)) * 180 / Math.PI) : q.f; kam.fov = weit(k);
  if (k.s < 1) { const r = randblick(t), a = r.z.sub(r.p).normalize(), b = k.z.clone().sub(k.p).normalize(); k.p.lerpVectors(r.p, k.p, k.s); k.z.copy(k.p).addScaledVector(a.lerp(b, k.s).normalize(), 20); kam.fov = mi(weit(r), kam.fov, k.s); }
  kam.position.copy(k.p); kam.lookAt(k.z); { // Bildmitte in den freien Bereich zwischen Anzeigen und Knöpfen rücken
    const idle = document.body.classList.contains('idle'), frei = document.body.classList.contains('frei'), flach = innerHeight <= 480; const dy = (frei ? 0 : flach ? (idle ? .02 : .15) : hoch ? (idle ? .06 : .03) : .07) - (k.v || 0) * (hoch ? .1 : .08), dx = idle && !hoch ? -.17 : 0; if (dx || dy) kam.setViewOffset(W, H, dx * W, dy * H, W, H); else kam.clearViewOffset(); }
  kam.updateProjectionMatrix(); kam.updateMatrixWorld(); return k;
}
const de = (x, n = 0) => x.toLocaleString('de-DE', { useGrouping: false, minimumFractionDigits: n, maximumFractionDigits: n });
const LAB = {}; for (const [n, tx, f] of [['schub', 'Schub', '#ff8a2b'], ['luft', 'Luftwiderstand', '#5ec8ff'], ['rest', 'Resultierende', '#7dff9a']]) { const e = document.createElement('div'); e.className = 'lab'; e.style.color = f; e.textContent = tx; e.hidden = true; document.body.append(e); LAB[n] = e; }
const WEL = [['Bugwelle', '#ff7f9f'], ['Heckwelle', '#b9a8ff'], ['Hier stehst du', '#fff']].map(([tx, f], i) => { const e = document.createElement('div'); e.className = 'lab' + (i > 1 ? ' ort' : ''); e.style.color = f; e.textContent = tx; e.hidden = true; document.body.append(e); return e; });
function meldung(m, k) {
  if (kraefte && !k.fest) return `Die Luft hält mit ${de(luft(tempo(t)) / 1e3)} kN dagegen. So viel wiegen ${de(luft(tempo(t)) / 9810)} Tonnen.`; if (wellen > .5) return 'Blaue Kreise: ausgesandter Schall. In Wirklichkeit ist er unsichtbar.';
  if (!$('warum').hidden) return ''; if (k.s < 1) return 'Und jetzt noch einmal, von oben.'; if (k.oben) return t < WA - .001 || t > WE + .001 ? 'Drück auf das Dreieck, dann kommt das Auto.' : !linien ? 'Achte auf die Kante, die über den Boden läuft. Das ist die Stoßwelle.' : t < knallT ? 'Die rote Linie ist die Bugwelle. Gleich ist sie bei dir.' : t < heckT ? 'Wo die Linie ankommt, knallt es.' : 'Die violette Linie ist die Heckwelle. Sie bringt den zweiten Knall.'; if (k.fest) { if (m < 1) return 'Hier kommt das Auto gleich vorbei.'; if (t < knallT) return 'Das Auto kommt, und es ist fast still. Es ist schneller als sein Schall.'; if (t < heckT + .5) return ''; return 'Erst jetzt kommt das Dröhnen der Triebwerke an.'; }
  if (k0 === 3 && m < .985) return 'Beide Nachbrenner laufen mit voller Kraft.'; if (m < .976) return 'In jeder Sekunde drei Fußballfelder weit.'; if (m < .999) return 'Am Auto wird die Luft schon schneller als der Schall.';
  if (m < 1.004) return 'Mach 1: Das Auto holt seinen eigenen Schall ein.'; return linien && k.kr ? 'Im Auto hört man keinen Knall. Er trifft jeden, über den die Linien laufen.' : 'Im Auto hört man keinen Knall. Er trifft jeden, an dem das Auto vorbeifährt.';
}
let gk = null;
function anzeige(k) {
  const v = tempo(t), m = v / C, a = besch(v), F = [schub(v), luft(v), boden(v), M * a].map(x => x / 1e3);
  $('kmh').innerHTML = de(v * 3.6) + '<small>km/h</small>'; $('mach').textContent = 'Mach ' + de(m, 3); $('mach').classList.toggle('ja', m >= 1); $('da').textContent = 'a = ' + de(a, 1) + ' m/s²'; $('dt').textContent = (t < 0 ? '−' : '+') + de(Math.abs(t), 1) + ' s'; { const q = rate(); $('lupe').textContent = stand || ausk ? '' : k.s < 1 ? 'Zeit läuft zurück' : k.oben && !takt ? LUPE + '-mal langsamer' : q > .97 ? 'Echtzeit' : de(1 / q, q > .4 ? 1 : 0) + '-mal langsamer'; $('lupe').classList.toggle('ja', q > .97); } $('kraft').hidden = !!k.fest;
  F.forEach((x, i) => { $('b' + (i + 1)).style.width = x / 2.4 + '%'; $('n' + (i + 1)).textContent = de(x) + ' kN'; }); const e = meldung(m, k); if (e !== gk) { $('ev').textContent = gk = e; if (kraefte) neu = true; /* Schilder nach dem neuen Text ausrichten */ } if (document.activeElement !== $('t') || laeuft) $('t').value = t;
}
// Der Knall als Schrift: so lange zu sehen, dass man ihn auch ohne Ton nicht verpasst
function knallbild(k) {
  $('warum').hidden = !(k.fest && t > heckT && (ausk > .5 || fertig)); $('warum').style.opacity = fertig ? 1 : Math.min(1, (ausk - .5) * 2.5);
  if (k.s < 1) { const a = 1 - (steig - .3) * 2; $('zaehl').hidden = true; $('knall').hidden = a <= 0; $('knall').style.opacity = Math.min(1, a); return; }      // beim Aufsteigen klingt die Schrift aus
  const q = k.oben && !takt ? 1 / LUPE : rate(), o = !!k.oben, e = (t - knallT) / q, an = !!k.fest && $('warum').hidden && (!fertig || o) && e >= 0 && (o || e < 1.5), K = $('knall'), Z = $('zaehl'); K.hidden = !an; K.classList.toggle('lupe', o);
  if (an) { K.firstElementChild.textContent = o ? (t < heckT ? 'Erster Knall!' : 'Zweiter Knall!') : 'Doppelknall!'; K.lastElementChild.textContent = o ? (t < heckT ? 'Die Bugwelle ist da.' : 'Die Heckwelle ist da.') : ton ? 'Bugwelle und Heckwelle' : 'Schalte den Ton ein, dann hörst du ihn.'; K.style.opacity = o ? 1 : Math.min(1, (1.5 - e) * 3); }
  const zu = linien && !!k.fest && t < knallT && t > (o ? WA - .001 : knallT - 3); Z.hidden = !zu; Z.classList.toggle('lupe', o); if (zu) { Z.firstElementChild.textContent = o ? `noch ${de(Math.max(0, XF - Ton.wellen(t, -ORTF[2])[0]))} m` : de(Math.ceil((knallT - t) * 10) / 10, 1) + ' s'; Z.lastElementChild.textContent = 'bis zum Knall'; }      // Countdown, von oben als Abstand der Bugwelle
}
const P = V3(0, 0, 0);
function marken(F, k) {
  const L = [], nah = kraefte && 8.5 * innerHeight / 2 / Math.tan(kam.fov * Math.PI / 360) / kam.position.distanceTo(MITTE) > 90;      // ist das Auto nur klein im Bild, genügen die Farben und die Werte unten
  for (const n in LAB) { const e = LAB[n]; if (!nah) { e.hidden = true; continue; } const g = pfeil[n]; P.copy(g.position); P.x += F[n] * (n === 'rest' ? 1 : .62); P.y += n === 'rest' ? .75 : .38; const dicht = P.distanceTo(kam.position) < 2; P.project(kam); e.hidden = dicht || P.z > 1 || Math.abs(P.x) > 1.25 || Math.abs(P.y) > 1 || !g.visible; if (!e.hidden) { const w = e.offsetWidth; L.push({ e, w, x: Math.min(innerWidth - w - 8, Math.max(8, (P.x * .5 + .5) * innerWidth - w / 2)), y: (-P.y * .5 + .5) * innerHeight - 16 }); } }
  { const m = tempo(t) / C, da = [linien && m > 1.006 && (k.oben || k.kr && kam.position.length() > 30) && !(k.s < 1), 0, k.oben && !(k.s < .55)]; da[1] = da[0]; const f = Ton.wellen(t, k.oben ? 24 : 13);      /* von oben stehen die Namen vorn an der Linie, sonst oben auf der Fläche */ WEL.forEach((e, i) => { if (da[i]) { if (i < 2) P.set(f[i] - weg(t), k.oben ? 0 : 13, k.oben ? -24 : 0); else P.set(XF - weg(t), 2 + 3 * (k.s ?? 1), ORTF[2]); P.project(kam); } e.hidden = !da[i] || P.z > 1 || Math.abs(P.x) > (i < 2 ? .97 : 1.1) || Math.abs(P.y) > 1; if (!e.hidden) { const w = e.offsetWidth; const x = Math.min(innerWidth - w - 8, Math.max(8, (P.x * .5 + .5) * innerWidth - w / 2)), y = (-P.y * .5 + .5) * innerHeight - 20, zu = i < 2 && y + 26 > $('zeit').getBoundingClientRect().top || (i < 2 ? ['knall', 'zaehl', 'data', 'warum'] : ['warum']).some(q => { if ($(q).hidden) return false; const b = document.createRange(); b.selectNodeContents($(q)); return [...(q === 'warum' ? $(q) : b).getClientRects()].some(r => x < r.right + 6 && x + w > r.left - 6 && y < r.bottom + 4 && y + 18 > r.top - 4); }); if (zu) e.hidden = true; else L.push({ e, w, x, y }); } }); }
  if (L.length) { const b = document.createRange(); b.selectNodeContents($('ev')); const q = b.getBoundingClientRect(); for (const a of L) if (a.y < q.bottom + 30 && a.x < q.right + 8) a.x = Math.min(innerWidth - a.w - 8, q.right + 8); }      // neben den Hinweistext rücken
  L.sort((a, b) => b.y - a.y).forEach((a, i) => { for (const b of L.slice(0, i)) if (a.x < b.x + b.w + 6 && b.x < a.x + a.w + 6) a.y = Math.min(a.y, b.y - 19); });      // was sich deckt, rückt eine Zeile höher
  { const W = L.filter(a => WEL.includes(a.e)), o = Math.min(6, ...W.map(a => a.y)); for (const a of W) a.y += 6 - o; }      // nicht über den oberen Rand hinaus
  for (const a of L) a.e.style.transform = `translate(${a.x}px,${a.y}px)`;
}
const pass = (m, z) => { fsM.material = m; ren.setRenderTarget(z); ren.render(fsS, kam); };
function zeichne() {
  const v = tempo(t), m = v / C, k = kamera(t);
  U.uWeg.value = weg(t); U.uV.value = v; U.uM.value = m; U.uAc.value = besch(v); U.uZeit.value = t; U.uBlur.value = k.fest ? 0 : Math.max(.16, v * rate() / 60 * .5); faehnchen.material.uniforms.uPix.value = 2 * Math.tan(kam.fov * Math.PI / 360) / H; const kreise = Math.max(wellen, linien && k.oben ? ss(0, 1.2, ausk) : 0); U.uKreise.value = kreise; fronten.material.uniforms.uR.value = k.oben ? mi(46, 96, k.s) : 46; U.uLin.value = linien ? k.fest ? 1 : k.kr ? .8 : .5 : 0; fronten.visible = linien && m > 1.0005; { const e1 = (t - knallT) / .056, e2 = (t - heckT) / .056; U.uOrt.value.set(XF - weg(t), ORTF[2], k.s < 1 ? 0 : e2 >= 0 ? Math.min(1, e2) % 1 : Math.min(1, Math.max(0, e1)) % 1, k.oben ? ss(.3, .7, k.s) : 0); }
  if (kreise) { const D = .02, i0 = Math.floor(t / D); for (let i = 0; i < 28; i++) { const te = (i0 - i) * D; U.uXe.value[i] = weg(te) - weg(t) + 3; U.uRe.value[i] = C * (t - te); } }
  raeder.forEach(r => { r.rotation.z = -(weg(t) / .432) % (Math.PI * 2); }); uGlut.value = 1; auto.position.y = .004 * zit(t, 3); auto.rotation.z = .0006 * zit(t * .5, 8);
  cam.uIP.value.copy(kam.projectionMatrixInverse); cam.uCW.value.copy(kam.matrixWorld); staub.uniforms.uNF.value.set(kam.near, kam.far); staub.uniforms.tTiefe.value = R0.depthTexture;
  // Steht die Kamera fest, verwischt nicht der Boden, sondern das Auto
  const lang = v * rate() / 60 * .5, N = k.fest && rate() > .3 ? Math.min(15, Math.round(lang * H / 2 / Math.tan(kam.fov * Math.PI / 360) / kam.position.length() / (6 * H / innerHeight))) : 0, wisch = N > 1 ? lang : 0; ende.uniforms.uA.value = wisch; ende.uniforms.uStark.value = !k.oben ? 1 : linien ? 2 : 4; auto.visible = flamme.visible = !wisch;
  ren.setRenderTarget(R0); ren.clear(); ren.render(szene, kam);
  if (wisch) { const x = kam.position.x; ren.setRenderTarget(RA); ren.clear(); const fr = fronten.visible; hg.visible = faehnchen.visible = fronten.visible = false; auto.visible = flamme.visible = true; lage.uniforms.a.value = 1 / N; for (let i = 0; i < N; i++) { kam.position.x = x + ((i + .5) / N - .5) * wisch; kam.updateMatrixWorld(); ren.setRenderTarget(RC); ren.clear(); ren.render(szene, kam); pass(lage, RA); } kam.position.x = x; kam.updateMatrixWorld(); hg.visible = faehnchen.visible = true; fronten.visible = fr; }
  pass(staub, RS);
  const b = bloom.uniforms; for (const [q, z, x, y, s] of [[R0, B1, 1 / B1.width, 0, 1], [B1, B2, 0, 1 / B1.height, 0], [B2, B3, .5 / B3.width, 0, 0], [B3, B4, 0, 1 / B3.height, 0]]) { b.t.value = q.texture; b.d.value.set(x, y); b.s.value = s; pass(bloom, z); }
  pass(ende, null);
  knallbild(k);      // vor den Schildern: sie weichen dem Countdown aus
  if (kraefte) { const f = { schub: stelle('schub', schub(v) / 1e3), luft: stelle('luft', -luft(v) / 1e3), boden: stelle('boden', -boden(v) / 1e3), rest: stelle('rest', M * besch(v) / 1e3) }; ren.setRenderTarget(RP); ren.clear(); ren.render(pfeile, kam); pass(ueber, null); marken(f, k); } else marken({}, k);
  return k;
}
// ---- Ablauf ----
let letzt = 0, dts = [], warT = t;
const FEST = () => k0 === 5 || k0 === 0;      // diese Kameras zeigen die Vorbeifahrt zum Schluss noch einmal in Zeitlupe
function schritt(d) {
  warT = t; if (imFlug()) { steig = Math.min(NS, steig + d); warT = t = rueck(steig); return; }
  t += d * rate(); if (wieder || k0 === 7) { if (t >= WE) { t = WE; ausk += d; if (ausk >= NE) schluss(); } } else if (FEST() && !takt) { if (t >= TU) { wieder = true; steig = 0; dreh = { a: 0, h: 0, z: 1 }; warT = t = TU; } } else if (t >= TE) { t = TE; schluss(); }
}
function bild(j) {
  requestAnimationFrame(bild); if (!bereit) return; const d = Math.min(.1, (j - letzt) / 1e3 || 0); letzt = j;
  if (laeuft) { schritt(d); neu = true; regeln(d); }
  if (!neu) { Ton.regle(ton && laeuft, 0, 1, 1); return; } neu = false; const k = zeichne(); if (!document.body.classList.contains('idle')) anzeige(k);
  if (ton) { const q = rate(), tief = .5 + .5 * Math.sqrt(q), lang = q < .3, uebr = x => k.fest && laeuft && warT < x && t >= x, sum = x => navigator.vibrate && navigator.vibrate(x);
    if (uebr(knallT)) { Ton.knall(0, 0, lang ? .7 : 1); if (!lang) Ton.knall(1, (heckT - knallT) / q, 1); sum(lang ? 90 : [40, 30, 160]); } if (lang && uebr(heckT)) { Ton.knall(1, 0, .7); sum(140); }      // in Zeitlupe jeder Schlag für sich, damit er zur Linie passt, auch nach einer Pause
    if (k.fest) { const [l, dp] = Ton.anOrt(ORTF[0], -ORTF[2], t); Ton.regle(laeuft, k.s < 1 ? l * Math.max(0, 1 - steig * 1.4) : l * (1 - .8 * ss(0, 1, ausk)), dp * tief, false); } else Ton.regle(laeuft, .8, tief, true); }
}
function regeln(d) { dts.push(d); if (dts.length < 45) return; const s = dts.sort((a, b) => a - b)[31]; dts = []; if (s > .036 /* 30 Bilder je Sekunde (iPhone im Stromsparmodus) genügen */ && stufe < GUETE.length - 1) { stufe++; mass(); } }
// Pause und Abspielen: auf allen Kräfte-Seiten dieselben Zeichen (gemeinsam/abspielknopf)
const ppZeig = (b, an, ende) => { const s = an ? 'Pause' : ende ? 'Von vorn abspielen' : 'Abspielen'; if (b.title === s) return; b.title = s; b.setAttribute('aria-label', s); b.querySelector('path').setAttribute('d', an ? 'M6 4.500h4v15H6zM14 4.500h4v15h-4z' : 'M7 4.500v15l13-7.500z'); };
const knopf = () => ppZeig($('play'), laeuft, fertig || k0 === 7 && t >= WE);
const halt = () => { laeuft = false; Ton.regle(false, 0, 1, 1); /* sofort: im verdeckten Tab ruht bild() */ if (!fertig) Ton.still(); /* am Ende darf der Knall ausklingen */ knopf(); }, schluss = () => { fertig = true; halt(); };
const einzeln = () => { if (wieder) { wieder = false; dreh = { a: 0, h: 0, z: 1 }; } };      // Wiederholung verlassen: Drehen heißt dort Kreisen, am Rand Umsehen
const los = () => { if (fertig || k0 === 7 && (t < WA || t >= WE)) { t = anfang(); einzeln(); ausk = 0; Ton.still(); } fertig = stand = false; if (ton) Ton.start(); laeuft = true; dts = []; knopf(); }, setze = x => { t = Math.min(TE, Math.max(TA, x)); einzeln(); ausk = 0; stand = true; fertig = false; halt(); fertig = t >= TE - .01; knopf(); neu = true; };
const waehle = (i, bleib) => { if (i !== k0 && wieder) { wieder = false; if (!bleib) { t = TA; fertig = false; } } k0 = i; dreh = { a: 0, h: 0, z: 1 }; neu = true; if (!bleib && !wieder && (i === 5 && (t < 2.8 || t > TP - .3) || i === 7 && (t < WA || t >= WE))) { t = anfang(); fertig = false; } if (!bleib && !wieder) ausk = 0; knopf(); if (!laeuft) stand = !fertig && t > TA;[...$('cams').children].forEach((b, n) => b.setAttribute('aria-pressed', n === i)); };
KAM.forEach((k, i) => { const b = document.createElement('button'); b.textContent = k.n; b.onclick = () => waehle(i); $('cams').append(b); });
$('play').onclick = () => laeuft ? halt() : los(); $('neu').onclick = () => { fertig = true; los(); neu = true; }; $('bumm').onclick = () => { takt = 0; tempoknopf(); if (!ton) $('ton').click(); waehle(5); fertig = true; los(); };
const TAKTE = [[0, 'Tempo: automatisch'], [1, 'Echtzeit'], [.1, 'Zeitlupe ⅒']], tempoknopf = () => { $('tempo').textContent = TAKTE.find(q => q[0] === takt)[1]; };
$('tempo').onclick = () => { takt = TAKTE[(TAKTE.findIndex(q => q[0] === takt) + 1) % 3][0]; if (!fertig) einzeln(); tempoknopf(); neu = true; };
const schalt = (b, f) => { $(b).onclick = () => { const a = $(b).getAttribute('aria-pressed') !== 'true'; $(b).setAttribute('aria-pressed', a); f(a); neu = true; }; };
schalt('pf', a => { kraefte = a; document.body.classList.toggle('kr', a); }); schalt('li', a => linien = a); schalt('wl', a => wellen = a ? 1 : 0); schalt('inf', a => { $('info').hidden = !a; }); schalt('ton', a => { ton = a; if (a) Ton.start(); else { Ton.regle(false, 0, 1, 1); Ton.still(); } });
const r = $('t'); r.min = TA; r.max = TE; r.oninput = () => setze(+r.value); const marke = (n, t) => { const q = (t - TA) / (TE - TA); $(n).style.left = `calc(16px + 13px + (100% - 58px) * ${q})`; }; $('zeit').style.setProperty('--m1', -TA / (TE - TA) * 100 + '%'); marke('m1', 0); marke('m2', TP);
// Ziehen dreht, zwei Finger oder Mausrad zoomen
{ const Z = new Map(); let ab = 0, ziehtAb = [0, 0]; const c = $('gl');
  c.onpointerdown = e => { Z.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); ziehtAb = [e.clientX, e.clientY]; };
  c.onpointermove = e => { const a = Z.get(e.pointerId); if (!a || document.body.classList.contains('idle') || imFlug()) return; if (k0 === 0) { if (Math.hypot(e.clientX - ziehtAb[0], e.clientY - ziehtAb[1]) < 8) return; if (wieder) waehle(7, true); else { const q = rate(); waehle(1, true); if (q < .5 && !takt && !stand) { takt = .1; tempoknopf(); } } }/* wer in der Regie zieht, übernimmt die Kamera */ const dx = e.clientX - a[0], dy = e.clientY - a[1]; Z.set(e.pointerId, [e.clientX, e.clientY]); if (Z.size === 1) { const kr = KAM[k0].f(t).kr, s = kr ? .0052 : .0028; dreh.a += dx * s; dreh.h += dy * s * (kr ? 1 : 1); } else { const [p, q] = [...Z.values()], n = Math.hypot(p[0] - q[0], p[1] - q[1]); if (ab) dreh.z = Math.min(8, Math.max(.35, dreh.z * ab / n)); ab = n; } neu = true; };
  const weg_ = e => { Z.delete(e.pointerId); ab = 0; }; c.onpointerup = c.onpointercancel = weg_; c.onwheel = e => { e.preventDefault(); dreh.z = Math.min(8, Math.max(.35, dreh.z * Math.exp(e.deltaY * .001))); neu = true; }; }
$('gl').addEventListener('webglcontextrestored', () => { const e = umgebung(ren); auto.traverse(o => { if (o.material && o.material.envMap) o.material.envMap = e; }); ren.shadowMap.needsUpdate = true; neu = true; });      // Browser hat den Grafikspeicher geleert: Spiegelung und Schatten neu rechnen
addEventListener('resize', mass); addEventListener('orientationchange', mass);
document.addEventListener('visibilitychange', () => { if (document.hidden && laeuft) halt(); });
addEventListener('keydown', e => { if (e.target === r && e.code !== 'Space' || document.body.classList.contains('idle')) return; if (e.code === 'Space' && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) $('play').click(); } if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') setze(t + (e.code === 'ArrowLeft' ? -.05 : .05)); });
$('go').onclick = () => { document.body.classList.remove('idle'); $('intro').hidden = true; t = TA; stand = false; ton = true; $('ton').setAttribute('aria-pressed', true); Ton.start(); waehle(0); los(); };
// ---- Laden ----
(async () => {
  try {
    if (!ren.capabilities.isWebGL2) throw Error('Dieser Browser kann die Szene nicht zeigen.');
    const TL = new THREE.TextureLoader(), tx = (n, w, a) => TL.loadAsync(DATEI(n)).then(q => { if (w) q.wrapS = q.wrapT = THREE.RepeatWrapping; q.anisotropy = a || 1; q.colorSpace = THREE.NoColorSpace; return q; });
    const an = ren.capabilities.getMaxAnisotropy(), [b, g, s] = await Promise.all([tx('berge.webp'), tx('boden.jpg', 1, Math.min(16, an)), tx('schatten.webp'), ladeStaub(DATEI)]);
    b.wrapS = THREE.RepeatWrapping; b.premultiplyAlpha = false; s.generateMipmaps = false; s.minFilter = THREE.LinearFilter; U.tBerge.value = b; U.tBoden.value = g; U.tSchatten.value = s;
    await ladeAuto(DATEI, umgebung(ren)); ren.shadowMap.needsUpdate = true; [knallT, heckT] = Ton.ankunft(ORTF[0], -ORTF[2]);
    mass(); waehle(0); k0 = 5; for (const x of [TP - .04, TP + .3]) { t = x; stand = false; zeichne(); } k0 = 7; zeichne(); k0 = 0; bereit = true; t = -2.6; neu = true;      /* die Vorbeifahrt einmal vorab zeichnen, damit sie später nicht stockt */ $('go').textContent = 'Losfahren'; $('go').disabled = false; requestAnimationFrame(bild);
  } catch (e) { $('go').textContent = 'Konnte nicht geladen werden'; console.error(e); }
})();
