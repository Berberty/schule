BLOCKS = ['Arbeitsaufträge verstehen', 'Sprache in Mathematik und Physik', 'Meinung sagen', 'Fabeln und Mythen lesen', 'Wörter bauen', 'Bewerbung und Formulare', 'Sprachen vergleichen'];
function HERO(host) { heroWoerter(host, [['stift', 'das Formular'], ['brief', 'die Bewerbung'], ['buch', 'der Lebenslauf'], ['brot', 'das Praktikum'], ['handy', 'der Termin']], 'Ein Praktikum suchen: Formulare, Lebenslauf, ein höflicher Brief und das erste Gespräch.', { oben: '#1a2a4a', unten: '#4a5a7a' }); }
const ROAD_ALL = [];
/* Formularblatt mit Feldern; liefert die Feld-Gruppen */
function formular(s, x, y, felder, w = 240) {
  const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('rect', { x: 0, y: 0, width: w, height: 18 + felder.length * 26, rx: 4, fill: '#f4f1e8' }));
  const F = felder.map(([n, v], i) => { const f = sv('g', {}); const t = tx(f, 10, 22 + i * 26, n, 'ink sm'); t.setAttribute('text-anchor', 'start'); t.setAttribute('style', 'font:600 11px var(--f-body);fill:#5a5a6a'); f.append(sv('rect', { x: 92, y: 9 + i * 26, width: w - 102, height: 18, rx: 3, fill: '#fff', stroke: '#9aa4c0' })); const v0 = tx(f, 98, 22 + i * 26, v, 'ink sm'); v0.setAttribute('text-anchor', 'start'); v0.setAttribute('style', 'font:700 12px var(--f-body);fill:#1a2a6a'); v0.setAttribute('opacity', 0); f.wert = v0; g.append(f); return f; });
  s.append(g); return F;
}
const ALLCOURSE = [
  {
    block: 5, title: 'Ein Formular ausfüllen', sub: 'B1 6',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Lina Novak füllt ein Formular aus. Was schreibt sie bei „Nachname“?',
        how: 'Lass Lina das Formular ausfüllen.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Ein Formular mit den Feldern Vorname, Nachname, Geburtsdatum, Wohnort; sie füllen sich nacheinander');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }));
          const F = formular(s, 90, 10, [['Vorname', 'Lina'], ['Nachname', 'Novak'], ['Geburtsdatum', '14.03.2011'], ['Wohnort', 'Bergen']]);
          ding(s, 'stift', 370, 70, 0.8, 30);
          sbtn(ctx, 'Ausfüllen', b => { b.disabled = true; F.forEach((f, i) => ctx.later(() => { f.wert.setAttribute('opacity', 1); }, i * 600)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Novak', ok: 1 }, { t: 'Lina', fb: 'Lina ist der Vorname.' }, { t: 'Bergen', fb: 'Bergen ist der Wohnort.' }],
          ok: 'Nachname = Familienname. In Deutschland schreibt man das Datum so: Tag, Monat, Jahr – 14.03.2011.' })
      },
      { id: 'a1', pts: 2,
        q: 'In Formularen stehen viele Abkürzungen. Was bedeuten sie?',
        how: 'Tippe auf die Abkürzungen.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Fünf Karten mit Abkürzungen: PLZ, Str., Nr., geb., Tel.');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          [['PLZ', 'Postleitzahl'], ['Str.', 'Straße'], ['Nr.', 'Nummer'], ['geb.', 'geboren'], ['Tel.', 'Telefon']].forEach(([a, z], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 14 + i * 80, y: 26, width: 72, height: 50, rx: 8, fill: '#f4f1e8' })); const t = tx(g, 50 + i * 80, 58, a, 'ink'); t.setAttribute('style', 'font:700 17px var(--f-body)'); s.append(g); tap(g, () => sag(z), a); });
          return s;
        },
        ui: Task.match({
          pairs: [['PLZ', 'Postleitzahl'], ['Str.', 'Straße'], ['Nr.', 'Nummer'], ['geb.', 'geboren'], ['Tel.', 'Telefon']],
          ok: 'Auch wichtig: „Unterschrift“ heißt, du schreibst deinen Namen mit der Hand. „Ort, Datum“ steht oft daneben.' })
      }
    ]
  },
  {
    block: 5, title: 'Der Lebenslauf', sub: 'B1 6',
    steps: [
      { id: 'b1', pts: 2,
        q: 'Ein Lebenslauf hat Abschnitte. Wohin gehört was?',
        how: 'Blättere durch den Lebenslauf.',
        scene: ctx => {
          const s = board(ctx, 420, 130, 'Ein Blatt Lebenslauf mit drei Abschnitten; nacheinander leuchtet jede Überschrift auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 130, fill: '#121a36' }), sv('rect', { x: 120, y: 6, width: 180, height: 118, rx: 4, fill: '#f4f1e8' }));
          const t0 = tx(s, 210, 22, 'Lebenslauf', 'ink'); t0.setAttribute('style', 'font:700 14px var(--f-display);fill:#1a2a6a');
          const H = ['Persönliche Daten', 'Schulbildung', 'Kenntnisse'].map((h, i) => { const t = tx(s, 132, 46 + i * 30, h, 'ink sm'); t.setAttribute('text-anchor', 'start'); t.setAttribute('style', 'font:700 11px var(--f-body);fill:#5a5a6a'); s.append(sv('path', { d: `M132 ${54 + i * 30}h${150 - i * 20}`, stroke: '#b0b4c4', 'stroke-width': 3 })); return t; });
          let i = -1; sbtn(ctx, 'Nächster Abschnitt', () => { i = (i + 1) % 3; H.forEach((t, j) => t.setAttribute('style', `font:700 11px var(--f-body);fill:${j === i ? '#c0304a' : '#5a5a6a'}`)); sag(['Persönliche Daten', 'Schulbildung', 'Kenntnisse'][i]); });
          return s;
        },
        ui: Task.classify({ cats: ['Persönliche Daten', 'Schulbildung', 'Kenntnisse'],
          items: [{ t: 'Geburtsdatum: 14.03.2011', a: 0 }, { t: 'Adresse: Bergstraße 5, Bergen', a: 0 }, { t: 'seit 2025: Gymnasium, 9. Klasse', a: 1 }, { t: '2017–2021: Grundschule in Krakau', a: 1 }, { t: 'Sprachen: Polnisch, Deutsch (B1), Englisch', a: 2 }, { t: 'Computer: Textverarbeitung', a: 2 }],
          ok: 'In Deutschland steht beim Lebenslauf das Neueste oft oben. Deine Muttersprache ist eine echte Stärke: Schreib sie unter Kenntnisse!' })
      },
      { id: 'b2', pts: 2,
        q: 'Was gehört NICHT in einen Lebenslauf?',
        how: 'Denk an den Leser: eine Firma.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Eine Bäckerei mit Schaufenster; über der Tür steht Praktikum');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: linDef(s, gid('w'), '#4a86c8', '#c8d8e8') }));
          haus(s, 210, 100, 0.8); ding(s, 'brezel', 120, 64, 0.6); ding(s, 'brot', 300, 66, 0.6);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'mein Lieblingsessen', ok: 1 }, { t: 'meine Sprachkenntnisse', fb: 'Sprachen sind wichtig für jede Firma.' }, { t: 'meine Schule und Klasse', fb: 'Die Schule gehört in jeden Lebenslauf.' }],
          ok: 'Hobbys dürfen hinein, wenn sie etwas über dich sagen: „Backen“ passt gut zu einem Praktikum in der Bäckerei.' })
      }
    ]
  },
  {
    block: 5, title: 'Ein höflicher Brief', sub: 'B1 6',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Lina schreibt an die Chefin einer Bäckerei. Wie beginnt sie?',
        how: 'Öffne den Brief.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Ein Briefumschlag öffnet sich, ein Blatt kommt heraus');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#121a36' }));
          const B = sv('rect', { x: 160, y: 50, width: 100, height: 50, fill: '#f4f1e8', style: 'transition:transform .8s' }); s.append(B);
          const U = ding(s, 'brief', 210, 76, 1.6);
          sbtn(ctx, 'Öffnen', b => { b.disabled = true; B.style.transform = 'translateY(-40px)'; ctx.later(() => ctx.cap('An: Bäckerei Berger, Frau Anna Berger'), 800); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sehr geehrte Frau Berger,', ok: 1 }, { t: 'Hallo Frau Berger!', fb: '„Hallo“ ist zu locker für eine Bewerbung.' }, { t: 'Liebe Anna,', fb: 'So schreibt man an Freunde.' }],
          ok: 'An einen Mann: „Sehr geehrter Herr …,“ · Nach dem Komma geht es klein weiter: „ich möchte …“.' })
      },
      { id: 'c1', pts: 2,
        q: 'Ergänze Linas Bewerbung.',
        how: 'Tippe auf die Wörter: Du hörst sie.',
        scene: ctx => {
          const s = board(ctx, 420, 80, 'Ein Blatt mit Linien; rechts unten eine Unterschrift');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 80, fill: '#121a36' }), sv('rect', { x: 110, y: 8, width: 200, height: 66, rx: 4, fill: '#f4f1e8' }));
          for (let i = 0; i < 4; i++) s.append(sv('path', { d: `M122 ${22 + i * 12}h${170 - (i % 2) * 40}`, stroke: '#9a9ab4', 'stroke-width': 2.5 }));
          s.append(sv('path', { d: 'M240 68c6-8 10-4 12 0s6 4 12-4 6 2 10 2', stroke: '#1a2a6a', 'stroke-width': 1.5, fill: 'none' }));
          return s;
        },
        ui: SL({ sym: false,
          html: '[[0]] Frau Berger,<br>ich [[1]] mich um ein Praktikum in Ihrer Bäckerei.<br>Über eine Antwort [[2]] ich mich sehr.<br>Mit [[3]] Grüßen<br>Lina Novak',
          chips: [C('a', 'Sehr geehrte'), C('b', 'bewerbe'), C('c', 'freue'), C('d', 'freundlichen'), C('e', 'Hallo'), C('f', 'lieben')], want: ['a', 'b', 'c', 'd'],
          ok: 'Feste Wendungen: „sich bewerben um“, „sich freuen über“, „Mit freundlichen Grüßen“. Im Brief schreibt man „Sie“ und „Ihr“ groß.' })
      }
    ]
  },
  {
    block: 5, title: 'Das Gespräch', sub: 'B1 6',
    steps: [
      { id: 'd1', pts: 2,
        q: 'Sie oder du? Wen sprichst du wie an?',
        how: 'Tippe auf die Sprechblasen.',
        scene: ctx => {
          const s = board(ctx, 420, 100, 'Zwei Sprechblasen: Können Sie mir helfen? und Kannst du mir helfen?');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 100, fill: '#121a36' }));
          const a = blase(s, 20, 24, 180, 40, { text: 'Können Sie mir helfen?', size: 14, zipfel: 30 }), b = blase(s, 220, 24, 180, 40, { text: 'Kannst du mir helfen?', size: 14, zipfel: 140 });
          tap(a, () => sag('Können Sie mir helfen?'), 'Sie'); tap(b, () => sag('Kannst du mir helfen?'), 'du');
          return s;
        },
        ui: Task.classify({ cats: ['Sie', 'du'],
          items: [{ t: 'die Chefin der Bäckerei', a: 0 }, { t: 'ein Mitschüler', a: 1 }, { t: 'die Lehrerin', a: 0 }, { t: 'die beste Freundin', a: 1 }, { t: 'ein Mann im Rathaus', a: 0 }],
          ok: 'Erwachsene, die du nicht gut kennst, sprichst du mit „Sie“ an. Wenn sie dir das „du“ anbieten, darfst du wechseln.' })
      },
      { id: 'd2', pts: 2,
        q: 'Frau Berger fragt: „Warum möchten Sie bei uns ein Praktikum machen?“ Welche Antwort ist gut?',
        how: 'Hör dir die Frage an.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Lina und Frau Berger sitzen sich an einem Tisch gegenüber, vor ihnen zwei Tassen; Frau Berger stellt eine Frage');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#3a2a1a' }), sv('rect', { x: 0, y: 0, width: 420, height: 104, fill: '#4a3624' }), sv('rect', { x: 30, y: 20, width: 70, height: 54, rx: 3, fill: '#6a8ab0', stroke: '#2a1a0e', 'stroke-width': 3 }));
          bueste(s, 128, 114, 0.6, '#e0604a', { hair: 'lang', hairC: '#3a2414', skin: '#e2b48e' });
          bueste(s, 300, 116, 0.64, '#eef2fb', { coat: '#4a5068', hairC: '#8a7e72', skin: '#e8c0a0' });
          s.append(sv('path', { d: 'M40 108h340l-10 10H50Z', fill: '#a8743c' }), sv('rect', { x: 50, y: 118, width: 320, height: 22, fill: '#7a5028' }));
          [[178, '#eef2fb'], [252, '#ffc52e']].forEach(([x, f]) => s.append(sv('path', { d: `M${x - 8} 96h16l-2 12h-12Z`, fill: f }), sv('path', { d: `M${x + 8} 99q6 1 0 6`, stroke: f, 'stroke-width': 2, fill: 'none' })));
          blase(s, 170, 6, 230, 30, { text: 'Warum möchten Sie zu uns?', size: 13, zipfel: 150 });
          hoer(ctx, 'Frage', 'Warum möchten Sie bei uns ein Praktikum machen?');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich backe gern und möchte den Beruf kennenlernen.', ok: 1 }, { t: 'Weil die Schule es will.', fb: 'Das stimmt vielleicht, zeigt aber kein Interesse.' }, { t: 'Keine Ahnung.', fb: 'Bereite dich vor: Warum interessiert dich dieser Beruf?' }],
          ok: 'Eine gute Antwort sagt: Was kann ich? Was interessiert mich? Danach darfst du auch selbst fragen: „Wann beginnt die Arbeit?“' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
