'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 1, title: 'Wie Konflikte entstehen', sub: 'E7 2',
    steps: [
      { id: 'n2a1e', pts: 1, ein: 1,
        q: 'Mia und Tom streiten, wer heute abspült. Tom sagt: „Immer bleibt alles an mir hängen!“ Worum geht es wirklich?',
        how: 'Senk den Wasserspiegel.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Eisberg: oben ragt ein kleiner Teil aus dem Wasser, unter Wasser ist der viel größere Teil');
          const berg = sv('path', { d: 'M140 66L186 30L240 34L282 70L305 120L280 190H140L112 120Z', fill: '#dff0ff', stroke: '#9fc4ff', 'stroke-width': 2 }); s.append(berg);
          tx(s, 212, 58, 'Wer spült ab?', 'ink sm');
          const unten = tx(s, 210, 140, 'Ich fühle mich ausgenutzt.', 'ink sm'); const unten2 = tx(s, 210, 160, 'Du siehst nicht, was ich tue.', 'ink sm');
          const wasser = sv('rect', { x: 0, y: 70, width: 420, height: 130, fill: '#1f4f9a', opacity: 0.92 }); s.append(wasser);
          const set = v => { wasser.setAttribute('y', (70 + 13 * v).toFixed(0)); ctx.cap(v === 10 ? 'Oben die Sachebene, unten die Beziehungsebene.' : ''); };
          slider(ctx, { label: 'Wasserspiegel', min: 0, max: 10, step: 1, value: 0, fmt: v => v ? 'gesenkt' : 'normal', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Um die Beziehung: Tom fühlt sich nicht gesehen.', ok: 1 }, { t: 'Nur um den Abwasch. Ein Plan an der Wand löst alles.', fb: 'Ein Plan hilft bei der Sache. Aber Toms Satz zeigt ein tieferes Gefühl.' }, { t: 'Um gar nichts, Tom übertreibt.', fb: 'Wer Gefühle als Übertreibung abtut, heizt den Streit an.' }],
          ok: 'Jede Nachricht hat eine Sachebene (worum geht es?) und eine Beziehungsebene (wie stehen wir zueinander?). Viele Konflikte liegen unter Wasser.' })
      },
      { id: 'n2a1', pts: 2,
        q: 'Die griechische Sage erzählt: Die Göttin des Streits wirft einen goldenen Apfel mit der Aufschrift „Der Schönsten“ unter die Gäste. Drei Göttinnen wollen ihn. Was ist die tiefere Ursache des Streits?',
        how: 'Lass den Apfel rollen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein goldener Apfel rollt über eine Tafel zu drei Figuren, die sich gegenseitig anfunkeln');
          s.append(sv('rect', { x: 30, y: 120, width: 360, height: 12, fill: '#8a5a2c' }));
          const F3 = [figurSeite(s, 116, 118, '#ff6f9f', 1.4, 'steht', { hair: 'zopf', hairC: '#2b1d14', antik: { rock: '#d85a8a', kranz: '#7aa84a' } }), figur(s, 212, 116, '#a58bff', 1.4, { hair: 'lang', hairC: '#b5762f', antik: { rock: '#eef2fb', lang: 1, krone: '#e0b44a', hair: 'lang', hairC: '#b5762f' } }), figurSeite(s, 300, 119, '#5aa2ff', 1.4, 'steht', { links: 1, hair: 'zopf', hairC: '#7a3b1e', antik: { rock: '#5a7ab8', helm: 1 } })];
          const blitz = sv('path', { d: 'M150 70l10 -10 4 8 10 -10M240 70l10 -10 4 8 10 -10', stroke: '#ffc52e', 'stroke-width': 2.5, fill: 'none', opacity: 0 }); s.append(blitz);
          const ap = sv('g', {}); ap.append(sv('circle', { r: 10, fill: '#e0b44a' }), sv('path', { d: 'M0 -10q2 -6 6 -7', stroke: '#6b4422', 'stroke-width': 2, fill: 'none' })); s.append(ap);
          const set = k => ap.setAttribute('transform', `translate(${lerp(30, 165, k).toFixed(1)} 108) rotate(${(k * 540).toFixed(0)})`); set(0);
          sbtn(ctx, 'Apfel werfen', b => { b.disabled = true; play(ctx, 1.4, set, () => { blitz.setAttribute('opacity', 1); ctx.cap('Der Streit endet im Trojanischen Krieg.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es geht um Anerkennung, nicht um den Apfel.', ok: 1 }, { t: 'Der Apfel ist aus Gold und sehr wertvoll.', fb: 'Göttinnen fehlt es nicht an Gold. Es geht um etwas anderes.' }, { t: 'Die drei haben Hunger.', fb: 'Lies die Aufschrift auf dem Apfel.' }],
          ok: 'Oft ist der Anlass klein, und das Motiv dahinter groß: Anerkennung, Neid, das Gefühl, zu kurz zu kommen.' })
      },
      { id: 'n2a2', pts: 2,
        q: 'Konflikte haben verschiedene Ursachen. Ordne zu.',
        how: 'Tippe auf die Streitenden.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Figuren, zwischen ihnen ein Blitz');
          figurSeite(s, 128, 140, '#ff8a4c', 1.8, 'steht', { pose: { sp: [2, 0, 9], neck: 4 } }); figurSeite(s, 292, 141, '#5aa2ff', 1.8, 'steht', { links: 1, pose: { sp: [3, 1, 8] } });
          const bl = sv('path', { d: 'M200 50l20 0-12 24 16 0-26 40 6 -30-14 0Z', fill: '#ffc52e' }); s.append(bl);
          tap(bl, () => ctx.cap('Erst wer die Ursache kennt, kann den Konflikt lösen.'), 'Blitz');
          return s;
        },
        ui: Task.match({
          pairs: [['Beide wollen das letzte Stück Kuchen.', 'Interessen'], ['Der eine hat ein Foul gesehen, der andere nicht.', 'Wahrnehmung'], ['„Der ist doch aus der B-Klasse.“', 'Vorurteil'], ['„Ich dachte, du holst mich ab!“', 'Erwartung']],
          ok: 'Dazu kommen Missverständnisse: Gesagt ist nicht gehört, gehört ist nicht verstanden.' })
      },
      { id: 'n2a3', pts: 2,
        q: 'Im Märchen fragt die Königin ihren Spiegel jeden Tag, wer die Schönste im Land sei. Als er Schneewittchen nennt, will sie das Mädchen beseitigen. Welches Gefühl treibt sie an?',
        how: 'Frag den Spiegel.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein ovaler Spiegel mit goldenem Rahmen, in dem ein Name aufleuchtet');
          s.append(sv('ellipse', { cx: 210, cy: 90, rx: 60, ry: 80, fill: '#9fc4ff', stroke: '#e0b44a', 'stroke-width': 8 }));
          const t = tx(s, 210, 96, '', 'ink');
          let n = 0; const A = ['Ihr, Frau Königin.', 'Ihr, Frau Königin.', 'Schneewittchen!'];
          sbtn(ctx, 'Spieglein, Spieglein …', () => { t.textContent = A[Math.min(n, 2)]; n++; if (n >= 3) ctx.cap('Ab jetzt findet die Königin keine Ruhe mehr.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Neid auf ihre Schönheit.', ok: 1 }, { t: 'Sorge um Schneewittchen.', fb: 'Sie will ihr schaden, nicht helfen.' }, { t: 'Langeweile im Schloss.', fb: 'Langeweile kann Streit auslösen. Hier ist es etwas Stärkeres.' }],
          ok: 'Neid richtet sich gegen andere, schadet aber am meisten dem, der neidisch ist. Im Märchen endet die Königin im eigenen Unglück.' })
      },
      { id: 'n2a4', pts: 2,
        q: 'Kann ein Konflikt auch etwas Gutes haben?',
        how: 'Lass das Gewitter durchziehen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein schwüler Himmel; ein Gewitter zieht durch; danach ist die Luft klar und die Sonne scheint');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#8a7a5a' }); s.append(sk, sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#4f8f3f' }));
          const wolke = sv('g', {}); [[0, 0, 40], [40, 6, 30], [-40, 8, 30]].forEach(([x, y, r]) => wolke.append(sv('circle', { cx: x, cy: y, r, fill: '#3a3a4a' }))); wolke.append(sv('path', { d: 'M0 30l-10 24h12l-8 22', stroke: '#ffc52e', 'stroke-width': 4, fill: 'none' })); s.append(wolke);
          const sonne = sv('circle', { cx: 340, cy: 40, r: 22, fill: '#ffd75e', opacity: 0 }); s.append(sonne);
          const set = v => { wolke.setAttribute('transform', `translate(${(-80 + 58 * v).toFixed(0)} 50)`); sk.setAttribute('fill', v < 3 ? '#8a7a5a' : v < 8 ? '#3a4050' : '#7ab8ff'); sonne.setAttribute('opacity', v >= 8 ? 1 : 0); ctx.cap(v >= 8 ? 'Danach ist die Luft klarer als vorher.' : v < 3 ? 'Drückend und schwül.' : ''); };
          slider(ctx, { label: 'Gewitter', min: 0, max: 10, step: 1, value: 0, fmt: v => v < 3 ? 'schwül' : v < 8 ? 'Gewitter' : 'klar', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ja: Fair ausgetragen klärt er die Beziehung.', ok: 1 }, { t: 'Nein, Konflikte muss man immer vermeiden.', fb: 'Vermiedene Konflikte schwelen oft weiter, wie schwüle Luft vor dem Gewitter.' }, { t: 'Ja, weil einer am Ende gewinnt.', fb: 'Gut ist ein Konflikt gerade dann, wenn beide etwas davon haben.' }],
          ok: 'Konflikte gehören zum Menschsein. Wichtig ist, sie offen und fair auszutragen.' })
      }
    ]
  },
  {
    block: 1, title: 'Scheinlösungen', sub: 'E7 2',
    steps: [
      { id: 'n2b1e', pts: 1, ein: 1,
        q: 'Ein Rohr tropft. Jemand stellt einen Eimer darunter und sagt: „Erledigt.“ Ist das Problem gelöst?',
        how: 'Stell den Eimer hin und warte.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein tropfendes Rohr über einem Eimer, der sich langsam füllt und überläuft');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#1b2a52' }), sv('path', { d: 'M0 30H220V50', fill: 'none', stroke: '#9aa6c4', 'stroke-width': 14 }));
          const tr = sv('circle', { cx: 220, cy: 62, r: 4, fill: '#9fc4ff' }); s.append(tr);
          const eim = sv('g', { opacity: 0 }); const w = sv('rect', { x: 192, y: 138, width: 56, height: 0, fill: '#5aa2ff' }); eim.append(w, sv('path', { d: 'M188 96L194 140H246L252 96', fill: 'none', stroke: '#eef2fb', 'stroke-width': 3 })); s.append(eim);
          const pf = sv('ellipse', { cx: 220, cy: 146, rx: 0, ry: 5, fill: '#5aa2ff' }); s.append(pf);
          let da = false, t = 0, h = 0;
          ctx.add({ tick(dt) { t += dt; const y = 62 + ((t * 1.4) % 1) * (da ? 40 : 78); tr.setAttribute('cy', y.toFixed(1)); if (da) { h = Math.min(46, h + dt * 7); w.setAttribute('y', (140 - h).toFixed(1)); w.setAttribute('height', h.toFixed(1)); if (h >= 46) { pf.setAttribute('rx', Math.min(120, +pf.getAttribute('rx') + dt * 20).toFixed(1)); ctx.cap('Der Eimer läuft über. Das Rohr tropft immer noch.'); } } } });
          sbtn(ctx, 'Eimer hinstellen', b => { da = true; eim.setAttribute('opacity', 1); b.disabled = true; ctx.cap('Für den Moment sieht alles trocken aus …'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, der Eimer verdeckt das Problem nur.', ok: 1 }, { t: 'Ja, denn so bleibt der Boden ja trocken.', fb: 'Warte etwas: Wie lange bleibt er trocken?' }, { t: 'Ja, Eimer lösen jedes Problem.', fb: 'Schau, was nach einer Weile passiert.' }],
          ok: 'So etwas nennt man eine Scheinlösung: Sie sieht aus wie eine Lösung, aber die Ursache bleibt. Das gibt es auch bei Streit.' })
      },
      { id: 'n2b1', pts: 2,
        q: 'Echte Lösung oder Scheinlösung?',
        how: 'Kehr den Streit unter den Teppich.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Teppich, unter dem sich immer mehr Schmutz sammelt, bis eine Beule entsteht');
          s.append(sv('rect', { x: 0, y: 130, width: 420, height: 30, fill: '#5a4030' }));
          const tep = sv('path', { fill: '#8a3a4a', stroke: '#5a2030', 'stroke-width': 2 }); s.append(tep);
          let n = 0; const set = () => tep.setAttribute('d', `M80 130Q210 ${130 - 12 * n} 340 130Z`); set();
          sbtn(ctx, 'Drunterkehren', () => { if (n < 6) n++; set(); ctx.cap(n >= 6 ? 'Irgendwann stolpert jemand darüber.' : 'Aus den Augen …'); });
          return s;
        },
        ui: Task.classify({ cats: ['echte Lösung', 'Scheinlösung'],
          items: [{ t: 'einen Kompromiss aushandeln', a: 0 }, { t: 'eine Vereinbarung für die Zukunft treffen', a: 0 }, { t: 'offen sagen, was einen stört', a: 0 }, { t: 'zuschlagen', a: 1 }, { t: 'so tun, als wäre nichts', a: 1 }, { t: 'nachgeben, obwohl man es ganz anders sieht', a: 1 }],
          ok: 'Scheinlösungen beenden den Streit nur nach außen. Gewalt, Leugnen und falsches Nachgeben lassen das Problem weiterwachsen.' })
      },
      { id: 'n2b2', pts: 2,
        q: 'Nibelungensage: Vor dem Dom in Worms streiten die Königinnen Brunhild und Kriemhild, wer zuerst hineingehen darf. Kriemhild verrät dabei ein Geheimnis, das Brunhild tief demütigt. Worum geht es wirklich?',
        how: 'Lass beide vor das Portal treten.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Kirchenportal; zwei gekrönte Figuren stehen davor und blockieren sich gegenseitig');
          s.append(sv('rect', { x: 140, y: 20, width: 140, height: 150, fill: '#8a7a6a' }), sv('path', { d: 'M180 170V90A30 30 0 0 1 240 90V170Z', fill: '#3a2a20' }), sv('rect', { x: 0, y: 170, width: 420, height: 20, fill: '#6a6a7a' }));
          const A = figurSeite(s, 0, 0, '#d94a4a', 1.5, 'geht', { hair: 'zopf', hairC: '#c99a52', antik: { rock: '#a8323a', umhang: '#5a1a2a', krone: '#e0b44a' } }), B = figurSeite(s, 0, 0, '#5aa2ff', 1.5, 'geht', { links: 1, hair: 'zopf', hairC: '#2b1d14', antik: { rock: '#3a5a9a', umhang: '#1a2a4a', krone: '#e0b44a' } });
          const set = k => { A.setAttribute('transform', `translate(${lerp(40, 190, k).toFixed(1)} 170) scale(1.5)`); B.setAttribute('transform', `translate(${lerp(380, 230, k).toFixed(1)} 170) scale(1.5)`); }; set(0);
          sbtn(ctx, 'Vor das Portal', b => { b.disabled = true; play(ctx, 1.2, set, () => ctx.cap('Keine gibt nach. Am Ende kostet der Streit Siegfried das Leben.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Um Rang und Ehre, nicht um die Reihenfolge.', ok: 1 }, { t: 'Um die Uhrzeit des Gottesdienstes.', fb: 'Es geht nicht um die Zeit, sondern darum, wer mehr gilt.' }, { t: 'Um die Frage, wer schneller laufen kann.', fb: 'Hier geht es nicht um Sport, sondern um Ansehen.' }],
          ok: 'Wer im Streit Geheimnisse ausplaudert oder den anderen bloßstellt, macht aus einer Sachfrage eine Kränkung. Die lässt sich kaum mehr heilen.' })
      },
      { id: 'n2b3', pts: 2,
        q: 'Lena gibt im Streit nach, sagt „Ist schon okay“, ist aber noch tagelang sauer. Was wäre besser?',
        how: 'Schau hinter die Fassade.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein lächelndes Gesicht als Maske; dahinter ein trauriges Gesicht');
          const hinten = gesicht(s, 210, 80, -1, '#9fc4ff', 40);
          const maske = sv('g', {}); maske.append(sv('circle', { cx: 210, cy: 80, r: 44, fill: '#ffc52e', stroke: '#0d1630', 'stroke-width': 1.5 }), sv('path', { d: 'M190 74h8M222 74h8', stroke: '#0d1630', 'stroke-width': 3 }), sv('path', { d: 'M192 96q18 14 36 0', stroke: '#0d1630', 'stroke-width': 3, fill: 'none' })); s.append(maske);
          sbtn(ctx, 'Maske abnehmen', b => { b.disabled = true; play(ctx, 0.8, k => maske.setAttribute('transform', `translate(${(160 * k).toFixed(0)} ${(-20 * k).toFixed(0)}) rotate(${(30 * k).toFixed(0)} 210 80)`), () => ctx.cap('„Ist schon okay“ war es nicht.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ruhig und ehrlich sagen, was sie stört.', ok: 1 }, { t: 'Weiter schweigen, irgendwann vergeht es.', fb: 'Oft wächst der Ärger dabei, bis er an anderer Stelle explodiert.' }, { t: 'Beim nächsten Mal heimlich zurückzahlen.', fb: 'So wird aus einem Konflikt ein neuer.' }],
          ok: 'Unaufrichtiges Nachgeben ist eine Scheinlösung. Konflikte offen ansprechen braucht Mut, lohnt sich aber.' })
      }
    ]
  },
  {
    block: 1, title: 'Wut im Griff', sub: 'E7 2',
    steps: [
      { id: 'n2c1e', pts: 1, ein: 1,
        q: 'Wut steigt oft schnell. An welchem Punkt solltest du spätestens die Notbremse ziehen?',
        how: 'Heize das Wutthermometer an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Thermometer mit Stufen von ruhig bis explosiv; die Farbe steigt');
          s.append(sv('rect', { x: 120, y: 20, width: 30, height: 150, rx: 15, fill: '#1b1070', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('circle', { cx: 135, cy: 176, r: 18, fill: '#d94a4a' }));
          const sp = sv('rect', { x: 126, width: 18, rx: 9, fill: '#d94a4a' }); s.append(sp);
          const ST = ['ruhig', 'genervt', 'gereizt', 'wütend', 'kurz vorm Explodieren'];
          ST.forEach((t, i) => tx(s, 170, 160 - i * 32, t, 'sm', 'start'));
          const stopp = sv('g', { opacity: 0 }); stopp.append(sv('path', { d: starPath(360, 90, 30, 30, 8, Math.PI / 8), fill: '#d94a4a' })); tx(stopp, 360, 96, 'STOPP', 'sm'); s.append(stopp);
          const set = v => { const h = 20 + v * 32; sp.setAttribute('y', (170 - h).toFixed(0)); sp.setAttribute('height', h); stopp.setAttribute('opacity', v === 2 ? 1 : 0); ctx.cap(v === 2 ? 'Jetzt ist noch Zeit zum Gegensteuern.' : v === 4 ? 'Jetzt denkt man nicht mehr klar.' : ''); };
          slider(ctx, { label: 'Wut', min: 0, max: 4, step: 1, value: 0, fmt: v => ST[v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Schon bei „gereizt“, solange man noch klar denkt.', ok: 1 }, { t: 'Erst kurz vor dem Explodieren, vorher ist es unnötig.', fb: 'Dann ist es meist zu spät: Wut schaltet das klare Denken ab.' }, { t: 'Gar nicht, Wut muss raus.', fb: 'Gefühle dürfen sein. Aber was man in Wut tut, bereut man oft.' }],
          ok: 'Wer seine Warnzeichen kennt (heißer Kopf, Herzklopfen, Fäuste), kann früh reagieren.' })
      },
      { id: 'n2c1', pts: 2,
        q: 'In der Sage um Troja nimmt der Heerführer Agamemnon dem Helden Achilles seinen Ehrenpreis weg. Achilles zieht sich voller Zorn zurück und kämpft nicht mehr. Dann fällt sein bester Freund Patroklos. Was zeigt die Geschichte?',
        how: 'Lass den Zorn wachsen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Zelt am Strand; davor eine Figur mit einer roten Wolke darüber; in der Ferne das Kampfgeschehen');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 40, fill: '#c8a87a' }), sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#2f66c4' }));
          const wolke = sv('circle', { cx: 160, cy: 80, r: 0, fill: '#d94a4a', opacity: 0.6 }); s.append(wolke); /* Zorneswolke liegt hinter Zelt und Figur */
          s.append(sv('path', { d: 'M40 140L90 70L140 140Z', fill: '#efe2c0', stroke: '#b89a5a', 'stroke-width': 2 }));
          figurSeite(s, 160, 142, '#e0b44a', 1.65, 'sitzt', { bau: 'mann', hairC: '#c99a52', antik: { rock: '#c8a060', umhang: '#8a2a2a' }, pose: { sp: [-2, 2, 14], neck: 12, head: 10 } });
          const fern = sv('g', {}); s.append(fern); [[282, 140, 0], [301, 137, 1], [322, 141, 2], [340, 136, 0], [362, 140, 2], [386, 138, 1]].forEach(([x, y, a], i) => a ? figurSeite(fern, x, y, i % 2 ? '#5aa2ff' : '#9aa6c4', 0.7, 'geht', { links: a === 1, bau: 'mann', antik: { rock: i % 2 ? '#3a5a9a' : '#8a7a6a', helm: 1 } }) : figur(fern, x, y, i % 2 ? '#5aa2ff' : '#9aa6c4', 0.7, { bau: 'mann', antik: { rock: i % 2 ? '#3a5a9a' : '#8a7a6a', helm: 1 } }));
          const set = v => { wolke.setAttribute('r', (6 * v).toFixed(0)); fern.setAttribute('opacity', (1 - v / 14).toFixed(2)); ctx.cap(v === 10 ? 'Zu spät: Der Freund ist tot.' : ''); };
          slider(ctx, { label: 'Zorn', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' von 10', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ungezügelte Wut trifft am Ende oft die Falschen.', ok: 1 }, { t: 'Wer gekränkt wird, hat das Recht, allen zu schaden.', fb: 'Achilles hatte einen Grund, wütend zu sein. Was er daraus machte, kostete seinen Freund das Leben.' }, { t: 'Helden haben keine Gefühle.', fb: 'Achilles ist das Gegenteil: Sein Zorn ist das große Thema der Erzählung.' }],
          ok: 'Die Ilias, eines der ältesten Werke Europas, beginnt mit dem Wort „Zorn“. Ein Thema, das alle Zeiten kennen.' })
      },
      { id: 'n2c2', pts: 2,
        q: 'Was hilft gegen Wut, was heizt sie an?',
        how: 'Lass Dampf ab.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Kessel, der unter Druck steht; ein Ventil lässt Dampf ab');
          s.append(sv('path', { d: 'M150 150Q140 70 210 60Q280 70 270 150Z', fill: '#5b6788', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('rect', { x: 200, y: 44, width: 20, height: 18, fill: '#8f9cc0' }));
          const D = [0, 1, 2].map(i => { const c = sv('circle', { cx: 210, cy: 40, r: 0, fill: '#dde4f0', opacity: 0.7 }); s.append(c); return c; });
          const druck = tx(s, 210, 120, '', 'y big');
          let ab = false, t = 0; ctx.add({ tick(dt) { t += dt; D.forEach((c, i) => { const k = ab && !REDUCED ? (t * 0.7 + i / 3) % 1 : 0; c.setAttribute('cy', (40 - 30 * k).toFixed(1)); c.setAttribute('r', (ab ? 6 + 14 * k : 0).toFixed(1)); }); } });
          druck.textContent = '!!!';
          sbtn(ctx, 'Ventil öffnen', b => { b.disabled = true; ab = true; druck.textContent = ''; ctx.cap('Den Druck loswerden, ohne jemanden zu verbrühen.'); });
          return s;
        },
        ui: Task.classify({ cats: ['hilft', 'heizt an'],
          items: [{ t: 'innerlich sagen: „Ruhig bleiben. Ich entscheide, was ich tue.“', a: 0 }, { t: 'kurz rausgehen und tief durchatmen', a: 0 }, { t: 'Sport oder eine Runde laufen', a: 0 }, { t: 'zurückschreien', a: 1 }, { t: 'sofort eine wütende Nachricht abschicken', a: 1 }, { t: 'sich die Kränkung immer wieder ausmalen', a: 1 }],
          ok: 'Solche Sätze an sich selbst heißen Selbstinstruktionen. Sie schaffen eine kurze Pause zwischen Gefühl und Tat.' })
      },
      { id: 'n2c3', pts: 2,
        q: 'Ein Wutprotokoll hilft, die eigene Wut kennenzulernen. In welcher Reihenfolge füllt man es aus?',
        how: 'Schau dir das Protokoll an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Notizblatt mit fünf Zeilen für Datum, Auslöser, Stärke, Reaktion und bessere Idee');
          zettel(s, 110, 14, 200, 146, ['Wutprotokoll', 'Montag, große Pause', 'Ball weggenommen', 'Stärke: 7 von 10', 'Reaktion: geschubst', 'Nächstes Mal: …']);
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]<br>5. [[4]]',
          chips: [C('w', 'Wann und wo?'), C('a', 'Was hat mich wütend gemacht?'), C('s', 'Wie stark, von 1 bis 10?'), C('r', 'Was habe ich getan?'), C('b', 'Was tue ich nächstes Mal?')], want: ['w', 'a', 's', 'r', 'b'],
          ok: 'Nach ein paar Wochen sieht man Muster: Wann, wo und bei wem es kocht. Wer seine Auslöser kennt, ist ihnen nicht mehr ausgeliefert.' })
      }
    ]
  },
  {
    block: 1, title: 'Konflikte lösen', sub: 'E7 2',
    steps: [
      { id: 'n2d1e', pts: 1, ein: 1,
        q: 'Eine alte Fabel: Zwei Ziegen treffen sich auf einem schmalen Steg über einem Bach. Keine will zurück. Wie geht es gut aus?',
        how: 'Probiere beide Wege.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein schmaler Steg über einen Bach; von beiden Seiten kommt eine Ziege');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 50, fill: '#2f66c4' }), sv('rect', { x: 0, y: 110, width: 80, height: 80, fill: '#4f8f3f' }), sv('rect', { x: 340, y: 110, width: 80, height: 80, fill: '#4f8f3f' }), sv('rect', { x: 80, y: 106, width: 260, height: 8, fill: '#8a5a2c' }));
          const ziege = c => { const g = sv('g', {}); g.append(sv('ellipse', { cx: 0, cy: -14, rx: 18, ry: 10, fill: c }), sv('circle', { cx: 18, cy: -24, r: 7, fill: c }), sv('path', { d: 'M18 -30l4 -8M14 -30l-2 -8', stroke: '#6b4422', 'stroke-width': 2 }), sv('path', { d: 'M-10 -6v8M10 -6v8', stroke: c, 'stroke-width': 3 })); s.append(g); return g; };
          const A = ziege('#eef2fb'), B = ziege('#c8955a');
          const pos = (ax, ay, aw, bx, by, bw) => { A.setAttribute('transform', `translate(${ax} ${ay}) rotate(${aw})`); B.setAttribute('transform', `translate(${bx} ${by}) scale(-1 1) rotate(${bw})`); };
          pos(40, 110, 0, 380, 110, 0);
          sbtn(ctx, 'Stur bleiben', () => play(ctx, 1.6, k => { const a = lerp(40, 196, Math.min(1, k * 1.4)), b = lerp(380, 224, Math.min(1, k * 1.4)), f = Math.max(0, k - 0.72) * 3.5; pos(a, 110 + 60 * f, 50 * f, b, 110 + 60 * f, 50 * f); }, () => ctx.cap('Beide stoßen zusammen und fallen ins Wasser.')));
          sbtn(ctx, 'Eine legt sich hin', () => play(ctx, 2.2, k => { const a = lerp(40, 200, Math.min(1, k * 2)), b = k < 0.5 ? lerp(380, 230, k * 2) : lerp(230, 40, (k - 0.5) * 2), by = k > 0.5 && k < 0.85 ? 96 : 110; pos(a, a >= 200 ? 116 : 110, 0, b, by, 0); }, () => ctx.cap('Die eine legt sich flach, die andere steigt vorsichtig darüber. Beide kommen ans Ziel.')));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine legt sich hin, die andere steigt darüber.', ok: 1 }, { t: 'Die stärkere stößt die andere ins Wasser.', fb: 'Probier „Stur bleiben“: Dabei fallen meist beide.' }, { t: 'Beide warten so lange, bis die andere aufgibt.', fb: 'Dann stehen sie noch heute auf dem Steg.' }],
          ok: 'Ein Kompromiss heißt nicht, dass einer verliert. Beide geben ein wenig und gewinnen das Wichtigste.' })
      },
      { id: 'n2d1', pts: 2,
        q: 'Zwei Geschwister streiten um die letzte Orange. Am Ende stellt sich heraus: Die eine will den Saft, der andere nur die Schale zum Backen. Was lehrt das?',
        how: 'Teile die Orange klug.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Orange wird geteilt: Saft in ein Glas, Schale auf eine Reibe');
          const o = sv('circle', { cx: 210, cy: 80, r: 40, fill: '#ff8a4c', stroke: '#c8602a', 'stroke-width': 3 }); s.append(o);
          const glas = sv('g', { opacity: 0 }); glas.append(sv('path', { d: 'M70 60h40l-6 80h-28Z', fill: 'none', stroke: '#9fc4ff', 'stroke-width': 3 }), sv('path', { d: 'M74 90h32l-4 48h-24Z', fill: '#ffc52e' })); s.append(glas);
          const schale = sv('g', { opacity: 0 }); schale.append(sv('path', { d: 'M310 120q20 -40 40 0', stroke: '#ff8a4c', 'stroke-width': 8, fill: 'none' })); tx(schale, 330, 150, 'für den Kuchen', 'sm'); s.append(schale); tx(s, 90, 160, 'Saft', 'sm');
          sbtn(ctx, 'Klug teilen', b => { b.disabled = true; play(ctx, 0.8, k => o.setAttribute('r', (40 * (1 - k)).toFixed(1)), () => { glas.setAttribute('opacity', 1); schale.setAttribute('opacity', 1); ctx.cap('Beide bekommen alles, was sie wirklich wollten.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Erst fragen, wofür jeder die Orange braucht.', ok: 1 }, { t: 'Man sollte immer genau halbieren, das ist gerecht.', fb: 'Dann hätten beide nur die Hälfte von dem, was sie brauchen.' }, { t: 'Der Ältere bekommt die Orange.', fb: 'Dann hätte der Jüngere keine Schale zum Backen.' }],
          ok: 'Statt „Ich will die Orange!“ (Position) fragen: „Wofür brauchst du sie?“ (Interesse).' })
      },
      { id: 'n2d2', pts: 2,
        q: 'Ein bewährtes Modell zur Konfliktlösung, wie es auch Streitschlichter nutzen. In welcher Reihenfolge?',
        how: 'Tippe auf die drei Personen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein runder Tisch; zwei Streitende und eine Person in der Mitte, die vermittelt');
          figur(s, 212, 96, '#5fd17a', 1.5); s.append(sv('ellipse', { cx: 210, cy: 120, rx: 120, ry: 30, fill: '#8a5a2c' }));
          figurSeite(s, 98, 112, '#ff8a4c', 1.5, 'steht'); figurSeite(s, 324, 110, '#5aa2ff', 1.5, 'steht', { links: 1 });
          let b = blase(s, 150, 30, 'Was ist passiert?', '#2f6a3f');
          const P = [[[62, 40, 72, 76], () => blase(s, 20, 26, 'Mein Handy ist kaputt!', '#6a2a3a'), 'Die eine Seite ist wütend und will gehört werden.', 'linke Person'],
            [[180, 22, 64, 64], () => blase(s, 150, 30, 'Was ist passiert?', '#2f6a3f'), 'Die Person in der Mitte vermittelt und ergreift keine Partei.', 'Person in der Mitte'],
            [[288, 38, 72, 76], () => blase(s, 400, 26, 'Das war keine Absicht!', '#2a4a8a', true), 'Die andere Seite fühlt sich ungerecht beschuldigt.', 'rechte Person']];
          const R = P.map(([[x, y, w, h], neu, t, n]) => { const r = sv('rect', { x, y, width: w, height: h, fill: 'transparent' }); s.append(r); return tap(r, () => { b.remove(); b = neu(); R.forEach(q => s.append(q)); ctx.cap(t); }, n); });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]<br>5. [[4]]',
          chips: [C('r', 'Ruhe herstellen, Regeln klären'), C('s', 'jeder schildert seine Sicht'), C('i', 'Gefühle und Interessen klären'), C('l', 'gemeinsam Lösungen sammeln'), C('v', 'Vereinbarung festhalten')], want: ['r', 's', 'i', 'l', 'v'],
          ok: 'Eine schriftliche Vereinbarung macht verbindlich, worauf man sich geeinigt hat. Nach einer Woche schaut man, ob sie hält.' })
      },
      { id: 'n2d3', pts: 2,
        q: 'Jonas hat ein Referat gehalten. Welches Feedback ist wertschätzend, welches abwertend?',
        how: 'Tippe auf die Rückmeldungen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Figur vor einer Tafel; darunter Sprechblasen aus der Klasse');
          s.append(sv('rect', { x: 140, y: 14, width: 140, height: 70, fill: '#2f4a3a', stroke: '#8a5a2c', 'stroke-width': 4 })); figur(s, 210, 110, '#ffc52e', 1.3);
          const B = [blase(s, 20, 140, 'Klar gegliedert!', '#2f6a3f'), blase(s, 400, 140, 'Langweilig.', '#6a2a3a', true)];
          B.forEach((b, i) => tap(b, () => ctx.cap(i ? 'Sagt nichts darüber, was besser ginge. Und kränkt.' : 'Konkret und freundlich.'), i ? 'abwertend' : 'wertschätzend'));
          return s;
        },
        ui: Task.classify({ cats: ['wertschätzend', 'abwertend'],
          items: [{ t: '„Deine Bilder haben mir geholfen, das zu verstehen.“', a: 0 }, { t: '„Am Ende warst du etwas schnell. Vielleicht mehr Pausen?“', a: 0 }, { t: '„Mich hätte noch interessiert, wie es weitergeht.“', a: 0 }, { t: '„Voll peinlich.“', a: 1 }, { t: '„Typisch Jonas.“', a: 1 }, { t: '„Das hätte meine kleine Schwester besser gekonnt.“', a: 1 }],
          ok: 'Gutes Feedback ist konkret, beschreibt statt zu bewerten, nennt Gelungenes und macht Vorschläge. Wer Feedback bekommt, hört erst zu und rechtfertigt sich nicht gleich.' })
      },
      { id: 'n2d4', pts: 2,
        q: 'Wer im Streit gut argumentiert, hält sich an Grundregeln. Ordne die Verstöße zu.',
        how: 'Prüfe die Kette.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Kette aus vier Gliedern; ein Glied ist gebrochen');
          const G = [0, 1, 2, 3].map(i => { const e = sv('ellipse', { cx: 90 + i * 80, cy: 75, rx: 46, ry: 22, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 8 }); s.append(e); return e; });
          sbtn(ctx, 'Belasten', b => { b.disabled = true; G[2].setAttribute('stroke', '#d94a4a'); G[2].setAttribute('stroke-dasharray', '40 12'); ctx.cap('Ein schwaches Glied, und das ganze Argument reißt.'); });
          return s;
        },
        ui: Task.match({
          pairs: [['Folgerichtigkeit', '„Es hat geregnet, also ist morgen Mathe ausgefallen.“'], ['Widerspruchsfreiheit', '„Ich lüge nie. Gestern hab ich die Lehrerin angeschwindelt.“'], ['Wahrhaftigkeit', 'Jemand behauptet, was er selbst nicht glaubt.'], ['Überprüfbarkeit', '„Das weiß doch jeder, Beweise brauch ich nicht.“']],
          ok: 'Gute Argumente halten der Prüfung stand. Und wer ein besseres Argument hört, darf seine Meinung ändern. Das ist keine Schwäche.' })
      }
    ]
  },
  {
    block: 1, title: 'Mobbing beenden', sub: 'E7 2',
    steps: [
      { id: 'n2e1e', pts: 1, ein: 1,
        q: 'Zwei streiten sich einmal heftig. Oder: Einer wird wochenlang jeden Tag von mehreren ausgelacht. Was ist der Unterschied?',
        how: 'Schalte zwischen beiden Bildern um.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Links zwei gleich große Figuren im Streit; umgeschaltet eine Figur allein, umringt von mehreren mit Kalenderblättern');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#0c0640' }), sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#1b2a52' }));
          const A = sv('g', {}), B = sv('g', { opacity: 0 }); s.append(A, B);
          figurSeite(A, 178, 152, '#5aa2ff', 1.7, 'steht'); figurSeite(A, 246, 152, '#ff8a4c', 1.7, 'steht', { links: true });
          zettel(A, 180, 14, 60, 26, ['!!'], { cls: 'y' });
          [[96, 148, '#ff8a4c', 0], [140, 152, '#5fd17a', 0], [282, 150, '#ff6f9f', 1], [338, 147, '#ffc52e', 1]].forEach(([x, y, c, l]) => figurSeite(B, x, y, c, 1.66, 'steht', { links: !!l }));
          figur(B, 212, 153, '#a58bff', 1.7);
          ['Mo', 'Di', 'Mi', 'Do', 'Fr'].forEach((d, i) => { zettel(B, 120 + i * 38, 8, 32, 24, [d], { cls: 'sm' }); });
          let m = false; sbtn(ctx, 'Umschalten', () => { m = !m; A.setAttribute('opacity', m ? 0 : 1); B.setAttribute('opacity', m ? 1 : 0); ctx.cap(m ? 'Einer gegen viele, Tag für Tag.' : 'Zwei, etwa gleich stark, einmal.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beim Mobbing greifen mehrere immer wieder denselben an.', ok: 1 }, { t: 'Es gibt keinen Unterschied, beides ist Streit.', fb: 'Schalte um: Zähle die Personen und die Tage.' }, { t: 'Mobbing ist es nur, wenn jemand dabei geschlagen wird.', fb: 'Auch Auslachen, Ausschließen und Gerüchte sind Mobbing, wenn es immer wieder geschieht.' }],
          ok: 'Mobbing hat drei Kennzeichen: Es geschieht gezielt, immer wieder und über längere Zeit, und der Betroffene kann sich allein kaum wehren.' })
      },
      { id: 'n2e1', pts: 2,
        q: 'Mobbing heißt: Jemand wird über längere Zeit immer wieder gezielt fertiggemacht. Dabei gibt es verschiedene Rollen. Ordne zu.',
        how: 'Tippe auf die Figuren.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Figur allein in der Mitte; um sie herum verschiedene Gruppen');
          s.append(sv('path', { d: 'M20 142H400', stroke: '#6b7696', 'stroke-width': 3, 'stroke-linecap': 'round' })); /* alle stehen auf demselben Boden */
          const R = [[205, 120, '#9aa6c4', 'Betroffene: allein in der Mitte'], [140, 120, '#d94a4a', 'Täter: fängt an'], [90, 120, '#ff8a4c', 'Mitläufer: macht mit'], [320, 120, '#a58bff', 'Zuschauer: schaut zu und sagt nichts'], [370, 120, '#a58bff', 'Zuschauer: schaut weg, als ginge es ihn nichts an'], [258, 120, '#5fd17a', 'Verteidiger: hilft']];
          const H = [{ tilt: 9, armL: 'haengen', armR: 'haengen' }, 'r', 'r', null, { armL: 'tasche' }, 'l'];
          R.forEach(([x, y, c, t], i) => { const h = H[i], f = typeof h === 'string' ? figurSeite(s, x, y + 20, c, 1.3, 'steht', { links: h === 'l' }) : figur(s, x, y + 20, c, 1.3, h || {}); }); R.forEach(([x, y, c, t]) => tapZone(s, x - 18, y - 42, 36, 64, () => ctx.cap(t), t.split(':')[0]));
          return s;
        },
        ui: Task.match({
          pairs: [['Täter', 'beginnt und lenkt das Mobbing'], ['Mitläufer', 'lacht mit, macht mit'], ['Zuschauer', 'sieht zu und tut nichts'], ['Verteidiger', 'stellt sich auf die Seite des Betroffenen']],
          ok: 'Die meisten in einer Klasse sind Zuschauer. Darum liegt bei ihnen der größte Hebel.' })
      },
      { id: 'n2e2', pts: 2,
        q: 'Du siehst, wie Paul seit Wochen ausgelacht und ausgeschlossen wird. Was kannst du als Zuschauer tun?',
        how: 'Wechsle die Seite.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Gruppe lacht über eine einzelne Figur; eine Figur aus der Gruppe geht zu ihr hinüber');
          const gr = sv('g', {}); s.append(gr); [[58, 141, 1], [88, 136, 0], [121, 142, 1], [152, 138, 0]].forEach(([x, y, a], i) => a ? figurSeite(gr, x, y, i ? '#a58bff' : '#d94a4a', 1.3, 'steht') : figur(gr, x, y, i ? '#a58bff' : '#d94a4a', 1.3));
          figur(s, 344, 140, '#9aa6c4', 1.3, { tilt: 8 });
          const ich = figurSeite(s, 0, 0, '#5fd17a', 1.3, 'geht'); const set = k => ich.setAttribute('transform', `translate(${lerp(180, 306, k).toFixed(1)} 142) scale(1.3)`); set(0);
          sbtn(ctx, 'Rübergehen', b => { b.disabled = true; play(ctx, 1.2, set, () => ctx.cap('Plötzlich ist Paul nicht mehr allein.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Paul beistehen und einer Lehrkraft Bescheid sagen.', ok: 1 }, { t: 'Nichts, sonst wird man selbst zum Opfer.', fb: 'Allein ist das schwer. Darum lohnt es sich, andere mitzunehmen und Erwachsene einzubeziehen.' }, { t: 'Paul raten, sich einfach nicht so anzustellen.', fb: 'Mobbing ist kein Spaß. Wer gemobbt wird, leidet oft sehr.' }],
          ok: 'Hilfe holen ist kein Petzen: Petzen will jemandem schaden, Hilfe holen will jemanden schützen.' })
      }
    ]
  }
);