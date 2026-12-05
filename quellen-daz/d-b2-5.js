BLOCKS = ['Sachtexte erschließen', 'Ein Referat halten', 'Erörtern', 'Gedichte und Balladen', 'Berichten und zitieren', 'Richtig schreiben'];
function HERO(host) { heroWoerter(host, [['brief', 'der Bericht'], ['uhr', 'das Präteritum'], ['handy', 'die indirekte Rede'], ['feuer' in DINGE ? 'feuer' : 'stern', 'der Vesuv'], ['stift', 'das Zitat']], 'Sachlich berichten, was geschehen ist, und genau wiedergeben, was andere gesagt und geschrieben haben.', { oben: '#2a1a1a', unten: '#6a3a2a', berg: true }); }
const ROAD_ALL = [];
/* Der Golf von Neapel mit dem Vesuv, Ansicht von Westen über das Meer (wie von Misenum aus). Der Berg als breites Massiv,
   etwa fünfmal so breit wie hoch (in Wirklichkeit noch flacher). Ausbruch nach dem Bild echter plinianischer Ausbrüche:
   eine nach oben breiter werdende Säule aus quellenden, sonnenbeschienenen Aschewolken, oben ein flacher Schirm, der
   vom Wind weit nach rechts getragen wird, mit dunkler Unterseite; aus ihm hängen weiche, dunkle Schleier von fallender Asche.
   vesuv(ctx, s) liefert ausbruch(q) mit q von 0 bis 1. */
function vesuv(ctx, s, W = 420, H = 170) {
  const defs = sv('defs', {}); s.append(defs);
  const stops = (g, st) => st.forEach(([o, c, a = 1]) => g.append(sv('stop', { offset: o, 'stop-color': c, 'stop-opacity': a })));
  const rad = (st, cx = 0.34, cy = 0.28, r = 0.72) => { const id = gid('p'), g = sv('radialGradient', { id, cx, cy, r }); stops(g, st); defs.append(g); return `url(#${id})`; };
  const lin = (st, x2 = 0, y2 = 1) => { const id = gid('l'), g = sv('linearGradient', { id, x1: 0, y1: 0, x2, y2 }); stops(g, st); defs.append(g); return `url(#${id})`; };
  const weich = (sd) => { const id = gid('f'), f = sv('filter', { id, x: '-20%', y: '-20%', width: '140%', height: '140%' }); f.append(sv('feGaussianBlur', { stdDeviation: sd })); defs.append(f); return `url(#${id})`; };
  s.append(sv('rect', { x: 0, y: 0, width: W, height: H, fill: lin([[0, '#5f8fc4'], [0.55, '#b9cbe0'], [0.78, '#e4dcc8'], [1, '#e9dfc9']]) }));
  /* Halbinsel von Sorrent in der Ferne, dunstig */
  s.append(sv('path', { d: 'M300 128C318 122 334 118 350 113C364 109 376 103 390 104C402 105 412 110 420 112V130H300Z', fill: '#a9b2c2' }));
  /* fallende Asche: weiche Schleier unter dem Schirm, vom Wind nach rechts verweht */
  const regen = sv('g', { opacity: 0, filter: weich(3.2) }); s.append(regen);
  regen.append(sv('path', { d: 'M286 44C318 42 372 40 430 44V132C404 130 370 128 344 130C326 112 304 78 286 44Z', fill: lin([[0, '#5e5953', 0.8], [0.7, '#77716a', 0.45], [1, '#8d8780', 0.1]]) }));
  const R = RND(79);
  for (let i = 0; i < 9; i++) { const x = 300 + i * 14 + R() * 8, w = 6 + R() * 8; regen.append(sv('path', { d: `M${x} 46C${x + 3} 74 ${x + 2 + R() * 4} 100 ${x + 6} ${118 + R() * 10}L${x + 6 + w} ${120 + R() * 8}C${x + w + 4} 96 ${x + w + 2} 72 ${x + w} 46Z`, fill: '#4a4641', opacity: 0.28 + R() * 0.2 })); }
  /* Der Berg */
  const BERG = 'M70 128C104 124 136 116 162 106C182 98 198 90 212 85C222 81 232 79 240 78.5C246 78 252 78 258 79C268 81 280 86 296 94C318 104 344 115 372 122C386 125 398 127 410 128Z';
  s.append(sv('path', { d: BERG, fill: lin([[0, '#93806a'], [0.4, '#736250'], [0.75, '#55473b'], [1, '#43382f']], 1, 0.3) }));
  s.append(sv('path', { d: 'M70 128C104 124 136 117 160 110C186 108 214 112 240 111C266 110 290 110 312 109C338 116 370 124 410 128Z', fill: lin([[0, '#748649'], [0.5, '#56653a'], [1, '#3b4529']], 1, 0), opacity: 0.9 }));
  /* Rinnen und Grate, links vom Licht getroffen; nur auf dem Berg */
  const kid = gid('k'), kp = sv('clipPath', { id: kid }); kp.append(sv('path', { d: BERG })); defs.append(kp); const rinnen = sv('g', { 'clip-path': `url(#${kid})` }); s.append(rinnen);
  for (let i = 0; i < 9; i++) { const a = 226 + i * 6.5 + R() * 3, b = 80.5 + Math.abs(i - 3) * 0.5, c = a + (a - 249) * (0.9 + R() * 0.5), d = 94 + R() * 8, m = (a + c) / 2 + (R() - 0.5) * 4;
    rinnen.append(sv('path', { d: `M${a.toFixed(1)} ${b.toFixed(1)}Q${m.toFixed(1)} ${((b + d) / 2).toFixed(1)} ${c.toFixed(1)} ${d.toFixed(1)}`, stroke: a < 246 ? '#b8a288' : '#2e2620', 'stroke-width': 0.9 - R() * 0.3, opacity: 0.22, fill: 'none', 'stroke-linecap': 'round' })); }
  /* Orte an der Küste: weiße Häuser mit Ziegeldächern */
  [[120, 125], [127, 126], [134, 124.6], [141, 125.6], [322, 122], [330, 123.4], [339, 122.4], [347, 124]].forEach(([x, y], i) => s.append(sv('rect', { x, y: y - 2.4, width: 4 + (i % 2), height: 2.4, fill: '#ece6da' }), sv('rect', { x: x - 0.3, y: y - 3.2, width: 4.6 + (i % 2), height: 0.9, fill: '#b2603e' })));
  /* Meer davor, Lichtstreifen */
  s.append(sv('rect', { x: 0, y: 127, width: W, height: H - 127, fill: lin([[0, '#6a98c4'], [1, '#27527f']]) }));
  for (let i = 0; i < 8; i++) s.append(sv('path', { d: `M${12 + i * 53 + R() * 10} ${133 + (i % 3) * 8}h${14 + R() * 14}`, stroke: '#d6e6f4', 'stroke-width': 0.8, opacity: 0.4, fill: 'none' }));
  /* Wolkenballen in Tönen von dunkel (Fuß der Säule, Schattenseite) bis hell (sonnige Oberseite) */
  const TON = [['#8a8178', '#5a524a', '#332e2a'], ['#a39a90', '#70685f', '#3e3934'], ['#bdb5aa', '#8a8279', '#4c4741'], ['#d6cfc4', '#a39c92', '#5e5953'], ['#ebe6dd', '#bdb6ac', '#75706a']]
    .map(([a, b, c]) => rad([[0, a], [0.5, b], [1, c]]));
  const saeule = sv('g', {}), schirm = sv('g', {}); s.append(saeule, schirm);
  const P = [], ball = (gr, x, y, r, ton, t0, t1, sy = 1) => { const c = sv('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: 0, ry: 0, fill: TON[Math.max(0, Math.min(4, ton))] }); gr.append(c); P.push([c, r, sy, t0, t1]); };
  /* Säule: Hülle wird nach oben breiter (Fuß etwa kraterbreit) und neigt sich leicht mit dem Wind */
  const SB = [];
  for (let i = 0; i < 190; i++) { const u = Math.pow(R(), 0.85), y = 78 - u * 50, mitte = 249 + u * u * 18, halb = 6 + u * 26, x = mitte + (R() * 2 - 1) * halb * 0.85, r = 2.4 + u * 7.5 + R() * 3;
    const licht = (mitte - x) / halb; SB.push([y, x, r, Math.round(u * 2.4 + licht * 1.2 + R() * 0.8), u]); }
  SB.sort((a, b) => a[0] - b[0]).forEach(([y, x, r, ton, u]) => ball(saeule, x, y, r, ton, u * 0.5, u * 0.5 + 0.1));
  /* Schirm: flacher Wolkenschild, nach links nur kurz, nach rechts weit verweht; oben hell, Unterseite dunkel */
  const SC = [];
  for (let i = 0; i < 150; i++) { const v = R(), x = 226 + v * 210 + (R() - 0.5) * 6, oben = 20 - Math.sin(Math.min(1, v * 1.6) * Math.PI / 2) * 8 + v * 6, unten = 44 - v * 2,
      y = oben + R() * (unten - oben), r = 6 + R() * 7 + (1 - v) * 3, tief = (y - oben) / (unten - oben);
    SC.push([y, x, r, Math.round(4 - tief * 3.2 - v * 0.6 + (R() - 0.5)), 0.5 + Math.abs(x - 262) / 210 * 0.42]); }
  SC.sort((a, b) => b[0] - a[0]).forEach(([y, x, r, ton, t0]) => ball(schirm, x, y, r, ton, t0, t0 + 0.12, 0.62));
  /* Glut im Krater */
  const glut = sv('ellipse', { cx: 249, cy: 79, rx: 4.5, ry: 1.2, fill: '#c8502a', opacity: 0 }); s.append(glut);
  /* Dunkel unter dem Schirm: das Licht wird schwächer */
  let Q = 0;
  const zeig = (q, t = 0) => { Q = q; P.forEach(([c, r, sy, t0, t1], i) => { const k = Math.max(0, Math.min(1, (q - t0) / (t1 - t0))), w = 1 + 0.04 * Math.sin(t * 1.1 + i * 2.3) * k;
      c.setAttribute('rx', (r * k * w).toFixed(2)); c.setAttribute('ry', (r * sy * k * w).toFixed(2)); });
    const a = Math.max(0, Math.min(1, (q - 0.7) / 0.3)); regen.setAttribute('opacity', a.toFixed(2)); glut.setAttribute('opacity', q > 0.01 ? 0.55 : 0); };
  zeig(0); loop(ctx, t => { if (Q > 0) zeig(Q, t); });
  return { ausbruch: q => zeig(q) };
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
          const s = board(ctx, 420, 170, 'Der Golf von Neapel mit dem Vesuv: Aus dem Krater steigt eine Säule aus quellenden Aschewolken, oben breitet sie sich wie die Krone einer Pinie aus, der Wind treibt sie nach rechts, darunter fällt Asche; vorn links schaut der junge Plinius vom anderen Ufer zu');
          const V = vesuv(ctx, s);
          s.append(sv('path', { d: 'M0 170V148C30 142 64 140 92 145C112 149 126 158 134 170Z', fill: '#b8986a' }), sv('path', { d: 'M0 150C34 144 66 143 92 147', stroke: '#d8c49a', 'stroke-width': 1.2, fill: 'none', opacity: 0.6 }));
          antikFig(s, 54, 160, 0.5, '#e8e0cc', { hairC: '#3a2414', borte: '#5a7a9a', guertel: '#8a5a2e' }, true);
          sbtn(ctx, 'Ausbruch', b => { b.disabled = true; play(ctx, 6, k => V.ausbruch(k), () => ctx.cap('Die Wolke sah aus wie eine Pinie: ein hoher Stamm und oben eine breite Krone.')); });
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
