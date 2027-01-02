// Lack, Muster und Stoffe der Formwerkstatt. Muster rechnet die Grafikkarte aus der Lage auf dem ungebogenen Auto, darum wandern sie mit dem Blech mit.
import * as T from '../saturn-v/lib/three.module.min.js';
import { linieOben, linieUnten } from './koerper.js';
export const FARBEN = { schwarz: '#0a0c10', nacht: '#101d4a', blau: '#1748b8', himmel: '#7fb4e0', tuerkis: '#0f8f94', gruen: '#0e4a30', limette: '#9cc420', gelb: '#f2b705', orange: '#e0560c', rot: '#a80d14', wein: '#4d0a1c', rosa: '#e58ba5', lila: '#4a1478', creme: '#efe4c8', weiss: '#f2f3f3', silber: '#aab1ba', grau: '#4b525b', braun: '#4a2c19' };
export const MUSTER = { ohne: 'Einfarbig', dach: 'Dach', pfeil: 'Pfeil', unten: 'Unten', streifen: 'Streifen', mitte: 'Mittelstreifen', flammen: 'Flammen', verlauf: 'Verlauf', karo: 'Karo', punkte: 'Punkte', tarn: 'Tarnkleid' };
export const ART = { glanz: 'Glänzend', metallic: 'Metallic', seide: 'Seidenmatt', perl: 'Perlmutt', spiegel: 'Verspiegelt' }, METALL = { chrom: ['Chrom', '#f1f4f8', .055], gold: ['Gold', '#f3c35a', .12], kupfer: ['Kupfer', '#e08a5a', .14], schwarz: ['Schwarz', '#15171b', .22], lack: ['Lackfarbe', null, .25] }, GLAS = { klar: ['Klar', '#25303d', .42], dunkel: ['Dunkel', '#05070a', .80], blau: ['Blau', '#0f3f8a', .55], bronze: ['Bronze', '#5a3413', .62] };
export const GRUNDFARBE = { lack: FARBEN.schwarz, zweit: FARBEN.creme, muster: 'ohne', art: 'glanz', leder: FARBEN.lila, felge: 'chrom', metall: 'chrom', glas: 'klar', nummer: 0 };
const WERTE = { glanz: [0, .30, 1, 0], metallic: [.72, .34, 1, 0], seide: [.15, .58, 0, 0], perl: [.35, .30, 1, 1], spiegel: [1, .07, .4, 0] };      // Metall, Rauheit, Klarlack, Schimmer
export const uF = { uMuster: { value: 0 }, uZweit: { value: new T.Color('#fff') }, uPf: { value: Array.from({ length: 17 }, (_, i) => { const x = -2.46 + 3.76 * i / 16; return new T.Vector2(linieOben(x), linieUnten(x)); }) }, uNr: { value: null }, uNrAn: { value: 0 } };
export const NEU = { schwarz: () => new T.MeshPhysicalMaterial({ color: '#0a0d12', roughness: .4 }), felge: () => new T.MeshStandardMaterial({ color: '#f1f4f8', metalness: 1, roughness: .09 }), nabe: () => new T.MeshPhysicalMaterial({ color: '#111', roughness: .3, clearcoat: 1 }), loch: () => new T.MeshStandardMaterial({ color: '#c8ced6', metalness: 1, roughness: .24 }), koffer: () => new T.MeshStandardMaterial({ color: '#8a4f22', roughness: .55 }), koffer2: () => new T.MeshStandardMaterial({ color: '#c9a36a', roughness: .6 }), riemen: () => new T.MeshStandardMaterial({ color: '#3a2212', roughness: .6 }) };
export const LACK = `uniform int uMuster;uniform vec3 uZweit;uniform vec2 uPf[17];uniform sampler2D uNr;uniform float uNrAn;
float kante(float d){return clamp(d/(fwidth(d)+1e-5)+.5,0.,1.);}
float muster(vec3 p){float q=abs(p.z),t=clamp((p.x+2.46)/3.76*16.,0.,15.999);int i=int(t);vec2 k=mix(uPf[i],uPf[i+1],fract(t));float flanke=step(.5,q);
if(uMuster==1)return kante(p.y-1.0);
if(uMuster==2)return min(min(kante(k.x-p.y),kante(p.y-k.y)),kante(1.29-p.x))*flanke;
if(uMuster==3)return kante((p.x<1.3?k.y:.713)-p.y);
if(uMuster==4)return kante(.085-abs(q-.15));
if(uMuster==5)return max(kante(.17-q),kante(.012-abs(q-.215)));
if(uMuster==6){float a=atan(p.y-.40,q+.001),xs=1.62,u=a*4.6+.9+.16*sin(p.x*4.2+a*3.)*smoothstep(xs,xs-.5,p.x),n=floor(u),f=abs(fract(u)-.5),l=.9+1.25*fract(sin(n*12.7+2.)*43.7),t=(xs-p.x)/l;if(t<0.)return 1.;float b=.5*(1.-pow(t,.62))+.02*sin(p.x*16.);return t>1.?0.:kante(b-f);}
if(uMuster==7)return smoothstep(-2.3,1.9,p.x+.35*(p.y-.6));
if(uMuster==8){vec2 c=vec2(p.x,q>.6?p.y:p.z)/.13;vec2 f=abs(fract(c*.5)-.5)*2.-.5;vec2 w=fwidth(c)+1e-4;vec2 s=clamp(f/w+.5,0.,1.);return s.x*s.y+(1.-s.x)*(1.-s.y);}
if(uMuster==9){vec2 c=vec2(p.x,q>.62?p.y:p.z)/.26;c.x+=.5*mod(floor(c.y),2.);return kante(.30-length(fract(c)-.5));}
if(uMuster==10){float a=p.x*4.,b=p.y*5.+q*3.;return kante(sin(a*2.1+2.4*sin(b*1.3+1.7*sin(a*.9)))+.55*sin(b*3.1+a*1.3)*sin(a*2.7));}
return 0.;}
vec3 faerbe(vec3 c,vec3 p){c=mix(c,uZweit,muster(p));if(uNrAn>.5&&abs(p.z)>.6){vec2 u=vec2((p.x-.17)*sign(p.z),p.y-.50)/.37+.5;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 n=texture2D(uNr,u);c=mix(c,n.rgb*n.rgb,n.a);}}return c;}
`;
let tafel = null; function nummer(n) { uF.uNrAn.value = n ? 1 : 0; if (!n) return; tafel ||= Object.assign(document.createElement('canvas'), { width: 512, height: 512 }); const g = tafel.getContext('2d'); g.clearRect(0, 0, 512, 512); g.fillStyle = '#f6f6f2'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.strokeStyle = g.fillStyle = '#0b0d10'; g.lineWidth = 12; g.beginPath(); g.arc(256, 256, 232, 0, 7); g.stroke(); g.font = '700 320px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 256, 276); uF.uNr.value ||= Object.assign(new T.CanvasTexture(tafel), { anisotropy: 8 }); uF.uNr.value.needsUpdate = true; }
// Stoffe der Netze auf die gewählten Farben bringen. netze: [{ echt, g (Gruppe), stoff (Name) }]
export function streiche(netze, F) {
  uF.uMuster.value = Object.keys(MUSTER).indexOf(F.muster); uF.uZweit.value.set(F.zweit); nummer(F.nummer); const [me, ra, kl, sch] = WERTE[F.art];
  const metall = (m, a) => { const [, c, r] = METALL[a]; m.color.set(c || F.lack); m.metalness = a === 'schwarz' ? .6 : a === 'lack' ? .3 : 1; m.roughness = r; };
  for (const { echt: m, g, stoff: n } of netze) {
    if (m.userData.lack) { m.color.set(F.lack); m.metalness = me; m.roughness = ra; m.clearcoat = kl; m.clearcoatRoughness = .03; if (m.iridescence !== sch) { m.iridescence = sch; m.iridescenceIOR = 1.45; m.iridescenceThicknessRange = [260, 420]; m.needsUpdate = true; } }
    else if (g === 'raeder' && (n === 'chrom' || n === 'felge')) metall(m, F.felge); else if (n === 'nabe') m.color.set(F.lack); else if (n === 'chrom' && (g === 'blech' || g.startsWith('an_') || g === 'neu')) metall(m, F.metall);
    else if (n === 'leder') m.color.set(F.leder); else if (n === 'glas') { const [, c, o] = GLAS[F.glas]; m.color.set(c); m.opacity = o; }
  }
}
