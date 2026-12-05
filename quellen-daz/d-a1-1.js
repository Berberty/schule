BLOCKS = ['Hallo! Wer bist du?', 'Meine Schule', 'Familie und Freunde', 'Essen und Einkaufen', 'Mein Tag', 'In der Stadt', 'Körper und Gesundheit'];

/* ---------- Startbild: Ein Ort im Chiemgau am Morgen; Grüße in vielen Sprachen steigen auf und werden zu „Hallo!“ ---------- */
function HERO(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Ein Ort in Bayern am Morgen: Berge, eine Kirche mit Zwiebelturm, Häuser und eine Schule; aus der Schule steigen Grüße in vielen Sprachen auf und werden zu Hallo');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: linDef(s, gid('h'), '#16306a', '#e8a46a') }));
  s.append(sv('circle', { cx: 470, cy: 120, r: 90, fill: glowDef(s, '#ffd27a', gid('s')) }), sv('circle', { cx: 470, cy: 120, r: 20, fill: '#ffe2a8' }));
  const b = sv('g', { transform: 'translate(0 40) scale(1.43 1)' }); s.append(b); berge(b, 170, '#3a4a78');
  s.append(sv('path', { d: 'M0 236C100 220 200 230 300 222C400 214 500 228 600 220V300H0Z', fill: '#4f7a44' }), sv('path', { d: 'M0 262C150 250 300 270 450 256C520 250 570 256 600 254V300H0Z', fill: '#5f8a50' }));
  kirche(s, 120, 240, 0.95); haus(s, 210, 246, 0.9); haus(s, 520, 246, 0.85, { dach: '#7a4a2a' }); schulhaus(s, 360, 250, 1);
  const G = [['Привіт', 'Hallo'], ['Merhaba', 'Hallo'], ['مرحبا', 'Hallo'], ['Cześć', 'Hallo'], ['Salut', 'Willkommen'], ['سلام', 'Hallo'], ['Ciao', 'Willkommen']];
  const F = G.map(([a, d], i) => { const t = tx(s, 0, 0, a, 'y'); t.setAttribute('style', 'font:700 18px var(--f-body)'); return [t, a, d, 250 + (i % 4) * 70, i * 0.9]; });
  host.append(el('div', { class: 'sc-cap', text: 'Willkommen! Hier lernst du Deutsch.' }));
  loop(ctx, t => F.forEach(([e, a, d, x, p]) => { const q = ((t * 0.1 + p * 0.14) % 1); e.setAttribute('x', (x + 14 * Math.sin(t * 0.8 + p)).toFixed(1)); e.setAttribute('y', (200 - q * 180).toFixed(1)); e.textContent = q > 0.55 ? d : a; e.setAttribute('class', 't ' + (q > 0.55 ? 'b' : 'y')); e.setAttribute('opacity', (Math.sin(Math.PI * q) * 0.95).toFixed(2)); }));
}
const ROAD_ALL = [];

/* Himmel über einem Haus: Tageszeit 0 … 24 */
function tagHimmel(ctx, s, w, h) {
  const bg = sv('rect', { x: 0, y: 0, width: w, height: h, fill: '#2d5a9a' }); s.append(bg);
  const st = sky(ctx, s, 26, 0, 0, w, h * 0.5, 5);
  const halo = sv('circle', { r: 36, fill: glowDef(s, '#ffd75e', gid('g')) }), sonne = sv('circle', { r: 15, fill: '#ffd75e' }), mond = sv('path', { d: 'M0 -13a13 13 0 1 0 10 21a10 10 0 1 1 -10 -21Z', fill: '#eef2c8' }); s.append(halo, sonne, mond);
  s.append(sv('path', { d: `M0 ${h - 34}Q${w / 2} ${h - 54} ${w} ${h - 34}V${h}H0Z`, fill: '#3f6a3c' }));
  const set = std => { const tag = std >= 6 && std <= 20, a = Math.PI * (std - 6) / 14, cx = w / 2 - (w / 2 - 30) * Math.cos(a), cy = h - 40 - (h - 80) * Math.sin(a);
    [sonne, halo].forEach(e => { e.setAttribute('cx', cx.toFixed(1)); e.setAttribute('cy', cy.toFixed(1)); e.setAttribute('opacity', tag ? 1 : 0); });
    mond.setAttribute('transform', `translate(${w - 60} 40)`); mond.setAttribute('opacity', tag ? 0 : 1);
    bg.setAttribute('fill', std < 6 || std > 21 ? '#0c1534' : std < 8 ? '#5a6a9a' : std > 18 ? '#6a4a7a' : '#4a86c8'); st.forEach(([c]) => c.style.visibility = tag ? 'hidden' : 'visible'); };
  return set;
}

const ALLCOURSE = [
  /* ================= DaZ A1 · Kapitel 1: Hallo! Wer bist du? ================= */
  {
    block: 0, title: 'Hallo und Tschüs', sub: 'A1 1',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Es ist 7 Uhr am Morgen. Du kommst in die Küche. Was sagst du?',
        how: 'Lass die Sonne aufgehen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Haus am frühen Morgen; die Sonne geht auf, im Küchenfenster geht das Licht an, eine Sprechblase erscheint');
          const set = tagHimmel(ctx, s, 420, 190); set(5);
          const h = haus(s, 150, 160, 1.6); const uhr = tx(s, 330, 40, '5:00', 'y'); uhr.setAttribute('style', 'font:700 22px var(--f-display)');
          const bl = blase(s, 196, 58, 140, 40, { text: '?', zipfel: 20 });
          ctx.reveal = () => bl.set('Guten Morgen!');
          sbtn(ctx, 'Sonne aufgehen lassen', b => { b.disabled = true; play(ctx, 3, k => { const std = 5 + 2 * ease(k); set(std); uhr.textContent = `${Math.floor(std)}:${String(Math.round((std % 1) * 60) % 60).padStart(2, '0')}`; if (k > 0.6) h.fenster.forEach(f => f.setAttribute('fill', '#ffe08a')); }, () => { uhr.textContent = '7:00'; ctx.cap('Sieben Uhr. Alle frühstücken.'); }); });
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Guten Morgen!', ok: 1 }, { t: 'Gute Nacht!', fb: '„Gute Nacht!“ sagst du, wenn du schlafen gehst.' }, { t: 'Guten Abend!', fb: '„Guten Abend!“ sagst du am Abend.' }],
          ok: '„Guten Morgen!“ sagt man am Morgen, etwa bis 10 Uhr.' })
      },
      { id: 'a1', pts: 2,
        q: 'Welcher Gruß passt zu welcher Uhrzeit?',
        how: 'Stell die Uhrzeit ein und tippe auf die Sprechblase: Hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Haus im Lauf des Tages: Sonne und Mond ziehen über den Himmel; die Sprechblase spricht den passenden Gruß');
          const set = tagHimmel(ctx, s, 420, 190); const h = haus(s, 120, 160, 1.5);
          const bl = blase(s, 190, 50, 150, 40, { text: '', zipfel: 20 }); lsZeichen(bl, 75, 20, 1, '#2d5fb4');
          const GR = std => std < 10 ? 'Guten Morgen!' : std < 18 ? 'Guten Tag!' : std < 22 ? 'Guten Abend!' : 'Gute Nacht!';
          let cur = 8; tap(bl, () => { if (!sag(GR(cur))) ctx.cap(GR(cur)); }, 'Gruß anhören');
          slider(ctx, { label: 'Uhrzeit', min: 7, max: 23, step: 1, value: 8, fmt: v => `${v}:00 Uhr`, on: v => { cur = v; set(v); h.fenster.forEach(f => f.setAttribute('fill', v > 17 ? '#ffe08a' : '#3a4a78')); } }); set(8);
          return s;
        },
        ui: Task.match({
          pairs: [['7:30 Uhr', 'Guten Morgen!'], ['13:00 Uhr', 'Guten Tag!'], ['19:00 Uhr', 'Guten Abend!'], ['22:30 Uhr: Ich gehe ins Bett.', 'Gute Nacht!']],
          ok: '„Guten Tag!“ passt den ganzen Tag. „Gute Nacht!“ sagst du nur, wenn du schlafen gehst.' })
      },
      { id: 'a2e', pts: 1, ein: 1,
        q: 'Du warst im Sekretariat. Jetzt gehst du. Was sagst du zu der Sekretärin?',
        how: 'Mach die Tür zu und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Schulflur mit einer Tür, auf dem Schild steht Sekretariat; die Tür geht langsam zu');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#d8ccb4' }), sv('rect', { x: 0, y: 150, width: 420, height: 40, fill: '#8a7a64' }));
          for (let i = 0; i < 9; i++) s.append(sv('path', { d: `M${i * 50} 150V190`, stroke: '#7a6a54', 'stroke-width': 1 }));
          s.append(sv('rect', { x: 150, y: 24, width: 96, height: 128, fill: '#2a2218' }));
          const t = sv('g', { style: 'transform-box:fill-box;transform-origin:left center;transition:transform 1.2s', transform: '' }); t.append(sv('rect', { x: 150, y: 24, width: 96, height: 128, fill: '#9a6a3a', stroke: '#5a3a18', 'stroke-width': 2 }), sv('rect', { x: 160, y: 34, width: 76, height: 50, fill: '#bcd8f0', opacity: 0.6 }), sv('circle', { cx: 234, cy: 94, r: 4, fill: '#ffc52e' })); s.append(t); t.style.transform = 'scaleX(.35)';
          s.append(sv('rect', { x: 254, y: 40, width: 108, height: 26, rx: 4, fill: '#eef2fb', stroke: '#3a4a80' })); const sch = tx(s, 308, 58, 'Sekretariat', 'ink sm'); sch.setAttribute('style', 'font:700 13px var(--f-body)');
          const bl = blase(s, 22, 40, 120, 40, { text: '?', zipfel: 100 });
          ctx.reveal = () => bl.set('Auf Wiedersehen!');
          sbtn(ctx, 'Tür zumachen', b => { b.disabled = true; t.style.transform = 'scaleX(1)'; });
          hoer(ctx, 'Hör zu', 'Auf Wiedersehen!');
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Auf Wiedersehen!', ok: 1 }, { t: 'Ciao!', fb: '„Ciao!“ sagst du zu Freunden.' }, { t: 'Guten Appetit!', fb: 'Das sagst du vor dem Essen.' }],
          ok: 'Zu Erwachsenen sagst du „Auf Wiedersehen!“. Zu Freunden sagst du „Tschüs!“ oder „Ciao!“.' })
      },
      { id: 'a2', pts: 2,
        q: 'Mit wem sprichst du mit „du“, mit wem mit „Sie“?',
        how: 'Tippe auf die beiden Türen und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Zwei Türen: links das Klassenzimmer mit einem Rucksack davor, davor steht Ali; rechts das Lehrerzimmer mit einer Aktentasche. Tippt man auf die Klassentür, hebt Ali grüßend die Hand');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#d8ccb4' }), sv('rect', { x: 0, y: 156, width: 420, height: 34, fill: '#8a7a64' }));
          const T = [[40, 'Klasse 6b', '#5aa2ff', 'Hallo, Ali! Wie geht’s dir?', 'du'], [240, 'Lehrerzimmer', '#a58bff', 'Guten Tag, Frau Berger! Wie geht es Ihnen?', 'Sie']];
          const ali = sv('g', {});
          T.forEach(([x, n, c, satz, wer], i) => {
            const g = sv('g', {}); g.append(sv('rect', { x, y: 30, width: 90, height: 126, fill: '#9a6a3a', stroke: '#5a3a18', 'stroke-width': 2 }), sv('rect', { x: x + 8, y: 40, width: 74, height: 44, fill: '#bcd8f0', opacity: 0.55 }), sv('circle', { cx: x + 80, cy: 98, r: 4, fill: '#ffc52e' }), sv('rect', { x: x - 4, y: 10, width: 98, height: 18, rx: 3, fill: '#eef2fb' }));
            const tn = tx(g, x + 45, 23, n, 'ink sm'); tn.setAttribute('style', 'font:700 12px var(--f-body)');
            if (!i) rucksack(g, x + 120, 156, 0.6, c); else { g.append(sv('rect', { x: x + 102, y: 128, width: 42, height: 28, rx: 3, fill: '#6b4422' }), sv('path', { d: `M${x + 114} 128v-6h18v6`, stroke: '#6b4422', 'stroke-width': 3, fill: 'none' })); }
            const wt = tx(g, x + 45 + (i ? 55 : 60), 182, wer, 'y'); wt.setAttribute('opacity', 0); wt.setAttribute('style', 'font:700 16px var(--f-display)');
            s.append(g); tap(g, () => { if (!i && !ali.hoch) { ali.hoch = 1; play(ctx, 0.7, k => ali.m.p.pose(ease(k))); } wt.setAttribute('opacity', 1); if (!sag(satz)) ctx.cap(satz); else ctx.cap(i ? 'Mit Erwachsenen in der Schule: Sie.' : 'Mit Freunden: du.'); }, n);
          });
          ali.m = mensch(s, 194, 178, 1.75, 3, { armL: 'locker', tilt: 3 }); 
          return s;
        },
        ui: Task.classify({ cats: ['<b>du</b> · Hallo!', '<b>Sie</b> · Guten Tag!'],
          items: [{ t: 'deine Freundin Lea', a: 0 }, { t: 'Herr Huber, der Direktor', a: 1 }, { t: 'dein Bruder', a: 0 }, { t: 'die Ärztin', a: 1 }, { t: 'ein Junge aus deiner Klasse', a: 0 }, { t: 'die Frau im Sekretariat', a: 1 }],
          ok: 'Freunde, Familie und Kinder: du. Erwachsene, die du nicht gut kennst: Sie. Die Anrede „Sie“ schreibt man groß.' })
      },
      { id: 'a3', pts: 2,
        q: 'Ergänze das Gespräch.',
        how: 'Stell ein, wie es dir geht, und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Gesicht als Zeichen, das je nach Stimmung lacht oder traurig schaut; bei „schlecht“ zieht eine Regenwolke auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          const W = ['schlecht', 'nicht so gut', 'es geht', 'gut', 'sehr gut'], S2 = ['Mir geht es schlecht.', 'Mir geht es nicht so gut.', 'Es geht.', 'Mir geht es gut.', 'Mir geht es sehr gut!'];
          const sm = smiley(s, 130, 92, 46), wolke = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); [[0, 0, 22], [18, -6, 18], [34, 2, 15]].forEach(([x, y, r]) => wolke.append(sv('ellipse', { cx: x + 112, cy: y + 26, rx: r, ry: r * 0.6, fill: '#7a8090' }))); s.append(wolke);
          const tropfen = [0, 1, 2, 3].map(i => { const d = sv('path', { d: 'M0 0l-2 6a2 2 0 0 0 4 0Z', fill: '#5aa2ff' }); wolke.append(d); return d; });
          const stern = [0, 1, 2].map(i => { const p = sv('path', { d: starPath(0, 0, 7, 3), fill: '#ffc52e', opacity: 0 }); s.append(p); return p; });
          const lab = tx(s, 300, 80, '', 'y'); lab.setAttribute('style', 'font:700 22px var(--f-display)'); const sa = tx(s, 300, 112, '', 'b sm');
          let m = 3; loop(ctx, t => { const hop = m === 4 ? Math.abs(Math.sin(t * 5)) * 8 : 0; sm.setAttribute('transform', `translate(130 ${92 - hop})`); stern.forEach((p, i) => { const a = t * 1.5 + i * 2.1; p.setAttribute('transform', `translate(${(130 + 62 * Math.cos(a)).toFixed(1)} ${(92 + 40 * Math.sin(a)).toFixed(1)})`); p.setAttribute('opacity', m === 4 ? 1 : 0); }); tropfen.forEach((d, i) => { const q = (t * 0.9 + i / 4) % 1; d.setAttribute('transform', `translate(${108 + i * 14} ${36 + q * 30})`); }); });
          const set = v => { m = v; sm.set(v - 2); lab.textContent = W[v]; sa.textContent = S2[v]; wolke.setAttribute('opacity', v === 0 ? 1 : 0); };
          slider(ctx, { label: 'Wie geht’s?', min: 0, max: 4, step: 1, value: 3, fmt: v => W[v], on: set }); set(3);
          hoer(ctx, 'Hör zu', () => S2[m]);
          return s;
        },
        ui: SL({ sym: false,
          html: '– Hallo, Mia! Wie [[0]]?<br>– [[1]], danke. Und [[2]]?<br>– Auch gut, danke!',
          chips: [C('a', 'geht’s'), C('b', 'Gut'), C('c', 'dir'), C('d', 'Ihnen'), C('e', 'heißt du'), C('f', 'Tschüs')], want: ['a', 'b', 'c'],
          ok: 'Zu Mia sagst du „Und dir?“. Zu Erwachsenen sagst du „Und Ihnen?“.' })
      }
    ]
  },
  {
    block: 0, title: 'Ich heiße …', sub: 'A1 1',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Die Lehrerin fragt: „Wie heißt du?“ Was antwortest du?',
        how: 'Schreib den Namen auf den Aufkleber.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein roter Namensaufkleber mit HALLO, ich heiße; ein Stift schreibt den Namen Sami');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#121a36' }));
          const n = namensschild(s, 110, 20, 200); const name = tx(n, 100, 104, 'Sami', ''); name.setAttribute('style', 'font:italic 700 34px var(--f-body);fill:#2d3a8a'); name.setAttribute('clip-path', `url(#${gid('c')})`);
          const cid = name.getAttribute('clip-path').slice(5, -1), cp = sv('clipPath', { id: cid }), cr = sv('rect', { x: 40, y: 70, width: 0, height: 50 }); cp.append(cr); s.append(cp);
          const st = sv('g', {}); st.append(sv('path', { d: 'M0 0L26 -44L34 -40L8 4Z', fill: '#ffc52e', stroke: '#8a6a1c' }), sv('path', { d: 'M0 0L-2 8L8 4Z', fill: '#2a1e14' })); s.append(st); st.setAttribute('transform', 'translate(152 128)');
          sbtn(ctx, 'Schreiben', b => { b.disabled = true; play(ctx, 2.2, k => { cr.setAttribute('width', (k * 130).toFixed(1)); st.setAttribute('transform', `translate(${(152 + k * 120).toFixed(1)} ${(128 + 6 * Math.sin(k * 30)).toFixed(1)})`); }, () => { st.setAttribute('opacity', 0); ctx.cap('Der Name steht auf dem Aufkleber.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich heiße Sami.', ok: 1 }, { t: 'Ich bin zwölf.', fb: 'Das ist das Alter: Wie alt bist du?' }, { t: 'Ich komme aus Rosenheim.', fb: 'Das ist der Ort: Woher kommst du?' }],
          ok: '„Wie heißt du?“ – „Ich heiße Sami.“ Du kannst auch sagen: „Ich bin Sami.“ oder „Mein Name ist Sami.“' })
      },
      { id: 'b1', pts: 2,
        q: 'Ich heiße …, du heißt … Ergänze die Verben.',
        how: 'Wähle die Person: Die Endung rastet ein.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Verben als Bausteine: der Stamm komm- und heiß-, rechts rastet die Endung ein, die zur Person passt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#121a36' }));
          const P = [['ich', 'e', '#ff8a4c'], ['du', 'st', '#5aa2ff'], ['er · sie', 't', '#5fd17a']];
          const pers = tx(s, 70, 74, '', 'y'); pers.setAttribute('style', 'font:700 24px var(--f-display)');
          const Z = [['komm', 52], ['heiß', 122]].map(([st, y]) => { const g = sv('g', {}); g.append(sv('rect', { x: 120, y: y - 30, width: 110, height: 44, rx: 8, fill: '#2a3560', stroke: '#6ea0ff', 'stroke-width': 1.6 })); const t = tx(g, 175, y, st, ''); t.setAttribute('style', 'font:700 24px var(--f-body)'); const e = sv('g', { style: 'transition:transform .5s' }), r = sv('rect', { x: 232, y: y - 30, width: 62, height: 44, rx: 8 }), et = tx(e, 263, y, '', 'ink'); et.setAttribute('style', 'font:700 24px var(--f-body)'); e.insertBefore(r, et); g.append(e); s.append(g); return [e, r, et]; });
          const merk = tx(s, 210, 172, '', 'dim sm');
          const set = v => { const [p, end, c] = P[v]; pers.textContent = p; Z.forEach(([e, r, et], i) => { r.setAttribute('fill', c); et.textContent = (i === 1 && v > 0) ? 't' : end; e.style.transform = 'translateX(50px)'; ctx.later(() => { e.style.transform = 'translateX(0)'; }, 200); }); merk.textContent = v === 1 ? 'heiß + st → du heißt (nur ein s-Laut)' : ''; };
          slider(ctx, { label: 'Person', min: 0, max: 2, step: 1, value: 0, fmt: v => P[v][0], on: set }); set(0);
          return s;
        },
        ui: SL({ sym: false,
          html: 'Ich [[0]] Sami. Ich [[1]] aus Rosenheim.<br>Und du? Wie [[2]] du? Woher [[3]] du?',
          chips: [C('a', 'heiße'), C('b', 'komme'), C('c', 'heißt'), C('d', 'kommst'), C('e', 'heißen'), C('f', 'kommt')], want: ['a', 'b', 'c', 'd'],
          ok: 'ich heiß<b>e</b>, ich komm<b>e</b> · du heiß<b>t</b>, du komm<b>st</b>. Nach ß fällt das s der Endung weg.' })
      },
      { id: 'b2e', pts: 1, ein: 1,
        q: 'Mila kommt aus Polen. Was sagt sie?',
        how: 'Tippe auf die Aufkleber am Koffer und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein großer Koffer mit Aufklebern von Flaggen; beim Antippen sagt der Aufkleber, woher jemand kommt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#121a36' }), sv('rect', { x: 0, y: 168, width: 420, height: 22, fill: '#2a3560' }));
          const k = sv('g', {}); k.append(sv('path', { d: 'M180 30v-14h60v14', stroke: '#2a3560', 'stroke-width': 7, fill: 'none' }), sv('rect', { x: 110, y: 30, width: 200, height: 130, rx: 14, fill: '#7a5aa8', stroke: '#3a2a5a', 'stroke-width': 2 }), sv('path', { d: 'M110 60H310M110 130H310', stroke: '#3a2a5a', 'stroke-width': 1.5 }), sv('circle', { cx: 132, cy: 166, r: 6, fill: '#1a1a22' }), sv('circle', { cx: 288, cy: 166, r: 6, fill: '#1a1a22' })); s.append(k);
          const A = [['Polen', 'aus Polen', 150, 82, -8], ['Ukraine', 'aus der Ukraine', 230, 80, 6], ['Italien', 'aus Italien', 270, 112, -4], ['Türkei', 'aus der Türkei', 160, 116, 10], ['Rumänien', 'aus Rumänien', 210, 140, -6]];
          A.forEach(([l, a, x, y, r]) => { const g = flagge(s, l, x, y, 44, 28, r); tap(g, () => { const z = `Ich komme ${a}.`; g.style.filter = 'drop-shadow(0 0 6px #ffc52e)'; ctx.later(() => { g.style.filter = ''; }, 600); if (!sag(z)) ctx.cap(z); else ctx.cap(l); }, l); });
          loop(ctx, t => k.setAttribute('transform', `rotate(${(1.2 * Math.sin(t * 1.4)).toFixed(2)} 210 160)`));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich komme aus Polen.', ok: 1 }, { t: 'Ich heiße Polen.', fb: 'Polen ist ein Land, kein Name.' }, { t: 'Ich komme Polen.', fb: 'Es fehlt ein Wort: aus.' }],
          ok: '„Woher kommst du?“ – „Ich komme aus Polen.“' })
      },
      { id: 'b2', pts: 2,
        q: 'Die meisten Länder haben keinen Artikel. Einige haben „die“. Was sagt man?',
        how: 'Tippe noch einmal auf die Flaggen und hör genau hin.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Sieben Flaggen auf einer Leine; beim Antippen hört man, woher jemand kommt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          const leine = sv('path', { d: 'M10 30Q210 70 410 30', stroke: '#9aa7c7', 'stroke-width': 1.6, fill: 'none' }); s.append(leine);
          const L = [['Bulgarien', 'aus Bulgarien'], ['Schweiz', 'aus der Schweiz'], ['Polen', 'aus Polen'], ['Ukraine', 'aus der Ukraine'], ['Italien', 'aus Italien'], ['Türkei', 'aus der Türkei'], ['Rumänien', 'aus Rumänien']];
          const G = L.map(([l, a], i) => { const x = 40 + i * 57, y = 30 + 40 * (1 - Math.pow((x - 210) / 200, 2)) + 22; const g = flagge(s, l, x, y, l === 'Schweiz' ? 30 : 42, 28); const n = tx(s, x, y + 32, l, 'dim sm'); tap(g, () => { const z = `Ich komme ${a}.`; n.setAttribute('class', 't y sm'); if (!sag(z)) ctx.cap(z); }, l); return [g, x, y, i]; });
          loop(ctx, t => G.forEach(([g, x, y, i]) => g.setAttribute('transform', `translate(${x} ${y}) rotate(${(4 * Math.sin(t * 2 + i)).toFixed(1)})`)));
          return s;
        },
        ui: Task.classify({ cats: ['aus …', 'aus der …'],
          items: [{ t: 'Polen', a: 0 }, { t: 'Italien', a: 0 }, { t: 'Rumänien', a: 0 }, { t: 'Türkei', a: 1 }, { t: 'Ukraine', a: 1 }, { t: 'Schweiz', a: 1 }],
          ok: 'aus Polen, aus Italien, aus Rumänien · aber: die Türkei, die Ukraine, die Schweiz, also aus der Türkei, aus der Ukraine, aus der Schweiz.' })
      },
      { id: 'b3', pts: 2,
        q: 'Ein Märchen der Brüder Grimm: Die Königin muss den Namen eines kleinen Männchens raten. Wie fragt sie richtig?',
        how: 'Lass die Königin raten.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Nachts im Wald brennt ein Feuer; eine rote Zipfelmütze hüpft um das Feuer herum, daneben ein Spinnrad und ein Haufen Gold');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#0b1430' })); sky(ctx, s, 24, 0, 0, 420, 70, 9);
          for (let i = 0; i < 10; i++) { const x = 10 + i * 46; s.append(sv('path', { d: `M${x - 24} 150L${x} ${60 + (i % 3) * 12}L${x + 24} 150Z`, fill: '#102a1c' })); }
          s.append(sv('path', { d: 'M0 150Q210 136 420 150V200H0Z', fill: '#1d2a1a' }));
          feuer(ctx, s, 210, 168, 0.9); const sp = spinnrad(s, 350, 124, 0.8); s.append(sv('path', { d: 'M40 176l14-12 10 8 12-14 14 18Z', fill: '#e8b830', stroke: '#a8801a' }));
          const m = zipfel(s, 0, 0, 0.9); let hoch = 0, weg = false;
          const bl = blase(s, 20, 18, 170, 36, { text: '', size: 15, zipfel: 140 }); bl.setAttribute('opacity', 0);
          const N = ['Kaspar?', 'Melchior?', 'Balthasar?']; let k = 0;
          ctx.reveal = () => { bl.setAttribute('opacity', 1); bl.set('Rumpelstilzchen!'); hoch = 1; };
          loop(ctx, (t, dt) => { if (weg) return; const a = t * 1.6; if (hoch) hoch += dt * 1.4; const y = 166 - Math.abs(Math.sin(t * 6)) * 12 - (hoch ? hoch * hoch * 160 : 0); m.setAttribute('transform', `translate(${(210 + 62 * Math.cos(a)).toFixed(1)} ${y.toFixed(1)}) scale(${(0.9 * (Math.sin(a) > 0 ? 1 : 0.85)).toFixed(2)})`); if (y < -60) weg = true; sp.rad.setAttribute('transform', `rotate(${(t * 90).toFixed(0)})`); });
          sbtn(ctx, 'Lauschen', () => { const z = 'Niemand weiß, wie ich heiße!'; ctx.cap('Das Männchen singt am Feuer: „Niemand weiß, wie ich heiße!“'); sag(z); });
          sbtn(ctx, 'Raten lassen', () => { bl.setAttribute('opacity', 1); bl.set(N[k % 3] + '  – Nein!'); k++; });
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Heißt du Kaspar?', ok: 1 }, { t: 'Heiße du Kaspar?', fb: '„heiße“ passt zu „ich“: Ich heiße …' }, { t: 'Heißen du Kaspar?', fb: '„heißen“ passt zu „wir“ und „Sie“.' }, { t: 'Du Kaspar heißt?', fb: 'Bei einer Ja-Nein-Frage steht das Verb vorn.' }],
          ok: 'Bei einer Ja-Nein-Frage steht das Verb auf Platz 1: Heißt du …? Im Märchen rät die Königin drei Tage lang. Erst als ein Bote das Lied am Feuer hört, weiß sie den Namen: Rumpelstilzchen.' })
      },
      { id: 'b4', pts: 2,
        q: 'Lies, was Daria schreibt. Was ist richtig, was ist falsch?',
        how: 'Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 96, 'Eine Pinnwand mit einem Steckbrief, daneben ein Rucksack und eine kleine Ukraine-Flagge');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 96, fill: '#8a6a48' })); const R = RND(5); for (let i = 0; i < 40; i++) s.append(sv('circle', { cx: (R() * 420).toFixed(0), cy: (R() * 96).toFixed(0), r: (0.8 + R() * 1.5).toFixed(1), fill: '#6b4e32' }));
          const karte = sv('g', {}); karte.append(sv('rect', { x: 120, y: 10, width: 180, height: 80, fill: '#fbf8ef', transform: 'rotate(-2 210 50)' }), sv('circle', { cx: 210, cy: 14, r: 4, fill: '#c0304a' })); const kt = tx(karte, 210, 44, 'Steckbrief', 'ink'); kt.setAttribute('style', 'font:700 20px var(--f-display)'); for (let i = 0; i < 3; i++) karte.append(sv('path', { d: `M140 ${58 + i * 9}h${120 - i * 20}`, stroke: '#9aa7c7', 'stroke-width': 2 })); s.append(karte);
          rucksack(s, 70, 88, 0.9, '#ffc52e'); const f = flagge(s, 'Ukraine', 350, 46, 40, 26, 8);
          loop(ctx, t => f.setAttribute('transform', `translate(350 46) rotate(${(8 + 4 * Math.sin(t * 2)).toFixed(1)})`));
          deText(ctx, ['Hallo! Ich heiße Daria. Ich bin zwölf Jahre alt.', 'Ich komme aus der Ukraine. Ich wohne jetzt in Rosenheim.', 'Ich spreche Ukrainisch, Russisch und ein bisschen Deutsch.']);
          hoer(ctx, 'Ganzen Text anhören', 'Hallo! Ich heiße Daria. Ich bin zwölf Jahre alt. Ich komme aus der Ukraine. Ich wohne jetzt in Rosenheim. Ich spreche Ukrainisch, Russisch und ein bisschen Deutsch.', 0.85);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Daria ist zwölf Jahre alt.', a: 0 }, { t: 'Daria kommt aus Polen.', a: 1, fb: 'Sie kommt aus der Ukraine.' }, { t: 'Daria spricht drei Sprachen.', a: 0 }, { t: 'Daria wohnt in München.', a: 1, fb: 'Sie wohnt in Rosenheim.' }, { t: 'Daria spricht sehr gut Deutsch.', a: 1, fb: 'Sie spricht ein bisschen Deutsch.' }],
          ok: 'Daria spricht schon drei Sprachen. Das ist eine Stärke.' })
      }
    ]
  },
  {
    block: 0, title: 'Buchstaben und Laute', sub: 'A1 1',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Hör zu: Welcher Buchstabe ist das?',
        how: 'Tippe auf „Hör zu“. Dann tippe auf Buchstaben: Du hörst ihren Namen.',
        scene: ctx => {
          const s = board(ctx, 420, 168, 'Das Alphabet auf Buchstabenkärtchen in drei Reihen; beim Antippen springt die Karte hoch und man hört ihren Namen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 168, fill: '#121a36' }));
          const N = { A: 'A', B: 'Be', C: 'Zeh', D: 'De', E: 'E', F: 'Eff', G: 'Ge', H: 'Ha', I: 'I', J: 'Jott', K: 'Ka', L: 'Ell', M: 'Emm', N: 'Enn', O: 'O', P: 'Pe', Q: 'Ku', R: 'Err', S: 'Ess', T: 'Te', U: 'U', V: 'Fau', W: 'We', X: 'Ix', Y: 'Ypsilon', Z: 'Zett' };
          const col = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a'];
          Object.keys(N).forEach((b, i) => { const r = Math.floor(i / 9), c = i % 9, x = 22 + c * 43 + (r === 2 ? 21 : 0), y = 14 + r * 50; const g = sv('g', { transform: `translate(${x} ${y})`, style: 'transition:transform .25s' }); g.append(sv('rect', { width: 38, height: 42, rx: 6, fill: '#2a3560', stroke: col[i % 5], 'stroke-width': 1.8 })); const t = tx(g, 19, 30, b, ''); t.setAttribute('style', 'font:700 24px var(--f-display)'); s.append(g); tap(g, () => { g.setAttribute('transform', `translate(${x} ${y - 6})`); ctx.later(() => g.setAttribute('transform', `translate(${x} ${y})`), 250); if (!sag(N[b], 0.8)) ctx.cap(`${b}: ${N[b]}`); }, b); });
          hoer(ctx, 'Hör zu', 'Ypsilon', 0.8); mitlesen(ctx, 'Ypsilon');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Y', ok: 1 }, { t: 'J', fb: 'J heißt „Jott“.' }, { t: 'I', fb: 'I heißt einfach „I“.' }],
          ok: 'Y heißt „Ypsilon“. Es steht nur in wenigen deutschen Wörtern, zum Beispiel in Handy oder Gymnasium.' })
      },
      { id: 'c1', pts: 2,
        q: 'Ein neuer Schüler buchstabiert seinen Namen. Wie heißt er?',
        how: 'Hör gut zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Klemmbrett mit einer Liste: Name, Klasse; das Feld Name hat vier leere Kästchen, die nacheinander aufleuchten');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          s.append(sv('rect', { x: 110, y: 18, width: 200, height: 144, rx: 8, fill: '#a8783c' }), sv('rect', { x: 120, y: 28, width: 180, height: 128, rx: 3, fill: '#fbf8ef' }), sv('rect', { x: 180, y: 10, width: 60, height: 20, rx: 5, fill: '#9aa7c7' }));
          const t1 = tx(s, 136, 58, 'Name:', 'ink sm', 'start'); t1.setAttribute('style', 'font:700 13px var(--f-body)'); const t2 = tx(s, 136, 132, 'Klasse: 6b', 'ink sm', 'start'); t2.setAttribute('style', 'font:700 13px var(--f-body)');
          const K = [0, 1, 2, 3].map(i => { const r = sv('rect', { x: 180 + i * 28, y: 68, width: 24, height: 30, rx: 3, fill: '#fff', stroke: '#6ea0ff', 'stroke-width': 1.5 }); s.append(r); const t = tx(s, 192 + i * 28, 90, '', 'ink'); t.setAttribute('style', 'font:700 18px var(--f-display);fill:#2d3a8a'); return [r, t]; });
          ctx.reveal = () => 'EMIR'.split('').forEach((b, i) => { K[i][1].textContent = b; });
          const blink = () => K.forEach(([r], i) => ctx.later(() => { r.setAttribute('fill', '#ffe08a'); ctx.later(() => r.setAttribute('fill', '#fff'), 700); }, i * 1100));
          const b = hoer(ctx, 'Hör zu', ['E.', 'Emm.', 'I.', 'Err.'], 0.7); b.addEventListener('click', blink);
          mitlesen(ctx, 'E – Emm – I – Err');
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Emir', ok: 1 }, { t: 'Amir', fb: 'Der erste Buchstabe ist E, nicht A.' }, { t: 'Emil', fb: 'Der letzte Buchstabe ist R (Err), nicht L (Ell).' }],
          ok: 'E – M – I – R: Emir. Buchstabieren hilft, wenn jemand deinen Namen schreiben muss.' })
      },
      { id: 'c2', pts: 2,
        q: 'Lang oder kurz? Hör auf den Vokal in der betonten Silbe.',
        how: 'Wähle ein Wortpaar und tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Zwei Bilder nebeneinander: drei Hüte und eine Hütte, oder ein Ofen und eine offene Tür; darunter eine Feder, die sich beim langen Vokal weit dehnt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#121a36' }));
          const L = sv('g', {}), R = sv('g', {}); s.append(L, R);
          const fed = [0, 1].map(i => { const p = sv('path', { stroke: i ? '#5aa2ff' : '#ff8a4c', 'stroke-width': 2.4, fill: 'none' }); s.append(p); return p; });
          const w1 = tx(s, 105, 134, '', ''), w2 = tx(s, 315, 134, '', ''); [w1, w2].forEach(t => t.setAttribute('style', 'font:700 22px var(--f-body)'));
          const spring = (p, x, len) => { let d = `M${x - len / 2} 162`; const n = 10; for (let i = 1; i <= n; i++) d += `L${(x - len / 2 + i * len / n).toFixed(1)} ${i % 2 ? 152 : 172}`; p.setAttribute('d', d); };
          const PA = [['Hüte', 'Hütte'], ['Ofen', 'offen']];
          const draw = v => { L.innerHTML = ''; R.innerHTML = ''; w1.textContent = PA[v][0]; w2.textContent = PA[v][1];
            if (v === 0) { [70, 105, 140].forEach((x, i) => { L.append(sv('ellipse', { cx: x, cy: 96, rx: 20, ry: 5, fill: ['#c0304a', '#2d6ad8', '#5fd17a'][i] }), sv('path', { d: `M${x - 12} 96v-22c0-6 24-6 24 0v22Z`, fill: ['#c0304a', '#2d6ad8', '#5fd17a'][i] }), sv('rect', { x: x - 12, y: 86, width: 24, height: 4, fill: '#ffc52e' })); }); R.append(sv('path', { d: 'M270 108V70L315 40L360 70V108Z', fill: '#8a5a2c', stroke: '#4a2a14', 'stroke-width': 1.5 }), sv('path', { d: 'M262 72L315 34L368 72', stroke: '#4a2a14', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }), sv('rect', { x: 305, y: 84, width: 18, height: 24, fill: '#2a1e14' }), sv('path', { d: 'M340 46v-14h10v20', fill: '#6a6a72' })); }
            else { L.append(sv('rect', { x: 78, y: 50, width: 54, height: 58, rx: 4, fill: '#3a3a44', stroke: '#1a1a22', 'stroke-width': 1.5 }), sv('rect', { x: 88, y: 72, width: 34, height: 24, rx: 3, fill: '#ff8a3a' }), sv('path', { d: 'M98 50V28h10v22', fill: '#3a3a44' })); R.append(sv('rect', { x: 290, y: 30, width: 54, height: 78, fill: '#2a1e14' }), sv('path', { d: 'M290 30L270 40V114L290 108Z', fill: '#9a6a3a', stroke: '#5a3a18', 'stroke-width': 1.5 }), sv('rect', { x: 300, y: 50, width: 34, height: 50, fill: '#ffe08a', opacity: 0.5 })); }
            spring(fed[0], 105, 40); spring(fed[1], 315, 40); };
          const ziel = [0, 0]; let cur = 0;
          [L, R].forEach((g, i) => tap(g, () => { sag(PA[cur][i], 0.75); ziel[i] = 1; const len = i ? 30 : 120; play(ctx, 0.8, k => spring(fed[i], i ? 315 : 105, 40 + (len - 40) * ease(k))); ctx.cap(i ? 'kurz: ü in Hütte, o in offen' : 'lang: ü in Hüte, o in Ofen'); }, i ? 'Bild rechts' : 'Bild links'));
          slider(ctx, { label: 'Wortpaar', min: 0, max: 1, step: 1, value: 0, fmt: v => PA[v].join(' – '), on: v => { cur = v; draw(v); } }); draw(0);
          return s;
        },
        ui: Task.classify({ cats: ['lang', 'kurz'],
          items: [{ t: 'der N<u>a</u>me', a: 0 }, { t: 'der M<u>a</u>nn', a: 1 }, { t: 'die Sch<u>u</u>le', a: 0 }, { t: 'das B<u>e</u>tt', a: 1 }, { t: 'die T<u>a</u>fel', a: 0 }, { t: 'der St<u>i</u>ft', a: 1 }],
          ok: 'Nach einem kurzen Vokal folgen meist zwei Konsonanten: Mann, Bett, Stift.' })
      },
      { id: 'c3e', pts: 1, ein: 1,
        q: 'Hör zu: „heißen“. Wie schreibt man das Wort?',
        how: 'Tippe auf die Straßenschilder.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Zwei blaue Straßenschilder: Schulstraße und Gartenstraße; der Buchstabe ß leuchtet auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: linDef(s, gid('st'), '#3a6ab0', '#9ab8d8') }), sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#6a6a72' }));
          s.append(sv('path', { d: 'M210 140V40', stroke: '#9aa7c7', 'stroke-width': 6 }));
          const SS = [['Schulstraße', 40, 'Schulstraße'], ['Gartenstraße', 90, 'Gartenstraße']].map(([w, y, z], i) => { const g = sv('g', {}); g.append(sv('rect', { x: i ? 214 : 46, y: y - 22, width: 160, height: 34, rx: 4, fill: '#1e4aa0', stroke: '#eef2fb', 'stroke-width': 2.5 })); const t = tx(g, i ? 294 : 126, y + 2, '', ''); t.setAttribute('style', 'font:700 18px var(--f-body);fill:#eef2fb'); const vor = w.slice(0, w.indexOf('ß')); t.append(document.createTextNode(vor)); const sz = sv('tspan', { text: 'ß' }); t.append(sz, document.createTextNode(w.slice(w.indexOf('ß') + 1))); s.append(g); tap(g, () => { sz.style.fill = '#ffc52e'; sag(z, 0.8); ctx.cap('ß heißt „Eszett“. Es klingt wie ein scharfes s.'); }, w); return sz; });
          loop(ctx, t => SS.forEach((sz, i) => sz.style.filter = Math.sin(t * 3 + i * 2) > 0.7 ? 'drop-shadow(0 0 4px #ffc52e)' : ''));
          hoer(ctx, 'Hör zu', 'heißen', 0.8);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'heißen', ok: 1 }, { t: 'heisen', fb: 'Mit einem s klingt es weich, wie in „Rose“.' }, { t: 'heissen', fb: 'So schreibt man in der Schweiz. In Deutschland steht nach ei hier ß.' }],
          ok: 'Nach einem langen Vokal und nach ei, au, eu schreibt man das scharfe s als ß: heißen, Straße, groß.' })
      },
      { id: 'c3', pts: 2,
        q: 'Zwei Buchstaben, ein Laut: ei, ie, eu, au. Ergänze die Wörter.',
        how: 'Tippe auf die Bilder und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Bildkarten: ein Brief, eine Uhr, die Zahl 9 und ein Haus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          const B = [['Brief', g => { g.append(sv('rect', { x: -28, y: -18, width: 56, height: 36, rx: 3, fill: '#efe6cf', stroke: '#9a8a6a' }), sv('path', { d: 'M-28 -16L0 4L28 -16', stroke: '#9a8a6a', 'stroke-width': 1.5, fill: 'none' }), sv('rect', { x: 14, y: -14, width: 10, height: 12, fill: '#c0304a' })); }],
            ['Zeit', g => { g.append(sv('circle', { r: 26, fill: '#eef2fb', stroke: '#3a4a80', 'stroke-width': 3 })); const z = sv('path', { d: 'M0 0V-18', stroke: '#2a1e14', 'stroke-width': 2.5, 'stroke-linecap': 'round' }); g.append(z, sv('path', { d: 'M0 0H12', stroke: '#2a1e14', 'stroke-width': 3, 'stroke-linecap': 'round' })); g.zeiger = z; }],
            ['neun', g => { const t = tx(g, 0, 18, '9', 'y'); t.setAttribute('style', 'font:700 56px var(--f-display)'); }],
            ['Haus', g => { g.append(sv('rect', { x: -22, y: -6, width: 44, height: 30, fill: '#e8dcc4' }), sv('path', { d: 'M-28 -6L0 -28L28 -6Z', fill: '#8a3a2a' }), sv('rect', { x: -5, y: 8, width: 10, height: 16, fill: '#6b4422' })); }]];
          const G = B.map(([w, f], i) => { const g = sv('g', { transform: `translate(${60 + i * 100} 66)` }); g.append(sv('rect', { x: -42, y: -48, width: 84, height: 96, rx: 10, fill: '#2a3560', stroke: '#3a4a80', 'stroke-width': 1.5 })); f(g); lsZeichen(g, 28, 36, 0.55); s.append(g); tap(g, () => { sag(w, 0.8); g.style.filter = 'drop-shadow(0 0 6px #6ea0ff)'; ctx.later(() => { g.style.filter = ''; }, 500); }, 'Bild ' + (i + 1)); return g; });
          loop(ctx, t => { if (G[1].zeiger) G[1].zeiger.setAttribute('transform', `rotate(${(t * 60).toFixed(0)})`); });
          return s;
        },
        ui: SL({ sym: false,
          html: '<span style="white-space:nowrap">der Br[[0]]f</span> · <span style="white-space:nowrap">die Z[[1]]t</span><br><span style="white-space:nowrap">n[[2]]n</span> · <span style="white-space:nowrap">das H[[3]]s</span>',
          chips: [C('a', 'ie'), C('b', 'ei'), C('c', 'eu'), C('d', 'au')], want: ['a', 'b', 'c', 'd'],
          ok: 'ie klingt wie ein langes i (Brief), ei wie „ai“ (Zeit), eu wie „oi“ (neun), au wie in Haus.' })
      },
      { id: 'c4', pts: 2,
        q: 'Im Deutschen schreibt man Nomen groß. Groß oder klein?',
        how: 'Tippe auf „Nomen finden“.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Ein Satz an der Tafel: Bei den Nomen wachsen die ersten Buchstaben zu Großbuchstaben');
          tafel(s, 20, 16, 380, 84);
          const W = [['Die', 0], ['schule', 1], ['hat', 0], ['eine', 0], ['tafel', 1], ['und', 0], ['ein', 0], ['buch.', 1]];
          let x = 40; const T = W.map(([w, n], i) => { const y = i < 4 ? 50 : 84; if (i === 4) x = 40; const t = tx(s, x, y, w, '', 'start'); t.setAttribute('style', 'font:600 22px var(--f-body);fill:#eef2fb'); x += w.length * 12 + 18; return [t, w, n]; });
          sbtn(ctx, 'Nomen finden', b => { b.disabled = true; T.forEach(([t, w, n], i) => { if (!n) return; ctx.later(() => { t.textContent = ''; const a = sv('tspan', { text: w[0].toUpperCase(), style: 'fill:#ffc52e;font-size:30px' }); t.append(a, document.createTextNode(w.slice(1))); }, 400 + i * 200); }); ctx.later(() => ctx.cap('Die Schule, die Tafel, das Buch: Nomen schreibt man groß. Groß schreibt man auch das erste Wort im Satz.'), 2200); });
          return s;
        },
        ui: Task.classify({ cats: ['groß', 'klein'],
          items: [{ t: 'name', a: 0 }, { t: 'gut', a: 1 }, { t: 'stift', a: 0 }, { t: 'kommen', a: 1 }, { t: 'freund', a: 0 }, { t: 'heute', a: 1 }],
          ok: 'der Name, der Stift, der Freund: Nomen schreibt man groß. gut, kommen, heute schreibt man klein.' })
      }
    ]
  },
  {
    block: 0, title: 'Zahlen bis 100', sub: 'A1 1',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Der Schulbus kommt. Hör zu: Welche Nummer hat der Bus?',
        how: 'Tippe auf „Hör zu“ und lass den Bus kommen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Bushaltestelle mit Schild H; ein grüner Bus fährt heran, seine Nummer ist noch verdeckt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: linDef(s, gid('b'), '#4a86c8', '#bcd8f0') }), sv('rect', { x: 0, y: 130, width: 420, height: 40, fill: '#5a5a62' }), sv('path', { d: 'M0 150H420', stroke: '#eef2fb', 'stroke-width': 2, 'stroke-dasharray': '18 14' }));
          haus(s, 70, 130, 1.1); haus(s, 150, 130, 0.9, { dach: '#5a3a2a' });
          s.append(sv('path', { d: 'M340 130V50', stroke: '#9aa7c7', 'stroke-width': 4 }), sv('circle', { cx: 340, cy: 44, r: 14, fill: '#ffd200', stroke: '#2a8a3a', 'stroke-width': 3 })); const h = tx(s, 340, 50, 'H', ''); h.setAttribute('style', 'font:700 16px var(--f-display);fill:#2a8a3a');
          const b = bus(s, 520, 138, 1);
          ctx.reveal = () => { b.nr.textContent = '12'; };
          const fahr = () => play(ctx, 2.6, k => { const x = 520 - 270 * ease(k); b.setAttribute('transform', `translate(${x.toFixed(1)} 138)`); b.raeder.forEach(r => r.setAttribute('transform', `rotate(${(-k * 900).toFixed(0)})`)); });
          const hb = hoer(ctx, 'Hör zu', 'Der Bus Nummer zwölf kommt.'); hb.addEventListener('click', () => { if (!hb.dataset.f) { hb.dataset.f = 1; fahr(); } });
          mitlesen(ctx, '„Der Bus Nummer zwölf kommt.“');
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Nummer', post: '', v: 12, tol: 0, nopm: true, diag: v => v === 2 ? 'zwei ist 2. Hör noch einmal: zwölf.' : v === 20 ? 'zwanzig ist 20. Hör noch einmal: zwölf.' : null,
          ok: 'zwölf = 12. Elf und zwölf haben eigene Namen, ab 13 zählt man drei-zehn, vier-zehn …' })
      },
      { id: 'd1', pts: 2,
        q: 'Welches Zahlwort gehört zu welcher Zahl?',
        how: 'Fahr mit dem Aufzug und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Hochhaus mit Aufzug; die Kabine fährt in das gewählte Stockwerk, die Anzeige zeigt die Zahl');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#121a36' }));
          s.append(sv('rect', { x: 150, y: 6, width: 120, height: 188, fill: '#5b6788', stroke: '#3a4a80', 'stroke-width': 2 }));
          for (let i = 0; i <= 20; i++) { const y = 186 - i * 8.6; s.append(sv('path', { d: `M150 ${y.toFixed(1)}H270`, stroke: '#3a4a80', 'stroke-width': 0.8 })); if (i % 5 === 0) tx(s, 140, y + 4, String(i), 'dim sm', 'end'); }
          s.append(sv('rect', { x: 196, y: 6, width: 28, height: 188, fill: '#2a3560' }));
          const kab = sv('rect', { x: 198, y: 0, width: 24, height: 10, rx: 2, fill: '#ffc52e' }); s.append(kab);
          s.append(sv('rect', { x: 300, y: 50, width: 90, height: 60, rx: 8, fill: '#0a0a14', stroke: '#3a4a80', 'stroke-width': 2 })); const anz = tx(s, 345, 94, '0', ''); anz.setAttribute('style', 'font:700 36px var(--f-display);fill:#ff6a3a');
          const W = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn', 'zwanzig'];
          let y0 = 0, zu = 0; const put = v => kab.setAttribute('y', (186 - v * 8.6 - 9).toFixed(1));
          put(0); slider(ctx, { label: 'Stockwerk', min: 0, max: 20, step: 1, value: 0, fmt: v => String(v), on: v => { const a = y0; y0 = v; anz.textContent = String(v); play(ctx, 0.6, k => put(a + (v - a) * ease(k)), () => sag(W[v], 0.85)); } });
          return s;
        },
        ui: Task.match({
          pairs: [['elf', '11'], ['dreizehn', '13'], ['sechzehn', '16'], ['siebzehn', '17'], ['zwanzig', '20']],
          ok: 'Achtung: sechzehn (nicht sechszehn), siebzehn (nicht siebenzehn).' })
      },
      { id: 'd2e', pts: 1, ein: 1,
        q: 'Hör zu: Wie viel kostet der Rucksack?',
        how: 'Tippe auf „Hör zu“.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Rucksack im Schaufenster mit einem Preisschild, der Preis ist verdeckt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#1a2550' }), sv('rect', { x: 20, y: 130, width: 380, height: 20, fill: '#5a3a24' }));
          rucksack(s, 170, 130, 1.6, '#ff6f9f');
          const sch = sv('g', {}); sch.append(sv('path', { d: 'M250 60L300 46H350V84H300Z', fill: '#efe6cf', stroke: '#9a8a6a', 'stroke-width': 1.5 }), sv('circle', { cx: 300, cy: 65, r: 3, fill: '#1a2550' }), sv('path', { d: 'M300 65C280 66 240 70 210 80', stroke: '#9aa7c7', 'stroke-width': 1.2, fill: 'none' })); const p = tx(sch, 326, 72, '? €', 'ink'); p.setAttribute('style', 'font:700 18px var(--f-display)'); s.append(sch);
          loop(ctx, t => sch.setAttribute('transform', `rotate(${(3 * Math.sin(t * 1.6)).toFixed(1)} 300 65)`));
          ctx.reveal = () => { p.textContent = '30 €'; };
          hoer(ctx, 'Hör zu', 'Der Rucksack kostet dreißig Euro.'); mitlesen(ctx, '„Der Rucksack kostet dreißig Euro.“');
          return s;
        },
        done: REV,
        ui: Task.mc({ keep: 1, opts: [{ t: '3 €', fb: 'drei ist 3.' }, { t: '13 €', fb: 'dreizehn ist 13: drei-zehn.' }, { t: '30 €', ok: 1 }],
          ok: 'dreißig = 30. Die Zehner enden auf -zig: zwanzig, vierzig, fünfzig … Nur 30 schreibt man mit ß: dreißig.' })
      },
      { id: 'd2', pts: 2,
        q: 'Im Deutschen hört man bei großen Zahlen zuerst die Einer. Hör zu und schreib die Zahl.',
        how: 'Probier es mit dem Regler aus. Dann tippe auf „Aufgabe anhören“.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine zweistellige Zahl mit farbigen Ziffern: Einer orange, Zehner blau; darunter das Zahlwort in denselben Farben und ein Pfeil, der zuerst auf die Einer zeigt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          fachMarke(s, 6, 6, 'Mathematik 5 · Zahlen');
          const Z = tx(s, 210, 92, '', ''); Z.setAttribute('style', 'font:700 64px var(--f-display)');
          const zt = sv('tspan', { style: 'fill:#5aa2ff' }), et = sv('tspan', { style: 'fill:#ff8a4c' }); Z.append(zt, et);
          const W = tx(s, 210, 140, '', ''); W.setAttribute('style', 'font:700 22px var(--f-body)'); const we = sv('tspan', { style: 'fill:#ff8a4c' }), wu = sv('tspan', { style: 'fill:#9aa7c7' }), wz = sv('tspan', { style: 'fill:#5aa2ff' }); W.append(we, wu, wz);
          const pf = sv('path', { d: 'M250 30C280 20 300 40 300 60', stroke: '#ffc52e', 'stroke-width': 2.5, fill: 'none' }); s.append(pf); const pt = tx(s, 312, 38, '1.', 'y sm');
          const E = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'], ZE = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
          const wort = v => { const e = v % 10, z = Math.floor(v / 10); return e ? E[e] + 'und' + ZE[z] : ZE[z]; };
          const set = v => { const e = v % 10, z = Math.floor(v / 10); zt.textContent = String(z); et.textContent = String(e); we.textContent = e ? E[e] : ''; wu.textContent = e ? 'und' : ''; wz.textContent = ZE[z]; };
          let cur = 47; loop(ctx, t => { pf.setAttribute('opacity', (0.6 + 0.4 * Math.sin(t * 4)).toFixed(2)); pt.setAttribute('opacity', pf.getAttribute('opacity')); });
          slider(ctx, { label: 'Zahl', min: 21, max: 99, step: 1, value: 47, fmt: v => String(v), on: v => { cur = v; set(v); } }); set(47);
          hoer(ctx, 'Zahl anhören', () => wort(cur), 0.8);
          hoer(ctx, 'Aufgabe anhören', 'dreiundsechzig', 0.8); mitlesen(ctx, 'Aufgabe: „dreiundsechzig“');
          return s;
        },
        ui: Task.num({ sym: 'Zahl', post: '', v: 63, tol: 0, nopm: true, diag: v => v === 36 ? 'Zahlendreher! Du hörst zuerst die Einer: drei-und-sechzig.' : null,
          ok: 'drei-und-sechzig = 63: erst 3 Einer, dann 6 Zehner. Beim Schreiben hilft es, zuerst die Zehner hinzuschreiben und dann die Einer davor.' })
      },
      { id: 'd3', pts: 2,
        q: '„Wie alt bist du?“ Ergänze die Antwort.',
        how: 'Stell die Kerzen ein und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Geburtstagskuchen mit brennenden Kerzen; die Zahl der Kerzen lässt sich einstellen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#1a1230' }));
          const R = RND(3); for (let i = 0; i < 30; i++) s.append(sv('rect', { x: (R() * 420).toFixed(0), y: (R() * 70).toFixed(0), width: 4, height: 7, fill: ['#ff6f9f', '#5aa2ff', '#ffc52e', '#5fd17a'][i % 4], transform: `rotate(${(R() * 90).toFixed(0)} ${(R() * 420).toFixed(0)} 30)`, opacity: 0.7 }));
          const k = kuchen(ctx, s, 210, 160); const W = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn'];
          let n = 11; const zl = tx(s, 360, 60, '', 'y'); zl.setAttribute('style', 'font:700 34px var(--f-display)');
          slider(ctx, { label: 'Kerzen', min: 10, max: 16, step: 1, value: 11, fmt: v => String(v), on: v => { n = v; k.set(v); zl.textContent = v; } }); k.set(11); zl.textContent = 11;
          hoer(ctx, 'Hör zu', () => `Ich bin ${W[n - 10]} Jahre alt.`);
          return s;
        },
        ui: SL({ sym: false,
          html: '– Wie [[0]] bist du?<br>– Ich [[1]] dreizehn [[2]] alt.',
          chips: [C('a', 'alt'), C('b', 'bin'), C('c', 'Jahre'), C('d', 'habe'), C('e', 'Jahr'), C('f', 'bist')], want: ['a', 'b', 'c'],
          ok: '„Ich bin dreizehn Jahre alt.“ In vielen Sprachen „hat“ man Jahre. Im Deutschen „ist“ man so alt: ich bin.' })
      }
    ]
  },
  {
    block: 0, title: 'Im Klassenzimmer', sub: 'A1 1',
    steps: [
      { id: 'e1e', pts: 1, ein: 1,
        q: 'Die Lehrerin zeigt auf das Bild an der Tafel. Was sagt sie?',
        how: 'Lass das Bild an die Tafel zeichnen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine grüne Tafel; mit Kreide wird ein großes Ohr gezeichnet');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#d8ccb4' }));
          tafel(s, 90, 16, 240, 116);
          const o = ikon(s, 'ohr', 210, 74, 1.8, '#eef2fb'); o.querySelectorAll('path').forEach(p => { p.setAttribute('pathLength', 100); p.setAttribute('stroke-dasharray', '100 100'); p.setAttribute('stroke-dashoffset', 100); });
          sbtn(ctx, 'Zeichnen', b => { b.disabled = true; play(ctx, 2, k => o.querySelectorAll('path').forEach(p => p.setAttribute('stroke-dashoffset', (100 * (1 - k)).toFixed(1)))); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Hört zu!', ok: 1 }, { t: 'Schreibt!', fb: 'Dann zeigt das Bild einen Stift.' }, { t: 'Lest!', fb: 'Dann zeigt das Bild ein Buch oder ein Auge.' }],
          ok: 'Ein Ohr bedeutet: Hört zu! Die Lehrerin spricht zu der ganzen Klasse, darum „hört“ (ihr).' })
      },
      { id: 'e1', pts: 2,
        q: 'Was macht ihr: hören, lesen oder schreiben?',
        how: 'Tippe auf die Bilder an der Tafel.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Tafel mit drei Bildern: ein Ohr, ein Auge, ein Stift; beim Antippen leuchten sie auf und man hört das Verb');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#d8ccb4' }));
          tafel(s, 30, 16, 360, 116);
          [['ohr', 'hören', 'Hört zu!'], ['auge', 'lesen', 'Lest den Text!'], ['stift', 'schreiben', 'Schreibt!']].forEach(([a, v, satz], i) => { const x = 90 + i * 120, g = sv('g', { style: 'transition:transform .25s' }); s.append(g); ikon(g, a, x, 62, 1.4, '#eef2fb'); const t = tx(g, x, 118, v, ''); t.setAttribute('style', 'font:700 16px var(--f-body);fill:#eef2fb'); tap(g, () => { g.querySelectorAll('path,circle').forEach(p => { if (p.getAttribute('stroke')) p.setAttribute('stroke', '#ffc52e'); }); if (!sag(satz)) ctx.cap(satz); else ctx.cap(satz); }, v); });
          return s;
        },
        ui: Task.classify({ cats: [ikonHTML('ohr') + 'hören', ikonHTML('auge') + 'lesen', ikonHTML('stift') + 'schreiben'],
          items: [{ t: 'Hört gut zu!', a: 0 }, { t: 'Lest den Text!', a: 1 }, { t: 'Schreibt das Wort ab!', a: 2 }, { t: 'Hört die Frage!', a: 0 }, { t: 'Lest die Aufgabe genau!', a: 1 }, { t: 'Schreibt euren Namen auf das Blatt!', a: 2 }],
          ok: 'hört, lest, schreibt: So spricht die Lehrerin zur ganzen Klasse. Zu einer Person sagt sie: Hör zu! Lies! Schreib!' })
      },
      { id: 'e2e', pts: 1, ein: 1,
        q: 'Die Lehrerin spricht sehr schnell. Du verstehst sie nicht. Was sagst du?',
        how: 'Hör zuerst schnell, dann langsam.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Sprechblase mit wirbelnden, verschwommenen Buchstaben; beim langsamen Abspielen werden sie klar');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          const bl = blase(s, 60, 22, 300, 70, { text: '', zipfel: 60 }); const SATZ = 'Öffnet das Buch auf Seite vierundzwanzig.';
          const L = SATZ.split('').map((c, i) => { const t = tx(bl, 20 + i * 6.5, 42, c, 'ink', 'start'); t.setAttribute('style', 'font:700 12px var(--f-body)'); return t; });
          let klar = 0; loop(ctx, t => L.forEach((e, i) => { const w = (1 - klar) * 8; e.setAttribute('transform', `translate(${(w * Math.sin(t * 7 + i)).toFixed(1)} ${(w * Math.cos(t * 9 + i * 1.3)).toFixed(1)})`); e.setAttribute('opacity', (0.35 + 0.65 * klar).toFixed(2)); }));
          hoer(ctx, 'Schnell', SATZ, 1.7);
          const b = hoer(ctx, 'Langsam', SATZ, 0.65); b.addEventListener('click', () => { play(ctx, 1.5, k => { klar = k; }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wie bitte? Können Sie das wiederholen?', ok: 1 }, { t: 'Tschüs!', fb: 'Damit gehst du weg.' }, { t: 'Ich heiße Ali.', fb: 'Das ist keine Frage nach der Aufgabe.' }],
          ok: '„Wie bitte?“ ist höflich. Fragen ist klug: So lernst du am schnellsten.' })
      },
      { id: 'e2', pts: 2,
        q: 'Diese Sätze helfen im Unterricht. Welcher Satz passt wozu?',
        how: 'Tippe auf die Karten und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Vier Karten an einer Pinnwand mit Zeichen: A bis Z, ein Fragezeichen, ein Haken und eine Schnecke');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#8a6a48' }));
          const K = [['A–Z', 'Wie schreibt man das?'], ['?', 'Ich verstehe die Aufgabe nicht.'], ['✓', 'Ich bin fertig.'], ['schnecke', 'Langsamer, bitte!']];
          K.forEach(([z, satz], i) => { const x = 22 + i * 100, g = sv('g', { style: 'transition:transform .3s' }); g.append(sv('rect', { x, y: 18, width: 80, height: 100, rx: 6, fill: '#fbf8ef', transform: `rotate(${[-3, 2, -2, 3][i]} ${x + 40} 68)` }), sv('circle', { cx: x + 40, cy: 22, r: 4, fill: '#c0304a' }));
            if (z === 'schnecke') { g.append(sv('path', { d: `M${x + 14} 92H${x + 66}c0-8-6-10-12-10`, stroke: '#7a5a3a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }), sv('circle', { cx: x + 40, cy: 76, r: 14, fill: '#c8a060', stroke: '#7a5a3a', 'stroke-width': 2 }), sv('path', { d: `M${x + 40} 76m-7 0a7 7 0 1 0 7-7`, stroke: '#7a5a3a', 'stroke-width': 2, fill: 'none' }), sv('path', { d: `M${x + 60} 84l4-12M${x + 64} 84l6-10`, stroke: '#7a5a3a', 'stroke-width': 1.5 })); }
            else { const t = tx(g, x + 40, 84, z, 'ink'); t.setAttribute('style', `font:700 ${z.length > 2 ? 24 : 40}px var(--f-display);fill:${['#2d6ad8', '#c0304a', '#2a8a3a'][i]}`); }
            s.append(g); tap(g, () => { if (!sag(satz)) ctx.cap(satz); else ctx.cap(satz); g.style.transform = 'translateY(-4px)'; ctx.later(() => { g.style.transform = ''; }, 300); }, 'Karte ' + (i + 1)); });
          return s;
        },
        ui: Task.match({
          pairs: [['Was heißt das auf Deutsch?', 'Ich kenne das Wort nicht.'], ['Wie schreibt man das?', 'Ich brauche die Buchstaben.'], ['Ich verstehe die Aufgabe nicht.', 'Ich brauche eine Erklärung.'], ['Ich bin fertig.', 'Die Aufgabe ist gemacht.'], ['Langsamer, bitte!', 'Sie sprechen zu schnell.']],
          ok: 'Mit diesen fünf Sätzen kommst du im Unterricht schon weit.' })
      },
      { id: 'e3', pts: 2,
        q: 'In deiner Klasse sprechen viele mehrere Sprachen. „Hallo“ in welcher Sprache?',
        how: 'Dreh den Globus.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Globus dreht sich; um ihn herum erscheinen Grüße in verschiedenen Sprachen und Schriften');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#0b1430' })); sky(ctx, s, 30, 0, 0, 420, 190, 3);
          s.append(sv('circle', { cx: 210, cy: 96, r: 62, fill: '#1d4aa0' }));
          const cid = gid('g'), cp = sv('clipPath', { id: cid }); cp.append(sv('circle', { cx: 210, cy: 96, r: 62 })); s.append(cp);
          const land = sv('g', { 'clip-path': `url(#${cid})` }), band = sv('g', {}); land.append(band); s.append(land);
          const KO = 'M0 30C10 10 30 6 44 14C56 22 50 40 60 50C70 62 62 84 46 90C34 96 20 84 18 70C16 56 -6 50 0 30ZM90 20C110 8 140 14 150 30C158 46 140 52 132 66C124 80 104 76 98 60C92 46 80 32 90 20Z';
          [0, 180].forEach(dx => band.append(sv('path', { d: KO, fill: '#4f8a4c', transform: `translate(${120 + dx} 50)` })));
          s.append(sv('circle', { cx: 190, cy: 74, r: 30, fill: '#fff', opacity: 0.08 }), sv('circle', { cx: 210, cy: 96, r: 62, fill: 'none', stroke: '#6ea0ff', 'stroke-width': 2 }));
          const G = ['Привіт', 'Merhaba', 'مرحبا', 'Cześć', 'Salut', 'Hello', 'Ciao', 'سلام', 'Hallo'];
          const T = G.map((g, i) => { const t = tx(s, 0, 0, g, i === 8 ? 'y' : 'b'); t.setAttribute('style', `font:700 ${i === 8 ? 20 : 16}px var(--f-body)`); return t; });
          let dreh = 0, w = 0.2; loop(ctx, (t, dt) => { dreh += dt * w; band.setAttribute('transform', `translate(${(-((dreh * 60) % 180)).toFixed(1)} 0)`); T.forEach((e, i) => { const a = dreh * 0.8 + i * 2 * Math.PI / 9; e.setAttribute('x', (210 + 150 * Math.cos(a)).toFixed(1)); e.setAttribute('y', (100 + 70 * Math.sin(a)).toFixed(1)); e.setAttribute('opacity', (0.55 + 0.45 * Math.sin(a)).toFixed(2)); }); });
          slider(ctx, { label: 'Drehen', min: 0, max: 4, step: 1, value: 1, fmt: v => ['halt', 'langsam', 'mittel', 'schnell', 'sehr schnell'][v], on: v => { w = v * 0.2; } });
          return s;
        },
        ui: Task.match({
          pairs: [['Привіт', 'Ukrainisch'], ['Merhaba', 'Türkisch'], ['مرحبا', 'Arabisch'], ['Cześć', 'Polnisch'], ['Salut', 'Rumänisch']],
          ok: 'Jede Sprache, die du kannst, ist ein Schatz. Sie hilft dir auch beim Deutschlernen.' })
      },
      { id: 'e4', pts: 2,
        q: 'Jetzt stellst du dich vor! Ergänze.',
        how: 'Schalte das Licht an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Bühne mit rotem Vorhang und einem Mikrofon; ein Scheinwerfer geht an');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#140c24' }), sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#5a3a24' }));
          [[0, 1], [420, -1]].forEach(([x, d]) => s.append(sv('path', { d: `M${x} 0H${x + d * 70}C${x + d * 60} 60 ${x + d * 80} 110 ${x + d * 64} 140H${x}Z`, fill: '#7a1a2a' })));
          const kegel = sv('path', { d: 'M196 0L150 140H270L224 0Z', fill: '#ffe8a8', opacity: 0, style: 'transition:opacity 1s' }), fleck = sv('ellipse', { cx: 210, cy: 142, rx: 62, ry: 8, fill: '#ffe8a8', opacity: 0, style: 'transition:opacity 1s' }); s.append(kegel, fleck);
          s.append(sv('path', { d: 'M210 140V70M196 140h28', stroke: '#9aa7c7', 'stroke-width': 3 }), sv('rect', { x: 202, y: 50, width: 16, height: 26, rx: 8, fill: '#3a3a44', stroke: '#9aa7c7', 'stroke-width': 1.5 }));
          const blitz = [0, 1, 2, 3, 4].map(i => { const p = sv('path', { d: starPath(0, 0, 6, 2, 4), fill: '#ffc52e', opacity: 0 }); s.append(p); return p; }); let an = 0;
          loop(ctx, t => blitz.forEach((p, i) => { p.setAttribute('transform', `translate(${110 + i * 50} ${30 + 12 * Math.sin(t * 2 + i)})`); p.setAttribute('opacity', an ? (0.5 + 0.5 * Math.sin(t * 5 + i)).toFixed(2) : 0); }));
          sbtn(ctx, 'Licht an', b => { b.disabled = true; an = 1; kegel.setAttribute('opacity', 0.28); fleck.setAttribute('opacity', 0.5); ctx.cap('Du bist dran!'); });
          ctx.reveal = () => sag('Hallo! Ich heiße Ali. Ich komme aus Rumänien. Ich bin zwölf Jahre alt.');
          return s;
        },
        done: REV,
        ui: SL({ sym: false,
          html: '[[0]]! Ich [[1]] Ali. Ich komme [[2]] Rumänien. Ich [[3]] zwölf Jahre alt.',
          chips: [C('a', 'Hallo'), C('b', 'heiße'), C('c', 'aus'), C('d', 'bin'), C('e', 'Tschüs'), C('f', 'habe'), C('g', 'in'), C('h', 'heißt')], want: ['a', 'b', 'c', 'd'],
          ok: '„Hallo! Ich heiße Ali. Ich komme aus Rumänien. Ich bin zwölf Jahre alt.“ So kannst du dich jetzt auch vorstellen: mit deinem Namen, deinem Land und deinem Alter.' })
      }
    ]
  }
];

const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
