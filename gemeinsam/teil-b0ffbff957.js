'use strict';/*teil*/
/* Stativfuß und Muffe */
function standFoot(c, x, y, w) { c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 14; c.shadowOffsetY = 5; const g = c.createLinearGradient(0, y - 14, 0, y + 4); g.addColorStop(0, '#5d6a94'); g.addColorStop(0.25, '#3a4670'); g.addColorStop(1, '#1a2444'); c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2 + 10, y - 14); c.lineTo(x + w / 2 - 10, y - 14); c.lineTo(x + w / 2, y + 2); c.lineTo(x - w / 2, y + 2); c.closePath(); c.fill(); c.restore(); c.save(); c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x - w / 2 + 11, y - 13); c.lineTo(x + w / 2 - 11, y - 13); c.stroke(); c.restore(); }
function boss(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createLinearGradient(-12, -11, 12, 11); g.addColorStop(0, '#6b769d'); g.addColorStop(1, '#1f2a50'); c.fillStyle = g; rr(c, -12, -11, 24, 22, 4); c.fill(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.stroke(); c.fillStyle = '#c9d2ea'; c.beginPath(); c.arc(0, 0, 3.4, 0, TAU); c.fill(); c.strokeStyle = '#1f2a50'; c.beginPath(); c.moveTo(-2, 0); c.lineTo(2, 0); c.stroke(); c.restore(); }
/* Labortisch */
function bench(c, y, W = 720, H = 500) { c.save(); const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#2b3a68'); g.addColorStop(0.12, '#1d2a52'); g.addColorStop(1, '#0d1630'); c.fillStyle = g; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(170,190,240,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(W, y + 0.5); c.stroke(); c.restore(); }
function softShadow(c, x, y, rx, ry, a = 0.45) { c.save(); const g = c.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.translate(x, y); c.scale(1, ry / rx); c.translate(-x, -y); c.fillStyle = g; c.beginPath(); c.arc(x, y, rx, 0, TAU); c.fill(); c.restore(); }
/* Anzeige wie bei einem Messgerät */
function lcd(c, x, y, w, h, lines, title) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 12; c.shadowOffsetY = 4; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#3a4670'); g.addColorStop(1, '#1a2444'); c.fillStyle = g; rr(c, x, y, w, h, 10); c.fill(); c.restore();
  c.save(); c.fillStyle = '#0b1f17'; rr(c, x + 8, y + 22, w - 16, h - 30, 6); c.fill(); c.strokeStyle = 'rgba(79,212,148,.25)'; c.lineWidth = 1; c.stroke(); c.restore();
  if (title) tx(c, title, x + 10, y + 16, { size: 10.5, col: COL.ink2, al: 'left', ol: 0, wt: 600 });
  lines.forEach((ln, i) => { c.save(); c.shadowColor = 'rgba(120,255,170,.8)'; c.shadowBlur = 8; c.font = (ln.big ? '700 ' + Math.round(22 * TS) : '600 ' + Math.round(12 * TS)) + 'px ' + FD; c.fillStyle = ln.big ? '#a8ffc8' : '#6fdc9c'; c.textAlign = 'left'; c.fillText(ln.t, x + 16, y + 22 + (ln.y || (i + 1) * 20)); c.restore(); });
}
/* Papierkarte mit Linien (Messprotokoll) */
function paperCard(c, x, y, w, h, title, rot = -0.02) {
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); c.translate(-w / 2, -h / 2);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 16; c.shadowOffsetY = 6; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fbf8ef'); g.addColorStop(1, '#ece6d4'); c.fillStyle = g; rr(c, 0, 0, w, h, 6); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(80,120,200,.28)'; c.lineWidth = 1; for (let yy = 40; yy < h - 6; yy += 22) { c.beginPath(); c.moveTo(8, yy); c.lineTo(w - 8, yy); c.stroke(); }
  c.strokeStyle = 'rgba(220,80,80,.4)'; c.beginPath(); c.moveTo(36, 6); c.lineTo(36, h - 6); c.stroke();
  if (title) { c.font = '700 ' + Math.round(13 * TS) + 'px ' + FD; c.fillStyle = '#29334f'; c.textAlign = 'left'; c.fillText(title.toUpperCase(), 44, 26); }
  return () => c.restore();
}
function ink(c, s, x, y, o = {}) { c.save(); c.font = (o.it === false ? '400 ' : 'italic 400 ') + Math.round((o.size || 16) * TS) + 'px ' + FM; c.fillStyle = o.col || '#1d3a8a'; c.textAlign = o.al || 'left'; c.fillText(s, x, y); c.restore(); }
/* Seil mit Drall */
function rope(c, pts, w = 8, o = {}) {
  const path = () => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); };
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.shadowOffsetY = 6; c.strokeStyle = o.dark || '#5a3d12'; c.lineWidth = w + 2; path(); c.stroke(); c.shadowColor = 'transparent';
  c.strokeStyle = o.col || '#d29a32'; c.lineWidth = w; path(); c.stroke();
  c.strokeStyle = 'rgba(80,45,5,.5)'; c.setLineDash([2.5, 4.5]); c.lineDashOffset = o.off || 0; path(); c.stroke(); c.setLineDash([]);
  c.translate(0, -w * 0.24); c.strokeStyle = 'rgba(255,232,170,.6)'; c.lineWidth = Math.max(1, w * 0.22); path(); c.stroke();
  c.restore();
}
/* Maßstab aus Holz */
function ruler(c, x0, x1, y, h, ticks, o = {}) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 8; c.shadowOffsetY = 3; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#f1dfa6'); g.addColorStop(1, '#cdb373'); c.fillStyle = g; rr(c, x0 - 8, y, x1 - x0 + 16, h, 3); c.fill(); c.restore();
  c.save(); c.strokeStyle = '#3b2f14'; c.fillStyle = '#3b2f14'; c.lineWidth = 1; c.font = '600 ' + Math.round(10 * TS) + 'px ' + FB; c.textAlign = 'center';
  ticks.forEach(([x, big, lab]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + (big ? h * 0.5 : h * 0.28)); c.stroke(); if (lab != null) c.fillText(lab, x, y + h - 3); }); c.restore();
  if (o.unit) tx(c, o.unit, x1 + 14, y + h - 3, { size: 11, al: 'left', col: COL.ink, font: FM, it: true, wt: 400, ol: 3 });
}
/* Rahmen der Wellenwanne mit Innenschatten */
function tankFrame(c, W, H) {
  c.save(); const g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.32, W / 2, H / 2, Math.max(W, H) * 0.74); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(2,6,20,.6)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const fg = c.createLinearGradient(0, 0, 0, H); fg.addColorStop(0, '#7b86ad'); fg.addColorStop(0.5, '#2f3c68'); fg.addColorStop(1, '#55618a'); c.lineWidth = 14; c.strokeStyle = fg; rr(c, 7, 7, W - 14, H - 14, 18); c.stroke();
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.3)'; rr(c, 1, 1, W - 2, H - 2, 22); c.stroke(); c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 3; rr(c, 14.5, 14.5, W - 29, H - 29, 12); c.stroke(); c.restore();
}
/* Wasseroberfläche mit Lichtreflexen: Neigung der Oberfläche hellt auf oder dunkelt ab */
Field.prototype.renderWater = function (c, wt, gain, o = {}) {
  const { RW, RH, U, img } = this, d = img.data, co = Math.cos(wt), si = Math.sin(wt), n = RW * RH;
  if (!this.V || this.V.length !== n) this.V = new Float32Array(n);
  const V = this.V;
  for (let q = 0; q < n; q++) V[q] = o.avg ? Math.min(1, Math.hypot(U[2 * q], U[2 * q + 1]) * gain) * 2 - 1 : clamp((U[2 * q] * co + U[2 * q + 1] * si) * gain, -1, 1);
  for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) {
    const q = j * RW + i, v = V[q], ix = Math.round((v + 1) * 127.5) * 3;
    let R = PAL[ix], Gc = PAL[ix + 1], B = PAL[ix + 2];
    if (!o.avg) {
      const sl = ((i > 0 ? V[q - 1] : v) - (i < RW - 1 ? V[q + 1] : v) + (j > 0 ? V[q - RW] : v) - (j < RH - 1 ? V[q + RW] : v)) * (o.shade || 1.7) * 3 / this.s;
      if (sl > 0) { const h = Math.min(1, sl), sp = h * h * 0.85; R += (255 - R) * sp; Gc += (255 - Gc) * sp; B += (255 - B) * sp; } else { const s2 = Math.min(1, -sl) * 0.5; R *= 1 - s2; Gc *= 1 - s2; B *= 1 - s2; }
    }
    d[4 * q] = R; d[4 * q + 1] = Gc; d[4 * q + 2] = B; d[4 * q + 3] = 255;
  }
  this.oc.putImageData(img, 0, 0); c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(this.off, 0, 0, this.W, this.H); c.restore();
};
/* Ebene Welle in einem Strahl mit weichem Rand */
Field.prototype.beam = function (k, to, cy, half, soft) {
  const { RW, RH, s, U } = this;
  for (let j = 0; j < RH; j++) { const y = (j + 0.5) * s, dy = Math.abs(y - cy), env = dy < half ? 1 : dy < half + soft ? Math.pow(Math.cos((dy - half) / soft * Math.PI / 2), 2) : 0; for (let i = 0; i < RW; i++) { const x = (i + 0.5) * s; if (x >= to) continue; const q = 2 * (j * RW + i); U[q] = env * Math.cos(k * x); U[q + 1] = env * Math.sin(k * x); } }
};
/* Lichtpunkt als vorgezeichnetes Bild (für viele Photonen) */
function glowSprite(rgbA, r = 6) { const cv = el('canvas', { width: 4 * r, height: 4 * r }), g = cv.getContext('2d'), gr = g.createRadialGradient(2 * r, 2 * r, 0, 2 * r, 2 * r, 2 * r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.18, `rgba(${rgbA.join(',')},.95)`); gr.addColorStop(0.5, `rgba(${rgbA.join(',')},.25)`); gr.addColorStop(1, `rgba(${rgbA.join(',')},0)`); g.fillStyle = gr; g.fillRect(0, 0, 4 * r, 4 * r); return cv; }

const fxd = (v, d) => v.toFixed(d).replace('.', ',');
const fx2 = v => (Math.abs(Math.round(v * 100) % 10) === 0 ? v.toFixed(1) : v.toFixed(2)).replace('.', ',');
/* ===================== Aufwendige Bühnenbilder (ersetzen die einfachen Fassungen) ===================== */
function rulerV(c, x, y0, y1, w, ticks) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 8; c.shadowOffsetX = 3; const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#f1dfa6'); g.addColorStop(1, '#c9ae6c'); c.fillStyle = g; rr(c, x, Math.min(y0, y1), w, Math.abs(y1 - y0), 3); c.fill(); c.restore();
  c.save(); c.strokeStyle = '#3b2f14'; c.fillStyle = '#3b2f14'; c.lineWidth = 1; c.font = '600 ' + Math.round(9.5 * TS) + 'px ' + FB; c.textAlign = 'left'; c.textBaseline = 'middle';
  ticks.forEach(([y, big, lab]) => { c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w - (big ? w * 0.42 : w * 0.24), y); c.stroke(); if (lab != null) c.fillText(lab, x + 3, y); }); c.restore();
}