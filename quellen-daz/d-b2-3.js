BLOCKS = ['Sachtexte erschließen', 'Ein Referat halten', 'Erörtern', 'Gedichte und Balladen', 'Berichten und zitieren', 'Richtig schreiben'];
function HERO(host) { heroWoerter(host, [['uhr', 'die These'], ['schluessel', 'das Argument'], ['bett', 'das Beispiel'], ['stern', 'pro und kontra'], ['stift', 'das Fazit']], 'Erörtern: Behauptungen begründen, Gegenargumente ernst nehmen und zu einem eigenen Urteil kommen.', { oben: '#1a2a3a', unten: '#4a3a2a' }); }
const ROAD_ALL = [];
/* Balkenwaage; set(n) neigt um n Schritte (positiv: rechts schwerer) */
function waage(s, x, y, L = 'pro', R = 'kontra') {
  const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('path', { d: 'M0 0V70M-24 70h48', stroke: '#ffc52e', 'stroke-width': 4 }));
  const b = sv('g', { style: 'transition:transform .6s' }); b.append(sv('path', { d: 'M-110 0H110', stroke: '#ffc52e', 'stroke-width': 4 }));
  const sch = [[-110, L, '#4fcf8a'], [110, R, '#ff8a4c']].map(([xx, n, f]) => { const p = sv('g', { style: 'transition:transform .6s' }); p.append(sv('path', { d: `M${xx} 0v20`, stroke: '#9aa4c0' }), sv('path', { d: `M${xx - 40} 20h80l-10 14h-60Z`, fill: f })); tx(p, xx, 31, n, 'ink sm').setAttribute('style', 'font:700 11px var(--f-body)'); b.append(p); return p; });
  g.append(b, sv('circle', { r: 5, fill: '#ffc52e' })); s.append(g);
  g.set = n => { const a = Math.max(-12, Math.min(12, n * 4)); b.style.transform = `rotate(${a}deg)`; sch.forEach(p => { p.style.transform = ''; }); }; return g;
}
const ALLCOURSE = [
  {
    block: 2, title: 'These, Argument, Beispiel', sub: 'B2 3',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Die Frage: „Soll die Schule erst um 9 Uhr beginnen?“ Was ist eine These?',
        how: 'Stell den Wecker.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Ein Wecker; mit dem Regler stellt man den Schulbeginn zwischen 7 und 9 Uhr ein');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const U = zeigerUhr(s, 120, 62, 48); ding(s, 'bett', 310, 76, 1.1);
          slider(ctx, { label: 'Schulbeginn', min: 0, max: 4, step: 1, value: 2, fmt: v => ['7:00', '7:30', '8:00', '8:30', '9:00'][v] + ' Uhr', on: v => U.set(7 + Math.floor(v / 2), v % 2 ? 30 : 0) }); U.set(8, 0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: '„Die Schule sollte erst um 9 Uhr beginnen.“', ok: 1 }, { t: '„Die Schule beginnt um 8 Uhr.“', fb: 'Das ist eine Tatsache, keine Behauptung, über die man streiten kann.' }, { t: '„Wann beginnt die Schule?“', fb: 'Das ist eine Frage.' }],
          ok: 'Eine These ist eine Behauptung, über die man unterschiedlicher Meinung sein kann. Sie muss begründet werden.' })
      },
      { id: 'a1', pts: 2,
        q: 'These, Argument oder Beispiel?',
        how: 'Tippe auf die Bausteine.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Drei Stufen einer Treppe: These, Argument, Beispiel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          [['These', 'Was behaupte ich?', '#5aa2ff'], ['Argument', 'Warum?', '#ffc52e'], ['Beispiel', 'Woran sieht man das?', '#4fcf8a']].forEach(([n, z, f], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 40 + i * 120, y: 20 + (2 - i) * 0 + i * 22, width: 110, height: 80 - i * 22, rx: 6, fill: f })); tx(g, 95 + i * 120, 44 + i * 22, n, 'ink').setAttribute('style', 'font:700 15px var(--f-body)'); s.append(g); tap(g, () => { sag(n + ': ' + z); ctx.cap(z); }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['These', 'Argument', 'Beispiel'],
          items: [{ t: 'Die Schule sollte später beginnen.', a: 0 }, { t: 'Denn Jugendliche brauchen morgens mehr Schlaf.', a: 1 }, { t: 'Viele gähnen in der ersten Stunde nur.', a: 2 }, { t: 'Die Schule sollte bei 8 Uhr bleiben.', a: 0 }, { t: 'Sonst wird der Nachmittag zu kurz.', a: 1 }, { t: 'Das Fußballtraining im Verein beginnt schon um 16 Uhr.', a: 2 }],
          ok: 'Ein Argument begründet die These, ein Beispiel macht das Argument anschaulich. Ein Argument ohne Beispiel bleibt oft blass.' })
      }
    ]
  },
  {
    block: 2, title: 'Pro und Kontra', sub: 'B2 3',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Sprechen die Argumente für oder gegen einen späteren Schulbeginn?',
        how: 'Leg Argumente auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Eine Balkenwaage mit den Schalen pro und kontra; mit den Knöpfen legt man Gewichte auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const W = waage(s, 210, 30); let n = 0;
          sbtn(ctx, '+ pro', () => { n--; W.set(n); }); sbtn(ctx, '+ kontra', () => { n++; W.set(n); });
          return s;
        },
        ui: Task.classify({ cats: ['pro', 'kontra'],
          items: [{ t: 'Ausgeschlafene Schüler lernen besser.', a: 0 }, { t: 'Der Schultag endet später.', a: 1 }, { t: 'Eltern müssen früh zur Arbeit.', a: 1 }, { t: 'Der Schulweg im Winter ist nicht mehr so dunkel.', a: 0 }, { t: 'Für Hobbys bleibt nachmittags weniger Zeit.', a: 1 }],
          ok: 'Wer erörtert, nimmt auch die Gegenseite ernst. Erst wer beide Seiten kennt, kann gut urteilen.' })
      }
    ]
  },
  {
    block: 2, title: 'Sätze verbinden', sub: 'B2 3',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: '„Ich bin müde. Deshalb gehe ich früh ins Bett.“ Wo steht das Verb nach „deshalb“?',
        how: 'Bau den zweiten Satz.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Satzbausteine: Deshalb, gehe, ich, früh ins Bett; das Verb rückt direkt hinter deshalb');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          tx(s, 210, 24, 'Ich bin müde.', '').setAttribute('style', 'font:700 16px var(--f-body)');
          const S = satzBau(ctx, s, [['Deshalb', '#a58bff'], ['gehe', '#ffc52e'], ['ich'], ['früh ins Bett.']], 66, { fs: 15 }); S.set([0, 2, 1, 3]);
          sbtn(ctx, 'Richtig stellen', b => { b.disabled = true; S.set([0, 1, 2, 3]); ctx.later(() => sag('Ich bin müde. Deshalb gehe ich früh ins Bett.'), 700); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'direkt nach „deshalb“, an Position 2', ok: 1 }, { t: 'am Satzende', fb: 'Das gilt für „weil“, nicht für „deshalb“.' }, { t: 'nach „ich“', fb: '„Deshalb“ besetzt Position 1, dann kommt sofort das Verb.' }],
          ok: 'Vergleiche: „…, weil ich müde bin“ (Verb am Ende) – „Deshalb gehe ich …“ (Verb an Position 2).' })
      },
      { id: 'c1', pts: 2,
        q: 'Ergänze die passenden Verbindungswörter.',
        how: 'Tippe auf die Wörter: Du hörst sie.',
        scene: ctx => {
          const s = board(ctx, 420, 70, 'Vier Karten: weil, deshalb, jedoch, außerdem');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 70, fill: '#121a36' }));
          ['weil', 'deshalb', 'jedoch', 'außerdem'].forEach((w, i) => { const g = sv('g', {}); g.append(sv('rect', { x: 20 + i * 98, y: 14, width: 86, height: 40, rx: 8, fill: '#a58bff' })); tx(g, 63 + i * 98, 40, w, 'ink').setAttribute('style', 'font:700 15px var(--f-body)'); s.append(g); tap(g, () => sag(w), w); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Viele sind morgens müde, [[0]] sie abends spät einschlafen.<br>[[1]] sollte die Schule später beginnen.<br>Ein später Beginn hat Vorteile. [[2]] wird der Nachmittag kürzer.<br>[[3]] wäre der Bus morgens nicht so voll.',
          chips: [C('a', 'weil'), C('b', 'Deshalb'), C('c', 'Jedoch'), C('d', 'Außerdem')], want: ['a', 'b', 'c', 'd'],
          ok: 'Grund: weil, denn, da. Folge: deshalb, daher. Gegensatz: aber, jedoch, allerdings. Ergänzung: außerdem, zudem.' })
      },
      { id: 'c2', pts: 2,
        q: 'Was drückt das Verbindungswort aus?',
        how: 'Hör dir die Wörter an.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Drei Pfeile: einer zeigt zurück (Grund), einer nach vorn (Folge), zwei kreuzen sich (Gegensatz)');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 80, fill: '#121a36' }));
          [['Grund', 'M110 40H50m14-12l-14 12 14 12'], ['Folge', 'M180 40h60m-14-12l14 12-14 12'], ['Gegensatz', 'M320 22l40 36M360 22l-40 36']].forEach(([n, d], i) => { s.append(sv('path', { d, stroke: '#ffc52e', 'stroke-width': 3, fill: 'none' })); tx(s, [80, 210, 340][i], 76, n, 'sm'); });
          hoer(ctx, 'Wörter', ['weil, denn, deshalb, daher, jedoch, allerdings']);
          return s;
        },
        ui: Task.classify({ cats: ['Grund', 'Folge', 'Gegensatz'],
          items: [{ t: 'weil', a: 0 }, { t: 'denn', a: 0 }, { t: 'deshalb', a: 1 }, { t: 'daher', a: 1 }, { t: 'jedoch', a: 2 }, { t: 'allerdings', a: 2 }],
          ok: 'Mit diesen Wörtern wird aus einer Liste von Sätzen ein zusammenhängender Text.' })
      }
    ]
  },
  {
    block: 2, title: 'Das Fazit', sub: 'B2 3',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Welcher Schluss passt zu einer Erörterung?',
        how: 'Wäge ab und lies die Schlusssätze.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Die Waage pendelt sich ein, leicht zur Seite pro geneigt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const W = waage(s, 210, 30);
          sbtn(ctx, 'Abwägen', b => { b.disabled = true; [2, -3, 1, -1].forEach((n, i) => ctx.later(() => W.set(n), i * 600)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: '„Beide Seiten haben gute Gründe. Mir ist der Schlaf am wichtigsten, deshalb bin ich für 8:30 Uhr als Kompromiss.“', ok: 1 }, { t: '„Ich finde es einfach doof.“', fb: 'Eine Meinung ohne Begründung überzeugt niemanden.' }, { t: '„Es gibt viele Argumente.“', fb: 'Das Fazit braucht ein eigenes, begründetes Urteil.' }],
          ok: 'Ein gutes Fazit fasst zusammen, nennt das eigene Urteil und begründet es – gerne auch mit einem Kompromiss.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
