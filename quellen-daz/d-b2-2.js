BLOCKS = ['Sachtexte erschließen', 'Ein Referat halten', 'Erörtern', 'Gedichte und Balladen', 'Berichten und zitieren', 'Richtig schreiben'];
function HERO(host) { heroWoerter(host, [['buch', 'die Gliederung'], ['stern', 'die Folie'], ['herz', 'frei sprechen'], ['welle', 'Demosthenes'], ['uhr', 'die Redezeit']], 'Ein Referat vor der Klasse: gliedern, Folien gestalten, frei und deutlich sprechen.', { oben: '#2a1a3a', unten: '#5a3a5a' }); }
const ROAD_ALL = [];
/* Präsentationsfolie */
function folie(s, x, y, w, h, titel, zeilen, bild) {
  const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('rect', { width: w, height: h, rx: 4, fill: '#f4f1e8', stroke: '#9aa4c0' }));
  const t = tx(g, w / 2, 16, titel, 'ink sm'); t.setAttribute('style', 'font:700 11px var(--f-display);fill:#1a2a6a');
  zeilen.forEach((z, i) => { if (typeof z === 'number') g.append(sv('path', { d: `M10 ${30 + i * 7}h${z}`, stroke: '#7a7a8a', 'stroke-width': 2.4 })); else { const q = tx(g, 12, 36 + i * 15, '• ' + z, 'ink sm'); q.setAttribute('text-anchor', 'start'); q.setAttribute('style', 'font:600 11px var(--f-body);fill:#2a2a3a'); } });
  if (bild) bild(g); s.append(g); return g;
}
const ALLCOURSE = [
  {
    block: 1, title: 'Gut gegliedert', sub: 'B2 2',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Ein Referat hat Einleitung, Hauptteil und Schluss. Was gehört in die Einleitung?',
        how: 'Bau das Referat auf.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Drei Bausteine erscheinen untereinander: oben die Einleitung, in der Mitte der große Hauptteil, unten der Schluss');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const T = [['Einleitung', 12, 24, '#5aa2ff'], ['Hauptteil', 38, 48, '#ffc52e'], ['Schluss', 88, 24, '#4fcf8a']].map(([n, y, h, f]) => { const g = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); g.append(sv('rect', { x: 140, y, width: 140, height: h, rx: 4, fill: f })); tx(g, 210, y + h / 2 + 5, n, 'ink').setAttribute('style', 'font:700 14px var(--f-body)'); s.append(g); return g; });
          sbtn(ctx, 'Aufbauen', b => { b.disabled = true; T.forEach((g, i) => ctx.later(() => { g.setAttribute('opacity', 1); sag(['die Einleitung', 'der Hauptteil', 'der Schluss'][i]); }, i * 900)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'das Thema nennen und einen Überblick geben', ok: 1 }, { t: 'alle Zahlen und Beispiele', fb: 'Die gehören in den Hauptteil.' }, { t: 'die Frage „Habt ihr noch Fragen?“', fb: 'Die kommt am Schluss.' }],
          ok: 'Der Hauptteil ist der größte Teil. Der Schluss fasst zusammen und schaut nach vorn.' })
      },
      { id: 'a1', pts: 2,
        q: 'Redemittel für das Referat: Wo passen sie hin?',
        how: 'Hör dir die Sätze an.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Eine Schülerin hält ein Referat am Rednerpult mit Mikrofon; hinter ihr eine Leinwand mit der Folie Der Chiemsee');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#2a1a3a' }));
          folie(s, 250, 10, 150, 86, 'Der Chiemsee', ['80 km²', '3 Inseln'], g => g.append(sv('rect', { x: 92, y: 30, width: 46, height: 32, fill: '#3a7ab8' }), sv('ellipse', { cx: 115, cy: 52, rx: 14, ry: 4, fill: '#4f8a3a' })));
          mensch(s, 182, 102, 1.7, 2, { tilt: -4 });
          s.append(sv('path', { d: 'M144 64h76l-8 66h-60Z', fill: '#8a5a2c' }), sv('path', { d: 'M144 64h76v6h-76Z', fill: '#a8743c' }), sv('path', { d: 'M206 64l9-13', stroke: '#9aa4c0', 'stroke-width': 2 }), sv('ellipse', { cx: 216, cy: 48, rx: 4, ry: 5.5, fill: '#3a3a4a', transform: 'rotate(35 216 48)' }));
          hoer(ctx, 'Redemittel', ['Mein Thema heute ist der Chiemsee.', 'Ein Beispiel dafür ist die Fraueninsel.', 'Zusammenfassend kann man sagen: …']);
          return s;
        },
        ui: Task.classify({ cats: ['Einleitung', 'Hauptteil', 'Schluss'],
          items: [{ t: 'Mein Thema heute ist …', a: 0 }, { t: 'Zuerst spreche ich über …, dann über …', a: 0 }, { t: 'Ein Beispiel dafür ist …', a: 1 }, { t: 'Ein weiterer wichtiger Punkt ist …', a: 1 }, { t: 'Zusammenfassend kann man sagen …', a: 2 }, { t: 'Vielen Dank für eure Aufmerksamkeit.', a: 2 }],
          ok: 'Mit solchen Sätzen weiß das Publikum immer, wo du gerade bist.' })
      }
    ]
  },
  {
    block: 1, title: 'Gute Folien', sub: 'B2 2',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Welche Folie ist besser?',
        how: 'Vergleiche die beiden Folien.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Folie A ist voller kleiner Textzeilen; Folie B hat drei Stichwörter und ein Bild');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          folie(s, 20, 14, 180, 104, 'A: Der Chiemsee', [150, 160, 140, 155, 162, 130, 150, 158, 145, 160, 120]);
          folie(s, 220, 14, 180, 104, 'B: Der Chiemsee', ['80 km²', '3 Inseln', 'Schloss'], g => { g.append(sv('rect', { x: 110, y: 34, width: 60, height: 40, fill: '#3a7ab8' }), sv('ellipse', { cx: 140, cy: 62, rx: 18, ry: 5, fill: '#4f8a3a' })); });
          tx(s, 110, 126, 'A', 'y sm'); tx(s, 310, 126, 'B', 'y sm');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Folie B: wenige Stichwörter und ein Bild', ok: 1 }, { t: 'Folie A: Da steht alles drauf.', fb: 'Dann lesen alle und niemand hört dir zu.' }, { t: 'Beide sind gleich gut.', fb: 'Vergleiche die Textmenge.' }],
          ok: 'Die Folie hilft dem Publikum. Die Erklärung kommt von dir.' })
      },
      { id: 'b2', pts: 2,
        q: 'Gute Tipps für das Referat – oder nicht?',
        how: 'Denk an dein Publikum.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Eine Klasse von hinten gesehen, vorne eine Leinwand');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#1a2238' }), sv('rect', { x: 150, y: 8, width: 120, height: 50, fill: '#eef2fb' }));
          for (let i = 0; i < 7; i++) s.append(sv('circle', { cx: 50 + i * 54, cy: 80, r: 12, fill: '#3a4a78' }));
          return s;
        },
        ui: Task.classify({ cats: ['guter Tipp', 'schlechter Tipp'],
          items: [{ t: 'große Schrift auf den Folien', a: 0 }, { t: 'Blickkontakt mit der Klasse', a: 0 }, { t: 'Quellen für Bilder und Zahlen angeben', a: 0 }, { t: 'alles vom Blatt ablesen', a: 1, fb: 'Nutze Karteikarten mit Stichwörtern.' }, { t: 'mit dem Rücken zur Klasse sprechen', a: 1, fb: 'Sprich zum Publikum, nicht zur Leinwand.' }],
          ok: 'Karteikarten mit Stichwörtern sind der beste Freund beim Referat.' })
      }
    ]
  },
  {
    block: 1, title: 'Frei und deutlich sprechen', sub: 'B2 2',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Wie sprichst du im Referat am besten?',
        how: 'Stell das Sprechtempo ein und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Ein Tachometer für das Sprechtempo; die Nadel zeigt langsam, mittel oder schnell');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }), sv('path', { d: 'M150 80a60 60 0 0 1 120 0', fill: 'none', stroke: '#2a3560', 'stroke-width': 14 }), sv('path', { d: 'M150 80a60 60 0 0 1 40 -56', fill: 'none', stroke: '#5aa2ff', 'stroke-width': 14 }), sv('path', { d: 'M232 24a60 60 0 0 1 38 56', fill: 'none', stroke: '#ff8a4c', 'stroke-width': 14 }));
          const N = sv('path', { d: 'M210 80V30', stroke: '#ffc52e', 'stroke-width': 4, 'stroke-linecap': 'round' }); s.append(N, sv('circle', { cx: 210, cy: 80, r: 6, fill: '#ffc52e' }));
          const R = [0.6, 0.85, 1.4], W = ['langsam', 'ruhig und deutlich', 'sehr schnell']; let r = 1;
          const set = v => { r = v; N.setAttribute('transform', `rotate(${(v - 1) * 60} 210 80)`); };
          slider(ctx, { label: 'Tempo', min: 0, max: 2, step: 1, value: 1, fmt: v => W[v], on: set }); set(1);
          const pb = sbtn(ctx, 'Probe', () => sag('Mein Thema heute ist der Chiemsee, der größte See in Bayern.', R[r])); pb.innerHTML = ICON_LS + 'Probe'; pb.classList.add('hoer');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'ruhig, deutlich und mit kleinen Pausen', ok: 1 }, { t: 'so schnell wie möglich', fb: 'Dann versteht dich niemand.' }, { t: 'leise, damit niemand Fehler hört', fb: 'Fehler sind normal. Wichtig ist, dass man dich hört.' }],
          ok: 'Pausen sind kein Fehler: Sie geben dem Publikum Zeit zum Denken.' })
      },
      { id: 'c1', pts: 2,
        q: 'Lies die Geschichte. Was kann man von Demosthenes lernen?',
        how: 'Lass die Wellen rauschen. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Strand am Meer; Wellen rollen heran; am Ufer liegen Kieselsteine; Demosthenes steht am Wasser und spricht gegen das Rauschen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: linDef(s, gid('w'), '#e8a46a', '#8ab8e8') }), sv('rect', { x: 0, y: 50, width: 420, height: 40, fill: '#2a6aa8' }), sv('path', { d: 'M0 90Q210 80 420 90V110H0Z', fill: '#e8d8a8' }));
          for (let i = 0; i < 9; i++) s.append(sv('ellipse', { cx: 60 + i * 34, cy: 100 + (i % 2) * 4, rx: 6, ry: 4, fill: '#9a9aa4' }));
          const W = [0, 1, 2].map(i => { const p = sv('path', { d: 'M-40 0q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0', stroke: '#eef2fb', 'stroke-width': 2, fill: 'none', opacity: 0.7 }); s.append(p); return p; });
          loop(ctx, t => W.forEach((p, i) => p.setAttribute('transform', `translate(${((t * 20 + i * 13) % 40).toFixed(1)} ${60 + i * 10})`)));
          antikFig(s, 360, 106, 0.62, '#d8c8a8', { hairC: '#2a1a10', umhang: '#7a3a3a', borte: '#8a6a3a' }, true, true);
          deText(ctx, ['Demosthenes lebte vor etwa 2400 Jahren in Athen. Als junger Mann sprach er undeutlich, und die Leute lachten über ihn.', 'Da übte er mit Kieselsteinen im Mund und sprach am Strand lauter als das Rauschen der Wellen.', 'Später wurde er einer der berühmtesten Redner Griechenlands.']);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gutes Sprechen kann man üben.', ok: 1 }, { t: 'Man muss mit Steinen im Mund reden.', fb: 'Bitte nicht nachmachen! Es geht um das Üben.' }, { t: 'Nur Griechen können gute Reden halten.', fb: 'Jeder kann es lernen.' }],
          ok: 'Übe dein Referat laut – zu Hause, vor dem Spiegel oder vor Freunden. So erzählen es antike Schriftsteller über Demosthenes.' })
      },
      { id: 'c2', pts: 2,
        q: 'Was sagst du, wenn …?',
        how: 'Hör dir die Sätze an.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Ein Stapel Karteikarten mit Stichwörtern');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 80, fill: '#121a36' }));
          [0, 1, 2].forEach(i => { s.append(sv('rect', { x: 160 + i * 8, y: 14 + i * 6, width: 100, height: 56, rx: 3, fill: '#f4f1e8', stroke: '#9aa4c0' })); });
          ['1. Lage', '2. Inseln', '3. Schloss'].forEach((w, i) => { const t = tx(s, 190, 42 + i * 10, w, 'ink sm'); t.setAttribute('text-anchor', 'start'); t.setAttribute('style', 'font:600 9px var(--f-body);fill:#2a2a3a'); });
          hoer(ctx, 'Sätze', ['Wie ihr hier seht, …', 'Das weiß ich leider nicht. Ich schaue nach und sage es euch.', 'Vielen Dank für eure Aufmerksamkeit.']);
          return s;
        },
        ui: Task.match({
          pairs: [['… du auf ein Bild zeigst?', 'Wie ihr hier seht, …'], ['… dir ein Wort fehlt?', 'Wie sagt man …? Ich meine …'], ['… du eine Antwort nicht weißt?', 'Das weiß ich leider nicht. Ich schaue nach.'], ['… du fertig bist?', 'Vielen Dank für eure Aufmerksamkeit.']],
          ok: 'Niemand weiß alles. Ehrlich nachfragen und nachschauen wirkt souverän.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
