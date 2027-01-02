'use strict';/*teil*/

/* ---------- Szenen ---------- */
const SZ = {
  /* Bildzeichen nebeneinander, Antippen: Licht, Sprung, Bildzeile */
  tap(ctx, o) {
    const W = 420, H = 210, n = o.items.length, s = board(ctx, W, H, o.alt || o.items.map(i => i[1]).join(', '));
    grund(ctx, s, W, H, o.bg || 'nacht', o.seed || 5); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const step = W / n, base = H * .82, ws = [];
    o.items.forEach(([m, lab, cap, k], i) => {
      const x = step * (i + .5), h = halo(s, x, base - 40, 50), w = mo(s, m, x, base, (k || 1) * (n > 4 ? .62 : n > 3 ? .72 : .85)); ws.push(w);
      const t = tx(s, x, H - 8, lab, 'sm'); t.setAttribute('style', 'font-weight:700');
      const hit = sv('rect', { x: x - step / 2, y: 0, width: step, height: H, fill: 'transparent' }); s.append(hit);
      tap(hit, () => { s.querySelectorAll('.halo-on').forEach(e => { e.style.opacity = 0; e.classList.remove('halo-on'); }); h.style.opacity = 1; h.classList.add('halo-on'); hupf(ctx, w); ctx.cap(cap || lab); }, lab);
    });
    schweb(ctx, ws, 1.6, 1.1); return s;
  },
  /* Ein Bildzeichen im Dunkeln, Regler bringt Licht */
  licht(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || o.label || 'Ein Bild im Dunkeln wird hell');
    grund(ctx, s, W, H, o.bg || 'nacht', o.seed || 9);
    const gl = put(s, `<circle cx="${W / 2}" cy="${H * .5}" r="120" fill="${U('glow')}"/>`), w = mo(s, o.m, W / 2, H * .86, o.k || 1.2);
    const dk = put(s, `<rect width="${W}" height="${H}" fill="#02040c"/>`); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const set = v => { const k = v / 10; dk.setAttribute('opacity', (0.86 * (1 - k)).toFixed(2)); gl.setAttribute('opacity', k.toFixed(2)); gl.setAttribute('transform', `translate(${W / 2} ${H * .5}) scale(${(0.3 + 0.7 * k).toFixed(2)}) translate(${-W / 2} ${-H * .5})`); ctx.cap(v === 10 ? (o.cap || '') : ''); };
    slider(ctx, { label: o.label || 'Licht', min: 0, max: 10, step: 1, value: 3, fmt: v => v * 10 + ' %', on: set }); set(3); schweb(ctx, [w], 1.4, 1); return s;
  },
  /* Zeitleiste mit Ereignissen */
  zeit(ctx, o) {
    const W = 420, H = 210, n = o.ev.length, s = board(ctx, W, H, o.alt || 'Zeitleiste: ' + o.ev.map(e => e[0]).join(', '));
    grund(ctx, s, W, H, o.bg || 'dunkel'); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const X = i => 30 + i * (W - 60) / Math.max(1, n - 1), Y = H - 40;
    put(s, `<path d="M20 ${Y}H${W - 20}" stroke="${U('gold')}" stroke-width="3"/><path d="M${W - 24} ${Y - 5}l8 5 -8 5" fill="#ffd75e"/>`);
    const dots = o.ev.map((e, i) => { const d = sv('circle', { cx: X(i), cy: Y, r: 6, fill: '#3f44a0', stroke: '#ffd75e', 'stroke-width': 1.5 }); s.append(d); const lg = e[0].length > 9, t = tx(s, lg && !i ? 8 : lg && i === n - 1 ? W - 8 : X(i), Y + 22, e[0], 'sm', lg && !i ? 'start' : lg && i === n - 1 ? 'end' : 'middle'); t.setAttribute('style', 'font-weight:700'); return d; });
    const pics = o.ev.map((e, i) => { const w = mo(s, e[1], W / 2, Y - 22, e[3] || .95); w.style.transition = 'opacity .45s'; w.style.opacity = 0; return w; });
    const set = v => { dots.forEach((d, i) => d.setAttribute('fill', i <= v ? '#ffd75e' : '#3f44a0')); pics.forEach((p, i) => { p.style.opacity = i === v ? 1 : 0; }); ctx.cap(o.ev[v][2] || o.ev[v][0]); };
    slider(ctx, { label: o.label || 'Zeit', min: 0, max: n - 1, step: 1, value: 0, fmt: v => o.ev[v][0], on: set }); set(0); return s;
  },
  /* Osterdatum: Frühlingsanfang, erster Vollmond, Sonntag danach – Kalenderstreifen mit Mondphasen */
  osterdatum(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, o.alt || 'Kalender vom 21. März bis 25. April mit Mondphasen. Ostern ist am Sonntag nach dem ersten Frühlingsvollmond.');
    grund(ctx, s, W, H, 'nacht', 9); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const J = { 2027: [1, 7], 2028: [19, 26], 2029: [9, 11] }, JA = Object.keys(J).map(Number);
    const N = 36, X0 = 12, CW = 11, CY = 170, X = i => X0 + i * CW;
    const dat = i => i < 11 ? `${21 + i}. März` : `${i - 10}. April`;
    put(s, `<path d="M0 150Q60 136 130 146T260 142T420 140V230H0Z" fill="#0d1326"/><path d="M0 150Q60 136 130 146T260 142T420 140" stroke="#3f44a0" stroke-width="1.5" fill="none"/>`);
    put(s, `<g transform="translate(${X(0) + CW / 2} ${CY - 12})"><circle r="11" fill="${U('glow')}"/><circle r="4.5" fill="#ffd75e"/>` + Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return `<path d="M${(6.5 * Math.cos(a)).toFixed(1)} ${(6.5 * Math.sin(a)).toFixed(1)}L${(9 * Math.cos(a)).toFixed(1)} ${(9 * Math.sin(a)).toFixed(1)}" stroke="#ffd75e" stroke-width="1.4" stroke-linecap="round"/>`; }).join('') + '</g>');
    const jahrT = tx(s, W - 14, 30, '', 'lg'); jahrT.setAttribute('style', 'font-weight:800;text-anchor:end;opacity:.85');
    const cells = Array.from({ length: N }, (_, i) => sv('rect', { x: X(i) + 1, y: CY, width: CW - 2, height: 20, rx: 2 }));
    cells.forEach(c => s.append(c));
    const so = put(s, ''), vmMark = put(s, ''), grabG = sv('g', {}); s.append(grabG);
    [[0, '21. März'], [11, '1. April'], [35, '25. April']].forEach(([i, t]) => { const e = tx(s, X(i) + CW / 2, CY + 36, t, 'sm'); e.setAttribute('style', `text-anchor:${i ? (i === 35 ? 'end' : 'middle') : 'start'};opacity:.8`); });
    { const e = tx(s, X(0), CY + 51, 'Frühlingsanfang', 'sm'); e.setAttribute('style', 'text-anchor:start;fill:#ffd75e;font-weight:700'); }
    const mondG = sv('g', {}); s.append(mondG);
    const cur = put(s, `<path d="M0 -6L-5 -13H5Z" fill="#ffd75e"/><rect x="-${CW / 2}" y="0" width="${CW}" height="20" rx="2" fill="none" stroke="#fff" stroke-width="2"/>`);
    const curT = tx(s, 0, 0, '', 'sm'); curT.setAttribute('style', 'font-weight:700;paint-order:stroke;stroke:#0c0640;stroke-width:3px');
    const mond = (p, r) => { const k = Math.cos(2 * Math.PI * p), lit = `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${(Math.abs(k) * r).toFixed(2)} ${r} 0 0 ${k > 0 ? 0 : 1} 0 ${-r}Z`;
      return `<circle r="${r * 1.9}" fill="${U('glow')}" opacity="${(0.15 + 0.85 * (1 - Math.abs(2 * p - 1) * 2 > 0 ? 1 - Math.abs(2 * p - 1) : 0)).toFixed(2)}"/><circle r="${r}" fill="#1c2440" stroke="#3a4670"/><path d="${lit}" fill="#f3efe0" transform="${p > 0.5 ? 'scale(-1 1)' : ''}"/><circle cx="${-r * .3}" cy="${-r * .25}" r="${r * .16}" fill="#000" opacity=".08"/><circle cx="${r * .35}" cy="${r * .3}" r="${r * .12}" fill="#000" opacity=".08"/>`; };
    let J0 = 2027, tag = 0;
    const draw = () => {
      const [vm, os] = J[J0], ph = i => ((0.5 + (i - vm) / 29.53) % 1 + 1) % 1;
      cells.forEach((c, i) => { const sun = new Date(Date.UTC(J0, 2, 21 + i)).getUTCDay() === 0, vor = i <= tag;
        c.setAttribute('fill', i === os && vor ? '#ffd75e' : vor ? (sun ? '#3d5aa8' : '#3f44a0') : '#151d38');
        c.setAttribute('stroke', sun ? '#ffd75e' : 'none'); c.setAttribute('stroke-width', sun ? 1.2 : 0); });
      so.innerHTML = cells.map((_, i) => new Date(Date.UTC(J0, 2, 21 + i)).getUTCDay() === 0 ? `<text x="${X(i) + CW / 2}" y="${CY + 14}" text-anchor="middle" font-size="9" font-weight="700" fill="${i === os && i <= tag ? '#0d1630' : '#ffd75e'}">S</text>` : '').join('');
      vmMark.innerHTML = tag >= vm ? `<g transform="translate(${X(vm) + CW / 2} ${CY - 12})">${mond(0.5, 5)}</g>` : '';
      const x = Math.max(36, X(tag) + CW / 2), y = 50 + 40 * Math.pow((x - W / 2) / (W / 2), 2);
      mondG.innerHTML = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${mond(ph(tag), 22)}</g>`;
      cur.setAttribute('transform', `translate(${x} ${CY})`);
      curT.setAttribute('x', Math.min(W - 40, Math.max(40, x))); curT.setAttribute('y', CY - 26); curT.textContent = tag === vm ? 'Vollmond' : '';
      grabG.innerHTML = ''; if (tag >= os) { const g = mo(grabG, 'grabOffenK', Math.min(W - 70, Math.max(70, X(os) + CW / 2)), 138, .3); g.style.opacity = 1; }
      jahrT.textContent = J0;
      ctx.cap(`${dat(tag)} ${J0}: ` + (tag < vm ? 'Noch kein Vollmond seit Frühlingsanfang.' : tag === vm ? 'Erster Vollmond im Frühling!' : tag < os ? 'Jetzt kommt es auf den nächsten Sonntag an.' : tag === os ? 'Sonntag nach dem Vollmond: Ostern!' : `Ostern war am ${dat(os)}.`));
    };
    const sl = slider(ctx, { label: 'Tag', min: 0, max: N - 1, step: 1, value: 0, fmt: v => dat(v), on: v => { tag = v; draw(); } });
    sbtn(ctx, 'Anderes Jahr', b => { J0 = JA[(JA.indexOf(J0) + 1) % JA.length]; b.textContent = `Jahr ${J0} · weiter`; draw(); });
    draw(); return s;
  },
  /* Weg durch Orte, Regler bewegt das Licht */
  weg(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || 'Weg: ' + o.orte.map(p => p[0]).join(', '));
    grund(ctx, s, W, H, o.bg || 'wueste', o.seed || 4); if (o.marke) fachMarke(s, 8, 8, o.marke);
    if (o.m) o.m.forEach(([m, x, y, k]) => mo(s, m, x, y, k || .5));
    const d = 'M' + o.orte.map(p => `${p[1]} ${p[2]}`).join('L');
    put(s, `<path d="${d}" fill="none" stroke="#ffd75e" stroke-width="2" stroke-dasharray="4 6" opacity=".7"/>`);
    const done = sv('path', { d, fill: 'none', stroke: '#ffd75e', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); s.append(done);
    o.orte.forEach(([n, x, y]) => { put(s, `<circle cx="${x}" cy="${y}" r="5" fill="#ffd75e" stroke="#0d1630" stroke-width="1.5"/>`); const t = tx(s, x, y - 10, n, 'sm'); t.setAttribute('style', 'font-weight:700;paint-order:stroke;stroke:#0c0640;stroke-width:3px'); });
    const lamp = put(s, `<circle r="14" fill="${U('glow')}"/><circle r="4.5" fill="#fff6d0"/>`);
    const L = done.getTotalLength(), seg = []; let acc = 0; for (let i = 0; i < o.orte.length; i++) { if (i) acc += Math.hypot(o.orte[i][1] - o.orte[i - 1][1], o.orte[i][2] - o.orte[i - 1][2]); seg.push(acc); }
    const set = v => { const l = seg[v] / acc * L, p = done.getPointAtLength(l); lamp.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); done.setAttribute('stroke-dasharray', `${l.toFixed(1)} ${L + 1}`); ctx.cap(o.orte[v][3] || o.orte[v][0]); };
    slider(ctx, { label: o.label || 'Weg', min: 0, max: o.orte.length - 1, step: 1, value: 0, fmt: v => o.orte[v][0], on: set }); set(0); return s;
  },
  /* Waage: Knopf lässt sie kippen */
  waage(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || `Waage: ${o.l[1]} gegen ${o.r[1]}`);
    grund(ctx, s, W, H, o.bg || 'dunkel'); if (o.marke) fachMarke(s, 8, 8, o.marke);
    put(s, `<path d="M210 54V186M176 186h68" stroke="${U('gold')}" stroke-width="6" stroke-linecap="round"/><circle cx="210" cy="54" r="7" fill="${U('goldv')}"/>`);
    const beam = put(s, `<rect x="87" y="51" width="246" height="6" rx="3" fill="${U('gold')}"/>`); /* als Fläche: eine waagrechte Linie hat keine Höhe, ein Verlauf darauf bliebe unsichtbar */
    const pan = (m, lab) => { const g = sv('g', {}); g.innerHTML = `<path d="M0 0L-32 54M0 0L32 54" stroke="#b8a060" stroke-width="1.3"/><path d="M-40 54h80a40 14 0 0 1 -80 0Z" fill="${U('gold')}"/>`; s.append(g); mo(g, m, 0, 54, m === 'grabOffenK' ? .17 : .42); const t = tx(g, 0, 84, lab, 'sm'); t.setAttribute('style', 'font-weight:700'); return g; };
    const Lp = pan(o.l[0], o.l[1]), Rp = pan(o.r[0], o.r[1]);
    const set = a => { const r = a * Math.PI / 180, dx = 120 * Math.cos(r), dy = 120 * Math.sin(r); beam.setAttribute('transform', `rotate(${a} 210 54)`); Lp.setAttribute('transform', `translate(${(210 - dx).toFixed(1)} ${(54 - dy).toFixed(1)})`); Rp.setAttribute('transform', `translate(${(210 + dx).toFixed(1)} ${(54 + dy).toFixed(1)})`); };
    const A = o.schwer === 'l' ? -14 : 14; set(0);
    sbtn(ctx, o.btn || 'Wiegen', b => { b.disabled = true; play(ctx, 1.4, k => set(A * ease(k)), () => ctx.cap(o.cap || '')); }); return s;
  },
  /* Verwandlung: aus a wird b */
  wandel(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || `Aus ${o.a[1]} wird ${o.b[1]}`);
    grund(ctx, s, W, H, o.bg || 'nacht', o.seed || 7); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const fl = put(s, `<circle cx="${W / 2}" cy="${H * .5}" r="110" fill="${U('glow')}"/>`); fl.setAttribute('opacity', 0);
    const A = mo(s, o.a[0], W / 2, H * .84, o.a[2] || 1.1), B = mo(s, o.b[0], W / 2, H * .84, o.b[2] || 1.1); B.style.opacity = 0;
    const C = o.auf ? mo(s, o.auf, W / 2, H * .84, o.a[2] || 1.1) : null, X = C || A; if (C) C.style.opacity = 0;   /* auf: Zwischenbild, z. B. die aufspringende Kette */
    const lab = tx(s, W / 2, H - 6, o.a[1], 'sm'); lab.setAttribute('style', 'font-weight:700');
    sbtn(ctx, o.btn || 'Verwandeln', b => { b.disabled = true; if (C) A.style.opacity = 0; play(ctx, C ? 2.7 : 1.8, q => { const k = C ? clamp(q * 1.5 - .5, 0, 1) : q; X.style.opacity = (1 - clamp(k * 2, 0, 1)).toFixed(2); B.style.opacity = clamp(k * 2 - 1, 0, 1).toFixed(2); fl.setAttribute('opacity', Math.sin(Math.PI * k).toFixed(2)); }, () => { lab.textContent = o.b[1]; ctx.cap(o.cap || ''); }); });
    schweb(ctx, C ? [A, B, C] : [A, B], 1.2, 1); return s;
  },
  /* Zählen mit Ergebnisfeld (für Einstiege mit Zahl) */
  zaehl(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || o.label);
    grund(ctx, s, W, H, o.bg || 'dunkel'); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const cols = o.cols || 10, k = o.k || .3, P = Array.from({ length: o.max }, (_, i) => { const w = mo(s, o.m, 30 + (i % cols) * (260 / cols), 70 + Math.floor(i / cols) * (o.dy || 34), k); w.style.transition = 'opacity .25s'; w.style.opacity = 0; return w; });
    qbox(ctx, s, 300, 70, 110, o.kopf, o.frage, o.antwort);
    const set = v => P.forEach((p, i) => { p.style.opacity = i < v ? 1 : 0; });
    slider(ctx, { label: o.label, min: 0, max: o.max, step: o.step || 1, value: 1, fmt: o.fmt || (v => v), on: set }); set(1); return s;
  },
  /* Kreis um eine Mitte; Rundgang hebt der Reihe nach hervor */
  kreis(ctx, o) {
    const n = o.items.length, W = 420, H = n > 7 ? 244 : n > 5 ? 234 : 210, s = board(ctx, W, H, o.alt || o.items.map(i => i[1]).join(', '));
    grund(ctx, s, W, H, o.bg || 'dunkel'); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const cx = W / 2, cy = H / 2 + 4, R = Math.min(82, 34 + n * 7), rx = R * 1.75;
    const mid = mo(s, o.mitte, cx, cy + 26, .5);
    const P = o.items.map(([m, lab, cap], i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + rx * Math.cos(a), y = cy + R * Math.sin(a); const h = halo(s, x, y, 30); const w = mo(s, m, x, y + 14, .34); const t = tx(s, x, y + 30, lab, 'sm'); t.setAttribute('style', 'font-weight:700;paint-order:stroke;stroke:#08042e;stroke-width:3px'); const hit = sv('circle', { cx: x, cy: y, r: 30, fill: 'transparent' }); s.append(hit); const on = () => { P.forEach(q => { q.h.style.opacity = 0; }); h.style.opacity = 1; hupf(ctx, w); ctx.cap(cap || lab); }; tap(hit, on, lab); return { h, on }; });
    sbtn(ctx, o.btn || 'Rundgang', b => { b.disabled = true; P.forEach((p, i) => ctx.later(() => p.on(), REDUCED ? 0 : i * 900)); ctx.later(() => { b.disabled = false; }, REDUCED ? 0 : n * 900); });
    schweb(ctx, [mid], 1.2, 1); return s;
  },
  /* Zwei Seiten: Sage oder Märchen links, Bibel rechts */
  paar(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || `${o.l[1]} und ${o.r[1]}`);
    put(s, `<rect width="${W / 2}" height="${H}" fill="${U('dusk')}"/><rect x="${W / 2}" width="${W / 2}" height="${H}" fill="${U('night')}"/>`); sky(ctx, s, 24, W / 2, 0, W / 2, H * .6, 11);
    put(s, `<path d="M0 ${H * .8}Q${W * .25} ${H * .72} ${W / 2} ${H * .8}V${H}H0Z" fill="#1a1020"/><path d="M${W / 2} ${H * .8}Q${W * .75} ${H * .7} ${W} ${H * .78}V${H}H${W / 2}Z" fill="${U('hilln')}"/><path d="M${W / 2} 0V${H}" stroke="#ffd75e" stroke-opacity=".35" stroke-dasharray="3 5"/>`);
    if (o.marke) fachMarke(s, 8, 8, o.marke);
    const side = (sd, i) => { const x = W * (i ? .75 : .25), h = halo(s, x, H * .5, 70, i ? 'glow' : 'glowb'); const w = mo(s, sd[0], x, H * .84, sd[3] || .9); const t = tx(s, x, H - 8, sd[1], 'sm'); t.setAttribute('style', 'font-weight:700'); const hit = sv('rect', { x: i ? W / 2 : 0, y: 0, width: W / 2, height: H, fill: 'transparent' }); s.append(hit); tap(hit, () => { h.style.opacity = 1; hupf(ctx, w); ctx.cap(sd[2]); }, sd[1]); return w; };
    schweb(ctx, [side(o.l, 0), side(o.r, 1)], 1.4, 1); return s;
  },
  /* Bach in der Wüste, Regler lässt ihn zum breiten Strom werden */
  strom(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || 'Ein Rinnsal in der Wüste wird zu einem breiten Strom');
    grund(ctx, s, W, H, o.bg || 'wueste'); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const T = Array.from({ length: 29 }, (_, i) => i / 28), M = t => [214 + 58 * Math.sin(t * 6.1) * (.25 + t), 128 + 84 * t], br = t => 2.5 + 78 * Math.pow(t, 1.35);
    const ufer = f => 'M' + T.map(t => { const [x, y] = M(t); return `${(x - br(t) * f).toFixed(1)} ${y.toFixed(1)}`; }).concat(T.slice().reverse().map(t => { const [x, y] = M(t); return `${(x + br(t) * f).toFixed(1)} ${y.toFixed(1)}`; })).join('L') + 'Z';
    const teil = (d, a) => { const p = sv('path', Object.assign({ d }, a)); p.ppFertig = 1; s.append(p); return p; };
    teil(ufer(1.08), { fill: '#7d4f40' }); teil(ufer(1), { fill: '#9a6650' });
    const wa = teil(ufer(.3), { fill: U('water') }), we = [[-.55, .5], [.1, .62], [.6, .74], [-.3, .84], [.35, .95]].map(([q, t]) => { const p = teil('', { fill: 'none', stroke: '#d8eaff', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: .8 }); p.q = [q, t]; return p; });
    const set = v => { const f = .06 + .94 * v / 10; wa.setAttribute('d', ufer(f)); we.forEach(p => { const [q, t] = p.q, [x, y] = M(t), b = br(t) * f, l = b * .32; p.setAttribute('d', `M${(x + q * b - l).toFixed(1)} ${y.toFixed(1)}q${(l / 2).toFixed(1)} ${(-l * .22).toFixed(1)} ${l.toFixed(1)} 0t${l.toFixed(1)} 0`); p.setAttribute('stroke-width', (.6 + 1.8 * f).toFixed(1)); }); ctx.cap(v === 10 ? (o.cap || '') : ''); };
    slider(ctx, { label: o.label || 'Strom', min: 0, max: 10, step: 1, value: 3, fmt: v => v * 10 + ' %', on: set }); set(3); return s;
  },
  /* Wachsen: vom Korn zum Baum */
  wachs(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, o.alt || 'Ein Samenkorn wächst zu einem großen Baum');
    grund(ctx, s, W, H, o.bg || 'tag'); if (o.marke) fachMarke(s, 8, 8, o.marke);
    const g = sv('g', {}); s.append(g); mo(g, 'baum', 0, 0, 1.5);
    const seed = mo(s, 'saat', W / 2, H * .86, 1);
    const birds = o.frucht ? [[-46, -88], [-22, -68], [-26, -108], [4, -124], [22, -98], [-2, -90], [48, -92], [28, -62], [-46, -64], [50, -70]].map(([x, y]) => put(g, `<path d="M${x} ${y - 5}q1 -5 4 -6" stroke="#5a3a22" stroke-width="1.6" fill="none"/><circle cx="${x}" cy="${y}" r="6.5" fill="#c4484a"/><circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#f0a09a"/>`))   /* Früchte statt Vögel */
      : [0, 1, 2].map(i => put(s, `<path d="M${W / 2 - 40 + i * 34} ${60 + i * 8}q6 -6 12 0q6 -6 12 0" stroke="#1a1f30" stroke-width="2" fill="none"/>`)); birds.forEach(b => b.setAttribute('opacity', 0));
    const set = v => { const k = v / 10; g.setAttribute('transform', `translate(${W / 2} ${H * .86}) scale(${(0.05 + 0.95 * k).toFixed(2)})`); seed.style.opacity = k < .2 ? 1 : 0; birds.forEach(b => b.setAttribute('opacity', v === 10 ? 1 : 0)); ctx.cap(v === 10 ? (o.cap || '') : ''); };
    slider(ctx, { label: o.label || 'Wachsen', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Korn' : v === 10 ? 'Baum' : '…', on: set }); set(0); return s;
  },
};