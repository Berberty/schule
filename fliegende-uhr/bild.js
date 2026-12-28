// Zwei Bilder im Schattierer: der Berg am Meer in der Dämmerung und der Flug durch die Sterne, so wie man sie bei hoher Geschwindigkeit sähe. Ohne three.js.
const VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', FS = `#version 300 es
precision highp float; out vec4 f; uniform vec2 ort, mitte; uniform float k, dichte, dunkel, flug, beta, weg, zeit, hoch;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float w(vec2 p){float a=0.,g=.5;for(int i=0;i<6;i++){a+=g*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+9.1;g*=.5;}return a;}
float grat(float x){ float d=x-.27, g=1.-abs(d)*(d>0.?1.75:1.25)-.10*smoothstep(0.,.1,abs(d))*abs(sin(d*23.)); g=max(g,(.62+.2*sin(x*5.1+1.))*smoothstep(.2,-.35,x)); return g+(w(vec2(x*7.,2.))-.5)*.16*smoothstep(0.,.13,abs(d)); }
float kette(float x,float s){return w(vec2(x*2.3+s,s*3.));}
vec3 landschaft(vec2 p){
  float hz=.10; vec3 c=mix(vec3(.92,.42,.20),vec3(.23,.17,.36),smoothstep(hz,.55,p.y)); c=mix(c,vec3(.018,.034,.12),smoothstep(.35,1.35,p.y)); c+=vec3(.9,.5,.2)*.35*exp(-length((p-vec2(.93,hz))*vec2(1.,1.7))*3.2);
  vec2 q=p*46.; vec2 i=floor(q); float v=h(i); if(v>.86) c+=smoothstep(.55,1.5,p.y)*(v-.84)*7.*smoothstep(.09,.0,length(fract(q)-.2-.6*vec2(h(i+1.),h(i+2.))));
  float fe=hz+.02+.26*kette(p.x,4.)*smoothstep(1.02,.3,p.x); if(p.y<fe) c=mix(vec3(.25,.17,.30),vec3(.55,.30,.28),smoothstep(fe,hz,p.y));
  if(p.y<hz){ float t=(hz-p.y); vec2 u=vec2((p.x-.93)/(t+.12),1./(t+.03)); float we=w(vec2(u.x*5.,u.y*2.6-zeit*.25)); c=mix(vec3(.50,.25,.2),vec3(.018,.045,.12),smoothstep(0.,.2,t)); c+=vec3(1.,.62,.3)*smoothstep(.52,.8,we)*exp(-abs(p.x-.93)*4.5)*1.1+vec3(.1,.14,.25)*smoothstep(.5,.85,we)*.5; }
  float g=grat(p.x), kueste=.70+.035*sin(p.y*31.)+(.10-p.y)*.35; g=max(g,-.02+.055*smoothstep(.03,-.02,p.x-kueste)+(w(p.xx*14.)-.5)*.02);
  g=mix(g,.05+(w(p.xx*30.)-.5)*.012,smoothstep(.43,.56,p.x)*step(p.x,kueste+.021));      // flacher Strand für den zweiten Zähler
  if(p.y<g&&p.x<kueste+.02){ vec2 u=vec2(p.x*5.,p.y*3.4)+.5*vec2(w(p*4.),w(p*4.+7.)); float e=.03, a=w(u), nx=(w(u+vec2(e,0.))-a)/e, ny=(w(u+vec2(0.,e))-a)/e; float li=clamp(.45-nx*.42+ny*.12,0.,1.2); li*=mix(.55,1.1,smoothstep(-.02,.1,p.x-.27+(a-.5)*.3));
    vec3 fels=mix(vec3(.045,.055,.095),vec3(.62,.36,.27),li*li), wald=mix(vec3(.012,.028,.04),vec3(.17,.16,.10),li*li), sch=mix(vec3(.17,.21,.38),vec3(1.05,.72,.56),li); float ho=p.y+(a-.5)*.3;
    vec3 m=mix(wald,fels,smoothstep(.34,.5,ho)); m=mix(m,sch,smoothstep(.60,.70,ho+ny*.02)); m=mix(m,mix(vec3(.10,.085,.09),vec3(.66,.44,.30),.35+li*.5),smoothstep(.50,.57,p.x)*smoothstep(.085,.05,p.y)); m=mix(m,vec3(.33,.22,.28),.32*smoothstep(.55,.05,p.y)*.7); c=mix(c,m,smoothstep(0.,1.6/k,g-p.y)); }
  if(p.y<0.) c=mix(c,vec3(.03,.045,.085),smoothstep(0.,-.12,p.y)*.6);
  return c; }
vec3 sterne(vec2 q){                                            // q: Blickrichtung, 1 = 45 Grad. Rückrechnen auf die Richtung für ruhende Beobachter (Aberration), Farbe und Helligkeit nach Doppler
  float th=atan(length(q)*1.15), co=cos(th), g=1./sqrt(1.-beta*beta), c0=(co-beta)/(1.-beta*co), t0=acos(clamp(c0,-1.,1.)), D=1./(g*(1.-beta*co)); vec3 c=vec3(.0015,.002,.007); float ph=atan(q.y,q.x)/6.2831853+.5, ph2=fract(ph+.5);
  vec3 ton=D>1.?mix(vec3(1.,.97,.92),vec3(.42,.62,1.),clamp(log(D)*.75,0.,1.)):mix(vec3(1.,.97,.92),vec3(1.,.25,.08),clamp(-log(D)*.9,0.,1.)); float he=clamp(pow(D,1.3),0.,3.2);
  // Ferne Sterne: In der stereografischen Karte des Himmels ist die Aberration eine reine Vergrößerung, runde Sterne bleiben rund
  float m=sqrt((1.+beta)/(1.-beta)); vec2 e=length(q)>1e-5?normalize(q):vec2(1.,0.), p0=e*tan(min(th,3.1)*.5)*m; float r2=dot(p0,p0), da=4./((1.+r2)*(1.+r2)), pg=max(fwidth(p0.x),1e-6)*dichte;
  for(int j=0;j<3;j++){ float ze=j==0?.11:j==1?.062:.037; vec2 u=p0/ze+float(j)*31.7, i=floor(u); float v=h(i), px=pg/ze, gr=j==0?1.35:j==1?1.:.75; vec2 o=.25+.5*vec2(h(i+2.2),h(i+6.6)); float d=length(fract(u)-o)/px; float da2=da*.13;
    vec3 fa=ton*mix(vec3(1.,.8,.6),vec3(.8,.9,1.),h(i+4.)); c+=fa*he*step(1.-da2,v)*(exp(-d*d/(gr*gr))*1.1+.10*exp(-d*.45)*float(j==0))*smoothstep(.22,.07,px); c+=ton*he*da2*.35*smoothstep(.07,.3,px); }
  // Nahe Sterne ziehen vorbei
  for(int j=0;j<3;j++){ float r=1.2+float(j)*1.5, z=r/tan(clamp(t0,.004,3.137)), nz=floor(9.+r*5.); vec2 u=vec2(ph*nz,(z+weg)*.8+float(j)*13.7), i=floor(u); i.x=mod(i.x,nz); float v=h(i+float(j)*5.3); vec2 ab=vec2(min(fwidth(ph),fwidth(ph2))*nz,fwidth(z)*.8);
    if(v>.72&&ab.x<.6&&ab.y<.5){ vec2 o=.25+.5*vec2(h(i+2.2),h(i+6.6)); float d=length((fract(u)-o)/max(ab,1e-5))/dichte; c+=ton*he*(exp(-d*d/2.6)*1.2+.09*exp(-d*.4))*smoothstep(7.,2.5,abs(z)); } }
  c+=vec3(.35,.55,1.)*.05*log(g+.0001)*exp(-th*th*9.)*step(.01,beta); return c; }
void main(){ vec2 s=gl_FragCoord.xy/dichte; vec3 c; if(flug>.5) c=sterne((s-mitte)/hoch); else { c=landschaft((s-ort)/k); c*=1.-dunkel*.97; } f=vec4(pow(c/(1.+max(max(c.r,c.g),c.b)*.25)*1.08,vec3(.4545)),1.); }`;
export class Bild {
  constructor(c) {
    this.c = c; c.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });      // siehe wischfest() in versuch-stil/buehne.js
    c.addEventListener('webglcontextlost', e => e.preventDefault()); c.addEventListener('webglcontextrestored', () => this.baue()); this.dichte = Math.min(2, devicePixelRatio || 1); this.baue();
  }
  baue() {
    const g = this.g = this.c.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' }), P = g.createProgram();
    for (const [t, q] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const s = g.createShader(t); g.shaderSource(s, q); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS) && !g.isContextLost()) throw Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    this.U = {}; for (const n of ['ort', 'mitte', 'k', 'dichte', 'dunkel', 'flug', 'beta', 'weg', 'zeit', 'hoch']) this.U[n] = g.getUniformLocation(P, n);
  }
  // v: { x, y (Meeresspiegel links auf dem Schirm), k (Punkte je Berghöhe), mx, my, hoch, dunkel, flug, beta, weg }
  male(v, zeit) {
    const g = this.g, w = innerWidth, h = innerHeight, d = this.dichte, W = Math.round(w * d), H = Math.round(h * d); if (g.isContextLost()) return; if (this.c.width !== W || this.c.height !== H) { this.c.width = W; this.c.height = H; } g.viewport(0, 0, W, H);
    const U = this.U; g.uniform2f(U.ort, v.x, h - v.y); g.uniform2f(U.mitte, v.mx, h - v.my); g.uniform1f(U.dichte, d); g.uniform1f(U.zeit, zeit % 1000); for (const n of ['k', 'dunkel', 'flug', 'beta', 'weg', 'hoch']) g.uniform1f(U[n], v[n]); g.drawArrays(g.TRIANGLES, 0, 3);
  }
}
