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
  const { dk, ik2, add, unit, bent, sides, prof, part, poly, f, pt, line } = FIG.FK, AW = { mann: 1, frau: .88, kind: .96 };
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