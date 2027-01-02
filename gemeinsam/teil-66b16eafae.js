'use strict';/*teil*/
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
  /* o.beine 'nackt': unbekleidetes Bein (Tunika, kurze Hose): Oberschenkel, Knie, kräftige Wade hinten, schlanker Knöchel */
  const nackt = o.beine === 'nackt';
  const lgF = nackt ? prof(ns ? ns.nF : [[0, 5.0], [0.1, 5.1], [0.3, 4.4], [0.44, 3.6], [0.5, 3.5], [0.6, 3.05], [0.8, 2.65], [0.94, 2.35], [1, 2.25]]) : prof(ns ? ns.lgF : [[0, 5.3], [0.1, 5.5], [0.3, 4.95], [0.43, 4.25], [0.5, 4.2], [0.58, 3.75], [0.76, 3.4], [1, 3.45]]),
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
    const leg = (Lg, A) => { const K = ik2(H, A, ns ? ns.os : 23, ns ? ns.us : 22.6, -1), A2 = add(A, unit(K, A), 1.7), [C, Tt] = bent(H, K, A2, 6.5), [F, B] = sides(C, Tt, lgF, lgB, false); Lg.lg.set(F, B, [0, 15, 30], C); Lg.shoe.setAttribute('transform', `translate(${f(A[0])} 0)`); Lg.shoe.setAttribute('class', Lg === legB ? 'fk-fuss fk-hinten' : 'fk-fuss'); Lg.shoe.dataset.knie = f(Math.atan2(K[1] - A[1], K[0] - A[0]) * 180 / Math.PI); return K; };   /* Marken für die Papierschicht (Scherenschnitt-Füße) */
    const KF = leg(legF, Array.isArray(p.ankleF) ? p.ankleF : [p.ankleF ?? -1.1, -5.5]), KB = leg(legB, Array.isArray(p.ankleB) ? p.ankleB : [p.ankleB ?? 1.3, -5.5]);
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