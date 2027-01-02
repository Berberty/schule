'use strict';/*teil*/

/* ===== Der Ostermorgen am Grab (nach Mt 27,62–66; 28,1–6), Muster der bewegten Szenen (06.12.2026) =====
   Dunkel, Umrisse zu ahnen. Soldaten bewachen das versiegelte Grab, zwei Frauen kommen mit Salbgefäßen.
   Knopf: Die Sonne geht links auf, der Stein rollt zur Seite, Licht fällt in das leere Grab, die Wachen weichen zurück.
   Schriftwort nach Mt 28,6. Dann wieder dunkel, der Knopf kommt wieder. */
function SOLDAT(s, o) {
  /* Römischer Wachsoldat: Kettenhemd bis über das Knie, rote Tunika darunter, nackte Beine mit Sandalen, Helm, Lanze; Schild lehnt am Boden */
  const M = MENSCH, w = sv('g', {}), id = 'sold' + Math.floor(Math.random() * 1e7), cp = M.sv('clipPath', { id }); cp.append(M.sv('rect', { x: -60, y: -160, width: 120, height: 128 })); s.append(cp);
  const sk = o.skin || '#c48a62';
  put(w, `<path d="M-6.6 -33L-6.2 -3.2H-2.4L-1.8 -33ZM1.8 -33L2.4 -3.2H6.2L6.6 -33Z" fill="${sk}"/><path d="M-6.6 -33L-6.4 -20M6.6 -33L6.4 -20" stroke="#000" stroke-opacity=".18" stroke-width="1.4"/>`
    + `<path d="M-7.6 -1.6Q-4.4 -3.6 -1.2 -1.6V.4H-7.6ZM1.2 -1.6Q4.4 -3.6 7.6 -1.6V.4H1.2Z" fill="#5a3a22"/><path d="M-6.4 -12L-2.2 -9M-6.4 -8L-2 -5.4M2.2 -12L6.4 -9M2 -8L6.4 -5.4" stroke="#5a3a22" stroke-width=".7"/>`
    + `<path d="M-15 -42L-15.8 -26.6Q0 -24.6 15.8 -26.6L15 -42Z" fill="#9a2e22"/><path d="M-8 -40L-8.6 -26M0 -40V-25.4M8 -40L8.6 -26" stroke="#6a1a14" stroke-width=".6" opacity=".6"/>`);
  const fig = M.sv('g', { 'clip-path': `url(#${id})` }); fig.append(MENSCH_VORN(s, Object.assign({ kleid: '#8a8c88', borte: '#b08a40', haar: 'kurz', bart: 'kurz', hairC: '#2a1a10', skin: sk, helm: 1, nase: 1.1, breit: 1.05, mantel: 'R', umhang: '#9a2e22' }, o))); w.append(fig);
  /* Ringe des Kettenhemds angedeutet */
  put(w, Array.from({ length: 7 }, (_, i) => `<path d="M-11 ${-72 + i * 5.4}Q0 ${-70.6 + i * 5.4} 11 ${-72 + i * 5.4}" stroke="#5a5c58" stroke-width=".4" fill="none" opacity=".45" stroke-dasharray=".8 .8"/>`).join(''));
  return w;
}

Object.assign(SZ, {
  grabmorgen(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, 'Früher Morgen in einem Garten vor Jerusalem. Links ist ein Grab in die lange Felswand gehauen, mit Fassade und einer Quadermauer darüber; ein großer runder Stein verschließt den Eingang. Zwei römische Soldaten mit Helm und Lanze halten Wache. Von rechts kommen zwei Frauen mit Salbgefäßen. In der Ferne auf einem Hügel stehen drei leere Kreuze. Auf Tippen geht rechts die Sonne auf, der Stein rollt zur Seite, Licht fällt in das leere Grab, die Soldaten stehen noch Wache.');
    const r = RND(28); r();
    const cl = v => Math.max(0, Math.min(1, v)), sm = v => { v = cl(v); return v * v * (3 - 2 * v); }, f = v => v.toFixed(1);
    /* Himmel: Nacht, darüber die Morgenröte, die beim Aufgehen der Sonne kommt */
    put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#0c1230'], [.45, '#1e2850'], [.62, '#3a3a5a']])}"/>`
      + Array.from({ length: 50 }, () => `<circle cx="${f(r() * W)}" cy="${f(r() * 90)}" r="${(.3 + r() * .5).toFixed(2)}" fill="#fff" opacity="${(.3 + r() * .5).toFixed(2)}"/>`).join(''));
    const morgen = put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#6a8cc0'], [.35, '#b8c4d8'], [.55, '#f4d6a8'], [.66, '#ffe4b0']])}"/>`, { opacity: 0 });
    const sonne = put(s, `<circle r="70" fill="${RG(s, [[0, '#fff8e0', .95], [.18, '#ffe8a8', .7], [.5, '#ffd080', .22], [1, '#ffc060', 0]])}"/><circle r="11" fill="#fffbec"/>`, { transform: 'translate(392 150)' });
    /* ferne Hügel mit Stadtmauer und den drei leeren Kreuzen – rechts, wo das Grab den Blick freigibt */
    put(s, `<g transform="translate(${W} 0) scale(-1 1)"><path d="M0 132C40 118 90 112 140 120S220 128 260 122V160H0Z" fill="#6a6a78"/>`
      + Array.from({ length: 12 }, (_, i) => { const x = 12 + i * 9 + r() * 3, h = 5 + r() * 6; return `<path d="M${f(x)} ${f(122 - h)}h${f(6 + r() * 4)}v${f(h + 6)}h${f(-(6 + r() * 4))}Z" fill="${['#7a7680', '#827e88', '#726e78'][i % 3]}"/>`; }).join('')
      + `<path d="M150 124C164 112 186 110 200 116L214 126H146Z" fill="#5e5e6a"/>` + [170, 180, 190].map((x, i) => `<path d="M${x} ${f(116 - (i === 1 ? 2 : 0))}v-11M${x - 3} ${f(108 - (i === 1 ? 2 : 0))}h6" stroke="#3a3440" stroke-width="1.1"/>`).join('') + '</g>');
    /* Garten: Boden, Weg von rechts, Gras, Ölbaum */
    put(s, `<g transform="translate(${W} 0) scale(-1 1)"><path d="M0 150C80 140 160 144 240 146S360 150 420 148V230H0Z" fill="${LG(s, [[0, '#4a6236'], [.45, '#34502c'], [1, '#2c4228']])}"/>`
      + `<path d="M40 230C80 200 140 186 230 184L300 186C260 192 200 204 150 230Z" fill="#b0a080" opacity=".55"/>`
      + Array.from({ length: 70 }, () => { const x = r() * W, y = 150 + r() * 78; return `<path d="M${f(x)} ${f(y)}l${f(-1 + r() * 2)} -${f(2 + r() * 3)}" stroke="#4f7a3c" stroke-width=".7"/>`; }).join('')
      + OELB2(22, 176, .55, 4) + '</g>');
    /* Das Grab wie auf der Folie „Die Karwoche“: Felswand mit gehauener Fassade, Mauer darüber, Rinne, Garten (GRAB aus szenen.js) */
    const TX = 210, TY = 200, EX = TX - 4, EY = TY;
    put(s, GRAB(false, true, 'ohne'), { transform: `translate(${TX} ${TY})` });
    const innen = put(s, GRAB(true, true, 'innen'), { transform: `translate(${TX} ${TY})`, opacity: 0 });
    const stein = put(s, GRAB(false, true, 'stein'));
    const steinSchatten = put(s, `<ellipse rx="24" ry="3" fill="#000" opacity=".45"/>`);
    const siegel = put(s, `<path d="M${TX - 38} ${TY - 34}C${TX - 20} ${TY - 29} ${TX + 12} ${TY - 29} ${TX + 30} ${TY - 35}" stroke="#7a5a3a" stroke-width=".8" fill="none"/><circle cx="${TX - 4}" cy="${TY - 30.4}" r="2.8" fill="#9a2a1a"/><circle cx="${TX - 4.6}" cy="${TY - 31}" r=".9" fill="#c85a40"/>`);
    const steinPos = k => { const x = TX - 4 - 58 * k; stein.setAttribute('transform', `translate(${f(x)} ${TY - 23}) rotate(${f(-58 * k / 25 * 57.3)}) translate(0 23)`); steinSchatten.setAttribute('transform', `translate(${f(x)} ${TY + 3})`); siegel.setAttribute('opacity', (1 - sm(k * 4)).toFixed(2)); };
    /* Lichtbahn der aufgehenden Sonne in die Grabkammer */
    const bahn = put(s, `<path d="M392 112L${EX + 14} ${EY - 44}L${EX - 14} ${EY - 2}L392 172Z" fill="${LG(s, [[0, '#fff8e0', .42], [.45, '#fff0c0', .2], [1, '#fff2c8', 0]], 0)}" style="mix-blend-mode:screen"/>`
      + `<ellipse cx="${EX}" cy="${EY - 22}" rx="22" ry="24" fill="${RG(s, [[0, '#fffbe8', .7], [1, '#fff0c0', 0]])}" style="mix-blend-mode:screen"/>`, { opacity: 0, style: 'pointer-events:none' });
    /* Figuren: je zwei Fassungen, die weich ineinander übergehen */
    const zwei = (x, y, k, mk, A, B, rotB = 0) => { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), a = mk(A), b = mk(B); b.setAttribute('opacity', 0); g.append(a, b); s.append(g);
      return t => { const e = sm((t - .42) / .16); a.setAttribute('opacity', (1 - e).toFixed(3)); b.setAttribute('opacity', e.toFixed(3)); g.setAttribute('transform', `translate(${x} ${y}) rotate(${f(rotB * sm(t))}) scale(${k})`); }; };
    const krug = `<path d="M-2.6 -73C-3.6 -70 -5 -68 -5 -64C-5 -60 -3 -58.4 0 -58.4S5 -60 5 -64C5 -68 3.6 -70 2.6 -73Z" fill="${LG(s, [[0, '#fbf6ea'], [1, '#d8ccb0']], 0)}"/><path d="M-3.2 -73.6H3.2V-72.2H-3.2Z" fill="#c8b890"/>`;
    const frau1 = o2 => { const g = sv('g', {}); g.append(MENSCH_VORN(s, o2)); put(g, krug); return g; };
    const FR1 = { kleid: '#7a6a8a', mantel: 'L', umhang: '#5a4a3a', haar: 'lang', bart: 'keiner', hairC: '#3a2416', skin: '#e0b088', gesicht: .9, breit: .86, nase: .92, koerper: -.5, arme: { R: [[-14.6, -63.4], [-6, -64], 'halt'], L: [[14.6, -63.4], [6, -64], 'halt'] } };
    const FR2 = { kleid: '#b0a080', mantel: 'beide', umhang: '#4a5a6a', haar: 'lang', bart: 'keiner', hairC: '#5a3a20', skin: '#d8a880', gesicht: .9, breit: .86, nase: .95, koerper: -.4 };
    const fr = [
      zwei(372, 212, .9, o2 => { const g = sv('g', {}); g.append(MENSCH_VORN(s, o2)); return g; }, Object.assign({ blick: 'links', brauen: 'sorge', gest: 'ruhe' }, FR2), Object.assign({ blick: 'links', brauen: 'frage', gest: 'brust', neig: 4 }, FR2)),
      zwei(336, 214, .92, frau1, Object.assign({ blick: 'links', brauen: 'sorge' }, FR1), Object.assign({ blick: 'oben', brauen: 'frage', dreh: -.8 }, FR1)) ];
    /* Wachen: links und rechts vom Eingang */
    const lanze = x => `<path d="M${x} -142V2" stroke="#6a4a2a" stroke-width="1.5"/><path d="M${x} -152L${x + 2.2} -142H${x - 2.2}Z" fill="#9a9c98"/>`;
    const schild = `<path d="M-30 -48Q-20 -51 -10 -48V-2Q-20 1 -30 -2Z" fill="#8a2a1e"/><path d="M-30 -48Q-20 -51 -10 -48V-2Q-20 1 -30 -2Z" fill="none" stroke="#c8a048" stroke-width="1"/><circle cx="-20" cy="-25" r="3.6" fill="#b09a60"/><path d="M-20 -46V-29M-20 -21V-2" stroke="#c8a048" stroke-width=".7"/>`;
    const sold = (o2, mitSchild) => { const g = sv('g', {}); if (mitSchild) put(g, schild); g.append(SOLDAT(s, o2)); put(g, lanze(17.6)); return g; };
    const WA = { blick: 'gerade', brauen: 'ernst', arme: { R: [[-15, -62], [-16, -47], 'halt', 180], L: [[17, -62], [16, -48], 'halt', 200] } };
    const WB = { dreh: -.7, neig: -12, blick: 'unten', brauen: 'sorge', arme: { R: [[-15, -62], [-16, -47], 'halt', 180], L: [[17, -62], [16, -48], 'halt', 200] } }; /* Arm hängt herab (Norbert, 07.12.) */
    const wa = [
      zwei(152, 216, .98, o2 => sold(o2, 1), Object.assign({ bartC: '#2a1a10' }, WA), Object.assign({ bartC: '#2a1a10' }, WA), 0),
      zwei(262, 218, 1.02, o2 => sold(o2, 1), Object.assign({ skin: '#b87a54', bart: 'stoppel' }, WA), Object.assign({ skin: '#b87a54', bart: 'stoppel' }, WA), 0) ];
    /* Licht und Dunkel */
    const DMAX = .8, DEND = .42, dunkel = put(s, `<rect width="${W}" height="${H}" fill="#060818"/>`, { opacity: DMAX, style: 'pointer-events:none' });
    /* das Licht im Grab leuchtet aus dem Dunkel heraus */
    const kammer = put(s, GRAB(true, true, 'innen'), { transform: `translate(${TX} ${TY})`, opacity: 0, style: 'pointer-events:none' });
    const hell = put(s, `<rect width="${W}" height="${H}" fill="${RG(s, [[0, '#fff6d8', .8], [.6, '#ffe8b0', .3], [1, '#ffd890', 0]], '.48', .7, .5)}" style="mix-blend-mode:screen"/>`, { opacity: 0, style: 'pointer-events:none' });
    const T = 'font:italic 600 9.5px Georgia,serif;fill:#fffaf0;paint-order:stroke;stroke:#3a2a1a;stroke-width:2.6px;stroke-opacity:.5';
    const wort = put(s, `<text x="300" y="44" style="${T}">Er ist nicht hier.</text><text x="300" y="57" style="${T}">Er ist auferstanden,</text><text x="300" y="69" style="${T}">wie er gesagt hat.</text><text x="300" y="79" style="font:500 6px var(--f-body,sans-serif);fill:#fff2d8;opacity:.9">nach Mt 28,6</text>`, { opacity: 0, style: 'pointer-events:none' });
    const zu = 'Das Grab wurde die ganze Nacht hindurch bewacht. Früh am Morgen kommen zwei Frauen mit Salböl.';
    const nacht = put(s, `<text x="300" y="44" style="${T}">Das Grab wurde</text><text x="300" y="57" style="${T}">die ganze Nacht</text><text x="300" y="69" style="${T}">hindurch bewacht.</text>`, { style: 'pointer-events:none' });
    const stand = t => { const d = sm(t / 1.2), su = sm((t - .6) / 3.6), st = sm((t - 1.8) / 2.4), li = sm((t - 3.2) / 1.6);
      dunkel.setAttribute('opacity', (DMAX - .2 * d - (DMAX - .2 - DEND) * su).toFixed(3)); morgen.setAttribute('opacity', (.55 * su).toFixed(3)); sonne.setAttribute('transform', `translate(392 ${f(150 - 44 * su)})`);
      steinPos(st); innen.setAttribute('opacity', sm((st - .45) / .4).toFixed(3)); bahn.setAttribute('opacity', li.toFixed(3)); kammer.setAttribute('opacity', (.85 * sm((st - .55) / .4)).toFixed(3)); hell.setAttribute('opacity', (.35 * li).toFixed(3));
      wa.forEach(w => w(sm((t - 2.2) / 1.2))); fr.forEach(w => w(sm((t - 3.4) / 1.2))); wort.setAttribute('opacity', sm((t - 4.8) / 1.2).toFixed(2)); nacht.setAttribute('opacity', (1 - sm((t - .8) / 1.2)).toFixed(2)); };
    stand(0);
    const ENDE = 6.4, HALT = 5, AUS = 2.4;
    const knopf = () => sbtn(ctx, o.btn || 'Der Stein wird weggewälzt', bt => { bt.remove(); let tt = 0; const o2 = ctx.add({ tick(dt) { tt += dt;
      if (tt <= ENDE) { stand(tt); if (tt > 4.8) ctx.cap('„Er ist nicht hier. Er ist auferstanden, wie er gesagt hat.“ (nach Mt 28,6)'); }
      else if (tt > ENDE + HALT && tt < ENDE + HALT + AUS) { const e = sm((tt - ENDE - HALT) / AUS); dunkel.setAttribute('opacity', (DMAX * e + DEND * (1 - e)).toFixed(3)); hell.setAttribute('opacity', (.35 * (1 - e)).toFixed(3)); bahn.setAttribute('opacity', (1 - e).toFixed(3)); kammer.setAttribute('opacity', (.85 * (1 - e)).toFixed(3)); wort.setAttribute('opacity', (1 - e).toFixed(3)); if (e > .5) ctx.cap(''); }
      else if (tt >= ENDE + HALT + AUS) { TICK.delete(o2); stand(0); ctx.cap(zu); knopf(); } } }); });
    knopf(); ctx.cap(zu);
    s.setAttribute('viewBox', '20 30 400 200'); /* das Grab wie auf der Karwoche-Folie, rechts der freie Himmel mit der Sonne */
    return s;
  },
});