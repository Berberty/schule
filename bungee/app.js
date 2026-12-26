// Bungee-Sprung: Ablauf, Kameras, Anzeigen. Der ganze Sprung ist vorab gerechnet, angezeigt wird immer der Zustand zur Zeit t.
import * as THREE from 'three';
import {MeshoptDecoder} from '../saturn-v/lib/addons/libs/meshopt_decoder.module.js';
import {rechne, bei, seil, T0, HZ, G, LK, LA, BODEN, ANKER} from './physik.js?v=7a262e50';
import {SUN, U, himmel, gelaende, baeume, bruecke} from './welt.js?v=7a262e50';
import {Springer, Seil, lage} from './mensch.js?v=7a262e50';
import {Ton} from './ton.js?v=7a262e50';
import {kugel} from './planeten.js?v=7a262e50';
const body = document.body.classList;
const $ = i => document.getElementById(i), V = (x, y, z) => new THREE.Vector3(x, y, z), DATEI = n => new URL('daten/' + n + '?v=7a262e50', import.meta.url).href;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const phone = matchMedia('(pointer:coarse)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, komma = (x, n = 0) => x.toFixed(n).replace('.', ',');
{ const p = document.createElement('canvas').getContext('webgl2'); if (!p) { const g = $('go'); g.textContent = 'Dieses Gerät kann die 3D-Ansicht nicht zeigen (WebGL 2 fehlt).'; g.style.cssText += ';white-space:normal;height:auto;padding:12px 18px;line-height:1.3'; throw new Error('WebGL 2 fehlt'); } p.getExtension('WEBGL_lose_context')?.loseContext(); }

const ren = new THREE.WebGLRenderer({canvas: $('gl'), antialias: true, powerPreference: 'high-performance'});
ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.35; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, .06, 30000);
const sonne = new THREE.DirectionalLight(new THREE.Color(1, .93, .82), 4.6); sonne.castShadow = true; sonne.shadow.mapSize.set(1024, 1024); sonne.shadow.bias = -.0006; sonne.shadow.normalBias = .012; Object.assign(sonne.shadow.camera, {left: -2.2, right: 2.2, top: 2.2, bottom: -2.2, near: 1, far: 30}); scene.add(sonne, sonne.target);
const guete = {st: 0, dpr: Math.min(devicePixelRatio || 1, phone ? 1.75 : 1.75), sum: 0, n: 0};
// Wie dicht die Bäume gezeichnet werden. Auf schwachen Geräten weniger; der Übergang geht langsam, damit der Wald nicht springt. Der Überblick und das quer gehaltene Handy zeigen sehr viele Bäume zugleich, dort reicht weniger.
const DICHT = [1.7, .7], DPR0 = guete.dpr; let dicht = DICHT[0], klein = false, schwach = false; const dichte = () => dicht * (blick === 'alles' || phone && innerWidth > innerHeight ? .65 : 1), laubig = () => { dicht += (DICHT[klein || schwach ? 1 : 0] - dicht) * .02; return dichte(); };
const rand = {l: 0, u: 0};      // Platz neben den Ansichtsknöpfen, für die Beschriftung der Pfeile
function groesse() { const w = innerWidth, h = innerHeight; ren.setPixelRatio(guete.dpr); ren.setSize(w, h, false); cam.aspect = w / h; const r = $('sicht').getBoundingClientRect(); rand.l = r.left; rand.u = r.width ? r.bottom + 4 : 0; kurveZeichnen(); }

// ---- Zustand ----
const HAERTE = [[20, 'sehr weich'], [27, 'weich'], [36, 'mittel'], [48, 'hart'], [75, 'sehr hart'], [120, 'extra hart']];
// Gleiche Schlucht, gleiche Luft, nur die Fallbeschleunigung g (m/s²) ist eine andere
const ORTE = {mond: {g: 1.62, n: 'Mond', wie: 'ein Sechstel'}, mars: {g: 3.71, n: 'Mars', wie: 'gut ein Drittel'}, erde: {g: G, n: 'Erde', wie: 'wie gewohnt'}, jupiter: {g: 24.8, n: 'Jupiter', wie: 'das 2½-Fache'}};
const par = {m: 60, L: 30, D: 27, ort: 'erde', g: G}, seilErde = {L: 30, D: 27}; let R, E, S, t = T0, tempo = 1, laeuft = false, blick = 'ich', kraefte = false, fertig = false, springer, gummi, sack, wasserteile, hSchnell = 0, letzteF = 0, herz = 0, warPlatsch = false, haltBei = null, gezeigt = false, neu = false, tipp = null, geliehen = false;      // geliehen: die Ansicht hat das Programm gewählt, nicht der Finger
const frei = {ax: 0, ay: 0, r: 4.6, ich: [0, 0]};         // vom Finger verstellte Blickrichtung
let wald, wasser; const ton = new Ton();
const erde = () => par.ort === 'erde', auf = () => erde() ? 'auf der Erde' : 'auf dem ' + ORTE[par.ort].n;
function neuRechnen() { R = rechne(par); E = erde() ? null : rechne({...par, g: G}); S = seil(R); if (springer) springer.kleid(R.puppe); if (gummi) { gummi.L.value = par.L; gummi.dicke = .036 + .0165 * Math.sqrt(par.D / 27); } hSchnell = 0; kurveZeichnen(); }

// Spiegelbild der Schlucht fürs Wasser und Umgebungslicht für den Springer, ohne alles, was sich bewegt
let kz, licht; function umgebung() {
  const weg = [wasser, springer?.g, gummi?.mesh, sack, wasserteile?.p, ...Object.values(PF).map(f => f.g)].filter(o => o?.visible); for (const o of weg) o.visible = false; scene.environment = null;
  kz ||= new THREE.WebGLCubeRenderTarget(phone ? 256 : 384, {type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter}); const kc = new THREE.CubeCamera(.5, 20000, kz); kc.position.set(0, 1.5, 10); wald.rundum(kc.position); kc.update(ren, scene); U.kub.value = kz.texture; wasser.material.uniforms.da.value = 1; wasser.visible = true;
  const kz2 = new THREE.WebGLCubeRenderTarget(128, {type: THREE.HalfFloatType}), kc2 = new THREE.CubeCamera(.5, 20000, kz2); kc2.position.set(0, 55, 14); wald.rundum(kc2.position); kc2.update(ren, scene); const pm = new THREE.PMREMGenerator(ren); licht?.dispose(); licht = pm.fromCubemap(kz2.texture); scene.environment = licht.texture; pm.dispose(); kz2.dispose(); for (const o of weg) o.visible = true;
}
$('gl').addEventListener('webglcontextrestored', () => { if (springer) umgebung(); });      // Diese Bilder kommen nach einem Verlust der Grafik nicht von selbst wieder (Handy im Hintergrund)
// ---- Laden ----
async function laden() {
  await MeshoptDecoder.ready; klein = ren.capabilities.maxTextureSize < 4096 || (navigator.deviceMemory && navigator.deviceMemory < 4); if (klein) dicht = DICHT[1]; const TL = new THREE.TextureLoader();
  const tex = (n, o = {}) => new Promise((r, j) => TL.load(DATEI(n), x => { x.flipY = false; x.colorSpace = o.lin ? THREE.NoColorSpace : THREE.SRGBColorSpace; if (o.kachel) x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = o.ani || 4; x.generateMipmaps = true; x.minFilter = THREE.LinearMipmapLinearFilter; r(x); }, undefined, () => j(new Error(n))));
  const [buf, boden, beton, zweige, fein, wellen, so, hi] = await Promise.all([fetch(DATEI('bungee.bin')).then(r => { if (!r.ok) throw new Error('bungee.bin'); return r.arrayBuffer(); }), tex(klein ? 'gelaende2.webp' : 'gelaende.webp', {ani: 8}), tex('bruecke.webp', {ani: 8}), tex('zweige.webp'), tex('fein.webp', {lin: 1, kachel: 1, ani: 8}), tex('wellen.webp', {lin: 1, kachel: 1, ani: 8}), tex('sonne.webp', {lin: 1}), tex('himmel.webp').catch(() => null)]);
  const jl = new DataView(buf).getUint32(0, true), D = {}; for (const k of JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl)))) { const e = new Uint8Array(buf, 4 + jl + k.ab, k.lang), z = new Uint8Array(k.n * k.st); k.art === 'v' ? MeshoptDecoder.decodeVertexBuffer(z, k.n, k.st, e) : MeshoptDecoder.decodeIndexBuffer(z, k.n, 4, e); D[k.name] = {...k, daten: z}; }
  U.fein.value = fein; U.wellen.value = wellen; U.sonne.value = so;
  const sky = himmel(scene); if (hi) { hi.wrapS = THREE.RepeatWrapping; U.himmel.value = hi; sky.material.uniforms.da.value = 1; }
  const gel = gelaende(scene, D.gelaende, boden); wasser = gel.wasser; wald = baeume(scene, D, zweige); bruecke(scene, D, beton); umgebung();
  springer = new Springer(D); scene.add(springer.g); gummi = new Seil(); scene.add(gummi.mesh);
  sack = sandsack(); scene.add(sack); wasserteile = tropfen(); scene.add(wasserteile.p); pfeileBauen(); neuRechnen(); groesse();
}
// ---- Sandsack für die Seilprobe ----
function sandsack() {
  const g = new THREE.Group(), geo = new THREE.SphereGeometry(1, 36, 28), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const e = 3.2, k = Math.pow(Math.pow(Math.abs(x), e) + Math.pow(Math.abs(y), e) + Math.pow(Math.abs(z), e), -1 / e), f = 1 + .035 * Math.sin(x * 9 + y * 5) * Math.sin(z * 8 - y * 7) + .02 * Math.sin(y * 31 + x * 3), w = .235 * (1 - .10 * y + .06 * Math.cos(y * 3)); p.setXYZ(i, x * k * w * f, y * k * .46, z * k * w * f); } geo.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({color: 0x9a7a4a, roughness: .95}); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying float vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vW=(modelMatrix*vec4(position,1.)).y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying float vW;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat an=atan(vP.z,vP.x);diffuseColor.rgb*=.86+.14*sin(an*190.)*sin(vP.y*420.);diffuseColor.rgb*=.9+.15*sin(vP.y*7.+an*2.);').replace('#include <tonemapping_fragment>', 'if(vW<0.){float w=-vW*2.6;gl_FragColor.rgb=gl_FragColor.rgb*exp(-w*vec3(1.1,.30,.36))+vec3(.006,.10,.095)*(1.-exp(-w*.9));}\n#include <tonemapping_fragment>'); };
  const a = new THREE.Mesh(geo, m); a.castShadow = a.receiveShadow = true; g.add(a); const gm = new THREE.MeshStandardMaterial({color: 0x15161a, roughness: .7}); for (const r of [0, Math.PI / 2]) { const b = new THREE.Mesh(new THREE.TorusGeometry(.33, .014, 8, 40), gm); b.scale.set(.75, 1.45, 1.6); b.rotation.y = r; b.castShadow = true; g.add(b); } const u = new THREE.Mesh(new THREE.TorusGeometry(.252, .016, 8, 40), gm); u.rotation.x = Math.PI / 2; g.add(u); const st = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .46, 8), gm); st.position.y = -.68; g.add(st); g.visible = false; return g;
}
// ---- Wassertropfen beim Eintauchen ----
function tropfen() {
  const n = 3600, g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), A = new Float32Array(n * 4); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { const a = r() * 6.283, st = r() < .35, k = st ? r() * .22 : .55 + .45 * Math.pow(r(), .7), fz = Math.floor(a * 3.2) * 1.7, v = (st ? 4 + 8.5 * r() : (2.2 + 4.6 * r()) * (1 + .35 * Math.sin(fz))) , q = r(); A.set([Math.cos(a) * 3.1 * k, v, Math.sin(a) * 3.1 * k, .35 + 1.1 * q * q * q], i * 4); P.set([a, k, r()], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('a', new THREE.BufferAttribute(A, 4)); const u = {zt: {value: -1}, gh: {value: 4.9}, ort: {value: V(0, 0, 0)}, px: {value: 800}};
  const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, uniforms: u, vertexShader: 'attribute vec4 a;uniform float zt,px,gh;uniform vec3 ort;varying float al;void main(){float t=zt;vec3 p=ort+vec3(a.x*t,a.y*t-gh*t*t,a.z*t)+vec3(cos(position.x),0.,sin(position.x))*(.18+.12*position.z);al=step(0.,t)*step(0.,p.y)*(1.-smoothstep(1.1,2.2,t));vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*.052*a.w*(1.+1.2*t)/-q.z,1.,40.);}', fragmentShader: 'varying float al;void main(){vec2 e=gl_PointCoord-.5;float r=length(e*vec2(2.1,1.));float a=al*smoothstep(.5,.1,r)*.62;if(a<.01)discard;gl_FragColor=vec4(vec3(.80,.88,.91)*(1.05-.5*(e.y+.5)),a);\n#include <colorspace_fragment>\n}'});
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 12; p.visible = false; return {p, u};
}
// ---- Kraftpfeile: setzen im Schwerpunkt an ----
const PF = {}; const FARBE = {S: 0xff8a2b, G: 0xf6f3ec, L: 0x6fd6e8};
function pfeileBauen() { for (const k of ['S', 'G', 'L']) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({color: FARBE[k], toneMapped: false, depthTest: false, transparent: true, opacity: .96}), s = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 14).translate(0, .5, 0), m), h = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 18).translate(0, .5, 0), m); s.renderOrder = h.renderOrder = 20; g.add(s, h); g.visible = false; scene.add(g); PF[k] = {g, s, h}; } }
function pfeil(k, ort, ri, l, dick, kraft) { const p = PF[k]; if (!kraefte || blick === 'ich' || l < .04) { p.g.visible = false; $('l' + k).hidden = true; return; } p.g.visible = true; p.g.position.copy(ort); p.g.quaternion.setFromUnitVectors(V(0, 1, 0), ri); const kopf = Math.min(l * .5, dick * 6.5); p.s.scale.set(dick, l - kopf, dick); p.h.scale.set(dick * 2.5, kopf, dick * 2.5); p.h.position.y = l - kopf; const q = ort.clone().addScaledVector(ri, l * (k === 'L' ? 1.05 : .78)).project(cam), e = $('l' + k); e.hidden = q.z > 1 || blick === 'ich' || k === 'L' && l < (blick === 'alles' ? 4 : .12); const x = (q.x * .5 + .5) * innerWidth + 14, y = (-q.y * .5 + .5) * innerHeight - 9, zahl = Math.round(kraft / 10) * 10 + ' N', platz = (y < rand.u ? rand.l : innerWidth) - 4 - x, w = e.firstChild.length; e.lastElementChild.textContent = 8.4 * (w + zahl.length) > platz ? '' : zahl; if (7.6 * w > platz + 14) e.hidden = true; e.style.transform = `translate(${cl(x, 4, innerWidth - 80)}px,${cl(y, 60, innerHeight - 40)}px)`; }

// ---- Zeichnen eines Zeitpunkts ----
const zuletzt = {p: V(), f: 0}; let zoom = 1;
function zustand(tt) {
  const echt = R.ok, nass = !echt && R.tNass !== undefined && tt > R.tNass ? tt - R.tNass : 0, b = bei(R, nass ? R.tNass : tt); springer.g.visible = echt; sack.visible = !echt; let y = b.y;
  if (nass) { const k = Math.exp(-nass * 6); y = b.y - .85 * (1 - k); b.v *= k; b.n = par.g / G + (b.n - par.g / G) * k; b.F *= k; b.W = 0; }      // das Wasser bremst den Sandsack
  const g = b.F / (par.m * G);
  if (echt) {
    const an = ss(-1.1, -.9, tt), hocke = b.bein, fl = ss(-.22, .25, tt), oben = R.tTief ? ss(.35, .02, g) * ss(R.tTief + .8, R.tTief + 1.8, tt) : 0, z = b.arm;
    const ich = blick === 'ich' && !body.contains('idle'), hf = fl * (1 - z) * (1 - oben), hz = fl * z * (1 - oben * .7); springer.haltung({stand: (1 - fl) * (1 - hocke), hocke: (1 - fl) * hocke, [ich ? 'ichflug' : 'flug']: hf, [ich ? 'ichzug' : 'zug']: hz, schweb: fl * oben}, tt, fl * (.16 + .25 * oben));
    const gier = R.tSeil ? .5 * Math.sin(Math.max(0, tt - R.tSeil) * .55) * ss(R.tSeil, R.tSeil + 2, tt) : 0; b.gier = gier; lage(springer.g, b, gier); springer.flatter.value = ss(8, 30, b.v) * (calm ? .4 : 1); springer.zeit.value = tt;
  } else { sack.position.set(0, y, b.z); sack.rotation.set(b.th, 0, 0); }
  const f = ((nass ? R.tNass : tt) - T0) * HZ, l = Math.hypot(b.fuss[1] - ANKER[1], b.fuss[2] - ANKER[2]); gummi.setze(S, f, Math.max(1, l / par.L), b.y - y);
  const tief = ss(8, 34, b.y); sonne.intensity = 4.6 * mix(.05, 1, ss(SCHATT - 1.5, SCHATT + 1.5, b.y)); scene.environmentIntensity = mix(.62, 1.05, ss(5, 80, b.y));
  sonne.target.position.set(0, b.y + .1, b.z); sonne.position.copy(sonne.target.position).addScaledVector(SUN, 14);
  const r = .42 + Math.max(0, b.y) * .0046; U.schat.value.set(-b.y * SUN.x / SUN.y, b.z - b.y * SUN.z / SUN.y, r, b.y > SCHATT ? .85 * Math.min(1, (.5 / r) ** 2) : 0);
  if (nass) { U.spr.value.set(0, b.z, 0, nass); wasserteile.p.visible = true; wasserteile.u.zt.value = nass; wasserteile.u.gh.value = par.g / 2; wasserteile.u.ort.value.set(0, 0, U.spr.value.y); wasserteile.u.px.value = innerHeight * guete.dpr; } else { U.spr.value.w = -1; wasserteile.p.visible = false; }
  b.yy = y; b.g = g; return b;
}
const SCHATT = 3;
function kamera(b, dt) {
  const hoch = innerHeight > innerWidth, w = V(0, b.yy, b.z); let fov = 62; cam.up.set(0, 1, 0);
  if (blick === 'ich') {
    const a = ss(-1.5, -.35, t), n = ss(-.1, .85, t); let phi = mix(mix(.12, .62, a), 1.50, n); const oben = R.tTief ? ss(R.tTief + 3, R.tTief + 5, t) : 0; phi -= oben * .22;
    const sch = calm ? 0 : ss(12, 28, b.v) * .0042, wk = [Math.sin(t * 31) * sch + Math.sin(t * 47) * sch * .6, Math.cos(t * 37) * sch], roll = (b.gier || 0) * .55 * (calm ? 0 : 1) + frei.ich[0] * (n > .5 ? 1 : 0), gi = frei.ich[0] * (n > .5 ? 0 : 1); phi = cl(phi + frei.ich[1] + wk[1], -1.2, 2.9);
    const d = V(Math.sin(gi) * Math.cos(phi) + wk[0], -Math.sin(phi), Math.cos(gi) * Math.cos(phi)), up = V(0, Math.cos(phi), Math.sin(phi)); up.applyAxisAngle(d.clone().normalize(), roll);
    const kopf = V(0, b.yy + Math.cos(b.th) * (LK - .13), b.z + Math.sin(b.th) * (LK - .13)); cam.position.copy(kopf).addScaledVector(d, mix(.10, -.24, n)).addScaledVector(up, .13 * n); cam.up.copy(up); cam.lookAt(cam.position.clone().add(d)); fov = (hoch ? 84 : 72) + 5 * ss(14, 28, b.v);
  } else if (blick === 'daneben') {
    const lang = kraefte ? Math.max(0, b.g * masstab() - 2.6) : 0, a = 1.12 + frei.ax, e = .10 + frei.ay, r = frei.r * (hoch ? 1.25 : 1) * (1 + .22 * lang), z = w.clone().add(V(0, kraefte ? .45 : 0, 0)); cam.position.set(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r).add(z); if (cam.position.y < .5) cam.position.y = .5; const v = innerHeight, un = .12 - .055 * lang; cam.lookAt(z.add(V(0, -r * un * (hoch ? 1 : .6), 0))); fov = hoch ? 58 : 46;
  } else if (blick === 'bruecke') {      // über das Geländer gebeugt, neben der Absprungkante
    cam.position.set(1.62 + frei.ax * .15, 101.55, 7.95); const z = w.clone(); z.y -= .3; const k = ss(-.3, 1.3, t), d = cam.position.distanceTo(z), r = z.sub(cam.position).normalize().multiplyScalar(1 - .2 * k).addScaledVector(V(-.03, -1, .02), .2 * k); cam.up.set(0, 1 - k, .25 + .75 * k).normalize(); cam.lookAt(r.add(cam.position)); fov = mix(hoch ? 78 : 62, 24, ss(3, 70, d));
  } else { const a = -.17 + frei.ax * .6; cam.position.set(cl(Math.sin(a) * 100, -26, 22), 47 + frei.ay * 40, 8 + Math.cos(a) * 100); cam.lookAt(0, hoch ? 21 : 33, 6); fov = hoch ? 80 : 76; }
  if (Math.abs(cam.fov - fov) > .01 || cam.aspect !== zuletzt.f) { cam.fov = fov; zuletzt.f = cam.aspect; cam.updateProjectionMatrix(); }
  const nah = blick === 'ich' ? .22 : blick === 'bruecke' ? .1 : .2; if (cam.near !== nah) { cam.near = nah; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); wald.waehle(cam, laubig());
  for (const n of ['helm', 'visier']) springer.teile[n].visible = blick !== 'ich';
}
function anzeigen(b) {
  const kg = b.n * par.m; $('wv').textContent = Math.round(b.v * 3.6); const h = Math.max(0, R.ok ? Math.min(b.y - LA, b.y + Math.cos(b.th) * LK) : b.yy - .45); $('wh').textContent = Math.round(h); $('kg').textContent = Math.round(kg); $('wer').textContent = R.puppe ? 'Puppe wirkt wie' : R.ok ? 'Du fühlst dich' : 'Sack wirkt wie';
  $('mal').textContent = b.n < .2 * par.g / G ? 'fast schwerelos' : b.n < .93 ? 'leichter' : b.n < 1.08 ? 'normal schwer' : komma(b.n, 1) + '-mal so schwer';
  const F = [[1, b.F], [2, par.m * par.g], [3, b.W]], voll = Math.max(3, R.FMax / (par.m * G) || 0) * par.m * G; for (const [i, x] of F) { $('b' + i).style.width = cl(x / voll) * 100 + '%'; $('n' + i).textContent = Math.round(x / 10) * 10 + ' N'; } zeiger(kg);
  const gr = (blick === 'alles' ? 9.47 : 1) * masstab(), di = blick === 'alles' ? .42 : .028, o = V(0, b.yy, b.z), zug = V(0, ANKER[1] - b.fuss[1], ANKER[2] - b.fuss[2]).normalize(), i = Math.min(R.y.length - 2, Math.max(0, (t - T0) * HZ | 0)), ri = V(0, R.y[i] - R.y[i + 1], R.z[i] - R.z[i + 1]); if (ri.length() > 1e-6) ri.normalize(); else ri.set(0, 1, 0);
  pfeil('S', o, zug, b.g * gr, di, b.F); pfeil('G', o, V(0, -1, 0), t < 0 ? 0 : gr * par.g / G, di, par.m * par.g); pfeil('L', o, ri, b.W / (par.m * G) * gr, di * .8, b.W);
  const e = $('lE'); e.hidden = blick !== 'alles' || !E || t > (E.tNass ?? E.ende); if (!e.hidden) { const q = bei(E, t), p = V(0, q.y, q.z).project(cam), y = (-p.y * .5 + .5) * innerHeight, re = y < 200; e.className = re ? 'lab re' : 'lab'; e.style.transform = `translate(${(p.x * .5 + .5) * innerWidth}px,${y}px) translate(${re ? 0 : '-100%'},-50%)`; }
}
// Länge der Kraftpfeile: Meter je Erdgewicht, auf der Erde .95; bei sehr großen Kräften kleiner, damit sie ins Bild passen
const masstab = () => .95 * Math.sqrt(Math.min(1, 3.4 / (R.FMax / (par.m * G) || 1)));
// ---- Waage ----
const wi = kg => (-225 + 270 * cl(kg / (skala()), 0, 1.02)) * Math.PI / 180; function skala() { return Math.ceil(par.m * Math.max(3.5, R.nMax * 1.02) / 50) * 50; }
function waageBauen() {
  const m = skala(), st = m > 350 ? 20 : 10; let h = '<circle cx="60" cy="60" r="57" fill="#0d1a3a" fill-opacity=".82" stroke="#4a62ab" stroke-width="2"/>'; const P = (w, r) => [60 + Math.cos(w) * r, 60 + Math.sin(w) * r].map(x => x.toFixed(1)).join(' ');
  for (let k = 0; k <= m; k += st) { const w = wi(k), g = k % (st * 5) === 0; h += `<path d="M${P(w, 53)}L${P(w, g ? 44 : 49)}" stroke="#f4f7ff" stroke-width="${g ? 2.2 : 1}" stroke-opacity="${g ? 1 : .6}"/>`; if (g) { const [x, y] = P(w, 34).split(' '); h += `<text x="${x}" y="${+y + 4}" text-anchor="middle" font-size="12.500" font-weight="600" fill="#f4f7ff" font-family="Barlow Condensed,sans-serif">${k}</text>`; } }
  const w = wi(par.m); h += `<path d="M${P(w, 57)}L${P(w - .09, 65)}L${P(w + .09, 65)}Z" fill="#ffc52e" transform="translate(0 0)"/><path d="M${P(w, 54)}L${P(w, 41)}" stroke="#ffc52e" stroke-width="4"/><text x="60" y="98" text-anchor="middle" font-size="13" fill="#f4f7ff" font-family="Barlow,sans-serif">kg</text><g id="nadel"><path d="M57.800 60L60 14L62.200 60Z" fill="#ff8a2b"/><circle cx="60" cy="60" r="5.500" fill="#ff8a2b"/></g>`; $('uhr').innerHTML = h;
}
function zeiger(kg) { const n = $('nadel'); if (n) n.setAttribute('transform', `rotate(${(wi(kg) * 180 / Math.PI + 90).toFixed(1)} 60 60)`); }
// ---- Zeitregler: die Kurve der Seilkraft ist zugleich der Regler ----
function kurveZeichnen(nur) {
  const c = $('kurve'); if (!R || !c.clientWidth) return; const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); const X = q => 8 + (w - 16) * (q - T0) / (R.ende - T0), mg = par.m * par.g, mx = Math.max(3, R.nMax, E ? E.nMax : 0) * par.m * G, Y = F => h - 5 - (h - 20) * F / mx;
  x.fillStyle = 'rgba(13,26,58,.72)'; x.beginPath(); x.roundRect ? x.roundRect(0, 0, w, h, 10) : x.rect(0, 0, w, h); x.fill();
  const bahn = (bis, f) => { x.beginPath(); x.moveTo(X(T0), Y(0)); for (let i = 0; i < R.t.length; i += 6) { if (R.t[i] > Math.min(bis, R.tNass ?? R.ende)) break; x.lineTo(X(R.t[i]), Y(R.F[i])); } x.lineTo(X(Math.min(bis, R.tNass ?? R.ende)), Y(0)); x.closePath(); x.fillStyle = f; x.fill(); }; bahn(1e9, 'rgba(255,138,43,.30)'); bahn(t, 'rgba(255,138,43,.95)');
  if (E) { let u = 0; x.beginPath(); for (let i = 0; i < E.t.length && E.t[i] < Math.min(R.ende, E.tNass ?? E.ende); i += 6) { x.lineTo(X(E.t[i]), Y(E.F[i])); u = i; } x.strokeStyle = 'rgba(140,190,255,.95)'; x.lineWidth = 1.8; x.stroke(); }
  x.strokeStyle = 'rgba(246,243,236,.85)'; x.setLineDash([5, 4]); x.lineWidth = 1.5; x.beginPath(); x.moveTo(8, Y(mg)); x.lineTo(w - 8, Y(mg)); x.stroke(); x.setLineDash([]); x.fillStyle = '#f6f3ec'; x.font = '600 13px "Barlow Condensed",sans-serif'; x.textAlign = 'left'; x.fillText(R.ok && !R.puppe ? 'dein Gewicht' : 'Gewicht', 12, Y(mg) - 4); x.fillStyle = '#ffb070'; const kx = Math.min(w - 48, X(R.tTief || 5)), beide = w > 238; if (beide) { x.textAlign = 'center'; x.fillText('Kraft im Seil', kx, 13); }
  if (E && E.ok) { x.fillStyle = '#a9cbff'; const spaet = E.tTief > R.tTief; x.textAlign = spaet ? 'left' : 'right'; x.fillText('Erde', spaet ? X(E.tTief) + 8 : Math.min(X(E.tTief) - 8, beide ? kx - 36 : w), Math.max(12, Y(E.FMax) - 3)); }
  x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(t), 2); x.lineTo(X(t), h - 2); x.stroke(); x.fillStyle = '#ffc52e'; x.beginPath(); x.arc(X(t), h - 9, 7, 0, 7); x.fill();
}
$('regler').addEventListener('input', e => { const v = e.target.value / 1000, w = $('kurve').clientWidth; t = T0 + (R.ende - T0) * v; laeuft = false; haltWeg(); knoepfe(); satz(''); });
// ---- Sätze im Bild ----
let satzT = 0; function satz(s, d = 1.5) { $('satz').textContent = s || $('satz').textContent; $('satz').classList.toggle('da', !!s); satzT = s ? d : 0; }
const MARKEN = () => [[.25, 'Freier Fall'], [R.tSeil, 'Das Seil spannt sich'], [R.tVmax, `Am schnellsten: ${Math.round(R.vMax * 3.6)} km/h`], [R.tTief - .25, erde() ? `${komma(R.nMax, 1)}-faches Gewicht` : `${R.puppe ? 'Die Puppe wirkt' : 'Du fühlst dich'} ${Math.round(R.nMax * par.m)} kg schwer`], [R.tOben - .7, 'Schwerelos']];
// Pause und Abspielen: auf allen Kräfte-Seiten dieselben Zeichen (gemeinsam/abspielknopf)
const ppZeig = (b, an, ende) => { const s = an ? 'Pause' : ende ? 'Von vorn abspielen' : 'Abspielen'; if (b.title === s) return; b.title = s; b.setAttribute('aria-label', s); b.querySelector('path').setAttribute('d', an ? 'M6 4.500h4v15H6zM14 4.500h4v15h-4z' : 'M7 4.500v15l13-7.500z'); };
function knoepfe() { ppZeig($('los'), laeuft, t > R.ende - .05); $('lupe').setAttribute('aria-pressed', tempo < 1); $('pfeil').setAttribute('aria-pressed', kraefte && blick !== 'ich'); for (const b of $('sicht').children) { b.setAttribute('aria-pressed', b.dataset.k === blick); b.disabled = b.dataset.k === 'ich' && !R.ok; if (b.dataset.k === 'ich') b.textContent = R.puppe ? 'Puppe' : 'Ich'; } }
const haltWeg = () => { if (haltBei) tempo = 1; haltBei = null; };      // eine laufende Antwort abbrechen, samt ihrer Zeitlupe
function springen() { ton.start(); laeuft = !laeuft; if (haltBei && t > haltBei.t) haltWeg(); knoepfe(); }      // Pause mitten in einer Antwort: danach kommt sie trotzdem
function vonVorn() { t = T0; warPlatsch = false; laeuft = true; haltWeg(); karteZu(); knoepfe(); ton.start(); const a = auf(), A = a[0].toUpperCase() + a.slice(1); if (!R.ok) { satz(erde() ? 'Seilprobe mit dem Sandsack' : A + ': erst der Sandsack', 2.6); if (blick === 'ich') { sichtWahl('daneben'); geliehen = true; } } else if (R.puppe) satz((erde() ? 'Hier' : A) + ' springt die Testpuppe', 2.6); else if (!erde()) satz(A, 1.6); }
function sichtWahl(k) { blick = k; if (k === 'daneben' || k === 'alles') { if (!gezeigt) { kraefte = true; gezeigt = true; } } frei.ax = frei.ay = 0; frei.ich = [0, 0]; knoepfe(); }
$('los').onclick = () => { karteZu(); $('wzu').onclick(); !laeuft && (t <= T0 + .01 || t > R.ende - .05) ? vonVorn() : springen(); }; $('lupe').onclick = () => { tempo = tempo < 1 ? 1 : .25; knoepfe(); }; $('pfeil').onclick = () => { gezeigt = true; if (blick === 'ich') { kraefte = true; sichtWahl('daneben'); } else kraefte = !kraefte; knoepfe(); }; $('ton').onclick = () => { const a = !ton.an; ton.schalte(a); if (a) ton.start(); $('ton').setAttribute('aria-pressed', a); }; $('sicht').onclick = e => { const k = e.target.dataset?.k; if (k) { geliehen = false; sichtWahl(k); } };
// ---- Seil wählen ----
function wahlText() { $('om').textContent = $('im').value + ' kg'; $('ol').textContent = $('il').value + ' m'; const h = HAERTE[$('id').value]; $('od').textContent = h[1]; $('wtext').textContent = `Härte ${h[0]} N/m: Für jeden Meter Dehnung zieht das Seil mit ${h[0]} Newton mehr. Wie tief kommst du?`; }
$('seil').onclick = () => { const z = $('wahl').hidden; karteZu(); $('wahl').hidden = !z; $('seil').setAttribute('aria-expanded', z); if (z) { laeuft = false; knoepfe(); $('im').value = par.m; $('il').value = par.L; $('id').value = HAERTE.findIndex(h => h[0] === par.D); wahlText(); } };
for (const i of ['im', 'il', 'id']) $(i).addEventListener('input', wahlText); $('wzu').onclick = () => { $('wahl').hidden = true; $('seil').setAttribute('aria-expanded', false); };
$('wlos').onclick = () => { Object.assign(par, {m: +$('im').value, L: +$('il').value, D: HAERTE[$('id').value][0]}); $('wzu').onclick(); neuRechnen(); if (erde() && R.ok && !R.puppe) Object.assign(seilErde, {L: par.L, D: par.D}); neu = true; tipp = null; waageBauen(); vonVorn(); };
// ---- Tafel: Überschrift mit Schließkreuz, Absätze, Antworten untereinander oder Knöpfe nebeneinander (der erste gold) ----
const karteZu = () => { $('karte').hidden = true; $('ort').setAttribute('aria-expanded', false); };
function tafel({kopf, saetze = [], html = '', wahl, knoepfe: K = [], gut}) {
  const k = $('karte'), el = (n, t, c) => { const e = document.createElement(n); if (t) e.textContent = t; if (c) e.className = c; return e; }; k.replaceChildren(); $('ort').setAttribute('aria-expanded', false); $('wzu').onclick(); laeuft = false; knoepfe(); satz('');
  if (kopf) { const z = el('button', '✕'), d = el('div', '', 'kopf'); z.setAttribute('aria-label', 'Schließen'); z.onclick = karteZu; d.append(el('b', kopf), z); k.append(d); } saetze.forEach((x, i) => k.append(el('p', x, i ? 'a' : gut ? 'r' : ''))); if (html) k.insertAdjacentHTML('beforeend', html);
  const d = el('div', '', wahl ? 'w' : 'zeile'); for (const [i, [t, f]] of (wahl || K).entries()) { const q = el('button', t, wahl || i ? '' : 'gold'); q.onclick = f; d.append(q); } if (d.children.length) k.append(d); k.hidden = false; return k;
}
const seilKarte = () => { karteZu(); $('seil').onclick(); };
// ---- Fragen: erst tippen, dann sehen ----
const FRAGEN = [
  {f: 'Wann bist du am schnellsten?', a: ['Wenn sich das Seil gerade spannt', 'Kurz danach, wenn das Seil schon zieht', 'Ganz unten'], r: 1, zeit: () => R.tVmax, s: () => 'Seil und Luft ziehen jetzt zusammen genauso stark nach oben wie dein Gewicht nach unten. Bis hierher war das Gewicht stärker, also wurdest du immer schneller.'},
  {f: 'Wo zieht das Seil am stärksten?', a: ['Wo du am schnellsten bist', 'Ganz unten, am tiefsten Punkt', 'Beim ersten Ruck'], r: 1, zeit: () => R.tTief, s: () => `Hier ist das Seil am längsten gedehnt. Du fällst nicht weiter, nur zur Seite schwingst du noch. Das Seil zieht jetzt ${komma(R.FMax / (par.m * par.g), 1)}-mal so stark wie dein Gewicht${erde() ? '' : ' ' + auf()} und schleudert dich wieder hoch.`},
  {f: 'Wie schwer fühlst du dich im freien Fall?', a: ['Doppelt so schwer', 'Wie auf dem Boden', 'Fast schwerelos'], r: 2, zeit: () => R.tSeil * .5, s: () => `${erde() ? 'Die Erde' : 'Der ' + ORTE[par.ort].n} zieht unverändert an dir. Aber nichts hält dagegen, darum spürst du dein Gewicht nicht.`}];
let fn = 0;
function frage(i) { fn = i; haltWeg(); if (!R.ok) passend(); const q = FRAGEN[i]; tafel({kopf: `Frage ${i + 1} von ${FRAGEN.length}`, saetze: [q.f], wahl: q.a.map((a, j) => [a, () => antwort(j)])}); }
function antwort(j) {
  const q = FRAGEN[fn], ok = j === q.r, z = q.zeit(), noch = ['Noch einmal ansehen', () => antwort(j)]; karteZu(); geliehen ||= blick === 'ich'; sichtWahl('daneben'); kraefte = true; tempo = .5; t = Math.max(T0, z - 1.6); laeuft = true; knoepfe();
  haltBei = {t: z, tun() { tempo = 1; tafel({gut: ok, saetze: [ok ? 'Richtig!' : 'Noch nicht: ' + q.a[q.r] + '.', q.s()], knoepfe: fn < FRAGEN.length - 1 ? [['Nächste Frage', () => frage(fn + 1)], noch] : [['Auf Mond, Mars, Jupiter', ortKarte], ['Neues Seil', seilKarte], noch]}); }};
}
// ---- Woanders springen: gleiche Schlucht, andere Schwerkraft ----
const KUGEL = {}; function kugelBild(o, px) { const n = 144; if (!KUGEL[o]) { const c = KUGEL[o] = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n); d.data.set(kugel(o, n)); x.putImageData(d, 0, 0); } const c = document.createElement('canvas'), w = c.width = c.height = Math.round(px * Math.min(3, devicePixelRatio || 1)), x = c.getContext('2d'); c.style.width = c.style.height = px + 'px'; x.imageSmoothingQuality = 'high'; x.drawImage(KUGEL[o], 0, 0, w, w); return c; }
function ortKnopf() { $('ort').replaceChildren(kugelBild(par.ort, 26), ORTE[par.ort].n); }
function ortKarte() {
  const k = tafel({kopf: 'Wo springst du?', saetze: ['', 'So stark zieht es dich dort nach unten:'], wahl: Object.entries(ORTE).map(([o, q]) => ['', () => hin(o)])}); k.querySelector('p').remove(); k.querySelector('.w').classList.add('orte');
  Object.entries(ORTE).forEach(([o, q], i) => { const b = k.querySelectorAll('.w button')[i]; b.innerHTML = `<b>${q.n}</b><span>${q.wie}</span>`; b.prepend(kugelBild(o, 60)); b.setAttribute('aria-pressed', o === par.ort); });
  k.insertAdjacentHTML('beforeend', '<p class="n">Ein Gedankenversuch: Nur die Schwerkraft ändert sich, Schlucht und Luft bleiben. Auf dem Jupiter gäbe es gar keinen festen Boden.</p>'); $('ort').setAttribute('aria-expanded', true);
}
const zurueck = () => { if (geliehen && R.ok) { geliehen = false; sichtWahl('ich'); } };
function hin(o) {      // überall mit dem Seil, das auf der Erde passt: so bleibt der Vergleich ehrlich
  const q = rechne({...par, ...seilErde, g: G}); if (!q.ok || q.puppe) Object.assign(seilErde, {L: 30, D: 27}), par.m = 60; Object.assign(par, seilErde, {ort: o, g: ORTE[o].g}); neuRechnen(); waageBauen(); ortKnopf(); t = T0; tipp = null; neu = true; haltBei = null; tempo = 1; zurueck();
  if (erde()) return vonVorn(); const A = auf(); tafel({kopf: A[0].toUpperCase() + A.slice(1), saetze: ['Gleiches Seil, gleiche Masse. Wie tief geht es hier?'], wahl: ['Tiefer als auf der Erde', 'Genauso tief', 'Weniger tief'].map((a, i) => [a, () => { tipp = i; vonVorn(); }])});
}
function passend() {      // das weichste Seil, das hier über dem Wasser hält; wenn es geht, eines für Menschen
  for (const L of [45, 40, 35, 30, 25, 20, 15].filter(x => x <= par.L)) { const Q = HAERTE.map(([D]) => rechne({...par, L, D})), q = Q.find(x => x.ok && !x.puppe) || Q.find(x => x.ok); if (q) { par.L = q.L; par.D = q.D; break; } } neu = true; tipp = null; neuRechnen(); waageBauen(); t = T0; knoepfe();
}
function bericht() {
  const f = t => Math.round(t * 3.6) + ' km/h', h = q => q.ok ? Math.round(q.kopf) + ' m' : 'im Wasser', w = q => q.ok ? Math.round(q.nMax * par.m) + ' kg' : '–', soll = R.yMin < E.yMin - 1 ? 0 : R.yMin > E.yMin + 1 ? 2 : 1, wort = ['Hier geht es tiefer', 'Es geht genauso tief', 'Hier geht es weniger tief'][soll], leicht = par.g < G, erst = tipp !== null; neu = false;
  const s = [R.ok ? R.puppe && !erst ? `${komma(R.nMax, 1)}-faches Erdgewicht: Das hält nur die Puppe aus.` : (erst ? tipp === soll ? 'Richtig! ' : 'Noch nicht: ' : '') + wort + '.' : (erst ? tipp === soll ? 'Richtig! ' : 'Noch nicht: ' : '') + 'Das Seil fängt den Sack nicht rechtzeitig auf.', leicht ? 'Die Schwerkraft ist kleiner. Du fällst langsamer, und das Seil muss dich weniger bremsen.' : R.puppe ? 'Für Menschen ist beim 3,5-Fachen Schluss.' : 'Die Schwerkraft ist größer. Du fällst schneller, und das Seil müsste dich viel stärker bremsen.'];
  tafel({gut: erst && tipp === soll, saetze: s, html: `<table><tr><th>Gleiches Seil</th><th>Erde</th><th>${ORTE[par.ort].n}</th></tr><tr><td>Höchstes Tempo</td><td>${f(E.vMax)}</td><td>${f(R.vMax)}</td></tr><tr><td>Tiefster Punkt</td><td>${h(E)}</td><td>${h(R)}</td></tr>${R.ok ? `<tr><td>Fühlt sich an wie</td><td>${w(E)}</td><td>${w(R)}</td></tr>` : ''}</table>`,
    knoepfe: R.ok ? [['Woanders springen', ortKarte], ['Mit der Erde vergleichen', () => { geliehen ||= blick === 'ich'; sichtWahl('alles'); vonVorn(); }]] : [['Härteres Seil nehmen', () => { passend(); zurueck(); vonVorn(); }], ['Woanders springen', ortKarte]]});
}
$('ort').onclick = () => $('ort').getAttribute('aria-expanded') === 'true' ? karteZu() : ortKarte();
$('frage').onclick = () => $('karte').hidden ? frage(0) : karteZu();
// ---- Finger ----
{ const c = $('gl'), P = new Map(); let ab = 0; c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); }); const weg = e => { P.delete(e.pointerId); ab = 0; }; c.addEventListener('pointerup', weg); c.addEventListener('pointercancel', weg);
  c.addEventListener('pointermove', e => { const a = P.get(e.pointerId); if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [p, q] = [...P.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (ab) frei.r = cl(frei.r * ab / d, 1.9, 16); ab = d; return; } if (blick === 'ich') { frei.ich[0] = cl(frei.ich[0] - dx * .004, -3, 3); frei.ich[1] = cl(frei.ich[1] + dy * -.004, -1.6, 1.4); } else { frei.ax -= dx * .006; frei.ay = cl(frei.ay + dy * .005, -1.2, 1.35); } });
  c.addEventListener('wheel', e => { e.preventDefault(); frei.r = cl(frei.r * Math.exp(e.deltaY * .001), 1.9, 16); }, {passive: false}); }
addEventListener('keydown', e => { if (body.contains('idle') || e.target.tagName === 'INPUT' && !(e.target.id === 'regler' && e.code === 'Space')) return; if (e.code === 'Space' && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) $('los').click(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { t = cl(t + (e.key === 'ArrowLeft' ? -.1 : .1), T0, R.ende); laeuft = false; knoepfe(); } });
// ---- Lauf ----
let vor = 0, uhr = 0, marke = 0;
function schritt(dt) {
  uhr += dt; U.t.value = uhr; const alt = t;
  if (laeuft) {
    const zl = haltBei ? tempo * mix(.18, 1, ss(.0, .7, haltBei.t - t)) : tempo; t = Math.min(R.ende, t + dt * zl); if (haltBei && t >= haltBei.t - .004) { t = haltBei.t; const h = haltBei; haltBei = null; h.tun(); }
    if (!haltBei && R.ok) for (const [m, s] of MARKEN()) if (alt < m && t >= m) satz(s, tempo < 1 ? 2.6 : 1.25);
    if (!R.ok && R.tNass !== undefined && alt < R.tNass && t >= R.tNass) { ton.platsch(); satz('Zu tief!', 2); }
    if (t >= R.ende - .001) { laeuft = false; knoepfe(); if (!erde()) { if (neu || !R.ok) bericht(); } else if (!R.ok || R.puppe) ende(); else if (!fertig) { fertig = true; setTimeout(() => { if (!laeuft && t >= R.ende - .01) frage(0); }, 900); } }
  }
  if (satzT > 0 && (satzT -= dt) <= 0) satz('');
  const b = zustand(t); if (body.contains('idle')) intro(b); else { kamera(b, dt); anzeigen(b); $('regler').value = (t - T0) / (R.ende - T0) * 1000; if ((marke ^= 1) || !laeuft) kurveZeichnen(); }
  ton.setze({v: b.v, hoehe: b.yy, kraft: Math.min(4, b.g), dk: laeuft ? (b.F - letzteF) / Math.max(dt, .001) / (par.m * G) : 0, ich: blick === 'ich', laeuft, tempo}); letzteF = b.F; if (laeuft && t < 0 && blick === 'ich' && !R.puppe && (herz -= dt) < 0) { herz = .82; ton.herz(); }
}
function ende() {
  const nass = R.grund === 'wasser'; tafel({saetze: nass ? ['Zum Glück nur der Sandsack.', (R.tNass !== undefined ? 'Mit diesem Seil fällst du bis ins Wasser.' : 'Mit diesem Seil kommst du dem Wasser viel zu nah.') + ' Nimm es kürzer oder härter.'] : [`${komma(R.nMax, 1)}-faches Gewicht: zu viel für deine Füße.`, 'Darum sprang die Testpuppe. Erlaubt ist höchstens das 3,5-Fache. Nimm ein weicheres Seil.'], knoepfe: [['Anderes Seil wählen', seilKarte], ...(nass ? [] : [['Von der Seite ansehen', () => { geliehen ||= blick === 'ich'; sichtWahl('daneben'); kraefte = true; vonVorn(); }]])]});
}
function intro(b) { const a = calm ? 0 : Math.sin(uhr * .07) * .16, hoch = innerHeight > innerWidth; cam.up.set(0, 1, 0); cam.position.set((hoch ? 5.2 : 7) + a * 6, 103.2, hoch ? 15.5 : 13.5); cam.lookAt(hoch ? -3.4 : -3.5, hoch ? 95.5 : 97, -2); cam.fov = hoch ? 66 : 56; cam.near = .2; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); wald.waehle(cam, laubig()); for (const n of ['helm', 'visier']) springer.teile[n].visible = true; for (const k in PF) PF[k].g.visible = false; }
const STUFEN = [1.75, 1.5, 1.25, 1, .8];
function bild(z) {
  requestAnimationFrame(bild); const dt = Math.min(.05, (z - vor) / 1000 || .016), roh = z - vor; vor = z; if (!springer) return; schritt(dt); ren.render(scene, cam);
  if (roh > 4 && roh < 250) { guete.sum += roh; if (++guete.n === 40) { const m = guete.sum / 40; guete.sum = guete.n = 0; if (m > 24 && (guete.dpr < DPR0 || guete.dpr <= 1)) schwach = true; if (m > 24 && guete.dpr > .8) { guete.dpr = STUFEN.find(s => s < guete.dpr - .01) || .8; groesse(); } } }
}
addEventListener('resize', groesse);
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht
$('go').onclick = () => { body.remove('idle'); $('intro').hidden = true; ton.start(); waageBauen(); ortKnopf(); knoepfe(); groesse(); setTimeout(() => { if (laeuft || t !== T0 || !$('wahl').hidden || !$('karte').hidden) return; laeuft = true; knoepfe(); }, 700);      /* nur, wenn inzwischen niemand etwas anderes gedrückt hat */ };
laden().then(() => { $('go').textContent = 'Auf die Kante'; $('go').disabled = false; requestAnimationFrame(bild); Object.keys(ORTE).forEach((o, i) => setTimeout(kugelBild, 300 + 250 * i, o, 26)); }).catch(e => { console.error(e); $('go').textContent = 'Das Laden hat nicht geklappt. Bitte die Seite neu laden.'; });
