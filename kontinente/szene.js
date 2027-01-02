// 3D-Bild: Erdkugel mit Wasser, das man ablassen kann, Festlandsplatten als starre Stücke, Streifen im Meeresboden. Geographische Achsen: z = Norden
import * as T from '../saturn-v/lib/three.module.min.js';
import * as E from './erde.js';
const { sin, cos, min, max, abs, PI, tan, asin, hypot, round } = Math, G = PI / 180, V = a => new T.Vector3(...a);
const bin = (s, A) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new A(u.buffer); };
const FARBE = `
uniform sampler2D tErde, tTief, tAlter, tStreif, tPol; uniform float pegel, alt, buntAlter, tau, band, glut; uniform vec2 spanne; uniform vec3 pol, mitte; uniform vec4 karte; uniform vec3 licht;
const float PI = 3.14159265;
vec4 karteLesen(sampler2D t, vec3 p) { float u = atan(p.y, p.x) / (2. * PI) + .5, v = asin(clamp(p.z, -1., 1.)) / PI + .5, w = fract(u + .5) - .5; float s = fwidth(u) <= fwidth(w) + 1e-5 ? u : w; return textureGrad(t, vec2(u, v), dFdx(vec2(s, v)), dFdy(vec2(s, v))); }
float hoehe(vec3 p) { float c = (karteLesen(tTief, p).r * 255. - 128.) / 127.; return sign(c) * c * c * 7000.; }
vec3 regenbogen(float a) { vec3 c = mix(vec3(.80, .07, .05), vec3(.95, .42, .05), smoothstep(0., 20., a)); c = mix(c, vec3(.90, .78, .12), smoothstep(20., 50., a)); c = mix(c, vec3(.15, .58, .22), smoothstep(50., 90., a)); c = mix(c, vec3(.06, .33, .70), smoothstep(90., 140., a)); return mix(c, vec3(.18, .09, .42), smoothstep(140., 185., a)); }
const vec3 TIEFBLAU = vec3(.006, .032, .095);
vec3 boden(vec3 p, out float nass) {                                                      // Farbe der Erde von heute an der Stelle p
  vec3 a = karteLesen(tErde, p).rgb; float h = hoehe(p); nass = 0.; vec3 roh = a;
  if (buntAlter > 0.) { float k = smoothstep(-1700., -2600., h) * buntAlter; a = mix(a, regenbogen(karteLesen(tAlter, p).r * 255.) * (.35 + 1.5 * dot(a, vec3(.33))), k); }
  if (band > 0.) { roh = vec3(.16); a = roh; h = -3600.; }
  float d = pegel - h; if (d > 0.) { float k = 1. - exp(-d / 950.); vec3 seicht = mix(a * vec3(.30, .72, .80) + vec3(0., .035, .05), a, .12), tief = TIEFBLAU + roh * vec3(.02, .06, .13); nass = smoothstep(0., 25., d); a = mix(a, mix(seicht, tief, k), nass); }
  if (band > 0.) { float q = (acos(clamp(dot(p, pol), -1., 1.)) - acos(dot(mitte, pol))) * 6371., r = length(cross(pol, mitte)); vec3 e = normalize(mitte - pol * dot(pol, mitte)), n = cross(pol, e), w = p - pol * dot(pol, p); float s = atan(dot(w, n), dot(w, e)) * r * 6371.;
    float la = asin(p.z) * 180. / PI, lo = atan(p.y, p.x) * 180. / PI; float al = texture(tStreif, vec2((lo - karte.x) / (karte.y - karte.x), (la - karte.z) / (karte.w - karte.z))).r * 51.; float f = texture(tPol, vec2((al + tau) / 51., .5)).r;
    float drin = (1. - smoothstep(band - 14., band, abs(q))) * smoothstep(spanne.x - 5., spanne.x + 5., s) * (1. - smoothstep(spanne.y - 5., spanne.y + 5., s)); float neu = exp(-al * al / .22); vec3 c = mix(vec3(.016, .045, .15), vec3(.62, .30, .055), f); c = mix(c, vec3(1.5, .25, .03), neu * glut); a = mix(a, c, drin * .94); nass *= 1. - .6 * drin; }
  return a; }
vec3 scheinen(vec3 a, vec3 n, vec3 welt, float nass) { vec3 v = normalize(cameraPosition - welt), h = normalize(v + licht); float d = max(0., dot(n, licht)) * .95 + .20; float g = nass * pow(max(0., dot(n, h)), 70.) * .075; float r = pow(1. - max(0., dot(n, v)), 3.); return a * d * 1.9 + g * vec3(1., .93, .8) + vec3(.10, .25, .55) * r * .6; }
`;
const VERT = 'out vec3 vP; out vec3 vW; void main() { vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';

export class Szene {
  constructor(canvas, daten, bilder) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); canvas.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false }); r.toneMapping = T.NoToneMapping; r.setClearColor('#05070d');
    this.s = new T.Scene(); this.k = new T.PerspectiveCamera(30, 1, .01, 60); this.k.up.set(0, 0, 1); this.sicht = { la: -8, lo: -22, r: 200 }; this.dichte = min(2, devicePixelRatio || 1);
    const bild = (n, farbe, mip = true) => { const t = new T.Texture(bilder[n]); t.colorSpace = farbe ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = T.RepeatWrapping; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.anisotropy = min(8, r.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; };
    const lut = new Uint8Array(2048 * 4); for (let i = 0; i < 2048; i++) { lut.fill(E.polung((i + .5) / 2048 * 51) * 255, i * 4, i * 4 + 4); } const tp = new T.DataTexture(lut, 2048, 1); tp.magFilter = tp.minFilter = T.LinearFilter; tp.needsUpdate = true;
    const st = daten.streifen; this.fahrt = new E.Fahrt(st);
    const U = this.U = { tErde: { value: bild('erde', true) }, tTief: { value: bild('tiefe', false) }, tAlter: { value: bild('alter', false) }, tStreif: { value: bild('streifen', false, false) }, tPol: { value: tp }, pegel: { value: 0 }, alt: { value: 0 }, buntAlter: { value: 0 }, tau: { value: 0 }, band: { value: 0 }, glut: { value: 0 }, spanne: { value: new T.Vector2(0, 0) }, pol: { value: V(st.pol) }, mitte: { value: V(st.mitte) }, karte: { value: new T.Vector4(st.w, st.o, st.s, st.n) }, licht: { value: new T.Vector3(1, 0, 0) } };
    U.tStreif.value.wrapS = T.ClampToEdgeWrapping;
    const stoff = (frag, mehr = {}) => new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...U, ...mehr }, vertexShader: VERT, fragmentShader: `precision highp float; in vec3 vP; in vec3 vW; out vec4 aus; ${FARBE} void main() { ${frag} aus.rgb = pow(clamp(aus.rgb / (aus.rgb * .25 + .87), 0., 1.), vec3(1. / 2.2)); }` });
    this.kugel = new T.Mesh(new T.SphereGeometry(1, 192, 96), stoff('vec3 p = normalize(vP), n = normalize(vW); float w, x; vec3 a = boden(p, w); a = mix(a, TIEFBLAU * 1.5, alt); aus = vec4(scheinen(a, n, vW, max(w, alt)), 1.);')); this.s.add(this.kugel); this.kugel.geometry.rotateX(PI / 2);
    this.st = stoff('vec3 p = normalize(vP), n = normalize(vW); float w; vec3 a = boden(p, w); aus = vec4(scheinen(a, n, vW, w), 1.);'); this.loch = stoff('vec3 n = normalize(vW); aus = vec4(scheinen(TIEFBLAU * 1.5, n, vW, 1.), 1.);'); this.wand = stoff('vec3 n = normalize(vW); float h = (length(vW) - 1.) / .012; aus = vec4(scheinen(mix(vec3(.10, .07, .05), vec3(.42, .31, .20), h), n, vW, 0.), 1.);');
    for (const m of [this.st, this.wand]) m.side = T.DoubleSide;
    this.platten = daten.platten.platten.map(p => this.stueck(p)); this.eis = daten.platten.eis.map(([la, lo, n]) => ({ v: E.vek(la, lo), p: this.platten[n] }));
    const mi = p => p.ort; this.sued = this.platten.filter(p => mi(p)[1] > -85 && mi(p)[1] < -30 && mi(p)[0] < 8 && mi(p)[0] > -57 && p.id < 800 || p.id === 28800); this.afrika = this.platten.find(p => p.id === 701);
    // Hindernis: Afrika ohne das, was erst nach dem Zerreißen dazukam (Nigerdelta, Walfischrücken)
    this.BEST = E.rund([.27869, -.16784, .33983, .88243]); const ringe = L => L.flatMap(p => p.k.map(k => k.map(i => p.e[i]))); this.rand = ringe(this.sued).flat(); const U0 = this.umriss = new E.Umriss(ringe([this.afrika])), S = new E.Umriss(ringe(this.sued).map(r => r.map(v => E.dreh(this.BEST, v))), U0.g); for (let i = 0; i < U0.f.length; i++) U0.f[i] = min(U0.f[i], -S.f[i]);
    const roh = new E.Umriss(ringe([this.afrika])); this.naht = this.rand.filter(v => abs(roh.wert(E.dreh(this.BEST, v))) < 260); this.suedmitte = E.vek(-15, -58); this.q = [0, 0, 0, 1];
    for (const p of this.sued) { const a = p.linie.geometry.attributes.position.array, b = []; for (let i = 0; i < a.length; i += 6) { const m = E.norm([a[i] + a[i + 3], a[i + 1] + a[i + 4], a[i + 2] + a[i + 5]]); if (!this.sued.some(q => q !== p && q.k.some(k => k.some(j => E.weit(q.e[j], m) < 75)))) b.push(...a.slice(i, i + 6)); } p.linie.geometry.setAttribute('position', new T.Float32BufferAttribute(b, 3)); }      // innen keine Naht
    // Dunst am Rand und Sterne
    this.dunst = new T.Mesh(new T.SphereGeometry(1.14, 96, 48), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, vertexShader: VERT.replaceAll('out vec3', 'varying vec3'), fragmentShader: 'varying vec3 vP; varying vec3 vW; void main() { vec3 v = normalize(vW - cameraPosition); float b = length(cross(cameraPosition, v)); float k = smoothstep(1.11, .99, b); gl_FragColor = vec4(.25, .5, 1., k * k * k * .75); }' })); this.s.add(this.dunst);
    const n = 900, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const z = ((i * .61803) % 1) * 2 - 1, w = i * 2.39996 + sin(i * 91.7) * 2, k = Math.sqrt(1 - z * z); a.set([cos(w) * k * 40, sin(w) * k * 40, z * 40], i * 3); } const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(a, 3)); this.s.add(new T.Points(sg, new T.PointsMaterial({ color: '#8fa0c8', size: 1.3, sizeAttenuation: false, transparent: true, opacity: .55 })));
    r.domElement.addEventListener('webglcontextrestored', () => setTimeout(() => dispatchEvent(new Event('resize'))));
  }
  stueck(p) {
    const v = bin(p.v, Int16Array), q0 = bin(p.q, Int16Array), e = [], g = new T.Group(); for (let i = 0; i < p.n; i++) e.push(E.norm([v[3 * i], v[3 * i + 1], v[3 * i + 2]])); const k = p.k.map(x => [...bin(x, Uint16Array)]), q = []; for (let i = 0; i < q0.length; i += 4) q.push(E.rund([...q0.slice(i, i + 4)]));
    const geo = (pos, ix) => { const a = new T.BufferGeometry(); a.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); if (ix) a.setIndex(ix); return a; }, ix = [...bin(p.i, Uint16Array)], H = 1.005;
    const oben = new T.Mesh(geo(e.flat(), ix), this.st); oben.scale.setScalar(H); const wp = [], wi = [], lp = []; for (const r of k) for (let a = 0; a < r.length; a++) { const A = e[r[a]], B = e[r[(a + 1) % r.length]], n = wp.length / 3; wp.push(...A.map(x => x * H), ...B.map(x => x * H), ...A.map(x => x * .998), ...B.map(x => x * .998)); wi.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); lp.push(...A.map(x => x * (H + .0006)), ...B.map(x => x * (H + .0006))); }
    const wand = new T.Mesh(geo(wp, wi), this.wand), linie = new T.LineSegments(geo(lp), new T.LineBasicMaterial({ color: '#ffe3a0', transparent: true, opacity: .9 })), loch = new T.Mesh(oben.geometry, this.loch); loch.scale.setScalar(1.0012); loch.visible = false; g.add(oben, wand, linie); g.visible = false; this.s.add(g, loch); const m = E.norm(e.reduce((a, x) => [a[0] + x[0], a[1] + x[1], a[2] + x[2]], [0, 0, 0]));
    return { id: p.id, e, k, q, g, loch, linie, ort: E.ort(m), mitte: m };
  }
  drehung(p, t) { const i = max(0, min(p.q.length - 1.0001, t / 5)), a = Math.floor(i); return E.zwischen(p.q[a], p.q[a + 1], i - a); }
  // art 'puzzle': Südamerika frei mit Drehung q, sonst heutige Erde. art 'zeit': alle Stücke vor t Millionen Jahren. art '': nur die Erde von heute
  stelle(art, t = 0) {
    this.art = art; this.t = t; const pu = art === 'puzzle', z = art === 'zeit'; this.U.alt.value = z ? min(1, t / 3) : 0;
    for (const p of this.platten) { const s = this.sued.includes(p); p.g.visible = z && t > .01 || pu && s; p.loch.visible = pu && s; p.linie.visible = pu; if (!p.g.visible) continue; const q = pu ? this.q : this.drehung(p, t); p.g.quaternion.set(...q); p.g.scale.setScalar(pu ? 1.0015 : 1); }
  }
  lage(p) { return this.art === 'puzzle' ? this.sued.includes(p) ? this.q : [0, 0, 0, 1] : this.art === 'zeit' ? this.drehung(p, this.t) : [0, 0, 0, 1]; }
  // Mittlerer Abstand der beiden Küsten an der Naht in km
  luecke() { let s = 0; for (const v of this.naht) { let d = 9; const w = E.dreh(this.q, v); for (const k of this.afrika.k) for (const i of k) { const a = this.afrika.e[i], x = (a[0] - w[0]) ** 2 + (a[1] - w[1]) ** 2 + (a[2] - w[2]) ** 2; if (x < d) d = x; } s += Math.sqrt(d); } return s / this.naht.length * E.R; }
  schieb(von, nach) { const a = E.kreuz(von, nach), l = hypot(...a); if (l < 1e-7) return; this.fest(E.mal(E.um(a, min(.5, asin(min(1, l)))), this.q)); }
  wende(w) { this.fest(E.mal(E.um(E.dreh(this.q, this.suedmitte), w), this.q)); }
  fest(q) {                                                                     // in kleinen Schritten, damit kein Stück durch das andere springt
    const a = this.q; let n = 1; for (const r of [0, 60, 120]) n = max(n, Math.ceil(E.weit(E.dreh(a, this.rand[r]), E.dreh(q, this.rand[r])) / 120)); n = min(n, 24);
    for (let i = 1; i <= n; i++) { const d = E.mal(E.zwischen(a, q, i / n), E.kehr(E.zwischen(a, q, (i - 1) / n))), [x, ok] = E.raus(E.rund(E.mal(d, this.q)), this.rand, this.umriss, this.suedmitte, 12); if (!ok) break; this.q = x; }
  }
  groesse(w, h) { if (this.w === w && this.h === h && this.d === this.dichte) return; this.w = w; this.h = h; this.d = this.dichte; this.r.setPixelRatio(this.dichte); this.r.setSize(w, h, false); }
  kamera(F) {                                                                   // sicht.r: Halbmesser der Kugel in Bildpunkten, Mitte der freien Fläche F zeigt auf la/lo
    const { la, lo, r } = this.sicht, k = this.k, w = r / (this.h / 2) * tan(15 * G), D = max(1.02, 1 / sin(Math.atan(w))), v = E.vek(la, lo); k.near = max(.002, (D - 1) * .5); k.far = D + 60; k.aspect = this.w / this.h; k.position.set(v[0] * D, v[1] * D, v[2] * D); k.lookAt(0, 0, 0); k.setViewOffset(this.w, this.h, this.w / 2 - (F.x + F.w / 2), this.h / 2 - (F.y + F.h / 2), this.w, this.h); k.updateProjectionMatrix(); k.updateMatrixWorld();
    const re = new T.Vector3(), ob = new T.Vector3(), hi = new T.Vector3(); k.matrixWorld.extractBasis(re, ob, hi); this.U.licht.value.copy(hi).multiplyScalar(.78).addScaledVector(re, -.38).addScaledVector(ob, .5).normalize(); this.D = D; this.auge = v;
  }
  bild(v, hoch = 1.006) { const p = V(v).multiplyScalar(hoch), d = p.clone().sub(this.k.position), q = p.project(this.k); return { x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h, da: E.pkt(v, this.auge) > 1 / this.D + .01 }; }
  treffer(x, y, hoch = 1.006) {                                                  // Punkt auf der Kugel unter dem Finger, neben der Kugel der nächste am Rand
    const o = this.k.position, d = new T.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.k).sub(o).normalize(), b = o.dot(d), c = o.lengthSq() - hoch * hoch, q = b * b - c, p = o.clone().addScaledVector(d, q > 0 ? -b - Math.sqrt(q) : -b).normalize(); return { v: [p.x, p.y, p.z], auf: q > 0 };
  }
  male() { this.r.render(this.s, this.k); }
}
