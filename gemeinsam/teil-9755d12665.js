'use strict';/*teil*/
/* Mehrzeiliger Text in der Grafik */
function tlines(g, x, y, lines, cls = 'gt', dy = 16, anchor = 'middle') { return lines.map((s, i) => { const t = tlab(x, y + i * dy, s, cls, anchor); g.append(t); return t; }); }
/* Auswahl unter der Grafik; die gewählte Gruppe wird hervorgehoben */
function partChips(host, label, parts, on) { return benchChips(host, label, parts.map((p, i) => i), -1, i => parts[i], on); }
function spot(groups, k) { groups.forEach((g, i) => { g.style.opacity = k < 0 || i === k ? 1 : 0.25; }); }
/* Name oben rechts plus bis zu drei Zeilen Erklärung */
function infoBox(svg, x, y, first, second = '') {
  const nm = tlab(x, y, first, 'gt3', 'start'), a = tlab(x, y + 22, second, 'gt', 'start'), b = tlab(x, y + 39, '', 'gt', 'start'), c = tlab(x, y + 56, '', 'gt', 'start');
  svg.append(nm, a, b, c); return (n, l1 = '', l2 = '', l3 = '') => { nm.textContent = n; a.textContent = l1; b.textContent = l2; c.textContent = l3; };
}

/* ===== Blick über den Zaun: Physik, Mathematik, Dichtung, Reiseberichte (ohne Wertung) ===== */
const NOTE_K = { physik: ['Physik', '#1f6fd0'], mathe: ['Mathematik', '#d0561f'], dichtung: ['Dichtung', '#7a4fc4'], reise: ['Reisebericht aus alter Zeit', '#2b8a3e'], zeit: ['Aus alter Zeit', '#8a5a1e'] };
function noteEl(n) {
  const [lab0, c] = NOTE_K[n.k] || NOTE_K.physik, lab = n.m || lab0, zit = n.k === 'dichtung' || n.k === 'reise';
  const box = el('aside', { class: 'note' + (zit ? ' zit' : '') }); box.style.setProperty('--nc', c);
  box.append(el('span', { class: 'nk', text: lab }), el('span', { class: 'nt', text: n.t }));
  if (n.i) box.append(el('p', { class: 'ni', html: n.i }));
  box.append(zit ? el('blockquote', { html: n.x.replace(/\n/g, '<br>') }) : el('p', { class: 'nx', html: n.x.replace(/\n/g, '<br>') }));
  if (n.q) box.append(el('span', { class: 'nq', text: n.q }));
  return box;
}
function applyNotes(course, notes) { course.forEach(st => st.steps.forEach(s => { if (notes[s.id]) s.note = notes[s.id]; })); }

/* ===== Zeichenbibliothek Geographie, Fassung 2 (02.12.2026): Licht und Schatten, Material, Kartenzeichen ===== */
const ART = {
  /* Verläufe und Muster in die <defs> des Bildes; Kennungen hängen am Bild (svg.id0), damit mehrere Bilder nebeneinander funktionieren */
  defs(svg, ...nodes) { let d = svg.querySelector(':scope > defs'); if (!d) { d = sv('defs'); svg.prepend(d); } nodes.forEach(n => d.append(n)); },
  id(svg, n) { return (svg.id0 || 'g') + n; },
  lin(svg, n, stops, x2 = 0, y2 = 1) {
    const id = ART.id(svg, n); ART.defs(svg, sv('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, ...stops.map(([o, c, a = 1]) => sv('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }))));
    return `url(#${id})`;
  },
  rad(svg, n, stops, cx = .5, cy = .5, r = .5) {
    const id = ART.id(svg, n); ART.defs(svg, sv('radialGradient', { id, cx, cy, r }, ...stops.map(([o, c, a = 1]) => sv('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }))));
    return `url(#${id})`;
  },
  /* Kartenzeichen „Laubwald“ als Muster */
  forest(svg, n = 'wald') {
    const id = ART.id(svg, n);
    ART.defs(svg, sv('pattern', { id, width: 12, height: 11, patternUnits: 'userSpaceOnUse' },
      sv('rect', { width: 12, height: 11, fill: '#c3dda6' }),
      sv('circle', { cx: 3, cy: 3, r: 2.3, fill: '#8fbf72', stroke: '#5f8f4c', 'stroke-width': .7 }),
      sv('circle', { cx: 9, cy: 8.5, r: 2.3, fill: '#8fbf72', stroke: '#5f8f4c', 'stroke-width': .7 })));
    return `url(#${id})`;
  },
  /* Kartenbeschriftung: dunkel mit hellem Rand, gut lesbar auf hellem Kartengrund */
  mapLabel(x, y, t, o = {}) {
    return sv('text', { x, y, 'text-anchor': o.a || 'middle', style: `font:${o.w || 700} ${o.s || 11}px var(--f-body);fill:${o.c || '#1d2433'};${o.i ? 'font-style:italic;' : ''}paint-order:stroke;stroke:${o.halo || '#f4f1e6'};stroke-width:3px;stroke-linejoin:round`, html: t });
  },
  /* Laubbaum mit Stamm, dreiteiliger Krone, Licht von links oben, Schlagschatten */
  tree(x, y, s = 1, c = ['#2f7a44', '#3f9a56', '#6cc07a']) {
    const g = sv('g', { transform: `translate(${x} ${y}) scale(${s})` }), dk = ART.mix(c[0], '#0d1a10', .35);
    g.append(sv('ellipse', { cx: 4, cy: 0, rx: 13, ry: 3, fill: '#06091a', 'fill-opacity': .25 }), sv('path', { d: 'M-2 0V-14H2V0Z', fill: '#6b4a2a' }), sv('path', { d: 'M0 0V-14H2V0Z', fill: '#4a3220' }), sv('path', { d: 'M0 -12L-5 -18M1 -14L6 -20', stroke: '#5a3a20', 'stroke-width': 1.2 }));
    // Krone aus vielen Blattballen: unten und rechts dunkler, oben links Licht
    [[-7, -16, 7, dk], [7, -15, 7, dk], [0, -14, 6, dk], [-9, -22, 7, c[0]], [8, -21, 7.5, c[0]], [0, -21, 8, c[0]], [-4, -28, 7.5, c[1]], [5, -28, 7, c[1]], [0, -33, 6, c[1]], [-8, -24, 4.5, c[1]], [-5, -31, 4, c[2]], [-9, -25, 3, c[2]], [1, -35, 3.2, c[2]], [-2, -24, 3, c[2]]].forEach(([cx, cy, r, f], i) => g.append(sv('circle', { cx, cy, r, fill: f, 'fill-opacity': i > 9 ? .75 : 1 })));
    [[-11, -18], [-6, -12], [10, -14], [12, -22], [4, -12], [-12, -26], [9, -30]].forEach(([cx, cy]) => g.append(sv('circle', { cx, cy, r: 2.2, fill: dk })));
    return g;
  },
  /* Nadelbaum */
  fir(x, y, s = 1) {
    return sv('g', { transform: `translate(${x} ${y}) scale(${s})` },
      sv('ellipse', { cx: 3, cy: 0, rx: 9, ry: 2.4, fill: '#06091a', 'fill-opacity': .25 }),
      sv('path', { d: 'M-1.5 0V-6H1.5V0Z', fill: '#4a3220' }),
      sv('path', { d: 'M0 -34L-8 -20H-4L-11 -8H-5L-13 4H13L5 -8H11L4 -20H8Z', fill: '#24603a' }),
      sv('path', { d: 'M0 -34L-8 -20H-4L-11 -8H-5L-13 4H0Z', fill: '#2f7a48' }));
  },
  /* Haus in Schrägansicht: Giebelwand, Seitenwand, zwei Dachflächen, Fenster mit Glanz */
  house(x, y, o = {}) {
    const w = o.w || 22, h = o.h || 16, d = o.d || 12, rh = o.rh || 11, wall = o.wall || '#efe6d2', roof = o.roof || '#b4553a';
    const g = sv('g', { transform: `translate(${x} ${y})` });
    g.append(sv('ellipse', { cx: w / 2 + d / 2, cy: 1, rx: (w + d) / 2 + 3, ry: 3, fill: '#06091a', 'fill-opacity': .22 }));
    g.append(sv('path', { d: `M${w} 0V${-h}L${w + d} ${-h - d * .45}V${-d * .45}Z`, fill: wall }), sv('path', { d: `M${w} 0V${-h}L${w + d} ${-h - d * .45}V${-d * .45}Z`, fill: '#06091a', 'fill-opacity': .22 }));
    g.append(sv('path', { d: `M0 0V${-h}H${w}V0Z`, fill: wall }));
    g.append(sv('path', { d: `M${-2} ${-h}L${w / 2} ${-h - rh}L${w + 2} ${-h}Z`, fill: wall }), sv('path', { d: `M${w / 2} ${-h - rh}L${w / 2 + d} ${-h - rh - d * .45}L${w + d + 2} ${-h - d * .45}L${w + 2} ${-h}Z`, fill: roof }));
    g.append(sv('path', { d: `M${w / 2} ${-h - rh}L${w / 2 + d} ${-h - rh - d * .45}L${w + d + 2} ${-h - d * .45}L${w + 2} ${-h}Z`, fill: '#fff', 'fill-opacity': .12 }));
    g.append(sv('path', { d: `M${-2} ${-h}L${w / 2} ${-h - rh}L${w / 2 + 1.5} ${-h - rh + 1.2}L${0} ${-h + 1}Z`, fill: roof }));
    const win = (wx, wy, ww = 5, wh = 5) => [sv('rect', { x: wx, y: wy, width: ww, height: wh, fill: o.lit ? '#ffd76a' : '#3a5a8a' }), sv('path', { d: `M${wx} ${wy}h${ww * .5}l${-ww * .5} ${wh * .6}z`, fill: '#fff', 'fill-opacity': .45 })];
    (o.win || [[w * .2, -h * .75], [w * .6, -h * .75]]).forEach(([a, b]) => g.append(...win(a, b)));
    if (o.door !== false) g.append(sv('rect', { x: w * .4, y: -h * .45, width: w * .22, height: h * .45, fill: '#6b4a2a' }));
    return g;
  },
  /* Wasserfläche mit Verlauf und Uferlinie */
  water(svg, d, n = 'wasser') {
    const f = ART.lin(svg, n, [[0, '#a9dcf5'], [1, '#5fa8de']]);
    return sv('g', {}, sv('path', { d, fill: f }), sv('path', { d, fill: 'none', stroke: '#2f7fc0', 'stroke-width': 1.3 }));
  },
  /* Lineal aus durchsichtigem Kunststoff: px Pixel je Zentimeter, n Zentimeter */
  ruler(svg, x0, y, px, n, o = {}) {
    const g = sv('g'), L = x0 - 14, R = x0 + n * px + 30, f = ART.lin(svg, 'lineal', [[0, '#f4f8ff', .96], [1, '#cfdcf2', .9]]);
    g.append(sv('rect', { x: L + 3, y: y + 4, width: R - L, height: 36, rx: 4, fill: '#06091a', 'fill-opacity': .35 }));
    g.append(sv('rect', { x: L, y, width: R - L, height: 36, rx: 4, fill: f, stroke: '#9fb2d4', 'stroke-width': 1 }));
    g.append(sv('path', { d: `M${L + 4} ${y + 2.5}H${R - 4}`, stroke: '#fff', 'stroke-width': 1.5, 'stroke-linecap': 'round' }));
    g.append(sv('path', { d: `M${L + 60} ${y + 36}L${L + 96} ${y}H${L + 112}L${L + 76} ${y + 36}Z`, fill: '#fff', 'fill-opacity': .35 }), sv('path', { d: `M${L} ${y + 33}H${R}`, stroke: '#8fa3c8', 'stroke-width': 1 }));
    for (let mm = 0; mm <= n * 10; mm++) { const X = x0 + mm * px / 10, len = mm % 10 ? (mm % 5 ? 5 : 8.5) : 13; g.append(sv('path', { d: `M${X.toFixed(2)} ${y}v${len}`, stroke: '#1d2433', 'stroke-width': mm % 10 ? .8 : 1.3 })); }
    for (let c = 0; c <= n; c++) g.append(sv('text', { x: x0 + c * px, y: y + 27, 'text-anchor': 'middle', style: 'font:700 12px var(--f-body);fill:#1d2433', html: String(c) }));
    g.append(sv('text', { x: R - 8, y: y + 27, 'text-anchor': 'end', style: 'font:600 10px var(--f-body);fill:#4a5670', html: 'cm' }));
    return g;
  }
};

/* ===== Landschaft (Ansicht von der Seite): Himmel, Alpen, Hügel, Felder, Gebäude, Fahrzeuge, Tiere ===== */
Object.assign(ART, {
  /* Bildfläche mit runden Ecken, alles Weitere wird darauf beschnitten */
  frame(svg, W = 420, H = 250) {
    const id = ART.id(svg, 'rahmen'); ART.defs(svg, sv('clipPath', { id }, sv('rect', { x: 10, y: 10, width: W - 20, height: H - 20, rx: 10 })));
    const g = sv('g', { 'clip-path': `url(#${id})` }); svg.append(g); return g;
  },
  mix(c1, c2, t) { const p = c => [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16)), A = p(c1), B = p(c2); return '#' + A.map((v, k) => Math.round(v + (B[k] - v) * t).toString(16).padStart(2, '0')).join(''); },
  sky(svg, g, top = '#3b6db0', bot = '#bcd8f0', sun = [330, 46], clouds = [[70, 40, 1], [250, 30, .8]]) {
    const T = ART.mix(top, '#13244a', .55), M = ART.mix(top, '#4f76a8', .5), Bo = ART.mix(bot, '#b8cadb', .35);
    g.append(sv('rect', { x: 0, y: 0, width: 420, height: 250, fill: ART.lin(svg, 'himmel' + top.slice(1) + bot.slice(1), [[0, T], [.55, M], [1, Bo]]) }));
    if (sun) g.append(sv('circle', { cx: sun[0], cy: sun[1], r: 70, fill: ART.rad(svg, 'glanz', [[0, '#fff3d0', .55], [.3, '#ffe9b0', .18], [1, '#ffe9b0', 0]]) }), sv('circle', { cx: sun[0], cy: sun[1], r: 8, fill: '#fff6dc' }));
    if (clouds && clouds.length) g.append(ART.clouds(svg, clouds.length > 1 ? .62 : .5));
  },
  /* Wolkenschicht aus fraktalem Rauschen: helle Oberseite, graue Unterseite, zum Horizont dünner */
  clouds(svg, cover = .6, y0 = 0, h = 120) {
    const f = ART.id(svg, 'wolkenF'), m = ART.id(svg, 'wolkenM'), fs = ART.id(svg, 'wolkenS');
    if (!svg.querySelector('#' + f)) {
      const mat = c => `0 0 0 0 ${c}  0 0 0 0 ${c}  0 0 0 0 ${c}  ${(3.2).toFixed(2)} 0 0 0 ${(-2.15 + cover * 1.2).toFixed(2)}`;
      ART.defs(svg, sv('filter', { id: f, x: 0, y: 0, width: 1, height: 1, 'color-interpolation-filters': 'sRGB' }, sv('feTurbulence', { type: 'fractalNoise', baseFrequency: '.007 .022', numOctaves: 5, seed: 7 }), sv('feColorMatrix', { values: mat(1) }), sv('feGaussianBlur', { stdDeviation: .5 })),
        sv('filter', { id: fs, x: 0, y: 0, width: 1, height: 1, 'color-interpolation-filters': 'sRGB' }, sv('feTurbulence', { type: 'fractalNoise', baseFrequency: '.007 .022', numOctaves: 5, seed: 7 }), sv('feColorMatrix', { values: '0 0 0 0 .55  0 0 0 0 .6  0 0 0 0 .7  3.2 0 0 0 ' + (-2.15 + cover * 1.2).toFixed(2) }), sv('feGaussianBlur', { stdDeviation: 1.2 })),
        sv('mask', { id: m }, sv('rect', { x: 0, y: y0, width: 420, height: h, fill: ART.lin(svg, 'wolkenV', [[0, '#fff'], [.6, '#fff', .8], [1, '#fff', 0]]) })));
    }
    return sv('g', { mask: `url(#${m})` }, sv('rect', { x: 0, y: y0 + 3, width: 420, height: h, filter: `url(#${fs})`, opacity: .7 }), sv('rect', { x: 0, y: y0, width: 420, height: h, filter: `url(#${f})`, opacity: .95 }));
  },
  /* Oberfläche aus fraktalem Rauschen, beschnitten auf den Pfad d: gras, acker, fels, schnee, holz, wasser */
  tex(svg, d, kind, op = 1, box = [0, 0, 420, 250]) {
    const K = { gras: ['.05 .2', 4, '0 0 0 0 .14  0 0 0 0 .26  0 0 0 0 .08  2.3 0 0 0 -1', 3], hell: ['.04 .18', 3, '0 0 0 0 .78  0 0 0 0 .9  0 0 0 0 .5  2.6 0 0 0 -1.45', 5],
      acker: ['.02 .45', 3, '0 0 0 0 .3  0 0 0 0 .22  0 0 0 0 .1  2 0 0 0 -.85', 8], fels: ['.05 .09', 5, '0 0 0 0 .18  0 0 0 0 .2  0 0 0 0 .26  2.4 0 0 0 -1.05', 2],
      grat: ['.16 .04', 4, '0 0 0 0 .14  0 0 0 0 .15  0 0 0 0 .2  2.6 0 0 0 -1.05', 12], schnee: ['.06 .1', 4, '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -1.2', 4], holz: ['.02 .4', 3, '0 0 0 0 .25  0 0 0 0 .15  0 0 0 0 .06  2 0 0 0 -.8', 6], wasser: ['.006 .1', 4, '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.2 0 0 0 -1.15', 9] }[kind];
    const fid = ART.id(svg, 'tx' + kind); ART._n = (ART._n || 0) + 1; const cid = ART.id(svg, 'txc' + ART._n);
    if (!svg.querySelector('#' + fid)) ART.defs(svg, sv('filter', { id: fid, x: 0, y: 0, width: 1, height: 1, 'color-interpolation-filters': 'sRGB' }, sv('feTurbulence', { type: 'fractalNoise', baseFrequency: K[0], numOctaves: K[1], seed: K[3] }), sv('feColorMatrix', { values: K[2] })));
    ART.defs(svg, sv('clipPath', { id: cid }, sv('path', { d })));
    return sv('g', { 'clip-path': `url(#${cid})` }, sv('rect', { x: box[0], y: box[1], width: box[2], height: box[3], filter: `url(#${fid})`, opacity: op }));
  },
  cloud(x, y, s = 1) {
    const g = sv('g', { transform: `translate(${x} ${y}) scale(${s})`, opacity: .92 });
    g.append(sv('ellipse', { cx: 0, cy: 11, rx: 34, ry: 4, fill: '#7a8aa4', 'fill-opacity': .5 }));
    [[-22, 6, 9, '#c9d3e2'], [-8, 1, 13, '#dfe6f0'], [10, -2, 15, '#eef2f8'], [26, 5, 10, '#dfe6f0'], [-14, 8, 9, '#b8c4d6'], [6, 8, 11, '#c9d3e2'], [22, 9, 8, '#b8c4d6']].forEach(([cx, cy, r, c]) => g.append(sv('circle', { cx, cy, r, fill: c })));
    g.append(sv('circle', { cx: 6, cy: -6, r: 7, fill: '#ffffff', 'fill-opacity': .55 }));
    return g;
  },
  /* Alpenkette am Horizont: Grat aus Mittelpunktverschiebung, Licht von links, Schattenflanken, Schnee über der Schneegrenze, Dunst am Fuß */
  alps(svg, g, y = 130, seed = 11) {
    let q = seed; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
    const ridge = (A, amp, rough) => { let P = A.map(([x, h]) => [x, y + h]); let a = amp; for (let k = 0; k < 5; k++) { const N = [P[0]]; for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; N.push([(x0 + x1) / 2 + (rnd() - .5) * (x1 - x0) * .25, (y0 + y1) / 2 - (rnd() - .5) * a], P[i]); } P = N; a *= rough; } return P; };
    const far = ridge([[-10, -16], [40, -30], [96, -22], [150, -40], [214, -26], [262, -44], [318, -28], [372, -38], [430, -18]], 16, .55);
    const near = ridge([[-10, -6], [34, -40], [78, -22], [118, -58], [160, -30], [196, -46], [236, -24], [282, -66], [330, -34], [372, -50], [430, -14]], 20, .58);
    const D = (P, b) => 'M' + P.map(([x, h]) => `${x.toFixed(1)} ${h.toFixed(1)}`).join('L') + `L430 ${b}L-10 ${b}Z`;
    // ferne Kette im Dunst
    const df = D(far, y + 12); g.append(sv('path', { d: df, fill: ART.lin(svg, 'alpfern', [[0, '#b4c6de'], [1, '#c9d6e6']]) }));
    const snF = 'M' + far.map(([x, h]) => `${x.toFixed(1)} ${Math.min(h, y - 30).toFixed(1)}`).join('L') + `L430 ${y - 30}L-10 ${y - 30}Z`; g.append(sv('path', { d: snF, fill: '#eef3fa', 'fill-opacity': .8 }));
    // nahe Kette: Fels mit kräftiger Struktur
    const dn = D(near, y + 14);
    g.append(sv('path', { d: dn, fill: ART.lin(svg, 'fels', [[0, '#7d8598'], [.55, '#646f86'], [1, '#56647c']]) }), ART.tex(svg, dn, 'grat', .9), ART.tex(svg, dn, 'fels', .35));
    // Schattenflanken: vom Gipfel bis zum tiefsten Punkt rechts davon (Licht von links)
    for (let i = 3; i < near.length - 3; i++) {
      const [x, h] = near[i]; if (!(h < y - 22 && near.slice(Math.max(0, i - 8), i + 9).every(p => p[1] >= h))) continue;
      let j = i, lo = h; for (let k = i + 1; k < near.length && near[k][0] < x + 46; k++) if (near[k][1] > lo) { lo = near[k][1]; j = k; }
      const seg = near.slice(i, j + 1), xe = seg[seg.length - 1][0];
      g.append(sv('path', { d: 'M' + seg.map(([p, r]) => `${p.toFixed(1)} ${r.toFixed(1)}`).join('L') + `L${(xe - 4).toFixed(1)} ${y + 14}L${(x + (xe - x) * .15).toFixed(1)} ${y + 14}Z`, fill: '#1e2a44', 'fill-opacity': .38 }));
    }
    // Schnee oberhalb der Schneegrenze, Rand durch Rauschen aufgelöst, im Schatten bläulich
    const sl = y - 30, sw = x => sl + Math.sin(x * .131 + 1) * 6 + Math.sin(x * .373) * 3.5 + Math.sin(x * .71 + 2) * 2.5 + Math.max(0, Math.sin(x * .053 + .5)) * 8, sn = 'M' + near.map(([x, h]) => `${x.toFixed(1)} ${Math.min(h, sw(x)).toFixed(1)}`).join('L') + 'L' + near.slice().reverse().map(([x]) => `${x.toFixed(1)} ${sw(x).toFixed(1)}`).join('L') + 'Z';
    const S = sv('g'); g.append(S);
    S.append(sv('path', { d: sn, fill: ART.lin(svg, 'schneeV', [[0, '#ffffff'], [1, '#dbe4f0']], 1, 0) }), ART.tex(svg, sn, 'grat', .35));
    for (let i = 3; i < near.length - 3; i++) {
      const [x, h] = near[i]; if (!(h < y - 22 && near.slice(Math.max(0, i - 8), i + 9).every(p => p[1] >= h))) continue;
      let j = i, lo = h; for (let k = i + 1; k < near.length && near[k][0] < x + 46; k++) if (near[k][1] > lo) { lo = near[k][1]; j = k; }
      const seg = near.slice(i, j + 1), xe = seg[seg.length - 1][0];
      S.append(sv('path', { d: 'M' + seg.map(([p, r]) => `${p.toFixed(1)} ${r.toFixed(1)}`).join('L') + `L${(xe - 4).toFixed(1)} ${sl + 10}L${(x + (xe - x) * .15).toFixed(1)} ${sl + 10}Z`, fill: '#8aa0c4', 'fill-opacity': .45 }));
    }
    g.append(sv('rect', { x: 0, y: y - 16, width: 420, height: 30, fill: ART.lin(svg, 'dunst', [[0, '#c9d8ea', 0], [1, '#c9d8ea', .6]]) }));
    // bewaldete Voralpen vor der Felskette
    let fd = `M-10 ${y + 14}`; for (let x = -10; x <= 430; x += 10) fd += `L${x} ${(y - 6 - 7 * Math.max(0, Math.sin(x * .021 + 1.3)) - 3 * Math.sin(x * .09)).toFixed(1)}`; fd += `L430 ${y + 14}Z`;
    g.append(sv('path', { d: fd, fill: ART.lin(svg, 'voralp', [[0, '#4f6f62'], [1, '#3f5e48']]) }), ART.tex(svg, fd, 'gras', .7));
    for (let x = -6; x < 426; x += 3.2 + rnd() * 2.4) { const top = y - 6 - 7 * Math.max(0, Math.sin(x * .021 + 1.3)) - 3 * Math.sin(x * .09); g.append(sv('path', { d: `M${x.toFixed(1)} ${(top - 3 - rnd() * 2).toFixed(1)}l2 4.5h-4z`, fill: '#33503e', 'fill-opacity': .85 })); }
  },
  /* sanfte Hügel des Vorlands */
  hills(svg, g, y, c1 = '#7fae5e', c2 = '#5f9a4a') {
    g.append(sv('path', { d: `M0 ${y}C60 ${y - 14} 120 ${y - 8} 180 ${y - 16}S300 ${y - 4} 420 ${y - 14}V250H0Z`, fill: c1 }));
    g.append(sv('path', { d: `M0 ${y + 10}C80 ${y} 150 ${y + 8} 230 ${y + 2}S360 ${y + 12} 420 ${y + 4}V250H0Z`, fill: c2 }));
  },
  /* Feld in Perspektive mit Furchen: Viereck p (oben links, oben rechts, unten rechts, unten links) */
  field(p, c, n = 7, fc = '#06091a', fo = .12) {
    const g = sv('g'), P = q => 'M' + q.map(v => v.join(' ')).join('L') + 'Z';
    g.append(sv('path', { d: P(p), fill: c }));
    for (let i = 1; i < n; i++) { const t = i / n, a = [p[0][0] + (p[1][0] - p[0][0]) * t, p[0][1] + (p[1][1] - p[0][1]) * t], b = [p[3][0] + (p[2][0] - p[3][0]) * t, p[3][1] + (p[2][1] - p[3][1]) * t]; g.append(sv('path', { d: `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, stroke: fc, 'stroke-opacity': fo, 'stroke-width': .9 })); }
    return g;
  },
  /* Bauernhaus im Voralpenstil: gemauertes Erdgeschoss, Holz im Obergeschoss, Balkon, flaches Dach mit Überstand */
  farmhouse(x, y, s = 1, o = {}) {
    // Oberbayerischer Einfirsthof: Wohnteil mit Giebel zum Betrachter, Holzbalkon mit Blumen, dahinter unter demselben Dach Stall und Tenne
    const g = sv('g', { transform: o.flip ? `translate(${x + 44 * s} ${y}) scale(${-s} ${s})` : `translate(${x} ${y}) scale(${s})` }), P = a => a.map(([u, v]) => `${u} ${v}`).join('L');
    g.append(sv('ellipse', { cx: 22, cy: -1, rx: 30, ry: 4, fill: '#06091a', 'fill-opacity': .25 }));
    // Seitenwand nach hinten: gemauert, dann Holz mit Tennentor
    g.append(sv('path', { d: 'M' + P([[24, 0], [44, -5], [44, -27], [24, -22]]) + 'Z', fill: '#e2d9c6' }), sv('path', { d: 'M' + P([[31, -1.75], [44, -5], [44, -27], [31, -23.75]]) + 'Z', fill: '#8a5a32' }));
    for (let i = 0; i < 7; i++) { const u = 32 + i * 1.8; g.append(sv('path', { d: `M${u} ${-2 - (u - 24) * .25 + 1.75}V${-22 - (u - 24) * .25}`, stroke: '#6b4224', 'stroke-width': .35 })); }
    g.append(sv('path', { d: 'M' + P([[34, -2.5], [41, -4.25], [41, -15.25], [34, -13.5]]) + 'Z', fill: '#5a3a20' }), sv('path', { d: 'M37.5 -3.4V-14.4M34 -8L41 -9.75', stroke: '#8a5a32', 'stroke-width': .5 }));
    g.append(sv('path', { d: 'M' + P([[26, -9], [29, -9.75], [29, -6.25], [26, -5.5]]) + 'Z', fill: '#2f4a6e' }));
    g.append(sv('path', { d: 'M' + P([[24, 0], [44, -5], [44, -27], [24, -22]]) + 'Z', fill: '#06091a', 'fill-opacity': .22 }));
    // Giebelseite: unten Putz, oben Holz, Giebeldreieck mit Brettern
    g.append(sv('rect', { x: 0, y: -13, width: 24, height: 13, fill: '#f4efe3' }), sv('rect', { x: 0, y: -1.6, width: 24, height: 1.6, fill: '#bdb3a0' }));
    g.append(sv('rect', { x: 0, y: -22, width: 24, height: 9, fill: '#a86a3a' }), sv('path', { d: 'M0 -22H24L12 -31.5Z', fill: '#9a5f34' }));
    for (let i = 1; i < 12; i++) g.append(sv('path', { d: `M${i * 2} -13V${-22 - Math.max(0, 9.5 - Math.abs(i * 2 - 12) * .79)}`, stroke: '#7a4a24', 'stroke-width': .35 }));
    g.append(sv('rect', { x: 10.2, y: -28.6, width: 3.6, height: 3, fill: '#2f4a6e' }), sv('rect', { x: 9.8, y: -25.6, width: 4.4, height: .6, fill: '#f4efe3' }));
    // Fenster mit grünen Läden, Haustür mit Vordach
    const win = (u, v) => g.append(sv('rect', { x: u - 1.6, y: v, width: 1.4, height: 4.4, fill: '#3f7a4a' }), sv('rect', { x: u + 4.2, y: v, width: 1.4, height: 4.4, fill: '#3f7a4a' }), sv('rect', { x: u, y: v, width: 4, height: 4.4, fill: '#f4efe3' }), sv('rect', { x: u + .5, y: v + .5, width: 3, height: 3.4, fill: '#2f4a6e' }), sv('path', { d: `M${u + 2} ${v + .5}v3.4M${u + .5} ${v + 2.2}h3`, stroke: '#f4efe3', 'stroke-width': .35 }));
    win(2.6, -10); win(17.4, -10); win(2.6, -20.6); win(17.4, -20.6);
    g.append(sv('rect', { x: 10, y: -8.4, width: 4, height: 8.4, fill: '#6b4224' }), sv('path', { d: 'M10.6 -7.6h2.8v7M10.6 -4h2.8', stroke: '#4a2e18', 'stroke-width': .35, fill: 'none' }), sv('path', { d: 'M9 -8.8H15L14 -9.8H10Z', fill: '#5a3420' }));
    // Balkon mit Brüstung und Blumenkästen
    g.append(sv('rect', { x: 0, y: -13, width: 24, height: 1.2, fill: '#06091a', 'fill-opacity': .25 }), sv('rect', { x: -2, y: -17.6, width: 28, height: 4.6, fill: '#7a4a24' }));
    for (let i = 0; i < 14; i++) g.append(sv('path', { d: `M${-1.2 + i * 2} -17.2v3.8`, stroke: '#a8743e', 'stroke-width': .7 }));
    g.append(sv('rect', { x: -2, y: -18.2, width: 28, height: .9, fill: '#5a3420' }));
    if (o.flowers !== false) for (let i = 0; i < 14; i++) g.append(sv('circle', { cx: -1.4 + i * 2.05, cy: -18.9 + (i % 2) * .4, r: 1.1, fill: i % 3 ? '#e84a4a' : '#ff8ab0' }), sv('circle', { cx: -.6 + i * 2.05, cy: -18.2, r: .6, fill: '#3f7a32' }));
    // Dach: Ortgang vorn, Dachfläche nach hinten mit Ziegelreihen, Kamin, Schatten unter dem Überstand
    g.append(sv('path', { d: 'M0 -22H24L12 -31.5Z', fill: 'none' }), sv('path', { d: 'M-1 -21.6L12 -31.8L25 -21.6L24 -20.6L12 -30.2L0 -20.6Z', fill: '#06091a', 'fill-opacity': .28 }));
    const roof = [[12, -33], [32, -38], [48, -26], [28, -21]];
    g.append(sv('path', { d: 'M' + P(roof) + 'Z', fill: '#8a3f2a' }));
    for (let i = 1; i < 6; i++) { const t = i / 6, a0 = [12 + 16 * t, -33 + 12 * t], a1 = [32 + 16 * t, -38 + 12 * t]; g.append(sv('path', { d: `M${a0[0]} ${a0[1]}L${a1[0]} ${a1[1]}`, stroke: '#6b2e1e', 'stroke-width': .45 })); }
    g.append(sv('path', { d: 'M' + P(roof) + 'Z', fill: '#fff', 'fill-opacity': .07 }), sv('path', { d: 'M12 -33L32 -38', stroke: '#5a2418', 'stroke-width': .9 }));
    g.append(sv('path', { d: 'M-4.5 -21L12 -33.6L28.5 -21', fill: 'none', stroke: '#5a3420', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }), sv('path', { d: 'M-4.5 -21.8L12 -34.4L28.5 -21.8', fill: 'none', stroke: '#8a5a32', 'stroke-width': .6 }));
    g.append(sv('rect', { x: 24, y: -40, width: 2.6, height: 5, fill: '#e9e3d6' }), sv('rect', { x: 23.6, y: -40.6, width: 3.4, height: .9, fill: '#5a5450' }));
    return g;
  },
  /* Dorfkirche mit Zwiebelturm */
  church(x, y, s = 1) {
    const g = sv('g', { transform: `translate(${x} ${y}) scale(${s})` });
    g.append(sv('ellipse', { cx: 14, cy: 1, rx: 24, ry: 3, fill: '#06091a', 'fill-opacity': .25 }));
    g.append(sv('rect', { x: 8, y: -16, width: 26, height: 16, fill: '#f3ede0' }), sv('rect', { x: 26, y: -16, width: 8, height: 16, fill: '#06091a', 'fill-opacity': .16 }));
    g.append(sv('path', { d: 'M6 -16L21 -26L36 -16Z', fill: '#b04a3c' }), sv('path', { d: 'M21 -26L36 -16H28Z', fill: '#06091a', 'fill-opacity': .2 }));
    [[13, -12], [20, -12], [27, -12]].forEach(([a, b]) => g.append(sv('path', { d: `M${a} ${b + 7}V${b + 1}a1.6 1.6 0 0 1 3.2 0V${b + 7}Z`, fill: '#2f4a6e' })));
    g.append(sv('rect', { x: -2, y: -38, width: 10, height: 38, fill: '#f3ede0' }), sv('rect', { x: 4, y: -38, width: 4, height: 38, fill: '#06091a', 'fill-opacity': .16 }));
    g.append(sv('circle', { cx: 3, cy: -30, r: 2.6, fill: '#f6e7b0', stroke: '#6b5a3a', 'stroke-width': .5 }), sv('path', { d: 'M3 -30v-1.8M3 -30h1.4', stroke: '#3a2a1a', 'stroke-width': .5 }));
    g.append(sv('path', { d: 'M-3 -38H9L7 -41C10 -44 9 -50 3 -53C-3 -50 -4 -44 -1 -41Z', fill: '#4f9a82' }), sv('path', { d: 'M3 -53C9 -50 10 -44 7 -41L9 -38H4Z', fill: '#06091a', 'fill-opacity': .2 }));
    g.append(sv('path', { d: 'M3 -53V-60M1 -58H5', stroke: '#d9b44a', 'stroke-width': .9 }));
    return g;
  },
  /* große Halle, Silo, Biogasanlage, Solardach */
  hall(x, y, w = 60, h = 20, o = {}) {
    const g = sv('g', { transform: `translate(${x} ${y})` });
    g.append(sv('ellipse', { cx: w / 2 + 6, cy: 1, rx: w / 2 + 10, ry: 3.5, fill: '#06091a', 'fill-opacity': .25 }));
    g.append(sv('rect', { x: 0, y: -h, width: w, height: h, fill: '#cdd3db' }));
    for (let i = 1.5; i < w; i += 2) g.append(sv('path', { d: `M${i} ${-h}v${h}`, stroke: (i * 2) % 4 < 2 ? '#e6eaef' : '#9aa3b0', 'stroke-width': .55 }));
    g.append(sv('rect', { x: 0, y: -h, width: w, height: h, fill: '#06091a', 'fill-opacity': .06 }), sv('rect', { x: 0, y: -h, width: w, height: 3, fill: '#06091a', 'fill-opacity': .22 }));
    g.append(sv('rect', { x: 2, y: -h + 4, width: w - 4, height: 2.4, fill: '#bcd6ea' }), ...Array.from({ length: Math.floor((w - 4) / 6) }, (_, i) => sv('path', { d: `M${2 + i * 6} ${-h + 4}v2.4`, stroke: '#8a93a0', 'stroke-width': .4 })));
    g.append(sv('rect', { x: 0, y: -2.2, width: w, height: 2.2, fill: '#a9a59c' }));
    const R = `M-3 ${-h}L${w * .5} ${-h - 10}L${w + 3} ${-h}Z`;
    g.append(sv('path', { d: R, fill: o.solar ? '#24376a' : '#6f7a8c' }), sv('path', { d: `M${w * .5} ${-h - 10}L${w + 3} ${-h}H${w * .5}Z`, fill: '#06091a', 'fill-opacity': .18 }));
    if (o.solar) for (let i = 1; i < 8; i++) g.append(sv('path', { d: `M${-3 + i * (w * .5 + 3) / 8} ${-h - 10 * i / 8}L${w * .5 + i * (w * .5 + 3) / 8} ${-h - 10 + 10 * i / 8}`, stroke: '#6f8fc8', 'stroke-width': .5 }));
    else for (let i = 1; i < 5; i++) g.append(sv('path', { d: `M${-3 + i * (w * .5 + 3) / 5} ${-h - 10 * i / 5}L${w * .5 + i * (w * .5 + 3) / 5} ${-h - 10 + 10 * i / 5}`, stroke: '#5a6474', 'stroke-width': .4 }));
    g.append(sv('path', { d: `M-3.4 ${-h}H${w + 3.4}`, stroke: '#8a93a0', 'stroke-width': 1.2 }));
    const tw = w * .3, tx = w * .35, th = h * .72;
    g.append(sv('rect', { x: tx - 1, y: -th - 1, width: tw + 2, height: th + 1, fill: '#4a5262' }), sv('rect', { x: tx, y: -th, width: tw, height: th, fill: '#6c7685' }));
    for (let v = 1.6; v < th; v += 1.6) g.append(sv('path', { d: `M${tx} ${-v}h${tw}`, stroke: '#4f5866', 'stroke-width': .4 }));
    g.append(sv('rect', { x: w * .78, y: -8, width: 4, height: 8, fill: '#5a6474' }), sv('rect', { x: w * .78 + 3, y: -4.4, width: .6, height: 1, fill: '#e8c84a' }));
    return g;
  },
  silo(x, y, h = 34, r = 6) {
    return sv('g', { transform: `translate(${x} ${y})` }, sv('rect', { x: -r, y: -h, width: 2 * r, height: h, fill: ART._silo || '#dfe4ea' }), sv('rect', { x: r * .2, y: -h, width: r * .8, height: h, fill: '#06091a', 'fill-opacity': .18 }),
      sv('path', { d: `M${-r} ${-h}Q0 ${-h - r * 1.4} ${r} ${-h}Z`, fill: '#aab4c2' }), ...[.25, .5, .75].map(t => sv('path', { d: `M${-r} ${-h * t}h${2 * r}`, stroke: '#9aa3b0', 'stroke-width': .6 })));
  },
  biogas(x, y, r = 14) {
    return sv('g', { transform: `translate(${x} ${y})` }, sv('rect', { x: -r, y: -6, width: 2 * r, height: 6, fill: '#9aa3b0' }), sv('path', { d: `M${-r} -6A${r} ${r * .8} 0 0 1 ${r} -6Z`, fill: '#4f8f5a' }), sv('path', { d: `M0 ${-6 - r * .8}A${r} ${r * .8} 0 0 1 ${r} -6H0Z`, fill: '#06091a', 'fill-opacity': .2 }));
  },
  /* moderne Häuser im Neubaugebiet */
  newhouse(x, y, c = '#f4f1ea', roof = '#3a3f4c', solar = true) {
    const g = sv('g', { transform: `translate(${x} ${y})` });
    g.append(sv('ellipse', { cx: 10, cy: 1, rx: 14, ry: 2.4, fill: '#06091a', 'fill-opacity': .25 }), sv('rect', { x: 0, y: -14, width: 18, height: 14, fill: c }), sv('rect', { x: 12, y: -14, width: 6, height: 14, fill: '#06091a', 'fill-opacity': .12 }));
    g.append(sv('path', { d: 'M-2 -14L9 -21L20 -14Z', fill: roof }));
    if (solar) g.append(sv('path', { d: 'M10 -20.2L18 -15.2H14L7 -19.6Z', fill: '#2a4f9e' }));
    g.append(sv('rect', { x: 2.5, y: -11, width: 5, height: 5, fill: '#2f4a6e' }), sv('rect', { x: 10.5, y: -11, width: 5, height: 5, fill: '#2f4a6e' }), sv('rect', { x: 7, y: -5.5, width: 4, height: 5.5, fill: '#5a4a3a' }));
    return g;
  },
  /* Traktor, Auto, Pferdewagen, Kuh, Heumandl, Rundballen */
  tractor(x, y, s = 1, c = '#2f8a4a', o = {}) {
    const g = sv('g', { transform: `translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})` });
    g.append(sv('ellipse', { cx: 8, cy: 1, rx: 16, ry: 2.4, fill: '#06091a', 'fill-opacity': .3 }));
    g.append(sv('path', { d: 'M-6 -8H14V-14H22V-4H-6Z', fill: c }), sv('path', { d: 'M8 -14V-24H20L22 -14Z', fill: c }), sv('path', { d: 'M10 -22H18.5L20 -15H10Z', fill: '#bfe0f5' }), sv('path', { d: 'M10 -22H13L10 -18Z', fill: '#fff', 'fill-opacity': .6 }));
    g.append(sv('rect', { x: -6, y: -9, width: 14, height: 1.6, fill: '#fff', 'fill-opacity': .25 }), sv('path', { d: 'M0 -8V-15', stroke: '#3a3f4c', 'stroke-width': 1.6 }));
    g.append(sv('circle', { cx: 16, cy: -6, r: 7.5, fill: '#1d2433' }), sv('circle', { cx: 16, cy: -6, r: 3.5, fill: '#e8c84a' }), sv('circle', { cx: -2, cy: -3.5, r: 4.5, fill: '#1d2433' }), sv('circle', { cx: -2, cy: -3.5, r: 2, fill: '#e8c84a' }));
    return g;
  },
  car(x, y, c = '#d94c3d', s = 1, flip = false) {
    return sv('g', { transform: `translate(${x} ${y}) scale(${flip ? -s : s} ${s})` }, sv('ellipse', { cx: 0, cy: 1, rx: 12, ry: 2, fill: '#06091a', 'fill-opacity': .3 }),
      sv('path', { d: 'M-11 -2V-6Q-11 -8 -8 -8L-5 -12H5L9 -8Q12 -8 12 -5V-2Z', fill: c }), sv('path', { d: 'M-4 -11H0V-8H-6.5ZM1 -11H4.5L7.5 -8H1Z', fill: '#bfe0f5' }),
      sv('circle', { cx: -6, cy: -2, r: 2.6, fill: '#1d2433' }), sv('circle', { cx: 7, cy: -2, r: 2.6, fill: '#1d2433' }), sv('rect', { x: 10, y: -6.5, width: 2, height: 1.4, fill: '#fff2b0' }));
  },
  cow(x, y, s = 1, flip = false) {
    const g = sv('g', { transform: `translate(${x} ${y}) scale(${flip ? -s : s} ${s})` });
    g.append(sv('ellipse', { cx: 0, cy: 1, rx: 10, ry: 1.8, fill: '#06091a', 'fill-opacity': .25 }));
    g.append(sv('path', { d: 'M-8 -2V-6M-5 -2V-6M4 -2V-6M7 -2V-6', stroke: '#3a2a1a', 'stroke-width': 1.4 }));
    g.append(sv('path', { d: 'M-9 -6Q-10 -12 -6 -12H6Q9 -12 9 -9V-6Q0 -4 -9 -6Z', fill: '#f4f1ea' }), sv('path', { d: 'M-5 -11Q-2 -8 1 -11Q2 -7 -3 -7Z M3 -8Q6 -10 7 -7Z', fill: '#4a3a2a' }));
    g.append(sv('path', { d: 'M8 -11L13 -13L14 -9Q13 -7 10 -8Z', fill: '#f4f1ea' }), sv('circle', { cx: 12.5, cy: -11, r: .7, fill: '#1d2433' }), sv('path', { d: 'M9.5 -12.5L9 -14.5M11 -13L11.5 -15', stroke: '#d9c89a', 'stroke-width': .8 }), sv('path', { d: 'M-9 -9Q-12 -6 -11 -3', fill: 'none', stroke: '#4a3a2a', 'stroke-width': .7 }));
    return g;
  },
  horsecart(x, y, s = 1) {
    const g = sv('g', { transform: `translate(${x} ${y}) scale(${s})` });
    g.append(sv('ellipse', { cx: 10, cy: 1, rx: 22, ry: 2.2, fill: '#06091a', 'fill-opacity': .25 }));
    g.append(sv('path', { d: 'M-10 -8H12L10 -3H-8Z', fill: '#a86a3a' }), sv('path', { d: 'M-9 -8Q-2 -16 10 -8Z', fill: '#e8c86a' }), sv('circle', { cx: -4, cy: -2, r: 3.2, fill: 'none', stroke: '#5a3420', 'stroke-width': 1.2 }), sv('circle', { cx: 7, cy: -2, r: 3.2, fill: 'none', stroke: '#5a3420', 'stroke-width': 1.2 }));
    g.append(sv('path', { d: 'M12 -6H18', stroke: '#5a3420', 'stroke-width': .9 }));
    g.append(sv('path', { d: 'M18 -1V-6M21 -1V-6M27 -1V-6M30 -1V-6', stroke: '#5a3420', 'stroke-width': 1.3 }), sv('path', { d: 'M17 -6Q17 -11 22 -11H28Q31 -11 31 -8L35 -14L37 -12L33 -6Q32 -5 30 -5H18Z', fill: '#8a5a32' }), sv('path', { d: 'M33 -13L36 -10', stroke: '#3a2412', 'stroke-width': 1.5 }));
    return g;
  },
  heumandl(x, y, s = 1) {
    return sv('g', { transform: `translate(${x} ${y}) scale(${s})` }, sv('ellipse', { cx: 1, cy: 1, rx: 6, ry: 1.5, fill: '#06091a', 'fill-opacity': .25 }), sv('path', { d: 'M-5 0Q-6 -8 0 -14Q6 -8 5 0Z', fill: '#d9b44a' }), sv('path', { d: 'M0 -14Q6 -8 5 0H1Q3 -8 0 -14Z', fill: '#06091a', 'fill-opacity': .18 }), sv('path', { d: 'M0 -14V-17', stroke: '#6b4a2a', 'stroke-width': 1 }));
  },
  bale(x, y, s = 1) {
    return sv('g', { transform: `translate(${x} ${y}) scale(${s})` }, sv('ellipse', { cx: 1, cy: 1, rx: 8, ry: 1.6, fill: '#06091a', 'fill-opacity': .25 }), sv('rect', { x: -6, y: -9, width: 12, height: 9, rx: 2, fill: '#eef2f6' }), sv('ellipse', { cx: -6, cy: -4.5, rx: 2.5, ry: 4.5, fill: '#d6dde6' }), sv('path', { d: 'M-2 -9V0M3 -9V0', stroke: '#b8c2cf', 'stroke-width': .6 }));
  },
  /* dunkles Schild mit heller Schrift für Beschriftungen auf Fotos und Landschaften */
  tag(x, y, t, a = 'middle') {
    return sv('text', { x, y, 'text-anchor': a, style: 'font:600 10.5px var(--f-body);fill:#f1f4fc;paint-order:stroke;stroke:#0d1630;stroke-opacity:.75;stroke-width:3px;stroke-linejoin:round;letter-spacing:.01em', html: t });
  },
  /* Textschild oben links: Titel und drei Zeilen auf dunkler Tafel */
  plate(g, x = 18, y = 18, w = 250, lines = 4) {
    const r = sv('rect', { x, y, width: w, height: 18 + lines * 17, rx: 8, fill: '#0d1630', 'fill-opacity': .8 });
    g.append(r); return r;
  }
});

/* ===== Labor im Stil der Chemie-Demonstrationsexperimente: dunkler Grund, Metall, Glas, feine Schrift ===== */
ART.lab = {
  defs(svg) {
    const L = (n, st, v) => ART.defs(svg, sv('linearGradient', { id: ART.id(svg, n), x1: 0, y1: 0, x2: v ? 0 : 1, y2: v ? 1 : 0 }, ...st.map(([o, c, a = 1]) => sv('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }))));
    if (svg.querySelector('#' + ART.id(svg, 'lbk'))) return;
    L('lbk', [[0, '#232c4d'], [1, '#121931']], 1); L('lst', [[0, '#5f6779'], [.5, '#dfe4ee'], [1, '#596173']]); L('lsth', [[0, '#5f6779'], [.5, '#dfe4ee'], [1, '#596173']], 1);
    L('lgl', [[0, '#fff', .26], [.12, '#fff', .05], [.85, '#fff', .03], [1, '#fff', .18]]);
  },
  u: (svg, n) => `url(#${ART.id(svg, n)})`,
  bench(svg, y = 200) { return sv('g', {}, sv('rect', { x: 0, y, width: 420, height: 50, fill: ART.lab.u(svg, 'lbk') }), sv('path', { d: `M0 ${y}H420`, stroke: '#3a4670' })); },
  stand(svg, x, top, y = 200, left = false) { return sv('g', {}, sv('rect', { x: left ? x - 40 : x - 20, y: y - 6, width: 60, height: 8, rx: 2, fill: ART.lab.u(svg, 'lsth') }), sv('rect', { x: x - 3, y: top, width: 6, height: y - 4 - top, rx: 2, fill: ART.lab.u(svg, 'lst') })); },
  bar(svg, x1, x2, y) { return sv('rect', { x: x1, y: y - 3, width: x2 - x1, height: 6, rx: 2, fill: ART.lab.u(svg, 'lsth') }); },
  clamp(x, y) { return sv('rect', { x: x - 6, y: y - 6, width: 12, height: 12, rx: 2, fill: '#3b4256', stroke: '#8a93a6' }); },
  glassStroke: { fill: 'none', stroke: '#d6e6ff', 'stroke-opacity': .7, 'stroke-width': 1.5 },
  /* Beschriftung wie im Chemie-Labor: klein, hell, ohne Kasten */
  text(x, y, t, a = 'middle', sz = 10, c = '#c8d2ea', w = 500) { return sv('text', { x, y, 'text-anchor': a, style: `font:${w} ${sz}px var(--f-body);fill:${c}`, html: t }); },
  /* Bildunterschrift in einem dunklen Balken */
  caption(svg, t, y = 222) {
    const g = sv('g'); g.append(sv('rect', { x: 10, y, width: 400, height: 22, rx: 4, fill: '#1c2547', stroke: '#2f3a66' }));
    const tx = ART.lab.text(210, y + 15, t, 'middle', 11, '#dfe6f5', 500); g.append(tx); g.set = s => { tx.textContent = s; tx.style.fontSize = '11px'; try { const w = tx.getComputedTextLength(); if (w > 384) tx.style.fontSize = (11 * 384 / w).toFixed(2) + 'px'; } catch (e) {} }; return g;
  }
};