// Bausteine: gerundete Platten, Studiolicht für Metall, Oberflächen, gezeichnete Bilder für Geräte. Aufbau wie bei „Tief im Computer“.
import * as T from '../saturn-v/lib/three.module.min.js';
import { leinwand } from './buehne.js';
const { PI, min, max, floor } = Math; let saat = 11;
export const G = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;      // immer dasselbe Bild
export const kasten = (b, h, t) => new T.BoxGeometry(b, h, t), hdr = (f, k) => new T.Color(f).multiplyScalar(k), std = o => new T.MeshStandardMaterial(o), leucht = (f, k = 3) => new T.MeshBasicMaterial({ color: hdr(f, k) });
export const glas = (o, c = '#cfe4ff') => new T.MeshPhysicalMaterial({ color: c, roughness: .03, transparent: true, opacity: o, envMapIntensity: 1.1, side: T.DoubleSide, depthWrite: false });
export const schein = (f, o) => new T.MeshBasicMaterial({ color: f, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false });
function umriss(b, t, r) { const s = new T.Shape(), x = b / 2, z = t / 2; r = min(r, x, z) * .999; s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.absarc(x - r, -z + r, r, -PI / 2, 0); s.lineTo(x, z - r); s.absarc(x - r, z - r, r, 0, PI / 2); s.lineTo(-x + r, z); s.absarc(-x + r, z - r, r, PI / 2, PI); s.lineTo(-x, -z + r); s.absarc(-x + r, -z + r, r, PI, PI * 1.5); return s; }
export function platte(b, t, h, r = .1, f = .02, ecken = 6) { f = min(f, h * .45); return new T.ExtrudeGeometry(umriss(b - 2 * f, t - 2 * f, max(.001, r - f)), { depth: h - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 2, curveSegments: ecken }).rotateX(-PI / 2).translate(0, f, 0); }      // liegt, unten auf Null
export const tafel = (...a) => platte(...a).rotateX(PI / 2);                      // steht, dem Betrachter zugewandt, hinten auf Null
export function spiegelung(r, szene) {                                          // große weiche Leuchtflächen vor Dunkel, daraus kommen die Lichtkanten auf Metall
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(kasten(a, b, c), new T.MeshBasicMaterial({ color: hdr(f, h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#3a4b66', .8, 0, 0, 0, 44, 30, 44); k('#10151f', .5, 0, -9, 0, 40, .4, 40); k('#f4f8ff', 8, -5, 13, 3, 9, .4, 14); k('#f4f8ff', 5, 9, 13, -4, 4, .4, 18); k('#ffffff', 7, -17, 3, 9, .5, 13, 5); k('#ffffff', 4, 15, 4, 13, 4, 14, .5); k('#a9ccff', 5, 19, 2, -7, .5, 13, 3); k('#a9ccff', 4, -15, 2, -15, 5, 14, .5); k('#dfeaff', 2.6, 10, -5, 18, 9, 10, .5); k('#f2f6ff', 1.5, 1, 4, 20.5, 7, 9, .5); k('#c4d8ff', 1.8, -10, -5, 19, 6, 8, .5); k('#eaf2ff', 2.8, -13, 12, -16, 15, 7, .5);
  const p = new T.PMREMGenerator(r); szene.environment = p.fromScene(s, .012, .1, 60).texture; p.dispose();
}
export const tex = (w, h, f, wdh, roh) => { const t = new T.CanvasTexture(leinwand(w, h, f)); if (!roh) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (wdh) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...wdh); } return t; };
const rausch = (w, h, lang) => tex(w, h, (g, W, H) => { const d = g.createImageData(W, H); for (let y = 0; y < H; y++) { let v = 128; for (let x = 0; x < W; x++) { v = lang ? v * .9 + (90 + zufall() * 76) * .1 + (zufall() - .5) * 9 : 105 + zufall() * 90; const i = (y * W + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } } g.putImageData(d, 0, 0); }, [1, 1], true);
export function stoffe() {
  const korn = rausch(256, 256, false), strich = rausch(512, 512, true); korn.repeat.set(5, 5); strich.repeat.set(1.2, 1.2);
  return {
    stahl: std({ color: '#cdd4dc', metalness: 1, roughness: .28, roughnessMap: strich }), blech: std({ color: '#aeb7c2', metalness: .9, roughness: .46, roughnessMap: korn }), matt: std({ color: '#7d8794', metalness: 1, roughness: .6, roughnessMap: korn }), lack: std({ color: '#dfe6ef', metalness: .15, roughness: .42 }),
    schwarz: std({ color: '#151a22', roughness: .5, metalness: .6, roughnessMap: korn }), graphit: std({ color: '#2a323e', roughness: .55, metalness: .6, roughnessMap: korn }), gummi: std({ color: '#0b0d12', roughness: .7 }), kupfer: std({ color: '#e58a58', metalness: 1, roughness: .32 }), gold: std({ color: '#f0bd62', metalness: 1, roughness: .32 }), faser: std({ color: '#ffd23e', roughness: .4, emissive: '#ffb400', emissiveIntensity: .25 }), blau: std({ color: '#2f7be0', roughness: .4 }), orange: std({ color: '#f08a2c', roughness: .4 }), platine: std({ color: '#0f3a33', roughness: .5, metalness: .2 }),
    kante: leucht('#cfe4ff', 2), gruen: leucht('#59f09a', 2.6), rot: leucht('#ff4a36', 2.4), bernstein: leucht('#ffb02e', 2.4), aus: std({ color: '#1b212b', roughness: .5 }),
  };
}
// Stirnseite eines Servers: Einschübe mit Lochblech und Griffen
export const front = () => tex(1024, 200, (g, w, h) => {
  g.fillStyle = '#1a202a'; g.fillRect(0, 0, w, h); g.fillStyle = '#39434f'; g.fillRect(0, 0, 46, h); g.fillRect(w - 46, 0, 46, h); for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const x = 58 + c * 152, y = 12 + r * 90; g.fillStyle = '#3b4552'; g.fillRect(x, y, 144, 82); g.fillStyle = '#0a0d12'; for (let i = 0; i < 11; i++) for (let j = 0; j < 6; j++) { g.beginPath(); g.arc(x + 16 + i * 10 + (j % 2) * 5, y + 12 + j * 11.500, 4, 0, 7); g.fill(); } g.fillStyle = '#7b8898'; g.fillRect(x + 132, y + 4, 7, 74); }
});
export const lochblech = (f = '#48525f') => tex(128, 128, (g, w) => { g.fillStyle = f; g.fillRect(0, 0, w, w); g.fillStyle = '#07090d'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(16 + i * 32, 16 + j * 32, 9, 0, 7); g.fill(); } }, [3, 3]);
export const fliesen = () => tex(512, 512, (g, w) => { g.fillStyle = '#8d99a8'; g.fillRect(0, 0, w, w); for (let i = 0; i < 5200; i++) { g.fillStyle = zufall() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(20,30,45,.08)'; g.fillRect(zufall() * w, zufall() * w, 2, 2); } g.strokeStyle = '#3c4654'; g.lineWidth = 7; g.strokeRect(0, 0, w, w); }, [1, 1]);
export const schrift = (t, o = {}) => { const { w = 512, h = 128, f = '#fff', b = null, g: gr = 84, r = 0 } = o; return tex(w, h, x => { if (b) { x.fillStyle = b; x.beginPath(); x.roundRect(0, 0, w, h, r); x.fill(); } x.fillStyle = f; x.font = `700 ${gr}px "Barlow Condensed",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + gr * .05); }); };
// Farbe einer Temperatur: 20 Grad blau, um 30 violett, ab 38 rot
const F1 = new T.Color('#3f9dff'), F2 = new T.Color('#c9a2ff'), F3 = new T.Color('#ff4a2a');
export const waerme = (t, c = new T.Color()) => t < 30 ? c.copy(F1).lerp(F2, klemm((t - 21) / 9)) : c.copy(F2).lerp(F3, klemm((t - 30) / 8));
// Linie durch Punkte, die man mit 0 bis 1 abläuft
export function weg(p, spann = .35) { const c = new T.CatmullRomCurve3(p.map(q => V(...q)), false, 'catmullrom', spann), n = max(24, p.length * 14), a = c.getSpacedPoints(n); return { kurve: c, L: c.getLength(), an(k, z) { const x = klemm(k) * n, i = min(n - 1, floor(x)); return z.copy(a[i]).lerp(a[i + 1], x - i); } }; }
export const kabel = (p, dicke, spann = .35, teile) => { const c = new T.CatmullRomCurve3(p.map(q => V(...q)), false, 'catmullrom', spann); return new T.TubeGeometry(c, teile || max(20, p.length * 12), dicke, 10); };
