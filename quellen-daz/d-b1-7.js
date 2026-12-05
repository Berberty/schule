BLOCKS = ['Arbeitsaufträge verstehen', 'Sprache in Mathematik und Physik', 'Meinung sagen', 'Fabeln und Mythen lesen', 'Wörter bauen', 'Bewerbung und Formulare', 'Sprachen vergleichen'];
function HERO(host) { heroWoerter(host, [['auto', 'das Taxi'], ['geschenk', 'gift = Geschenk'], ['stern', 'die Nacht'], ['herz', 'die Mutter'], ['buch', 'die Sprachen']], 'Deine Sprachen helfen dir: verwandte Wörter, falsche Freunde, Satzbau im Vergleich.', { oben: '#2a1a4a', unten: '#5a4a8a' }); }
const ROAD_ALL = [];
const ALLCOURSE = [
  {
    block: 6, title: 'Verwandte Wörter', sub: 'B1 7',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Warum verstehen Menschen auf der ganzen Welt das Wort „Taxi“?',
        how: 'Lass das Taxi fahren.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Auto fährt an fünf Fahnen vorbei; an jeder Fahne erscheint das Wort Taxi');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: linDef(s, gid('w'), '#4a86c8', '#c8d8e8') }), sv('rect', { x: 0, y: 92, width: 420, height: 18, fill: '#5a5a6a' }));
          const L = ['Polen', 'Italien', 'Rumänien', 'Türkei', 'Ukraine'].map((n, i) => { flagge(s, n, 57 + i * 80, 24, 34, 22); const t = tx(s, 57 + i * 80, 58, 'Taxi', 'ink sm'); t.setAttribute('opacity', 0); return t; });
          const A = ding(s, 'auto', -40, 82, 0.7);
          sbtn(ctx, 'Losfahren', b => { b.disabled = true; play(ctx, 3, k => { const x = lerp(-40, 460, k); A.setAttribute('transform', `translate(${x.toFixed(1)} 82) scale(0.7)`); L.forEach((t, i) => { if (x > 57 + i * 80) t.setAttribute('opacity', 1); }); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es heißt in vielen Sprachen fast gleich.', ok: 1 }, { t: 'Alle Menschen lernen Deutsch.', fb: 'Das Wort kommt nicht aus dem Deutschen.' }, { t: 'Taxis sind überall gelb.', fb: 'Die Farbe ist nicht überall gleich.' }],
          ok: 'Solche Wörter heißen Internationalismen: Taxi, Hotel, Radio, Musik, Telefon. Sie sind ein Geschenk für alle, die Sprachen lernen.' })
      },
      { id: 'a1', pts: 2,
        q: 'Viele Sprachen sind verwandt. Welches deutsche Wort steckt darin?',
        how: 'Tippe auf die Karten: Du hörst das deutsche Wort.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Zwei Karten: eine Mutter-Karte mit Herz, eine Nacht-Karte mit Mond und Sternen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          [['herz', 'die Mutter', 120, '#3a2f6a'], ['stern', 'die Nacht', 300, '#1a2a4a']].forEach(([a, w, x, f]) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 80, y: 12, width: 160, height: 76, rx: 10, fill: f, stroke: '#a58bff', 'stroke-width': 1.6 })); ding(g, a, x - 40, 50, 0.6); const t = tx(g, x + 26, 56, w, ''); t.setAttribute('style', 'font:700 16px var(--f-body)'); s.append(g); tap(g, () => sag(w), w); });
          return s;
        },
        ui: Task.classify({ cats: ['Mutter', 'Nacht'],
          items: [{ t: 'mother (Englisch)', a: 0 }, { t: 'madre (Italienisch)', a: 0 }, { t: 'matka (Polnisch)', a: 0 }, { t: 'night (Englisch)', a: 1 }, { t: 'notte (Italienisch)', a: 1 }, { t: 'noc (Polnisch)', a: 1 }],
          ok: 'Diese Sprachen haben vor Tausenden von Jahren eine gemeinsame Wurzel. Darum klingen manche Grundwörter ähnlich. Vergleiche mit deiner Sprache!' })
      }
    ]
  },
  {
    block: 6, title: 'Falsche Freunde', sub: 'B1 7',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Achtung! Das englische „become“ heißt nicht „bekommen“. Was heißt „I become a doctor“?',
        how: 'Tippe auf die beiden Wörter.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Zwei Wortkarten become und bekommen, dazwischen ein Ungleich-Zeichen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          const a = sv('g', {}), b = sv('g', {});
          a.append(sv('rect', { x: 40, y: 28, width: 130, height: 44, rx: 10, fill: '#2a3560', stroke: '#5aa2ff', 'stroke-width': 1.8 })); tx(a, 105, 56, 'become', '').setAttribute('style', 'font:700 18px var(--f-body)');
          b.append(sv('rect', { x: 250, y: 28, width: 130, height: 44, rx: 10, fill: '#2a3560', stroke: '#ff8a4c', 'stroke-width': 1.8 })); tx(b, 315, 56, 'bekommen', '').setAttribute('style', 'font:700 18px var(--f-body)');
          const n = tx(s, 210, 60, '≠', 'y'); n.setAttribute('style', 'font:700 30px var(--f-display)'); s.append(a, b);
          tap(a, () => ctx.cap('become = werden'), 'become'); tap(b, () => { sag('bekommen'); ctx.cap('bekommen = erhalten (englisch: get)'); }, 'bekommen');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich werde Ärztin.', ok: 1 }, { t: 'Ich bekomme einen Arzt.', fb: 'Das ist der falsche Freund!' }, { t: 'Ich besuche einen Arzt.', fb: 'Das wäre „I visit a doctor“.' }],
          ok: 'Wörter, die gleich aussehen, aber etwas anderes bedeuten, nennt man „falsche Freunde“.' })
      },
      { id: 'b2', pts: 2,
        q: 'Noch mehr falsche Freunde. Was bedeuten die englischen Wörter auf Deutsch?',
        how: 'Tippe auf das Geschenk.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Ein Geschenk mit Schleife; daneben eine Flasche mit Totenkopf-Warnzeichen, durchgestrichen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          const g = ding(s, 'geschenk', 140, 54, 1.1);
          const w = sv('g', { transform: 'translate(290 50)' }); w.append(sv('path', { d: 'M0 -28L26 18H-26Z', fill: '#ffc52e', stroke: '#1a1a22', 'stroke-width': 2 })); tx(w, 0, 12, '!', 'ink').setAttribute('style', 'font:700 22px var(--f-display)'); s.append(w);
          tap(g, () => ctx.cap('the gift = das Geschenk · das Gift = poison'), 'Geschenk');
          return s;
        },
        ui: Task.match({
          pairs: [['gift', 'das Geschenk'], ['chef', 'der Koch'], ['also', 'auch'], ['brave', 'mutig'], ['handy', 'praktisch']],
          ok: 'Und umgekehrt: Das deutsche „Handy“ heißt auf Englisch „mobile phone“. Wer mehrere Sprachen kann, sieht solche Fallen schneller.' })
      }
    ]
  },
  {
    block: 6, title: 'Satzbau im Vergleich', sub: 'B1 7',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Englisch: „Today I play football.“ Deutsch: „Heute spiele ich Fußball.“ Wo steht im deutschen Satz das Verb?',
        how: 'Vergleiche die beiden Sätze.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Oben ein englischer Satz aus Bausteinen, unten der deutsche; das Verb leuchtet');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          satzBau(ctx, s, [['Today'], ['I'], ['play', '#ffc52e'], ['football.']], 34, { fs: 15 });
          const D = satzBau(ctx, s, [['Heute'], ['spiele', '#ffc52e'], ['ich'], ['Fußball.']], 86, { fs: 15 });
          D.set([0, 2, 1, 3]);
          sbtn(ctx, 'Deutsch bauen', b => { b.disabled = true; D.set([0, 1, 2, 3]); ctx.later(() => sag('Heute spiele ich Fußball.'), 700); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'an zweiter Stelle', ok: 1 }, { t: 'ganz am Anfang', fb: 'Am Anfang steht „Heute“.' }, { t: 'immer nach „ich“', fb: 'Wenn „Heute“ vorne steht, rückt „ich“ nach hinten.' }],
          ok: 'Im deutschen Aussagesatz steht das Verb an Position 2. Davor kann eine Zeit, ein Ort oder die Person stehen.' })
      },
      { id: 'c1', pts: 2,
        q: 'Richtig oder falsch? Achte auf das Verb.',
        how: 'Hör dir die Sätze an.',
        scene: ctx => {
          const s = board(ctx, 420, 90, 'Ein Satzband mit einer leuchtenden Lücke an Position 2');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#121a36' }));
          [['1', '#2a3560'], ['2: Verb', '#ffc52e'], ['3', '#2a3560'], ['… Ende', '#2a3560']].forEach(([n, f], i) => { s.append(sv('rect', { x: 20 + i * 98, y: 26, width: 90, height: 38, rx: 8, fill: f })); tx(s, 65 + i * 98, 50, n, f === '#ffc52e' ? 'ink' : '').setAttribute('style', 'font:700 15px var(--f-body)'); });
          hoer(ctx, 'Sätze', ['Morgen gehe ich ins Kino.', 'Ich weiß, dass er morgen kommt.', 'In Bayern gibt es viele Berge.']);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Morgen gehe ich ins Kino.', a: 0 }, { t: 'Morgen ich gehe ins Kino.', a: 1, fb: 'Das Verb muss an Position 2: Morgen gehe ich …' }, { t: 'Ich weiß, dass er morgen kommt.', a: 0 }, { t: 'Ich weiß, dass er kommt morgen.', a: 1, fb: 'Nach „dass“ steht das Verb am Ende.' }, { t: 'In Bayern gibt es viele Berge.', a: 0 }],
          ok: 'Zwei Regeln für fast alle Sätze: Hauptsatz – Verb an Position 2. Nebensatz mit dass, weil, wenn – Verb am Ende.' })
      }
    ]
  },
  {
    block: 6, title: 'Viele Sprachen', sub: 'B1 7',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Eine alte Geschichte aus der Bibel. Lies. Was will sie erklären?',
        how: 'Bau den Turm. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Vier Menschen bauen einen Turm, der Stein für Stein in den Himmel wächst; dann spricht jeder eine andere Sprache: Hallo, Ciao, Cześć, Merhaba');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: linDef(s, gid('w'), '#e8a46a', '#4a86c8') }), sv('rect', { x: 0, y: 118, width: 420, height: 12, fill: '#c8a870' }));
          const T = []; for (let i = 0; i < 6; i++) { const w = 110 - i * 14, r = sv('rect', { x: 210 - w / 2, y: 100 - i * 18, width: w, height: 18, fill: i % 2 ? '#c8a070' : '#b08a5a', stroke: '#6a4a2a', opacity: 0 }); s.append(r); T.push(r); }
          [[104, 128, 0.64, 1, { armR: 'locker' }], [56, 121, 0.58, 3, { tilt: 5 }], [366, 129, 0.66, 4, { armL: 'tasche' }], [322, 120, 0.57, 5, { tilt: -4, feet: 0.5 }]].sort((a, b) => a[1] - b[1]).forEach(([x, y, k, n, o]) => mensch(s, x, y, k, n, o));
          const G = [['Hallo', 30, 34, 26], ['Ciao', 344, 32, 22], ['Cześć', 76, 58, 26], ['Merhaba', 284, 54, 40]].map(([w, x, y, z]) => { const b = blase(s, x, y, 70, 26, { text: w, size: 13, zipfel: z }); b.setAttribute('opacity', 0); return b; });
          sbtn(ctx, 'Turm bauen', b => { b.disabled = true; T.forEach((r, i) => ctx.later(() => r.setAttribute('opacity', 1), i * 350)); ctx.later(() => G.forEach((g, i) => ctx.later(() => g.setAttribute('opacity', 1), i * 300)), 2300); });
          deText(ctx, ['Früher sprachen alle Menschen eine Sprache. Sie wollten einen Turm bis in den Himmel bauen.', 'Da verwirrte Gott ihre Sprache. Sie verstanden einander nicht mehr und hörten auf zu bauen.', 'So erzählt die Bibel vom Turm zu Babel.']);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'warum es so viele Sprachen gibt', ok: 1 }, { t: 'wie man einen Turm baut', fb: 'Der Turm ist nur der Anlass.' }, { t: 'warum Türme gefährlich sind', fb: 'Lies den letzten Satz der Geschichte noch einmal.' }],
          ok: 'Heute gibt es auf der Welt etwa 7000 Sprachen. Jede Sprache, die du sprichst, ist ein Schatz – auch deine Muttersprache.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
