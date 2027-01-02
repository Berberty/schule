// 3D-Bild: aufgeschnittene Erde. Eigene Achsen: y zeigt zum Erdbeben in Neuseeland, x nach rechts zur Seite von Kopenhagen, z aus der Schnittfläche heraus. Erdhalbmesser = 1
import * as T from '../saturn-v/lib/three.module.min.js';
const { PI, min, max, tan, cos, sin } = Math, G = PI / 180;
export const vek = (la, lo) => [cos(la * G) * cos(lo * G), cos(la * G) * sin(lo * G), sin(la * G)];
const RAUSCH = `float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ns(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float wolke(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * ns(p); p = p * 2.03 + 7.1; a *= .5; } return s; }`;
const V = 'varying vec3 p; varying vec3 w; void main() { p = position; vec4 q = modelMatrix * vec4(position, 1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }', ENDE = 'gl_FragColor = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.);';
export class Szene {
  constructor(canvas, erde, beben, ziel) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); r.setClearColor('#05060a'); canvas.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    this.s = new T.Scene(); this.k = new T.PerspectiveCamera(26, 1, .1, 60); this.dichte = min(2, devicePixelRatio || 1); const t = new T.Texture(erde); t.wrapS = T.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true;
    const u = new T.Vector3(...beben), z = new T.Vector3(...ziel), x = z.clone().addScaledVector(u, -z.dot(u)).normalize(), n = x.clone().cross(u); this.achsen = [x, u, n]; this.wandel = new T.Matrix3().set(x.x, u.x, n.x, x.y, u.y, n.y, x.z, u.z, n.z); const licht = new T.Vector3(-.5, .6, .7).normalize(); this.u = { bild: { value: t }, dreh: { value: this.wandel }, licht: { value: licht }, kern: { value: 0 }, innen: { value: 0 }, offen: { value: 0 }, zeit: { value: 0 } };
    const kugel = new T.Mesh(new T.SphereGeometry(1, 128, 72), new T.ShaderMaterial({ uniforms: this.u, vertexShader: V, fragmentShader: `varying vec3 p; varying vec3 w; uniform sampler2D bild; uniform mat3 dreh; uniform vec3 licht; void main() { if (p.z > 0.) discard; vec3 g = dreh * normalize(p), n = normalize(p), v = normalize(cameraPosition - w); vec3 c = texture2D(bild, vec2(atan(g.y, g.x) / 6.2831853 + .5, asin(clamp(g.z, -1., 1.)) / 3.14159 + .5), -.5).rgb; c = c * c; c *= .45 + 1.3 * max(0., dot(n, normalize(vec3(licht.xy, -.4)))); float r = 1. - max(0., dot(n, v)); c += vec3(.08, .22, .55) * r * r * r * .8; ${ENDE} }` }));
    const scheibe = new T.Mesh(new T.CircleGeometry(.9995, 192), new T.ShaderMaterial({ uniforms: this.u, vertexShader: V, fragmentShader: `varying vec3 p; uniform float kern, innen, offen, zeit; ${RAUSCH}
void main() { float r = length(p.xy), e = fwidth(r) * 1.2; vec3 q = vec3(p.xy, 0.); float a = wolke(q * 5. + 3.), b = wolke(q * 22.);
  vec3 unbekannt = mix(vec3(.050, .046, .060), vec3(.095, .085, .10), a) * (.75 + .5 * b);
  float tief = (1. - r) / .454; vec3 mantel = mix(vec3(.17, .075, .035), vec3(.58, .17, .035), smoothstep(-.1, 1.15, tief + .5 * (a - .5))) * (.72 + .5 * b);
  vec2 f = p.xy * 10.; float s = wolke(vec3(f + 1.6 * vec2(wolke(vec3(f, zeit * .12)), wolke(vec3(f + 9., zeit * .1))), zeit * .08)); vec3 fluessig = mix(vec3(.80, .22, .015), vec3(1., .66, .13), smoothstep(.22, .75, s));
  vec3 fest = mix(vec3(.80, .66, .42), vec3(1., .95, .80), .5 * a + .5 * wolke(vec3(p.x * 60., p.y * 9., 2.))) * (.86 + .22 * b);
  vec3 c = mix(unbekannt, mantel, offen); if (kern > 0.) { c = mix(fluessig, c, smoothstep(kern - e, kern + e, r)); c *= 1. - .45 * exp(-abs(r - kern) * 90.); } if (innen > 0.) { c = mix(fest, c, smoothstep(innen - e, innen + e, r)); c *= 1. - .35 * exp(-abs(r - innen) * 110.); }
  c = mix(c, vec3(.24, .17, .12), smoothstep(.9935 - e, .9935 + e, r)); ${ENDE} }` }));
    this.s.add(kugel, scheibe); const m = 700, po = new Float32Array(m * 3), fa = new Float32Array(m * 3); for (let i = 0; i < m; i++) { const z = ((i * .61803) % 1) * 2 - 1, w = i * 2.39996 + sin(i * 91.7) * 2, k = Math.sqrt(1 - z * z), h = .25 + .6 * ((i * .7549) % 1) ** 3; po.set([cos(w) * k * 40, sin(w) * k * 40, z * 40], i * 3); fa.set([h * .85, h * .9, h], i * 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(po, 3)); g.setAttribute('color', new T.BufferAttribute(fa, 3)); this.s.add(new T.Points(g, new T.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true })));
    canvas.addEventListener('webglcontextrestored', () => setTimeout(() => dispatchEvent(new Event('resize'))));
  }
  groesse(w, h) { if (this.w === w && this.h === h && this.d === this.dichte) return; this.w = w; this.h = h; this.d = this.dichte; this.r.setPixelRatio(this.dichte); this.r.setSize(w, h, false); }
  // weite: halbe Breite des Ausschnitts in Erdhalbmessern, la und lo: Blickrichtung gegen die Schnittfläche
  kamera(mitte, weite, la, lo, F) { const k = this.k, f = 13, D = weite / tan(f * G); k.fov = min(150, Math.atan(tan(f * G) * this.h / max(1, min(F.w, F.h))) / G * 2); k.aspect = this.w / this.h; const d = [cos(la * G) * sin(lo * G), sin(la * G), cos(la * G) * cos(lo * G)]; k.position.set(mitte[0] + d[0] * D, mitte[1] + d[1] * D, d[2] * D); k.up.set(0, 1, 0); k.lookAt(mitte[0], mitte[1], 0); k.setViewOffset(this.w, this.h, this.w / 2 - (F.x + F.w / 2), this.h / 2 - (F.y + F.h / 2), this.w, this.h); k.updateProjectionMatrix(); k.updateMatrixWorld(); this.vorn = k.position.z > .02; }
  bild(x, y) { const p = new T.Vector3(x, y, 0).project(this.k); return { x: (p.x + 1) / 2 * this.w, y: (1 - p.y) / 2 * this.h, da: this.vorn }; }
  ebene(x, y) { const o = this.k.position, d = new T.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.k).sub(o), t = -o.z / d.z; return [o.x + d.x * t, o.y + d.y * t]; }
  lage(la, lo) { const v = new T.Vector3(...vek(la, lo)); return this.achsen.map(a => a.dot(v)); }
  male() { this.r.render(this.s, this.k); }
}
