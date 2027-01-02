'use strict';/*teil*/
/* ==LPB-Z== */
/* ==ERK-A== Erkunden: je Bild genau ein Regler (Norbert 23.12.2026) */
const ERK = (() => {
  const COL = { y: '#ffc42e', b: '#7fb0ff', g: '#4fd494', r: '#ff8a80', i: '#d4dcf0', d: '#1b1070', n: '#55659a' };
  const LN = (s, x1, y1, x2, y2, col = COL.i, w = 2, dash) => { const l = sv('line', { x1, y1, x2, y2, style: `stroke:${col};stroke-width:${w};stroke-linecap:round;fill:none${dash ? ';stroke-dasharray:' + dash : ''}` }); s.append(l); return l; };
  const mi = v => String(v).replace('.', ',').replace(/-/g, '−');
  const ggt = (a, b) => b ? ggt(b, a % b) : Math.abs(a), wert = w => { if (typeof w === 'number') return Z(dn(w, 2)); let [n, d] = w; if (d < 0) { n = -n; d = -d; } const g = ggt(n, d) || 1; return d / g === 1 ? Z(mi(n / g)) : ZF([mi(n / g), d / g]); }, zahl = w => typeof w === 'number' ? w : w[0] / w[1];
  const box = (s, x, y, w, h, st) => { const r = sv('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), rx: 4, style: st }); s.append(r); return r; };
  /* Zeichenhilfe: alles in eine Gruppe, die bei jeder Reglerbewegung neu entsteht */
  const F = c => COL[c] || c;
  const D = g => ({ g,
    r: (x, y, w, h, c = 'y', o = 1, st = '') => { const r = box(g, x, y, w, h, `fill:${F(c)};fill-opacity:${o};${st}`); r.setAttribute('rx', Math.min(3, Math.abs(w) / 4, Math.abs(h) / 4)); return r; },
    f: (x, y, w, h, c = 'i', b = 1.5) => box(g, x, y, w, h, `fill:none;stroke:${F(c)};stroke-width:${b}`),
    l: (x1, y1, x2, y2, c = 'i', w = 2, dash) => LN(g, x1, y1, x2, y2, F(c), w, dash),
    t: (x, y, s, k = '', an) => tx(g, x, y, mi(s), k, an),
    c: (x, y, r, c = 'y', st = 'stroke:#0d1630;stroke-width:1.5') => { const e = sv('circle', { cx: x, cy: y, r, style: `fill:${F(c)};${st}` }); g.append(e); return e; },
    p: (d, c = 'y', st = '', o = 1) => { const e = sv('path', { d, style: `fill:${F(c)};fill-opacity:${o};${st}` }); g.append(e); return e; },
    pf: (x1, y, x2, c = 'y', w = 3) => { const s = Math.sign(x2 - x1); if (!s) return; LN(g, x1, y, x2 - 5 * s, y, F(c), w); g.append(sv('path', { d: `M${x2} ${y}l${-9 * s} -5.5v11Z`, style: `fill:${F(c)}` })); },
    /* Flaeche zwischen f und u (Grundlinie) von a bis b im Koordinatensystem K */
    fl: (K, f, a, b, c = 'y', o = .5, u = () => 0) => { if (b - a < 1e-9) return; const N = 60, q = (h, i) => { const x = a + (b - a) * i / N; return K.X(x).toFixed(1) + ' ' + K.Y(h(x)).toFixed(1); }, L = []; for (let i = 0; i <= N; i++) L.push(q(f, i)); for (let i = N; i >= 0; i--) L.push(q(u, i)); g.append(sv('path', { d: 'M' + L.join('L') + 'Z', style: `fill:${F(c)};fill-opacity:${o}` })); },
    /* Zahlenstrahl, gibt die Umrechnung Zahl -> x zurueck */
    zs: ({ a, b, y = 100, x0 = 24, x1 = 396, s = 1, lab = s, fmt = mi }) => { const X = v => x0 + (v - a) / (b - a) * (x1 - x0); LN(g, x0 - 8, y, x1 + 8, y, COL.i, 1.8); for (let k = 0; a + k * s <= b + 1e-9; k++) { const v = a + k * s, L = Math.abs(v / lab - Math.round(v / lab)) < 1e-6; LN(g, X(v), y - (L ? 8 : 4), X(v), y + (L ? 8 : 4), COL.i, L ? 1.8 : 1); if (L) tx(g, X(v), y + 25, fmt(+v.toFixed(6)), 'dim sm'); } return X; },
    /* Kaestchenfeld nx mal ny, farbe(i,j) von links oben */
    k: (x, y, nx, ny, q, farbe, qy = q) => { for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const c = farbe(i, j); box(g, x + i * q, y + j * qy, q, qy, `fill:${c ? F(c) : '#1b1070'};fill-opacity:${c ? .8 : .5};stroke:#8fa0cc;stroke-width:.8`).setAttribute('rx', 0); } }
  });
  const regler = (ctx, r, on) => slider(ctx, { label: r[0], min: r[1], max: r[2], value: r[3], step: r[4] || 1, fmt: r[5] || (v => mi(+v.toFixed(4))), on });
  return {
    /* Bild mit einem Regler: r = [Name, min, max, Start, Schritt, Anzeige], m(v, D) zeichnet, lese(v) schreibt darunter */
    bild(ctx, o) {
      const s = board(ctx, 420, o.h, o.l), g = sv('g'); s.append(g); const rd = o.lese ? readout(ctx, '') : null, e = { v: o.r[3], s }, d = D(g);
      const zeig = v => { e.v = v; g.replaceChildren(); o.m && o.m(v, d); if (rd) rd.innerHTML = o.lese(v); };
      e.sl = regler(ctx, o.r, zeig); zeig(o.r[3]); return e;
    },
    /* Koordinatensystem mit einem Regler: k = feste Graphen [f, Farbe, Breite, Strich]; m(v, K, D, kurve) */
    graph(ctx, o) {
      const K = KS(ctx, o.ks); (o.k || []).forEach(k => K.curve(k[0], F(k[1] || 'y'), k[2] || 3, k[3]));
      const n1 = K.g.childNodes.length, n2 = K.s.childNodes.length, rd = o.lese ? readout(ctx, '') : null, e = { v: o.r[3], K }, d = D(K.g);
      const zeig = v => { e.v = v; while (K.g.childNodes.length > n1) K.g.lastChild.remove(); while (K.s.childNodes.length > n2) K.s.lastChild.remove(); o.m && o.m(v, K, d, (f, c = 'y', w = 3, st) => K.curve(f, F(c), w, st)); if (rd) rd.innerHTML = o.lese(v); };
      e.sl = regler(ctx, o.r, zeig); zeig(o.r[3]); return e;
    },
    /* Muster: Zeilen erscheinen nacheinander */
    muster(ctx, o) {
      const t = el('div', { class: 'erk-tab erk-m' }), R = o.z.map(h => { const d = el('div', { class: 'erk-r', html: h }); t.append(d); return d; }); ctx.sceneEl.append(t); const e = { v: o.start || 1 };
      const zeig = v => { e.v = v; R.forEach((d, i) => { d.classList.toggle('zu', i >= v); d.classList.toggle('neu', i === v - 1); }); };
      e.sl = regler(ctx, [o.r || 'Zeilen zeigen', 1, o.z.length, e.v], zeig); zeig(e.v); return e;
    },
    /* Netz falten: B = Liste [Name, Farbe, Elternindex, Seite r|l|o|u], Regler 0 bis 100 % */
    falten(ctx, B, o) {
      const pl = (a, b, k = 1) => a.map((v, i) => v + k * b[i]), kz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], q = o.q || 44;
      return this.bild(ctx, { h: o.h, l: o.l, r: ['falten', 0, 100, 0, 10, v => v + ' %'], lese: o.lese, m: (w, D) => {
        const t = w / 100 * Math.PI / 2, c = Math.cos(t), s = Math.sin(t), M = [], dreh = p => { const f = w / 100, a = -.5 * f, b = -.45 * f; const [x, y, z] = p, x1 = x * Math.cos(a) - z * Math.sin(a), z1 = x * Math.sin(a) + z * Math.cos(a); return [x1, y * Math.cos(b) + z1 * -Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)]; };
        B.forEach(([n, f, e, d], i) => { if (e == null) { M[i] = { O: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0] }; return; } const P = M[e], n0 = kz(P.u, P.v), mix = (a, vz) => a.map((x, k) => c * x + vz * s * n0[k]);
          M[i] = d === 'r' ? { O: pl(P.O, P.u), u: mix(P.u, 1), v: P.v } : d === 'u' ? { O: pl(P.O, P.v), u: P.u, v: mix(P.v, 1) } : d === 'l' ? { u: mix(P.u, -1), v: P.v } : { u: P.u, v: mix(P.v, -1) }; if (d === 'l') M[i].O = pl(P.O, M[i].u, -1); if (d === 'o') M[i].O = pl(P.O, M[i].v, -1); });
        const F = M.map((m, i) => { const E = [m.O, pl(m.O, m.u), pl(pl(m.O, m.u), m.v), pl(m.O, m.v)].map(dreh); return { i, E, z: E.reduce((a, p) => a + p[2], 0) }; }), al = F.flatMap(f => f.E), mm = k => (Math.min(...al.map(p => p[k])) + Math.max(...al.map(p => p[k]))) / 2, x0 = mm(0), y0 = mm(1), g = q * (1 + .75 * w / 100);
        F.sort((a, b) => a.z - b.z).forEach(f => { const E = f.E.map(p => [210 + (p[0] - x0) * g, o.h / 2 + (p[1] - y0) * g]), A = Math.abs((E[1][0] - E[0][0]) * (E[3][1] - E[0][1]) - (E[1][1] - E[0][1]) * (E[3][0] - E[0][0])); D.p('M' + E.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z', B[f.i][1], 'stroke:#0d1630;stroke-width:2;stroke-linejoin:round', .93); if (A > .38 * g * g && B[f.i][0]) D.t((E[0][0] + E[2][0]) / 2, (E[0][1] + E[2][1]) / 2 + 7, B[f.i][0], 'ink big'); });
      } });
    },
    /* Aufgabe „stelle ein“: Zielwert, Hinweis bei zu klein und zu gross */
    ziel: (z, zuKlein, zuGross, ok) => Task.goal({ check: c => Math.abs(c.scene.v - z) < 1e-6, diag: c => c.scene.v < z ? zuKlein : zuGross, solve: c => c.scene.sl.set(z), ok }),
    /* Terme vergleichen: je getestetem x bleibt ein Punkt stehen. o.x = Werteliste, o.n = Name */
    gleich(ctx, a, L, o = {}) {
      const W = o.x || [1, 2, 3, 4, 5, 6], t = el('div', { class: 'erk-tab' }), rows = [a, ...L].map((r, i) => {
        const w = el('span', { class: 'erk-w' }), d = el('span', { class: 'erk-d', 'aria-hidden': 'true' }); W.forEach(() => d.append(el('i')));
        t.append(el('div', { class: 'erk-r' + (i ? '' : ' erk-0') }, el('span', { html: r.t }), w, d)); return { r, w, d }; });
      ctx.sceneEl.append(t); const e = { x: W[0] };
      const zeig = k => { const x = e.x = W[k], q = zahl(a.f(x)); rows.forEach((z, i) => { const w = z.r.f(x), g = Math.abs(zahl(w) - q) < 1e-9; z.w.innerHTML = (typeof w === 'number' && Math.abs(w - w.toFixed(2)) > 1e-9 ? '≈ ' : '= ') + wert(w); z.w.parentNode.classList.toggle('gl', !!i && g); if (i) z.d.children[k].className = g ? 'j' : 'n'; }); };
      e.sl = regler(ctx, [o.n || Z('<i>x</i>'), 0, W.length - 1, 0, 1, k => mi(W[k])], zeig); zeig(0); return e;
    },
    /* gemeinsame Teilung fuer zwei Brueche, B = [[Zaehler, Nenner], ...] */
    teilen(ctx, B = [[1, 2], [1, 3]], max = 12, start = 4) {
      const s = board(ctx, 420, 176, 'Zwei gleich lange Streifen, gefüllt bis ' + B.map(b => b.join(' durch ')).join(' und ') + ', mit einstellbarer Teilung'), o = { n: start }, W = 336, X0 = 62;
      const S = B.map(([p, q], i) => { const y = 12 + i * 54; tx(s, 32, y + 25, `${p}/${q}`, 'big'); box(s, X0, y, W, 38, `fill:#1b1070;stroke:${COL.i};stroke-width:1.5`); const f = box(s, X0, y, W * p / q, 38, ''); f.setAttribute('rx', 0); return { q, y, f, g: s.appendChild(sv('g')) }; });
      const su = s.appendChild(sv('g'));
      const zeig = n => { o.n = o.v = n; su.replaceChildren(); S.forEach(b => { const ok = n % b.q === 0; b.f.setAttribute('style', `fill:${ok ? COL.g : COL.y};fill-opacity:.75`); b.g.replaceChildren(); for (let i = 1; i < n; i++) LN(b.g, X0 + W * i / n, b.y, X0 + W * i / n, b.y + 38, '#0d1630', 2.4), LN(b.g, X0 + W * i / n, b.y, X0 + W * i / n, b.y + 38, COL.i, 1.2); }); };
      o.summe = () => { tx(su, 32, 145, '5/6', 'y big'); for (let i = 0; i < 6; i++) box(su, X0 + W * i / 6, 120, W / 6, 38, `fill:${i < 3 ? COL.g : i < 5 ? COL.b : '#1b1070'};fill-opacity:${i < 5 ? .8 : 1};stroke:${COL.i};stroke-width:1.2`); };
      o.sl = regler(ctx, ['gleich große Teile', 2, max, start], zeig); zeig(start); return o;
    },
    /* Potenzen von 2: Säulen erscheinen, sobald der Regler sie erreicht */
    potenz(ctx) {
      const s = board(ctx, 420, 236, 'Säulen für die Potenzen von 2 mit den Exponenten von minus 2 bis 3'), o = { min: 3 }, V = ['1/4', '1/2', '1', '2', '4', '8'], S = [];
      LN(s, 20, 200, 400, 200, COL.i, 1.6);
      for (let e = -2; e <= 3; e++) { const x = 45 + (e + 2) * 66, h = 19 * 2 ** e, g = sv('g'); s.append(g); box(g, x - 20, 200 - h, 40, h, `fill:${e < 0 ? COL.b : COL.y}`).setAttribute('rx', h > 12 ? 4 : 1); tx(g, x, 200 - h - (e < 0 ? 22 : 9), V[e + 2], ''); const t = sv('text', { class: 't', x: x, y: 226, 'text-anchor': 'middle' }); t.append('2', sv('tspan', { dy: -8, 'font-size': 13, text: String(e).replace('-', '−') })); s.append(t); S[e + 2] = { g, t }; }
      const zeig = e => { o.min = Math.min(o.min, e); S.forEach((q, i) => { q.g.style.opacity = i - 2 >= o.min ? 1 : 0; q.t.style.opacity = i - 2 >= o.min ? 1 : .35; }); };
      o.sl = slider(ctx, { label: 'Exponent', min: -2, max: 3, value: 3, fmt: v => String(v).replace('-', '−'), on: zeig }); zeig(3); return o;
    },
    /* 6/x = 2 am Graphen */
    hyperbel(ctx) {
      const K = KS(ctx, { x: [-1, 7], y: [-1, 7], u: 27, label: 'Hyperbel y gleich 6 durch x, Gerade y gleich 2 und ein Punkt, der mit x auf der Hyperbel wandert' }), o = { x: 1 };
      K.curve(x => x < .05 ? NaN : 6 / x, COL.y); K.curve(x => 2, COL.b);
      const l = LN(K.g, 0, 0, 0, 0, COL.i, 1.6, '5 5'), c = sv('circle', { r: 7 }); K.g.append(c); const rd = readout(ctx, '');
      const zeig = x => { o.x = x; const y = 6 / x, g = x === 3; l.setAttribute('x1', K.X(x)); l.setAttribute('x2', K.X(x)); l.setAttribute('y1', K.Y(0)); l.setAttribute('y2', K.Y(y)); c.setAttribute('cx', K.X(x)); c.setAttribute('cy', K.Y(y)); c.setAttribute('style', `fill:${g ? COL.g : COL.y};stroke:#0d1630;stroke-width:2`); rd.innerHTML = `${ZF([6, x], ' = ' + (g ? '2' : dn(y, 2)))} ${g ? '' : y > 2 ? '· größer als 2' : '· kleiner als 2'}`; };
      o.sl = slider(ctx, { label: Z('<i>x</i>'), min: 1, max: 6, value: 1, fmt: v => v, on: zeig }); zeig(1); return o;
    },
    /* 6/x und 3/2: Brüche und Produkte über Kreuz im Vergleich */
    kreuz(ctx) {
      const s = board(ctx, 420, 218, 'Oben zwei Balken für 6 durch x und 3 Halbe, darunter zwei Balken für die Produkte 6 mal 2 und 3 mal x'), o = { x: 2 };
      const R = [[16, '⟦6|x⟧'], [74, '⟦3|2⟧'], [138, '6 · 2'], [176, '3 · x']].map(([y, l], i) => { tx(s, 48, y + 21, l, i < 2 ? 'big' : ''); const b = box(s, 90, y, 10, 28, ''), t = tx(s, 0, y + 20, '', 'sm', 'start'); return { b, t, y }; });
      LN(s, 20, 121, 400, 121, '#5058b0', 1.4);
      const zeig = x => { o.x = x; const W = [[6 / x, 44], [1.5, 44], [12, 10.5], [3 * x, 10.5]], g = x === 4; R.forEach((r, i) => { const [v, k] = W[i]; r.b.setAttribute('width', v * k); r.b.setAttribute('style', `fill:${g ? COL.g : i % 2 ? COL.b : COL.y}`); r.t.setAttribute('x', 98 + v * k); r.t.textContent = dn(v, 2); }); };
      o.sl = slider(ctx, { label: Z('<i>x</i>'), min: 1, max: 8, value: 2, fmt: v => v, on: zeig }); zeig(2); return o;
    },
    /* Fahrzeit einstellen, das Rad fährt mit */
    rad(ctx) {
      const s = board(ctx, 420, 150, 'Straße mit Kilometerangaben, Ziel bei 45 Kilometern und ein Fahrrad'), o = { t: 0 }, X = k => 40 + k * 5.6;
      s.append(sv('path', { d: 'M0 104V74Q60 44 120 70T250 62T420 72V104Z', style: 'fill:#1d3a3c' }));
      box(s, 0, 100, 420, 16, 'fill:#3a4360').setAttribute('rx', 0); LN(s, 8, 108, 412, 108, '#d4dcf0', 1.4, '10 9');
      for (let k = 0; k <= 60; k += 15) { LN(s, X(k), 116, X(k), 123, COL.i, 1.6); tx(s, X(k), 139, k === 60 ? '60 km' : String(k), 'dim sm'); }
      LN(s, X(45), 100, X(45), 40, COL.i, 2.4); s.append(sv('path', { d: `M${X(45)} 40l28 9l-28 9Z`, style: `fill:${COL.r}` })); tx(s, X(45), 30, 'Ziel', 'sm');
      const g = sv('g', { style: 'transition:transform .35s' }); s.append(g);
      const ra = [-13, 13].map(x => { const w = sv('g'); w.append(sv('circle', { cx: 0, cy: 0, r: 9.5, style: 'fill:none;stroke:#eef2ff;stroke-width:2.2' }), sv('path', { d: 'M-9 0H9M0-9V9M-6.4-6.4L6.4 6.4M-6.4 6.4L6.4-6.4', style: 'stroke:#9fb0d8;stroke-width:.8' })); g.append(w); return [w, x]; });
      g.append(sv('path', { d: 'M-13 -10L-5 -26H9L0 -10ZM0 -10L-7 -30M13 -10L8 -32M4 -33H11', style: `fill:none;stroke:${COL.y};stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round` }), sv('path', { d: 'M-12 -31H-3', style: 'stroke:#eef2ff;stroke-width:3.4;stroke-linecap:round' }));
      const rd = readout(ctx, '');
      const zeig = t => { o.t = t; const k = 15 * t; mv(g, X(k), 102); ra.forEach(([w, x]) => w.setAttribute('transform', `translate(${x} -10) rotate(${k * 33})`)); rd.innerHTML = Z(`15 · ${t} = ${k}`) + ' km'; };
      o.sl = slider(ctx, { label: 'Fahrzeit in Stunden', min: 0, max: 4, value: 0, fmt: v => v, on: zeig }); zeig(0); return o;
    }
  };
})();