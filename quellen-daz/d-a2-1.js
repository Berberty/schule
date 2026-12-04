BLOCKS = ['Was hast du erlebt?', 'Freizeit und Verein', 'Wohnen und Nachbarn', 'Feste im Jahreskreis', 'Wetter und Jahreszeiten', 'Märchen und Sagen', 'Nachrichten schreiben'];
function HERO(host) { heroWoerter(host, [['ball', 'gespielt'], ['apfel', 'gegessen'], ['buch', 'gelesen'], ['zug', 'gefahren'], ['koffer', 'gereist']], 'Gestern, am Wochenende, in den Ferien: Was hast du erlebt?', { oben: '#2a4a7a', unten: '#e8b87a' }); }
const ROAD_ALL = [];
/* Kalenderblatt, das von heute auf gestern blättert */
function kalender(ctx, s, x, y) { const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('rect', { x: -40, y: -36, width: 80, height: 76, rx: 8, fill: '#eef2fb' }), sv('rect', { x: -40, y: -36, width: 80, height: 22, rx: 8, fill: '#c0304a' })); const t = tx(g, 0, 22, 'heute', 'ink'); t.setAttribute('style', 'font:700 17px var(--f-body)'); s.append(g); g.t = t; return g; }

const ALLCOURSE = [
  {
    block: 0, title: 'Perfekt mit haben', sub: 'A2 1',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Gestern war Samstag. Was hast du gemacht?',
        how: 'Blättere zurück zu gestern.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein Kalenderblatt blättert von heute zu gestern; der Satz Ich spiele Fußball wird zu Ich habe Fußball gespielt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          const k = kalender(ctx, s, 54, 70);
          const S = satzBau(ctx, s, [['Ich'], ['spiele', '#ffc52e'], ['Fußball.']], 60, { w: 520 });
          const S2 = satzBau(ctx, s, [['Ich'], ['habe', '#ffc52e'], ['Fußball'], ['gespielt.', '#ff8a4c']], 110, { w: 520 }); S2.B.forEach(([g]) => g.setAttribute('opacity', 0));
          sbtn(ctx, 'Zurückblättern', b => { b.disabled = true; k.t.textContent = 'gestern'; S2.B.forEach(([g], i) => ctx.later(() => g.setAttribute('opacity', 1), 300 + i * 300)); ctx.later(() => sag('Ich habe Fußball gespielt.'), 1500); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich habe Fußball gespielt.', ok: 1 }, { t: 'Ich habe Fußball spielen.', fb: 'Im Perfekt steht am Ende das Partizip: gespielt.' }, { t: 'Ich habe gespielt Fußball.', fb: 'Das Partizip steht ganz am Ende.' }],
          ok: 'Perfekt = haben + Partizip am Ende: Ich habe Fußball gespielt.' })
      },
      { id: 'a1', pts: 2,
        q: 'Ergänze: Was hat Mia am Wochenende gemacht?',
        how: 'Hör zu, was Mia erzählt.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Drei Bilder: ein Fußball, eine Pizza-Schachtel, ein Kopfhörer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          bildKarten(ctx, s, [['ball', 'Fußball', 'Am Samstag habe ich Fußball gespielt.'], ['brot', 'kaufen', 'Am Sonntag habe ich Brot gekauft.'], ['gitarre', 'Musik', 'Dann habe ich Musik gehört.']], { y: 60, b: 76 });
          hoer(ctx, 'Hör zu', 'Am Samstag habe ich Fußball gespielt. Am Sonntag habe ich Brot gekauft. Dann habe ich Musik gehört.', 0.85);
          return s;
        },
        ui: SL({ sym: false,
          html: 'Am Samstag [[0]] ich Fußball [[1]].<br>Am Sonntag habe ich Brot [[2]].<br>Dann habe ich Musik [[3]].',
          chips: [C('a', 'habe'), C('b', 'gespielt'), C('c', 'gekauft'), C('d', 'gehört'), C('e', 'hat'), C('f', 'spielt')], want: ['a', 'b', 'c', 'd'],
          ok: 'spielen → gespielt, kaufen → gekauft, hören → gehört: ge- + Stamm + -t.' })
      }
    ]
  },
  {
    block: 0, title: 'ge-…-en', sub: 'A2 1',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Ich habe einen Apfel … Was passt?',
        how: 'Iss den Apfel.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein roter Apfel; mit jedem Tippen fehlt ein Stück, am Ende bleibt das Kerngehäuse');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          const a = ding(s, 'apfel', 210, 72, 2); const B = [];
          const biss = () => { if (B.length >= 4) return; const c = sv('circle', { cx: 210 + [52, -52, 30, -30][B.length], cy: 72 + [0, 6, -36, 40][B.length], r: 22, fill: '#121a36' }); s.append(c); B.push(c); if (B.length === 4) { ctx.cap('Ich habe einen Apfel gegessen.'); sag('Ich habe einen Apfel gegessen.'); } };
          sbtn(ctx, 'Abbeißen', biss);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'gegessen', ok: 1 }, { t: 'geesst', fb: 'essen ist ein starkes Verb: ge- … -en.' }, { t: 'gegesst', fb: 'Hier endet das Partizip auf -en.' }],
          ok: 'essen → gegessen. Starke Verben enden im Partizip auf -en.' })
      },
      { id: 'b1', pts: 2,
        q: 'Welches Partizip gehört zu welchem Verb?',
        how: 'Tippe auf die Karten: Die Maschine baut das Partizip.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Wortmaschine: Ein Verb kommt hinein, vorn klebt sich ge- an, hinten -en; manchmal ändert sich der Vokal');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }), sv('rect', { x: 150, y: 30, width: 120, height: 70, rx: 10, fill: '#2a3560', stroke: '#6ea0ff', 'stroke-width': 2 }));
          const zr = sv('g', { transform: 'translate(210 65)' }); for (let i = 0; i < 8; i++) zr.append(sv('rect', { x: -3, y: -24, width: 6, height: 8, fill: '#9aa7c7', transform: `rotate(${i * 45})` })); zr.append(sv('circle', { r: 18, fill: '#5b6788' })); s.append(zr);
          const ein = tx(s, 75, 70, '', ''), aus = tx(s, 345, 70, '', 'y'); [ein, aus].forEach(t => t.setAttribute('style', 'font:700 20px var(--f-body)'));
          const V = [['trinken', 'getrunken'], ['lesen', 'gelesen'], ['sehen', 'gesehen'], ['schreiben', 'geschrieben']]; let k = 0, r = 0;
          loop(ctx, (t, dt) => { r += dt * 60; zr.setAttribute('transform', `translate(210 65) rotate(${r.toFixed(0)})`); });
          const go = () => { const [a, b] = V[k % 4]; ein.textContent = a; aus.textContent = ''; ctx.later(() => { aus.textContent = b; sag(`${a}, ${b}`); }, 900); k++; };
          sbtn(ctx, 'Nächstes Verb', go); go();
          return s;
        },
        ui: Task.match({
          pairs: [['essen', 'gegessen'], ['trinken', 'getrunken'], ['lesen', 'gelesen'], ['sehen', 'gesehen'], ['schreiben', 'geschrieben']],
          ok: 'Starke Verben: ge- … -en, oft mit anderem Vokal (trinken → getrunken, schreiben → geschrieben). Man lernt sie am besten auswendig.' })
      }
    ]
  },
  {
    block: 0, title: 'Perfekt mit sein', sub: 'A2 1',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Bei Bewegung von A nach B steht „sein“. Ich … nach München gefahren.',
        how: 'Fahr mit dem Zug nach München.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Eine Zugstrecke von Bergen nach München; der Zug fährt los');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#3f6a3c' }), sv('path', { d: 'M40 96C140 60 280 120 380 70', stroke: '#2a2a32', 'stroke-width': 8, fill: 'none' }), sv('path', { d: 'M40 96C140 60 280 120 380 70', stroke: '#9aa7c7', 'stroke-width': 1.5, fill: 'none', 'stroke-dasharray': '3 5' }));
          [['Bergen', 40, 96], ['München', 380, 70]].forEach(([n, x, y]) => { s.append(sv('circle', { cx: x, cy: y, r: 7, fill: '#ffc52e' })); tx(s, x, y + 24, n, 'y'); });
          const P = sv('path', { d: 'M40 96C140 60 280 120 380 70', fill: 'none' }); s.append(P); const L = P.getTotalLength(); const z = ding(s, 'zug', 40, 96, 0.5);
          sbtn(ctx, 'Losfahren', b => { b.disabled = true; play(ctx, 3, k => { const p = P.getPointAtLength(L * k); z.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y - 12).toFixed(1)}) scale(0.5)`); }, () => sag('Ich bin nach München gefahren.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'bin', ok: 1 }, { t: 'habe', fb: 'Bei Bewegung von einem Ort zum anderen steht sein.' }, { t: 'hat', fb: 'hat passt zu er, sie, es.' }],
          ok: 'Ich bin nach München gefahren. Ich bin gegangen, ich bin geflogen: Bewegung → sein.' })
      },
      { id: 'c1', pts: 2,
        q: 'haben oder sein?',
        how: 'Tippe auf die Bilder: Bewegt sich etwas?',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Bildkarten: Zug, Fahrrad, Buch, Apfel, Ball');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['zug', 'fahren', 'Ich bin gefahren.'], ['fuss', 'gehen', 'Ich bin gegangen.'], ['buch', 'lesen', 'Ich habe gelesen.'], ['apfel', 'essen', 'Ich habe gegessen.'], ['ball', 'spielen', 'Ich habe gespielt.']], { y: 70, b: 74 });
          return s;
        },
        ui: Task.classify({ cats: ['ich habe …', 'ich bin …'],
          items: [{ t: 'gefahren', a: 1 }, { t: 'gegangen', a: 1 }, { t: 'gekommen', a: 1 }, { t: 'gespielt', a: 0 }, { t: 'gegessen', a: 0 }, { t: 'gelesen', a: 0 }],
          ok: 'Mit sein: gefahren, gegangen, gekommen, geflogen (Bewegung). Die meisten anderen Verben haben haben.' })
      }
    ]
  },
  {
    block: 0, title: 'Odysseus erzählt', sub: 'A2 1',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Eine griechische Sage: die Irrfahrt des Odysseus. Richtig oder falsch?',
        how: 'Schick das Schiff über das Meer. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Das Mittelmeer mit Inseln; ein kleines Segelschiff fährt von Troja über viele Inseln nach Ithaka');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#1d4aa0' }));
          const I = [[380, 30, 'Troja'], [300, 90, ''], [220, 40, ''], [150, 100, ''], [40, 60, 'Ithaka']]; I.forEach(([x, y, n]) => { s.append(sv('ellipse', { cx: x, cy: y, rx: 22, ry: 12, fill: '#c8b078' })); if (n) tx(s, x, y + 28, n, 'y sm'); });
          const P = sv('path', { d: 'M380 46C340 80 320 100 300 104S230 30 220 56S170 120 150 112S60 90 40 74', stroke: '#eef2fb', 'stroke-width': 1.2, fill: 'none', 'stroke-dasharray': '3 5' }); s.append(P); const L = P.getTotalLength();
          const sch = sv('g', {}); sch.append(sv('path', { d: 'M-10 0H10L6 5H-6Z', fill: '#7a4a24' }), sv('path', { d: 'M0 0V-14L9 -2H0Z', fill: '#eef2fb' })); s.append(sch); sch.setAttribute('transform', 'translate(380 46)');
          const jt = tx(s, 70, 20, '', 'y sm');
          slider(ctx, { label: 'Jahre', min: 0, max: 10, step: 1, value: 0, fmt: v => String(v), on: v => { const p = P.getPointAtLength(L * v / 10); sch.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); jt.textContent = v === 10 ? 'Zu Hause!' : ''; } });
          deText(ctx, ['Nach dem Krieg um Troja ist Odysseus mit seinem Schiff losgefahren.', 'Er hat zehn Jahre lang den Weg nach Hause gesucht.', 'Er hat gegen einen Riesen mit nur einem Auge gekämpft.', 'Zum Schluss ist er allein nach Ithaka gekommen.']);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Odysseus ist mit dem Schiff gefahren.', a: 0 }, { t: 'Er hat zwei Jahre lang den Weg gesucht.', a: 1, fb: 'Es waren zehn Jahre.' }, { t: 'Er hat gegen einen Riesen gekämpft.', a: 0 }, { t: 'Er ist mit vielen Freunden nach Hause gekommen.', a: 1, fb: 'Er ist allein nach Ithaka gekommen.' }],
          ok: 'So erzählt man im Gespräch: im Perfekt. Eine lange Reise heißt bis heute „Odyssee“.' })
      },
      { id: 'd2', pts: 2,
        q: 'Ergänze die Sätze über Odysseus.',
        how: 'Lies die Sage oben noch einmal.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Segelschiff schaukelt auf den Wellen vor einer Insel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: linDef(s, gid('m'), '#e8a46a', '#1d4aa0') }), sv('path', { d: 'M0 80Q105 70 210 80T420 80V110H0Z', fill: '#1d4aa0' }), sv('ellipse', { cx: 80, cy: 82, rx: 60, ry: 14, fill: '#c8b078' }));
          const sch = sv('g', {}); sch.append(sv('path', { d: 'M-30 0H30L20 12H-20Z', fill: '#7a4a24' }), sv('path', { d: 'M0 0V-44L26 -6H0Z', fill: '#eef2fb' }), sv('path', { d: 'M0 -44V-6L-20 -10Z', fill: '#c0304a' })); s.append(sch);
          loop(ctx, t => sch.setAttribute('transform', `translate(${(280 - 10 * Math.sin(t * 0.4)).toFixed(1)} ${(78 + 3 * Math.sin(t * 1.5)).toFixed(1)}) rotate(${(4 * Math.sin(t * 1.3)).toFixed(1)})`));
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: 'Odysseus [[0]] zehn Jahre lang [[1]].<br>Endlich [[2]] er nach Ithaka [[3]].',
          chips: [C('a', 'ist'), C('b', 'hat'), C('c', 'gereist'), C('d', 'gekommen'), C('e', 'gekommt')], want: ['a', 'c', 'a', 'd'],
          ok: 'Er ist gereist, er ist gekommen: Bewegung, darum sein. kommen → gekommen.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
