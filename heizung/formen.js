// Gemeinsame Formen: gerundete Kästen, Rohre mit sichtbar strömendem Wasser, halb aufgeschnittene Drehkörper, Punktwolken. 1 Einheit = 1 Meter.
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand, punkt } from './buehne.js';
const { min, max, PI, abs } = Math;
export const V = (x, y, z) => new T.Vector3(x, y, z), klemme = (x, a = 0, b = 1) => max(a, min(b, x)), glatt = k => { k = klemme(k); return k * k * (3 - 2 * k); }, mische = (a, b, k) => a + (b - a) * k;
export const std = o => new T.MeshStandardMaterial(o), lack = o => new T.MeshPhysicalMaterial(o), leucht = (f, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(k) });
export const glas = (o = .12, f = '#dcebff') => lack({ color: f, roughness: .03, transparent: true, opacity: o, envMapIntensity: 1.5, depthWrite: false, side: T.DoubleSide });
export const tex = (w, h, f, wdh) => { const t = new T.CanvasTexture(leinwand(w, h, f)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (wdh) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...wdh); } return t; };
let saat = 11; export const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;      // immer dasselbe Bild

// Farbe zur Temperatur: kalt blau, zurückkommendes Heizwasser violettblau, heiß orangerot
const STUFE = [[10, '#1550ff'], [20, '#2a6cff'], [40, '#6d78ff'], [47, '#d765b0'], [55, '#ff5420'], [75, '#ff2a12'], [110, '#ff0f3c'], [155, '#ff6fa8']].map(([t, f]) => [t, new T.Color(f)]);
export function farbe(t, ziel = new T.Color()) { let i = 0; while (i < STUFE.length - 2 && t > STUFE[i + 1][0]) i++; const [a, x] = STUFE[i], [b, y] = STUFE[i + 1]; return ziel.copy(x).lerp(y, klemme((t - a) / (b - a))); }
// Luft: kühl hellblau, warm orange
const L0 = new T.Color('#5fb0ff'), L1 = new T.Color('#ffd9a8'), L2 = new T.Color('#ff7a30'); export const luftfarbe = (k, z) => k < .5 ? z.copy(L0).lerp(L1, k * 2) : z.copy(L1).lerp(L2, k * 2 - 1);

export function rund(w, h, d, r = .03, f = min(r, .012)) {                         // Quader mit runden Ecken und Fase, Mitte im Ursprung
  f = min(f, d * .45, w * .45, h * .45); r = min(max(r, f), w / 2, h / 2); const a = w / 2 - f, b = h / 2 - f, q = max(.0005, r - f), s = new T.Shape(); s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q); s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q); s.quadraticCurveTo(-a, -b, -a + q, -b);
  return new T.ExtrudeGeometry(s, { depth: max(.0005, d - 2 * f), bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 3, curveSegments: 8 }).translate(0, 0, f - d / 2);
}
export function rahmen(w, h, d, b, r = .04) {                                      // Rahmen: außen w mal h, Leiste b breit
  const e = (x, y, u, g) => { const a = x / 2, c = y / 2; g.moveTo(-a + u, -c); g.lineTo(a - u, -c); g.quadraticCurveTo(a, -c, a, -c + u); g.lineTo(a, c - u); g.quadraticCurveTo(a, c, a - u, c); g.lineTo(-a + u, c); g.quadraticCurveTo(-a, c, -a, c - u); g.lineTo(-a, -c + u); g.quadraticCurveTo(-a, -c, -a + u, -c); return g; };
  const s = e(w, h, r, new T.Shape()); s.holes.push(e(w - 2 * b, h - 2 * b, r * .6, new T.Path())); return new T.ExtrudeGeometry(s, { depth: d * .8, bevelEnabled: true, bevelSize: d * .1, bevelThickness: d * .1, bevelOffset: -d * .1, bevelSegments: 2, curveSegments: 8 }).translate(0, 0, -d * .4);
}
export function bahn(punkte, r = .1) {                                             // gerade Stücke mit runden Bögen
  const p = punkte.map(q => q.isVector3 ? q : V(...q)), c = new T.CurvePath(); let a = p[0]; for (let i = 1; i < p.length; i++) { const e = p[i], n = p[i + 1]; if (!n) { c.add(new T.LineCurve3(a, e)); break; } const q = min(r, e.distanceTo(p[i - 1]) * .49, e.distanceTo(n) * .49), x = e.clone().add(p[i - 1].clone().sub(e).setLength(q)), y = e.clone().add(n.clone().sub(e).setLength(q)); if (a.distanceTo(x) > 1e-4) c.add(new T.LineCurve3(a, x)); c.add(new T.QuadraticBezierCurve3(x, e, y)); a = y; } return c;
}
// Aufgeschnittener Drehkörper: nur die hintere Hälfte (plus ein Stück), vorn offen
export const halb = (p, n = 48, weite = PI) => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), n, PI - weite / 2, weite);

// Wasser im Rohr: Farbe zeigt die Temperatur, helle Schlieren zeigen die Strömung. Hinter der Front (front) ist es noch kalt, über luft (Höhe) ist kein Wasser
const VS = 'varying vec2 u;varying vec3 n,b,w;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 p=viewMatrix*q;n=normalize(normalMatrix*normal);b=normalize(-p.xyz);gl_Position=projectionMatrix*p;}';
const FS = `precision highp float;varying vec2 u;varying vec3 n,b,w;uniform vec3 ca,ce,ck;uniform float front,weg,lang,luft,um,hell,takt;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){if(w.y>luft)discard;float l=min(1.,abs(dot(normalize(n),normalize(b)))),s=u.x*lang-weg;vec3 c=u.x<front?mix(ca,ce,u.x):ck;
vec2 q=vec2(s*takt,u.y*um),i=floor(q);i.y=mod(i.y,um);vec2 f=fract(q)-.5;float z=h(i+.5),t=z<.5?smoothstep(.5,.1,abs(f.x))*smoothstep(.32,.05,abs(f.y)):0.;
vec3 o=c*(.3+.75*l)+(c*.6+.28)*t*.75;o+=vec3(.3,.42,.6)*pow(1.-l,2.5)*.5+vec3(.5)*pow(l,26.);o+=vec3(1.)*(1.-smoothstep(0.,.02,luft-w.y))*.5;gl_FragColor=vec4(o*hell,1.);}`;
export function wasser(lang, o = {}) { const u = { ca: new T.Color(), ce: new T.Color(), ck: farbe(16), front: 0, weg: 0, lang, luft: 99, um: 3, hell: 1, takt: 6, ...o }; return new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), side: o.beide ? T.DoubleSide : T.FrontSide }); }

export class Wolke {                                                              // n weiche Lichtpunkte, jeder Punkt aus seiner Phase berechnet. bei(p, k, i, aus): aus = [x, y, z, rot, grün, blau]
  constructor(o, n, groesse, additiv = true) { this.n = n; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 4), 4)); this.e = new T.Points(g, new T.PointsMaterial({ map: punkt(), size: groesse, vertexColors: true, transparent: true, depthWrite: false, blending: additiv ? T.AdditiveBlending : T.NormalBlending })); this.e.frustumCulled = false; o.add(this.e); this.p = Array.from({ length: n }, () => [zufall(), zufall(), zufall(), .8 + zufall() * .4, zufall()]); this.aus = [0, 0, 0, 0, 0, 0, 1]; }
  lauf(dt, tempo, bei) { const { position: a, color: c } = this.e.geometry.attributes, o = this.aus; for (let i = 0; i < this.n; i++) { const p = this.p[i]; p[4] += dt * tempo * p[3]; p[4] -= Math.floor(p[4]); o[3] = o[4] = o[5] = 0; o[6] = 1; bei(p, p[4], i, o); a.setXYZ(i, o[0], o[1], o[2]); c.setXYZW(i, o[3], o[4], o[5], o[6]); } a.needsUpdate = c.needsUpdate = true; }
}
export const fach = (g, mat, n, o) => { const e = new T.InstancedMesh(g, mat, n); e.frustumCulled = false; o.add(e); return e; };
