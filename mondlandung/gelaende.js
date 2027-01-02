// Der Mondboden: eigenes Gelände nach dem Vorbild des Landeplatzes von Apollo 11 (großer Krater mit Felsen, dahinter glatter Boden). Die Sonne steht fest, darum sind Licht und Schatten einmal vorgerechnet.
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand } from './buehne.js';
const { sin, cos, min, max, abs, sqrt, floor, exp, hypot, tan, PI } = Math;
export const HOCH = 10.8 * PI / 180, TS = tan(HOCH), SONNE = new T.Vector3(-cos(HOCH), sin(HOCH), 0), B = 1400, N = 1024, X0 = -300, Z0 = -700;      // Sonne im Osten (links), 10,8 Grad hoch. B: das Muster wiederholt sich nach 1400 m
export const KRATER = { x: 165, z: -62, r: 90 }, FREI = { x: 455, z: 0, r: 130 };
export const wuerfel = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Kraterprofil: Mulde, Wall, auslaufender Auswurf. q = Abstand / Radius, tief: Tiefe je Radius, alt: 0 frisch, 1 verwittert
const profil = (q, tief, alt) => { if (q > 2.6) return 0; const w = .16 + .2 * alt, rand = tief * (.22 - .12 * alt), boden = -tief + (tief + rand) * q * q, aus = rand * exp(-(q - 1) * 2.6) - rand * .0156; const k = (q - 1) / w; return k < -1 ? boden : k > 1 ? aus : (() => { const u = (k + 1) / 2, s = u * u * (3 - 2 * u); return boden * (1 - s) + aus * s; })(); };
function stempel(H, n, mass, cx, cz, r, tief, alt) {      // Krater in ein sich wiederholendes Höhenfeld drücken
  const R = Math.ceil(2.6 * r / mass), ix = floor(cx / mass), iz = floor(cz / mass); if (R * 2 >= n) return;
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const q = hypot(ix + i + .5 - cx / mass, iz + j + .5 - cz / mass) * mass / r; if (q < 2.6) H[((iz + j + n) % n) * n + (ix + i + n) % n] += profil(q, tief, alt) * r; }
}
function wellen(H, n, zz, k0, k1, a0, steil) { const w = []; for (let k = 0; k < 46; k++) { const f = k0 * (k1 / k0) ** zz(), a = zz() * 2 * PI, kx = Math.round(f * cos(a)), kz = Math.round(f * sin(a)), g = hypot(kx, kz) || 1; w.push([kx * 2 * PI / n, kz * 2 * PI / n, zz() * 7, a0 * (k0 / g) ** steil]); } for (const [kx, kz, p, a] of w) { const s = new Float32Array(n), c = new Float32Array(n); for (let i = 0; i < n; i++) { s[i] = sin(kx * i + p); c[i] = cos(kx * i + p); } for (let j = 0; j < n; j++) { const sj = sin(kz * j) * a, cj = cos(kz * j) * a, o = j * n; for (let i = 0; i < n; i++) H[o + i] += s[i] * cj + c[i] * sj; } } }
// Licht auf dem Gelände, bezogen auf ebenen Boden (= 1): Neigung zur Sonne mal Schatten. Die Strahlen kommen genau entlang der Zeilen
function licht(H, n, mass, weich = .0047) {
  const L = new Float32Array(n * n), a = tan(HOCH - weich) * mass, b = tan(HOCH + weich) * mass;
  for (let j = 0; j < n; j++) { const o = j * n; let ha = -1e9, hb = -1e9; for (let i = -n; i < n; i++) { const p = o + (i + n) % n, h = H[p]; ha = max(ha - a, h); hb = max(hb - b, h); if (i < 0) continue; const nx = (H[o + (i + 1) % n] - H[o + (i + n - 1) % n]) / (2 * mass), nz = (H[((j + 1) % n) * n + i] - H[((j + n - 1) % n) * n + i]) / (2 * mass), m = (nx * cos(HOCH) + sin(HOCH)) / sqrt(1 + nx * nx + nz * nz) / sin(HOCH), d = ha - h, e = hb - h, hell = d <= 1e-5 ? 1 : e <= 0 ? max(0, 1 - d / (d - e)) : 0; L[p] = max(0, m) * hell; } }
  return L;
}
const SK = 3.2, karte = (L, n, aniso, norm) => { let s = 0; for (const v of L) s += min(SK, v); s = norm ? L.length / s : 1; const d = new Uint8Array(n * n); for (let i = 0; i < d.length; i++) d[i] = min(255, L[i] * s / SK * 255 + .5); const t = new T.DataTexture(d, n, n, T.RedFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t; };
// Steine im Nahmuster: kleine Buckel, ihr Schatten entsteht von selbst
function stein(H, n, mass, cx, cz, r, hoch) { const R = Math.ceil(r / mass) + 1, ix = floor(cx / mass), iz = floor(cz / mass); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const q = hypot(i, j) * mass / r; if (q < 1) { const p = ((iz + j + n) % n) * n + (ix + i + n) % n; H[p] = max(H[p], H[((iz + n) % n) * n + (ix + n) % n] * .3 + H[p] * .7 + hoch * sqrt(1 - q * q)); } } }

// plan (nur fürs Mondauto): ohne(x, z, r) lässt Krater weg, krater fügt welche hinzu, felsen ersetzt die Felsen, schatten verschiebt ihre Schattenkarte, fein ist ein Stück mit engem Netz [x, z, Breite, Teile]
export function gelaende(plan = {}) {
  const zz = wuerfel(1969), H = new Float32Array(N * N), m = B / N; wellen(H, N, zz, 1, 9, 1.5, 1.25);
  const frei = (x, z, r) => { const d = hypot(x - FREI.x, (z - FREI.z) * 1.2); return d < FREI.r + r * 1.6; };
  for (let i = 0; i < 1500; i++) { const r = 4 * (1 - zz() * .985) ** -.55, x = X0 + zz() * B, z = Z0 + zz() * B, alt = zz() ** .45; if (r > 48 || frei(x, z, r) && r > 5.5 || plan.ohne && plan.ohne(x, z, r)) continue; stempel(H, N, m, x - X0, z - Z0, r, .32 * (1 - .82 * alt) * (frei(x, z, r) ? .5 : 1), alt); }
  stempel(H, N, m, KRATER.x - X0, KRATER.z - Z0, KRATER.r, .34, .25); stempel(H, N, m, 318 - X0, -58 - Z0, 15, .3, .25); for (const [x, z, r, tief, alt] of plan.krater || []) stempel(H, N, m, x - X0, z - Z0, r, tief, alt);
  const zs = wuerfel(7), A = new Float32Array(1024 * 1024), ma = 52 / 1024; wellen(A, 1024, zs, 2, 22, .026, 1.35);
  for (let i = 0; i < 1000; i++) { const r = .16 * (1 - zs() * .999) ** -.5, alt = zs() ** .3; if (r < 3.6) stempel(A, 1024, ma, zs() * 52, zs() * 52, r, .26 * (1 - .84 * alt), alt); }
  for (let i = 0; i < 130; i++) { const r = min(.3, .05 * (1 - zs() * .99) ** -.42); stein(A, 1024, ma, zs() * 52, zs() * 52, r, r * (.4 + .6 * zs())); }
  const C = new Float32Array(1024 * 1024), mc = 6.3 / 1024; wellen(C, 1024, zs, 5, 120, .0042, 1.15); for (let i = 0; i < 1500; i++) { const r = .018 * (1 - zs() * .997) ** -.5; if (r < .5) stempel(C, 1024, mc, zs() * 6.3, zs() * 6.3, r, .22 * (1 - .75 * zs()), zs()); } for (let i = 0; i < 1100; i++) { const r = .008 * (1 - zs() * .99) ** -.5; stein(C, 1024, mc, zs() * 6.3, zs() * 6.3, r, r * (.5 + .8 * zs())); }
  const L = licht(H, N, m), W = L.slice(); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) W[j * N + i] = (L[j * N + i] * 2 + L[((j + 1) % N) * N + i] + L[((j + N - 1) % N) * N + i]) / 4;      // Schattenkanten quer zur Sonne glätten
  return { H, L: W, A: licht(A, 1024, ma), C: licht(C, 1024, mc) };
}
const rest = (a, n) => ((a % n) + n) % n, holen = (H, x, z) => { const u = rest((x - X0) / B * N - .5, N), v = rest((z - Z0) / B * N - .5, N), i = floor(u) % N, j = floor(v) % N, a = u - floor(u), b = v - floor(v), i1 = (i + 1) % N, j1 = (j + 1) % N; return (H[j * N + i] * (1 - a) + H[j * N + i1] * a) * (1 - b) + (H[j1 * N + i] * (1 - a) + H[j1 * N + i1] * a) * b; };
// Felsen rund um den großen Krater, drei Formen. Sie stammen wie in Wirklichkeit aus dem Krater
export function felsen(hoehe) {
  const zz = wuerfel(412), l = []; for (let i = 0; i < 9000 && l.length < 460; i++) { const w = zz() * 2 * PI, d = KRATER.r * (.5 + 1.9 * zz() ** 1.5), x = KRATER.x + cos(w) * d * 1.05, z = KRATER.z + sin(w) * d, r = .28 * (1 - zz() * .985) ** -.5; if (r > 2.6 || x > 322 || x < -40) continue; if (l.some(f => hypot(f.x - x, f.z - z) < (f.r + r) * 1.1)) continue; l.push({ x, z, r, h: r * (.75 + .5 * zz()), dreh: zz() * 7, art: l.length % 3 }); }
  for (const [x, z, r] of [[62, 3, 1.5], [88, -6, 2.2], [112, 5, 1.7], [134, -3, 2.4], [151, 8, 1.3], [176, 2, 2.1], [203, -4, 2.5], [222, 6, 1.6], [247, -1, 1.9], [271, 4, 1.4], [292, -5, 1.1]]) if (!l.some(f => hypot(f.x - x, f.z - z) < f.r + r)) l.push({ x, z, r, h: r * .95, dreh: x, art: (x | 0) % 3 });
  for (const f of l) f.y = hoehe(f.x, f.z); return l;
}
function felsform(art, fein) {
  const roh = new T.IcosahedronGeometry(1, fein).attributes.position, kenn = new Map(), ecken = [], ix = []; for (let i = 0; i < roh.count; i++) { const a = [roh.getX(i), roh.getY(i), roh.getZ(i)], s = a.map(q => Math.round(q * 1e4)).join(); if (!kenn.has(s)) { kenn.set(s, ecken.length / 3); ecken.push(...a); } ix.push(kenn.get(s)); }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(ecken, 3)); g.setIndex(ix); const p = g.attributes.position, zz = wuerfel(art * 77 + 5), E = Array.from({ length: 15 }, () => { const a = zz() * 2 * PI, y = zz() * 1.7 - .7, s = sqrt(max(0, 1 - y * y)); return [s * cos(a), y, s * sin(a), .6 + .36 * zz()]; }), v = new T.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let r = 1; for (const [a, b, c, d] of E) { const k = v.x * a + v.y * b + v.z * c; if (k > .01) r = min(r, d / k); } r += .018 * sin(v.x * 9 + art) * sin(v.y * 11) + .012 * sin(v.z * 23 + v.x * 17) + .008 * sin(v.y * 41 + v.z * 37); p.setXYZ(i, v.x * r, v.y * r, v.z * r); } g.computeVertexNormals(); return g;
}
export class Boden {
  constructor(szene, aniso, plan = {}) {
    const D = gelaende(plan), H = this.H = D.H; this.hoehe = (x, z) => holen(H, x, z); this.hell = (x, z) => holen(D.L, x, z); const fl = this.felsen = plan.felsen ? plan.felsen.map(([x, z, r], i) => ({ x, z, r, h: r * (.75 + .5 * (i * .37 % 1)), dreh: i, art: i % 3, y: this.hoehe(x, z) })) : felsen(this.hoehe);
    // Schatten der Felsen: lange halbe Ellipsen nach rechts, in eine eigene Karte gemalt
    const [FX, FZ, FB] = plan.schatten || [-60, -230, 460], st = new T.CanvasTexture(leinwand(2048, 2048, (x, n) => { const k = n / FB; x.fillStyle = '#000'; x.fillRect(0, 0, n, n); x.fillStyle = '#fff'; for (const f of fl) { const X = (f.x - FX) * k, Y = (f.z - FZ) * k, lang = f.h * .82 / TS * k, b = f.r * .84 * k; x.beginPath(); x.ellipse(X, Y, lang, b, 0, -PI / 2, PI / 2); x.ellipse(X, Y, b * .9, b, 0, PI / 2, PI * 1.5); x.fill(); } })); st.flipY = false; st.anisotropy = aniso;
    this.u = { M: { value: karte(D.L, N, aniso, true) }, A: { value: karte(D.A, 1024, aniso, true) }, C: { value: karte(D.C, 1024, aniso, true) }, F: { value: st }, so: { value: SONNE }, sm: { value: null }, smM: { value: new T.Matrix4() }, smW: { value: new T.Vector3(1, 1, 0) }, sg: { value: 9 } };
    const mat = this.mat = new T.ShaderMaterial({ uniforms: this.u, vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }', fragmentShader: `#include <packing>
uniform sampler2D M, A, C, F, sm; uniform mat4 smM; uniform vec3 so, smW; uniform float sg; varying vec3 w;
float h2(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
void main(){
 vec2 q = w.xz; vec3 sicht = cameraPosition - w; float d = length(sicht); sicht /= d;
 float L = texture2D(M, (q - vec2(${X0}., ${Z0}.)) / ${B}.).r * ${SK}; float a = texture2D(A, q / 52.).r * ${SK}, a2 = texture2D(A, q.xy / 347. + .31).r * ${SK}, c = texture2D(C, q / 6.3 + .17).r * ${SK};
 float l = L * mix(1., a, .95) * mix(1., a2, .55) * mix(c, 1., smoothstep(25., 90., d));
 vec2 f = (q - vec2(${FX}., ${FZ}.)) / ${FB}.; if (f.x > 0. && f.y > 0. && f.x < 1. && f.y < 1.) l *= 1. - texture2D(F, f).r;
 // Schatten der Fähre: je weiter weg, desto weicher, denn die Sonne ist eine Scheibe
 if (smW.z > 0.) { vec4 s = smM * vec4(w, 1.); vec3 e = s.xyz / s.w; if (e.x > 0. && e.y > 0. && e.x < 1. && e.y < 1. && e.z < 1. && e.z > 0.) { float weg = e.z * smW.y, r = max(.012, weg * .00465 - .03) / smW.x, o = 0., dr = h2(gl_FragCoord.xy) * 6.283; for (int i = 0; i < 14; i++) { float k = (float(i) + .5) / 14., g = float(i) * 2.39996 + dr; vec2 v = e.xy + vec2(cos(g), sin(g)) * sqrt(k) * r; o += step(e.z, unpackRGBAToDepth(texture2D(sm, v)) + .00005); } l *= o / 14.; } }
 // Mondboden streut anders als Papier: streifend gesehen heller, am hellsten mit der Sonne im Rücken
 float mu0 = so.y * l, mu = max(.03, sicht.y), ph = acos(clamp(dot(sicht, so), -1., 1.)), p = .62 + .75 * exp(-ph * 2.6) + .12 * cos(ph);
 float farbe = .9 + .2 * (h2(floor(q * 1.7)) - .5) * .25 + .1 * sin(q.x * .013 + 2. * sin(q.y * .009)) ; float hell = mu0 / (mu0 + mu * .42 + .16) * p * 1.02 + .0055;
 vec3 o = vec3(1., .965, .915) * hell * farbe; gl_FragColor = vec4(o, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` });
    this.grund = (x, z) => this.hoehe(x, z) - ((x - 300) ** 2 + z * z) / 3474800; const nah = (n, b, x, z, tiefer) => { const g = new T.PlaneGeometry(b, b, n, n); g.rotateX(-PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i) + x, Z = p.getZ(i) + z; p.setXYZ(i, X, this.grund(X, Z) - (tiefer && tiefer(X, Z) ? 1.5 : 0), Z); } return g; }, pf = plan.fein;
    if (pf) { const e = new T.Mesh(nah(pf[3], pf[2], pf[0], pf[1]), mat); e.frustumCulled = false; szene.add(e); } this.netz = new T.Mesh(nah(290, B, X0 + B / 2, 0, pf && ((x, z) => max(abs(x - pf[0]), abs(z - pf[1])) < pf[2] / 2 - 4.9)), mat); this.netz.frustumCulled = false; szene.add(this.netz);
    // bis zum Horizont: Ringe, die der Krümmung des Mondes folgen
    const rn = 90, wn = 180, pos = [], ix = []; for (let j = 0; j <= rn; j++) { const r = 640 * (26 ** (j / rn)); for (let i = 0; i <= wn; i++) { const w = i / wn * 2 * PI, x = 400 + cos(w) * r, z = sin(w) * r, k = min(1, (r - 640) / 500); pos.push(x, this.hoehe(x, z) * (1 - .0 * k) - (r * r) / 3474800 - (r < 760 ? 3 : 0), z); } } for (let j = 0; j < rn; j++) for (let i = 0; i < wn; i++) { const a = j * (wn + 1) + i; ix.push(a, a + 1, a + wn + 1, a + 1, a + wn + 2, a + wn + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(ix); const fern = new T.Mesh(g, mat); fern.frustumCulled = false; mat.side = T.DoubleSide; szene.add(fern);
    // Felsen: gleiches Streugesetz wie der Boden, feine Körnung aus Rauschen
    const fm = new T.ShaderMaterial({ uniforms: { so: this.u.so }, vertexShader: 'varying vec3 w, n, o, c; void main(){ vec4 p = instanceMatrix * vec4(position, 1.); w = p.xyz; vec3 s = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); n = mat3(instanceMatrix) * (normal / (s * s)); o = position * s + instanceMatrix[3].xyz; c = instanceColor; gl_Position = projectionMatrix * viewMatrix * p; }', fragmentShader: `uniform vec3 so; varying vec3 w, n, o, c;
float h3(vec3 p){ p = fract(p * vec3(.1031, .11369, .13787)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float b(vec3 p){ return n3(p * 2.6) * .16 + n3(p * 7.) * .06 + n3(p * 19.) * .018; }
void main(){ vec3 v = cameraPosition - w; float d = length(v); v /= d; vec3 N = normalize(n); float e = .03, b0 = b(o); N = normalize(N - (vec3(b(o + vec3(e,0,0)), b(o + vec3(0,e,0)), b(o + vec3(0,0,e))) - b0) / e * .55 * (1. - smoothstep(60., 220., d)));
 float s = max(0., dot(N, so)), mu = max(.05, dot(N, v)), ph = acos(clamp(dot(v, so), -1., 1.)), p = .62 + .75 * exp(-ph * 2.6) + .12 * cos(ph); float hell = (s / (s + mu * .42 + .16) * p * .76 * (.72 + .5 * n3(o * 4.) * (.6 + .8 * n3(o * 23.)))) * c.r + .0055 + .012 * max(0., -N.y * .5 + .5);
 gl_FragColor = vec4(vec3(1., .968, .922) * hell, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` }), o = new T.Object3D(), fb = new T.Color(); for (let k = 0; k < 6; k++) { const t = fl.filter(f => f.art === k % 3 && f.r > .85 === k > 2); if (!t.length) continue; const i = new T.InstancedMesh(felsform(k % 3, k > 2 ? 9 : 2), fm, t.length); t.forEach((f, n) => { o.position.set(f.x, f.y + f.h * .12, f.z); o.rotation.set(0, f.dreh, 0); o.scale.set(f.r, f.h, f.r); o.updateMatrix(); i.setMatrixAt(n, o.matrix); const h = min(1, this.hell(f.x - f.r * .8, f.z) * 1.2) * .96 + .04; i.setColorAt(n, fb.setScalar(h)); }); i.frustumCulled = false; szene.add(i); }
  }
}
