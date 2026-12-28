// Zwei Protonen, milliardenfach vergrößert: je drei Quarks in einer leuchtenden Hülle. Beim Zusammenstoß ein Blitz.
import * as T from '../saturn-v/lib/three.module.min.js';
import { punkt } from './buehne.js';
export function protonen(eltern) {
  const o = new T.Group(); eltern.add(o); const { sin, cos, max, min, exp } = Math;
  const bau = () => { const g = new T.Group(), h = new T.Mesh(new T.SphereGeometry(.16, 48, 32), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 n,v;void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(mix(vec3(.18,.42,1.),vec3(.85,.95,1.),f*f),.3+.7*pow(f,1.8));}' })); h.renderOrder = 4; g.add(h);
    const q = ['#ff7a6b', '#8dff9e', '#7ab8ff'].map(c => { const m = new T.Mesh(new T.SphereGeometry(.044, 24, 18), new T.MeshStandardMaterial({ color: c, roughness: .25, emissive: c, emissiveIntensity: 1.1, depthTest: false, transparent: true })); m.renderOrder = 5; g.add(m); return m; }); o.add(g); return { g, q }; };
  const a = bau(), b = bau(), hof = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: '#fff1d6', blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true })); hof.renderOrder = 6; o.add(hof); let x = 3;
  return { orte: () => [-x, x],
    stell(stufe, uhr, blitz, z) {
    const an = stufe === 2 || stufe === 3 && blitz > 0; a.g.visible = b.g.visible = an; if (stufe === 2) x = .36 + 2.6 * exp(-max(0, uhr - .8) * .9); else if (blitz > 0) x = .36 * min(1, blitz / 1.1) ** .7; a.g.position.x = -x; b.g.position.x = x;
    for (const [p, s] of [[a, 1], [b, -1]]) p.q.forEach((m, i) => { const w = uhr * 1.7 * s + i * 2.094; m.position.set(.07 * sin(w * .7 + i), .075 * sin(w), .075 * cos(w)); });
    const t = stufe === 3 && blitz <= 0 ? uhr - 1.2 : -1; hof.visible = t >= 0 && t < 4; const k = hof.visible ? exp(-t * 1.3) : 0; hof.material.opacity = min(1, k * 1.4); hof.scale.setScalar(.4 + 5 * k);
  } };
}
