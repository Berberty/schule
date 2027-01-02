'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 1, title: 'Medien im Alltag', sub: 'E6 2',
    steps: [
      { id: 'm2a1e', pts: 1, ein: 1,
        q: 'Lea verbringt jeden Tag 3 Stunden vor Bildschirmen. Wie viele Stunden sind das in einer Woche?',
        how: 'Stell Leas Bildschirmzeit auf der Tagesuhr ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Tagesuhr mit 24 Stunden; ein farbiges Stück zeigt die Bildschirmzeit');
          fachMarke(s, 6, 6, 'Mathematik 6 · Brüche');
          const cx = 150, cy = 108, r = 74;
          s.append(sv('circle', { cx, cy, r, fill: '#1b1070', stroke: '#5b6788', 'stroke-width': 3 }));
          for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI - Math.PI / 2; s.append(sv('path', { d: `M${(cx + (r - 8) * Math.cos(a)).toFixed(1)} ${(cy + (r - 8) * Math.sin(a)).toFixed(1)}L${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`, stroke: '#8f9cc0', 'stroke-width': i % 6 ? 1 : 3 })); }
          const st = sv('path', { fill: '#5aa2ff', opacity: 0.85 }); s.append(st);
          const anz = tx(s, 320, 96, '', 'big b'), unt = tx(s, 320, 124, '', 'dim sm');
          const set = v => { const a = v / 24 * 2 * Math.PI, x = cx + r * Math.sin(a), y = cy - r * Math.cos(a); st.setAttribute('d', v ? `M${cx} ${cy}V${cy - r}A${r} ${r} 0 ${v > 12 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z` : ''); anz.textContent = v + ' h'; unt.textContent = 'von 24 Stunden'; ctx.cap(v === 3 ? 'Drei Stunden: ein Achtel des ganzen Tages.' : ''); };
          slider(ctx, { label: 'Bildschirmzeit', min: 0, max: 12, step: 1, value: 0, fmt: v => v + ' h', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'Woche', post: 'h', v: 21, tol: 0, nopm: true, diag: v => v === 10 ? 'Hier wurde addiert. Jeden der 7 Tage kommen 3 Stunden dazu.' : v === 24 ? 'Das wären 8 Tage. Die Woche hat 7.' : null,
          ok: `${Z('3 h · 7 = 21 h')}. Am Tag sind es ${Z(F('3', '24') + ' = ' + F('1', '8'))}. Fast einen ganzen Tag pro Woche.` })
      },
      { id: 'm2a1', pts: 2,
        q: 'Medien bieten Chancen und bergen Risiken. Ordne zu.',
        how: 'Tippe auf die Fenster.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Bildschirm mit vier Fenstern: Lernvideo, Videoanruf, Werbung, endloser Bildlauf');
          bildschirm(s, 70, 24, 280, 130);
          const W = [[80, 34, '#5fd17a', 'Lernvideo', 'Etwas erklärt bekommen, so oft man will.'], [216, 34, '#5aa2ff', 'Videoanruf', 'Mit der Oma in einer anderen Stadt sprechen.'], [80, 96, '#ff6f9f', 'Werbung', 'Werbung, die wie ein Tipp von Freunden aussieht.'], [216, 96, '#ff8a4c', 'Endlos-Scrollen', 'Kein Ende in Sicht: Die Zeit verschwindet.']];
          W.forEach(([x, y, c, n, t]) => { const g = sv('g', {}); g.append(sv('rect', { x, y, width: 124, height: 50, rx: 6, fill: c, opacity: 0.85 })); tx(g, x + 62, y + 30, n, 'sm fs-d'); s.append(g); tap(g, () => ctx.cap(t), n); });
          return s;
        },
        ui: Task.classify({ cats: ['Chance', 'Risiko'],
          items: [{ t: 'Wissen schnell nachschlagen', a: 0 }, { t: 'mit Familie in der Ferne sprechen', a: 0 }, { t: 'Gemeinsam an einem Projekt arbeiten', a: 0 }, { t: 'Spiele, die einen nicht mehr loslassen', a: 1 }, { t: 'Fremde, die sich als Kinder ausgeben', a: 1 }, { t: 'Zu wenig Schlaf wegen des Handys', a: 1 }],
          ok: 'Dasselbe Gerät kann beides. Es kommt darauf an, wie man es nutzt.' })
      },
      { id: 'm2a2', pts: 2,
        q: 'Was hilft, damit das Handy nicht den ganzen Tag bestimmt?',
        how: 'Bring das Handy über Nacht in sein Haus.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Bett und ein kleines Häuschen im Flur; ein Handy leuchtet neben dem Bett');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#0c0640' }), sv('rect', { x: 0, y: 150, width: 420, height: 30, fill: '#2a2030' }));
          s.append(sv('rect', { x: 30, y: 110, width: 150, height: 40, rx: 6, fill: '#5a4a8a' }), sv('rect', { x: 30, y: 96, width: 40, height: 20, rx: 6, fill: '#eef2fb' }));
          s.append(sv('rect', { x: 320, y: 100, width: 60, height: 50, fill: '#8a5a2c' }), sv('path', { d: 'M312 100L350 72L388 100Z', fill: '#6a3a1a' })); tx(s, 350, 170, 'Handyhaus im Flur', 'dim sm');
          const h = sv('g', {}), glow = sv('circle', { r: 30, fill: glowDef(s, '#9fc4ff', gid('h')) }); h.append(glow, sv('rect', { x: -9, y: -15, width: 18, height: 30, rx: 3, fill: '#1b2440', stroke: '#9fc4ff', 'stroke-width': 2 })); s.append(h);
          const zz = tx(s, 110, 80, '', 'b big');
          const set = k => { h.setAttribute('transform', `translate(${lerp(200, 350, k).toFixed(1)} ${lerp(128, 125, k).toFixed(1)})`); glow.setAttribute('opacity', (1 - k).toFixed(2)); zz.textContent = k >= 1 ? 'z z z' : ''; };
          set(0);
          sbtn(ctx, 'Ins Handyhaus', b => { b.disabled = true; play(ctx, 1, set, () => ctx.cap('Ohne Leuchten und Summen schläft es sich besser.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Feste bildschirmfreie Zeiten, etwa beim Essen und in der Nacht.', ok: 1 }, { t: 'Das Handy nur noch auf lautlos stellen und neben das Kissen legen.', fb: 'Auch lautlos leuchtet es und lockt. Besser: aus dem Zimmer.' }, { t: 'Einfach nie mehr ein Handy benutzen.', fb: 'Das ist selten nötig. Es geht um das richtige Maß.' }],
          ok: 'Regeln, die man selbst aufstellt, sind leichter zu halten als Regeln von außen.' })
      }
    ]
  },
  {
    block: 1, title: 'Sucht und Selbstkontrolle', sub: 'E6 2',
    steps: [
      { id: 'm2b1e', pts: 1, ein: 1,
        q: 'Lea hat an einem Nachmittag mitgezählt: In 3 Stunden hat sie 24-mal aufs Handy geschaut. Wie oft war das im Schnitt pro Stunde?',
        how: 'Lass das Handy brummen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Handy, das immer wieder aufleuchtet; daneben eine Strichliste');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 60, y: 20, width: 70, height: 124, rx: 12, fill: '#0c0640', stroke: '#9aa6c4', 'stroke-width': 3 }));
          const scr = sv('rect', { x: 67, y: 32, width: 56, height: 96, rx: 4, fill: '#1c2c5a' }); s.append(scr);
          const ping = tx(s, 95, 84, '', 'y'); tx(s, 280, 30, 'Lea schaut nach:', 'b sm');
          const L = sv('g', {}); s.append(L); let n = 0;
          const strich = () => { const g = Math.floor(n / 5), k = n % 5, x = 200 + (g % 6) * 34, y = 52 + Math.floor(g / 6) * 44;
            L.append(k < 4 ? sv('path', { d: `M${x + k * 6} ${y}v28`, stroke: '#ffd75e', 'stroke-width': 2.4 }) : sv('path', { d: `M${x - 4} ${y + 24}L${x + 24} ${y + 4}`, stroke: '#ffd75e', 'stroke-width': 2.4 })); n++; };
          sbtn(ctx, 'Brummen', () => { if (n >= 24) return; for (let i = 0; i < 4; i++) strich(); scr.setAttribute('fill', '#3a6ad0'); ping.textContent = '!'; ctx.later(() => { scr.setAttribute('fill', '#1c2c5a'); ping.textContent = ''; }, 300); ctx.cap(n >= 24 ? '24-mal in 3 Stunden.' : n + '-mal bisher …'); });
          return s;
        },
        ui: Task.num({ sym: 'pro Stunde', post: '-mal', v: 8, tol: 0, nopm: true, diag: v => v === 72 ? 'Hier wurde malgenommen. Verteile die 24 auf 3 Stunden.' : v === 21 ? 'Hier wurde abgezogen. Verteile die 24 auf 3 Stunden.' : null, ok: `${Z(F('24', '3') + ' = 8')}. Etwa alle siebeneinhalb Minuten. Viele Apps sind genau darauf gebaut.` })
      },
      { id: 'm2b1', pts: 2,
        q: 'Viele Apps sind so gebaut, dass man immer wieder hineinschaut. Welche Zeichen sprechen für zu viel?',
        how: 'Lass die Nachrichten eintrudeln.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Kreislauf: Nachricht kommt, kurze Freude, Warten, wieder nachschauen');
          const P = [[210, 34, 'Ein Signal!'], [330, 100, 'Kurze Freude'], [210, 166, 'Leere'], [90, 100, 'Wieder schauen']];
          s.append(sv('ellipse', { cx: 210, cy: 100, rx: 120, ry: 66, fill: 'none', stroke: '#5058b0', 'stroke-width': 3, 'stroke-dasharray': '6 6' }));
          const K = P.map(([x, y, t]) => { const g = sv('g', {}), c = sv('circle', { cx: x, cy: y, r: 18, fill: '#1b1070', stroke: '#a58bff', 'stroke-width': 2 }); g.append(c); tx(g, x, y + (y > 150 ? -26 : 36), t, 'sm'); s.append(g); return c; });
          const pkt = sv('circle', { r: 7, fill: '#ffc52e' }); s.append(pkt);
          let t = 0, n = 0; const zahl = tx(s, 210, 106, '0×', 'y big');
          let acc = 0; ctx.add({ tick(dt) { if (REDUCED) { acc += dt; if (acc > 1.5) { acc = 0; t += Math.PI / 2; } } else t += dt * 1.2; const a = t - Math.PI / 2; pkt.setAttribute('cx', (210 + 120 * Math.cos(a)).toFixed(1)); pkt.setAttribute('cy', (100 + 66 * Math.sin(a)).toFixed(1)); const i = Math.floor(((t % (2 * Math.PI)) + 0.4) / (Math.PI / 2)) % 4; K.forEach((c, j) => c.setAttribute('fill', j === i ? '#5a3a8a' : '#1b1070')); const m = Math.floor(t / (2 * Math.PI)); if (m !== n) { n = m; zahl.textContent = n + '×'; } } });
          return s;
        },
        ui: Task.classify({ cats: ['Warnzeichen', 'unbedenklich'],
          items: [{ t: 'Man wird gereizt, wenn man nicht spielen darf.', a: 0 }, { t: 'Man schläft schlecht, weil man nachts nachschaut.', a: 0 }, { t: 'Treffen mit Freunden werden abgesagt.', a: 0 }, { t: 'Man schaut am Wochenende einen Film.', a: 1 }, { t: 'Man schreibt einer Freundin eine Nachricht.', a: 1 }, { t: 'Man hört Musik beim Aufräumen.', a: 1 }],
          ok: 'Wer mehrere Warnzeichen bei sich bemerkt, sollte mit jemandem darüber reden, dem er vertraut.' })
      },
      { id: 'm2b2', pts: 2,
        q: 'Odysseus muss an der Insel der Sirenen vorbei. Ihr Gesang lockt jedes Schiff auf die Klippen. Was macht er?',
        how: 'Fahre vorbei: einmal ungebunden, einmal am Mast.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Segelschiff fährt an einer Felseninsel vorbei; von der Insel kommen Klangwellen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#1a4a8a' }));
          s.append(sv('path', { d: 'M120 0Q210 64 300 0Z', fill: '#6a6a7a' }), sv('path', { d: 'M170 0l10 30 8 -18 10 24 10 -22 10 26 8 -40Z', fill: '#4a4a5a' }));
          figurSeite(s, 180, 30, '#c8b4ff', 0.85, 'sitzt', { links: 1, hair: 'zopf', antik: { rock: '#c8b4ff' } }); figurSeite(s, 240, 31, '#d8b4ff', 0.85, 'sitzt', { hair: 'zopf', antik: { rock: '#8ac8d8' }, pose: { sp: [-14, -10, -2], wristF: [-12, -4], wristB: [-10, -4], ankleF: 30, ankleB: 26 } });
          const W = [0, 1, 2].map(() => { const c = sv('circle', { cx: 210, cy: 20, r: 0, fill: 'none', stroke: '#ff9fd0', 'stroke-width': 2 }); s.append(c); return c; });
          let t = 0; ctx.add({ tick(dt) { t += dt; W.forEach((c, i) => { const k = REDUCED ? 0.5 : (t * 0.4 + i / 3) % 1; c.setAttribute('r', (20 + 110 * k).toFixed(1)); c.setAttribute('opacity', (0.8 * (1 - k)).toFixed(2)); }); } });
          const schiff = sv('g', {}); schiff.append(sv('path', { d: 'M-34 0H34L24 14H-24Z', fill: '#8a5a2c' }), sv('path', { d: 'M0 0V-44', stroke: '#6b4422', 'stroke-width': 3 }), sv('path', { d: 'M2 -42L28 -10H2Z', fill: '#eef2fb' }));
          const seil = sv('path', { d: 'M-5 -22h10M-5 -16h10', stroke: '#ffc52e', 'stroke-width': 3, opacity: 0 }); schiff.append(seil); figur(schiff, 0, -6, '#ffc52e', 0.55, { antik: { rock: '#c8803a', umhang: '#8a2a2a', bart: '#3a2414' } }); s.append(schiff);
          let gebunden = false; const pos = (x, y) => schiff.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.6)`); pos(-40, 160);
          sbtn(ctx, 'Vorbeifahren', b => { b.disabled = true; play(ctx, 2.4, k => pos(lerp(-40, 380, k), gebunden ? 160 : 160 - 90 * Math.sin(Math.PI * Math.min(k, 0.5))), () => { b.disabled = false; if (!gebunden) pos(210, 72); ctx.cap(gebunden ? 'Er hört den Gesang, aber das Schiff fährt vorbei.' : 'Ohne Vorsorge zieht der Gesang das Schiff auf die Klippen.'); }); });
          sbtn(ctx, 'An den Mast binden', b => { gebunden = true; seil.setAttribute('opacity', 1); b.disabled = true; pos(-40, 160); ctx.cap('Die Gefährten haben Wachs in den Ohren. Odysseus ist festgebunden.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er lässt sich vorher an den Mast binden.', ok: 1 }, { t: 'Er verlässt sich darauf, dass er im richtigen Moment stark genug ist.', fb: 'Genau das tut er nicht: Er weiß, dass der Gesang stärker sein wird.' }, { t: 'Er steuert direkt auf die Insel zu, um die Sirenen zu besiegen.', fb: 'So enden alle anderen Schiffe, an den Klippen.' }],
          ok: 'Odysseus trifft die Entscheidung, bevor die Versuchung kommt. Genau so wirken feste Handyzeiten und das Handyhaus.' })
      },
      { id: 'm2b3', pts: 2,
        q: 'Ben will seine Medienzeit selbst regeln. In welcher Reihenfolge geht er vor?',
        how: 'Schau Ben über die Schulter.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Notizzettel mit einem Wochenplan und einer Tabelle zum Abhaken');
          zettel(s, 120, 16, 180, 140, ['Mein Medienplan', 'Mo – Fr: 1 h', 'Sa, So: 2 h', 'Nach den Hausaufgaben', 'Nachts: Handyhaus']);
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('b', 'eine Woche lang Zeit notieren'), C('z', 'ein Ziel setzen'), C('r', 'feste Zeiten vereinbaren'), C('p', 'prüfen und nachbessern')], want: ['b', 'z', 'r', 'p'],
          ok: 'Erst hinschauen, dann planen, dann prüfen. Wer sich selbst beobachtet, entdeckt oft Überraschendes.' })
      }
    ]
  },
  {
    block: 1, title: 'Echt oder gefälscht?', sub: 'E6 2',
    steps: [
      { id: 'm2c1e', pts: 1, ein: 1,
        q: 'Ein Foto zeigt einen Hai neben einer Schwimmerin im Chiemsee. Was sagt dir das?',
        how: 'Zieh am Regler „Bearbeitung“.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein See mit einer Schwimmerin; durch Bildbearbeitung erscheint eine Haiflosse');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 90, fill: '#9fc4ff' }), sv('path', { d: 'M0 90L60 50L120 80L200 30L280 76L360 44L420 80V90Z', fill: '#7a8aa8' }), sv('rect', { x: 0, y: 90, width: 420, height: 100, fill: '#2f66c4' }));
          s.append(sv('circle', { cx: 150, cy: 130, r: 10, fill: '#f0c8a0' }), sv('path', { d: 'M132 140q18 -6 36 0', stroke: '#eef2fb', 'stroke-width': 3, fill: 'none' }));
          const hai = sv('path', { d: 'M240 140L262 100L290 140Z', fill: '#5b6788', opacity: 0 }); s.append(hai);
          const rahmen = sv('rect', { x: 230, y: 92, width: 70, height: 56, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '5 4', opacity: 0 }); s.append(rahmen);
          const set = v => { hai.setAttribute('opacity', (v / 10).toFixed(2)); rahmen.setAttribute('opacity', v === 10 ? 1 : 0); ctx.cap(v === 10 ? 'Zwei Klicks: Die Flosse wurde aus einem anderen Bild eingefügt.' : v === 0 ? 'Das Originalfoto.' : ''); };
          slider(ctx, { label: 'Bearbeitung', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Original' : v === 10 ? 'fertig' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Erst prüfen: Im Chiemsee gibt es keine Haie.', ok: 1 }, { t: 'Was fotografiert ist, ist auch passiert.', fb: 'Zieh den Regler: Ein Bild lässt sich in Sekunden verändern.' }, { t: 'Sofort an alle weiterschicken, damit sie gewarnt sind.', fb: 'Wer ungeprüft weiterleitet, verbreitet Falsches.' }],
          ok: 'Heute können Programme sogar ganze Bilder und Stimmen erfinden. Darum lohnt sich ein zweiter Blick.' })
      },
      { id: 'm2c1', pts: 2,
        q: 'Die Griechen schenken den Trojanern ein riesiges Holzpferd. Was steckt darin, und was heißt das für eine E-Mail mit „Gratis-Gewinn“?',
        how: 'Zieh das Pferd in die Stadt.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein großes Holzpferd auf Rädern wird durch ein Stadttor gezogen; in der Nacht öffnet sich eine Klappe');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#5a7ab8' }); s.append(sk, sv('rect', { x: 0, y: 160, width: 420, height: 30, fill: '#8a7a5a' }));
          s.append(sv('rect', { x: 270, y: 14, width: 150, height: 146, fill: '#a8987a' }), sv('path', { d: 'M270 14h150', stroke: '#8a7a5a', 'stroke-width': 8, 'stroke-dasharray': '10 8' }), sv('path', { d: 'M290 160V70a35 35 0 0 1 70 0V160Z', fill: '#3a2a20' }));
          const p = sv('g', {}); p.append(sv('rect', { x: -40, y: -50, width: 70, height: 34, rx: 8, fill: '#a8723c' }), sv('path', { d: 'M24 -48L40 -80L56 -78L48 -46Z', fill: '#a8723c' }), sv('path', { d: 'M-34 -16v24M-14 -16v24M6 -16v24M22 -16v24', stroke: '#8a5a2c', 'stroke-width': 7 }), sv('rect', { x: -44, y: 8, width: 78, height: 8, fill: '#6b4422' }), sv('circle', { cx: -34, cy: 18, r: 6, fill: '#3a2a20' }), sv('circle', { cx: 24, cy: 18, r: 6, fill: '#3a2a20' }));
          const klappe = sv('rect', { x: -20, y: -18, width: 24, height: 4, fill: '#3a2a20', opacity: 0 }); p.append(klappe);
          const krieger = sv('g', { opacity: 0 }); [-24, -8, 8].forEach((x, i) => figur(krieger, x + i * 18, 4, '#d94a4a', 0.5, { bau: 'mann', antik: { rock: '#a8323a', helm: 1 } })); p.append(krieger); s.append(p);
          const set = k => p.setAttribute('transform', `translate(${lerp(80, 322, k).toFixed(1)} 146) scale(1.7)`); set(0);
          sbtn(ctx, 'In die Stadt ziehen', b => { b.disabled = true; play(ctx, 1.6, set, () => { sk.setAttribute('fill', '#0c0640'); klappe.setAttribute('opacity', 1); krieger.setAttribute('opacity', 1); ctx.cap('Nachts steigen Krieger heraus und öffnen die Tore.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Im Geschenk steckt der Angriff: Unbekannte Anhänge nicht öffnen.', ok: 1 }, { t: 'Geschenke darf man immer annehmen, sonst ist man unhöflich.', fb: 'Troja hat das Geschenk angenommen und ist untergegangen.' }, { t: 'Ein Gewinn ist ein Gewinn, man muss nur schnell klicken.', fb: 'Gerade die Eile ist ein Trick: Man soll nicht nachdenken.' }],
          ok: 'Schadprogramme, die sich als etwas Harmloses tarnen, heißen deshalb bis heute „Trojaner“.' })
      },
      { id: 'm2c2', pts: 2,
        q: 'Woran erkennst du eine Nachricht, der man eher trauen kann?',
        how: 'Vergleiche die beiden Meldungen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Zwei Meldungen nebeneinander: links ruhig mit Quelle und Datum, rechts in Großbuchstaben mit vielen Ausrufezeichen');
          bildschirm(s, 20, 20, 180, 150, '#1b1070'); bildschirm(s, 220, 20, 180, 150, '#3a1a2a');
          [['Neues Schwimmbad', 'öffnet im Mai'], ['Quelle: Stadt Bergen', 'Stand: 3. Dezember']].forEach(([a, b], i) => { tx(s, 110, 54 + i * 60, a, i ? 'dim sm' : 'b'); tx(s, 110, 74 + i * 60, b, i ? 'dim sm' : 'sm'); });
          [['SKANDAL!!!', 'Das verschweigen sie dir!'], ['Teile das SOFORT', 'bevor es gelöscht wird!']].forEach(([a, b], i) => { tx(s, 310, 54 + i * 60, a, i ? 'r sm' : 'r big'); tx(s, 310, 74 + i * 60, b, 'sm'); });
          return s;
        },
        ui: Task.classify({ cats: ['eher vertrauenswürdig', 'Vorsicht'],
          items: [{ t: 'Es wird eine Quelle genannt.', a: 0 }, { t: 'Andere bekannte Seiten berichten dasselbe.', a: 0 }, { t: 'Es steht ein Datum dabei.', a: 0 }, { t: 'Viele Ausrufezeichen und Großbuchstaben', a: 1 }, { t: '„Teile das sofort!“', a: 1 }, { t: 'Kein Absender erkennbar', a: 1 }],
          ok: 'Ein guter Grundsatz: Erst prüfen, dann teilen.' })
      },
      { id: 'm2c3', pts: 2,
        q: 'Eine Behauptung taucht hundertmal in deinem Netzwerk auf. Ist sie deshalb wahr?',
        how: 'Lass sie sich verbreiten, dann schau nach, wer dahintersteckt.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Behauptung in der Mitte vervielfacht sich zu vielen Kopien; viele davon kommen vom selben Konto');
          const B = []; const r = RND(5);
          for (let i = 0; i < 24; i++) { const g = sv('g', { opacity: 0 }), x = 30 + r() * 360, y = 20 + r() * 140; g.append(sv('rect', { x: x - 26, y: y - 10, width: 52, height: 20, rx: 8, fill: '#5a4a8a' })); s.append(g); B.push([g, i % 6 ? 1 : 0]); }
          const mitte = blase(s, 155, 96, 'Schokolade macht klug!', '#a58bff');
          const zahl = tx(s, 210, 184, '', 'y sm');
          sbtn(ctx, 'Verbreiten', b => { b.disabled = true; B.forEach(([g], i) => ctx.later(() => { g.setAttribute('opacity', 1); zahl.textContent = (i + 1) * 4 + '-mal geteilt'; }, REDUCED ? 0 : i * 80)); });
          sbtn(ctx, 'Wer steckt dahinter?', () => { B.forEach(([g, a]) => { g.setAttribute('opacity', 1); g.firstChild.setAttribute('fill', a ? '#d94a4a' : '#5fd17a'); }); ctx.cap('Rot: Fast alles kommt von wenigen Konten, die automatisch teilen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, Wiederholung macht eine Aussage nicht wahrer.', ok: 1 }, { t: 'Ja, so viele Menschen können sich nicht irren.', fb: 'Schau nach, wer dahintersteckt: Oft sind es nur wenige Konten.' }, { t: 'Ja, wenn sie mehr als hundert Mal geteilt wurde.', fb: 'Eine Zahl beweist nichts über den Inhalt.' }],
          ok: 'Wer eine Meinung oft genug hört, hält sie leicht für die Meinung aller. Genau damit arbeitet Meinungsmache.' })
      }
    ]
  },
  {
    block: 1, title: 'Meine Daten, meine Sicherheit', sub: 'E6 2',
    steps: [
      { id: 'm2d1e', pts: 1, ein: 1,
        q: 'Auf einem Foto im Netz sieht man ein Schulschild, ein Straßenschild und eine Haustür mit Hausnummer. Was kann ein Fremder daraus erfahren?',
        how: 'Tippe mehrmals auf „Lupe“.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Foto mit Schulschild, Straßenschild und Hausnummer; eine Lupe hebt die Schilder hervor');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 20, y: 14, width: 380, height: 132, rx: 6, fill: '#2a4a7a', stroke: '#eef2fb', 'stroke-width': 4 }));
          s.append(sv('path', { d: 'M40 146V70L90 44L140 70V146Z', fill: '#c8955a' }), sv('rect', { x: 78, y: 104, width: 24, height: 42, fill: '#6b4422' }));
          s.append(sv('rect', { x: 230, y: 50, width: 150, height: 96, fill: '#8aa0c8' }));
          const T = [[90, 92, '12'], [305, 70, 'Mittelschule'], [190, 40, 'Lindenweg']];
          s.append(sv('path', { d: 'M190 146V46', stroke: '#9aa6c4', 'stroke-width': 4 }));
          const sch = T.map(([x, y, t]) => { const g = sv('g', { opacity: 0.25 }); g.append(sv('rect', { x: x - 52, y: y - 13, width: 104, height: 18, rx: 3, fill: '#eef2fb' })); const q = tx(g, x, y, t, 'sm'); q.style.fill = '#1a1f30'; s.append(g); return g; });
          let k = 0; const was = ['Hausnummer: wo das Kind wohnt', 'Name der Schule: wo es tagsüber ist', 'Straßenname: in welcher Gegend'];
          sbtn(ctx, 'Lupe', () => { if (k < 3) { sch[k].setAttribute('opacity', 1); ctx.cap(was[k]); k++; } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wo das Kind wohnt und wo es zur Schule geht.', ok: 1 }, { t: 'Nichts, es ist ja nur ein Foto.', fb: 'Tippe auf „Lupe“: Jedes Schild verrät etwas.' }, { t: 'Nur, wie das Wetter an dem Tag war.', fb: 'Das auch. Aber die Schilder verraten viel mehr.' }],
          ok: 'Schon kleine Dinge im Hintergrund verraten, wo man zu finden ist. Darum vor dem Posten genau hinschauen.' })
      },
      { id: 'm2d1', pts: 2,
        q: 'Was gehört nicht ins Netz? Ordne zu.',
        how: 'Tippe auf das Profil.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Profil mit Bild, Namen, Hobby und einem gesperrten Bereich mit Schloss');
          bildschirm(s, 110, 20, 200, 140);
          s.append(sv('rect', { x: 118, y: 34, width: 66, height: 72, rx: 4, fill: '#2a3a6a' })); brustbild(s, 151, 106, '#ffc52e', 0.5, { hair: 'lang', hairC: '#7a3b1e' }, 'M118 34H184V106H118Z'); tx(s, 240, 60, 'Spitzname: Kiki', 'sm'); tx(s, 240, 84, 'Hobby: Klettern', 'sm');
          const schl = sv('g', {}); schl.append(sv('rect', { x: 196, y: 108, width: 90, height: 40, rx: 6, fill: '#3a1a2a', stroke: '#d94a4a' }), sv('rect', { x: 234, y: 118, width: 14, height: 12, rx: 2, fill: '#ffc52e' }), sv('path', { d: 'M236 118v-4a5 5 0 0 1 10 0v4', stroke: '#ffc52e', 'stroke-width': 2, fill: 'none' })); s.append(schl);
          tap(schl, () => ctx.cap('Adresse, Telefonnummer, Passwort: bleiben hinter Schloss und Riegel.'), 'Schloss');
          return s;
        },
        ui: Task.classify({ cats: ['bleibt privat', 'kann man teilen'],
          items: [{ t: 'die eigene Adresse', a: 0 }, { t: 'die Handynummer', a: 0 }, { t: 'das Passwort', a: 0 }, { t: 'der Name der Schule', a: 0 }, { t: 'das Lieblingsbuch', a: 1 }, { t: 'ein selbst gemaltes Bild', a: 1 }],
          ok: 'Was einmal im Netz steht, lässt sich kaum zurückholen. Schon wenige Angaben verraten, wo man zu finden ist.' })
      },
      { id: 'm2d2', pts: 2,
        q: 'Eine 4-stellige PIN besteht aus den Ziffern 0 bis 9. Wie viele verschiedene PINs gibt es?',
        how: 'Dreh das Zahlenschloss.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Zahlenschloss mit vier Rädchen, jedes mit den Ziffern 0 bis 9');
          fachMarke(s, 6, 6, 'Mathematik 5 · Potenzen');
          s.append(sv('rect', { x: 110, y: 50, width: 200, height: 80, rx: 12, fill: '#5b6788', stroke: '#8f9cc0', 'stroke-width': 3 }));
          const Z0 = [0, 1, 2, 3].map(i => { s.append(sv('rect', { x: 126 + i * 44, y: 62, width: 36, height: 56, rx: 6, fill: '#0f1a3a' })); return tx(s, 144 + i * 44, 98, '0', 'big y'); });
          let n = 0; sbtn(ctx, 'Drehen', () => { n = (n * 7 + 1373) % 10000; String(n).padStart(4, '0').split('').forEach((c, i) => Z0[i].textContent = c); ctx.cap('Jedes Rädchen hat 10 Möglichkeiten.'); });
          return s;
        },
        ui: Task.num({ sym: 'PINs', post: '', v: 10000, tol: 0, nopm: true, diag: v => v === 40 ? 'Hier wurde 4 · 10 gerechnet. Jedes Rädchen vervielfacht die Möglichkeiten.' : v === 9999 ? 'Fast: Die 0000 zählt auch mit.' : v === 1000 ? 'Das wären nur 3 Rädchen.' : null,
          ok: `${Z('10 · 10 · 10 · 10 = 10⁴ = 10 000')}. Ein Passwort aus 8 Buchstaben und Ziffern hat viele Billionen Möglichkeiten. Darum: lang, gemischt und geheim.` })
      },
      { id: 'm2d3', pts: 2,
        q: 'Jemand Unbekanntes schreibt dir im Spiel-Chat: „Du bist toll. Schick mir ein Foto und sag es niemandem.“ Was tust du?',
        how: 'Lies den Chat.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Chatfenster, in dem nacheinander Nachrichten eines Unbekannten erscheinen');
          bildschirm(s, 70, 14, 280, 172, '#101a36');
          const N = [['Hi! Du spielst echt gut', 0], ['danke :)', 1], ['Wie alt bist du?', 0], ['Schick mir ein Foto', 0], ['Aber sag es niemandem!', 0]];
          const G = N.map(([t, r], i) => { const g = blase(s, r ? 340 : 80, 40 + i * 32, t, r ? '#2f66c4' : '#5a3a5a', !!r); g.setAttribute('opacity', 0); return g; });
          sbtn(ctx, 'Chat lesen', b => { b.disabled = true; G.forEach((g, i) => ctx.later(() => g.setAttribute('opacity', 1), REDUCED ? 0 : i * 500)); ctx.later(() => ctx.cap('„Sag es niemandem“ ist das deutlichste Warnzeichen.'), REDUCED ? 0 : 2600); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nicht antworten, das Konto melden und es einem Erwachsenen erzählen.', ok: 1 }, { t: 'Ein harmloses Foto schicken, er war bisher ja immer nett zu mir.', fb: 'Freundliche Worte am Anfang gehören oft zum Trick.' }, { t: 'Es geheim halten, wie verlangt, und erst einmal weiterchatten.', fb: 'Wer Geheimhaltung verlangt, will nicht entdeckt werden. Erzähl es weiter.' }],
          ok: 'Wer so etwas meldet, verpetzt niemanden. Er schützt sich und andere.' })
      },
      { id: 'm2d4', pts: 2,
        q: 'In der Klassengruppe wird ein peinliches Bild von Tim herumgeschickt. Was ist richtig?',
        how: 'Unterbrich die Weiterleitung.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Bild wird von Handy zu Handy weitergeschickt; ein Handy hält es an');
          const X = [50, 130, 210, 290, 370];
          const H = X.map((x, i) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 14, y: 22, width: 28, height: 48, rx: 5, fill: '#1b2440', stroke: '#8f9cc0', 'stroke-width': 2 })); s.append(g); figurSeite(s, x - 2 + (i % 2) * 5, 174 - (i % 3), FARB[i], 1.25, 'steht', { pose: { head: 8 } }); return g; });
          const kopie = X.map((x, i) => { const r = sv('rect', { x: x - 10, y: 38, width: 20, height: 16, fill: '#ff6f9f', opacity: i ? 0 : 1 }); H[i].append(r); return r; }); /* das Bild bleibt auf jedem Handy, das es erreicht hat */
          const bild = sv('rect', { x: -10, y: -8, width: 20, height: 16, fill: '#ff6f9f' }); s.append(bild);
          let stopp = false;
          const lauf = () => { play(ctx, 2, k => { const lim = stopp ? 0.5 : 1, kk = Math.min(k, lim), ort = lerp(50, 370, kk); bild.setAttribute('transform', `translate(${ort.toFixed(1)} 46)`); kopie.forEach((r, i) => r.setAttribute('opacity', X[i] < ort + 1 ? 1 : 0)); }, () => ctx.cap(stopp ? 'Hier endet es: Nicht weiterleiten, Hilfe holen.' : 'Jeder hat nur „weitergeleitet“, und am Ende haben es alle.')); };
          sbtn(ctx, 'Weiterleiten lassen', () => lauf());
          sbtn(ctx, 'In der Mitte stoppen', b => { stopp = true; b.disabled = true; H[2].firstChild.setAttribute('stroke', '#5fd17a'); lauf(); });
          bild.setAttribute('transform', 'translate(50 46)');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nicht weiterleiten, Tim beistehen und einer Lehrkraft Bescheid sagen.', ok: 1 }, { t: 'Lachen, aber nicht weiterleiten. Dann ist man ja unbeteiligt.', fb: 'Wer zuschaut und schweigt, lässt Tim allein.' }, { t: 'Weiterleiten, das machen sowieso alle.', fb: 'Jede Weiterleitung macht es für Tim schlimmer.' }],
          ok: 'Cybermobbing endet oft erst, wenn die Zuschauer nicht mehr mitmachen.' })
      }
    ]
  }
);