BLOCKS = ['Was hast du erlebt?', 'Freizeit und Verein', 'Wohnen und Nachbarn', 'Feste im Jahreskreis', 'Wetter und Jahreszeiten', 'Märchen und Sagen', 'Nachrichten schreiben'];
function HERO(host) { heroWoerter(host, [['geschenk', 'Geburtstag'], ['kerze', 'Advent'], ['tanne', 'Weihnachten'], ['stern', 'Silvester'], ['osterei', 'Ostern']], 'Feste im Jahreskreis: Wann feiern wir was?', { nacht: true, oben: '#0c1534', unten: '#3a4a80', wiese: '#dfe6f4', berg: '#4a5a8a' }); }
const ROAD_ALL = [];
const ORD = ['', 'erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte', 'zehnte', 'elfte', 'zwölfte', 'dreizehnte', 'vierzehnte', 'fünfzehnte', 'sechzehnte', 'siebzehnte', 'achtzehnte', 'neunzehnte', 'zwanzigste', 'einundzwanzigste', 'zweiundzwanzigste', 'dreiundzwanzigste', 'vierundzwanzigste'];
const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

const ALLCOURSE = [
  {
    block: 3, title: 'Das Datum', sub: 'A2 4',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Heute ist der 3. Dezember. Wie sagt man das?',
        how: 'Öffne Türchen im Adventskalender.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Adventskalender mit 24 Türchen vor einem verschneiten Dorf; beim Antippen geht ein Türchen auf, dahinter ein Stern, und man hört das Datum');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#7a1a2a' }));
          const R = RND(12), ord = Array.from({ length: 24 }, (_, i) => i + 1).sort(() => R() - 0.5);
          ord.forEach((n, i) => { const x = 18 + (i % 8) * 49, y = 14 + Math.floor(i / 8) * 58, g = sv('g', {}); g.append(sv('rect', { x, y, width: 42, height: 50, rx: 4, fill: '#ffe08a' })); ding(g, 'stern', x + 21, y + 25, 0.5); const d = sv('rect', { x, y, width: 42, height: 50, rx: 4, fill: '#2d6a4a', stroke: '#ffc52e', 'stroke-width': 1.5, style: `transition:transform .5s;transform-box:fill-box;transform-origin:left center` }); g.append(d); const t = tx(g, x + 21, y + 32, String(n), ''); t.setAttribute('style', 'font:700 18px var(--f-display);fill:#ffc52e;pointer-events:none'); s.append(g); tap(g, () => { d.style.transform = 'scaleX(.1)'; t.setAttribute('opacity', 0); sag(`der ${ORD[n]} Dezember`, 0.85); }, `Türchen ${n}`); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der dritte Dezember', ok: 1 }, { t: 'der drei Dezember', fb: 'Beim Datum sagt man die Ordnungszahl: der dritte.' }, { t: 'der dreite Dezember', fb: 'Ausnahme: dritte, nicht dreite.' }],
          ok: 'Geschrieben: der 3. Dezember. Gesprochen: der dritte Dezember. Der Punkt nach der Zahl zeigt die Ordnungszahl.' })
      },
      { id: 'a1', pts: 2,
        q: 'Welche Ordnungszahl gehört zu welcher Zahl?',
        how: 'Öffne noch mehr Türchen.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Eine Reihe von Türchen mit den Zahlen 1, 3, 6, 7, 20 und 24');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#7a1a2a' }));
          [1, 3, 6, 7, 20, 24].forEach((n, i) => { const x = 22 + i * 66, g = sv('g', {}); g.append(sv('rect', { x, y: 20, width: 52, height: 64, rx: 4, fill: '#ffe08a' })); ding(g, n === 24 ? 'tanne' : 'stern', x + 26, 52, 0.55); const d = sv('rect', { x, y: 20, width: 52, height: 64, rx: 4, fill: '#2d6a4a', stroke: '#ffc52e', 'stroke-width': 1.5, style: 'transition:transform .5s;transform-box:fill-box;transform-origin:left center' }); g.append(d); const t = tx(g, x + 26, 60, `${n}.`, ''); t.setAttribute('style', 'font:700 20px var(--f-display);fill:#ffc52e;pointer-events:none'); s.append(g); tap(g, () => { d.style.transform = 'scaleX(.1)'; t.setAttribute('opacity', 0); sag(`am ${ORD[n]}n Dezember`, 0.85); }, `${n}.`); });
          return s;
        },
        ui: Task.match({
          pairs: [['1.', 'erste'], ['3.', 'dritte'], ['7.', 'siebte'], ['20.', 'zwanzigste'], ['24.', 'vierundzwanzigste']],
          ok: 'Bis 19 kommt -te dazu (vierte, sechste), ab 20 -ste (zwanzigste). Ausnahmen: erste, dritte, siebte, achte. Mit am: am vierundzwanzigsten Dezember.' })
      }
    ]
  },
  {
    block: 3, title: 'Feste im Jahr', sub: 'A2 4',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'An jedem Adventssonntag zündet man eine Kerze mehr an. Wie viele Kerzen hat ein Adventskranz?',
        how: 'Geh von Sonntag zu Sonntag.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Adventskranz aus Tannenzweigen mit vier roten Kerzen; mit jedem Adventssonntag brennt eine Kerze mehr');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          s.append(sv('ellipse', { cx: 210, cy: 120, rx: 140, ry: 30, fill: '#2f6a3a' })); for (let i = 0; i < 40; i++) { const a = i * Math.PI / 20; s.append(sv('ellipse', { cx: (210 + 130 * Math.cos(a)).toFixed(1), cy: (120 + 26 * Math.sin(a)).toFixed(1), rx: 14, ry: 5, fill: '#3f8a4a', transform: `rotate(${(a * 57).toFixed(0)} ${(210 + 130 * Math.cos(a)).toFixed(1)} ${(120 + 26 * Math.sin(a)).toFixed(1)})` })); }
          const K = [[110, 112], [180, 100], [250, 100], [320, 112]].map(([x, y]) => { s.append(sv('rect', { x: x - 9, y: y - 58, width: 18, height: 58, rx: 2, fill: '#c0304a' })); const f = sv('path', { d: `M${x} ${y - 60}c-6-8 0-18 0-22c6 8 8 14 0 22Z`, fill: '#ffd75e', opacity: 0 }); s.append(f); return f; });
          let n = 0; loop(ctx, t => K.forEach((f, i) => f.setAttribute('transform', i < n ? `translate(0 ${(1.5 * Math.sin(t * 9 + i)).toFixed(1)})` : '')));
          slider(ctx, { label: 'Advent', min: 0, max: 4, step: 1, value: 0, fmt: v => v ? `${v}. Advent` : 'noch nicht', on: v => { n = v; K.forEach((f, i) => f.setAttribute('opacity', i < v ? 1 : 0)); if (v) sag(`der ${ORD[v]} Advent`); } });
          return s;
        },
        ui: Task.num({ sym: 'Kerzen', post: '', v: 4, tol: 0, nopm: true, ok: 'Vier Kerzen für die vier Sonntage vor Weihnachten. Die Adventszeit ist die Zeit des Wartens auf Weihnachten.' })
      },
      { id: 'b1', pts: 2,
        q: 'Wann feiert man was?',
        how: 'Dreh das Jahresrad.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Jahresrad mit den zwölf Monaten; an den Festen leuchten Zeichen: Osterei, Kerze, Tanne, Stern');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#121a36' }));
          const cx = 210, cy = 96; MON.forEach((m, i) => { const a = (i + 0.5) * Math.PI / 6 - Math.PI / 2; s.append(sv('path', { d: `M${cx} ${cy}L${(cx + 84 * Math.cos(a - 0.26)).toFixed(1)} ${(cy + 84 * Math.sin(a - 0.26)).toFixed(1)}A84 84 0 0 1 ${(cx + 84 * Math.cos(a + 0.26)).toFixed(1)} ${(cy + 84 * Math.sin(a + 0.26)).toFixed(1)}Z`, fill: ['#5aa2ff', '#5fd17a', '#ffc52e', '#ff8a4c'][Math.floor(((i + 1) % 12) / 3)], 'fill-opacity': 0.25, stroke: '#121a36' })); const t = tx(s, cx + 64 * Math.cos(a), cy + 64 * Math.sin(a) + 4, m.slice(0, 3), 'sm'); t.setAttribute('style', 'font:700 11px var(--f-body)'); });
          const F = [['osterei', 3, 'Ostern: im Frühling, jedes Jahr an einem anderen Sonntag.'], ['kerze', 11.6, 'Nikolaus: am sechsten Dezember.'], ['tanne', 11.8, 'Heiligabend: am vierundzwanzigsten Dezember.'], ['stern', 11.98, 'Silvester: am einunddreißigsten Dezember.'], ['herz', 9.1, 'Tag der Deutschen Einheit: am dritten Oktober.']];
          F.forEach(([a, m, z], i) => { const w = (m - 0) * Math.PI / 6 - Math.PI / 2, r = 110 + (i % 2) * 14, g = ding(s, a, cx + r * Math.cos(w), cy + r * Math.sin(w) * 0.82, 0.42); tap(g, () => { ctx.cap(z); sag(z); }, z.split(':')[0]); });
          return s;
        },
        ui: Task.match({
          pairs: [['der Nikolaustag', 'am 6. Dezember'], ['Heiligabend', 'am 24. Dezember'], ['Silvester', 'am 31. Dezember'], ['der Tag der Deutschen Einheit', 'am 3. Oktober'], ['Ostern', 'im Frühling, an einem Sonntag']],
          ok: 'Am Abend vor dem 6. Dezember stellen viele Kinder einen Stiefel vor die Tür; am Morgen sind Nüsse und Süßigkeiten darin.' })
      }
    ]
  },
  {
    block: 3, title: 'Glückwünsche', sub: 'A2 4',
    steps: [
      { id: 'c1', pts: 2,
        q: 'Was wünscht man wann?',
        how: 'Öffne das Geschenk.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Geschenk mit Schleife; beim Öffnen fliegt Konfetti heraus und eine Karte erscheint');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#1a1230' }));
          const g = ding(s, 'geschenk', 210, 100, 1.8), K = []; for (let i = 0; i < 30; i++) { const c = sv('rect', { width: 5, height: 8, fill: ['#ff6f9f', '#5aa2ff', '#ffc52e', '#5fd17a'][i % 4], opacity: 0 }); s.append(c); K.push([c, (i * 47) % 360, 40 + (i * 13) % 60]); }
          const karte = sv('g', { opacity: 0 }); karte.append(sv('rect', { x: 130, y: 20, width: 160, height: 40, rx: 4, fill: '#efe6cf' })); const kt = tx(karte, 210, 46, 'Alles Gute!', 'ink'); kt.setAttribute('style', 'font:italic 700 18px var(--f-body)'); s.append(karte);
          sbtn(ctx, 'Öffnen', b => { b.disabled = true; play(ctx, 1.6, k => K.forEach(([c, a, v]) => { const r = a * Math.PI / 180; c.setAttribute('x', (210 + Math.cos(r) * v * k * 2).toFixed(1)); c.setAttribute('y', (80 + Math.sin(r) * v * k - 40 * k + 80 * k * k).toFixed(1)); c.setAttribute('opacity', (1 - k * 0.6).toFixed(2)); }), () => { karte.setAttribute('opacity', 1); sag('Alles Gute zum Geburtstag!'); }); });
          return s;
        },
        ui: Task.match({
          pairs: [['der Geburtstag', 'Alles Gute zum Geburtstag!'], ['Weihnachten', 'Frohe Weihnachten!'], ['Silvester', 'Guten Rutsch ins neue Jahr!'], ['Jemand ist krank.', 'Gute Besserung!'], ['Jemand hat eine Prüfung.', 'Viel Erfolg!']],
          ok: '„Guten Rutsch!“ sagt man vor dem neuen Jahr; am 1. Januar sagt man „Frohes neues Jahr!“.' })
      }
    ]
  },
  {
    block: 3, title: 'Woher kommen die Monatsnamen?', sub: 'A2 4',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Weihnachten ist im zwölften Monat. Wie heißt er?',
        how: 'Zähl die Monate durch.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Zwölf Kalenderblätter in einer Reihe; ein Zeiger springt von Monat zu Monat');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const B = MON.map((m, i) => { const x = 10 + i * 34, g = sv('g', {}); g.append(sv('rect', { x, y: 30, width: 30, height: 40, rx: 3, fill: '#eef2fb' }), sv('rect', { x, y: 30, width: 30, height: 10, rx: 3, fill: '#c0304a' })); const t = tx(g, x + 15, 62, String(i + 1), 'ink'); t.setAttribute('style', 'font:700 14px var(--f-display)'); s.append(g); return g; });
          const z = tx(s, 25, 96, '▲', 'y'); const nm = tx(s, 210, 112, '', 'b');
          slider(ctx, { label: 'Monat', min: 1, max: 11, step: 1, value: 1, fmt: v => `${v}.`, on: v => { z.setAttribute('x', 25 + (v - 1) * 34); nm.textContent = MON[v - 1]; sag(MON[v - 1]); } }); nm.textContent = 'Januar';
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Dezember', ok: 1 }, { t: 'November', fb: 'Der November ist der elfte Monat.' }, { t: 'Januar', fb: 'Der Januar ist der erste Monat.' }],
          ok: 'Der Dezember ist der zwölfte Monat. Heiligabend ist am 24. Dezember.' })
      },
      { id: 'd1', pts: 2,
        q: 'Unsere Monatsnamen kommen aus dem alten Rom. Woher hat der Monat seinen Namen?',
        how: 'Tippe auf die Münzen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Fünf römische Münzen mit Zeichen: zwei Gesichter für Janus, ein Helm für Mars, ein Pfau für Juno, ein Lorbeerkranz für Julius Caesar, ein Adler für Augustus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#2a1a1a' }));
          fachMarke(s, 6, 6, 'Latein 6 · Rom');
          [['Januar', 'Janus: der Gott mit zwei Gesichtern. Er schaut zurück und nach vorn.'], ['März', 'Mars: der römische Gott des Krieges.'], ['Juni', 'Juno: eine römische Göttin.'], ['Juli', 'Julius Caesar: ein berühmter römischer Feldherr.'], ['August', 'Augustus: der erste römische Kaiser.']].forEach(([m, z], i) => { const x = 50 + i * 80, g = sv('g', {}); g.append(sv('circle', { cx: x, cy: 78, r: 32, fill: '#c8a04a', stroke: '#8a6a1c', 'stroke-width': 2 }), sv('circle', { cx: x, cy: 78, r: 26, fill: 'none', stroke: '#8a6a1c', 'stroke-dasharray': '2 3' })); const t = tx(g, x, 84, m.slice(0, 3).toUpperCase(), 'ink'); t.setAttribute('style', 'font:700 15px var(--f-display)'); tx(g, x, 132, m, 'sm'); s.append(g); tap(g, () => { g.style.filter = 'brightness(1.3)'; ctx.later(() => { g.style.filter = ''; }, 500); ctx.cap(z); sag(z); }, m); });
          return s;
        },
        ui: Task.match({
          pairs: [['Januar', 'Janus, der Gott mit zwei Gesichtern'], ['März', 'Mars, der Gott des Krieges'], ['Juni', 'Juno, eine Göttin'], ['Juli', 'Julius Caesar'], ['August', 'Kaiser Augustus']],
          ok: 'Janus schaut zurück ins alte Jahr und nach vorn ins neue: Darum beginnt mit dem Januar das Jahr.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
