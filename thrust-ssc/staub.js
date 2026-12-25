// Staubfahne: gerechnetes Volumen (24 Alter), das hinter dem Auto abgelesen wird. Der Ort legt das Alter fest, darum lässt sich die Zeit vor und zurück ziehen.
import * as THREE from 'three';
import { U, HIMMEL, STRAHL, cam, VS, SK } from './welt.js';
const K = 24, RX = 256, RY = 64, RZ = 40, QX = 128, QY = 32, QZ = 20;
async function grau(url, pruef) { const b = await (await fetch(url)).blob(), i = await createImageBitmap(b, { colorSpaceConversion: 'none' }); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; const o = new Uint8Array(c.width * c.height); for (let n = 0; n < o.length; n++) o[n] = d[4 * n]; c.width = 0; return { o, w: i.width, h: i.height }; }
const t3 = (d, x, y, z, f) => { const t = new THREE.Data3DTexture(d, x, y, z); t.format = f; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
export async function ladeStaub(datei) {
  const [d, l, s, j] = await Promise.all([grau(datei('staub_dichte.webp')), grau(datei('staub_licht.webp')), grau(datei('staub_schatten.webp')), fetch(datei('staub.json')).then(r => r.json())]);
  U.uT.value = j.W.map((w, i) => new THREE.Vector3(w, j.H[i], j.M[i]));
  const D = new Uint8Array(RX * RY * 4 * RZ * 6), L = new Uint8Array(QX * QY * 4 * QZ * 6 * 2);
  for (let k = 0; k < K; k++) {
    const oy = k % 4, oz = k >> 2;
    for (let z = 0; z < RZ; z++) { const n = k * RZ + z, sx = (n % 10) * RX, sy = (n / 10 | 0) * RY; for (let y = 0; y < RY; y++) { const a = (sy + y) * d.w + sx; D.set(d.o.subarray(a, a + RX), ((oz * RZ + z) * RY * 4 + oy * RY + y) * RX); } }
    for (let z = 0; z < QZ; z++) { const n = k * QZ + z, sx = (n % 20) * QX, sy = (n / 20 | 0) * QY, half = l.h / 2; for (let y = 0; y < QY; y++) { const a = (sy + y) * l.w + sx, b = a + half * l.w; let o = (((oz * QZ + z) * QY * 4 + oy * QY + y) * QX) * 2; for (let x = 0; x < QX; x++) { L[o++] = l.o[a + x]; L[o++] = l.o[b + x]; } } }
  }
  const S = t3(s.o, 128, 48, K, THREE.RedFormat); U.tStSch.value = S;
  // feines Rauschen, kachelbar: bricht die Ränder auf, wo die Kamera nah ist
  const N = 48, R = new Uint8Array(N * N * N * 2); { let sd = 9; const rnd = () => (sd = (sd * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; const g = p => { const a = new Float32Array(p * p * p); for (let i = 0; i < a.length; i++) a[i] = rnd(); return (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let u = x - X, v = y - Y, w = z - Z; u *= u * (3 - 2 * u); v *= v * (3 - 2 * v); w *= w * (3 - 2 * w); let o = 0; for (let c = 0; c < 8; c++) { const i = c & 1, e = c >> 1 & 1, f = c >> 2; o += a[((X + i) % p) + ((Y + e) % p) * p + ((Z + f) % p) * p * p] * (i ? u : 1 - u) * (e ? v : 1 - v) * (f ? w : 1 - w); } return o; }; };
    for (let q = 0; q < 2; q++) { const f = [6, 12, 24].map(g); for (let z = 0, n = q; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, n += 2) { let o = 0, a = .55; for (let i = 0; i < 3; i++) { const p = [6, 12, 24][i] / N; o += a * f[i](x * p, y * p, z * p); a *= .55; } R[n] = Math.min(255, o / 1.02 * 255); } } }
  const T = t3(R, N, N, N, THREE.RGFormat); T.wrapT = T.wrapR = THREE.RepeatWrapping;
  mat.uniforms.tD.value = t3(D, RX, RY * 4, RZ * 6, THREE.RedFormat); mat.uniforms.tL.value = t3(L, QX, QY * 4, QZ * 6, THREE.RGFormat); mat.uniforms.tR.value = T; mat.uniforms.uSig.value = j.sig;
}
export const mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines: { N: 44 },
  uniforms: { ...U, ...cam, tD: { value: null }, tL: { value: null }, tR: { value: null }, tTiefe: { value: null }, uNF: { value: new THREE.Vector2() }, uSig: { value: 1 }, uGlut: { value: 1 }, uPx: { value: new THREE.Vector2(1, 1) } }, vertexShader: VS,
  fragmentShader: HIMMEL + STRAHL + /* glsl */`
uniform highp sampler3D tD;uniform highp sampler3D tL,tR;uniform sampler2D tTiefe;uniform vec2 uNF;uniform vec3 uT[24];uniform float uWeg,uV,uSig,uGlut,uZeit,uM,uStaub;
float alterK(float tau){return min(log(1.+max(tau,0.)/.012)/.2864,22.999);}
float roh(vec3 c,float i){vec2 g=vec2(mod(i,4.),floor(i/4.));float a=texture(tD,vec3(c.x,(g.x+clamp(c.y,.0079,.9921))/4.,(g.y+clamp(c.z,.0126,.9874))/6.)).r;return a*a;}
vec2 li(vec3 c,float i){vec2 g=vec2(mod(i,4.),floor(i/4.));return texture(tL,vec3(c.x,(g.x+clamp(c.y,.0157,.9843))/4.,(g.y+clamp(c.z,.0251,.9749))/6.)).rg;}
bool kasten(vec3 o,vec3 d,vec3 a,vec3 b,inout float t0,inout float t1){vec3 i=1./d,x=(a-o)*i,y=(b-o)*i,m=min(x,y),M=max(x,y);t0=max(t0,max(max(m.x,m.y),m.z));t1=min(t1,min(min(M.x,M.y),M.z));return t1>t0;}
void main(){
  vec3 ro=cameraPosition,rd=strahl(vUv);rd+=vec3(equal(rd,vec3(0.)))*1e-6;
  float z=texture(tTiefe,vUv).r,t1=1e5;vec3 vor=-vec3(uCW[2]);
  if(z<1.){float n=z*2.-1.;t1=2.*uNF.x*uNF.y/(uNF.y+uNF.x-n*(uNF.y-uNF.x))/dot(rd,vor);}
  if(rd.y<0.)t1=min(t1,-ro.y/rd.y);
  float t0=.05,LG=2600.;gl_FragColor=vec4(0.);
  vec3 E=uT[23];if(!kasten(ro,rd,vec3(-LG,0.,-E.x),vec3(.4,E.y,E.x),t0,t1))return;
  { float xm=min(ro.x+rd.x*t0,ro.x+rd.x*t1),k=alterK(-xm/uV);int i=int(k);vec3 W=mix(uT[i],uT[i+1],fract(k));if(!kasten(ro,rd,vec3(-LG,0.,-W.x),vec3(.4,W.y,W.x),t0,t1))return; }
  float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float kk=log(max(1.02,(t1+3.)/(t0+3.))),nn=float(N),tr=1.;vec3 C=vec3(0.);float mu=dot(rd,uSonne),ph=.72+.55*pow(max(mu,0.),3.)+.9*pow(max(mu,0.),24.);
  float tv=t0;
  for(int s=0;s<N;s++){
    float u=(float(s)+ig)/nn,t=(t0+3.)*exp(kk*u)-3.,ds=(t+3.)*kk/nn;vec3 p=ro+rd*t;
    float tau=-p.x/uV;if(tau<=0.)continue;
    float k=alterK(tau),i=floor(k),f=k-i;vec3 W=mix(uT[int(i)],uT[int(i)+1],f);float yy=.5-.5*p.z/W.x,zz=p.y/W.y;if(yy<0.||yy>1.||zz>1.)continue;
    vec3 c=vec3((p.x+uWeg)/64.,yy,zz);float d=mix(roh(c,i)*uT[int(i)].z,roh(c,i+1.)*uT[int(i)+1].z,f);if(d<.0006)continue;
    vec3 q=vec3(p.x+uWeg,p.y,p.z);vec2 n=texture(tR,q*vec3(.19,.23,.23)/1.+vec3(0.,-tau*.25,0.)).rg;float nah=1.-smoothstep(60.,220.,t);
    float n2=nah>0.?texture(tR,q*vec3(.62,.75,.75)+n.x*.35).g:.5;
    d*=clamp(1.+2.6*(n.x-.5)+nah*1.7*(n2-.5),.06,2.2);
    d*=.80+.45*sin(q.x*.021+1.7*sin(q.x*.0073))*step(20.,-p.x);      // die Kruste gibt nicht überall gleich viel Staub her
    vec2 jr=vec2(abs(p.z)-1.18,p.y-.95);float jet=exp(-dot(jr,jr)*3.2)*smoothstep(-15.,-9.,p.x)*step(p.x,-5.6);d*=1.-.93*jet;
    vec2 L=mix(li(c,i),li(c,i+1.),f);
    float a=1.-exp(-d*uSig*ds);
    vec3 S=vec3(1.,.93,.82)*${SK.toFixed(2)}*(.86*L.r+.20*sqrt(L.r)+.03)*ph*.82;
    vec3 A=mix(vec3(.30,.26,.21),vec3(.42,.47,.54),.35+.65*zz)*(.18+.82*L.g);
    vec3 e=vec3(.84,.705,.52)*(S+A);
    e+=vec3(1.,.36,.08)*uGlut*1.1*exp(-dot(jr,jr)*1.1)*smoothstep(-24.,-7.,p.x)*step(p.x,-5.7);
    e=mix(e,vec3(.72,.68,.62),1.-exp(-t/6500.));
    C+=tr*a*e;tr*=1.-a;if(tr<.012){tr=0.;break;}
  }
  gl_FragColor=vec4(C,1.-tr)*uStaub;
}` });
