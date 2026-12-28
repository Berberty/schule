// Zwei gezeichnete Bilder: der Verlauf beim Zählen und das Paaren der Anlagen.
import { FARBE } from './buehne.js';
const { min, max, abs, PI, log10, floor, random, exp } = Math, GELB = '#e8ae2e', GRUEN = '#5fa046', schrift = (n, f = 'Barlow') => `600 ${n}px "${f}",sans-serif`;
export class Blatt { constructor(c) { this.c = c; this.x = c.getContext('2d'); this.w = 0; } groesse() { const r = this.c.getBoundingClientRect(), d = min(2, devicePixelRatio || 1); if (!r.width || r.width === this.w && r.height === this.h) return !!r.width; this.w = r.width; this.h = r.height; this.c.width = r.width * d; this.c.height = r.height * d; this.x.setTransform(d, 0, 0, d, 0, 0); return true; } }

// Verlauf: waagrecht die Zahl der gezählten Erbsen, senkrecht „gelbe auf eine grüne“. Gestrichelte Linien nur an ganzen Zahlen, keine wird vorher betont.
export class Verlauf extends Blatt {
  constructor(c) { super(c); this.leer(); } leer() { this.p = []; this.alt = []; this.fertig = false; }
  dazu(g, r) { if (r) this.p.push([g + r, g / r]); }
  neu() { if (this.p.length) this.alt.push(this.p); this.alt = this.alt.slice(-4); this.p = []; this.fertig = false; }
  zurueck() { this.p = this.alt.pop() || []; this.fertig = this.p.length > 0; }
  male() {
    if (!this.groesse()) return; const { x, w, h } = this, l = 26, re = this.fertig ? 54 : 12, o = 26, u = h - 20, X = n => l + (w - l - re) * (log10(max(5, n)) - log10(5)) / (log10(9000) - log10(5)), Y = v => u - (u - o) * (max(.4, min(6.2, v)) - .4) / 5.8; x.clearRect(0, 0, w, h); x.font = schrift(13); x.textBaseline = 'middle';
    x.lineWidth = 1; for (let v = 1; v <= 6; v++) { x.strokeStyle = '#33478a'; x.setLineDash([3, 4]); x.beginPath(); x.moveTo(l, Y(v)); x.lineTo(w - re, Y(v)); x.stroke(); x.fillStyle = FARBE.zahl; x.textAlign = 'right'; x.fillText(v, l - 7, Y(v)); } x.setLineDash([]); x.textAlign = 'center'; for (const n of [10, 100, 1000, 8000]) x.fillText(n, X(n), h - 9);
    const linie = (p, f, d) => { x.strokeStyle = f; x.lineWidth = d; x.lineJoin = 'round'; x.beginPath(); p.forEach(([n, v], i) => i ? x.lineTo(X(n), Y(v)) : x.moveTo(X(n), Y(v))); x.stroke(); }; for (const a of this.alt) linie(a, '#7f95cf77', 1.5); if (this.p.length) { linie(this.p, this.fertig ? FARBE.gut : '#fff', 2.6); const e = this.p.at(-1); x.fillStyle = this.fertig ? FARBE.gut : '#ffc52e'; x.beginPath(); x.arc(X(e[0]), Y(e[1]), 5, 0, 7); x.fill(); } if (this.fertig) { x.fillStyle = FARBE.gut; x.font = schrift(22, 'Barlow Condensed'); x.textAlign = 'right'; x.fillText('3 : 1', w - 8, Y(3)); }
  }
}

// Erbse mit ihren zwei Anlagen als kleine Punkte
export function erbse(x, X, Y, r, a, b) { const g = a || b, v = x.createRadialGradient(X - r * .35, Y - r * .4, r * .1, X, Y, r * 1.05); v.addColorStop(0, g ? '#ffe08a' : '#a9d58a'); v.addColorStop(.5, g ? GELB : GRUEN); v.addColorStop(1, g ? '#9a6a10' : '#2c5a1c'); x.fillStyle = v; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); if (r > 9) for (const [s, q] of [[-1, a], [1, b]]) anlage(x, X + s * r * .38, Y, r * .27, q); }
export function anlage(x, X, Y, r, g) { x.fillStyle = g ? '#ffd257' : '#3f8a2a'; x.strokeStyle = '#1b1500'; x.lineWidth = max(1, r * .28); x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); x.stroke(); }
// Aus der Blüte kommen Pollen und Eizellen, jeweils mit nur einer Anlage. Der Zufall führt sie zusammen, die Erbse fällt in eines von vier Fächern.
export class Paare extends Blatt {
  constructor(c) { super(c); this.t = 0; this.n = [0, 0, 0, 0]; this.fl = []; this.warte = .3; this.zahl = 0; this.MAX = 120; }
  schritt(dt) {
    this.t += dt; if (this.zahl < this.MAX && (this.warte -= dt) < 0) { const k = this.zahl; this.zahl++; this.warte = k < 3 ? 1.7 : k < 8 ? .6 : .1; this.fl.push({ a: +(random() < .5), b: +(random() < .5), t: 0, d: k < 3 ? 1.7 : k < 8 ? 1.15 : .8 }); }
    for (const f of this.fl) { f.t += dt / f.d; if (f.t >= 1 && !f.da) { f.da = 1; this.n[this.fach(f)]++; this.klang?.(f.a || f.b); } } this.fl = this.fl.filter(f => !f.da);
  }
  fach(f) { return f.a ? f.b ? 0 : 1 : f.b ? 2 : 3; }
  get fertig() { return this.zahl >= this.MAX && !this.fl.length; }
  male() {
    if (!this.groesse()) return; const { x, w, h } = this, m = w / 2, y1 = 44, y2 = 92, bo = h - 42, br = w / 4, F = i => br * (i + .5), r = 4.9, sp = max(3, floor((br - 14) / (2 * r + 1))); x.clearRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle';
    for (const [X, n, s] of [[m - 92, 'Pollen', 0], [m + 92, 'Eizelle', 1]]) { x.fillStyle = '#13224f'; x.strokeStyle = '#4a62ab'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(X - 40, y1 - 18, 80, 36, 18); x.fill(); x.stroke(); anlage(x, X - 14, y1, 9, 1); anlage(x, X + 14, y1, 9, 0); x.fillStyle = '#fff'; x.font = schrift(16, 'Barlow Condensed'); x.fillText(n, X, 13); }
    for (let i = 0; i < 4; i++) { const [a, b] = [[1, 1], [1, 0], [0, 1], [0, 0]][i]; x.strokeStyle = '#4a62ab'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(br * i + 5, bo - 66); x.lineTo(br * i + 5, bo); x.lineTo(br * (i + 1) - 5, bo); x.lineTo(br * (i + 1) - 5, bo - 66); x.stroke(); erbse(x, F(i), bo + 21, 15, a, b); for (let j = 0; j < this.n[i]; j++) erbse(x, F(i) + (j % sp - (sp - 1) / 2) * (2 * r + 1), bo - r - 2 - floor(j / sp) * (2 * r), r, a, b); }
    for (const f of this.fl) { const e = k => k * k * (3 - 2 * k), k = min(1, f.t / .4), q = max(0, min(1, (f.t - .5) / .5)); if (f.t < .42) { const s = e(k); anlage(x, m - 92 + (f.a ? -14 : 14) + (92 - 9 - (f.a ? -14 : 14)) * s, y1 + (y2 - y1) * s, 8, f.a); anlage(x, m + 92 + (f.b ? -14 : 14) + (-92 + 9 - (f.b ? -14 : 14)) * s, y1 + (y2 - y1) * s, 8, f.b); } else erbse(x, m + (F(this.fach(f)) - m) * e(q), y2 + (bo - 20 - y2) * q * q, 20 - 15 * q, f.a, f.b); }
  }
}
