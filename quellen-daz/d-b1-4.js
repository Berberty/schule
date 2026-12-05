BLOCKS = ['Arbeitsaufträge verstehen', 'Sprache in Mathematik und Physik', 'Meinung sagen', 'Fabeln und Mythen lesen', 'Wörter bauen', 'Bewerbung und Formulare', 'Sprachen vergleichen'];
function HERO(host) { heroWoerter(host, [['buch', 'die Fabel'], ['stern', 'der Mythos'], ['apfel', 'König Midas'], ['herz', 'die Lehre'], ['schluessel', 'Schlüsselwörter']], 'Fabeln nach Äsop und griechische Mythen: Was wollen sie uns sagen?', { oben: '#2a2a5a', unten: '#c8a870' }); }
const ROAD_ALL = [];
/* Fuchs (Tier), Blick nach rechts, Pfoten auf y = 0 */
function fuchs(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), c = '#e8782a', d = '#8a3a10';
  const sw = sv('g', {}); sw.append(sv('path', { d: 'M-30 -20C-50 -26 -62 -14 -60 -2C-50 -10 -40 -10 -30 -12Z', fill: c, stroke: d }), sv('path', { d: 'M-60 -2C-62 -8 -60 -12 -56 -14C-56 -8 -54 -6 -60 -2Z', fill: '#fff' })); g.append(sw);
  g.append(sv('ellipse', { cx: -6, cy: -20, rx: 26, ry: 12, fill: c, stroke: d }), sv('path', { d: 'M-22 -10v10M-14 -10v10M4 -10v10M12 -10v10', stroke: d, 'stroke-width': 4, 'stroke-linecap': 'round' }));
  g.append(sv('path', { d: 'M14 -26L22 -44L28 -32L36 -42L36 -26C40 -24 46 -22 48 -18L34 -14C28 -14 20 -18 14 -26Z', fill: c, stroke: d }), sv('path', { d: 'M34 -16L48 -18', stroke: '#fff', 'stroke-width': 3 }), sv('circle', { cx: 32, cy: -26, r: 1.8, fill: '#1a1a22' }), sv('circle', { cx: 48, cy: -18, r: 2, fill: '#1a1a22' }));
  s.append(g); g.sw = sw; return g;
}
function trauben(s, x, y, k = 1, col = '#7a3a8a') { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M0 -14V-26', stroke: '#6b4422', 'stroke-width': 2 }), sv('path', { d: 'M0 -22C8 -30 18 -26 20 -20C12 -18 6 -18 0 -22Z', fill: '#4f8a3a' })); [[-8, -10], [0, -12], [8, -10], [-4, -2], [4, -2], [0, 6], [-8, 4], [8, 4], [0, 14]].forEach(([a, b]) => g.append(sv('circle', { cx: a, cy: b, r: 5, fill: col, stroke: '#4a1a5a', 'stroke-width': 0.8 }))); s.append(g); return g; }

const ALLCOURSE = [
  {
    block: 3, title: 'Was ist eine Fabel?', sub: 'B1 4',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'In einer Fabel sprechen und handeln …?',
        how: 'Lass den Fuchs auftreten.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Eine kleine Bühne mit Vorhang; ein Fuchs kommt herein und eine Sprechblase erscheint');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#1a1230' }), sv('rect', { x: 0, y: 112, width: 420, height: 28, fill: '#5a3a24' }));
          [[0, 1], [420, -1]].forEach(([x, d]) => s.append(sv('path', { d: `M${x} 0H${x + d * 60}C${x + d * 50} 50 ${x + d * 70} 90 ${x + d * 56} 112H${x}Z`, fill: '#7a1a2a' })));
          const f = fuchs(s, -60, 112, 1.2), bl = blase(s, 210, 18, 170, 34, { text: 'Ich bin schlau!', size: 15, zipfel: 30 }); bl.setAttribute('opacity', 0);
          loop(ctx, t => f.sw.setAttribute('transform', `rotate(${(8 * Math.sin(t * 4)).toFixed(1)} -30 -16)`));
          sbtn(ctx, 'Auftritt', b => { b.disabled = true; play(ctx, 1.6, k => f.setAttribute('transform', `translate(${lerp(-60, 160, k).toFixed(1)} 112) scale(1.2)`), () => { bl.setAttribute('opacity', 1); sag('Ich bin schlau!'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Tiere, die sich wie Menschen verhalten', ok: 1 }, { t: 'nur Könige und Königinnen', fb: 'Das ist eher im Märchen so.' }, { t: 'Götter und Helden', fb: 'Das ist im Mythos so.' }],
          ok: 'In der Fabel stehen Tiere für menschliche Eigenschaften. Am Ende steht oft eine Lehre.' })
      },
      { id: 'a1', pts: 2,
        q: 'In Fabeln hat jedes Tier eine typische Eigenschaft. Welche?',
        how: 'Tippe auf die Tierkarten.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Fünf Karten mit Tiernamen: Fuchs, Löwe, Ameise, Esel, Rabe');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          [['Fuchs', 'Der Fuchs ist schlau.'], ['Löwe', 'Der Löwe ist stark und mächtig.'], ['Ameise', 'Die Ameise ist fleißig.'], ['Esel', 'Der Esel ist stur.'], ['Rabe', 'Der Rabe ist eitel.']].forEach(([n, z], i) => { const g = sv('g', { style: 'transition:transform .3s' }); g.append(sv('rect', { x: 14 + i * 80, y: 24, width: 72, height: 72, rx: 10, fill: '#2a3560', stroke: '#ff8a4c', 'stroke-width': 1.8 })); const t = tx(g, 50 + i * 80, 66, n, ''); t.setAttribute('style', 'font:700 15px var(--f-body)'); s.append(g); tap(g, () => { sag(z); g.style.transform = 'translateY(-4px)'; ctx.later(() => { g.style.transform = ''; }, 250); }, n); });
          return s;
        },
        ui: Task.match({
          pairs: [['der Fuchs', 'schlau'], ['der Löwe', 'stark und mächtig'], ['die Ameise', 'fleißig'], ['der Esel', 'stur'], ['der Rabe', 'eitel']],
          ok: 'Viele Fabeln stammen von dem Griechen Äsop. Sie werden seit mehr als 2500 Jahren erzählt.' })
      }
    ]
  },
  {
    block: 3, title: 'Der Fuchs und die Trauben', sub: 'B1 4',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Eine Fabel, frei nach Äsop. Lies. Richtig oder falsch?',
        how: 'Lass den Fuchs springen. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Ein Weinstock an einer Mauer; hoch oben hängen Trauben; ein Fuchs springt mehrmals und erreicht sie nicht, dann geht er weg');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: linDef(s, gid('w'), '#4a86c8', '#e8d8b0') }), sv('rect', { x: 0, y: 104, width: 420, height: 16, fill: '#8a7a4a' }), sv('rect', { x: 230, y: 20, width: 190, height: 84, fill: '#c8b898' }), sv('path', { d: 'M240 30C280 26 320 34 410 28', stroke: '#4f6a2a', 'stroke-width': 4, fill: 'none' }));
          trauben(s, 290, 44, 1); trauben(s, 360, 40, 0.9);
          const f = fuchs(s, 150, 104, 1);
          sbtn(ctx, 'Springen', b => { b.disabled = true; play(ctx, 4, k => { const n = Math.min(2, Math.floor(k * 3.4)), q = (k * 3.4) % 1, weg = k > 0.88 ? (k - 0.88) / 0.12 : 0; f.setAttribute('transform', weg ? `translate(${(150 - 200 * weg).toFixed(1)} 104) scale(-1 1)` : `translate(${150 + n * 30} ${(104 - 50 * Math.sin(Math.PI * q)).toFixed(1)})`); }, () => { ctx.cap('„Die sind mir sowieso zu sauer!“'); sag('Die sind mir sowieso zu sauer!'); }); });
          deText(ctx, ['Ein hungriger Fuchs sah hoch an einer Mauer süße Trauben.', 'Er sprang dreimal, aber er erreichte sie nicht.', 'Da drehte er sich um und sagte: „Die sind mir sowieso zu sauer!“']);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Der Fuchs war hungrig.', a: 0 }, { t: 'Der Fuchs bekam die Trauben.', a: 1, fb: 'Er erreichte sie nicht.' }, { t: 'Der Fuchs sagte, die Trauben seien sauer.', a: 0 }, { t: 'Der Fuchs probierte die Trauben.', a: 1, fb: 'Er probierte sie nie; er behauptete nur, sie seien sauer.' }],
          ok: 'Der Fuchs hat die Trauben nie probiert. Er weiß gar nicht, ob sie sauer sind.' })
      },
      { id: 'b2', pts: 2,
        q: 'Was will die Fabel uns sagen?',
        how: 'Denk an den Fuchs.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Der Fuchs geht davon, hinter ihm hängen die Trauben');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: linDef(s, gid('w'), '#e8a46a', '#4a86c8') }), sv('rect', { x: 0, y: 86, width: 420, height: 14, fill: '#8a7a4a' }));
          trauben(s, 340, 34, 1); const f = fuchs(s, 0, 86, 0.9);
          loop(ctx, t => f.setAttribute('transform', `translate(${(220 - (t * 30) % 260).toFixed(1)} 86) scale(-0.9 0.9)`));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer etwas nicht bekommt, redet es oft schlecht.', ok: 1 }, { t: 'Trauben sind immer sauer.', fb: 'Es geht nicht wirklich um Trauben.' }, { t: 'Füchse können nicht springen.', fb: 'Die Tiere stehen für Menschen.' }],
          ok: 'Darum sagt man bis heute über jemanden, der so redet: „Die Trauben hängen ihm zu hoch.“' })
      }
    ]
  },
  {
    block: 3, title: 'König Midas', sub: 'B1 4',
    steps: [
      { id: 'c1', pts: 2,
        q: 'Ein griechischer Mythos. Lies. Was ist die Lehre?',
        how: 'Tippe auf die Dinge auf dem Tisch. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Tisch mit Apfel, Brot und Becher; wird etwas angetippt, wird es zu Gold');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#3a2a1a' }), sv('rect', { x: 40, y: 80, width: 340, height: 10, fill: '#8a5a2c' }));
          krone0(s, 370, 26);
          [['apfel', 110], ['brot', 210], ['wasser', 310]].forEach(([a, x]) => { const g = ding(s, a, x, 56, 0.9); tap(g, () => { g.querySelectorAll('path,ellipse,circle,rect').forEach(e => { if (e.getAttribute('fill') && e.getAttribute('fill') !== 'none') e.setAttribute('fill', '#e8c060'); }); g.style.filter = 'drop-shadow(0 0 8px #ffc52e)'; sag('Gold!'); }, a); });
          deText(ctx, ['König Midas durfte sich etwas wünschen: „Alles, was ich berühre, soll zu Gold werden!“', 'Zuerst freute er sich. Doch dann wurde auch sein Brot zu Gold, und er konnte nicht mehr essen.', 'Da bat er den Gott Dionysos, den Wunsch zurückzunehmen.']);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zu viel Gier macht unglücklich.', ok: 1 }, { t: 'Gold ist das Wichtigste.', fb: 'Midas merkt gerade, dass Gold nicht alles ist.' }, { t: 'Man soll keine Äpfel essen.', fb: 'Es geht um den Wunsch, nicht um den Apfel.' }],
          ok: 'Über sehr erfolgreiche Menschen sagt man bis heute: „Alles, was er anfasst, wird zu Gold.“ Auf Englisch heißt das „the Midas touch“.' })
      }
    ]
  },
  {
    block: 3, title: 'Lesestrategien', sub: 'B1 4',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Was hilft dir vor dem Lesen eines Textes?',
        how: 'Schau dir die Überschrift an.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Eine Buchseite: Die Überschrift und das Bild leuchten auf, der Text darunter ist noch verschwommen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }), sv('rect', { x: 110, y: 8, width: 200, height: 106, rx: 4, fill: '#f4ecd8' }));
          const h = tx(s, 210, 30, 'König Midas', 'ink'); h.setAttribute('style', 'font:700 16px var(--f-display);fill:#5a2a1a'); const bild = krone0(s, 160, 64); for (let i = 0; i < 5; i++) s.append(sv('path', { d: `M200 ${50 + i * 12}h${92 - (i % 2) * 20}`, stroke: '#9a8a6a', 'stroke-width': 3, opacity: 0.4 }));
          let an = 0; loop(ctx, t => { h.style.filter = an ? `drop-shadow(0 0 ${(4 + 3 * Math.sin(t * 4)).toFixed(1)}px #ffc52e)` : ''; });
          sbtn(ctx, 'Überschrift und Bild', b => { b.disabled = true; an = 1; ctx.cap('König, Krone: Worum geht es wohl?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Überschrift und Bild ansehen und überlegen, worum es geht', ok: 1 }, { t: 'Sofort jedes Wort im Wörterbuch nachschlagen', fb: 'Das kostet viel Zeit. Erst einmal das Ganze verstehen.' }, { t: 'Den Text gar nicht lesen', fb: 'Lesen gehört dazu.' }],
          ok: 'Vor dem Lesen: Überschrift, Bilder, erstes Wort ansehen. Während des Lesens: Schlüsselwörter markieren. Danach: W-Fragen beantworten.' })
      },
      { id: 'd1', pts: 2,
        q: 'Beantworte die W-Fragen zum Mythos von König Midas.',
        how: 'Tippe auf die Fragezeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Vier Fragezeichen: wer, was, warum, wen; beim Antippen hört man die Frage');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          [['Wer?', 'Wer ist die Hauptfigur?'], ['Was?', 'Was wünschte er sich?'], ['Warum?', 'Warum war er unglücklich?'], ['Wen?', 'Wen bat er um Hilfe?']].forEach(([w, z], i) => { const g = sv('g', {}); g.append(sv('circle', { cx: 60 + i * 100, cy: 50, r: 34, fill: '#2a3560', stroke: '#ffc52e', 'stroke-width': 2 })); const t = tx(g, 60 + i * 100, 57, w, 'y'); t.setAttribute('style', 'font:700 18px var(--f-display)'); s.append(g); tap(g, () => sag(z), z); });
          return s;
        },
        ui: Task.match({
          pairs: [['Wer ist die Hauptfigur?', 'König Midas'], ['Was wünschte er sich?', 'Alles soll zu Gold werden.'], ['Warum war er unglücklich?', 'Er konnte nichts mehr essen.'], ['Wen bat er um Hilfe?', 'den Gott Dionysos']],
          ok: 'Wer, was, wann, wo, warum, wie: Wer diese Fragen beantworten kann, hat den Text verstanden.' })
      }
    ]
  },
  {
    block: 3, title: 'Max und Moritz: eine Lehre von 1865', sub: 'B1 4',
    steps: [
      { id: 'e1', pts: 2,
        q: 'Lies. Was sollten Kinder um 1865 aus dieser Geschichte lernen?',
        how: 'Lass die Mühle laufen. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Dorf mit Wassermühle; Max und Moritz stehen am Bach, das Mühlrad dreht sich');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('w'), '#8ab8e8', '#eef2e0') }), sv('path', { d: 'M0 120 Q210 112 420 120 V150 H0Z', fill: '#7a9a4a' }));
          s.append(sv('path', { d: 'M250 150C270 136 300 130 340 132C370 134 400 138 420 136V150Z', fill: '#4a86c8' }));
          const m = sv('g', {}); m.append(sv('rect', { x: 300, y: 70, width: 80, height: 56, fill: '#d8c8a8', stroke: '#8a7a5a' }), sv('path', { d: 'M292 72L340 40L388 72Z', fill: '#8a4a34' }), sv('rect', { x: 330, y: 98, width: 16, height: 28, fill: '#6b4422' })); s.append(m);
          const rad = sv('g', {}); for (let i = 0; i < 8; i++) rad.append(sv('path', { d: `M0 0L${(26 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(26 * Math.sin(i * Math.PI / 4)).toFixed(1)}`, stroke: '#6b4422', 'stroke-width': 3 }));
          rad.append(sv('circle', { r: 26, fill: 'none', stroke: '#6b4422', 'stroke-width': 3 }), sv('circle', { r: 4, fill: '#4a3018' })); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; rad.append(sv('path', { d: `M${(25 * Math.cos(a)).toFixed(1)} ${(25 * Math.sin(a)).toFixed(1)}L${(33 * Math.cos(a)).toFixed(1)} ${(33 * Math.sin(a)).toFixed(1)}`, stroke: '#7a5030', 'stroke-width': 4 })); } s.append(rad, sv('rect', { x: 286, y: 108, width: 18, height: 6, fill: '#4a3018' }));
          let an = 0, w = 0; rad.setAttribute('transform', 'translate(292 112)'); loop(ctx, t => { w += an * 0.6; rad.setAttribute('transform', `translate(292 112) rotate(${w.toFixed(1)})`); });
          maxMoritz(s, [120, 140, 1.75], [176, 134, 1.68], { armR: 'locker', tilt: -3 }, { armL: 'tasche', tilt: 5 });
          sbtn(ctx, 'Mühle', b => { b.disabled = true; an = 1; });
          deText(ctx, ['Max und Moritz spielen allen Leuten im Dorf böse Streiche.', 'Am Ende werden sie sehr hart bestraft. Das ganze Dorf ist froh darüber.', 'Wilhelm Busch erzählt das 1865 in Versen und Bildern.']);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer Böses tut, wird bestraft.', ok: 1 }, { t: 'Streiche machen ist mutig.', fb: 'Das Ende der Geschichte zeigt etwas anderes.' }, { t: 'Erwachsene haben immer Unrecht.', fb: 'In der Geschichte leiden die Leute im Dorf unter den Streichen.' }],
          ok: 'So dachte man damals über Erziehung: streng und mit harten Strafen. Busch erzählt das mit viel Witz – vielleicht auch mit Spott. Heute weiß man: Kinder lernen besser ohne Angst und ohne Gewalt.' })
      }
    ]
  }
];
/* kleine Krone als Bild */
function krone0(s, x, y) { const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('path', { d: 'M-20 10L-23 -12L-10 -2L0 -18L10 -2L23 -12L20 10Z', fill: '#e8c060', stroke: '#8a6a1c', 'stroke-width': 1.5 }), sv('circle', { cx: 0, cy: 3, r: 3, fill: '#c0304a' })); s.append(g); return g; }
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
