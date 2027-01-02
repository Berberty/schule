'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 3, title: 'Bilder, die bewegen', sub: 'E8 4',
    steps: [
      { id: 'o4a1e', pts: 1, ein: 1,
        q: 'Dokumentarfilme über Umwelt nutzen Gestaltungsmittel, die Gefühle wecken. Welches Mittel hat welche Wirkung?',
        how: 'Schalte die Mittel zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Filmbild mit einem Eisbären auf einer kleinen Eisscholle; nacheinander kommen Musik, Großaufnahme und Zeitlupe dazu');
          const bg = sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#5a86c6' }); s.append(bg, sv('rect', { x: 0, y: 120, width: 420, height: 50, fill: '#1f4f9a' }));
          const g = sv('g', {}); g.append(sv('path', { d: 'M170 125h80l-10 10h-60Z', fill: '#eef2fb' }), sv('ellipse', { cx: 210, cy: 112, rx: 24, ry: 12, fill: '#f4f0e6' }), sv('circle', { cx: 232, cy: 104, r: 8, fill: '#f4f0e6' }), sv('circle', { cx: 236, cy: 102, r: 1.6, fill: '#0d1630' })); s.append(g);
          const noten = tx(s, 60, 40, '', 'y big'); let n = 0;
          sbtn(ctx, 'Mittel zuschalten', () => { n++; if (n === 1) { noten.textContent = '♪ ♫'; ctx.cap('Traurige Musik.'); } else if (n === 2) { g.setAttribute('transform', 'translate(-210 -150) scale(2)'); ctx.cap('Großaufnahme: ganz nah am Tier.'); } else if (n === 3) { bg.setAttribute('fill', '#3a4a6a'); ctx.cap('Dunkle Farben und Zeitlupe.'); } });
          return s;
        },
        ui: Task.match({
          pairs: [['traurige Musik', 'weckt Mitgefühl'], ['Großaufnahme eines Tieres', 'schafft Nähe, man sieht ihm in die Augen'], ['Vorher-nachher-Bilder', 'zeigen das Ausmaß der Zerstörung'], ['Zeitlupe und dunkle Farben', 'machen eine Szene dramatisch']],
          ok: 'Gefühle zu wecken ist nicht verboten. Es kommt darauf an, ob die Bilder die Wahrheit zeigen.' })
      },
      { id: 'o4a1', pts: 2,
        q: 'Wann ist es moralisch in Ordnung, mit starken Bildern für den Umweltschutz zu werben?',
        how: 'Vergleiche die beiden Fassungen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Fernsehbildschirme: einer zeigt ein Bild mit Quellenangabe, der andere ein Bild ohne Herkunft');
          bildschirm(s, 30, 20, 160, 110, '#1b1070'); bildschirm(s, 230, 20, 160, 110, '#3a1a2a');
          tx(s, 110, 70, 'echtes Bild', 'sm'); tx(s, 110, 118, 'Quelle, Ort, Datum', 'dim sm');
          tx(s, 310, 70, 'gestellte Szene', 'sm'); tx(s, 310, 118, 'Herkunft unbekannt', 'dim sm');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wenn die Bilder echt sind und nicht in die Irre führen.', ok: 1 }, { t: 'Immer, für den guten Zweck ist alles erlaubt.', fb: 'Wer mit falschen Bildern wirbt, verliert Vertrauen, auch für die gute Sache.' }, { t: 'Nie, denn Gefühle haben in Filmen nichts zu suchen.', fb: 'Gefühle sind kein Fehler. Sie dürfen nur nicht auf Täuschung beruhen.' }],
          ok: 'Ein Bild kann wahr sein und trotzdem einen falschen Eindruck erwecken, wenn der Zusammenhang fehlt. Darum gehört zu jedem Bild die Frage: Was sehe ich nicht?' })
      }
    ]
  },
  {
    block: 3, title: 'Warum Umweltschutz?', sub: 'E8 4',
    steps: [
      { id: 'o4b1e', pts: 1, ein: 1,
        q: 'Sage nach Ovid: König Erysichthon lässt eine heilige Eiche der Göttin Ceres fällen, obwohl man ihn warnt. Zur Strafe quält ihn ein Hunger, den nichts stillt. Er verschlingt alles, was er hat, und am Ende sich selbst. Was erzählt die Sage?',
        how: 'Fälle den Baum.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine mächtige Eiche, die gefällt wird; danach ist die Landschaft kahl');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#5a4030' }));
          const b = sv('g', {}); b.append(sv('rect', { x: 200, y: 70, width: 20, height: 80, fill: '#6b4422' }), sv('circle', { cx: 210, cy: 60, r: 50, fill: '#3f7f3f' })); s.append(b);
          const set = k => b.setAttribute('transform', `rotate(${(85 * k * k).toFixed(1)} 210 150)`);
          sbtn(ctx, 'Fällen', b2 => { b2.disabled = true; play(ctx, 1.4, set, () => ctx.cap('Was einmal gefällt ist, wächst ein Menschenleben lang nach.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer die Natur rücksichtslos zerstört, zerstört sich selbst.', ok: 1 }, { t: 'Man darf nur heilige Bäume nicht fällen, alle anderen schon.', fb: 'Die Sage meint mehr als einen Baum: Es geht um Maßlosigkeit gegenüber der Natur.' }, { t: 'Hunger ist eine Strafe der Götter.', fb: 'Der Hunger ist ein Bild für Gier, die alles verschlingt.' }],
          ok: 'Eine über 2000 Jahre alte Erzählung, die heute erstaunlich aktuell klingt.' })
      },
      { id: 'o4b1', pts: 2,
        q: 'Warum sollen wir die Umwelt schützen? Es gibt verschiedene Begründungen. Ordne zu.',
        how: 'Tippe auf die Kreise.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Kreise ineinander: um den Menschen, um künftige Generationen, um Tiere, um die ganze Natur');
          const K = [40, 70, 100, 130].map((r, i) => { const k = sv('circle', { cx: 210, cy: 80, r: r * 0.55, fill: 'none', stroke: FARB[i + 1], 'stroke-width': 3 }); s.append(k); return k; });
          figurErw(s, 210, 104, '#ffc52e', 0.95);
          const N = [['innerer Kreis', 'Innerer Kreis: wir Menschen, die heute leben.'], ['zweiter Kreis', 'Zweiter Kreis: auch die Menschen, die nach uns kommen.'], ['dritter Kreis', 'Dritter Kreis: auch die Tiere.'], ['äußerer Kreis', 'Äußerer Kreis: die ganze Natur, mit Pflanzen, Flüssen und Bergen.']];
          [40, 70, 100, 130].forEach((r, i) => { const z = sv('circle', { cx: 210, cy: 80, r: r * 0.55, fill: i ? 'none' : 'transparent', stroke: 'transparent', 'stroke-width': 14, 'pointer-events': i ? 'stroke' : 'all' }); s.append(z); tap(z, () => { K.forEach(k => k.setAttribute('stroke-width', 3)); K[i].setAttribute('stroke-width', 6); ctx.cap(N[i][1]); }, N[i][0]); });
          return s;
        },
        ui: Task.match({
          pairs: [['für uns Menschen', 'Ohne saubere Luft und Wasser können wir nicht leben.'], ['für künftige Generationen', 'Auch unsere Enkel sollen eine lebenswerte Erde vorfinden.'], ['für die Tiere', 'Tiere können leiden, wenn ihr Lebensraum zerstört wird.'], ['für die Natur selbst', 'Die Natur hat einen Wert an sich, nicht nur für uns.']],
          ok: 'Viele Religionen fügen hinzu: Die Schöpfung ist uns anvertraut, wir sollen sie bewahren. Die Begründungen schließen sich nicht aus.' })
      },
      { id: 'o4b2', pts: 2,
        q: 'Der Begriff Nachhaltigkeit stammt aus der Forstwirtschaft (Hans Carl von Carlowitz, 1713). Ein Wald hat 1000 Bäume, jedes Jahr wachsen 30 nach. Wie viele darf man jährlich höchstens fällen, damit der Wald nicht schrumpft?',
        how: 'Stell die Säge ein.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Wald aus vielen Bäumen; je nach eingestellter Zahl wird er mit den Jahren dichter oder lichter');
          fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          const B = []; for (let i = 0; i < 40; i++) { const c = sv('circle', { cx: 30 + (i % 10) * 38, cy: 60 + Math.floor(i / 10) * 28, r: 11, fill: '#3f7f3f' }); s.append(c); B.push(c); }
          for (let i = 0; i < 12; i++) { const m = i * 5 % 12, r = m % 3, f = Math.floor(m / 3), c = sv('circle', { cx: 49 + 38 * (r === 1 ? [0, 2, 6, 8][f] : 2 * f + 1), cy: 74 + 28 * r, r: 11, fill: '#3f7f3f' }); s.append(c); B.push(c); } /* 12 Kreise mehr, wenn der Wald wächst: 1 Kreis = 25 Bäume */
          const z = tx(s, 210, 168, '', 'y sm');
          const set = v => { const nach10 = 1000 + 10 * (30 - v); const k = Math.round(nach10 / 25); B.forEach((c, i) => c.setAttribute('opacity', i < k ? 1 : i < 40 ? 0.15 : 0)); z.textContent = `nach 10 Jahren: ${nach10} Bäume`; };
          slider(ctx, { label: 'Fällen pro Jahr', min: 0, max: 60, step: 10, value: 60, fmt: v => v + ' Bäume', on: set }); set(60);
          return s;
        },
        ui: Task.num({ sym: 'Bäume', post: 'pro Jahr', v: 30, tol: 0, nopm: true, diag: v => v === 1000 ? 'Dann wäre der Wald in einem Jahr weg.' : v === 1030 ? 'Hier wurde addiert. Es darf nur so viel weg, wie nachwächst.' : null,
          ok: `${Z('höchstens 30')}: nicht mehr nehmen, als nachwächst. Das ist der Kern der Nachhaltigkeit, auch bei Fischen, Wasser und Energie.` })
      }
    ]
  },
  {
    block: 3, title: 'Unser Alltag und die Umwelt', sub: 'E8 4',
    steps: [
      { id: 'o4c1e', pts: 1, ein: 1,
        q: 'Mit einer Fallanalyse untersucht man einen Fall in festen Schritten. In welcher Reihenfolge?',
        how: 'Schau dir den Fall an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Notizzettel: Fall „Coffee to go“ mit vier Feldern');
          zettel(s, 110, 14, 200, 146, ['Fall: jeden Tag Kakao', 'im Einwegbecher', 'Problem: Müll', 'Möglichkeiten: …', 'Urteil: …']);
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('b', 'den Fall genau beschreiben'), C('p', 'das Problem benennen'), C('m', 'Handlungsmöglichkeiten sammeln'), C('u', 'abwägen und begründet urteilen')], want: ['b', 'p', 'm', 'u'],
          ok: 'Erst verstehen, dann urteilen. So vermeidet man schnelle Schuldzuweisungen und findet Lösungen, die im Alltag tragen.' })
      },
      { id: 'o4c1', pts: 2,
        q: 'Plastik im Alltag: Was spart Müll, was erzeugt ihn?',
        how: 'Fülle den gelben Sack.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein gelber Sack, der sich mit Verpackungen füllt');
          const sack = sv('path', { fill: '#ffd75e', stroke: '#c8a020', 'stroke-width': 2 }); s.append(sack);
          let n = 0; const draw = () => { const h = 40 + n * 16; sack.setAttribute('d', `M170 150Q160 ${150 - h} 190 ${150 - h - 10}h40Q260 ${150 - h} 250 150Z`); }; draw();
          sbtn(ctx, 'Eine Woche Verpackung', () => { if (n < 5) n++; draw(); ctx.cap(n >= 5 ? 'Ein voller Sack, jede Woche.' : ''); });
          return s;
        },
        ui: Task.classify({ cats: ['spart Müll', 'erzeugt Müll'],
          items: [{ t: 'Trinkflasche zum Nachfüllen', a: 0 }, { t: 'Brotdose statt Alufolie', a: 0 }, { t: 'Obst lose kaufen', a: 0 }, { t: 'jeden Tag eine Einwegflasche', a: 1 }, { t: 'einzeln verpackte Süßigkeiten', a: 1 }, { t: 'Plastiktüte für jeden Einkauf', a: 1 }],
          ok: 'Plastik zerfällt erst nach sehr langer Zeit, oft in winzige Teilchen, die in Meeren und Böden landen. Weniger ist hier mehr.' })
      },
      { id: 'o4c2', pts: 2,
        q: 'Ernährung und Klima: Welche Aussage stimmt?',
        how: 'Vergleiche die Teller.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Teller: Rindersteak und Gemüsepfanne; darüber unterschiedlich große Wolken');
          [[110, '#8a3a2a'], [310, '#5fd17a']].forEach(([x, c]) => { s.append(sv('ellipse', { cx: x, cy: 120, rx: 60, ry: 22, fill: '#eef2fb' }), sv('ellipse', { cx: x, cy: 116, rx: 34, ry: 12, fill: c })); });
          const W1 = sv('circle', { cx: 110, cy: 50, r: 0, fill: '#5b6788' }), W2 = sv('circle', { cx: 310, cy: 70, r: 0, fill: '#5b6788' }); s.append(W1, W2);
          sbtn(ctx, 'Klimawolke zeigen', b => { b.disabled = true; play(ctx, 1, k => { W1.setAttribute('r', (40 * k).toFixed(1)); W2.setAttribute('r', (8 * k).toFixed(1)); }, () => ctx.cap('Pro Kilogramm verursacht Rindfleisch ein Vielfaches an Treibhausgasen.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Rindfleisch verursacht viel mehr Treibhausgase als Gemüse.', ok: 1 }, { t: 'Was man isst, hat keinen spürbaren Einfluss auf das Klima.', fb: 'Die Ernährung macht einen spürbaren Teil unserer Treibhausgase aus.' }, { t: 'Nur Flugzeuge und Autos schaden dem Klima.', fb: 'Auch Heizen, Strom und Ernährung spielen eine große Rolle.' }],
          ok: 'Niemand muss alles auf einmal ändern. Schon weniger Fleisch und weniger Weggeworfenes machen einen Unterschied.' })
      },
      { id: 'o4c3', pts: 2,
        q: 'Ein alter Fernseher braucht im Standby 5 Watt, rund um die Uhr. Wie viele Wattstunden sind das an einem Tag?',
        how: 'Lass den Tag ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Fernseher mit einem kleinen roten Licht; daneben ein Zähler, der mitläuft');
          fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          bildschirm(s, 90, 40, 140, 80, '#0a0f20'); s.append(sv('circle', { cx: 222, cy: 112, r: 3, fill: '#d94a4a' }));
          const z = tx(s, 330, 90, '', 'y big');
          const set = v => { z.textContent = v * 5 + ' Wh'; ctx.cap(v === 24 ? 'Ein ganzer Tag im Standby.' : ''); };
          slider(ctx, { label: 'Stunden', min: 0, max: 24, step: 1, value: 0, fmt: v => v + ' h', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'Tag', post: 'Wh', v: 120, tol: 0, nopm: true, diag: v => v === 29 ? 'Hier wurde addiert. 24 Stunden lang je 5 Watt.' : v === 5 ? 'Das ist eine Stunde. Der Tag hat 24.' : null,
          ok: `${Z('5 W · 24 h = 120 Wh')}. Im Jahr sind das ${Z('120 Wh · 365 ≈ 44 kWh')}, nur für ein rotes Lämpchen. Ganz ausschalten spart Strom und Geld. Neue Fernseher dürfen im Standby nur noch 0,5 Watt brauchen, mit WLAN etwas mehr.` })
      },
      { id: 'o4c4', pts: 2,
        q: 'Was können Jugendliche selbst für Natur und Umwelt tun?',
        how: 'Pflanze Bäume.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine kahle Fläche; mit jedem Klick wächst ein Baum');
          s.append(sv('rect', { x: 0, y: 130, width: 420, height: 20, fill: '#5a4030' }));
          let n = 0; sbtn(ctx, 'Pflanzen', () => { if (n < 6) { baum(s, 50 + n * 64, 130, 1.1); n++; } ctx.cap(n >= 6 ? 'Viele kleine Schritte ergeben einen Wald.' : ''); });
          return s;
        },
        ui: Task.classify({ cats: ['wirksam und machbar', 'eher wirkungslos'],
          items: [{ t: 'bei einer Müllsammelaktion mitmachen', a: 0 }, { t: 'mit dem Rad statt mit dem Elterntaxi zur Schule', a: 0 }, { t: 'einen Nistkasten bauen und aufhängen', a: 0 }, { t: 'nur über andere schimpfen', a: 1 }, { t: 'einmal ein Umweltvideo liken', a: 1 }, { t: 'Licht brennen lassen, „weil es eh egal ist“', a: 1 }],
          ok: 'Viele Vereine bieten Jugendgruppen an, etwa der Bund Naturschutz oder der Landesbund für Vogel- und Naturschutz in Bayern.' })
      }
    ]
  },
  {
    block: 3, title: 'Mensch und Tier', sub: 'E8 4',
    steps: [
      { id: 'o4d1e', pts: 1, ein: 1,
        q: 'Was können nur Menschen, was können auch Tiere? Die Forschung hat hier viel Neues entdeckt.',
        how: 'Halt dem Tier den Spiegel hin.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Spiegel; davor ein Affe mit einem Farbfleck auf der Stirn, der sich im Spiegel betrachtet');
          s.append(sv('rect', { x: 260, y: 20, width: 100, height: 130, rx: 8, fill: '#9fc4ff', stroke: '#c8a060', 'stroke-width': 5 }));
          const affe = sv('g', {}); affe.append(sv('ellipse', { cx: 0, cy: 20, rx: 22, ry: 28, fill: '#6b4422' }), sv('circle', { cx: 0, cy: -20, r: 18, fill: '#6b4422' }), sv('ellipse', { cx: 0, cy: -16, rx: 11, ry: 9, fill: '#c8955a' })); s.append(affe); affe.setAttribute('transform', 'translate(160 100)');
          const fleck = sv('circle', { cx: 160, cy: 72, r: 4, fill: '#d94a4a', opacity: 0 }); s.append(fleck);
          sbtn(ctx, 'Spiegeltest', b => { b.disabled = true; fleck.setAttribute('opacity', 1); ctx.cap('Schimpansen, Elefanten und Elstern bemerken den Fleck an sich selbst.'); });
          return s;
        },
        ui: Task.classify({ cats: ['auch Tiere', 'nur der Mensch (soweit bekannt)'],
          items: [{ t: 'Schmerz empfinden', a: 0 }, { t: 'Werkzeuge benutzen', a: 0 }, { t: 'sich im Spiegel erkennen', a: 0 }, { t: 'eine Sprache mit Grammatik und Schrift', a: 1 }, { t: 'Gesetze und Verfassungen schreiben', a: 1 }, { t: 'über den eigenen Tod nachdenken und Gräber anlegen', a: 1 }],
          ok: 'Krähen biegen Drähte zu Haken, Schimpansen angeln mit Stöckchen nach Termiten. Im Spiegel erkennen sich nur wenige Arten. Die Grenze zwischen Mensch und Tier ist weniger scharf, als man lange dachte.' })
      },
      { id: 'o4d1', pts: 2,
        q: 'Der Philosoph Jeremy Bentham schrieb 1789 sinngemäß: Die Frage ist nicht, ob Tiere denken oder sprechen können, sondern ob sie leiden können. Peter Singer nennt es „Speziesismus“, wenn man Leiden nur deshalb geringer achtet, weil es ein Tier betrifft. Was folgt daraus?',
        how: 'Stell ein, wie viel das Leid des Tieres zählt.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Waage; auf der einen Seite ein Mensch, auf der anderen ein Schwein, beide mit einem Schmerzzeichen. Ein Regler legt fest, wie viel das Leid des Tieres zählt');
          s.append(sv('path', { d: 'M210 70V150M170 150H250', stroke: '#c8a060', 'stroke-width': 4 }));
          const balken = sv('path', { d: 'M90 70H330', stroke: '#c8a060', 'stroke-width': 4 }); s.append(balken);
          const L = sv('g'), R = sv('g'); L.append(figurErw(s, 92, 70, '#ffc52e', 0.85));
          R.append(sv('ellipse', { cx: 330, cy: 56, rx: 22, ry: 13, fill: '#ff9fb8' }), sv('circle', { cx: 350, cy: 50, r: 8, fill: '#ff9fb8' }), sv('path', { d: 'M324 26l6 8 6 -8', stroke: '#d94a4a', 'stroke-width': 3, fill: 'none' }));
          L.append(sv('path', { d: 'M112 16l6 8 6 -8', stroke: '#d94a4a', 'stroke-width': 3, fill: 'none' })); s.append(L, R);
          const set = v => { const d = 1.6 * (10 - v); balken.setAttribute('transform', `rotate(${(-Math.atan2(d, 120) * 180 / Math.PI).toFixed(2)} 210 70)`); L.setAttribute('transform', `translate(0 ${d})`); R.setAttribute('transform', `translate(0 ${-d})`); ctx.cap(v === 0 ? 'Zählt nur das Leid des Menschen, kippt die Waage.' : v === 10 ? 'Gleiches Leiden, gleiches Gewicht: So sieht es Singer.' : ''); };
          slider(ctx, { label: 'Leid des Tieres', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'zählt nicht' : v === 10 ? 'zählt gleich viel' : 'zählt ein wenig', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer Tieren Leid zufügt, braucht dafür moralisch gute Gründe.', ok: 1 }, { t: 'Tiere sind Sachen, mit denen man machen kann, was man will.', fb: 'Das Grundgesetz nennt seit 2002 ausdrücklich den Tierschutz als Staatsziel (Art. 20a).' }, { t: 'Tiere und Menschen sind in jeder Hinsicht gleich.', fb: 'Singer fordert nicht Gleichheit in allem, sondern dass gleiches Leiden gleich zählt.' }],
          ok: 'Andere Philosophen widersprechen Singer: Menschen hätten durch Vernunft und Verantwortung einen besonderen Rang. Über den moralischen Status von Tieren wird bis heute gestritten.' })
      },
      { id: 'o4d2', pts: 2,
        q: 'In Deutschland stammt der größte Teil des Fleisches aus Massentierhaltung. Was kann jeder beim Einkauf tun?',
        how: 'Gib den Tieren mehr Platz.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Stall, in dem viele Tiere dicht gedrängt stehen; mit dem Regler bekommen sie mehr Platz und Auslauf');
          s.append(sv('rect', { x: 20, y: 30, width: 380, height: 120, fill: '#5a4a3a' }));
          const T = []; for (let i = 0; i < 12; i++) { const g = sv('g', {}); g.append(sv('ellipse', { cx: 0, cy: 0, rx: 16, ry: 9, fill: '#ff9fb8' }), sv('circle', { cx: 14, cy: -4, r: 6, fill: '#ff9fb8' })); s.append(g); T.push(g); }
          const set = v => { const k = v / 4; T.forEach((g, i) => { const x = lerp(160 + (i % 4) * 22, 60 + (i % 4) * 90, k), y = lerp(70 + Math.floor(i / 4) * 18, 60 + Math.floor(i / 4) * 34, k); g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }); ctx.cap(v === 0 ? 'Stufe 1: nur der gesetzliche Mindeststandard.' : v === 4 ? 'Höchste Stufe: viel Platz und Auslauf.' : ''); };
          slider(ctx, { label: 'Haltungsstufe', min: 0, max: 4, step: 1, value: 0, fmt: v => 'Stufe ' + (v + 1), on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Auf die Haltungskennzeichnung achten und seltener Fleisch kaufen.', ok: 1 }, { t: 'Nichts, darüber entscheiden nur die Bauern und die Supermärkte.', fb: 'Was gekauft wird, bestimmt mit, was erzeugt wird.' }, { t: 'Immer das billigste Fleisch kaufen.', fb: 'Sehr billiges Fleisch bezahlen oft die Tiere mit wenig Platz und Auslauf.' }],
          ok: 'Viele Landwirte würden ihre Tiere gern besser halten. Das kostet aber Geld, und das geht nur, wenn Käufer bereit sind, es zu zahlen.' })
      },
      { id: 'o4d3', pts: 2,
        q: 'Für Tierversuche gilt der Grundsatz der „3 R“. Ordne zu.',
        how: 'Tippe auf die drei Schalter.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Schalter mit dem Buchstaben R');
          const N = [['Replace', 'Replace heißt ersetzen. Was könnte man statt Tieren nehmen?'], ['Reduce', 'Reduce heißt verringern. Wie viele Tiere braucht ein Versuch wirklich?'], ['Refine', 'Refine heißt verbessern. Was lässt sich für die Tiere besser machen?']];
          const SB = []; [100, 210, 320].forEach((x, i) => { const b = sv('rect', { x: x - 34, y: 40, width: 68, height: 68, rx: 12, fill: '#1b1070', stroke: FARB[i + 1], 'stroke-width': 3 }); SB.push(b); s.append(b); tx(s, x, 86, 'R', 'big'); const l = tx(s, x, 134, N[i][0], 'sm'); l.style.opacity = 0; const r = sv('rect', { x: x - 38, y: 36, width: 76, height: 76, fill: 'transparent' }); s.append(r); tap(r, () => { SB.forEach(q => q.setAttribute('fill', '#1b1070')); b.setAttribute('fill', '#2a3a6a'); l.style.opacity = 1; ctx.cap(N[i][1]); }, N[i][0]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Replace (ersetzen)', 'Zellkulturen oder Computermodelle statt Tiere'], ['Reduce (verringern)', 'so wenige Tiere wie möglich'], ['Refine (verbessern)', 'Leiden der Tiere so gering wie möglich halten']],
          ok: 'Tierversuche müssen in Deutschland von einer Behörde genehmigt oder ihr angezeigt werden. Für Kosmetik sind sie in der EU verboten; seit 2013 darf auch neu an Tieren getestete Kosmetik nicht mehr verkauft werden. Für Medikamente wird um ihren Nutzen weiter gerungen.' })
      },
      { id: 'o4d4', pts: 2,
        q: 'Haustiere: Was ist artgerecht, was nicht?',
        how: 'Richte den Käfig ein.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Kaninchengehege; erst klein und leer, dann groß mit einem zweiten Kaninchen, Heu und Versteck');
          const geh = sv('rect', { x: 150, y: 60, width: 120, height: 70, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 3 }); s.append(geh);
          const kan = (x) => { const g = sv('g', {}); g.append(sv('ellipse', { cx: x, cy: 110, rx: 14, ry: 10, fill: '#c8b4a0' }), sv('path', { d: `M${x + 8} 102l2 -14 4 0 -2 14`, fill: '#c8b4a0' })); s.append(g); return g; };
          kan(200); const k2 = kan(260); k2.setAttribute('opacity', 0); const haus = sv('rect', { x: 80, y: 96, width: 30, height: 24, fill: '#8a5a2c', opacity: 0 }); s.append(haus);
          sbtn(ctx, 'Einrichten', b => { b.disabled = true; geh.setAttribute('x', 60); geh.setAttribute('width', 300); k2.setAttribute('opacity', 1); haus.setAttribute('opacity', 1); ctx.cap('Viel Platz, ein Versteck und ein Artgenosse.'); });
          return s;
        },
        ui: Task.classify({ cats: ['artgerecht', 'nicht artgerecht'],
          items: [{ t: 'Kaninchen zu zweit mit viel Auslauf', a: 0 }, { t: 'Hund täglich lange Gassi führen', a: 0 }, { t: 'Betreuung für die Urlaubszeit planen', a: 0 }, { t: 'ein einzelnes Kaninchen im kleinen Käfig', a: 1 }, { t: 'ein Goldfisch im Glas', a: 1 }, { t: 'ein Tier verschenken, ohne dass jemand Zeit dafür hat', a: 1 }],
          ok: 'Ein Haustier ist kein Spielzeug. Wer eines hält, übernimmt Verantwortung für viele Jahre.' })
      }
    ]
  }
);