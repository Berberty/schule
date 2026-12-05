BLOCKS = ['Sachtexte erschließen', 'Ein Referat halten', 'Erörtern', 'Gedichte und Balladen', 'Berichten und zitieren', 'Richtig schreiben'];
function HERO(host) { heroWoerter(host, [['stift', 'das oder dass'], ['heft', 'das Komma'], ['buch', 'das Lesen'], ['fahrrad', 'das Rad'], ['brot', 'das Brot']], 'Sicher schreiben mit Proben statt Raten: Ersatzprobe, Signalwörter, Verlängern und Ableiten.', { oben: '#1a2a3a', unten: '#2a4a5a' }); }
const ROAD_ALL = [];
const ALLCOURSE = [
  {
    block: 5, title: 'das oder dass?', sub: 'B2 6',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: '„Das ist das Heft, ▢ ich suche.“ Was gehört in die Lücke?',
        how: 'Mach die Ersatzprobe.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Satzbausteine: Das ist das Heft, das ich suche; das zweite das wird durch welches ersetzt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['Das ist das Heft,'], ['das', '#ffc52e'], ['ich suche.']], 46, { fs: 15 });
          const W = tx(s, 210, 90, '', 'y'); W.setAttribute('style', 'font:700 15px var(--f-body)');
          sbtn(ctx, 'Ersatzprobe', b => { b.disabled = true; S.B[1][0].style.transform += ' translateY(-30px)'; W.textContent = '… das Heft, welches ich suche. ✓'; sag('Das ist das Heft, welches ich suche.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'das', ok: 1 }, { t: 'dass', fb: 'Man kann „welches“ einsetzen – also ein s.' }],
          ok: 'Ersatzprobe: Passt „dieses“, „jenes“ oder „welches“, schreibt man „das“. Passt nichts davon, ist es die Konjunktion „dass“.' })
      },
      { id: 'a1', pts: 2,
        q: 'das oder dass? Mach in jedem Satz die Ersatzprobe.',
        how: 'Hör dir die Sätze an.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Zwei Karten: das mit einem s und dass mit zwei s');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 80, fill: '#121a36' }));
          [['das', 'dieses, welches', 120], ['dass', 'Konjunktion', 300]].forEach(([w, z, x]) => { s.append(sv('rect', { x: x - 70, y: 12, width: 140, height: 56, rx: 10, fill: '#2a3560', stroke: '#ffc52e', 'stroke-width': 1.5 })); tx(s, x, 38, w, 'y').setAttribute('style', 'font:700 20px var(--f-display)'); tx(s, x, 58, z, 'dim sm'); });
          hoer(ctx, 'Sätze', ['Ich hoffe, dass es morgen schneit.', 'Sie sagt, dass sie kommt.']);
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: 'Ich hoffe, [[0]] es morgen schneit.<br>Wo ist das Buch, [[1]] du gelesen hast?<br>[[2]] Wetter ist heute schön.<br>Sie sagt, [[3]] sie gleich kommt.',
          chips: [C('a', 'das'), C('b', 'dass'), C('c', 'Das')], want: ['b', 'a', 'c', 'b'],
          ok: 'Nach Verben wie hoffen, sagen, glauben, wissen folgt oft „dass“. Vor „dass“ steht immer ein Komma.' })
      }
    ]
  },
  {
    block: 5, title: 'Das Komma', sub: 'B2 6',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Gehört an die Stelle ▢ ein Komma?',
        how: 'Achte auf das Verb am Satzende.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Ein Satz aus Bausteinen: Hauptsatz, Komma, Nebensatz mit dem Verb am Ende; das Komma blinkt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['Er kommt'], [','], ['weil'], ['er Zeit'], ['hat.', '#ffc52e']], 50, { fs: 15 });
          loop(ctx, t => S.B[1][0].setAttribute('opacity', (0.5 + 0.5 * Math.sin(t * 5)).toFixed(2)));
          tx(s, 210, 90, 'Hauptsatz , Nebensatz (Verb am Ende)', 'dim sm');
          return s;
        },
        ui: Task.classify({ cats: ['Komma', 'kein Komma'],
          items: [{ t: 'Ich glaube ▢ dass er kommt.', a: 0 }, { t: 'Er kommt ▢ weil er Zeit hat.', a: 0 }, { t: 'Ich kaufe Brot ▢ und Milch.', a: 1, fb: '„und“ verbindet hier nur zwei Wörter.' }, { t: 'Das Buch ▢ das ich lese ▢ ist spannend.', a: 0, fb: 'Der Relativsatz wird vorne und hinten mit Komma abgetrennt.' }, { t: 'Morgen ▢ gehen wir ins Kino.', a: 1, fb: 'Das ist ein einziger Hauptsatz.' }],
          ok: 'Faustregel: Jeder Nebensatz (Verb am Ende) wird mit Komma abgetrennt. Zählst du zwei gebeugte Verben, brauchst du meistens ein Komma.' })
      }
    ]
  },
  {
    block: 5, title: 'Groß oder klein?', sub: 'B2 6',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: '„Das ▢esen macht mir Spaß.“ Groß oder klein?',
        how: 'Suche das Signalwort.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Das Wort das leuchtet auf und zeigt mit einem Pfeil auf lesen; aus l wird L');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          const a = tx(s, 120, 56, 'Das', 'y'), b = tx(s, 220, 56, 'lesen', ''), c = tx(s, 330, 56, 'macht Spaß.', ''); [a, b, c].forEach(t => t.setAttribute('style', 'font:700 22px var(--f-body)'));
          const P = sv('path', { d: 'M140 30q40-20 70 0', stroke: '#ffc52e', 'stroke-width': 2.5, fill: 'none', opacity: 0 }); s.append(P);
          sbtn(ctx, 'Signalwort', btn => { btn.disabled = true; P.setAttribute('opacity', 1); ctx.later(() => { b.textContent = 'Lesen'; b.style.fill = '#ffc52e'; sag('Das Lesen macht mir Spaß.'); }, 700); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'groß: das Lesen', ok: 1 }, { t: 'klein: das lesen', fb: 'Mit dem Artikel „das“ wird das Verb zum Nomen.' }],
          ok: 'Signalwörter für Großschreibung: Artikel (das, beim, zum) und Mengenwörter (viel, etwas, nichts, alles).' })
      },
      { id: 'c1', pts: 2,
        q: 'Groß oder klein? Achte auf Signalwörter.',
        how: 'Tippe auf die Signalwörter.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Sechs Signalwörter: das, beim, zum, viel, etwas, nichts');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 80, fill: '#121a36' }));
          ['das', 'beim', 'zum', 'viel', 'etwas', 'nichts'].forEach((w, i) => { const g = sv('g', {}); g.append(sv('rect', { x: 10 + i * 68, y: 20, width: 62, height: 40, rx: 8, fill: '#ffc52e' })); tx(g, 41 + i * 68, 45, w, 'ink').setAttribute('style', 'font:700 14px var(--f-body)'); s.append(g); tap(g, () => sag(w), w); });
          return s;
        },
        ui: Task.classify({ cats: ['groß', 'klein'],
          items: [{ t: 'beim ▢chwimmen', a: 0 }, { t: 'etwas ▢utes', a: 0 }, { t: 'Wir ▢chwimmen gern.', a: 1, fb: 'Hier ist „schwimmen“ ein Verb.' }, { t: 'viel ▢eues', a: 0 }, { t: 'Das Essen ist ▢ut.', a: 1, fb: 'Hier ist „gut“ ein Adjektiv.' }],
          ok: 'beim Schwimmen, etwas Gutes, viel Neues – aber: Wir schwimmen. Das Essen ist gut.' })
      }
    ]
  },
  {
    block: 5, title: 'Proben für Wortstämme', sub: 'B2 6',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Am Wortende hört man oft „t“, auch wenn man „d“ schreibt. d oder t?',
        how: 'Verlängere das Wort.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Ein Fahrrad mit Rad; aus das Ra? wird die Räder, jetzt hört man das d');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          ding(s, 'fahrrad', 90, 56, 0.9);
          const a = tx(s, 280, 46, 'das Ra▢', ''); a.setAttribute('style', 'font:700 22px var(--f-body)'); const b = tx(s, 280, 82, '', 'y'); b.setAttribute('style', 'font:700 18px var(--f-body)');
          sbtn(ctx, 'Verlängern', btn => { btn.disabled = true; b.textContent = 'die Rä-der → d'; sag('die Räder'); ctx.later(() => a.textContent = 'das Rad', 800); });
          return s;
        },
        ui: Task.classify({ cats: ['d', 't'],
          items: [{ t: 'der Hun▢ (Tier)', a: 0, fb: 'die Hunde' }, { t: 'das Bro▢', a: 1, fb: 'die Brote' }, { t: 'die Han▢', a: 0, fb: 'die Hände' }, { t: 'der Mona▢', a: 1, fb: 'die Monate' }, { t: 'das Zel▢', a: 1, fb: 'die Zelte' }, { t: 'der Wal▢ (viele Bäume)', a: 0, fb: 'die Wälder' }],
          ok: 'Verlängerungsprobe: Plural bilden oder ein passendes Wort suchen – dann hört man den Laut deutlich. Genauso bei b/p und g/k: Kalb – Kälber, Tag – Tage.' })
      },
      { id: 'd2', pts: 2,
        q: 'ä oder e? Suche ein verwandtes Wort mit a.',
        how: 'Hör dir die Wortpaare an.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Ein Wortstamm Land wächst wie ein Baum zu Länder, ländlich');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }), sv('path', { d: 'M210 90V50M210 60l-60-30M210 60l60-30', stroke: '#4fcf8a', 'stroke-width': 3, fill: 'none' }));
          tx(s, 210, 98, 'Land', 'y').setAttribute('style', 'font:700 16px var(--f-body)'); tx(s, 130, 24, 'die Länder', ''); tx(s, 290, 24, 'ländlich', '');
          hoer(ctx, 'Wortpaare', ['Land, Länder.', 'backen, Bäcker.', 'kalt, Kälte.']);
          return s;
        },
        ui: Task.classify({ cats: ['ä', 'e'],
          items: [{ t: 'die L▢nder', a: 0, fb: 'das Land' }, { t: 'der B▢cker', a: 0, fb: 'backen' }, { t: 'das F▢nster', a: 1 }, { t: 'die K▢lte', a: 0, fb: 'kalt' }, { t: 'das H▢ft', a: 1 }],
          ok: 'Stammprinzip: Verwandte Wörter schreibt man gleich. Darum Bäcker mit ä (backen) und Häuser mit äu (Haus).' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
