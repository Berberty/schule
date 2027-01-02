// Formwerkstatt: verbiegt das ganze Auto weich. Erst die Regler (formel.glsl), dann die Züge mit dem Finger. Dieselbe Rechnung in JavaScript (Maße, Prüfung) und in der Grafikkarte. Meter, x nach vorn, y nach oben, z rechts.
import { rechne, QUELLE, NAMEN } from './formel.js';
export const REGLER = {      // Name, kleinster und größter Wert in cm (oder der genannten Einheit), Wort links und rechts
  haube: ['Haube', -8, 45, 'kürzer', 'länger'], front: ['Nase', -6, 22, 'flacher', 'spitzer'], scheibe: ['Scheibe', -30, 16, 'flacher', 'steiler'], dach: ['Dach', -14, 20, 'flacher', 'höher'], schmal: ['Dachbreite', -12, 22, 'breiter', 'schmaler', '%'], kabine: ['Innenraum', -12, 45, 'kürzer', 'länger'], kombi: ['Dachende', -60, 18, 'Kombi', 'Coupé'],
  heck: ['Heck', -18, 50, 'kürzer', 'länger'], flossen: ['Flossen', -6, 32, 'kleiner', 'größer'], keil: ['Keil', -9, 14, 'Nase hoch', 'Heck hoch'], breite: ['Breite', -14, 24, 'schmaler', 'breiter'], taille: ['Taille', -7, 12, 'bauchig', 'schlank', '%'], tief: ['Fahrwerk', -4, 14, 'tiefer', 'höher'],
  rad: ['Räder', -3, 6, 'kleiner', 'größer'], vorn: ['Vorderachse', -16, 16, 'zurück', 'nach vorn'], hinten: ['Hinterachse', -16, 16, 'zurück', 'nach vorn'], strom: ['Stromlinie', 0, 100, 'kantiger', 'glatter', '%'], wind: ['Windkanal', 0, 100, 'wie gezeichnet', 'optimiert', '%'] };
// NULL: Norberts Form (02.01.2027), der Ausgangspunkt der Werkstatt. Alle Werte stehen gegenüber der alten Form des gläsernen Autos, angezeigt wird der Unterschied zu NULL.
export const NULL = { strom: 29, wind: 100, haube: 15, front: 12, scheibe: 0, dach: 0, schmal: 0, kabine: 12, kombi: 0, heck: -12, flossen: -6, keil: 0, breite: 12, taille: 0, tief: -4, rad: 0, vorn: 0, hinten: 0 };
const k01 = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
// Regler in Metern (cm und Prozent durch 100)
export const biege = ([x, y, z], w, rad = false) => rechne(x, y, z, w, rad ? 1 : 0);
// ---------- Züge mit dem Finger: [x, y, z, dx, dy, dz, R]. Jeder Zug schiebt eine Kugel vom Halbmesser R weich mit, rechts und links gleich. Nacheinander gerechnet, darum faltet sich nichts ----------
export const ZUEGE = 128, kern = (dx, dy, dz, R) => { const k = Math.max(0, 1 - (dx * dx + dy * dy + dz * dz) / (R * R)); return k * k * k; };
export function ziehe(p, Z) { let [x, y, z] = p; for (const [cx, cy, cz, dx, dy, dz, R] of Z) { const a = kern(x - cx, y - cy, z - cz, R), b = kern(x - cx, y - cy, z + cz, R); if (a + b === 0) continue; x += dx * (a + b); y += dy * (a + b); z += dz * (a - b); } return [x, y, z]; }
const ANKER = [[1.40, .345, .80], [-1.36, .345, .77]], boden = y => y < .10 ? .10 - .055 * (1 - Math.exp((y - .10) / .055)) : y;
// Wie weit die Räder mitgehen: [vorn x, z, hinten x, z]. Auf der Straße bleiben sie immer
export const mitRad = (w, Z) => ANKER.flatMap(a => { const b = biege(a, w, true), c = ziehe(b, Z); return [c[0] - b[0], c[2] - b[2]]; });
export function ort(p, w, Z, R, starr) {
  const vorn = p[0] > 0, a = ANKER[vorn ? 0 : 1], i = vorn ? 0 : 2, g = Math.sign(p[2]); if (starr) { const b = biege([a[0], a[1], a[2] * g], w, true), f = 1 + w.rad / .345; return [b[0] + (p[0] - a[0]) * f + R[i], b[1] + (p[1] - a[1]) * f, b[2] + p[2] - a[2] * g + R[i + 1] * g]; }
  const b = biege(p, w), c = Z.length ? ziehe(b, Z) : b, q = Math.abs(p[2]), m = Z.length ? (1 - k01(.43, .63, Math.hypot(p[0] - a[0], p[1] - a[1]))) * k01(.42, .60, q) : 0; if (m) { c[0] += (b[0] + R[i] - c[0]) * m; c[1] += (b[1] - c[1]) * m; c[2] += (b[2] + R[i + 1] * g - c[2]) * m; } c[1] = boden(c[1]); return c;
}
export const GLSL = `uniform float ${NAMEN.map(n => 'w' + n[0].toUpperCase() + n.slice(1)).join(',')},starr,uOffen,uEbene;uniform int uZahl;uniform vec4 uRadMit;uniform highp sampler2D uZug;uniform highp sampler2D uTeile;attribute float aTeil;varying float vTeil;varying vec3 vOrt;vec4 gA,gB,gC;
vec3 biege(vec3 p,float rad){float x=p.x,y=p.y,z=p.z;
${QUELLE}
return vec3(x,y,z);}
vec3 ziehe(vec3 p){for(int i=0;i<uZahl;i++){vec4 c=texelFetch(uZug,ivec2(0,i),0);vec3 u=p-c.xyz,v=p-c.xyz*vec3(1.,1.,-1.);float h=1./(c.w*c.w),a=max(0.,1.-dot(u,u)*h),b=max(0.,1.-dot(v,v)*h);a=a*a*a;b=b*b*b;p+=texelFetch(uZug,ivec2(1,i),0).xyz*vec3(a+b,a+b,a-b);}return p;}
vec3 forme(vec3 p){vec2 A=p.x>0.?vec2(1.40,.345):vec2(-1.36,.345),M=p.x>0.?uRadMit.xy:uRadMit.zw;float g=sign(p.z);if(starr>.5){vec3 a=vec3(A,(p.x>0.?.80:.77)*g);vec3 b=biege(a,1.);float f=1.+wRad/.345;return b+vec3((p.xy-A)*f,p.z-a.z)+vec3(M.x,0.,M.y*g);}
vec3 b=biege(p,0.);if(uZahl>0){float m=(1.-smoothstep(.43,.63,distance(p.xy,A)))*smoothstep(.42,.60,abs(p.z));b=mix(ziehe(b),b+vec3(M.x,0.,M.y*g),m);}if(b.y<.10)b.y=.10-.055*(1.-exp((b.y-.10)/.055));return b;}
// Was jedes Teil ausmacht, steht in einer Tabelle (eine Zeile je Teil): Weg und Stufe, Einzelweg und sichtbar, Weg beim Laien und Baugruppe
void hole(){int n=int(aTeil+.5);gA=texelFetch(uTeile,ivec2(0,n),0);gB=texelFetch(uTeile,ivec2(1,n),0);gC=texelFetch(uTeile,ivec2(2,n),0);vTeil=gA.w<-.5?-1.:uEbene>.5?aTeil:gC.w;}
vec3 weg(){return mix(gC.xyz,gA.xyz,uEbene)*(gA.w<.5?smoothstep(0.,.26,uOffen):gA.w<1.5?smoothstep(.14,.50,uOffen):smoothstep(.38,.78,uOffen))+uEbene*gB.xyz*smoothstep(.68,1.,uOffen);}`;
// dieselbe Rechnung für einen Punkt in JavaScript: teil = { weg, einzel, stufe }
export function stell(p, f, u, teil, starr) { const o = ort(p, f.w, f.Z, f.R, starr), q = teil.stufe < .5 ? k01(0, .26, u) : teil.stufe < 1.5 ? k01(.14, .50, u) : k01(.38, .78, u), e = k01(.68, 1, u); return o.map((v, i) => v + teil.weg[i] * q + teil.einzel[i] * e); }
export const text = c => Object.keys(REGLER).filter(n => n !== 'wind' && Math.round(c[n] - NULL[n])).map(n => { const d = Math.round(c[n] - NULL[n]); return `${REGLER[n][0]} ${Math.abs(d)} ${REGLER[n][5] || 'cm'} ${REGLER[n][d > 0 ? 4 : 3]}`; }).join(', ');
