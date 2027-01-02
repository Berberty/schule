// Geschliffene Achate, im Browser gerechnet: kein Stein ist abgebildet, alle sind erfunden. Ein Stein ist { nr, farbe, band: fein|breit, linie: weich|zackig, mitte: kristall|auge|ruhig, ader }.
// Die Grafikkarte zeichnet jeden Stein einmal in eine eigene Leinwand, danach wird nur noch kopiert.
export const BREIT = 560, HOCH = 660;
const FARBEN = {
  rot: ['#4a0f0a', '#98260f', '#d2562a', '#efb48a', '#f8ece0', '#8a97a2'], blau: ['#1b2f49', '#40678f', '#86aaca', '#cfdfeb', '#f6f9fb', '#a98f79'], honig: ['#4f2a0c', '#a25d17', '#dc9a36', '#f2d08a', '#fcf3de', '#8b7a70'],
  violett: ['#2a1845', '#5a3a89', '#957abd', '#d0c0e2', '#f7f2f9', '#8d8ba1'], rosa: ['#5f2433', '#b05464', '#e09a9b', '#f3d2ca', '#fdf4f0', '#978a93'], gruen: ['#18352b', '#396a53', '#7fa88c', '#cbddcc', '#f5f7ee', '#8a8a66'], grau: ['#1f2227', '#4e5560', '#8d959f', '#cacfd4', '#f6f6f4', '#a68a6f'] };
const ECKEN = `attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}`;
const STEIN = `precision highp float;varying vec2 v;uniform vec3 F[6];uniform float nr,fein,zack,art,ader;uniform vec2 px;
float h1(float n){return fract(sin(n*127.1+nr*3.17)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030)+nr*.0137);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y*7.13);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 reihe(float w){return w<.14?F[0]:w<.36?F[1]:w<.58?F[2]:w<.76?F[3]:w<.93?F[4]:F[5];}
// eine Schicht: harte Kante außen, nach innen weich auslaufend
vec3 lage(float t,float k,float s,float b){float u=t*k,i=floor(u),f=u-i,w=max(b*k,.012);vec3 a=reihe(h1(i+s)),z=reihe(h1(i+1.+s));return mix(mix(a,z,.45*smoothstep(.25,1.,f)*h1(i+s+.5)),z,smoothstep(1.-min(w,.9),1.,f));}
vec3 kristalle(vec2 p,float tief,vec3 ton){vec2 g=p*13.,i=floor(g),f=fract(g);float d1=9.,d2=9.;vec2 o=vec2(0),m=vec2(0);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 q=vec2(x,y),r=q+vec2(h2(i+q),h2(i+q+31.7))-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;o=i+q;m=r;}else if(d<d2)d2=d;}
 float w=atan(m.y,m.x)+h2(o)*6.,seite=floor(w/1.0472),n=h2(o+seite*3.1+5.);vec2 ri=vec2(cos((seite+.5)*1.0472-h2(o)*6.),sin((seite+.5)*1.0472-h2(o)*6.));float li=.42+.34*dot(ri,vec2(.6,-.75))+.34*(n-.5),kante=smoothstep(0.,.09,sqrt(d2)-sqrt(d1));
 vec3 c=mix(ton*.55,vec3(.97,.96,1.),clamp(li,0.,1.))*(.72+.28*kante);c+=pow(n,22.)*1.1;return c*mix(1.,.16,tief);}
float rand(vec2 p){float w=atan(p.y,p.x),r=1.;r+=.055*sin(w*2.+h1(1.)*6.28)+.04*sin(w*3.+h1(2.)*6.28)+.022*sin(w*5.+h1(3.)*6.28)+.012*sin(w*9.+h1(4.)*6.28);return length(p/vec2(.84,.985))/(r*.93);}
vec4 farbe(vec2 p){
 float f=rand(p);if(f>1.03)return vec4(0);vec2 q=p;float riss=9.;
 if(ader>.5){float w=(h1(9.)-.5)*1.1,la=p.x*cos(w)+p.y*sin(w)*.35+.16*sin(p.y*2.1+h1(8.)*6.)+.05*(fbm(p*3.)-.5)-(h1(7.)-.5)*.5;riss=abs(la);q+=vec2(-sin(w),cos(w))*.05*sign(la);}
 vec2 mi=vec2(h1(11.)-.5,h1(12.)-.5)*.34;float d=1.-rand(q);float innen=1.-length((q-mi)/vec2(.8,.95));d=mix(d,max(d*.55+innen*.5,d*.2),smoothstep(.02,.5,d));
 float gross=fbm(q*1.7+3.)-.5,kl=fbm(q*4.2+9.)-.5;vec2 zq=q*mix(2.4,3.6,zack);float za=abs(fract(n2(zq*.9+2.)*2.+zq.x*.35)-.5)+abs(fract(n2(zq*1.1+8.)*2.+zq.y*.35)-.5)-.5;
 float tiefe=smoothstep(.0,.22,d),t=d+tiefe*mix(gross*.34+kl*.06,gross*.2+za*.17+kl*.02,zack);
 float ring=0.;if(art>.5&&art<1.5){vec2 e=mi*1.1;t=.62*t/(1.+.35*t);float au=1.-length((q-e)*vec2(1.,.92)+.05*vec2(kl,gross)+zack*.018*za)/.60;float k=.12;float hh=clamp(.5+.5*(au*.62+.2-t)/k,0.,1.);t=mix(t,au*.62+.2,hh)+k*hh*(1.-hh);ring=smoothstep(.0,.25,au);}
 float b=px.y*mix(1.3,2.2,zack),n=mix(5.5,11.,fein);t=max(t,0.);
 vec3 c=mix(lage(t,n,3.,b),lage(t,n*2.3,40.,b*1.2),mix(.3,.5,fein));c=mix(c,lage(t,n*5.1,90.,b*1.5),mix(.13,.34,fein));
 float li=t*n*1.7,lz=fract(li);c=mix(c,F[4],step(.62,h1(floor(li)+200.))*smoothstep(.0,.06,lz)*smoothstep(.2,.1,lz)*.75);
 c=mix(c,c*(.9+.28*fbm(q*22.)),.8);
 float kern=.50+.05*gross;if(art<.5){float g=smoothstep(kern-.012,kern+.012,t);float saum=smoothstep(kern-.05,kern-.03,t)*(1.-g);c=mix(c,vec3(.96,.95,.93),saum*.85);c=mix(c,kristalle(p,smoothstep(kern+.1,kern+.34,t)*.85,mix(F[2],F[3],.4)),g);}
 else if(art>1.5){float g=smoothstep(kern-.02,kern+.1,t);vec3 mk=mix(mix(F[2],F[3],.75),F[4],smoothstep(.25,.75,fbm(q*2.6+5.)));mk=mix(mk,F[2],.16*smoothstep(.45,.9,sin(t*70.+kl*5.)*.5+.5)*smoothstep(kern+.4,kern+.05,t));mk*=.93+.12*smoothstep(kern,kern+.35,t);c=mix(c,mk,g*.93);}
 else {float a1=smoothstep(.55,.556,t),a2=smoothstep(.60,.606,t),a3=smoothstep(.665,.671,t),a4=smoothstep(.70,.706,t);c=mix(c,F[4],a1);c=mix(c,mix(F[1],F[0],smoothstep(.60,.665,t)),a2);c=mix(c,mix(F[3],F[4],.5),a3);vec3 pu=mix(F[0]*.55,F[1],.5*smoothstep(.1,-.6,(p.x-mi.x)*-.7+(p.y-mi.y)*1.6)*fbm(p*7.));pu+=.35*smoothstep(.05,.0,length((p-mi*1.1-vec2(-.05,.07))*vec2(1.,1.5)));c=mix(c,pu,a4);}
 if(riss<.03){float g=smoothstep(.022,.014,riss);c=mix(c,mix(vec3(.93,.92,.9),vec3(1.),fbm(p*30.)),g);c=mix(c,vec3(.82,.79,.76),smoothstep(.006,.001,riss)*.7);}
 float rin=smoothstep(.945,.965,f+.03*(fbm(p*9.)-.5));vec3 rk=mix(vec3(.24,.17,.12),vec3(.56,.46,.36),fbm(p*16.));rk*=.75+.5*dot(normalize(p),vec2(-.45,.75))*.6+.25;c=mix(c,rk,rin);
 // polierte Fläche: weiches Fensterlicht oben links, Durchscheinen zur Mitte
 c*=.9+.2*smoothstep(1.1,-.9,length(p-vec2(-.35,.55)));float gl=smoothstep(.34,.0,abs(p.x*.8-p.y*.55+.78+.03*gross))*smoothstep(1.,.86,f);c=mix(c,vec3(1.),gl*.13*(1.-rin));float gl2=smoothstep(.035,.0,abs(p.x*.8-p.y*.55+.50))*smoothstep(.97,.88,f);c=mix(c,vec3(1.),gl2*.10);
 return vec4(c,1.)*smoothstep(1.+px.y*1.2,1.-px.y*1.2,f);}
void main(){vec2 p=v*vec2(1.,${(HOCH / BREIT).toFixed(4)});vec4 s=vec4(0);for(int i=0;i<2;i++)for(int j=0;j<2;j++)s+=farbe(p+(vec2(i,j)-.5)*.5*px);gl_FragColor=s*.25;}`;
let gl = null, ort = null; const lager = new Map(), rgb = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
function start() {
  const cv = document.createElement('canvas'); cv.width = BREIT; cv.height = HOCH; gl = cv.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!gl) throw Error('kein WebGL'); const teil = (a, s) => { const q = gl.createShader(a); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); return q; }, p = gl.createProgram();
  gl.attachShader(p, teil(gl.VERTEX_SHADER, ECKEN)); gl.attachShader(p, teil(gl.FRAGMENT_SHADER, STEIN)); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  ort = n => gl.getUniformLocation(p, n); gl.viewport(0, 0, BREIT, HOCH); gl.uniform2f(ort('px'), 2 / BREIT, 2 / BREIT);
}
export const kennung = s => [s.nr, s.farbe, s.band, s.linie, s.mitte, s.ader ? 1 : 0].join();
export function stein(s) {
  const k = kennung(s); if (lager.has(k)) return lager.get(k); if (!gl || gl.isContextLost()) start(); gl.uniform3fv(ort('F'), FARBEN[s.farbe].flatMap(rgb)); for (const [n, w] of [['nr', s.nr % 97 + 1.5], ['fein', +(s.band === 'fein')], ['zack', +(s.linie === 'zackig')], ['art', { kristall: 0, auge: 1, ruhig: 2 }[s.mitte]], ['ader', +!!s.ader]]) gl.uniform1f(ort(n), w);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); const cv = document.createElement('canvas'); cv.width = BREIT; cv.height = HOCH; cv.getContext('2d').drawImage(gl.canvas, 0, 0); lager.set(k, cv); return cv;
}
export const vergiss = () => lager.clear();
