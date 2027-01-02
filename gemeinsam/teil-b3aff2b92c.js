'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 0, title: 'Hinduismus', sub: 'E9 1',
    steps: [
      { id: 'p1a1e', pts: 1, ein: 1,
        q: 'Ein altes indisches Gleichnis: In der Dämmerung sieht ein Wanderer eine Schlange auf dem Weg und erschrickt. Als es hell wird, merkt er: Es ist nur ein Seil. Was will das Gleichnis sagen?',
        how: 'Lass es hell werden.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Weg in der Dämmerung, darauf etwas Gewundenes; mit mehr Licht zeigt sich: ein Seil');
          const himmel = sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#0c0640' }); s.append(himmel, sv('path', { d: 'M0 120Q210 100 420 124V170H0Z', fill: '#4a3a2a' }));
          const seil = sv('path', { d: 'M150 140C170 126 190 150 210 136S250 124 268 138', stroke: '#c8a060', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }); s.append(seil);
          const kopf = sv('ellipse', { cx: 272, cy: 136, rx: 7, ry: 5, fill: '#5a6a3a' }); s.append(kopf);
          figurSeite(s, 84, 142, '#ff8a4c', 1.2, 'steht', { bau: 'mann', pose: { sp: [-6, -6, 0], head: -6 } });
          const set = v => { const k = v / 10; himmel.setAttribute('fill', k > 0.5 ? '#6a9ad6' : '#0c0640'); seil.setAttribute('stroke', k > 0.5 ? '#c8a060' : '#4f5a3a'); kopf.setAttribute('opacity', k > 0.5 ? 0 : 1); ctx.cap(k > 0.5 ? 'Nur ein Seil. Die Angst kam vom falschen Sehen.' : 'In der Dämmerung: eine Schlange?'); };
          slider(ctx, { label: 'Licht', min: 0, max: 10, step: 1, value: 0, fmt: v => v > 5 ? 'hell' : 'Dämmerung', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wir halten oft für wirklich, was nur Schein ist.', ok: 1 }, { t: 'Man soll nachts nicht wandern, das ist zu gefährlich.', fb: 'Es geht nicht um Vorsicht, sondern um das Sehen.' }, { t: 'Schlangen sind harmlos.', fb: 'Die Schlange gab es gar nicht. Das ist der Punkt.' }],
          ok: 'Im Hinduismus heißt diese Täuschung Maya, der Schleier der Welt. Die Weisheit soll ihn lüften und zeigen, was wirklich ist.' })
      },
      { id: 'p1a1', pts: 2,
        q: 'Ordne die Grundbegriffe des Hinduismus zu.',
        how: 'Dreh das Rad der Wiedergeburten.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Kreis aus Geburt, Leben, Tod und neuer Geburt; ein Pfeil führt aus dem Kreis heraus ins Licht');
          const st = [['Geburt', -90], ['Leben', 0], ['Tod', 90], ['neue Geburt', 180]];
          s.append(sv('circle', { cx: 170, cy: 90, r: 58, fill: 'none', stroke: '#5b6788', 'stroke-width': 3, 'stroke-dasharray': '6 6' }));
          st.forEach(([n, a]) => { const r = a * Math.PI / 180; s.append(sv('circle', { cx: 170 + 58 * Math.cos(r), cy: 90 + 58 * Math.sin(r), r: 7, fill: '#a58bff' })); tx(s, 170 + 100 * Math.cos(r), 94 + 76 * Math.sin(r), n, 'sm'); });
          const p = sv('circle', { r: 9, fill: '#ffc52e' }); s.append(p);
          const aus = sv('path', { d: 'M228 90C280 90 300 60 360 50', stroke: '#ffc52e', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '5 5', opacity: 0.25 }); s.append(aus, sv('circle', { cx: 372, cy: 46, r: 16, fill: glowDef(s, '#fff4c8', gid('mo')) }));
          tx(s, 372, 80, 'Moksha', 'y sm');
          let w = -Math.PI / 2; const lage = () => { p.setAttribute('cx', (170 + 58 * Math.cos(w)).toFixed(1)); p.setAttribute('cy', (90 + 58 * Math.sin(w)).toFixed(1)); }; lage();
          let n = 0; sbtn(ctx, 'Weiterdrehen', () => { n++; play(ctx, 0.8, k => { w += Math.PI / 2 / 48; lage(); }, () => { if (n >= 4) { aus.setAttribute('opacity', 1); ctx.cap('Ziel ist nicht ein besseres nächstes Leben, sondern die Befreiung aus dem Kreislauf.'); } else ctx.cap('Samsara: immer wieder geboren werden.'); }); });
          return s;
        },
        ui: Task.match({ pairs: [['Samsara', 'Kreislauf von Geburt, Tod und Wiedergeburt'], ['Karma', 'Taten wirken nach und prägen das nächste Leben'], ['Dharma', 'Pflicht und rechte Ordnung des Lebens'], ['Moksha', 'Befreiung aus dem Kreislauf'], ['Atman', 'das innerste, unvergängliche Selbst'], ['Brahman', 'die eine göttliche Wirklichkeit hinter allem']],
          ok: 'Diese sechs Begriffe tragen das hinduistische Weltbild. Sie stammen aus den Veden und Upanishaden, Schriften, die teils über 2500 Jahre alt sind.' })
      },
      { id: 'p1a2', pts: 2,
        q: 'In einer Upanishad lässt ein Vater seinen Sohn Salz in Wasser legen. Am nächsten Morgen ist das Salz verschwunden, und doch schmeckt jeder Schluck salzig. Der Vater sagt: „Das bist du.“ Was meint er?',
        how: 'Lös das Salz auf.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Glas Wasser; ein Salzkristall löst sich auf und verteilt sich überall');
          s.append(sv('path', { d: 'M170 40V150H250V40', stroke: '#9fc4ff', 'stroke-width': 3, fill: 'none' }));
          const wasser = sv('rect', { x: 172, y: 70, width: 76, height: 78, fill: '#3a6ab8', opacity: 0.6 }); s.append(wasser);
          const kr = sv('rect', { x: 200, y: 128, width: 18, height: 18, fill: '#eef2fb', transform: 'rotate(10 209 137)' }); s.append(kr);
          const P = []; const r = RND(9); for (let i = 0; i < 40; i++) { const c = sv('circle', { cx: 209, cy: 137, r: 1.4, fill: '#eef2fb', opacity: 0 }); s.append(c); P.push([c, 176 + r() * 68, 74 + r() * 70]); }
          tx(s, 90, 80, 'Atman', 'y'); tx(s, 90, 100, 'das Selbst', 'dim sm'); tx(s, 330, 80, 'Brahman', 'y'); tx(s, 330, 100, 'das Ganze', 'dim sm');
          const set = v => { const k = v / 10; kr.setAttribute('opacity', (1 - k).toFixed(2)); P.forEach(([c, x, y]) => { c.setAttribute('cx', lerp(209, x, k).toFixed(1)); c.setAttribute('cy', lerp(137, y, k).toFixed(1)); c.setAttribute('opacity', k.toFixed(2)); }); ctx.cap(v === 10 ? 'Unsichtbar, aber überall: „Das bist du.“' : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v ? v + ' Stunden' : 'eben hineingelegt', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Selbst (Atman) ist eins mit dem Göttlichen (Brahman).', ok: 1 }, { t: 'Der Sohn soll weniger Salz essen.', fb: 'Das Salz ist ein Bild. Wofür steht das Wasser, das überall salzig ist?' }, { t: 'Jeder Mensch ist im Innersten allein und getrennt von allem.', fb: 'Das Gleichnis sagt das Gegenteil: Das Getrennte ist in Wahrheit verbunden.' }],
          ok: 'Nach der Chandogya-Upanishad. Der Satz „Das bist du“ (tat tvam asi) gehört zu den bekanntesten Sätzen indischer Philosophie.' })
      },
      { id: 'p1a3', pts: 2,
        q: 'Nach hinduistischer Lehre ist Karma wie Saat und Ernte. Welche Taten bringen nach dieser Lehre gutes, welche schlechtes Karma?',
        how: 'Säe und schau, was wächst.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Mensch geht über den Acker und streut Samen aus der Hand; daraus wachsen Pflanzen, manche mit Blüten, manche mit Dornen');
          s.append(sv('rect', { x: 0, y: 130, width: 420, height: 40, fill: '#5a3a22' }));
          const X = [90, 150, 210, 270, 330], P = X.map((x, i) => { const g = sv('g', { opacity: 0 }), gut = i % 2 === 0; g.append(sv('path', { d: `M${x} 132V${gut ? 84 : 94}`, stroke: '#4f8f3f', 'stroke-width': 3 })); if (gut) g.append(sv('circle', { cx: x, cy: 80, r: 9, fill: '#ffc52e' }), sv('circle', { cx: x, cy: 80, r: 4, fill: '#ff8a4c' })); else g.append(sv('path', { d: `M${x} 100l-8 -6M${x} 110l8 -6M${x} 120l-8 -6`, stroke: '#8a5a2c', 'stroke-width': 2.5 })); s.append(g); return g; });
          const saat = sv('g', {}); s.append(saat); const f = figurSeite(s, 0, 0, '#5fd17a', 1.6, 'geht'); gegen(f, sv('path', { d: 'M4 -24Q8 -26 12 -24L13.5 -15Q8 -11.5 2.6 -15Z', fill: '#c8a87a' }));
          const set = k => { const x = lerp(40, 376, k), g = (x + 22 - 60) / 60, w = g - Math.floor(g), weg = k > 0 && k < 1, vor = weg ? Math.sin(Math.PI * Math.min(1, Math.max(0, (w - 0.2) / 0.6))) : 0, q = [10 + 5.5 * vor, -24 - 3 * vor]; f.setAttribute('transform', `translate(${x.toFixed(1)} 138) scale(1.6)`); greif(f, q, [8, -24]);
            saat.replaceChildren(); X.forEach((p, i) => { const h = 138 - 27 * 1.6, t = (x + 25 - p) / 40; if (k < 1 && t > 0 && t < 1) for (let j = 0; j < 4; j++) saat.append(sv('circle', { cx: (p - 2 + j * 3 + 6 * t).toFixed(1), cy: (h + (134 - h) * t * t).toFixed(1), r: 1.4, fill: '#ffe2a0' })); P[i].setAttribute('opacity', Math.max(0, Math.min(1, (x - p - 22) / 24)).toFixed(2)); }); }; set(0);
          sbtn(ctx, 'Säen', b => { b.disabled = true; play(ctx, 4.5, set, () => ctx.cap('Was man sät, das erntet man.')); });
          return s;
        },
        ui: Task.classify({ cats: ['gutes Karma', 'schlechtes Karma'],
          items: [{ t: 'einem Kranken helfen', a: 0 }, { t: 'ehrlich bleiben, auch wenn es Nachteile bringt', a: 0 }, { t: 'die eigene Pflicht gewissenhaft erfüllen', a: 0 }, { t: 'ein Tier quälen', a: 1 }, { t: 'jemanden betrügen', a: 1 }, { t: 'aus Neid einem anderen schaden', a: 1 }],
          ok: 'Karma ist keine Strafe von außen, sondern ein Gesetz von Ursache und Wirkung. Auch Gedanken und Absichten zählen dazu.' })
      },
      { id: 'p1a4', pts: 2,
        q: 'Die alte Lehre teilt die Gesellschaft in vier Stände (Varnas). Wer gehört wohin?',
        how: 'Tippe auf die Stufen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Treppe mit vier Stufen; unterhalb und außerhalb steht eine fünfte Gruppe');
          const N = ['Brahmanen', 'Kshatriyas', 'Vaishyas', 'Shudras'];
          N.forEach((n, i) => { const y = 40 + i * 30, x = 120 - i * 22; s.append(sv('rect', { x, y, width: 180 + i * 44, height: 28, fill: ['#e0b44a', '#c8955a', '#a8723c', '#8a5a2c'][i] })); tx(s, 210, y + 19, n, 'ink sm'); });
          s.append(sv('rect', { x: 322, y: 160, width: 80, height: 18, rx: 4, fill: '#3a3a4a', stroke: '#8f9cc0', 'stroke-dasharray': '4 3' })); tx(s, 362, 173, 'Dalits', 'sm');
          ['Brahmanen: die oberste der vier Stufen. In welchen Stand man gehörte, entschied die Geburt.', 'Kshatriyas: die zweite Stufe.', 'Vaishyas: die dritte Stufe.', 'Shudras: die unterste der vier Stufen.'].forEach((t, i) => tapZone(s, 120 - i * 22, 40 + i * 30, 180 + i * 44, 28, () => ctx.cap(t), N[i]));
          tapZone(s, 318, 152, 88, 28, () => ctx.cap('Wer außerhalb stand, galt als „unberührbar“. Das indische Grundgesetz verbietet seit 1950 jede Benachteiligung wegen der Kaste.'), 'Dalits');
          return s;
        },
        ui: Task.match({ pairs: [['Brahmanen', 'Priester und Gelehrte'], ['Kshatriyas', 'Krieger und Herrscher'], ['Vaishyas', 'Händler, Bauern, Handwerker'], ['Shudras', 'Diener und Arbeiter']],
          ok: 'Aus den vier Ständen wuchsen viele Tausend Kasten. Dass Herkunft über Lebenswege bestimmt, widerspricht der gleichen Würde aller Menschen. Der Dalit B. R. Ambedkar schrieb Indiens Verfassung mit, die das Unberührbarkeitswesen abschaffte. Im Alltag wirkt die Kaste trotzdem bis heute, etwa bei Heiraten.' })
      },
      { id: 'p1a5', pts: 2,
        q: 'Drei Wege führen nach hinduistischer Lehre zur Befreiung (Moksha). Welcher ist welcher?',
        how: 'Wähle einen Weg.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Drei Wege führen zu einem Berg mit leuchtendem Gipfel: einer über Felder, einer über Bücher, einer über einen Tempel');
          s.append(sv('path', { d: 'M150 160L280 40L410 160Z', fill: '#3a4a6a' }), sv('circle', { cx: 280, cy: 40, r: 14, fill: glowDef(s, '#fff4c8', gid('g')) }));
          const W = [['M10 170Q120 150 260 70', 'Tat'], ['M10 120Q140 110 270 60', 'Erkenntnis'], ['M10 70Q150 70 275 50', 'Hingabe']];
          const P = W.map(([d, n], i) => { const p = sv('path', { d, stroke: FARB[i], 'stroke-width': 4, fill: 'none', opacity: 0.45, 'stroke-dasharray': '7 5' }); s.append(p); tx(s, 60, [160, 112, 62][i], n, 'sm', 'start'); return p; });
          let i = 0; sbtn(ctx, 'Nächster Weg', () => { P.forEach((p, j) => p.setAttribute('opacity', j === i ? 1 : 0.3)); ctx.cap(['Karma-Marga: selbstlos handeln, ohne an den Lohn zu denken.', 'Jnana-Marga: durch Lernen und Nachdenken die Wahrheit erkennen.', 'Bhakti-Marga: liebende Hingabe an eine Gottheit, etwa an Krishna.'][i]); i = (i + 1) % 3; });
          return s;
        },
        ui: Task.match({ pairs: [['Weg der Tat (Karma-Marga)', 'die eigene Pflicht tun, ohne auf Lohn zu schielen'], ['Weg der Erkenntnis (Jnana-Marga)', 'Schriften studieren und meditieren'], ['Weg der Hingabe (Bhakti-Marga)', 'eine Gottheit lieben und verehren']],
          ok: 'Alle drei Wege stehen in der Bhagavad Gita, einer der wichtigsten Schriften des Hinduismus. Viele Gläubige verbinden sie.' })
      }
    ]
  },
  {
    block: 0, title: 'Buddhismus', sub: 'E9 1',
    steps: [
      { id: 'p1b1e', pts: 1, ein: 1,
        q: 'Der junge Prinz Siddhartha wächst im Palast auf, geschützt vor allem Leid. Bei Ausfahrten sieht er einen Greis, einen Kranken, einen Toten und einen Mönch. Danach verlässt er den Palast. Warum?',
        how: 'Öffne die vier Tore.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Palast mit vier Toren; hinter jedem Tor wird eine Begegnung sichtbar');
          s.append(sv('rect', { x: 20, y: 30, width: 380, height: 120, fill: '#5a3a5a' }), sv('path', { d: 'M10 30L210 6L410 30Z', fill: '#7a4a6a' }));
          const T = ['ein alter Mann', 'ein Kranker', 'ein Toter', 'ein Mönch'];
          const tore = T.map((n, i) => { const x = 40 + i * 92, g = sv('g', {}); s.append(sv('rect', { x, y: 60, width: 70, height: 90, fill: '#1a2448' })); g.append(sv('rect', { x, y: 60, width: 70, height: 90, fill: '#c8955a', stroke: '#8a5a2c', 'stroke-width': 2 })); s.append(g); return [g, x]; });
          const zeig = i => { const [g, x] = tore[i]; g.setAttribute('opacity', 0); const c = x + 35;
            if (i === 0) figurSeite(s, c, 148, '#9aa6c4', 1.15, 'steht', { hairC: '#d8d8d8', antik: { rock: '#d8ccb0', bart: '#e0e0e0', guertel: '#8a6a3a', borte: '#d8ccb0', erw: 1 }, pose: { sp: [10, 16, 26], neck: 10, head: 6 } });
            if (i === 1) figurSeite(s, c - 16, 148, '#8f9cc0', 1.15, 'sitzt', { antik: { rock: '#a8a08a', guertel: '#6a5a44', borte: '#a8a08a' }, pose: { sp: [-2, 4, 16], neck: 12, head: 12 } });
            if (i === 2) s.append(sv('rect', { x: x + 8, y: 132, width: 54, height: 14, rx: 3, fill: '#eef2fb' }), sv('path', { d: `M${x + 8} 132h54`, stroke: '#ffc52e', 'stroke-width': 2 }));
            if (i === 3) figurSeite(s, c, 148, '#ff8a4c', 1.15, 'steht', { hair: '', hairC: '#e3ad86', antik: { rock: '#e07a2a', umhang: '#c8601a', guertel: '#c8601a', borte: '#e07a2a' }, pose: { head: 6 } });
            tx(s, c, 52, T[i], 'sm'); };
          let n = 0; sbtn(ctx, 'Tor öffnen', b => { zeig(n++); if (n === 4) { b.disabled = true; ctx.cap('Alter, Krankheit und Tod treffen jeden. Der Mönch sucht einen Ausweg.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er will einen Weg finden, das Leid zu überwinden.', ok: 1 }, { t: 'Er langweilt sich im Palast.', fb: 'Es geht um mehr: Er hat zum ersten Mal Leid gesehen.' }, { t: 'Er will König eines anderen Landes werden.', fb: 'Er gibt Reichtum und Macht gerade auf.' }],
          ok: 'Nach der buddhistischen Überlieferung. Siddhartha Gautama lebte vor rund 2500 Jahren in Nordindien. Nach langer Suche wurde er unter einem Feigenbaum zum Buddha, dem „Erwachten“.' })
      },
      { id: 'p1b1', pts: 2,
        q: 'Der Buddha fasst seine Lehre in vier Sätzen zusammen, ähnlich wie ein Arzt: Befund, Ursache, Heilung, Behandlung. Bring die Vier Edlen Wahrheiten in die richtige Reihenfolge.',
        how: 'Geh die vier Schritte des Arztes.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Felder wie in einer Arztpraxis: Befund, Ursache, Heilung, Behandlung');
          const F = ['Befund', 'Ursache', 'Heilung', 'Behandlung'];
          const K = F.map((n, i) => { const g = sv('g', { opacity: 0.35 }); g.append(sv('rect', { x: 14 + i * 102, y: 40, width: 92, height: 70, rx: 10, fill: '#1b1070', stroke: FARB[i], 'stroke-width': 2 })); tx(g, 60 + i * 102, 70, (i + 1) + '.', 'y'); tx(g, 60 + i * 102, 94, n, 'sm'); s.append(g); return g; });
          let n = 0; sbtn(ctx, 'Nächster Schritt', b => { K[n].setAttribute('opacity', 1); n++; if (n === 4) { b.disabled = true; ctx.cap('Wie ein Arzt: erst erkennen, dann heilen.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('l', 'Das Leben ist von Leid geprägt.'), C('u', 'Ursache ist die Gier, das Anhaften.'), C('a', 'Wer die Gier überwindet, wird frei.'), C('w', 'Der Weg dahin ist der Achtfache Pfad.')], want: ['l', 'u', 'a', 'w'],
          ok: 'Das Ziel heißt Nirvana: das Verlöschen von Gier, Hass und Verblendung, und damit das Ende der Wiedergeburten.' })
      },
      { id: 'p1b2', pts: 2,
        q: 'Ein Schüler des Buddha meditiert so verbissen im Gehen, dass ihm die Füße bluten. Der Buddha fragt ihn: Wie klingt eine Laute, deren Saiten zu straff oder zu locker gespannt sind? Was will er ihm sagen?',
        how: 'Stimm die Saite.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Saite zwischen zwei Wirbeln; zu straff reißt sie, zu locker klingt sie nicht, in der Mitte schwingt sie schön');
          s.append(sv('circle', { cx: 60, cy: 80, r: 10, fill: '#8a5a2c' }), sv('circle', { cx: 360, cy: 80, r: 10, fill: '#8a5a2c' }));
          const saite = sv('path', { stroke: '#e0b44a', 'stroke-width': 2.5, fill: 'none' }), note = tx(s, 210, 140, '', 'y'); s.append(saite);
          let sp = 5, t = 0; const zeich = () => { const a = sp === 5 ? 10 * Math.sin(t * 20) : 0, durch = sp <= 1 ? 30 : 0; saite.setAttribute('d', sp >= 9 ? 'M70 80L180 74M240 86L350 80' : `M70 80Q210 ${80 + a + durch} 350 80`); };
          ctx.add({ tick(dt) { t += dt; zeich(); } });
          const set = v => { sp = v; note.textContent = v >= 9 ? 'gerissen' : v <= 1 ? 'kein Ton' : v === 5 ? '♪ klingt' : 'klingt schief'; ctx.cap(v === 5 ? 'Weder zu straff noch zu locker: der Mittlere Weg.' : ''); };
          slider(ctx, { label: 'Spannung', min: 0, max: 10, step: 1, value: 9, fmt: v => v + ' von 10', on: set }); set(9);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zum Ziel führt nur der Mittlere Weg zwischen den Extremen.', ok: 1 }, { t: 'Er soll Musiker werden.', fb: 'Die Laute ist ein Bild. Wofür steht die Spannung der Saite?' }, { t: 'Je härter man sich quält, desto schneller erreicht man das Ziel.', fb: 'Genau das bestreitet der Buddha. Er hatte es selbst versucht und fast nicht überlebt.' }],
          ok: 'Der Buddha hatte beides erlebt: Luxus im Palast und Hungern als Asket. Erleuchtet wurde er erst auf dem Weg dazwischen.' })
      },
      { id: 'p1b3', pts: 2,
        q: 'Der Achtfache Pfad hat drei Teile: Weisheit, rechtes Verhalten und Sammlung des Geistes. Ordne die acht Glieder zu.',
        how: 'Dreh das Rad.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Rad mit acht Speichen; jede Speiche trägt ein Glied des Pfades');
          const r = rad(s, 210, 90, 70, 8, '#e0b44a', 4);
          const N = ['Ansicht', 'Gesinnung', 'Rede', 'Handeln', 'Lebenserwerb', 'Anstrengung', 'Achtsamkeit', 'Sammlung'];
          const L = N.map((n, i) => { const a = i * Math.PI / 4 - Math.PI / 2 + Math.PI / 8; return tx(s, 210 + 128 * Math.cos(a), 94 + 84 * Math.sin(a), n, 'sm'); });
          let w = 0; sbtn(ctx, 'Drehen', () => play(ctx, 1, k => { r.setAttribute('transform', `rotate(${(w + 45 * k).toFixed(1)} 210 90)`); }, () => { w += 45; ctx.cap('Jedes Glied beginnt mit „rechte“: rechte Ansicht, rechte Rede …'); }));
          return s;
        },
        ui: Task.classify({ cats: ['Weisheit', 'Verhalten', 'Sammlung'],
          items: [{ t: 'rechte Ansicht', a: 0 }, { t: 'rechte Gesinnung', a: 0 }, { t: 'rechte Rede', a: 1 }, { t: 'rechtes Handeln', a: 1 }, { t: 'rechter Lebenserwerb', a: 1 }, { t: 'rechte Anstrengung', a: 2 }, { t: 'rechte Achtsamkeit', a: 2 }, { t: 'rechte Sammlung', a: 2 }],
          ok: 'Das Rad mit acht Speichen ist deshalb ein Zeichen des Buddhismus. Für Laien gelten dazu fünf Regeln: nicht töten, nicht stehlen, kein sexuelles Fehlverhalten, nicht lügen, keine Rauschmittel.' })
      },
      { id: 'p1b4', pts: 2,
        q: 'Der Buddhismus entstand als Reformbewegung im Hinduismus. Was gilt für welche Religion, was für beide?',
        how: 'Tippe auf die Bäume.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein großer Baum mit einem kräftigen Seitenzweig, der zu einem eigenen Baum wird');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2f5a3a' }), sv('path', { d: 'M150 150V70M150 110Q210 100 260 60', stroke: '#8a5a2c', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }));
          const A = sv('circle', { cx: 150, cy: 60, r: 44, fill: '#c86a3a', opacity: 0.85 }), B = sv('circle', { cx: 282, cy: 52, r: 42, fill: '#e0b44a', opacity: 0.85 }); s.append(A, B);
          tx(s, 150, 64, 'Hinduismus', 'ink sm'); tx(s, 282, 56, 'Buddhismus', 'ink sm');
          tap(A, () => ctx.cap('Hinduismus: viele Gottheiten, Veden, Kasten, das ewige Selbst (Atman).'), 'Hinduismus'); tap(B, () => ctx.cap('Buddhismus: kein Schöpfergott im Mittelpunkt, kein festes Selbst, Orden offen für alle Kasten.'), 'Buddhismus');
          return s;
        },
        ui: Task.classify({ cats: ['Hinduismus', 'Buddhismus', 'beide'],
          items: [{ t: 'Wiedergeburt und Karma', a: 2 }, { t: 'Ständeordnung gilt als religiös begründet', a: 0 }, { t: 'Es gibt kein unvergängliches Selbst.', a: 1 }, { t: 'Verehrung vieler Gottheiten', a: 0 }, { t: 'Das Ziel heißt Nirvana.', a: 1 }, { t: 'Meditation als Weg zur Befreiung', a: 2 }],
          ok: 'Heute leben die meisten Buddhisten nicht in Indien, sondern in Ost- und Südostasien, etwa in Thailand, Myanmar und Japan. In Indien sind etwa vier von fünf Menschen Hindus.' })
      }
    ]
  },
  {
    block: 0, title: 'Ethik im Vergleich und gelebter Glaube', sub: 'E9 1',
    steps: [
      { id: 'p1c1e', pts: 1, ein: 1,
        q: 'Im indischen Epos Mahabharata heißt es sinngemäß: Füge anderen nichts zu, was dir selbst wehtun würde. Wo findest du denselben Gedanken noch?',
        how: 'Tippe auf die Schriftrollen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Fünf Schriftrollen aus verschiedenen Religionen; antippen zeigt, was in jeder sinngemäß steht');
          const R = ['Mahabharata', 'Buddha', 'Tora', 'Evangelium', 'Hadith'], P = [];
          const T = ['Mahabharata (Hinduismus): Füge anderen nichts zu, was dir selbst wehtun würde.', 'Buddha, sinngemäß: Verletze andere nicht mit dem, was dich selbst verletzt.', 'Tora (Judentum): Liebe deinen Nächsten wie dich selbst. Wenig später gilt das ausdrücklich auch für Fremde.', 'Evangelium (Christentum): Was ihr von anderen erwartet, das tut auch ihnen.', 'Hadith (Islam), sinngemäß: Keiner glaubt wirklich, solange er seinem Bruder nicht wünscht, was er sich selbst wünscht. Viele Gelehrte verstehen „Bruder“ als Glaubensbruder.'];
          R.forEach((n, i) => { const x = 20 + i * 80, g = sv('g', {}), blatt = sv('rect', { x, y: 40, width: 66, height: 80, rx: 4, fill: '#efe2c0', stroke: '#b89a5a', 'stroke-width': 1.5 }); P.push(blatt); g.append(blatt, sv('rect', { x: x - 4, y: 34, width: 74, height: 8, rx: 4, fill: '#c8a060' }), sv('rect', { x: x - 4, y: 118, width: 74, height: 8, rx: 4, fill: '#c8a060' })); for (let j = 0; j < 4; j++) g.append(sv('path', { d: `M${x + 10} ${58 + j * 14}h46`, stroke: '#8a6a3a', 'stroke-width': 1.5, opacity: 0.6 })); tx(g, x + 33, 146, n, 'sm'); s.append(g); tap(g, () => { P.forEach(p => { p.setAttribute('stroke', '#b89a5a'); p.setAttribute('stroke-width', 1.5); }); blatt.setAttribute('stroke', '#ffc52e'); blatt.setAttribute('stroke-width', 4); ctx.cap(T[i]); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'In fast allen Religionen, als Goldene Regel.', ok: 1 }, { t: 'Nur im Hinduismus.', fb: 'Tippe auf die anderen Rollen. Der Gedanke kehrt überall wieder.' }, { t: 'Nirgends sonst, das ist eine indische Besonderheit.', fb: 'Gerade diese Regel verbindet die Religionen.' }],
          ok: 'Die Goldene Regel ist eine Brücke zwischen den Religionen, auch zwischen Ost und West. Sie gilt auch ohne Religion: Jeder kann sie mit der Vernunft einsehen.' })
      },
      { id: 'p1c1', pts: 2,
        q: 'Vergleiche die fünf buddhistischen Sittenregeln mit den Zehn Geboten von Judentum und Christentum. Was steht wo?',
        how: 'Tippe auf die Tafeln und auf den Lotos.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Zwei steinerne Tafeln und daneben eine Hand voll Lotosblätter mit fünf Regeln');
          const t = sv('g', {}); [120, 178].forEach(x => t.append(sv('path', { d: `M${x - 26} 140V50a26 26 0 0 1 52 0V140Z`, fill: '#9aa6c4', stroke: '#5b6788', 'stroke-width': 2 }))); s.append(t);
          for (let i = 0; i < 5; i++) { s.append(sv('path', { d: `M${108} ${62 + i * 16}h24M${166} ${62 + i * 16}h24`, stroke: '#5058b0', 'stroke-width': 2 })); }
          tx(s, 149, 160, 'Zehn Gebote', 'sm');
          lotos(s, 300, 120, 1.3, '#ff9fd0'); tx(s, 300, 160, 'Fünf Regeln', 'sm');
          const rt = sv('rect', { x: 86, y: 20, width: 126, height: 146, fill: 'transparent' }), rl = sv('rect', { x: 250, y: 60, width: 100, height: 106, fill: 'transparent' }); s.append(rt, rl);
          tap(rt, () => ctx.cap('Zehn Gebote, kurz: nur ein Gott, Gottes Namen achten, den Ruhetag heiligen, Eltern ehren, nicht töten, nicht ehebrechen, nicht stehlen, nicht lügen, nichts Fremdes begehren.'), 'Zehn Gebote');
          tap(rl, () => ctx.cap('Fünf buddhistische Regeln, kurz: nicht töten, nicht stehlen, kein sexuelles Fehlverhalten, nicht lügen, keine Rauschmittel.'), 'Fünf Regeln');
          return s;
        },
        ui: Task.classify({ cats: ['in beiden', 'nur in den Zehn Geboten', 'nur in den fünf Regeln'],
          items: [{ t: 'nicht töten', a: 0 }, { t: 'nicht stehlen', a: 0 }, { t: 'nicht lügen', a: 0 }, { t: 'den Ruhetag heiligen', a: 1 }, { t: 'Vater und Mutter ehren', a: 1 }, { t: 'keine Rauschmittel nehmen', a: 2 }],
          ok: 'Im Hinduismus und Buddhismus gilt das Gebot der Gewaltlosigkeit (Ahimsa) für alle Lebewesen, auch für Tiere. Deshalb leben viele Gläubige vegetarisch.' })
      },
      { id: 'p1c2', pts: 2,
        q: 'Gott spricht zu einem Menschen, oder ein Mensch erfährt im Innersten die Einheit mit allem: Offenbarung oder Mystik?',
        how: 'Tippe auf die beiden Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Links fällt ein Lichtstrahl von oben auf einen Berg; rechts sitzt eine Person in sich gekehrt, Licht strahlt von innen');
          const l = sv('g', {}); l.append(sv('path', { d: 'M20 160L110 70L200 160Z', fill: '#4a4a6a' }), sv('path', { d: 'M110 0L96 70H124Z', fill: '#ffe9a0', opacity: 0.6 })); s.append(l); figur(l, 112, 74, '#ff8a4c', 0.6); tx(s, 62, 20, 'von außen', 'y sm');
          const r = sv('g', {}); r.append(sv('circle', { cx: 310, cy: 112, r: 46, fill: glowDef(s, '#fff4c8', gid('i')) })); s.append(r); figurSeite(r, 300, 152, '#a58bff', 1.5, 'sitzt', { pose: { sp: [-1, 0, 2], ankleF: 16, ankleB: 20, wristF: [12, -18], wristB: [10, -18], head: 8 } }); tx(s, 310, 20, 'von innen', 'y sm');
          tap(l, () => ctx.cap('Offenbarung: Gott teilt sich mit, etwa am Sinai oder im Koran.'), 'Offenbarung'); tap(r, () => ctx.cap('Mystik: Erfahrung der Einheit, oft in Stille und Versenkung.'), 'Mystik');
          return s;
        },
        ui: Task.classify({ cats: ['Offenbarung', 'Mystik'],
          items: [{ t: 'Mose empfängt am Sinai die Gebote.', a: 0 }, { t: 'Der Koran gilt Muslimen als Gottes Wort an Mohammed.', a: 0 }, { t: 'Buddha erwacht in der Meditation.', a: 1 }, { t: 'Der Ordensmann Meister Eckhart sucht Gott im Grund der Seele.', a: 1 }, { t: 'Sufis tanzen, um mit Gott eins zu werden.', a: 1 }, { t: 'Propheten verkünden, was Gott ihnen aufgetragen hat.', a: 0 }],
          ok: 'Die abrahamitischen Religionen gründen vor allem auf Offenbarung, die indischen eher auf innerer Erfahrung. Mystik gibt es aber in allen Religionen.' })
      },
      { id: 'p1c3', pts: 2,
        q: 'Gebet und Meditation sehen manchmal ähnlich aus. Worin liegt der Unterschied?',
        how: 'Atme mit.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Kreis, der langsam größer und kleiner wird wie ein ruhiger Atem; daneben eine sitzende Person');
          const k = sv('circle', { cx: 270, cy: 85, r: 30, fill: 'none', stroke: '#9fc4ff', 'stroke-width': 3 }), t = tx(s, 270, 90, 'ein', 'b'); s.append(k);
          figurSeite(s, 96, 152, '#5fd17a', 1.6, 'sitzt', { pose: { sp: [-1, 0, 3], ankleF: 17, ankleB: 21, wristF: [12, -18], wristB: [10, -18], head: 6 } });
          let tt = 0; ctx.add({ tick(dt) { tt += dt; const p = REDUCED ? 0.5 : (Math.sin(tt * Math.PI / 4) + 1) / 2; k.setAttribute('r', (28 + 36 * p).toFixed(1)); t.textContent = Math.cos(tt * Math.PI / 4) > 0 ? 'ein' : 'aus'; } });
          ctx.cap('Vier Sekunden ein, vier Sekunden aus.');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beten wendet sich an Gott, Meditieren nach innen.', ok: 1 }, { t: 'Beten macht man im Stehen, Meditieren im Sitzen.', fb: 'Die Haltung ist nicht entscheidend. Es geht um die Richtung.' }, { t: 'Es gibt keinen Unterschied.', fb: 'Es gibt Überschneidungen, aber einen deutlichen Unterschied in der Richtung.' }],
          ok: 'Auch das Christentum kennt stilles, meditatives Gebet. Und Achtsamkeitsübungen aus dem Buddhismus nutzen heute viele Menschen ohne Religion, etwa gegen Stress.' })
      },
      { id: 'p1c4', pts: 2,
        q: 'Der Hinduismus prägt den Alltag in Indien. Was gehört wozu?',
        how: 'Zünde die Lichter an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine nächtliche Straße in Indien; zum Lichterfest werden viele kleine Öllampen angezündet');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#0c0640' }), sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#3a2a2a' }));
          [[40, 70], [150, 50], [270, 60]].forEach(([x, y], i) => s.append(sv('rect', { x, y, width: 90, height: 140 - y, fill: ['#6a3a5a', '#5a4a3a', '#3a4a6a'][i] }), sv('rect', { x: x + 30, y: y + 20, width: 28, height: 30, fill: '#ffd98a', opacity: 0.25 })));
          const L = []; for (let i = 0; i < 14; i++) { const x = 20 + i * 28, g = sv('g', {}); g.append(sv('path', { d: `M${x - 7} 140q7 8 14 0Z`, fill: '#c8704a' })); const fl = sv('path', { d: `M${x} 138c-3 -4 -2 -9 0 -12c2 3 3 8 0 12Z`, fill: '#ffc52e', opacity: 0 }); g.append(fl); s.append(g); L.push(fl); }
          figur(s, 356, 160, '#ff8a4c', 1.4, { hair: 'lang', hairC: '#1a1410', skin: '#b5835a' }); figurSeite(s, 210, 162, '#e0b44a', 1.4, 'geht', { skin: '#8d5a3b', hairC: '#1a1410' });
          sbtn(ctx, 'Anzünden', b => { b.disabled = true; L.forEach((f, i) => ctx.later(() => f.setAttribute('opacity', 1), REDUCED ? 0 : i * 120)); ctx.cap('Diwali, das Lichterfest: Das Licht besiegt die Dunkelheit.'); });
          return s;
        },
        ui: Task.match({ pairs: [['Diwali', 'Lichterfest im Herbst, Familien zünden Öllampen an'], ['Ganges', 'heiliger Fluss, in Varanasi baden Pilger darin'], ['Kuh', 'gilt als heilig, in vielen Bundesstaaten ist das Schlachten verboten'], ['Namaste', 'Gruß mit einer leichten Verbeugung: Ich verneige mich vor dir']],
          ok: 'Religion ist in Indien Teil des Alltags: im Gruß, im Essen, im Kalender. Viele Hindus essen kein Fleisch, aus Achtung vor allem Lebendigen.' })
      }
    ]
  }
);