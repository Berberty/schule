'use strict';/*teil*/


/* >>> grafik.js */
/* Aufgewertete Halle, Fassung H Nachtschicht (Norbert 22.12.2026): Licht von links oben, Regale mit Höhe, Schlagschatten, polierter Boden, Roboter mit Kanten und Scheinwerfer.
   window.GRAF = 'nacht' (gewählt) oder 'tag' (helle Halle, Vorschlag G). Keine Filter, damit nichts ruckelt. */
function grHalle(s, o, g) {
  const { x0, y0, W, H, u, c, rr, cx, cy, hid } = g, N = window.GRAF === 'nacht', wall = new Set((o.walls || []).map(q => q.join()));
  const R = (p, x, y, w, h, f, a = {}) => { const e = sv('rect', Object.assign({ x, y, width: w, height: h, fill: f }, a)); p.append(e); return e; };
  const D = (p, d, f, a = {}) => { const e = sv('path', Object.assign({ d, fill: f }, a)); p.append(e); return e; };
  const lin = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${hid}${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([k, q, op]) => `<stop offset="${k}" stop-color="${q}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>`;
  const rad = (id, st) => `<radialGradient id="${hid}${id}">${st.map(([k, q, op]) => `<stop offset="${k}" stop-color="${q}" stop-opacity="${op}"/>`).join('')}</radialGradient>`;
  const U = k => `url(#${hid}${k})`, d = sv('defs'); s.append(d);
  let dots = ''; for (let i = 0; i < 34; i++) dots += `<circle cx="${(i * 97) % 53}" cy="${(i * 61 + 11) % 53}" r="${.35 + (i % 3) * .3}" fill="${i % 2 ? '#fff' : '#000'}" opacity="${i % 2 ? .07 : .15}"/>`;
  d.innerHTML = `<pattern id="${hid}n" width="53" height="53" patternUnits="userSpaceOnUse">${dots}</pattern>
   <pattern id="${hid}z" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#1a1e29"/><rect width="4" height="8" fill="${N ? '#d79f1c' : '#f0b622'}"/></pattern>`
   + lin('f', N ? [[0, '#28324c'], [1, '#141a2b']] : [[0, '#66748f'], [1, '#47536d']], .6, 1)
   + lin('w', N ? [[0, '#3c4865'], [.5, '#283149'], [1, '#1a2133']] : [[0, '#8e9bb5'], [.5, '#64718c'], [1, '#48536b']], .5, 1)
   + lin('k', [[0, '#e8b378'], [1, '#c98a49']], 1, 1) + lin('kf', [[0, '#a86f36'], [1, '#7d4e22']])
   + lin('t', [[0, '#f7e3b8'], [1, '#dcb97c']], 1, 1)
   + lin('o', [[0, '#ffad52'], [.45, '#f08a24'], [1, '#b85c0c']]) + lin('b', [[0, '#86aeff'], [.4, '#4675e0'], [1, '#22408f']], 1, 1)
   + lin('in', [[0, '#3a2c1f'], [1, '#17110c']]) + lin('g', [[0, '#7cf0b4'], [1, '#27a567']])
   + lin('sr', [[0, '#000', .5], [1, '#000', 0]], 1, 0) + lin('su', [[0, '#000', .5], [1, '#000', 0]])
   + lin('gl', [[0, '#fff', 0], [.5, '#fff', N ? .05 : .13], [1, '#fff', 0]], 1, 0)
   + rad('l', N ? [[0, '#ffd48a', .42], [.45, '#ffbf66', .16], [1, '#ffb450', 0]] : [[0, '#ffffff', .26], [1, '#ffffff', 0]])
   + rad('m', [[0, '#ffe27a', .75], [.55, '#ffc52e', .28], [1, '#ffc52e', 0]]) + rad('zg', [[0, '#4fe09a', .6], [1, '#4fe09a', 0]]);
  /* Hallenwand mit Fase und Absperrband */
  R(s, x0 - 11, y0 - 11, W + 22, H + 22, U('w'), { rx: 8, stroke: '#0e1322', 'stroke-width': 1.5 });
  R(s, x0 - 9.5, y0 - 9.5, W + 19, H + 19, 'none', { rx: 7, stroke: '#fff', 'stroke-width': .8, opacity: .28 });
  R(s, x0 - 4, y0 - 4, W + 8, H + 8, U('z'));
  /* Boden */
  R(s, x0, y0, W, H, U('f'));
  for (let i = 0; i < c; i++) for (let j = 0; j < rr; j++) { const k = (i * 7 + j * 5) % 4; if (k) R(s, x0 + i * u, y0 + j * u, u, u, k % 2 ? '#fff' : '#000', { opacity: k % 2 ? .025 : .06 }); }
  R(s, x0, y0, W, H, U('n'));
  const cl = sv('clipPath', { id: hid + 'cl' }); cl.append(sv('rect', { x: x0, y: y0, width: W, height: H })); d.append(cl);
  const lg = sv('g', { 'clip-path': U('cl') }), nl = Math.max(2, Math.round(c / 3));
  for (let k = 0; k < nl; k++) { const lx = x0 + (k + .5) * W / nl; D(lg, `M${lx - u * .5} ${y0}h${u * .8}l${-u * .9} ${H}h${-u * .8}Z`, U('gl')); lg.append(sv('ellipse', { cx: lx, cy: y0 + H * (k % 2 ? .3 : .62), rx: u * (N ? 2 : 2.2), ry: u * (N ? 1.7 : 1.6), fill: U('l') })); }
  s.append(lg);
  for (let i = 1; i < c; i++) { R(s, x0 + i * u - .6, y0, 1.2, H, '#0c1120', { opacity: .42 }); R(s, x0 + i * u + .6, y0, .6, H, '#fff', { opacity: .1 }); }
  for (let j = 1; j < rr; j++) { R(s, x0, y0 + j * u - .6, W, 1.2, '#0c1120', { opacity: .42 }); R(s, x0, y0 + j * u + .6, W, .6, '#fff', { opacity: .1 }); }
  R(s, x0, y0, W, u * .22, U('su'), { opacity: .7 }); R(s, x0, y0, u * .2, H, U('sr'), { opacity: .6 });
  /* Schlagschatten der Regale nach rechts unten */
  (o.walls || []).forEach(([i, j]) => { const x = x0 + i * u, y = y0 + j * u, l = u * .34;
    if (i + 1 < c && !wall.has([i + 1, j].join())) D(s, `M${x + u} ${y + u * .1}l${l} ${l * .7}V${y + u + (j + 1 < rr && !wall.has([i, j + 1].join()) ? l * .4 : 0)}H${x + u}Z`, U('sr'));
    if (j + 1 < rr && !wall.has([i, j + 1].join())) D(s, `M${x + u * .06} ${y + u}H${x + u}l${i + 1 < c ? l * .5 : 0} ${l}H${x + l * .7}Z`, U('su')); });
  /* Karton: Deckfläche, Vorderseite, Klebeband, Etikett */
  const karton = (p, x, y, w, h, lab, rot) => { const f = Math.min(h * .3, w * .3), b = sv('g', rot ? { transform: `rotate(${rot} ${x + w / 2} ${y + h / 2})` } : {}), t = h - f;
    R(b, x, y + t - .5, w, f + .5, U('kf'), { rx: .8 }); R(b, x, y, w, t, U('k'), { rx: .9, stroke: '#7a4a1e', 'stroke-width': .5 });
    D(b, `M${x + .7} ${y + t - .8}V${y + .7}H${x + w - .7}`, 'none', { stroke: '#ffe3b8', 'stroke-width': .8, opacity: .75 });
    R(b, x + w * .43, y, w * .14, t, U('t')); R(b, x + w * .43, y + t, w * .14, f * .55, '#c79f62');
    if (lab && w > 9) { const lw = w * .28, lh = t * .32, lx = x + w * .08, ly = y + t - lh - t * .1; R(b, lx, ly, lw, lh, '#fbfcff', { rx: .4 }); for (let q = 0; q < 5; q++) R(b, lx + lw * (.12 + q * .16), ly + lh * .2, lw * (q % 2 ? .06 : .1), lh * .6, '#1b2030'); }
    p.append(b); };
  /* Regale mit Höhe: Fachboden oben, Vorderseite unten, orange Traversen, blaue Pfosten */
  (o.walls || []).forEach(([i, j]) => { const x = x0 + i * u, y = y0 + j * u, p = sv('g'), m = u * .07, X = x + m, w = u - 2 * m, Y = y + m * .7, vh = u * .2, th = u - m * 1.6 - vh;
    R(p, x + .8, y + .8, u - 1.6, u - 1.6, U('z'), { opacity: .8 });
    R(p, X, Y, w, th + vh, U('in'), { rx: 1 });
    const seed = (i * 31 + j * 17) % 4, K = (a, b, ww, hh, r) => karton(p, X + w * a, Y + th * b, w * ww, th * hh, ww > .3, r);
    if (seed === 0) { K(.1, .05, .38, .46, -2); K(.52, .07, .38, .44, 1.5); K(.2, .5, .6, .48); }
    else if (seed === 1) { K(.1, .04, .8, .46); K(.1, .53, .38, .45, 2); K(.52, .52, .38, .46, -1.5); }
    else if (seed === 2) { K(.1, .05, .38, .92); K(.53, .05, .37, .45, -2); K(.53, .52, .37, .46); }
    else K(.13, .06, .74, .9);
    const fy = Y + th; [[.1, .24], [.37, .26], [.66, .24]].forEach(([a, ww], q) => { R(p, X + w * a, fy + vh * .3, w * ww, vh * .5, q % 2 ? '#8d5b2b' : '#9c6732', { rx: .5 }); R(p, X + w * (a + ww * .42), fy + vh * .3, w * ww * .16, vh * .5, '#b98f55'); });
    R(p, X, fy - u * .015, w, vh * .34, U('o'), { rx: .8 }); R(p, X, fy + vh * .76, w, vh * .28, U('o'), { rx: .8 }); R(p, X, Y - u * .01, w, u * .055, U('o'), { rx: .8 });
    [X - u * .02, X + w - u * .06].forEach(a => { R(p, a, Y - u * .02, u * .08, th + vh + u * .04, U('b'), { rx: 1, stroke: '#14265c', 'stroke-width': .5 }); [.2, .45, .7, .9].forEach(q => p.append(sv('circle', { cx: a + u * .04, cy: Y + (th + vh) * q, r: u * .011, fill: '#0d1a44' }))); });
    s.append(p); });
  /* Ziel: Rollenbahn mit Leuchtrahmen */
  if (o.goal) { const gx = cx(o.goal[0]), gy = cy(o.goal[1]), h = u / 2 - 2; s.append(sv('circle', { class: 'gx-glow', cx: gx, cy: gy, r: u * .72, fill: U('zg') }));
    R(s, gx - h, gy - h, 2 * h, 2 * h, '#12352a', { rx: 3, opacity: .85 }); R(s, gx - h, gy - h, 2 * h, 2 * h, 'none', { rx: 3, stroke: '#4fe09a', 'stroke-width': 2.2 });
    const bw = h * .95, bx = gx + h - bw - 2, by = gy - h + 3, bh = 2 * h - 6; R(s, bx + 2, by + 3, bw, bh, '#000', { opacity: .4, rx: 2 }); R(s, bx, by, bw, bh, U('w'), { rx: 2, stroke: '#0e1322', 'stroke-width': .8 });
    const nr = 6; for (let q = 0; q < nr; q++) { const ry = by + 2 + q * (bh - 4) / nr, hh = (bh - 4) / nr - 1.1; R(s, bx + bw * .16, ry, bw * .68, hh, '#2a3247', { rx: 1 }); R(s, bx + bw * .16, ry + hh * .12, bw * .68, hh * .34, '#dfe7f6', { rx: .8, opacity: .8 }); }
    s.append(sv('circle', { class: 'gx-led', cx: bx + bw / 2, cy: by, r: 2.6, fill: '#7cf0b4' }));
    const ax = gx - h * .5; D(s, `M${ax - h * .3} ${gy}H${ax + h * .25}M${ax} ${gy - h * .26}L${ax + h * .28} ${gy}L${ax} ${gy + h * .26}`, 'none', { stroke: '#eafff3', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); }
  /* Pakete zum Abholen: Leuchtkreis, darauf der Karton mit Schatten */
  const coins = {};
  (o.marks || []).forEach(([i, j]) => { const p = sv('g'), z = u * .46, X = cx(i), Y = cy(j);
    s.append(sv('circle', { cx: X, cy: Y, r: u * .39, fill: 'none', stroke: '#ffd45c', 'stroke-width': 1.4, 'stroke-dasharray': '4 3', opacity: .8 }));
    p.append(sv('circle', { class: 'gx-glow', cx: X, cy: Y, r: u * .5, fill: U('m') })); p.append(sv('ellipse', { cx: X + z * .16, cy: Y + z * .42, rx: z * .58, ry: z * .2, fill: '#000', opacity: .38 }));
    karton(p, X - z / 2, Y - z * .52, z, z, true, (i * 13 + j * 7) % 3 * 3 - 3); s.append(p); coins[i + ',' + j] = p; });
  return coins;
}
function grRobot(s, u) {
  const k = 'grr' + (++GXID), R = u * .46, N = window.GRAF === 'nacht', q = v => (v * R).toFixed(2);
  const lg = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${k}${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([a, c, op]) => `<stop offset="${a}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>`;
  const r = (x, y, w, h, rx, f, a = '') => `<rect x="${q(x)}" y="${q(y)}" width="${q(w)}" height="${q(h)}" rx="${q(rx)}" fill="${f}" ${a}/>`;
  const outer = sv('g'), sh = sv('g'), bod = sv('g'); sh.innerHTML = [[1, .16], [.95, .2], [.88, .22]].map(([m, op]) => `<rect x="${q(-m + .1)}" y="${q(-m + .16)}" width="${q(2 * m)}" height="${q(2 * m)}" rx="${q(.3)}" fill="#000" opacity="${op}"/>`).join('');
  bod.innerHTML = `<defs>${lg('b', [[0, '#ffb75e'], [.45, '#f58a1f'], [1, '#c45f0a']], 1, 1)}${lg('g', [[0, '#4b556d'], [1, '#161b29']], 1, 1)}${lg('m', [[0, '#ffffff'], [.5, '#aeb9cf'], [1, '#5d6880']], 1, 1)}${lg('l', [[0, '#fff3c0', N ? .75 : .5], [1, '#fff3c0', 0]], 1, 0)}
   <pattern id="${k}z" width="${q(.3)}" height="${q(.3)}" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="${q(.3)}" height="${q(.3)}" fill="#ffc52e"/><rect width="${q(.13)}" height="${q(.3)}" fill="#1a1e29"/></pattern></defs>
  <path d="M${q(.85)} ${q(-.34)}L${q(N ? 2.7 : 1.9)} ${q(N ? -1 : -.72)}Q${q(N ? 3 : 2.1)} 0 ${q(N ? 2.7 : 1.9)} ${q(N ? 1 : .72)}L${q(.85)} ${q(.34)}Z" fill="url(#${k}l)"/>
  ${r(-.62, -.99, .42, .16, .05, '#0b0e16')}${r(.2, -.99, .42, .16, .05, '#0b0e16')}${r(-.62, .83, .42, .16, .05, '#0b0e16')}${r(.2, .83, .42, .16, .05, '#0b0e16')}
  ${r(-.91, -.91, 1.82, 1.82, .22, `url(#${k}z)`, `stroke="#0e1220" stroke-width="${q(.04)}"`)}
  ${r(-.76, -.76, 1.52, 1.52, .18, `url(#${k}b)`, `stroke="#7a3a08" stroke-width="${q(.035)}"`)}
  <path d="M${q(-.7)} ${q(.55)}V${q(-.56)}Q${q(-.7)} ${q(-.7)} ${q(-.56)} ${q(-.7)}H${q(.55)}" fill="none" stroke="#ffe6c0" stroke-width="${q(.05)}" stroke-linecap="round" opacity=".85"/>
  ${[[-.6, -.6], [-.6, .6], [.42, -.6], [.42, .6]].map(([x, y]) => `<circle cx="${q(x)}" cy="${q(y)}" r="${q(.06)}" fill="#6b3206"/><circle cx="${q(x - .015)}" cy="${q(y - .015)}" r="${q(.035)}" fill="#ffd9a6"/>`).join('')}
  <circle r="${q(.54)}" cx="0" cy="0" fill="#8a4206" opacity=".55"/>
  <g data-lift><circle r="${q(.49)}" fill="url(#${k}m)"/><circle r="${q(.43)}" fill="url(#${k}g)"/>
  <g data-hub>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${q(.13 * Math.cos(i * Math.PI / 3))} ${q(.13 * Math.sin(i * Math.PI / 3))}L${q(.38 * Math.cos(i * Math.PI / 3 + .28))} ${q(.38 * Math.sin(i * Math.PI / 3 + .28))}" stroke="#8b97b3" stroke-width="${q(.06)}" stroke-linecap="round"/>`).join('')}</g>
  <circle r="${q(.14)}" fill="url(#${k}m)" stroke="#0d1630" stroke-width="${q(.02)}"/></g>
  ${r(.54, -.44, .19, .88, .08, '#0f131f', `stroke="#3a4560" stroke-width="${q(.02)}"`)}
  ${[-.3, .3].map(y => `<circle cx="${q(.635)}" cy="${q(y)}" r="${q(.1)}" fill="#ffe9a0" opacity=".5"/><circle cx="${q(.635)}" cy="${q(y)}" r="${q(.065)}" fill="#fffdf0"/>`).join('')}
  <circle class="gx-led" cx="${q(.635)}" cy="0" r="${q(.07)}" fill="#5cf0a4"/>`;
  outer.append(sh, bod); s.append(outer);
  const hub = bod.querySelector('[data-hub]'), lift = bod.querySelector('[data-lift]'), cargo = sv('g', { opacity: 0 });
  cargo.innerHTML = `${r(-.36, -.3, .76, .76, .05, '#000', 'opacity=".35"')}${r(-.38, .2, .76, .2, .04, '#8a5626')}${r(-.38, -.38, .76, .6, .04, '#d99d5e', `stroke="#7a4a1e" stroke-width="${q(.03)}"`)}${r(-.06, -.38, .12, .6, 0, '#f0d6a4')}`; lift.append(cargo);
  const cnt = sv('text', { x: 0, y: R * .1, 'text-anchor': 'middle', style: `font:800 ${R * .46}px var(--f-display,sans-serif)`, fill: '#2b1808', opacity: 0 }); lift.append(cnt);
  return { outer, bod, r: R, load(n) { cargo.setAttribute('opacity', n > 0 ? 1 : 0); cnt.setAttribute('opacity', n > 1 ? 1 : 0); cnt.textContent = n; },
    pose(x, y, a, bob, rl, rr) { outer.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`); bod.setAttribute('transform', `rotate(${a.toFixed(1)})`); if (rl != null) hub.setAttribute('transform', `rotate(${(((rl + rr) * 3) % 360).toFixed(1)})`); lift.setAttribute('transform', `scale(${(1 + (bob || 0)).toFixed(3)})`); } };
}
window.GRAF = window.GRAF || 'nacht'; gxHallB = grHalle; gxRobot = grRobot;
/* <<< grafik.js */

/* ===== App: Zustand, Ablauf, Auswertung ===== */
/* Prüfansicht: true = alle Folien offen, Weiter ohne Lösen. Für die Schüler auf false setzen. */
const OPEN = false;