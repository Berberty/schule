'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 3, title: 'Schatten und Wirklichkeit', sub: 'E10 4',
    steps: [
      { id: 'q4a1e', pts: 1, ein: 1,
        q: 'Platons Höhlengleichnis: Menschen sitzen von Kind an gefesselt in einer Höhle und sehen nur Schatten an der Wand. Sie halten die Schatten für die Wirklichkeit. Einer wird befreit und sieht draußen die Sonne. Was hat das mit Medien zu tun?',
        how: 'Dreh dich um.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine dunkle Höhle: Menschen sitzen vor einer Wand mit Schatten; hinten brennt ein Feuer, rechts führt ein Gang zum Tageslicht');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#1a1420' }), sv('path', { d: 'M340 0H420V170H360C370 120 330 60 340 0Z', fill: '#ffe9a8' }), sv('rect', { x: 0, y: 150, width: 360, height: 20, fill: '#2a2028' }));
          s.append(sv('rect', { x: 10, y: 20, width: 130, height: 110, fill: '#9a8264' }), sv('rect', { x: 10, y: 20, width: 130, height: 110, fill: glowDef(s, '#e8c890', gid('wl')), opacity: 0.5 }));
          const fid = gid('sw'), df = sv('defs', {}), fl = sv('filter', { id: fid }); fl.append(sv('feColorMatrix', { type: 'matrix', values: '0 0 0 0 0.08 0 0 0 0 0.06 0 0 0 0 0.06 0 0 0 1 0' })); df.append(fl); s.append(df);
          const sch = sv('g', { filter: `url(#${fid})` }); s.append(sch); figurSeite(sch, 48, 118, '#888', 1.4, 'geht', { hair: '' }); schaf(sch, 100, 116, 1.5, true); sch.append(sv('path', { d: 'M112 70c-6 4-6 12 0 16l-4 18h12l-4-18c6-4 6-12 0-16Z', fill: '#000' }));
          s.append(sv('path', { d: 'M276 152L312 144M278 144L310 152', stroke: '#5a3a1e', 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('path', { d: 'M286 148c-10 -20 0 -30 6 -46c6 14 18 24 8 46Z', fill: '#ff8a4c' }), sv('path', { d: 'M290 148c-4 -10 0 -16 3 -24c3 8 9 14 4 24Z', fill: '#ffd75e' }));
          const tun = (r) => ({ rock: r, guertel: '#5a4a3a', borte: r });
          [[150, 154, '#8a7e6a'], [196, 152, '#7a6a5a']].forEach(([x, y, c]) => figurSeite(s, x, y, c, 1.35, 'sitzt', { links: 1, hairC: '#3a2a1a', antik: tun(c), pose: { head: -6 } }));
          const frei = figurSeite(s, 244, 154, '#a89a7a', 1.35, 'sitzt', { links: 1, hairC: '#5a3a1a', antik: tun('#a89a7a'), posen: [{}] });
          sbtn(ctx, 'Umdrehen', b => { b.disabled = true; frei.zeige(1); frei.setAttribute('transform', 'translate(262 154) scale(-1.35 1.35)'); ctx.cap('Hinter uns: das Feuer. Draußen: die Sonne. Die Schatten waren nur Abbilder.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Auch Medien zeigen nur Ausschnitte und Abbilder der Wirklichkeit.', ok: 1 }, { t: 'Medien sind immer gelogen und zeigen nie etwas Wirkliches.', fb: 'Ganz erfunden sind auch die Schatten nicht: Etwas wirft sie. Aber sie sind nur Abbilder, nicht die Dinge selbst.' }, { t: 'Man sollte nie in Höhlen gehen.', fb: 'Die Höhle ist ein Bild. Wofür steht sie?' }],
          ok: 'Platon, „Politeia“, Buch VII. Wer die Höhle verlässt, wird zuerst geblendet, und die anderen glauben ihm nicht. Auch Aufklären ist mühsam.' })
      },
      { id: 'q4a1', pts: 2,
        q: 'Artikel 5 des Grundgesetzes schützt die Freiheit der Presse und der Meinung. Welche Aufgaben haben Medien in einer Demokratie?',
        how: 'Tippe auf die Zeitung.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine aufgeschlagene Zeitung; daneben ein Parlament mit Kuppel und ein Mensch, der liest');
          s.append(sv('rect', { x: 0, y: 130, width: 420, height: 20, fill: '#2a2a3a' }));
          s.append(sv('rect', { x: 250, y: 60, width: 140, height: 70, fill: '#8f9cc0' }), sv('path', { d: 'M280 60a40 30 0 0 1 80 0Z', fill: '#c8d2ea' }));
          const z = sv('g', {}); z.append(sv('rect', { x: 60, y: 30, width: 130, height: 90, fill: '#eef2fb' }), sv('rect', { x: 70, y: 40, width: 110, height: 12, fill: '#1a2448' })); for (let i = 0; i < 5; i++) z.append(sv('path', { d: `M70 ${64 + i * 10}H180`, stroke: '#8f9cc0', 'stroke-width': 3 })); s.append(z);
          figurSeite(s, 222, 131, '#ff6f9f', 1.4, 'steht', { links: 1 });
          tap(z, () => ctx.cap('Ohne freie Presse wüssten wir nicht, was die Regierung tut.'), 'Zeitung');
          return s;
        },
        ui: Task.classify({ cats: ['Aufgabe der Medien', 'keine Aufgabe'],
          items: [{ t: 'informieren', a: 0 }, { t: 'Regierung und Mächtige kontrollieren', a: 0 }, { t: 'verschiedene Meinungen zu Wort kommen lassen', a: 0 }, { t: 'Missstände aufdecken', a: 0 }, { t: 'der Regierung gefallen', a: 1 }, { t: 'nur Nachrichten bringen, die Klicks bringen', a: 1 }],
          ok: 'Darum heißen Medien auch „vierte Gewalt“ neben Parlament, Regierung und Gerichten. In Diktaturen wird die Presse zuerst gleichgeschaltet.' })
      },
      { id: 'q4a2', pts: 2,
        q: 'Realität, Fiktion oder Virtualität? Ordne zu.',
        how: 'Schalte um.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Fernseher; auf dem Bildschirm wechseln ein Nachrichtensprecher, ein Drache und eine Spielwelt');
          bildschirm(s, 130, 20, 160, 100);
          const B = [sv('g', {}), sv('g', { opacity: 0 }), sv('g', { opacity: 0 })];
          B[0].append(sv('rect', { x: 140, y: 90, width: 140, height: 22, fill: '#2a4a8a' })); B[1].append(sv('path', { d: 'M160 100q30 -50 60 -20q20 -30 50 0l-20 20Z', fill: '#5fd17a' })); B[2].append(sv('path', { d: 'M130 120L210 60L290 120Z', fill: '#5a7ab8' }), sv('rect', { x: 200, y: 84, width: 18, height: 18, fill: '#ffc52e' }));
          B.forEach(b => s.append(b)); const N = ['Nachrichten', 'Film', 'Spielwelt']; const t = tx(s, 210, 140, N[0], 'sm');
          let n = 0; sbtn(ctx, 'Umschalten', () => { n = (n + 1) % 3; B.forEach((b, i) => b.setAttribute('opacity', i === n ? 1 : 0)); t.textContent = N[n]; });
          return s;
        },
        ui: Task.classify({ cats: ['Realität', 'Fiktion', 'Virtualität'],
          items: [{ t: 'Liveübertragung einer Bundestagsdebatte', a: 0 }, { t: 'Reportage über eine Flut', a: 0 }, { t: 'Fantasy-Roman', a: 1 }, { t: 'Spielfilm über einen Banküberfall', a: 1 }, { t: 'eigener Avatar in einer Online-Welt', a: 2 }, { t: 'Rundgang mit VR-Brille durch ein Museum', a: 2 }],
          ok: 'Schwierig sind Mischformen: „Scripted Reality“ im Fernsehen wirkt echt, ist aber gespielt. Und Fotos lassen sich heute mit KI täuschend echt erzeugen.' })
      },
      { id: 'q4a3', pts: 2,
        q: 'Ein guter Zeitungsbericht trennt Information und Meinung. Was ist Tatsache, was Meinung?',
        how: 'Tippe auf Bericht und Kommentar.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Zeitungsseite, links der Bericht, rechts ein Kommentar mit Foto des Autors');
          s.append(sv('rect', { x: 60, y: 14, width: 300, height: 126, fill: '#eef2fb' }), sv('path', { d: 'M210 22V132', stroke: '#8f9cc0', 'stroke-width': 1 }));
          tx(s, 135, 34, 'Bericht', 'sm').setAttribute('style', 'fill:#1a2448'); tx(s, 285, 34, 'Kommentar', 'sm').setAttribute('style', 'fill:#1a2448');
          for (let i = 0; i < 6; i++) s.append(sv('path', { d: `M76 ${52 + i * 13}H196M224 ${52 + i * 13}H${i < 2 ? 300 : 344}`, stroke: '#8f9cc0', 'stroke-width': 3 }));
          brustbild(s, 326, 76, '#a58bff', 0.24);
          const T = [[64, 'Bericht', 'Der Bericht: wer, was, wann, wo. Hier stehen Dinge, die man nachprüfen kann.'], [212, 'Kommentar', 'Der Kommentar ist gekennzeichnet und trägt einen Namen. Hier darf der Autor seine Meinung sagen.']], H = [];
          T.forEach(([x, n, t], i) => { const h = sv('rect', { x, y: 18, width: 144, height: 118, fill: 'rgba(255,197,46,.22)', opacity: 0 }); H.push(h); s.append(h); const r = sv('rect', { x, y: 14, width: 148, height: 126, fill: 'transparent' }); s.append(r); tap(r, () => { H.forEach(q => q.setAttribute('opacity', 0)); h.setAttribute('opacity', 1); ctx.cap(t); }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['Tatsache', 'Meinung'],
          items: [{ t: 'Der Stadtrat hat das Freibad am Montag geschlossen.', a: 0 }, { t: 'Die Sanierung kostet laut Stadt 2 Millionen Euro.', a: 0 }, { t: '320 Menschen unterschrieben einen Protest.', a: 0 }, { t: 'Die Entscheidung ist ein Skandal.', a: 1 }, { t: 'Der Bürgermeister hätte früher handeln müssen.', a: 1 }, { t: 'Ein Sommer ohne Freibad ist unzumutbar.', a: 1 }],
          ok: 'Tatsachen kann man prüfen, Meinungen kann man begründen und diskutieren. Beides ist erlaubt, man muss es nur unterscheiden können.' })
      }
    ]
  },
  {
    block: 3, title: 'Was ist wahr?', sub: 'E10 4',
    steps: [
      { id: 'q4b1e', pts: 1, ein: 1,
        q: '„Draußen regnet es.“ Wie kannst du prüfen, ob der Satz wahr ist?',
        how: 'Zieh den Vorhang auf.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Fenster mit Vorhang; aufgezogen sieht man Regen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 130, y: 16, width: 160, height: 120, fill: '#2a4a7a', stroke: '#c8a060', 'stroke-width': 4 }));
          const r = RND(5); for (let i = 0; i < 16; i++) { const x = 140 + r() * 140, y = 24 + r() * 100; s.append(sv('path', { d: `M${x.toFixed(0)} ${y.toFixed(0)}l-3 9`, stroke: '#9fc4ff', 'stroke-width': 1.6 })); }
          const v1 = sv('rect', { x: 130, y: 16, width: 80, height: 120, fill: '#a0466a' }), v2 = sv('rect', { x: 210, y: 16, width: 80, height: 120, fill: '#a0466a' }); s.append(v1, v2);
          zettel(s, 310, 50, 100, 30, ['„Es regnet.“'], { cls: 'sm' });
          sbtn(ctx, 'Vorhang auf', () => { v1.setAttribute('width', 10); v2.setAttribute('x', 280); v2.setAttribute('width', 10); ctx.cap('Satz und Wirklichkeit stimmen überein.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nachschauen: Der Satz ist wahr, wenn es wirklich regnet.', ok: 1 }, { t: 'Abstimmen lassen, was die meisten glauben.', fb: 'Auch eine Mehrheit kann sich irren. Schau lieber nach.' }, { t: 'Gar nicht, Wahrheit kann man nie prüfen.', fb: 'Zieh den Vorhang auf: Hier geht es ganz leicht.' }],
          ok: 'Wahr ist, was mit der Wirklichkeit übereinstimmt. Das ist eine von mehreren Antworten der Philosophie auf die Frage, was Wahrheit ist.' })
      },
      { id: 'q4b1', pts: 2,
        q: 'Philosophen haben verschiedene Antworten darauf, wann eine Aussage wahr ist. Ordne die Wahrheitstheorien zu.',
        how: 'Tippe auf die drei Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Die Aussage Es regnet; daneben ein Fenster mit Regen, ein Puzzle und eine Gruppe im Gespräch');
          tx(s, 210, 26, '„Es regnet.“', 'y');
          s.append(sv('rect', { x: 30, y: 50, width: 90, height: 70, fill: '#2a3a6a', stroke: '#8f9cc0', 'stroke-width': 3 }), sv('path', { d: 'M75 50V120M30 85H120', stroke: '#8f9cc0', 'stroke-width': 2 }));
          for (let i = 0; i < 9; i++) s.append(sv('path', { d: `M${40 + (i * 9) % 76} ${56 + (i * 13) % 56}l-3 8`, stroke: '#9fd0ff', 'stroke-width': 1.5 }));
          [[170, 60], [200, 60], [170, 90], [200, 90]].forEach(([x, y], i) => s.append(sv('rect', { x, y, width: 28, height: 28, rx: 4, fill: FARB[i], opacity: 0.85 })));
          [[300, 141, 0], [336, 139, 1], [372, 142, 2]].forEach(([x, y, i]) => i === 1 ? figur(s, x, y, FARB[i + 2], 1.3) : figurSeite(s, x, y, FARB[i + 2], 1.3, 'steht', { links: i === 2 }));
          tx(s, 75, 140, 'Blick hinaus', 'sm'); tx(s, 198, 140, 'passt zum Rest', 'sm'); tx(s, 336, 156, 'alle einig', 'sm');
          const T = [[[24, 44, 102, 84], 'Fenster', 'Blick hinaus: Stimmt der Satz mit dem überein, was draußen wirklich ist?'], [[160, 52, 78, 72], 'Puzzle', 'Puzzle: Passt der Satz zu allem anderen, was wir wissen? Etwa zum nassen Schirm im Flur.'], [[276, 48, 124, 100], 'Gruppe', 'Gespräch: Kommen alle, die vernünftig darüber reden, zum selben Ergebnis?']];
          T.forEach(([[x, y, w, h], n, t]) => { const r = sv('rect', { x, y, width: w, height: h, rx: 8, fill: 'transparent', stroke: 'transparent', 'stroke-width': 2 }); s.append(r); tap(r, () => { s.querySelectorAll('.wahl').forEach(q => { q.setAttribute('stroke', 'transparent'); q.classList.remove('wahl'); }); r.setAttribute('stroke', '#ffc52e'); r.classList.add('wahl'); ctx.cap(t); }, n); });
          return s;
        },
        ui: Task.match({ pairs: [['Korrespondenztheorie', 'Wahr ist, was mit der Wirklichkeit übereinstimmt.'], ['Kohärenztheorie', 'Wahr ist, was widerspruchsfrei zu allem anderen Wissen passt.'], ['Konsenstheorie', 'Wahr ist, worauf sich alle Vernünftigen nach freier Diskussion einigen.']],
          ok: 'Die Korrespondenztheorie geht auf Aristoteles zurück, die Konsenstheorie vertrat Jürgen Habermas. Jede hat Grenzen: Auch wenn sich alle einig sind, können sie sich irren, und auch ein Märchen kann in sich stimmig sein.' })
      },
      { id: 'q4b2', pts: 2,
        q: 'Im Netz kursiert: „Wissenschaftler verschweigen es: Mit diesem Wassertrick verlierst du 10 kg in einer Woche!“ Woran erkennst du Pseudowissenschaft und Falschmeldungen?',
        how: 'Such die Warnsignale.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Handy mit einer reißerischen Meldung; rote Warnlampen leuchten bei verdächtigen Stellen auf');
          handy(s, 150, 14, 120, 150);
          const T = ['GEHEIM!!!', 'Ärzte hassen', 'diesen Trick', '10 kg in 7 Tagen', 'Jetzt teilen!']; T.forEach((t, i) => tx(s, 210, 46 + i * 22, t, 'sm'));
          const L = [[290, 46], [290, 68], [290, 112], [290, 134]].map(([x, y]) => { const c = sv('circle', { cx: x, cy: y - 4, r: 7, fill: '#d94a4a', opacity: 0.15 }); s.append(c); return c; });
          let n = 0; sbtn(ctx, 'Prüfen', b => { L[n++].setAttribute('opacity', 1); if (n === 4) { b.disabled = true; ctx.cap('Großbuchstaben, Verschwörung, Wunderversprechen, Aufforderung zum Teilen.'); } });
          return s;
        },
        ui: Task.classify({ cats: ['Warnsignal', 'spricht für Seriosität'],
          items: [{ t: '„Das wollen die da oben verheimlichen!“', a: 0 }, { t: 'ein Wundermittel, das alles heilt', a: 0 }, { t: 'keine Quelle, kein Autor', a: 0 }, { t: 'viele Ausrufezeichen und „Sofort teilen!“', a: 0 }, { t: 'Quelle und Studie sind genannt und auffindbar', a: 1 }, { t: 'andere seriöse Medien berichten dasselbe', a: 1 }],
          ok: 'Faustregel: erst prüfen, dann teilen. Hilfreich sind Faktencheck-Seiten und die Rückwärtssuche für Bilder: Oft taucht ein „aktuelles“ Foto schon Jahre vorher auf.' })
      },
      { id: 'q4b3', pts: 2,
        q: 'Soziale Netzwerke sortieren, was du siehst. Das hat Folgen. Ordne die Begriffe zu.',
        how: 'Lass den Algorithmus sortieren.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Mensch sitzt mit Handy in einer durchsichtigen Blase; außen schweben viele bunte Beiträge, innen nur gleichfarbige');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2a2a3a' }));
          const r = RND(4), P = []; for (let i = 0; i < 22; i++) { const a = r() * 6.28, d = 40 + r() * 140, c = sv('rect', { width: 16, height: 11, rx: 3, fill: FARB[i % 6] }); s.append(c); P.push([c, a, d, i]); }
          const bl = sv('circle', { cx: 210, cy: 98, r: 60, fill: '#5aa2ff', 'fill-opacity': 0.06, stroke: '#9fd0ff', 'stroke-width': 2, opacity: 0 }); s.append(bl);
          figurSeite(s, 210, 151, '#ff8a4c', 1.45, 'sitzt', { pose: { head: 14, sp: [-4, 0, 12] } });
          const set = k => P.forEach(([c, a, d, i]) => { const dd = i % 6 === 1 ? lerp(d, 22 + (i % 4) * 9, k) : lerp(d, Math.max(d, 90), k); c.setAttribute('x', (210 + Math.cos(a) * dd * 1.2 - 8).toFixed(1)); c.setAttribute('y', (90 + Math.sin(a) * dd * 0.5 - 5).toFixed(1)); c.setAttribute('opacity', i % 6 === 1 || k < 0.5 ? 1 : (1 - k * 0.6).toFixed(2)); }); set(0);
          sbtn(ctx, 'Sortieren', b => { b.disabled = true; play(ctx, 1.5, set, () => { bl.setAttribute('opacity', 1); ctx.cap('Am Ende siehst du fast nur noch, was du schon denkst.'); }); });
          return s;
        },
        ui: Task.match({ pairs: [['Algorithmus', 'Programm, das auswählt, was dir gezeigt wird, damit du lange bleibst.'], ['Filterblase', 'Du siehst vor allem Beiträge, die zu deiner Meinung passen.'], ['Social Bot', 'Programm, das sich als Mensch ausgibt und massenhaft postet.'], ['Influencer-Werbung', 'Bezahlte Empfehlung, muss als Werbung gekennzeichnet sein.']],
          ok: 'Netzwerke verdienen an Aufmerksamkeit. Empörung hält am längsten, also wird sie oft bevorzugt gezeigt. Gegenmittel: bewusst auch andere Quellen lesen.' })
      },
      { id: 'q4b4', pts: 2,
        q: 'Die App ist kostenlos. Womit bezahlst du trotzdem?',
        how: 'Tippe auf das Handy und auf den großen Rechner.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Handy mit einer bunten App; dahinter fließen Datenpunkte zu einem großen Rechenzentrum und zu Werbefirmen');
          handy(s, 60, 20, 80, 130); s.append(sv('rect', { x: 72, y: 40, width: 56, height: 40, rx: 6, fill: '#ff6f9f' }));
          s.append(sv('rect', { x: 300, y: 30, width: 90, height: 110, rx: 6, fill: '#2a3050' })); for (let i = 0; i < 5; i++) s.append(sv('rect', { x: 310, y: 40 + i * 20, width: 70, height: 12, rx: 2, fill: '#5058b0' }));
          const D = [], dg = sv('g', { opacity: 0 }); s.append(dg); for (let i = 0; i < 8; i++) { const c = sv('circle', { r: 4, fill: FARB[i % 6] }); dg.append(c); D.push(c); }
          let t = 0; ctx.add({ tick(dt) { t += REDUCED ? 0 : dt; D.forEach((c, i) => { const k = ((t * 0.4 + i / 8) % 1); c.setAttribute('cx', lerp(140, 300, k).toFixed(1)); c.setAttribute('cy', (85 + 20 * Math.sin(k * 6 + i)).toFixed(1)); }); } });
          const rh = sv('rect', { x: 52, y: 14, width: 96, height: 142, fill: 'transparent' }), rz = sv('rect', { x: 292, y: 22, width: 106, height: 126, fill: 'transparent' }); s.append(rh, rz);
          tap(rh, () => { dg.setAttribute('opacity', 1); ctx.cap('Während du die App benutzt, fließen Daten ab: Standort, Interessen, Kontakte, wie lange du wo bleibst.'); }, 'Handy');
          tap(rz, () => { dg.setAttribute('opacity', 1); ctx.cap('Im Rechenzentrum wird aus vielen Daten ein genaues Bild von dir. Dafür zahlen Werbefirmen.'); }, 'Rechenzentrum');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mit deinen Daten und deiner Aufmerksamkeit für Werbung.', ok: 1 }, { t: 'Gar nicht, die Firma verschenkt ihre Arbeit.', fb: 'Server und Programmierer kosten viel Geld. Irgendwer bezahlt.' }, { t: 'Mit einer versteckten Gebühr auf der Handyrechnung.', fb: 'Das wäre verboten. Das Geschäft läuft anders.' }],
          ok: 'Ein bekannter Satz dazu: „Wenn du nicht für das Produkt bezahlst, bist du das Produkt.“ Die europäische Datenschutz-Grundverordnung gibt dir das Recht zu erfahren, was über dich gespeichert ist.' })
      }
    ]
  },
  {
    block: 3, title: 'Verantwortung im Netz', sub: 'E10 4',
    steps: [
      { id: 'q4c2e', pts: 1, ein: 1,
        q: 'Platon erzählt vom Hirten Gyges, der einen Ring findet: Dreht er ihn, wird er unsichtbar. Gyges nutzt das aus, betrügt und reißt die Macht an sich. Platon fragt: Wäre jemand noch gerecht, wenn ihn niemand sehen kann?',
        how: 'Dreh den Ring.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Hirte auf einer Wiese mit einem goldenen Ring am Finger; beim Drehen verblasst er');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#7ab0e0' }), sv('rect', { x: 0, y: 126, width: 420, height: 34, fill: '#5a8a3a' }));
          [[296, 128, 1.1, 0], [334, 122, 0.95, 1], [372, 130, 1.15, 0], [398, 123, 0.95, 0]].forEach(([x, y, k, l]) => schaf(s, x, y, k, l));
          const g = figurSeite(s, 160, 130, '#8a6a3a', 1.6, 'steht', { bau: 'mann', hairC: '#4a2a14', antik: { rock: '#8a6a3a', guertel: '#5a3a1a', borte: '#7a5a2a', umhang: '#5a6a3a' }, pose: { head: 6 } });
          const ring = sv('circle', { cx: 0, cy: 0, r: 2.6, fill: 'none', stroke: '#ffd75e', 'stroke-width': 1.6 }); const p = g.punkt(g.J.WF || [6, -30]); ring.setAttribute('cx', p[0].toFixed(1)); ring.setAttribute('cy', p[1].toFixed(1)); s.append(ring);
          let un = false; sbtn(ctx, 'Ring drehen', () => { un = !un; g.setAttribute('opacity', un ? 0.08 : 1); ctx.cap(un ? 'Niemand sieht ihn mehr. Was würdest du tun?' : 'Wieder sichtbar.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Im Netz stellt sich dieselbe Frage: Bin ich nur gerecht, weil man mich sieht?', ok: 1 }, { t: 'Unsichtbarkeit macht automatisch jeden Menschen böse, auch den gerechten.', fb: 'Platon lässt Sokrates antworten: Der wirklich Gerechte bleibt gerecht, auch unsichtbar.' }, { t: 'Das ist nur ein Märchen ohne Bedeutung für unsere heutige Zeit.', fb: 'Platon nutzt es als Gedankenexperiment. Es passt erstaunlich gut zum Internet.' }],
          ok: 'Platon, „Politeia“, Buch II. Sokrates antwortet: Der Ungerechte schadet vor allem seiner eigenen Seele. Wer nur aus Angst vor Strafe fair ist, ist noch nicht wirklich gerecht.' })
      },
      { id: 'q4c1', pts: 2,
        q: 'Journalisten haben sich selbst Regeln gegeben, den Pressekodex. Welche Ziffer passt zum Fall?',
        how: 'Tippe auf das Buch und auf die Redakteurin.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein dickes Regelbuch mit Paragrafenzeichen; daneben eine Redakteurin am Schreibtisch');
          s.append(sv('rect', { x: 50, y: 30, width: 110, height: 100, rx: 4, fill: '#2a4a8a' }), sv('rect', { x: 56, y: 36, width: 98, height: 88, fill: 'none', stroke: '#e0b44a', 'stroke-width': 2 })); tx(s, 105, 92, '§', 'big');
          s.append(sv('rect', { x: 250, y: 112, width: 140, height: 7, fill: '#6b4422' }), sv('path', { d: 'M262 119V140M378 119V140', stroke: '#6b4422', 'stroke-width': 4 }), sv('path', { d: 'M208 127.5H244M212 127.5V140M240 127.5V140', stroke: '#3a3a4a', 'stroke-width': 4 }));
          bildschirm(s, 300, 80, 52, 26); figurSeite(s, 226, 140, '#a58bff', 1.4, 'bank', { hair: 'zopf', pose: { hip: [0, -27], head: 4, wristF: [34, -40], wristB: [30, -40] } });
          const auf = sv('g', { opacity: 0 }); auf.append(sv('rect', { x: 44, y: 34, width: 122, height: 92, rx: 3, fill: '#eef2fb' }), sv('path', { d: 'M105 34V126', stroke: '#8f9cc0', 'stroke-width': 2 })); for (let i = 0; i < 5; i++) auf.append(sv('path', { d: `M54 ${50 + i * 15}h42M114 ${50 + i * 15}h42`, stroke: '#8f9cc0', 'stroke-width': 3 })); s.append(auf);
          const rb = sv('rect', { x: 40, y: 24, width: 130, height: 112, fill: 'transparent' }), rr = sv('rect', { x: 190, y: 60, width: 210, height: 84, fill: 'transparent' }); s.append(rb, rr);
          tap(rb, () => { auf.setAttribute('opacity', 1); ctx.cap('Der Pressekodex hat 16 Ziffern. Wer dagegen verstößt, kann vom Deutschen Presserat gerügt werden.'); }, 'Pressekodex');
          tap(rr, () => ctx.cap('Die Redakteurin prüft vor dem Druck: Stimmt alles? Ist es fair gegenüber den Menschen, über die sie schreibt?'), 'Redakteurin');
          return s;
        },
        ui: Task.match({ pairs: [['Ziffer 1: Wahrhaftigkeit', 'Ein Reporter erfindet ein Zitat.'], ['Ziffer 2: Sorgfalt', 'Ein Gerücht wird ungeprüft als Tatsache gedruckt.'], ['Ziffer 7: Trennung von Werbung und Redaktion', 'Ein bezahlter Artikel sieht aus wie ein normaler Bericht.'], ['Ziffer 8: Schutz der Persönlichkeit', 'Das Foto eines Unfallopfers wird mit vollem Namen gezeigt.']],
          ok: 'Der Pressekodex des Deutschen Presserats gilt seit 1973. Er ist kein Gesetz, sondern freiwillige Selbstkontrolle. Für Influencer und Privatleute gilt er nicht, für sie gelten aber Gesetze.' })
      },
      { id: 'q4c2', pts: 2,
        q: 'Cybermobbing: Ein peinliches Foto von Lea wird in der Klassengruppe geteilt, alle lachen mit Emojis. Was ist richtig?',
        how: 'Schau auf die Gruppe.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Mädchen sitzt allein auf einer Treppe und schaut auf ihr Handy; daneben ein großes Handy mit einem Gruppenchat voller lachender Zeichen');
          s.append(sv('path', { d: 'M20 150H160V134H200V110H240V170H20Z', fill: '#5a5a6a' }));
          figurSeite(s, 174, 150, '#ff6f9f', 1.45, 'bank', { links: 1, kind: 1, hair: 'zopf', pose: { hip: [0, -29], sp: [0, 6, 20], neck: 12, head: 16 } });
          handy(s, 280, 14, 110, 150); const E = []; for (let i = 0; i < 5; i++) { const g = gesicht(s, i % 2 ? 360 : 312, 46 + i * 24, 1, '#ffc52e', 9); g.setAttribute('opacity', 0); E.push(g); }
          let n = 0; sbtn(ctx, 'Nachrichten', b => { E[n++].setAttribute('opacity', 1); if (n === 5) { b.disabled = true; ctx.cap('Jedes Lach-Zeichen tut weh. Und das Foto bleibt im Netz.'); } });
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Wer mitlacht oder weiterleitet, macht mit.', a: 0 }, { t: 'Lea sollte Bildschirmfotos sichern und es Erwachsenen sagen.', a: 0 }, { t: 'Das Foto ohne Leas Erlaubnis zu teilen, verletzt ihr Recht am eigenen Bild.', a: 0 }, { t: 'Es ist nur Spaß, solange es online passiert.', a: 1 }, { t: 'Wer nichts schreibt, ist automatisch unschuldig.', a: 1 }, { t: 'Gelöscht ist gelöscht, danach ist alles vorbei.', a: 1 }],
          ok: 'Mobbing endet nicht an der Haustür, das macht es so schwer. Wer zuschaut, kann helfen: Lea schreiben, dass sie nicht allein ist, und die Lehrkraft informieren. Bei Beleidigung oder Bloßstellung kann auch eine Straftat vorliegen.' })
      },
      { id: 'q4c3', pts: 2,
        q: 'Drei Rechte schützen dich und andere im Netz. Ergänze den Merksatz.',
        how: 'Setz die Schlösser.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Schlösser: an einem Foto, an einer Datenkarte und an einem Lied');
          const S = [[90, 'Foto'], [210, 'Daten'], [330, 'eigenes Werk']].map(([x, n], i) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 50, y: 26, width: 100, height: 60, rx: 6, fill: '#1b1070', stroke: FARB[i + 1], 'stroke-width': 2 })); tx(g, x, 62, n, 'sm'); const l = sv('g', { opacity: 0.15 }); l.append(sv('rect', { x: x - 12, y: 100, width: 24, height: 20, rx: 3, fill: '#e0b44a' }), sv('path', { d: `M${x - 7} 100v-6a7 7 0 0 1 14 0v6`, stroke: '#e0b44a', 'stroke-width': 3, fill: 'none' })); g.append(l); s.append(g); return l; });
          let n = 0; sbtn(ctx, 'Abschließen', b => { S[n++].setAttribute('opacity', 1); if (n === 3) { b.disabled = true; ctx.cap('Alle drei gelten auch für dich als Absender.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Fotos von anderen nur mit Erlaubnis zeigen: das [[0]]. Persönliche Daten gehören mir: der [[1]]. Fremde Bilder, Texte und Musik nicht einfach übernehmen: das [[2]].',
          chips: [C('b', 'Recht am eigenen Bild'), C('d', 'Datenschutz'), C('u', 'Urheberrecht'), C('m', 'Meinungsfreiheit')], want: ['b', 'd', 'u'],
          ok: 'Darum ist auch auf dieser Lernseite nichts einfach von anderen kopiert: Texte, Aufgaben und Bilder sind eigens mit KI erstellt. Meinungsfreiheit ist ebenfalls ein Grundrecht, sie erlaubt aber keine Beleidigung und keine Verletzung dieser Rechte.' })
      }
    ]
  }
);