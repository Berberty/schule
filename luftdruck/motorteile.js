// Bauteile eines Kolbenmotors, alles eigene Formen: Kolben, Pleuel, Kurbelkröpfung, Ventil, Nockenwelle, Schnitt durch Block und Kopf. Achse der Kurbelwelle ist x, der Kolben läuft in y.
import * as T from '../saturn-v/lib/three.module.min.js';
import { dreher, leinwand } from './buehne.js';
const { sin, cos, PI, max, min, abs, atan2, hypot } = Math, V2 = (x, y) => new T.Vector2(x, y);
export const NEIGUNG = 22 * PI / 180;

// Feine Oberflächen, alles gerechnet: Korn von Gussteilen, Schleifspuren, Kreuzschliff der Laufbahn
function muster(art) {
  const t = new T.CanvasTexture(leinwand(256, 256, g => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256); let z = 11; const zu = () => (z = z * 16807 % 2147483647) / 2147483647;
    if (art === 'korn') for (let i = 0; i < 5200; i++) { const h = 90 + zu() * 90 | 0; g.fillStyle = `rgba(${h},${h},${h},.5)`; g.beginPath(); g.arc(zu() * 256, zu() * 256, .6 + zu() * 1.7, 0, 7); g.fill(); }
    if (art === 'schliff') for (let i = 0; i < 700; i++) { const h = 70 + zu() * 120 | 0; g.fillStyle = `rgba(${h},${h},${h},.4)`; g.fillRect(0, zu() * 256, 256, .5 + zu() * 1.2); }
    if (art === 'carbon') for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const q = (i + j) % 4 < 2, v = q ? g.createLinearGradient(i * 16, 0, i * 16 + 16, 0) : g.createLinearGradient(0, j * 16, 0, j * 16 + 16); v.addColorStop(0, '#15181d'); v.addColorStop(.5, q ? '#454b55' : '#2c3138'); v.addColorStop(1, '#15181d'); g.fillStyle = v; g.fillRect(i * 16, j * 16, 16, 16); }
    if (art === 'kreuz') { g.lineWidth = .9; for (let i = 0; i < 260; i++) { const h = 60 + zu() * 140 | 0, x = zu() * 512 - 256, d = i % 2 ? 1 : -1; g.strokeStyle = `rgba(${h},${h},${h},.55)`; for (const o of [0, 512]) { g.beginPath(); g.moveTo(x + (d < 0 ? 256 : 0) + o, 0); g.lineTo(x + (d < 0 ? 256 : 0) + o + d * 440, 256); g.stroke(); } } }
  })); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (art === 'carbon') t.colorSpace = T.SRGBColorSpace; return t;
}
export const stoffe = () => {
  const s = o => new T.MeshStandardMaterial(o), p = o => new T.MeshPhysicalMaterial(o), korn = muster('korn'), schliff = muster('schliff'), kreuz = muster('kreuz'), carbon = muster('carbon'); carbon.repeat.set(1.1, 1.1); korn.repeat.set(.9, .9); schliff.repeat.set(1.7, 1.7); kreuz.repeat.set(3, 2);
  return {
    alu: s({ color: '#c9ced4', metalness: 1, roughness: .34 }), schnitt: s({ color: '#c6cad0', metalness: .62, roughness: .4, bumpMap: schliff, bumpScale: .05 }),      // frisch gefräste Schnittflächen
    guss: s({ color: '#5b626b', metalness: .75, roughness: .62, bumpMap: korn, bumpScale: 1.6, side: T.DoubleSide }), stahl: s({ color: '#e6e8eb', metalness: 1, roughness: .16 }), schmiede: s({ color: '#858b93', metalness: 1, roughness: .38, bumpMap: korn, bumpScale: .5 }), blank: s({ color: '#d5d8dc', metalness: 1, roughness: .27, bumpMap: schliff, bumpScale: .12 }),
    ring: s({ color: '#23272d', metalness: .9, roughness: .28 }), lauf: s({ color: '#b4babf', metalness: 1, roughness: .3, bumpMap: kreuz, bumpScale: .5, side: T.DoubleSide }), feder: s({ color: '#dfe2e6', metalness: 1, roughness: .2 }), schwarz: p({ color: '#0e1116', roughness: .38, metalness: .3, clearcoat: .8, clearcoatRoughness: .18, bumpMap: korn, bumpScale: .3 }),
    carbon: p({ map: carbon, roughness: .45, metalness: .3, clearcoat: 1, clearcoatRoughness: .06 }), tisch: s({ color: '#0c0f14', roughness: .62, metalness: .1 }), rohr: p({ color: '#dfeaff', roughness: .05, transparent: true, opacity: .16, envMapIntensity: 1.6, side: T.DoubleSide, depthWrite: false }), heiss: s({ color: '#8a6a52', metalness: 1, roughness: .42, bumpMap: korn, bumpScale: .8, side: T.DoubleSide }),
    keramik: p({ color: '#f3f3f0', roughness: .25, clearcoat: 1, clearcoatRoughness: .08 }), bronze: s({ color: '#c58a4a', metalness: 1, roughness: .28 }), dichtung: s({ color: '#b5623a', metalness: 1, roughness: .35 }), oel: p({ color: '#7a4a08', roughness: .04, metalness: .25, transparent: true, opacity: .8, clearcoat: 1, envMapIntensity: 1.5 }), wasser: p({ color: '#1f7fd6', roughness: .1, transmission: 0, clearcoat: 1, emissive: '#0b3f86', emissiveIntensity: .5 }), kante: new T.MeshBasicMaterial({ color: '#dfeaff', toneMapped: false }), kolben: s({ color: '#e4e6e9', metalness: 1, roughness: .26 }), graphit: s({ color: '#2b2f35', metalness: .5, roughness: .55 }),
  };
};
export function schraube(st, m, x, y, z, o, gr = .1, um = 0) { const g = new T.Group(); g.position.set(x, y, z); g.rotation.x = um; o.add(g); m(dreher([[0, 0], [gr * 1.45, 0], [gr * 1.5, gr * .1], [gr * 1.45, gr * .25], [gr * 1.05, gr * .3], [gr, gr * .4], [gr, gr * 1.35], [gr * .9, gr * 1.5], [gr * .62, gr * 1.5], [gr * .6, gr * .8], [0, gr * .8]], 24), st.stahl, 0, 0, 0, g); return g; }      // Zylinderschraube mit Bund
// Umriss aus [z, y] quer zur Kurbelwelle, von x = a bis x = b ausgezogen
export function schnitt(punkte, a, b, loecher = [], fase = .02) {
  const f = q => q.map(([z, y]) => V2(-z, y)), s = new T.Shape(f(punkte)); s.holes = loecher.map(l => new T.Path(f(l)));
  return new T.ExtrudeGeometry(s, { depth: b - a - 2 * fase, bevelEnabled: fase > 0, bevelSize: fase, bevelThickness: fase, bevelSegments: 2, bevelOffset: -fase, curveSegments: 24 }).rotateY(PI / 2).translate(a + fase, 0, 0);
}
export const bogen = (p0, c, p1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]; });
const kreis = (x, y, r, n = 40, a = 0, b = 2 * PI) => Array.from({ length: n }, (_, i) => { const w = a + (b - a) * i / (n - (abs(b - a) > 6.28 ? 0 : 1)); return [x + r * cos(w), y + r * sin(w)]; });

export function kolben(st, m) {                                                  // Null in der Mitte des Bolzens
  const g = new T.Group(), R = .985, k = .6, p = [[0, k - .05], [.55, k - .05], [.72, k], [R - .03, k], [R, k - .03], [R, k - .1]];
  for (const y of [k - .1, k - .23, k - .36]) p.push([R, y], [R - .07, y], [R - .07, y - .06], [R, y - .06]); p.push([R, .1], [R - .02, -.42], [R - .1, -.45], [R - .13, .1], [0, .12]); m(dreher(p, 128), st.kolben, 0, 0, 0, g);
  for (const y of [k - .13, k - .26, k - .39]) m(new T.TorusGeometry(R - .025, .03, 8, 96).rotateX(PI / 2), st.ring, 0, y, 0, g);
  return g;
}
export function pleuel(st, m, L) {                                               // Null am Bolzen oben, Kurbelzapfen bei y = -L
  const g = new T.Group(), a = .3, b = .56, w = 1.05, rechts = [[.2, -.42], [.2, -L + .72]], umriss = [...kreis(0, 0, a, 24, -.9, PI + .9), [-.17, -.5], [-.21, -L + .78], ...kreis(0, -L, b, 70, PI - w, 2 * PI + w), [.21, -L + .78], [.17, -.5]];
  m(schnitt(umriss, -.17, .17, [kreis(0, 0, .19), kreis(0, -L, .385)], .03), st.schmiede, 0, 0, 0, g);
  const feld = [[-.09, -.55], [.09, -.55], [.12, -L + .8], [-.12, -L + .8]]; for (const s of [-1, 1]) m(schnitt(feld, s * .172 - .004, s * .172 + .004, [], 0), st.graphit, 0, 0, 0, g).castShadow = false;      // vertiefter Steg
  for (const s of [-1, 1]) { m(new T.BoxGeometry(.3, .56, .2), st.schmiede, 0, -L, s * .52, g); schraube(st, m, 0, -L - .28, s * .53, g, .075, PI); m(new T.BoxGeometry(.36, .012, .3), st.ring, 0, -L, s * .5, g); } m(new T.CylinderGeometry(.185, .185, 1.5, 32).rotateZ(PI / 2), st.stahl, 0, 0, 0, g); m(dreher([[.385, -.18], [.42, -.18], [.42, .18], [.385, .18]], 48).rotateZ(PI / 2), st.bronze, 0, -L, 0, g);
  return g;
}
export function kroepfung(st, m, K, breite) {                                    // Zapfen oben bei y = K. Rückgabe: Gruppe und die vordere Wange, die man zum Hineinsehen ausblendet
  const g = new T.Group(), vorn = new T.Group(), zap = (l, r, x, y, o) => m(new T.CylinderGeometry(r, r, l, 56).rotateZ(PI / 2), st.blank, x, y, 0, o); g.add(vorn);
  const um = [...kreis(0, K, .52, 50, .25, PI - .25), [-.62, .25], ...kreis(0, -.1, 1.32, 90, PI + .28, 2 * PI - .28), [.62, .25]];
  zap(.62, .37, 0, K, g); for (const [s, o] of [[-1, g], [1, vorn]]) { m(schnitt(um, s * .45 - .14, s * .45 + .14, [], .045), [st.blank, st.schmiede], 0, 0, 0, o); m(new T.CylinderGeometry(.13, .13, .012, 28).rotateZ(PI / 2), st.ring, s * .592, -.85, .42, o); m(new T.CylinderGeometry(.13, .13, .012, 28).rotateZ(PI / 2), st.ring, s * .592, -.85, -.42, o);      // Wuchtbohrungen
     zap(breite / 2 - .59, .42, s * (breite / 4 + .295), 0, o); }
  return { g, vorn };
}
export function ventil(st, m, stoff) {                                           // Null in der Mitte des Tellers, Schaft in +y
  const g = new T.Group(); m(dreher([[0, -.04], [.36, -.04], [.4, 0], [.4, .04], [.3, .1], [.12, .24], [.065, .42], [.055, .6], [.055, 2.62], [0, 2.62]], 40), stoff, 0, 0, 0, g); m(dreher([[.05, 2.4], [.27, 2.4], [.29, 2.44], [.27, 2.5], [.05, 2.5]], 32), st.stahl, 0, 0, 0, g); m(dreher([[0, 2.62], [.27, 2.62], [.3, 2.65], [.3, 2.7], [0, 2.7]], 32), st.stahl, 0, 0, 0, g); return g;
}
export const feder = l => { const n = 5.5, p = []; for (let i = 0; i <= 90; i++) { const w = i / 90 * n * 2 * PI; p.push(new T.Vector3(.2 * cos(w), i / 90 * l, .2 * sin(w))); } return new T.TubeGeometry(new T.CatmullRomCurve3(p), 180, .032, 7); };
export function nocken(dauer, hoch) {                                            // Umriss genau so, dass er das Ventil wie in physik.js öffnet. Nase zeigt nach +y
  const p = [], h = dauer / 4 * PI / 180; for (let i = 0; i < 180; i++) { const w = i / 180 * 2 * PI, d = min(w, 2 * PI - w), r = .3 + (d < h ? hoch * cos(d / h * PI / 2) ** 2 : 0); p.push([r * sin(w), r * cos(w)]); } return p;
}
export function zahnrad(r, n, d) { const s = new T.Shape(); for (let i = 0; i < n * 4; i++) { const w = i / n / 4 * 2 * PI, q = i % 4 < 2 ? r : r - .09; s[i ? 'lineTo' : 'moveTo'](q * cos(w), q * sin(w)); } for (let k = 0; k < 5; k++) { const l = new T.Path(), w = k / 5 * 2 * PI, a = r * .56; l.absarc(a * cos(w), a * sin(w), r * .2, 0, 2 * PI, true); s.holes.push(l); } return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1, curveSegments: 20 }).rotateY(PI / 2); }
// Kette um mehrere Räder: konvexe Hülle der Kreise [z, y, r], daraus gleich lange Glieder
export function kettenbahn(raeder, n) {
  const p = raeder.flatMap(([x, y, r]) => kreis(x, y, r, 160)).sort((a, b) => a[0] - b[0] || a[1] - b[1]), k = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = q => { const u = []; for (const c of q) { while (u.length > 1 && k(u[u.length - 2], u[u.length - 1], c) <= 0) u.pop(); u.push(c); } u.pop(); return u; }, u = [...h(p), ...h([...p].reverse())], s = [0];
  for (let i = 1; i <= u.length; i++) s.push(s[i - 1] + hypot(u[i % u.length][0] - u[i - 1][0], u[i % u.length][1] - u[i - 1][1])); const L = s[u.length]; let j = 0;
  return { L, ort: t => { t = (t % L + L) % L; if (s[j] > t) j = 0; while (s[j + 1] < t) j++; const a = u[j], b = u[(j + 1) % u.length], f = (t - s[j]) / (s[j + 1] - s[j]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, atan2(b[1] - a[1], b[0] - a[0])]; } };
}
// Laufrad eines Turboladers, Achse z, die weite Seite bei z = 0, die Nase bei z = 1
export function laufrad(st, m, stoff, n = 11) {
  const g = new T.Group(), hub = u => .13 + .72 * (1 - u) ** 2.4, aus = u => .62 + .36 * (1 - u) ** 2; m(dreher([[0, -.06], [.95, -.06], [.97, -.03], ...Array.from({ length: 15 }, (_, i) => [hub(i / 14), i / 14 * .86]), [.1, .98], [0, 1]], 48).rotateX(PI / 2), stoff, 0, 0, 0, g);
  const p = [], ix = [], A = 12, C = 5; for (let i = 0; i <= A; i++) for (let j = 0; j <= C; j++) { const u = i / A, r = hub(u) - .02 + (aus(u) - hub(u) + .02) * j / C, w = .95 * u ** 1.5 - .35 * (1 - u) * j / C; p.push(r * cos(w), r * sin(w), u * .84); if (i < A && j < C) { const a = i * (C + 1) + j; ix.push(a, a + 1, a + C + 1, a + 1, a + C + 2, a + C + 1); } }
  const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3)); b.setIndex(ix); b.computeVertexNormals(); const zwei = stoff.clone(); zwei.side = T.DoubleSide; for (let k = 0; k < n; k++) m(b, zwei, 0, 0, 0, g).rotation.z = k / n * 2 * PI; return g;
}
