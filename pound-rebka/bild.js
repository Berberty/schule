// Gezeichnetes über dem 3D-Bild: Licht, Pfeile, Maß, das Tal. Dazu der Blick auf die Eisenkerne im runden Bild. Alles aus Z (Zustand in app.js), keine eigene Logik.
import * as P from './physik.js';
import { FARBE, pfeil } from './buehne.js';
const { min, max, abs, sin, cos, PI, exp, round, floor } = Math, TAU = 2 * PI, grenze = (x, a, b) => max(a, min(b, x)), weich = k => k * k * (3 - 2 * k);
// Farbe als Zeichen für die Energie: -1 rot (zu wenig), 0 warmes Gelb (passt), 1 blau (zu viel)
const STUFEN = [[-1, 255, 22, 14], [-.4, 255, 52, 34], [0, 255, 210, 90], [.4, 60, 122, 255], [1, 28, 84, 255]];
export function farbe(o) { o = grenze(o, -1, 1); let i = 0; while (i < 3 && o > STUFEN[i + 1][0]) i++; const a = STUFEN[i], b = STUFEN[i + 1], k = (o - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(j => round(a[j] + (b[j] - a[j]) * k)); }
const rgb = (f, a = 1) => `rgba(${f[0]},${f[1]},${f[2]},${a})`, WARM = farbe(0), GUT = [127, 240, 168];

function schein(g, x, y, r, f, a) { if (a <= .003 || r <= 0) return; const v = g.createRadialGradient(x, y, 0, x, y, r); v.addColorStop(0, rgb(f, a)); v.addColorStop(.35, rgb(f, a * .42)); v.addColorStop(1, rgb(f, 0)); g.fillStyle = v; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
export function welle(g, x, y, laenge, hoch, o, a = 1) {                       // ein Lichtpaket, das senkrecht fliegt
  if (a <= .01) return; const f = farbe(o), lam = laenge / 5.2 * (1 - .3 * grenze(o, -1, 1)), n = 56; g.save(); g.globalCompositeOperation = 'lighter'; const satt = min(1, abs(o) * 2.5), hell = .38 - .26 * satt; schein(g, x, y, laenge * .62, f, (.34 + .3 * satt) * a); g.lineCap = g.lineJoin = 'round';
  for (const [breit, st] of [[hoch * .62, .16], [hoch * .30, .5], [hoch * .13, 1]]) {
    g.lineWidth = max(1.2, breit); let vor = null;
    for (let i = 0; i <= n; i++) { const s = i / n * 2 - 1, h = exp(-s * s * 3.6), p = [x + sin(s * laenge / 2 / lam * TAU) * hoch * h, y + s * laenge / 2]; if (vor) { g.strokeStyle = st === 1 ? `rgba(${f.map(c => round(c + (255 - c) * hell)).join(',')},${a * h})` : rgb(f, a * st * h); g.beginPath(); g.moveTo(...vor); g.lineTo(...p); g.stroke(); } vor = p; }
  }
  g.restore();
}
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };      // ältere iPads
function groesse(cv, w, h) { const d = min(2, devicePixelRatio || 1), g = cv.getContext('2d'), W = round(w * d), H = round(h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); return g; }

// ---------- Zwei Eisenkerne im runden Bild, lose oder im Kristall. Gibt zurück, wo die Schilder sitzen ----------
export function kerne(cv, d, bild, Z) {
  const g = groesse(cv, d, d), m = d / 2, a = d * .205, yS = d * .69, yE = d * .285, k = weich(Z.kristall), r = a * .52, t = Z.t, uhr = Z.uhr, lang = a * 1.3, orte = {};
  const v = g.createRadialGradient(m, m, 0, m, m, m); v.addColorStop(0, '#16181f'); v.addColorStop(.7, '#0a0b10'); v.addColorStop(1, '#040507'); g.fillStyle = v; g.fillRect(0, 0, d, d);
  const zitter = (i, s) => [sin(uhr * 5.1 + i * 2.3) * s, cos(uhr * 4.3 + i * 3.7) * s], kugel = (x, y, r, al) => { g.globalAlpha = al; g.drawImage(bild, x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1; };
  if (k > 0) for (const [y0, j0] of [[yS, 0], [yE, -1]]) {                                       // zwei getrennte Kristallgitter: Nachbarn und ihre Bindungen
    const n = 3, P_ = (i, j) => { const z = zitter(i * 7 + j * 13 + y0, a * .012); return [m + i * a * (1 + (1 - k) * .5) + z[0], y0 + j * a * .86 * (1 + (1 - k) * .5) + z[1]]; }, da = i => k * max(0, 1 - abs(i) * a / (d * .62));
    g.lineCap = 'round'; for (let j = j0; j < j0 + 2; j++) for (let i = -n; i <= n; i++) for (const [p, q] of [[1, 0], [0, 1]]) { if (i + p > n || j + q > j0 + 1) continue; g.strokeStyle = `rgba(150,178,220,${.42 * min(da(i), da(i + p))})`; g.lineWidth = a * .055; g.beginPath(); g.moveTo(...P_(i, j)); g.lineTo(...P_(i + p, j + q)); g.stroke(); }
    for (let j = j0; j < j0 + 2; j++) for (let i = -n; i <= n; i++) if (i || j) kugel(...P_(i, j), r * .56, da(i) * .75);
  }
  const lose = k < .5, los = t !== null && t > .3, zS = zitter(1, a * .014), zE = zitter(2, a * .014), rueck = los && lose ? a * .72 * (1 - exp(-(t - .3) * 2.6)) : 0, S = [m + zS[0], yS + zS[1] + rueck], N = [m + zE[0], yE + zE[1]], hell = (...q) => { g.globalCompositeOperation = 'lighter'; schein(g, ...q); g.globalCompositeOperation = 'source-over'; };
  if (rueck > 3) { g.save(); g.setLineDash([3, 6]); g.strokeStyle = '#ffffff70'; g.lineWidth = 2; g.beginPath(); g.arc(m, yS, r, 0, TAU); g.stroke(); g.restore(); pfeil(g, m + r * 1.5, yS - r * .3, rueck + r * .7, '#fff', 5, 12); if (rueck > a * .3) orte['fährt zurück'] = { x: m + r * 1.5 + 60, y: yS + r * .35 }; }
  const voll = los ? max(0, 1 - (t - .3) * 6) : .75 + .25 * sin(uhr * 3.2); hell(...S, r * 2.6, WARM, .5 * voll); kugel(...S, r, 1); hell(...S, r * 1.35, WARM, .42 * voll); if (t !== null && t > .22 && t < .55) hell(...S, r * 3.4, [255, 240, 190], 1 - abs(t - .38) / .17);
  const weg = t === null ? 0 : (t - .34) / 1.55, y = yS + (yE - yS) * weg, satt = !lose && t !== null ? grenze((t - 1.80) / .16, 0, 1) : 0, R = satt ? GUT : WARM;
  g.strokeStyle = rgb(R, .6 + .35 * satt); g.lineWidth = 2.5; g.beginPath(); g.arc(...N, r * 1.18, 0, TAU); g.stroke(); hell(...N, r * 2.6, WARM, .6 * satt * (.85 + .15 * sin(uhr * 3.2))); if (satt && t < 2.7) { g.strokeStyle = rgb(GUT, max(0, 1 - (t - 1.85) / .8)); g.lineWidth = 3; g.beginPath(); g.arc(...N, r * (1.1 + (t - 1.85) * 2.2), 0, TAU); g.stroke(); } kugel(...N, r, 1); hell(...N, r * 1.35, WARM, .42 * satt);
  if (t !== null && t > .34) { const ende = d * .115, yy = lose ? max(ende, y) : y; if (lose || !satt) welle(g, m, yy, lang, a * .2, lose ? -.92 : 0, min(1, (t - .34) * 8)); if (lose && yy === ende) orte['zu rot'] = { x: m + a * .75, y: d * .13 }; }
  orte.sendet = { x: m - r - 42, y: yS + rueck }; orte[satt > .5 ? 'verschluckt' : 'nur Gelb passt'] = { x: m - r - (satt > .5 ? 52 : 58), y: yE }; return orte;
}

// ---------- Zeichen über dem 3D-Bild ----------
export function darueber(cv, w, h, Z, S, F) {
  const g = groesse(cv, w, h); if (Z.lupe > .6) return; const o = S.orte(), u = S.mass(), labor = Z.szene === 'labor', [q, e] = o.licht, lang = u * (labor ? 1.5 : 2.1), hoch = u * (labor ? .24 : .26), ruhig = 1 - min(1, Z.lupe * 2);
  for (const p of Z.fluege) if (p.k < 1) welle(g, q.x + (e.x - q.x) * p.k, q.y + (e.y - q.y) * p.k, lang, hoch, p.o0 + (p.o1 - p.o0) * p.k, ruhig * min(1, p.k * 6, (1 - p.k) * 9));
  if (Z.nah || Z.klein) return;
  if (!labor) { const [a, b] = o.mass; g.strokeStyle = '#f4f7ffb0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); for (const p of [a, b]) { g.moveTo(p.x - 5, p.y); g.lineTo(p.x + 5, p.y); } g.stroke(); }
  const v = labor ? Z.wipp > .5 ? Z.tempo / P.WIPP * .2 : Z.v : Z.v / 9; if (abs(v) > (labor ? .012 : .005)) { const l = grenze(v / .3, -1.6, 1.6) * u * (labor ? .62 : .8) + (v > 0 ? 8 : -8); pfeil(g, o.schub.x, o.schub.y + l / 2, -l, labor ? '#fff' : '#ffc52e', labor ? 6 : 4.5, labor ? 14 : 11); }
  if (Z.zeigWaage > .9 && Z.zaehlt) for (const s of [-1, 1]) { const p = S.schalenOrt(s), an = Z.tempo * -s > 0; pfeil(g, p.x, p.y + (s < 0 ? 9 : -9), s * 18, an ? '#fff' : '#ffffff66', 4.5, 10); }      // unter jeder Schale: wann sie zählt
  if (labor) tal(g, o, F, Z);
}
function tal(g, o, F, Z) {                                                      // kleines Diagramm rechts neben dem Gerät: so viel kommt durch, je nach Tempo der Quelle
  const x = o.rechts + 14, b = min(330, F.x + F.w - 22 - x), w = Z.zeigWaage, h = min(b * .72, 210, (w > .5 ? o.kopf - F.y : F.h * .62) - 62), y = F.y + (w > .5 ? 26 : 34); if (b < 90 || h < 40) return;
  const V = .6, X = v => x + (v / V + 1) / 2 * b, Y = v => y + h * .16 + (1 - (P.durch(v) - (1 - P.TIEFE)) / P.TIEFE) * h * .72, grund = y + h; g.fillStyle = '#091130e6'; g.beginPath(); g.roundRect(x - 10, y - 18, b + 20, h + 44, 12); g.fill(); g.strokeStyle = '#33478a'; g.lineWidth = 1.5; g.stroke();
  g.font = '500 14px Barlow,sans-serif'; g.fillStyle = FARBE.zahl; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('So viel Licht kommt durch', x, y - 3); g.strokeStyle = FARBE.achse; g.beginPath(); g.moveTo(x, grund); g.lineTo(x + b, grund); g.moveTo(X(0), grund - 4); g.lineTo(X(0), grund + 4); g.stroke(); g.font = '600 15px "Barlow Condensed",sans-serif'; g.fillText('↓ hinab', x, grund + 14); g.textAlign = 'right'; g.fillText('hinauf ↑', x + b, grund + 14); g.textAlign = 'center'; if (b > 150) g.fillText('steht', X(0), grund + 14);
  const [a, e] = Z.gezeigt, gut = Z.wipp > .5; if (e - a > .004) { g.lineWidth = 3; g.lineCap = g.lineJoin = 'round'; for (let i = 0; i < 70; i++) { const v = a + (e - a) * i / 70, n = a + (e - a) * (i + 1) / 70; g.strokeStyle = rgb(farbe((v + n) / 2 / .3)); g.beginPath(); g.moveTo(X(v), Y(v)); g.lineTo(X(n), Y(n)); g.stroke(); } }      // Kurve in der Farbe, die das Licht bei diesem Tempo hat
  if (h > 60) { const wort = (t, v, y, f) => { g.fillStyle = f; g.textAlign = 'center'; g.fillText(t, X(v), y); }; if (a < -.25) wort('zu rot', -.41, y + h * .72, FARBE.falsch); if (e > .25) wort('zu blau', .41, y + h * .72, '#9fd0ff'); if (e - a > .5) wort('passt', 0, y + h * .34, rgb(WARM)); }
  const punkt = (v, r, f) => { g.fillStyle = '#091130'; g.beginPath(); g.arc(X(v), Y(v), r + 2, 0, TAU); g.fill(); g.fillStyle = f; g.beginPath(); g.arc(X(v), Y(v), r, 0, TAU); g.fill(); };
  if (gut) { g.save(); g.setLineDash([4, 5]); g.strokeStyle = '#ffffff90'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(-P.WIPP), Y(-P.WIPP)); g.lineTo(X(P.WIPP), Y(P.WIPP)); g.stroke(); g.restore(); const an = Z.tempo > 0 ? 1 : -1; for (const s of [-1, 1]) punkt(s * P.WIPP, s === an ? 7 : 4.5, '#fff'); } else punkt(Z.v, 7, abs(Z.v) > .02 ? rgb(farbe(Z.v / .3)) : '#fff');
}
