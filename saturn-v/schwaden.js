// Dünne Schwaden: kalter Dampf an den Tanks und die Abgasfahne oberhalb des berechneten Bodenrauchs.
// Jeder Schwaden folgt allein aus der Zeit: Aus seiner Nummer ergeben sich Entstehungszeit und Zufallswerte, aus dem Alter Ort, Größe
// und Dichte. Nichts wird von Bild zu Bild mitgeführt, deshalb läuft das mit dem Zeitregler vorwärts wie rückwärts.
// Die Schwaden haben keinen eigenen Umriss: Alle lesen dieselbe Verwirbelung an ihrem Ort im Raum und gehen so ineinander über.
import * as THREE from 'three';
import {bahn} from './zeit.js';
import {VOLQ} from './rauch.js';

const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const wuerfel = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };      // Zufallswert aus Nummer und Kennzahl
const WIND = [-2.8, 2.8];                // m/s in x und z, wie in der Strömungssimulation
const LUFT = [[41, 5.1, 16], [66, 5.1, 15], [84, 3.4, 10]], LT = .07, LL = 7;      // kalte Tankwände: Oberkante, Radius und Länge in m; Abstand und Lebensdauer der Schwaden in s
const FT = .07, FL = 9, FLW = 36;        // Abgasfahne: Abstand und Lebensdauer in s; aus der Ferne sieht man auch die alte, dünne Fahne noch
const MAX = LUFT.length * Math.ceil(LL / LT + 1) + Math.ceil(FLW / FT + 1);

export class Schwaden {
  constructor(szene, pre, u) {
    const g = this.g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const n of ['iA', 'iB']) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage));
    this.u = {...u, dr: {value: 0}};
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({...pre, uniforms: this.u,
      vertexShader: `attribute vec4 iA,iB;varying vec3 wq;varying vec2 qq;varying vec4 B;varying float vz,sz,S;uniform highp sampler3D vol;uniform vec2 vk;${VOLQ}
 void main(){vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec3 w=iA.xyz+(r*position.x+u*position.y)*iA.w;vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;vz=-v.z;sz=iA.w;wq=w;qq=position.xy;B=iB;
 vec3 q=volq(iA.xyz);S=vk.x*volin(q)>.5?textureLod(vol,q,1.).b:1.;}`,
      fragmentShader: `uniform sampler2D dep;uniform vec2 res,nf;uniform highp sampler3D bn;uniform vec3 sun,fogc,fp;uniform float fi,fq,dr;varying vec3 wq;varying vec2 qq;varying vec4 B;varying float vz,sz,S;
 void main(){vec3 q=(wq-vec3(-2.8,0.,2.8)*dr)*B.z,gx=dFdx(q),gy=dFdy(q);float r=dot(qq,qq);if(r>=1.)discard;
 float z=texture2D(dep,gl_FragCoord.xy/res).r;z=nf.x*nf.y/(nf.y-z*(nf.y-nf.x));
 float d=B.x*exp(-2.6*r)*(1.-r)*clamp((z-vz)/(sz*.8)+.5,0.,1.)*smoothstep(2.,18.,vz);if(d<.0008)discard;
 vec4 n=textureGrad(bn,q,gx,gy)-.5,m=textureGrad(bn,q*3.1+n.yzx*.5,gx*3.1,gy*3.1)-.5;
 float w=n.x+.6*m.x,wl=n.a+.6*m.a;d*=exp(mix(4.6,2.3,B.w)*w-.35*(1.-B.w));
 float a=1.-exp(-d);if(a<.002)discard;
 vec3 alb=mix(vec3(.93,.94,.95),vec3(.30,.27,.25),B.y);
 float mu=dot(normalize(wq-cameraPosition),sun);
 vec3 c=alb*(S*(.45+.55*exp(-2.2*max(0.,wl-w+.15)))*(.8+.55*pow(max(mu,0.),4.))*vec3(3.0,2.6,2.1)+vec3(.42,.52,.70));
 vec3 e=fp-wq;c+=alb*fi/(1.+dot(e,e)/1100.)*vec3(1.,.30,.06);
 c=mix(c,fogc,1.-exp(-vz*vz*fq));gl_FragColor=vec4(c*a,a);}`}));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; szene.add(this.mesh);
    this.pos = new THREE.Vector3(); this.rot = new THREE.Euler(); this.auf = new THREE.Vector3(); this.z = {};
  }
  // Alle Schwaden zur Zeit t in die Puffer schreiben. weit: 0 = Kamera an der Rampe, 1 = Kamera mehrere Kilometer weg
  zeit(t, weit = 0) {
    const A = this.g.attributes.iA.array, B = this.g.attributes.iB.array, {pos, rot, auf, z} = this; let n = 0;
    const dazu = (x, y, zz, s, o, russ, fein, glatt = 0) => { if (o < .003) return; A.set([x, y, zz, s], n * 4); B.set([o, russ, fein, glatt], n * 4); n++; };
    const lage = te => { bahn.bei(te, z); bahn.lage(te, pos, rot, z); auf.set(0, 1, 0).applyEuler(rot); };
    // Kalter Dampf an den Tanks: Feuchte Luft kühlt sich an der Wand ab, sinkt an der Rakete herab und weht mit dem Wind davon.
    if (t < 4 + LL) LUFT.forEach(([hoch, r, lang], j) => {
      for (let i = Math.ceil((t - LL) / LT); i <= t / LT + .8; i++) {
        const te = (i - .8 * wuerfel(i, j)) * LT, a = t - te; if (a < 0 || a > LL || te > 4) continue;
        lage(te);
        const w = -1.1 + 2.1 * wuerfel(i, j + 5), e = 1 - Math.exp(-.45 * a), weg = r + .2 + 2.2 * e * wuerfel(i, j + 9), s = .9 + 5.6 * (1 - Math.exp(-.3 * a)), tief = lang * wuerfel(i, j + 17);      // entlang der ganzen Tankwand: ein Schleier, keine Bäusche
        dazu(pos.x + auf.x * hoch + Math.cos(w) * weg + WIND[0] * (a - e / .45), pos.y + auf.y * (hoch - tief) - 2.3 * a * (.4 + .6 * e) + z.v * e / .45, pos.z + auf.z * hoch - Math.sin(w) * weg + WIND[1] * (a - e / .45),
          s, .042 * (.2 + 1.6 * wuerfel(i, j + 13)) * Math.min(1, a * 1.5) * (1 - ss(.2, 1, a / LL)) / (1 + .2 * s) * (1 - ss(-1, 4, te) * .7), 0, 1 / 17);
      }
    });
    // Abgasfahne: entsteht am Ende des Strahls, wird abgebremst, breiter und dünner. Aus der Ferne bleibt sie als dünner Faden stehen,
    // den der Wind in jeder Höhe anders verweht.
    const leben = weit > 0 ? FLW : FL, mix = (a, b) => a + (b - a) * weit;
    if (t > 4) for (let i = Math.ceil((t - leben) / FT); i <= t / FT; i++) {
      const te = i * FT, a = t - te; if (a < 0 || a > leben || te < 4) continue;
      lage(te);
      const o = ss(110, 330, z.h) * mix(1 - ss(4500, 7500, z.h), 1 - .7 * ss(5000, 11000, z.h)) * mix(a < FL ? 1 - ss(.25, 1, a / FL) : 0, (1 - .72 * ss(1, 12, a)) * (1 - ss(.45, 1, a / FLW))); if (o <= 0) continue;
      const L = Math.min(230, 34 + z.h * 1.5) * (.72 + .24 * wuerfel(i, 1)), e = (1 - Math.exp(-.9 * a)) / .9, q = L + 30 * e, s = 13 + 26 * (1 - Math.exp(-.28 * a)) + 5 * wuerfel(i, 2) + weit * (.9 * a + .012 * z.v * Math.min(1, a / 3)), st = 1 + Math.min(a, 9), w = weit * a * ss(2, 14, a);
      dazu(pos.x - auf.x * q + (wuerfel(i, 3) - .5) * 5 * st + WIND[0] * a * .6 + w * 3.4 * Math.sin(z.h / 620 + .8), pos.y - auf.y * q + (wuerfel(i, 4) - .5) * 5 * st, pos.z - auf.z * q + (wuerfel(i, 5) - .5) * 5 * st + WIND[1] * a * .6 + w * 3 * Math.sin(z.h / 910 + 2.1),
        s, mix(.17, .15) * o * Math.min(1, a * 1.6), .55 + .3 * wuerfel(i, 6), 1 / mix(95, 170), weit);
    }
    this.u.dr.value = t;
    this.g.instanceCount = n; this.mesh.visible = n > 0;
    for (const k of ['iA', 'iB']) { const at = this.g.attributes[k]; at.clearUpdateRanges(); at.addUpdateRange(0, n * 4); at.needsUpdate = true; }
  }
}
