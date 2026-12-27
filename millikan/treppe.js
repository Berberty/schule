// Das Bild „Rampe oder Treppe“: jede Messung ein Punkt, nach der Größe sortiert. Neue Punkte schieben sich an ihren Platz.
import { passt } from './physik.js';
const { min, max, round, abs, exp } = Math, komma = (x, n) => x.toFixed(n).replace('.', ',');
export class Treppe {
  constructor(cv, gross) { this.cv = cv; this.x = cv.getContext('2d'); this.gross = gross; this.p = []; this.s = 0; this.zeigStufe = false; this.max = 10; this.fertig = false; }
  groesse(w, h, k) { this.w = w; this.h = h; this.k = k; const W = round(w * k), H = round(h * k); if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; } this.wach = 1; }
  setze(q, neu) {                                                              // q: Ladungen in 1e-19 C; neu = Index der jüngsten Messung
    const ord = q.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]); this.p = q.map((v, i) => { const alt = this.p[i]; return { q: v, i, px: alt ? alt.px : null, jung: i === neu ? 1 : alt?.jung || 0 }; }); ord.forEach(([, i], r) => this.p[i].rang = q.length < 3 ? i : r);      // die ersten zwei in der Reihenfolge des Messens this.max = max(10, ...q.map(v => v + .6)); this.wach = 1;
  }
  ort(p) { const l = this.gross ? 40 : 30, b = this.w - l - (this.gross ? 40 : 12), n = max(this.p.length, this.gross ? 12 : 14); return { x: l + 8 + (b - 10) * (p.rang + .5) / n, y: this.Y(p.q) }; }
  Y(q) { const o = this.gross ? 12 : 7, u = this.gross ? 12 : 8; return this.h - u - (this.h - o - u) * q / this.max; }
  schritt(dt) { let a = false; const k = 1 - exp(-dt * 7); for (const p of this.p) { const z = this.ort(p).x; if (p.px === null) p.px = this.w + 14; if (abs(p.px - z) > .2) { p.px += (z - p.px) * k; a = true; } if (p.jung > 0) { p.jung = max(0, p.jung - dt * .55); a = true; } } if (a) this.wach = 1; }
  male() {
    if (!this.wach) return; this.wach = 0; const { x, w, h, k, gross } = this, l = gross ? 40 : 30; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, h);
    x.strokeStyle = '#7f95cf'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(l, 4); x.lineTo(l, this.Y(0)); x.lineTo(w - 4, this.Y(0)); x.stroke();
    x.font = `500 ${gross ? 15 : 13}px "Barlow",sans-serif`; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillStyle = '#c9d5f7'; for (let v = 0; v <= this.max; v += gross ? 2 : 5) { const y = this.Y(v); x.fillText(v, l - 6, y); x.fillRect(l - 3, y - .7, 3, 1.4); }
    if (this.zeigStufe) for (let n = 1; n * this.s <= this.max; n++) { const y = this.Y(n * this.s), voll = this.p.some(p => round(p.q / this.s) === n && passt(p.q, this.s)); x.strokeStyle = this.fertig ? '#7ff0a8' : voll ? '#ffc52e' : '#ffc52e66'; x.lineWidth = voll ? 2.2 : 1.4; x.setLineDash(voll ? [] : [5, 5]); x.beginPath(); x.moveTo(l, y); x.lineTo(w - (this.fertig && gross ? 38 : 4), y); x.stroke(); x.setLineDash([]); if (this.fertig && gross) { x.textAlign = 'left'; x.fillStyle = '#7ff0a8'; x.font = '600 16px "Barlow Condensed",sans-serif'; x.fillText(n === 1 ? 'e' : n + ' e', w - 32, y); } }
    const r = gross ? min(5.5, max(3.6, 150 / max(20, this.p.length))) : 3.4; for (const p of this.p) { const y = this.Y(p.q), ok = this.zeigStufe && (this.fertig || passt(p.q, this.s)); if (p.jung) { x.fillStyle = `rgba(255,197,46,${.55 * p.jung})`; x.beginPath(); x.arc(p.px, y, r + 9 * p.jung, 0, 7); x.fill(); } x.fillStyle = this.zeigStufe && !ok ? '#ff8d7a' : p.jung > .05 ? '#ffc52e' : '#fff'; x.beginPath(); x.arc(p.px, y, r, 0, 7); x.fill(); if (this.zeigStufe && !ok) { x.strokeStyle = '#ff8d7a88'; x.lineWidth = 1.5; const n = max(1, round(p.q / this.s)); x.beginPath(); x.moveTo(p.px, y); x.lineTo(p.px, this.Y(n * this.s)); x.stroke(); } }
    if (!this.p.length) { x.textAlign = 'center'; x.fillStyle = '#9fb0dd'; x.font = '500 15px "Barlow",sans-serif'; x.fillText('Hier erscheinen deine Messwerte', l + (w - l) / 2, h * .45); }
  }
}
