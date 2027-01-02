'use strict';/*teil*/

function ptx(c, s, x, y, o = {}) {
  const size = Math.round((o.size || 16) * TS), parts = String(s).split(/\^(-?\d+)/), fN = (o.wt || 600) + ' ' + size + 'px ' + FB, fS = (o.wt || 600) + ' ' + Math.round(size * 0.7) + 'px ' + FB;
  c.save(); c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.lineJoin = 'round'; c.strokeStyle = COL.bench; c.lineWidth = 4.5;
  let w = 0; const ws = parts.map((p, i) => { c.font = i % 2 ? fS : fN; const t = i % 2 ? p.replace('-', '−') : p, m = c.measureText(t).width; w += m; return [t, m]; });
  let px = (o.al === 'left' ? x : o.al === 'right' ? x - w : x - w / 2);
  ws.forEach(([t, m], i) => { c.font = i % 2 ? fS : fN; const yy = i % 2 ? y - size * 0.42 : y; c.strokeText(t, px, yy); c.fillStyle = o.col || COL.ink; c.fillText(t, px, yy); px += m; });
  c.restore();
}

/* ===================== Bühnenbilder: Schwingungen ===================== */
/* Koordinatensystem für Zeitdiagramme. D: {x0, x1, yc, hy (Pixel je Einheit), tmax, ymax, tgrid, tlab, ygrid, ylab, tn, yn} */
function diag(D) {
  D.X = t => D.x0 + t / D.tmax * (D.x1 - D.x0); D.Y = y => D.yc - y * D.hy; return D;
}
function drawAxes(c, D, o = {}) {
  const top = D.Y(D.ymax), bot = D.Y(-D.ymax), near = (v, s) => Math.abs(v / s - Math.round(v / s)) < 1e-6;
  c.save(); c.strokeStyle = COL.grid; c.lineWidth = 1; c.beginPath();
  for (let t = D.tgrid; t <= D.tmax + 1e-9; t += D.tgrid) { c.moveTo(D.X(t), top); c.lineTo(D.X(t), bot); }
  for (let y = -D.ymax; y <= D.ymax + 1e-9; y += D.ygrid) { c.moveTo(D.x0, D.Y(y)); c.lineTo(D.x1, D.Y(y)); }
  c.stroke(); c.restore();
  seg(c, D.x0, D.yc, D.x1 + 12, D.yc, COL.ink2, 1.6, { glow: false }); seg(c, D.x0, bot + 4, D.x0, top - 12, COL.ink2, 1.6, { glow: false });
  c.save(); c.fillStyle = COL.ink2; c.beginPath(); c.moveTo(D.x1 + 20, D.yc); c.lineTo(D.x1 + 10, D.yc - 5); c.lineTo(D.x1 + 10, D.yc + 5); c.fill(); c.beginPath(); c.moveTo(D.x0, top - 20); c.lineTo(D.x0 - 5, top - 10); c.lineTo(D.x0 + 5, top - 10); c.fill(); c.restore();
  for (let t = D.tlab; t <= D.tmax + 1e-9; t += D.tlab) tx(c, dn(t, 2), D.X(t), D.yc + 19, { size: 11.5, col: COL.ink2, wt: 500, ol: 3 });
  for (let y = -D.ymax; y <= D.ymax + 1e-9; y += D.ylab) if (Math.abs(y) > 1e-9) tx(c, dn(y, 2), D.x0 - 7, D.Y(y) + 4, { size: 11.5, col: COL.ink2, wt: 500, al: 'right', ol: 3 });
  tx(c, D.tn || 't in s', D.x1 + 18, D.yc + 36, { size: 13, col: COL.ink, al: 'right', font: FM, it: true, wt: 400 });
  tx(c, D.yn || 'y in cm', D.x0 + 10, top - 8, { size: 13, col: COL.ink, al: 'left', font: FM, it: true, wt: 400 });
}
function curvePath(c, D, f, t0, t1, n = 300) { for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, x = D.X(t), y = D.Y(f(t)); i ? c.lineTo(x, y) : c.moveTo(x, y); } }

/* Federpendel mit Schreiber. cfg: T, A, damp, tmax, ymax, tgrid, tlab, ghost ('T'|'f'|'A'), force, marks, msg */
SC.feder = (cfg = {}) => ctx => {
  const st = new Stage(ctx), say = sayer(ctx), T = cfg.T || 0.8, A = cfg.A || 3, dmp = cfg.damp || 0;
  const D = diag({ x0: 262, x1: 676, yc: 250, ymax: cfg.ymax || 4, hy: 150 / (cfg.ymax || 4), tmax: cfg.tmax || 4, tgrid: cfg.tgrid || 0.2, tlab: cfg.tlab || 0.4, ygrid: 1, ylab: 1 });
  const yOf = t => A * Math.exp(-dmp * t) * Math.cos(TAU * t / T);
  let t = 0, hold = 0, gT = null, gA = null, ok = false, done = !!ctx.locked;
  const sx = 128, top = 42;
  st.draw = (c, dt) => {
    if (hold > 0) { hold -= dt; if (hold <= 0) t = 0; } else { t += dt; if (t >= D.tmax) { t = D.tmax; hold = 1.8; } }
    drawAxes(c, D);
    const y = yOf(t), ym = D.Y(y);
    /* Decke, Feder, Körper */
    c.save(); c.fillStyle = '#2a3760'; rr(c, 58, top - 18, 140, 14, 3); c.fill(); c.strokeStyle = COL.ink2; c.lineWidth = 1.2; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(64 + k * 15, top - 18); c.lineTo(56 + k * 15, top - 28); c.stroke(); } c.restore();
    const y1 = top - 4, y2 = ym - 26, n = 16;
    gl(c, '#aeb8d6', 2.6, c => { c.moveTo(sx, y1); c.lineTo(sx, y1 + 8); for (let k = 1; k < n; k++) c.lineTo(sx + (k % 2 ? 16 : -16), y1 + 8 + (y2 - y1 - 16) * k / n); c.lineTo(sx, y2 - 8); c.lineTo(sx, y2); }, { glow: false });
    seg(c, 40, D.yc, D.x0 - 2, D.yc, COL.ink2, 1.4, { dash: [6, 6], glow: false }); tx(c, 'Ruhelage', 44, D.yc - 8, { size: 12, col: COL.ink2, al: 'left', wt: 500 });
    c.save(); const mg = c.createLinearGradient(sx - 28, ym - 26, sx + 28, ym + 26); mg.addColorStop(0, '#ffe08a'); mg.addColorStop(0.5, COL.amber); mg.addColorStop(1, '#a06e08'); c.shadowColor = hexA(COL.amber, 0.45); c.shadowBlur = 18; c.fillStyle = mg; rr(c, sx - 28, ym - 26, 56, 52, 8); c.fill(); c.shadowBlur = 0; c.strokeStyle = COL.bench; c.lineWidth = 1.4; c.stroke(); c.restore();
    tx(c, 'm', sx, ym + 7, { font: FM, it: true, wt: 400, size: 20, col: COL.bench, ol: 0 });
    if (cfg.force) { const L = y * 30; if (Math.abs(L) > 8) varrow(c, sx + 46, ym, sx + 46, ym + L, COL.coral, 'F', '', { side: -1 }); }
    /* Schreiber */
    seg(c, sx + 30, ym, D.X(t), ym, COL.amber, 1.2, { dash: [4, 5], glow: false, a: 0.7 });
    gl(c, COL.amber, 3, c => curvePath(c, D, yOf, 0, t, Math.max(2, Math.round(300 * t / D.tmax))));
    ball(c, D.X(t), ym, 6, COL.amber);
    if (cfg.marks && done) { for (let k = 0; k * T / 2 <= D.tmax + 1e-9; k++) { const tk = k * T / 2; if (tk <= t) ball(c, D.X(tk), D.Y(yOf(tk)), 5, COL.coral, { glow: false }); const tz = T / 4 + k * T / 2; if (tz <= t && tz <= D.tmax) ball(c, D.X(tz), D.yc, 5, COL.mint, { glow: false }); } }
    if (gT) { gl(c, COL.pink, 2.4, c => curvePath(c, D, s => A * Math.cos(TAU * s / gT), 0, D.tmax, 500), { dash: [7, 6], a: 0.85 }); }
    if (gA != null) { [gA, -gA].forEach(v => seg(c, D.x0, D.Y(v), D.x1, D.Y(v), COL.pink, 2, { dash: [7, 6] })); }
    if (gT) say(ok ? 'ok' : 'you', ok ? 'Die gestrichelte Kurve mit deinem Wert liegt genau auf der Messkurve.' : 'Gestrichelt: eine Schwingung mit deinem Wert. Sie läuft ' + (gT < T ? 'schneller' : 'langsamer') + ' als die gemessene.');
    else if (gA != null) say(ok ? 'ok' : 'you', ok ? 'Deine Linien berühren genau die Hoch- und Tiefpunkte.' : 'Deine Linien (gestrichelt) liegen ' + (gA > A ? 'über' : 'unter') + ' den Hochpunkten.');
    else say('', done && cfg.msgDone ? cfg.msgDone : cfg.msg || 'Der Schreiber zeichnet die Auslenkung $y$ über der Zeit $t$ auf.');
  };
  return {
    onTry(v, hit) { ok = hit; if (cfg.ghost === 'T') gT = hit ? T : Math.abs(v); if (cfg.ghost === 'f') gT = hit ? T : 1 / Math.abs(v); if (cfg.ghost === 'A') gA = hit ? A : Math.abs(v); },
    onDone() { done = true; if (cfg.ghost && !ok) { ok = true; if (cfg.ghost === 'A') gA = A; else gT = T; } }
  };
};

/* Zeiger: Kreisbewegung, deren Schatten harmonisch schwingt. cfg: T, r */
SC.zeiger = (cfg = {}) => ctx => {
  const st = new Stage(ctx), say = sayer(ctx), T = cfg.T || 4, r = cfg.r || 3, cx = 140, cy = 250, R = 102, wx = cx + R + 34;
  const D = diag({ x0: 300, x1: 676, yc: cy, ymax: 4, hy: R / r, tmax: 2 * T, tgrid: T / 8, tlab: T / 4, ygrid: 1, ylab: 1 });
  const tr = new Trail(30); let t = 0, done = !!ctx.locked;
  st.draw = (c, dt) => {
    t = (t + dt) % D.tmax; const ph = TAU * t / T, px = cx + R * Math.cos(ph), py = cy - R * Math.sin(ph), y = r * Math.sin(ph);
    drawAxes(c, D);
    for (let k = 0; k < 5; k++) arrow(c, 8, cy - 130 + k * 65, 36, cy - 130 + k * 65, COL.amber, { w: 2, head: 10, a: 0.55 });
    tx(c, 'Licht', 10, cy - 150, { size: 12, col: COL.amber, al: 'left' });
    circ(c, cx, cy, R, COL.ink2, 1.6, { dash: [6, 6], glow: false });
    seg(c, cx - R - 10, cy, cx + R + 10, cy, COL.grid2, 1.2, { glow: false });
    c.save(); c.fillStyle = 'rgba(255,197,46,.16)'; c.strokeStyle = COL.amber; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, 34, 0, -ph % TAU, true); c.closePath(); c.fill(); c.stroke(); c.restore();
    tx(c, 'φ', cx + 46 * Math.cos(ph / 2), cy - 46 * Math.sin(ph / 2) + 6, { font: FM, it: true, wt: 400, size: 18, col: COL.amber });
    seg(c, cx, cy, px, py, COL.ink, 2.4); tr.push(px, py); tr.draw(c, COL.amber, 7); ball(c, px, py, 9, COL.amber);
    tx(c, 'r', (cx + px) / 2 + 8 * Math.sin(ph), (cy + py) / 2 + 8 * Math.cos(ph) - 4, { font: FM, it: true, wt: 400, size: 18 });
    /* Wand mit Schatten */
    c.save(); const wg = c.createLinearGradient(wx - 6, 0, wx + 6, 0); wg.addColorStop(0, '#2a3760'); wg.addColorStop(1, '#55618a'); c.fillStyle = wg; c.fillRect(wx - 5, cy - R - 30, 10, 2 * R + 60); c.restore();
    seg(c, px, py, D.X(t), py, COL.ink2, 1.2, { dash: [4, 5], glow: false });
    ball(c, wx, py, 7, COL.blue);
    gl(c, COL.amber, 1.6, c => curvePath(c, D, s => r * Math.sin(TAU * s / T), 0, D.tmax), { a: 0.22, glow: false });
    gl(c, COL.amber, 3, c => curvePath(c, D, s => r * Math.sin(TAU * s / T), 0, t, Math.max(2, Math.round(300 * t / D.tmax))));
    ball(c, D.X(t), D.Y(y), 6, COL.amber);
    say('', `$φ$ = <b>${Math.round(((ph * 180 / Math.PI) % 360))}°</b> &nbsp;·&nbsp; $y$ = <b>${dn(y, 1)} cm</b> &nbsp;·&nbsp; $t$ = <b>${dn(t % T, 1)} s</b>`);
  };
  return { onDone() { done = true; } };
};

/* Vier Zeitdiagramme zum Vergleich */
SC.systeme = (cfg = {}) => ctx => {
  const st = new Stage(ctx), say = sayer(ctx), tri = (t, T, A) => A * (2 / Math.PI) * Math.asin(Math.sin(TAU * t / T));
  const F = [t => 2 * Math.sin(TAU * t), t => 3 * Math.exp(-0.45 * t) * Math.sin(TAU * t), t => 1.5 * Math.sin(TAU * t / 0.5), t => tri(t, 2, 2)];
  const P = [[16, 14], [372, 14], [16, 258], [372, 258]].map(([x, y]) => diag({ x0: x + 40, x1: x + 316, yc: y + 112, ymax: 3, hy: 26, tmax: 4, tgrid: 0.5, tlab: 1, ygrid: 1, ylab: 1, bx: x, by: y }));
  let t = 0, pick = null, good = null;
  st.draw = (c, dt) => {
    t = (t + dt * 0.6) % 4.6; const tc = Math.min(t, 4);
    P.forEach((D, i) => {
      const hl = good === i ? COL.mint : pick === i ? COL.pink : null;
      c.save(); rr(c, D.bx, D.by, 340, 228, 12); c.fillStyle = 'rgba(22,33,63,.55)'; c.fill(); c.strokeStyle = hl || COL.grid2; c.lineWidth = hl ? 2.5 : 1; if (hl) { c.shadowColor = hexA(hl, 0.6); c.shadowBlur = 14; } c.stroke(); c.restore();
      drawAxes(c, D);
      tx(c, 'ABCD'[i], D.bx + 18, D.by + 30, { font: FD, wt: 700, size: 24, col: hl || COL.amber });
      gl(c, COL.amber, 1.4, c => curvePath(c, D, F[i], 0, 4, 400), { a: 0.25, glow: false });
      gl(c, COL.amber, 2.6, c => curvePath(c, D, F[i], 0, tc, Math.max(2, Math.round(400 * tc / 4))));
      ball(c, D.X(tc), D.Y(F[i](tc)), 4.5, COL.amber, { glow: false });
    });
    say(good != null ? 'ok' : pick != null ? 'you' : '', good != null ? `Richtig: Diagramm ${'ABCD'[good]}.` : pick != null ? `Diagramm ${'ABCD'[pick]} passt nicht.` : 'Alle Diagramme: Auslenkung $y$ in cm über der Zeit $t$ in s.');
  };
  return { onPick(i, ok) { if (ok) good = i; else pick = i; }, onDone() { if (cfg.right != null) good = cfg.right; } };
};

/* Fadenpendel: Länge, Masse und Startauslenkung einstellbar, Periodendauer wird gemessen. cfg: l, m, a, fixed */
SC.faden = (cfg = {}) => ctx => {
  const st = new Stage(ctx, { seed: 3 }), say = sayer(ctx), g = 9.81, ox = 360, oy = 52, S = 190, tr = new Trail(36);
  let L = cfg.l || 1, m = cfg.m || 100, a0 = cfg.a || 10, th = 0, om = 0, tt = 0, lastTurn = null, per = [], n = 0, prevOm = 0;
  function reset() { th = a0 * Math.PI / 180; om = 0; tt = 0; lastTurn = null; per = []; n = 0; prevOm = 0; tr.clear(); }
  if (!cfg.fixed) {
    slider(ctx, { label: 'Länge $l$', min: 0.25, max: 2, step: 0.05, value: L, fmt: v => dn(v, 2) + ' m', on: v => { L = v; reset(); } });
    slider(ctx, { label: 'Masse $m$', min: 50, max: 500, step: 50, value: m, fmt: v => v + ' g', on: v => { m = v; reset(); } });
    slider(ctx, { label: 'Startauslenkung', min: 5, max: 60, step: 5, value: a0, fmt: v => v + '°', on: v => { a0 = v; reset(); } });
    [...ctx.ctrls.querySelectorAll('label > span')].forEach(s => s.innerHTML = tex(s.innerHTML));
  }
  reset();
  const acc = x => -g / L * Math.sin(x);
  st.draw = (c, dt) => {
    const steps = 16, h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const k1 = om, l1 = acc(th), k2 = om + h / 2 * l1, l2 = acc(th + h / 2 * k1), k3 = om + h / 2 * l2, l3 = acc(th + h / 2 * k2), k4 = om + h * l3, l4 = acc(th + h * k3);
      th += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); om += h / 6 * (l1 + 2 * l2 + 2 * l3 + l4); tt += h;
      if (prevOm > 0 && om <= 0) { const tz = tt; if (lastTurn != null) { per.push(tz - lastTurn); if (per.length > 3) per.shift(); n++; } lastTurn = tz; }
      prevOm = om;
    }
    st.stars(0.4);
    c.save(); const bg = c.createLinearGradient(0, oy - 26, 0, oy - 6); bg.addColorStop(0, '#55618a'); bg.addColorStop(1, '#2a3760'); c.fillStyle = bg; rr(c, ox - 110, oy - 26, 220, 18, 4); c.fill(); c.restore();
    seg(c, ox, oy, ox, oy + S * 2 + 10, COL.ink2, 1.2, { dash: [5, 7], glow: false, a: 0.6 });
    const bx = ox + S * L * Math.sin(th), by = oy + S * L * Math.cos(th), rb = 9 + 6 * Math.cbrt(m / 50);
    const a = Math.abs(a0) * Math.PI / 180; c.save(); c.strokeStyle = COL.grid2; c.lineWidth = 1.4; c.setLineDash([4, 6]); c.beginPath(); c.arc(ox, oy, S * L, Math.PI / 2 - a, Math.PI / 2 + a); c.stroke(); c.restore();
    if (Math.abs(th) > 0.02) { c.save(); c.fillStyle = 'rgba(255,197,46,.16)'; c.strokeStyle = COL.amber; c.lineWidth = 1.4; c.beginPath(); c.moveTo(ox, oy); c.arc(ox, oy, 58, Math.PI / 2, Math.PI / 2 - th, th > 0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    seg(c, ox, oy, bx, by, COL.ink, 1.8, { glow: false }); ball(c, ox, oy, 4, COL.ink, { glow: false });
    tr.push(bx, by); tr.draw(c, COL.amber, 2 * rb * 0.6); ball(c, bx, by, rb, COL.amber);
    tx(c, 'l = ' + dn(L, 2) + ' m', ox + 14 + (th < 0 ? 10 : -10) * 0, oy + S * L * 0.45, { size: 14, al: th > 0 ? 'right' : 'left', col: COL.ink2 });
    /* Stoppuhr */
    const ux = 92, uy = 116; c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 12; c.fillStyle = '#1b1070'; c.beginPath(); c.arc(ux, uy, 54, 0, TAU); c.fill(); c.restore(); circ(c, ux, uy, 54, COL.ink2, 2.4, { glow: false }); c.save(); c.fillStyle = COL.ink2; rr(c, ux - 8, uy - 70, 16, 12, 3); c.fill(); c.restore();
    for (let k = 0; k < 12; k++) { const w = k * TAU / 12; seg(c, ux + 46 * Math.sin(w), uy - 46 * Math.cos(w), ux + 51 * Math.sin(w), uy - 51 * Math.cos(w), COL.ink2, 1.4, { glow: false }); }
    const hw = (tt % 60) / 60 * TAU; seg(c, ux, uy, ux + 42 * Math.sin(hw), uy - 42 * Math.cos(hw), COL.coral, 2.4);
    tx(c, dn(tt, 1) + ' s', ux, uy + 30, { size: 14, col: COL.ink, font: FD, wt: 700 });
    tx(c, 'Schwingungen: ' + n, ux, uy + 84, { size: 14, col: COL.ink });
    const Tm = per.length ? per.reduce((s, v) => s + v, 0) / per.length : null;
    say(Tm ? 'ok' : '', Tm ? `Gemessene Periodendauer: <b>$T$ = ${dn(Tm, 2)} s</b>` : 'Das Pendel schwingt – die Periodendauer erscheint nach der ersten vollen Schwingung.');
  };
  return {};
};

/* Messreihe als Punktdiagramm mit Mittelwert und Standardabweichung. cfg: vals, unit, show ('mean'|'s') */
SC.streu = (cfg = {}) => ctx => {
  const st = new Stage(ctx, { h: 440 }), say = sayer(ctx); let vals = (cfg.vals || []).slice(), lvl = ctx.locked ? 2 : (cfg.show === 's' ? 2 : cfg.show === 'mean' ? 1 : 0), dispLo = null, dispHi = null;
  const stats = v => { const n = v.length, m = v.reduce((a, b) => a + b, 0) / n, s = n > 1 ? Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / (n - 1)) : 0; return { n, m, s }; };
  st.draw = (c, dt) => {
    if (!vals.length) { say('', 'Trage deine Messwerte ein und tippe auf „Auswerten“.'); return; }
    const { n, m, s } = stats(vals), lo0 = Math.min(...vals, m - s), hi0 = Math.max(...vals, m + s), pad = Math.max(0.15, (hi0 - lo0) * 0.25);
    dispLo = dispLo == null ? lo0 - pad : ease(dispLo, lo0 - pad, dt, 4); dispHi = dispHi == null ? hi0 + pad : ease(dispHi, hi0 + pad, dt, 4);
    const x0 = 60, x1 = 660, ya = 300, X = v => x0 + (v - dispLo) / (dispHi - dispLo) * (x1 - x0);
    const step = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5].find(q => (dispHi - dispLo) / q <= 10) || 10;
    seg(c, x0 - 10, ya, x1 + 14, ya, COL.ink2, 1.6, { glow: false });
    for (let v = Math.ceil(dispLo / step) * step; v <= dispHi; v += step) { seg(c, X(v), ya - 6, X(v), ya + 6, COL.ink2, 1.4, { glow: false }); tx(c, dn(v, 2), X(v), ya + 26, { size: 12.5, col: COL.ink2, wt: 500 }); }
    tx(c, cfg.unit || 'Zeit für 10 Schwingungen in s', x1 + 10, ya + 50, { size: 13, col: COL.ink, al: 'right' });
    if (lvl >= 2 && s > 0) { c.save(); c.fillStyle = 'rgba(79,212,148,.14)'; c.fillRect(X(m - s), 90, X(m + s) - X(m - s), ya - 90); c.restore(); seg(c, X(m - s), 92, X(m - s), ya, COL.mint, 1.6, { dash: [5, 5], glow: false }); seg(c, X(m + s), 92, X(m + s), ya, COL.mint, 1.6, { dash: [5, 5], glow: false }); arrow(c, X(m), 112, X(m + s) - 2, 112, COL.mint, { w: 2, head: 10 }); tx(c, 's = ' + dn(s, 2), (X(m) + X(m + s)) / 2, 104, { size: 14, col: COL.mint }); }
    const cnt = {}; vals.forEach((v, i) => { const k = v.toFixed(3); cnt[k] = (cnt[k] || 0) + 1; ball(c, X(v), ya - 18 - (cnt[k] - 1) * 24, 9, COL.blue); });
    if (lvl >= 1) { seg(c, X(m), 70, X(m), ya, COL.amber, 2.6); pill(c, 'Mittelwert ' + dn(m, 2), X(m), 56, COL.amber); }
    tx(c, n + ' Messwerte', x0, 40, { size: 14, al: 'left', col: COL.ink2 });
    say(lvl >= 2 ? 'ok' : '', lvl >= 2 ? `Mittelwert <b>${dn(m, 2)}</b> · Standardabweichung <b>${dn(s, 2)}</b>` : lvl >= 1 ? `Mittelwert <b>${dn(m, 2)}</b>` : 'Jeder Punkt ist eine Messung.');
  };
  return { setData(v) { vals = v.slice(); lvl = 2; }, onDone() { if (cfg.after) lvl = Math.max(lvl, cfg.after); } };
};

/* Pendellänge und Periodendauer: Tabelle und Diagramm. cfg: rows [[l, t10]], mode 'T'|'T2', fit, ghost ('k'|'l') */
SC.t2l = (cfg = {}) => ctx => {
  const st = new Stage(ctx), say = sayer(ctx); let rows = (cfg.rows || []).slice(), mode = cfg.mode || 'T', fit = !!cfg.fit || !!ctx.locked, gk = null, gl0 = null, ok = false;
  if (cfg.toggle) { const b1 = benchBtn(ctx, 'l-T-Diagramm', () => { mode = 'T'; b1.setAttribute('aria-pressed', 'true'); b2.setAttribute('aria-pressed', 'false'); }); const b2 = benchBtn(ctx, 'l-T²-Diagramm', () => { mode = 'T2'; b2.setAttribute('aria-pressed', 'true'); b1.setAttribute('aria-pressed', 'false'); }); (mode === 'T' ? b1 : b2).setAttribute('aria-pressed', 'true'); }
  st.draw = (c, dt) => {
    const pts = rows.map(([l, t10]) => [l, t10 / 10, Math.pow(t10 / 10, 2)]).filter(p => p[0] > 0 && p[1] > 0);
    /* Tabelle */
    const tx0 = 472, ty0 = 40, cw = [52, 58, 50, 56]; c.save(); rr(c, tx0 - 10, ty0 - 26, 250, 34 + 30 * Math.max(5, pts.length), 10); c.fillStyle = 'rgba(22,33,63,.7)'; c.fill(); c.restore();
    ['l in m', '10 T in s', 'T in s', 'T² in s²'].forEach((h, j) => tx(c, h, tx0 + cw.slice(0, j).reduce((a, b) => a + b, 0) + cw[j] / 2 + 4, ty0, { size: 11.5, col: COL.ink2 }));
    pts.forEach((p, i) => { const vals = [dn(p[0], 2), dn(p[1] * 10, 1), dn(p[1], 2), dn(p[2], 2)]; vals.forEach((v, j) => tx(c, v, tx0 + cw.slice(0, j).reduce((a, b) => a + b, 0) + cw[j] / 2 + 4, ty0 + 30 + i * 30, { size: 13.5, col: j === 3 && mode === 'T2' ? COL.amber : j === 2 && mode === 'T' ? COL.amber : COL.ink, wt: 600 })); });
    /* Diagramm */
    const lmax = Math.max(1.5, Math.ceil(Math.max(0, ...pts.map(p => p[0])) * 4 + 0.5) / 4), ymax = mode === 'T' ? Math.max(2.5, Math.ceil(Math.max(0, ...pts.map(p => p[1])) * 2 + 0.5) / 2) : Math.max(6, Math.ceil(Math.max(0, ...pts.map(p => p[2])) + 0.5));
    const x0 = 64, x1 = 436, y0 = 440, y1 = 60, X = l => x0 + l / lmax * (x1 - x0), Y = v => y0 - v / ymax * (y0 - y1);
    c.save(); c.strokeStyle = COL.grid; c.lineWidth = 1; c.beginPath(); for (let l = 0.25; l <= lmax + 1e-9; l += 0.25) { c.moveTo(X(l), y0); c.lineTo(X(l), y1); } const ys = mode === 'T' ? 0.5 : 1; for (let v = ys; v <= ymax + 1e-9; v += ys) { c.moveTo(x0, Y(v)); c.lineTo(x1, Y(v)); } c.stroke(); c.restore();
    seg(c, x0, y0, x1 + 12, y0, COL.ink2, 1.6, { glow: false }); seg(c, x0, y0, x0, y1 - 12, COL.ink2, 1.6, { glow: false });
    for (let l = 0.5; l <= lmax + 1e-9; l += 0.5) tx(c, dn(l, 2), X(l), y0 + 20, { size: 12, col: COL.ink2, wt: 500 });
    for (let v = ys; v <= ymax + 1e-9; v += ys * (mode === 'T' ? 1 : 1)) tx(c, dn(v, 1), x0 - 8, Y(v) + 4, { size: 12, col: COL.ink2, wt: 500, al: 'right' });
    tx(c, 'l in m', x1 + 14, y0 + 38, { size: 13, al: 'right', font: FM, it: true, wt: 400 }); tx(c, mode === 'T' ? 'T in s' : 'T² in s²', x0 + 8, y1 - 18, { size: 13, al: 'left', font: FM, it: true, wt: 400 });
    if (mode === 'T') { const k0 = 4.025; gl(c, COL.amber, 2, c => { for (let i = 0; i <= 80; i++) { const l = lmax * i / 80, v = Math.sqrt(k0 * l); i ? c.lineTo(X(l), Y(v)) : c.moveTo(X(l), Y(v)); } }, { a: fit ? 0.6 : 0, glow: false }); }
    let k = null; if (pts.length) { k = pts.reduce((a, p) => a + p[0] * p[2], 0) / pts.reduce((a, p) => a + p[0] * p[0], 0); }
    if (mode === 'T2' && k && fit) { seg(c, X(0), Y(0), X(lmax), Y(k * lmax), COL.amber, 2.4); pill(c, 'Steigung k ≈ ' + dn(k, 2) + ' s²/m', X(lmax * 0.55), Y(k * lmax * 0.55) - 30, COL.amber); }
    if (gk != null && mode === 'T2') { seg(c, X(0), Y(0), X(lmax), Y(Math.min(gk * lmax, ymax * 1.2)), COL.pink, 2.4, { dash: [8, 6] }); }
    if (gl0 != null) { const v = mode === 'T' ? 1 : 1; ghostMark(c, X(clamp(gl0, 0, lmax)), Y(v), 'dein Wert', -30); }
    pts.forEach(p => ball(c, X(p[0]), Y(mode === 'T' ? p[1] : p[2]), 6.5, COL.blue));
    if (gk != null) say(ok ? 'ok' : 'you', ok ? 'Deine Gerade (gestrichelt) liegt auf der Ausgleichsgeraden.' : 'Deine Gerade (gestrichelt) ist ' + (gk > k ? 'steiler' : 'flacher') + ' als die Messpunkte.');
    else if (gl0 != null) say(ok ? 'ok' : 'you', ok ? 'Dein Punkt liegt auf der Kurve.' : 'Dein Punkt liegt nicht auf der Kurve der Messwerte.');
    else say('', !pts.length ? 'Trage deine Messwerte ein.' : mode === 'T' ? 'Aufgetragen: Periodendauer $T$ über der Länge $l$.' : fit && k ? `Ausgleichsgerade durch den Ursprung: $k$ ≈ <b>${dn(k, 2)} s²/m</b> &nbsp;·&nbsp; $g$ = ${'4π²'}/k ≈ <b>${dn(4 * Math.PI * Math.PI / k, 2)} m/s²</b>` : 'Aufgetragen: $T^2$ über der Länge $l$.');
  };
  return { setData(r) { rows = r.slice(); fit = true; }, onTry(v, hit) { ok = hit; if (cfg.ghost === 'k') { mode = 'T2'; gk = hit ? null : Math.abs(v); if (hit) fit = true; } if (cfg.ghost === 'l') gl0 = hit ? 0.25 : Math.abs(v); }, onDone() { fit = true; if (cfg.ghost === 'k') gk = null; if (cfg.after) mode = cfg.after; } };
};

/* ===================== Bühnenbilder: Wellen ===================== */
/* Wellenmaschine: Teilchenkette. cfg: kind ('trans'|'long'|'both'), lam (m), f (Hz), pxm, start, fslider [min,max], ghost ('lam'|'T'|'c'), lamShow, labels, msg */
SC.welle = (cfg = {}) => ctx => {
  const st = new Stage(ctx), say = sayer(ctx), N = cfg.N || 49, x0 = 52, x1 = 676, pxm = cfg.pxm || 160, sp = (x1 - x0) / (N - 1);
  let f = cfg.f || 2, t = 0, gLam = null, gT = null, gC = null, gt0 = 0, gs0 = 0, gph = 0, ok = false, done = !!ctx.locked;
  const c0 = cfg.c || (cfg.lam || 1.2) * (cfg.f || 2), lamM = () => c0 / f, L = (x1 - x0) / pxm;
  if (cfg.fslider) slider(ctx, { label: 'Frequenz', min: cfg.fslider[0], max: cfg.fslider[1], step: 0.5, value: f, fmt: v => dn(v, 1) + ' Hz', on: v => { f = v; } });
  if (cfg.start) benchBtn(ctx, 'Neu anstoßen', () => { t = 0; });
  const rows = cfg.kind === 'both' ? [['trans', 150, 'Transversalwelle'], ['long', 362, 'Longitudinalwelle']] : [[cfg.kind || 'trans', cfg.kind === 'long' ? 230 : 236, null]];
  const mi = cfg.mark != null ? cfg.mark : 14, A = cfg.kind === 'both' ? 40 : 54, Al = sp * 0.62;
  const u = (s, tt) => { const age = tt - s / c0; if (cfg.start && age < 0) return 0; return Math.sin(TAU * f * age); };
  /* Wellenberge (bzw. Verdichtungen) zur Zeit tt: s mit Phase π/2 (bzw. 0) */
  const crests = (tt, ph0) => { const out = []; for (let m = -40; m < 60; m++) { const s = c0 * (tt - (ph0 + TAU * m) / (TAU * f)); if (s >= 0 && s <= L && (!cfg.start || s <= c0 * tt)) out.push(s); } return out.sort((a, b) => a - b); };
  st.draw = (c, dt) => {
    t += dt; const X = s => x0 + s * pxm;
    rows.forEach(([kind, yc, name]) => {
      if (name) tx(c, name, x0, yc - (kind === 'trans' ? 72 : 82), { al: 'left', size: 14, col: COL.ink2 });
      const P = []; for (let i = 0; i < N; i++) { const s = i * sp / pxm, d = u(s, t); P.push(kind === 'trans' ? [x0 + i * sp, yc - A * d] : [x0 + i * sp + Al * d, yc]); }
      if (kind === 'trans') {
        seg(c, x0, yc, x1, yc, COL.grid2, 1.2, { dash: [5, 6], glow: false });
        gl(c, COL.ink2, 1.6, c => P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])), { glow: false, a: 0.8 });
        P.forEach((p, i) => { if (i !== mi) ball(c, p[0], p[1], 5.5, COL.blue, { glow: false }); });
        if (cfg.lamShow || (cfg.lamAfter && done)) { const cr = crests(t, Math.PI / 2).filter(s => s > 0.15); if (cr.length >= 2) { const a = X(cr[0]), b = X(cr[1]), y = yc - A - 22; seg(c, a, y, b, y, COL.amber, 2, { glow: false }); seg(c, a, y - 7, a, y + 7, COL.amber, 2, { glow: false }); seg(c, b, y - 7, b, y + 7, COL.amber, 2, { glow: false }); tx(c, 'λ', (a + b) / 2, y - 8, { font: FM, it: true, wt: 400, size: 20, col: COL.amber }); } }
      } else {
        P.forEach((p, i) => { if (i === mi) return; c.save(); c.globalAlpha = 0.85; const g = c.createLinearGradient(0, yc - 56, 0, yc + 56); g.addColorStop(0, hexA(COL.blue, 0.1)); g.addColorStop(0.5, COL.blue); g.addColorStop(1, hexA(COL.blue, 0.1)); c.fillStyle = g; c.fillRect(p[0] - 1.6, yc - 56, 3.2, 112); c.restore(); });
        if (cfg.labels || (cfg.labelsAfter && done)) { crests(t, 0).filter(s => s > 0.1 && s < L - 0.1).forEach(s => pill(c, 'Verdichtung', X(s), yc - 76, COL.amber, { size: 12 })); crests(t, Math.PI).filter(s => s > 0.1 && s < L - 0.1).forEach(s => pill(c, 'Verdünnung', X(s), yc + 76, COL.ink2, { size: 12 })); }
      }
      const pm = P[mi]; ball(c, pm[0], pm[1], kind === 'trans' ? 8 : 7, COL.amber); if (kind === 'long') { c.save(); c.fillStyle = COL.amber; c.fillRect(pm[0] - 2, yc - 56, 4, 112); c.restore(); }
      /* Erreger */
      const e0 = P[0]; c.save(); c.fillStyle = '#55618a'; if (kind === 'trans') rr(c, x0 - 34, e0[1] - 10, 26, 20, 5); else rr(c, e0[0] - 30, yc - 30, 22, 60, 5); c.fill(); c.restore();
      if (kind === 'trans' && gT && !cfg.start) { const d = Math.sin(gph + TAU * (t - gt0) / gT); ghostMark(c, pm[0] + 26, yc - A * d, 'dein Wert', -30); }
    });
    const kind0 = rows[0][0], yc0 = rows[0][1];
    if (gLam && kind0 === 'trans') { const cr = crests(t, Math.PI / 2).filter(s => s > 0.15); if (cr.length) { const a = X(cr[0]), b = X(cr[0] + gLam), y = yc0 - A - 50; seg(c, a, y, Math.min(b, 710), y, COL.pink, 2.4, { glow: false }); seg(c, a, y - 7, a, y + 7, COL.pink, 2, { glow: false }); if (b < 710) seg(c, b, y - 7, b, y + 7, COL.pink, 2, { glow: false }); pill(c, 'dein Wert', (a + Math.min(b, 700)) / 2, y - 18, COL.pink); } }
    if (gC != null) { const s1 = gs0 + c0 * (t - gt0), s2 = gs0 + gC * (t - gt0); if (Math.max(s1, s2) > L + 0.2 || t - gt0 > 6) { gt0 = t; const cr = crests(t, Math.PI / 2); gs0 = cr.length ? cr[0] : 0; } const y = yc0 - A - 26; c.save(); c.fillStyle = COL.amber; c.beginPath(); c.moveTo(X(s1), y + 12); c.lineTo(X(s1) - 7, y); c.lineTo(X(s1) + 7, y); c.fill(); c.restore(); if (!ok) ghostMark(c, X(clamp(s2, 0, L + 0.3)), y - 4, 'dein Wert', -28); }
    /* Maßstab */
    if (cfg.kind !== 'both') { const yr = 448; seg(c, x0, yr, x1, yr, COL.ink2, 1.4, { glow: false }); const step = cfg.tick || 0.2; for (let s = 0; s <= L + 1e-9; s += step) { const big = Math.abs(s / (2 * step) - Math.round(s / (2 * step))) < 1e-6; seg(c, X(s), yr - (big ? 7 : 4), X(s), yr + (big ? 7 : 4), COL.ink2, 1.2, { glow: false }); if (big) tx(c, dn(s, 1), X(s), yr + 22, { size: 11.5, col: COL.ink2, wt: 500 }); } tx(c, 'x in m', x1 + 30, yr + 22, { size: 12, col: COL.ink, al: 'right', font: FM, it: true, wt: 400 }); }
    let m = cfg.msg || '', cls = '';
    if (gC != null) { cls = ok ? 'ok' : 'you'; m = ok ? 'Dein Marker läuft genau mit dem Wellenberg mit: passt.' : 'Dein Marker läuft ' + (gC > c0 ? 'schneller' : 'langsamer') + ' als der Wellenberg (gelbe Spitze).'; }
    else if (gLam) { cls = ok ? 'ok' : 'you'; m = ok ? 'Deine Klammer reicht genau von Berg zu Berg.' : 'Deine Klammer (rosa) reicht nicht genau von Berg zu Berg.'; }
    else if (gT) { cls = ok ? 'ok' : 'you'; m = ok ? 'Der Marker schwingt im Takt mit dem Teilchen: passt.' : 'Der Marker schwingt mit deiner Periodendauer ' + (gT < 1 / f ? 'schneller' : 'langsamer') + ' als das Teilchen.'; }
    else if (cfg.fslider) m = `$f$ = <b>${dn(f, 1)} Hz</b> &nbsp;·&nbsp; $λ$ = <b>${dn(lamM(), 2)} m</b> &nbsp;·&nbsp; $c$ = ${dn(c0, 1)} m/s`;
    say(cls, m);
  };
  return {
    onTry(v, hit) { ok = hit; gt0 = t; if (cfg.ghost === 'lam') gLam = hit ? lamM() : Math.abs(v); if (cfg.ghost === 'T') { gT = hit ? 1 / f : Math.abs(v); gph = Math.asin(clamp(u(mi * sp / pxm, t), -1, 1)); const d2 = u(mi * sp / pxm, t + 0.001) - u(mi * sp / pxm, t); if (d2 < 0) gph = Math.PI - gph; } if (cfg.ghost === 'c') { gC = hit ? c0 : Math.abs(v); const cr = crests(t, Math.PI / 2); gs0 = cr.length ? cr[0] : 0; } },
    onDone() { done = true; if (cfg.ghost && !ok) this.onTry(cfg.ghost === 'lam' ? lamM() : cfg.ghost === 'T' ? 1 / f : c0, true); }
  };
};

/* Zwei Wellenberge (oder Berg und Tal) laufen aufeinander zu. cfg: a1, a2 (cm), mode ('same'|'opp'), ghost */
SC.pulse = (cfg = {}) => ctx => {
  const st = new Stage(ctx), say = sayer(ctx), yc = 290, scm = 30, w = 52, a1 = cfg.a1 || 3, a2 = (cfg.mode === 'opp' ? -1 : 1) * (cfg.a2 || 2);
  let p = 0, hold = 0, gv = null, ok = false, done = !!ctx.locked;
  const gs = (x, c0) => Math.exp(-Math.pow((x - c0) / w, 2));
  st.draw = (c, dt) => {
    if (hold > 0) { hold -= dt; if (hold <= 0) p = 0; } else { const near = Math.min(1, Math.abs(p - 0.5) * 7); p += dt / 6 * (0.12 + 0.88 * near); if (p >= 1) { p = 1; hold = 0.8; } }
    const ca = -60 + p * 840, cb = 780 - p * 840, Y1 = x => a1 * gs(x, ca), Y2 = x => a2 * gs(x, cb), Yc = v => yc - v * scm;
    /* Maßstab */
    seg(c, 40, Yc(-3), 40, Yc(6), COL.ink2, 1.4, { glow: false }); for (let k = -3; k <= 6; k++) { seg(c, 34, Yc(k), 46, Yc(k), COL.ink2, 1.2, { glow: false }); if (k % 1 === 0) tx(c, String(k).replace('-', '−'), 28, Yc(k) + 4, { size: 11.5, al: 'right', col: COL.ink2, wt: 500 }); }
    tx(c, 'y in cm', 52, Yc(6) - 6, { size: 12, al: 'left', font: FM, it: true, wt: 400 });
    seg(c, 52, yc, 700, yc, COL.grid2, 1.2, { dash: [5, 6], glow: false });
    gl(c, COL.blue, 2, c => { for (let x = 52; x <= 700; x += 3) { const v = Yc(Y1(x)); x === 52 ? c.moveTo(x, v) : c.lineTo(x, v); } }, { dash: [6, 6], glow: false, a: 0.8 });
    gl(c, COL.coral, 2, c => { for (let x = 52; x <= 700; x += 3) { const v = Yc(Y2(x)); x === 52 ? c.moveTo(x, v) : c.lineTo(x, v); } }, { dash: [6, 6], glow: false, a: 0.8 });
    gl(c, COL.amber, 4, c => { for (let x = 52; x <= 700; x += 2) { const v = Yc(Y1(x) + Y2(x)); x === 52 ? c.moveTo(x, v) : c.lineTo(x, v); } });
    if (p < 0.38) { pill(c, (a1 > 0 ? 'Berg ' : 'Tal ') + dn(Math.abs(a1), 1) + ' cm', ca, Yc(a1) - 26, COL.blue); pill(c, (a2 > 0 ? 'Berg ' : 'Tal ') + dn(Math.abs(a2), 1) + ' cm', cb, Yc(a2) + (a2 > 0 ? -26 : 26), COL.coral); }
    const meet = Math.abs(p - 0.5) < 0.03;
    if (meet && done) { const v = a1 + a2; seg(c, 360, yc, 360, Yc(v), COL.mint, 2.4, { glow: false }); pill(c, dn(v, 1) + ' cm', 400, Yc(v / 2), COL.mint); }
    if (gv != null) { seg(c, 300, Yc(gv), 420, Yc(gv), COL.pink, 2.6, { dash: [8, 6] }); pill(c, 'dein Wert', 470, Yc(gv), COL.pink); }
    say(gv != null ? (ok ? 'ok' : 'you') : '', gv != null ? (ok ? 'Deine Linie trifft genau die Spitze der Summe, wenn beide übereinanderliegen.' : 'Deine Linie (gestrichelt) trifft die Spitze der Summe nicht.') : 'Gestrichelt: die einzelnen Wellen. Gelb: die Summe – das sieht man auf dem Seil.');
  };
  return { onTry(v, hit) { ok = hit; gv = hit ? a1 + a2 : v; }, onDone() { done = true; if (cfg.ghost !== false) { gv = a1 + a2; ok = true; } } };
};