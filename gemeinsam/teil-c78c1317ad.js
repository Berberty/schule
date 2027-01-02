'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 0, title: 'Mohammed und der Koran', sub: 'E7 1',
    steps: [
      { id: 'n1a1e', pts: 1, ein: 1,
        q: 'Bring die Stationen im Leben Mohammeds in die richtige Reihenfolge.',
        how: 'Fahre über die Zeitleiste.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Zeitleiste von 570 bis 632 mit vier Marken und einer Karte mit Mekka und Medina');
          s.append(sv('path', { d: 'M30 100H390', stroke: '#5058b0', 'stroke-width': 4 }));
          const E = [[570, 'Geburt in Mekka'], [610, 'erste Offenbarung'], [622, 'Auswanderung nach Medina'], [632, 'Tod in Medina']];
          const X = j => 30 + (j - 570) / 62 * 360;
          const G = E.map(([j, t], i) => { const g = sv('g', { opacity: 0.2 }); g.append(sv('circle', { cx: X(j), cy: 100, r: 8, fill: FARB[i] })); tx(g, X(j), 128, String(j), 'y sm'); tx(g, [22, 262, 332, 412][i], i === 2 ? 152 : 74, t, 'sm', ['start', 'middle', 'middle', 'end'][i]); s.append(g); return [g, j]; });
          const z = sv('path', { d: 'M0 86v28', stroke: '#eef2fb', 'stroke-width': 3 }); s.append(z);
          const set = v => { const j = 570 + v; z.setAttribute('transform', `translate(${X(j).toFixed(1)} 0)`); G.forEach(([g, jj]) => g.setAttribute('opacity', jj <= j ? 1 : 0.2)); ctx.cap(j >= 622 && j < 632 ? 'Mit der Auswanderung (Hidschra) 622 beginnt die islamische Zeitrechnung.' : j === 632 ? 'Mohammed wird etwa 62 Jahre alt.' : ''); };
          slider(ctx, { label: 'Jahr', min: 0, max: 62, step: 1, value: 0, fmt: v => String(570 + v), on: set }); set(0);
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('g', 'Geburt in Mekka'), C('o', 'erste Offenbarung in einer Höhle'), C('h', 'Auswanderung nach Medina'), C('t', 'Tod in Medina')], want: ['g', 'o', 'h', 't'],
          ok: 'Muslime sehen in Mohammed den letzten Propheten. Bilder von ihm sind im Islam unüblich, darum zeigt dieser Lernpfad keine.' })
      },
      { id: 'n1a1', pts: 2,
        q: 'Was ist was? Ordne zu.',
        how: 'Blättere im Buch.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Buchständer mit einem aufgeschlagenen Buch, verziert mit einem Sternmuster');
          s.append(sv('path', { d: 'M150 150L270 90M270 150L150 90', stroke: '#8a5a2c', 'stroke-width': 8 }));
          s.append(sv('path', { d: 'M210 96C190 84 150 84 130 92V40C150 32 190 32 210 44Z', fill: '#efe2c0', stroke: '#b89a5a', 'stroke-width': 2 }), sv('path', { d: 'M210 96C230 84 270 84 290 92V40C270 32 230 32 210 44Z', fill: '#efe2c0', stroke: '#b89a5a', 'stroke-width': 2 }));
          stern8(s, 170, 64, 12, '#2f6a5a'); stern8(s, 250, 64, 12, '#2f6a5a');
          const z = tx(s, 210, 166, '', 'y sm'); let n = 0;
          sbtn(ctx, 'Blättern', () => { n = n % 114 + 1; z.textContent = 'Sure ' + n + ' von 114'; });
          return s;
        },
        ui: Task.match({
          pairs: [['Koran', 'für Muslime Gottes Wort, Mohammed auf Arabisch offenbart'], ['Sure', 'einer der 114 Abschnitte des Korans'], ['Sunna', 'das Vorbild Mohammeds in Worten und Taten'], ['Hadith', 'ein einzelner überlieferter Bericht darüber']],
          ok: 'Koran und Sunna sind zusammen die wichtigsten Quellen für die Glaubenspraxis.' })
      },
      { id: 'n1a2', pts: 2,
        q: 'Fast jede Sure beginnt mit den Worten „Im Namen Gottes, des Barmherzigen, des Gnädigen“. Was sagt das über das Gottesbild?',
        how: 'Lass die Zierleiste wachsen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Zierleiste aus Sternen, die sich von der Mitte nach außen ausbreitet');
          s.append(sv('rect', { x: 20, y: 40, width: 380, height: 70, rx: 8, fill: '#13224a', stroke: '#e0b44a', 'stroke-width': 2 }));
          const S = []; for (let i = 0; i < 9; i++) { const g = stern8(s, 50 + i * 40, 75, 12, '#e0b44a'); g.setAttribute('opacity', 0); S.push([g, Math.abs(i - 4)]); }
          sbtn(ctx, 'Wachsen lassen', b => { b.disabled = true; S.forEach(([g, d]) => ctx.later(() => g.setAttribute('opacity', 1), REDUCED ? 0 : d * 250)); ctx.cap('Diese Formel heißt Basmala. Muslime sprechen sie auch vor dem Essen oder einer Reise.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gott wird zuerst als der Barmherzige angesprochen.', ok: 1 }, { t: 'Gott wird vor allem als strenger Richter gefürchtet.', fb: 'Die ersten Worte nennen gerade nicht das Strafen, sondern das Erbarmen.' }, { t: 'Die Formel ist nur ein Titel ohne Bedeutung.', fb: 'Sie steht 113-mal am Anfang einer Sure und wird im Alltag oft gesprochen.' }],
          ok: 'Auch Juden und Christen nennen Gott barmherzig. Hier zeigt sich eine erste gemeinsame Wurzel.' })
      },
      { id: 'n1a3', pts: 2,
        q: 'Für Muslime ist der Koran Gottes Wort. Wie verhältst du dich respektvoll, auch wenn du selbst nicht daran glaubst?',
        how: 'Leg das Buch an seinen Platz.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Bücherregal mit einem erhöhten, eigenen Platz für ein besonderes Buch');
          s.append(sv('rect', { x: 60, y: 30, width: 300, height: 110, fill: '#5a3a1a' }), sv('path', { d: 'M60 90H360', stroke: '#3a2410', 'stroke-width': 6 }));
          for (let i = 0; i < 8; i++) s.append(sv('rect', { x: 80 + i * 16, y: 98, width: 12, height: 40, fill: FARB[i % 6] }));
          const buch = sv('rect', { x: -16, y: -22, width: 32, height: 44, rx: 3, fill: '#2f6a5a', stroke: '#e0b44a', 'stroke-width': 2 }), g = sv('g', {}); g.append(buch); s.append(g);
          stern8(g, 0, 0, 7, '#e0b44a');
          const set = k => g.setAttribute('transform', `translate(${lerp(110, 280, k).toFixed(1)} ${lerp(150, 60, k).toFixed(1)})`); set(0);
          sbtn(ctx, 'An seinen Platz', b => { b.disabled = true; play(ctx, 1, set, () => ctx.cap('Viele Muslime bewahren den Koran erhöht auf und legen ihn nicht auf den Boden.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich achte die Überzeugung und mache mich nicht lustig.', ok: 1 }, { t: 'Ich muss selbst daran glauben, sonst bin ich respektlos.', fb: 'Respekt heißt nicht, die Überzeugung zu teilen, sondern sie zu achten.' }, { t: 'Was ich nicht glaube, muss ich auch nicht achten.', fb: 'Umgekehrt erwartest du auch Respekt für das, was dir wichtig ist.' }],
          ok: 'Das gilt für jede Religion: Man darf Fragen stellen und anderer Meinung sein, ohne andere herabzusetzen.' })
      }
    ]
  },
  {
    block: 0, title: 'Die fünf Säulen', sub: 'E7 1',
    steps: [
      { id: 'n1b1e', pts: 1, ein: 1,
        q: 'Fünf Pflichten tragen das Leben eines Muslims wie Säulen ein Dach. Ordne zu.',
        how: 'Stell die Säulen auf.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Dach, das von fünf Säulen getragen wird');
          s.append(sv('rect', { x: 0, y: 160, width: 420, height: 20, fill: '#2a2a3a' }));
          const dach = sv('path', { d: 'M40 50L210 14L380 50Z', fill: '#e0b44a' }); s.append(dach);
          const N = ['Schahada', 'Salat', 'Zakat', 'Saum', 'Haddsch'];
          const P = N.map((n, i) => { const g = sv('g', {}), x = 70 + i * 70; g.append(sv('rect', { x: x - 12, y: 54, width: 24, height: 106, fill: '#9aa6c4' })); tx(g, x, 176, n, 'sm'); s.append(g); return g; });
          const set = k => { P.forEach((g, i) => g.setAttribute('transform', `translate(0 ${(120 * (1 - clamp(k * 5 - i, 0, 1))).toFixed(1)})`)); dach.setAttribute('transform', `translate(0 ${(k < 1 ? -10 : 0)})`); };
          set(0);
          sbtn(ctx, 'Aufstellen', b => { b.disabled = true; play(ctx, 1.6, set, () => ctx.cap('Fünf Säulen tragen das Dach.')); });
          return s;
        },
        ui: Task.match({
          pairs: [['Schahada', 'Glaubensbekenntnis: Es gibt keinen Gott außer Gott, und Mohammed ist sein Gesandter.'], ['Salat', 'Gebet fünfmal am Tag'], ['Zakat', 'Abgabe für Bedürftige'], ['Saum', 'Fasten im Monat Ramadan'], ['Haddsch', 'Pilgerfahrt nach Mekka']],
          ok: 'Kinder, Kranke, Reisende und alte Menschen sind von manchen Pflichten befreit, etwa vom Fasten.' })
      },
      { id: 'n1b1', pts: 2,
        q: 'Muslime auf der ganzen Welt beten in dieselbe Richtung: zur Kaaba in Mekka. In welche Richtung beten sie in Bayern, und was drückt das aus?',
        how: 'Dreh den Kompass.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Kompass; eine Nadel zeigt nach Südosten in Richtung Mekka');
          const cx = 140, cy = 96; s.append(sv('circle', { cx, cy, r: 76, fill: '#1b1070', stroke: '#8f9cc0', 'stroke-width': 3 }));
          [['N', 0], ['O', 90], ['S', 180], ['W', 270]].forEach(([n, a]) => tx(s, cx + 60 * Math.sin(a * Math.PI / 180), cy - 60 * Math.cos(a * Math.PI / 180) + 5, n, 'sm'));
          const nad = sv('path', { d: 'M0 -58L7 0L0 10L-7 0Z', fill: '#e0b44a' }); s.append(nad);
          kaaba(s, 330, 100, 1.1); tx(s, 330, 170, 'Kaaba in Mekka', 'dim sm');
          const set = v => { nad.setAttribute('transform', `translate(${cx} ${cy}) rotate(${v})`); ctx.cap(v === 135 ? 'Südosten: Hier liegt Mekka, von Bayern aus gesehen.' : ''); };
          slider(ctx, { label: 'Richtung', min: 0, max: 360, step: 45, value: 0, fmt: v => ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten', 'Norden'][v / 45], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nach Südosten, alle zum selben Ort: Das drückt Einheit aus.', ok: 1 }, { t: 'Nach Norden zum Polarstern: Das drückt Beständigkeit aus.', fb: 'Dreh den Kompass: Mekka liegt von hier aus im Südosten.' }, { t: 'Jeder, wohin er will: Das drückt Freiheit aus.', fb: 'Für das Pflichtgebet gibt es eine feste Gebetsrichtung, die Qibla.' }],
          ok: 'In jeder Moschee zeigt eine Nische in der Wand, der Mihrab, die Gebetsrichtung an.' })
      },
      { id: 'n1b2', pts: 2,
        q: 'Wer ein Jahr lang mehr als eine bestimmte Summe gespart hat, gibt 2,5 % seines Ersparten als Zakat. Wie viel sind 2,5 % von 400 €?',
        how: 'Teile das Ersparte in 40 gleiche Teile.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Stapel aus 40 Münzen; eine davon wird hervorgehoben');
          fachMarke(s, 6, 6, 'Mathematik 6 · Prozent');
          const M = []; for (let i = 0; i < 40; i++) M.push(muenze(s, 70 + (i % 10) * 30, 50 + Math.floor(i / 10) * 30, 11));
          const set = v => { M.forEach((m, i) => m.setAttribute('opacity', v && i !== 39 ? 0.35 : 1)); if (v) M[39].firstChild.setAttribute('fill', '#5fd17a'); else M[39].firstChild.setAttribute('fill', '#e0b44a'); ctx.cap(v ? 'Ein Teil von 40 geht an Bedürftige.' : '400 € als 40 Münzen zu je …'); };
          slider(ctx, { label: 'Teile', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? '1 von 40' : 'alle 40', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'Zakat', post: '€', v: 10, tol: 0, nopm: true, diag: v => v === 100 ? 'Das wären 25 %. Gesucht sind 2,5 %.' : v === 1 ? 'Das wäre 0,25 %.' : v === 40 ? 'Das ist die Zahl der Teile, nicht ein Teil.' : null,
          ok: `${Z('2,5 % = ' + F('1', '40') + ', also ' + F('400 €', '40') + ' = 10 €')}. Die Zakat versteht sich nicht als Almosen nach Laune, sondern als Pflicht gegenüber den Armen.` })
      },
      { id: 'n1b3', pts: 2,
        q: 'Der islamische Kalender richtet sich nach dem Mond: Ein Jahr hat 354 Tage. Um wie viele Tage beginnt der Ramadan deshalb jedes Jahr früher?',
        how: 'Lass die Jahre vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Jahreskreis; ein Mondzeichen für den Ramadan wandert jedes Jahr ein Stück zurück');
          fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          const cx = 150, cy = 104, r = 54; s.append(sv('circle', { cx, cy, r, fill: 'none', stroke: '#5058b0', 'stroke-width': 10 }));
          ['Jan', 'Apr', 'Jul', 'Okt'].forEach((m, i) => { const a = i * Math.PI / 2 - Math.PI / 2; tx(s, cx + 76 * Math.cos(a), cy + 68 * Math.sin(a) + 4, m, 'dim sm'); });
          const mond = sv('path', { d: 'M0 -10A10 10 0 1 0 0 10A13 13 0 0 1 0 -10Z', fill: '#fff4c8' }); s.append(mond);
          const lbl = tx(s, 320, 100, '', 'y');
          const set = v => { const tag = (60 - 11 * v + 365 * 3) % 365, a = tag / 365 * 2 * Math.PI - Math.PI / 2; mond.setAttribute('transform', `translate(${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)})`); lbl.textContent = 'Jahr ' + (v + 1); ctx.cap(v === 8 ? 'In gut 33 Jahren wandert der Ramadan einmal durch alle Jahreszeiten.' : ''); };
          slider(ctx, { label: 'Jahre', min: 0, max: 8, step: 1, value: 0, fmt: v => '+' + v, on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'früher', post: 'Tage', v: 11, tol: 0, nopm: true, diag: v => v === 719 ? 'Hier wurde addiert. Gesucht ist der Unterschied.' : v === 12 ? 'Rechne mit 365 Tagen für das Sonnenjahr.' : null,
          ok: `${Z('365 − 354 = 11')}. Im Sommer fasten heißt in Deutschland: von etwa 3 Uhr morgens bis nach 21 Uhr nichts essen und trinken.` })
      },
      { id: 'n1b4', pts: 2,
        q: 'Auf der Pilgerfahrt umrunden Millionen Menschen die Kaaba in schlichter Kleidung. Alle Männer tragen die gleichen zwei weißen Tücher. Was soll das zeigen?',
        how: 'Schau den Pilgern zu.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Die Kaaba von oben; viele weiße und einige dunkle Punkte umkreisen sie');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#d8d0c0' }));
          const P = []; const r = RND(9); for (let i = 0; i < 70; i++) { const c = sv('circle', { r: 3.2, fill: i % 3 ? '#fff' : '#4a4f66', stroke: '#9a9a9a', 'stroke-width': 0.6 }); s.append(c); P.push([c, 40 + r() * 50, r() * 2 * Math.PI, 0.95 + r() * 0.2]); }
          s.append(sv('rect', { x: 192, y: 77, width: 36, height: 36, fill: '#14141c' }), sv('path', { d: 'M192 89h36', stroke: '#e0b44a', 'stroke-width': 3 }));
          const z = tx(s, 360, 30, '', 'ink sm'); let t = 0;
          ctx.add({ tick(dt) { t += REDUCED ? 0 : dt; P.forEach(([c, rr, a0, w]) => { const a = a0 - t * w; c.setAttribute('cx', (210 + rr * Math.cos(a)).toFixed(1)); c.setAttribute('cy', (95 + rr * 0.8 * Math.sin(a)).toFixed(1)); }); z.textContent = 'Runde ' + Math.min(7, 1 + Math.floor(t / 6)); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Vor Gott sind alle gleich, ob reich oder arm.', ok: 1 }, { t: 'Weiß ist die Farbe der Reichen und Mächtigen.', fb: 'Gerade umgekehrt: Man soll Reiche und Arme nicht unterscheiden können.' }, { t: 'Weiß ist in der Hitze bequemer beim Laufen.', fb: 'Die Kleidung hat eine tiefere Bedeutung.' }],
          ok: 'Siebenmal wird die Kaaba umrundet. Wer die Pilgerfahrt gemacht hat, wird oft mit Hadschi oder Hadscha angesprochen.' })
      }
    ]
  },
  {
    block: 0, title: 'Richtungen und gemeinsame Wurzeln', sub: 'E7 1',
    steps: [
      { id: 'n1c1e', pts: 1, ein: 1,
        q: 'In einem Verein stirbt der Gründer. Die einen sagen: Die Mitglieder sollen den Nachfolger wählen. Die anderen sagen: Sein nächster Verwandter soll ihn führen. Was kann aus so einem Streit werden?',
        how: 'Lass den Baum wachsen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Baumstamm, der sich in zwei Äste teilt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#1b2a52' }));
          const st = sv('path', { d: 'M200 140V96', stroke: '#8a5a2c', 'stroke-width': 16, 'stroke-linecap': 'round' }); s.append(st);
          const A = [['M200 98Q150 70 110 40', 'gewählt'], ['M200 98Q250 70 300 40', 'Verwandter']].map(([d, t], i) => { const g = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); g.append(sv('path', { d, fill: 'none', stroke: '#8a5a2c', 'stroke-width': 10, 'stroke-linecap': 'round' }), sv('circle', { cx: i ? 300 : 110, cy: 36, r: 22, fill: '#3f8a4f' })); tx(g, i ? 300 : 110, 74, t, 'b sm'); s.append(g); return g; });
          slider(ctx, { label: 'Zeit', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'Jahre später' : 'heute', on: v => { A.forEach(g => g.setAttribute('opacity', v)); ctx.cap(v ? 'Aus einer Gemeinschaft werden zwei Richtungen mit gemeinsamer Wurzel.' : 'Noch ist es ein Stamm.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Gemeinschaft teilt sich in getrennte Richtungen.', ok: 1 }, { t: 'Gar nichts, so ein Streit ist schnell vergessen.', fb: 'Lass die Zeit laufen: Der Streit prägt die Gemeinschaft für lange.' }, { t: 'Der Verein muss sich auflösen.', fb: 'Beide Gruppen machen weiter, nur getrennt.' }],
          ok: 'Genau so ein Streit um die Nachfolge Mohammeds steht am Anfang der islamischen Richtungen.' })
      },
      { id: 'n1c1', pts: 2,
        q: 'Nach Mohammeds Tod stritt man, wer die Gemeinschaft führen soll. Daraus entstanden nach und nach Richtungen. Ordne zu.',
        how: 'Lass den Baum wachsen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Stamm teilt sich in zwei Äste, Sunniten und Schiiten; vom Ast der Schiiten zweigt später der Ast der Aleviten ab');
          s.append(sv('rect', { x: 0, y: 170, width: 420, height: 20, fill: '#2a1e18' }));
          const A = [['M210 170V110', 18, '#8a5a2c'], ['M210 112C200 80 150 60 100 40', 14, '#5aa2ff'], ['M210 112C215 80 240 60 270 30', 7, '#a58bff'], ['M231 70C243 56 290 62 340 70', 5, '#5fd17a']].map(([d, w, c]) => { const p = sv('path', { d, stroke: c, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round' }); s.append(p); const L = p.getTotalLength(); p.setAttribute('stroke-dasharray', L); p.setAttribute('stroke-dashoffset', L); return [p, L]; });
          const T = [tx(s, 90, 30, 'Sunniten', 'b sm'), tx(s, 270, 20, 'Schiiten', 'sm'), tx(s, 360, 62, 'Aleviten', 'sm'), tx(s, 340, 92, 'später, in Anatolien', 'dim sm')]; T.forEach(t => t.setAttribute('opacity', 0));
          tx(s, 238, 118, '632', 'y sm');
          sbtn(ctx, 'Wachsen', b => { b.disabled = true; play(ctx, 1.8, k => A.forEach(([p, L], i) => p.setAttribute('stroke-dashoffset', (L * (1 - clamp(i === 3 ? k * 4 - 3 : k * 2 - (i ? 1 : 0), 0, 1))).toFixed(1))), () => { T.forEach(t => t.setAttribute('opacity', 1)); ctx.cap('Ein gemeinsamer Stamm, verschiedene Äste.'); }); });
          return s;
        },
        ui: Task.match({
          pairs: [['Sunniten', 'die große Mehrheit der Muslime weltweit'], ['Schiiten', 'sehen in Ali, Mohammeds Vetter und Schwiegersohn, den rechtmäßigen Nachfolger'], ['Aleviten', 'beten im Cem-Haus, Frauen und Männer gemeinsam, mit Musik']],
          ok: 'In Deutschland leben auch viele Aleviten, meist mit Wurzeln in der Türkei. Nicht alle Aleviten verstehen sich selbst als Muslime.' })
      },
      { id: 'n1c2', pts: 2,
        q: 'Viele Gestalten kommen in Bibel und Koran vor. Wie heißen sie im Koran?',
        how: 'Zünde die drei Lichter an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Lampen, die alle an derselben Flamme entzündet werden');
          const N = ['Judentum', 'Christentum', 'Islam'];
          const L = N.map((n, i) => { const x = 90 + i * 120, l = lampe(s, x, 80, 1.3); tx(s, x, 150, n, 'sm'); return l; });
          sbtn(ctx, 'Anzünden', b => { b.disabled = true; L.forEach((l, i) => ctx.later(() => l.glow.setAttribute('opacity', 1), REDUCED ? 0 : i * 400)); ctx.cap('Alle drei berufen sich auf Abraham.'); });
          return s;
        },
        ui: Task.match({
          pairs: [['Abraham', 'Ibrahim'], ['Mose', 'Musa'], ['Maria', 'Maryam'], ['Jesus', 'Isa']],
          ok: 'Eine ganze Sure trägt den Namen Maryam. Jesus gilt im Islam als großer Prophet, aber nicht als Sohn Gottes. Das ist ein wichtiger Unterschied.' })
      },
      { id: 'n1c3', pts: 2,
        q: 'Welche Aussage aus dem Koran passt zu welchem Gedanken? (Eigene Wiedergabe.)',
        how: 'Tippe auf die Sterne.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Sterne, die sich zu einem gemeinsamen Muster verbinden');
          const P = [[90, 60], [330, 60], [90, 130], [330, 130]];
          const lin = sv('path', { d: 'M90 60L330 130M330 60L90 130M90 60H330M90 130H330', stroke: '#e0b44a', 'stroke-width': 1.5, opacity: 0 }); s.append(lin);
          const T = ['Glaubensfreiheit', 'Wert des Lebens', 'Vielfalt', 'Würde'];
          const SU = ['Sure 2,256', 'Sure 5,32', 'Sure 49,13', 'Sure 17,70'];
          let n = 0; P.forEach(([x, y], i) => { const g = stern8(s, x, y, 16, '#e0b44a', '#13224a'); tx(s, x, y + 32, SU[i], 'b sm'); tap(g, () => { n++; ctx.cap(SU[i] + ': ' + T[i]); if (n >= 4) lin.setAttribute('opacity', 1); }, T[i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['nach Sure 2,256', 'Im Glauben gibt es keinen Zwang.'], ['nach Sure 5,32 (an die Kinder Israels)', 'Wer ein einziges Leben rettet, ist, als hätte er alle Menschen gerettet.'], ['nach Sure 49,13', 'Gott schuf Völker, damit sie einander kennenlernen.'], ['nach Sure 17,70', 'Gott hat den Menschen Würde verliehen.']],
          ok: 'Wichtig: Der Koran richtet den Satz aus 5,32 ausdrücklich als Vorschrift an die Kinder Israels, und er steht ganz ähnlich schon im jüdischen Talmud. Gleich danach folgt 5,33 mit harten Strafen (siehe Station 4). Wer 5,32 zitiert, sollte beides kennen. Glaubensfreiheit und Würde stehen im Grundgesetz (Art. 4 und Art. 1).' })
      },
      { id: 'n1c6', pts: 2,
        q: 'Nach Sure 5,21 sagt Mose zu den Kindern Israels: „Betretet das heilige Land, das Gott euch bestimmt hat.“ Nach Sure 17,104 heißt es: „Wohnt in dem Land.“ (Eigene Wiedergabe.) Was folgt daraus?',
        how: 'Führe das Volk ins Land.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Gruppe von Figuren zieht aus der Wüste in ein grünes Land mit Hügeln');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#c8a87a' }), sv('path', { d: 'M230 170V120Q280 80 330 110T420 100V170Z', fill: '#4f8f3f' }), sv('path', { d: 'M230 130H420', stroke: '#2f66c4', 'stroke-width': 0 }));
          tx(s, 330, 30, 'das heilige Land', 'ink sm'); tx(s, 90, 30, 'Wüste', 'ink sm');
          const G = sv('g', {}); s.append(G); [[0, 0], [30, -8], [56, 3], [86, -6], [20, 9], [70, 10]].forEach(([x, y], i) => figurSeite(G, x, y, FARB[i], 1.25, 'geht', { antik: { rock: ['#c8a878', '#a87850', '#e0d4b8', '#8a6a4a', '#b89a6a', '#d8c098'][i], umhang: i % 2 ? '#5a4a3a' : 0, bart: i % 3 === 0 ? '#3a2a1a' : 0 } }));
          const set = k => G.setAttribute('transform', `translate(${lerp(20, 290, k).toFixed(1)} 148)`); set(0);
          sbtn(ctx, 'Ins Land ziehen', b => { b.disabled = true; play(ctx, 1.6, set, () => ctx.cap('Im Koran spricht Gott das Land den Kindern Israels zu.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Koran verbindet hier das Volk Israel mit dem heiligen Land.', ok: 1 }, { t: 'Im Koran kommt das Volk Israel nicht vor.', fb: 'Die Kinder Israels werden im Koran sehr oft genannt, Mose ist einer der wichtigsten Propheten.' }, { t: 'Der Koran spricht das Land ausschließlich den Muslimen zu.', fb: 'Lies die beiden Stellen noch einmal: Sie sind an die Kinder Israels gerichtet.' }],
          ok: 'Wie die Stellen heute gelten, ist unter Muslimen umstritten. Klassische Ausleger knüpften die Zusage an den Gehorsam des Volkes zur Zeit des Mose. Einige muslimische Gelehrte, etwa Muhammad Al-Hussaini, lesen sie als bleibende Zusage. Für Judenhass gibt es in Deutschland keinen Platz, gleich wie er begründet wird.' })
      },
      { id: 'n1c4', pts: 2,
        q: 'Ein Mensch hat Unrecht getan und bereut es ehrlich. Was lehrt der Islam über die Umkehr (Tawba)?',
        how: 'Dreh dich um.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Weg führt in die Dunkelheit; eine Figur dreht um und geht zurück ins Licht');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0a0f20' }), sv('rect', { x: 0, y: 0, width: 160, height: 160, fill: glowDef(s, '#ffe9a0', gid('l')) }), sv('path', { d: 'M0 130H420', stroke: '#5058b0', 'stroke-width': 6 }));
          const f = figurSeite(s, 0, 0, '#ffc52e', 1.3, 'geht');
          const set = k => f.setAttribute('transform', `translate(${(k < 0.5 ? lerp(120, 330, k * 2) : lerp(330, 80, k * 2 - 1)).toFixed(1)} 128) scale(${k < 0.5 ? 1.3 : -1.3} 1.3)`); set(0);
          sbtn(ctx, 'Gehen und umkehren', b => { b.disabled = true; play(ctx, 2.4, set, () => ctx.cap('Umkehr ist immer möglich.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer bereut und Schaden wiedergutmacht, dem vergibt Gott.', ok: 1 }, { t: 'Wer einmal Unrecht getan hat, bleibt für immer schuldig.', fb: 'Die Tür zur Umkehr bleibt nach islamischer Lehre offen.' }, { t: 'Bereuen genügt, Wiedergutmachen ist unnötig.', fb: 'Wer einem Menschen geschadet hat, soll es bei ihm wiedergutmachen.' }],
          ok: 'Auch Juden (Teschuwa) und Christen (Umkehr, Buße) kennen diesen Gedanken. Ein Beispiel für das gemeinsame ethische Fundament.' })
      },
      { id: 'n1c5', pts: 2,
        q: 'Im 9. Jahrhundert sammelten Gelehrte im „Haus der Weisheit“ in Bagdad Wissen aus Griechenland, Persien und Indien. Was verdanken wir dieser Zeit?',
        how: 'Füll die Regale.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Bücherregal füllt sich mit Schriftrollen aus verschiedenen Richtungen; darüber Ziffern');
          s.append(sv('rect', { x: 130, y: 40, width: 160, height: 110, fill: '#5a3a1a' }), sv('path', { d: 'M130 76H290M130 112H290', stroke: '#3a2410', 'stroke-width': 5 }));
          const R = []; const W = [[20, 60, 'Griechenland'], [400, 60, 'Persien'], [400, 140, 'Indien']];
          W.forEach(([x, y, n]) => tx(s, x, y - 14, n, 'dim sm', x < 200 ? 'start' : 'end'));
          for (let i = 0; i < 12; i++) { const r = sv('rect', { width: 10, height: 28, rx: 3, fill: '#efe2c0', stroke: '#b89a5a' }); s.append(r); R.push(r); }
          const zif = tx(s, 210, 24, '', 'y big');
          const set = k => R.forEach((r, i) => { const [x0, y0] = W[i % 3], q = clamp(k * 1.6 - i / 20, 0, 1), x1 = 140 + (i % 6) * 24, y1 = 44 + Math.floor(i / 6) * 36 + (i >= 6 ? 36 : 0) - 0; r.setAttribute('x', lerp(x0, x1, q).toFixed(1)); r.setAttribute('y', lerp(y0, y1, q).toFixed(1)); });
          set(0);
          sbtn(ctx, 'Sammeln', b => { b.disabled = true; play(ctx, 1.8, set, () => { zif.textContent = '0 1 2 3 4 5 6 7 8 9'; ctx.cap('Die Ziffern mit der Null kamen aus Indien über die arabische Welt zu uns.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zum Beispiel die Ziffern mit der Null und das Wort Algebra.', ok: 1 }, { t: 'Nichts, die Bücher gingen später alle in Bagdad verloren.', fb: 'Vieles wurde übersetzt und kam später über Spanien und Sizilien nach Europa.' }, { t: 'Nur Rezepte für Süßspeisen.', fb: 'Gesammelt wurden Mathematik, Medizin, Sternkunde und Philosophie.' }],
          ok: 'Gelehrte verschiedener Religionen arbeiteten dort zusammen. Ohne diese Brücke wären viele Werke der Griechen heute verloren.' })
      }
    ]
  },
  {
    block: 0, title: 'Schwierige Stellen in Koran und Hadith', sub: 'E7 1',
    steps: [
      { id: 'n1s1e', pts: 1, ein: 1,
        q: 'Neben dem Koran gibt es die Hadithe: Berichte über Worte und Taten Mohammeds. Für Sunniten sind sie die zweite Quelle des Glaubens und des Rechts. Woher stammt welche Regel?',
        how: 'Stell die Bücher ins Regal.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Regal: links ein einzelnes Buch, der Koran; rechts viele Bände einer Hadithsammlung');
          s.append(sv('rect', { x: 40, y: 30, width: 340, height: 120, fill: '#5a3a1a' }), sv('path', { d: 'M40 140H380', stroke: '#3a2410', 'stroke-width': 8 }));
          const k = sv('g', {}); k.append(sv('rect', { x: 70, y: 62, width: 40, height: 76, rx: 3, fill: '#2f6a5a', stroke: '#e0b44a', 'stroke-width': 2 })); stern8(k, 90, 100, 8, '#e0b44a'); s.append(k);
          tx(s, 90, 168, 'Koran', 'sm');
          const B = []; for (let i = 0; i < 9; i++) { const b = sv('rect', { x: 180 + i * 20, y: 70, width: 17, height: 68, rx: 2, fill: ['#7a4a2a', '#8a5a3a', '#6a3a1a'][i % 3], stroke: '#c8a060', 'stroke-width': 1, opacity: 0 }); s.append(b); B.push(b); }
          tx(s, 270, 168, 'Hadithsammlung (viele Bände)', 'sm');
          sbtn(ctx, 'Bände einstellen', b => { b.disabled = true; B.forEach((x, i) => ctx.later(() => x.setAttribute('opacity', 1), REDUCED ? 0 : i * 120)); ctx.cap('Eine einzige Sammlung, die von al-Buchari, füllt in Übersetzungen viele Bände.'); });
          return s;
        },
        ui: Task.classify({ cats: ['steht im Koran', 'stammt aus den Hadithen'],
          items: [{ t: 'Im Glauben gibt es keinen Zwang.', a: 0 }, { t: 'Fasten im Monat Ramadan', a: 0 }, { t: 'hundert Hiebe als Strafe für Unzucht', a: 0 }, { t: 'genau fünf Gebete am Tag', a: 1 }, { t: 'Steinigung bei Ehebruch', a: 1 }, { t: 'Todesstrafe für den Wechsel der Religion', a: 1 }],
          ok: 'Einige der härtesten Regeln des klassischen islamischen Rechts stehen nicht im Koran, sondern stammen aus den Hadithen. Wer über den Islam spricht, muss deshalb beide Quellen kennen. In den Hadithen steht aber auch die Goldene Regel aus Ethik 5.' })
      },
      { id: 'n1s1', pts: 2,
        q: 'Die Hadithe wurden mündlich weitergegeben und erst rund 200 Jahre nach Mohammed in großen Sammlungen aufgeschrieben. Wie gehen Muslime heute damit um? Ordne zu.',
        how: 'Gib die Nachricht weiter.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Kette von Figuren über eine Zeitleiste von 632 bis etwa 850; jede gibt eine Botschaft an die nächste weiter');
          s.append(sv('path', { d: 'M30 140H390', stroke: '#5058b0', 'stroke-width': 3 })); tx(s, 30, 160, '632', 'y sm', 'start'); tx(s, 390, 160, 'um 850', 'y sm', 'end');
          const F2 = [[50, 133], [113, 131], [178, 134], [242, 130], [305, 133], [370, 131]].map(([x, y]) => figurSeite(s, x, y, '#9aa6c4', 1.35, 'steht', { farben: ['#ffc52e'] }));
          const rolle = sv('rect', { x: -7, y: -5, width: 14, height: 10, rx: 2, fill: '#efe2c0', stroke: '#b89a5a' }); s.append(rolle);
          const set = v => { rolle.setAttribute('transform', `translate(${[50, 113, 178, 242, 305, 370][v] + 12} 50)`); F2.forEach((f, i) => f.farbe(i === v ? 1 : 0)); ctx.cap(v === 5 ? 'Nach vielen Stationen wird der Bericht aufgeschrieben. Wer ihn wann von wem hörte, heißt Isnad.' : ''); };
          slider(ctx, { label: 'Weitergabe', min: 0, max: 5, step: 1, value: 0, fmt: v => v + 1 + '. Überlieferer', on: set }); set(0);
          return s;
        },
        ui: Task.match({
          pairs: [['Isnad', 'Kette der Überlieferer: wer es von wem gehört hat'], ['traditionelle Sicht', 'Gesicherte Hadithe sind fast so verbindlich wie der Koran.'], ['Reformer (kleine Minderheit)', 'Jeder Hadith muss neu und kritisch geprüft werden.'], ['Koranisten (sehr kleine Minderheit)', 'Nur der Koran gilt, die Hadithe nicht.']],
          ok: 'Schon al-Buchari wählte aus sehr vielen umlaufenden Berichten nur einen kleinen Teil aus, den er für echt hielt. Unter Gelehrten und in den großen islamischen Verbänden herrscht die traditionelle Sicht vor. Reformer und Koranisten sind eine kleine Minderheit.' })
      },
      { id: 'n1s2', pts: 2,
        q: 'Nach Sure 9,5 sollen nach Ablauf der heiligen Monate die Götzendiener getötet werden, wo man sie findet. Wer umkehrt, wird verschont. Die Sure 9 gehört zu den letzten Offenbarungen. Nach klassischer Lehre heben spätere Verse frühere auf (Naskh). Was folgt daraus?',
        how: 'Leg die Rollen übereinander.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Schriftrollen; die spätere wird über die frühere gelegt und verdeckt sie');
          const r1 = sv('g', {}); r1.append(sv('rect', { x: 0, y: 0, width: 150, height: 90, fill: '#efe2c0', stroke: '#b89a5a', 'stroke-width': 2 })); tx(r1, 75, 40, 'frühere Verse', 'ink sm'); tx(r1, 75, 60, '„euch eure Religion“', 'ink sm'); r1.setAttribute('transform', 'translate(40 40)'); s.append(r1);
          const r2 = sv('g', {}); r2.append(sv('rect', { x: 0, y: 0, width: 150, height: 90, fill: '#d8c8a0', stroke: '#8a6a3c', 'stroke-width': 2 })); tx(r2, 75, 40, 'Sure 9,5', 'ink sm'); tx(r2, 75, 60, '„Schwertvers“', 'ink sm'); s.append(r2);
          const set = k => r2.setAttribute('transform', `translate(${lerp(230, 55, k).toFixed(1)} ${lerp(40, 50, k).toFixed(1)})`); set(0);
          sbtn(ctx, 'Aufheben', b => { b.disabled = true; play(ctx, 1.2, set, () => ctx.cap('Das Spätere gilt, das Frühere tritt zurück: die Lehre von der Aufhebung (Naskh).')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nach dieser Lehre treten frühere, friedliche Verse hinter spätere zurück.', ok: 1 }, { t: 'Nichts, alle Verse gelten immer gleich.', fb: 'Die Aufhebungslehre ist in allen vier sunnitischen Rechtsschulen anerkannt. Spätere Verse wiegen schwerer.' }, { t: 'Die Friedensverse sind die späteren und heben deshalb den Kampfvers auf.', fb: 'Umgekehrt: Viele Friedensverse stammen aus der frühen Zeit in Mekka, die Sure 9 aus der späten Zeit in Medina.' }],
          ok: 'Die Aufhebung ist in allen vier sunnitischen Rechtsschulen ein anerkannter Grundsatz. Die bekanntesten klassischen Korankommentare überliefern, dass der Schwertvers frühere Verse über Nichtmuslime aufgehoben habe, nach manchen Zählungen über hundert. Moderne Gelehrte, die das bestreiten, sind eine Minderheit gegenüber dieser Tradition. Ob auch „Kein Zwang im Glauben“ (Sure 2,256) aufgehoben ist, war schon unter den klassischen Auslegern umstritten.' })
      },
      { id: 'n1s3', pts: 2,
        q: 'Nach Sure 9,29 sollen die Gläubigen gegen Juden und Christen kämpfen, bis diese eine Kopfsteuer (Dschizya) zahlen und sich unterwerfen. Was entstand daraus in islamisch beherrschten Ländern?',
        how: 'Belade die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage; auf eine Seite wird eine Sondersteuer gelegt, sie neigt sich');
          s.append(sv('path', { d: 'M210 70V160M170 160H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const b = sv('g', {}); b.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 })); s.append(b);
          const pfanne = () => { const g = sv('g', {}); g.append(sv('path', { d: 'M0 0L-28 30M0 0L28 30', stroke: '#c8a060', 'stroke-width': 2, fill: 'none' }), sv('path', { d: 'M-32 30h64', stroke: '#c8a060', 'stroke-width': 4 })); s.append(g); return g; }, PL = pfanne(), PR = pfanne();
          const FL = figur(s, 0, 0, '#5fd17a', 1.3), FR = figurSeite(s, 0, 0, '#5aa2ff', 1.3, 'steht', { links: 1 });
          const M = [0, 1, 2].map(i => { const m = muenze(PR, -16 + i * 16, 22, 7); m.setAttribute('opacity', 0); return m; });
          const set = v => { M.forEach((m, i) => m.setAttribute('opacity', i < v ? 1 : 0)); const r = 4 * v * Math.PI / 180, ex = 120 * Math.cos(r), ey = 120 * Math.sin(r); b.setAttribute('transform', `translate(0 74) rotate(${(4 * v)} 210 0)`); PL.setAttribute('transform', `translate(${(210 - ex).toFixed(1)} ${(74 - ey).toFixed(1)})`); PR.setAttribute('transform', `translate(${(210 + ex).toFixed(1)} ${(74 + ey).toFixed(1)})`); [[FL, 204 - ex, 102 - ey], [FR, 214 + ex, 102 + ey]].forEach(([f, px, py]) => { f.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(1.3)`); }); ctx.cap(v === 3 ? 'Geduldet, aber nicht gleichberechtigt.' : ''); };
          slider(ctx, { label: 'Sondersteuer', min: 0, max: 3, step: 1, value: 0, fmt: v => v ? v + ' Münzen' : 'keine', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Dhimmi-Status: Duldung gegen Sondersteuer, aber weniger Rechte.', ok: 1 }, { t: 'Volle Gleichberechtigung aller Religionen.', fb: 'Leg die Münzen auf: Die Waage bleibt nicht im Gleichgewicht.' }, { t: 'Ein Verbot: Juden und Christen mussten alle das Land verlassen.', fb: 'Sie durften meist bleiben, aber als Bürger zweiter Klasse.' }],
          ok: 'Für die damalige Zeit war das oft mehr Duldung als anderswo. Mit dem Grundgesetz ist es unvereinbar: Niemand darf wegen seines Glaubens benachteiligt werden (Art. 3 Abs. 3 GG).' })
      },
      { id: 'n1s4', pts: 2,
        q: 'Nach Sure 4,34 stehen die Männer den Frauen vor. Frauen, deren Widerspenstigkeit man fürchtet, soll man ermahnen, im Bett meiden und schlagen. Was gilt in Deutschland?',
        how: 'Tippe auf das Gesetzbuch.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein aufgeschlagenes Gesetzbuch mit der Aufschrift Grundgesetz, darüber eine ausgeglichene Waage');
          s.append(sv('path', { d: 'M210 20V70M150 30H270', stroke: '#c8a060', 'stroke-width': 4 }), sv('path', { d: 'M150 30l-16 26h32ZM270 30l-16 26h32Z', fill: 'none', stroke: '#c8a060', 'stroke-width': 2 }));
          const buch = sv('g', {}); buch.append(sv('path', { d: 'M210 96C190 86 150 86 130 92V146C150 140 190 140 210 150Z', fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('path', { d: 'M210 96C230 86 270 86 290 92V146C270 140 230 140 210 150Z', fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 2 })); tx(buch, 170, 122, 'Art. 3', 'ink sm'); tx(buch, 250, 122, 'Art. 2', 'ink sm'); s.append(buch);
          tap(buch, () => ctx.cap('Art. 3: Männer und Frauen sind gleichberechtigt. Art. 2: Jeder hat das Recht auf körperliche Unversehrtheit.'), 'Grundgesetz');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mann und Frau sind gleichberechtigt, und Gewalt in der Ehe ist strafbar.', ok: 1 }, { t: 'Wer religiös begründet handelt, darf schlagen.', fb: 'Die Religionsfreiheit erlaubt keine Gewalt gegen andere.' }, { t: 'Das ist Privatsache der Familie, da darf sich der Staat nicht einmischen.', fb: 'Gewalt in der Familie ist keine Privatsache. Der Staat schützt jeden Menschen.' }],
          ok: 'Die meisten klassischen Ausleger verstehen „schlagen“ wörtlich und schränken es nur ein, etwa: nicht ins Gesicht, keine Verletzung. Nur eine kleine Minderheit deutet das Wort ganz anders, etwa als „sich trennen“. Für das Recht in Deutschland spielt das keine Rolle.' })
      },
      { id: 'n1s5', pts: 2,
        q: 'Direkt nach dem bekannten Vers 5,32 heißt es in Sure 5,33: Die, die „Krieg gegen Gott und seinen Gesandten führen“, getötet, gekreuzigt oder an Hand und Fuß verstümmelt werden. In einigen Staaten werden solche Strafen bis heute verhängt. Was sagt das Grundgesetz?',
        how: 'Schlag das Grundgesetz auf.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Buch mit der Aufschrift Grundgesetz; zwei Artikel leuchten auf');
          s.append(sv('rect', { x: 100, y: 20, width: 220, height: 110, rx: 6, fill: '#2a3a6a', stroke: '#e0b44a', 'stroke-width': 3 })); tx(s, 210, 60, 'Grundgesetz', 'y');
          const a = tx(s, 210, 90, '', 'sm'), c = tx(s, 210, 110, '', 'sm');
          sbtn(ctx, 'Aufschlagen', b => { b.disabled = true; a.textContent = 'Art. 1: Würde'; c.textContent = 'Art. 102: keine Todesstrafe'; ctx.cap('Die Todesstrafe ist abgeschafft, grausame Strafen sind verboten.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Todesstrafe und Verstümmelung sind verboten (Art. 102 und Art. 1 GG).', ok: 1 }, { t: 'Für religiöse Strafen gelten Ausnahmen wegen der Religionsfreiheit.', fb: 'Das Grundgesetz gilt für alle, ohne religiöse Ausnahme.' }, { t: 'Darüber entscheidet jede Gemeinde selbst.', fb: 'Strafen verhängen in Deutschland nur Gerichte, nach dem Strafgesetz.' }],
          ok: 'Die meisten Muslime in Deutschland lehnen solche Strafen ab. Islamisten dagegen fordern sie als „Gottes Gesetz“, die Scharia im strengen Sinn.' })
      },
      { id: 'n1s7', pts: 2,
        q: 'Mohammed war in Medina Prophet und zugleich Herrscher, Richter und Heerführer. Nach klassischer Lehre gehören Religion und Staat im Islam zusammen. Wer den Islam verließ, galt deshalb nicht nur als Abtrünniger, sondern auch als Verräter an der Gemeinschaft. Wer vertritt welche Sicht? Ordne zu.',
        how: 'Leg Thron und Gebetsteppich zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Thron und ein Gebetsteppich, die zu einem Ganzen zusammengeschoben werden oder getrennt bleiben');
          const thron = sv('g', {}); thron.append(sv('rect', { x: -30, y: -70, width: 60, height: 70, rx: 4, fill: '#8a5a2c' }), sv('rect', { x: -36, y: -24, width: 72, height: 12, fill: '#e0b44a' }), sv('path', { d: 'M-12 -78l4 -10 8 6 8 -6 4 10Z', fill: '#e0b44a' })); s.append(thron);
          const tep = sv('g', {}); tep.append(sv('rect', { x: -44, y: -16, width: 88, height: 16, rx: 3, fill: '#2f6a5a' })); stern8(tep, 0, -8, 5, '#e0b44a'); s.append(tep);
          const set = k => { thron.setAttribute('transform', `translate(${lerp(110, 180, k).toFixed(1)} 140)`); tep.setAttribute('transform', `translate(${lerp(310, 250, k).toFixed(1)} 150)`); ctx.cap(k >= 1 ? 'Klassische Lehre und Islamisten: Religion und Herrschaft gehören zusammen.' : k <= 0 ? 'Grundgesetz: Der Staat ist an keine Religion gebunden.' : ''); };
          slider(ctx, { label: 'Religion und Staat', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'vereint' : 'getrennt', on: set }); set(0);
          return s;
        },
        ui: Task.match({
          pairs: [['klassische Lehre', 'Kalif und Gesetz Gottes: Religion und Herrschaft gehören zusammen.'], ['Islamisten heute', 'Der Islam ist Religion und Staat, die Scharia soll über allen Gesetzen stehen.'], ['viele Muslime in Deutschland', 'Der Glaube ist Sache des Gewissens, der Staat soll neutral sein.'], ['Grundgesetz', 'Es gibt keine Staatsreligion, alle Gesetze gelten für alle.']],
          ok: 'Darum wiegt der Abfall vom Glauben im klassischen Recht so schwer: Er galt als Bruch mit Glaube und Staat zugleich, beinahe wie Hochverrat. Reformer, eine kleine Minderheit unter den Gelehrten, ziehen daraus den umgekehrten Schluss: Heute gibt es diesen Staat nicht mehr, also auch keinen Grund für eine Strafe. Für Islamisten gilt die alte Einheit weiter. Genau das macht ihre Lehre unvereinbar mit dem Grundgesetz.' })
      },
      { id: 'n1s6', pts: 2,
        q: 'Im Koran heißt es: Im Glauben gibt es keinen Zwang (nach Sure 2,256). Im Hadith Bukhari 6922 heißt es: Wer seine Religion wechselt, den tötet. Wie wird der Widerspruch gelöst? Ordne zu.',
        how: 'Stell die beiden Texte gegenüber.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Schriftrollen stehen sich gegenüber; zwischen ihnen ein Blitz');
          rolle(s, 40, 40, 130, 70); rolle(s, 250, 40, 130, 70);
          tx(s, 105, 70, 'Sure 2,256', 'ink sm'); tx(s, 105, 92, 'kein Zwang', 'ink sm'); tx(s, 315, 70, 'Bukhari 6922', 'ink sm'); tx(s, 315, 92, 'Todesstrafe', 'ink sm');
          const bl = sv('path', { d: 'M200 50l20 0-12 24 16 0-26 40 6 -30-14 0Z', fill: '#ffc52e', opacity: 0 }); s.append(bl);
          sbtn(ctx, 'Gegenüberstellen', b => { b.disabled = true; bl.setAttribute('opacity', 1); ctx.cap('Beides zusammen geht nicht ohne Erklärung.'); });
          return s;
        },
        ui: Task.match({
          pairs: [['klassisches Recht', 'Der Hadith gilt: „Kein Zwang“ betrifft nur den Eintritt in den Islam, nicht den Austritt.'], ['Reformer (kleine Minderheit)', 'Gemeint war Verrat im Krieg. Heute gilt: kein Zwang, auch beim Austritt.'], ['Grundgesetz', 'Jeder darf seine Religion wechseln oder ablegen (Art. 4 GG).']],
          ok: 'Wie verbreitet die klassische Sicht ist, zeigt eine große Umfrage (Pew, 2010): Eine Todesstrafe für den Glaubenswechsel befürworteten 86 % der Muslime in Jordanien, 84 % in Ägypten und 76 % in Pakistan. In der Türkei (91 %) und im Libanon (93 %) lehnte die große Mehrheit sie ab. In Deutschland schützt das Grundgesetz jeden, der seine Religion wechselt.' })
      }
    ]
  },
  {
    block: 0, title: 'Probleme offen benennen', sub: 'E7 1',
    steps: [
      { id: 'n1p1e', pts: 1, ein: 1,
        q: 'Der Verfassungsschutz zählte 2025 in Deutschland 28 645 Personen zum Islamismus, rund 9 110 davon gewaltbereit. In Deutschland leben rund 5,5 Millionen Muslime. Etwa wie viele von 1000 Muslimen sind das?',
        how: 'Färbe die Islamisten unter 1000 Punkten ein.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Tausend kleine Punkte; fünf davon werden rot');
          fachMarke(s, 6, 6, 'Mathematik 6 · Brüche');
          const P = []; for (let i = 0; i < 1000; i++) { const c = sv('circle', { cx: 22 + (i % 50) * 7.6, cy: 34 + Math.floor(i / 50) * 7.6, r: 2.4, fill: '#5fd17a' }); s.append(c); P.push(c); }
          sbtn(ctx, 'Einfärben', b => { b.disabled = true; [123, 377, 512, 689, 901].forEach(i => { P[i].setAttribute('fill', '#d94a4a'); P[i].setAttribute('r', 3.4); }); ctx.cap('Wenige, aber gefährlich: Etwa jeder dritte von ihnen gilt als gewaltbereit.'); });
          return s;
        },
        ui: Task.num({ sym: 'von 1000', post: '', v: 5, tol: 1, nopm: true, diag: v => v === 28 ? 'Rechne: 28 645 geteilt durch 5 500 000, dann mal 1000.' : v === 52 ? 'Fast: Das wären 52 von 10 000. Gesucht sind 1000.' : null,
          ok: `${Z(F('28 645', '5 500 000') + ' ≈ 0,005 = ' + F('5', '1000'))}. Beides ist wahr: Die allermeisten Muslime sind keine Islamisten. Und die Gefahr ist real: Islamisten haben in Deutschland Anschläge mit vielen Toten verübt.` })
      },
      { id: 'n1p1', pts: 2,
        q: 'In einigen Staaten wird der Abfall vom Islam schwer bestraft. Brunei etwa führte 2019 ein Gesetz ein, das dafür die Todesstrafe erlaubt. Welche Aussage stimmt?',
        how: 'Vergleiche die beiden Länder.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Türen: Hinter der einen steht eine Wache, die andere ist offen');
          const tuer = (x, offen) => { s.append(sv('rect', { x, y: 30, width: 90, height: 120, fill: '#3a2a20' })); if (!offen) s.append(sv('rect', { x: x + 4, y: 34, width: 82, height: 116, fill: '#8a5a2c' })); else s.append(sv('rect', { x: x + 4, y: 34, width: 82, height: 116, fill: '#ffe9a0', opacity: 0.7 })); };
          tuer(60, false); tuer(270, true);
          figur(s, 150, 150, '#d94a4a', 1.3); tx(s, 105, 22, 'Austritt verboten', 'r sm'); tx(s, 315, 22, 'Austritt frei (Art. 4 GG)', 'y sm');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das widerspricht dem Menschenrecht auf Glaubensfreiheit.', ok: 1 }, { t: 'Jeder Staat darf das selbst entscheiden, es geht uns nichts an.', fb: 'Glaubensfreiheit ist ein Menschenrecht. Es gilt überall.' }, { t: 'Das betrifft nur weit entfernte Länder, nie Menschen hier.', fb: 'Auch in Deutschland werden Menschen, die den Islam verlassen, von Angehörigen bedroht.' }],
          ok: 'Das Recht, den Glauben zu wechseln, steht in der Allgemeinen Erklärung der Menschenrechte. Auch Ägypten, der Iran und Pakistan stimmten 1948 dafür. Trotzdem werden Ex-Muslime in vielen islamisch geprägten Staaten verfolgt.' })
      },
      { id: 'n1p2', pts: 2,
        q: 'Nach einem Bericht der Bundesregierung galten 2017 in mehr als 70 Staaten Gesetze gegen „Gotteslästerung“, in einigen mit Todesstrafe. Was gilt in Deutschland?',
        how: 'Tippe auf die Sprechblasen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Sprechblasen: eine mit Kritik an einer Religion, eine mit einer Drohung gegen einen Menschen');
          const A = blase(s, 30, 60, 'Ich halte diese Lehre für falsch.', '#2f6a3f'), B = blase(s, 30, 120, 'Wer das sagt, soll sterben!', '#6a2a3a');
          tap(A, () => ctx.cap('Erlaubt: Kritik an Lehren und Religionen gehört zur Meinungsfreiheit.'), 'Kritik');
          tap(B, () => ctx.cap('Strafbar: Wer Menschen bedroht, macht sich strafbar.'), 'Drohung');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Religionen darf man kritisieren, Menschen aber nicht bedrohen.', ok: 1 }, { t: 'Religionen darf man in Deutschland nicht kritisieren.', fb: 'Die Meinungsfreiheit (Art. 5 GG) schützt auch scharfe Kritik an Religionen.' }, { t: 'Wer eine Religion beleidigt, darf von den Gläubigen bestraft werden.', fb: 'Selbstjustiz ist verboten. Strafen verhängen nur Gerichte.' }],
          ok: 'Diese Gesetze treffen nicht nur in muslimischen Staaten Andersdenkende. Oft trifft es Minderheiten, darunter auch Muslime anderer Richtungen.' })
      },
      { id: 'n1p3', pts: 2,
        q: 'Die Juristin Seyran Ateş gründete 2017 in Berlin eine liberale Moschee: Frauen und Männer beten gemeinsam, eine Frau leitet das Gebet. Seitdem lebt sie unter Polizeischutz. 2023 wurde die Moschee nach Anschlagsplänen geschlossen. Was zeigt das?',
        how: 'Stell die Wache vor die Tür.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine kleine Moschee mit Tür; davor stellen sich zwei Polizisten');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2a2a3a' }));
          moschee(s, 210, 150, 1.1, '#5a7ab8');
          const W = [figurSeite(s, 0, 0, '#2f4a8a', 1.2, 'geht'), figurSeite(s, 0, 0, '#2f4a8a', 1.2, 'geht', { links: 1 })];
          const set = k => W.forEach((w, i) => w.setAttribute('transform', `translate(${lerp(i ? 420 : 0, i ? 252 : 166, k).toFixed(1)} ${i ? 151 : 149}) scale(1.2)`)); set(0);
          sbtn(ctx, 'Schutz', b => { b.disabled = true; play(ctx, 1.2, set, () => ctx.cap('Eine Moschee, die Polizeischutz braucht. Mitten in Deutschland.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Islamisten bedrohen auch Muslime, die ihren Glauben frei leben wollen.', ok: 1 }, { t: 'Sie hat die Probleme selbst verursacht, weil sie alte Regeln ändert.', fb: 'Wer seinen Glauben anders lebt, hat ein Recht darauf. Schuld haben die, die drohen.' }, { t: 'Das zeigt, dass alle Muslime gegen sie sind.', fb: 'Viele Muslime unterstützen sie. Bedroht wird sie von Radikalen.' }],
          ok: 'Liberale Moscheen wie ihre sind in Deutschland eine seltene Ausnahme, die Reformer eine kleine Minderheit. Gerade deshalb brauchen sie Schutz. Wer Probleme beim Namen nennt, stärkt die friedlichen Muslime, die von Islamisten eingeschüchtert werden.' })
      },
      { id: 'n1p4', pts: 2,
        q: 'Eine Mitschülerin erzählt, sie soll in den Ferien im Herkunftsland ihrer Eltern gegen ihren Willen verheiratet werden. Was ist richtig?',
        how: 'Tippe auf die Wegweiser.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Weg mit drei Wegweisern: Lehrkraft, Jugendamt, Hilfetelefon');
          s.append(sv('path', { d: 'M20 130H400', stroke: '#c8a87a', 'stroke-width': 14 }));
          const N = [[110, 'Lehrkraft', 'Lehrkraft: kennt dich, hört zu und weiß, wer weiterhilft.'], [220, 'Jugendamt', 'Jugendamt: kann Jugendliche schützen, wenn sie zu Hause nicht sicher sind.'], [330, 'Hilfetelefon', 'Hilfetelefon: kostenlos, rund um die Uhr, auf Wunsch anonym.']], F = [];
          N.forEach(([x, n]) => { const sch = sv('path', { d: `M${x - 44} 46H${x + 40}l10 12-10 12H${x - 44}Z`, fill: '#2f6a3f', stroke: '#2f6a3f', 'stroke-width': 2 }); F.push(sch); s.append(sv('path', { d: `M${x} 130V60`, stroke: '#8a5a2c', 'stroke-width': 5 }), sch); tx(s, x, 63, n, 'sm'); });
          figur(s, 40, 126, '#ff6f9f', 1.3);
          N.forEach(([x, n, t], i) => { const r = sv('rect', { x: x - 48, y: 40, width: 100, height: 92, fill: 'transparent' }); s.append(r); tap(r, () => { F.forEach(f => f.setAttribute('stroke', '#2f6a3f')); F[i].setAttribute('stroke', '#ffc52e'); ctx.cap(t); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zwangsheirat ist strafbar. Hilfe: eine Lehrkraft oder das Hilfetelefon (116 016).', ok: 1 }, { t: 'Das ist Sache der Familie, da mischt man sich als Mitschülerin nicht ein.', fb: 'Niemand darf zu einer Ehe gezwungen werden. Das Gesetz schützt sie.' }, { t: 'Das ist ihre Religion, das muss man respektieren.', fb: 'Keine Religion und keine Tradition rechtfertigt Zwang.' }],
          ok: 'Zwangsheirat (§ 237 StGB) kommt in verschiedenen Kulturen vor, nicht nur bei Muslimen. Vor den Ferien zu reden ist wichtig, denn im Ausland ist Hilfe viel schwerer.' })
      },
      { id: 'n1p5', pts: 2,
        q: 'Laut Verfassungsschutz radikalisieren sich zunehmend Kinder und Jugendliche, oft über kurze Videos im Netz. Woran erkennst du islamistische Werbung?',
        how: 'Prüf die Videos.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Handy mit kurzen Videos, die nacheinander eingeblendet werden');
          s.append(sv('rect', { x: 110, y: 10, width: 200, height: 150, rx: 12, fill: '#1b2440', stroke: '#8f9cc0', 'stroke-width': 2 }));
          const T = ['Nur wir sind echte Muslime!', 'Die anderen sind Feinde.', 'Zeig deinen Eltern nichts!'];
          const t = tx(s, 210, 90, '', 'r sm'); let n = 0;
          sbtn(ctx, 'Weiterwischen', () => { t.textContent = T[n % 3]; n++; if (n >= 3) ctx.cap('Spaltung, Feindbild, Geheimhaltung: drei Warnzeichen.'); });
          return s;
        },
        ui: Task.classify({ cats: ['Warnzeichen', 'unbedenklich'],
          items: [{ t: 'Alle anderen Muslime seien „Ungläubige“.', a: 0 }, { t: 'Demokratie sei gegen Gott.', a: 0 }, { t: 'Man solle den Eltern nichts davon erzählen.', a: 0 }, { t: 'Ein Imam erklärt, wie man im Ramadan fastet.', a: 1 }, { t: 'Ein Video über die Geschichte Bagdads', a: 1 }, { t: 'Ein Rezept zum Fastenbrechen', a: 1 }],
          ok: 'Wer so etwas bei sich oder Freunden bemerkt, redet mit Eltern, Lehrkräften oder einer Beratungsstelle. Das ist kein Verrat, sondern Schutz.' })
      }
    ]
  },
  {
    block: 0, title: 'Muslime in Deutschland', sub: 'E7 1',
    steps: [
      { id: 'n1d1e', pts: 1, ein: 1,
        q: 'In Deutschland leben rund 83 Millionen Menschen, davon rund 5,5 Millionen Muslime, also etwa jeder 15. Mensch. Wie viele Muslime sind demnach in einer Gruppe von 30 Menschen zu erwarten?',
        how: 'Färbe jeden 15. Menschen ein.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Dreißig Figuren in drei Reihen; jede fünfzehnte wird farbig');
          fachMarke(s, 6, 6, 'Mathematik 6 · Brüche');
          const F2 = []; for (let i = 0; i < 30; i++) F2.push(figur(s, 40 + (i % 10) * 38, 60 + Math.floor(i / 10) * 46, '#5b6788', 0.9, { farben: ['#5fd17a'] }));
          sbtn(ctx, 'Jeden 15. einfärben', b => { b.disabled = true; [14, 29].forEach(i => F2[i].farbe(1)); ctx.cap('Statistisch: Mal sind es mehr, mal weniger.'); });
          return s;
        },
        ui: Task.num({ sym: 'Muslime', post: '', v: 2, tol: 0, nopm: true, diag: v => v === 15 ? 'Das ist die Gruppengröße für einen Muslim. Wie oft passt 15 in 30?' : v === 450 ? 'Hier wurde malgenommen. Wie oft passt 15 in 30?' : null,
          ok: `${Z(F('30', '15') + ' = 2')}. Laut einer Studie des Bundesamts für Migration (2020) sind es 5,3 bis 5,6 Millionen. Sie haben ganz unterschiedliche Herkunft und leben ihren Glauben sehr verschieden.` })
      },
      { id: 'n1d1', pts: 2,
        q: 'Über das Kopftuch wird viel gestritten. Welche Aussage passt zum Grundgesetz?',
        how: 'Tippe auf das Grundgesetz.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein aufgeschlagenes Grundgesetz: Artikel 4 schützt die Freiheit des Glaubens');
          s.append(sv('path', { d: 'M210 30C170 22 120 22 80 30V150C120 142 170 142 210 150Z', fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 1.6 }), sv('path', { d: 'M210 30C250 22 300 22 340 30V150C300 142 250 142 210 150Z', fill: '#e4e9f5', stroke: '#8f9cc0', 'stroke-width': 1.6 }), sv('path', { d: 'M210 30V150', stroke: '#8f9cc0', 'stroke-width': 1.6 }));
          [['Grundgesetz', 72, 'big'], ['Artikel 4', 104, '']].forEach(([z, y, c]) => { const e = tx(s, 145, y, z, c); e.style.fill = '#1a2448'; e.setAttribute('style', 'fill:#1a2448'); });
          [['Die Freiheit', 58], ['des Glaubens, des', 76], ['Gewissens und […]', 94], ['des Bekenntnisses', 112], ['sind unverletzlich.', 130]].forEach(([z, y]) => { const e = tx(s, 275, y, z, 'sm'); e.setAttribute('style', 'fill:#5058b0'); });
          tap(s, () => ctx.cap('Das gilt in beide Richtungen: Niemand darf zum Kopftuch gezwungen werden, und niemand darf es verboten bekommen, nur weil es religiös ist.'), 'Grundgesetz');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jede Frau entscheidet selbst, ob sie ein Kopftuch trägt.', ok: 1 }, { t: 'Alle Musliminnen müssen eines tragen.', fb: 'Viele Musliminnen in Deutschland tragen keines, und auch das ist ihre Entscheidung.' }, { t: 'In Deutschland ist das Kopftuch überall verboten.', fb: 'Die Religionsfreiheit (Art. 4 GG) schützt auch das Tragen religiöser Kleidung.' }],
          ok: 'Umstritten ist zum Beispiel, ob Lehrerinnen oder Richterinnen im Dienst ein Kopftuch tragen dürfen. Darüber haben Gerichte unterschiedlich entschieden: eine offene Frage, über die man begründet streiten kann.' })
      },
      { id: 'n1d2', pts: 2,
        q: 'Eure Klasse plant ein Grillfest. Zwei Mitschüler sind Muslime und essen kein Schweinefleisch. Was ist eine gute Lösung?',
        how: 'Deck den Tisch.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Tisch, auf den nach und nach Gemüse, Getränke und eine Packung Gummibärchen kommen');
          s.append(sv('rect', { x: 40, y: 110, width: 340, height: 14, fill: '#8a5a2c' }), sv('path', { d: 'M60 124v40M360 124v40', stroke: '#6b4422', 'stroke-width': 6 }));
          const D = [sv('g', { opacity: 0 }), sv('g', { opacity: 0 }), sv('g', { opacity: 0 })];
          D[0].append(sv('ellipse', { cx: 100, cy: 100, rx: 30, ry: 8, fill: '#5fd17a' }), sv('circle', { cx: 92, cy: 96, r: 6, fill: '#d94a4a' }), sv('circle', { cx: 108, cy: 96, r: 6, fill: '#ffc52e' }));
          D[1].append(sv('rect', { x: 190, y: 70, width: 14, height: 40, rx: 3, fill: '#5aa2ff' }), sv('rect', { x: 210, y: 70, width: 14, height: 40, rx: 3, fill: '#ff8a4c' })); tx(D[1], 207, 60, 'Wasser, Saft', 'sm');
          D[2].append(sv('rect', { x: 290, y: 86, width: 50, height: 24, rx: 4, fill: '#eef2fb' })); tx(D[2], 315, 76, 'Gelatine?', 'sm');
          D.forEach(d => s.append(d));
          let n = 0; sbtn(ctx, 'Etwas auf den Tisch', () => { if (n < 3) D[n++].setAttribute('opacity', 1); ctx.cap(n === 3 ? 'Achtung: In vielen Gummibärchen steckt Gelatine vom Schwein.' : ''); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Vorher fragen, was jeder isst und trinkt, und so planen.', ok: 1 }, { t: 'Die beiden sollen einfach zu Hause essen.', fb: 'Dann sind sie ausgeschlossen. Ein Fest für alle geht anders.' }, { t: 'Es merkt doch keiner, wenn etwas Schwein drin ist.', fb: 'Wer heimlich die religiösen Regeln anderer unterläuft, verletzt ihr Vertrauen.' }],
          ok: 'Rücksicht kostet wenig. Und so ein Fest hilft allen, die gleiche Rücksicht gilt auch für Vegetarier oder Allergiker.' })
      },
      { id: 'n1d3', pts: 2,
        q: 'Welche Aussage gilt in Deutschland für alle Menschen, gleich welcher Religion?',
        how: 'Gleiche die Waage aus.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Balkenwaage mit je einer Figur auf jeder Seite; sie pendelt sich gerade ein');
          s.append(sv('path', { d: 'M210 40V160M170 160H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const b = sv('g', {}); b.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 })); s.append(b);
          const pfanne = () => { const g = sv('g', {}); g.append(sv('path', { d: 'M0 0L-28 40M0 0L28 40', stroke: '#c8a060', 'stroke-width': 2, fill: 'none' }), sv('path', { d: 'M-32 40h64', stroke: '#c8a060', 'stroke-width': 4 })); s.append(g); return g; }, PL = pfanne(), PR = pfanne();
          const FL = figurSeite(s, 0, 0, '#ff6f9f', 1.2, 'steht', { hair: 'zopf' }), FR = figurSeite(s, 0, 0, '#5aa2ff', 1.2, 'steht', { links: 1, hair: '' });
          const set = v => { const r = v * Math.PI / 180, ex = 120 * Math.cos(r), ey = 120 * Math.sin(r); b.setAttribute('transform', `translate(0 40) rotate(${v} 210 0)`); PL.setAttribute('transform', `translate(${(210 - ex).toFixed(1)} ${(40 - ey).toFixed(1)})`); PR.setAttribute('transform', `translate(${(210 + ex).toFixed(1)} ${(40 + ey).toFixed(1)})`); [[FL, 210 - ex, 78 - ey], [FR, 210 + ex, 78 + ey]].forEach(([f, px, py]) => { f.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(1.2)`); }); ctx.cap(v === 0 ? 'Art. 3 GG: Männer und Frauen sind gleichberechtigt.' : ''); };
          slider(ctx, { label: 'Waage', min: -12, max: 0, step: 3, value: -12, fmt: v => v ? 'schief' : 'im Gleichgewicht', on: set }); set(-12);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Männer und Frauen sind gleichberechtigt (Art. 3 GG).', ok: 1 }, { t: 'Jede Religion darf eigene Gesetze über das Grundgesetz stellen.', fb: 'Das Grundgesetz gilt für alle. Innerhalb dieses Rahmens ist der Glaube frei.' }, { t: 'Nur Christen müssen sich an das Grundgesetz halten.', fb: 'Es gilt für alle Menschen in Deutschland.' }],
          ok: 'Wie Mann und Frau zusammenleben, sehen auch Muslime sehr unterschiedlich. Viele verweisen darauf, dass der Koran Männern und Frauen die gleiche Würde vor Gott zuspricht.' })
      },
      { id: 'n1d4', pts: 2,
        q: 'Muslim oder Islamist? Ein Muslim ist ein gläubiger Mensch. Ein Islamist will den Glauben als politische Waffe einsetzen. Ordne zu.',
        how: 'Trenne die beiden Gruppen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine große Menge friedlicher Figuren und eine kleine Gruppe am Rand; eine Linie trennt sie');
          const r = RND(2); for (let i = 0; i < 40; i++) figur(s, 30 + r() * 290, 70 + r() * 90, '#5fd17a', 0.7);
          const kl = sv('g', {}); for (let i = 0; i < 3; i++) figur(kl, 360 + i * 16, 120, '#d94a4a', 0.7); s.append(kl);
          const lin = sv('path', { d: 'M338 40V165', stroke: '#eef2fb', 'stroke-width': 3, 'stroke-dasharray': '6 5', opacity: 0 }); s.append(lin);
          sbtn(ctx, 'Trennlinie ziehen', b => { b.disabled = true; lin.setAttribute('opacity', 1); ctx.cap('Die allermeisten Muslime lehnen Islamismus ab. Islamisten bedrohen auch sie.'); });
          return s;
        },
        ui: Task.classify({ cats: ['gläubiger Muslim', 'Islamist'],
          items: [{ t: 'betet und fastet im Ramadan', a: 0 }, { t: 'setzt sich in seiner Gemeinde für Bedürftige ein', a: 0 }, { t: 'achtet das Grundgesetz', a: 0 }, { t: 'will die Demokratie abschaffen', a: 1 }, { t: 'spricht anderen die Glaubensfreiheit ab', a: 1 }, { t: 'rechtfertigt Gewalt mit der Religion', a: 1 }],
          ok: 'Extremisten, die ihre Religion oder Weltanschauung missbrauchen, gibt es in vielen Gruppen. Darum urteilt man über Menschen nach ihrem Handeln, nicht nach ihrer Religion.' })
      },
      { id: 'n1d5', pts: 2,
        q: 'Am 3. Oktober laden viele Moscheen zum „Tag der offenen Moschee“ ein. Was gehört zu einem respektvollen Besuch?',
        how: 'Tritt ein.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Moschee mit offener Tür; davor ein Schuhregal; eine Besucherin stellt ihre Schuhe hinein und geht barfuß weiter');
          s.append(sv('rect', { x: 0, y: 160, width: 420, height: 20, fill: '#2a2a3a' }));
          moschee(s, 170, 160, 1.3, '#5a7ab8');
          s.append(sv('path', { d: 'M282 104H350V108H282ZM282 128H350V132H282ZM282 156H350V160H282ZM282 104H285V160H282ZM347 104H350V160H347Z', fill: '#8a5a34' })); [[298, 128, 'halbschuh', '#5aa2ff'], [326, 128, 'sandale', '#ff6f9f'], [298, 156, 'schnuerstiefel', '#a58bff'], [328, 156, 'slipper', '#5fd17a']].forEach(([x, y, a, c]) => { schuhLeer(s, x + 5, y, 13, a, c); schuhLeer(s, x, y, 13, a, c); });
          const f = figurSeite(s, 0, 0, '#ffc52e', 1.7, 'geht', { links: 1 }), paar = sv('g', {}); schuhLeer(paar, 3, 0, 13, 'turnschuh', '#ffc52e', 1); schuhLeer(paar, -1, 0, 13, 'turnschuh', '#ffc52e', 1); s.append(paar); let an = null; const tragen = v => { if (an !== v) { an = v; schuhe(f, v ? 'turnschuh' : null); } };
          const set = k => { const x = k < 0.3 ? lerp(398, 366, k / 0.3) : k < 0.62 ? 366 : lerp(366, 180, ease((k - 0.62) / 0.38)), b = k < 0.3 || k > 0.42 ? 0 : Math.sin(Math.PI * (k - 0.3) / 0.12); f.setAttribute('transform', `translate(${x.toFixed(1)} 162) scale(1.7)`); tragen(k < 0.36);
            const buck = { sp: [-2 + 50 * b, -3 + 60 * b, 5 + 50 * b] }; let q = null; if (k >= 0.36 && k < 0.62) { const u = ease(Math.min(1, (k - 0.36) / 0.2)); q = [lerp(348, 340, u), lerp(140, 104, u)]; }
            paar.style.display = k >= 0.36 ? '' : 'none'; wieFigur(paar, f); const p = q || [340, 104]; paar.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`); if (b > 0 || q) greif(f, q ? [(q[0] - x + 3) / 1.7, (q[1] - 6 - 162) / 1.7] : [-14, -12 - 14 * (1 - b)], null, { pose: buck }); else greif(f, null); }; set(0);
          sbtn(ctx, 'Eintreten', b => { b.disabled = true; play(ctx, 4.5, set, () => ctx.cap('Im Gebetsraum zieht man die Schuhe aus.')); });
          return s;
        },
        ui: Task.classify({ cats: ['passt', 'passt nicht'],
          items: [{ t: 'Schuhe vor dem Gebetsraum ausziehen', a: 0 }, { t: 'leise sein, wenn jemand betet', a: 0 }, { t: 'Fragen stellen', a: 0 }, { t: 'Betende fotografieren, ohne zu fragen', a: 1 }, { t: 'quer durch die Reihen der Betenden laufen', a: 1 }, { t: 'sich über Gebräuche lustig machen', a: 1 }],
          ok: 'Der 3. Oktober ist mit Absicht gewählt: Am Tag der Deutschen Einheit sollen sich Muslime und Nicht-Muslime besser kennenlernen.' })
      }
    ]
  }
);