BLOCKS = ['Was hast du erlebt?', 'Freizeit und Verein', 'Wohnen und Nachbarn', 'Feste im Jahreskreis', 'Wetter und Jahreszeiten', 'Märchen und Sagen', 'Nachrichten schreiben'];
function HERO(host) { heroWoerter(host, [['sonne', 'die Sonne'], ['wolke', 'die Wolke'], ['muetze', 'die Mütze'], ['jacke', 'die Jacke'], ['schal', 'der Schal']], 'Sonne, Regen, Schnee: Wie ist das Wetter heute?', { oben: '#5a7ab0', unten: '#dfe6f4', wiese: '#eef2fb', berg: '#6a7aa8' }); }
const ROAD_ALL = [];
/* Wetterszene; set(art): 0 Sonne, 1 Regen, 2 Schnee, 3 Gewitter, 4 Wind */
function wetter(ctx, s, w = 420, h = 160) {
  const bg = sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#4a86c8' }); s.append(bg);
  const so = ding(s, 'sonne', 330, 44, 1.2), wo = [ding(s, 'wolke', 120, 40, 1.6), ding(s, 'wolke', 260, 50, 1.3)];
  s.append(sv('path', { d: `M0 ${h - 30}Q${w / 2} ${h - 46} ${w} ${h - 30}V${h}H0Z`, fill: '#4f8a4c' })); const schnee = sv('path', { d: `M0 ${h - 30}Q${w / 2} ${h - 46} ${w} ${h - 30}V${h}H0Z`, fill: '#eef2fb', opacity: 0 }); s.append(schnee);
  haus(s, 210, h - 30, 1.2); const baum = sv('g', {}); baum.append(sv('path', { d: `M350 ${h - 30}V${h - 70}`, stroke: '#6b4422', 'stroke-width': 5 }), sv('circle', { cx: 350, cy: h - 80, r: 18, fill: '#3f8a4a' })); s.append(baum);
  const T = []; for (let i = 0; i < 40; i++) { const e = sv('path', { d: 'M0 0l-2 8', stroke: '#9ac0ff', 'stroke-width': 1.6, opacity: 0 }); s.append(e); T.push([e, (i * 37) % w, (i * 53) % h]); }
  const blitz = sv('path', { d: 'M150 50l-14 34h14l-8 30 28-42h-16l10-22Z', fill: '#ffd75e', opacity: 0 }); s.append(blitz);
  let art = 0; loop(ctx, (t) => { T.forEach(([e, x, y], i) => { const sp = art === 2 ? 20 : 120, yy = (y + t * sp) % h, xx = art === 2 ? x + 6 * Math.sin(t * 2 + i) : art === 4 ? (x + t * 160) % w : x; e.setAttribute('transform', `translate(${xx.toFixed(1)} ${yy.toFixed(1)})`); e.setAttribute('opacity', art === 1 || art === 3 ? 0.8 : art === 2 ? 0.9 : 0); e.setAttribute('d', art === 2 ? 'M-2 0h4M0 -2v4' : 'M0 0l-2 8'); e.setAttribute('stroke', art === 2 ? '#fff' : '#9ac0ff'); }); blitz.setAttribute('opacity', art === 3 && Math.sin(t * 3) > 0.9 ? 1 : 0); baum.setAttribute('transform', art === 4 ? `rotate(${(6 * Math.sin(t * 6)).toFixed(1)} 350 ${h - 30})` : ''); wo.forEach((g, i) => g.setAttribute('transform', `translate(${(((120 + i * 140) + (art === 4 ? t * 60 : t * 6)) % (w + 80) - 40).toFixed(1)} ${40 + i * 10}) scale(${1.6 - i * 0.3})`)); });
  return v => { art = v; bg.setAttribute('fill', ['#4a86c8', '#5a6a80', '#9aa7b8', '#2a3048', '#6a9ac8'][v]); so.setAttribute('opacity', v === 0 || v === 4 ? 1 : 0); schnee.setAttribute('opacity', v === 2 ? 1 : 0); wo.forEach(g => g.firstChild && [...g.children].forEach(c => c.setAttribute('fill', v === 3 ? '#4a4e5a' : v === 1 ? '#8a90a0' : '#c8d0e0'))); };
}
const WT = ['Die Sonne scheint.', 'Es regnet.', 'Es schneit.', 'Es gibt ein Gewitter.', 'Es ist windig.'];
/* Thermometer; set(grad) von −20 bis 30 */
function thermometer(s, x, y, hoch = 120) { const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('rect', { x: -8, y: -hoch, width: 16, height: hoch, rx: 8, fill: '#eef2fb' }), sv('circle', { cy: 8, r: 13, fill: '#e84a3c' })); const fl = sv('rect', { x: -4, width: 8, fill: '#e84a3c' }); g.append(fl); for (let t = -20; t <= 30; t += 10) { const yy = -10 - (t + 20) / 50 * (hoch - 20); g.append(sv('path', { d: `M10 ${yy}h8`, stroke: '#9aa7c7', 'stroke-width': 1.5 })); tx(g, 34, yy + 4, (t < 0 ? '−' : '') + Math.abs(t), 'dim sm'); } g.append(sv('path', { d: `M-16 ${-10 - 20 / 50 * (hoch - 20)}h32`, stroke: '#5aa2ff', 'stroke-width': 2, 'stroke-dasharray': '3 2' })); g.set = t => { const yy = -10 - (t + 20) / 50 * (hoch - 20); fl.setAttribute('y', yy.toFixed(1)); fl.setAttribute('height', (8 - yy).toFixed(1)); fl.setAttribute('fill', t < 0 ? '#5aa2ff' : '#e84a3c'); g.children[1].setAttribute('fill', t < 0 ? '#5aa2ff' : '#e84a3c'); }; s.append(g); return g; }
const GZ = n => (n < 0 ? 'minus ' : '') + ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn', 'zwanzig'][Math.abs(n)] + ' Grad';

const ALLCOURSE = [
  {
    block: 4, title: 'Wie ist das Wetter?', sub: 'A2 5',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Wasser fällt vom Himmel. Was sagt man?',
        how: 'Stell das Wetter ein und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Haus und ein Baum unter wechselndem Himmel: Sonne, Regen, Schnee, Gewitter oder Wind');
          const set = wetter(ctx, s); set(0);
          slider(ctx, { label: 'Wetter', min: 0, max: 4, step: 1, value: 0, fmt: v => ['Sonne', 'Regen', 'Schnee', 'Gewitter', 'Wind'][v], on: v => { set(v); sag(WT[v]); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es regnet.', ok: 1 }, { t: 'Es schneit.', fb: 'Schnee ist weiß und kalt. Hier ist es Wasser.' }, { t: 'Die Sonne scheint.', fb: 'Dann ist es trocken.' }],
          ok: '„Es regnet.“ Beim Wetter beginnt der Satz oft mit es: es regnet, es schneit, es ist windig.' })
      },
      { id: 'a1', pts: 2,
        q: 'Was nimmst du bei diesem Wetter mit?',
        how: 'Tippe auf die Sachen.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Bildkarten: Regenschirm, Mütze, Jacke, Wasserflasche, Schal');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['muetze', 'Mütze', 'die Mütze'], ['schal', 'Schal', 'der Schal'], ['jacke', 'Jacke', 'die Jacke'], ['wasser', 'Wasser', 'die Wasserflasche'], ['sonne', 'Sonnencreme', 'die Sonnencreme']], { y: 70, b: 74 });
          return s;
        },
        ui: Task.match({
          pairs: [['Es regnet.', 'den Regenschirm'], ['Es schneit.', 'die Mütze und den Schal'], ['Es ist windig.', 'eine Jacke'], ['Es ist heiß.', 'eine Flasche Wasser'], ['Die Sonne scheint stark.', 'die Sonnencreme']],
          ok: 'Im Chiemgau ändert sich das Wetter oft schnell. Eine Jacke im Rucksack ist nie verkehrt.' })
      }
    ]
  },
  {
    block: 4, title: 'Wie viel Grad?', sub: 'A2 5',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Hör zu: Wie viel Grad sind es heute Morgen?',
        how: 'Stell das Thermometer ein und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein großes Thermometer mit Skala von minus 20 bis plus 30 Grad');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          fachMarke(s, 220, 6, 'Mathematik 5 · ganze Zahlen');
          const th = thermometer(s, 120, 150, 140); th.set(5);
          slider(ctx, { label: 'Temperatur', min: -10, max: 20, step: 1, value: 5, fmt: v => `${v < 0 ? '−' : ''}${Math.abs(v)} °C`, on: v => { th.set(v); sag(GZ(v)); } });
          hoer(ctx, 'Hör zu', 'Heute Morgen ist es kalt: minus vier Grad.'); mitlesen(ctx, '„Heute Morgen ist es kalt: minus vier Grad.“');
          return s;
        },
        ui: Task.num({ sym: 'Temperatur', post: '°C', v: -4, tol: 0, ph: 'z. B. −2', diag: v => v === 4 ? 'Hör genau hin: minus vier. Mit „+/−“ machst du die Zahl negativ.' : null,
          ok: 'minus vier Grad = −4 °C. Unter null Grad gefriert Wasser zu Eis.' })
      },
      { id: 'b1', pts: 2,
        q: 'Am Morgen sind es −3 °C, am Mittag 5 °C. Um wie viel Grad wird es wärmer?',
        how: 'Lass den Tag ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Thermometer steigt von minus drei auf plus fünf Grad; daneben eine Zahlengerade mit Pfeil');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          fachMarke(s, 220, 6, 'Mathematik 5 · ganze Zahlen');
          const th = thermometer(s, 80, 150, 140); th.set(-3);
          const x0 = 170, u = 26; s.append(sv('path', { d: `M${x0 - 10} 110H${x0 + 8 * u + 20}`, stroke: '#9aa7c7', 'stroke-width': 2 })); for (let i = -3; i <= 5; i++) { s.append(sv('path', { d: `M${x0 + (i + 3) * u} 104v12`, stroke: '#9aa7c7', 'stroke-width': i ? 1.5 : 3 })); tx(s, x0 + (i + 3) * u, 132, (i < 0 ? '−' : '') + Math.abs(i), i ? 'dim sm' : 'y sm'); }
          const pf = sv('path', { stroke: '#ffc52e', 'stroke-width': 3, fill: 'none' }); s.append(pf); const ziel = qbox(ctx, s, 250, 30, 120, 'wärmer um', '?', '8 Grad');
          sbtn(ctx, 'Tag ablaufen', b => { b.disabled = true; play(ctx, 3, k => { const t = -3 + 8 * k; th.set(t); pf.setAttribute('d', `M${x0} 96Q${x0 + 4 * u * k} ${96 - 40 * k} ${x0 + 8 * u * k} 96`); }); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Unterschied', post: 'Grad', v: 8, tol: 0, nopm: true, diag: v => v === 2 ? 'Von −3 bis 0 sind es schon 3 Grad, dann noch bis 5.' : null,
          ok: 'Von −3 °C bis 0 °C: 3 Grad, von 0 °C bis 5 °C: 5 Grad. Zusammen 8 Grad.' })
      }
    ]
  },
  {
    block: 4, title: 'kalt, kälter, am kältesten', sub: 'A2 5',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Im Januar ist es … als im Juli. Was passt?',
        how: 'Vergleiche die drei Thermometer.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Thermometer: April 10 Grad, Oktober 5 Grad, Januar minus 5 Grad; darunter kalt, kälter, am kältesten');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          [['April', 10, 'kalt'], ['Oktober', 5, 'kälter'], ['Januar', -5, 'am kältesten']].forEach(([m, t, w], i) => { const th = thermometer(s, 70 + i * 130, 140, 104); th.set(t); tx(s, 70 + i * 130, 160, m, 'dim sm'); const l = tx(s, 70 + i * 130 + 6, 24, w, 'y sm'); l.setAttribute('style', 'font:700 13px var(--f-body);paint-order:stroke;stroke:#121a36;stroke-width:4px'); tap(th, () => sag(w), m); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'kälter', ok: 1 }, { t: 'kalt', fb: 'Beim Vergleich mit „als“ braucht man den Komparativ: kälter.' }, { t: 'am kältesten', fb: 'Das passt, wenn man alle vergleicht: Im Januar ist es am kältesten.' }],
          ok: 'kalt → kälter als → am kältesten. Kurze Wörter bekommen oft einen Umlaut: kalt – kälter, warm – wärmer, groß – größer.' })
      },
      { id: 'c1', pts: 2,
        q: 'Drei Berge in Bayern. Vergleiche.',
        how: 'Tippe auf die Berge.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Drei Berge nebeneinander mit ihren Höhen: Hochfelln im Chiemgau 1674 Meter, Watzmann 2713 Meter, Zugspitze 2962 Meter');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: linDef(s, gid('b'), '#4a86c8', '#bcd8f0') }));
          fachMarke(s, 6, 6, 'Geographie 5 · Bayern');
          [['Hochfelln', 1674, 80], ['Watzmann', 2713, 210], ['Zugspitze', 2962, 340]].forEach(([n, hm, x], i) => { const h = hm / 3000 * 140, g = sv('g', {}); g.append(sv('path', { d: `M${x - 64} 170L${x} ${170 - h}L${x + 64} 170Z`, fill: '#5a6a98', stroke: '#3a4a78' }), sv('path', { d: `M${x} ${170 - h}L${x + 16} ${170 - h + 24}L${x - 14} ${170 - h + 22}Z`, fill: '#eef2fb' })); const t = tx(g, x, 176 - h - 12, `${n} · ${hm} m`, 'sm'); t.setAttribute('style', 'font:700 11.5px var(--f-body);fill:#0a1126'); s.append(g); tap(g, () => sag(`Der ${n === 'Zugspitze' ? '' : ''}${n}: ${hm} Meter.`.replace('Der Zugspitze', 'Die Zugspitze')), n); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Der Watzmann ist [[0]] als der Hochfelln.<br>Die Zugspitze ist [[1]].<br>Im Winter ist es oben [[2]] als im Tal.',
          chips: [C('a', 'höher'), C('b', 'am höchsten'), C('c', 'kälter'), C('d', 'hoch'), C('e', 'höchste'), C('f', 'kalt')], want: ['a', 'b', 'c'],
          ok: 'hoch → höher → am höchsten. Die Zugspitze ist mit 2962 m der höchste Berg Deutschlands.' })
      }
    ]
  },
  {
    block: 4, title: 'Die Jahreszeiten', sub: 'A2 5',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Ein Märchen der Brüder Grimm: Wenn Frau Holle ihre Betten schüttelt, schneit es auf der Erde. Welche Jahreszeit ist es?',
        how: 'Schüttle das Federbett.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Über den Wolken hängt ein dickes Federbett aus einem Fenster; wird es geschüttelt, fliegen Federn heraus und fallen als Schnee auf ein Dorf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: linDef(s, gid('h'), '#7a8ab0', '#c8d0e0') }));
          s.append(sv('rect', { x: 150, y: 6, width: 120, height: 50, fill: '#d8ccb4' }), sv('rect', { x: 170, y: 14, width: 80, height: 34, fill: '#3a4a78' }));
          const bett = sv('g', {}); bett.append(sv('path', { d: 'M170 40C176 30 244 30 250 40L262 76C240 86 180 86 158 76Z', fill: '#eef2fb', stroke: '#9aa7c7' }), sv('path', { d: 'M176 56h68M172 66h76', stroke: '#c8d0e0' })); s.append(bett);
          [[60, 70], [360, 74]].forEach(([x, y]) => ding(s, 'wolke', x, y, 2));
          const boden = sv('path', { d: 'M0 150Q210 136 420 150V180H0Z', fill: '#5f8a50' }); s.append(boden); haus(s, 90, 152, 0.9); haus(s, 330, 152, 0.8); kirche(s, 220, 154, 0.6);
          const F = []; for (let i = 0; i < 40; i++) { const f = sv('circle', { r: 2, fill: '#fff', opacity: 0 }); s.append(f); F.push([f, i]); } let an = 0, schnee = 0;
          loop(ctx, (t, dt) => { bett.setAttribute('transform', an ? `rotate(${(6 * Math.sin(t * 18)).toFixed(1)} 210 40)` : ''); if (an) schnee = Math.min(1, schnee + dt * 0.15); boden.setAttribute('fill', schnee > 0.5 ? '#eef2fb' : '#5f8a50'); F.forEach(([f, i]) => { const q = (t * 0.25 + i / 40) % 1; f.setAttribute('cx', (60 + (i * 89) % 300 + 10 * Math.sin(t * 2 + i)).toFixed(1)); f.setAttribute('cy', (80 + q * 90).toFixed(1)); f.setAttribute('opacity', schnee ? 0.9 : 0); }); });
          sbtn(ctx, 'Betten schütteln', b => { an = 1; ctx.cap('Die Federn fliegen. Auf der Erde schneit es.'); ctx.later(() => { an = 0; }, 2500); });
          return s;
        },
        ui: Task.classify({ cats: ['Frühling', 'Sommer', 'Herbst', 'Winter'],
          items: [{ t: 'Es schneit, wir fahren Schlitten.', a: 3 }, { t: 'Die Blumen blühen, es wird wärmer.', a: 0 }, { t: 'Es ist heiß, wir gehen im See baden.', a: 1 }, { t: 'Die Blätter werden bunt und fallen.', a: 2 }],
          ok: 'Im Märchen schüttelt die fleißige Goldmarie die Betten der Frau Holle so gut, dass die Federn fliegen. Darum sagt man bei Schnee bis heute: Frau Holle schüttelt die Betten.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
