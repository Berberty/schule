BLOCKS = ['Hallo! Wer bist du?', 'Meine Schule', 'Familie und Freunde', 'Essen und Einkaufen', 'Mein Tag', 'In der Stadt', 'Körper und Gesundheit'];
function HERO(host) { heroWoerter(host, [['stift', 'der Stift'], ['schere', 'die Schere'], ['heft', 'das Heft'], ['buch', 'das Buch'], ['uhr', 'die Uhr']], 'Der Stift, die Schere, das Heft: Jedes Nomen hat einen Artikel.', { szene: s => schulhaus(s, 300, 252, 1.1) }); }
const ROAD_ALL = [];
const ART = { der: '#5aa2ff', die: '#ff6f9f', das: '#5fd17a' };
const AH = a => `<b style="color:${ART[a]}">${a}</b>`;
/* Federmäppchen, das sich öffnet; inhalt: Liste von Dingen */
function maeppchen(ctx, s, x, y, inhalt, cb) {
  const g = sv('g', { transform: `translate(${x} ${y})` }), deckel = sv('g', { style: 'transition:transform .8s;transform-box:fill-box;transform-origin:center bottom' });
  g.append(sv('rect', { x: -90, y: -10, width: 180, height: 50, rx: 18, fill: '#2d5fb4', stroke: '#1a3a7a', 'stroke-width': 2 }));
  const D = inhalt.map((a, i) => { const d = ding(g, a, -50 + i * 50, 10, 0.55); d.setAttribute('opacity', 0); return d; });
  deckel.append(sv('rect', { x: -90, y: -30, width: 180, height: 30, rx: 14, fill: '#3a6ad0', stroke: '#1a3a7a', 'stroke-width': 2 }), sv('path', { d: 'M-80 -2H80', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '3 2' }), sv('circle', { cx: 80, cy: -2, r: 5, fill: '#ffc52e' }));
  g.append(deckel); s.append(g);
  return () => { deckel.style.transform = 'translateY(-46px) rotate(-8deg)'; D.forEach((d, i) => ctx.later(() => { d.setAttribute('opacity', 1); d.style.transition = 'transform .5s'; d.setAttribute('transform', `translate(${-50 + i * 50} -18) scale(0.75)`); }, 500 + i * 250)); if (cb) ctx.later(cb, 1400); };
}

const ALLCOURSE = [
  {
    block: 1, title: 'Schulsachen', sub: 'A1 2',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Was ist das?',
        how: 'Öffne das Mäppchen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein blaues Federmäppchen mit Reißverschluss; es öffnet sich, heraus kommen ein Radiergummi, eine Schere und ein Lineal');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#8a6a48' })); for (let i = 0; i < 6; i++) s.append(sv('path', { d: `M0 ${20 + i * 28}H420`, stroke: '#7a5a3a', 'stroke-width': 2 }));
          const auf = maeppchen(ctx, s, 210, 110, ['radierer', 'schere', 'lineal']);
          const pf = sv('path', { d: 'M210 30v20M202 42l8 8 8-8', stroke: '#ffc52e', 'stroke-width': 3, fill: 'none', opacity: 0 }); s.append(pf);
          sbtn(ctx, 'Öffnen', b => { b.disabled = true; auf(); ctx.later(() => { pf.setAttribute('opacity', 1); ctx.cap('In der Mitte: Was ist das?'); }, 1600); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das ist eine Schere.', ok: 1 }, { t: 'Das ist ein Lineal.', fb: 'Das Lineal liegt rechts.' }, { t: 'Das ist ein Radiergummi.', fb: 'Der Radiergummi liegt links.' }],
          ok: '„Was ist das?“ – „Das ist eine Schere.“' })
      },
      { id: 'a1', pts: 2,
        q: 'Jedes Nomen hat einen Artikel: der, die oder das. Welcher Artikel passt?',
        how: 'Tippe auf die Karten und hör genau zu.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Sechs Bildkarten: Stift, Radiergummi, Schere, Uhr, Heft, Lineal; beim Antippen hört man das Wort mit Artikel, der Rahmen leuchtet in der Farbe des Artikels');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          const L = [['stift', 'Stift', 'der'], ['radierer', 'Radiergummi', 'der'], ['schere', 'Schere', 'die'], ['uhr', 'Uhr', 'die'], ['heft', 'Heft', 'das'], ['lineal', 'Lineal', 'das']];
          const K = bildKarten(ctx, s, L.map(([a, w, r]) => [a, w, `${r} ${w}`]), { y: 74, b: 62, on: i => { K[i].firstChild.setAttribute('stroke', ART[L[i][2]]); K[i].firstChild.setAttribute('stroke-width', 3); } });
          [['der', 60], ['die', 210], ['das', 360]].forEach(([a, x]) => { const t = tx(s, x, 144, a, ''); t.setAttribute('style', `font:700 13px var(--f-display);fill:${ART[a]}`); });
          return s;
        },
        ui: Task.classify({ cats: [AH('der'), AH('die'), AH('das')],
          items: [{ t: 'Stift', a: 0 }, { t: 'Radiergummi', a: 0 }, { t: 'Schere', a: 1 }, { t: 'Tafel', a: 1 }, { t: 'Heft', a: 2 }, { t: 'Lineal', a: 2 }],
          ok: 'Lerne jedes Nomen mit seinem Artikel: der Stift, die Schere, das Heft. Farben helfen: der blau, die rot, das grün.' })
      },
      { id: 'a2e', pts: 1, ein: 1,
        q: 'der Stift → ein Stift. Und die Tafel?',
        how: 'Tippe auf die Tafel.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Eine Tafel und ein Stift; beim Antippen steht der unbestimmte Artikel daneben');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#d8ccb4' }));
          tafel(s, 190, 20, 190, 90); ding(s, 'stift', 90, 70, 1.2);
          const t1 = tx(s, 90, 128, 'ein Stift', ''); t1.setAttribute('style', 'font:700 16px var(--f-body);fill:#2d3a8a');
          const t2 = tx(s, 285, 72, '? Tafel', ''); t2.setAttribute('style', 'font:700 22px var(--f-body);fill:#eef2fb');
          ctx.reveal = () => { t2.textContent = 'eine Tafel'; };
          hoer(ctx, 'Hör zu', ['der Stift, ein Stift.', 'die Tafel, eine Tafel.'], 0.85);
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'eine Tafel', ok: 1 }, { t: 'ein Tafel', fb: 'Tafel ist feminin (die). Dann heißt es eine.' }, { t: 'einer Tafel', fb: 'Hier passt eine.' }],
          ok: 'der → ein · die → eine · das → ein.' })
      },
      { id: 'a2', pts: 2,
        q: 'Ergänze: ein oder eine?',
        how: 'Pack den Rucksack und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein offener Rucksack; ein Heft, ein Stift und eine Schere fliegen nacheinander hinein');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          rucksack(s, 300, 150, 2.1, '#5aa2ff');
          const D = [['heft', 'ein Heft', 80], ['stift', 'ein Stift', 150], ['schere', 'eine Schere', 80]].map(([a, w, x], i) => [ding(s, a, x, 50 + i * 36, 0.6), w, x, 50 + i * 36]);
          sbtn(ctx, 'Einpacken', b => { b.disabled = true; D.forEach(([g, w, x, y], i) => ctx.later(() => { sag(w, 0.85); play(ctx, 0.9, k => { const xx = lerp(x, 300, k), yy = lerp(y, 70, k) - 60 * Math.sin(Math.PI * k); g.setAttribute('transform', `translate(${xx.toFixed(1)} ${yy.toFixed(1)}) rotate(${(k * 360).toFixed(0)}) scale(${(0.6 - 0.3 * k).toFixed(2)})`); }, () => g.setAttribute('opacity', 0)); }, i * 1300)); });
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: 'Das ist [[0]] Heft.<br>Das ist [[1]] Uhr.<br>Das ist [[2]] Radiergummi.',
          chips: [C('a', 'ein'), C('b', 'eine')], want: ['a', 'b', 'a'],
          ok: 'das Heft → ein Heft · die Uhr → eine Uhr · der Radiergummi → ein Radiergummi.' })
      }
    ]
  },
  {
    block: 1, title: 'Viele Sachen: der Plural', sub: 'A1 2',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Ein Stift, zwei …?',
        how: 'Leg Stifte dazu und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Tisch; mit jedem Tippen kommt ein Stift dazu, die Zahl steht daneben');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#8a6a48' }));
          const Z = tx(s, 360, 84, '1', 'y'); Z.setAttribute('style', 'font:700 40px var(--f-display)');
          const S = []; let n = 0; const neu = () => { if (n >= 5) return; const g = ding(s, 'stift', 60 + n * 52, 76, 0.9, n * 8 - 16); S.push(g); n++; Z.textContent = n; };
          neu(); const W = ['', 'ein Stift', 'zwei Stifte', 'drei Stifte', 'vier Stifte', 'fünf Stifte'];
          ctx.reveal = () => { while (n < 2) neu(); };
          sbtn(ctx, 'Noch ein Stift', () => { neu(); if (!sag(W[n], 0.85)) ctx.cap(W[n]); });
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'zwei Stifte', ok: 1 }, { t: 'zwei Stift', fb: 'Bei mehreren Dingen ändert sich das Wort: Plural.' }, { t: 'zwei Stiften', fb: 'Hier heißt es Stifte, ohne n.' }],
          ok: 'der Stift → die Stifte. Im Plural heißt der Artikel immer die.' })
      },
      { id: 'b1', pts: 2,
        q: 'Ein Ding, viele Dinge: Welcher Plural gehört dazu?',
        how: 'Tippe auf die Karten: Sie verdoppeln sich.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Fünf Bildkarten; beim Antippen erscheint das Ding zweimal und man hört den Plural');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          const L = [['buch', 'Buch', 'die Bücher'], ['heft', 'Heft', 'die Hefte'], ['schere', 'Schere', 'die Scheren'], ['lineal', 'Lineal', 'die Lineale'], ['radierer', 'Radiergummi', 'die Radiergummis']];
          const K = bildKarten(ctx, s, L, { y: 74, b: 72, on: i => { if (K[i].dop) return; K[i].dop = 1; const x = 50 + i * 80; ding(K[i], L[i][0], x + 12, 62, 72 / 84 * 0.8); } });
          return s;
        },
        ui: Task.match({
          pairs: [['das Buch', 'die Bücher'], ['das Heft', 'die Hefte'], ['die Schere', 'die Scheren'], ['das Lineal', 'die Lineale'], ['der Radiergummi', 'die Radiergummis']],
          ok: 'Den Plural lernt man mit: das Buch, die Bücher. Oft kommt -e, -n, -er oder -s dazu, manchmal auch ein Umlaut.' })
      },
      { id: 'b2', pts: 2,
        q: 'Hör zu: Was hat Sami im Rucksack? Ergänze.',
        how: 'Tippe auf „Hör zu“.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein geöffneter Rucksack; zwei Bücher und drei Stifte schauen heraus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          rucksack(s, 210, 146, 2, '#ffc52e'); [0, 1].forEach(i => ding(s, 'buch', 170 + i * 26, 46, 0.6, -10 + i * 14)); [0, 1, 2].forEach(i => ding(s, 'stift', 236 + i * 14, 40, 0.55, 20 + i * 8));
          hoer(ctx, 'Hör zu', 'Ich habe zwei Bücher und drei Stifte.'); mitlesen(ctx, '„Ich habe zwei Bücher und drei Stifte.“');
          return s;
        },
        ui: SL({ sym: false,
          html: 'Ich habe zwei [[0]] und drei [[1]].',
          chips: [C('a', 'Bücher'), C('b', 'Stifte'), C('c', 'Buch'), C('d', 'Stift'), C('e', 'Büchern')], want: ['a', 'b'],
          ok: 'zwei Bücher, drei Stifte: Nach Zahlen ab zwei steht der Plural.' })
      }
    ]
  },
  {
    block: 1, title: 'Räume und Fächer', sub: 'A1 2',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Wo habt ihr Sport?',
        how: 'Tippe auf die Räume im Plan.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Plan einer Schule von oben: Klassenzimmer, Mensa, Bibliothek, Turnhalle, Sekretariat; ein Ball hüpft in der Turnhalle');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#3f6a3c' }));
          const R = [['Klassenzimmer', 20, 20, 120, 70, '#5aa2ff'], ['Mensa', 150, 20, 110, 70, '#ff8a4c'], ['Bibliothek', 270, 20, 130, 70, '#a58bff'], ['Sekretariat', 20, 100, 120, 70, '#5fd17a'], ['Turnhalle', 150, 100, 250, 70, '#ff6f9f']];
          R.forEach(([n, x, y, w, h, c]) => { const g = sv('g', {}); g.append(sv('rect', { x, y, width: w, height: h, rx: 4, fill: '#d8ccb4', stroke: '#6a5a44', 'stroke-width': 3 }), sv('rect', { x: x + 4, y: y + 4, width: w - 8, height: 6, fill: c })); const t = tx(g, x + w / 2, y + h - 12, n, 'ink sm'); t.setAttribute('style', 'font:700 13px var(--f-body)'); s.append(g); tap(g, () => { if (!sag(n === 'Turnhalle' ? 'die Turnhalle' : n === 'Mensa' ? 'die Mensa' : n === 'Bibliothek' ? 'die Bibliothek' : 'das ' + n, 0.85)) ctx.cap(n); }, n); });
          ding(s, 'tisch', 80, 42, 0.4); ding(s, 'buch', 335, 42, 0.4); ding(s, 'apfel', 205, 42, 0.35); ding(s, 'brief', 80, 124, 0.4);
          const ball = ding(s, 'ball', 0, 0, 0.32);
          loop(ctx, t => ball.setAttribute('transform', `translate(${(275 + 100 * Math.sin(t * 0.9)).toFixed(1)} ${(160 - Math.abs(Math.sin(t * 4)) * 22).toFixed(1)}) scale(0.32)`));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'in der Turnhalle', ok: 1 }, { t: 'in der Bibliothek', fb: 'In der Bibliothek liest man.' }, { t: 'in der Mensa', fb: 'In der Mensa isst man.' }],
          ok: 'Sport habt ihr in der Turnhalle.' })
      },
      { id: 'c1', pts: 2,
        q: 'Was macht man wo?',
        how: 'Tippe noch einmal auf die Räume.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Türschilder an einem Schulflur: Mensa, Bibliothek, Turnhalle, Sekretariat; dahinter leuchtet ein passendes Bild auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#d8ccb4' }), sv('rect', { x: 0, y: 124, width: 420, height: 26, fill: '#8a7a64' }));
          [['Mensa', 'apfel', 'In der Mensa isst man zu Mittag.'], ['Bibliothek', 'buch', 'In der Bibliothek leiht man Bücher aus.'], ['Turnhalle', 'ball', 'In der Turnhalle macht man Sport.'], ['Sekretariat', 'brief', 'Im Sekretariat gibt man Formulare ab.']].forEach(([n, a, satz], i) => {
            const x = 18 + i * 102, g = sv('g', {}); g.append(sv('rect', { x, y: 30, width: 84, height: 94, fill: '#9a6a3a', stroke: '#5a3a18', 'stroke-width': 2 }), sv('rect', { x: x - 2, y: 10, width: 88, height: 18, rx: 3, fill: '#eef2fb' }));
            const t = tx(g, x + 42, 23, n, 'ink sm'); t.setAttribute('style', 'font:700 11.5px var(--f-body)'); const d = ding(g, a, x + 42, 76, 0.6); d.setAttribute('opacity', 0.25); s.append(g);
            tap(g, () => { d.setAttribute('opacity', 1); if (!sag(satz)) ctx.cap(satz); else ctx.cap(satz); }, n);
          });
          return s;
        },
        ui: Task.match({
          pairs: [['das Klassenzimmer', 'Unterricht haben'], ['die Mensa', 'zu Mittag essen'], ['die Bibliothek', 'Bücher ausleihen'], ['die Turnhalle', 'Sport machen'], ['das Sekretariat', 'Formulare abgeben']],
          ok: 'Mit diesen fünf Wörtern findest du dich in jeder Schule zurecht.' })
      },
      { id: 'c2', pts: 2,
        q: 'Lies den Stundenplan. Was ist richtig, was ist falsch?',
        how: 'Tippe auf ein Fach: Du hörst den Satz.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Stundenplan von Montag bis Freitag mit vier Stunden am Tag; jedes Fach hat eine eigene Farbe');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#121a36' }));
          const TAG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'], K = ['Mo', 'Di', 'Mi', 'Do', 'Fr'], ORD = ['ersten', 'zweiten', 'dritten', 'vierten'];
          const P = [['Mathe', 'Deutsch', 'Englisch', 'Sport'], ['Deutsch', 'Biologie', 'Mathe', 'Musik'], ['Englisch', 'Geographie', 'Deutsch', 'Kunst'], ['Sport', 'Sport', 'Mathe', 'Englisch'], ['Religion', 'Deutsch', 'Mathe', 'Geschichte']];
          const F = { Mathe: '#5aa2ff', Deutsch: '#ff8a4c', Englisch: '#a58bff', Sport: '#ff6f9f', Biologie: '#5fd17a', Musik: '#ffc52e', Geographie: '#3cc8a0', Kunst: '#e87ad8', Religion: '#9aa7c7', Geschichte: '#c8a060' };
          K.forEach((k, c) => { const t = tx(s, 70 + c * 76, 20, k, 'y sm'); t.setAttribute('style', 'font:700 14px var(--f-display);fill:#ffc52e'); });
          for (let r = 0; r < 4; r++) { tx(s, 18, 50 + r * 38, `${r + 1}.`, 'dim sm'); for (let c = 0; c < 5; c++) { const f = P[c][r], g = sv('g', {}); g.append(sv('rect', { x: 36 + c * 76, y: 30 + r * 38, width: 70, height: 32, rx: 5, fill: F[f], 'fill-opacity': 0.3, stroke: F[f], 'stroke-width': 1.5 })); const t = tx(g, 71 + c * 76, 51 + r * 38, f, 'sm'); t.setAttribute('style', 'font:700 12px var(--f-body)'); s.append(g); tap(g, () => sag(`Am ${TAG[c]} haben wir in der ${ORD[r]} Stunde ${f}.`), `${TAG[c]} ${r + 1}. Stunde`); } }
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Am Montag hast du in der ersten Stunde Mathe.', a: 0 }, { t: 'Am Dienstag hast du in der vierten Stunde Musik.', a: 0 }, { t: 'Am Mittwoch hast du Sport.', a: 1, fb: 'Am Mittwoch gibt es keinen Sport, aber Kunst.' }, { t: 'Am Donnerstag hast du zwei Stunden Sport.', a: 0 }, { t: 'Am Freitag hast du kein Deutsch.', a: 1, fb: 'Am Freitag hast du in der zweiten Stunde Deutsch.' }],
          ok: 'Am Montag, am Dienstag …: Vor Wochentagen steht am.' })
      }
    ]
  },
  {
    block: 1, title: 'Wie spät ist es?', sub: 'A1 2',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Hör zu: Wie spät ist es?',
        how: 'Tippe auf „Hör zu“. Mit dem Regler kannst du die Uhr stellen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine große Wanduhr mit Stunden- und Minutenzeiger');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#d8ccb4' }));
          const u = zeigerUhr(s, 210, 85, 70); u.set(7, 0);
          slider(ctx, { label: 'Stunde', min: 7, max: 14, step: 1, value: 7, fmt: v => `${v} Uhr`, on: v => u.set(v, 0) });
          hoer(ctx, 'Hör zu', 'Es ist zehn Uhr.'); mitlesen(ctx, '„Es ist zehn Uhr.“');
          return s;
        },
        ui: Task.num({ sym: 'Uhrzeit', post: 'Uhr', v: 10, tol: 0, nopm: true, diag: v => v === 12 ? 'zwölf ist 12. Hör noch einmal: zehn.' : null,
          ok: '„Es ist zehn Uhr.“ Bei vollen Stunden sagt man nur die Zahl und „Uhr“.' })
      },
      { id: 'd1', pts: 2,
        q: 'Achtung: „halb neun“ heißt 8:30 Uhr. Wie viel Uhr ist dann „halb elf“?',
        how: 'Lass die Stunde von 8 bis 9 Uhr laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Uhr: Der Minutenzeiger läuft von 8 bis 9 Uhr, dabei füllt sich ein Kreis; nach der Hälfte erscheint halb neun');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#121a36' }));
          const u = zeigerUhr(s, 140, 92, 72); u.set(8, 0);
          const pie = sv('path', { fill: '#ffc52e', opacity: 0.3 }); s.append(pie);
          const lab = tx(s, 320, 80, '8:00 Uhr', 'y'); lab.setAttribute('style', 'font:700 24px var(--f-display)'); const lab2 = tx(s, 320, 112, '', 'b'); lab2.setAttribute('style', 'font:700 20px var(--f-body)');
          const set = k => { const m = Math.round(k * 60), a = k * 2 * Math.PI; pie.setAttribute('d', k > 0 ? `M140 92L140 20A72 72 0 ${k > 0.5 ? 1 : 0} 1 ${(140 + 72 * Math.sin(a)).toFixed(1)} ${(92 - 72 * Math.cos(a)).toFixed(1)}Z` : ''); u.set(8, m); lab.textContent = m === 60 ? '9:00 Uhr' : `8:${String(m).padStart(2, '0')} Uhr`; lab2.textContent = m >= 30 && m < 31 ? 'halb neun' : m === 60 ? 'neun Uhr' : ''; };
          sbtn(ctx, 'Laufen lassen', b => { b.disabled = true; play(ctx, 5, k => set(k < 0.4 ? k / 0.8 : k < 0.6 ? 0.5 : 0.5 + (k - 0.6) / 0.8), () => { set(1); b.disabled = false; ctx.cap('Um 8:30 Uhr ist die halbe Stunde bis neun Uhr vorbei: halb neun.'); }); ctx.later(() => sag('halb neun', 0.8), 2400); });
          return s;
        },
        ui: Task.mc({ keep: 1, opts: [{ t: '10:30 Uhr', ok: 1 }, { t: '11:30 Uhr', fb: 'Halb elf heißt: die Hälfte der Stunde bis elf. Das ist vor elf.' }, { t: '11:00 Uhr', fb: 'Das wäre elf Uhr.' }],
          ok: 'halb elf = 10:30 Uhr. Im Deutschen zählt „halb“ zur nächsten Stunde hin.' })
      },
      { id: 'd2', pts: 2,
        q: 'Welche Uhrzeit gehört zu welcher Ansage?',
        how: 'Stell die Uhr und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Uhr, die sich in Schritten von einer halben Stunde stellen lässt; die Uhrzeit wird angesagt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          const u = zeigerUhr(s, 140, 86, 70); const Z = ['eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
          const lab = tx(s, 320, 94, '', 'y'); lab.setAttribute('style', 'font:700 26px var(--f-display)');
          const ansage = v => { const h = Math.floor(v / 2), m = v % 2 ? 30 : 0; return m ? `Es ist halb ${Z[(h % 12)]}.` : `Es ist ${Z[(h + 11) % 12]} Uhr.`; };
          let cur = 14; const set = v => { cur = v; const h = Math.floor(v / 2), m = v % 2 ? 30 : 0; u.set(h, m); lab.textContent = `${h}:${m ? '30' : '00'}`; };
          slider(ctx, { label: 'Uhrzeit', min: 12, max: 26, step: 1, value: 14, fmt: v => `${Math.floor(v / 2)}:${v % 2 ? '30' : '00'}`, on: set }); set(14);
          hoer(ctx, 'Ansage', () => ansage(cur), 0.85);
          return s;
        },
        ui: Task.match({
          pairs: [['7:30 Uhr', 'halb acht'], ['6:30 Uhr', 'halb sieben'], ['12:30 Uhr', 'halb eins'], ['11:00 Uhr', 'elf Uhr']],
          ok: '7:30 Uhr: halb acht. Die halbe Stunde gehört schon zur nächsten vollen Stunde.' })
      },
      { id: 'd3', pts: 2,
        q: 'Die erste Stunde beginnt um 8:00 Uhr. Eine Schulstunde dauert 45 Minuten. Wann klingelt es?',
        how: 'Lass die Stunde ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Uhr und eine Schulglocke; der Minutenzeiger läuft 45 Minuten, ein Balken zeigt die vergangene Zeit');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          fachMarke(s, 6, 6, 'Mathematik 5 · Zeitspannen');
          const u = zeigerUhr(s, 110, 88, 60); u.set(8, 0);
          s.append(sv('rect', { x: 200, y: 70, width: 180, height: 18, rx: 9, fill: '#2a3560' })); const bal = sv('rect', { x: 200, y: 70, width: 0, height: 18, rx: 9, fill: '#5aa2ff' }); s.append(bal);
          const m = tx(s, 290, 116, '0 Minuten', 'b'); const gl = sv('g', { transform: 'translate(360 40)' }); gl.append(sv('path', { d: 'M-14 8C-14 -10 14 -10 14 8L18 14H-18Z', fill: '#ffc52e' }), sv('circle', { cy: 17, r: 3, fill: '#ffc52e' })); s.append(gl);
          const zeit = qbox(ctx, s, 200, 2, 120, 'es klingelt um', '?', '8:45 Uhr');
          sbtn(ctx, 'Unterricht beginnt', b => { b.disabled = true; play(ctx, 4, k => { const mm = Math.round(45 * k); u.set(8, mm); bal.setAttribute('width', (180 * k).toFixed(1)); m.textContent = `${mm} Minuten`; }, () => { let n = 0; loop(ctx, t => gl.setAttribute('transform', `translate(360 40) rotate(${(n < 1 ? 20 * Math.sin(t * 20) : 0).toFixed(1)})`)); ctx.later(() => { n = 1; }, 1500); }); });
          return s;
        },
        done: REV,
        ui: Task.mc({ keep: 1, opts: [{ t: '8:30 Uhr', fb: 'Das sind erst 30 Minuten.' }, { t: '8:45 Uhr', ok: 1 }, { t: '9:00 Uhr', fb: 'Das wären 60 Minuten.' }],
          ok: '8:00 Uhr + 45 Minuten = 8:45 Uhr. Viele Schulen haben danach fünf Minuten Pause.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
