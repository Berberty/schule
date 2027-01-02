'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 1, title: 'Für andere da sein', sub: 'E8 2',
    steps: [
      { id: 'o2a0e', pts: 1, ein: 1,
        q: 'Es gibt keine Note dafür und kein Geld. Trotzdem helfen manche Schüler den Neuen aus der 5. Klasse oder trainieren Kinder im Verein. Wie nennt man so einen freiwilligen Einsatz für andere?',
        how: 'Hilf mit.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Herz, das mit jeder Hilfe größer wird; ringsum Hände, Ball und Buch');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          const h = sv('path', { d: 'M0 10C-22 -8 -30 -30 -12 -36C-4 -38 0 -30 0 -24C0 -30 4 -38 12 -36C30 -30 22 -8 0 10Z', fill: '#ff6f9f', transform: 'translate(210 96) scale(1)' }); s.append(h);
          const D = [['Pate für die Neuen', 82, 30], ['Training im Verein', 338, 30], ['Lesepate', 82, 130], ['Hausaufgabenhilfe', 338, 130]].map(([t, x, y]) => { const g = zettel(s, x - 72, y - 14, 144, 26, [t], { cls: 'sm' }); g.setAttribute('opacity', 0); return g; });
          let k = 0; sbtn(ctx, 'Helfen', () => { if (k < 4) { D[k].setAttribute('opacity', 1); k++; h.setAttribute('transform', `translate(210 ${96 + k * 4}) scale(${1 + k * 0.18})`); ctx.cap(k < 4 ? 'Ohne Lohn, aber nicht ohne Gewinn.' : 'Freiwillig, unbezahlt, für andere.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ehrenamt', ok: 1 }, { t: 'Nebenjob', fb: 'Ein Nebenjob wird bezahlt. Hier gibt es kein Geld.' }, { t: 'Pflichtunterricht', fb: 'Niemand zwingt sie. Es geschieht freiwillig.' }],
          ok: 'Engagement heißt: sich aus freien Stücken für andere oder für eine gute Sache einsetzen. Ehrenamt ist ein solcher Einsatz ohne Bezahlung.' })
      },
      { id: 'o2a1', pts: 2,
        q: 'Auch in der Schule kann man sich einsetzen. Wer macht was?',
        how: 'Tippe auf die Schule.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Schulgebäude mit vier Fenstern, in jedem eine Figur mit einem eigenen Zeichen');
          s.append(sv('rect', { x: 90, y: 40, width: 240, height: 110, fill: '#8a6a5a' }), sv('path', { d: 'M80 40L210 10L340 40Z', fill: '#6a3a3a' }));
          const Z = ['SMV', 'Schlichtung', 'Paten', 'Sanitäter'];
          Z.forEach((z, i) => { const x = 110 + i * 56; s.append(sv('rect', { x, y: 60, width: 44, height: 44, fill: '#ffe9a0' })); figur(s, x + 22, 100, FARB[i], 0.8); tx(s, x + 22, 126, z, 'sm'); });
          tap(s, () => ctx.cap('Jede dieser Aufgaben macht die Schule ein Stück menschlicher.'), 'Schule');
          return s;
        },
        ui: Task.match({
          pairs: [['SMV', 'vertritt die Anliegen der Schülerinnen und Schüler'], ['Streitschlichter', 'hilft Streitenden, selbst eine Lösung zu finden'], ['Schülerpaten', 'begleiten die neuen Fünftklässler'], ['Schulsanitäter', 'leisten Erste Hilfe bis der Rettungsdienst kommt']],
          ok: 'Dazu kommt kostenlose Lernhilfe unter Mitschülern: Wer etwas gut kann, hilft anderen weiter.' })
      },
      { id: 'o2a2', pts: 2,
        q: 'Nach dem Freiwilligensurvey 2019 engagieren sich in Deutschland knapp 40 % der Menschen ab 14 Jahren freiwillig. Wie viele wären das in einer Gruppe von 30?',
        how: 'Färbe 4 von 10 ein.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Dreißig Figuren in drei Reihen; nach und nach werden zwölf farbig');
          fachMarke(s, 6, 6, 'Mathematik 6 · Brüche');
          const F2 = []; for (let i = 0; i < 30; i++) { const f = figurErw(s, 40 + (i % 10) * 38, 64 + Math.floor(i / 10) * 44, '#5b6788', 0.9, { farben: ['#5fd17a'] }); if (i % 10 < 4) F2.push(f); }
          sbtn(ctx, 'Einfärben', b => { b.disabled = true; F2.forEach(f => f.farbe(1)); ctx.cap('In jeder Reihe 4 von 10.'); });
          return s;
        },
        ui: Task.num({ sym: 'Engagierte', post: '', v: 12, tol: 0, nopm: true, diag: v => v === 4 ? 'Das sind 4 von 10. Die Gruppe hat 30.' : v === 40 ? 'Das ist die Prozentzahl, nicht die Zahl der Menschen.' : null,
          ok: `${Z('40 % = ' + F('4', '10') + ', also ' + F('4', '10') + ' · 30 = 12')}. Bundesweit sind das fast 29 Millionen Menschen, ohne die Sportvereine, Feuerwehren und Tafeln nicht laufen würden.` })
      },
      { id: 'o2a3', pts: 2,
        q: 'Warum macht Engagement vielen Menschen Freude, obwohl sie dafür kein Geld bekommen?',
        how: 'Gieß das Pflänzchen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Figur gießt mit einer Kanne eine kleine Pflanze, die mit jedem Gießen wächst');
          s.append(sv('path', { d: 'M180 150l-10 -30h80l-10 30Z', fill: '#c8704a' }));
          const stamm = sv('path', { stroke: '#4fa45f', 'stroke-width': 4, fill: 'none' }), bl = sv('circle', { r: 0, fill: '#ff6f9f' }), tr = sv('g', {}); s.append(stamm, bl, tr);
          const f = figurSeiteErw(s, 266, 150, '#ffc52e', 1.5, 'steht', { links: 1 }), kanne = gegen(f, sv('g', {}, sv('path', { d: 'M-5.5 3.5Q0 -4.5 5.5 3.5', stroke: '#8fb4e8', 'stroke-width': 1.8, fill: 'none' }), sv('path', { d: 'M-6.5 3H6.5V14H-6.5Z', fill: '#8fb4e8' }), sv('path', { d: 'M-5 12L-15 4', stroke: '#8fb4e8', 'stroke-width': 2.4 }), sv('path', { d: 'M-17.5 4.5L-13.4 .8L-14 5.6Z', fill: '#8fb4e8' })));
          let h = 0; const draw = () => { stamm.setAttribute('d', `M206 120V${(120 - h * 18).toFixed(1)}`); bl.setAttribute('cx', 206); bl.setAttribute('cy', (120 - h * 18).toFixed(1)); bl.setAttribute('r', h >= 4 ? 10 : 0); }; draw();
          const halt = u => { const q = [-12 - u, -26 - 13 * u]; greif(f, q); kanne.setAttribute('transform', `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(-34 * u).toFixed(1)})`); }; halt(0);
          let n = 0; sbtn(ctx, 'Gießen', b => { b.disabled = true; const h0 = n++; play(ctx, 1.8, k => { const u = k < 0.25 ? k / 0.25 : k > 0.8 ? (1 - k) / 0.2 : 1; halt(ease(u)); tr.replaceChildren(); if (k > 0.27 && k < 0.78) for (let i = 0; i < 6; i++) { const q = (k * 9 + i / 6) % 1; tr.append(sv('path', { d: `M${227 - i % 3 * 2} ${(107 + 11 * q).toFixed(1)}v3`, stroke: '#9fd0ff', 'stroke-width': 1.8, 'stroke-linecap': 'round' })); } h = h0 + Math.max(0, Math.min(1, (k - 0.5) / 0.4)); draw(); }, () => { h = n; draw(); if (n >= 4) ctx.cap('Ich habe etwas bewirkt.'); else b.disabled = false; }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil sie erleben, dass ihr Tun etwas bewirkt.', ok: 1 }, { t: 'Weil man dafür später viel Geld bekommt.', fb: 'Freiwilliges Engagement ist meist unbezahlt.' }, { t: 'Weil man muss und sonst Ärger bekommt.', fb: 'Freiwillig heißt: Niemand zwingt einen.' }],
          ok: 'Fachleute nennen das Selbstwirksamkeit: Ich kann etwas verändern. Und nebenbei lernt man viel, was in keinem Lehrplan steht.' })
      },
      { id: 'o2a4', pts: 2,
        q: 'Lisa kümmert sich seit Monaten jeden Nachmittag um ihren kranken Großvater und hat kaum noch Zeit für sich. Was braucht sie?',
        how: 'Nimm ihr etwas ab.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Figur trägt einen hohen Stapel Kisten; zwei andere nehmen ihr nacheinander eine ab');
          const kiste = (x, y) => sv('rect', { x: x - 11, y: y - 10, width: 22, height: 10, rx: 1, fill: '#a8723c', stroke: '#6b4422', 'stroke-width': .8 });
          const lisa = figurSeite(s, 150, 150, '#ff6f9f', 1.5, 'steht', { hair: 'zopf', pose: { sp: [-6, -4, 2] } }), L = [0, 1, 2].map(i => kiste(16, -27 - i * 10.4)); gegen(lisa, ...L); greif(lisa, [13.5, -26.5], [9.5, -26]);
          const H = [figurSeite(s, 310, 150, '#5fd17a', 1.5, 'steht', { links: 1 }), figurSeite(s, 372, 151, '#5aa2ff', 1.5, 'steht', { links: 1 })], HK = H.map(h => { const k = kiste(-16, -27); k.style.display = 'none'; gegen(h, k); return k; });
          const geh = (i, q, von) => { const y0 = [-47.8, -37.4][i], hin = 198, nach = [300, 372][i], u = q < 0.4 ? q / 0.4 : q < 0.6 ? 1 : 1 - (q - 0.6) / 0.4, x = q < 0.6 ? lerp(von, hin, ease(Math.min(1, q / 0.4))) : lerp(hin, nach, ease((q - 0.6) / 0.4)), hat = q >= 0.5, ky = q < 0.5 ? y0 : lerp(y0, -27, Math.min(1, (q - 0.5) / 0.35));
            H[i].setAttribute('transform', `translate(${x.toFixed(1)} ${150 + i}) scale(1.5)`); HK[i].style.display = hat ? '' : 'none'; L[2 - i].style.display = hat ? 'none' : ''; HK[i].setAttribute('transform', `translate(0 ${(ky + 27).toFixed(1)})`); if (q > 0.15) { const a = Math.min(1, (q - 0.15) / 0.25), yy = q < 0.5 ? lerp(-27, y0, a) : ky; greif(H[i], [-13, yy + .5], [-9.5, yy + 1]); } };
          sbtn(ctx, 'Mithelfen', b => { b.disabled = true; play(ctx, 4.4, k => { geh(0, Math.min(1, k * 2), 310); if (k > 0.5) geh(1, (k - 0.5) * 2, 372); }, () => ctx.cap('Geteilte Last wiegt weniger.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Unterstützung und regelmäßige Pausen.', ok: 1 }, { t: 'Nichts, sie macht das ja freiwillig.', fb: 'Gerade wer viel gibt, kann sich übernehmen.' }, { t: 'Sie sollte sofort ganz aufhören.', fb: 'Ihr Großvater braucht sie. Besser ist, die Last zu verteilen.' }],
          ok: 'Viele Kinder und Jugendliche pflegen Angehörige oder helfen in großen Familien viel mit. Sie verdienen Anerkennung und Entlastung.' })
      }
    ]
  },
  {
    block: 1, title: 'Vor Ort und weltweit', sub: 'E8 2',
    steps: [
      { id: 'o2b1e', pts: 1, ein: 1,
        q: 'Nach der Legende trifft der römische Soldat Martin an einem eisigen Tag einen frierenden Bettler. Er teilt seinen Mantel mit dem Schwert und gibt ihm die Hälfte. Was macht diese Tat so bemerkenswert?',
        how: 'Teile den Mantel.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Reiter im roten Mantel und ein frierender Bettler im Schnee; der Reiter reicht ihm die Hälfte des Mantels');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#3a4a6a' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#eef2fb' }));
          const r = RND(2); for (let i = 0; i < 30; i++) s.append(sv('circle', { cx: (r() * 420).toFixed(0), cy: (r() * 140).toFixed(0), r: 1.5, fill: '#fff' }));
          pferd(s, 30, 28, 0.8);
          const reiter = figurSeiteErw(s, 148, 116, '#9aa6c4', 1.2, 'bank', { hair: '', hairC: '#3a2a1e', schuhe: 'schnuerstiefel', pose: { hip: [0, -40], ankleF: 9, ankleB: 7, wristF: [14, -46], wristB: [12, -45] } }), J = reiter.J;
          const P = q => reiter.punkt(q).map(v => v.toFixed(1)).join(' '), add = (q, d) => [q[0] + d[0], q[1] + d[1]];
          const m1 = sv('path', { d: `M${P(add(J.S, [-3, -3]))}L${P(add(J.S, [3, -2]))}L${P(add(J.H, [3, 4]))}L${P(add(J.H, [-8, 6]))}Z`, fill: '#d94a4a' }), m0 = sv('path', { d: `M${P(add(J.S, [-4, -2]))}L${P(add(J.S, [-1, -3]))}L${P(add(J.H, [-8, 6]))}L${P(add(J.H, [-20, 9]))}Z`, fill: '#b83a3a' }); s.append(m0, m1);
          const bettler = figurSeiteErw(s, 196, 143, '#8f9cc0', 1.3, 'steht', { links: 1, bau: 'mann', pose: { sp: [4, 8, 16], neck: 12, head: 8 } });
          const tuch = sv('path', { fill: '#c23c3c' }); s.insertBefore(tuch, bettler); tuch.style.display = 'none';
          const RS = reiter.punkt(J.S), nR = q => [(q[0] - 148) / 1.2, (q[1] - 116) / 1.2], nB = q => [(q[0] - 196) / 1.3, (q[1] - 143) / 1.3], U = [170, 88], BS = [199, 95];
          const set = k => { if (k <= 0) { greif(bettler, [-4, -26], [-6, -25]); return; } m0.style.display = 'none'; tuch.style.display = '';
            const q = k < 0.45 ? [lerp(RS[0] + 4, U[0], ease(k / 0.45)), lerp(RS[1] + 4, U[1], ease(k / 0.45))] : k < 0.6 ? U : [lerp(U[0], BS[0] - 12, ease((k - 0.6) / 0.4)), lerp(U[1], BS[1] + 2, ease((k - 0.6) / 0.4))], w = Math.max(0, (k - 0.6) / 0.4);
            if (k < 0.6) greif(reiter, nR(q)); else { greif(reiter, null); } if (k > 0.3) greif(bettler, nB(k < 0.45 ? [lerp(188, U[0] + 3, (k - 0.3) / 0.15), lerp(108, U[1] + 2, (k - 0.3) / 0.15)] : [q[0] + 3 * (1 - w), q[1] + 2]), nB(k < 0.45 ? [189, 109] : [q[0] + 4, q[1] + 5]));
            const e = 20 * w; tuch.setAttribute('d', `M${(q[0] - 3).toFixed(1)} ${(q[1] - 2).toFixed(1)}L${(q[0] + 4 + e).toFixed(1)} ${(q[1] - 1 - 5 * w).toFixed(1)}L${(q[0] + 9 + e * 1.25).toFixed(1)} ${(q[1] + 26 + 6 * w).toFixed(1)}L${(q[0] - 5 + 2 * w).toFixed(1)} ${(q[1] + 27 + 4 * w).toFixed(1)}Z`); }; set(0);
          sbtn(ctx, 'Teilen', b => { b.disabled = true; play(ctx, 2.4, set, () => ctx.cap('Jeder hat einen halben Mantel, und keiner erfriert.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er teilt mit einem Fremden, was er selbst braucht.', ok: 1 }, { t: 'Er gibt seinen ganzen Mantel her und erfriert selbst.', fb: 'Er teilt. Beide behalten eine Hälfte.' }, { t: 'Er tut es, damit alle ihn bewundern.', fb: 'Nach der Legende lachten ihn einige Leute am Stadttor sogar aus. Um Bewunderung ging es ihm nicht.' }],
          ok: 'Am 11. November erinnern Laternenumzüge an Sankt Martin. Die Tat ist ein Urbild des Teilens geworden.' })
      },
      { id: 'o2b1', pts: 2,
        q: 'Viele Organisationen leben von Ehrenamtlichen, auch von jungen. Wer macht was?',
        how: 'Tippe auf die Abzeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier runde Abzeichen: Flamme, Welle, Brot, Kreuz');
          const A = [[70, '#d94a4a', 'M70 90c-12 -8 -8 -26 0 -34c2 10 10 8 8 18c6 -4 6 -10 4 -14c8 10 6 24 -12 30Z'], [170, '#2f66c4', 'M146 80q12 -10 24 0t24 0'], [270, '#c8955a', 'M252 84c0 -14 36 -14 36 0v8h-36Z'], [370, '#eef2fb', 'M362 60h16v12h12v16h-12v12h-16v-12h-12v-16h12Z']];
          const N = [['Flamme', 'Flamme: Welche Gruppe trägt wohl dieses Zeichen?'], ['Welle', 'Welle: Welche Gruppe trägt wohl dieses Zeichen?'], ['Brot', 'Brot: Welche Gruppe trägt wohl dieses Zeichen?'], ['Kreuz', 'Kreuz: Welche Gruppe trägt wohl dieses Zeichen?']], KR = [];
          A.forEach(([x, c, d], i) => { const k = sv('circle', { cx: x, cy: 76, r: 40, fill: '#1b1070', stroke: c, 'stroke-width': 4 }); KR.push(k); s.append(k, sv('path', { d, fill: x === 170 ? 'none' : c, stroke: c, 'stroke-width': 4 })); const l = tx(s, x, 136, N[i][0], 'sm'); l.style.opacity = 0; const r = sv('circle', { cx: x, cy: 76, r: 44, fill: 'transparent' }); s.append(r); tap(r, () => { KR.forEach(q => q.setAttribute('fill', '#1b1070')); k.setAttribute('fill', '#2f3d70'); l.style.opacity = 1; ctx.cap(N[i][1]); }, N[i][0]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Freiwillige Feuerwehr', 'löscht Brände und hilft bei Unfällen'], ['Wasserwacht', 'rettet Menschen aus dem Wasser'], ['Tafel', 'verteilt gespendete Lebensmittel'], ['Jugendrotkreuz', 'lernt und übt Erste Hilfe']],
          ok: 'In vielen Orten Bayerns gäbe es ohne Ehrenamtliche keine Feuerwehr. Jugendgruppen nehmen oft schon ab zehn oder zwölf Jahren auf.' })
      },
      { id: 'o2b2', pts: 2,
        q: 'Hilfsorganisationen arbeiten auch weltweit. Was sind Chancen, was sind Schwierigkeiten?',
        how: 'Dreh den Globus.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Globus mit Kontinenten, der sich mit einem Regler drehen lässt');
          s.append(sv('circle', { cx: 210, cy: 80, r: 62, fill: '#2f66c4' }));
          const cid = gid('glob'), cp = sv('clipPath', { id: cid }); cp.append(sv('circle', { cx: 210, cy: 80, r: 62 })); s.append(cp); const huelle = sv('g', { 'clip-path': `url(#${cid})` }); s.append(huelle);
          const L = sv('g', {}); [[-30, -20, 26, 18], [10, 10, 30, 22], [24, -30, 16, 12]].forEach(([x, y, rx, ry]) => L.append(sv('ellipse', { cx: 210 + x, cy: 80 + y, rx, ry, fill: '#4f8f3f' }))); huelle.append(L);
          const set = v => { L.setAttribute('transform', `translate(${(2 * (v - 5)).toFixed(1)} 0)`); ctx.cap(v === 0 || v === 10 ? 'Hilfe wird überall auf der Welt gebraucht, oft weit weg von uns.' : ''); };
          slider(ctx, { label: 'Drehen', min: 0, max: 10, step: 1, value: 5, fmt: v => v < 5 ? 'nach Westen' : v > 5 ? 'nach Osten' : 'Mitte', on: set }); set(5);
          return s;
        },
        ui: Task.classify({ cats: ['Chance', 'Schwierigkeit'],
          items: [{ t: 'schnelle Hilfe nach Erdbeben oder Fluten', a: 0 }, { t: 'Fachleute, die vor Ort Wissen weitergeben', a: 0 }, { t: 'Brunnen und Schulen, die lange nützen', a: 0 }, { t: 'Ein zu großer Teil der Spenden geht in Verwaltung und Werbung.', a: 1 }, { t: 'Hilfe kann am Bedarf vorbeigehen.', a: 1 }, { t: 'Menschen werden abhängig statt selbstständig.', a: 1 }],
          ok: 'Wer spenden will, kann prüfen: Das Spenden-Siegel des DZI zeigt, dass eine Organisation sorgfältig mit Geld umgeht. Gute Hilfe ist Hilfe zur Selbsthilfe.' })
      },
      { id: 'o2b3', pts: 2,
        q: 'Wer ist ein Vorbild im Einsatz für andere?',
        how: 'Häng die Medaille auf.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Medaille an einem Band; daneben verschiedene Figuren aus dem Alltag');
          [[66, 142], [134, 137], [284, 141], [352, 136]].forEach(([x, y], i) => i === 2 ? figurSeiteErw(s, x, y, FARB[i], 1.2, 'steht', { links: 1 }) : figurErw(s, x, y, FARB[i], 1.2));
          const m = sv('g', { opacity: 0 }); m.append(sv('path', { d: 'M200 20l10 40M220 20l-10 40', stroke: '#d94a4a', 'stroke-width': 6 }), sv('circle', { cx: 210, cy: 74, r: 16, fill: '#e0b44a' })); s.append(m);
          sbtn(ctx, 'Aufhängen', b => { b.disabled = true; m.setAttribute('opacity', 1); ctx.cap('Viele Vorbilder tragen nie eine Medaille.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Oft Menschen in der Nähe, zum Beispiel die Trainerin.', ok: 1 }, { t: 'Nur berühmte Menschen, die man aus dem Fernsehen kennt.', fb: 'Die meisten, die sich einsetzen, kennt kaum jemand.' }, { t: 'Wer am meisten Geld spendet.', fb: 'Auch Zeit und Mühe sind eine Gabe, oft eine größere.' }],
          ok: 'Am 5. Dezember ist der Internationale Tag des Ehrenamts. Ein guter Anlass, einmal Danke zu sagen.' })
      }
    ]
  }
);