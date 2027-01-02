'use strict';/*teil*/

/* ================= Ethik 11 · Lernbereich 1: Philosophische Deutung des Menschen ================= */
function HERO1(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Ein Mensch steht auf einem Hügel unter dem Sternenhimmel und schaut in die Weite; neben ihm ein Wolf, der den Mond anheult');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 70, 10, 10, 580, 170, 11);
  const mond = sv('circle', { cx: 470, cy: 70, r: 26, fill: '#f3e6c4' }); s.append(mond);
  s.append(sv('path', { d: 'M0 250Q150 196 300 222T600 214V300H0Z', fill: '#2c2a4a' }));
  figurSeite(s, 250, 226, '#7a8ab8', 2.4, 'steht', { pose: { head: -14 } });
  const wolf = sv('path', { d: 'M360 222l6-20 10-4 6-14 4 10 10 4-6 6v18h-6v-10h-16v10Z', fill: '#3a3a52' }); s.append(wolf);
  host.append(el('div', { class: 'sc-cap', text: 'Das Tier lebt in seiner Umwelt. Der Mensch fragt, wer er ist.' }));
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; mond.setAttribute('r', (26 + 2 * Math.sin(this.t)).toFixed(1)); } });
}

ALLCOURSE.push(
  {
    block: 0, title: 'Naturwesen und Kulturwesen', sub: 'E11 1',
    steps: [
      { id: 'r1a1e', pts: 1, ein: 1,
        q: 'Ein Fohlen steht eine Stunde nach der Geburt auf und läuft mit der Herde. Ein Menschenkind lernt erst nach etwa einem Jahr laufen. Was folgt daraus für den Menschen?',
        how: 'Tippe auf das Fohlen und auf das Kind.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Links ein Fohlen, das schon steht, rechts ein Kleinkind, das an der Hand eines Erwachsenen die ersten Schritte macht');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#3a5a3a' }));
          const f = sv('g', {}); f.append(sv('ellipse', { cx: 104, cy: 100, rx: 26, ry: 11, fill: '#a8703a' }), sv('path', { d: 'M120 98L132 70L141 72L131 102Z', fill: '#a8703a' }), sv('ellipse', { cx: 143, cy: 76, rx: 11, ry: 5.5, fill: '#a8703a', transform: 'rotate(32 143 76)' }), sv('path', { d: 'M136 66l2 -8 3 7Z', fill: '#a8703a' }), sv('path', { d: 'M79 96q-10 6 -6 20', stroke: '#8a5a2c', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }), ...[86, 93, 115, 122].map(x => sv('rect', { x, y: 106, width: 4, height: 34, rx: 1.5, fill: '#a8703a' }))); s.append(f);
          figurSeite(s, 300, 140, '#5aa2ff', 1.9, 'steht', { pose: { wristF: [16, -28] } });
          const kind = figurSeite(s, 326, 140, '#ffc52e', 1.05, 'geht', { links: 1, kind: 1 });
          const t = sv('text', { x: 110, y: 40, class: 't y sm', 'text-anchor': 'middle' }); t.textContent = ''; s.append(t);
          const u = sv('text', { x: 310, y: 40, class: 't y sm', 'text-anchor': 'middle' }); s.append(u);
          tapZone(s, 50, 60, 120, 90, () => { t.textContent = 'nach 1 Stunde'; ctx.cap('Das Fohlen kann fast alles, was es zum Überleben braucht, von Geburt an.'); }, 'Fohlen');
          tapZone(s, 250, 50, 130, 100, () => { u.textContent = 'nach etwa 1 Jahr'; kind.setAttribute('opacity', 1); ctx.cap('Das Kind braucht jahrelang Pflege, Sprache und Vorbilder, um zu lernen, wie man lebt.'); }, 'Kind');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Mensch ist lange auf andere angewiesen und muss vieles lernen, was Tieren angeboren ist.', ok: 1 }, { t: 'Der Mensch ist dem Tier in allem unterlegen.', fb: 'Langsam beim Laufen, aber Sprache, Werkzeug und Kultur kann kein Fohlen lernen.' }, { t: 'Das ist nur ein Zufall der Biologie und sagt nichts über den Menschen.', fb: 'Philosophen sehen darin gerade einen Schlüssel: Der Mensch ist auf Kultur angewiesen.' }],
          ok: 'Der Philosoph Arnold Gehlen nennt den Menschen deshalb ein Mängelwesen: arm an festen Instinkten, reich an Lernfähigkeit. Was ihm fehlt, gleicht er durch Kultur aus.' })
      },
      { id: 'r1a1', pts: 2,
        q: 'Nach Gehlen fehlen dem Menschen Fell, Krallen, Schnelligkeit und sichere Instinkte. Wie gleicht er das aus? Ordne zu.',
        how: 'Tippe auf die vier Mängel.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Tafeln: ein frierender Mensch, eine leere Hand, ein langsamer Läufer, ein Fragezeichen für fehlende Instinkte');
          kacheln(ctx, s, [
            ['kein Fell', 'Nackt würde der Mensch in den meisten Gegenden der Erde erfrieren.', (g, x, y) => g.append(sv('path', { d: `M${x - 14} ${y + 26}V${y - 4}l14 -16 14 16V${y + 26}`, fill: 'none', stroke: '#9fc4ff', 'stroke-width': 3 }))],
            ['keine Krallen', 'Seine Hände sind weich, seine Zähne stumpf.', (g, x, y) => g.append(sv('path', { d: `M${x - 10} ${y + 24}V${y - 6}M${x - 3} ${y + 20}V${y - 14}M${x + 4} ${y + 20}V${y - 12}M${x + 11} ${y + 22}V${y - 4}M${x - 10} ${y + 24}Q${x} ${y + 34} ${x + 11} ${y + 22}`, fill: 'none', stroke: '#f0c49a', 'stroke-width': 4, 'stroke-linecap': 'round' }))],
            ['langsam', 'Ein Rennpferd läuft gut eineinhalbmal so schnell wie der schnellste Mensch.', (g, x, y) => g.append(sv('path', { d: `M${x - 26} ${y + 10}h40M${x - 20} ${y}h30M${x - 14} ${y - 10}h20`, stroke: '#ffc52e', 'stroke-width': 3, 'stroke-linecap': 'round' }))],
            ['wenig Instinkt', 'Kaum ein Verhalten ist ihm angeboren, fast alles muss er lernen.', (g, x, y) => { const t = tx(g, x, y + 12, '?', 'big'); t.style.fill = '#a58bff'; }]
          ]);
          return s;
        },
        ui: Task.match({ pairs: [['kein Fell', 'Kleidung und Häuser'], ['keine Krallen', 'Werkzeuge'], ['langsam', 'Rad, Reittier, Fahrzeug'], ['wenig Instinkt', 'Regeln, Bräuche und Einrichtungen wie Schule oder Ehe']],
          ok: 'Gehlen nennt solche festen Einrichtungen Institutionen. Sie entlasten den Menschen: Er muss nicht jeden Tag neu erfinden, wie man zusammenlebt.' })
      },
      { id: 'r1a2', pts: 2,
        q: 'Auch die Evolution hat uns geprägt. Bei Menschen wie bei Schimpansen findet man Kooperation und Aggression. Ordne die Verhaltensweisen zu.',
        how: 'Schalte zwischen den beiden Gruppen um.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Gruppe von Menschen; auf Knopfdruck teilen sie Essen, auf den zweiten Knopf stehen sich zwei Gruppen drohend gegenüber');
          s.append(sv('rect', { x: 0, y: 136, width: 420, height: 24, fill: '#3a3a4a' }));
          const F = [[70, '#ff8a4c'], [120, '#5aa2ff'], [170, '#5fd17a'], [250, '#a58bff'], [300, '#ff6f9f'], [350, '#ffc52e']].map(([x, c], i) => figurSeite(s, x, 136, c, 1.3, 'steht', { links: i > 2 ? 1 : 0 }));
          const essen = sv('circle', { cx: 210, cy: 120, r: 9, fill: '#e2a950', opacity: 0 }); s.append(essen);
          const blitz = sv('path', { d: 'M210 60l-10 22h10l-6 20 18-28h-10l6-14Z', fill: '#ffc52e', opacity: 0 }); s.append(blitz);
          sbtn(ctx, 'Kooperation', () => { essen.setAttribute('opacity', 1); blitz.setAttribute('opacity', 0); F.forEach((f, i) => f.setAttribute('transform', `translate(${[150, 170, 190, 230, 250, 270][i]} 136) scale(1.3)`)); ctx.cap('Alle stehen um das Essen herum und teilen es.'); });
          sbtn(ctx, 'Aggression', () => { essen.setAttribute('opacity', 0); blitz.setAttribute('opacity', 1); F.forEach((f, i) => f.setAttribute('transform', `translate(${[40, 80, 120, 300, 340, 380][i]} 136) scale(1.3)`)); ctx.cap('Zwei Gruppen stehen sich drohend gegenüber.'); });
          return s;
        },
        ui: Task.classify({ cats: ['Kooperation', 'Aggression'],
          items: [{ t: 'Nahrung mit der Gruppe teilen', a: 0 }, { t: 'gemeinsam jagen oder bauen', a: 0 }, { t: 'Kranke und Verletzte pflegen', a: 0 }, { t: 'um den Rang in der Gruppe kämpfen', a: 1 }, { t: 'das eigene Revier gegen Fremde verteidigen', a: 1 }, { t: 'eine Nachbargruppe überfallen', a: 1 }],
          ok: 'Beides gehört zu unserer Naturgeschichte. Welche Seite stärker wird, entscheidet nicht die Biologie allein, sondern auch Erziehung, Regeln und Kultur.' })
      },
      { id: 'r1a3', pts: 2,
        q: 'Aristoteles nennt den Menschen ein zoon politikon. Wer ganz ohne Gemeinschaft leben könne, sei entweder ein Tier oder ein Gott. Was meint er?',
        how: 'Tippe auf Haus, Markt und Versammlung.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine kleine griechische Stadt: ein Haus, ein Markt mit Ständen und ein Versammlungsplatz mit Säulen');
          s.append(sv('rect', { x: 0, y: 136, width: 420, height: 24, fill: '#c8b896' }));
          kacheln(ctx, s, [
            ['Haus', 'Im Haus versorgt die Familie das tägliche Leben.', (g, x, y) => g.append(sv('path', { d: `M${x - 26} ${y + 24}V${y - 4}l26 -20 26 20V${y + 24}Z`, fill: '#a8703a' }))],
            ['Markt', 'Auf dem Markt tauschen die Menschen, was sie herstellen.', (g, x, y) => g.append(sv('path', { d: `M${x - 30} ${y + 24}V${y}h60V${y + 24}M${x - 34} ${y}l8 -16h52l8 16Z`, fill: '#d9b25a' }))],
            ['Versammlung', 'In der Versammlung beraten die Bürger mit Worten, was gut und gerecht ist.', (g, x, y) => [-20, 0, 20].forEach(d => saeule(g, x + d, y + 26, 50, '#dfe3ea'))]
          ], { h: 116, fill: '#1e2a48' });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Mensch braucht Gemeinschaft und berät über Gut und Gerecht.', ok: 1 }, { t: 'Der Mensch ist von Natur aus ein Politiker, der Macht will.', fb: 'Politikos heißt hier: zur Polis, zur Gemeinschaft der Stadt gehörig.' }, { t: 'Der Mensch lebt wie ein Herdentier, nur ein wenig klüger.', fb: 'Bienen leben auch zusammen. Aber nur der Mensch spricht über Recht und Unrecht.' }],
          ok: 'Nach Aristoteles, Politik, 1. Buch. Die Sprache (logos) unterscheidet den Menschen vom Herdentier: Sie zeigt nicht nur Lust und Schmerz an, sondern auch, was nützlich, gut und gerecht ist.' })
      },
      { id: 'r1a4', pts: 2,
        q: 'Drei Antworten auf die Frage, was den Menschen ausmacht. Wer sagt was?',
        how: 'Tippe auf die drei Denker.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Drei Tafeln mit den Namen Aristoteles, Arnold Gehlen und Max Scheler');
          kacheln(ctx, s, [
            ['Aristoteles', 'griechischer Philosoph, 384–322 v. Chr.', (g, x, y) => saeule(g, x, y + 26, 54, '#dfe3ea')],
            ['Arnold Gehlen', 'deutscher Philosoph und Soziologe, 1904–1976', (g, x, y) => g.append(sv('path', { d: `M${x - 18} ${y + 22}l18 -36 18 36Z`, fill: 'none', stroke: '#d9b25a', 'stroke-width': 3 }))],
            ['Max Scheler', 'deutscher Philosoph, 1874–1928', (g, x, y) => g.append(sv('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: '#9fc4ff', 'stroke-width': 3 }), sv('circle', { cx: x, cy: y, r: 5, fill: '#ffc52e' }))]
          ]);
          return s;
        },
        ui: Task.match({ pairs: [['Aristoteles', 'Der Mensch ist ein Gemeinschaftswesen mit Sprache.'], ['Arnold Gehlen', 'Der Mensch ist ein Mängelwesen und braucht Kultur.'], ['Max Scheler', 'Der Mensch hat Geist: Er kann zu seinen Trieben Nein sagen und ist offen für die ganze Welt.']],
          ok: 'Scheler nennt das Weltoffenheit: Das Tier ist an seine Umwelt gebunden, der Mensch kann Abstand nehmen und fragen, was etwas an sich ist.' })
      }
    ]
  },
  {
    block: 0, title: 'Bewusst und unbewusst', sub: 'E11 1',
    steps: [
      { id: 'r1b1e', pts: 1, ein: 1,
        q: 'Ein Schläger und ein Ball kosten zusammen 1,10 €. Der Schläger kostet 1 € mehr als der Ball. Wie viel kostet der Ball?',
        how: 'Leg die Preise auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage: links der Gesamtpreis 1,10 Euro, rechts Schläger und Ball');
          const w = waageO(s, 210, 160, 1); w.neige(-0.6);
          const a = tx(s, 136, 70, '1,10 €', 'y'), b = tx(s, 284, 70, '?', 'b');
          sbtn(ctx, 'Schnell schätzen', () => { b.textContent = '1,10 € + 0,10 €'; w.neige(0.4); ctx.cap('Schnell gedacht: 10 Cent. Dann kostet der Schläger 1,10 €, zusammen 1,20 €. Zu viel!'); });
          sbtn(ctx, 'Genau prüfen', () => { b.textContent = 'Ball + (Ball + 1 €)'; w.neige(0); ctx.cap('Zweimal der Ball plus 1 € ergibt 1,10 €.'); });
          return s;
        },
        ui: Task.num({ sym: 'Ball', post: 'Cent', v: 5, tol: 0, nopm: true, diag: v => v === 10 ? 'Das ist die schnelle Antwort. Prüfe: Kostet der Schläger dann 1 € mehr?' : null,
          ok: 'Der Ball kostet 5 Cent, der Schläger 1,05 €. Die meisten Menschen sagen zuerst 10 Cent. Der Psychologe Daniel Kahneman erklärt das mit zwei Arten des Denkens: schnell und langsam.' })
      },
      { id: 'r1b1', pts: 2,
        q: 'Dual-Process-Theorien unterscheiden zwei Prozesse: schnell, automatisch und mühelos (System 1) und langsam, bewusst und anstrengend (System 2). Was ist was?',
        how: 'Stell den Regler von schnell nach langsam.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Läufer auf einer Bahn: ein Sprinter und ein bedächtiger Wanderer mit Karte');
          s.append(sv('rect', { x: 0, y: 120, width: 420, height: 30, fill: '#8a4a3a' }));
          const a = figurSeite(s, 80, 120, '#ff8a4c', 1.6, 'geht'), b = figurSeite(s, 300, 120, '#5aa2ff', 1.6, 'steht', { links: 1 });
          const l = tx(s, 210, 30, 'System 1: schnell', 'y');
          { const f = v => { a.setAttribute('opacity', (1 - v * 0.7).toFixed(2)); b.setAttribute('opacity', (0.3 + v * 0.7).toFixed(2)); l.textContent = v < 0.5 ? 'System 1: schnell' : 'System 2: langsam'; return v < 0.5 ? 'schnell' : 'langsam'; }; slider(ctx, { label: 'Denken', min: 0, max: 1, step: 0.01, value: 0, fmt: f, on: f }); f(0); }
          return s;
        },
        ui: Task.classify({ cats: ['System 1', 'System 2'],
          items: [{ t: '2 + 2 ausrechnen', a: 0 }, { t: 'ein wütendes Gesicht erkennen', a: 0 }, { t: 'bei einem Knall zusammenzucken', a: 0 }, { t: '17 · 24 im Kopf ausrechnen', a: 1 }, { t: 'eine Handyrechnung auf Fehler prüfen', a: 1 }, { t: 'in eine enge Parklücke rückwärts einparken', a: 1 }],
          ok: 'System 1 arbeitet ständig und spart Kraft, irrt aber leicht. System 2 kann prüfen und korrigieren, ist aber träge. Wer das weiß, kann bei wichtigen Fragen bewusst langsam denken.' })
      },
      { id: 'r1b2', pts: 2,
        q: 'Sigmund Freud teilt die Seele in drei Instanzen. Ordne zu.',
        how: 'Tippe auf die drei Bereiche des Eisbergs.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Eisberg im Meer: Ich und Über-Ich reichen von der bewussten Spitze bis ins Unbewusste, das Es liegt ganz unten im Unbewussten');
          s.append(sv('rect', { x: 0, y: 52, width: 420, height: 118, fill: '#1f4a7a' }));
          const L = [['M210 8L170 52H150L120 110L112.5 124H190L228 28Z', '#eef4ff', 'Ich', 'Das Ich vermittelt zwischen Trieben, Gewissen und Wirklichkeit. Es ist nur teilweise bewusst.', 174, 76], ['M228 28L250 52H270L300 110L307.5 124H190Z', '#bcd2ee', 'Über-Ich', 'Das Über-Ich enthält Gebote und Verbote, die man von Eltern und Gesellschaft übernommen hat. Es ist großenteils unbewusst.', 248, 110], ['M112.5 124H307.5L330 166H90Z', '#8aaad6', 'Es', 'Das Es ist ganz unbewusst: Triebe und Wünsche, die sofort befriedigt werden wollen.', 210, 150]];
          const P = L.map(([d, f]) => { const p = sv('path', { d, fill: f, stroke: '#0c0640', 'stroke-width': 1 }); s.append(p); return p; });
          s.append(sv('path', { d: 'M150 52H270M14 88H406', fill: 'none', stroke: '#0c0640', 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'pointer-events': 'none' }));
          const wahl = sv('path', { d: '', fill: 'none', stroke: '#ffc52e', 'stroke-width': 3, 'stroke-linejoin': 'round', 'pointer-events': 'none' }); s.append(wahl);
          tx(s, 60, 34, 'bewusst', 'sm'); tx(s, 60, 76, 'vorbewusst', 'sm'); tx(s, 60, 132, 'unbewusst', 'sm');
          L.forEach(([d, f, n, t, x, y], i) => { tx(s, x, y, n, 'ink sm').style.pointerEvents = 'none'; tap(P[i], () => { wahl.setAttribute('d', d); ctx.cap(t); }, n); });
          return s;
        },
        ui: Task.match({ pairs: [['Es', 'Ich will das sofort haben!'], ['Über-Ich', 'Das gehört sich nicht.'], ['Ich', 'Ich warte bis nach dem Essen, dann bekomme ich es auch.']],
          ok: 'Freud (1856–1939) war Arzt in Wien. Viele Einzelheiten seiner Lehre gelten heute als nicht belegt. Geblieben ist die Einsicht: Vieles in uns wirkt, ohne dass wir es bemerken.' })
      },
      { id: 'r1b3', pts: 2,
        q: 'In der Fabel springt ein Fuchs vergeblich nach Trauben. Dann sagt er: Die sind mir ohnehin zu sauer. Was tut der Fuchs?',
        how: 'Lass den Fuchs springen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Fuchs springt unter einer hohen Weinrebe nach Trauben');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#3a5a3a' }), sv('path', { d: 'M180 10Q240 30 300 14', stroke: '#6a4a2a', 'stroke-width': 4, fill: 'none' }));
          [[236, 34], [244, 42], [230, 44], [238, 52]].forEach(([x, y]) => s.append(sv('circle', { cx: x, cy: y, r: 6, fill: '#7a4a9a' })));
          const fuchs = sv('path', { d: 'M-24 0l4-14 16-4 8-12 6 6-2 8 10 4 4 12h-6l-4-6h-20l-6 6Z', fill: '#e07a3a' }); s.append(fuchs);
          const set = k => { const h = Math.sin(Math.PI * Math.min(1, k * 2 % 1)) * 50; fuchs.setAttribute('transform', `translate(240 ${(150 - h).toFixed(1)})`); }; set(0);
          sbtn(ctx, 'Springen', b => { b.disabled = true; play(ctx, 1.6, set, () => { ctx.cap('Zu hoch. „Die sind mir ohnehin zu sauer.“'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er ändert seine Meinung über die Trauben, um den Misserfolg zu ertragen.', ok: 1 }, { t: 'Er hat die Trauben genau geprüft und festgestellt, dass sie sauer sind.', fb: 'Er hat sie nie probiert. Er urteilt erst, nachdem er gescheitert ist.' }, { t: 'Er lügt bewusst, um die anderen Tiere zu täuschen.', fb: 'Er belügt vor allem sich selbst, meist ohne es zu merken.' }],
          ok: 'Der Psychologe Leon Festinger nannte das 1957 kognitive Dissonanz: Widersprechen sich Gedanken und Taten, entsteht Unbehagen. Oft passen wir dann eher die Gedanken an als die Taten.' })
      },
      { id: 'r1b4', pts: 2,
        q: 'Man kann lernen, sich bewusst zu steuern. Welche Strategien helfen erfahrungsgemäß, welche kaum?',
        how: 'Leg das Handy weg.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Schreibtisch mit Heft und Handy; eine Figur trägt das Handy in ein anderes Zimmer und kommt zurück');
          s.append(sv('rect', { x: 0, y: 130, width: 420, height: 20, fill: '#2a2a3a' }), sv('rect', { x: 30, y: 92, width: 170, height: 7, fill: '#8a5a2c' }), sv('path', { d: 'M40 99V130M190 99V130', stroke: '#8a5a2c', 'stroke-width': 5 }), sv('rect', { x: 60, y: 84, width: 70, height: 8, fill: '#efdcae' }), sv('path', { d: 'M282 130V26H342V130H336V32H288V130Z', fill: '#5a6a96' }), sv('rect', { x: 384, y: 92, width: 36, height: 6, fill: '#8a5a2c' }));
          const h = sv('rect', { x: -5, y: -15, width: 10, height: 16, rx: 1.6, fill: '#5aa2ff' }); s.append(h);
          const L = figurSeite(s, 0, 0, '#5fd17a', 1.6, 'geht', { links: 1 }), R = figurSeite(s, 0, 0, '#5fd17a', 1.6, 'geht'); L.after(R); const lage = (f, x) => f.setAttribute('transform', `translate(${x.toFixed(1)} 131) scale(1.6)`);
          const set = k => { const r = k > 0.2 && k < 0.6; L.style.display = r ? 'none' : ''; R.style.display = r ? '' : 'none'; let q;
            if (k <= 0.2) { const u = Math.min(1, k / 0.12); lage(L, 208); q = k < 0.12 ? [186, 92] : [lerp(186, 190, (k - 0.12) / 0.08), lerp(92, 84, (k - 0.12) / 0.08)]; greif(L, [(lerp(192, 186, u) - 208) / 1.6, (lerp(98, 88, u) - 131) / 1.6 + (k > 0.12 ? (q[1] - 92) / 1.6 : 0)]); }
            else if (r) { const u = Math.min(1, (k - 0.2) / 0.3), x = lerp(208, 374, ease(u)); lage(R, x); const y = u < 1 ? 84 : lerp(84, 92, (k - 0.5) / 0.1); q = [x + 20, y]; greif(R, [12.5, (y - 4 - 131) / 1.6]); }
            else { q = [394, 92]; lage(L, lerp(374, 214, ease((k - 0.6) / 0.4))); greif(L, null); }
            h.setAttribute('transform', `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})`); }; set(0);
          sbtn(ctx, 'Handy hinaustragen', b => { b.disabled = true; play(ctx, 4, set, () => ctx.cap('Aus den Augen, aus dem Sinn: Was nicht lockt, muss man nicht mit Willenskraft abwehren.')); });
          return s;
        },
        ui: Task.classify({ cats: ['hilft', 'hilft kaum'],
          items: [{ t: 'einen Wenn-dann-Plan fassen: Wenn ich heimkomme, lerne ich zuerst 20 Minuten.', a: 0 }, { t: 'das Handy beim Lernen in ein anderes Zimmer legen', a: 0 }, { t: 'eine wichtige Entscheidung erst nach einer Nacht treffen', a: 0 }, { t: 'sich vornehmen, sich einfach zusammenzureißen', a: 1 }, { t: 'alle Mitteilungen anlassen und hoffen, dass man nicht hinschaut', a: 1 }, { t: 'jede Entscheidung sofort aus dem Bauch treffen', a: 1 }],
          ok: 'Wer seine schnellen Gewohnheiten kennt, plant voraus und verändert die Umgebung. Das kostet weniger Kraft als ständiger Widerstand.' })
      }
    ]
  },
  {
    block: 0, title: 'Moral, Autonomie, Würde', sub: 'E11 1',
    steps: [
      { id: 'r1c1e', pts: 1, ein: 1,
        q: 'Kant schreibt 1784: Es ist bequem, unmündig zu sein. Habe ich ein Buch, das für mich Verstand hat, einen Seelsorger, der für mich Gewissen hat, einen Arzt, der für mich die Diät beurteilt, so brauche ich mich nicht selbst zu bemühen. Was verlangt er?',
        how: 'Nimm dem Menschen die Stützen weg.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Mensch, gestützt von einem Buch, einem Seelsorger und einem Arzt; die Stützen lassen sich wegnehmen');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#3a3446' }));
          const m = figurSeite(s, 210, 140, '#ffc52e', 1.7, 'steht');
          const S = [buch(sv('g', {}), 120, 100, 0.9), figurSeite(s, 300, 140, '#6a5a8a', 1.6, 'steht', { links: 1, bau: 'mann' }), figurSeite(s, 350, 140, '#e8eef8', 1.6, 'steht', { links: 1, bau: 'mann' })]; s.append(S[0]);
          let n = 0; sbtn(ctx, 'Stütze wegnehmen', b => { S[n].setAttribute('opacity', 0.15); n++; if (n === 3) { b.disabled = true; ctx.cap('Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen. (Kant, Was ist Aufklärung?)'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sich des eigenen Verstandes ohne fremde Leitung bedienen.', ok: 1 }, { t: 'Keinem Arzt, keinem Buch und keinem Seelsorger mehr glauben.', fb: 'Kant verbietet nicht, Rat zu holen. Er verlangt, selbst zu prüfen und zu urteilen.' }, { t: 'Tun, was die Mehrheit für richtig hält.', fb: 'Auch die Mehrheit kann ein Vormund sein. Gefragt ist das eigene Urteil.' }],
          ok: 'Aufklärung ist nach Kant der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Mündig sein heißt: Autonomie, also sich selbst das Gesetz des eigenen Handelns geben.' })
      },
      { id: 'r1c1', pts: 2,
        q: 'Platon erzählt im Höhlengleichnis, wie ein Mensch zur Erkenntnis aufsteigt. Bring die Stufen in die richtige Reihenfolge.',
        how: 'Führe den Gefangenen Schritt für Schritt hinaus.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Höhle: Links sitzen Gefangene vor einer Wand mit Schatten, hinter ihnen stehen ein Krug und eine Tierfigur vor einem Feuer; rechts führt ein Weg hinauf zum Licht');
          s.append(sv('path', { d: 'M0 0H420V170H0Z', fill: '#1a1428' }), sv('path', { d: 'M300 0H420V60Q362 88 300 150Z', fill: '#f3d68a' }), sv('path', { d: 'M0 150H300Q362 88 420 60V170H0Z', fill: '#3a2e34' }), sv('rect', { x: 10, y: 24, width: 100, height: 104, fill: '#9a8264' }));
          const krug = (h, x, y, k, c) => { const o = { transform: `translate(${x} ${y}) scale(${-k} ${k})` }; h.append(sv('path', { ...o, d: 'M-5 0C-10 -5 -9 -13 -3 -16L-4 -20H4L3 -16C9 -13 10 -5 5 0Z', fill: c }), sv('path', { ...o, d: 'M4 -17C12 -17 12 -9 8 -6', fill: 'none', stroke: c, 'stroke-width': 2 })); };
          const fid = gid('sw'), df = sv('defs', {}), fl = sv('filter', { id: fid }); fl.append(sv('feColorMatrix', { type: 'matrix', values: '0 0 0 0 0.03 0 0 0 0 0.02 0 0 0 0 0.02 0 0 0 1 0' })); df.append(fl); s.append(df);
          const sch = sv('g', { filter: `url(#${fid})` }); s.append(sch); krug(sch, 40, 110, 2, '#000'); schaf(sch, 84, 110, 1.2, true);
          s.append(sv('rect', { x: 206, y: 134, width: 46, height: 16, fill: '#6a5648' })); const dg = sv('g', {}); s.append(dg); krug(dg, 218, 134, 0.85, '#c8703a'); schaf(dg, 240, 134, 0.6, true);
          const fe = sv('g', { transform: 'translate(-18 2)' }); fe.append(sv('path', { d: 'M276 152L312 144M278 144L310 152', stroke: '#5a3a1e', 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('path', { d: 'M286 148c-10 -20 0 -30 6 -46c6 14 18 24 8 46Z', fill: '#ff8a4c' }), sv('path', { d: 'M290 148c-4 -10 0 -16 3 -24c3 8 9 14 4 24Z', fill: '#ffd75e' })); s.append(fe);
          const antik = r => ({ rock: r, guertel: '#5a4a3a', borte: r }), lk = { hairC: '#5a3a1a', hair: '', antik: antik('#c8b8a0') };
          figurSeite(s, 128, 155, '#8a7e6a', 1.2, 'sitzt', { links: 1, antik: antik('#8a7e6a') }); figurSeite(s, 157, 155, '#a08a74', 1.2, 'sitzt', { links: 1, antik: antik('#a08a74') });
          /* der Befreite: sitzend, stehend, gehend; P = [Figur, x, y, Blick nach rechts 1.2, gespiegelt −1.2] */
          const F = [figurSeite(s, 186, 155, '#c8b8a0', 1.2, 'sitzt', { links: 1, ...lk }), figurSeite(s, 186, 155, '#c8b8a0', 1.2, 'steht', lk), figurSeite(s, 186, 155, '#c8b8a0', 1.2, 'geht', { ...lk, pose: { ankleF: 11, ankleB: -10, sp: [2, 4, 8] } })];
          const zeig = ([k, x, y, r]) => F.forEach((f, i) => { f.style.display = i === k ? '' : 'none'; f.setAttribute('transform', `translate(${x} ${y}) scale(${r} 1.2)`); });
          const P = [[0, 186, 155, 1.2], [1, 186, 155, 1.2], [2, 334, 122, 1.2], [1, 386, 81, 1.2], [1, 186, 155, -1.2]], T = ['Er sieht nur Schatten an der Wand und hält sie für die Wirklichkeit.', 'Losgebunden sieht er das Feuer und die Gegenstände, die die Schatten werfen.', 'Er wird den steilen Weg hinaufgeführt; das Licht blendet ihn.', 'Draußen erkennt er die Dinge selbst und zuletzt die Sonne.', 'Er kehrt zurück, um die anderen zu befreien, und wird verlacht.'];
          let n = 0; sbtn(ctx, 'Weiter', b => { n = Math.min(4, n + 1); zeig(P[n]); ctx.cap(T[n]); if (n === 4) b.disabled = true; });
          zeig(P[0]); ctx.cap(T[0]);
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]] · 2. [[1]] · 3. [[2]] · 4. [[3]] · 5. [[4]]',
          chips: [C('a', 'Schatten an der Wand'), C('b', 'Feuer und Gegenstände'), C('c', 'Aufstieg ins blendende Licht'), C('d', 'die Dinge und die Sonne'), C('e', 'Rückkehr zu den Gefangenen')], want: ['a', 'b', 'c', 'd', 'e'],
          ok: 'Nach Platon, Politeia, 7. Buch. Die Sonne steht für die Idee des Guten. Bildung ist kein Einfüllen von Wissen, sondern eine Umwendung der ganzen Seele.' })
      },
      { id: 'r1c2', pts: 2,
        q: 'Moral nennt man die Regeln, nach denen Menschen tatsächlich leben. Ethik ist das Nachdenken darüber, welche Regeln sich begründen lassen. Was ist was?',
        how: 'Tippe auf die beiden Tafeln.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Tafeln: Moral, gezeigt als Menschen im Alltag, und Ethik, gezeigt als nachdenkender Mensch');
          kacheln(ctx, s, [
            ['Moral', 'Moral: gelebte Regeln, etwa die Hand geben oder die Wahrheit sagen.', (g, x, y) => { figurSeite(g, x - 14, y + 26, '#5aa2ff', 1.2, 'steht'); figurSeite(g, x + 14, y + 26, '#ff8a4c', 1.2, 'steht', { links: 1 }); }],
            ['Ethik', 'Ethik: die Frage, warum eine Regel gelten soll und wie man das begründet.', (g, x, y) => { figurSeite(g, x, y + 26, '#a58bff', 1.2, 'sitzt'); const t = tx(g, x + 22, y - 10, '?', ''); t.style.fill = '#ffc52e'; }]
          ]);
          return s;
        },
        ui: Task.classify({ cats: ['Moral', 'Ethik'],
          items: [{ t: 'In unserer Familie sagt man die Wahrheit.', a: 0 }, { t: 'Bei uns gibt man zur Begrüßung die Hand.', a: 0 }, { t: 'Man lässt Ältere zuerst einsteigen.', a: 0 }, { t: 'Warum soll eine Lüge falsch sein, die niemandem schadet?', a: 1 }, { t: 'Lässt sich begründen, dass alle Menschen gleiche Rechte haben?', a: 1 }, { t: 'Was macht eine Handlung gut: die Absicht oder die Folgen?', a: 1 }],
          ok: 'Der Mensch ist moralfähig: Er kann Gut und Böse unterscheiden und sein Handeln danach ausrichten. Und er ist bildungsfähig: Er kann lernen, Regeln selbst zu prüfen.' })
      },
      { id: 'r1c3', pts: 2,
        q: 'Digitale Geräte können Selbstbestimmung stärken oder schwächen. Ordne zu.',
        how: 'Wisch durch den Bildschirm.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Handy mit einem endlosen Strom von Kurzvideos');
          const h = handy(s, 175, 14, 70, 130); const L = ['Video 1', 'Video 2', 'Video 3', 'Video 4', 'noch eins …'];
          const t = tx(s, 210, 84, L[0], 'sm'); let n = 0;
          sbtn(ctx, 'Weiterwischen', () => { n++; t.textContent = L[Math.min(n, 4)]; if (n >= 4) ctx.cap('Kein Ende in Sicht: Das Endlos-Scrollen ist so gebaut, dass man nicht aufhört.'); });
          return s;
        },
        ui: Task.classify({ cats: ['stärkt', 'schwächt'],
          items: [{ t: 'eine feste Bildschirmzeit, die man selbst eingestellt hat', a: 0 }, { t: 'selbst gezielt suchen und Quellen prüfen', a: 0 }, { t: 'automatisches Abspielen ausschalten', a: 0 }, { t: 'Endlos-Scrollen ohne Ende der Seite', a: 1 }, { t: 'Empfehlungen, die nur auf möglichst lange Nutzung zielen', a: 1 }, { t: 'ständige Mitteilungen, die zum Öffnen drängen', a: 1 }],
          ok: 'Autonomie heißt hier: selbst entscheiden, wofür man seine Zeit und Aufmerksamkeit verwendet, statt sich von Gestaltungstricks steuern zu lassen.' })
      },
      { id: 'r1c4', pts: 2,
        q: 'Warum hat jeder Mensch Würde und Rechte? Ordne die Begründungen zu.',
        how: 'Tippe auf die vier Tafeln.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Tafeln: eine römische Säule, ein englisches Buch, eine Königsberger Feder und die Bibel');
          kacheln(ctx, s, [
            ['Cicero', 'Cicero, römischer Redner und Philosoph, 106–43 v. Chr.', (g, x, y) => saeule(g, x, y + 26, 50, '#dfe3ea')],
            ['John Locke', 'John Locke, englischer Philosoph, 1632–1704', (g, x, y) => buch(g, x, y, 0.7)],
            ['Kant', 'Immanuel Kant, Philosoph in Königsberg, 1724–1804', (g, x, y) => g.append(sv('path', { d: `M${x - 14} ${y + 20}L${x + 14} ${y - 20}`, stroke: '#efdcae', 'stroke-width': 4, 'stroke-linecap': 'round' }))],
            ['Bibel', 'Theologische Begründung nach der Schöpfungserzählung (nach Gen 1,27)', (g, x, y) => buch(g, x, y, 0.7, '#e8d8b0')]
          ]);
          return s;
        },
        ui: Task.match({ pairs: [['Cicero', 'Die Vernunft erhebt den Menschen über die Tiere; das gibt ihm Würde.'], ['John Locke', 'Jeder Mensch hat von Natur aus ein Recht auf Leben, Freiheit und Eigentum.'], ['Kant', 'Behandle jeden Menschen immer zugleich als Zweck, niemals bloß als Mittel.'], ['Bibel', 'Der Mensch ist als Abbild Gottes geschaffen.']],
          ok: 'Das Grundgesetz beginnt mit diesem Gedanken: Die Würde des Menschen ist unantastbar (Art. 1 GG). Sie hängt nicht von Leistung, Herkunft oder Gesundheit ab.' })
      },
      { id: 'r1c5', pts: 2,
        q: 'Filme beeinflussen, wie wir Menschen sehen, oft, ohne dass wir es merken. Was bewirkt es, wenn die Kamera eine Figur von unten filmt?',
        how: 'Stell die Kamera höher oder tiefer.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Filmkamera und eine Figur; je nach Höhe der Kamera wirkt die Figur groß und mächtig oder klein');
          const g = sv('g', {}); s.append(g); const f = figur(g, 260, 150, '#a58bff', 2.4);
          const kam = sv('g', {}); kam.append(sv('rect', { x: -18, y: -10, width: 30, height: 20, rx: 3, fill: '#2a2a3a' }), sv('path', { d: 'M12 -6l14 -6v24l-14 -6Z', fill: '#2a2a3a' })); s.append(kam);
          { const f = v => { kam.setAttribute('transform', `translate(80 ${(90 - v * 60).toFixed(1)})`); const k = 1 - v * 0.25; g.setAttribute('transform', `translate(260 150) scale(${k.toFixed(3)} ${(k * (1 - v * 0.15)).toFixed(3)}) translate(-260 -150)`); return v < -0.3 ? 'von unten' : v > 0.3 ? 'von oben' : 'auf Augenhöhe'; }; slider(ctx, { label: 'Kamera', min: -1, max: 1, step: 0.01, value: 0, fmt: f, on: f }); f(0); }
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Figur wirkt groß, stark oder bedrohlich.', ok: 1 }, { t: 'Die Figur wirkt klein und schwach.', fb: 'Das bewirkt die Sicht von oben.' }, { t: 'Das hat keine Wirkung, es ist nur eine technische Frage.', fb: 'Kameraperspektive, Licht und Musik lenken Gefühle, auch wenn man nicht darauf achtet.' }],
          ok: 'Solche subtilen Mittel zeigen: Auch Bilder vom Menschen sind gemacht. Wer sie durchschaut, kann sich ein eigenes Urteil bilden.' })
      }
    ]
  }
);

/* ================= Ethik 11 · Lernbereich 2: Politische Ethik ================= */
function HERO2(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Ein Schiff auf nächtlichem Meer; am Steuer steht eine Gestalt, die Mannschaft streitet an Deck');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 60, 10, 10, 580, 150, 5);
  const meer = sv('path', { d: 'M0 230Q75 220 150 230T300 230T450 230T600 230V300H0Z', fill: '#1f3f6a' }); s.append(meer);
  const schiff = sv('g', {}); schiff.append(sv('path', { d: 'M180 220H420L390 250H210Z', fill: '#6a4a2a' }), sv('path', { d: 'M300 220V90', stroke: '#6a4a2a', 'stroke-width': 5 }), sv('path', { d: 'M304 96L380 200H304Z', fill: '#efe5d2' })); s.append(schiff);
  figurSeite(schiff, 230, 220, '#ffc52e', 1.5, 'steht'); figurSeite(schiff, 340, 220, '#5aa2ff', 1.4, 'steht', { links: 1 }); figurSeite(schiff, 370, 220, '#ff6f9f', 1.4, 'steht', { links: 1 });
  host.append(el('div', { class: 'sc-cap', text: 'Wer soll das Staatsschiff steuern?' }));
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; schiff.setAttribute('transform', `rotate(${(2 * Math.sin(this.t * 1.3)).toFixed(2)} 300 230)`); } });
}

ALLCOURSE.push(
  {
    block: 1, title: 'Staatsformen und Staatsideal', sub: 'E11 2',
    steps: [
      { id: 'r2a1e', pts: 1, ein: 1,
        q: 'Platon erzählt von einem Schiff: Die Matrosen streiten, wer steuern darf. Keiner hat die Kunst des Steuerns gelernt, und wer zweifelt, wird über Bord geworfen. Wer sollte steuern?',
        how: 'Lass die Matrosen um das Steuer streiten.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Schiff; drei Matrosen zerren am Steuerrad, ein Steuermann steht abseits');
          s.append(sv('path', { d: 'M0 140Q60 130 120 140T240 140T360 140T420 140V160H0Z', fill: '#1f3f6a' }), sv('path', { d: 'M40 132H370L340 150H70Z', fill: '#6a4a2a' }), sv('path', { d: 'M130 98V132', stroke: '#8a6a3a', 'stroke-width': 6 }));
          const rad = sv('g', {}, sv('circle', { r: 15, fill: 'none', stroke: '#c8a060', 'stroke-width': 3 }), sv('path', { d: 'M-20 0H20M0 -20V20M-14 -14L14 14M-14 14L14 -14', stroke: '#c8a060', 'stroke-width': 2.2, 'stroke-linecap': 'round' })); s.append(rad);
          const M = [figurSeite(s, 0, 0, '#ff8a4c', 1.5, 'steht', { bau: 'mann' }), figurSeite(s, 0, 0, '#5fd17a', 1.5, 'steht', { links: 1, bau: 'mann' }), figurSeite(s, 0, 0, '#ff6f9f', 1.5, 'steht', { links: 1, bau: 'mann' })];
          figurSeite(s, 326, 132, '#5aa2ff', 1.5, 'steht', { links: 1, bau: 'mann' });
          const set = (k, w = 0) => { const u = ease(Math.min(1, k)), X = [lerp(76, 101, u), lerp(196, 159, u), lerp(236, 178, u)]; rad.setAttribute('transform', `translate(130 96) rotate(${w.toFixed(1)})`); M.forEach((m, i) => m.setAttribute('transform', `translate(${(X[i] + w * 0.12).toFixed(1)} 132) scale(1.5)`));
            const a = w * Math.PI / 180, p = g => [130 + 15 * Math.cos(g + a), 96 + 15 * Math.sin(g + a)], v = (i, q) => [(q[0] - X[i] - w * 0.12) / 1.5, (q[1] - 132) / 1.5]; if (u < 1) M.forEach((m, i) => greif(m, i ? [-10 - 3 * u, -22 - 8 * u] : [10 + 3 * u, -22 - 8 * u], null, { offen: 1 })); else { greif(M[0], v(0, p(3.7)), v(0, p(2.7))); greif(M[1], v(1, p(-0.5)), v(1, p(0.4))); greif(M[2], v(2, [X[1] + w * 0.12 + 1, 84])); } }; set(0);
          sbtn(ctx, 'Streit ums Steuer', b => { b.disabled = true; play(ctx, 1.2, k => set(k), () => { ctx.cap('Jeder will steuern, keiner kann es. Der Steuermann, der die Sterne kennt, wird ausgelacht.'); if (!REDUCED) play(ctx, 4, k => set(1, 16 * Math.sin(k * 6 * Math.PI)), () => set(1)); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer es versteht. Regieren soll also, wer das Gute erkannt hat.', ok: 1 }, { t: 'Wer am lautesten ruft und die meisten hinter sich bringt.', fb: 'Genau das kritisiert Platon: Lautstärke ersetzt keine Sachkenntnis.' }, { t: 'Jeder abwechselnd, ohne Rücksicht auf Können.', fb: 'Dann käme das Schiff wohl nie ans Ziel, meint Platon.' }],
          ok: 'Nach Platon, Politeia, 6. Buch. Das Schiffsgleichnis ist eine scharfe Kritik an der Demokratie seiner Zeit. Ob man ihm folgt, ist eine der Grundfragen der politischen Ethik.' })
      },
      { id: 'r2a1', pts: 2,
        q: 'Aristoteles ordnet die Staatsverfassungen danach, wie viele herrschen und ob sie zum Wohl aller oder zum eigenen Nutzen herrschen. Ordne zu.',
        how: 'Tippe auf die sechs Felder.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Tabelle mit drei Zeilen für einen, wenige und viele, und zwei Spalten für gute und entartete Formen');
          tx(s, 170, 18, 'zum Wohl aller', 'g sm'); tx(s, 330, 18, 'zum eigenen Nutzen', 'r sm');
          const Z = [['einer', 'Monarchie', 'Tyrannis'], ['wenige', 'Aristokratie', 'Oligarchie'], ['viele', 'Politie', 'Demokratie']];
          const R = [];
          Z.forEach(([w, a, b], i) => { tx(s, 46, 58 + i * 50, w, 'sm'); [a, b].forEach((n, j) => { const r = sv('rect', { x: 100 + j * 160, y: 30 + i * 50, width: 140, height: 42, rx: 8, fill: '#1e2a48', stroke: j ? '#a0505a' : '#4a8a5a', 'stroke-width': 2 }); s.append(r); R.push(r); }); });
          const L = []; Z.forEach(([w, a, b], i) => { [a, b].forEach((n, j) => { const t = tx(s, 170 + j * 160, 56 + i * 50, '', 'sm'); L.push([t, n]); }); });
          R.forEach((r, k) => tapZone(s, +r.getAttribute('x'), +r.getAttribute('y'), 140, 42, () => { L[k][0].textContent = L[k][1]; r.setAttribute('stroke', '#ffc52e'); ctx.cap(L[k][1] + ': ' + ['einer zum Wohl aller', 'einer zum eigenen Nutzen', 'die Besten zum Wohl aller', 'wenige Reiche zum eigenen Nutzen', 'viele zum Wohl aller', 'die Masse der Armen zum eigenen Nutzen'][k] + '.'); }, 'Feld ' + (k + 1)));
          return s;
        },
        ui: Task.match({ pairs: [['Einer herrscht zum Wohl aller.', 'Monarchie'], ['Einer herrscht zum eigenen Nutzen.', 'Tyrannis'], ['Wenige Reiche herrschen zum eigenen Nutzen.', 'Oligarchie'], ['Viele herrschen nach Gesetzen zum Wohl aller.', 'Politie']],
          ok: 'Nach Aristoteles, Politik, 3. Buch. Seine Demokratie ist die Herrschaft der Armen in ihrem Interesse; als beste brauchbare Form sieht er die Politie, eine Mischung mit starker Mitte.' })
      },
      { id: 'r2a2', pts: 2,
        q: 'In Platons idealem Staat gibt es drei Stände. Gerecht ist der Staat, wenn jeder das Seine tut. Was wendet eine pluralistische Demokratie ein?',
        how: 'Tippe auf die drei Stände.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Pyramide aus drei Stufen: oben Philosophen, in der Mitte Wächter, unten Bauern und Handwerker');
          const L = [['M170 60L210 16L250 60Z', '#d9b25a', 'Herrscher', 'Die Philosophen herrschen; ihre Tugend ist die Weisheit.'], ['M130 106L170 60H250L290 106Z', '#8aaad6', 'Wächter', 'Die Wächter schützen den Staat; ihre Tugend ist die Tapferkeit.'], ['M90 152L130 106H290L330 152Z', '#a8703a', 'Erwerbstätige', 'Bauern und Handwerker sorgen für das Nötige; ihre Tugend ist die Besonnenheit.']];
          const P = L.map(([d, f]) => { const p = sv('path', { d, fill: f, stroke: '#0c0640', 'stroke-width': 1.5 }); s.append(p); return p; });
          L.forEach(([d, f, n, t], i) => { tx(s, 210, [55, 90, 136][i], n, 'ink sm').style.fontSize = i ? '' : '10px'; tapZone(s, [168, 128, 88][i], [16, 60, 106][i], [84, 164, 244][i], 46, () => { P.forEach(p => p.setAttribute('stroke', '#0c0640')); P[i].setAttribute('stroke', '#ffc52e'); P[i].setAttribute('stroke-width', 3); ctx.cap(t); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Niemand kennt das Gute allein, deshalb sollen alle mitbestimmen.', ok: 1 }, { t: 'Philosophen sind zu ungeschickt zum Regieren, Krieger können es besser.', fb: 'Der Einwand geht tiefer: Es geht um die Frage, wer überhaupt entscheiden darf.' }, { t: 'Ein Staat braucht keine Wächter.', fb: 'Auch Demokratien haben Polizei und Armee. Sie stehen aber unter der Kontrolle der Bürger.' }],
          ok: 'Platon traut der Einsicht weniger; die Demokratie traut der Kontrolle vieler. Pluralismus heißt: Verschiedene Vorstellungen vom guten Leben dürfen nebeneinander bestehen.' })
      }
    ]
  },
  {
    block: 1, title: 'Warum gehorchen wir dem Staat?', sub: 'E11 2',
    steps: [
      { id: 'r2b1e', pts: 1, ein: 1,
        q: 'Stell dir vor, es gäbe keinen Staat: keine Polizei, keine Gerichte, keine Gesetze. Was wollen Philosophen mit diesem Gedankenexperiment klären?',
        how: 'Schalte den Staat ab.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Insel mit Menschen, einem Rathaus und einem Polizisten, die verschwinden können');
          s.append(sv('path', { d: 'M20 140Q210 90 400 140Z', fill: '#c8a868' }));
          const st = sv('g', {}); st.append(sv('path', { d: 'M180 112V86l30 -20 30 20V112Z', fill: '#dfe3ea' })); figurSeite(st, 260, 118, '#2f4a8a', 1.2, 'steht', { links: 1, bau: 'mann' }); s.append(st);
          [[90, '#ff8a4c'], [130, '#5fd17a'], [300, '#a58bff'], [340, '#ff6f9f']].forEach(([x, c], i) => figurSeite(s, x, 128, c, 1.2, 'steht', { links: i > 1 ? 1 : 0 }));
          sbtn(ctx, 'Ohne Staat', b => { b.disabled = true; play(ctx, 1, k => st.setAttribute('opacity', (1 - k).toFixed(2)), () => ctx.cap('Niemand schützt dich, niemand straft. Was würden die Menschen tun?')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Warum es überhaupt einen Staat geben sollte und wie viel Macht er haben darf.', ok: 1 }, { t: 'Wie die Menschen in der Steinzeit tatsächlich gelebt haben.', fb: 'Es geht nicht um Geschichte, sondern um eine Begründung.' }, { t: 'Wie man eine Insel am besten besiedelt.', fb: 'Die Insel ist nur ein Bild für einen Zustand ohne Staat.' }],
          ok: 'Diesen gedachten Zustand nennen die Philosophen Naturzustand. Aus ihm leiten sie ab, wozu Menschen sich auf einen Staat einigen würden: den Gesellschaftsvertrag.' })
      },
      { id: 'r2b1', pts: 2,
        q: 'Thomas Hobbes (1651) und Jean-Jacques Rousseau (1762) begründen den Staat ganz verschieden. Wer sagt was?',
        how: 'Tippe auf die beiden Denker.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Links ein riesiger Herrscher, der aus vielen kleinen Menschen besteht, rechts eine Versammlung im Kreis');
          kacheln(ctx, s, [
            ['Hobbes', 'Thomas Hobbes, Leviathan (1651): Der Staat ist ein Riese, gebildet aus allen Bürgern.', (g, x, y) => { for (let i = 0; i < 12; i++) g.append(sv('circle', { cx: x - 15 + (i % 4) * 10, cy: y - 10 + Math.floor(i / 4) * 12, r: 4, fill: '#9fc4ff' })); g.append(sv('circle', { cx: x, cy: y - 26, r: 8, fill: '#d9b25a' })); }],
            ['Rousseau', 'Jean-Jacques Rousseau, Vom Gesellschaftsvertrag (1762): Das versammelte Volk bleibt der Souverän.', (g, x, y) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.append(sv('circle', { cx: (x + Math.cos(a) * 26).toFixed(1), cy: (y + Math.sin(a) * 18).toFixed(1), r: 5, fill: '#ffc52e' })); } }]
          ]);
          return s;
        },
        ui: Task.classify({ cats: ['Hobbes', 'Rousseau'],
          items: [{ t: 'Ohne Staat herrscht ein Krieg aller gegen alle.', a: 0 }, { t: 'Aus Angst um ihr Leben übertragen die Menschen alle Macht einem Herrscher.', a: 0 }, { t: 'Sicherheit ist der wichtigste Zweck des Staates.', a: 0 }, { t: 'Von Natur aus ist der Mensch gut; erst Eigentum und Konkurrenz verderben ihn.', a: 1 }, { t: 'Gesetze sollen dem Gemeinwillen folgen, der auf das Wohl aller zielt.', a: 1 }, { t: 'Das Volk gibt seine Souveränität niemals ab.', a: 1 }],
          ok: 'Beide legitimieren staatliche Gewalt durch Zustimmung: Der Staat ist nicht von Gott oder Natur gegeben, sondern durch einen Vertrag freier Menschen begründet.' })
      },
      { id: 'r2b2', pts: 2,
        q: 'Kant entwirft 1795 die Schrift Zum ewigen Frieden: ein Bund freier Staaten soll Kriege verhindern. Bring die Schritte zur Friedenssicherung in die zeitliche Reihenfolge.',
        how: 'Geh die Zeitleiste entlang.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Eine Zeitleiste von 1795 bis 1948 mit vier Marken');
          s.append(sv('path', { d: 'M30 80H390', stroke: '#9aa6c4', 'stroke-width': 3 }));
          const J = [[50, '1795'], [170, '1920'], [290, '1945'], [370, '1948']];
          const P = J.map(([x, j]) => { const c = sv('circle', { cx: x, cy: 80, r: 8, fill: '#5a6a96' }); s.append(c); tx(s, x, 110, j, 'sm'); return c; });
          const T = ['1795: Kant, Zum ewigen Frieden', '1920: Völkerbund nach dem Ersten Weltkrieg', '1945: Vereinte Nationen nach dem Zweiten Weltkrieg', '1948: Allgemeine Erklärung der Menschenrechte'];
          let n = -1; sbtn(ctx, 'Weiter', b => { n++; P[n].setAttribute('fill', '#ffc52e'); ctx.cap(T[n]); if (n === 3) b.disabled = true; });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]] · 2. [[1]] · 3. [[2]] · 4. [[3]]',
          chips: [C('k', 'Kants Friedensschrift'), C('v', 'Völkerbund'), C('u', 'Vereinte Nationen'), C('m', 'Erklärung der Menschenrechte')], want: ['k', 'v', 'u', 'm'],
          ok: 'Kants Bedingungen: eine republikanische Verfassung in jedem Staat, ein Bund freier Staaten und ein Weltbürgerrecht, das Fremden Gastfreundschaft sichert. Vieles davon steckt heute in der UNO.' })
      },
      { id: 'r2b3', pts: 2,
        q: 'Die Allgemeine Erklärung der Menschenrechte von 1948 nennt Rechte, die jedem Menschen zustehen. Welche stehen darin?',
        how: 'Blättere durch die Erklärung.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein aufgeschlagenes Buch mit der Allgemeinen Erklärung der Menschenrechte');
          buch(s, 210, 76, 2.2);
          const t = tx(s, 210, 80, 'Artikel 1', 'ink');
          const A = ['Art. 1: Alle Menschen sind frei und gleich an Würde und Rechten geboren.', 'Art. 3: Recht auf Leben, Freiheit und Sicherheit', 'Art. 5: Niemand darf gefoltert werden.', 'Art. 19: Meinungsfreiheit', 'Art. 26: Recht auf Bildung'];
          let n = 0; sbtn(ctx, 'Blättern', () => { n = (n + 1) % A.length; t.textContent = A[n].split(':')[0]; ctx.cap(A[n]); });
          return s;
        },
        ui: Task.classify({ cats: ['steht darin', 'steht nicht darin'],
          items: [{ t: 'Recht auf Leben, Freiheit und Sicherheit', a: 0 }, { t: 'Verbot der Folter', a: 0 }, { t: 'Recht, in anderen Ländern Asyl zu suchen', a: 0 }, { t: 'Recht auf Bildung', a: 0 }, { t: 'Pflicht, einer Religion anzugehören', a: 1 }, { t: 'Recht auf ein eigenes Auto', a: 1 }],
          ok: 'Die Erklärung ist kein Vertrag, den Gerichte unmittelbar durchsetzen. Sie ist aber Maßstab für viele Verfassungen und spätere Verträge, auch für das Grundgesetz.' })
      }
    ]
  },
  {
    block: 1, title: 'Demokratie und ihre Gefährdung', sub: 'E11 2',
    steps: [
      { id: 'r2c1e', pts: 1, ein: 1,
        q: 'In Platons Dialog Gorgias prahlt der Redner Gorgias: In der Volksversammlung würde man eher ihn zum Arzt wählen als einen wirklichen Arzt. Was ist daran gefährlich?',
        how: 'Lass erst den Arzt, dann den Redner sprechen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Sprecher vor einer Menge: ein Arzt und ein Redner; die Menge wendet sich dem Redner zu');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#3a3446' }));
          figurSeite(s, 80, 140, '#e8eef8', 1.6, 'steht', { bau: 'mann' }); figurSeite(s, 340, 140, '#d9b25a', 1.6, 'steht', { links: 1, bau: 'mann' });
          const M = [170, 200, 230, 260].map((x, i) => figurSeite(s, x, 140, FARB[i], 1.2, 'steht', { links: 1 }));
          const dreh = R => M.forEach((m, i) => m.setAttribute('transform', `translate(${170 + i * 30} 140) scale(${R[i] ? -1.2 : 1.2} 1.2)`));   /* 1: Blick nach rechts zum Redner */
          sbtn(ctx, 'Arzt spricht', () => { dreh([0, 1, 0, 1]); ctx.cap('Der Arzt erklärt sachlich, was die Behandlung bewirkt und was sie kostet. Die Menge hört kaum zu.'); });
          sbtn(ctx, 'Redner spricht', () => { dreh([1, 1, 1, 1]); ctx.cap('Der Redner verspricht Heilung ohne Mühe. Die Menge jubelt.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer gut redet, kann Menschen überzeugen, ohne recht zu haben.', ok: 1 }, { t: 'Ärzte sollten keine Reden halten.', fb: 'Das Problem ist nicht der Arzt, sondern eine Rede, die nur gefallen will.' }, { t: 'Gar nichts: Wer die meisten Menschen überzeugt, hat recht.', fb: 'Die Mehrheit kann sich irren, wenn sie getäuscht wird.' }],
          ok: 'Nach Platon, Gorgias. Platon unterscheidet Belehrung, die Wissen schafft, und Überredung, die nur Glauben schafft. Diese Unterscheidung hilft, populistische Rhetorik zu erkennen.' })
      },
      { id: 'r2c1', pts: 2,
        q: 'Populisten behaupten, sie allein verträten das wahre Volk gegen eine böse Elite. Woran erkennt man populistische Rhetorik?',
        how: 'Tippe auf die Sprechblasen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Rednerpulte mit Sprechblasen');
          const A = blase(s, 20, 50, 'Wir allein sind das Volk!', '#6a2a3a'), B = blase(s, 20, 110, 'Hier ist unsere Rechnung.', '#2f6a3f');
          tap(A, () => ctx.cap('Alleinvertretung: Wer anders denkt, gehört angeblich nicht zum Volk.'), 'Volk'); tap(B, () => ctx.cap('Sachlich: Zahlen werden offengelegt, man kann sie prüfen.'), 'Rechnung');
          return s;
        },
        ui: Task.classify({ cats: ['populistisch', 'sachlich'],
          items: [{ t: 'Wir allein sprechen für das wahre Volk.', a: 0 }, { t: 'Die da oben betrügen euch alle.', a: 0 }, { t: 'Für dieses schwierige Problem gibt es eine einfache Lösung, man muss nur wollen.', a: 0 }, { t: 'Unser Vorschlag kostet 2 Milliarden Euro; hier ist die Rechnung.', a: 1 }, { t: 'In diesem Punkt hat die Gegenseite recht.', a: 1 }, { t: 'Die Studie hat Grenzen; wir brauchen mehr Daten.', a: 1 }],
          ok: 'Populismus gibt es von rechts und von links. Kennzeichen sind die Spaltung in gutes Volk und böse Elite, der Anspruch auf Alleinvertretung und einfache Lösungen für schwierige Fragen.' })
      },
      { id: 'r2c2', pts: 2,
        q: 'In Russland drohen seit 2022 bis zu 15 Jahre Haft, wer angeblich falsche Informationen über die Armee verbreitet. Welche Merkmale kennzeichnen autoritäre Systeme, welche Demokratien?',
        how: 'Schalte zwischen den beiden Staaten um.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Zeitungsstand: mal mit vielen verschiedenen Zeitungen, mal mit nur einer, alle anderen geschwärzt');
          const Z = [0, 1, 2, 3, 4].map(i => { const r = sv('rect', { x: 60 + i * 64, y: 40, width: 50, height: 70, rx: 3, fill: FARB[i] }); s.append(r); return r; });
          sbtn(ctx, 'Demokratie', () => { Z.forEach((z, i) => z.setAttribute('fill', FARB[i])); ctx.cap('Viele Zeitungen, viele Meinungen, auch scharfe Kritik an der Regierung.'); });
          sbtn(ctx, 'autoritär', () => { Z.forEach((z, i) => z.setAttribute('fill', i === 2 ? '#d94a4a' : '#1a1a22')); ctx.cap('Eine Stimme bleibt, die übrigen sind verboten oder eingeschüchtert.'); });
          return s;
        },
        ui: Task.classify({ cats: ['autoritär', 'demokratisch'],
          items: [{ t: 'Oppositionelle sitzen im Gefängnis.', a: 0 }, { t: 'Wahlen finden statt, aber ohne echte Auswahl.', a: 0 }, { t: 'Gerichte urteilen nach den Wünschen der Regierung.', a: 0 }, { t: 'Unabhängige Gerichte können Gesetze aufheben.', a: 1 }, { t: 'Die Presse darf die Regierung scharf kritisieren.', a: 1 }, { t: 'Die Regierung kann abgewählt werden.', a: 1 }],
          ok: 'Autoritäre Systeme unterdrücken individuelle Rechte, kontrollieren Medien und Justiz und heben die Gewaltenteilung auf. Widerstand ist dort gefährlich: von Protesten bis zu Informationen über verbotene Kanäle.' })
      },
      { id: 'r2c3', pts: 2,
        q: 'Ziviler Ungehorsam heißt: ein Gesetz bewusst brechen, um gegen Unrecht zu protestieren. Was gehört nach der klassischen Bestimmung dazu?',
        how: 'Lass Rosa Parks sitzen bleiben.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Bus im Jahr 1955; eine Frau bleibt sitzen, obwohl ein Fahrer sie auffordert, den Platz zu räumen');
          s.append(sv('rect', { x: 30, y: 30, width: 360, height: 110, rx: 14, fill: '#d9b25a' }), sv('rect', { x: 50, y: 46, width: 320, height: 40, fill: '#9fc4ff' }));
          s.append(sv('rect', { x: 150, y: 115.5, width: 44, height: 5, fill: '#6a4a3a' }), sv('rect', { x: 146, y: 88, width: 6, height: 33, fill: '#6a4a3a' }), sv('path', { d: 'M156 120.5V132M190 120.5V132', stroke: '#6a4a3a', 'stroke-width': 3 })); figurSeite(s, 170, 132, '#a03a4a', 1.6, 'bank', { bau: 'frau' }); const f = figurSeite(s, 300, 132, '#4a5a7a', 1.6, 'steht', { links: 1, bau: 'mann' });
          sbtn(ctx, 'Sitzen bleiben', b => { b.disabled = true; ctx.cap('Montgomery, Alabama, 1955: Rosa Parks weigert sich, ihren Platz für einen Weißen zu räumen. Sie wird verhaftet. Ein Busboykott folgt.'); });
          return s;
        },
        ui: Task.classify({ cats: ['gehört dazu', 'gehört nicht dazu'],
          items: [{ t: 'öffentlich handeln, nicht heimlich', a: 0 }, { t: 'gewaltfrei bleiben', a: 0 }, { t: 'sich auf das Gewissen und Grundsätze der Gerechtigkeit berufen', a: 0 }, { t: 'die Strafe in Kauf nehmen', a: 0 }, { t: 'Gegner einschüchtern oder bedrohen', a: 1 }, { t: 'nur zum eigenen Vorteil handeln', a: 1 }],
          ok: 'Davon zu unterscheiden ist das Widerstandsrecht des Grundgesetzes (Art. 20 Abs. 4): Es erlaubt Widerstand gegen jeden, der die demokratische Ordnung beseitigen will, wenn andere Abhilfe nicht möglich ist.' })
      },
      { id: 'r2c4', pts: 2,
        q: 'Auch Demokratien werden heute gefährdet. Ordne die Begriffe zu.',
        how: 'Tippe auf die vier Warnschilder.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier dreieckige Warnschilder');
          kacheln(ctx, s, [['Verdrossen-\nheit', 'Wer nicht mehr wählt, überlässt anderen die Entscheidung.'], ['Lobbyismus', 'Wer viel Geld hat, kann leichter Einfluss nehmen.'], ['Paterna-\nlismus', 'Wer andere bevormundet, nimmt ihnen die Entscheidung ab.'], ['Manipu-\nlation', 'Gefälschte Konten und Algorithmen können Stimmungen erzeugen.']].map(([a, b]) => [a, b, (g, x, y) => g.append(sv('path', { d: `M${x} ${y - 24}L${x + 24} ${y + 18}H${x - 24}Z`, fill: '#ffc52e', stroke: '#0c0640', 'stroke-width': 2 }))]));
          return s;
        },
        ui: Task.match({ pairs: [['Politikverdrossenheit', 'Viele wenden sich enttäuscht ab und gehen nicht mehr wählen.'], ['Lobbyismus', 'Interessengruppen nehmen gezielt Einfluss auf Gesetze, oft ungleich verteilt.'], ['Paternalismus', 'Der Staat entscheidet über die Köpfe der Bürger hinweg, angeblich zu ihrem Besten.'], ['Manipulation in sozialen Medien', 'Gefälschte Konten verbreiten massenhaft dieselbe Botschaft.']],
          ok: 'Dazu kommen Stereotype in Medienbildern, sogenannte Visiotype: immer gleiche Bilder, etwa vom Flüchtling oder vom Politiker, prägen unser Urteil, bevor wir nachdenken.' })
      }
    ]
  }
);

/* ================= Ethik 11 · Lernbereich 3: Medizinethik ================= */
function HERO3(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Ein Krankenzimmer bei Nacht: ein Bett am Fenster, eine Lampe, ein Arzt und eine Angehörige im Gespräch');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: '#141a36' }), sv('rect', { x: 380, y: 40, width: 150, height: 110, fill: '#26335f' }), sv('path', { d: 'M455 40V150M380 95H530', stroke: '#141a36', 'stroke-width': 6 }));
  s.append(sv('rect', { x: 0, y: 250, width: 600, height: 50, fill: '#2a2444' }), sv('rect', { x: 330, y: 200, width: 220, height: 20, rx: 6, fill: '#e8eef8' }), sv('rect', { x: 330, y: 220, width: 10, height: 30, fill: '#9aa6c4' }), sv('rect', { x: 540, y: 220, width: 10, height: 30, fill: '#9aa6c4' }));
  const l = lampe(s, 130, 70, 1.4); l.glow.setAttribute('opacity', 1);
  figurSeite(s, 170, 250, '#e8eef8', 2.2, 'steht', { bau: 'mann' }); figurSeite(s, 250, 250, '#a58bff', 2.1, 'steht', { links: 1, hair: 'zopf' });
  host.append(el('div', { class: 'sc-cap', text: 'Wer entscheidet, wenn es um Leben und Tod geht?' }));
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; l.glow.setAttribute('opacity', (0.75 + 0.25 * Math.sin(this.t * 1.5)).toFixed(2)); } });
}

ALLCOURSE.push(
  {
    block: 2, title: 'Gut argumentieren', sub: 'E11 3',
    steps: [
      { id: 'r3a1e', pts: 1, ein: 1,
        q: 'Jemand sagt: Es ist natürlich, dass Menschen krank werden. Also soll man Krankheiten nicht behandeln. Was ist an diesem Schluss falsch?',
        how: 'Versuch, über die Lücke zu gehen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Felsen mit den Aufschriften „ist“ und „soll“, dazwischen eine Schlucht');
          s.append(sv('path', { d: 'M0 150V70H150L160 150Z', fill: '#6a5a7a' }), sv('path', { d: 'M420 150V70H270L260 150Z', fill: '#6a5a7a' }));
          tx(s, 70, 60, 'ist', 'y'); tx(s, 350, 60, 'soll', 'y');
          const f = figurSeite(s, 120, 70, '#5aa2ff', 1.3, 'geht');
          sbtn(ctx, 'Hinübergehen', b => { b.disabled = true; play(ctx, 1.4, k => f.setAttribute('transform', `translate(${(120 + 80 * Math.min(1, k * 1.4)).toFixed(1)} ${(70 + (k > 0.7 ? 90 * (k - 0.7) / 0.3 : 0)).toFixed(1)}) scale(1.3)`), () => ctx.cap('Absturz: Von einer Tatsache allein führt keine Brücke zu einer Norm.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Aus dem, was ist, folgt noch nicht, was sein soll.', ok: 1 }, { t: 'Krankheit ist gar nicht natürlich.', fb: 'Krankheiten gehören durchaus zur Natur. Der Fehler liegt im Schluss.' }, { t: 'Nichts: Was natürlich ist, ist immer auch gut.', fb: 'Auch Erdbeben sind natürlich. Gut sind sie deshalb nicht.' }],
          ok: 'Diesen Fehler nennt man Sein-Sollen-Fehlschluss. Wer eine Norm begründen will, braucht neben Tatsachen immer auch eine Wertaussage.' })
      },
      { id: 'r3a1', pts: 2,
        q: 'Der praktische Syllogismus verbindet eine Norm mit einer Tatsache zu einem Schluss. Setz die Sätze richtig ein.',
        how: 'Bau den Schluss Stein für Stein.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Steine, die übereinander zu einer Treppe gesetzt werden: Norm, Tatsache, Schluss');
          const N = ['Norm', 'Tatsache', 'Schluss'], R = N.map((n, i) => { const g = sv('g', { opacity: 0.2 }); g.append(sv('rect', { x: 60 + i * 110, y: 100 - i * 30, width: 100, height: 40, rx: 6, fill: FARB[i] })); tx(g, 110 + i * 110, 125 - i * 30, n, 'ink sm'); s.append(g); return g; });
          let n = 0; sbtn(ctx, 'Stein setzen', b => { R[n].setAttribute('opacity', 1); n++; if (n === 3) { b.disabled = true; ctx.cap('Obersatz plus Untersatz ergibt den Schluss.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Obersatz (Norm): [[0]] · Untersatz (Tatsache): [[1]] · Schluss: [[2]]',
          chips: [C('n', 'Man soll menschliches Leben schützen.'), C('t', 'Eine Blutspende kann Leben retten.'), C('s', 'Man soll Blut spenden, wenn man kann.'), C('x', 'Viele Menschen spenden Blut.')], want: ['n', 't', 's'],
          ok: 'Fehlt der Obersatz, ist der Schluss ein Sein-Sollen-Fehlschluss. „Viele spenden Blut“ ist nur eine Tatsache und begründet allein keine Pflicht.' })
      },
      { id: 'r3a2', pts: 2,
        q: 'Das Toulmin-Schema zerlegt ein Argument in Teile. Ordne die Sätze über Organspende zu.',
        how: 'Tippe auf die fünf Bausteine.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Schema aus fünf Kästen: Ein Pfeil führt von den Daten zur Behauptung, die Schlussregel trägt diesen Pfeil, die Stützung sichert die Schlussregel, die Einschränkung hängt an der Behauptung');
          const B = [[14, 8, 'Daten'], [155, 58, 'Schlussregel'], [155, 108, 'Stützung'], [296, 58, 'Einschränkung'], [296, 8, 'Behauptung']];
          const T = ['Daten: die Tatsachen, auf die man sich stützt', 'Schlussregel: warum die Daten die Behauptung tragen', 'Stützung: was die Schlussregel absichert', 'Einschränkung: unter welchen Bedingungen es gilt', 'Behauptung: was man zeigen will'];
          const R = B.map(([x, y, n]) => { const r = sv('rect', { x, y, width: 110, height: 34, rx: 6, fill: '#1e2a48', stroke: '#5a6a96', 'stroke-width': 2 }); s.append(r); tx(s, x + 55, y + 22, n, 'sm'); return r; });
          s.append(sv('path', { d: 'M125 25H292M284 19L293 25L284 31M210 57V28M204 36L210 27L216 36M210 107V94M204 101L210 93L216 101M351 57V44M345 51L351 43L357 51', fill: 'none', stroke: '#9aa6c4', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
          B.forEach(([x, y, n], i) => tapZone(s, x, y, 110, 34, () => { R.forEach(r => r.setAttribute('stroke', '#5a6a96')); R[i].setAttribute('stroke', '#ffc52e'); ctx.cap(T[i]); }, n));
          return s;
        },
        ui: Task.match({ pairs: [['Behauptung', 'Jeder sollte eine Entscheidung zur Organspende treffen.'], ['Daten', 'Viele Kranke warten lange auf ein Spenderorgan.'], ['Schlussregel', 'Wer mit wenig Aufwand Leben retten kann, sollte darüber nachdenken.'], ['Einschränkung', 'Es sei denn, jemand will sich bewusst nicht festlegen.']],
          ok: 'Die Stützung wäre etwa: Das Grundgesetz schützt das Leben (Art. 2 GG). Wer die Teile kennt, findet schnell die Stelle, an der ein Argument schwach ist.' })
      },
      { id: 'r3a3', pts: 2,
        q: 'Das Dammbruchargument warnt: Wer den ersten Schritt erlaubt, kann die weiteren nicht mehr aufhalten. Wann trägt es?',
        how: 'Öffne den Damm einen Spalt.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Damm hält einen See zurück; ein Spalt lässt Wasser durch, das immer mehr wird, bis der Damm bricht');
          const see = sv('path', { d: 'M0 30H200V160H0Z', fill: '#2f5a9a' }), damm = sv('path', { d: 'M200 30L240 30L260 160H200Z', fill: '#8a7a6a' });
          s.append(see, damm, sv('rect', { x: 260, y: 140, width: 160, height: 20, fill: '#3a5a3a' }));
          const w = sv('path', { d: '', fill: '#4a82b8' }); s.append(w);
          const f = v => { const br = v >= 0.7, y = (30 + v * 34).toFixed(0);
            see.setAttribute('d', br ? `M0 ${y}H120Q172 ${y} 202 78V160H0Z` : 'M0 30H200V160H0Z');
            damm.setAttribute('d', br ? 'M200 88L210 96L221 90L234 102L251 98L260 160H200Z' : 'M200 30L240 30L260 160H200Z');
            w.setAttribute('d', br ? 'M200 77Q262 80 290 108Q312 128 420 124V140H257L251 98L234 102L221 90L210 96L200 88Z' : `M240 ${(110 - v * 40).toFixed(0)}Q300 ${(120 - v * 30).toFixed(0)} ${(260 + v * 150).toFixed(0)} 140H260Z`); w.setAttribute('opacity', v ? 1 : 0); return !v ? 'geschlossen' : br ? 'Bruch' : 'ein Spalt'; };
          slider(ctx, { label: 'Damm', min: 0, max: 1, step: 0.05, value: 0, fmt: f, on: f }); f(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nur wenn gezeigt wird, dass der erste Schritt die weiteren wahrscheinlich nach sich zieht.', ok: 1 }, { t: 'Immer: Jeder erste Schritt führt zwangsläufig zum schlimmsten Ende.', fb: 'Das wäre ein Fehlschluss. Grenzen lassen sich oft durch Gesetze und Kontrollen sichern.' }, { t: 'Nie: Es ist immer ein Trugschluss.', fb: 'Manchmal gibt es gute Belege, dass eine Grenze nicht hält. Dann ist die Warnung berechtigt.' }],
          ok: 'Man nennt es auch Argument der schiefen Ebene. Es ist nur so stark wie die Belege dafür, dass eine Grenze tatsächlich nicht gehalten werden kann.' })
      }
    ]
  },
  {
    block: 2, title: 'Person und Prinzipien', sub: 'E11 3',
    steps: [
      { id: 'r3b1e', pts: 1, ein: 1,
        q: 'Ein Mensch im Koma, ein Embryo, ein Hund, ein Roboter, der „Au“ sagt: Wem schulden wir moralische Rücksicht?',
        how: 'Tippe auf die vier Tafeln.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Tafeln: ein liegender Mensch, ein Embryo, ein Hund, ein Roboter');
          kacheln(ctx, s, [
            ['im Koma', 'Er empfindet vielleicht nichts mehr, ist aber ein Mensch mit einer Lebensgeschichte.', (g, x, y) => figurSeite(g, x + 26, y + 14, '#9fc4ff', 1, 'liegt')],
            ['Embryo', 'Er kann noch nichts empfinden, kann aber ein Mensch werden.', (g, x, y) => g.append(sv('circle', { cx: x, cy: y, r: 16, fill: '#f0c49a' }))],
            ['Hund', 'Er kann Schmerz und Freude empfinden, aber nicht über Moral nachdenken.', (g, x, y) => g.append(sv('path', { d: `M${x - 22} ${y + 14}l4 -16h24l8 -10 8 4-4 10v12h-4v-8h-24v8Z`, fill: '#c8945a' }))],
            ['Roboter', 'Er sagt „Au“, aber empfindet er etwas?', (g, x, y) => g.append(sv('rect', { x: x - 14, y: y - 20, width: 28, height: 40, rx: 4, fill: '#9aa6c4' }))]
          ]);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das hängt davon ab, worauf man den moralischen Status gründet.', ok: 1 }, { t: 'Nur gesunden, wachen Menschen, die selbst für sich sprechen können.', fb: 'Dann hätten Menschen im Koma oder Säuglinge keinen Schutz. Das lehnen fast alle ab.' }, { t: 'Allem, was „Au“ sagen und sich beschweren kann.', fb: 'Ein Lautsprecher kann „Au“ sagen. Entscheidend ist, ob etwas empfinden kann.' }],
          ok: 'Moralischer Status heißt: Ein Wesen zählt um seiner selbst willen. Je nach Kriterium sind es alle Menschen, alle empfindungsfähigen Wesen oder nur Personen.' })
      },
      { id: 'r3b1', pts: 2,
        q: 'Wer hat ein Recht auf Leben? Ordne die Positionen ihren Begründungen zu.',
        how: 'Tippe auf die vier Waagschalen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Waagschalen mit den Aufschriften Mensch, Möglichkeit, Selbstbewusstsein und Schmerz');
          kacheln(ctx, s, [['Spezies', 'Jeder Mensch zählt, weil er Mensch ist.'], ['Potenzial', 'Was ein Mensch werden kann, zählt schon jetzt.'], ['Person', 'Es zählt, wer Vernunft und Selbstbewusstsein hat.'], ['Empfinden', 'Es zählt, wer leiden kann.']].map(([a, b], i) => [a, b, (g, x, y) => g.append(sv('path', { d: `M${x - 22} ${y}h44l-8 12h-28Z`, fill: '#d9b25a' }), sv('path', { d: `M${x} ${y}V${y - 22}`, stroke: '#d9b25a', 'stroke-width': 2 }))]));
          return s;
        },
        ui: Task.match({ pairs: [['Speziesargument', 'Jeder Mensch hat Würde, weil er zur menschlichen Gattung gehört.'], ['Potenzialitätsargument', 'Ein Embryo verdient Schutz, weil er sich zur Person entwickeln kann.'], ['Personbegriff nach John Locke', 'Person ist ein denkendes Wesen, das sich über die Zeit hinweg als dasselbe weiß.'], ['Pathozentrismus', 'Moralisch zählt jedes Wesen, das Schmerz empfinden kann.']],
          ok: 'Das Grundgesetz schützt jeden Menschen, ohne nach Fähigkeiten zu fragen (Art. 1 und 2 GG). Wie weit dieser Schutz am Lebensanfang reicht, ist umstritten.' })
      },
      { id: 'r3b2', pts: 2,
        q: 'Die Medizinethiker Tom Beauchamp und James Childress nennen vier Prinzipien, die bei jeder Entscheidung zu beachten sind. Ordne zu.',
        how: 'Tippe auf die vier Säulen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Tempel mit vier Säulen');
          s.append(sv('path', { d: 'M40 40L210 10L380 40Z', fill: '#c8ced9' }), sv('rect', { x: 40, y: 140, width: 340, height: 10, fill: '#b8bfcc' }));
          kacheln(ctx, s, [['Autonomie', 'Den Willen des Patienten achten.'], ['Nicht-\nschaden', 'Vor allem nicht schaden.'], ['Fürsorge', 'Das Wohl des Patienten fördern.'], ['Gerechtig-\nkeit', 'Gerecht verteilen.']].map(([a, b]) => [a, b, (g, x, y) => saeule(g, x, y + 16, 52, '#dfe3ea')]), { x: 44, W: 376, y: 42, h: 96, fill: 'transparent' });
          return s;
        },
        ui: Task.match({ pairs: [['Autonomie', 'Ohne Aufklärung und Einwilligung des Patienten keine Behandlung.'], ['Nichtschaden', 'Risiken und Nebenwirkungen so gering wie möglich halten.'], ['Fürsorge', 'Die Behandlung wählen, die dem Patienten am meisten hilft.'], ['Gerechtigkeit', 'Knappe Mittel wie Spenderorgane nach fairen Regeln verteilen.']],
          ok: 'Die vier Prinzipien (1979) stammen aus den USA, deshalb spricht man vom amerikanischen Modell. Sie geben keine Rangfolge vor; im Einzelfall muss man sie gegeneinander abwägen.' })
      },
      { id: 'r3b3', pts: 2,
        q: 'Ein erwachsener Patient lehnt nach einem Unfall eine Bluttransfusion aus religiösen Gründen ab. Er ist bei klarem Bewusstsein und gut aufgeklärt. Welche Prinzipien geraten in Konflikt, und was gilt?',
        how: 'Leg die beiden Prinzipien auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage mit den Schalen Autonomie und Fürsorge');
          const w = waageO(s, 210, 160, 1.1); w.neige(0);
          tx(s, 130, 40, 'Autonomie', 'y sm'); tx(s, 290, 40, 'Fürsorge', 'b sm');
          sbtn(ctx, 'Fürsorge', () => { w.neige(0.6); ctx.cap('Der Arzt will das Leben retten.'); });
          sbtn(ctx, 'Autonomie', () => { w.neige(-0.6); ctx.cap('Der Patient hat klar und informiert entschieden.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Autonomie gegen Fürsorge; der erklärte Wille eines einwilligungsfähigen Erwachsenen geht vor.', ok: 1 }, { t: 'Fürsorge gegen Gerechtigkeit; der Arzt muss trotzdem transfundieren.', fb: 'Eine Behandlung gegen den erklärten Willen wäre in Deutschland eine Körperverletzung.' }, { t: 'Es gibt keinen Konflikt, weil Religion in der Medizin keine Rolle spielt.', fb: 'Die Glaubensfreiheit schützt auch solche Entscheidungen, wenn sie den Patienten selbst betreffen.' }],
          ok: 'Anders ist es bei Kindern: Lehnen Eltern eine lebensrettende Behandlung für ihr Kind ab, kann ein Familiengericht die Einwilligung ersetzen. Dort zählt das Wohl des Kindes.' })
      }
    ]
  },
  {
    block: 2, title: 'Am Ende des Lebens', sub: 'E11 3',
    steps: [
      { id: 'r3c1e', pts: 1, ein: 1,
        q: 'Ein Mann liegt nach einem schweren Unfall im Koma und kann sich nicht äußern. Wer entscheidet, ob eine Behandlung fortgesetzt wird?',
        how: 'Öffne die Mappe am Bett.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Krankenbett; daneben eine Mappe mit der Aufschrift Patientenverfügung');
          s.append(sv('rect', { x: 60, y: 100, width: 200, height: 16, rx: 6, fill: '#e8eef8' }), sv('rect', { x: 60, y: 116, width: 8, height: 30, fill: '#9aa6c4' }), sv('rect', { x: 252, y: 116, width: 8, height: 30, fill: '#9aa6c4' }));
          figurSeite(s, 200, 99.5, '#9fc4ff', 1.5, 'liegt', { bau: 'mann' });
          const m = sv('rect', { x: 300, y: 80, width: 70, height: 54, rx: 4, fill: '#d9b25a' }); s.append(m);
          const t = tx(s, 335, 112, '', 'ink sm');
          sbtn(ctx, 'Mappe öffnen', b => { b.disabled = true; m.setAttribute('fill', '#efdcae'); t.textContent = 'Verfügung'; ctx.cap('In einer Patientenverfügung hat er vorher festgelegt, welche Behandlungen er in einer solchen Lage will und welche nicht.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er selbst: Es gilt sein erklärter oder sein mutmaßlicher Wille.', ok: 1 }, { t: 'Allein die Ärzte nach ihrem Ermessen, denn sie kennen sich aus.', fb: 'Ärzte stellen fest, was medizinisch sinnvoll ist. Ob behandelt wird, hängt vom Willen des Patienten ab.' }, { t: 'Die Krankenkasse, weil sie die Behandlung bezahlt.', fb: 'Die Kosten entscheiden nicht über das Leben eines Patienten.' }],
          ok: 'Geregelt ist das im Bürgerlichen Gesetzbuch (§ 1827 BGB). Eine Patientenverfügung kann jeder Volljährige schriftlich verfassen und jederzeit widerrufen.' })
      },
      { id: 'r3c1', pts: 2,
        q: 'Man unterscheidet verschiedene Formen der Sterbehilfe. Was ist in Deutschland erlaubt, was verboten (Stand 2026)?',
        how: 'Tippe auf die vier Formen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Tafeln mit den Formen der Sterbehilfe');
          kacheln(ctx, s, [['Behandlung\nbeenden', 'Auf Wunsch des Patienten wird eine Behandlung nicht begonnen oder beendet; man lässt das Sterben zu.'], ['Schmerzen\nlindern', 'Starke Schmerzmittel werden gegeben, auch wenn sie das Leben verkürzen könnten.'], ['Suizid-\nassistenz', 'Jemand unterstützt einen Menschen, der freiverantwortlich aus dem Leben scheiden will; die entscheidende Handlung nimmt dieser selbst vor.'], ['Tötung auf\nVerlangen', 'Ein anderer tötet einen Menschen auf dessen ausdrücklichen Wunsch.']].map(([a, b], i) => [a, b, [(g, x, y) => g.append(sv('rect', { x: x - 10, y: y - 30, width: 20, height: 28, rx: 5, fill: '#9fc4ff' }), sv('path', { d: `M${x} ${y - 2}V${y + 14}`, stroke: '#9fc4ff', 'stroke-width': 2 }), sv('path', { d: `M${x - 9} ${y - 25}l18 18M${x + 9} ${y - 25}l-18 18`, stroke: '#d94a4a', 'stroke-width': 2.5 })), (g, x, y) => g.append(sv('rect', { x: x - 16, y: y - 18, width: 32, height: 14, rx: 7, fill: '#efe5d2' }), sv('path', { d: `M${x} ${y - 18}V${y - 4}`, stroke: '#5aa2ff', 'stroke-width': 2 })), (g, x, y) => g.append(sv('path', { d: `M${x - 26} ${y}q10 -14 24 -8l4 6M${x + 26} ${y}q-10 -14 -24 -8`, stroke: '#f0c49a', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' })), (g, x, y) => g.append(sv('path', { d: `M${x - 14} ${y + 6}q4 -22 22 -20l6 8`, stroke: '#f0c49a', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }))][i]]), { h: 130 });
          return s;
        },
        ui: Task.classify({ cats: ['erlaubt', 'verboten'],
          items: [{ t: 'eine Behandlung auf Wunsch des Patienten beenden', a: 0 }, { t: 'Schmerzen lindern, auch wenn das Leben dadurch verkürzt werden kann', a: 0 }, { t: 'Beihilfe zu einem freiverantwortlichen Suizid', a: 0 }, { t: 'Tötung auf Verlangen', a: 1 }],
          ok: 'Tötung auf Verlangen ist strafbar (§ 216 StGB). Das Verbot geschäftsmäßiger Suizidhilfe hat das Bundesverfassungsgericht 2020 aufgehoben: Es gibt ein Recht auf selbstbestimmtes Sterben. Eine neue gesetzliche Regelung wird seit Jahren beraten.' })
      },
      { id: 'r3c2', pts: 2,
        q: 'Über die Suizidassistenz wird heftig gestritten. Ordne die Argumente zu.',
        how: 'Leg die Argumente auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Waage mit den Schalen dafür und dagegen');
          const w = waageO(s, 210, 160, 1.1); w.neige(0); tx(s, 130, 40, 'dafür', 'g sm'); tx(s, 290, 40, 'dagegen', 'r sm');
          let k = 0; sbtn(ctx, 'Abwägen', () => { k = (k + 1) % 3; w.neige([0, -0.5, 0.5][k]); ctx.cap(['Beide Seiten haben gewichtige Gründe.', 'Selbstbestimmung wiegt schwer.', 'Der Schutz Verletzlicher wiegt schwer.'][k]); });
          return s;
        },
        ui: Task.classify({ cats: ['dafür', 'dagegen'],
          items: [{ t: 'Jeder Mensch darf über sein eigenes Leben selbst bestimmen.', a: 0 }, { t: 'Niemand soll gezwungen werden, unerträgliches Leiden auszuhalten.', a: 0 }, { t: 'Alte und kranke Menschen könnten sich gedrängt fühlen, anderen nicht zur Last zu fallen.', a: 1 }, { t: 'Viele Todeswünsche entstehen in einer Krise und gehen vorüber; Hilfe und Palliativmedizin können sie verändern.', a: 1 }],
          ok: 'Die Kirchen lehnen Suizidassistenz überwiegend ab und setzen auf Hospiz und Palliativmedizin. Der Humanistische Verband tritt für ein Recht auf Hilfe beim Sterben ein. Der Deutsche Ethikrat betont den Vorrang der Suizidprävention und die Frage, wann ein Entschluss wirklich frei ist.' })
      }
    ]
  }
);

/* Hinweise Ethik 11: helfen weiter, ohne die Lösung zu verraten (Grundsatz „Selbst erarbeiten“) */
const HINW = {
  r1a1e: 'Tippe auf beide. Wer kann von Anfang an, was er zum Leben braucht, und wer muss es erst lernen?',
  r1a1: 'Tippe auf die Mängel. Frag dich bei jedem: Was hat der Mensch erfunden, damit ihm das nicht schadet?',
  r1a2: 'Schalte um. Hilft das Verhalten der Gruppe, zusammenzuhalten, oder richtet es sich gegen andere?',
  r1a3: 'Tippe auf Haus, Markt und Versammlung. Was kann nur der Mensch in der Versammlung, was Bienen in ihrem Stock nicht können?',
  r1a4: 'Lies die Lebensdaten beim Antippen. Welche Antwort passt zum Gemeinschaftswesen, welche zum Mängelwesen, welche zum Geist?',
  r1b1e: 'Probier beide Knöpfe. Wenn der Ball x kostet, kostet der Schläger x + 1 €. Zusammen ergibt das 1,10 €.',
  r1b1: 'Bewege den Regler. Geht es von selbst, ohne Anstrengung, oder muss man sich konzentrieren?',
  r1b2: 'Tippe auf die drei Bereiche. Wer drängt, wer verbietet, wer sucht einen Ausweg?',
  r1b3: 'Lass den Fuchs springen. Wann urteilt er über die Trauben: vor oder nach seinem Scheitern?',
  r1b4: 'Trag das Handy hinaus. Verlässt sich die Strategie auf reine Willenskraft, oder ändert sie Plan und Umgebung?',
  r1c1e: 'Nimm die Stützen weg. Was bleibt dem Menschen dann übrig?',
  r1c1: 'Führe den Gefangenen weiter. Wo beginnt er, und wohin geht er am Ende?',
  r1c2: 'Tippe auf beide Tafeln. Beschreibt der Satz, wie man es macht, oder fragt er, warum man es so machen soll?',
  r1c3: 'Wisch weiter. Entscheidest du selbst, wann Schluss ist, oder entscheidet die Gestaltung der App?',
  r1c4: 'Tippe auf die Tafeln. Vernunft, natürliche Rechte, Zweck an sich, Ebenbild: Was passt zu wem?',
  r1c5: 'Stell die Kamera tiefer. Wie groß wirkt die Figur, wenn man zu ihr aufschaut?',
  r2a1e: 'Lass die Matrosen streiten. Wer kennt den Weg?',
  r2a1: 'Tippe auf die Felder. Zähle, wie viele herrschen, und prüfe, wem die Herrschaft nützt.',
  r2a2: 'Tippe auf die Stände. Wer darf in Platons Staat entscheiden, und wer nicht?',
  r2b1e: 'Schalte den Staat ab. Fragt das Gedankenexperiment nach der Vergangenheit oder nach einer Begründung?',
  r2b1: 'Tippe auf beide. Wer sieht den Menschen als Gefahr für den Menschen, wer sieht ihn von Natur aus gut?',
  r2b2: 'Geh die Zeitleiste entlang und achte auf die Jahreszahlen.',
  r2b3: 'Blättere durch die Erklärung. Geht es um etwas, das jeder Mensch zum Leben in Würde braucht?',
  r2c1e: 'Lass beide sprechen. Wem folgt die Menge, und hat er deshalb recht?',
  r2c1: 'Tippe auf die Sprechblasen. Wird die Welt in Gut und Böse geteilt, oder werden Gründe offengelegt?',
  r2c2: 'Schalte um. Kann man die Mächtigen kritisieren und abwählen, oder nicht?',
  r2c3: 'Lass Rosa Parks sitzen bleiben. Handelt sie heimlich oder offen, mit Gewalt oder ohne?',
  r2c4: 'Tippe auf die Schilder. Wer wendet sich ab, wer nimmt Einfluss, wer bevormundet, wer täuscht?',
  r3a1e: 'Geh über die Lücke. Folgt aus einer Tatsache schon, was man tun soll?',
  r3a1: 'Setz die Steine. Welcher Satz sagt, was man soll, welcher, was ist, welcher zieht die Folgerung?',
  r3a2: 'Tippe auf die Bausteine. Was wird behauptet, worauf stützt es sich, und wann gilt es nicht?',
  r3a3: 'Öffne den Damm. Bricht er bei jedem Spalt, oder nur unter bestimmten Bedingungen?',
  r3b1e: 'Tippe auf die Tafeln. Was haben die vier gemeinsam, und was unterscheidet sie?',
  r3b1: 'Tippe auf die Waagschalen. Zählt das Menschsein, die Möglichkeit, das Selbstbewusstsein oder das Empfinden?',
  r3b2: 'Tippe auf die Säulen. Geht es um den Willen, um Schaden, um das Wohl oder um die Verteilung?',
  r3b3: 'Leg beide Prinzipien auf die Waage. Wer hat hier frei und informiert entschieden?',
  r3c1e: 'Öffne die Mappe. Wessen Wille zählt, auch wenn er sich gerade nicht äußern kann?',
  r3c1: 'Tippe auf die Formen. Frag bei jeder: Tötet hier ein anderer den Menschen gezielt? Oder lindert er Leiden, lässt das Sterben zu oder überlässt ihm selbst den letzten Schritt?',
  r3c2: 'Wäge ab. Stärkt das Argument die Selbstbestimmung, oder warnt es vor Druck und vorschnellen Entscheidungen?'
};