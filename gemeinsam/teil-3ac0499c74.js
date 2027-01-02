'use strict';/*teil*/

/* ===================== Englisch Oberstufe (11–13): gemeinsame Bildhelfer (15.12.2026) =====================
   Alles selbst gezeichnet. Maße wie in den Szenen 5–10: Breite 420, Füße der Figuren bei y = 0. */
const OB = {
  mv(f, x, y, k = 1, sx = 1) { f.setAttribute('transform', `translate(${x} ${y}) scale(${k * sx} ${k})`); },
  cl: (a, b, v) => Math.max(a, Math.min(b, v)),
  /* Weltkarte (Plattkarte) aus EA.LAND; Rückgabe: P(lon, lat) -> [x, y] */
  world(s, g, x, y, w, h, o = {}) {
    const la0 = o.n || 78, la1 = o.s || -56, lo0 = o.w || -170, lo1 = o.e || 180;
    const P = (lon, lat) => [x + (lon - lo0) / (lo1 - lo0) * w, y + (la0 - lat) / (la0 - la1) * h];
    if (o.sea !== false) g.append(sv('rect', { x, y, width: w, height: h, rx: 8, fill: EA.lin(s, [[0, '#3f8fd0'], [1, '#235f9f']]) }));
    const id = EA.uid('wc'); EA.defs(s, sv('clipPath', { id }, sv('rect', { x, y, width: w, height: h, rx: 8 })));
    const m = sv('g', { 'clip-path': `url(#${id})` }); g.append(m);
    for (const k in EA.LAND) { const pts = EA.LAND[k].map(([lo, la]) => P(lo, la)); m.append(sv('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z', fill: (o.hi && o.hi[k]) || o.land || '#8fcf6a', stroke: '#2f5a2a', 'stroke-width': .6, 'stroke-linejoin': 'round' })); }
    return P;
  },
  /* Stecknadel mit Beschriftung */
  pin(g, x, y, t, c = '#ffc52e', o = {}) {
    const p = sv('g', { transform: `translate(${x} ${y})` });
    p.append(sv('path', { d: 'M0 0l-5 -10a6.5 6.5 0 1 1 10 0z', fill: c, stroke: '#1d2433', 'stroke-width': 1 }), sv('circle', { cx: 0, cy: -14, r: 2.4, fill: '#fff' }));
    if (t) { const fs = o.fs || 11, w = t.length * fs * .56 + 10, dx = o.dx || 0, dy = o.dy || -30; p.append(sv('rect', { x: dx - w / 2, y: dy - fs, width: w, height: fs + 7, rx: 5, fill: '#0d1630', 'fill-opacity': .82 }), sv('text', { x: dx, y: dy + 1, 'text-anchor': 'middle', style: `font:700 ${fs}px var(--f-body);fill:#fff`, text: t })); }
    g.append(p); return p;
  },
  /* zwei Sprechblasen, die sich abwechseln (Rückgabe der Blasen) */
  dialog(ctx, s, lines, per = 3) {
    const B = lines.map(([x, y, t, tail, fs]) => EA.speech(s, x, y, t, { fs: fs || 13, tail: tail || 0, max: 400 }));
    EA.anim(ctx, t => { const i = Math.floor(t / per) % B.length; B.forEach((b, j) => b.setAttribute('opacity', j === i ? 1 : .28)); }, 0);
    return B;
  },
  /* Smartphone, groß; Rückgabe: Bildschirm-Gruppe (Ursprung oben links, 0…w × 0…h) */
  phone(s, g, x, y, w = 96, h = 170) {
    const p = sv('g', { transform: `translate(${x} ${y})` });
    p.append(EA.shadow(w / 2, h + 6, w * .5, 5), sv('rect', { x: -6, y: -8, width: w + 12, height: h + 22, rx: 16, fill: '#1d2433' }), sv('rect', { x: 0, y: 0, width: w, height: h, rx: 6, fill: '#f4f6fb' }), sv('rect', { x: w / 2 - 14, y: -5, width: 28, height: 4, rx: 2, fill: '#3a4152' }));
    const id = EA.uid('ph'); EA.defs(s, sv('clipPath', { id }, sv('rect', { x: 0, y: 0, width: w, height: h, rx: 6 })));
    const scr = sv('g', { 'clip-path': `url(#${id})` }); p.append(scr); g.append(p); return scr;
  },
  /* Zeilen als graue Balken (Text auf einem Bildschirm oder Blatt) */
  lines(g, x, y, w, n, c = '#c8d0dc', gap = 9) { for (let i = 0; i < n; i++) g.append(sv('rect', { x, y: y + i * gap, width: w * (i === n - 1 ? .6 : .9 + .1 * Math.sin(i * 7)), height: 4, rx: 2, fill: c })); },
  /* Säulen, die wachsen; data: [[Beschriftung, Wert, Farbe]]; Rückgabe set(u) */
  bars(s, g, x, y, w, h, data, o = {}) {
    const max = o.max || Math.max(...data.map(d => d[1])), bw = w / data.length;
    g.append(sv('path', { d: `M${x} ${y - h - 6}V${y}H${x + w}`, stroke: '#1d2433', 'stroke-width': 1.6, fill: 'none' }));
    const R = data.map(([t, v, c], i) => { const r = sv('rect', { x: x + i * bw + bw * .18, width: bw * .64, y, height: 0, rx: 3, fill: c }); g.append(r); g.append(sv('text', { x: x + i * bw + bw / 2, y: y + 15, 'text-anchor': 'middle', style: 'font:700 11px var(--f-body);fill:#1d2433', text: t }));
      const lab = sv('text', { x: x + i * bw + bw / 2, 'text-anchor': 'middle', style: 'font:700 11px var(--f-body);fill:#1d2433', text: o.fmt ? o.fmt(v) : String(v) }); g.append(lab); return [r, lab, v]; });
    return u => R.forEach(([r, lab, v], i) => { const hh = h * v / max * OB.cl(0, 1, u * data.length - i * .6); r.setAttribute('y', y - hh); r.setAttribute('height', hh); lab.setAttribute('y', y - hh - 4); lab.setAttribute('opacity', hh > 2 ? 1 : 0); });
  },
  /* Londoner Silhouette (selbst gezeichnet): Uhrturm, Kuppel, Riesenrad, hohe Glastürme */
  london(s, g, fy, o = {}) {
    const c = o.c || '#4a5a7a', d = o.d || '#36425c', L = sv('g'); g.append(L);
    L.append(sv('path', { d: `M0 ${fy}V${fy - 30}h40v-12h30v12h20V${fy}Z`, fill: d }));
    /* Uhrturm */
    L.append(sv('path', { d: `M100 ${fy}V${fy - 96}h18V${fy}Z`, fill: c }), sv('path', { d: `M98 ${fy - 96}h22l-4 -10h-14z`, fill: d }), sv('path', { d: `M102 ${fy - 106}L109 ${fy - 134}L116 ${fy - 106}z`, fill: d }), sv('circle', { cx: 109, cy: fy - 84, r: 6.5, fill: '#fff3c4' }), sv('path', { d: `M109 ${fy - 84}v-4.5M109 ${fy - 84}l3 1.5`, stroke: '#1d2433', 'stroke-width': 1.1 }));
    L.append(sv('path', { d: `M118 ${fy}V${fy - 40}h60V${fy}Z`, fill: d }));
    /* Kuppel */
    L.append(sv('path', { d: `M190 ${fy}V${fy - 38}h56V${fy}Z`, fill: c }), sv('path', { d: `M196 ${fy - 38}a22 24 0 0 1 44 0z`, fill: c }), sv('path', { d: `M218 ${fy - 62}v-10`, stroke: c, 'stroke-width': 3 }), sv('circle', { cx: 218, cy: fy - 74, r: 3, fill: '#ffc52e' }));
    /* Glasturm, spitz, und rundlicher Turm */
    L.append(sv('path', { d: `M262 ${fy}L282 ${fy - 128}L300 ${fy}Z`, fill: EA.lin(s, [[0, '#9ab4d8'], [1, '#5a7aa8']], 1, 0) }), sv('path', { d: `M310 ${fy}q-6 -50 12 -78q18 28 12 78z`, fill: EA.lin(s, [[0, '#7aa0c8'], [1, '#48688e']], 1, 0) }));
    /* Riesenrad */
    const wh = sv('g', { transform: `translate(372 ${fy - 52})` }); wh.append(sv('circle', { r: 40, fill: 'none', stroke: '#e8eef8', 'stroke-width': 2.4 }));
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; wh.append(sv('line', { x1: 0, y1: 0, x2: 40 * Math.cos(a), y2: 40 * Math.sin(a), stroke: '#e8eef8', 'stroke-width': .8 }), sv('circle', { cx: 40 * Math.cos(a), cy: 40 * Math.sin(a), r: 3.4, fill: '#5aa2ff' })); }
    L.append(sv('path', { d: `M352 ${fy}L372 ${fy - 52}L392 ${fy}`, stroke: '#e8eef8', 'stroke-width': 3, fill: 'none' }), wh);
    return { L, wheel: wh, fy };
  },
  /* New Yorker Silhouette: Wolkenkratzer mit Spitzen, Freiheitsstatue auf der Insel */
  newyork(s, g, fy, o = {}) {
    const c = o.c || '#4a5a7a', d = o.d || '#36425c', L = sv('g'); g.append(L);
    [[0, 40, 60, d], [40, 26, 92, c], [70, 30, 70, d], [104, 34, 150, c], [142, 24, 84, d], [170, 36, 120, c], [210, 26, 66, d], [240, 30, 100, c]].forEach(([x, w, h, f]) => L.append(sv('rect', { x, y: fy - h, width: w, height: h, fill: f })));
    /* Turm mit Antenne, Turm mit Bogenspitze */
    L.append(sv('path', { d: `M114 ${fy - 150}h14v-14h-14zM120 ${fy - 164}v-22`, fill: c, stroke: c, 'stroke-width': 2 }), sv('path', { d: `M174 ${fy - 120}q14 -30 28 0zM188 ${fy - 150}v-14`, fill: c, stroke: c, 'stroke-width': 2 }));
    for (let i = 0; i < 40; i++) L.append(sv('rect', { x: 4 + (i * 53) % 262, y: fy - 10 - (i * 29) % 80, width: 3, height: 4, fill: '#fff3c4', opacity: .8 }));
    /* Freiheitsstatue */
    const st = sv('g', { transform: `translate(340 ${fy})` });
    st.append(sv('path', { d: 'M-30 0q30 -10 60 0z', fill: '#5f8a4a' }), sv('path', { d: 'M-10 -4h20l-3 -26h-14z', fill: '#8aa0a0' }), sv('path', { d: 'M-6 -30l-2 -30q8 -6 16 0l-2 30z', fill: '#6fb7a0' }), sv('circle', { cx: 0, cy: -64, r: 5, fill: '#6fb7a0' }),
      sv('path', { d: 'M-5 -68l-3 -6M0 -70v-7M5 -68l3 -6', stroke: '#6fb7a0', 'stroke-width': 1.6 }), sv('path', { d: 'M5 -54l8 -22', stroke: '#6fb7a0', 'stroke-width': 3.4, 'stroke-linecap': 'round' }), sv('path', { d: 'M10 -80q3 -6 6 0q-1 4 -3 4z', fill: '#ffc52e' }));
    L.append(st); return { L, statue: st, fy };
  },
  /* Fabrik mit Schornsteinen; Rückgabe: Rauchkreise (für die Bewegung) */
  factory(s, g, x, y, k = 1) {
    const f = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(f);
    f.append(sv('path', { d: 'M-70 0V-40l24 -16v16l24 -16v16l24 -16v16l24 -16V0Z', fill: '#8a4a32' }), sv('rect', { x: 20, y: -96, width: 12, height: 70, fill: '#6a3a28' }), sv('rect', { x: 44, y: -80, width: 10, height: 54, fill: '#6a3a28' }));
    for (let i = 0; i < 4; i++) f.append(sv('rect', { x: -60 + i * 24, y: -24, width: 12, height: 14, fill: '#ffd27a' }));
    const sm = [...Array(10)].map(() => { const c = sv('circle', { fill: '#7a7672', 'fill-opacity': .55 }); f.append(c); return c; });
    return t => sm.forEach((c, i) => { const p = ((t * .35 + i / 10) % 1), cx = (i % 2 ? 49 : 26) + 30 * p + 4 * Math.sin(t + i), cy = (i % 2 ? -84 : -100) - 60 * p; c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', 5 + 12 * p); c.setAttribute('fill-opacity', .6 * (1 - p)); });
  },
  /* Laptop von vorn; Rückgabe: Bildschirm-Gruppe (Ursprung Mitte des Bildschirms) */
  laptop(s, g, x, y, w = 130) {
    const l = sv('g', { transform: `translate(${x} ${y})` }), h = w * .62; g.append(l);
    l.append(EA.shadow(0, 6, w * .62, 4), sv('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 7, fill: '#2f3542' }), sv('rect', { x: -w / 2 + 6, y: -h + 6, width: w - 12, height: h - 12, rx: 3, fill: '#eef3fa' }), sv('path', { d: `M${-w / 2 - 12} 0h${w + 24}l-8 7H${-w / 2 - 4}z`, fill: '#b8c0cc' }));
    const scr = sv('g', { transform: `translate(0 ${-h / 2})` }); l.append(scr); return scr;
  },
  /* Filmkamera auf Stativ */
  camera(s, g, x, y, k = 1, flip = false) {
    const c = sv('g', { transform: `translate(${x} ${y}) scale(${flip ? -k : k} ${k})` }); g.append(c);
    c.append(sv('path', { d: 'M0 -40L-20 0M0 -40L20 0M0 -40V0', stroke: '#2a2f3a', 'stroke-width': 3 }), sv('rect', { x: -26, y: -66, width: 44, height: 28, rx: 4, fill: '#1d2433' }), sv('path', { d: 'M18 -60l16 -6v28l-16 -6z', fill: '#3a4152' }),
      sv('circle', { cx: -14, cy: -78, r: 11, fill: '#1d2433' }), sv('circle', { cx: 8, cy: -78, r: 11, fill: '#1d2433' }), sv('circle', { cx: -14, cy: -78, r: 4, fill: '#8a93a6' }), sv('circle', { cx: 8, cy: -78, r: 4, fill: '#8a93a6' }), sv('circle', { cx: -18, cy: -52, r: 3, fill: '#e0402e' }));
    return c;
  },
  /* Theatervorhang; Rückgabe set(u): 0 zu, 1 offen */
  curtains(s, g, H) {
    const L = sv('path', { fill: EA.lin(s, [[0, '#c8283a'], [1, '#6a0e18']], 1, 0) }), R = sv('path', { fill: EA.lin(s, [[0, '#6a0e18'], [1, '#c8283a']], 1, 0) });
    g.append(L, R, sv('path', { d: 'M0 0H420V20q-35 12 -70 0t-70 0t-70 0t-70 0t-70 0t-70 0Z', fill: '#9a1a28' }));
    return u => { const w = 212 * (1 - .8 * u); L.setAttribute('d', `M0 0H${w}Q${w - 24} ${H * .55} ${w * .72} ${H}H0Z`); R.setAttribute('d', `M420 0H${420 - w}Q${420 - w + 24} ${H * .55} ${420 - w * .72} ${H}H420Z`); };
  },
  /* Denkmal auf Sockel (allgemeine Figur, keine bestimmte Person) */
  statue(s, g, x, y, k = 1) {
    const st = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(st);
    st.append(EA.shadow(0, 0, 40, 5), sv('rect', { x: -34, y: -50, width: 68, height: 50, fill: EA.lin(s, [[0, '#c8c2b4'], [1, '#9a9488']], 1, 0) }), sv('rect', { x: -40, y: -56, width: 80, height: 8, fill: '#d8d2c4' }));
    const b = EA.lin(s, [[0, '#7a9a8a'], [1, '#4a6a5a']], 1, 0), fig = sv('g'); st.append(fig);
    fig.append(sv('path', { d: 'M-12 -56l3 -44h18l3 44z', fill: b }), sv('path', { d: 'M-12 -98q12 -8 24 0l4 28h-6l-3 -20h-14l-3 20h-6z', fill: b }), sv('circle', { cx: 0, cy: -110, r: 9, fill: b }), sv('path', { d: 'M12 -94l16 -18', stroke: '#5a7a6a', 'stroke-width': 6, 'stroke-linecap': 'round' }));
    st.append(sv('rect', { x: -22, y: -36, width: 44, height: 12, rx: 2, fill: '#e8e2d4' }), sv('path', { d: 'M-16 -30h32', stroke: '#8a8478', 'stroke-width': 1.6, 'stroke-dasharray': '3 2' }));
    return { st, fig };
  },
  /* einfacher Tisch von vorn */
  desk(g, x, y, w, c = '#a86a3a') { g.append(sv('rect', { x: x - w / 2, y: y - 4, width: w, height: 8, rx: 3, fill: c }), sv('path', { d: `M${x - w / 2 + 8} ${y + 4}v40M${x + w / 2 - 8} ${y + 4}v40`, stroke: EA.dark(c), 'stroke-width': 5 })); },
  /* Flagge allgemein: Streifen senkrecht oder waagrecht */
  flag(g, x, y, w, h, cols, o = {}) { const f = sv('g', { transform: `translate(${x} ${y})` }); cols.forEach((c, i) => f.append(o.v ? sv('rect', { x: i * w / cols.length, y: 0, width: w / cols.length + .3, height: h, fill: c }) : sv('rect', { x: 0, y: i * h / cols.length, width: w, height: h / cols.length + .3, fill: c }))); if (o.star) f.append(sv('path', { d: 'M0 -10l2.9 6.2l6.6 .8l-4.9 4.5l1.3 6.5l-5.9 -3.3l-5.9 3.3l1.3 -6.5l-4.9 -4.5l6.6 -.8z', fill: o.star, transform: `translate(${w / 2} ${h / 2 + 1}) scale(${h / 34})` })); f.append(sv('rect', { width: w, height: h, fill: 'none', stroke: '#1d2433', 'stroke-width': .8 })); g.append(f); return f; },
  /* Wort-Kärtchen, das man auf einen Satz zeigen kann */
  tag(g, x, y, t, c = '#ffc52e', fs = 13) { const w = t.length * fs * .56 + 16, o = sv('g', { transform: `translate(${x} ${y})` }); o.append(sv('rect', { x: -w / 2, y: -fs - 4, width: w, height: fs + 12, rx: 7, fill: c, stroke: '#1d2433', 'stroke-width': 1 }), sv('text', { x: 0, y: 2, 'text-anchor': 'middle', lang: 'en', style: `font:700 ${fs}px var(--f-body);fill:#1d2433`, text: t })); g.append(o); return o; }
};
/* Britische Inseln aus UKMAP (karten.js); Rückgabe: Gruppe und Umrechnung P(x, y) der Kartenpunkte */
OB.uk = function (s, g, x, y, k, fills = {}) {
  const m = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(m);
  ['ie', 'ni', 'sco', 'eng', 'wal'].forEach(n => m.append(sv('path', { d: UKMAP[n], fill: fills[n] || '#8fcf6a', stroke: '#2f5a2a', 'stroke-width': 1.2 / k, 'stroke-linejoin': 'round' })));
  return { m, P: (a, b) => [x + a * k, y + b * k] };
};