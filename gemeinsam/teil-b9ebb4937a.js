'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 1, title: 'Familien sind verschieden', sub: 'E5 2',
    steps: [
      { id: 'k2a1e', pts: 1, ein: 1,
        q: 'Familien sehen verschieden aus. Welche Familienform ist was?',
        how: 'Schau in die fünf Häuser.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein aufgeschnittenes Haus; je nach Einstellung wohnen darin verschiedene Familien, als Spielfiguren gezeichnet');
          s.append(sv('rect', { x: 0, y: 184, width: 420, height: 16, fill: '#2f6a3f' }));
          s.append(sv('path', { d: 'M90 70L210 14L330 70Z', fill: '#5a3a5a', stroke: '#8a5a7a', 'stroke-width': 2 }), sv('rect', { x: 100, y: 70, width: 220, height: 114, fill: '#1c2650', stroke: '#6b5a9a', 'stroke-width': 2 }), sv('path', { d: 'M100 127H320', stroke: '#6b5a9a', 'stroke-width': 2 }));
          const bew = sv('g', {}); s.append(bew);
          const H = [
            [[150, 180, 0, 1], [185, 180, 1, 1], [225, 180, 2, .7], [255, 180, 3, .7]],
            [[170, 180, 4, 1], [215, 180, 2, .7], [245, 180, 0, .7]],
            [[140, 180, 0, 1], [175, 180, 1, 1], [215, 180, 2, .7], [245, 180, 3, .7], [275, 180, 4, .7]],
            [[150, 124, 5, .95], [190, 124, 5, .95], [150, 180, 0, 1], [185, 180, 1, 1], [230, 180, 2, .7], [262, 180, 3, .7]],
            [[160, 180, 1, 1], [200, 180, 3, 1], [250, 180, 4, .7]]];
          const set = v => { bew.innerHTML = ''; H[v].forEach(([x, y, c, k]) => figur(bew, 210 + (x - 210) * 1.2, y, FARB[c], k * 1.15, { erw: k > .8 })); if (v === 2) bew.append(sv('path', { d: 'M212 140h36', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '4 4' })); };
          slider(ctx, { label: 'Haus', min: 0, max: 4, step: 1, value: 0, fmt: v => 'Haus ' + (v + 1), on: set }); set(0);
          return s;
        },
        ui: Task.match({
          pairs: [['Kernfamilie', 'Mutter, Vater und ihre Kinder'], ['Ein-Eltern-Familie', 'ein Elternteil lebt mit den Kindern'], ['Patchworkfamilie', 'Kinder aus früheren Familien leben zusammen'], ['Mehrgenerationenfamilie', 'Großeltern, Eltern und Kinder unter einem Dach'], ['Pflegefamilie', 'Ein Kind wächst bei Pflegeeltern auf']],
          ok: 'Viele Formen, ein Kern: Menschen, die füreinander Verantwortung tragen.' })
      },
      { id: 'k2a1', pts: 2,
        q: 'Was macht eine Familie zur Familie, ganz gleich, wie sie aussieht?',
        how: 'Lass die Vogeleltern füttern.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Nest im Baum mit drei Jungvögeln; ein Altvogel bringt Futter');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#16346b' }));
          s.append(sv('path', { d: 'M420 120C330 116 260 126 150 140', stroke: '#6b4422', 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }), sv('path', { d: 'M300 118l30 -30M360 118l20 -40', stroke: '#6b4422', 'stroke-width': 5, 'stroke-linecap': 'round' }));
          [[330, 82], [380, 72], [250, 110]].forEach(([x, y]) => s.append(sv('ellipse', { cx: x, cy: y, rx: 16, ry: 8, fill: '#4fa45f', transform: `rotate(-30 ${x} ${y})` })));
          const J = [170, 200, 230].map((x, i) => { const g = sv('g', { transform: `translate(${x} 128)` }), sn = sv('path', { d: 'M0 -14l8 -4-8 -2Z', fill: '#ffc52e' }); g.append(sv('circle', { cy: -6, r: 10, fill: '#c8a87a' }), sv('circle', { cx: 3, cy: -10, r: 1.8, fill: '#1a1f30' }), sn); s.append(g); g.sn = sn; return g; });
          s.append(sv('path', { d: 'M150 132C152 156 248 156 250 132C230 142 170 142 150 132Z', fill: '#8a5a2c', stroke: '#c8955a', 'stroke-width': 2 }));
          for (let i = 0; i < 8; i++) s.append(sv('path', { d: `M${156 + i * 12} ${138 + (i % 2) * 6}l12 4`, stroke: '#c8955a', 'stroke-width': 1.5 }));
          const alt = sv('g', {}); alt.append(sv('ellipse', { rx: 18, ry: 10, fill: '#5a6a9a' }), sv('circle', { cx: 16, cy: -6, r: 7, fill: '#5a6a9a' }), sv('path', { d: 'M22 -6l9 2-9 2Z', fill: '#ffc52e' }), sv('path', { d: 'M-6 -4C-20 -30 -2 -30 6 -6', fill: '#7a8aba' }), sv('path', { d: 'M30 -4q6 6 2 10', stroke: '#e8a0a0', 'stroke-width': 2.5, fill: 'none' })); s.append(alt);
          let t = 0, n = 0; alt.setAttribute('transform', 'translate(380 30)');
          ctx.add({ tick(dt) { t += dt; if (REDUCED) return; J.forEach((g, i) => g.setAttribute('transform', `translate(${170 + i * 30} ${(128 - 3 * Math.abs(Math.sin(t * 5 + i))).toFixed(1)})`)); } });
          sbtn(ctx, 'Füttern', b => { b.disabled = true; const z = J[n % 3]; n++; play(ctx, 1.4, k => { const x = lerp(380, 168 + (n - 1) % 3 * 30, ease(k)), y = lerp(30, 100, ease(k)) - 30 * Math.sin(Math.PI * k); alt.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }, () => { z.sn.setAttribute('d', 'M0 -14l8 -2-8 -2Z'); ctx.cap(n >= 3 ? 'Jedes Junge wurde versorgt.' : 'Futter für das Nächste.'); play(ctx, 1, k => alt.setAttribute('transform', `translate(${lerp(168 + (n - 1) % 3 * 30, 380, k).toFixed(1)} ${lerp(100, 30, k).toFixed(1)})`), () => { b.disabled = false; }); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Dass alle füreinander sorgen und zusammenhalten.', ok: 1 }, { t: 'Dass Eltern und Kinder denselben Nachnamen haben.', fb: 'In vielen Familien heißen nicht alle gleich. Es kommt auf etwas anderes an.' }, { t: 'Dass genau vier Menschen in einer Wohnung leben.', fb: 'Familien sind kleiner oder größer. Die Zahl macht keine Familie.' }],
          ok: 'Familie bietet Nähe und Geborgenheit: einen Ort, an dem man wachsen kann.' })
      },
      { id: 'k2a2', pts: 2,
        q: 'Ein Baum braucht Wurzeln, um zu wachsen. Was gibt die Familie einem Kind mit?',
        how: 'Lass die Jahre vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Baum wächst über die Jahre; unter der Erde wachsen seine Wurzeln mit');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#16346b' }), sv('rect', { x: 0, y: 120, width: 420, height: 90, fill: '#3a2a20' }), sv('path', { d: 'M0 120H420', stroke: '#4fa45f', 'stroke-width': 4 }));
          const stamm = sv('path', { fill: '#8a5a2c' }), krone = sv('g', {}), wurz = sv('g', {}); s.append(wurz, stamm, krone);
          const W = ['Sprache', 'Vertrauen', 'Werte'];
          const wt = W.map((w, i) => { const t = tx(s, 110 + i * 100, 196, w, 'y sm'); t.setAttribute('opacity', 0); return t; });
          const set = v => { const k = v / 10, h = 20 + 70 * k, w = 4 + 10 * k; stamm.setAttribute('d', `M${210 - w / 2} 120V${120 - h}H${210 + w / 2}V120Z`);
            krone.innerHTML = ''; [[0, 0, 1], [-1, .3, .8], [1, .3, .8], [0, .5, .9]].forEach(([dx, dy, r]) => krone.append(sv('circle', { cx: (210 + dx * 26 * k).toFixed(1), cy: (120 - h + dy * 30 * k).toFixed(1), r: (8 + 30 * k * r).toFixed(1), fill: '#4f8f3f', opacity: 0.95 })));
            wurz.innerHTML = ''; [-1, -0.5, 0, 0.5, 1].forEach((d, i) => wurz.append(sv('path', { d: `M210 120Q${(210 + d * 40 * k).toFixed(1)} ${(130 + 20 * k).toFixed(1)} ${(210 + d * 110 * k).toFixed(1)} ${(130 + 50 * k * (1 - Math.abs(d) * 0.3)).toFixed(1)}`, stroke: '#c8955a', 'stroke-width': (2 + 3 * k * (1 - Math.abs(d) * 0.5)).toFixed(1), fill: 'none', 'stroke-linecap': 'round' })));
            wt.forEach((t, i) => t.setAttribute('opacity', v >= 4 + i * 2 ? 1 : 0)); ctx.cap(v === 10 ? 'Je tiefer die Wurzeln, desto fester steht der Baum.' : ''); };
          slider(ctx, { label: 'Jahre', min: 0, max: 10, step: 1, value: 0, fmt: v => v + (v === 1 ? ' Jahr' : ' Jahre'), on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Halt, Geborgenheit und erste Werte.', ok: 1 }, { t: 'Vor allem Geld für später.', fb: 'Geld hilft, aber die Wurzeln im Bild meinen etwas anderes.' }, { t: 'Nur Essen, Kleidung und ein Bett.', fb: 'Das braucht jeder. Familie gibt noch viel mehr mit.' }],
          ok: 'In der Familie lernt man zuerst, wie man miteinander lebt. Das prägt ein ganzes Leben.' })
      }
    ]
  },
  {
    block: 1, title: 'Rechte, Pflichten, Aufgaben', sub: 'E5 2',
    steps: [
      { id: 'k2b1e', pts: 1, ein: 1,
        q: 'Im Haushalt fallen jede Woche 12 Aufgaben an. Die Familie hat 4 Mitglieder. Wie viele Aufgaben übernimmt jeder bei gerechter Verteilung?',
        how: 'Verteile Runde um Runde.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwölf Aufgabenkarten werden reihum an vier Spielfiguren verteilt');
          fachMarke(s, 6, 6, 'Mathematik 5 · Teilen');
          const P = [64, 158, 252, 346]; P.forEach((x, i) => figur(s, x, 188, FARB[i], i < 2 ? 1.4 : 1.08, { erw: i < 2 }));
          const K = []; for (let i = 0; i < 12; i++) K.push(aufgabe(s, 0, 0, ART[i % 6]));
          const lage = (i, r) => { const g = K[i]; if (i < r * 4) { const p = i % 4, n = Math.floor(i / 4); g.setAttribute('transform', `translate(${P[p] + 22} ${150 - n * 30})`); } else { const j = i - r * 4; g.setAttribute('transform', `translate(${120 + (j % 6) * 32} ${50 + Math.floor(j / 6) * 32})`); } };
          qbox(ctx, s, 300, 30, 110, 'jeder übernimmt', '? Aufgaben', '3 Aufgaben');
          const set = v => { K.forEach((_, i) => lage(i, v)); ctx.cap(v === 3 ? 'Alle Karten sind verteilt.' : ''); };
          slider(ctx, { label: 'Runde', min: 0, max: 3, step: 1, value: 0, fmt: v => v ? v + '. Runde' : 'Start', on: set }); set(0);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Aufgaben', post: 'Aufgaben', v: 3, tol: 0, nopm: true, diag: v => v === 48 ? 'Hier wurde malgenommen. Wie oft passen 4 in 12?' : v === 16 ? 'Hier wurde addiert. Teile die 12 Aufgaben auf 4 auf.' : v === 8 ? 'Hier wurde abgezogen. Teile die 12 Aufgaben auf 4 auf.' : null,
          ok: `${Z(F('12', '4') + ' = 3')}. Drei Aufgaben für jeden, auch für die Kinder.` })
      },
      { id: 'k2b1', pts: 2,
        q: 'Kinder haben Rechte und Pflichten. Was ist was?',
        how: 'Bring die Waage ins Gleichgewicht.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Waage mit den Schalen Rechte und Pflichten pendelt sich ein');
          s.append(sv('path', { d: 'M210 40V180M170 182h80', stroke: '#c8a060', 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('circle', { cx: 210, cy: 40, r: 6, fill: '#c8a060' }));
          const beam = sv('path', { d: 'M90 40H330', stroke: '#c8a060', 'stroke-width': 5, 'stroke-linecap': 'round' }); s.append(beam);
          const pan = (n, c) => { const g = sv('g', {}); g.append(sv('path', { d: 'M0 0L-34 50M0 0L34 50', stroke: '#8f9cc0', 'stroke-width': 1.4 }), sv('path', { d: 'M-40 50h80a40 14 0 0 1-80 0Z', fill: c, stroke: '#c8a060', 'stroke-width': 2 })); tx(g, 0, 82, n, 'b sm'); s.append(g); return g; };
          const L = pan('Rechte', '#2a3560'), R = pan('Pflichten', '#3a2a50');
          const set = a => { const r = a * Math.PI / 180, dx = 120 * Math.cos(r), dy = 120 * Math.sin(r); beam.setAttribute('transform', `rotate(${a} 210 40)`); L.setAttribute('transform', `translate(${(210 - dx).toFixed(1)} ${(40 - dy).toFixed(1)})`); R.setAttribute('transform', `translate(${(210 + dx).toFixed(1)} ${(40 + dy).toFixed(1)})`); };
          set(-18);
          sbtn(ctx, 'Einpendeln', b => { b.disabled = true; play(ctx, 3, k => set(-18 * Math.exp(-3 * k) * Math.cos(k * 14)), () => ctx.cap('Rechte und Pflichten gehören zusammen.')); });
          return s;
        },
        ui: Task.classify({ cats: ['Recht', 'Pflicht'],
          items: [{ t: 'geschützt und versorgt werden', a: 0 }, { t: 'beim Tischdecken helfen', a: 1 }, { t: 'zur Schule gehen dürfen', a: 0 }, { t: 'das eigene Zimmer aufräumen', a: 1 }, { t: 'die eigene Meinung sagen', a: 0 }, { t: 'Bescheid sagen, wohin man geht', a: 1 }],
          ok: 'Eltern sorgen dafür, dass Kinder zu ihrem Recht kommen. Kinder tragen ihren Teil zum Familienleben bei.' })
      },
      { id: 'k2b2', pts: 2,
        q: 'Märchen nach Grimm: Aschenputtel muss alle Arbeit tun, die Stiefmutter und die Stiefschwestern tun nichts. Was ist daran ungerecht?',
        how: 'Verteile die Arbeit gerecht.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Am Herd steht eine graue Spielfigur unter einem Stapel Aufgaben, drei Figuren mit Krönchen haben keine');
          s.append(sv('rect', { x: 0, y: 186, width: 420, height: 14, fill: '#3a2a20' }));
          s.append(sv('path', { d: 'M20 186V90H120V186', fill: '#5a4a4a', stroke: '#8a7a7a', 'stroke-width': 2 }), sv('rect', { x: 40, y: 140, width: 60, height: 46, fill: '#1a1010' }), sv('path', { d: 'M48 186c8 -14 36 -14 44 0Z', fill: '#8f9cc0' }));
          [[56, 180], [66, 178], [80, 181], [88, 177]].forEach(([x, y]) => s.append(sv('ellipse', { cx: x, cy: y, rx: 2.4, ry: 1.6, fill: '#c8955a' })));
          const X = [160, 230, 290, 350], col = ['#8f9cc0', '#ff6f9f', '#a58bff', '#5aa2ff'];
          X.forEach((x, i) => { if (i) krone(figurSeiteErw(s, x + [0, 0, 3, -2][i], 186 - (i % 2), col[i], 1.4, 'steht', { links: 1, hair: 'zopf', hairC: ['', '#2b1d14', '#b5762f', '#1a1410'][i] })); else figurErw(s, x, 187, col[i], 1.4, { tilt: 6, hair: 'lang', hairC: '#c99a52' }); });
          const K = []; for (let i = 0; i < 8; i++) { const g = aufgabe(s, 0, 0, ART[i % 6]); g.setAttribute('transform', `translate(160 ${116 - i * 13})`); K.push(g); }
          sbtn(ctx, 'Gerecht verteilen', b => { b.disabled = true; play(ctx, 1.6, k => K.forEach((g, i) => { const p = i % 4, n = Math.floor(i / 4), x1 = X[p] + (p ? 0 : 0), y1 = 106 - n * 28, y0 = 116 - i * 13; g.setAttribute('transform', `translate(${lerp(160, x1, ease(k)).toFixed(1)} ${(lerp(y0, y1, ease(k)) - 30 * Math.sin(Math.PI * k) * (p ? 1 : 0)).toFixed(1)})`); }), () => ctx.cap('Zwei Aufgaben für jede. Jetzt bleibt Aschenputtel Zeit zum Leben.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Arbeit ist in der Familie nicht fair verteilt.', ok: 1 }, { t: 'Aschenputtel arbeitet zu langsam und wird nie fertig.', fb: 'Am Tempo liegt es nicht. Schau, wie die Arbeit verteilt ist.' }, { t: 'Hausarbeit ist nur etwas für Kinder, nicht für Erwachsene.', fb: 'Hausarbeit ist Sache aller, Erwachsene eingeschlossen.' }],
          ok: 'Im Märchen helfen die Tauben beim Linsenlesen. In einer Familie sollten das die anderen tun.' })
      },
      { id: 'k2b3', pts: 2,
        q: 'Am Sonntag will Lena ins Schwimmbad, Tom wandern und die Eltern ins Kino. Wie entscheidet die Familie gerecht?',
        how: 'Fahre von Sonntag zu Sonntag.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Drehscheibe mit drei Feldern: Schwimmbad, Wandern, Kino; der Zeiger wandert jeden Sonntag weiter');
          const cx = 140, cy = 100, r = 80, N = [['Schwimmbad', '#5aa2ff'], ['Wandern', '#5fd17a'], ['Kino', '#a58bff']];
          N.forEach(([n, c], i) => { const a0 = -Math.PI / 2 + i * 2 * Math.PI / 3, a1 = a0 + 2 * Math.PI / 3; s.append(sv('path', { d: `M${cx} ${cy}L${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}Z`, fill: c, opacity: 0.55, stroke: '#0c0640', 'stroke-width': 2 })); const am = (a0 + a1) / 2; tx(s, cx + 50 * Math.cos(am), cy + 50 * Math.sin(am) + 4, n, 'ink sm'); });
          const zeiger = sv('path', { d: `M${cx} ${cy}L${cx} ${cy - 66}`, stroke: '#ffc52e', 'stroke-width': 5, 'stroke-linecap': 'round', style: 'transition:transform .6s;transform-origin:140px 100px' }); s.append(zeiger, sv('circle', { cx, cy, r: 7, fill: '#ffc52e' }));
          const kal = sv('g', {}); s.append(kal);
          const set = v => { zeiger.style.transform = `rotate(${((v - 1) % 3) * 120 + 60}deg)`; kal.innerHTML = ''; for (let i = 0; i < 6; i++) { const on = i < v, c = N[i % 3][1]; kal.append(sv('rect', { x: 260 + (i % 3) * 50, y: 40 + Math.floor(i / 3) * 70, width: 42, height: 52, rx: 6, fill: on ? c : '#1b1070', opacity: on ? 0.8 : 1, stroke: '#5058b0' })); tx(kal, 281 + (i % 3) * 50, 60 + Math.floor(i / 3) * 70, `So ${i + 1}`, on ? 'ink sm' : 'dim sm'); } ctx.cap(v === 6 ? 'Jeder Wunsch kam zweimal dran.' : ''); };
          slider(ctx, { label: 'Sonntag', min: 1, max: 6, step: 1, value: 1, fmt: v => v + '. Sonntag', on: set }); set(1);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Alle sagen ihre Wünsche, dann wird abgewogen und abgewechselt.', ok: 1 }, { t: 'Wer am lautesten ist, entscheidet.', fb: 'Dann gewinnt immer derselbe. Gerecht ist das nicht.' }, { t: 'Die Eltern entscheiden allein, ohne jemanden zu fragen.', fb: 'Eltern tragen Verantwortung. Gerecht ist es trotzdem, alle anzuhören.' }],
          ok: 'Gerechtigkeit heißt hier: Jeder Wunsch zählt, und nicht immer gewinnt derselbe.' })
      }
    ]
  },
  {
    block: 1, title: 'Zuhören und reden', sub: 'E5 2',
    steps: [
      { id: 'k2c1e', pts: 1, ein: 1,
        q: 'Woran merkt man, dass jemand wirklich zuhört?',
        how: 'Spanne die Schnur des Dosentelefons.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Dosen sind mit einer Schnur verbunden; nur wenn die Schnur straff ist, kommen die Worte an');
          const dose = x => { s.append(sv('path', { d: `M${x - 18} 60h36v60h-36Z`, fill: '#9aa6c4', stroke: '#5b6788', 'stroke-width': 2 }), sv('path', { d: `M${x - 18} 70h36M${x - 18} 110h36`, stroke: '#5b6788', 'stroke-width': 1.5 })); };
          dose(50); dose(370);
          const schnur = sv('path', { fill: 'none', stroke: '#e8c66a', 'stroke-width': 2 }); s.append(schnur);
          const msg = tx(s, 0, 0, '', 'y', 'start'), fallen = [0, 1, 2].map(i => tx(s, 0, 0, 'tg.'[i], 'y'));
          const an = tx(s, 412, 46, '', 'b sm', 'end');
          let v = 2, t = 0;
          const set = w => { v = w; const sag = 60 * (1 - w / 10); schnur.setAttribute('d', `M68 90Q210 ${(90 + 2 * sag).toFixed(1)} 352 90`); msg.textContent = w >= 8 ? 'Ich bin traurig.' : 'I…h b… rau…ig'; an.textContent = w >= 8 ? 'kommt an: „Ich bin traurig.“' : 'kommt an: „… rau … ig“'; };
          ctx.add({ tick(dt) { t += dt; const sag = 60 * (1 - v / 10), k = REDUCED ? 0.3 : (t * 0.22) % 1, x = lerp(72, 244, k), Y = X => 90 + 4 * sag * ((X - 68) / 284) * (1 - (X - 68) / 284), ym = Math.min(Y(x), Y(x + 100)) - 7;
            msg.setAttribute('x', x.toFixed(1)); msg.setAttribute('y', ym.toFixed(1));
            fallen.forEach((f, i) => { const on = v < 8, kk = (k * 3 + i * 0.33) % 1; f.setAttribute('opacity', on ? (1 - kk).toFixed(2) : 0); f.setAttribute('x', (x + 20 + i * 30).toFixed(1)); f.setAttribute('y', (Y(x + 20 + i * 30) + 14 + kk * 28).toFixed(1)); }); } });
          slider(ctx, { label: 'Schnur', min: 0, max: 10, step: 1, value: 2, fmt: w => w >= 8 ? 'straff' : w <= 3 ? 'locker' : 'halb', on: set }); set(2);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er lässt mich ausreden und fragt nach.', ok: 1 }, { t: 'Er nickt, schaut dabei aber aufs Handy.', fb: 'Dann ist die Schnur locker: Nur ein Teil kommt an.' }, { t: 'Er erzählt gleich etwas von sich.', fb: 'Dann hört er nicht mehr zu, sondern redet selbst.' }],
          ok: 'Gutes Zuhören ist wie eine straffe Schnur: Dann kommt an, was der andere sagt.' })
      },
      { id: 'k2c1', pts: 2,
        q: 'Gut zugehört oder nicht? Sortiere.',
        how: 'Tippe auf die Ohren.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein großes Ohr, in das Schallwellen laufen; zwei Störungen lenken sie ab');
          const ohr = sv('path', { d: 'M230 30C280 30 300 70 290 100C282 124 262 124 258 140C254 156 236 160 226 148C216 136 230 126 228 112C226 98 206 96 206 72C206 50 214 30 230 30Z', fill: '#e8b89a', stroke: '#a8785a', 'stroke-width': 2.5 }); s.append(ohr, sv('path', { d: 'M236 56C262 56 270 80 260 96C252 108 240 100 244 88', fill: 'none', stroke: '#a8785a', 'stroke-width': 2.5 }));
          const wellen = [0, 1, 2].map(() => { const p = sv('path', { d: 'M0 -16q10 16 0 32', fill: 'none', stroke: '#7fb0ff', 'stroke-width': 3, 'stroke-linecap': 'round' }); s.append(p); return p; });
          const handy = sv('g', { opacity: 0, style: 'transition:opacity .3s' }); handy.append(sv('rect', { x: 330, y: 50, width: 34, height: 60, rx: 6, fill: '#1a1f30', stroke: '#9aa6c4', 'stroke-width': 2 }), sv('rect', { x: 335, y: 58, width: 24, height: 40, fill: '#5aa2ff' }), sv('circle', { cx: 358, cy: 54, r: 6, fill: '#ff6f9f' })); s.append(handy);
          let stoer = false, t = 0;
          ctx.add({ tick(dt) { t += dt; wellen.forEach((w, i) => { const k = REDUCED ? 0.5 : (t * 0.5 + i / 3) % 1; const x = lerp(40, stoer ? 160 : 214, k); w.setAttribute('transform', `translate(${x.toFixed(1)} 80)`); w.setAttribute('opacity', stoer && k > 0.7 ? 0 : (1 - k * 0.3).toFixed(2)); }); } });
          tap(ohr, () => { stoer = !stoer; handy.setAttribute('opacity', stoer ? 1 : 0); ctx.cap(stoer ? 'Eine Nachricht! Die Worte kommen nicht mehr an.' : 'Volle Aufmerksamkeit: Alles kommt an.'); }, 'Ohr');
          return s;
        },
        ui: Task.classify({ cats: ['gut zugehört', 'nicht zugehört'],
          items: [{ t: 'nachfragen, wenn man etwas nicht verstanden hat', a: 0 }, { t: 'nebenbei aufs Handy schauen', a: 1 }, { t: 'mit eigenen Worten wiederholen, was der andere gesagt hat', a: 0 }, { t: 'sofort von sich selbst erzählen', a: 1 }, { t: 'den anderen ausreden lassen', a: 0 }, { t: 'mitten im Satz unterbrechen', a: 1 }],
          ok: 'Wer gut zuhört, zeigt: Du bist mir wichtig.' })
      },
      { id: 'k2c2', pts: 2,
        q: 'Aus einer Du-Botschaft wird eine Ich-Botschaft. Was gehört zusammen?',
        how: 'Vergleiche die beiden Botschaften.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Von einer Spielfigur geht entweder ein spitzer Pfeil oder ein Herz zu einer zweiten Figur');
          figurSeite(s, 70, 160, '#5aa2ff', 1.4, 'steht'); const b = figurSeite(s, 350, 160, '#ff6f9f', 1.4, 'steht', { links: 1 });
          const pfeil = sv('path', { d: 'M0 0H60l-12 -10M60 0l-12 10', stroke: '#ff8a80', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }); s.append(pfeil);
          const herz = sv('path', { d: 'M0 8C-16 -4 -10 -18 0 -10C10 -18 16 -4 0 8Z', fill: '#ffc52e', opacity: 0 }); s.append(herz);
          const lab = tx(s, 210, 40, '', 'y');
          const zeig = (du) => { pfeil.setAttribute('opacity', du ? 1 : 0); herz.setAttribute('opacity', du ? 0 : 1); lab.textContent = du ? '„Du räumst nie auf!“' : '„Ich ärgere mich über die Sachen im Flur.“'; play(ctx, 1, k => { const x = lerp(100, 300, k); (du ? pfeil : herz).setAttribute('transform', `translate(${x.toFixed(1)} 110)`); }, () => { b.setAttribute('transform', `translate(350 160) scale(1.4) ${du ? 'rotate(8)' : ''}`); ctx.cap(du ? 'Ein Vorwurf: Der andere geht in Abwehr.' : 'Eine Mitteilung: Der andere kann darauf eingehen.'); }); };
          sbtn(ctx, 'Du-Botschaft', () => zeig(true)); sbtn(ctx, 'Ich-Botschaft', () => zeig(false));
          return s;
        },
        ui: Task.match({
          pairs: [['„Nie hörst du mir zu!“', '„Ich fühle mich übergangen, wenn du aufs Handy schaust.“'], ['„Du räumst nie auf!“', '„Ich ärgere mich, wenn deine Sachen im Flur liegen.“'], ['„Immer kommst du zu spät!“', '„Ich mache mir Sorgen, wenn du nicht Bescheid gibst.“']],
          ok: 'Die Ich-Botschaft sagt, was in mir vorgeht. Sie klagt nicht an, und der andere kann besser zuhören.' })
      },
      { id: 'k2c3', pts: 2,
        q: 'Dein Bruder hat dein Bild zerrissen. Du kochst vor Wut. Was ist verantwortungsvoll?',
        how: 'Dreh die Wut auf und lass dann Dampf ab.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Wasserkessel auf dem Herd: je größer die Wut, desto mehr Druck; ein Ventil lässt Dampf ab');
          s.append(sv('rect', { x: 120, y: 170, width: 180, height: 14, rx: 3, fill: '#3a4258' }));
          const glut = sv('ellipse', { cx: 210, cy: 168, rx: 50, ry: 5, fill: '#ff8a4c', opacity: 0.3 }); s.append(glut);
          s.append(sv('path', { d: 'M150 166C140 120 160 90 210 90S280 120 270 166Z', fill: '#c04a5a', stroke: '#7a1f2a', 'stroke-width': 2.5 }), sv('path', { d: 'M268 130L310 104', stroke: '#c04a5a', 'stroke-width': 10, 'stroke-linecap': 'round' }), sv('path', { d: 'M176 96C176 70 244 70 244 96', fill: 'none', stroke: '#1a1f30', 'stroke-width': 6 }));
          const deckel = sv('g', {}); deckel.append(sv('ellipse', { cx: 210, cy: 92, rx: 30, ry: 6, fill: '#a03a4a', stroke: '#7a1f2a', 'stroke-width': 2 }), sv('circle', { cx: 210, cy: 84, r: 5, fill: '#1a1f30' })); s.append(deckel);
          const mess = sv('g', {}); mess.append(sv('circle', { cx: 210, cy: 128, r: 18, fill: '#eef2fb', stroke: '#1a1f30', 'stroke-width': 2 }), sv('path', { d: 'M196 136A16 16 0 0 1 224 136', fill: 'none', stroke: '#ff8a80', 'stroke-width': 3 })); s.append(mess);
          const nadel = sv('path', { d: 'M210 128L210 114', stroke: '#1a1f30', 'stroke-width': 2.5, 'stroke-linecap': 'round' }); s.append(nadel);
          const D = [0, 1, 2, 3].map(() => { const c = sv('circle', { r: 6, fill: '#d4dcf0', opacity: 0 }); s.append(c); return c; });
          let v = 0, ab = 0, t = 0;
          const set = w => { v = w; glut.setAttribute('opacity', (0.2 + w / 12).toFixed(2)); nadel.setAttribute('transform', `rotate(${(-70 + 14 * w).toFixed(0)} 210 128)`); if (w === 10) { deckel.setAttribute('transform', 'translate(0 -40) rotate(-20 210 92)'); ctx.cap('Der Deckel fliegt! So endet Wut, die explodiert.'); } else { deckel.setAttribute('transform', ''); ctx.cap(''); } };
          ctx.add({ tick(dt) { t += dt; ab = Math.max(0, ab - dt); D.forEach((c, i) => { const k = (t * 0.8 + i / 4) % 1, on = ab > 0; c.setAttribute('cx', (312 + 20 * k).toFixed(1)); c.setAttribute('cy', (100 - 50 * k).toFixed(1)); c.setAttribute('r', (4 + 12 * k).toFixed(1)); c.setAttribute('opacity', on ? (0.8 * (1 - k)).toFixed(2) : 0); }); } });
          slider(ctx, { label: 'Wut', min: 0, max: 10, step: 1, value: 0, fmt: w => w + ' von 10', on: set }); set(0);
          sbtn(ctx, 'Durchatmen', () => { ab = 2.5; const w = Math.max(0, v - 5); set(w); const inp = document.querySelector('.sc-ctrls input[type=range]'); if (inp) { inp.value = w; inp.dispatchEvent(new Event('input', { bubbles: true })); } ctx.cap('Dampf ablassen, bevor der Deckel fliegt.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kurz durchatmen und dann sagen, was mich so wütend macht.', ok: 1 }, { t: 'Sofort sein Lieblingsspielzeug kaputtmachen.', fb: 'Dann fliegt der Deckel, und es gibt zwei kaputte Dinge.' }, { t: 'Die Wut herunterschlucken und nie darüber reden.', fb: 'Dann steigt der Druck weiter. Gefühle dürfen gesagt werden.' }],
          ok: 'Gefühle dürfen sein. Es kommt darauf an, wie man sie zeigt.' })
      }
    ]
  },
  {
    block: 1, title: 'Sich in andere hineinversetzen', sub: 'E5 2',
    steps: [
      { id: 'k2d1e', pts: 1, ein: 1,
        q: 'Wie geht es wem in der Familie? Ordne zu.',
        how: 'Tippe auf die Fenster.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Haus mit vier Fenstern; hinter jedem zeigt sich ein Zeichen: Mond, Wolke, Pokal, Schlüssel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: nightDef(s, gid('n')) }));
          s.append(sv('path', { d: 'M100 70L210 16L320 70Z', fill: '#5a3a5a', stroke: '#8a5a7a', 'stroke-width': 2 }), sv('rect', { x: 110, y: 70, width: 200, height: 126, fill: '#2a2550', stroke: '#6b5a9a', 'stroke-width': 2 }));
          const Z = {
            mond: g => g.append(sv('path', { d: 'M8 -10A12 12 0 1 0 8 10A9 9 0 1 1 8 -10Z', fill: '#fff4c8' })),
            wolke: g => { [[-6, 2, 7], [4, -2, 9], [12, 4, 6]].forEach(([x, y, r]) => g.append(sv('circle', { cx: x, cy: y, r, fill: '#6a7598' }))); g.append(sv('path', { d: 'M-2 10l-4 8h5l-3 7', stroke: '#ffc52e', 'stroke-width': 2, fill: 'none' })); },
            pokal: g => g.append(sv('path', { d: 'M-10 -12h20v6c0 8 -6 12 -10 12s-10 -4 -10 -12ZM-2 6h4v6h5v4h-14v-4h5Z', fill: '#ffc52e' })),
            schluessel: g => { g.append(sv('circle', { cx: -6, cy: 0, r: 6, fill: 'none', stroke: '#c8a060', 'stroke-width': 3 }), sv('path', { d: 'M0 0h14M10 0v5M14 0v4', stroke: '#c8a060', 'stroke-width': 3 })); g.append(sv('text', { x: 4, y: -10, 'text-anchor': 'middle', style: 'font:700 14px var(--f-display);fill:#ff8a80', text: '?' })); } };
          const N = [['mond', 'Mama ist spät nach Hause gekommen.'], ['wolke', 'Die kleine Schwester ist aus einem Albtraum aufgewacht.'], ['pokal', 'Der Bruder freut sich über die bestandene Prüfung.'], ['schluessel', 'Papa sucht seinen Schlüssel.']];
          N.forEach(([z, cap], i) => { const x = 130 + (i % 2) * 100, y = 86 + Math.floor(i / 2) * 56, w = sv('g', {}), r = sv('rect', { x, y, width: 70, height: 44, fill: '#141a30', stroke: '#c8a060', 'stroke-width': 2, style: 'transition:fill .4s' }), inn = sv('g', { transform: `translate(${x + 35} ${y + 22})`, opacity: 0 }); Z[z](inn); w.append(r, inn); s.append(w); tap(w, () => { r.setAttribute('fill', '#ffcf6a'); inn.setAttribute('opacity', 1); ctx.cap(cap); }, 'Fenster ' + (i + 1)); });
          return s;
        },
        ui: Task.match({
          pairs: [['Mama kommt spät von der Arbeit.', 'Sie ist müde und braucht Ruhe.'], ['Die kleine Schwester hatte einen Albtraum.', 'Sie hat Angst und braucht Trost.'], ['Der Bruder hat seine Prüfung bestanden.', 'Er ist stolz und freut sich über Lob.'], ['Papa findet seinen Schlüssel nicht.', 'Er ist gestresst und braucht Hilfe.']],
          ok: 'Wer sich in die anderen hineinversetzt, weiß, was sie gerade brauchen.' })
      },
      { id: 'k2d2', pts: 2,
        q: 'Märchen nach Grimm: Frau Gothel sperrt Rapunzel in einen Turm ohne Tür, um sie vor der Welt zu schützen. Was ist daran falsch?',
        how: 'Lass die Jahre vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein hoher Turm ohne Tür, oben ein Fenster; ein goldener Zopf wird Jahr für Jahr länger');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 210, fill: '#16346b' }), sv('path', { d: 'M0 190Q210 176 420 190V210H0Z', fill: '#2f6a3f' }));
          [[60, 170], [340, 160], [380, 176]].forEach(([x, y]) => { s.append(sv('rect', { x: x - 3, y, width: 6, height: 22, fill: '#6b4422' }), sv('circle', { cx: x, cy: y - 8, r: 16, fill: '#4f8f3f' })); });
          s.append(sv('rect', { x: 180, y: 50, width: 60, height: 140, fill: '#8f9cc0', stroke: '#5b6788', 'stroke-width': 2 }), sv('path', { d: 'M170 50L210 10L250 50Z', fill: '#a04a4a', stroke: '#6a2a2a', 'stroke-width': 2 }));
          for (let i = 0; i < 6; i++) s.append(sv('path', { d: `M180 ${70 + i * 20}h60`, stroke: '#5b6788', 'stroke-width': 1, opacity: 0.6 }));
          s.append(sv('path', { d: 'M200 80v-14a10 10 0 0 1 20 0v14Z', fill: '#ffcf6a', stroke: '#5b6788', 'stroke-width': 2 }));
          const zopf = sv('path', { fill: 'none', stroke: '#ffc52e', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '6 3' }); s.append(zopf);
          const set = v => { const l = 20 + 86 * (v - 12) / 6; zopf.setAttribute('d', `M214 80V${(80 + l).toFixed(1)}`); ctx.cap(v === 18 ? 'Jahre später: Der Zopf reicht bis zum Boden. Die Welt draußen kennt Rapunzel nicht.' : v === 12 ? 'Mit zwölf Jahren kommt Rapunzel in einen Turm ohne Tür, nur mit einem Fenster ganz oben.' : ''); };
          slider(ctx, { label: 'Alter', min: 12, max: 18, step: 1, value: 12, fmt: v => v + ' Jahre', on: set }); set(12);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Rapunzel kann so die Welt nicht selbst kennenlernen.', ok: 1 }, { t: 'Der Turm war zu niedrig, jeder konnte leicht hinaufklettern.', fb: 'Am Turm liegt es nicht. Es geht darum, was Rapunzel fehlt.' }, { t: 'Kinder sollte man nie beschützen, sie schaffen alles allein.', fb: 'Schutz ist wichtig. Es kommt auf das richtige Maß an.' }],
          ok: 'Man nennt das Überbehütung. Kinder brauchen Schutz und zugleich Raum, selbst groß zu werden.' })
      },
      { id: 'k2d3', pts: 2,
        q: 'Sage nach Ovid: Dädalus baut Flügel aus Federn und Wachs und warnt seinen Sohn: nicht zu hoch, nicht zu tief. Ikarus fliegt der Sonne entgegen. Was zeigt die Sage?',
        how: 'Fliege höher und tiefer.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Flügel aus Federn über dem Meer; oben die Sonne, unten die Wellen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 210, fill: '#1c4a9a' }));
          s.append(sv('circle', { cx: 360, cy: 30, r: 50, fill: glowDef(s, '#ffd75e', gid('s')) }), sv('circle', { cx: 360, cy: 30, r: 20, fill: '#ffd75e' }));
          const meer = sv('path', { fill: '#2f66c4' }); s.append(meer);
          const fl = sv('g', {}); const F = [];
          for (let i = 0; i < 7; i++) { const f = sv('ellipse', { cx: -30 - i * 7, cy: -4 + i * 2, rx: 14, ry: 4, fill: '#eef2fb', stroke: '#c8a060', 'stroke-width': 1, transform: `rotate(${-20 + i * 6} ${-30 - i * 7} ${-4 + i * 2})` }); fl.append(f); F.push([f, -30 - i * 7, -4 + i * 2]); }
          for (let i = 0; i < 7; i++) { const f = sv('ellipse', { cx: 30 + i * 7, cy: -4 + i * 2, rx: 14, ry: 4, fill: '#eef2fb', stroke: '#c8a060', 'stroke-width': 1, transform: `rotate(${20 - i * 6} ${30 + i * 7} ${-4 + i * 2})` }); fl.append(f); F.push([f, 30 + i * 7, -4 + i * 2]); }
          fl.append(sv('rect', { x: -22, y: -8, width: 44, height: 8, rx: 4, fill: '#e8c66a' })); s.append(fl);
          tx(s, 110, 24, '„Nicht zu hoch, nicht zu tief!“', 'y sm');
          let v = 5, t = 0, fall = 0;
          ctx.add({ tick(dt) { t += dt; const r = REDUCED ? 0 : 1; let d = 'M0 180'; for (let x = 0; x <= 420; x += 12) d += `L${x} ${(180 + 5 * Math.sin(x / 20 + t * 2 * r)).toFixed(1)}`; meer.setAttribute('d', d + 'V210H0Z');
            const y = 168 - v * 13; fl.setAttribute('transform', `translate(190 ${(y + 3 * Math.sin(t * 3 * r)).toFixed(1)})`);
            F.forEach(([f, x0, y0], i) => { const los = v >= 10 && i % 2 === 0; f.setAttribute('opacity', los ? Math.max(0, 1 - fall) : 1); if (los) f.setAttribute('cy', (y0 + fall * 40).toFixed(1)); }); if (v >= 10) fall = Math.min(1, fall + dt * 0.5); else fall = 0; } });
          const set = w => { v = w; ctx.cap(w >= 10 ? 'Das Wachs schmilzt, die Federn lösen sich (so erzählt es die Sage).' : w <= 1 ? 'Zu tief: Die Gischt macht die Federn schwer.' : w >= 4 && w <= 6 ? 'Der sichere Weg in der Mitte.' : ''); };
          slider(ctx, { label: 'Höhe', min: 0, max: 10, step: 1, value: 5, fmt: w => w >= 10 ? 'ganz oben' : w <= 1 ? 'ganz unten' : 'Höhe ' + w, on: set }); set(5);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine Warnung der Eltern kann schützen, wenn man auf sie hört.', ok: 1 }, { t: 'Eltern übertreiben immer, wenn sie vor etwas warnen.', fb: 'Dädalus kannte die Gefahr genau. Ikarus hörte nicht auf ihn.' }, { t: 'Ikarus hatte die falschen Federn für seine Flügel bekommen.', fb: 'Die Flügel waren gut gebaut. Es lag am Übermut.' }],
          ok: 'Übrigens: In Wirklichkeit wird es nach oben hin kälter. Die Sage ist ein Bild für Übermut.' })
      }
    ]
  },
  {
    block: 1, title: 'Wenn es schwer wird', sub: 'E5 2',
    steps: [
      { id: 'k2e1e', pts: 1, ein: 1,
        q: 'Für Freizeit blieben der Familie bisher 200 € im Monat. Jetzt muss sie die Hälfte davon sparen. Wie viel bleibt für die Freizeit?',
        how: 'Lege die Hälfte zur Seite.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Glas mit zwanzig Münzen; die Hälfte wandert in eine Kiste für Miete und Essen');
          fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          s.append(sv('path', { d: 'M40 60h100v110a10 10 0 0 1 -10 10h-80a10 10 0 0 1 -10 -10Z', fill: '#cfe3ff', 'fill-opacity': 0.15, stroke: '#9fc4ff', 'stroke-width': 2 })); tx(s, 90, 52, 'Freizeit', 'b sm');
          s.append(sv('rect', { x: 250, y: 100, width: 110, height: 80, rx: 6, fill: '#3a2a20', stroke: '#8a5a2c', 'stroke-width': 2 })); tx(s, 305, 92, 'Miete und Essen', 'b sm');
          const M = []; for (let i = 0; i < 20; i++) M.push(muenze(s, 0, 0, 8));
          const pos = (i, k) => { const x0 = 56 + (i % 5) * 17, y0 = 168 - Math.floor(i / 5) * 16, j = i - 10, x1 = 262 + (j % 5) * 18, y1 = 168 - Math.floor(j / 5) * 16; return i < 10 ? [x0, y0] : [lerp(x0, x1, k), lerp(y0, y1, k) - 50 * Math.sin(Math.PI * k)]; };
          const set = k => M.forEach((m, i) => { const [x, y] = pos(i, k); m.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); });
          set(0); tx(s, 90, 78, '1 Münze = 10 €', 'dim sm');
          qbox(ctx, s, 160, 40, 80, 'bleibt', '? €', '100 €');
          sbtn(ctx, 'Hälfte sparen', b => { b.disabled = true; play(ctx, 1.6, set, () => ctx.cap('Zehn Münzen bleiben im Glas.')); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Freizeit', post: '€', v: 100, tol: 0, nopm: true, diag: v => v === 400 ? 'Hier wurde verdoppelt. Die Hälfte wird gespart.' : v === 198 ? 'Hier wurde 2 abgezogen. Die Hälfte heißt: durch 2 teilen.' : null,
          ok: `${Z(F('200 €', '2') + ' = 100 €')}. Weniger Geld heißt nicht weniger gemeinsame Zeit.` })
      },
      { id: 'k2e1', pts: 2,
        q: 'Das Geld ist knapp, weil ein Elternteil die Arbeit verloren hat. Was hilft der Familie, was belastet sie?',
        how: 'Schau, was man ohne Geld unternehmen kann.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Drei Ziele, die nichts kosten: Wald, Bücherei, Spielplatz');
          const T = [[70, 'Wald'], [210, 'Bücherei'], [350, 'Spielplatz']];
          T.forEach(([x, n]) => { s.append(sv('rect', { x: x - 60, y: 14, width: 120, height: 130, rx: 10, fill: '#0c0640', stroke: '#3f44a0' })); tx(s, x, 166, n, 'dim sm'); });
          [[50, 110], [80, 96], [100, 120]].forEach(([x, y]) => s.append(sv('path', { d: `M${x} ${y + 30}V${y + 14}M${x - 14} ${y + 14}L${x} ${y - 20}L${x + 14} ${y + 14}Z`, fill: '#4f8f3f', stroke: '#2f6a3f', 'stroke-width': 2 })));
          const buch = sv('g', { style: 'transition:transform .4s;transform-origin:210px 90px' }); buch.append(sv('rect', { x: 150, y: 14, width: 120, height: 130, fill: 'transparent' })); for (let i = 0; i < 5; i++) buch.append(sv('rect', { x: 170 + i * 16, y: 50 + (i % 2) * 8, width: 12, height: 74 - (i % 2) * 8, fill: FARB[i], opacity: 0.85 })); s.append(buch);
          const schaukel = sv('g', {}); schaukel.append(sv('path', { d: 'M350 40V110M342 110h16', stroke: '#9aa6c4', 'stroke-width': 2 }), sv('rect', { x: 340, y: 108, width: 20, height: 6, rx: 2, fill: '#8a5a2c' })); s.append(sv('path', { d: 'M310 140L330 30M390 140L370 30M326 34h48', stroke: '#c8a060', 'stroke-width': 4, 'stroke-linecap': 'round' }), schaukel);
          [0, 1, 2].forEach(i => tx(s, T[i][0], 186, '0 €', 'y sm'));
          let t = 0; ctx.add({ tick(dt) { t += dt; if (!REDUCED) schaukel.setAttribute('transform', `rotate(${(14 * Math.sin(t * 2)).toFixed(1)} 350 40)`); } });
          tap(buch, () => { buch.style.transform = 'scale(1.06)'; ctx.later(() => { buch.style.transform = ''; }, 300); ctx.cap('Ausleihen kostet nichts.'); }, 'Bücherei');
          return s;
        },
        ui: Task.classify({ cats: ['hilft', 'belastet'],
          items: [{ t: 'gemeinsam überlegen, wo man sparen kann', a: 0 }, { t: 'Ausflüge, die nichts kosten: Wald, Spielplatz, Bücherei', a: 0 }, { t: 'den Eltern Vorwürfe machen', a: 1 }, { t: 'teure Markenkleidung verlangen', a: 1 }, { t: 'Sachen tauschen oder leihen', a: 0 }, { t: 'Mitschüler wegen ihrer Kleidung auslachen', a: 1 }],
          ok: 'Arbeitslosigkeit und Armut sind keine Schande. Zusammenhalt hilft, und Spott über andere verletzt.' })
      },
      { id: 'k2e2', pts: 2,
        q: 'Märchen nach Grimm: In der Hungersnot lassen die Eltern Hänsel und Gretel tief im Wald allein zurück. Was brauchen Kinder, deren Familie in Not ist?',
        how: 'Lass den Mond aufgehen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein dunkler Wald; im Mondlicht leuchten weiße Kieselsteine und zeigen den Weg nach Hause');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 210, fill: '#050a1c' }); s.append(sk);
          const mond = sv('circle', { cx: 360, cy: 160, r: 18, fill: '#fff4c8' }); s.append(mond);
          const r = RND(4); for (let i = 0; i < 14; i++) { const x = r() * 420, h = 60 + r() * 70; s.append(sv('path', { d: `M${x.toFixed(0)} 210V${(210 - h * 0.4).toFixed(0)}M${(x - 18).toFixed(0)} ${(210 - h * 0.4).toFixed(0)}L${x.toFixed(0)} ${(210 - h).toFixed(0)}L${(x + 18).toFixed(0)} ${(210 - h * 0.4).toFixed(0)}Z`, fill: '#0f2a1c', stroke: '#1a3a28', 'stroke-width': 1.5 })); }
          s.append(sv('rect', { x: 26, y: 150, width: 40, height: 30, fill: '#5a3a2a' }), sv('path', { d: 'M20 150L46 130L72 150Z', fill: '#6a2a2a' })); const fenster = sv('rect', { x: 38, y: 158, width: 12, height: 10, fill: '#2a1a10' }); s.append(fenster);
          const steine = []; for (let i = 0; i < 16; i++) { const k = i / 15, x = lerp(380, 60, k), y = 196 - 14 * Math.sin(k * 6); const c = sv('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: 3.2, ry: 2.2, fill: '#3a4258' }); s.append(c); steine.push(c); }
          const set = v => { const k = v / 10; mond.setAttribute('cy', (160 - 130 * k).toFixed(1)); sk.setAttribute('fill', k > 0.5 ? '#0c1838' : '#050a1c'); steine.forEach((c, i) => c.setAttribute('fill', k >= 0.6 ? '#eef2fb' : '#3a4258')); fenster.setAttribute('fill', v === 10 ? '#ffcf6a' : '#2a1a10'); ctx.cap(v === 10 ? 'Die Kieselsteine leuchten: Hänsel hat den Weg nach Hause markiert.' : ''); };
          slider(ctx, { label: 'Mond', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'dunkel' : v === 10 ? 'Vollmond hoch' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Erwachsene, die zu ihnen halten und Hilfe holen.', ok: 1 }, { t: 'Sie müssen allein zurechtkommen.', fb: 'Kinder sind auf Erwachsene angewiesen. Allein gelassen zu werden ist nie richtig.' }, { t: 'Sie sollten niemandem von ihren Sorgen erzählen.', fb: 'Gerade dann ist es wichtig, mit jemandem darüber zu sprechen.' }],
          ok: 'Heute gibt es Hilfe: Lehrkräfte, Vertrauenslehrer und das Kinder- und Jugendtelefon „Nummer gegen Kummer“, 116 111, kostenlos.' })
      },
      { id: 'k2e3', pts: 2,
        q: 'Papa arbeitet nachts im Krankenhaus und schläft tagsüber. Was hilft der Familie?',
        how: 'Fahre durch den Tag.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Haus im Lauf eines Tages: tagsüber ist ein Fenster abgedunkelt, nachts brennt im Krankenhaus Licht');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#16346b' }); s.append(sk); s.append(sv('rect', { x: 0, y: 176, width: 420, height: 24, fill: '#2f6a3f' }));
          const sonne = sv('circle', { r: 16, fill: '#ffd75e' }); s.append(sonne);
          s.append(sv('path', { d: 'M40 100L110 56L180 100Z', fill: '#5a3a5a' }), sv('rect', { x: 50, y: 100, width: 120, height: 76, fill: '#2a2550', stroke: '#6b5a9a', 'stroke-width': 2 }));
          const f1 = sv('rect', { x: 64, y: 114, width: 34, height: 26, stroke: '#c8a060', 'stroke-width': 2 }), f2 = sv('rect', { x: 122, y: 114, width: 34, height: 26, stroke: '#c8a060', 'stroke-width': 2 }); s.append(f1, f2);
          const zzz = tx(s, 82, 108, 'Zzz', 'b sm');
          s.append(sv('rect', { x: 260, y: 60, width: 130, height: 116, fill: '#3a4258', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('path', { d: 'M318 70h14v12h12v14h-12v12h-14v-12h-12v-14h12Z', fill: '#ff6f9f' }));
          const kh = []; for (let i = 0; i < 6; i++) { const r = sv('rect', { x: 272 + (i % 3) * 38, y: 118 + Math.floor(i / 3) * 26, width: 26, height: 18 }); s.append(r); kh.push(r); }
          const uhr = tx(s, 210, 193, '', 'y');
          const set = h => { const tag = h >= 7 && h < 19, a = (h - 6) / 12 * Math.PI; sonne.setAttribute('transform', `translate(${(210 - 170 * Math.cos(a)).toFixed(1)} ${(170 - 140 * Math.sin(a)).toFixed(1)})`); sonne.setAttribute('opacity', tag ? 1 : 0); sk.setAttribute('fill', tag ? '#2a66c8' : '#0c0640');
            f1.setAttribute('fill', tag ? '#1a1f30' : '#141a30'); zzz.setAttribute('opacity', tag ? 1 : 0); f2.setAttribute('fill', tag ? '#5a86d6' : (h >= 19 && h < 21 ? '#ffcf6a' : '#141a30')); kh.forEach(r => r.setAttribute('fill', !tag ? '#ffcf6a' : '#5a6a8a'));
            uhr.textContent = `${h} Uhr`; ctx.cap(tag ? 'Tagsüber schläft Papa nach der Nachtschicht.' : h >= 19 && h < 21 ? 'Abends: gemeinsame Zeit, bevor er wieder losfährt.' : 'Nachts arbeitet er im Krankenhaus.'); };
          slider(ctx, { label: 'Uhrzeit', min: 0, max: 23, step: 1, value: 12, fmt: h => h + ' Uhr', on: set }); set(12);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Rücksicht nehmen und gemeinsame Zeiten einplanen.', ok: 1 }, { t: 'So tun, als wäre im Alltag alles wie immer.', fb: 'Schichtarbeit verändert den Alltag der ganzen Familie. Darauf kann man sich einstellen.' }, { t: 'Ihm vorwerfen, dass er nie Zeit für die Familie hat.', fb: 'Er arbeitet für die Familie. Vorwürfe machen es allen schwerer.' }],
          ok: 'Berufliche Belastung trifft die ganze Familie. Verständnis und feste Absprachen helfen allen.' })
      }
    ]
  }
);