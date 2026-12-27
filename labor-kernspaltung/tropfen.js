// Der Urankern als Wassertropfen (Bild von Lise Meitner und Otto Frisch, Weihnachten 1938): Neutron trifft, der Tropfen schwingt, schnürt sich ein und reißt.
// Ein einziges Rechteck, die Form rechnet der Grafikchip je Bildpunkt aus (zwei Kugeln, weich verschmolzen, gleiches Gesamtvolumen). Dahinter ein eigenes 3D-Bild: Wald im Schnee (raum/wald.py). Der Tropfen bricht und spiegelt es.
const { min, max, exp, sin, cos, PI, sqrt } = Math, glatt = (a, b, x) => { const k = max(0, min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const WEIT = 17.6;                                                   // fm; hier bleibt das Bild stehen, beide Kerne sind noch ganz zu sehen
export const R_U = 7.45, R_BA = 6.2, R_KR = 5.4;                   // Kernradien in fm (1,2 fm mal Kubikwurzel der Nukleonenzahl)
const FRAG = `precision highp float;uniform vec2 mitte;uniform float mass,t,d,dehn,schwing,blitz,b1x,b2x,r1,r2,weich;uniform vec3 neu[4];uniform sampler2D bg;varying vec2 q;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float form(vec3 p){vec3 e=p;e.x/=1.+dehn;e.yz*=sqrt(1.+dehn);float w=schwing*(.34*sin(e.x*.75+t*7.)*sin(e.y*.8+t*5.3)+.22*sin(e.z*.9-t*6.1+e.y*.6));float a=length(e-vec3(b1x,0,0))-r1,b=length(e-vec3(b2x,0,0))-r2;float k=max(weich,.001),h=clamp(.5+.5*(b-a)/k,0.,1.);return (mix(b,a,h)-k*h*(1.-h)+w)*.8;}
vec3 norm(vec3 p){vec2 e=vec2(.03,0);return normalize(vec3(form(p+e.xyy)-form(p-e.xyy),form(p+e.yxy)-form(p-e.yxy),form(p+e.yyx)-form(p-e.yyx)));}
vec3 wald(vec2 p){return texture2D(bg,p/3.6+vec2(.5,.515)).rgb;}
vec3 umw(vec3 r){vec3 c=wald(vec2(atan(r.x,-r.z)*.9,r.y*1.15));return c+vec3(1.,.93,.82)*pow(max(0.,dot(r,normalize(vec3(-.55,.72,.42)))),60.)*5.;}
void main(){vec2 p=(gl_FragCoord.xy-mitte)*mass;vec2 g=p/21.;vec3 c=wald(g+vec2(0.,.02));
 for(int i=0;i<3;i++){float f=float(i),s=5.+f*4.;vec2 u=g*s+vec2(sin(t*.3+f)*.4+f*3.,t*(.55+.25*f));vec2 k=floor(u),w=fract(u)-.5;float r=h2(k+f*31.);w-=vec2(r-.5,h2(k+7.)-.5)*.6;c+=vec3(.75)*smoothstep(.075,.02,length(w))*step(.45,r)*(.75-.15*f);}
 float an=0.;vec3 o=vec3(p,30.),r=vec3(0,0,-1);float z=0.;bool tr=false;if(abs(p.y)<15.&&abs(p.x)<48.){for(int i=0;i<64;i++){float e=form(o+r*z);if(e<.012){tr=true;break;}z+=e;if(z>46.)break;an=max(an,exp(-e*1.4));}}
 c+=vec3(1.,.82,.5)*blitz*exp(-dot(p,p)*.012);
 if(tr){vec3 x=o+r*z,n=norm(x),R=reflect(r,n);float F=.035+.965*pow(1.-max(0.,n.z),4.2);vec3 T=refract(r,n,.75);vec3 i=wald((p+T.xy*-20.)/21.*vec2(-.9,.9)+vec2(0.,.05));float dk=max(0.,n.z);i=mix(i*1.12,i*vec3(.50,.84,1.05),.30+.45*dk);i+=vec3(.10,.20,.28)*pow(1.-dk,2.);i+=vec3(1.,.72,.34)*blitz*.8;
  float ca=pow(max(0.,dot(n,normalize(vec3(.45,-.62,.45)))),3.);i+=vec3(.95,.93,.80)*ca*.34;c=mix(i,umw(R),clamp(F,0.,1.))+vec3(1.,.97,.9)*(pow(max(0.,dot(R,normalize(vec3(-.5,.66,.56)))),220.)*1.5+pow(max(0.,dot(R,normalize(vec3(-.3,.80,.52)))),600.));}
 else c*=1.-.25*an*(1.-blitz);
 for(int i=0;i<4;i++){vec3 k=neu[i];if(k.z>0.){float e=length(p-k.xy);vec2 m=(p-k.xy)/.95;float zz=1.-dot(m,m);if(zz>0.){vec3 n=vec3(m,sqrt(zz));float l=.35+.75*max(0.,dot(n,normalize(vec3(-.5,.7,.55))));c=mix(c,vec3(.90,.93,1.)*l+pow(max(0.,dot(n,normalize(vec3(-.35,.5,.8)))),40.)*.8,smoothstep(0.,.12,zz)*k.z);}c+=vec3(.85,.92,1.)*.34*k.z*exp(-e*1.1);}}
 gl_FragColor=vec4(c,1.);}`;
export class Tropfen {
  constructor(T, bg) {
    bg.wrapS = bg.wrapT = T.MirroredRepeatWrapping; bg.premultiplyAlpha = false; bg.needsUpdate = true;
    this.T = T; const u = this.u = { bg: { value: bg }, mitte: { value: new T.Vector2() }, mass: { value: .1 }, t: { value: 0 }, d: { value: 0 }, dehn: { value: 0 }, schwing: { value: 0 }, blitz: { value: 0 }, b1x: { value: 0 }, b2x: { value: 0 }, r1: { value: R_U }, r2: { value: R_U }, weich: { value: 1 }, neu: { value: [0, 1, 2, 3].map(() => new T.Vector3()) } };
    this.szene = new T.Scene(); this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.szene.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: FRAG }))); this.ruhe();
  }
  ruhe() { this.u.t.value = this.u.t.value || 0; this.s = -1; this.ab = 0; this.v = 0; this.u.blitz.value = 0; this.stelle(0, 0); for (const n of this.u.neu.value) n.set(0, 0, 0); }
  los() { this.ruhe(); this.s = 0; }
  get fertig() { return !!this.riss && this.s > this.riss + 2.2; }
  ende() { this.ruhe(); this.stelle(WEIT, 0); }                   // ruhiges Endbild: zwei Kerne nebeneinander
  stelle(ab, dehn) {                                              // ab = Abstand der beiden Mitten in fm
    const u = this.u, k = glatt(0, 11, ab), a = R_U + (R_BA - R_U) * k, b = R_U + (R_KR - R_U) * k; u.r1.value = a; u.r2.value = b; u.b1x.value = -ab * .46; u.b2x.value = ab * .54; u.weich.value = max(.02, 6.4 * glatt(1, 7, ab) * (1 - glatt(12.6, 15.6, ab))); u.d.value = ab; u.dehn.value = dehn;
  }
  schritt(dt) {
    const u = this.u; u.t.value += dt; if (this.s < 0) { u.schwing.value = .16; u.dehn.value = .02 * sin(u.t.value * 1.7); return; } const s = this.s += dt, N = u.neu.value;
    // 0 bis 1,3 s: Neutron kommt langsam heran und verschwindet im Tropfen; bis 3,6 s: Schwingen; dann Einschnüren, Riss bei rund 14 fm, die Teile werden durch die Abstoßung immer schneller
    const x = -30 + 24 * min(1, s / 1.3); N[0].set(x, .6 * sin(s * 2), s < 1.32 ? 1 : max(0, 1 - (s - 1.32) * 7)); const q = s - 1.25; let dehn = 0; if (q > 0 && q < 2.6) dehn = .30 * sin(q * 5.2) * min(1, q * 1.6) * (1 - .25 * q / 2.6) + .10 * glatt(0, 2.6, q); u.schwing.value = .16 + .62 * glatt(1.2, 1.9, s) * (1 - glatt(4.2, 5.6, s));
    if (s > 3.6) { dehn *= 1; if (this.ab < 13.8) { this.ab = 13.8 * glatt(3.6, 5.3, s) ** 1.0; this.v = 3; } else { const lang = max(0, 1 - (max(0, this.ab - 14) / (WEIT - 14)) ** 3); this.v += 210 / this.ab ** 2 * 20 * dt; this.ab = min(WEIT, this.ab + this.v * dt * lang); if (!this.riss) { this.riss = s; } } } else this.riss = 0;
    this.stelle(min(this.ab, 90), dehn * (1 - glatt(3.6, 4.6, s))); u.dehn.value += .16 * glatt(3.6, 4.6, s) * (1 - glatt(13, 17, this.ab)); u.blitz.value = this.riss ? exp(-(s - this.riss) * 2.6) * .9 : 0;
    for (let i = 1; i < 4; i++) { const w = [0, 1.25, -1.95, .35][i], l = this.riss ? (s - this.riss) * 17 : 0; N[i].set(.6 + l * cos(w), l * sin(w), this.riss ? min(1, l * .4) : 0); }
  }
  massstab(frei) { this.fm = max(31 / min(frei.w, frei.h * 1.5), 18.4 / max(60, frei.h - 62)); }      // fm je Bildpunkt: Passt der Tropfen samt Schild (rund 50 Pixel) in die freie Höhe?
  male(r, w, h, frei) { const p = r.getPixelRatio(); this.p = p; this.massstab(frei);
    this.u.mass.value = this.fm / p; this.u.mitte.value.set((frei.x + frei.w / 2) * p, (h - this.mitte(frei)) * p); r.render(this.szene, this.cam); }
  mitte(f) { return f.y + f.h / 2 - min(22, max(0, 9.2 / this.fm + 54 - f.h / 2)); }
  xfm(px, frei) { return (px - frei.x - frei.w / 2) * this.fm; }
  bild(xfm, yfm, frei) { return { x: frei.x + frei.w / 2 + xfm / this.fm, y: this.mitte(frei) - yfm / this.fm }; }
}
