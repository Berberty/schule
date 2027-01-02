// Zutaten für mehrere Stationen: Quader mit runden Kanten, Laborwaage, Flamme, Gas aus zwei Sorten Teilchen, glimmende Wolle
import * as T from '../saturn-v/lib/three.module.min.js';
import { bauer, dreher } from './buehne.js';
import { Punkte, V, std, bildstoff, zufallsrichtung } from './raum.js';
const { sin, cos, PI, min, max, exp, hypot, random, abs } = Math;
export function quader(l, h, b, r = .05) {                                      // Mitte im Ursprung
  const P = []; for (const [a, b2, w] of [[1, -1, -PI / 2], [1, 1, 0], [-1, 1, PI / 2], [-1, -1, PI]]) for (let i = 0; i <= 5; i++) P.push(new T.Vector2(a * (l / 2 - r) + r * cos(w + i * PI / 10), b2 * (h / 2 - r) + r * sin(w + i * PI / 10))); const s = new T.Shape(P);
  const q = min(r, b / 2 - .001) * .6, g = new T.ExtrudeGeometry(s, { depth: b - 2 * q, bevelEnabled: true, bevelThickness: q, bevelSize: q, bevelOffset: -q, bevelSegments: 3, curveSegments: 5 }); return g.translate(0, 0, -b / 2 + q);
}
export class Waage {                                                            // Teller oben bei y = 1,16, Anzeige vorn
  constructor(o, s) {
    const m = bauer(o); m(quader(3.5, .78, 3, .14), s.weiss, 0, .5, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) m(dreher([[0, 0], [.2, 0], [.22, .05], [.2, .11], [0, .11]], 32), s.gummi, x * 1.4, 0, z * 1.15); m(dreher([[0, 0], [.34, 0], [.34, .2], [0, .2]], 40), s.matt, 0, .88, 0); m(dreher([[0, 0], [1.2, 0], [1.25, .02], [1.25, .06], [1.2, .1], [0, .1]], 80), s.stahl, 0, 1.06, 0);
    this.bild = bildstoff(512, 150, () => { }); this.x = this.bild.image.getContext('2d'); m(new T.PlaneGeometry(1.9, .56), new T.MeshBasicMaterial({ map: this.bild, toneMapped: false }), -.5, .5, 1.512).castShadow = false; for (const x of [.95, 1.33]) m(dreher([[0, -.02], [.13, -.02], [.13, .02], [.11, .05], [0, .05]], 30).rotateX(PI / 2), s.matt, x, .5, 1.5);
  }
  schreibe(t) { if (t === this.t) return; this.t = t; const g = this.x; g.fillStyle = '#0a1f26'; g.fillRect(0, 0, 512, 150); g.fillStyle = '#8ff3d4'; g.font = '700 112px "Barlow Condensed",sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(t, 486, 80); this.bild.needsUpdate = true; }
}
// Flamme: eine Fläche, die immer zur Kamera schaut. setze(k, hell): Größe 0 bis 1, Helligkeit
export class Flamme {
  constructor(o, h, b = h * .42, blau = false) {
    this.u = { z: { value: random() * 9 }, k: { value: 1 }, hell: { value: 1 }, m: { value: new T.Vector2(b, h) }, blau: { value: +blau } };
    this.m = new T.Mesh(new T.PlaneGeometry(2, 1, 1, 1).translate(0, .5, 0), new T.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, toneMapped: false,
      vertexShader: 'varying vec2 q;uniform vec2 m;uniform float k;void main(){q=vec2(position.x,position.y*1.25-.12);vec3 r=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]));vec3 w=(modelMatrix*vec4(0.,0.,0.,1.)).xyz+r*position.x*m.x*(.45+.55*k)+vec3(0.,(position.y*1.25-.12)*m.y*k,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader: `varying vec2 q;uniform float z,k,hell,blau;void main(){float y=q.y,x=q.x+y*y*(sin(z*7.+y*5.)*.10+sin(z*11.3+y*9.)*.05);float yy=clamp(y,0.,1.);float w=.62*pow(yy+.02,.42)*pow(1.-yy,.72)*1.45;float d=abs(x)/max(w,.001);float a=smoothstep(1.05,.45,d)*smoothstep(-.02,.05,y)*smoothstep(1.,.9,y);
vec3 innen=mix(vec3(1.,.97,.80),vec3(1.,.72,.22),smoothstep(.25,1.,y));vec3 c=mix(innen,vec3(1.,.42,.06),smoothstep(.45,1.,d));float u=smoothstep(.24,.02,y);c=mix(c,vec3(.16,.36,1.),u*.9);float kern=smoothstep(.42,.1,d)*smoothstep(.30,.08,y);a*=mix(1.,.45,max(u,kern));
if(blau>1.5){c=mix(vec3(1.,.82,1.),vec3(.58,.20,1.),smoothstep(.0,.9,d*.7+.5*y));}else if(blau>.5){c=mix(vec3(.55,.85,1.),vec3(.1,.3,1.),smoothstep(.1,.8,d+.5*y));a*=.75;}
float hof=exp(-dot(vec2(x*1.9,(y-.42)*1.7),vec2(x*1.9,(y-.42)*1.7))*3.2)*.20*(1.-smoothstep(.75,1.,abs(q.x)))*smoothstep(-.12,.05,y)*smoothstep(1.13,.8,y);vec3 f=c*a*hell+vec3(1.,.55,.18)*hof*(1.-blau)*hell;gl_FragColor=vec4(f*min(1.,k*6.),a*.55*min(1.,k*6.));\n#include <colorspace_fragment>\n}` })); this.m.frustumCulled = false; this.m.renderOrder = 6; o.add(this.m);
  }
  setze(k, dt, hell = 1) { this.m.visible = k > .01; this.u.k.value = k; this.u.hell.value = hell; this.u.z.value = (this.u.z.value + dt) % 900; }
}
export const SAUER = '#ff8b72', STICK = '#7fb2ff';
// Gas aus Sauerstoff (rot) und Stickstoff (blau). raum: { zufall(): [x,y,z], wand(p,v) hält die Teilchen im Gefäß }. Verschwundene fliegen erst zu ziel(), neue kommen aus quelle
export class Gas {
  constructor(o, nO, nN, gr, raum, tempo = 1) { this.raum = raum; this.tempo = tempo; const neu = () => ({ p: raum.zufall(), v: zufallsrichtung().map(q => q * tempo * (.7 + random() * .7)), da: 2 }); this.a = [Array.from({ length: nO }, neu), Array.from({ length: nN }, neu)]; this.f = [new Punkte(o, nO || 1, gr, SAUER, 1), new Punkte(o, nN || 1, gr, STICK, .85)]; }
  takt(dt, o = 1, n = 1, ziel, quelle) {                                       // o, n: Anteil, der noch da ist
    [o, n].forEach((k, s) => { const L = this.a[s], F = this.f[s], N = k * L.length; L.forEach((q, i) => {
      const { p, v } = q, soll = i < N - 1e-6; if (soll && q.da < 2) { q.da = 2; const r = dt > .5 || !quelle ? this.raum.zufall() : quelle(); for (let j = 0; j < 3; j++) p[j] = r[j]; } if (!soll && q.da === 2) { q.da = dt > .5 || !ziel ? 0 : 1; q.z = ziel?.(); }
      if (q.da === 1) { const d = hypot(p[0] - q.z[0], p[1] - q.z[1], p[2] - q.z[2]), f = min(1, dt * 3.2 * this.tempo / max(d, .01)); for (let j = 0; j < 3; j++) p[j] += (q.z[j] - p[j]) * f; if (d < .06) q.da = 0; } else if (q.da === 2 && dt < .5) { for (let j = 0; j < 3; j++) p[j] += v[j] * dt; this.raum.wand(p, v); }
      q.da ? F.setz(i, ...p) : F.weg(i); }); F.fertig(); });
  }
}
export const kugelraum = (r, m = [0, 0, 0], unten = -9) => ({ zufall() { for (;;) { const d = zufallsrichtung(), q = r * Math.cbrt(random()), p = d.map((x, j) => x * q + m[j]); if (p[1] > unten) return p; } }, wand(p, v) { const d = p.map((x, j) => x - m[j]), l = hypot(...d); if (l > r) { const n = d.map(x => x / l), s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2]; for (let j = 0; j < 3; j++) { if (s > 0) v[j] -= 2 * s * n[j]; p[j] = m[j] + n[j] * r; } } if (p[1] < unten) { p[1] = unten; v[1] = abs(v[1]); } } });
export const rohrraum = (r, x, z, grenzen) => ({ zufall() { const a = random() * 2 * PI, q = r * Math.sqrt(random()), [u, o] = grenzen(); return [x + q * cos(a), u + random() * (o - u), z + q * sin(a)]; }, wand(p, v) { const a = p[0] - x, b = p[2] - z, l = hypot(a, b), [u, o] = grenzen(); if (l > r) { const n = a / l, m = b / l, s = n * v[0] + m * v[2]; if (s > 0) { v[0] -= 2 * s * n; v[2] -= 2 * s * m; } p[0] = x + n * r; p[2] = z + m * r; } if (p[1] < u) { p[1] = u; v[1] = abs(v[1]); } if (p[1] > o) { p[1] = o; v[1] = -abs(v[1]); } } });
// Stahlwolle: viele dünne Fäden. Glutfront läuft von zuend aus durch, danach ist der Faden dunkel. setze(front, glut)
export class Wolle {
  constructor(o, R = .62, H = .3, faeden = 190) {
    const P = [], N = [], I = [], q = V(), K = 34, E = 4; for (let f = 0; f < faeden; f++) { const pt = []; let d = zufallsrichtung(), p = zufallsrichtung().map((x, j) => x * (j === 1 ? H : R) * Math.cbrt(random())); for (let i = 0; i < 10; i++) { pt.push(V(...p)); const w = zufallsrichtung(); d = d.map((x, j) => x * .72 + w[j] * .6); p = p.map((x, j) => x + d[j] * .15); const l = hypot(p[0] / R, p[1] / H, p[2] / R); if (l > 1) { p = p.map(x => x / l); d = d.map((x, j) => x - p[j] * 1.6); } }
      const g = new T.TubeGeometry(new T.CatmullRomCurve3(pt), K, .0065 + random() * .004, E), b = P.length / 3; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); for (const i of g.index.array) I.push(i + b); g.dispose(); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); this.u = { front: { value: -1 }, glut: { value: 1 }, zuend: { value: V() }, zt: { value: 0 } }; const m = std({ color: '#b9c0ca', metalness: .9, roughness: .34 });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, this.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwo=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 wo;uniform float front,glut,zt;uniform vec3 zuend;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat dd=length(wo-zuend)+.05*sin(wo.x*31.+wo.y*17.)+.05*sin(wo.z*27.-wo.y*23.);float ver=smoothstep(.0,.07,front-dd);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.04,.055),ver*.9);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=1.-.75*ver;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat gg=smoothstep(.0,.05,front-dd)*exp(-max(0.,front-dd-.03)*6.5)*glut*(.75+.25*sin(zt*23.+wo.x*40.+wo.z*33.));totalEmissiveRadiance+=mix(vec3(1.,.12,.01),vec3(1.,.72,.3),gg)*gg*5.;'); }; m.customProgramCacheKey = () => 'wolle';
    this.m = new T.Mesh(g, m); this.m.castShadow = true; o.add(this.m); this.R = R; this.H = H; this.f = new Punkte(this.m, 90, .07, '#ffb45a', 1); this.fl = Array.from({ length: 90 }, () => ({ l: 0 })); this.licht = new T.PointLight('#ff8a3c', 0, 6, 1.6); this.m.add(this.licht);
    this.schein = new T.Sprite(new T.SpriteMaterial({ map: this.f.m.material.map, color: '#ff7a2a', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); this.schein.scale.setScalar(3.4); this.schein.renderOrder = 5; this.m.add(this.schein);
  }
  setze(front, glut, dt, grenze = 9) { const u = this.u; u.front.value = front; u.glut.value = glut; u.zt.value += dt; const an = front > 0 && front < 1.45 && glut > .05, h = an ? min(1, front * 5) * min(1, (1.45 - front) * 2.5) * glut : 0, fl = .85 + .15 * sin(u.zt.value * 31) * sin(u.zt.value * 17); this.licht.intensity = 7 * h * fl; this.schein.material.opacity = .30 * h * fl;
    this.fl.forEach((q, i) => { if (q.l <= 0) { if (h > .1 && dt < .5 && random() < dt * 2.2) { const d = zufallsrichtung(), z = u.zuend.value, r = front * (.7 + .3 * random()); q.p = [z.x + d[0] * r, d[1] * this.H * .8, z.z + d[2] * r]; const e = hypot(q.p[0] / this.R, q.p[2] / this.R); if (e > 1) { q.p[0] /= e; q.p[2] /= e; } q.v = [d[0] * .9, .9 + random() * 1.5, d[2] * .9]; q.l = .35 + random() * .6; } else { this.f.weg(i); return; } } q.l -= dt; q.v[1] -= 3.2 * dt; for (let j = 0; j < 3; j++) q.p[j] += q.v[j] * dt; if (hypot(...q.p) > grenze) q.l = 0; q.l > 0 ? this.f.setz(i, ...q.p) : this.f.weg(i); }); this.f.fertig(); }
}
