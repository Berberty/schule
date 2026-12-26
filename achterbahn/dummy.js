// Der Dummy: Testpuppe aus Kunststoff, Gummi und Stahl, wie in Unfallversuchen. Jedes Glied hängt starr an einem Gelenk.
// Die Haltungen werden einmal gerechnet und im Netz abgelegt: Sitzen, halb, Arme schwebend. Alle Plätze im Zug sind Abzüge davon.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {stoff} from './licht.js?v=41f00d09';
import {Netz, F, PUNKT, TEIL, ecken} from './netz.js?v=41f00d09';
// Gelenke in der Ruhelage (Arme waagrecht, Blick nach +z), Meter ab der Hüfte
const J = {huefte: [0, -.02, 0], ruecken: [0, .10, -.01], brust: [0, .27, -.01], hals: [0, .475, -.012], kopf: [0, .575, 0], oarmL: [.180, .405, -.012], uarmL: [.455, .405, -.022], handL: [.705, .405, -.004], oarmR: [-.180, .405, -.012], uarmR: [-.455, .405, -.022], handR: [-.705, .405, -.004], schenkelL: [.088, -.075, 0], schieneL: [.084, -.485, .012], fussL: [.074, -.905, -.018], schenkelR: [-.088, -.075, 0], schieneR: [-.084, -.485, .012], fussR: [-.074, -.905, -.018]};
const REIHE = Object.keys(J), ELT = {ruecken: 'huefte', brust: 'ruecken', hals: 'brust', kopf: 'hals', oarmL: 'brust', uarmL: 'oarmL', handL: 'uarmL', oarmR: 'brust', uarmR: 'oarmR', handR: 'uarmR', schenkelL: 'huefte', schieneL: 'schenkelL', fussL: 'schieneL', schenkelR: 'huefte', schieneR: 'schenkelR', fussR: 'schieneR'};
// Drehwinkel in Grad um x (vor/zurück), y (Drehung), z (seitlich), für die linke Seite
const H = {
  sitz: {ruecken: [-3, 0, 0], brust: [2, 0, 0], hals: [3, 0, 0], kopf: [2, 0, 0], oarm: [0, 30, -56], uarm: [0, -58, -8], hand: [0, 0, 0], schenkel: [-95, 0, -5], schiene: [87, 0, 3], fuss: [-6, 0, 0]},
  schweb: {ruecken: [-3, 0, 0], brust: [0, 0, 0], hals: [-3, 0, 0], kopf: [-4, 0, 0], oarm: [4, 52, 24], uarm: [0, -30, 20], hand: [0, -12, -14], schenkel: [-96, 0, -7], schiene: [70, 0, 3], fuss: [6, 0, 0]}
};
function knochen(w) {      // Gelenkmatrizen der Haltung, w: Anteil der Arme schwebend
  const G = new THREE.Group(), B = {}, rad = Math.PI / 180, E = new THREE.Euler(), Q = () => new THREE.Quaternion();
  for (const n of REIHE) { const b = B[n] = new THREE.Object3D(), e = ELT[n], p = J[n], q = e ? J[e] : [0, 0, 0], k = n.replace(/[LR]$/, ''), li = n.endsWith('L') ? 1 : n.endsWith('R') ? -1 : 0; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); (e ? B[e] : G).add(b); if (n === 'huefte') continue;
    const r = [0, 1, 2].map(c => (H.sitz[k][c] * (1 - w) + H.schweb[k][c] * w) * (c && li ? li : 1)); if (k === 'oarm') b.quaternion.setFromEuler(E.set(0, 0, r[2] * rad)).premultiply(Q().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -r[1] * rad)).premultiply(Q().setFromAxisAngle(new THREE.Vector3(1, 0, 0), r[0] * rad)); else b.rotation.set(r[0] * rad, r[1] * rad, r[2] * rad); }
  G.rotation.y = Math.PI; G.updateMatrixWorld(true); return REIHE.map(n => B[n].matrixWorld.clone().multiply(new THREE.Matrix4().makeTranslation(-J[n][0], -J[n][1], -J[n][2])));
}
const SCHUH = [.030, .032, .036, 0, .5], VINYL = [.60, .345, .175, 0, .46], JACKE = [.80, .45, .012, 0, .50], STAHL = [.46, .48, .50, .9, .34], GUMMI = [.020, .021, .023, 0, .68];
const hoch = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e), glocke = (x, s) => Math.exp(-x * x / (2 * s * s));
function koerper(haende) {      // eigenes Netz in der Ruhelage; K: Gelenk je Punkt
  const N = new Netz(), K = [], teil = (n, f) => { f(); const i = REIHE.indexOf(n); while (K.length < N.p.length / 3) K.push(i); };
  // Schale aus Ringen; Umlaufsinn so, dass die Außenseite vorn ist
  const schale = (Q, f) => { const m = Q.length >> 1, a = Q[m], b = Q[m + 1], c = Q[m - 1], n = a.length, mi = [0, 1, 2].map(i => a.reduce((s, p) => s + p[i], 0) / n), u = a[1].map((x, i) => x - a[n - 1][i]), v = b[0].map((x, i) => x - c[0][i]), r = a[0].map((x, i) => x - mi[i]), k = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; N.haut(Q, f, true, k[0] * r[0] + k[1] * r[1] + k[2] * r[2] > 0); };
  const kreis = (n, f) => Array.from({length: ecken(n)}, (_, k) => { const w = k / ecken(n) * 2 * Math.PI; return f(Math.cos(w), Math.sin(w)); });
  // Glied entlang x oder y: L = [[Stelle, Halbmesser quer, Halbmesser vor/zurück, Mitte quer, Mitte z], …]
  const glied = (achse, s, m, L, f, n = 18) => schale(L.map(([a, b, c, q = 0, z = 0]) => kreis(n, (co, si) => achse === 'x' ? [s * a, m[1] + q + co * b, m[2] + z + si * c] : [m[0] * s + q * s + co * b, a, m[2] + z + si * c])), f);
  // ---- Rumpf: Becken aus Kunststoff, darüber die gelbe Jacke mit Saum ----
  const ring = (y, a, b, z, e = .8) => kreis(30, (c, s) => [hoch(c, e) * a, y, z + hoch(s, e) * b]);
  teil('huefte', () => schale([ring(-.135, .04, .03, 0), ring(-.128, .11, .08, 0), ring(-.10, .150, .106, 0), ring(-.05, .166, .118, 0), ring(.0, .164, .116, 0), ring(.05, .150, .104, 0)], VINYL));
  teil('ruecken', () => schale([ring(.004, .150, .100, 0), ring(.002, .172, .121, 0), ring(.012, .177, .126, 0), ring(.022, .171, .121, 0), ring(.07, .161, .114, -.002), ring(.13, .156, .111, -.005), ring(.19, .160, .114, -.006)], (i) => i < 3 ? GUMMI : JACKE));
  teil('brust', () => schale([ring(.16, .152, .106, -.006), ring(.185, .160, .114, -.006), ring(.24, .168, .121, -.004), ring(.31, .175, .124, -.003), ring(.37, .172, .117, -.006), ring(.41, .155, .103, -.010, .85), ring(.44, .118, .084, -.013, .9), ring(.458, .078, .066, -.014, 1), ring(.464, .058, .054, -.014, 1)], JACKE));
  // ---- Hals: Gummischeiben zwischen Stahlplatten ----
  teil('hals', () => { N.rohr([0, .455, -.013], [0, .470, -.012], .054, 18, STAHL); for (let k = 0; k < 4; k++) { const y = .470 + k * .027; N.rohr([0, y, -.012], [0, y + .020, -.011], .041, 18, GUMMI); N.rohr([0, y + .020, -.011], [0, y + .027, -.011], .045, 18, STAHL); } });
  // ---- Kopf: glatte Kunststoffhaut mit angedeutetem Gesicht ----
  teil('kopf', () => { const nv = Math.max(7, Math.round(25 * TEIL.k)), nu = Math.max(9, Math.round(36 * TEIL.k)), Q = []; for (let j = 0; j <= nv; j++) { const v = -Math.PI / 2 + Math.PI * (j + .02) / (nv + .04), sy = Math.sin(v), cy = Math.pow(Math.cos(v), .86), y = .682 + sy * .116, un = Math.max(0, -sy), k = []; for (let i = 0; i < nu; i++) { const w = i / nu * 2 * Math.PI, s = Math.sin(w), c = Math.cos(w); let x = .077 * cy * s * (1 - .20 * un * un), z = .012 + cy * c * (c > 0 ? .092 : .100) * (1 - (c > 0 ? .02 : .26) * un * un);
      if (c > 0) { const g = Math.min(1, c * 1.6), a = Math.abs(x); z += g * (.021 * glocke(x, .0125) * glocke(y - .658, y > .658 ? .024 : .010) + .006 * glocke(y - .702, .010) * glocke(a - .028, .022) - .0095 * glocke(a - .031, .014) * glocke(y - .680, .011) + .006 * glocke(x, .022) * glocke(y - .627, .011) - .0035 * glocke(x, .024) * glocke(y - .6265, .0030) + .009 * glocke(x, .020) * glocke(y - .596, .012)); }
      k.push([x, y, z]); } Q.push(k); } schale(Q, VINYL); });
  for (const s of [1, -1]) { const E = s > 0 ? 'L' : 'R';
    // Arm: Jackenärmel, Kunststoff, Ellbogen als Stahlgelenk
    teil('oarm' + E, () => { const m = J.oarmL; glied('x', s, m, [[.112, .03, .03], [.120, .052, .050], [.150, .066, .064], [.185, .069, .067], [.225, .063, .062], [.272, .058, .058], [.280, .056, .056], [.278, .049, .049], [.262, .045, .045]], i => i > 5 && i < 7 ? GUMMI : JACKE, 20); glied('x', s, m, [[.262, .046, .047], [.31, .047, .049], [.36, .045, .047], [.405, .041, .042], [.424, .034, .035], [.430, .014, .014]], VINYL); for (const d of [-.021, .021]) N.platte([s * .441, m[1], -.020], [s, 0, 0], [0, 1, 0], [0, 0, s], [[-.022, -.014], [.012, -.017], [.026, 0], [.012, .017], [-.022, .014]].map(([a, b]) => [a, b]), .007, STAHL), N.rohr([s * .455, m[1], -.022 + d * .7], [s * .455, m[1], -.022 + d * 1.75], .013, 12, STAHL); });
    teil('uarm' + E, () => { const m = J.uarmL; N.rohr([s * .455, m[1], -.034], [s * .455, m[1], -.010], .020, 14, GUMMI); N.rohr([s * .455, m[1], m[2]], [s * .49, m[1], m[2]], .013, 10, STAHL); glied('x', s, m, [[.480, .016, .016], [.484, .034, .035], [.505, .042, .044], [.545, .042, .045, 0, .002], [.60, .036, .040, 0, .006], [.655, .029, .034, 0, .012], [.675, .026, .031, 0, .015], [.680, .012, .014, 0, .016]], VINYL); N.rohr([s * .672, m[1], -.006], [s * .712, m[1], -.004], .0175, 12, STAHL); });
    // Bein: Oberschenkel, Knie mit Stahlachse, Schienbein, Knöchelgelenk
    teil('schenkel' + E, () => { const m = [.088, 0, 0]; glied('y', s, m, [[-.040, .035, .035], [-.050, .066, .066], [-.085, .083, .084], [-.16, .084, .087], [-.26, .077, .081, -.001, .003], [-.36, .067, .071, -.002, .006], [-.425, .058, .062, -.004, .010], [-.445, .050, .052, -.004, .012], [-.450, .02, .02, -.004, .012]], VINYL, 20); for (const d of [-1, 1]) N.platte([s * .084 + d * .034, -.466, .010], [0, 0, 1], [0, 1, 0], [1, 0, 0], [[-.022, -.030], [.0, -.042], [.022, -.030], [.020, .030], [-.020, .030]], .008, STAHL); });
    teil('schiene' + E, () => { const m = [.084, 0, .012]; N.rohr([s * .084 - .047, -.485, .012], [s * .084 + .047, -.485, .012], .0165, 14, STAHL); glied('y', s, m, [[-.432, .012, .016, 0, .030], [-.440, .024, .026, 0, .032], [-.462, .029, .036, 0, .034], [-.490, .029, .040, 0, .032], [-.520, .030, .036, 0, .026], [-.536, .020, .024, 0, .020]], VINYL, 16); glied('y', s, m, [[-.512, .018, .020, 0, 0], [-.517, .044, .046, 0, 0], [-.555, .052, .056, 0, -.006], [-.62, .053, .060, 0, -.012], [-.70, .046, .052, -.002, -.012], [-.78, .037, .042, -.004, -.014], [-.845, .031, .036, -.006, -.018], [-.858, .026, .030, -.006, -.020], [-.862, .01, .01, -.006, -.020]], VINYL, 18); N.rohr([s * .077, -.852, -.008], [s * .075, -.915, -.010], .019, 12, STAHL); });
    // Schuh: Sohle und Schaft
    teil('fuss' + E, () => { const m = J.fussL, r = (z, b, h0, h1) => kreis(14, (c, q) => [s * (m[0] + .004) + hoch(c, .7) * b, (h0 + h1) / 2 + hoch(q, .7) * (h1 - h0) / 2, z]); schale([r(-.098, .012, -.975, -.95), r(-.092, .031, -.992, -.915), r(-.06, .037, -.996, -.895), r(-.01, .038, -.996, -.893), r(.04, .043, -.996, -.915), r(.10, .046, -.996, -.938), r(.145, .038, -.995, -.950), r(.172, .018, -.990, -.965)], SCHUH); });
    // einfache Hand aus Kunststoff (in den hinteren Wagen; vorn kommt die feine aus dem Bungee-Sprung)
    if (haende) teil('hand' + E, () => { const y = J.handL[1], el = (x, b, h, yo = 0, z = 0) => kreis(12, (c, q) => [s * x, y + yo + q * h, -.004 + z + c * b]); schale([el(.700, .012, .010), el(.706, .026, .017), el(.735, .036, .017), el(.775, .042, .015, -.002), el(.795, .040, .013, -.004), el(.800, .02, .006, -.005)], VINYL);
      if (TEIL.k < .5) schale([el(.780, .02, .006, -.003), el(.788, .039, .012, -.004), el(.840, .036, .010, -.010), el(.872, .020, .006, -.017)], VINYL); else [[-.031, .066], [-.010, .083], [.011, .080], [.031, .068]].forEach(([z, l]) => schale([0, .06, .5, .9, 1].map((k, i) => kreis(8, (c, q) => [s * (.788 + l * k), y - .004 - .020 * k * k + q * [.004, .0085, .0085, .0068, .002][i], -.004 + z + c * [.004, .009, .0088, .007, .002][i]])), VINYL));
      schale([0, .08, .6, 1].map((k, i) => kreis(8, (c, q) => { const r = [.005, .0115, .0100, .003][i]; return [s * (.722 + .052 * k + c * r * .7), y - .004 - .010 * k + q * r, .030 + .040 * k - c * r * .7]; })), VINYL); });
  }
  return {N, K};
}
function auspacken(v, i) {      // Hände: eigenes Netz aus dem Bungee-Sprung, mit Gewichten
  const dv = new DataView(v.daten.buffer, v.daten.byteOffset, v.n * 20), p = [], n = [], b = []; for (let q = 0; q < v.n; q++) { const o = q * 20; p.push([0, 1, 2].map(c => dv.getInt16(o + 2 * c, true) / 25000)); n.push([0, 1, 2].map(c => dv.getInt8(o + 8 + c) / 127)); b.push([0, 1, 2, 3].map(c => [dv.getUint8(o + 12 + c), dv.getUint8(o + 16 + c) / 255])); }
  return {p, n, b, i: new Uint32Array(i.daten.buffer, i.daten.byteOffset, i.n)};
}
export const HALS = new THREE.Vector3();      // Drehpunkt des Nickens in der fertigen Lage
// D: Netz der feinen Hände, sonst einfache
export function dummyNetz(D) {
  const {N, K} = koerper(!D), n0 = N.p.length / 3, G = K.map(k => [[k, 1]]);
  if (D) { const a = auspacken(D.handschuh_v, D.handschuh_i), z = N.p.length / 3; a.p.forEach((p, q) => { N.punkt(p, a.n[q], VINYL); G.push(a.b[q]); }); for (const x of a.i) N.i.push(z + x); }
  const g = N.geo(), n = N.p.length / 3, A = [0, .5, 1].map(knochen), P = [0, 1, 2].map(() => new Float32Array(n * 3)), M = [0, 2].map(() => new Int8Array(n * 4)), R = new Float32Array(n * 4), v = new THREE.Vector3(), w = new THREE.Vector3(), s = new THREE.Vector3(), kopf = REIHE.indexOf('kopf');
  for (let i = 0; i < n; i++) { const p = N.p.slice(3 * i, 3 * i + 3), q = N.n.slice(3 * i, 3 * i + 3); R.set([...p, i < n0 && K[i] === kopf ? 1 : i < n0 && K[i] === kopf - 1 ? .5 : 0], 4 * i);
    A.forEach((m, k) => { v.set(0, 0, 0); s.set(0, 0, 0); for (const [b, x] of G[i]) if (x) { v.addScaledVector(w.set(...p).applyMatrix4(m[b]), x); s.addScaledVector(w.set(...q).transformDirection(m[b]), x); } P[k].set([v.x, v.y, v.z], 3 * i); if (k !== 1) { s.normalize(); M[k >> 1].set([s.x * 127, s.y * 127, s.z * 127], 4 * i); } }); }
  HALS.set(...J.hals).applyMatrix4(A[0][REIHE.indexOf('brust')]);
  g.setAttribute('position', new THREE.BufferAttribute(P[0], 3)); g.setAttribute('q1', new THREE.BufferAttribute(P[1], 3)); g.setAttribute('q2', new THREE.BufferAttribute(P[2], 3)); g.setAttribute('normal', new THREE.BufferAttribute(M[0], 4, true)); g.setAttribute('m2', new THREE.BufferAttribute(M[1], 4, true)); g.setAttribute('ru', new THREE.BufferAttribute(R, 4)); g.deleteAttribute('wo'); g.computeBoundingSphere(); return g;
}
// iB: Arme (0 aufliegend … 1 schwebend), Nicken des Kopfs in rad, 1 beim Dummy mit der Kamera: ohne Kopf, wenn man aus ihm herausschaut
export const ohneKopf = {value: 0};
const VK = 'attribute vec3 q1,q2;attribute vec4 m2,ru;attribute vec3 iB;uniform float ohneKopf;uniform vec3 hals;\nvec3 nick(vec3 d,float w){float c=cos(w),s=sin(w);return vec3(d.x,c*d.y-s*d.z,s*d.y+c*d.z);}\n';
const VM = 'float aw=iB.x;transformed=position*(2.*aw*aw-3.*aw+1.)+q1*(4.*aw-4.*aw*aw)+q2*(2.*aw*aw-aw);if(ru.w>.2){transformed=hals+nick(transformed-hals,iB.y*ru.w);if(ohneKopf*iB.z>.5)transformed=hals-vec3(0.,.08,0.);}\n';
const uni = s => { s.uniforms.ohneKopf = ohneKopf; s.uniforms.hals = {value: HALS}; };
export function dummyStoff() {
  return stoff(new THREE.MeshPhysicalMaterial({envMapIntensity: 1, clearcoat: .12, clearcoatRoughness: .4}), {...PUNKT, zug: 1, name: 'dummy',
    vorher: s => { uni(s); s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=normalize(mix(normal,m2.xyz,iB.x));if(ru.w>.2)objectNormal=nick(objectNormal,iB.y*ru.w);'); },
    vk: 'attribute vec4 fa,mr;varying vec3 vF;varying vec2 vM;varying vec4 vR;' + VK, vm: 'vF=fa.rgb*fa.rgb;vM=mr.xy;vR=ru;' + VM,
    fk: `varying vec3 vF;varying vec2 vM;varying vec4 vR;
      vec4 marke(vec2 d,float r,vec3 h){float l=length(d),w=max(fwidth(l),1e-5),q=d.x*d.y;float a=smoothstep(-1.,1.,q/max(fwidth(q),1e-7));vec3 c=mix(vec3(.012),h,a);c=mix(c,vec3(.012),smoothstep(r*.86-w,r*.86+w,l));return vec4(c,1.-smoothstep(r-w,r+w,l));}`,
    fc: `float ab=length(vWP-cameraPosition),na=1.-smoothstep(6.,38.,ab),sm=texture2D(fein,vR.xy*1.3+vR.zz*.9).b,kz=.5;diffuseColor.rgb=vF*(.88+.24*sm);
      {vec3 p=vR.xyz;float X=abs(p.x),sx=sign(p.x);bool kk=vR.w>.9;vec4 m=vec4(0.);vec3 ge=vec3(.80,.47,.012),we=vec3(.80);
      if(kk){if(X>.045)m=marke(vec2(p.z-.004,p.y-.712),.021,ge);else if(p.z>.05)m=marke(vec2(p.x,p.y-.748),.013,ge);float na2=smoothstep(.0022,.0008,abs(p.z+.036))*step(.60,p.y);diffuseColor.rgb*=1.-.75*na2;}
      else if(X<.18&&p.y>.03&&p.y<.45&&vR.w<.2){if(p.z>.03)m=marke(vec2(p.x,p.y-.315),.034,we);float n1=smoothstep(.0028,.0010,abs(abs(p.x)-.118))*step(.03,p.y);diffuseColor.rgb*=1.-.55*n1;float st=step(abs(p.y-.205),.013);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014),st);}
      else if(X>.19&&X<.68&&p.y>.3){if(p.y>.405)m=marke(vec2(X-.345,p.z+.014),.021,ge);if(p.y>.405&&m.a<.5)m=marke(vec2(X-.575,p.z+.018),.018,ge);}
      else if(X>.70&&p.y>.25){if(p.y>.405)m=marke(vec2(X-.751,p.z+.003),.021,ge);float fu=min(abs(abs(X-.836)-.0165),abs(X-.707));diffuseColor.rgb*=1.-.8*smoothstep(.0020,.0007,fu);}
      else if(p.y<-.12&&p.y>-.84){if(X>.088)m=marke(vec2(p.z-.004,p.y+.27),.027,ge);if(m.a<.5&&X>.084)m=marke(vec2(p.z+.002,p.y+.66),.022,ge);if(m.a<.5&&p.z>.0)m=marke(vec2(X-.084,p.y+.476),.017,ge);}
      if(vM.x<.5)diffuseColor.rgb=mix(diffuseColor.rgb,m.rgb,m.a);}`});
}
export function dummyTiefe() { const m = new THREE.MeshDepthMaterial({side: THREE.DoubleSide}); m.colorWrite = false; m.onBeforeCompile = s => { uni(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VK).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + VM); }; return m; }
