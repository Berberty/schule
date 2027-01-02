'use strict';/*teil*/
function pyStage(ctx, src, opt = {}) {
  const lines = src.split('\n'), r = PY.run(src);
  const panel = code(ctx, lines, { lh: opt.lh || 18, fs: opt.fs || 13, label: PRGL });
  ctx.code = panel;
  const W = 420, objsAll = r.steps.reduce((m, s) => Math.max(m, s.objs.length), 0), outMax = Math.max(1, r.out.length + (r.err ? 1 : 0));
  const varsMax = r.steps.reduce((m, s) => Math.max(m, Object.keys(s.g).length), 0);
  const attrsMax = r.steps.reduce((m, s) => Math.max(m, ...s.objs.map(o => Object.keys(o.a).length), 0), 0);
  const rowH = 22, cardH = 26 + attrsMax * rowH, cols = objsAll > 2 ? 2 : 1, breit = cols === 1 && r.steps.some(s => s.objs.some(o => Object.entries(o.a).some(([k, v]) => { const p = pyVal(v, s.objs); return !p.ref && k.length + p.t.length > 21; }))), objX = cols === 2 || breit ? 150 : 206, cardW = cols === 2 ? 128 : breit ? 254 : 190, cardsH = Math.ceil(objsAll / cols) * (cardH + 10);
  const memH = opt.mem === false ? 0 : Math.max(varsMax * 30 + (opt.types ? varsMax * 12 : 0), cardsH) + 46;
  const H = memH + 30 + outMax * 18 + 10;
  const s = board(ctx, W, H, 'Speicher und Ausgabe des Programms');
  s.append(sv('rect', { x: 4, y: 2, width: W - 8, height: H - 4, rx: 10, fill: '#08042e', stroke: GX.room, 'stroke-width': 1.2 }));
  const lab = (x, y, t) => { const e = sv('text', { x, y, style: 'font:600 10.5px var(--f-display,sans-serif);letter-spacing:.12em', fill: PYC.dim }); e.textContent = t; s.append(e); return e; };
  if (memH) { lab(14, 18, 'VARIABLEN'); if (objsAll) lab(objX, 18, 'OBJEKTE'); }
  const frameT = sv('text', { x: 14, y: memH - 10, style: `font:600 11.5px ${MONO}`, fill: PYC.val }); s.append(frameT);
  s.append(sv('line', { x1: 10, y1: memH + 4, x2: W - 10, y2: memH + 4, stroke: GX.grid, 'stroke-width': 1 })); lab(14, memH + 20, 'AUSGABE');
  const G = sv('g'); s.append(G); const O = sv('g'); s.append(O);
  let prev = null;
  const draw = (st, anim) => {
    G.innerHTML = ''; O.innerHTML = '';
    const pos = {};
    if (memH) {
      st.objs.forEach((o, i) => { const cx = objX + (i % cols) * (cardW + 8), cy = 28 + Math.floor(i / cols) * (cardH + 10); pos[o.id] = [cx, cy];
        const g = sv('g'); const isNew = anim && prev && !prev.objs.some(q => q.id === o.id);
        g.append(sv('rect', { x: cx, y: cy, width: cardW, height: cardH, rx: 8, fill: PYC.card, stroke: PYC.line, 'stroke-width': 1.5 }), sv('rect', { x: cx, y: cy, width: cardW, height: 22, rx: 8, fill: PYC.head }), sv('rect', { x: cx, y: cy + 14, width: cardW, height: 8, fill: PYC.head }));
        const h = sv('text', { x: cx + 10, y: cy + 16, style: 'font:700 12px var(--f-display,sans-serif);letter-spacing:.06em', fill: '#eef2fb' }); h.textContent = `${o.cls}-Objekt`; g.append(h);
        Object.entries(o.a).forEach(([k, v], j) => { const y = cy + 24 + j * rowH; const pv = pyVal(v, st.objs);
          const old = prev && prev.objs.find(q => q.id === o.id); const ch = anim && old && JSON.stringify(old.a[k]) !== JSON.stringify(v);
          if (ch) g.append(sv('rect', { class: 'py-flash', x: cx + 3, y: y + 1, width: cardW - 6, height: rowH - 2, rx: 4, fill: PYC.flash }));
          const t = sv('text', { x: cx + 10, y: y + 15, style: `font:500 12px ${MONO}`, fill: PYC.txt }); t.textContent = k; g.append(t);
          const t2 = sv('text', { x: cx + cardW - 10, y: y + 15, 'text-anchor': 'end', style: `font:700 12px ${MONO}`, fill: PYC.val }); t2.textContent = pv.ref ? '●' : pv.t; g.append(t2); });
        if (isNew) g.setAttribute('class', 'py-new'); O.append(g); [...g.querySelectorAll('text[text-anchor=end]')].forEach(t => pySchmal(t, cardW - 26 - t.previousElementSibling.getComputedTextLength())); });
      Object.entries(st.g).forEach(([k, v], i) => { const y = 28 + i * (30 + (opt.types ? 12 : 0)); const pv = pyVal(v, st.objs);
        const ch = anim && prev && JSON.stringify(prev.g[k]) !== JSON.stringify(v);
        const g = sv('g'); if (anim && prev && !(k in prev.g)) g.setAttribute('class', 'py-new');
        const vW = objsAll ? 126 : W - 20, vCw = 12 * .62, vMax = Math.max(3, Math.floor((vW - 26 - k.length * vCw) / vCw));
        g.append(sv('rect', { x: 10, y, width: vW, height: 24, rx: 6, fill: ch ? PYC.flash : PYC.var, class: ch ? 'py-fade' : '' }));
        const n = sv('text', { x: 18, y: y + 16, style: `font:600 12px ${MONO}`, fill: ch ? GX.ink : PYC.txt }); n.textContent = k; g.append(n);
        if (pv.ref) { const p = pos[pv.ref]; g.append(sv('circle', { cx: 122, cy: y + 12, r: 4, fill: PYC.arrow }));
          if (p) { const tx = p[0] - 2, ty = p[1] + 11; g.append(sv('path', { d: `M126 ${y + 12}C${(126 + tx) / 2} ${y + 12} ${(126 + tx) / 2} ${ty} ${tx} ${ty}`, fill: 'none', stroke: PYC.arrow, 'stroke-width': 1.8 }), sv('path', { d: `M${tx} ${ty}l-7 -4v8z`, fill: PYC.arrow })); } }
        else { const t = sv('text', { x: vW + 4, y: y + 16, 'text-anchor': 'end', style: `font:700 12px ${MONO}`, fill: ch ? GX.ink : PYC.val }); t.textContent = pv.t.length > vMax ? pv.t.slice(0, vMax - 1) + '…' : pv.t; g.append(t); G.append(g); pyPasst(n, t, pv.t, vW - 22);
          if (opt.types) { const ty = sv('text', { x: vW + 4, y: y + 36, 'text-anchor': 'end', style: `font:700 11px var(--f-display,sans-serif);letter-spacing:.1em`, fill: '#8fb8ff' }); ty.textContent = pv.ty; g.append(ty); } }
        G.append(g); });
    }
    frameT.textContent = memH && st.loc ? `in ${st.fn}: ` + Object.entries(st.loc).filter(([k]) => k !== 'self' && k !== 'this').map(([k, v]) => `${k} = ${pyVal(v, st.objs).t}`).join(', ') : ''; frameT.style.fontSize = '11.5px'; pySchmal(frameT, W - 28);
    st.out.forEach((l, i) => { const t = sv('text', { x: 14, y: memH + 38 + i * 18, style: `font:600 13px ${MONO}`, fill: PYC.out }); t.textContent = l; if (anim && prev && i >= prev.out.length) t.setAttribute('class', 'py-new'); G.append(t); });
    if (st.err) { const t = sv('text', { x: 14, y: memH + 38 + st.out.length * 18, style: `font:600 12px ${MONO}`, fill: PYC.err }); t.textContent = 'Fehler: ' + st.err; G.append(t); }
    panel.mark(st.line, st.err ? 'Fehler' : st.check === true ? 'wahr' : st.check === false ? 'falsch' : st.loop ? st.loop : st.ret ? '→ ' + st.ret : '', st.err ? 'no' : st.check === true ? 'ok' : st.check === false ? 'no' : '');
    prev = st;
  };
  const blank = { line: -1, g: {}, objs: [], out: [] };
  const reset = () => { prev = null; G.innerHTML = ''; O.innerHTML = ''; frameT.textContent = ''; panel.mark(-1); k = 0; };
  let k = 0, timer = 0, playing = false;
  const later = ctx.later || ((f, ms) => setTimeout(() => { if (s.isConnected) f(); }, ms));
  const tick = () => { if (k >= r.steps.length) { playing = false; later(() => panel.mark(-1), 900); if (opt.auto) later(play, 2600); return; } draw(r.steps[k++], true); if (playing) timer = later(tick, REDUCED ? 60 : (opt.speed || 620)); };
  const play = () => { reset(); playing = true; tick(); };
  const stepB = () => { if (k >= r.steps.length) reset(); playing = false; tick(); };
  if (opt.auto) { later(play, 600); s.result = r; return s; }
  /* Beispiel zum Durchtippen: opt.sag(st, line) → Satz zur ausgeführten Zeile; am Ende ctx.zeigFertig() */
  if (opt.sag) {
    const info = el('div', { class: 'zg-info', role: 'status' }); ctx.sceneEl.append(info);
    const start = () => { reset(); bN.hidden = false; info.textContent = 'Tippe auf „Nächste Zeile“. Die markierte Zeile wird ausgeführt.'; if (typeof refit === 'function') refit(); };
    const nx = () => { if (k >= r.steps.length) return; const st = r.steps[k++]; draw(st, true); info.textContent = opt.sag(st, (lines[st.line] || '').trim()) || 'Diese Zeile ist ausgeführt.';
      if (k >= r.steps.length) { bN.hidden = true; later(() => { if (ctx.zeigFertig) ctx.zeigFertig(); }, 700); } if (typeof refit === 'function') refit(); };
    const bN = gxBtn(ctx, 'Nächste Zeile', nx); let lauf = null;
    if (r.steps.length > 24) gxBtn(ctx, 'Weiter bis zum Ende', () => { if (lauf) return; const tok = lauf = {}; const t = () => { if (lauf !== tok) return; if (k >= r.steps.length || !s.isConnected) { lauf = null; return; } nx(); gxLater(ctx, t, 260); }; t(); });
    gxBtn(ctx, 'Von vorn', () => { lauf = null; start(); }); start(); s.result = r; ctx.py = s; return s;
  }
  const b1 = gxBtn(ctx, opt.label || 'Ausführen', play), b2 = gxBtn(ctx, 'Schritt', stepB);
  if (opt.hidden) { b1.hidden = true; b2.hidden = true; }
  s.reveal = () => { b1.hidden = false; b2.hidden = false; play(); if (typeof refit === 'function') setTimeout(refit, 0); };
  s.result = r; ctx.py = s;
  return s;
}