BLOCKS = ['Was hast du erlebt?', 'Freizeit und Verein', 'Wohnen und Nachbarn', 'Feste im Jahreskreis', 'Wetter und Jahreszeiten', 'Märchen und Sagen', 'Nachrichten schreiben'];
function HERO(host) { heroWoerter(host, [['handy', 'der Chat'], ['brief', 'die E-Mail'], ['geschenk', 'die Einladung'], ['herz', 'Liebe Grüße'], ['stift', 'schreiben']], 'Locker oder höflich: Wem schreibst du?', { oben: '#2a3a6a', unten: '#a8b8d8' }); }
const ROAD_ALL = [];
/* Bildschirm mit Nachricht; zeilen: Liste; liefert die Textelemente */
function nachricht(s, x, y, w, h, kopf, zeilen, farbe = '#eef2fb') { const g = sv('g', {}); g.append(sv('rect', { x, y, width: w, height: h, rx: 8, fill: farbe, stroke: '#9aa7c7', 'stroke-width': 1.5 }), sv('rect', { x, y, width: w, height: 20, rx: 8, fill: '#2d5fb4' })); const k = tx(g, x + 10, y + 14, kopf, '', 'start'); k.setAttribute('style', 'font:700 11px var(--f-body);fill:#fff'); const T = zeilen.map((z, i) => { const t = tx(g, x + 10, y + 38 + i * 17, z, 'ink', 'start'); t.setAttribute('style', 'font:600 12.5px var(--f-body);fill:#1a2340'); return t; }); s.append(g); g.T = T; return g; }

const ALLCOURSE = [
  {
    block: 6, title: 'Locker oder höflich?', sub: 'A2 7',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Du schreibst deiner Lehrerin eine E-Mail. Wie beginnst du?',
        how: 'Tippe auf die beiden Nachrichten.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Links ein Chat an eine Freundin, rechts eine E-Mail an eine Lehrerin');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          const a = nachricht(s, 14, 16, 186, 128, 'Chat · Lea', ['Hi Lea!', 'Kommst du heute mit', 'ins Schwimmbad?', 'Bis später!']);
          const b = nachricht(s, 220, 16, 186, 128, 'E-Mail · Frau Berger', ['?', 'ich habe eine Frage', 'zur Hausaufgabe.', 'Mit freundlichen Grüßen']);
          ctx.reveal = () => { b.T[0].textContent = 'Sehr geehrte Frau Berger,'; };
          tap(a, () => sag('Hi Lea! Kommst du heute mit ins Schwimmbad? Bis später!'), 'Chat');
          tap(b, () => sag('Ich habe eine Frage zur Hausaufgabe. Mit freundlichen Grüßen.'), 'E-Mail');
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Sehr geehrte Frau Berger,', ok: 1 }, { t: 'Hi Berger!', fb: 'So schreibt man nur Freunden, und dann mit dem Vornamen.' }, { t: 'Hey du,', fb: 'Das ist zu locker für eine Lehrerin.' }],
          ok: 'Höflich beginnt man mit „Sehr geehrte Frau …,“ oder „Sehr geehrter Herr …,“. Danach schreibt man klein weiter.' })
      },
      { id: 'a1', pts: 2,
        q: 'Locker (an Freunde) oder höflich (an Erwachsene, Ämter, Firmen)?',
        how: 'Tippe noch einmal auf die Nachrichten und hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Zwei Briefumschläge: einer bunt mit Herz, einer schlicht mit Stempel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 120, fill: '#121a36' }));
          const A = ding(s, 'brief', 120, 60, 1.6), B = ding(s, 'brief', 300, 60, 1.6); ding(s, 'herz', 140, 64, 0.35); s.append(sv('circle', { cx: 326, cy: 46, r: 9, fill: 'none', stroke: '#c0304a', 'stroke-width': 2 }));
          tap(A, () => sag('Liebe Mia, … Viele Grüße'), 'locker'); tap(B, () => sag('Sehr geehrte Damen und Herren, … Mit freundlichen Grüßen'), 'höflich');
          loop(ctx, t => { A.setAttribute('transform', `translate(120 ${(60 + 3 * Math.sin(t * 2)).toFixed(1)}) rotate(${(4 * Math.sin(t)).toFixed(1)}) scale(1.6)`); });
          return s;
        },
        ui: Task.classify({ cats: ['locker', 'höflich'],
          items: [{ t: 'Hallo Lea!', a: 0 }, { t: 'Liebe Mia,', a: 0 }, { t: 'Bis später!', a: 0 }, { t: 'Sehr geehrte Damen und Herren,', a: 1 }, { t: 'Sehr geehrter Herr Huber,', a: 1 }, { t: 'Mit freundlichen Grüßen', a: 1 }],
          ok: '„Viele Grüße“ passt fast immer. „Mit freundlichen Grüßen“ ist sehr höflich, zum Beispiel an ein Amt.' })
      }
    ]
  },
  {
    block: 6, title: 'Eine Entschuldigung schreiben', sub: 'A2 7',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Emir war krank. Er schreibt seiner Lehrerin. Ergänze die E-Mail.',
        how: 'Lass die E-Mail schreiben.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Laptop; eine E-Mail schreibt sich Buchstabe für Buchstabe, dann fliegt sie als Briefumschlag davon');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }), sv('rect', { x: 110, y: 10, width: 200, height: 120, rx: 8, fill: '#3a3a44' }), sv('rect', { x: 120, y: 18, width: 180, height: 104, rx: 3, fill: '#eef2fb' }), sv('path', { d: 'M90 130H330L344 142H76Z', fill: '#5b6788' }));
          const L = []; for (let i = 0; i < 5; i++) { const p = sv('rect', { x: 130, y: 30 + i * 18, width: 0, height: 6, rx: 3, fill: '#5a7aa8' }); s.append(p); L.push([p, [120, 160, 150, 100, 60][i]]); }
          const br = ding(s, 'brief', 210, 70, 0.6); br.setAttribute('opacity', 0);
          sbtn(ctx, 'Schreiben und senden', b => { b.disabled = true; play(ctx, 3, k => L.forEach(([p, w], i) => p.setAttribute('width', (w * clamp(k * 5 - i, 0, 1)).toFixed(1))), () => { br.setAttribute('opacity', 1); play(ctx, 1.2, k => br.setAttribute('transform', `translate(${lerp(210, 460, k).toFixed(1)} ${(70 - 60 * k).toFixed(1)}) rotate(${(k * 30).toFixed(0)}) scale(0.6)`), () => ctx.cap('Gesendet!')); }); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Sehr [[0]] Frau Berger,<br>leider [[1]] ich gestern nicht in die Schule kommen, weil ich krank [[2]].<br>Mit freundlichen [[3]]<br>Emir',
          chips: [C('a', 'geehrte'), C('b', 'konnte'), C('c', 'war'), C('d', 'Grüßen'), C('e', 'geehrter'), C('f', 'kann'), C('g', 'Gruß')], want: ['a', 'b', 'c', 'd'],
          ok: 'Frau → Sehr geehrte, Herr → Sehr geehrter. „konnte“ ist das Präteritum von „können“. Bei Schülern unter 18 schreiben meist die Eltern die Entschuldigung.' })
      }
    ]
  },
  {
    block: 6, title: 'Eine Einladung', sub: 'A2 7',
    steps: [
      { id: 'c1', pts: 2,
        q: 'Lea lädt Daria ein. Lies. Richtig oder falsch?',
        how: 'Öffne die Einladung. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Eine Einladungskarte mit Luftballons, die nach oben steigen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 80, fill: '#1a1230' }));
          const B = ['#ff6f9f', '#5aa2ff', '#ffc52e', '#5fd17a'].map((c, i) => { const g = sv('g', {}); g.append(sv('ellipse', { rx: 11, ry: 14, fill: c }), sv('path', { d: 'M0 14C4 24 -4 30 0 40', stroke: '#9aa7c7', 'stroke-width': 1, fill: 'none' })); s.append(g); return [g, 60 + i * 100]; });
          loop(ctx, t => B.forEach(([g, x], i) => g.setAttribute('transform', `translate(${(x + 6 * Math.sin(t + i)).toFixed(1)} ${(34 + 6 * Math.sin(t * 1.3 + i * 2)).toFixed(1)})`)));
          deText(ctx, ['Liebe Daria,', 'am Samstag, den 12. Dezember, feiere ich meinen Geburtstag.', 'Die Party beginnt um 15 Uhr bei mir zu Hause.', 'Bitte bring nur gute Laune mit! Sag mir bis Mittwoch Bescheid.', 'Viele Grüße, Lea']);
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Die Party ist am Sonntag.', a: 1, fb: 'Sie ist am Samstag.' }, { t: 'Die Party beginnt um 15 Uhr.', a: 0 }, { t: 'Daria soll ein Geschenk mitbringen.', a: 1, fb: 'Sie soll nur gute Laune mitbringen.' }, { t: 'Daria soll bis Mittwoch antworten.', a: 0 }],
          ok: 'Eine Einladung sagt: Was? Wann? Wo? Und bis wann man antworten soll. „Bescheid sagen“ heißt: antworten, ob man kommt.' })
      }
    ]
  },
  {
    block: 6, title: 'Punkt, Komma, Fragezeichen', sub: 'A2 7',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'In der griechischen Mythologie bringt der Gott Hermes die Nachrichten der Götter. Hier fehlt ein Zeichen: „Kannst du kommen_“. Welches?',
        how: 'Schick Hermes los.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein geflügelter Schuh fliegt mit einem Brief über die Wolken; am Ziel öffnet sich der Brief, am Satzende blinkt eine Lücke');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('h'), '#4a86c8', '#e8d8b0') })); [[60, 110], [200, 124], [350, 104]].forEach(([x, y]) => ding(s, 'wolke', x, y, 1.8));
          const sch = sv('g', {}); sch.append(sv('path', { d: 'M-20 6V-4c6 0 10-2 14-8l8 4c6 4 12 6 18 8v6Z', fill: '#c8a04a', stroke: '#8a6a1c' }), sv('path', { d: 'M-16 -4C-24 -18 -34 -22 -40 -20C-34 -14 -26 -8 -16 -2Z', fill: '#eef2fb', stroke: '#9aa7c7' })); const br = ding(sch, 'brief', 4, -18, 0.35); s.append(sch);
          const zettel = sv('g', { opacity: 0 }); zettel.append(sv('rect', { x: 250, y: 20, width: 150, height: 40, rx: 4, fill: '#f4ecd8' })); const zt = tx(zettel, 262, 46, 'Kannst du kommen', 'ink', 'start'); zt.setAttribute('style', 'font:italic 700 14px var(--f-body)'); const lk = sv('rect', { x: 384, y: 32, width: 10, height: 16, fill: '#ffc52e' }); zettel.append(lk); s.append(zettel);
          ctx.reveal = () => { lk.setAttribute('opacity', 0); zt.textContent = 'Kannst du kommen?'; };
          let flug = 0; loop(ctx, t => { sch.firstChild.nextSibling.setAttribute('transform', `rotate(${(14 * Math.sin(t * 12)).toFixed(1)} -16 -4)`); lk.setAttribute('opacity', Math.sin(t * 6) > 0 ? 1 : 0.2); if (!flug) sch.setAttribute('transform', `translate(50 ${(70 + 4 * Math.sin(t * 2)).toFixed(1)})`); });
          sbtn(ctx, 'Los, Hermes!', b => { b.disabled = true; flug = 1; play(ctx, 1.8, k => sch.setAttribute('transform', `translate(${lerp(50, 230, k).toFixed(1)} ${(70 - 40 * Math.sin(Math.PI * k)).toFixed(1)})`), () => zettel.setAttribute('opacity', 1)); });
          return s;
        },
        done: REV,
        ui: Task.mc({ keep: 1, opts: [{ t: '?', ok: 1 }, { t: '!', fb: 'Das Ausrufezeichen steht nach einem Ausruf oder einer Bitte.' }, { t: ',', fb: 'Mit einem Komma endet kein Satz.' }],
          ok: 'Eine Frage endet mit einem Fragezeichen. Hermes erkennt man an den Flügeln an seinen Schuhen.' })
      },
      { id: 'd1', pts: 2,
        q: 'Daria antwortet. Setze die Zeichen.',
        how: 'Hör zu: Wo macht die Stimme eine Pause, wo geht sie nach oben?',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Handy mit Darias Antwort; die Stimme hebt sich bei der Frage');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          ding(s, 'handy', 60, 56, 1.4); const W = sv('path', { stroke: '#6ea0ff', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }); s.append(W);
          loop(ctx, t => { let d = 'M120 60'; for (let x = 0; x <= 260; x += 8) { const y = 60 - (x > 200 ? (x - 200) * 0.5 : 0) + 8 * Math.sin(x * 0.15 + t * 4) * (x % 90 < 70 ? 1 : 0.1); d += `L${120 + x} ${y.toFixed(1)}`; } W.setAttribute('d', d); });
          hoer(ctx, 'Hör zu', 'Hallo Lea, ich komme gern. Was soll ich mitbringen?', 0.8);
          return s;
        },
        ui: SL({ sym: false,
          html: 'Hallo Lea[[0]]<br>ich komme gern[[1]] Was soll ich mitbringen[[2]]<br>Viele Grüße<br>Daria',
          chips: [C('a', ','), C('b', '.'), C('c', '?'), C('d', ':')], want: ['a', 'b', 'c'],
          ok: 'Nach der Anrede steht ein Komma, danach schreibt man klein weiter. Ein Satz endet mit Punkt, eine Frage mit Fragezeichen.' })
      }
    ]
  },
  {
    block: 6, title: 'Max und Moritz: Guten Morgen!', sub: 'A2 7',
    steps: [
      { id: 'm1', pts: 2,
        q: 'Zwei Verse aus „Max und Moritz“ von Wilhelm Busch (1865). Warum sagt man hier „Sie“?',
        how: 'Klopf an die Tür. Tippe auf ein Wort: Du hörst es.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Morgens im Dorf: Max und Moritz stehen vor dem Haus von Onkel Fritz, der aus dem Fenster schaut; eine Sprechblase sagt Guten Morgen!');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: linDef(s, gid('w'), '#8ab8e8', '#eef2e0') }), sv('path', { d: 'M0 124 Q210 118 420 124 V150 H0Z', fill: '#7a9a4a' }));
          s.append(sv('circle', { cx: 60, cy: 34, r: 13, fill: '#ffd25a', opacity: 0.9 }));
          haus(s, 300, 126, 2.1); fensterBueste(s, 261.2, 63, 25.2, 25.2, 0.23, '#eef2fb', { coat: '#5a4a3a', hairC: '#c8c8c8', skin: '#ecc4a4' });
          const MM = maxMoritz(s, [176, 140, 1.9], [222, 136, 1.82], { tilt: 5 }, { armL: 'haengen', tilt: -2 });
          const bl = blase(s, 120, 8, 150, 30, { text: 'Guten Morgen!', size: 14, zipfel: 70 }); bl.setAttribute('opacity', 0);
          sbtn(ctx, 'Klopfen', b => { b.disabled = true; bl.setAttribute('opacity', 1); sag(['Guten Morgen!', 'Haben Sie was zu besorgen?']); });
          deText(ctx, ['Morgens sagt man: »Guten Morgen!', 'Haben Sie was zu besorgen?«']);
          ctx.cap('Wilhelm Busch: Max und Moritz (1865), Fünfter Streich');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Man spricht höflich mit einem Erwachsenen.', ok: 1 }, { t: 'Es sind viele Onkel.', fb: '„Sie“ kann auch viele meinen. Hier ist es aber nur ein Onkel: die höfliche Anrede.' }, { t: 'Der Onkel ist ein Kind.', fb: 'Onkel Fritz ist ein alter Mann.' }],
          ok: 'Früher sagten Kinder auch in der Familie oft „Sie“. Heute sagt man in der Familie „du“ – zu Lehrern, Ärzten und Fremden aber „Sie“.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
