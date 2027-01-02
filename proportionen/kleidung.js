// Badehose, Bikini, für Kinder T-Shirt und kurze Hose. Immer angezogen, undurchsichtig. Kein eigenes Netz: Jeder Punkt der Haut erfährt, wie weit er innerhalb des Stoffs liegt. Der Rand läuft in den Achsen von Becken, Oberschenkeln, Brustkorb und Oberarm mit, darum sitzt alles in jeder Haltung.
import { abst } from './haut.js';
import { V, hoehe } from './skelett.js';
const { min, max, abs, hypot, sqrt, PI } = Math, U = .1, R = .35, klemme = (x, a, b) => min(b, max(a, x)), smax = (a, b, k) => max(a, b) + max(k - abs(a - b), 0) ** 2 / k / 4;
// Kinder erkennt man an der Vorlage, sehr kleine und sehr großköpfige Figuren gelten auch als Kinder
export const istKind = k => !!k.kind || hoehe(k) < 140 || hoehe(k) / k.kopf < 5.4;
export const kleid = k => istKind(k) ? 'kind' : k.busen > .08 ? 'bikini' : 'hose';
// liefert je Punkt [Abstand zum Rand + 1 (0 = nackt), Hemd über Hose (positiv), unter dem Bund] und hebt den Stoff leicht an. kw, kr: Kugel, in der der Kopf ein eigenes Netz hat
export function bekleide(k, J, P, t, kw, kr) {
  const l = J.l, m = l.m, art = kleid(k), BI = art === 'bikini', KI = art === 'kind', rp = k.rumpf * U, dick = KI ? .035 * max(.5, m) : .022, ax = q => [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(c => { const v = V(...c).applyQuaternion(q); return [v.x, v.y, v.z]; }), [px, py, pz] = ax(J.pq), [bx, by, bz] = ax(J.bq), po = J.P, bo = J.B, N = J.N;
  const bund = (KI ? .36 : BI ? .275 : .335) * rp - (l.huefte - l.schritt) * U, schritt = (l.huefte - l.schritt) * U, L = l.ober * U, rO = k.schenku / 2 / PI * U, rW = k.wadeu / 2 / PI * U, rK = k.knieu / 2 / PI * U, innen = BI ? schritt + .5 * m : (KI ? .62 : .5) * L, aussen = innen, hemd = .2 * rp - schritt, rN = k.halsu / 2 / PI * U * 1.18 + .14 * m;
  const B = ['l', 'r'].map(n => { const b = J.bein[n], a = b.K.clone().sub(b.H).normalize(), q = V(b.s).applyQuaternion(J.pq); q.addScaledVector(a, -q.dot(a)).normalize(); return { H: b.H, K: b.K, a, q, u: b.F.clone().sub(b.K).normalize(), LU: l.unter * U, vor: BI ? m * max(0, a.x * pz[0] + a.y * pz[1] + a.z * pz[2]) : 0 }; }), AR = ['l', 'r'].map(n => { const a = J.arm[n]; return { S: a.S, E: a.E, a: a.E.clone().sub(a.S).normalize(), u: a.W.clone().sub(a.E).normalize(), L: l.oberarm * U, LU: l.unterarm * U }; });
  // Oberteil im Achsenkreuz des Brustkorbs: Träger, Ausschnitt, Armlöcher, unterer Rand unter der Brust
  const yS = (l.sch - l.B) * U, xs = .56 * l.schx * U, tr = .19 * m, xi = xs - tr, xa = xs + tr, yA = yS - 1.02 * m, yv = yS - .72 * m, yh = yS - .95 * m, r = .5 * m, yU = (.735 - .012 * k.busen - .63) * rp - (.26 + .31 * k.busen + .13) * m, breite = .3 * m;
  // Wie viel näher liegt ein Punkt am Bein als am Rumpf? Wichtig, wenn sich Schenkel und Bauch berühren
  const beinnah = (x, y, z) => { let u = 9, v = 9; for (const p of rest) { const e = abst(p, x, y, z); if (p.g === 'b') u = min(u, e); else v = min(v, e); } return v - u; };
  const arme = P.filter(p => p.g === 'a'), rest = P.filter(p => p.g !== 'a'), n = t.P.length / 3, K = new Float32Array(n * 3), D = new Float32Array(n), E = new Float32Array(n), D0 = new Float32Array(n).fill(-R), E0 = new Float32Array(n).fill(-R), A0 = new Float32Array(n).fill(9);
  for (let i = 0; i < n; i++) {
    const x = t.P[3 * i], y = t.P[3 * i + 1], z = t.P[3 * i + 2], yp = (x - po.x) * py[0] + (y - po.y) * py[1] + (z - po.z) * py[2]; let b = null, bd = 9e9, s = 0, q = 0;
    for (const c of B) { const ux = x - c.H.x, uy = y - c.H.y, uz = z - c.H.z, w = ux * c.a.x + uy * c.a.y + uz * c.a.z, g = klemme(w, 0, L), d = hypot(ux - c.a.x * g, uy - c.a.y * g, uz - c.a.z * g); if (d < bd) { bd = d; b = c; s = w; q = ux * c.q.x + uy * c.q.y + uz * c.q.z; } }
    const f = klemme(q / rO * .5 + .5, 0, 1); let d = innen + (aussen - innen) * f * f * (3 - 2 * f) + b.vor - s, d0 = KI ? d : min(d, bund - yp);
    const fern = bd > 1.5 * rO, tief = (KI ? min(bund, hemd) : bund) - yp, bn = tief < .6 * m ? fern || s < -.1 * m ? -9 : beinnah(x, y, z) + 3 * max(0, tief) : 9;
    if (!KI) d = min(d, smax(bund - yp, min(s - .05 * m, bn), .12 * m));
    if (BI) { const ex = x - bo.x, ey = y - bo.y, ez = z - bo.z, X = abs(ex * bx[0] + ey * bx[1] + ez * bx[2]), Y = ex * by[0] + ey * by[1] + ez * by[2], Z = ex * bz[0] + ey * bz[1] + ez * bz[2], v = klemme(Z / (.5 * m) + .5, 0, 1), y0 = max(yh + (yv - yh) * v, yU + breite), e = X / xi, e3 = e * e * e; let o = Y - yU; if (X < xi * 1.25) o = min(o, (y0 + 1.6 * m * e3 * e - Y) / sqrt(1 + (6.4 * m * e3 / xi) ** 2)); const a = r - (X - xa), c = r - (Y - yA); o = min(o, a > 0 && c > 0 ? hypot(a, c) - r : max(a, c) - r); d0 = max(d0, o); if (bn < 9) o = min(o, -bn); const xp = (x - po.x) * px[0] + (y - po.y) * px[1] + (z - po.z) * px[2], zp = (x - po.x) * pz[0] + (y - po.y) * pz[1] + (z - po.z) * pz[2]; d = max(smax(d, min(bund - yp, .34 * m + .6 * max(0, yp + schritt) - abs(xp), yp + schritt - .05 * m, k.hueftt * .05 + .3 * m - abs(zp)), .12 * m), o); }
    if (KI && bn < 9) d = max(d, min(-bn, .4));
    if (KI) { const a = min(hypot(x - N.x, y - N.y, z - N.z) - rN, hypot(x - kw.x, y - kw.y, z - kw.z) - kr - .04); d = min(d, a); d0 = min(d0, a); }
    D0[i] = klemme(d0, -R, R); K[3 * i + 2] = bund - yp; if (d < -R) { D[i] = -R - D0[i]; continue; }
    // Unterschenkel dicht am Oberschenkel (Hocke) und Arme gehören nicht dazu, beim T-Shirt nur der halbe Oberarm
    for (const c of B) { const ux = x - c.K.x, uy = y - c.K.y, uz = z - c.K.z, w = ux * c.u.x + uy * c.u.y + uz * c.u.z; if (w < .25 * m) continue; const g = min(w, c.LU); if (hypot(ux - c.u.x * g, uy - c.u.y * g, uz - c.u.z * g) - rW < min(bd, yp < 0 ? 9 : .9 * m) - (rO + (rK - rO) * klemme(s / L, 0, 1))) d = -1; }
    if (d > -.3) { let a = 9, c = 9; for (const p of arme) a = min(a, abst(p, x, y, z)); if (a < .25) { for (const p of rest) c = min(c, abst(p, x, y, z)); if (a < c + .05) { let nah = 9, frei = 0; for (const A of AR) { const ux = x - A.S.x, uy = y - A.S.y, uz = z - A.S.z, w = ux * A.a.x + uy * A.a.y + uz * A.a.z, g = klemme(w, 0, A.L), da = hypot(ux - A.a.x * g, uy - A.a.y * g, uz - A.a.z * g); if (KI && da > 1.2 * m && w < A.L * .5) continue; const vx = x - A.E.x, vy = y - A.E.y, vz = z - A.E.z, h = klemme(vx * A.u.x + vy * A.u.y + vz * A.u.z, 0, A.LU * 1.8), du = hypot(vx - A.u.x * h, vy - A.u.y * h, vz - A.u.z * h); if (!KI) { if (min(da, du) < nah) { nah = min(da, du); frei = da < du ? max(0, .45 * A.L - w) : 0; } } else if (min(da, du) < 1.2 * m) A0[i] = min(A0[i], .52 * A.L - w, du < da ? -1 : 9); } if (!KI) d = min(d, (a - c) * .7 - .02 + frei); } } }
    D[i] = klemme(d, -R, R) - D0[i]; if (KI) { E0[i] = klemme(yp - hemd, -R, R); E[i] = klemme(min(yp - hemd, bn < 9 ? -bn : 9), -R, R) - E0[i]; }
  }
  // Säume glätten: Nur was Schenkel, Unterschenkel und Arme am geraden Saum ändern, wird über das Netz gemittelt, so bleibt jeder Rand ohne Zacken
  const roh = BI ? D.slice() : null; glatt(D, t.I, 5); if (KI) glatt(E, t.I, 16); if (BI) for (let i = 0; i < n; i++) if (K[3 * i + 2] < -.5 * m && D0[i] + roh[i] > .03) D[i] = max(D[i], .03 - D0[i]);
  for (let i = 0; i < n; i++) {
    const d = min(D0[i] + D[i], A0[i]), he = E0[i] + E[i], h = (klemme(d / .05, 0, 1) + (KI ? klemme(he / .05, 0, 1) * (d > 0 ? .7 : 0) : 0)) * dick; K[3 * i] = d + 1; K[3 * i + 1] = KI ? he : -9; if (h) for (let j = 0; j < 3; j++) t.P[3 * i + j] += t.N[3 * i + j] * h;
  }
  t.K = K;
}
function glatt(D, I, mal) { const n = D.length, S = new Float32Array(n), Z = new Uint8Array(n); for (let i = 0; i < I.length; i++) Z[I[i]] += 2; while (mal--) { S.fill(0); for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], c = I[i + 2], x = D[a], y = D[b], z = D[c]; S[a] += y + z; S[b] += x + z; S[c] += x + y; } for (let i = 0; i < n; i++) if (Z[i]) D[i] = .3 * D[i] + .7 * S[i] / Z[i]; } }
// Name, Farbe, Borte, Art (1 Streifen, 2 wie die Figur)
export const FARBEN = { blau: ['Ultramarin', '#1c37a6', '#f0c25a'], rot: ['Rot', '#a8262a', '#f2e8d8'], gruen: ['Grün', '#1f6a4b', '#f2e8d8'], gelb: ['Gelb', '#e0a51e', '#2a2f4e'], schwarz: ['Schwarz', '#23242b', '#9aa3b8'], weiss: ['Weiß', '#eeeae0', '#1c37a6'], ringel: ['Streifen', '#f2ede0', '#1c37a6', 1], ton: ['Wie die Figur', '#ffffff', '#ffffff', 2] };
