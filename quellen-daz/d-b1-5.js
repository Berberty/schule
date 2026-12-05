BLOCKS = ['Arbeitsaufträge verstehen', 'Sprache in Mathematik und Physik', 'Meinung sagen', 'Fabeln und Mythen lesen', 'Wörter bauen', 'Bewerbung und Formulare', 'Sprachen vergleichen'];
function HERO(host) { heroWoerter(host, [['schluessel', 'der Haustürschlüssel'], ['fahrrad', 'abfahren'], ['herz', 'die Freundschaft'], ['handy', 'das Telefon'], ['buch', 'die Biologie']], 'Aus kleinen Teilen werden große Wörter: zusammensetzen, Vorsilben, Nachsilben, Wörter aus Griechisch und Latein.', { oben: '#1a3a4a', unten: '#3a6a5a' }); }
const ROAD_ALL = [];
/* Wortbaustein als Puzzleteil */
function baustein(s, x, y, w, text, farbe = '#2a3560', ink = false) {
  const g = sv('g', { transform: `translate(${x} ${y})`, style: 'transition:transform .8s' });
  g.append(sv('rect', { x: 0, y: -18, width: w, height: 36, rx: 8, fill: farbe, stroke: '#6ea0ff', 'stroke-width': farbe === '#2a3560' ? 1.2 : 0 }));
  const t = tx(g, w / 2, 6, text, ink ? 'ink' : ''); t.setAttribute('style', 'font:700 17px var(--f-body)'); s.append(g); return g;
}
const ALLCOURSE = [
  {
    block: 4, title: 'Zusammengesetzte Wörter', sub: 'B1 5',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Haus + Tür + Schlüssel: Welcher Artikel ist richtig?',
        how: 'Setz die Teile zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Drei Wortbausteine: das Haus, die Tür, der Schlüssel; sie rücken zu einem Wort zusammen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const A = baustein(s, 20, 50, 110, 'das Haus'), B = baustein(s, 155, 50, 100, 'die Tür'), K = baustein(s, 280, 50, 124, 'der Schlüssel', '#ffc52e', true);
          const E = tx(s, 210, 102, '', 'y'); E.setAttribute('style', 'font:700 20px var(--f-display)');
          sbtn(ctx, 'Zusammensetzen', b => { b.disabled = true; A.style.transform = 'translate(43px,50px)'; B.style.transform = 'translate(153px,50px)'; K.style.transform = 'translate(253px,50px)'; ctx.later(() => { E.textContent = 'der Haustürschlüssel'; sag('der Haustürschlüssel'); }, 900); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Haustürschlüssel', ok: 1 }, { t: 'das Haustürschlüssel', fb: 'Nicht das erste Wort entscheidet.' }, { t: 'die Haustürschlüssel', fb: 'Für ein Ding ist „die Tür“ nicht entscheidend.' }],
          ok: 'Das letzte Wort bestimmt den Artikel: der Schlüssel → der Haustürschlüssel. Die Wörter davor sagen genauer, welcher Schlüssel.' })
      },
      { id: 'a1', pts: 2,
        q: 'Manchmal steht zwischen den Teilen ein -s-: die Fuge. Mit oder ohne?',
        how: 'Tippe auf den Geburtstag.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Zwei Bausteine Geburt und Tag; dazwischen schiebt sich ein kleines s');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          const A = baustein(s, 60, 54, 110, 'Geburt'), S = baustein(s, 190, 54, 30, 's', '#ff8a4c', true), T = baustein(s, 250, 54, 90, 'tag');
          S.setAttribute('opacity', 0); ding(s, 'geschenk', 380, 40, 0.5);
          sbtn(ctx, 'Geburtstag', b => { b.disabled = true; S.setAttribute('opacity', 1); A.style.transform = 'translate(80px,54px)'; T.style.transform = 'translate(222px,54px)'; S.style.transform = 'translate(190px,54px)'; ctx.later(() => sag('der Geburtstag'), 800); });
          return s;
        },
        ui: Task.classify({ cats: ['mit -s-', 'ohne -s-'],
          items: [{ t: 'Arbeit … Zimmer', a: 0 }, { t: 'Wohnung … Tür', a: 0 }, { t: 'Hand … Schuh', a: 1 }, { t: 'Schul … Tasche', a: 1 }, { t: 'Freiheit … Statue', a: 0 }],
          ok: 'das Arbeitszimmer, die Wohnungstür, die Freiheitsstatue – aber der Handschuh, die Schultasche. Nach -ung, -heit, -keit steht fast immer ein -s-.' })
      }
    ]
  },
  {
    block: 4, title: 'Vorsilben', sub: 'B1 5',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Eine Vorsilbe ändert die Bedeutung. Was passt?',
        how: 'Dreh das Rad mit den Vorsilben.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Ein Drehrad mit den Vorsilben an, mit, be, zurück; rechts daneben steht das Verb kommen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const V = ['an', 'mit', 'be', 'zurück'], R = sv('g', { transform: 'translate(120 60)' }); R.append(sv('circle', { r: 50, fill: '#2a3560', stroke: '#ffc52e', 'stroke-width': 2 })); const Z = sv('g', { style: 'transition:transform .5s' }); for (let j = 0; j < 12; j++) Z.append(sv('circle', { cx: (44 * Math.sin(j * Math.PI / 6)).toFixed(1), cy: (-44 * Math.cos(j * Math.PI / 6)).toFixed(1), r: 2.5, fill: '#ffc52e' })); R.append(Z);
          const L = V.map((v, i) => { const t = tx(R, 0, 6, v, 'y'); t.setAttribute('style', 'font:700 17px var(--f-body)'); return t; }); s.append(R);
          const k = tx(s, 290, 66, 'kommen', ''); k.setAttribute('style', 'font:700 22px var(--f-display)');
          let i = 0; const zeige = () => L.forEach((t, j) => t.setAttribute('opacity', j === i ? 1 : 0));
          zeige(); sbtn(ctx, 'Drehen', () => { i = (i + 1) % 4; Z.style.transform = `rotate(${i * 90}deg)`; zeige(); sag(V[i] + 'kommen'); });
          return s;
        },
        ui: Task.match({
          pairs: [['ankommen', 'am Ziel sein'], ['mitkommen', 'zusammen mit jemandem gehen'], ['bekommen', 'etwas erhalten'], ['zurückkommen', 'wieder da sein']],
          ok: 'Ein Grundwort, viele Bedeutungen: Wer die Vorsilben kennt, versteht viele neue Wörter.' })
      },
      { id: 'b2', pts: 2,
        q: 'Manche Vorsilben wandern im Satz ans Ende. Trennbar oder nicht trennbar?',
        how: 'Lass die Vorsilbe wandern.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Satz aus Bausteinen: Der Zug kommt um acht an; die Vorsilbe an wandert ans Ende');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['Der Zug'], ['an', '#ff8a4c'], ['kommt', '#ffc52e'], ['um acht.']], 56);
          S.set([0, 1, 2, 3]); const t = tx(s, 210, 20, 'ankommen', 'dim sm');
          sbtn(ctx, 'Satz bauen', () => { S.set([0, 2, 3, 1]); t.textContent = 'Der Zug kommt um acht an.'; ctx.later(() => sag('Der Zug kommt um acht an.'), 700); });
          return s;
        },
        ui: Task.classify({ cats: ['trennbar', 'nicht trennbar'],
          items: [{ t: 'aufstehen: Ich stehe um sieben auf.', a: 0 }, { t: 'mitkommen: Kommst du mit?', a: 0 }, { t: 'bekommen: Ich bekomme ein Buch.', a: 1 }, { t: 'verstehen: Ich verstehe die Frage.', a: 1 }, { t: 'erzählen: Sie erzählt eine Fabel.', a: 1 }],
          ok: 'be-, ver-, er-, ent-, zer- bleiben immer am Verb. an-, auf-, mit-, ab-, zurück- wandern ans Satzende. Beim Sprechen sind sie betont: ÁNkommen, aber verSTEHen.' })
      }
    ]
  },
  {
    block: 4, title: 'Nachsilben', sub: 'B1 5',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Aus „wohnen“ wird ein Nomen: … Wohnung. Welcher Artikel?',
        how: 'Häng die Nachsilbe an.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Baustein wohn und eine Nachsilbe ung; zusammen ergeben sie die Wohnung, darunter ein Haus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          haus(s, 360, 96, 0.5);
          const A = baustein(s, 80, 50, 90, 'wohn'), U = baustein(s, 250, 50, 70, '-ung', '#a58bff', true);
          sbtn(ctx, 'Anhängen', b => { b.disabled = true; U.style.transform = 'translate(172px,50px)'; ctx.later(() => sag('die Wohnung'), 800); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die', ok: 1 }, { t: 'der', fb: 'Achte auf die Nachsilbe -ung.' }, { t: 'das', fb: 'Achte auf die Nachsilbe -ung.' }],
          ok: 'Wörter auf -ung, -heit, -keit und -schaft haben immer den Artikel die. Das ist eine sichere Regel!' })
      },
      { id: 'c1', pts: 2,
        q: 'Bilde Nomen. Welche Nachsilbe passt?',
        how: 'Tippe auf die Nachsilben: Du hörst Beispiele.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Vier Karten mit den Nachsilben -ung, -heit, -keit, -schaft');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          [['-ung', 'die Zeitung, die Übung'], ['-heit', 'die Gesundheit, die Kindheit'], ['-keit', 'die Möglichkeit, die Ehrlichkeit'], ['-schaft', 'die Mannschaft, die Landschaft']].forEach(([n, z], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 14 + i * 100, y: 26, width: 92, height: 50, rx: 10, fill: '#3a2f6a', stroke: '#a58bff', 'stroke-width': 1.8 })); const t = tx(g, 60 + i * 100, 58, n, ''); t.setAttribute('style', 'font:700 18px var(--f-body)'); s.append(g); tap(g, () => sag(z), n); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'frei → die Frei[[0]]<br>freundlich → die Freundlich[[1]]<br>üben → die Üb[[2]]<br>Freund → die Freund[[3]]',
          chips: [C('a', '-heit'), C('b', '-keit'), C('c', '-ung'), C('d', '-schaft')], want: ['a', 'b', 'c', 'd'],
          ok: 'die Freiheit, die Freundlichkeit, die Übung, die Freundschaft. Nach -lich und -ig steht meist -keit.' })
      }
    ]
  },
  {
    block: 4, title: 'Wörter aus Griechisch und Latein', sub: 'B1 5',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Viele Schulwörter kommen aus dem Griechischen. Was bedeuten die Teile?',
        how: 'Zerlege das Wort „Telefon“.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Das Wort Telefon zerfällt in tele und fon; unter tele steht fern, unter fon steht Stimme');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const A = baustein(s, 140, 44, 70, 'Tele', '#5aa2ff', true), B = baustein(s, 210, 44, 60, 'fon', '#ffc52e', true);
          const a = tx(s, 120, 96, '', 'y'), b = tx(s, 300, 96, '', 'y');
          sbtn(ctx, 'Zerlegen', btn => { btn.disabled = true; A.style.transform = 'translate(84px,44px)'; B.style.transform = 'translate(270px,44px)'; ctx.later(() => { a.textContent = 'tele = fern'; b.textContent = 'phon = Stimme, Klang'; sag(['Tele heißt fern.', 'Phon heißt Stimme.']); }, 800); });
          return s;
        },
        ui: Task.match({
          pairs: [['bio-', 'Leben'], ['geo-', 'Erde'], ['-logie', 'Lehre, Wissenschaft'], ['-meter', 'Maß, messen'], ['thermo-', 'warm']],
          ok: 'Biologie: die Lehre vom Leben. Thermometer: Wärme-Messer. Geologie: die Lehre von der Erde.' })
      },
      { id: 'd2', pts: 2,
        q: 'Auch Latein steckt in vielen Wörtern. Welches Wort passt zu „portare“ (tragen)?',
        how: 'Tippe auf die Karten.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Drei Karten: das lateinische Wort portare mit der Bedeutung tragen, dazu ein Koffer und ein Lastwagen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          const g = sv('g', {}); g.append(sv('rect', { x: 20, y: 24, width: 160, height: 62, rx: 10, fill: '#5a2a1a', stroke: '#e8c060', 'stroke-width': 1.8 })); const t = tx(g, 100, 52, 'portare', 'y'); t.setAttribute('style', 'font:700 19px var(--f-display)'); tx(g, 100, 74, '(lateinisch: tragen)', 'dim sm'); s.append(g);
          ding(s, 'koffer', 250, 56, 0.8); ding(s, 'auto', 350, 60, 0.7);
          tap(g, () => sag('portare heißt tragen.'), 'portare');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Transport', ok: 1 }, { t: 'die Pause', fb: '„Pause“ hat ein anderes Wort als Wurzel.' }, { t: 'die Portion', fb: '„Portion“ kommt von lateinisch „portio“: der Anteil.' }],
          ok: 'Transport (hinüber tragen), Export (hinaus tragen), Import (hinein tragen). Wer Latein-Wurzeln erkennt, versteht viele Fachwörter.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
