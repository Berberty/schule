'use strict';/*teil*/
/* ===================== Die Stationen: Deutsch als Zweitsprache B2 ===================== */
/* Menschenfiguren: Bausteine wortgleich aus bio5-mensch.html (Berberty/schule, main, 4ea3b18), Anleitung claude/menschenfiguren-anleitung.md */
const MENSCH = (() => {
const SVGNS = 'http://www.w3.org/2000/svg';
function setAttrs(e, a) {
  if (!a) return;
  for (const k in a) {
    const v = a[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.setAttribute('class', v);
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'text') e.textContent = v;
    else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
}
function addKids(e, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    e.append(k.nodeType ? k : document.createTextNode(String(k)));
  }
}
function sv(tag, attrs, ...kids) { const e = document.createElementNS(SVGNS, tag); setAttrs(e, attrs); addKids(e, kids); return e; }
const BC = { leaf: '#6fcf5a', leafD: '#2f7d3a', mem: '#ffc94a', kern: '#c3a6ff', plas: '#1d3a6e', wand: '#6fe3b0', vak: '#3f7fd0', chl: '#3fbf5f',
  bone: '#ece5cf', boneD: '#9c916f', mus: '#ff8a7a', musD: '#b8443b', ink: '#c8d2ea', dim: '#8f9cc0', k: '#0d1630', hi: '#ffc94a', pink: '#f7c6dc', yel: '#ffd75e' };
const ml = (d, c, w = 2, x = '') => sv('path', { d, style: `stroke:${c};stroke-width:${w};fill:none;stroke-linecap:round;stroke-linejoin:round;${x}` });
const fl = (d, f, s = BC.k, w = 1.4, x = '') => sv('path', { d, style: `fill:${f};stroke:${s};stroke-width:${w};stroke-linejoin:round;${x}` });
const sn = (...ks) => ctx => ctx.scene.all || ks.every(k => ctx.scene.seen[k]);
const sc = (C, o) => ctx => add(ctx, new C(ctx.sceneEl, o));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
/* ===== Edle Zeichnungen: Verläufe, Schatten, Glanz ===== */
let GRN = 0;
function defsOf(root) { let d = root.querySelector('defs'); if (!d) { d = sv('defs'); root.prepend(d); } return d; }
/* linearer Verlauf; stops [[offset, farbe, deckkraft?]], Richtung (0,0)->(x2,y2) im Objektrahmen */
function grad(root, stops, x2 = 0, y2 = 1, x1 = 0, y1 = 0) {
  root = root.ownerSVGElement || root; const id = (root.id0 || 'b') + 'g' + (GRN++), lg = sv('linearGradient', { id, x1, y1, x2, y2 });
  stops.forEach(([o, c, a]) => lg.append(sv('stop', { offset: o, 'stop-color': c, 'stop-opacity': a == null ? 1 : a }))); defsOf(root).append(lg); return `url(#${id})`;
}
/* radialer Verlauf, Mittelpunkt (cx, cy) und Radius r relativ zum Objekt */
function rgrad(root, stops, cx = 0.4, cy = 0.35, r = 0.75) {
  root = root.ownerSVGElement || root; const id = (root.id0 || 'b') + 'g' + (GRN++), rg = sv('radialGradient', { id, cx, cy, r });
  stops.forEach(([o, c, a]) => rg.append(sv('stop', { offset: o, 'stop-color': c, 'stop-opacity': a == null ? 1 : a }))); defsOf(root).append(rg); return `url(#${id})`;
}
/* weicher Schlagschatten als Filter */
function softShadow(root, dy = 3, blur = 3, a = 0.45) {
  root = root.ownerSVGElement || root; const k = 'sh' + dy + '_' + blur + '_' + a; root.mk = root.mk || {}; if (root.mk[k]) return root.mk[k];
  const id = (root.id0 || 'b') + 'f' + (GRN++), f = sv('filter', { id, x: '-30%', y: '-30%', width: '160%', height: '170%' });
  f.append(sv('feDropShadow', { dx: 0, dy, stdDeviation: blur, 'flood-color': '#000814', 'flood-opacity': a })); defsOf(root).append(f); return (root.mk[k] = `url(#${id})`);
}
/* weicher Bodenschatten unter Figuren */
function groundShadow(root, cx, cy, rx, ry = 5) {
  const f = rgrad(root, [[0, '#000814', 0.55], [1, '#000814', 0]], 0.5, 0.5, 0.5);
  return sv('ellipse', { cx, cy, rx, ry, fill: f });
}
/* Fläche mit Verlauf und feiner Kontur */
const gp = (d, fill, stroke = 'rgba(8,14,34,.85)', w = 1.1, x = '') => sv('path', { d, style: `fill:${fill};stroke:${stroke};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round;${x}` });
/* Glanzlicht */
const gloss = (d, a = 0.35) => sv('path', { d, style: `fill:#fff;opacity:${a};stroke:none` });
/* Auge mit Iris, Pupille und Lichtreflex; schlitz = Katzenpupille */
function artEye(g, x, y, r, iris = '#5a3a1a', schlitz = false) {
  const root = g.ownerSVGElement || g, ig = rgrad(root, [[0, iris], [0.75, iris], [1, '#0b0b12']], 0.45, 0.45, 0.6);
  g.append(sv('ellipse', { cx: x, cy: y, rx: r, ry: r * 0.92, style: `fill:${ig};stroke:#0b0b12;stroke-width:${(r * 0.18).toFixed(2)}` }),
    schlitz ? sv('ellipse', { cx: x, cy: y, rx: r * 0.22, ry: r * 0.8, fill: '#06060c' }) : sv('circle', { cx: x, cy: y, r: r * 0.5, fill: '#06060c' }),
    sv('circle', { cx: x + r * 0.32, cy: y - r * 0.35, r: r * 0.24, fill: '#fff', opacity: 0.95 }), sv('circle', { cx: x - r * 0.3, cy: y + r * 0.35, r: r * 0.1, fill: '#fff', opacity: 0.6 }));
}
/* Haarstriche entlang einer Kontur (dezente Fellstruktur) */
function furStrokes(g, pts, c, len = 5, w = 0.9, a = 0.5) { pts.forEach(([x, y, ang]) => { const r = ang * Math.PI / 180; g.append(ml(`M${x} ${y}l${(len * Math.cos(r)).toFixed(1)} ${(len * Math.sin(r)).toFixed(1)}`, c, w, `opacity:${a}`)); }); }

/* Beschneidungspfad: alles innerhalb der Form d */
function clipOf(root, d) { root = root.ownerSVGElement || root; const id = (root.id0 || 'b') + 'c' + (GRN++), c = sv('clipPath', { id }); c.append(sv('path', { d })); defsOf(root).append(c); return `url(#${id})`; }
/* Form mit Verlauf, Zeichnungen und Schattierung, die nicht über den Rand ragen */
function shaped(g, d, fill, inner = [], stroke = 'rgba(8,14,34,.9)', w = 1.2) {
  const R = g.ownerSVGElement || g, cp = clipOf(R, d), k = sv('g', { 'clip-path': cp });
  g.append(sv('path', { d, style: `fill:${fill};stroke:none` })); k.append(...inner);
  k.append(sv('path', { d, style: `fill:${grad(R, [[0, '#ffffff', 0.16], [0.35, '#ffffff', 0], [0.7, '#000814', 0], [1, '#000814', 0.38]])}` }));
  g.append(k, sv('path', { d, style: `fill:none;stroke:${stroke};stroke-width:${w};stroke-linejoin:round` })); return k;
}

/* ===== Gebogene Röhren und Bänder (Eileiter, Gefäße, Nerven, Wurzeln) ===== */
/* Punkte glatt verbinden (Catmull-Rom), n Zwischenpunkte je Abschnitt */
function smoothPts(P, n = 10) {
  const o = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, P.length - 1)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); }
  }
  o.push(P[P.length - 1]); return o;
}
/* Umriss eines Bandes entlang P mit halber Breite wf(u), u von 0 bis 1 */
function ribbon(P, wf, n = 10) {
  const S = smoothPts(P, n), L = [0]; for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
  const tot = L[L.length - 1] || 1, A = [], B = [];
  S.forEach((p, i) => { const a = S[Math.max(i - 1, 0)], b = S[Math.min(i + 1, S.length - 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, w = typeof wf === 'function' ? wf(L[i] / tot) : wf;
    A.push([p[0] + nx * w, p[1] + ny * w]); B.push([p[0] - nx * w, p[1] - ny * w]); });
  const f = q => q[0].toFixed(1) + ' ' + q[1].toFixed(1);
  return 'M' + A.map(f).join('L') + 'L' + B.reverse().map(f).join('L') + 'Z';
}
/* ===== Menschen ===== */
/* Mensch im Profil (Blick nach links) mit durchscheinender Wirbelsäule und Gehirn */
/* Oberkörper von vorn für Organbilder (Kopf bis Hüfte, Arme hängen seitlich): echte Proportionen, Kopfhöhe 64, Körpermitte x = 130.
   Höhen: Augen 37, Mund 55, Schulterlinie 91, Achsel 121, Zwerchfell etwa 157, Taille 194, unterer Rand 244.
   BODY_ABD setzt die Bauchorgane der Verdauungsbilder (alt um 130/99 gezeichnet) maßstäblich in den Bauchraum. */
const BODY_OUT = 'M130 4C144 4 154 15 154 32C154 41 152 49 148 56C145.4 61 142 64.6 141.5 66L141.5 79C142 85 152 88 166 90.5C179 92.5 189 97 191 109C193 132 192 155 189.5 177C189 198 187.6 222 186 244L176.6 244C177 226 176.5 204 177.5 180C177 158 175.5 138 173 121C173.5 141 170.5 166 168 194C167 210 171 226 174.4 244L85.6 244C89 226 93 210 92 194C89.5 166 86.5 141 87 121C84.5 138 83 158 82.5 180C83.5 204 83 226 83.4 244L74 244C72.4 222 71 198 70.5 177C68 155 67 132 69 109C71 97 81 92.5 94 90.5C108 88 118 85 118.5 79L118.5 66C118 64.6 114.6 61 112 56C108 49 106 41 106 32C106 15 116 4 130 4Z';
const BODY_ABD = 'translate(130 157) scale(0.6) translate(-130 -99)';
function artBodyFront(g, o = {}) {
  const R = g.ownerSVGElement || g, P = (d, fill, x = {}) => { const e = sv('path', { d, fill, ...x }); g.append(e); return e; };
  [105.2, 154.8].forEach(x => g.append(sv('ellipse', { cx: x, cy: 39, rx: 2.8, ry: 5.4, fill: '#3c5290' })));
  /* Körper: Grundfarbe von oben nach unten dunkler, darüber ein weicher Verlauf von links (Licht) nach rechts (Schatten) */
  P(BODY_OUT, grad(R, [[0, '#4a63a6'], [1, '#30447a']])); P(BODY_OUT, grad(R, [[0, '#fff', 0.1], [0.28, '#fff', 0], [0.55, '#00081e', 0], [1, '#00081e', 0.26]], 1, 0));
  /* Arme als eigene runde Formen: zur Achsel hin weicher Schatten, außen Licht (links) oder Schatten (rechts) */
  const ARM = 'M168.6 91.6C180 93.6 189.4 98 191 109C193 132 192 155 189.5 177C189 198 187.6 222 186 244L176.6 244C177 226 176.5 204 177.5 180C177 158 175.5 138 173 121C172.8 110 171.4 99 168.6 91.6Z';
  P(ARM, grad(R, [[0, '#00081e', 0.3], [0.45, '#00081e', 0.1], [1, '#00081e', 0.2]], 1, 0)); P(ARM, grad(R, [[0, '#00081e', 0.3], [0.5, '#00081e', 0.08], [1, '#fff', 0.05]], 1, 0), { transform: 'translate(260 0) scale(-1 1)' });
  /* Brust und Bauch leicht gewölbt, Lichtsaum am Umriss, Schatten unter dem Kinn */
  g.append(sv('ellipse', { cx: 122, cy: 124, rx: 30, ry: 38, fill: rgrad(R, [[0, '#fff', 0.09], [1, '#fff', 0]], 0.5, 0.5, 0.5) }));
  g.append(sv('path', { d: BODY_OUT, 'clip-path': clipOf(R, BODY_OUT), style: 'fill:none;stroke:#bcd0ff;stroke-width:3;opacity:.16' }));
  P('M118.5 64H141.5V80H118.5Z', grad(R, [[0, '#00081e', 0.34], [1, '#00081e', 0]]));
  g.append(sv('path', { d: 'M124 91Q112 88.6 99 92M136 91Q148 88.6 161 92', style: 'fill:none;stroke:rgba(255,255,255,.12);stroke-width:1.6;stroke-linecap:round' }));
  if (!o.face) return {};
  /* Kopf mit Gesicht (für Bilder, in denen die Augen zum Inhalt gehören) */
  return FACE.front(g, { hairC: o.hairC, iris: 1 });
}
/* Mensch fängt einen Ball (Profil, Blick nach rechts): anatomische Figur, Gehirn, Rückenmark, Nervenbahnen, Armbeuger, Ball. M wie früher: Kopf bei etwa x = M − 246. */
class CatchFig {
  constructor(svg, M = 380) {
    const s = 3, X = M - 250, Y = 306, fig = this.fig = personSide('#4f80d6'); fig.setAttribute('transform', `translate(${X} ${Y}) scale(${s})`); svg.append(fig);
    this.P = p => [X + s * p[0], Y + s * p[1]]; const J = this.J0 = fig.pose({}), A = fig.anatomy(J); this.brain = A.brain; this.bf = '#f4a8c0';
    fig.headG.append(sv('path', { d: 'M4.3 -1Q2.2 -3.6 -0.4 -3.1', style: 'fill:none;stroke:#5cd2ff;stroke-width:.55;stroke-linecap:round' }));
    this.eye = sv('circle', { cx: 4.3, cy: -1, r: 1.15, style: 'fill:#ffd75e;opacity:0' }); fig.headG.append(this.eye);
    this.mn = sv('path', { style: 'fill:none;stroke:#ff8a7a;stroke-width:.55;stroke-linecap:round;stroke-linejoin:round' }); fig.append(this.mn);
    let si = 0; J.canal.forEach((q, i) => { if (Math.hypot(q[0] - J.S[0], q[1] - J.S[1]) < Math.hypot(J.canal[si][0] - J.S[0], J.canal[si][1] - J.S[1])) si = i; }); this.si = si;
    this.ball = sv('g'); const tb = rgrad(svg, [[0, '#f4ff9a'], [0.7, '#cfe23a'], [1, '#8aa01a']], 0.35, 0.3, 0.8);
    this.ball.append(sv('circle', { r: 8.5, style: `fill:${tb}` }), ml('M-6 -6Q0 0 -6 6M6 -6Q0 0 6 6', '#fffbe8', 1.3)); svg.append(this.ball);
    /* Der Ball fliegt auf einer festen Wurfparabel zu der Stelle, an der die Hand ihn am Ende hält; die Hand kommt ihm entgegen, nicht umgekehrt. */
    this.end = this.P(fig.pose(this.arm(1)).cup); fig.pose({});
    this.pb = sv('circle', { r: 4.5, fill: '#5cd2ff', filter: `url(#${svg.id0}g)` }); this.po = sv('circle', { r: 4.5, fill: '#ff8a7a', filter: `url(#${svg.id0}g)` }); svg.append(this.pb, this.po);
  }
  /* q: lift, ball (0..1), eye, brain, con (an/aus), sens, mot (Fortschritt der Signale) */
  arm(l) { const S0 = this.J0.S, th = lerp(86, -4, l) * Math.PI / 180, r = lerp(30.4, 27, l); return { openF: l > 0.35, wristF: [S0[0] + r * Math.cos(th), S0[1] + r * Math.sin(th)] }; }
  set(q) {
    const P = this.P, J = this.fig.pose(this.arm(q.lift));
    const mid = this.fig.biceps(J, q.con ? 1 : 0), cs = J.canal[this.si], f = v => v.toFixed(2);
    this.mn.setAttribute('d', `M${f(cs[0])} ${f(cs[1])}L${f(J.S[0])} ${f(J.S[1])}L${f(mid[0])} ${f(mid[1])}`);
    const cup = P(J.cup), E = this.end, bu = Math.max(0, q.ball), bx = lerp(440, E[0], bu), by = lerp(40, E[1] - 7, bu) - 80 * bu * (1 - bu);
    this.ball.setAttribute('transform', `translate(${(bu < 1 ? bx : cup[0]).toFixed(1)} ${(bu < 1 ? by : cup[1] - 7).toFixed(1)})`);
    const put = (p, Pp, u) => { const [x, y] = alongPts(Pp, u); p.setAttribute('cx', x.toFixed(1)); p.setAttribute('cy', y.toFixed(1)); p.style.opacity = u > 0 && u < 1 ? 1 : 0; };
    put(this.pb, [P(J.hp(4.3, -1)), P(J.hp(2.2, -3.2)), P(J.hp(-0.4, -3.1))], q.sens);
    put(this.po, [P(J.hp(-0.4, -3.1)), P(J.hp(-1.9, 0.3)), ...J.canal.slice(this.si).reverse().map(P), P(J.S), P(mid)], q.mot);
    this.brain.style.fill = q.brain ? '#ffd75e' : this.bf; this.eye.style.opacity = q.eye ? 1 : 0;
  }
}

/* ===== Wirbeltiere ===== */
/* Bachforelle von der Seite (Kopf rechts, Länge etwa 150): gibt Gruppen [Schwanzflosse, Rückenflosse, Brustflosse, Schwimmblase] und den Körper zurück */
function artTrout(g) {
  const R = g.ownerSVGElement || g, G = [0, 1, 2, 3].map(() => sv('g', { class: 'bdim' })), body = sv('g', { class: 'bdim' });
  const finC = grad(R, [[0, '#c9b47a', 0.95], [1, '#8a7a4a', 0.9]]), ink = '#2a2a1e', rays = (grp, base, tips) => tips.forEach(([x, y]) => grp.append(ml(`M${base[0]} ${base[1]}L${x} ${y}`, '#5a4a2a', 0.6, 'opacity:.7')));
  const fin = (grp, d) => grp.append(sv('path', { d, style: `fill:${finC};stroke:${ink};stroke-width:.9` }));
  fin(G[0], 'M-50 -6C-58 -10 -66 -20 -77 -27C-73 -13 -70 -5 -66 0C-70 5 -73 13 -77 27C-66 20 -58 10 -50 6Z'); rays(G[0], [-50, 0], [[-75, -24], [-72, -15], [-69, -7], [-67, 0], [-69, 7], [-72, 15], [-75, 24]]);
  fin(G[1], 'M-4 -24C0 -38 8 -44 22 -43C18 -35 18 -29 21 -23Z'); rays(G[1], [8, -23], [[0, -34], [6, -40], [13, -42], [19, -40]]);
  const bodyD = 'M68 0C66 -8 58 -15 46 -19C30 -24 6 -27 -14 -25C-30 -23 -40 -15 -48 -8L-52 -6V6C-40 14 -30 21 -14 23C6 25 30 23 46 17C58 12 66 6 68 0Z';
  fin(body, 'M-22 19C-26 27 -34 31 -42 31C-37 25 -33 19 -29 16Z'); fin(body, 'M2 23C-3 29 -9 33 -15 33C-11 27 -7 23 -2 21Z'); body.append(sv('path', { d: 'M-34 -19C-36 -26 -42 -26 -45 -14Z', style: `fill:${finC};stroke:${ink};stroke-width:.8` }));
  const r = rnd(29), spots = [];
  for (let i = 0; i < 26; i++) { const x = -40 + r() * 84, y = -20 + r() * 18; if (Math.abs(y) < 22 - Math.abs(x) * 0.12) spots.push(sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (0.8 + r() * 0.9).toFixed(1), fill: '#2a2418', opacity: 0.85 })); }
  for (let i = 0; i < 10; i++) { const x = -40 + i * 8.6 + r() * 3, y = -1 + (r() - 0.5) * 7; spots.push(sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 2.2, fill: '#f4ecdc', opacity: 0.8 }), sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 1.3, fill: '#d6402a' })); }
  const scales = []; for (let x = -46; x < 40; x += 3.4) for (let y = -22; y < 22; y += 3.4) scales.push(sv('path', { d: `M${x} ${y}q1.7 1.7 0 3.4`, style: 'fill:none;stroke:#3a3420;stroke-width:.35;opacity:.35' }));
  shaped(body, bodyD, grad(R, [[0, '#5a6a3a'], [0.35, '#a89a5a'], [0.6, '#e0d4a4'], [1, '#f6f2e6']]), [...scales, ...spots,
    sv('path', { d: 'M44 -18C36 -8 35 6 40 16', style: 'fill:none;stroke:#5a4a2a;stroke-width:1.2' }), sv('path', { d: 'M46 -18C40 -8 39 6 44 16C52 12 60 6 64 2C60 -6 54 -14 46 -18Z', fill: '#fff', opacity: 0.12 }),
    ml('M38 -3C10 -4 -20 -2 -48 0', '#3a3420', 0.8, 'stroke-dasharray:1.4 1.6;opacity:.8'), ml('M68 0L57 2.6', ink, 1.1)], ink, 1.2);
  artEye(body, 54, -6, 3.4, '#c9a030'); body.append(sv('circle', { cx: 62, cy: -6.5, r: 0.9, fill: ink }));
  G[3].append(sv('ellipse', { cx: 0, cy: -7, rx: 26, ry: 6.5, style: `fill:${grad(R, [[0, '#ffffff', 0.85], [1, '#c8d8f0', 0.75]])};stroke:#8f9cc0;stroke-width:1` }));
  fin(G[2], 'M41 8C32 13 24 20 15 27C22 27 31 22 41 13Z'); rays(G[2], [40, 10], [[17, 26], [23, 25], [30, 21]]);
  g.append(G[0], G[1], body, G[3], G[2]); return { G, body };
}
/* Vogel im Flug von der Seite (Kopf rechts, Länge etwa 80); Art 'amsel' oder 'star'; gibt eine Funktion zum Flügelschlag zurück */
function artBird(g, art = 'amsel') {
  const R = g.ownerSVGElement || g, P = art === 'star' ? { b: ['#3a4a5a', '#101820'], k: '#e8c040', spot: 1 } : { b: ['#3e3e48', '#121216'], k: '#ff9a1a', ring: 1 };
  const bc = grad(R, [[0, P.b[0]], [1, P.b[1]]]), farW = sv('path', { style: `fill:${P.b[1]};opacity:.9` }), w = sv('path', { style: `fill:${bc};stroke:#000;stroke-width:.6` }), wl = ml('', '#6a6a78', 0.6, 'opacity:.8');
  g.append(farW);
  g.append(sv('path', { d: 'M-20 -3L-40 -7L-43 -1L-40 4L-21 3Z', style: `fill:${bc};stroke:#000;stroke-width:.6` }), ml('M-40 -5L-22 -1M-41 1L-22 1', '#5a5a66', 0.5));
  shaped(g, 'M25 -5C23 -12 15 -14 8 -12C0 -10 -10 -8 -20 -4C-23 -2 -23 2 -20 4C-12 8 2 9 12 6C18 4 25 1 25 -5Z', bc, P.spot ? (() => { const r = rnd(5), a = []; for (let i = 0; i < 22; i++) a.push(sv('circle', { cx: (-16 + r() * 36).toFixed(1), cy: (-9 + r() * 14).toFixed(1), r: 0.8, fill: '#f4f0e0', opacity: 0.8 })); return a; })() : [gloss('M-12 -7C-2 -10 10 -12 18 -10C8 -8 -2 -6 -12 -5Z', 0.18)], '#000', 0.7);
  g.append(sv('path', { d: 'M24 -7L35 -3.5L24 -1Z', style: `fill:${grad(R, [[0, P.k], [1, '#a86a00']])};stroke:#5a3a00;stroke-width:.5` }));
  if (P.ring) g.append(sv('circle', { cx: 17, cy: -6.5, r: 2.6, fill: P.k }));
  g.append(sv('circle', { cx: 17, cy: -6.5, r: 1.6, fill: '#050508' }), sv('circle', { cx: 17.6, cy: -7.1, r: 0.6, fill: '#fff' }));
  g.append(w, wl);
  return ph => { const yt = -34 * Math.cos(ph), sp = (y, k) => `M8 -7C2 ${(-7 + y * 0.25).toFixed(1)} ${-6} ${(y * 0.75).toFixed(1)} ${-20 * k} ${y.toFixed(1)}C${-14 * k} ${(y * 0.55).toFixed(1)} ${-6} ${(y * 0.15 - 1).toFixed(1)} 6 -2Z`;
    w.setAttribute('d', sp(yt, 1)); farW.setAttribute('d', sp(yt * 0.8 - 4, 0.8)); wl.setAttribute('d', `M-2 ${(yt * 0.45).toFixed(1)}L${-14} ${(yt * 0.85).toFixed(1)}M2 ${(yt * 0.3).toFixed(1)}L-8 ${(yt * 0.65).toFixed(1)}`); };
}
/* Kirsche mit Stiel und Glanz */
function artCherry(g, x, y, r = 5) {
  const R = g.ownerSVGElement || g; g.append(ml(`M${x} ${y - r + 1}q2 -8 8 -13`, '#5b7a2a', 1.3), sv('circle', { cx: x, cy: y, r, style: `fill:${rgrad(R, [[0, '#ff6a7a'], [0.6, '#c81e3a'], [1, '#6a0a1a']])};stroke:#3a0610;stroke-width:.7` }), sv('ellipse', { cx: x - r * 0.35, cy: y - r * 0.35, rx: r * 0.28, ry: r * 0.18, fill: '#fff', opacity: 0.7 }));
}
/* Feldhase im Sprung (Kopf rechts, Länge etwa 70); gibt eine Funktion für die Laufphase zurück */
function artHare(g) {
  const R = g.ownerSVGElement || g, fur = grad(R, [[0, '#c9a06a'], [0.6, '#a87a4a'], [1, '#7a5432']]), farC = '#7a5432', ink = '#2a1a0e';
  const legs = [0, 1, 2, 3].map(i => sv('path', { style: `fill:${i < 2 ? farC : fur};stroke:${ink};stroke-width:.7` }));
  g.append(legs[0], legs[1]);
  shaped(g, 'M-26 -2C-30 -14 -20 -22 -6 -22C8 -22 16 -18 22 -12C26 -8 26 0 22 4C14 10 0 12 -12 10C-22 9 -26 6 -26 -2Z', fur, [sv('path', { d: 'M-20 6C-8 12 10 10 22 4L26 14H-24Z', fill: '#f4ecdc' }), ...[[-14, -16], [-4, -18], [6, -16]].map(([x, y]) => ml(`M${x} ${y}q4 2 6 0`, '#6a4a2a', 0.8, 'opacity:.6'))], ink, 0.9);
  g.append(sv('circle', { cx: -27, cy: -6, r: 4.6, style: 'fill:#fbf6ee;stroke:#c9bca0;stroke-width:.6' }));
  shaped(g, 'M14 -14C16 -22 24 -24 30 -20C36 -16 38 -10 34 -6C30 -4 22 -4 18 -6C15 -8 13 -11 14 -14Z', fur, [sv('path', { d: 'M30 -10C34 -9 36 -8 37 -7L36 -4C32 -4 30 -6 30 -10Z', fill: '#f4ecdc' })], ink, 0.9);
  [[16, 0.9, farC], [20, 1, fur]].forEach(([x, k, c]) => g.append(sv('path', { d: `M${x} -20C${x - 6} -30 ${x - 12 * k} -40 ${x - 16 * k} -46C${x - 12 * k} -46 ${x - 4} -36 ${x + 4} -22Z`, style: `fill:${c};stroke:${ink};stroke-width:.7` }), sv('path', { d: `M${x - 16 * k} -46C${x - 14 * k} -46 ${x - 11 * k} -43 ${x - 10 * k} -40L${x - 13 * k} -41Z`, fill: '#1a1208' })));
  artEye(g, 27, -15, 2.4, '#8a5a1a'); g.append(sv('circle', { cx: 36.6, cy: -8.6, r: 1, fill: '#5a3a2a' }), ml('M34 -7l8 -2M34 -6l8 1', '#f4f1ea', 0.4, 'opacity:.8'));
  /* Keule des nahen Hinterbeins, über dem Körper */
  const haunch = sv('g'); haunch.append(sv('path', { d: 'M-25 -1C-26 -10 -18 -14 -11 -11C-5 -8 -4 -1 -7 4C-11 8 -21 7 -25 -1Z', fill: fur }), ml('M-7 4C-11 8 -21 7 -25 -1', ink, 0.7), ml('M-11 -11C-5 -8 -4 -1 -7 4', '#6a4a2a', 0.7, 'opacity:.6'));
  g.append(legs[2], legs[3], haunch);
  return ph => { const st = Math.sin(ph), D = a => a * Math.PI / 180;
    /* Vorderbein: zwei schlanke Glieder; Hinterbein: Oberschenkel, Unterschenkel, langer Hinterfuß */
    const F = (x0, y0, a, a2, w) => { const k = [x0 + Math.cos(D(a)) * 9, y0 + Math.sin(D(a)) * 9], f = [k[0] + Math.cos(D(a + a2)) * 10, k[1] + Math.sin(D(a + a2)) * 10]; return ribbon([[x0, y0], k, f], u => lerp(w, w * 0.5, u), 6); };
    const Hd = (x0, y0, a1, a2, a3, w) => { const k = [x0 + Math.cos(D(a1)) * 11, y0 + Math.sin(D(a1)) * 11], h = [k[0] + Math.cos(D(a2)) * 12, k[1] + Math.sin(D(a2)) * 12], t = [h[0] + Math.cos(D(a3)) * 17, h[1] + Math.sin(D(a3)) * 17]; return ribbon([[x0, y0], k, h, t], u => u < 0.33 ? lerp(w * 1.6, w, u / 0.33) : lerp(w, w * 0.55, (u - 0.33) / 0.67), 10); };
    legs[0].setAttribute('d', Hd(-16, 2, 55 - 30 * st, 125 + 35 * st, 8 + 60 * Math.max(0, st), 3.2)); legs[3].setAttribute('d', Hd(-15, 4, 50 + 30 * st, 128 - 30 * st, 4 + 60 * Math.max(0, -st), 3.8));
    legs[1].setAttribute('d', F(12, 4, 80 + 30 * st, -20, 2.6)); legs[2].setAttribute('d', F(14, 4, 70 + 36 * st, -18, 3)); };
}
/* Lunge von vorn: Luftröhre mit Knorpelspangen, Bronchienbaum, rechter Flügel mit drei, linker mit zwei Lappen (Ursprung: Gabelung der Luftröhre) */
function artLungs(g, cx, cy, s = 1) {
  const R = g.ownerSVGElement || g, w = sv('g', { transform: `translate(${cx} ${cy}) scale(${s})` }), lf = rgrad(R, [[0, '#ffd0da'], [0.6, '#f29aae'], [1, '#c45a74']], 0.45, 0.35, 0.8);
  const Lr = 'M-8 -40C-30 -44 -54 -10 -60 40C-64 76 -50 96 -30 94C-14 92 -8 80 -6 60Z', Ll = 'M8 -40C30 -44 54 -10 60 40C64 76 50 96 30 94C18 92 12 86 10 74C22 66 22 50 10 44Z';
  shaped(w, Lr, lf, [ml('M-58 26C-44 20 -24 22 -8 16', '#b04a64', 1.1, 'opacity:.8'), ml('M-48 60C-36 50 -20 44 -8 40', '#b04a64', 1.1, 'opacity:.8')], '#8a3450', 1.2);
  shaped(w, Ll, lf, [ml('M58 40C44 30 26 22 10 16', '#b04a64', 1.1, 'opacity:.8')], '#8a3450', 1.2);
  const br = (d, wd) => w.append(ml(d, '#a8b4cc', wd + 1.6), ml(d, '#eef2fa', wd));
  br('M0 -86V-6', 7); for (let y = -82; y < -8; y += 6) w.append(ml(`M-3.4 ${y}h6.8`, '#b8c4dc', 1.4));
  br('M0 -6Q-10 0 -22 12', 5); br('M0 -6Q10 0 22 12', 5);
  [['M-22 12L-36 6', 3], ['M-22 12L-40 30', 3], ['M-22 12L-26 46', 3], ['M22 12L38 14', 3], ['M22 12L30 48', 3], ['M-36 6L-46 0M-36 6L-44 14', 1.6], ['M-40 30L-52 34M-40 30L-46 44', 1.6], ['M-26 46L-36 62M-26 46L-22 66', 1.6], ['M38 14L50 10M38 14L48 26', 1.6], ['M30 48L44 58M30 48L30 70', 1.6]].forEach(([d, wd]) => br(d, wd));
  g.append(w); return w;
}
/* Hand im Figurenstil (selbst gezeichnet): Handgelenk bei 0,0, Finger zeigen nach -y, Daumen auf +x.
   pose 'offen' (Finger geschlossen, Daumen locker ab) oder 'locker' (Finger leicht gebeugt, Daumen anliegend).
   Natürlich statt starr: jedes Glied leicht gebeugt, zum kleinen Finger hin mehr; Finger verjüngen sich zur Kuppe. */
/* Hand: Handgelenk bei 0,0, Finger nach −y, Daumen nach +x. pose 'offen' (Stopp), 'weit' (Finger gespreizt), 'locker' (leicht gebeugt). */
function artHand(g, pose = 'offen', sk = '#e8b994', sk2 = '#dca67f') {
  const f = v => v.toFixed(2);
  const cr = (P, n = 8) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, P.length - 1)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(j => 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } } o.push(P[P.length - 1]); return o; };
  const chain = (x, y, dir, L, bend) => { let a = dir * Math.PI / 180; const p = [[x, y]]; L.forEach((l, i) => { a += (bend[i] || 0) * Math.PI / 180; const q = p[p.length - 1]; p.push([q[0] + l * Math.sin(a), q[1] - l * Math.cos(a)]); }); return p; };
  const digit = (pts, w0, w1, col = sk) => { const S = cr(pts), A = [], B = [], N = S.length;
    S.forEach((p, i) => { const a = S[Math.max(i - 1, 0)], b = S[Math.min(i + 1, N - 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (Array.isArray(w0) ? (() => { const sg = Math.min(Math.floor(i / 8), w0.length - 2), t = (i - sg * 8) / 8; return w0[sg] + (w0[sg + 1] - w0[sg]) * t; })() : w0 + (w1 - w0) * i / (N - 1)) / 2; A.push([p[0] - dy / l * w, p[1] + dx / l * w]); B.push([p[0] + dy / l * w, p[1] - dx / l * w]); });
    const r = (Array.isArray(w0) ? w0[w0.length - 1] : w1) / 2; g.append(sv('path', { d: 'M' + A.map(q => f(q[0]) + ' ' + f(q[1])).join('L') + `A${f(r)} ${f(r)} 0 0 0 ${f(B[N - 1][0])} ${f(B[N - 1][1])}` + 'L' + B.reverse().map(q => f(q[0]) + ' ' + f(q[1])).join('L') + 'Z', fill: col, stroke: col, 'stroke-width': 0.55, 'stroke-linejoin': 'round' })); };
  const k = pose === 'locker' ? 0 : 1, wd = pose === 'weit';
  g.append(sv('path', { d: `M-3.5 0.8C-4.3 -1.8 -4.6 -5.4 -4.5 -8.6C-4.3 -9.8 -3.2 -10 -2.4 -10.1C-1 -10.6 1.2 -10.7 2.6 -10.3C3.8 -10.1 4.6 -9.6 4.6 -8.4C4.7 -6.4 ${f(4.9 + 0.4 * k)} -4 ${f(4.6 + 0.6 * k)} -2.2C4.4 -0.8 4 0.4 3.5 0.8Z`, fill: sk, stroke: sk, 'stroke-width': 0.55, 'stroke-linejoin': 'round' }));
  const KN = [[-3.3, -9.5], [-1.15, -10.2], [1.15, -10.3], [3.4, -9.8]], FL = [[2.5, 1.75, 1.5], [3.2, 2.2, 1.75], [3.45, 2.35, 1.85], [3.15, 2.1, 1.75]], FW = [[2.3, 1.8], [2.55, 1.95], [2.65, 2.0], [2.55, 1.95]].map(w => w.map(v => v * (k ? 1 : 1.18)));
  if (wd) FL.forEach(L => L.forEach((v, j) => L[j] = v * 1.1));
  const dirs = wd ? [-11, -4, 3, 10] : k ? [-5, -2, 1, 4] : [-1, 0, 1, 2], bends = k ? [[4, 4, 3], [2, 3, 2], [1, 2, 2], [2, 3, 2]] : [[6, 10, 8], [5, 8, 7], [4, 7, 6], [3, 6, 5]], cols = [sk, sk, sk, sk];
  [0, 1, 2, 3].forEach(i => digit(chain(KN[i][0], KN[i][1] + 1.2, dirs[i], [1.2].concat(FL[i]), [0].concat(bends[i])), FW[i][0], FW[i][1], cols[i]));
  /* Daumen: Sattelgelenk nahe am Handgelenk, Mittelhandknochen bildet den Daumenballen, dann zwei Glieder */
  { const a = wd ? [50, 47, 40] : k ? [42, 40, 33] : [16, 10, 6], P = chain(2.0, -1.2, a[0], k ? [4.4, 2.9, 2.3] : [4.8, 3.6, 2.9], [0, a[1] - a[0], a[2] - a[1]]), M = P[1], I = P[2];
    if (k) { const r = a[1] * Math.PI / 180, n = [-Math.cos(r), -Math.sin(r)], Mi = [M[0] + n[0] * 1.5, M[1] + n[1] * 1.5], Ii = [I[0] + n[0] * 1.3, I[1] + n[1] * 1.3];
      const t = Math.max(0, Math.min(1, (4.7 - Mi[0]) / (Ii[0] - Mi[0]))), L = u => [Mi[0] + (Ii[0] - Mi[0]) * u, Mi[1] + (Ii[1] - Mi[1]) * u], C = L(t), E = L(Math.min(1, t + 0.32));
      g.append(sv('path', { d: `M4.66 ${f(C[1] - 1.3)}Q${f(C[0])} ${f(C[1])} ${f(E[0])} ${f(E[1])}L${f(M[0])} ${f(M[1])}L3.4 ${f(M[1] - 1)}Z`, fill: sk })); }
    digit(P, k ? [4.3, 3.0, 2.6, 2.1] : [4.6, 3.4, 3.0, 2.5], 0); }
  return g;
}
function person(c, o = {}) {
  /* Kind von vorn, im selben Bau wie personSide (6,5 Kopflängen); nach außen wie bisher: Füße bei y = 0, Höhe etwa 47.
     pose(a, l, w): a hebt den rechten Arm zur Seite (0 hängend … 1 „Stopp“ mit offener Hand), l ohne Wirkung (früher Schrittweite), w (−1 … 1) hebt beim Gehen abwechselnd einen Fuß.
     o.armL, o.armR (linker, rechter Arm im Bild): 'haengen' (Standard), 'locker' (etwas mehr gebeugt), 'tasche' (Hand in der Hosentasche); o.tilt neigt den Kopf (Grad), o.feet stellt die Füße weiter.
     Der Arm hebt sich über Schulter- und Ellbogenwinkel (nicht auf gerader Linie), damit auch Zwischenstellungen natürlich aussehen. Für ruhiges Stehen a = 0 verwenden.
     Kleidung: o.top 'tshirt' (Standard), 'lang' (lange Ärmel) oder 'hoodie' (Kapuze, Bauchtasche, Kordeln); o.muster 'streifen', 'balken' oder 'stern' in der Farbe o.c2;
     o.bottom 'lang' (Standard), 'kurz' (kurze Hose, Socken) oder 'rock'; o.pants, o.shoe, o.sole, o.skin, o.hairC als Farben; o.hair 'lang' oder 'bob'. Mehrere Figuren in einem Bild immer unterschiedlich kleiden.
     o.hair 'lang'. Arme und Beine sind je ein Zug mit Muskelprofil (Oberschenkel, Knie, Wade; Oberarm, Ellbogen, Unterarm), die Schulterlinie fällt vom Hals ab.
     Licht von links: jede Form trägt einen weichen Verlauf, keine Umrisslinien. */
  const { dk, add, f, pt, unit, prof, poly, sides, line, bent, GST, part, ik2, handG } = FK;
  const g = sv('g'), G = sv('g', { transform: 'scale(.47)' }); g.append(G);
  /* neue Maße (o.bau): yy rechnet eine bisherige Höhe um, fxx die Breite, U einen ganzen Pfad; ohne o.bau bleibt alles, wie es war */
  const bau = bauVon(o), nb = BAU[bau] ? BAU[bau].v : null, bw = nb ? nb.bein : 1, aw = nb ? nb.arm : 1, sc = (K, k) => k === 1 ? K : K.map(([t, w]) => [t, w * k]);
  const yy = y => { if (!nb) return y; const T = nb.Y, n = T.length; if (y <= T[n - 1][0]) return T[n - 1][1] + (y - T[n - 1][0]) * nb.kopf / 1.08; let i = 1; while (i < n - 1 && T[i][0] > y) i++; return lerp(T[i - 1][1], T[i][1], (y - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); };
  const fxx = y => { if (!nb) return 1; const T = nb.fx, n = T.length; if (y <= T[0][0]) return T[0][1]; if (y >= T[n - 1][0]) return T[n - 1][1]; let i = 1; while (T[i][0] < y) i++; return lerp(T[i - 1][1], T[i][1], (y - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); };
  const U = nb ? (d, nurY) => umPfad(d, (x, y) => [nurY ? x : x * fxx(y), yy(y)]) : d => d;
  const yH = yy(-49.4), yK = yy(-27), yS = yy(-77.9) + (nb ? 1 : 0), yC = yy(-84.6), hx = nb ? nb.hx : 4.9, sx = nb ? nb.sx : 9.5;
  const sk = o.skin || '#e8b994', hairC = o.hairC || '#5a3a22', pa = o.pants || '#3d5283', shC = o.shoe || '#4a8ae0', longS = o.top === 'lang' || o.top === 'hoodie', bare = o.bottom === 'kurz' || o.bottom === 'rock', c2 = o.c2 || '#f4f6ff', hairL = dk(hairC, 1.3), hairD = dk(hairC, 0.72);
  const P = (fill, d = '', o2 = {}) => sv('path', Object.assign({ d, fill }, o2)), ln = (d, col, w, op = 1) => sv('path', { d, style: `fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round;opacity:${op}` });
  /* Verlauf über die ganze Breite einer festen Form (Hemd, Hose): links Lichtsaum, rechts Schatten */
  const GB = [[0, '#fff', 0], [0.3, '#fff', 0], [0.5, '#060a24', 0], [0.8, '#060a24', 0.1], [1, '#060a24', 0.2]], GL = [[0, '#fff', 0.06], [0.2, '#fff', 0], [0.4, '#060a24', 0], [0.7, '#060a24', 0.08], [1, '#060a24', 0.2]];
  const mkG = (st, v) => { const e = sv('linearGradient', Object.assign({ id: 'pf' + (GRN++) }, v ? { x1: 0, y1: 0, x2: 0, y2: 1 } : {})); st.forEach(([of, cl, op]) => e.append(sv('stop', { offset: of, 'stop-color': cl, 'stop-opacity': op }))); G.append(e); return `url(#${e.id})`; };
  const gBody = mkG(GB), gFade = mkG([[0, pa, 1], [0.5, pa, 1], [1, pa, 0]], 1), gDrop = mkG([[0, '#060a24', 0.26], [1, '#060a24', 0]], 1);
  const solid = (col, d) => sv('g', {}, P(col, d), P(gBody, d));
  /* Bein: 0 = Hüfte, 0,49 = Knie, 1 = Hosensaum; außen Oberschenkel und Wade, innen schlanker */
  const lgO = prof(sc([[0, 4.6], [0.12, 4.9], [0.3, 4.5], [0.47, 3.75], [0.55, 3.75], [0.68, 3.95], [0.86, 3.1], [1, 3.0]], bw)), lgI = prof(sc([[0, 4.7], [0.15, 4.4], [0.35, 3.9], [0.47, 3.5], [0.6, 3.6], [0.82, 2.95], [1, 2.9]], bw));
  /* Arm: 0 = Schulter, 0,53 = Ellbogen, 1 = Handgelenk */
  const arO = prof(sc([[0, 3.15], [0.15, 3.3], [0.35, 3.0], [0.52, 2.55], [0.62, 2.7], [0.85, 1.95], [1, 1.62]], aw)), arI = prof(sc([[0, 3.0], [0.3, 2.85], [0.52, 2.45], [0.63, 2.6], [0.86, 1.9], [1, 1.6]], aw));
  /* Ärmel: neu beginnt er mit dem Halbmesser der Schulterkappe (rund, ohne Ecke) und ist am Saum nur wenig weiter als der Arm */
  const kap = longS ? 3.15 * aw + .42 : 3.45 * aw, slO = prof(nb ? [[0, 3.45 * aw], [0.2, 3.45 * aw], [1, 3.3 * aw]] : [[0, 3.5], [1, 3.4]]), slI = prof(nb ? [[0, 3.3 * aw], [0.2, 3.3 * aw], [1, 3.08 * aw]] : [[0, 3.3], [1, 3.15]]);
  const shoe = () => sv('g', {}, P(shC, 'M-4.2 -1.3C-4.5 -4.2 -3 -6.9 0 -6.9C3 -6.9 4.5 -4.2 4.2 -1.3Z'), P('rgba(255,255,255,.3)', 'M-3.1 -2.9C-2.7 -4.7 -1.4 -5.7 0 -5.7C1.4 -5.7 2.7 -4.7 3.1 -2.9Q0 -3.9 -3.1 -2.9Z'),
    P('rgba(6,10,36,.18)', 'M1.9 -6.3C3.6 -5.3 4.5 -3.4 4.2 -1.3H2.6C2.9 -3.1 2.7 -4.9 1.9 -6.3Z'), P(o.sole || '#f2f4f8', 'M-4.35 -1.7H4.35Q4.7 -0.9 4.2 -0.45H-4.2Q-4.7 -0.9 -4.35 -1.7Z'), P('#27304e', 'M-4.2 -0.5H4.2Q4 0 3.5 0H-3.5Q-4 0 -4.2 -0.5Z'));
  const mkLeg = () => ({ lg: part(bare ? sk : pa, 2, GL), sock: P('#eef1f8'), sh: part(pa, 1, GL), shH: P('rgba(6,10,36,.18)'), shoe: shoe() });
  const ARM = { haengen: [10.6, -47.6], locker: [11.1, -48.0], tasche: [7.9, -49.6] }, kind = [ARM[o.armL] ? o.armL : 'haengen', ARM[o.armR] ? o.armR : 'haengen'];
  const mkArm = () => ({ pk: sv('g', { style: 'display:none' }), ar: part(longS ? c : sk, 2), cf: P('rgba(6,10,36,.17)'), wr: sv('circle', { r: 1.6, fill: sk }), hand: handG(sk).rel, sl: part(c), hem: P('rgba(6,10,36,.16)'), cap: sv('circle', { r: nb ? f(kap) : 3.45, fill: c }) });
  const legs = [mkLeg(), mkLeg()], arms = [mkArm(), mkArm()]; arms.forEach((A, k) => { const sg = k ? 1 : -1; A.pk.append(P(dk(pa, 0.93), U(`M${sg * 5.5} -51.6L${sg * 9.6} -50.5L${sg * 9.6} -45.4Q${sg * 7.4} -44.6 ${sg * 5.5} -45.6Z`)), ln(U(`M${sg * 5.5} -51.6L${sg * 9.6} -50.5`), 'rgba(6,10,36,.45)', 0.5)); }); arms.forEach(A => A.hand.children[1].remove()); const wrist = sv('circle', { r: 1.62, fill: sk }), open = artHand(sv('g'), 'offen', sk);
  const pelvis = sv('g', { 'data-teil': 'becken' }, P(nb ? mkG([[0, pa, 1], [0.62, pa, 1], [1, pa, 0]], 1) : gFade, U(nb ? 'M-6 -56H6C7.8 -54.8 9.3 -52.8 9.5 -49.6L9.5 -44H-9.5L-9.5 -49.6C-9.3 -52.8 -7.8 -54.8 -6 -56Z' : 'M-8 -60.5H8C8.9 -57 9.5 -53.4 9.5 -49.6L9.5 -44H-9.5L-9.5 -49.6C-9.5 -53.4 -8.9 -57 -8 -60.5Z')), P(gDrop, U('M-9.2 -51.8Q0 -49.8 9.2 -51.8L9.4 -47.6Q0 -45.6 -9.4 -47.6Z')));
  /* Hemd: Halsausschnitt, abfallende Schulterlinie, Achsel, Taille, leicht geschwungener Saum */
  /* neu: der Hemdumriss steigt am Hals senkrecht an und läuft in einem Bogen (Trapezmuskel) genau in die Schulterkappe ein: kein Knick zwischen Hals, Schulter und Arm.
     hw = halbe Halsbreite, y0 = Halsansatz, (px, py) = Punkt auf der Schulterkappe 32° außen neben ihrem Scheitel, hemdX(y) = halbe Hemdbreite auf der bisherigen Höhe y (Taille bis Saum) */
  const hw = 3.1 * (nb ? nb.hals : 1), y0 = yC + 1.4, hemdX = y => { const m = nb.hemd, B = (a, b, c2, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c2 + t * t * t * d; }; let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const t = (lo + hi) / 2; if (B(-62.4, -58.6, -55, -51.6, t) < y) lo = t; else hi = t; } return B(m.w, m.w, m.h - .5, m.h, (lo + hi) / 2); };
  const hemdN = () => { const m = nb.hemd, r = kap, th = 32 * Math.PI / 180, px = sx + r * Math.sin(th), py = yS - r * Math.cos(th), q = (x, y) => f(x) + ' ' + f(y), Y = v => yy(v);
    const R = [[hw + .05, y0], [hw + .05, y0 + 1.4], [px - 3.39, py - 2.12], [px, py], [m.a, yS - 2.6], [m.a, yS - 2.6], [m.a, yS - 2.6], [m.a + .3, Y(-78.8)], [m.a + .1, Y(-76)], [m.ax, Y(-73.8)], [m.ax - .6, Y(-70)], [m.w + .1, Y(-66)], [m.w, Y(-62.4)], [m.w, Y(-58.6)], [m.h - .5, Y(-55)], [m.h, Y(-51.6)]];
    let d = `M${q(-R[0][0], R[0][1])}Q${q(0, y0 + 2.9)} ${q(R[0][0], R[0][1])}`; for (let i = 1; i < R.length; i += 3) d += `C${q(...R[i])} ${q(...R[i + 1])} ${q(...R[i + 2])}`;
    d += `Q${q(0, Y(-49.6))} ${q(-m.h, Y(-51.6))}`; for (let i = R.length - 1; i > 0; i -= 3) d += `C${q(-R[i - 1][0], R[i - 1][1])} ${q(-R[i - 2][0], R[i - 2][1])} ${q(-R[i - 3][0], R[i - 3][1])}`; return d + 'Z'; };
  const SHd = nb ? hemdN() : 'M-3.5 -83.6Q0 -80.7 3.5 -83.6C5.6 -82.9 7.9 -82 9.6 -81.2C9.9 -78.8 9.7 -76 9.1 -73.8C8.5 -70 7.8 -66 7.7 -62.4C7.7 -58.6 8.6 -55 9.1 -51.6Q0 -49.6 -9.1 -51.6C-8.6 -55 -7.7 -58.6 -7.7 -62.4C-7.8 -66 -8.5 -70 -9.1 -73.8C-9.7 -76 -9.9 -78.8 -9.6 -81.2C-7.9 -82 -5.6 -82.9 -3.5 -83.6Z';
  const clipS = sv('clipPath', { id: 'pf' + (GRN++) }, P('#000', SHd)), mu = sv('g', { 'clip-path': `url(#${clipS.id})` });
  if (o.muster === 'streifen') for (let y = -80.4; y < -51; y += 4.5) mu.append(sv('rect', { x: -12, y: nb ? f(yy(y)) : y, width: 24, height: 2, fill: c2, opacity: 0.8 }));
  if (o.muster === 'balken') mu.append(sv('rect', { x: -12, y: nb ? f(yy(-75)) : -75, width: 24, height: 5.4, fill: c2, opacity: 0.85 }));
  if (o.muster === 'stern') mu.append(P(c2, U('M0 -74.4L1 -71.4H4.1L1.6 -69.5L2.5 -66.5L0 -68.3L-2.5 -66.5L-1.6 -69.5L-4.1 -71.4H-1Z', 1), { opacity: 0.9 }));
  if (o.top === 'hoodie') mu.append(P('rgba(6,10,36,.13)', U('M-5.6 -62H5.6L7.3 -54.2H-7.3Z')), ln(U('M-5.6 -62H5.6'), 'rgba(6,10,36,.22)', 0.5), ln(nb ? `M-1.5 ${f(y0 + 1.2)}L-1.9 ${f(yy(-76))}M1.5 ${f(y0 + 1.2)}L1.9 ${f(yy(-76))}` : 'M-1.5 -82.4L-1.9 -76M1.5 -82.4L1.9 -76', c2, 0.55), ln(nb ? `M${f(-hemdX(-52.9) + .2)} ${f(yy(-52.9))}Q0 ${f(yy(-50.9))} ${f(hemdX(-52.9) - .2)} ${f(yy(-52.9))}` : 'M-8.9 -52.9Q0 -50.9 8.9 -52.9', 'rgba(6,10,36,.16)', 1.7));
  const shirt = sv('g', {}, clipS, P(c, SHd), mu, P(gBody, SHd)), collar = ln(nb ? `M${f(-hw + .3)} ${f(y0 + .4)}Q0 ${f(y0 + 2.7)} ${f(hw - .3)} ${f(y0 + .4)}` : 'M-3.5 -83.6Q0 -80.7 3.5 -83.6', dk(c, 0.78), 0.8), hemS = ln(nb ? `M${f(-hemdX(-52.3) + .15)} ${f(yy(-52.3))}Q0 ${f(yy(-50.3))} ${f(hemdX(-52.3) - .15)} ${f(yy(-52.3))}` : 'M-8.95 -52.3Q0 -50.3 8.95 -52.3', 'rgba(6,10,36,.2)', 0.55);
  const hood = o.top === 'hoodie' ? P(dk(c, 0.8), nb ? `M${f(-hw - 2.6)} ${f(y0 - .3)}C${f(-hw - 2)} ${f(y0 - 4.2)} ${f(-hw * .7)} ${f(y0 - 5.6)} 0 ${f(y0 - 5.6)}C${f(hw * .7)} ${f(y0 - 5.6)} ${f(hw + 2)} ${f(y0 - 4.2)} ${f(hw + 2.6)} ${f(y0 - .3)}C${f(hw + 1)} ${f(y0 + 2.4)} ${f(-hw - 1)} ${f(y0 + 2.4)} ${f(-hw - 2.6)} ${f(y0 - .3)}Z` : 'M-6.6 -83.9C-5.9 -88.4 -3.8 -90.2 0 -90.2C3.8 -90.2 5.9 -88.4 6.6 -83.9C4.6 -81.2 -4.6 -81.2 -6.6 -83.9Z') : sv('g');
  const SKd = U('M-9.3 -53.6H9.3C10.1 -47 11 -40.4 12 -34Q0 -31.6 -12 -34C-11 -40.4 -10.1 -47 -9.3 -53.6Z'), skirt = o.bottom === 'rock' ? sv('g', { 'data-teil': 'rock' }, P(pa, SKd), P(gBody, SKd), ln(U('M-11.9 -34.6Q0 -32.2 11.9 -34.6'), 'rgba(6,10,36,.2)', 0.55)) : sv('g');
  const pit = sv('g');
  /* neu: Hals in der Breite des kleineren Kopfs, reicht bis unter den Halsausschnitt */
  const neck = nb ? sv('g', {}, P(dk(sk, 0.93), `M${f(-hw)} ${f(yC - 4.4)}V${f(y0 + .4)}C${f(-hw * .61)} ${f(y0 + 3.1)} ${f(hw * .61)} ${f(y0 + 3.1)} ${f(hw)} ${f(y0 + .4)}V${f(yC - 4.4)}Z`), P('rgba(90,45,25,.24)', `M${f(-hw)} ${f(yC - 4.4)}V${f(yC - 1.6)}Q0 ${f(yC + .8)} ${f(hw)} ${f(yC - 1.6)}V${f(yC - 4.4)}Z`))
    : sv('g', {}, P(dk(sk, 0.93), 'M-3.1 -89V-83.2C-1.9 -80.5 1.9 -80.5 3.1 -83.2V-89Z'), P('rgba(90,45,25,.24)', 'M-3.1 -89V-86.2Q0 -83.8 3.1 -86.2V-89Z'));
  /* Kopf: etwas größer gezeichnet (Kinn bleibt an seiner Stelle); Haar mit Fülle am Scheitel und Glanz, Augen mit Lichtpunkt, Brauen, Wangenrot */
  /* neu: Kopf kleiner und mit dem Kinn höher. Der Wortlaut 'translate(0 -84.6)' bleibt stehen, weil antik() und andere Hüllen die Kopfgruppe daran erkennen; neu gibt es dafür g.kopf. */
  const head = sv('g', { transform: nb ? `translate(0 ${f(yC + 84.6)}) rotate(${o.tilt || 0} 0 -84.6) translate(0 -84.6) scale(${nb.kopf}) translate(0 84.6)` : `rotate(${o.tilt || 0} 0 -84.6) translate(0 -84.6) scale(1.08) translate(0 84.6)` }), lang = o.hair === 'lang' || o.hair === 'bob';
  if (o.hair === 'bob') head.append(P(hairC, 'M-6.3 -94C-7.5 -90.6 -7.5 -87.8 -6.9 -85.4C-5.8 -84.3 -4.2 -84.5 -3.3 -85.6H3.3C4.2 -84.5 5.8 -84.3 6.9 -85.4C7.5 -87.8 7.5 -90.6 6.3 -94Z'), P('rgba(6,10,36,.18)', 'M3.3 -85.6C4.2 -84.5 5.8 -84.3 6.9 -85.4C7.5 -87.8 7.5 -90.6 6.3 -94C6 -90.6 5 -87.6 3.3 -85.6Z'));
  else if (lang) head.append(P(hairC, 'M-6.2 -94C-7.6 -89 -7.5 -83.4 -6.5 -79C-5.3 -77.9 -3.7 -78.3 -3 -79.9C-3.4 -82 -3.4 -84 -3.1 -86H3.1C3.4 -84 3.4 -82 3 -79.9C3.7 -78.3 5.3 -77.9 6.5 -79C7.5 -83.4 7.6 -89 6.2 -94Z'),
    P('rgba(6,10,36,.2)', 'M3.1 -86C3.4 -84 3.4 -82 3 -79.9C3.7 -78.3 5.3 -77.9 6.5 -79C7.5 -83.4 7.6 -89 6.2 -94C6 -90 5.2 -87.4 3.1 -86Z'), ln('M-5.6 -90C-6 -86.4 -5.8 -83 -5 -80M5.4 -90C5.9 -86.6 5.7 -83.2 4.9 -80.2', hairL, 0.3, 0.55));
  head.append(sv('ellipse', { cx: -5.8, cy: -92, rx: 0.8, ry: 1.4, fill: dk(sk, 0.92) }), sv('ellipse', { cx: 5.8, cy: -92, rx: 0.8, ry: 1.4, fill: dk(sk, 0.84) }),
    P(sk, 'M0 -100C3.4 -100 5.7 -97.4 5.7 -93.4C5.7 -91.2 5.2 -89.2 4.3 -87.6C3.3 -85.8 1.7 -84.6 0 -84.6C-1.7 -84.6 -3.3 -85.8 -4.3 -87.6C-5.2 -89.2 -5.7 -91.2 -5.7 -93.4C-5.7 -97.4 -3.4 -100 0 -100Z'),
    P('rgba(120,60,30,.13)', 'M3.6 -99C5 -97.8 5.7 -95.8 5.7 -93.4C5.7 -91.2 5.2 -89.2 4.3 -87.6C3.3 -85.8 1.7 -84.6 0 -84.6C2.4 -86.4 3.8 -89.6 3.9 -93C3.95 -95.2 3.9 -97.2 3.6 -99Z'),
    sv('ellipse', { cx: -3.2, cy: -89.7, rx: 1.25, ry: 0.8, fill: '#f08a7a', opacity: 0.22 }), sv('ellipse', { cx: 3.1, cy: -89.7, rx: 1.2, ry: 0.8, fill: '#f08a7a', opacity: 0.2 }));
  if (lang) head.append(P(hairC, 'M-6.05 -91.4C-7 -98.9 -3.4 -101.6 0 -101.6C3.6 -101.6 7 -99.1 6.05 -91.6C5.5 -95 4 -96.9 1.9 -97.3C-0.8 -96 -4.4 -95.1 -6.05 -91.4Z'),
    P(hairL, 'M-4.9 -98.3C-3 -100.6 0.4 -101.1 3.2 -100.3C0.4 -100.1 -2.4 -99 -4 -97.1Z', { opacity: 0.4 }), ln('M1.6 -97.6C-0.6 -96.6 -3.6 -95.6 -5.4 -93.2', hairD, 0.3, 0.6));
  else head.append(P(hairC, 'M-6 -92.3C-6.9 -99 -3.4 -101.5 0.2 -101.5C3.8 -101.5 6.9 -99.1 6 -92.5C5.6 -94.7 4.8 -96.3 3.5 -97.1C1.2 -95.7 -2.6 -95 -5 -95.7C-5.6 -94.7 -5.9 -93.5 -6 -92.3Z'),
    P(hairL, 'M-4.7 -98.3C-2.8 -100.5 0.4 -101 3.2 -100.3C0.4 -100.1 -2.2 -99 -3.8 -97.2Z', { opacity: 0.4 }), ln('M3.2 -97.4C1 -96.2 -2.4 -95.6 -4.8 -96.2M4.6 -98.6C2.6 -99.6 -0.4 -99.6 -2.6 -98.6', hairD, 0.3, 0.6));
  head.append(ln('M-3.3 -93.75Q-2.2 -94.3 -1.2 -93.85M1.2 -93.85Q2.2 -94.3 3.3 -93.75', hairD, 0.42), sv('ellipse', { cx: -2.2, cy: -92.05, rx: 0.6, ry: 0.8, fill: '#2e211a' }), sv('ellipse', { cx: 2.2, cy: -92.05, rx: 0.6, ry: 0.8, fill: '#2e211a' }),
    sv('circle', { cx: -2.0, cy: -92.35, r: 0.2, fill: '#fff' }), sv('circle', { cx: 2.4, cy: -92.35, r: 0.2, fill: '#fff' }),
    P('rgba(120,60,30,.22)', 'M-0.2 -90.9C0.5 -90.1 0.7 -89.6 0.1 -89.3C-0.3 -89.2 -0.6 -89.4 -0.6 -89.6C-0.1 -89.6 0 -90.1 -0.2 -90.9Z'), ln('M-1.5 -88Q0 -87 1.5 -88', '#a2584a', 0.42));
  const legEls = Lg => bare ? [Lg.lg, Lg.sock, Lg.shoe].concat(o.bottom === 'kurz' ? [Lg.sh, Lg.shH] : []) : [Lg.shoe, Lg.lg], armEls = A => longS ? [A.wr, A.hand, A.ar, A.cf, A.pk, A.cap] : [A.ar, A.wr, A.hand, A.pk, A.cap, A.sl, A.hem];
  G.append(...legEls(legs[0]), ...legEls(legs[1]), pelvis, skirt, ...armEls(arms[0]), ...armEls(arms[1]), wrist, open, hood, neck, shirt, pit, collar, hemS, head);
  g.pose = (a = 0, l = 0, w = 0) => {
    a = a * a * (3 - 2 * a);
    [-1, 1].forEach((sg, k) => { const r = Math.max(0, sg * w), Lg = legs[k], fw = o.feet || 0, H = nb ? [sg * hx, yH] : [sg * 4.9, -49.4], K = nb ? [sg * (hx - .15 + fw * 0.5), yK - 2.4 * r] : [sg * (4.75 + fw * 0.5), -27 - 2.4 * r], B = [sg * (4.6 + fw), -4.4 - 3.6 * r], [C, T] = bent(H, K, B, 3.4), slim = fn => bare ? t2 => fn(t2) * lerp(1, 0.84, Math.min(1, t2 / 0.42)) : fn, [R, L] = sides(C, T, slim(sg > 0 ? lgO : lgI), slim(sg > 0 ? lgI : lgO), false);
      Lg.lg.set(L, R, [0, 15, 30], C);
      if (bare) { Lg.sock.setAttribute('d', poly([L[26], L[30], R[30], R[26]])); if (o.bottom === 'kurz') { const wide = fn => t2 => fn(t2) + 0.35, [R2, L2] = sides(C, T, wide(sg > 0 ? lgO : lgI), wide(sg > 0 ? lgI : lgO), false); Lg.sh.set(L2.slice(0, 13), R2.slice(0, 13)); Lg.shH.setAttribute('d', poly([L2[11], L2[12], R2[12], R2[11]])); } } Lg.shoe.setAttribute('transform', `translate(${f(B[0] + sg * 0.8)} ${f(B[1] + 4.4)}) rotate(${sg * -7}) scale(1.08)`); });
    [-1, 1].forEach((sg, k) => { const up = sg > 0 ? a : 0, Ar = arms[k], S = nb ? [sg * sx, yS] : [sg * 9.5, -77.9], bs = nb ? [ARM[kind[k]][0] + sx - 9.5 + (hx - 4.9) * .6, ARM[kind[k]][1] + yS + 77.9] : ARM[kind[k]], E0 = ik2(S, [sg * bs[0], bs[1]], 16.2, 14.2, -sg), W0 = add(E0, unit(E0, [sg * bs[0], bs[1]]), 14.2);
      /* Winkel von der Senkrechten nach außen: Oberarm und Unterarm; „Stopp“ = Oberarm 50°, Unterarm 172° (fast senkrecht nach oben) */
      const t1 = lerp(Math.atan2(sg * (E0[0] - S[0]), E0[1] - S[1]), 50 * Math.PI / 180, up), t2 = lerp(Math.atan2(sg * (W0[0] - E0[0]), W0[1] - E0[1]), 172 * Math.PI / 180, up);
      const E = add(S, [sg * Math.sin(t1), Math.cos(t1)], 16.2), u = [sg * Math.sin(t2), Math.cos(t2)], W = add(E, u, 14.2), us = unit(S, E), inP = kind[k] === 'tasche' && up < 0.06;
      { const [C, T] = bent(S, E, W, 6.5), wd = fn => longS ? t2 => fn(t2) + 0.42 : fn, [R, L] = sides(C, T, wd(sg > 0 ? arO : arI), wd(sg > 0 ? arI : arO), false), fl = R[15][0] + R[15][1] < L[15][0] + L[15][1]; Ar.ar.set(fl ? R : L, fl ? L : R, [0, 15, 30], C); if (longS) Ar.cf.setAttribute('d', poly([L[28], L[30], R[30], R[28]])); }
      Ar.cap.setAttribute('cx', f(S[0])); Ar.cap.setAttribute('cy', f(S[1])); if (!longS) { const [C, T] = line(add(S, us, 0.4), add(S, us, 8.2), 6), [R, L] = sides(C, T, sg > 0 ? slO : slI, sg > 0 ? slI : slO, false); Ar.sl.set(L, R); Ar.hem.setAttribute('d', poly([L[5], L[6], R[6], R[5]])); }
      const op = up > 0.5; Ar.hand.style.display = op || inP ? 'none' : ''; Ar.pk.style.display = inP ? '' : 'none'; if (nb) Ar.wr.style.display = inP ? 'none' : ''; /* hängende Hand: von vorn schmaler gesehen und leicht zum Oberschenkel gedreht */
      Ar.wr.setAttribute('cx', f(W[0])); Ar.wr.setAttribute('cy', f(W[1])); Ar.hand.setAttribute('transform', `translate(${pt(add(W, u, -0.3))}) rotate(${f(Math.atan2(-u[0], u[1]) * 180 / Math.PI + sg * 7)}) scale(${-sg * 0.86} 0.97)`);
      if (sg > 0) { wrist.style.display = open.style.display = op ? '' : 'none'; wrist.setAttribute('cx', f(W[0])); wrist.setAttribute('cy', f(W[1])); /* offene Hand in der Achse des Unterarms: kein Knick am Handgelenk */
        open.setAttribute('transform', `translate(${pt(add(W, u, -0.5))}) rotate(${f(Math.atan2(u[0], -u[1]) * 180 / Math.PI)}) scale(-0.56 0.56)`); } });
  };
  /* für Hüllen (antik, Überlagerungen): g.kopf = Kopfgruppe, g.um(d) rechnet einen Pfad vom bisherigen Gerüst auf diese Figur um (g.um(d, 1) nur die Höhen), g.ort(x, y) einen Punkt */
  g.kopf = head; g.um = U; g.ort = (x, y) => nb ? [x * fxx(y), yy(y)] : [x, y]; g.bau = nb ? bau : null;
  if (nb) { g.masse = { kinn: -yC, scheitel: -yy(-100), schulter: -yS, huefte: -yH, knie: -yK, hemdX }; g.setAttribute('data-pp-hand', nb.hand); }
  g.pose(0); return g;
}
/* Werkzeuge für die Menschenfiguren: glatte Breitenprofile, Züge über zwei Knochen, Flächen mit weichem Verlauf quer zur Form */
const FK = (() => {
  const dk = (hex, k) => '#' + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).toString(16).padStart(2, '0')).join('');
  const DEG = Math.PI / 180, dir = a => [Math.sin(a * DEG), -Math.cos(a * DEG)], add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k], f = v => v.toFixed(2), pt = p => f(p[0]) + ' ' + f(p[1]);
  const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  /* Breitenprofil als glatte Kurve durch die Stützpunkte (kubisch, ohne Stufen), damit die Umrisse fließen */
  const prof = K => { const n = K.length, m = K.map((k, i) => i === 0 ? (K[1][1] - K[0][1]) / (K[1][0] - K[0][0]) : i === n - 1 ? (K[n - 1][1] - K[n - 2][1]) / (K[n - 1][0] - K[n - 2][0]) : (K[i + 1][1] - K[i - 1][1]) / (K[i + 1][0] - K[i - 1][0]));
    return t => { if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 1; while (K[i][0] < t) i++; const h = K[i][0] - K[i - 1][0], u = (t - K[i - 1][0]) / h, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * K[i - 1][1] + (u3 - 2 * u2 + u) * h * m[i - 1] + (-2 * u3 + 3 * u2) * K[i][1] + (u3 - u2) * h * m[i]; }; };
  const poly = P => 'M' + P.map(pt).join('L') + 'Z';
  const sides = (C, T, fr, bk, up) => { const F = [], B = [], NN = [], n = C.length; for (let i = 0; i < n; i++) { const a = C[Math.max(i - 1, 0)], b = C[Math.min(i + 1, n - 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nn = up ? [-dy / l, dx / l] : [dy / l, -dx / l]; NN.push(nn); F.push(add(C[i], nn, fr(T[i]))); B.push(add(C[i], nn, -bk(T[i]))); } return [F, B, NN]; };
  const line = (A, B, n = 10) => { const C = [], T = []; for (let i = 0; i <= n; i++) { C.push([lerp(A[0], B[0], i / n), lerp(A[1], B[1], i / n)]); T.push(i / n); } return [C, T]; };
  /* Zwei Knochen als ein Zug: die Mittellinie läuft am Gelenk im Bogen, T zählt entlang der Knochen (Gelenk immer bei l1 / (l1 + l2)) */
  const bent = (A, K, B, r, n = 10) => { const u1 = unit(A, K), u2 = unit(K, B), l1 = Math.hypot(K[0] - A[0], K[1] - A[1]), l2 = Math.hypot(B[0] - K[0], B[1] - K[1]); r = Math.min(r, l1 * 0.45, l2 * 0.45); const K0 = add(K, u1, -r), K1 = add(K, u2, r), C = [], D = [];
    for (let i = 0; i <= n; i++) { C.push([lerp(A[0], K0[0], i / n), lerp(A[1], K0[1], i / n)]); D.push((l1 - r) * i / n); }
    for (let i = 1; i < n; i++) { const t = i / n, a0 = (1 - t) * (1 - t), a1 = 2 * t * (1 - t), a2 = t * t; C.push([a0 * K0[0] + a1 * K[0] + a2 * K1[0], a0 * K0[1] + a1 * K[1] + a2 * K1[1]]); D.push(l1 - r + 2 * r * t); }
    for (let i = 0; i <= n; i++) { C.push([lerp(K1[0], B[0], i / n), lerp(K1[1], B[1], i / n)]); D.push(l1 + r + (l2 - r) * i / n); }
    return [C, D.map(v => v / (l1 + l2))]; };
  const band = (F, B, k0, k1) => poly(F.map((p, i) => [lerp(p[0], B[i][0], k0), lerp(p[1], B[i][1], k0)]).concat(F.map((p, i) => [lerp(p[0], B[i][0], k1), lerp(p[1], B[i][1], k1)]).reverse()));
  /* Weiche Formschattierung als Verlauf quer zur Form: vorn ein Lichtsaum, zur Rückseite hin dunkler. Jeder Abschnitt (Knochen) hat einen eigenen Verlauf, die Grundfläche bleibt ein Zug. */
  const GST = [[0, '#fff', 0.12], [0.2, '#fff', 0], [0.36, '#060a24', 0], [0.62, '#060a24', 0.07], [0.82, '#060a24', 0.14], [1, '#060a24', 0.22]];
  const sa = (e, k, v) => { if (e['_' + k] !== v) { e['_' + k] = v; e.setAttribute(k, v); } };
  const part = (col, ns = 1, st = GST) => { const G = sv('g'), a = sv('path', { fill: col }), gr = [], ov = []; G.append(a); G.gid = [];
    for (let k = 0; k < ns; k++) { const id = 'ps' + (GRN++), e = sv('linearGradient', { id, gradientUnits: 'userSpaceOnUse' }); st.forEach(([of, cl, op]) => e.append(sv('stop', { offset: of, 'stop-color': cl, 'stop-opacity': op }))); const q = sv('path', { fill: `url(#${id})` }); gr.push(e); ov.push(q); G.gid.push(id); G.append(e, q); }
    G.gr = gr; G.set = (F, B, cut, C) => { sa(a, 'd', poly(F.concat(B.slice().reverse()))); const n = F.length, cs = cut || Array.from({ length: ns + 1 }, (_, k) => Math.round(k * (n - 1) / ns));
      for (let k = 0; k < ns; k++) { const i0 = cs[k], i1 = cs[k + 1], m = (i0 + i1) >> 1, e = gr[k]; let p1 = F[m], p2 = B[m];
        if (C) { const j = cs[1], u = unit(F[m], B[m]); p1 = add(C[m], u, -Math.hypot(F[j][0] - C[j][0], F[j][1] - C[j][1])); p2 = add(C[m], u, Math.hypot(B[j][0] - C[j][0], B[j][1] - C[j][1])); }
        sa(e, 'x1', f(p1[0])); sa(e, 'y1', f(p1[1])); sa(e, 'x2', f(p2[0])); sa(e, 'y2', f(p2[1])); sa(ov[k], 'd', poly(F.slice(i0, i1 + 1).concat(B.slice(i0, i1 + 1).reverse()))); } }; return G; };
  const mixc = (hex, col, al) => { const A = [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16)), q = col === '#fff' ? [255, 255, 255] : [6, 10, 36]; return '#' + A.map((v, k) => Math.round(v + (q[k] - v) * al).toString(16).padStart(2, '0')).join(''); };
  const ik2 = (P, Q, l1, l2, sgn) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1e-3), a = Math.atan2(dy, dx), b = a + sgn * Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))); return [P[0] + l1 * Math.cos(b), P[1] + l1 * Math.sin(b)]; };
  /* Hand im Profil in wahrer Größe (Länge etwa 9,5): Handgelenk bei 0,0, Finger nach +y, vorn (+x) der Daumen. Locker hängend und offen (zum Fangen, Handfläche nach +x). Keine Linien: Hand und Daumen überlappen in derselben Farbe. */
  const handG = col => { const G = sv('g'), P = (d, fl = col) => sv('path', { d, fill: fl });
    G.rel = sv('g', {}, P('M-1.65 -0.6C-1.9 0.8 -2.2 2.2 -2.2 3.6C-2.2 5 -2 6.4 -1.75 7.3C-1.55 7.95 -0.95 7.9 -0.85 7.3C-0.75 8.5 -0.25 9.1 0.2 9.05C0.6 9 0.75 8.5 0.7 8C1 9 1.5 9.3 1.9 9.1C2.3 8.9 2.3 8.2 2.15 7.5C2.5 7.9 2.95 7.7 2.9 7.1C2.75 5.8 2.3 4.6 2.1 3.4C1.95 2.2 1.9 0.8 1.7 -0.6Z'),
      P('M-1.65 -0.6C-1.9 0.8 -2.2 2.2 -2.2 3.6C-2.2 5 -2 6.4 -1.75 7.3C-1.6 7.8 -1.2 7.9 -0.95 7.6C-1.2 6.2 -1.3 4.6 -1.2 3.2C-1.1 1.9 -0.9 0.6 -0.8 -0.6Z', 'rgba(6,10,36,.13)'),
      P('M0.9 0.2C1.9 0.5 2.7 1.4 2.95 2.6C3.15 3.6 3.2 4.7 3 5.5C2.85 6.05 2.25 6.1 2.05 5.6C1.8 4.8 1.7 4 1.4 3.2C1.1 2.4 0.7 1.4 0.9 0.2Z'));
    G.open = sv('g', { style: 'display:none' }, P('M-1.6 -0.6C-1.9 1 -2 2.8 -1.8 4.6C-1.6 6.4 -1 8.2 0.1 9.5C0.8 10.3 1.9 10.6 2.5 10.1C3 9.7 2.7 9 2.1 8.4C1.4 7.6 1 6.4 1 5.2C1 3.2 1.5 1.2 1.6 -0.6Z'),
      P('M-1.6 -0.6C-1.9 1 -2 2.8 -1.8 4.6C-1.6 6.4 -1 8.2 0.1 9.5C0.5 9.95 1 10.25 1.5 10.35C0.3 9 -0.5 7 -0.75 5C-0.95 3.2 -0.9 1.2 -0.7 -0.6Z', 'rgba(6,10,36,.13)'),
      P('M0.8 0.1C1.9 0.5 3 1.3 3.8 2.3C4.4 3 4.9 3.9 4.5 4.3C4.1 4.7 3.4 4.3 2.9 3.8C2.2 3.2 1.5 2.9 0.9 2.9Z'));
    G.append(G.rel, G.open); return G; };
  return { dk, DEG, dir, add, f, pt, unit, prof, poly, sides, line, bent, band, GST, sa, part, mixc, ik2, handG };
})();
/* ===== Neue Körpermaße (Entwurf, 25.12.2026; Norbert: elegantere Proportionen, keine Knicke an Hüfte, Knie, Ellbogen, Hals) =====
   Schalter o.bau an person(), personSide(), antik(), antikSide(): 'mann', 'frau' (Erwachsene, 8 Kopfhöhen) oder 'kind' (6¾ Kopfhöhen).
   Ohne o.bau entsteht die bisherige Figur unverändert. Höhen in Einheiten der Figur (Körperhöhe 100, Sohle bei 0).
   Erwachsene: Kinn 87,5 · Schultergelenk 80,5 bis 81 · Hüftgelenk 52,2 bis 52,4 · Knie 28,4. Kind: Kinn 86 · Schulter 79,4 · Hüfte 51 · Knie 27,7.
   Die Gesamthöhe (Sohle bis Scheitel ohne Haar) bleibt: Erwachsene 100, Kind 101 wie bisher. Ober- und Unterarm behalten ihre Länge.
   v = Vorderansicht (person): Y = Höhen alt → neu (stückweise gerade; darüber wächst der Kopf vom Kinn aus mit kopf), kopf = Kopfmaßstab,
       sx/hx = Schulter-/Hüftgelenk seitlich, bein/arm = Faktor der Glieddicke, hals = Faktor der Halsbreite,
       hemd = Hemdumriss (a Schulterspitze, ax Achsel, w Taille, h Saum), fx = Breitenfaktor fester Pfade je alter Höhe, hand = Handlänge der Papierschicht.
   s = Seitenansicht (personSide): os/us = Ober-/Unterschenkel, dh = so viel höher steht die Hüfte (nur im Stehen, siehe pose), ws = Wirbelsäulenabschnitte,
       hals = Halsansatz bis Kopfmitte, kopf = Kopfmaßstab, rh = Halbmesser der Hüftscheibe (Becken): Rumpf und Oberschenkel beginnen genau mit dieser
       halben Dicke und laufen deshalb in jeder Haltung rund in die Scheibe ein. TF/TB = Rumpf und Hals als ein Zug (halbe Tiefe vorn/hinten, gemessen
       ab Hüftgelenk), lgF/lgB = Hosenbein, nF/nB = nacktes Bein, arm = Faktor der Armdicke, cap = Schulterkappe und Ärmelansatz. */
const BAU = {
  mann: {
    v: { Y: [[0, 0], [-4.4, -4.4], [-27, -28.4], [-49.4, -52.2], [-77.9, -80.5], [-84.6, -87.5]], kopf: .812, sx: 9.8, hx: 4.9, bein: .95, arm: 1, hals: .9,
      hemd: { a: 9.9, ax: 9.3, w: 7.3, h: 9.3 }, fx: [[-81.2, 1.03], [-73.8, 1.02], [-62.4, .95], [-53.4, .95], [-49.6, .97], [-34, .97], [0, 1]], hand: 10.6 },
    s: { os: 24, us: 23, dh: 1.4, ws: [9.1, 12.2, 11.5], hals: 8.74, kopf: .825, rh: 5.3, arm: 1, cap: 3.8, hand: 10.6,
      TF: [[0, 5.3], [1.5, 5.3], [6.6, 5.1], [13.6, 5.45], [19.6, 6.35], [24.6, 6.05], [28.6, 4.8], [31.4, 3.75], [33.6, 3.1], [36, 2.95], [40, 3.0]],
      TB: [[0, 5.3], [1.5, 5.3], [8.6, 4.2], [15.6, 4.7], [21.6, 5.45], [26.6, 5.05], [29.6, 4.35], [32, 3.8], [34.2, 3.4], [36.5, 3.3], [40, 3.3]],
      lgF: [[0, 5.3], [0.03, 5.3], [0.11, 5.3], [0.3, 4.7], [0.43, 4.0], [0.5, 3.9], [0.58, 3.5], [0.76, 3.15], [1, 3.15]],
      lgB: [[0, 5.3], [0.05, 5.36], [0.11, 5.36], [0.2, 5.1], [0.4, 4.2], [0.5, 3.75], [0.62, 4.3], [0.74, 4.05], [0.9, 3.4], [1, 3.35]],
      nF: [[0, 5.3], [0.03, 5.3], [0.1, 5.0], [0.3, 4.2], [0.44, 3.4], [0.5, 3.3], [0.6, 2.9], [0.8, 2.5], [0.94, 2.2], [1, 2.1]],
      nB: [[0, 5.3], [0.05, 5.32], [0.11, 5.22], [0.2, 4.85], [0.4, 3.75], [0.5, 3.35], [0.6, 4.0], [0.7, 3.85], [0.84, 2.55], [0.95, 1.9], [1, 1.9]] } },
  frau: {
    v: { Y: [[0, 0], [-4.4, -4.4], [-27, -28.4], [-49.4, -52.2], [-77.9, -80.5], [-84.6, -87.5]], kopf: .795, sx: 8.8, hx: 5.0, bein: .93, arm: .88, hals: .78,
      hemd: { a: 8.9, ax: 8.3, w: 6.6, h: 9.3 }, fx: [[-81.2, .927], [-73.8, .91], [-62.4, .857], [-53.4, .95], [-49.6, .97], [-34, .96], [0, 1]], hand: 10.2 },
    s: { os: 24, us: 23, dh: 1.4, ws: [9.1, 12.2, 11.5], hals: 8.72, kopf: .81, rh: 5.2, arm: .88, cap: 3.4, hand: 10.2,
      TF: [[0, 5.2], [1.5, 5.2], [6.6, 4.7], [12.6, 4.9], [18.8, 6.5], [22.6, 6.2], [27.6, 4.6], [31, 3.4], [33.4, 2.7], [36, 2.5], [40, 2.6]],
      TB: [[0, 5.2], [1.5, 5.2], [8.6, 3.8], [15.6, 4.3], [21.6, 5.0], [26.6, 4.6], [29.6, 3.95], [32, 3.4], [34.2, 2.95], [36.5, 2.8], [40, 2.8]],
      lgF: [[0, 5.2], [0.03, 5.2], [0.11, 5.15], [0.3, 4.5], [0.43, 3.75], [0.5, 3.65], [0.58, 3.3], [0.76, 2.95], [1, 2.95]],
      lgB: [[0, 5.2], [0.05, 5.32], [0.11, 5.36], [0.2, 5.1], [0.4, 4.05], [0.5, 3.55], [0.62, 4.05], [0.74, 3.8], [0.9, 3.2], [1, 3.15]],
      nF: [[0, 5.2], [0.03, 5.2], [0.1, 4.9], [0.3, 4.05], [0.44, 3.25], [0.5, 3.15], [0.6, 2.75], [0.8, 2.35], [0.94, 2.05], [1, 2.0]],
      nB: [[0, 5.2], [0.05, 5.26], [0.11, 5.2], [0.2, 4.8], [0.4, 3.6], [0.5, 3.2], [0.6, 3.8], [0.7, 3.65], [0.84, 2.45], [0.95, 1.85], [1, 1.85]] } },
  kind: {
    v: { Y: [[0, 0], [-4.4, -4.4], [-27, -27.7], [-49.4, -50.9], [-77.9, -79.4], [-84.6, -86.1]], kopf: .974, sx: 9.3, hx: 4.9, bein: .98, arm: .96, hals: .92,
      hemd: { a: 9.4, ax: 8.9, w: 7.5, h: 9.4 }, fx: [[-81.2, .98], [-73.8, .98], [-62.4, .975], [-53.4, .965], [-49.6, .985], [-34, .98], [0, 1]], hand: 11.2 },
    s: { os: 23.2, us: 22.7, dh: .3, ws: [9, 12, 11.5], hals: 9.5, kopf: .985, rh: 5.3, arm: .96, cap: 3.7, hand: 11.2,
      TF: [[0, 5.3], [1.5, 5.3], [6.5, 5.5], [13.5, 5.8], [19.5, 6.5], [24.5, 6.2], [28.5, 4.85], [31.2, 3.8], [33.3, 3.25], [36, 3.1], [40, 3.15]],
      TB: [[0, 5.3], [1.5, 5.3], [8.5, 4.45], [15.5, 4.85], [21.5, 5.45], [26.5, 5.05], [29.5, 4.3], [31.8, 3.8], [34, 3.5], [36.5, 3.45], [40, 3.45]],
      lgF: [[0, 5.3], [0.03, 5.3], [0.1, 5.45], [0.3, 4.9], [0.43, 4.2], [0.5, 4.15], [0.58, 3.7], [0.76, 3.35], [1, 3.4]],
      lgB: [[0, 5.3], [0.05, 5.42], [0.11, 5.46], [0.2, 5.3], [0.4, 4.5], [0.5, 4.05], [0.62, 4.7], [0.74, 4.45], [0.9, 3.7], [1, 3.65]],
      nF: [[0, 5.3], [0.03, 5.3], [0.1, 5.1], [0.3, 4.4], [0.44, 3.6], [0.5, 3.5], [0.6, 3.05], [0.8, 2.65], [0.94, 2.35], [1, 2.25]],
      nB: [[0, 5.3], [0.05, 5.36], [0.11, 5.3], [0.2, 5.02], [0.4, 4.0], [0.5, 3.55], [0.6, 4.25], [0.7, 4.1], [0.84, 2.7], [0.95, 2.0], [1, 2.0]] } }
};
/* Körperbau einer Figur: o.bau = 'mann' | 'frau' | 'kind' ('alt' = bisherige Maße). Ohne Angabe: Bart oder o.erw = erwachsen, sonst BAU_STD ('kind' oder 'erw'); Erwachsene mit langem Haar, Zopf, Bob oder Knoten ohne Bart sind eine Frau */
const BAU_STD = 'kind', bauVon = o => o.bau || (o.kind ? 'kind' : o.erw || o.bart || BAU_STD === 'erw' ? (!o.bart && ['lang', 'zopf', 'bob', 'knoten'].includes(o.hair) ? 'frau' : 'mann') : 'kind');
/* Pfad mit absoluten Befehlen (M L H V C Q Z) Punkt für Punkt umrechnen: fn(x, y) → [x, y]; H und V werden zu L.
   Damit wandern alle fest eingetragenen Pfade (Hemd, Hose, Rock, Umhang, Gürtel …) vom bisherigen auf das neue Gerüst. */
const umPfad = (d, fn) => {
  const z = v => +v.toFixed(2), re = /([MLHVCQZ])([^MLHVCQZ]*)/g; let x = 0, y = 0, x0 = 0, y0 = 0, out = '', m;
  while ((m = re.exec(d))) { const c = m[1], n = (m[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (c === 'Z') { out += 'Z'; x = x0; y = y0; continue; }
    if (c === 'H' || c === 'V') { n.forEach(v => { if (c === 'H') x = v; else y = v; const q = fn(x, y); out += `L${z(q[0])} ${z(q[1])}`; }); continue; }
    const k = c === 'C' ? 6 : c === 'Q' ? 4 : 2;
    for (let i = 0; i + k <= n.length; i += k) { const q = []; for (let j = 0; j < k; j += 2) { const r = fn(n[i + j], n[i + j + 1]); q.push(z(r[0]) + ' ' + z(r[1])); }
      x = n[i + k - 2]; y = n[i + k - 1]; if (c === 'M' && i === 0) { x0 = x; y0 = y; } out += (c === 'M' && i > 0 ? 'L' : c) + q.join(' '); } }
  return out; };
/* Kind von der Seite (Blick nach +x), anatomisch gebaut: Höhe 100 Einheiten (6,5 Kopflängen), Füße bei y = 0.
   Skelett: Hüfte, Knie, Knöchel, drei Wirbelsäulenabschnitte, Schulter, Ellbogen, Handgelenk. Umrisse mit Muskelprofil
   (Gesäß, Oberschenkel, Wade, Brust, Schulterblatt), zweistufige Schattierung statt Umrisslinien, Kopf im echten Profil.
   pose({ hip, sp: [a1, a2, a3] (Grad nach vorn), neck, head, ankleF, ankleB, wristF, wristB, openF }) gibt die Gelenkpunkte zurück
   (H, L, T, N, S, EF, WF, WB, HC, KF, tipF, cup, spine = Rumpfmitte, canal = Wirbelkanal bis zur Schädelbasis, hp = Kopfkoordinaten → Figur).
   Ebenen zum Einfügen von Gegenständen: gBack (ferner Arm, fernes Bein), gTorso, gLegs (nahes Bein), gHead, gArm (naher Arm).
   anatomy(J) legt Wirbelsäule, Rückenmark und Gehirn durchscheinend darüber, biceps(J, k) den Armbeuger. o.hair 'zopf' = Pferdeschwanz. */
function personSide(c, o = {}) {
  const g = sv('g'), sk = o.skin || '#e8b994', hairC = o.hairC || '#4a2e1c', pa = o.pants || '#3d5283', shC = o.shoe || '#4a8ae0';
  const { dk, DEG, dir, add, f, pt, unit, prof, poly, sides, line, bent, band, GST, sa, part, mixc, ik2, handG } = FK;
  const bau = bauVon(o), ns = BAU[bau] ? BAU[bau].s : null, kS = ns ? ns.kopf : 1.05, sc = (K, k) => k === 1 ? K : K.map(([t, w]) => [t, w * k]), aw = ns ? ns.arm : 1;   /* neue Maße (o.bau) */
  /* Profile: halbe Tiefen vorn/hinten. Rumpf: 0 = unter der Hüfte … 35 = Halsansatz */
  const TF = prof(ns ? ns.TF : [[0, 5.2], [3, 5.5], [9, 5.6], [16, 5.9], [22, 6.6], [27, 6.3], [31, 4.9], [35, 3.3]]), TB = prof(ns ? ns.TB : [[0, 6.0], [3, 5.9], [11, 4.5], [18, 4.9], [24, 5.5], [29, 5.1], [32, 4.3], [35, 3.5]]);
  /* Bein: 0 = Hüfte, 0,486 = Knie, 1 = Hosensaum. Vorn Oberschenkel, Kniescheibe, Schienbein; hinten Gesäß, Kniekehle, Wade */
  /* Korrektur nach claude/menschenfiguren-anleitung.md, Abschnitt 11.1: o.beine 'nackt' mit Wade und schlankem Knöchel */
  const nackt = o.beine === 'nackt';
  const lgF = nackt ? prof(ns ? ns.nF : [[0, 5.0], [0.1, 5.1], [0.3, 4.4], [0.44, 3.6], [0.5, 3.5], [0.6, 3.05], [0.8, 2.35], [0.94, 1.85], [1, 1.85]]) : prof(ns ? ns.lgF : [[0, 5.3], [0.1, 5.5], [0.3, 4.95], [0.43, 4.25], [0.5, 4.2], [0.58, 3.75], [0.76, 3.4], [1, 3.45]]),
    lgB = nackt ? prof(ns ? ns.nB : [[0, 5.6], [0.07, 5.9], [0.2, 5.2], [0.4, 4.0], [0.5, 3.55], [0.6, 4.25], [0.7, 4.1], [0.84, 2.7], [0.95, 2.0], [1, 2.0]]) : prof(ns ? ns.lgB : [[0, 5.9], [0.07, 6.25], [0.2, 5.6], [0.4, 4.55], [0.5, 4.1], [0.62, 4.75], [0.74, 4.5], [0.9, 3.75], [1, 3.7]]);
  /* Arm: 0 = Schulter, 0,532 = Ellbogen, 1 = Handgelenk. Vorn Armbeuger, hinten Armstrecker, Unterarm zum Handgelenk schmal */
  const arF = prof(sc([[0, 2.9], [0.12, 3.1], [0.28, 3.15], [0.46, 2.6], [0.54, 2.55], [0.65, 2.7], [0.86, 2.0], [1, 1.75]], aw)), arB = prof(sc([[0, 3.2], [0.15, 3.15], [0.35, 2.85], [0.5, 2.5], [0.58, 2.5], [0.7, 2.4], [0.88, 1.85], [1, 1.65]], aw));
  /* neu: der Ärmel beginnt im Schultergelenk mit dem Halbmesser der Schulterkappe (rund, keine Ecken am Ansatz) */
  const slF = prof(ns ? [[0, ns.cap], [0.18, ns.cap], [1, 3.5 * aw]] : [[0, 3.75], [1, 3.65]]), slB = prof(ns ? [[0, ns.cap], [0.18, ns.cap], [1, 3.35 * aw]] : [[0, 3.9], [1, 3.5]]), pvF = prof([[0, 5.3], [1, 5.5]]), pvB = prof([[0, 6.2], [0.5, 5.6], [1, 4.7]]), nkF = prof([[0, 3.5], [0.45, 3.1], [1, 3.2]]), nkB = prof([[0, 3.9], [0.4, 3.5], [1, 3.5]]);
  /* Turnschuh von der Seite: Knöchel bei 0,−5,5; Schaft, Zehenkappe, weiße Zwischensohle, dunkle Laufsohle */
  const shoeG = col => sv('g', {}, sv('path', { d: 'M-4.5 -1.5C-5.1 -3.6 -5 -6.2 -4.1 -8C-3.3 -8.5 -2.5 -8.1 -2.1 -7.4H2.3C3.3 -5.8 5.4 -4.7 8 -4C10.3 -3.4 11.9 -2.6 12.1 -1.5Z', fill: col }),
    sv('path', { d: 'M-4.5 -1.5C-5.1 -3.6 -5 -6.2 -4.1 -8C-3.5 -8.4 -2.9 -8.2 -2.5 -7.8C-3.3 -5.8 -3.3 -3.4 -2.7 -1.5Z', fill: 'rgba(6,10,36,.2)' }),
    sv('path', { d: 'M8.3 -3.9C10.4 -3.3 11.9 -2.6 12.1 -1.5H7.3C7.2 -2.5 7.6 -3.4 8.3 -3.9Z', fill: 'rgba(255,255,255,.3)' }),
    sv('path', { d: 'M-2.6 -3.3C0.4 -4.2 3.6 -3.6 6.8 -1.5H4.9C2.4 -2.9 0 -3.2 -2.6 -2.5Z', fill: 'rgba(255,255,255,.34)' }),
    sv('path', { d: 'M3.7 -6L5 -4.9M5.1 -5.4L6.4 -4.4M6.5 -4.8L7.7 -4', style: 'fill:none;stroke:#fff;stroke-width:.38;stroke-linecap:round;opacity:.75' }),
    sv('path', { d: 'M-4.8 -1.7H12.1C12.6 -1.2 12.4 -0.5 11.7 -0.45H-4.2C-4.9 -0.5 -5.1 -1.1 -4.8 -1.7Z', fill: '#f2f4f8' }), sv('path', { d: 'M-4.5 -0.6H12C11.9 -0.2 11.5 0 11 0H-3.8C-4.2 0 -4.5 -0.2 -4.5 -0.6Z', fill: '#27304e' }));
  const mkLeg = far => { const col = far ? dk(pa, 0.78) : pa; return { lg: part(col, 2), shoe: shoeG(far ? dk(shC, 0.78) : shC) }; };
  const mkArm = far => { const s = far ? dk(sk, 0.84) : sk, sc = far ? dk(c, 0.78) : c; return { ar: part(s, 2), hand: handG(s), sl: part(sc), hem: sv('path', { fill: 'rgba(6,10,36,.16)' }), cap: sv('circle', { r: ns ? ns.cap : 3.9, fill: sc }) }; };
  const legB = mkLeg(true), legF = mkLeg(false), armB = mkArm(true), armF = mkArm(false), torso = part(c, 4), collar = sv('path', { fill: dk(c, 0.8) }), pelvis = part(pa), hemG = sv('linearGradient', { id: 'ps' + (GRN++), gradientUnits: 'userSpaceOnUse' }), hemP = sv('path', { fill: `url(#${hemG.id})` }), hemL = sv('path', { fill: 'rgba(6,10,36,.2)' }), butt = sv('circle', { r: ns ? ns.rh : 5.8, fill: dk(pa, ns ? 0.9 : 0.84) }), buttB = sv('circle', { r: ns ? ns.rh : 5.6, fill: dk(pa, 0.7) }), neck = part(dk(sk, 0.94));
  /* Kopf im Profil, Mitte bei 0,0, Höhe etwa 16: Stirn, kleine Nase, Lippen, weiches Kinn; Auge mit Lid, Braue; Ohr; Haar mit Scheitel und Glanz */
  GST.forEach(([of, cl, op]) => hemG.append(sv('stop', { offset: of, 'stop-color': mixc(c, cl, op) })));
  const head = sv('g'), hd = sv('g', { transform: 'scale(' + kS + ')' }), P = (d, fill, o2 = {}) => sv('path', Object.assign({ d, fill }, o2)), ln = (d, col, w, op = 1) => sv('path', { d, style: `fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round;opacity:${op}` });
  const zopf = o.hair === 'zopf', hairL = dk(hairC, 1.28), hairD = dk(hairC, 0.72);
  if (zopf) hd.append(P('M-6.6 -3.9C-9.4 -3.9 -11.4 -0.6 -11.1 3.4C-10.95 5.6 -10.3 7.6 -9.3 8.9C-8.7 9.6 -8 9.2 -8.1 8.3C-8.4 5.6 -8 2.6 -6.6 0.2C-5.8 -1.2 -5.6 -2.8 -6.6 -3.9Z', hairC), P('M-9.9 -1.4C-10.6 1 -10.5 4 -9.7 6.6C-9.9 4 -9.6 1.4 -8.6 -0.8Z', hairL, { opacity: 0.5 }));
  hd.append(P('M0.5 -7.7C3.4 -7.8 5.5 -6.2 5.95 -3.9C6.05 -3.2 6 -2.7 5.8 -2.2C5.75 -1.7 5.9 -1.2 6.2 -0.7C6.6 0 7.15 0.7 7.5 1.25C7.75 1.65 7.5 2.15 6.9 2.2C6.6 2.2 6.35 2.25 6.2 2.4C6.2 2.8 6.6 3 6.65 3.4C6.7 3.75 6.3 3.85 5.95 3.9C6.3 4 6.5 4.45 6.2 4.8C5.85 5.05 5.6 5.2 5.7 5.6C5.95 6.3 5.6 7.1 4.6 7.45C3.4 7.8 1.6 7.1 0.3 6.3C-0.7 5.7 -1.3 4.8 -1.6 3.8C-2.6 5 -4.4 4.8 -5.6 3.8C-7 2.4 -7.6 -0.2 -7.35 -2.3C-6.9 -5.6 -3.5 -7.7 0.5 -7.7Z', sk),
    /* Schatten unter dem Kiefer, Wangenrot, Lippen */
    P('M0.3 6.3C-0.7 5.7 -1.3 4.8 -1.6 3.8C-0.3 4.9 1.6 5.9 3.4 6.4C4.2 6.65 5 6.6 5.6 6.2C5.6 6.8 5.2 7.25 4.6 7.45C3.4 7.8 1.6 7.1 0.3 6.3Z', 'rgba(120,60,30,.2)'),
    sv('ellipse', { cx: 3.5, cy: 2.5, rx: 1.6, ry: 1.05, fill: '#f08a7a', opacity: 0.2 }),
    P('M6.65 3.4C6.7 3.75 6.3 3.85 5.95 3.9C6.3 4 6.5 4.45 6.2 4.8C5.8 4.7 5.45 4.3 5.35 3.9C5.6 3.55 6.1 3.3 6.65 3.4Z', '#c9756a', { opacity: 0.55 }),
    ln('M5.95 3.9Q5.3 4 4.85 3.7', '#a2584a', 0.36), ln('M6.5 2.05Q6.85 1.8 7.1 1.95', '#9a5a40', 0.3, 0.6),
    /* Auge im Profil: Lederhaut, Iris, Lichtpunkt, Lidrand; Braue */
    P('M3.5 -1.1C3.9 -1.75 4.75 -1.95 5.35 -1.5C5.25 -1 4.85 -0.7 4.3 -0.72C3.95 -0.75 3.68 -0.88 3.5 -1.1Z', '#f6f1ea'),
    sv('ellipse', { cx: 4.85, cy: -1.3, rx: 0.48, ry: 0.56, fill: o.eye || '#4a3222' }), sv('circle', { cx: 4.95, cy: -1.32, r: 0.24, fill: '#17100c' }), sv('circle', { cx: 5.05, cy: -1.5, r: 0.14, fill: '#fff' }),
    ln('M3.38 -1.15C3.85 -1.9 4.8 -2.12 5.48 -1.58', '#2e211a', 0.36), ln('M3.5 -2.8C4.3 -3.32 5.2 -3.32 5.85 -2.86', hairD, 0.5),
    /* Ohr */
    P('M0.7 -0.5C-0.3 -1.1 -1.5 -0.6 -1.6 0.7C-1.7 1.8 -1.25 2.9 -0.55 3.2C0 3.35 0.3 2.9 0.3 2.4C0.5 1.5 1 0.5 0.7 -0.5Z', dk(sk, 0.93)), P('M0.2 0C-0.45 -0.35 -1 0.1 -1 0.8C-1 1.5 -0.7 2.1 -0.3 2.3C-0.25 1.6 -0.4 0.9 0.2 0Z', dk(sk, 0.76)));
  if (zopf) hd.append(P('M5.35 -5.9C4 -5.5 3.1 -4.6 2.7 -3.4C2.4 -2.5 2.4 -1.5 2.2 -0.6L1.3 -0.6C0.6 -1.4 -0.6 -1.5 -1.3 -0.7C-1.7 0.2 -1.8 1.4 -2.1 2.6C-3.4 2.2 -4.6 1.2 -5.6 -0.2C-6.4 -1.4 -7.2 -2.2 -7.6 -3.2C-7.4 -6.2 -3.8 -8.5 0.6 -8.45C2.9 -8.4 4.9 -7.5 5.35 -5.9Z', hairC),
    P('M-6.4 -4.6C-4 -7.4 -0.2 -8 3.2 -7.2C0.2 -7 -3 -5.8 -5.2 -3.2Z', hairL, { opacity: 0.45 }), ln('M4.6 -6C1.6 -6.2 -2.6 -5 -6 -2.6M2.6 -3.6C0 -3.6 -3 -2.8 -5.6 -1', hairD, 0.3, 0.7),
    sv('ellipse', { cx: -6.7, cy: -3.2, rx: 0.85, ry: 1.25, fill: '#ff8a7a', transform: 'rotate(-20 -6.7 -3.2)' }));
  else hd.append(P('M5.8 -4.85C4.6 -4.6 3.6 -4 3 -3C2.6 -2.2 2.5 -1.2 2.3 -0.4L1.3 -0.55C0.6 -1.35 -0.6 -1.5 -1.3 -0.7C-1.8 0.4 -1.9 2 -2.2 3.4C-2.6 4.4 -3.4 5 -4.4 4.9C-5.4 4.6 -6.3 3.6 -6.9 2.4C-8 0.2 -8.2 -2.6 -7.3 -4.6C-6 -7.4 -2.8 -8.7 0.8 -8.5C3.2 -8.4 5.2 -7.3 5.9 -5.9C6.05 -5.5 6.05 -5.1 5.8 -4.85Z', hairC),
    P('M-6.3 -4.9C-4 -7.6 -0.2 -8.2 3.2 -7.4C0.2 -7.2 -3 -6 -5.2 -3.4Z', hairL, { opacity: 0.45 }), P('M-2.2 3.4C-2.6 4.4 -3.4 5 -4.4 4.9C-5.4 4.6 -6.3 3.6 -6.9 2.4C-5.6 3.3 -4 3.4 -2.5 2.3Z', hairD, { opacity: 0.6 }),
    ln('M5.3 -5.6C3.2 -5.7 1.2 -4.6 0.2 -2.6M3.6 -7C0.6 -6.8 -2 -5.2 -3.2 -2.4M-1.6 -7.4C-4 -6.2 -5.4 -3.6 -5.6 -0.6', hairD, 0.3, 0.7), ln('M4.4 -4.9C3.4 -4.4 2.9 -3.6 2.6 -2.6', hairL, 0.3, 0.6));
  head.append(hd);
  const gBack = sv('g'), gTorso = sv('g'), gLegs = sv('g'), gHead = sv('g'), gArm = sv('g'), bic = sv('path', { style: 'fill:#e8605a;opacity:.92;display:none' });
  const armEls = A => [A.ar, A.hand, A.cap, A.sl, A.hem], legEls = Lg => [Lg.shoe, Lg.lg];
  gBack.append(...armEls(armB), buttB, ...legEls(legB)); gTorso.append(neck, torso, collar); gLegs.append(butt, pelvis, hemG, hemP, hemL, ...legEls(legF)); gHead.append(head); gArm.append(...armEls(armF), bic);
  g.append(gBack, gTorso, gLegs, gHead, gArm); Object.assign(g, { gBack, gTorso, gLegs, gHead, gArm, headG: hd });
  g.pose = (p = {}) => {
    /* neu: Mit den längeren Beinen steht die Hüfte im Stehen um dh höher. Eine tiefe Hüfte (Sitzen, Hocken: bis 38 über dem Boden) bleibt, wo die Szene sie hinsetzt,
       damit Stühle, Bänke und Stufen weiter passen; dazwischen gleitet der Zuschlag. */
    const H0 = p.hip || [0, -51], H = ns ? [H0[0], H0[1] - ns.dh * Math.max(0, Math.min(1, (-H0[1] - 38) / 13))] : H0, sp = p.sp || [-2, -3, 5], nk = p.neck ?? 8, d0 = dir(sp[0]), ws = ns ? ns.ws : [9, 12, 11.5];
    /* neu: Rumpf und Hals sind ein Zug vom Hüftgelenk bis in den Kopf (kein Ansatz am Hals); er beginnt im Hüftgelenk, das Becken darunter ist die Hüftscheibe */
    const L = add(H, d0, ws[0]), T = add(L, dir(sp[1]), ws[1]), N = add(T, dir(sp[2]), ws[2]), na = sp[2] + nk, nd = dir(na), CL = smoothPts(ns ? [H, L, T, N, add(N, nd, ns.hals - 2)] : [add(H, d0, -2.5), H, L, T, N], 9);
    const cum = [0]; for (let i = 1; i < CL.length; i++) cum.push(cum[i - 1] + Math.hypot(CL[i][0] - CL[i - 1][0], CL[i][1] - CL[i - 1][1]));
    const Ts = cum.map(v => v / cum[cum.length - 1] * (ns ? ws[0] + ws[1] + ws[2] + ns.hals - 2 : 35)), [tF, tB, tN] = sides(CL, Ts, TF, TB, true), n = ns ? 28 : CL.length;
    if (ns) { torso.set(tF.slice(0, n), tB.slice(0, n)); neck.set(tF.slice(n - 2), tB.slice(n - 2)); } else torso.set(tF, tB);
    collar.setAttribute('d', poly([tF[n - 2], tF[n - 1], tB[n - 1], tB[n - 2]]));
    { if (ns) { let k = 1; while (Ts[k] < 3.4) k++; pelvis.set(tF.slice(0, k + 1), tB.slice(0, k + 1)); }   /* neu: Hosenbund = unterster Teil des Rumpfzugs, bündig */
      else { const [C, Tt] = line(add(H, d0, -1.5), add(H, d0, 5.6), 6), [F, B] = sides(C, Tt, pvF, pvB, true); pelvis.set(F, B); }
      const bc = add(H, [d0[1], -d0[0]], ns ? 0 : 0.6); [butt, buttB].forEach(b => { b.setAttribute('cx', f(bc[0])); b.setAttribute('cy', f(bc[1])); });
      /* Hemd fällt locker über den Hosenbund (neu: bündig, ohne Stufe über der Hüfte) */
      const I = [], tO = ns ? 2.5 : 0; Ts.forEach((v, i) => { if (v + tO >= 3.3 && v + tO <= 8.4) I.push(i); }); const ex = i => (ns ? 0 : 0.3) * Math.max(0, 1 - (Ts[i] - Ts[I[0]]) / 4), hF = I.map(i => add(tF[i], tN[i], ex(i))), hB = I.map(i => add(tB[i], tN[i], -ex(i)));
      sa(hemP, 'd', poly(hF.concat(hB.slice().reverse()))); ['x1', 'y1', 'x2', 'y2'].forEach(k => sa(hemG, k, torso.gr[0]['_' + k])); hemL.setAttribute('d', poly([hF[0], add(hF[0], unit(hF[1], hF[0]), 0.55), add(hB[0], unit(hB[1], hB[0]), 0.55), hB[0]])); }
    const leg = (Lg, A) => { const K = ik2(H, A, ns ? ns.os : 23, ns ? ns.us : 22.6, -1), A2 = add(A, unit(K, A), 1.7), [C, Tt] = bent(H, K, A2, 6.5), [F, B] = sides(C, Tt, lgF, lgB, false); Lg.lg.set(F, B, [0, 15, 30], C); Lg.shoe.setAttribute('transform', `translate(${f(A[0])} 0)`); return K; };
    const KF = leg(legF, [p.ankleF ?? -1.1, -5.5]), KB = leg(legB, [p.ankleB ?? 1.3, -5.5]);
    const ud = unit(T, N), S = add(add(T, ud, 7.2), [-ud[1], ud[0]], 0.6);
    const arm = (A, Wt, open) => { const E = ik2(S, Wt, 16.5, 14.5, 1), u = unit(E, Wt), W = add(E, u, 14.5), us = unit(S, E); let [C, Tt] = bent(S, E, W, 5.5); { const [F, B] = sides(C, Tt, arF, arB, false); A.ar.set(F, B, [0, 15, 30], C); }
      A.cap.setAttribute('cx', f(S[0])); A.cap.setAttribute('cy', f(S[1])); [C, Tt] = line(add(S, us, ns ? 0 : -1.2), add(S, us, 9.6), 6); const [sF, sB] = sides(C, Tt, slF, slB, false); A.sl.set(sF, sB); A.hem.setAttribute('d', poly([sF[5], sF[6], sB[6], sB[5]]));
      A.hand.setAttribute('transform', `matrix(${f(u[1])} ${f(-u[0])} ${f(u[0])} ${f(u[1])} ${pt(W)})`); A.hand.rel.style.display = open ? 'none' : ''; A.hand.open.style.display = open ? '' : 'none'; return [E, W, u]; };
    const [EF, WF, uF] = arm(armF, p.wristF || add(S, [2.2, 30.4]), p.openF), [, WB] = arm(armB, p.wristB || add(S, [0.9, 30.3]), false);
    const HC = add(N, nd, ns ? ns.hals : 9.5), hr = (na - 13 + (p.head || 0)) * DEG, hp = (x, y) => [HC[0] + kS * (x * Math.cos(hr) - y * Math.sin(hr)), HC[1] + kS * (x * Math.sin(hr) + y * Math.cos(hr))];
    if (!ns) { const [C, Tt] = line(add(N, nd, -1.6), add(N, nd, 7), 6); const [F, B] = sides(C, Tt, nkF, nkB, true); neck.set(F, B); }
    head.setAttribute('transform', `translate(${pt(HC)}) rotate(${f(hr / DEG)})`);
    const canal = []; CL.forEach((q, i) => { if (ns ? i < n : Ts[i] >= 2.4) canal.push(add(q, tN[i], -Math.max(0.2, TB(Ts[i]) - 2.6))); }); canal.push(add(add(N, nd, 3.4), [-nd[1], nd[0]], -1.0), hp(-2.0, 3.6));
    /* neu dazu: KB (fernes Knie) und rand = Umriss des Rumpfs (F vorn, B hinten, Ts = Abstand vom Hüftgelenk entlang der Wirbelsäule, n = Zahl der Rumpfpunkte), damit Gewänder bündig ansetzen */
    return { H, L, T, N, S, EF, WF, WB, HC, KF, KB, spine: ns ? CL.slice(0, n) : CL, canal, hp, tipF: add(WF, uF, 8.6), cup: add(add(WF, uF, 5.2), [uF[1], -uF[0]], 2.6), rand: ns ? { F: tF, B: tB, Ts, n, rh: ns.rh } : null };
  };
  /* Wirbelsäule, Rückenmark und Gehirn durchscheinend über der Figur; für Bilder mit ruhendem Rumpf einmal aufrufen */
  g.anatomy = J => { const A = sv('g'), P = J.canal, cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const at = d => { let i = 1; while (i < P.length - 1 && cum[i] < d) i++; const u = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), t = unit(P[i - 1], P[i]); return [[lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)], t]; };
    const tot = cum[cum.length - 1], n = 24;
    for (let k = 0; k < n; k++) { const [q, t] = at((k + 0.5) / n * (tot - 1.4)), nf = [-t[1], t[0]], an = Math.atan2(t[0], -t[1]) / DEG, w = k > 17 ? 2.0 : 2.7, b = add(q, nf, w / 2 + 0.5), s2 = add(q, nf, -1.5);
      A.append(sv('rect', { x: f(-w / 2), y: -0.6, width: f(w), height: 1.2, rx: 0.4, fill: '#f4ecd8', transform: `translate(${pt(b)}) rotate(${f(an)})` }), sv('rect', { x: -0.8, y: -0.34, width: 1.6, height: 0.68, rx: 0.3, fill: '#e0d4b4', transform: `translate(${pt(s2)}) rotate(${f(an + 18)})` })); }
    const cd = 'M' + P.slice(7).map(pt).join('L'); A.append(sv('path', { d: cd, style: 'fill:none;stroke:#a8862a;stroke-width:1.25;stroke-linecap:round;stroke-linejoin:round' }), sv('path', { d: cd, style: 'fill:none;stroke:#ffd75e;stroke-width:.7;stroke-linecap:round;stroke-linejoin:round' }));
    A.setAttribute('opacity', .9); g.insertBefore(A, gHead);
    const brain = sv('path', { d: 'M-5.8 -1.4C-6 -4.6 -3 -6.6 0.6 -6.5C3.4 -6.4 4.9 -5.2 4.9 -4.2C4.9 -3.7 4.3 -3.55 3.5 -3.55C2.7 -3.5 2.3 -2.9 2.1 -2.1C1.8 -0.9 0.5 -0.1 -1.2 -0.1C-2.6 0.1 -5.6 -0.1 -5.8 -1.4Z', style: 'fill:#f4a8c0;stroke:#b8506e;stroke-width:.28;opacity:.9' });
    hd.append(sv('path', { d: 'M-1.9 0.1Q-1.7 2 -2 3.6', style: 'fill:none;stroke:#ffd75e;stroke-width:.9;stroke-linecap:round' }), sv('path', { d: 'M-5.5 0C-5.3 1.5 -3.9 2.1 -2.7 1.5C-2.3 0.9 -2.7 0.3 -3.5 0.1Z', style: 'fill:#e08aa8;stroke:#b8506e;stroke-width:.25' }), brain,
      sv('path', { d: 'M-3.9 -5.1Q-2.8 -3.6 -3.6 -2.2M-1.8 -6Q-1 -4.4 -1.9 -2.6M0.6 -5.9Q-0.2 -4.4 0.8 -3M2.9 -5.6Q2.2 -4.8 3.1 -4M-4.8 -1.6Q-2.6 -2 -0.8 -1.2', style: 'fill:none;stroke:#b8506e;stroke-width:.25;stroke-linecap:round;opacity:.8' }));
    bic.style.display = ''; return { brain, g: A }; };
  g.biceps = (J, k = 0) => { const us = unit(J.S, J.EF), nf = [us[1], -us[0]], uf = unit(J.EF, J.WF), A = add(add(J.S, us, 3.2), nf, 0.9), B = add(add(J.EF, us, -2.2), nf, 1.0), mid = add([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nf, 0.4 + 0.6 * k), ins = add(add(J.EF, uf, 2.8), [uf[1], -uf[0]], 0.9), bul = 1.1 + 0.8 * k;
    bic.setAttribute('d', ribbon([A, mid, B], u => Math.sin(Math.PI * Math.min(0.97, Math.max(0.03, u))) * bul + 0.2, 10) + ribbon([B, ins], 0.32, 2)); return mid; };
  g.bau = ns ? bau : null; if (ns) { g.masse = { os: ns.os, us: ns.us, rh: ns.rh, kopf: kS }; g.setAttribute('data-pp-hand', ns.hand); }
  g.pose({}); return g;
}
/* Kopf von vorn für Brustbilder und Körperumrisse (Maße wie artBust: Scheitel 4, Kinn 68,5, Breite 106 … 154, Mitte x = 130).
   Weiche Schattierung als Verlauf zur rechten Seite, Haar mit Glanz, Brauen als Form, Wangenrot. o.hair 'lang', o.hairC,
   o.iris: Augen mit Lederhaut, Iris und Pupille (gibt die Pupillen zurück), sonst dunkle Augen mit Lichtpunkt. */
const FACE = {
  ig(G, stops, x2 = 1, y2 = 0) { const e = sv('linearGradient', { id: 'fc' + (GRN++), x1: 0, y1: 0, x2, y2 }); stops.forEach(([of, cl, op]) => e.append(sv('stop', { offset: of, 'stop-color': cl, 'stop-opacity': op == null ? 1 : op }))); G.append(e); return `url(#${e.id})`; },
  back(G, o = {}) { if (o.hair !== 'lang') return; const hair = o.hairC || '#5a3a22', d = 'M105 30C100 52 100.6 76 105 92C111 98 119 96 122 88L138 88C141 96 149 98 155 92C159.4 76 160 52 155 30Z';
    G.append(sv('path', { d, fill: hair }), sv('path', { d, fill: FACE.ig(G, [[0, '#fff', 0.06], [0.3, '#fff', 0], [0.55, '#060a24', 0], [1, '#060a24', 0.3]]) }),
      sv('path', { d: 'M108.4 44C106.6 60 107.4 76 110.4 88M151.6 44C153.4 60 152.6 76 149.6 88', style: 'fill:none;stroke:#fff;stroke-width:1;stroke-linecap:round;opacity:.1' })); },
  front(G, o = {}) { const sk = o.skin || '#e8b994', skD = '#cf9670', hair = o.hairC || '#5a3a22', P = (fill, d, x = {}) => { const e = sv('path', { d, fill, ...x }); G.append(e); return e; };
    const HEAD = 'M130 4C144 4 154 15 154 32C154 41 152 49 148 56C144 63 137 68.5 130 68.5C123 68.5 116 63 112 56C108 49 106 41 106 32C106 15 116 4 130 4Z';
    /* Hals mit weichem Schatten unter dem Kinn */
    P(skD, 'M118.5 62L118.5 79C121 84.2 126 87 130 87C134 87 139 84.2 141.5 79L141.5 62Z'); P(FACE.ig(G, [[0, '#5a2d19', 0.34], [1, '#5a2d19', 0]], 0, 1), 'M118.5 62H141.5V78H118.5Z');
    G.append(sv('ellipse', { cx: 105.2, cy: 39, rx: 2.9, ry: 5.5, fill: '#dba783' }), sv('ellipse', { cx: 154.8, cy: 39, rx: 2.9, ry: 5.5, fill: '#c68d68' }));
    P(sk, HEAD); P(FACE.ig(G, [[0, '#fff', 0.1], [0.3, '#fff', 0], [0.5, '#783c1e', 0], [0.8, '#783c1e', 0.12], [1, '#783c1e', 0.3]]), HEAD);
    G.append(sv('ellipse', { cx: 116.2, cy: 47.6, rx: 5, ry: 3.2, fill: '#f08a7a', opacity: 0.2 }), sv('ellipse', { cx: 143.4, cy: 47.6, rx: 4.8, ry: 3.2, fill: '#f08a7a', opacity: 0.18 }));
    /* Haar: Fülle am Scheitel, Glanz, Strähnen */
    const HR = o.hair === 'lang' ? 'M105.2 37C101.6 12 117 0.6 130 0.6C144 0.6 158.4 11 154.8 36C152 23 146 15.4 136 14.6C126 19 111 22 105.2 37Z' : 'M105.4 35.6C102 12 117 0.8 130 0.8C144 0.8 158 11 154.6 34.6C152 22.6 145.6 16.4 137.6 16.8C131 20.8 115 21.6 105.4 35.6Z';
    P(hair, HR); P(FACE.ig(G, [[0, '#fff', 0.14], [0.35, '#fff', 0.03], [0.6, '#060a24', 0], [1, '#060a24', 0.3]]), HR);
    P('#fff', 'M111 14.6C116.6 6.6 127 3.4 138 5.4C128.6 6.2 119.4 9.8 113.6 17.4Z', { opacity: 0.16 });
    G.append(sv('path', { d: o.hair === 'lang' ? 'M134.6 15.4C126 18.6 114.6 21.6 108 30M144 16.6C148 19 150.6 23 152.4 28' : 'M135.6 17.4C128 20.6 116 21.4 108.6 28.6M143.6 17.6C147.6 19.6 150.4 23.4 152.2 28', style: 'fill:none;stroke:#060a24;stroke-width:.9;stroke-linecap:round;opacity:.22' }));
    /* Brauen als Form */
    const hd = '#3a2416', BR = 'M114.2 31.6C117.4 29.2 122.2 28.7 126 30.4C126.4 30.9 126.1 31.6 125.5 31.5C122 30.5 118 30.8 114.9 32.5C114.2 32.7 113.8 32 114.2 31.6Z'; P(hd, BR); P(hd, BR, { transform: 'translate(260 0) scale(-1 1)' });
    let pups = null;
    if (o.iris) { pups = [120.4, 139.6].map(x => { const A = `M${x - 5.2} 37.3C${x - 3.2} 33.6 ${x + 3} 33.4 ${x + 5.2} 36.9C${x + 3} 40.2 ${x - 3} 40.5 ${x - 5.2} 37.3Z`;
        P('#f6f3ef', A); P(FACE.ig(G, [[0, '#060a24', 0.22], [0.45, '#060a24', 0]], 0, 1), A); G.append(sv('circle', { cx: x, cy: 37, r: 2.8, fill: '#4a7ab0' }), sv('circle', { cx: x, cy: 37, r: 2.8, style: 'fill:none;stroke:#27466e;stroke-width:.5' }));
        const p = sv('circle', { cx: x, cy: 37, r: 1.1, fill: '#0a0a12' }); G.append(p, sv('circle', { cx: x + 1.1, cy: 35.9, r: 0.6, fill: '#fff', opacity: 0.9 }));
        P('#3a2418', `M${x - 5.5} 37.4C${x - 3.3} 33.1 ${x + 3.1} 32.9 ${x + 5.5} 36.8C${x + 3} 34.4 ${x - 3.1} 34.5 ${x - 5.5} 37.4Z`); return p; }); }
    else [120.4, 139.6].forEach(x => G.append(sv('ellipse', { cx: x, cy: 37, rx: 2.3, ry: 3, fill: '#2e211a' }), sv('circle', { cx: x + 0.8, cy: 35.8, r: 0.75, fill: '#fff' })));
    /* Nase und Mund */
    P('rgba(120,60,30,.2)', 'M131.4 38C132.2 41.6 133.2 44.6 134.2 46.6C133.4 47.6 131.6 48.4 130 48.4C128.8 48.4 127.4 47.9 126.8 47.2C128.4 47.3 130.4 46.9 131.4 45.6C131.8 43 131.6 40.4 131.4 38Z');
    G.append(sv('path', { d: 'M124.2 55.8Q130 59.6 135.8 55.8', style: 'fill:none;stroke:#a2584a;stroke-width:1.4;stroke-linecap:round' }), sv('path', { d: 'M127 59.6Q130 60.9 133 59.6', style: 'fill:none;stroke:#783c1e;stroke-width:.9;stroke-linecap:round;opacity:.22' }));
    return { pups }; }
};
/* Brustbild von vorn im selben Körperbau (Kopf mit Gesicht, Hals, Schultern); unten Mitte bei 0,0, Höhe 124. o.hair 'lang', o.coat Kittelfarbe, o.hairC */
function artBust(c, o = {}) {
  const g = sv('g'), G = sv('g', { transform: 'translate(-130 -128)' }), P = (fill, d) => { const e = sv('path', { d, fill }); G.append(e); return e; }; g.append(G);
  FACE.back(G, o);
  const SH = 'M118.5 79C118 85 108 88 94 90.5C81 92.5 71 97 69 109C68.3 115 68.1 121 68.1 128L191.9 128C191.9 121 191.7 115 191 109C189 97 179 92.5 166 90.5C152 88 142 85 141.5 79Z';
  P(o.coat || c, SH); P(FACE.ig(G, [[0, '#fff', 0.08], [0.2, '#fff', 0], [0.5, '#060a24', 0], [0.8, '#060a24', 0.1], [1, '#060a24', 0.24]]), SH);
  if (o.coat) { P(c, 'M118.5 80L130 118L141.5 80Z'); P(FACE.ig(G, [[0.4, '#060a24', 0], [1, '#060a24', 0.2]]), 'M118.5 80L130 118L141.5 80Z'); G.append(sv('path', { d: 'M118.5 80L130 118L141.5 80', style: 'fill:none;stroke:rgba(8,14,40,.2);stroke-width:1.3;stroke-linejoin:round' })); }
  else G.append(sv('path', { d: 'M118.4 80.4Q130 91.6 141.6 80.4', style: 'fill:none;stroke:rgba(6,10,36,.22);stroke-width:2;stroke-linecap:round' }));
  FACE.front(G, o);
  return g;
}
/* antik-figuren.js aus dem Projekt (claude/figuren-quellen/antik-figuren.js), wortgleich */
/* ===== Antike Figuren auf dem Biologie-Baukasten =====
   antik(kleid, o) baut auf person() (Vorderansicht) auf und ergänzt die Kleidung der Antike.
   Innere Einheiten der Figur: Körperhöhe 100, Füße bei 0, Kinn bei -84,6, Scheitel bei -100.
   o.rock        Farbe des Tunika-Rocks (Standard: wie kleid)
   o.lang        lange Ärmel (Gewand für Ältere, Königinnen)
   o.borte       Farbe der Saumborte (Standard: Goldton)
   o.guertel     Farbe des Gürtels (Standard: Goldton)
   o.umhang      Farbe des Umhangs (hinter dem Körper, Spange an der linken Schulter)
   o.bart        Farbe des Barts (Vollbart mit Schnurrbart)
   o.helm        1: Bronzehelm mit Federbusch (o.busch Farbe)
   o.krone       Farbe der Krone; o.kranz: Farbe eines Blätterkranzes
   o.erw         1: Erwachsener, Kopf etwas kleiner (Kopfmaßstab 0,96 statt 1,08)
   Haltung und Haar wie bei person(): hair, hairC, skin, armL, armR, tilt, feet.
   Keine Figur trägt ein Kopftuch (Anleitung, Abschnitt 8). */
function antik(kleid, o = {}) {
  const sk = o.skin || '#e8b994', gold = '#d8b04a';
  const g = person(kleid, { top: o.lang ? 'lang' : 'tshirt', bottom: 'rock', pants: o.rock || kleid, hair: o.hair, hairC: o.hairC, skin: sk,
    shoe: o.schuh || '#8a5a2e', sole: '#4a2a14', armL: o.armL, armR: o.armR, tilt: o.tilt, feet: o.feet, bau: bauVon(o) });
  /* neu (o.bau): U rechnet die Pfade des Gewands auf das neue Gerüst um; Gürtel und Borte liegen bündig auf Hemd und Rock (keine Zacken im Scherenschnitt) */
  const G = g.firstChild, P = (fill, d, a = {}) => sv('path', Object.assign({ d, fill }, a)), U = g.um || (d => d), nb = !!g.bau;
  /* Sandalen: die weißen Socken des Baukastens werden zu Haut, darüber zwei Riemen */
  G.querySelectorAll('path').forEach(p => { if (p.getAttribute('fill') === '#eef1f8') p.setAttribute('fill', sk); });
  const riemen = sv('g', { class: 'riemen' });
  [-1, 1].forEach(s => riemen.append(sv('path', { d: U(`M${s * 4.9 - 2.1} -10.2L${s * 4.9 + 2.1} -8.6M${s * 4.9 - 2.1} -7.2L${s * 4.9 + 2.1} -6`, 1), stroke: o.schuh || '#8a5a2e', 'stroke-width': .9, 'stroke-linecap': 'round', fill: 'none' })));
  G.append(riemen);
  /* Umhang hinter dem Körper */
  if (o.umhang) {
    G.prepend(P(o.umhang, U(nb ? 'M-8.2 -78.9C-13 -70 -15.5 -48 -16.8 -24C-12 -21.6 -6 -21 0 -21C6 -21 12 -21.6 16.8 -24C15.5 -48 13 -70 8.2 -78.9C6 -81.8 -6 -81.8 -8.2 -78.9Z' : 'M-9 -82C-13 -70 -15.5 -48 -16.8 -24C-12 -21.6 -6 -21 0 -21C6 -21 12 -21.6 16.8 -24C15.5 -48 13 -70 9 -82Z')),
      P('rgba(6,10,36,.22)', U(nb ? 'M8.2 -77.6C13 -70 15.5 -48 16.8 -24C14.6 -23 12.4 -22.4 10.4 -22C11.4 -44 11 -66 7 -77Z' : 'M9 -82C13 -70 15.5 -48 16.8 -24C14.6 -23 12.4 -22.4 10.4 -22C11.4 -44 11 -66 7 -82Z')));
  }
  /* Gürtel und Saumborte */
  if (nb) { const b1 = g.masse.hemdX(-54.6).toFixed(2), b2 = g.masse.hemdX(-51.6).toFixed(2);   /* Gürtel in der Breite des Hemds an dieser Stelle */
    G.append(P(o.guertel || gold, U(`M-${b1} -54.6C-4 -53.4 4 -53.4 ${b1} -54.6L${b2} -51.6C4 -50.4 -4 -50.4 -${b2} -51.6Z`, 1), { 'data-teil': 'guertel' }),
      P('rgba(6,10,36,.18)', U(`M-${b2} -51.6C-4 -50.4 4 -50.4 ${b2} -51.6L${b2} -51C4 -49.8 -4 -49.8 -${b2} -51Z`, 1)));
    /* Borte in der Breite des Rocks auf ihrer Höhe (Rockkante bei -36,8: 11,57; bei -34,6: 11,9) */
    G.append(P(o.borte || gold, U('M-11.57 -36.8C-4 -35.6 4 -35.6 11.57 -36.8L11.9 -34.6C4 -33.4 -4 -33.4 -11.9 -34.6Z'), { opacity: .9, 'data-teil': 'borte' }));
    if (o.umhang) { const q = g.ort(-6.8, -77.4); G.append(sv('circle', { cx: q[0].toFixed(2), cy: q[1].toFixed(2), r: 1.5, fill: gold }), sv('circle', { cx: (q[0] - .3).toFixed(2), cy: (q[1] - .3).toFixed(2), r: .5, fill: '#fff6d0' })); }
  } else {
  G.append(P(o.guertel || gold, 'M-10.3 -54.6C-4 -53.4 4 -53.4 10.3 -54.6L10.4 -51.6C4 -50.4 -4 -50.4 -10.4 -51.6Z', { 'data-teil': 'guertel' }),
    P('rgba(6,10,36,.18)', 'M-10.4 -51.6C-4 -50.4 4 -50.4 10.4 -51.6L10.4 -51C4 -49.8 -4 -49.8 -10.4 -51Z'));
  G.append(P(o.borte || gold, 'M-12.4 -36.8C-4 -35.6 4 -35.6 12.4 -36.8L12.6 -34.6C4 -33.4 -4 -33.4 -12.6 -34.6Z', { opacity: .9, 'data-teil': 'borte' }));
  if (o.umhang) G.append(sv('circle', { cx: -7.4, cy: -80.2, r: 1.5, fill: gold }), sv('circle', { cx: -7.7, cy: -80.5, r: .5, fill: '#fff6d0' }));
  }
  /* Kopf: Bart, Helm, Krone, Kranz */
  const head = [...G.querySelectorAll('g')].find(e => (e.getAttribute('transform') || '').includes('translate(0 -84.6)'));
  if (head && o.erw) head.setAttribute('transform', head.getAttribute('transform').replace('scale(1.08)', 'scale(.96)'));
  if (head && o.bart) {
    const b = o.bart;
    head.append(P(b, 'M-5.75 -92.2C-6 -87.4 -3.8 -82 0 -81.2C3.8 -82 6 -87.4 5.75 -92.2C5.1 -89.9 3.9 -88.2 2.6 -87.4C1.3 -86.6 -1.3 -86.6 -2.6 -87.4C-3.9 -88.2 -5.1 -89.9 -5.75 -92.2Z'),
      P('rgba(255,255,255,.14)', 'M-5.2 -90.4C-5 -87 -3.2 -83.4 -.6 -82.4C-2.4 -84.4 -3.6 -87 -4 -89.2Z'),
      P(b, 'M-2.9 -88.3Q-1.4 -89.4 0 -88.8Q1.4 -89.4 2.9 -88.3Q1.6 -87.5 0 -88.1Q-1.6 -87.5 -2.9 -88.3Z'));
  }
  if (head && o.helm) {
    head.append(P(o.busch || '#b8302a', 'M-6.2 -99.4C-5 -110 5 -110 6.2 -99.4C3.6 -103 -3.6 -103 -6.2 -99.4Z'),
      P('#b88a34', 'M-6.5 -92.6C-6.9 -99.6 -3.6 -102.8 0 -102.8C3.6 -102.8 6.9 -99.6 6.5 -92.6L6.3 -88.6L4.9 -89.6L5 -93.4H-5L-4.9 -89.6L-6.3 -88.6Z'),
      P('rgba(255,240,190,.42)', 'M-5.2 -96.8C-4.8 -100.2 -2.6 -102 .4 -102.2C-2.2 -101.2 -3.8 -99.4 -4.3 -96.6Z'),
      P('rgba(6,10,36,.2)', 'M6.5 -92.6L6.3 -88.6L4.9 -89.6L5 -93.4C5.6 -96.6 5.4 -99.4 4 -101.6C6.2 -99.8 6.8 -96.4 6.5 -92.6Z'));
  }
  if (head && o.krone) head.append(P(o.krone, 'M-6 -97.6L-6.3 -103.4L-4 -100.6L-2 -104.6L0 -101L2 -104.6L4 -100.6L6.3 -103.4L6 -97.6C2 -98.6 -2 -98.6 -6 -97.6Z'),
    P('rgba(255,250,220,.5)', 'M-6 -98.6C-2 -99.6 2 -99.6 6 -98.6V-97.6C2 -98.6 -2 -98.6 -6 -97.6Z'), sv('circle', { cx: 0, cy: -99.2, r: .7, fill: '#c83a3a' }));
  if (head && o.kranz) for (let i = 0; i < 9; i++) { const a = Math.PI * (0.06 + i * 0.11), x = -Math.cos(a) * 6.3, y = -96.2 - Math.sin(a) * 4.2;
    head.append(sv('ellipse', { cx: x.toFixed(2), cy: y.toFixed(2), rx: 1.4, ry: .6, transform: `rotate(${(a * 57.3 - 90 + (i % 2 ? 30 : -30)).toFixed(0)} ${x.toFixed(2)} ${y.toFixed(2)})`, fill: o.kranz })); }
  return g;
}

/* antikSide(kleid, o): Seitenansicht auf personSide(), Blick nach rechts. Tunika-Rock, Gürtel, Umhang, Bart, Helm, Krone, Kranz.
   pose(p) wie bei personSide; der Rock folgt Hüfte und Knien. Optionen wie antik(); o.wehen (0…1) lässt den Umhang nach hinten wehen. */
function antikSide(kleid, o = {}) {
  const sk = o.skin || '#e8b994', gold = '#d8b04a', ik2 = FK.ik2;
  const g = personSide(kleid, { pants: sk, beine: 'nackt', shoe: o.schuh || '#8a5a2e', hair: o.hair, hairC: o.hairC, skin: sk, bau: bauVon(o) });
  const P = (fill, d = '', a = {}) => sv('path', Object.assign({ d, fill }, a)), f = v => v.toFixed(2);
  const rock = P(o.rock || kleid), rockS = P('rgba(6,10,36,.16)'), borte = P(o.borte || gold, '', { opacity: .9 }), guertel = P(o.guertel || gold);
  g.gLegs.append(rock, rockS, borte, guertel);
  const umh = o.umhang ? P(o.umhang) : null, umhS = o.umhang ? P('rgba(6,10,36,.2)') : null; if (umh) g.gBack.prepend(umh, umhS);
  /* Sandalen statt Turnschuh: Fuß in Hautfarbe, Ledersohle, zwei Riemen */
  [g.gBack, g.gLegs].forEach((L, i) => [...L.children].forEach(e => { if (e.tagName === 'g' && (e.firstChild?.getAttribute('d') || '').startsWith('M-4.5 -1.5C-5.1 -3.6')) {
    const fs = i === 0 ? FK.dk(sk, .84) : sk, ri = o.schuh || '#8a5a2e'; e.replaceChildren(P(fs, 'M-4.2 -1.6C-4.6 -3.4 -4.4 -5.6 -3.6 -7.4C-2.6 -8 -1.6 -7.8 -1.2 -7C0 -5 3.4 -3.8 7 -3.4C9.2 -3.2 10.6 -2.6 10.8 -1.6Z'),
      P('#5a3418', 'M-4.6 -1.7H11.2V-.3H-4.6Z'), sv('path', { d: 'M-1.4 -6.8L.8 -3.4M3.6 -4.2L4.6 -2.8M-3.9 -5.4L-1.2 -6.4', stroke: ri, 'stroke-width': .8, 'stroke-linecap': 'round', fill: 'none' })); } }));
  let head = g.gHead.firstChild; if (g.bau) { const h = sv('g', { transform: `scale(${(g.masse.kopf / 1.05).toFixed(3)})` }); head.append(h); head = h; }   /* neu: Haar, Bart, Helm im neuen Kopfmaßstab */
  /* Zopf: Hinterkopf bis in den Nacken mit Haar bedecken (der Baukasten lässt ihn dort frei) */
  if (o.hair === 'zopf') { const hc = o.hairC || '#4a2e1c'; head.append(P(hc, 'M-1.6 -7.4C-5.6 -7.6 -8.8 -4.4 -8.6 .2C-8.4 3.6 -6.8 6 -4.6 7C-3.8 5.2 -3.4 3.2 -3 1.4C-2.6 -.4 -2.2 -2.4 -2.4 -4.2C-2.2 -5.4 -1.9 -6.6 -1.6 -7.4Z'),
    sv('path', { d: 'M-3.4 -5.6C-6 -4.6 -7.4 -2 -7.4 1.4M-2.8 -2.6C-4.6 -1 -5.2 1.6 -5 4.6', stroke: 'rgba(6,10,36,.22)', 'stroke-width': .35, fill: 'none', 'stroke-linecap': 'round' })); }
  if (o.bart) head.append(P(o.bart, 'M.5 -1C.1 4.4 2.4 8.4 5 8.8C6.5 8.8 7.3 7.8 7.2 6.4C6.8 5.6 6.1 5 5.4 4.8C4.6 4.6 3.6 4 2.8 3.2C1.9 2 1.4 .6 1.3 -1Z'),
    P('rgba(255,255,255,.14)', 'M1.4 3.6C1.6 6 3 8 5 8.6C3.4 7.6 2.2 5.8 1.8 3.6Z'), P(o.bart, 'M5.1 3Q6.3 2.3 7.6 2.8Q7 3.3 5.4 3.4Z'), P(o.bart, 'M5.2 3C4.6 3.6 4.7 4.4 5.4 5L5.9 4.7C5.4 4.2 5.4 3.7 5.7 3.3Z'));
  if (o.helm) head.append(P(o.busch || '#b8302a', 'M5.4 -7.4C3 -13.6 -6.6 -13.4 -10.4 -4.6C-7.6 -8.4 -1 -10.8 5.4 -7.4Z'),
    P('#b88a34', 'M6.8 -1.6C7 -6.6 3.6 -9.8 -1 -9.8C-6 -9.8 -9.2 -6 -9 -1.2L-8.6 5.4L-5.8 4.6L-5.6 .6L1.4 .4L3.6 4.8L5.4 4.4L4.6 -.2L6.8 -.4Z'),
    P('rgba(255,240,190,.4)', 'M4.6 -4C3.6 -7.4 .6 -8.8 -2.4 -8.6C.4 -7.8 2.6 -6.4 3.6 -3.8Z'));
  if (o.krone) head.append(P(o.krone, 'M-5.6 -6.4L-6.4 -12L-3.6 -9L-1.6 -12.8L.6 -9.2L2.8 -12.4L4.6 -8.6L5.6 -11.2L5.6 -6C1.6 -7.6 -2.4 -7.8 -5.6 -6.4Z'));
  if (o.kranz) for (let i = 0; i < 8; i++) { const x = -7.4 + i * 1.9, y = -7.6 - Math.sin(i / 7 * Math.PI) * 2;
    head.append(sv('ellipse', { cx: f(x), cy: f(y), rx: 1.4, ry: .6, transform: `rotate(${i % 2 ? 30 : -30} ${f(x)} ${f(y)})`, fill: o.kranz })); }
  const pose0 = g.pose;
  g.pose = (p = {}) => {
    const J = pose0(p), H = J.H, KF = J.KF, KB = J.rand ? J.KB : ik2(H, [p.ankleB ?? 1.3, -5.5], 23, 22.6, -1);
    const d = Math.hypot(J.L[0] - H[0], J.L[1] - H[1]), up = [(J.L[0] - H[0]) / d, (J.L[1] - H[1]) / d], fw = [-up[1], up[0]].map(v => -v);
    const at = (Q, s, b) => [Q[0] + fw[0] * s + up[0] * b, Q[1] + fw[1] * s + up[1] * b];
    const tF = at(H, 6.1, 3.6), tB = at(H, -6.9, 3.6), mF = (k, s) => { const Q = [H[0] + (KF[0] - H[0]) * k, H[1] + (KF[1] - H[1]) * k]; return at(Q, s, 0); }, mB = (k, s) => { const Q = [H[0] + (KB[0] - H[0]) * k, H[1] + (KB[1] - H[1]) * k]; return at(Q, s, 0); };
    const hF = mF(.8, 7.6), hB = mB(.8, -8.8), cF = at(H, 8, -8), cB = at(H, -9.4, -8), pp = q => f(q[0]) + ' ' + f(q[1]);
    rock.setAttribute('d', `M${pp(tB)}L${pp(tF)}Q${pp(cF)} ${pp(hF)}Q${pp([(hF[0] + hB[0]) / 2, (hF[1] + hB[1]) / 2 + 1.2])} ${pp(hB)}Q${pp(cB)} ${pp(tB)}Z`);
    rockS.setAttribute('d', `M${pp(tB)}L${pp(at(H, -2, 3.6))}Q${pp(at(H, -3.4, -6))} ${pp(mB(.8, -2.4))}L${pp(hB)}Q${pp(cB)} ${pp(tB)}Z`);
    const bF = mF(.72, 7.4), bB = mB(.72, -8.6); borte.setAttribute('d', `M${pp(bB)}L${pp(bF)}L${pp(hF)}Q${pp([(hF[0] + hB[0]) / 2, (hF[1] + hB[1]) / 2 + 1.2])} ${pp(hB)}Z`);
    const g1 = at(H, 5.9, 4.6), g2 = at(H, -6.7, 4.6), g3 = at(H, -6.7, 7.4), g4 = at(H, 5.9, 7.4); guertel.setAttribute('d', `M${pp(g1)}L${pp(g2)}L${pp(g3)}L${pp(g4)}Z`);
    const vw = [-fw[0], -fw[1]], sitz = K => { const L = Math.hypot(K[0] - H[0], K[1] - H[1]); return { u: [(K[0] - H[0]) / L, (K[1] - H[1]) / L] }; };
    const SF = sitz(KF), SB = sitz(KB), vor = Q => Q.u[0] * vw[0] + Q.u[1] * vw[1] > .3 && -(Q.u[0] * up[0] + Q.u[1] * up[1]) < .6;
    /* ===== neu (o.bau): Gewand setzt bündig am Umriss des Rumpfs an (J.rand), der Gürtel ist ein Stück dieses Umrisses, der Rock läuft an der Taille ohne Absatz aus dem Rumpf.
       Im Sitzen liegt der Stoff eng um Hüftscheibe und Oberschenkel und fällt nur vor dem Knie herab (kein Sack hinter dem Gesäß). */
    if (J.rand) { const { F, B, Ts, rh } = J.rand, u0 = 4.4, u1 = 6.9, lp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      const an = (E, u) => { let i = 1; while (i < Ts.length - 1 && Ts[i] < u) i++; return lp(E[i - 1], E[i], (u - Ts[i - 1]) / (Ts[i] - Ts[i - 1] || 1)); };
      const zug = (E, a, b) => { const o2 = [an(E, a)]; Ts.forEach((v, i) => { if (v > a + .05 && v < b - .05) o2.push(E[i]); }); o2.push(an(E, b)); return o2; }, L = P2 => P2.map(pp).join('L');
      const dt = (a, b) => a[0] * b[0] + a[1] * b[1], rel = Q => [Q[0] - H[0], Q[1] - H[1]], bz = (a, b, c2, d, t) => { const s = 1 - t; return [0, 1].map(i => s * s * s * a[i] + 3 * s * s * t * b[i] + 3 * s * t * t * c2[i] + t * t * t * d[i]); };
      guertel.setAttribute('d', `M${L(zug(F, u0, u1))}L${L(zug(B, u0, u1).reverse())}Z`);
      const wB = an(B, u0), wF = an(F, u0), tb = FK.unit(an(B, u0 + 1.2), an(B, u0 - 1.2)), tf = FK.unit(an(F, u0 + 1.2), an(F, u0 - 1.2));
      if (H[1] > -44 || up[0] > .45 ? vor(SF) || vor(SB) : vor(SF) && vor(SB)) {   /* ein einzelnes angehobenes Knie beim Laufen ist kein Sitzen */
        /* w: 1 = Oberschenkel waagrecht (Stoff fällt vor dem Knie herab), 0 = Oberschenkel zeigt nach unten (Saum bei 0,8 des Oberschenkels wie im Stehen).
           Zwischen den Oberschenkeln spannt sich der Stoff von Saum zu Saum: ein Rock, keine zwei Hosenbeine; sind beide waagrecht, fällt er gemeinsam vor dem vorderen Knie herab. */
        const weich = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
        const bein = K => { const Lk = Math.hypot(K[0] - H[0], K[1] - H[1]), u = FK.unit(H, K), n = [-u[1], u[0]], w = weich((u[0] - .2) / .55), q = (P0, a, b) => [P0[0] + u[0] * a + n[0] * b, P0[1] + u[1] * a + n[1] * b], z = (a, b, Q) => lp(q(H, Lk * a, b), Q, w);
          return { K, Lk, u, n, w, q, z, k1: z(.8, 5.7, [K[0] + u[0] * 4.6 + .8, K[1] + 8.4]), k2: z(.8, -5.9, [K[0] + u[0] * 4.6 + 3.4, K[1] + 6.6]) }; };
        const bF = bein(KF), bB = bein(KB), [vo, hi] = bF.k2[0] >= bB.k2[0] ? [bF, bB] : [bB, bF], netz = weich((Math.abs(Math.atan2(vo.u[0] * hi.u[1] - vo.u[1] * hi.u[0], dt(vo.u, hi.u))) - .1) / .25);
        const mit = weich((hi.w - .6) / .4); hi.k1 = lp(hi.k1, vo.k1, mit); hi.k2 = lp(hi.k2, vo.k2, mit); hi.kh = lp(hi.k1, hi.k2, weich((vo.k1[0] - hi.k2[0] + 4) / 6)); vo.kh = vo.k2;   /* kh: bis hier ist der Saum zu sehen */
        const sitzN = ({ K, Lk, u, n, w, q, z, k1, k2, kh }, e) => { const r = rh + .55, a0 = Math.atan2(fw[1], fw[0]), a1 = Math.atan2(n[1], n[0]); let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
          const hin = zug(B, 0, u0).reverse().map((Q, i, A) => { const k = i / (A.length - 1); return [Q[0] + fw[0] * .55 * k * k, Q[1] + fw[1] * .55 * k * k]; }), bog = []; for (let i = 1; i <= 8; i++) { const a = a0 + da * i / 8; bog.push([H[0] + r * Math.cos(a), H[1] + r * Math.sin(a)]); }
          const e0 = z(.66, 5.5, q(K, -3, 4.45)), c1 = z(.74, 5.6, q(K, 2.4, 6.2)), c2 = z(.7, -5.7, q(K, 6.2, -3.2)), i1 = lp([k1[0] - u[0] * 1.8, k1[1] - u[1] * 1.8], [k1[0] + .2, k1[1] - 1.8], w);
          const unten = [q(H, 2.5, rh + .75), q(H, 5.5, rh + .8), z(.45, 5.4, q(H, Lk * .5, 4.9)), e0], oben = [z(.6, -5.5, q(K, 1.2, -4.3)), z(.45, -5.5, q(H, Lk * .5, -5.0)), q(H, 7.5, -5.75)];
          return { i1, c1, e0, c2, o0: oben[0], d: `M${L(hin)}L${L(bog)}L${L(unten)}Q${pp(c1)} ${pp(k1)}L${pp(k2)}Q${pp(c2)} ${pp(lp(c2, oben[0], .8))}Q${pp(oben[0])} ${pp(lp(oben[0], oben[1], .5))}Q${pp(oben[1])} ${pp(lp(oben[1], oben[2], .5))}Q${pp(oben[2])} ${pp(q(H, 5.3, -6))}Q${pp(q(H, 3.2, -6.3))} ${pp(wF)}Z`,
            hem: `M${pp(lp(e0, k1, e))}Q${pp(lp(c1, k1, e))} ${pp(k1)}L${pp(kh)}L${pp(lp(kh, c2, .17))}L${pp(i1)}Q${pp(lp(z(.74, 4.6, q(K, 2.4, 4.6)), i1, e))} ${pp(lp(z(.66, 5.5, q(K, -3, 2.9)), k1, e))}Z` }; };
        const A = sitzN(vo, 1 - (1 - netz) * weich(mit * 2 - 1)), C = sitzN(hi, 1), m = lp(lp(vo.k1, hi.kh, .5), H, .04 + .1 * vo.w), hk = lp(hi.kh, H, .08);
        rock.setAttribute('d', C.d + A.d + (netz > 0 ? [lp(C.o0, hi.kh, mit), lp(C.c2, hi.kh, mit), ...[0, 1, 2, 3, 4, 5].map(i => lp(lp(hi.kh, m, i / 5), lp(m, vo.k1, i / 5), i / 5)), A.c1, A.e0].map((Q, i, P2) => i && ((a, b) => `M${pp(H)}L${pp(a)}L${pp(b)}Z`)(...((P2[i - 1][0] - H[0]) * (Q[1] - H[1]) < (P2[i - 1][1] - H[1]) * (Q[0] - H[0]) ? [P2[i - 1], Q] : [Q, P2[i - 1]])) || '').join('') : ''));
        borte.setAttribute('d', A.hem + (mit > .97 ? '' : C.hem) + (netz > 0 && mit < .97 ? `M${pp(vo.k1)}Q${pp(m)} ${pp(hi.kh)}L${pp(hk)}Q${pp([m[0], m[1] - 1.9])} ${pp(A.i1)}Z` : '')); rockS.setAttribute('d', '');
      } else {
        const hin = dt(rel(KF), fw) > dt(rel(KB), fw) ? KF : KB, vorn = hin === KF ? KB : KF, hH = lp(H, hin, .8), hV = lp(H, vorn, .8);
        const hz = fw[0] < -.6 ? Math.max(6.7, Math.min(14, (6.6 + Math.max(0, up[0]) * 5 + hH[0] - H[0]) / -fw[0])) : 6.7;   /* im Laufschritt bleibt die hintere Rockkante hinter dem Gesäß */
        const sH = [hH[0] + fw[0] * hz, hH[1] + fw[1] * hz], sV = [hV[0] - fw[0] * 7.5, hV[1] - fw[1] * 7.5], mid = [(sH[0] + sV[0]) / 2, (sH[1] + sV[1]) / 2 + 1.2];
        /* beim Bücken und Beugen der Knie wölbt sich der Stoff über das Gesäß: über = größter Überstand von Hüftscheibe und Oberschenkeln über die gerade Rückkante */
        const rk = FK.unit(wB, sH), nr = rk[0] * fw[1] - rk[1] * fw[0] > 0 ? [-rk[1], rk[0]] : [rk[1], -rk[0]], ueber = Math.max(0, dt(rel(H), nr) - dt(rel(wB), nr) + rh + .5, ...[KF, KB].flatMap(K => { const u = FK.unit(H, K), v = [-u[1], u[0]]; return [[2.3, 5.9], [5.5, 5.4], [11, 4.4]].map(([a, b]) => dt([u[0] * a + v[0] * b, u[1] * a + v[1] * b], nr) - dt(rel(wB), nr)); }));
        const cH1 = [wB[0] + tb[0] * (5.5 + ueber * .5) + nr[0] * ueber * .7, wB[1] + tb[1] * (5.5 + ueber * .5) + nr[1] * ueber * .7], cH2 = [sH[0] + up[0] * 6.5 + nr[0] * ueber * 1.1, sH[1] + up[1] * 6.5 + nr[1] * ueber * 1.1], cV1 = [wF[0] + tf[0] * 5.5, wF[1] + tf[1] * 5.5], cV2 = [sV[0] + up[0] * 6.5, sV[1] + up[1] * 6.5];
        rock.setAttribute('d', `M${pp(wB)}C${pp(cH1)} ${pp(cH2)} ${pp(sH)}Q${pp(mid)} ${pp(sV)}C${pp(cV2)} ${pp(cV1)} ${pp(wF)}Z`);
        const bH = bz(wB, cH1, cH2, sH, .87), bV = bz(wF, cV1, cV2, sV, .87); borte.setAttribute('d', `M${pp(bH)}L${pp(sH)}Q${pp(mid)} ${pp(sV)}L${pp(bV)}Q${pp([mid[0], mid[1] - 2.3])} ${pp(bH)}Z`);
        rockS.setAttribute('d', `M${pp(wF)}L${pp(at(H, -1.5, u0))}Q${pp(at(H, -3, -6))} ${pp(lp(sV, sH, .42))}L${pp(sV)}C${pp(cV2)} ${pp(cV1)} ${pp(wF)}Z`); } }
    if (umh) { const w = o.wehen || 0, S = J.S, A = [S[0] - 3, S[1] - 1], tief = J.rand ? Math.max(0, Math.min(1, (H[1] + 46) / 8)) : 0, B2 = [H[0] - 9 + tief * 2 - w * 14, -24 + tief * (H[1] + 30) - w * 10], C2 = [H[0] - 2 - w * 8, -22 + tief * (H[1] + 28.5) - w * 6];
      umh.setAttribute('d', `M${pp(A)}Q${pp([S[0] - 10 - w * 6, S[1] + 14])} ${pp(B2)}L${pp(C2)}Q${pp([S[0] - 2, S[1] + 22])} ${pp([S[0] + 2, S[1] + 1])}Z`);
      umhS.setAttribute('d', `M${pp(A)}Q${pp([S[0] - 10 - w * 6, S[1] + 14])} ${pp(B2)}L${pp([B2[0] + 3, B2[1] + .6])}Q${pp([S[0] - 6, S[1] + 14])} ${pp([S[0] - 1, S[1]])}Z`); }
    return J;
  };
  g.pose({}); return g;
}
return { antik, antikSide, person, personSide, FACE, artBust, artHand, FK, artBodyFront, groundShadow, grad, rgrad };
})();