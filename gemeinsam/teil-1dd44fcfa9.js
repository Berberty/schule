'use strict';/*teil*/

/* ---------- Halten und Treten (26.12.2026): Was eine Figur benutzt, hängt an ihrer Hand; Füße lassen sich frei setzen ----------
   GRIFF.vorn(p, sg, o)  Arm einer Figur von vorn (person, antik) mit geschlossener Hand; sg = -1 linker, 1 rechter Arm im Bild. Rückgabe H:
                         H.zu(x, y, w) legt die Hand auf den Punkt (Figurmaß: Höhe 100, Sohle 0, x = 0 Mitte); H.ding ist die Gruppe des Gegenstands (Ursprung = Mitte der Faust, um w Grad gedreht), H.ort = Punkt.
                         o.hinter: Gegenstand hinter den Kopf; o.ell: 1 / -1 erzwingt die Seite des Ellbogens; o.kurz: Arm zeigt zum Betrachter (kürzer gesehen).
   GRIFF.seite(p, fern)  Hand der Seitenfigur (personSide, antikSide) schließen; Rückgabe H: H.an(J, w) setzt H.ding in die Faust.
   GRIFF.greif(p, q, zF, zB)  nimmt die Haltung q ein und legt die nahe / ferne Faust auf die Punkte zF / zB.
   GRIFF.bein(p, J, nah, x, y, w, nackt) setzt einen Fuß frei (Knöchel bei x|y, w = Neigung der Sohle, + = Spitze nach unten).
   GRIFF.lauf(p, u, o)   Laufschritt einer Seitenfigur im Zyklus u; ein Zyklus trägt (vor − hint) / s Einheiten weit, dann rutscht kein Fuß. */
const GRIFF = (() => {
  const { dk, ik2, add, unit, bent, sides, prof, part, poly, f, pt, line } = BIO.FK, AW = { mann: 1, frau: .88, kind: .96 };
  const P = (d, fill) => sv('path', { d, fill });
  /* Faust: Handgelenk bei 0|0, Finger nach +y um den Gegenstand gebeugt (vier Knöchel im Umriss), Daumen darüber mit schmalem Schatten; keine Linien */
  const faust = sk => { const g = sv('g', { transform: 'scale(.93)' }); g.append(P('M-1.75 -.7C-1.95 .5 -2.7 1.3 -3 2.5C-3.3 3.4 -3.35 4.4 -3.15 5.2C-3.1 6.3 -1.9 6.6 -1.55 5.9C-1.6 7.1 -.1 7.4 .1 6.35C.2 7.5 1.75 7.4 1.75 6.2C2.1 7 3.35 6.7 3.3 5.4C3.45 4.2 3.2 3 2.7 2C2.2 1 1.85 .4 1.75 -.7Z', sk),
    P('M2.6 1C4 1.9 4.6 3.2 4 4.5C3.1 5.7 1.1 5.8 -.2 5.2C-1 4.6 -.8 3.6 .3 3.3Z', dk(sk, .84)), P('M2.2 .7C3.7 1.4 4.3 2.7 3.9 3.9C3.2 5 1.2 5.1 .1 4.6C-.5 4.2 -.3 3.4 .5 3.3C1.4 3.3 1.7 2.9 1.5 2.1Z', sk)); return g; };
  const vorn = (p, sg, o = {}) => {
    const G = p.firstChild, caps = [...G.children].filter(e => e.tagName === 'circle' && +e.getAttribute('r') > 2.5), cap = caps[sg < 0 ? 0 : 1], lang = cap.previousSibling.previousSibling.tagName === 'path', c = cap.getAttribute('fill');
    let sk = '#e8b994', e = cap; for (let i = 0; i < (lang ? 5 : 4); i++) { e = e.previousSibling; if (e.tagName === 'circle') sk = e.getAttribute('fill'); e.style.visibility = 'hidden'; }
    if (!lang) { cap.nextSibling.style.visibility = 'hidden'; cap.nextSibling.nextSibling.style.visibility = 'hidden'; }
    const aw = AW[p.bau] || 1, kz = o.kurz || 1, S = [+cap.getAttribute('cx'), +cap.getAttribute('cy')], q = K => prof(K.map(([t, w]) => [t, w * aw])), kap = +cap.getAttribute('r');
    const O = q([[0, 3.15], [.15, 3.3], [.35, 3], [.52, 2.55], [.62, 2.7], [.85, 1.95], [1, 1.62]]), I = q([[0, 3], [.3, 2.85], [.52, 2.45], [.63, 2.6], [.86, 1.9], [1, 1.6]]), SL = q([[0, kap / aw], [.2, kap / aw], [1, 3.25]]);
    const arm = sv('g'), hand = sv('g'), ding = sv('g', { class: 'prop' }), ar = part(lang ? c : sk, 2), sl = part(c), cp = sv('circle', { r: f(kap), fill: c, cx: f(S[0]), cy: f(S[1]) }), fa = faust(sk), cf = P('', 'rgba(6,10,36,.17)');
    arm.append(ar, cp); if (!lang) arm.append(sl); else arm.append(cf); hand.append(fa); const K = p.kopf || null;
    if (o.hinter) { K ? K.before(ding, arm) : G.append(ding, arm); G.append(hand); } else { K ? K.before(arm) : G.append(arm); G.append(ding, hand); }
    const H = { arm, hand, ding, ort: [0, 0], zu(x, y, w = 0) {
      const l1 = 16.2 * kz, l2 = 14.2 * kz, Z = [x, y], A = ik2(S, Z, l1, l2 + 4, 1), B = ik2(S, Z, l1, l2 + 4, -1), g = E => E[1] + .6 * sg * E[0], E = o.ell ? (o.ell > 0 ? A : B) : g(A) >= g(B) ? A : B, u = unit(E, Z), W = add(E, u, l2), Q = add(W, u, 4);
      const wd = fn => lang ? t => fn(t) + .42 : fn, [C, T] = bent(S, E, W, 6), [R, L] = sides(C, T, wd(sg > 0 ? O : I), wd(sg > 0 ? I : O), false), fl = R[15][0] + R[15][1] < L[15][0] + L[15][1]; ar.set(fl ? R : L, fl ? L : R, [0, 15, 30], C); if (lang) cf.setAttribute('d', poly([L[28], L[30], R[30], R[28]]));
      if (!lang) { const us = unit(S, E), [C2, T2] = line(S, add(S, us, Math.min(8.2, l1 * .52)), 6), [R2, L2] = sides(C2, T2, SL, SL, false); sl.set(L2, R2); }
      fa.setAttribute('transform', `matrix(${f(sg * u[1])} ${f(-sg * u[0])} ${f(u[0])} ${f(u[1])} ${pt(W)})`); ding.setAttribute('transform', `translate(${pt(Q)}) rotate(${f(w)})`); H.ort = Q; H.E = E; H.W = W; return Q; } };
    return H; };
  const seite = (p, fern) => {
    const L = fern ? p.gBack : p.gArm, h = [...L.children].find(e => e.rel), sk = h.rel.firstChild.getAttribute('fill'), ding = sv('g', { class: 'prop' }), sch = h.getAttribute('class') === 'fk-hand' && typeof HAND !== 'undefined' && h.querySelector('path');   /* Scherenschnitt: dort die freigegebene geschlossene Hand */
    if (sch) h.rel.innerHTML = HAND.svg({ x: 0, y: -.8, winkel: 90, laenge: +p.getAttribute('data-pp-hand') || 12.2, farbe: sch.getAttribute('fill'), zu: true }); else h.rel.replaceChildren(faust(sk)); h.before(ding);
    const H = { ding, hand: h, an(J, w = 0) { const W = fern ? J.WB : J.WF, E = ik2(J.S, W, 16.5, 14.5, 1), u = unit(E, W), Q = add(W, u, 4); ding.setAttribute('transform', `translate(${pt(Q)}) rotate(${f(w)})`); H.ort = Q; H.u = u; return Q; } };
    return H; };
  /* beide Fäuste einer Seitenfigur auf Punkte legen (Figurmaß); q = übrige Haltung */
  const greif = (p, q, zF, zB) => { const J = p.pose(q), w = Z => { const E = ik2(J.S, Z, 16.5, 18.5, 1), u = unit(E, Z), d = Math.min(35, Math.hypot(Z[0] - J.S[0], Z[1] - J.S[1])); return d < 35 ? add(Z, u, -4) : add(J.S, unit(J.S, Z), 30.9); }; return p.pose(Object.assign({}, q, zF && { wristF: w(zF) }, zB && { wristB: w(zB) })); };
  const BF = { kind: [[[0, 5.3], [.03, 5.3], [.1, 5.45], [.3, 4.9], [.43, 4.2], [.5, 4.15], [.58, 3.7], [.76, 3.35], [1, 3.4]], [[0, 5.3], [.05, 5.42], [.11, 5.46], [.2, 5.3], [.4, 4.5], [.5, 4.05], [.62, 4.7], [.74, 4.45], [.9, 3.7], [1, 3.65]]],
    mann: [[[0, 5.3], [.03, 5.3], [.11, 5.3], [.3, 4.7], [.43, 4], [.5, 3.9], [.58, 3.5], [.76, 3.15], [1, 3.15]], [[0, 5.3], [.05, 5.36], [.11, 5.36], [.2, 5.1], [.4, 4.2], [.5, 3.75], [.62, 4.3], [.74, 4.05], [.9, 3.4], [1, 3.35]]],
    frau: [[[0, 5.2], [.03, 5.2], [.11, 5.15], [.3, 4.5], [.43, 3.75], [.5, 3.65], [.58, 3.3], [.76, 2.95], [1, 2.95]], [[0, 5.2], [.05, 5.32], [.11, 5.36], [.2, 5.1], [.4, 4.05], [.5, 3.55], [.62, 4.05], [.74, 3.8], [.9, 3.2], [1, 3.15]]] },
    BN = { mann: [[[0, 5.3], [.03, 5.3], [.1, 5], [.3, 4.2], [.44, 3.4], [.5, 3.3], [.6, 2.9], [.8, 2.5], [.94, 2.2], [1, 2.1]], [[0, 5.3], [.05, 5.32], [.11, 5.22], [.2, 4.85], [.4, 3.75], [.5, 3.35], [.6, 4], [.7, 3.85], [.84, 2.55], [.95, 1.9], [1, 1.9]]],
      frau: [[[0, 5.2], [.03, 5.2], [.1, 4.9], [.3, 4.05], [.44, 3.25], [.5, 3.15], [.6, 2.75], [.8, 2.35], [.94, 2.05], [1, 2]], [[0, 5.2], [.05, 5.26], [.11, 5.2], [.2, 4.8], [.4, 3.6], [.5, 3.2], [.6, 3.8], [.7, 3.65], [.84, 2.45], [.95, 1.85], [1, 1.85]]],
      kind: [[[0, 5.3], [.03, 5.3], [.1, 5.1], [.3, 4.4], [.44, 3.6], [.5, 3.5], [.6, 3.05], [.8, 2.65], [.94, 2.35], [1, 2.25]], [[0, 5.3], [.05, 5.36], [.11, 5.3], [.2, 5.02], [.4, 4], [.5, 3.55], [.6, 4.25], [.7, 4.1], [.84, 2.7], [.95, 2], [1, 2]]] };
  const bein = (p, J, nah, x, y, w = 0, nackt) => {
    const L = nah ? p.gLegs : p.gBack, T = [...L.children].filter(e => e.set), lg = T[T.length - 1], sh = lg.previousSibling, M = p.masse || { os: 23, us: 22.6 }, b = (nackt ? BN : BF)[p.bau] || (nackt ? BN : BF).kind, A = [x, y];
    const K = ik2(J.H, A, M.os, M.us, -1), A2 = add(A, unit(K, A), 1.7), [C, Tt] = bent(J.H, K, A2, 6.5), [F, B] = sides(C, Tt, prof(b[0]), prof(b[1]), false); lg.set(F, B, [0, 15, 30], C); const ff = sh.firstChild;
    if ((sh.getAttribute('class') || '').startsWith('fk-fuss') && typeof FUSS !== 'undefined' && ff.tagName === 'g' && ff.children.length === 5) {   /* Scherenschnitt: freigegebener Fuß, Zehen bleiben beim Abrollen flach am Boden */
      const u = unit(K, A), F = add(A, u, 2.18 / Math.max(.75, Math.abs(u[1]))), r = Math.PI / 180, frei = -F[1] - (3.32 * Math.cos(w * r) + (w > 0 ? 6.7 : -4.2) * Math.sin(w * r)), ze = w > 0 ? -w * Math.max(0, Math.min(1, 1 - frei / 5)) : 0;
      sh.setAttribute('transform', `translate(${pt(F)})`); ff.setAttribute('transform', `scale(${(15 / FUSS.L).toFixed(4)}) rotate(${f(w)})`); FUSS.pfade(!nah, ze * r, Math.atan2(K[1] - F[1], K[0] - F[0]) - w * r).forEach((d, i) => ff.children[i].setAttribute('d', d)); }
    else sh.setAttribute('transform', `translate(${f(x)} ${f(y + 5.5)}) rotate(${f(w)} 0 -5.5)`); return K; };
  /* Schrittfolge eines Fußes, u = Zyklus (0 = Aufsetzen der Ferse), Rückgabe [x, y, w] für bein(): am Boden läuft der Fuß gleichmäßig nach hinten (kein Rutschen, wenn ein Zyklus (vor − hint) / s Einheiten weit trägt),
     rollt über den Ballen ab und schwingt mit gebeugtem Knie nach vorn. o.s = Anteil am Boden, o.vor / o.hint = Reichweite, o.hoch = wie hoch die Ferse schwingt, o.ballen = Abstand Knöchel–Ballen (Schuh 9,5; Scherenschnitt-Fuß 7) */
  const bodenH = bl => w => { const r = w * Math.PI / 180; return -(5.5 * Math.cos(r) + (w > 0 ? bl * Math.sin(r) : -4.5 * Math.sin(r))); };
  const schritt = (u, o) => { const boden = bodenH(o.ballen || 9.5); u = ((u % 1) + 1) % 1; const { s = .4, vor = 14, hint = -16, hoch = 18 } = o, wT = 36, wA = -13;
    if (u < s) { const k = u / s, w = k < .2 ? wA * (1 - k / .2) : k > .55 ? wT * ((k - .55) / .45) ** 1.5 : 0; return [vor + (hint - vor) * k, boden(w), w]; }
    const v = (u - s) / (1 - s), T = [0, .28, .55, .8, 1], L = vor - hint, P = [[hint, boden(wT), wT], [hint - .03 * L, -9 - .72 * hoch, wT + 1.6 * hoch], [hint + .5 * L, -6.5 - hoch, 26], [vor + .5, -8 - .42 * hoch, -4], [vor, boden(wA), wA]];
    let i = 0; while (i < 3 && v > T[i + 1]) i++; const h = T[i + 1] - T[i], q = (v - T[i]) / h, q2 = q * q, q3 = q2 * q, m = (j, d) => j === 0 ? (d === 0 ? -L * .6 : 0) : j === 4 ? (d === 0 ? -L * .3 : 0) : (P[j + 1][d] - P[j - 1][d]) / (T[j + 1] - T[j - 1]);
    const R = [0, 1, 2].map(d => (2 * q3 - 3 * q2 + 1) * P[i][d] + (q3 - 2 * q2 + q) * h * m(i, d) + (3 * q2 - 2 * q3) * P[i + 1][d] + (q3 - q2) * h * m(i + 1, d)); R[1] = Math.min(R[1], boden(R[2])); return R; };
  /* laufende Seitenfigur: u = Zyklus, o wie bei schritt, dazu weite (0 … 1: vom Stehen bis zum vollen Schritt), hip, sp, neck, head, federn, arme (0 = feste Haltung o.wristF / o.wristB), nackt */
  const lauf = (p, u, o = {}) => { const boden = bodenH(o.ballen || 9.5), a = o.weite == null ? 1 : o.weite, e = Object.assign({ s: .4, vor: 14, hint: -16, hoch: 18 }, o), x = Object.assign({}, e, { vor: e.vor * a, hint: e.hint * a, hoch: e.hoch * a }), fu = z => { const R = schritt(z, x); if (a < 1) { R[2] *= a; R[1] = Math.min(-5.5 + (R[1] + 5.5) * a, boden(R[2])); } return R; }, F = fu(u), B = fu(u + .5), sp = o.sp || [6, 6, 8], fd = o.federn == null ? 1.6 : o.federn;
    const hy = (o.hip == null ? -49.6 : o.hip) * a - 51 * (1 - a) - fd * a * Math.cos(4 * Math.PI * (u - e.s - .04)), q = { hip: [0, hy], sp: [-2 + (sp[0] + 2) * a, -3 + (sp[1] + 3) * a, 5 + (sp[2] - 5) * a], neck: o.neck == null ? 6 : o.neck, head: o.head || 0, ankleF: [F[0], F[1]], ankleB: [B[0], B[1]] };
    const S = p.pose(q).S, arm = f => { const k = .5 - f / (e.vor - e.hint) / (a || 1) * a, v = [-9 + 24 * k, 17 - 8 * k + 13 * k * (1 - k)]; return [S[0] + 2 + (v[0] - 2) * a, S[1] + 30 + (v[1] - 30) * a]; }, mi = (e.vor + e.hint) / 2 * a;
    if (o.arme !== 0) { q.wristF = arm(F[0] - mi); q.wristB = arm(B[0] - mi); } if (o.wristF) q.wristF = [S[0] + o.wristF[0], S[1] + o.wristF[1]]; if (o.wristB) q.wristB = [S[0] + o.wristB[0], S[1] + o.wristB[1]];
    const J = p.pose(q); bein(p, J, 1, F[0], F[1], F[2], o.nackt); bein(p, J, 0, B[0], B[1], B[2], o.nackt); return J; };
  return { vorn, seite, greif, bein, faust, schritt, lauf };
})();
/* ===================== Papierschichten (Norbert, 22.12.2026) =====================
   Alle Szenen wie aus farbigem Papier geschnitten: flache Farben statt Verläufe, Lagen mit weichem Schatten, feine Papierfaser,
   Menschen als Silhouetten (jede Figur hat ihre Papierfarbe), Hintergründe aus gewellten Lagen, die sich leicht gegeneinander verschieben.
   Wird nach en-art.js, bio-figur.js, figuren-en.js, antike.js (und ob.js) geladen und ersetzt dort nur die Zeichenweise; die Szenen bleiben. */
const PAP = {
  /* Papierfarbe je Figur; hell = Fassung für Nacht und dunkle Gründe */
  col: { tom: '#23467a', emma: '#a83252', ben: '#1f5a48', lisa: '#5c3d86', amy: '#a04c18', maya: '#7c1f55', sam: '#6b4320', gran: '#54406e', grandpa: '#3f4a34', mrs: '#14585c', mr: '#222a4c' },
  hell: { tom: '#9cc0ee', emma: '#f3a3b6', ben: '#9fd8bd', lisa: '#cdb6ee', amy: '#f5bd86', maya: '#eba4cb', sam: '#dcb88c', gran: '#cfc0e4', grandpa: '#c6d0b4', mrs: '#9ad4d4', mr: '#b4bfe4' },
  wer(s, who) { const T = s && s._nacht ? PAP.hell : PAP.col; return T[who] || (s && s._nacht ? '#d8d0c4' : '#3a2f4a'); },
  hex(c) { if (typeof c !== 'string') return null; if (/^#[0-9a-f]{3}$/i.test(c)) c = '#' + [...c.slice(1)].map(x => x + x).join(''); return /^#[0-9a-f]{6}$/i.test(c) ? c.toLowerCase() : null; },
  /* Bildschirmfarbe → Papierfarbe: etwas gedeckter, eine Spur warm */
  map(c) { const M = PAP._m || (PAP._m = {}); if (M[c]) return M[c]; const h = PAP.hex(c); if (!h) return c;
    let [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const l = .3 * r + .59 * g + .11 * b, q = .8; [r, g, b] = [r, g, b].map(v => l + (v - l) * q);
    const w = [246, 232, 206], u = .07; [r, g, b] = [r, g, b].map((v, i) => Math.round(Math.max(0, Math.min(255, v + (w[i] - v) * u)))); return M[c] = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join(''); },
  /* gewellte Oberkante; reicht seitlich über das Bild hinaus (die Lagen wandern) */
  welle(y, amp, ph, H, W = 420, f = .021) { let d = `M-20 ${H + 20}V${y.toFixed(1)}`; for (let x = -20; x <= W + 20; x += 10) d += `L${x} ${(y + amp * Math.sin(x * f + ph) + amp * .5 * Math.sin(x * f * 2.3 + ph * 1.7)).toFixed(1)}`; return d + `V${H + 20}Z`; },
  /* Lage mit weichem Rand­schatten (drei breite, zarte Striche statt Filter) */
  lage(p, d, fill, o = {}) { const g = sv('g'); [[8, .05], [5, .06], [2.4, .09]].forEach(([w, a]) => g.append(sv('path', { d, fill: 'none', stroke: '#1a1020', 'stroke-width': w, 'stroke-opacity': a * (o.a || 1), 'stroke-linejoin': 'round' }))); g.append(sv('path', { d, fill })); g.dataset.t = o.t || 0; p.append(g); return g; },
  faser() { if (PAP._f) return PAP._f; const c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d'); if (!x) return ''; const im = x.createImageData(160, 160); let sd = 7; const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 25600; i++) { const v = r(), k = i * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = v > .5 ? 255 : 30; im.data[k + 3] = 19 * Math.abs(v - .5) * 2; } x.putImageData(im, 0, 0);
    for (let i = 0; i < 60; i++) { x.strokeStyle = i % 2 ? 'rgba(255,250,235,.13)' : 'rgba(40,25,30,.09)'; x.lineWidth = .7; const a = r() * 160, b = r() * 160; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + r() * 14 - 7, b + r() * 14 - 7, a + r() * 22 - 11, b + r() * 22 - 11); x.stroke(); }
    return PAP._f = c.toDataURL(); },
  /* nach dem Aufbau einer Szene: Papierfarben, Glanzlichter weg, Schatten unter die Dinge, Faser darüber */
  fertig(s, g, W, H) {
    if (s._pap) return; s._pap = 1;
    const id = EA.uid('ps'); EA.defs(s, sv('filter', { id, x: '-20%', y: '-20%', width: '140%', height: '150%' }, sv('feDropShadow', { dx: 0, dy: 1.6, stdDeviation: 1.7, 'flood-color': '#140a18', 'flood-opacity': .42 })));
    s.querySelectorAll('path,rect,circle,ellipse,polygon,line').forEach(e => { if (e.closest('defs,clipPath,.pfig,[data-t],.nopap')) return;
      const f = e.getAttribute('fill'), fo = +(e.getAttribute('fill-opacity') || 1), so = +(e.getAttribute('stroke-opacity') || 1), st = e.getAttribute('stroke');
      if (f && /^#(fff|ffffff|06091a)$/i.test(f) && fo <= .35 && !st && !e.closest('.gl')) { e.setAttribute('fill-opacity', 0); return; }
      if (f && PAP.hex(f)) e.setAttribute('fill', PAP.map(f)); if (st && PAP.hex(st)) e.setAttribute('stroke', PAP.map(st)); });
    PAP.himmelLauf(s, g, W, H);
    let n = 0; const Q = [...g.children, ...[...s.children].filter(e => e !== g && e.tagName !== 'defs')];
    for (const e of Q) { if (n > 34) break; if (e.dataset.t != null || e.dataset.bg != null || e.classList.contains('bod') || e.hasAttribute('filter') || /^(text|defs|clipPath|image|style)$/.test(e.tagName) || (e.getAttribute('fill') === 'none')) continue;
      if (+(e.getAttribute('fill-opacity') || 1) < .6 || +(e.getAttribute('opacity') || 1) < .3) continue;
      let b; try { b = e.getBBox(); } catch (x) { continue; } if (b.width * b.height > W * H * .55 ) continue; if (Math.min(b.width, b.height) < 9 && (b.width || b.height || e.tagName !== 'g')) continue;
      e.setAttribute('filter', `url(#${id})`); n++; }
    const F = PAP.faser(); if (F) { const pid = EA.uid('pf'); EA.defs(s, sv('pattern', { id: pid, width: 110, height: 110, patternUnits: 'userSpaceOnUse' }, sv('image', { href: F, width: 110, height: 110 }))); s.append(sv('rect', { class: 'faser', width: W, height: H, rx: 14, fill: `url(#${pid})`, style: 'pointer-events:none' })); }
  },
  /* Himmel mit laufendem Verlauf (Sonnenlauf, Regen → Morgen): fünf Papierlagen folgen den beiden Verlaufsfarben */
  himmelLauf(s, g, W, H) { for (const r of [...g.querySelectorAll('rect')]) { const m = /^url\(#(.+)\)$/.exec(r.getAttribute('fill') || ''); if (!m || +r.getAttribute('width') < W * .9 || r.closest('[data-bg]')) continue; const lg = document.getElementById(m[1]) || s.querySelector('#' + m[1]); if (!lg || lg.tagName !== 'linearGradient') continue; const st = [...lg.children]; if (st.length !== 2 || st.some(q => q.getAttribute('stop-opacity') != null)) continue;
      const h = +r.getAttribute('height') || H, y0 = +(r.getAttribute('y') || 0), G = sv('g'), n = 5, P = []; G.dataset.bg = 1; const cid = EA.uid('hc'); EA.defs(s, sv('clipPath', { id: cid }, sv('rect', { x: 0, y: y0, width: W, height: h }))); G.setAttribute('clip-path', `url(#${cid})`); const b0 = sv('rect', { x: 0, y: y0, width: W, height: h }); G.append(b0); P.push(b0);
      for (let i = 1; i < n; i++) P.push(PAP.lage(G, PAP.welle(y0 + h * i / n * .95, 3.4, i * 1.9, y0 + h, W), '#fff', { t: .08 * i, a: .7 }).lastChild);
      const farbe = () => { const a = st[0].getAttribute('stop-color'), b = st[1].getAttribute('stop-color'); if (a && b) P.forEach((p, i) => p.setAttribute('fill', EA.mix(a, b, i / (n - 1)))); }; farbe(); r.replaceWith(G); new MutationObserver(farbe).observe(lg, { attributes: true, subtree: true, attributeFilter: ['stop-color'] }); } },
  dunkel(c) { const h = PAP.hex(c); if (!h) return false; const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return .3 * r + .59 * g + .11 * b < 95; }
};