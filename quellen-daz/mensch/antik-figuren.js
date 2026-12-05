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
    shoe: o.schuh || '#8a5a2e', sole: '#4a2a14', armL: o.armL, armR: o.armR, tilt: o.tilt, feet: o.feet });
  const G = g.firstChild, P = (fill, d, a = {}) => sv('path', Object.assign({ d, fill }, a));
  /* Sandalen: die weißen Socken des Baukastens werden zu Haut, darüber zwei Riemen */
  G.querySelectorAll('path').forEach(p => { if (p.getAttribute('fill') === '#eef1f8') p.setAttribute('fill', sk); });
  const riemen = sv('g', { class: 'riemen' });
  [-1, 1].forEach(s => riemen.append(sv('path', { d: `M${s * 4.9 - 2.1} -10.2L${s * 4.9 + 2.1} -8.6M${s * 4.9 - 2.1} -7.2L${s * 4.9 + 2.1} -6`, stroke: o.schuh || '#8a5a2e', 'stroke-width': .9, 'stroke-linecap': 'round', fill: 'none' })));
  G.append(riemen);
  /* Umhang hinter dem Körper */
  if (o.umhang) {
    G.prepend(P(o.umhang, 'M-9 -82C-13 -70 -15.5 -48 -16.8 -24C-12 -21.6 -6 -21 0 -21C6 -21 12 -21.6 16.8 -24C15.5 -48 13 -70 9 -82Z'),
      P('rgba(6,10,36,.22)', 'M9 -82C13 -70 15.5 -48 16.8 -24C14.6 -23 12.4 -22.4 10.4 -22C11.4 -44 11 -66 7 -82Z'));
  }
  /* Gürtel und Saumborte */
  G.append(P(o.guertel || gold, 'M-10.3 -54.6C-4 -53.4 4 -53.4 10.3 -54.6L10.4 -51.6C4 -50.4 -4 -50.4 -10.4 -51.6Z'),
    P('rgba(6,10,36,.18)', 'M-10.4 -51.6C-4 -50.4 4 -50.4 10.4 -51.6L10.4 -51C4 -49.8 -4 -49.8 -10.4 -51Z'));
  G.append(P(o.borte || gold, 'M-12.4 -36.8C-4 -35.6 4 -35.6 12.4 -36.8L12.6 -34.6C4 -33.4 -4 -33.4 -12.6 -34.6Z', { opacity: .9 }));
  if (o.umhang) G.append(sv('circle', { cx: -7.4, cy: -80.2, r: 1.5, fill: gold }), sv('circle', { cx: -7.7, cy: -80.5, r: .5, fill: '#fff6d0' }));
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
  const g = personSide(kleid, { pants: sk, beine: 'nackt', shoe: o.schuh || '#8a5a2e', hair: o.hair, hairC: o.hairC, skin: sk });
  const P = (fill, d = '', a = {}) => sv('path', Object.assign({ d, fill }, a)), f = v => v.toFixed(2);
  const rock = P(o.rock || kleid), rockS = P('rgba(6,10,36,.16)'), borte = P(o.borte || gold, '', { opacity: .9 }), guertel = P(o.guertel || gold);
  g.gLegs.append(rock, rockS, borte, guertel);
  const umh = o.umhang ? P(o.umhang) : null, umhS = o.umhang ? P('rgba(6,10,36,.2)') : null; if (umh) g.gBack.prepend(umh, umhS);
  /* Sandalen statt Turnschuh: Fuß in Hautfarbe, Ledersohle, zwei Riemen */
  [g.gBack, g.gLegs].forEach((L, i) => [...L.children].forEach(e => { if (e.tagName === 'g' && (e.firstChild?.getAttribute('d') || '').startsWith('M-4.5 -1.5C-5.1 -3.6')) {
    const fs = i === 0 ? FK.dk(sk, .84) : sk, ri = o.schuh || '#8a5a2e'; e.replaceChildren(P(fs, 'M-4.2 -1.6C-4.6 -3.4 -4.4 -5.6 -3.6 -7.4C-2.6 -8 -1.6 -7.8 -1.2 -7C0 -5 3.4 -3.8 7 -3.4C9.2 -3.2 10.6 -2.6 10.8 -1.6Z'),
      P('#5a3418', 'M-4.6 -1.7H11.2V-.3H-4.6Z'), sv('path', { d: 'M-1.4 -6.8L.8 -3.4M3.6 -4.2L4.6 -2.8M-3.9 -5.4L-1.2 -6.4', stroke: ri, 'stroke-width': .8, 'stroke-linecap': 'round', fill: 'none' })); } }));
  const head = g.gHead.firstChild;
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
    const J = pose0(p), H = J.H, KF = J.KF, KB = ik2(H, [p.ankleB ?? 1.3, -5.5], 23, 22.6, -1);
    const d = Math.hypot(J.L[0] - H[0], J.L[1] - H[1]), up = [(J.L[0] - H[0]) / d, (J.L[1] - H[1]) / d], fw = [-up[1], up[0]].map(v => -v);
    const at = (Q, s, b) => [Q[0] + fw[0] * s + up[0] * b, Q[1] + fw[1] * s + up[1] * b];
    const tF = at(H, 6.1, 3.6), tB = at(H, -6.9, 3.6), mF = (k, s) => { const Q = [H[0] + (KF[0] - H[0]) * k, H[1] + (KF[1] - H[1]) * k]; return at(Q, s, 0); }, mB = (k, s) => { const Q = [H[0] + (KB[0] - H[0]) * k, H[1] + (KB[1] - H[1]) * k]; return at(Q, s, 0); };
    const hF = mF(.8, 7.6), hB = mB(.8, -8.8), cF = at(H, 8, -8), cB = at(H, -9.4, -8), pp = q => f(q[0]) + ' ' + f(q[1]);
    rock.setAttribute('d', `M${pp(tB)}L${pp(tF)}Q${pp(cF)} ${pp(hF)}Q${pp([(hF[0] + hB[0]) / 2, (hF[1] + hB[1]) / 2 + 1.2])} ${pp(hB)}Q${pp(cB)} ${pp(tB)}Z`);
    rockS.setAttribute('d', `M${pp(tB)}L${pp(at(H, -2, 3.6))}Q${pp(at(H, -3.4, -6))} ${pp(mB(.8, -2.4))}L${pp(hB)}Q${pp(cB)} ${pp(tB)}Z`);
    const bF = mF(.72, 7.4), bB = mB(.72, -8.6); borte.setAttribute('d', `M${pp(bB)}L${pp(bF)}L${pp(hF)}Q${pp([(hF[0] + hB[0]) / 2, (hF[1] + hB[1]) / 2 + 1.2])} ${pp(hB)}Z`);
    const g1 = at(H, 5.9, 4.6), g2 = at(H, -6.7, 4.6), g3 = at(H, -6.7, 7.4), g4 = at(H, 5.9, 7.4); guertel.setAttribute('d', `M${pp(g1)}L${pp(g2)}L${pp(g3)}L${pp(g4)}Z`);
    if (umh) { const w = o.wehen || 0, S = J.S, A = [S[0] - 3, S[1] - 1], B2 = [H[0] - 9 - w * 14, -24 - w * 10], C2 = [H[0] - 2 - w * 8, -22 - w * 6];
      umh.setAttribute('d', `M${pp(A)}Q${pp([S[0] - 10 - w * 6, S[1] + 14])} ${pp(B2)}L${pp(C2)}Q${pp([S[0] - 2, S[1] + 22])} ${pp([S[0] + 2, S[1] + 1])}Z`);
      umhS.setAttribute('d', `M${pp(A)}Q${pp([S[0] - 10 - w * 6, S[1] + 14])} ${pp(B2)}L${pp([B2[0] + 3, B2[1] + .6])}Q${pp([S[0] - 6, S[1] + 14])} ${pp([S[0] - 1, S[1]])}Z`); }
    return J;
  };
  g.pose({}); return g;
}
