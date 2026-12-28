// Der Himmel als ein einziges Bild, Punkt für Punkt im Schattierer gerechnet: Taghimmel, Sonne, Mond, Korona, echte Sterne und zuletzt die Schwerkraftlinse. Ohne three.js.
// Maß: Bogenminuten ab Sonnenmitte, x nach links (Osten liegt am Himmel links), y nach oben.
import { FELD, SIEBEN, RAND } from './daten.js';
const STERNE = [...SIEBEN, ...FELD], N = STERNE.length;
const VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', FS = `#version 300 es
precision highp float; out vec4 f; uniform vec2 ort; uniform float k, dichte, hell, sonne, korona, mond, sterne, blick, linse, zeit; uniform vec2 galaxie; uniform vec3 s[${N}];
#define R ${RAND.toFixed(2)}
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float w(vec2 p){float a=0.,g=.5;for(int i=0;i<5;i++){a+=g*n(p);p=p*2.03+17.1;g*=.5;}return a;}
vec3 fern(vec2 b,float px){                                   // Hintergrund hinter dem Schwarzen Loch: Sterne und eine Spiralgalaxie, beides erfunden
  vec3 c=vec3(.0012,.0025,.008)+vec3(.006,.014,.045)*pow(w(b*.021+3.),3.);
  for(int e=0;e<2;e++){float z=e==0?9.:21.;vec2 i=floor(b/z),u=fract(b/z);float q=h(i+float(e)*7.3);if(q>.35){vec2 o=.2+.6*vec2(h(i+1.7),h(i+9.1));float d=length(u-o)*z,g=(e==0?.42:.75)*(.5+q*.6);c+=mix(vec3(1.,.8,.62),vec3(.7,.83,1.),h(i+4.4))*(q-.2)*1.1*smoothstep(g,g*.25,d);}}
  vec2 g=b-galaxie;g=mat2(.86,.5,-.5,.86)*g;g.y*=1.75;float d=length(g)/7.5;if(d<2.6){float a=atan(g.y,g.x),m=.5+.5*cos(2.*a+7.5*log(d+.12));m=pow(m,1.6);float st=w(g*1.3+5.);float he=exp(-d*2.1);c+=vec3(.2,.42,1.)*m*he*(.45+1.5*st)*smoothstep(2.6,1.2,d)*2.1+vec3(1.,.3,.5)*pow(st,5.)*m*he*9.+vec3(1.,.66,.32)*(exp(-d*d*26.)*1.5+he*.3);}
  return c; }
void main(){
  vec2 p=(gl_FragCoord.xy/dichte-ort)/k; float px=1./k; vec3 c;
  if(linse>=0.){ float r2=dot(p,p); vec2 b=p*(1.-linse*linse/max(r2,1e-4)); c=fern(b,px)*smoothstep(.1,.34,sqrt(r2)/max(linse,.01)); f=vec4(pow(c/(1.+c*.35),vec3(.4545)),1.); return; }
  float r=length(p)/R, a=atan(p.y,p.x); vec3 blau=mix(vec3(.035,.13,.36),vec3(.11,.32,.68),exp(-r*.16));
  c=mix(vec3(.0012,.0032,.012),blau,hell);
  if(blick>0.) for(int e=0;e<2;e++){ vec2 q=gl_FragCoord.xy/dichte/(e==0?34.:19.); vec2 i=floor(q); float v=h(i+3.); if(v>.72) c+=blick*vec3(.8,.88,1.)*(v-.68)*2.*smoothstep(.055,.0,length(fract(q)-.2-.6*vec2(h(i+1.),h(i+2.)))); }
  for(int i=0;i<${N};i++){ vec3 t=s[i]; float d=length(p-t.xy)*k, g=t.z; if(d<26.){ float q=1.05+g*1.35; c+=sterne*(vec3(.92,.96,1.)*exp(-d*d/(q*q))*(.55+g*1.3)+vec3(.35,.5,.9)*g*g*.10*exp(-d*.42)); } }
  if(korona>0.){                                              // Strahlen der Korona: nach außen gezogenes Rauschen
    vec2 u=p/max(length(p),.001); float l=max(r,1.), st=w(u*3.2+vec2(l*.22,4.)+zeit*.004), fein=w(u*11.+l*.35), z=.55+.75*abs(u.x*.93+u.y*.36);
    float ko=pow(l,-5.)*1.35+pow(l,-2.9)*.62*smoothstep(.26,.72,st*z+.18*fein)*z; c+=korona*ko*mix(vec3(1.,.95,.86),vec3(.72,.82,1.),smoothstep(1.,3.,l))*smoothstep(6.,1.4,l)*(.75+.5*fein);
    c+=korona*vec3(1.,.22,.3)*2.*exp(-abs(l-1.02)*70.)*smoothstep(.55,.72,w(u*7.+2.)); // rosa Rand
    float pa=a-2.55; float bo=length(vec2(pa*5.2,(r-1.)*7.5)); c+=korona*vec3(1.,.28,.36)*1.4*smoothstep(.34,.0,abs(bo-.8))*step(1.,r)*(.4+fein); // große Protuberanz
  }
  if(sonne>0.){ float sch=clamp(1.-r,0.,1.), rand=smoothstep(px/R*1.5,-px/R*1.5,r-1.), mu=sqrt(max(0.,1.-r*r)); vec3 so=mix(vec3(1.,.55,.16),vec3(1.,.93,.72),pow(mu,.55))*(1.5+.5*blick*(w(p*1.3+zeit*.05)-.5)); 
    vec3 schein=vec3(1.,.86,.6)*(exp(-(r-1.)*3.)*1.05+exp(-max(r-1.,0.)*.75)*.45)*step(1.,r);
    c=mix(c+schein*sonne*max(hell,blick),so*1.5,rand*sonne); }
  vec2 m=p-vec2(mond,0.); float mr=length(m)/(R*1.035), md=smoothstep(px/R*1.5,-px/R*1.5,mr-1.);
  if(md>0.){ vec3 mo=mix(vec3(.004,.006,.012)*(1.+w(m*.35)),blau*.96,hell*.97); c=mix(c,mo,md); }
  c*=1.; f=vec4(pow(c/(1.+max(max(c.r,c.g),c.b)*.28)*1.1,vec3(.4545)),1.);
}`;
export class Himmel {
  constructor(c) {
    this.c = c; c.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });      // siehe wischfest() in versuch-stil/buehne.js
    c.addEventListener('webglcontextlost', e => e.preventDefault()); c.addEventListener('webglcontextrestored', () => this.baue()); this.dichte = Math.min(2, devicePixelRatio || 1); this.baue();
  }
  baue() {
    const g = this.g = this.c.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' }), P = g.createProgram();
    for (const [t, q] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const s = g.createShader(t); g.shaderSource(s, q); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS) && !g.isContextLost()) throw Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    this.u = n => g.getUniformLocation(P, n); g.uniform3fv(this.u('s'), new Float32Array(STERNE.flatMap(s => [-s[0], s[1], Math.pow(10, -.4 * (s[2] - 4.2) * .75)]))); this.U = {}; for (const n of ['ort', 'k', 'dichte', 'hell', 'sonne', 'korona', 'mond', 'sterne', 'blick', 'linse', 'zeit', 'galaxie']) this.U[n] = this.u(n);
  }
  // v: { x, y (Sonnenmitte auf dem Schirm), k (Punkte je Bogenminute), hell, sonne, korona, mond, sterne, blick, linse (−1 = aus), gx, gy }
  male(v, zeit) {
    const g = this.g, w = innerWidth, h = innerHeight, d = this.dichte, W = Math.round(w * d), H = Math.round(h * d); if (g.isContextLost()) return; if (this.c.width !== W || this.c.height !== H) { this.c.width = W; this.c.height = H; } g.viewport(0, 0, W, H);
    const U = this.U; g.uniform2f(U.ort, v.x, h - v.y); g.uniform2f(U.galaxie, v.gx, v.gy); g.uniform1f(U.dichte, d); g.uniform1f(U.zeit, zeit % 1000); for (const n of ['k', 'hell', 'sonne', 'korona', 'mond', 'sterne', 'blick', 'linse']) g.uniform1f(U[n], v[n]); g.drawArrays(g.TRIANGLES, 0, 3);
  }
}
