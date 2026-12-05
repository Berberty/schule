BLOCKS = ['Sachtexte erschließen', 'Ein Referat halten', 'Erörtern', 'Gedichte und Balladen', 'Berichten und zitieren', 'Richtig schreiben'];
function HERO(host) { heroWoerter(host, [['brief', 'der Bericht'], ['uhr', 'das Präteritum'], ['handy', 'die indirekte Rede'], ['feuer' in DINGE ? 'feuer' : 'stern', 'der Vesuv'], ['stift', 'das Zitat']], 'Sachlich berichten, was geschehen ist, und genau wiedergeben, was andere gesagt und geschrieben haben.', { oben: '#2a1a1a', unten: '#6a3a2a', berg: true }); }
const ROAD_ALL = [];
/* Vulkan; ausbruch(k) lässt die Pinienwolke wachsen */
function vulkan(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  const W = sv('g', {}); W.append(sv('path', { d: 'M-6 0V-60', stroke: '#6a6a72', 'stroke-width': 12, 'stroke-linecap': 'round' }), sv('ellipse', { cx: 0, cy: -70, rx: 60, ry: 18, fill: '#7a7a84' }), sv('ellipse', { cx: -20, cy: -76, rx: 30, ry: 12, fill: '#8a8a94' }), sv('ellipse', { cx: 24, cy: -74, rx: 28, ry: 11, fill: '#6a6a74' }));
  g.append(W, sv('path', { d: 'M-90 40L-14 -4H14L90 40Z', fill: '#5a4a3a' }), sv('path', { d: 'M-14 -4L-8 6L0 0L8 6L14 -4Z', fill: '#ff6a2a' }));
  W.setAttribute('transform', 'translate(0 0) scale(0)'); s.append(g);
  g.ausbruch = q => W.setAttribute('transform', `translate(0 ${(-4 * (1 - q)).toFixed(1)}) scale(${(0.2 + 0.8 * q).toFixed(2)} ${q.toFixed(2)})`); return g;
}
const ALLCOURSE = [
  {
    block: 4, title: 'Sachlich berichten', sub: 'B2 5',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Ein Bericht beantwortet die W-Fragen. Wie ist er geschrieben?',
        how: 'Tippe auf die W-Fragen.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Sechs Kreise mit W-Fragen: Wer? Was? Wann? Wo? Wie? Warum?');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          [['Wer?', 'Wer war beteiligt?'], ['Was?', 'Was ist passiert?'], ['Wann?', 'Wann war es?'], ['Wo?', 'Wo war es?'], ['Wie?', 'Wie lief es ab?'], ['Warum?', 'Warum ist es passiert?']].forEach(([w, z], i) => { const g = sv('g', {}); g.append(sv('circle', { cx: 40 + i * 68, cy: 50, r: 28, fill: '#2a3560', stroke: '#ffc52e', 'stroke-width': 2 })); tx(g, 40 + i * 68, 56, w, 'y').setAttribute('style', 'font:700 14px var(--f-display)'); s.append(g); tap(g, () => sag(z), z); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'sachlich, genau und in der richtigen Reihenfolge', ok: 1 }, { t: 'spannend, mit vielen Gefühlen', fb: 'Das ist eine Erzählung, kein Bericht.' }, { t: 'mit der eigenen Meinung am Anfang', fb: 'Ein Bericht informiert. Die Meinung gehört nicht hinein.' }],
          ok: 'Berichte schreibt man in der Schule zum Beispiel über einen Unfall, einen Ausflug oder ein Experiment.' })
      },
      { id: 'a1', pts: 2,
        q: 'Sachlich oder nicht sachlich?',
        how: 'Lass das Licht in der Turnhalle ausgehen.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Eine Turnhalle mit Lampen; plötzlich geht das Licht aus');
          const H = sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#c8b898', style: 'transition:fill .2s' }); s.append(H, sv('rect', { x: 0, y: 84, width: 420, height: 16, fill: '#a8783a' }));
          const L = [80, 210, 340].map(x => { const c = sv('circle', { cx: x, cy: 16, r: 8, fill: '#fff6c0' }); s.append(c); return c; });
          sbtn(ctx, 'Stromausfall', b => { b.disabled = true; H.setAttribute('fill', '#2a2a36'); L.forEach(c => c.setAttribute('fill', '#4a4a52')); });
          return s;
        },
        ui: Task.classify({ cats: ['sachlich', 'nicht sachlich'],
          items: [{ t: 'Am Dienstag um 9 Uhr fiel in der Turnhalle der Strom aus.', a: 0 }, { t: 'Es war sooo schrecklich!', a: 1, fb: 'Gefühle und Übertreibungen gehören nicht in einen Bericht.' }, { t: 'Ein Elektriker reparierte den Schaden.', a: 0 }, { t: 'Ich dachte, die Welt geht unter.', a: 1, fb: 'Das ist eine Übertreibung.' }, { t: 'Der Sportunterricht endete deshalb früher.', a: 0 }],
          ok: 'Ein Bericht steht meist im Präteritum: fiel, reparierte, endete.' })
      }
    ]
  },
  {
    block: 4, title: 'Das Präteritum', sub: 'B2 5',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Viele wichtige Verben sind unregelmäßig. Ergänze das Präteritum.',
        how: 'Hör dir die Formen an.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Ein Zeitstrahl: gestern links, heute rechts; ein Pfeil springt zurück');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }), sv('path', { d: 'M30 50H390m-12-8l12 8-12 8', stroke: '#9aa4c0', 'stroke-width': 2, fill: 'none' }));
          tx(s, 330, 76, 'heute', 'sm'); tx(s, 100, 76, 'gestern', 'y sm');
          const P = sv('circle', { cx: 330, cy: 50, r: 8, fill: '#ffc52e' }); s.append(P);
          hoer(ctx, 'Formen', ['gehen, ging.', 'kommen, kam.', 'sehen, sah.', 'rufen, rief.']);
          sbtn(ctx, 'Zurück', () => play(ctx, 0.8, k => P.setAttribute('cx', lerp(330, 100, ease(k)).toFixed(1))));
          return s;
        },
        ui: SL({ sym: false,
          html: 'Die Klasse [[0]] am Montag ins Museum. (gehen)<br>Der Bus [[1]] zehn Minuten zu spät. (kommen)<br>Wir [[2]] dort alte Werkzeuge. (sehen)<br>Am Ende [[3]] die Lehrerin alle zusammen. (rufen)',
          chips: [C('a', 'ging'), C('b', 'kam'), C('c', 'sahen'), C('d', 'rief'), C('e', 'gehte'), C('f', 'kommte')], want: ['a', 'b', 'c', 'd'],
          ok: 'Unregelmäßige Verben ändern oft den Vokal: gehen – ging, kommen – kam, sehen – sah. „gehte“ und „kommte“ gibt es nicht.' })
      }
    ]
  },
  {
    block: 4, title: 'Wiedergeben, was andere sagen', sub: 'B2 5',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Der Direktor sagt: „Die Turnhalle ist geschlossen.“ Wie steht das in einem Bericht?',
        how: 'Hör die Durchsage.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Ein Lautsprecher an der Wand; eine Sprechblase mit der Durchsage');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }), sv('path', { d: 'M40 40h16l20-16v52l-20-16H40Z', fill: '#9aa4c0' }), sv('path', { d: 'M86 36q10 14 0 28M96 28q16 22 0 44', stroke: '#9aa4c0', 'stroke-width': 3, fill: 'none' }));
          blase(s, 130, 30, 260, 40, { text: 'Die Turnhalle ist geschlossen.', size: 15, zipfel: 20 });
          hoer(ctx, 'Durchsage', 'Achtung, eine Durchsage: Die Turnhalle ist heute geschlossen.');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Direktor sagte, die Turnhalle sei geschlossen.', ok: 1 }, { t: 'Der Direktor sagte, die Turnhalle ist geschlossen.', fb: 'Das hört man oft im Gespräch. Im geschriebenen Bericht verwendet man den Konjunktiv I.' }, { t: 'Die Turnhalle war wirklich geschlossen.', fb: 'Hier fehlt, wer es gesagt hat.' }],
          ok: 'Der Konjunktiv I zeigt: Das hat jemand anderes gesagt. Zeitungen verwenden ihn ständig.' })
      },
      { id: 'c1', pts: 2,
        q: 'Direkte Rede → indirekte Rede. Was passt?',
        how: 'Tippe auf die Sprechblasen.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Zwei Sprechblasen; aus der einen wird eine Notiz im Block');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }));
          const b = blase(s, 30, 22, 150, 40, { text: '„Ich komme.“', size: 15, zipfel: 30 });
          s.append(sv('path', { d: 'M196 44h40m-10-8l10 8-10 8', stroke: '#ffc52e', 'stroke-width': 3, fill: 'none' }), sv('rect', { x: 250, y: 18, width: 150, height: 52, rx: 4, fill: '#f4f1e8' }));
          tx(s, 325, 50, 'er komme', 'ink').setAttribute('style', 'font:700 15px var(--f-body);fill:#1a2a6a');
          tap(b, () => sag(['Ich komme.', 'Er sagt, er komme.']), 'Sprechblase');
          return s;
        },
        ui: Task.match({
          pairs: [['„Ich komme morgen.“', 'er komme morgen'], ['„Das Museum ist geschlossen.“', 'das Museum sei geschlossen'], ['„Ich kann nicht kommen.“', 'sie könne nicht kommen'], ['„Ich weiß es nicht.“', 'er wisse es nicht'], ['„Ich habe keine Zeit.“', 'sie habe keine Zeit']],
          ok: 'Konjunktiv I: Stamm + -e: komm-e, könn-e, wiss-e, hab-e. Ganz besonders: sein → er sei.' })
      }
    ]
  },
  {
    block: 4, title: 'Ein Augenzeuge: Plinius', sub: 'B2 5',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Lies. Warum ist der Brief von Plinius so wertvoll?',
        how: 'Lass den Vulkan ausbrechen. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Ein Vulkan am Meer bricht aus; über ihm wächst eine Wolke in Form eines Baumes mit hohem Stamm und breiter Krone; vorn links schaut der junge Plinius vom anderen Ufer zu');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: linDef(s, gid('w'), '#8ab8e8', '#e8d8b0') }), sv('rect', { x: 0, y: 108, width: 420, height: 22, fill: '#2a6aa8' }));
          const V = vulkan(s, 220, 88, 1);
          s.append(sv('path', { d: 'M0 130V113Q50 106 96 111Q112 114 120 130Z', fill: '#b89a66' }));
          antikFig(s, 50, 124, 0.42, '#e8e0cc', { hairC: '#3a2414', borte: '#5a7a9a', guertel: '#8a5a2e' }, true);
          sbtn(ctx, 'Ausbruch', b => { b.disabled = true; play(ctx, 3, k => V.ausbruch(ease(k)), () => ctx.cap('Die Wolke sah aus wie eine Pinie.')); });
          deText(ctx, ['Im Jahr 79 nach Christus brach der Vesuv in Italien aus. Die Stadt Pompeji wurde unter Asche begraben.', 'Der junge Plinius sah den Ausbruch aus der Ferne. Später schrieb er dem Geschichtsschreiber Tacitus, was er gesehen hatte.', 'Er berichtete, die Wolke habe ausgesehen wie eine Pinie: ein hoher Stamm und oben eine breite Krone.']);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er ist der Bericht eines Augenzeugen.', ok: 1 }, { t: 'Er ist besonders spannend erfunden.', fb: 'Plinius hat nichts erfunden: Er hat beschrieben, was er sah.' }, { t: 'Er ist sehr kurz.', fb: 'Die Länge macht ihn nicht wertvoll.' }],
          ok: 'Bis heute nennen Vulkanforscher solche Ausbrüche „plinianisch“ – nach dem Mann, der genau berichtet hat. Achte auf den Konjunktiv I: „die Wolke habe ausgesehen“.' })
      },
      { id: 'd2', pts: 2,
        q: 'Wie zitierst du richtig in einem Referat oder Bericht?',
        how: 'Denk an Anführungszeichen und Quelle.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Große Anführungszeichen unten und oben, dazwischen eine Lücke für das Zitat');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }));
          const a = tx(s, 70, 78, '„', 'y'), b = tx(s, 350, 40, '“', 'y'); [a, b].forEach(t => t.setAttribute('style', 'font:700 64px var(--f-display)'));
          s.append(sv('path', { d: 'M120 46h200', stroke: '#9aa4c0', 'stroke-width': 3, 'stroke-dasharray': '6 6' }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Worte genau übernehmen, in Anführungszeichen setzen und die Quelle angeben', ok: 1 }, { t: 'die Worte etwas verbessern und als eigene ausgeben', fb: 'Fremde Worte als eigene ausgeben ist unehrlich – man nennt das ein Plagiat.' }, { t: 'nur „aus dem Internet“ dazuschreiben', fb: 'Die Quelle muss man finden können: Autor, Titel, Jahr, bei Internetseiten die Adresse.' }],
          ok: 'Beim Zitieren gilt: wörtlich, gekennzeichnet, mit Quelle. Wer etwas mit eigenen Worten wiedergibt, nennt die Quelle trotzdem.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
