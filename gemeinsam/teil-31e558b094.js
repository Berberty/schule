'use strict';/*teil*/

/* ================= Ethik 13 · Lernbereich 1: Recht und Gerechtigkeit ================= */
function HERO1(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Justitia mit Waage und verbundenen Augen vor einem Gerichtsgebäude im Abendlicht');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 40, 10, 10, 580, 120, 13);
  s.append(sv('rect', { x: 0, y: 250, width: 600, height: 50, fill: '#2a2444' }), sv('path', { d: 'M360 90L470 50L580 90Z', fill: '#c8ced9' }), sv('rect', { x: 360, y: 90, width: 220, height: 10, fill: '#b8bfcc' }));
  [380, 430, 480, 530].forEach(x => saeule(s, x + 10, 250, 150, '#dfe3ea'));
  figurSeite(s, 170, 250, '#e4dcc4', 2.3, 'steht', { hair: 'zopf', antik: { rock: '#e4dcc4' } }); s.append(sv('rect', { x: 236, y: 220, width: 40, height: 30, fill: '#8d8ba6' })); const w = waageO(s, 256, 220, 0.9);
  host.append(el('div', { class: 'sc-cap', text: 'Ohne Ansehen der Person: Was ist gerecht?' }));
  if (REDUCED) { w.neige(0); return; } ctx.add({ t: 0, tick(dt) { this.t += dt; w.neige(0.25 * Math.sin(this.t * 0.9)); } });
}

ALLCOURSE.push(
  {
    block: 0, title: 'Gerechtigkeit nach Aristoteles', sub: 'E13 1',
    steps: [
      { id: 't1a1e', pts: 1, ein: 1,
        q: 'Drei Freunde kaufen eine Pizza. Einer hat die Hälfte bezahlt, die beiden anderen je ein Viertel. Wie soll geteilt werden?',
        how: 'Teile die Pizza auf zwei Arten.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine runde Pizza, die entweder in drei gleiche Teile oder nach dem bezahlten Anteil geteilt wird');
          s.append(sv('circle', { cx: 210, cy: 80, r: 62, fill: '#e2a950' }), sv('circle', { cx: 210, cy: 80, r: 54, fill: '#c8483a' }));
          const L = sv('g', {}); s.append(L);
          const teile = A => { L.innerHTML = ''; let a = -Math.PI / 2; A.forEach(w => { L.append(sv('path', { d: `M210 80L${(210 + Math.cos(a) * 62).toFixed(1)} ${(80 + Math.sin(a) * 62).toFixed(1)}`, stroke: '#fff6dc', 'stroke-width': 3 })); a += w * Math.PI * 2; }); };
          sbtn(ctx, 'gleich', () => { teile([1 / 3, 1 / 3, 1 / 3]); ctx.cap('Jeder bekommt ein Drittel, egal wer was bezahlt hat.'); });
          sbtn(ctx, 'nach Anteil', () => { teile([1 / 2, 1 / 4, 1 / 4]); ctx.cap('Wer die Hälfte bezahlt hat, bekommt die Hälfte.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das hängt vom Maßstab ab: Gleichheit oder eigener Beitrag.', ok: 1 }, { t: 'Immer in drei gleiche Teile, alles andere ist ungerecht.', fb: 'Bei Löhnen oder Noten findet kaum jemand gleiche Teile für alle gerecht.' }, { t: 'Wer am meisten Hunger hat, bekommt immer am meisten.', fb: 'Auch das ist ein möglicher Maßstab, der Bedarf. Er ist aber nicht der einzige.' }],
          ok: 'Schon Aristoteles unterscheidet: Beim Tausch zählt Gleichheit, bei der Verteilung zählt das Verdienst. Gerechtigkeit braucht also immer einen Maßstab, den man begründen muss.' })
      },
      { id: 't1a1', pts: 2,
        q: 'Aristoteles unterscheidet die ausgleichende Gerechtigkeit (Tausch, Schadenersatz: Gleiches gegen Gleiches) und die austeilende Gerechtigkeit (Güter und Ämter nach Würdigkeit). Was ist was?',
        how: 'Tippe auf die beiden Waagen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Waagen: eine mit gleichen Gewichten, eine mit Stufen nach Verdienst');
          kacheln(ctx, s, [['ausgleichend', 'Gleiches gegen Gleiches: Ware gegen Geld, Schaden gegen Ersatz.', (g, x, y) => g.append(sv('path', { d: `M${x - 30} ${y}H${x + 30}M${x} ${y}V${y + 26}`, stroke: '#d9b25a', 'stroke-width': 3 }), sv('rect', { x: x - 38, y: y - 14, width: 16, height: 14, fill: '#5aa2ff' }), sv('rect', { x: x + 22, y: y - 14, width: 16, height: 14, fill: '#5aa2ff' }))], ['austeilend', 'Jedem das Seine: Wer mehr beiträgt oder würdiger ist, bekommt mehr.', (g, x, y) => [10, 20, 30].forEach((h, i) => g.append(sv('rect', { x: x - 30 + i * 22, y: y + 14 - h, width: 16, height: h, fill: '#5fd17a' })))]]);
          return s;
        },
        ui: Task.classify({ cats: ['ausgleichend', 'austeilend'],
          items: [{ t: 'Beim Kauf zahlt jeder denselben Preis für dieselbe Ware.', a: 0 }, { t: 'Wer ein Fahrrad beschädigt, ersetzt den Schaden.', a: 0 }, { t: 'Ein geliehenes Buch wird zurückgegeben.', a: 0 }, { t: 'Noten werden nach Leistung vergeben.', a: 1 }, { t: 'Ein Amt bekommt, wer dafür am besten geeignet ist.', a: 1 }, { t: 'Stipendien werden nach Begabung verteilt.', a: 1 }],
          ok: 'Nach Aristoteles, Nikomachische Ethik, 5. Buch. Die ausgleichende Gerechtigkeit fragt nicht, wer die Beteiligten sind; die austeilende fragt gerade danach.' })
      }
    ]
  },
  {
    block: 0, title: 'Recht und Moral', sub: 'E13 1',
    steps: [
      { id: 't1b1e', pts: 1, ein: 1,
        q: 'In der Tragödie des Sophokles verbietet König Kreon, Antigones toten Bruder zu bestatten. Antigone tut es trotzdem und beruft sich auf ungeschriebene Gesetze der Götter. Welche Grundfrage stellt das Stück?',
        how: 'Lass Antigone handeln.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vor den Mauern einer antiken Stadt streut eine junge Frau mit der Hand Erde; ein König steht auf der Mauer');
          s.append(sv('rect', { x: 270, y: 76, width: 150, height: 64, fill: '#8d8ba6' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#c8a868' }));
          figurSeite(s, 346, 76, '#7a3a8a', 1.4, 'steht', { links: 1, bau: 'mann', antik: { rock: '#7a3a8a', krone: '#e0b44a' } });
          const e = sv('path', { fill: '#8a6a4a' }), korn = sv('g', {}); s.append(e, korn); const a = figurSeite(s, 0, 0, '#e4dcc4', 1.7, 'steht', { hair: 'zopf', antik: { rock: '#e4dcc4' } });
          const krug = gegen(a, sv('path', { d: 'M2.5 -26H12.5L11 -19H4Z', fill: '#a8623a' }));
          const set = k => { const x = 70 + 60 * k, w = Math.sin(k * 5 * Math.PI), q = [13.5 + 2 * w, -27]; a.setAttribute('transform', `translate(${x.toFixed(1)} 141) scale(1.7)`); greif(a, k > 0 && k < 1 ? q : [11, -26], [6, -21]); e.setAttribute('d', `M${(100).toFixed(0)} 141Q${(100 + 32 * k).toFixed(1)} ${(141 - 26 * k).toFixed(1)} ${(100 + 72 * k).toFixed(1)} 141Z`);
            korn.replaceChildren(); if (k > 0 && k < 1) for (let i = 0; i < 12; i++) { const t = (k * 8 + i / 12) % 1; korn.append(sv('circle', { cx: (x + q[0] * 1.7 + (i % 4 - 1.5) * 3 * (0.4 + t)).toFixed(1), cy: (97 + 42 * t * t).toFixed(1), r: 1.3, fill: '#c89a6a' })); } }; set(0);
          sbtn(ctx, 'Erde streuen', b => { b.disabled = true; play(ctx, 3, set, () => ctx.cap('Antigone: Das Gesetz der Götter steht über deinem Befehl, Kreon.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gibt es ein Recht, das über dem Gesetz des Herrschers steht?', ok: 1 }, { t: 'Darf eine Schwester ihren toten Bruder selbst bestatten?', fb: 'Das ist der Anlass. Die Frage dahinter betrifft das Verhältnis von Gesetz und Gerechtigkeit.' }, { t: 'Wer ist der rechtmäßige König von Theben?', fb: 'Kreon ist König. Strittig ist, ob sein Befehl gerecht ist.' }],
          ok: 'Diese Spannung beschäftigt die Rechtsphilosophie bis heute: Naturrecht gegen Rechtspositivismus.' })
      },
      { id: 't1b1', pts: 2,
        q: 'Naturrecht: Es gibt Rechte, die jedem Menschen von Natur aus zukommen und über jedem Gesetz stehen. Rechtspositivismus: Recht ist, was ordnungsgemäß beschlossen wurde. Ordne die Aussagen zu.',
        how: 'Tippe auf die beiden Quellen des Rechts.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Links eine Sonne als Bild für Rechte von Natur aus, rechts ein Parlament');
          kacheln(ctx, s, [['Naturrecht', 'Quelle: Natur, Vernunft oder Gott; gilt überall und immer.', (g, x, y) => g.append(sv('circle', { cx: x, cy: y, r: 18, fill: '#f6c764' }))], ['Rechtspositivismus', 'Quelle: der Gesetzgeber; gilt, was ordnungsgemäß beschlossen ist.', (g, x, y) => g.append(sv('path', { d: `M${x - 30} ${y + 18}V${y - 4}Q${x} ${y - 30} ${x + 30} ${y - 4}V${y + 18}Z`, fill: '#9aa6c4' }))]]);
          return s;
        },
        ui: Task.classify({ cats: ['Naturrecht', 'Rechtspositivismus'],
          items: [{ t: 'Ein Gesetz, das die Menschenwürde verletzt, ist kein wahres Recht.', a: 0 }, { t: 'Menschenrechte gelten, auch wenn ein Staat sie nicht anerkennt.', a: 0 }, { t: 'Die Würde kommt dem Menschen zu, sie wird ihm nicht verliehen.', a: 0 }, { t: 'Gesetz ist Gesetz, auch wenn man es für falsch hält.', a: 1 }, { t: 'Was Recht ist, erkennt man am ordnungsgemäßen Verfahren.', a: 1 }, { t: 'Recht und Moral sind zu trennen, damit Recht berechenbar bleibt.', a: 1 }],
          ok: 'Beide haben Stärken: Das Naturrecht schützt vor gesetzlichem Unrecht, der Positivismus sorgt für Klarheit und Rechtssicherheit. Problematisch ist: Wer bestimmt, was von Natur aus Recht ist?' })
      },
      { id: 't1b2', pts: 2,
        q: 'Gustav Radbruch schrieb 1946 nach der NS-Diktatur sinngemäß: Gesetze gelten, auch wenn sie unzweckmäßig sind; ein Gesetz, das der Gerechtigkeit in unerträglichem Maß widerspricht, muss ihr aber weichen. Wo wurde diese Formel angewandt?',
        how: 'Stell den Widerspruch zur Gerechtigkeit ein.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Anzeige von leicht ungerecht bis unerträglich; ab einer Schwelle kippt das Gesetz um');
          s.append(sv('rect', { x: 40, y: 70, width: 340, height: 16, rx: 8, fill: '#26335f' }));
          const b = sv('rect', { x: 40, y: 70, width: 0, height: 16, rx: 8, fill: '#ffc52e' }); s.append(b); s.append(sv('path', { d: 'M320 56V100', stroke: '#d94a4a', 'stroke-width': 3, 'stroke-dasharray': '4 3' }));
          tx(s, 320, 48, 'unerträglich', 'r sm'); const g = tx(s, 210, 125, '', 'sm');
          const f = v => { b.setAttribute('width', (340 * v).toFixed(0)); b.setAttribute('fill', v > 0.82 ? '#d94a4a' : '#ffc52e'); g.textContent = v > 0.82 ? 'Das Gesetz weicht der Gerechtigkeit.' : 'Das Gesetz gilt.'; return v > 0.82 ? 'unerträglich' : 'erträglich'; };
          slider(ctx, { label: 'Ungerechtigkeit', min: 0, max: 1, step: 0.02, value: 0.2, fmt: f, on: f }); f(0.2);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'In den Mauerschützenprozessen gegen DDR-Grenzsoldaten.', ok: 1 }, { t: 'Bei jedem Strafzettel, den jemand für ungerecht hält.', fb: 'Die Formel gilt nur für unerträgliches Unrecht, nicht für jedes unzweckmäßige Gesetz.' }, { t: 'Nirgends; sie blieb reine Theorie.', fb: 'Der Bundesgerichtshof stützte sich in den 1990er-Jahren ausdrücklich auf sie.' }],
          ok: 'Radbruch (1878–1949) war vor 1933 selbst Positivist. Die Radbruchsche Formel verbindet beides: Grundsätzlich gilt das Gesetz, im Extremfall entscheidet die Gerechtigkeit.' })
      }
    ]
  },
  {
    block: 0, title: 'Verbrechen und Strafe', sub: 'E13 1',
    steps: [
      { id: 't1c1e', pts: 1, ein: 1,
        q: 'Ein Jugendlicher hat ein Auto aufgebrochen. Ein Gericht verurteilt ihn. Wozu bestraft der Staat?',
        how: 'Tippe auf die drei Blickrichtungen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Pfeile: einer zeigt zurück auf die Tat, einer auf die Gesellschaft, einer nach vorn auf den Täter');
          kacheln(ctx, s, [['zurück', 'Blick auf die Tat: Unrecht soll vergolten werden.', (g, x, y) => g.append(sv('path', { d: `M${x + 24} ${y}H${x - 20}m10 -10l-10 10 10 10`, stroke: '#d94a4a', 'stroke-width': 4, fill: 'none' }))], ['auf alle', 'Blick auf die Gesellschaft: Andere sollen abgeschreckt werden.', (g, x, y) => [-20, 0, 20].forEach(d => figurSeite(g, x + d, y + 24, '#9aa6c4', 0.9, 'steht'))], ['nach vorn', 'Blick auf den Täter: Er soll künftig ohne Straftaten leben.', (g, x, y) => g.append(sv('path', { d: `M${x - 24} ${y}H${x + 20}m-10 -10l10 10-10 10`, stroke: '#5fd17a', 'stroke-width': 4, fill: 'none' }))]]);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Je nach Theorie: Vergeltung, Abschreckung oder Besserung.', ok: 1 }, { t: 'Nur damit das Opfer sich nach der Tat wieder besser fühlt.', fb: 'Das Opfer spielt eine Rolle, aber das Strafrecht verfolgt mehrere Zwecke.' }, { t: 'Nur damit der Staat Geld einnimmt.', fb: 'Geldstrafen gibt es, aber das ist nicht der Zweck des Strafens.' }],
          ok: 'Absolute Straftheorien schauen zurück auf die Tat, relative schauen nach vorn auf die Wirkung der Strafe. Das deutsche Recht verbindet beides.' })
      },
      { id: 't1c1', pts: 2,
        q: 'Warum werden Menschen kriminell? Zwei Erklärungen: die Anomietheorie nach Robert K. Merton und der Etikettierungsansatz (labeling approach). Ordne zu.',
        how: 'Tippe auf die beiden Erklärungen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Links eine Leiter zu einem Ziel mit fehlenden Sprossen, rechts ein Mensch mit einem Etikett');
          kacheln(ctx, s, [['Anomie', 'Ziel Wohlstand, aber die erlaubten Wege dorthin fehlen.', (g, x, y) => { g.append(sv('path', { d: `M${x - 14} ${y + 26}V${y - 26}M${x + 14} ${y + 26}V${y - 26}`, stroke: '#c8a060', 'stroke-width': 3 })); [y + 16, y + 4].forEach(q => g.append(sv('path', { d: `M${x - 14} ${q}H${x + 14}`, stroke: '#c8a060', 'stroke-width': 3 }))); g.append(sv('circle', { cx: x, cy: y - 32, r: 6, fill: '#ffc52e' })); }], ['Etikett', 'Wer einmal als kriminell gilt, wird so behandelt und übernimmt die Rolle.', (g, x, y) => { figurSeite(g, x, y + 28, '#9aa6c4', 1.1, 'steht'); g.append(sv('rect', { x: x + 8, y: y - 10, width: 26, height: 14, rx: 3, fill: '#d94a4a' })); }]]);
          return s;
        },
        ui: Task.classify({ cats: ['Anomietheorie', 'Etikettierungsansatz'],
          items: [{ t: 'Alle sollen reich werden, doch vielen fehlen Bildung und Arbeit dafür.', a: 0 }, { t: 'Wer das Ziel mit erlaubten Mitteln nicht erreicht, greift zu verbotenen.', a: 0 }, { t: 'Nach einer Verhaftung findet er keine Lehrstelle mehr und rutscht weiter ab.', a: 1 }, { t: 'Die Polizei kontrolliert in manchen Vierteln häufiger und findet dort mehr.', a: 1 }],
          ok: 'Beide Theorien erklären Teile, nicht alles. Sie zeigen aber: Kriminalität hat auch gesellschaftliche Ursachen, nicht nur persönliche.' })
      },
      { id: 't1c2', pts: 2,
        q: 'Ordne die Begründungen den Straftheorien zu: Vergeltung (absolut), Abschreckung aller (Generalprävention) oder Besserung und Schutz vor dem Täter (Spezialprävention).',
        how: 'Tippe auf die drei Tafeln.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Tafeln: eine Waage, eine Menge, ein einzelner Mensch auf einem Weg');
          kacheln(ctx, s, [['Vergeltung', 'Die Strafe gleicht die Schuld aus, unabhängig vom Nutzen.', (g, x, y) => waageO(g, x, y + 28, 0.4)], ['General-\nprävention', 'Die Strafe wirkt auf alle Bürger.', (g, x, y) => [-18, 0, 18].forEach(d => figurSeite(g, x + d, y + 24, '#9aa6c4', 0.85, 'steht'))], ['Spezial-\nprävention', 'Die Strafe wirkt auf den Täter selbst.', (g, x, y) => figurSeite(g, x, y + 24, '#5fd17a', 1, 'geht')]], { h: 130 });
          return s;
        },
        ui: Task.classify({ cats: ['Vergeltung', 'Generalprävention', 'Spezialprävention'],
          items: [{ t: 'Wer Unrecht tut, verdient Strafe, ob sie nützt oder nicht.', a: 0 }, { t: 'Andere sollen sehen, dass sich Verbrechen nicht lohnt.', a: 1 }, { t: 'Das Vertrauen der Bürger in die Geltung der Gesetze wird gestärkt.', a: 1 }, { t: 'Der Täter soll lernen, künftig ohne Straftaten zu leben.', a: 2 }, { t: 'Die Allgemeinheit wird vor einem gefährlichen Täter geschützt.', a: 2 }],
          ok: 'Kant vertrat die Vergeltung so streng, dass er sagte: Selbst wenn sich eine Inselgesellschaft auflöst, müsste der letzte Mörder vorher bestraft werden. Heute verbinden die meisten Rechtsordnungen alle drei Zwecke.' })
      },
      { id: 't1c3', pts: 2,
        q: 'Das Tatstrafrecht bestraft die Tat; das Täterstrafrecht schaut auf die Person des Täters. Im deutschen Jugendstrafrecht steht der Erziehungsgedanke im Vordergrund. Was gehört wozu?',
        how: 'Stell das Alter des Täters ein.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Eine Altersleiter von 13 bis 22 Jahren mit drei Abschnitten');
          const A = [[14, 18, '#5fd17a', 'Jugendlicher: Jugendstrafrecht'], [18, 21, '#ffc52e', 'Heranwachsender: je nach Reife'], [21, 23, '#5aa2ff', 'Erwachsener: allgemeines Strafrecht']];
          s.append(sv('path', { d: 'M40 70H380', stroke: '#9aa6c4', 'stroke-width': 3 }));
          A.forEach(([a, b, c]) => s.append(sv('rect', { x: 40 + (a - 13) * 34, y: 60, width: (b - a) * 34, height: 20, fill: c, opacity: 0.6 })));
          [13, 14, 18, 21].forEach(j => tx(s, 40 + (j - 13) * 34, 100, j, 'sm'));
          const p = sv('circle', { cx: 40, cy: 70, r: 9, fill: '#fff' }); s.append(p); const t = tx(s, 210, 40, '', 'sm');
          const f = v => { p.setAttribute('cx', (40 + (v - 13) * 34).toFixed(0)); const z = v < 14 ? 'Kind: nicht strafmündig' : A.find(([a, b]) => v >= a && v < b)[3]; t.textContent = z; return v + ' Jahre'; };
          slider(ctx, { label: 'Alter', min: 13, max: 22, step: 1, value: 13, fmt: f, on: f }); f(13);
          return s;
        },
        ui: Task.classify({ cats: ['Tatstrafrecht', 'Täterstrafrecht'],
          items: [{ t: 'Die Strafe richtet sich nach der Schwere der Tat.', a: 0 }, { t: 'Gleiche Taten werden gleich bestraft.', a: 0 }, { t: 'Bei Jugendlichen zählt, was sie zur Erziehung brauchen.', a: 1 }, { t: 'Das Gericht berücksichtigt die Entwicklung und Lebenslage des Täters.', a: 1 }],
          ok: 'Strafmündig ist man in Deutschland ab 14 Jahren. Für Jugendliche gilt das Jugendgerichtsgesetz mit Weisungen, Arrest oder Jugendstrafe; bei Heranwachsenden von 18 bis 20 entscheidet das Gericht nach ihrer Reife.' })
      },
      { id: 't1c4', pts: 2,
        q: 'Neben der Strafe gibt es den Täter-Opfer-Ausgleich: Täter und Opfer treffen sich mit einer Vermittlerin, und der Täter macht den Schaden wieder gut. Was ist das Ziel?',
        how: 'Bring die beiden an einen Tisch.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Tisch; zwei Menschen kommen von beiden Seiten und setzen sich mit einer Vermittlerin');
          figurSeite(s, 210, 130, '#a58bff', 1.3, 'steht', { bau: 'frau' });
          s.append(sv('rect', { x: 160, y: 100, width: 100, height: 8, fill: '#8a5a2c' }), sv('path', { d: 'M170 108V130M250 108V130', stroke: '#8a5a2c', 'stroke-width': 4 }), sv('rect', { x: 0, y: 130, width: 420, height: 20, fill: '#3a3446' }));
          const a = figurSeite(s, 30, 130, '#ff8a4c', 1.4, 'geht'), b = figurSeite(s, 390, 130, '#5aa2ff', 1.4, 'geht', { links: 1 });
          sbtn(ctx, 'An einen Tisch', bt => { bt.disabled = true; play(ctx, 1.4, k => { a.setAttribute('transform', `translate(${(30 + 110 * k).toFixed(1)} 130) scale(1.4)`); b.setAttribute('transform', `translate(${(390 - 110 * k).toFixed(1)} 130) scale(-1.4 1.4)`); }, () => ctx.cap('Der Täter hört, was seine Tat angerichtet hat. Das Opfer wird gehört.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Den Schaden wiedergutmachen und wieder Frieden schaffen.', ok: 1 }, { t: 'Dem Täter jede Strafe zu ersparen, wenn er sich entschuldigt.', fb: 'Der Ausgleich kann die Strafe mildern, aber er ist keine Belohnung (§ 46a StGB).' }, { t: 'Das Opfer soll den Täter bestrafen.', fb: 'Im Gegenteil: Ein Vermittler sorgt dafür, dass niemand den anderen demütigt.' }],
          ok: 'Der moderne Strafvollzug hat ebenfalls ein Ziel nach vorn: Gefangene sollen lernen, künftig in sozialer Verantwortung ohne Straftaten zu leben. Überfüllte Anstalten und fehlende Ausbildung erschweren das in der Praxis.' })
      }
    ]
  },
  {
    block: 0, title: 'Gerechtigkeit als Fairness', sub: 'E13 1',
    steps: [
      { id: 't1d1e', pts: 1, ein: 1,
        q: 'Zwei teilen einen Kuchen: Der eine schneidet, der andere darf zuerst wählen. Warum wird so gerecht geteilt?',
        how: 'Setz den Schnitt und lass den anderen wählen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein rechteckiger Kuchen mit einem verschiebbaren Schnitt; der zweite nimmt das größere Stück');
          s.append(sv('rect', { x: 80, y: 40, width: 260, height: 70, rx: 8, fill: '#e2a950' }), sv('rect', { x: 80, y: 40, width: 260, height: 14, rx: 6, fill: '#f3e6c4' }));
          const sch = sv('path', { d: '', stroke: '#fff', 'stroke-width': 3 }); s.append(sch); const t = tx(s, 210, 134, '', 'sm');
          const f = v => { const x = 80 + 260 * v; sch.setAttribute('d', `M${x.toFixed(0)} 34V116`); const mein = Math.min(v, 1 - v); t.textContent = Math.round(mein * 100) === 50 ? 'Beide Stücke sind gleich groß: je 50 %' : `Dir bleibt das kleinere Stück: ${Math.round(mein * 100)} %`; return Math.round(v * 100) + ' %'; };
          slider(ctx, { label: 'Schnitt', min: 0.1, max: 0.9, step: 0.05, value: 0.3, fmt: f, on: f }); f(0.3);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil der Schneidende den Rest nimmt und darum gleich teilt.', ok: 1 }, { t: 'Weil der Schneidende großzügig ist und gern verzichtet.', fb: 'Es braucht keine Großzügigkeit; das Verfahren sorgt von selbst für Fairness.' }, { t: 'Weil der Wählende immer das kleinere Stück bekommt.', fb: 'Der Wählende bekommt das größere Stück, deshalb lohnt sich ungleiches Schneiden nicht.' }],
          ok: 'Der Philosoph John Rawls macht daraus ein Gedankenexperiment für eine ganze Gesellschaft: den Schleier des Nichtwissens.' })
      },
      { id: 't1d1', pts: 2,
        q: 'John Rawls (1971): Hinter einem Schleier des Nichtwissens kennt niemand seinen späteren Platz in der Gesellschaft, weder Herkunft noch Begabung. Auf welche Grundsätze würden sich alle einigen? Ordne zu.',
        how: 'Zieh den Schleier vor.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Menschen verschiedener Herkunft; ein Schleier verbirgt, wer wer ist');
          const F = []; for (let i = 0; i < 6; i++) F.push(figurSeite(s, 50 + i * 62, 130, FARB[i], 1.3, 'steht'));
          const sch = sv('rect', { x: 0, y: 20, width: 420, height: 120, fill: '#9aa6c4', opacity: 0 }); s.append(sch);
          sbtn(ctx, 'Schleier vorziehen', b => { b.disabled = true; play(ctx, 1, k => sch.setAttribute('opacity', (0.85 * k).toFixed(2)), () => ctx.cap('Jetzt weißt du nicht, ob du arm oder reich, gesund oder krank sein wirst.')); });
          return s;
        },
        ui: Task.match({ pairs: [['1. Freiheitsprinzip', 'Jeder hat das gleiche Recht auf möglichst umfangreiche Grundfreiheiten.'], ['2a. Chancengleichheit', 'Ämter und Positionen stehen allen unter fairen Bedingungen offen.'], ['2b. Differenzprinzip', 'Ungleichheiten sind nur erlaubt, wenn sie den am wenigsten Begünstigten den größten Vorteil bringen.']],
          ok: 'Rawls nennt das Gerechtigkeit als Fairness. Unter dem Schleier würde niemand riskieren, ganz unten schutzlos zu landen.' })
      },
      { id: 't1d2', pts: 2,
        q: 'Drei Gesellschaften mit drei Gruppen, die Zahlen sind Einkommen. A: 10, 10, 10. B: 5, 20, 50. C: 12, 15, 20. Welche wählt Rawls nach dem Differenzprinzip, welche ein klassischer Utilitarist?',
        how: 'Tippe auf die drei Gesellschaften.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Drei Säulengruppen mit den Einkommen der Gesellschaften A, B und C');
          const G = [[10, 10, 10], [5, 20, 50], [12, 15, 20]], N = ['A', 'B', 'C'];
          kacheln(ctx, s, G.map((w, i) => [N[i], `Gesellschaft ${N[i]}: zusammen ${w.reduce((a, b) => a + b)}, am wenigsten ${Math.min(...w)}`, (g, x, y) => w.forEach((h, j) => g.append(sv('rect', { x: x - 30 + j * 22, y: y + 30 - h * 1.1, width: 16, height: h * 1.1, fill: FARB[j] })))]), { h: 136 });
          return s;
        },
        ui: Task.match({ pairs: [['Rawls', 'C: Der am schlechtesten Gestellten geht es hier am besten.'], ['klassischer Utilitarist', 'B: Hier ist die Summe am größten.'], ['strikte Gleichheit', 'A: Alle bekommen gleich viel.']],
          ok: 'Rawls kritisiert den Utilitarismus: Er erlaubt, das Wohl einiger dem Gesamtnutzen zu opfern. Das Differenzprinzip schützt die Schwächsten, erlaubt aber Ungleichheit, wenn sie auch ihnen nützt.' })
      },
      { id: 't1d3', pts: 2,
        q: 'Gerechtigkeit über die Staatsgrenzen hinaus: Die UNO hat 2005 die Schutzverantwortung (Responsibility to Protect) anerkannt. Was besagt sie?',
        how: 'Tippe auf die drei Stufen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Stufen: Staat schützt, Weltgemeinschaft hilft, Weltgemeinschaft greift ein');
          kacheln(ctx, s, [['Staat', 'Jeder Staat muss seine Bevölkerung vor Völkermord und schweren Verbrechen schützen.'], ['Hilfe', 'Die Staatengemeinschaft unterstützt ihn dabei.'], ['Eingreifen', 'Versagt er offenkundig, kann der UN-Sicherheitsrat als letztes Mittel auch Zwang beschließen.']].map(([a, b], i) => [a, b, (g, x, y) => g.append(sv('rect', { x: x - 20, y: y + 14 - i * 12, width: 40, height: 12 + i * 12, fill: FARB[i] }))]));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Schützt ein Staat seine Bevölkerung nicht, trägt die Welt Verantwortung.', ok: 1 }, { t: 'Jeder Staat darf in jedem anderen eingreifen, wenn er dort Unrecht sieht.', fb: 'Eingreifen mit Zwang darf nur der UN-Sicherheitsrat beschließen, und nur als letztes Mittel.' }, { t: 'Was in einem Staat geschieht, geht die anderen nichts an.', fb: 'Genau diese Haltung wollte man nach Ruanda und Srebrenica überwinden.' }],
          ok: 'Schwierig bleibt: Menschenrechte sollen universal gelten, doch ihre Begründung wird in manchen Kulturen bestritten, und ihre Durchsetzung scheitert oft an Machtinteressen. Auch Migration stellt die Frage, was wir Menschen jenseits der Grenzen schulden.' })
      }
    ]
  }
);

/* ================= Ethik 13 · Lernbereich 2: Sinnorientierung und Lebensgestaltung ================= */
function HERO2(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Ein steiler Berg; ein Mensch rollt mit beiden Händen einen großen Stein hinauf, oben geht die Sonne auf');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 40, 10, 10, 580, 120, 21);
  s.append(sv('circle', { cx: 500, cy: 96, r: 34, fill: '#f6c764' }), sv('path', { d: 'M20 288L460 120L600 288Z', fill: '#4a3a5a' }));
  const K = 2, r = 30, W = Math.atan2(168, 440), hang = (x, h) => [x - h * Math.sin(W), 288 - (x - 20) * Math.tan(W) - h * Math.cos(W)];
  const st = sv('g', {}, sv('circle', { r, fill: '#8d8ba6' }), sv('path', { d: 'M-18 -9L-6 -16M6 14L18 8', stroke: '#6a6884', 'stroke-width': 4, 'stroke-linecap': 'round' })); s.append(st);
  const m = figurSeite(s, 0, 0, '#ffc52e', K, 'geht', { hair: '', antik: { rock: '#ffc52e', bart: true } });
  /* hinauf in 12 s, dann drückt der Stein ihn langsam zurück; die Hände bleiben am Stein */
  const set = t => {
    const c = t % 20, k = c < 12 ? ease(c / 12) : 1 - ease((c - 12) / 8), x = lerp(70, 330, k), f = hang(x, 0), o = hang(x + 76, r), q = (x / 26) % 1, a = v => (v < 0.5 ? 1 - 4 * v : 4 * v - 3) * 7;
    st.setAttribute('transform', `translate(${o[0].toFixed(1)} ${o[1].toFixed(1)}) rotate(${((x - 70) / Math.cos(W) / r * 57.3).toFixed(1)})`);
    m.setAttribute('transform', `translate(${f[0].toFixed(1)} ${f[1].toFixed(1)}) rotate(${(-W * 57.3).toFixed(1)}) scale(${K})`);
    greif(m, [28.5, -26], [24.5, -20], { offen: 1, pose: { hip: [15, -45], sp: [32, 40, 36], neck: -6, head: -8, ankleF: a(q) - 1, ankleB: a((q + 0.5) % 1) - 1 } });
  };
  set(REDUCED ? 8 : 0); host.append(el('div', { class: 'sc-cap', text: 'Albert Camus meint, man müsse sich Sisyphos glücklich vorstellen.' }));
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; set(this.t); } });
}

ALLCOURSE.push(
  {
    block: 1, title: 'Antike Glückslehren', sub: 'E13 2',
    steps: [
      { id: 't2a1e', pts: 1, ein: 1,
        q: 'Was wiegt mehr: ein glücklicher Abend oder ein glückliches Leben?',
        how: 'Leg beides auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage mit den Aufschriften „ein Abend“ und „ein Leben“');
          const w = waageO(s, 210, 160, 1.1); w.neige(0);
          tx(s, 130, 40, 'ein Abend', 'y sm'); tx(s, 290, 40, 'ein Leben', 'g sm');
          sbtn(ctx, 'Abwägen', b => { b.disabled = true; play(ctx, 1, k => w.neige(0.6 * k), () => ctx.cap('Ein schöner Abend vergeht. Ein gelungenes Leben umfasst auch schwere Zeiten.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das gelungene Leben als Ganzes, die eudaimonia.', ok: 1 }, { t: 'Der Abend, denn im Leben zählt nur der Augenblick.', fb: 'Augenblicke sind kostbar. Die antiken Philosophen fragen aber nach dem Leben im Ganzen.' }, { t: 'Beides ist dasselbe: Glück bleibt Glück.', fb: 'Glücksgefühl und gelingendes Leben sind verschieden: Man kann glückliche Abende haben und doch ein verfehltes Leben.' }],
          ok: 'Eudaimonia heißt wörtlich: einen guten Geist haben. Gemeint ist ein gelingendes Leben. Aristoteles, Epikur und die Stoiker geben verschiedene Wege dorthin an.' })
      },
      { id: 't2a1', pts: 2,
        q: 'Aristoteles: Ein Messer ist gut, wenn es gut schneidet; ein Flötenspieler, wenn er gut spielt. Worin besteht das gute Leben des Menschen?',
        how: 'Tippe auf Messer, Flöte und Mensch.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Tafeln: ein Messer, eine Flöte und ein denkender Mensch');
          kacheln(ctx, s, [['Messer', 'Seine Aufgabe (ergon) ist das Schneiden, seine Tüchtigkeit (arete) die Schärfe.', (g, x, y) => g.append(sv('path', { d: `M${x - 30} ${y + 8}L${x + 26} ${y - 6}L${x + 28} ${y + 2}L${x - 30} ${y + 14}Z`, fill: '#aeb6cc' }))], ['Flöte', 'Die Aufgabe des Flötenspielers ist das Spielen, seine Tüchtigkeit das schöne Spiel.', (g, x, y) => g.append(sv('rect', { x: x - 30, y: y - 4, width: 60, height: 8, rx: 4, fill: '#c8945a' }))], ['Mensch', 'Seine Aufgabe ist das, was nur er kann: vernünftig tätig sein.', (g, x, y) => figurSeite(g, x, y + 28, '#a58bff', 1.1, 'sitzt')]]);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Im Tätigsein nach Vernunft und Tugend.', ok: 1 }, { t: 'In möglichst viel Vergnügen ohne Schmerzen.', fb: 'Vergnügen kennen auch Tiere. Aristoteles sucht, was nur dem Menschen eigen ist.' }, { t: 'In Reichtum und hoher Ehre.', fb: 'Reichtum ist ein Mittel, Ehre hängt von anderen ab. Beides ist nicht das höchste Gut.' }],
          ok: 'Aristoteles unterscheidet drei Lebensformen. Das Genussleben verwirft er; gut sind das politische Leben (bios politikos) in der Gemeinschaft und, als höchste Form, das betrachtende Leben (bios theoretikos) der Philosophie.' })
      },
      { id: 't2a2', pts: 2,
        q: 'Epikur (341–270 v. Chr.) lehrt: Glück ist Freiheit von Schmerz und Unruhe. Dafür wägt man Lust und Unlust klug ab. Was würde Epikur raten, was nicht?',
        how: 'Wäge Lust und Unlust ab.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage mit den Aufschriften „Lust“ und „Unlust“');
          const w = waageO(s, 210, 160, 1.1); w.neige(0); tx(s, 130, 40, 'Lust', 'g sm'); tx(s, 290, 40, 'Unlust', 'r sm');
          const L = [['ein Festmahl bis tief in die Nacht', 0.2, 'Kurz Lust, danach Kopfweh und Bauchschmerzen.'], ['ein einfaches Mahl mit Freunden', -0.6, 'Wenig Aufwand, viel Freude, keine Reue.'], ['für eine Prüfung lernen', -0.3, 'Erst Mühe, dann Ruhe und Freude.']];
          let n = -1; sbtn(ctx, 'Nächstes', () => { n = (n + 1) % 3; w.neige(L[n][1]); ctx.cap(L[n][0] + ': ' + L[n][2]); });
          return s;
        },
        ui: Task.classify({ cats: ['rät Epikur', 'rät Epikur nicht'],
          items: [{ t: 'Freundschaften pflegen', a: 0 }, { t: 'einfach leben: Brot und Wasser genügen', a: 0 }, { t: 'Furcht vor dem Tod ablegen: Wo der Tod ist, bin ich nicht.', a: 0 }, { t: 'eine kleine Mühe hinnehmen, wenn größere Freude folgt', a: 0 }, { t: 'jede Nacht feiern bis zum Umfallen', a: 1 }, { t: 'nach Ruhm und Macht streben', a: 1 }],
          ok: 'Epikur lebte mit Freunden zurückgezogen in einem Garten. Seine Ziele: aponia (kein Schmerz), ataraxia (Seelenruhe) und autarkeia (Unabhängigkeit). Hedonismus heißt bei ihm nicht Prassen, sondern Maß.' })
      },
      { id: 't2a3', pts: 2,
        q: 'Der Stoiker Epiktet (um 50–135) unterscheidet, was in unserer Macht steht und was nicht. Glücklich ist, wer sich nur um das Erste sorgt. Ordne zu.',
        how: 'Tippe auf die beiden Kreise.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein kleiner innerer Kreis und ein großer äußerer Kreis');
          const a = sv('circle', { cx: 210, cy: 75, r: 66, fill: '#26335f', stroke: '#9aa6c4', 'stroke-width': 2 }), b = sv('circle', { cx: 210, cy: 75, r: 30, fill: '#3a5a8a', stroke: '#ffc52e', 'stroke-width': 2 }); s.append(a, b);
          tx(s, 210, 80, 'ich', 'y sm'); tx(s, 210, 128, 'außerhalb', 'sm');
          tapZone(s, 180, 45, 60, 60, () => ctx.cap('In meiner Macht: mein Urteil, mein Wollen, meine Haltung.'), 'innen');
          tapZone(s, 120, 110, 180, 34, () => ctx.cap('Nicht in meiner Macht: Wetter, Körper, Besitz, Meinungen anderer.'), 'außen');
          return s;
        },
        ui: Task.classify({ cats: ['in meiner Macht', 'nicht in meiner Macht'],
          items: [{ t: 'wie ich eine Kränkung beurteile', a: 0 }, { t: 'wie viel Mühe ich mir gebe', a: 0 }, { t: 'wie ich auf eine Niederlage reagiere', a: 0 }, { t: 'das Wetter am Prüfungstag', a: 1 }, { t: 'was andere über mich denken', a: 1 }, { t: 'ob ich krank werde', a: 1 }],
          ok: 'Die Stoiker streben nach apatheia, Freiheit von Leidenschaften, und leben nach dem logos, der Vernunft, die die ganze Welt durchwaltet. Anders als Epikur sehen sie die Pflicht in der Gemeinschaft: tätig sein für andere (vita activa).' })
      },
      { id: 't2a4', pts: 2,
        q: 'Drei antike Antworten auf die Frage nach dem Glück. Wer sagt was?',
        how: 'Tippe auf die drei Schulen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Tafeln: eine Säulenhalle, ein Garten und eine bemalte Halle');
          kacheln(ctx, s, [['Aristoteles', 'Er lehrte im Lykeion in Athen.', (g, x, y) => saeule(g, x, y + 26, 52, '#dfe3ea')], ['Epikur', 'Er lehrte in seinem Garten (kepos) in Athen.', (g, x, y) => g.append(sv('circle', { cx: x - 10, cy: y, r: 12, fill: '#5fd17a' }), sv('circle', { cx: x + 12, cy: y - 4, r: 14, fill: '#4aa86a' }))], ['Stoa', 'Benannt nach der bemalten Säulenhalle (stoa) in Athen.', (g, x, y) => [-16, 0, 16].forEach(d => saeule(g, x + d, y + 26, 40, '#c8945a'))]]);
          return s;
        },
        ui: Task.match({ pairs: [['Aristoteles', 'Glück ist vernunftgemäße Tätigkeit nach der Tugend; am höchsten steht das Betrachten.'], ['Epikur', 'Glück ist Freiheit von Schmerz und Unruhe, im Kreis von Freunden.'], ['Stoa', 'Glück ist ein tugendhaftes Leben nach der Vernunft, gelassen gegenüber allem Äußeren.']],
          ok: 'Alle drei sehen Glück nicht als Zufall, sondern als etwas, wofür man selbst sorgen kann: durch Einsicht und Übung.' })
      }
    ]
  },
  {
    block: 1, title: 'Sinn finden', sub: 'E13 2',
    steps: [
      { id: 't2b1e', pts: 1, ein: 1,
        q: 'Zur Strafe muss Sisyphos einen Stein einen Berg hinaufrollen. Oben rollt er wieder hinab, für immer. Albert Camus meint, man müsse sich Sisyphos glücklich vorstellen. Warum?',
        how: 'Roll den Stein hinauf.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Berg; ein Mensch schiebt mit beiden Händen einen Stein hinauf, kurz vor dem Gipfel rollt der Stein wieder zurück');
          s.append(sv('path', { d: 'M10 156L300 58L396 156Z', fill: '#4a3a5a' }));
          const st = sv('g', {}, sv('circle', { r: 20, fill: '#8d8ba6' }), sv('path', { d: 'M-12 -6L-4 -11M4 9L12 5', stroke: '#6a6884', 'stroke-width': 3, 'stroke-linecap': 'round' })); s.append(st); const m = figurSeite(s, 0, 0, '#ffc52e', 1.4, 'geht', { hair: '', antik: { rock: '#ffc52e', bart: true }, pose: { hip: [15, -45], sp: [32, 40, 36], neck: -6, head: -8, ankleF: 7, ankleB: -9 } });
          const W = Math.atan2(98, 290), hang = (x, h) => [x - h * Math.sin(W), 156 - (x - 10) * Math.tan(W) - h * Math.cos(W)];
          /* hinauf, kurz vor dem Gipfel kehrt der Stein um und rollt hinter Sisyphos zurück; der dreht sich um und sieht ihm nach */
          const set = k => { const q = Math.min(1, k / 0.62), u = Math.max(0, (k - 0.62) / 0.38), um = u > 0.45, xm = lerp(34, 230, q), f = hang(xm, 0), xs = u < 0.2 ? xm + 52 + 6 * ease(u / 0.2) : lerp(288, 38, ease((u - 0.2) / 0.8)), c = hang(xs, 20), dreh = (xs - 86) / Math.cos(W) / 20 * 57.3;
            st.setAttribute('transform', `translate(${c[0].toFixed(1)} ${c[1].toFixed(1)}) rotate(${dreh.toFixed(0)})`); m.setAttribute('transform', um ? `translate(${f[0].toFixed(1)} ${f[1].toFixed(1)}) scale(-1.4 1.4)` : `translate(${f[0].toFixed(1)} ${f[1].toFixed(1)}) rotate(${(-W * 57.3).toFixed(1)}) scale(1.4)`); if (!u) greif(m, [28, -25.5], [24.5, -20], { offen: 1 }); else if (!um) greif(m, [26, -24], null, { offen: 1 }); else greif(m, null, null, { pose: { hip: [0, -50], sp: [-1, -2, 6], neck: 8, head: 8, ankleF: 8, ankleB: -7, wristF: [7, -53], wristB: [-5, -53] } }); }; set(0);
          sbtn(ctx, 'Hinaufrollen', () => play(ctx, 4.6, set, () => ctx.cap('Der Stein ist wieder unten. Sisyphos geht hinab, um von vorn zu beginnen.')));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil er sein Schicksal bewusst annimmt und sich auflehnt.', ok: 1 }, { t: 'Weil er hofft, dass der Stein eines Tages oben bleibt.', fb: 'Camus’ Sisyphos hofft nicht; gerade ohne Hoffnung auf ein Ende wird er frei.' }, { t: 'Weil harte Arbeit jeden Menschen auf Dauer glücklich macht.', fb: 'Es geht nicht um Arbeit, sondern um die Haltung zu einem Leben ohne vorgegebenen Sinn.' }],
          ok: 'Camus (1913–1960) nennt das Absurde den Widerspruch zwischen unserer Frage nach Sinn und dem Schweigen der Welt. Seine Antwort ist weder Verzweiflung noch Flucht, sondern Auflehnung und Leidenschaft für das Leben.' })
      },
      { id: 't2b1', pts: 2,
        q: 'Viktor Frankl, Psychiater und Überlebender von Auschwitz, nennt drei Wege, Sinn zu finden: etwas schaffen, etwas oder jemanden erleben, und eine Haltung zu unabänderlichem Leid einnehmen. Ordne zu.',
        how: 'Tippe auf die drei Wege.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Wege: eine Werkbank, zwei Menschen, die sich gegenüberstehen, und ein Mensch, der aufrecht im Wind steht');
          kacheln(ctx, s, [['schaffen', 'Sinn durch ein Werk oder eine Tat', (g, x, y) => g.append(sv('rect', { x: x - 26, y: y + 4, width: 52, height: 8, fill: '#8a5a2c' }), sv('path', { d: `M${x - 6} ${y + 4}V${y - 16}h12V${y + 4}`, fill: '#aeb6cc' }))], ['erleben', 'Sinn durch Liebe, Natur, Kunst, Begegnung', (g, x, y) => { figurSeite(g, x - 10, y + 26, '#ff6f9f', 1, 'steht'); figurSeite(g, x + 10, y + 26, '#5aa2ff', 1, 'steht', { links: 1 }); }], ['Haltung', 'Sinn durch die Haltung zu einem Leid, das man nicht ändern kann', (g, x, y) => { figurSeite(g, x, y + 26, '#ffc52e', 1.1, 'steht'); g.append(sv('path', { d: `M${x - 34} ${y - 14}q10 6 20 0M${x + 14} ${y - 20}q10 6 20 0`, stroke: '#9fc4ff', 'stroke-width': 2, fill: 'none' })); }]]);
          return s;
        },
        ui: Task.classify({ cats: ['schaffen', 'erleben', 'Haltung'],
          items: [{ t: 'Eine Schreinerin baut einen Tisch, der Generationen hält.', a: 0 }, { t: 'Ein Schüler gründet eine Nachhilfegruppe für Jüngere.', a: 0 }, { t: 'Zwei Freunde wandern bei Sonnenaufgang auf einen Gipfel.', a: 1 }, { t: 'Eine Mutter hält ihr neugeborenes Kind.', a: 1 }, { t: 'Ein unheilbar Kranker tröstet noch seine Familie.', a: 2 }],
          ok: 'Frankl (1905–1997) begründete die Logotherapie. Sinn wird nach ihm nicht erfunden, sondern gefunden. Der Mensch findet ihn, wenn er über sich hinausgeht, zu einer Aufgabe oder einem anderen Menschen hin: Selbsttranszendenz.' })
      },
      { id: 't2b2', pts: 2,
        q: 'Camus und Frankl antworten verschieden auf die Sinnfrage. Ordne zu.',
        how: 'Tippe auf die beiden Denker.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Links ein Stein am Berg, rechts ein Licht in der Dunkelheit');
          kacheln(ctx, s, [['Camus', 'Albert Camus, französischer Schriftsteller und Philosoph', (g, x, y) => g.append(sv('path', { d: `M${x - 30} ${y + 20}L${x + 20} ${y - 20}L${x + 30} ${y + 20}Z`, fill: '#4a3a5a' }), sv('circle', { cx: x + 4, cy: y - 6, r: 7, fill: '#8d8ba6' }))], ['Frankl', 'Viktor Frankl, Wiener Psychiater', (g, x, y) => { const l = lampe(g, x, y, 1); l.glow.setAttribute('opacity', 1); }]]);
          return s;
        },
        ui: Task.match({ pairs: [['Camus', 'Die Welt hat keinen vorgegebenen Sinn; der Mensch lebt trotzdem, bewusst und in Auflehnung.'], ['Frankl', 'Jedes Leben hat Sinn, auch im Leid; er wartet darauf, gefunden zu werden.'], ['beide', 'Entscheidend ist, wie der Mensch sich zu seinem Schicksal stellt.']],
          ok: 'Frankl verbindet Sinn auch mit Glauben, ohne ihn vorauszusetzen. Camus lehnt jede Hoffnung auf ein Jenseits ab. Beide machen Mut, das eigene Leben aktiv zu gestalten.' })
      }
    ]
  },
  {
    block: 1, title: 'Glück im Alltag', sub: 'E13 2',
    steps: [
      { id: 't2c1e', pts: 1, ein: 1,
        q: 'Beim Klettern vergisst eine Schülerin die Zeit: Die Wand ist schwer, aber gerade noch zu schaffen. Wann erlebt man so etwas?',
        how: 'Stell die Schwierigkeit ein.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Kletterwand; eine Kletterin hält sich mit beiden Händen an Griffen; je nach Schwierigkeit langweilt sie sich, ist im Fluss oder hat Angst');
          s.append(sv('rect', { x: 140, y: 6, width: 130, height: 148, fill: '#6a5a7a' }));
          for (let i = 0; i < 14; i++) s.append(sv('circle', { cx: 152 + (i * 37) % 108, cy: 16 + (i * 29) % 130, r: 4, fill: FARB[i % 6] }));
          const v0 = [[228, 62], [214, 48]]; v0.forEach(([x, y], i) => s.append(sv('path', { d: `M${x - 6} ${y - 2}Q${x} ${y - 9} ${x + 7} ${y - 2}Q${x} ${y + 5} ${x - 6} ${y - 2}Z`, fill: FARB[i * 2 + 1] }))); s.append(sv('path', { d: 'M190 134Q210 129 232 134Q212 142 190 134Z', fill: FARB[5] }));
          const f = figurSeite(s, 208, 134, '#ff6f9f', 1.5, 'steht', { hair: 'zopf', pose: { head: -14 } }); greif(f, [13.3, -48], [4, -53]);
          const t = tx(s, 340, 80, '', 'y');
          const g = v => { t.textContent = v < 3 ? 'Langeweile' : v > 7 ? 'Angst' : 'Flow'; return v + ' von 10'; };
          slider(ctx, { label: 'Schwierigkeit', min: 0, max: 10, step: 1, value: 1, fmt: g, on: g }); g(1);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wenn die Aufgabe genau zu den eigenen Fähigkeiten passt.', ok: 1 }, { t: 'Wenn die Aufgabe möglichst leicht ist und schnell gelingt.', fb: 'Dann wird es schnell langweilig.' }, { t: 'Wenn die Aufgabe eigentlich viel zu schwer ist.', fb: 'Dann überwiegen Angst und Stress.' }],
          ok: 'Der Psychologe Mihály Csíkszentmihályi nannte diesen Zustand Flow: ganz in einer Tätigkeit aufgehen. Die empirische Glücksforschung untersucht, was Menschen auf Dauer zufrieden macht.' })
      },
      { id: 't2c1', pts: 2,
        q: 'Martin Seligman fasst Wohlbefinden in fünf Bausteinen zusammen: das PERMA-Modell. Ordne die Beispiele zu.',
        how: 'Tippe auf die fünf Buchstaben.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Fünf Buchstaben P, E, R, M, A als Bausteine');
          kacheln(ctx, s, [['P', 'Gefühle', 'Positive Gefühle'], ['E', 'Einsatz', 'Engagement'], ['R', 'Menschen', 'Relationships: Beziehungen'], ['M', 'Sinn', 'Meaning: Sinn'], ['A', 'Erfolg', 'Accomplishment: etwas erreichen']].map(([a, n, b], i) => [n, b, (g, x, y) => { const t = tx(g, x, y + 12, a, 'big'); t.style.fill = FARB[i]; }]));
          return s;
        },
        ui: Task.match({ pairs: [['Positive Gefühle', 'sich über einen sonnigen Morgen freuen'], ['Engagement', 'beim Musizieren ganz aufgehen'], ['Beziehungen', 'mit Freunden zusammen sein'], ['Sinn', 'sich für eine Sache einsetzen, die größer ist als man selbst'], ['Zielerreichung', 'nach langem Üben die Führerscheinprüfung bestehen']],
          ok: 'Die Forschung zeigt: Geld macht ab einem gewissen Wohlstand kaum glücklicher; gute Beziehungen dagegen sehr. Vieles davon hatten schon Aristoteles und Epikur vermutet.' })
      },
      { id: 't2c2', pts: 2,
        q: 'Gute Beziehungen brauchen gelingende Kommunikation. Die Transaktionsanalyse nach Eric Berne unterscheidet drei Ich-Zustände. Ordne die Sätze zu.',
        how: 'Tippe auf die drei Ich-Zustände.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei übereinanderliegende Kreise: Eltern-Ich, Erwachsenen-Ich, Kind-Ich');
          kacheln(ctx, s, [['Eltern-Ich', 'Gebote, Verbote und Fürsorge, wie man sie von den Eltern übernommen hat'], ['Erwachsenen-Ich', 'sachlich prüfen, was jetzt der Fall ist'], ['Kind-Ich', 'Gefühle, Spontaneität, Trotz, Neugier']].map(([a, b], i) => [a, b, (g, x, y) => g.append(sv('circle', { cx: x, cy: y, r: 18, fill: 'none', stroke: FARB[i + 1], 'stroke-width': 4 }))]));
          return s;
        },
        ui: Task.match({ pairs: [['Eltern-Ich', 'Zieh dir eine Jacke an, sonst erkältest du dich!'], ['Erwachsenen-Ich', 'Es sind sechs Grad, eine Jacke wäre sinnvoll.'], ['Kind-Ich', 'Ich will aber keine Jacke!']],
          ok: 'Thomas Harris machte die Haltung „Ich bin o. k. – du bist o. k.“ bekannt: Gespräche gelingen am besten, wenn beide sich auf Augenhöhe begegnen.' })
      },
      { id: 't2c3', pts: 2,
        q: 'In Aldous Huxleys Roman „Schöne neue Welt“ (1932) sind alle zufrieden: Es gibt keine Krankheit, keinen Mangel, und gegen schlechte Laune nimmt man die Droge Soma. Ist das eine gute Gesellschaft?',
        how: 'Schalte zwischen den beiden Welten um.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine glatte, gleichförmige Stadt mit lauter gleichen Menschen; daneben eine bunte, unordentliche Welt');
          const G = sv('g', {}); for (let i = 0; i < 8; i++) figurSeite(G, 30 + i * 50, 130, '#c8ced9', 1.2, 'steht'); s.append(G);
          const B = sv('g', { opacity: 0 }); [['#ff8a4c', 'steht'], ['#5aa2ff', 'geht'], ['#5fd17a', 'sitzt'], ['#a58bff', 'steht'], ['#ff6f9f', 'geht'], ['#ffc52e', 'steht']].forEach(([c, h], i) => figurSeite(B, 40 + i * 66, 130, c, 1.2 + (i % 3) * 0.1, h, { links: i % 2 })); s.append(B);
          sbtn(ctx, 'Schöne neue Welt', () => { G.setAttribute('opacity', 1); B.setAttribute('opacity', 0); ctx.cap('Genormt, in Kasten eingeteilt, alle zufrieden, niemand fragt.'); });
          sbtn(ctx, 'Unsere Welt', () => { G.setAttribute('opacity', 0); B.setAttribute('opacity', 1); ctx.cap('Verschieden, manchmal unglücklich, aber frei.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, denn ohne Freiheit und Wahrheit ist das Leben arm.', ok: 1 }, { t: 'Ja, denn Zufriedenheit ist das Einzige, was zählt.', fb: 'Huxley will gerade zeigen, was verloren geht, wenn nur Zufriedenheit zählt.' }, { t: 'Das lässt sich nicht beurteilen, weil es nur ein Roman ist.', fb: 'Dystopien sind Gedankenexperimente: Sie zeigen, wohin bestimmte Wege führen könnten.' }],
          ok: 'Eine Utopie entwirft eine ideale Gesellschaft, eine Dystopie eine schreckliche. Andere Beispiele sind Ernest Callenbachs Ökotopia oder Juli Zehs Corpus Delicti. Sie fragen: Was gehört zu einem guten Leben außer Zufriedenheit?' })
      }
    ]
  }
);

/* Hinweise Ethik 13: helfen weiter, ohne die Lösung zu verraten (Grundsatz „Selbst erarbeiten“) */
const HINW = {
  t1a1e: 'Probier beide Teilungen. Welche ist gerecht, und warum hängt das von einem Maßstab ab?',
  t1a1: 'Tippe auf die Waagen. Wird Gleiches gegen Gleiches getauscht, oder wird nach Verdienst verteilt?',
  t1b1e: 'Lass Antigone handeln. Worauf beruft sie sich gegen den Befehl des Königs?',
  t1b1: 'Tippe auf die beiden Quellen. Kommt das Recht aus der Natur des Menschen oder aus dem Beschluss des Gesetzgebers?',
  t1b2: 'Schieb den Regler über die Schwelle. Denk an Gesetze einer Diktatur, die Menschen töten ließ.',
  t1c1e: 'Tippe auf die Pfeile. Blickt die Strafe auf die Tat, auf alle oder auf die Zukunft des Täters?',
  t1c1: 'Tippe auf beide. Fehlen erlaubte Wege zum Ziel, oder macht das Etikett den Menschen zum Täter?',
  t1c2: 'Tippe auf die Tafeln. Zählt nur die Schuld, die Wirkung auf alle oder die Wirkung auf den Täter?',
  t1c3: 'Stell das Alter ein. Schaut das Recht auf die Tat oder auf den Menschen, der sie begangen hat?',
  t1c4: 'Bring beide an einen Tisch. Was soll am Ende zwischen Täter und Opfer anders sein?',
  t1d1e: 'Setz den Schnitt schief. Wer bekommt dann das größere Stück?',
  t1d1: 'Zieh den Schleier vor. Was würdest du für alle wollen, wenn du nicht weißt, wo du landest?',
  t1d2: 'Tippe auf die Gesellschaften. Wo ist die Summe am größten, wo geht es den Schwächsten am besten?',
  t1d3: 'Tippe auf die Stufen. Wer ist zuerst verantwortlich, und wann die Weltgemeinschaft?',
  t2a1e: 'Wäge ab. Was dauert länger, und was schließt auch schwere Zeiten ein?',
  t2a1: 'Tippe auf alle drei. Was kann nur der Mensch, und wann tut er es gut?',
  t2a2: 'Wäge ab. Bringt die Handlung auf Dauer mehr Ruhe und Freude, oder mehr Unruhe?',
  t2a3: 'Tippe auf beide Kreise. Kann ich es selbst bestimmen, oder hängt es von anderen und vom Zufall ab?',
  t2a4: 'Tippe auf die Schulen. Betrachten, Garten mit Freunden, gelassen nach der Vernunft: Wer passt wozu?',
  t2b1e: 'Roll den Stein. Hat Sisyphos Hoffnung auf ein Ende? Was bleibt ihm dann?',
  t2b1: 'Tippe auf die drei Wege. Wird etwas geschaffen, wird etwas erlebt, oder geht es um die Haltung zu einem Leid?',
  t2b2: 'Tippe auf beide. Wer sagt, die Welt habe keinen Sinn, und wer sagt, Sinn sei zu finden?',
  t2c1e: 'Stell die Schwierigkeit ein. Wann ist es weder langweilig noch beängstigend?',
  t2c1: 'Tippe auf die Buchstaben. Gefühl, Aufgehen, Menschen, Sinn, Erfolg: Was passt zu welchem Beispiel?',
  t2c2: 'Tippe auf die Kreise. Wer ermahnt, wer prüft sachlich, wer trotzt?',
  t2c3: 'Schalte um. Was fehlt in der Welt, in der alle zufrieden sind?'
};