BLOCKS = ['Arbeitsaufträge verstehen', 'Sprache in Mathematik und Physik', 'Meinung sagen', 'Fabeln und Mythen lesen', 'Wörter bauen', 'Bewerbung und Formulare', 'Sprachen vergleichen'];
function HERO(host) { heroWoerter(host, [['stift', 'nennen'], ['buch', 'beschreiben'], ['schluessel', 'erklären'], ['stern', 'begründen'], ['lineal', 'vergleichen']], 'Was will die Aufgabe von mir? Die Verben am Anfang sagen es.', { szene: s => schulhaus(s, 300, 252, 1.1) }); }
const ROAD_ALL = [];
const OP = [['nennen', 'stift', 'Nennen heißt: kurz aufzählen, ohne Erklärung.'], ['beschreiben', 'buch', 'Beschreiben heißt: genau sagen, wie etwas aussieht oder abläuft.'], ['erklären', 'schluessel', 'Erklären heißt: sagen, wie oder warum etwas so ist.'], ['begründen', 'stern', 'Begründen heißt: Gründe für eine Aussage angeben.'], ['vergleichen', 'lineal', 'Vergleichen heißt: Gemeinsamkeiten und Unterschiede zeigen.']];
/* Werkzeugkasten, aus dem die Operatoren als Werkzeuge kommen */
function werkzeugkasten(ctx, s) {
  s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
  const deckel = sv('path', { d: 'M90 96H330L320 70H100Z', fill: '#c0304a', stroke: '#7a1a2a', 'stroke-width': 2, style: 'transition:transform .8s;transform-box:fill-box;transform-origin:center bottom' }); s.append(sv('rect', { x: 90, y: 96, width: 240, height: 60, rx: 6, fill: '#d8303a', stroke: '#7a1a2a', 'stroke-width': 2 }), sv('path', { d: 'M180 70V56H240V70', stroke: '#7a1a2a', 'stroke-width': 6, fill: 'none' }));
  const W = OP.map(([w, a, z], i) => { const g = sv('g', { opacity: 0, style: 'transition:opacity .4s' }); g.append(sv('rect', { x: 14 + i * 80, y: 6, width: 72, height: 56, rx: 8, fill: '#2a3560', stroke: FARBEN5[i], 'stroke-width': 2 })); ding(g, a, 50 + i * 80, 28, 0.45); const t = tx(g, 50 + i * 80, 54, w, 'sm'); t.setAttribute('style', 'font:700 11.5px var(--f-body)'); s.append(g); tap(g, () => { ctx.cap(z); sag(z); }, w); return g; });
  s.append(deckel);
  return () => { deckel.style.transform = 'translateY(-10px) rotate(-12deg)'; W.forEach((g, i) => ctx.later(() => g.setAttribute('opacity', 1), 300 + i * 250)); };
}
const FARBEN5 = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a'];

const ALLCOURSE = [
  {
    block: 0, title: 'Operatoren: Werkzeuge der Aufgabe', sub: 'B1 1',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Aufgabe: „Nenne drei Nachbarländer von Deutschland.“ Welche Antwort passt am besten?',
        how: 'Öffne den Werkzeugkasten und tippe auf „nennen“.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein roter Werkzeugkasten; beim Öffnen kommen fünf Werkzeuge heraus: nennen, beschreiben, erklären, begründen, vergleichen');
          const auf = werkzeugkasten(ctx, s);
          sbtn(ctx, 'Werkzeugkasten öffnen', b => { b.disabled = true; auf(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Österreich, die Schweiz, Polen.', ok: 1 }, { t: 'Deutschland hat viele Nachbarn, weil es in der Mitte von Europa liegt, zum Beispiel …', fb: 'Das ist schon eine Erklärung. „Nennen“ will nur eine kurze Aufzählung.' }, { t: 'Ich weiß es nicht genau.', fb: 'Hier ist eine Aufzählung gefragt.' }],
          ok: 'Nennen: kurz und ohne Erklärung. Drei Wörter reichen.' })
      },
      { id: 'a1', pts: 2,
        q: 'Was verlangt welcher Operator?',
        how: 'Öffne den Werkzeugkasten und tippe auf die Werkzeuge.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Der Werkzeugkasten mit den fünf Operatoren');
          const auf = werkzeugkasten(ctx, s); sbtn(ctx, 'Werkzeugkasten öffnen', b => { b.disabled = true; auf(); });
          return s;
        },
        ui: Task.match({
          pairs: [['nennen', 'kurz aufzählen'], ['beschreiben', 'genau sagen, wie etwas aussieht oder abläuft'], ['erklären', 'sagen, wie oder warum etwas so ist'], ['begründen', 'Gründe für eine Aussage angeben'], ['vergleichen', 'Gemeinsamkeiten und Unterschiede zeigen']],
          ok: 'Diese Verben heißen Operatoren. Sie stehen in jedem Fach am Anfang der Aufgabe und sagen, wie lang und wie genau die Antwort sein soll.' })
      }
    ]
  },
  {
    block: 0, title: 'Beschreiben', sub: 'B1 1',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Aufgabe: „Beschreibe das Bild.“ Welche Sätze beschreiben, welche sind eine Meinung?',
        how: 'Tippe auf die Teile des Bildes: Du hörst, wo sie liegen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Bild in einem Rahmen: im Hintergrund Berge, in der Mitte ein Haus mit rotem Dach, links ein Baum, im Vordergrund ein Fahrrad');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#8a6a48' }), sv('rect', { x: 14, y: 10, width: 392, height: 150, fill: '#4a86c8' }));
          const bg = sv('g', { transform: 'translate(14 50) scale(0.93 0.6)' }); s.append(bg); berge(bg, 100, '#5a6a98');
          s.append(sv('rect', { x: 14, y: 110, width: 392, height: 50, fill: '#5f8a50' }));
          const Z = [[haus(s, 210, 130, 1.3, { dach: '#c0302a' }), 'In der Mitte steht ein Haus mit rotem Dach.'], [(() => { const g = sv('g', {}); g.append(sv('path', { d: 'M70 140V96', stroke: '#6b4422', 'stroke-width': 6 }), sv('circle', { cx: 70, cy: 84, r: 22, fill: '#3f8a4a' })); s.append(g); return g; })(), 'Links steht ein Baum.'], [ding(s, 'fahrrad', 320, 140, 0.9), 'Im Vordergrund rechts steht ein Fahrrad.'], [bg, 'Im Hintergrund sieht man Berge.']];
          Z.forEach(([g, z]) => tap(g, () => { ctx.cap(z); sag(z); g.style.filter = 'drop-shadow(0 0 6px #ffc52e)'; ctx.later(() => { g.style.filter = ''; }, 600); }, z));
          const lupe = sv('g', { opacity: 0.8 }); lupe.append(sv('circle', { r: 16, fill: 'none', stroke: '#eef2fb', 'stroke-width': 3 }), sv('path', { d: 'M11 11L24 24', stroke: '#eef2fb', 'stroke-width': 5, 'stroke-linecap': 'round' })); s.append(lupe);
          loop(ctx, t => lupe.setAttribute('transform', `translate(${(210 + 150 * Math.sin(t * 0.5)).toFixed(1)} ${(90 + 30 * Math.sin(t * 0.8)).toFixed(1)})`));
          return s;
        },
        ui: Task.classify({ cats: ['Beschreibung', 'Meinung'],
          items: [{ t: 'In der Mitte steht ein Haus mit rotem Dach.', a: 0 }, { t: 'Links steht ein Baum.', a: 0 }, { t: 'Das Haus ist wunderschön.', a: 1 }, { t: 'Im Hintergrund sieht man Berge.', a: 0 }, { t: 'Ich finde das Bild langweilig.', a: 1 }],
          ok: 'Eine Beschreibung sagt, was man sieht und wo: links, rechts, in der Mitte, im Vordergrund, im Hintergrund. Die eigene Meinung gehört nicht hinein.' })
      }
    ]
  },
  {
    block: 0, title: 'Erklären und begründen', sub: 'B1 1',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Welches Wort zeigt eine Begründung an?',
        how: 'Tippe auf die Wörter.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Vier Wortkarten: und, aber, weil, oder');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          [['und', 'und verbindet zwei Dinge.'], ['aber', 'aber zeigt einen Gegensatz.'], ['weil', 'weil gibt einen Grund an.'], ['oder', 'oder zeigt eine Wahl.']].forEach(([w, z], i) => { const g = sv('g', { style: 'transition:transform .3s' }); g.append(sv('rect', { x: 26 + i * 96, y: 30, width: 80, height: 50, rx: 10, fill: '#2a3560', stroke: '#6ea0ff', 'stroke-width': 1.5 })); const t = tx(g, 66 + i * 96, 62, w, ''); t.setAttribute('style', 'font:700 20px var(--f-body)'); s.append(g); tap(g, () => { ctx.cap(z); sag(z); g.style.transform = 'translateY(-5px)'; ctx.later(() => { g.style.transform = ''; }, 300); }, w); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'weil', ok: 1 }, { t: 'und', fb: 'und verbindet nur.' }, { t: 'aber', fb: 'aber zeigt einen Gegensatz.' }],
          ok: 'Begründungen erkennt man an weil, denn, da, deshalb, darum.' })
      },
      { id: 'c1', pts: 2,
        q: 'Aufgabe: „Begründe, warum man beim Radfahren einen Helm tragen soll.“ Ist die Antwort begründet?',
        how: 'Lass das Fahrrad stürzen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Fahrrad fährt gegen einen Stein und kippt; ein Helm fällt dabei auf den Boden und bleibt heil');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('r'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 118, width: 420, height: 32, fill: '#5a5a62' }));
          const st = sv('ellipse', { cx: 290, cy: 118, rx: 14, ry: 8, fill: '#7a7a8a' }); s.append(st);
          const f = ding(s, 'fahrrad', 60, 100, 1.1), helm = sv('path', { d: 'M-18 6C-18 -12 18 -12 18 6Z', fill: '#ffc52e', stroke: '#a8881a', 'stroke-width': 1.5 }), hg = sv('g', {}); hg.append(helm, sv('path', { d: 'M-12 -2h24M-8 -8h16', stroke: '#a8881a', 'stroke-width': 1.2 })); s.append(hg); hg.setAttribute('transform', 'translate(66 70)');
          sbtn(ctx, 'Losfahren', b => { b.disabled = true; play(ctx, 2.2, k => { const x = lerp(60, 270, Math.min(1, k * 1.4)), kipp = k > 0.7 ? (k - 0.7) / 0.3 : 0; f.setAttribute('transform', `translate(${x.toFixed(1)} ${(100 + 10 * kipp).toFixed(1)}) rotate(${(70 * kipp).toFixed(0)}) scale(1.1)`); hg.setAttribute('transform', `translate(${(x + 6 + 60 * kipp).toFixed(1)} ${(70 + 46 * kipp).toFixed(1)}) rotate(${(200 * kipp).toFixed(0)})`); }, () => { ctx.cap('Der Helm hat den Aufprall abgefangen.'); }); });
          return s;
        },
        ui: Task.classify({ cats: ['begründet', 'nicht begründet'],
          items: [{ t: 'Der Helm schützt den Kopf, wenn man stürzt.', a: 0 }, { t: 'Ein Helm ist wichtig.', a: 1, fb: 'Das ist nur eine Behauptung. Warum ist er wichtig?' }, { t: 'Mein Helm ist blau.', a: 1, fb: 'Das hat mit der Frage nichts zu tun.' }, { t: 'Man soll einen Helm tragen, weil Kopfverletzungen sehr gefährlich sind.', a: 0 }],
          ok: 'Eine Begründung beantwortet die Frage „Warum?“. Eine Behauptung allein reicht nicht.' })
      }
    ]
  },
  {
    block: 0, title: 'Vergleichen', sub: 'B1 1',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Fahrrad und Bus haben beide Räder. Was ist das?',
        how: 'Lass Fahrrad und Bus nebeneinander fahren.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Fahrrad und ein Bus fahren nebeneinander; ihre Räder leuchten gleichzeitig auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('v'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 116, width: 420, height: 34, fill: '#5a5a62' }));
          const f = ding(s, 'fahrrad', 0, 0, 0.9), b = bus(s, 0, 0, 0.8); b.nr.textContent = '12';
          let an = 0; loop(ctx, t => { const x = an ? (t * 40) % 500 - 80 : 60; f.setAttribute('transform', `translate(${x.toFixed(1)} 104) scale(0.9)`); b.setAttribute('transform', `translate(${(x + 180).toFixed(1)} 128) scale(0.8)`); b.raeder.forEach(r => r.setAttribute('transform', `rotate(${(t * 300).toFixed(0)})`)); });
          sbtn(ctx, 'Losfahren', bt => { bt.disabled = true; an = 1; });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'eine Gemeinsamkeit', ok: 1 }, { t: 'ein Unterschied', fb: 'Beide haben Räder: Das ist gleich.' }, { t: 'eine Meinung', fb: 'Das ist eine Tatsache.' }],
          ok: 'Gemeinsamkeit: Das ist bei beiden gleich. Unterschied: Das ist verschieden.' })
      },
      { id: 'd1', pts: 2,
        q: 'Aufgabe: „Vergleiche Fahrrad und Bus als Schulweg.“ Gemeinsamkeit oder Unterschied?',
        how: 'Lies die Sätze genau.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Eine Waage mit einem Fahrrad links und einem Bus rechts');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }), sv('path', { d: 'M210 20V110M170 112h80M90 36h240', stroke: '#9aa7c7', 'stroke-width': 3 }));
          const L = ding(s, 'fahrrad', 100, 70, 0.8), R = bus(s, 320, 92, 0.5);
          loop(ctx, t => { const a = 3 * Math.sin(t * 1.2); L.setAttribute('transform', `translate(100 ${(70 + a).toFixed(1)}) scale(0.8)`); R.setAttribute('transform', `translate(320 ${(92 - a).toFixed(1)}) scale(0.5)`); });
          return s;
        },
        ui: Task.classify({ cats: ['Gemeinsamkeit', 'Unterschied'],
          items: [{ t: 'Beide bringen dich zur Schule.', a: 0 }, { t: 'Das Fahrrad braucht keinen Treibstoff, der Bus schon.', a: 1 }, { t: 'Beide fahren auf Rädern.', a: 0 }, { t: 'Der Bus fährt nach Fahrplan, mit dem Fahrrad fährst du, wann du willst.', a: 1 }, { t: 'Im Bus sitzen viele, auf dem Fahrrad nur du.', a: 1 }],
          ok: 'Gute Vergleiche nennen beides: Beide …, aber …; während …; im Gegensatz zu …' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
