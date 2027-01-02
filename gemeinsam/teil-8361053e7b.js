/*teil*/

/* Figurenbausteine wortgleich aus bio5-mensch.html (Berberty/schule), siehe claude/menschenfiguren-anleitung.md */
const FIG = (() => {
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
const lerp = (a, b, t) => a + (b - a) * t;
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
/* Lider mit Wimpern vor der Hornhaut (Auge im Schnitt, Vorderseite bei x = 168): Das Auge sitzt geschützt in der Augenhöhle */
function eyeLids(sk) {
  const L = sv('g'), lid = 'M211 27C190 31 168 52 159 78C158.4 82.4 163 85 167.4 82.6C174 72 184 62 198 54C204 46 208 37 211 27Z';
  L.append(sv('path', { d: lid, fill: sk }), sv('path', { d: 'M159.6 78C163 62 177 44 196 33', style: 'fill:none;stroke:#fff;stroke-width:1.2;stroke-linecap:round;opacity:.3' }), sv('path', { d: 'M160 78q-9 -2 -13 -9M160.6 80.6q-9 1 -15 -3M162 82.6q-7 3 -13 2', style: 'fill:none;stroke:#3a2416;stroke-width:1.1;stroke-linecap:round' }));
  const L2 = sv('g', { transform: 'translate(0 224) scale(1 -1)' }); L2.append(sv('path', { d: lid, fill: sk }), sv('path', { d: 'M160 78q-7 -1 -10 -6M161 81q-7 1 -11 -1', style: 'fill:none;stroke:#3a2416;stroke-width:1;stroke-linecap:round' })); return [L, L2];
}
function clipOf(root, d) { root = root.ownerSVGElement || root; const id = (root.id0 || 'b') + 'c' + (GRN++), c = sv('clipPath', { id }); c.append(sv('path', { d })); defsOf(root).append(c); return `url(#${id})`; }
/* Form mit Verlauf, Zeichnungen und Schattierung, die nicht über den Rand ragen */
function shaped(g, d, fill, inner = [], stroke = 'rgba(8,14,34,.9)', w = 1.2) {
  const R = g.ownerSVGElement || g, cp = clipOf(R, d), k = sv('g', { 'clip-path': cp });
  g.append(sv('path', { d, style: `fill:${fill};stroke:none` })); k.append(...inner);
  k.append(sv('path', { d, style: `fill:${grad(R, [[0, '#ffffff', 0.16], [0.35, '#ffffff', 0], [0.7, '#000814', 0], [1, '#000814', 0.38]])}` }));
  g.append(k, sv('path', { d, style: `fill:none;stroke:${stroke};stroke-width:${w};stroke-linejoin:round` })); return k;
}

/* ===== Tiere in edler Ausführung (Seitenansicht, Blick nach rechts, Boden bei y = 44) ===== */
/* Hund vom Typ Beagle, dreifarbig; gibt den Kopf zurück, Drehpunkt (44, -30) */
function artDog(g) {
  const R = g.ownerSVGElement || g, tan = grad(R, [[0, '#e3a868'], [1, '#b8783e']]), farC = grad(R, [[0, '#9a6234'], [1, '#6a3e1c']]),
    blk = grad(R, [[0, '#3d3633'], [1, '#191415']]), W = '#f7f1e6', ink = 'rgba(8,14,34,.9)';
  g.append(groundShadow(R, 2, 44, 62, 6));
  /* ferne Beine */
  shaped(g, 'M30 8C30 18 32 28 33 38C34 42 37 44 42 44H48C47 41 43 40 41 37C39 28 39 18 40 8Z', farC, [sv('rect', { x: 28, y: 34, width: 24, height: 12, fill: '#cfc6b6' })]);
  shaped(g, 'M-22 6C-16 16 -20 24 -24 28C-26 32 -25 38 -24 41C-23 43 -20 44 -16 44H-12C-13 41 -16 40 -17 37C-18 32 -16 26 -12 20C-8 14 -10 6 -14 2Z', farC, [sv('rect', { x: -30, y: 34, width: 22, height: 12, fill: '#cfc6b6' })]);
  /* Rute */
  shaped(g, 'M-34 -20C-44 -26 -50 -38 -52 -52C-52 -55 -48 -56 -47 -53C-46 -42 -40 -31 -30 -24Z', tan, [sv('rect', { x: -56, y: -60, width: 14, height: 12, fill: W })]);
  /* Rumpf mit nahen Beinen als eine Silhouette */
  const body = 'M-36 -20C-22 -24 2 -22 16 -25C24 -30 30 -40 38 -48L54 -36C52 -28 50 -16 46 -6C44 0 41 5 39 10C38 20 39 30 40 37C41 41 44 43 46 44H32C30 40 30 35 29 30C28 23 28 17 26 13C16 15 4 13 -6 11C-12 11 -15 13 -17 17C-19 22 -21 27 -25 30C-27 33 -27 38 -26 41C-25 43 -22 44 -18 44H-34C-35 40 -36 35 -37 31C-39 27 -42 22 -45 16C-49 6 -47 -12 -36 -20Z';
  shaped(g, body, tan, [
    sv('path', { d: 'M-40 -24C-24 -28 0 -26 18 -30C14 -18 4 -10 -10 -8C-24 -7 -36 -6 -44 -10Z', fill: blk }),
    sv('path', { d: 'M54 -40C46 -24 44 -6 40 6C38 16 30 16 26 13C34 4 40 -14 44 -40Z', fill: W }),
    sv('rect', { x: 26, y: 33, width: 24, height: 14, fill: W }), sv('rect', { x: -40, y: 34, width: 26, height: 14, fill: W }),
    ml('M26 13C27 20 28 26 29 30', '#7a4a22', 1.1, 'opacity:.7'), ml('M-17 17C-20 10 -26 4 -34 2', '#7a4a22', 1.1, 'opacity:.6'), ml('M-25 30C-30 28 -34 30 -37 31', '#7a4a22', 1, 'opacity:.5'),
    ...[[-28, 8], [-18, 9], [-8, 10], [4, 12], [14, 13]].map(([x, y]) => ml(`M${x} ${y}l1 -4`, '#7a4a22', 0.8, 'opacity:.6')),
    ml('M29 43V40M33 44V40M37 44V41M-31 43V40M-27 44V40M-23 44V41', '#9a9080', 0.8)]);
  /* Halsband */
  g.append(gp('M33 -38C38 -30 45 -26 53 -26L52 -20C43 -20 36 -24 30 -32Z', grad(R, [[0, '#d64545'], [1, '#7a1a24']])), sv('circle', { cx: 46, cy: -20, r: 2.6, style: 'fill:#ffd75e;stroke:#8a6a00;stroke-width:.7' }));
  /* Kopf */
  const h = sv('g');
  const head = 'M36 -52C40 -62 52 -68 64 -66C70 -65 74 -61 78 -58C84 -56 92 -55 98 -53C103 -52 105 -47 103 -43C101 -39 95 -38 90 -38C86 -35 80 -33 74 -34C66 -33 58 -32 50 -36C42 -40 34 -44 36 -52Z';
  shaped(h, head, tan, [sv('path', { d: 'M76 -66C78 -58 80 -52 82 -46C84 -40 80 -34 76 -32L110 -30V-66Z', fill: W }), sv('path', { d: 'M36 -70H70C66 -64 58 -60 50 -58C44 -56 38 -54 34 -52Z', fill: blk, opacity: 0.85 })]);
  h.append(sv('ellipse', { cx: 101, cy: -49, rx: 4.4, ry: 3.6, fill: grad(R, [[0, '#4a3a3a'], [1, '#0d0a0a']]) }), sv('ellipse', { cx: 102.2, cy: -50.4, rx: 1.4, ry: 0.9, fill: '#fff', opacity: 0.55 }));
  h.append(ml('M102.5 -43C98 -40.5 93 -40 88 -40.5', '#3a2420', 1.2), ml('M90 -40C89 -37.5 86 -36 83 -36.5', '#3a2420', 0.9, 'opacity:.6'));
  [[92, -46], [95, -47], [90, -44], [94, -44.5], [97, -45]].forEach(([x, y]) => h.append(sv('circle', { cx: x, cy: y, r: 0.55, fill: '#6a4a3a' })));
  artEye(h, 74, -55, 3.3, '#6a3e1a'); h.append(ml('M70 -59.5Q74 -61.5 78.5 -58.5', '#4a2a10', 1.1, 'opacity:.8'), ml('M71 -51.5Q74 -50.5 77 -52', '#7a4a22', 0.7, 'opacity:.6'));
  /* Schlappohr, hängt über die Wange */
  shaped(h, 'M60 -63C53 -63 50 -55 50 -46C50 -37 53 -30 58 -30C62 -31 64 -37 65 -45C66 -53 65 -60 60 -63Z', grad(R, [[0, '#8a5530'], [1, '#4e2c14']]), [gloss('M57 -59C54 -53 53 -46 54 -39C56 -46 58 -53 60 -58Z', 0.2)]);
  g.append(h); return h;
}
/* Hauskatze, getigert; gibt den Kopf zurück, Drehpunkt (32, -16) */
function artCat(g) {
  const R = g.ownerSVGElement || g, fur = grad(R, [[0, '#d9c4a2'], [1, '#a88c68']]), farC = grad(R, [[0, '#8f7656'], [1, '#5e4a32']]), str = '#5a4428', pinkI = grad(R, [[0, '#f5b8c4'], [1, '#c77a8a']]);
  g.append(groundShadow(R, 0, 44, 52, 5));
  shaped(g, 'M24 12C25 22 26 32 27 38C28 42 31 44 35 44H40C39 41 35 40 34 37C32 30 32 20 32 12Z', farC);
  shaped(g, 'M-26 8C-22 16 -26 24 -28 30C-29 34 -28 39 -27 41C-26 43 -24 44 -20 44H-16C-18 41 -20 40 -21 37C-22 32 -20 26 -17 20C-14 14 -16 6 -20 2Z', farC);
  /* Schwanz mit Ringen */
  const tail = 'M-34 -10C-50 -10 -58 -24 -56 -42C-55 -50 -52 -56 -47 -58C-44 -59 -43 -56 -45 -54C-49 -50 -51 -44 -51 -38C-51 -24 -44 -16 -30 -16Z';
  shaped(g, tail, fur, [[-40, -10], [-50, -18], [-54, -30], [-53, -42], [-48, -54]].map(([x, y], i) => sv('path', { d: `M${x - 8} ${y - 5}l12 ${i < 2 ? 4 : 2}l0 5l-12 -3Z`, transform: `rotate(${[-70, -45, -15, 10, 40][i]} ${x} ${y})`, fill: str, opacity: 0.8 })));
  const body = 'M-34 -12C-20 -19 4 -19 18 -15C24 -18 26 -26 30 -32L46 -24C44 -18 42 -12 40 -6C40 0 37 6 35 12C34 22 35 32 36 38C37 42 40 43 43 44H30C28 40 28 34 27 28C26 22 26 18 23 14C12 15 0 14 -10 13C-14 13 -16 16 -18 20C-21 26 -23 32 -23 38C-23 41 -21 43 -18 44H-32C-33 40 -33 35 -34 31C-35 27 -38 22 -41 16C-45 6 -43 -6 -34 -12Z';
  shaped(g, body, fur, [
    ...[[-34, -16], [-24, -18], [-13, -19], [-2, -19], [9, -18], [19, -16]].map(([x, y], i) => sv('path', { d: `M${x} ${y - 4}C${x + 4} ${y + 6} ${x + 2} ${y + 14} ${x - 3} ${y + 22}L${x + 2} ${y + 22}C${x + 6} ${y + 13} ${x + 7} ${y + 4} ${x + 5} ${y - 4}Z`, fill: str, opacity: 0.75 })),
    sv('path', { d: 'M-40 18C-38 10 -36 4 -30 2L-26 6C-30 8 -34 14 -36 20ZM-36 28L-24 26L-24 30L-36 32ZM26 22L34 21L34 24L26 25ZM26 30L35 29L35 32L26 33Z', fill: str, opacity: 0.7 }),
    sv('path', { d: 'M44 -22C38 -6 34 6 30 12L48 14Z', fill: '#efe4d2' }), ml('M23 14C25 20 26 24 27 28', str, 1, 'opacity:.6'), ml('M-18 20C-22 12 -28 8 -34 6', str, 1, 'opacity:.5')]);
  /* Kopf */
  const h = sv('g');
  shaped(h, 'M30 -38L28 -56C28 -59 31 -60 33 -58L44 -46Z', fur, [sv('path', { d: 'M31 -40L30.5 -53L39 -45Z', fill: pinkI })]);
  shaped(h, 'M46 -47L55 -61C56 -63 59 -62 59 -59L60 -42Z', fur, [sv('path', { d: 'M49 -46L55.5 -57L57 -45Z', fill: pinkI })]);
  shaped(h, 'M26 -32C26 -45 40 -51 52 -48C62 -45 66 -37 65 -30C64 -22 56 -18 47 -18C37 -18 26 -22 26 -32Z', fur, [
    sv('path', { d: 'M54 -30C58 -31 64 -31 66 -29V-14H44C48 -20 50 -27 54 -30Z', fill: '#efe4d2' }),
    sv('path', { d: 'M36 -50L38 -40L40 -40L40 -51ZM43 -51L43 -41L45 -41L46 -51ZM28 -30L39 -29L39 -27L28 -27ZM29 -25L39 -24L39 -22L29 -22Z', fill: str, opacity: 0.75 })]);
  artEye(h, 53.5, -36, 3.6, '#b9c23a', true); h.append(ml('M49 -39.5Q53.5 -41.5 58 -38.5', '#3a2a18', 1, 'opacity:.8'));
  h.append(gp('M63 -32L66 -32L64.5 -29.6Z', '#d77a8a', '#8a4050', 0.6), ml('M64.5 -29.6V-27M64.5 -27Q62 -25 60 -26M64.5 -27Q66 -25.4 67 -26', '#4a3028', 0.9));
  [[0, 0], [3, 3], [6, 6]].forEach(([dy, dx]) => h.append(ml(`M60 ${-28 + dy / 2}Q${72 + dx} ${-31 + dy} ${80 + dx} ${-28 + dy * 1.5}`, '#f4f1ea', 0.6, 'opacity:.85')));
  g.append(h); return h;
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
/* Punkt bei Anteil u entlang einer Punktfolge */
function alongPts(P, u) {
  let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; }
  let s = Math.max(0, Math.min(1, u)) * L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const t = seg[i] ? Math.min(1, s / seg[i]) : 0; return [lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t)]; } s -= seg[i]; }
  return P[0];
}
/* Spermienzelle: Kopf mit Kappe, Mittelstück, schlagender Schwanz; Blick in +x-Richtung, Phase ph */
function artSperm(g, ph = 0, s = 1) {
  g.innerHTML = ''; let d = 'M-3 0';
  for (let k = 1; k <= 12; k++) { const x = -3 - k * 2.2, y = Math.sin(ph + k * 0.7) * (0.6 + k * 0.28); d += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
  g.append(ml(d, '#dff3ff', 1.1 * s), ml('M-1 0H-4.5', '#c9e6ff', 1.9 * s), sv('ellipse', { cx: 1.6, cy: 0, rx: 3.4, ry: 2.3, style: 'fill:#eaf6ff;stroke:#5a8ab8;stroke-width:.6' }), sv('path', { d: 'M2.2 -2.1A3.4 2.3 0 0 1 2.2 2.1Q3.6 0 2.2 -2.1Z', fill: '#9cd8ff' }));
}

/* ===== Pflanzen in edler Ausführung (Fußpunkt im Ursprung, wachsen nach oben) ===== */
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
/* Laubmasse aus vielen Blattbüscheln mit Licht von links oben; pal: [[hell, dunkel], ...] von hinten nach vorn */
function foliage(g, cx, cy, rx, ry, pal, n, seed, rr = [0.16, 0.3]) {
  const R = g.ownerSVGElement || g, r = rnd(seed), fills = pal.map(([a, b]) => rgrad(R, [[0, a], [1, b]], 0.35, 0.3, 0.75));
  fills.forEach((f, k) => { const sh = (k - (fills.length - 1) / 2) * 0.12;
    for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.82, x = cx + Math.cos(a) * d * rx - sh * rx, y = cy + Math.sin(a) * d * ry - sh * ry, rad = rx * (rr[0] + r() * (rr[1] - rr[0])) * (1 - k * 0.12);
      g.append(sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: rad.toFixed(1), fill: f })); } });
}
/* Birke: weiße Rinde mit dunklen Querstreifen, lockere, hängende Krone */
function artBirch(g, h = 110, seed = 3) {
  const R = g.ownerSVGElement || g, r = rnd(seed), sw = (r() - 0.5) * 8;
  g.append(sv('path', { d: ribbon([[0, 0], [sw * 0.4, -h * 0.5], [sw, -h]], u => lerp(3.6, 1, u), 8), style: `fill:${grad(R, [[0, '#f6f2e6'], [0.6, '#e2dccb'], [1, '#a9a28c']], 1, 0)};stroke:#5a564a;stroke-width:.6` }));
  for (let i = 0; i < 9; i++) { const u = 0.08 + i * 0.09, y = -h * u, w = lerp(3.4, 1.4, u); g.append(sv('ellipse', { cx: (sw * u * 0.9 + (r() - 0.5) * 1.5).toFixed(1), cy: y.toFixed(1), rx: (w * (0.5 + r() * 0.5)).toFixed(1), ry: 0.7, fill: '#2a2620' })); }
  g.append(sv('path', { d: 'M-3.6 0C-3.4 -6 -2.6 -12 -2.8 -16L2.8 -16C2.6 -12 3.4 -6 3.6 0Z', fill: '#3a352c', opacity: 0.85 }));
  for (let i = 0; i < 5; i++) { const u = 0.5 + i * 0.1, y = -h * u, dir = i % 2 ? 1 : -1, x0 = sw * u; g.append(ml(`M${x0.toFixed(1)} ${y.toFixed(1)}q${dir * 10} ${-6} ${dir * 16} ${4}`, '#5a4a3a', 0.9)); }
  foliage(g, sw * 0.8, -h * 0.72, h * 0.18, h * 0.3, [['#8fc05a', '#3f7a22'], ['#b4dc7a', '#5f9e32'], ['#d4f09a', '#7fbe4a']], 26, seed, [0.09, 0.16]);
  for (let i = 0; i < 7; i++) { const x = sw * 0.8 + (r() - 0.5) * h * 0.3, y = -h * (0.62 + r() * 0.26); g.append(ml(`M${x.toFixed(1)} ${y.toFixed(1)}q${(r() - 0.5) * 4} 8 ${(r() - 0.5) * 6} 14`, '#7aa84a', 0.8, 'opacity:.8')); }
}
/* Waldkiefer: oben rötliche Rinde, schirmartige, blaugrüne Krone */
function artPine(g, h = 120, seed = 5) {
  const R = g.ownerSVGElement || g;
  g.append(sv('path', { d: ribbon([[0, 0], [2, -h * 0.55], [-1, -h * 0.85]], u => lerp(4, 1.6, u), 8), style: `fill:${grad(R, [[0, '#d9844a'], [0.55, '#b86a3a'], [1, '#6a4a36']], 0, 1, 0, 0)};stroke:#4a2e1e;stroke-width:.6` }));
  [[-1, -h * 0.66, -16, -h * 0.72], [1, -h * 0.74, 14, -h * 0.82]].forEach(([, y0, dx, y1]) => g.append(ml(`M1 ${y0.toFixed(1)}Q${dx * 0.6} ${(y0 - 4).toFixed(1)} ${dx} ${y1.toFixed(1)}`, '#7a4a2e', 1.6)));
  [[-16, -h * 0.74, 16, 7], [12, -h * 0.84, 15, 7], [-2, -h * 0.94, 17, 8]].forEach(([x, y, rx, ry], i) => foliage(g, x, y, rx, ry, [['#3a7a6a', '#163e36'], ['#5a9a86', '#265e50']], 16, seed + i * 7, [0.18, 0.3]));
}
/* Rotbuche: glatter grauer Stamm mit Wurzelanlauf, große, dichte Kuppelkrone */
function artBeech(g, h = 100, seed = 9) {
  const R = g.ownerSVGElement || g;
  g.append(sv('path', { d: 'M-12 0C-7 -3 -6 -8 -6 -14L-4.5 ' + (-h * 0.62) + 'H4.5L6 -14C6 -8 7 -3 12 0Z', style: `fill:${grad(R, [[0, '#9aa3ae'], [0.5, '#7a828e'], [1, '#4e5560']], 1, 0)};stroke:#3a3f48;stroke-width:.7` }));
  g.append(ml(`M-2 ${-h * 0.55}Q-12 ${-h * 0.66} -20 ${-h * 0.7}M2 ${-h * 0.5}Q12 ${-h * 0.62} 22 ${-h * 0.66}`, '#5a626e', 2.2));
  foliage(g, 0, -h * 0.74, h * 0.46, h * 0.3, [['#2a6a32', '#0e3018'], ['#3f8a42', '#1a5226'], ['#5aa84e', '#2a6e32'], ['#7ac466', '#3f8a42']], 40, seed, [0.08, 0.15]);
}
/* Strauch (Holunder, Brombeere) mit Beeren und Blütendolden */
function artShrub(g, w = 26, seed = 11, berry = '#3a1a4a') {
  const r = rnd(seed); for (let i = 0; i < 5; i++) g.append(ml(`M${(i - 2) * 3} 0Q${(i - 2) * 6} ${-w * 0.5} ${(i - 2) * w * 0.32} ${-w * 0.9}`, '#6a4a2a', 1.4));
  foliage(g, 0, -w * 0.7, w, w * 0.65, [['#2f7a32', '#12401c'], ['#4a9a42', '#225a26'], ['#6ab85a', '#2f7a32']], 22, seed, [0.14, 0.24]);
  for (let i = 0; i < 6; i++) { const x = (r() - 0.5) * w * 1.5, y = -w * (0.4 + r() * 0.7); [[0, 0], [2.2, 0.6], [1, 2], [-1.2, 1.6]].forEach(([dx, dy]) => g.append(sv('circle', { cx: (x + dx).toFixed(1), cy: (y + dy).toFixed(1), r: 1.3, fill: berry }))); }
  for (let i = 0; i < 3; i++) { const x = (r() - 0.5) * w * 1.2, y = -w * (0.9 + r() * 0.3); g.append(sv('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: 4, ry: 2, fill: '#fff6e0', opacity: 0.9 })); }
}
/* Kräuter: Grasbüschel und Blüten (Löwenzahn, Mohn, Kamille, Distel) */
function artHerb(g, kind = 0, h = 18, seed = 13) {
  const r = rnd(seed), gr = '#5fae4a';
  for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.28 + (r() - 0.5) * 0.2, L = h * (0.5 + r() * 0.4); g.append(sv('path', { d: ribbon([[0, 0], [Math.sin(a) * L * 0.4, -L * 0.5], [Math.sin(a) * L, -L]], u => lerp(1.3, 0.2, u), 4), fill: i % 2 ? '#4a9a3a' : '#7ac85a' })); }
  if (kind === 4) return;
  g.append(ml(`M0 0Q2 ${-h * 0.6} 0 ${-h}`, '#4a8a3a', 1.1));
  const y = -h, F = [
    () => { for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g.append(sv('ellipse', { cx: (Math.cos(a) * 3).toFixed(1), cy: (y + Math.sin(a) * 3).toFixed(1), rx: 2.4, ry: 0.9, transform: `rotate(${(a * 180 / Math.PI).toFixed(0)} ${(Math.cos(a) * 3).toFixed(1)} ${(y + Math.sin(a) * 3).toFixed(1)})`, fill: '#ffd23a' })); } g.append(sv('circle', { cy: y, r: 2.2, fill: '#f0b020' })); },
    () => { [[-2.4, -1], [2.4, -1], [-1.6, 1.4], [1.6, 1.4]].forEach(([dx, dy]) => g.append(sv('circle', { cx: dx, cy: y + dy, r: 3, fill: '#e8352a', opacity: 0.95 }))); g.append(sv('circle', { cy: y, r: 1.3, fill: '#1a1a22' })); },
    () => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; g.append(sv('ellipse', { cx: (Math.cos(a) * 2.8).toFixed(1), cy: (y + Math.sin(a) * 2.8).toFixed(1), rx: 2, ry: 0.9, transform: `rotate(${(a * 180 / Math.PI).toFixed(0)} ${(Math.cos(a) * 2.8).toFixed(1)} ${(y + Math.sin(a) * 2.8).toFixed(1)})`, fill: '#fbfbf4' })); } g.append(sv('circle', { cy: y, r: 1.8, fill: '#ffd23a' })); },
    () => { g.append(sv('ellipse', { cy: y + 2, rx: 2.6, ry: 3, fill: '#5a8a4a' })); for (let i = 0; i < 7; i++) g.append(ml(`M${(i - 3) * 0.9} ${y}l${(i - 3) * 0.6} -4`, '#b45ad8', 1.2)); }];
  F[kind % 4]();
}

/* ===== Molekülmodelle (Kugelmodell, Farben nach Element) ===== */
const ATOM = { C: ['#6a6a78', '#1e1e26', 6.2], O: ['#ff7a6a', '#a8201a', 6], H: ['#ffffff', '#b4bccc', 3.8], N: ['#7aa8ff', '#1e3a9a', 6] };
/* Atome [Element, x, y] und Bindungen [i, j, Ordnung] */
const MOL = {
  CO2: { a: [['O', -13, 0], ['C', 0, 0], ['O', 13, 0]], b: [[0, 1, 2], [1, 2, 2]] },
  H2O: { a: [['O', 0, 0], ['H', -8, 6], ['H', 8, 6]], b: [[0, 1], [0, 2]] },
  O2: { a: [['O', -6, 0], ['O', 6, 0]], b: [[0, 1, 2]] },
  Ethanol: { a: [['C', -10, 0], ['H', -19, -5], ['H', -19, 6], ['H', -10, -10], ['C', 4, 0], ['H', 4, -10], ['H', 4, 10], ['O', 16, -5], ['H', 23, -1]], b: [[0, 1], [0, 2], [0, 3], [0, 4], [4, 5], [4, 6], [4, 7], [7, 8]] },
  Milchsäure: { a: [['C', -14, 2], ['H', -24, -3], ['H', -22, 10], ['H', -15, -9], ['C', 0, 0], ['O', 0, -13], ['H', 6, -19], ['H', 2, 10], ['C', 14, 2], ['O', 22, -7], ['O', 20, 13], ['H', 28, 15]], b: [[0, 1], [0, 2], [0, 3], [0, 4], [4, 5], [5, 6], [4, 7], [4, 8], [8, 9, 2], [8, 10], [10, 11]] },
  Glucose: { a: [['O', 0, -14], ['C', 13, -7], ['C', 13, 7], ['C', 0, 14], ['C', -13, 7], ['C', -13, -7], ['O', 24, -13], ['H', 30, -17], ['H', 20, -3], ['O', 24, 13], ['H', 30, 17], ['H', 20, 3], ['O', 0, 26], ['H', 6, 31], ['H', -6, 20], ['O', -24, 13], ['H', -30, 17], ['H', -20, 3], ['C', -24, -14], ['H', -20, -22], ['H', -31, -9], ['O', -34, -19], ['H', -40, -14], ['H', -20, -3]],
    b: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [6, 7], [1, 8], [2, 9], [9, 10], [2, 11], [3, 12], [12, 13], [3, 14], [4, 15], [15, 16], [4, 17], [5, 18], [18, 19], [18, 20], [18, 21], [21, 22], [5, 23]] }
};
function artMol(g, name, x, y, s = 1) {
  const R = g.ownerSVGElement || g, w = sv('g', { transform: `translate(${x} ${y}) scale(${s})` }), M = MOL[name], A = M.a;
  M.b.forEach(([i, j, o]) => { const [, x1, y1] = A[i], [, x2, y2] = A[j], l = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / l * 1.7, ny = (x2 - x1) / l * 1.7;
    (o === 2 ? [-1, 1] : [0]).forEach(k => w.append(ml(`M${(x1 + nx * k).toFixed(1)} ${(y1 + ny * k).toFixed(1)}L${(x2 + nx * k).toFixed(1)} ${(y2 + ny * k).toFixed(1)}`, '#c8d2ea', o === 2 ? 1.5 : 2.4))); });
  A.map((a, i) => [a, i]).sort((p, q) => (p[0][0] === 'H') - (q[0][0] === 'H')).forEach(([[e, ax, ay]]) => { const [c1, c2, r] = ATOM[e]; w.append(sv('circle', { cx: ax, cy: ay, r, style: `fill:${rgrad(R, [[0, c1], [1, c2]], 0.35, 0.3, 0.8)};stroke:rgba(8,14,34,.6);stroke-width:.5` })); });
  g.append(w); return w;
}
/* Hefezelle mit Tochterknospe, Zellkern, Vakuole und (bei Zellatmung) Mitochondrien */
function artYeast(g, cx, cy, s = 1) {
  const R = g.ownerSVGElement || g, w = sv('g', { transform: `translate(${cx} ${cy}) scale(${s})` });
  const cyt = rgrad(R, [[0, '#fff3d0'], [0.7, '#ecd9a0'], [1, '#c9b070']], 0.4, 0.35, 0.75);
  w.append(sv('ellipse', { cx: 44, cy: -26, rx: 17, ry: 14, transform: 'rotate(-30 44 -26)', style: `fill:${cyt};stroke:#8a6a30;stroke-width:2.6` }));
  w.append(sv('ellipse', { rx: 52, ry: 40, style: `fill:${cyt};stroke:#8a6a30;stroke-width:3` }), sv('ellipse', { rx: 49, ry: 37, style: 'fill:none;stroke:#d9b860;stroke-width:1' }));
  w.append(sv('circle', { cx: 46, cy: -27, r: 4, fill: '#a88ae0', opacity: 0.8 }));
  w.append(sv('ellipse', { cx: -14, cy: 8, rx: 19, ry: 15, style: `fill:${rgrad(R, [[0, '#cfe6ff'], [1, '#7aa6d8']])};stroke:#4a76a8;stroke-width:1` }));
  w.append(sv('circle', { cx: 16, cy: -8, r: 11, style: `fill:${rgrad(R, [[0, '#d9c8ff'], [1, '#8a6ad8']])};stroke:#5a3aa8;stroke-width:1` }), sv('circle', { cx: 18, cy: -10, r: 3.4, fill: '#4a2a90' }));
  const mito = sv('g'); [[-28, -18, -20], [24, 20, 15], [-2, 26, 0], [36, 0, 70]].forEach(([x, y, a]) => { mito.append(sv('ellipse', { cx: x, cy: y, rx: 8, ry: 4, transform: `rotate(${a} ${x} ${y})`, style: 'fill:#ff9a7a;stroke:#a8402a;stroke-width:.8' }), ml(`M${x - 5} ${y}q1.6 -3 3.2 0t3.2 0t3.2 0`, '#a8402a', 0.7, `transform-box:fill-box;transform-origin:center;transform:rotate(${a}deg)`)); });
  w.append(mito); for (let i = 0; i < 10; i++) w.append(sv('circle', { cx: -40 + (i * 37) % 80, cy: -28 + (i * 23) % 56, r: 1.6, fill: '#c9a24a', opacity: 0.7 }));
  g.append(w); return { w, mito };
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
/* Lunge von vorne (selbst gezeichnet): rechter Lungenflügel (im Bild links) mit drei Lappen, linker mit zwei Lappen und Herzbucht;
   Luftröhre mit 18 Knorpelspangen (16 bis 20 sind es), rechter Hauptbronchus steiler und kürzer als der linke, verzweigter Bronchialbaum bis zu den Lungenbläschen; der linke Flügel ist schmaler (Herz).
   Luftröhre oben bei y = −86, Gabelung bei 0,−6, Flügel etwa x ±60, y −46 … 94. o.gap rückt die Flügel auseinander (Platz für das Herz), o.noTrachea lässt Luftröhre und Hauptbronchien weg. */
function artLungs(g, cx, cy, s = 1, o = {}) {
  const R = g.ownerSVGElement || g, w = sv('g', { transform: `translate(${cx} ${cy}) scale(${s})` }), gap = o.gap || 0, lf = rgrad(R, [[0, '#ffd6de'], [0.55, '#f4a2b4'], [1, '#c2566f']], 0.42, 0.3, 0.85);
  const Lr = 'M-9 -42C-12 -50 -26 -48 -34 -36C-48 -18 -56 6 -59 34C-62 58 -62 78 -57 92C-44 84 -24 80 -8 86C-6 60 -6 10 -9 -42Z', Ll = 'M9 -42C12 -50 25 -48 32 -36C45 -18 52 6 55 34C58 58 58 80 54 94C44 87 34 84 27 88C23 80 31 71 29 59C27 46 12 42 9 30C7 6 7 -20 9 -42Z';
  const lobe = (d, dx, fis) => { const q = sv('g', { transform: `translate(${dx} 0)` }); shaped(q, d, lf, fis.map(f => ml(f, '#a8455e', 1, 'opacity:.7')), '#8a3450', 1.1); q.append(sv('path', { d, fill: grad(R, [[0, '#fff', 0.16], [0.4, '#fff', 0], [1, '#5a1228', 0.22]], 0.8, 1) })); w.append(q); return q; };
  const qr = lobe(Lr, -gap, ['M-57 30C-42 22 -24 22 -8 14', 'M-52 70C-38 56 -22 46 -8 42']), ql = lobe(Ll, gap, ['M54 46C40 33 24 22 9 13']);
  /* Bronchialbaum: jede Verzweigung etwas kürzer und dünner, an den Enden Lungenbläschen */
  const seg = [], tips = [], tree = (x, y, a, len, wd, d, k) => { const x2 = x + len * Math.cos(a), y2 = y + len * Math.sin(a); seg.push([x, y, x2, y2, wd]); if (d > 0) { const sp = 0.44 + 0.1 * Math.sin(k * 2.1); tree(x2, y2, a - sp, len * 0.74, wd * 0.7, d - 1, k * 2 + 1); tree(x2, y2, a + sp * 0.9, len * 0.74, wd * 0.7, d - 1, k * 2 + 2); } else tips.push([x2, y2]); };
  const draw = (q, d) => { const t = sv('g', { 'clip-path': clipOf(R, d) }), f = v => v.toFixed(1); seg.forEach(([x, y, x2, y2, wd]) => t.append(ml(`M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}`, '#a9a4c0', wd + 1.3))); seg.forEach(([x, y, x2, y2, wd]) => t.append(ml(`M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}`, '#f2f4fb', wd))); tips.forEach(([x, y]) => t.append(sv('circle', { cx: f(x), cy: f(y), r: 1.7, style: 'fill:#fff0f3;opacity:.8' }))); q.append(t); seg.length = 0; tips.length = 0; };
  const D = Math.PI / 180; tree(-14, 11, -124 * D, 20, 3.4, 3, 1); tree(-14, 11, 170 * D, 16, 3, 3, 2); tree(-14, 11, 114 * D, 22, 3.6, 3, 3); draw(qr, Lr);
  tree(19, 6, -60 * D, 17, 3.2, 3, 4); tree(19, 6, 30 * D, 13, 2.6, 3, 5); tree(19, 6, 72 * D, 25, 3.4, 3, 6); draw(ql, Ll);
  const br = (d, wd) => w.append(ml(d, '#a9a4c0', wd + 1.6), ml(d, '#f2f4fb', wd));
  if (o.noTrachea) { g.append(w); return w; }
  br(`M0 -6Q-7 2 ${-15 - gap} 11.6`, 5.6); br(`M0 -6Q10 -2 ${21 + gap} 6.6`, 4.8); br('M0 -86V-6', 7.4); for (let k = 0; k < 18; k++) w.append(ml(`M-3.6 ${(-83 + k * 4.3).toFixed(1)}q3.6 1.5 7.2 0`, '#b9c0da', 1.4));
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
  const lgF = prof(ns ? ns.lgF : [[0, 5.3], [0.1, 5.5], [0.3, 4.95], [0.43, 4.25], [0.5, 4.2], [0.58, 3.75], [0.76, 3.4], [1, 3.45]]),
    lgB = prof(ns ? ns.lgB : [[0, 5.9], [0.07, 6.25], [0.2, 5.6], [0.4, 4.55], [0.5, 4.1], [0.62, 4.75], [0.74, 4.5], [0.9, 3.75], [1, 3.7]]);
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
  /* Haar zum Pferdeschwanz gebunden: bedeckt den ganzen Hinterkopf bis zum Haaransatz im Nacken (Norbert, 12.12.2026: „Sie hat am Hinterkopf keine Haare“) */
  if (zopf) hd.append(P('M5.35 -5.9C4 -5.5 3.1 -4.6 2.7 -3.4C2.4 -2.5 2.4 -1.5 2.2 -0.6L1.3 -0.6C0.6 -1.4 -0.6 -1.5 -1.3 -0.7C-1.7 0.2 -1.8 1.4 -2.1 2.6C-2.2 3.5 -2.4 4.3 -2.8 5C-3.9 5.3 -5.1 4.8 -6 4C-7.4 2.6 -8 -0.1 -7.7 -2.4C-7.2 -6.2 -3.8 -8.5 0.6 -8.45C2.9 -8.4 4.9 -7.5 5.35 -5.9Z', hairC),
    P('M-2.8 5C-3.9 5.3 -5.1 4.8 -6 4C-6.8 3.2 -7.3 2 -7.6 0.8C-6.2 2.5 -4.3 3.4 -2.3 3.5C-2.4 4 -2.6 4.6 -2.8 5Z', hairD, { opacity: 0.5 }),
    P('M-6.4 -4.6C-4 -7.4 -0.2 -8 3.2 -7.2C0.2 -7 -3 -5.8 -5.2 -3.2Z', hairL, { opacity: 0.45 }), ln('M4.6 -6C1.6 -6.2 -2.6 -5 -6 -2.6M2.6 -3.6C0 -3.6 -3 -2.8 -5.6 -1M-2.3 1.2C-3.8 0.6 -5.2 -0.6 -6.2 -2.2M-2.6 3.6C-4.4 2.8 -5.9 1 -6.7 -1.6', hairD, 0.3, 0.7),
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
return { person, personSide, FK, artHand, rgrad, grad };
})();