'use strict';/*teil*/

const HIRTEN_LICHT={"b":{"L":[216,552,461,967],"R":[663,487,879,999]},"voll":{"f":"","e":""},"bild":[{"fL":"","fR":"","eL":"","eR":""},{"fL":"","fR":"","eL":"","eR":""},{"fL":"","fR":"","eL":"","eR":""},{"fL":"","fR":"","eL":"","eR":""},{"fL":"","fR":"","eL":"","eR":""},{"fL":"","fR":"","eL":"","eR":""},{"fL":"","fR":"","eL":"","eR":""},{"fL":"","fR":"","eL":"","eR":""}],"engel":"","eb":[200,40,880,650]};
Object.assign(SZ, {
  /* ===== Die Hirten auf dem Feld bei Betlehem (nach Lk 2,8–14) ===== */
  hirten(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, 'Nacht auf dem Feld vor Betlehem. Hirten halten Wache bei ihren Schafen: zwei Hirten am Feuer: links sitzt ein alter Hirte auf einem Stein und wärmt sich die Hände, rechts steht ein Hirte mit seinem Stab. Auf dem Hügel liegt Betlehem mit wenigen Lichtern. Auf Tippen wird es hell: Ein Engel erscheint in einem großen Licht, die Hirten erschrecken, schützen die Augen und blicken nach oben.');
    const r = RND(41); r();
    /* Himmel, Sterne, Hügel, Betlehem */
    put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#060a20'], [.5, '#101a40'], [.8, '#1e2a52'], [1, '#2a3058']])}"/>`
      + Array.from({ length: 90 }, () => { const x = r() * W, y = r() * 120, rr = r() < .1 ? 1.1 : .3 + r() * .5; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(2)}" fill="#fff" opacity="${(.4 + r() * .6).toFixed(2)}"/>`; }).join('')
      + `<path d="M0 150C60 132 120 138 180 142S300 116 420 124V230H0Z" fill="#1a2238"/>`
      + `<path d="M260 124C290 108 330 104 360 108S410 116 420 120V152H250Z" fill="#20283e"/>`
      + Array.from({ length: 16 }, (_, i) => { const x = 292 + i * 6.4 + r() * 3, h = 6 + r() * 7, y = 112 - Math.sin(i / 15 * Math.PI) * 6; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}v${(-h).toFixed(1)}h${(5 + r() * 3).toFixed(1)}v${h.toFixed(1)}Z" fill="${['#2c3248', '#343a52', '#282e44'][i % 3]}"/>` + (r() < .45 ? `<rect x="${(x + 1.6).toFixed(1)}" y="${(y - h * .6).toFixed(1)}" width="1.4" height="1.6" fill="#ffd27a" opacity=".9"/>` : ''); }).join('')
      + `<path d="M0 170C80 158 160 162 240 166S360 160 420 158V230H0Z" fill="${LG(s, [[0, '#2a3022'], [1, '#1a1e16']])}"/>`
      + Array.from({ length: 60 }, () => { const x = r() * W, y = 172 + r() * 56; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(-1 + r() * 2).toFixed(1)} -${(2 + r() * 3).toFixed(1)}" stroke="#3a4228" stroke-width=".7"/>`; }).join(''));
    /* Licht der Herrlichkeit: zunächst unsichtbar */
    const licht = put(s, `<circle cx="206" cy="70" r="320" fill="${RG(s, [[0, '#fff6d0', .9], [.15, '#ffe8a0', .55], [.4, '#f0c070', .25], [1, '#d09050', 0]])}" style="mix-blend-mode:screen"/>`, { opacity: 0, style: 'pointer-events:none' });
    /* Flügel nach der Natur: Vorderkante steigt von der Schulter zum Handgelenk und weiter zur Spitze, Hinterkante schwingt zum Körper zurück.
       Lange Schwung- und Armfedern laufen von der Vorderkante zur Hinterkante, darüber drei Reihen kleiner Deckfedern; Spitzen weich grau. */
    const fgr = LG(s, [[0, '#ffffff'], [.6, '#fffaea'], [1, '#fff0c6']], 0), fgr2 = LG(s, [[0, '#ffffff'], [1, '#fff8e6']], 0);
    const fl = (sd, k, dunkel) => { const q = (a, b, c, t) => [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]];
      const A = t => t < .55 ? q([6, -24], [14, -60], [40, -78], t / .55) : q([40, -78], [56, -88], [70, -100], (t - .55) / .45), T = t => q([12, -6], [56, -20], [70, -100], t);
      const f = v => v.toFixed(1), fed = (B, E, w, fill, st) => { const dx = E[0] - B[0], dy = E[1] - B[1], L = Math.hypot(dx, dy), nx = -dy / L * w / 2, ny = dx / L * w / 2;
        return `<path d="M${f(B[0] + nx)} ${f(B[1] + ny)}C${f(B[0] + nx + dx * .6)} ${f(B[1] + ny + dy * .6)} ${f(E[0] + nx * .7)} ${f(E[1] + ny * .7)} ${f(E[0])} ${f(E[1])}C${f(E[0] - nx * .9)} ${f(E[1] - ny * .9)} ${f(B[0] - nx + dx * .6)} ${f(B[1] - ny + dy * .6)} ${f(B[0] - nx)} ${f(B[1] - ny)}Z" fill="${fill}" stroke="${st}" stroke-width=".45"/>`; };
      let o = `<path d="M6 -24C10 -50 20 -70 40 -78C52 -84 62 -92 70 -100C66 -82 62 -56 50 -34C40 -18 26 -8 12 -6Z" fill="#fff6de"/>`;
      /* Schwung- und Armfedern, von der Spitze zum Körper */
      for (let i = 22; i >= 0; i--) { const t = i / 22, B = A(Math.min(1, t * .98 + .01)), E0 = T(t), Bi = [B[0] + (E0[0] - B[0]) * .12, B[1] + (E0[1] - B[1]) * .12], E = [E0[0] + (t > .5 ? 3 : 1), E0[1] + 2];
        o += fed(Bi, E, t > .55 ? 6.5 : 7.5, fgr, '#e8cf92'); o += `<path d="M${f(Bi[0])} ${f(Bi[1])}L${f(E[0] * .96 + Bi[0] * .04)} ${f(E[1] * .96 + Bi[1] * .04)}" stroke="#ecd8a4" stroke-width=".35" opacity=".7"/>`; }
      /* drei Reihen Deckfedern, oben die kleinsten */
      [[.5, 6, 6.2, 16], [.3, 4.4, 5.4, 18], [.14, 3, 4.4, 20]].forEach(([fr, len, w, n]) => { for (let i = n; i >= 0; i--) { const t = i / n * .92, B = A(t), E0 = T(t), P = [B[0] + (E0[0] - B[0]) * fr * .5, B[1] + (E0[1] - B[1]) * fr * .5], d = [E0[0] - B[0], E0[1] - B[1]], L = Math.hypot(...d), E = [P[0] + d[0] / L * len * 1.8, P[1] + d[1] / L * len * 1.8];
        o += fed(P, E, w, fgr2, '#ecd49a'); } });
      o += `<path d="M6 -24C10 -50 20 -70 40 -78C52 -84 62 -92 70 -100" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
      return `<g transform="translate(${6 * sd} -24) scale(${sd * k} ${k}) translate(-6 24)"${dunkel ? ' opacity=".9" filter="brightness(.9)"' : ''}>${o}</g>`; };
    const engel = put(s, `<circle cx="0" cy="-12" r="78" fill="${RG(s, [[0, '#fffdf0', .95], [.3, '#fff4c8', .55], [.7, '#ffe8a0', .15], [1, '#ffe8a0', 0]])}"/>` + fl(-1, .78) + fl(1, .78)
      + `<path d="M-6.4 -24C-9 -10 -12 8 -14 22C-16 30 -22 36 -26 40C-14 42 -4 38 4 41C10 43 18 40 24 34C18 30 14 22 12 12C10 0 8 -14 6.4 -24C3 -27 -3 -27 -6.4 -24Z" fill="${LG(s, [[0, '#ffffff'], [.7, '#fff8e8', .95], [1, '#fff2d0', .2]])}"/>`
      + `<path d="M-2 -18C-4 0 -8 22 -18 38M3 -18C4 2 2 24 -2 40M6 -12C8 8 12 24 20 36" stroke="#e4d6b8" stroke-width=".8" fill="none" opacity=".7"/><path d="M-7 -12Q0 -9 7 -12" stroke="#e8cf8a" stroke-width="1.6" fill="none"/><path d="M6 -12C12 -6 16 -4 22 -6" stroke="#e8cf8a" stroke-width=".9" fill="none" opacity=".8"/>`
      + `<path d="M-6 -22C-13 -17 -19 -12 -24 -8M6 -22C13 -17 19 -12 24 -8" stroke="#fffaf0" stroke-width="6.4" stroke-linecap="round" fill="none"/><circle cx="-25.4" cy="-7" r="2.2" fill="#fbe6cc"/><circle cx="25.4" cy="-7" r="2.2" fill="#fbe6cc"/>`
      + `<path d="M-1.6 -28.6h3.2v3.6h-3.2Z" fill="#f6dcc0"/><ellipse cx="0" cy="-33.6" rx="4.4" ry="5.2" fill="#fbe8d0"/><path d="M-4.6 -33.6C-5 -39 -2.6 -40.6 0 -40.6C2.6 -40.6 5 -39 4.6 -33.6C4 -36.4 2 -37.6 0 -37.4C-2 -37.6 -4 -36.4 -4.6 -33.6Z" fill="#f0d898"/>`
      + `<circle cx="-1.6" cy="-33.4" r=".45" fill="#6a5040"/><circle cx="1.6" cy="-33.4" r=".45" fill="#6a5040"/><path d="M-1 -30.8Q0 -30.2 1 -30.8" stroke="#c89078" stroke-width=".4" fill="none"/>`,
      { opacity: 0, transform: 'translate(206 100) scale(.98)', style: 'pointer-events:none' });
    /* Schafe in der Ferne und nah */
    put(s, [[40, 176, .4, 1, 'weide'], [128, 172, .38, -1, 'weide'], [300, 170, .36, -1, 'auf'], [372, 176, .42, 1, 'weide'], [398, 172, .34, -1, 'liegt'], [66, 186, .5, 1, 'liegt'], [230, 168, .32, 1, 'weide']].map(([x, y, k, f, a], i) => SCHAF(s, x, y, k, f, a, 11 + i)).join(''));
    /* Feuer */
    put(s, `<ellipse cx="206" cy="212" rx="80" ry="22" fill="${RG(s, [[0, '#ffb060', .5], [1, '#ff8030', 0]])}"/><ellipse cx="206" cy="212" rx="16" ry="4" fill="#1a120a"/>`
      + [[-10, -2, 25], [8, -1, -20], [-2, -3, 70]].map(([dx, dy, a]) => `<rect x="${195 + dx}" y="${206 + dy}" width="24" height="3.8" rx="1.8" fill="#4a3220" transform="rotate(${a} ${206 + dx} ${208 + dy})"/>`).join(''));
    const vorFeuer = s.children.length; feuer(ctx, s, 206, 210, 1.1); const flammen = [...s.children].slice(vorFeuer).filter(e => e.tagName !== 'defs');
    /* Die Hirten: jeder ein anderer Mensch */
    const hirt = [];
    const neu = (x, y, k, f, o, A, B, stab) => { const g = SEITENFIG(o), w = sv('g', { transform: `translate(${x} ${y}) scale(${k * f} ${k})` }); w.append(g); s.append(w);
      let st = null; if (stab) { st = MENSCH.sv('path', { stroke: '#7a5a34', 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' }); g.gArm.prepend(st); }
      const set = t => { const J = g.pose(POSE_MIX(A, B, t)); if (st) st.setAttribute('d', STAB(J, stab === 'kurz' ? 20 : 0)); }; set(0); hirt.push(set); return g; };
    /* nur zwei Hirten: links und rechts vom Feuer (Norbert, 06.12.) */
    /* am Feuer: alter Hirte auf einem Stein, wärmt die Hände */
    put(s, BROCKEN2(146, 216, 1.9, 5, .95, ['#5a5a54', '#7a7a70', '#3a3a36']));
    neu(150, 214, 1.02, 1, { kleid: '#7a6a5a', umhang: '#5a4a3a', bart: '#c4beb2', bartS: 'voll', hairC: '#c4beb2', skin: '#c48a62', alter: .9, nase: 1.25, ks: .9 },
      { hip: [0, -24], sp: [10, 16, 18], head: 14, ankleF: 18, ankleB: 13, wristF: [26, -42], wristB: [24, -44], openF: 1 },
      { hip: [0, -24], sp: [-6, -10, -8], head: -22, ankleF: 18, ankleB: 13, wristF: [12, -74], wristB: [20, -56], openF: 1 });
    /* rechts: Hirte steht mit dem Stab, wendet sich dem Feuer zu */
    neu(262, 222, 1.08, -1, { kleid: '#5a6a5a', rock: '#4a5a4a', umhang: '#8a6a4a', bart: '#4a3424', bartS: 'voll', hairC: '#4a3424', skin: '#d4a07a', nase: 1.05, guertel: '#3a2a1a' },
      { sp: [4, 6, 8], head: 10, wristF: [13, -58], wristB: [6, -48] }, { sp: [-12, -14, -10], head: -28, wristF: [13, -60], wristB: [10, -86], openF: 1, ankleF: 6, ankleB: -6 }, 1);
    /* nahe Schafe vorn */
    put(s, SCHAF(s, 30, 226, 1, 1, 'weide', 3) + SCHAF(s, 340, 228, 1, -1, 'liegt', 5) + SCHAF(s, 396, 216, .9, -1, 'auf', 9));
    /* warmer Schein des Feuers auf Gesichtern und Kleidern */
    put(s, `<ellipse cx="206" cy="196" rx="120" ry="70" fill="${RG(s, [[0, '#ffb060', .35], [.6, '#ff9040', .12], [1, '#ff8030', 0]])}" style="mix-blend-mode:screen"/>`, { style: 'pointer-events:none' });
    /* Muster wie Abendmahl/Martin: dunkel (Umrisse zu ahnen) – der Engel ersteht langsam aus dem Dunkel – alles wird Licht – wieder dunkel, Knopf kommt wieder */
    const cl = v => Math.max(0, Math.min(1, v)), sm = v => { v = cl(v); return v * v * (3 - 2 * v); };
    const DMAX = 1;
    /* Gerechnetes Licht (22.12.2026, Quellen: religion/licht/hirten.py): zwei Lichtbilder derselben Szene – Feuer mit Nachthimmel, Licht des Engels –,
       übereinander aufgehellt (screen), dazu neun Haltungen der Hirten und der Engel als eigenes Bild. Die Zeichnung darunter wird nicht mehr gezeigt. */
    const D = HIRTEN_LICHT, bx = v => (86 + v / 4.5).toFixed(2), by = v => (2 + v / 4.5).toFixed(2);
    [...s.children].forEach(e => { if (e.tagName !== 'defs' && e !== engel && !flammen.includes(e)) e.remove(); });
    put(s, `<rect x="86" y="2" width="300" height="222" fill="#000"/>`); s.style.isolation = 'isolate';
    const lb = ['f', 'e'].map(q => { const g = put(s, `<image href="${D.voll[q]}" x="86" y="2" width="300" height="222"/>` + D.bild.map((b, i) => `<g class="f" visibility="hidden">` + ['L', 'R'].map(w => { const [x0, y0, x1, y1] = D.b[w]; return `<image href="${b[q + w]}" x="${bx(x0)}" y="${by(y0)}" width="${((x1 - x0) / 4.5).toFixed(2)}" height="${((y1 - y0) / 4.5).toFixed(2)}"/>`; }).join('') + '</g>').join(''), { style: 'mix-blend-mode:screen;pointer-events:none' }); return { g, f: [...g.querySelectorAll('.f')] }; });
    let lk = -1; const bild = p => { const k = Math.round(8 * p); if (k !== lk) { lk = k; lb.forEach(({ f }) => f.forEach((e, i) => e.setAttribute('visibility', i === k - 1 ? 'visible' : 'hidden'))); } };
    { const ex = D.eb, q = v => ((v / 4.5 + 86) - 206) / .98, w = v => ((v / 4.5 + 2) - 100) / .98, c = engel.firstElementChild; engel.innerHTML = ''; c.setAttribute('opacity', .55); engel.append(c); const im = sv('image', { href: D.engel, x: q(ex[0]).toFixed(2), y: w(ex[1]).toFixed(2), width: ((ex[2] - ex[0]) / 4.5 / .98).toFixed(2), height: ((ex[3] - ex[1]) / 4.5 / .98).toFixed(2) }); engel.append(im); s.append(engel); }
    flammen.forEach((e, i) => { if (!i) [...e.children].slice(1).forEach(c => c.remove()); s.append(e); });
    let hl = 0, zt = 0; const feuerschein = () => { const fl = 1 + .05 * Math.sin(zt * 7.1) + .035 * Math.sin(zt * 12.3 + 1) + .03 * Math.sin(zt * 3.3 + 2); lb[0].g.setAttribute('opacity', Math.min(1, (.62 + .2 * hl) * fl).toFixed(3)); lb[1].g.setAttribute('opacity', hl.toFixed(3)); };
    const dunkel = { setAttribute: (_, v) => { hl = 1 - v; feuerschein(); } }; ctx.add({ tick(dt) { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { zt += dt; feuerschein(); } } });
    const hell = put(s, `<rect width="${W}" height="${H}" fill="${RG(s, [[0, '#fffbe8', .9], [.5, '#fff0c0', .55], [1, '#f6d890', .25]])}" style="mix-blend-mode:screen"/>`, { opacity: 0, style: 'pointer-events:none' });
    const T = 'font:italic 600 9.5px Georgia,serif;fill:#fff8e4;paint-order:stroke;stroke:#2a2010;stroke-width:2.6px;stroke-opacity:.5';
    const wort = put(s, `<text x="272" y="38" style="${T}">Fürchtet euch nicht!</text><text x="272" y="51" style="${T}">Euch ist heute</text><text x="272" y="63" style="${T}">der Retter geboren.</text><text x="272" y="73" style="font:500 6px var(--f-body,sans-serif);fill:#fff2d8;opacity:.9">nach Lk 2,10–11</text>`, { opacity: 0, style: 'pointer-events:none' });
    const zu = 'Hirten wachen in der Nacht bei ihren Schafen.';
    const stand = t => { const e = sm((t - .6) / 4.2), l = sm((t - 1.4) / 4), h = sm((t - 3) / 2.6);
      engel.setAttribute('opacity', e.toFixed(3)); engel.setAttribute('transform', `translate(206 ${(112 - 12 * e).toFixed(2)}) scale(${(.9 + .08 * e).toFixed(3)})`);
      licht.setAttribute('opacity', l.toFixed(3)); dunkel.setAttribute('opacity', (DMAX * (1 - l)).toFixed(3)); hell.setAttribute('opacity', (0 * h).toFixed(3));
      wort.setAttribute('opacity', sm((t - 5) / 1.2).toFixed(2)); const p = sm((t - 2.2) / 1.8); bild(p); };
    stand(0);
    const ENDE = 6.4, HALT = 5, AUS = 2.4;
    const knopf = () => sbtn(ctx, o.btn || 'Der Engel erscheint', bt => { bt.remove(); let tt = 0; const o2 = ctx.add({ tick(dt) { tt += dt;
      if (tt <= ENDE) { stand(tt); if (tt > 5) ctx.cap(o.cap || '„Fürchtet euch nicht! Euch ist heute der Retter geboren.“ (nach Lk 2,10–11)'); }
      else if (tt > ENDE + HALT && tt < ENDE + HALT + AUS) { const e = 1 - sm((tt - ENDE - HALT) / AUS); engel.setAttribute('opacity', e.toFixed(3)); licht.setAttribute('opacity', e.toFixed(3)); dunkel.setAttribute('opacity', (DMAX * (1 - e)).toFixed(3)); hell.setAttribute('opacity', (0 * e).toFixed(3)); wort.setAttribute('opacity', e.toFixed(3)); bild(e); if (e < .5) ctx.cap(zu); }
      else if (tt >= ENDE + HALT + AUS) { TICK.delete(o2); stand(0); ctx.cap(zu); knopf(); } } }); });
    knopf();
    ctx.cap(zu);
    s.setAttribute('viewBox', '86 2 300 222'); /* nah: Engel und die zwei Hirten links und rechts vom Feuer */
    return s;
  },
});