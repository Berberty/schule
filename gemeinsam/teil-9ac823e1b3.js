'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 1, title: 'Die großen Fragen', sub: 'E10 2',
    steps: [
      { id: 'q2a1e', pts: 1, ein: 1,
        q: 'Ein indisches Gleichnis: Blinde betasten einen Elefanten. Der eine fühlt den Rüssel und sagt: eine Schlange. Der andere das Bein: ein Baum. Der dritte den Schwanz: ein Seil. Sie streiten. Was sagt das Gleichnis über Religionen?',
        how: 'Lass alle tasten.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Elefant von der Seite; vier Menschen mit geschlossenen Augen tasten an Schwanz, Flanke, Bein und Rüssel');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#5a4a3a' }));
          const el1 = sv('g', {}), eG = 'url(#' + (() => { const id = gid('el'), d = sv('defs', {}), lg = sv('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }); lg.append(sv('stop', { offset: 0, 'stop-color': '#9aa2b0' }), sv('stop', { offset: 1, 'stop-color': '#6e7686' })); d.append(lg); s.append(d); return id; })() + ')';
          el1.append(sv('path', { d: 'M190 112L188 150H206L208 116ZM262 112L264 150H282L282 112Z', fill: '#5e6676' }),
            sv('path', { d: 'M136 82C140 56 176 40 220 40C252 40 276 46 292 54C300 40 322 34 340 42C356 50 362 70 356 88C352 100 348 112 348 126C348 138 352 146 358 150L346 152C338 146 334 134 334 120C334 110 330 104 322 104C316 108 308 110 300 108L302 150H280L276 118C252 124 214 124 186 118L180 150H158L152 112C142 106 134 96 136 82Z', fill: eG }),
            sv('path', { d: 'M300 58C288 62 282 78 284 94C286 106 296 112 306 106C312 96 312 74 300 58Z', fill: '#7a8292' }), sv('path', { d: 'M300 58C292 66 288 82 292 98', stroke: '#5e6676', 'stroke-width': 1.4, fill: 'none' }),
            sv('path', { d: 'M152 112C172 120 206 126 240 124C262 122 280 118 296 110', stroke: 'rgba(30,36,50,.35)', 'stroke-width': 3, fill: 'none' }),
            sv('path', { d: 'M340 108q-6 2-10 0M342 118q-6 2-9 0M344 128q-6 2-9 0M347 138q-6 2-8 0', stroke: '#5e6676', 'stroke-width': 1, fill: 'none' }),
            sv('circle', { cx: 334, cy: 70, r: 2.2, fill: '#1a1410' }), sv('path', { d: 'M330 66q4-3 8 0', stroke: '#5e6676', 'stroke-width': 1, fill: 'none' }),
            sv('path', { d: 'M138 84C130 94 128 108 128 120', stroke: '#6e7686', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }), sv('path', { d: 'M126 118l2 10 4-9Z', fill: '#3a3a44' }));
          s.append(el1);
          const F = [[107, 152, 0, 0, [127, 116]], [210, 158, 1, 0, [229, 98]], [264, 156, 2, 0, [284, 122]], [374, 153, 4, 1, [354, 112]]].map(([x, y, c, l, z]) => { const f = figurSeite(s, x, y, FARB[c], 1.5, 'steht', { links: l }); f.ziel = [(z[0] - x) / 1.5, (z[1] - y) / 1.5]; return f; });
          const T = [[100, 'ein Seil'], [196, 'eine Wand'], [262, 'ein Baum'], [374, 'eine Schlange']]; let n = 0;
          sbtn(ctx, 'Tasten', b => { const [x, t] = T[n], f = F[n], z = f.ziel, m = z[0] < 0 ? -1 : 1; play(ctx, 0.7, k => { const u = ease(k); greif(f, [lerp(m * 5, z[0], u), lerp(-22, z[1], u)], null, { offen: 1 }); }); tx(s, x, 22 + (n % 2) * 18, t, 'sm'); n++; if (n === 4) { b.disabled = true; ctx.cap('Jeder hat ein Stück Wahrheit. Keiner hat das Ganze.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jede Religion erfasst vielleicht nur einen Teil der Wahrheit.', ok: 1 }, { t: 'Alle Religionen sagen genau dasselbe, nur in anderen Worten.', fb: 'Die Blinden beschreiben ja Verschiedenes. Ähnlich ist nur der Gegenstand.' }, { t: 'Es gibt gar keinen Elefanten, alle bilden ihn sich ein.', fb: 'Im Gleichnis gibt es ihn. Ein Atheist würde das allerdings so einwenden.' }],
          ok: 'Das Gleichnis stammt aus Indien und wird von Hindus, Buddhisten, Jainas und Sufis erzählt. Kritiker fragen: Wer sieht eigentlich den ganzen Elefanten, um das sagen zu können?' })
      },
      { id: 'q2a1', pts: 2,
        q: 'Religionen antworten auf existenzielle Fragen, also Fragen, die das eigene Dasein betreffen. Welche Frage ist existenziell?',
        how: 'Tippe auf die Sterne und auf den Menschen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Mensch sitzt nachts auf einer Bank und schaut in die Sterne');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#0c0640' }), sv('rect', { x: 0, y: 130, width: 420, height: 20, fill: '#1b2a52' }), sv('path', { d: 'M150 112H220M156 112V130M214 112V130', stroke: '#6b4422', 'stroke-width': 4 }));
          const r = RND(8); for (let i = 0; i < 50; i++) s.append(sv('circle', { cx: (r() * 420).toFixed(0), cy: (r() * 100).toFixed(0), r: 1.2, fill: '#fff', opacity: 0.8 }));
          figurSeite(s, 184, 130, '#5aa2ff', 1.5, 'bank', { pose: { hip: [0, -34], head: -12, sp: [-6, -6, -6] } });
          const rs = sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: 'transparent' }), rm = sv('rect', { x: 146, y: 64, width: 80, height: 68, fill: 'transparent' }); s.append(rs, rm);
          tap(rs, () => ctx.cap('Wie weit ist der nächste Stern entfernt? Das lässt sich messen.'), 'Sterne');
          tap(rm, () => ctx.cap('Woher komme ich? Wozu lebe ich? Was kommt nach dem Tod?'), 'Mensch auf der Bank');
          return s;
        },
        ui: Task.classify({ cats: ['existenzielle Frage', 'Sachfrage'],
          items: [{ t: 'Was kommt nach dem Tod?', a: 0 }, { t: 'Wozu bin ich auf der Welt?', a: 0 }, { t: 'Warum gibt es Leid?', a: 0 }, { t: 'Wie entsteht ein Gewitter?', a: 1 }, { t: 'Wie viele Menschen leben in Indien?', a: 1 }, { t: 'Wann wurde der Kölner Dom fertig?', a: 1 }],
          ok: 'Auf existenzielle Fragen gibt die Wissenschaft keine endgültige Antwort. Religionen bieten Antworten an, Philosophie prüft sie. Auch wer nicht glaubt, stellt sich diese Fragen.' })
      },
      { id: 'q2a2', pts: 2,
        q: 'Was sagen die Weltreligionen zum Umgang mit Armen und Schwachen? Ordne zu.',
        how: 'Tippe auf die Zeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Fünf Zeichen der Weltreligionen, alle mit einer offenen Schale darunter');
          const Z = [['✡', 'Judentum'], ['✝', 'Christentum'], ['☪', 'Islam'], ['ॐ', 'Hinduismus'], ['☸', 'Buddhismus']];
          Z.forEach(([z, n], i) => { const x = 50 + i * 80, g = sv('g', {}); g.append(sv('circle', { cx: x, cy: 60, r: 28, fill: '#1b1070', stroke: FARB[i], 'stroke-width': 2 }), sv('path', { d: `M${x - 18} 104q18 14 36 0Z`, fill: '#c8955a' })); tx(g, x, 70, z, 'big'); tx(g, x, 136, n, 'sm'); s.append(g); });
          ['Davidstern: Judentum.', 'Kreuz: Christentum.', 'Mondsichel und Stern: Islam.', 'Om: Hinduismus.', 'Rad der Lehre: Buddhismus.'].forEach((t, i) => tapZone(s, 14 + i * 80, 24, 72, 120, () => ctx.cap(t + ' Die Schale darunter steht für das Teilen.'), Z[i][1]));
          return s;
        },
        ui: Task.match({ pairs: [['Judentum', 'Zedaka: Gerechtigkeit durch Geben, eine Pflicht'], ['Christentum', 'Nächstenliebe, sogar Feindesliebe'], ['Islam', 'Zakat: Pflichtabgabe für Bedürftige'], ['Hinduismus', 'Ahimsa: nicht verletzen, kein Lebewesen'], ['Buddhismus', 'Mitgefühl mit allen fühlenden Wesen']],
          ok: 'Im Kern stimmen die Religionen bei Hilfe für Schwache, Verbot von Mord und Diebstahl und der Goldenen Regel überein. Unterschiede gibt es bei der Begründung und bei vielen Einzelfragen, etwa Ehe, Speisen oder Gewalt.' })
      }
    ]
  },
  {
    block: 1, title: 'Gott und das Leid', sub: 'E10 2',
    steps: [
      { id: 'q2b1e', pts: 1, ein: 1,
        q: 'Nach dem Buch Hiob: Ein frommer, gerechter Mann verliert seinen Besitz, seine Kinder und seine Gesundheit. Seine Freunde sagen: Du musst gesündigt haben. Hiob widerspricht und klagt Gott an. Welche Frage stellt das Buch?',
        how: 'Nimm Hiob alles.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Mann sitzt auf dem Boden; um ihn herum verschwinden nacheinander Haus, Herden und Familie');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#5a4a3a' }));
          const H = sv('g', {}); H.append(sv('rect', { x: 290, y: 80, width: 80, height: 60, fill: '#8a5a2c' }), sv('path', { d: 'M282 80L330 50L378 80Z', fill: '#6a3a1a' })); s.append(H);
          const T = sv('g', {}); s.append(T); [[30, 140, 1, 0], [62, 136, 0.9, 1], [96, 141, 1.05, 0], [128, 137, 0.92, 0]].forEach(([x, y, k, l]) => schaf(T, x, y, k, l));
          figurSeite(s, 200, 140, '#9aa6c4', 1.6, 'sitzt', { hairC: '#5a5a5a', antik: { bart: '#6a6a6a', rock: '#9a8e78', guertel: '#6a5a44', borte: '#7a6e58', erw: 1 }, pose: { sp: [-2, 4, 18], neck: 12, head: 12 } });
          const L = [H, T]; let n = 0;
          sbtn(ctx, 'Verlust', b => { if (n < 2) L[n++].setAttribute('opacity', 0.15); if (n === 2) { b.disabled = true; ctx.cap('„Warum?“'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Warum leiden Unschuldige, wenn Gott gerecht ist?', ok: 1 }, { t: 'Womit hat Hiob sein Leid selbst verschuldet?', fb: 'Das sagen Hiobs Freunde. Am Ende gibt Gott ihnen ausdrücklich unrecht.' }, { t: 'Gibt es Leid in Wirklichkeit gar nicht?', fb: 'Das Buch nimmt das Leid gerade sehr ernst.' }],
          ok: 'Nach dem Buch Hiob in der Hebräischen Bibel. Am Ende antwortet Gott nicht mit einer Erklärung, sondern zeigt die Größe der Schöpfung. Hiob bleibt im Gespräch mit Gott.' })
      },
      { id: 'q2b1', pts: 2,
        q: 'Das Theodizee-Problem: Drei Sätze scheinen nicht zugleich wahr sein zu können. Ergänze sie.',
        how: 'Bau das Dreieck.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Dreieck mit drei Ecken: allmächtig, allgütig, es gibt Leid');
          const E = [[210, 24, 'Gott ist allmächtig.'], [70, 150, 'Gott ist allgütig.'], [350, 150, 'Es gibt Leid.']];
          const L = sv('path', { d: 'M210 34L80 140H340Z', stroke: '#8f9cc0', 'stroke-width': 3, fill: 'none', opacity: 0.2 }); s.append(L);
          const K = E.map(([x, y, t], i) => { const g = sv('g', { opacity: 0.2 }); g.append(sv('circle', { cx: x, cy: y + (i ? -10 : 10), r: 8, fill: FARB[i + 1] })); tx(g, x, y + (i ? 14 : -2), t, 'sm'); s.append(g); return g; });
          let n = 0; sbtn(ctx, 'Ecke setzen', b => { K[n++].setAttribute('opacity', 1); if (n === 3) { b.disabled = true; L.setAttribute('opacity', 1); ctx.cap('Wenn Gott das Leid verhindern kann und will: Woher kommt es dann?'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Gott ist [[0]]. Gott ist [[1]]. Und doch gibt es [[2]].',
          chips: [C('m', 'allmächtig'), C('g', 'allgütig'), C('l', 'Leid'), C('w', 'Wunder')], want: [['m', 'g'], ['m', 'g'], 'l'], distinct: [[0, 1]],
          ok: 'Das Problem wird dem griechischen Philosophen Epikur zugeschrieben. Den Namen Theodizee („Rechtfertigung Gottes“) prägte Gottfried Wilhelm Leibniz (1710).' })
      },
      { id: 'q2b2', pts: 2,
        q: 'Gläubige und Philosophen haben verschiedene Antworten auf das Theodizee-Problem versucht. Ordne zu.',
        how: 'Tippe auf die vier Schlüssel.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Schlüssel vor einem Schloss mit der Aufschrift Warum; keiner dreht es ganz auf');
          s.append(sv('rect', { x: 170, y: 30, width: 80, height: 90, rx: 10, fill: '#5a6a8a' }), sv('path', { d: 'M190 30V14a20 20 0 0 1 40 0V30', stroke: '#8f9cc0', 'stroke-width': 6, fill: 'none' })); tx(s, 210, 84, 'Warum?', 'sm');
          const K = [0, 1, 2, 3].map(i => { const g = sv('g', { transform: `translate(${[40, 90, 330, 380][i]} ${60 + (i % 2) * 30})` }); g.append(sv('circle', { r: 9, fill: 'none', stroke: FARB[i], 'stroke-width': 3 }), sv('path', { d: 'M9 0H34M26 0V7M31 0V5', stroke: FARB[i], 'stroke-width': 3 })); s.append(g); return g; });
          const N = ['freier Wille', 'Läuterung', 'begrenzter Gott', 'Geheimnis'];
          K.forEach((g, i) => { const x = [40, 90, 330, 380][i], y = 60 + (i % 2) * 30, r = sv('rect', { x: x - 14, y: y - 16, width: 50, height: 32, fill: 'transparent' }); s.append(r); tap(r, () => { K.forEach((q, j) => q.setAttribute('transform', `translate(${[40, 90, 330, 380][j]} ${60 + (j % 2) * 30})`)); g.setAttribute('transform', `translate(${x} ${y}) scale(1.35)`); ctx.cap(`Schlüssel ${i + 1}: ${N[i]}. Er passt ein Stück, aber er schließt das Warum nicht ganz auf.`); }, N[i]); });
          return s;
        },
        ui: Task.match({ pairs: [['freier Wille', 'Viel Leid verursachen Menschen selbst. Gott lässt Freiheit zu.'], ['Läuterung', 'Leid kann reifen lassen und das Gute zeigen.'], ['begrenzter Gott', 'Gott ist nicht allmächtig, er leidet mit (Hans Jonas).'], ['Geheimnis', 'Der Mensch kann Gottes Wege nicht durchschauen (Hiob).']],
          ok: 'Gegen alle Antworten bleibt ein Einwand: das Leid durch Erdbeben oder Krankheit kleiner Kinder. Der Atheist folgert: Es gibt keinen solchen Gott. Der Gläubige hält trotzdem am Vertrauen fest.' })
      },
      { id: 'q2b3', pts: 2,
        q: 'Thomas von Aquin argumentierte: Alles, was geschieht, hat eine Ursache. Die Kette der Ursachen kann nicht unendlich sein. Also muss es eine erste Ursache geben, und die nennen alle Gott. Was ist von diesem Gottesbeweis zu halten?',
        how: 'Stoß die Kette an.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine lange Reihe Dominosteine fällt nacheinander um; ganz am Anfang leuchtet ein Fragezeichen');
          const D = []; for (let i = 0; i < 14; i++) { const r = sv('rect', { x: -4, y: -40, width: 8, height: 40, rx: 1, fill: '#eef2fb', transform: `translate(${80 + i * 22} 120)` }); s.append(r); D.push(r); }
          s.append(sv('rect', { x: 0, y: 120, width: 420, height: 30, fill: '#2a2a3a' })); tx(s, 40, 90, '?', 'y big');
          sbtn(ctx, 'Anstoßen', b => { b.disabled = true; play(ctx, 2, k => D.forEach((r, i) => { const a = clamp(k * 16 - i, 0, 1) * 70; r.setAttribute('transform', `translate(${80 + i * 22} 120) rotate(${a.toFixed(0)})`); }), () => ctx.cap('Wer hat den ersten Stein angestoßen?')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er macht eine erste Ursache plausibel, beweist aber nicht Gottes Dasein.', ok: 1 }, { t: 'Er beweist endgültig, dass es den Gott der Religionen geben muss.', fb: 'Kritiker fragen: Warum darf gerade Gott keine Ursache haben? Und ist die erste Ursache ein Du, das man lieben kann?' }, { t: 'Er ist völlig sinnlos, weil niemand nach Ursachen fragen muss.', fb: 'Die Frage, warum überhaupt etwas ist, beschäftigt Denker bis heute.' }],
          ok: 'Das ist der kosmologische Gottesbeweis. Für Kant ist Gott keine Sache des Wissens, sondern des vernünftigen Glaubens und der Hoffnung.' })
      },
      { id: 'q2b4', pts: 2,
        q: 'Kann man überhaupt etwas endgültig begründen? Der Philosoph Hans Albert sagt: Wer jede Behauptung begründen will, landet in einer von drei Sackgassen. Ordne zu.',
        how: 'Zieh dich am eigenen Schopf.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Mann steckt bis zur Brust im Sumpf und zieht sich am eigenen Haarschopf heraus, wie der Baron Münchhausen');
          s.append(sv('rect', { x: 0, y: 120, width: 420, height: 40, fill: '#3a4a2a' }));
          for (let i = 0; i < 4; i++) s.append(sv('path', { d: `M${40 + i * 100} 124q4 -22 8 0M${52 + i * 100} 124q3 -16 6 0`, stroke: '#6a8a4a', 'stroke-width': 2, fill: 'none' }));
          const g = sv('g', {}); s.append(g); figurSeite(g, 210, 150, '#d94a4a', 1.6, 'steht', { hair: '', hairC: '#c8c8c8', pose: { head: -8, wristF: [4, -97], wristB: [0, -96] } });
          s.append(sv('ellipse', { cx: 210, cy: 130, rx: 120, ry: 16, fill: '#2a3a1a' }), sv('rect', { x: 90, y: 130, width: 240, height: 30, fill: '#2a3a1a' }));
          const set = k => g.setAttribute('transform', `translate(0 ${(44 - 62 * k).toFixed(1)})`); set(0);
          sbtn(ctx, 'Ziehen', b => { b.disabled = true; play(ctx, 1.4, set, () => ctx.cap('Unmöglich, und doch erzählt man es gern. Daher der Name: Münchhausen-Trilemma.')); });
          return s;
        },
        ui: Task.match({ pairs: [['unendlicher Regress', 'Jede Begründung braucht eine neue Begründung, ohne Ende.'], ['Zirkel', 'Man begründet etwas mit dem, was erst bewiesen werden soll.'], ['Abbruch', 'Man hört an einem Punkt auf und erklärt ihn für unbezweifelbar.']],
          ok: 'Hans Albert (1968) folgert: Auch Religionen und Philosophien brechen irgendwo ab. Wer das weiß, bleibt offen für Kritik und zwingt niemandem seine letzte Gewissheit auf.' })
      }
    ]
  },
  {
    block: 1, title: 'Kritik und Respekt', sub: 'E10 2',
    steps: [
      { id: 'q2c1e', pts: 1, ein: 1,
        q: 'Zwei Freunde streiten: Der eine glaubt an Gott, der andere nicht. Wie streiten sie fair?',
        how: 'Lass beide ihre Gründe nennen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Sprechblasen mit Gründen wechseln sich ab');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          const A = zettel(s, 10, 14, 245, 46, ['„Die Welt ist so geordnet,', 'da steckt ein Schöpfer dahinter.“'], { cls: 'sm', stroke: '#5aa2ff' });
          const B = zettel(s, 165, 96, 245, 46, ['„Ordnung kann auch von selbst', 'entstehen, durch Naturgesetze.“'], { cls: 'sm', stroke: '#ff8a4c' }); B.setAttribute('opacity', 0);
          sbtn(ctx, 'Antworten', () => { B.setAttribute('opacity', 1); ctx.cap('Gründe gegen Gründe, ohne Spott.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie bringen Gründe vor und hören einander zu.', ok: 1 }, { t: 'Wer lauter und länger redet, hat am Ende recht.', fb: 'Lautstärke ist kein Grund. Was steht in den Sprechblasen?' }, { t: 'Über Religion darf man gar nicht streiten.', fb: 'Man darf. Es kommt darauf an, wie.' }],
          ok: 'Man darf eine Überzeugung scharf kritisieren und trotzdem den Menschen achten. Darum geht es in dieser Station: Religionskritik und Respekt.' })
      },
      { id: 'q2c1', pts: 2,
        q: 'Ludwig Feuerbach (1841) sagte: Nicht Gott hat den Menschen nach seinem Bild geschaffen, sondern der Mensch Gott nach seinem Bild. Was meint er?',
        how: 'Schau in den Spiegel.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Mensch steht vor einem großen Spiegel; im Spiegel erscheint ein riesiges, leuchtendes Bild seiner selbst');
          s.append(sv('rect', { x: 230, y: 14, width: 150, height: 146, rx: 70, fill: '#1b1070', stroke: '#c8a060', 'stroke-width': 4 }));
          const gross = sv('g', { opacity: 0.15 }); gross.append(sv('circle', { cx: 305, cy: 86, r: 56, fill: glowDef(s, '#fff4c8', gid('sp')) })); s.append(gross); const ich = { hair: 'zopf', hairC: '#7a4a24', skin: '#e8b994', pants: '#33405e', shoe: '#e8e8f0', pose: { head: -6, ankleF: 2, ankleB: 1, sp: [-2, -3, 5] } };
          figurSeite(gross, 300, 150, '#ffc52e', 2.3, 'steht', Object.assign({ links: 1 }, ich));
          figurSeite(s, 124, 152, '#ffc52e', 1.5, 'steht', ich);
          sbtn(ctx, 'Hineinschauen', b => { b.disabled = true; gross.setAttribute('opacity', 1); ctx.cap('Güte, Macht, Weisheit: unsere besten Eigenschaften, vergrößert und nach außen gestellt.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Mensch stellt sich seine Wünsche und Ideale als Gott vor.', ok: 1 }, { t: 'Gott sieht aus wie ein Mensch, weil er uns nach sich geformt hat.', fb: 'Feuerbach behauptet das Gegenteil: Der Mensch hat Gott erfunden.' }, { t: 'Spiegel sind heilig, weil man in ihnen Gott erkennt.', fb: 'Der Spiegel ist nur ein Bild für die Projektion.' }],
          ok: 'Gläubige halten entgegen: Dass ein Wunsch besteht, beweist nicht, dass sein Ziel nicht existiert. Durst beweist ja auch nicht, dass es kein Wasser gibt.' })
      },
      { id: 'q2c2', pts: 2,
        q: 'Nach Feuerbach kritisierten weitere Denker die Religion scharf. Wer sagte was?',
        how: 'Tippe auf die Bücher.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei dicke Bücher auf einem Regal, jedes mit einem Zeichen');
          s.append(sv('rect', { x: 60, y: 120, width: 300, height: 8, fill: '#8a5a2c' }));
          [['Feuerbach', '#5a7ab8'], ['Marx', '#d94a4a'], ['Nietzsche', '#5a5a6a']].forEach(([n, c], i) => { const x = 90 + i * 90, g = sv('g', {}); g.append(sv('rect', { x, y: 30, width: 60, height: 90, rx: 3, fill: c }), sv('path', { d: `M${x + 8} 44h44M${x + 8} 104h44`, stroke: '#e0b44a', 'stroke-width': 2 })); tx(g, x + 30, 80, n, 'sm'); s.append(g); });
          ['Ludwig Feuerbach (1804–1872), deutscher Philosoph.', 'Karl Marx (1818–1883), Philosoph und Ökonom.', 'Friedrich Nietzsche (1844–1900), Philosoph und Dichter.'].forEach((t, i) => tapZone(s, 84 + i * 90, 26, 72, 98, () => ctx.cap(t + ' Alle drei lebten im 19. Jahrhundert, als Wissenschaft und Industrie die Welt veränderten.'), t.split(' (')[0]));
          return s;
        },
        ui: Task.match({ pairs: [['Ludwig Feuerbach', 'Gott ist die Projektion menschlicher Wünsche.'], ['Karl Marx', 'Religion ist das „Opium des Volkes“: Sie tröstet über Elend, statt es zu beseitigen.'], ['Friedrich Nietzsche', '„Gott ist tot“: Der Mensch muss selbst Werte schaffen.']],
          ok: 'Religionskritik muss man ernst nehmen, man kann sie aber auch prüfen. Zum Beispiel: Haben nicht gerade Gläubige oft gegen Elend gekämpft, etwa Martin Luther King?' })
      },
      { id: 'q2c3', pts: 2,
        q: 'Theist, Atheist oder Agnostiker? Ordne die Aussagen zu, und respektiert jede Haltung.',
        how: 'Hör den drei Stimmen zu.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Drei Menschen auf einer Bank im Gespräch, jeder mit einer anderen Haltung');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#2a2a3a' }), sv('path', { d: 'M86 127.5H256M92 127.5V140M250 127.5V140', stroke: '#6b4422', 'stroke-width': 5 }));
          figurSeite(s, 126, 140, '#ffc52e', 1.45, 'bank', { pose: { head: 4 } }); figurSeite(s, 216, 140, '#a58bff', 1.45, 'bank', { links: 1, hair: 'zopf' }); figurSeite(s, 326, 142, '#5aa2ff', 1.45, 'steht', { links: 1, pose: { head: 4 } });
          const B = [blase(s, 20, 34, 'Gott gibt es.', '#5a4a2a'), blase(s, 400, 60, 'Wir können es nicht wissen.', '#2a3a6a', true), blase(s, 140, 86, 'Gott gibt es nicht.', '#4a2a5a')]; B.forEach(b => b.setAttribute('opacity', 0));
          let n = 0; sbtn(ctx, 'Zuhören', b => { B[n++].setAttribute('opacity', 1); if (n === 3) { b.disabled = true; ctx.cap('Art. 4 GG schützt alle drei Haltungen.'); } });
          return s;
        },
        ui: Task.classify({ cats: ['Theismus', 'Atheismus', 'Agnostizismus'],
          items: [{ t: 'Ich glaube an einen Gott, der die Welt geschaffen hat.', a: 0 }, { t: 'Ich bete, weil Gott mich hört.', a: 0 }, { t: 'Es gibt keinen Gott, die Welt erklärt sich selbst.', a: 1 }, { t: 'Religion ist eine menschliche Erfindung.', a: 1 }, { t: 'Ob es Gott gibt, kann niemand wissen.', a: 2 }, { t: 'Ich lasse die Frage offen, weil Beweise fehlen.', a: 2 }],
          ok: 'In Deutschland gehört inzwischen fast die Hälfte der Menschen keiner Religionsgemeinschaft an. Respekt heißt: über Überzeugungen streiten, aber Menschen nicht abwerten.' })
      },
      { id: 'q2c4', pts: 2,
        q: 'Extremismus gibt es in allen Weltreligionen. Woran erkennt man ihn, im Unterschied zu einem festen Glauben?',
        how: 'Zieh die Grenze.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Links eine große, friedliche Menge von Gläubigen verschiedener Religionen, rechts eine kleine Gruppe hinter einer roten Linie');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#2a2a3a' }));
          s.append(sv('path', { d: 'M126 133H200M130 133V140M196 133V140', stroke: '#6b4422', 'stroke-width': 4 }));
          figur(s, 24, 143, FARB[0], 1.3); figurSeite(s, 60, 136, FARB[1], 1.2, 'steht', { pose: { head: 6 } }); figurSeite(s, 104, 145, FARB[2], 1.32, 'steht', { links: 1, hair: 'zopf' });
          figurSeite(s, 136, 141, FARB[3], 1.28, 'bank', { pose: { hip: [0, -22] } }); figurSeite(s, 190, 141, FARB[4], 1.28, 'bank', { links: 1, pose: { hip: [0, -22] } }); figur(s, 218, 135, FARB[5], 1.2); figurSeite(s, 248, 146, FARB[1], 1.32, 'geht', { links: 1 });
          const lin = sv('path', { d: 'M282 40V150', stroke: '#d94a4a', 'stroke-width': 3, 'stroke-dasharray': '6 5', opacity: 0 }); s.append(lin);
          [[318, 143, 1.3], [356, 136, 1.2], [398, 145, 1.32]].forEach(([x, y, k], i) => figurSeite(s, x, y, '#3a3a4a', k, 'steht', { links: i !== 1, pants: '#2a2a2a' }));
          sbtn(ctx, 'Grenze ziehen', b => { b.disabled = true; lin.setAttribute('opacity', 1); ctx.cap('Nicht der Glaube macht zum Extremisten, sondern Hass und Gewalt gegen andere.'); });
          return s;
        },
        ui: Task.classify({ cats: ['fester Glaube', 'Extremismus'],
          items: [{ t: 'regelmäßig beten und fasten', a: 0 }, { t: 'überzeugt sein, die Wahrheit gefunden zu haben', a: 0 }, { t: 'für den eigenen Glauben werben', a: 0 }, { t: 'Andersgläubige als Feinde abwerten', a: 1 }, { t: 'Gewalt im Namen Gottes rechtfertigen', a: 1 }, { t: 'die eigenen religiösen Gesetze über das Grundgesetz stellen', a: 1 }],
          ok: 'Beispiele gibt es überall: militante Hindu-Nationalisten in Indien, buddhistische Mönche, die in Myanmar gegen Muslime hetzten, jüdische und christliche Attentäter. Am meisten Todesopfer fordert seit Jahren islamistischer Terror: Die vier tödlichsten Terrorgruppen 2025 waren islamistisch (Global Terrorism Index 2026). Die meisten Opfer sind selbst Muslime.' })
      }
    ]
  }
);