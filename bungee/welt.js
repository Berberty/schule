// Die Schlucht: Himmel, Fels mit fertig gerechnetem Licht, Wasser, Bäume, Brücke.
import * as THREE from 'three';
export const SUN = new THREE.Vector3(.40, .81, .43).normalize();
export const U = {t: {value: 0}, sun: {value: SUN}, himmel: {value: null}, fein: {value: null}, wellen: {value: null}, sonne: {value: null}, kub: {value: null}, wind: {value: 1}, schat: {value: new THREE.Vector4(0, 0, 0, 0)}, spr: {value: new THREE.Vector4(0, 0, 0, -1)}};
const SK = .80;
// Luft: Dunst nimmt mit der Entfernung zu und mit der Höhe ab
export const LUFT = `uniform vec3 sun;
vec3 dunstfarbe(vec3 d){float m=max(dot(d,sun),0.);return mix(vec3(.50,.63,.80),vec3(.95,.90,.80),pow(m,6.)*.45);}
vec3 luft(vec3 c,vec3 p){vec3 r=p-cameraPosition;float l=length(r);vec3 d=r/l;float h=(p.y+cameraPosition.y)*.5;float k=1.-exp(-l*.00046*exp(-max(h,0.)/420.));return mix(c,dunstfarbe(d),k);}`;
const ENDE = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;
export const HIMMEL = `vec3 himmelglatt(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.56,.69,.84),vec3(.075,.20,.50),pow(h,.52));float m=max(dot(d,s),0.);c+=vec3(1.,.86,.66)*(pow(m,4.)*.10+pow(m,60.)*.35);return c;}`;

export function himmel(scene) {
  const m = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {sun: U.sun, bild: U.himmel, da: {value: 0}},
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;uniform vec3 sun;uniform sampler2D bild;uniform float da;${HIMMEL}
     void main(){vec3 n=normalize(d);vec3 c=himmelglatt(n,sun);if(da>.5){vec2 q=vec2(atan(n.x,n.z)*.15915494+.5,clamp((n.y>0.?sqrt(asin(clamp(n.y,0.,1.))*.63661977):0.)*.94+.06,.0,1.));vec2 gx=dFdx(q),gy=dFdy(q);gx.x-=floor(gx.x+.5);gy.x-=floor(gy.x+.5);vec4 b=textureGrad(bild,q,gx,gy);c=b.rgb*${SK.toFixed(2)};}
      c+=vec3(40.,34.,26.)*smoothstep(.99994,.99998,dot(n,sun));gl_FragColor=vec4(c,1.);${ENDE}}`});
  const o = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), m); o.frustumCulled = false; o.renderOrder = 5; scene.add(o); return o;
}

export function gelaende(scene, k, bild) {
  const {nu, ns, lo, hi, uu, ss} = k, d = new Uint16Array(k.daten.buffer, k.daten.byteOffset, nu * ns * 4), P = new Float32Array(nu * ns * 3), T = new Float32Array(nu * ns * 2);
  for (let i = 0; i < nu * ns; i++) { for (let c = 0; c < 3; c++) P[3 * i + c] = lo[c] + (hi[c] - lo[c]) * d[4 * i + c] / 65535; T[2 * i] = uu[i / ns | 0]; T[2 * i + 1] = ss[i % ns]; }
  const pos = new THREE.BufferAttribute(P, 3), uv = new THREE.BufferAttribute(T, 2), g0 = new THREE.BufferGeometry(); g0.setAttribute('position', pos);
  const alle = new Uint32Array((nu - 1) * (ns - 1) * 6); let o = 0; const quad = (i, j, A, q) => { const a = i * ns + j, b = a + 1, c = a + ns, e = c + 1; A[q++] = a; A[q++] = e; A[q++] = b; A[q++] = a; A[q++] = c; A[q++] = e; return q; };
  for (let i = 0; i < nu - 1; i++) for (let j = 0; j < ns - 1; j++) o = quad(i, j, alle, o);
  g0.setIndex(new THREE.BufferAttribute(alle, 1)); g0.computeVertexNormals(); const nor = g0.attributes.normal;
  const mat = new THREE.ShaderMaterial({uniforms: {map: {value: bild}, fein: U.fein, wellen: U.wellen, t: U.t, sun: U.sun, schat: U.schat},
    vertexShader: 'varying vec3 wP,wN;varying vec2 vu;void main(){vu=uv;wP=position;wN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 wP,wN;varying vec2 vu;uniform sampler2D map,fein,wellen;uniform float t;uniform vec4 schat;${LUFT}
     void main(){vec3 n=normalize(wN);vec2 q=vu;float l=length(wP-cameraPosition);vec3 v=(wP-cameraPosition)/l;
      float unter=1.-smoothstep(-.05,.02,wP.y);vec2 sc=vec2(0.);
      if(wP.y<0.){vec2 w=texture2D(wellen,wP.xz*.11+vec2(0.,-t*.16)).rg+texture2D(wellen,wP.xz*.043+vec2(.3,-t*.07)).gr-1.;sc=w*min(-wP.y,2.5)*.55;q+=sc*vec2(.0030,.0016);}
      vec3 c=texture2D(map,q).rgb*${SK.toFixed(2)};
      // feine Zeichnung aus der Nähe
      float nah=1.-smoothstep(25.,150.,l),gruen=smoothstep(.02,.14,(c.g-max(c.r,c.b)*.98)/(c.g+.02)),flach=smoothstep(.45,.75,n.y);vec3 a=abs(n);
      vec2 pw=a.x>a.z?wP.zy:wP.xy;pw=mix(pw,wP.xz+sc,step(.72,a.y));
      float f1=texture2D(fein,pw*.105).r,f2=texture2D(fein,pw*.41+.3).r;float k1=texture2D(fein,(wP.xz+sc)*.16).g,g1=texture2D(fein,wP.xz*.21).b,g2=texture2D(fein,wP.xz*.83).b;
      float fd=mix((f1-.5)*1.25+(f2-.5)*.75*nah,(k1-.5)*1.15,flach);fd=mix(fd,(g1-.5)*1.1+(g2-.5)*.9*nah,gruen);c*=max(.15,1.+fd*mix(.45,1.,nah));
      {vec2 e=(wP.xz-schat.xy)/max(schat.z,.01);float r=dot(e,e);c*=1.-schat.w*exp(-r*1.4)*step(wP.y,20.);}
      if(wP.y<0.){float tief=-wP.y,weg=tief*(1.+1./max(.35,-v.y*.75+.45));vec2 ka=wP.xz*.19;float k2=texture2D(wellen,ka+vec2(.03*t,-.05*t)).r-.5,k3=texture2D(wellen,ka*1.31+vec2(-.04*t,.02*t)).g-.5;float ks=1.-min(1.,abs(k2+k3)*6.5);
       c*=1.+ks*ks*1.1*smoothstep(0.,.4,tief)*exp(-tief*.45);
       vec3 tr=exp(-weg*vec3(.36,.062,.098));vec3 streu=vec3(.010,.140,.138)*(.35+1.3*dot(c,vec3(.45)));c=c*tr+streu*(1.-exp(-weg*.19));c*=1.+(sc.x+sc.y)*.10;}
      gl_FragColor=vec4(luft(c,wP),1.);${ENDE}}`});
  // in Abschnitte teilen, damit nur gezeichnet wird, was im Bild ist
  const NI = 8, NJ = 5, gr = new THREE.Group();
  for (let a = 0; a < NI; a++) for (let b = 0; b < NJ; b++) {
    const i0 = Math.floor(a * (nu - 1) / NI), i1 = Math.floor((a + 1) * (nu - 1) / NI), j0 = Math.floor(b * (ns - 1) / NJ), j1 = Math.floor((b + 1) * (ns - 1) / NJ), A = new Uint32Array((i1 - i0) * (j1 - j0) * 6), bs = new THREE.Box3(), v = new THREE.Vector3(); let q = 0;
    for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) { q = quad(i, j, A, q); bs.expandByPoint(v.fromBufferAttribute(pos, i * ns + j)); }
    for (let j = j0; j <= j1; j++) bs.expandByPoint(v.fromBufferAttribute(pos, i1 * ns + j)); for (let i = i0; i <= i1; i++) bs.expandByPoint(v.fromBufferAttribute(pos, i * ns + j1));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', pos); g.setAttribute('uv', uv); g.setAttribute('normal', nor); g.setIndex(new THREE.BufferAttribute(A, 1)); g.boundingSphere = bs.getBoundingSphere(new THREE.Sphere()); g.boundingBox = bs; gr.add(new THREE.Mesh(g, mat));
  }
  scene.add(gr);
  // Wasseroberfläche: dieselben Spalten, auf Höhe 0
  const js = []; for (let j = 0; j < ns; j++) if (Math.abs(ss[j] * 2 - 1) < .20) js.push(j);
  const W = new Float32Array(nu * js.length * 3), D = new Float32Array(nu * js.length), S = new Float32Array(nu * js.length * 2), I = []; for (let i = 0; i < nu; i++) js.forEach((j, b) => { const a = i * ns + j, k = i * js.length + b; W[3 * k] = P[3 * a]; W[3 * k + 2] = P[3 * a + 2]; D[k] = -P[3 * a + 1]; S[2 * k] = uu[i]; S[2 * k + 1] = ss[j]; if (i < nu - 1 && b < js.length - 1) I.push(k, k + js.length + 1, k + 1, k, k + js.length, k + js.length + 1); });
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(W, 3)); wg.setAttribute('tief', new THREE.BufferAttribute(D, 1)); wg.setAttribute('uv', new THREE.BufferAttribute(S, 2)); wg.setIndex(I);
  const wm = new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: {t: U.t, wellen: U.wellen, sun: U.sun, sonne: U.sonne, kub: U.kub, da: {value: 0}, schat: U.schat, spr: U.spr},
    vertexShader: 'attribute float tief;varying vec3 wP;varying float T;varying vec2 vu;void main(){vu=uv;T=tief;wP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 wP;varying float T;varying vec2 vu;uniform float t,da;uniform sampler2D wellen,sonne;uniform samplerCube kub;uniform vec4 schat,spr;${LUFT}${HIMMEL}
     vec3 fl(vec2 p,float s,float v){float a=fract(t*v),b=fract(t*v+.5);vec3 x=texture2D(wellen,p*s+vec2(0.,-a/v*s*.9)).rgb,y=texture2D(wellen,p*s+vec2(.37,-b/v*s*.9+.21)).rgb;return mix(x,y,abs(a*2.-1.));}
     void main(){float l=length(wP-cameraPosition);vec3 v=(wP-cameraPosition)/l;vec2 p=wP.xz;
      float zu=smoothstep(1.7,.3,T);              // flach: rascher und unruhiger
      vec3 a=fl(p,.060,.10),b=fl(p.yx*vec2(1.,1.)+3.,.19,.22),c=texture2D(wellen,p*.55+vec2(t*.05,-t*.31)).rgb;
      vec2 s=(a.rg-.5)*.34+(b.gr-.5)*(.26+.3*zu)*smoothstep(420.,60.,l)+(c.rg-.5)*.22*smoothstep(90.,20.,l);s*=.55+.85*zu;s+=(texture2D(wellen,p*1.7+vec2(-t*.13,-t*.52)).rg-.5)*.34*smoothstep(45.,8.,l);
      float ring=0.;if(spr.w>=0.){vec2 e=p-spr.xy;float r=length(e),w=r-spr.w*2.6;ring=exp(-w*w*2.2)*exp(-spr.w*.55);s+=e/max(r,.2)*sin(w*8.)*ring*.32;ring=max(ring*.6,smoothstep(.0,.9,(.9+1.7*sqrt(spr.w))-r+(c.b-.5)*1.6)*exp(-spr.w*.45)*1.7);}
      vec3 n=normalize(vec3(-s.x,1.,-s.y));vec3 r=reflect(v,n);r.y=abs(r.y);
      float F=.02+.98*pow(1.-max(dot(-v,n),0.),5.);
      vec3 rf=da>.5?textureCube(kub,vec3(-1.,1.,1.)*normalize(r*60.+vec3(p.x-0.,0.,clamp(p.y,-40.,40.)*.5))).rgb:himmelglatt(r,sun);
      float so=texture2D(sonne,vec2(vu.x,clamp((vu.y-.41)/.18,0.,1.))).r;
      {vec2 e=(p-schat.xy)/max(schat.z,.01);so*=1.-schat.w*exp(-dot(e,e)*1.4);}
      float g=pow(max(dot(r,sun),0.),420.)*42.+pow(max(dot(r,sun),0.),60.)*.35;
      float sch=smoothstep(.50,.80,a.b*.55+c.b*.6)*smoothstep(1.0,.10,T)*.75+smoothstep(.62,.9,b.b*.6+c.b*.5)*smoothstep(.22,.0,T)*.9;sch=clamp(sch,0.,1.)*smoothstep(-.02,.06,T);float gi=clamp(ring*smoothstep(.30,.62,c.r*.55+c.b*.45+ring*.16),0.,1.);sch=max(sch,gi);
      // Strömung: lang gezogene Schaumfäden und glatte Bahnen
      float z1=texture2D(wellen,vec2(p.x*.115+(a.r-.5)*.30+(b.r-.5)*.05,p.y*.013-t*.021)).b,z2=texture2D(wellen,vec2(p.x*.41+(b.g-.5)*.22,p.y*.060-t*.10)).b;
      float fad=smoothstep(.56,.80,z1)*smoothstep(.50,.78,z2)*smoothstep(.0,.8,T)*smoothstep(300.,30.,l);sch=max(sch,fad*.55*(.45+.55*c.b));
      vec3 schaum=vec3(.80,.86,.88)*(.24+.95*so+.35*gi);
      float al=mix(F,1.,sch*.8);vec3 co=mix(rf*F+vec3(1.,.93,.80)*g*so*F*4.,schaum,sch*.8);
      float sicht=smoothstep(-.03,.05,T);al*=sicht;co*=sicht;
      vec3 d=v;float k=1.-exp(-l*.00046*exp(-cameraPosition.y*.5/420.));co=co*(1.-k)+0.*d;
      gl_FragColor=vec4(co,al*(1.-k));
      gl_FragColor.rgb=gl_FragColor.rgb;${ENDE}}`});
  const w = new THREE.Mesh(wg, wm); w.renderOrder = 10; w.frustumCulled = false; scene.add(w); return {boden: gr, wasser: w};
}

// ---- Bäume: Zweigkarten, Licht je Baum vorberechnet (Sonne unten, Mitte, oben; Himmelslicht) ----
// Jeder Baum hat genau eine Gestalt. Im Hintergrund wird er stufenlos einfacher: weniger, dafür breitere Zweige. Nie zwischen getrennt gebauten Stufen umschalten, das sieht aus, als lüde der Baum erst nach (Norbert, 26.12.2026, zur Achterbahn). Gleicher Bau wie in physik/achterbahn/site/land.js.
const FMIN = .14, FACH = [1, .74, .55, .4, .28, .2, FMIN], UEBER = 1.15, GERADE = 2, BREIT = 512;      // ab Fach 2 sind die Zweige gerade (halb so viele Dreiecke)
function baumnetz(v, ix, fichte) {
  const n = v.n, P = new Float32Array(n * 3), N = new Float32Array(n * 3), T = new Float32Array(n * 2), A = new Float32Array(n), S = new Float32Array(n), F = new Float32Array(n * 3), Q = new Float32Array(n * 3), Z = new Float32Array(n), dv = new DataView(v.daten.buffer, v.daten.byteOffset, n * 16), I = new Uint32Array(ix.daten.buffer, ix.daten.byteOffset, ix.n);
  for (let q = 0; q < n; q++) { const o = q * 16; for (let c = 0; c < 3; c++) { P[3 * q + c] = dv.getInt16(o + 2 * c, true) / 20000; N[3 * q + c] = dv.getInt8(o + 8 + c) / 127; } A[q] = dv.getUint16(o + 6, true) / 65535; S[q] = dv.getInt8(o + 11) / 127; T[2 * q] = dv.getUint16(o + 12, true) / 65535; T[2 * q + 1] = dv.getUint16(o + 14, true) / 65535; }
  // zusammenhängende Teile: Stamm, Äste, Zweigkarten
  const u = Uint32Array.from({length: n}, (_, i) => i), f = x => { while (u[x] !== x) x = u[x] = u[u[x]]; return x; }; for (let i = 0; i < I.length; i += 3) { u[f(I[i])] = f(I[i + 1]); u[f(I[i + 1])] = f(I[i + 2]); }
  const M = new Map(), hol = i => { const k = f(i); if (!M.has(k)) M.set(k, {p: [], d: []}); return M.get(k); }; for (let i = 0; i < n; i++) hol(i).p.push(i); for (let i = 0; i < I.length; i += 3) hol(I[i]).d.push(I[i], I[i + 1], I[i + 2]);
  const ort = (B, i) => [B[3 * i], B[3 * i + 1], B[3 * i + 2]], mitte = (B, L) => L.reduce((a, i) => a.map((x, c) => x + B[3 * i + c] / L.length), [0, 0, 0]), karten = [], holz = [];
  for (const t of M.values()) { t.m = mitte(P, t.p); (S[t.p[0]] > .5 ? holz : karten).push(t); } const kr = [0, 1, 2].map(c => karten.reduce((a, t) => a + t.m[c] / karten.length, 0));
  for (const t of karten) {
    if (fichte) {      // Fichtenzweig: drei Paare vom Stamm zur Spitze, er wird nur quer breiter
      const L = [...t.p].sort((a, b) => T[2 * b + 1] - T[2 * a + 1]), paar = [L.slice(0, 2), L.slice(2, 4), L.slice(4, 6)], m = paar.map(q => mitte(P, q)); paar.forEach((q, j) => { for (const i of q) { F.set(m[j], 3 * i); if (j === 1) Q.set(m[0].map((x, c) => (x + m[2][c]) / 2 - m[1][c]), 3 * i); } });
      t.z = m[2]; t.w = Math.abs(P[3 * L[4] + 1] - P[3 * L[5] + 1]) > .7 * Math.hypot(...[0, 1, 2].map(c => P[3 * L[4] + c] - P[3 * L[5] + c])) ? .55 : 1; const e = i => paar[0].includes(i) ? 0 : paar[1].includes(i) ? 1 : 2, un = paar[0], ob = paar[2], x = i => T[2 * i]; un.sort((a, b) => x(a) - x(b)); ob.sort((a, b) => x(a) - x(b)); if (t.w < 1) { un.sort((a, b) => P[3 * b + 1] - P[3 * a + 1]); ob.sort((a, b) => P[3 * b + 1] - P[3 * a + 1]); } t.g = [un[0], un[1], ob[1], un[0], ob[1], ob[0]];
    } else { const r = t.m.map((x, c) => x - kr[c]), l = Math.hypot(...r) || 1, h = Math.max(...t.p.map(i => Math.abs(ort(P, i).reduce((a, x, c) => a + (x - t.m[c]) * r[c] / l, 0)))); for (const i of t.p) F.set(t.m.map((x, c) => x + r[c] / l * h * .7), 3 * i); t.z = t.m; t.w = 1; t.g = t.d; }
  }
  // Reihe: immer der Zweig als Nächster, der von allen bisherigen am weitesten entfernt ist
  let d = karten.map(() => 9), j = karten.reduce((a, t, i) => t.z[1] > karten[a].z[1] ? i : a, 0); const reihe = []; for (let k = 0; k < karten.length; k++) { const t = karten[j]; t.r = k / karten.length; reihe.push(t); d[j] = -1; let b = -1; karten.forEach((q, i) => { if (d[i] < 0) return; const e = Math.hypot(q.z[0] - t.z[0], (q.z[1] - t.z[1]) * (fichte ? .8 : 1), q.z[2] - t.z[2]) * q.w; if (e < d[i]) d[i] = e; if (b < 0 || d[i] > d[b]) b = i; }); j = b; }
  // Stamm immer, Äste nur bei großen Bäumen: Sie schwinden nacheinander zum Astfuß hin und werden nie breiter als echt
  holz.sort((a, b) => b.p.length - a.p.length).forEach((t, i) => { t.r = i ? .17 + .02 * i : -1; t.g = t.d; const fuss = mitte(P, [...t.p].sort((a, b) => P[3 * a + 1] - P[3 * b + 1]).slice(0, t.p.length / 2)); for (const q of t.p) F.set(i ? fuss : ort(P, q), 3 * q); reihe.push(t); }); reihe.sort((a, b) => a.r - b.r);
  const K = [], G = []; for (const t of reihe) { for (const i of t.p) Z[i] = t.r; K.push(...t.d); G.push(...t.g); t.nk = K.length; t.ng = G.length; }
  // Ecken in der Reihenfolge des Index neu zählen: Manche Handys (Mali) rechnen alle Ecken zwischen kleinster und größter Nummer, auch ungenutzte
  const nr = new Map(); for (const i of K) if (!nr.has(i)) nr.set(i, nr.size); const um = (B, c) => { const X = new Float32Array(B.length); for (const [a, b] of nr) for (let j = 0; j < c; j++) X[c * b + j] = B[c * a + j]; return X; };
  const zahl = FACH.map((x, i) => { let e = 0; for (const t of reihe) if (t.r < x * UEBER) e = i < GERADE ? t.nk : t.ng; return e; }), at = {position: [P, 3], normal: [N, 3], uv: [T, 2], ao: [A, 1], st: [S, 1], fest: [F, 3], ger: [Q, 3], rang: [Z, 1]};
  return {krumm: new THREE.BufferAttribute(new Uint16Array(K.map(i => nr.get(i))), 1), gerade: new THREE.BufferAttribute(new Uint16Array(G.map(i => nr.get(i))), 1), zahl, at: Object.fromEntries(Object.entries(at).map(([a, b]) => [a, new THREE.BufferAttribute(um(...b), b[1])]))};
}
export function baeume(scene, D, bild) {
  const k = D.orte, n = k.n, B = new DataView(k.daten.buffer, k.daten.byteOffset, n * 16), gr = new THREE.Group(), H = Math.ceil(n / BREIT), X = new Float32Array(BREIT * 3 * H * 4), art = new Uint8Array(n);
  // je Baum drei Bildpunkte: Ort und Höhe; Drehung, Ton und Größe für die Feinheit (Sträucher zählen doppelt, sie stehen dicht am Wasser unter dem Springer); Licht
  for (const [g, , a, m] of k.gruppen) art.fill(g, a, a + m);
  for (let i = 0; i < n; i++) { const o = i * 16; for (let c = 0; c < 3; c++) X[12 * i + c] = k.lo[c] + (k.hi[c] - k.lo[c]) * B.getUint16(o + 2 * c, true) / 65535; X[12 * i + 3] = B.getUint16(o + 8, true) / 2000; X[12 * i + 4] = B.getUint16(o + 6, true) / 65535 * 6.2832; X[12 * i + 5] = B.getUint8(o + 10) / 255; X[12 * i + 7] = X[12 * i + 3] * (art[i] > 3 ? 2 : 1); for (let c = 0; c < 4; c++) X[12 * i + 8 + c] = B.getUint8(o + 12 + c) / 255; }
  const daten = new THREE.DataTexture(X, BREIT * 3, H, THREE.RGBAFormat, THREE.FloatType); daten.needsUpdate = true; const fein = {value: new THREE.Vector4(0, 0, 0, 1)};
  const mat = new THREE.ShaderMaterial({side: THREE.DoubleSide, alphaToCoverage: true, uniforms: {map: {value: bild}, daten: {value: daten}, fein, sun: U.sun, t: U.t, wind: U.wind},
    vertexShader: `attribute float nr,ao,st,rang;attribute vec3 fest,ger;varying vec2 vu;varying vec3 wP,wN;varying float A,S,H,St,To;uniform float t,wind;uniform vec4 fein;uniform highp sampler2D daten;
     vec4 hol(int i,int c){return texelFetch(daten,ivec2(i%${BREIT}*3+c,i/${BREIT}),0);}
     void main(){int i=int(nr+.5);vec4 iO=hol(i,0),iT=hol(i,1),iL=hol(i,2);vu=uv;A=ao;St=st;To=iT.y;
      float F=clamp(fein.w*iT.w/max(.01,distance(iO.xyz+vec3(0.,.5*iO.w,0.),fein.xyz)),${FMIN},1.),da=clamp((F*${UEBER}-rang)/(${(UEBER - 1).toFixed(2)}*F),0.,1.)*(st>.5?1.:pow(F,-.5));if(rang<0.)da=1.;
      vec3 p=fest+ger*smoothstep(.74,.56,F)+(position-fest)*da;
      float c=cos(iT.x),s=sin(iT.x),w=wind*(1.-st),ph=iO.x*.7+iO.z*.9;p.x+=w*(sin(t*1.3+ph+p.y*3.)*.006*p.y*p.y+sin(t*3.7+ph*3.+p.z*40.)*.0016);p.z+=w*sin(t*1.1+ph*1.7+p.x*30.)*.004*p.y;float h=p.y;
      p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)*iO.w;wN=vec3(normal.x*c+normal.z*s,normal.y,-normal.x*s+normal.z*c);wP=p+iO.xyz;S=h<.5?mix(iL.x,iL.y,h*2.):mix(iL.y,iL.z,h*2.-1.);H=iL.w;gl_Position=projectionMatrix*viewMatrix*vec4(wP,1.);}`,
    fragmentShader: `varying vec2 vu;varying vec3 wP,wN;varying float A,S,H,St,To;uniform sampler2D map;${LUFT}
     void main(){vec4 q=texture2D(map,vu);vec3 c=q.rgb;float a=q.a;
      if(St>.5){c=vec3(.13,.105,.08);a=1.;}else{vec2 e=vu*vec2(2048.,1024.);vec2 dx=dFdx(e),dy=dFdy(e);float mip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));a*=1.+mip*.24;a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);}
      if(St<.5){vec3 g=cross(dFdx(wP),dFdy(wP));a*=smoothstep(.04,.26,abs(dot(g,normalize(wP-cameraPosition)))/max(length(g),1e-9));}      // Zweige genau von der Kante gesehen wären lose Striche
      if(a<.06)discard;
      c*=mix(vec3(.80,.92,.82),vec3(1.28,1.10,.92),To);
      vec3 n=normalize(wN);vec3 v=normalize(wP-cameraPosition);float d=dot(n,sun);
      float di=clamp((d+.35)/1.35,0.,1.),tr=pow(max(dot(v,sun),0.),3.)*.55*(1.-St)+max(-d,0.)*.22*(1.-St);
      vec3 li=vec3(1.62,1.46,1.24)*S*(di*(.25+.75*A)+tr*A)+mix(vec3(.17,.20,.16),vec3(.36,.47,.62),n.y*.5+.5)*(.25+.75*H)*A*1.05;
      gl_FragColor=vec4(luft(c*li,wP),a);${ENDE}}`});
  // je Baumart und Fach ein Netz; welche Bäume hineingehören, sagt eine Liste von Nummern
  const F = []; FACH.forEach((_, e) => { for (let g = 0; g < 6; g++) { const nm = ['fichte0', 'fichte1', 'laub0', 'laub1', 'strauch0', 'strauch1'][g], b = F[g] ? F[g].b : baumnetz(D[nm + '_0_v'], D[nm + '_0_i'], g < 2); F[g] ||= {b, e: []}; const q = new THREE.InstancedBufferGeometry(); q.index = e < GERADE ? b.krumm : b.gerade; for (const a in b.at) q.setAttribute(a, b.at[a]); const nr = new THREE.InstancedBufferAttribute(new Uint16Array(art.reduce((a, x) => a + (x === g), 0)), 1); nr.setUsage(THREE.DynamicDrawUsage); q.setAttribute('nr', nr); q.setDrawRange(0, b.zahl[e]); q.instanceCount = 0; const m = new THREE.Mesh(q, mat); m.renderOrder = 1; m.frustumCulled = false; m.visible = false; gr.add(m); F[g].e.push({m, q, nr, n: 0}); } });
  const VM = new THREE.Matrix4(), ST = new THREE.Frustum(), ALT = new Float32Array(20).fill(NaN);
  // scharf: ab welcher Größe im Bild ein Baum alle Zweige bekommt (größer = mehr Zweige); ohne Kamera (rundum) zählt nur der Ort
  function waehle(cam, scharf = 1) {
    const o = cam.position, rund = !cam.isCamera, x0 = 2.5 * scharf / (rund ? 1 : Math.tan(cam.fov * Math.PI / 360)); if (!rund) { VM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); let gleich = ALT[16] === Math.fround(x0) && ALT[17] === Math.fround(o.x) && ALT[18] === Math.fround(o.y) && ALT[19] === Math.fround(o.z); for (let i = 0; i < 16; i++) if (ALT[i] !== Math.fround(VM.elements[i])) { gleich = false; ALT[i] = VM.elements[i]; } if (gleich) return; ALT[16] = x0; ALT[17] = o.x; ALT[18] = o.y; ALT[19] = o.z; ST.setFromProjectionMatrix(VM); } else ALT.fill(NaN);
    fein.value.set(o.x, o.y, o.z, x0); for (const a of F) for (const e of a.e) e.n = 0; const E = ST.planes;
    for (let i = 0; i < n; i++) { const j = 12 * i, h = X[j + 3], x = X[j], y = X[j + 1] + .5 * h, z = X[j + 2], r = (art[i] > 3 ? .9 : .72) * h; if (!rund) { let da = true; for (let q = 0; q < 6; q++) { const p = E[q], v = p.normal; if (v.x * x + v.y * y + v.z * z + p.constant < -r) { da = false; break; } } if (!da) continue; }
      const f = x0 * X[j + 7] / Math.max(.01, Math.hypot(x - o.x, y - o.y, z - o.z)) * 1.0001; let e = 0; while (e < FACH.length - 1 && f <= FACH[e + 1]) e++; const a = F[art[i]].e[e]; a.nr.array[a.n++] = i; }
    for (const a of F) for (const e of a.e) { e.m.visible = e.n > 0; e.q.instanceCount = e.n; if (e.n) { e.nr.clearUpdateRanges(); e.nr.addUpdateRange(0, e.n); e.nr.needsUpdate = true; } }
  }
  scene.add(gr); return {gruppe: gr, mat, waehle, rundum: ort => waehle({position: ort}, .4), F};
}

export function bruecke(scene, D, bild) {
  const gr = new THREE.Group();
  if (D.beton_v) {
    const v = D.beton_v, i = D.beton_i, f = new Float32Array(v.daten.buffer, v.daten.byteOffset, v.n * 5), u = new Uint16Array(v.daten.buffer, v.daten.byteOffset, v.n * 10), P = new Float32Array(v.n * 3), T = new Float32Array(v.n * 2);
    for (let q = 0; q < v.n; q++) { for (let c = 0; c < 3; c++) P[3 * q + c] = f[5 * q + c]; T[2 * q] = u[10 * q + 8] / 65535; T[2 * q + 1] = u[10 * q + 9] / 65535; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(i.daten.buffer, i.daten.byteOffset, i.n).slice(), 1));
    gr.add(new THREE.Mesh(g, new THREE.ShaderMaterial({uniforms: {map: {value: bild}, fein: U.fein, sun: U.sun}, vertexShader: 'varying vec3 wP;varying vec2 vu;void main(){vu=uv;wP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 wP;varying vec2 vu;uniform sampler2D map,fein;${LUFT}void main(){vec3 c=texture2D(map,vu).rgb*${SK.toFixed(2)};float l=length(wP-cameraPosition);vec3 n=abs(normalize(cross(dFdx(wP),dFdy(wP))));vec2 p=n.y>.7?wP.xz:n.x>n.z?wP.zy:wP.xy;float f=texture2D(fein,p*.9).b*.6+texture2D(fein,p*.23).b*.4;c*=1.+(f-.5)*.55*(1.-smoothstep(12.,60.,l));gl_FragColor=vec4(luft(c,wP),1.);${ENDE}}`})));
  }
  const v = D.stahl_v, i = D.stahl_i, f = new Float32Array(v.daten.buffer, v.daten.byteOffset, v.n * 5), dv = new DataView(v.daten.buffer, v.daten.byteOffset, v.n * 20), P = new Float32Array(v.n * 3), N = new Float32Array(v.n * 3), C = new Float32Array(v.n * 3), M = new Float32Array(v.n);
  for (let q = 0; q < v.n; q++) { for (let c = 0; c < 3; c++) { P[3 * q + c] = f[5 * q + c]; N[3 * q + c] = dv.getInt8(q * 20 + 12 + c) / 127; C[3 * q + c] = dv.getUint8(q * 20 + 16 + c) / 255; } M[q] = dv.getUint8(q * 20 + 19) / 255; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('met', new THREE.BufferAttribute(M, 1)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(i.daten.buffer, i.daten.byteOffset, i.n).slice(), 1));
  const m = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .5, metalness: .4}); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float met;varying float vM;varying vec3 wq;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=met;wq=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vM;varying vec3 wq;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM*.8;').replace('#include <roughnessmap_fragment>', 'float rr=fract(sin(dot(floor(wq*60.),vec3(12.9,78.2,37.7)))*43758.5);float roughnessFactor=.52+.1*rr;diffuseColor.rgb*=.9+.16*rr;'); };
  const st = new THREE.Mesh(g, m); st.castShadow = st.receiveShadow = true; gr.add(st); scene.add(gr); return gr;
}
