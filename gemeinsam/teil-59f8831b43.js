'use strict';/*teil*/
/* Startbild eines Kapitels aus HERO_SZ = { bg, figs: [[wer, x, k]], blase: [x, y, Text, links], cap, label } */
function HERO(host) {
  const o = HERO_SZ, ctx = heroCtx(host), s = board(host, 600, 300, o.label), g = sv('g', { transform: 'scale(1.4286)' }); s.append(g); hg(g, o.bg, 420, 210);
  const F = o.figs.map(([w, x, k = 2]) => figur(g, w, x, 204, k));
  if (o.blase) { const b = sprechblase(g, o.blase[0], o.blase[1], Math.round(o.blase[2].length * 6.3 + 30), o.blase[2], o.blase[3] !== false); b.setAttribute('opacity', 1); b.setAttribute('filter', 'url(#frsch2)'); }
  if (o.dazu) o.dazu(g, F, ctx); host.append(el('div', { class: 'sc-cap', text: o.cap }));
}
CAST.theo = ['#3cc8d8', { top: 'hoodie', hairC: '#3a2414', pants: '#4a4a52', shoe: '#ffc52e' }, 1.04];
/* ================= Ergänzungen ab Klasse 8 (Comicseite auch in Klasse 7) ================= */
Object.assign(IK, {
  coeur: '<path d="M20 34C8 25 4 19 4 13a8 8 0 0 1 16-2a8 8 0 0 1 16 2c0 6-4 12-16 21Z" fill="#e8506a"/><path d="M9 12a4 4 0 0 1 5-3" stroke="#ffc0cc" stroke-width="2" fill="none" stroke-linecap="round"/>',
  fleur: '<path d="M20 22V37" stroke="#4f8a46" stroke-width="2.6"/><path d="M20 31c-6 0-8-4-8-6c4 0 8 2 8 6Z" fill="#5fa84a"/><circle cx="20" cy="8" r="5" fill="#ff8fb0"/><circle cx="12.5" cy="13.5" r="5" fill="#ff8fb0"/><circle cx="27.5" cy="13.5" r="5" fill="#ff8fb0"/><circle cx="15.5" cy="21.5" r="5" fill="#ff8fb0"/><circle cx="24.5" cy="21.5" r="5" fill="#ff8fb0"/><circle cx="20" cy="15" r="4.2" fill="#ffc52e"/>',
  micro: '<rect x="15" y="4" width="10" height="18" rx="5" fill="#cfd6e0"/><path d="M10 16a10 10 0 0 0 20 0M20 26v8M13 35h14" stroke="#eef2fb" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M15 10h10M15 14h10" stroke="#8a94a8" stroke-width="1.2"/>',
  etoile: '<path d="M20 4l4.7 10.3 11.3 1.2-8.4 7.6 2.4 11.1L20 28.5 10 34.2l2.4-11.1L4 15.5l11.3-1.2Z" fill="#ffc52e"/>',
  medicament: '<rect x="6" y="14" width="28" height="12" rx="6" fill="#f4f6fb"/><path d="M20 14h8a6 6 0 0 1 0 12h-8Z" fill="#e8506a"/>',
  epee: '<path d="M30 4l4 2-17 21-4-3Z" fill="#cfd6e0"/><path d="M9 22l9 7" stroke="#c8a85a" stroke-width="3.4" stroke-linecap="round"/><path d="M12 27l-6 8" stroke="#8a5a3a" stroke-width="3.6" stroke-linecap="round"/>',
  bouclier: '<path d="M6 6h28v12c0 10-8 16-14 19C14 34 6 28 6 18Z" fill="#3a5fd8"/><path d="M9 22l11-9 11 9" stroke="#ffc52e" stroke-width="4" fill="none" stroke-linejoin="round"/>',
  couronne: '<path d="M6 30L4 12l9 8 7-12 7 12 9-8-2 18Z" fill="#ffc52e"/><rect x="6" y="28" width="28" height="5" rx="1.5" fill="#e0a520"/><circle cx="20" cy="22" r="2.2" fill="#e8506a"/>',
  urne: '<rect x="6" y="16" width="28" height="20" rx="2" fill="#5aa2ff"/><rect x="13" y="14" width="14" height="3" fill="#1a2a4a"/><path d="M15 15L18 3h9l-3 12Z" fill="#f4f6fb"/><path d="M19.5 7h5M18.8 10h5" stroke="#9aa7c7" stroke-width="1.2"/>',
  manette: '<path d="M10 12h20c5 0 8 6 8 14c0 4-2 6-4 6c-3 0-4-4-7-6H13c-3 2-4 6-7 6c-2 0-4-2-4-6c0-8 3-14 8-14Z" fill="#a58bff"/><path d="M12 17v8M8 21h8" stroke="#eef2fb" stroke-width="2.4"/><circle cx="27" cy="18" r="2" fill="#ffc52e"/><circle cx="31" cy="23" r="2" fill="#5fd17a"/>',
  erable: '<path d="M20 3l3 7 5-3-1 8 8-1-5 7 5 3-9 3 1 5-7-3-7 3 1-5-9-3 5-3-5-7 8 1-1-8 5 3Z" fill="#d83a3a"/><path d="M20 27v10" stroke="#8a2a22" stroke-width="2" stroke-linecap="round"/>',
  chateau: '<path d="M4 36V14h4v4h4v-4h4v8h8v-8h4v4h4v-4h4v22Z" fill="#b8b0a2"/><path d="M16 36V28a4 4 0 0 1 8 0v8Z" fill="#3a2a22"/><path d="M20 14V4l7 3-7 3" fill="#d83a3a"/><path d="M20 14V4" stroke="#5a3a22" stroke-width="1.2"/>',
  bateau: '<path d="M4 26h32l-5 8H9Z" fill="#8a5a3a"/><path d="M19 25V5" stroke="#5a3a22" stroke-width="2"/><path d="M21 6l11 16H21Z" fill="#f4f6fb"/><path d="M17 9L8 22h9Z" fill="#d83a3a"/>',
  journal: '<rect x="6" y="7" width="28" height="27" rx="2" fill="#f4f6fb"/><rect x="9" y="10" width="22" height="5" fill="#1a2a4a"/><rect x="9" y="18" width="10" height="8" fill="#9cc8ee"/><path d="M21 19h10M21 22h10M21 25h10M9 29h22" stroke="#8a94a8" stroke-width="1.4"/>'
});
let PLN = 0;
/* Comicseite (planche de BD): o.p [[Hintergrund, [[wer, x im Bild, k, extra]], Text, deutsch, Versatz?]]; antippen = vorlesen */
function szPlanche(ctx, o) {
  const n = o.p.length, W = 420, H = o.h || 196, pw = (W - 8 - (n - 1) * 6) / n, s = board(ctx, W, H, o.label);
  s.append(sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#f4efe2' }));
  const RAH = [], mark = i => RAH.forEach((r, j) => { r.setAttribute('stroke', j === i ? '#ff8a4c' : '#1a1a2a'); r.setAttribute('stroke-width', j === i ? 3.6 : 2.2); });
  o.p.forEach(([bg, figs, t, d, off], i) => {
    const x0 = 4 + i * (pw + 6), id = 'frpl' + (PLN++), cp = sv('clipPath', { id }); cp.append(sv('rect', { x: x0, y: 4, width: pw, height: H - 8, rx: 5 })); s.append(cp, sv('rect', { x: x0, y: 4, width: pw, height: H - 8, rx: 5, fill: '#fffdf5', filter: 'url(#frsch)' }));
    const g = sv('g', { 'clip-path': `url(#${id})` }), k = (H - 8) / 200, b = sv('g', { transform: `translate(${(x0 - (off == null ? [30, 150, 250][i % 3] : off) * k).toFixed(1)} 4) scale(${k.toFixed(3)})` }); hg(b, bg, 420, 200); g.append(b);
    (figs || []).forEach(f => { if (typeof f === 'function') f(g, x0, H - 9); else figur(g, f[0], x0 + f[1], H - 9, f[2] || 1.7, f[3]); });
    const max = Math.floor((pw - 14) / 5.1), ls = ['']; t.split(' ').forEach(w => { const z = (ls[ls.length - 1] + ' ' + w).trim(); if (z.length > max && ls[ls.length - 1]) ls.push(w); else ls[ls.length - 1] = z; });
    g.append(sv('rect', { x: x0 + 4, y: 8, width: pw - 8, height: ls.length * 11.5 + 9, rx: 5, fill: '#fffdf5', stroke: '#1a1a2a', 'stroke-width': 1.2 }));
    ls.forEach((l, j) => { const e = tx(g, x0 + pw / 2, 20.5 + j * 11.5, l, ''); e.setAttribute('style', 'font:italic 700 9.6px var(--f-body);fill:#1a1a2a'); });
    const r = sv('rect', { x: x0, y: 4, width: pw, height: H - 8, rx: 5, fill: 'transparent', stroke: '#1a1a2a', 'stroke-width': 2.2 }); s.append(g, r); RAH.push(r);
    tap(r, () => { mark(i); sag(t); ctx.cap(d); }, t);
  });
  let lauf = 0; sbtn(ctx, o.btn || 'Vorlesen', b => { b.disabled = true; const my = ++lauf; let i = 0; const nx = () => { if (my !== lauf) return; if (i < n) { mark(i); sag(o.p[i][2]); ctx.cap(o.p[i][3]); const dd = 1200 + o.p[i][2].length * 80; i++; ctx.later(nx, REDUCED ? 0 : dd); } else b.disabled = false; }; nx(); });
  return s;
}
/* Bruchteile als Kreis: o.b [[Zähler, Nenner, Wort, deutsch]] */
function szBruch(ctx, o) {
  const s = board(ctx, 420, 170, o.label || 'Ein Kreis, von dem ein Teil gefärbt ist; daneben der Bruch als Zahl und auf Französisch'); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#0c0640' }));
  const cx = 96, cy = 85, r = 64; s.append(sv('circle', { cx, cy, r, fill: '#f4ecd8', stroke: '#d8c8a6', 'stroke-width': 2, filter: 'url(#frsch)' }));
  const seg = sv('path', { fill: '#ff8a4c' }), sp = sv('path', { stroke: '#b9a988', 'stroke-width': 1.4, fill: 'none' }); s.append(seg, sp);
  const tz = tx(s, 226, 66, '', ''), tn = tx(s, 226, 106, '', ''); [tz, tn].forEach(e => e.setAttribute('style', 'font:700 30px var(--f-display);fill:#eef2fb')); s.append(sv('path', { d: 'M206 76h40', stroke: '#eef2fb', 'stroke-width': 2.6, 'stroke-linecap': 'round' }));
  const w = sv('text', { x: 334, y: 80, 'text-anchor': 'middle' }); s.append(w); const u = tx(s, 334, 104, '', 'dim sm'); lautZ(s, 334, 132, 1);
  let cur = 0; const hit = sv('rect', { x: 190, y: 26, width: 226, height: 124, fill: 'transparent' }); s.append(hit); tap(hit, () => sag(o.b[cur][2]), 'Anhören');
  const set = v => { cur = v; const [z, n, wort, de] = o.b[v], a = 2 * Math.PI * z / n;
    seg.setAttribute('d', z >= n ? `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx - 0.1} ${cy - r}Z` : `M${cx} ${cy}V${cy - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${(cx + r * Math.sin(a)).toFixed(1)} ${(cy - r * Math.cos(a)).toFixed(1)}Z`);
    let d = ''; for (let i = 0; i < n; i++) { const b = 2 * Math.PI * i / n; d += `M${cx} ${cy}L${(cx + r * Math.sin(b)).toFixed(1)} ${(cy - r * Math.cos(b)).toFixed(1)}`; } sp.setAttribute('d', d);
    tz.textContent = z; tn.textContent = n; w.textContent = wort; w.setAttribute('style', `font:italic 700 ${Math.min(21, 300 / wort.length).toFixed(1)}px var(--f-body);fill:#ffd98a`); u.textContent = de || ''; };
  slider(ctx, { label: 'Bruchteil', min: 0, max: o.b.length - 1, step: 1, value: 0, fmt: v => o.b[v][2], on: v => { set(v); sag(o.b[v][2]); } }); set(0); return s;
}
/* Balkendiagramm zum Beschreiben: o.d [[Beschriftung, Wert, Satz, deutsch]], o.titel, o.max, o.teil (Schritt der Hilfslinien) */
function szBalken(ctx, o) {
  const n = o.d.length, W = 420, H = 190, s = board(ctx, W, H, o.label), max = o.max || Math.max(...o.d.map(d => d[1])), step = 350 / n, bw = Math.min(64, step - 18), B = 150, FA = ['#5aa2ff', '#ff8a4c', '#5fd17a', '#a58bff', '#ff6f9f', '#ffc52e'];
  s.append(sv('rect', { x: 0, y: 0, width: W, height: H, fill: '#0c0640' })); tx(s, 226, 17, o.titel || '', 'dim sm');
  for (let v = 0; v <= max; v += (o.teil || max / 2)) { const y = B - v / max * 112; s.append(sv('path', { d: `M46 ${y.toFixed(1)}H408`, stroke: '#3f44a0', 'stroke-width': 1 })); tx(s, 40, y + 4, String(v), 'dim sm', 'end'); }
  s.append(sv('path', { d: `M46 30V${B}H408`, stroke: '#9aa7c7', 'stroke-width': 1.6, fill: 'none' }));
  const RR = o.d.map(([lab, v, satz, de], i) => { const x = 52 + i * step + (step - bw) / 2, h = v / max * 112, g = sv('g', {}), r = sv('rect', { x, y: B - h, width: bw, height: h, rx: 4, fill: FA[i % 6], stroke: 'transparent', 'stroke-width': 2.4, filter: 'url(#frsch2)' });
    g.append(sv('rect', { x: x - 8, y: 26, width: bw + 16, height: 160, fill: 'transparent' }), r); const tv = tx(g, x + bw / 2, B - h - 6, String(v), ''); tv.setAttribute('style', 'font:700 13px var(--f-display);fill:#eef2fb');
    const tl = tx(g, x + bw / 2, B + 17, lab, ''); tl.setAttribute('style', `font:italic 700 ${Math.min(12.5, (step - 6) / (lab.length * 0.54)).toFixed(1)}px var(--f-body);fill:#ffd98a`); s.append(g);
    tap(g, () => { RR.forEach(q => q.setAttribute('stroke', 'transparent')); r.setAttribute('stroke', '#ffc52e'); sag(satz); ctx.cap(satz + ' – ' + de); }, lab); return r; });
  return s;
}
/* Vorvergangenheit: erst das spätere Ereignis (passé composé), dann das, was davor schon geschehen war (plus-que-parfait): o.s [[später, früher, deutsch]] */
function szVorher(ctx, o) {
  const s = board(ctx, 420, 160, o.label || 'Zeitstrahl mit einem Ereignis in der Vergangenheit und einem zweiten, das noch davor liegt'); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }), sv('path', { d: 'M16 84H404m-8-6l8 6-8 6M372 77v14', stroke: '#9aa7c7', 'stroke-width': 2, fill: 'none' }));
  tx(s, 372, 72, 'maintenant', 'dim sm'); tx(s, 210, 17, o.titel || 'Orange: was geschah · Blau: was davor schon geschehen war', 'dim sm');
  const p1 = sv('circle', { cx: 100, cy: 84, r: 0, fill: '#5aa2ff' }), p2 = sv('circle', { cx: 262, cy: 84, r: 0, fill: '#ff8a4c' }), bog = sv('path', { d: 'M254 72C224 44 140 44 108 72m0 0l1-11m-1 11l11-1', stroke: '#ffc52e', 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }); s.append(bog, p1, p2);
  const av = tx(s, 181, 44, 'avant', ''); av.setAttribute('style', 'font:italic 700 13px var(--f-body);fill:#ffc52e;opacity:0');
  const t2 = tx(s, 262, 118, '', ''), t1 = tx(s, 100, 144, '', ''); t2.setAttribute('style', 'font:italic 700 13px var(--f-body);fill:#ffb080'); t1.setAttribute('style', 'font:italic 700 13px var(--f-body);fill:#9cc4ff');
  const mitte = (t, x) => Math.max(t.length * 3.25 + 6, Math.min(414 - t.length * 3.25, x));
  let i = 0, st = 0; const zeig = () => { const [sp, fr0] = o.s[i]; t2.textContent = st > 0 ? sp : ''; t1.textContent = st > 1 ? fr0 : ''; t2.setAttribute('x', mitte(sp, 262)); t1.setAttribute('x', mitte(fr0, 100)); if (st < 1) p2.setAttribute('r', 0); if (st < 2) { p1.setAttribute('r', 0); bog.setAttribute('opacity', 0); av.style.opacity = 0; } };
  const kn = sbtn(ctx, 'Weiter', () => { st = (st + 1) % 3; if (st === 0) i = (i + 1) % o.s.length; zeig();
    if (st === 1) { sag(o.s[i][0]); play(ctx, 0.3, k => p2.setAttribute('r', (11 * k).toFixed(1))); }
    if (st === 2) { sag(o.s[i][1]); play(ctx, 0.3, k => p1.setAttribute('r', (11 * k).toFixed(1))); bog.setAttribute('opacity', 1); av.style.opacity = 1; ctx.cap(o.s[i][2]); }
    kn.textContent = st === 2 ? 'Nächstes Beispiel' : 'Weiter'; });
  tap(t2, () => sag(o.s[i][0]), 'Anhören'); tap(t1, () => sag(o.s[i][1]), 'Anhören'); zeig(); return s;
}
/* Ritter: Figur aus dem Baukasten mit Helm, Waffenrock und Schild */
CAST.chev = ['#aab2c0', { top: 'lang', hairC: '#3a2414', pants: '#7c8698', shoe: '#4a4f5a', tilt: 0 }, 1.08];
function ritter(s, x, y, k = 2, farbe = '#3a5fd8') {
  const g = figur(s, 'chev', x, y, k, { tilt: 0 });
  const U = g.f.um, G = g.f.firstChild; G.append(sv('path', { d: U('M-7.45 -82.13Q0.00 -79.15 7.45 -82.13L9.57 -48.09Q0.00 -45.53 -9.57 -48.09Z'), fill: farbe }), sv('path', { d: U('M-5.53 -61.70L0.00 -66.81L5.53 -61.70'), stroke: '#ffc52e', 'stroke-width': 2.34, fill: 'none', 'stroke-linejoin': 'round' }), sv('path', { d: U('M-9.79 -57.87L9.79 -57.87L9.79 -55.11L-9.79 -55.11Z'), fill: '#5a3a22' }));
  g.f.kopf.append(
    sv('path', { d: 'M-9.06 -87.43C-9.85 -99.25 -5.52 -103.98 0.00 -103.98C5.52 -103.98 9.85 -99.25 9.06 -87.43L6.90 -88.22C7.29 -93.34 5.12 -95.51 0.00 -95.51C-5.12 -95.51 -7.29 -93.34 -6.90 -88.22Z', fill: '#c8ccd6' }), sv('path', { d: 'M-0.99 -95.71L0.99 -95.71L0.99 -89.21L-0.99 -89.21Z', fill: '#aab0bc' }), sv('path', { d: 'M-8.87 -90.98C-9.26 -97.68 -7.09 -102.41 -2.76 -103.59C-5.52 -100.04 -6.70 -96.10 -6.90 -91.37Z', fill: '#eef2fb', opacity: 0.6 }));
  const sch = sv('g', { transform: 'translate(-.1 -1.2)' }); g.f.append(sch); sch.append(sv('path', { d: 'M-12.4 -33h7.4v5.4c0 3-2.2 5-3.7 6.2c-1.5-1.2-3.7-3.2-3.7-6.2Z', fill: '#d83a3a' }), sv('path', { d: 'M-12.4 -30.6h7.4', stroke: '#ffc52e', 'stroke-width': 1.3 }));
  return g;
}
/* Burg (château fort) für hg('chateau') und szPunkte */
function chateauMal(s, W = 420, H = 200) {
  const B = H - 40, g = sv('g', { transform: `translate(0 ${B - 160})` }), R = (x, y, w, h, f, o = {}) => { const e = sv('rect', Object.assign({ x, y, width: w, height: h, fill: f }, o)); g.append(e); return e; }, P = (d, f, o = {}) => { const e = sv('path', Object.assign({ d, fill: f }, o)); g.append(e); return e; };
  papInit(); g.setAttribute('filter', 'url(#frsch)'); s.append(sv('rect', { x: 0, y: 0, width: W, height: H, fill: papGlow('#f4fbff', '#cfe8fa', '#9ccbee') }), g);
  P('M0 150C60 118 120 132 170 124S330 110 420 132V164H0Z', '#8fbf78'); R(0, 150, W, 60, '#6aa85a');
  const zin = (x0, x1, y, c) => { for (let x = x0; x < x1 - 4; x += 14) R(x, y - 7, 8, 8, c); };
  R(250, 34, 60, 60, '#bdb4a2'); zin(250, 312, 34, '#bdb4a2'); R(250, 34, 14, 60, '#060a24', { opacity: 0.1 }); [[266, 48], [286, 48], [276, 68]].forEach(([x, y]) => P(`M${x} ${y + 12}v-8a3 3 0 0 1 6 0v8Z`, '#3a2a22'));
  P('M280 27V4', 'none', { stroke: '#5a3a22', 'stroke-width': 1.6 }); P('M281 5l18 5-18 6Z', '#d83a3a');
  R(170, 84, 220, 74, '#c9c0ae'); zin(172, 390, 84, '#c9c0ae'); for (let i = 0; i < 9; i++) P(`M${178 + i * 24} ${100 + (i % 2) * 22}h14`, 'none', { stroke: '#a89f8c', 'stroke-width': 1.2 });
  [150, 374].forEach(x => { R(x, 56, 36, 102, '#d6cebc'); R(x + 24, 56, 12, 102, '#060a24', { opacity: 0.12 }); P(`M${x - 5} 57L${x + 18} 20L${x + 41} 57Z`, '#5a6a8a'); P(`M${x + 18} 20L${x + 41} 57H${x + 26}Z`, '#060a24', { opacity: 0.16 }); P(`M${x + 15} 96v-12a3 3 0 0 1 6 0v12Z`, '#3a2a22'); P(`M${x + 15} 132v-10a3 3 0 0 1 6 0v10Z`, '#3a2a22'); });
  R(256, 92, 48, 66, '#d6cebc'); zin(256, 306, 92, '#d6cebc'); P('M267 158V128a13 13 0 0 1 26 0V158Z', '#3a2a22'); P('M270 158V130a10 10 0 0 1 20 0', 'none', { stroke: '#6a4a32', 'stroke-width': 1.4 });
  P('M120 158H420V176H120C104 176 104 158 120 158Z', '#3a8ac0'); P('M130 164c20-4 30 4 50 0s30 4 50 0M330 168c20-4 30 4 50 0', 'none', { stroke: '#7fc0e8', 'stroke-width': 1.6, opacity: 0.8 });
  P('M267 157H293L299 178H261Z', '#8a6a42'); P('M264 168h32M266 162h28M262 174h36', 'none', { stroke: '#6a4e2e', 'stroke-width': 1 }); P('M268 130L262 177M292 130L298 177', 'none', { stroke: '#4a4f5a', 'stroke-width': 1.2 });
  R(0, 176, W, 40, '#5a9a4e'); P('M0 176H120C108 172 108 160 120 158H0Z', '#6aa85a'); baumZ(g, 40, 168, 0.8); baumZ(g, 96, 160, 0.6);
}
/* Schullaufbahn in Frankreich als Treppe (für szPunkte) */
function ecoleMal(s) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#0c0640' }));
  const K = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e', '2de', '1re', 'Tle'], F = i => i < 5 ? '#5fd17a' : i < 9 ? '#5aa2ff' : '#a58bff';
  K.forEach((k, i) => { const x = 24 + i * 31.6, y = 140 - i * 9.6; s.append(sv('rect', { x, y, width: 29.6, height: 166 - y, rx: 3, fill: F(i) }), sv('rect', { x: x + 22, y, width: 7.6, height: 166 - y, fill: '#060a24', opacity: 0.12 }));
    const t = tx(s, x + 14.8, y + 13, k, ''); t.setAttribute('style', 'font:700 10.5px var(--f-display);fill:#0c0640'); const a = tx(s, x + 14.8, 179, String(6 + i), ''); a.setAttribute('style', 'font:600 10px var(--f-body);fill:#9aa7c7'); const d = tx(s, x + 14.8, 194, String(i + 1), ''); d.setAttribute('style', 'font:700 10px var(--f-body);fill:#eef2fb'); });
  const l1 = tx(s, 12, 179, 'ans', '', 'middle'), l2 = tx(s, 12, 194, 'Kl.', '', 'middle'); l1.setAttribute('style', 'font:italic 600 9px var(--f-body);fill:#9aa7c7'); l2.setAttribute('style', 'font:600 9px var(--f-body);fill:#eef2fb');
  [[8, '#ffc52e'], [11, '#ffc52e']].forEach(([i, c]) => { const g = sv('g', { transform: `translate(${24 + i * 31.6 + 14.8 - 12} ${140 - i * 9.6 - 27}) scale(.6)` }); g.innerHTML = IK.etoile; s.append(g); });
}
/* Québec (eigene, stark vereinfachte Karte des Südens der Provinz) */
const QK = (lon, lat) => [+((lon + 80.6) * 20 + 4).toFixed(1), +((51.3 - lat) * 29.9).toFixed(1)];
function quebecMal(s) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#3d5360' }));
  const pts = l => l.map((p, i) => (i ? 'L' : 'M') + QK(p[0], p[1]).join(' ')).join('');
  s.append(sv('path', { d: pts([[-79.5, 51.6], [-79.5, 47.6], [-78.7, 46.3], [-77.1, 45.8], [-75.7, 45.45], [-74.6, 45.6], [-74.4, 45.2], [-74.7, 45], [-71.5, 45], [-70.8, 45.4], [-70.3, 46.2], [-70, 46.7], [-69.2, 47.45], [-68.3, 47.35], [-67.6, 47.95], [-66.6, 48], [-60, 48], [-59.6, 51.6]]) + 'Z', fill: '#3f7a52', stroke: '#eef2fb', 'stroke-width': 1.1 }));
  s.append(sv('path', { d: pts([[-71.2, 46.82], [-70.5, 47.45], [-69.7, 48.15], [-68.2, 49.15], [-67, 49.8], [-66.4, 50.2], [-64.5, 50.28], [-62, 50.25], [-59.5, 50.3], [-59.5, 47], [-60.6, 46.9], [-61.5, 45.9], [-62.5, 45.65], [-63.8, 45.9], [-64.5, 46.2], [-64.8, 46.6], [-65, 47.1], [-64.5, 47.9], [-65.6, 47.65], [-66.4, 48], [-65.5, 48.1], [-64.3, 48.4], [-64.2, 48.85], [-65.3, 49.25], [-66.3, 49.2], [-67.5, 48.85], [-68.5, 48.45], [-69.5, 47.85], [-70.3, 47.2], [-71.1, 46.75]]) + 'Z', fill: '#16335a' }));
  s.append(sv('path', { d: pts([[-64.5, 49.85], [-63, 49.75], [-61.7, 49.1], [-62.5, 49.15], [-63.6, 49.35], [-64.4, 49.7]]) + 'Z', fill: '#3f7a52' }), sv('path', { d: pts([[-64.4, 46.62], [-63.2, 46.5], [-62, 46.45], [-62.2, 46.22], [-63.4, 46.15], [-64.3, 46.4]]) + 'Z', fill: '#3d5360' }));
  s.append(sv('path', { d: pts([[-76.3, 44.3], [-75, 44.95], [-74, 45.3], [-73.6, 45.5], [-72.9, 46.1], [-72.5, 46.35], [-71.6, 46.7], [-71.2, 46.82]]), fill: 'none', stroke: '#16335a', 'stroke-width': 3.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), sv('path', { d: pts([[-79.5, 47.6], [-78.7, 46.3], [-77.1, 45.8], [-75.7, 45.45], [-74.6, 45.6], [-73.9, 45.45]]), fill: 'none', stroke: '#7fc0e8', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }));
  const T = (lon, lat, t, c = '#cfe6f6', gr = 10) => { const [x, y] = QK(lon, lat), e = tx(s, x, y, t, ''); e.setAttribute('style', `font:italic 600 ${gr}px var(--f-body);fill:${c}`); };
  T(-74.6, 49.4, 'LE QUÉBEC', '#d6f0dc', 15); T(-78.1, 44.95, 'Ontario', '#aab7c4'); T(-71.6, 44.72, 'États-Unis', '#aab7c4'); T(-66.4, 46.6, 'Nouveau-Brunswick', '#aab7c4', 8.5); T(-62.2, 48.2, 'golfe du Saint-Laurent', '#9cc4ff', 9);
}
/* ================= Ergänzungen ab Klasse 9 ================= */
/* Schloss Versailles (eigene, vereinfachte Ansicht) für hg('palais') und szPunkte */
function palaisMal(s, W = 420, H = 200) {
  const B = H - 40, g = sv('g', { transform: `translate(0 ${B - 160})` }), R = (x, y, w, h, f, o = {}) => { const e = sv('rect', Object.assign({ x, y, width: w, height: h, fill: f }, o)); g.append(e); return e; }, P = (d, f, o = {}) => { const e = sv('path', Object.assign({ d, fill: f }, o)); g.append(e); return e; };
  papInit(); g.setAttribute('filter', 'url(#frsch)'); s.append(sv('rect', { x: 0, y: 0, width: W, height: H, fill: papGlow('#f4fbff', '#cfe8fa', '#9ccbee') }), g);
  const fen = (x, y, h = 20) => P(`M${x} ${y + h}v${-h + 4}a4 4 0 0 1 8 0v${h - 4}Z`, '#5a7aa8');
  [[24, 150, 76], [246, 150, 76]].forEach(([x, w, y]) => { R(x, y, w, 160 - y, '#e6d8b8'); P(`M${x - 3} ${y}h${w + 6}l-8 -16h${-w + 10}Z`, '#5a6a8a'); P(`M${x + 2} ${y - 16}h${w - 4}`, 'none', { stroke: '#e0b030', 'stroke-width': 2 }); for (let i = 0; i < 7; i++) { fen(x + 9 + i * 20, y + 10); fen(x + 9 + i * 20, y + 44); } R(x, y + 38, w, 3, '#cdbd98'); });
  R(170, 56, 80, 104, '#efe2c4'); P('M165 56h90l-12 -22h-66Z', '#5a6a8a'); P('M179 34h62', 'none', { stroke: '#e0b030', 'stroke-width': 2.4 }); R(170, 100, 80, 3, '#cdbd98'); R(170, 56, 80, 4, '#cdbd98');
  for (let i = 0; i < 3; i++) { fen(184 + i * 22, 66, 26); fen(184 + i * 22, 112, 30); } P('M206 34v-14', 'none', { stroke: '#8a6a42', 'stroke-width': 1.4 }); P('M207 21l14 4-14 4Z', '#3a5fd8');
  [[176], [240]].forEach(([x]) => R(x, 104, 4, 56, '#f8f0dc'));
  R(0, 160, W, 60, '#d8ccb0'); for (let i = 0; i < 28; i++) { R(8 + i * 15, 146, 2, 20, '#3a3a42'); P(`M${6.5 + i * 15} 147l2.5 -6 2.5 6Z`, '#e0b030'); } R(0, 152, W, 2, '#3a3a42'); R(0, 162, W, 2, '#3a3a42'); R(190, 138, 40, 28, '#d8ccb0'); P('M186 166V140a24 10 0 0 1 48 0V166', 'none', { stroke: '#e0b030', 'stroke-width': 3 });
  [[0, 150], [270, 150]].forEach(([x, w]) => { R(x, 172, w, 40, '#5a9a4e'); P(`M${x + 14} 186q14 -12 28 0t28 0t28 0t28 0`, 'none', { stroke: '#8fc47a', 'stroke-width': 3 }); });
  g.append(sv('ellipse', { cx: 210, cy: 188, rx: 44, ry: 10, fill: '#5ab0e8', stroke: '#eef2fb', 'stroke-width': 2 })); P('M210 186V168M210 170q-10 2 -12 12M210 170q10 2 12 12', 'none', { stroke: '#cfe6f6', 'stroke-width': 2, 'stroke-linecap': 'round' });
}
/* König (Ludwig XIV. nachempfunden, eigene Figur): Krone, roter Mantel, Spitzenkragen */
CAST.roiB = ['#3a4fb8', { top: 'lang', hair: 'lang', hairC: '#2a1a12', pants: '#e6dcc0', shoe: '#8a2a22', tilt: 0 }, 1.1];
function roi(s, x, y, k = 2) {
  const g = figur(s, 'roiB', x, y, k, { tilt: 0 });
  const U = g.f.um, G = g.f.firstChild; G.prepend(sv('path', { d: U('M-10.21 -78C-17.02 -59.57 -20.00 -29.79 -21.28 -5.32L21.28 -5.32C20.00 -29.79 17.02 -59.57 10.21 -78Z'), fill: '#b8302a' }), sv('path', { d: U('M-21.28 -5.53L21.28 -5.53L21.70 0.00L-21.70 0.00Z'), fill: '#f4f6fb' }));
  g.f.kopf.append(sv('path', { d: 'M-7.29 -96.89L-7.88 -105.95L-4.53 -101.62L-2.17 -107.53L0.00 -102.60L2.17 -107.53L4.53 -101.62L7.88 -105.95L7.29 -96.89Q0.00 -99.06 -7.29 -96.89Z', fill: '#ffc52e' })); G.append(sv('path', { d: U('M-6.81 -82.13Q0.00 -78.72 6.81 -82.13L5.53 -75.74Q0.00 -73.40 -5.53 -75.74Z'), fill: '#f4f6fb' }), sv('path', { d: U('M0.00 -72.34L0.00 -55.32'), stroke: '#ffc52e', 'stroke-width': 1.91, 'stroke-dasharray': '1.91 3.19' }));
  return g;
}
/* Schweiz (eigene, stark vereinfachte Karte mit den vier Sprachgebieten) */
const SK = (lon, lat) => [+((lon - 5.75) * 62 + 50).toFixed(1), +((47.9 - lat) * 90 + 6).toFixed(1)];
function suisseMal(s) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#3d5360' }));
  const pts = l => l.map((p, i) => (i ? 'L' : 'M') + SK(p[0], p[1]).join(' ')).join('') + 'Z';
  const U = pts([[5.96, 46.13], [6.12, 46.3], [6.07, 46.42], [6.13, 46.56], [6.44, 46.77], [6.46, 46.93], [6.95, 47.25], [6.9, 47.4], [7.15, 47.5], [7.59, 47.59], [8.2, 47.62], [8.45, 47.6], [8.57, 47.8], [8.72, 47.7], [8.9, 47.65], [9.26, 47.66], [9.56, 47.5], [9.63, 47.37], [9.48, 47.18], [9.52, 47.06], [9.88, 47.02], [10.12, 46.85], [10.47, 46.86], [10.45, 46.54], [10.13, 46.6], [10.05, 46.23], [9.72, 46.29], [9.28, 46.5], [9.25, 46.23], [9.03, 46.05], [9, 45.83], [8.9, 45.83], [8.78, 46.1], [8.45, 46.25], [8.44, 46.46], [8.1, 46.15], [7.85, 45.92], [7.55, 45.99], [7.05, 45.93], [6.87, 46.05], [6.86, 46.28], [6.8, 46.43], [6.5, 46.45], [6.25, 46.3], [6.3, 46.25], [6.13, 46.14]]);
  const cp = sv('clipPath', { id: 'frpl' + (PLN++) }); cp.append(sv('path', { d: U })); s.append(cp); const g = sv('g', { 'clip-path': `url(#${cp.id})` }); s.append(g);
  g.append(sv('path', { d: U, fill: '#5f8f6a' }), sv('path', { d: pts([[5.8, 45.7], [7.75, 45.7], [7.6, 46.3], [7.3, 46.4], [7.15, 46.8], [7.1, 47.15], [7.25, 47.45], [7.1, 47.8], [5.8, 47.8]]), fill: '#5aa2ff' }), sv('path', { d: pts([[8.44, 46.52], [9.1, 46.5], [9.35, 46.2], [9.1, 45.7], [8.4, 45.7]]), fill: '#ff8a4c' }), sv('ellipse', { cx: SK(9.05, 46.74)[0], cy: SK(9.05, 46.74)[1], rx: 17, ry: 9, fill: '#a58bff' }), sv('ellipse', { cx: SK(10.12, 46.7)[0], cy: SK(10.12, 46.7)[1], rx: 19, ry: 19, fill: '#a58bff' }));
  g.append(sv('path', { d: pts([[6.15, 46.2], [6.3, 46.38], [6.63, 46.51], [6.92, 46.4], [6.85, 46.37], [6.5, 46.4], [6.25, 46.28]]), fill: '#16335a' }), sv('path', { d: pts([[9.0, 47.66], [9.3, 47.62], [9.6, 47.5], [9.4, 47.5], [9.1, 47.58]]), fill: '#16335a' }));
  [[7.75, 46.02, 1.1], [8.0, 46.55, 1], [9.0, 46.6, 0.8], [9.9, 46.4, 0.9]].forEach(([lo, la, k]) => { const [x, y] = SK(lo, la); g.append(sv('path', { d: `M${x - 9 * k} ${y + 5 * k}l${6 * k} ${-11 * k} ${4 * k} ${6 * k} ${3 * k} ${-4 * k} ${6 * k} ${9 * k}Z`, fill: '#d8d4cc', stroke: '#f4f6fb', 'stroke-width': 0.8 })); });
  s.append(sv('path', { d: U, fill: 'none', stroke: '#eef2fb', 'stroke-width': 1.3, 'stroke-linejoin': 'round' }));
  const T = (x, y, t, c = '#aab7c4', gr = 10, a = 'middle') => { const e = tx(s, x, y, t, '', a); e.setAttribute('style', `font:italic 600 ${gr}px var(--f-body);fill:${c}`); };
  T(28, 110, 'France'); T(300, 14, 'Allemagne'); T(206, 192, 'Italie'); T(360, 70, 'Autriche');
  [['#5aa2ff', 'français'], ['#5f8f6a', 'allemand'], ['#ff8a4c', 'italien'], ['#a58bff', 'romanche']].forEach(([c, t], i) => { s.append(sv('rect', { x: 346, y: 118 + i * 17, width: 11, height: 11, rx: 2, fill: c })); T(362, 128 + i * 17, t, '#eef2fb', 10.5, 'start'); });
}