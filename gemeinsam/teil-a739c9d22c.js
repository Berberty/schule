'use strict';/*teil*/

/* ===== Das Abendmahl (06.12.2026, nach Norberts Leitgedanken): „Inmitten des Alltäglichen geschieht unerkannt etwas Besonderes.“
   Ein kleiner, gemieteter Raum, ein Tisch von halber Länge, die Dreizehn dicht gedrängt ringsum, an den Enden und vorn mit dem Rücken zum Betrachter.
   Nach den Worten „Nehmt, das ist mein Leib“ geht das Brot von Jesus aus durch die Reihen: nahe bei ihm haben sie schon ein Stück, weiter weg warten sie noch.
   Jesus sitzt am rechten Ende der hinteren Bank, schlicht wie alle; nur Johannes schaut auf das Brot. Kein Heiligenschein, keine Bedeutungsgröße.
   Dreiviertelansichten: MENSCH_VORN mit koerper/dreh (Rumpf auf dem Zylinder, Kopf auf der Kugel gedreht). ===== */
const ABENDMAHL_LICHT={"b":[1015,325,1310,452],"voll":{"l":"","r":"","j":""},"bild":[{"l":"","r":"","j":""},{"l":"","r":"","j":""},{"l":"","r":"","j":""},{"l":"","r":"","j":""},{"l":"","r":"","j":""},{"l":"","r":"","j":""},{"l":"","r":"","j":""},{"l":"","r":"","j":""}]};
Object.assign(SZ, {
  abendmahl(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, 'Ein kleiner, schlichter Raum in Jerusalem in der Nacht, nur von drei kleinen Öllampen erhellt; durch ein kleines Fenster der Vollmond. Um einen kurzen Tisch sitzen dreizehn Männer dicht gedrängt in kleinen Grüppchen, hinten in zwei Reihen und vorn direkt am Tisch mit dem Rücken zu uns. Sie reden und essen. Er sitzt rechts am Rand, schlicht gekleidet wie alle, und hält das Brot in den Händen. Das Bild beginnt im Dunkeln, nur die Umrisse sind zu ahnen. Auf Tippen wird es hell, Jesus bricht das Brot; es leuchtet hell auf, und er sagt: Nehmt, das ist mein Leib. Tut dies zum Andenken an mich. Danach wird es wieder dunkel. Judas sitzt mit dunklem Mantel dazwischen, den Beutel vor sich. Links reden zwei noch miteinander und warten. In der Tür rechts steht eine Magd mit einer Schüssel. Unter dem Fenster stehen auf einem Bord Krug, Schale und Tuch.');
    /* enger Raum: niedrige Balkendecke, Rückwand aus verputztem Bruchstein, schräge Seitenwände */
    put(s, `<rect width="${W}" height="${H}" fill="#24180f"/><path d="M64 40H356V176H64Z" fill="${LG(s, [[0, '#a88e68'], [.5, '#c2aa84'], [1, '#9a8060']], 0)}"/>`
      + QUADERWAND(s, 64, 356, 176, 136, 61, ['#b49a72', '#a88e68', '#bea47c', '#9c8260']) + `<rect x="64" y="40" width="292" height="136" fill="#c8b08a" opacity=".6"/>` + TEX('M64 40H356V176H64Z', 'putz', .5)
      + `<path d="M0 0L64 40V176L0 200Z" fill="${LG(s, [[0, '#4a3826'], [1, '#7a6246']], 0)}"/><path d="M420 0L356 40V176L420 200Z" fill="${LG(s, [[0, '#6e5840'], [1, '#3e2e1e']], 0)}"/>`
      + `<path d="M0 0H${W}L356 40H64Z" fill="#1a1009"/>` + [40, 110, 180, 250, 320, 390].map(x => { const xb = 64 + x / 420 * 292; return `<path d="M${x - 7} 0H${x + 7}L${(xb + 4).toFixed(1)} 40H${(xb - 4).toFixed(1)}Z" fill="${LG(s, [[0, '#2e1e10'], [1, '#4e3620']])}"/>`; }).join('')
      + `<path d="M64 40H356" stroke="#120a06" stroke-width="1.4"/><path d="M0 0L64 40M420 0L356 40M64 176L0 200M356 176L420 200" stroke="#120a06" stroke-width=".8" opacity=".6"/>`);
    const fen = put(s, `<path d="M52 92V58a16 16 0 0 1 32 0V92Z" fill="#7e6648"/><path d="M55 90V59a13 13 0 0 1 26 0V90Z" fill="${LG(s, [[0, '#18204e'], [.55, '#4a4a84'], [.85, '#a8708a'], [1, '#d8907a']])}"/>`
      + `<circle cx="72" cy="56" r="8" fill="#fff4d8" opacity=".14"/><circle cx="72" cy="56" r="3.6" fill="#f8f0d8"/><circle cx="62" cy="68" r=".45" fill="#fff"/>` + `<path d="M55 90V78Q64 72 70 75T81 73V90Z" fill="#2a3044"/>` + OELB2(62, 88, .12, 2, ['#4a5e58', '#26362f', '#6a8080', '#1a221e', '#2e3836'])
      + `<path d="M48 92h40v4h-40Z" fill="#9a8260"/>`, { transform: 'translate(26 12)' });
    put(s, ``
      + `<path d="M316 176V70H348V176Z" fill="#7e6648"/><path d="M319 176V73H345V176Z" fill="${LG(s, [[0, '#1e160e'], [.6, '#3a2a1a'], [1, '#6a4a2a']])}"/>`);
    /* Menschen hinter dem Tisch und an den Enden (Unterkörper vom Tisch verdeckt) */
    const clipId = 'am' + Math.floor(Math.random() * 1e6), cp = sv('clipPath', { id: clipId }); cp.innerHTML = `<rect x="0" y="0" width="${W}" height="156"/>`; s.append(cp);
    const schatten = put(s, '', { style: 'pointer-events:none' }), hinter = put(s, '', { 'clip-path': `url(#${clipId})` });
    const K = 1.5, Y = 152 + 58 * K, SCH = RG(s, [[0, '#2a1608', .22], [.6, '#2a1608', .1], [1, '#2a1608', 0]]), LP = [150, 262];
    const fig = (x, oo, dy = 0, k = K, ohneSchatten) => { const m = MENSCH_VORN(s, oo), wg = sv('g', { transform: `translate(${x} ${(Y + dy + 58 * (k - K)).toFixed(1)}) scale(${k})` }); wg.append(m); hinter.append(wg); if (ohneSchatten) return wg;
      const lx = LP.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a); schatten.innerHTML += `<ellipse cx="${(x + (x - lx) * .4).toFixed(1)}" cy="${(Y + dy - 90 * k).toFixed(1)}" rx="${(19 * k).toFixed(1)}" ry="${(30 * k).toFixed(1)}" fill="${SCH}"/>`; return wg; };
    /* Magd in der Tür rechts (steht, weiter hinten) */
    { const wg = fig(332, { koerper: -.5, kleid: '#8a6a4a', mantel: 'L', umhang: '#5a6a7a', haar: 'lang', bart: 'keiner', hairC: '#4a2e1c', skin: '#e0b088', gesicht: .9, breit: .86, nase: .92, gest: 'ruhe', blick: 'links', neig: -5, arme: { R: [[-11.6, -66], [-5.4, -71], 'halt', 140], L: [[11.6, -66], [5.4, -71], 'halt', 220] } }, -34, 1);
      s.append(wg);
      wg.insertAdjacentHTML('beforeend', `<path d="M-9 -73C-9 -68 -4 -66 0 -66S9 -68 9 -73Z" fill="${LG(s, [[0, '#c8905a'], [1, '#7a4a28']])}"/><ellipse cx="0" cy="-73" rx="9" ry="1.6" fill="#5a3a1a"/><path d="M-5 -74c1 -3 3 -3 4 -1c1 -2 3 -2 4 0" stroke="#6a8a3a" stroke-width="1" fill="none"/>`); }
    /* dicht gedrängt in zwei versetzten Reihen hinter dem kurzen Tisch; die hintere Reihe etwas kleiner (weiter weg), Köpfe auf Augenhöhe */
    const T = [
      /* hintere Reihe */
      [142, { koerper: .35, kleid: '#9a6a3a', haar: 'locken', bart: 'voll', hairC: '#2a1a10', skin: '#a86e4a', nase: 1.1, gest: 'frage', blick: 'links', brauen: 'frage', dreh: -.3, neig: -4, mund: 'spricht' }, -6, 1.36],
      [200, { koerper: -.3, kleid: '#3e3a30', mantel: 'L', umhang: '#2a2620', haar: 'lang', bart: 'voll', hairC: '#16100a', skin: '#b87a54', nase: 1.15, gest: 'ruhe', blick: 'unten', brauen: 'ernst', neig: -3, gesicht: .96, arme: { R: [[-14.8, -62], [-8, -57], 'halt', 150], L: [[15, -63], [9.6, -60], 'halt', 210] }, stueck: ['L'] }, -6, 1.36],
      [238, { koerper: -.1, kleid: '#6a5a7a', mantel: 'beide', umhang: '#4a3a2a', haar: 'kurz', bart: 'voll', hairC: '#6a5e52', bartC: '#8a8074', skin: '#c48a62', alter: .45, nase: 1.12, gest: 'ruhe', blick: 'unten', brauen: 'ruhig', neig: -5, arme: { R: [[-13.6, -63.6], [-4.6, -66.4], 'halt', 120] }, stueck: ['R'] }, -6, 1.36],
      [278, { koerper: -.45, kleid: '#7a3a2a', haar: 'locken', bart: 'stoppel', hairC: '#1e1410', skin: '#9a6440', gesicht: .98, gest: 'ruhe', blick: 'links', brauen: 'ruhig', neig: -3 }, -6, 1.36],
      /* vordere Reihe */
      [118, { koerper: .6, kleid: '#6a6a4a', mantel: 'beide', umhang: '#4a4a3a', haar: 'kurz', bart: 'voll', hairC: '#5e5044', bartC: '#7a6e62', skin: '#c48a62', alter: .4, nase: 1.2, gest: 'kinn', blick: 'rechts', brauen: 'ernst', gesicht: 1.04 }, 4, 1.5],
      [164, { koerper: .5, kleid: '#6a5a3a', mantel: 'R', umhang: '#3a4a6a', haar: 'glatze', bart: 'kurz', hairC: '#5a4e44', bartC: '#7e746a', skin: '#c89070', alter: .5, nase: 1.22, gesicht: 1.06, gest: 'ruhe', blick: 'rechts', brauen: 'ruhig', arme: { L: [[16.4, -64], [22, -64], 'offen', 230] } }, 2, 1.52],
      [214, { koerper: -.5, kleid: '#5a6a4a', haar: 'lang', bart: 'voll', hairC: '#5a3a22', skin: '#d0a07a', nase: 1.05, gest: 'ruhe', blick: 'links', brauen: 'ruhig', neig: -4, arme: { R: [[-17, -69], [-22.4, -71.6], 'halt'] }, stueck: ['R'] }, 0, 1.52],
      [258, { koerper: -.35, kleid: '#4a6a8a', mantel: 'L', umhang: '#8a4a3a', haar: 'kurz', bart: 'keiner', hairC: '#6a4426', skin: '#e2b490', gesicht: .93, gest: 'ruhe', blick: 'unten', brauen: 'ruhig', neig: -7, breit: .94, arme: { R: [[-12.6, -63.4], [-2.4, -65.4], 'halt', 150], L: [[12.6, -63.4], [2.4, -65.4], 'halt', 210] }, stueck: ['M'] }, 4, 1.5],
      [298, { koerper: -.2, kleid: '#bcaa88', mantel: 'R', umhang: '#7a6248', haar: 'lang', bart: 'voll', hairC: '#3e2a1a', skin: '#d4a07a', nase: 1.08, gest: 'brot', blick: 'unten', brauen: 'ruhig', neig: -2, borte: '#a8946a' }, 2, 1.5]];
    /* Bewegung: Jesus bricht das Brot; danach geht es durch die Reihen. Wer noch kein Brot hat, erscheint zuerst ohne (Variante A), dann mit seinem Stück (B). */
    const VOR = { 4: { blick: 'rechts', mund: 'spricht', arme: { L: [[14.8, -63], [8.6, -58.4], 'halt', 210] } }, 6: { blick: 'links', mund: 'spricht', arme: { R: [[-14.8, -63], [-8.6, -58.4], 'halt', 150] }, stueck: [] },
      1: { stueck: [], blick: 'unten', arme: { L: [[15, -63], [9.6, -60], 'halt', 210], R: [[-14.8, -62], [-8, -57], 'halt', 150] } }, 2: { stueck: [], blick: 'links', mund: 'spricht', arme: { R: [[-14.8, -63], [-8.6, -58.4], 'halt', 150] } },
      7: { stueck: [], blick: 'rechts', dreh: .2, arme: { R: [[-14.8, -63], [-8.6, -58.4], 'halt', 150], L: [[14.8, -63], [8.6, -58.4], 'halt', 210] } } };
    const vari = {}, reihe = T.map((tt, i) => { if (i === 8) { const w = sv('g', {}); hinter.append(w); vari.J = [0, .3, .65, 1].map((bt, j) => { const g = fig(tt[0], Object.assign({}, tt[1], { brotAuf: bt }), tt[2], tt[3], j > 0); w.append(g); return g; }); return [i, w]; }
      if (VOR[i]) { const a = fig(tt[0], Object.assign({}, tt[1], VOR[i]), tt[2], tt[3]), b2 = fig(tt[0], tt[1], tt[2], tt[3], 1); vari[i] = [a, b2]; return [i, a]; }
      return [i, fig(tt[0], tt[1], tt[2], tt[3])]; }); const jg = reihe[8][1];
    /* Tisch: kurz, Platte von oben, Tuch mit Falten und Borte */
    put(s, `<path d="M96 152H324L338 174H82Z" fill="${LG(s, [[0, '#cdbd9a'], [1, '#ad9c7a']])}"/><path d="M96 152H324" stroke="#9a8a6a" stroke-width=".6"/>`
      + `<path d="M82 174H338V194C320 192 300 196 280 194S240 192 220 195S180 192 160 194S120 192 100 194S88 192 82 194Z" fill="${LG(s, [[0, '#a8987a'], [1, '#6e6048']])}"/>`
      + Array.from({ length: 17 }, (_, i) => `<path d="M${(86 + i * 15).toFixed(0)} 175C${(97 + i * 15).toFixed(0)} 182 ${(95 + i * 15).toFixed(0)} 188 ${(97 + i * 15).toFixed(0)} 194" stroke="#6a5c44" stroke-width=".6" fill="none" opacity=".5"/>`).join('')
      + `<path d="M82 178H338" stroke="#5a6a8a" stroke-width="1.4" opacity=".7"/><path d="M82 180.4H338" stroke="#5a6a8a" stroke-width=".5" opacity=".6"/>`);
    const lampe = (x, y, k = 1) => `<ellipse cx="${x + 2 * k}" cy="${y + 1}" rx="${11 * k}" ry="${2 * k}" fill="#000" opacity=".25"/><path d="M${x - 9 * k} ${y}c0 ${-6 * k} ${8 * k} ${-7 * k} ${14 * k} ${-6 * k}l${7 * k} ${-3 * k}c${-1 * k} ${4 * k} ${-3 * k} ${6 * k} ${-6 * k} ${7 * k}c${2 * k} ${4 * k} ${-2 * k} ${6 * k} ${-8 * k} ${6 * k}c${-4 * k} 0 ${-7 * k} ${-1 * k} ${-7 * k} ${-4 * k}Z" fill="${LG(s, [[0, '#d09a62'], [1, '#8a5a30']])}"/><circle cx="${x - 1 * k}" cy="${y - 5 * k}" r="${1.6 * k}" fill="#3a2010"/>`;
    const fladen = (x, y, k = 1) => `<ellipse cx="${x}" cy="${y + 1}" rx="${10 * k}" ry="${2.4 * k}" fill="#000" opacity=".18"/><ellipse cx="${x}" cy="${y}" rx="${10 * k}" ry="${2.8 * k}" fill="${LG(s, [[0, '#f4dcaa'], [1, '#c89656']])}"/>` + [[-4, -.6], [0, .4], [4, -.4], [-2, 1], [2.6, 1]].map(([dx, dy]) => `<circle cx="${x + dx * k}" cy="${y + dy * k}" r="${.5 * k}" fill="#9a6a34"/>`).join('');
    const schale = (x, y, k, inh) => `<ellipse cx="${x}" cy="${y + 1.4 * k}" rx="${8 * k}" ry="${2 * k}" fill="#000" opacity=".2"/><path d="M${x - 8 * k} ${y}c0 ${3 * k} ${4 * k} ${4.4 * k} ${8 * k} ${4.4 * k}s${8 * k} ${-1.4 * k} ${8 * k} ${-4.4 * k}Z" fill="${LG(s, [[0, '#b87a4a'], [1, '#6a3a1a']], 0)}"/><ellipse cx="${x}" cy="${y}" rx="${8 * k}" ry="${1.8 * k}" fill="#5a2e14"/>` + inh;
    const becher = (x, y, k = 1) => `<ellipse cx="${x}" cy="${y + .6}" rx="${4 * k}" ry="${1 * k}" fill="#000" opacity=".25"/><path d="M${x - 3.4 * k} ${y}l${-.6 * k} ${-8 * k}h${8 * k}l${-.6 * k} ${8 * k}Z" fill="${LG(s, [[0, '#7a3e20'], [.35, '#c8784a'], [1, '#6a341a']], 0)}"/><ellipse cx="${x}" cy="${y - 8 * k}" rx="${4 * k}" ry="${1 * k}" fill="#6a1424"/>`;
    put(s, lampe(150, 166, .9) + lampe(262, 166, .9) + fladen(118, 162, .85) + fladen(198, 160, .8)
      + schale(176, 165, .9, `<path d="M170 164q3 -4 6 -1q3 -4 6 0" stroke="#5a8a3a" stroke-width="1.6" fill="none"/>`) + schale(236, 163, .85, `<ellipse cx="236" cy="162.8" rx="4.2" ry="1" fill="#8a4a2a"/>`)
      + becher(100, 170, .9) + becher(132, 169) + becher(222, 170, .9) + becher(326, 170, .9)
      + [[190, 168], [194, 169], [248, 168]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="1" fill="#5a2a14"/>`).join(''));
    put(s, lampe(94, 139, .55)); const flammen = [[160.4, 157.6, .9], [272.6, 157.6, .9], [100.2, 133.6, .55]].map(([x, y, k]) => { const fl = put(s, `<circle cx="${x}" cy="${y - 4 * k}" r="${20 * k}" fill="${RG(s, [[0, '#fff2b8', .8], [.35, '#ffc060', .26], [1, '#ff9030', 0]])}"/><path d="M${x} ${y - 10 * k}c${2.6 * k} ${3.4 * k} ${3.8 * k} ${6 * k} ${3.8 * k} ${7.6 * k}a${3.8 * k} ${3.8 * k} 0 0 1 ${-7.6 * k} 0c0 ${-1.6 * k} ${1.2 * k} ${-4.2 * k} ${3.8 * k} ${-7.6 * k}Z" fill="${U('flame')}"/>`); fl.style.transformBox = 'fill-box'; fl.style.transformOrigin = 'center bottom'; return fl; });
    flicker(ctx, flammen);
    const kelch = put(s, becher(304, 172, 1.15));
    const geld = put(s, `<path d="M205 168q-6 -1 -5.4 -6q.6 -4 5.4 -4.6h.6q4.8 .6 5.4 4.6q.6 5 -5.4 6Z" fill="${RG(s, [[0, '#a07a50'], [1, '#4a321a']], .4, .4, .7)}"/><path d="M202.4 158l3 -2.4 3 2.4" stroke="#c8a070" stroke-width="1.1" fill="none"/>`);
    /* Boden; Krug, Schale und Tuch zur Fußwaschung auf einem Wandbord unter dem Fenster */
    put(s, `<path d="M0 194H${W}V230H0Z" fill="${LG(s, [[0, '#3e2e1e'], [1, '#22180e']])}"/>`, { style: 'pointer-events:none' });
    const wasser = put(s, `<path d="M64 140H102V143H64Z" fill="#6a4a2c"/><g transform="translate(66 17) scale(.55)"><ellipse cx="26" cy="222" rx="22" ry="4" fill="#000" opacity=".35"/><path d="M12 220c-7 0 -9 -13 -6 -20l3 -8h10l3 8c3 7 1 20 -6 20Z" fill="${LG(s, [[0, '#a86a40'], [.35, '#d89a64'], [1, '#6a3e20']], 0)}"/><rect x="9" y="190" width="13" height="4" rx="1.6" fill="#8a5030"/>`
      + `<path d="M24 222c0 -5 7 -7 16 -7s16 2 16 7c-2 2 -9 3 -16 3s-14 -1 -16 -3Z" fill="${LG(s, [[0, '#c08a5a'], [1, '#6a4428']])}"/><ellipse cx="40" cy="216" rx="14" ry="2.4" fill="${LG(s, [[0, '#b8d4ec'], [1, '#5a7ea4']])}"/><path d="M50 214c3 -2 7 -1 9 2l-2 8c-2 -2 -5 -2 -7 0Z" fill="${LG(s, [[0, '#fbf6ea'], [1, '#d4c8ae']], 0)}"/></g>`);
    s.insertBefore(wasser, schatten); /* an der Wand, hinter den Menschen */
    /* vorn: drei mit dem Rücken zu uns, im Gegenlicht der Lampen */
    /* vorn: vier sitzen direkt am Tisch, mit dem Rücken zu uns; Köpfe und Schultern ragen über die Tischkante, Hände auf dem Tisch */
    const KB = 1.68, YB = 177 + 80 * KB;
    const vorn = (x, oo, dy = 0) => { const m = MENSCH_HINTEN(s, oo), wg = sv('g', { transform: `translate(${x} ${(YB + dy).toFixed(1)}) scale(${KB})` }); wg.append(m); s.append(wg); };
    vorn(96, { kleid: '#5a4a3a', umhang: '#8a6a3a', haar: 'locken', hairC: '#2a1a10', bart: 'voll', skin: '#a86e4a', dreh: .6, arm: 'tisch', armSeite: 1 }, 2);
    vorn(138, { kleid: '#4a5a6a', haar: 'kurz', hairC: '#5a4e44', bart: 'kurz', bartC: '#6e6458', skin: '#c48a62', dreh: -.45, breit: 1.04 });
    vorn(204, { kleid: '#6a4a5a', haar: 'lang', hairC: '#3a2616', bart: 'voll', skin: '#b07a52', dreh: .25, arm: 'tisch', armSeite: -1 }, -3);
    vorn(334, { kleid: '#7a5a4a', umhang: '#4a5a4a', haar: 'kurz', hairC: '#5a3a22', bart: 'kurz', skin: '#d4a07a', dreh: -.6, arm: 'tisch', armSeite: -1, armMantel: 1 }, 2);
    let NACHT = null;
    /* Gerechnetes Licht (22.12.2026): drei Lichtbilder derselben Szene – linke Lampe, rechte Lampe, Brot –, jedes für sich mit Relief und Schatten berechnet
       (Quellen: religion/licht/). Sie werden übereinander aufgehellt (screen); die Stärke jedes Lichts folgt dem Ablauf und dem Flackern. Die Zeichnung darunter bleibt nur zum Antippen. */
    const LICHT = { nacht: 1, brot: 0, k: -1 }, zeichnung = [...s.children].filter(e => e.tagName === 'g');
    { const D = ABENDMAHL_LICHT, bx = v => (66 + v / 5).toFixed(2), by = v => (62 + v / 5).toFixed(2), [x0, y0, x1, y1] = D.b;
      put(s, `<rect x="0" y="0" width="${W}" height="${H}" fill="#000"/>`, { style: 'pointer-events:none' });
      LICHT.g = ['l', 'r', 'j'].map(q => { const g = put(s, `<image href="${D.voll[q]}" x="66" y="62" width="292" height="152"/>` + D.bild.map(b => `<image class="f" visibility="hidden" href="${b[q]}" x="${bx(x0)}" y="${by(y0)}" width="${(x1 - x0) / 5}" height="${(y1 - y0) / 5}"/>`).join(''), { style: 'mix-blend-mode:screen;pointer-events:none' }); return { g, f: [...g.querySelectorAll('.f')] }; });
      s.style.isolation = 'isolate';
      LICHT.bild = k => { if (k === LICHT.k) return; LICHT.k = k; LICHT.g.forEach(({ f }) => f.forEach((e, i) => e.setAttribute('visibility', i === k - 1 ? 'visible' : 'hidden'))); };
      let zt = 0; const fl = p => 1 + .045 * Math.sin(zt * 7.3 + p) + .03 * Math.sin(zt * 12.7 + p * 2.1) + .025 * Math.sin(zt * 3.1 + p * 3.7);
      LICHT.setz = () => { const hell = 1 - LICHT.nacht, a = .28 + .54 * hell; LICHT.g[0].g.setAttribute('opacity', Math.min(1, a * fl(0)).toFixed(3)); LICHT.g[1].g.setAttribute('opacity', Math.min(1, a * fl(2)).toFixed(3)); LICHT.g[2].g.setAttribute('opacity', (LICHT.brot * hell).toFixed(3)); flammen.forEach(e => e.setAttribute('opacity', (.55 + .45 * hell).toFixed(3))); };
      ctx.add({ tick(dt) { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) zt += dt; LICHT.setz(); } }); }
    flammen.forEach(fl => s.append(fl));
    const ziele = [[jg, 'Brot', 'Jesus nimmt das Brot, spricht den Segen, bricht es und sagt: Das ist mein Leib (nach Mk 14,22).'], [kelch, 'Becher', 'Er reicht den Becher mit Wein: Das ist mein Blut des Bundes, vergossen für viele (nach Mk 14,24).'], [wasser, 'Krug, Schale und Tuch', 'Jesus wäscht den Jüngern die Füße und dient ihnen (nach Joh 13).'], [fen, 'Fenster zum Ölberg', 'In dieser Nacht betet Jesus am Ölberg in Angst.'], [geld, 'Beutel', 'Judas verrät ihn für dreißig Silberstücke.']];
    const halo = put(s, `<circle r="30" fill="${RG(s, [[0, '#fff4c8', .5], [1, '#ffd75e', 0]])}"/>`, { opacity: 0, style: 'transition:opacity .3s;pointer-events:none' });
    ziele.forEach(([g, n, c]) => tap(g, () => { const b = g.getBBox(), m = s.getScreenCTM().inverse().multiply(g.getScreenCTM()), pt = new DOMPoint(b.x + b.width / 2, b.y + b.height / 2).matrixTransform(m); halo.setAttribute('transform', `translate(${pt.x.toFixed(0)} ${pt.y.toFixed(0)})`); halo.setAttribute('opacity', 1); ctx.cap(c); }, n));
    /* Ablauf „Jesus bricht das Brot“: Zeit t in Sekunden; jeder Zustand folgt allein aus t */
    const zeige = (arr, j) => arr.forEach((g, i) => g.setAttribute('visibility', i === j ? 'visible' : 'hidden'));
    /* Aufleuchten um das Brot, wenn Jesus es bricht; der Raum wird dabei ein wenig heller */
    const leucht = put(s, `<circle r="52" fill="${RG(s, [[0, '#ffffff', 1], [.12, '#fff6d8', .95], [.35, '#ffe2a0', .5], [.65, '#ffc870', .16], [1, '#ffb050', 0]])}" style="mix-blend-mode:screen"/><circle r="12" fill="${RG(s, [[0, '#ffffff', .9], [1, '#fff4d0', 0]])}"/>`, { opacity: 0, style: 'pointer-events:none' });
    const krumen = put(s, '', { style: 'pointer-events:none' });
    const mitte = el => { const b = el.getBBox(), m = s.getScreenCTM().inverse().multiply(el.getScreenCTM()), q = new DOMPoint(b.x + b.width / 2, b.y + b.height / 2).matrixTransform(m); return [q.x, q.y]; };
    /* [Empfänger, Start (Sek.), Herkunft: 'J' Jesus links/rechts oder Empfänger-Index] */
    const WEG = []; /* Norbert: kein Brot in den Händen der Jünger – allein das Brechen */
    let P0 = null;
    const ankern = () => { if (P0) return; P0 = {}; const J = vari.J[3]; J.setAttribute('visibility', 'visible'); const hl = [...J.querySelectorAll('.brotH')]; P0.Jl = mitte(hl.find(e => e.dataset.sg === '-1')); P0.Jr = mitte(hl.find(e => e.dataset.sg === '1'));
      WEG.forEach(([i]) => { const b2 = vari[i][1]; b2.setAttribute('visibility', 'visible'); const st = b2.querySelector('.stueck'); P0[i] = st ? mitte(st) : P0.Jl; }); };
    const stand = t => { const bj = t < 1.2 ? 0 : t < 1.6 ? 1 : t < 2.0 ? 2 : 3; zeige(vari.J, bj);
      const sm = (a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); }, auf = sm(1.3, 2.2) - .35 * sm(2.8, 4.6);
      if (P0) leucht.setAttribute('transform', `translate(${((P0.Jl[0] + P0.Jr[0]) / 2).toFixed(1)} ${((P0.Jl[1] + P0.Jr[1]) / 2).toFixed(1)})`); leucht.setAttribute('opacity', P0 ? (auf * .3).toFixed(3) : 0);
      LICHT.brot = sm(1.3, 2.4) * (1 - .3 * sm(3.2, 5.2)); LICHT.bild(Math.round(8 * sm(1.0, 2.5)));
      /* kein Flug: das Stück erscheint ruhig in den Händen (weiche Überblendung der Haltung) */
      WEG.forEach(([i, t0]) => { const u = Math.max(0, Math.min(1, (t - t0) / .35)), [A, B] = vari[i], st = B.querySelector('.stueck'); if (st) st.setAttribute('opacity', Math.max(0, Math.min(1, (t - t0) / 1.1)).toFixed(3)); A.setAttribute('visibility', u < 1 ? 'visible' : 'hidden'); B.setAttribute('visibility', u > 0 ? 'visible' : 'hidden'); A.setAttribute('opacity', (1 - u).toFixed(3)); B.setAttribute('opacity', u.toFixed(3)); });
      ctx.cap(t < .05 ? '' : t < 1.2 ? 'Jesus nimmt das Brot und spricht den Lobpreis.' : t < 2.6 ? 'Er bricht das Brot …' : t < 3.6 ? '… und sagt: Nehmt, das ist mein Leib (nach Mk 14,22).' : '„Tut dies zum Andenken an mich“ (nach Lk 22,19).'); };
    Object.keys(vari).forEach(k => { if (k !== 'J') zeige(vari[k], 0); }); stand(0);
    /* läuft auch bei „Animationen reduzieren“: hier ist die Bewegung der Inhalt */
    /* Er bricht das Brot; der Knopf verschwindet. Nach einer Weile klingt das Leuchten ab, Jesus hält wieder das ganze Brot, und der Knopf kommt wieder. */
    /* Norbert: Die Szene beginnt in völliger Dunkelheit; auf den Knopf hin wird es hell, Jesus bricht das Brot, es leuchtet auf,
       dann wird es wieder vollständig dunkel und der Knopf erscheint wieder */
    const DMAX = 1, EIN = 1.4, ENDE = 5.6, HALT = 5, AUS = 2.4, dunkel = { setAttribute: (_, v) => { LICHT.nacht = +v; } };
    const knopf = () => sbtn(ctx, 'Jesus bricht das Brot', bt => { bt.remove(); ankern(); let tt = 0; const o2 = ctx.add({ tick(dt) { tt += dt;
      const sm = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
      if (tt <= EIN + ENDE) { dunkel.setAttribute('opacity', (DMAX * (1 - sm(tt / EIN))).toFixed(3)); stand(Math.max(0, tt - EIN * .6)); }
      else if (tt > EIN + ENDE + HALT && tt < EIN + ENDE + HALT + AUS) { dunkel.setAttribute('opacity', (DMAX * sm((tt - EIN - ENDE - HALT) / AUS)).toFixed(3)); }
      else if (tt >= EIN + ENDE + HALT + AUS) { TICK.delete(o2); dunkel.setAttribute('opacity', DMAX); stand(0); knopf(); } } }); });
    knopf();
    /* enger Ausschnitt (Norbert): ohne Decke und Seitenwände, die Menschen nah */
    zeichnung.forEach(g => { if (!flammen.includes(g)) g.style.opacity = 0; }); LICHT.setz();
    s.setAttribute('viewBox', '66 62 292 152');
    return s;
  },
});