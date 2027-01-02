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
    const leg = (Lg, A) => { const K = ik2(H, A, ns ? ns.os : 23, ns ? ns.us : 22.6, -1), A2 = add(A, unit(K, A), 1.7), [C, Tt] = bent(H, K, A2, 6.5), [F, B] = sides(C, Tt, lgF, lgB, false); Lg.lg.set(F, B, [0, 15, 30], C); Lg.shoe.setAttribute('transform', `translate(${f(A[0])} ${f(A[1] + 5.5)})` + (A[2] ? ` rotate(${f(A[2])} 0 -5.5)` : '')); return K; };
    /* Fuß: Zahl = Lage des Knöchels am Boden; [x, Hub, Drehung] hebt den Fuß um den Hub an und kippt den Schuh um den Knöchel (positiv: Spitze nach unten) */
    const an = v => Array.isArray(v) ? [v[0], -5.5 - (v[1] || 0), v[2] || 0] : [v, -5.5, 0];
    const KF = leg(legF, an(p.ankleF ?? -1.1)), KB = leg(legB, an(p.ankleB ?? 1.3));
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
/* Auto von oben (Fahrtrichtung +x, Länge 40) */
function artCarTop(g, c1 = '#5cb8ff', c2 = '#1e5a9a') {
  const R = g.ownerSVGElement || g, body = grad(R, [[0, c1], [0.5, c2], [1, c1]], 0, 1);
  g.append(sv('ellipse', { cx: -18, cy: 0, rx: 22, ry: 13, fill: '#000814', opacity: 0.35 }));
  [[-30, -12], [-30, 9], [-10, -12], [-10, 9]].forEach(([x, y]) => g.append(sv('rect', { x, y, width: 7, height: 3, rx: 1, fill: '#111' })));
  g.append(sv('path', { d: 'M-38 -8C-38 -11 -36 -12 -32 -12H-6C2 -12 4 -8 4 0C4 8 2 12 -6 12H-32C-36 12 -38 11 -38 8Z', style: `fill:${body};stroke:#0d1630;stroke-width:1` }));
  g.append(sv('path', { d: 'M-12 -9C-8 -9 -4 -6 -4 0C-4 6 -8 9 -12 9C-11 4 -11 -4 -12 -9Z', fill: '#1a2a44' }), sv('path', { d: 'M-30 -8C-28 -8 -27 -4 -27 0C-27 4 -28 8 -30 8C-31 4 -31 -4 -30 -8Z', fill: '#1a2a44' }), sv('rect', { x: -26, y: -9, width: 13, height: 18, rx: 3, fill: c1, opacity: 0.9 }));
  g.append(sv('circle', { cx: 2, cy: -8, r: 1.6, fill: '#fff6c4' }), sv('circle', { cx: 2, cy: 8, r: 1.6, fill: '#fff6c4' }), sv('rect', { x: -38.5, y: -10, width: 1.6, height: 4, fill: '#ff3a3a' }), sv('rect', { x: -38.5, y: 6, width: 1.6, height: 4, fill: '#ff3a3a' }), ml('M-14 -13l-2 -3M-14 13l-2 3', '#0d1630', 1.6));
}
/* Schulranzen von vorn (Mitte unten bei 0,0, Höhe etwa 60) */
function artBackpack(g, c = '#ffb02e') {
  const R = g.ownerSVGElement || g;
  g.append(ml('M-14 -56C-14 -66 14 -66 14 -56', '#3a3a48', 4));
  g.append(sv('path', { d: 'M-24 -52C-24 -58 -18 -60 -12 -60H12C18 -60 24 -58 24 -52V-4C24 0 20 2 16 2H-16C-20 2 -24 0 -24 -4Z', style: `fill:${grad(R, [[0, c], [1, '#b8661a']], 1, 1)};stroke:#4a2a0a;stroke-width:1.2` }));
  g.append(sv('path', { d: 'M-24 -40C-10 -44 10 -44 24 -40V-46C10 -50 -10 -50 -24 -46Z', fill: '#000', opacity: 0.18 }));
  g.append(sv('rect', { x: -17, y: -28, width: 34, height: 24, rx: 5, style: `fill:${grad(R, [[0, '#ffd27a'], [1, '#d9861e']])};stroke:#4a2a0a;stroke-width:1` }), ml('M-12 -22H12', '#7a4a10', 1.2, 'stroke-dasharray:2 2'));
  g.append(sv('rect', { x: -20, y: -36, width: 8, height: 4, rx: 1, fill: '#e8eef8' }), sv('rect', { x: 12, y: -36, width: 8, height: 4, rx: 1, fill: '#e8eef8' }), sv('circle', { cx: 0, cy: -10, r: 3, style: 'fill:#ff4a3a;stroke:#fff;stroke-width:.8' }), gloss('M-20 -54C-14 -57 -4 -58 6 -57C-4 -55 -12 -53 -18 -48Z', 0.3));
}
/* Hundeartige von der Seite, Boden bei y = 0, Kopf rechts. p: L Rumpflänge, H Rumpftiefe, leg Beinlänge, neck, head, sn Schnauze,
   ear 'up' | 'flop' | 'rose', tail 'bushy' | 'thin' | 'whip', c1 Rücken, c2 Bauch, c3 Abzeichen (optional) */
function artCanid(g, p) {
  const R = g.ownerSVGElement || g, { L, H, leg, neck, head, sn } = p, ink = 'rgba(20,12,6,.9)', yc = -(leg + H / 2), top = yc - H / 2, bot = yc + H / 2, x0 = -L / 2, x1 = L / 2;
  const fur = grad(R, [[0, p.c1], [1, p.c2]]), far = grad(R, [[0, p.c1], [1, p.c1]]), f = v => v.toFixed(1);
  g.append(groundShadow(R, 0, 0, L * 0.62, 4));
  const legD = (x, front, k = 1) => front ? ribbon([[x, yc + 2], [x - 1, yc + H * 0.5 + (leg * 0.35)], [x + 1, -leg * 0.28], [x + 2, -1.5]], u => lerp(H * 0.2, H * 0.11, u) * k, 6)
    : ribbon([[x, yc], [x - L * 0.08, yc + (leg + H / 2) * 0.42], [x - L * 0.03, -leg * 0.32], [x - L * 0.02, -1.5]], u => lerp(H * 0.32, H * 0.11, u) * k, 6);
  const paw = (x) => sv('ellipse', { cx: f(x + 3), cy: -1.5, rx: H * 0.17, ry: H * 0.08, fill: p.c3 || p.c2 });
  /* ferne Beine */
  [[x1 - L * 0.18 + 6, 1], [x0 + L * 0.16 + 6, 0]].forEach(([x, fr]) => g.append(sv('path', { d: legD(x, fr, 0.9), style: `fill:${p.c1};filter:brightness(.7)` })));
  /* Schwanz */
  const tD = p.tail === 'bushy' ? ribbon([[x0 + 4, top + 5], [x0 - L * 0.12, yc + H * 0.2], [x0 - L * 0.14, bot + leg * 0.35]], u => H * (0.12 + 0.16 * Math.sin(Math.PI * Math.min(1, u * 1.1))), 8)
    : p.tail === 'whip' ? ribbon([[x0 + 3, top + 4], [x0 - L * 0.12, yc + H * 0.4], [x0 - L * 0.16, bot + leg * 0.4], [x0 - L * 0.08, bot + leg * 0.55]], u => lerp(H * 0.08, H * 0.03, u), 10)
    : ribbon([[x0 + 3, top + 4], [x0 - L * 0.15, top - 2], [x0 - L * 0.28, top - 5]], u => lerp(H * 0.12, H * 0.04, u), 6);
  shaped(g, tD, fur, [], ink, 0.8);
  /* Rumpf mit nahen Beinen */
  const body = `M${f(x0)} ${f(yc)}C${f(x0)} ${f(top - 2)} ${f(x0 + L * 0.3)} ${f(top)} 0 ${f(top)}C${f(x1 - L * 0.2)} ${f(top - 1)} ${f(x1)} ${f(top + 2)} ${f(x1)} ${f(yc - 2)}C${f(x1 + 2)} ${f(bot - 2)} ${f(x1 - L * 0.15)} ${f(bot + 3)} ${f(x1 - L * 0.3)} ${f(bot + 2)}C0 ${f(bot - (p.tuck || 3))} ${f(x0 + L * 0.2)} ${f(bot - (p.tuck || 3) - 1)} ${f(x0 + 4)} ${f(bot - 3)}C${f(x0)} ${f(bot - 6)} ${f(x0)} ${f(yc + 4)} ${f(x0)} ${f(yc)}Z`;
  const inner = []; if (p.c3) inner.push(sv('path', { d: `M${f(x0 - 2)} ${f(top - 4)}H${f(x1 * 0.4)}C${f(x1 * 0.2)} ${f(yc)} ${f(x0 + L * 0.2)} ${f(yc + 2)} ${f(x0 - 2)} ${f(yc + 4)}Z`, fill: p.c3 }));
  for (let i = 0; i < 9; i++) inner.push(ml(`M${f(x0 + 8 + i * L / 10)} ${f(bot - 4)}l1 ${f(-H * 0.12)}`, p.c1, 0.8, 'opacity:.5'));
  [[x1 - L * 0.18, 1], [x0 + L * 0.16, 0]].forEach(([x, fr]) => { shaped(g, legD(x, fr), fur, [], ink, 0.8); g.append(paw(x - (fr ? -1 : L * 0.02))); });
  /* Hals und Kopf */
  const hc = [x1 + neck * 0.55, top - neck * 0.75];
  shaped(g, ribbon([[x1 - L * 0.16, top + H * 0.4], [x1 + neck * 0.2, top - neck * 0.3], hc], u => lerp(H * 0.48, head * 0.42, u), 6), fur, [], ink, 0.9);
  shaped(g, body, fur, inner, ink, 1);
  const hd = sv('g'); g.append(hd);
  if (p.ear === 'flop') { /* Hängeohr kommt nach dem Kopf */ }
  else if (p.ear === 'up') shaped(hd, `M${f(hc[0] - head * 0.35)} ${f(hc[1] - head * 0.2)}L${f(hc[0] - head * 0.3)} ${f(hc[1] - head * 0.95)}L${f(hc[0] + head * 0.08)} ${f(hc[1] - head * 0.35)}Z`, fur, [sv('path', { d: `M${f(hc[0] - head * 0.28)} ${f(hc[1] - head * 0.28)}L${f(hc[0] - head * 0.27)} ${f(hc[1] - head * 0.75)}L${f(hc[0] - head * 0.02)} ${f(hc[1] - head * 0.38)}Z`, fill: '#3a2a24', opacity: 0.6 })], ink, 0.8);
  shaped(hd, `M${f(hc[0] - head * 0.55)} ${f(hc[1])}C${f(hc[0] - head * 0.55)} ${f(hc[1] - head * 0.55)} ${f(hc[0] + head * 0.3)} ${f(hc[1] - head * 0.6)} ${f(hc[0] + head * 0.45)} ${f(hc[1] - head * 0.15)}L${f(hc[0] + head * 0.45 + sn)} ${f(hc[1] + head * 0.02)}C${f(hc[0] + head * 0.5 + sn + 2)} ${f(hc[1] + head * 0.12)} ${f(hc[0] + head * 0.5 + sn)} ${f(hc[1] + head * 0.3)} ${f(hc[0] + head * 0.4 + sn)} ${f(hc[1] + head * 0.32)}L${f(hc[0] + head * 0.3)} ${f(hc[1] + head * 0.42)}C${f(hc[0] - head * 0.1)} ${f(hc[1] + head * 0.55)} ${f(hc[0] - head * 0.55)} ${f(hc[1] + head * 0.4)} ${f(hc[0] - head * 0.55)} ${f(hc[1])}Z`, fur, p.c3m ? [sv('path', { d: `M${f(hc[0] + head * 0.2)} ${f(hc[1] - head * 0.3)}L${f(hc[0] + head * 0.45 + sn)} ${f(hc[1])}V${f(hc[1] + head * 0.5)}H${f(hc[0] + head * 0.1)}Z`, fill: p.c3m })] : [], ink, 0.9);
  hd.append(sv('ellipse', { cx: f(hc[0] + head * 0.47 + sn), cy: f(hc[1] + head * 0.08), rx: head * 0.12, ry: head * 0.1, fill: '#1a1212' }), ml(`M${f(hc[0] + head * 0.45 + sn)} ${f(hc[1] + head * 0.28)}L${f(hc[0] + head * 0.25)} ${f(hc[1] + head * 0.3)}`, '#2a1a14', 0.9));
  artEye(hd, +f(hc[0] + head * 0.22), +f(hc[1] - head * 0.18), head * 0.1, p.iris || '#6a3e1a');
  if (p.ear === 'flop') shaped(hd, `M${f(hc[0] - head * 0.1)} ${f(hc[1] - head * 0.45)}C${f(hc[0] - head * 0.5)} ${f(hc[1] - head * 0.45)} ${f(hc[0] - head * 0.55)} ${f(hc[1] + head * 0.3)} ${f(hc[0] - head * 0.25)} ${f(hc[1] + head * 0.55)}C${f(hc[0] - head * 0.05)} ${f(hc[1] + head * 0.4)} ${f(hc[0] + head * 0.05)} ${f(hc[1] - head * 0.1)} ${f(hc[0] - head * 0.1)} ${f(hc[1] - head * 0.45)}Z`, grad(R, [[0, p.ec || p.c1], [1, '#3a2010']]), [], ink, 0.8);
  if (p.ear === 'rose') shaped(hd, `M${f(hc[0] - head * 0.3)} ${f(hc[1] - head * 0.35)}C${f(hc[0] - head * 0.6)} ${f(hc[1] - head * 0.6)} ${f(hc[0] - head * 0.7)} ${f(hc[1] - head * 0.2)} ${f(hc[0] - head * 0.55)} ${f(hc[1] - head * 0.05)}Z`, fur, [], ink, 0.8);
  return g;
}
/* sitzender Hase bzw. Kaninchen (Boden bei y = 0, Kopf rechts, Höhe etwa 30); ohne Verläufe, damit viele Tiere schnell neu gezeichnet werden können */
function artHareSit(c, rabbit = false) {
  const g = sv('g'), ink = 'rgba(20,12,6,.85)', el = rabbit ? 9 : 14;
  g.append(sv('ellipse', { cx: -1, cy: 0, rx: 15, ry: 2.4, fill: 'rgba(0,8,20,.4)' }));
  [[7, 0.8], [11, 1]].forEach(([x, k]) => g.append(sv('path', { d: `M${x} -19C${x - 3} ${-19 - el * 0.5} ${x - 4 * k} ${-19 - el} ${x - 1} ${-19 - el - 1}C${x + 2} ${-19 - el} ${x + 3} ${-19 - el * 0.5} ${x + 2} -19Z`, style: `fill:${c};stroke:${ink};stroke-width:.7;${k < 1 ? 'filter:brightness(.8)' : ''}` })));
  if (!rabbit) g.append(sv('path', { d: `M10 ${-19 - el + 1}C10 ${-19 - el - 1} 12 ${-19 - el - 1} 12.6 ${-19 - el + 2}Z`, fill: '#1a1208' }));
  g.append(sv('path', { d: 'M-13 0C-17 -2 -17 -12 -9 -16C-3 -19 5 -18 8 -13C10 -9 10 -3 8 0Z', style: `fill:${c};stroke:${ink};stroke-width:.8` }), sv('path', { d: 'M-15 -4C-10 0 2 1 8 -2V0H-13Z', fill: 'rgba(0,0,0,.18)' }));
  g.append(sv('ellipse', { cx: -4, cy: -5, rx: 7, ry: 5, style: `fill:${c};stroke:${ink};stroke-width:.6` }), sv('path', { d: 'M-10 -6C-8 -10 0 -10 2 -5', style: 'fill:none;stroke:rgba(0,0,0,.25);stroke-width:1' }), sv('ellipse', { cx: 1, cy: -1, rx: 7, ry: 1.7, style: `fill:${c};stroke:${ink};stroke-width:.6` }));
  g.append(sv('ellipse', { cx: 11, cy: -17, rx: 6.2, ry: 5, style: `fill:${c};stroke:${ink};stroke-width:.8` }), sv('circle', { cx: -15, cy: -7, r: 3, style: 'fill:#fbf8f0;stroke:rgba(0,0,0,.3);stroke-width:.5' }));
  g.append(sv('circle', { cx: 13, cy: -18.4, r: 1.3, fill: '#1a1208' }), sv('circle', { cx: 13.4, cy: -18.8, r: 0.4, fill: '#fff' }), sv('circle', { cx: 16.8, cy: -16, r: 0.8, fill: '#6a3a2a' }), gloss('M-12 -12C-8 -16 0 -17 5 -15C0 -15 -6 -13 -10 -9Z', 0.22));
  return g;
}
/* Hecht (Kopf rechts, Länge etwa 95): entenschnabelartiges Maul, Rücken- und Afterflosse weit hinten, helle Flecken */
function artPike(g) {
  const R = g.ownerSVGElement || g, ink = 'rgba(10,16,8,.9)', fin = grad(R, [[0, '#9a8a4a'], [1, '#5a5a2a']]);
  [['M-22 -8C-25 -20 -36 -23 -43 -18L-40 -6Z', 1], ['M-22 8C-25 18 -36 21 -43 16L-40 6Z', 1], ['M-46 -4L-62 -16C-59 -5 -59 5 -62 16L-46 4Z', 0], ['M6 9C3 16 -2 18 -6 17L-2 8Z', 0], ['M24 7C21 14 16 16 12 15L15 6Z', 0]].forEach(([d, rays]) => { g.append(sv('path', { d, style: `fill:${fin};stroke:${ink};stroke-width:.8` })); });
  [[-24, -9], [-28, -10], [-32, -10], [-36, -9]].forEach(([x, y]) => { g.append(ml(`M${x} ${y}L${x - 4} ${y - 9}`, '#3a3a1a', 0.6, 'opacity:.7'), ml(`M${x} ${-y}L${x - 4} ${-y + 8}`, '#3a3a1a', 0.6, 'opacity:.7')); });
  g.append(ml('M-48 -3L-60 -12M-48 0L-61 0M-48 3L-60 12', '#3a3a1a', 0.6, 'opacity:.7'));
  const r = rnd(43), sp = []; for (let i = 0; i < 26; i++) { const x = -40 + r() * 70, y = -8 + r() * 12; sp.push(sv('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: 1.8 + r(), ry: 0.9, fill: '#e8e0a0', opacity: 0.75 })); }
  shaped(g, 'M46 1C44 -3 36 -6 26 -8C6 -11 -20 -11 -40 -6L-46 -4V4L-40 6C-20 11 6 11 26 8C36 6 44 4 46 1Z', grad(R, [[0, '#3a5a2a'], [0.5, '#7a9a4a'], [1, '#f0ecd0']]), [...sp, ml('M46 1L32 2.4', ink, 1), ml('M26 -7C22 -2 22 4 26 7', '#2a3a1a', 0.9), ml('M24 -2H-40', '#2a3a1a', 0.5, 'stroke-dasharray:1 1.4;opacity:.7')], ink, 1);
  artEye(g, 30, -3, 2.2, '#c9a030');
}
/* Stockente (Erpel) schwimmend, Wasserlinie bei y = 0, Kopf rechts */
function artDuck(g) {
  const R = g.ownerSVGElement || g, ink = 'rgba(10,10,14,.9)';
  shaped(g, 'M-24 0C-26 -8 -20 -14 -8 -15C4 -16 12 -14 16 -8C18 -4 16 0 14 2H-20Z', grad(R, [[0, '#b8b0a4'], [1, '#6a6258']]), [sv('path', { d: 'M8 -15C14 -12 17 -6 16 -1C12 -4 9 -9 6 -12Z', fill: '#7a3a24' }), sv('path', { d: 'M-18 -8C-10 -12 2 -12 6 -8L4 -6C-4 -8 -12 -8 -18 -6Z', fill: '#4a5ad0' }), ml('M-14 -6H2', '#fff', 0.8, 'opacity:.8')], ink, 1);
  g.append(ml('M-24 -6q-5 -5 -2 -9', '#1a1a1a', 1.2));
  shaped(g, 'M10 -14C10 -20 12 -26 18 -26C24 -26 26 -22 25 -18C24 -16 20 -16 18 -14Z', grad(R, [[0, '#3ab868'], [1, '#0a5a3a']]), [gloss('M14 -24C17 -26 21 -25 23 -23C20 -23 17 -22 15 -20Z', 0.4)], ink, 1);
  g.append(sv('path', { d: 'M11 -14C14 -13 17 -13 19 -14L19 -12.6C17 -12 14 -12 11 -12.6Z', fill: '#fff' }), sv('path', { d: 'M24 -21L32 -19L30 -17.6L24 -18Z', style: 'fill:#f0d030;stroke:#8a6a00;stroke-width:.5' }), sv('circle', { cx: 20.6, cy: -21.4, r: 1, fill: '#0a0a0a' }));
}

/* ===== Ruhige Dauerbewegung (bedeutungstragend); bei „Bewegung reduzieren“ steht die Zeit still ===== */
const CALM = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
const amb = t => CALM ? 0 : t;
/* Punkte, die gleichmäßig entlang einer Punktfolge wandern */
function flowDots(g, P, n, r, fill, opa = 1) { const S = smoothPts(P, 8), D = []; for (let i = 0; i < n; i++) { const c = sv('circle', { r, fill, opacity: opa }); g.append(c); D.push(c); } return t => D.forEach((c, i) => { const [x, y] = alongPts(S, ((t + i / n) % 1 + 1) % 1); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); }); }
/* Element um einen Punkt pendeln lassen */
const swayEl = (el, ang, cx, cy) => el.setAttribute('transform', `rotate(${ang.toFixed(2)} ${cx} ${cy})`);
/* Element um einen Punkt pulsieren lassen */
const pulseEl = (el, s, cx, cy) => el.setAttribute('transform', `translate(${cx} ${cy}) scale(${s.toFixed(4)}) translate(${-cx} ${-cy})`);
/* Wind: Gruppe, die sich um den Ursprung (Fußpunkt der Zeichnung) wiegt */
function windG(scene, parent, amp = 2) { const w = sv('g'); parent.append(w); (scene.wind = scene.wind || []).push([w, amp, scene.wind.length]); return w; }
function windTick(scene, dt) { scene.tw = (scene.tw || 0) + Math.min(dt || 0, 0.05); const T = amb(scene.tw); (scene.wind || []).forEach(([w, a, i]) => swayEl(w, a * Math.sin(T * 1.2 + i * 0.7) + a * 0.3 * Math.sin(T * 2.7 + i), 0, 0)); }
/* CSS-Dauerbewegung: verschiebt die Kinder von g in eine Hülle mit Klasse (g darf ein transform haben) */
function anim(g, cls, t, d) { const w = sv('g', { class: cls }); if (t) w.style.setProperty('--t', t + 's'); if (d != null) w.style.setProperty('--d', d + 's'); while (g.firstChild) w.append(g.firstChild); g.append(w); return g; }
/* Hausmaus, Seitenansicht nach rechts, Füße bei y = 0, etwa 100 breit mit Schwanz; liegend = säugend auf der Seite */
function artMouse(g, liegend = false) {
  const R = g.ownerSVGElement || g, fur = grad(R, [[0, '#a89a90'], [0.6, '#7a6e68'], [1, '#d8d0c8']]), pink = '#f0b0b8', ink = 'rgba(20,14,14,.9)';
  if (liegend) {
    g.append(sv('path', { d: 'M-34 -4C-46 -2 -56 4 -66 2', style: 'fill:none;stroke:#c89aa0;stroke-width:2;stroke-linecap:round' }));
    shaped(g, 'M-36 -2C-40 -20 -20 -30 2 -28C16 -27 26 -20 30 -12C36 -12 44 -6 46 0C38 2 20 2 -36 -2Z', fur, [sv('path', { d: 'M-36 -2C-10 -8 14 -8 46 0V6H-36Z', fill: '#e8e0d8', opacity: 0.9 })], ink, 1);
    g.append(sv('ellipse', { cx: 22, cy: -24, rx: 7, ry: 8, style: `fill:#b8a8a0;stroke:${ink};stroke-width:.8` }), sv('ellipse', { cx: 22, cy: -23.5, rx: 4.4, ry: 5.4, fill: pink }), sv('circle', { cx: 46, cy: -1, r: 1.8, fill: '#e07a8a' }));
    artEye(g, 33, -12, 2.2, '#1a1010'); g.append(ml('M44 -2l12 -4M44 -1l12 1M44 0l10 4', '#f4f0ea', 0.5, 'opacity:.8'));
    return g;
  }
  g.append(sv('path', { d: 'M-24 -8C-42 -6 -50 2 -64 -2', style: 'fill:none;stroke:#c89aa0;stroke-width:2.2;stroke-linecap:round' }));
  [[-14, 0], [8, 0]].forEach(([x]) => g.append(sv('ellipse', { cx: x + 2, cy: -0.5, rx: 5, ry: 1.8, fill: pink })));
  shaped(g, 'M-28 -10C-32 -26 -14 -34 2 -32C14 -31 20 -26 24 -22C32 -24 40 -16 44 -8C40 -4 30 -4 22 -4C14 0 -20 2 -28 -10Z', fur, [sv('path', { d: 'M-28 -6C-10 -2 10 -2 30 -6V4H-28Z', fill: '#ece4dc', opacity: 0.9 })], ink, 1);
  g.append(sv('ellipse', { cx: 16, cy: -32, rx: 7, ry: 8.4, style: `fill:#b8a8a0;stroke:${ink};stroke-width:.8` }), sv('ellipse', { cx: 16.6, cy: -31.4, rx: 4.6, ry: 6, fill: pink }), sv('circle', { cx: 44, cy: -8, r: 1.9, fill: '#e07a8a' }));
  artEye(g, 29, -19, 2.6, '#1a1010'); g.append(ml('M42 -9l13 -4M42 -8l13 1M42 -7l11 4', '#f4f0ea', 0.5, 'opacity:.85'), ml('M6 -4l2 4M-6 -4l-1 4', '#7a6e68', 2));
  return g;
}
/* Zauneidechse, Seitenansicht nach rechts, Bauch bei y = 0, etwa 130 lang */
function artLizard(g) {
  const R = g.ownerSVGElement || g, ink = 'rgba(14,20,10,.9)', back = grad(R, [[0, '#8a6a3a'], [0.45, '#6a8a3a'], [1, '#b8d878']]);
  const P = [[-74, -2], [-50, -4], [-26, -7], [-4, -9], [16, -9], [30, -8]];
  const leg = (x, s) => { g.append(sv('path', { d: ribbon([[x, -6], [x + s * 6, -2], [x + s * 2, 2]], u => lerp(2.6, 1.6, u), 4), fill: '#7a8a4a' })); [-1, 0, 1, 2].forEach(k => g.append(ml(`M${x + s * 2} 2l${(k * 2.4 + s * 2).toFixed(1)} 1.4`, '#5a6a32', 0.9))); };
  leg(-14, -1); leg(18, 1);
  const body = ribbon(P, u => u < 0.55 ? lerp(0.6, 6, (u / 0.55) ** 1.4) : 6 - (u - 0.55) * 3, 14);
  shaped(g, body, back, [...[-46, -36, -26, -16, -6, 4, 14].map((x, k) => sv('ellipse', { cx: x, cy: -12 - (k % 2), rx: 2.4, ry: 1.4, fill: '#2a1e10', opacity: 0.85 })), ...[-40, -20, 0, 20].map(x => sv('circle', { cx: x, cy: -8, r: 1, fill: '#f4f0d0', opacity: 0.8 })), ml('M-60 -6L30 -12', '#3a2a14', 1.4, 'opacity:.5')], ink, 0.9);
  shaped(g, 'M26 -14C34 -18 46 -15 52 -9C48 -5 38 -3 26 -4Z', back, [ml('M30 -7L50 -9', '#e8e0b0', 0.7, 'opacity:.6')], ink, 0.9);
  artEye(g, 40, -11, 2, '#8a5a1a'); leg(-6, -1); leg(24, 1);
  return g;
}
/* Erdreich im Schnitt: dunkle Krume, nach unten heller, mit Körnern, Steinchen und Grasrand */
function erdreich(svg, g, x, y, w, h, seed = 5, c = ['#6b4a30', '#4c321f', '#33211a'], n = 190) {
  const r = rnd(seed), f = v => v.toFixed(1), k = sv('g', { 'clip-path': clipOf(svg, `M${x} ${y}h${w}v${h}h${-w}Z`) }); let a = '', b = '';
  k.append(sv('rect', { x, y, width: w, height: h, fill: grad(svg, [[0, c[0]], [0.3, c[1]], [1, c[2]]]) }));
  for (let i = 0; i < n; i++) { const q = `M${f(x + r() * w)} ${f(y + r() * h)}l${f(0.6 + r() * 2)} ${f(r() - 0.5)}`; if (i % 2) a += q; else b += q; }
  k.append(ml(a, '#1c110b', 1.7, 'opacity:.6'), ml(b, '#a07a54', 1.3, 'opacity:.5'));
  for (let i = 0; i < w * h / 2600; i++) { const q = 2 + r() * 3; k.append(sv('ellipse', { cx: f(x + r() * w), cy: f(y + 8 + r() * (h - 8)), rx: f(q), ry: f(q * 0.7), style: `fill:${rgrad(svg, [[0, '#b9b0a4'], [1, '#5f574e']], 0.35, 0.3, 0.8)};stroke:#2a1c12;stroke-width:.6` })); }
  g.append(k); return k;
}
function grasrand(g, x0, x1, y, h, seed = 7, c = ['#3f7f2c', '#5fa53e', '#8fce5c'], st = 1.7) {
  const r = rnd(seed), d = ['', '', ''], f = v => v.toFixed(1);
  for (let x = x0; x < x1; x += st) { const k = Math.floor(r() * 3), b = (r() - 0.5) * h * 0.7, H = h * (0.45 + r() * 0.6); d[k] += `M${f(x)} ${f(y)}q${f(b * 0.2)} ${f(-H * 0.6)} ${f(b)} ${f(-H)}`; }
  d.forEach((q, i) => g.append(ml(q, c[i], 1.2)));
}
const rahmen = (svg, x, y, w, h, q = 8) => clipOf(svg, `M${x + q} ${y}h${w - 2 * q}a${q} ${q} 0 0 1 ${q} ${q}v${h - 2 * q}a${q} ${q} 0 0 1 ${-q} ${q}h${2 * q - w}a${q} ${q} 0 0 1 ${-q} ${-q}v${2 * q - h}a${q} ${q} 0 0 1 ${q} ${-q}Z`);
const imBild = (e, c = '#f7faff') => { e.setAttribute('style', `fill:${c};paint-order:stroke;stroke:#0d1a2a;stroke-width:3.2px;stroke-linejoin:round`); return e; };
/* ===== Naturbilder: Umgebung hinter den Szenen ===== */
/* Text in der ganzen Grafik mit dunklem Saum, damit er auf hellem Grund lesbar bleibt */
function hell(svg) { svg.classList.add('hell'); if (!document.getElementById('hell-stil')) { const s = document.createElement('style'); s.id = 'hell-stil'; s.textContent = '.stage.hell text{paint-order:stroke;stroke:#0d1a2a;stroke-width:3px;stroke-linejoin:round;fill:#f7faff}.stage.hell text.bt3{fill:#ffe27a}.stage.hell text[style*="#0d1630"],.stage.hell text[style*="13, 22, 48"]{stroke:none}'; document.head.append(s); } return svg; }
/* Landschaft mit Himmel, Wolken, Hügeln, Bäumen und Wiese; hor = Horizont, boden = Erdreich ab dieser Höhe */
function natur(svg, g, x, y, w, h, o = {}) {
  const hor = o.hor || y + h * 0.7, r = rnd(o.seed || 11), f = v => v.toFixed(1), k = sv('g', { 'clip-path': rahmen(svg, x, y, w, h, o.q == null ? 8 : o.q) }), S = { tag: ['#4f93c4', '#d3ebe4'], winter: ['#7f9fc0', '#e6eef4'], abend: ['#5a4a86', '#f2b48a'], nacht: ['#070d22', '#233560'] }[o.zeit || 'tag'], W = o.zeit === 'winter';
  k.append(sv('rect', { x, y, width: w, height: h, fill: grad(svg, [[0, S[0]], [1, S[1]]]) }));
  if (!o.klar) for (let i = 0; i < Math.max(1, Math.round(w / 150)); i++) { const cx = x + (i + 0.3 + r() * 0.5) * w / Math.max(1, Math.round(w / 150)), cy = y + 12 + r() * (hor - y) * 0.3, s = Math.min(1, w / 220) * (0.7 + r() * 0.4), c = sv('g', { opacity: 0.75 }); [[-20, 3, 11], [-8, -3, 14], [8, -2, 13], [21, 3, 10]].forEach(([a, b, q]) => c.append(sv('ellipse', { cx: f(cx + a * s), cy: f(cy + b * s), rx: f(q * s * 1.2), ry: f(q * s * 0.62), fill: '#fff' }))); k.append(c); }
  const hg = (d, c, a) => { let p = `M${x} ${f(hor - d)}`; const n = 4; for (let i = 0; i < n; i++) p += `q${f(w / n / 2)} ${f((r() - 0.5) * d * 1.3 - d * 0.3)} ${f(w / n)} ${f((r() - 0.5) * d * 0.5)}`; k.append(sv('path', { d: p + `V${hor + 4}H${x}Z`, fill: c, opacity: a })); };
  const H = Math.min(30, (hor - y) * 0.3); hg(H, W ? '#a9bccd' : '#7fae96', 0.8); hg(H * 0.55, W ? '#c6d4e0' : '#6fa463', 1);
  if (!o.ohneBaum) for (let i = 0; i < w / 26; i++) { const tx = x + r() * w, q = 3.5 + r() * 4; k.append(sv('path', { d: W || r() < 0.4 ? `M${f(tx - q * 0.6)} ${f(hor)}L${f(tx)} ${f(hor - q * 2.6)}L${f(tx + q * 0.6)} ${f(hor)}Z` : `M${f(tx - q)} ${f(hor - q * 0.8)}a${f(q)} ${f(q)} 0 1 1 ${f(2 * q)} 0a${f(q)} ${f(q * 0.7)} 0 0 1 ${f(-2 * q)} 0`, fill: W ? '#7d95a6' : ['#4f8752', '#3f7446', '#5c955a'][i % 3] })); }
  const bo = o.boden || y + h, G = W ? ['#f4f8fc', '#c9d8e8'] : o.wiese || ['#7fb552', '#3f7a34'];
  k.append(sv('rect', { x, y: hor, width: w, height: Math.max(0, bo - hor + 1), fill: grad(svg, [[0, G[0]], [1, G[1]]]) }));
  if (!W && !o.kahl) { let a = '', b = ''; for (let i = 0; i < w * (bo - hor) / 60; i++) { const v = Math.sqrt(r()), px = x + r() * w, py = hor + 2 + v * (bo - hor - 2), q = `M${f(px)} ${f(py)}l${f((r() - 0.5) * 2)} ${f(-1.6 - 4 * v)}`; if (i % 2) a += q; else b += q; } k.append(ml(a, '#a8d56e', 0.9, 'opacity:.7'), ml(b, '#2f6a2a', 0.9, 'opacity:.5')); }
  g.append(k); if (o.boden && o.boden < y + h) { erdreich(svg, k, x, o.boden, w, y + h - o.boden, (o.seed || 11) + 3); if (!o.kahl) grasrand(k, x, x + w, o.boden + 1, o.gras || 8, (o.seed || 11) + 5); } return k;
}
/* Zimmer: Wand mit Leiste, Holzboden */
function raum(svg, g, x, y, w, h, hor, o = {}) {
  const k = sv('g', { 'clip-path': rahmen(svg, x, y, w, h, 8) }); k.append(sv('rect', { x, y, width: w, height: hor - y, fill: grad(svg, [[0, o.a || '#8fa9c4'], [1, o.b || '#c3d2de']]) }), sv('rect', { x, y: hor - 6, width: w, height: 6, fill: '#eef2f6' }), sv('rect', { x, y: hor, width: w, height: Math.max(0, y + h - hor), fill: grad(svg, [[0, '#b98652'], [1, '#7c5230']]) }));
  let d = ''; for (let i = -12; i < 13; i++) d += `M${x + w / 2 + i * w / 18} ${hor}L${x + w / 2 + i * w / 9} ${y + h}`; k.append(ml(d, '#5e3c20', 0.9, 'opacity:.6'));
  if (o.fenster) { const [a, b, c, e] = o.fenster, F = sv('g'); k.append(F); F.append(sv('rect', { x: a - 3, y: b - 3, width: c + 6, height: e + 6, rx: 2, style: 'fill:#f6f8fa;stroke:#8495a8;stroke-width:1' })); natur(svg, F, a, b, c, e, { q: 0, seed: 5 }); F.append(ml(`M${a + c / 2} ${b}v${e}M${a} ${b + e / 2}h${c}`, '#f6f8fa', 2.4)); }
  g.append(k); return k;
}
/* Honigbiene von der Seite, Blick nach rechts, etwa 34 breit; g.flug(t) schlägt mit den Flügeln */
function artBiene(svg) {
  const g = sv('g'), hl = grad(svg, [[0, '#f0b84a'], [1, '#8a4e12']]), br = rgrad(svg, [[0, '#d99a42'], [1, '#5e3612']], 0.4, 0.3, 0.8), fl1 = sv('path', { d: 'M1 -5C-10 -20 -24 -20 -20 -11C-17 -6 -6 -4 1 -5Z', style: 'fill:#eaf5ff;opacity:.75;stroke:#6f8aa4;stroke-width:.6' }), fl2 = sv('path', { d: 'M1 -5C-8 -13 -18 -11 -15 -6C-12 -3 -4 -3 1 -5Z', style: 'fill:#d3e8f8;opacity:.75;stroke:#6f8aa4;stroke-width:.6' });
  g.append(ml('M2 4l-2 5l-3 2M5 4l1 5l-2 3M8 3l4 4l0 3', '#3a2410', 1.1)); shaped(g, 'M-1 -3C-8 -7 -18 -4 -20 3C-16 7 -6 7 0 3Z', hl, [ml('M-5 -7Q-3 0 -5 8M-9.6 -7Q-7.6 0 -9.6 8M-14 -6Q-12 1 -14 8', '#3a2208', 2.4)], '#2c1806', 0.8);
  g.append(sv('ellipse', { cx: 3, cy: -1, rx: 6, ry: 5.4, style: `fill:${br};stroke:#2c1806;stroke-width:.7` })); let d = ''; const r = rnd(3); for (let i = 0; i < 26; i++) { const a = r() * 6.28; d += `M${(3 + Math.cos(a) * 4.6).toFixed(1)} ${(-1 + Math.sin(a) * 4).toFixed(1)}l${(Math.cos(a) * 2.2).toFixed(1)} ${(Math.sin(a) * 2.2).toFixed(1)}`; } g.append(ml(d, '#e8c07a', 0.8));
  g.append(sv('ellipse', { cx: 10.6, cy: 0, rx: 3.8, ry: 4.4, style: `fill:${br};stroke:#2c1806;stroke-width:.7` }), sv('ellipse', { cx: 11.6, cy: -0.6, rx: 1.7, ry: 2.8, fill: '#1c120a' }), sv('circle', { cx: 12, cy: -1.6, r: 0.5, fill: '#fff' }), ml('M12 -3.6l3 -3.4l3 1', '#2c1806', 0.9), fl2, fl1);
  g.flug = t => { const a = 14 * Math.sin(t * 40); fl1.setAttribute('transform', `rotate(${a.toFixed(1)} 1 -5)`); fl2.setAttribute('transform', `rotate(${(-a * 0.7).toFixed(1)} 1 -5)`); }; return g;
}

/* ===== Körperhafte Formen: Licht von links oben ===== */
/* Füllung für runde Formen in der Farbe c (Verlauf je Grafik nur einmal angelegt) */
function kugel(svg, c) { svg = svg.ownerSVGElement || svg; const m = svg.kgl || (svg.kgl = {}); return m[c] || (m[c] = rgrad(svg, [[0, mixHex(c, '#ffffff', 0.62)], [0.45, c], [1, mixHex(c, '#050a1c', 0.45)]], 0.36, 0.3, 0.78)); }
function walze(svg, c) { svg = svg.ownerSVGElement || svg; const m = svg.wlz || (svg.wlz = {}); return m[c] || (m[c] = grad(svg, [[0, mixHex(c, '#ffffff', 0.4)], [0.45, c], [1, mixHex(c, '#050a1c', 0.34)]])); }
/* Flache Farbflächen einer Grafik nachträglich körperhaft füllen; neu erzeugte Teile werden mit beobachtet */
function plastik(svg) {
  const hex = c => { if (!c) return null; if (/^#[0-9a-f]{6}$/i.test(c)) return c; const m = c.match(/^rgb\((\d+), (\d+), (\d+)\)$/); return m ? '#' + m.slice(1).map(v => (+v).toString(16).padStart(2, '0')).join('') : null; };
  const eins = e => {
    if (!/^(circle|ellipse|rect|path)$/.test(e.tagName) || /tile|arw|flach/.test(e.getAttribute('class') || '') || e.closest('defs')) return;
    const st = e.style.fill, c = hex(st || e.getAttribute('fill')); if (!c) return;
    const v = [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), mx = Math.max(...v), mn = Math.min(...v); if (mx < 110 || (mx - mn) / mx < 0.2 && mx < 225 || +e.getAttribute('r') && +e.getAttribute('r') < 2) return;
    const f = /circle|ellipse/.test(e.tagName) ? kugel(svg, c) : walze(svg, c); if (st) e.style.fill = f; else e.setAttribute('fill', f);
  };
  svg.querySelectorAll('circle,ellipse,rect,path').forEach(eins);
  if (window.MutationObserver) new MutationObserver(L => L.forEach(l => l.addedNodes.forEach(n => { if (n.nodeType !== 1 || n.tagName === 'defs') return; eins(n); if (n.firstChild) n.querySelectorAll('circle,ellipse,rect,path').forEach(eins); }))).observe(svg, { childList: true, subtree: true });
  return svg;
}
/* Stäbchenbakterium; die Farbe steht in style.fill der Gruppe und darf wechseln */
function artStab(c = '#6fe3b0', L = 16, H = 7) {
  const g = sv('g', { style: `fill:${c}` }), h = H / 2;
  g.append(sv('rect', { x: -L / 2, y: -h, width: L, height: H, rx: h, style: 'stroke:#0d1630;stroke-width:.9' }), sv('path', { d: `M${-L / 2 + h} ${h * 0.96}H${L / 2 - h}A${h} ${h} 0 0 0 ${L / 2 - 0.4} ${h * 0.1}Q${L * 0.2} ${h * 0.7} ${-L / 2 + 0.6} ${h * 0.2}A${h} ${h} 0 0 0 ${-L / 2 + h} ${h * 0.96}Z`, style: 'fill:#04101c;opacity:.28' }), sv('ellipse', { cx: 0, cy: 0.2, rx: L * 0.24, ry: H * 0.2, style: 'fill:#04101c;opacity:.22' }), sv('path', { d: `M${-L / 2 + h} ${-h * 0.5}H${L / 2 - h * 1.2}`, style: `fill:none;stroke:#fff;stroke-width:${(H * 0.16).toFixed(1)};stroke-linecap:round;opacity:.6` })); return g;
}
/* Petrischale von oben mit Nährboden */
function petri(svg, g, cx, cy, r, a = '#d8b878', b = '#8a6234') {
  g.append(sv('ellipse', { cx: cx + 4, cy: cy + 7, rx: r + 4, ry: r + 2, fill: '#000814', opacity: 0.35 }), sv('circle', { cx, cy, r: r + 4, style: `fill:${grad(svg, [[0, '#f2f8ff', 0.9], [0.5, '#8fa6c0', 0.6], [1, '#dfeaf6', 0.9]], 1, 1)};stroke:#dfe9f5;stroke-width:1` }), sv('circle', { cx, cy, r, style: `fill:${rgrad(svg, [[0, a], [0.85, b], [1, mixHex(b, '#000000', 0.35)]], 0.42, 0.36, 0.7)};stroke:#4a3418;stroke-width:1` }), sv('path', { d: `M${cx - r * 0.72} ${cy - r * 0.56}A${r * 0.92} ${r * 0.92} 0 0 1 ${cx + r * 0.2} ${cy - r * 0.9}`, style: 'fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round;opacity:.35' }));
}
/* Eiweiß als rundlicher Knäuel mit Oberflächenrelief; d = Umriss */
function eiweiss(svg, g, d, c, seed = 3) {
  const k = shaped(g, d, kugel(svg, c), [], mixHex(c, '#050a1c', 0.6), 1.4), r = rnd(seed); let bb; try { bb = k.previousSibling.getBBox(); } catch (e) {} if (!bb || !bb.width) return k;
  for (let i = 0; i < bb.width * bb.height / 260; i++) { const x = bb.x + r() * bb.width, y = bb.y + r() * bb.height, q = 6 + r() * 6; k.insertBefore(sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: q.toFixed(1), fill: kugel(svg, c), opacity: 0.55 }), k.firstChild); } return k;
}
/* Biomembran im Schnitt: Köpfe der Lipide außen, je zwei Schwänze innen; frei = ausgesparte Bereiche [von, bis] */
function lipide(svg, g, x0, x1, y, frei = [], h = 30, r = 3.6) {
  const kp = kugel(svg, '#f2b45c'); let d = '', e = ''; const k = sv('g'); k.append(sv('rect', { x: x0, y: y + r, width: x1 - x0, height: h - 2 * r, fill: '#6a5320', opacity: 0.55 }));
  for (let x = x0 + r; x <= x1 - r + 0.1; x += 2 * r + 0.5) { if (frei.some(([a, b]) => x > a && x < b)) continue; const m = y + h / 2; d += `M${(x - r * 0.4).toFixed(1)} ${y + r}q-1 ${h * 0.2} 0 ${h / 2 - r - 1}M${(x + r * 0.4).toFixed(1)} ${y + h - r}q1 ${-h * 0.2} 0 ${-(h / 2 - r - 1)}`; e += `M${(x + r * 0.4).toFixed(1)} ${y + r}q1 ${h * 0.2} 0 ${h / 2 - r - 1}M${(x - r * 0.4).toFixed(1)} ${y + h - r}q-1 ${-h * 0.2} 0 ${-(h / 2 - r - 1)}`; }
  k.append(ml(d, '#ffe6a4', 1.1), ml(e, '#d8b45a', 1.1)); for (let x = x0 + r; x <= x1 - r + 0.1; x += 2 * r + 0.5) { if (frei.some(([a, b]) => x > a && x < b)) continue; [y + r * 0.6, y + h - r * 0.6].forEach(q => k.append(sv('circle', { cx: x.toFixed(1), cy: q, r, style: `fill:${kp};stroke:#6a4410;stroke-width:.5` }))); } g.append(k); return k;
}
/* Käfer von oben, Kopf nach rechts, etwa 34 lang; p = Punkte auf den Flügeldecken */
function artKaefer(svg, c, p = [], s = 1) {
  const g = sv('g'), w = sv('g', { transform: `scale(${s})` }), sw = kugel(svg, '#4a4038'); g.append(w);
  w.append(sv('ellipse', { cx: 1, cy: 3, rx: 17, ry: 10, fill: '#04100a', opacity: 0.35 }), ml('M8 -7l5 -6l5 -1M8 7l5 6l5 1M0 -9l0 -6l-4 -4M0 9l0 6l-4 4M-7 -8l-5 -5l-6 0M-7 8l-5 5l-6 0', '#1c1510', 1.9), ml('M18 -3q5 -4 8 -3M18 3q5 4 8 3', '#1c1510', 1.1), sv('ellipse', { cx: 16.5, cy: 0, rx: 4.6, ry: 5, style: `fill:${sw};stroke:#0c0806;stroke-width:.8` }), sv('path', { d: 'M8 -8C14 -8 16 -4 16 0C16 4 14 8 8 8Z', style: `fill:${sw};stroke:#0c0806;stroke-width:.8` }));
  shaped(w, 'M9 -9C3 -12 -8 -11 -14 -4C-16 -1 -16 1 -14 4C-8 11 3 12 9 9C11 4 11 -4 9 -9Z', kugel(svg, c), p.map(([x, y]) => sv('ellipse', { cx: x, cy: y, rx: 2.1, ry: 1.8, fill: '#140e0a' })), '#140e0a', 1); w.append(ml('M10 0H-15', '#140e0a', 1), sv('path', { d: 'M5 -8C0 -9.6 -6 -8.6 -10 -5', style: 'fill:none;stroke:#fff;stroke-width:1.4;stroke-linecap:round;opacity:.6' })); [[18.6, -2.8], [18.6, 2.8]].forEach(([x, y]) => w.append(sv('circle', { cx: x, cy: y, r: 1.1, fill: '#e8e0d0' }))); return g;
}
/* Chloroplast im Schnitt: Doppelmembran, Stroma, Granastapel mit verbindenden Thylakoiden; gibt die Teile [Hülle, Thylakoide, Stroma] zurück */
function artChloroplast(svg, cx, cy, rx, ry, S) {
  const G = [sv('g'), sv('g'), sv('g')], r = rnd(6), th = walze(svg, '#2f9a48'), f = v => v.toFixed(1);
  G[0].append(sv('ellipse', { cx: cx + 3, cy: cy + 6, rx: rx + 1, ry: ry + 1, fill: '#000814', opacity: 0.4 }), sv('ellipse', { cx, cy, rx, ry, style: `fill:${kugel(svg, '#4fae5c')};stroke:#d4f4c0;stroke-width:1.6` }), sv('ellipse', { cx, cy, rx: rx - 4, ry: ry - 4, style: 'fill:none;stroke:#1a5a2c;stroke-width:2' }));
  G[2].append(sv('ellipse', { cx, cy, rx: rx - 7, ry: ry - 7, style: `fill:${rgrad(svg, [[0, '#d8f4b0'], [0.7, '#a4d878'], [1, '#6aa84a']], 0.42, 0.36, 0.7)};stroke:#1a5a2c;stroke-width:1` })); let d = ''; for (let i = 0; i < 60; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 0.88; d += `M${f(cx + Math.cos(a) * q * (rx - 9))} ${f(cy + Math.sin(a) * q * (ry - 9))}h.01`; } G[2].append(ml(d, '#4f8a38', 1.8, 'opacity:.7'), sv('ellipse', { cx: cx + rx * 0.52, cy: cy + ry * 0.45, rx: rx * 0.07, ry: ry * 0.1, style: 'fill:#fffbe8;stroke:#a8a070;stroke-width:.8' }));
  const h = Math.min(8, ry / 8), w = Math.min(20, rx / 6.4), top = S.map(([x, n]) => cy - n * h / 2); let l = ''; S.forEach(([x, n], i) => { if (!i) return; const p = S[i - 1][0]; [0.3, 0.7].forEach(q => { const y = cy + (q - 0.5) * Math.min(n, S[i - 1][1]) * h; l += `M${p} ${f(y)}Q${f((p + x) / 2)} ${f(y + (r() - 0.5) * 6)} ${x} ${f(y)}`; }); }); G[1].append(ml(l, '#14501f', h * 0.55), ml(l, '#2f9a48', h * 0.32));
  S.forEach(([x, n], i) => { for (let j = 0; j < n; j++) { const y = top[i] + j * h; G[1].append(sv('rect', { x: x - w, y, width: 2 * w, height: h * 0.86, rx: h * 0.43, style: `fill:${th};stroke:#0f3d1a;stroke-width:.8` })); } }); return G;
}
/* Mitochondrium im Schnitt: glatte Außenmembran, Innenmembran mit Falten (Cristae), Matrix */
function artMitochondrium(svg, g, cx, cy, rx, ry, n = 7) {
  g.append(sv('ellipse', { cx: cx + 3, cy: cy + 6, rx: rx + 1, ry: ry + 1, fill: '#000814', opacity: 0.4 }), sv('ellipse', { cx, cy, rx, ry, style: `fill:${kugel(svg, '#f0885c')};stroke:#6a2410;stroke-width:1.2` })); const a = rx - 6, b = ry - 6; let d = ''; const f = v => v.toFixed(1), N = 90, w = u => { const z = ((u * n) % 1 + 1) % 1; return z > 0.28 && z < 0.72 ? 1 - 0.95 * Math.pow(Math.sin(Math.PI * (z - 0.28) / 0.44), 0.5) : 1; };
  /* oben und unten versetzt eingestülpte Falten */
  const kante = (o, q) => { const P = []; for (let i = 0; i <= N; i++) { const u = i / N, x = cx + (o > 0 ? -1 : 1) * a * Math.cos(Math.PI * u), e = b * Math.sin(Math.PI * u); P.push([x, e]); } return P; };
  let p = `M${f(cx - a)} ${cy}`; const T = m => Math.sqrt(Math.max(0, 1 - ((m - cx) / a) ** 2)) * b, W = 2 * a / (n + 1);
  for (let i = 1; i <= n; i += 2) { const x = cx - a + i * W, y = cy - T(x), q = cy + b * 0.42; p += `Q${f(x - W * 0.75)} ${f(cy - T(x - W * 0.75) - 2)} ${f(x - 5)} ${f(y)}C${f(x - 3)} ${f(cy - b * 0.2)} ${f(x - 5)} ${f(q)} ${f(x)} ${f(q)}C${f(x + 5)} ${f(q)} ${f(x + 3)} ${f(cy - b * 0.2)} ${f(x + 5)} ${f(y)}`; } p += `Q${f(cx + a - 3)} ${f(cy - b * 0.5)} ${f(cx + a)} ${cy}`;
  for (let i = n - (n % 2 ? 1 : 0); i >= 1; i -= 2) { const x = cx - a + i * W, y = cy + T(x), q = cy - b * 0.42; p += `Q${f(x + W * 0.75)} ${f(cy + T(x + W * 0.75) + 2)} ${f(x + 5)} ${f(y)}C${f(x + 3)} ${f(cy + b * 0.2)} ${f(x + 5)} ${f(q)} ${f(x)} ${f(q)}C${f(x - 5)} ${f(q)} ${f(x - 3)} ${f(cy + b * 0.2)} ${f(x - 5)} ${f(y)}`; } p += `Q${f(cx - a + 3)} ${f(cy + b * 0.5)} ${f(cx - a)} ${cy}Z`;
  g.append(sv('path', { d: p, style: `fill:${rgrad(svg, [[0, '#ffe2c4'], [0.7, '#f2b48a'], [1, '#c8764a']], 0.42, 0.36, 0.7)};stroke:#a8381c;stroke-width:3;stroke-linejoin:round` }), sv('path', { d: p, style: 'fill:none;stroke:#ffd0b0;stroke-width:.8;stroke-linejoin:round' })); return g;
}
/* Rothirsch von der Seite, Blick nach rechts, Hufe bei y = 0, etwa 70 hoch; tief = gesenkter Kopf */
function artHirsch(svg, tief = 0) {
  const g = sv('g'), fl1 = grad(svg, [[0, '#a8683a'], [0.6, '#8a4e28'], [1, '#c89a6a']]), dk = '#5e341a', ink = '#241208', kopf = sv('g', { transform: tief ? 'translate(17 27) rotate(40 28 -64)' : '' });
  g.append(groundShadow(svg, 0, 0, 34, 4)); [[-17, 0.85], [17, 0.85]].forEach(([x]) => g.append(sv('path', { d: ribbon([[x, -30], [x - 1, -16], [x + 1, -2]], u => lerp(3.4, 1.4, u), 5), fill: dk })));
  shaped(g, 'M-27 -40C-26 -48 -14 -50 0 -48C12 -47 20 -52 26 -48C31 -42 28 -32 22 -29C10 -25 -12 -26 -22 -28C-28 -30 -29 -35 -27 -40Z', fl1, [sv('ellipse', { cx: -27, cy: -38, rx: 6, ry: 8, fill: '#f0dcb8' })], ink, 1); [[-22, 0], [22, 1]].forEach(([x]) => { shaped(g, ribbon([[x, -34], [x - (x < 0 ? 3 : 0), -17], [x + 0.5, -2]], u => lerp(5.4, 1.6, u), 6), fl1, [], ink, 0.8); g.append(sv('path', { d: `M${x - 2} -3h5l1 3h-6z`, fill: '#1a0e06' })); });
  g.append(kopf); const hf = grad(svg, [[0, '#8a4e28'], [1, '#5e341a']]);
  if (tief) { const hals = sv('g'); g.insertBefore(hals, kopf); shaped(hals, 'M2 -49C16 -52 30 -50 42 -44C50 -42 54 -36 52 -30C46 -26 40 -27 35 -28C30 -27 26 -25 22 -25C12 -27 4 -36 2 -49Z', hf, [ml('M28 -34l1 7M34 -36l1 7M40 -36l1 7M23 -33l0 7M30 -44l5 5M20 -45l4 6M38 -42l4 5', '#3e2010', 1, 'opacity:.7')], ink, 0.9); }
  else shaped(kopf, 'M8 -47C16 -50 20 -60 27 -67L37 -60C35 -52 33 -44 29 -36C24 -30 12 -32 8 -47Z', hf, [ml('M20 -40l-1 7M24 -38l0 7M28 -40l1 6M22 -46l-1 6M27 -48l1 6', '#3e2010', 1, 'opacity:.7')], ink, 0.9);
  const gw = d => { kopf.append(ml(d, ink, 3), ml(d, '#c8a070', 1.8)); }; gw('M29 -68C24 -76 18 -80 19 -92M22 -77L31 -82M19 -84L26 -91M19 -92l-5 -5M19 -92l3 -6'); gw('M32 -68C35 -78 42 -80 43 -90M34 -75L43 -77M40 -82L48 -86M43 -90l-2 -6M43 -90l5 -4');
  shaped(kopf, 'M24 -66C26 -71 33 -71 37 -67C42 -64 48 -60 49 -57C48 -54 44 -53 40 -54C34 -54 26 -57 24 -66Z', fl1, [], ink, 0.9); kopf.append(sv('ellipse', { cx: 48, cy: -57, rx: 2, ry: 1.7, fill: '#140a06' }), sv('path', { d: 'M25 -67C19 -70 15 -68 14 -65C18 -62 23 -62 26 -64Z', style: `fill:#a8683a;stroke:${ink};stroke-width:.7` })); artEye(kopf, 34, -64, 1.7, '#2a1408'); return g;
}
/* Löwe mit Mähne von der Seite, Blick nach rechts, Pfoten bei y = 0 */
function artLoewe(svg, g) {
  const f = grad(svg, [[0, '#d8a85c'], [0.7, '#c08a40'], [1, '#e8cc94']]), ink = '#2e1a08', m = rgrad(svg, [[0, '#a8622a'], [0.6, '#6e3a16'], [1, '#3e1e0a']], 0.45, 0.4, 0.65); g.append(groundShadow(svg, 0, 0, 52, 5));
  g.append(ml('M-40 -44C-58 -46 -62 -28 -54 -18', ink, 4.4), ml('M-40 -44C-58 -46 -62 -28 -54 -18', '#c08a40', 3), sv('ellipse', { cx: -53, cy: -15, rx: 4, ry: 5.4, fill: '#4a260e' })); [[-26, 1], [24, 0]].forEach(([x]) => g.append(sv('path', { d: ribbon([[x, -30], [x + 1, -14], [x + 3, -2]], u => lerp(7, 3, u), 5), fill: '#8a5e28' })));
  shaped(g, 'M-42 -40C-42 -52 -26 -54 -8 -52C10 -50 26 -56 34 -48C40 -38 34 -24 24 -22C4 -18 -22 -20 -36 -24C-42 -28 -43 -34 -42 -40Z', f, [], ink, 1.1); [[-34, 0], [32, 0]].forEach(([x]) => { shaped(g, ribbon([[x, -34], [x - (x < 0 ? 4 : 0), -16], [x + 2, -3]], u => lerp(9, 3.4, u), 6), f, [], ink, 0.9); g.append(sv('ellipse', { cx: x + 5, cy: -2.6, rx: 6.6, ry: 3, style: `fill:#d8a85c;stroke:${ink};stroke-width:.8` })); });
  const r = rnd(7); let d = '', e = ''; for (let i = 0; i < 90; i++) { const a = r() * 6.283, q = 12 + r() * 11, x = 40 + Math.cos(a) * q, y = -52 + Math.sin(a) * q * 1.12, h = `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * 5 - 2).toFixed(1)} ${(Math.sin(a) * 5 + 3).toFixed(1)}`; if (i % 2) d += h; else e += h; } g.append(sv('ellipse', { cx: 40, cy: -51, rx: 23, ry: 26, style: `fill:${m};stroke:${ink};stroke-width:1` }), ml(d, '#c8803a', 1.4, 'opacity:.75'), ml(e, '#2e1406', 1.4, 'opacity:.6'));
  shaped(g, 'M36 -62C44 -68 54 -64 57 -57C64 -55 67 -50 65 -46C60 -40 48 -38 42 -43C36 -48 33 -56 36 -62Z', f, [sv('path', { d: 'M54 -46C60 -47 64 -47 66 -49V-38H50Z', fill: '#f4e2c0' })], ink, 1); g.append(sv('path', { d: 'M62 -55l5 2l-3 3z', fill: '#2e1408' }), ml('M64 -50C62 -46 58 -45 54 -46', ink, 1), sv('path', { d: 'M54 -45C58 -44 62 -45 63 -47L60 -40Z', fill: '#7a1a1a' }), sv('path', { d: 'M61 -47l-1 4l-1.4 -3.6z', fill: '#fff' }), sv('circle', { cx: 37, cy: -65, r: 4.4, style: `fill:#c08a40;stroke:${ink};stroke-width:.8` })); artEye(g, 53, -57, 2, '#c98a1a'); return g;
}