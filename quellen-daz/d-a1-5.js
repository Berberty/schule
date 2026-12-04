BLOCKS = ['Hallo! Wer bist du?', 'Meine Schule', 'Familie und Freunde', 'Essen und Einkaufen', 'Mein Tag', 'In der Stadt', 'Körper und Gesundheit'];
function HERO(host) { heroWoerter(host, [['uhr', 'aufstehen'], ['apfel', 'frühstücken'], ['rucksack0', 'zur Schule'], ['heft', 'Hausaufgaben'], ['bett', 'schlafen']].map(([a, w]) => [a === 'rucksack0' ? 'buch' : a, w]), 'Vom Aufstehen bis zum Schlafengehen.', { oben: '#3a2a6a', unten: '#e8a46a' }); }
const ROAD_ALL = [];
const TAG = [['uhr', 'aufstehen', 'Ich stehe auf.', 7], ['apfel', 'frühstücken', 'Ich frühstücke.', 7.5], ['buch', 'Schule', 'Ich gehe zur Schule.', 8], ['heft', 'Hausaufgaben', 'Ich mache Hausaufgaben.', 15], ['ball', 'Freizeit', 'Ich spiele Fußball.', 17], ['bett', 'schlafen', 'Ich gehe ins Bett.', 21]];
function zeit(h, m) { return `${h}:${String(m).padStart(2, '0')}`; }
const ZW = ['zwölf', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
function uhrWort(h, m) { const n = ZW[(h + 1) % 12 || 12], a = ZW[h % 12 || 12]; return m === 0 ? `${a} Uhr` : m === 15 ? `Viertel nach ${a}` : m === 30 ? `halb ${n}` : `Viertel vor ${n}`; }

const ALLCOURSE = [
  {
    block: 4, title: 'Mein Tagesablauf', sub: 'A1 5',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Was machst du am Morgen zuerst?',
        how: 'Schieb den Tag weiter.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Zeitstrahl durch den Tag mit sechs Bildern; eine Sonne wandert mit, das aktuelle Bild leuchtet');
          const set0 = tagHimmelKlein(ctx, s);
          const G = TAG.map(([a, w], i) => { const x = 40 + i * 68, g = sv('g', {}); g.append(sv('circle', { cx: x, cy: 112, r: 26, fill: '#2a3560', stroke: '#3a4a80', 'stroke-width': 2 })); ding(g, a, x, 112, 0.55); const t = tx(g, x, 158, w, 'sm'); t.setAttribute('style', 'font:700 11.5px var(--f-body);paint-order:stroke;stroke:#0a1126;stroke-width:3px'); s.append(g); return g; });
          slider(ctx, { label: 'Tag', min: 0, max: 5, step: 1, value: 0, fmt: v => TAG[v][1], on: v => { set0(TAG[v][3]); G.forEach((g, i) => g.firstChild.setAttribute('stroke', i === v ? '#ffc52e' : '#3a4a80')); sag(TAG[v][2]); } }); set0(7);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich stehe auf.', ok: 1 }, { t: 'Ich gehe ins Bett.', fb: 'Das machst du am Abend.' }, { t: 'Ich mache Hausaufgaben.', fb: 'Das machst du am Nachmittag.' }],
          ok: 'Zuerst: Ich stehe auf. Dann: Ich frühstücke.' })
      },
      { id: 'a1', pts: 2,
        q: 'Wann machst du das: morgens, nachmittags oder abends?',
        how: 'Schieb den Tag und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Der Zeitstrahl durch den Tag mit sechs Bildern');
          const set0 = tagHimmelKlein(ctx, s);
          TAG.forEach(([a, w], i) => { const x = 40 + i * 68, g = sv('g', {}); g.append(sv('circle', { cx: x, cy: 112, r: 26, fill: '#2a3560', stroke: '#3a4a80', 'stroke-width': 2 })); ding(g, a, x, 112, 0.55); s.append(g); tap(g, () => { set0(TAG[i][3]); sag(TAG[i][2]); }, w); });
          slider(ctx, { label: 'Uhrzeit', min: 6, max: 22, step: 1, value: 7, fmt: v => `${v}:00 Uhr`, on: v => set0(v) }); set0(7);
          return s;
        },
        ui: Task.classify({ cats: ['morgens', 'nachmittags', 'abends'],
          items: [{ t: 'Ich frühstücke.', a: 0 }, { t: 'Ich stehe auf.', a: 0 }, { t: 'Ich mache Hausaufgaben.', a: 1 }, { t: 'Ich spiele im Verein Fußball.', a: 1 }, { t: 'Ich esse zu Abend.', a: 2 }, { t: 'Ich putze die Zähne und gehe ins Bett.', a: 2 }],
          ok: 'morgens, nachmittags, abends: So sagt man, wann etwas jeden Tag passiert.' })
      }
    ]
  },
  {
    block: 4, title: 'Verben mit zwei Teilen', sub: 'A1 5',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Ein Märchen der Brüder Grimm: Dornröschen schläft hundert Jahre. Dann wacht sie auf. Welcher Satz ist richtig?',
        how: 'Lass die Jahre vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Schloss hinter einer dichten Dornenhecke; mit den Jahren wächst die Hecke, nach hundert Jahren blühen Rosen und die Hecke öffnet sich');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: linDef(s, gid('d'), '#2a3a6a', '#7a8ab0') }));
          const sch = sv('g', {}); sch.append(sv('rect', { x: 150, y: 50, width: 120, height: 110, fill: '#c8c0b0' }), sv('rect', { x: 130, y: 30, width: 34, height: 130, fill: '#d8d0c0' }), sv('rect', { x: 256, y: 30, width: 34, height: 130, fill: '#d8d0c0' }), sv('path', { d: 'M126 32L147 4L168 32ZM252 32L273 4L294 32Z', fill: '#7a3a4a' }), sv('rect', { x: 196, y: 110, width: 28, height: 50, rx: 14, fill: '#4a3a2a' })); s.append(sch);
          const fen = sv('rect', { x: 200, y: 70, width: 20, height: 22, rx: 10, fill: '#1a2550' }); s.append(fen);
          const H = []; const R = RND(8); for (let i = 0; i < 26; i++) { const x = 20 + R() * 380, h = 30 + R() * 70, p = sv('path', { d: `M${x} 190C${x - 10} ${190 - h * 0.5} ${x + 14} ${190 - h * 0.8} ${x + 4} ${190 - h}`, stroke: '#2f4a2a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }); s.append(p); H.push([p, x, h]); }
          const ros = []; for (let i = 0; i < 14; i++) { const c = sv('circle', { cx: (30 + R() * 360).toFixed(0), cy: (100 + R() * 70).toFixed(0), r: 5, fill: '#e84a6a', opacity: 0 }); s.append(c); ros.push(c); }
          const jt = tx(s, 360, 24, '0 Jahre', 'y'); jt.setAttribute('style', 'font:700 16px var(--f-display)');
          const set = v => { jt.textContent = `${v} Jahre`; H.forEach(([p, x, h]) => p.setAttribute('transform', `translate(0 ${((1 - v / 100) * h * 0.9).toFixed(1)})`)); ros.forEach(c => c.setAttribute('opacity', v === 100 ? 1 : 0)); fen.setAttribute('fill', v === 100 ? '#ffe08a' : '#1a2550'); if (v === 100) { sag('Nach hundert Jahren wacht Dornröschen auf.'); ctx.cap('Nach hundert Jahren wacht Dornröschen auf.'); } };
          slider(ctx, { label: 'Jahre', min: 0, max: 100, step: 25, value: 0, fmt: v => String(v), on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie wacht nach hundert Jahren auf.', ok: 1 }, { t: 'Sie aufwacht nach hundert Jahren.', fb: 'aufwachen hat zwei Teile. Der Teil „auf“ kommt ans Ende.' }, { t: 'Sie wacht auf nach hundert Jahren.', fb: 'Das hört man manchmal, richtig ist: auf ganz am Ende.' }],
          ok: 'auf|wachen: Sie wacht nach hundert Jahren auf. Das Verb steht vorn, der kleine Teil ganz hinten.' })
      },
      { id: 'b1', pts: 2,
        q: 'auf|stehen, an|fangen: Ergänze.',
        how: 'Teil das Verb.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: Ich, aufstehen, um 7 Uhr; das Verb teilt sich, „stehe“ bleibt vorn, „auf“ wandert ans Ende');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['Ich'], ['stehe', '#ffc52e'], ['um 7 Uhr'], ['auf', '#ff8a4c']], 60); S.set([0, 3, 1, 2]);
          const bog = sv('path', { d: 'M150 90C200 116 300 116 360 90', stroke: '#ff8a4c', 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '4 4', opacity: 0 }); s.append(bog);
          sbtn(ctx, 'Teilen', () => { S.set([0, 1, 2, 3]); ctx.later(() => { bog.setAttribute('opacity', 1); sag('Ich stehe um sieben Uhr auf.'); }, 700); });
          sbtn(ctx, 'Zurück', () => { S.set([0, 3, 1, 2]); bog.setAttribute('opacity', 0); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Ich [[0]] um 7 Uhr [[1]].<br>Um 8 Uhr [[2]] der Unterricht [[3]].',
          chips: [C('a', 'stehe'), C('b', 'auf'), C('c', 'fängt'), C('d', 'an'), C('e', 'aufstehe'), C('f', 'anfängt')], want: ['a', 'b', 'c', 'd'],
          ok: 'Ich stehe … auf. Der Unterricht fängt … an. Die beiden Teile bilden eine Klammer um den Satz.' })
      },
      { id: 'b2', pts: 2,
        q: 'Welcher Satz gehört zu welchem Verb?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Bildkarten: Wecker, Einkaufskorb, Fernseher, Handy, Bus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['uhr', 'aufstehen', 'Ich stehe auf.'], ['brot', 'einkaufen', 'Ich kaufe ein.'], ['handy', 'anrufen', 'Ich rufe dich an.'], ['auto', 'abholen', 'Ich hole dich ab.']], { y: 70, b: 76 });
          return s;
        },
        ui: Task.match({
          pairs: [['aufstehen', 'Ich stehe auf.'], ['einkaufen', 'Ich kaufe ein.'], ['anrufen', 'Ich rufe dich an.'], ['abholen', 'Ich hole dich ab.'], ['fernsehen', 'Ich sehe fern.']],
          ok: 'Vorne im Wörterbuch steht: auf|stehen. Im Satz trennt sich der vordere Teil und geht ans Ende.' })
      }
    ]
  },
  {
    block: 4, title: 'Das Verb auf Platz 2', sub: 'A1 5',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Die Zeit soll nach vorn. Welcher Satz ist richtig?',
        how: 'Schieb die Zeit nach vorn.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: Ich spiele am Nachmittag Fußball; die Zeitangabe wandert nach vorn, das Verb bleibt auf Platz 2');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['Ich'], ['spiele', '#ffc52e'], ['am Nachmittag'], ['Fußball.']], 60, { fs: 16 });
          const p2 = tx(s, 210, 104, 'Platz 2: das Verb', 'y sm');
          sbtn(ctx, 'Zeit nach vorn', () => { S.set([2, 1, 0, 3]); ctx.later(() => sag('Am Nachmittag spiele ich Fußball.'), 700); });
          sbtn(ctx, 'Zurück', () => { S.set([0, 1, 2, 3]); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Am Nachmittag spiele ich Fußball.', ok: 1 }, { t: 'Am Nachmittag ich spiele Fußball.', fb: 'Das Verb muss auf Platz 2 stehen, direkt nach „Am Nachmittag“.' }, { t: 'Am Nachmittag Fußball ich spiele.', fb: 'Das Verb steht nicht am Ende.' }],
          ok: 'Platz 1: am Nachmittag · Platz 2: spiele · dann ich.' })
      },
      { id: 'c1', pts: 2,
        q: 'Steht das Verb auf Platz 2? Richtig oder falsch?',
        how: 'Tippe auf die Bausteine: Sie springen.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: Heute gehe ich ins Kino; beim Antippen springen sie');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const S = satzBau(ctx, s, [['Heute'], ['gehe', '#ffc52e'], ['ich'], ['ins Kino.']], 52, { fs: 16 });
          S.B.forEach(([g], i) => tap(g, () => { g.firstChild.setAttribute('transform', 'translate(0 -8)'); ctx.later(() => g.firstChild.removeAttribute('transform'), 250); ctx.cap(i === 1 ? 'Platz 2: das Verb' : `Platz ${i + 1}`); }, `Platz ${i + 1}`));
          [1, 2, 3, 4].forEach(i => { const t = tx(s, 0, 100, String(i), 'dim sm'); S.B[i - 1][0].append(t); t.setAttribute('x', S.B[i - 1][1] / 2); });
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Heute gehe ich ins Kino.', a: 0 }, { t: 'Am Montag ich habe Sport.', a: 1, fb: 'Richtig: Am Montag habe ich Sport.' }, { t: 'Um acht Uhr beginnt die Schule.', a: 0 }, { t: 'Nach der Schule ich esse.', a: 1, fb: 'Richtig: Nach der Schule esse ich.' }, { t: 'Morgen schreiben wir einen Test.', a: 0 }],
          ok: 'Egal, was auf Platz 1 steht: Das Verb steht im Aussagesatz auf Platz 2.' })
      }
    ]
  },
  {
    block: 4, title: 'Viertel nach, Viertel vor', sub: 'A1 5',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: '„Viertel nach acht“: Wie spät ist es?',
        how: 'Lass ein Viertel der Stunde vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Uhr um acht; ein Viertel des Zifferblatts färbt sich, während der Minutenzeiger auf die drei wandert');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          const u = zeigerUhr(s, 140, 86, 70); u.set(8, 0); const pie = sv('path', { fill: '#5fd17a', opacity: 0.35 }); s.append(pie);
          const lab = tx(s, 320, 92, 'acht Uhr', 'y'); lab.setAttribute('style', 'font:700 20px var(--f-body)');
          sbtn(ctx, 'Viertelstunde', b => { b.disabled = true; play(ctx, 2.2, k => { const a = k * Math.PI / 2; pie.setAttribute('d', `M140 86L140 16A70 70 0 0 1 ${(140 + 70 * Math.sin(a)).toFixed(1)} ${(86 - 70 * Math.cos(a)).toFixed(1)}Z`); u.set(8, Math.round(15 * k)); }, () => { lab.textContent = 'Viertel nach acht'; sag('Viertel nach acht'); }); });
          return s;
        },
        ui: Task.mc({ keep: 1, opts: [{ t: '7:45 Uhr', fb: 'Das ist Viertel vor acht.' }, { t: '8:15 Uhr', ok: 1 }, { t: '8:45 Uhr', fb: 'Das ist Viertel vor neun.' }],
          ok: 'Eine Viertelstunde sind 15 Minuten. Viertel nach acht = 8:15 Uhr.' })
      },
      { id: 'd1', pts: 2,
        q: 'Welche Uhrzeit gehört zu welcher Ansage?',
        how: 'Stell die Uhr und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Uhr, die sich in Viertelstunden stellen lässt; die Uhrzeit wird angesagt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          const u = zeigerUhr(s, 140, 86, 70), lab = tx(s, 320, 94, '', 'y'); lab.setAttribute('style', 'font:700 26px var(--f-display)');
          let cur = 28; const set = v => { cur = v; const h = Math.floor(v / 4), m = (v % 4) * 15; u.set(h, m); lab.textContent = zeit(h, m); };
          slider(ctx, { label: 'Uhrzeit', min: 24, max: 52, step: 1, value: 28, fmt: v => zeit(Math.floor(v / 4), (v % 4) * 15), on: set }); set(28);
          hoer(ctx, 'Ansage', () => 'Es ist ' + uhrWort(Math.floor(cur / 4), (cur % 4) * 15) + '.', 0.85);
          return s;
        },
        ui: Task.match({
          pairs: [['8:15 Uhr', 'Viertel nach acht'], ['9:45 Uhr', 'Viertel vor zehn'], ['7:30 Uhr', 'halb acht'], ['12:15 Uhr', 'Viertel nach zwölf'], ['6:45 Uhr', 'Viertel vor sieben']],
          ok: 'Viertel nach: 15 Minuten nach der vollen Stunde. Viertel vor: 15 Minuten vor der nächsten.' })
      },
      { id: 'd2', pts: 2,
        q: 'Hör zu: Wann fährt der Bus?',
        how: 'Tippe auf „Hör zu“.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Bushaltestelle mit Fahrplan; ein Bus wartet, sein Fahrplan ist noch leer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('b'), '#5a6a9a', '#e8a46a') }), sv('rect', { x: 0, y: 120, width: 420, height: 30, fill: '#5a5a62' }));
          const b = bus(s, 150, 128, 1); b.nr.textContent = '7';
          s.append(sv('path', { d: 'M330 122V40', stroke: '#9aa7c7', 'stroke-width': 4 }), sv('rect', { x: 300, y: 50, width: 60, height: 44, rx: 3, fill: '#eef2fb' })); const ft = tx(s, 330, 78, '?', 'ink'); ft.setAttribute('style', 'font:700 16px var(--f-display)');
          ctx.reveal = () => { ft.textContent = '7:45'; };
          loop(ctx, t => b.setAttribute('transform', `translate(150 ${(128 + 0.8 * Math.sin(t * 20)).toFixed(1)})`));
          hoer(ctx, 'Hör zu', 'Der Bus fährt um Viertel vor acht.'); mitlesen(ctx, '„Der Bus fährt um Viertel vor acht.“');
          return s;
        },
        done: REV,
        ui: Task.mc({ keep: 1, opts: [{ t: '7:45 Uhr', ok: 1 }, { t: '8:15 Uhr', fb: 'Das wäre Viertel nach acht.' }, { t: '8:45 Uhr', fb: 'Das wäre Viertel vor neun.' }],
          ok: 'Viertel vor acht = 7:45 Uhr. Wer den Bus um 7:45 Uhr nimmt, ist vor acht in der Schule.' })
      }
    ]
  }
];
/* kleiner Himmel für den Tagesablauf: Rückgabe set(stunde) */
function tagHimmelKlein(ctx, s) {
  const bg = sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#4a86c8' }); s.append(bg);
  const so = sv('circle', { r: 12, fill: '#ffd75e' }), mo = sv('path', { d: 'M0 -10a10 10 0 1 0 8 16a8 8 0 1 1-8-16Z', fill: '#eef2c8' }); s.append(so, mo);
  s.append(sv('path', { d: 'M0 70Q210 56 420 70V170H0Z', fill: '#121a36' }));
  return h => { const a = Math.PI * (h - 6) / 15, x = 210 - 190 * Math.cos(a), y = 64 - 50 * Math.sin(a); so.setAttribute('cx', x.toFixed(1)); so.setAttribute('cy', y.toFixed(1)); const tag = h < 20; so.setAttribute('opacity', tag ? 1 : 0); mo.setAttribute('transform', 'translate(380 24)'); mo.setAttribute('opacity', tag ? 0 : 1); bg.setAttribute('fill', h < 7 ? '#5a6a9a' : h < 18 ? '#4a86c8' : h < 20 ? '#7a5a8a' : '#0c1534'); };
}
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
