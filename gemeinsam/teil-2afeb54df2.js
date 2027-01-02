'use strict';/*teil*/

/* ---------- Wellenfelder (Wellenwanne, Doppelspalt) ---------- */
const PAL = (() => { const a = new Uint8ClampedArray(256 * 3), st = [[0, [6, 14, 44]], [0.45, [24, 70, 168]], [0.7, [70, 150, 235]], [1, [215, 240, 255]]]; for (let i = 0; i < 256; i++) { const v = i / 255; let j = 0; while (j < st.length - 2 && v > st[j + 1][0]) j++; const [p0, c0] = st[j], [p1, c1] = st[j + 1], u = clamp((v - p0) / (p1 - p0), 0, 1); for (let q = 0; q < 3; q++) a[i * 3 + q] = c0[q] + (c1[q] - c0[q]) * u; } return a; })();
function nmRGB(nm) {
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else r = 1;
  const f = nm > 700 ? 0.4 + 0.6 * (780 - nm) / 80 : nm < 420 ? 0.4 + 0.6 * (nm - 380) / 40 : 1;
  return [r, g, b].map(v => Math.round(255 * Math.pow(v * f, 0.8)));
}
const nmName = nm => nm < 450 ? 'Violett' : nm < 495 ? 'Blau' : nm < 565 ? 'Grün' : nm < 590 ? 'Gelb' : nm < 625 ? 'Orange' : 'Rot';
class Field {
  constructor(RW, RH, W, H) { this.RW = RW; this.RH = RH; this.W = W; this.H = H; this.s = W / RW; this.off = el('canvas', { width: RW, height: RH }); this.oc = this.off.getContext('2d'); this.img = this.oc.createImageData(RW, RH); this.U = new Float32Array(RW * RH * 2); }
  /* komplexe Amplitude aus Punktquellen [{x, y, a, ph}] (Pixelkoordinaten der Bühne), k in 1/Pixel; region(x) begrenzt den Bereich */
  sources(list, k, from = 0) {
    const { RW, RH, s, U } = this;
    for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) {
      const x = (i + 0.5) * s, y = (j + 0.5) * s, q = 2 * (j * RW + i); if (x < from) continue; let re = 0, im = 0;
      for (const p of list) { const r = Math.max(Math.hypot(x - p.x, y - p.y), 4), a = p.a / Math.sqrt(r), ph = k * r + (p.ph || 0); re += a * Math.cos(ph); im += a * Math.sin(ph); }
      U[q] = re; U[q + 1] = im;
    }
  }
  plane(k, to) { const { RW, RH, s, U } = this; for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) { const x = (i + 0.5) * s; if (x >= to) continue; const q = 2 * (j * RW + i); U[q] = Math.cos(k * x); U[q + 1] = Math.sin(k * x); } }
  /* Bild zur Zeit: Re(U·e^(−iωt)) oder Betrag */
  render(c, wt, gain = 1, o = {}) {
    const { RW, RH, U, img } = this, d = img.data, co = Math.cos(wt), si = Math.sin(wt), rgb = o.rgb;
    for (let q = 0, n = RW * RH; q < n; q++) {
      const v = o.avg ? Math.min(1, Math.hypot(U[2 * q], U[2 * q + 1]) * gain) * 2 - 1 : clamp((U[2 * q] * co + U[2 * q + 1] * si) * gain, -1, 1);
      if (rgb) { const b = o.avg ? (v + 1) / 2 : Math.pow((v + 1) / 2, 1.4); d[4 * q] = 8 + rgb[0] * b; d[4 * q + 1] = 12 + rgb[1] * b; d[4 * q + 2] = 30 + rgb[2] * b; }
      else { const ix = Math.round((v + 1) * 127.5) * 3; d[4 * q] = PAL[ix]; d[4 * q + 1] = PAL[ix + 1]; d[4 * q + 2] = PAL[ix + 2]; }
      d[4 * q + 3] = 255;
    }
    this.oc.putImageData(img, 0, 0); c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.globalAlpha = o.alpha == null ? 1 : o.alpha; c.drawImage(this.off, 0, 0, this.W, this.H); c.restore();
  }
}

/* Wellenwanne. cfg.mode: 'one' | 'two' (d in cm, pts [{s1, s2, name}]) | 'slit' (Spaltbreite per Regler). Maßstab: 26 px je cm, λ = 2 cm */
SC.tank = (cfg = {}) => ctx => {
  const st = new Stage(ctx), say = sayer(ctx), FLD = new Field(240, 167, 720, 500), pxcm = 26, lam = (cfg.lam || 2) * pxcm, k = TAU / lam, d = (cfg.d || 6) * pxcm, sx0 = 110, cy = 250;
  let avg = false, gapL = cfg.gap || 1, done = !!ctx.locked, t = 0;
  const S1 = { x: sx0, y: cy - d / 2, a: 1 }, S2 = { x: sx0, y: cy + d / 2, a: 1 }, xb = 290;
  function build() {
    if (cfg.mode === 'slit') { FLD.U.fill(0); FLD.plane(k, xb); const w = gapL * lam, n = Math.max(2, Math.ceil(w / (lam / 6))), dy = w / n, list = []; for (let j = 0; j < n; j++) list.push({ x: xb, y: cy - w / 2 + (j + 0.5) * dy, a: dy / Math.sqrt(lam), ph: k * xb - Math.PI / 4 }); FLD.sources(list, k, xb); }
    else FLD.sources(cfg.mode === 'one' ? [{ x: 200, y: cy, a: 1 }] : [S1, S2], k);
  }
  build();
  if (cfg.mode === 'slit') slider(ctx, { label: 'Breite der Öffnung', min: 0.5, max: 6, step: 0.5, value: gapL, fmt: v => dn(v, 1) + ' λ', on: v => { gapL = v; build(); } });
  if (cfg.avgBtn) benchBtn(ctx, 'Zeitlicher Mittelwert', b => { avg = !avg; b.setAttribute('aria-pressed', String(avg)); });
  const P = (cfg.pts || []).map(p => { const dc = cfg.d || 6, yy = (p.s1 * p.s1 - p.s2 * p.s2) / (2 * dc), xx = Math.sqrt(Math.max(0, p.s1 * p.s1 - Math.pow(yy + dc / 2, 2))); return Object.assign({ x: sx0 + xx * pxcm, y: cy + yy * pxcm }, p); });
  st.draw = (c, dt) => {
    t += dt; FLD.render(c, TAU * 0.9 * t, cfg.mode === 'slit' ? 0.9 : avg ? 0.42 : 0.62, { avg });
    if (cfg.mode === 'slit') { const w = gapL * lam; c.save(); const g = c.createLinearGradient(xb - 8, 0, xb + 8, 0); g.addColorStop(0, '#6b769d'); g.addColorStop(1, '#2a3760'); c.fillStyle = g; c.fillRect(xb - 7, 0, 14, cy - w / 2); c.fillRect(xb - 7, cy + w / 2, 14, 500 - cy - w / 2); c.restore(); tx(c, 'Hindernis mit Öffnung', xb + 14, 30, { al: 'left', size: 14 }); tx(c, 'Schattenraum', 520, 70, { size: 14, col: COL.ink2 }); tx(c, 'Schattenraum', 520, 450, { size: 14, col: COL.ink2 }); }
    else { const pulse = 0.5 + 0.5 * Math.sin(TAU * 0.9 * t); (cfg.mode === 'one' ? [{ x: 200, y: cy }] : [S1, S2]).forEach((s, i) => { ball(c, s.x, s.y, 7 + 2 * pulse, COL.amber); if (cfg.mode === 'two') tx(c, 'Z' + (i + 1), s.x - 22, s.y + 6, { size: 16, col: COL.amber, font: FD, wt: 700, al: 'right' }); }); }
    P.forEach(p => {
      const col = done ? (p.good ? COL.mint : COL.coral) : COL.ink;
      seg(c, S1.x, S1.y, p.x, p.y, COL.ink, 1.6, { dash: [5, 5], glow: false }); seg(c, S2.x, S2.y, p.x, p.y, COL.ink, 1.6, { dash: [5, 5], glow: false });
      tx(c, 's₁ = ' + dn(p.s1, 1) + ' cm', (S1.x + p.x) / 2 + 14, (S1.y + p.y) / 2 - 8, { size: 13, al: 'left' }); tx(c, 's₂ = ' + dn(p.s2, 1) + ' cm', (S2.x + p.x) / 2 - 4, (S2.y + p.y) / 2 + 22, { size: 13, al: 'left' });
      c.save(); c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, 10, 0, TAU); c.stroke(); c.restore(); pill(c, p.name, p.x + 40, p.y - 6, col);
    });
    const base = cfg.mode === 'slit' ? 'Verstelle die Breite der Öffnung und beobachte den Bereich hinter dem Hindernis.' : cfg.mode === 'one' ? 'Ein Erreger erzeugt Kreiswellen.' : avg ? 'Zeitlicher Mittelwert: Dunkle Linien sind Stellen, an denen das Wasser in Ruhe bleibt.' : 'Wellenberge hell, Wellentäler dunkel. λ = 2 cm.';
    say(done && cfg.msgDone ? 'ok' : '', done && cfg.msgDone ? cfg.msgDone : base);
  };
  return { onDone() { done = true; } };
};

/* Doppelspalt mit Licht. cfg: nm, slider, photon */
SC.doppel = (cfg = {}) => ctx => {
  const st = new Stage(ctx, { seed: 9 }), say = sayer(ctx), FH = 405, FLD = new Field(240, 135, 720, FH), xb = 240, cy = FH / 2, dpx = 66, xs = 704;
  let nm = cfg.nm || 650, t = 0, hits = new Float32Array(160), nh = 0, acc = 0, I = new Float32Array(135), Imax = 1;
  const lamPx = () => 10 + (nm - 400) / 300 * 12;
  function build() {
    const lam = lamPx(), k = TAU / lam; FLD.U.fill(0); FLD.plane(k, xb); const list = []; [cy - dpx / 2, cy + dpx / 2].forEach(y0 => [-2, 0, 2].forEach(o => list.push({ x: xb, y: y0 + o, a: 0.55, ph: k * xb }))); FLD.sources(list, k, xb);
    const i = FLD.RW - 4; Imax = 0; for (let j = 0; j < FLD.RH; j++) { const q = 2 * (j * FLD.RW + i), v = FLD.U[q] ** 2 + FLD.U[q + 1] ** 2; I[j] = v; Imax = Math.max(Imax, v); }
    hits.fill(0); nh = 0;
  }
  build();
  if (cfg.slider) slider(ctx, { label: 'Wellenlänge', min: 400, max: 700, step: 10, value: nm, fmt: v => v + ' nm', on: v => { nm = v; build(); } });
  let rate = 30; if (cfg.photon) slider(ctx, { label: 'Photonen pro Sekunde', min: 5, max: 400, step: 5, value: 30, on: v => { rate = v; } });
  if (cfg.photon) benchBtn(ctx, 'Schirm leeren', () => { hits.fill(0); nh = 0; });
  const sample = () => { for (let n = 0; n < 200; n++) { const j = Math.floor(Math.random() * FLD.RH); if (Math.random() * Imax < I[j]) return (j + Math.random()) / FLD.RH; } return Math.random(); };
  const dots = [];
  st.draw = (c, dt) => {
    t += dt; const rgb = nmRGB(nm), col = 'rgb(' + rgb.join(',') + ')';
    FLD.render(c, TAU * 0.8 * t, 0.9, { rgb, alpha: cfg.photon ? 0.35 : 1 });
    c.save(); const g = c.createLinearGradient(xb - 8, 0, xb + 8, 0); g.addColorStop(0, '#6b769d'); g.addColorStop(1, '#2a3760'); c.fillStyle = g; c.fillRect(xb - 6, 0, 12, cy - dpx / 2 - 3); c.fillRect(xb - 6, cy - dpx / 2 + 3, 12, dpx - 6); c.fillRect(xb - 6, cy + dpx / 2 + 3, 12, FH - cy - dpx / 2 - 3); c.restore();
    c.save(); c.fillStyle = '#3a4670'; rr(c, 6, cy - 22, 44, 44, 6); c.fill(); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 14; c.fillRect(48, cy - 4, 8, 8); c.restore(); tx(c, cfg.photon ? 'Lichtquelle' : 'Laser', 28, cy + 42, { size: 12, col: COL.ink2 });
    /* Schirm von der Seite */
    for (let j = 0; j < FLD.RH; j++) { const b = Math.pow(I[j] / Imax, 0.8); c.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${cfg.photon ? 0.15 : b})`; c.fillRect(xs, j * FH / FLD.RH, 12, FH / FLD.RH + 1); }
    tx(c, 'Schirm', xs + 6, FH + 14, { size: 12, col: COL.ink2 });
    /* Schirmbild von vorne */
    const sx0 = 40, sx1 = 680, sy = FH + 30, sh = 52; c.save(); c.fillStyle = '#05080f'; rr(c, sx0 - 4, sy - 4, sx1 - sx0 + 8, sh + 8, 6); c.fill(); c.restore();
    if (!cfg.photon) { for (let j = 0; j < FLD.RH; j++) { const b = Math.pow(I[j] / Imax, 0.7); c.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${b})`; c.fillRect(sx0 + (sx1 - sx0) * j / FLD.RH, sy, (sx1 - sx0) / FLD.RH + 1, sh); } }
    else {
      acc += rate * dt; while (acc >= 1) { acc -= 1; const u = sample(); dots.push([u, Math.random(), 0]); hits[Math.min(159, Math.floor(u * 160))]++; nh++; }
      if (dots.length > 6000) dots.splice(0, dots.length - 6000);
      c.save(); c.fillStyle = col; dots.forEach(p => { c.globalAlpha = 0.8; c.fillRect(sx0 + (sx1 - sx0) * p[0], sy + sh * p[1], 2, 2); }); c.restore();
    }
    tx(c, 'Schirmbild', sx0, sy - 8, { size: 12, col: COL.ink2, al: 'left' });
    say('', cfg.photon ? `Auf dem Schirm angekommen: <b>${nh}</b> Photonen` : `Wellenlänge <b>${nm} nm</b> · ${nmName(nm)}`);
  };
  return {};
};

/* Photoeffekt an Cäsium: Photonen lösen nur oberhalb einer Grenzfrequenz Elektronen aus */
SC.photo = (cfg = {}) => ctx => {
  const st = new Stage(ctx, { seed: 13 }), say = sayer(ctx), W0 = 2.14; let nm = cfg.nm || 650, rate = 8, acc = 0, ph = [], el2 = [], cnt = [];
  slider(ctx, { label: 'Wellenlänge', min: 400, max: 700, step: 10, value: nm, fmt: v => v + ' nm', on: v => { nm = v; } });
  slider(ctx, { label: 'Helligkeit', min: 1, max: 10, step: 1, value: 4, on: v => { rate = 2 * v; } });
  const lx = 120, ly = 96, px0 = 330, px1 = 690, py = 380;
  st.draw = (c, dt) => {
    const E = 1240 / nm, rgb = nmRGB(nm), col = '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');
    st.stars(0.4);
    c.save(); const cone = c.createLinearGradient(lx, ly, (px0 + px1) / 2, py); cone.addColorStop(0, `rgba(${rgb.join(',')},.22)`); cone.addColorStop(1, `rgba(${rgb.join(',')},.02)`); c.fillStyle = cone; c.beginPath(); c.moveTo(lx + 20, ly - 10); c.lineTo(px1, py - 6); c.lineTo(px0, py - 6); c.lineTo(lx, ly + 20); c.closePath(); c.fill(); c.restore();
    c.save(); c.translate(lx, ly); c.rotate(0.62); c.fillStyle = '#55618a'; rr(c, -46, -22, 70, 44, 8); c.fill(); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 18; rr(c, 20, -16, 10, 32, 3); c.fill(); c.restore(); tx(c, 'Lampe', lx - 20, ly + 56, { size: 13, col: COL.ink2 });
    c.save(); const mg = c.createLinearGradient(0, py, 0, py + 40); mg.addColorStop(0, '#eef1f8'); mg.addColorStop(1, '#6b769d'); c.fillStyle = mg; rr(c, px0, py, px1 - px0, 34, 5); c.fill(); c.restore(); tx(c, 'Cäsium-Platte', (px0 + px1) / 2, py + 58, { size: 14 });
    acc += rate * dt; while (acc >= 1) { acc -= 1; ph.push({ x: lx + 30, y: ly + 18, tx: px0 + 20 + Math.random() * (px1 - px0 - 40), t: 0 }); }
    ph = ph.filter(p => { p.t += dt * 0.9; const u = Math.min(1, p.t), x = lerp(p.x, p.tx, u), y = lerp(p.y, py, u); if (u >= 1) { if (E >= W0) { const v = Math.sqrt(E - W0) * 260 + 40, a = -Math.PI / 2 + (Math.random() - 0.5) * 1.2; el2.push({ x, y: py - 4, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0 }); cnt.push(st.t); } else st.ring(x, py - 2, COL.ink2, 10); return false; } const ang = Math.atan2(py - p.y, p.tx - p.x); c.save(); c.translate(x, y); c.rotate(ang); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); for (let s = -26; s <= 0; s += 2) { const yy = 4 * Math.sin(s * 0.6) * Math.exp(-Math.pow(s / 14 + 0.9, 2)); s === -26 ? c.moveTo(s, yy) : c.lineTo(s, yy); } c.stroke(); c.restore(); ball(c, x, y, 3.2, col); return true; });
    el2 = el2.filter(e => { e.l += dt; e.x += e.vx * dt; e.y += e.vy * dt; ball(c, e.x, e.y, 5, COL.mint); if (e.l < 0.4) tx(c, 'e⁻', e.x + 10, e.y - 6, { size: 12, col: COL.mint }); return e.l < 2 && e.y > -10; });
    cnt = cnt.filter(s => st.t - s < 2);
    tx(c, 'Energie eines Photons', 470, 120, { size: 13, al: 'left' }); meter(c, 470, 132, 220, 14, E / 3.2, E >= W0 ? COL.mint : COL.coral, W0 / 3.2); tx(c, 'nötig zum Herauslösen', 470 + 220 * W0 / 3.2, 170, { size: 12, col: COL.ink2 });
    say(E >= W0 ? 'ok' : 'no', `${nmName(nm)} (${nm} nm): ` + (E >= W0 ? `<b>${Math.round(cnt.length / 2)}</b> Elektronen pro Sekunde` : 'keine Elektronen – egal, wie hell'));
  };
  return {};
};


/* ===================== Aufwendige Grafik: Bausteine ===================== */
const hexOf = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
/* Kugel aus Metall mit Glanzlicht und Umgebungsreflex */
function metalBall(c, x, y, r, tint = '#c9d2ea', o = {}) {
  c.save();
  if (o.glow) { const g0 = c.createRadialGradient(x, y, r * 0.6, x, y, r * 2.6); g0.addColorStop(0, hexA(o.glow, 0.38)); g0.addColorStop(1, hexA(o.glow, 0)); c.fillStyle = g0; c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill(); }
  const g = c.createRadialGradient(x - r * 0.36, y - r * 0.42, r * 0.04, x, y, r * 1.02);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.16, mix(tint, '#ffffff', 0.5)); g.addColorStop(0.5, tint); g.addColorStop(0.84, mix(tint, '#050914', 0.55)); g.addColorStop(1, mix(tint, '#050914', 0.78));
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  const g2 = c.createRadialGradient(x + r * 0.3, y + r * 0.62, 0, x + r * 0.3, y + r * 0.62, r * 0.62); g2.addColorStop(0, 'rgba(127,176,255,.4)'); g2.addColorStop(1, 'rgba(127,176,255,0)');
  c.fillStyle = g2; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.restore();
}
/* Schraubenfeder in 3D zwischen zwei Punkten: hintere Windungen dunkel, vordere hell */
function coil(c, x1, y1, x2, y2, turns, R, o = {}) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, N = Math.max(16, Math.round(turns * 26));
  const lead = o.lead == null ? 0.06 : o.lead, tilt = o.tilt == null ? 0.32 : o.tilt, col = o.col || '#c9d2ea', w = o.w || 2.4, P = [];
  for (let i = 0; i <= N; i++) { const s = i / N, ph = TAU * turns * s, al = lead + (1 - 2 * lead) * s; P.push([x1 + dx * al + nx * R * Math.sin(ph) + ux * tilt * R * Math.cos(ph), y1 + dy * al + ny * R * Math.sin(ph) + uy * tilt * R * Math.cos(ph), Math.cos(ph)]); }
  c.save(); c.lineCap = 'round';
  c.strokeStyle = mix(col, '#050914', 0.6); c.lineWidth = w * 0.85; c.beginPath();
  for (let i = 1; i <= N; i++) if (P[i][2] < 0 || P[i - 1][2] < 0) { c.moveTo(P[i - 1][0], P[i - 1][1]); c.lineTo(P[i][0], P[i][1]); }
  c.stroke();
  c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(P[0][0], P[0][1]); c.moveTo(P[N][0], P[N][1]); c.lineTo(x2, y2); c.stroke();
  for (let i = 1; i <= N; i++) if (P[i][2] >= 0 && P[i - 1][2] >= 0) { const z = (P[i][2] + P[i - 1][2]) / 2; c.strokeStyle = mix(col, '#ffffff', 0.05 + 0.5 * z * z); c.lineWidth = w; c.beginPath(); c.moveTo(P[i - 1][0], P[i - 1][1]); c.lineTo(P[i][0], P[i][1]); c.stroke(); }
  c.restore();
}
/* Metallstange (zylindrisch schattiert) */
function rodV(c, x, y1, y2, w = 10, col = '#aeb8d6') { c.save(); const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, mix(col, '#050914', 0.6)); g.addColorStop(0.35, mix(col, '#ffffff', 0.45)); g.addColorStop(0.6, col); g.addColorStop(1, mix(col, '#050914', 0.7)); c.fillStyle = g; rr(c, x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1), w / 2); c.fill(); c.restore(); }