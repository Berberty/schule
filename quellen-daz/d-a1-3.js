BLOCKS = ['Hallo! Wer bist du?', 'Meine Schule', 'Familie und Freunde', 'Essen und Einkaufen', 'Mein Tag', 'In der Stadt', 'Körper und Gesundheit'];
function HERO(host) { heroWoerter(host, [['herz', 'die Familie'], ['ball', 'Fußball'], ['gitarre', 'Gitarre'], ['fahrrad', 'Fahrrad'], ['geschenk', 'Geburtstag']], 'Familie, Freunde und was wir gern machen.', { szene: s => { haus(s, 160, 252, 1.2); haus(s, 440, 252, 1.1, { dach: '#5a3a2a' }); } }); }
const ROAD_ALL = [];
/* Baum mit Namensblättern (Stammbaum ohne Menschen) */
function stammbaum(ctx, s, cb) {
  s.append(sv('path', { d: 'M200 200C204 160 196 120 200 80M200 140C170 120 140 116 110 110M200 140C230 120 260 116 290 110M200 100C180 80 160 70 130 60M200 100C220 80 240 70 270 60', stroke: '#6b4422', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }));
  const B = [['Oma', 130, 50, '#ff6f9f'], ['Opa', 270, 50, '#5aa2ff'], ['Mutter', 110, 104, '#ff6f9f'], ['Vater', 290, 104, '#5aa2ff'], ['Schwester', 120, 168, '#ff6f9f'], ['ich', 200, 176, '#ffc52e'], ['Bruder', 280, 168, '#5aa2ff']];
  return B.map(([n, x, y, c], i) => { const g = sv('g', { opacity: 0, style: 'transition:opacity .5s, transform .5s' }); g.append(sv('ellipse', { cx: x, cy: y, rx: 42, ry: 17, fill: '#2f6a3a', stroke: c, 'stroke-width': 2.5 })); const t = tx(g, x, y + 5, n, ''); t.setAttribute('style', 'font:700 14px var(--f-body)'); s.append(g); tap(g, () => { if (!sag(n === 'ich' ? 'Das bin ich.' : `Das ist ${/Mutter|Oma|Schwester/.test(n) ? 'meine' : 'mein'} ${n}.`)) ctx.cap(n); }, n); return g; });
}

const ALLCOURSE = [
  {
    block: 2, title: 'Meine Familie', sub: 'A1 3',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Die Mutter von deiner Mutter ist deine …?',
        how: 'Lass den Familienbaum wachsen.',
        scene: ctx => {
          const s = board(ctx, 400, 210, 'Ein Baum, an dessen Ästen Blätter mit Namen erscheinen: oben Oma und Opa, in der Mitte Mutter und Vater, unten ich, Schwester und Bruder');
          s.append(sv('rect', { x: 0, y: 0, width: 400, height: 210, fill: '#1a2a4a' }), sv('rect', { x: 0, y: 198, width: 400, height: 12, fill: '#3f6a3c' }));
          const L = stammbaum(ctx, s);
          sbtn(ctx, 'Wachsen lassen', b => { b.disabled = true; [5, 4, 6, 2, 3, 0, 1].forEach((i, k) => ctx.later(() => L[i].setAttribute('opacity', 1), 300 + k * 350)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Oma', ok: 1 }, { t: 'Tante', fb: 'Die Tante ist die Schwester von Mutter oder Vater.' }, { t: 'Schwester', fb: 'Die Schwester steht neben dir im Baum.' }],
          ok: 'Oma und Opa heißen auch Großmutter und Großvater, zusammen: die Großeltern.' })
      },
      { id: 'a1', pts: 2,
        q: 'Zu jedem Wort gibt es ein Gegenstück. Was gehört zusammen?',
        how: 'Dreh die Karten um.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Fünf Karten in Blau; beim Antippen drehen sie sich und zeigen auf der roten Rückseite das weibliche Gegenstück');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          [['Vater', 'Mutter'], ['Bruder', 'Schwester'], ['Opa', 'Oma'], ['Onkel', 'Tante'], ['Sohn', 'Tochter']].forEach(([m, w], i) => { const x = 46 + i * 82, g = sv('g', { style: `transition:transform .5s;transform-origin:${x}px 65px` }), r = sv('rect', { x: x - 36, y: 30, width: 72, height: 70, rx: 8, fill: '#2d5fb4' }), t = tx(g, x, 70, m, ''); t.setAttribute('style', 'font:700 13px var(--f-body)'); g.insertBefore(r, t); s.append(g); let auf = 0;
            tap(g, () => { g.style.transform = 'scaleX(0)'; ctx.later(() => { auf = 1 - auf; r.setAttribute('fill', auf ? '#c0306a' : '#2d5fb4'); t.textContent = auf ? w : m; g.style.transform = ''; sag(auf ? w : m); }, 250); }, m); });
          return s;
        },
        ui: Task.match({
          pairs: [['der Vater', 'die Mutter'], ['der Bruder', 'die Schwester'], ['der Opa', 'die Oma'], ['der Onkel', 'die Tante'], ['der Sohn', 'die Tochter']],
          ok: 'Eltern sind Vater und Mutter. Geschwister sind Brüder und Schwestern.' })
      },
      { id: 'a2e', pts: 1, ein: 1,
        q: '„Das ist … Bruder Emil.“ Was passt?',
        how: 'Blättere im Fotoalbum.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Fotoalbum: Auf einer Seite ein Fahrrad mit dem Namen Emil, auf der anderen eine Gitarre mit dem Namen Mia');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }), sv('rect', { x: 60, y: 14, width: 300, height: 136, rx: 6, fill: '#7a2a3a' }), sv('rect', { x: 68, y: 20, width: 140, height: 124, fill: '#efe6cf' }), sv('rect', { x: 212, y: 20, width: 140, height: 124, fill: '#efe6cf' }));
          [['fahrrad', 'Emil', 138, 'Das ist mein Bruder Emil. Er fährt gern Fahrrad.'], ['gitarre', 'Mia', 282, 'Das ist meine Schwester Mia. Sie spielt Gitarre.']].forEach(([a, n, x, satz]) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 54, y: 30, width: 108, height: 80, fill: '#3a5a8a', stroke: '#fff', 'stroke-width': 4 })); ding(g, a, x, 70, 0.9); const t = tx(g, x, 132, n, 'ink'); t.setAttribute('style', 'font:italic 700 17px var(--f-body);fill:#2d3a8a'); s.append(g); tap(g, () => { if (!sag(satz)) ctx.cap(satz); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'mein', ok: 1 }, { t: 'meine', fb: 'meine passt zu die: meine Schwester.' }, { t: 'meinen', fb: 'Hier passt mein.' }],
          ok: 'der Bruder → mein Bruder · die Schwester → meine Schwester.' })
      },
      { id: 'a2', pts: 2,
        q: 'Ergänze: mein oder meine?',
        how: 'Tippe auf die Blätter im Baum.',
        scene: ctx => {
          const s = board(ctx, 400, 210, 'Der Familienbaum mit allen Namen; beim Antippen hört man „Das ist meine Mutter“ oder „Das ist mein Vater“');
          s.append(sv('rect', { x: 0, y: 0, width: 400, height: 210, fill: '#1a2a4a' }), sv('rect', { x: 0, y: 198, width: 400, height: 12, fill: '#3f6a3c' }));
          stammbaum(ctx, s).forEach(g => g.setAttribute('opacity', 1));
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: 'Das ist [[0]] Mutter.<br>Das ist [[1]] Opa.<br>Das sind [[2]] Eltern.',
          chips: [C('a', 'mein'), C('b', 'meine')], want: ['b', 'a', 'b'],
          ok: 'meine Mutter, mein Opa, meine Eltern: Im Plural heißt es immer meine.' })
      }
    ]
  },
  {
    block: 2, title: 'Wir, ihr, sie: Verben', sub: 'A1 3',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Wir … in Bergen. Was passt?',
        how: 'Dreh das Rad der Personen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Rad mit den Personen ich, du, er, wir, ihr, sie; daneben der Stamm wohn und die passende Endung');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#121a36' }));
          const P = [['ich', 'e'], ['du', 'st'], ['er · sie · es', 't'], ['wir', 'en'], ['ihr', 't'], ['sie · Sie', 'en']], C2 = ['#ff8a4c', '#5aa2ff', '#5fd17a', '#ff6f9f', '#a58bff', '#3cc8a0'];
          const rad = sv('g', { style: 'transition:transform .6s', transform: '' }); s.append(rad);
          P.forEach(([p], i) => { const a = i * Math.PI / 3; rad.append(sv('path', { d: `M100 85L${(100 + 70 * Math.cos(a - 0.52)).toFixed(1)} ${(85 + 70 * Math.sin(a - 0.52)).toFixed(1)}A70 70 0 0 1 ${(100 + 70 * Math.cos(a + 0.52)).toFixed(1)} ${(85 + 70 * Math.sin(a + 0.52)).toFixed(1)}Z`, fill: C2[i], 'fill-opacity': 0.35, stroke: C2[i] })); const t = tx(rad, 100 + 46 * Math.cos(a), 85 + 46 * Math.sin(a) + 4, p.split(' ')[0], 'sm'); t.setAttribute('style', 'font:700 13px var(--f-body)'); });
          s.append(sv('path', { d: 'M178 85l-12 -8v16Z', fill: '#ffc52e' }));
          const w = tx(s, 230, 92, '', '', 'start'); w.setAttribute('style', 'font:700 30px var(--f-body)'); const st = sv('tspan', { text: '' }), en = sv('tspan', { text: '' }); w.append(st, en);
          let k = 0; const set = v => { k = v; rad.style.transform = `rotate(${-v * 60}deg)`; rad.style.transformOrigin = '100px 85px'; st.textContent = P[v][0].split(' ')[0] + ' wohn'; en.textContent = P[v][1]; en.style.fill = C2[v]; };
          slider(ctx, { label: 'Person', min: 0, max: 5, step: 1, value: 0, fmt: v => P[v][0], on: set }); set(0);
          hoer(ctx, 'Hör zu', () => `${P[k][0].split(' ')[0]} wohn${P[k][1]}`);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'wohnen', ok: 1 }, { t: 'wohnt', fb: 'wohnt passt zu er, sie, es und ihr.' }, { t: 'wohnst', fb: 'wohnst passt zu du.' }],
          ok: 'wir wohnen, sie wohnen, Sie wohnen: Endung -en, wie in der Grundform.' })
      },
      { id: 'b1', pts: 2,
        q: 'Ergänze die Verben.',
        how: 'Hör zu, was Mia erzählt.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Haus mit erleuchteten Fenstern; in einem Fenster ein Fußball, in einem anderen Noten, in einem dritten ein Computer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#0c1534' })); sky(ctx, s, 20, 0, 0, 420, 60, 2);
          const h = haus(s, 210, 146, 2.6, { ohneTuer: true }); h.fenster.forEach(f => f.setAttribute('fill', '#ffe08a'));
          const N = sv('g', {}); [0, 1, 2].forEach(i => N.append(sv('ellipse', { cx: 180 + i * 9, cy: 68 - i * 3, rx: 3, ry: 2.3, fill: '#c0304a' }))); s.append(N); ding(s, 'ball', 243, 68, 0.22);
          loop(ctx, t => N.setAttribute('transform', `translate(0 ${(2 * Math.sin(t * 4)).toFixed(1)})`));
          hoer(ctx, 'Hör zu', 'Wir wohnen in Traunstein. Meine Schwester singt gern. Ihr spielt Fußball. Meine Eltern arbeiten viel.', 0.85);
          mitlesen(ctx, 'Wir wohnen in Traunstein. Meine Schwester singt gern. Ihr spielt Fußball. Meine Eltern arbeiten viel.');
          return s;
        },
        ui: SL({ sym: false,
          html: 'Wir [[0]] in Traunstein.<br>Meine Schwester [[1]] gern.<br>Ihr [[2]] Fußball.<br>Meine Eltern [[3]] viel.',
          chips: [C('a', 'wohnen'), C('b', 'singt'), C('c', 'spielt'), C('d', 'arbeiten'), C('e', 'wohnt'), C('f', 'singen')], want: ['a', 'b', 'c', 'd'],
          ok: 'wir wohn<b>en</b>, sie (die Schwester) sing<b>t</b>, ihr spiel<b>t</b>, sie (die Eltern) arbeit<b>en</b>.' })
      },
      { id: 'b2', pts: 2,
        q: '„sein“ ist ein besonderes Verb. Welche Form gehört zu welcher Person?',
        how: 'Tippe auf die Treppenstufen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Treppe mit fünf Stufen; auf jeder Stufe stehen Kinder: ich, du, er, auf den oberen Stufen wir und ihr zu zweit; beim Antippen erscheint die Form von sein');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#121a36' }));
          const KI = [[[42, 0.86, 4, { armR: 'locker' }]], [[34, 0.84, 3, { armL: 'tasche', tilt: -5 }]], [[40, 0.88, 0, { tilt: 4 }]], [[22, 0.83, 1, { armL: 'locker' }], [52, 0.86, 5, { armR: 'tasche', tilt: -3, feet: 0.6 }]], [[25, 0.85, 2, { armR: 'locker', tilt: 5 }], [55, 0.81, 6, { armL: 'tasche' }]]];
          [['ich', 'bin'], ['du', 'bist'], ['er', 'ist'], ['wir', 'sind'], ['ihr', 'seid']].forEach(([p, f], i) => { const x = 30 + i * 76, y = 170 - i * 22, g = sv('g', {}); g.append(sv('rect', { x, y, width: 76, height: 190 - y, fill: '#2a3560', stroke: '#3a4a80' })); KI[i].forEach(([dx, k, n, o]) => mensch(g, x + dx, y, k, n, o)); const t = tx(g, x + 38, y + 16, p, 'b'); t.setAttribute('style', 'font:700 15px var(--f-body)'); s.append(g); tap(g, () => { t.textContent = `${p} ${f}`; t.setAttribute('class', 'y'); sag(`${p} ${f}`); }, p); });
          return s;
        },
        ui: Task.match({
          pairs: [['ich', 'bin'], ['du', 'bist'], ['er, sie, es', 'ist'], ['wir', 'sind'], ['ihr', 'seid']],
          ok: 'ich bin, du bist, er ist, wir sind, ihr seid, sie sind. Diese Formen lernt man auswendig.' })
      }
    ]
  },
  {
    block: 2, title: 'Hobbys', sub: 'A1 3',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Hör zu: Was macht Lea gern?',
        how: 'Tippe auf „Hör zu“. Die Bilder sprechen auch.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Bildkarten: Fußball, Gitarre, Pinsel, Wellen und Fahrrad');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['ball', 'Fußball', 'Ich spiele Fußball.'], ['gitarre', 'Gitarre', 'Ich spiele Gitarre.'], ['pinsel', 'malen', 'Ich male.'], ['welle', 'schwimmen', 'Ich schwimme.'], ['fahrrad', 'Rad fahren', 'Ich fahre Fahrrad.']], { y: 70, b: 72 });
          hoer(ctx, 'Hör zu', 'Hallo, ich bin Lea. Ich male sehr gern.'); mitlesen(ctx, '„Hallo, ich bin Lea. Ich male sehr gern.“');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie malt gern.', ok: 1 }, { t: 'Sie schwimmt gern.', fb: 'Hör noch einmal: Ich male …' }, { t: 'Sie spielt gern Gitarre.', fb: 'Hör noch einmal: Ich male …' }],
          ok: '„Ich male gern.“ Mit gern sagst du, was dir Spaß macht.' })
      },
      { id: 'c1', pts: 2,
        q: 'spielen oder fahren?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Sechs Bildkarten: Fußball, Gitarre, Fahrrad, Auto, Zug und ein Stern');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['ball', 'Fußball', 'Fußball spielen'], ['gitarre', 'Gitarre', 'Gitarre spielen'], ['fahrrad', 'Fahrrad', 'Fahrrad fahren'], ['auto', 'Auto', 'Auto fahren'], ['zug', 'Zug', 'Zug fahren']], { y: 70, b: 72 });
          return s;
        },
        ui: Task.classify({ cats: ['spielen', 'fahren'],
          items: [{ t: 'Fußball', a: 0 }, { t: 'Gitarre', a: 0 }, { t: 'Karten', a: 0 }, { t: 'Fahrrad', a: 1 }, { t: 'Ski', a: 1 }, { t: 'Skateboard', a: 1 }],
          ok: 'Fußball, Gitarre, Karten spielen · Fahrrad, Ski, Skateboard fahren. Achtung: du fährst, er fährt.' })
      },
      { id: 'c2', pts: 2,
        q: 'Lies, was Lea schreibt. Richtig oder falsch?',
        how: 'Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Eine Pinnwand mit einem Pinsel, einem Fußball und einem Fahrrad');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 80, fill: '#8a6a48' }));
          const D = [['pinsel', 90], ['ball', 210], ['fahrrad', 330]].map(([a, x], i) => [ding(s, a, x, 40, 0.8), x, i]);
          loop(ctx, t => D.forEach(([g, x, i]) => g.setAttribute('transform', `translate(${x} ${(40 + 4 * Math.sin(t * 2 + i)).toFixed(1)}) rotate(${(5 * Math.sin(t * 1.5 + i)).toFixed(1)}) scale(0.8)`)));
          deText(ctx, ['Ich heiße Lea. Ich male sehr gern.', 'Ich spiele auch gern Fußball.', 'Ich lese nicht so gern.', 'Am Wochenende fahre ich mit meinem Bruder Fahrrad.']);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Lea malt gern.', a: 0 }, { t: 'Lea spielt nicht gern Fußball.', a: 1, fb: 'Sie spielt auch gern Fußball.' }, { t: 'Lea liest sehr gern.', a: 1, fb: 'Sie liest nicht so gern.' }, { t: 'Lea fährt am Wochenende Fahrrad.', a: 0 }],
          ok: 'sehr gern – gern – nicht so gern – nicht gern: So sagst du, wie sehr du etwas magst.' })
      }
    ]
  },
  {
    block: 2, title: 'Die Woche', sub: 'A1 3',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Welcher Tag kommt nach Mittwoch?',
        how: 'Dreh das Wochenrad.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Rad mit den sieben Wochentagen; ein Zeiger zeigt auf den gewählten Tag');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#121a36' }));
          const T = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
          const R = T.map((d, i) => { const a = i * 2 * Math.PI / 7 - Math.PI / 2, x = 210 + 120 * Math.cos(a), y = 92 + 66 * Math.sin(a), t = tx(s, x, y + 5, d, i > 4 ? 'y' : ''); t.setAttribute('style', 'font:700 14px var(--f-body)'); return t; });
          const z = sv('path', { d: 'M0 0L0 -50', stroke: '#ffc52e', 'stroke-width': 4, 'stroke-linecap': 'round' }); const zg = sv('g', { transform: 'translate(210 92)' }); zg.append(z, sv('circle', { r: 6, fill: '#ffc52e' })); s.append(zg);
          ctx.reveal = () => R[3].style.fill = '#5fd17a';
          slider(ctx, { label: 'Tag', min: 0, max: 2, step: 1, value: 0, fmt: v => T[v], on: v => { z.setAttribute('transform', `rotate(${v * 360 / 7}) scale(1 0.7)`); sag(T[v], 0.85); R.forEach((r, i) => r.style.textDecoration = i === v ? 'underline' : ''); } }); z.setAttribute('transform', 'scale(1 0.7)');
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Donnerstag', ok: 1 }, { t: 'Dienstag', fb: 'Der Dienstag kommt vor dem Mittwoch.' }, { t: 'Freitag', fb: 'Der Freitag kommt nach dem Donnerstag.' }],
          ok: 'Montag, Dienstag, Mittwoch, Donnerstag, Freitag; dann das Wochenende: Samstag und Sonntag.' })
      },
      { id: 'd1', pts: 2,
        q: 'Die Namen der Tage sind sehr alt. Woher kommen sie?',
        how: 'Tippe auf die Bilder am Himmel.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Himmel mit Sonne, Mond, einem Gewitter mit Blitz und einem Stern; beim Antippen leuchten sie auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: linDef(s, gid('w'), '#0c1534', '#3a4a80') })); sky(ctx, s, 26, 0, 0, 420, 170, 6);
          const so = ding(s, 'sonne', 60, 70, 1.1), mo = sv('path', { d: 'M150 50a22 22 0 1 0 18 36a17 17 0 1 1-18-36Z', fill: '#eef2c8' }); s.append(mo);
          const wo = ding(s, 'wolke', 260, 56, 1.1), bl = sv('path', { d: 'M262 76l-10 22h10l-6 20 20-28h-11l8-14Z', fill: '#ffd75e', opacity: 0.2 }); s.append(bl);
          const st = ding(s, 'stern', 360, 70, 0.7);
          const T = [[so, 'Sonntag: der Tag der Sonne.'], [mo, 'Montag: der Tag des Mondes.'], [wo, 'Donnerstag: der Tag des Donnergottes Donar. Im Norden hieß er Thor.'], [st, 'Freitag: der Tag der Göttin Frija.']];
          T.forEach(([g, c]) => tap(g, () => { ctx.cap(c); sag(c); if (g === wo) play(ctx, 0.8, k => bl.setAttribute('opacity', (k < 0.5 ? 1 : 0.2).toFixed(1))); }, c.split(':')[0]));
          ['Sonntag', 'Montag', 'Donnerstag', 'Freitag'].forEach((d, i) => tx(s, [60, 160, 264, 360][i], 150, d, 'dim sm'));
          return s;
        },
        ui: Task.match({
          pairs: [['Sonntag', 'die Sonne'], ['Montag', 'der Mond'], ['Mittwoch', 'die Mitte der Woche'], ['Donnerstag', 'Donar, der Gott des Donners'], ['Freitag', 'Frija, eine Göttin']],
          ok: 'Die alten Germanen gaben den Tagen Namen von Sonne, Mond und Göttern. Auch im Englischen leben sie weiter: Thursday ist Thors Tag.' })
      },
      { id: 'd2', pts: 2,
        q: 'am, um oder im? Ergänze.',
        how: 'Tippe auf den Kalender, die Uhr und die Sonne.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein Kalenderblatt, eine Uhr und eine Sommersonne; beim Antippen hört man am Montag, um acht Uhr, im Sommer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          const K = sv('g', {}); K.append(sv('rect', { x: 40, y: 30, width: 90, height: 84, rx: 8, fill: '#eef2fb' }), sv('rect', { x: 40, y: 30, width: 90, height: 24, rx: 8, fill: '#c0304a' })); const kt = tx(K, 85, 94, 'Montag', 'ink'); kt.setAttribute('style', 'font:700 16px var(--f-body)'); s.append(K);
          const U = ding(s, 'uhr', 210, 72, 1.2), So = ding(s, 'sonne', 330, 72, 1.3);
          [[K, 'am Montag'], [U, 'um acht Uhr'], [So, 'im Sommer']].forEach(([g, w]) => tap(g, () => { ctx.cap(w); sag(w); }, w));
          loop(ctx, t => So.setAttribute('transform', `translate(330 72) rotate(${(t * 20).toFixed(0)}) scale(1.3)`));
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: '[[0]] Montag habe ich Sport.<br>[[1]] Wochenende besuche ich meine Oma.<br>Die Schule beginnt [[2]] acht Uhr.<br>[[3]] Sommer schwimmen wir im See.',
          chips: [C('a', 'Am'), C('c', 'um'), C('d', 'Im')], want: ['a', 'a', 'c', 'd'],
          ok: 'am Montag, am Wochenende · um acht Uhr · im Sommer, im Dezember.' })
      }
    ]
  },
  {
    block: 2, title: 'Max und Moritz', sub: 'A1 3',
    steps: [
      { id: 'm1', pts: 2,
        q: 'Max und Moritz: zwei Jungen aus einem berühmten Buch von 1865. In der Geschichte gibt es auch Onkel Fritz. Was ist ein Onkel?',
        how: 'Tippe auf Max, Moritz und das Fenster.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Dorf: vorn stehen Max und Moritz, zwei Jungen in Jacke und Kniehose; im Fenster eines Hauses schaut Onkel Fritz heraus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('w'), '#8ab8e8', '#eef2e0') }), sv('path', { d: 'M0 122 Q210 116 420 122 V150 H0Z', fill: '#7a9a4a' }));
          const H = haus(s, 310, 124, 2.1, { ohneTuer: false }); fensterBueste(s, 271.2, 61, 25.2, 25.2, 0.23, '#eef2fb', { coat: '#5a4a3a', hairC: '#c8c8c8', skin: '#ecc4a4' });
          const MM = maxMoritz(s, [116, 138, 1.9], [168, 134, 1.85]);
          [['max', 'Das ist Max.'], ['moritz', 'Das ist Moritz.']].forEach(([n, z]) => tap(MM[n], () => { sag(z); ctx.cap(z); }, n));
          tap(H, () => { sag('Das ist Onkel Fritz.'); ctx.cap('Das ist Onkel Fritz.'); }, 'Onkel Fritz');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Bruder von Mutter oder Vater', ok: 1 }, { t: 'der Vater von Mutter oder Vater', fb: 'Das ist der Opa.' }, { t: 'der Sohn von Onkel oder Tante', fb: 'Das ist der Cousin.' }],
          ok: 'Die Schwester von Mutter oder Vater ist die Tante. Max und Moritz kommen in DaZ noch öfter vor – bis B2.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
