BLOCKS = ['Arbeitsaufträge verstehen', 'Sprache in Mathematik und Physik', 'Meinung sagen', 'Fabeln und Mythen lesen', 'Wörter bauen', 'Bewerbung und Formulare', 'Sprachen vergleichen'];
function HERO(host) { heroWoerter(host, [['herz', 'Ich finde …'], ['stern', 'weil …'], ['handy', 'Handy?'], ['buch', 'deshalb …'], ['schluessel', 'obwohl …']], 'Meinung sagen, begründen, zustimmen, widersprechen.', { oben: '#3a2a5a', unten: '#a88ab0' }); }
const ROAD_ALL = [];
/* zwei Sprechblasen im Wechsel */
function gespraech(ctx, s, zeilen) {
  const B = zeilen.map(([r, t], i) => { const w = Math.min(380, t.length * 7 + 30), x = r ? 410 - w : 10, g = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); g.append(sv('rect', { x, y: 8 + i * 34, width: w, height: 28, rx: 12, fill: r ? '#2d6ad8' : '#3a4a60' })); const tt = tx(g, x + 12, 27 + i * 34, t, '', 'start'); tt.setAttribute('style', 'font:600 12.5px var(--f-body);fill:#fff'); s.append(g); return g; });
  return () => B.forEach((g, i) => ctx.later(() => { g.setAttribute('opacity', 1); sag(zeilen[i][1]); }, i * 2600));
}

const ALLCOURSE = [
  {
    block: 2, title: 'Meinung sagen', sub: 'B1 3',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Nach „Ich finde, dass …“ steht das Verb am Ende. Welcher Satz ist richtig?',
        how: 'Schick das Verb ans Ende.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: Ich finde, dass Hausaufgaben wichtig sind; das Verb sind wandert ans Ende');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['dass', '#a58bff'], ['Hausaufgaben'], ['sind', '#ffc52e'], ['wichtig']], 70); const t = tx(s, 210, 26, 'Ich finde, …', 'y'); t.setAttribute('style', 'font:700 17px var(--f-body)');
          sbtn(ctx, 'Verb ans Ende', () => { S.set([0, 1, 3, 2]); ctx.later(() => sag('Ich finde, dass Hausaufgaben wichtig sind.'), 700); });
          sbtn(ctx, 'Zurück', () => S.set([0, 1, 2, 3]));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich finde, dass Hausaufgaben wichtig sind.', ok: 1 }, { t: 'Ich finde, dass Hausaufgaben sind wichtig.', fb: 'Nach dass steht das Verb am Ende.' }, { t: 'Ich finde, dass sind Hausaufgaben wichtig.', fb: 'Nach dass kommt zuerst das Subjekt.' }],
          ok: 'dass, weil, obwohl, wenn: Nach diesen Wörtern steht das Verb am Ende.' })
      },
      { id: 'a1', pts: 2,
        q: 'Meinung sagen, zustimmen oder widersprechen?',
        how: 'Hör dem Gespräch zu.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Chat-Gespräch: Sprechblasen erscheinen abwechselnd links und rechts');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          const go = gespraech(ctx, s, [[0, 'Meiner Meinung nach sollten wir mehr draußen lernen.'], [1, 'Da hast du recht! Das macht mehr Spaß.'], [0, 'Aber im Winter ist es zu kalt.'], [1, 'Das sehe ich anders. Mit Jacke geht das.']]);
          sbtn(ctx, 'Gespräch abspielen', b => { b.disabled = true; go(); });
          return s;
        },
        ui: Task.classify({ cats: ['Meinung sagen', 'zustimmen', 'widersprechen'],
          items: [{ t: 'Meiner Meinung nach …', a: 0 }, { t: 'Ich glaube, dass …', a: 0 }, { t: 'Da hast du recht.', a: 1 }, { t: 'Ich bin auch dieser Meinung.', a: 1 }, { t: 'Das sehe ich anders.', a: 2 }, { t: 'Da bin ich nicht einverstanden.', a: 2 }],
          ok: 'Höflich widersprechen: zuerst zuhören, dann „Das sehe ich anders, weil …“ und einen Grund nennen.' })
      }
    ]
  },
  {
    block: 2, title: 'weil und obwohl', sub: 'B1 3',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Es regnet. Lea spielt trotzdem Fußball. Welcher Satz passt?',
        how: 'Lass es regnen.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein Fußballplatz im Regen; ein Ball rollt trotzdem über den nassen Rasen');
          const bg = sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#6a8ab0' }); s.append(bg, sv('rect', { x: 0, y: 96, width: 420, height: 44, fill: '#4f9a4c' }));
          const ball = ding(s, 'ball', 0, 0, 0.3); const R = []; for (let i = 0; i < 30; i++) { const r = sv('path', { d: 'M0 0l-2 8', stroke: '#cfe0f4', 'stroke-width': 1.4, opacity: 0 }); s.append(r); R.push([r, (i * 37) % 420, (i * 53) % 140]); } let reg = 0;
          loop(ctx, t => { ball.setAttribute('transform', `translate(${(210 + 150 * Math.sin(t * 0.7)).toFixed(1)} ${(120 - Math.abs(Math.sin(t * 3)) * 16).toFixed(1)}) rotate(${(t * 200).toFixed(0)}) scale(0.3)`); R.forEach(([r, x, y]) => { r.setAttribute('transform', `translate(${x} ${((y + t * 120) % 140).toFixed(1)})`); r.setAttribute('opacity', reg ? 0.8 : 0); }); });
          sbtn(ctx, 'Regen', b => { b.disabled = true; reg = 1; bg.setAttribute('fill', '#4a5a70'); ctx.cap('Es regnet. Der Ball rollt weiter.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Lea spielt Fußball, obwohl es regnet.', ok: 1 }, { t: 'Lea spielt Fußball, weil es regnet.', fb: 'Der Regen ist nicht der Grund zum Spielen.' }, { t: 'Lea spielt Fußball, deshalb regnet es.', fb: 'Das Spielen macht keinen Regen.' }],
          ok: 'obwohl: Etwas passiert, auch wenn ein Grund dagegen spricht.' })
      },
      { id: 'b1', pts: 2,
        q: 'weil oder obwohl? Ergänze.',
        how: 'Lies die Sätze genau.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Zwei Wegweiser: weil zeigt in Richtung Grund, obwohl in Richtung Gegengrund');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }), sv('path', { d: 'M210 96V20', stroke: '#6b4422', 'stroke-width': 5 }));
          [['M210 26h150l12 12-12 12H210Z', 'weil: der Grund', 285], ['M210 56H62L50 68l12 12h148Z', 'obwohl: der Gegengrund', 132]].forEach(([d, w, x], i) => { const g = sv('g', {}); g.append(sv('path', { d, fill: i ? '#a58bff' : '#5fd17a' })); const t = tx(g, x, i ? 72 : 42, w, 'ink'); t.setAttribute('style', 'font:700 12px var(--f-body)'); s.append(g); tap(g, () => sag(w), w); });
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: 'Ich lerne Deutsch, [[0]] ich in Deutschland lebe.<br>Ich gehe zum Training, [[1]] ich müde bin.<br>Ich bleibe zu Hause, [[2]] ich krank bin.',
          chips: [C('a', 'weil'), C('b', 'obwohl'), C('c', 'deshalb')], want: ['a', 'b', 'a'],
          ok: 'weil nennt den Grund, obwohl einen Gegengrund. In beiden Nebensätzen steht das Verb am Ende.' })
      }
    ]
  },
  {
    block: 2, title: 'deshalb', sub: 'B1 3',
    steps: [
      { id: 'c1', pts: 2,
        q: 'Nach „deshalb“ kommt sofort das Verb. Richtig oder falsch?',
        how: 'Tippe auf die Bausteine.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: Es regnet, deshalb nehme ich den Schirm; das Verb steht direkt nach deshalb');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const t = tx(s, 210, 30, 'Es regnet,', ''); t.setAttribute('style', 'font:700 17px var(--f-body)');
          const S = satzBau(ctx, s, [['deshalb', '#a58bff'], ['nehme', '#ffc52e'], ['ich'], ['den Schirm.']], 76);
          S.B.forEach(([g], i) => tap(g, () => { ctx.cap(i === 0 ? 'Platz 1: deshalb' : i === 1 ? 'Platz 2: das Verb' : `Platz ${i + 1}`); sag('Es regnet, deshalb nehme ich den Schirm.'); }, `Platz ${i + 1}`));
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Es regnet, deshalb nehme ich den Schirm.', a: 0 }, { t: 'Ich bin müde, deshalb ich gehe ins Bett.', a: 1, fb: 'Richtig: deshalb gehe ich ins Bett.' }, { t: 'Der Bus kommt nicht, deshalb laufe ich.', a: 0 }, { t: 'Ich habe Hunger, deshalb ich esse.', a: 1, fb: 'Richtig: deshalb esse ich.' }],
          ok: 'deshalb steht auf Platz 1, das Verb auf Platz 2. Ebenso: darum, deswegen, trotzdem.' })
      }
    ]
  },
  {
    block: 2, title: 'Diskutieren', sub: 'B1 3',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Der griechische Philosoph Sokrates sprach auf dem Marktplatz von Athen mit den Menschen. Was machte er dabei vor allem?',
        how: 'Geh über den Marktplatz.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Der Marktplatz von Athen mit Säulenhalle; der bärtige Sokrates spricht mit drei jungen Athenern, über ihnen steigen Fragezeichen auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: linDef(s, gid('a'), '#4a86c8', '#e8d8b0') }), sv('rect', { x: 0, y: 110, width: 420, height: 30, fill: '#c8b078' }));
          for (let i = 0; i < 9; i++) s.append(sv('rect', { x: 30 + i * 42, y: 50, width: 12, height: 60, fill: '#e9e3d5' })); s.append(sv('rect', { x: 20, y: 40, width: 380, height: 12, fill: '#e9e3d5' }), sv('path', { d: 'M20 40L210 14L400 40Z', fill: '#d8d0c0' }));
          [[150, 129, 1.42, '#e6dcc6', { bart: '#a8a8a8', hairC: '#b0b0b0', erw: 1, umhang: '#7a5a3a', borte: '#8a6a3a', armR: 'locker', tilt: 4 }], [232, 124, 1.12, '#c8d8b0', { hairC: '#3a2414', tilt: -5, guertel: '#6a4a2a' }], [356, 126, 1.08, '#d8b0a0', { hairC: '#1a1210', skin: '#c89070', armL: 'locker' }], [294, 134, 1.26, '#a8c0d8', { hairC: '#8a5a2a', armR: 'locker', tilt: -3, umhang: '#4a5a7a' }]].sort((a, b) => a[1] - b[1]).forEach(([x, y, k, c, o]) => antikFig(s, x, y, k, c, o));
          const F = []; for (let i = 0; i < 6; i++) { const t = tx(s, 0, 0, '?', 'y'); t.setAttribute('style', 'font:700 22px var(--f-display);fill:#ffc52e'); t.setAttribute('opacity', 0); F.push(t); } let an = 0;
          loop(ctx, t => F.forEach((f, i) => { const q = (t * 0.3 + i / 6) % 1; f.setAttribute('x', (60 + i * 60 + 8 * Math.sin(t + i)).toFixed(1)); f.setAttribute('y', (62 - q * 52).toFixed(1)); f.setAttribute('opacity', an ? (Math.sin(Math.PI * q)).toFixed(2) : 0); }));
          sbtn(ctx, 'Über den Markt gehen', b => { b.disabled = true; an = 1; ctx.cap('Was ist gerecht? Was ist Mut? Woher weißt du das?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er stellte viele Fragen.', ok: 1 }, { t: 'Er verkaufte Gemüse.', fb: 'Auf den Marktplatz kam er, um zu reden.' }, { t: 'Er hielt lange Reden ohne Pause.', fb: 'Er fragte lieber nach, statt Vorträge zu halten.' }],
          ok: 'Sokrates fragte so lange nach, bis seine Gesprächspartner ihre Meinung genau begründen mussten. Darum heißt eine solche Frage-Methode bis heute „sokratisch“.' })
      },
      { id: 'd1', pts: 2,
        q: 'Thema: „Sollen Handys in der Schule erlaubt sein?“ Dafür (pro) oder dagegen (kontra)?',
        how: 'Hör dir die Diskussion an.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Chat-Gespräch über Handys in der Schule');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          const go = gespraech(ctx, s, [[0, 'Ich finde, Handys sollten erlaubt sein, weil …'], [1, 'Ich bin dagegen, denn …'], [0, 'Mit dem Handy kann man schnell etwas nachschlagen.'], [1, 'Aber viele spielen dann nur.']]);
          sbtn(ctx, 'Diskussion abspielen', b => { b.disabled = true; go(); });
          return s;
        },
        ui: Task.classify({ cats: ['pro', 'kontra'],
          items: [{ t: 'Man kann schnell ein Wort nachschlagen.', a: 0 }, { t: 'Viele lassen sich ablenken.', a: 1 }, { t: 'In Notfällen kann man die Eltern erreichen.', a: 0 }, { t: 'In den Pausen reden die Schüler weniger miteinander.', a: 1 }],
          ok: 'Eine gute Diskussion: Meinung sagen, mit weil begründen, den anderen ausreden lassen, auf seine Gründe eingehen.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
