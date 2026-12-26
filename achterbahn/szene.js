// Alles zusammensetzen
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {lies} from './physik.js?v=41f00d09';
import {U, SUN, Schatten, stoff} from './licht.js?v=41f00d09';
import {baueBahn} from './bahn.js?v=41f00d09';
import {Zug} from './zug.js?v=41f00d09';
export function umwelt(ren, scene, ort, gr = 128) { const z = new THREE.WebGLCubeRenderTarget(gr, {type: THREE.HalfFloatType}), c = new THREE.CubeCamera(.5, 28000, z); c.position.copy(ort); c.update(ren, scene); return z; }
export async function baueSzene(ren, scene, D, weg, st, boden, S, klein = false) {
  const B = lies(weg), bahn = baueBahn(B, st, boden.hoehe, klein); scene.add(bahn.gemeinsam, bahn.tropfen, bahn.kreis); bahn.kreis.visible = false;
  const sonne = new THREE.DirectionalLight(new THREE.Color(1.30, 1.20, 1.03), Math.PI); sonne.position.copy(SUN).multiplyScalar(100); scene.add(sonne);
  const sz = {B, bahn, S, form: 'tropfen'};
  sz.waehle = f => { sz.form = f; bahn.tropfen.visible = f === 'tropfen'; bahn.kreis.visible = f === 'kreis'; S.fest(ren, [bahn.gemeinsam, f === 'kreis' ? bahn.kreis : bahn.tropfen]); }; S.zug(ren, [], new THREE.Vector3(0, -500, 0));
  sz.zug = new Zug(D); scene.add(sz.zug.g); sz.stelle = o => { if (o.s === undefined) return; sz.zug.stelle(B[sz.form], o.s, o.t || 0, () => o.last ?? 1, o.v || 0); S.zug(ren, [sz.zug.g], sz.zug.ort(1, 0, .8, 0)); };
  // nahe Dinge an der Bahn, für das Zischen beim Vorbeifahren: Tore und Hauptstützen, die dem Zug nahe kommen
  sz.nahe = {}; for (const f of ['tropfen', 'kreis']) { const W = B[f], L = [], P = []; for (let s = 0; s < W.L; s += 1) P.push([s, W.bei(s)]); for (const [x, y, z, x2, y2, z2, r, art] of [...st.gemeinsam.rohre, ...st[f].rohre]) { if (art === 2) continue; let b = 9, bs = 0; for (const [s, q] of P) { const h = [0, 1, 2].map(i => q.p[i] + q.u[i]), d = [x2 - x, y2 - y, z2 - z], k = Math.max(0, Math.min(1, ((h[0] - x) * d[0] + (h[1] - y) * d[1] + (h[2] - z) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2))), a = Math.hypot(h[0] - x - k * d[0], h[1] - y - k * d[1], h[2] - z - k * d[2]) - r; if (a < b) { b = a; bs = s; } } if (b < 3.2) L.push([bs, Math.min(1, 1.9 / b)]); } for (const [, s] of bahn.tore) L.push([s + (s > W.s(W.ende) && f === 'kreis' ? B.kreis.s(B.kreis.ende) - B.tropfen.s(B.tropfen.ende) : 0), 1]); sz.nahe[f] = L; }
  sz.waehle('tropfen'); return sz;
}
// Umgebungslicht: linear in ein Halbgleitkomma-Bild gerendert, darum die Umrechnung ins Bild rückgängig machen
export function umweltkarte(ren, scene, ort = new THREE.Vector3(40, 14, 10)) {
  const z = umwelt(ren, scene, ort), pm = new THREE.PMREMGenerator(ren), sz = new THREE.Scene(), m = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {k: {value: z.texture}}, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 d;uniform samplerCube k;void main(){vec3 y=pow(clamp(textureCube(k,vec3(-d.x,d.y,d.z)).rgb,0.,.985),vec3(2.2));vec3 a=2.51-2.43*y,b=.03-.59*y,c=-.14*y;vec3 x=(-b+sqrt(max(b*b-4.*a*c,0.)))/(2.*a);gl_FragColor=vec4(min(x/1.16,vec3(6.)),1.);}'});
  sz.add(new THREE.Mesh(new THREE.SphereGeometry(50, 40, 24), m)); const e = pm.fromScene(sz, 0, 1, 200).texture; pm.dispose(); return e;
}
