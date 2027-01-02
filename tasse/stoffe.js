// Woraus der Stuhl besteht: Hölzer mit Jahrringen, Lack, Metall, Bezugsstoffe, Flechtwerk. Alles aus Farbprogrammen oder selbst gezeichnet, keine Fotos.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, random, PI, abs, min, max } = Math;
const RAUSCH = `varying vec3 vO;varying vec3 vN2;float hz(vec3 q){q=fract(q*.1031);q+=dot(q,q.zyx+31.32);return fract((q.x+q.y)*q.z);}
float hn(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+1.),f.x),f.y),f.z);}`;
export const HOLZ = { fichte: ['#dcb77c', '#b98a4e', 5.2], buche: ['#c98f60', '#a06a42', 6.4], ahorn: ['#d9b98a', '#b98f5c', 5], esche: ['#d3b78d', '#95744a', 3.4], eiche: ['#b98f5a', '#7d5a33', 4.2], kirsche: ['#ad6238', '#7d3f22', 5.4], nuss: ['#6e472c', '#3c2415', 5.6], schwarz: ['#26221f', '#14110f', 2.6] };
// achse: Richtung der Fasern 'x', 'y', 'z'
export function holz(art, achse = 'y', mehr = {}) {
  const m = new T.MeshPhysicalMaterial({ roughness: .48, metalness: 0, clearcoat: .22, clearcoatRoughness: .42, ...mehr }), u = m.userData.u = { fa: { value: new T.Color() }, fb: { value: new T.Color() }, fd: { value: 3 }, rot: { value: 0 }, lang: { value: 1 } }; m.userData.art = a => { const [x, y, d] = HOLZ[a]; u.fa.value.set(x); u.fb.value.set(y); u.fd.value = d; }; m.userData.art(art);
  m.onBeforeCompile = p => { Object.assign(p.uniforms, u); const o = { x: 'position.yxz', y: 'position.xyz', z: 'position.yzx' }[achse];
    p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvO=${o};`);
    p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 fa,fb;uniform float fd,rot,lang;\n' + RAUSCH.replace('varying vec3 vN2;', '')).replace('#include <color_fragment>', `#include <color_fragment>
vec3 q=vO+vec3(3.7,0.,4.9);q.xz+=.9*vec2(hn(q*vec3(.3,.13,.3)),hn(q*vec3(.3,.13,.3)+7.))-.45;float rr=length(q.xz*vec2(1.,.8))*fd+.25*hn(q*vec3(2.,.3,2.));float ri=fract(rr);ri=smoothstep(.1,.86,ri)*(1.-smoothstep(.86,1.,ri));float fs=hn(vec3(q.x*30.,q.y*1.7,q.z*30.)),fl=hn(vec3(q.x*.7,q.y*.3,q.z*.7));
diffuseColor.rgb=mix(fa,fb,clamp(ri*.5+fs*.34+fl*.3-.16,0.,1.));`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.14*(fs-.5)+.1*ri,.1,1.);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat gl=rot*smoothstep(.05,1.,vO.y/lang);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.12,.05),gl*.8);totalEmissiveRadiance+=vec3(1.,.1,.03)*gl*.4;');
  }; m.customProgramCacheKey = () => 'holz' + achse; return m;
}
export const METALL = { stahl: ['#3b3f45', .34], chrom: ['#dfe3e8', .1], messing: ['#c79a45', .2], kupfer: ['#b8663c', .22] };
// Rohr, das wie das Holz zum Sitz hin rot glüht, wo es am stärksten gebogen wird
export function rohr() {
  const m = new T.MeshStandardMaterial({ color: '#3b3f45', metalness: .85, roughness: .34 }), u = m.userData.u = { rot: { value: 0 }, lang: { value: 1 } }; m.userData.art = a => { const [f, r] = METALL[a]; m.color.set(f); m.roughness = r; m.metalness = a === 'stahl' ? .85 : 1; };
  m.onBeforeCompile = p => { Object.assign(p.uniforms, u); p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=position.y;'); p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nuniform float rot,lang;varying float vY;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.1,.03)*rot*.8*smoothstep(.05,1.,vY/lang);'); }; m.customProgramCacheKey = () => 'rohr'; return m;
}
const bild = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); return c; }, textur = (c, farbe) => { const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (farbe) t.colorSpace = T.SRGBColorSpace; return t; };
export const MUSTER = ['glatt', 'cord', 'streifen', 'karo', 'punkte', 'wellen', 'dreiecke', 'leder'];
// Bezugsstoff: a Grundfarbe, b Musterfarbe. Ein Bild deckt 2 dm
export function malStoff(muster, a, b) {
  const n = 512, T2 = 2 * PI; return bild(n, (g) => { g.fillStyle = a; g.fillRect(0, 0, n, n); g.fillStyle = b; g.strokeStyle = b;
    if (muster === 'streifen') for (let i = 0; i < 4; i++) { g.fillRect(i * 128 + 20, 0, 44, n); g.fillRect(i * 128 + 84, 0, 8, n); } if (muster === 'karo') { g.globalAlpha = .55; for (let i = 0; i < 4; i++) { g.fillRect(i * 128, 0, 64, n); g.fillRect(0, i * 128, n, 64); } g.globalAlpha = 1; for (let i = 0; i < 4; i++) { g.fillRect(i * 128 + 94, 0, 4, n); g.fillRect(0, i * 128 + 94, n, 4); } }
    if (muster === 'punkte') for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.beginPath(); g.arc((x + .25 + (y & 1) / 2) * 128, (y + .5) * 64, 15, 0, T2); g.fill(); } if (muster === 'wellen') { g.lineWidth = 13; for (let y = 0; y < 8; y++) { g.beginPath(); for (let x = -8; x <= n + 8; x += 8) g.lineTo(x, y * 64 + 32 + 15 * sin(x / n * T2 * 4)); g.stroke(); } }
    if (muster === 'dreiecke') for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { if ((x * 3 + y * 5) % 4 === 1) g.globalAlpha = .5; g.beginPath(); g.moveTo(x * 64, y * 64); g.lineTo(x * 64 + 64, y * 64); g.lineTo(x * 64 + ((x + y) & 1 ? 64 : 0), y * 64 + 64); g.fill(); g.globalAlpha = 1; } });
}
const relief = {}; function malRelief(art) {
  return relief[art] ||= textur(bild(512, (g, n) => { const d = g.createImageData(n, n), q = d.data, R = Array.from({ length: 4096 }, random); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let h; if (art === 'cord') h = .25 + .75 * abs(sin(x / n * PI * 20)) ** .7 - .1 * R[(x * 7 + y * 131) & 4095]; else if (art === 'leder') { h = 1; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const s = 16, a = ((x / s | 0) + i + 32) % 32, b = ((y / s | 0) + j + 32) % 32, u = ((x / s | 0) + i + R[a * 32 + b]) * s - x, v = ((y / s | 0) + j + R[a * 32 + b + 1024]) * s - y; h = min(h, (u * u + v * v) ** .5 / 15); } h = 1 - h * h; } else { const u = x / 8 | 0, v = y / 8 | 0, k = (u + v) & 1; h = k ? sin((x % 8 + .5) / 8 * PI) : sin((y % 8 + .5) / 8 * PI); h = h * .8 + .2 * R[(x + y * 57) & 4095]; } const i = (y * n + x) * 4; q[i] = q[i + 1] = q[i + 2] = 255 * h; q[i + 3] = 255; } g.putImageData(d, 0, 0); }));
}
export function bezug() { const m = new T.MeshPhysicalMaterial({ roughness: .92, sheen: .35, sheenRoughness: .6, sheenColor: '#ffffff', bumpScale: 2.4 }); m.userData.setz = (muster, a, b) => { const k = muster + a + b; if (m.userData.k === k) return; m.userData.k = k; m.map?.dispose(); m.map = textur(malStoff(muster, a, b), true); m.map.repeat.set(.5, .5); m.bumpMap = malRelief(muster === 'cord' || muster === 'leder' ? muster : 'gewebe'); m.bumpMap.repeat.set(.5, .5); const l = muster === 'leder'; m.roughness = l ? .42 : .92; m.sheen = l ? 0 : .35; m.bumpScale = l ? 1.6 : 2.4; m.needsUpdate = true; }; return m; }
export const lack = () => new T.MeshPhysicalMaterial({ color: '#c8452e', roughness: .5, clearcoat: .35, clearcoatRoughness: .38, envMapIntensity: .8 });
// Flechtwerk aus Halmen: acht Richtungen, dazwischen Löcher
export function geflecht() {
  const c = bild(256, (g, n) => { const s = n / 4, halm = (w, x1, y1, x2, y2) => { g.lineWidth = w + 4; g.strokeStyle = '#7d5a2c'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.lineWidth = w; g.strokeStyle = '#e0bd7f'; g.stroke(); }; g.clearRect(0, 0, n, n); for (let i = -4; i < 9; i++) { halm(7, i * s, 0, i * s + n, n); halm(7, i * s, n, i * s + n, 0); } for (let i = 0; i < 5; i++) { for (const o of [-8, 8]) { halm(7, i * s + o + s / 2, 0, i * s + o + s / 2, n); halm(7, 0, i * s + o + s / 2, n, i * s + o + s / 2); } } }), t = textur(c, true); t.repeat.set(1.25, 1.25);
  return new T.MeshStandardMaterial({ map: t, alphaTest: .45, side: T.DoubleSide, roughness: .6 });
}
