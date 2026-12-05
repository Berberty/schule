BLOCKS = ['Sachtexte erschließen', 'Ein Referat halten', 'Erörtern', 'Gedichte und Balladen', 'Berichten und zitieren', 'Richtig schreiben'];
function HERO(host) { heroWoerter(host, [['buch', 'der Sachtext'], ['welle', 'die Verdunstung'], ['stift', 'zusammenfassen'], ['stern', 'das Diagramm'], ['schluessel', 'die Kernaussage']], 'Sachtexte in allen Fächern: Nominalstil, feste Wendungen, Diagramme und Zusammenfassungen.', { oben: '#1a2a3a', unten: '#3a5a6a' }); }
const ROAD_ALL = [];
/* Säulendiagramm: daten [[name, wert, farbe]] */
function saeulen(s, x, y, h, daten, max) {
  const g = sv('g', { transform: `translate(${x} ${y})` }), bw = 50, gap = 22;
  g.append(sv('path', { d: `M0 0V${-h - 10}M0 0H${daten.length * (bw + gap) + 10}`, stroke: '#9aa4c0', 'stroke-width': 1.5 }));
  for (let v = 0; v <= max; v += 4) { const yy = -h * v / max; g.append(sv('path', { d: `M-4 ${yy}H${daten.length * (bw + gap) + 10}`, stroke: '#9aa4c0', 'stroke-width': 0.4, opacity: 0.5 })); const t = tx(g, -8, yy + 4, String(v), 'dim sm'); t.setAttribute('text-anchor', 'end'); }
  const S = daten.map(([n, v, f], i) => { const r = sv('rect', { x: 14 + i * (bw + gap), y: 0, width: bw, height: 0, fill: f }); g.append(r); tx(g, 39 + i * (bw + gap), 15, n, 'sm'); const z = tx(g, 39 + i * (bw + gap), -h * v / max - 5, String(v), 'y sm'); z.setAttribute('opacity', 0); return [r, v, z]; });
  s.append(g); g.zeige = k => S.forEach(([r, v, z]) => { const hh = h * v / max * k; r.setAttribute('y', -hh); r.setAttribute('height', hh); z.setAttribute('opacity', k > 0.98 ? 1 : 0); }); return g;
}
const ALLCOURSE = [
  {
    block: 0, title: 'Der Nominalstil', sub: 'B2 1',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Sachtexte machen aus Verben oft Nomen. Welche Form ist Nominalstil?',
        how: 'Erhitze das Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Ein Topf mit Wasser auf einer Flamme; Dampf steigt auf; zwei Sätze erscheinen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }), sv('path', { d: 'M60 60h80v40c0 8-6 12-14 12H74c-8 0-14-4-14-12Z', fill: '#9aa4c0' }), sv('rect', { x: 64, y: 68, width: 72, height: 30, fill: '#5aa2ff', opacity: 0.8 }));
          const D = [0, 1, 2].map(i => { const p = sv('path', { d: `M${80 + i * 20} 56c-6-8 6-14 0-22`, stroke: '#eef2fb', 'stroke-width': 3, fill: 'none', opacity: 0 }); s.append(p); return p; });
          const F = feuer(ctx, s, 100, 118, 0.6); F.setAttribute('opacity', 0.2);
          const a = tx(s, 290, 50, 'Das Wasser verdunstet.', ''), b = tx(s, 290, 86, 'die Verdunstung des Wassers', 'y'); [a, b].forEach(t => { t.setAttribute('style', 'font:700 15px var(--f-body)'); t.setAttribute('opacity', 0); });
          sbtn(ctx, 'Erhitzen', btn => { btn.disabled = true; F.setAttribute('opacity', 1); loop(ctx, t => D.forEach((p, i) => { p.setAttribute('opacity', (0.5 + 0.5 * Math.sin(t * 3 + i)).toFixed(2)); p.setAttribute('transform', `translate(0 ${(-4 * ((t + i / 3) % 1)).toFixed(1)})`); })); ctx.later(() => a.setAttribute('opacity', 1), 600); ctx.later(() => b.setAttribute('opacity', 1), 1400); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Verdunstung des Wassers', ok: 1 }, { t: 'Das Wasser verdunstet.', fb: 'Hier ist „verdunstet“ ein Verb: Verbalstil.' }, { t: 'Verdunsten tut das Wasser.', fb: 'So sagt man es nur umgangssprachlich.' }],
          ok: 'Nominalstil ist kurz und genau, aber schwer zu lesen. Tipp: Mach beim Lesen aus dem Nomen wieder ein Verb – dann verstehst du den Satz.' })
      },
      { id: 'a1', pts: 2,
        q: 'Verbalstil oder Nominalstil: Was bedeutet dasselbe?',
        how: 'Hör dir die Beispiele an.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Eine Waage mit einem Verb auf der linken und einem Nomen auf der rechten Schale, im Gleichgewicht');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }), sv('path', { d: 'M210 82V30M110 30H310M190 82h40', stroke: '#ffc52e', 'stroke-width': 3 }));
          [['messen', 110], ['die Messung', 310]].forEach(([w, x]) => { s.append(sv('path', { d: `M${x - 50} 44h100l-10 18h-80Z`, fill: '#2a3560', stroke: '#6ea0ff' })); tx(s, x, 58, w, '').setAttribute('style', 'font:700 14px var(--f-body)'); s.append(sv('path', { d: `M${x} 30v14`, stroke: '#ffc52e' })); });
          hoer(ctx, 'Beispiele', ['wenn man das Wasser erhitzt', 'bei der Erhitzung des Wassers']);
          return s;
        },
        ui: Task.match({
          pairs: [['wenn man das Wasser erhitzt', 'bei der Erhitzung des Wassers'], ['weil die Temperatur steigt', 'wegen des Temperaturanstiegs'], ['nachdem der Versuch beendet ist', 'nach Beendigung des Versuchs'], ['während man misst', 'während der Messung']],
          ok: 'Nach „bei, wegen, nach, während“ folgt im Nominalstil oft der Genitiv: des Wassers, des Versuchs.' })
      }
    ]
  },
  {
    block: 0, title: 'Feste Verbindungen', sub: 'B2 1',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Funktionsverbgefüge: Nomen + Verb bilden eine feste Verbindung. Was bedeuten sie?',
        how: 'Tippe auf die Karte.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Zwei Bausteine eine Entscheidung und treffen rasten zusammen; darunter steht entscheiden');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['eine Entscheidung'], ['treffen', '#ffc52e']], 36, { fs: 16 }); const e = tx(s, 210, 80, '', 'y');
          S.B.forEach(([g]) => tap(g, () => { e.textContent = '= entscheiden'; sag('eine Entscheidung treffen heißt entscheiden.'); }, 'Entscheidung'));
          return s;
        },
        ui: Task.match({
          pairs: [['eine Entscheidung treffen', 'entscheiden'], ['zur Verfügung stellen', 'geben, bereitstellen'], ['in Frage stellen', 'bezweifeln'], ['Kritik üben', 'kritisieren'], ['zum Ausdruck bringen', 'ausdrücken']],
          ok: 'Das Nomen trägt die Bedeutung, das Verb ist fast leer. Darum muss man die Verbindung als Ganzes lernen.' })
      },
      { id: 'b2', pts: 2,
        q: 'Welches Verb gehört zum Nomen?',
        how: 'Tippe auf die Verben: Du hörst sie.',
        scene: ctx => {
          const s = board(ctx, 420, 70, 'Vier Verbkarten: trifft, stellt, übt, macht');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 70, fill: '#121a36' }));
          ['trifft', 'stellt', 'übt', 'macht'].forEach((w, i) => { const g = sv('g', {}); g.append(sv('rect', { x: 20 + i * 98, y: 14, width: 86, height: 40, rx: 8, fill: '#ffc52e' })); tx(g, 63 + i * 98, 40, w, 'ink').setAttribute('style', 'font:700 16px var(--f-body)'); s.append(g); tap(g, () => sag(w), w); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Die Schulleitung [[0]] eine Entscheidung.<br>Die Stadt [[1]] der Schule Tablets zur Verfügung.<br>Die Eltern [[2]] Kritik an dem Plan.',
          chips: [C('a', 'trifft'), C('b', 'stellt'), C('c', 'übt'), C('d', 'macht')], want: ['a', 'b', 'c'],
          ok: 'Nicht „eine Entscheidung machen“ – das ist eine wörtliche Übersetzung aus dem Englischen („make a decision“). Auf Deutsch trifft man sie.' })
      }
    ]
  },
  {
    block: 0, title: 'Diagramme lesen', sub: 'B2 1',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Was zeigt das Diagramm? Der erste Satz einer Diagrammbeschreibung nennt …',
        how: 'Lass die Säulen wachsen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Säulendiagramm: Schulweg von 28 Schülern einer Klasse; Bus 12, Fahrrad 7, zu Fuß 5, Auto 4');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          const t = tx(s, 210, 18, 'Wie kommst du zur Schule? (Umfrage, Klasse 8b, 28 Schüler)', 'sm'); t.setAttribute('style', 'font:700 12px var(--f-body)');
          const D = saeulen(s, 70, 134, 96, [['Bus', 12, '#5aa2ff'], ['Fahrrad', 7, '#4fcf8a'], ['zu Fuß', 5, '#ffc52e'], ['Auto', 4, '#ff8a4c']], 12);
          D.zeige(0); sbtn(ctx, 'Säulen', b => { b.disabled = true; play(ctx, 1.4, k => D.zeige(ease(k))); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Thema, Quelle und Art der Darstellung', ok: 1 }, { t: 'die eigene Meinung zum Schulweg', fb: 'Die Meinung kommt, wenn überhaupt, ganz am Ende.' }, { t: 'die kleinste Zahl', fb: 'Erst das Thema, dann die Zahlen.' }],
          ok: 'Zum Beispiel: „Das Säulendiagramm zeigt, wie die 28 Schüler der Klasse 8b zur Schule kommen.“' })
      },
      { id: 'c1', pts: 2,
        q: 'Stimmt die Aussage zum Diagramm?',
        how: 'Rechne mit: 28 Schüler sind 100 %.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Das Säulendiagramm zum Schulweg: Bus 12, Fahrrad 7, zu Fuß 5, Auto 4');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          tx(s, 210, 18, 'Schulweg der Klasse 8b (28 Schüler)', 'sm').setAttribute('style', 'font:700 12px var(--f-body)');
          const D = saeulen(s, 70, 134, 96, [['Bus', 12, '#5aa2ff'], ['Fahrrad', 7, '#4fcf8a'], ['zu Fuß', 5, '#ffc52e'], ['Auto', 4, '#ff8a4c']], 12); D.zeige(1);
          return s;
        },
        ui: Task.classify({ cats: ['stimmt', 'stimmt nicht'],
          items: [{ t: 'Knapp die Hälfte fährt mit dem Bus.', a: 0, fb: '12 von 28 sind etwa 43 %: knapp die Hälfte.' }, { t: 'Genau ein Viertel kommt mit dem Fahrrad.', a: 0, fb: '7 von 28 = 1/4.' }, { t: 'Die meisten gehen zu Fuß.', a: 1, fb: 'Die meisten fahren Bus.' }, { t: 'Mehr Schüler kommen mit dem Auto als zu Fuß.', a: 1, fb: 'Auto 4, zu Fuß 5.' }],
          ok: 'Nützliche Wendungen: „die meisten“, „knapp die Hälfte“, „ein Viertel“, „im Vergleich zu“, „am wenigsten“.' })
      }
    ]
  },
  {
    block: 0, title: 'Zusammenfassen', sub: 'B2 1',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Lies den Sachtext. Welcher Satz fasst ihn am besten zusammen?',
        how: 'Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein großer See mit drei Inseln, auf der größten ein Schloss, im Hintergrund Berge');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: linDef(s, gid('w'), '#8ab8e8', '#e8eef8') }));
          berge(s, 70, '#7a8aa8'); s.append(sv('rect', { x: 0, y: 66, width: 420, height: 44, fill: '#3a7ab8' }));
          [[120, 84, 54, 10], [270, 80, 30, 7], [330, 92, 14, 4]].forEach(([x, y, rx, ry]) => s.append(sv('ellipse', { cx: x, cy: y, rx, ry, fill: '#4f8a3a' })));
          s.append(sv('rect', { x: 108, y: 70, width: 24, height: 10, fill: '#eee4c8' }), sv('path', { d: 'M106 70l14-6 14 6Z', fill: '#8a6a4a' }));
          deText(ctx, ['Der Chiemsee ist mit etwa 80 Quadratkilometern der größte See in Bayern. Man nennt ihn auch das „Bayerische Meer“.', 'Im See liegen drei Inseln: die Herreninsel, die Fraueninsel und die Krautinsel.', 'Auf der Herreninsel ließ König Ludwig II. ein Schloss nach dem Vorbild von Versailles bauen.']);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Chiemsee ist der größte See Bayerns; auf einer seiner drei Inseln steht ein Königsschloss.', ok: 1 }, { t: 'König Ludwig II. mochte Versailles.', fb: 'Das ist nur ein Detail und steht so nicht im Text.' }, { t: 'Der Chiemsee ist das schönste Meer der Welt.', fb: 'Das ist eine Meinung, und der Chiemsee ist kein Meer.' }],
          ok: 'Eine gute Zusammenfassung nennt das Wichtigste in wenigen Sätzen – sachlich und in eigenen Worten.' })
      },
      { id: 'd2', pts: 2,
        q: 'Was gehört in eine Zusammenfassung?',
        how: 'Denk an den Leser: Er kennt den Text nicht.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Ein langes Blatt wird zusammengefaltet, bis nur ein kleiner Zettel übrig ist');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }));
          const B = sv('rect', { x: 150, y: 8, width: 120, height: 74, rx: 3, fill: '#f4f1e8', style: 'transition:all .8s' }); s.append(B);
          sbtn(ctx, 'Falten', b => { b.disabled = true; B.setAttribute('y', 50); B.setAttribute('height', 26); B.setAttribute('x', 180); B.setAttribute('width', 60); });
          return s;
        },
        ui: Task.classify({ cats: ['gehört hinein', 'gehört nicht hinein'],
          items: [{ t: 'Thema und Kernaussage', a: 0 }, { t: 'Präsens als Zeitform', a: 0 }, { t: 'eigene Worte statt Abschreiben', a: 0 }, { t: 'die eigene Meinung', a: 1, fb: 'Eine Zusammenfassung bleibt sachlich.' }, { t: 'wörtliche Rede aus dem Text', a: 1, fb: 'Wörtliche Rede wird zur indirekten Rede oder weggelassen.' }, { t: 'jedes kleine Detail', a: 1, fb: 'Nur das Wichtigste.' }],
          ok: 'Faustregel: Eine Zusammenfassung ist höchstens ein Drittel so lang wie der Text.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
