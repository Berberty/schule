BLOCKS = ['Hallo! Wer bist du?', 'Meine Schule', 'Familie und Freunde', 'Essen und Einkaufen', 'Mein Tag', 'In der Stadt', 'Körper und Gesundheit'];
function HERO(host) { heroWoerter(host, [['zug', 'der Bahnhof'], ['brief', 'die Post'], ['tablette', 'die Apotheke'], ['auto', 'die Straße'], ['fahrrad', 'das Fahrrad']], 'Orte finden, den Weg beschreiben, mit Bus und Bahn fahren.', { szene: s => { kirche(s, 300, 252, 1); haus(s, 180, 252, 1.1); haus(s, 420, 252, 1.2, { dach: '#5a3a2a' }); } }); }
const ROAD_ALL = [];
/* Gebäude mit Schild; art: Zeichen auf dem Schild */
const ORTE = { Bahnhof: ['#c0304a', 'zug', 'der Bahnhof'], Post: ['#ffc52e', 'brief', 'die Post'], Apotheke: ['#d82a3a', 'A', 'die Apotheke'], Supermarkt: ['#5fd17a', 'apfel', 'der Supermarkt'], Rathaus: ['#a58bff', 'uhr', 'das Rathaus'], Bank: ['#5aa2ff', '€', 'die Bank'], Schule: ['#ff8a4c', 'buch', 'die Schule'], Bäckerei: ['#c8843a', 'brezel', 'die Bäckerei'] };
function gebaeude(ctx, s, name, x, y, w = 70, h = 56) {
  const [c, z, wort] = ORTE[name], g = sv('g', {});
  g.append(sv('rect', { x: x - w / 2, y: y - h, width: w, height: h, fill: '#d8ccb4', stroke: '#6a5a44', 'stroke-width': 1.5 }), sv('rect', { x: x - w / 2, y: y - h, width: w, height: 8, fill: c }));
  for (let i = 0; i < 2; i++) g.append(sv('rect', { x: x - w / 2 + 8 + i * (w - 26), y: y - h + 14, width: 10, height: 12, fill: '#3a4a78' }));
  g.append(sv('rect', { x: x - 7, y: y - 18, width: 14, height: 18, fill: '#6b4422' }));
  if (DINGE[z]) ding(g, z, x, y - h + 22, 0.3); else { g.append(sv('circle', { cx: x, cy: y - h + 22, r: 9, fill: c })); const t = tx(g, x, y - h + 27, z, ''); t.setAttribute('style', 'font:700 12px var(--f-display);fill:#fff'); }
  const t = tx(g, x, y + 14, name, 'sm'); t.setAttribute('style', 'font:700 12px var(--f-body);paint-order:stroke;stroke:#0a1126;stroke-width:3px');
  s.append(g); tap(g, () => { g.style.filter = 'brightness(1.3)'; ctx.later(() => { g.style.filter = ''; }, 400); if (!sag(wort)) ctx.cap(wort); }, name); return g;
}

const ALLCOURSE = [
  {
    block: 5, title: 'Orte in der Stadt', sub: 'A1 6',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Du brauchst Medikamente. Wohin gehst du?',
        how: 'Tippe auf die Gebäude.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Straße mit fünf Gebäuden: Bahnhof, Post, Apotheke, Supermarkt, Rathaus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('s'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 104, width: 420, height: 46, fill: '#5a5a62' }));
          ['Bahnhof', 'Post', 'Apotheke', 'Supermarkt', 'Rathaus'].forEach((n, i) => gebaeude(ctx, s, n, 46 + i * 82, 104));
          const auto = ding(s, 'auto', 0, 0, 0.5); loop(ctx, t => auto.setAttribute('transform', `translate(${((t * 50) % 500 - 40).toFixed(1)} 136) scale(0.5)`));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'in die Apotheke', ok: 1 }, { t: 'in die Post', fb: 'In der Post schickt man Briefe und Pakete.' }, { t: 'zum Bahnhof', fb: 'Am Bahnhof fahren Züge.' }],
          ok: 'Medikamente bekommst du in der Apotheke. Das Zeichen ist ein rotes A.' })
      },
      { id: 'a1', pts: 2,
        q: 'Was macht man wo?',
        how: 'Tippe noch einmal auf die Gebäude.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Die Straße mit Bahnhof, Post, Apotheke, Supermarkt und Rathaus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('s'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 104, width: 420, height: 46, fill: '#5a5a62' }));
          ['Bahnhof', 'Post', 'Apotheke', 'Supermarkt', 'Rathaus'].forEach((n, i) => gebaeude(ctx, s, n, 46 + i * 82, 104));
          return s;
        },
        ui: Task.match({
          pairs: [['der Bahnhof', 'mit dem Zug fahren'], ['die Post', 'einen Brief schicken'], ['die Apotheke', 'Medikamente holen'], ['der Supermarkt', 'Lebensmittel kaufen'], ['das Rathaus', 'sich anmelden']],
          ok: 'Im Rathaus meldet man sich an, wenn man neu in einer Stadt wohnt.' })
      }
    ]
  },
  {
    block: 5, title: 'Den Weg finden', sub: 'A1 6',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Welcher Pfeil bedeutet „rechts“?',
        how: 'Tippe auf die Pfeile und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Drei große Pfeile: nach links, geradeaus und nach rechts');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          [['M150 70h-80m20-20l-20 20 20 20', 'links'], ['M210 110V30m-20 20l20-20 20 20', 'geradeaus'], ['M270 70h80m-20-20l20 20-20 20', 'rechts']].forEach(([d, w], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 50 + i * 120, y: 20, width: 100, height: 100, rx: 12, fill: 'transparent' }), sv('path', { d, stroke: '#6ea0ff', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); s.append(g); tap(g, () => { g.lastChild.setAttribute('stroke', '#ffc52e'); sag(w); }, 'Pfeil ' + (i + 1)); });
          return s;
        },
        ui: Task.mc({ keep: 1, opts: [{ t: '←', fb: 'Das ist links.' }, { t: '↑', fb: 'Das ist geradeaus.' }, { t: '→', ok: 1 }],
          ok: 'links ← · geradeaus ↑ · rechts →' })
      },
      { id: 'b1', pts: 2,
        q: 'Hör zu und geh den Weg. Wo kommst du an?',
        how: 'Hör die Wegbeschreibung und lauf mit den Knöpfen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Stadtplan mit Straßen im Gitter; ein Wollknäuel startet unten in der Mitte und zieht einen roten Faden hinter sich her, wie Ariadnes Faden im Labyrinth');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 220, fill: '#3f6a3c' }));
          for (let i = 0; i < 4; i++) { s.append(sv('rect', { x: 0, y: 30 + i * 56, width: 420, height: 14, fill: '#6a6a72' })); } for (let j = 0; j < 4; j++) s.append(sv('rect', { x: 63 + j * 98, y: 30, width: 14, height: 182, fill: '#6a6a72' }));
          const P = [['Post', 172, 102], ['Bahnhof', 74, 46], ['Apotheke', 270, 158], ['Bank', 74, 158], ['Bäckerei', 270, 46]];
          P.forEach(([n, x, y]) => { const g = sv('g', {}); g.append(sv('rect', { x: x + 6, y: y + 2, width: 78, height: 30, rx: 3, fill: '#d8ccb4' }), sv('rect', { x: x + 6, y: y + 2, width: 78, height: 5, fill: ORTE[n][0] })); const t = tx(g, x + 45, y + 23, n, 'ink sm'); t.setAttribute('style', 'font:700 11.5px var(--f-body)'); s.append(g); });
          fachMarke(s, 300, 192, 'Ariadnes Faden');
          let x = 168, y = 205; const faden = sv('path', { d: `M${x} ${y}`, stroke: '#e84a5a', 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'round' }); s.append(faden); let d = `M${x} ${y}`;
          const kn = sv('circle', { cx: x, cy: y, r: 7, fill: '#e84a5a', stroke: '#fff', 'stroke-width': 1.5 }); s.append(kn); let dir = 0;
          const geh = (dx, dy) => { const nx = clamp(x + dx, 70, 364), ny = clamp(y + dy, 37, 205); if (nx === x && ny === y) return; d += `L${nx} ${ny}`; faden.setAttribute('d', d); x = nx; y = ny; kn.setAttribute('cx', x); kn.setAttribute('cy', y); };
          sbtn(ctx, '↑ geradeaus', () => geh(0, -56)); sbtn(ctx, '← links', () => geh(-98, 0)); sbtn(ctx, '→ rechts', () => geh(98, 0));
          sbtn(ctx, 'Neu', () => { x = 168; y = 205; d = `M${x} ${y}`; faden.setAttribute('d', d); kn.setAttribute('cx', x); kn.setAttribute('cy', y); });
          hoer(ctx, 'Wegbeschreibung', 'Geh zwei Straßen geradeaus. Dann geh nach rechts. Das Gebäude ist links.', 0.85);
          mitlesen(ctx, '„Geh zwei Straßen geradeaus. Dann geh nach rechts. Das Gebäude ist links.“');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'bei der Bäckerei', ok: 1 }, { t: 'bei der Bank', fb: 'Die Bank liegt links vom Start. Der Weg geht nach rechts.' }, { t: 'beim Bahnhof', fb: 'So weit geradeaus geht der Weg nicht.' }],
          ok: 'Zwei Straßen geradeaus, dann rechts: Links liegt die Bäckerei. Wie Ariadnes Faden im Labyrinth zeigt der rote Faden, wo du schon warst. Mit ihm fand Theseus in der griechischen Sage aus dem Labyrinth zurück.' })
      },
      { id: 'b2', pts: 2,
        q: 'Zu Freunden sagt man „Geh!“, zu Erwachsenen „Gehen Sie!“. Ergänze.',
        how: 'Tippe auf die Wegweiser.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein Wegweiser mit zwei Schildern, beim Antippen hört man die Wegbeschreibung');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: linDef(s, gid('w'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 116, width: 420, height: 24, fill: '#5f8a50' }), sv('path', { d: 'M210 130V20', stroke: '#6b4422', 'stroke-width': 6 }));
          [['M210 34h120l14 14-14 14H210Z', 'Bahnhof →', 'Gehen Sie geradeaus und dann rechts.', 275], ['M210 72H90l-14 14 14 14h120Z', '← Schule', 'Geh hier links, Ali!', 145]].forEach(([d, w, z, tx0]) => { const g = sv('g', {}); g.append(sv('path', { d, fill: '#eef2fb', stroke: '#3a4a80', 'stroke-width': 1.5 })); const t = tx(g, tx0, d.startsWith('M210 34') ? 53 : 91, w, 'ink'); t.setAttribute('style', 'font:700 15px var(--f-body)'); s.append(g); tap(g, () => { ctx.cap(z); sag(z); }, w); });
          return s;
        },
        ui: SL({ sym: false,
          html: '– Entschuldigung, wo ist der Bahnhof?<br>– [[0]] Sie geradeaus und dann rechts.<br>[[1]] hier links, Ali!<br>[[2]] Sie die zweite Straße links.',
          chips: [C('a', 'Gehen'), C('b', 'Geh'), C('c', 'Nehmen'), C('d', 'Gehst'), C('e', 'Nimm')], want: ['a', 'b', 'c'],
          ok: 'Zu Erwachsenen: Gehen Sie! Nehmen Sie! Zu Freunden: Geh! Nimm!' })
      }
    ]
  },
  {
    block: 5, title: 'Bus, Bahn, Fahrrad', sub: 'A1 6',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Wie kommst du zur Schule?',
        how: 'Tippe auf die Fahrzeuge.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Straße, auf der ein Bus, ein Auto, ein Zug und ein Fahrrad vorbeifahren');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('v'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 96, width: 420, height: 54, fill: '#5a5a62' }), sv('path', { d: 'M0 124H420', stroke: '#eef2fb', 'stroke-width': 2, 'stroke-dasharray': '16 12' }));
          const V = [['zug', 'mit dem Zug', 0.7, 104, 40], ['auto', 'mit dem Auto', 0.6, 112, 70], ['fahrrad', 'mit dem Fahrrad', 0.6, 138, 30]].map(([a, z, k, y, v], i) => { const g = ding(s, a, 0, 0, k); tap(g, () => { sag(z); ctx.cap(z); }, z); return [g, k, y, v, i]; });
          const b = bus(s, 0, 0, 0.55); tap(b, () => { sag('mit dem Bus'); ctx.cap('mit dem Bus'); }, 'Bus');
          loop(ctx, t => { V.forEach(([g, k, y, v, i]) => g.setAttribute('transform', `translate(${(((t * v + i * 140) % 520) - 50).toFixed(1)} ${y}) scale(${k})`)); b.setAttribute('transform', `translate(${(470 - ((t * 35) % 560)).toFixed(1)} 134) scale(-0.55 0.55)`); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich fahre mit dem Bus.', ok: 1 }, { t: 'Ich fahre mit der Bus.', fb: 'der Bus → mit dem Bus.' }, { t: 'Ich fahre Bus mit.', fb: 'Nach „fahren“ steht mit dem …' }],
          ok: '„Ich fahre mit dem Bus.“ Ohne Fahrzeug sagt man: „Ich gehe zu Fuß.“' })
      },
      { id: 'c1', pts: 2,
        q: 'Nach „mit“ wird der zu dem, die zu der, das zu dem. Was passt?',
        how: 'Tippe auf die Karten.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Bildkarten: Bus, Fahrrad, Auto, Zug, Fuß');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['zug', 'der Zug', 'der Zug, mit dem Zug'], ['fahrrad', 'das Fahrrad', 'das Fahrrad, mit dem Fahrrad'], ['auto', 'das Auto', 'das Auto, mit dem Auto'], ['fuss', 'zu Fuß', 'zu Fuß']], { y: 70, b: 80 });
          return s;
        },
        ui: Task.classify({ cats: ['mit dem …', 'mit der …'],
          items: [{ t: 'der Bus', a: 0 }, { t: 'das Fahrrad', a: 0 }, { t: 'das Auto', a: 0 }, { t: 'die U-Bahn', a: 1 }, { t: 'die Straßenbahn', a: 1 }, { t: 'der Zug', a: 0 }],
          ok: 'mit dem Bus, mit dem Fahrrad, mit dem Auto, mit dem Zug · mit der U-Bahn, mit der Straßenbahn.' })
      }
    ]
  },
  {
    block: 5, title: 'Wo ist was?', sub: 'A1 6',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Wo ist die Bank?',
        how: 'Tippe auf die Gebäude.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Gebäude nebeneinander: Post, Bank, Apotheke');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('s'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 112, width: 420, height: 38, fill: '#5a5a62' }));
          ['Post', 'Bank', 'Apotheke'].forEach((n, i) => gebaeude(ctx, s, n, 100 + i * 110, 112, 90, 74));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'zwischen der Post und der Apotheke', ok: 1 }, { t: 'neben dem Bahnhof', fb: 'Hier gibt es keinen Bahnhof.' }, { t: 'gegenüber der Post', fb: 'Die Bank steht in derselben Reihe wie die Post.' }],
          ok: 'Die Bank ist zwischen der Post und der Apotheke. Sie ist auch neben der Post.' })
      },
      { id: 'd1', pts: 2,
        q: 'Schau dir die Straße an. Richtig oder falsch?',
        how: 'Tippe auf die Gebäude und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Eine Straße von oben: oben Bäckerei, Post, Bank, Apotheke; unten gegenüber der Bank die Schule');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 210, fill: linDef(s, gid('s'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 96, width: 420, height: 40, fill: '#5a5a62' }), sv('rect', { x: 0, y: 136, width: 420, height: 74, fill: '#5f8a50' }));
          ['Bäckerei', 'Post', 'Bank', 'Apotheke'].forEach((n, i) => gebaeude(ctx, s, n, 60 + i * 100, 96, 80, 66));
          gebaeude(ctx, s, 'Schule', 260, 196, 120, 50);
          const auto = ding(s, 'auto', 0, 0, 0.45); loop(ctx, t => auto.setAttribute('transform', `translate(${((t * 60) % 520 - 50).toFixed(1)} 118) scale(0.45)`));
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Die Post ist neben der Bäckerei.', a: 0 }, { t: 'Die Bank ist zwischen der Post und der Apotheke.', a: 0 }, { t: 'Die Apotheke ist neben der Bäckerei.', a: 1, fb: 'Die Apotheke ist ganz rechts, neben der Bank.' }, { t: 'Die Schule ist gegenüber der Bank.', a: 0 }, { t: 'Die Bäckerei ist zwischen der Bank und der Apotheke.', a: 1, fb: 'Die Bäckerei ist ganz links.' }],
          ok: 'neben, zwischen, gegenüber: Danach steht der Dativ, also der Post, dem Bahnhof.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
