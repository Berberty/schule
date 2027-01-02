'use strict';/*teil*/

/* Kerze, optional mit Glas */
/* Kerze (nach Fachabbildung: Docht im Flüssigwachs, Flamme mit blauem Grund, dunklem Kern und leuchtender Zone) */
function candle(s, x, y) {
  s.append(sv('rect', { x: x - 12, y: y - 46, width: 24, height: 46, rx: 3, fill: '#f0e6c8' }), sv('rect', { x: x + 5, y: y - 46, width: 7, height: 46, rx: 2, fill: '#d6c9a4' }),
    sv('rect', { x: x - 10, y: y - 44, width: 3, height: 42, rx: 1.5, fill: '#fffaf0', opacity: 0.8 }), sv('ellipse', { cx: x, cy: y - 46, rx: 12, ry: 3, fill: '#e2d4ae' }),
    sv('path', { d: `M${x} ${y - 46}q0 -4 1.5 -8`, fill: 'none', stroke: '#2a2622', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  const f = sv('g', { style: `transform-origin:${x}px ${y - 50}px;transition:transform .3s` });
  f.append(sv('path', { d: flamePath(x, y - 50, 14, 30), fill: '#ffc52e', opacity: 0.95 }), sv('path', { d: flamePath(x, y - 54, 9, 20), fill: '#fff1b0' }),
    sv('path', { d: flamePath(x + 0.5, y - 50, 5, 11), fill: '#6a4e38', opacity: 0.55 }), sv('ellipse', { cx: x, cy: y - 50.5, rx: 6.5, ry: 2.6, fill: '#4f7fd9', opacity: 0.75 }));
  s.append(f); return f;
}

/* Energiediagramm: Kurve von Ausgangsstoffen zu Produkten */
function ecurve(x0, w, yS, yE, yTop) { return `M${x0} ${yS}H${x0 + w * 0.2}C${x0 + w * 0.32} ${yS} ${x0 + w * 0.38} ${yTop} ${x0 + w * 0.5} ${yTop}C${x0 + w * 0.62} ${yTop} ${x0 + w * 0.68} ${yE} ${x0 + w * 0.8} ${yE}H${x0 + w}`; }
function eaxes(s, x0, y0, w, h) { s.append(sv('path', { class: 'ax', d: `M${x0} ${y0 + h}V${y0}M${x0} ${y0 + h}H${x0 + w}` }), sv('path', { d: `M${x0} ${y0 - 6}l-5 9h10z`, fill: '#8f9cc0' })); tx(s, x0 + 8, y0 + 4, 'Energie', 'dim sm', 'start'); }

/* Kastenbilder für Element, Verbindung, Gemisch */
function pbox(s, x, y, w, h, items, u, name) {
  s.append(sv('rect', { x, y, width: w, height: h, rx: 10, fill: '#0c0640', stroke: '#5058b0', 'stroke-width': 2 }));
  const M = items.map(([k, px, py]) => mol(s, x + px * w, y + py * h, k, u, { lab: false }));
  tx(s, x + w / 2, y + h + 20, name, 'y');
  return M;
}

/* Mini-Periodensystem (Hauptgruppen, Perioden 1 bis 4) */
const PSE = [['H', 1, 1], ['He', 8, 1], ['Li', 1, 2], ['Be', 2, 2], ['B', 3, 2], ['C', 4, 2], ['N', 5, 2], ['O', 6, 2], ['F', 7, 2], ['Ne', 8, 2], ['Na', 1, 3], ['Mg', 2, 3], ['Al', 3, 3], ['Si', 4, 3], ['P', 5, 3], ['S', 6, 3], ['Cl', 7, 3], ['Ar', 8, 3], ['K', 1, 4], ['Ca', 2, 4], ['Ga', 3, 4], ['Ge', 4, 4], ['As', 5, 4], ['Se', 6, 4], ['Br', 7, 4], ['Kr', 8, 4]];
const METAL = new Set(['Li', 'Be', 'Na', 'Mg', 'Al', 'K', 'Ca', 'Ga']), HALB = new Set(['B', 'Si', 'Ge', 'As']);
const PSEN = { H: 'Wasserstoff', He: 'Helium', Li: 'Lithium', Be: 'Beryllium', B: 'Bor', C: 'Kohlenstoff', N: 'Stickstoff', O: 'Sauerstoff', F: 'Fluor', Ne: 'Neon', Na: 'Natrium', Mg: 'Magnesium', Al: 'Aluminium', Si: 'Silicium', P: 'Phosphor', S: 'Schwefel', Cl: 'Chlor', Ar: 'Argon', K: 'Kalium', Ca: 'Calcium', Ga: 'Gallium', Ge: 'Germanium', As: 'Arsen', Se: 'Selen', Br: 'Brom', Kr: 'Krypton' };
function pseScene(ctx, mark = []) {
  const s = board(ctx, 420, 250, 'Ausschnitt aus dem Periodensystem: Hauptgruppen 1 bis 8, Perioden 1 bis 4'), R = {}, u = 47; s.setAttribute('viewBox', '0 10 420 216');
  PSE.forEach(([e, g, p], i) => { const x = 22 + (g - 1) * u, y = 14 + (p - 1) * 54, G = sv('g', {}); const r = sv('rect', { x, y, width: u - 5, height: 48, rx: 6, fill: '#1b1070', stroke: mark.includes(e) ? '#ffc52e' : '#3f44a0', 'stroke-width': mark.includes(e) ? 2.6 : 1.4, style: 'transition:fill .5s' }); G.append(r); tx(G, x + (u - 5) / 2, y + 31, e, 'big').setAttribute('style', 'font-size:21px'); s.append(G); R[e] = r;
    const z = i < 20 ? i + 1 : i + 11; tap(G, () => { Object.values(R).forEach(q => q.style.filter = ''); r.style.filter = 'brightness(1.8)'; ctx.cap(`${PSEN[e]} (${e}): Ordnungszahl ${z}, ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][g - 1]}. Hauptgruppe, Periode ${p}`); }, PSEN[e]); });
  return { s, color() { PSE.forEach(([e]) => R[e].setAttribute('fill', METAL.has(e) ? '#2c4f8f' : HALB.has(e) ? '#6a5a1c' : '#1f5c43')); } };
}

/* Teilchen wackeln lassen: A Ausschlag, w Tempo */
function wob(ctx, els, A, w) { if (REDUCED) return null; const ph = els.map((_, i) => [i * 1.9, i * 2.7]); let t = 0; return ctx.add({ tick(dt) { t += dt; els.forEach((e, i) => mv(e, A * Math.sin(w * t + ph[i][0]), A * 0.8 * Math.cos(w * 0.83 * t + ph[i][1]))); } }); }
/* Molekül auseinanderziehen und wieder zusammenschieben */
function spread(g, k, f) { const on = g.dataset.sp !== '1'; g.dataset.sp = on ? '1' : ''; [...g.children].forEach((a, i) => { a.style.transition = 'transform .5s'; mv(a, on ? MOL[k][i][1] * f : 0, on ? MOL[k][i][2] * f : 0); }); return on; }

/* Ionen als Ladungskarten */
function ionTile(s, x, y, lab, q, col) {
  const w = 34 + Math.abs(q) * 12, g = sv('g', {});
  g.append(sv('rect', { x, y, width: w, height: 40, rx: 8, fill: col, stroke: '#0d1630', 'stroke-width': 1.5 }));
  const t = sv('text', { x: x + 8, y: y + 26, fill: '#0d1630', style: 'font:700 17px var(--f-display)' }); t.append(sv('tspan', {}, lab), sv('tspan', { dy: '-0.45em', style: 'font-size:70%' }, (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−'))); g.append(t);
  s.append(g); return w;
}

/* Flamme für die Flammenfärbung */
const FLAME = { 0: ['#7fb0ff', 'ohne Probe'], Na: ['#ffb000', 'gelb'], Li: ['#ff2a55', 'karminrot'], K: ['#c48cff', 'violett'], Cu: ['#38e08a', 'grün'] };


/* ===== Ergänzungen für Chemie 9 und 10 ===== */
/* Valenzstrichformel: at = [[x, y, 'O', farbe?]], bonds = [[i, j, ordnung]], lp = [[i, winkel]] für nicht-bindende Paare */
function lewis(s, at, bonds, lp = [], o = {}) {
  const g = sv('g', {}), r = o.r || 11, col = o.col || '#eef2fb', fs = o.fs || 20;
  bonds.forEach(([i, j, n]) => {
    const [x1, y1] = at[i], [x2, y2] = at[j], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy, py = ux;
    (n === 1 ? [0] : n === 2 ? [-3.4, 3.4] : [-5.5, 0, 5.5]).forEach(d => g.append(sv('line', { x1: x1 + ux * r + px * d, y1: y1 + uy * r + py * d, x2: x2 - ux * r + px * d, y2: y2 - uy * r + py * d, stroke: col, 'stroke-width': 2.2, 'stroke-linecap': 'round' })));
  });
  lp.forEach(([i, a]) => { const [x, y] = at[i], w = a * Math.PI / 180, cx = x + Math.cos(w) * (r + 7), cy = y + Math.sin(w) * (r + 7), dx = -Math.sin(w) * 5, dy = Math.cos(w) * 5; g.append(sv('line', { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy, stroke: o.lpc || '#ffc52e', 'stroke-width': 2.4, 'stroke-linecap': 'round' })); });
  at.forEach(([x, y, e, c]) => g.append(sv('text', { x, y: y + fs * 0.36, 'text-anchor': 'middle', fill: c || col, style: `font:700 ${fs}px var(--f-display)`, text: e })));
  s.append(g); return g;
}
/* Text aus Teilen mit eigener Farbe, Ziffern nach Buchstaben tiefgestellt: parts = [['CH3–CH2–', '#eef2fb'], ['OH', '#ffc52e']] */
function ftxp(s, x, y, parts, cls, anchor) {
  const t = sv('text', { class: 't ' + (cls || ''), x, y, 'text-anchor': anchor || 'middle' }); let off = 0, prev = '';
  parts.forEach(([str, fill]) => { for (let i = 0; i < str.length; i++) { const ch = str[i]; let k = 'n', v = ch;
      if (/[0-9]/.test(ch) && /[A-Za-z\)]/.test(prev)) { k = 'b'; let j = i; v = ''; while (j < str.length && /[0-9]/.test(str[j])) v += str[j++]; i = j - 1; }
      const want = k === 'b' ? 0.32 : 0, a = { dy: (want - off).toFixed(2) + 'em' }; if (fill) a.fill = fill; if (k === 'b') a.style = 'font-size:70%';
      t.append(sv('tspan', a, v)); off = want; prev = ch; } });
  s.append(t); return t;
}
/* Schalenmodell: Kern mit Beschriftung, Elektronen gleichmäßig auf den Schalen */
function shells(s, cx, cy, conf, o = {}) {
  const R = o.R || [30, 54, 78, 102], E = [];
  conf.forEach((n, k) => { s.append(sv('circle', { cx, cy, r: R[k], fill: 'none', stroke: '#5058b0', 'stroke-width': 1.5 }));
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n + (k % 2 ? 0.2 : 0), e = sv('circle', { cx: cx + R[k] * Math.cos(a), cy: cy + R[k] * Math.sin(a), r: o.er || 5.5, fill: '#7fb0ff', stroke: '#0d1630' }); s.append(e); E.push({ e, k, a }); } });
  s.append(sv('circle', { cx, cy, r: o.nr || 16, fill: '#ff7a7a', stroke: '#0d1630' })); if (o.lab) tx(s, cx, cy + 5, o.lab, 'ink sm').setAttribute('style', 'font-weight:700');
  return E;
}
/* Skelettformel als Zickzack: pts = [[x, y], ...] */
function skel(s, pts, col = '#eef2fb', w = 3) { s.append(sv('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })); }
const zig = (x, y, n, d = 30, h = 16) => Array.from({ length: n }, (_, i) => [x + i * d, y + (i % 2 ? -h : 0)]);
/* Startbild mit einfachem Zeichenkontext */
function heroCtx(host) { return { sceneEl: host, add(o) { cur.objs.push(o); TICK.add(o); return o; }, cap() {}, later(f, t) { setTimeout(f, t); } }; }

/* Antippen: macht ein SVG-Element bedienbar (Maus, Finger, Tastatur) */
function tap(e, f, label) { e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); if (label) e.setAttribute('aria-label', label); e.style.cursor = 'pointer'; e.addEventListener('click', () => f(e)); e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(e); } }); return e; }

/* ---------- Einstiegsaufgaben ---------- */
/* Ergebnisfeld im Bild: zeigt „?“, bis die Aufgabe gelöst ist (step.done = REV) */
function qbox(ctx, s, x, y, w, kopf, frage, antwort) {
  const g = sv('g', {}), r = sv('rect', { x, y, width: w, height: 50, rx: 8, fill: '#1b1070', stroke: '#5058b0', 'stroke-width': 1.6 }); g.append(r); s.append(g);
  tx(g, x + w / 2, y + 19, kopf, 'dim sm'); const t = tx(g, x + w / 2, y + 40, frage, 'y');
  const prev = ctx.reveal; ctx.reveal = () => { if (prev) prev(); t.textContent = antwort; r.setAttribute('stroke', '#ffc52e'); };
  return g;
}