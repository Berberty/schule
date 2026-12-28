// Selbst auf ein Goldatom schießen: Wie klein muss die positive Ladung sein, damit ein Teilchen zurückkommt?
import { bahn, ATOM, NAH } from './physik.js';
import { leinwand } from './buehne.js';
let PUNKT;
const { sin, cos, min, max, PI, exp, random, hypot, abs } = Math, glatt = k => k * k * (3 - 2 * k);
const FENSTER = [2e5, 2e4, 2e3, 200, 200];                         // halbe Breite des Bildes in fm je Stufe
export class Atom {
  constructor() { this.neu(); let s = 7; const z = () => (s = (s * 16807) % 2147483647) / 2147483647; this.e = Array.from({ length: 79 }, () => { const a = z() * 2 * PI, r = Math.sqrt(z()) * .95; return [r * cos(a), r * sin(a)]; }); }
  neu() { this.s = 0; this.R = ATOM; this.H = FENSTER[0]; this.schuesse = []; this.plan = []; this.y = .3; this.weit = false; this.lauf = null; this.t = 0; this.fang = false; this.ruft = true; }
  drueck() { if (this.s > 3 || this.lauf) return false; this.schuesse.length = this.plan.length = 0; const s = ++this.s; this.lauf = { art: 'druck', t: 0, R0: this.R, R1: ATOM / 10 ** s, H0: this.H, H1: FENSTER[s] }; return true; }
  stelle(s) { this.schuesse.length = this.plan.length = 0; this.lauf = null; this.weit = false; this.s = s; this.R = ATOM / 10 ** s; this.H = FENSTER[s]; }      // ohne Fahrt auf diese Stufe, für „Zurück“
  fern() { if (this.lauf) return; this.schuesse.length = this.plan.length = 0; this.weit = true; this.lauf = { art: 'fern', t: 0, H0: this.H, H1: FENSTER[0] }; }
  schuss(y, verz = 0) { this.plan.push({ y, verz }); }
  salve(n) { for (let i = 0; i < n; i++) this.schuss(-.92 + 1.84 * (i + .5) / n + (random() - .5) * .02, .05 * ((i * 7) % n) + .02 * random()); }
  get ruhig() { return !this.lauf && !this.plan.length && this.schuesse.every(s => s.fertig); }
  schritt(dt, frei) {
    this.t += dt; const e = this.e_ = min(frei.w, frei.h) / 2; this.X = max(1.3, frei.w / 2 / e + .12); const L = this.lauf;
    if (L) { L.t += dt; if (L.art === 'druck') { const a = glatt(min(1, L.t / 1.1)), b = glatt(max(0, min(1, (L.t - 1.25) / 1.1))); this.R = L.R0 * (L.R1 / L.R0) ** a; this.H = L.H0 * (L.H1 / L.H0) ** b; if (L.t > (L.H1 === L.H0 ? 1.25 : 2.4)) this.fertig(L); } else { const a = glatt(min(1, L.t / 3.2)); this.H = L.H0 * (L.H1 / L.H0) ** a; if (L.t > 3.3) this.fertig(L); } }
    for (const p of this.plan) p.verz -= dt; for (const p of this.plan.filter(p => p.verz <= 0)) { const q = bahn(p.y, NAH / this.H, this.R / this.H, this.X); this.schuesse.push({ ...q, i: 0, y: p.y, hand: p.hand }); this.feuer?.(p); } this.plan = this.plan.filter(p => p.verz > 0);
    for (const s of this.schuesse) if (!s.fertig) { s.i += dt * 1.75 / s.dt; if (s.i >= s.p.length / 2 - 1) { s.i = s.p.length / 2 - 1; s.fertig = true; s.alt = 0; this.ende?.(s); } } else s.alt += dt;
    const v = this.schuesse.filter(s => s.fertig); if (v.length > 40) this.schuesse.splice(this.schuesse.indexOf(v[0]), 1);
  }
  fertig(L) { this.R = L.R1 || this.R; this.H = L.H1; this.lauf = null; this.bereit?.(L.art); }
  male(x, frei, zielt) {
    PUNKT ||= leinwand(52, 52, g => { const v = g.createRadialGradient(26, 26, 0, 26, 26, 26); v.addColorStop(0, '#fff'); v.addColorStop(.2, 'rgba(255,246,220,.9)'); v.addColorStop(.45, 'rgba(255,220,150,.22)'); v.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = v; g.fillRect(0, 0, 52, 52); });
    const cx = frei.x + frei.w / 2, cy = frei.y + frei.h / 2, e = this.e_ || 100, H = this.H, k = this.R / H * e, A = ATOM / H * e; this.m = { cx, cy, e };
    x.save(); x.beginPath(); x.rect(frei.x, frei.y, frei.w, frei.h); x.clip();
    // Hülle mit Elektronen
    if (A < 4 * e) { const g = x.createRadialGradient(cx, cy, A * .6, cx, cy, A); g.addColorStop(0, 'rgba(90,130,255,0)'); g.addColorStop(.92, 'rgba(110,150,255,.12)'); g.addColorStop(1, 'rgba(130,170,255,.30)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, A, 0, 7); x.fill(); x.setLineDash([5, 6]); x.strokeStyle = 'rgba(160,190,255,.6)'; x.lineWidth = 1.5; x.stroke(); x.setLineDash([]); }
    // positive Ladung: je kleiner, desto dichter
    { const d = min(1, .30 + .18 * Math.log10(ATOM / this.R)), r = max(k, 2.2), sichtbar = k > .4 ? 1 : max(.0, k / .4); if (sichtbar > .02) { x.globalAlpha = sichtbar; if (k < e * .3) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r * 4 + 8); g.addColorStop(0, `rgba(255,128,112,${.5 * d})`); g.addColorStop(1, 'rgba(255,100,80,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * 4 + 8, 0, 7); x.fill(); }
      const g = x.createRadialGradient(cx - r * .3, cy - r * .35, r * .1, cx, cy, r); g.addColorStop(0, `rgba(255,214,204,${d})`); g.addColorStop(.6, `rgba(255,128,112,${d})`); g.addColorStop(1, `rgba(170,58,48,${d})`); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      if (r > 9) { x.fillStyle = `rgba(255,244,240,${.55 + .4 * d})`; const n = r > 60 ? 21 : 7, f = max(11, min(22, r * .3)); x.font = `600 ${f}px "Barlow",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 0; i < n; i++) { const a = i * 2.39996, q = r * .86 * Math.sqrt((i + .3) / n); x.fillText('+', cx + q * cos(a), cy + q * sin(a) + 1); } } x.globalAlpha = 1; } }
    if (A < 40 * e) { x.fillStyle = '#78b2ff'; for (const [a, b] of this.e) { const X = cx + a * A, Y = cy + b * A; if (abs(X - cx) > e * 3 || abs(Y - cy) > e * 3) continue; x.beginPath(); x.arc(X, Y, 2.4, 0, 7); x.fill(); } }
    // Bahnen
    x.lineJoin = x.lineCap = 'round'; for (const s of this.schuesse) { const n = Math.floor(s.i), f = s.w > 90 ? '127,240,168' : '255,240,205', a = s.w > 90 ? .95 : s.fertig ? max(.16, .75 - s.alt * .5) : .8; x.strokeStyle = `rgba(${f},${a})`; x.lineWidth = s.w > 90 ? 3 : 1.7; x.beginPath(); for (let i = 0; i <= n; i++) { const X = cx + s.p[2 * i] * e, Y = cy - s.p[2 * i + 1] * e; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); if (s.w > 90) this.pfeil(x, s, n, cx, cy, e, f); if (!s.fertig) { const X = cx + s.p[2 * n] * e, Y = cy - s.p[2 * n + 1] * e; x.globalCompositeOperation = 'lighter'; x.drawImage(PUNKT, X - 17, Y - 17, 34, 34); x.globalCompositeOperation = 'source-over'; x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(X, Y, 6, 0, 7); x.fill(); x.strokeStyle = '#a3301f'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(X - 3.4, Y); x.lineTo(X + 3.4, Y); x.moveTo(X, Y - 3.4); x.lineTo(X, Y + 3.4); x.stroke(); } }
    x.font = '500 16px "Barlow",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#c9d5f7'; if (!this.weit) x.fillText(this.s ? `Kugel ${String(10 ** this.s).replace(/\B(?=(\d{3})+$)/g, '\u202f')}-mal kleiner als das Atom` : 'Goldatom: Plusladung rot, Elektronen blau', cx, frei.y + frei.h - 14); if (this.s && !this.weit) this.ganzes(x, frei); if (this.weit && !this.lauf) { x.strokeStyle = '#f4f7ff'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(cx, cy + 34); x.lineTo(cx, cy + 6); x.moveTo(cx - 5, cy + 13); x.lineTo(cx, cy + 6); x.lineTo(cx + 5, cy + 13); x.stroke(); x.fillStyle = '#0b1534e6'; x.beginPath(); x.roundRect(cx - 72, cy + 36, 144, 26, 8); x.fill(); x.font = '600 16px "Barlow Condensed",sans-serif'; x.fillStyle = '#f4f7ff'; x.fillText('hier sitzt der Kern', cx, cy + 50); }
    // Zielen: derselbe gelbe Griff wie an jedem Regler
    if (zielt) { const [X, Y] = this.hand = [frei.x + 32, cy - this.y * e]; x.setLineDash([3, 8]); x.strokeStyle = 'rgba(255,240,205,.6)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X + 22, Y); x.lineTo(cx + frei.w / 2, Y); x.stroke(); x.setLineDash([]); if (this.ruft) { x.fillStyle = `rgba(255,197,46,${.26 + .12 * sin(this.t * 4)})`; x.beginPath(); x.arc(X, Y, 28, 0, 7); x.fill(); } x.fillStyle = '#fff'; x.beginPath(); x.arc(X, Y, 19, 0, 7); x.fill(); x.fillStyle = '#ffc52e'; x.beginPath(); x.arc(X, Y, 16, 0, 7); x.fill(); x.strokeStyle = '#1b1500'; x.lineWidth = 2.4; x.lineCap = x.lineJoin = 'round'; x.beginPath(); for (const v of [-1, 1]) { x.moveTo(X - 5, Y + v * 5); x.lineTo(X, Y + v * 10); x.lineTo(X + 5, Y + v * 5); } x.stroke(); }
    x.restore();
  }
  // kleines Bild des ganzen Atoms, damit man beim Heranzoomen sieht, wie winzig die Ladung geworden ist
  ganzes(x, frei) {
    const r = 27, X = frei.x + frei.w - r - 14, Y = frei.y + r + 6; x.fillStyle = '#0b0806'; x.beginPath(); x.arc(X, Y, r + 3, 0, 7); x.fill(); x.strokeStyle = 'rgba(160,190,255,.8)'; x.lineWidth = 1.4; x.setLineDash([3, 3]); x.beginPath(); x.arc(X, Y, r, 0, 7); x.stroke(); x.setLineDash([]); x.fillStyle = 'rgba(120,178,255,.75)'; for (let i = 0; i < 79; i += 3) { x.beginPath(); x.arc(X + this.e[i][0] * r, Y + this.e[i][1] * r, 1, 0, 7); x.fill(); } x.fillStyle = '#ff8070'; x.beginPath(); x.arc(X, Y, max(1.1, r * this.R / ATOM), 0, 7); x.fill();
    x.font = '500 14px "Barlow",sans-serif'; x.textAlign = 'right'; x.fillStyle = '#0b0806b0'; x.fillRect(X + r - 84, Y + r + 5, 86, 18); x.fillStyle = '#c9d5f7'; x.fillText('ganzes Atom', X + r, Y + r + 14); x.textAlign = 'center';
  }
  pfeil(x, s, n, cx, cy, e, f) {                                   // Pfeilspitze auf dem Rückweg eines umgekehrten Teilchens
    let u = 0; for (let i = 1; i <= n; i++) if (s.p[2 * i] > s.p[2 * u]) u = i; let i = u; while (i < n && s.p[2 * i] > -.55) i++; if (s.p[2 * i] > -.55 || i <= u) return; const X = cx + s.p[2 * i] * e, Y = cy - s.p[2 * i + 1] * e, a = Math.atan2(-(s.p[2 * i + 1] - s.p[2 * i - 1]), s.p[2 * i] - s.p[2 * i - 2]); x.fillStyle = `rgba(${f},1)`; x.beginPath(); x.moveTo(X + 11 * cos(a), Y + 11 * sin(a)); for (const d of [2.5, -2.5]) x.lineTo(X + 10 * cos(a + d), Y + 10 * sin(a + d)); x.fill();
  }
  ziele(Y) { const y = max(-.94, min(.94, (this.m.cy - Y) / this.m.e)); this.y = this.fang && abs(y) < .11 ? .015 : y; }      // beim Kern rastet die Mitte ein
}
