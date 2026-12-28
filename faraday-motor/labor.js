// Heutiges Labor für beide Faraday-Versuche (Motor und Induktion): kühles Licht, Edelstahl, runde Lochplatte mit Lichtkante, Netzgerät mit digitaler Anzeige. Eigener Entwurf, im Aussehen passend zu physik/pound-rebka und physik/bell-innsbruck.
import * as T from '../saturn-v/lib/three.module.min.js';
import { dreher, leinwand } from './buehne.js';
const { min, PI } = Math, G = PI / 180, std = o => new T.MeshStandardMaterial(o), leucht = f => new T.MeshBasicMaterial({ color: f, toneMapped: false }), SCHRIFT = '"Barlow Condensed","Arial Narrow",sans-serif';
export const quader = (b, h, t) => new T.BoxGeometry(b, h, t);
export function platte(b, t, h, r = .1, f = .02) {                              // Kasten mit runden Ecken und Fase, unten auf Null
  const s = new T.Shape(), x = b / 2 - f, z = t / 2 - f; r = min(r, x, z); s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
  return new T.ExtrudeGeometry(s, { depth: h - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 2, curveSegments: 10 }).rotateX(-PI / 2).translate(0, f, 0);
}
export function spiegelung(r, szene) {                                          // große Leuchtfelder: Blanker Stahl spiegelt klare Streifen
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(quader(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#46536a', .5, 0, 0, 0, 40, 26, 40); k('#1c2430', .6, 0, -9, 0, 40, .4, 40); for (const x of [-12, -4, 4, 12]) k('#eef5ff', 7, x, 12, 0, 2, .4, 26); k('#ffffff', 6, -14, 3, 13, 2, 12, .5); k('#ffffff', 3.4, 12, 2, 16, 3, 11, .5); k('#a9ccff', 3, 19, 3, -4, .5, 11, 3); k('#a9ccff', 3, -19, 3, -6, .5, 11, 3); k('#0b1018', 1, 2, 0, 18, 6, 14, .5);
  const p = new T.PMREMGenerator(r); szene.environment = p.fromScene(s, .015, .1, 60).texture; p.dispose();
}
export function laborlicht(r, szene) {
  spiegelung(r, szene); szene.environmentIntensity = .95; const bg = szene.background = new T.CanvasTexture(leinwand(256, 256, (g, w) => { const v = g.createRadialGradient(w * .5, w * .42, 0, w * .5, w * .42, w * .72); v.addColorStop(0, '#22375c'); v.addColorStop(.5, '#101c35'); v.addColorStop(1, '#060a15'); g.fillStyle = v; g.fillRect(0, 0, w, w); })); bg.colorSpace = T.SRGBColorSpace;
  const l = new T.SpotLight('#f3f8ff', 1500, 60, 26 * G, .7, 2); l.position.set(10, 16, 12); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0006; l.shadow.normalBias = .03; const b = new T.DirectionalLight('#7fb0ff', 1.1); b.position.set(-8, 7, -9); szene.add(l, l.target, b, new T.HemisphereLight('#b9d0f5', '#1c2636', .5));
}
export const laborstoffe = () => ({
  stahl: std({ color: '#d3dae2', metalness: 1, roughness: .24 }), matt: std({ color: '#a9b3bf', metalness: 1, roughness: .44 }), weiss: std({ color: '#d3dbe6', roughness: .34, metalness: .05 }), schwarz: std({ color: '#161b23', roughness: .42, metalness: .55 }), graphit: std({ color: '#2c3542', roughness: .5, metalness: .6 }),
  kabel: std({ color: '#3a4658', roughness: .5 }), kabel2: std({ color: '#8a99ad', roughness: .5 }), plus: std({ color: '#c8321f', roughness: .4 }), minus: std({ color: '#2358b8', roughness: .4 }), kante: leucht('#7db4ff'), gruen: leucht('#7ff0a8'),
});
export function tisch(m, st, radius) {                                          // runde Lochplatte aus schwarzem Aluminium, Oberseite auf Null, darunter ihr Schein
  const t = new T.CanvasTexture(leinwand(64, 64, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#05070a'; g.beginPath(); g.arc(32, 32, 9, 0, 7); g.fill(); g.strokeStyle = '#c8d2de'; g.lineWidth = 2; g.stroke(); })); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(radius * 3, radius * 3); t.anisotropy = 8; t.colorSpace = T.SRGBColorSpace; const R = radius;
  m(dreher([[0, -.36], [R - .1, -.36], [R, -.3], [R, -.06], [R - .05, -.004], [0, -.004]], 128), st.schwarz); m(new T.CircleGeometry(R - .07, 96).rotateX(-PI / 2), std({ color: '#39434f', map: t, roughness: .4, metalness: .6 })).castShadow = false; m(new T.TorusGeometry(R + .01, .035, 8, 160).rotateX(PI / 2), st.kante, 0, -.18, 0).castShadow = false;
  const s = new T.CanvasTexture(leinwand(256, 256, g => { const v = g.createRadialGradient(128, 128, 70, 128, 128, 128); v.addColorStop(0, 'rgba(80,140,255,.42)'); v.addColorStop(1, 'rgba(80,140,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 256, 256); })), e = m(new T.CircleGeometry(R * 1.72, 64).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: s, transparent: true, depthWrite: false, toneMapped: false }), 0, -.42, 0); e.castShadow = e.receiveShadow = false;
}
export function schraube(m, st, x, y, z, o) { m(new T.CylinderGeometry(.095, .095, .1, 18), st.stahl, x, y + .05, z, o); m(new T.CylinderGeometry(.05, .05, .02, 6), st.schwarz, x, y + .1, z, o).castShadow = false; }
// Polklemme: farbiger Kragen auf Stahl, steht auf ihrer Unterseite
export function klemme(m, st, farbe, x, y, z, o) { m(dreher([[0, 0], [.2, 0], [.2, .08], [.1, .1], [.1, .3], [0, .3]], 32), st.stahl, x, y, z, o); m(dreher([[.1, .12], [.17, .12], [.19, .15], [.19, .34], [.16, .38], [0, .38]], 32), farbe, x, y, z, o); m(new T.CylinderGeometry(.07, .07, .1, 20), st.stahl, x, y + .42, z, o); }
// Leuchtanzeige: eine Fläche, die einen Messwert zeigt. schreib(text, einheit) zeichnet nur, wenn sich etwas ändert.
export function anzeige(b, h, farbe = '#8fe6ff') {
  const W = 512, H = Math.round(512 * h / b), c = leinwand(W, H, () => {}), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const e = new T.Mesh(new T.PlaneGeometry(b, h), new T.MeshBasicMaterial({ map: t, toneMapped: false })); let alt = '';
  e.schreib = (text, einheit = '', f = farbe) => { const s = text + '|' + einheit + f; if (s === alt) return false; alt = s; const g = c.getContext('2d'); g.fillStyle = '#071226'; g.fillRect(0, 0, W, H); g.fillStyle = f; g.textBaseline = 'middle'; g.textAlign = 'right'; g.font = `700 ${H * .86}px ${SCHRIFT}`; g.fillText(text, W * (einheit ? .74 : .94), H * .55); g.textAlign = 'left'; g.font = `600 ${H * .52}px ${SCHRIFT}`; g.fillText(einheit, W * .79, H * .62); t.needsUpdate = true; return true; };
  e.neu = () => { const [a, b] = alt.split('|'); alt = ''; e.schreib(a, b.replace(/#.*/, '')); }; return e;
}
