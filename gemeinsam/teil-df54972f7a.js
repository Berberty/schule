'use strict';/*teil*/
function figur(s, wer, x, y, k = 2, extra = {}) {
  const [c, o, f = 1, art] = CAST[wer], oo = Object.assign({ tilt: ((x * 7) % 9) - 4, bau: BAU_WER[wer] }, o, extra), fg = art === 'antik' ? FIG.antik(c, oo) : FIG.person(c, oo);
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${(k * f).toFixed(2)})` }); g.append(fg); s.append(g); g.f = fg; g.k = k * f; if (fg.pose) fg.pose(0, 0, 0); return oo.bunt ? g : papFig(g, fg, c, x, oo.still);
}
/* ---------- Szenen ---------- */
/* Gespräch: o.figs [[wer, x, k?, extra?]], o.zeilen [[Nr. der Figur, Text]]; immer nur eine Sprechblase, jede lässt sich antippen */
function szDialog(ctx, o) {
  const W = 420, H = o.h || 200, s = board(ctx, W, H, o.label); hg(s, o.bg || 'hof', W, H);
  const F = o.figs.map(([wer, x, k = 2, extra], i) => figur(s, wer, x, H - 6 - (i % 2) * 5, k, extra)); if (o.dazu) o.dazu(s, F);
  const B = o.zeilen.map(([i, t]) => { const x = o.figs[i][1], links = x < W / 2, w = Math.round(t.length * 6.3 + 34), top = H - 6 - 47 * F[i].k, y = Math.max(4, top - 50), bx = links ? Math.min(Math.max(4, x - 18), W - w - 4) : Math.max(4, Math.min(W - w - 4, x - w + 18)); return blase(ctx, s, bx, y, w, t, links, { fx: x }); });
  B.forEach(b => tap(b, () => { B.forEach(x => x.setAttribute('opacity', 0)); b.setAttribute('opacity', 1); }));
  let lauf = 0;
  sbtn(ctx, o.btn || 'Gespräch anhören', b => { b.disabled = true; const my = ++lauf; let i = 0; const nx = () => { if (my !== lauf) return; B.forEach(x => x.setAttribute('opacity', 0)); if (i < B.length) { B[i].an(); const d = 1000 + o.zeilen[i][1].length * 75; i++; ctx.later(nx, REDUCED ? 0 : d); } else { B[B.length - 1].setAttribute('opacity', 1); b.disabled = false; if (o.cap) ctx.cap(o.cap); } }; nx(); });
  return s;
}
/* Wortkarten mit Bild: o.w [[Bildzeichen oder '', französisch, deutsch]] */
function szWoerter(ctx, o) {
  const n = o.w.length, cols = o.cols || (n <= 4 ? n : n <= 6 ? 3 : 4), rows = Math.ceil(n / cols), cw = 404 / cols, ik = o.w.some(w => w[0]), ch = ik ? 86 : 58, H = rows * ch + 12, s = board(ctx, 420, H, o.label);
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: H, fill: '#0c0640' }));
  o.w.forEach(([bild, f, d], i) => { const x = 8 + (i % cols + 0.5) * cw, y = 8 + Math.floor(i / cols) * ch, g = sv('g', {});
    const r = sv('rect', { x: x - cw / 2 + 4, y, width: cw - 8, height: ch - 8, rx: 10, fill: '#f4ecd8', stroke: '#e2d5b6', 'stroke-width': 1.5, filter: 'url(#frsch2)' }); g.append(r);
    if (bild) ikon(g, bild, x, y + 25, 0.95);
    const fs = Math.min(15, (cw - 20) / [...f].reduce((a, c) => a + (/[iljtf' .]/.test(c) ? .3 : /[mw]/i.test(c) ? .8 : .52), 0)), t = tx(g, x, y + (bild ? 58 : ik ? 40 : 24), f, ''); t.setAttribute('style', `font:italic 700 ${fs.toFixed(1)}px var(--f-body);fill:#22305e`);
    const u = tx(g, x, y + (bild ? 72 : ik ? 57 : 41), d, ''); u.setAttribute('style', `font:500 ${Math.min(11.5, (cw - 12) / (d.length * 0.5)).toFixed(1)}px var(--f-body);fill:#5d6780;opacity:0;transition:opacity .4s`);
    s.append(g); tap(g, () => { sag(f); u.style.opacity = 1; r.setAttribute('stroke', '#ff8a4c'); r.setAttribute('stroke-width', 2.4); }, f); });
  return s;
}
/* Konjugationstabelle, wächst Form für Form: o.f [[Pronomen, 'Stamm|Endung', Aufnahme]] */
function szTabelle(ctx, o) {
  const n = o.f.length, half = Math.ceil(n / 2), H = 40 + half * 44, s = board(ctx, 420, H, o.label || ('Tabelle: ' + o.titel));
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: H, fill: '#0c0640' })); tx(s, 210, 22, o.titel, 'dim');
  const Z = o.f.map(([p, v, sp], i) => { const x = i < half ? 108 : 312, y = 60 + (i % half) * 44, g = sv('g', { opacity: 0, style: 'transition:opacity .4s' });
    g.append(sv('rect', { x: x - 98, y: y - 22, width: 196, height: 36, rx: 8, fill: '#f4ecd8', filter: 'url(#frsch2)' })); const a = tx(g, x - 8, y + 2, p, '', 'end'); a.setAttribute('style', 'font:italic 600 17px var(--f-body);fill:#4a5474');
    const b = sv('text', { x: x, y: y + 2, 'text-anchor': 'start', style: 'font:italic 700 17px var(--f-body);fill:#22305e' }), [st, en] = v.split('|'), t1 = sv('tspan', {}); t1.textContent = st; b.append(t1);
    if (en != null) { const t2 = sv('tspan', { style: 'fill:#d2551e' }); t2.textContent = en; b.append(t2); } g.append(b); s.append(g); tap(g, () => sag(sp), sp); return [g, sp]; });
  let i = 0; sbtn(ctx, 'Nächste Form', b => { const [g, sp] = Z[i]; g.setAttribute('opacity', 1); sag(sp); i++; if (i >= n) { b.disabled = true; if (o.cap) ctx.cap(o.cap); } });
  return s;
}
/* Satz umbauen: o.s [[Kacheln vorher, Kacheln nachher ('*' = neu), Aufnahme vorher, Aufnahme nachher, Bildzeile]] */
function szUmbau(ctx, o) {
  const s = board(ctx, 420, 140, o.label); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#0c0640' }));
  const gv = sv('g', {}), gn = sv('g', { style: 'transition:opacity .5s' }), pf = sv('path', { d: 'M210 60v16m-6-6l6 7 6-7', stroke: '#ffc52e', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); s.append(gv, pf, gn);
  const reihe = (g, Wd, y, sp) => { g.textContent = ''; const ws = Wd.map(w => w.replace('*', '').length * 9.6 + 20), tot = ws.reduce((a, b) => a + b + 6, -6), k = Math.min(1, 408 / tot); let x = -tot / 2; const q = sv('g', { transform: `translate(210 ${y}) scale(${k.toFixed(3)})` });
    Wd.forEach((w, i) => { const hot = w[0] === '*', t = w.replace('*', ''); q.append(sv('rect', { x, y: -17, width: ws[i], height: 33, rx: 8, fill: hot ? '#ffd66b' : '#f4ecd8', stroke: hot ? '#e0a520' : '#d8c8a6', 'stroke-width': 1.2, filter: 'url(#frsch2)' })); const e = tx(q, x + ws[i] / 2, 6, t, ''); e.setAttribute('style', 'font:italic 700 16px var(--f-body);fill:#22305e'); x += ws[i] + 6; });
    g.append(q); tap(q, () => sag(sp), sp); };
  let i = 0, um = false; const zeig = () => { const [v, n, a, b] = o.s[i]; reihe(gv, v, 36, a); reihe(gn, n, 104, b); gn.setAttribute('opacity', um ? 1 : 0); gn.style.pointerEvents = um ? 'auto' : 'none'; pf.setAttribute('opacity', um ? 1 : 0.25); };
  const kn = sbtn(ctx, o.btn || 'Umbauen', () => { um = !um; zeig(); sag(o.s[i][um ? 3 : 2]); kn.textContent = um ? 'Zurück' : (o.btn || 'Umbauen'); if (um && o.s[i][4]) ctx.cap(o.s[i][4]); });
  if (o.s.length > 1) sbtn(ctx, 'Anderer Satz', () => { i = (i + 1) % o.s.length; um = false; kn.textContent = o.btn || 'Umbauen'; zeig(); sag(o.s[i][2]); });
  zeig(); return s;
}
/* Uhr: o.z [[Stunde, Minute, Satz]] */
function szUhr(ctx, o) {
  const s = board(ctx, 420, 170, o.label || 'Eine Uhr; der Regler stellt die Zeit, daneben steht die Uhrzeit auf Französisch'); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#0c0640' }));
  s.append(sv('circle', { cx: 100, cy: 85, r: 66, fill: '#fbf6ea', stroke: '#d8c8a6', 'stroke-width': 3, filter: 'url(#frsch)' })); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s.append(sv('path', { d: `M${(100 + 56 * Math.sin(a)).toFixed(1)} ${(85 - 56 * Math.cos(a)).toFixed(1)}L${(100 + 62 * Math.sin(a)).toFixed(1)} ${(85 - 62 * Math.cos(a)).toFixed(1)}`, stroke: '#1a1a2a', 'stroke-width': i % 3 ? 1.5 : 3 })); }
  const hh = sv('path', { d: 'M100 85V50', stroke: '#1a1a2a', 'stroke-width': 5, 'stroke-linecap': 'round' }), mm = sv('path', { d: 'M100 85V32', stroke: '#d83a3a', 'stroke-width': 3, 'stroke-linecap': 'round' }); s.append(hh, mm, sv('circle', { cx: 100, cy: 85, r: 4, fill: '#1a1a2a' }));
  const dz = tx(s, 300, 60, '', ''); dz.setAttribute('style', 'font:700 30px var(--f-display);fill:#eef2fb'); const t = sv('text', { x: 300, y: 104, 'text-anchor': 'middle', style: 'font:italic 700 17px var(--f-body);fill:#ffd98a' }); s.append(t); lautZ(s, 300, 136, 1);
  const hit = sv('rect', { x: 190, y: 30, width: 220, height: 120, fill: 'transparent' }); s.append(hit); let cur = 0; tap(hit, () => sag(o.z[cur][2]), 'Anhören');
  const set = v => { cur = v; const [h, m, satz] = o.z[v]; hh.setAttribute('transform', `rotate(${(h % 12) * 30 + m / 2} 100 85)`); mm.setAttribute('transform', `rotate(${m * 6} 100 85)`); dz.textContent = `${h}:${String(m).padStart(2, '0')}`; t.textContent = satz; t.style.fontSize = Math.min(17, 400 / satz.length) + 'px'; };
  slider(ctx, { label: 'Uhrzeit', min: 0, max: o.z.length - 1, step: 1, value: 0, fmt: v => `${o.z[v][0]}:${String(o.z[v][1]).padStart(2, '0')}`, on: v => { set(v); sag(o.z[v][2]); } }); set(0); return s;
}
/* Zählwerk: o.n [[Zahl, Wort, Rechnung?]] */
function szZahl(ctx, o) {
  const s = board(ctx, 420, 150, o.label || 'Ein Zählwerk zeigt eine Zahl und das französische Zahlwort'); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#0c0640' }), sv('rect', { x: 26, y: 28, width: 130, height: 90, rx: 10, fill: '#f4ecd8', stroke: '#d8c8a6', 'stroke-width': 1.5, filter: 'url(#frsch)' }));
  const z = tx(s, 91, 92, '', ''), w = tx(s, 288, 70, '', ''), r = tx(s, 288, 104, '', 'dim'); let cur = 0;
  const set = v => { cur = v; const [n, wort, rech] = o.n[v], ns = String(n); z.textContent = ns; z.setAttribute('style', `font:700 ${ns.length > 5 ? 28 : ns.length > 3 ? 38 : 52}px var(--f-display);fill:#22305e`); w.textContent = wort; w.setAttribute('style', `font:italic 700 ${Math.min(26, 400 / wort.length).toFixed(1)}px var(--f-body);fill:#ffd98a`); const Z = []; (rech || '').split(' ').forEach(x => { const k = Z.length - 1; if (k >= 0 && (Z[k] + ' ' + x).length <= 30) Z[k] += ' ' + x; else Z.push(x); }); r.replaceChildren(...Z.map((q, k) => sv('tspan', { x: 288, dy: k ? 17 : 0 }, q))); };
  const hit = sv('rect', { x: 170, y: 30, width: 240, height: 90, fill: 'transparent' }); s.append(hit); tap(hit, () => sag(o.n[cur][1]), 'Anhören');
  slider(ctx, { label: 'Zahl', min: 0, max: o.n.length - 1, step: 1, value: o.start || 0, fmt: v => String(o.n[v][0]), on: v => { set(v); sag(o.n[v][1]); } }); set(o.start || 0); return s;
}