// Werkstoffe des Bausatzes. Ein gemeinsames Korn (Rauschen im Raum des Teils) bricht glatte Flächen, ohne dass ein Teil eigene Bilder braucht.
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand } from './buehne.js';
// Name: [Farbe, Metall, Rauheit, Korn (Farbe), Korn (Rauheit), Körnung je Meter, Extras]
const LISTE = {
  haut: ['#ffffff', .05, .5, .05, .12, 3], weiss: ['#eceae4', .04, .5, .06, .1, 4], schwarz: ['#1b1c20', .1, .5, .1, .12, 4], alu: ['#b9bfc8', .85, .38, .08, .14, 5], blank: ['#d7dbe1', .95, .24, .05, .12, 7], guss: ['#9fa3a8', .8, .5, .1, .12, 14], dunkel: ['#3a3d44', .5, .55, .1, .1, 9],
  gruen: ['#8a9a6c', .3, .55, .09, .1, 4], gelb: ['#b9a75a', .35, .55, .09, .1, 4], stahl: ['#c3c6cb', .95, .3, .07, .14, 9], titan: ['#a8a39c', .9, .36, .1, .14, 8], inconel: ['#a19a91', .9, .38, .1, .16, 7], rohr: ['#cfd0cf', .95, .28, .06, .12, 9], heiss: ['#7e7770', .85, .46, .16, .16, 8],
  kupfer: ['#c77b4d', .95, .32, .1, .14, 9], messing: ['#d7b36a', .95, .3, .07, .12, 9], gold: ['#e0a63f', .95, .3, .06, .1, 9, { knitter: 1 }], silber: ['#dfe3ea', .95, .28, .05, .1, 9, { knitter: 1 }], schaum: ['#d8c79a', 0, .85, .1, .05, 8], kork: ['#a88a60', 0, .9, .16, .05, 20], gfk: ['#b7a983', .02, .55, .08, .08, 12],
  graphit: ['#2c2d30', .25, .6, .1, .1, 12], gummi: ['#202124', 0, .75, .06, .05, 9], orange: ['#e0762c', 0, .75, .06, .05, 9], tuch: ['#e6e3da', 0, .9, .06, .03, 16], kabel: ['#d9d3c2', .05, .6, .08, .08, 18], elek: ['#9fb0b8', .35, .45, .05, .1, 7], kasten: ['#e1e2df', .15, .42, .04, .08, 7], rot: ['#b7322a', .15, .45, .06, .08, 7],
  blei: ['#6d7178', .6, .6, .1, .1, 12], keramik: ['#e9e4d8', 0, .6, .05, .05, 12], wabe: ['#c8ccd3', .8, .4, .05, .1, 6, { wabe: 1 }], wabeg: ['#cdbb8d', .05, .6, .05, .1, 6, { wabe: 1 }], glas: ['#9fc3d8', 0, .05, .02, .02, 3, { glas: 1 }], treib: ['#8d5a3c', 0, .8, .1, .05, 12], blau: ['#3a66b0', .15, .45, .05, .08, 7], ablat: ['#8b6f52', 0, .85, .12, .05, 16],
};
const GOLD = new T.Color('#ffc52e');
export function stoffe(lackbild) {
  const S = {}, rollen = new Map(), puls = { value: 0 }; let wabe; const ebenen = [new T.Plane(new T.Vector3(0, 0, -1), 0)], ueber = [new T.Plane(new T.Vector3(0, 1, 0), 0)], unter = [new T.Plane(new T.Vector3(0, -1, 0), 0)];
  // Jeder Werkstoff in drei Rollen: ganz, als Schnittmodell (Schnittflächen rot wie im Museum) oder als Glas, durch das man die Strömung sieht
  const mache = (n, rolle = '') => { const [farbe, metalness, roughness, kf, kr, kg, x = {}] = LISTE[n], schnitt = rolle[0] === 's', klar = rolle[0] === 'g';
    const m = new T.MeshStandardMaterial({ color: farbe, metalness, roughness }); if (n === 'haut') m.map = lackbild; if (x.glas) { m.transparent = true; m.opacity = .42; m.envMapIntensity = 1.8; } if (rolle.endsWith('|')) m.clippingPlanes = ebenen; if (rolle === '^' || rolle === '_') m.clippingPlanes = rolle === '^' ? ueber : unter; if (schnitt) m.side = T.DoubleSide; if (klar) { m.transparent = true; m.depthWrite = false; m.envMapIntensity = 1.5; }
    if (x.wabe) { wabe ||= wabenbild(); m.bumpMap = wabe; m.bumpScale = 3; m.map = wabe; }
    m.onBeforeCompile = s => { s.uniforms.uPuls = puls;
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec2 aZeig; varying vec2 vZeig; varying vec3 vRoh;${n === 'haut' ? ' attribute vec2 aHaut;' : ''}`).replace('#include <uv_vertex>', `#include <uv_vertex>\nvZeig = aZeig; vRoh = position;${n === 'haut' ? ' vMapUv = vec2(atan(-position.z, position.x) * .15915494 + aHaut.x, position.y / 110.65 + aHaut.y);' : ''}`);
      let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vZeig; varying vec3 vRoh; uniform float uPuls;
        float wuerfel(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float korn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(wuerfel(i), wuerfel(i + vec3(1,0,0)), f.x), mix(wuerfel(i + vec3(0,1,0)), wuerfel(i + vec3(1,1,0)), f.x), f.y), mix(mix(wuerfel(i + vec3(0,0,1)), wuerfel(i + vec3(1,0,1)), f.x), mix(wuerfel(i + vec3(0,1,1)), wuerfel(i + vec3(1,1,1)), f.x), f.y), f.z); }`);
      // Die Naht der Lackierung liegt hinter dem Sprung des Winkels: dort die kleinere der beiden Ableitungen nehmen
      if (n === 'haut') f = f.replace('#include <map_fragment>', 'vec2 hu = vMapUv, hw = vec2(fract(hu.x + .5), hu.y); vec2 gx = abs(dFdx(hu.x)) < .5 ? dFdx(hu) : dFdx(hw), gy = abs(dFdy(hu.x)) < .5 ? dFdy(hu) : dFdy(hw); diffuseColor *= textureGrad(map, hu, gx, gy);');
      if (x.wabe) f = f.replace('#include <map_fragment>', 'diffuseColor.rgb *= .35 + .75 * texture2D(map, vMapUv).r;');
      f = f.replace('#include <color_fragment>', `#include <color_fragment>\nfloat k1 = korn(vRoh * ${kg.toFixed(1)}), k2 = korn(vRoh * ${(kg * 6.3).toFixed(1)} + 7.); float kn = (k1 * .65 + k2 * .35) * 2. - 1.; diffuseColor.rgb *= 1. + kn * ${kf.toFixed(3)};`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + kn * ${kr.toFixed(3)}, .06, 1.);`);
// Knitterfolie: ebene Facetten mit scharfen Knicken, zwei Größen
      if (x.knitter) f = f.replace('#include <common>', `#include <common>
        vec3 streu(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
        vec3 facette(vec3 x){ vec3 i = floor(x), f = fract(x), n = vec3(0.); float d = 9.; for (int a = -1; a < 2; a++) for (int b = -1; b < 2; b++) for (int c = -1; c < 2; c++) { vec3 g = vec3(a, b, c), h = streu(i + g + 200.), q = g + h - f; float e = dot(q, q); if (e < d) { d = e; n = h; } } return n - .5; }`).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + .62 * facette(vRoh * 11.) + .3 * facette(vRoh * 27.));');
      f = f.replace('#include <opaque_fragment>', `float rand = pow(max(0., 1. - abs(dot(normalize(normal), normalize(vViewPosition)))), 2.5); outgoingLight = mix(outgoingLight, outgoingLight * .16 + vec3(.05, .075, .13) * (.35 + rand), vZeig.y); outgoingLight += vec3(${GOLD.r.toFixed(3)}, ${GOLD.g.toFixed(3)}, ${GOLD.b.toFixed(3)}) * (rand * .9 + .07) * min(1., vZeig.x); outgoingLight = mix(outgoingLight, vec3(1., .56, .05) * (.1 + 1.5 * dot(outgoingLight, vec3(.3, .5, .2)) + .5 * rand), clamp(vZeig.x - 1., 0., 1.) * uPuls);${schnitt ? ' if (!gl_FrontFacing) outgoingLight = mix(vec3(.5, .085, .06), vec3(1., .5, .04), clamp(vZeig.x - 1., 0., 1.) * (.45 + .55 * uPuls)) * (1. - .75 * vZeig.y) * (.85 + .15 * kn);' : ''}${klar ? ' diffuseColor.a = clamp(.1 + .75 * rand + .25 * vZeig.x * rand + .6 * dot(totalSpecular, vec3(.33)), 0., .92) * (1. - .5 * vZeig.y);' : ''}\n#include <opaque_fragment>`);
      s.fragmentShader = f;
    }; m.customProgramCacheKey = () => (n === 'haut' ? 'haut' : [kf, kr, kg, x.knitter, x.wabe].join()) + rolle; return m;
  }; for (const n in LISTE) S[n] = mache(n);
  Object.defineProperty(S, 'rolle', { value: (n, r) => { if (!r) return S[n]; const k = n + r; if (!rollen.has(k)) rollen.set(k, mache(n, r)); return rollen.get(k); } }); Object.defineProperty(S, 'ebenen', { value: ebenen }); Object.defineProperty(S, 'puls', { value: puls }); Object.defineProperty(S, 'hoehe', { value: y => { ueber[0].constant = -y; unter[0].constant = y; } }); return S;
}
// Sechseckige Zellen, kachelbar. Eine Kachel ist 40 mal 69 Millimeter groß
function wabenbild() {
  const w = 128, h = 222, t = new T.CanvasTexture(leinwand(w, h, g => { g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, w, h); const r = w / 4 / Math.cos(Math.PI / 6) * .88; for (let y = -1; y <= 4; y++) for (let x = -1; x <= 3; x++) { const X = (x + (y & 1) / 2) * w / 2, Y = y * h / 4; const v = g.createLinearGradient(X, Y - r, X, Y + r); v.addColorStop(0, '#101010'); v.addColorStop(1, '#4c4c4c'); g.fillStyle = v; g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; g.lineTo(X + r * Math.cos(a), Y + r * Math.sin(a)); } g.fill(); } })); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(25, 14.5); t.anisotropy = 8; return t;
}

// Helles, neutrales Studio für die Spiegelungen und ein nachtblauer Hintergrund mit sanftem Schein
export function studio(r, szene) {
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#56607a', .75, 0, 0, 0, 40, 26, 40); k('#10131c', .6, 0, -10, 0, 40, .4, 40); k('#fff4e6', 13, 8, 11, 7, 8, .6, 7); k('#f4f7ff', 5, -11, 3, 14, 5, 9, .5); k('#fff3e0', 3, 13, 1, 15, 4, 10, .5); k('#eef3ff', 1.7, 0, 12, 1, 14, .5, 12); k('#cfe0ff', 1.3, -4, -3, 19, 16, 2, .5); k('#9db8ff', 3, -16, 4, -12, 2, 9, 4); k('#9db8ff', 2.4, 17, 4, -10, .5, 11, 7); k('#ffe2bd', 2.4, 4, 2, -18, 3, 10, .5);
  const p = new T.PMREMGenerator(r); szene.environment = p.fromScene(s, .02, .1, 60).texture; p.dispose(); const t = new T.CanvasTexture(leinwand(64, 128, g => { g.fillStyle = '#070b18'; g.fillRect(0, 0, 64, 128); const q = g.createRadialGradient(32, 50, 0, 32, 50, 80); q.addColorStop(0, '#22304f'); q.addColorStop(.55, '#111a31'); q.addColorStop(1, '#070b18'); g.fillStyle = q; g.fillRect(0, 0, 64, 128); })); t.colorSpace = T.SRGBColorSpace; szene.background = t;
}
