// Die Leuchte, nur Rechnung: Aufbau, Licht auf dem Buch, Blendung, Standfestigkeit. Maße in Zentimetern, Rechnung und Bild in Dezimetern.
// Raum: Mitte des Tisches bei x = 0, z = 0, Boden y = 0. Die Puppe sitzt rechts (x > 0) und schaut nach links, das Buch liegt vor ihr.
import { M } from './rechnung.js';
const { sin, cos, tan, atan, atan2, acos, sqrt, min, max, abs, PI, hypot, floor, round } = Math, G = PI / 180;
export const klemme = (x, a, b) => min(b, max(a, x)), mix = (a, b, t) => a + (b - a) * t, sanft = (a, b, x) => { const t = klemme((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const N = 7, TISCH = { y: 7.3, x0: -4.6, x1: 4.1, z: 5.5, d: .3 }, RAUM = { x: 20, z: 20, h: 25 }, BUCH = { x: 1.6, z: 0, b: 1.05, l: 1.5, y: 7.42 }, SOLL = 500, KIPP = 10, GRELL = 6000;
export const GRUND = { art: 'tisch', sth: 36, stf: 'stab', std: 1.8, stm: 'messing', bg: 40, ab: 38, a1: 34, a2: 32, w1: -24, w2: 82, hh: 62, nk: 0, richt: 'unten', v: [.5, .56, .66, .78, .9, .97, 1], sb: 30, sh: 20, bi: .5, deck: 'offen', eck: 'rund', falt: 0, mat: 'stoff', loch: 'ohne', ln: 12, fa: '#e8dcc0', fi: '#f1ece2', ff: '#33302d', fuss: 'scheibe', fb: 16, fm: 'messing', lm: 800, ke: 2700, bf: 'birne' };
export const WEITE = { sth: [14, 175], std: [.8, 9], bg: [12, 120], ab: [26, 75], a1: [16, 55], a2: [14, 52], w1: [-60, 40], w2: [30, 130], hh: [30, 120], nk: [-60, 60], sb: [8, 62], sh: [5, 60], bi: [.1, .95], falt: [0, 48], ln: [5, 26], fb: [7, 56], lm: [100, 1500], ke: [1800, 6500] };
export const grenze = (c, k) => k === 'sth' ? c.art === 'steh' ? [75, 175] : [14, 62] : k === 'fb' ? c.art === 'steh' ? [18, 56] : [7, 26] : k === 'bg' ? c.art === 'steh' ? [30, 120] : [12, 42] : k === 'ab' && c.art === 'steh' ? [74, 110] : WEITE[k];
// ---------- Schirm ----------
// u läuft von der Fassung (0) zur Öffnung (1). Oben und unten liegen die Punkte dichter, damit auch Kugeln rund werden
export const zu = u => (1 - cos(PI * klemme(u, 0, 1))) / 2;
export function radius(c, u) { const x = klemme(u, 0, 1) * (N - 1), i = min(N - 2, floor(x)), t = x - i, p = k => c.v[klemme(k, 0, N - 1)], a = p(i - 1), b = p(i), d = p(i + 1), e = p(i + 2); return max(.16, c.sb / 20 * .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t ** 3)); }
export const seiten = c => +{ drei: 3, vier: 4, sechs: 6, acht: 8 }[c.eck] || 0;
// Anteil des Halbmessers in Richtung w: Vieleck oder Falten, nie größer als 1
export function kante(c, w) { const n = seiten(c); if (n) { const s = 2 * PI / n, r = ((w % s) + s) % s - s / 2; return cos(PI / n) / cos(r); } const f = round(c.falt); return f < 6 ? 1 : 1 - .075 * (.5 + .5 * cos(f * w)) * min(1, 30 / f); }
export const innen = c => { const n = seiten(c); return n ? cos(PI / n) : c.falt >= 6 ? .925 : 1; };
export const KUGEL = { birne: .3, kugel: .62, kerze: .18, roehre: .2 };                // Halbmesser des Leuchtmittels, dm
// Lichtdurchgang und Rückstrahlung der Schirme. rho gilt für Weiß innen, tau für Weiß außen
export const STOFF = { metall: { tau: 0, kg: .27 }, stoff: { tau: .34, kg: .05 }, papier: { tau: .5, kg: .03 }, opal: { tau: .62, kg: .7 }, furnier: { tau: .2, kg: .06 }, klar: { tau: 0, kg: .7 } };      // kg: Kilogramm je zehn dm²
const hell = f => { const n = parseInt(f.slice(1), 16), l = x => { x /= 255; return x < .04 ? x / 12.9 : ((x + .055) / 1.055) ** 2.4; }; return .2126 * l(n >> 16) + .7152 * l(n >> 8 & 255) + .0722 * l(n & 255); };
export const OFFEN = { ohne: 0, punkte: .14, schlitze: .24, rauten: .2, blaetter: .2, sterne: .13, geflecht: .3 };
// ---------- Aufbau ----------
export const fusshoch = c => ({ scheibe: .18, kegel: c.fb / 10 * .3, kugel: c.fb / 10 * .36, klotz: c.fb / 10 * .3, dreibein: min(c.sth / 10 * .5, c.fb / 10 * .8) })[c.fuss];
export const haengt = c => c.art === 'haenge', oben = c => haengt(c) || c.art === 'gelenk' || c.stf === 'bogen' || c.richt === 'oben';     // Schirm an der geschlossenen Seite befestigt
const plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], lang = a => hypot(...a), kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function abstand(p, a, b) { const d = minus(b, a), t = klemme(dot(minus(p, a), d) / max(1e-9, dot(d, d)), 0, 1); return lang(minus(p, plus(a, d, t))); }
// Alles im Raum der Leuchte: Ursprung am Fuß (Hängeleuchte: an der Decke), x zeigt zum Buch, y nach oben, z bleibt 0
export function bau(c) {
  const sh = c.sh / 10, B = { sh, fh: haengt(c) ? 0 : fusshoch(c), rf: c.fb / 20 }, r = KUGEL[c.bf], nk = c.nk * G; let a = [sin(nk), -cos(nk), 0], ende, W = null, birne = klemme(c.bi, 0, 1) * sh; const ob = oben(c);
  birne = ob ? klemme(birne, min(sh * .9, r + .42), max(r + .42, sh - .1)) : klemme(birne, min(r + .1, sh * .5), max(sh - .5, sh * .5)); B.birne = birne;
  if (haengt(c)) { a = [0, -1, 0]; ende = [0, -(RAUM.h - TISCH.y - c.hh / 10 - sh), 0]; W = [[0, 0, 0], ende]; }
  else if (c.art === 'gelenk') { const s = [0, B.fh + .22, 0], k = plus(s, [sin(c.w1 * G), cos(c.w1 * G), 0], c.a1 / 10); ende = plus(k, [sin(c.w2 * G), cos(c.w2 * G), 0], c.a2 / 10); W = [s, k, ende]; }
  else if (c.stf === 'bogen') { const H = c.sth / 10, R = c.bg / 10, b = min(H * .45, R * .75), e = 2.45; W = [[0, B.fh, 0]]; for (let i = 0; i <= 14; i++) { const w = e * i / 14; W.push([R * (1 - cos(w)) / (1 - cos(e)), H - b + b * sin(w), 0]); } ende = W.at(-1); }
  else if (c.richt === 'oben') { a = [-sin(nk), cos(nk), 0]; ende = [0, max(B.fh + .3, c.sth / 10), 0]; W = [[0, B.fh, 0], ende]; }
  else { // Ständer geht von unten durch die Öffnung bis zur Fassung unter dem Leuchtmittel. Geneigt wird nur so weit, wie der Ständer Platz hat
    const u = sh - birne, rs = .1, R = min(...[.7, .85, 1].map(x => radius(c, x))) * innen(c), grenz = atan(max(0, R - rs - .12) / max(.1, u)) * .9, w = klemme(nk, -grenz, grenz), rand = u * cos(w) + radius(c, 1) * sin(abs(w)); a = [sin(w), -cos(w), 0]; B.nk = w / G; const y = max(c.sth / 10 + r, B.fh + .45 + rand); B.P = [0, y, 0]; ende = [0, y - r * .9, 0]; W = [[0, B.fh, 0], ende]; B.rand = y - rand; }
  B.a = a; B.b = [-a[1], a[0], 0]; B.q = [0, 0, 1]; B.weg = W; B.ende = ende; B.hals = 0;
  const P = (u, w) => { const q = radius(c, u) * kante(c, w), d = zu(u) * sh; return plus(plus(plus(B.apex, a, d), B.b, q * cos(w)), B.q, q * sin(w)); }; B.P3 = P;
  if (ob) { // Hals gerade so lang, dass der Schirm am Arm vorbeikommt
    for (let h = haengt(c) ? .12 : .2; h < 3; h += .1) { B.hals = h; B.apex = plus(ende, a, h); let eng = 9; if (!haengt(c) && c.richt !== 'oben' || c.art === 'gelenk' || c.stf === 'bogen') { const S = W.slice(c.art === 'gelenk' ? 0 : max(0, W.length - 9)); for (let i = 0; i <= 12; i++) for (let j = 0; j < 9; j++) { const p = P(i / 12, j * PI / 8); for (let k = 0; k < S.length - 1; k++) eng = min(eng, abstand(p, S[k], S[k + 1])); } } if (eng > .17) break; if (h > 2.8) B.eng = true; } B.P = plus(B.apex, a, birne); }
  else B.apex = plus(B.P, a, -birne);
  return B;
}
// Wo steht sie im Raum? Ursprung und Drehung um die Hochachse (x der Leuchte zeigt zum Buch)
export function platz(c) { if (haengt(c)) return { o: [BUCH.x - 1.5, RAUM.h, 0], w: 0 }; const d = c.ab / 10; if (c.art === 'steh') { const z = -d, x = .1; return { o: [x, 0, z], w: -PI / 2 + atan2(.5, d) * 0 }; } const ex = -.8, ez = -.6; return { o: [BUCH.x + ex * d, TISCH.y, BUCH.z + ez * d], w: atan2(ez, -ex) }; }
export const inRaum = (L, p) => { const C = cos(L.w), S = sin(L.w); return [L.o[0] + p[0] * C + p[2] * S, L.o[1] + p[1], L.o[2] - p[0] * S + p[2] * C]; };
export const richtung = (L, p) => { const C = cos(L.w), S = sin(L.w); return [p[0] * C + p[2] * S, p[1], -p[0] * S + p[2] * C]; };
// ---------- Die Puppe am Tisch ----------
export const HOCKER = 4.5, SITZ = 5.7;                                          // Sitzhöhe und Ort der Hüfte, dm
export function haltung(H = 17) {
  const m = k => M[k] * H, hy = HOCKER + m('sitz'), ky = m('knoechel') + m('unter') * cos(.12), phi = Math.asin(klemme((ky - hy) / m('ober'), -.3, .9)), n = -.16, sc = [m('rumpf') * sin(-n), hy + m('rumpf') * cos(n)];
  return { H, huefte: [0, hy], knie: [m('ober') * cos(phi), hy + m('ober') * sin(phi)], beta: -.12, phi, schulter: sc, mitte: [sc[0] * .3 - .12, hy + m('rumpf') * .42], neig: n, rund: .14, hals: -.5, kopf: -.72, zeh: 0, arm: { x1: 99, y: TISCH.y, z: 1.98, vor: .17 } };
}
export const AUGE = (() => { const p = haltung(), H = p.H, h = plusH(p.schulter, p.hals, M.hals * H), k = plusH(h, p.kopf, M.kopf * .95 * H); function plusH(q, w, l) { return [q[0] - sin(w) * l, q[1] + cos(w) * l]; } const v = .058 * H, w = p.kopf; return { kopf: [SITZ - k[0], k[1], 0], ort: [SITZ - k[0] - cos(w) * v, k[1] + sin(w) * v, 0] }; })();
// ---------- Licht ----------
const ringe = 12, teile = 16;
export function lichtbau(c, B = bau(c)) {                                       // Flächenstücke des Schirms, im Raum der Leuchte
  const S = STOFF[c.mat], of = c.mat === 'klar' ? .86 : OFFEN[c.loch], rho = S.tau && c.mat !== 'klar' ? klemme(.78 * hell(c.fa) ** .35 * (1 - S.tau * .7), .05, .85) : c.mat === 'klar' ? 0 : klemme(hell(c.fi) * .82, .04, .85), tau = S.tau * hell(c.fa) ** .55, I = c.lm / 4 / PI, L = { c, B, I, of, rho, tau, st: [], K: [] }, k = innen(c) * .5 + .5; let zu_ = 0, auf = 0, flaeche = 0;
  for (let i = 0; i <= ringe; i++) L.K.push([zu(i / ringe) * B.sh, radius(c, i / ringe) * k]); if (c.deck === 'zu') L.K.unshift([L.K[0][0], 0]);
  L.K.forEach((q, i) => { if (!i) return; const p = L.K[i - 1], dz = q[0] - p[0], dr = q[1] - p[1], l = hypot(dz, dr); if (l < 1e-4) return; const r = (p[1] + q[1]) / 2, z = (p[0] + q[0]) / 2, A = 2 * PI * r * l, nr = dz / l, nz = -dr / l, d = hypot(r, z - B.birne), e = I * 100 * max(.02, (r * nr + (z - B.birne) * nz) / d) / max(.04, d * d); flaeche += A; L.st.push({ r, z, A, nr, nz, e }); });
  auf = PI * L.K.at(-1)[1] ** 2 + (c.deck === 'zu' ? 0 : PI * L.K[0][1] ** 2); zu_ = flaeche / (flaeche + auf); L.viel = 1 / (1 - rho * zu_ * (1 - of)); return L;
}
// Wie viel kommt zwischen zwei Punkten durch den Schirm? Strahl gegen Kegelringe, im Achsenraum [a, b, q]
function durch(L, A, D, ab = .01) { const von = ab / hypot(...D), bis = 1 - .01 / hypot(...D); let t = 1; for (let i = 1; i < L.K.length; i++) { const [z0, r0] = L.K[i - 1], [z1, r1] = L.K[i], h = z1 - z0, dz = D[0]; if (abs(h) < 1e-5) { if (abs(dz) < 1e-9) continue; const s = (z0 - A[0]) / dz; if (s > von && s < bis) { const r = hypot(A[1] + s * D[1], A[2] + s * D[2]); if (r >= min(r0, r1) && r < max(r0, r1)) t *= L.of; } continue; } const k = (r1 - r0) / h, g = r0 + k * (A[0] - z0), a = D[1] * D[1] + D[2] * D[2] - k * k * dz * dz, b = A[1] * D[1] + A[2] * D[2] - k * dz * g, e = A[1] * A[1] + A[2] * A[2] - g * g, q = b * b - a * e; if (q < 0) continue; const w = sqrt(q); for (const s of abs(a) < 1e-9 ? [-e / 2 / b] : [(-b - w) / a, (-b + w) / a]) { if (!(s > von && s < bis)) continue; const z = A[0] + s * dz; if (z >= z0 && z < z1 && g + k * s * dz > 0) t *= L.of; } if (t < .002) return 0; } return t; }
const achs = (B, p) => { const d = minus(p, B.apex); return [dot(d, B.a), dot(d, B.b), d[2]]; };
const TUPF = [[0, 0], [.7, 0], [-.7, 0], [0, .7], [0, -.7]];
// p Punkt, n Flächenrichtung (ohne n: Lichtstärke mal Abstand), beide im Raum der Leuchte
export function beleuchte(L, p, n) {
  const B = L.B, T = achs(B, p), N_ = n ? [dot(n, B.a), dot(n, B.b), n[2]] : null, R = KUGEL[L.c.bf]; let direkt = 0, rest = 0, sicht = 0; const vz = T[0] - B.birne, vl = hypot(vz, T[1], T[2]), q1 = hypot(T[1], T[2]) > 1e-6 ? [0, -T[2] / hypot(T[1], T[2]), T[1] / hypot(T[1], T[2])] : [0, 1, 0], q2 = kreuz([vz / vl, T[1] / vl, T[2] / vl], q1);
  for (const [s, t] of TUPF) { const Q = [B.birne + R * (s * q1[0] + t * q2[0]), R * (s * q1[1] + t * q2[1]), R * (s * q1[2] + t * q2[2])], D = [T[0] - Q[0], T[1] - Q[1], T[2] - Q[2]], d2 = dot(D, D), co = N_ ? max(0, -dot(D, N_) / sqrt(d2)) : 1, v = durch(L, Q, D); sicht += v / 5; direkt += v * co * L.I * 100 / d2 / 5; }
  if (L.rho || L.tau) for (const s of L.st) for (let j = 0; j < teile; j++) { const w = (j + .5) * 2 * PI / teile, C = cos(w), Z = sin(w), Q = [s.z, s.r * C, s.r * Z], D = [T[0] - Q[0], T[1] - Q[1], T[2] - Q[2]], d2 = dot(D, D), d = sqrt(d2), cq = (D[0] * s.nz + D[1] * s.nr * C + D[2] * s.nr * Z) / d, co = N_ ? -dot(D, N_) / d : 1; if (co <= 0) continue; const b = (cq > 0 ? L.tau : L.rho) * L.viel * (1 - L.of) * s.e; if (b < .01) continue; const v = durch(L, Q, D, .06); if (v > 0) rest += b / PI * abs(cq) * co * s.A / teile / d2 * v; }
  return { direkt, rest, sicht };
}
// Was kommt aus der Leuchte heraus, nach Winkel zur Achse (0 zur Öffnung hin)? Liefert Lichtstärken in Candela
export function verteilung(L) { const n = 10, r = 300, I = []; let fl = 0, hoch = 0; for (let i = 0; i < n; i++) { const w = (i + .5) * PI / n, B = L.B, p = plus(plus(B.P, B.a, r * cos(w)), B.b, r * sin(w)), e = beleuchte(L, p), d = e.direkt * r * r / 100, s = e.rest * r * r / 100, f = 2 * PI * (cos(w - PI / n / 2) - cos(w + PI / n / 2)); I.push([d, s]); fl += (d + s) * f; hoch += (d + s) * f * (-cos(w) * -B.a[1] > 0 ? 1 : 0); } return { I, fluss: fl, hoch: min(hoch, fl) }; }
export function pruefeLicht(c, B = bau(c), ganz = true) {
  const L = lichtbau(c, B), P = platz(c), rein = p => { const d = minus(p, P.o), C = cos(P.w), S = sin(P.w); return [d[0] * C - d[2] * S, d[1], d[0] * S + d[2] * C]; }; let E = 0; const O = ganz ? [[0, 0], [-.6, -.9], [.6, -.9], [-.6, .9], [.6, .9]] : [[0, 0]]; for (const [x, z] of O) { const e = beleuchte(L, rein([BUCH.x + x, BUCH.y, BUCH.z + z]), [0, 1, 0]); E += (e.direkt + e.rest) / O.length; }
  const V = verteilung(L), A = 72, raum = (V.hoch * .78 + (V.fluss - V.hoch) * .35) / (A * .5), auge = beleuchte(L, rein(AUGE.ort)), dichte = c.lm / (4 * PI * PI * (KUGEL[c.bf] / 10) ** 2), grell = steil(P, B) ? 0 : auge.sicht * dichte; return { L, V, lux: E + raum, raum, grell, blendet: grell > GRELL, hell: E + raum >= SOLL * .99, wirk: V.fluss / c.lm };
}
// Schnelle Frage nur nach der Birne, zum Würfeln
const insEigene = (P, p) => { const d = minus(p, P.o), C = cos(P.w), S = sin(P.w); return [d[0] * C - d[2] * S, d[1], d[0] * S + d[2] * C]; };
// Was steiler als 45 Grad von oben kommt, blendet beim Lesen kaum: Stirn und Brauen schirmen ab (Faustregel)
const steil = (P, B) => { const b = inRaum(P, B.P), o = AUGE.ort; return atan2(b[1] - o[1], hypot(b[0] - o[0], b[2] - o[2])) > 45 * G; };
export function blendetFlink(c, B = bau(c)) { if (steil(platz(c), B)) return false; const L = lichtbau(c, B); L.rho = L.tau = 0; return beleuchte(L, insEigene(platz(c), AUGE.ort)).sicht * c.lm / (4 * PI * PI * (KUGEL[c.bf] / 10) ** 2) > GRELL; }
// ---------- Gewicht und Kippen ----------
export const DICHTE = { eiche: .7, nuss: .65, schwarz: .7, messing: 8.4, chrom: 7.8, lack: 7.8, marmor: 2.7, ton: 2.1 };
export function staender(c, B) {                                                // Halbmesser des Ständers in der Höhe y (nur gerade Ständer), dm
  const r = c.std / 20, y0 = B.fh, y1 = B.ende[1], oberkante = oben(c) ? y1 - .5 : min(B.rand - .2, y1 - .3), H = max(.2, oberkante - y0), duenn = min(r, .11); return y => { const t = max(0, (y - y0) / H); if (t > 1) return duenn; const weich = sanft(1, .93, t); switch (c.stf) { case 'kugeln': { const n = max(1, round(H / (r * 2.3))), s = t * n % 1; return mix(duenn, max(duenn, r * 1.15 * sqrt(max(0, 1 - (2 * s - 1) ** 2))), t < 1 ? 1 : 0); } case 'vase': return mix(duenn, duenn + r * 2.1 * (sin(PI * min(1, t ** .62 * .96 + .04)) ** .9), weich); case 'saeule': return mix(duenn, r * (.72 + .5 * abs(cos(PI * 3 * t)) ** 3 + .25 * sin(PI * t)), weich); case 'kegel': return mix(r * 1.5, duenn, min(1, t)); default: return mix(duenn, r, weich); } };
}
export function masse(c, B = bau(c)) {                                          // [kg, x, y] der Teile, in der Ebene der Leuchte
  const T = []; { let m = 0, x = 0, y = 0; for (let i = 0; i < 14; i++) { const u = (i + .5) / 14, r = radius(c, u), l = hypot((zu((i + 1) / 14) - zu(i / 14)) * B.sh, radius(c, (i + 1) / 14) - radius(c, i / 14)), g = 2 * PI * r * l * STOFF[c.mat].kg / 10 * (1 - OFFEN[c.loch]), p = plus(B.apex, B.a, zu(u) * B.sh); m += g; x += p[0] * g; y += p[1] * g; } T.push([m, x / m, y / m]); } T.push([.09, B.P[0], B.P[1]]);
  const rohr = (m, r) => { const D = DICHTE[m]; return ['messing', 'chrom', 'lack'].includes(m) ? D * PI * (r * r - max(0, r - .015) ** 2) : m === 'ton' ? D * PI * (r * r - max(0, r - .07) ** 2) : D * PI * r * r; }; if (haengt(c)) return T;
  if (c.art === 'gelenk' || c.stf === 'bogen') for (let i = 1; i < B.weg.length; i++) { const a = B.weg[i - 1], b = B.weg[i]; T.push([hypot(b[0] - a[0], b[1] - a[1]) * rohr(c.stm, c.art === 'gelenk' ? .1 : c.std / 20), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); } else { const f = staender(c, B), y0 = B.fh, y1 = B.ende[1]; for (let i = 0; i < 12; i++) { const y = mix(y0, y1, (i + .5) / 12); T.push([rohr(c.stm, f(y)) * (y1 - y0) / 12, 0, y]); } }
  const r = B.rf, h = B.fh, D = DICHTE[c.fm], V = { scheibe: PI * r * r * h, kegel: PI * r * r * h * .5, kugel: PI * r * r * h * .67, klotz: 3.24 * r * r * h, dreibein: 3 * hypot(r, h) * PI * .09 ** 2 }[c.fuss] * (D > 5 && c.fuss !== 'scheibe' && c.fuss !== 'dreibein' ? .35 : 1); T.push([V * D, 0, h * (c.fuss === 'scheibe' || c.fuss === 'klotz' ? .5 : .36)]); return T;
}
export const stuetz = c => c.fb / 20 * ({ dreibein: .5, klotz: .9 }[c.fuss] || .98);      // Abstand der Kippkante von der Mitte, in der schwächsten Richtung
export function stand(c, B = bau(c)) { if (haengt(c)) return { winkel: 90, seite: 1, fest: true, haengt: true }; const T = masse(c, B), m = T.reduce((s, t) => s + t[0], 0), x = T.reduce((s, t) => s + t[0] * t[1], 0) / m, y = T.reduce((s, t) => s + t[0] * t[2], 0) / m, r = stuetz(c), v = atan2(r - x, y) / G, h = atan2(r + x, y) / G; return { kg: m, x, y, r, winkel: max(0, min(v, h)), seite: v <= h ? 1 : -1, fest: min(v, h) >= KIPP }; }
// Umriss in der Kippebene: Punkte, die als Erste den Boden berühren. Liefert den Winkel, bei dem sie liegt
export function liegt(c, B, S) { const P = []; for (let i = 0; i <= 14; i++) for (let j = 0; j < 12; j++) { const p = B.P3(i / 14, j * PI / 6); P.push([p[0], p[1]]); } for (const q of B.weg) P.push([q[0], q[1]], [q[0] + .2 * S.seite, q[1]]); if (!oben(c)) { const f = staender(c, B); for (let i = 0; i <= 20; i++) { const y = mix(B.fh, B.ende[1], i / 20); P.push([f(y) * S.seite, y]); } } const K = KUGEL[c.bf]; P.push([B.P[0] + K * S.seite, B.P[1]]); let w = 0; for (; w < 120 * G; w += .5 * G) if (P.some(([x, y]) => x * S.seite > S.r + .01 && y * cos(w) - (x * S.seite - S.r) * sin(w) < .02)) break; return max(w - .5 * G, 0); }
// ---------- Darf das so stehen? ----------
// Passt das Leuchtmittel samt Fassung in den Schirm?
export function passtBirne(c, B = bau(c)) { const K = KUGEL[c.bf], l = c.bf === 'birne' || c.bf === 'kugel' ? K : .44, ob = oben(c); for (let i = -6; i <= 6; i++) { const z = B.birne + i / 6 * (l + .06); if (z < .05 || z > B.sh) continue; const r = c.bf === 'birne' || c.bf === 'kugel' ? K * sqrt(max(0, 1 - (i / 6) ** 2)) : K; if (radius(c, acos(1 - 2 * z / B.sh) / PI) * innen(c) < max(r, (ob ? i < 0 : i > 0) ? .17 : 0) + .07) return false; } return true; }
export function baubar(c, B = bau(c)) {
  if (B.eng || !passtBirne(c, B)) return false; const L = platz(c), K = AUGE.kopf, rk = 1.25; for (let i = 0; i <= 8; i++) for (let j = 0; j < 12; j++) { const p = inRaum(L, B.P3(i / 8, j * PI / 6)); if (p[1] > RAUM.h - .3 || p[1] < .3 || abs(p[0]) > RAUM.x - .4 || abs(p[2]) > RAUM.z - .4) return false; const ueber = p[0] > TISCH.x0 - .3 && p[0] < TISCH.x1 + .3 && abs(p[2]) < TISCH.z + .3; if (ueber && p[1] < TISCH.y + (c.art === 'tisch' ? .5 : 1.1) && p[1] > TISCH.y - 1) return false; if (hypot(p[0] - K[0], p[1] - K[1], p[2] - K[2]) < rk) return false; if (p[0] > K[0] - .6 && p[0] < SITZ + 1.4 && abs(p[2]) < 2.6 && p[1] < K[1]) return false; /* Körper */ if (hypot(p[2]) < 2.6 && p[0] > .3 && p[0] < SITZ && p[1] < TISCH.y + 1.9) return false; /* Arme und Buch */ }
  for (const q of B.weg) { const p = inRaum(L, q); if (p[1] > RAUM.h + .01 || hypot(p[0] - K[0], p[1] - K[1], p[2] - K[2]) < rk) return false; } if (c.art === 'gelenk' && B.weg[1][1] < 1) return false; if (c.art === 'gelenk' || c.stf === 'bogen' && c.art !== 'haenge') for (let i = 0; i <= 8; i++) for (let j = 0; j < 12; j++) { const q = B.P3(i / 8, j * PI / 6); if (q[1] < B.fh + .25 && hypot(q[0], q[2]) < B.rf + .15) return false; }
  if (!haengt(c)) { const o = L.o, r = c.fb / 20; if (c.art !== 'steh') { if (o[0] - r < TISCH.x0 || abs(o[2]) + r > TISCH.z) return false; if (c.ab / 10 - r < 1.95) return false; } else if (-o[2] - r < TISCH.z + .1) return false; } return true;
}
export function pruefe(c, alt = null) { const B = bau(c), S = stand(c, B), l = pruefeLicht(c, B, !alt); return { B, S, l, lux: l.lux, hell: l.hell, blendet: l.blendet, fest: S.fest, gut: l.hell && !l.blendet && S.fest }; }
