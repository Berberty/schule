// Der Bergsee: Himmel, ferne Berge (Rundbild auf grober Form), nahes Ufer, Wasser, Bäume, Gras.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {U, LUFT, HIMMEL, SCHATTEN, SONNE, FELD} from './licht.js';
const u = (...n) => Object.fromEntries(n.map(k => [k, U[k]])), SO = `vec3(${SONNE.map(x => x.toFixed(3))})`, SCH = ['schS', 'schD', 'mS', 'mD', 'sAn'];
export function himmel(scene) {
  const m = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: u('sun', 'himmel', 'ferne'), vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;${LUFT}${HIMMEL}void main(){vec3 n=normalize(d);vec3 c=himmelbild(n);float m=dot(n,sun);c+=vec3(1.,.93,.82)*(14.*smoothstep(.99995,.99998,m)+.5*pow(max(m,0.),700.)+.12*pow(max(m,0.),50.));gl_FragColor=vec4(aus(c)+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.011,1.);}`});
  const o = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), m); o.frustumCulled = false; o.renderOrder = -10; scene.add(o); return o;
}
export function ferne(scene, k) {          // Tiefenbild: Entfernung je Richtung vom Punkt AUGE aus
  const {nu, ns} = k, e0 = k.lo[0], e1 = k.hi[0], q = new Uint16Array(k.daten.buffer, k.daten.byteOffset, nu * ns), P = new Float32Array((nu + 1) * ns * 3), I = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j < ns; j++) { const a = i / nu * 2 * Math.PI, e = (e0 + (e1 - e0) * j / (ns - 1)) * Math.PI / 180, w = q[(i % nu) * ns + j], d = w ? 65535 * 60 / w : 0, o = 3 * (i * ns + j); P[o] = 10 + Math.cos(e) * Math.cos(a) * d; P[o + 1] = 30 + Math.sin(e) * d; P[o + 2] = 5 + Math.cos(e) * Math.sin(a) * d; }
  const da = (i, j) => q[(i % nu) * ns + j] > 0; for (let i = 0; i < nu; i++) for (let j = 0; j < ns - 1; j++) if (da(i, j) && da(i + 1, j) && da(i, j + 1) && da(i + 1, j + 1)) { const a = i * ns + j, c = a + ns; I.push(a, a + 1, c + 1, a, c + 1, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1));
  const m = new THREE.ShaderMaterial({side: THREE.DoubleSide, transparent: true, depthWrite: true, uniforms: u('sun', 'ferne', 'himmel'), vertexShader: 'varying vec3 wP;void main(){wP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 wP;${LUFT}${HIMMEL}void main(){vec3 d=normalize(wP-AUGE);vec2 q=vec2(atan(d.z,d.x)*.15915494,(36.-degrees(asin(clamp(d.y,-1.,1.))))/48.);vec2 a=dFdx(q),b=dFdy(q);a.x-=floor(a.x+.5);b.x-=floor(b.x+.5);vec4 c=textureGrad(ferne,q,a*.8,b*.8);if(c.a<.04)discard;
      // Wo das Rundbild stark gestreckt wird (Kamera weit weg von AUGE), Kronen aus der eigenen Blickrichtung nehmen, Helligkeit von der richtigen Stelle
      vec2 gr=vec2(textureSize(ferne,0)),A=a*gr,B=b*gr;float E=dot(A,A)+dot(B,B),D=abs(A.x*B.y-A.y*B.x),k=smoothstep(2.,4.5,(E+sqrt(max(E*E-4.*D*D,0.)))/max(2.*D,1e-6));
      if(k>0.){vec3 e=normalize(wP-cameraPosition);vec2 h=vec2(atan(e.z,e.x)*.15915494,(36.-degrees(asin(clamp(e.y,-1.,1.))))/48.);vec3 g=textureLod(ferne,h,.5).rgb;g=textureLod(ferne,q,5.).rgb*clamp(g/max(textureLod(ferne,h,5.).rgb,vec3(.02)),.4,1.9);k*=smoothstep(0.,.03,g.g-max(g.r,g.b));c.rgb=mix(c.rgb,g,k);}
      gl_FragColor=vec4(aus(pow(c.rgb,vec3(2.2))),c.a);}`});
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -5; scene.add(o); return o;
}
export function boden(scene, k, weg) {      // weg: Punkte der Bahn; weit weg von ihr genügt das halbe Raster
  const {nu, ns} = k, h = new Int16Array(k.daten.buffer, k.daten.byteOffset, nu * ns), [X0, X1, Z0, Z1] = FELD, dx = (X1 - X0) / (nu - 1), P = new Float32Array(nu * ns * 3), N = new Float32Array(nu * ns * 3), H = (i, j) => h[Math.max(0, Math.min(nu - 1, i)) * ns + Math.max(0, Math.min(ns - 1, j))] / 100;
  for (let i = 0; i < nu; i++) for (let j = 0; j < ns; j++) { const o = 3 * (i * ns + j); P[o] = X0 + i * dx; P[o + 1] = H(i, j); P[o + 2] = Z0 + j * dx; const a = (H(i - 1, j) - H(i + 1, j)) / (2 * dx), b = (H(i, j - 1) - H(i, j + 1)) / (2 * dx), l = Math.hypot(a, 1, b); N[o] = a / l; N[o + 1] = 1 / l; N[o + 2] = b / l; }
  const pos = new THREE.BufferAttribute(P, 3), nor = new THREE.BufferAttribute(N, 3), gr = new THREE.Group();
  const hoehe = (x, z) => { const a = Math.max(0, Math.min(nu - 1.001, (x - X0) / dx)), b = Math.max(0, Math.min(ns - 1.001, (z - Z0) / dx)), i = a | 0, j = b | 0, s = a - i, t = b - j; return (H(i, j) * (1 - s) + H(i + 1, j) * s) * (1 - t) + (H(i, j + 1) * (1 - s) + H(i + 1, j + 1) * s) * t; };
  { const D = new Uint16Array(nu * ns); for (let i = 0; i < nu; i++) for (let j = 0; j < ns; j++) D[j * nu + i] = THREE.DataUtils.toHalfFloat(H(i, j)); const t = new THREE.DataTexture(D, nu, ns, THREE.RedFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U.tiefe.value = t; }
  const mat = new THREE.ShaderMaterial({uniforms: u('sun', 't', 'fein', 'wellen', 'licht', ...SCH), vertexShader: 'varying vec3 wP,wN;void main(){wP=position;wN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 wP,wN;uniform sampler2D fein,wellen,licht;uniform float t;${LUFT}${SCHATTEN}
     void main(){vec3 n=normalize(wN);float l=length(wP-cameraPosition);vec3 v=(wP-cameraPosition)/l;vec2 p=wP.xz,sc=vec2(0.);
      if(wP.y<0.){sc=(texture2D(wellen,p*.11+vec2(t*.03,-t*.05)).rg+texture2D(wellen,p*.043-t*.02).gr-1.)*min(-wP.y,2.)*.5;p+=sc;}
      vec3 L=texture2D(licht,(p-vec2(${X0}.,${Z0}.))/vec2(${X1 - X0}.,${Z1 - Z0}.)).rgb;
      float nah=1.-smoothstep(18.,110.,l),fern=smoothstep(60.,400.,l);
      float g0=texture2D(fein,p*.0061).b,g1=texture2D(fein,p*.031+.4).b,g2=texture2D(fein,p*.17).b,g3=texture2D(fein,p*.71).b,g4=texture2D(fein,p*2.3).b;
      float ge=texture2D(fein,p*.93).r,k1=texture2D(fein,p*.27).g,k2=texture2D(fein,p*.62+.3).g,k3=texture2D(fein,p*1.9).g;
      // Wiese: sattes und trockenes Gras, Klee, hellere Halme
      vec3 wi=mix(vec3(.050,.074,.024),vec3(.128,.124,.052),smoothstep(.36,.70,g0*.55+g1*.45));wi=mix(wi,vec3(.036,.062,.021),smoothstep(.54,.70,g1*.5+g2*.5)*.7);wi*=.55+.9*mix(g2,g3,.5);wi*=mix(1.,.45+1.1*mix(g4,ge,.4),nah);
      // Waldboden: Nadeln, Moos, Farn
      vec3 wa=mix(vec3(.070,.050,.030),vec3(.040,.062,.018),smoothstep(.42,.62,g1*.4+g2*.6))*(.6+.8*g3);wa*=mix(1.,.5+ge,nah*.8);
      // Kies am Weg und am Ufer
      vec3 ki=mix(vec3(.20,.18,.15),vec3(.30,.285,.25),k1)*(.42+1.05*mix(mix(k2,k3,.45*nah),k1,.3));
      float uf=wP.y+(g2-.5)*.7+(g1-.5)*.6;float str=1.-smoothstep(.55,1.02,uf),halme=smoothstep(.45,.9,wP.y);
      vec3 c=mix(wi,wa,smoothstep(.56,.86,L.b+(g2-.5)*.25));float w=1.-smoothstep(.12,.42,L.b+(g2-.5)*.18+(g3-.5)*.12);c=mix(c,ki*vec3(.92,.88,.80),w);c=mix(c,ki,str);
      c*=mix(1.,.52,(1.-smoothstep(.02,.24,wP.y+(k1-.5)*.16))*step(0.,wP.y));
      float nb=mix(1.,.82+.36*g3,nah);
      float s=L.r*schatten(vec3(p.x,wP.y,p.y),n),hd=max(dot(n,sun),0.);
      // Halme lassen Licht durch: gegen die Sonne heller
      float gl=(1.-str)*(1.-w)*pow(max(dot(v,sun),0.),4.)*.5;
      vec3 li=${SO}*s*(hd*nb+gl)+vec3(.150,.205,.290)*(.25+.75*L.g)*1.05+vec3(.05,.055,.03)*L.g;c*=li;
      if(wP.y<0.){float tief=-wP.y,weg=tief*(1.+1./max(.30,-v.y*.75+.42));float a=texture2D(wellen,p*.19+vec2(.03*t,-.05*t)).r-.5,b=texture2D(wellen,p*.25+vec2(-.04*t,.02*t)).g-.5,ks=1.-min(1.,abs(a+b)*6.5);c*=1.+ks*ks*1.2*smoothstep(0.,.4,tief)*exp(-tief*.45);
       c=c*exp(-weg*vec3(.40,.075,.10))+vec3(.006,.050,.062)*(1.-exp(-weg*.17))*(.4+.6*s);}
      gl_FragColor=vec4(aus(luft(c,wP)),1.);}`});
  const K = 12; for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) { const i0 = Math.floor(a * (nu - 1) / K), i1 = Math.floor((a + 1) * (nu - 1) / K), j0 = Math.floor(b * (ns - 1) / K), j1 = Math.floor((b + 1) * (ns - 1) / K), A = []; const bs = new THREE.Box3(), v = new THREE.Vector3(); let tief = true;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const c = i * ns + j; bs.expandByPoint(v.fromBufferAttribute(pos, c)); if (P[3 * c + 1] > -5) tief = false; } if (tief) continue;
    const e = weg.some(p => Math.max(bs.min.x - p[0], p[0] - bs.max.x, bs.min.z - p[2], p[2] - bs.max.z) < 45) ? 1 : 2; for (let i = i0; i < i1; i += e) for (let j = j0; j < j1; j += e) { const a = Math.min(i1, i + e) * ns, q = Math.min(j1, j + e), c = i * ns; A.push(c + j, c + q, a + q, c + j, a + q, a + j); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', pos); g.setAttribute('normal', nor); g.setIndex(new THREE.BufferAttribute(new Uint32Array(A), 1)); g.boundingSphere = bs.getBoundingSphere(new THREE.Sphere()); const o = new THREE.Mesh(g, mat); o.renderOrder = 2; gr.add(o); }
  scene.add(gr); return {gr, hoehe, mat};
}
export function wasser(scene) {
  const R = [0]; for (let r = 40; r < 26000; r *= 1.16) R.push(r); const W = 96, P = [], I = []; R.forEach((r, i) => { for (let k = 0; k <= W; k++) { const a = k / W * 2 * Math.PI; P.push(120 + Math.cos(a) * r, 0, Math.sin(a) * r); if (i < R.length - 1 && k < W) { const q = i * (W + 1) + k; I.push(q, q + W + 2, q + W + 1, q, q + 1, q + W + 2); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
  const m = new THREE.ShaderMaterial({side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: u('sun', 't', 'wellen', 'tiefe', 'himmel', 'ferne', 'licht', 'spiegel', 'spM', 'spAn', ...SCH), vertexShader: 'varying vec3 wP;void main(){wP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 wP;uniform float t,spAn;uniform sampler2D wellen,tiefe,licht,spiegel;uniform mat4 spM;${LUFT}${HIMMEL}${SCHATTEN}
     void main(){vec2 p=wP.xz;float l=length(wP-cameraPosition);vec3 v=(wP-cameraPosition)/l;vec2 q=(p-vec2(${FELD[0]}.,${FELD[2]}.))/vec2(${FELD[1] - FELD[0]}.,${FELD[3] - FELD[2]}.);float T=20.;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)T=-texture2D(tiefe,q).r;if(T<-.25)discard;
      float w1=smoothstep(900.,60.,l),w2=smoothstep(260.,15.,l),w3=smoothstep(60.,6.,l);
      vec2 s=(texture2D(wellen,p*.0125+vec2(t*.006,-t*.004)).rg-.5)*.13+(texture2D(wellen,p.yx*.047+vec2(-t*.014,t*.010)).gr-.5)*.15*w1+(texture2D(wellen,p*.16+vec2(t*.03,t*.035)).rg-.5)*.17*w2+(texture2D(wellen,p*.61+vec2(-t*.09,t*.07)).rg-.5)*.13*w3;
      float bo=texture2D(wellen,p*.0021+t*.0011).b;s*=.45+1.0*bo;s*=mix(1.,.55,smoothstep(1.2,.1,T));vec3 n=normalize(vec3(-s.x,1.,-s.y)),r=reflect(v,n);r.y=abs(r.y)+.004;
      float F=.02+.98*pow(1.-max(dot(-v,n),0.),5.);F*=1.-.35*smoothstep(100.,1500.,l);
      vec3 rf=himmelbild(normalize(r));vec4 fb=fernbild(normalize(wP+r*1400.-AUGE),2.+2.*smoothstep(50.,800.,l));rf=mix(rf,fb.rgb,fb.a);
      if(spAn>.5){vec4 sp=spM*vec4(wP,1.);vec2 e=sp.xy/sp.w+s*vec2(.9,1.6)*min(1.,40./l+.25);vec4 b=texture2D(spiegel,e);rf=mix(rf,pow(b.rgb,vec3(2.2)),b.a);}
      float so=schatten(wP,vec3(0.,1.,0.))*(T<19.?texture2D(licht,q).r:1.);float gl=(pow(max(dot(r,sun),0.),520.)*26.+pow(max(dot(r,sun),0.),70.)*.25)*so;
      vec3 tiefb=vec3(.0065,.036,.048)*(.55+.45*so)*1.35;float tr=1.-exp(-max(T,0.)*.55);
      float saum=smoothstep(.10,.015,T+(texture2D(wellen,p*.33+vec2(t*.05,0.)).b-.5)*.10)*smoothstep(-.10,.0,T);
      vec3 co=rf*F+vec3(1.,.93,.80)*gl*F*3.;float al=mix(F,1.,tr);co+=tiefb*(1.-F)*tr;co=mix(co,vec3(.55,.58,.58)*(.35+.65*so),saum*.35);al=mix(al,1.,saum*.35);
      float si=smoothstep(-.06,.03,T);al*=si;co*=si;vec3 lu=luft(vec3(0.),wP),te=luft(vec3(1.),wP)-lu;co=co*te+lu*al;
      // Farbe wird vor dem Mischen umgerechnet: gemischt wird im Bildraum
      gl_FragColor=vec4(aus(co/max(al,.001))*al,al);}`});
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 6; scene.add(o); return o;
}
// ---- Bäume aus Zweigkarten, Licht je Baum vorberechnet ----
export function baeume(scene, D, bild) {
  const k = D.orte, n = k.n, B = new DataView(k.daten.buffer, k.daten.byteOffset, n * 16), gr = new THREE.Group();
  const mat = new THREE.ShaderMaterial({side: THREE.DoubleSide, alphaToCoverage: true, uniforms: {map: {value: bild}, ...u('sun', 't', 'wind')},
    vertexShader: `attribute vec4 iO,iL;attribute vec2 iT;attribute float ao,st;varying vec2 vu;varying vec3 wP,wN;varying float A,S,H,St,To;uniform float t,wind;
     void main(){vu=uv;A=ao;St=st;To=iT.y;float c=cos(iT.x),s=sin(iT.x);vec3 p=position;float w=wind*(1.-st),ph=iO.x*.7+iO.z*.9;p.x+=w*(sin(t*1.3+ph+p.y*3.)*.006*p.y*p.y+sin(t*3.7+ph*3.+p.z*40.)*.0016);p.z+=w*sin(t*1.1+ph*1.7+p.x*30.)*.004*p.y;
      p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)*iO.w;wN=vec3(normal.x*c+normal.z*s,normal.y,-normal.x*s+normal.z*c);wP=p+iO.xyz;float h=position.y;S=h<.5?mix(iL.x,iL.y,h*2.):mix(iL.y,iL.z,h*2.-1.);H=iL.w;gl_Position=projectionMatrix*viewMatrix*vec4(wP,1.);}`,
    fragmentShader: `varying vec2 vu;varying vec3 wP,wN;varying float A,S,H,St,To;uniform sampler2D map;${LUFT}
     void main(){vec4 q=texture2D(map,vu);vec3 c=q.rgb;float a=q.a;if(St>.5){c=vec3(.13,.105,.08);a=1.;}else{vec2 e=vu*vec2(2048.,1024.);vec2 dx=dFdx(e),dy=dFdy(e);float mip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));a*=1.+mip*.24;a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);}
      if(a<.06)discard;float gr=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(gr),.16)*mix(vec3(.74,.86,.80),vec3(1.10,1.0,.90),To);vec3 n=normalize(wN),v=normalize(wP-cameraPosition);float d=dot(n,sun);
      float di=clamp((d+.35)/1.35,0.,1.),tr=pow(max(dot(v,sun),0.),3.)*.55*(1.-St)+max(-d,0.)*.22*(1.-St);
      vec3 li=${SO}*1.12*S*(di*(.25+.75*A)+tr*A)+mix(vec3(.10,.115,.085),vec3(.185,.245,.33),n.y*.5+.5)*(.25+.75*H)*A*1.1;gl_FragColor=vec4(aus(luft(c*li,wP)),a);}`});
  const cache = {}, hol = (g, s) => cache[g + '_' + s] ||= (() => {
    const nm = ['fichte0', 'fichte1', 'laub0', 'laub1', 'strauch0', 'strauch1'][g] + '_' + s, v = D[nm + '_v'], i = D[nm + '_i'], P = new Float32Array(v.n * 3), N = new Float32Array(v.n * 3), T = new Float32Array(v.n * 2), A = new Float32Array(v.n), S = new Float32Array(v.n), dv = new DataView(v.daten.buffer, v.daten.byteOffset, v.n * 16);
    for (let q = 0; q < v.n; q++) { const o = q * 16; for (let c = 0; c < 3; c++) { P[3 * q + c] = dv.getInt16(o + 2 * c, true) / 20000; N[3 * q + c] = dv.getInt8(o + 8 + c) / 127; } A[q] = dv.getUint16(o + 6, true) / 65535; S[q] = dv.getInt8(o + 11) / 127; T[2 * q] = dv.getUint16(o + 12, true) / 65535; T[2 * q + 1] = dv.getUint16(o + 14, true) / 65535; }
    const G = {position: [P, 3], normal: [N, 3], uv: [T, 2], ao: [A, 1], st: [S, 1]}; return {index: new THREE.BufferAttribute(new Uint32Array(i.daten.buffer, i.daten.byteOffset, i.n).slice(), 1), at: Object.fromEntries(Object.entries(G).map(([a, b]) => [a, new THREE.BufferAttribute(...b)]))}; })();
  const stufen = [], orte = [];
  for (const [g, s, a, m] of k.gruppen) {
    const fach = {};
    for (let i = a; i < a + m; i++) { const o = i * 16, p = [0, 1, 2].map(c => k.lo[c] + (k.hi[c] - k.lo[c]) * B.getUint16(o + 2 * c, true) / 65535), w = s ? 95 : 48, key = Math.round(p[0] / w) + '_' + Math.round(p[2] / w); (fach[key] ||= []).push([...p, B.getUint16(o + 8, true) / 2000, B.getUint16(o + 6, true) / 65535 * 6.2832, B.getUint8(o + 10) / 255, ...[0, 1, 2, 3].map(c => B.getUint8(o + 12 + c) / 255)]); if (!s) orte.push([...p, B.getUint16(o + 8, true) / 2000]); }
    for (const L of Object.values(fach)) {
      const O = new Float32Array(L.length * 4), T = new Float32Array(L.length * 2), Li = new Float32Array(L.length * 4), bx = new THREE.Box3(), st = [];
      L.forEach((x, i) => { O.set(x.slice(0, 4), i * 4); T[2 * i] = x[4]; T[2 * i + 1] = x[5]; Li.set(x.slice(6), i * 4); bx.expandByPoint(new THREE.Vector3(x[0] - 5, x[1] - 1, x[2] - 5)); bx.expandByPoint(new THREE.Vector3(x[0] + 5, x[1] + x[3], x[2] + 5)); });
      const aO = new THREE.InstancedBufferAttribute(O, 4), aT = new THREE.InstancedBufferAttribute(T, 2), aL = new THREE.InstancedBufferAttribute(Li, 4), ku = bx.getBoundingSphere(new THREE.Sphere());
      for (let e = s; e < 3; e++) { const b = hol(g, e), q = new THREE.InstancedBufferGeometry(); q.index = b.index; for (const nm in b.at) q.setAttribute(nm, b.at[nm]); q.setAttribute('iO', aO); q.setAttribute('iT', aT); q.setAttribute('iL', aL); q.instanceCount = L.length; q.boundingSphere = ku; const m = new THREE.Mesh(q, mat); m.renderOrder = 1; m.visible = e === s; gr.add(m); st[e] = m; }
      stufen.push({bx, s, st});
    }
  }
  const waehle = (cam, k = 1) => { const f = k * Math.min(1.6, 38 / cam.fov + .35); for (const c of stufen) { const d = c.bx.distanceToPoint(cam.position), e = Math.max(c.s, d < 30 * f ? 0 : d < 125 * f ? 1 : 2); for (let q = c.s; q < 3; q++) c.st[q].visible = q === e; } };
  scene.add(gr); return {gruppe: gr, mat, waehle, orte};
}

// ---- Gras und Blumen dicht an der niedrigen Bahn: nur dort, wo man im Vorbeifahren hinsieht ----
export function gras(scene, sz, land, klein) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d'); let sd = 11; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  for (let b = 0; b < 2; b++) for (let i = 0; i < 90; i++) { const x0 = b * 256 + 30 + R() * 196, h = 90 + R() * 150, w = (R() - .5) * 90, g = 70 + R() * 70, d = R() < .3; x.strokeStyle = d ? `rgb(${g + 40},${g + 34},${g * .5})` : `rgb(${g * .66},${g * .88},${g * .36})`; x.lineWidth = 2.2 + R() * 2.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(x0, 256); x.quadraticCurveTo(x0 + w * .2, 256 - h * .6, x0 + w, 256 - h); x.stroke(); if (b && i % 9 === 0) { x.fillStyle = ['#e9e4d2', '#d9c24a', '#b98fd0'][i % 3]; for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(x0 + w + Math.cos(k * 1.05) * 5, 256 - h + Math.sin(k * 1.05) * 5, 3.6, 0, 7); x.fill(); } } }
  const tex = new THREE.CanvasTexture(cv); tex.flipY = true; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const P = [], N = [], T = [], I = []; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3, c = Math.cos(a) * .5, s = Math.sin(a) * .5, z = P.length / 3; P.push(-c, 0, -s, c, 0, s, c, 1, s, -c, 1, -s); T.push(0, 0, 1, 0, 1, 1, 0, 1); I.push(z, z + 1, z + 2, z, z + 2, z + 3); }
  const O = [], W = sz.B.tropfen, L = []; for (let s = 0; s < W.L; s += .6) { const q = W.bei(s); if (q.p[1] - land.hoehe(q.p[0], q.p[2]) < 8 && q.u[1] > .5) L.push(q); }
  const zahl = klein ? 7000 : 24000; for (let i = 0; i < zahl; i++) { const q = L[R() * L.length | 0], w = R() * 6.283, d = 1.3 + 9.5 * Math.pow(R(), 1.3), a = q.p[0] + Math.cos(w) * d, b = q.p[2] + Math.sin(w) * d, h = land.hoehe(a, b); if (h < 1.05) continue; O.push([a, h - .03, b, .15 + .38 * R() * R() + .10 * R(), R() * 6.28, R() < .16 ? .5 : 0]); }
  const fach = {}; for (const o of O) (fach[Math.round(o[0] / 40) + '_' + Math.round(o[2] / 40)] ||= []).push(o); const gr = new THREE.Group();
  const m = new THREE.ShaderMaterial({side: THREE.DoubleSide, alphaToCoverage: true, uniforms: {map: {value: tex}, ...u('sun', 't', 'licht', ...SCH)}, vertexShader: `attribute vec4 iO;attribute vec2 iT;varying vec2 vu;varying vec3 wP;varying float al;uniform float t;void main(){vu=vec2((uv.x+iT.y*2.)*.5,uv.y);float c=cos(iT.x),s=sin(iT.x);vec3 p=position*vec3(iO.w*1.5,iO.w,iO.w*1.5);p.x+=uv.y*uv.y*iO.w*.16*sin(t*1.9+iO.x*.6+iO.z*.4);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);wP=p+iO.xyz;float ab=distance(iO.xyz,cameraPosition);al=(1.-smoothstep(40.,75.,ab))*(1.-smoothstep(.22,.55,(cameraPosition.y-iO.y)/ab)*smoothstep(4.,9.,ab));gl_Position=projectionMatrix*viewMatrix*vec4(wP,1.);}`,
    fragmentShader: `varying vec2 vu;varying vec3 wP;varying float al;uniform sampler2D map,licht;${LUFT}${SCHATTEN}void main(){vec4 q=texture2D(map,vu);float a=clamp((q.a-.4)/max(fwidth(q.a),.001)+.5,0.,1.)*al;if(a<.08)discard;vec3 L=texture2D(licht,(wP.xz-vec2(${FELD[0]}.,${FELD[2]}.))/vec2(${FELD[1] - FELD[0]}.,${FELD[3] - FELD[2]}.)).rgb;if(L.b<.3)discard;float s=L.r*schatten(wP,vec3(0.,1.,0.));vec3 v=normalize(wP-cameraPosition);vec3 li=${SO}*s*(.62+.5*pow(max(dot(v,sun),0.),3.))+vec3(.15,.205,.29)*(.3+.7*L.g);gl_FragColor=vec4(aus(luft(q.rgb*li*(.50+.62*vu.y),wP)),a);}`});
  for (const F of Object.values(fach)) { const g = new THREE.InstancedBufferGeometry(), A = new Float32Array(F.length * 4), B = new Float32Array(F.length * 2), bx = new THREE.Box3(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); F.forEach((o, i) => { A.set(o.slice(0, 4), 4 * i); B.set(o.slice(4), 2 * i); bx.expandByPoint(new THREE.Vector3(...o)); }); g.setAttribute('iO', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iT', new THREE.InstancedBufferAttribute(B, 2)); g.instanceCount = F.length; bx.expandByScalar(1); g.boundingSphere = bx.getBoundingSphere(new THREE.Sphere()); const o = new THREE.Mesh(g, m); o.renderOrder = 3; o.userData.k = g.boundingSphere; gr.add(o); }
  scene.add(gr); return {gr, waehle(cam) { for (const o of gr.children) o.visible = o.userData.k.center.distanceTo(cam.position) - o.userData.k.radius < 75; }};
}
