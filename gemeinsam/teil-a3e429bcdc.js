'use strict';/*teil*/

/* OCHS: liegendes Rind von der Seite (Blick nach links), Boden bei y = 0 */
function OCHS(s) {
  const f = LG(s, [[0, '#6a4a30'], [.6, '#8a6440'], [1, '#5a3c24']]), d = '#3a2618';
  return `<ellipse cx="2" cy="1" rx="40" ry="3.4" fill="#000" opacity=".3"/>`
    + `<path d="M-30 -18C-24 -32 4 -36 22 -32C36 -29 42 -18 40 -8C38 -2 30 0 20 0H-24C-32 0 -34 -8 -30 -18Z" fill="${f}"/>`
    + `<path d="M-22 -2C-16 -6 -6 -7 2 -4L4 0H-24Z" fill="${d}" opacity=".4"/><path d="M-10 -30C0 -33 14 -33 24 -30" stroke="#a88050" stroke-width="1.4" fill="none" opacity=".5"/>`
    + `<path d="M38 -12C44 -10 46 -4 44 2" stroke="${d}" stroke-width="1.6" fill="none"/>`
    /* Kopf mit Hörnern, nach links unten zum Kind geneigt */
    + `<path d="M-26 -26C-32 -30 -40 -28 -46 -22C-50 -18 -52 -12 -50 -8C-48 -5 -44 -5 -41 -7C-36 -10 -30 -14 -24 -16Z" fill="${f}"/>`
    + `<path d="M-50 -10C-52 -7 -49 -4.6 -45.6 -5.4C-43.6 -6 -43 -8 -44.2 -9.6Z" fill="#c8a688"/><circle cx="-48" cy="-8.4" r=".7" fill="#2a1a10"/>`
    + `<circle cx="-40" cy="-21" r="1.2" fill="#1a1008"/><circle cx="-39.6" cy="-21.4" r=".35" fill="#fff"/>`
    + `<path d="M-36 -27C-38 -32 -34 -36 -29 -36C-32 -34 -33 -31 -32 -27.4Z" fill="#e8dcc0"/><path d="M-41 -25C-46 -28 -48 -33 -45 -36C-45 -32 -43 -29 -39 -26.6Z" fill="#d8ccb0"/>`
    + `<path d="M-31 -24C-27 -28 -24 -26 -25 -22Z" fill="#5a3c24"/>`;
}
/* KRIPPE_KIND: Futterkrippe aus Holz mit Stroh, darin das gewickelte Kind; Boden bei y = 0, Mitte bei x = 0 */
function KRIPPE_KIND(s) {
  const h = LG(s, [[0, '#8a6038'], [1, '#5a3c20']]);
  return `<ellipse cx="0" cy="1" rx="26" ry="3" fill="#000" opacity=".3"/><path d="M-16 0L-8 -12M16 0L8 -12M-14 0L-4 -12M14 0L4 -12" stroke="#4a3018" stroke-width="2.4" stroke-linecap="round"/>`
    + `<path d="M-19 -22L19 -22L15 -11L-15 -11Z" fill="${h}"/><path d="M-19 -22H19" stroke="#a87a48" stroke-width="1.4"/><path d="M-14 -17H14" stroke="#3a2412" stroke-width=".6" opacity=".5"/>`
    + Array.from({ length: 22 }, (_, i) => { const x = -18 + i * 1.7, a = (i * 37 % 11) - 5; return `<path d="M${x.toFixed(1)} -21.6l${(a * .5).toFixed(1)} -3.4" stroke="${i % 3 ? '#e0c070' : '#c8a050'}" stroke-width=".7" stroke-linecap="round"/>`; }).join('')
    /* Kind in Windeln, Kopf links, schlafend */
    + `<path d="M-6 -27.6C-4 -31 8 -31.4 11.6 -28.2C13 -26.4 11.6 -24 8 -23.6H-5C-7 -24 -7.4 -26 -6 -27.6Z" fill="#f8f2e4"/><path d="M-2 -30.4L-1 -23.8M3 -30.8L4 -23.8M8 -30L8.6 -24" stroke="#d8ccb4" stroke-width=".6"/>`
    + `<circle cx="-8.4" cy="-27" r="3.9" fill="#f0c8a0"/><path d="M-12.2 -27.6C-12.4 -30.6 -10 -31.6 -8 -31.2C-6.4 -31 -5 -30 -4.8 -28.6C-6.6 -29.6 -8.6 -30 -10 -29.4C-11 -29 -11.8 -28.4 -12.2 -27.6Z" fill="#6a4426"/>`
    + `<path d="M-10.2 -26.4q.8 .5 1.6 0M-7.4 -26.6q.7 .5 1.4 0" stroke="#5a3a28" stroke-width=".4" fill="none"/><path d="M-8.8 -24.6q.6 .3 1.2 0" stroke="#c07a68" stroke-width=".4" fill="none"/>`;
}
/* HEILIGE_FAMILIE: Stall mit Felswand, Maria auf dem Strohballen, das Kind in der Krippe, Josef mit Stab und Lampe, Ochs und Esel.
   (x, y) = Boden in der Mitte der Krippe, k = Größe (k = 1: Erwachsene etwa 100 hoch). glanz: Licht vom Kind */
function HEILIGE_FAMILIE(s, x, y, k, o = {}) {
  const G = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  const hint = sv('g', {}); G.append(hint);
  /* Licht vom Kind */
  hint.innerHTML = `<circle cx="0" cy="-30" r="${o.glanz || 110}" fill="${RG(s, [[0, '#fff2c8', .9], [.2, '#ffe0a0', .55], [.55, '#f0b060', .18], [1, '#e09040', 0]])}"/>`
    + `<g transform="translate(-22 -22) scale(.5)">${ESEL3(s)}</g>` + `<g transform="translate(48 -12) scale(.78)">${OCHS(s)}</g>`;
  /* Maria: sitzt auf dem Strohballen, blauer Mantel, offenes langes Haar, Blick und Hände zum Kind */
  const ballen = sv('g', {}); ballen.innerHTML = `<path d="M-58 0V-14C-58 -16 -56 -17 -54 -17H-30C-28 -17 -26 -16 -26 -14V0Z" fill="#c8a050"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${-57 + i * 2.6} -16l${(i % 3) - 1} 15" stroke="#a88038" stroke-width=".5"/>`).join('') + `<path d="M-58 -9H-26" stroke="#8a6428" stroke-width="1"/>`;
  G.append(ballen);
  const m = SEITENFIG({ kleid: '#c8b89a', rock: '#c8b89a', umhang: '#3a5a9a', hair: 'lang', hairC: '#4a2e1c', skin: '#e0b088', nase: .95, ks: .92, borte: '#e8d8b0', guertel: '#8a6a3a' });
  const MJ = m.pose({ hip: [0, -17], sp: [10, 14, 12], head: 16, ankleF: 17, ankleB: 14, wristF: [24, -42], wristB: [21, -44], openF: 1 });
  /* langes offenes Haar über den Rücken; blauer Mantel auch über dem Schoß */
  const ha = MENSCH.sv('g', {}); ha.innerHTML = `<path d="M-7.4 -3C-9.4 4 -9.6 13 -8 21C-6.6 23.4 -3.4 23 -2.2 20.8C-3.4 15 -3.2 8 -2.4 2.6C-3.6 1 -5.6 -1.4 -7.4 -3Z" fill="#4a2e1c"/><path d="M-6.4 2C-7.2 8 -7 14 -6 19" stroke="#6a4a30" stroke-width=".5" fill="none"/>`;
  m.headG.prepend(ha);
  const H = MJ.H, K = MJ.KF, mschoss = MENSCH.sv('path', { d: `M${H[0] - 9} ${H[1] - 6}C${H[0] - 10} ${H[1] + 4} ${H[0] - 6} ${H[1] + 7} ${H[0]} ${H[1] + 6}L${K[0] + 3} ${K[1] + 2}C${K[0] + 5} ${K[1] + 8} ${K[0] + 3} ${K[1] + 14} ${K[0] - 2} ${K[1] + 15}C${K[0] - 8} ${K[1] + 6} ${H[0] + 4} ${H[1] + 14} ${H[0] - 6} ${H[1] + 13}Z`, fill: '#3a5a9a' });
  m.gLegs.append(mschoss); m.gLegs.append(MENSCH.sv('path', { d: `M${H[0] + 2} ${H[1] + 8}L${K[0] - 1} ${K[1] + 6}`, stroke: '#24407a', 'stroke-width': .8, fill: 'none' }));
  const mw = sv('g', { transform: 'translate(-40 0) scale(.94)' }); mw.append(m); G.append(mw);
  /* Josef: steht rechts, wendet sich dem Kind zu, Stab in der Hand, Lampe in der anderen */
  const j = SEITENFIG({ kleid: '#7a5a3a', rock: '#6a4e34', umhang: '#5a6a4a', bart: '#3e3228', bartS: 'voll', hairC: '#3e3228', skin: '#c89070', alter: .35, nase: 1.15, guertel: '#3a2a1a' });
  const J = j.pose({ sp: [8, 12, 12], head: 18, wristF: [13, -58], wristB: [18, -50] });
  const stab = MENSCH.sv('path', { d: STAB(J, 0), stroke: '#6a4a2a', 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }); j.gArm.prepend(stab);
  const L = J.WB, lampe = MENSCH.sv('g', {}); lampe.innerHTML = `<path d="M${L[0]} ${L[1] + 1}v4" stroke="#5a3a20" stroke-width=".5"/><path d="M${L[0] - 4} ${L[1] + 7}c0 -2.4 3 -2.8 5.4 -2.4l2.6 -1.2c-.4 1.6 -1.2 2.4 -2.4 2.8c.8 1.6 -.8 2.4 -3.2 2.4c-1.6 0 -2.4 -.4 -2.4 -1.6Z" fill="#b07a48"/><circle cx="${L[0] + 4.6}" cy="${L[1] + 3.6}" r="3" fill="#ffd27a" opacity=".5"/><path d="M${L[0] + 4.4} ${L[1] + 4.6}q-.8 -2 .2 -3.6q.8 1.6 -.2 3.6Z" fill="#fff0b0"/>`;
  j.gBack.append(lampe);
  const jw = sv('g', { transform: 'translate(36 0) scale(-1 1)' }); jw.append(j); G.append(jw);
  const kr = sv('g', {}); kr.innerHTML = KRIPPE_KIND(s); G.append(kr);
  /* warmer Schein auf den Gestalten */
  const sch = sv('g', { style: 'pointer-events:none' }); sch.innerHTML = `<ellipse cx="0" cy="-30" rx="70" ry="50" fill="${RG(s, [[0, '#ffd890', .35], [1, '#ffc060', 0]])}" style="mix-blend-mode:screen"/>`; G.append(sch);
  s.append(G); return G;
}
Object.assign(SZ, {
  stall(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, 'Ein Stall in einer Felshöhle bei Betlehem in der Nacht. Maria sitzt auf einem Strohballen und schaut auf ihr Kind, das in Windeln gewickelt in einer Futterkrippe liegt. Josef steht daneben mit Stab und Öllampe. Ochs und Esel sind ganz nah. Vom Kind geht ein warmes Licht aus.');
    const rf = RND(77); rf(); put(s, `<rect width="${W}" height="${H}" fill="#2a2018"/>` + Array.from({ length: 70 }, () => { const x = rf() * W, y = rf() * 200, a = 14 + rf() * 30, b = 10 + rf() * 18, n = 7;
        return `<path d="M${Array.from({ length: n }, (_, q) => { const an = q / n * 6.283, rr = .75 + rf() * .35; return `${(x + Math.cos(an) * a * rr).toFixed(1)} ${(y + Math.sin(an) * b * rr).toFixed(1)}`; }).join('L')}Z" fill="${['#4a3a2c', '#423428', '#54422e', '#3a2e22', '#5a4632'][Math.floor(rf() * 5)]}"/><path d="M${(x - a * .6).toFixed(1)} ${(y - b * .5).toFixed(1)}q${(a * .5).toFixed(1)} ${(-b * .4).toFixed(1)} ${(a * 1.1).toFixed(1)} 0" stroke="#7a6248" stroke-width=".8" fill="none" opacity=".5"/>`; }).join('')
      + `<path d="M0 0H420V40C380 30 340 24 300 30C260 36 230 20 200 26C160 34 120 22 80 30C40 38 20 30 0 34Z" fill="#120c08"/>`
      + `<path d="M40 196V40M380 196V40" stroke="#3a2614" stroke-width="10"/><path d="M20 46C120 36 300 36 400 46" stroke="#2a1a0c" stroke-width="9" fill="none"/>`
      + `<path d="M0 196H420V230H0Z" fill="${LG(s, [[0, '#4a3a22'], [1, '#2a2014']])}"/>` + Array.from({ length: 90 }, (_, i) => { const x = (i * 47.3) % 420, yy = 198 + (i * 13.7) % 30; return `<path d="M${x.toFixed(1)} ${yy.toFixed(1)}l${(i % 5 - 2) * 1.6} -1.4" stroke="#b89048" stroke-width=".6" opacity=".6"/>`; }).join(''));
    HEILIGE_FAMILIE(s, 214, 206, 1.62, { glanz: 120 });
    put(s, `<rect width="${W}" height="${H}" fill="${RG(s, [[0, '#000', 0], [.55, '#000', .1], [1, '#000', .62]], .5, .62, .75)}"/>`, { style: 'pointer-events:none' });
    ctx.cap(o.cap || 'Maria legte ihn in eine Krippe, weil in der Herberge kein Platz für sie war (nach Lk 2,7).');
    return s;
  },
});

/* STERNDEUTER: drei verschiedene Männer aus dem Osten (alt mit weißem Bart, dunkelhäutig mittleren Alters, jung), in kostbaren Gewändern, ohne Krone.
   Gibt drei Figuren (Blick nach rechts) mit .geh(phase) für den Schritt; die erste trägt eine Laterne, die anderen ihre Gaben. */
function STERNDEUTER(s) {
  const T = [
    { kleid: '#5a2a6a', rock: '#5a2a6a', umhang: '#c8a048', bart: '#e8e4dc', bartS: 'voll', hairC: '#e8e4dc', skin: '#d4a07a', alter: .9, nase: 1.2, borte: '#e0c060', guertel: '#c8a048', gabe: 'laterne' },
    { kleid: '#1e5a4a', rock: '#1e5a4a', umhang: '#8a2a2a', bart: '#1a1410', bartS: 'kurz', hairC: '#1a1410', skin: '#7a4a2e', nase: 1.05, borte: '#e0c060', guertel: '#e0c060', gabe: 'kasten' },
    { kleid: '#8a3a24', rock: '#8a3a24', umhang: '#2a3a7a', hairC: '#3a2616', skin: '#e0b088', nase: .95, ks: .88, borte: '#f0e0b0', guertel: '#d8b050', gabe: 'gefaess' }];
  return T.map((o, i) => { const g = SEITENFIG(o), it = MENSCH.sv('g', {}); g.gArm.append(it);
    g.geh = ph => { const a = Math.sin(ph), J = g.pose({ sp: [4, 5, 4], head: 2, ankleF: 7 * a, ankleB: -7 * a, wristF: o.gabe === 'laterne' ? [10, -60] : [14, -62], wristB: o.gabe === 'laterne' ? [4, -50] : [12, -60] }), W = J.WF;
      it.innerHTML = o.gabe === 'laterne' ? `<path d="M${W[0] + 1} ${W[1]}v-6M${W[0] + 1} ${W[1] - 6}h3v3" stroke="#6a4a20" stroke-width=".7" fill="none"/><circle cx="${W[0] + 4}" cy="${W[1] + 1}" r="7" fill="#ffd27a" opacity=".35"/><path d="M${W[0] + 1.6} ${W[1] - 3}h5l-.8 7h-3.4Z" fill="#c89838"/><path d="M${W[0] + 2.6} ${W[1] - 1.4}h3l-.4 4h-2.2Z" fill="#fff2b0"/>`
        : o.gabe === 'kasten' ? `<path d="M${W[0] - 3} ${W[1] - 5}h9v6h-9Z" fill="#c8a048"/><path d="M${W[0] - 3} ${W[1] - 5}l1.4 -2.2h6.2l1.4 2.2Z" fill="#e8c860"/><circle cx="${W[0] + 1.5}" cy="${W[1] - 2}" r=".8" fill="#8a2a2a"/>`
        : `<path d="M${W[0]} ${W[1] - 1}c-3 0 -3.6 -3 -2.6 -5.6l1 -2.4h3.2l1 2.4c1 2.6 .4 5.6 -2.6 5.6Z" fill="#e8dcc8"/><path d="M${W[0] - 1.6} ${W[1] - 9}h3.2v-1.6h-3.2Z" fill="#c8a048"/>`; return J; };
    g.geh(i); return g; });
}

/* ===== Zollstelle am Stadttor (Kafarnaum): Bühne mit Menschen. Gibt Orte für Münzen zurück ===== */
function ZOLLSTELLE(ctx, s, W, H) {
  const r = RND(91); r();
  put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#7ea4da'], [.45, '#b2cdec'], [.8, '#ebe8de'], [1, '#f4e8cc']])}"/>`
    + `<circle cx="40" cy="26" r="160" fill="${RG(s, [[0, '#ffffff', .8], [.3, '#f6f8fc', .4], [1, '#ffffff', 0]])}"/><circle cx="40" cy="26" r="9" fill="#fffdf2"/>`
    + `<path d="M0 118C60 100 130 104 200 108S340 96 420 104V140H0Z" fill="#b8a2b8" opacity=".55"/>`
    /* Stadtmauer mit Tor und Turm links, Mauer nach hinten rechts */
    + QUADERWAND(s, 150, W, 150, 46, 5) + `<path d="M150 104H420" stroke="#c2ad84" stroke-width="3"/>` + Array.from({ length: 22 }, (_, i) => `<rect x="${152 + i * 12.4}" y="98" width="7" height="7" fill="#d2be96"/>`).join('')
    + QUADERWAND(s, 0, 140, 172, 140, 9, ['#e2d2aa', '#d6c49c', '#cbb890', '#ecdcb6']) + Array.from({ length: 10 }, (_, i) => `<rect x="${2 + i * 14}" y="24" width="9" height="9" fill="#dccaa2"/>`).join('')
    + `<path d="M40 172V104a30 30 0 0 1 60 0V172Z" fill="${LG(s, [[0, '#2a2018'], [1, '#3a2e22']])}"/><path d="M36 172V104a34 34 0 0 1 68 0V172" fill="none" stroke="#b8a074" stroke-width="3"/>`
    + `<path d="M0 172H420V260H0Z" fill="${LG(s, [[0, '#d8c49a'], [1, '#c4ac80']])}"/>` + Array.from({ length: 40 }, () => { const x = r() * W, y = 176 + r() * 32; return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(1 + r() * 2.4).toFixed(1)}" ry="${(.6 + r()).toFixed(1)}" fill="#a8906a" opacity=".55"/>`; }).join('')
    + `<path d="M140 172C170 176 200 186 230 210H120C126 196 132 182 140 172Z" fill="#e6d6b0" opacity=".6"/>`);
  /* Wartende im Tor: Frau mit Korb, Bauer mit Kind */
  const fig = (o, P, x, y, k, f = 1) => { const g = SEITENFIG(o), J = g.pose(P), w = sv('g', { transform: `translate(${x} ${y}) scale(${k * f} ${k})` }); w.append(g); s.append(w); return [g, J]; };
  { const [g, J] = fig({ kleid: '#6a7a44', rock: '#6a7a44', hair: 'zopf', hairC: '#3a2616', skin: '#d4a07a', ks: .88, borte: '#e0c890' }, { sp: [0, 1, 2], head: 2, wristF: [10, -48], wristB: [4, -50] }, 76, 170, .62);
    const k = MENSCH.sv('g', {}); k.innerHTML = `<path d="M${J.WF[0] - 6} ${J.WF[1] - 2}h14l-2 9h-10Z" fill="#a8844a"/><path d="M${J.WF[0] - 6} ${J.WF[1] - 2}q7 -6 14 0" stroke="#7a5a2a" stroke-width=".9" fill="none"/><circle cx="${J.WF[0] - 2}" cy="${J.WF[1] - 3}" r="2" fill="#6a2a4a"/><circle cx="${J.WF[0] + 2}" cy="${J.WF[1] - 3.4}" r="2" fill="#7a3a5a"/><circle cx="${J.WF[0] + 5}" cy="${J.WF[1] - 2.6}" r="1.8" fill="#5a7a2a"/>`; g.gArm.append(k); }
  fig({ kleid: '#8a5a3a', rock: '#7a4a2a', bart: '#4a3424', bartS: 'kurz', hairC: '#4a3424', skin: '#b87a54', nase: 1.1 }, { sp: [2, 2, 2], head: 0, wristF: [6, -50], wristB: [2, -50] }, 94, 170, .64);
  fig({ kleid: '#4a6a8a', hairC: '#2e1e12', skin: '#b87a54', ks: 1 }, { sp: [0, 0, 0], head: -6, wristF: [4, -50], wristB: [-4, -50] }, 108, 172, .46);
  /* Zollstand: Sonnendach aus gestreiftem Tuch auf zwei Stangen */
  put(s, `<path d="M176 172V76M300 172V80" stroke="#6a4a2a" stroke-width="3"/>`
    + `<path d="M168 76Q238 66 308 80L304 92Q238 80 172 90Z" fill="${LG(s, [[0, '#c84a3a'], [1, '#a83a2e']])}"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${180 + i * 22} ${76 - (i < 3 ? i : 5 - i) * .6}l${-1} 13" stroke="#f0e2c0" stroke-width="4" opacity=".85"/>`).join('')
    + `<path d="M172 90Q238 80 304 92" stroke="#7a2a20" stroke-width="1" fill="none"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${174 + i * 10.4} ${89.6 - Math.sin(i / 12 * Math.PI) * 5}q2 4 4 0" fill="#c84a3a"/>`).join(''));
  /* römischer Wächter rechts hinter dem Stand: Helm mit Busch, Speer, Schild */
  { const [g, J] = fig({ kleid: '#a83a2e', rock: '#a83a2e', helm: 1, busch: '#b8302a', skin: '#e0b088', hairC: '#3a2616', ks: .9, guertel: '#6a4a2a', borte: '#d8b050' }, { sp: [0, 0, 2], head: -6, wristF: [8, -66], wristB: [6, -50] }, 330, 176, .86, -1);
    const sp = MENSCH.sv('g', {}); sp.innerHTML = `<path d="M${J.WF[0] + .6} ${J.WF[1] + 50}L${J.WF[0] - 1.4} ${J.WF[1] - 46}" stroke="#7a5a34" stroke-width="1.4"/><path d="M${J.WF[0] - 1.4} ${J.WF[1] - 46}l-1.6 -6 2.6 1.6 1.8 -1Z" fill="#c8ccd4"/>`; g.gArm.prepend(sp);
    const sch = MENSCH.sv('g', {}); sch.innerHTML = `<rect x="${J.WB[0] - 10}" y="${J.WB[1] - 14}" width="12" height="30" rx="2" fill="#a8302a"/><rect x="${J.WB[0] - 10}" y="${J.WB[1] - 14}" width="12" height="30" rx="2" fill="none" stroke="#d8b050" stroke-width="1.2"/><circle cx="${J.WB[0] - 4}" cy="${J.WB[1] + 1}" r="2.4" fill="#d8b050"/>`; g.gBack.append(sch); }
  /* Kiste für Rom: Holz mit Eisenbändern und Adler */
  put(s, `<ellipse cx="350" cy="174" rx="36" ry="4" fill="#5a4630" opacity=".3"/><path d="M318 146h64v26h-64Z" fill="${LG(s, [[0, '#8a5a30'], [1, '#5a3a1e']])}"/><path d="M316 140q34 -10 68 0v8h-68Z" fill="#7a4e28"/>`
    + `<path d="M330 140v32M370 140v32" stroke="#4a4a50" stroke-width="3"/><path d="M316 148h68" stroke="#4a4a50" stroke-width="2"/><path d="M344 156c2 -4 4 -5 6 -5s4 1 6 5l-3 -1 -3 3 -3 -3Z" fill="#d8b050"/><text x="350" y="168" text-anchor="middle" style="font:700 6.5px var(--f-display);fill:#e8d090;letter-spacing:.08em">SPQR</text>`);
  /* Zöllner hinter dem Tisch auf dem Hocker, wohlhabend gekleidet, mit Wachstafel; vor ihm eine Waage */
  put(s, `<path d="M254 150h22v3h-22ZM256 153l-2 19M274 153l2 19" stroke="#5a3a1e" stroke-width="2" fill="#6a4a2a"/>`);
  { const [g, J] = fig({ kleid: '#5058b0', rock: '#5058b0', umhang: '#7a2a5a', bart: '#2e1e12', bartS: 'kurz', hairC: '#2e1e12', skin: '#d4a07a', nase: 1.2, borte: '#d8b050', guertel: '#d8b050' },
      { hip: [0, -27], sp: [6, 8, 6], head: 8, ankleF: 17, ankleB: 13, wristF: [26, -44], wristB: [22, -46], openF: 1 }, 266, 172, .92, -1);
    const ta = MENSCH.sv('g', {}); ta.innerHTML = `<path d="M${J.WB[0] - 2} ${J.WB[1] - 6}l9 -2 2 8 -9 2Z" fill="#8a6a3a"/><path d="M${J.WB[0] - 1} ${J.WB[1] - 5}l7 -1.6 1.5 6 -7 1.6Z" fill="#3a3022"/>`; g.gBack.append(ta); }
  /* Händler mit Träger, links vor dem Tisch */
  { const [g, J] = fig({ kleid: '#7a6a3a', rock: '#6a5a30', umhang: '#4a6a5a', bart: '#c4beb2', bartS: 'voll', hairC: '#c4beb2', skin: '#c48a62', alter: .8, nase: 1.3, guertel: '#3a2a1a', borte: '#c8a048' },
      { sp: [6, 8, 8], head: 4, wristF: [26, -62], wristB: [16, -56], ankleF: 5, ankleB: -3 }, 158, 176, .9);
    const b = MENSCH.sv('g', {}); b.innerHTML = `<path d="M${J.WB[0] - 3} ${J.WB[1]}c-2 4 -1 9 3 10c4 1 6 -3 5 -7c-.6 -2 -2 -3 -4 -3Z" fill="#8a5a30"/>`; g.gBack.append(b); }
  { const [g, J] = fig({ kleid: '#a87a4a', rock: '#8a6a3a', hairC: '#1e1410', skin: '#a86e4a', ks: .92, nase: 1 }, { sp: [12, 16, 12], head: 4, wristF: [6, -84], wristB: [-2, -80], ankleF: 6, ankleB: -6 }, 124, 178, .86);
    const sa = MENSCH.sv('path', { d: `M${J.WF[0] - 14} ${J.WF[1] - 2}C${J.WF[0] - 22} ${J.WF[1] + 10} ${J.WF[0] - 14} ${J.WF[1] + 30} ${J.WF[0] + 2} ${J.WF[1] + 28}C${J.WF[0] + 12} ${J.WF[1] + 24} ${J.WF[0] + 8} ${J.WF[1] + 2} ${J.WF[0] + 2} ${J.WF[1] - 2}Z`, fill: '#c8b08a' }); g.gBack.append(sa); }
  /* Tisch mit Tuch, Waage und Beutel */
  put(s, `<ellipse cx="236" cy="174" rx="66" ry="4" fill="#5a4630" opacity=".3"/><path d="M184 132H290V172H184Z" fill="${LG(s, [[0, '#e8dcc0'], [1, '#c8b890']])}"/><path d="M184 132H290V138H184Z" fill="#f4ead4"/><path d="M184 160H290" stroke="#a83a2e" stroke-width="3"/><path d="M200 138v34M274 138v34" stroke="#b8a880" stroke-width=".8"/>`
    + `<path d="M226 132v-22M214 112h24" stroke="#8a6a2a" stroke-width="1.2"/><path d="M214 112l-4 10h8ZM238 112l-4 10h8Z" stroke="#8a6a2a" stroke-width=".5" fill="none"/><path d="M209 122a5 2 0 0 0 10 0ZM233 122a5 2 0 0 0 10 0Z" fill="#c8a048"/>`
    + `<ellipse cx="282" cy="132" rx="9" ry="2" fill="#000" opacity=".25"/><path d="M274 131c-3 -8 0 -14 5 -15h6c5 1 8 7 5 15Z" fill="#7a4a24"/><path d="M278 116q4 -4 8 0" stroke="#4a2a12" stroke-width="1.2" fill="none"/>`);
  return { tisch: [192, 126], rom: [334, 144], beutel: [282, 124] };
}

/* ===== Hilfen für erzählende Szenen ===== */
/* FIGUR: SEITENFIG in einer Hülle; .at(x, y, k, blickLinks), .p(P) setzt die Haltung, .geh(phase, extra) Gehschritt */
function FIGUR(parent, o) { const dv = o.psi != null, g = dv ? DREIVIERTEL(o) : SEITENFIG(o), w = sv('g', {}); w.append(g); parent.append(w);
  const F = { g, w, J: null, at(x, y, k, links) { w.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(links ? -k : k).toFixed(3)} ${k.toFixed(3)})`); return F; },
    p(P) { F.J = g.pose(dv ? Object.assign({ psi: o.psi }, P) : P); return F; }, geh(ph, P = {}) { const a = Math.sin(ph); return F.p(Object.assign({ sp: [4, 5, 4], head: 2, ankleF: 7 * a, ankleB: -7 * a, wristF: [12 + 4 * a, -50], wristB: [6 - 4 * a, -50] }, P)); } };
  return F; }
/* liegende Figur: auf der Seite, dem Betrachter zugewandt, leicht gekrümmt, Knie angewinkelt, Kopf links auf dem Boden, Augen geschlossen.
   Eigens gezeichnet (nicht gekippt), damit Füße und Glieder natürlich auf dem Boden liegen. Boden y = 0, Länge etwa 100 bei Größe 1. */
function LIEGEND(parent, o) {
  const w = sv('g', {}); parent.append(w); const sk = o.skin || '#d4a07a', kl = o.kleid || '#6a7a9a', hc = o.hairC || '#3a2616', bt = o.bart || hc;
  const dk = (c, f) => { const n = parseInt(c.slice(1), 16), m = v => Math.round(Math.max(0, Math.min(255, v * f))).toString(16).padStart(2, '0'); return '#' + m(n >> 16) + m(n >> 8 & 255) + m(n & 255); };
  w.innerHTML = `<ellipse cx="2" cy="1" rx="54" ry="3.2" fill="#000" opacity=".25"/>`
    /* hinteres (oberes) Bein: Oberschenkel nach vorn, Knie stärker gebeugt, Fuß liegt seitlich */
    + `<path d="M8 -14C18 -16 26 -15 32 -12" stroke="${dk(kl, .82)}" stroke-width="9" stroke-linecap="round" fill="none"/>`
    + `<path d="M31 -12C38 -9 44 -6 49 -5" stroke="${dk(sk, .85)}" stroke-width="4.4" stroke-linecap="round" fill="none"/><path d="M48 -6.6C51 -7.2 54.6 -6.2 55.6 -4C56 -2.8 55 -2.2 53.6 -2.4L48 -3.2Z" fill="${dk(sk, .85)}"/><path d="M48.4 -6.4L55 -4.2" stroke="#5a3a1e" stroke-width=".8"/>`
    /* unteres Bein, gestreckter, liegt auf dem Boden */
    + `<path d="M8 -7C20 -6 30 -5 36 -4" stroke="${kl}" stroke-width="9" stroke-linecap="round" fill="none"/>`
    + `<path d="M35 -3.8C42 -3.6 48 -2.8 54 -2.4" stroke="${sk}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M53 -4.4C56.6 -4.8 60 -3.6 60.4 -1.6C60.6 -.6 59.6 0 58.2 0H53Z" fill="${sk}"/><path d="M53.4 -.2H60" stroke="#5a3a1e" stroke-width="1"/>`
    /* Rumpf in der Tunika, auf der Seite liegend: Schultern links, Hüfte rechts; Rücken oben */
    + `<path d="M-34 -6C-36 -14 -32 -22 -24 -23C-12 -24 2 -21 10 -18C16 -16 18 -10 16 -5C14 -1 8 0 -2 0H-28C-32 0 -34 -2 -34 -6Z" fill="${kl}"/>`
    + `<path d="M-30 -21C-16 -23 0 -21 10 -18C4 -20 -12 -22 -28 -19Z" fill="#fff" opacity=".12"/><path d="M-28 -1C-14 -2 0 -2 12 -4C8 0 -2 .4 -14 .4Z" fill="#000" opacity=".14"/>`
    + `<path d="M6 -20C7 -13 7 -6 5 0" stroke="${o.guertel || '#5a4028'}" stroke-width="2.4" fill="none"/>`
    /* unterer Arm unter dem Kopf nach vorn gestreckt */
    + `<path d="M-30 -4C-40 -2 -50 -1 -58 -1" stroke="${dk(sk, .9)}" stroke-width="3.8" stroke-linecap="round" fill="none"/>` + HAND_DV([-50, -1.2], [-58, -1], dk(sk, .9), -1)
    /* Kopf liegt auf dem Arm, Gesicht zum Betrachter, Augen geschlossen */
    + `<g transform="translate(-42 -9) rotate(-78)">`
    + `<ellipse cx="0" cy="0" rx="6.8" ry="8" fill="${sk}"/><path d="M-6.9 -1C-7.6 -9 6.6 -10.6 6.8 -2.4L4.6 -4.6Q0 -6.4 -4.6 -4.4Z" fill="${hc}"/>`
    + `<path d="M-2.9 -.4q1 .7 2 0M1 -.4q1 .7 2 0" stroke="#4a2a1a" stroke-width=".5" fill="none"/><path d="M-3.4 -2.4q1 -.6 2 0M.8 -2.4q1 -.6 2 0" stroke="${hc}" stroke-width=".6" fill="none"/>`
    + `<path d="M0 -.6L.6 2.4L-.6 2.6" stroke="#7a4a30" stroke-opacity=".5" stroke-width=".45" fill="none"/>`
    + `<path d="M-6.4 1C-6 5.6 -3 8.6 0 9C3 8.6 6 5.6 6.4 1L4.6 3.2C3 4.4 1.6 4 0 4.4C-1.6 4 -3 4.4 -4.6 3.2Z" fill="${bt}"/><path d="M-1.4 4.6q1.4 .5 2.8 0" stroke="#9a5a4a" stroke-width=".5" fill="none"/>`
    + `<path d="M-6.8 -.4c-1.4 -.4 -2 1.4 -1.4 2.6c.4 .8 1 1.2 1.6 1Z" fill="${sk}"/></g>`
    /* oberer Arm liegt kraftlos vor dem Körper, Hand auf dem Boden */
    + `<path d="M-24 -18C-18 -12 -16 -6 -18 -1" stroke="${kl}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M-18 -4C-20 -1 -24 0 -30 0" stroke="${sk}" stroke-width="3.6" stroke-linecap="round" fill="none"/>` + HAND_DV([-24, 0], [-31, .2], sk, 1);
  return { w, g: w, at(x, y, k) { w.setAttribute('transform', `translate(${x} ${y}) scale(${k})`); } };
}
/* Packen auf dem Esel (ESEL3-Maße): Bündel, Zeltrolle, Wasserschlauch */
const LAST = `<path d="M-14 -40c-2 -8 4 -12 12 -12h14c8 0 12 4 10 12Z" fill="#a8844a"/><path d="M-12 -46h30" stroke="#6a4a2a" stroke-width="1.2"/><ellipse cx="2" cy="-54" rx="14" ry="4" fill="#d8c8a0"/><path d="M-12 -54h28" stroke="#9a8a60" stroke-width=".6"/>`
  + `<path d="M-8 -38c-4 6 -4 14 2 16c6 2 9 -4 7 -12Z" fill="#7a5a34"/><path d="M14 -38c4 6 4 13 -1 15c-5 1 -7 -5 -5 -12Z" fill="#8a6a3a"/>`;

Object.assign(SZ, {
  /* ===== Der barmherzige Samariter (nach Lk 10,30–35): die Straße von Jerusalem hinab nach Jericho ===== */
  samariter(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, 'Die steile Straße von Jerusalem hinab nach Jericho durch die Wüste. Ein Mann wandert hinab. Räuber überfallen ihn und laufen mit seinen Sachen davon; er bleibt verletzt am Wegrand liegen. Ein Priester und ein Levit kommen vorbei und gehen auf der anderen Seite weiter. Ein Samariter mit seinem Esel hält an, kniet nieder und versorgt die Wunden. Dann setzt er den Verletzten auf seinen Esel und führt ihn zur Herberge.');
    const r = RND(33); r();
    put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#7ea4da'], [.45, '#b2cdec'], [.8, '#ebe8de'], [1, '#f4e8cc']])}"/>`
      + `<circle cx="44" cy="28" r="150" fill="${RG(s, [[0, '#ffffff', .8], [.3, '#f6f8fc', .4], [1, '#ffffff', 0]])}"/><circle cx="44" cy="28" r="9" fill="#fffdf2"/>`
      /* Bergrücken der Wüste Juda in drei Staffeln; Jerusalem oben links auf dem Kamm, Jericho rechts unten als grüne Oase im Tal */
      + `<path d="M0 62L18 56L34 60L52 50L70 56L96 52L120 62L150 60L176 70L210 72L240 84L280 86L320 96L360 98L420 96V140H0Z" fill="#cdb2b0" opacity=".75"/>`
      + `<path d="M18 56h6v-6h3v-3h4v3h3v6h8v-4h3v-3h4v3h3v4h10v-3h4v3h6v6H18Z" fill="#e2d4b4"/><path d="M28 56v-3M48 56v-3M62 56v-3" stroke="#b8a888" stroke-width=".8"/>`
      + Array.from({ length: 12 }, (_, i) => `<ellipse cx="${352 + i * 6}" cy="${98 + (i % 3) * 1.4}" rx="5" ry="2.6" fill="#6e9050" opacity=".8"/>`).join('') + `<path d="M370 97h6v-4h6v4h5v-3h5v3h4" stroke="#e4d8c0" stroke-width="2.2" fill="none"/>`
      + `<path d="M0 92L30 84L60 90L90 80L130 92L170 96L200 104L240 100L280 112L320 110L360 118L420 114V170H0Z" fill="${LG(s, [[0, '#d6ae88'], [1, '#c89a70']])}"/>`
      + Array.from({ length: 16 }, () => { const x = r() * W, y = 96 + r() * 30; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(3 + r() * 6).toFixed(1)} ${(8 + r() * 12).toFixed(1)}l${(-1 + r() * 4).toFixed(1)} ${(6 + r() * 8).toFixed(1)}" stroke="#a87c58" stroke-width="1.1" fill="none" opacity=".45"/>`; }).join('')
      + `<path d="M0 128C40 118 90 122 140 132C190 142 250 128 300 136C350 144 390 134 420 132V210H0Z" fill="${LG(s, [[0, '#dcb890'], [1, '#c8a078']])}"/>`
      /* Straße vorn, breit und leicht abfallend; Steine an den Rändern */
      + `<path d="M0 164C120 166 260 176 420 186V206C260 196 120 186 0 184Z" fill="#ecdcb8"/><path d="M0 164C120 166 260 176 420 186" stroke="#c8ac84" stroke-width="1" fill="none"/><path d="M0 184C120 186 260 196 420 206" stroke="#c8ac84" stroke-width="1" fill="none"/>`
      + Array.from({ length: 26 }, () => { const x = r() * W, y = 138 + r() * 72; if (y > 160 && y < 200) return ''; return BROCKEN2(x, y, .6 + r() * .9, Math.floor(r() * 99), .6, ['#b89a74', '#d4b890', '#8a6e50']); }).join(''));
    const bühne = sv('g', {}); s.append(bühne);
    const mann = FIGUR(bühne, { kleid: '#6a7a9a', rock: '#6a7a9a', umhang: '#a86a3a', bart: '#3a2616', bartS: 'kurz', hairC: '#3a2616', skin: '#d4a07a', nase: 1.1 });
    const liegt = LIEGEND(bühne, { kleid: '#6a7a9a', rock: '#6a7a9a', bart: '#3a2616', bartS: 'kurz', hairC: '#3a2616', skin: '#d4a07a', nase: 1.1 }); liegt.w.setAttribute('opacity', 0);
    const rb = [FIGUR(bühne, { kleid: '#4a3a30', rock: '#3a2e26', hairC: '#1a1410', bart: '#1a1410', bartS: 'kurz', skin: '#b87a54', nase: 1.2, psi: 28 }), FIGUR(bühne, { kleid: '#5a4a2a', rock: '#4a3a22', hairC: '#2a1a10', skin: '#a86e4a', nase: 1 })];
    rb.forEach(f => f.w.setAttribute('opacity', 0));
    const priester = FIGUR(bühne, { kleid: '#f0ece0', rock: '#f0ece0', umhang: '#3a5a9a', bart: '#8a8478', bartS: 'voll', hairC: '#8a8478', skin: '#d8a880', alter: .6, nase: 1.25, borte: '#c8a048', guertel: '#3a5a9a' });
    const levit = FIGUR(bühne, { kleid: '#a8b8c8', rock: '#a8b8c8', umhang: '#6a4a6a', bart: '#2e2218', bartS: 'kurz', hairC: '#2e2218', skin: '#c89070', nase: 1, borte: '#e8e0c8', psi: 20 });
    [priester, levit].forEach(f => f.w.setAttribute('opacity', 0));
    /* Samariter mit Esel: der Esel trägt Packen; später sitzt der Verletzte darauf */
    const eselG = sv('g', {}); bühne.append(eselG); eselG.innerHTML = `<g>${ESEL3(s)}</g><g class="last">${LAST}</g>`; eselG.setAttribute('opacity', 0);
    const reiterW = sv('g', { transform: 'translate(0 -16) scale(.8)', opacity: 0 }); eselG.append(reiterW);
    const reiter = SEITENFIG({ kleid: '#6a7a9a', rock: '#6a7a9a', bart: '#3a2616', bartS: 'kurz', hairC: '#3a2616', skin: '#d4a07a', nase: 1.1 }); reiterW.append(reiter);
    reiter.pose({ hip: [0, -27], sp: [18, 22, 20], head: 22, ankleF: 9, ankleB: 7, wristF: [24, -42], wristB: [20, -40] });
    const bind = MENSCH.sv('path', { d: 'M-5.6 -2.4C-2 -4.4 3 -4.6 6.4 -2.6', stroke: '#f4f0e6', 'stroke-width': 2.4, fill: 'none' }); reiter.headG.append(bind);
    const sam = FIGUR(bühne, { kleid: '#3a6a5a', rock: '#3a6a5a', umhang: '#c88a3a', bart: '#4a3424', bartS: 'voll', hairC: '#4a3424', skin: '#b87a54', nase: 1.2, borte: '#e0c060', guertel: '#6a4a2a', psi: 35 }); sam.w.setAttribute('opacity', 0);
    const krug = MENSCH.sv('g', {}); sam.g.gArm.append(krug); bühne.append(liegt.w); /* der Verletzte liegt vorn, der Samariter kniet hinter ihm */
    const K = 1.1, yR = x => 178 + (x / W) * 18, show = (f, v) => f.w.setAttribute('opacity', v ? 1 : 0);
    const stand0 = () => { show(mann, 1); mann.geh(0).at(80, yR(80), K); };
    stand0();
    ctx.cap('Ein Mann wandert von Jerusalem hinab nach Jericho.');
    sbtn(ctx, o.btn || 'Geschichte abspielen', b => { b.disabled = true;
      play(ctx, 11, k => {
        [mann, ...rb, priester, levit, sam].forEach(f => show(f, 0)); liegt.w.setAttribute('opacity', 0); eselG.setAttribute('opacity', 0); reiterW.setAttribute('opacity', 0); krug.innerHTML = '';
        const LX = 214, ly = yR(LX) - 1;
        if (k < .16) { const x = 40 + k / .16 * 174; show(mann, 1); mann.geh(k * 60).at(x, yR(x), K); ctx.cap('Ein Mann zieht hinab nach Jericho.'); return; }
        liegt.w.setAttribute('opacity', 1); liegt.at(LX + 22, ly + 3, K * .9);
        if (k < .28) { const q = (k - .16) / .12; rb.forEach((f, i) => { const x = LX - 30 - q * 240 - i * 34; show(f, 1); f.geh(k * 90 + i, { sp: [16, 20, 16], wristB: [-6, -78] }).at(x, yR(x) - 4, K * .96, true); }); ctx.cap('Räuber überfallen ihn, nehmen ihm alles und lassen ihn halbtot liegen.'); return; }
        if (k < .46) { const q = (k - .28) / .18, x = 40 + q * 360; show(priester, 1); priester.geh(k * 70, { head: -4 }).at(x, yR(x) - 18, K * .9); ctx.cap('Ein Priester kommt vorbei, sieht ihn und geht auf der anderen Seite weiter.'); return; }
        if (k < .62) { const q = (k - .46) / .16, x = 40 + q * 360; show(levit, 1); levit.geh(k * 70, { head: -2 }).at(x, yR(x) - 18, K * .9); ctx.cap('Auch ein Levit kommt vorbei und geht weiter.'); return; }
        if (k < .74) { const q = (k - .62) / .12, x = 30 + q * 130; show(sam, 1); sam.geh(k * 70, { wristF: [22, -58] }).at(x, yR(x), K); eselG.setAttribute('opacity', 1); eselG.setAttribute('transform', `translate(${(x - 62).toFixed(1)} ${yR(x - 62).toFixed(1)}) scale(${K * 1.15})`); ctx.cap('Ein Samariter kommt dazu. Als er ihn sieht, hat er Mitleid.'); return; }
        if (k < .86) { show(sam, 1); const x = LX - 6; sam.p({ hip: [0, -20], sp: [26, 34, 30], head: 26, ankleF: 16, ankleB: -14, wristF: [30, -22], wristB: [26, -26], openF: 1 }).at(x - 4, yR(x) - 5, K);
          krug.innerHTML = `<path d="M${sam.J.WF[0]} ${sam.J.WF[1] - 2}c-3 0 -4 -3 -3 -6l1 -2h4l1 2c1 3 0 6 -3 6Z" fill="#b8784a"/><path d="M${sam.J.WF[0] + 2} ${sam.J.WF[1] - 1}q2 3 1 6" stroke="#d8c060" stroke-width=".8" fill="none"/>`;
          eselG.setAttribute('opacity', 1); eselG.setAttribute('transform', `translate(${(x - 96).toFixed(1)} ${yR(x - 96) - 6}) scale(${K * 1.1})`); ctx.cap('Er gießt Öl und Wein auf die Wunden und verbindet sie.'); return; }
        const q = (k - .86) / .14, x = LX - 6 + q * 110; eselG.setAttribute('opacity', 1); reiterW.setAttribute('opacity', 1); eselG.querySelector('.last').setAttribute('opacity', 0);
        eselG.setAttribute('transform', `translate(${(x - 30).toFixed(1)} ${yR(x - 30).toFixed(1)}) scale(${K * 1.15})`); show(sam, 1); sam.geh(k * 70, { wristB: [-10, -60] }).at(x + 58, yR(x + 58), K); liegt.w.setAttribute('opacity', 0);
        ctx.cap('Er setzt ihn auf seinen Esel, bringt ihn in eine Herberge und bezahlt für ihn.');
      }); });
    return s;
  },
});

Object.assign(SZ, {
  /* ===== Abram bricht auf (nach Gen 12,1–9): von Haran nach Kanaan, unter dem Sternenhimmel ===== */
  abraham(ctx, o) {
    const W = 420, H = 210, s = board(ctx, W, H, 'Nacht in der Wüste, über allem ein Himmel voller Sterne. Abram, ein alter Mann mit weißem Bart und Stab, führt den Zug an. Neben ihm geht Sara, seine Frau, mit offenem langem Haar und Mantel. Dahinter Lot mit einer Laterne, ein Knecht mit einem beladenen Esel und ein Junge, der die Schafe treibt. Links liegt Haran, rechts im Land Kanaan steht eine große Eiche.');
    const r = RND(61); r();
    put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#04081c'], [.55, '#0e1a44'], [.85, '#1e2c5a'], [1, '#2a3664']])}"/>`
      + `<path d="M-20 120C80 60 220 20 440 -10" stroke="#c8d0ff" stroke-width="46" stroke-opacity=".06" fill="none" filter="url(#rx-weich1)"/>`
      + Array.from({ length: 220 }, () => { const x = r() * W, y = r() * 140, rr = r() < .06 ? 1.2 : .25 + r() * .55; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(2)}" fill="#fff" opacity="${(.35 + r() * .65).toFixed(2)}"/>`; }).join('')
      /* Haran links: Lehmhäuser, ein Tempelturm */
      + `<path d="M0 150V120h14v-8h10v8h8v-14h12v14h10v-6h12v26Z" fill="#2a2a3e"/><path d="M8 120v-4h30v-6h14v6" fill="none" stroke="#3a3a52" stroke-width="2"/>` + `<rect x="16" y="126" width="3" height="3" fill="#ffcf7a" opacity=".8"/><rect x="48" y="130" width="3" height="3" fill="#ffcf7a" opacity=".7"/>`
      /* Hügel; rechts Kanaan mit der Eiche */
      + `<path d="M0 150C80 136 160 142 240 136S360 122 420 126V210H0Z" fill="#1c2238"/>`
      + `<path d="M380 128v-22" stroke="#141a2a" stroke-width="5"/><ellipse cx="380" cy="100" rx="26" ry="16" fill="#141a2a"/><ellipse cx="366" cy="106" rx="14" ry="9" fill="#141a2a"/><ellipse cx="394" cy="106" rx="14" ry="9" fill="#141a2a"/>`
      + `<path d="M0 164C100 158 220 166 420 160V210H0Z" fill="${LG(s, [[0, '#2a2a44'], [1, '#1a1a2c']])}"/>` + Array.from({ length: 40 }, () => { const x = r() * W, y = 166 + r() * 42; return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(1 + r() * 2).toFixed(1)}" ry=".7" fill="#3a3a58" opacity=".7"/>`; }).join(''));
    tx(s, 30, 200, 'Haran', 'sm'); tx(s, 386, 200, 'Kanaan', 'sm');
    const zug = sv('g', {}); s.append(zug);
    const K = 1, y0 = 190;
    /* Reihenfolge von hinten nach vorn im Zug (links nach rechts) */
    const junge = FIGUR(zug, { kleid: '#7a6a4a', rock: '#6a5a3a', hairC: '#2a1a10', skin: '#c48a62', ks: .92, psi: 40 });
    const schafe = sv('g', {}); zug.append(schafe);
    const esel = sv('g', {}); zug.append(esel); esel.innerHTML = `${ESEL3(s)}${LAST}`;
    const knecht = FIGUR(zug, { kleid: '#8a5a3a', rock: '#7a4a2a', bart: '#1e1410', bartS: 'kurz', hairC: '#1e1410', skin: '#a86e4a', nase: 1.15, psi: 22 });
    const lot = FIGUR(zug, { kleid: '#4a6a5a', rock: '#4a6a5a', umhang: '#7a4a3a', bart: '#3a2616', bartS: 'voll', hairC: '#3a2616', skin: '#d4a07a', nase: 1.05, borte: '#c8a048', psi: 30 });
    const lat = MENSCH.sv('g', {}); lot.g.gArm.append(lat);
    const sara = FIGUR(zug, { kleid: '#b8a888', rock: '#b8a888', umhang: '#4a4a8a', haarLang: 1, hairC: '#5a4a3e', skin: '#d8a880', alter: .45, nase: .95, ks: .88, borte: '#e0c890', psi: 38 });
    const abram = FIGUR(zug, { kleid: '#a89070', rock: '#a89070', umhang: '#6a3a2a', bart: '#ece8e0', bartS: 'voll', hairC: '#ece8e0', skin: '#c89070', alter: .95, nase: 1.3, borte: '#d8b050', guertel: '#5a3a1e' });
    const stab = MENSCH.sv('path', { stroke: '#8a6a3a', 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' }); abram.g.gArm.prepend(stab);
    const nacht = put(s, `<rect width="${W}" height="${H}" fill="#0a1236" opacity=".28" style="mix-blend-mode:multiply"/>`, { style: 'pointer-events:none' });
    const glanz = put(s, `<circle r="46" fill="${RG(s, [[0, '#ffd890', .5], [1, '#ffb050', 0]])}" style="mix-blend-mode:screen"/>`, { style: 'pointer-events:none' });
    const set = k => { const dx = k * 210, ph = k * 46;
      abram.geh(ph, { wristF: [14, -58], sp: [8, 8, 6], head: -8 }).at(176 + dx, y0, K); stab.setAttribute('d', STAB(abram.J, 0));
      sara.geh(ph + 1.3, { wristF: [8, -46] }).at(146 + dx, y0 + 3, K * .95);
      lot.geh(ph + 2.4, { wristF: [14, -52] }).at(116 + dx, y0 - 2, K); const L = lot.J.WF;
      lat.innerHTML = `<path d="M${L[0] + 1} ${L[1]}v6" stroke="#5a3a1e" stroke-width=".6"/><path d="M${L[0] - 2} ${L[1] + 6}h6l-1 8h-4Z" fill="#b08838"/><path d="M${L[0] - 1} ${L[1] + 7.6}h4l-.6 5h-2.8Z" fill="#fff2b0"/>`;
      esel.setAttribute('transform', `translate(${(14 + dx).toFixed(1)} ${y0 + 4}) scale(${K * 1.1})`);
      knecht.geh(ph + .6, { wristB: [-12, -58] }).at(86 + dx, y0 + 7, K);
      schafe.innerHTML = [[0, 4, 1, 'weide'], [-26, 10, 1, 'auf'], [-48, 2, 1, 'weide'], [-12, 16, 1, 'weide'], [-36, 18, 1, 'auf']].map(([sx, sy, f, a], i) => SCHAF(s, -40 + sx + dx + Math.sin(ph + i) * 1.2, y0 + sy, .66, f, a, 21 + i)).join('');
      junge.geh(ph + 3, { wristF: [16, -62] }).at(-104 + dx, y0 + 12, K * .8);
      const g = lot.w.getCTM ? null : null; glanz.setAttribute('transform', `translate(${(116 + dx + 14 * K).toFixed(1)} ${(y0 - 46 * K).toFixed(1)})`); };
    set(0);
    sbtn(ctx, o.btn || 'Aufbrechen', b => { b.disabled = true; play(ctx, 5, k => set(k), () => ctx.cap(o.cap || 'Angekommen. Und über ihnen: unzählbar viele Sterne.')); });
    return s;
  },
});

/* ===================== DREIVIERTEL: Mensch in beliebiger Drehung zwischen Profil (psi = 0) und Vorderansicht (psi = 90) =====================
   Räumliches Gerüst (x vorn, y oben negativ, z zur Betrachterseite), projiziert mit X = x·cos ψ − z·sin ψ. Maße wie SEITENFIG (Höhe ≈ 101, Boden y = 0, Blick nach +x).
   Kopf: Gesichtszüge auf einer Kugel, dadurch stimmen Augen, Nase, Mund, Ohr und Bart in jeder Drehung. Haltung wie bei antikSide: sp (Neigung), head, wristF/wristB, ankleF/ankleB, hip. */
let DV_ID = 0;
function DREIVIERTEL(o) {
  const id = 'dv' + (++DV_ID), g = sv('g', {}), gBack = sv('g', {}), gArm = sv('g', {}), sk = o.skin || '#d4a07a', hc = o.hairC || '#3a2616', kl = o.kleid || '#8a7a5a', um = o.umhang, bo = o.borte || kl, gu = o.guertel || '#6a4a2a';
  const dk = (c, f) => { const n = parseInt(c.slice(1), 16), r = n >> 16, gg = n >> 8 & 255, b = n & 255, m = v => Math.round(Math.max(0, Math.min(255, v * f))).toString(16).padStart(2, '0'); return '#' + m(r) + m(gg) + m(b); };
  const f1 = v => v.toFixed(2), P2 = (a, b) => `${f1(a)} ${f1(b)}`;
  const ik = (A, B, l1, l2, dir) => { const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01), a = Math.atan2(dy, dx), c = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))); return [A[0] + Math.cos(a + dir * c) * l1, A[1] + Math.sin(a + dir * c) * l1]; };
  g.pose = (p = {}) => {
    const psi = (p.psi ?? o.psi ?? 45) * Math.PI / 180, c = Math.cos(psi), s = Math.sin(psi), X = (x, z) => x * c - z * s;
    const sp = p.sp || [2, 2, 2], lean = (sp[0] + sp[1] + sp[2]) / 3 * Math.PI / 180, H = p.hip || [0, -51];
    const N = [H[0] + Math.sin(lean) * 31, H[1] - Math.cos(lean) * 31], ws = 10.4, wh = 5.6;
    const S = z => [N[0] - Math.sin(lean) * 5, N[1] + Math.cos(lean) * 5.6, z * .88];
    const arm = (z, W) => { const A = S(z), E = ik([A[0], A[1]], W, 16.5, 14.5, 1); return { A, E, W, z }; };
    const bein = (z, ax) => { const Ah = [H[0], H[1]], An = [ax, -5.5], K = ik(Ah, An, 23, 22.6, -1); return { Ah, K, An, z }; };
    const aF = arm(ws, p.wristF || [8, -50]), aB = arm(-ws, p.wristB || [2, -50]), lF = bein(wh, p.ankleF ?? 2), lB = bein(-wh, p.ankleB ?? -1);
    const pr = (pt, z) => [X(pt[0], z), pt[1]];
    /* Gliedmaßen als runde Striche; hinten dunkler */
    const glied = (pts, z, col, w) => { const d = `M${pts.map(q => P2(...pr(q, z))).join('L')}`, d2 = `M${pts.map(q => { const r = pr(q, z); return P2(r[0] + w * .26, r[1] + w * .06); }).join('L')}`;
      return `<path d="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d2}" stroke="${dk(col, .8)}" stroke-width="${(w * .42).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".55"/>`; };
    const armSvg = (a, fern) => { const ks = fern ? dk(sk, .82) : sk, kc = fern ? dk(kl, .8) : kl, M1 = [(a.A[0] * .45 + a.E[0] * .55), (a.A[1] * .45 + a.E[1] * .55)];
      return glied([a.A, M1], a.z, kc, 6.4) + glied([M1, a.E], a.z, ks, 4.6) + glied([a.E, a.W], a.z, ks, 3.9) + HAND_DV(pr(a.E, a.z), pr(a.W, a.z), ks, fern ? 1 : -1); };
    const fuss = (l, fern) => { const A = pr(l.An, l.z), L = 6.4 * c + .1, Wd = 2.2 + 1.6 * s, col = fern ? '#4a3220' : '#6a4a2a', ks = fern ? dk(sk, .82) : sk;
      return `<path d="M${P2(A[0] - Wd * .6, A[1] + 4.6)}L${P2(A[0] + L + .6, A[1] + 4.8)}Q${P2(A[0] + L + 1.6, A[1] + 3.2)} ${P2(A[0] + L - .4, A[1] + 2.6)}L${P2(A[0] - Wd * .6, A[1] + 1.4)}Z" fill="${ks}"/><path d="M${P2(A[0] - Wd * .7, A[1] + 5.4)}H${f1(A[0] + L + 1.4)}" stroke="${col}" stroke-width="1.3" stroke-linecap="round"/><path d="M${P2(A[0] - .4, A[1] + 1.6)}L${P2(A[0] + L * .6, A[1] + 3.6)}" stroke="${col}" stroke-width=".8"/>`; };
    const beinSvg = (l, fern) => glied([l.K, l.An], l.z, fern ? dk(sk, .8) : sk, 4.2) + fuss(l, fern);
    /* Rumpf mit Gewand: Querschnitt Ellipse (halbe Tiefe d, halbe Breite w), projiziert halbe Ausdehnung h = √((d c)² + (w s)²) */
    const halb = (d, w) => Math.sqrt((d * c) ** 2 + (w * s) ** 2), mid = pt => X(pt[0], 0);
    const yS = N[1] + 3, sh = halb(7.6, 11.4), wa = halb(6.6, 8.6), hi = halb(7.2, 9.6);
    const Ws = [N[0] - Math.sin(lean) * 3, yS], Ww = [H[0] + Math.sin(lean) * 12, H[1] - 10], Wh = [H[0], H[1]];
    const knX = [X(lF.K[0], lF.z), X(lB.K[0], lB.z)], hemY = Math.max(lF.K[1], lB.K[1]) + 6, sitzt = Math.min(lF.K[1], lB.K[1]) < H[1] + 12;
    const hemL = Math.min(...knX, mid(Wh) - hi) - 3.4, hemR = Math.max(...knX, mid(Wh) + hi) + 3.4;
    const kx = [X(lF.K[0], lF.z), X(lB.K[0], lB.z)], kMin = Math.min(...kx), kMax = Math.max(...kx), kY = Math.min(lF.K[1], lB.K[1]);
    const rumpf = sitzt
      ? `M${P2(mid(Ws) - sh, yS + 3)}Q${P2(mid(Ws) - sh - .6, yS + 12)} ${P2(mid(Ww) - wa, Ww[1])}Q${P2(mid(Wh) - hi - 2, H[1] + 1)} ${P2(mid(Wh) - hi - 1, H[1] + 5)}Q${P2(mid(Wh) - hi, H[1] + 8)} ${P2(mid(Wh) - hi + 3, H[1] + 8)}L${P2(kMin - 1, kY + 6)}L${P2(kMin - 2.6, kY + 15)}Q${P2((kMin + kMax) / 2, kY + 16.4)} ${P2(kMax + 1.6, kY + 15)}L${P2(kMax + 2.6, kY + 1)}Q${P2(kMax + 2, kY - 3)} ${P2(kMax - 2, kY - 3.4)}L${P2(mid(Ww) + wa, Ww[1] + 4)}L${P2(mid(Ww) + wa, Ww[1])}Q${P2(mid(Ws) + sh + .6, yS + 12)} ${P2(mid(Ws) + sh, yS + 3)}Q${P2(mid(Ws) + sh * .8, yS - 1.2)} ${P2(mid(Ws) + 3, yS - 2)}L${P2(mid(Ws) - 3, yS - 2)}Q${P2(mid(Ws) - sh * .8, yS - 1.2)} ${P2(mid(Ws) - sh, yS + 3)}Z`
      : `M${P2(mid(Ws) - sh, yS + 3)}Q${P2(mid(Ws) - sh - .6, yS + 12)} ${P2(mid(Ww) - wa, Ww[1])}Q${P2(mid(Wh) - hi - 1, H[1] + 4)} ${P2(hemL, hemY)}Q${P2((hemL + hemR) / 2, hemY + 2.4)} ${P2(hemR, hemY)}Q${P2(mid(Wh) + hi + 1, H[1] + 4)} ${P2(mid(Ww) + wa, Ww[1])}Q${P2(mid(Ws) + sh + .6, yS + 12)} ${P2(mid(Ws) + sh, yS + 3)}Q${P2(mid(Ws) + sh * .8, yS - 1.2)} ${P2(mid(Ws) + 3, yS - 2)}L${P2(mid(Ws) - 3, yS - 2)}Q${P2(mid(Ws) - sh * .8, yS - 1.2)} ${P2(mid(Ws) - sh, yS + 3)}Z`;
    const borte = sitzt ? `<path d="M${P2(kMin - 2.6, kY + 13.4)}Q${P2((kMin + kMax) / 2, kY + 14.8)} ${P2(kMax + 1.8, kY + 13.4)}L${P2(kMax + 1.6, kY + 15)}Q${P2((kMin + kMax) / 2, kY + 16.4)} ${P2(kMin - 2.6, kY + 15)}Z" fill="${bo}"/>` : `<path d="M${P2(hemL + .4, hemY - 1.6)}Q${P2((hemL + hemR) / 2, hemY + .8)} ${P2(hemR - .4, hemY - 1.6)}L${P2(hemR, hemY)}Q${P2((hemL + hemR) / 2, hemY + 2.4)} ${P2(hemL, hemY)}Z" fill="${bo}"/>`;
    const guertel = `<path d="M${P2(mid(Ww) - wa - .4, Ww[1] - 1.4)}Q${P2(mid(Ww), Ww[1] + .8)} ${P2(mid(Ww) + wa + .4, Ww[1] - 1.4)}L${P2(mid(Ww) + wa + .4, Ww[1] + 1.4)}Q${P2(mid(Ww), Ww[1] + 3.6)} ${P2(mid(Ww) - wa - .4, Ww[1] + 1.4)}Z" fill="${gu}"/>`;
    /* Falten und Licht von links */
    const falten = sitzt ? '' : [-.45, .05, .5].map(t => `<path d="M${P2(mid(Ww) + t * wa, Ww[1] + 3)}Q${P2(mid(Wh) + t * hi * 1.3, H[1] + 10)} ${P2((hemL + hemR) / 2 + t * (hemR - hemL) * .5, hemY - 1)}" stroke="${dk(kl, .78)}" stroke-width=".6" fill="none" opacity=".7"/>`).join('');
    const mantel = um ? `<path d="M${P2(mid(Ws) - sh + 1, yS)}Q${P2(mid(Ws) - sh - 6 - 4 * c, yS + 30)} ${P2(mid(Wh) - hi - 6 * c - 2, (sitzt ? H[1] + 8 : hemY - 4))}L${P2(mid(Wh) - hi + 4 + 8 * s, (sitzt ? H[1] + 10 : hemY - 2))}Q${P2(mid(Ws) - 2 + 6 * s, yS + 24)} ${P2(mid(Ws) + sh * .4, yS - .4)}Z" fill="${um}"/>` : '';
    const schatten = `<path d="M${P2(mid(Ws) + sh * .55, yS + 2)}Q${P2(mid(Ws) + sh + .4, yS + 12)} ${P2(mid(Ww) + wa, Ww[1])}L${P2(mid(Ww) + wa * .5, Ww[1])}Q${P2(mid(Ws) + sh * .5, yS + 12)} ${P2(mid(Ws) + sh * .55, yS + 2)}Z" fill="#000" opacity=".1"/>`;
    const hals = glied([[N[0], N[1] + 2], [N[0] + Math.sin(lean) * 5, N[1] - 4]], 0, dk(sk, .92), 4.6);
    /* Kopf */
    const kopf = DV_KOPF(o, psi, [mid(N) + Math.sin(lean) * 6 * c, N[1] - 9], (p.head || 0) * .5);
    const vorn = c > .2;  /* Reihenfolge: fernes Bein/Arm hinter dem Rumpf */
    g.innerHTML = `<defs><linearGradient id="${id}r" x1="0" x2="1"><stop offset="0" stop-color="${dk(kl, 1.08)}"/><stop offset=".6" stop-color="${kl}"/><stop offset="1" stop-color="${dk(kl, .78)}"/></linearGradient></defs>`
      + `<ellipse cx="${f1(mid(Wh))}" cy="1" rx="${f1(12 + 6 * c)}" ry="2.2" fill="#000" opacity=".22"/>`
      + mantel + beinSvg(lB, 1) + armSvg(aB, 1) + beinSvg(lF, 0) + hals
      + `<path d="${rumpf}" fill="url(#${id}r)"/>` + schatten + borte + falten + guertel + kopf + armSvg(aF, 0);
    g.insertBefore(gBack, g.children[1]); g.append(gArm);
    if (g.closest('.pp-um')) haarFreiBibel(g);
    return { H, N, WF: [X(aF.W[0], aF.z), aF.W[1]], WB: [X(aB.W[0], aB.z), aB.W[1]], KF: pr(lF.K, lF.z), KB: pr(lB.K, lB.z) };
  };
  g.gBack = gBack; g.gArm = gArm; g.headG = null;
  return g;
}
/* Hand in der Achse des Unterarms, Daumen auf der Körperseite; keine Linien, keine Ovale */
function HAND_DV(E, W, col, seite) { const L = Math.hypot(W[0] - E[0], W[1] - E[1]) || 1, u = [(W[0] - E[0]) / L, (W[1] - E[1]) / L], n = [-u[1] * seite, u[0] * seite];
  const q = (a, b) => `${(W[0] + u[0] * a + n[0] * b).toFixed(2)} ${(W[1] + u[1] * a + n[1] * b).toFixed(2)}`;
  return `<path d="M${q(-.6, 1.7)}C${q(1.6, 2.2)} ${q(4.6, 2)} ${q(6.2, 1)}C${q(7, .2)} ${q(6.8, -1)} ${q(5.8, -1.4)}C${q(4.4, -1.8)} ${q(3.6, -1.7)} ${q(3.2, -1.8)}C${q(3.6, -2.8)} ${q(3, -3.6)} ${q(2, -3.2)}C${q(1, -2.8)} ${q(.4, -2.2)} ${q(-.6, -1.7)}Z" fill="${col}"/>`; }
/* Kopf in Drehung psi: Kugel R; u (quer, negativ = Betrachterseite), v (unten positiv) */
function DV_KOPF(o, psi, [cx, cy], nick) {
  const R = 6.6, sk = o.skin || '#d4a07a', hc = o.hairC || '#3a2616', f1 = v => v.toFixed(2), th = Math.PI / 2 - psi;
  const lam = u => Math.asin(Math.max(-1, Math.min(1, u / R))), Xu = (u, r = R) => r * Math.sin(lam(u) + th), sicht = u => Math.abs(lam(u) + th) < Math.PI / 2 - .12, brei = u => Math.max(.12, Math.cos(lam(u) + th));
  const Xc = R * Math.sin(th), pt = (u, v, r) => `${f1(cx + Xu(u, r))} ${f1(cy + v)}`;
  const nase = o.nase || 1, bart = o.bart, al = o.alter || 0;
  let o2 = '';
  /* Haar hinten: zwischen linkem Umriss und dem nahen Ohr; ferne Seite zwischen fernem Ohr und rechtem Umriss */
  const xOn = cx + Xu(-R * .97), xOf = cx + Xu(R * .97);
  o2 += `<path d="M${f1(cx - 6.9)} ${f1(cy - 2)}C${f1(cx - 7.4)} ${f1(cy + 3)} ${f1(cx - 6.2)} ${f1(cy + 5.6)} ${f1(Math.min(xOn, cx - 3.4))} ${f1(cy + 6)}L${f1(xOn + .6)} ${f1(cy + 2)}L${f1(xOn + .8)} ${f1(cy - 3)}Z" fill="${hc}"/>`;
  if (th > -.2 && xOf < cx + R - .4) o2 += `<path d="M${f1(xOf - .6)} ${f1(cy - 3)}L${f1(xOf - .4)} ${f1(cy + 2.4)}L${f1(cx + R + .2)} ${f1(cy + 1)}L${f1(cx + R + .3)} ${f1(cy - 3)}Z" fill="${hc}"/>`;
  /* Schädel und Kiefer mit Kinn vorn */
  const chinX = cx + Xc * .9, jaw = R;
  o2 += `<path d="M${f1(cx - 6.6)} ${f1(cy - 1)}C${f1(cx - 6.8)} ${f1(cy - 9)} ${f1(cx + 6.4)} ${f1(cy - 9.4)} ${f1(cx + jaw)} ${f1(cy - 1.4)}C${f1(cx + jaw + .2)} ${f1(cy + 3)} ${f1(chinX + 2.2)} ${f1(cy + 7.4)} ${f1(chinX)} ${f1(cy + 8.4)}C${f1(chinX - 2.4)} ${f1(cy + 9)} ${f1(cx - 3.6)} ${f1(cy + 6.6)} ${f1(cx - 5.2)} ${f1(cy + 3.6)}Z" fill="${sk}"/>`;
  /* Schatten auf der abgewandten Wange */
  o2 += `<path d="M${f1(cx - 6.4)} ${f1(cy - 1)}C${f1(cx - 6.2)} ${f1(cy + 2)} ${f1(cx - 5)} ${f1(cy + 4)} ${f1(cx - 3.4)} ${f1(cy + 5.6)}C${f1(cx - 4.4)} ${f1(cy + 3)} ${f1(cx - 4.8)} ${f1(cy)} ${f1(cx - 4.8)} ${f1(cy - 2)}Z" fill="#000" opacity=".1"/>`;
  /* Ohr auf der Betrachterseite */
  const uE = -R * .98; if (sicht(uE) || th > .2) { const ex = cx + Xu(uE) - .6; o2 += `<path d="M${f1(ex - .2)} ${f1(cy - 1.8)}c-1.6 -.4 -2.2 1.4 -1.6 2.8c.4 1 1 1.6 1.8 1.4Z" fill="${sk}"/><path d="M${f1(ex - .6)} ${f1(cy - .6)}c-.6 .2 -.6 1.2 0 1.6" stroke="#000" stroke-opacity=".25" stroke-width=".35" fill="none"/>`; }
  if (th < .25) { const ex = cx + Xu(R * .98) + .6; o2 += `<path d="M${f1(ex + .2)} ${f1(cy - 1.8)}c1.6 -.4 2.2 1.4 1.6 2.8c-.4 1 -1 1.6 -1.8 1.4Z" fill="${sk}"/>`; }
  /* Augen, Brauen */
  [-2.5, 2.5].forEach(u => { if (!sicht(u)) return; const x = cx + Xu(u), b = brei(u);
    o2 += `<ellipse cx="${f1(x)}" cy="${f1(cy - .6)}" rx="${f1(1.05 * b)}" ry=".66" fill="#fff"/><ellipse cx="${f1(x + .25 * Math.cos(th))}" cy="${f1(cy - .55)}" rx="${f1(.6 * b)}" ry=".6" fill="#3a2414"/><path d="M${f1(x - 1.2 * b)} ${f1(cy - .9)}Q${f1(x)} ${f1(cy - 1.6)} ${f1(x + 1.2 * b)} ${f1(cy - .9)}" stroke="#4a2a1a" stroke-width=".35" fill="none"/>`
      + `<path d="M${f1(x - 1.5 * b)} ${f1(cy - 2.2)}Q${f1(x)} ${f1(cy - 3)} ${f1(x + 1.5 * b)} ${f1(cy - 2.3)}" stroke="${hc}" stroke-width=".7" stroke-linecap="round" fill="none"/>`; });
  /* Nase steht vor */
  const nb = cx + Xu(0, R), nt = cx + Xu(0, R + 1.5 * nase), nd = Math.sign(Math.cos(th)) || 1;
  o2 += `<path d="M${f1(nb - .2)} ${f1(cy - 1.4)}L${f1(nt + .4 * nd)} ${f1(cy + 2.6)}Q${f1(nt)} ${f1(cy + 3.4)} ${f1(nb - .6 * nd)} ${f1(cy + 3.2)}" fill="${sk}" stroke="#7a4a30" stroke-opacity=".45" stroke-width=".4"/>`;
  /* Mund */
  const m1 = -1.7, m2 = 1.7; if (sicht(m1) || sicht(m2)) { const a = cx + Xu(sicht(m1) ? m1 : 0), b = cx + Xu(sicht(m2) ? m2 : 0); o2 += `<path d="M${f1(a)} ${f1(cy + 4.6)}Q${f1((a + b) / 2)} ${f1(cy + 5.2)} ${f1(b)} ${f1(cy + 4.5)}" stroke="#9a5a4a" stroke-width=".55" stroke-linecap="round" fill="none"/>`; }
  /* Alter: Falten */
  if (al > .3) o2 += `<path d="M${f1(nb - 1.6)} ${f1(cy + 2.4)}q-.8 1.4 -.4 2.6M${f1(cx + Xu(2.5) + 1.2)} ${f1(cy - .2)}l.9 .4" stroke="#6a3a24" stroke-opacity="${(.2 + al * .2).toFixed(2)}" stroke-width=".4" fill="none"/>`;
  /* Bart: vom Ohr über den Kiefer zum Kinn */
  if (bart) { const kurz = o.bartS === 'kurz', tief = kurz ? 1.2 : 3.2, ex = cx + Xu(-R * .9) - .4;
    o2 += `<path d="M${f1(ex)} ${f1(cy + 1)}C${f1(ex - .4)} ${f1(cy + 5)} ${f1(cx - 3)} ${f1(cy + 7.6 + tief * .4)} ${f1(chinX - 1)} ${f1(cy + 8.6 + tief)}C${f1(chinX + 1.6)} ${f1(cy + 8.8 + tief)} ${f1(chinX + 2.6)} ${f1(cy + 6.8)} ${f1(cx + jaw)} ${f1(cy + 2)}L${f1(cx + jaw - 1)} ${f1(cy + 3.4)}C${f1(nt)} ${f1(cy + 3.6)} ${f1(nb - 2.8)} ${f1(cy + 3.2)} ${f1(nb - 3.4)} ${f1(cy + 4.4)}C${f1(nb - 3)} ${f1(cy + 6.6)} ${f1(nt)} ${f1(cy + 6.4)} ${f1(nt + .4)} ${f1(cy + 5.6)}L${f1(nt - .4)} ${f1(cy + 4.4)}C${f1(nb - 1)} ${f1(cy + 6)} ${f1(ex + 1.6)} ${f1(cy + 4)} ${f1(ex + 1)} ${f1(cy - .4)}Z" fill="${bart}"/>`; }
  /* Haar oben: Kappe über dem Schädel, Stirnlinie folgt der Drehung (Stirnmitte bei Xu(0)) */
  const st = cx + Xu(0) - .3 * Math.cos(th), sl = cx + Xu(-3.6), sr = sicht(3.6) ? cx + Xu(3.6) : cx + R;
  o2 += `<path d="M${f1(cx - 6.9)} ${f1(cy - 1.4)}C${f1(cx - 7.6)} ${f1(cy - 9.6)} ${f1(cx + 6.8)} ${f1(cy - 10.6)} ${f1(cx + R + .3)} ${f1(cy - 2.6)}L${f1(sr)} ${f1(cy - 4.2)}Q${f1(st)} ${f1(cy - 5.8)} ${f1(sl)} ${f1(cy - 4.2)}L${f1(xOn + .8)} ${f1(cy - 3)}L${f1(xOn + .6)} ${f1(cy - 1)}Z" fill="${hc}"/>`;
  o2 += `<path d="M${f1(cx - 3)} ${f1(cy - 8.4)}Q${f1(cx + 1)} ${f1(cy - 9.2)} ${f1(cx + 4)} ${f1(cy - 7.4)}" stroke="#fff" stroke-opacity=".14" stroke-width=".7" fill="none"/>`;
  if (o.haarLang && th < .35) o2 = `<path d="M${f1(cx + 6.6)} ${f1(cy - 2)}C${f1(cx + 8.4)} ${f1(cy + 6)} ${f1(cx + 8.4)} ${f1(cy + 15)} ${f1(cx + 6.6)} ${f1(cy + 20)}L${f1(cx + 4.4)} ${f1(cy + 18)}C${f1(cx + 5)} ${f1(cy + 11)} ${f1(cx + 5.2)} ${f1(cy + 6)} ${f1(cx + 5.6)} ${f1(cy + 2)}Z" fill="${hc}"/>` + o2;
  if (o.haarLang) o2 = `<path d="M${f1(cx - 6.6)} ${f1(cy - 2)}C${f1(cx - 9)} ${f1(cy + 6)} ${f1(cx - 9)} ${f1(cy + 16)} ${f1(cx - 7)} ${f1(cy + 22)}L${f1(Math.max(cx - 4.6, xOn + 1))} ${f1(cy + 20)}C${f1(Math.max(cx - 5, xOn + .6))} ${f1(cy + 12)} ${f1(Math.max(cx - 5.2, xOn + .4))} ${f1(cy + 6)} ${f1(Math.max(cx - 5.6, xOn))} ${f1(cy + 2)}Z" fill="${hc}"/>` + o2;
  return `<g transform="rotate(${f1(nick)} ${f1(cx)} ${f1(cy + 6)})">${o2}</g>`;
}