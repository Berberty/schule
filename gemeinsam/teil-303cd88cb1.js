'use strict';/*teil*/

/* ================= Ethik 7 · Lernbereich 3: Erwachsen werden ================= */
function HERO3(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Treppe führt nach oben; eine Figur steigt Stufe um Stufe und wird dabei größer');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 50, 10, 10, 580, 150, 23);
  let d = 'M60 280'; for (let i = 0; i < 8; i++) d += `h60v-28`; s.append(sv('path', { d: d + 'h40V300H60Z', fill: '#2a3a6a', stroke: '#5b6788', 'stroke-width': 2 }));
  s.append(sv('path', { d: starPath(560, 50, 18, 8, 5), fill: '#ffc52e' }));
  const n0 = (figStart(s), FIGN), f = figurSeite(s, 0, 0, '#ffc52e', 1, 'geht'), f2 = (FIGN = n0, figurSeiteErw(s, 0, 0, '#ffc52e', 1, 'geht'));
  host.append(el('div', { class: 'sc-cap', text: 'Mehr Freiheit, mehr Verantwortung, Stufe um Stufe.' }));
  const lage = k => { const i = k * 8, x = 90 + i * 60, y = 280 - Math.floor(i) * 28; [f, f2].forEach((p, j) => { p.setAttribute('transform', `translate(${x.toFixed(1)} ${y}) scale(${(1 + k * 0.8).toFixed(2)})`); p.style.display = (i >= 5) === !!j ? '' : 'none'; }); };
  lage(0.6); if (REDUCED) return;
  ctx.add({ t: 0, tick(dt) { this.t += dt; lage((this.t * 0.08) % 1); } });
}

ALLCOURSE.push(
  {
    block: 2, title: 'Pubertät', sub: 'E7 3',
    steps: [
      { id: 'n3a1e', pts: 1, ein: 1,
        q: 'In der Pubertät verändert sich vieles. Was gehört wohin?',
        how: 'Lass die Jahre vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Figur wächst von Kind zu jungem Erwachsenen; daneben steigt eine Wachstumskurve');
          s.append(sv('path', { d: 'M230 170H400M230 170V20', stroke: '#5b6788', 'stroke-width': 2 }));
          const kurve = sv('path', { d: 'M230 150C270 146 290 140 310 110S350 50 400 44', stroke: '#5fd17a', 'stroke-width': 3, fill: 'none' }); s.append(kurve);
          const L = kurve.getTotalLength(); kurve.setAttribute('stroke-dasharray', L);
          tx(s, 315, 184, 'Alter 10 → 18', 'dim sm');
          const n0 = (figStart(s), FIGN), f = figur(s, 110, 170, '#ffc52e', 1), f2 = (FIGN = n0, figurErw(s, 110, 170, '#ffc52e', 1));
          const set = v => { kurve.setAttribute('stroke-dashoffset', (L * (1 - v / 8)).toFixed(1)); [f, f2].forEach((p, i) => { p.setAttribute('transform', `translate(110 170) scale(${(1.35 + v * 0.13).toFixed(2)})`); p.style.display = (v > 5) === !!i ? '' : 'none'; }); ctx.cap(v >= 3 && v <= 5 ? 'Wachstumsschub: bis zu 10 cm in einem Jahr.' : ''); };
          slider(ctx, { label: 'Alter', min: 0, max: 8, step: 1, value: 0, fmt: v => (10 + v) + ' Jahre', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['Körper', 'Gefühle', 'Beziehungen'],
          items: [{ t: 'Stimmbruch, Wachstumsschub', a: 0 }, { t: 'Haare wachsen an neuen Stellen', a: 0 }, { t: 'Stimmung schwankt schnell', a: 1 }, { t: 'sich oft unsicher fühlen', a: 1 }, { t: 'Freunde werden wichtiger', a: 2 }, { t: 'mehr Streit mit den Eltern', a: 2 }],
          ok: 'Bei Mädchen beginnt die Pubertät meist etwas früher als bei Jungen. Jeder hat sein eigenes Tempo, und das ist normal.' })
      },
      { id: 'n3a1', pts: 2,
        q: 'Warum schwankt die Stimmung in der Pubertät oft so stark?',
        how: 'Schau in die Baustelle.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Gehirn als Baustelle mit Absperrband und einem Kran');
          s.append(sv('path', { d: 'M130 120C90 120 90 60 130 50C140 20 200 20 210 40C230 18 300 24 300 60C330 70 330 120 290 124Z', fill: '#ff9fd0', stroke: '#c86a9a', 'stroke-width': 3 }));
          s.append(sv('path', { d: 'M110 140H320', stroke: '#ffc52e', 'stroke-width': 8, 'stroke-dasharray': '14 10' }));
          const kran = sv('g', {}); kran.append(sv('path', { d: 'M340 150V20H250M340 20l-20 20', stroke: '#ffc52e', 'stroke-width': 4, fill: 'none' }), sv('path', { d: 'M260 20v30', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('rect', { x: 252, y: 50, width: 16, height: 12, fill: '#5aa2ff' })); s.append(kran);
          const vorn = sv('circle', { cx: 138, cy: 70, r: 0, fill: '#5fd17a', opacity: 0.6 }); s.append(vorn);
          sbtn(ctx, 'Vorderen Teil zeigen', b => { b.disabled = true; play(ctx, 0.8, k => vorn.setAttribute('r', (24 * k).toFixed(1)), () => ctx.cap('Der Teil, der plant und bremst, wird zuletzt fertig.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil das Gehirn umgebaut wird und Hormone dazukommen.', ok: 1 }, { t: 'Weil Jugendliche sich absichtlich danebenbenehmen.', fb: 'Vieles geschieht, ohne dass man es will. Das zu wissen, hilft beim Gegensteuern.' }, { t: 'Das ist eine Krankheit, die man behandeln muss.', fb: 'Es ist eine ganz normale Entwicklung.' }],
          ok: 'Das ist keine Ausrede, aber eine Erklärung. Wer sie kennt, kann besser mit sich und anderen umgehen.' })
      },
      { id: 'n3a2', pts: 2,
        q: 'Sara, 13, will am Wochenende bis 22 Uhr mit Freunden weg. Ihre Eltern sagen nein. Was führt am ehesten weiter?',
        how: 'Bring die Waage ins Gleichgewicht.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage: auf der einen Seite Freiheit, auf der anderen Vertrauen');
          s.append(sv('path', { d: 'M210 40V160M170 160H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const b = sv('g', {}); b.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 })); s.append(b);
          const schild = (f, w) => { const g = sv('g', {}); g.append(sv('path', { d: 'M0 0V20', stroke: '#c8a060', 'stroke-width': 2 }), sv('rect', { x: -30, y: 20, width: 60, height: 30, rx: 6, fill: f })); tx(g, 0, 40, w, 'sm fs-d'); s.append(g); return g; }, SL = schild('#5aa2ff', 'Freiheit'), SR = schild('#5fd17a', 'Vertrauen');
          const set = v => { const r = (12 - 4 * v) * Math.PI / 180, ex = 120 * Math.cos(r), ey = 120 * Math.sin(r); SL.setAttribute('transform', `translate(${(210 - ex).toFixed(1)} ${(40 - ey).toFixed(1)})`); SR.setAttribute('transform', `translate(${(210 + ex).toFixed(1)} ${(40 + ey).toFixed(1)})`); b.setAttribute('transform', `translate(0 40) rotate(${(12 - 4 * v)} 210 0)`); ctx.cap(v === 3 ? 'Wer verlässlich ist, bekommt mehr Freiheit.' : ''); };
          slider(ctx, { label: 'Verlässlichkeit', min: 0, max: 3, step: 1, value: 0, fmt: v => ['keine', 'etwas', 'mehr', 'viel'][v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Einen Kompromiss vorschlagen und sich daran halten.', ok: 1 }, { t: 'Einfach trotzdem gehen.', fb: 'Damit verspielt sie das Vertrauen, das sie für mehr Freiheit braucht.' }, { t: 'Beleidigt schweigen, bis die Eltern nachgeben.', fb: 'Das ist eine Scheinlösung und kein Gespräch.' }],
          ok: 'Eltern müssen lernen loszulassen, Jugendliche, Vertrauen zu verdienen. Beide Seiten wachsen dabei.' })
      },
      { id: 'n3a3', pts: 2,
        q: 'Zur Pubertät gehört auch, dass sich die Sexualität entwickelt. Welche Aussage stimmt?',
        how: 'Tippe auf die Herzen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Herzen, die in verschiedenem Tempo schlagen');
          const herz = (x, c) => { const p = sv('path', { d: `M${x} 110C${x - 50} 70 ${x - 30} 30 ${x} 54C${x + 30} 30 ${x + 50} 70 ${x} 110Z`, fill: c }); s.append(p); return p; };
          const H = [herz(150, '#ff6f9f'), herz(270, '#a58bff')];
          let t = 0; ctx.add({ tick(dt) { t += REDUCED ? 0 : dt; H.forEach((h, i) => { const k = 1 + 0.08 * Math.max(0, Math.sin(t * (i ? 3 : 5))); h.setAttribute('transform', `translate(${(i ? 270 : 150) * (1 - k)} ${80 * (1 - k)}) scale(${k.toFixed(3)})`); }); } });
          const T = ['Dieses Herz schlägt schnell. Bei manchen beginnt die Pubertät früh.', 'Dieses Herz schlägt ruhiger. Bei anderen beginnt sie später. Beides ist normal.'];
          H.forEach((h, i) => tap(h, () => ctx.cap(T[i]), i ? 'rechtes Herz' : 'linkes Herz'));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jeder hat sein eigenes Tempo, und ein Nein gilt immer.', ok: 1 }, { t: 'Wer mit 13 noch nicht verliebt war, stimmt etwas nicht.', fb: 'Manche verlieben sich früh, manche später. Beides ist normal.' }, { t: 'Was alle anderen angeblich schon machen, muss man auch machen.', fb: 'Oft wird übertrieben. Und was man tut, entscheidet jeder selbst.' }],
          ok: 'Bei Fragen helfen Eltern, Ärzte, die Schulsozialarbeit oder die Nummer gegen Kummer (116 111).' })
      }
    ]
  },
  {
    block: 2, title: 'Wer bin ich?', sub: 'E7 3',
    steps: [
      { id: 'n3b1e', pts: 1, ein: 1,
        q: 'In einer Erzählung von Prodikos (überliefert bei Xenophon) steht der junge Herakles an einer Weggabelung. Ein Weg ist bequem und angenehm, der andere steil und mühsam, führt aber zu einem erfüllten Leben. Was will die Erzählung sagen?',
        how: 'Schau beide Wege entlang.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Weggabelung: links ein breiter, abfallender Weg, rechts ein schmaler Pfad bergauf zu einem Gipfel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#16346b' }), sv('path', { d: 'M260 180L380 30L420 60V190H220Z', fill: '#3a5a4a' }), sv('rect', { x: 0, y: 150, width: 420, height: 40, fill: '#2f5a3a' }));
          const L = sv('path', { d: 'M200 180C160 170 80 170 0 175', stroke: '#c8a87a', 'stroke-width': 26, fill: 'none', opacity: 0.6 }), R = sv('path', { d: 'M210 180C250 160 300 110 370 40', stroke: '#c8a87a', 'stroke-width': 6, fill: 'none', opacity: 0.6 }); s.append(L, R);
          s.append(sv('path', { d: starPath(380, 30, 12, 5, 5), fill: '#ffc52e' }));
          figur(s, 205, 180, '#ffc52e', 1.6, { bau: 'mann', hairC: '#3a2414', antik: { rock: '#c8803a', umhang: '#8a5a2a', hairC: '#3a2414' } });
          const set = v => { L.setAttribute('opacity', v === 0 ? 1 : 0.4); R.setAttribute('opacity', v === 1 ? 1 : 0.4); ctx.cap(v === 0 ? 'Bequem, aber es geht bergab.' : 'Steil, aber mit Ausblick.'); };
          slider(ctx, { label: 'Weg', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'steiler Pfad' : 'bequemer Weg', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jeder wählt selbst, und was sich lohnt, kostet oft Mühe.', ok: 1 }, { t: 'Man sollte immer den bequemsten Weg nehmen.', fb: 'Herakles entscheidet sich anders, und die Erzählung lobt ihn dafür.' }, { t: 'Der Weg ist vorherbestimmt, man kann nicht wählen.', fb: 'Gerade die Wahl ist der Kern der Erzählung.' }],
          ok: 'Das Bild vom „Scheideweg“ kennt man bis heute. In der Jugend stehen viele solche Entscheidungen an.' })
      },
      { id: 'n3b1', pts: 2,
        q: 'Was andere über mich wissen und was ich über mich weiß, ist nicht dasselbe. Ordne die vier Felder zu.',
        how: 'Öffne die Fensterläden.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Fenster mit vier Feldern, die sich nacheinander öffnen');
          const C2 = ['#5fd17a', '#ff8a4c', '#5aa2ff', '#6a6a7a'];
          const F2 = C2.map((c, i) => { const x = 130 + (i % 2) * 82, y = 20 + Math.floor(i / 2) * 76; s.append(sv('rect', { x, y, width: 78, height: 72, fill: c })); const l = sv('rect', { x, y, width: 78, height: 72, fill: '#8a5a2c', stroke: '#6b4422', 'stroke-width': 2 }); s.append(l); return l; });
          tx(s, 210, 176, 'Ich weiß es · ich weiß es nicht', 'dim sm');
          let n = 0; sbtn(ctx, 'Laden öffnen', () => { if (n < 4) F2[n++].setAttribute('opacity', 0); });
          return s;
        },
        ui: Task.match({
          pairs: [['öffentlich', 'Ich weiß es, andere wissen es auch.'], ['blinder Fleck', 'Andere sehen es, ich selbst nicht.'], ['geheim', 'Ich weiß es, andere nicht.'], ['unbekannt', 'Weder ich noch andere wissen es bisher.']],
          ok: 'Den blinden Fleck verkleinert man durch ehrliche Rückmeldungen anderer. So wird das Selbstbild genauer.' })
      },
      { id: 'n3b2', pts: 2,
        q: 'Was ist ein angemessenes Selbstwertgefühl?',
        how: 'Stell die Waage ein.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Waage mit Stärken auf der einen und Schwächen auf der anderen Seite');
          s.append(sv('path', { d: 'M210 30V150M170 150H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const b = sv('g', {}); b.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 })); s.append(b);
          const pfanne = w => { const g = sv('g', {}); g.append(sv('path', { d: 'M0 0L-26 26M0 0L26 26', stroke: '#c8a060', 'stroke-width': 2, fill: 'none' }), sv('path', { d: 'M-30 26h60', stroke: '#c8a060', 'stroke-width': 4 })); tx(g, 0, 44, w, 'sm'); s.append(g); return g; }, PL = pfanne('Stärken'), PR = pfanne('Schwächen');
          const T = ['Ich bin der Größte.', 'Ich sehe, was ich kann und was noch nicht.', 'Ich kann gar nichts.'];
          const set = v => { const r = (v - 1) * 14 * Math.PI / 180, ex = 120 * Math.cos(r), ey = 120 * Math.sin(r); PL.setAttribute('transform', `translate(${(210 - ex).toFixed(1)} ${(40 - ey).toFixed(1)})`); PR.setAttribute('transform', `translate(${(210 + ex).toFixed(1)} ${(40 + ey).toFixed(1)})`); b.setAttribute('transform', `translate(0 40) rotate(${(v - 1) * 14} 210 0)`); ctx.cap(T[v]); };
          slider(ctx, { label: 'Blick auf mich', min: 0, max: 2, step: 1, value: 0, fmt: v => ['überheblich', 'ausgewogen', 'klein gemacht'][v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die eigenen Stärken kennen und schätzen und zu den Schwächen stehen, ohne sich kleinzumachen.', ok: 1 }, { t: 'Sich immer besser finden als alle anderen.', fb: 'Das ist Überheblichkeit. Sie kippt leicht, sobald etwas misslingt.' }, { t: 'Nur auf die eigenen Fehler schauen, damit man nicht eingebildet wird.', fb: 'So wird man ungerecht gegen sich selbst.' }],
          ok: 'Selbstwert hängt nicht davon ab, in allem gut zu sein. Er wächst, wenn man sich mit allen Seiten annimmt.' })
      },
      { id: 'n3b3', pts: 2,
        q: 'Viele Jugendliche haben Idole: Sportler, Musikerinnen, Leute aus dem Netz. Wie geht man klug damit um?',
        how: 'Häng das Poster auf.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Poster mit einem Stern an der Wand; davor eine Figur, die es betrachtet');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#2a2550' }));
          const p = sv('g', { opacity: 0 }); p.append(sv('rect', { x: 230, y: 20, width: 110, height: 130, fill: '#3a1a4a', stroke: '#ffc52e', 'stroke-width': 3 }), sv('path', { d: starPath(285, 70, 30, 13, 5), fill: '#ffc52e' })); tx(p, 285, 130, 'Mein Idol', 'sm'); s.append(p);
          figurSeite(s, 140, 160, '#5aa2ff', 1.8, 'steht');
          sbtn(ctx, 'Aufhängen', b => { b.disabled = true; p.setAttribute('opacity', 1); ctx.cap('Was genau bewundere ich daran?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Fragen, was man bewundert, aber nicht alles kopieren.', ok: 1 }, { t: 'Alles nachmachen, was das Idol tut, trägt und kauft.', fb: 'Dann lebt man das Leben eines anderen.' }, { t: 'Idole sind immer schädlich.', fb: 'Vorbilder können anspornen. Es kommt darauf an, wie man mit ihnen umgeht.' }],
          ok: 'Was man im Netz sieht, ist oft geschönt. Ein gutes Vorbild kann auch die Nachbarin, der Trainer oder der große Bruder sein.' })
      },
      { id: 'n3b4', pts: 2,
        q: 'Peter Pan, eine Figur aus einem alten Kinderbuch, will niemals erwachsen werden und bleibt für immer im Nimmerland. Was entgeht ihm dabei?',
        how: 'Halte die Uhr an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Uhr, deren Zeiger stillstehen; daneben ein offenes Fenster zum Sternenhimmel');
          s.append(sv('rect', { x: 240, y: 20, width: 140, height: 120, fill: '#0c0640', stroke: '#8a5a2c', 'stroke-width': 6 }));
          const r = RND(4); for (let i = 0; i < 20; i++) s.append(sv('circle', { cx: (250 + r() * 120).toFixed(0), cy: (30 + r() * 100).toFixed(0), r: 1.2, fill: '#fff4c8' }));
          s.append(sv('circle', { cx: 120, cy: 80, r: 56, fill: '#eef2fb', stroke: '#5b6788', 'stroke-width': 4 }));
          const zg = sv('path', { d: 'M120 80V36', stroke: '#0d1630', 'stroke-width': 4, 'stroke-linecap': 'round' }); s.append(zg);
          let lauf = true, w = 0; ctx.add({ tick(dt) { if (lauf && !REDUCED) w += dt * 60; zg.setAttribute('transform', `rotate(${w.toFixed(0)} 120 80)`); } });
          sbtn(ctx, 'Zeit anhalten', b => { b.disabled = true; lauf = false; ctx.cap('Nichts ändert sich mehr. Auch nichts zum Guten.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein eigenes Leben mit Entscheidungen und Verantwortung.', ok: 1 }, { t: 'Gar nichts, Kindsein ist immer besser als Erwachsensein.', fb: 'Kindheit ist kostbar. Aber Erwachsenwerden bringt Freiheiten, die ein Kind nicht hat.' }, { t: 'Nur die Schule.', fb: 'Es geht um viel mehr: um das eigene Leben.' }],
          ok: 'Die Unsicherheit beim Erwachsenwerden ist nicht schön, aber sie gehört dazu. Sie ist der Preis für die Freiheit.' })
      }
    ]
  },
  {
    block: 2, title: 'Die Gruppe und ich', sub: 'E7 3',
    steps: [
      { id: 'n3c1e', pts: 1, ein: 1,
        q: 'In der Pause wollen alle aus deiner Clique bei einem Streich mitmachen, den du nicht gut findest. Was ist eine gute Haltung?',
        how: 'Hör die Stimmen der Gruppe.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Sprechblasen der Gruppe erscheinen nacheinander; zuletzt eine eigene, ruhige Antwort');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          const S = [['Komm schon!', 20, 20, 140], ['Alle machen mit!', 120, 62, 150], ['Sei kein Spielverderber!', 236, 20, 176], ['Ich mach nicht mit. Spielen wir was anderes?', 40, 112, 340]].map(([t, x, y, w], i) => { const g = zettel(s, x, y, w, 30, [t], { cls: i === 3 ? 'b sm' : 'sm', stroke: i === 3 ? '#5fd17a' : '#ff8a80' }); g.setAttribute('opacity', 0); return g; });
          let k = 0; sbtn(ctx, 'Weiter', () => { if (k < S.length) { S[k].setAttribute('opacity', 1); k++; ctx.cap(k < 4 ? 'Der Druck wächst.' : 'Eine klare, freundliche Antwort.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Freundlich sagen, dass ich nicht mitmache, und trotzdem zur Gruppe halten.', ok: 1 }, { t: 'Mitmachen, obwohl ich es nicht will, sonst gehöre ich nicht mehr dazu.', fb: 'Dann bestimmt die Gruppe, was du tust. Ist das noch deine Entscheidung?' }, { t: 'Nie wieder mit ihnen reden.', fb: 'Man kann bei sich bleiben, ohne die Freundschaft hinzuwerfen.' }],
          ok: 'Eine Gruppe gibt Halt. Gute Freunde halten aus, wenn einer mal Nein sagt.' })
      },
      { id: 'n3c1', pts: 2,
        q: 'Pinocchio lässt sich von seinem Freund Docht überreden, ins Spielzeugland mitzukommen. Dort gibt es keine Schule und keine Regeln. Am Ende verwandeln sich beide in Esel. Was erzählt die Geschichte?',
        how: 'Folge der Kutsche.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Kutsche fährt in ein buntes Land; die Fahrgäste bekommen lange Ohren');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#5a4a3a' }), sv('rect', { x: 300, y: 30, width: 110, height: 110, fill: '#ff6f9f', opacity: 0.4 }));
          tx(s, 355, 24, 'Spielzeugland', 'sm');
          const k = sv('g', {}); k.append(sv('rect', { x: -40, y: -50, width: 80, height: 40, rx: 6, fill: '#a8723c' }), sv('circle', { cx: -24, cy: -6, r: 8, fill: '#3a2a20' }), sv('circle', { cx: 24, cy: -6, r: 8, fill: '#3a2a20' }));
          const kiste = [...k.childNodes]; const A2 = figurSeite(k, -20, -27, '#ffc52e', 0.9, 'bank'), B2 = figurSeite(k, 14, -26, '#5aa2ff', 0.9, 'bank'); k.append(...kiste); const ohr = sv('g', { opacity: 0 }); [A2, B2].forEach(f => { const [x, y] = f.punkt(f.J.hp(-1, -7)); ohr.append(sv('path', { d: `M${(x - 2).toFixed(1)} ${y.toFixed(1)}l-4 -16 4 1 3 15M${(x + 1).toFixed(1)} ${y.toFixed(1)}l1 -16 4 2 -2 14`, fill: '#9aa6c4' })); }); k.append(ohr); s.append(k);
          const set = v => { k.setAttribute('transform', `translate(${(44 + 28 * v).toFixed(0)} 156) scale(1.5)`); ohr.setAttribute('opacity', v >= 10 ? 1 : 0); ctx.cap(v === 0 ? '„Komm doch mit, alle fahren!“' : v >= 10 ? 'Aus Spaß ohne Ende wird ein Leben als Lasttier.' : ''); };
          slider(ctx, { label: 'Fahrt', min: 0, max: 10, step: 1, value: 0, fmt: v => v >= 10 ? 'angekommen' : 'unterwegs', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer anderen blind folgt, kann ins Unglück geraten.', ok: 1 }, { t: 'Freunde haben immer recht, man soll auf sie hören.', fb: 'Docht ist Pinocchios Freund, und trotzdem führt er ihn in die Irre.' }, { t: 'Spielen ist gefährlich, man sollte nur lernen.', fb: 'Spielen ist gut. Gefährlich ist, dass beide alles andere aufgeben.' }],
          ok: 'Carlo Collodi schrieb „Pinocchio“ vor über 140 Jahren. Gruppendruck kannten auch die Menschen damals.' })
      },
      { id: 'n3c2', pts: 2,
        q: 'In einem berühmten Versuch von Solomon Asch sollten Menschen Linien vergleichen. Alle anderen in der Gruppe waren eingeweiht und gaben absichtlich eine falsche Antwort. Was geschah?',
        how: 'Frag die Gruppe.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Eine Vergleichslinie und drei Linien A, B und C; darunter eine Reihe von Personen');
          s.append(sv('path', { d: 'M60 30V100', stroke: '#eef2fb', 'stroke-width': 5 })); tx(s, 60, 114, 'Vergleich', 'dim sm');
          [[180, 45, 'A'], [240, 70, 'B'], [300, 90, 'C']].forEach(([x, h, n]) => { s.append(sv('path', { d: `M${x} ${100 - h}V100`, stroke: '#eef2fb', 'stroke-width': 5 })); tx(s, x, 114, n, 'sm'); });
          const P = []; [203, 199, 204, 200, 203, 199].forEach((y, i) => P.push([i % 3 === 1 ? figurSeiteErw(s, 46 + i * 66, y, i === 5 ? '#ffc52e' : '#9aa6c4', 1.3, 'steht', { links: 1 }) : figurErw(s, 46 + i * 66, y, i === 5 ? '#ffc52e' : '#9aa6c4', 1.3, i === 5 ? { tilt: 7 } : {}), tx(s, 46 + i * 66, 132, '', 'y sm')]));
          sbtn(ctx, 'Antworten', b => { b.disabled = true; P.forEach(([f, t], i) => ctx.later(() => { t.textContent = i < 5 ? '„A“' : '„A …?“'; }, REDUCED ? 0 : i * 400)); ctx.later(() => ctx.cap('Richtig wäre B. Trotzdem zögert die letzte Person.'), REDUCED ? 0 : 2400); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Viele schlossen sich der falschen Mehrheit an.', ok: 1 }, { t: 'Niemand ließ sich beeinflussen.', fb: 'Das Ergebnis überraschte gerade deshalb, weil so viele nachgaben.' }, { t: 'Alle merkten sofort, dass es ein Test war.', fb: 'Die Versuchspersonen wussten nicht, dass die anderen eingeweiht waren.' }],
          ok: 'Und noch etwas zeigte der Versuch: Wenn nur eine weitere Person widersprach, fiel es allen viel leichter, bei der Wahrheit zu bleiben.' })
      },
      { id: 'n3c3', pts: 2,
        q: 'Anpassung ist nicht immer schlecht. Wann ist sie in Ordnung, wann nicht?',
        how: 'Tippe auf die Gruppe.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Gruppe von Figuren; eine steht etwas abseits und überlegt');
          const g = sv('g', {}); s.append(g); [[78, 141, 'r'], [114, 136, null], [152, 142, 'l'], [192, 138, null]].forEach(([x, y, a], i) => a ? figurSeite(g, x, y, FARB[i], 1.4, 'steht', { links: a === 'l' }) : figur(g, x, y, FARB[i], 1.4));
          figurSeite(s, 322, 140, '#5fd17a', 1.4, 'steht', { links: 1, pose: { head: 8 } }); const fr = tx(s, 320, 70, '?', 'y big');
          tapZone(s, 54, 66, 162, 82, () => ctx.cap('Dazugehören ist schön. Aber nicht um jeden Preis.'), 'Gruppe');
          return s;
        },
        ui: Task.classify({ cats: ['in Ordnung', 'nicht in Ordnung'],
          items: [{ t: 'sich ähnlich kleiden wie die Freunde', a: 0 }, { t: 'sich an die Regeln der Mannschaft halten', a: 0 }, { t: 'die Lieblingsmusik der Clique mal anhören', a: 0 }, { t: 'beim Lästern mitmachen, um dazuzugehören', a: 1 }, { t: 'bei einer gefährlichen Mutprobe mitmachen', a: 1 }, { t: 'die eigene Meinung verschweigen, obwohl Unrecht geschieht', a: 1 }],
          ok: 'Der Maßstab: Schadet es mir oder anderen? Und könnte ich es auch vor mir selbst begründen?' })
      }
    ]
  },
  {
    block: 2, title: 'Rechte und Pflichten', sub: 'E7 3',
    steps: [
      { id: 'n3d1e', pts: 1, ein: 1,
        q: 'Was darfst du heute, was du mit 6 Jahren noch nicht durftest?',
        how: 'Schieb das Alter nach oben.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Listen: was ein Kind mit 6 darf und was mit 13 dazukommt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          zettel(s, 20, 16, 170, 120, ['Mit 6:', 'mit Eltern einkaufen', 'früh ins Bett', 'Schulweg begleitet'], { left: true });
          const B = zettel(s, 230, 16, 170, 120, ['Mit 13 dazu:', 'eigenes Taschengeld', 'allein zur Schule', 'länger aufbleiben', 'Aufgaben im Haushalt'], { left: true, stroke: '#ffd75e' }); B.setAttribute('opacity', 0);
          slider(ctx, { label: 'Alter', min: 6, max: 13, step: 7, value: 6, fmt: v => v + ' Jahre', on: v => { B.setAttribute('opacity', v > 6 ? 1 : 0); ctx.cap(v > 6 ? 'Mehr Freiheit, und auch mehr Pflichten.' : 'Mit 6 entscheiden meist die Eltern.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Vieles, denn mit dem Alter wachsen die Rechte.', ok: 1 }, { t: 'Nichts, Rechte bekommt man erst mit 18.', fb: 'Schieb das Alter nach oben: Schon jetzt ist einiges dazugekommen.' }, { t: 'Mit dem Alter werden die Rechte weniger.', fb: 'Umgekehrt: Sie werden mehr.' }],
          ok: 'Und mit den Rechten wachsen die Pflichten. Wie das Gesetz das regelt, zeigt diese Station.' })
      },
      { id: 'n3d1', pts: 2,
        q: 'Mit dem Alter wachsen Rechte und Pflichten. Was gilt ab welchem Alter?',
        how: 'Steig die Altersleiter hoch.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Leiter mit Sprossen für 7, 14, 16 und 18 Jahre; eine Figur steigt hoch');
          s.append(sv('path', { d: 'M150 180V10M230 180V10', stroke: '#8a5a2c', 'stroke-width': 6 }));
          const A = [7, 14, 16, 18]; A.forEach((a, i) => { const y = 160 - i * 42; s.append(sv('path', { d: `M150 ${y}H230`, stroke: '#8a5a2c', 'stroke-width': 5 })); tx(s, 260, y + 5, a + ' Jahre', 'y sm', 'start'); });
          const n0 = (figStart(s), FIGN), f = figur(s, 190, 0, '#5aa2ff', 1.0), f2 = (FIGN = n0, figurErw(s, 190, 0, '#5aa2ff', 1.0));
          const NEU = ['Neu: Mit Taschengeld darf man kleine Dinge selbst kaufen.', 'Neu: Wer eine Straftat begeht, muss vor ein Jugendgericht. Und man wählt selbst seine Religion.', 'Neu: Man darf bei der Europawahl mitwählen.', 'Neu: Man ist volljährig und entscheidet alles selbst.'];
          const set = v => { [f, f2].forEach((p, i) => { p.setAttribute('transform', `translate(190 ${160 - v * 42}) scale(1.0)`); p.style.display = (v > 1) === !!i ? '' : 'none'; }); ctx.cap(A[v] + ' Jahre. ' + NEU[v]); };
          slider(ctx, { label: 'Alter', min: 0, max: 3, step: 1, value: 0, fmt: v => A[v] + ' Jahre', on: set }); set(0);
          return s;
        },
        ui: Task.match({
          pairs: [['7 Jahre', 'beschränkt geschäftsfähig, kleine Käufe mit Taschengeld'], ['14 Jahre', 'strafmündig und frei in der Wahl der Religion'], ['16 Jahre', 'Wahlrecht bei der Europawahl'], ['18 Jahre', 'volljährig']],
          ok: 'Ab 14 gilt das Jugendstrafrecht: Wer eine Straftat begeht, muss sich vor Gericht verantworten, mit Strafen, die vor allem erziehen sollen.' })
      },
      { id: 'n3d2', pts: 2,
        q: 'Der Taschengeldparagraph (§ 110 BGB): Jugendliche dürfen mit ihrem Taschengeld bestimmte Dinge ohne Zustimmung der Eltern kaufen. Was gilt für einen 13-Jährigen?',
        how: 'Fülle den Geldbeutel.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Geldbeutel mit Münzen und daneben ein Handyvertrag');
          s.append(sv('rect', { x: 60, y: 50, width: 120, height: 80, rx: 12, fill: '#8a5a2c' }), sv('path', { d: 'M60 70H180', stroke: '#6b4422', 'stroke-width': 3 }));
          const M = []; for (let i = 0; i < 5; i++) { const m = muenze(s, 90 + i * 16, 104, 9); m.setAttribute('opacity', 0); M.push(m); }
          s.append(sv('rect', { x: 260, y: 30, width: 90, height: 110, fill: '#eef2fb' })); [50, 64, 78, 92, 106].forEach(y => s.append(sv('path', { d: `M270 ${y}h70`, stroke: '#9aa6c4', 'stroke-width': 2 }))); tx(s, 305, 128, '24 Monate', 'ink sm');
          let n = 0; sbtn(ctx, 'Taschengeld', () => { if (n < 5) M[n++].setAttribute('opacity', 1); ctx.cap(n >= 5 ? 'Erspartes Taschengeld darf er ausgeben.' : ''); });
          return s;
        },
        ui: Task.classify({ cats: ['darf er allein', 'braucht die Eltern'],
          items: [{ t: 'Kopfhörer für 30 € vom gesparten Taschengeld', a: 0 }, { t: 'ein Buch', a: 0 }, { t: 'eine Kinokarte', a: 0 }, { t: 'einen Handyvertrag über 24 Monate', a: 1 }, { t: 'ein Kauf auf Raten', a: 1 }, { t: 'ein Streaming-Abo, das jeden Monat kostet', a: 1 }],
          ok: 'Bei laufenden Kosten und Ratenzahlungen müssen die Eltern zustimmen. Sie sollen Jugendliche vor Schulden schützen.' })
      },
      { id: 'n3d3', pts: 2,
        q: 'Das Jugendschutzgesetz soll junge Menschen schützen. Was ist mit 13 Jahren erlaubt, was erst später?',
        how: 'Tippe auf die Schilder.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei runde Schilder mit den Zahlen 12, 16 und 18');
          [[90, 12, '#5fd17a'], [210, 16, '#ffc52e'], [330, 18, '#d94a4a']].forEach(([x, n, c]) => { const g = sv('g', {}); g.append(sv('circle', { cx: x, cy: 70, r: 40, fill: '#eef2fb', stroke: c, 'stroke-width': 8 })); tx(g, x, 82, String(n), 'ink big'); s.append(g); tap(g, () => ctx.cap(n === 12 ? 'Filme ab 12 darf man mit 13 sehen.' : n === 16 ? 'Ab 16: allein bis Mitternacht in Gaststätten und Bier oder Wein kaufen.' : 'Ab 18: Zigaretten, Schnaps und Spielhallen.'), 'Schild ' + n); });
          return s;
        },
        ui: Task.classify({ cats: ['mit 13 erlaubt', 'erst später'],
          items: [{ t: 'einen Film „ab 12“ im Kino sehen', a: 0 }, { t: 'tagsüber allein im Café etwas essen', a: 0 }, { t: 'ein Buch kaufen', a: 0 }, { t: 'Zigaretten kaufen', a: 1 }, { t: 'allein bis Mitternacht in der Disco', a: 1 }, { t: 'Schnaps kaufen', a: 1 }],
          ok: 'Diese Regeln sind keine Schikane. Sie schützen in einem Alter, in dem Körper und Gehirn noch wachsen.' })
      },
      { id: 'n3d4', pts: 2,
        q: 'Was haben Freiheit und Verantwortung miteinander zu tun?',
        how: 'Lass beide wachsen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Zwei Säulen, Freiheit und Verantwortung, die gemeinsam wachsen und ein Dach tragen');
          const A = sv('rect', { x: 120, width: 50, fill: '#5aa2ff' }), B = sv('rect', { x: 250, width: 50, fill: '#5fd17a' }), D = sv('rect', { x: 100, width: 220, height: 12, fill: '#e0b44a' }); s.append(A, B, D);
          tx(s, 145, 166, 'Freiheit', 'sm'); tx(s, 275, 166, 'Verantwortung', 'sm');
          const set = (fr, ve) => { A.setAttribute('y', 150 - fr); A.setAttribute('height', fr); B.setAttribute('y', 150 - ve); B.setAttribute('height', ve); D.setAttribute('y', 138 - fr); D.setAttribute('transform', `rotate(${(Math.asin((fr - ve) / 150) * 180 / Math.PI).toFixed(1)} 170 ${150 - fr})`); }; /* das Dach liegt auf „Freiheit“ auf, sein rechtes Ende auf „Verantwortung“ */
          set(20, 20);
          sbtn(ctx, 'Nur Freiheit', () => { set(100, 20); ctx.cap('Das Dach kippt.'); });
          sbtn(ctx, 'Beides', () => { set(110, 110); ctx.cap('Beide gemeinsam tragen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer selbst entscheidet, steht auch für die Folgen ein.', ok: 1 }, { t: 'Freiheit heißt, dass man für nichts mehr verantwortlich ist.', fb: 'Probiere „Nur Freiheit“: Das Dach kippt.' }, { t: 'Verantwortung haben nur Erwachsene.', fb: 'Schon wer einen Hund ausführt oder auf jüngere Geschwister aufpasst, trägt Verantwortung.' }],
          ok: 'Erwachsen wird man nicht an einem Tag. Man wächst Stück für Stück in Freiheit und Verantwortung hinein.' })
      }
    ]
  }
);