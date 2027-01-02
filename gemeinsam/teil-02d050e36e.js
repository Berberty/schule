'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 3, title: 'Werbung und Wünsche', sub: 'E6 4',
    steps: [
      { id: 'm4a1e', pts: 1, ein: 1,
        q: 'Auf dem Werbeplakat ist der Burger riesig und saftig. Was steckt dahinter?',
        how: 'Vergleiche Plakat und Schachtel.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Links ein hoher, perfekter Burger auf einem Plakat, rechts ein flacher Burger in einer Schachtel');
          const burger = (x, k) => { const g = sv('g', {}); g.append(sv('path', { d: `M${x - 50} ${110}Q${x} ${110 - 60 * k} ${x + 50} 110Z`, fill: '#d8a060' }), sv('rect', { x: x - 52, y: 110, width: 104, height: 8 * k, fill: '#5fd17a' }), sv('rect', { x: x - 48, y: 110 + 8 * k, width: 96, height: 14 * k, rx: 4, fill: '#6b3a1a' }), sv('rect', { x: x - 50, y: 110 + 22 * k, width: 100, height: 6 * k, fill: '#ffc52e' }), sv('path', { d: `M${x - 50} ${110 + 28 * k}H${x + 50}Q${x + 46} ${110 + 44 * k} ${x} ${110 + 44 * k}Q${x - 46} ${110 + 44 * k} ${x - 50} ${110 + 28 * k}Z`, fill: '#d8a060' })); s.append(g); return g; };
          s.append(sv('rect', { x: 20, y: 20, width: 170, height: 160, rx: 6, fill: '#3a1a2a', stroke: '#ffc52e', 'stroke-width': 3 })); burger(105, 1.3); tx(s, 105, 44, 'MEGA!', 'y big');
          s.append(sv('rect', { x: 250, y: 100, width: 150, height: 70, rx: 4, fill: '#a8723c' }));
          const echt = burger(325, 0.5); echt.setAttribute('opacity', 0);
          sbtn(ctx, 'Schachtel öffnen', b => { b.disabled = true; echt.setAttribute('opacity', 1); ctx.cap('Für das Foto wird das Essen gestylt: Stecknadeln, Pinsel, Glanzspray.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Werbung will Wünsche wecken und zeigt Produkte schöner, als sie sind.', ok: 1 }, { t: 'Werbung zeigt genau, was man bekommt.', fb: 'Öffne die Schachtel und vergleiche.' }, { t: 'Das Plakat zeigt einen besonderen Burger, den man extra bestellen muss.', fb: 'Es ist derselbe Burger, nur für das Foto hergerichtet.' }],
          ok: 'Werbung ist nicht verboten. Wer ihre Tricks kennt, entscheidet freier.' })
      },
      { id: 'm4a1', pts: 2,
        q: 'Werbetrick oder sachliche Information?',
        how: 'Tippe auf die Anzeige.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine bunte Anzeige mit Stern, Countdown und einem kleinen Kleingedruckten am unteren Rand');
          s.append(sv('rect', { x: 60, y: 14, width: 300, height: 150, rx: 8, fill: '#3a1a2a' }));
          const st = sv('path', { d: starPath(120, 70, 30, 14, 8), fill: '#ffc52e' }); s.append(st); tx(s, 120, 76, '–50 %', 'ink sm');
          const cd = tx(s, 270, 70, '00:59', 'r big'); tx(s, 270, 94, 'nur noch heute!', 'sm');
          const kl = tx(s, 210, 150, 'Preis pro Kilogramm: 12,90 €', 'dim sm');
          let n = 59; ctx.add({ t: 0, tick(dt) { this.t += dt; if (this.t > 1 && !REDUCED) { this.t = 0; n = n ? n - 1 : 59; cd.textContent = '00:' + String(n).padStart(2, '0'); } } });
          tapZone(s, 80, 132, 260, 32, () => ctx.cap('Das Kleingedruckte ist oft das, was wirklich zählt.'), 'Kleingedrucktes');
          return s;
        },
        ui: Task.classify({ cats: ['Werbetrick', 'sachliche Information'],
          items: [{ t: '„Nur noch heute!“', a: 0 }, { t: 'Ein bekannter Star hält das Produkt in die Kamera.', a: 0 }, { t: '„Alle haben es schon!“', a: 0 }, { t: 'Preis pro Kilogramm', a: 1 }, { t: 'Liste der Inhaltsstoffe', a: 1 }, { t: 'Testergebnis einer unabhängigen Stelle', a: 1 }],
          ok: 'Zeitdruck soll verhindern, dass man nachdenkt. Darum: Eine Nacht darüber schlafen.' })
      },
      { id: 'm4a2', pts: 2,
        q: 'Hans bekommt für sieben Jahre Arbeit einen Goldklumpen. Er tauscht ihn gegen ein Pferd, das Pferd gegen eine Kuh und so weiter, bis er nichts mehr hat. Trotzdem ruft er, er sei der glücklichste Mensch. Was zeigt das Märchen?',
        how: 'Tausche weiter.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Weg, auf dem Hans nacheinander Gold trägt, Pferd, Kuh und Schwein am Strick führt und Gans und Schleifstein trägt');
          s.append(sv('rect', { x: 0, y: 130, width: 420, height: 40, fill: '#4f8f3f' }), sv('path', { d: 'M0 140Q210 120 420 140', stroke: '#c8a87a', 'stroke-width': 10, fill: 'none' }));
          const N = ['Gold', 'Pferd', 'Kuh', 'Schwein', 'Gans', 'Schleifstein', 'nichts'], hans = figurSeiteErw(s, 0, 0, '#ffc52e', 1.4, 'geht', { bau: 'mann' });
          const bein = (X, y, c, w = 2.4) => X.map(x => sv('path', { d: `M${x} ${y}V0`, stroke: c, 'stroke-width': w })), strick = (x, y) => sv('path', { d: `M-8 -23Q${(x - 8) / 2} ${(y - 23) / 2 + 5} ${x} ${y}`, stroke: '#e8d9b0', 'stroke-width': 1, fill: 'none' });
          const D = [sv('path', { d: 'M4 -31L7 -37.5L13 -39.5L19.5 -37L21 -31L17 -26.5L8 -26Z', fill: '#ffc52e' }),
            sv('g', {}, ...bein([-51, -47, -32, -28], -16, '#a8703a'), sv('path', { d: 'M-54 -24C-50 -28 -38 -26 -32 -27C-28 -30 -26 -36 -23 -40L-22 -43L-20 -40L-12 -33.5L-13.5 -31L-20 -33C-22 -27 -24 -20 -27 -15C-34 -12 -46 -12 -52 -15C-54 -18 -55 -21 -54 -24ZM-53 -24C-58 -23 -59 -14 -57 -9C-55 -13 -54 -18 -52 -20Z', fill: '#a8703a' }), strick(-17, -33)),
            sv('g', {}, ...bein([-51, -46, -31, -27], -13, '#eef2fb', 3), sv('path', { d: 'M-55 -26C-46 -28 -36 -27 -28 -27L-22 -31L-23 -35L-20 -32L-16 -32L-14 -35L-14.5 -31L-10 -24L-12 -21.5L-19 -23C-22 -18 -24 -14 -27 -11C-36 -9 -46 -9 -53 -11C-55 -15 -56 -21 -55 -26ZM-54 -25L-58 -9L-56 -9L-53 -20ZM-46 -11H-39V-6.5H-45Z', fill: '#eef2fb' }), strick(-16, -26)),
            sv('g', {}, ...bein([-44, -40, -27, -23], -7, '#ff9fc4', 2.6), sv('path', { d: 'M-48 -12C-46 -20 -30 -20 -25 -18L-23 -21L-20 -17L-14 -13V-9.5L-19 -9C-24 -4 -42 -4 -46 -7ZM-47 -13q-5 -1 -4 -5q2 -2 3 1', fill: '#ff9fc4' }), strick(-23, -15)),
            sv('path', { d: 'M-1 -24C4 -19 14 -17 19 -22C21 -26 20 -32 20.5 -37C21 -39.5 24 -40 25.5 -38L29 -36.5L25 -35.8C23.5 -31 24.5 -25 22 -20C17 -13 6 -13 1 -18Z', fill: '#f4f6fb', transform: 'translate(-1 -8.5)' }),
            sv('path', { d: 'M13.5 -32.5a8.5 8.5 0 1 0 .01 0ZM13.5 -26a2 2 0 1 1 -.01 0Z', fill: '#a8b2cc', 'fill-rule': 'evenodd', transform: 'translate(-1 -9)' }), sv('g', {})];
          gegen(hans, ...D); const lbl = tx(s, 0, 0, '', 'sm'), G = [[[13.5, -26.5], [8.5, -26]], [null, [-8, -23]], [null, [-8, -23]], [null, [-8, -23]], [[13, -26], [5, -25]], [[13.5, -27], [9, -25]], [[9, -51], [-6, -51]]];
          const set = v => { const x = 34 + v * 58 + (v > 0 && v < 4 ? 26 : 0); hans.setAttribute('transform', `translate(${x} 136) scale(1.4)`); D.forEach((d, i) => d.style.display = i === v ? '' : 'none'); greif(hans, ...G[v], { offen: v === 6 }); lbl.setAttribute('x', Math.max(30, Math.min(384, x))); lbl.setAttribute('y', 50); lbl.textContent = N[v]; ctx.cap(v === 6 ? 'Mit leeren Händen springt er fröhlich nach Hause zu seiner Mutter.' : ''); };
          slider(ctx, { label: 'Tausch', min: 0, max: 6, step: 1, value: 0, fmt: v => N[v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Glück hängt nicht davon ab, wie viel man besitzt.', ok: 1 }, { t: 'Wer viel tauscht, wird reich.', fb: 'Hans wird mit jedem Tausch ärmer.' }, { t: 'Gold macht unglücklich, man muss es sofort loswerden.', fb: 'So einfach ist es nicht. Hans freut sich über jeden Tausch, nicht über den Verlust.' }],
          ok: 'Man kann das Märchen auch anders lesen: Hans wird übers Ohr gehauen. Beide Sichtweisen kann man gut begründen.' })
      }
    ]
  },
  {
    block: 3, title: 'Dazugehören wollen', sub: 'E6 4',
    steps: [
      { id: 'm4b1e', pts: 1, ein: 1,
        q: 'Zwei Turnschuhe sind fast gleich. Einer trägt das Logo einer bekannten Marke. Warum wollen viele lieber den mit Logo?',
        how: 'Schalte das Logo ein und aus.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei gleiche Turnschuhe; einer bekommt ein Sternlogo und funkelt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 0, y: 128, width: 420, height: 32, fill: '#1b2a52' }));
          schuhLeer(s, 78, 128, 112, 'turnschuh', '#eef2fb'); schuhLeer(s, 288, 128, 112, 'turnschuh', '#eef2fb');
          const logo = sv('path', { d: 'M296 88l4 9l10 1l-8 6l3 10l-9 -6l-9 6l3 -10l-8 -6l10 -1Z', fill: '#e08a1a', opacity: 0 }); s.append(logo);
          const blick = sv('g', { opacity: 0 }); [[256, 56], [306, 40], [364, 66]].forEach(([x, y]) => blick.append(sv('path', { d: `M${x} ${y - 8}v16M${x - 8} ${y}h16`, stroke: '#ffe9a0', 'stroke-width': 2.4, 'stroke-linecap': 'round' }))); s.append(blick);
          tx(s, 103, 150, '40 €', 'b sm'); const p2 = tx(s, 313, 150, '40 €', 'b sm');
          let an = false; sbtn(ctx, 'Logo', () => { an = !an; logo.setAttribute('opacity', an ? 1 : 0); blick.setAttribute('opacity', an ? 1 : 0); p2.textContent = an ? '90 €' : '40 €'; ctx.cap(an ? 'Gleicher Schuh, mehr Aufmerksamkeit, höherer Preis.' : 'Zwei gleiche Schuhe.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil sie dazugehören und anerkannt werden wollen.', ok: 1 }, { t: 'Weil das Logo den Schuh bequemer macht.', fb: 'Schalte das Logo ein und aus: Am Schuh selbst ändert sich nichts.' }, { t: 'Weil Schuhe mit Logo immer länger halten.', fb: 'Das Logo sagt nichts über die Haltbarkeit.' }],
          ok: 'Marken versprechen Ansehen. Wer das weiß, kann freier entscheiden, ob ihm das Geld wert ist.' })
      },
      { id: 'm4b1', pts: 2,
        q: 'Ein T-Shirt mit großem Markenlogo kostet 30 €. Ein ganz ähnliches ohne Logo kostet 10 €. Wie viel bezahlt man für das Logo?',
        how: 'Nimm das Logo ab.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei gleiche T-Shirts mit Preisschild; eines trägt ein großes Logo');
          fachMarke(s, 6, 6, 'Mathematik 6 · Brüche');
          const shirt = (x, c) => { s.append(sv('path', { d: `M${x - 40} 50L${x - 60} 70L${x - 48} 86L${x - 36} 78V150H${x + 36}V78L${x + 48} 86L${x + 60} 70L${x + 40} 50Q${x} 66 ${x - 40} 50Z`, fill: c, stroke: '#0d1630', 'stroke-width': 1.5 })); };
          shirt(110, '#eef2fb'); shirt(310, '#eef2fb');
          const logo = sv('path', { d: starPath(110, 104, 20, 9, 5), fill: '#d94a4a' }); s.append(logo);
          tx(s, 110, 172, '30 €', 'y'); tx(s, 310, 172, '10 €', 'y');
          sbtn(ctx, 'Logo abnehmen', b => { b.disabled = true; play(ctx, 0.8, k => logo.setAttribute('opacity', (1 - k).toFixed(2)), () => ctx.cap('Ohne Logo: fast dasselbe Shirt.')); });
          return s;
        },
        ui: Task.num({ sym: 'Logo', post: '€', v: 20, tol: 0, nopm: true, diag: v => v === 40 ? 'Hier wurde addiert. Wie groß ist der Unterschied?' : v === 3 ? 'Das ist, wie oft 10 € in 30 € passen. Gefragt ist der Unterschied.' : null,
          ok: `${Z('30 € − 10 € = 20 €')}. Das Shirt ohne Logo kostet nur ${Z(F('10', '30') + ' = ' + F('1', '3'))} des Markenpreises.` })
      },
      { id: 'm4b2', pts: 2,
        q: 'In der Klasse tragen plötzlich alle dieselben Turnschuhe. Lukas fühlt sich ausgeschlossen. Was ist eine gute Haltung?',
        how: 'Dreh am Gruppendruck.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Fünf Jugendliche; vier rote tragen alle die gleichen Turnschuhe, Lukas in Blau trägt andere Schuhe');
          const F2 = [50, 130, 210, 290, 370].map((x, i) => { const f = figurSeite(s, x, 178, i === 2 ? '#4a9aff' : '#e8504a', 2.5, 'steht', { links: i > 2 ? 1 : 0 }); schuhe(f, i === 2 ? 'sandale' : 'turnschuh'); return [f, x]; });
          const pfeile = sv('g', {}); s.append(pfeile);
          const set = v => { pfeile.replaceChildren(); F2.forEach(([f, x], i) => { if (i === 2) return; for (let j = 0; j < v; j++) pfeile.append(sv('path', { d: `M${x} ${50 - j * 10}L${(x + 210) / 2} ${42 - j * 10}`, stroke: '#ff8a4c', 'stroke-width': 1.5, opacity: 0.5 })); }); ctx.cap(v === 3 ? '„Ohne die Schuhe gehörst du nicht dazu.“' : ''); };
          slider(ctx, { label: 'Gruppendruck', min: 0, max: 3, step: 1, value: 0, fmt: v => ['keiner', 'leicht', 'mittel', 'stark'][v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Freundschaft darf nicht von Schuhen abhängen.', ok: 1 }, { t: 'Lukas muss die Schuhe kaufen, sonst ist er selbst schuld.', fb: 'Vielleicht kann oder will seine Familie das Geld nicht ausgeben. Das darf kein Grund zum Ausschluss sein.' }, { t: 'Gruppendruck gibt es nur bei Erwachsenen.', fb: 'Leider nicht: Gerade in diesem Alter ist er besonders stark.' }],
          ok: 'Wer bei sich bleibt, ist mutig. Und wer andere so annimmt, wie sie sind, ist ein guter Freund.' })
      },
      { id: 'm4b3', pts: 2,
        q: 'Mia kauft sich immer etwas, wenn sie schlechte Laune hat. Danach fühlt sie sich kurz besser, dann schlechter. Was hilft ihr?',
        how: 'Schau dir den Stimmungsverlauf an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Stimmungskurve: nach jedem Kauf kurz nach oben, dann tiefer als vorher');
          s.append(sv('path', { d: 'M30 20V150H400', stroke: '#5b6788', 'stroke-width': 2, fill: 'none' })); tx(s, 36, 28, 'gut', 'dim sm', 'start'); tx(s, 4, 165, 'schlecht', 'dim sm', 'start');
          const kurve = sv('path', { d: 'M30 100L80 104L90 50L140 108L150 60L200 116L210 70L260 124L270 82L320 130L330 92L390 136', stroke: '#ff6f9f', 'stroke-width': 3, fill: 'none' }); s.append(kurve);
          [90, 150, 210, 270, 330].forEach(x => tuete(s, x, 168, '#a58bff').setAttribute('opacity', 0.8));
          const L = kurve.getTotalLength(); kurve.setAttribute('stroke-dasharray', L); kurve.setAttribute('stroke-dashoffset', L);
          sbtn(ctx, 'Verlauf zeigen', b => { b.disabled = true; play(ctx, 2, k => kurve.setAttribute('stroke-dashoffset', (L * (1 - k)).toFixed(1)), () => ctx.cap('Jeder Kauf hebt die Stimmung nur kurz. Danach geht es tiefer.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Herausfinden, was sie bedrückt, und mit jemandem reden.', ok: 1 }, { t: 'Noch mehr kaufen, damit die gute Laune länger hält.', fb: 'Die Kurve zeigt es: Das macht es auf Dauer schlimmer.' }, { t: 'Nur noch teure Dinge kaufen, die wirken länger.', fb: 'Der Preis ändert nichts daran, dass der Kauf das Problem nicht löst.' }],
          ok: 'Wenn Kaufen zum Zwang wird, spricht man von Kaufsucht. Dagegen gibt es Hilfe, zum Beispiel bei Beratungsstellen.' })
      }
    ]
  },
  {
    block: 3, title: 'Fair und nachhaltig', sub: 'E6 4',
    steps: [
      { id: 'm4c1e', pts: 1, ein: 1,
        q: 'Ein T-Shirt kostet im Laden nur 5 €. Wer bezahlt den Rest?',
        how: 'Verfolge den Weg des T-Shirts.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Der Weg eines T-Shirts: Baumwollfeld, Nähfabrik, Schiff, Laden');
          const P = [[50, 'Feld'], [150, 'Nähfabrik'], [260, 'Schiff'], [370, 'Laden']];
          s.append(sv('path', { d: 'M50 90H370', stroke: '#5058b0', 'stroke-width': 4, 'stroke-dasharray': '8 6' }));
          P.forEach(([x, n]) => { s.append(sv('circle', { cx: x, cy: 90, r: 26, fill: '#1b1070', stroke: '#8f9cc0', 'stroke-width': 2 })); tx(s, x, 140, n, 'sm'); });
          [[40, 84], [52, 92], [60, 82]].forEach(([x, y]) => s.append(sv('circle', { cx: x, cy: y, r: 5, fill: '#eef2fb' })));
          s.append(sv('rect', { x: 136, y: 80, width: 28, height: 22, fill: '#8f9cc0' }), sv('path', { d: 'M244 92h32l-6 10h-20Z', fill: '#8a5a2c' }), sv('rect', { x: 356, y: 78, width: 28, height: 24, fill: '#d94a4a' }));
          const tag = tx(s, 210, 172, '', 'y sm');
          const pk = sv('circle', { r: 7, fill: '#ffc52e' }); s.append(pk);
          const T = ['Wenig Lohn für die Bauern, viel Wasser und Gift für die Felder.', 'Lange Arbeitstage für sehr wenig Geld.', 'Tausende Kilometer über das Meer.', '5 € an der Kasse.'];
          const set = v => { pk.setAttribute('cx', P[v][0]); pk.setAttribute('cy', 56); tag.textContent = T[v]; };
          slider(ctx, { label: 'Weg', min: 0, max: 3, step: 1, value: 0, fmt: v => P[v][1], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Oft die Menschen, die es herstellen, und die Umwelt.', ok: 1 }, { t: 'Niemand, der Stoff kostet heute eben fast nichts mehr.', fb: 'Verfolge den Weg: Irgendwo muss gespart werden.' }, { t: 'Der Laden schenkt den Rest dazu.', fb: 'Kein Laden verschenkt Geld.' }],
          ok: 'Siegel für fairen Handel zeigen, dass die Arbeiter einen gerechteren Lohn bekommen.' })
      },
      { id: 'm4c1', pts: 2,
        q: 'Auf jedem Ei steht ein Code. Die erste Ziffer verrät, wie die Hennen gehalten werden. Ordne zu.',
        how: 'Dreh das Ei.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein großes Ei mit aufgedrucktem Code 0-DE-0912341');
          const ei = sv('g', {}); ei.append(sv('ellipse', { cx: 0, cy: 0, rx: 60, ry: 76, fill: '#f0dcc0', stroke: '#c8a87a', 'stroke-width': 2 }));
          const code = tx(ei, 0, 6, '', 'ink'); s.append(ei);
          let i = 0; const C3 = ['0-DE-0912341', '1-DE-0912342', '2-DE-0912343', '3-DE-0912344'];
          const zeig = () => { code.textContent = C3[i]; ei.setAttribute('transform', `translate(210 88)`); };
          zeig(); sbtn(ctx, 'Nächstes Ei', () => { i = (i + 1) % 4; zeig(); ctx.cap('Die erste Ziffer: ' + C3[i][0]); });
          return s;
        },
        ui: Task.match({
          pairs: [['0', 'ökologische Haltung (Bio) mit Auslauf'], ['1', 'Freilandhaltung mit Auslauf'], ['2', 'Bodenhaltung im Stall'], ['3', 'Käfighaltung']],
          ok: '„DE“ steht für Deutschland, die Nummer dahinter für den Betrieb. So kann man selbst entscheiden.' })
      },
      { id: 'm4c2', pts: 2,
        q: 'Eine Familie wirft jede Woche etwa 2 kg Lebensmittel weg. Wie viel ist das in einem Jahr mit 52 Wochen?',
        how: 'Füll die Tonne.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Mülltonne, die sich Woche für Woche mit Brot, Obst und Gemüse füllt');
          fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          s.append(sv('path', { d: 'M150 40H270L260 170H160Z', fill: '#2a3a5a', stroke: '#5b6788', 'stroke-width': 3 }));
          const inhalt = sv('rect', { x: 162, y: 168, width: 96, height: 0, fill: '#8a6a3a' }); s.append(inhalt);
          const anz = tx(s, 340, 100, '', 'y big');
          const set = v => { const h = 126 * v / 52; inhalt.setAttribute('y', (168 - h).toFixed(1)); inhalt.setAttribute('height', h.toFixed(1)); anz.textContent = 'Woche ' + v; };
          slider(ctx, { label: 'Wochen', min: 0, max: 52, step: 1, value: 0, fmt: v => v + '', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'Jahr', post: 'kg', v: 104, tol: 0, nopm: true, diag: v => v === 54 ? 'Hier wurde addiert. Jede der 52 Wochen kommen 2 kg dazu.' : v === 26 ? 'Hier wurde geteilt. Es kommt jede Woche etwas dazu.' : null,
          ok: `${Z('2 kg · 52 = 104 kg')}. Das ist mehr, als die meisten Erwachsenen wiegen. Einkaufszettel und Reste verwerten helfen.` })
      },
      { id: 'm4c3', pts: 2,
        q: 'Was schont Geld und Umwelt?',
        how: 'Tippe auf den Fußabdruck.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Fußabdruck, der kleiner wird, je mehr man repariert, teilt und gebraucht kauft');
          const fuss = sv('g', {}); fuss.append(sv('ellipse', { cx: 0, cy: 20, rx: 34, ry: 50, fill: '#5fd17a' }), ...[[-26, -40, 9], [-10, -48, 8], [6, -48, 7], [20, -42, 6], [30, -32, 5]].map(([x, y, r]) => sv('circle', { cx: x, cy: y, r, fill: '#5fd17a' }))); s.append(fuss);
          let k = 1.2; const set = () => fuss.setAttribute('transform', `translate(210 90) scale(${k.toFixed(2)})`); set();
          tap(fuss, () => { k = Math.max(0.5, k - 0.15); set(); ctx.cap(k <= 0.5 ? 'Klein und leicht: So wenig wie möglich verbrauchen.' : 'Reparieren, teilen, länger nutzen …'); }, 'Fußabdruck');
          return s;
        },
        ui: Task.classify({ cats: ['schont', 'belastet'],
          items: [{ t: 'ein Fahrrad reparieren lassen', a: 0 }, { t: 'Kleidung gebraucht kaufen', a: 0 }, { t: 'Werkzeug vom Nachbarn leihen', a: 0 }, { t: 'jedes Jahr ein neues Handy', a: 1 }, { t: 'Einwegflaschen statt Mehrweg', a: 1 }, { t: 'Kleidung nach einmal Tragen wegwerfen', a: 1 }],
          ok: 'Der ökologische Fußabdruck zeigt, wie viel Natur jemand für sein Leben verbraucht. Langlebige Dinge machen ihn kleiner.' })
      }
    ]
  },
  {
    block: 3, title: 'Freizeit', sub: 'E6 4',
    steps: [
      { id: 'm4d1e', pts: 1, ein: 1,
        q: 'Ein Nachmittag ohne Termine. Lina sagt: „Mir ist langweilig.“ Was kann aus Langeweile entstehen?',
        how: 'Lass die Zeit vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Uhr; mit der Zeit tauchen eine Glühbirne und Dinge auf, die man selbst machen kann');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('circle', { cx: 80, cy: 80, r: 46, fill: '#eef2fb', stroke: '#8a6a1c', 'stroke-width': 3 }));
          const zg = sv('path', { d: 'M80 80V54', stroke: '#1a1f30', 'stroke-width': 3, 'stroke-linecap': 'round' }); s.append(zg, sv('circle', { cx: 80, cy: 80, r: 4, fill: '#1a1f30' }));
          const ideen = [['Baumhaus planen', 230, 40], ['Comic zeichnen', 330, 70], ['Lied erfinden', 240, 110], ['Rätsel bauen', 340, 136]].map(([t, x, y]) => { const g = zettel(s, x - 62, y - 16, 124, 26, [t], { cls: 'sm' }); g.setAttribute('opacity', 0); g.style.transition = 'opacity .4s'; return g; });
          const L = lampe(s, 170, 70, 0.9); L.setAttribute('opacity', 0.2);
          slider(ctx, { label: 'Zeit', min: 0, max: 4, step: 1, value: 0, fmt: v => v ? v + ' h später' : 'jetzt', on: v => { zg.setAttribute('transform', `rotate(${60 + v * 30} 80 80)`); ideen.forEach((g, i) => g.setAttribute('opacity', i < v ? 1 : 0)); L.setAttribute('opacity', v ? 1 : 0.2); ctx.cap(v ? 'Aus der Leere kommen Ideen.' : 'Nichts zu tun …'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eigene Ideen, zum Beispiel etwas bauen oder zeichnen.', ok: 1 }, { t: 'Nichts, Langeweile ist einfach nur verlorene Zeit.', fb: 'Lass die Zeit vergehen und schau, was auftaucht.' }, { t: 'Man muss sofort etwas kaufen gehen.', fb: 'Für die Ideen im Bild braucht man kaum Geld.' }],
          ok: 'Freie Zeit muss nicht gefüllt werden, schon gar nicht teuer. Oft beginnt das Schönste mit ein wenig Langeweile.' })
      },
      { id: 'm4d1', pts: 2,
        q: 'Gute Freizeit muss nicht teuer sein. Was kostet fast nichts?',
        how: 'Fülle die freie Woche.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Wochenkalender; in die freien Felder kommen Ball, Buch, Wanderweg und Brettspiel');
          const N = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
          N.forEach((n, i) => { s.append(sv('rect', { x: 14 + i * 57, y: 30, width: 50, height: 110, rx: 6, fill: '#1b1070', stroke: '#5058b0' })); tx(s, 39 + i * 57, 52, n, 'sm'); });
          const sym = [g => g.append(sv('circle', { r: 12, fill: '#eef2fb', stroke: '#0d1630' })), g => g.append(sv('rect', { x: -12, y: -14, width: 24, height: 28, rx: 2, fill: '#a58bff' })), g => g.append(sv('path', { d: 'M-14 12L0 -14L14 12Z', fill: '#4f8f3f' })), g => g.append(sv('rect', { x: -12, y: -12, width: 24, height: 24, fill: '#ffc52e' }), sv('circle', { cx: -5, cy: -5, r: 2.5, fill: '#0c0640' }), sv('circle', { cx: 5, cy: 5, r: 2.5, fill: '#0c0640' }))];
          let n = 0; sbtn(ctx, 'Etwas eintragen', () => { if (n >= 7) return; const g = sv('g', { transform: `translate(${39 + n * 57} 96)` }); sym[n % 4](g); s.append(g); n++; ctx.cap(n >= 7 ? 'Eine volle Woche, und das Taschengeld ist noch da.' : ''); });
          return s;
        },
        ui: Task.classify({ cats: ['kostet fast nichts', 'kostet viel'],
          items: [{ t: 'Bücher aus der Stadtbücherei', a: 0 }, { t: 'Fußball im Park', a: 0 }, { t: 'ein Spieleabend mit Freunden', a: 0 }, { t: 'ein Tag im Freizeitpark', a: 1 }, { t: 'jede Woche ein neues Computerspiel', a: 1 }, { t: 'Kino mit Popcorn und Getränk', a: 1 }],
          ok: 'Teuer ist nicht schlecht. Aber die schönsten Erinnerungen kommen oft aus gemeinsamer Zeit, nicht aus dem Geldbeutel.' })
      },
      { id: 'm4d2', pts: 2,
        q: 'Was macht freie Zeit sinnvoll?',
        how: 'Verteile den freien Nachmittag.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Kreis aus vier Teilen: Bewegung, Menschen, Ruhe, Bildschirm; die Teile lassen sich verschieben');
          const cx = 140, cy = 95, r = 70, Col = ['#5fd17a', '#ff6f9f', '#a58bff', '#5aa2ff'], Nm = ['Bewegung', 'Menschen', 'Ruhe', 'Bildschirm'];
          const T = Col.map((c, i) => { const p = sv('path', { fill: c, stroke: '#0c0640', 'stroke-width': 2 }); s.append(p); tx(s, 300, 50 + i * 30, '■ ' + Nm[i], 'sm', 'start').style.fill = c; return p; });
          const set = v => { const A = [1, 1, 1, v]; const sum = A.reduce((a, b) => a + b); let a0 = -Math.PI / 2; A.forEach((w, i) => { const a1 = a0 + w / sum * 2 * Math.PI, x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1); T[i].setAttribute('d', `M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z`); a0 = a1; }); ctx.cap(v >= 6 ? 'Der Bildschirm verdrängt alles andere.' : v <= 1 ? 'Ein ausgewogener Nachmittag.' : ''); };
          slider(ctx, { label: 'Bildschirm-Anteil', min: 1, max: 8, step: 1, value: 1, fmt: v => v === 1 ? 'ausgewogen' : v >= 6 ? 'fast alles' : 'mehr', on: set }); set(1);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine Mischung aus Bewegung, Ruhe und Zeit mit anderen.', ok: 1 }, { t: 'Möglichst viele Termine, damit keine Minute verloren geht.', fb: 'Auch Ruhe und Langeweile gehören dazu. Aus ihnen entstehen oft die besten Ideen.' }, { t: 'Nur das, was alle anderen auch machen.', fb: 'Freizeit heißt gerade: frei wählen, was einem selbst guttut.' }],
          ok: 'Freizeit ist freie Zeit. Was sinnvoll ist, entscheidet jeder ein Stück weit selbst.' })
      }
    ]
  }
);