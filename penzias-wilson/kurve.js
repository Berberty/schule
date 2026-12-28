// Diagramm im Bedienfeld: blaue Fläche erwartet, rote Fläche zu viel, weiße Linie der Messwert, gelb der neueste Punkt.
import { luftmenge } from './physik.js';
import { FARBE } from './buehne.js';
const { min, max, round, floor, exp, PI, sin, abs } = Math, BLAU = '#5f7fd8', ROT = FARBE.falsch, WEISS = '#fff', LEISE = FARBE.zahl, LINIE = '#24366f', NB = '\u00a0';
const kom = (x, n = 1) => x.toFixed(n).replace('.', ',');
export class Kurve {
  constructor(c) { this.c = c; this.g = c.getContext('2d'); this.art = 'kreis'; this.ym = 15; this.leer(); }
  groesse() { const r = this.c.getBoundingClientRect(), d = min(3, devicePixelRatio || 1); if (!r.width) return; this.w = r.width; this.h = r.height; const w = round(r.width * d), h = round(r.height * d); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; } this.d = d; }
  modus(a) { this.art = a; this.leer(); this.ym = { jahr: 8.6, kreis: 22 }[a] || 16; this.groesse(); }
  leer() { this.kreis = new Array(120).fill(null); this.luft = new Array(25).fill(null); this.jahr = new Array(90).fill(null); this.gerade = 0; this.monat = 0; this.t = 0; this.vor = undefined; }
  voll(a) { return a === 'kreis' ? this.kreis.filter(Boolean).length / 120 : this.luft.filter(Boolean).length / 25; }
  /** nimmt die Messung auf. Springt der Regler, werden die Werte dazwischen beim Schwenken mitgenommen */
  takt(dt, m) {
    this.t += dt; this.m = m; if (m.still) return void (this.vor = undefined); const o = { r: m.r, w: m.w, z: m.z }, fuell = (A, i) => { i = max(0, min(A.length - 1, i)); const a = this.vor ?? i, v = this.o || o, n = abs(i - a); if (n && n < A.length / 3) for (let k = 1; k < n; k++) A[a + (i > a ? k : -k)] ||= { r: v.r + (o.r - v.r) * k / n, w: v.w + (o.w - v.w) * k / n, z: o.z }; A[i] ||= { ...o }; this.vor = i; this.o = o; };
    if (this.art === 'kreis' && m.schritt === 'stadt') fuell(this.kreis, min(119, floor(m.az / 3))); else if (this.art === 'luft' && m.schritt === 'luft' && !this.gerade) fuell(this.luft, round((min(4, luftmenge(m.h)) - 1) * 8)); else if (this.art === 'jahr' && this.monat > 0) fuell(this.jahr, floor(this.monat * 89.9)); else this.vor = undefined;
  }
  male() {
    if (!this.w || !this.c.offsetParent) return; const { g, w, h, d } = this; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
    const L = 28, R = 12, O = 9, U = 23, B = w - L - R, H = h - O - U, ym = this.ym, Y = v => O + H * (1 - min(1, v / ym)), schrift = (n = 14, f = 600) => { g.font = `${f} ${n}px "Barlow Condensed",sans-serif`; }; g.textBaseline = 'middle'; g.lineWidth = 1; schrift();
    for (const v of ym > 10 ? this.art === 'kreis' ? [0, 5, 10] : [0, 5, 10, 15] : [0, 2, 4, 6, 8]) { if (v > ym) continue; g.strokeStyle = v ? LINIE : FARBE.achse; g.beginPath(); g.moveTo(L, round(Y(v)) + .5); g.lineTo(w - R, round(Y(v)) + .5); g.stroke(); if (v % (ym > 10 ? 10 : 4) === 0) { g.fillStyle = LEISE; g.textAlign = 'right'; g.fillText(v, L - 6, Y(v)); } }
    const zug = (T, o, u, f, al = 1) => { g.globalAlpha = al; g.fillStyle = f; g.beginPath(); T.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](p.x, o(p))); for (let k = T.length; k--;) g.lineTo(T[k].x, u(T[k])); g.fill(); g.globalAlpha = 1; };
    const flaeche = P => { let i = 0; while (i < P.length) { while (i < P.length && !P[i]) i++; let j = i; while (j < P.length && P[j]) j++; if (j > i) { const T = P.slice(i, j); if (T.length === 1) T.push({ ...T[0], x: T[0].x + 2 }); zug(T, p => Y(p.r) + 1, () => Y(0), BLAU); zug(T, p => Y(p.w), p => Y(p.r) - 1, ROT); g.strokeStyle = WEISS; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); T.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](p.x, Y(p.w))); g.stroke(); } i = j; } };
    const inn = (P, x0, breit) => { const T = P.filter(p => p && abs(p.x - x0) < breit / 2 + 6); if (T.length < 3 || T.at(-1).x - T[0].x < breit) return; const p = T[T.length >> 1], n = min(16, (Y(p.r) - Y(p.w)) * .86), q = min(16, (Y(0) - Y(p.r)) * .80); g.textAlign = 'center'; if (n > 11) { schrift(n, 700); g.fillStyle = '#2b0a05'; g.fillText(`zu viel ${kom(p.z)}${NB}K`, x0, (Y(p.r) + Y(p.w)) / 2 + .5); } if (q > 11) { schrift(q, 700); g.fillStyle = '#060d26'; g.fillText('erwartet', x0, (Y(0) + Y(p.r)) / 2 + .5); } schrift(); };
    if (this.art === 'kreis') {
      const X = a => L + B * a / 360, P = this.kreis.map((p, i) => p && { ...p, x: X(i * 3 + 1.5) }); flaeche(P); this.achse([['Nord', 0], ['Ost', 90], ['Süd', 180], ['West', 270], ['Nord', 360]].map(([t, a]) => [t, X(a)]), h, L, w - R);
      for (const [t, a] of [['New York', 23], ['Milchstraße', 156]]) { const x = X(a), b = g.measureText(t).width / 2; g.strokeStyle = '#ffffffb0'; g.lineWidth = 1.5; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(x, O + 11); g.lineTo(x, Y(0)); g.stroke(); g.setLineDash([]); g.fillStyle = WEISS; g.textAlign = 'center'; g.fillText(t, max(L + b, min(w - R - b, x)), O + 3); }
      if (this.m) { const p = this.kreis[min(119, floor(this.m.az / 3))]; if (p) this.punkt(X(this.m.az), Y(p.w)); } return;
    }
    if (this.art === 'luft') {
      const X = a => L + B * a / 4.1, A = this.luft.map((p, i) => p && { ...p, x: X(1 + i / 8) }); flaeche(A); this.achse([['ohne', X(0)], ['1-fach', X(1)], ['2-fach', X(2)], ['3-fach', X(3)], ['4-fach', X(4)]], h, L, w - R); const k = this.gerade;
      if (k > 0) { const a = this.luft[0], e = this.luft[24], s = (e.w - a.w) / 3, q = (e.r - a.r) / 3, x = 1 - k, T = [{ x: X(x), r: a.r - q * k, w: a.w - s * k }, { x: X(1), r: a.r, w: a.w }]; zug(T, p => Y(p.r) + 1, () => Y(0), BLAU, .45); zug(T, p => Y(p.w), p => Y(p.r) - 1, ROT, .55); g.strokeStyle = FARBE.kraft; g.lineWidth = 2.4; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(X(1), Y(a.w)); g.lineTo(X(x), Y(a.w - s * k)); g.stroke(); g.setLineDash([]); if (k >= 1) { this.punkt(X(0), Y(a.w - s)); g.fillStyle = WEISS; g.textAlign = 'left'; schrift(17, 700); g.fillText(`${kom(this.ohne ?? a.w - s)}${NB}K`, X(0) + 8, Y(a.w - s) - 16); } }
      else if (this.m) { const i = round((min(4, luftmenge(this.m.h)) - 1) * 8), p = this.luft[i]; if (p) this.punkt(X(min(4, luftmenge(this.m.h))), Y(p.w)); } return;
    }
    if (this.art === 'jahr') { const X = q => L + B * q, P = this.jahr.map((p, i) => p && { ...p, x: X(i / 89) }); flaeche(P); inn(P, X(.5), 100); this.achse([['Juli 1964', X(0)], ['Okt.', X(.333)], ['Jan.', X(.667)], ['April 1965', X(1)]], h, L, w - R); const p = this.jahr[min(89, floor(this.monat * 89.9))]; if (p) this.punkt(X(this.monat), Y(p.w)); }
  }
  achse(M, h, l, r) { const g = this.g; g.fillStyle = LEISE; g.textAlign = 'center'; for (const [t, x] of M) { const b = g.measureText(t).width / 2; g.fillText(t, max(l + b - 4, min(r - b + 4, x)), h - 11); } }
  punkt(x, y) { const g = this.g; g.fillStyle = '#ffc52e55'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.fillStyle = '#ffc52e'; g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill(); g.strokeStyle = WEISS; g.lineWidth = 2; g.stroke(); }
}
