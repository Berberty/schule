BLOCKS = ['Was hast du erlebt?', 'Freizeit und Verein', 'Wohnen und Nachbarn', 'Feste im Jahreskreis', 'Wetter und Jahreszeiten', 'Märchen und Sagen', 'Nachrichten schreiben'];
function HERO(host) { heroWoerter(host, [['buch', 'es war einmal'], ['krone', 'der König'], ['stern', 'die Fee'], ['schluessel', 'das Schloss'], ['herz', 'glücklich']].map(([a, w]) => [a === 'krone' ? 'geschenk' : a, w]), 'Es war einmal …: Märchen, Sagen und Mythen erzählen.', { nacht: true, oben: '#0c1534', unten: '#4a3a7a', berg: '#2a3060' }); }
const ROAD_ALL = [];
/* aufgeschlagenes Buch; set(text) */
function maerchenbuch(s, x, y, w = 260) { const g = sv('g', { transform: `translate(${x} ${y})` }), h = w * 0.5; g.append(sv('path', { d: `M0 ${-h / 2}C${-w * 0.2} ${-h / 2 - 12} ${-w * 0.4} ${-h / 2 - 8} ${-w / 2} ${-h / 2}V${h / 2}C${-w * 0.4} ${h / 2 - 8} ${-w * 0.2} ${h / 2 - 12} 0 ${h / 2}C${w * 0.2} ${h / 2 - 12} ${w * 0.4} ${h / 2 - 8} ${w / 2} ${h / 2}V${-h / 2}C${w * 0.4} ${-h / 2 - 8} ${w * 0.2} ${-h / 2 - 12} 0 ${-h / 2}Z`, fill: '#f4ecd8', stroke: '#9a8a6a', 'stroke-width': 2 }), sv('path', { d: `M0 ${-h / 2}V${h / 2}`, stroke: '#9a8a6a', 'stroke-width': 1.5 })); const t = tx(g, -w / 4, 4, '', 'ink'); t.setAttribute('style', 'font:italic 700 16px var(--f-body);fill:#5a2a1a'); const t2 = tx(g, w / 4, 4, '', 'ink'); t2.setAttribute('style', 'font:italic 600 13px var(--f-body);fill:#3a2a1a'); s.append(g); g.t = t; g.t2 = t2; return g; }
/* Krone */
function krone(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-24 12L-28 -16L-12 -2L0 -22L12 -2L28 -16L24 12Z', fill: '#e8c060', stroke: '#8a6a1c', 'stroke-width': 1.5 }), sv('rect', { x: -24, y: 10, width: 48, height: 8, fill: '#c8a04a' }), sv('circle', { cx: 0, cy: 4, r: 3.5, fill: '#c0304a' }), sv('circle', { cx: -14, cy: 6, r: 2.5, fill: '#2d6ad8' }), sv('circle', { cx: 14, cy: 6, r: 2.5, fill: '#2d6ad8' })); s.append(g); return g; }
/* Watzmann-Massiv: König, Frau und sieben Kinder als Gipfel; Rückgabe der Gipfel */
function watzmann(s, y0 = 170) {
  const G = [['M30 ' + y0 + 'L120 40L170 70L200 ' + y0 + 'Z', 'der Watzmann'], ['M300 ' + y0 + 'L350 74L400 ' + y0 + 'Z', 'die Watzmannfrau']];
  const K = []; for (let i = 0; i < 7; i++) K.push([`M${186 + i * 15} ${y0}L${204 + i * 15} ${y0 - 46 - [6, 14, 4, 18, 8, 12, 2][i]}L${222 + i * 15} ${y0}Z`, 'ein Watzmannkind']);
  return [...K, ...G].map(([d, n]) => { const p = sv('path', { d, fill: '#6a6a7a', stroke: '#3a3a4a', 'stroke-width': 1.2 }); s.append(p); return [p, n]; });
}

const ALLCOURSE = [
  {
    block: 5, title: 'Es war einmal', sub: 'A2 6',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Wie beginnt ein deutsches Märchen?',
        how: 'Schlag das Buch auf.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein altes Märchenbuch auf einem Tisch bei Kerzenlicht; beim Aufschlagen erscheinen die ersten Worte und eine Krone');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#1a1230' }), sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#5a3a24' }));
          ding(s, 'kerze', 380, 110, 1);
          const b = maerchenbuch(s, 200, 88, 280); b.setAttribute('opacity', 0.25); const k = krone(s, 270, 86, 0.9); k.setAttribute('opacity', 0);
          ctx.reveal = () => { b.t.textContent = 'Es war einmal …'; };
          sbtn(ctx, 'Aufschlagen', bt => { bt.disabled = true; play(ctx, 1, q => b.setAttribute('opacity', (0.25 + 0.75 * q).toFixed(2)), () => { k.setAttribute('opacity', 1); ctx.cap('… ein König, der hatte eine Tochter.'); sag('Es war einmal ein König, der hatte eine Tochter.'); }); });
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Es war einmal …', ok: 1 }, { t: 'Gestern ist …', fb: 'So erzählt man vom eigenen Tag, nicht im Märchen.' }, { t: 'Hallo, ich bin …', fb: 'So stellt man sich vor.' }],
          ok: '„Es war einmal …“ – und am Ende: „Und wenn sie nicht gestorben sind, dann leben sie noch heute.“' })
      },
      { id: 'a1', pts: 2,
        q: 'In Geschichten steht das Präteritum: war, hatte. Ergänze.',
        how: 'Hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein Schloss auf einem Hügel, davor ein kleines Haus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: linDef(s, gid('s'), '#2a3a6a', '#7a8ab0') }), sv('path', { d: 'M0 120Q210 96 420 120V140H0Z', fill: '#3f6a3c' }));
          const sch = sv('g', {}); sch.append(sv('rect', { x: 250, y: 50, width: 90, height: 60, fill: '#c8c0b0' }), sv('rect', { x: 236, y: 30, width: 24, height: 80, fill: '#d8d0c0' }), sv('rect', { x: 330, y: 30, width: 24, height: 80, fill: '#d8d0c0' }), sv('path', { d: 'M232 32L248 6L264 32ZM326 32L342 6L358 32Z', fill: '#7a3a4a' })); s.append(sch); haus(s, 90, 124, 1.1, { dach: '#6a4a2a' });
          const fahne = sv('path', { fill: '#c0304a' }); s.append(fahne); loop(ctx, t => fahne.setAttribute('d', `M248 6l${(14 + 2 * Math.sin(t * 5)).toFixed(1)} 4l-${(14 + 2 * Math.sin(t * 5 + 1)).toFixed(1)} 4Z`));
          hoer(ctx, 'Hör zu', 'Es war einmal ein König. Er hatte eine schöne Tochter. Die Leute im Dorf waren arm, aber sie hatten keine Angst.', 0.85);
          return s;
        },
        ui: SL({ sym: false,
          html: 'Es [[0]] einmal ein König.<br>Er [[1]] eine schöne Tochter.<br>Die Leute [[2]] arm, aber sie [[3]] keine Angst.',
          chips: [C('a', 'war'), C('b', 'hatte'), C('c', 'waren'), C('d', 'hatten'), C('e', 'ist'), C('f', 'hat')], want: ['a', 'b', 'c', 'd'],
          ok: 'sein → war, waren · haben → hatte, hatten. Im Gespräch sagt man oft das Perfekt, im Buch steht das Präteritum.' })
      }
    ]
  },
  {
    block: 5, title: 'ging, kam, sah', sub: 'A2 6',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Hänsel und Gretel … in den Wald. Was passt?',
        how: 'Lass die Brotkrumen fallen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Weg führt in einen dunklen Wald; auf dem Weg erscheinen nach und nach weiße Brotkrumen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#16341f' }));
          for (let i = 0; i < 10; i++) { const x = 20 + i * 44; s.append(sv('rect', { x: x - 4, y: 30, width: 8, height: 90, fill: '#3a2618' }), sv('path', { d: `M${x - 24} 60L${x} 4L${x + 24} 60Z`, fill: '#1f4a2a' })); }
          const weg = 'M10 140C100 130 160 110 220 104S330 80 410 70'; s.append(sv('path', { d: weg, stroke: '#6a5a3a', 'stroke-width': 16, fill: 'none', opacity: 0.8 }));
          const P = sv('path', { d: weg, fill: 'none' }); s.append(P); const L = P.getTotalLength(); const K = [];
          for (let i = 0; i < 12; i++) { const p = P.getPointAtLength(L * (i + 1) / 13), c = sv('circle', { cx: p.x, cy: p.y, r: 2.6, fill: '#f4ecd8', opacity: 0 }); s.append(c); K.push(c); }
          sbtn(ctx, 'Krumen streuen', b => { b.disabled = true; K.forEach((c, i) => ctx.later(() => c.setAttribute('opacity', 1), i * 200)); ctx.later(() => { sag('Hänsel und Gretel gingen in den Wald.'); ctx.cap('Hänsel streute Brotkrumen, damit sie den Weg zurück fanden.'); }, 2600); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'gingen', ok: 1 }, { t: 'gehten', fb: 'gehen ist ein starkes Verb: Im Präteritum ändert sich der Vokal.' }, { t: 'gangen', fb: 'Fast: Es heißt gingen.' }],
          ok: 'gehen → ging, gingen. Leider fraßen die Vögel die Krumen, und die beiden fanden den Weg nicht mehr.' })
      },
      { id: 'b1', pts: 2,
        q: 'Heute und damals: Welche Form gehört zusammen?',
        how: 'Schalte zwischen heute und damals um.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Zeitmaschine mit einem Hebel: heute und damals; je nach Stellung zeigen die Wörter Präsens oder Präteritum');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }), sv('rect', { x: 20, y: 20, width: 380, height: 110, rx: 12, fill: '#2a3560', stroke: '#6ea0ff', 'stroke-width': 2 }));
          const V = [['geht', 'ging'], ['kommt', 'kam'], ['sieht', 'sah'], ['findet', 'fand'], ['sagt', 'sagte']]; const T = V.map(([a], i) => { const t = tx(s, 70 + i * 70, 84, a, ''); t.setAttribute('style', 'font:700 20px var(--f-body)'); return t; });
          const lab = tx(s, 210, 46, 'heute', 'y'); lab.setAttribute('style', 'font:700 16px var(--f-display);fill:#ffc52e');
          const set = v => { lab.textContent = v ? 'damals (Präteritum)' : 'heute (Präsens)'; T.forEach((t, i) => { t.textContent = V[i][v]; t.style.fill = v ? '#ff8a4c' : '#eef2fb'; }); sag(V.map(x => 'er ' + x[v]).join(', ')); };
          slider(ctx, { label: 'Zeit', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'damals' : 'heute', on: set }); T.forEach((t, i) => t.textContent = V[i][0]); lab.textContent = 'heute (Präsens)';
          return s;
        },
        ui: Task.match({
          pairs: [['er geht', 'er ging'], ['er kommt', 'er kam'], ['er sieht', 'er sah'], ['er findet', 'er fand'], ['er sagt', 'er sagte']],
          ok: 'Schwache Verben bekommen -te (sagte, spielte). Starke Verben ändern den Vokal (ging, kam, sah, fand). Bei ich und er/sie gibt es im Präteritum keine Endung: ich ging, er ging.' })
      }
    ]
  },
  {
    block: 5, title: 'Die Sage vom Watzmann', sub: 'A2 6',
    steps: [
      { id: 'c1', pts: 2,
        q: 'Eine Sage aus dem Berchtesgadener Land. Lies. Richtig oder falsch?',
        how: 'Lass das Gewitter kommen. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Das Watzmann-Massiv: ein großer Gipfel, links der König, rechts die Frau, dazwischen sieben kleine Gipfel, die Kinder; ein Gewitter zieht auf und die Berge werden grau wie Stein');
          const bg = sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#4a86c8' }); s.append(bg);
          fachMarke(s, 6, 6, 'Geographie 5 · Bayern');
          const G = watzmann(s, 150); G.forEach(([p]) => p.setAttribute('fill', '#5f8a50'));
          const bl = sv('path', { d: 'M260 0l-14 40h14l-10 34 30-46h-16l12-28Z', fill: '#ffd75e', opacity: 0 }); s.append(bl);
          sbtn(ctx, 'Gewitter', b => { b.disabled = true; play(ctx, 2.4, k => { bg.setAttribute('fill', k < 0.5 ? '#3a4a6a' : '#5a6a8a'); bl.setAttribute('opacity', (k > 0.2 && k < 0.3) || (k > 0.45 && k < 0.5) ? 1 : 0); G.forEach(([p]) => p.setAttribute('fill', k > 0.5 ? '#7a7a8a' : '#5f8a50')); }, () => { G.forEach(([p], i) => ctx.later(() => { p.setAttribute('fill', '#9aa0b0'); }, i * 80)); ctx.cap('Zu Stein geworden: der König, die Königin und ihre sieben Kinder.'); }); });
          G.forEach(([p, n]) => tap(p, () => sag(n), n));
          deText(ctx, ['Vor langer Zeit lebte im Berchtesgadener Land ein grausamer König, Watzmann.', 'Er jagte mit seinen Hunden über die Felder der Bauern.', 'Einmal griffen die Hunde eine alte Frau und ihre Familie an.', 'Die Frau verfluchte den König. Da wurden er, seine Frau und seine sieben Kinder zu Stein.']);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'König Watzmann war gut zu den Bauern.', a: 1, fb: 'Er war grausam.' }, { t: 'Er jagte mit Hunden über die Felder.', a: 0 }, { t: 'Die alte Frau verfluchte den König.', a: 0 }, { t: 'Der König hatte drei Kinder.', a: 1, fb: 'Er hatte sieben Kinder.' }],
          ok: 'Eine Sage erklärt etwas, das man sehen kann: hier die Form der Berge. Der Watzmann ist mit 2713 m einer der höchsten Berge Deutschlands.' })
      },
      { id: 'c2', pts: 2,
        q: 'Bring die Sage in die richtige Reihenfolge.',
        how: 'Tippe auf die Gipfel: Du hörst ihren Namen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Das Watzmann-Massiv aus grauem Stein im Abendlicht; beim Antippen hört man die Namen der Gipfel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('a'), '#3a2a5a', '#e8a46a') }));
          const G = watzmann(s, 150); G.forEach(([p, n]) => tap(p, () => { p.setAttribute('fill', '#ffc52e'); ctx.later(() => p.setAttribute('fill', '#6a6a7a'), 500); sag(n); }, n));
          return s;
        },
        ui: Task.match({
          pairs: [['1.', 'Der König jagte mit seinen Hunden.'], ['2.', 'Die Hunde griffen eine Familie an.'], ['3.', 'Die alte Frau verfluchte den König.'], ['4.', 'Der König und seine Familie wurden zu Stein.']],
          ok: 'Zuerst, dann, danach, zum Schluss: Mit diesen Wörtern kannst du die Sage selbst erzählen.' })
      }
    ]
  },
  {
    block: 5, title: 'Ikarus', sub: 'A2 6',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Ein griechischer Mythos: Dädalus und sein Sohn Ikarus wollten von der Insel Kreta fliehen. Woraus baute Dädalus die Flügel?',
        how: 'Bau die Flügel.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Dädalus und sein Sohn Ikarus stehen auf einer Klippe über dem Meer; Federn fliegen herbei und ordnen sich zu zwei Flügeln, die mit gelbem Wachs zusammengehalten werden');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('k'), '#4a86c8', '#e8d8b0') }), sv('path', { d: 'M0 130Q210 116 420 130V150H0Z', fill: '#1d4aa0' }), sv('path', { d: 'M0 150V100Q34 92 82 96Q112 98 126 104L142 150Z', fill: '#9a7a52' }), sv('path', { d: 'M108 98Q122 100 126 104L142 150H128Z', fill: '#7a5a3a' }));
          antikFig(s, 46, 99, 1.22, '#e2d8c2', { bart: '#6a5a4a', hairC: '#6a5a4a', erw: 1, umhang: '#5a6a8a', lang: 1, borte: '#8a6a3a', armL: 'locker' });
          antikFig(s, 94, 101, 0.96, '#9ec2de', { hairC: '#7a4a22', tilt: -6, armR: 'locker', guertel: '#8a5a2e' });
          const F = []; for (let i = 0; i < 14; i++) { const side = i < 7 ? -1 : 1, j = i % 7, f = sv('path', { d: 'M0 0C4 -10 4 -26 0 -34C-4 -26 -4 -10 0 0Z', fill: '#f4ecd8', stroke: '#c8b898', 'stroke-width': 0.8 }); s.append(f); F.push([f, side, j, (i * 71) % 420, (i * 37) % 120]); }
          const wachs = sv('rect', { x: 248, y: 64, width: 28, height: 14, rx: 6, fill: '#ffc52e', opacity: 0 }); s.append(wachs);
          const put = k => F.forEach(([f, sd, j, x0, y0]) => { const x = 262 + sd * (16 + j * 12), y = 76 - j * 3, r = sd * (60 + j * 6); f.setAttribute('transform', `translate(${lerp(x0, x, k).toFixed(1)} ${lerp(y0, y, k).toFixed(1)}) rotate(${(r * k).toFixed(0)})`); });
          put(0); sbtn(ctx, 'Flügel bauen', b => { b.disabled = true; play(ctx, 2, k => put(ease(k)), () => { wachs.setAttribute('opacity', 1); sag('Dädalus baute Flügel aus Federn und Wachs.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'aus Federn und Wachs', ok: 1 }, { t: 'aus Holz und Eisen', fb: 'Das wäre viel zu schwer.' }, { t: 'aus Papier', fb: 'Schau dir an, was herbeifliegt.' }],
          ok: 'Dädalus war ein großer Erfinder. Er klebte Federn mit Wachs zusammen.' })
      },
      { id: 'd1', pts: 2,
        q: 'Ikarus flog zu hoch. Ergänze die Verben im Präteritum.',
        how: 'Lass Ikarus höher fliegen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Paar Flügel steigt über dem Meer immer höher zur Sonne; daneben eine Höhenskala mit Thermometer, das nach oben hin kälter wird');
          const bg = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#4a86c8' }); s.append(bg); s.append(sv('circle', { cx: 330, cy: 30, r: 40, fill: glowDef(s, '#ffd75e', gid('s')) }), sv('circle', { cx: 330, cy: 30, r: 16, fill: '#ffd75e' }), sv('path', { d: 'M0 170Q210 160 420 170V190H0Z', fill: '#1d4aa0' }));
          fachMarke(s, 6, 6, 'Physik 9 · Wärme');
          const fl = sv('g', {}), L = sv('path', { d: 'M0 0C-14 -16 -34 -18 -46 -10C-34 -4 -16 0 0 4Z', fill: '#f4ecd8', stroke: '#c8b898' }), R = sv('path', { d: 'M0 0C14 -16 34 -18 46 -10C34 -4 16 0 0 4Z', fill: '#f4ecd8', stroke: '#c8b898' }); fl.append(L, R, sv('rect', { x: -5, y: -4, width: 10, height: 8, rx: 3, fill: '#ffc52e' })); s.append(fl);
          const th = tx(s, 60, 170, '', 'b sm'); let h = 0, fall = 0;
          loop(ctx, (t, dt) => { if (fall) { fall += dt; h = Math.max(-0.1, h - dt * 0.9); } const y = 150 - h * 120, sch = Math.sin(t * 8) * 0.3 + 0.7; L.setAttribute('transform', `scale(1 ${sch.toFixed(2)})`); R.setAttribute('transform', `scale(1 ${sch.toFixed(2)})`); fl.setAttribute('transform', `translate(${(150 + h * 120).toFixed(1)} ${y.toFixed(1)}) rotate(${fall ? (fall * 200).toFixed(0) : 0})`); fl.setAttribute('opacity', h < 0 ? 0 : 1); });
          slider(ctx, { label: 'Höhe', min: 0, max: 4, step: 1, value: 0, fmt: v => `${v * 1000} m`, on: v => { if (fall) return; h = v / 4; th.textContent = `In ${v * 1000} m Höhe: etwa ${15 - v * 6} °C`; if (v === 4) { ctx.cap('Im Mythos schmilzt das Wachs in der Sonne. Aber stimmt das? Schau aufs Thermometer.'); ctx.later(() => { fall = 0.01; }, 1500); } } });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Ikarus [[0]] immer höher.<br>Die Sonne [[1]] das Wachs.<br>Die Federn [[2]] ab, und Ikarus [[3]] ins Meer.',
          chips: [C('a', 'flog'), C('b', 'schmolz'), C('c', 'fielen'), C('d', 'stürzte'), C('e', 'fliegt'), C('f', 'schmelzte')], want: ['a', 'b', 'c', 'd'],
          ok: 'fliegen → flog, schmelzen → schmolz, fallen → fielen, stürzen → stürzte. In Wirklichkeit wird es nach oben hin kälter: Auf hohen Bergen liegt Schnee. Der Mythos ist ein Bild: Wer übermütig ist, stürzt.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
