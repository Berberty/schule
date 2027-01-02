'use strict';/*teil*/

/* ================= Ethik 6 · Lernbereich 3: Dem Anderen begegnen ================= */
function gesicht(s, x, y, mund, col = '#ffc52e', r = 22) { const g = sv('g', {}); g.append(sv('circle', { cx: x, cy: y, r, fill: col, stroke: '#0d1630', 'stroke-width': 1.5 }), sv('circle', { cx: x - r * 0.35, cy: y - r * 0.2, r: 2.6, fill: '#0d1630' }), sv('circle', { cx: x + r * 0.35, cy: y - r * 0.2, r: 2.6, fill: '#0d1630' }), sv('path', { d: `M${x - r * 0.4} ${y + r * 0.35}Q${x} ${y + r * 0.35 + mund * r * 0.4} ${x + r * 0.4} ${y + r * 0.35}`, stroke: '#0d1630', 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round' })); s.append(g); return g; }

function HERO3(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Brücke spannt sich über einen Fluss; von beiden Ufern gehen zwei Menschen aufeinander zu und geben sich in der Mitte die Hand');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 50, 10, 10, 580, 120, 9);
  s.append(sv('path', { d: 'M0 200Q300 236 600 200V300H0Z', fill: '#1f4f9a' }), sv('path', { d: 'M0 184H132V300H0ZM468 184H600V300H468Z', fill: '#2f5a3a' }));
  /* Oberkante der Brücke: genau die Linie, auf der die Figuren gehen */
  const oben = x => { const t = (x - 110) / 380; return t < 0 || t > 1 ? 184 : 184 - 44 * Math.sin(Math.PI * t) ** 2; };
  const X = [...Array(39)].map((_, i) => 110 + i * 10), P = (v, d) => v.map(x => `${x} ${(oben(x) + d).toFixed(1)}`).join('L');
  for (let i = 1; i < 6; i++) { const x = 132 + i * 56, y = oben(x); s.append(sv('path', { d: `M${x} ${(y + 8).toFixed(1)}V236`, stroke: '#8a5a2c', 'stroke-width': 8 })); }
  s.append(sv('path', { d: `M${P(X, 0)}L${P(X.slice().reverse(), 14)}Z`, fill: '#c8955a' }));
  const K = 1.8, L = figurSeiteErw(s, 0, 0, '#ffc52e', K, 'geht'), R = figurSeiteErw(s, 0, 0, '#5aa2ff', K, 'geht', { links: 1 });
  host.append(el('div', { class: 'sc-cap', text: 'Wer auf andere zugeht, baut Brücken.' }));
  const lage = k => {
    const u = Math.min(1, k / 0.88), e = u < 0.9 ? u / 0.95 : 1 - (1 - u) ** 2 * 5.263, h = Math.max(0, Math.min(1, (k - 0.86) / 0.14)), weg = 222 * e;
    [[L, 55 + weg, 1], [R, 545 - weg, -1]].forEach(([f, x, m], i) => {
      f.setAttribute('transform', `translate(${x.toFixed(1)} ${oben(x).toFixed(1)}) scale(${K})`);
      const q = (weg / 30 + i * 0.3) % 1, a = (1 - ease(h)) * Math.min(1, (1 - u) * 12 + 0.12), st = v => (v < 0.5 ? 1 - 4 * v : 4 * v - 3) * 9 * a, vor = st(q), rueck = st((q + 0.5) % 1), S = [0, -36];
      const pose = { sp: [-1, -2, 6], ankleF: vor, ankleB: rueck, wristF: [4 + rueck * 0.7, -48], wristB: [2 + vor * 0.7, -48] };
      if (h > 0) greif(f, [m * lerp(4, 23 / K, ease(h)), lerp(-19, -27, ease(h))], null, { pose, offen: h < 0.95 }); else f.f.pose(pose);
    });
  };
  if (REDUCED) { lage(1); return; } lage(0);
  ctx.add({ t: 0, tick(dt) { if (this.t >= 9) return; this.t = Math.min(9, this.t + dt); lage(this.t / 9); } });
}

ALLCOURSE.push(
  {
    block: 2, title: 'Toleranz und Solidarität', sub: 'E6 3',
    steps: [
      { id: 'm3a1e', pts: 1, ein: 1,
        q: 'Esel, Hund, Katze und Hahn sind alt und werden von ihren Besitzern verstoßen. Wie vertreiben sie die Räuber aus dem Haus?',
        how: 'Stell die Tiere aufeinander.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein erleuchtetes Fenster in der Nacht; davor stellen sich vier Tiere übereinander und werfen einen riesigen Schatten');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#0c0640' }), sv('rect', { x: 0, y: 180, width: 420, height: 20, fill: '#2a2a20' }));
          s.append(sv('rect', { x: 250, y: 50, width: 140, height: 130, fill: '#5a4030' }), sv('rect', { x: 290, y: 80, width: 60, height: 50, fill: '#ffd75e' }));
          const T = [
            ['Esel', 'M-34 0V-30H34V0ZM20 -30L40 -56L50 -50L34 -26Z', '#8f9cc0', 0],
            ['Hund', 'M-22 0V-20H22V0ZM14 -20L28 -34L34 -26L22 -16Z', '#c8955a', -30],
            ['Katze', 'M-14 0V-14H14V0ZM8 -14L10 -24L14 -18L18 -24L18 -12Z', '#a58bff', -50],
            ['Hahn', 'M-8 0Q-12 -14 0 -16Q10 -16 10 -6L4 0ZM2 -16l2 -6 3 5 3 -5 1 7Z', '#d94a4a', -64]];
          const G = T.map(([n, d, c], i) => { const g = sv('g', {}); g.append(sv('path', { d, fill: c, stroke: '#0d1630', 'stroke-width': 1.5 })); s.append(g); return g; });
          const schatten = sv('path', { d: 'M290 130V104Q296 84 306 98L312 82L320 100Q328 78 334 96L342 86L350 108V130Z', fill: '#0a0a14', opacity: 0 }); s.insertBefore(schatten, G[0]);
          const set = k => G.forEach((g, i) => { const x0 = 40 + i * 50, y0 = 180, x1 = 236, y1 = 180 + T[i][3]; g.setAttribute('transform', `translate(${lerp(x0, x1, k).toFixed(1)} ${lerp(y0, y1, k).toFixed(1)})`); });
          set(0);
          sbtn(ctx, 'Aufeinander!', b => { b.disabled = true; play(ctx, 1.2, set, () => { schatten.setAttribute('opacity', 0.85); ctx.cap('Ein Ungeheuer am Fenster! Die Räuber fliehen.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gemeinsam, denn zusammen sind sie stark genug.', ok: 1 }, { t: 'Der stärkste von ihnen kämpft allein, die anderen warten.', fb: 'Keiner von ihnen wäre allein stark genug.' }, { t: 'Sie bezahlen die Räuber, damit sie gehen.', fb: 'Sie haben nichts. Was sie haben, ist einander.' }],
          ok: 'Das Märchen von den Bremer Stadtmusikanten erzählt von Solidarität: Wer füreinander einsteht, ist stärker.' })
      },
      { id: 'm3a1', pts: 2,
        q: 'Toleranz heißt: andere Meinungen und Lebensweisen gelten lassen. Wo liegt die Grenze?',
        how: 'Tippe auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Waage; auf einer Seite viele bunte Kugeln, auf der anderen ein Schild mit der Aufschrift Würde');
          s.append(sv('path', { d: 'M210 40V160M170 160H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const balken = sv('g', {}); balken.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 }), sv('path', { d: 'M90 0l-30 50h60ZM330 0l-30 50h60Z', fill: 'none', stroke: '#c8a060', 'stroke-width': 2 }), sv('path', { d: 'M60 50h60M300 50h60', stroke: '#c8a060', 'stroke-width': 4 }));
          [0, 1, 2, 3, 4, 5].forEach(i => balken.append(sv('circle', { cx: 70 + (i % 3) * 20, cy: 42 - Math.floor(i / 3) * 14, r: 7, fill: FARB[i] })));
          const sch = sv('g', {}); sch.append(sv('rect', { x: 300, y: 18, width: 60, height: 28, rx: 4, fill: '#eef2fb' })); tx(sch, 330, 37, 'Würde', 'ink sm'); balken.append(sch);
          balken.setAttribute('transform', 'translate(0 40)'); s.append(balken);
          tap(balken, () => ctx.cap('Vielfalt hat Platz, solange niemandes Würde verletzt wird.'), 'Waage');
          return s;
        },
        ui: Task.classify({ cats: ['tolerieren', 'nicht hinnehmen'],
          items: [{ t: 'ein anderer Musikgeschmack', a: 0 }, { t: 'eine andere Religion', a: 0 }, { t: 'kein Fleisch essen', a: 0 }, { t: 'jemanden wegen seiner Herkunft beschimpfen', a: 1 }, { t: 'Gewalt gegen Schwächere', a: 1 }, { t: 'jemanden dauerhaft ausschließen', a: 1 }],
          ok: 'Toleranz ist keine Gleichgültigkeit: Wo Menschen verletzt werden, ist Widerspruch gefragt.' })
      },
      { id: 'm3a2', pts: 2,
        q: 'Was macht eine echte Freundschaft aus?',
        how: 'Lass das Wetter wechseln.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Figuren; bei Sonne hält eine den Schirm geschlossen, bei Regen hält sie ihn offen über beide');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#5aa2ff' }); s.append(sk, sv('rect', { x: 0, y: 160, width: 420, height: 20, fill: '#4f8f3f' }));
          const sonne = sv('circle', { cx: 360, cy: 40, r: 20, fill: '#ffd75e' }); s.append(sonne);
          const regen = sv('g', { opacity: 0 }); const r = RND(3); for (let i = 0; i < 40; i++) { const x = r() * 420, y = r() * 150; regen.append(sv('path', { d: `M${x.toFixed(0)} ${y.toFixed(0)}l-3 10`, stroke: '#9fc4ff', 'stroke-width': 2 })); } s.append(regen);
          const a = figurSeite(s, 188, 160, '#ffc52e', 1.5, 'steht'); figur(s, 238, 161, '#a58bff', 1.5);
          const auf = sv('g', {}, sv('path', { d: 'M13.5 -29V-68', stroke: '#6b4422', 'stroke-width': 1.8, 'stroke-linecap': 'round' }), sv('path', { d: 'M-24 -50Q15 -86 54 -50Z', fill: '#d94a4a' })), zu = sv('g', {}, sv('path', { d: 'M13 -30V-1', stroke: '#6b4422', 'stroke-width': 1.8, 'stroke-linecap': 'round' }), sv('path', { d: 'M13 -3L9.6 -19Q13 -23 16.4 -19Z', fill: '#d94a4a' })); gegen(a, auf, zu);
          const set = v => { const reg = v === 1; greif(a, reg ? [13.5, -36] : [13, -26.5]); auf.style.display = reg ? '' : 'none'; zu.style.display = reg ? 'none' : ''; sk.setAttribute('fill', reg ? '#3a4a6a' : '#5aa2ff'); sonne.setAttribute('opacity', reg ? 0 : 1); regen.setAttribute('opacity', reg ? 1 : 0); ctx.cap(reg ? 'Ein Freund ist auch da, wenn es regnet.' : 'Bei Sonnenschein ist es leicht, Freunde zu haben.'); };
          slider(ctx, { label: 'Wetter', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'Regen' : 'Sonne', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['echte Freundschaft', 'eher nicht'],
          items: [{ t: 'zuhören, wenn es dem anderen schlecht geht', a: 0 }, { t: 'ehrlich sagen, wenn einen etwas stört', a: 0 }, { t: 'ein Geheimnis für sich behalten', a: 0 }, { t: 'nur kommen, wenn es etwas umsonst gibt', a: 1 }, { t: 'hinter dem Rücken lästern', a: 1 }, { t: 'verlangen, dass der andere keine weiteren Freunde hat', a: 1 }],
          ok: 'Freundschaft beruht auf Gegenseitigkeit: Beide geben, beide bekommen.' })
      },
      { id: 'm3a3', pts: 2,
        q: 'Amira ist neu in der Klasse. Sie ist mit ihrer Familie aus Syrien gekommen und spricht noch wenig Deutsch. Was hilft ihr am meisten?',
        how: 'Mach in der Pause Platz.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Schulhof; eine Gruppe steht im Kreis, eine Figur steht allein am Rand');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#3a4a6a' }), sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#5a5a6a' }));
          const K = [0, 1, 2, 3, 4].map(i => figur(s, 0, 0, FARB[i], 1.4));
          const A = figurSeite(s, 0, 0, '#5fd17a', 1.4, 'geht', { links: 1 });
          const set = k => { K.forEach((f, i) => { const a = (i / 5) * 2 * Math.PI + k * 0.6, r = 56; f.setAttribute('transform', `translate(${(150 + r * Math.cos(a)).toFixed(1)} ${(152 + 9 * Math.sin(a)).toFixed(1)}) scale(1.4)`); }); A.setAttribute('transform', `translate(${lerp(372, 226, k).toFixed(1)} 156) scale(1.4)`); };
          set(0);
          sbtn(ctx, 'Platz machen', b => { b.disabled = true; play(ctx, 1.2, set, () => ctx.cap('Ein „Komm, mach mit!“ braucht keine perfekte Grammatik.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie zum Mitmachen einladen, auch mit Gesten.', ok: 1 }, { t: 'Warten, bis sie gut Deutsch spricht, und dann mit ihr reden.', fb: 'Gerade durch das Mitmachen lernt sie die Sprache.' }, { t: 'Über sie reden, sie versteht es ja nicht.', fb: 'Sie versteht mehr, als man denkt. Und sie merkt, dass über sie geredet wird.' }],
          ok: 'Wer fremd ist, braucht vor allem eines: jemanden, der den ersten Schritt macht.' })
      }
    ]
  },
  {
    block: 2, title: 'Missverständnisse und Konflikte', sub: 'E6 3',
    steps: [
      { id: 'm3b1e', pts: 1, ein: 1,
        q: 'Nina schreibt nach dem Spiel nur: „Na toll.“ Wie ist das gemeint?',
        how: 'Lies die Nachricht mit verschiedenen Gesichtern.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Nachricht „Na toll.“ und daneben ein Gesicht, das mal lacht, mal böse und mal traurig schaut');
          bildschirm(s, 40, 40, 180, 100, '#101a36'); blase(s, 70, 92, 'Na toll.', '#5a3a5a');
          let g = gesicht(s, 320, 90, 1, '#ffc52e', 34);
          const M = [[1, 'begeistert?'], [-1, 'enttäuscht?'], [0, 'genervt?']];
          const set = v => { g.remove(); g = gesicht(s, 320, 90, M[v][0], ['#ffc52e', '#9fc4ff', '#ff8a4c'][v], 34); ctx.cap('Gleiche Worte, ganz andere Bedeutung: ' + M[v][1]); };
          slider(ctx, { label: 'Gesicht', min: 0, max: 2, step: 1, value: 0, fmt: v => M[v][1], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das weiß man nicht, darum fragt man lieber nach.', ok: 1 }, { t: 'Nina ist begeistert, sie hat ja „toll“ geschrieben.', fb: 'Probiere die Gesichter: Es kann auch das Gegenteil heißen.' }, { t: 'Nina ist sauer, man sollte ihr ebenso knapp antworten.', fb: 'Vielleicht. Vielleicht auch nicht. Wer nachfragt, vermeidet Streit.' }],
          ok: 'Viele Streitigkeiten in Chats beginnen mit einem Missverständnis.' })
      },
      { id: 'm3b1', pts: 2,
        q: 'Jonas ist sauer, weil er beim Fußball nie den Ball bekommt. Welche Antwort zeigt, dass du wirklich zuhörst?',
        how: 'Halte den Spiegel hin.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Figur spricht, die andere hält einen Spiegel, in dem dieselbe Sprechblase erscheint');
          figurSeite(s, 100, 150, '#ff8a4c', 1.5, 'steht'); figurSeite(s, 322, 151, '#5aa2ff', 1.5, 'steht', { links: 1 });
          blase(s, 40, 50, 'Nie spielt mir einer zu!', '#5a3a5a');
          const sp = sv('g', { opacity: 0 }); sp.append(sv('ellipse', { cx: 260, cy: 100, rx: 22, ry: 32, fill: '#9fc4ff', stroke: '#8f9cc0', 'stroke-width': 4 })); s.append(sp);
          const ant = blase(s, 190, 30, 'Du fühlst dich übergangen?', '#2f66c4'); ant.setAttribute('opacity', 0);
          sbtn(ctx, 'Spiegeln', b => { b.disabled = true; sp.setAttribute('opacity', 1); ctx.later(() => { ant.setAttribute('opacity', 1); ctx.cap('In eigenen Worten wiederholen, was man verstanden hat.'); }, REDUCED ? 0 : 500); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: '„Du ärgerst dich, weil du das Gefühl hast, übergangen zu werden?“', ok: 1 }, { t: '„Dann musst du halt besser spielen.“', fb: 'Das ist ein Urteil, kein Zuhören.' }, { t: '„Mir ist das auch schon mal passiert, letzte Woche …“', fb: 'Jetzt redest du über dich. Jonas ist noch nicht fertig.' }],
          ok: 'Wer spiegelt, zeigt: Ich habe dich verstanden. Danach lässt sich viel leichter eine Lösung finden.' })
      },
      { id: 'm3b2', pts: 2,
        q: 'Ich-Botschaft oder Du-Vorwurf? Ordne zu.',
        how: 'Tippe auf die beiden Pfeile.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Pfeil zeigt auf den anderen, ein zweiter zeigt auf das eigene Herz');
          figur(s, 120, 140, '#ffc52e', 1.6); figur(s, 300, 140, '#a58bff', 1.6);
          const A = sv('path', { d: 'M150 90H260l-10 -8M260 90l-10 8', stroke: '#d94a4a', 'stroke-width': 4, fill: 'none' }), B = sv('path', { d: 'M120 40v40l-6 -8M120 80l6 -8', stroke: '#5fd17a', 'stroke-width': 4, fill: 'none' });
          s.append(A, B);
          tapZone(s, 146, 72, 120, 36, () => ctx.cap('„Du bist immer so gemein!“ Der andere fühlt sich angegriffen und wehrt sich.'), 'Pfeil zum anderen');
          tapZone(s, 100, 30, 40, 56, () => ctx.cap('„Ich bin traurig, wenn …“ Der andere erfährt, wie es dir geht.'), 'Pfeil zu sich');
          return s;
        },
        ui: Task.classify({ cats: ['Ich-Botschaft', 'Du-Vorwurf'],
          items: [{ t: 'Ich ärgere mich, wenn du zu spät kommst.', a: 0 }, { t: 'Ich möchte nicht, dass du mein Heft nimmst.', a: 0 }, { t: 'Mir tut es weh, wenn ihr lacht.', a: 0 }, { t: 'Du kommst ja immer zu spät!', a: 1 }, { t: 'Du klaust dauernd meine Sachen.', a: 1 }, { t: 'Ihr seid so fies!', a: 1 }],
          ok: 'Eine Ich-Botschaft hilft auch beim Nein-Sagen: klar, ruhig und ohne den anderen anzugreifen.' })
      },
      { id: 'm3b3', pts: 2,
        q: 'Ein Müller prahlt vor dem König: „Meine Tochter kann Stroh zu Gold spinnen.“ Was folgt daraus für sie?',
        how: 'Lass den Prahler reden.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Raum voller Stroh mit einem Spinnrad; eine junge Frau hält das Rad; die Tür wird verschlossen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#3a2a20' }), sv('rect', { x: 0, y: 160, width: 420, height: 30, fill: '#5a4030' }));
          const stroh = sv('g', { opacity: 0.2 }); const r = RND(8); for (let i = 0; i < 60; i++) { const x = 20 + r() * 200, y = 100 + r() * 60; stroh.append(sv('path', { d: `M${x.toFixed(0)} ${y.toFixed(0)}l${(r() * 20 - 10).toFixed(0)} -12`, stroke: '#e8c66a', 'stroke-width': 2 })); } s.append(stroh);
          s.append(sv('circle', { cx: 300, cy: 110, r: 36, fill: 'none', stroke: '#a8723c', 'stroke-width': 4 }), sv('path', { d: 'M300 110L330 160M300 110L278 160M300 74V146M264 110H336', stroke: '#a8723c', 'stroke-width': 2 }));
          s.append(sv('path', { d: 'M232 141H262M236 141V160M258 141V160', stroke: '#6b4422', 'stroke-width': 4 })); const f = figurSeite(s, 246, 160, '#c8b4ff', 1.6, 'bank', { hair: 'zopf', antik: { rock: '#7a5a8a', lang: 1, guertel: '#5a3a1e', borte: '#7a5a8a' }, pose: { hip: [0, -33], ankleF: 18, ankleB: 14 } }); greif(f, [11.7, -29], [12.6, -23]);
          const tuer = sv('rect', { x: 380, y: 50, width: 36, height: 110, fill: '#6b4422', stroke: '#3a2a20', 'stroke-width': 2 }); s.append(tuer);
          const prahl = blase(s, 20, 30, 'Sie kann Stroh zu Gold spinnen!', '#5a4a8a'); prahl.setAttribute('opacity', 0);
          sbtn(ctx, 'Prahlen', b => { b.disabled = true; prahl.setAttribute('opacity', 1); ctx.later(() => { stroh.setAttribute('opacity', 1); tuer.setAttribute('fill', '#3a2a20'); ctx.cap('Der König sperrt sie ein: Bis morgen Gold, sonst droht der Tod.'); }, REDUCED ? 0 : 700); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie gerät in Not, weil sie Unmögliches leisten soll.', ok: 1 }, { t: 'Sie wird reich, weil ihr Vater sie gelobt hat.', fb: 'Sie kann es ja gar nicht. Die Prahlerei wird für sie gefährlich.' }, { t: 'Nichts, Prahlen ist harmlos.', fb: 'Im Märchen „Rumpelstilzchen“ beginnt damit das ganze Unglück.' }],
          ok: 'Am Ende verrät sich auch Rumpelstilzchen selbst, weil es um das Feuer tanzt und laut prahlt.' })
      }
    ]
  },
  {
    block: 2, title: 'Dazugehören', sub: 'E6 3',
    steps: [
      { id: 'm3c1e', pts: 1, ein: 1,
        q: 'Knülle das Blatt zusammen und streiche es wieder glatt. Was passiert mit den Falten?',
        how: 'Knüllen, dann glattstreichen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein weißes Blatt wird zerknüllt und wieder geglättet; die Knicke bleiben sichtbar');
          const bl = sv('path', { fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 1.5 }), kn = sv('path', { fill: 'none', stroke: '#9aa6c4', 'stroke-width': 1.2, opacity: 0 }); s.append(bl, kn);
          const r = RND(4), P = 16, rand = Array.from({ length: P }, () => 0.35 + r() * 0.3);
          const form = k => { let d = ''; for (let i = 0; i < P; i++) { const a = i / P * 2 * Math.PI, ecke = Math.min(1 / Math.abs(Math.cos(a)), 1 / Math.abs(Math.sin(a))) * 0.72, rr = lerp(ecke, rand[i], k), x = 210 + 100 * rr * Math.cos(a), y = 90 + 70 * rr * Math.sin(a); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } bl.setAttribute('d', d + 'Z'); };
          kn.setAttribute('d', 'M150 50L190 100L170 140M190 100L250 80L270 130M250 80L240 30M210 120L290 60');
          form(0);
          sbtn(ctx, 'Knüllen', b => { b.disabled = true; play(ctx, 0.8, form, () => ctx.cap('„Du bist doof.“ „Keiner mag dich.“')); });
          sbtn(ctx, 'Glattstreichen', b => { b.disabled = true; play(ctx, 0.8, k => form(1 - k), () => { kn.setAttribute('opacity', 1); ctx.cap('„Tut mir leid.“ Das Blatt ist wieder glatt, doch die Knicke bleiben.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie bleiben, so wie verletzende Worte im Gedächtnis bleiben.', ok: 1 }, { t: 'Sie verschwinden ganz, wenn man lange genug darüberstreicht.', fb: 'Streich es glatt und schau genau hin.' }, { t: 'Das Blatt wird glatter als vorher.', fb: 'Ein geknicktes Blatt wird nie mehr ganz glatt.' }],
          ok: 'Darum lohnt es sich, vor dem Reden nachzudenken. Und eine ehrliche Entschuldigung ist trotzdem wichtig.' })
      },
      { id: 'm3c1', pts: 2,
        q: 'Im Märchen vom hässlichen Entlein wird ein graues Küken von allen verspottet, weil es anders aussieht. Wer hat einen Fehler gemacht?',
        how: 'Lass die Jahreszeiten vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Auf einem Teich schwimmen gelbe Küken und ein graues Küken; am Ende ist aus dem grauen ein Schwan geworden');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#9fc4ff' }), teich = sv('ellipse', { cx: 210, cy: 140, rx: 220, ry: 50, fill: '#2f66c4' }); s.append(sk, teich);
          const eis = sv('g', { opacity: 0 }); eis.append(sv('path', { d: 'M40 150l40 -8 26 12 38 -10M196 172l30 -10 34 8 30 -12M330 134l26 8 30 -8M80 142l-8 -20M226 162l-6 -18', fill: 'none', stroke: '#eef2fb', 'stroke-width': 2 })); [[30, 30], [74, 62], [112, 20], [150, 78], [186, 40], [228, 16], [262, 66], [300, 28], [342, 74], [380, 36], [404, 84], [20, 84]].forEach(([x, y]) => eis.append(sv('circle', { cx: x, cy: y, r: 3, fill: '#ffffff' }))); s.append(eis);
          const kueken = x => { const g = sv('g', {}); g.append(sv('ellipse', { cx: 0, cy: 0, rx: 12, ry: 8, fill: '#ffd75e' }), sv('circle', { cx: 9, cy: -8, r: 6, fill: '#ffd75e' }), sv('path', { d: 'M14 -8l6 2-6 2Z', fill: '#ff8a4c' })); g.setAttribute('transform', `translate(${x} 130)`); s.append(g); return g; };
          const gelb = [70, 110, 150].map(kueken);
          const grau = sv('g', {}); s.append(grau);
          const set = v => { grau.replaceChildren(); const k = v / 3; if (v < 3) grau.append(sv('ellipse', { cx: 0, cy: 0, rx: 14 + 4 * k, ry: 9 + 2 * k, fill: '#7a7a8a' }), sv('circle', { cx: 11, cy: -9, r: 7, fill: '#7a7a8a' }), sv('path', { d: 'M17 -9l6 2-6 2Z', fill: '#3a3a4a' })); else grau.append(sv('path', { d: 'M-36 -18C-31 -2 -22 9 -2 9C17 9 27 2 26 -8C25 -19 15 -23 16 -35C17 -40 21 -41 25 -39C29 -41 28 -48 21 -49C12 -50 8 -43 9 -34C10 -25 14 -20 8 -14C-4 -20 -22 -12 -36 -18Z', fill: '#eef2fb', stroke: '#9aa6c4' }), sv('path', { d: 'M26.4 -46l9 5.5-10 1.4Z', fill: '#ff8a4c' }));
            grau.setAttribute('transform', `translate(${[200, 370, 280, 300][v]} 130)`); gelb.forEach(g => { g.style.display = v === 2 ? 'none' : ''; }); teich.setAttribute('fill', v === 2 ? '#a9cbe8' : '#2f66c4'); eis.setAttribute('opacity', v === 2 ? 1 : 0); sk.setAttribute('fill', ['#9fc4ff', '#c8a87a', '#8fa3c4', '#9fd8ff'][v]); ctx.cap(['Sommer: Alle lachen über das graue Küken.', 'Herbst: Es läuft davon.', 'Winter: Es friert allein.', 'Frühling: Ein Schwan!'][v]); };
          slider(ctx, { label: 'Jahreszeit', min: 0, max: 3, step: 1, value: 0, fmt: v => ['Sommer', 'Herbst', 'Winter', 'Frühling'][v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die anderen Tiere, weil sie es ausgegrenzt haben.', ok: 1 }, { t: 'Das Entlein, weil es anders war und sich nicht anpasste.', fb: 'Niemand ist schuld daran, wie er aussieht.' }, { t: 'Niemand, am Ende ist ja alles gut.', fb: 'Das Entlein musste einen ganzen Winter allein leiden.' }],
          ok: 'Das Märchen schrieb Hans Christian Andersen. Die Frage an uns: Hätten die anderen es auch gut behandeln müssen, wenn es nie ein Schwan geworden wäre? Ja.' })
      },
      { id: 'm3c2', pts: 2,
        q: 'Vor dem Rathaus gibt es nur eine Treppe. Was ändert eine Rampe?',
        how: 'Bau die Rampe.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Eingang mit Treppe; eine Figur im Rollstuhl steht davor; dann wird eine Rampe angebaut');
          s.append(sv('rect', { x: 0, y: 160, width: 420, height: 20, fill: '#5a5a6a' }), sv('rect', { x: 300, y: 40, width: 120, height: 80, fill: '#8a7a6a' }), sv('rect', { x: 340, y: 60, width: 40, height: 60, fill: '#3a2a20' }));
          for (let i = 0; i < 4; i++) s.append(sv('rect', { x: 250 + i * 12, y: 120 + (3 - i) * 10 + 0, width: 70 - i * 12, height: 10, fill: '#a8a8b8', stroke: '#6a6a7a' }));
          const rampe = sv('path', { d: 'M60 160L250 120V160Z', fill: '#c8a060', opacity: 0 }); s.append(rampe);
          const rs = sv('g', {}); rs.append(sv('path', { d: 'M-10 -40H-14M-10 -40L-8 -22H10L14 -6H19M10 -22L12 -6', stroke: '#b8c2d8', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), sv('rect', { x: -9, y: -24, width: 19, height: 3, rx: 1, fill: '#2a3050' }), sv('circle', { cx: 13, cy: -3, r: 3, fill: '#2a2a34', stroke: '#b8c2d8', 'stroke-width': 1 }));
          const rad = sv('g', {}); rad.append(sv('circle', { cx: -2, cy: -10, r: 10, fill: 'none', stroke: '#2a2a34', 'stroke-width': 2.6 }), sv('circle', { cx: -2, cy: -10, r: 8.4, fill: 'none', stroke: '#d0d6e4', 'stroke-width': 0.8 }), sv('path', { d: 'M-2 -18V-2M-10 -10H6M-7.7 -15.7L3.7 -4.3M-7.7 -4.3L3.7 -15.7', stroke: '#9aa2b8', 'stroke-width': 0.5 }), sv('circle', { cx: -2, cy: -10, r: 1.4, fill: '#d0d6e4' })); figurSeite(rs, 1, -10.5, '#5fd17a', 0.9, 'bank', { pose: { ankleF: 16, ankleB: 14, wristF: [10, -22], wristB: [8, -21] } }); rs.append(rad); s.append(rs);
          const pos = (x, y) => rs.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.55)`); pos(30, 160);
          sbtn(ctx, 'Rampe bauen', b => { b.disabled = true; rampe.setAttribute('opacity', 1); play(ctx, 1.8, k => { const x = lerp(30, 330, k); pos(x, x < 60 ? 160 : x < 250 ? 160 - (x - 60) / 190 * 40 : 120); }, () => ctx.cap('Davon haben auch Eltern mit Kinderwagen und Menschen mit Rollkoffer etwas.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Alle können hinein: Das ist Inklusion.', ok: 1 }, { t: 'Nichts, Menschen im Rollstuhl können ja draußen warten.', fb: 'Auch sie haben ein Recht darauf, aufs Rathaus zu gehen.' }, { t: 'Sie ist nur für wenige Menschen gut.', fb: 'Probiere es aus: Viele profitieren davon.' }],
          ok: 'Nach dem Grundgesetz darf niemand wegen einer Behinderung benachteiligt werden (Art. 3 GG).' })
      },
      { id: 'm3c3', pts: 2,
        q: 'Eine Gruppe soll gemeinsam ein Plakat gestalten. Welche Aufgabe hat welche Rolle?',
        how: 'Stell die Gruppe zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Figuren um einen Tisch mit einem Plakat; eine hält eine Uhr, eine einen Stift, eine eine Schere, eine spricht');
          s.append(sv('rect', { x: 140, y: 70, width: 140, height: 70, rx: 6, fill: '#eef2fb' }));
          const R = [[104, 74, '#ffc52e', 0], [318, 72, '#5aa2ff', 1], [108, 164, '#ff6f9f', 0], [312, 162, '#5fd17a', 1]].map(([x, y, c, l]) => figurSeite(s, x, y, c, 1.35, 'steht', { links: l }));
          const uhr = sv('g', {}, sv('circle', { cx: 13, cy: -38, r: 7.5, fill: '#eef2fb', stroke: '#ffc52e', 'stroke-width': 1.8 }), sv('path', { d: 'M13 -38V-43M13 -38H16.5', stroke: '#1a2a52', 'stroke-width': 1.4 })), stift = sv('path', { d: 'M-10.5 -31.5L-17.5 -20.5L-18.6 -16.4L-15.4 -19.2L-8.4 -30.2Z', fill: '#8fc0ff' }),
            schere = sv('path', { d: 'M-12 -27L-22 -36M-12 -27L-23 -31', stroke: '#dfe5f2', 'stroke-width': 1.8, 'stroke-linecap': 'round' }), ruf = blase(s, 124, 92, 'Los!', '#b04a72');
          gegen(R[0], uhr); gegen(R[1], stift); gegen(R[3], schere); const D = [uhr, stift, schere, ruf]; D.forEach(d => d.style.display = 'none');
          sbtn(ctx, 'Rollen verteilen', b => { b.disabled = true; D.forEach(d => d.style.display = ''); greif(R[0], [13, -30]); greif(R[1], [-13, -26]); greif(R[3], [-11.5, -26.5]); ctx.cap('Jeder hat eine Aufgabe, und alle arbeiten am selben Plakat.'); });
          return s;
        },
        ui: Task.match({
          pairs: [['Zeitwächter', 'achtet darauf, dass die Gruppe rechtzeitig fertig wird'], ['Schreiber', 'hält die Ergebnisse fest'], ['Sprecher', 'stellt das Plakat der Klasse vor'], ['Materialchef', 'besorgt Papier, Stifte und Schere']],
          ok: 'Gute Teamarbeit heißt: Jeder trägt Verantwortung, und keiner macht alles allein.' })
      }
    ]
  }
);

/* ================= Ethik 6 · Lernbereich 4: Konsum und Freizeit ================= */
function tuete(s, x, y, col = '#c8955a') { const g = sv('g', {}); g.append(sv('path', { d: `M${x - 20} ${y}L${x - 16} ${y - 40}H${x + 16}L${x + 20} ${y}Z`, fill: col, stroke: '#6b4422', 'stroke-width': 1.5 }), sv('path', { d: `M${x - 8} ${y - 40}q8 -12 16 0`, stroke: '#6b4422', 'stroke-width': 2, fill: 'none' })); s.append(g); return g; }

function HERO4(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Waage: links ein Berg Einkaufstüten, rechts eine Sonne, ein Baum und zwei Figuren; die Waage pendelt sich ein');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 40, 10, 10, 580, 110, 33);
  s.append(sv('rect', { x: 0, y: 260, width: 600, height: 40, fill: '#1b1070' }), sv('path', { d: 'M300 90V260M260 260H340', stroke: '#8f9cc0', 'stroke-width': 6 }));
  const b = sv('g', {}); b.append(sv('path', { d: 'M140 0H460', stroke: '#c8a060', 'stroke-width': 6 }), sv('path', { d: 'M140 0l-50 80h100ZM460 0l-50 80h100Z', fill: 'none', stroke: '#c8a060', 'stroke-width': 2 }), sv('path', { d: 'M90 80h100M410 80h100', stroke: '#c8a060', 'stroke-width': 5 }));
  [[110, 78], [140, 78], [170, 78], [125, 50], [155, 50]].forEach(([x, y], i) => tuete(b, x, y, FARB[i]));
  b.append(sv('circle', { cx: 430, cy: 30, r: 14, fill: '#ffd75e' }), sv('rect', { x: 476, y: 50, width: 6, height: 28, fill: '#8a5a2c' }), sv('circle', { cx: 479, cy: 44, r: 16, fill: '#4f8f3f' })); figurErw(b, 430, 78, '#ff6f9f', 0.9); figurErw(b, 452, 78, '#5aa2ff', 0.9);
  s.append(b);
  host.append(el('div', { class: 'sc-cap', text: 'Was wiegt mehr: Dinge oder Zeit miteinander?' }));
  const set = a => b.setAttribute('transform', `translate(0 90) rotate(${a.toFixed(2)} 300 0)`);
  set(0); if (REDUCED) return;
  ctx.add({ t: 0, tick(dt) { this.t += dt; set(8 * Math.exp(-0.08 * (this.t % 30)) * Math.cos(this.t * 1.4)); } });
}