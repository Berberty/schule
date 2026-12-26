// Bauten fern der Rampe: die Montagehalle (VAB) mit hohem und niedrigem Teil und daneben das Startkontrollzentrum, Stand 1969 (noch ohne Flagge).
// Sie stehen 5 km weit weg; seit die freie Kamera bis dorthin fliegt, sieht man sie auch aus der Nähe. Alles selbst gezeichnet, Maße gerundet.
import * as THREE from 'three';

// Raupenweg zu den Rampen 39A und 39B (x, z in Metern), Verlauf wie in fernkarten.py (CW, CWB); WEG liefert im Shader den Abstand zur Mitte
export const WEGE = [[[120, 0], [1650, 0], [2250, 520], [2440, 1350], [2440, 4530]], [[2440, 2500], [1500, 1900], [-300, 1500], [-1700, 1330], [-2300, 1330]]];
const strecken = WEGE.flatMap(w => w.slice(1).map((b, i) => [w[i], b]));
export const wegWeit = (x, z) => Math.min(...strecken.map(([a, b]) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); }));
export const WEG_DECL = 'float weg(vec2 p,vec2 a,vec2 b){b-=a;p-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}';
export const WEG = p => strecken.map(([a, b]) => `weg(${p},vec2(${a[0]}.,${a[1]}.),vec2(${b[0]}.,${b[1]}.))`).reduce((a, b) => `min(${a},${b})`);

// Umrisse in Weltkoordinaten (Mitte x, z; halbe Breite x, z; Höhe): auch für den Schatten am Boden (welt.js) und die freie Kamera (frei.js)
export const HALLEN = [{x: 2398.5, z: 4590, bx: 67.5, bz: 79, h: 160}, {x: 2507.5, z: 4590, bx: 41.5, bz: 67, h: 64}, {x: 2618, z: 4436, bx: 57.5, bz: 23, h: 23}];

const zufall = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
// Fassade zeichnen: b × h Meter, px Bildpunkte je Meter
function wand(b, h, px, mal) {
  const c = document.createElement('canvas'); c.width = Math.round(b * px); c.height = Math.round(h * px);
  const x = c.getContext('2d'), r = zufall(7 + Math.round(b * 13 + h)); x.scale(px, px); x.translate(0, h); x.scale(1, -1);      // Ursprung unten links, in Metern
  x.fillStyle = '#d6d5cf'; x.fillRect(0, 0, b, h);
  for (let i = 0; i < b / 1.5; i++) { x.fillStyle = r() < .5 ? `rgba(40,44,50,${.02 + .05 * r()})` : `rgba(255,255,255,${.03 + .07 * r()})`; x.fillRect(i * 1.5, 0, 1.5, h); }      // Blechbahnen
  for (let y = 9; y < h; y += 9.1) { x.fillStyle = 'rgba(30,34,40,.10)'; x.fillRect(0, y, b, .35); }      // Stöße der Tafeln
  for (let i = 0; i < b * .5; i++) { const y = h * (.4 + .6 * r()), l = 6 + 40 * r(); x.fillStyle = `rgba(70,62,50,${.02 + .05 * r()})`; x.fillRect(r() * b, y - l, .3 + .9 * r(), l); }      // Laufspuren vom Regen
  mal(x, r);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.MeshStandardMaterial({map: t, roughness: .85, envMapIntensity: .8});
}
// Tor eines Montageplatzes: unten vier Schiebeflügel, darüber sieben Hubtore übereinander
function tor(x, m) {
  x.fillStyle = '#3c4249'; x.fillRect(m - 23.5, 0, 47, 35.5); x.fillRect(m - 12, 35, 24, 104.5);
  x.fillStyle = '#4a5158'; for (let i = 0; i < 4; i++) x.fillRect(m - 22.8 + i * 11.5, .4, 11, 34.4); for (let i = 0; i < 7; i++) x.fillRect(m - 11.3, 36 + i * 14.8, 22.6, 14.1);
  x.fillStyle = 'rgba(20,24,30,.35)'; for (let i = 0; i < 7; i++) for (let k = 1; k < 4; k++) x.fillRect(m - 11.3, 36 + i * 14.8 + k * 3.5, 22.6, .3); for (let i = 0; i < 4; i++) for (let k = 1; k < 7; k++) x.fillRect(m - 22.8 + i * 11.5, k * 5, 11, .3);
}
export function hallen(scene, GY) {
  const g = new THREE.Group(), kasten = ({x, z, bx, bz, h}, seite, stirn, dach, y = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(2 * bx, h, 2 * bz), [stirn, stirn, dach, dach, seite, seite]); o.position.set(x, GY + y + h / 2, z); g.add(o); return o; };
  const [H, N, K] = HALLEN, matt = (c, r = .95) => new THREE.MeshStandardMaterial({color: c, roughness: r}), dach = matt(0xb4b2aa), beton = matt(0xa9a69c), dunkel = matt(0x2b3036, .35);
  const streifen = (x, a, b, h) => { x.fillStyle = 'rgba(66,74,84,.55)'; x.fillRect(a, 0, b, h); };
  // Ost- und Westseite des hohen Teils mit je zwei Toren, davor und dazwischen dunklere Bahnen
  kasten(H, wand(135, 160, 5, x => { streifen(x, 0, 5, 160); streifen(x, 62, 11, 160); streifen(x, 130, 5, 160); tor(x, 34); tor(x, 101); }),
    wand(158, 160, 4, x => { streifen(x, 0, 6, 160); streifen(x, 152, 6, 160); x.fillStyle = 'rgba(236,240,240,.55)'; x.fillRect(38, 40, 28, 112); x.fillRect(92, 40, 28, 112); streifen(x, 72, 14, 160); }), dach);
  kasten(N, wand(83, 64, 5, x => { for (let i = 0; i < 4; i++) { x.fillStyle = '#454b52'; x.fillRect(5 + i * 20, 0, 12, 21); } streifen(x, 0, 83, 2); x.fillStyle = 'rgba(60,68,78,.6)'; x.fillRect(0, 44, 83, 3); }),
    wand(134, 64, 4, x => { x.fillStyle = '#3f454c'; x.fillRect(58, 0, 18, 48); x.fillStyle = 'rgba(60,68,78,.6)'; x.fillRect(0, 44, 134, 3); }), dach);
  // Dachaufbauten und Dachrand
  const auf = (x, z, bx, bz, h, y, m = beton) => kasten({x, z, bx, bz, h}, m, m, m, y);
  for (const s of [-1, 1]) { auf(H.x, H.z + s * 78.4, 67.5, .6, 1.6, 160); auf(H.x + s * 66.9, H.z, .6, 79, 1.6, 160); }
  for (const [x, z, a, b, h] of [[-38, -40, 9, 7, 5], [-38, 36, 9, 7, 5], [30, -40, 8, 7, 5], [30, 38, 8, 7, 5], [0, 0, 5, 26, 4], [52, 0, 4, 9, 7]]) auf(H.x + x, H.z + z, a, b, h, 160);
  for (const [x, z] of [[-20, -30], [10, -30], [-20, 25], [10, 25]]) auf(N.x + x, N.z + z, 6, 5, 3.5, 64);
  // Startkontrollzentrum: heller Betonbau, die Fensterfront des Leitstands schaut nach Osten zu den Rampen; ein gedeckter Gang führt in die Halle
  kasten(K, wand(115, 23, 6, x => { x.fillStyle = '#c9c4b6'; x.fillRect(0, 0, 115, 23); x.fillStyle = '#5a5f62'; for (let i = 0; i < 27; i++) x.fillRect(3 + i * 4.1, 3.5, 2.4, 2.2); }), matt(0xc9c4b6), dach);
  auf(K.x, K.z - 23.6, 50, 1.4, 6.5, 14, dunkel); for (let i = 0; i <= 20; i++) auf(K.x - 50 + i * 5, K.z - 25.2, .35, .5, 8, 13.2, matt(0xd8d4c8)); auf(K.x, K.z - 24.6, 52, 2.6, 1.1, 21, matt(0xd8d4c8));
  auf(2546, 4491, 4, 33, 5, 11); auf(K.x + 20, K.z + 4, 14, 8, 4, 23);
  scene.add(g); return g;
}
