BLOCKS = ['Arbeitsaufträge verstehen', 'Sprache in Mathematik und Physik', 'Meinung sagen', 'Fabeln und Mythen lesen', 'Wörter bauen', 'Bewerbung und Formulare', 'Sprachen vergleichen'];
function HERO(host) { heroWoerter(host, [['lineal', 'die Länge'], ['uhr', 'die Zeit'], ['wasser', 'das Volumen'], ['stern', 'die Summe'], ['schluessel', 'der Versuch']], 'Die Sprache der Fächer: rechnen, messen, Versuche beschreiben.', { oben: '#1a2a5a', unten: '#5a7ab0' }); }
const ROAD_ALL = [];
/* Becherglas mit Wasserstand; set(h 0…1) */
function becher(s, x, y, w = 70, h = 90) { const g = sv('g', { transform: `translate(${x} ${y})` }); const wa = sv('rect', { x: -w / 2 + 3, width: w - 6, fill: '#5aa2ff', opacity: 0.6 }); g.append(wa, sv('path', { d: `M${-w / 2} ${-h}V0H${w / 2}V${-h}`, stroke: '#cfe0f4', 'stroke-width': 2.5, fill: 'none' })); for (let i = 1; i < 5; i++) g.append(sv('path', { d: `M${-w / 2} ${-i * h / 5}h8`, stroke: '#cfe0f4', 'stroke-width': 1 })); s.append(g); g.set = q => { wa.setAttribute('y', (-q * h).toFixed(1)); wa.setAttribute('height', (q * h).toFixed(1)); }; g.set(0.5); return g; }

const ALLCOURSE = [
  {
    block: 1, title: 'Rechenwörter', sub: 'B1 2',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: '7 + 5 = 12. Wie heißt das Ergebnis einer Addition?',
        how: 'Tippe auf die Rechenzeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Vier große Tasten eines Taschenrechners: plus, minus, mal, geteilt; beim Antippen hört man das Rechenwort');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          fachMarke(s, 6, 6, 'Mathematik 5 · Grundrechenarten');
          [['+', 'plus: addieren, das Ergebnis heißt Summe'], ['−', 'minus: subtrahieren, das Ergebnis heißt Differenz'], ['·', 'mal: multiplizieren, das Ergebnis heißt Produkt'], [':', 'geteilt durch: dividieren, das Ergebnis heißt Quotient']].forEach(([z, w], i) => { const g = sv('g', { style: 'transition:transform .2s' }); g.append(sv('rect', { x: 30 + i * 96, y: 34, width: 76, height: 76, rx: 12, fill: '#3a3a44', stroke: '#9aa7c7', 'stroke-width': 2 })); const t = tx(g, 68 + i * 96, 86, z, 'y'); t.setAttribute('style', 'font:700 40px var(--f-display)'); s.append(g); tap(g, () => { g.style.transform = 'translateY(3px)'; ctx.later(() => { g.style.transform = ''; }, 150); ctx.cap(w); sag(w); }, w.split(':')[0]); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Summe', ok: 1 }, { t: 'das Produkt', fb: 'Das Produkt ist das Ergebnis beim Malnehmen.' }, { t: 'die Differenz', fb: 'Die Differenz ist das Ergebnis beim Minusrechnen.' }],
          ok: 'Summe (plus), Differenz (minus), Produkt (mal), Quotient (geteilt).' })
      },
      { id: 'a1', pts: 2,
        q: 'Welches Verb gehört zu welchem Ergebnis?',
        how: 'Tippe noch einmal auf die Tasten.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Vier Tasten eines Taschenrechners: plus, minus, mal, geteilt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          [['+', 'addieren'], ['−', 'subtrahieren'], ['·', 'multiplizieren'], [':', 'dividieren']].forEach(([z, w], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 30 + i * 96, y: 24, width: 76, height: 76, rx: 12, fill: '#3a3a44', stroke: '#9aa7c7', 'stroke-width': 2 })); const t = tx(g, 68 + i * 96, 76, z, 'y'); t.setAttribute('style', 'font:700 40px var(--f-display)'); tx(g, 68 + i * 96, 120, w, 'dim sm'); s.append(g); tap(g, () => sag(w), w); });
          return s;
        },
        ui: Task.match({
          pairs: [['addieren', 'die Summe'], ['subtrahieren', 'die Differenz'], ['multiplizieren', 'das Produkt'], ['dividieren', 'der Quotient']],
          ok: 'In Textaufgaben stehen oft nur diese Wörter, keine Rechenzeichen.' })
      },
      { id: 'a2', pts: 2,
        q: 'Lies genau: „Die Summe von 12 und 8 wird durch 4 dividiert.“ Was kommt heraus?',
        how: 'Lass die Rechnung aus dem Satz entstehen.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Die Rechnung baut sich aus dem Satz auf: zuerst die Summe in einer Klammer, dann geteilt durch vier');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          fachMarke(s, 6, 6, 'Mathematik 5 · Terme');
          const T = [['(12 + 8)', '„die Summe von 12 und 8“', 120], [':', '„wird … dividiert“', 230], ['4', '„durch 4“', 290]].map(([z, h, x]) => { const t = tx(s, x, 70, z, 'y'); t.setAttribute('style', 'font:700 28px var(--f-display)'); t.setAttribute('opacity', 0); const u = tx(s, x, x === 230 ? 122 : 104, h, 'dim sm'); u.setAttribute('opacity', 0); return [t, u]; });
          const erg = qbox(ctx, s, 330, 44, 80, 'Ergebnis', '?', '5');
          sbtn(ctx, 'Aufbauen', b => { b.disabled = true; T.forEach(([t, u], i) => ctx.later(() => { t.setAttribute('opacity', 1); u.setAttribute('opacity', 1); }, 300 + i * 900)); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Ergebnis', post: '', v: 5, tol: 0, nopm: true, diag: v => v === 14 ? 'Hier wurde zuerst 8 : 4 gerechnet. Zuerst kommt die Summe.' : v === 20 ? 'Das ist erst die Summe. Jetzt noch durch 4.' : null,
          ok: '(12 + 8) : 4 = 20 : 4 = 5. „Die Summe … wird dividiert“ heißt: Die Summe kommt in eine Klammer.' })
      }
    ]
  },
  {
    block: 1, title: 'Größen und Einheiten', sub: 'B1 2',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Ein Dreieck hat drei …?',
        how: 'Tippe auf die Formen.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Drei Formen: ein Dreieck, ein Quadrat und ein Kreis; beim Antippen leuchten die Ecken auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          const F = [['M70 106L120 26L170 106Z', [[70, 106], [120, 26], [170, 106]], 'Das Dreieck hat drei Ecken und drei Seiten.'], ['M200 26H280V106H200Z', [[200, 26], [280, 26], [280, 106], [200, 106]], 'Das Quadrat hat vier Ecken und vier gleich lange Seiten.'], ['', [], 'Der Kreis hat keine Ecken.']];
          F.forEach(([d, E, z], i) => { const g = sv('g', {}); g.append(d ? sv('path', { d, fill: '#2a3560', stroke: '#6ea0ff', 'stroke-width': 3 }) : sv('circle', { cx: 350, cy: 66, r: 40, fill: '#2a3560', stroke: '#6ea0ff', 'stroke-width': 3 })); const P = E.map(([x, y]) => { const c = sv('circle', { cx: x, cy: y, r: 6, fill: '#ffc52e', opacity: 0 }); g.append(c); return c; }); s.append(g); tap(g, () => { P.forEach((c, k) => ctx.later(() => c.setAttribute('opacity', 1), k * 250)); ctx.cap(z); sag(z); }, z.split(' ')[1]); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ecken', ok: 1 }, { t: 'Kreise', fb: 'Ein Kreis ist eine eigene Form.' }, { t: 'Flächen', fb: 'Ein Dreieck ist eine Fläche.' }],
          ok: 'Dreieck: drei Ecken, drei Seiten. Viereck: vier Ecken, vier Seiten.' })
      },
      { id: 'b1', pts: 2,
        q: 'Jede Größe hat eine Einheit. Was gehört zusammen?',
        how: 'Tippe auf die Messgeräte.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Messgeräte: Lineal, Waage, Uhr, Messbecher und Thermometer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          fachMarke(s, 6, 6, 'Physik 7 · Messen');
          bildKarten(ctx, s, [['lineal', 'Länge', 'Die Länge misst man in Metern.'], ['ei', 'Masse', 'Die Masse misst man in Kilogramm.'], ['uhr', 'Zeit', 'Die Zeit misst man in Sekunden.'], ['wasser', 'Volumen', 'Das Volumen misst man in Litern.'], ['sonne', 'Temperatur', 'Die Temperatur misst man in Grad Celsius.']], { y: 78, b: 72 });
          return s;
        },
        ui: Task.match({
          pairs: [['die Länge', 'Meter (m)'], ['die Masse', 'Kilogramm (kg)'], ['die Zeit', 'Sekunde (s)'], ['das Volumen', 'Liter (l)'], ['die Temperatur', 'Grad Celsius (°C)']],
          ok: 'Im Alltag sagt man oft „Gewicht“, in der Physik heißt es „Masse“.' })
      }
    ]
  },
  {
    block: 1, title: 'Einen Versuch beschreiben', sub: 'B1 2',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Im Versuchsprotokoll schreibt man oft im Passiv. Welcher Satz ist das Passiv?',
        how: 'Dreh den Satz um.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Wortbausteine: Man erhitzt das Wasser; beim Umdrehen wird daraus: Das Wasser wird erhitzt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const A = satzBau(ctx, s, [['Man'], ['erhitzt', '#ffc52e'], ['das Wasser.']], 40), P = satzBau(ctx, s, [['Das Wasser'], ['wird', '#ffc52e'], ['erhitzt.', '#ff8a4c']], 90); P.B.forEach(([g]) => g.setAttribute('opacity', 0));
          sbtn(ctx, 'Umdrehen', b => { b.disabled = true; P.B.forEach(([g], i) => ctx.later(() => g.setAttribute('opacity', 1), i * 300)); ctx.later(() => sag('Das Wasser wird erhitzt.'), 1000); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Wasser wird erhitzt.', ok: 1 }, { t: 'Man erhitzt das Wasser.', fb: 'Das ist Aktiv mit „man“. Auch das ist im Protokoll erlaubt.' }, { t: 'Ich erhitze das Wasser.', fb: 'Das ist Aktiv mit „ich“; im Protokoll vermeidet man es.' }],
          ok: 'Passiv = werden + Partizip: Das Wasser wird erhitzt. Wichtig ist, was passiert, nicht wer es tut.' })
      },
      { id: 'c1', pts: 2,
        q: 'Ergänze das Versuchsprotokoll.',
        how: 'Führe den Versuch durch.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Becherglas auf einer Heizplatte; Wasser wird eingefüllt, die Platte glüht, ein Thermometer im Wasser steigt, Blasen steigen auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#1a1f2e' }), sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2a2a32' }));
          fachMarke(s, 6, 6, 'Physik 9 · Wärme');
          s.append(sv('rect', { x: 150, y: 132, width: 120, height: 18, rx: 3, fill: '#5b6788' })); const platte = sv('rect', { x: 160, y: 128, width: 100, height: 5, rx: 2, fill: '#3a3a44' }); s.append(platte);
          const b = becher(s, 210, 128, 80, 90); b.set(0);
          const th = sv('g', {}); th.append(sv('rect', { x: 236, y: 30, width: 8, height: 90, rx: 4, fill: '#eef2fb' })); const fl = sv('rect', { x: 238, width: 4, fill: '#e84a3c' }); th.append(fl, sv('circle', { cx: 240, cy: 118, r: 6, fill: '#e84a3c' })); s.append(th);
          const anz = tx(s, 340, 80, '20 °C', 'y'); anz.setAttribute('style', 'font:700 22px var(--f-display)');
          const bl = []; for (let i = 0; i < 8; i++) { const c = sv('circle', { r: 2.5, fill: 'none', stroke: '#eef2fb', 'stroke-width': 1, opacity: 0 }); s.append(c); bl.push(c); }
          let T = 20, heiz = 0; const setT = () => { const h = (T - 10) / 100 * 80; fl.setAttribute('y', (118 - h).toFixed(1)); fl.setAttribute('height', h.toFixed(1)); anz.textContent = `${Math.round(T)} °C`; }; setT();
          loop(ctx, (t, dt) => { if (heiz) { T = Math.min(100, T + dt * 12); setT(); platte.setAttribute('fill', '#e84a2a'); } bl.forEach((c, i) => { const q = (t * 0.8 + i / 8) % 1; c.setAttribute('cx', (186 + (i * 7) % 44).toFixed(1)); c.setAttribute('cy', (124 - q * 60).toFixed(1)); c.setAttribute('opacity', T > 70 ? (1 - q).toFixed(2) : 0); }); });
          sbtn(ctx, 'Einfüllen', bt => { bt.disabled = true; play(ctx, 1.2, k => b.set(0.6 * k)); sag('Das Wasser wird in ein Becherglas gefüllt.'); });
          sbtn(ctx, 'Erhitzen', () => { heiz = 1; sag('Dann wird es erhitzt. Die Temperatur wird jede Minute gemessen.'); });
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: 'Das Wasser [[0]] in ein Becherglas [[1]].<br>Dann wird es [[2]].<br>Die Temperatur [[3]] jede Minute gemessen.',
          chips: [C('a', 'wird'), C('b', 'gefüllt'), C('c', 'erhitzt'), C('d', 'werden'), C('e', 'füllt')], want: ['a', 'b', 'c', 'a'],
          ok: 'Passiv: wird gefüllt, wird erhitzt, wird gemessen. Bei mehreren Dingen: Die Werte werden notiert.' })
      }
    ]
  },
  {
    block: 1, title: 'Archimedes und die Krone', sub: 'B1 2',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Eine Geschichte aus der Antike, wie sie überliefert ist. Lies. Richtig oder falsch?',
        how: 'Tauche Krone und Goldklumpen ein. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 116, 'Zwei gleiche Gefäße mit Wasser; links wird eine Krone eingetaucht, rechts ein Goldklumpen mit gleicher Masse; bei der Krone steigt das Wasser höher');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 116, fill: '#1a1f2e' }));
          fachMarke(s, 6, 6, 'Physik 7 · Dichte');
          const L = becher(s, 130, 110, 90, 80), R = becher(s, 290, 110, 90, 80); L.set(0.5); R.set(0.5);
          const kr = sv('g', {}); kr.append(sv('path', { d: 'M-18 8L-21 -12L-9 -2L0 -16L9 -2L21 -12L18 8Z', fill: '#e8c060', stroke: '#8a6a1c' })); s.append(kr);
          const gk = sv('rect', { x: -12, y: -9, width: 24, height: 18, rx: 3, fill: '#e8c060', stroke: '#8a6a1c' }), gg = sv('g', {}); gg.append(gk); s.append(gg);
          const pos = k => { kr.setAttribute('transform', `translate(130 ${(12 + 80 * k).toFixed(1)})`); gg.setAttribute('transform', `translate(290 ${(12 + 82 * k).toFixed(1)})`); L.set(0.5 + 0.16 * Math.max(0, k - 0.55) / 0.45); R.set(0.5 + 0.1 * Math.max(0, k - 0.55) / 0.45); };
          pos(0); sbtn(ctx, 'Eintauchen', b => { b.disabled = true; play(ctx, 2.2, pos, () => ctx.cap('Bei der Krone steigt das Wasser höher: Sie hat bei gleicher Masse ein größeres Volumen.')); });
          deText(ctx, ['König Hieron ließ eine Krone aus Gold machen. Wurde Silber hineingemischt?', 'Archimedes soll die Lösung im Bad gefunden haben:', 'Die Krone und ein gleich schwerer Goldklumpen wurden ins Wasser getaucht. Bei der Krone stieg das Wasser höher.']);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Die Krone sollte aus reinem Gold sein.', a: 0 }, { t: 'Ein gleich schwerer Goldklumpen wurde auch ins Wasser getaucht.', a: 0 }, { t: 'Bei der Krone stieg das Wasser weniger hoch.', a: 1, fb: 'Bei der Krone stieg es höher.' }, { t: 'Die Geschichte ist sicher genau so passiert.', a: 1, fb: 'Sie ist überliefert („soll … haben“); ob alles genau so war, weiß man nicht.' }],
          ok: 'Mehr verdrängtes Wasser bei gleicher Masse heißt: kleinere Dichte, also war Silber beigemischt. Im Physik-Lernpfad Dichte (Physik 7) kann man das selbst nachmessen.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
