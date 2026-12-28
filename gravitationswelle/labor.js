// Das Gerät im heutigen Labor: Vakuumkammern und Strahlrohre aus Edelstahl, zum Hineinschauen aufgeschnitten, Glasspiegel an Glasfasern, Laser und Lichtsensor, heller Boden und Wandtafeln eines Reinraums. Alles selbst modelliert, nach der Bauweise heutiger Detektoren, stark vereinfacht.
import * as T from '../saturn-v/lib/three.module.min.js';
import { bauer, dreher, leitung, leinwand } from './buehne.js';
const { PI, sin, cos, atan2 } = Math, V = (x, y, z) => new T.Vector3(x, y, z);
const std = o => new T.MeshStandardMaterial(o);

// Kühles Licht aus großen Leuchtfeldern an der Decke, damit blanker Stahl klare Streifen spiegelt
export function laborlicht(r, szene) {
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#56616f', .55, 0, 0, 0, 40, 26, 40); k('#2a313b', .6, 0, -9, 0, 40, .4, 40); for (const x of [-12, -4, 4, 12]) k('#f2f7ff', 7, x, 12, 0, 2.2, .4, 26); k('#ffffff', 5, -14, 3, 13, 2, 11, .5); k('#ffffff', 3, 11, 2, 16, 3, 10, .5); k('#cfe2ff', 2.4, 19, 3, -4, .5, 10, 3); k('#cfe2ff', 2.4, -19, 3, -6, .5, 10, 3); k('#0d1218', 1, 2, 0, 18, 6, 14, .5); k('#e6f0ff', 1.6, 0, 4, -19, 26, .8, .5);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .015, .1, 60).texture; szene.environment = t; p.dispose();
  const l = new T.SpotLight('#f4f8ff', 1500, 70, .5, .8, 2); l.position.set(9, 19, 11); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0006; l.shadow.normalBias = .03; const b = new T.DirectionalLight('#9dbdf0', .6); b.position.set(-8, 7, -9); szene.add(l, l.target, b); return { l, b };
}
export const laborstoffe = () => ({
  stahl: std({ color: '#cdd4dc', metalness: 1, roughness: .27, side: T.DoubleSide }), alu: std({ color: '#c3ccd6', metalness: .85, roughness: .38 }), matt: std({ color: '#aeb7c1', metalness: 1, roughness: .46 }), innen: std({ color: '#98a3b0', metalness: .5, roughness: .36, side: T.DoubleSide }),
  weiss: std({ color: '#dfe5ec', roughness: .42, metalness: .05 }), schwarz: std({ color: '#14181e', roughness: .5, metalness: .3 }), blau: std({ color: '#2f5fae', roughness: .45 }), boden: std({ color: '#2b323b', roughness: .36, metalness: .05 }), kabel: std({ color: '#d8dee6', roughness: .55 }),
  glas: new T.MeshPhysicalMaterial({ color: '#dff0ff', roughness: .03, metalness: 0, transparent: true, opacity: .12, envMapIntensity: 1.5, side: T.DoubleSide, depthWrite: false }),
});
/** Reinraum: glatter Boden mit Fugen und gebogene Wand aus Tafeln, die verschwindet, wenn der Blick ins All geht */
export function raum(szene, st) {
  const m = bauer(szene), bt = new T.CanvasTexture(leinwand(512, 512, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.strokeStyle = '#aab3bf'; g.lineWidth = 3; g.strokeRect(0, 0, w, w); })); bt.wrapS = bt.wrapT = T.RepeatWrapping; bt.repeat.set(20, 20); bt.anisotropy = 8; st.boden.map = bt; bt.colorSpace = T.SRGBColorSpace;
  m(new T.CircleGeometry(40, 96).rotateX(-PI / 2), st.boden).castShadow = false;
  const wt = new T.CanvasTexture(leinwand(512, 1024, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#10151d'); v.addColorStop(.55, '#26303d'); v.addColorStop(1, '#36424f'); g.fillStyle = v; g.fillRect(0, 0, w, h); g.strokeStyle = '#121820'; g.lineWidth = 4; for (const y of [0, h * .36, h * .68]) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.beginPath(); g.moveTo(0, 0); g.lineTo(0, h); g.stroke(); g.fillStyle = '#2a3440'; g.fillRect(0, h * .965, w, h * .012); g.fillStyle = '#1a212b'; g.fillRect(0, h * .977, w, h * .023); }));
  wt.wrapS = T.RepeatWrapping; wt.repeat.set(14, 1); wt.colorSpace = T.SRGBColorSpace; wt.anisotropy = 4;
  const wand = new T.Mesh(new T.CylinderGeometry(19, 19, 17, 96, 1, true, PI * .42, PI * 1.16), new T.MeshBasicMaterial({ map: wt, side: T.BackSide, transparent: true, depthWrite: false, toneMapped: false })); wand.position.y = 8.5; wand.renderOrder = -8; szene.add(wand);
  // Schaltschränke vor der Wand: dunkle Front mit Einschüben und kleinen Leuchten
  let z = 5; const zu = () => (z = (z * 16807) % 2147483647) / 2147483647, ft = new T.CanvasTexture(leinwand(256, 512, (g, w, h) => { g.fillStyle = '#1b222c'; g.fillRect(0, 0, w, h); for (let y = 16; y < h - 20;) { const b = 18 + Math.floor(zu() * 3) * 16; g.fillStyle = zu() < .5 ? '#262f3b' : '#303b49'; g.fillRect(14, y, w - 28, b - 4); if (b > 30) { g.fillStyle = '#141a22'; for (let x = 28; x < 130; x += 9) g.fillRect(x, y + 6, 4, b - 16); } for (let i = 0; i < 6; i++) if (zu() < .6) { g.fillStyle = zu() < .7 ? '#5fd0a0' : '#7fb4ff'; g.fillRect(150 + i * 13, y + b / 2 - 4, 5, 5); } y += b; } })); ft.colorSpace = T.SRGBColorSpace; ft.anisotropy = 4;
  const front = new T.MeshBasicMaterial({ map: ft, transparent: true, toneMapped: false }), seite = new T.MeshBasicMaterial({ color: '#161c25', transparent: true, toneMapped: false }), sg = new T.BoxGeometry(2.1, 4.6, 1.4);
  for (const a of [-58, -51.5, -45, 33, 39.5, 46]) { const e = new T.Mesh(sg, [seite, seite, seite, seite, front, seite]), w = a * PI / 180; e.position.set(17.6 * sin(w), 2.3, -17.6 * cos(w)); e.rotation.y = -w; e.renderOrder = -7; wand.add(e); e.position.y -= 8.5; }
  wand.blende = v => { for (const x of [wand.material, front, seite]) x.opacity = v; wand.visible = v > .01; }; return wand;
}
/** Bauteile auf einer Gruppe o, deren x-Achse entlang des Arms zeigt */
export function teile(g, st) {
  const m = bauer(g), lang = (p, mat, x, y, z, o, n = 64) => { const e = m(dreher(p, n), mat, x, y, z, o); e.rotation.z = -PI / 2; return e; };
  const schrauben = (o, r, n, x, y, z, quer, d = .075) => { const e = new T.InstancedMesh(new T.CylinderGeometry(d, d, .10, 6), st.matt, n), q = new T.Object3D(); for (let i = 0; i < n; i++) { const a = 2 * PI * i / n; if (quer) { q.position.set(x, y + r * sin(a), z + r * cos(a)); q.rotation.set(0, 0, PI / 2); } else { q.position.set(x + r * cos(a), y, z + r * sin(a)); q.rotation.set(0, 0, 0); } q.updateMatrix(); e.setMatrixAt(i, q.matrix); } o.add(e); return e; };
  const kasten = (a, b, c, r = .06) => { const f = new T.Shape(), x = a / 2 - r, y = b / 2 - r; f.moveTo(-x, -y); f.lineTo(x, -y); f.lineTo(x, y); f.lineTo(-x, y); f.closePath(); const g = new T.ExtrudeGeometry(f, { depth: c - 2 * r, bevelSize: r, bevelThickness: r, bevelSegments: 4, curveSegments: 1 }); g.translate(0, 0, r - c / 2); return g; };      // Kasten mit runden Kanten
  const flansch = (o, x, y, r, w = .13, i = .54) => { for (const s of [-1, 1]) lang([[i, s * w / 2 - w * .42], [r - .02, s * w / 2 - w * .42], [r, s * w / 2 - w * .38], [r, s * w / 2 + w * .38], [r - .02, s * w / 2 + w * .42], [i, s * w / 2 + w * .42]], st.stahl, x, y, 0, o); schrauben(o, (r + i) / 2 + .03, 16, x + w, y, 0, true); schrauben(o, (r + i) / 2 + .03, 16, x - w, y, 0, true); };
  // Kammer: Boden und niedriger Rand rundum, hinten Wand, Flansch und Kuppel. Vorn ist sie aufgeschnitten.
  const kammer = (o, r, h, dreh, kuppel = true, offen = .92) => {
    const a = PI * offen, b = PI - a / 2 - dreh, d = .07, teil = (p, mat, s = 72) => { const e = m(new T.LatheGeometry(p.map(q => new T.Vector2(...q)), s, b, a), mat, 0, 0, 0, o); if (mat === st.innen) e.receiveShadow = false; return e; };
    m(dreher([[0, 0], [r + .28, 0], [r + .30, .03], [r + .30, .15], [r + .28, .18], [0, .18]], 96), st.stahl, 0, 0, 0, o); schrauben(o, r + .19, 30, 0, .21, 0, false, .06); m(dreher([[r, .18], [r, .42], [r + d, .42], [r + d, .18]], 96), st.stahl, 0, 0, 0, o);
    teil([[r, .40], [r, h], [r + d, h], [r + d, .40], [r, .40]], st.innen); teil([[r, h], [r + .24, h], [r + .24, h + .13], [r, h + .13], [r, h]], st.stahl); if (kuppel) { teil([[r, h + .15], [r + .24, h + .15], [r + .24, h + .28], [r, h + .28], [r, h + .15]], st.stahl); const p = []; for (let i = 0; i <= 14; i++) { const w = PI / 2 * i / 14; p.push([r * cos(w), h + .28 + r * .42 * sin(w)]); } teil(p, st.innen); }
    for (const y of [h * .38, h * .72]) teil([[r + .01, y], [r - .05, y + .02], [r - .05, y + .10], [r + .01, y + .12]], st.stahl);
  };
  const stuetze = (o, x, y, b = .55) => { for (const z of [-1, 1]) m(kasten(.16, y, .16, .03), st.weiss, x, y / 2, z * b * .42, o); m(kasten(.12, .12, b * .84, .03), st.weiss, x, y * .45, 0, o); m(kasten(.46, .07, b + .4, .02), st.matt, x, .035, 0, o); for (const i of [-1, 1]) for (const j of [-1, 1]) m(new T.CylinderGeometry(.04, .04, .06, 6), st.stahl, x + i * .16, .09, j * (b / 2 + .1), o); m(new T.BoxGeometry(.34, .10, b + .25), st.matt, x, y, 0, o); };
  // Strahlrohr: unten Edelstahl, oben zum Hineinschauen offen, mit Verstärkungsringen, Flanschen und Faltenbalg
  const rohr = (o, l, y) => {
    const q = x => x.rotateZ(PI / 2), r = .54; m(q(new T.CylinderGeometry(r, r, l, 48, 1, true, 0, PI).rotateY(PI)), st.stahl, 0, y, 0, o); const gl = m(q(new T.CylinderGeometry(r, r, l, 48, 1, true)), st.glas, 0, y, 0, o); gl.castShadow = gl.receiveShadow = false; gl.renderOrder = 7;
    for (const x of [-l / 2, l / 2]) flansch(o, x, y, .80); for (const x of [-.17, .17]) lang([[r, -.05], [.63, -.05], [.63, .05], [r, .05]], st.stahl, l * x, y, 0, o); const p = []; for (let i = 0; i <= 44; i++) p.push([.60 + .065 * cos(i * PI / 2), i * .013]); lang(p, st.stahl, l / 2 - .75, y, 0, o, 48); for (const x of [-l * .33, l * .24]) stuetze(o, x, y - .56);
  };
  return { m, lang, schrauben, flansch, kammer, stuetze, rohr, kasten };
}
