'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 2, title: 'Der Markt und die unsichtbare Hand', sub: 'E10 3',
    steps: [
      { id: 'q3a1e', pts: 1, ein: 1,
        q: 'Der Philosoph Diogenes lebte in einer Tonne und besaß fast nichts. Alexander der Große, der mächtigste Mann seiner Zeit, besuchte ihn und bot ihm jeden Wunsch an. Diogenes sagte: „Geh mir ein wenig aus der Sonne.“ Was zeigt die Anekdote?',
        how: 'Lass Alexander zur Seite gehen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Mann sitzt neben einer Tonne in der Sonne; ein König im Purpurmantel steht vor ihm und wirft einen Schatten');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#7ab0e0' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#c8b896' }), sv('circle', { cx: 380, cy: 34, r: 20, fill: '#ffd75e' }));
          s.append(sv('ellipse', { cx: 84, cy: 108, rx: 40, ry: 34, fill: '#a8723c' }), sv('path', { d: 'M64 76V140M84 74V142M104 76V140', stroke: '#6b4422', 'stroke-width': 2 }), sv('path', { d: 'M46 92Q84 98 122 92M46 124Q84 130 122 124', stroke: '#5a4a3a', 'stroke-width': 3, fill: 'none' }), sv('ellipse', { cx: 118, cy: 108, rx: 8, ry: 32, fill: '#3a2a20' }));
          figurSeite(s, 152, 141, '#c8b896', 1.55, 'sitzt', { hairC: '#8a8a8a', antik: { bart: '#9a9a9a', rock: '#b0a080', guertel: '#6a5a44', borte: '#8a7a5a', erw: 1 }, pose: { head: -6 } });
          const schatten = sv('path', { d: 'M248 141L132 141Q128 134 138 128L246 136Z', fill: '#000', opacity: 0.25 }); s.append(schatten);
          const al = figurSeite(s, 0, 0, '#7a2a7a', 1.55, 'steht', { links: 1, bau: 'mann', hairC: '#c99a52', antik: { rock: '#7a2a7a', umhang: '#b03030', krone: '#e0b44a', erw: 1 } });
          const set = k => { al.setAttribute('transform', `translate(${lerp(246, 336, k).toFixed(1)} 141) scale(1.55)`); schatten.setAttribute('opacity', (0.25 * (1 - k)).toFixed(2)); }; set(0);
          sbtn(ctx, 'Zur Seite', b => { b.disabled = true; play(ctx, 1, set, () => ctx.cap('Mehr wollte er nicht.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer wenig braucht, ist frei, auch gegenüber den Mächtigen.', ok: 1 }, { t: 'Diogenes war unhöflich und dumm.', fb: 'Er war berühmt für seine Schlagfertigkeit. Was wollte er zeigen?' }, { t: 'Armut ist für jeden Menschen immer besser als Reichtum.', fb: 'Diogenes wählte die Armut frei. Unfreiwillige Armut ist etwas anderes.' }],
          ok: 'Nach Plutarch und Diogenes Laertios. Alexander soll gesagt haben: Wäre ich nicht Alexander, ich wollte Diogenes sein.' })
      },
      { id: 'q3a1', pts: 2,
        q: 'Adam Smith schrieb 1776: Nicht vom Wohlwollen des Metzgers, Brauers oder Bäckers erwarten wir unser Essen, sondern davon, dass sie auf ihren eigenen Vorteil achten. Was meint er mit der „unsichtbaren Hand“?',
        how: 'Tippe auf die drei Läden.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Drei Läden: Metzger, Brauer, Bäcker; Kunden gehen hin und her, Waren und Münzen tauschen den Platz');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#3a3040' }));
          ['Metzger', 'Brauer', 'Bäcker'].forEach((n, i) => { const x = 30 + i * 130; s.append(sv('rect', { x, y: 70, width: 100, height: 70, fill: ['#8a3a3a', '#8a6a2a', '#a8723c'][i] }), sv('rect', { x: x - 4, y: 60, width: 108, height: 12, fill: '#5a3a22' })); tx(s, x + 50, 88, n, 'sm'); });
          const K = [0, 1, 2].map(i => figurSeite(s, 0, 0, FARB[i + 1], 1.35, 'geht', { links: i === 1 }));
          let t = 0; ctx.add({ tick(dt) { t += REDUCED ? 0 : dt; K.forEach((f, i) => { const x = 60 + ((t * 30 + i * 140) % 330); f.setAttribute('transform', `translate(${x.toFixed(1)} ${150 + i % 2}) scale(1.35)`); }); } });
          const T = ['Der Metzger will verdienen. Also bietet er gutes Fleisch an, sonst gehen die Kunden woanders hin.', 'Der Brauer will verdienen. Also braut er Bier, das den Leuten schmeckt.', 'Der Bäcker will verdienen. Also backt er jeden Morgen frisches Brot.'];
          ['Metzger', 'Brauer', 'Bäcker'].forEach((n, i) => { const x = 30 + i * 130, fe = sv('rect', { x: x + 20, y: 98, width: 60, height: 30, rx: 3, fill: '#ffe9a0', opacity: 0 }); s.append(fe); const r = sv('rect', { x: x - 4, y: 56, width: 108, height: 86, fill: 'transparent' }); s.append(r); tap(r, () => { fe.setAttribute('opacity', 0.85); ctx.cap(T[i]); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sucht jeder auf dem freien Markt seinen Vorteil, nützt das am Ende allen.', ok: 1 }, { t: 'Gott lenkt jeden Kauf mit seiner Hand, damit niemand hungern muss.', fb: 'Smith meint kein Wunder, sondern das Zusammenspiel vieler freier Entscheidungen.' }, { t: 'Eigennutz ist immer gut, auch wenn man andere betrügt.', fb: 'Smith schrieb auch ein Buch über Mitgefühl. Ohne Ehrlichkeit und Recht funktioniert der Markt nicht.' }],
          ok: 'Adam Smith (1776), „Der Wohlstand der Nationen“. Er gilt als Vater des wirtschaftlichen Liberalismus. Smith betonte aber auch: Der Staat muss Recht sichern, Bildung fördern und Monopole verhindern.' })
      },
      { id: 'q3a2', pts: 2,
        q: 'Smith beschreibt eine Stecknadelfabrik: Allein schafft ein Arbeiter kaum 20 Nadeln am Tag. Zehn Arbeiter, die sich die Schritte teilen, schaffen zusammen 48 000. Wie viele Nadeln sind das pro Arbeiter?',
        how: 'Teil die Arbeit auf.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Werkbank mit zehn Arbeitsplätzen; jeder übernimmt einen Schritt: ziehen, strecken, schneiden, spitzen');
          fachMarke(s, 6, 6, 'Mathematik 5 · Teilen');
          const X = [34, 70, 112, 146, 190, 228, 262, 306, 342, 384], N = [];
          X.forEach((x, i) => { if (i % 2) N[i] = figurSeite(s, x, 136, FARB[i % 6], 0.9, 'steht', { links: 1, pose: { sp: [4, 8, 12], head: 10 } }); });
          s.append(sv('rect', { x: 16, y: 110, width: 388, height: 6, fill: '#8a5a2c' }), sv('rect', { x: 20, y: 116, width: 380, height: 18, fill: '#5a3a1e' }), sv('path', { d: 'M26 134V146M394 134V146', stroke: '#5a3a1e', 'stroke-width': 5 }));
          X.forEach((x, i) => { if (!(i % 2)) N[i] = figurSeite(s, x, 146 + (i % 3), FARB[i % 6], 0.92, 'steht', { pose: { sp: [4, 8, 14], head: 12 } }); });
          const zahl = tx(s, 210, 60, '20 Nadeln', 'y');
          const set = v => { zahl.textContent = v ? '48 000 Nadeln' : '20 Nadeln'; N.forEach((f, i) => f.setAttribute('opacity', v || i === 0 ? 1 : 0.2)); ctx.cap(v ? 'Arbeitsteilung: Jeder macht nur einen Handgriff, den aber sehr schnell.' : 'Einer macht alles.'); };
          slider(ctx, { label: 'Arbeitsteilung', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'zehn Arbeiter' : 'einer allein', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'pro Arbeiter', post: 'Nadeln', v: 4800, tol: 0, nopm: true, diag: v => v === 480000 ? 'Hier wurde malgenommen. Teile durch 10.' : v === 480 ? 'Eine Null zu wenig. Teile 48 000 durch 10.' : null,
          ok: `${Z(F('48 000', '10') + ' = 4 800')} Nadeln pro Arbeiter, 240-mal so viele wie allein. Arbeitsteilung, freier Tausch, Privateigentum und Wettbewerb sind die Grundprinzipien des Liberalismus. Die Kehrseite: eintönige Arbeit, über die schon Smith klagte.` })
      }
    ]
  },
  {
    block: 2, title: 'Marx und die Entfremdung', sub: 'E10 3',
    steps: [
      { id: 'q3b1e', pts: 1, ein: 1,
        q: 'Eine Schreinerin baut einen ganzen Tisch selbst. Ein Fabrikarbeiter schraubt den ganzen Tag nur Tischbeine an. Wer kann eher stolz auf sein Werk sein?',
        how: 'Schalte zwischen Werkstatt und Fließband um.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Links ein fertiger Tisch in einer Werkstatt; umgeschaltet ein Fließband mit lauter gleichen Tischbeinen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          const A = sv('g', {}), B = sv('g', { opacity: 0 }); s.append(A, B);
          A.append(sv('rect', { x: 140, y: 70, width: 140, height: 12, fill: '#c8955a' }), sv('path', { d: 'M150 82V140M270 82V140', stroke: '#8a5a2c', 'stroke-width': 8 })); tx(A, 210, 40, 'ein ganzer Tisch, von Anfang bis Ende', 'b sm');
          B.append(sv('rect', { x: 20, y: 120, width: 380, height: 14, fill: '#5b6788' })); for (let i = 0; i < 9; i++) B.append(sv('path', { d: `M${40 + i * 42} 120V86`, stroke: '#8a5a2c', 'stroke-width': 8 })); tx(B, 210, 40, 'Bein, Bein, Bein … acht Stunden lang', 'b sm');
          let m = false; sbtn(ctx, 'Umschalten', () => { m = !m; A.setAttribute('opacity', m ? 0 : 1); B.setAttribute('opacity', m ? 1 : 0); ctx.cap(m ? 'Den fertigen Tisch sieht er nie.' : 'Sie sieht, was sie geschaffen hat.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Schreinerin: Sie sieht am Ende ihr ganzes Werk.', ok: 1 }, { t: 'Beide gleich, Arbeit ist Arbeit.', fb: 'Schalte um: Wer sieht am Ende ein fertiges Werk?' }, { t: 'Der Arbeiter: Er schafft am Tag viel mehr Tischbeine.', fb: 'Mehr Stück heißt nicht mehr Stolz. Was fehlt ihm?' }],
          ok: 'Wer nur noch einen winzigen Teil tut und nicht mitbestimmt, verliert die Beziehung zu seiner Arbeit. Karl Marx nannte das Entfremdung.' })
      },
      { id: 'q3b1', pts: 2,
        q: 'Karl Marx beobachtete die Fabrikarbeit im 19. Jahrhundert. Er sagte: Der Arbeiter wird von seiner Arbeit entfremdet. Ordne die vier Formen der Entfremdung zu.',
        how: 'Lass das Fließband laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Fließband mit gleichen Teilen; Arbeiter stehen getrennt nebeneinander, das fertige Produkt verschwindet in einer Kiste des Fabrikbesitzers');
          s.append(sv('rect', { x: 20, y: 100, width: 300, height: 12, fill: '#5b6788' }), sv('rect', { x: 330, y: 70, width: 70, height: 50, fill: '#3a3a4a' })); tx(s, 365, 100, 'Besitzer', 'sm');
          [64, 150, 222].forEach((x, i) => figurSeite(s, x, 140, '#8f9cc0', 1.3, 'steht', { pose: { sp: [4, 8, 14], head: 12 } }));
          const T = []; for (let i = 0; i < 8; i++) { const t = sv('rect', { y: 90, width: 14, height: 10, fill: '#ffc52e' }); s.append(t); T.push(t); }
          let t = 0; ctx.add({ tick(dt) { t += REDUCED ? 0 : dt; T.forEach((r, i) => r.setAttribute('x', (20 + ((t * 40 + i * 40) % 300)).toFixed(1))); } });
          tap(s, () => ctx.cap('Immer derselbe Handgriff, das Ergebnis gehört einem anderen.'), 'Fließband');
          return s;
        },
        ui: Task.match({ pairs: [['vom Produkt', 'Was er herstellt, gehört ihm nicht.'], ['von der Tätigkeit', 'Die Arbeit ist fremdbestimmt und eintönig, keine Freude.'], ['vom Menschsein', 'Er kann seine schöpferischen Fähigkeiten nicht entfalten.'], ['von den Mitmenschen', 'Arbeiter werden zu Konkurrenten, nicht zu Mitmenschen.']],
          ok: 'Karl Marx (1844). Heute gibt es Arbeitsschutz, Tarifverträge und Mitbestimmung. Trotzdem lässt sich fragen: Wo ist Arbeit heute noch entfremdet, etwa bei Paketboten im Zeittakt oder in Textilfabriken in Asien?' })
      },
      { id: 'q3b2', pts: 2,
        q: 'Marx sprach vom Warenfetisch: Wir sehen an einer Ware nur den Preis und vergessen die Menschen und die Arbeit dahinter. Was steckt in einem T-Shirt für 5 €?',
        how: 'Dreh das Preisschild um.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein T-Shirt mit Preisschild; auf der Rückseite des Schilds erscheinen Baumwollfeld, Nähfabrik und Containerschiff');
          s.append(sv('path', { d: 'M150 40L180 26H240L270 40L292 70L270 80V140H150V80L128 70Z', fill: '#5aa2ff' }));
          const sch = sv('g', {}); sch.append(sv('rect', { x: 250, y: 90, width: 60, height: 36, rx: 4, fill: '#eef2fb' })); const pr = tx(sch, 280, 114, '5 €', 'big'); pr.setAttribute('style', 'fill:#1a2448'); s.append(sch);
          const R = sv('g', { opacity: 0 }); ['Baumwolle', 'Nähen', 'Transport', 'Laden'].forEach((n, i) => { R.append(sv('rect', { x: 20, y: 22 + i * 30, width: 100, height: 24, rx: 5, fill: '#1b1070', stroke: FARB[i], 'stroke-width': 2 })); tx(R, 70, 39 + i * 30, n, 'sm'); }); s.append(R);
          sbtn(ctx, 'Umdrehen', b => { b.disabled = true; R.setAttribute('opacity', 1); pr.textContent = '?'; ctx.cap('Viele Hände in vielen Ländern. Wie viel bleibt bei der Näherin?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Arbeit vieler Menschen, oft unter harten Bedingungen.', ok: 1 }, { t: 'Nur Stoff, Garn und Farbe, sonst nichts.', fb: 'Genau diesen Blick nannte Marx Fetisch: Man sieht das Ding, nicht die Menschen.' }, { t: 'Ein fairer Lohn für alle, die daran gearbeitet haben.', fb: 'Bei 5 € ist das sehr unwahrscheinlich. Allein Material und Transport kosten.' }],
          ok: 'Auch Geld kann zum Fetisch werden: Es scheint selbst Wert zu haben und alles kaufen zu können. Marx meinte, es verdecke die Beziehungen zwischen Menschen.' })
      },
      { id: 'q3b3', pts: 2,
        q: 'Marx kritisierte den Kapitalismus scharf. Staaten, die sich auf ihn beriefen, gingen einen anderen Weg. Was ist richtig?',
        how: 'Tippe auf die beiden Ziele.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Weggabelung: ein Weg zu einer Mauer mit Stacheldraht, ein anderer zu einem Haus mit Waage, Markt und Sozialstaat');
          s.append(sv('path', { d: 'M210 150V100L75 62M210 100L345 62', stroke: '#c8b896', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }));
          s.append(sv('rect', { x: 40, y: 32, width: 70, height: 30, fill: '#5a5a62' }), sv('path', { d: 'M40 30h70', stroke: '#8f9cc0', 'stroke-width': 2, 'stroke-dasharray': '3 3' })); tx(s, 75, 22, 'Planwirtschaft', 'sm');
          s.append(sv('rect', { x: 310, y: 32, width: 70, height: 30, fill: '#3a5a8a' }), sv('path', { d: 'M306 32L345 18L384 32Z', fill: '#5a7ab8' })); tx(s, 330, 12, 'soziale Marktwirtschaft', 'sm');
          const rp = sv('rect', { x: 10, y: 4, width: 130, height: 72, fill: 'transparent' }), rm = sv('rect', { x: 260, y: 0, width: 160, height: 76, fill: 'transparent' }); s.append(rp, rm);
          tap(rp, () => ctx.cap('Planwirtschaft, etwa in der DDR: Der Staat plante alles. Es gab Mangel, und wer gehen wollte, wurde an der Grenze aufgehalten.'), 'Planwirtschaft');
          tap(rm, () => ctx.cap('Soziale Marktwirtschaft in der Bundesrepublik: freier Markt mit sozialem Ausgleich, etwa Rente und Krankenversicherung.'), 'soziale Marktwirtschaft');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Marx sah echte Missstände, aber Staaten wie die DDR wurden zu Diktaturen.', ok: 1 }, { t: 'Marx’ Ideen haben in allen diesen Staaten Wohlstand und Freiheit gebracht.', fb: 'Die Staaten, die sich auf ihn beriefen, unterdrückten Freiheit, etwa mit Mauer und Stasi in der DDR.' }, { t: 'Marx hatte in allem unrecht, den Arbeitern ging es damals gut.', fb: 'Seine Kritik an Ausbeutung half, Arbeiterrechte durchzusetzen. Seine Lösung scheiterte.' }],
          ok: 'Die soziale Marktwirtschaft nimmt Smiths Markt und Marx’ Kritik ernst: Wettbewerb, aber auch Kündigungsschutz, Sozialversicherung und Mindestlohn.' })
      }
    ]
  },
  {
    block: 2, title: 'Der Mensch als Rechner?', sub: 'E10 3',
    steps: [
      { id: 'q3c1e', pts: 1, ein: 1,
        q: 'Dieselbe Schokolade kostet in der einen Packung 1,20 €, in der anderen 0,90 €. Die teurere trägt ein Siegel für fairen Handel. Ein reiner Rechner nimmt immer die billigere. Machen Menschen das immer so?',
        how: 'Dreh die Packungen um.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Schokoladentafeln mit Preisschildern; umgedreht zeigt eine ein Siegel für fairen Handel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          const tafel = (x, p, f) => { const g = sv('g', {}); g.append(sv('rect', { x, y: 40, width: 120, height: 70, rx: 4, fill: '#6b4422', stroke: '#3a2412', 'stroke-width': 2 })); for (let i = 1; i < 4; i++) g.append(sv('path', { d: `M${x + i * 30} 40V110`, stroke: '#3a2412' })); tx(g, x + 60, 136, p, 'y'); const sg = sv('g', { opacity: 0 }); sg.append(sv('circle', { cx: x + 60, cy: 75, r: 22, fill: '#5fd17a' })); tx(sg, x + 60, 80, 'fair', 'sm').style.fill = '#0c0640'; if (f) g.append(sg); s.append(g); return sg; };
          const sg = tafel(70, '1,20 €', true); tafel(230, '0,90 €', false);
          sbtn(ctx, 'Umdrehen', () => { sg.setAttribute('opacity', 1); ctx.cap('Billig ist nicht alles, was zählt.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, oft zählen auch Gewohnheit, Gefühl oder Fairness.', ok: 1 }, { t: 'Ja, Menschen rechnen beim Einkaufen immer nur den Preis aus.', fb: 'Viele greifen bewusst zur fairen Tafel, obwohl sie mehr kostet.' }, { t: 'Menschen kaufen gar keine Schokolade.', fb: 'Doch, sehr viel sogar. Die Frage ist, welche.' }],
          ok: 'Das Bild vom Menschen als reinem Nutzenrechner heißt in der Wirtschaft „homo oeconomicus“. Wie weit es trägt, prüft diese Station.' })
      },
      { id: 'q3c1', pts: 2,
        q: 'Viele Wirtschaftsmodelle gehen vom „homo oeconomicus“ aus. Was trifft auf dieses Menschenbild zu?',
        how: 'Rechne wie eine Maschine.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Mensch steht neben einem großen Taschenrechner, der seinen Vorteil ausrechnet');
          figurSeite(s, 150, 140, '#8f9cc0', 1.5, 'steht');
          s.append(sv('rect', { x: 236, y: 30, width: 90, height: 100, rx: 8, fill: '#2a3050', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('rect', { x: 246, y: 40, width: 70, height: 22, fill: '#9fd17a' }));
          for (let i = 0; i < 9; i++) s.append(sv('rect', { x: 248 + (i % 3) * 24, y: 70 + Math.floor(i / 3) * 18, width: 18, height: 13, rx: 2, fill: '#5b6788' }));
          const z = tx(s, 281, 57, '0', ''); z.setAttribute('style', 'fill:#1a2448');
          sbtn(ctx, 'Rechnen', b => { b.disabled = true; z.textContent = '+12 €'; ctx.cap('Nur der eigene Nutzen zählt. Ist der Mensch so?'); });
          return s;
        },
        ui: Task.classify({ cats: ['passt zum homo oeconomicus', 'passt nicht'],
          items: [{ t: 'handelt rational und rechnet alles durch', a: 0 }, { t: 'will den eigenen Nutzen möglichst groß machen', a: 0 }, { t: 'kennt alle Preise und Folgen', a: 0 }, { t: 'spendet anonym an Fremde', a: 1 }, { t: 'bestraft Unfairness, auch wenn es ihn etwas kostet', a: 1 }, { t: 'kauft aus Gewohnheit immer dieselbe Marke', a: 1 }],
          ok: 'Das Modell ist nützlich, um Märkte zu berechnen. Als Bild vom ganzen Menschen ist es zu eng: Menschen fühlen, vertrauen, schenken und achten auf Fairness.' })
      },
      { id: 'q3c2', pts: 2,
        q: 'Ultimatumspiel: Anna bekommt 10 € und muss Ben einen Teil anbieten. Nimmt Ben an, bekommen beide ihren Teil. Lehnt er ab, bekommen beide nichts. Ein homo oeconomicus würde jedes Angebot über 0 € annehmen. Was zeigen Versuche mit echten Menschen?',
        how: 'Mach ein Angebot.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Personen an einem Tisch; zehn Münzen werden zwischen ihnen aufgeteilt');
          s.append(sv('rect', { x: 120, y: 106, width: 180, height: 8, fill: '#6b4422' }), sv('path', { d: 'M132 114V150M288 114V150', stroke: '#6b4422', 'stroke-width': 4 }));
          s.append(sv('path', { d: 'M70 137H104M74 137V150M100 137V150M316 137H350M320 137V150M346 137V150', stroke: '#3a3a4a', 'stroke-width': 4 }));
          figurSeite(s, 92, 150, '#ff8a4c', 1.45, 'bank', { hair: 'zopf' }); figurSeite(s, 328, 150, '#5aa2ff', 1.45, 'bank', { links: 1 });
          const M = []; for (let i = 0; i < 10; i++) M.push(muenze(s, 0, 0, 7));
          const ant = tx(s, 210, 40, '', 'y');
          const set = v => { M.forEach((m, i) => m.setAttribute('transform', `translate(${(i < 10 - v ? 136 + (i % 5) * 14 : 230 + ((i - (10 - v)) % 5) * 14)} ${100 - Math.floor((i < 10 - v ? i : i - (10 - v)) / 5) * 14})`)); ant.textContent = v <= 2 ? 'Ben: „Abgelehnt!“' : 'Ben: „Angenommen.“'; ctx.cap(v <= 2 ? 'Beide gehen leer aus. Ben verzichtet lieber, als Unfairness zu belohnen.' : v === 5 ? 'Halbe-halbe: das häufigste Angebot.' : ''); };
          slider(ctx, { label: 'Annas Angebot', min: 1, max: 5, step: 1, value: 1, fmt: v => v + ' € für Ben', on: m => { set(m); } });
          set(1);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Viele lehnen sehr kleine Angebote ab, weil sie unfair sind.', ok: 1 }, { t: 'Alle nehmen jedes Angebot an, weil 1 € besser ist als nichts.', fb: 'So rechnet der homo oeconomicus. Echte Menschen tun es oft nicht.' }, { t: 'Die meisten behalten alles für sich und bieten nichts an.', fb: 'Das ist gar nicht erlaubt: Anna muss etwas anbieten, und Ben kann ablehnen.' }],
          ok: 'Das Spiel wurde 1982 in Köln von Werner Güth und Kollegen erstmals untersucht und seitdem weltweit wiederholt. Fairness ist offenbar ein Teil unserer Natur.' })
      },
      { id: 'q3c3', pts: 2,
        q: 'Fairer Handel will Kleinbauern und Arbeitern einen gerechteren Anteil sichern. Was gehört dazu, was nicht?',
        how: 'Folge der Kaffeebohne.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Bauer legt eine Kaffeebohne auf ein Schiff; das Schiff fährt zu einer Käuferin, die sie in ihre Tasse gibt');
          s.append(sv('rect', { x: 0, y: 118, width: 420, height: 32, fill: '#2a5a8a' }), sv('path', { d: 'M0 118H78L70 150H0ZM420 118H336L344 150H420Z', fill: '#3f6a3a' }));
          const schiff = sv('g', {}, sv('path', { d: 'M-36 108H36L27 124H-28Z', fill: '#5a6a8a' }), sv('rect', { x: -12, y: 90, width: 24, height: 18, fill: '#a8723c' }), sv('path', { d: 'M24 108V86H31V108Z', fill: '#c8d2e8' })); s.append(schiff);
          const bauer = figurSeite(s, 56, 122, '#5fd17a', 1.5, 'steht', { skin: '#8d5a3b', hairC: '#1a1410' }), kauf = figurSeite(s, 362, 122, '#ff6f9f', 1.5, 'steht', { links: 1, hair: 'zopf' });
          gegen(kauf, sv('path', { d: 'M-15 -27H-5V-20.5Q-5 -18 -10 -18T-15 -20.5ZM-5 -25.5Q-1.6 -25 -2 -23T-5.2 -21.4', fill: '#eef2fb', stroke: '#eef2fb', 'stroke-width': .8 }));
          const b = sv('ellipse', { rx: 4.5, ry: 6, fill: '#8a5a34', stroke: '#e8c89a', 'stroke-width': 1 }); s.append(b); const hier = (f, x, m, q) => [(q[0] - x) / 1.5, (q[1] - 122) / 1.5];
          const set = k => { const st = ease(Math.max(0, Math.min(1, (k - 0.25) / 0.45))), sx = lerp(94, 324, st); schiff.setAttribute('transform', `translate(${sx.toFixed(1)} 0)`);
            const a = ease(Math.min(1, k / 0.2)), c = ease(Math.max(0, Math.min(1, (k - 0.72) / 0.1))), e = ease(Math.max(0, Math.min(1, (k - 0.84) / 0.16)));
            let q = k < 0.22 ? [lerp(74, 82, a), lerp(76, 83, a)] : k < 0.83 ? [sx - (k < 0.25 ? 12 : 12 - 24 * st), 84] : [lerp(336, 347, e), 84 - 8 * Math.sin(Math.PI * e) - 4 * e]; if (k < 0.83 && k >= 0.22) q = [sx - 12 + 24 * st, 84];
            b.setAttribute('cx', q[0].toFixed(1)); b.setAttribute('cy', q[1].toFixed(1)); b.setAttribute('opacity', k >= 1 ? 0 : 1);
            greif(bauer, hier(bauer, 56, 1, k < 0.22 ? q : [lerp(82, 70, Math.min(1, (k - 0.22) / 0.1)), lerp(83, 88, Math.min(1, (k - 0.22) / 0.1))])); greif(kauf, hier(kauf, 362, -1, k < 0.72 ? [348, 78] : k < 0.83 ? [lerp(348, 336, c), lerp(78, 84, c)] : q), [-4.5, -22]); }; set(0);
          sbtn(ctx, 'Losschicken', bt => { bt.disabled = true; play(ctx, 4.5, set, () => ctx.cap('Beim Bauern bleibt oft nur ein kleiner Teil des Preises.')); });
          return s;
        },
        ui: Task.classify({ cats: ['gehört zum fairen Handel', 'gehört nicht dazu'],
          items: [{ t: 'ein Mindestpreis, der die Kosten deckt', a: 0 }, { t: 'eine Prämie für Schulen oder Brunnen im Dorf', a: 0 }, { t: 'Verbot von Kinderarbeit', a: 0 }, { t: 'möglichst billig einkaufen, egal wie', a: 1 }, { t: 'Gewinne nur für Zwischenhändler', a: 1 }, { t: 'Pestizide ohne Schutzkleidung spritzen lassen', a: 1 }],
          ok: 'Fairer Handel macht Produkte etwas teurer. Wirtschaftsethik fragt: Wer trägt die Kosten, und was ist gerecht? Auch Unternehmen tragen Verantwortung für ihre Lieferketten. Wie weit sie gesetzlich reichen soll, ist in Deutschland und der EU umstritten.' })
      },
      { id: 'q3c4', pts: 2,
        q: 'Was ist ein gerechter Anteil? Drei Kinder teilen eine Pizza: Mia hat sie bezahlt, Tom hat großen Hunger, Ali hat den Tisch gedeckt. Ordne die Gerechtigkeitsprinzipien zu.',
        how: 'Teil die Pizza.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine runde Pizza auf einem Tisch; drei Kinder sitzen rundherum, die Stücke lassen sich verschieden aufteilen');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2a2a3a' })); figur(s, 268, 150, '#5fd17a', 1.45, { kind: 1 });
          s.append(sv('rect', { x: 130, y: 100, width: 160, height: 8, fill: '#6b4422' }), sv('path', { d: 'M150 108V150M270 108V150', stroke: '#6b4422', 'stroke-width': 4 }));
          s.append(sv('path', { d: 'M80 137H114M84 137V150M110 137V150M306 137H340M310 137V150M336 137V150', stroke: '#3a3a4a', 'stroke-width': 4 }));
          figurSeite(s, 102, 150, '#ff6f9f', 1.45, 'bank', { kind: 1, hair: 'zopf' }); figurSeite(s, 318, 150, '#5aa2ff', 1.45, 'bank', { links: 1, kind: 1 }); 
          const P = sv('g', {}); s.append(P); const T = tx(s, 210, 30, '', 'sm');
          const A = [[1 / 3, 1 / 3, 1 / 3, 'gleich: jeder ein Drittel'], [0.5, 0.25, 0.25, 'nach Leistung: Mia hat bezahlt'], [0.25, 0.5, 0.25, 'nach Bedarf: Tom hat Hunger']];
          const set = i => { P.textContent = ''; let a0 = -Math.PI / 2; A[i].slice(0, 3).forEach((f, j) => { const a1 = a0 + f * 2 * Math.PI, x0 = 210 + 34 * Math.cos(a0), y0 = 76 + 18 * Math.sin(a0), x1 = 210 + 34 * Math.cos(a1), y1 = 76 + 18 * Math.sin(a1); P.append(sv('path', { d: `M210 76L${x0.toFixed(1)} ${y0.toFixed(1)}A34 18 0 ${f > 0.5 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z`, fill: ['#ff6f9f', '#5aa2ff', '#5fd17a'][j], stroke: '#e0b44a', 'stroke-width': 2 })); a0 = a1; }); T.textContent = A[i][3]; };
          slider(ctx, { label: 'Verteilung', min: 0, max: 2, step: 1, value: 0, fmt: v => ['gleich', 'Leistung', 'Bedarf'][v], on: set }); set(0);
          return s;
        },
        ui: Task.match({ pairs: [['Gleichheit', 'Alle bekommen gleich viel.'], ['Leistungsgerechtigkeit', 'Wer mehr beiträgt, bekommt mehr.'], ['Bedarfsgerechtigkeit', 'Wer mehr braucht, bekommt mehr.'], ['Chancengerechtigkeit', 'Alle haben die gleichen Möglichkeiten, etwas zu erreichen.']],
          ok: 'Jedes Prinzip hat gute Gründe, keines passt immer. Die soziale Marktwirtschaft mischt sie: Lohn nach Leistung, Hilfe nach Bedarf, freie Schulen für gleiche Chancen. Der Philosoph John Rawls fragte: Welche Ordnung würdest du wählen, wenn du nicht wüsstest, ob du arm oder reich geboren wirst?' })
      }
    ]
  }
);