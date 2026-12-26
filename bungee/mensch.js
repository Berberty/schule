// Der Springer: Netze mit Knochen, Haltungen aus Gelenkwinkeln, dazu das Gummiseil.
import * as THREE from 'three';
import {N as NS, ANKER, LA} from './physik.js?v=7a262e50';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const J = {huefte: [0, -.02, 0], ruecken: [0, .10, -.01], brust: [0, .27, -.01], hals: [0, .475, -.012], kopf: [0, .575, 0], oarmL: [.180, .405, -.012], uarmL: [.455, .405, -.022], handL: [.705, .405, -.004], oarmR: [-.180, .405, -.012], uarmR: [-.455, .405, -.022], handR: [-.705, .405, -.004], schenkelL: [.088, -.075, 0], schieneL: [.084, -.485, .012], fussL: [.074, -.905, -.018], schenkelR: [-.088, -.075, 0], schieneR: [-.084, -.485, .012], fussR: [-.074, -.905, -.018]};
const REIHE = Object.keys(J), ELT = {ruecken: 'huefte', brust: 'ruecken', hals: 'brust', kopf: 'hals', oarmL: 'brust', uarmL: 'oarmL', handL: 'uarmL', oarmR: 'brust', uarmR: 'oarmR', handR: 'uarmR', schenkelL: 'huefte', schieneL: 'schenkelL', fussL: 'schieneL', schenkelR: 'huefte', schieneR: 'schenkelR', fussR: 'schieneR'};
// Haltungen: Drehwinkel (Grad) um x (vor/zurück), y (Drehung), z (seitlich) je Gelenk; Arme aus der waagrechten Ruhe, für die linke Seite angegeben
const H = {
  stand: {ruecken: [0, 0, 0], brust: [-2, 0, 0], hals: [8, 0, 0], kopf: [6, 0, 0], oarm: [0, -14, -52], uarm: [0, -26, -10], hand: [0, 0, -4], schenkel: [0, 0, -1.2], schiene: [2, 0, 0], fuss: [0, 0, 0]},
  hocke: {ruecken: [14, 0, 0], brust: [10, 0, 0], hals: [-6, 0, 0], kopf: [-4, 0, 0], oarm: [0, 34, -34], uarm: [0, -22, -6], hand: [0, 0, 0], schenkel: [-44, 0, -1.2], schiene: [78, 0, 0], fuss: [-32, 0, 0]},
  flug: {ruecken: [-9, 0, 0], brust: [-11, 0, 0], hals: [-12, 0, 0], kopf: [-10, 0, 0], oarm: [0, 12, 6], uarm: [0, -10, 3], hand: [0, -4, 3], schenkel: [6, 0, -1.4], schiene: [3, 0, 0], fuss: [34, 0, 0]},
  zug: {ruecken: [2, 0, 0], brust: [0, 0, 0], hals: [3, 0, 0], kopf: [5, 0, 0], oarm: [-10, -10, 74], uarm: [0, -13, 7], hand: [0, -7, 4], schenkel: [1, 0, -1.4], schiene: [1, 0, 0], fuss: [30, 0, 0]},
  // nur für die eigene Sicht: Hände so weit vorn, dass man sie sieht
  ichflug: {ruecken: [-9, 0, 0], brust: [-11, 0, 0], hals: [0, 0, 0], kopf: [0, 0, 0], oarm: [-4, 22, 66], uarm: [0, -30, 28], hand: [0, -6, -8], schenkel: [6, 0, -1.4], schiene: [3, 0, 0], fuss: [34, 0, 0]},
  ichzug: {ruecken: [2, 0, 0], brust: [0, 0, 0], hals: [3, 0, 0], kopf: [5, 0, 0], oarm: [-10, 14, 82], uarm: [0, -12, 20], hand: [0, -4, -6], schenkel: [1, 0, -1.4], schiene: [1, 0, 0], fuss: [30, 0, 0]},
  schweb: {ruecken: [12, 0, 0], brust: [8, 0, 3], hals: [8, 0, 0], kopf: [6, 6, 0], oarm: [0, -34, 14], uarm: [0, -46, 8], hand: [0, -12, -6], schenkel: [-34, 0, -1.4], schiene: [46, 0, 0], fuss: [22, 0, 0]}
};
const seite = k => k.replace(/[LR]$/, '');
export class Springer {
  constructor(D, farben = {}) {
    this.g = new THREE.Group(); const B = this.B = {}; for (const n of REIHE) { const b = B[n] = new THREE.Bone(); b.name = n; const e = ELT[n], p = J[n], q = e ? J[e] : [0, 0, 0]; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); (e ? B[e] : this.g).add(b); }
    this.g.updateMatrixWorld(true); this.sk = new THREE.Skeleton(REIHE.map(n => B[n]));
    const F = {anzug: [.62, .055, .018, .78, 0], handschuh: [.050, .050, .055, .66, 0], schuh: [.055, .06, .07, .62, 0], helm: [.80, .80, .78, .24, 0], visier: [.012, .014, .018, .05, .2], gurt: [.022, .022, .025, .72, 0], polster: [.025, .055, .19, .8, 0], band: [.72, .50, .04, .62, 0], ...farben};
    this.flatter = {value: 0}; this.zeit = {value: 0}; this.teile = {}; this.himmel = {value: 1}; this.pu = {value: 0};
    for (const n of Object.keys(F)) {
      const v = D[n + '_v'], i = D[n + '_i'], dv = new DataView(v.daten.buffer, v.daten.byteOffset, v.n * 20), P = new Float32Array(v.n * 3), No = new Float32Array(v.n * 3), A = new Float32Array(v.n), I = new Uint16Array(v.n * 4), W = new Float32Array(v.n * 4);
      for (let q = 0; q < v.n; q++) { const o = q * 20; for (let c = 0; c < 3; c++) { P[3 * q + c] = dv.getInt16(o + 2 * c, true) / 25000; No[3 * q + c] = dv.getInt8(o + 8 + c) / 127; } A[q] = dv.getUint16(o + 6, true) / 65535; for (let c = 0; c < 4; c++) { I[4 * q + c] = dv.getUint8(o + 12 + c); W[4 * q + c] = dv.getUint8(o + 16 + c) / 255; } }
      const K = new Uint32Array(i.daten.buffer, i.daten.byteOffset, i.n);
      if (n === 'anzug') for (let d = 0; d < 2; d++) {      // Normalen über die Nachbarn mitteln: sonst kippen die Falten am groben Netz zackig ins Schwarze
        const S = No.map(x => x * 2.5); for (let q = 0; q < K.length; q += 3) for (let c = 0; c < 3; c++) { const x = No[3 * K[q] + c] + No[3 * K[q + 1] + c] + No[3 * K[q + 2] + c]; for (let e = 0; e < 3; e++) S[3 * K[q + e] + c] += x; } for (let q = 0; q < v.n; q++) { const l = Math.hypot(S[3 * q], S[3 * q + 1], S[3 * q + 2]) || 1; for (let c = 0; c < 3; c++) No[3 * q + c] = S[3 * q + c] / l; }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(No, 3)); g.setAttribute('ao', new THREE.BufferAttribute(A, 1)); g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); g.setIndex(new THREE.BufferAttribute(K.slice(), 1));
      const f = F[n], m = new THREE.MeshPhysicalMaterial({color: new THREE.Color(f[0], f[1], f[2]), roughness: f[3], metalness: f[4], envMapIntensity: 1}); if (n === 'helm') { m.clearcoat = .8; m.clearcoatRoughness = .08; } if (n === 'anzug') { m.sheen = .5; m.sheenRoughness = .6; m.sheenColor = new THREE.Color(.5, .12, .06); }
      m.onBeforeCompile = s => {
        s.uniforms.fl = this.flatter; s.uniforms.zt = this.zeit; s.uniforms.hk = this.himmel; s.uniforms.pu = this.pu;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying float vA;varying vec3 vP;uniform float fl,zt;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvA=ao;vP=position;${n === 'anzug' ? 'float fk=smoothstep(.2,.6,abs(position.x))+smoothstep(-.1,-.6,position.y)+.35;transformed+=normal*fl*.0052*fk*(sin(position.x*46.+position.y*38.+zt*61.)+sin(position.y*71.-position.z*50.-zt*83.));' : ''}`);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vA;varying vec3 vP;uniform float hk,pu;float fern(float x){return 1.-smoothstep(.25,.7,fwidth(x)/6.2832);}float hs(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}`)
          .replace('#include <color_fragment>', `#include <color_fragment>\n${n === 'anzug' ? `if(abs(vP.x)>.667)discard;{vec2 w=vP.y>-.1&&abs(vP.x)<.2?vP.xy:abs(vP.x)>.2?vP.xy:vP.xy;float ge=sin(w.x*1500.)*sin(w.y*1500.)*fern(w.x*1500.)*fern(w.y*1500.);diffuseColor.rgb*=1.+.05*ge;float st=smoothstep(.004,.0025,abs(abs(vP.x)-.60+.0))+0.;
            // helle Streifen an Ärmeln und Beinen
            float e1=abs(abs(vP.x)-.585)-.022,e2=abs(vP.y+.70)-.022;float r=(1.-smoothstep(-fwidth(e1),fwidth(e1),e1))*step(.3,vP.y);r=max(r,1.-smoothstep(-fwidth(e2),fwidth(e2),e2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.77,.72),r);
            if(pu>.5){float mk=0.,sw=0.;vec2 q;
            #define PM(X,Y,R) q=vec2(X,Y);{float d=length(q),w=fwidth(d);mk=max(mk,1.-smoothstep(R-w,R+w,d));if(d<(R)*.86)sw=step(0.,q.x*q.y);else if(d<(R)+w)sw=1.;}
            PM(vP.x,vP.y-.29,.075) PM(abs(vP.x)-.33,vP.z+.015,.036) PM(abs(vP.x)-.088,vP.y+.30,.045) PM(vP.z,vP.y+.02,.05)
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.80,.78,.70),vec3(.02),sw),mk);}}` : n === 'handschuh' ? `{float X=abs(vP.x);vec3 no=normalize(cross(dFdx(vP),dFdy(vP)));float ob=smoothstep(.402,.412,vP.y);
            float feld=ob*smoothstep(.738,.742,X)*(1.-smoothstep(.792,.796,X))*(1.-smoothstep(.030,.034,abs(vP.z-.002)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.155,.16,.17)*(.72+.38*mix(.5,smoothstep(-.3,.3,sin(X*900.)),fern(X*900.))),feld);
            float bund=1.-smoothstep(.716,.719,X);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.078,.085)*(.8+.3*sin(X*2600.)*fern(X*2600.)),bund);
            float na=smoothstep(.0011,.0004,abs(X-.728))+smoothstep(.0009,.0003,abs(X-.812))*ob;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.27,.28),na*.6);
            float ko=mix(.5,hs(floor(vP*900.)),1.-smoothstep(.3,.9,fwidth(X*900.)+fwidth(vP.y*900.)));diffuseColor.rgb*=.78+.5*ko;}` : n === 'schuh' ? 'if(vP.y<-.985)diffuseColor.rgb=vec3(.62,.62,.60);' : n === 'gurt' || n === 'band' ? '{float q=(vP.x+vP.y+vP.z)*220.*6.2832;diffuseColor.rgb*=1.+.15*sin(q)*fern(q);}' : ''}`)
          .replace('#include <aomap_fragment>', `float aO=vA*hk;reflectedLight.indirectDiffuse*=aO*1.9;reflectedLight.indirectSpecular*=aO;reflectedLight.directDiffuse*=mix(1.,vA,.35);`);
      };
      const o = new THREE.SkinnedMesh(g, m); o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; o.bind(this.sk, new THREE.Matrix4()); this.g.add(o); this.teile[n] = o;
    }
  }
  // Testpuppe: gleiche Figur im gelben Anzug mit Prüfmarken
  kleid(puppe) { this.pu.value = puppe ? 1 : 0; const f = puppe ? [.80, .47, .015] : [.62, .055, .018], m = this.teile.anzug.material; m.color.setRGB(...f); m.sheenColor.setRGB(...(puppe ? [.4, .3, .05] : [.5, .12, .06])); this.teile.helm.material.color.setRGB(...(puppe ? [.80, .47, .015] : [.80, .80, .78])); }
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
// ---- Gummiseil: Schlauch um die gerechnete Kette, gedehnt wird es dünner ----
export class Seil {
  constructor(dicke = .050) {
    const M = this.M = (NS - 1) * 3 + 1, R = this.R = 10; this.dicke = dicke; const g = this.geo = new THREE.BufferGeometry(); this.P = new Float32Array(M * (R + 1) * 3); this.No = new Float32Array(M * (R + 1) * 3); const T = new Float32Array(M * (R + 1) * 2), I = [];
    for (let i = 0; i < M; i++) for (let k = 0; k <= R; k++) { T[2 * (i * (R + 1) + k)] = i / (M - 1); T[2 * (i * (R + 1) + k) + 1] = k / R; if (i < M - 1 && k < R) { const a = i * (R + 1) + k, b = a + R + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } }
    g.setAttribute('position', new THREE.BufferAttribute(this.P, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(this.No, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setIndex(I);
    this.deh = {value: 1}; this.L = {value: 30}; const m = new THREE.MeshStandardMaterial({color: 0xffffff, roughness: .62}); m.defines = {USE_UV: ''};
    m.onBeforeCompile = s => { s.uniforms.deh = this.deh; s.uniforms.Ls = this.L; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float deh,Ls;').replace('#include <color_fragment>', `#include <color_fragment>
      {float y=vUv.x*Ls;float f=vUv.y*22.+y*1.6;float aa=clamp(1.-fwidth(f)*.9,0.,1.);float st=.5+.5*cos(f*6.2832);vec3 c=mix(vec3(.60,.50,.34),vec3(.74,.66,.50),st);c*=mix(.82,.62+.42*st,aa);      // Latexfäden im Bündel
       float b=abs(fract(y/1.2)-.5)*1.2;float w=smoothstep(.055,.045,b);c=mix(c,vec3(.03,.10,.34)*(.8+.3*step(.5,fract(y*90.))),w);float e=min(y,Ls-y);c=mix(c,vec3(.025,.03,.035),smoothstep(.62,.58,e));diffuseColor.rgb=c;}`); };
    this.mesh = new THREE.Mesh(g, m); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
  }
  setze(S, f, dehnung, ab = 0) {      // S: alle Bilder, f: Bildnummer mit Bruchteil, ab: unteres Ende so weit tiefer
    const n = S.length / (NS * 3), i = Math.min(n - 2, Math.max(0, f | 0)), u = Math.min(1, Math.max(0, f - i)), a = i * NS * 3, b = a + NS * 3, {M, R, P, No} = this, Q = (j, c) => { j = Math.max(0, Math.min(NS - 1, j)); return S[a + 3 * j + c] * (1 - u) + S[b + 3 * j + c] * u; };
    const p = V(), t = V(), n1 = V(1, 0, 0), n2 = V(); const r0 = this.dicke / 2; this.deh.value = dehnung;
    for (let k = 0; k < M; k++) {
      const j = Math.min(NS - 2, k / 3 | 0), w = k / 3 - j, w2 = w * w, w3 = w2 * w, A = [], d = [];
      for (let c = 0; c < 3; c++) { const q0 = Q(j - 1, c), q1 = Q(j, c), q2 = Q(j + 1, c), q3 = Q(j + 2, c); A[c] = .5 * (2 * q1 + (q2 - q0) * w + (2 * q0 - 5 * q1 + 4 * q2 - q3) * w2 + (3 * q1 - q0 - 3 * q2 + q3) * w3); d[c] = .5 * ((q2 - q0) + 2 * (2 * q0 - 5 * q1 + 4 * q2 - q3) * w + 3 * (3 * q1 - q0 - 3 * q2 + q3) * w2); }
      if (ab) A[1] -= ab * (k / (M - 1)) ** 2; t.set(...d).normalize(); n1.addScaledVector(t, -n1.dot(t)).normalize(); n2.crossVectors(t, n1); const r = r0 / Math.sqrt(dehnung);
      for (let q = 0; q <= R; q++) { const e = q / R * 6.28318, cx = Math.cos(e), sx = Math.sin(e), o = 3 * (k * (R + 1) + q); for (let c = 0; c < 3; c++) { const nn = (c === 0 ? n1.x : c === 1 ? n1.y : n1.z) * cx + (c === 0 ? n2.x : c === 1 ? n2.y : n2.z) * sx; No[o + c] = nn; P[o + c] = A[c] + nn * r; } }
    }
    this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = true;
  }
}
// Drehung des ganzen Körpers: th 0 aufrecht, π kopfüber; gier: Drehung um die Körperachse
export function lage(g, b, gier = 0) {
  g.position.set(0, b.y, b.z); const q = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), b.th); g.quaternion.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), gier));
}
