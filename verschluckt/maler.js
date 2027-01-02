// Malt Zellen wie durch ein sehr gutes Mikroskop: weiche Häute, die zusammenfließen, sich abschnüren und etwas umschließen können. Reines WebGL2, keine Bibliothek, keine Bilddateien.
const KOPF = `#version 300 es
precision highp float;`, RAUSCH = `
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return no(p)*.55+no(p*2.1+7.)*.3+no(p*4.3+3.)*.15;}`;
const ECKE = KOPF + `
in vec2 q;uniform vec4 feld;uniform vec4 sicht;out vec2 p;void main(){p=feld.xy+q*feld.zw;gl_Position=vec4((p-sicht.xy)*sicht.zw,0,1);}`;
const GRUND = KOPF + RAUSCH + `
in vec2 p;out vec4 o;uniform float t;uniform vec3 f1,f2;uniform vec4 mitte;void main(){vec2 q=(p-mitte.xy)/mitte.z;float d=length(q);float n=fb(p*.16+t*.02)*.5+fb(p*.4-t*.015)*.25;vec3 c=mix(f1,f2,smoothstep(.1,1.25,d));c*=.75+n*.6;c+=(hh(gl_FragCoord.xy)-.5)/200.;o=vec4(c,1);}`;
const ZELLE = KOPF + RAUSCH + `
in vec2 p;out vec4 o;uniform float t,k,R,px,saat,lage,deck;uniform int n,m;uniform vec3 b[12];uniform vec4 po[6];uniform float pr[6];uniform vec3 farbe,rand;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float kap(vec2 q,vec4 c){q-=c.xy;float s=sin(c.z),w=cos(c.z);q=vec2(w*q.x+s*q.y,w*q.y-s*q.x);q.x=max(abs(q.x)-c.w,0.);return length(q);}
float f(vec2 q){float d=1e3;for(int i=0;i<n;i++)d=sm(d,length(q-b[i].xy)-b[i].z,k);d+=(no(q*.9+saat+t*.16)-.5)*.10*R*.4+(no(q*2.6-saat+t*.1)-.5)*.03;for(int i=0;i<m;i++)d=-sm(-d,kap(q,po[i])-pr[i],.12);return d;}
void main(){float d=f(p);float a=smoothstep(px,-px,d);if(a<=0.){discard;}float e=.03*R;vec2 g=vec2(f(p+vec2(e,0))-f(p-vec2(e,0)),f(p+vec2(0,e))-f(p-vec2(0,e)))/(2.*e);g/=max(length(g),1.);
float q=clamp(-d/(R*.82),0.,1.),s=1.-q,z=sqrt(max(1.-s*s,0.));vec3 N=vec3(g*s,z);vec3 L=normalize(vec3(-.5,.65,.6));float di=max(dot(N,L),0.),re=max(dot(N,normalize(vec3(.6,-.6,-.1))),0.),sp=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),60.),fr=pow(1.-z,2.2);float li=smoothstep(.10,.0,abs(d+.045)-.02);
if(lage<.5){float ko=fb(p*2.2+saat+vec2(t*.03,0))*.6+no(p*9.+saat)*.25+no(p*17.)*.15;vec3 c=farbe*(.24+.42*di+.34*ko)+rand*(fr*.55+re*fr*.35);float al=mix(.62,.9,fr);o=vec4(c*al,al)*a*deck;}
else{vec3 c=rand*(fr*.34+li*.42)+vec3(1.,.97,.9)*sp*.34;float al=fr*.22+li*.3;o=vec4(c,al)*a*deck;}}`;
const KVERT = KOPF + `
in vec2 q;in vec4 a0,a1,a2;uniform vec4 sicht;out vec2 l;flat out vec4 v0,v1,v2;void main(){vec2 g=vec2(a0.w+a1.x*1.25,a1.x*1.25+abs(a1.w>1.5&&a1.w<3.5?0.:a1.y));l=q*g;float s=sin(a0.z),w=cos(a0.z);vec2 p=a0.xy+vec2(w*l.x-s*l.y,s*l.x+w*l.y);v0=a0;v1=a1;v2=a2;gl_Position=vec4((p-sicht.xy)*sicht.zw,0,1);}`;
// typ 0 glatt, 1 Zellkern, 2 Mitochondrium aufgeschnitten, 3 Bakterium aufgeschnitten, 4 Leuchten, 5 Bakterium, 6 grün, 7 Mitochondrium klein
const KFRAG = KOPF + RAUSCH + `
in vec2 l;flat in vec4 v0,v1,v2;out vec4 o;uniform float px,t;
void main(){float H=v0.w,r=v1.x,ty=v1.w;vec2 p=l;bool gr=ty>1.5&&ty<3.5;if(!gr&&H>0.)p.y-=v1.y*(p.x*p.x/(H*H)-.5);
float rr=r*(1.-v1.z*exp(-p.x*p.x/(r*r*.22)));vec2 g=vec2(max(abs(p.x)-H,0.)*sign(p.x),p.y);float L=length(g),d=L-rr;
if(ty>3.5&&ty<4.5){float h=exp(-L*L/(r*r)*4.)*v2.a;o=vec4(v2.rgb*h,0.);return;}
float a=smoothstep(px,-px,d);if(a<=0.)discard;float s=clamp(L/rr,0.,1.),z=sqrt(1.-s*s);vec2 dir=L>1e-4?g/L:vec2(0);float S=sin(v0.z),W=cos(v0.z);dir=vec2(W*dir.x-S*dir.y,S*dir.x+W*dir.y);vec3 N=vec3(dir*s,z),Li=normalize(vec3(-.5,.65,.6));float di=max(dot(N,Li),0.),sp=pow(max(dot(N,normalize(Li+vec3(0,0,1))),0.),40.),fr=pow(1.-z,2.);vec3 c=v2.rgb;float al=v2.a;
if(ty<.5){c=c*(.35+.75*di)+sp*.35+c*fr*.3;}
else if(ty<1.5){float n=fb(l*3.2/r+v0.w+3.)+.35*no(l*12./r);c=c*(.28+.5*di+.5*n*n)+vec3(.75,.8,1.)*fr*.35+sp*.15;float nu=smoothstep(.24*r,.20*r,length(l-vec2(.22,-.15)*r));c=mix(c,v2.rgb*(.30+.35*di),nu*.7);al*=mix(.78,.95,fr);}
else if(gr){float w=max(.022*r,px*.9),hell=v1.y;float ab=ty<2.5?.15*r:.17*r,din=d+ab;if(ty<2.5){float cb=.40*r,id=floor(p.x/cb),xi=(id+.5)*cb,se=mod(id,2.)<.5?1.:-1.,ho=hh(vec2(id,3.));float off=v2.a*H;if(abs(xi)<H+.42*r&&min(abs(xi-off),abs(xi+off))>.50*r){vec2 u=vec2(p.x-xi+sin(p.y*4./r+ho*6.)*.03*r,se*p.y+rr*(.15+.4*ho));float q=(u.y<0.?length(u):abs(u.x))-.062*r;din=max(din,-q);}}
float aus=smoothstep(w,w*.3,abs(d+w)),inn=smoothstep(w,w*.3,abs(din)),innen=smoothstep(w*.5,-w*.5,din);float n=fb(l*5./r+2.),k=no(l*26./r);vec3 mat=c*(.20+.20*n+.07*k)*(1.-.25*s),spalt=c*.50+.02*n;c=mix(spalt,mat,innen);vec3 hm=mix(v2.rgb*1.15+.12,vec3(.55,1.,.72),hell);c=mix(c,hm,max(aus,inn*(ty<2.5?.95:.95)));c+=hm*hell*.35*(exp(-abs(d+w)/(.05*r))+exp(-abs(din)/(.05*r)));al=1.;c+=fr*.05;}
else if(ty<5.5){float n=no(l*9./r);c=c*(.30+.72*di+.14*n)+sp*.30+(v2.rgb*.5+.3)*fr*.45;float nk=exp(-pow(length(vec2(max(abs(p.x)-H*.5,0.),p.y))/(.42*r),2.));c+=vec3(.25,.3,.5)*nk*.22;}
else if(ty<6.5){float q=sin((d/r)*26.)*.5+.5;c=c*(.32+.66*di)*(.72+.42*q)+sp*.25+(v2.rgb*.6+.2)*fr*.35;}
else{float q=smoothstep(.25,.75,sin(p.x/r*6.+sin(p.y/r*2.))*.5+.5)*(1.-fr);c=c*(.36+.72*di)*(1.-.26*q)+sp*.28+(v2.rgb*.5+.25)*fr*.3;}
o=vec4(c*al,al)*a;}`;
const hex = f => [1, 3, 5].map(i => (parseInt(f.slice(i, i + 2), 16) / 255) ** 1.35);
const MERK = new Map(), rgb = f => typeof f !== 'string' ? f : MERK.get(f) || (MERK.set(f, hex(f)), MERK.get(f));
export class Maler {
  constructor(canvas) {
    this.c = canvas; canvas.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false }); const g = this.g = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) throw Error('ohne WebGL2'); this.baue(); canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => this.baue()); this.zeit = 0;
  }
  baue() {
    const g = this.g, pr = (v, f) => { const p = g.createProgram(); for (const [a, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const x = g.createShader(a); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS) && !g.isContextLost()) throw Error(g.getShaderInfoLog(x)); g.attachShader(p, x); } g.bindAttribLocation(p, 0, 'q'); for (let i = 0; i < 3; i++) g.bindAttribLocation(p, i + 1, 'a' + i); g.linkProgram(p); const u = {}; return { p, u: n => n in u ? u[n] : u[n] = g.getUniformLocation(p, n) }; };
    this.P = { grund: pr(ECKE, GRUND), zelle: pr(ECKE, ZELLE), kapsel: pr(KVERT, KFRAG) }; const q = g.createBuffer(); this.vf = g.createVertexArray(); this.vk = g.createVertexArray(); this.ib = g.createBuffer(); for (const v of [this.vf, this.vk]) { g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, q); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); } g.bindBuffer(g.ARRAY_BUFFER, this.ib); for (let i = 0; i < 3; i++) { g.enableVertexAttribArray(i + 1); g.vertexAttribPointer(i + 1, 4, g.FLOAT, false, 48, i * 16); g.vertexAttribDivisor(i + 1, 1); } g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  }
  groesse(w, h) { const d = Math.min(2, devicePixelRatio || 1), W = Math.round(w * d), H = Math.round(h * d); this.w = w; this.h = h; this.d = d; if (this.c.width !== W || this.c.height !== H) { this.c.width = W; this.c.height = H; } this.g.viewport(0, 0, W, H); }
  // frei: freie Fläche in Bildpunkten, um (x, y) sollen b × h Einheiten hineinpassen
  sicht(f, x, y, b, h) { const s = this.s = Math.min(f.w / b, f.h / h); this.f = f; this.mx = x; this.my = y; this.cx = x + (this.w / 2 - f.x - f.w / 2) / s; this.cy = y - (this.h / 2 - f.y - f.h / 2) / s; this.px = .9 / s / this.d * 1.1; this.v = [this.cx, this.cy, 2 * s / this.w, 2 * s / this.h]; }
  ort(x, y) { return { x: this.w / 2 + (x - this.cx) * this.s, y: this.h / 2 - (y - this.cy) * this.s }; }
  welt(X, Y) { return { x: this.cx + (X - this.w / 2) / this.s, y: this.cy - (Y - this.h / 2) / this.s }; }
  ecke(P, x, y, a, b) { const g = this.g; g.useProgram(P.p); g.bindVertexArray(this.vf); g.uniform4f(P.u('feld'), x, y, a, b); g.uniform4fv(P.u('sicht'), this.v); g.uniform1f(P.u('t'), this.zeit); }
  grund(f1 = '#24486a', f2 = '#060d1c') { const g = this.g, P = this.P.grund, a = this.w / this.s / 2, b = this.h / this.s / 2; g.disable(g.BLEND); this.ecke(P, this.cx, this.cy, a, b); g.uniform3fv(P.u('f1'), rgb(f1)); g.uniform3fv(P.u('f2'), rgb(f2)); g.uniform4f(P.u('mitte'), this.mx, this.my, Math.max(this.f.w, this.f.h) / this.s * .62, 0); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.enable(g.BLEND); }
  // z: { b: [[x, y, r] …], k: wie weich sie zusammenfließen, R: Dicke, taschen: [[x, y, Winkel, halbe Länge, Radius] …], farbe, rand, saat, deck }; innen() malt den Inhalt zwischen Rückwand und Haut
  zelle(z, innen) {
    const g = this.g, P = this.P.zelle, T = z.taschen || []; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, y, r] of z.b) { a = Math.min(a, x - r); b = Math.max(b, x + r); c = Math.min(c, y - r); d = Math.max(d, y + r); } const m = .6, mal = l => { this.ecke(P, (a + b) / 2, (c + d) / 2, (b - a) / 2 + m, (d - c) / 2 + m); g.uniform1i(P.u('n'), z.b.length); g.uniform3fv(P.u('b'), z.b.flat()); g.uniform1i(P.u('m'), T.length); if (T.length) { g.uniform4fv(P.u('po'), T.flatMap(q => q.slice(0, 4))); g.uniform1fv(P.u('pr'), T.map(q => q[4])); } g.uniform1f(P.u('k'), z.k || .01); g.uniform1f(P.u('R'), z.R || z.b[0][2]); g.uniform1f(P.u('px'), this.px); g.uniform1f(P.u('saat'), z.saat || 0); g.uniform1f(P.u('deck'), z.deck ?? 1); g.uniform3fv(P.u('farbe'), rgb(z.farbe || '#6f9fb4')); g.uniform3fv(P.u('rand'), rgb(z.rand || '#cdeeff')); g.uniform1f(P.u('lage'), l); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }; mal(0); if (innen) innen(); mal(1);
  }
  // l: [x, y, Winkel, halbe Länge, Radius, Biegung, Einschnürung, Typ, Farbe, Deckkraft]
  kapseln(l) { if (!l.length) return; const g = this.g, P = this.P.kapsel, n = l.length * 12; if (!this.a || this.a.length < n) this.a = new Float32Array(n * 2); let i = 0; for (const q of l) { const f = rgb(q[8]); for (let j = 0; j < 8; j++) this.a[i++] = q[j]; this.a[i++] = f[0]; this.a[i++] = f[1]; this.a[i++] = f[2]; this.a[i++] = q[9] ?? 1; } g.useProgram(P.p); g.bindVertexArray(this.vk); g.bindBuffer(g.ARRAY_BUFFER, this.ib); g.bufferData(g.ARRAY_BUFFER, this.a.subarray(0, n), g.DYNAMIC_DRAW); g.uniform4fv(P.u('sicht'), this.v); g.uniform1f(P.u('px'), this.px); g.uniform1f(P.u('t'), this.zeit); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, l.length); }
}
