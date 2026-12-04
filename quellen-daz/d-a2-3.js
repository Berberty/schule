BLOCKS = ['Was hast du erlebt?', 'Freizeit und Verein', 'Wohnen und Nachbarn', 'Feste im Jahreskreis', 'Wetter und Jahreszeiten', 'Märchen und Sagen', 'Nachrichten schreiben'];
function HERO(host) { heroWoerter(host, [['sofa', 'das Sofa'], ['bett', 'das Bett'], ['tisch', 'der Tisch'], ['lampe', 'die Lampe'], ['schluessel', 'der Schlüssel']], 'Wo steht was? Wohin kommt was?', { szene: s => { haus(s, 160, 252, 1.4); haus(s, 300, 252, 1.2, { dach: '#5a3a2a' }); haus(s, 450, 252, 1.3); } }); }
const ROAD_ALL = [];
/* Katze (Tier, keine Menschen); Fußpunkt Mitte unten */
function katze(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), c = '#e8984a', d = '#8a4a1a'; const sw = sv('path', { d: 'M18 -10C34 -14 36 -30 28 -36', stroke: c, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }); g.append(sw, sv('ellipse', { cx: 2, cy: -12, rx: 20, ry: 12, fill: c, stroke: d }), sv('circle', { cx: -16, cy: -24, r: 10, fill: c, stroke: d }), sv('path', { d: 'M-24 -30L-24 -40L-18 -33M-12 -33L-8 -40L-8 -30', fill: c, stroke: d }), sv('circle', { cx: -19, cy: -25, r: 1.5, fill: '#1a1a22' }), sv('circle', { cx: -13, cy: -25, r: 1.5, fill: '#1a1a22' }), sv('path', { d: 'M-10 -2v2M10 -2v2', stroke: d, 'stroke-width': 3 })); s.append(g); g.sw = sw; return g; }
/* Wohnzimmer mit Möbeln; liefert Ankerpunkte */
function zimmer(s) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#e8dcc4' }), sv('rect', { x: 0, y: 150, width: 420, height: 30, fill: '#a8783c' }));
  ding(s, 'sofa', 80, 132, 1.3); ding(s, 'tisch', 230, 128, 1.2); ding(s, 'schrank', 360, 120, 1.2); const l = sv('g', {}); l.append(sv('path', { d: 'M230 0V40', stroke: '#6a6a72', 'stroke-width': 2 }), sv('path', { d: 'M212 56L222 40H238L248 56Z', fill: '#ffc52e' })); s.append(l);
  return { sofa: [80, 112], unter: [230, 150], auf: [230, 118], neben: [310, 150], bett: [0, 0] };
}

const ALLCOURSE = [
  {
    block: 2, title: 'Zimmer und Möbel', sub: 'A2 3',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'In welchem Zimmer schläfst du?',
        how: 'Tippe auf die Zimmer im Haus.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Haus im Schnitt mit vier Zimmern: Küche, Bad, Wohnzimmer, Schlafzimmer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#121a36' }), sv('path', { d: 'M60 60L210 10L360 60Z', fill: '#8a3a2a' }), sv('rect', { x: 70, y: 60, width: 280, height: 124, fill: '#d8ccb4' }), sv('path', { d: 'M210 60V184M70 122H350', stroke: '#6a5a44', 'stroke-width': 4 }));
          const Z = [['die Küche', 'tisch', 140, 96], ['das Bad', 'welle', 280, 96], ['das Wohnzimmer', 'sofa', 140, 158], ['das Schlafzimmer', 'bett', 280, 158]];
          Z.forEach(([n, a, x, y]) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 66, y: y - 34, width: 132, height: 58, fill: 'transparent' })); ding(g, a, x, y - 6, 0.8); const t = tx(g, x, y + 22, n.split(' ')[1], 'ink sm'); t.setAttribute('style', 'font:700 11px var(--f-body)'); s.append(g); tap(g, () => sag(n), n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'im Schlafzimmer', ok: 1 }, { t: 'in der Küche', fb: 'In der Küche kocht man.' }, { t: 'im Bad', fb: 'Im Bad wäscht man sich.' }],
          ok: 'Im Schlafzimmer steht das Bett. Viele Kinder haben auch ein Kinderzimmer.' })
      },
      { id: 'a1', pts: 2,
        q: 'der, die oder das?',
        how: 'Tippe auf die Möbel.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Sechs Bildkarten: Tisch, Stuhl, Schrank, Lampe, Sofa, Bett');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['tisch', 'Tisch', 'der Tisch'], ['stuhl', 'Stuhl', 'der Stuhl'], ['schrank', 'Schrank', 'der Schrank'], ['lampe', 'Lampe', 'die Lampe'], ['sofa', 'Sofa', 'das Sofa'], ['bett', 'Bett', 'das Bett']], { y: 70, b: 62 });
          return s;
        },
        ui: Task.classify({ cats: ['<b style="color:#5aa2ff">der</b>', '<b style="color:#ff6f9f">die</b>', '<b style="color:#5fd17a">das</b>'],
          items: [{ t: 'Tisch', a: 0 }, { t: 'Stuhl', a: 0 }, { t: 'Schrank', a: 0 }, { t: 'Lampe', a: 1 }, { t: 'Sofa', a: 2 }, { t: 'Bett', a: 2 }],
          ok: 'der Tisch, der Stuhl, der Schrank · die Lampe · das Sofa, das Bett.' })
      }
    ]
  },
  {
    block: 2, title: 'Wo? Mit Dativ', sub: 'A2 3',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Die Katze liegt … Sofa. Was passt?',
        how: 'Setz die Katze an verschiedene Orte.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Wohnzimmer mit Sofa, Tisch, Schrank und Lampe; eine Katze lässt sich auf, unter und neben die Möbel setzen');
          const A = zimmer(s), k = katze(s, 80, 112, 1);
          const O = [['auf dem Sofa', A.sofa], ['unter dem Tisch', A.unter], ['auf dem Tisch', A.auf], ['neben dem Schrank', A.neben]];
          loop(ctx, t => k.sw.setAttribute('transform', `rotate(${(10 * Math.sin(t * 3)).toFixed(1)} 18 -10)`));
          slider(ctx, { label: 'Wo ist die Katze?', min: 0, max: 3, step: 1, value: 0, fmt: v => O[v][0], on: v => { const [x, y] = O[v][1]; k.setAttribute('transform', `translate(${x} ${y})`); sag('Die Katze liegt ' + O[v][0] + '.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'auf dem', ok: 1 }, { t: 'auf der', fb: 'das Sofa ist neutral: auf dem Sofa.' }, { t: 'auf das', fb: 'Die Katze liegt schon dort. Bei „Wo?“ steht der Dativ: auf dem.' }],
          ok: 'Wo? → Dativ: auf dem Sofa, unter dem Tisch, neben dem Schrank.' })
      },
      { id: 'b1', pts: 2,
        q: 'Ein Märchen der Brüder Grimm: Schneewittchen kommt in das Haus der sieben Zwerge. Ergänze: Wo ist was?',
        how: 'Tippe auf die Stühlchen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein kleines Haus von innen: ein langer Tisch mit sieben kleinen Tellern, sieben Stühlchen und sieben Bettchen an der Wand; über dem Tisch hängt eine Lampe');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#d8c0a0' }), sv('rect', { x: 0, y: 146, width: 420, height: 24, fill: '#8a5a2c' }));
          for (let i = 0; i < 7; i++) { s.append(sv('rect', { x: 14 + i * 58, y: 18, width: 48, height: 22, rx: 3, fill: '#5aa2ff' }), sv('rect', { x: 14 + i * 58, y: 14, width: 14, height: 8, rx: 2, fill: '#eef2fb' })); }
          s.append(sv('rect', { x: 60, y: 100, width: 300, height: 8, fill: '#a8783c' }), sv('path', { d: 'M70 108V140M350 108V140', stroke: '#6b4422', 'stroke-width': 5 }));
          for (let i = 0; i < 7; i++) s.append(sv('ellipse', { cx: 82 + i * 43, cy: 98, rx: 15, ry: 4, fill: '#eef2fb', stroke: '#9aa7c7' }));
          s.append(sv('path', { d: 'M210 40V64', stroke: '#6a6a72', 'stroke-width': 2 }), sv('path', { d: 'M196 76L204 64H216L224 76Z', fill: '#ffc52e' }));
          const ST = []; for (let i = 0; i < 7; i++) { const g = ding(s, 'stuhl', 82 + i * 43, 132, 0.5); ST.push(g); tap(g, () => { g.setAttribute('transform', `translate(${82 + i * 43} 132) rotate(8) scale(0.5)`); ctx.later(() => g.setAttribute('transform', `translate(${82 + i * 43} 132) scale(0.5)`), 300); const z = 'Wer hat auf meinem Stühlchen gesessen?'; ctx.cap(z); sag(z); }, 'Stühlchen ' + (i + 1)); }
          return s;
        },
        ui: SL({ sym: false,
          html: 'Schneewittchen schläft [[0]] Bett.<br>Die Teller stehen [[1]] Tisch.<br>Die Lampe hängt [[2]] Tisch.',
          chips: [C('a', 'im'), C('b', 'auf dem'), C('c', 'über dem'), C('d', 'in das'), C('e', 'auf den')], want: ['a', 'b', 'c'],
          ok: 'im (= in dem) Bett, auf dem Tisch, über dem Tisch. Im Märchen fragen die Zwerge: „Wer hat auf meinem Stühlchen gesessen? Wer hat von meinem Tellerchen gegessen?“' })
      }
    ]
  },
  {
    block: 2, title: 'Wohin? Mit Akkusativ', sub: 'A2 3',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Die Katze springt … Sofa. Was passt?',
        how: 'Lass die Katze springen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Das Wohnzimmer; die Katze springt vom Boden auf das Sofa');
          const A = zimmer(s), k = katze(s, 170, 150, 1);
          sbtn(ctx, 'Springen', b => { b.disabled = true; play(ctx, 0.9, q => k.setAttribute('transform', `translate(${lerp(170, 80, q).toFixed(1)} ${(lerp(150, 112, q) - 50 * Math.sin(Math.PI * q)).toFixed(1)})`), () => { sag('Die Katze springt auf das Sofa. Jetzt liegt sie auf dem Sofa.'); ctx.cap('Wohin? auf das Sofa · Wo? auf dem Sofa'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'auf das', ok: 1 }, { t: 'auf dem', fb: 'Hier bewegt sich die Katze: Wohin? Dann steht der Akkusativ.' }, { t: 'auf der', fb: 'das Sofa ist neutral.' }],
          ok: 'Wohin? → Akkusativ: Die Katze springt auf das Sofa (kurz: aufs Sofa).' })
      },
      { id: 'c1', pts: 2,
        q: 'Wo? oder Wohin?',
        how: 'Lass das Buch fallen und liegen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Tisch; ein Buch bewegt sich auf den Tisch und liegt dann darauf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#e8dcc4' }), sv('rect', { x: 0, y: 130, width: 420, height: 20, fill: '#a8783c' })); ding(s, 'tisch', 210, 112, 2.2);
          const b = ding(s, 'buch', 80, 40, 0.8); const pf = sv('path', { d: 'M110 40C160 20 190 40 200 70', stroke: '#ff8a4c', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '6 5' }); s.append(pf);
          const l1 = tx(s, 340, 40, 'Wohin?', ''), l2 = tx(s, 340, 66, '', 'y'); l1.setAttribute('style', 'font:700 18px var(--f-display);fill:#ff8a4c'); l2.setAttribute('style', 'font:700 15px var(--f-body);fill:#2d3a8a');
          sbtn(ctx, 'Hinlegen', () => { l1.textContent = 'Wohin?'; l1.style.fill = '#ff8a4c'; l2.textContent = 'auf den Tisch'; play(ctx, 1, q => b.setAttribute('transform', `translate(${lerp(80, 210, q).toFixed(1)} ${(lerp(40, 84, q) - 30 * Math.sin(Math.PI * q)).toFixed(1)}) scale(0.8)`), () => { sag('Ich lege das Buch auf den Tisch.'); ctx.later(() => { l1.textContent = 'Wo?'; l1.style.fill = '#2d6ad8'; l2.textContent = 'auf dem Tisch'; sag('Das Buch liegt auf dem Tisch.'); }, 1800); }); });
          return s;
        },
        ui: Task.classify({ cats: ['Wo? (Dativ)', 'Wohin? (Akkusativ)'],
          items: [{ t: 'Das Buch liegt auf dem Tisch.', a: 0 }, { t: 'Ich lege das Buch auf den Tisch.', a: 1 }, { t: 'Ich bin in der Küche.', a: 0 }, { t: 'Ich gehe in die Küche.', a: 1 }, { t: 'Die Lampe hängt über dem Tisch.', a: 0 }, { t: 'Ich hänge das Bild an die Wand.', a: 1 }],
          ok: 'liegen, stehen, hängen, sein → Wo? → Dativ · legen, stellen, hängen (etwas), gehen → Wohin? → Akkusativ.' })
      }
    ]
  },
  {
    block: 2, title: 'Hausordnung und Müll', sub: 'A2 3',
    steps: [
      { id: 'd1', pts: 2,
        q: 'In Deutschland trennt man den Müll. Was kommt wohin?',
        how: 'Tippe auf die Tonnen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Mülltonnen nebeneinander: braun für Bio, gelb für Verpackung, blau für Papier, grün für Glas');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#3f5a3c' }), sv('rect', { x: 0, y: 128, width: 420, height: 22, fill: '#6a6a72' }));
          [['#7a4a24', 'Bio', 'Biomüll: Obst, Gemüse, Kaffeesatz'], ['#ffd200', 'Gelb', 'Gelber Sack: Verpackungen aus Plastik und Metall'], ['#2d5fb4', 'Papier', 'Papier: Zeitungen, Hefte, Kartons'], ['#2f7a42', 'Glas', 'Glas: Flaschen und Gläser']].forEach(([c, n, z], i) => { const x = 60 + i * 100, g = sv('g', {}); g.append(sv('path', { d: `M${x - 30} 48H${x + 30}L${x + 26} 128H${x - 26}Z`, fill: c, stroke: '#0a1126', 'stroke-width': 1.5 }), sv('rect', { x: x - 34, y: 38, width: 68, height: 12, rx: 3, fill: c, stroke: '#0a1126', 'stroke-width': 1.5 })); const t = tx(g, x, 94, n, ''); t.setAttribute('style', `font:700 14px var(--f-body);fill:${c === '#ffd200' ? '#0a1126' : '#fff'}`); s.append(g); const deckel = g.children[1]; tap(g, () => { deckel.setAttribute('transform', `rotate(-25 ${x - 34} 44)`); ctx.later(() => deckel.removeAttribute('transform'), 600); ctx.cap(z); sag(z); }, n); });
          return s;
        },
        ui: Task.match({
          pairs: [['die Bananenschale', 'in den Biomüll'], ['der Joghurtbecher', 'in den Gelben Sack'], ['die Zeitung', 'ins Altpapier'], ['die leere Glasflasche', 'in den Glascontainer'], ['die alte Batterie', 'zur Sammelbox im Supermarkt']],
          ok: 'Batterien gehören nie in den normalen Müll. Im Supermarkt gibt es Sammelboxen.' })
      },
      { id: 'd2', pts: 2,
        q: 'Lies die Hausordnung. Ist das in Ordnung?',
        how: 'Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 70, 'Ein Treppenhaus mit einem Aushang am Schwarzen Brett; über der Tür ein Mond');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 70, fill: '#2a3050' }), sv('rect', { x: 150, y: 8, width: 120, height: 56, fill: '#efe6cf' }), sv('circle', { cx: 210, cy: 12, r: 3, fill: '#c0304a' }));
          const t = tx(s, 210, 32, 'Hausordnung', 'ink'); t.setAttribute('style', 'font:700 14px var(--f-display)'); for (let i = 0; i < 3; i++) s.append(sv('path', { d: `M164 ${42 + i * 7}h${92 - i * 16}`, stroke: '#9aa7c7', 'stroke-width': 2 }));
          const mo = sv('path', { d: 'M360 14a14 14 0 1 0 11 22a11 11 0 1 1-11-22Z', fill: '#eef2c8' }); s.append(mo); loop(ctx, q => mo.setAttribute('opacity', (0.6 + 0.4 * Math.sin(q)).toFixed(2)));
          deText(ctx, ['Nachtruhe ist von 22 Uhr bis 6 Uhr.', 'Fahrräder gehören in den Keller, nicht ins Treppenhaus.', 'Bitte den Müll trennen.']);
          return s;
        },
        ui: Task.classify({ cats: ['in Ordnung', 'nicht in Ordnung'],
          items: [{ t: 'Um 23 Uhr laut Musik hören.', a: 1, fb: 'Ab 22 Uhr ist Nachtruhe.' }, { t: 'Um 17 Uhr Gitarre üben.', a: 0 }, { t: 'Das Fahrrad im Treppenhaus abstellen.', a: 1, fb: 'Fahrräder gehören in den Keller.' }, { t: 'Glasflaschen in den Glascontainer bringen.', a: 0 }],
          ok: 'Eine Hausordnung regelt das Zusammenleben im Haus. Wer sie kennt, hat weniger Ärger mit den Nachbarn.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
