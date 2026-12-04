BLOCKS = ['Was hast du erlebt?', 'Freizeit und Verein', 'Wohnen und Nachbarn', 'Feste im Jahreskreis', 'Wetter und Jahreszeiten', 'Märchen und Sagen', 'Nachrichten schreiben'];
function HERO(host) { heroWoerter(host, [['ball', 'trainieren'], ['gitarre', 'üben'], ['welle', 'schwimmen'], ['pinsel', 'malen'], ['handy', 'verabreden']], 'Was kannst du? Was willst du? Wann treffen wir uns?', { oben: '#1a4a6a', unten: '#8ac0a8' }); }
const ROAD_ALL = [];
/* Fackel mit Flamme */
function fackel(ctx, s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-6 0L-10 60H10L6 0Z', fill: '#c8a04a', stroke: '#8a6a1c' }), sv('rect', { x: -12, y: -6, width: 24, height: 8, rx: 2, fill: '#e8c060' })); const F = [['#ff5a2a', 12, 34], ['#ffd75e', 7, 22]].map(([c, w, h]) => { const p = sv('path', { fill: c }); g.append(p); return [p, w, h]; }); loop(ctx, t => F.forEach(([p, w, h], i) => { const a = 2 * Math.sin(t * 8 + i), hh = h * (0.9 + 0.1 * Math.sin(t * 11 + i)); p.setAttribute('d', `M${-w} -6C${-w} ${-hh * 0.5} ${a} ${-hh * 0.7} ${a} ${-hh - 6}C${a} ${-hh * 0.7} ${w} ${-hh * 0.5} ${w} -6Z`); })); s.append(g); return g; }

const ALLCOURSE = [
  {
    block: 1, title: 'Hobbys und Verein', sub: 'A2 2',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Lea ist im Fußballverein. Was macht man in einem Sportverein?',
        how: 'Tippe auf das Vereinsheim.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Sportplatz mit Toren und einem Vereinsheim, darauf das Schild TSV Bergen; ein Ball rollt über den Rasen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('v'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 92, width: 420, height: 58, fill: '#4f9a4c' }), sv('path', { d: 'M20 140H400M210 92V150', stroke: '#eef2fb', 'stroke-width': 2, opacity: 0.6 }));
          const h = haus(s, 80, 92, 1.3, { w: 80 }); const sch = sv('g', {}); sch.append(sv('rect', { x: 46, y: 36, width: 68, height: 16, rx: 2, fill: '#c0304a' })); const t = tx(sch, 80, 48, 'TSV Bergen', ''); t.setAttribute('style', 'font:700 10px var(--f-body);fill:#fff'); s.append(sch);
          [[370, 100]].forEach(([x, y]) => s.append(sv('path', { d: `M${x} ${y + 40}V${y}H${x + 30}V${y + 40}`, stroke: '#eef2fb', 'stroke-width': 3, fill: 'none' })));
          const b = ding(s, 'ball', 0, 0, 0.3); loop(ctx, tt => b.setAttribute('transform', `translate(${(220 + 120 * Math.sin(tt * 0.8)).toFixed(1)} 128) rotate(${(tt * 200).toFixed(0)}) scale(0.3)`));
          tap(h, () => { sag('Im Verein trainieren wir zweimal in der Woche.'); ctx.cap('Im Verein trainieren wir zweimal in der Woche.'); }, 'Vereinsheim');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Man trainiert zusammen.', ok: 1 }, { t: 'Man kauft Brot.', fb: 'Brot kauft man beim Bäcker.' }, { t: 'Man schreibt eine Prüfung.', fb: 'Prüfungen schreibt man in der Schule.' }],
          ok: 'In Deutschland gibt es sehr viele Vereine: für Sport, Musik, Feuerwehr, Theater … Neue Mitglieder sind dort meistens willkommen.' })
      },
      { id: 'a1', pts: 2,
        q: 'Was macht man wo?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Bildkarten: Gitarre, Ball, Wellen, Buch, Noten');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['gitarre', 'Musikschule', 'In der Musikschule lerne ich Gitarre.'], ['ball', 'Verein', 'Im Fußballverein trainieren wir.'], ['welle', 'Schwimmbad', 'Im Schwimmbad schwimme ich.'], ['buch', 'Bücherei', 'In der Bücherei leihe ich Bücher.'], ['herz', 'Chor', 'Im Chor singen wir.']], { y: 70, b: 74 });
          return s;
        },
        ui: Task.match({
          pairs: [['die Musikschule', 'ein Instrument lernen'], ['der Fußballverein', 'trainieren'], ['das Schwimmbad', 'schwimmen'], ['die Bücherei', 'Bücher leihen'], ['der Chor', 'singen']],
          ok: 'Die Bücherei ist eine Bibliothek für alle; oft ist sie für Schüler kostenlos.' })
      }
    ]
  },
  {
    block: 1, title: 'können, müssen, wollen', sub: 'A2 2',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Ich kann gut … Was passt?',
        how: 'Setz „kann“ in den Satz.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: Ich schwimme gut; wenn „kann“ hinzukommt, rückt schwimmen als Grundform ans Ende');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['Ich'], ['schwimme', '#ffc52e'], ['gut.']], 40); const S2 = satzBau(ctx, s, [['Ich'], ['kann', '#ffc52e'], ['gut'], ['schwimmen.', '#ff8a4c']], 92); S2.B.forEach(([g]) => g.setAttribute('opacity', 0));
          sbtn(ctx, '„kann“ dazu', b => { b.disabled = true; S2.B.forEach(([g], i) => ctx.later(() => g.setAttribute('opacity', 1), i * 250)); ctx.later(() => sag('Ich kann gut schwimmen.'), 1100); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'schwimmen', ok: 1 }, { t: 'schwimme', fb: 'Nach kann steht die Grundform: schwimmen.' }, { t: 'geschwommen', fb: 'Das ist das Partizip.' }],
          ok: 'Modalverb auf Platz 2, Grundform am Ende: Ich kann gut schwimmen.' })
      },
      { id: 'b1', pts: 2,
        q: 'Ergänze die Modalverben.',
        how: 'Hör zu, was Sami sagt.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Heft mit Hausaufgaben, ein Ball und eine Kinokarte');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          bildKarten(ctx, s, [['ball', 'Fußball'], ['heft', 'Hausaufgaben'], ['stern', 'Kino']], { y: 54, b: 70 });
          hoer(ctx, 'Hör zu', 'Ich kann heute nicht Fußball spielen. Ich muss Hausaufgaben machen. Am Samstag wollen wir ins Kino gehen.', 0.85);
          return s;
        },
        ui: SL({ sym: false,
          html: 'Ich [[0]] heute nicht Fußball spielen.<br>Ich [[1]] Hausaufgaben machen.<br>Am Samstag [[2]] wir ins Kino gehen.',
          chips: [C('a', 'kann'), C('b', 'muss'), C('c', 'wollen'), C('d', 'könnt'), C('e', 'müssen'), C('f', 'will')], want: ['a', 'b', 'c'],
          ok: 'ich kann, ich muss, ich will · wir können, wir müssen, wir wollen. Bei ich und er/sie gibt es keine Endung: ich kann, er kann.' })
      },
      { id: 'b2', pts: 2,
        q: 'Was bedeutet das Modalverb?',
        how: 'Tippe auf die Zeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Vier Zeichen: ein Stern für können, eine Uhr für müssen, ein Herz für wollen, ein Schlüssel für dürfen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          bildKarten(ctx, s, [['stern', 'können', 'Ich kann Gitarre spielen.'], ['uhr', 'müssen', 'Ich muss um acht Uhr in der Schule sein.'], ['herz', 'wollen', 'Ich will Ärztin werden.'], ['schluessel', 'dürfen', 'Wir dürfen heute länger bleiben.']], { y: 66, b: 80 });
          return s;
        },
        ui: Task.match({
          pairs: [['können', 'Ich kann das. Es ist möglich.'], ['müssen', 'Es ist nötig.'], ['wollen', 'Ich habe einen Plan.'], ['dürfen', 'Es ist erlaubt.'], ['möchten', 'Ich hätte gern …']],
          ok: 'Achtung: „nicht müssen“ heißt: Es ist nicht nötig. „Nicht dürfen“ heißt: Es ist verboten.' })
      }
    ]
  },
  {
    block: 1, title: 'Sich verabreden', sub: 'A2 2',
    steps: [
      { id: 'c1', pts: 2,
        q: 'Lea und Daria verabreden sich im Chat. Ergänze.',
        how: 'Lass die Nachrichten kommen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Handybildschirm mit Chatnachrichten, die nacheinander erscheinen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#121a36' }), sv('rect', { x: 120, y: 6, width: 180, height: 168, rx: 16, fill: '#1a1a22', stroke: '#9aa7c7', 'stroke-width': 2 }), sv('rect', { x: 128, y: 18, width: 164, height: 146, rx: 4, fill: '#0e2240' }));
          const M = [[0, 'Hast du am Samstag Zeit?'], [1, 'Ja, gern! Wann?'], [0, 'Um drei am Sportplatz?'], [1, 'Super, bis dann!']];
          const G = M.map(([r, t], i) => { const g = sv('g', { opacity: 0 }); const w = t.length * 5.6 + 16, x = r ? 284 - w : 136; g.append(sv('rect', { x, y: 26 + i * 34, width: w, height: 24, rx: 10, fill: r ? '#2d6ad8' : '#3a4a60' })); const tt = tx(g, x + 8, 42 + i * 34, t, '', 'start'); tt.setAttribute('style', 'font:600 10.5px var(--f-body);fill:#fff'); s.append(g); return g; });
          sbtn(ctx, 'Nachrichten', b => { b.disabled = true; G.forEach((g, i) => ctx.later(() => g.setAttribute('opacity', 1), 300 + i * 900)); });
          return s;
        },
        ui: SL({ sym: false,
          html: '– Hast du am Samstag Zeit?<br>– Ja, [[0]]! Wann treffen wir uns?<br>– [[1]] drei Uhr am Sportplatz.<br>– Super, bis [[2]]!',
          chips: [C('a', 'gern'), C('b', 'Um'), C('c', 'dann'), C('d', 'Am'), C('e', 'nein')], want: ['a', 'b', 'c'],
          ok: '„Hast du Zeit?“ – „Ja, gern!“ · Uhrzeit mit um, Tag mit am · „Bis dann!“ oder „Bis Samstag!“' })
      }
    ]
  },
  {
    block: 1, title: 'Begründen mit weil', sub: 'A2 2',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Nach „weil“ wandert das Verb ans Ende. Welcher Satz ist richtig?',
        how: 'Schick das Verb ans Ende.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: weil ich gern Fußball spiele; das Verb spiele wandert ans Ende');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['weil', '#a58bff'], ['ich'], ['spiele', '#ffc52e'], ['gern'], ['Fußball']], 60, { fs: 16 });
          sbtn(ctx, 'Verb ans Ende', () => { S.set([0, 1, 3, 4, 2]); ctx.later(() => sag('weil ich gern Fußball spiele'), 700); });
          sbtn(ctx, 'Zurück', () => S.set([0, 1, 2, 3, 4]));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich gehe in den Verein, weil ich gern Fußball spiele.', ok: 1 }, { t: 'Ich gehe in den Verein, weil ich spiele gern Fußball.', fb: 'Im Nebensatz mit weil steht das Verb am Ende.' }, { t: 'Ich gehe in den Verein, weil spiele ich gern Fußball.', fb: 'Nach weil kommt zuerst das Subjekt, das Verb ganz am Ende.' }],
          ok: 'weil ich gern Fußball spiele: Das Verb steht ganz hinten.' })
      },
      { id: 'd1', pts: 2,
        q: 'Die Olympischen Spiele gibt es seit der Antike. Steht das Verb richtig?',
        how: 'Entzünde das olympische Feuer.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein antikes Stadion aus Stein; eine Fackel brennt, daneben ein Kranz aus Ölzweigen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('o'), '#e8a46a', '#4a86c8') }), sv('rect', { x: 0, y: 108, width: 420, height: 42, fill: '#c8b078' }));
          for (let i = 0; i < 7; i++) s.append(sv('rect', { x: 20 + i * 56, y: 58, width: 14, height: 50, fill: '#e9e3d5' })); s.append(sv('rect', { x: 10, y: 50, width: 396, height: 10, fill: '#e9e3d5' }));
          const kr = sv('g', { transform: 'translate(320 100)' }); for (let i = 0; i < 12; i++) { const a = Math.PI * (0.15 + i * 0.065) * 1.2; kr.append(sv('ellipse', { cx: (26 * Math.cos(a + 1.6)).toFixed(1), cy: (-26 * Math.sin(a + 1.6)).toFixed(1), rx: 3, ry: 7, fill: '#6a8a3a', transform: `rotate(${(a * 57).toFixed(0)} ${(26 * Math.cos(a + 1.6)).toFixed(1)} ${(-26 * Math.sin(a + 1.6)).toFixed(1)})` })); } s.append(kr);
          let f = null; sbtn(ctx, 'Feuer entzünden', b => { b.disabled = true; f = fackel(ctx, s, 120, 96, 0.9); ctx.cap('Die Sieger in Olympia bekamen keinen Pokal, sondern einen Kranz aus Ölzweigen.'); });
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Ich trainiere viel, weil ich gewinnen will.', a: 0 }, { t: 'Ich gehe in den Chor, weil ich singe gern.', a: 1, fb: 'Richtig: weil ich gern singe.' }, { t: 'Ich gehe zum Training, weil es Spaß macht.', a: 0 }, { t: 'Er kommt nicht, weil er ist krank.', a: 1, fb: 'Richtig: weil er krank ist.' }],
          ok: 'Nach weil: Subjekt vorn, Verb am Ende. Bei zwei Verben steht das konjugierte ganz hinten: weil ich gewinnen will.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
