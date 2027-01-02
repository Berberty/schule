'use strict';/*teil*/
/* leuchtende Kugel */
function ball(c, x, y, r, col, o = {}) {
  c.save();
  if (o.glow !== false) { const g0 = c.createRadialGradient(x, y, r * 0.5, x, y, r * 2.6); g0.addColorStop(0, hexA(col, 0.38)); g0.addColorStop(1, hexA(col, 0)); c.fillStyle = g0; c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill(); }
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, mix(col, '#ffffff', 0.75)); g.addColorStop(0.45, col); g.addColorStop(1, mix(col, COL.bench, 0.5));
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.strokeStyle = COL.bench; c.lineWidth = 1.5; c.stroke(); c.restore();
}
/* Schrift mit dunklem Rand, damit sie über allem lesbar bleibt */
const TS = innerWidth < 560 ? 1.5 : 1.22;   /* Schrift im Bild am Handy größer */
function tx(c, s, x, y, o = {}) {
  c.save(); c.font = (o.it ? 'italic ' : '') + (o.wt || 600) + ' ' + Math.round((o.size || 16) * TS) + 'px ' + (o.font || FB); c.textAlign = o.al || 'center'; c.textBaseline = o.base || 'alphabetic';
  c.lineJoin = 'round'; c.lineWidth = o.ol == null ? 4.5 : o.ol; c.strokeStyle = COL.bench; if (c.lineWidth) c.strokeText(s, x, y);
  c.fillStyle = o.col || COL.ink; c.fillText(s, x, y); c.restore();
}
/* Vektorbezeichnung: kursiver Buchstabe, Index, Pfeil darüber */
function vlabel(c, b, sub, x, y, col, size = 23) {
  size *= 1.12; c.save(); c.font = 'italic 400 ' + size + 'px ' + FM; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const wb = c.measureText(b).width; c.lineWidth = 4.5; c.strokeStyle = COL.bench; c.strokeText(b, x, y); c.fillStyle = col; c.fillText(b, x, y);
  if (sub) { c.font = '400 ' + (size * 0.66) + 'px ' + FM; c.strokeText(sub, x + wb + 1, y + size * 0.24); c.fillText(sub, x + wb + 1, y + size * 0.24); }
  const ay = y - size * 0.86; c.strokeStyle = COL.bench; c.lineWidth = 4.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 1, ay); c.lineTo(x + wb + 3, ay); c.stroke();
  c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 1, ay); c.lineTo(x + wb + 2, ay); c.stroke();
  c.fillStyle = col; c.beginPath(); c.moveTo(x + wb + 5, ay); c.lineTo(x + wb - 1.5, ay - 3.4); c.lineTo(x + wb - 1.5, ay + 3.4); c.closePath(); c.fill(); c.restore();
}
/* Bezeichnung neben der Pfeilspitze */
function tipLab(c, x1, y1, x2, y2, b, sub, col, side = 1) { const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * side, ny = Math.cos(a) * side; vlabel(c, b, sub, x2 + Math.cos(a) * 6 + nx * 17 - 8, y2 + Math.sin(a) * 6 + ny * 17 + 8, col); }
function varrow(c, x1, y1, x2, y2, col, b, sub, o = {}) { arrow(c, x1, y1, x2, y2, col, o); if (Math.hypot(x2 - x1, y2 - y1) > 5 && b) tipLab(c, x1, y1, x2, y2, b, sub, col, o.side || 1); }
/* Namensschild */
function pill(c, s, x, y, col, o = {}) {
  c.save(); const size = Math.round((o.size || 14) * TS); c.font = '600 ' + size + 'px ' + FB; const w = c.measureText(s).width + 18, h = size + 10;
  rr(c, x - w / 2, y - h / 2, w, h, h / 2); c.fillStyle = 'rgba(13,22,48,.9)'; c.fill(); c.strokeStyle = col; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 1); c.restore();
}
/* Spur hinter einem bewegten Körper */
class Trail {
  constructor(n = 46) { this.n = n; this.p = []; }
  push(x, y) { const l = this.p[this.p.length - 1]; if (l && Math.hypot(x - l[0], y - l[1]) < 2.5) return; this.p.push([x, y]); if (this.p.length > this.n) this.p.shift(); }
  clear() { this.p.length = 0; }
  draw(c, col, w = 4) { const p = this.p, n = p.length; if (n < 2) return; c.save(); c.lineCap = 'round'; c.strokeStyle = col; for (let i = 1; i < n; i++) { const u = i / n; c.globalAlpha = 0.5 * u * u; c.lineWidth = w * (0.35 + 0.65 * u); c.beginPath(); c.moveTo(p[i - 1][0], p[i - 1][1]); c.lineTo(p[i][0], p[i][1]); c.stroke(); } c.restore(); }
}
/* Marke „dein Wert“ */
function ghostMark(c, x, y, label = 'dein Wert', dy = -30) { c.save(); c.strokeStyle = COL.pink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 17, 0, TAU); c.stroke(); c.globalAlpha = 0.18; c.fillStyle = COL.pink; c.fill(); c.restore(); pill(c, label, x, y + dy, COL.pink); }
/* Erde (Blick auf den Pol): Atmosphäre, Schattierung, Landflächen drehen sich mit */
const LAND = [[0.3, 0.5, 0.36, 0.2, 0.4], [2.1, 0.56, 0.28, 0.17, -0.3], [3.6, 0.42, 0.22, 0.3, 0.8], [5, 0.63, 0.3, 0.14, 0.2], [1.2, 0.13, 0.17, 0.1, 0]];
function earth(c, x, y, r, rot = 0, o = {}) {
  c.save();
  let g = c.createRadialGradient(x, y, r * 0.92, x, y, r * 1.34); g.addColorStop(0, 'rgba(127,176,255,.36)'); g.addColorStop(1, 'rgba(127,176,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.34, 0, TAU); c.fill();
  g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, '#86b9ff'); g.addColorStop(0.5, '#2a63de'); g.addColorStop(1, '#0c2468'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
  c.fillStyle = 'rgba(79,212,148,.55)';
  LAND.forEach(([a, d, rx, ry, tilt]) => { const A = a + rot, px = x + Math.cos(A) * d * r, py = y - Math.sin(A) * d * r; c.beginPath(); c.ellipse(px, py, rx * r, ry * r, -A + tilt, 0, TAU); c.fill(); });
  g = c.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.2, x, y, r * 1.05); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(4,10,30,.6)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  if (o.night) { c.fillStyle = 'rgba(5,9,26,.72)'; c.fillRect(x, y - r, r, 2 * r); }
  c.restore(); c.save(); c.strokeStyle = 'rgba(170,205,255,.55)'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.restore();
  if (o.label) tx(c, o.label, x, y + 6, { size: 17, col: '#fff', ol: 0, font: FD, wt: 700 });
}
function moonBody(c, x, y, r) {
  c.save(); const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, '#f1f3f8'); g.addColorStop(0.55, '#aab3c8'); g.addColorStop(1, '#4a5470'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.fillStyle = 'rgba(40,50,80,.28)'; [[0.3, -0.2, 0.22], [-0.35, 0.3, 0.16], [0.1, 0.45, 0.12], [-0.2, -0.4, 0.1]].forEach(q => { c.beginPath(); c.arc(x + q[0] * r, y + q[1] * r, q[2] * r, 0, TAU); c.fill(); }); c.restore();
}
/* Satellit mit Sonnensegeln */
function satIcon(c, x, y, a = 0, s = 1, col = COL.ink) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.fillStyle = COL.blue; c.strokeStyle = COL.bench; c.lineWidth = 1; [[-25, -6, 15, 12], [10, -6, 15, 12]].forEach(q => { c.fillRect(...q); c.strokeRect(...q); }); c.fillStyle = col; rr(c, -9, -7, 18, 14, 3); c.fill(); c.stroke(); c.fillStyle = COL.amber; c.beginPath(); c.arc(0, 0, 3, 0, TAU); c.fill(); c.restore(); }
/* Auto von der Seite (Bahn aus der Steigungs-Folie des ILV-Lernpfads) */
const CAR_BODY = new Path2D('M-27 -9v-9q0 -4 4 -4h7l6 -9h17l8 9h8q4 0 4 4v9z'), CAR_WIN = new Path2D('M-8 -23l4 -6h5v6zM4 -23v-6h6l5 6z');
function carSide(c, x, y, a = 0, s = 1.25) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.fillStyle = COL.amber; c.strokeStyle = COL.bench; c.lineWidth = 1.2; c.lineJoin = 'round'; c.fill(CAR_BODY); c.stroke(CAR_BODY); c.fillStyle = COL.bench; c.fill(CAR_WIN); [-15, 15].forEach(wx => { c.beginPath(); c.arc(wx, -7, 7, 0, TAU); c.fillStyle = COL.bench; c.fill(); c.strokeStyle = COL.ink; c.lineWidth = 2.4; c.stroke(); }); c.restore(); }
/* Auto von oben */
function carTop(c, x, y, a, col = COL.amber, L = 40, Wd = 22) { c.save(); c.translate(x, y); c.rotate(a); c.shadowColor = hexA(col, 0.5); c.shadowBlur = 14; c.fillStyle = col; rr(c, -L / 2, -Wd / 2, L, Wd, 6); c.fill(); c.shadowBlur = 0; c.strokeStyle = COL.bench; c.lineWidth = 1.2; c.stroke(); c.fillStyle = COL.bench; rr(c, -L * 0.1, -Wd / 2 + 3, L * 0.32, Wd - 6, 3); c.fill(); c.globalAlpha = 0.85; rr(c, -L * 0.38, -Wd / 2 + 3.5, L * 0.14, Wd - 7, 2); c.fill(); c.globalAlpha = 1; c.fillStyle = '#fff6cf'; c.fillRect(L / 2 - 3, -Wd / 2 + 2, 3, 4); c.fillRect(L / 2 - 3, Wd / 2 - 6, 3, 4); c.restore(); }
/* Balken mit Grenzmarke */
function meter(c, x, y, w, h, frac, col, lim) { c.save(); rr(c, x, y, w, h, h / 2); c.fillStyle = 'rgba(34,48,90,.9)'; c.fill(); c.strokeStyle = COL.grid2; c.lineWidth = 1; c.stroke(); const f = clamp(frac, 0, 1); if (f > 0.01) { c.shadowColor = hexA(col, 0.6); c.shadowBlur = 10; rr(c, x, y, Math.max(h, w * f), h, h / 2); c.fillStyle = col; c.fill(); } c.restore(); if (lim != null) seg(c, x + w * lim, y - 5, x + w * lim, y + h + 5, COL.ink, 2.2, { glow: false }); }
/* Statuszeile unter der Tafel */
function sayer(ctx) { const r = el('div', { class: 'sc-read sc-say', html: '&nbsp;' }); ctx.sceneEl.append(r); let last = null; return (cls, html) => { const k = cls + '|' + html; if (k === last) return; last = k; r.innerHTML = html ? `<span class="${cls}">${tex(html)}</span>` : '&nbsp;'; }; }
function benchBtn(ctx, label, fn) { if (!ctx.brow) { ctx.brow = el('div', { class: 'sc-row' }); ctx.sceneEl.append(ctx.brow); } const b = el('button', { class: 'btn small onbench', type: 'button', text: label }); b.addEventListener('click', () => fn(b)); ctx.brow.append(b); return b; }
/* Marker „dein Wert“ läuft schneller oder langsamer als der Körper */
function ghostText(r, gq, mc) { const ah = r > 1, big = gq === 'T' ? !ah : ah; return r === 1 ? ['ok', mc ? 'Mit dieser Formel bleibt der Marker beim Körper: passt.' : 'Dein Marker bleibt beim Körper: Dein Wert passt.'] : ['you', mc ? 'Mit deiner Formel ' + (ah ? 'läuft der Marker voraus' : 'bleibt der Marker zurück') + '. Sie passt nicht zur Bewegung.' : 'Dein Marker ' + (ah ? 'läuft voraus' : 'bleibt zurück') + ': Dein Wert ist zu ' + (big ? 'groß' : 'klein') + '.']; }
const ratioOf = (v, ans, gq) => clamp(Math.abs(gq === 'T' ? ans / v : v / ans), 0.08, 6);
const SC = {};

for (const k of Object.keys(Task)) { const make = Task[k]; Task[k] = o => { const f = make(o); f.o = o; f.kind = k; return f; }; }