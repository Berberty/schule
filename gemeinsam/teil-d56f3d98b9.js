'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 1, title: 'Die innere Stimme', sub: 'E9 2',
    steps: [
      { id: 'p2a0e', pts: 1, ein: 1,
        q: 'Du hast heute etwas Gemeines zu jemandem gesagt. Abends im Bett lässt es dich nicht los. Wie nennt man diese innere Stimme?',
        how: 'Mach das Licht aus.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Bett bei Nacht; eine Gedankenblase mit dem Satz von heute taucht auf');
          const bg = sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#2a3a6a' }); s.append(bg);
          s.append(sv('rect', { x: 60, y: 104, width: 220, height: 34, rx: 6, fill: '#8a5a2c' }), sv('rect', { x: 70, y: 92, width: 200, height: 20, rx: 8, fill: '#c8d4ee' }), sv('ellipse', { cx: 92, cy: 96, rx: 22, ry: 10, fill: '#eef2fb' }));
          const mond = sv('circle', { cx: 40, cy: 30, r: 16, fill: '#ffe9a0', opacity: 0 }); s.append(mond);
          const b = sv('g', { opacity: 0 }); [[150, 70, 5], [170, 56, 8]].forEach(([x, y, r]) => b.append(sv('circle', { cx: x, cy: y, r, fill: '#eef2fb' }))); s.append(b);
          const z = zettel(b, 180, 10, 200, 36, ['„Das war gemein von mir …“'], { cls: 'sm', fill: '#eef2fb' }); z.querySelector('text').style.fill = '#1a1f30';
          sbtn(ctx, 'Licht aus', () => { bg.setAttribute('fill', '#0c0640'); mond.setAttribute('opacity', 1); ctx.later(() => { b.setAttribute('opacity', 1); ctx.cap('Im Dunkeln meldet sich etwas.'); }, REDUCED ? 0 : 700); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'das Gewissen', ok: 1 }, { t: 'das Gedächtnis', fb: 'Das Gedächtnis erinnert nur. Diese Stimme bewertet auch, ob es richtig war.' }, { t: 'die Fantasie', fb: 'Die Fantasie erfindet. Hier geht es um etwas, das wirklich geschehen ist, und darum, ob es gut war.' }],
          ok: 'Das Gewissen ist die innere Stimme, die unser Handeln beurteilt: vorher als Warnung, nachher als Gewissensbiss.' })
      },
      { id: 'p2a1', pts: 2,
        q: 'Das Gewissen meldet sich vor einer Entscheidung als Konflikt und danach als Gewissensbiss. Was ist was?',
        how: 'Verschieb die Zeit.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Zeitleiste mit einer Entscheidung in der Mitte; davor Zweifel, danach ein nagendes Gefühl');
          s.append(sv('path', { d: 'M30 120H390', stroke: '#5b6788', 'stroke-width': 3 }), sv('circle', { cx: 210, cy: 120, r: 8, fill: '#ffc52e' })); tx(s, 210, 146, 'Entscheidung', 'y sm'); tx(s, 90, 146, 'vorher', 'dim sm'); tx(s, 330, 146, 'nachher', 'dim sm');
          const f = figurSeite(s, 0, 0, '#a58bff', 1.2, 'geht'); const fr = tx(s, 0, 0, '?', 'y big');
          const set = v => { const x = 40 + v * 34; f.setAttribute('transform', `translate(${x} 116) scale(1.2)`); fr.setAttribute('x', x + 4); fr.setAttribute('y', 40); fr.textContent = v < 5 ? '?' : v === 5 ? '!' : '…'; ctx.cap(v < 5 ? 'Soll ich oder soll ich nicht?' : v > 5 ? 'Hätte ich doch nicht …' : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v < 5 ? 'vorher' : v === 5 ? 'jetzt' : 'nachher', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['Gewissenskonflikt (vorher)', 'Gewissensbiss (nachher)'],
          items: [{ t: 'Soll ich die Wahrheit sagen, obwohl ich dann Ärger bekomme?', a: 0 }, { t: 'Darf ich das Geheimnis meiner Freundin weitererzählen?', a: 0 }, { t: 'Ich kann nicht schlafen, weil ich ihn ausgelacht habe.', a: 1 }, { t: 'Ich schäme mich, dass ich weggeschaut habe.', a: 1 }, { t: 'Soll ich beim Test helfen, wenn jemand mich fragt?', a: 0 }],
          ok: 'Gewissensbisse sind unangenehm, aber wertvoll: Sie zeigen, dass man aus einem Fehler lernen und ihn wiedergutmachen kann.' })
      },
      { id: 'p2a2', pts: 2,
        q: 'Nicht jede innere Stimme ist das Gewissen. Manchmal ist es nur Angst vor Strafe. Was ist was?',
        how: 'Zieh den Beobachter ab.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Person an einer Kasse; im Hintergrund ein Beobachter, der weggehen kann');
          s.append(sv('rect', { x: 210, y: 90, width: 90, height: 50, fill: '#5b6788' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#2a2a3a' }));
          figurSeite(s, 180, 140, '#5fd17a', 1.3, 'steht');
          const beo = figurSeite(s, 360, 136, '#8f9cc0', 1.1, 'steht', { links: 1, bau: 'mann' });
          const set = v => { beo.setAttribute('opacity', v ? 0 : 1); ctx.cap(v ? 'Niemand sieht zu. Gibt sie das zu viel herausgegebene Geld trotzdem zurück?' : 'Jemand schaut zu.'); };
          slider(ctx, { label: 'Beobachter', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'weg' : 'da', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['Gewissen', 'Angst vor Strafe'],
          items: [{ t: 'Ich gebe das Wechselgeld zurück, obwohl es niemand merkt.', a: 0 }, { t: 'Ich fahre langsam, weil dort ein Blitzer steht.', a: 1 }, { t: 'Ich entschuldige mich, weil ich ihn verletzt habe.', a: 0 }, { t: 'Ich schreibe nicht ab, weil die Lehrerin direkt neben mir steht.', a: 1 }, { t: 'Ich sage die Wahrheit, weil Lügen ihm schaden würde.', a: 0 }],
          ok: 'Der Prüfstein: Würde ich auch so handeln, wenn mich niemand sieht? Dann spricht das Gewissen, nicht die Angst.' })
      }
    ]
  },
  {
    block: 1, title: 'Woher kommt das Gewissen?', sub: 'E9 2',
    steps: [
      { id: 'p2b1e', pts: 1, ein: 1,
        q: 'In Mark Twains Roman hilft Huckleberry Finn dem entflohenen Sklaven Jim, obwohl er gelernt hat, das sei Sünde. Den Brief, der Jim verraten soll, zerreißt er und sagt: „Dann geh ich eben in die Hölle.“ Was zeigt die Szene?',
        how: 'Zerreiß den Brief.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Floß auf einem Fluss; ein Junge sitzt allein darauf und hält einen Brief in beiden Händen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#0c0640' }), sv('rect', { x: 0, y: 120, width: 420, height: 50, fill: '#1f3f7a' }), sv('rect', { x: 90, y: 112, width: 240, height: 12, fill: '#8a5a2c' }));
          const f = figurSeite(s, 200, 114, '#5aa2ff', 1.7, 'sitzt', { kind: 1, hairC: '#c99a52', pose: { head: 10 } }), A = sv('path', { d: 'M-6 -11H0L-1 -7.5L.6 -4L-.6 0H-6Z', fill: '#eef2fb' }), B = sv('path', { d: 'M0 -11H6V0H-.6L.6 -4L-1 -7.5Z', fill: '#eef2fb' }); gegen(f, A, B);
          const set = k => { const u = ease(Math.min(1, k / 0.35)), a = [8 - 3 * u, -20 + u], b = [13.5 + u, -20.5 - 2 * u], w = Math.max(0, (k - 0.5) / 0.5), lage = (e, q, dx, rot, seite) => e.setAttribute('transform', `translate(${(q[0] + (seite ? -4 : 4) + dx * w).toFixed(1)} ${(q[1] + 2 + 26 * w * w).toFixed(1)}) rotate(${(rot * (u * 0.3 + w)).toFixed(0)})`);
            greif(f, a, b, { offen: w > 0 }); lage(A, a, 14, -40, 0); lage(B, b, 12, 50, 1); }; set(0);
          sbtn(ctx, 'Zerreißen', bt => { bt.disabled = true; play(ctx, 1.8, set, () => ctx.cap('Huck folgt dem Mitgefühl, nicht dem, was man ihm beigebracht hat.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Gewissen, das die Umgebung geprägt hat, kann irren.', ok: 1 }, { t: 'Huck hat gar kein Gewissen.', fb: 'Im Gegenteil: Er ringt schwer mit sich.' }, { t: 'Was man in der Kindheit lernt, ist immer richtig.', fb: 'Die Geschichte zeigt gerade das Gegenteil.' }],
          ok: 'Nach Mark Twain (1884). Das Gewissen entsteht auch durch Erziehung. Deshalb muss man es mit Vernunft und Mitgefühl prüfen.' })
      },
      { id: 'p2b1', pts: 2,
        q: 'Immanuel Kant beschreibt das Gewissen als inneren Gerichtshof, in dem eine Person alle Rollen spielt. Ordne zu.',
        how: 'Tippe auf die drei Plätze.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Gerichtssaal mit Richterpult, Platz des Klägers und Platz des Verteidigers; alle drei sind dieselbe Person');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#3a2a20' }), sv('rect', { x: 170, y: 90, width: 80, height: 50, fill: '#8a5a2c' }), sv('rect', { x: 40, y: 110, width: 60, height: 30, fill: '#6b4422' }), sv('rect', { x: 320, y: 110, width: 60, height: 30, fill: '#6b4422' }));
          const R = [[70, 'Kläger', 'Klagt an: Das war falsch.'], [210, 'Richter', 'Urteilt: schuldig oder frei.'], [350, 'Verteidiger', 'Sucht Gründe, die entlasten.']];
          figStart(s); const n0 = FIGN; R.forEach(([x, n, c], i) => { FIGN = n0; const f = i === 1 ? figur(s, x, 92, '#a58bff', 1.2, { fest: 1 }) : figurSeite(s, x, 116, '#a58bff', 1.25, 'steht', { links: i === 2 }); tx(s, x, 162, n, 'sm'); tapZone(s, x - 30, i === 1 ? 30 : 52, 60, i === 1 ? 64 : 68, () => ctx.cap(c), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Kläger', 'erinnert an die Pflicht, die verletzt wurde'], ['Verteidiger', 'bringt Entschuldigungen und Gründe vor'], ['Richter', 'spricht das Urteil über die eigene Tat']],
          ok: 'Kant: Das Gewissen folgt einem wie ein Schatten. Man kann es betäuben, aber nicht loswerden. Das Urteil spricht die eigene Vernunft.' })
      },
      { id: 'p2b2', pts: 2,
        q: 'Thomas von Aquin (13. Jahrhundert) sagt: Gott hat die Welt nach einem ewigen Gesetz (lex aeterna) geordnet. Was hat das mit dem Gewissen zu tun?',
        how: 'Folge dem Licht nach unten.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Licht oben, das durch ein Prisma der Vernunft fällt und auf eine einzelne Situation unten trifft');
          s.append(sv('circle', { cx: 210, cy: 26, r: 18, fill: glowDef(s, '#fff4c8', gid('l')) })); tx(s, 270, 30, 'ewiges Gesetz', 'y sm', 'start');
          s.append(sv('path', { d: 'M180 90L240 90L210 60Z', fill: '#9fc4ff', opacity: 0.7 })); tx(s, 270, 80, 'Vernunft', 'b sm', 'start');
          const st = sv('path', { d: 'M210 40V62M210 90V140', stroke: '#ffe9a0', 'stroke-width': 4, opacity: 0.25 }); s.append(st);
          figur(s, 210, 162, '#ff8a4c', 1.2); tx(s, 270, 132, 'Gewissen:', 'sm', 'start'); tx(s, 270, 150, 'diese Situation', 'sm', 'start');
          sbtn(ctx, 'Licht folgen', b => { b.disabled = true; play(ctx, 1, k => st.setAttribute('opacity', (0.25 + 0.75 * k).toFixed(2))); ctx.cap('Das Gute ist zu tun, das Böse zu meiden. Die Vernunft erkennt, was das hier heißt.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Gewissen wendet das ewige Gesetz auf den Einzelfall an.', ok: 1 }, { t: 'Das Gewissen ist eine Laune, die jeder Mensch anders hat.', fb: 'Für Thomas hat das Gewissen einen festen Maßstab.' }, { t: 'Nur Priester haben ein Gewissen.', fb: 'Thomas meint: Jeder Mensch hat Vernunft und damit ein Gewissen.' }],
          ok: 'Für Thomas gilt der oberste Grundsatz für alle: Das Gute ist zu tun, das Böse zu meiden. Irren kann man bei der Anwendung, deshalb muss man das Gewissen bilden.' })
      },
      { id: 'p2b3', pts: 2,
        q: 'Sigmund Freud erklärt das Gewissen psychologisch. Ordne die Begriffe zu.',
        how: 'Tippe auf die drei Bereiche.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Eisberg im Meer; das Ich ragt größtenteils aus dem Wasser, das Über-Ich liegt daneben fast ganz unter Wasser, das Es ganz in der Tiefe');
          s.append(sv('rect', { x: 0, y: 70, width: 420, height: 110, fill: '#1f3f7a' }));
          const T = [[204, 58, 'Ich', 'vermittelt zwischen Wünschen und Verboten', 'M200 14L240 28L232 70L156 118H132L160 70Z', '#eef2fb'], [236, 107, 'Über-Ich', 'Verbote und Ideale von Eltern und Gesellschaft, großenteils unbewusst', 'M240 28L266 70L298 118H156L232 70Z', '#c4d8f5'], [215, 152, 'Es', 'Triebe und Wünsche, unbewusst', 'M132 118H298L330 172H100Z', '#8fb0e0']];
          const P = T.map(([x, y, n, c, d, f]) => { const p = tap(sv('path', { d, fill: f, stroke: '#0d1630', 'stroke-width': 1.5 }), () => ctx.cap(c), n); s.append(p); return p; });
          s.append(sv('path', { d: 'M0 70H420V180H0Z', fill: '#1f3f7a', opacity: 0.2, style: 'pointer-events:none' })); tx(s, 60, 56, 'bewusst', 'sm'); tx(s, 60, 96, 'unbewusst', 'sm'); T.forEach(([x, y, n]) => { tx(s, x, y, n, 'ink').style.pointerEvents = 'none'; });
          return s;
        },
        ui: Task.match({ pairs: [['Es', 'Triebe und Wünsche: Ich will das, sofort!'], ['Über-Ich', 'verinnerlichte Gebote und Verbote der Eltern'], ['Ich-Ideal', 'das Bild, wie man gerne sein möchte'], ['Ich', 'sucht einen Ausgleich zwischen Es, Über-Ich und Wirklichkeit']],
          ok: 'Für Freud ist das Gewissen ein Teil des Über-Ichs, entstanden in der Kindheit. Schuldgefühle entstehen, wenn das Ich gegen das Über-Ich handelt.' })
      }
    ]
  },
  {
    block: 1, title: 'Ausreden und Dilemmata', sub: 'E9 2',
    steps: [
      { id: 'p2c1e', pts: 1, ein: 1,
        q: 'Nach Äsop: Ein Fuchs springt immer wieder nach Trauben, die zu hoch hängen. Schließlich geht er und sagt: „Die sind mir sowieso zu sauer.“ Was tut der Fuchs?',
        how: 'Lass den Fuchs springen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Fuchs springt nach hoch hängenden Trauben und gibt auf');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2f5a3a' }), sv('path', { d: 'M150 10H330', stroke: '#6b4422', 'stroke-width': 6 }));
          [[220, 30], [228, 40], [212, 40], [220, 50], [228, 60], [212, 60], [220, 70]].forEach(([x, y]) => s.append(sv('circle', { cx: x, cy: y, r: 7, fill: '#7a4a9a' })));
          const fu = sv('g', {}); fu.append(sv('path', { d: 'M-24 0C-24 -14 -6 -20 10 -16L18 -26L22 -14C28 -12 30 -6 26 -2L10 0L8 14H4L2 2H-14L-16 14H-20L-20 2Z', fill: '#d9742a' }), sv('path', { d: 'M-24 -4C-36 -6 -44 2 -46 10C-38 6 -30 6 -24 4Z', fill: '#d9742a' }), sv('circle', { cx: 20, cy: -12, r: 1.4, fill: '#1a1008' })); s.append(fu);
          let t = 0, sprung = 0; ctx.add({ tick(dt) { t += dt; const h = sprung > 0 ? 20 * Math.abs(Math.sin(t * 4)) : 0; fu.setAttribute('transform', `translate(${sprung > 0 ? 200 : 120} ${136 - h})`); } });
          sbtn(ctx, 'Springen', b => { b.disabled = true; sprung = 1; ctx.later(() => { sprung = 0; ctx.cap('„Die sind mir sowieso zu sauer.“'); }, REDUCED ? 0 : 2200); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er redet sich die Niederlage schön: eine Rationalisierung.', ok: 1 }, { t: 'Er probiert die Trauben und merkt, dass sie sauer sind.', fb: 'Er hat sie nie probiert.' }, { t: 'Er sagt ehrlich, dass er es nicht schafft.', fb: 'Er sagt gerade nicht die Wahrheit.' }],
          ok: 'Nach Äsop. So eine nachträgliche Begründung nennt man Rationalisierung. Sie beruhigt, aber sie verdeckt die Wahrheit.' })
      },
      { id: 'p2c1', pts: 2,
        q: 'Wer das Gewissen nicht hören will, wehrt es ab. Welcher Satz zeigt welchen Abwehrmechanismus?',
        how: 'Tippe auf die Masken.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Masken vor einem Gesicht, jede verdeckt etwas anders');
          ['Rationalisierung', 'Verdrängung', 'Leugnung', 'Sublimation'].forEach((n, i) => { const x = 60 + i * 100, g = sv('g', {}); g.append(sv('path', { d: `M${x - 30} 50Q${x} 20 ${x + 30} 50Q${x + 30} 100 ${x} 110Q${x - 30} 100 ${x - 30} 50Z`, fill: FARB[i], opacity: 0.85 }), sv('ellipse', { cx: x - 11, cy: 62, rx: 6, ry: 4, fill: '#0c0640' }), sv('ellipse', { cx: x + 11, cy: 62, rx: 6, ry: 4, fill: '#0c0640' })); tx(g, x, 136, n, 'sm'); s.append(g); });
          ['Rationalisierung: sich vernünftig klingende Gründe zurechtlegen.', 'Verdrängung: Unangenehmes aus dem Bewusstsein schieben.', 'Leugnung: die Tatsache selbst bestreiten.', 'Sublimation: eine Kraft in etwas Anerkanntes umlenken.'].forEach((t, i) => tapZone(s, 20 + i * 100, 14, 80, 130, () => ctx.cap(t + (i < 3 ? ' Abwehr schützt kurzfristig, verhindert aber, dass man sich ändert.' : ' So entsteht aus der Abwehr etwas Gutes.')), t.split(':')[0]));
          return s;
        },
        ui: Task.match({ pairs: [['Rationalisierung', '„Alle schreiben ab, also ist es nicht schlimm.“'], ['Verdrängung', 'Den Streit von gestern habe ich völlig vergessen.'], ['Leugnung', '„Ich habe gar nichts getan.“ (obwohl es Beweise gibt)'], ['Sublimation', 'Statt im Zorn zuzuschlagen, trainiert er im Boxverein.']],
          ok: 'Diese Begriffe stammen aus der Psychoanalyse. Sublimation ist die einzige Form, die etwas Gutes hervorbringt: Der Trieb sucht sich ein anerkanntes Ziel.' })
      },
      { id: 'p2c2', pts: 2,
        q: 'Deine beste Freundin hat in der Mathearbeit abgeschrieben. Die Lehrerin fragt dich unter vier Augen, ob du etwas gesehen hast. Welche Gründe sprechen wofür?',
        how: 'Leg die Gründe auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage mit den Schalen „sagen“ und „schweigen“; Gewichte kommen auf beide Seiten');
          s.append(sv('path', { d: 'M210 40V160M170 160H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const b = sv('g', {}); b.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 }), sv('path', { d: 'M60 30h60M300 30h60', stroke: '#c8a060', 'stroke-width': 4 })); tx(b, 90, 54, 'sagen', 'sm'); tx(b, 330, 54, 'schweigen', 'sm'); s.append(b);
          const G = [0, 1, 2, 3, 4, 5].map(i => { const g = sv('rect', { x: (i % 2 ? 312 : 72) + Math.floor(i / 2) * 14, y: 16, width: 12, height: 12, rx: 2, fill: i % 2 ? '#ff8a4c' : '#5fd17a', opacity: 0 }); b.append(g); return g; });
          const set = v => { G.forEach((g, i) => g.setAttribute('opacity', i < v ? 1 : 0)); b.setAttribute('transform', `translate(0 50) rotate(${(v % 2 ? -4 : 0)} 210 0)`); ctx.cap(v === 6 ? 'Beide Seiten haben Gewicht. Genau das macht ein Dilemma aus.' : ''); };
          slider(ctx, { label: 'Gründe', min: 0, max: 6, step: 1, value: 0, fmt: v => v + ' Gründe', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['für die Wahrheit', 'für das Schweigen'],
          items: [{ t: 'Es ist unfair gegenüber allen, die ehrlich gearbeitet haben.', a: 0 }, { t: 'Ich will die Lehrerin nicht anlügen.', a: 0 }, { t: 'Sie würde nichts daraus lernen.', a: 0 }, { t: 'Ich will meine Freundin nicht verraten.', a: 1 }, { t: 'Vielleicht verliere ich die Freundschaft.', a: 1 }, { t: 'Es ist ihre Sache, nicht meine.', a: 1 }],
          ok: 'Ein dritter Weg: zuerst mit der Freundin sprechen und sie bitten, es selbst zu sagen. Oft gibt es mehr als zwei Möglichkeiten.' })
      }
    ]
  },
  {
    block: 1, title: 'Verantwortung', sub: 'E9 2',
    steps: [
      { id: 'p2d1e', pts: 1, ein: 1,
        q: 'Im Wohnzimmer liegt eine zerbrochene Vase. Drei Kinder waren im Raum, eines hat mit dem Ball gespielt. Wer muss dafür geradestehen?',
        how: 'Spul die Zeit zurück.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Vase auf einem Tisch, ein Ball fliegt dagegen; Scherben am Boden');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#1b2a52' }), sv('rect', { x: 250, y: 96, width: 90, height: 8, fill: '#8a5a2c' }), sv('path', { d: 'M262 104V140M328 104V140', stroke: '#8a5a2c', 'stroke-width': 5 }));
          const vase = sv('path', { d: 'M286 96C276 80 280 64 290 56H302C312 64 316 80 306 96Z', fill: '#5aa2ff', stroke: '#1c3f86', 'stroke-width': 2 }); s.append(vase);
          const sch = sv('g', {}); [[364, 138, 'M0 0l8 -6l6 6Z'], [381, 139, 'M0 0l10 -4l2 4Z'], [397, 138, 'M0 0l6 -8l8 8Z']].forEach(([x, y, d]) => sch.append(sv('path', { d, fill: '#5aa2ff', transform: `translate(${x} ${y})` }))); s.append(sch);
          vase.setAttribute('opacity', 0);
          const ball = sv('circle', { cx: 60, cy: 128, r: 12, fill: '#ff8a4c' }); s.append(ball);
          tx(s, 60, 30, 'Kind mit Ball', 'b sm'); tx(s, 165, 30, 'Kind am Tisch', 'dim sm'); tx(s, 280, 30, 'Kind beim Lesen', 'dim sm');
          let t = 0, an = false; ctx.add({ tick(dt) { if (!an) return; t = Math.min(1, t + dt * 0.5); const heil = t < 0.58, u = heil ? t / 0.58 : (t - 0.58) / 0.42; ball.setAttribute('cx', (heil ? 60 + 208 * u : 268 - 60 * u).toFixed(1)); ball.setAttribute('cy', (heil ? 128 - 202 * u + 150 * u * u : 76 - 28 * u + 80 * u * u).toFixed(1)); vase.setAttribute('opacity', heil ? 1 : 0); sch.setAttribute('opacity', heil ? 0 : 1); const w = heil ? 1 : Math.min(1, 1.3 * u); sch.setAttribute('transform', `translate(${(90 * w - 90).toFixed(1)} ${(157 * w * w - 115 * w - 42).toFixed(1)})`); if (t >= 1) ctx.cap('Der Ball traf die Vase.'); } });
          sbtn(ctx, 'Zurückspulen', () => { t = 0; an = true; ctx.cap('Was ist passiert?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Kind, das den Ball geworfen hat.', ok: 1 }, { t: 'Alle drei gleich, egal wer es war.', fb: 'Spul zurück: Nicht alle haben gleich gehandelt.' }, { t: 'Niemand, Vasen gehen eben kaputt.', fb: 'Sie ging nicht von allein kaputt.' }],
          ok: 'Verantwortung heißt: für das eigene Tun einstehen und Rede und Antwort stehen. Dazu gehört auch, den Schaden wiedergutzumachen.' })
      },
      { id: 'p2d1', pts: 2,
        q: 'Jonas will seinem großen Bruder aus Geldnot helfen. Er nimmt heimlich 50 € aus der Haushaltskasse. Die Eltern verdächtigen den Bruder. Ordne zu.',
        how: 'Zerleg die Handlung.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Handlung als Kette aus vier Gliedern: Absicht, Mittel, Umstände, Folgen');
          const N = ['Absicht', 'Mittel', 'Umstände', 'Folgen'];
          const K = N.map((n, i) => { const g = sv('g', { opacity: 0.3 }), x = 60 + i * 100; g.append(sv('ellipse', { cx: x, cy: 70, rx: 46, ry: 26, fill: 'none', stroke: FARB[i], 'stroke-width': 6 })); tx(g, x, 75, n, 'sm'); s.append(g); return g; });
          let n = 0; sbtn(ctx, 'Nächstes Glied', b => { K[n++].setAttribute('opacity', 1); if (n === 4) { b.disabled = true; ctx.cap('Eine gute Absicht macht ein schlechtes Mittel nicht gut.'); } });
          return s;
        },
        ui: Task.match({ pairs: [['Absicht', 'dem Bruder helfen'], ['Mittel', 'heimlich Geld aus der Kasse nehmen'], ['Umstände', 'der Bruder steckt in Geldnot'], ['Folgen', 'ein falscher Verdacht, Vertrauen geht verloren']],
          ok: 'Wer eine Handlung beurteilt, schaut auf alle vier Glieder. Die gute Absicht zählt, entschuldigt aber nicht alles.' })
      },
      { id: 'p2d2', pts: 2,
        q: 'Verantwortung heißt: Jemand muss für etwas vor jemandem Rede und Antwort stehen. Ergänze den Satz für einen Busfahrer.',
        how: 'Fahr los.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Bus fährt über eine Straße, darin Fahrgäste');
          s.append(sv('rect', { x: 0, y: 128, width: 420, height: 22, fill: '#3a3a4a' }));
          const bus = sv('g', {}); bus.append(sv('rect', { x: 0, y: 70, width: 150, height: 52, rx: 8, fill: '#ffc52e' }), sv('circle', { cx: 30, cy: 124, r: 10, fill: '#1a1f30' }), sv('circle', { cx: 120, cy: 124, r: 10, fill: '#1a1f30' })); [0, 1, 2, 3].forEach(i => bus.append(sv('rect', { x: 12 + i * 34, y: 78, width: 26, height: 20, rx: 3, fill: '#9fc4ff' }))); s.append(bus);
          const set = k => bus.setAttribute('transform', `translate(${lerp(-10, 250, k).toFixed(1)} 0)`); set(0);
          sbtn(ctx, 'Losfahren', b => { b.disabled = true; play(ctx, 2, set, () => ctx.cap('Er trägt Verantwortung für die Fahrgäste, vor seinem Arbeitgeber und vor dem Gesetz.')); });
          return s;
        },
        ui: SL({ sym: false,
          html: '[[0]] trägt Verantwortung für [[1]] vor [[2]].',
          chips: [C('f', 'der Busfahrer'), C('g', 'die Sicherheit der Fahrgäste'), C('a', 'dem Arbeitgeber und dem Gesetz'), C('w', 'das Wetter')], want: ['f', 'g', 'a'],
          ok: 'Verantwortung hat drei Teile: wer, wofür und vor wem. Die Instanz kann ein Mensch, ein Gericht, die Gesellschaft oder das eigene Gewissen sein.' })
      },
      { id: 'p2d3', pts: 2,
        q: 'Verantwortung hat drei Richtungen. Wem gegenüber übernimmst du hier Verantwortung?',
        how: 'Zieh die Kreise auf.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Kreise um eine Person: sie selbst, die Menschen um sie herum, die ganze Gesellschaft');
          const R = [[26, 'ich'], [52, 'andere'], [78, 'Gesellschaft']];
          const K = R.map(([r, n], i) => { const c = sv('circle', { cx: 210, cy: 90, r: 0, fill: 'none', stroke: FARB[i + 1], 'stroke-width': 3 }); s.append(c); return [c, r, tx(s, 210, 90 - r + 13, '', 'sm')]; });
          figur(s, 210, 128, '#ffc52e', 0.8);
          const set = v => { K.forEach(([c, r, t], i) => { c.setAttribute('r', i < v ? r : 0); t.textContent = i < v ? R[i][1] : ''; }); };
          slider(ctx, { label: 'Kreise', min: 0, max: 3, step: 1, value: 0, fmt: v => v + ' von 3', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['mir selbst', 'anderen', 'der Gesellschaft'],
          items: [{ t: 'genug schlafen und mich gesund ernähren', a: 0 }, { t: 'für die Prüfung lernen', a: 0 }, { t: 'auf die kleine Schwester aufpassen', a: 1 }, { t: 'einem Freund in der Not beistehen', a: 1 }, { t: 'mit 18 wählen gehen', a: 2 }, { t: 'im Bus keine Sitze beschädigen', a: 2 }],
          ok: 'Mit dem Alter wachsen die Kreise: Mit 14 ist man bedingt strafmündig, mit 18 volljährig. Wer mehr darf, trägt auch mehr Verantwortung.' })
      }
    ]
  }
);