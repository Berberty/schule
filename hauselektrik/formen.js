// Bausteine für Haus und Schalter: gerundete Kästen, Stoffe, leuchtende Leitungen
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand } from './buehne.js';
const { min, max, PI } = Math;
export const V = (x, y, z) => new T.Vector3(x, y, z), std = o => new T.MeshStandardMaterial(o), lack = o => new T.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: .12, ...o }), leucht = f => new T.MeshBasicMaterial({ color: f, toneMapped: false });
export const klemm = (x, a = 0, b = 1) => max(a, min(b, x)), glatt = k => { k = klemm(k); return k * k * (3 - 2 * k); }, misch = (a, b, k) => a + (b - a) * k;
export function rund(b, h, r) { const s = new T.Shape(), x = b / 2 - r, y = h / 2 - r; s.absarc(x, -y, r, -PI / 2, 0); s.absarc(x, y, r, 0, PI / 2); s.absarc(-x, y, r, PI / 2, PI); s.absarc(-x, -y, r, PI, PI * 1.5); return s; }      // nur Bögen: Doppelte Punkte ergäben an den Fasen Hörner
// Kasten mit runden Kanten: b, h, t außen gemessen, r Eckenradius in der Vorderansicht, f Fase
export const kasten = (b, h, t, r = .04, f = .015) => new T.ExtrudeGeometry(rund(b - 2 * f, h - 2 * f, max(.002, r - f)), { depth: max(.001, t - 2 * f), bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, -t / 2 + f);
export const liegend = (b, t, h, r, f) => kasten(b, t, h, r, f).rotateX(-PI / 2);      // b breit, t tief, h hoch
export function rahmen(b, h, t, r, bi, hi, ri, f = .02, x = 0, y = 0) { const s = rund(b - 2 * f, h - 2 * f, r); s.holes.push(new T.Path(rund(bi + 2 * f, hi + 2 * f, ri).getPoints(8).map(p => p.add(new T.Vector2(x, y))).reverse())); return new T.ExtrudeGeometry(s, { depth: t - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 2, curveSegments: 8 }).translate(0, 0, -t / 2 + f); }
export const umriss = (p, t, f, loch) => { const s = new T.Shape(p.map(q => new T.Vector2(...q))); if (loch) s.holes.push(new T.Path(loch.map(q => new T.Vector2(...q)).reverse())); return new T.ExtrudeGeometry(s, { depth: t - 2 * f, bevelEnabled: f > 0, bevelSize: f, bevelThickness: f, bevelOffset: -f, bevelSegments: 2 }).translate(0, 0, -t / 2 + f); };
export const bild = (w, h, f, dicht = false) => { const t = new T.CanvasTexture(leinwand(w, h, f)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (dicht) t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
export function schein(farbe, w = 256) { return bild(w, w, g => { const v = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); v.addColorStop(0, farbe); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, w, w); }); }

// Rückweg zu einem Weg aus geraden Stücken: läuft im Abstand d daneben (links vom Hinweg, wenn d positiv ist) und beginnt dort, wo der Hinweg endet
export function rueckweg(p, d, start = true) {
  const n = p.map((a, i) => { const f = [p[i - 1] && [p[i - 1], a], p[i + 1] && [a, p[i + 1]]].filter(Boolean).map(([u, v]) => { const x = v[0] - u[0], y = v[1] - u[1], l = Math.hypot(x, y); return l > .01 ? [-y / l, x / l] : null; }).filter(Boolean), g = f.length > 1 && Math.abs(f[0][0] * f[1][0] + f[0][1] * f[1][1]) > .9 ? [f[0]] : f; return [a[0] + d * g.reduce((s, q) => s + q[0], 0), a[1] + d * g.reduce((s, q) => s + q[1], 0), ...a.slice(2)]; }); n.reverse(); return start ? [p.at(-1), ...n] : n;
}
// Leitung: Kern mit wandernden Lichtstücken und weichem Hof. voll 0..1 wie weit die Spannung schon gekommen ist, kraft Helligkeit der Stücke, tempo in Einheiten je Sekunde
const VS = 'varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vP=-p.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*p;}';
const FK = 'varying vec2 vU;varying vec3 vN,vP;uniform vec3 f,r,f2,r2;uniform float streif;uniform float voll,kraft,ph,n,hof,da,von,bis,rest;void main(){float sb=streif>0.?step(.5,fract(vU.y+vU.x*streif)):0.;vec3 fa=mix(f,f2,sb),ra=mix(r,r2,sb);float an=1.-smoothstep(voll-.004,voll+.004,vU.x);float im=step(von,vU.x)*step(vU.x,bis);an*=mix(rest,1.,im);float s=fract(vU.x*n-ph);float d=min(s,1.-s);float st=exp(-d*d*44.)*im;float ko=voll<.999&&voll>.002?exp(-pow((vU.x-voll)*n*1.6,2.))*step(vU.x,voll+.004):0.;float l=an*(.34+st*kraft)+ko;float q=abs(dot(normalize(vN),normalize(vP)));if(hof>.5){gl_FragColor=vec4(fa*l*pow(q,2.6)*.42*da,1.);}else{vec3 c=mix(ra,fa,clamp(an*(.55+st*kraft),0.,1.));c=mix(c,vec3(1.,.97,.9),clamp(st*kraft*an*.75+ko*.8,0.,.9));gl_FragColor=vec4(c*(.62+.38*q),da);}}';
export class Leitung {
  constructor(o, punkte, { farbe = '#f58a3c', dick = .03, ruhe = '#39465e', hof = 3.6, abstand = .55, ecke = .12, teile, zwei } = {}) {
    const k = new T.CurvePath(), p = punkte.map(q => q.isVector3 ? q : V(...q)); let a = p[0];
    for (let i = 1; i < p.length - 1; i++) { const e = min(ecke, a.distanceTo(p[i]) * .5, p[i].distanceTo(p[i + 1]) * .5), v = p[i].clone().add(a.clone().sub(p[i]).setLength(e)), n = p[i].clone().add(p[i + 1].clone().sub(p[i]).setLength(e)); k.add(new T.LineCurve3(a, v)); k.add(new T.QuadraticBezierCurve3(v, p[i], n)); a = n; } k.add(new T.LineCurve3(a, p.at(-1)));
    this.lang = k.getLength(); const N = teile || max(24, Math.round(this.lang / max(ecke, dick) * 3)), weg = this.weg = new T.CatmullRomCurve3(k.getSpacedPoints(N)); weg.arcLengthDivisions = N * 3; this.u = { f: { value: new T.Color(farbe) }, r: { value: new T.Color(ruhe) }, voll: { value: 1 }, kraft: { value: 0 }, ph: { value: 0 }, n: { value: max(1, Math.round(this.lang / abstand)) }, da: { value: 1 }, von: { value: 0 }, bis: { value: 1 }, rest: { value: 1 }, f2: { value: new T.Color(zwei?.[0] || farbe) }, r2: { value: new T.Color(zwei?.[1] || ruhe) }, streif: { value: zwei ? this.lang / (dick * 9) : 0 } };      // zwei: zweite Farbe für den grün-gelben Schutzleiter, [leuchtend, in Ruhe]
    for (const u of [this.u.f, this.u.r, this.u.f2, this.u.r2]) u.value.convertLinearToSRGB();
    this.e = [0, 1].map(h => { const m = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FK, uniforms: { ...this.u, hof: { value: h } }, transparent: true, depthWrite: !h, blending: h ? T.AdditiveBlending : T.NormalBlending, toneMapped: false }), e = new T.Mesh(new T.TubeGeometry(weg, N, dick * (h ? hof : 1), h ? 12 : 10), m); e.renderOrder = h ? 3 : 2; o.add(e); return e; });
  }
  farbe(c) { this.u.f.value.set(c).convertLinearToSRGB(); }
  stell({ voll = 1, kraft = 0, da = 1 }) { this.u.voll.value = voll * 1.01; this.u.kraft.value = kraft; this.u.da.value = da; for (const e of this.e) e.visible = da > .01; this.e[1].visible &&= voll > .001; }
  nur(von, bis, rest) { this.u.von.value = von; this.u.bis.value = bis; this.u.rest.value = rest; }      // Strom fließt nur zwischen von und bis, außerhalb bleibt der Anteil rest des Leuchtens
  durchsicht() { for (const e of this.e) e.material.depthTest = false; }
  lauf(dt, tempo) { this.u.ph.value = (this.u.ph.value + dt * tempo / this.lang * this.u.n.value) % 1; }
}
