// Landschaft: übernommen aus physik/falke (gleiche Bilddaten aus falkenflug/daten/), angepasst für schnellen Tiefflug:
// Entfernung im Alphakanal (für Bewegungsunschärfe und weiche Wolkenfetzen), Schatten des Jets, Baumstufen für lange Bahnen.
import * as T from 'three';
const mi = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const SONNE = new T.Vector3(.46, .79, .41).normalize(), SONNENFARBE = new T.Color(1, .93, .80).multiplyScalar(3.05), HIMMELSFARBE = new T.Color(.342, .475, .703);
export const FELD = {kern: {n: 1024, k: 2048, x: -700, z: -1300}, nah: {n: 512, k: 8192, x: -4096, z: -4696}, fern: {n: 512, k: 65536, x: -32768, z: -32768}};
export async function ladeHoehe(url, f) {
  const b = await createImageBitmap(await (await fetch(url)).blob(), {colorSpaceConversion: 'none', premultiplyAlpha: 'none'}), c = document.createElement('canvas'); c.width = c.height = f.n; const g = c.getContext('2d', {willReadFrequently: true}); g.drawImage(b, 0, 0); const d = g.getImageData(0, 0, f.n, f.n).data, H = new Float32Array(f.n * f.n); for (let i = 0; i < H.length; i++) H[i] = (d[4 * i] * 256 + d[4 * i + 1]) / 10 - 20; f.H = H;
  f.h = (x, z) => { const s = f.n / f.k, u = Math.max(0, Math.min(f.n - 1.001, (x - f.x) * s - .5)), v = Math.max(0, Math.min(f.n - 1.001, (z - f.z) * s - .5)), i = u | 0, j = v | 0, a = u - i, b = v - j, q = j * f.n + i; return (H[q] * (1 - a) + H[q + 1] * a) * (1 - b) + (H[q + f.n] * (1 - a) + H[q + f.n + 1] * a) * b; }; return f; }
export const DUNST = `
uniform vec3 sonne;
vec3 dunst(vec3 c,vec3 p,vec3 auge){vec3 d=p-auge;float s=max(length(d),.01);d/=s;float hm=max(.5*(p.y+auge.y),0.);vec3 b=vec3(5.8e-6,13.5e-6,33.1e-6)*exp(-hm/8000.)+1.7e-5*exp(-hm/1300.);vec3 t=exp(-b*s);float m=max(dot(d,sonne),0.);
 vec3 q=mix(vec3(.60,.80,1.08),vec3(1.15,1.08,.98),pow(m,6.)*.55)*.86;c=c*t+q*(1.-t);return c.x<1e3&&c.y<1e3&&c.z<1e3?c:q;}`;
export const SCHATTEN = {jetO: {value: new T.Vector3(0, -1e5, 0)}, jetM: {value: new T.Matrix3()}, scharf: {value: 1}};
const KOPF = `precision highp float;varying vec3 wP;`;
const JETSCHATTEN = `
uniform vec3 jetO;uniform mat3 jetM;
float jetschatten(vec3 p){vec3 d=jetO-p;float k=dot(d,sonne);if(k<0.||dot(d,d)-k*k>90.)return 1.;vec3 q=jetM*(p-jetO),s=jetM*sonne;float w=.35+k*.0047;
 vec3 a=q-s*(q.y/(abs(s.y)<.06?.06*sign(s.y+1e-4):s.y));float x=abs(a.x),z=a.z;float ein=smoothstep(-w,w,min(min(z+1.6-(x-.9)*.87,2.95-.1*x-z),4.9-x)),st=smoothstep(-w,w,min(min((z+4.6)*.42+.55-x*1.,2.9-z),1.7-x));float hl=smoothstep(-w,w,min(min(z-3.7-(x-.9)*.8,5.7+.1*x-z),2.8-x));float fl=max(max(ein,st),hl);
 vec3 b=q-s*(q.x/(abs(s.x)<.06?.06*sign(s.x+1e-4):s.x));float ru=smoothstep(-w,w,min(min(.9-abs(b.y+.05),b.z+6.8),5.9-b.z));vec3 c=q-s*(dot(q.xy,s.xy)/max(dot(s.xy,s.xy),1e-3));float r2=smoothstep(.75+w,.75-w,length(c.xy))*smoothstep(-7.4-w,-6.4+w,c.z)*smoothstep(6.+w,6.-w,c.z);
 return 1.-.86*max(fl,max(r2,ru*smoothstep(.0,.3,abs(s.x))));}`;
function gelaende(xs, zs, f, unten, weg) {
  const nx = xs.length, nz = zs.length, P = new Float32Array(nx * nz * 3), I = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = 3 * (j * nx + i); P[k] = xs[i]; P[k + 1] = f(xs[i], zs[j]) - unten(xs[i], zs[j]); P[k + 2] = zs[j]; }
  const y = i => P[3 * i + 1]; for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; if (weg(xs[i], zs[j], xs[i + 1], zs[j + 1])) continue; if (Math.max(y(a), y(b), y(c), y(d)) < -1.5) continue; if (Math.abs(y(a) - y(d)) < Math.abs(y(b) - y(c))) I.push(a, c, d, a, d, b); else I.push(a, c, b, b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setIndex(nx * nz > 65535 ? new T.Uint32BufferAttribute(I, 1) : I); g.computeVertexNormals(); return g; }
const reihe = (a, b, d) => { const r = []; let x = a; while (x < b - 1e-6) { r.push(x); x += d(x); } r.push(b); return r; };
export async function baueLandschaft(rend, bahn, o = {}) {
  const D = o.daten ?? 'daten/', L = new T.TextureLoader(), klein = o.klein, an = Math.min(8, rend.capabilities.getMaxAnisotropy());
  const lade = (n, opt = {}) => L.loadAsync(D + n).then(t => { t.colorSpace = T.NoColorSpace; t.anisotropy = an; Object.assign(t, opt); if (klein && t.image.width > 2600 && n !== 'himmel.webp') { const c = document.createElement('canvas'); c.width = 2048; c.height = Math.round(t.image.height * 2048 / t.image.width); c.getContext('2d').drawImage(t.image, 0, 0, c.width, c.height); t.image = c; } return t; });
  const [, , , lk, ln, lf, zw, fein, hi, lw, fs] = await Promise.all([ladeHoehe(D + 'h_kern.webp', FELD.kern), ladeHoehe(D + 'h_nah.webp', FELD.nah), ladeHoehe(D + 'h_fern.webp', FELD.fern), lade('lb_kern.webp'), lade('lb_nah.webp'), lade('lb_fern.webp'), lade('zweige.webp'), lade('fein.webp', {wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping}), lade('himmel.webp', {wrapS: T.RepeatWrapping, anisotropy: 1, minFilter: T.LinearFilter, generateMipmaps: false}), lade('lb_wand.webp', {wrapS: T.MirroredRepeatWrapping, wrapT: T.ClampToEdgeWrapping}), lade('fels.webp', {wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping})]); o.melde?.(.6);
  const S = new T.Scene(), U = {sonne: {value: SONNE}, fein: {value: fein}, uhr: {value: 0}, ...SCHATTEN, lk: {value: lk}, ln: {value: ln}, lf: {value: lf}, lw: {value: lw}, fels: {value: fs}, himmel: {value: hi}, spiegel: {value: null}};
  const K = FELD.kern, N = FELD.nah, F = FELD.fern, inK = (x, z, r) => x > K.x + r && x < K.x + K.k - r && z > K.z + r && z < K.z + K.k - r, inN = (x, z, r) => x > N.x + r && x < N.x + N.k - r && z > N.z + r && z < N.z + N.k - r;
  const hoehe = (x, z) => inK(x, z, 2) ? K.h(x, z) : inN(x, z, 60) ? N.h(x, z) : F.h(x, z);
  // --- Boden
  const bodenstoff = new T.ShaderMaterial({uniforms: U, vertexShader: KOPF + `varying vec3 vN;void main(){wP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`, fragmentShader: KOPF + `varying vec3 vN;uniform sampler2D fein,lk,ln,lf,lw,fels;` + DUNST + JETSCHATTEN + `
vec3 auf(vec3 c){return pow(c,vec3(2.2))/.80;}
void main(){vec2 k=(wP.xz-vec2(${K.x}.,${K.z}.))/${K.k}.,n=(wP.xz-vec2(${N.x}.,${N.z}.))/${N.k}.,f=(wP.xz-vec2(${F.x}.,${F.z}.))/${F.k}.;k.y=1.-k.y;n.y=1.-n.y;f.y=1.-f.y;
 vec3 ck=texture2D(lk,k).rgb,cn=texture2D(ln,n).rgb,cf=texture2D(lf,f).rgb;vec2 a=min(k,1.-k),b=min(n,1.-n);float wk=smoothstep(.004,.03,min(a.x,a.y)),wn=smoothstep(.005,.05,min(b.x,b.y));
 vec3 c=mix(auf(cf),auf(cn),wn);c=mix(c,auf(ck),wk);
 float s=distance(wP,cameraPosition);vec3 g=cross(dFdx(wP),dFdy(wP));g/=max(length(g),1e-12);if(g.y<0.)g=-g;
 float fl=smoothstep(.78,.60,g.y)*smoothstep(.55,.35,abs(c.g-c.b)/max(c.g,.02)),nah=1.-smoothstep(120.,900.,s);
 vec3 w=pow(abs(g),vec3(4.));w/=w.x+w.y+w.z+1e-6;
 float r1=dot(w,vec3(texture2D(fein,wP.zy/23.).g,texture2D(fein,wP.xz/23.).g,texture2D(fein,wP.xy/23.).g)),r2=dot(w,vec3(texture2D(fein,wP.zy/91.+.3).g,texture2D(fein,wP.xz/91.).g,texture2D(fein,wP.xy/91.+.3).g)),r3=dot(w,vec3(texture2D(fein,wP.zy/6.1).g,texture2D(fein,wP.xz/6.1).g,texture2D(fein,wP.xy/6.1).g));
 vec2 wu=vec2((wP.z+560.)/1280.,wP.y/680.);float ww=smoothstep(.62,.42,vN.y)*smoothstep(-.35,.05,vN.x)*wn*smoothstep(8.,40.,wP.y);
 vec3 gn=normalize(vN+1e-6);float zz=smoothstep(.40,.62,abs(gn.z)/(abs(gn.x)+abs(gn.z)+1e-5));vec2 ew=vec2(wP.x+wP.z*.3,wP.y),ez=wP.zy;vec2 dx=dFdx(ez),dy=dFdy(ez),ex=dFdx(ew),ey=dFdy(ew);
 vec3 cw=auf(textureGrad(lw,wu,dx/vec2(1280.,680.),dy/vec2(1280.,680.)).rgb);if(zz>.01)cw=mix(cw,auf(textureGrad(lw,vec2((ew.x+700.)/1280.,ew.y/680.),ex/vec2(1280.,680.),ey/vec2(1280.,680.)).rgb),zz);
 float f1=mix(textureGrad(fels,ez/41.,dx/41.,dy/41.).g,textureGrad(fels,ew/41.,ex/41.,ey/41.).g,zz),f2=mix(textureGrad(fels,ez/9.3+.4,dx/9.3,dy/9.3).g,textureGrad(fels,ew/9.3+.4,ex/9.3,ey/9.3).g,zz),f3=mix(textureGrad(fels,ez/167.+.2,dx/167.,dy/167.).g,textureGrad(fels,ew/167.+.2,ex/167.,ey/167.).g,zz);
 float fk=pow(f1,1.6)*2.*mix(1.,pow(f2,1.6)*2.,.6*(1.-smoothstep(20.,90.,s)))*mix(1.,pow(f3,1.6)*2.,.45);fk=mix(1.,fk,.92-.5*smoothstep(500.,1800.,s));
 float gr=texture2D(fein,wP.xz/9.).r*texture2D(fein,wP.xz/41.).r*4.;
 c*=mix(1.,mix(gr,1.,.35),(1.-fl)*nah);float fd=(r1*1.6+.10)*(r2*1.5+.16)*mix(1.,r3*1.5+.16,1.-smoothstep(60.,260.,s));c*=mix(1.,fd,fl*(1.-smoothstep(900.,3500.,s)));c*=mix(1.,fk,fl*(1.-ww)*(1.-smoothstep(1500.,4000.,s))*.8);c=mix(c,cw*fk,ww);
 {float fe=texture2D(fein,wP.xz/830.).g*.6+texture2D(fein,wP.xz/2900.+.37).g*.4,fk=texture2D(fein,vec2(wP.x+wP.z,wP.y*2.6)/1500.).g;c*=mix(1.,mix(.42,1.62,fe)*mix(1.,.5+fk,smoothstep(.9,.6,g.y)),smoothstep(1500.,5000.,s)*(1.-wn*.55)*(1.-wk)*step(1.,wP.y));}
 c*=mix(1.,jetschatten(wP),.80);gl_FragColor=vec4(dunst(c,wP,cameraPosition),1.+s);
}`});
  const q = klein ? 1.35 : 1, mx = bahn ? bahn.reduce((s, e) => s + e.x, 0) / bahn.length : 60;
  const kx = reihe(K.x + 2, K.x + K.k - 2, x => q * (x > -190 && x < 175 ? 2.2 : x > -330 && x < 260 ? 5 : 10)), kz = reihe(K.z + 2, K.z + K.k - 2, z => q * (z > -500 && z < 620 ? 3 : 7));
  const add = (g, m) => { const o = new T.Mesh(g, m); o.frustumCulled = false; o.matrixAutoUpdate = false; S.add(o); return o; };
  add(gelaende(kx, kz, (x, z) => K.h(x, z), () => 0, () => false), bodenstoff);
  const ns = N.k / (klein ? 220 : 300), nx = reihe(N.x + 8, N.x + N.k - 8, () => ns), nz = reihe(N.z + 8, N.z + N.k - 8, () => ns);
  add(gelaende(nx, nz, (x, z) => N.h(x, z), (x, z) => inK(x, z, -4) ? (N.h(x, z) > 0 ? 6 : 0) : 0, (x, z, X, Z) => inK(x, z, 34) && inK(X, Z, 34)), bodenstoff);
  const fx = reihe(F.x + 64, F.x + F.k - 64, () => F.k / 256); add(gelaende(fx, fx, (x, z) => F.h(x, z), (x, z) => inN(x, z, 0) ? 40 : 0, (x, z, X, Z) => inN(x, z, 300) && inN(X, Z, 300)), bodenstoff);
  // --- Himmel
  const HIM = `uniform sampler2D himmel;vec3 him(vec3 d){float el=asin(clamp(d.y,-1.,1.))/1.5707963,az=atan(d.x,-d.z)/6.2831853;vec3 c=pow(textureLod(himmel,vec2(az,clamp(el,.0006,.9995)),0.).rgb,vec3(2.6))*8.;return c;}`;
  const himmelstoff = new T.ShaderMaterial({uniforms: U, side: T.BackSide, depthWrite: false, depthTest: true, vertexShader: KOPF + `void main(){wP=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*1000.,1.);gl_Position=p.xyww;}`, fragmentShader: KOPF + HIM + `uniform vec3 sonne;
void main(){vec3 d=normalize(wP);vec3 c=him(d);vec3 q=mix(vec3(.60,.80,1.08),vec3(1.15,1.08,.98),pow(max(dot(d,sonne),0.),6.)*.55)*.86;c=mix(q,c,smoothstep(-.004,.05,d.y));float m=dot(d,sonne);c+=vec3(1.,.93,.82)*(40.*smoothstep(.99995,.99998,m)+.9*pow(max(m,0.),900.)+.25*pow(max(m,0.),60.));
 gl_FragColor=vec4(c,60000.);
}`}); himmelstoff.defines = {}; const him = add(new T.IcosahedronGeometry(1, 3), himmelstoff); him.renderOrder = 10;
  // --- See
  const wasser = new T.ShaderMaterial({uniforms: U, vertexShader: KOPF + `void main(){wP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`, fragmentShader: KOPF + `uniform sampler2D fein,lk,ln;uniform samplerCube spiegel;uniform float uhr;` + DUNST + JETSCHATTEN + `
float wl(vec2 p){return texture2D(fein,p).b;}
vec2 st(vec2 p,float e){return vec2(wl(p-vec2(e,0.))-wl(p+vec2(e,0.)),wl(p-vec2(0.,e))-wl(p+vec2(0.,e)));}
void main(){vec2 k=(wP.xz-vec2(${K.x}.,${K.z}.))/${K.k}.,n=(wP.xz-vec2(${N.x}.,${N.z}.))/${N.k}.;k.y=1.-k.y;n.y=1.-n.y;vec2 a=min(k,1.-k);vec3 c=pow(mix(texture2D(ln,n).rgb,texture2D(lk,k).rgb,smoothstep(.004,.03,min(a.x,a.y))),vec3(2.2))/.80;
 vec3 V=cameraPosition-wP;float s=length(V);V/=s;float t=uhr;
 vec2 g=st(wP.xz/17.+vec2(.021,.013)*t,.004)*1.0*exp(-s/900.)+st(wP.xz/5.3-vec2(.05,.03)*t,.006)*.75*exp(-s/260.)+st(wP.xz/73.+vec2(-.006,.009)*t,.004)*1.4;
 float boe=smoothstep(.36,.66,texture2D(fein,wP.xz/610.+vec2(.0011,.0007)*t).b*.6+texture2D(fein,wP.xz/1470.).b*.4);g*=mix(.35,1.25,boe);
 vec3 N=normalize(vec3(g.x*.55,1.,g.y*.55));float nv=max(dot(N,V),0.);float F=.02+.98*pow(1.-nv,5.);F*=mix(1.,.72,smoothstep(300.,3000.,s));
 vec3 R=reflect(-V,N);R.y=abs(R.y)+.01;vec3 r=textureLod(spiegel,vec3(-R.x,R.y,R.z),mix(.5,2.5,boe)).rgb;
 vec3 H=normalize(V+sonne);float nh=max(dot(N,H),0.),br=mix(.045,.075,boe)+min(s/9000.,.05);float gl=exp((nh*nh-1.)/(nh*nh*br*br))/(3.1416*br*br*nh*nh*nh*nh);float Fs=.02+.98*pow(1.-max(dot(H,V),0.),5.);
 float kr=texture2D(fein,wP.xz/2.9+t*.07).b*texture2D(fein,wP.xz/4.7-t*.05).b;gl*=mix(1.,smoothstep(.24,.40,kr)*2.6,exp(-s/500.));
 float js=jetschatten(wP);c=c*(1.-F)*mix(.92,1.08,boe)*mix(1.,js,.55)+r*F+vec3(1.,.93,.80)*3.05*gl*Fs*.25/max(nv,.15)*js;
 gl_FragColor=vec4(dunst(c,wP,cameraPosition),1.+s);
}`}); const wg = new T.PlaneGeometry(1500, 5600, 8, 24); wg.rotateX(-Math.PI / 2); wg.translate(330, 0, -300); const see = add(wg, wasser); see.visible = false;
  // --- Baeume um die Bahn
  const liste = await fetch(D + 'baeume.bin').then(r => r.arrayBuffer()).then(b => new Uint16Array(b)); let baeume; const pflanzen = b => { if (baeume) for (const m of baeume.netze) { S.remove(m); m.geometry.dispose(); } baeume = pflanze(liste, b, hoehe, zw, U, klein); for (const m of baeume.netze) S.add(m); }; pflanzen(bahn);
  // Spiegelbild der Umgebung, einmal ueber dem See aufgenommen
  const ziel = new T.WebGLCubeRenderTarget(klein ? 256 : 512, {type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter}), cc = new T.CubeCamera(3, 60000, ziel); cc.position.set(420, 60, 150); { const tm = rend.toneMapping; rend.toneMapping = T.NoToneMapping; cc.update(rend, S); U.spiegel.value = ziel.texture; see.visible = true;
    const z2 = new T.WebGLCubeRenderTarget(128, {type: T.HalfFloatType}), c2 = new T.CubeCamera(3, 60000, z2); c2.position.set(420, 95, 210); c2.update(rend, S); const pm = new T.PMREMGenerator(rend); S.userData.umgebung = pm.fromCubemap(z2.texture).texture; rend.toneMapping = tm; }
  return {szene: S, U, hoehe, pflanzen, umgebung: S.userData.umgebung, get baeume() { return baeume.zahl; }};
}
// ---------- Baeume
function karten() { const P = [], UV = [], NO = [], A = [], I = []; return {P, UV, NO, A, I, viereck(e, uv, n, ao) { const a = P.length / 3; for (let i = 0; i < 4; i++) { P.push(...e[i]); UV.push(...uv[i]); NO.push(...n[i]); A.push(ao[i]); } I.push(a, a + 1, a + 2, a, a + 2, a + 3); }, geo() { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(UV, 2)); g.setAttribute('normal', new T.Float32BufferAttribute(NO, 3)); g.setAttribute('ao', new T.Float32BufferAttribute(A, 1)); g.setIndex(I); return g; }}; }
function fichte(reihen, aeste, knick) { const k = karten(); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < reihen; r++) { const y = mi(.10, .93, Math.pow(r / (reihen - 1), .92)), rad = Math.pow(1 - y, .80) * 1.12 + .06, m = Math.max(4, Math.round(aeste * (1 - .35 * y))); for (let i = 0; i < m; i++) { const w = (i + R() * .5 + r * .5) / m * 6.283, l = rad * (.74 + .44 * R()), b = l * mi(.60, .80, y) * (knick ? .74 : 1.7), c = Math.cos(w), d = Math.sin(w), fall = mi(.125, .05, y) * (.6 + .8 * R()), he = knick ? .72 + .5 * R() : 1, a0 = mi(.42, .62, y) * he, a1 = Math.min(1, mi(.80, 1, y) * he);
      const p = (t, q, h) => [c * l * t - d * q, h, d * l * t + c * q], n = [c * .75, .66, d * .75]; const y1 = y + .012, ym = y - fall * .45, ye = y - fall * (knick ? .75 : .9);
      if (knick) { k.viereck([p(0, -b * .5, y1), p(0, b * .5, y1), p(.55, b * .5, ym - .01), p(.55, -b * .5, ym - .01)], [[0, 0], [.5, 0], [.5, .55], [0, .55]], [n, n, n, n], [a0 * .7, a0 * .7, a0 * 1.25, a0 * 1.25]); k.viereck([p(.55, -b * .5, ym - .01), p(.55, b * .5, ym - .01), p(1, b * .5, ye), p(1, -b * .5, ye)], [[0, .55], [.5, .55], [.5, 1], [0, 1]], [n, n, n, n], [a0 * 1.25, a0 * 1.25, a1, a1]); }
      else k.viereck([p(0, -b * .6, y1), p(0, b * .6, y1), p(1, b * .6, ye), p(1, -b * .6, ye)], [[0, 0], [.5, 0], [.5, 1], [0, 1]], [n, n, n, n], [a0 * .7, a0 * .7, a1, a1]); } }
  for (const w of [0, 1.05, 2.1]) { const c = Math.cos(w) * .10, d = Math.sin(w) * .10, n = [0, 1, 0]; k.viereck([[-c, .80, -d], [c, .80, d], [c, 1.02, d], [-c, 1.02, -d]], [[0, 0], [.5, 0], [.5, 1], [0, 1]], [n, n, n, n], [.8, .8, 1, 1]); } return k.geo(); }
function laub(zahl) { // Krone aus mehreren Ballen, jeder mit vielen kleinen Zweigbüscheln besetzt
  const k = karten(); let s = 5; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, B = [[0, .80, 0, .46]], nb = zahl > 100 ? 9 : 6; for (let i = 0; i < nb; i++) { const w = i * 2.39996, o = (i % 3) / 2, r = mi(.62, .34, o) * (.85 + .3 * R()); B.push([Math.cos(w) * r, mi(.42, .70, o) + (R() - .5) * .08, Math.sin(w) * r, mi(.44, .38, o) * (.85 + .3 * R())]); }
  const g0 = zahl > 100 ? .19 : zahl > 60 ? .27 : .34; for (let i = 0; i < zahl; i++) { const c = B[i % B.length], q = (Math.floor(i / B.length) + .5) / Math.ceil(zahl / B.length), yy = 1 - 1.75 * q, w = i * 2.39996 + R(), r = Math.sqrt(Math.max(0, 1 - yy * yy)), n = new T.Vector3(Math.cos(w) * r, yy, Math.sin(w) * r), t = .72 + .36 * R(), m = new T.Vector3(c[0] + n.x * c[3] * t, c[1] + n.y * c[3] * t * .46, c[2] + n.z * c[3] * t), g = g0 * (.8 + .5 * R()), z = new T.Vector3(R() - .5, R() - .5, R() - .5).multiplyScalar(1.5).add(n).normalize(), a = new T.Vector3(R() - .5, R() - .5, R() - .5).cross(z).normalize(), b = a.clone().cross(z);
    const N = n.clone().multiplyScalar(.7).add(new T.Vector3(m.x * .6, (m.y - .5) * 1.4, m.z * .6)).normalize(), nn = [N.x, N.y, N.z], tief = mi(.62, 1, ss(.70, 1.02, t)) * mi(.62, 1, ss(.22, .8, m.y)) * mi(.80, 1, ss(-.6, .5, n.y)); k.viereck([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [m.x + (a.x * u + b.x * v) * g, m.y + (a.y * u + b.y * v) * g * .5, m.z + (a.z * u + b.z * v) * g]), [[.5, 0], [1, 0], [1, 1], [.5, 1]], [nn, nn, nn, nn], [tief, tief, tief, tief]); } return k.geo(); }
function pflanze(L, bahn, hoehe, zw, U, klein) {
  const n = L.length / 4, K = FELD.kern, G = [[], [], [], []], pt = bahn.filter((e, i) => i % 3 === 0); const r0 = klein ? 40 : 70, r1 = klein ? 330 : 520;
  for (let i = 0; i < n; i++) { const x = L[4 * i] / 65535 * K.k + K.x, z = L[4 * i + 1] / 65535 * K.k + K.z, b = L[4 * i + 2], H = (b & 255) / 8, r = (b >> 8) / 60, c = L[4 * i + 3], la = c & 1, t = (c >> 8) / 255, y = hoehe(x, z); let d = 1e9; for (const e of pt) { const q = (e.x - x) ** 2 + (e.z - z) ** 2 + (e.y - y - H) ** 2; if (q < d) d = q; } d = Math.sqrt(d); if (d > r1) continue; G[(d < r0 ? 0 : 2) + la].push(x, y - .4, z, la ? H * .92 : H * (.82 + .3 * ((i * 7919) % 97) / 97), la ? r * 1.4 : r * (.92 + .3 * ((i * 104729) % 89) / 89), (i * 2.399) % 6.283, t); }
  const stoff = la => new T.ShaderMaterial({uniforms: {...U, zw: {value: zw}}, side: T.DoubleSide, alphaToCoverage: true, vertexShader: `precision highp float;attribute vec3 iP;attribute vec4 iS;attribute float ao;varying vec3 wP,vN,vF;varying vec2 vU;varying float vA;
void main(){float c=cos(iS.z),s=sin(iS.z);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 p=R*(position*vec3(iS.y,iS.x,iS.y));wP=iP+p;vN=R*normal;vU=uv;vA=ao;float t=iS.w;vF=${la ? 'vec3(.034+.026*t,.066+.024*t,.026-.004*t)' : 'vec3(.026+.024*t,.052+.024*t,.027+.008*t)'};gl_Position=projectionMatrix*viewMatrix*vec4(wP,1.);}`,
    fragmentShader: `precision highp float;varying vec3 wP,vN,vF;varying vec2 vU;varying float vA;uniform sampler2D zw;` + DUNST + `
void main(){vec4 m=texture2D(zw,vU);float a=m.a;float mip=max(0.,.5*log2(max(dot(dFdx(vU*1024.),dFdx(vU*1024.)),dot(dFdy(vU*1024.),dFdy(vU*1024.)))));a*=1.+mip*${la ? '.05' : '.24'};a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.05)discard;
 vec3 N=normalize(vN);float l=dot(N,sonne),li=mix(max(l,0.),.5+.5*l,.30);float hell=m.r*2.;hell=mix(1.,hell,1.45);vec3 c=vF*1.25*hell*(vec3(3.05,2.84,2.44)*li*mix(${la ? '.42' : '.12'},1.,smoothstep(.25,.95,vA))+vec3(.342,.475,.703)*vA*(.6+.4*N.y));
 gl_FragColor=vec4(dunst(c,wP,cameraPosition),a);
}`});
  const netze = [], bau = [() => fichte(klein ? 14 : 19, klein ? 7 : 9, true), () => laub(klein ? 160 : 300), () => fichte(klein ? 8 : 9, 6, false), () => laub(klein ? 40 : 90)], zahl = G.map(g => g.length / 7);
  // je Feld von 150 m ein eigenes Netz, damit die Grafikkarte nur zeichnet, was im Bild liegt
  G.forEach((g, i) => { if (!g.length) return; const vor = bau[i](), st = stoff(i % 2), F_ = new Map(); for (let k = 0; k < g.length; k += 7) { const f = Math.floor(g[k] / 150) + ',' + Math.floor(g[k + 2] / 150); if (!F_.has(f)) F_.set(f, []); F_.get(f).push(k); }
    for (const L_ of F_.values()) { const m = L_.length, a = new Float32Array(m * 3), b = new Float32Array(m * 4), bx = new T.Box3(), v = new T.Vector3(); L_.forEach((k, j) => { for (let c = 0; c < 3; c++) a[3 * j + c] = g[k + c]; for (let c = 0; c < 4; c++) b[4 * j + c] = g[k + 3 + c]; bx.expandByPoint(v.set(g[k], g[k + 1], g[k + 2])); bx.expandByPoint(v.set(g[k], g[k + 1] + g[k + 3], g[k + 2])); }); bx.expandByScalar(9);
      const ge = new T.InstancedBufferGeometry(); for (const n of ['position', 'uv', 'normal', 'ao']) ge.setAttribute(n, vor.getAttribute(n)); ge.setIndex(vor.index); ge.setAttribute('iP', new T.InstancedBufferAttribute(a, 3)); ge.setAttribute('iS', new T.InstancedBufferAttribute(b, 4)); ge.instanceCount = m; ge.boundingBox = bx; ge.boundingSphere = bx.getBoundingSphere(new T.Sphere()); const o = new T.Mesh(ge, st); o.matrixAutoUpdate = false; netze.push(o); }
    zahl[i] = [g.length / 7, vor.index.count / 3 * g.length / 7, F_.size]; }); return {netze, zahl}; }
