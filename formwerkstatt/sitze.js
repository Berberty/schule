// Sitze aus rotem Leder im Stil der 50er: senkrechte Polsterpfeifen, glatte Wülste an den Seiten, Nähte mit hellem Faden. Alles gerechnet, Maße in Metern.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, PI, min, max, abs, exp, sqrt, round } = Math, weich = (a, b, x) => { x = max(0, min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

// Narbung: unregelmäßige Felder mit feinen Rillen dazwischen, an den Rändern nahtlos
function narbe(n = 256, felder = 420) {
  const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), b = g.createImageData(n, n), z = 16, r = n / z, k = Array.from({ length: z * z }, () => []); let s = 7; const zufall = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < felder; i++) { const x = zufall() * n, y = zufall() * n; k[(y / r | 0) * z + (x / r | 0)].push([x, y]); }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let d1 = 1e9, d2 = 1e9; const cx = x / r | 0, cy = y / r | 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) for (const p of k[(cy + j + z) % z * z + (cx + i + z) % z]) { let dx = abs(p[0] - x), dy = abs(p[1] - y); dx = min(dx, n - dx); dy = min(dy, n - dy); const d = dx * dx + dy * dy; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    const h = 70 + 185 * weich(0, 5, sqrt(d2) - sqrt(d1)), i = (y * n + x) * 4; b.data[i] = b.data[i + 1] = b.data[i + 2] = h; b.data[i + 3] = 255;
  }
  g.putImageData(b, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
}
export const leder = () => new T.MeshStandardMaterial({ color: '#74090b', roughness: .44, vertexColors: true, bumpMap: narbe(), bumpScale: .28 });

// Ein Polster. profil: Umriss in x und y gegen den Uhrzeiger, b: Breite, sitz: Richtung der Sitzfläche. wulst: Breite und Höhe der glatten Seiten, pfeife: Breite einer Polsterpfeife, naht: quer laufende Naht in dieser Höhe, darüber glatt
export function polster(profil, b, { sitz = [1, 0], wulst = [.075, .03], pfeife = .045, naht = 9, R = .032, n = 68 } = {}) {
  const k = new T.CatmullRomCurve3(profil.map(p => new T.Vector3(p[0], p[1], 0)), true, 'centripetal'), umfang = k.getLength(), P = []; for (let i = 0; i <= n; i++) { const p = k.getPointAt(i / n % 1), t = k.getTangentAt(i / n % 1); P.push([p.x, p.y, t.y, -t.x, i / n * umfang]); }
  const innen = b / 2 - wulst[0], m = max(1, round(2 * innen / pfeife)), breit = 2 * innen / m, rille = (d, w) => exp(-d * d / w / w);
  const form = (p, z, e) => {                                                     // Abstand nach außen und Tiefe der Rille
    const f = weich(.45, .85, p[2] * sitz[0] + p[3] * sitz[1]), oben = naht > 8 ? 0 : weich(naht - .004, naht + .004, p[1]), q = pfeife ? abs(sin((z + innen) / breit * PI)) : 1, drin = abs(z) < innen ? 1 : 0;
    const quer = naht > 8 ? 0 : rille(p[1] - naht, .006), rand = wulst[1] ? rille(abs(z) - innen, .006) : 0, r = max(quer, rand, drin && pfeife ? (1 - oben) * (1 - sqrt(q)) * .85 : 0) * f, w = wulst[1] ? weich(innen, innen + .03, abs(z)) * wulst[1] * (naht > 8 ? 1 : 1 - .5 * weich(naht - .07, naht + .07, p[1])) : 0;
    return [f * (w + (drin && pfeife ? .013 * sqrt(q) * (1 - oben) + .009 * oben : 0)) - .007 * max(quer, rand) * f - e, r];
  };
  const S = [], h = b / 2 - R, sp = max(2, round(2 * h / .0062)); for (let i = 0; i < 6; i++) { const w = i / 6 * PI / 2; S.push([-h - R * cos(w), R * (1 - sin(w))]); } for (let i = 0; i <= sp; i++) S.push([-h + 2 * h * i / sp, 0]); for (let i = 5; i >= 0; i--) { const w = i / 6 * PI / 2; S.push([h + R * cos(w), R * (1 - sin(w))]); }
  const ort = (p, z, e = 0) => { const [d, r] = form(p, z, e); return [p[0] + p[2] * d, p[1] + p[3] * d, z, r]; };
  const a = [], u = [], c = [], ix = [], l = S.length; for (const p of P) for (const [z, e] of S) { const q = ort(p, z, e), f = 1 - .62 * q[3]; a.push(q[0], q[1], q[2]); u.push(p[4] / .085, z / .085); c.push(f, f, f); }
  for (let i = 0; i < n; i++) for (let j = 0; j < l - 1; j++) { const o = i * l + j, q = o + l; ix.push(o, o + 1, q, o + 1, q + 1, q); }
  const g = new T.BufferGeometry(), setze = () => { g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.deleteAttribute('normal'); g.computeVertexNormals(); };
  setze(); if (new T.Vector3().fromBufferAttribute(g.attributes.normal, 8 * l + (l >> 1)).dot(new T.Vector3(P[8][2], P[8][3], 0)) < 0) { for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]]; setze(); }
  for (const j of [0, l - 1]) { const v = []; for (let i = 0; i < n; i++) { const o = (i * l + j) * 3; v.push(new T.Vector2(a[o], a[o + 1])); } const s = a.length / 3; for (const q of v) { a.push(q.x, q.y, S[j][0]); u.push(q.x / .085, q.y / .085); c.push(1, 1, 1); } for (const d of T.ShapeUtils.triangulateShape(v, [])) { const [A, B, C] = d.map(q => v[q]), links = (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x) > 0; ix.push(...(links === j > 0 ? d : [d[0], d[2], d[1]]).map(q => q + s)); } } setze();
  // Stiche neben den Nähten
  const stiche = [], stich = (p, q) => { const d = new T.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]), e = new T.CapsuleGeometry(.0011, d.length() * .62, 2, 5); e.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); stiche.push(e.translate((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2)); };
  const fl = i => { const p = P[i]; return p[2] * sitz[0] + p[3] * sitz[1] > .8; }, zw = (p, q, t) => p.map((x, i) => x + (q[i] - x) * t), auf = (p, z) => { const q = ort(p, z); return [q[0] + p[2] * .0008, q[1] + p[3] * .0008, z]; };
  if (wulst[1]) for (const s of [1, -1]) for (let i = 0; i < n; i++) if (fl(i) && fl(i + 1)) { const t = max(1, round((P[i + 1][4] - P[i][4]) / .009)); for (let j = 0; j < t; j++) stich(auf(zw(P[i], P[i + 1], j / t), s * (innen + .011)), auf(zw(P[i], P[i + 1], (j + 1) / t), s * (innen + .011))); }
  if (naht < 8) { const i = P.findIndex((p, i) => i < n && fl(i) && (p[1] - naht - .011) * (P[i + 1][1] - naht - .011) <= 0); if (i >= 0) { const p = zw(P[i], P[i + 1], (naht + .011 - P[i][1]) / (P[i + 1][1] - P[i][1])), t = round(2 * innen / .009); for (let j = 1; j < t - 1; j++) stich(auf(p, -innen + 2 * innen * j / t), auf(p, -innen + 2 * innen * (j + 1) / t)); } }
  return { g, stiche };
}
