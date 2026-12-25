// Die Testfahrer: Netze mit Knochen, Haltungen aus Gelenkwinkeln.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {U, stoff} from './licht.js';
// Netze und Knochen: eigene Figur aus dem Bungee-Sprung (physik/bungee/mensch.py)
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const J = {huefte: [0, -.02, 0], ruecken: [0, .10, -.01], brust: [0, .27, -.01], hals: [0, .475, -.012], kopf: [0, .575, 0], oarmL: [.180, .405, -.012], uarmL: [.455, .405, -.022], handL: [.705, .405, -.004], oarmR: [-.180, .405, -.012], uarmR: [-.455, .405, -.022], handR: [-.705, .405, -.004], schenkelL: [.088, -.075, 0], schieneL: [.084, -.485, .012], fussL: [.074, -.905, -.018], schenkelR: [-.088, -.075, 0], schieneR: [-.084, -.485, .012], fussR: [-.074, -.905, -.018]};
const REIHE = Object.keys(J), ELT = {ruecken: 'huefte', brust: 'ruecken', hals: 'brust', kopf: 'hals', oarmL: 'brust', uarmL: 'oarmL', handL: 'uarmL', oarmR: 'brust', uarmR: 'oarmR', handR: 'uarmR', schenkelL: 'huefte', schieneL: 'schenkelL', fussL: 'schieneL', schenkelR: 'huefte', schieneR: 'schenkelR', fussR: 'schieneR'};
// Haltungen: Drehwinkel (Grad) um x (vor/zurück), y (Drehung), z (seitlich) je Gelenk; Arme aus der waagrechten Ruhe, für die linke Seite angegeben
const H = {
  sitz: {ruecken: [-3, 0, 0], brust: [2, 0, 0], hals: [3, 0, 0], kopf: [2, 0, 0], oarm: [0, 30, -56], uarm: [0, -58, -8], hand: [0, 0, 0], schenkel: [-95, 0, -5], schiene: [87, 0, 3], fuss: [-6, 0, 0]},
  hoch: {ruecken: [-4, 0, 0], brust: [-3, 0, 0], hals: [2, 0, 0], kopf: [0, 0, 0], oarm: [14, 16, 62], uarm: [0, -22, 16], hand: [0, -4, 2], schenkel: [-95, 0, -5], schiene: [83, 0, 3], fuss: [-4, 0, 0]}
};
const seite = k => k.replace(/[LR]$/, '');
export class Springer {
  constructor(D, farben = {}) {
    this.g = new THREE.Group(); const B = this.B = {}; for (const n of REIHE) { const b = B[n] = new THREE.Bone(); b.name = n; const e = ELT[n], p = J[n], q = e ? J[e] : [0, 0, 0]; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); (e ? B[e] : this.g).add(b); }
    this.g.updateMatrixWorld(true); this.sk = new THREE.Skeleton(REIHE.map(n => B[n]));
    const F = {anzug: [.62, .055, .018, .78, 0], handschuh: [.050, .050, .055, .66, 0], schuh: [.055, .06, .07, .62, 0], helm: [.80, .80, .78, .24, 0], visier: [.012, .014, .018, .05, .2], gurt: [.022, .022, .025, .72, 0], polster: [.025, .055, .19, .8, 0], band: [.72, .50, .04, .62, 0], ...farben};
    this.flatter = {value: 0}; this.zeit = {value: 0}; this.teile = {}; this.himmel = {value: 1};
    for (const n of Object.keys(F)) { if (!D[n + '_v'] || n === 'visier') continue;
      const v = D[n + '_v'], i = D[n + '_i'], dv = new DataView(v.daten.buffer, v.daten.byteOffset, v.n * 20), P = new Float32Array(v.n * 3), No = new Float32Array(v.n * 3), A = new Float32Array(v.n), I = new Uint16Array(v.n * 4), W = new Float32Array(v.n * 4);
      for (let q = 0; q < v.n; q++) { const o = q * 20; for (let c = 0; c < 3; c++) { P[3 * q + c] = dv.getInt16(o + 2 * c, true) / 25000; No[3 * q + c] = dv.getInt8(o + 8 + c) / 127; } A[q] = dv.getUint16(o + 6, true) / 65535; for (let c = 0; c < 4; c++) { I[4 * q + c] = dv.getUint8(o + 12 + c); W[4 * q + c] = dv.getUint8(o + 16 + c) / 255; } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(No, 3)); g.setAttribute('ao', new THREE.BufferAttribute(A, 1)); g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(i.daten.buffer, i.daten.byteOffset, i.n).slice(), 1));
      if (n === 'helm' || n === 'anzug') g.computeVertexNormals(); const f = F[n], m = new THREE.MeshPhysicalMaterial({color: new THREE.Color(f[0], f[1], f[2]), roughness: f[3], metalness: f[4], envMapIntensity: 1}); if (n === 'helm') { m.clearcoat = .8; m.clearcoatRoughness = .08; } if (n === 'anzug') { m.sheen = .5; m.sheenRoughness = .6; m.sheenColor = m.color.clone().lerp(new THREE.Color(.3, .3, .3), .3); }
      const vorher = s => {
        s.uniforms.fl = this.flatter; s.uniforms.zt = this.zeit; s.uniforms.hk = this.himmel;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying float vA;varying vec3 vP;uniform float fl,zt;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvA=ao;vP=position;${n === 'anzug' ? 'float fk=smoothstep(.2,.6,abs(position.x))+smoothstep(-.1,-.6,position.y)+.35;transformed+=normal*fl*.0052*fk*(sin(position.x*46.+position.y*38.+zt*61.)+sin(position.y*71.-position.z*50.-zt*83.));' : ''}`);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vA;varying vec3 vP;uniform float hk;float hs(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}`)
          .replace('#include <color_fragment>', `#include <color_fragment>\n${n === 'anzug' ? `if(abs(vP.x)>.667)discard;{vec2 w=vP.y>-.1&&abs(vP.x)<.2?vP.xy:abs(vP.x)>.2?vP.xy:vP.xy;float ge=sin(w.x*1500.)*sin(w.y*1500.);diffuseColor.rgb*=1.+.05*ge;float st=smoothstep(.004,.0025,abs(abs(vP.x)-.60+.0))+0.;
            // helle Streifen an Ärmeln und Beinen
            float e1=abs(abs(vP.x)-.585)-.022,e2=abs(vP.y+.70)-.022;float r=(1.-smoothstep(-fwidth(e1),fwidth(e1),e1))*step(.3,vP.y);r=max(r,1.-smoothstep(-fwidth(e2),fwidth(e2),e2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.77,.72),r);
            float ks=step(vP.y,-.02)*.0;diffuseColor.rgb*=1.-ks;}` : n === 'handschuh' ? `{float X=abs(vP.x);vec3 no=normalize(cross(dFdx(vP),dFdy(vP)));float ob=smoothstep(.402,.412,vP.y);
            float feld=ob*smoothstep(.738,.742,X)*(1.-smoothstep(.792,.796,X))*(1.-smoothstep(.030,.034,abs(vP.z-.002)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.155,.16,.17)*(.72+.38*smoothstep(-.3,.3,sin(X*900.))),feld);
            float bund=1.-smoothstep(.716,.719,X);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.078,.085)*(.8+.3*sin(X*2600.)),bund);
            float na=smoothstep(.0011,.0004,abs(X-.728))+smoothstep(.0009,.0003,abs(X-.812))*ob;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.27,.28),na*.6);
            float ko=hs(floor(vP*900.));diffuseColor.rgb*=.78+.5*ko;}` : n === 'schuh' ? 'if(vP.y<-.985)diffuseColor.rgb=vec3(.62,.62,.60);' : n === 'gurt' || n === 'band' ? 'diffuseColor.rgb*=.85+.3*step(.5,fract((vP.x+vP.y+vP.z)*220.));' : ''}`)
          .replace('#include <aomap_fragment>', `float aO=vA*hk;reflectedLight.indirectDiffuse*=aO;reflectedLight.indirectSpecular*=aO;reflectedLight.directDiffuse*=mix(1.,vA,.35);`);
      };
      stoff(m, {zug: 1, vorher, name: 'mensch_' + n});
      const o = new THREE.SkinnedMesh(g, m); o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; o.bind(this.sk, new THREE.Matrix4()); this.g.add(o); this.teile[n] = o;
    }
    { // Visier: glatte Schale dicht über der Helmöffnung, am Kopfknochen
      const nu = 44, nv = 12, P = [], I = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const a = (i / nu * 2 - 1), b = j / nv * 2 - 1, w = a * 1.70, y = .677 + b * .058 * (1 - .30 * a ** 4), rand = Math.max(Math.abs(a) ** 9, Math.abs(b) ** 7), h = .0052 - .010 * rand, X = .119 - 1.9 * (y - .672) ** 2 + h, Z = .146 - 2 * (y - .68) ** 2 + h; P.push(X * Math.sin(w), y - J.kopf[1], Z * Math.cos(w)); if (i < nu && j < nv) { const q = i * (nv + 1) + j; I.push(q, q + nv + 1, q + nv + 2, q, q + nv + 2, q + 1); } }
      const g = new THREE.BufferGeometry(), f = F.visier; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const o = new THREE.Mesh(g, stoff(new THREE.MeshPhysicalMaterial({color: new THREE.Color(f[0], f[1], f[2]), roughness: .06, metalness: .2, clearcoat: 1, clearcoatRoughness: .03, side: THREE.DoubleSide}), {zug: 1, name: 'visier'})); o.frustumCulled = false; B.kopf.add(o); this.teile.visier = o;
    }
  }
  // Gewichte der Haltungen, w: {stand, hocke, flug, zug, schweb}; t für leichte Eigenbewegung
  haltung(w, t, unruhe = 0) {
    const s = Object.values(w).reduce((a, b) => a + b, 0) || 1, q = {};
    for (const n of REIHE) {
      if (n === 'huefte') continue; const k = seite(n), r = [0, 0, 0]; for (const [h, x] of Object.entries(w)) if (x > 0) for (let c = 0; c < 3; c++) r[c] += (H[h][k] ? H[h][k][c] : 0) * x / s;
      const li = n.endsWith('L') ? 1 : n.endsWith('R') ? -1 : 0; if (li) { r[1] *= li; r[2] *= li; }
      const ph = li * 1.3 + REIHE.indexOf(n); r[0] += unruhe * 4 * Math.sin(t * 5.1 + ph * 2); r[1] += unruhe * 5 * Math.sin(t * 4.3 + ph) * (li ? 1 : .2); r[2] += unruhe * 5 * Math.sin(t * 6.1 + ph * 1.7) * (li ? 1 : .2);
      if (k === 'oarm') this.B[n].rotation.set(0, 0, 0), this.B[n].quaternion.setFromEuler(new THREE.Euler(0, 0, r[2] * Math.PI / 180, 'XYZ')).premultiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -r[1] * Math.PI / 180)).premultiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), r[0] * Math.PI / 180));
      else this.B[n].rotation.set(r[0] * Math.PI / 180, k === 'uarm' || k === 'hand' ? r[1] * Math.PI / 180 : r[1] * Math.PI / 180, r[2] * Math.PI / 180);
    }
  }
}
