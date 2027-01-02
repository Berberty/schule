'use strict';/*teil*/

/* ---------- Die Roboterwelt ---------- */
function robotGrid(ctx, o) {
  const c = o.cols, rr = o.rows, u = o.u || 40, W = c * u, H = rr * u, x0 = o.x0 != null ? o.x0 : Math.round((420 - W) / 2), y0 = 12;
  const s = board(ctx, 420, H + (o.bag ? 40 : 24), o.label || 'Raum mit Roboter, Wänden und Ziel');
  if (o.x0 == null) s.setAttribute('viewBox', `${x0 - 12} 0 ${W + 24} ${H + (o.bag ? 40 : 24)}`);
  /* Lagerhalle: Betonboden mit Fugen, gelbe Fahrspurlinie, Regale mit Paketen, Pakete als Marken, Abgabestation als Ziel */
  const hid = 'gxh' + (++GXID);
  const cx = i => x0 + i * u + u / 2, cy = j => y0 + j * u + u / 2;
  let coins = {};
  if (window.GX_VAR !== 'alt') coins = gxHallB(s, o, { x0, y0, W, H, u, c, rr, cx, cy, hid });
  else {
  const hdef = sv('defs'); s.append(hdef); hdef.innerHTML = `<pattern id="${hid}h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="7" fill="#4fd494" opacity=".35"/></pattern>`;
  s.append(sv('rect', { x: x0 - 6, y: y0 - 6, width: W + 12, height: H + 12, rx: 8, fill: '#0e1424', stroke: '#4a5670', 'stroke-width': 2 }));
  s.append(sv('rect', { x: x0, y: y0, width: W, height: H, fill: '#1c2231' }));
  for (let i = 0; i < c; i++) for (let j = 0; j < rr; j++) s.append(sv('rect', { x: x0 + i * u + .6, y: y0 + j * u + .6, width: u - 1.2, height: u - 1.2, fill: (i * 7 + j * 3) % 5 === 0 ? '#202738' : '#1e2434', stroke: '#2a3245', 'stroke-width': .8 }));
  s.append(sv('rect', { x: x0 + 3, y: y0 + 3, width: W - 6, height: H - 6, fill: 'none', stroke: '#ffc52e', 'stroke-width': 1.4, 'stroke-dasharray': '7 5', opacity: .35 }));
  const box = (g, x, y, w, h, rot) => { const b = sv('g', { transform: `rotate(${rot} ${x + w / 2} ${y + h / 2})` });
    b.append(sv('rect', { x, y, width: w, height: h, rx: 1.5, fill: '#c98d4e', stroke: '#7a4f22', 'stroke-width': 1 }), sv('rect', { x: x + 1.5, y: y + 1.5, width: w - 3, height: h * .35, rx: 1, fill: '#d9a466' }), sv('line', { x1: x + w / 2, y1: y, x2: x + w / 2, y2: y + h, stroke: '#ead0a2', 'stroke-width': Math.max(1.5, w * .12) }));
    g.append(b); };
  (o.walls || []).forEach(([i, j]) => { const x = x0 + i * u + 2, y = y0 + j * u + 2, w = u - 4, g = sv('g'), p = u * .1;
    g.append(sv('rect', { x: x + 2, y: y + 3, width: w, height: w, rx: 2, fill: '#000', opacity: .3 }));
    g.append(sv('rect', { x, y, width: w, height: w, rx: 2, fill: '#2b3344', stroke: '#45506a', 'stroke-width': 1 }));
    g.append(sv('rect', { x, y: y + p * .3, width: w, height: p * .7, fill: '#e8892a' }), sv('rect', { x, y: y + w - p, width: w, height: p * .7, fill: '#e8892a' }));
    const seed = (i * 31 + j * 17) % 4;
    if (seed === 0) { box(g, x + w * .1, y + w * .18, w * .38, w * .3, -4); box(g, x + w * .52, y + w * .2, w * .36, w * .3, 3); box(g, x + w * .26, y + w * .54, w * .46, w * .3, 0); }
    else if (seed === 1) { box(g, x + w * .12, y + w * .2, w * .76, w * .32, 0); box(g, x + w * .14, y + w * .56, w * .34, w * .26, 5); box(g, x + w * .52, y + w * .56, w * .34, w * .26, -3); }
    else if (seed === 2) { box(g, x + w * .12, y + w * .18, w * .34, w * .64, 2); box(g, x + w * .54, y + w * .22, w * .32, w * .3, -5); box(g, x + w * .54, y + w * .56, w * .32, w * .26, 0); }
    else { box(g, x + w * .16, y + w * .2, w * .68, w * .6, 0); }
    [[x, y], [x + w - p, y], [x, y + w - p], [x + w - p, y + w - p]].forEach(([a, b2]) => g.append(sv('rect', { x: a, y: b2, width: p, height: p, fill: '#3f6fd8' })));
    s.append(g); });
  if (o.goal) { const gx = cx(o.goal[0]), gy = cy(o.goal[1]), h = u / 2 - 3;
    s.append(sv('rect', { class: 'gx-glow', x: gx - h, y: gy - h, width: 2 * h, height: 2 * h, rx: 3, fill: GX.goal, opacity: .5 }));
    s.append(sv('rect', { x: gx - h, y: gy - h, width: 2 * h, height: 2 * h, rx: 3, fill: `url(#${hid}h)` }));
    const k = h * .45; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b2]) => s.append(sv('path', { d: `M${gx + a * h} ${gy + b2 * (h - k)}V${gy + b2 * h}H${gx + a * (h - k)}`, fill: 'none', stroke: GX.goal, 'stroke-width': 3, 'stroke-linecap': 'square' })));
    s.append(sv('path', { d: `M${gx} ${gy - h * .5}V${gy + h * .2}M${gx - h * .3} ${gy - h * .05}L${gx} ${gy + h * .3}L${gx + h * .3} ${gy - h * .05}M${gx - h * .45} ${gy + h * .5}H${gx + h * .45}`, fill: 'none', stroke: '#eafff3', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); }
  (o.marks || []).forEach(([i, j]) => { const g = sv('g'), z = u * .36; g.append(sv('ellipse', { cx: cx(i) + 2, cy: cy(j) + z / 2 + 2, rx: z * .6, ry: z * .18, fill: '#000', opacity: .3 })); box(g, cx(i) - z / 2, cy(j) - z / 2, z, z, (i * 13 + j * 7) % 3 * 4 - 4);
    g.append(sv('rect', { x: cx(i) - z * .38, y: cy(j) + z * .08, width: z * .3, height: z * .2, fill: '#f4f6fb', opacity: .9 })); s.append(g); coins[i + ',' + j] = g; });
  }
  const trail = sv('g'); s.append(trail);
  if (o.path) { const p = o.path.map(([i, j]) => `${cx(i)},${cy(j)}`).join(' '); s.append(sv('polyline', { points: p, fill: 'none', stroke: GX.led, 'stroke-width': 2.5, 'stroke-dasharray': '5 6', 'stroke-linecap': 'round', opacity: .7 })); }
  const R = gxRobot(s, u), st = gxStatus(o.quiet ? null : ctx);
  const start = () => ({ x: cx(o.start[0]), y: cy(o.start[1]), a: (o.start[2] || 0) * 90, i: o.start[0], j: o.start[1], d: o.start[2] || 0 });
  let P = start(), q = [], cur = null, t = 0, idle = 0, rL = 0, rR = 0, onEnd = null, panel = null, bag = 0, bagT = null;
  if (o.bag) { bagT = sv('text', { x: x0, y: H + 36, style: 'font:700 12px var(--f-display,sans-serif);letter-spacing:.06em', fill: GX.coin }); s.append(bagT); }
  const setBag = () => { if (bagT) bagT.textContent = `Pakete geladen: ${bag}`; if (R.load) R.load(bag); }; setBag();
  R.pose(P.x, P.y, P.a);
  const DUR = { S: .42, L: .34, R: .34, C: .42, P: .4, P0: .3, BUMP: .7, '?': .3, W: .5 };
  const begin = e => { cur = e; t = 0; cur.from = { x: P.x, y: P.y, a: P.a };
    if (e.a === 'S') { P.i += [1, 0, -1, 0][P.d]; P.j += [0, 1, 0, -1][P.d]; cur.to = { x: cx(P.i), y: cy(P.j), a: P.a }; }
    else if (e.a === 'L' || e.a === 'R') { P.d = (P.d + (e.a === 'L' ? 3 : 1)) % 4; cur.to = { x: P.x, y: P.y, a: P.a + (e.a === 'L' ? -90 : 90) }; }
    else cur.to = { x: P.x, y: P.y, a: P.a };
    if (panel && e.line != null) panel.mark(e.line, e.badge, e.v === true ? 'ok' : e.v === false ? 'no' : '');
    if (e.a === 'P') { const g = coins[e.k]; if (g) { g.style.transition = 'opacity .35s, transform .35s'; g.style.opacity = 0; } bag++; setBag(); }
    if (e.a === 'BUMP') st.show('Gegen die Wand!', 'no');
  };
  const finish = () => { cur = null; if (panel) panel.mark(-1); const f = onEnd; onEnd = null; if (f) f(P); };
  gxLoop(ctx, s, dt => {
    idle += dt;
    if (!cur && q.length) begin(q.shift());
    if (cur) { t += dt; const D = DUR[cur.a] || .3, k = Math.min(1, t / D), e = REDUCED ? 1 : gxEase(k);
      let x = cur.from.x + (cur.to.x - cur.from.x) * e, y = cur.from.y + (cur.to.y - cur.from.y) * e, a = cur.from.a + (cur.to.a - cur.from.a) * e;
      if (cur.a === 'BUMP' && !REDUCED) { const f = Math.sin(k * Math.PI) * u * .22, sh = Math.sin(k * 40) * (1 - k) * 2; x += [1, 0, -1, 0][P.d] * f + sh; y += [0, 1, 0, -1][P.d] * f; }
      if (cur.a === 'S' && k >= 1) trail.append(sv('circle', { cx: cur.from.x, cy: cur.from.y, r: 3, fill: GX.led, opacity: .55 }));
      const dl = cur.a === 'S' ? u * e : cur.a === 'L' ? -u * .5 * e : cur.a === 'R' ? u * .5 * e : 0, dr = cur.a === 'S' ? u * e : cur.a === 'L' ? u * .5 * e : cur.a === 'R' ? -u * .5 * e : 0;
      R.pose(x, y, a, cur.a === 'P' ? Math.sin(k * Math.PI) * .22 : 0, rL + dl, rR + dr);
      if (k >= 1) { rL += dl; rR += dr; }
      if (k >= 1) { P.x = cur.to.x; P.y = cur.to.y; P.a = cur.to.a; const was = cur; cur = null; if (was.a === 'BUMP') { q = []; finish(); } else if (!q.length) finish(); }
    } else R.pose(P.x, P.y, P.a, 0);
  });
  const reset = () => { q = []; cur = null; onEnd = null; P = start(); trail.innerHTML = ''; st.hide(); bag = 0; setBag(); Object.values(coins).forEach(g => { g.style.transition = 'none'; g.style.opacity = 1; }); if (panel) panel.mark(-1); R.pose(P.x, P.y, P.a); };
  /* Programmtext abspielen; panel = Programmtext mit mark(), der mitläuft */
  s.play = (lines, opt = {}) => s.playEv(gxExec(lines, o), opt);
  s.playEv = (r, opt = {}) => { reset(); panel = opt.panel || null; q = r.ev.slice(0, 120);
    onEnd = Pend => { const bump = r.ev.length && r.ev[r.ev.length - 1].a === 'BUMP';
      if (bump) return opt.end && opt.end(Pend, r);
      if (o.goal) { if (Pend.i === o.goal[0] && Pend.j === o.goal[1]) st.show('Ziel erreicht!', 'ok'); else st.show('Nicht im Ziel', 'info'); }
      else if (opt.msg) st.show(opt.msg(Pend, r), 'info');
      if (opt.end) opt.end(Pend, r); };
    if (!q.length) onEnd(P);
    return r; };
  s.run = cmds => s.play(gxFromCmds(cmds));
  /* einzelne Ereignisse anhängen, ohne zurückzusetzen (Beispiel zum Durchklicken) */
  s.feed = (evs, pnl) => { panel = pnl || panel; evs.forEach(e => q.push(Object.assign({}, e, { line: null }))); };
  s.reset = reset; s.status = st; s.geo = { x0, y0, W, H, u }; s.world = o;
  return s;
}