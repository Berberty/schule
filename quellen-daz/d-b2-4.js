BLOCKS = ['Sachtexte erschließen', 'Ein Referat halten', 'Erörtern', 'Gedichte und Balladen', 'Berichten und zitieren', 'Richtig schreiben'];
function HERO(host) { heroWoerter(host, [['stern', 'der Reim'], ['herz', 'der Rhythmus'], ['welle', 'die Ballade'], ['tanne', 'die Wipfel'], ['buch', 'Goethe']], 'Gedichte hören und verstehen: Reim, Rhythmus, Ballade – und eines der berühmtesten deutschen Gedichte.', { oben: '#0e1430', unten: '#2a3a6a', nacht: true, berg: true }); }
const ROAD_ALL = [];
const NACHTLIED = ['Über allen Gipfeln', 'Ist Ruh,', 'In allen Wipfeln', 'Spürest du', 'Kaum einen Hauch;', 'Die Vögelein schweigen im Walde.', 'Warte nur, balde', 'Ruhest du auch.'];
const ERLKOENIG = ['Wer reitet so spät durch Nacht und Wind?', 'Es ist der Vater mit seinem Kind;', 'Er hat den Knaben wohl in dem Arm,', 'Er fasst ihn sicher, er hält ihn warm.'];
/* Nachtwald mit Mond; Bäume neigen sich mit wind(k) */
function nachtwald(ctx, s, w, h) {
  s.append(sv('rect', { x: 0, y: 0, width: w, height: h, fill: linDef(s, gid('n'), '#0a0e24', '#1e2a52') }), sv('circle', { cx: w - 50, cy: 28, r: 16, fill: '#f4ecc8' }));
  const B = []; for (let i = 0; i < 7; i++) { const x = 20 + i * (w - 40) / 6, g = sv('g', { transform: `translate(${x} ${h})` }); g.append(sv('path', { d: 'M-16 0L0 -56L16 0Z', fill: '#0e1a1e' }), sv('path', { d: 'M-12 -24L0 -70L12 -24Z', fill: '#12221e' })); s.append(g); B.push([g, x]); }
  return k => B.forEach(([g, x], i) => g.setAttribute('transform', `translate(${x} ${h}) skewX(${(k * (6 + 3 * Math.sin(i))).toFixed(1)})`));
}
const ALLCOURSE = [
  {
    block: 3, title: 'Reime', sub: 'B2 4',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Was reimt sich auf „Nacht“?',
        how: 'Tippe auf die Sterne.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Nachthimmel mit drei Sternen; beim Antippen hört man ein Wort');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#0e1430' }));
          const n = tx(s, 70, 64, 'die Nacht', 'y'); n.setAttribute('style', 'font:700 20px var(--f-display)');
          [['lacht', 200, 40], ['Licht', 280, 74], ['Nachbar', 360, 36]].forEach(([w, x, y]) => { const g = sv('g', {}); g.append(sv('path', { d: starPath(x, y, 16, 7, 5), fill: '#ffc52e' })); tx(g, x, y + 32, w, 'sm'); s.append(g); tap(g, () => sag(['die Nacht', w]), w); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'lacht', ok: 1 }, { t: 'Licht', fb: 'Der Vokal ist anders: i statt a.' }, { t: 'Nachbar', fb: 'Gleicher Anfang, aber ein Reim braucht das gleiche Ende.' }],
          ok: 'Ein Reim: Ab dem letzten betonten Vokal klingt alles gleich. N-acht – l-acht.' })
      },
      { id: 'a1', pts: 2,
        q: 'Reimt sich das?',
        how: 'Hör genau hin.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Zwei Glocken, die gleich oder verschieden klingen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#0e1430' }));
          [140, 280].forEach(x => s.append(sv('path', { d: `M${x - 26} 70c0-30 8-48 26-48s26 18 26 48Z`, fill: '#e8c060', stroke: '#8a6a1c', 'stroke-width': 2 }), sv('circle', { cx: x, cy: 74, r: 6, fill: '#8a6a1c' })));
          hoer(ctx, 'Wortpaare', ['Wind, Kind.', 'Arm, warm.', 'Ruh, Hauch.']);
          return s;
        },
        ui: Task.classify({ cats: ['reimt sich', 'reimt sich nicht'],
          items: [{ t: 'Wind – Kind', a: 0 }, { t: 'Arm – warm', a: 0 }, { t: 'Gipfeln – Wipfeln', a: 0 }, { t: 'Ruh – Hauch', a: 1, fb: 'u und au klingen verschieden.' }, { t: 'Walde – balde', a: 0 }, { t: 'Sohn – Sonne', a: 1, fb: 'Das o ist einmal lang, einmal kurz – und das Ende ist anders.' }],
          ok: 'Alle Reimpaare stammen aus zwei Gedichten von Johann Wolfgang von Goethe (1749–1832). Gleich lernst du sie kennen.' })
      }
    ]
  },
  {
    block: 3, title: 'Rhythmus und Ballade', sub: 'B2 4',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Der erste Vers des „Erlkönig“ von Goethe. Wie viele betonte Silben hat er?',
        how: 'Lass das Pferd galoppieren und zähl mit.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Nachtwald im Sturm; darunter die Silben des Verses, die betonten leuchten im Galopp-Takt auf');
          const wind = nachtwald(ctx, s, 420, 70); s.append(sv('rect', { x: 0, y: 70, width: 420, height: 40, fill: '#121a36' }));
          const SIL = [['Wer', 0], ['rei', 1], ['tet', 0], ['so', 0], ['spät', 1], ['durch', 0], ['Nacht', 1], ['und', 0], ['Wind?', 1]];
          const T = SIL.map(([w, b], i) => { const t = tx(s, 30 + i * 45, 96, w, b ? '' : 'dim'); t.setAttribute('style', `font:${b ? 800 : 500} 16px var(--f-body)`); return [t, b]; });
          loop(ctx, t => wind(Math.sin(t * 2)));
          sbtn(ctx, 'Galopp', b => { b.disabled = true; sag(ERLKOENIG[0], 0.75); let i = 0; const tick = () => { if (i >= T.length) { b.disabled = false; return; } const [t, h] = T[i]; if (h) { t.style.fill = '#ffc52e'; ctx.later(() => t.style.fill = '', 260); } i++; ctx.later(tick, 260); }; tick(); });
          return s;
        },
        ui: Task.num({ sym: 'betonte Silben', post: '', v: 4, tol: 0, nopm: true, diag: v => v === 9 ? 'Das sind alle Silben. Zähle nur die betonten: rei – spät – Nacht – Wind.' : null,
          ok: 'Vier Hebungen pro Vers: Der Rhythmus klingt wie ein galoppierendes Pferd. Die Form passt zum Inhalt – ein nächtlicher Ritt.' })
      },
      { id: 'b2', pts: 2,
        q: 'Lies die erste Strophe. Was ist typisch für eine Ballade?',
        how: 'Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Ein Nachtwald im Wind');
          const wind = nachtwald(ctx, s, 420, 80); loop(ctx, t => wind(Math.sin(t * 2.4)));
          deText(ctx, ERLKOENIG);
          ctx.cap('Johann Wolfgang von Goethe: Erlkönig (1782), 1. Strophe');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie erzählt in Versen eine spannende Geschichte.', ok: 1 }, { t: 'Sie reimt sich nie.', fb: 'Diese Strophe hat sogar sehr deutliche Reime: Wind – Kind, Arm – warm.' }, { t: 'Sie ist immer lustig.', fb: 'Der „Erlkönig“ ist eher unheimlich.' }],
          ok: 'Eine Ballade verbindet Gedicht (Verse, Reime), Erzählung (Handlung) und Drama (Figuren sprechen). Im „Erlkönig“ sprechen Vater, Sohn und der geheimnisvolle Erlkönig.' })
      }
    ]
  },
  {
    block: 3, title: 'Über allen Gipfeln', sub: 'B2 4',
    steps: [
      { id: 'c1', pts: 2,
        q: 'Goethe schrieb dieses Gedicht 1780, wohl an die Wand einer Hütte auf einem Berg. Welche Stimmung hat es?',
        how: 'Lass es Abend werden. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Berggipfel und Baumwipfel im Abendlicht; es wird langsam dunkel und still');
          const H = sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#e8a46a', style: 'transition:fill 3s' }); s.append(H);
          berge(s, 70, '#4a4a6a'); for (let i = 0; i < 12; i++) s.append(sv('path', { d: `M${10 + i * 36} 100l12-34 12 34Z`, fill: '#1a3a2a' }));
          const M = sv('circle', { cx: 360, cy: 24, r: 10, fill: '#f4ecc8', opacity: 0, style: 'transition:opacity 3s' }); s.append(M);
          sbtn(ctx, 'Abend', b => { b.disabled = true; H.setAttribute('fill', '#1a1e40'); M.setAttribute('opacity', 1); ctx.later(() => sag(NACHTLIED.join(' '), 0.7), 1500); });
          deText(ctx, NACHTLIED);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'ruhig und still', ok: 1 }, { t: 'fröhlich und laut', fb: 'Die Vögel schweigen, kein Wind weht.' }, { t: 'wütend', fb: 'Kein Wort im Gedicht klingt wütend.' }],
          ok: 'Der Titel lautet „Ein Gleiches“; bekannt ist es als „Wandrers Nachtlied“. Es gilt als eines der schönsten Gedichte in deutscher Sprache.' })
      },
      { id: 'c2', pts: 2,
        q: 'Was bedeuten die Wörter im Gedicht?',
        how: 'Zeig Gipfel und Wipfel.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Berg mit Gipfel und ein Baum mit Wipfel, jeweils mit Pfeil beschriftet');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#1a1e40' }), sv('path', { d: 'M40 110L130 24L220 110Z', fill: '#5a5a7a' }), sv('path', { d: 'M112 41L130 24L148 41L138 38L130 44L122 38Z', fill: '#eef2fb' }));
          const T = sv('g', {}); T.append(sv('rect', { x: 316, y: 76, width: 8, height: 34, fill: '#6b4422' }), sv('path', { d: 'M290 86L320 20L350 86Z', fill: '#2a6a3a' })); s.append(T);
          const a = tx(s, 152, 30, '', 'y'), b = tx(s, 356, 30, '', 'y'); a.setAttribute('text-anchor', 'start'); b.setAttribute('text-anchor', 'start');
          sbtn(ctx, 'Gipfel', () => { a.textContent = '← der Gipfel'; sag('der Gipfel: die Spitze des Berges'); });
          sbtn(ctx, 'Wipfel', () => { b.textContent = '← der Wipfel'; sag('der Wipfel: die Spitze des Baumes'); });
          return s;
        },
        ui: Task.match({
          pairs: [['der Gipfel', 'die Spitze des Berges'], ['der Wipfel', 'die Spitze des Baumes'], ['der Hauch', 'ein ganz leichter Wind'], ['die Vögelein', 'kleine Vögel'], ['balde', 'bald (alte Form)']],
          ok: '„Spürest“ und „balde“ sind alte Formen. Dichter verändern Wörter oft, damit Reim und Rhythmus passen.' })
      }
    ]
  },
  {
    block: 3, title: 'Form und Deutung', sub: 'B2 4',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Gipfeln – Ruh – Wipfeln – du: Welches Reimschema ist das?',
        how: 'Färbe die Reime.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Die ersten vier Verse des Gedichts; die Reimwörter bekommen Farben: a, b, a, b');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const Z = NACHTLIED.slice(0, 4).map((z, i) => { const t = tx(s, 70, 26 + i * 26, z, ''); t.setAttribute('text-anchor', 'start'); t.setAttribute('style', 'font:600 16px var(--f-body)'); const r = tx(s, 300, 26 + i * 26, '', 'y'); r.setAttribute('style', 'font:700 18px var(--f-display)'); return [t, r]; });
          sbtn(ctx, 'Färben', b => { b.disabled = true; Z.forEach(([t, r], i) => ctx.later(() => { t.style.fill = i % 2 ? '#5aa2ff' : '#ffc52e'; r.textContent = i % 2 ? 'b' : 'a'; r.style.fill = t.style.fill; }, i * 500)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kreuzreim (abab)', ok: 1 }, { t: 'Paarreim (aabb)', fb: 'Paarreim hat der „Erlkönig“: Wind – Kind, Arm – warm.' }, { t: 'umarmender Reim (abba)', fb: 'Den findest du am Ende: Hauch – Walde – balde – auch.' }],
          ok: 'Paarreim: aabb. Kreuzreim: abab. Umarmender Reim: abba. Dieses kurze Gedicht hat sogar zwei Reimschemata.' })
      },
      { id: 'd2', pts: 2,
        q: '„Warte nur, balde / Ruhest du auch.“ Wie kann man das verstehen?',
        how: 'Denk an den Wanderer am Abend.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Ein Weg führt über einen Hügel in die Abenddämmerung');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: linDef(s, gid('w'), '#2a2a5a', '#e8a46a') }), sv('path', { d: 'M0 90Q140 40 420 60V90Z', fill: '#2a3a2a' }), sv('path', { d: 'M60 90Q200 60 360 62', stroke: '#c8a870', 'stroke-width': 4, fill: 'none' }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Auch der Mensch kommt zur Ruhe – am Abend, vielleicht auch am Ende des Lebens.', ok: 1 }, { t: 'Der Wanderer soll schnell nach Hause laufen.', fb: 'Im Gedicht ist alles langsam und still.' }, { t: 'Die Vögel wecken ihn gleich auf.', fb: 'Die Vögel schweigen.' }],
          ok: 'Gedichte sagen oft mehr, als die Wörter direkt sagen. Die Natur wird zum Bild für den Menschen. Mehrere Deutungen sind möglich – wichtig ist, sie am Text zu begründen.' })
      }
    ]
  },
  {
    block: 3, title: 'Max und Moritz: Verse und Bilder', sub: 'B2 4',
    steps: [
      { id: 'e1', pts: 2,
        q: 'So beginnt „Max und Moritz“ von Wilhelm Busch (1865). Welches Reimschema haben die vier Verse?',
        how: 'Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein aufgeschlagenes altes Buch: links ein Bild von Max und Moritz, rechts Verszeilen mit den Reimwörtern bösen, lesen, diesen, hießen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          s.append(sv('path', { d: 'M60 12Q135 4 210 14V142Q135 132 60 140Z', fill: '#efe4c8' }), sv('path', { d: 'M210 14Q285 4 360 12V140Q285 132 210 142Z', fill: '#e8dcbe' }), sv('path', { d: 'M210 14V142', stroke: '#b8a880', 'stroke-width': 1.5 }));
          s.append(sv('rect', { x: 76, y: 24, width: 118, height: 104, fill: '#f6eed8', stroke: '#8a7a5a', 'stroke-width': 1 }));
          maxMoritz(s, [116, 122, 1.72], [154, 118, 1.66], { tilt: 2 }, { tilt: -6 });
          ['bösen', 'lesen', 'diesen', 'hießen'].forEach((w, i) => { const y = 42 + i * 24; s.append(sv('path', { d: `M226 ${y}h${80 - (i % 2) * 10}`, stroke: '#8a7a5a', 'stroke-width': 2.4, opacity: 0.6 })); const t = tx(s, 334, y + 4, w, 'ink sm'); t.setAttribute('style', 'font:700 11px var(--f-body);fill:#5a2a1a'); });
          deText(ctx, ['Ach, was muß man oft von bösen', 'Kindern hören oder lesen!', 'Wie zum Beispiel hier von diesen,', 'Welche Max und Moritz hießen;']);
          ctx.cap('Wilhelm Busch: Max und Moritz (1865), Vorwort');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Paarreim (aabb)', ok: 1 }, { t: 'Kreuzreim (abab)', fb: 'bösen – lesen stehen direkt untereinander.' }, { t: 'umarmender Reim (abba)', fb: 'Vergleiche die Versenden: bösen, lesen, diesen, hießen.' }],
          ok: 'Jeder Vers hat vier betonte Silben: ACH, was MUSS man OFT von BÖsen. Busch verband Verse und Bilder – ein Vorläufer des Comics. „muß“ ist die alte Schreibweise von „muss“.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
