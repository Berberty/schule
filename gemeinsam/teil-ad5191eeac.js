'use strict';/*teil*/
Chart.n = 0;
function chartScene(ctx, o, cap) {
  const ch = new Chart(ctx.sceneEl, o);
  if (o.tag) ctx.sceneEl.prepend(el('div', { class: 'sc-tag', text: o.tag }));
  if (cap) ctx.cap(cap);
  return { chart: ch };
}
/* Steigungsdreieck selbst einzeichnen: zwei Punkte auf der Geraden antippen */
function triPicker(ctx, ch, R, s = {}) {
  const st = { tri: null, a: null }, snap = s.snap || [ch.o.gi, ch.o.gu];
  let mark = null;
  const on = (I, U) => Math.abs(U - R * I) < 1e-6;
  ch.tapOn(snap, (I, U) => {
    if (ctx.over) return;
    if (!on(I, U)) { ctx.note('info', T('Die Ecken des Steigungsdreiecks liegen auf der Geraden. {Tippe|Tippt} einen Gitterpunkt genau auf der Geraden an.')); return; }
    ctx.clearNote();
    if (!st.a || st.tri) { if (st.tri) { ch.drop(st.tri); st.tri = null; st.v = null; } ch.drop(mark); st.a = [I, U]; mark = ch.pt(I, U, { c: s.c || 'c1', user: true }); return; }
    if (Math.abs(I - st.a[0]) < 1e-6) return;
    const [a, b] = I > st.a[0] ? [st.a, [I, U]] : [[I, U], st.a];
    ch.drop(mark); mark = null;
    st.v = { dI: b[0] - a[0], dU: b[1] - a[1] };
    st.tri = ch.tri(a[0], a[1], b[0], b[1], { c: s.c || 'c1', hl: dn(st.v.dI) + ' A', vl: dn(st.v.dU) + ' V' });
    if (s.onDone) s.onDone(st);
  });
  return st;
}

/* ---------- Mehrere einfache Stromkreise nebeneinander, Elektronen strömen je nach Stromstärke ---------- */
class Loops {
  constructor(host, o) {
    this.o = o = Object.assign({ w: 420, h: 210, k: 16 }, o);
    const svg = this.svg = sv('svg', { viewBox: `0 0 ${o.w} ${o.h}`, class: 'loops', role: 'img', 'aria-label': o.label || 'Stromkreise nebeneinander' });
    host.append(svg); this.id = 'lp' + (++Loops.n); glowDefs(svg, this.id);
    svg.append(sv('rect', { width: o.w, height: o.h, fill: `url(#${this.id}bg)`, rx: 10, opacity: .55 }));
    const n = o.items.length, cw = o.w / n;
    this.L = o.items.map((it, i) => {
      const lw = Math.min(cw - 56, o.lw || 150), lh = o.h - (o.nameY === false ? 62 : 80), x0 = cw * i + (cw - lw - 24) / 2 + 3, y0 = 34, cx = x0 + lw / 2, yb = y0 + lh;
      const d = roundPoly([[cx - 22, yb], [x0, yb], [x0, y0], [x0 + lw, y0], [x0 + lw, yb], [cx + 22, yb]], 12);
      const g = sv('g', { class: 'loop' }); svg.append(g);
      g.append(sv('path', { d, class: 'lw-out' }), sv('path', { d, class: 'lw-in' }));
      const geo = sv('path', { d, fill: 'none' }); svg.append(geo); const sm = samplePath(geo); geo.remove();
      const L = { it, g, sm, off: Math.random() * 20, els: [], x0, y0, lw, lh, cx, yb };
      // Batterie unten
      g.append(sv('rect', { x: cx - 26, y: yb - 13, width: 52, height: 26, rx: 6, class: 'lb-body' }), sv('rect', { x: cx + 14, y: yb - 13, width: 12, height: 26, rx: 4, class: 'lb-cap' }),
        sv('text', { x: cx - 32, y: yb - 17, class: 'lb-pole', 'text-anchor': 'middle', text: '−' }), sv('text', { x: cx + 32, y: yb - 17, class: 'lb-pole', 'text-anchor': 'middle', text: '+' }));
      L.uT = sv('text', { x: cx - 5, y: yb + 4.5, class: 'lb-v', 'text-anchor': 'middle', text: it.ulab || dn(it.U) + ' V' }); g.append(L.uT);
      // Widerstand oben, Länge wächst mit R
      const rw = clamp(it.rw || 18 + it.R * 3, 22, lw - 36);
      L.rg = sv('g'); g.append(L.rg); this.drawR(L, rw);
      L.rT = sv('text', { x: cx, y: y0 - 15, class: 'lr-t', 'text-anchor': 'middle', text: it.rlab || dn(it.R) + ' Ω' }); g.append(L.rT);
      L.gE = sv('g'); g.append(L.gE);
      // Strommesser rechts
      const mx = x0 + lw, my = y0 + lh / 2;
      g.append(sv('circle', { cx: mx, cy: my, r: 23, class: 'lm-body' }), sv('rect', { x: mx - 18, y: my - 9, width: 36, height: 19, rx: 3, class: 'lcd' }),
        sv('circle', { cx: mx, cy: my - 17.5, r: 6, class: 'lm-b' }), sv('text', { x: mx, y: my - 14.6, class: 'lm-bt', 'text-anchor': 'middle', text: 'A' }));
      L.seg = sv('g'); g.append(L.seg); L.mx = mx; L.my = my;
      if (it.name && o.nameY !== false) { L.nT = sv('text', { x: cx, y: o.h - 12, class: 'lname', 'text-anchor': 'middle', text: it.name }); g.append(L.nT); }
      const nE = Math.max(4, Math.round(sm.L / 19));
      for (let k = 0; k < nE; k++) { const e = sv('g', { class: 'e' }, sv('circle', { r: 3.3 }), sv('path', { d: 'M-1.7 0H1.7' })); L.gE.append(e); L.els.push(e); }
      L.sp = sm.L / nE;
      this.upd(L); return L;
    });
    this.tick(0);
  }
  drawR(L, rw) {
    while (L.rg.firstChild) L.rg.firstChild.remove();
    const { cx, y0 } = L;
    L.rg.append(sv('rect', { x: cx - rw / 2, y: y0 - 9, width: rw, height: 18, rx: 5, class: 'res-body' }), sv('rect', { x: cx - rw / 2 + 3, y: y0 - 4.5, width: rw - 6, height: 9, rx: 4, class: 'res-chan' }));
    const k = Math.max(2, Math.round((rw - 8) / 7));
    for (let j = 0; j < k; j++) L.rg.append(sv('circle', { cx: cx - rw / 2 + 6 + j * (rw - 12) / (k - 1), cy: y0 + (j % 2 ? 2.4 : -2.4), r: 1.6, class: 'res-ion' }));
  }
  I(L) { return L.it.R ? L.it.U / L.it.R : 0; }
  upd(L) { seg7(L.seg, L.mx + 15, L.my - 5.5, 10.5, L.it.mask ? '?' : dn(this.I(L))); }
  reveal(i) { const L = this.L[i]; L.it.mask = false; this.upd(L); L.g.classList.add('lit'); }
  set(i, ch) { const L = this.L[i]; Object.assign(L.it, ch); if (ch.R != null) { this.drawR(L, clamp(18 + L.it.R * 3, 22, L.lw - 36)); L.rT.textContent = L.it.rlab || dn(L.it.R) + ' Ω'; } if (ch.U != null) L.uT.textContent = L.it.ulab || dn(L.it.U) + ' V'; this.upd(L); }
  tick(dt) {
    for (const L of this.L) {
      L.off = (L.off + this.o.k * this.I(L) * dt) % L.sp;
      L.els.forEach((e, k) => { const [x, y] = at(L.sm, (L.off + k * L.sp) % L.sm.L); e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); });
    }
  }
  destroy() { this.svg.remove(); }
}
Loops.n = 0;

/* ---------- Wasserrohr: weites Rohr und Rohr mit Engstelle ---------- */
class Pipes {
  constructor(host) {
    const W = 420, H = 210, svg = this.svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'pipes', role: 'img', 'aria-label': 'Weites Rohr mit viel Wasserstrom und Rohr mit Engstelle mit wenig Wasserstrom' });
    host.append(svg); this.id = 'pp' + (++Pipes.n); glowDefs(svg, this.id);
    this.P = [{ y: 58, narrow: false, Q: 1 }, { y: 158, narrow: true, Q: 0.34 }].map(p => {
      const wd = x => { if (!p.narrow) return 34; const a = 150, b = 270, r = 10; if (x < a - 30 || x > b + 30) return 34; if (x >= a && x <= b) return r * 2; const t = x < a ? (a - x) / 30 : (x - b) / 30; return 20 + 14 * (0.5 - 0.5 * Math.cos(Math.PI * t)); };
      let top = '', bot = '';
      for (let x = 20; x <= 400; x += 4) { const h = wd(x) / 2; top += (x === 20 ? 'M' : 'L') + x + ' ' + (p.y - h).toFixed(1); bot += (x === 20 ? 'M' : 'L') + x + ' ' + (p.y + h).toFixed(1); }
      let fill = top; for (let x = 400; x >= 20; x -= 4) fill += 'L' + x + ' ' + (p.y + wd(x) / 2).toFixed(1); fill += 'Z';
      svg.append(sv('path', { d: fill, class: 'pp-w' }), sv('path', { d: top, class: 'pp-e' }), sv('path', { d: bot, class: 'pp-e' }));
      const g = sv('g'); svg.append(g);
      const ds = []; for (let k = 0; k < 30; k++) { const c = sv('circle', { r: 2.6, class: 'pp-d' }); g.append(c); ds.push({ c, x: 20 + Math.random() * 380, f: Math.random() - 0.5 }); }
      return { p, wd, ds };
    });
    svg.append(sv('text', { x: 210, y: 24, class: 'pp-t', 'text-anchor': 'middle', text: 'kleiner Widerstand: viel Strom' }),
      sv('text', { x: 210, y: 124, class: 'pp-t', 'text-anchor': 'middle', text: 'großer Widerstand (Engstelle): wenig Strom' }));
    this.tick(0);
  }
  tick(dt) {
    for (const P of this.P) for (const d of P.ds) {
      const w = P.wd(d.x); d.x += 95 * P.p.Q * 34 / w * dt; if (d.x > 398) { d.x = 22; d.f = Math.random() - 0.5; }
      d.c.setAttribute('cx', d.x.toFixed(1)); d.c.setAttribute('cy', (P.p.y + d.f * (P.wd(d.x) - 7)).toFixed(1));
    }
  }
  destroy() { this.svg.remove(); }
}
Pipes.n = 0;

/* ---------- Gestapelte Flachbatterien zu je 3 V ---------- */
function stackArt(host, o = {}) {
  const svg = sv('svg', { viewBox: '0 0 420 196', class: 'stack', role: 'img', 'aria-label': 'Eine bis vier gestapelte Batterien zu je 3 Volt' }); host.append(svg);
  const cols = [];
  for (let n = 1; n <= 4; n++) {
    const x = 28 + (n - 1) * 98, g = sv('g', { class: 'st-col' }); svg.append(g);
    for (let k = 0; k < n; k++) {
      const y = 150 - k * 30;
      g.append(sv('rect', { x, y, width: 72, height: 26, rx: 5, class: 'fb-body' }), sv('rect', { x, y, width: 72, height: 8, rx: 4, class: 'fb-top' }),
        sv('rect', { x: x + 14, y: y - 4, width: 9, height: 5, rx: 1.5, class: 'fb-pin' }), sv('rect', { x: x + 49, y: y - 4, width: 9, height: 5, rx: 1.5, class: 'fb-pin' }),
        sv('text', { x: x + 36, y: y + 20, class: 'fb-v', 'text-anchor': 'middle', text: '3 V' }));
    }
    g.append(sv('text', { x: x + 36, y: 192, class: 'st-n', 'text-anchor': 'middle', text: n === 1 ? '1 Batterie' : n + ' Batterien' }));
    const uT = sv('text', { x: x + 36, y: 140 - (n - 1) * 30, class: 'st-u', 'text-anchor': 'middle', text: '' }); g.append(uT);
    cols.push({ g, uT, n });
  }
  return { svg, cols, show(n, U) { const c = cols[n - 1]; c.uT.textContent = dn(U) + ' V'; c.g.classList.add('lit'); } };
}