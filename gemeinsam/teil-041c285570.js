'use strict';/*teil*/

function advSigns(ctx) {
  const s = board(ctx, 420, 134, 'Zeichen für Zeit, Ort, Art und Weise, Grund');
  [[54, 'tempus', 'Zeit'], [158, 'locus', 'Ort'], [262, 'modus', 'Art und Weise'], [366, 'causa', 'Grund']].forEach(([x, a, b], i) => {
    if (i === 0) clockFace0(s, x, 42, 24);
    if (i === 1) s.append(sv('path', { class: 'fill-r', d: `M${x} 70c0 0 -18 -20 -18 -34a18 18 0 0 1 36 0c0 14 -18 34 -18 34z` }), sv('circle', { class: 'fill-w', cx: x, cy: 36, r: 6 }));
    if (i === 2) s.append(sv('path', { class: 'bk g', d: `M${x - 30} 44q7.5 -16 15 0t15 0t15 0t15 0`, 'stroke-width': 4 }));
    if (i === 3) s.append(sv('circle', { class: 'fill-y', cx: x, cy: 36, r: 16 }), sv('rect', { class: 'fill-w', x: x - 7, y: 52, width: 14, height: 12, rx: 2 }));
    tx(s, x, 98, a, 'y'); tx(s, x, 120, b, 'dim sm');
  });
  return s;
}

/* Wechselndes Bild für Startseiten: ein Satz, darunter Name und Erklärung */
function cycleBoard(s, it) {
  const g = sv('g', { class: 'swap' }); s.append(g);
  const t = tile(g, 20, 30, 380, 54, it[0], it[3]); t.setAttribute('style', `font-size:${it[0].length > 30 ? 16 : 19}px`);
  tx(g, 210, 116, it[1], it[3] + ' big'); tx(g, 210, 142, it[2], 'dim');
  return g;
}
function cycleHero(host, items, cap, label) {
  const s = sv('svg', { viewBox: '0 0 420 160', class: 'board fd', role: 'img', 'aria-label': label }); host.append(s);
  let k = 0, g = cycleBoard(s, items[0]);
  host.append(el('div', { class: 'sc-cap', text: cap }));
  if (REDUCED) return;
  const o = { t: 0, tick(dt) { this.t += dt; if (this.t > 2.8) { this.t = 0; k = (k + 1) % items.length; g.remove(); g = cycleBoard(s, items[k]); } } }; cur.objs.push(o); TICK.add(o);
}
/* Kachel als verschiebbare Gruppe */
function kachel(s, t, c, o = {}) { const w = o.w || t.length * 8.4 + 22, g = sv('g'); g.append(sv('rect', { class: c === 'n' ? 'tile' : 'fill-' + c, x: 0, y: 0, width: w, height: 40, rx: 8 })); g.append(sv('text', { class: 't ' + (c === 'n' ? '' : 'ink'), x: w / 2, y: 25, 'text-anchor': 'middle', text: t })); s.append(g); g.w = w; g.zu = (x, y, a = 1) => { g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); g.setAttribute('opacity', a.toFixed(2)); }; return g; }
const zw = (t, a, b) => ease(Math.max(0, Math.min(1, (t - a) / (b - a))));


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

function clipOf(root, d) { root = root.ownerSVGElement || root; const id = (root.id0 || 'b') + 'c' + (GRN++), c = sv('clipPath', { id }); c.append(sv('path', { d })); defsOf(root).append(c); return `url(#${id})`; }
/* Form mit Verlauf, Zeichnungen und Schattierung, die nicht über den Rand ragen */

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
    G.setAttribute('class', 'fk-hand'); G.rel.setAttribute('class', 'fk-rel'); G.open.setAttribute('class', 'fk-open');   /* Marken für die Papierschicht (Scherenschnitt-Hände) */
    G.append(G.rel, G.open); return G; };
  return { dk, DEG, dir, add, f, pt, unit, prof, poly, sides, line, bent, band, GST, sa, part, mixc, ik2, handG };
})();