'use strict';/*teil*/

/* ================= Ethik 10 · Lernbereich 1: Ursprünge des Philosophierens ================= */
function HERO1(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Vor einer griechischen Säulenhalle unter dem Sternenhimmel stehen ein bärtiger Mann und eine junge Frau in Tuniken und schauen staunend nach oben');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 70, 10, 10, 330, 150, 17);
  s.append(sv('rect', { x: 0, y: 268, width: 600, height: 32, fill: '#3a3446' }), sv('path', { d: 'M0 268H600', stroke: '#5a5266', 'stroke-width': 2 }), sv('path', { d: 'M340 64L470 22L604 64Z', fill: '#c8ced9' }), sv('path', { d: 'M360 60L470 28L590 60Z', fill: 'rgba(20,30,60,.18)' }), sv('rect', { x: 336, y: 64, width: 270, height: 12, fill: '#b8bfcc' }));
  [362, 424, 486, 548].forEach(x => saeule(s, x, 268, 192, '#dfe3ea'));
  figurSeite(s, 168, 268, '#e4dcc4', 2.25, 'steht', { hairC: '#9a9a9a', antik: { bart: '#b8b8b8', rock: '#e4dcc4', umhang: '#6a4a8a', erw: 1 }, pose: { sp: [-8, -10, -12], neck: -6, head: -14 } });
  figurSeite(s, 262, 270, '#5a7ab8', 2.2, 'steht', { hair: 'zopf', hairC: '#3a2414', antik: { rock: '#5a7ab8' }, pose: { sp: [-6, -8, -10], neck: -4, head: -18 } });
  const stern = sv('path', { d: starPath(120, 50, 10, 4, 4), fill: '#ffe9a0' }); s.append(stern);
  host.append(el('div', { class: 'sc-cap', text: 'Philosophie beginnt mit dem Staunen.' }));
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; stern.setAttribute('opacity', (0.5 + 0.5 * Math.sin(this.t * 2)).toFixed(2)); } });
}

ALLCOURSE.push(
  {
    block: 0, title: 'Staunen, zweifeln, fragen', sub: 'E10 1',
    steps: [
      { id: 'q1a1e', pts: 1, ein: 1,
        q: 'Platon erzählt: Thales, der erste Philosoph, schaut nachts zu den Sternen hinauf und fällt dabei in einen Brunnen. Eine Magd lacht: Er wolle wissen, was am Himmel ist, und sehe nicht, was vor seinen Füßen liegt. Wer hat recht?',
        how: 'Lass Thales gehen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Mann geht nachts mit dem Blick zu den Sternen auf einen Brunnen zu; eine Frau steht daneben');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#0c0640' }), sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#3a3a4a' }));
          const r = RND(4); for (let i = 0; i < 40; i++) s.append(sv('circle', { cx: (r() * 420).toFixed(0), cy: (r() * 90).toFixed(0), r: 1.2, fill: '#fff', opacity: 0.8 }));
          s.append(sv('ellipse', { cx: 250, cy: 152, rx: 36, ry: 9, fill: '#0a0a14' }), sv('path', { d: 'M214 152a36 9 0 0 0 72 0v10a36 9 0 0 1 -72 0Z', fill: '#6a6a7a' }), sv('ellipse', { cx: 250, cy: 152, rx: 36, ry: 9, fill: 'none', stroke: '#9a9aaa', 'stroke-width': 3 }));
          const th = figurSeite(s, 0, 0, '#e4dcc4', 1.6, 'geht', { hairC: '#9a9a9a', antik: { bart: '#b8b8b8', rock: '#e4dcc4', umhang: '#6a4a8a' }, pose: { sp: [-6, -8, -10], neck: -6, head: -16 } });
          figurSeite(s, 362, 152, '#b5683a', 1.6, 'steht', { links: 1, hair: 'zopf', hairC: '#2a1a10', antik: { rock: '#8a5a3a' } });
          const set = k => { th.setAttribute('transform', `translate(${lerp(60, 248, Math.min(1, k * 1.15)).toFixed(1)} ${(152 + (k > 0.87 ? 40 * (k - 0.87) / 0.13 : 0)).toFixed(1)}) scale(1.6)`); th.setAttribute('opacity', k > 0.95 ? 0 : 1); };
          set(0); sbtn(ctx, 'Gehen', b => { b.disabled = true; play(ctx, 2, set, () => ctx.cap('Platsch. Die Magd lacht.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide: Man braucht den Blick zum Himmel und den vor die Füße.', ok: 1 }, { t: 'Nur die Magd: Nachdenken über den Himmel und die Sterne ist nutzlos.', fb: 'Thales soll mit seinem Wissen über Wetter und Sterne sogar reich geworden sein. Ganz nutzlos war es nicht.' }, { t: 'Nur Thales: Was vor den Füßen liegt, ist unwichtig.', fb: 'Der Sturz zeigt: Ganz unwichtig ist es nicht.' }],
          ok: 'Nach Platon, Theaitetos. Die Geschichte wird seit 2400 Jahren erzählt, halb als Spott über Philosophen, halb als Lob ihrer Neugier.' })
      },
      { id: 'q1a1', pts: 2,
        q: 'Am Anfang der Philosophie steht nach Aristoteles das Staunen, nach Descartes der Zweifel. Ordne zu.',
        how: 'Tippe auf die beiden Wege.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Kreise: links ein Ausrufezeichen für das Staunen, rechts ein Fragezeichen für das Zweifeln');
          const a = sv('g', {}); a.append(sv('circle', { cx: 110, cy: 80, r: 56, fill: '#1b1070', stroke: '#ffc52e', 'stroke-width': 2 })); tx(a, 110, 98, '!', 'y big'); tx(a, 110, 150, 'Staunen', 'y sm'); s.append(a);
          const b = sv('g', {}); b.append(sv('circle', { cx: 310, cy: 80, r: 56, fill: '#1b1070', stroke: '#5aa2ff', 'stroke-width': 2 })); tx(b, 310, 98, '?', 'b big'); tx(b, 310, 150, 'Zweifeln', 'b sm'); s.append(b);
          tap(a, () => ctx.cap('Staunen: Warum ist überhaupt etwas, und nicht nichts?'), 'Staunen'); tap(b, () => ctx.cap('Zweifeln: Woher weiß ich, dass das stimmt?'), 'Zweifeln');
          return s;
        },
        ui: Task.match({ pairs: [['Aristoteles', 'Durch das Staunen begannen die Menschen zu philosophieren.'], ['Karl Jaspers', 'Staunen über die Welt drängt zur Erkenntnis.'], ['Sokrates', 'prüft im Gespräch, ob vermeintliches Wissen wirklich hält'], ['René Descartes', 'zweifelt an allem, um etwas ganz Sicheres zu finden']],
          ok: 'Staunen öffnet Fragen, Zweifel prüft Antworten. Beides gehört zum Philosophieren, und beides kennt ihr aus dem eigenen Denken.' })
      },
      { id: 'q1a2', pts: 2,
        q: 'Nicht jede Frage ist philosophisch. Philosophische Fragen lassen sich nicht durch Nachschlagen oder Messen beantworten. Welche ist welche?',
        how: 'Tippe auf die beiden Kisten.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Kisten: in die eine passen Fragen mit Antwort im Lexikon, in die andere Fragen, über die man streiten muss');
          s.append(sv('rect', { x: 40, y: 60, width: 140, height: 70, rx: 6, fill: '#3a4a6a' }), sv('rect', { x: 240, y: 60, width: 140, height: 70, rx: 6, fill: '#5a3a6a' }));
          tx(s, 110, 100, 'Alltag', 'sm'); tx(s, 310, 100, 'Philosophie', 'sm'); tx(s, 110, 50, 'nachschlagen', 'dim sm'); tx(s, 310, 50, 'nachdenken', 'dim sm');
          [[40, 'Alltag', 'Wie spät ist es gerade in New York? Das kann man nachschlagen.'], [240, 'Philosophie', 'Darf man lügen, um einen Freund zu schützen? Darüber muss man nachdenken und streiten.']].forEach(([x, n, t]) => { const r = sv('rect', { x: x - 6, y: 34, width: 152, height: 102, fill: 'transparent' }); s.append(r); tap(r, () => ctx.cap(t), n); });
          return s;
        },
        ui: Task.classify({ cats: ['Alltagsfrage', 'philosophische Frage'],
          items: [{ t: 'Wann fährt der nächste Bus?', a: 0 }, { t: 'Wie hoch ist die Zugspitze?', a: 0 }, { t: 'Was kostet ein Liter Milch?', a: 0 }, { t: 'Was ist Gerechtigkeit?', a: 1 }, { t: 'Haben Tiere Rechte?', a: 1 }, { t: 'Kann ich wissen, dass ich nicht träume?', a: 1 }],
          ok: 'Philosophische Fragen sind grundsätzlich, allgemein und lassen sich nur mit Gründen beantworten. Deshalb muss man Begriffe genau verwenden.' })
      },
      { id: 'q1a3', pts: 2,
        q: 'Immanuel Kant fasste die ganze Philosophie in vier Fragen. Ordne zu, welches Gebiet jeweils dahintersteht.',
        how: 'Öffne die vier Türen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Türen mit je einer großen Frage');
          const F = ['Was kann ich wissen?', 'Was soll ich tun?', 'Was darf ich hoffen?', 'Was ist der Mensch?'];
          const T = F.map((f, i) => { const x = 18 + i * 102, g = sv('g', {}); s.append(sv('rect', { x, y: 30, width: 90, height: 110, rx: 4, fill: '#1b1070', stroke: FARB[i], 'stroke-width': 2 })); const t = tx(s, x + 45, 150, '', 'sm'); g.append(sv('rect', { x, y: 30, width: 90, height: 110, rx: 4, fill: '#8a5a2c' }), sv('circle', { cx: x + 76, cy: 88, r: 3, fill: '#e0b44a' })); s.append(g); return [g, t, f, x]; });
          let n = 0; sbtn(ctx, 'Tür öffnen', b => { const [g, t, f, x] = T[n++]; g.setAttribute('opacity', 0); f.split(' ').reduce((y, w, j, arr) => { if (j % 2 === 0) tx(s, x + 45, y, arr.slice(j, j + 2).join(' '), 'y sm'); return j % 2 === 0 ? y + 18 : y; }, 70); if (n === 4) { b.disabled = true; ctx.cap('Die vierte Frage, sagte Kant, fasst die drei ersten zusammen.'); } });
          return s;
        },
        ui: Task.match({ pairs: [['Was kann ich wissen?', 'Erkenntnistheorie'], ['Was soll ich tun?', 'Ethik'], ['Was darf ich hoffen?', 'Religion'], ['Was ist der Mensch?', 'Anthropologie']],
          ok: 'Ethik ist also ein Teil der Philosophie: die Frage nach dem richtigen Handeln. Kant stellte die vier Fragen in seiner Vorlesung über Logik.' })
      }
    ]
  },
  {
    block: 0, title: 'Gedankenexperimente', sub: 'E10 1',
    steps: [
      { id: 'q1b1e', pts: 1, ein: 1,
        q: 'Was wäre, wenn alle Menschen plötzlich Gedanken lesen könnten? So eine Frage nennt man Gedankenexperiment. Wozu ist sie gut?',
        how: 'Denk die Frage weiter.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Kopf im Profil mit einer Gedankenblase, in der nacheinander Folgen auftauchen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('path', { d: 'M60 150V120C40 110 34 80 50 56C66 30 110 28 126 54C134 66 132 76 140 86L130 92C134 104 126 112 116 112V150Z', fill: '#c8d4ee' }));
          [[150, 70, 5], [166, 56, 8]].forEach(([x, y, r]) => s.append(sv('circle', { cx: x, cy: y, r, fill: '#eef2fb' })));
          const F = ['Was wäre, wenn …', 'Keiner könnte mehr flunkern.', 'Aber wo bliebe mein Geheimnis?', 'Mir ist Privatsphäre wichtig!'];
          const z = zettel(s, 175, 14, 235, 40, [F[0]], { cls: 'sm' }); const t = z.querySelector('text');
          let k = 0; sbtn(ctx, 'Weiterdenken', () => { k = Math.min(F.length - 1, k + 1); t.textContent = F[k]; ctx.cap(k === F.length - 1 ? 'Das Experiment hat etwas sichtbar gemacht.' : 'Im Kopf durchspielen, Folge um Folge.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Um im Kopf etwas durchzuspielen und sich besser zu verstehen.', ok: 1 }, { t: 'Um irgendwann eine Maschine zu bauen, die Gedanken liest.', fb: 'Es wird nichts gebaut. Alles geschieht im Kopf.' }, { t: 'Zu nichts, es ist nur Spinnerei.', fb: 'Denk die Frage weiter: Am Ende hast du etwas über dich gelernt.' }],
          ok: 'Gedankenexperimente gehören zu den wichtigsten Werkzeugen der Philosophie. In dieser Station lernst du einige berühmte kennen.' })
      },
      { id: 'q1b1', pts: 2,
        q: 'Das Schiff des Theseus steht im Hafen. Jahr für Jahr wird eine morsche Planke ersetzt, bis keine alte mehr übrig ist. Ist es noch dasselbe Schiff?',
        how: 'Tausch die Planken.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Holzschiff aus zehn Planken; nach und nach wird jede durch eine neue, hellere ersetzt');
          s.append(sv('rect', { x: 0, y: 120, width: 420, height: 40, fill: '#1f3f7a' }), sv('path', { d: 'M210 30V100', stroke: '#6b4422', 'stroke-width': 4 }), sv('path', { d: 'M212 32L262 90H212Z', fill: '#eef2fb' }));
          const P = []; for (let i = 0; i < 10; i++) { const p = sv('rect', { x: 110 + i * 20, y: 100, width: 19, height: 24, fill: '#6b4422', stroke: '#3a2a20' }); s.append(p); P.push(p); }
          const set = v => { P.forEach((p, i) => p.setAttribute('fill', i < v ? '#c8955a' : '#6b4422')); ctx.cap(v === 10 ? 'Keine einzige alte Planke mehr. Und wenn jemand aus den alten ein zweites Schiff baut?' : ''); };
          slider(ctx, { label: 'Jahre', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' neue Planken', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das hängt davon ab, was „dasselbe“ heißt: Stoff, Form oder Geschichte.', ok: 1 }, { t: 'Nein, sobald eine einzige Planke neu ist, ist es ein ganz anderes Schiff.', fb: 'Dann wärst du nach jedem Haarschnitt ein anderer Mensch. Passt das?' }, { t: 'Die Frage ist sinnlos, denn ein Schiff bleibt ein Schiff.', fb: 'Sie ist sehr ernst gemeint: Auch unser Körper erneuert ständig seine Zellen. Bin ich noch ich?' }],
          ok: 'Überliefert von Plutarch. Gedankenexperimente spielen eine Situation im Kopf durch, die man nicht im Labor herstellen kann, und machen so versteckte Annahmen sichtbar.' })
      },
      { id: 'q1b2', pts: 2,
        q: 'Stell dir vor, dein Gehirn liegt in einem Tank mit Nährlösung, und ein Computer schickt ihm alle Sinneseindrücke. Du würdest nichts merken. Was folgt aus diesem Gedankenexperiment?',
        how: 'Schließ das Gehirn an.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Glasbehälter mit einem Gehirn, verbunden mit einem Computer; auf dem Bildschirm eine Landschaft');
          s.append(sv('rect', { x: 70, y: 40, width: 100, height: 100, rx: 8, fill: '#3a6ab8', opacity: 0.4, stroke: '#9fc4ff', 'stroke-width': 2 }), sv('path', { d: 'M90 96C86 70 108 60 120 64C134 56 156 66 150 92C150 106 98 110 90 96Z', fill: '#f4a8c0' }));
          bildschirm(s, 250, 40, 120, 80, '#0f1a3a'); const bild = sv('g', { opacity: 0 }); bild.append(sv('rect', { x: 250, y: 40, width: 120, height: 80, fill: '#6a9ad6' }), sv('path', { d: 'M250 120L290 80L320 104L340 90L370 120Z', fill: '#4f8f3f' }), sv('circle', { cx: 345, cy: 60, r: 9, fill: '#ffd75e' })); s.append(bild);
          const kabel = sv('path', { d: 'M170 90C200 90 220 80 250 80', stroke: '#8f9cc0', 'stroke-width': 3, fill: 'none', opacity: 0.2 }); s.append(kabel);
          sbtn(ctx, 'Anschließen', b => { b.disabled = true; kabel.setAttribute('opacity', 1); bild.setAttribute('opacity', 1); ctx.cap('Alles wirkt echt. Woran würdest du den Unterschied merken?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sinneseindrücke allein beweisen nicht, dass es die Außenwelt gibt.', ok: 1 }, { t: 'Gehirne kann man mit guter Technik wirklich so am Leben halten.', fb: 'Es geht nicht um Technik, sondern um die Frage nach sicherem Wissen.' }, { t: 'Computer sind schon heute klüger als Menschen.', fb: 'Das ist nicht der Punkt. Was zeigt das Experiment über unser Wissen?' }],
          ok: 'Der Philosoph Hilary Putnam (1981) dachte das Experiment weiter. Ein ähnlicher Gedanke steckt schon in Descartes’ Frage, ob ein böser Geist uns täuscht.' })
      },
      { id: 'q1b3', pts: 2,
        q: 'Descartes zweifelt an allem: an den Sinnen, am Körper, sogar an der Mathematik. Doch eines kann er nicht bezweifeln. Ergänze seinen berühmten Gedanken.',
        how: 'Streich alles, was zweifelhaft ist.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Liste von Dingen, die nacheinander durchgestrichen werden; am Ende bleibt ein Satz stehen');
          const L = ['die Welt draußen', 'mein Körper', 'meine Erinnerung', '2 + 3 = 5'];
          const Z = L.map((t, i) => { tx(s, 110, 40 + i * 24, t, 'sm', 'start'); const z = sv('path', { d: `M104 ${35 + i * 24}H${116 + t.length * 7}`, stroke: '#d94a4a', 'stroke-width': 2.5, opacity: 0 }); s.append(z); return z; });
          const rest = tx(s, 210, 145, '', 'y'); let n = 0;
          sbtn(ctx, 'Bezweifeln', b => { if (n < 4) Z[n++].setAttribute('opacity', 1); if (n === 4) { b.disabled = true; rest.textContent = 'Aber: Ich zweifle gerade.'; ctx.cap('Wer zweifelt, denkt. Und wer denkt, muss da sein.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Ich [[0]], also [[1]] ich.',
          chips: [C('d', 'denke'), C('b', 'bin'), C('s', 'sehe'), C('w', 'weiß')], want: ['d', 'b'],
          ok: 'René Descartes (1637): „Ich denke, also bin ich.“ Selbst ein Täuscher könnte mich nur täuschen, wenn ich existiere. Das war sein sicherer Grund.' })
      }
    ]
  },
  {
    block: 0, title: 'Vom Mythos zum Logos', sub: 'E10 1',
    steps: [
      { id: 'q1c1e', pts: 1, ein: 1,
        q: 'Ein Gewitter zieht auf. Die einen sagen: Zeus schleudert seine Blitze, weil er zornig ist. Die anderen fragen: Was in den Wolken erzeugt den Blitz? Was unterscheidet die beiden Erklärungen?',
        how: 'Lass es blitzen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Dunkle Wolken über dem Meer, aus denen auf Knopfdruck ein Blitz zuckt; links steht das Wort Mythos, rechts das Wort Logos');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#1a2040' }), sv('rect', { x: 0, y: 130, width: 420, height: 30, fill: '#1f3f7a' }));
          [[80, 40], [140, 30], [210, 44], [280, 32], [340, 42]].forEach(([x, y]) => s.append(sv('ellipse', { cx: x, cy: y, rx: 50, ry: 22, fill: '#3a3f5a' })));
          const bl = sv('path', { d: 'M210 56l-14 30h12l-10 34 28 -44h-14l10 -20Z', fill: '#ffe9a0', opacity: 0 }); s.append(bl);
          tx(s, 70, 100, 'Mythos', 'y sm'); tx(s, 350, 100, 'Logos', 'b sm');
          sbtn(ctx, 'Blitz', () => { bl.setAttribute('opacity', 1); ctx.later(() => bl.setAttribute('opacity', 0), REDUCED ? 600 : 300); ctx.cap('Ein Gott, der zürnt, oder Ladungen, die sich entladen?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Mythos erzählt vom Willen der Götter, der Logos sucht prüfbare Ursachen in der Natur.', ok: 1 }, { t: 'Der Mythos ist immer falsch und wertlos, nur der Logos hat den Menschen etwas zu sagen.', fb: 'Mythen tragen viel Weisheit über Menschen. Aber sie erklären die Natur nicht prüfbar.' }, { t: 'Beide sagen das Gleiche, nur in anderen Worten.', fb: 'Der Unterschied liegt in der Art der Begründung.' }],
          ok: 'Mit den ersten Philosophen in Griechenland, um 600 v. Chr., beginnt dieser Schritt vom Mythos zum Logos: von der Erzählung zur vernünftigen Begründung.' })
      },
      { id: 'q1c1', pts: 2,
        q: 'Die ersten Philosophen suchten den Urstoff, aus dem alles besteht. Wer nahm was an?',
        how: 'Tippe auf die Elemente.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Fünf Zeichen: Wassertropfen, Luftwirbel, Flamme, vier Elemente im Kreis und kleine Kugeln');
          const E = [['Wasser', 'M50 50C40 70 40 84 50 90C60 84 60 70 50 50Z', '#5aa2ff'], ['Luft', 'M110 60q20 -10 30 4q-20 0 -14 12q14 4 22 -6', '#9fc4ff'], ['Feuer', 'M210 92c-16 -8 -12 -30 0 -42c4 14 14 10 12 26c6 -4 8 -10 6 -16c10 12 8 30 -18 32Z', '#ff8a4c']];
          E.forEach(([n, d, c], i) => { s.append(sv('path', { d, fill: i === 1 ? 'none' : c, stroke: c, 'stroke-width': i === 1 ? 4 : 0 })); tx(s, [50, 130, 210][i], 120, n, 'sm'); });
          [0, 1, 2, 3].forEach(i => s.append(sv('circle', { cx: 290 + 14 * Math.cos(i * Math.PI / 2), cy: 72 + 14 * Math.sin(i * Math.PI / 2), r: 8, fill: ['#5aa2ff', '#9fc4ff', '#ff8a4c', '#8a5a2c'][i] }))); tx(s, 290, 120, 'vier Elemente', 'sm');
          const r = RND(3); for (let i = 0; i < 12; i++) s.append(sv('circle', { cx: (350 + r() * 50).toFixed(1), cy: (52 + r() * 40).toFixed(1), r: 3, fill: '#c8ced9' })); tx(s, 375, 120, 'Atome', 'sm');
          const W = [[50, 'Thales von Milet sah: Ohne Wasser lebt nichts, und Wasser kann fest, flüssig und gasförmig sein.'], [130, 'Anaximenes: Luft verdichtet sich zu Wolken, Wasser und Stein, verdünnt wird sie zu Feuer.'], [210, 'Heraklit: Alles fließt und wandelt sich wie ein ewig lebendiges Feuer.'], [290, 'Empedokles: Nicht ein Stoff, sondern vier Elemente mischen sich zu allem.'], [375, 'Demokrit: Alles besteht aus winzigen, unteilbaren Teilchen, griechisch atomos.']];
          W.forEach(([x, t]) => { const z = sv('rect', { x: x - 38, y: 30, width: 76, height: 100, fill: 'transparent' }); s.append(z); tap(z, () => ctx.cap(t + ' Alle suchten eine Erklärung aus der Natur selbst, ohne Götter.'), 'Urstoff'); });
          return s;
        },
        ui: Task.match({ pairs: [['Thales', 'Wasser'], ['Anaximenes', 'Luft'], ['Heraklit', 'Feuer, alles fließt'], ['Empedokles', 'Erde, Wasser, Luft und Feuer'], ['Demokrit', 'unteilbare Teilchen, die Atome']],
          ok: 'Die Antworten waren falsch, die Frage war genial: Gibt es hinter der Vielfalt ein einfaches Prinzip? Demokrits Atome kehren in der Physik wieder.' })
      }
    ]
  },
  {
    block: 0, title: 'Sophisten und Sokrates', sub: 'E10 1',
    steps: [
      { id: 'q1d1e', pts: 1, ein: 1,
        q: 'Tom kommt aus dem Schnee und hält die Hand ins Becken: „Das Wasser ist warm.“ Lea kommt aus der Sauna: „Das Wasser ist kalt.“ Wer hat recht?',
        how: 'Halte das Thermometer hinein.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Wasserbecken; links Schneeflocke für Tom, rechts Hitzewellen für Lea, in der Mitte ein Thermometer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('path', { d: 'M90 70V130H330V70', fill: 'none', stroke: '#9aa6c4', 'stroke-width': 4 }), sv('rect', { x: 92, y: 86, width: 236, height: 42, fill: '#3a6ad0', opacity: 0.8 }));
          tx(s, 60, 50, 'Tom: warm', 'b sm'); tx(s, 360, 50, 'Lea: kalt', 'y sm');
          s.append(sv('path', { d: 'M60 62v28M48 69l24 14M48 83l24 -14', stroke: '#9fc4ff', 'stroke-width': 3, 'stroke-linecap': 'round' }), sv('path', { d: 'M350 92c-6 -8 6 -14 0 -22M362 92c-6 -8 6 -14 0 -22M374 92c-6 -8 6 -14 0 -22', fill: 'none', stroke: '#ff8a4c', 'stroke-width': 3, 'stroke-linecap': 'round' }));
          const th = sv('g', { opacity: 0 }); th.append(sv('rect', { x: 204, y: 20, width: 12, height: 96, rx: 6, fill: '#eef2fb' }), sv('rect', { x: 207, y: 70, width: 6, height: 44, fill: '#d94a4a' }), sv('circle', { cx: 210, cy: 116, r: 9, fill: '#d94a4a' })); tx(th, 250, 70, '24 °C', 'y'); s.append(th);
          sbtn(ctx, 'Thermometer', () => { th.setAttribute('opacity', 1); ctx.cap('Das Gefühl hängt von der Hand ab, die Messung nicht.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide sagen, was sie empfinden. Die Temperatur zeigt das Thermometer.', ok: 1 }, { t: 'Nur Tom. Er hält die Hand ins Becken und spürt, dass es warm ist.', fb: 'Lea empfindet ehrlich etwas anderes. Prüf mit dem Thermometer.' }, { t: 'Keiner, denn Wasser hat selbst keine Temperatur.', fb: 'Halte das Thermometer hinein.' }],
          ok: 'Hängt die Wahrheit vom Menschen ab, oder gibt es etwas, das für alle gilt? Genau darüber stritten die Sophisten und Sokrates.' })
      },
      { id: 'q1d1', pts: 2,
        q: 'Der Sophist Protagoras sagte: „Der Mensch ist das Maß aller Dinge.“ Wie kann man den Satz deuten?',
        how: 'Miss mit verschiedenen Maßen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Menschen halten die Hand in dasselbe Wasser; dem einen kommt es warm vor, dem anderen kalt');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#2a2a3a' }), sv('rect', { x: 172, y: 100, width: 76, height: 40, fill: '#2f5a9a' }));
          const A = figurSeite(s, 152, 141, '#ff8a4c', 1.6, 'steht', { pose: { sp: [16, 28, 38], head: 8 } }), B = figurSeite(s, 268, 141, '#5aa2ff', 1.6, 'steht', { links: 1, pose: { sp: [15, 27, 37], head: 6 } });
          s.append(sv('rect', { x: 172, y: 104, width: 76, height: 36, fill: '#5aa2e8', opacity: 0.55 }), sv('path', { d: 'M166 96H172V140H248V96H254V146H166Z', fill: '#8f9cc0' }));
          const a = blase(s, 30, 40, 'Warm!', '#6a3a2a'), b = blase(s, 390, 40, 'Kalt!', '#2a4a8a', true); a.setAttribute('opacity', 0); b.setAttribute('opacity', 0);
          const set = k => { const q = [lerp(19, 21, k), lerp(-30, -20.5, k)]; greif(A, q, null, { offen: 1 }); greif(B, [-q[0], q[1]], null, { offen: 1 }); }; set(0);
          sbtn(ctx, 'Fühlen', bt => { bt.disabled = true; play(ctx, 0.9, k => set(ease(k)), () => { a.setAttribute('opacity', 1); b.setAttribute('opacity', 1); ctx.cap('Wer aus dem Schnee kommt, findet es warm. Wer aus der Sonne kommt, kalt.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Was wir wahrnehmen und für richtig halten, hängt vom Menschen ab.', ok: 1 }, { t: 'Menschen sind die größten und stärksten Lebewesen auf der Erde.', fb: 'Es geht nicht um Körpergröße, sondern um den Maßstab des Urteilens.' }, { t: 'Nur kluge Philosophen dürfen über andere Menschen urteilen.', fb: 'Protagoras meint gerade jeden Menschen.' }],
          ok: 'Heute zeigt sich die Frage etwa so: Ist alles nur Meinung? Demokratie braucht beides: Respekt vor anderen Sichtweisen und gemeinsame Fakten.' })
      },
      { id: 'q1d2', pts: 2,
        q: 'Der Sophist Gorgias stellte drei Thesen auf, eine radikaler als die andere. Bring sie in die richtige Reihenfolge.',
        how: 'Stapel die Zweifel.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Stufen nach unten: Sein, Erkennen, Mitteilen; jede wird bestritten');
          const N = ['Sein', 'Erkennen', 'Mitteilen'];
          const K = N.map((n, i) => { const g = sv('g', { opacity: 0.3 }); g.append(sv('rect', { x: 60 + i * 110, y: 30 + i * 30, width: 100, height: 40, rx: 6, fill: '#1b1070', stroke: FARB[i], 'stroke-width': 2 })); tx(g, 110 + i * 110, 56 + i * 30, n, 'sm'); g.append(sv('path', { d: `M${70 + i * 110} ${50 + i * 30}H${150 + i * 110}`, stroke: '#d94a4a', 'stroke-width': 3 })); s.append(g); return g; });
          let n = 0; sbtn(ctx, 'Nächste These', b => { K[n++].setAttribute('opacity', 1); if (n === 3) { b.disabled = true; ctx.cap('Ein Skeptiker treibt den Zweifel bis zum Ende.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]',
          chips: [C('n', 'Nichts ist.'), C('e', 'Wenn etwas wäre, könnte man es nicht erkennen.'), C('m', 'Wenn man es erkennen könnte, könnte man es nicht mitteilen.')], want: ['n', 'e', 'm'],
          ok: 'Gorgias von Leontinoi (5. Jh. v. Chr.). Man kann fragen: Teilt er uns nicht gerade etwas mit? Skepsis ist nützlich, wird aber widersprüchlich, wenn sie alles bestreitet.' })
      },
      { id: 'q1d3', pts: 2,
        q: 'Ein Truthahn wird jeden Morgen um neun gefüttert, hundert Tage lang. Er schließt: Ich werde immer um neun gefüttert. Am Tag vor Weihnachten kommt der Bauer, aber nicht mit Futter. Was zeigt das?',
        how: 'Zähl die Tage.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Kalender mit hundert gleichen grünen Tagen; darunter ein rotes Feld für den Tag 101');
          const T = []; for (let i = 0; i < 100; i++) { const t = sv('rect', { x: 30 + (i % 20) * 18, y: 10 + Math.floor(i / 20) * 22, width: 14, height: 18, rx: 2, fill: '#5fd17a', opacity: 0.2 }); s.append(t); T.push(t); }
          const rot = sv('rect', { x: 30, y: 122, width: 14, height: 18, rx: 2, fill: '#d94a4a', opacity: 0.2 }), rt = tx(s, 52, 136, 'Tag 101', 'r sm', 'start'); s.append(rot);
          const set = v => { T.forEach((t, i) => t.setAttribute('opacity', i < v ? 1 : 0.2)); rot.setAttribute('opacity', v === 100 ? 1 : 0.2); rt.setAttribute('opacity', v === 100 ? 1 : 0); ctx.cap(v === 100 ? 'Jeder Tag bestätigt die Regel. Bis zu dem Tag, an dem sie nicht mehr gilt.' : ''); };
          slider(ctx, { label: 'Tage', min: 0, max: 100, step: 5, value: 0, fmt: v => v + ' Tage', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Aus vielen Beobachtungen folgt noch keine sichere Regel.', ok: 1 }, { t: 'Truthähne können nicht bis hundert zählen.', fb: 'Das Tier ist nur ein Bild. Es geht um unseren Schluss von Erfahrung auf Gesetz.' }, { t: 'Man sollte im Leben nie etwas erwarten, sonst wird man enttäuscht.', fb: 'Ohne Erwartungen könnten wir nicht leben. Aber wir sollten sie nicht für sicher halten.' }],
          ok: 'Das Bild geht auf Bertrand Russell zurück, der Gedanke auf den Schotten David Hume (18. Jh.). Er zeigte: Dass die Sonne morgen aufgeht, erwarten wir nur aus Gewohnheit, beweisen können wir es nicht. Auch Friedrich Nietzsche bezweifelte später jede letzte Gewissheit.' })
      },
      { id: 'q1d4', pts: 2,
        q: 'Das Orakel von Delphi nannte Sokrates den weisesten Menschen. Er wunderte sich, prüfte viele angeblich Weise und merkte: Sie glaubten zu wissen, was sie nicht wussten. Was machte Sokrates weiser?',
        how: 'Frag die Fachleute.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Marktplatz in Athen; ein älterer Mann spricht nacheinander mit drei Menschen');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#c8b896' })); [22, 398].forEach(x => saeule(s, x, 150, 140, '#dfe6f5'));
          const so = figurSeite(s, 104, 151, '#eef2fb', 1.55, 'steht', { hairC: '#c8c8c8', antik: { bart: '#c8c8c8', rock: '#e8e2d0', umhang: '#8a7a5a', erw: 1 }, pose: { head: 4 } });
          s.append(sv('rect', { x: 324, y: 135, width: 52, height: 15, fill: '#b8a886' }), sv('rect', { x: 324, y: 135, width: 52, height: 4, fill: '#d0c29e' }));
          const P = [figurSeite(s, 200, 150, '#b03a3a', 1.55, 'steht', { links: 1, hairC: '#2a1a10', antik: { bart: '#2a1a10', rock: '#b03a3a', helm: 1 }, pose: { head: 6 } }), figur(s, 262, 153, '#3a6a8a', 1.55, { antik: { rock: '#3a6a8a', hairC: '#6a4a24', kranz: '#5a8a3a', erw: 1 } }), figurSeite(s, 348, 151, '#c8a060', 1.55, 'bank', { links: 1, hairC: '#7a7a7a', antik: { bart: '#9a9a9a', rock: '#c8a060' }, pose: { hip: [0, -27], sp: [2, 4, 10], head: 8 } })];
          const fr = tx(s, 210, 24, '', 'y sm'); let n = 0; const F = ['Was ist Tapferkeit?', 'Was ist Gerechtigkeit?', 'Was ist das Gute?'];
          sbtn(ctx, 'Fragen', b => { fr.textContent = F[n]; P[n].setAttribute('opacity', 0.4); n++; if (n === 3) { b.disabled = true; ctx.cap('Keiner kann es erklären. Aber alle hatten geglaubt, es zu wissen.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er wusste, dass er nichts sicher wusste.', ok: 1 }, { t: 'Er hatte mehr Bücher gelesen als alle anderen.', fb: 'Sokrates schrieb nichts auf. Seine Stärke war das Fragen.' }, { t: 'Er kannte die richtigen Antworten auf alle Fragen.', fb: 'Gerade das behauptete er nie.' }],
          ok: 'Sokrates nannte seine Gesprächskunst Hebammenkunst: Er bringt keine fertigen Antworten, sondern hilft dem anderen, die eigene Einsicht zur Welt zu bringen. 399 v. Chr. wurde er zum Tod verurteilt.' })
      },
      { id: 'q1d5', pts: 2,
        q: 'In Platons Dialog „Gorgias“ streitet Sokrates mit Kallikles. Der meint: Von Natur aus ist es gerecht, dass der Stärkere mehr hat. Sokrates behauptet das Gegenteil. Welche These vertritt Sokrates?',
        how: 'Hör das Gespräch.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Männer im Gespräch, zwischen ihnen wechseln die Sprechblasen');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#c8b896' }));
          figurSeite(s, 120, 141, '#eef2fb', 1.6, 'steht', { hairC: '#c8c8c8', antik: { bart: '#c8c8c8', rock: '#e8e2d0', umhang: '#8a7a5a', erw: 1 } }); figurSeite(s, 300, 141, '#d94a4a', 1.6, 'steht', { links: 1, bau: 'mann', hairC: '#3a2414', antik: { rock: '#a8323a', umhang: '#5a1a2a', guertel: '#e0c060' }, pose: { sp: [-4, -6, -2] } });
          const a = blase(s, 400, 40, 'Der Stärkere soll mehr haben!', '#6a2a3a', true), b = blase(s, 20, 80, 'Bist du sicher? Lass uns prüfen …', '#2f6a3f'); a.setAttribute('opacity', 0); b.setAttribute('opacity', 0);
          let n = 0; sbtn(ctx, 'Weiter', bt => { (n++ ? b : a).setAttribute('opacity', 1); if (n === 2) { bt.disabled = true; ctx.cap('Sokrates widerlegt nicht mit Gewalt, sondern mit Fragen.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Unrecht tun ist schlimmer als Unrecht erleiden.', ok: 1 }, { t: 'Der Stärkere hat immer recht, weil die Natur es so will.', fb: 'Das ist die These des Kallikles.' }, { t: 'Gerechtigkeit gibt es in Wahrheit gar nicht.', fb: 'Sokrates hält an der Gerechtigkeit fest, sogar als ihn das später das Leben kostet.' }],
          ok: 'Der sokratische Dialog prüft Behauptungen durch Fragen, deckt Widersprüche auf und fragt nach den Motiven hinter einem Urteil. Man kann ihn selbst üben.' })
      },
      { id: 'q1d6', pts: 2,
        q: 'Ein philosophischer Text lässt sich wie ein Gebäude in ein Strukturbild übertragen. Ordne die Teile eines Arguments in eine sinnvolle Reihenfolge.',
        how: 'Bau das Strukturbild.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Strukturbild: oben die These, darunter Begründung und Beispiel, daneben ein Einwand, unten das Fazit');
          const B = [[130, 14, 'These', '#ffc52e'], [20, 66, 'Begründung', '#5aa2ff'], [180, 66, 'Beispiel', '#5fd17a'], [306, 66, 'Einwand', '#ff6f9f'], [130, 122, 'Fazit', '#a58bff']];
          const K = B.map(([x, y, n, c]) => { const g = sv('g', { opacity: 0.25 }); g.append(sv('rect', { x, y, width: 90, height: 34, rx: 6, fill: '#1b1070', stroke: c, 'stroke-width': 2 })); tx(g, x + 45, y + 22, n, 'sm'); s.append(g); return g; });
          s.append(sv('path', { d: 'M175 48V58H65V66M175 58H225V66M65 100V112H175V122M225 100V112H175', stroke: '#5b6788', 'stroke-width': 2, fill: 'none' }), sv('path', { d: 'M270 83H306', stroke: '#ff6f9f', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
          let n = 0; sbtn(ctx, 'Nächster Baustein', b => { K[n++].setAttribute('opacity', 1); if (n === 5) { b.disabled = true; ctx.cap('Text und Grafik zusammen machen einen Gedankengang sichtbar.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]<br>5. [[4]]',
          chips: [C('t', 'These: Lügen ist immer falsch.'), C('b', 'Begründung: Lügen zerstört Vertrauen.'), C('p', 'Beispiel: Wer einmal lügt, dem glaubt man nicht mehr.'), C('e', 'Einwand: Und eine Lüge, die ein Leben rettet?'), C('f', 'Fazit: Lügen ist fast immer falsch; Ausnahmen brauchen starke Gründe.')], want: ['t', 'b', 'p', 'e', 'f'],
          ok: 'Beim Lesen eines philosophischen Textes fragt man: Welches Problem? Welche These? Welche Argumente? Welche Einwände? Welches Ergebnis? Das Strukturbild hält die Antworten fest.' })
      }
    ]
  }
);

/* ================= Ethik 10 · Lernbereich 2: Religionsphilosophie und vergleichende Religionsbetrachtung ================= */
function HERO2(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Treppe führt in den Nachthimmel zu einem Stern; Menschen stehen auf verschiedenen Stufen, einige schauen hinauf, andere zur Seite');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 70, 10, 10, 580, 160, 77);
  let d = 'M60 270'; for (let i = 0; i < 6; i++) d += 'h70v-30'; s.append(sv('path', { d: d + 'h60V300H60Z', fill: '#2a3a6a', stroke: '#5b6788', 'stroke-width': 2 }));
  const st = sv('path', { d: starPath(540, 60, 20, 8, 5), fill: '#ffc52e' }); s.append(st);
  [[100, 270, 0], [240, 210, 1], [380, 150, 2]].forEach(([x, y, i]) => i === 1 ? figur(s, x, y, FARB[i], 2.0) : figurSeite(s, x, y, FARB[i], 2.0, 'steht', { pose: { sp: [-6, -8, -10], head: -12 } }));
  figurSeite(s, 318, 180, '#5fd17a', 2.0, 'steht', { links: 1, hair: 'zopf' });
  host.append(el('div', { class: 'sc-cap', text: 'Woher, wohin, wozu? Religionen und Philosophie antworten verschieden.' }));
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; st.setAttribute('transform', `rotate(${(this.t * 10).toFixed(1)} 540 60)`); } });
}