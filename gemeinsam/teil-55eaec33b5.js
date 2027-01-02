'use strict';/*teil*/

const LB5 = [
  {
    block: 4, title: 'Ein besonderer Ort', sub: 'R5 5',
    steps: [
      { id: 'ka1e', pts: 1, ein: 1,
        q: 'Du betrittst eine Kirche. Wie verhältst du dich?',
        how: 'Öffne die Tür.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Blick in ein Kirchenschiff mit Bänken, Säulen und Lichtbahnen; vorne der Altarraum');
          const { cx, vy } = kirchenraum(ctx, s); altar(s, cx, vy + 34, 54, .7); kreuz(s, cx, vy - 6, 34);
          const dl = put(s, `<rect x="0" y="0" width="210" height="210" fill="${U('woodv')}"/><path d="M20 20h170v80H20ZM20 110h170v80H20Z" fill="none" stroke="#3a2210" stroke-width="3"/><circle cx="196" cy="110" r="5" fill="${U('gold')}"/>`, { style: 'transform-origin:0 0;transition:transform 1.4s' }), dr = put(s, `<rect x="210" y="0" width="210" height="210" fill="${U('woodv')}"/><path d="M230 20h170v80H230ZM230 110h170v80H230Z" fill="none" stroke="#3a2210" stroke-width="3"/><circle cx="224" cy="110" r="5" fill="${U('gold')}"/>`, { style: 'transform-origin:420px 0;transition:transform 1.4s' });
          sbtn(ctx, 'Tür öffnen', b => { b.disabled = true; dl.style.transform = 'scaleX(.06)'; dr.style.transform = 'scaleX(.06)'; ctx.cap('Stille. Hierher kommen Menschen zum Beten.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'leise und respektvoll, denn hier wird gebetet', ok: 1 }, { t: 'wie im Museum: laut erklären und fotografieren', fb: 'Eine Kirche ist kein Museum, sondern ein Ort des Gebets.' }, { t: 'ganz normal wie auf dem Pausenhof', fb: 'In einer Kirche gelten besondere Regeln aus Rücksicht auf die Betenden.' }],
          ok: 'Am Eingang steht das Weihwasser. Viele bekreuzigen sich damit und erinnern sich an ihre Taufe.' })
      },
      { id: 'ka1', pts: 2,
        q: 'Was passt in einen Kirchenraum, was nicht?',
        how: 'Tippe auf die Lichtbahnen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Blick in ein Kirchenschiff mit Bänken und Altarraum');
          const { cx, vy } = kirchenraum(ctx, s); tabernakel(s, cx, vy + 10, .45); ewigesLicht(s, cx + 30, vy - 6, .45);
          const h = sv('rect', { width: 420, height: 210, fill: 'transparent' }); s.append(h); tap(h, () => ctx.cap('Hier ist es still. Das rote Licht zeigt: Christus ist da.'), 'Kirchenraum');
          return s;
        },
        ui: Task.classify({ cats: ['passt', 'passt nicht'],
          items: [{ t: 'die Mütze abnehmen', a: 0 }, { t: 'leise sprechen', a: 0 }, { t: 'vor dem Tabernakel eine Kniebeuge machen', a: 0 }, { t: 'Kaugummi kauen', a: 1 }, { t: 'laut telefonieren', a: 1 }, { t: 'still werden und eine Kerze anzünden', a: 0 }],
          ok: 'Die Regeln haben einen Grund: Respekt vor Gott und vor den Menschen, die hier beten.' })
      }
    ]
  },
  {
    block: 4, title: 'Im Kirchenraum', sub: 'R5 5',
    steps: [
      { id: 'kb1e', pts: 1, ein: 1,
        q: 'Das Ewige Licht brennt Tag und Nacht. Eine Kerze darin hält etwa eine Woche. Wie viele Kerzen braucht man in einem Jahr mit 52 Wochen?',
        how: 'Lass das Jahr verstreichen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein rotes Ewiges Licht an einer goldenen Kette; daneben ein Stapel verbrauchter Kerzen, der wächst');
          s.append(sv('rect', { width: 420, height: 190, fill: '#120e22' })); fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          ewigesLicht(s, 140, 110, 1.6);
          const stack = put(s, ''); let n = 0; const cnt = tx(s, 300, 60, '', 'y');
          qbox(ctx, s, 250, 130, 120, 'Kerzen im Jahr', '?', '52 Kerzen');
          slider(ctx, { label: 'Wochen', min: 0, max: 52, step: 4, value: 0, fmt: v => v + ' Wochen', on: v => { stack.innerHTML = Array.from({ length: Math.min(v, 52) }, (_, i) => `<rect x="${236 + (i % 13) * 11}" y="${116 - Math.floor(i / 13) * 14}" width="9" height="12" rx="1.5" fill="${U('redglass')}" opacity=".85"/>`).join(''); cnt.textContent = v ? `${v} Wochen` : ''; } });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Kerzen', v: 52, tol: 0, nopm: true, diag: v => v === 365 ? 'Das wären Tage. Eine Kerze hält aber eine ganze Woche.' : v === 12 ? 'Das sind die Monate. Gefragt sind Wochen.' : null,
          ok: `Eine Kerze je Woche: ${Z('52 · 1 = 52')}. So wird das Licht nie dunkel.` })
      },
      { id: 'kb1', pts: 2,
        q: 'Im Altarraum: Was ist was?',
        how: 'Tippe auf die Gegenstände.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Altarraum mit Altar, Ambo, Tabernakel mit Ewigem Licht und Taufbecken');
          put(s, `<rect width="420" height="210" fill="#141028"/><path d="M0 160H420V210H0Z" fill="${U('floor')}"/><path d="M120 0H300V160H120Z" fill="#2a2140"/><path d="M150 120V60a60 60 0 0 1 120 0V120Z" fill="#3a2a5a"/><circle cx="210" cy="70" r="70" fill="${U('glow')}" opacity=".35"/>`);
          const T = { Tabernakel: tabernakel(s, 210, 110, .8), Ewiges: ewigesLicht(s, 260, 64, .7), Altar: altar(s, 210, 176, 130, .9), Ambo: ambo(s, 340, 176, .9), Taufbecken: taufbecken(s, 70, 180, 1.1) };
          kreuz(s, 210, 30, 26, 1);
          const NAME = { Tabernakel: 'Tabernakel', Ewiges: 'Ewiges Licht', Altar: 'Altar', Ambo: 'Ambo', Taufbecken: 'Taufbecken' };
          const ring = sv('ellipse', { rx: 40, ry: 12, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 }); s.append(ring);
          const POS = { Tabernakel: [210, 112], Ewiges: [260, 80], Altar: [210, 180], Ambo: [340, 180], Taufbecken: [70, 184] };
          Object.entries(T).forEach(([k, g]) => tap(g, () => { ring.setAttribute('cx', POS[k][0]); ring.setAttribute('cy', POS[k][1]); ring.setAttribute('opacity', 1); ctx.cap(NAME[k]); }, NAME[k]));
          return s;
        },
        ui: Task.match({
          pairs: [['Altar', 'Tisch für die Feier der Eucharistie, die Mitte der Kirche'], ['Ambo', 'Ort, von dem aus Gottes Wort verkündet wird'], ['Tabernakel', 'Hier wird das eucharistische Brot aufbewahrt.'], ['Ewiges Licht', 'zeigt: Christus ist hier gegenwärtig.'], ['Taufbecken', 'Hier werden Menschen getauft.']],
          ok: 'Altar und Ambo gehören zusammen: der Tisch des Brotes und der Tisch des Wortes.' })
      },
      { id: 'kb2', pts: 2,
        q: 'Diese kostbaren Dinge braucht man im Gottesdienst. Wozu dienen sie?',
        how: 'Tippe auf die Gegenstände.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Tisch mit Kelch, Hostienschale, Monstranz, Osterkerze und Kreuz');
          buehne(s, 420, 200, .78); put(s, `<rect x="20" y="156" width="380" height="10" fill="${U('woodv')}"/><path d="M16 156h388v8H16Z" fill="${U('cloth')}"/>`);
          const G = { Kelch: kelch(s, 80, 156, .9), Hostienschale: patene(s, 150, 152, .9), Monstranz: monstranz(s, 228, 156, .85), Kreuz: kreuz(s, 360, 156, 70) };
          const fl = osterkerze(s, 300, 156, 70); flicker(ctx, [fl]); const okH = put(s, `<rect x="286" y="30" width="28" height="128" fill="transparent"/>`);
          const rays = G.Monstranz.querySelector('.rays'); if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; rays.setAttribute('transform', `rotate(${(t * 6).toFixed(1)} 0 -60)`); } }); }
          const lab = tx(s, 210, 190, '', 'y');
          [['Kelch', G.Kelch], ['Hostienschale', G.Hostienschale], ['Monstranz', G.Monstranz], ['Kreuz', G.Kreuz], ['Osterkerze', okH]].forEach(([n, g]) => tap(g, () => { lab.textContent = n; }, n));
          return s;
        },
        ui: Task.match({
          pairs: [['Kelch', 'für den Wein in der Eucharistie'], ['Hostienschale', 'für das Brot, die Hostien'], ['Monstranz', 'zeigt die gewandelte Hostie zur Anbetung.'], ['Osterkerze', 'Christus ist auferstanden, das Licht der Welt.'], ['Kreuz', 'erinnert an Tod und Auferstehung Jesu.']],
          ok: 'Die Gegenstände sind kostbar gestaltet, weil sie dem Wertvollsten dienen, was die Kirche feiert.' })
      },
      { id: 'kb3', pts: 2,
        q: 'Auf der Osterkerze stehen die Buchstaben Α und Ω. Was bedeuten sie?',
        how: 'Entzünde die Osterkerze.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eine große Osterkerze mit Kreuz, den Buchstaben Alpha und Omega und der Jahreszahl');
          s.append(sv('rect', { width: 420, height: 220, fill: '#0c0a1c' }));
          const glow = put(s, `<circle cx="210" cy="60" r="140" fill="${U('glow')}"/>`, { opacity: 0, style: 'transition:opacity 1.2s' });
          const fl = osterkerze(s, 210, 210, 150); fl.style.opacity = 0; flicker(ctx, [fl]);
          tx(s, 92, 90, 'Α = erster', 'sm'); tx(s, 92, 106, 'Buchstabe', 'sm'); tx(s, 332, 150, 'Ω = letzter', 'sm'); tx(s, 332, 166, 'Buchstabe', 'sm');
          sbtn(ctx, 'Entzünden', b => { b.disabled = true; fl.style.opacity = 1; glow.setAttribute('opacity', .7); ctx.cap('Lumen Christi: Christus, das Licht.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Christus ist der Anfang und das Ende.', ok: 1 }, { t: 'Es sind die Anfangsbuchstaben des Pfarrers.', fb: 'Α und Ω sind griechische Buchstaben, keine Namenskürzel.' }, { t: 'Es ist eine Seriennummer der Kerze.', fb: 'Die Buchstaben haben eine Bedeutung für den Glauben.' }],
          ok: 'Die Osterkerze wird in der Osternacht entzündet. Sie brennt auch bei jeder Taufe und jeder Beerdigung.' })
      }
    ]
  },
  {
    block: 4, title: 'Kirchen aus vielen Jahrhunderten', sub: 'R5 5',
    steps: [
      { id: 'kc1e', pts: 1, ein: 1,
        q: 'Ein Bogen über Fenster und Türen verrät oft, wann eine Kirche gebaut wurde. Welcher Bogen ist typisch für die Gotik?',
        how: 'Schiebe den Regler: Der Bogen verändert sich.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Bogen aus Steinen, der sich von einem Rundbogen zu einem Spitzbogen verändert');
          buehne(s, 420, 190, .92);
          const arc = sv('path', { fill: 'none', stroke: U('stone'), 'stroke-width': 22 }), inner = sv('path', { fill: '#0b0820' }); s.append(inner, arc);
          const lab = tx(s, 210, 182, '', 'y');
          /* zwei Kreisbögen: Radius = halbe Breite ergibt den Halbkreis, Radius = ganze Breite den Spitzbogen */
          const set = v => { const a = 66, r = a * (1 + v / 10), h = Math.sqrt(a * (2 * r - a)), d = `M${210 - a} 170V134A${r} ${r} 0 0 1 210 ${(134 - h).toFixed(1)}A${r} ${r} 0 0 1 ${210 + a} 134V170`; arc.setAttribute('d', d); inner.setAttribute('d', d + 'Z'); lab.textContent = v === 0 ? 'Rundbogen' : v < 5 ? '' : 'Spitzbogen'; };
          slider(ctx, { label: 'Bogen', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'rund' : v < 5 ? 'dazwischen' : 'spitz', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Spitzbogen', ok: 1 }, { t: 'der Rundbogen', fb: 'Der Rundbogen gehört zur Romanik, dem älteren Baustil.' }, { t: 'gar kein Bogen, nur gerade Linien', fb: 'Gerade Linien findet man eher bei modernen Kirchen.' }],
          ok: 'Der Spitzbogen trägt mehr Last nach unten. So konnte man höher bauen und größere Fenster einsetzen.' })
      },
      { id: 'kc1', pts: 2,
        q: 'Vier Baustile. Woran erkennt man sie?',
        how: 'Tippe auf die Kirchen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Vier Kirchen: romanisch, gotisch, barock und modern');
          s.append(sv('rect', { width: 420, height: 210, fill: U('dusk') })); put(s, `<path d="M0 190H420V210H0Z" fill="${U('hilln')}"/>`);
          const B = [BAU.romanik(s, 56, 190, .62), BAU.gotik(s, 160, 190, .6), BAU.barock(s, 262, 190, .62), BAU.modern(s, 362, 190, .62)];
          const N = ['A', 'B', 'C', 'D'], lab = N.map((n, i) => tx(s, [56, 160, 262, 362][i], 204, n, 'y sm'));
          B.forEach((b, i) => tap(b, () => { lab.forEach((l, j) => l.setAttribute('class', j === i ? 't y' : 't dim sm')); ctx.cap('Kirche ' + N[i]); }, 'Kirche ' + N[i]));
          return s;
        },
        ui: Task.match({
          pairs: [['Romanik', 'dicke Mauern, Rundbögen, kleine Fenster'], ['Gotik', 'Spitzbögen, hohe Türme, große bunte Fenster'], ['Barock', 'prächtig mit Gold und Stuck, Zwiebeltürme'], ['Kirchen heute', 'Beton und Glas, schlichte Formen']],
          ok: 'In Bayern stehen viele prächtige Barockkirchen, besonders auf dem Land. Jede Zeit hat ihren eigenen Weg gesucht, Gott ein Haus zu bauen.' })
      },
      { id: 'kc2', pts: 2,
        q: 'Ordne die Baustile nach der Zeit.',
        how: 'Fahre mit dem Regler durch tausend Jahre.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Zeitstrahl von 1000 bis 2000; nacheinander erscheinen Kirchen verschiedener Baustile');
          s.append(sv('rect', { width: 420, height: 200, fill: U('dusk') })); put(s, `<path d="M20 176H400" stroke="#9aa7c7" stroke-width="2"/>`);
          const X = j => 20 + (j - 1000) * 380 / 1000;
          [1000, 1250, 1500, 1750, 2000].forEach(j => { put(s, `<path d="M${X(j)} 172v8" stroke="#eef2fb"/>`); tx(s, X(j), 194, j, 'sm'); });
          const D = [[1050, BAU.romanik], [1300, BAU.gotik], [1700, BAU.barock], [1960, BAU.modern]].map(([j, f], i) => { const g = f(s, X(j), 168, .5); g.style.transition = 'opacity .6s'; g.style.opacity = 0; return [j, g]; });
          const m = put(s, `<path d="${starPath(0, 0, 7, 2.5, 4)}" fill="#ffc52e"/>`);
          const set = v => { m.setAttribute('transform', `translate(${X(v)} 176)`); D.forEach(([j, g]) => { g.style.opacity = v >= j ? 1 : 0; }); };
          slider(ctx, { label: 'Jahr', min: 1000, max: 2000, step: 50, value: 1000, fmt: v => String(v), on: set }); set(1000);
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('b', 'Barock'), C('m', 'Kirchen heute'), C('r', 'Romanik'), C('g', 'Gotik')], want: ['r', 'g', 'b', 'm'],
          ok: 'Romanik ab etwa 1000, Gotik ab etwa 1150, Barock ab etwa 1600. Viele alte Kirchen wurden später umgebaut und tragen Spuren mehrerer Zeiten.' })
      },
      { id: 'kc3', pts: 2,
        q: 'Warum bauten die Menschen der Gotik so hohe Kirchen mit großen, bunten Fenstern?',
        how: 'Lass die Sonne wandern.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein gotisches Fenster mit buntem Glas; das farbige Licht wandert über den Boden');
          s.append(sv('rect', { width: 420, height: 210, fill: '#100c20' })); put(s, `<path d="M0 160H420V210H0Z" fill="${U('floor')}"/>`);
          const col = ['#c43a4a', '#3a6ad0', '#ffc52e', '#3a9a5a', '#a58bff', '#3a6ad0'];
          gotFenster(s, 210, 152, 120, 146, 9);
          const P = col.map(c => put(s, `<ellipse rx="22" ry="7" fill="${c}" opacity=".4"/>`));
          const set = v => { const k = v / 10; P.forEach((p, i) => p.setAttribute('transform', `translate(${(110 + (i % 3) * 40 + (1 - k) * 120).toFixed(1)} ${172 + Math.floor(i / 3) * 16})`)); ctx.cap(v === 10 ? 'Der ganze Raum leuchtet in Farben.' : ''); };
          slider(ctx, { label: 'Sonne', min: 0, max: 10, step: 1, value: 0, fmt: v => v < 4 ? 'Morgen' : v < 8 ? 'Mittag' : 'Abend', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Damit die Kirche wie ein Abbild des Himmels wirkt.', ok: 1 }, { t: 'Damit man kein elektrisches Licht braucht.', fb: 'Elektrisches Licht gab es damals noch gar nicht. Es ging um mehr als Helligkeit.' }, { t: 'Damit man die Kirche von Weitem als Burg erkennt.', fb: 'Gotische Kirchen wirken gerade nicht wie Burgen, sondern leicht und hell.' }],
          ok: 'Die Bibel beschreibt Gottes neue Welt als leuchtende Stadt, das himmlische Jerusalem. Das wollten die Baumeister zeigen.' })
      }
    ]
  },
  {
    block: 4, title: 'Heilige und Patrone', sub: 'R5 5',
    steps: [
      { id: 'kd1e', pts: 1, ein: 1,
        q: 'Viele Kirchen tragen den Namen eines Heiligen, zum Beispiel St. Martin. Was bedeutet das?',
        how: 'Tippe auf das Schild.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Das Portal einer Kirche mit einem Schild: St. Martin. Davor teilt der heilige Martin, ein römischer Soldat, seinen roten Mantel mit einem frierenden Bettler');
          s.append(sv('rect', { width: 420, height: 200, fill: U('dusk') })); BAU.romanik(s, 210, 196, 1.05);
          const pl = put(s, `<rect x="160" y="96" width="100" height="22" rx="3" fill="${U('goldv')}" stroke="#6a4a10"/><text x="210" y="112" text-anchor="middle" style="font:700 13px var(--f-display);fill:#4a3008;letter-spacing:.12em">ST. MARTIN</text>`);
          const gl = put(s, `<circle cx="210" cy="107" r="60" fill="${U('glow')}"/>`, { opacity: 0, style: 'transition:opacity .5s' }); s.insertBefore(gl, pl);
          /* der heilige Martin teilt seinen Mantel mit einem frierenden Bettler */
          { const g = put(s, ''), B = FIGUR(g, { kleid: '#8a8478', hairC: '#6a6258', bart: '#6a6258', bartS: 'kurz', skin: '#c48a62', alter: .7, nase: 1.2 });
            B.p({ hip: [0, -16], sp: [16, 20, 16], head: -10, ankleF: 18, ankleB: 14, wristF: [26, -44], wristB: [16, -38], openF: 1 }).at(300, 194, .7);
            const m = put(s, ''), M = FIGUR(m, { kleid: '#5a6a8a', umhang: '#b8302a', helm: 1, busch: '#b8302a', hairC: '#3a2616', skin: '#e0b088', nase: 1.05, guertel: '#6a4a2a', borte: '#d8b050' });
            M.p({ wristF: [20, -58], wristB: [14, -64], sp: [8, 10, 8], head: 10 }).at(352, 194, .78, true);
            put(s, `<path d="M${352 - 20 * .78} ${194 - 58 * .78}C322 150 316 160 314 172L322 176C326 164 332 156 ${352 - 14 * .78} ${194 - 50 * .78}Z" fill="#b8302a"/>`); }
          tap(pl, () => { gl.setAttribute('opacity', .7); ctx.cap('Am 11. November feiert diese Kirche ihr Patrozinium.'); }, 'Schild');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Heilige ist Patron dieser Kirche.', ok: 1 }, { t: 'Der Heilige hat die Kirche selbst gebaut.', fb: 'Martin lebte im 4. Jahrhundert. Die Kirche trägt nur seinen Namen.' }, { t: 'Die Kirche gehört der Familie Martin.', fb: 'Eine Kirche gehört der Gemeinde. Der Name ehrt einen Heiligen.' }],
          ok: 'Am Festtag des Patrons feiert die Gemeinde ihr Patrozinium. Bei St. Martin ist das der 11. November.' })
      },
      { id: 'kd1', pts: 2,
        q: 'Heilige erkennt man in Kirchen an ihren Zeichen. Wer trägt welches Zeichen?',
        how: 'Tippe auf die Zeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Zeichen: ein roter Mantel, der geteilt wird, drei goldene Kugeln, zwei gekreuzte Schlüssel und ein Kranz aus zwölf Sternen');
          s.append(sv('rect', { width: 420, height: 180, fill: U('wall') })); const K = kacheln(s, 4, 10, 140);
          const mx = K[0].cx, half = side => `<path d="M${mx} 44H${mx + side * 16}C${mx + side * 30} 60 ${mx + side * 36} 100 ${mx + side * 38} 132H${mx}Z" fill="${U('red')}"/><path d="M${mx + side * 10} 60C${mx + side * 16} 90 ${mx + side * 18} 110 ${mx + side * 20} 130M${mx + side * 22} 62C${mx + side * 28} 90 ${mx + side * 30} 110 ${mx + side * 32} 130" stroke="#4a0a14" stroke-width="1.4" fill="none" opacity=".6"/><path d="M${mx} 44H${mx + side * 16}l${side * 4} -8H${mx}Z" fill="#8a1a24"/>`;
          const mL = put(s, half(-1), { style: 'transition:transform .8s' }), mR = put(s, half(1), { style: 'transition:transform .8s' });
          put(s, `<circle cx="${mx}" cy="40" r="4" fill="${U('gold')}"/>`); const cut = put(s, `<path d="M${mx} 30V140" stroke="#eef2fb" stroke-width="2" stroke-dasharray="4 4"/>`, { opacity: 0 });
          const bk = sv('g', {}); s.append(bk); bookC(bk, K[1].cx - 26, 96, 52, 30, '#203a7a'); put(s, [[-14, 86], [0, 80], [14, 86]].map(([dx, y]) => `<circle cx="${K[1].cx + dx}" cy="${y}" r="9" fill="${U('gold')}" stroke="#6a4a10"/><circle cx="${K[1].cx + dx - 3}" cy="${y - 3}" r="2.4" fill="#fff" opacity=".7"/>`).join(''));
          const key = (rot, col) => `<g transform="rotate(${rot} ${K[2].cx} 80)"><circle cx="${K[2].cx}" cy="46" r="11" fill="none" stroke="${col}" stroke-width="5"/><rect x="${K[2].cx - 3}" y="56" width="6" height="56" fill="${col}"/><path d="M${K[2].cx + 3} 100h10v6h-10ZM${K[2].cx + 3} 88h8v6h-8Z" fill="${col}"/></g>`;
          const keys = put(s, key(-25, U('gold')) + key(25, U('silver')), { style: `transform-origin:${K[2].cx}px 80px;transition:transform .6s` });
          const crown = put(s, Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.283 - Math.PI / 2; return `<path d="${starPath(K[3].cx + 34 * Math.cos(a), 76 + 34 * Math.sin(a), 6, 2.4, 5)}" fill="${U('gold')}"/>`; }).join('') + `<circle cx="${K[3].cx}" cy="76" r="22" fill="#3a6ad0" opacity=".4"/>`, {});
          let t = 0, spin = false; ctx.add({ tick(dt) { t += dt; if (spin && !REDUCED) crown.setAttribute('transform', `rotate(${(t * 20).toFixed(1)} ${K[3].cx} 76)`); } });
          const N = ['ein Mantel', 'drei goldene Kugeln', 'zwei Schlüssel', 'zwölf Sterne'];
          const act = [() => { cut.setAttribute('opacity', 1); ctx.later(() => { cut.setAttribute('opacity', 0); mL.style.transform = 'translateX(-10px)'; mR.style.transform = 'translateX(10px)'; }, 400); }, () => {}, () => { keys.style.transform = 'rotate(20deg)'; ctx.later(() => { keys.style.transform = ''; }, 600); }, () => { spin = true; }];
          K.forEach((k, i) => { tx(s, k.cx, 166, N[i], 'sm'); const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); act[i](); }, N[i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Martin', 'teilt seinen Mantel mit einem Bettler.'], ['Nikolaus', 'drei goldene Kugeln: Er half heimlich armen Familien.'], ['Petrus', 'die Schlüssel des Himmelreichs'], ['Maria', 'ein Kranz aus zwölf Sternen']],
          ok: 'Heilige sind Menschen, die ihr Leben ganz an Gott ausgerichtet haben. Ihre Zeichen erzählen, wofür sie stehen.' })
      },
      { id: 'kd2', pts: 2,
        q: 'Die Germanen verehrten bei Geismar eine mächtige Eiche des Donnergottes Donar. Der heilige Bonifatius ließ sie um 723 fällen, und kein Blitz kam. Aus ihrem Holz baute er eine Kapelle für den Apostel Petrus. Was wollte er zeigen?',
        how: 'Fälle die Eiche.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine riesige Eiche in einem Hain; sie fällt, und aus ihrem Holz entsteht eine kleine Kapelle');
          s.append(sv('rect', { width: 420, height: 200, fill: U('dusk') })); put(s, `<path d="M0 176Q210 164 420 176V200H0Z" fill="${U('hill')}"/>`); fachMarke(s, 6, 6, 'Germanische Sagenwelt');
          const oak = put(s, `<path d="M200 178C204 150 196 120 204 90L216 90C224 120 216 150 222 178Z" fill="${U('wood')}"/>` + [[170, 70, 36], [210, 46, 44], [252, 70, 36], [186, 96, 28], [236, 98, 28]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a6a3a"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .55}" fill="#4f8a4a" opacity=".6"/>`).join(''), { style: 'transform-origin:212px 178px;transition:transform 1.6s ease-in' });
          const chapel = put(s, `<path d="M170 178V136L211 110L252 136V178Z" fill="${U('woodv')}"/><path d="M166 138L211 106L256 138" stroke="#3a2210" stroke-width="6" fill="none"/><path d="M211 106V88M204 94h14" stroke="${U('gold')}" stroke-width="3"/><path d="M200 178v-20a11 11 0 0 1 22 0v20Z" fill="#ffcf6a"/>`, { opacity: 0, style: 'transition:opacity 1.2s' });
          const hits = put(s, `<path d="M226 150l12 -4M226 158l14 0M226 166l12 4" stroke="#fff4c8" stroke-width="2"/>`, { opacity: 0 });
          sbtn(ctx, 'Eiche fällen', b => { b.disabled = true; [0, 1, 2].forEach(i => ctx.later(() => { hits.setAttribute('opacity', 1); ctx.later(() => hits.setAttribute('opacity', 0), 150); }, REDUCED ? 0 : i * 400));
            ctx.later(() => { oak.style.transform = 'rotate(84deg)'; ctx.cap('Die Eiche fällt. Kein Blitz, kein Donner.'); ctx.later(() => { oak.style.opacity = 0; chapel.setAttribute('opacity', 1); ctx.cap('Aus dem Holz wird eine Kapelle.'); }, REDUCED ? 0 : 1800); }, REDUCED ? 0 : 1300); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Donar hat keine Macht, nur der eine Gott.', ok: 1 }, { t: 'Bonifatius brauchte Brennholz für den Winter.', fb: 'Es ging nicht ums Holz, sondern um die Frage, wer wirklich Gott ist.' }, { t: 'Bäume sind böse und müssen gefällt werden.', fb: 'Christen achten die Schöpfung. Gefallen ist nur der Glaube an Donar.' }],
          ok: 'Bonifatius gilt als „Apostel der Deutschen“. Viele Kirchen in Bayern und Hessen tragen seinen Namen.' })
      }
    ]
  },
  {
    block: 4, title: 'Lebendige Steine', sub: 'R5 5',
    steps: [
      { id: 'ke1e', pts: 1, ein: 1,
        q: 'Im ersten Petrusbrief heißt es sinngemäß: Lasst euch als lebendige Steine zu einem geistigen Haus aufbauen (nach 1 Petr 2,5). Wer sind diese Steine?',
        how: 'Baue die Kirche auf.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Steine, die je ein kleines Licht tragen, setzen sich zu einer Kirche zusammen');
          s.append(sv('rect', { width: 420, height: 200, fill: U('night') })); sky(ctx, s, 30, 0, 0, 420, 120, 121); put(s, `<path d="M0 186H420V200H0Z" fill="${U('hilln')}"/>`);
          const St = []; const C = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a', '#ffc52e'];
          for (let r = 0; r < 6; r++) for (let c = 0; c < 8 - (r > 3 ? (r - 3) * 2 : 0); c++) { const w = 26, x = 210 - (8 - (r > 3 ? (r - 3) * 2 : 0)) * w / 2 + c * w + (r % 2) * 4, y = 172 - r * 18; St.push([put(s, `<rect x="-12" y="-8" width="24" height="16" rx="2" fill="${U('stone')}"/><circle r="5" fill="${U('glow')}"/><circle r="2" fill="${C[(r + c) % 6]}"/>`, { opacity: 0 }), x, y]); }
          const tower = put(s, `<path d="M198 64h24v-26l-12 -12 -12 12Z" fill="${U('stone')}"/><path d="M210 26V12M204 18h12" stroke="${U('gold')}" stroke-width="2"/>`, { opacity: 0 });
          const set = v => { const n = Math.round(St.length * v / 10); St.forEach(([g, x, y], i) => { g.setAttribute('opacity', i < n ? 1 : 0); g.setAttribute('transform', `translate(${x} ${y})`); }); tower.setAttribute('opacity', v === 10 ? 1 : 0); ctx.cap(v === 10 ? 'Jeder Stein ein Mensch: zusammen ein Haus für Gott.' : ''); };
          slider(ctx, { label: 'Bauen', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Menschen, die zur Kirche gehören', ok: 1 }, { t: 'die Steine im Kirchturm', fb: 'Der Brief meint mit „lebendig“ etwas, das Gebäudesteine nicht sind.' }, { t: 'nur die Priester und Bischöfe', fb: 'Alle Getauften sind gemeint, nicht nur die Priester.' }],
          ok: 'Eine Kirche aus Stein ist schön. Lebendig wird sie durch die Menschen, die darin glauben, beten und feiern.' })
      },
      { id: 'ke1', pts: 2,
        q: '„Kirche“ kann zweierlei heißen: das Gebäude oder die Gemeinschaft. Was ist jeweils gemeint?',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Links ein Kirchengebäude, rechts viele Lichter, die gemeinsam leuchten');
          s.append(sv('rect', { width: 420, height: 180, fill: U('dusk') })); put(s, `<path d="M0 160H420V180H0Z" fill="${U('hilln')}"/>`); BAU.gotik(s, 110, 160, .7);
          const L = Array.from({ length: 10 }, (_, i) => { const o = put(s, '', { transform: `translate(${270 + (i % 4) * 30 + (Math.floor(i / 4) % 2) * 15} ${70 + Math.floor(i / 4) * 30})` }); return put(o, `<circle r="12" fill="${U('glow')}"/><circle r="3.5" fill="#fff4c8"/>`); });
          tx(s, 110, 176, 'Gebäude', 'sm'); tx(s, 318, 176, 'Gemeinschaft', 'y sm');
          wob(ctx, L, 2, 1.5);
          return s;
        },
        ui: Task.classify({ cats: ['Gebäude', 'Gemeinschaft'],
          items: [{ t: 'Die Kirche hat einen hohen Turm.', a: 0 }, { t: 'Die Kirche feiert am Sonntag Gottesdienst.', a: 1 }, { t: 'Die Kirche wird renoviert.', a: 0 }, { t: 'Die Kirche sammelt für Menschen in Not.', a: 1 }, { t: 'Die Kirche bekommt neue Glocken.', a: 0 }, { t: 'Die Kirche heißt die Neuen willkommen.', a: 1 }],
          ok: 'Die Gemeinschaft gab es zuerst: Die ersten Christen trafen sich in Häusern, lange bevor es Kirchengebäude gab.' })
      },
      { id: 'ke2', pts: 2,
        q: 'In einer Pfarrei ist viel los. Wer macht was?',
        how: 'Tippe auf die Plakate im Schaukasten.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Schaukasten der Pfarrei mit fünf Plakaten: Glocke, Stern, Zelt, Noten und Herz');
          buehne(s, 420, 190, .92); put(s, `<rect x="14" y="14" width="392" height="156" rx="6" fill="${U('woodv')}"/><rect x="22" y="22" width="376" height="140" fill="#e8dcc0"/><rect x="22" y="22" width="376" height="140" fill="${U('glass')}"/>`);
          const P = [], X = [36, 110, 184, 258, 332];
          const art = [
            x => `<path d="M${x + 16} 90a14 14 0 0 1 28 0v12h-28Z" fill="${U('gold')}"/><circle cx="${x + 30}" cy="106" r="3" fill="${U('gold')}"/><path d="M${x + 30} 76v-8" stroke="${U('wood')}" stroke-width="3"/>`,
            x => `<path d="M${x + 30} 120V80" stroke="${U('wood')}" stroke-width="3"/><path d="${starPath(x + 30, 70, 16, 6, 8)}" fill="${U('gold')}"/>`,
            x => `<path d="M${x + 8} 120L${x + 30} 74L${x + 52} 120Z" fill="#3a7a4a"/><path d="M${x + 30} 74L${x + 38} 120H${x + 22}Z" fill="#2a5a34"/>`,
            x => `<path d="M${x + 20} 112V76l24 -6v34" stroke="#1a2240" stroke-width="3" fill="none"/><ellipse cx="${x + 16}" cy="112" rx="6" ry="4.5" fill="#1a2240"/><ellipse cx="${x + 40}" cy="104" rx="6" ry="4.5" fill="#1a2240"/>`,
            x => `<path d="M${x + 30} 116c-24 -14 -30 -40 -10 -40c6 0 10 4 10 8c0 -4 4 -8 10 -8c20 0 14 26 -10 40Z" fill="${U('redglass')}"/>`];
          const C = ['#5aa2ff', '#ffc52e', '#5fd17a', '#a58bff', '#ff6f9f'], N = ['Ministranten', 'Sternsinger', 'Jugendgruppe', 'Kirchenchor', 'Caritas'];
          X.forEach((x, i) => { const g = put(s, `<rect x="${x + 3}" y="${36 + (i % 2) * 4}" width="60" height="96" fill="#000" opacity=".2"/><rect x="${x}" y="${32 + (i % 2) * 4}" width="60" height="96" fill="#fbf9f4"/><rect x="${x}" y="${32 + (i % 2) * 4}" width="60" height="12" fill="${C[i]}"/><circle cx="${x + 30}" cy="${36 + (i % 2) * 4}" r="3" fill="${U('redglass')}"/>` + art[i](x), { style: 'transform-box:fill-box;transform-origin:center top;transition:transform .3s' }); P.push(g);
            const l = tx(s, x + 30, 152, '', 'sm'); l.setAttribute('style', 'fill:#1a2240;font-weight:700;font-size:9px');
            tap(g, () => { l.textContent = N[i]; if (!REDUCED) { g.style.transform = 'rotate(-3deg)'; ctx.later(() => { g.style.transform = ''; }, 300); } }, N[i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Ministranten', 'helfen am Altar beim Gottesdienst.'], ['Sternsinger', 'bringen den Segen und sammeln für Kinder in Not.'], ['Jugendgruppe', 'erleben Freizeit und Glauben gemeinsam.'], ['Kirchenchor', 'singt im Gottesdienst zur Ehre Gottes.'], ['Caritas', 'hilft Menschen in Not.']],
          ok: 'Mitmachen kann jeder. Viele Fünftklässler werden Ministranten oder ziehen als Sternsinger los.' })
      },
      { id: 'ke3', pts: 2,
        q: 'Warum ist die Feier der Eucharistie am Sonntag die Mitte des Gemeindelebens?',
        how: 'Läute die Glocke.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Altar mit Kelch und Hostienschale im Licht, darüber eine Glocke');
          put(s, `<rect width="420" height="200" fill="#141028"/><path d="M0 170H420V200H0Z" fill="${U('floor')}"/>`);
          const glow = put(s, `<circle cx="210" cy="110" r="120" fill="${U('glow')}"/>`, { opacity: .25, style: 'transition:opacity .8s' });
          altar(s, 210, 186, 170, 1); kelch(s, 230, 134, .6); patene(s, 186, 132, .7); const F = [candle(s, 140, 134, 34, null, 9), candle(s, 280, 134, 34, null, 9)]; flicker(ctx, F);
          const bell = put(s, `<path d="M0 -24c-12 0 -16 10 -16 22l-4 10h40l-4 -10c0 -12 -4 -22 -16 -22Z" fill="${U('gold')}"/><circle cy="10" r="4" fill="${U('gold')}"/><path d="M0 -24v-8" stroke="${U('wood')}" stroke-width="3"/>`, { transform: 'translate(360 60)' });
          const waves = put(s, `<path d="M386 46a22 22 0 0 1 0 28M394 40a32 32 0 0 1 0 40" stroke="#ffe9a0" stroke-width="2" fill="none"/>`, { opacity: 0 });
          tap(bell, () => { glow.setAttribute('opacity', .8); waves.setAttribute('opacity', 1); play(ctx, 1, k => bell.setAttribute('transform', `translate(360 60) rotate(${(20 * Math.sin(k * 12) * (1 - k)).toFixed(1)} 0 -30)`), () => waves.setAttribute('opacity', 0)); ctx.cap('Bei der Wandlung läutet die Glocke.'); }, 'Glocke');
          sbtn(ctx, 'Glocke läuten', () => bell.dispatchEvent(new Event('click')));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil Christus in Brot und Wein selbst gegenwärtig ist.', ok: 1 }, { t: 'Weil man sich dort einmal pro Woche trifft und die Neuigkeiten erfährt.', fb: 'Gemeinschaft gehört dazu. Die Mitte ist aber Christus selbst.' }, { t: 'Weil der Pfarrer eine Rede hält.', fb: 'Die Predigt gehört zum Wortgottesdienst. Die Mitte ist die Feier von Brot und Wein.' }],
          ok: 'Darum steht der Altar in der Mitte der Kirche. Von hier aus geht die Gemeinde in die Woche.' })
      }
    ]
  }
];